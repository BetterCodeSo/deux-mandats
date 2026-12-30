// Fonction de réaction budgétaire : comment les gouvernements français ont corrigé leurs déficits.
// Régression de la variation du solde primaire corrigé du cycle sur le déficit de l'année précédente
// (forme de Bohn, 1998, appliquée au déficit), France puis zone euro, données du FMI (data/raw/imf).
//   node scripts/calibrate_fiscal.mjs          affiche les estimations et écrit engine/calibration-fiscal.json
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Rng, hash } from '../engine/engine.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const load = (k) => {
  const fp = path.join(ROOT, 'data/raw/imf', k + '.json');
  if (!fs.existsSync(fp)) { console.error(`Fichier absent : ${fp}. Lancer d'abord python3 scripts/download_data.py`); process.exit(1); }
  return JSON.parse(fs.readFileSync(fp, 'utf8')).values[k];
};
const debt = load('GGXWDG_NGDP'), g = load('NGDP_RPCH'), bal = load('GGXCNL_NGDP');
const capb = load('GGCBP_G01_PGDP_PT'), pbHist = load('pb');
const CRISES = [2009, 2020, 2021]; // années où le solde bouge pour des raisons étrangères à la conduite ordinaire du budget
const LAST = 2025; // dernière année observée (les années suivantes de la base sont des prévisions)

function invert(M) {
  const n = M.length; const A = M.map((r, i) => [...r, ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))]);
  for (let i = 0; i < n; i++) {
    let p = i; for (let r = i + 1; r < n; r++) if (Math.abs(A[r][i]) > Math.abs(A[p][i])) p = r;
    [A[i], A[p]] = [A[p], A[i]]; const d = A[i][i]; for (let j = 0; j < 2 * n; j++) A[i][j] /= d;
    for (let r = 0; r < n; r++) if (r !== i) { const f = A[r][i]; for (let j = 0; j < 2 * n; j++) A[r][j] -= f * A[i][j]; }
  }
  return A.map((r) => r.slice(n));
}
function ols(X, y) {
  const n = X.length, k = X[0].length; const XtX = Array.from({ length: k }, () => Array(k).fill(0)), Xty = Array(k).fill(0);
  for (let i = 0; i < n; i++) for (let a = 0; a < k; a++) { Xty[a] += X[i][a] * y[i]; for (let b = 0; b < k; b++) XtX[a][b] += X[i][a] * X[i][b]; }
  const inv = invert(XtX); const beta = inv.map((r) => r.reduce((s, v, j) => s + v * Xty[j], 0));
  let rss = 0, tss = 0; const my = y.reduce((a, b) => a + b, 0) / n;
  for (let i = 0; i < n; i++) { const f = X[i].reduce((s, v, j) => s + v * beta[j], 0); rss += (y[i] - f) ** 2; tss += (y[i] - my) ** 2; }
  const s2 = rss / (n - k); return { beta, se: inv.map((r, j) => Math.sqrt(s2 * r[j])), r2: 1 - rss / tss, n, sd: Math.sqrt(s2) };
}
// lignes : [1, déficit(t-1), croissance(t), dette(t-1)] et variation du solde primaire
function rows(series, cs, y0, y1, skip) {
  const X = [], y = [], who = [];
  for (const c of cs) for (let t = y0; t <= y1; t++) {
    if (skip.includes(t)) continue;
    const d1 = bal[c]?.[t - 1], p0 = series[c]?.[t], p1 = series[c]?.[t - 1], gt = g[c]?.[t], b1 = debt[c]?.[t - 1];
    if ([d1, p0, p1, gt, b1].some((v) => v === null || v === undefined)) continue;
    X.push([1, -d1, gt, b1]); y.push(p0 - p1); who.push(c);
  }
  return { X, y, who };
}
const fmt = (r, labels) => labels.map((l, j) => `${l} ${r.beta[j].toFixed(3)} (${r.se[j].toFixed(3)})`).join('  ') + `  R² ${r.r2.toFixed(2)}  n=${r.n}  résidu ${r.sd.toFixed(2)}`;
const q = (a, p) => { const s = a.slice().sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };

