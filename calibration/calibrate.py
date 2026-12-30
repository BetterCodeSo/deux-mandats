#!/usr/bin/env python3
"""Calibrage statistique du modèle à partir des données publiques téléchargées.

Entrées : data/raw/{worldbank,imf,eurostat,jst}
Sortie  : engine/calibration.json (paramètres estimés, diagnostics, volumes de données)

Chaque bloc estime une grandeur dont le moteur a besoin : dynamique et bruit des
séries françaises, fréquence et ampleur des récessions, sensibilité de l'écart de
taux à la dette, loi d'Okun, bruit propre des indicateurs sociaux, distributions de
référence pour contrôler la vraisemblance des trajectoires simulées.
"""
from __future__ import annotations

import gzip
import json
from pathlib import Path

import numpy as np
import pandas as pd
import statsmodels.api as sm

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "data" / "raw"
OUT = ROOT / "engine" / "calibration.json"

ADV = ["AUS", "AUT", "BEL", "CAN", "CHE", "DEU", "DNK", "ESP", "FIN", "FRA", "GBR", "GRC", "IRL", "ITA", "JPN",
       "NLD", "NOR", "NZL", "PRT", "SWE", "USA"]
EZ = ["AUT", "BEL", "DEU", "ESP", "FIN", "FRA", "GRC", "IRL", "ITA", "NLD", "PRT"]
EZ2 = {"AT": "AUT", "BE": "BEL", "DE": "DEU", "ES": "ESP", "FI": "FIN", "FR": "FRA", "EL": "GRC", "IE": "IRL",
       "IT": "ITA", "NL": "NLD", "PT": "PRT"}
counts: dict[str, int] = {}


def wb(code: str) -> pd.DataFrame:
    js = json.loads((RAW / "worldbank" / f"{code}.json").read_text())
    rows = [(r["countryiso3code"], int(r["date"]), r["value"]) for r in js[1] if r["value"] is not None and r["countryiso3code"]]
    counts[f"worldbank/{code}"] = len(rows)
    df = pd.DataFrame(rows, columns=["iso", "year", "v"])
    return df.pivot(index="year", columns="iso", values="v").sort_index()


def imf(code: str) -> pd.DataFrame:
    js = json.loads((RAW / "imf" / f"{code}.json").read_text())
    vals = js["values"][code]
    rows = [(iso, int(y), v) for iso, d in vals.items() for y, v in d.items()]
    counts[f"imf/{code}"] = len(rows)
    df = pd.DataFrame(rows, columns=["iso", "year", "v"])
    return df.pivot(index="year", columns="iso", values="v").sort_index()


def eurostat(ds: str) -> pd.DataFrame:
    with gzip.open(RAW / "eurostat" / f"{ds}.tsv.gz", "rt") as f:
        df = pd.read_csv(f, sep="\t", dtype=str)
    key = df.columns[0]
    dims = key.split("\\")[0].split(",")
    keys = df[key].str.split(",", expand=True)
    keys.columns = dims
    vals = df.drop(columns=[key])
    vals.columns = [c.strip() for c in vals.columns]
    vals = vals.apply(lambda s: pd.to_numeric(s.str.replace(r"[^0-9.\-]", "", regex=True), errors="coerce"))
    counts[f"eurostat/{ds}"] = int(vals.notna().sum().sum())
    return pd.concat([keys, vals], axis=1)


def ar1(x: pd.Series) -> dict:
    x = x.dropna()
    y, l = x.iloc[1:].values, x.iloc[:-1].values
    res = sm.OLS(y, sm.add_constant(l)).fit()
    c, rho = res.params
    return {"mean": float(c / (1 - rho)) if abs(rho) < 0.98 else float(x.mean()), "rho": float(rho),
            "sigma": float(np.sqrt(res.scale)), "n": int(len(y)), "sd_level": float(x.std())}


def q(a, ps=(5, 25, 50, 75, 95)) -> dict:
    a = np.asarray(a, dtype=float)
    a = a[~np.isnan(a)]
    return {f"p{p}": float(np.percentile(a, p)) for p in ps} | {"n": int(len(a))}


