#!/usr/bin/env python3
"""Télécharge les jeux de données publics utilisés pour le calibrage.

Sorties : data/raw/<source>/... et data/raw/MANIFEST.json (URL, date, taille).
Bibliothèque standard uniquement. Relançable : un fichier déjà présent est conservé.
"""
from __future__ import annotations

import concurrent.futures as cf
import shutil
import subprocess
import datetime as dt
import json
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "data" / "raw"
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"

WB = {
    "NY.GDP.MKTP.KD.ZG": "Croissance du PIB réel (%)",
    "NY.GDP.PCAP.KD.ZG": "Croissance du PIB par habitant (%)",
    "NY.GDP.PCAP.PP.KD": "PIB par habitant, PPA constants",
    "NY.GDP.MKTP.CD": "PIB en dollars courants",
    "FP.CPI.TOTL.ZG": "Inflation, prix à la consommation (%)",
    "SL.UEM.TOTL.ZS": "Chômage, estimation OIT (%)",
    "SL.UEM.TOTL.NE.ZS": "Chômage, estimation nationale (%)",
    "SL.EMP.TOTL.SP.ZS": "Taux d'emploi 15 ans et plus (%)",
    "GC.DOD.TOTL.GD.ZS": "Dette de l'administration centrale (% PIB)",
    "GC.XPN.TOTL.GD.ZS": "Dépenses de l'administration centrale (% PIB)",
    "GC.TAX.TOTL.GD.ZS": "Recettes fiscales (% PIB)",
    "NE.TRD.GNFS.ZS": "Commerce extérieur (% PIB)",
    "BN.CAB.XOKA.GD.ZS": "Solde courant (% PIB)",
    "NE.GDI.FTOT.ZS": "Formation brute de capital fixe (% PIB)",
    "BX.KLT.DINV.WD.GD.ZS": "IDE entrants (% PIB)",
    "SI.POV.GINI": "Indice de Gini",
    "SP.DYN.LE00.IN": "Espérance de vie à la naissance",
    "SP.DYN.TFRT.IN": "Indice de fécondité",
    "SP.POP.TOTL": "Population",
    "SM.POP.NETM": "Solde migratoire",
    "MS.MIL.XPND.GD.ZS": "Dépenses militaires (% PIB)",
    "VC.IHR.PSRC.P5": "Homicides pour 100 000 habitants",
    "SE.XPD.TOTL.GD.ZS": "Dépenses publiques d'éducation (% PIB)",
    "SH.XPD.CHEX.GD.ZS": "Dépenses de santé (% PIB)",
    "EG.ELC.NUCL.ZS": "Part du nucléaire dans l'électricité (%)",
    "EG.ELC.RNEW.ZS": "Part des renouvelables dans l'électricité (%)",
    "EN.GHG.ALL.MT.CE.AR5": "Émissions de GES hors UTCATF (Mt CO2e)",
    "EN.GHG.CO2.PC.CE.AR5": "Émissions de CO2 par habitant (t)",
    "DT.ODA.ODAT.GN.ZS": "APD reçue (% RNB)",
    "GE.EST": "WGI, efficacité des pouvoirs publics",
    "RL.EST": "WGI, État de droit",
    "CC.EST": "WGI, maîtrise de la corruption",
    "VA.EST": "WGI, voix et responsabilité",
    "PV.EST": "WGI, stabilité politique",
    "RQ.EST": "WGI, qualité de la réglementation",
}

IMF = {
    "NGDP_RPCH": "Croissance du PIB réel",
    "PCPIPCH": "Inflation moyenne",
    "LUR": "Taux de chômage",
    "GGXCNL_NGDP": "Solde public (% PIB)",
    "GGXONLB_G01_GDP_PT": "Solde primaire (% PIB), Moniteur des finances publiques",
    "GGCBP_G01_PGDP_PT": "Solde primaire corrigé du cycle (% PIB potentiel), Moniteur des finances publiques",
    "GGCB_G01_PGDP_PT": "Solde corrigé du cycle (% PIB potentiel), Moniteur des finances publiques",
    "pb": "Solde primaire depuis 1880 (% PIB), base Public Finances in Modern History",
    "ie": "Charge d'intérêts depuis 1880 (% PIB), base Public Finances in Modern History",
    "GGXWDG_NGDP": "Dette publique brute (% PIB)",
    "rev": "Recettes publiques depuis 1800 (% PIB), base Public Finances in Modern History",
    "exp": "Dépenses publiques depuis 1800 (% PIB), base Public Finances in Modern History",
    "BCA_NGDPD": "Solde courant (% PIB)",
    "NGDPD": "PIB en dollars courants (milliards)",
    "PPPSH": "Part du PIB mondial en PPA (%)",
    "NGDPDPC": "PIB par habitant en dollars",
    "LP": "Population (millions)",
}

