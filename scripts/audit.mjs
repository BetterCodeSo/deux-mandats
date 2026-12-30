// Audit du moteur : tests de neutralité, convergence Monte-Carlo, sensibilité aux hypothèses.
//   node scripts/audit.mjs                 tout, avec les tailles par défaut
//   node scripts/audit.mjs neutralite      un seul volet (neutralite, convergence, sensibilite, structure)
//   node scripts/audit.mjs structure 4000  nombre de mondes
// Le volet « neutralite » sort avec un code d'erreur si un test échoue : il sert de test de non-régression.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { P } from '../engine/params.js';
import { genWorld, simulate, prepare, deterministicReference } from '../engine/engine.js';
import { INDICATORS } from '../engine/indicators.js';
import { CANDIDATES } from '../engine/candidates.js';
import { loadProgrammes } from './batch.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const what = process.argv[2] && !/^\d+$/.test(process.argv[2]) ? process.argv[2] : 'tout';
const Narg = +(process.argv.find((a) => /^\d+$/.test(a)) || 0);
const KEYS = INDICATORS.map((i) => i.k);
const T = 11;

const clone = (o) => JSON.parse(JSON.stringify(o));
const quant = (a, p) => { const s = Float64Array.from(a).sort(); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };
const median = (a) => quant(a, 0.5);
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const sd = (a) => { const m = mean(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length - 1)); };
const pad = (s, n) => String(s).padStart(n);

// Simule N mondes pour une liste de programmes ; renvoie les valeurs de fin de période par programme et par indicateur.
export function run(Pm, progs, N, prefix = 'a', year = T - 1) {
  prepare(Pm);
  const out = {}; for (const p of progs) { out[p.id] = { sum: [] }; for (const k of KEYS) out[p.id][k] = new Float64Array(N); }
  const worlds = [];
  for (let i = 0; i < N; i++) {
    const W = genWorld(Pm, prefix + i); worlds.push(W);
    for (const p of progs) { const o = simulate(Pm, p, prefix + i, W); for (const k of KEYS) out[p.id][k][i] = o.s[k][year]; out[p.id].sum.push(o.sum); }
  }
  return { out, worlds };
}
// corrélation de rangs de Spearman
function ranks(a) { const idx = Array.from(a.keys()).sort((i, j) => a[i] - a[j]); const r = new Float64Array(a.length); idx.forEach((i, k) => { r[i] = k; }); return r; }
function spearman(a, b) { const ra = ranks(a), rb = ranks(b); const n = a.length, m = (n - 1) / 2; let sab = 0, saa = 0, sbb = 0; for (let i = 0; i < n; i++) { sab += (ra[i] - m) * (rb[i] - m); saa += (ra[i] - m) ** 2; sbb += (rb[i] - m) ** 2; } return sab / Math.sqrt(saa * sbb); }

let failed = 0;
const check = (ok, label, detail = '') => { console.log((ok ? '  ok      ' : '  ÉCHEC   ') + label + (detail ? ' : ' + detail : '')); if (!ok) failed++; };