out: dict = {"meta": {"generated_by": "calibration/calibrate.py"}}

# ---------------------------------------------------------------- 1. France, séries longues
g = wb("NY.GDP.MKTP.KD.ZG")
infl = wb("FP.CPI.TOTL.ZG")
une_ilo = wb("SL.UEM.TOTL.ZS")
une_nat = wb("SL.UEM.TOTL.NE.ZS")
g_imf, pi_imf, u_imf = imf("NGDP_RPCH"), imf("PCPIPCH"), imf("LUR")
def_imf, debt_imf = imf("GGXCNL_NGDP"), imf("GGXWDG_NGDP")
share_imf = imf("PPPSH")

fr_g = g_imf["FRA"].loc[1980:2025]
fr_pi = pi_imf["FRA"].loc[1980:2025]
fr_u = u_imf["FRA"].loc[1980:2025]
calm = fr_g.drop(index=[2009, 2020, 2021], errors="ignore")
out["france"] = {
    "growth_1980_2025": ar1(fr_g) | {"mean_2010_2019": float(fr_g.loc[2010:2019].mean()),
                                     "mean_2015_2025_ex_covid": float(fr_g.loc[2015:2025].drop([2020, 2021]).mean()),
                                     "sd_ex_crises": float(calm.loc[1995:].std())},
    "inflation_1996_2025": ar1(fr_pi.loc[1996:2025]),
    "unemployment_1980_2025": ar1(fr_u),
    "imf_weo_projection": {
        "growth": {int(y): float(v) for y, v in g_imf["FRA"].loc[2024:2031].items()},
        "inflation": {int(y): float(v) for y, v in pi_imf["FRA"].loc[2024:2031].items()},
        "unemployment": {int(y): float(v) for y, v in u_imf["FRA"].loc[2024:2031].items()},
        "balance": {int(y): float(v) for y, v in def_imf["FRA"].loc[2024:2031].items()},
        "debt": {int(y): float(v) for y, v in debt_imf["FRA"].loc[2024:2031].items()},
        "ppp_share_world": {int(y): float(v) for y, v in share_imf["FRA"].loc[2024:2031].items()},
        "germany_growth": {int(y): float(v) for y, v in g_imf["DEU"].loc[2024:2031].items()},
    },
}

# Loi d'Okun (France, 1981-2025) : variation du chômage sur la croissance de l'année et de l'année précédente
du = fr_u.diff()
okd = pd.concat([du, fr_g, fr_g.shift(1)], axis=1).dropna()
okd.columns = ["du", "g", "g1"]
okd = okd.drop(index=[2020, 2021], errors="ignore")  # activité partielle : le lien emploi-activité est rompu
res = sm.OLS(okd["du"], sm.add_constant(okd[["g", "g1"]])).fit()
out["okun_france"] = {"coef_g": float(res.params["g"]), "coef_g_lag": float(res.params["g1"]),
                      "coef_total": float(res.params["g"] + res.params["g1"]),
                      "growth_stabilising_unemployment": float(-res.params["const"] / (res.params["g"] + res.params["g1"])),
                      "r2": float(res.rsquared), "resid_sd": float(np.sqrt(res.scale)), "n": int(res.nobs)}

# Courbe de Phillips réduite (France, 1996-2025) : inflation sur inflation zone euro passée et croissance
ez_pi = pi_imf[[c for c in EZ if c in pi_imf]].loc[1996:2025].mean(axis=1)
ph = pd.concat([fr_pi.loc[1996:2025], ez_pi, fr_g.shift(1).loc[1996:2025]], axis=1).dropna()
ph.columns = ["pi", "ezpi", "glag"]
res = sm.OLS(ph["pi"], sm.add_constant(ph[["ezpi", "glag"]])).fit()
out["phillips_france"] = {"beta_ez_inflation": float(res.params["ezpi"]), "beta_growth_lag": float(res.params["glag"]),
                          "resid_sd": float(np.sqrt(res.scale)), "r2": float(res.rsquared), "n": int(res.nobs)}

