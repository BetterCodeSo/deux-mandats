// Graphiques en SVG : éventail des trajectoires, bandes de comparaison, petite courbe. Un seul axe par graphique.
const NS = 'http://www.w3.org/2000/svg';
const el = (tag, attrs = {}, parent) => {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (parent) parent.appendChild(e);
  return e;
};
// un nombre arrondi à zéro s'écrit sans signe (« 0 », jamais « -0 »)
export const fmt = (x, d = 1) => {
  if (x === null || x === undefined || Number.isNaN(x)) return 'n. d.';
  const r = Math.round(x * 10 ** d) / 10 ** d;
  return (r === 0 ? 0 : r).toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });
};

function niceTicks(lo, hi, n = 5) {
  const span = hi - lo || 1, raw = span / n, mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => span / s <= n + 1) || raw;
  const out = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push(Math.round(v / step) * step);
  return out;
}

let tip;
function tooltip() {
  if (!tip) { tip = document.createElement('div'); tip.className = 'tip'; tip.setAttribute('role', 'status'); document.body.appendChild(tip); }
  return tip;
}
export function showTip(html, x, y) {
  const t = tooltip();
  // seules les balises <b> et <br> passent ; tout le reste est affiché comme du texte
  t.innerHTML = String(html).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/&lt;(\/?b|br)>/g, '<$1>'); t.style.display = 'block';
  const w = t.offsetWidth, h = t.offsetHeight;
  t.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, x + 14)) + 'px';
  t.style.top = Math.max(8, y - h - 12 < 8 ? y + 18 : y - h - 12) + 'px';
}
export function hideTip() { if (tip) tip.style.display = 'none'; }

// largeur du dessin en pixels réels, bornée : le texte d'un graphique garde ainsi la même taille du téléphone à l'écran large
function boxWidth(svg) { const w = svg.getBoundingClientRect().width || svg.parentNode?.clientWidth || 720; return Math.round(Math.max(300, Math.min(720, w))); }

