// Deux mandats : classements sous un barème.
// Aucun classement n'existe sans barème : toutes les fonctions partent d'un jeu de poids choisi par le lecteur
// ou d'une règle écrite ici, la même pour tous les programmes. Le module ignore qui porte quel programme.
//
// Notations. X[id][k] : tableau des valeurs de l'indicateur k dans chaque monde, pour le programme id.
// Un barème est un objet { k: poids }, poids positif quand on souhaite une hausse, négatif pour une baisse.

// Sens admis pour chaque critère : « haut » et « bas » quand tout l'éventail politique s'accorde sur le sens
// souhaitable (critère de valence, Stokes 1963), « neutre » quand le sens dépend des convictions (critère de position).
export function directions(indicators, criteria) {
  const out = [];
  for (const k of criteria) {
    const s = indicators[k].sens, adm = indicators[k].admis || ['haut', 'bas'];
    if (s === 'haut' || (s === 'neutre' && adm.includes('haut'))) out.push({ k, s: 1 });
    if (s === 'bas' || (s === 'neutre' && adm.includes('bas'))) out.push({ k, s: -1 });
  }
  return out;
}

// Moyenne et écart-type de chaque critère, tous programmes et tous mondes confondus : l'unité commune des barèmes.
export function scales(X, ids, criteria) {
  const out = {};
  for (const k of criteria) {
    let n = 0, sum = 0, sq = 0;
    for (const id of ids) { const a = X[id][k]; for (let i = 0; i < a.length; i++) { sum += a[i]; sq += a[i] * a[i]; } n += a.length; }
    const mu = sum / n;
    out[k] = { mu, sd: Math.sqrt(Math.max(1e-12, sq / n - mu * mu)) };
  }
  return out;
}

// Variante de normalisation : l'écart-type des écarts entre programmes dans un même monde.
export function scalesWithin(X, ids, criteria) {
  const out = {};
  for (const k of criteria) {
    const N = X[ids[0]][k].length; let sq = 0;
    for (let i = 0; i < N; i++) { let m = 0; for (const id of ids) m += X[id][k][i]; m /= ids.length; for (const id of ids) sq += (X[id][k][i] - m) ** 2; }
    out[k] = { mu: 0, sd: Math.sqrt(Math.max(1e-12, sq / (N * ids.length))) };
  }
  return out;
}

// Part des mondes où chaque programme obtient la meilleure note sous le barème. Renvoie null si le barème est vide.
export function firstShares(X, ids, weights, sc) {
  const ks = Object.keys(weights).filter((k) => weights[k] && X[ids[0]][k]);
  if (!ks.length) return null;
  const N = X[ids[0]][ks[0]].length;
  const score = ids.map(() => new Float64Array(N));
  for (const k of ks) { const w = weights[k] / sc[k].sd; ids.forEach((id, j) => { const a = X[id][k], s = score[j]; for (let i = 0; i < N; i++) s[i] += w * a[i]; }); }
  const wins = ids.map(() => 0); let ties = 0;
  for (let i = 0; i < N; i++) {
    let b = 0, tie = false;
    for (let j = 1; j < ids.length; j++) { if (score[j][i] > score[b][i]) { b = j; tie = false; } else if (score[j][i] === score[b][i]) tie = true; }
    if (tie) ties++; else wins[b]++;
  }
  // Note moyenne : c'est elle qui désigne le premier d'un barème. La part des mondes gagnés la complète, parce
  // qu'un programme peut gagner souvent de peu et perdre rarement de beaucoup.
  const mean = score.map((s) => { let m = 0; for (let i = 0; i < N; i++) m += s[i]; return m / N; });
  const base = mean.reduce((a, b) => a + b, 0) / ids.length;
  const ord = ids.map((_, j) => j).sort((a, b) => mean[b] - mean[a]);
  // avance du premier sur le deuxième, et son erreur type calculée sur les écarts monde par monde (mêmes mondes)
  const [a, b] = ord; let sq = 0; const gap = mean[a] - mean[b];
  for (let i = 0; i < N; i++) sq += (score[a][i] - score[b][i] - gap) ** 2;
  const se = Math.sqrt(sq / Math.max(1, N - 1) / N);
  return { n: N, ties: ties / N, shares: Object.fromEntries(ids.map((id, j) => [id, wins[j] / N])), means: Object.fromEntries(ids.map((id, j) => [id, mean[j] - base])),
    first: { id: ids[a], second: ids[b], gap, z: se > 0 ? gap / se : 0, clear: se > 0 && gap / se > 3, tie: gap === 0 } };
}