// ------------------------------------------------------------------ 1. neutralité
function neutralite() {
  console.log('\nNeutralité du moteur');
  const progs = loadProgrammes();
  const N = Narg || 300;
  const same = (a, b) => KEYS.every((k) => a[k].every((v, i) => v === b[k][i] || (Number.isNaN(v) && Number.isNaN(b[k][i]))));

  // 1. le résultat ne dépend pas du nom donné au programme
  const base = run(P, progs, N).out;
  const renamed = progs.map((p, i) => ({ ...p, id: 'programme-' + 'zyxwv'[i], name: 'Programme ' + i }));
  const r2 = run(P, renamed, N).out;
  check(progs.every((p, i) => same(base[p.id], r2[renamed[i].id])), 'un programme renommé donne les mêmes trajectoires, monde par monde');

  // 2. ni de l'ordre dans lequel les programmes sont simulés
  const r3 = run(P, progs.slice().reverse(), N).out;
  check(progs.every((p) => same(base[p.id], r3[p.id])), 'l\'ordre de simulation ne change rien');

  // 3. deux candidats qui porteraient le même programme, avec les mêmes chances de majorité, obtiennent le même bilan
  const twin = [progs[0], { ...clone(progs[0]), id: 'jumeau' }];
  const r4 = run(P, twin, N).out;
  check(same(r4[progs[0].id], r4.jumeau), 'deux candidats au programme identique obtiennent le même résultat');

  // 4. échanger les programmes de deux candidats échange leurs résultats (le moteur ne connaît pas les personnes)
  const swap = [{ ...clone(progs[0]), id: progs[1].id }, { ...clone(progs[1]), id: progs[0].id }];
  const r5 = run(P, swap, N).out;
  check(same(base[progs[0].id], r5[progs[1].id]) && same(base[progs[1].id], r5[progs[0].id]), 'échanger deux programmes échange les résultats');

  // 5. le code du moteur ne nomme aucun candidat ni aucun parti
  const words = CANDIDATES.flatMap((c) => [c.id, c.short, c.party, c.initials]).map((w) => w.toLowerCase());
  const hits = [];
  for (const f of ['engine/engine.js', 'engine/params.js', 'engine/indicators.js', 'engine/texts.js', 'engine/ranking.js']) {
    const fp = path.join(ROOT, f); if (!fs.existsSync(fp)) continue;
    const src = fs.readFileSync(fp, 'utf8').toLowerCase();
    for (const w of words) { const re = new RegExp('(^|[^a-zà-ÿ])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-zà-ÿ]|$)'); if (re.test(src)) hits.push(f + ' : « ' + w + ' »'); }
  }
  check(hits.length === 0, 'aucun nom de candidat ou de parti dans le moteur', hits.join(', '));

  // 6. les paramètres politiques communs sont bien communs
  const commons = ['coalition', 'senat', 'pCensure', 'pDissol', 'apprShift'];
  const diff = commons.filter((k) => new Set(CANDIDATES.map((c) => c.politics[k])).size > 1);
  check(diff.length === 0, 'paramètres politiques communs identiques pour les cinq', diff.join(', '));

  // 7. ni du nom des mesures : leur sort se tire sur leur contenu
  const anon = progs.map((p) => ({ ...clone(p), measures: p.measures.map((m, i) => ({ ...clone(m), id: 'mesure-' + (i * 7919 % 1009), title: 'x', desc: 'x' })) }));
  const r6 = run(P, anon, N).out;
  check(progs.every((p) => same(base[p.id], r6[p.id])), 'des mesures renommées donnent les mêmes trajectoires, monde par monde');

  // 8. ni de l'ordre des mesures dans le fichier (à l'arrondi des sommes près)
  const close = (a, b) => KEYS.every((k) => a[k].every((v, i) => Math.abs(v - b[k][i]) <= 1e-9 * Math.max(1, Math.abs(v)) || (Number.isNaN(v) && Number.isNaN(b[k][i]))));
  const shuffled = progs.map((p) => ({ ...clone(p), measures: clone(p.measures).reverse() }));
  const r7 = run(P, shuffled, N).out;
  check(progs.every((p) => close(base[p.id], r7[p.id])), 'l\'ordre des mesures dans un programme ne change rien');

  // 9. la loterie des législatives de 2032 est la moyenne des cinq loteries de 2027, pas celle d'un candidat
  const avg = (k) => mean(CANDIDATES.map((c) => c.politics.maj[k]));
  const gap = Math.max(...['abs', 'rel', 'cohab'].map((k) => Math.abs(avg(k) - P.pol.maj2[k])));
  check(gap < 0.002, 'la loterie commune de 2032 est la moyenne des cinq', 'écart ' + gap.toFixed(4));

  // 10. le tendanciel reproduit la trajectoire officielle quand il n'y a ni aléa ni mesure
  prepare(P);
  const d = deterministicReference(P);
  const err = Math.max(...['g', 'u', 'housing', 'lowc', 'defense', 'retbal', 'retage', 'land'].map((k) => Math.max(...d.s[k].map((v, t) => Math.abs(v - P.ref[k][t])))));
  check(err < 1e-9, 'sans aléa ni mesure, le moteur rend le tendanciel', 'écart maximal ' + err.toExponential(1));

  // 11. aucun indicateur composite du modèle n'est orienté s'il agrège des critères de position
  const oriented = INDICATORS.filter((i) => ['influence', 'attract'].includes(i.k) && i.sens !== 'neutre').map((i) => i.k);
  check(oriented.length === 0, 'les indices composites qui agrègent des choix de position ne sont pas orientés', oriented.join(', '));
}

