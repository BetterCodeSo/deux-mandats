#!/usr/bin/env python3
"""Contrôle des fourchettes du modèle sur l'histoire des économies avancées.

Question : entre 2026 et 2031 ou 2036, le modèle laisse-t-il à la dette, au déficit, au chômage et à la croissance
autant de jeu que ce que les pays comparables ont réellement connu sur cinq et dix ans ?

Entrées : data/raw/imf (Perspectives de l'économie mondiale, 21 économies avancées, 1980-2025),
          data/raw/jst (base Jordà-Schularick-Taylor, 18 pays, 1950-2020), app/data/aggregates.json (20 000 mondes).
Sortie  : research/audit/couverture-panel.json

Deux références historiques, pour chaque indicateur et chaque horizon :
- « état comparable » : toutes les fenêtres pays-année, pondérées par leur ressemblance avec la France de 2026
  (dette, déficit, chômage au départ ; noyau gaussien sur les écarts réduits) ;
- « résidu » : ce qui reste de la variation une fois retiré ce qu'une régression explique par l'état de départ.
Les fenêtres se chevauchent et les pays subissent les mêmes crises : les intervalles viennent d'un rééchantillonnage
par pays entier, qui garde cette dépendance.
"""
from __future__ import annotations

import json
from pathlib import Path

import numpy as np
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "data" / "raw"
OUT = ROOT / "research" / "audit" / "couverture-panel.json"
ADV = ["AUS", "AUT", "BEL", "CAN", "CHE", "DEU", "DNK", "ESP", "FIN", "FRA", "GBR", "GRC", "IRL", "ITA", "JPN",
       "NLD", "NOR", "NZL", "PRT", "SWE", "USA"]
LAST = 2025  # dernière année observée ; au-delà, la base du FMI contient des prévisions
FR0 = {"debt": 119.6, "def": 5.4, "u": 8.3}  # France fin 2026, valeurs de départ du modèle
HS = (5, 10)
RNG = np.random.default_rng(20270102)


def imf(code: str) -> pd.DataFrame:
    vals = json.loads((RAW / "imf" / f"{code}.json").read_text())["values"][code]
    rows = [(iso, int(y), v) for iso, d in vals.items() if iso in ADV for y, v in d.items() if int(y) <= LAST]
    return pd.DataFrame(rows, columns=["iso", "year", "v"]).pivot(index="year", columns="iso", values="v").sort_index()


def panel_imf() -> dict[str, pd.DataFrame]:
    return {"debt": imf("GGXWDG_NGDP"), "def": -imf("GGXCNL_NGDP"), "u": imf("LUR"), "g": imf("NGDP_RPCH")}


def panel_jst() -> dict[str, pd.DataFrame]:
    x = pd.read_excel(RAW / "jst" / "JSTdatasetR6.xlsx")
    x = x[x.year >= 1950]
    piv = lambda c: x.pivot(index="year", columns="iso", values=c).sort_index()
    rg = piv("rgdpmad") * piv("pop")
    return {"debt": 100 * piv("debtgdp"), "def": 100 * (piv("expenditure") - piv("revenue")) / piv("gdp"), "u": piv("unemp"),
            "g": 100 * (rg / rg.shift(1) - 1)}


def windows(P: dict[str, pd.DataFrame], h: int) -> pd.DataFrame:
    """Une ligne par pays et année de départ : état au départ, variation h ans plus tard."""
    rows = []
    for iso in P["debt"].columns:
        s = {k: P[k][iso] if iso in P[k].columns else pd.Series(dtype=float) for k in P}
        for y in P["debt"].index:
            st = {k: s[k].get(y, np.nan) for k in ("debt", "def", "u")}
            if any(pd.isna(v) for v in st.values()):
                continue
            end = {k: s[k].get(y + h, np.nan) for k in ("debt", "def", "u")}
            gs = [s["g"].get(y + i, np.nan) for i in range(1, h + 1)]
            if any(pd.isna(v) for v in end.values()) or any(pd.isna(v) for v in gs):
                continue
            g3 = np.nanmean([s["g"].get(y - i, np.nan) for i in range(3)])
            gavg = 100 * (np.prod([1 + v / 100 for v in gs]) ** (1 / h) - 1)
            rows.append({"iso": iso, "year": y, **{k + "0": v for k, v in st.items()}, "g3": g3,
                         "d_debt": end["debt"] - st["debt"], "d_def": end["def"] - st["def"], "d_u": end["u"] - st["u"], "d_g": gavg})
    return pd.DataFrame(rows).dropna()


