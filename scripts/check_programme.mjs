// Contrôle d'un programme au format du moteur : node scripts/check_programme.mjs engine/programmes/<candidat>.json
import { readFileSync } from 'node:fs';
import { P } from '../engine/params.js';

const file = process.argv[2];
if (!file) { console.error('usage : node scripts/check_programme.mjs <fichier.json>'); process.exit(2); }
const prog = JSON.parse(readFileSync(file, 'utf8'));
const errs = [], warns = [];
const cats = Object.keys(P.fiscCats), levers = Object.keys(P.levers);
const VEH = ['loi', 'plf', 'organique', 'constit', 'ref11', 'ue', 'decret', 'diplo'];
const DOMAINS = ['economie', 'fiscalite', 'social', 'retraites', 'travail', 'sante', 'education', 'logement', 'securite', 'justice',
  'immigration', 'ecologie', 'energie', 'institutions', 'europe', 'defense', 'international', 'services-publics', 'agriculture', 'culture'];
const num = (x) => typeof x === 'number' && Number.isFinite(x);
const in01 = (x) => num(x) && x >= 0 && x <= 1;

for (const k of ['id', 'name', 'party', 'summary', 'fiscal', 'measures', 'sources']) if (prog[k] === undefined) errs.push(`clé manquante : ${k}`);
const f = prog.fiscal || {};
if (!Array.isArray(f.announced) || f.announced.length !== 11 || !f.announced.every((x) => x === null || num(x))) errs.push('fiscal.announced : 11 valeurs (2027 à 2037), nombre ou null');
if (typeof f.note !== 'string') errs.push('fiscal.note manquant');

const ids = new Set();
const tot = {}; for (const c of cats) tot[c] = [0, 0, 0];
const levTot = {};
for (const m of prog.measures || []) {
  const w = (s) => errs.push(`${m.id || '?'} : ${s}`);
  if (!m.id || ids.has(m.id)) w('id manquant ou en double'); ids.add(m.id);
  if (typeof m.title !== 'string' || m.title.length > 70) w('title absent ou de plus de 70 caractères');
  if (typeof m.desc !== 'string' || m.desc.length > 260) w('desc absente ou de plus de 260 caractères');
  if (!DOMAINS.includes(m.domain)) w(`domain inconnu : ${m.domain}`);
  if (![1, 2, 3].includes(m.prio)) w('prio doit valoir 1, 2 ou 3');
  if (!in01(m.cert)) w('cert entre 0 et 1');
  if (!VEH.includes(m.veh)) w(`veh inconnu : ${m.veh}`);
  if (!num(m.start) || m.start < 2027 || m.start > 2036) w('start entre 2027 et 2036');
  if (!num(m.ramp) || m.ramp < 0.5 || m.ramp > 10) w('ramp entre 0,5 et 10');
  if (m.end !== undefined && (!num(m.end) || m.end < m.start)) w('end avant start');
  if (m.tied !== undefined && typeof m.tied !== 'boolean') w('tied : true ou absent');
  if (m.tied && (m.lines || []).some((ln) => ln[1][1] < 0)) w('tied : une mesure conditionnée aux économies ne porte pas elle-même d\'économie');
  for (const k of ['pLegal', 'pPartial', 'pSenat', 'pUE']) if (m[k] !== undefined && !in01(m[k])) w(`${k} entre 0 et 1`);
  if (m.conflict !== undefined || m.cons !== undefined) w('conflict et cons ne sont plus lus : utiliser cline (type de contestation) et fam (familles politiques)');
  if (m.cline !== undefined && !(Number.isInteger(m.cline) && m.cline >= 1 && m.cline < P.pol.clines.length)) w(`cline : entier de 1 à ${P.pol.clines.length - 1}, ou absent`);
  if (!(Number.isInteger(m.fam) && m.fam >= 1 && m.fam <= 5)) w('fam : nombre de familles politiques qui ont défendu ce type de mesure, de 1 à 5');
  if (m.pop !== undefined && (!num(m.pop) || Math.abs(m.pop) > 0.3)) w('pop entre -0,3 et 0,3');
  if (m.veh === 'constit' && m.pSenat === undefined) w('pSenat requis pour une révision par l\'article 89');
  if (m.veh === 'ue' && m.pUE === undefined) w('pUE requis pour une mesure qui dépend des partenaires européens');
  if (!Array.isArray(m.src) || !m.src.length) w('src : au moins un id de mesure du fichier de recherche');
  for (const ln of m.lines || []) {
    const [cat, r, y] = ln;
    if (!cats.includes(cat)) { w(`catégorie budgétaire inconnue : ${cat}`); continue; }
    if (!Array.isArray(r) || r.length !== 3 || !r.every(num) || r[0] > r[1] || r[1] > r[2]) { w(`fourchette invalide sur ${cat} : ${JSON.stringify(r)}`); continue; }
    if (y !== undefined && (!Array.isArray(y) || y.length !== 2 || !in01(y[0]) || !in01(y[1]) || y[0] > y[1])) w(`rendement invalide sur ${cat}`);
    const ym = y ? (y[0] + y[1]) / 2 : 1;
    const c = (m.cert ?? 1);
    tot[cat][0] += r[0] * (y ? y[1] : 1) * (r[0] < 0 ? 1 : 1); tot[cat][1] += r[1] * ym; tot[cat][2] += r[2] * (y ? y[0] : 1);
    void c;
  }
  for (const [k, v] of Object.entries(m.lev || {})) {
    if (!levers.includes(k)) w(`levier inconnu : ${k}`);
    else if (!num(v)) w(`valeur de levier non numérique : ${k}`);
    else levTot[k] = (levTot[k] || 0) + v;
  }
  if (!(m.lines || []).length && !Object.keys(m.lev || {}).length && !m.flag) warns.push(`${m.id} : ni ligne budgétaire ni levier (mesure sans effet dans le modèle)`);
}

const n = (prog.measures || []).length;
console.log(`${prog.name || file} : ${n} mesures`);
console.log('\nTotaux à plein régime, toutes mesures appliquées en entier (Md€ par an, coût positif) :');
let net = 0;
for (const c of cats) {
  if (tot[c][1] === 0 && tot[c][0] === 0 && tot[c][2] === 0) continue;
  net += tot[c][1];
  console.log(`  ${c.padEnd(8)} ${tot[c][1].toFixed(1).padStart(8)}   ${P.fiscCats[c]}`);
}
console.log(`  ${'net'.padEnd(8)} ${net.toFixed(1).padStart(8)}   soit ${(net / P.start.gdpBn * 100).toFixed(2)} % du PIB de 2026`);
let tiedTot = 0, promised = 0;
for (const m of prog.measures || []) for (const [cat, r] of m.lines || []) { if (m.tied) tiedTot += r[1]; else if (r[1] < 0 && cat !== 'eu') promised -= r[1]; }
if (tiedTot) console.log(`  dont ${tiedTot.toFixed(1)} Md€ conditionnés aux économies réalisées (${promised.toFixed(1)} Md€ d'économies et recettes annoncées)`);
console.log('\nLeviers (somme des valeurs) :');
for (const [k, v] of Object.entries(levTot).sort()) console.log(`  ${k.padEnd(18)} ${String(Math.round(v * 100) / 100).padStart(8)}   ${P.levers[k].unit}`);
if (warns.length) { console.log('\nAvertissements :'); for (const w of warns) console.log('  ' + w); }
if (errs.length) { console.log(`\n${errs.length} erreur(s) :`); for (const e of errs) console.log('  ' + e); process.exit(1); }
console.log('\nFormat valide.');