// Éventail : médiane, bandes 25-75 et 5-95 d'un programme ; point de départ 2026.
// q[t] = [p5, p25, p50, p75, p95] pour 2027 à 2037 ; path : trajectoire du monde en cours (facultatif).
// ref et refName : seconde médiane en tirets, réservée à l'onglet Méthode (repères techniques entre eux).
export function fanChart(svg, { q, ref, refName = '', v0, color, ind, name, path, tNow }) {
  svg.innerHTML = '';
  const W = boxWidth(svg), narrow = W < 520, H = narrow ? 260 : 300, m = { l: narrow ? 38 : 46, r: narrow ? 40 : 118, t: 14, b: 28 };
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const years = [2026, ...q.map((_, i) => 2027 + i)];
  const has0 = v0 !== null && v0 !== undefined;
  let lo = Infinity, hi = -Infinity;
  for (const r of q) { lo = Math.min(lo, r[0]); hi = Math.max(hi, r[4]); }
  if (ref) for (const r of ref) { lo = Math.min(lo, r[2]); hi = Math.max(hi, r[2]); }
  if (has0) { lo = Math.min(lo, v0); hi = Math.max(hi, v0); }
  if (path) for (const v of path) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
  const pad = (hi - lo) * 0.06 || 1; lo -= pad; hi += pad;
  const X = (i) => m.l + (i / (years.length - 1)) * (W - m.l - m.r);
  const Y = (v) => m.t + (1 - (v - lo) / (hi - lo)) * (H - m.t - m.b);
  for (const tk of niceTicks(lo, hi)) {
    el('line', { x1: m.l, x2: W - m.r, y1: Y(tk), y2: Y(tk), class: 'grid' }, svg);
    el('text', { x: m.l - 8, y: Y(tk) + 4, 'text-anchor': 'end', class: 'tick' }, svg).textContent = fmt(tk, Math.abs(hi - lo) < 5 ? 1 : 0);
  }
  years.forEach((y, i) => { if (narrow ? (i % 4 === 0 && i < years.length - 2) || i === years.length - 1 : i % 2 === 0 || i === years.length - 1) el('text', { x: X(i), y: H - 8, 'text-anchor': 'middle', class: 'tick' }, svg).textContent = y; });
  const start = (k) => (has0 ? [[0, v0]] : []).concat(q.map((r, i) => [i + 1, r[k]]));
  const band = (a, b, op) => {
    const up = start(b), dn = start(a).reverse();
    el('path', { d: 'M' + up.concat(dn).map(([i, v]) => `${X(i)},${Y(v)}`).join('L') + 'Z', fill: color, opacity: op }, svg);
  };
  band(0, 4, 0.12); band(1, 3, 0.2);
  if (ref) {
    const pts = (has0 ? [[0, v0]] : []).concat(ref.map((r, i) => [i + 1, r[2]]));
    el('path', { d: 'M' + pts.map(([i, v]) => `${X(i)},${Y(v)}`).join('L'), class: 'refline' }, svg);
  }
  el('path', { d: 'M' + start(2).map(([i, v]) => `${X(i)},${Y(v)}`).join('L'), fill: 'none', stroke: color, 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, svg);
  if (path) {
    const n = tNow === undefined ? path.length : Math.min(path.length, tNow + 1);
    const pts = (has0 ? [[0, v0]] : []).concat(path.slice(0, n).map((v, i) => [i + 1, v]));
    if (pts.length > 1) el('path', { d: 'M' + pts.map(([i, v]) => `${X(i)},${Y(v)}`).join('L'), class: 'worldline' }, svg);
    const lastP = pts[pts.length - 1];
    if (lastP) el('circle', { cx: X(lastP[0]), cy: Y(lastP[1]), r: 4, class: 'worlddot' }, svg);
  }
  // étiquettes directes en bout de courbe, écartées si elles se touchent
  // sur un écran étroit, le chiffre seul : la légende sous le graphique dit quel trait est lequel
  const ends = [{ v: q[q.length - 1][2], txt: (narrow ? '' : 'médiane ') + fmt(q[q.length - 1][2], ind.d), cls: 'endlabel' }];
  if (ref) ends.push({ v: ref[ref.length - 1][2], txt: (narrow || !refName ? '' : refName + ' ') + fmt(ref[ref.length - 1][2], ind.d), cls: 'endlabel dim' });
  ends.sort((a, b) => Y(a.v) - Y(b.v));
  let prevY = -99;
  for (const e of ends) { const yy = Math.max(Y(e.v) + 4, prevY + 14); prevY = yy; el('text', { x: W - m.r + 8, y: yy, class: e.cls }, svg).textContent = e.txt; }
  el('circle', { cx: X(years.length - 1), cy: Y(q[q.length - 1][2]), r: 4, fill: color, class: 'ring' }, svg);
  // survol : repère vertical et infobulle
  const cross = el('line', { y1: m.t, y2: H - m.b, class: 'cross', visibility: 'hidden' }, svg);
  const hit = el('rect', { x: m.l, y: m.t, width: W - m.l - m.r, height: H - m.t - m.b, fill: 'transparent' }, svg);
  const move = (ev) => {
    const r = svg.getBoundingClientRect();
    const i = Math.max(1, Math.min(years.length - 1, Math.round(((ev.clientX - r.left) / r.width * W - m.l) / (W - m.l - m.r) * (years.length - 1))));
    cross.setAttribute('x1', X(i)); cross.setAttribute('x2', X(i)); cross.setAttribute('visibility', 'visible');
    const row = q[i - 1];
    showTip(`<b>${years[i]}</b> · ${ind.label}<br>${name} : médiane <b>${fmt(row[2], ind.d)}</b><br>la moitié des mondes entre ${fmt(row[1], ind.d)} et ${fmt(row[3], ind.d)}<br>neuf sur dix entre ${fmt(row[0], ind.d)} et ${fmt(row[4], ind.d)}`
      + (ref ? `<br>${refName || 'repère'} : ${fmt(ref[i - 1][2], ind.d)}` : '') + (path && path[i - 1] !== undefined && (tNow === undefined || i - 1 <= tNow) ? `<br>ce monde : ${fmt(path[i - 1], ind.d)}` : ''), ev.clientX, ev.clientY);
  };
  hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move);
  hit.addEventListener('pointerleave', () => { cross.setAttribute('visibility', 'hidden'); hideTip(); });
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', `${ind.label}, ${name}, de 2026 à 2037 : médiane et dispersion des simulations`);
}