# ---------------------------------------------------------------- 2. Récessions et chocs communs
adv = g_imf[[c for c in ADV if c in g_imf]].loc[1980:2025]
ez = g_imf[[c for c in EZ if c in g_imf]].loc[1980:2025]
ez_avg = ez.mean(axis=1)
fr_rec_years = [int(y) for y, v in fr_g.items() if v < 0]
ez_rec_years = [int(y) for y, v in ez_avg.items() if v < 0]
# Composante commune : corrélation de la France avec la moyenne zone euro, bêta
cc = pd.concat([fr_g, ez_avg], axis=1).dropna()
cc.columns = ["fr", "ez"]
res = sm.OLS(cc["fr"], sm.add_constant(cc["ez"])).fit()
long_g = g["FRA"].loc[1961:2025]
out["recessions"] = {
    "france_years_negative_growth_1980_2025": fr_rec_years,
    "france_annual_freq_1980_2025": len(fr_rec_years) / len(fr_g),
    "france_annual_freq_1961_2025": float((long_g < 0).mean()),
    "ez_avg_years_negative_growth": ez_rec_years,
    "ez_annual_freq": len(ez_rec_years) / len(ez_avg),
    "advanced_country_year_freq": float((adv < 0).sum().sum() / adv.notna().sum().sum()),
    "advanced_depth_when_negative": q(adv.values[adv.values < 0]),
    "france_depth_when_negative": [float(v) for v in fr_g[fr_g < 0].values],
    "france_beta_to_ez": float(res.params["ez"]), "france_ez_r2": float(res.rsquared),
    "france_idio_sd": float(np.sqrt(res.scale)),
    "ez_growth_ar1": ar1(ez_avg), "ez_growth_ar1_ex_2009_2020": ar1(ez_avg.drop([2009, 2020, 2021])),
}

# Crises financières (JST, 18 pays avancés) : fréquence annuelle et perte de production
jst = pd.read_excel(RAW / "jst" / "JSTdatasetR6.xlsx")
counts["jst/JSTdatasetR6"] = int(jst.notna().sum().sum())
post = jst[jst.year >= 1950]
freq_post = float(post.crisisJST.mean())
freq_all = float(jst[(jst.year < 1914) | (jst.year >= 1950) | ((jst.year > 1918) & (jst.year < 1939))].crisisJST.mean())
losses = []
for _, r in jst[(jst.crisisJST == 1) & (jst.year >= 1950)].iterrows():
    s = jst[(jst.iso == r.iso)].set_index("year")["rgdpmad"]
    if r.year - 5 in s.index and r.year + 3 in s.index and r.year - 1 in s.index:
        trend = (s[r.year - 1] / s[r.year - 5]) ** (1 / 4) - 1
        gap = s[r.year + 3] / (s[r.year - 1] * (1 + trend) ** 4) - 1
        losses.append(100 * gap)
out["financial_crises_jst"] = {
    "annual_freq_per_country_1950_2020": freq_post, "annual_freq_per_country_1870_2020_ex_wars": freq_all,
    "n_crises_post1950": int(post.crisisJST.sum()),
    "gdp_per_capita_gap_vs_pre_trend_after_3y_pct": q(losses),
    "france_crisis_years": [int(y) for y in jst[(jst.iso == "FRA") & (jst.crisisJST == 1)].year],
}
# Taux longs réels et nominaux : dispersion historique de la variation à 1 an (pays avancés, depuis 1990)
lt = jst[jst.year >= 1990].pivot(index="year", columns="iso", values="ltrate")
out["long_rates_jst"] = {"annual_change_sd_since_1990": float(lt.diff().stack().std()),
                         "germany_ar1_since_1990": ar1(lt["DEU"])}

