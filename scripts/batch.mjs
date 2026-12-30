// Simulations en série : N mondes, joués par chaque programme et par deux repères techniques (le tendanciel à
// législation constante, et un programme sans mesure qui reçoit la réaction budgétaire commune).
// node scripts/batch.mjs [N] ; écrit app/data/aggregates.json et app/data/classements.json, puis affiche un contrôle.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { P } from '../engine/params.js';
import { CANDIDATES } from '../engine/candidates.js';
import { INDICATORS, IND, CRITERIA, themes } from '../engine/indicators.js';
import { genWorld, simulate, referenceProgramme, emptyProgramme, prepare, T, YEARS } from '../engine/engine.js';
import { directions, scales, scalesWithin, firstShares, leader, meanScores, bestWeights, toGrid } from '../engine/ranking.js';

export function loadProgrammes() {
  const progs = [];
  for (const c of CANDIDATES) {
    const f = new URL(`../engine/programmes/${c.id}.json`, import.meta.url);
    if (!existsSync(f)) { console.error(`programme absent : ${c.id}`); continue; }
    const p = JSON.parse(readFileSync(f, 'utf8'));
    progs.push({ ...p, id: c.id, politics: c.politics, fiscal: { ...p.fiscal } });
  }
  return progs;
}

const isMain = process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop());
if (isMain) {
  const N = +(process.argv[2] || 20000);
  prepare(P);
  const TECH = ['ref', 'vide']; // repères techniques : jamais dans une comparaison ni dans un classement
  const progs = [referenceProgramme(P), emptyProgramme(P), ...loadProgrammes()];
  const keys = INDICATORS.map((i) => i.k);
  const QS = [0.05, 0.25, 0.5, 0.75, 0.95];
  const store = {}; // store[prog][k][t] = Float32Array(N)
  const stats = {};
  for (const p of progs) {
    store[p.id] = {}; for (const k of keys) store[p.id][k] = Array.from({ length: T }, () => new Float32Array(N));
    stats[p.id] = {
      maj: { abs: 0, rel: 0, cohab: 0 }, crisis: 0, pivot: 0, reelect: 0, censures: 0, dissolutions: 0, moves: 0, movesRue: 0, pms: 0,
      impl: { abs: [0, 0], rel: [0, 0], cohab: [0, 0] }, kept: { abs: 0, rel: 0, cohab: 0 }, measures: {}, events: {},
    };
    for (const m of p.measures) stats[p.id].measures[m.id] = { applied32: 0, applied37: 0, x: 0, bloque: 0, censure: 0, retire: 0, rejete: 0, abandon: 0 };
  }
  const reel = {}; for (const p of progs) reel[p.id] = new Float32Array(N); // probabilité de réélection estimée en 2032, par monde
  const t0 = Date.now();
  for (let i = 0; i < N; i++) {
    const seed = 'm' + i;
    const W = genWorld(P, seed);
    for (const p of progs) {
      const o = simulate(P, p, seed, W);
      const st = stats[p.id];
      for (const k of keys) for (let t = 0; t < T; t++) store[p.id][k][t][i] = o.s[k][t];
      const first = p.politics.dissolveAt || 0;
      const m0 = ['cohab', 'rel', 'abs'][o.s.maj[first]];
      st.maj[m0]++; st.impl[m0][0] += o.s.impl[4]; st.impl[m0][1]++;
      // part des mesures en vigueur fin 2031, en entier ou en partie : la grandeur que suivent les études de promesses tenues
      if (o.measures.length) st.kept[m0] += o.measures.filter((m) => m.state === 'applique' && m.since <= 2031).length / o.measures.length;
      if (o.sum.crisisCount) st.crisis++;
      if (o.sum.pivots) st.pivot++;
      st.reelect += o.sum.reelect; st.censures += o.sum.censures; st.dissolutions += o.sum.dissolutions; st.moves += o.sum.moves; st.movesRue += o.sum.movesRue || 0; st.pms += o.sum.pms;
      reel[p.id][i] = o.sum.reelect;
      for (const e of o.events) st.events[e.key] = (st.events[e.key] || 0) + 1;
      for (const m of o.measures) {
        const ms = st.measures[m.id];
        if (m.state === 'applique') { ms.applied37++; ms.x += m.x; if (m.since <= 2031) ms.applied32++; }
        else if (ms[m.state] !== undefined) ms[m.state]++;
      }
    }
  }
  const dt = Date.now() - t0;
  const quant = (arr, qs) => { const s = Float32Array.from(arr).sort(); return qs.map((q) => s[Math.min(s.length - 1, Math.floor(q * s.length))]); };
  const round = (x, d = 2) => Math.round(x * 10 ** d) / 10 ** d;
  const cands = progs.filter((p) => !TECH.includes(p.id)).map((p) => p.id);
  const out = { n: N, years: YEARS, quantiles: QS, generated: new Date().toLocaleDateString('sv'), ids: cands, progs: {}, pairs: {} };
  // Comparaison deux à deux dans le même monde : part des mondes où le programme de la ligne dépasse celui de la
  // colonne, et écart médian. « Dépasse » ne dit pas « fait mieux » : le sens souhaitable reste au lecteur.
  for (const k of keys) {
    out.pairs[k] = [5, 10].map((t) => {
      const up = cands.map(() => cands.map(() => null)), gap = cands.map(() => cands.map(() => null));
      for (let a = 0; a < cands.length; a++) for (let b = 0; b < cands.length; b++) {
        if (a === b) continue;
        const d = new Float32Array(N); let n = 0;
        for (let i = 0; i < N; i++) { d[i] = store[cands[a]][k][t][i] - store[cands[b]][k][t][i]; if (d[i] > 0) n++; }
        up[a][b] = round(n / N, 3); gap[a][b] = round(quant(d, [0.5])[0]);
      }
      return { up, gap };
    });
  }
  for (const p of progs) {
    const st = stats[p.id];
    const q = {};
    for (const k of keys) q[k] = store[p.id][k].map((a) => quant(a, QS).map((x) => round(x)));
    // écart à la moyenne des cinq programmes dans le même monde, en 2032 et 2037 : aucun programme ne sert d'étalon
    const dev = {};
    if (!TECH.includes(p.id)) {
      for (const k of keys) {
        dev[k] = [5, 10].map((t) => {
          const d = new Float32Array(N);
          for (let i = 0; i < N; i++) { let m = 0; for (const c of cands) m += store[c][k][t][i]; d[i] = store[p.id][k][t][i] - m / cands.length; }
          return quant(d, QS).map((x) => round(x));
        });
      }
    }
    // Moyennes sur tous les mondes, pour la page « L'essentiel ». Chaque monde est tiré selon sa probabilité : la moyenne
    // simple des tirages estime donc l'espérance (méthode de Monte-Carlo), avec une erreur type de s / racine de N.
    // En 2037, une seconde moyenne pèse chaque monde par la probabilité de réélection que le modèle y estime
    // (pondération auto-normalisée, Hesterberg 1995) ; ess est la taille d'échantillon équivalente de Kish (1965).
    // d : écart moyen à la moyenne des cinq dans le même monde, se et dse : erreurs types.
    const moy = {}; let ess = N;
    if (!TECH.includes(p.id)) {
      const w = reel[p.id]; let sw = 0, sw2 = 0; for (let i = 0; i < N; i++) { sw += w[i]; sw2 += w[i] * w[i]; }
      ess = sw2 > 0 ? Math.round(sw * sw / sw2) : 0;
      const stat = (x, wt) => {
        let a = 0, b = 0; for (let i = 0; i < N; i++) { const wi = wt ? wt[i] : 1; a += wi * x[i]; b += wi; }
        const m = a / b; let v = 0; for (let i = 0; i < N; i++) { const wi = wt ? wt[i] : 1; v += wi * wi * (x[i] - m) ** 2; }
        return [m, Math.sqrt(v) / b];
      };
      for (const k of keys) {
        moy[k] = [5, 10].map((t) => {
          const x = store[p.id][k][t], d = new Float32Array(N);
          for (let i = 0; i < N; i++) { let m = 0; for (const c of cands) m += store[c][k][t][i]; d[i] = x[i] - m / cands.length; }
          const [m, se] = stat(x), [dm, dse] = stat(d);
          const o = { m: round(m, 3), se: round(se, 4), d: round(dm, 3), dse: round(dse, 4) };
          if (t === 10) { const [wm, wse] = stat(x, w), [wd, wdse] = stat(d, w); Object.assign(o, { wm: round(wm, 3), wse: round(wse, 4), wd: round(wd, 3), wdse: round(wdse, 4) }); }
          return o;
        });
      }
    }
    const measures = {};
    for (const [id, ms] of Object.entries(st.measures)) {
      measures[id] = { a32: round(ms.applied32 / N, 3), a37: round(ms.applied37 / N, 3), x: ms.applied37 ? round(ms.x / ms.applied37, 2) : 0,
        bloque: round(ms.bloque / N, 3), censure: round(ms.censure / N, 3), retire: round(ms.retire / N, 3), rejete: round(ms.rejete / N, 3), abandon: round(ms.abandon / N, 3) };
    }
    const events = {}; for (const [k, v] of Object.entries(st.events)) events[k] = round(v / N, 3);
    out.progs[p.id] = {
      q, dev, moy, ess, measures, events,
      maj: { abs: round(st.maj.abs / N, 3), rel: round(st.maj.rel / N, 3), cohab: round(st.maj.cohab / N, 3) },
      impl: { abs: round(st.impl.abs[0] / Math.max(1, st.impl.abs[1]), 1), rel: round(st.impl.rel[0] / Math.max(1, st.impl.rel[1]), 1), cohab: round(st.impl.cohab[0] / Math.max(1, st.impl.cohab[1]), 1) },
      kept: { abs: round(100 * st.kept.abs / Math.max(1, st.impl.abs[1]), 1), rel: round(100 * st.kept.rel / Math.max(1, st.impl.rel[1]), 1), cohab: round(100 * st.kept.cohab / Math.max(1, st.impl.cohab[1]), 1) },
      crisis: round(st.crisis / N, 3), pivot: round(st.pivot / N, 3), reelect: round(st.reelect / N, 3),
      censures: round(st.censures / N, 2), dissolutions: round(st.dissolutions / N, 2), moves: round(st.moves / N, 2), movesRue: round(st.movesRue / N, 2), pms: round(st.pms / N, 2),
    };
  }
  // ---------------------------------------------------------------- variantes de la réaction budgétaire
  // Trois lectures des finances publiques de 2037 : la règle commune (résultat principal), le programme chiffré
  // seul, et la trajectoire annoncée tenue pour acquise. Sur un échantillon réduit des mêmes mondes.
  const NV = Math.min(N, 4000);
  const variant = (f) => {
    const Pv = JSON.parse(JSON.stringify(P)); f(Pv); prepare(Pv);
    const acc = {}; for (const id of cands) acc[id] = { def: new Float32Array(NV), debt: new Float32Array(NV) };
    for (let i = 0; i < NV; i++) { const W = genWorld(Pv, 'm' + i); for (const p of progs) if (!TECH.includes(p.id)) { const o = simulate(Pv, p, 'm' + i, W); acc[p.id].def[i] = o.s.def[T - 1]; acc[p.id].debt[i] = o.s.debt[T - 1]; } }
    return Object.fromEntries(cands.map((id) => [id, { def: round(quant(acc[id].def, [0.5])[0], 1), debt: round(quant(acc[id].debt, [0.5])[0], 0) }]));
  };
  out.fiscal = {
    n: NV,
    commune: variant(() => {}),
    seul: variant((Pv) => { Pv.elast.frf_phi.r = [0, 0, 0]; }),
    annonce: variant((Pv) => { Pv.fisc.announceCredit = 1; }),
  };

  mkdirSync(new URL('../app/data/', import.meta.url), { recursive: true });
  writeFileSync(new URL('../app/data/aggregates.json', import.meta.url), JSON.stringify(out));

  // ---------------------------------------------------------------- classements sous barème, en 2032 et en 2037
  // Rien ici ne choisit un candidat : la liste des critères, leurs sens admis et les règles de construction des
  // barèmes sont les mêmes pour tous (engine/ranking.js, engine/indicators.js).
  const r3 = (x) => round(x, 3);
  const dirsAll = directions(IND, CRITERIA), dirsVal = dirsAll.filter((d) => IND[d.k].sens !== 'neutre');
  const rankingsAt = (t) => {
    const X = {}; for (const id of cands) { X[id] = {}; for (const k of CRITERIA) X[id][k] = store[id][k][t]; }
    const sc = scales(X, cands, CRITERIA), scW = scalesWithin(X, cands, CRITERIA);
    const verdict = (weights, scl = sc) => {
      const res = firstShares(X, cands, weights, scl), ld = leader(res);
      return { shares: Object.fromEntries(cands.map((id) => [id, r3(res.shares[id])])), means: Object.fromEntries(cands.map((id) => [id, r3(res.means[id])])), ties: r3(res.ties),
        first: res.first.tie ? null : res.first.id, second: res.first.second, gap: r3(res.first.gap), z: round(res.first.z, 1), clear: res.first.clear,
        most: ld.id, mostClear: ld.clear };
    };
    // Sensibilité à l'hypothèse des deux mandats : note moyenne où chaque monde pèse la probabilité de réélection
    // que le modèle estimait en 2032 pour ce candidat. Renvoie le premier sous cette pondération.
    const siReelu = (weights) => {
      const ks = Object.keys(weights); let best = null, bv = -Infinity;
      for (const id of cands) {
        let num = 0, den = 0;
        for (let i = 0; i < N; i++) { let v = 0; for (const k of ks) v += weights[k] * (X[id][k][i] - sc[k].mu) / sc[k].sd; num += reel[id][i] * v; den += reel[id][i]; }
        if (num / den > bv) { bv = num / den; best = id; }
      }
      return best;
    };
    const o = { year: YEARS[t], scales: Object.fromEntries(CRITERIA.map((k) => [k, { mu: round(sc[k].mu, 4), sd: round(sc[k].sd, 4) }])) };
    // notes moyennes par critère, en écarts-types
    o.z = Object.fromEntries(cands.map((id) => [id, Object.fromEntries(CRITERIA.map((k) => { let m = 0; const a = X[id][k]; for (let i = 0; i < N; i++) m += a[i]; return [k, round((m / N - sc[k].mu) / sc[k].sd, 4)]; }))]));
    // 1. un critère à la fois, dans chaque sens admis
    o.single = dirsAll.map(({ k, s }) => ({ k, s, position: IND[k].sens === 'neutre', ...verdict({ [k]: s }) }));
    // 2. barèmes thématiques
    o.themes = themes().map((th) => ({ ...th, ...verdict(th.weights), autreNorme: verdict(th.weights, scW).first, ...(t === T - 1 ? { siReelu: siReelu(th.weights) } : {}) }));
    // 3. pour chaque programme, le barème admis qui lui donne la plus grande avance moyenne, ou la preuve qu'il n'en existe pas
    const best = (dirs) => {
      const m = meanScores(X, cands, dirs, sc), res = {};
      for (const id of cands) {
        const b = bestWeights(m, cands, id, dirs);
        const tot = Object.values(b.weights).reduce((x, y) => x + Math.abs(y), 0) || 1;
        const w = Object.fromEntries(Object.entries(b.weights).map(([k, v]) => [k, round(v / tot, 4)]));
        const grid = toGrid(b.weights);
        res[id] = { exists: b.margin > 1e-9, margin: r3(b.margin), weights: w, ...(b.margin > 1e-9 ? verdict(w) : {}), grid, gridFirst: Object.keys(grid).length ? verdict(grid).first : null,
          autreNorme: b.margin > 1e-9 ? verdict(w, scW).first : null };
      }
      return res;
    };
    o.best = { consensuels: best(dirsVal), tous: best(dirsAll) };
    return o;
  };
  const cls = { n: N, ids: cands, criteria: CRITERIA, horizons: { 5: rankingsAt(5), 10: rankingsAt(T - 1) } };
  writeFileSync(new URL('../app/data/classements.json', import.meta.url), JSON.stringify(cls));
  console.log(`${N} mondes, ${progs.length} programmes, ${N * progs.length} trajectoires en ${(dt / 1000).toFixed(1)} s`);
  const lab = (v) => (v.first ? `${v.first}${v.clear ? '' : ' (avance non établie)'}` : 'égalité') + '  ' + cands.map((id) => `${id} ${(100 * v.shares[id]).toFixed(0)}`).join(' ');
  for (const h of [5, 10]) {
    const c = cls.horizons[h];
    console.log(`\nClassements ${c.year} (premier à la note moyenne ; part des mondes en tête)`);
    for (const r of c.single) console.log(('  ' + (r.s > 0 ? '+ ' : '− ') + r.k).padEnd(16) + lab(r));
    for (const th of c.themes) console.log(('  ' + th.label).padEnd(34) + lab(th) + (th.autreNorme !== th.first ? `   [autre norme : ${th.autreNorme}]` : '') + (th.siReelu && th.siReelu !== th.first ? `   [pondéré par la réélection : ${th.siReelu}]` : ''));
    for (const [fam, o] of Object.entries(c.best)) for (const id of cands) {
      const b = o[id];
      console.log(`  meilleur barème ${fam} pour ${id} : ` + (b.exists ? `${JSON.stringify(b.weights)} marge ${b.margin} ; ${lab(b)} ; grille ${JSON.stringify(b.grid)} → ${b.gridFirst}` : `aucun (marge ${b.margin})`));
    }
  }
  const show = ['g', 'gdpcap', 'u', 'def', 'debt', 'interest', 'spread', 'pp', 'pov', 'gini', 'retbal', 'retage', 'ghg', 'land', 'ldi', 'influence', 'euRel', 'crime', 'immig', 'health', 'edu', 'housing', 'attract', 'adj', 'impl', 'spend', 'tax'];
  const pad = (s, n) => String(s).padStart(n);
  for (const t of [5, 10]) {
    console.log(`\nMédianes ${YEARS[t]} (5e à 95e centile)`);
    console.log(pad('', 10) + progs.map((p) => pad(p.id, 22)).join(''));
    for (const k of show) console.log(k.padEnd(10) + progs.map((p) => { const q = out.progs[p.id].q[k][t]; return pad(`${q[2].toFixed(1)} (${q[0].toFixed(0)} à ${q[4].toFixed(0)})`, 22); }).join(''));
  }
  console.log('\n' + pad('', 14) + progs.map((p) => pad(p.id, 12)).join(''));
  for (const k of ['crisis', 'pivot', 'reelect', 'censures', 'dissolutions', 'moves', 'movesRue', 'pms']) console.log(k.padEnd(14) + progs.map((p) => pad(out.progs[p.id][k], 12)).join(''));
  for (const k of ['abs', 'rel', 'cohab']) console.log(('maj ' + k).padEnd(14) + progs.map((p) => pad(out.progs[p.id].maj[k], 12)).join(''));
  for (const k of ['abs', 'rel', 'cohab']) console.log(('impl ' + k).padEnd(14) + progs.map((p) => pad(out.progs[p.id].impl[k], 12)).join(''));
  for (const k of ['abs', 'rel', 'cohab']) console.log(('tenues ' + k).padEnd(14) + progs.map((p) => pad(out.progs[p.id].kept[k], 12)).join(''));
  const avg = (k) => { const v = cands.map((id) => out.progs[id].kept[k]); return (v.reduce((a, b) => a + b, 0) / v.length).toFixed(1); };
  console.log(`\nmesures tenues en entier ou en partie fin 2031, moyenne des candidats : ${avg('abs')} % (absolue), ${avg('rel')} % (relative), ${avg('cohab')} % (cohabitation) ; cibles 65, 50, 28`);
}