// ------------------------------------------------------------------ 2. convergence Monte-Carlo
function convergence() {
  const N = Narg || 20000, B = 20;
  console.log(`\nConvergence : ${N} mondes, ${B} lots de ${N / B}`);
  const progs = loadProgrammes();
  const { out } = run(P, progs, N, 'm');
  const keys = ['debt', 'def', 'u', 'pp', 'gdp', 'ghg', 'pov', 'influence'];
  console.log('  erreur type de la médiane 2037 (méthode des lots), au pire des cinq programmes');
  for (const k of keys) {
    let worst = 0, ref = 0;
    for (const p of progs) {
      const a = out[p.id][k]; const meds = [];
      for (let b = 0; b < B; b++) meds.push(median(a.subarray(b * N / B, (b + 1) * N / B)));
      const se = sd(meds) / Math.sqrt(B); if (se > worst) { worst = se; ref = median(a); }
    }
    console.log('    ' + k.padEnd(10) + pad(worst.toFixed(3), 8) + '   (médiane ' + ref.toFixed(1) + ')');
  }
  // plus petit écart entre deux programmes, rapporté à son erreur type : en dessous de 2, l'ordre des médianes n'est pas établi
  console.log('  écarts de médianes entre programmes non distinguables du bruit (|écart| < 2 erreurs types)');
  let none = true;
  for (const k of KEYS) {
    for (let i = 0; i < progs.length; i++) for (let j = i + 1; j < progs.length; j++) {
      const a = out[progs[i].id][k], b = out[progs[j].id][k]; const d = [];
      for (let q = 0; q < B; q++) d.push(median(a.subarray(q * N / B, (q + 1) * N / B)) - median(b.subarray(q * N / B, (q + 1) * N / B)));
      const m = mean(d), se = sd(d) / Math.sqrt(B);
      if (Math.abs(m) < 2 * se || se === 0 && m === 0) { none = false; console.log('    ' + k.padEnd(10) + (progs[i].id + ' et ' + progs[j].id).padEnd(28) + 'écart ' + m.toFixed(3) + ' ± ' + se.toFixed(3)); }
    }
  }
  if (none) console.log('    aucun');
  console.log(`  part de mondes (une proportion p) : erreur type au plus ${(100 * Math.sqrt(0.25 / N)).toFixed(2)} point avec ${N} mondes, ${(100 * Math.sqrt(0.25 / 2023)).toFixed(1)} point avec les 2 023 mondes de la page`);
}

// ------------------------------------------------------------------ 3. sensibilité globale aux lois tirées
function sensibilite() {
  const N = Narg || 4000;
  console.log(`\nSensibilité globale : corrélations de rangs entre les paramètres tirés et les résultats de 2037 (${N} mondes)`);
  const progs = loadProgrammes();
  const { out, worlds } = run(P, progs, N, 'm');
  const inputs = {};
  for (const k of Object.keys(P.elast)) inputs['loi ' + k] = worlds.map((w) => w.E[k]);
  inputs['monde zK (école demande/offre)'] = worlds.map((w) => w.zK);
  inputs['monde zM (nervosité des marchés)'] = worlds.map((w) => w.zM);
  inputs['monde chocs de demande cumulés'] = worlds.map((w) => w.shock.reduce((a, b) => a + b, 0));
  inputs['monde taux allemand moyen'] = worlds.map((w) => mean(w.bund));
  inputs['monde gain de productivité IA'] = worlds.map((w) => w.aiRate);
  for (const [lev, list] of Object.entries(P.levers)) list.fx.forEach((f, j) => { inputs[`levier ${lev} sur ${f.on}`] = worlds.map((w) => w.FX[lev][j].v); });
  const names = Object.keys(inputs).filter((n) => new Set(inputs[n]).size > 10);
  const top = (y, n = 6) => names.map((nm) => [nm, spearman(inputs[nm], y)]).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1])).slice(0, n);
  for (const k of ['debt', 'pp', 'u', 'ghg']) {
    console.log(`\n  ${k} : ce qui déplace le niveau de chaque programme`);
    for (const p of progs) console.log('    ' + p.id.padEnd(11) + top(out[p.id][k], 4).map(([n, r]) => `${n} ${r.toFixed(2)}`).join(' ; '));
    console.log(`  ${k} : ce qui déplace l'écart entre deux programmes`);
    for (let i = 0; i < progs.length; i++) for (let j = i + 1; j < progs.length; j++) {
      const d = Float64Array.from(out[progs[i].id][k], (v, q) => v - out[progs[j].id][k][q]);
      const share = d.filter((v) => v > 0).length / N;
      console.log('    ' + (progs[i].id + ' − ' + progs[j].id).padEnd(26) + `positif dans ${pad((100 * share).toFixed(0), 3)} % des mondes ; ` + top(d, 3).map(([n, r]) => `${n} ${r.toFixed(2)}`).join(' ; '));
    }
  }
}

