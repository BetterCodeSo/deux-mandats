// Page « Les coulisses » : le trajet d'un chiffre, de sa source à la page. Tout ce qui s'anime ici est calculé par le
// moteur lui-même, dans le navigateur : le monde montré est l'un des pixels de la carte, et les histogrammes empilent
// les mondes déjà simulés pour les autres onglets. Les cinq candidats gardent l'ordre et les couleurs du tirage.
import { P } from '../engine/params.js';
import { IND } from '../engine/indicators.js';
import { genWorld, simulate, Y0, T } from '../engine/engine.js';

const STAGES = ['Les sources', 'Un monde tiré au sort', 'Cinq présidents, le même monde', 'Des milliers de mondes', 'Les résultats', 'La mise à jour'];
const INDS = ['debt', 'u', 'pp', 'def', 'pov', 'polv', 'ghg'];
const UKR = { guerre: ['G', 'guerre'], cessez: ['C', 'cessez-le-feu'], paix: ['P', 'paix'], escalade: ['E', 'escalade avec l\'OTAN'] };
const US = { repli: ['R', 'ligne de repli'], atlantiste: ['A', 'ligne atlantiste'] };
const LOIS = [
  ['okun', (v, f) => `Un point de croissance perdu ajoute ${f(v, 2)} point de chômage.`],
  ['pov_u', (v, f) => `Un point de chômage en plus ajoute ${f(v, 2)} point de pauvreté.`],
];

let C, SRC = null, built = false, W = null, RUNS = null, wi = -1, year = T - 1, ind = 'debt', shown = 0, timer = 0, raf = 0, running = false;
const $ = (id) => document.getElementById(id);
const wait = (ms) => new Promise((r) => { timer = setTimeout(r, ms); });

export function buildCoulisses(ctx) { C = ctx; }

export async function renderCoulisses() {
  if (!built) {
    built = true;
    build();
    try { const r = await fetch('app/data/sources.json'); if (r.ok) SRC = await r.json(); } catch { SRC = null; }
    drawSources();
    drawWorld(pick());
  }
  drawLanes(); drawDots();
}
export function stopCoulisses() { running = false; clearTimeout(timer); cancelAnimationFrame(raf); const b = $('pipe-run'); if (b) b.textContent = 'Lancer la démonstration'; }
export const coulissesWorld = () => wi;

