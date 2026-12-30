// Calage du bloc politique : part des mesures tenues, en entier ou en partie, fin 2031, selon la première majorité.
// node scripts/calibrate_politics.mjs [N] ; compare des jeux de paramètres aux cibles de research/contexte/politique-institutions.md.
import { P } from '../engine/params.js';
import { genWorld, simulate, prepare } from '../engine/engine.js';
import { loadProgrammes } from './batch.mjs';

const N = +(process.argv[2] || 1500);
const progs = loadProgrammes();
const base = JSON.parse(JSON.stringify(P.pol));
const sets = JSON.parse(process.argv[3] || '[{}]');
for (const set of sets) {
  Object.assign(P.pol, JSON.parse(JSON.stringify(base)), set.pol || {});
  for (const p of progs) p.politics = { ...p.politics0 ?? (p.politics0 = p.politics), ...(set.politics || {}) };
  prepare(P);
  const acc = { abs: [0, 0, 0], rel: [0, 0, 0], cohab: [0, 0, 0] };
  const per = {};
  for (let i = 0; i < N; i++) {
    const W = genWorld(P, 'm' + i);
    for (const p of progs) {
      const o = simulate(P, p, 'm' + i, W);
      const m0 = ['cohab', 'rel', 'abs'][o.s.maj[p.politics.dissolveAt || 0]];
      const kept = o.measures.filter((m) => m.state === 'applique' && m.since <= 2031).length / o.measures.length;
      acc[m0][0] += kept; acc[m0][1] += o.s.impl[4] / 100; acc[m0][2]++;
      (per[p.id] ??= { abs: [0, 0], rel: [0, 0], cohab: [0, 0] })[m0][0] += kept; per[p.id][m0][1]++;
    }
  }
  const f = (a) => (100 * a[0] / Math.max(1, a[2] ?? a[1])).toFixed(1);
  console.log(JSON.stringify(set));
  console.log(`  tenues : abs ${f(acc.abs)}  rel ${f(acc.rel)}  cohab ${f(acc.cohab)}   (cibles 65, 50, 28)   pondéré par l'ampleur : ${(100 * acc.abs[1] / acc.abs[2]).toFixed(1)} ${(100 * acc.rel[1] / acc.rel[2]).toFixed(1)} ${(100 * acc.cohab[1] / acc.cohab[2]).toFixed(1)}`);
  console.log('  ' + Object.entries(per).map(([id, v]) => `${id} ${f(v.abs)}/${f(v.rel)}/${f(v.cohab)}`).join('   '));
}
