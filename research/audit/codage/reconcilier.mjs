// Réconciliation du codage en aveugle à trois codeurs, par règles fixées avant de voir le troisième codage.
// Le fichier cle.json garde le codage d'origine de chaque mesure : relancer le script après --ecrire compare donc
// toujours le codage réconcilié à celui de la première livraison.
//   node research/audit/codage/reconcilier.mjs           affiche l'accord, les écarts au codage d'origine et écrit codage-final.json
//   node research/audit/codage/reconcilier.mjs --ecrire  porte en plus le résultat dans engine/programmes/*.json
//
// Règles :
// 1. cline : majorité des trois codeurs ; si les trois diffèrent, la ligne dont la probabilité est la médiane.
// 2. fam : médiane du nombre de familles citées par chaque codeur.
// 3. risque juridique : classe médiane (A, B, C, D). Si elle égale la classe du pLegal d'origine, la valeur d'origine
//    est gardée ; sinon B = 0,85, C = 0,6, D = 0,3, A = champ retiré. Le juge est celui que nomme la majorité.
//    Une mesure que le candidat fait passer par référendum ou par révision de la Constitution échappe au Conseil
//    constitutionnel : un risque « cc » y est ramené à A.
// 4. voie : la voie annoncée par le candidat est gardée. Si la majorité juge qu'une révision de la Constitution ou
//    un accord européen est le minimum et que la voie annoncée est plus basse, le pLegal d'origine est gardé s'il
//    est déjà inférieur ou égal à 0,5 ; sinon la mesure reçoit 0,3. Le référendum de l'article 11 est une voie plus
//    basse que la révision de l'article 89.
// 5. tied : majorité, sous réserve de relire les écarts une fois l'anonymat levé.
//
// Deux décisions prises après lecture du troisième codage, écrites ici pour être vérifiables :
// 3 bis. Une mesure que le candidat porte par un accord européen (voie « ue ») et dont le risque est jugé devant le
//    juge européen ne reçoit pas de risque juridique en plus : l'obstacle est déjà la probabilité d'accord (pUE).
//    C'est le pendant de la règle 3 pour le référendum. Elle touche M156 et M168.
// 5 bis. tied reste vrai pour M137 : le champ décrit un fait (la règle de partage publiée par le candidat couvre
//    les 120 Md€ du salaire net, baisse de CSG comprise) que la description lue par les codeurs ne disait pas.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
const dir = fileURLToPath(new URL('./', import.meta.url));
const root = fileURLToPath(new URL('../../../', import.meta.url));
const WRITE = process.argv.includes('--ecrire');
const load = (f) => JSON.parse(fs.readFileSync(dir + f, 'utf8'));
const coders = ['A', 'B', 'C'].map((x) => Object.fromEntries(load(`codeur-${x}.json`).map((r) => [r.code, r])));
const K = load('cle.json');
const pub = Object.fromEntries(JSON.parse(fs.readFileSync(dir + 'mesures-anonymes.json', 'utf8')).map((p) => [p.code, p]));
const { P } = await import(root + 'engine/params.js');
const LV = P.pol.clines.map((c) => (c ? c.p : 0));
const R = { A: 0, B: 1, C: 2, D: 3 }, RN = ['A', 'B', 'C', 'D'], RV = [1, 0.85, 0.6, 0.3];
const cls = (p) => (p >= 1 ? 0 : p >= 0.8 ? 1 : p >= 0.5 ? 2 : 3);
const median3 = (a) => [...a].sort((x, y) => x - y)[1];
const mode = (a) => { const c = {}; for (const x of a) c[x] = (c[x] || 0) + 1; const e = Object.entries(c).sort((x, y) => y[1] - x[1]); return e[0][1] >= 2 ? e[0][0] : null; };
const codes = K.map((k) => k.code);

// ---- accord entre codeurs : alpha de Krippendorff (m codeurs, sans valeur manquante)
function kalpha(rows, dist) {
  const m = rows[0].length, n = rows.length;
  let Do = 0; for (const r of rows) for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) if (i !== j) Do += dist(r[i], r[j]);
  Do /= n * m * (m - 1);
  const all = rows.flat(); let De = 0;
  for (let i = 0; i < all.length; i++) for (let j = 0; j < all.length; j++) if (i !== j) De += dist(all[i], all[j]);
  De /= all.length * (all.length - 1);
  return 1 - Do / De;
}
const nom = (a, b) => (a === b ? 0 : 1), sq = (a, b) => (a - b) ** 2;
const rowsOf = (f) => codes.map((c) => coders.map((cd) => f(cd[c])));
const stats = {
  'type de contestation (nominal)': kalpha(rowsOf((r) => r.ligne), nom),
  'probabilité de contestation (intervalle)': kalpha(rowsOf((r) => LV[r.ligne]), sq),
  'contestée ou non (nominal)': kalpha(rowsOf((r) => r.ligne > 0), nom),
  'risque juridique (intervalle sur 4 classes)': kalpha(rowsOf((r) => R[r.risque]), sq),
  'nombre de familles (intervalle)': kalpha(rowsOf((r) => r.familles.length), sq),
  'voie minimale (nominal)': kalpha(rowsOf((r) => r.voie_min), nom),
};
console.log('Accord entre les trois codeurs, alpha de Krippendorff');
for (const [k, v] of Object.entries(stats)) console.log('  ' + k.padEnd(46) + v.toFixed(3));
const unan = (f) => codes.filter((c) => new Set(coders.map((cd) => JSON.stringify(f(cd[c])))).size === 1).length;
console.log(`  unanimité : ligne ${unan((r) => r.ligne)}, risque ${unan((r) => r.risque)}, voie ${unan((r) => r.voie_min)}, nombre de familles ${unan((r) => r.familles.length)} sur ${codes.length}`);