function build() {
  const { h } = C;
  const pipe = $('pipe');
  STAGES.forEach((s, i) => pipe.append(h('li', {}, h('button', { 'data-st': i + 1, onclick: () => focus(i + 1, true) }, h('b', {}, String(i + 1)), h('span', {}, s)))));
  $('pipe-run').addEventListener('click', () => (running ? stopCoulisses() : demo()));
  $('w-draw').addEventListener('click', () => { stopCoulisses(); drawWorld(pick()); year = T - 1; drawLanes(); shown = 0; drawDots(); });
  $('w-open').addEventListener('click', () => C.openWorld(wi));
  const sel = $('c-ind');
  for (const k of INDS) sel.append(h('option', { value: k }, IND[k].label));
  sel.value = ind;
  sel.addEventListener('change', () => { ind = sel.value; drawLanes(); drawDots(); });
  const rg = $('c-year'); rg.max = T - 1; rg.value = year;
  rg.addEventListener('input', () => { stopCoulisses(); year = +rg.value; drawLanes(); });
  $('c-play').addEventListener('click', async () => { stopCoulisses(); running = true; await playYears(); running = false; });
  for (const [id, n] of [['d-1', 1], ['d-100', 100], ['d-all', Infinity]]) $(id).addEventListener('click', () => { stopCoulisses(); shown = Math.min(C.done(), shown + n); drawDots(); });
  $('d-reset').addEventListener('click', () => { stopCoulisses(); shown = 0; drawDots(); });
  $('loop-date').textContent = new Date(C.AGG.generated + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  addEventListener('resize', () => { if ($('v-coulisses').classList.contains('on')) { drawLanes(); drawDots(); } });
}
// le monde montré est un pixel de la carte, pris parmi ceux déjà simulés : il se rouvre tel quel dans « Un monde »
function pick() { const n = Math.max(1, C.done()); return C.order[Math.floor(Math.random() * n)]; }
function focus(n, scroll) {
  document.querySelectorAll('#pipe button').forEach((b) => b.setAttribute('aria-current', String(+b.dataset.st === n)));
  document.querySelectorAll('#v-coulisses .stage').forEach((s) => s.classList.toggle('live', s.id === 'st-' + n));
  if (scroll) $('st-' + n).scrollIntoView({ behavior: C.reduced ? 'auto' : 'smooth', block: 'start' });
}

// ---------------------------------------------------------------- 1. sources : une barre par famille, un segment par source
function drawSources() {
  const { h, fmt } = C, box = $('src-bars'); box.innerHTML = '';
  if (!SRC) { box.append(h('p', { class: 'muted' }, 'La liste des sources n\'a pas pu être chargée.')); return; }
  const total = SRC.families.reduce((a, f) => a + f.points, 0), nSrc = SRC.families.reduce((a, f) => a + f.nSources, 0);
  $('src-cap').textContent = `${fmt(total, 0)} valeurs chiffrées tirées de ${fmt(nSrc, 0)} publications, plus les documents de programme des cinq candidats. Choisissez une ligne pour voir d'où elle vient.`;
  const open = (f, row) => {
    document.querySelectorAll('#src-bars .srow').forEach((r) => r.setAttribute('aria-expanded', String(r === row)));
    const d = $('src-detail'); d.innerHTML = '';
    const own = f.sources.find((s) => s.own), ext = f.sources.filter((s) => !s.own), top = ext.slice(0, 10);
    d.append(h('h4', {}, f.label), h('p', { class: 'muted' }, f.quoi),
      h('ul', { class: 'srclist' }, top.map((s) => h('li', {}, h('span', { class: 'num' }, fmt(s.n, 0)), /^https:\/\//.test(s.url) ? h('a', { href: s.url, rel: 'noopener noreferrer', target: '_blank' }, s.name) : h('span', {}, s.name)))),
      h('p', { class: 'muted', style: 'font-size:13px' }, `${ext.length > top.length ? `Et ${ext.length - top.length} autres sources. ` : ''}${own ? `${fmt(own.n, 0)} valeurs sur ${fmt(f.points, 0)} sont des calculs ou des estimations du projet, hachurées dans la barre : elles n'ont pas de publication à ouvrir.` : ''}`));
  };
  for (const f of SRC.families) {
    const row = h('button', { class: 'srow', 'aria-expanded': 'false' },
      h('span', { class: 'sname' }, f.label), h('span', { class: 'num' }, `${fmt(f.points, 0)} valeurs`),
      h('span', { class: 'sbar' }, f.sources.map((s, i) => h('i', { class: s.own ? 'own' : i % 2 ? 'b' : 'a', style: `flex:${s.n}`, title: `${s.name} : ${s.n}` }))));
    row.addEventListener('click', () => open(f, row));
    box.append(row);
  }
  // les programmes : un bloc par candidat, dans l'ordre du tirage
  const progs = C.ORDER().map((c) => ({ c, p: C.PROGS[c.id] }));
  const prow = h('button', { class: 'srow', 'aria-expanded': 'false' }, h('span', { class: 'sname' }, 'Les programmes'), h('span', { class: 'num' }, `${fmt(progs.reduce((a, x) => a + x.p.measures.length, 0), 0)} mesures`),
    h('span', { class: 'sbar' }, progs.map((x) => h('i', { style: `flex:1;background:${x.c.color}`, title: x.c.short }))));
  prow.addEventListener('click', () => {
    document.querySelectorAll('#src-bars .srow').forEach((r) => r.setAttribute('aria-expanded', String(r === prow)));
    const d = $('src-detail'); d.innerHTML = '';
    d.append(h('h4', {}, 'Les programmes'), h('p', { class: 'muted' }, 'Chaque mesure vient d\'un texte, d\'un chiffrage ou d\'une déclaration datée du candidat. Les cinq sont lus avec la même grille.'),
      progs.map((x) => h('details', {}, h('summary', {}, `${x.c.name} : ${x.p.measures.length} mesures, ${(x.p.sources || []).length} documents`),
        h('ul', { class: 'srclist' }, (x.p.sources || []).map((s) => h('li', {}, /^https:\/\//.test(s.url || '') ? h('a', { href: s.url, rel: 'noopener noreferrer', target: '_blank' }, s.label) : h('span', {}, s.label)))))));
  });
  box.append(prow);
  open(SRC.families[0], box.firstChild);
}

// ---------------------------------------------------------------- 2. un monde : ce qui arrive hors du pouvoir du président
function drawWorld(i, upto = T) {
  const { h, fmt } = C;
  if (i !== wi) { wi = i; const seed = 'w' + i; W = genWorld(P, seed); RUNS = {}; for (const p of C.ALLP) RUNS[p.id] = simulate(P, p, seed, W); }
  const conj = W.shock.map((s, t) => s - W.scar[t]), mx = Math.max(0.5, ...conj.map(Math.abs));
  const cell = (t, txt, title, bg) => h('i', { class: t < upto ? 'on' : '', title: `${Y0 + t} : ${title}`, style: bg ? `background:${bg}` : '' }, txt);
  const row = (lab, f) => h('div', { class: 'wrow' }, h('span', { class: 'lab' }, lab), h('div', { class: 'wcells' }, Array.from({ length: T }, (_, t) => f(t))));
  const box = $('w-strips'); box.innerHTML = '';
  box.append(
    row('', (t) => h('i', { class: 'yr on' }, String(Y0 + t).slice(2))),
    row('Conjoncture mondiale', (t) => cell(t, '', `${conj[t] >= 0 ? '+' : '−'}${fmt(Math.abs(conj[t]), 1)} point de croissance`, `rgba(237,230,214,${(0.08 + 0.8 * (conj[t] + mx) / (2 * mx)).toFixed(2)})`)),
    row('Taux allemand à dix ans', (t) => cell(t, fmt(W.bund[t], 1), `${fmt(W.bund[t], 2)} %`)),
    row('Guerre en Ukraine', (t) => cell(t, UKR[W.ukr[t]][0], UKR[W.ukr[t]][1])),
    row('États-Unis', (t) => cell(t, US[W.us[t]][0], US[W.us[t]][1])));
  const evs = W.events.slice(0, 4).map((e) => `${e.y} : ${C.evText(e)}`);
  $('w-cap').textContent = `Monde n° ${fmt(i + 1, 0)} sur ${fmt(C.N(), 0)}. Conjoncture : plus la case est claire, plus l'année est porteuse. G guerre, C cessez-le-feu, P paix, E escalade ; R repli américain, A ligne atlantiste.${evs.length ? ' ' + evs.join(' ') : ''}`;
  const lois = $('w-lois'); lois.innerHTML = '';
  for (const [k, say] of LOIS) {
    const [lo, , hi] = P.elast[k].r, v = W.E[k], x = Math.max(0, Math.min(1, (v - lo) / (hi - lo)));
    lois.append(h('div', { class: 'loi' }, h('p', {}, say(v, fmt)), h('div', { class: 'ltrack', title: `fourchette des études : de ${fmt(lo, 2)} à ${fmt(hi, 2)}` }, h('i', { style: `left:${(100 * x).toFixed(1)}%` })),
      h('span', { class: 'muted' }, `Les études donnent de ${fmt(lo, 2)} à ${fmt(hi, 2)}. Ce monde tire une valeur dans cette fourchette.`)));
  }
}

// ---------------------------------------------------------------- 3. cinq présidents : petites courbes, même échelle
function drawLanes() {
  if (!RUNS) return;
  const { h, fmt } = C, I = IND[ind], box = $('lanes'); box.innerHTML = '';
  const ids = C.ORDER().map((c) => c.id);
  let lo = I.v0 ?? Infinity, hi = I.v0 ?? -Infinity;
  for (const id of ids) for (const v of RUNS[id].s[ind]) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
  const pad = (hi - lo || 1) * 0.12; lo -= pad; hi += pad;
  const Wd = 300, H = 64, x = (t) => 6 + (Wd - 12) * (t + 1) / T, y = (v) => H - 6 - (H - 12) * (v - lo) / (hi - lo);
  const NS = 'http://www.w3.org/2000/svg', el = (tag, a) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(a)) e.setAttribute(k, v); return e; };
  for (const c of C.ORDER()) {
    const s = RUNS[c.id].s[ind], svg = el('svg', { viewBox: `0 0 ${Wd} ${H}`, preserveAspectRatio: 'none', role: 'img', 'aria-label': `${I.label}, ${c.name}` });
    if (I.v0 !== null && I.v0 !== undefined) svg.append(el('line', { x1: 0, x2: Wd, y1: y(I.v0), y2: y(I.v0), stroke: '#66718A', 'stroke-dasharray': '3 4', 'stroke-width': 1, 'vector-effect': 'non-scaling-stroke' }));
    const pts = [[6, y(I.v0 ?? s[0])]].concat(s.slice(0, year + 1).map((v, t) => [x(t), y(v)]));
    svg.append(el('polyline', { points: pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' '), fill: 'none', stroke: c.color, 'stroke-width': 2.5, 'stroke-linejoin': 'round', 'vector-effect': 'non-scaling-stroke' }));
    const ev = RUNS[c.id].events.filter((e) => e.y === Y0 + year && e.key !== 'election').slice(-1)[0];
    box.append(h('div', { class: 'lane' }, h('span', { class: 'lname' }, h('i', { style: `background:${c.color}` }), c.short), svg,
      h('span', { class: 'num lval' }, `${fmt(s[year], I.d)}`), h('span', { class: 'levt muted' }, ev ? C.evText(ev, c.id) : '')));
  }
  $('c-year').value = year; $('c-year-lab').textContent = String(Y0 + year);
  $('lane-cap').textContent = `${I.label} (${I.unit}), de 2027 à ${Y0 + year}. Même échelle pour les cinq ; les pointillés marquent le niveau de 2026. Sous chaque courbe, un événement de l'année dans ce monde.`;
}
async function playYears() {
  for (year = 0; year < T && running; year++) { drawLanes(); await wait(C.reduced ? 60 : 420); }
  year = Math.min(year, T - 1); drawLanes();
}

// ---------------------------------------------------------------- 4. des milliers de mondes : un pixel par monde, empilé
function drawDots() {
  if (!C) return;
  const { h, fmt } = C, I = IND[ind], box = $('dots'), n = Math.min(shown, C.done());
  const ids = C.ORDER().map((c) => c.id), BINS = 70;
  let lo = Infinity, hi = -Infinity;
  for (const id of ids) { const q = C.AGG.progs[id].q[ind][10]; lo = Math.min(lo, q[0]); hi = Math.max(hi, q[4]); }
  const pad = (hi - lo || 1) * 0.35; lo -= pad; hi += pad;
  if (box.children.length !== ids.length) { box.innerHTML = ''; for (const c of C.ORDER()) box.append(h('div', { class: 'drow' }, h('span', { class: 'lname' }, h('i', { style: `background:${c.color}` }), c.short), h('canvas', { 'data-id': c.id }), h('span', { class: 'num dval' }))); }
  const dpr = Math.min(2, devicePixelRatio || 1);
  for (const c of C.ORDER()) {
    const row = box.querySelector(`canvas[data-id="${c.id}"]`), cw = row.clientWidth || 300, ch = 84;
    row.width = Math.round(cw * dpr); row.height = Math.round(ch * dpr);
    const g = row.getContext('2d'); g.scale(dpr, dpr);
    const a = C.LIVE[c.id][ind][1], bw = cw / BINS, cnt = new Uint16Array(BINS), vals = [], pos = C.order.indexOf(wi);
    const unit = Math.max(0.5, Math.min(4, (ch - 16) / Math.max(8, 0.075 * Math.max(n, 60))));
    g.fillStyle = c.color;
    for (let j = 0; j < n; j++) {
      const i = j === 0 ? wi : C.order[j - 1 < pos ? j - 1 : j]; // le monde de l'étape 2 tombe en premier, les autres suivent l'ordre du calcul
      const v = a[i]; vals.push(v);
      const b = Math.max(0, Math.min(BINS - 1, Math.floor((v - lo) / (hi - lo) * BINS)));
      if (j === 0) { g.fillStyle = '#EDE6D6'; g.fillRect(b * bw, ch - 16 - unit * (cnt[b] + 1) - 1, Math.max(2, bw - 1), Math.max(2, unit) + 1); g.fillStyle = c.color; } else g.fillRect(b * bw, ch - 16 - unit * (cnt[b] + 1), Math.max(1, bw - 1), Math.max(1, unit - (unit > 2 ? 1 : 0)));
      cnt[b]++;
    }
    g.fillStyle = '#27334B'; g.fillRect(0, ch - 15, cw, 1);
    let txt = n ? fmt(a[wi], I.d) : '';
    if (n >= 20) {
      vals.sort((p, q) => p - q);
      const qv = (p) => vals[Math.min(vals.length - 1, Math.floor(p * vals.length))], px = (v) => Math.max(0, Math.min(cw, (v - lo) / (hi - lo) * cw));
      g.fillStyle = 'rgba(237,230,214,.45)'; g.fillRect(px(qv(0.05)), ch - 10, px(qv(0.95)) - px(qv(0.05)), 3);
      g.fillStyle = '#EDE6D6'; g.fillRect(px(qv(0.5)) - 1.5, ch - 14, 3, 11);
      txt = `milieu ${fmt(qv(0.5), I.d)}`;
    }
    row.parentNode.querySelector('.dval').textContent = txt;
  }
  $('dots-cap').textContent = !n ? `Chaque monde simulé donne une valeur en 2037 pour chaque président. Ajoutez des mondes pour voir où ils tombent.`
    : n < 20 ? `${fmt(n, 0)} monde${n > 1 ? 's' : ''}. Le bloc clair est le monde de l'étape 2. Un seul monde ne dit presque rien.`
      : `${fmt(n, 0)} mondes sur les ${fmt(C.done(), 0)} que votre navigateur a simulés. ${I.label} en 2037 (${I.unit}). Sous chaque tas, le trait marque le résultat du milieu et la barre neuf mondes sur dix : ce sont les graphiques de l'onglet Tous les mondes. ${n < 400 ? 'Le trait bouge encore quand on ajoute des mondes.' : 'Le trait ne bouge presque plus : c\'est pour cela qu\'il en faut des milliers.'}`;
}
function growDots(target) {
  return new Promise((res) => {
    const tick = () => {
      if (!running || shown >= target) { drawDots(); return res(); }
      shown = Math.min(target, shown + Math.max(1, Math.ceil(shown / 14))); drawDots(); raf = requestAnimationFrame(tick);
    };
    tick();
  });
}

// ---------------------------------------------------------------- la démonstration : les six étapes s'enchaînent
async function demo() {
  stopCoulisses(); running = true; $('pipe-run').textContent = 'Arrêter';
  const slow = C.reduced ? 0.15 : 1;
  focus(1, true); document.querySelectorAll('#src-bars .sbar').forEach((b) => { b.classList.remove('grow'); void b.offsetWidth; b.classList.add('grow'); });
  await wait(2600 * slow); if (!running) return;
  focus(2, true); const i = pick();
  for (let t = 1; t <= T && running; t++) { drawWorld(i, t); await wait(170 * slow); }
  await wait(1400 * slow); if (!running) return;
  focus(3, true); await wait(500 * slow); await playYears(); await wait(1200 * slow); if (!running) return;
  focus(4, true); shown = 0; drawDots(); await wait(600 * slow); shown = 1; drawDots(); await wait(1500 * slow);
  await growDots(C.done()); await wait(2200 * slow); if (!running) return;
  focus(5, true); await wait(2600 * slow); if (!running) return;
  focus(6, true); await wait(800 * slow);
  stopCoulisses();
}