# ---------------------------------------------------------------- 3. Écart de taux et dette (zone euro)
ir = eurostat("irt_lt_mcby_a")
ir = ir[ir["geo"].isin(EZ2)].set_index("geo").drop(columns=["freq", "int_rt"]).T
ir.index = ir.index.astype(int)
gv = eurostat("gov_10dd_edpt1")
sel = gv[(gv.unit == "PC_GDP") & (gv.sector == "S13") & gv.geo.isin(EZ2)]
debt = sel[sel.na_item == "GD"].set_index("geo").drop(columns=["freq", "unit", "sector", "na_item"]).T
bal = sel[sel.na_item == "B9"].set_index("geo").drop(columns=["freq", "unit", "sector", "na_item"]).T
debt.index, bal.index = debt.index.astype(int), bal.index.astype(int)
rows = []
for geo in EZ2:
    if geo == "DE":
        continue
    for y in range(1999, 2026):
        try:
            s = ir.loc[y, geo] - ir.loc[y, "DE"]
            d = debt.loc[y - 1, geo] - debt.loc[y - 1, "DE"]
            b = bal.loc[y - 1, geo] - bal.loc[y - 1, "DE"]
            lvl = debt.loc[y - 1, geo]
        except KeyError:
            continue
        if not (np.isnan(s) or np.isnan(d) or np.isnan(b)):
            rows.append((geo, y, s, d, b, lvl))
pan = pd.DataFrame(rows, columns=["geo", "year", "spread", "ddebt", "dbal", "debt"])


def spread_reg(df: pd.DataFrame, fe: bool) -> dict:
    X = df[["ddebt", "dbal"]].copy()
    if fe:
        X = pd.concat([X, pd.get_dummies(df["geo"], drop_first=True, dtype=float)], axis=1)
    r = sm.OLS(df["spread"], sm.add_constant(X)).fit(cov_type="HC1")
    return {"bp_per_pt_debt": float(100 * r.params["ddebt"]), "se_debt_bp": float(100 * r.bse["ddebt"]),
            "bp_per_pt_balance": float(100 * r.params["dbal"]), "se_balance_bp": float(100 * r.bse["dbal"]),
            "resid_sd_bp": float(100 * np.sqrt(r.scale)), "r2": float(r.rsquared), "n": int(r.nobs)}


calm_p = pan[(pan.year <= 2009) | (pan.year >= 2015)]
calm_p = calm_p[calm_p.geo != "EL"]
stress_p = pan[(pan.year >= 2010) & (pan.year <= 2014)]
fr_sp = (ir["FR"] - ir["DE"]).loc[1999:2025]
out["spread_panel_euro"] = {
    "calm_pooled": spread_reg(calm_p, False), "calm_fixed_effects": spread_reg(calm_p, True),
    "all_years_pooled": spread_reg(pan, False), "stress_2010_2014_pooled": spread_reg(stress_p, False),
    "france_spread_bp": {int(y): round(float(100 * v)) for y, v in fr_sp.dropna().items()},
    "france_spread_ar1": ar1(100 * fr_sp),
    "spread_annual_change_sd_bp_calm": float(100 * calm_p.sort_values(["geo", "year"]).groupby("geo").spread.diff().std()),
    "max_annual_spread_bp_by_country": {EZ2[k]: round(float(100 * v)) for k, v in (ir.sub(ir["DE"], axis=0)).loc[1999:2025].max().items() if k != "DE"},
    "germany_10y_last": {int(y): float(v) for y, v in ir["DE"].loc[2019:2025].dropna().items()},
}

# Distribution de référence : variation de la dette publique sur dix ans (pays avancés, FMI)
dd = debt_imf[[c for c in ADV if c in debt_imf]].loc[1990:2025]
ch10 = (dd - dd.shift(10)).stack()
out["reference_debt_change_10y_advanced"] = q(ch10.values) | {"france_2015_2025": float(dd.loc[2025, "FRA"] - dd.loc[2015, "FRA"])}
bb = def_imf[[c for c in ADV if c in def_imf]].loc[1990:2025]
out["reference_balance_advanced"] = q(bb.stack().values)
# Consolidations : amélioration du solde sur 5 ans, pays avancés partant d'un déficit supérieur à 4 %
imp = []
for c in bb:
    for y in range(1990, 2021):
        if y in bb.index and y + 5 in bb.index and bb.loc[y, c] < -4 and not np.isnan(bb.loc[y + 5, c]):
            imp.append(bb.loc[y + 5, c] - bb.loc[y, c])