// ---- réconciliation
const final = [];
for (const k of K) {
  const rs = coders.map((cd) => cd[k.code]);
  const ls = rs.map((r) => r.ligne);
  let cline = mode(ls); let how = 'majorité';
  if (cline === null) { const med = median3(ls.map((l) => LV[l])); cline = ls.find((l) => LV[l] === med); how = 'médiane'; }
  cline = +cline;
  const fam = Math.max(1, Math.min(5, median3(rs.map((r) => r.familles.length))));
  let rk = median3(rs.map((r) => R[r.risque]));
  const judges = rs.filter((r) => r.risque !== 'A' && r.juge).map((r) => r.juge);
  let juge = judges.length ? (mode(judges) || judges[0]) : null;
  const voie = mode(rs.map((r) => r.voie_min));
  const o = k.cur; const notes = [];
  const sousConstit = voie === 'constit' && o.veh !== 'constit', sousUe = voie === 'ue' && o.veh !== 'ue' && o.veh !== 'diplo';
  if ((o.veh === 'ref11' || o.veh === 'constit') && !sousConstit && rk > 0 && juge === 'cc') { notes.push(`risque ${RN[rk]} devant le Conseil constitutionnel ramené à A : voie ${o.veh}`); rk = 0; juge = null; }
  if (o.veh === 'ue' && rk > 0 && juge === 'ue') { notes.push(`risque ${RN[rk]} devant le juge européen ramené à A : voie ue, l'obstacle est déjà pUE (règle 3 bis)`); rk = 0; juge = null; }
  let pLegal, legal;
  if (sousConstit || sousUe) {
    // règle 4 : la voie annoncée est sous le minimum jugé nécessaire
    if (o.pLegal <= 0.5) { pLegal = o.pLegal; legal = o.legal; notes.push(`voie ${o.veh} sous le minimum (${voie}) : pLegal d'origine ${o.pLegal} gardé`); }
    else { pLegal = 0.3; legal = sousConstit ? 'cc' : 'ue'; notes.push(`voie ${o.veh} sous le minimum (${voie}) : pLegal ${o.pLegal} ramené à 0,3`); }
  } else if (rk === cls(o.pLegal)) { pLegal = o.pLegal; legal = o.legal; }
  else { pLegal = RV[rk]; legal = rk ? juge : null; notes.push(`risque ${RN[cls(o.pLegal)]} (${o.pLegal}) devenu ${RN[rk]}`); }
  let tied = rs.filter((r) => r.tied).length >= 2;
  if (k.code === 'M137') { tied = true; notes.push('tied gardé vrai malgré la majorité des codeurs (règle 5 bis)'); }
  else if (tied !== o.tied) notes.push(`tied ${o.tied} devenu ${tied}`);
  final.push({ code: k.code, cand: k.cand, id: k.id, cline, how, fam, rk, pLegal, legal, voie, tied, ls, fams: rs.map((r) => r.familles.length), risks: rs.map((r) => r.risque), voies: rs.map((r) => r.voie_min), notes, orig: o });
}
fs.writeFileSync(dir + 'codage-final.json', JSON.stringify(final, null, 1));