EUROSTAT = {
    "gov_10dd_edpt1": "Déficit et dette publics (PDE)",
    "irt_lt_mcby_a": "Taux longs, critère de convergence (annuel)",
    "une_rt_a": "Chômage annuel",
    "prc_hicp_aind": "IPCH, indices annuels",
    "nama_10_gdp": "PIB et principaux agrégats",
    "ilc_li02": "Taux de risque de pauvreté",
    "ilc_di12": "Coefficient de Gini du revenu disponible",
    "env_air_gge": "Émissions de gaz à effet de serre",
    "migr_resfirst": "Premiers titres de séjour",
    "migr_asyappctza": "Demandes d'asile annuelles",
    "gov_10a_exp": "Dépenses publiques par fonction (COFOG)",
    "nrg_ind_ren": "Part des renouvelables",
    "lfsi_emp_a": "Taux d'emploi annuel",
    "tipsgo10": "Dette publique consolidée",
    "crim_off_cat": "Infractions enregistrées par catégorie",
}

OTHER = [
    ("jst/JSTdatasetR6.xlsx", "https://www.macrohistory.net/app/download/9834512569/JSTdatasetR6.xlsx",
     "Jordà-Schularick-Taylor Macrohistory Database R6"),
    ("geo/departements.geojson",
     "https://raw.githubusercontent.com/gregoiredavid/france-geojson/master/departements-version-simplifiee.geojson",
     "Contours simplifiés des départements (france-geojson, d'après IGN)"),
    ("geo/regions.geojson",
     "https://raw.githubusercontent.com/gregoiredavid/france-geojson/master/regions-version-simplifiee.geojson",
     "Contours simplifiés des régions (france-geojson, d'après IGN)"),
]


def fetch(url: str, dest: Path, tries: int = 4, timeout: int = 120) -> dict:
    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.exists() and dest.stat().st_size > 200:
        return {"url": url, "path": str(dest.relative_to(ROOT)), "bytes": dest.stat().st_size, "cached": True}
    err = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "*/*"})
            with urllib.request.urlopen(req, timeout=timeout) as r:
                data = r.read()
            dest.write_bytes(data)
            return {"url": url, "path": str(dest.relative_to(ROOT)), "bytes": len(data), "cached": False}
        except (urllib.error.URLError, TimeoutError, ConnectionError, OSError) as e:  # noqa: PERF203
            err = repr(e)
            # certains serveurs (FMI) refusent urllib et acceptent curl
            if isinstance(e, urllib.error.HTTPError) and e.code == 403 and shutil.which("curl"):
                got = subprocess.run(["curl", "-sL", "-m", str(timeout), "-o", str(dest), url], check=False)
                if got.returncode == 0 and dest.exists() and dest.stat().st_size > 200:
                    return {"url": url, "path": str(dest.relative_to(ROOT)), "bytes": dest.stat().st_size, "cached": False}
            time.sleep(2 * (i + 1))
    return {"url": url, "path": str(dest.relative_to(ROOT)), "bytes": 0, "error": err}


def jobs() -> list[tuple[str, Path, str]]:
    out = []
    for code, label in WB.items():
        url = f"https://api.worldbank.org/v2/country/all/indicator/{code}?format=json&per_page=20000&date=1960:2025"
        out.append((url, RAW / "worldbank" / f"{code}.json", f"Banque mondiale WDI/WGI : {label}"))
    for code, label in IMF.items():
        out.append((f"https://www.imf.org/external/datamapper/api/v1/{code}", RAW / "imf" / f"{code}.json",
                    f"FMI WEO (DataMapper) : {label}"))
    for code, label in EUROSTAT.items():
        url = f"https://ec.europa.eu/eurostat/api/dissemination/sdmx/2.1/data/{code}?format=TSV&compressed=true"
        out.append((url, RAW / "eurostat" / f"{code}.tsv.gz", f"Eurostat : {label}"))
    for rel, url, label in OTHER:
        out.append((url, RAW / rel, label))
    return out


def main() -> int:
    todo = jobs()
    results = []
    with cf.ThreadPoolExecutor(max_workers=8) as ex:
        futs = {ex.submit(fetch, url, dest): (url, dest, label) for url, dest, label in todo}
        for f in cf.as_completed(futs):
            url, dest, label = futs[f]
            r = f.result()
            r["label"] = label
            r["fetched_at"] = dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds")
            results.append(r)
            status = "ERREUR " + str(r.get("error")) if r.get("error") else f"{r['bytes']:>11,d} o"
            print(f"{status}  {r['path']}", flush=True)
    results.sort(key=lambda r: r["path"])
    (RAW / "MANIFEST.json").write_text(json.dumps(results, ensure_ascii=False, indent=1))
    bad = [r for r in results if r.get("error")]
    print(f"\n{len(results) - len(bad)} fichiers, {sum(r['bytes'] for r in results) / 1e6:.1f} Mo, {len(bad)} échecs")
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