// Bandes de comparaison : une ligne par programme, trait fin 5-95, barre 25-75, point médian. L'identité passe par le nom.
// rows : [{ name, initials, color, q: [p5, p25, p50, p75, p95] }]
export function rangeStrips(svg, { rows, v0, ind, year }) {
  svg.innerHTML = '';
  const rowH = 30, W = boxWidth(svg), narrow = W < 520, m = { l: narrow ? 96 : 132, r: narrow ? 44 : 60, t: 22, b: 26 }, H = m.t + m.b + rows.length * rowH;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  let lo = Infinity, hi = -Infinity;
  for (const r of rows) { lo = Math.min(lo, r.q[0]); hi = Math.max(hi, r.q[4]); }
  const has0 = v0 !== null && v0 !== undefined;
  if (has0) { lo = Math.min(lo, v0); hi = Math.max(hi, v0); }
  const pad = (hi - lo) * 0.05 || 1; lo -= pad; hi += pad;
  const X = (v) => m.l + ((v - lo) / (hi - lo)) * (W - m.l - m.r);
  for (const tk of niceTicks(lo, hi, narrow ? 3 : 6)) {
    el('line', { x1: X(tk), x2: X(tk), y1: m.t, y2: H - m.b, class: 'grid' }, svg);
    el('text', { x: X(tk), y: H - 8, 'text-anchor': 'middle', class: 'tick' }, svg).textContent = fmt(tk, Math.abs(hi - lo) < 5 ? 1 : 0);
  }
  if (has0) {
    el('line', { x1: X(v0), x2: X(v0), y1: m.t - 6, y2: H - m.b, class: 'refline' }, svg);
    el('text', { x: X(v0), y: m.t - 10, 'text-anchor': 'middle', class: 'tick' }, svg).textContent = `2026 : ${fmt(v0, ind.d)}`;
  }
  rows.forEach((r, i) => {
    const y = m.t + i * rowH + rowH / 2;
    el('rect', { x: 4, y: y - 5, width: 10, height: 10, fill: r.color }, svg);
    el('text', { x: 20, y: y + 4, class: 'rowlabel', 'data-id': r.id || null }, svg).textContent = narrow ? r.short || r.name : r.name;
    el('line', { x1: X(r.q[0]), x2: X(r.q[4]), y1: y, y2: y, stroke: r.color, 'stroke-width': 2, opacity: 0.55 }, svg);
    el('rect', { x: X(r.q[1]), y: y - 5, width: Math.max(2, X(r.q[3]) - X(r.q[1])), height: 10, fill: r.color, opacity: 0.85, rx: 2 }, svg);
    el('circle', { cx: X(r.q[2]), cy: y, r: 5, fill: '#EDE6D6', class: 'ring' }, svg);
    el('text', { x: W - m.r + 10, y: y + 4, class: 'endlabel' }, svg).textContent = fmt(r.q[2], ind.d);
    const hit = el('rect', { x: 0, y: y - rowH / 2, width: W, height: rowH, fill: 'transparent' }, svg);
    const move = (ev) => showTip(`<b>${r.name}</b> · ${ind.label}, ${year}<br>médiane <b>${fmt(r.q[2], ind.d)}</b> ${ind.unit}<br>la moitié des mondes entre ${fmt(r.q[1], ind.d)} et ${fmt(r.q[3], ind.d)}<br>neuf sur dix entre ${fmt(r.q[0], ind.d)} et ${fmt(r.q[4], ind.d)}`, ev.clientX, ev.clientY);
    hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move); hit.addEventListener('pointerleave', hideTip);
  });
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', `${ind.label} en ${year} : médiane et dispersion par programme`);
}

// Petite courbe d'un monde, sans axe : une valeur par an, point final marqué.
export function spark(svg, values, color, v0) {
  svg.innerHTML = '';
  const W = 120, H = 28, pts = (v0 === null || v0 === undefined ? [] : [v0]).concat(values);
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const lo = Math.min(...pts), hi = Math.max(...pts), sp = hi - lo || 1;
  const X = (i) => 3 + (i / (pts.length - 1 || 1)) * (W - 8), Y = (v) => 4 + (1 - (v - lo) / sp) * (H - 8);
  el('path', { d: 'M' + pts.map((v, i) => `${X(i)},${Y(v)}`).join('L'), fill: 'none', stroke: color, 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, svg);
  el('circle', { cx: X(pts.length - 1), cy: Y(pts[pts.length - 1]), r: 2.5, fill: color }, svg);
  svg.setAttribute('aria-hidden', 'true');
}