def wq(v: np.ndarray, w: np.ndarray, ps=(0.05, 0.25, 0.5, 0.75, 0.95)) -> list[float]:
    o = np.argsort(v); v, w = v[o], w[o]
    c = (np.cumsum(w) - 0.5 * w) / w.sum()
    return [float(np.interp(p, c, v)) for p in ps]


def similar(df: pd.DataFrame, ref: pd.DataFrame) -> np.ndarray:
    """Poids de ressemblance avec la France de 2026 : noyau gaussien sur dette, déficit et chômage réduits."""
    d2 = sum(((df[k + "0"] - FR0[k]) / ref[k + "0"].std()) ** 2 for k in FR0)
    return np.exp(-0.5 * d2.to_numpy())


def residuals(df: pd.DataFrame, col: str) -> np.ndarray:
    X = np.column_stack([np.ones(len(df)), df.debt0, df.def0, df.u0, df.g3])
    beta, *_ = np.linalg.lstsq(X, df[col].to_numpy(), rcond=None)
    return df[col].to_numpy() - X @ beta


BIG = ["FRA", "DEU", "ITA", "ESP", "GBR", "USA", "CAN", "JPN", "NLD", "BEL", "AUT"]


def strict(df: pd.DataFrame, col: str) -> dict:
    """Références strictes : ce qui reste une fois retirés l'état de départ et la moyenne propre à chaque pays, puis la France seule."""
    def fe(d: pd.DataFrame) -> float:
        X = np.column_stack([d.debt0, d.def0, d.u0, d.g3] + [(d.iso == i).astype(float) for i in d.iso.unique()])
        beta, *_ = np.linalg.lstsq(X, d[col].to_numpy(), rcond=None)
        r = d[col].to_numpy() - X @ beta
        return float(np.percentile(r, 95) - np.percentile(r, 5))
    fr = df[df.iso == "FRA"][col]
    return {"w90_effets_fixes": fe(df), "w90_grands_pays_effets_fixes": fe(df[df.iso.isin(BIG)]),
            "w90_france_seule": float(np.percentile(fr, 95) - np.percentile(fr, 5)) if len(fr) > 10 else None, "n_france": int(len(fr))}


def stats(df: pd.DataFrame, col: str) -> dict:
    w = similar(df, df)
    q = wq(df[col].to_numpy(), w)
    r = residuals(df, col)
    qr = wq(r, np.ones(len(r)))
    return {"q_comparable": q, "w90_comparable": q[4] - q[0], "w50_comparable": q[3] - q[1],
            "w90_residu": qr[4] - qr[0], "w50_residu": qr[3] - qr[1], "n": int(len(df)), "n_eff": float(w.sum() ** 2 / (w ** 2).sum())}


def bootstrap(df: pd.DataFrame, col: str, B: int = 400) -> dict:
    """Intervalle à 90 % des largeurs, par rééchantillonnage de pays entiers."""
    isos = df.iso.unique(); groups = {i: df[df.iso == i] for i in isos}
    a, b = [], []
    for _ in range(B):
        s = pd.concat([groups[i] for i in RNG.choice(isos, len(isos))])
        st = stats(s, col); a.append(st["w90_comparable"]); b.append(st["w90_residu"])
    f = lambda v: [float(np.percentile(v, 5)), float(np.percentile(v, 95))]
    return {"w90_comparable_ic": f(a), "w90_residu_ic": f(b)}


