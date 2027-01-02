// Résume les notes de recherche en un fichier que la page « Les coulisses » peut lire : pour chaque famille de données,
// le nombre de valeurs chiffrées et les sources dont elles viennent. À relancer quand research/contexte/ change.
import { readFileSync, writeFileSync } from 'node:fs';

const FAMILIES = [
  { id: 'france', file: 'etat-france-2026', label: 'La France fin 2026', quoi: 'Le point de départ : croissance, chômage, dette, retraites, prisons, émissions.' },
  { id: 'monde', file: 'monde-2027-2037', label: 'Le monde jusqu\'en 2037', quoi: 'Ce qui peut arriver hors de France : conjoncture, taux, énergie, guerre en Ukraine, crises.' },
  { id: 'lois', file: 'elasticites', label: 'Les effets des mesures', quoi: 'Ce que les études mesurent : l\'effet d\'une baisse d\'impôt, d\'une hausse du SMIC, d\'un recul de l\'âge de départ.' },
  { id: 'politique', file: 'politique-institutions', label: 'La vie politique', quoi: 'Majorités, censures, mouvements sociaux, promesses tenues, réélections depuis 1981.' },
];
// une valeur que le projet a calculée ou estimée lui-même se compte à part : elle n'a pas de source publiée à ouvrir
const maison = (s) => !s || /^(Estimation|Calcul|Trajectoire de référence construite)/i.test(s);
const out = { generated: new Date().toLocaleDateString('sv'), families: [] };
for (const f of FAMILIES) {
  const rows = JSON.parse(readFileSync(`research/contexte/${f.file}.json`, 'utf8'));
  const by = new Map();
  for (const r of rows) {
    const own = maison(r.source), name = own ? 'Calculs et estimations du projet' : r.source;
    const e = by.get(name) || { name, n: 0, own, url: '' };
    e.n++;
    if (!own && !e.url && /^https:\/\//.test(r.url || '')) e.url = r.url;
    by.set(name, e);
  }
  const sources = [...by.values()].sort((a, b) => b.n - a.n);
  out.families.push({ id: f.id, label: f.label, quoi: f.quoi, points: rows.length, nSources: sources.filter((s) => !s.own).length, sources });
}
writeFileSync('app/data/sources.json', JSON.stringify(out));
console.log(out.families.map((f) => `${f.label} : ${f.points} valeurs, ${f.nSources} sources`).join('\n'));
