// Liste anonyme et mélangée des mesures des cinq programmes, pour un codage en aveugle.
// Le codeur voit ce qu'un lecteur voit : titre, description, domaine, lignes budgétaires. Ni leviers, ni voie, ni candidat.
//
// Ce script est gardé comme trace. Il a tourné sur les programmes de la première livraison, qui portaient encore
// les champs conflict et cons : cle.json en garde les valeurs. Il refuse d'écraser une clé existante.
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Rng, hash } from '../../../engine/engine.js';
const dir = fileURLToPath(new URL('../../../engine/programmes/', import.meta.url));
const out = fileURLToPath(new URL('./', import.meta.url));
if (fs.existsSync(out + 'cle.json')) { console.error('cle.json existe : le codage a déjà eu lieu, rien n\'est réécrit.'); process.exit(1); }
const all = [];
for (const f of ['le-pen', 'melenchon', 'lisnard', 'glucksmann', 'philippe']) {
  const p = JSON.parse(fs.readFileSync(dir + f + '.json', 'utf8'));
  const names = [p.name, p.name.split(' ').pop(), p.party, 'Rassemblement national', 'La France insoumise', 'Nouvelle Énergie', 'Place publique', 'Horizons', 'Les Républicains', 'Parti socialiste', 'Nouveau Front populaire', 'Union populaire'];
  const scrub = (s) => { let t = s; for (const n of names) t = t.split(n).join('[le candidat]'); return t.replace(/\b(RN|LFI|LR|PS|NFP)\b/g, '[le parti]'); };
  for (const m of p.measures) all.push({ cand: f, id: m.id,
    cur: { conflict: m.conflict ?? 0, pLegal: m.pLegal ?? 1, legal: m.legal ?? null, cons: m.cons ?? 1, veh: m.veh, tied: !!m.tied, yields: (m.lines || []).map((l) => l[2] || null) },
    pub: { titre: scrub(m.title), description: scrub(m.desc), domaine: m.domain, referendum_annonce: m.veh === 'ref11',
      lignes: (m.lines || []).map(([c, r]) => ({ categorie: c, montant_central_MdEUR: r[1] })) } });
}
const r = new Rng(hash('codage-aveugle-2'));
for (let i = all.length - 1; i > 0; i--) { const j = Math.floor(r.u() * (i + 1)); [all[i], all[j]] = [all[j], all[i]]; }
all.forEach((x, i) => { x.code = 'M' + String(i + 1).padStart(3, '0'); });
fs.writeFileSync(out + 'mesures-anonymes.json', JSON.stringify(all.map((x) => ({ code: x.code, ...x.pub })), null, 1));
fs.writeFileSync(out + 'cle.json', JSON.stringify(all.map((x) => ({ code: x.code, cand: x.cand, id: x.id, cur: x.cur })), null, 1));
const txt = JSON.stringify(all.map((x) => x.pub));
console.log(all.length, 'mesures ;', (txt.match(/\[le candidat\]|\[le parti\]/g) || []).length, 'mentions masquées');
for (const n of ['Le Pen', 'Mélenchon', 'Lisnard', 'Glucksmann', 'Philippe', 'Bardella', 'insoumis', 'lepéniste', 'macron', 'Macron']) { const k = (txt.match(new RegExp(n, 'g')) || []).length; if (k) console.log('  reste', n, k); }