def model(h: int) -> dict:
    agg = json.loads((ROOT / "app" / "data" / "aggregates.json").read_text())
    t = h - 1
    out = {}
    for key, ind, f in (("d_debt", "debt", lambda v: v - FR0["debt"]), ("d_def", "def", lambda v: v - FR0["def"]), ("d_u", "u", lambda v: v - FR0["u"]),
                        ("d_g", "gdp", lambda v: 100 * ((v / 100) ** (1 / h) - 1))):
        qs = np.array([[f(v) for v in agg["progs"][c]["q"][ind][t]] for c in agg["ids"]])
        w90 = qs[:, 4] - qs[:, 0]
        out[key] = {"w90": [float(w90.min()), float(w90.mean()), float(w90.max())], "w50_moy": float((qs[:, 3] - qs[:, 1]).mean()),
                    "q_moy": [float(x) for x in qs.mean(axis=0)]}
    return {"n": agg["n"], "par_indicateur": out}


def main() -> None:
    res = {"date": "2027-01-02", "france_2026": FR0, "horizons": {}, "panels": {}}
    for name, P in (("fmi_1980_2025", panel_imf()), ("jst_1950_2020", panel_jst())):
        res["panels"][name] = {}
        for h in HS:
            df = windows(P, h)
            res["panels"][name][str(h)] = {"pays": int(df.iso.nunique()), "fenetres": int(len(df)),
                                           "par_indicateur": {c: {**stats(df, c), **bootstrap(df, c), **strict(df, c)} for c in ("d_debt", "d_def", "d_u", "d_g")}}
    for h in HS:
        res["horizons"][str(h)] = model(h)
    OUT.write_text(json.dumps(res, ensure_ascii=False, indent=1))
    lab = {"d_debt": "dette (points de PIB)", "d_def": "déficit (points de PIB)", "d_u": "chômage (points)", "d_g": "croissance moyenne (% par an)"}
    for h in HS:
        print(f"\nHorizon {h} ans : largeur de l'intervalle à 90 %")
        print(f"{'':32}{'modèle (min, moy, max)':>26}{'état comparable FMI':>28}{'résidu FMI':>24}{'comparable JST':>18}{'résidu JST':>14}")
        for c in lab:
            m = res["horizons"][str(h)]["par_indicateur"][c]["w90"]
            a = res["panels"]["fmi_1980_2025"][str(h)]["par_indicateur"][c]; j = res["panels"]["jst_1950_2020"][str(h)]["par_indicateur"][c]
            print(f"{lab[c]:32}{m[0]:8.1f}{m[1]:8.1f}{m[2]:8.1f}  {a['w90_comparable']:8.1f} [{a['w90_comparable_ic'][0]:.1f}, {a['w90_comparable_ic'][1]:.1f}]"
                  f"{a['w90_residu']:8.1f} [{a['w90_residu_ic'][0]:.1f}, {a['w90_residu_ic'][1]:.1f}]{j['w90_comparable']:12.1f}{j['w90_residu']:14.1f}")
        a = res["panels"]["fmi_1980_2025"][str(h)]
        print("  références strictes (FMI) : France seule / 11 grands pays, effets fixes / 21 pays, effets fixes")
        for c in lab:
            x = a["par_indicateur"][c]
            print(f"    {lab[c]:32}{x['w90_france_seule']:8.1f}{x['w90_grands_pays_effets_fixes']:8.1f}{x['w90_effets_fixes']:8.1f}")
        print(f"  FMI : {a['fenetres']} fenêtres, {a['pays']} pays, taille efficace après pondération {a['par_indicateur']['d_debt']['n_eff']:.0f}")
        print("  médianes : modèle (moyenne des cinq) / état comparable FMI")
        for c in lab:
            print(f"    {lab[c]:32}{res['horizons'][str(h)]['par_indicateur'][c]['q_moy'][2]:8.1f}{a['par_indicateur'][c]['q_comparable'][2]:8.1f}")


if __name__ == "__main__":
    main()