out["reference_balance_improvement_5y_from_deficit_over_4"] = q(imp)

# ---------------------------------------------------------------- 4. Bruit propre des indicateurs sociaux (France)
def fr_series(df: pd.DataFrame, cond: dict) -> pd.Series:
    m = df["geo"] == "FR"
    for k, v in cond.items():
        m &= df[k] == v
    s = df[m].drop(columns=[c for c in df.columns if not c[:4].isdigit()]).iloc[0]
    s.index = s.index.astype(int)
    return s.dropna()


soc = {}
pov = fr_series(eurostat("ilc_li02"), {"statinfo": "MED_EI", "unit": "PC", "rskpovth": "B_60", "sex": "T", "age": "TOTAL"}) \
    if True else None
soc["poverty_rate"] = {"last": {int(y): float(v) for y, v in pov.tail(6).items()}, "annual_change_sd": float(pov.loc[2005:].diff().std())}
gini = fr_series(eurostat("ilc_di12"), {"age": "TOTAL", "statinfo": "GINI_HND"})
soc["gini"] = {"last": {int(y): float(v) for y, v in gini.tail(6).items()}, "annual_change_sd": float(gini.diff().std())}
ghg_df = eurostat("env_air_gge")
ghg = fr_series(ghg_df, {"unit": "MIO_T", "airpol": "GHG", "src_crf": "TOTX4_MEMO"})
gr = 100 * ghg.pct_change()
gdp_g = fr_g.reindex(gr.index)
reg = pd.concat([gr, gdp_g], axis=1).dropna()
reg.columns = ["ghg", "gdp"]
res = sm.OLS(reg["ghg"], sm.add_constant(reg["gdp"])).fit()
soc["ghg"] = {"last_mt": {int(y): float(v) for y, v in ghg.tail(6).items()}, "y1990_mt": float(ghg.loc[1990]),
              "mean_annual_pct_2005_2019": float(gr.loc[2005:2019].mean()), "mean_annual_pct_2017_last": float(gr.loc[2017:].mean()),
              "elasticity_to_gdp_growth": float(res.params["gdp"]), "trend_at_zero_growth_pct": float(res.params["const"]),
              "resid_sd_pct": float(np.sqrt(res.scale))}
rf = eurostat("migr_resfirst")
perm = fr_series(rf, {"reason": "TOTAL", "citizen": "TOTAL", "duration": "TOTAL", "unit": "PER"})
soc["first_permits"] = {"last": {int(y): float(v) for y, v in perm.tail(6).items()},
                        "annual_pct_change_sd": float(100 * perm.pct_change().std())}
asy = eurostat("migr_asyappctza")
a = asy[(asy.geo == "FR") & (asy.citizen == "EXT_EU27_2020") & (asy.applicant == "FRST") & (asy.sex == "T") & (asy.unit == "PER") & (asy.age == "TOTAL")]
if len(a):
    s = a.drop(columns=[c for c in a.columns if not c[:4].isdigit()]).iloc[0].dropna()
    s.index = s.index.astype(int)
    soc["asylum_first_applications"] = {"last": {int(y): float(v) for y, v in s.tail(6).items()},
                                         "annual_pct_change_sd": float(100 * s.pct_change().std())}