console.log('Variation du solde primaire corrigé du cycle, en points de PIB potentiel, expliquée par le déficit de l\'année précédente\n');
const out = { source: 'FMI, Moniteur des finances publiques (GGCBP_G01_PGDP_PT) et Perspectives de l\'économie mondiale (GGXCNL_NGDP, NGDP_RPCH)', samples: {} };
for (const [name, series, y0] of [
  ['France 1996-2025, solde corrigé du cycle', capb, 1996],
  ['France 1991-2025, solde corrigé du cycle', capb, 1991],
  ['France 1982-2025, solde primaire brut et croissance', pbHist, 1982],
]) {
  const { X, y } = rows(series, ['FRA'], y0, LAST, CRISES);
  const X2 = series === capb ? X.map((r) => r.slice(0, 2)) : X.map((r) => r.slice(0, 3));
  const r = ols(X2, y);
  const anchor = series === capb ? -r.beta[0] / r.beta[1] : -(r.beta[0] + r.beta[2] * 1.2) / r.beta[1];
  console.log(name); console.log('  ' + fmt(r, series === capb ? ['constante', 'déficit(t-1)'] : ['constante', 'déficit(t-1)', 'croissance']));
  console.log('  déficit auquel l\'effort s\'annule : ' + anchor.toFixed(1) + ' % du PIB');
  // rééchantillonnage des années (bootstrap par paires), 5 000 tirages
  const rb = new Rng(hash('calibrage-budgetaire', name)); const phis = [], anchors = [];
  for (let b = 0; b < 5000; b++) {
    const idx = Array.from({ length: y.length }, () => Math.floor(rb.u() * y.length));
    const e = ols(idx.map((i) => X2[i]), idx.map((i) => y[i]));
    if (e.beta[1] <= 0.02) continue;
    phis.push(e.beta[1]); anchors.push(series === capb ? -e.beta[0] / e.beta[1] : -(e.beta[0] + e.beta[2] * 1.2) / e.beta[1]);
  }
  const ci = (a) => [q(a, 0.05), q(a, 0.5), q(a, 0.95)].map((v) => Math.round(100 * v) / 100);
  console.log(`  rééchantillonnage : coefficient ${ci(phis).join(' / ')} ; ancre ${ci(anchors).join(' / ')} (5e, 50e, 95e centiles)\n`);
  out.samples[name] = { phi: r.beta[1], se: r.se[1], anchor, r2: r.r2, n: r.n, resid_sd: r.sd, boot_phi: ci(phis), boot_anchor: ci(anchors) };
}
// asymétrie : la correction est-elle la même au-dessus et au-dessous de l'ancre ?
{
  const { X, y } = rows(capb, ['FRA'], 1991, LAST, CRISES);
  const a = 3.8; const r = ols(X.map((v) => [1, Math.max(0, v[1] - a), Math.min(0, v[1] - a)]), y);
  console.log('Asymétrie (France 1991-2025, ancre fixée à 3,8)'); console.log('  ' + fmt(r, ['constante', 'au-dessus', 'au-dessous']) + '\n');
  out.asymmetry = { above: r.beta[1], above_se: r.se[1], below: r.beta[2], below_se: r.se[2] };
}
// la correction dépend-elle de la majorité dont dispose le président, ou du calendrier électoral ?
{
  const cohab = [1986, 1987, 1993, 1994, 1997, 1998, 1999, 2000, 2001], rel = [1988, 1989, 1990, 1991, 1992, 2022, 2023, 2024, 2025];
  const weak = new Set([...cohab, ...rel]);
  const post = new Set([1982, 1989, 1996, 2003, 2008, 2013, 2018, 2023]), pre = new Set([1987, 1994, 2001, 2006, 2011, 2016, 2021]);
  const X = [], y = [];
  for (let t = 1991; t <= LAST; t++) {
    if (CRISES.includes(t) || capb.FRA[t] === undefined || capb.FRA[t - 1] === undefined) continue;
    const d = -bal.FRA[t - 1] - 3.8;
    X.push([1, d, weak.has(t) ? d : 0, weak.has(t) ? 1 : 0, post.has(t) ? 1 : 0, pre.has(t) ? 1 : 0]); y.push(capb.FRA[t] - capb.FRA[t - 1]);
  }
  const r = ols(X, y);
  console.log('Majorité et calendrier (France 1991-2025)');
  console.log('  ' + fmt(r, ['constante', 'déficit − 3,8', '× sans majorité absolue', 'sans majorité absolue', 'après la présidentielle', 'avant la présidentielle']) + '\n');
  out.majority = { interaction: r.beta[2], interaction_se: r.se[2], post_election: r.beta[4], post_election_se: r.se[4], pre_election: r.beta[5], pre_election_se: r.se[5] };
}
// panel zone euro, effets fixes par pays
{
  const EA = ['FRA', 'DEU', 'ITA', 'ESP', 'NLD', 'BEL', 'AUT', 'PRT', 'FIN', 'IRL', 'GRC'];
  const { X, y, who } = rows(capb, EA, 1996, LAST, CRISES);
  const by = {}; who.forEach((c, i) => { (by[c] ||= []).push(i); });
  const Xc = X.map((r) => [r[1], r[3]]), yc = y.slice();
  for (const idx of Object.values(by)) {
    for (let j = 0; j < 2; j++) { const m = idx.reduce((s, i) => s + Xc[i][j], 0) / idx.length; idx.forEach((i) => { Xc[i][j] -= m; }); }
    const my = idx.reduce((s, i) => s + y[i], 0) / idx.length; idx.forEach((i) => { yc[i] = y[i] - my; });
  }
  const r1 = ols(Xc.map((r) => [r[0]]), yc), r2 = ols(Xc, yc);
  console.log('Zone euro, onze pays, effets fixes, 1996-2025 hors 2009, 2020 et 2021');
  console.log('  ' + fmt(r1, ['déficit(t-1)'])); console.log('  ' + fmt(r2, ['déficit(t-1)', 'dette(t-1)']) + '\n');
  out.euro_area = { phi: r1.beta[0], se: r1.se[0], n: r1.n, with_debt: { phi: r2.beta[0], debt: r2.beta[1], debt_se: r2.se[1] } };
}
// ce que la règle prédit pour les années récentes, et ce qui a été observé
console.log('France, effort observé et effort prédit par la règle 0,28 × (déficit − 3,8)');
for (let t = 2011; t <= LAST; t++) {
  if (CRISES.includes(t)) continue;
  const obs = capb.FRA[t] - capb.FRA[t - 1], pred = 0.28 * (-bal.FRA[t - 1] - 3.8);
  console.log(`  ${t}  déficit précédent ${(-bal.FRA[t - 1]).toFixed(1)}  observé ${obs >= 0 ? '+' : ''}${obs.toFixed(1)}  prédit ${pred >= 0 ? '+' : ''}${pred.toFixed(1)}`);
}
fs.writeFileSync(path.join(ROOT, 'engine/calibration-fiscal.json'), JSON.stringify(out, null, 1) + '\n');
console.log('\nÉcrit : engine/calibration-fiscal.json');
