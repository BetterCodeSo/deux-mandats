// Tableau de comparaison des programmes, pour vérifier que des mesures comparables portent les mêmes paramètres.
// node scripts/compare_programmes.mjs [domaine]
import { readFileSync, readdirSync } from 'node:fs';
const dir = new URL('../engine/programmes/', import.meta.url);
const only = process.argv[2];
const progs = readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(readFileSync(new URL(f, dir), 'utf8')));
const doms = [...new Set(progs.flatMap((p) => p.measures.map((m) => m.domain)))].sort();
for (const d of doms) {
  if (only && d !== only) continue;
  console.log(`\n=== ${d}`);
  for (const p of progs) for (const m of p.measures.filter((x) => x.domain === d)) {
    const net = (m.lines || []).reduce((a, [, r, y]) => a + r[1] * (y ? (y[0] + y[1]) / 2 : 1), 0);
    const f = ['cert', 'cline', 'fam', 'pLegal', 'pPartial', 'pSenat', 'pUE', 'pop', 'legal', 'end', 'tied', 'est'].filter((k) => m[k] !== undefined && !(k === 'cert' && m[k] === 1)).map((k) => `${k}=${m[k]}`).join(' ');
    console.log(`${p.id.padEnd(10)} ${m.id.padEnd(26).slice(0, 26)} p${m.prio} ${m.veh.padEnd(9)} ${String(m.start)}/${String(m.ramp).padEnd(3)} ${net.toFixed(1).padStart(7)}  ${f}  ${Object.entries(m.lev || {}).map(([k, v]) => k + ':' + v).join(' ')}`);
  }
}
console.log('\n=== fiscal');
for (const p of progs) console.log(p.id.padEnd(10), JSON.stringify(p.fiscal.announced), p.fiscal.stabilise || '');
