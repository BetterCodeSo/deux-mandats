// Vérifie que le moteur rend la trajectoire de référence, puis décrit la dispersion du tendanciel (législation de fin 2026 prolongée, sans mesure nouvelle ni réaction budgétaire).
import { P } from '../engine/params.js';
import { genWorld, simulate, referenceProgramme, deterministicReference, centre, prepare, YEARS, T } from '../engine/engine.js';

prepare(P);
const d = deterministicReference(P);
const f = (x, n = 1) => x.toFixed(n).padStart(7);
console.log('Référence sans aléa');
console.log('année    croiss   chôm.   déficit  dette   intérêts  écart OAT  taux 10 ans');
for (let t = 0; t < T; t++) console.log(YEARS[t], f(d.s.g[t], 2), f(d.s.u[t], 2), f(d.s.def[t], 2), f(d.s.debt[t]), f(d.s.interest[t], 2), f(d.s.spread[t], 0), f(d.s.y10[t], 2));
const c = centre(P);
console.log('\nMoyenne des chocs de demande retirée, par année :', c.shock.map((x) => x.toFixed(2)).join(' '));
console.log('Cicatrices moyennes cumulées (% du PIB potentiel) :', c.scar.map((x) => x.toFixed(2)).join(' '));

const N = +(process.argv[2] || 4000);
const ref = referenceProgramme(P);
const keys = ['g', 'u', 'infl', 'def', 'debt', 'spread', 'interest', 'pp', 'pov', 'ghg', 'appr', 'influence', 'euRel', 'attract', 'ldi', 'crime', 'housing'];
const acc = {}; for (const k of keys) acc[k] = Array.from({ length: T }, () => []);
let crisis = 0, pivots = 0, neg27 = 0, negAny = 0, rec = 0;
const t0 = Date.now();
for (let i = 0; i < N; i++) {
  const o = simulate(P, ref, 'cal' + i);
  for (const k of keys) for (let t = 0; t < T; t++) acc[k][t].push(o.s[k][t]);
  if (o.sum.crisisCount) crisis++;
  if (o.sum.pivots) pivots++;
  if (o.s.g[0] < 0) neg27++;
  for (let t = 0; t < T; t++) if (o.s.g[t] < 0) rec++;
}
const q = (a, p) => { const s = a.slice().sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };
console.log(`\n${N} trajectoires du tendanciel en ${Date.now() - t0} ms`);
for (const k of keys) {
  console.log(k.padEnd(10), [0, 2, 5, 10].map((t) => `${YEARS[t]}: ${f(q(acc[k][t], 0.05))} ${f(q(acc[k][t], 0.5))} ${f(q(acc[k][t], 0.95))}`).join('  |  '));
}
console.log(`\ncrise ou tension obligataire avant 2038 : ${(100 * crisis / N).toFixed(1)} %   tournant de la rigueur : ${(100 * pivots / N).toFixed(1)} %`);
console.log(`croissance négative en 2027 : ${(100 * neg27 / N).toFixed(1)} %   fréquence annuelle de croissance négative : ${(100 * rec / N / T).toFixed(1)} %`);
const dDebt = acc.debt[10].map((x) => x - P.start.debt);
console.log(`variation de dette 2026-2037 : p5 ${f(q(dDebt, 0.05))}  p50 ${f(q(dDebt, 0.5))}  p95 ${f(q(dDebt, 0.95))}`);
const sdg = (t) => { const a = acc.g[t]; const m = a.reduce((x, y) => x + y, 0) / a.length; return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / a.length); };
console.log('écart-type de la croissance par année :', YEARS.map((_, t) => sdg(t).toFixed(2)).join(' '));