// ------------------------------------------------------------------ 4. hypothèses de structure, une à la fois
export const STRUCTURE = [
  ['référence', (Pm) => Pm],
  ['second mandat aussi actif que le premier', (Pm) => { Pm.pol.secondTerm = 1; }],
  ['second mandat à l\'arrêt', (Pm) => { Pm.pol.secondTerm = 0.2; }],
  ['mesures tentées plus vite', (Pm) => { Pm.pol.pTry = Pm.pol.pTry.map((x) => Math.min(1, x * 1.4)); }],
  ['mesures tentées moins vite', (Pm) => { Pm.pol.pTry = Pm.pol.pTry.map((x) => x * 0.6); }],
  ['marchés plus patients (crise à 320 pb)', (Pm) => { Pm.mkt.crisisAt = 320; }],
  ['marchés moins patients (crise à 200 pb)', (Pm) => { Pm.mkt.crisisAt = 200; }],
  ['multiplicateurs hauts', (Pm) => { for (const k of Object.keys(Pm.elast)) if (k.startsWith('mult_')) Pm.elast[k].r = Pm.elast[k].r.map((x) => x * 1.3); }],
  ['multiplicateurs bas', (Pm) => { for (const k of Object.keys(Pm.elast)) if (k.startsWith('mult_')) Pm.elast[k].r = Pm.elast[k].r.map((x) => x * 0.7); }],
  ['effets d\'offre doublés', (Pm) => { for (const k of Object.keys(Pm.elast)) if (k.startsWith('sup_') || k.startsWith('nairu_')) Pm.elast[k].r = Pm.elast[k].r.map((x) => x * 2); }],
  ['effets d\'offre nuls', (Pm) => { for (const k of Object.keys(Pm.elast)) if (k.startsWith('sup_') || k.startsWith('nairu_')) Pm.elast[k].r = [0, 0, 0]; }],
  ['programme chiffré seul, sans réaction budgétaire', (Pm) => { Pm.elast.frf_phi.r = [0, 0, 0]; }],
  ['trajectoire de déficit annoncée tenue pour acquise', (Pm) => { Pm.fisc.announceCredit = 1; }],
  ['réaction budgétaire composée comme les économies du programme', (Pm) => { Pm.fisc.ownMix = true; }],
  ['règle constitutionnelle sans effet', (Pm) => { Pm.elast.rule_anchor.r = [0, 0, 0]; }],
  ['BCE toujours intransigeante envers un pays en conflit avec l\'Union', (Pm) => { Pm.mkt.pEcbStrict = 1; }],
  ['BCE toujours accommodante', (Pm) => { Pm.mkt.pEcbStrict = 0; }],
  ['règle de partage des économies toujours tenue', (Pm) => { Pm.pol.pTied = 1; }],
  ['règle de partage des économies jamais tenue', (Pm) => { Pm.pol.pTied = 0; }],
  ['économies de fonctionnement sans effet sur les services', (Pm) => { Pm.elast.svc_cut.r = [0, 0, 0]; }],
  ['économies de fonctionnement à plein effet sur les services', (Pm) => { Pm.elast.svc_cut.r = [1, 1, 1]; }],
  ['réaction budgétaire faite à 60 % de dépenses', (Pm) => { Pm.fisc.adjMix = { g_cons: 0.3, tr_mid: 0.3, tax_hh: 0.25, tax_biz: 0.15 }; }],
  ['solde primaire tendanciel de la mission de juillet 2026', (Pm) => { Pm.ref.pb = Pm.ref.pb.map((x, t) => (t < 2 ? -3.0 : -3.1)); }],
  ['fiscalité du capital sans effet sur l\'incertitude', (Pm) => { Pm.elast.unc_tax_top.r = [0, 0, 0]; }],
  ['persistance courte de l\'impulsion budgétaire', (Pm) => { Pm.elast.gap_rho_fisc.r = [0.6, 0.6, 0.6]; }],
  ['même soutien parlementaire pour toute mesure', (Pm) => { Pm.pol.consFam = [null, 1, 1, 1, 1, 1]; }],
  ['retraits à 35 % quel que soit le type de contestation', (Pm) => { for (const c of Pm.pol.clines) if (c) c.wd = 0.35; }],
  ['une fronde coûte autant qu\'un mouvement de rue', (Pm) => { Pm.pol.sevFronde = 1; }],
];
export const STRUCTURE_PROG = [
  ['économies chiffrées par le seul candidat prises à leur valeur annoncée', (p) => { for (const m of p.measures) for (const l of m.lines || []) if (l[2]) l[2] = [1, 1]; }],
  ['aucune contestation', (p) => { for (const m of p.measures) delete m.cline; }],
  ['aucun risque juridique', (p) => { for (const m of p.measures) { delete m.pLegal; delete m.legal; } }],
  ['codage neutre : ni conflit, ni risque juridique, ni soutien parlementaire réduit', (p) => { for (const m of p.measures) { delete m.cline; delete m.pLegal; delete m.legal; delete m.fam; } }],
  ['mêmes chances de majorité pour les cinq dès 2027', (p) => { p.politics = { ...p.politics, maj: { ...P.pol.maj2 } }; delete p.politics.dissolveAt; delete p.politics.maj0; }],
];
function structure() {
  const N = Narg || 3000;
  console.log(`\nHypothèses de structure, une à la fois (${N} mondes) : médianes 2037 et ordre des programmes`);
  const base = loadProgrammes();
  const keys = ['debt', 'def', 'u', 'pp', 'gdpcap', 'pov', 'ghg', 'health'];
  const order = (out, k) => base.map((p) => p.id).sort((a, b) => median(out[a][k]) - median(out[b][k]));
  let ref = null; const flips = {};
  const one = (name, Pm, progs) => {
    const { out } = run(Pm, progs, N, 'm');
    console.log('\n  ' + name);
    console.log('    ' + ''.padEnd(11) + keys.map((k) => pad(k, 10)).join(''));
    for (const p of progs) console.log('    ' + p.id.padEnd(11) + keys.map((k) => pad(median(out[p.id][k]).toFixed(1), 10)).join(''));
    const ord = Object.fromEntries(keys.map((k) => [k, order(out, k)]));
    if (!ref) ref = ord;
    else for (const k of keys) if (ord[k][0] !== ref[k][0] || ord[k][4] !== ref[k][4]) (flips[k] ||= []).push(`${name} : ${ord[k].join(' < ')}`);
  };
  for (const [name, f] of STRUCTURE) { const Pm = clone(P); f(Pm); one(name, Pm, base); }
  for (const [name, f] of STRUCTURE_PROG) { const progs = base.map((p) => { const q = clone(p); f(q); return q; }); one(name, clone(P), progs); }
  console.log('\n  Ordre des médianes dans le cas de référence (du plus bas au plus haut)');
  for (const k of keys) console.log('    ' + k.padEnd(10) + ref[k].join(' < '));
  console.log('\n  Variantes où le premier ou le dernier change');
  if (!Object.keys(flips).length) console.log('    aucune');
  for (const [k, list] of Object.entries(flips)) { console.log('    ' + k); for (const l of list) console.log('      ' + l); }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const t0 = Date.now();
  if (what === 'tout' || what === 'neutralite') neutralite();
  if (what === 'tout' || what === 'convergence') convergence();
  if (what === 'tout' || what === 'sensibilite') sensibilite();
  if (what === 'tout' || what === 'structure') structure();
  console.log(`\n${((Date.now() - t0) / 1000).toFixed(0)} s` + (failed ? `, ${failed} test(s) en échec` : ''));
  if (failed) process.exit(1);
}