// ---- comparaison au codage d'origine
const cands = ['le-pen', 'melenchon', 'lisnard', 'glucksmann', 'philippe'];
const curV = final.map((f) => f.orig.conflict), newV = final.map((f) => LV[f.cline]);
console.log('\nCodage d\'origine contre codage réconcilié');
console.log('  alpha sur la probabilité de contestation : ' + kalpha(curV.map((v, i) => [v, newV[i]]), sq).toFixed(3));
console.log('  alpha sur la classe de risque juridique  : ' + kalpha(final.map((f) => [cls(f.orig.pLegal), cls(f.pLegal)]), sq).toFixed(3));
console.log('\n  candidat      n | somme p : origine  final | mesures contestées : origine final | risque moyen (0 à 3) : origine final | fam moyen | soutien moyen : origine final');
for (const cd of cands) {
  const fs_ = final.filter((f) => f.cand === cd); const s = (g) => fs_.reduce((a, f) => a + g(f), 0);
  console.log('  ' + cd.padEnd(11) + String(fs_.length).padStart(4) + ' |' + s((f) => f.orig.conflict).toFixed(2).padStart(17) + s((f) => LV[f.cline]).toFixed(2).padStart(7)
    + ' |' + String(s((f) => +(f.orig.conflict > 0))).padStart(26) + String(s((f) => +(f.cline > 0))).padStart(6)
    + ' |' + (s((f) => cls(f.orig.pLegal)) / fs_.length).toFixed(2).padStart(29) + (s((f) => cls(f.pLegal)) / fs_.length).toFixed(2).padStart(6)
    + ' |' + (s((f) => f.fam) / fs_.length).toFixed(2).padStart(10) + ' |' + (s((f) => f.orig.cons) / fs_.length).toFixed(3).padStart(23) + (s((f) => P.pol.consFam[f.fam]) / fs_.length).toFixed(3).padStart(7));
}
console.log('\nLignes sans majorité (tranchées par la médiane)');
for (const f of final.filter((x) => x.how === 'médiane')) console.log('  ' + f.code, f.ls.join('/'), '→', f.cline, '|', pub[f.code].titre);
console.log('\nLignes à deux contre un');
for (const f of final.filter((x) => x.how === 'majorité' && new Set(x.ls).size > 1)) console.log('  ' + f.code, f.ls.join('/'), '→', f.cline, '| origine', f.orig.conflict, '|', pub[f.code].titre.slice(0, 70));
console.log('\nChangements de risque, de voie ou de règle de partage');
for (const f of final.filter((x) => x.notes.length)) console.log('  ' + f.code, f.cand.padEnd(10), f.id.padEnd(30), '| codeurs', f.risks.join(''), f.voies.join('/'), '|', f.notes.join(' ; '));

// ---- même mesure, même valeur : mesures de même ligne non nulle, par candidat
console.log('\nMesures par ligne et par candidat (contrôle « même mesure, même valeur »)');
for (let l = 1; l < LV.length; l++) {
  const ms = final.filter((f) => f.cline === l); if (!ms.length) continue;
  console.log(`  ligne ${l} (p ${LV[l]}) : ` + cands.map((cd) => cd + ' ' + ms.filter((f) => f.cand === cd).length).join(', '));
}

if (WRITE) {
  for (const cd of cands) {
    const path = root + 'engine/programmes/' + cd + '.json';
    const lines = fs.readFileSync(path, 'utf8').split('\n');
    const byId = Object.fromEntries(final.filter((f) => f.cand === cd).map((f) => [f.id, f]));
    const out = []; let cur = null; let done = new Set();
    const dropPrevComma = () => { for (let i = out.length - 1; i >= 0; i--) if (out[i].trim()) { out[i] = out[i].replace(/,\s*$/, ''); break; } };
    for (let i = 0; i < lines.length; i++) {
      const ln = lines[i];
      const mid = ln.match(/^\s*"id": "([^"]+)",\s*$/);
      if (mid && byId[mid[1]] && !done.has(mid[1])) { cur = byId[mid[1]]; done.add(mid[1]); }
      if (cur) {
        const key = (ln.match(/^\s*"(conflict|cons|pLegal|legal|cline|fam|tied)":/) || [])[1];
        if (key) { if (!/,\s*$/.test(ln)) dropPrevComma(); continue; } // réécrits après la voie
        const mv = ln.match(/^(\s*)"veh": "[^"]+",\s*$/);
        if (mv) {
          out.push(ln); const ind = mv[1];
          if (cur.cline) out.push(`${ind}"cline": ${cur.cline},`);
          out.push(`${ind}"fam": ${cur.fam},`);
          if (cur.pLegal < 1) { out.push(`${ind}"pLegal": ${cur.pLegal},`); if (cur.legal) out.push(`${ind}"legal": "${cur.legal}",`); }
          if (cur.tied) out.push(`${ind}"tied": true,`);
          continue;
        }
        if (/^\s*"src":/.test(ln)) { out.push(ln); cur = /\]\s*,?\s*$/.test(ln) ? null : cur; continue; }
      }
      out.push(ln);
    }
    const txt = out.join('\n'); const parsed = JSON.parse(txt);
    for (const m of parsed.measures) {
      const f = byId[m.id];
      if (!f) throw new Error('mesure absente du codage : ' + cd + ' ' + m.id);
      if ((m.cline || 0) !== f.cline || m.fam !== f.fam || (m.pLegal ?? 1) !== f.pLegal || !!m.tied !== f.tied || m.conflict !== undefined || m.cons !== undefined) throw new Error('écriture incohérente : ' + cd + ' ' + m.id + ' ' + JSON.stringify({ cline: m.cline, fam: m.fam, pLegal: m.pLegal, tied: m.tied }) + ' attendu ' + JSON.stringify(f));
    }
    fs.writeFileSync(path, txt);
    console.log('écrit', cd, parsed.measures.length, 'mesures');
  }
}