hom = wb("VC.IHR.PSRC.P5")["FRA"].dropna()
soc["homicide_rate"] = {"last": {int(y): float(v) for y, v in hom.tail(6).items()}, "annual_change_sd": float(hom.diff().std())}
mil = wb("MS.MIL.XPND.GD.ZS")["FRA"].dropna()
soc["military_spending_pct_gdp"] = {"last": {int(y): float(v) for y, v in mil.tail(6).items()}}
le = wb("SP.DYN.LE00.IN")["FRA"].dropna()
soc["life_expectancy"] = {"last": {int(y): float(v) for y, v in le.tail(6).items()},
                          "mean_annual_gain_2000_2019": float(le.loc[2000:2019].diff().mean()),
                          "annual_change_sd_ex_2020": float(le.loc[2000:2019].diff().std())}
une = eurostat("une_rt_a")
soc["unemployment_eurostat"] = {int(y): float(v) for y, v in fr_series(une, {"age": "Y15-74", "unit": "PC_ACT", "sex": "T"}).tail(6).items()}
ren = eurostat("nrg_ind_ren")
soc["renewables_share"] = {k: {int(y): float(v) for y, v in fr_series(ren, {"nrg_bal": k, "unit": "PC"}).tail(4).items()}
                           for k in ["REN", "REN_ELC"] if len(ren[(ren.geo == "FR") & (ren.nrg_bal == k)])}
for code, name in [("RL.EST", "wgi_rule_of_law"), ("GE.EST", "wgi_gov_effectiveness"), ("PV.EST", "wgi_political_stability")]:
    df = wb(code)
    soc[name] = {"france_last": {int(y): float(v) for y, v in df["FRA"].dropna().tail(3).items()},
                 "change_10y_eu_sd": float((df[[c for c in EZ + ["POL", "HUN", "GBR", "SWE", "DNK"] if c in df]].diff(10)).stack().std()),
                 "hungary_2010_2023": [float(df.loc[2010, "HUN"]), float(df["HUN"].dropna().iloc[-1])],
                 "poland_2015_2023": [float(df.loc[2015, "POL"]), float(df["POL"].dropna().iloc[-1])],
                 "italy_2021_last": [float(df.loc[2021, "ITA"]), float(df["ITA"].dropna().iloc[-1])]}
out["social_series_france"] = soc

# ---------------------------------------------------------------- 5. Volumes de données
tot = 0
for p in (RAW / "worldbank").glob("*.json"):
    js = json.loads(p.read_text())
    tot += sum(1 for r in js[1] if r["value"] is not None) if len(js) > 1 and js[1] else 0
wb_total = tot
imf_total = 0
for p in (RAW / "imf").glob("*.json"):
    js = json.loads(p.read_text())
    for d in (js.get("values") or {}).values():
        imf_total += sum(len(v) for v in (d or {}).values())
es_total = 0
for p in (RAW / "eurostat").glob("*.tsv.gz"):
    with gzip.open(p, "rt") as f:
        next(f)
        for line in f:
            es_total += sum(1 for c in line.split("\t")[1:] if c.strip() not in (":", "", ": "))
polls = pd.read_csv(RAW / "sondages" / "mieuxvoter" / "presidentielle2027.csv")
out["data_volume"] = {"worldbank_values": wb_total, "imf_weo_values": imf_total, "eurostat_values": es_total,
                      "jst_values": counts["jst/JSTdatasetR6"], "poll_rows": int(len(polls)),
                      "total": wb_total + imf_total + es_total + counts["jst/JSTdatasetR6"] + int(len(polls))}

OUT.parent.mkdir(exist_ok=True)
OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1))
print(json.dumps({k: out[k] for k in ["okun_france", "phillips_france", "financial_crises_jst", "data_volume"]}, indent=1))
print("spread calm pooled", out["spread_panel_euro"]["calm_pooled"])
print("spread calm FE", out["spread_panel_euro"]["calm_fixed_effects"])
print("spread stress", out["spread_panel_euro"]["stress_2010_2014_pooled"])
print("recessions", {k: v for k, v in out["recessions"].items() if "years" not in k})
print("france", json.dumps(out["france"], indent=None)[:900])
print("debt10", out["reference_debt_change_10y_advanced"])
print("soc", json.dumps(out["social_series_france"], indent=None)[:2500])