// Le programme le plus souvent en tête et son avance sur le suivant, en points de part et en erreurs types.
export function leader(res) {
  const rows = Object.entries(res.shares).sort((a, b) => b[1] - a[1]);
  const [a, b] = rows; const gap = a[1] - b[1];
  // écart de deux parts d'une même loi multinomiale
  const se = Math.sqrt(Math.max(1e-12, (a[1] + b[1] - gap * gap) / res.n));
  return { id: a[0], share: a[1], second: b[0], gap, z: gap / se, clear: gap / se > 3 };
}

// Note moyenne de chaque programme sur chaque direction admise, en écarts-types.
export function meanScores(X, ids, dirs, sc) {
  const m = {};
  for (const id of ids) m[id] = dirs.map(({ k, s }) => { const a = X[id][k]; let sum = 0; for (let i = 0; i < a.length; i++) sum += a[i]; return s * (sum / a.length - sc[k].mu) / sc[k].sd; });
  return m;
}

function solve(A, b) {
  const n = b.length; const M = A.map((r, i) => [...r, b[i]]);
  for (let i = 0; i < n; i++) {
    let p = i; for (let r = i + 1; r < n; r++) if (Math.abs(M[r][i]) > Math.abs(M[p][i])) p = r;
    if (Math.abs(M[p][i]) < 1e-12) return null;
    [M[i], M[p]] = [M[p], M[i]];
    for (let r = 0; r < n; r++) if (r !== i) { const f = M[r][i] / M[i][i]; for (let c = i; c <= n; c++) M[r][c] -= f * M[i][c]; }
  }
  return M.map((r, i) => r[n] / r[i]);
}
function* subsets(n, s, start = 0, cur = []) {
  if (cur.length === s) { yield cur.slice(); return; }
  for (let i = start; i <= n - (s - cur.length); i++) { cur.push(i); yield* subsets(n, s, i + 1, cur); cur.pop(); }
}

// Barème qui donne au programme `id` la plus grande avance moyenne sur son meilleur rival, parmi les barèmes
// admis (poids positifs sur les directions de `dirs`, de somme 1). C'est un programme linéaire :
//   maximiser t  sous  somme_j u_j (m[id][j] - m[r][j]) >= t pour chaque rival r,  somme_j u_j = 1,  u >= 0.
// Sa solution optimale se trouve sur un sommet, qui porte au plus autant de poids non nuls qu'il y a de rivaux.
// On énumère donc tous les sommets : le résultat est exact et ne dépend d'aucun réglage.
// t > 0 : il existe un barème admis qui place le programme en tête en moyenne, et le barème renvoyé en est un.
// t <= 0 : aucun barème admis ne le fait.
export function bestWeights(m, ids, id, dirs) {
  const rivals = ids.filter((x) => x !== id);
  const G = rivals.map((r) => dirs.map((_, j) => m[id][j] - m[r][j])); // G[r][j]
  const J = dirs.length, R = rivals.length;
  let best = { t: -Infinity, u: null };
  for (let s = 1; s <= Math.min(R, J); s++) {
    for (const cols of subsets(J, s)) {
      for (const rows of subsets(R, s)) {
        // inconnues : u (s valeurs) et t ; s contraintes saturées et la somme des poids
        const A = rows.map((r) => [...cols.map((j) => G[r][j]), -1]); A.push([...cols.map(() => 1), 0]);
        const x = solve(A, [...rows.map(() => 0), 1]);
        if (!x) continue;
        const u = x.slice(0, s), t = x[s];
        if (t <= best.t + 1e-12 || u.some((v) => v < -1e-9)) continue;
        let ok = true;
        for (let r = 0; r < R && ok; r++) { let v = 0; for (let q = 0; q < s; q++) v += u[q] * G[r][cols[q]]; if (v < t - 1e-9) ok = false; }
        if (ok) best = { t, u: cols.map((j, q) => [j, Math.max(0, u[q])]) };
      }
    }
  }
  const weights = {};
  if (best.u) for (const [j, v] of best.u) if (v > 1e-9) weights[dirs[j].k] = (weights[dirs[j].k] || 0) + dirs[j].s * v;
  return { margin: best.t, weights };
}

// Barème entier, de −2 à +2 comme sur la page, le plus proche d'un barème continu.
export function toGrid(weights) {
  const max = Math.max(...Object.values(weights).map(Math.abs), 1e-12);
  const out = {};
  for (const [k, v] of Object.entries(weights)) { const g = Math.round(2 * v / max); if (g) out[k] = g; }
  return out;
}
