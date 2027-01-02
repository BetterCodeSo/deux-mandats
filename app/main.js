// Deux mandats : relie le moteur de simulation à la page. Aucune dépendance, tout tourne dans le navigateur.
//
// Règles de neutralité tenues par ce fichier (vérifiées par app/autotest.js) :
// - l'ordre des candidats est tiré au sort à chaque visite et sert partout, sans exception ;
// - aucun candidat n'est choisi d'avance : celui qui s'affiche à l'ouverture est le premier du tirage ;
// - le tendanciel n'apparaît dans aucune comparaison : un candidat se compare à la moyenne des cinq dans le même
//   monde, ou à un autre candidat ;
// - aucun classement, aucun tri et aucune mise en valeur d'une valeur sans barème posé par le lecteur ou par une
//   règle écrite, la même pour les cinq.
import { P } from '../engine/params.js';
import { CANDIDATES, ELECTION } from '../engine/candidates.js';
import { INDICATORS, IND, GROUPS, CRITERIA, themes, sensLabel } from '../engine/indicators.js';
import { genWorld, simulate, prepare, Y0, T } from '../engine/engine.js';
import { scales, firstShares, leader } from '../engine/ranking.js';
import { eventText, STATE_LABEL, SCHOOL_LABEL, VEH_LABEL, DOMAIN_LABEL, CLINE_LABEL } from '../engine/texts.js';
import { pixelLabel, iconCanvas, emblem, ramp, SEQ, DIV } from './pixel.js';
import { createScene, sceneState, SCENE_LEGEND } from './scene.js';
import { fanChart, rangeStrips, fmt, showTip, hideTip } from './charts.js';
import { run as runAutotest } from './autotest.js';
import { SECTIONS, place } from './resume.js';
import { buildCoulisses, renderCoulisses, stopCoulisses } from './coulisses.js';

const $ = (id) => document.getElementById(id);
function h(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === false || v === null || v === undefined) continue;
    if (k === 'class') e.className = v;
    else if (k === 'style') e.style.cssText = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) if (kid !== null && kid !== undefined && kid !== false) e.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  return e;
}
const signed = (x, d) => (Math.abs(x) < 0.5 * 10 ** -d ? '0' : (x > 0 ? '+' : '−') + fmt(Math.abs(x), d));
const pct = (x, d = 0) => fmt(100 * x, d) + ' %';
const range = (r) => `${fmt(r[0], Number.isInteger(r[0]) ? 0 : 1)} à ${fmt(r[1], Number.isInteger(r[1]) ? 0 : 1)} %`;
const VIEWS = ['accueil', 'resume', 'bareme', 'monde', 'eventail', 'programmes', 'coulisses', 'methode'];
const HS = [5, 10]; // 2032 et 2037
const MAJ = ['d\'opposition (cohabitation)', 'relative', 'absolue'];
const US = { repli: 'ligne de repli', atlantiste: 'ligne atlantiste' };
const UKR = { guerre: 'guerre', cessez: 'cessez-le-feu', paix: 'paix', escalade: 'escalade avec l\'OTAN' };
const ENERGY = { favorable: 'reflux rapide des prix', central: 'scénario central', adverse: 'crise prolongée dans le Golfe', severe: 'choc sévère' };
// listes d'indicateurs fixées avant tout résultat, les mêmes pour les cinq candidats
const GAUGES = ['u', 'pp', 'def', 'debt', 'spread', 'pov', 'health', 'crime', 'ghg', 'ldi', 'influence', 'euRel'];
const FOCUS = ['g', 'u', 'debt', 'impl'];
const PLACE = ['u', 'pp', 'debt', 'pov', 'ghg', 'influence'];
const OBSTACLE = { bloque: 'pas de majorité, ou refus des partenaires européens', censure: 'censure par un juge', retire: 'retrait après un mouvement social ou une fronde', rejete: 'référendum perdu', abandon: 'mesure non reprise par le candidat' };
// Projections publiées et engagements de la France, pour l'onglet Méthode (research/audit/finances-publiques.md).
const ENGAGEMENTS = [
  { label: 'Commission européenne, politique inchangée (Debt Sustainability Monitor 2025)', def: { 2027: 5.2, 2028: 5.5, 2029: 5.4, 2030: 5.6, 2031: 5.9 }, debt: { 2027: 120.0, 2028: 122.2, 2029: 124.2, 2030: 126.5, 2031: 129.1, 2032: 131.7 } },
  { label: 'FMI, scénario central avec 0,5 point d\'effort par an (juillet 2026)', def: { 2027: 4.9, 2028: 4.5, 2029: 4.1, 2030: 3.8, 2031: 3.5 }, debt: { 2027: 120.3, 2028: 121.1, 2029: 121.6, 2030: 121.8, 2031: 121.8 } },
  { label: 'Plan budgétaire 2027 du Gouvernement (octobre 2026)', def: { 2027: 5.0, 2028: 3.9, 2029: 2.8, 2030: 2.4 }, debt: { 2027: 121.7, 2028: 122.4, 2029: 121.9, 2030: 120.9 } },
  { label: 'Plan structurel de moyen terme, rapport d\'avancement 2026', def: { 2027: 4.1, 2029: 2.8, 2031: 1.7 }, debt: { 2027: 119.5, 2029: 118.8, 2031: 116.6 } },
];

// état de la page, conservé d'une version à l'autre de l'artefact
const S = { cand: '', world: null, t: 0, speed: 1, ind: 'debt', h: 10, mode: 'val', sorted: false, weights: {}, order: '' };
const PALETTE = ['#B07A14', '#0F93B0', '#7A68F0', '#B53D8E', '#1F4FB0'];
const INK = '#16233A', SOFT = '#6B778C', EMPTY = '#E9E4DA'; // encre, encre atténuée, pixel pas encore calculé
let D, F, AGG, CLS, CAND = {}, ORDER = [], ALLP = [], N = 0, cells = [], cellAt, LIVE = {}, MEAN = {}, CONJ, order, done = 0, SCALE = {};
let W = null, RUNS = null, playing = false, timer = 0, scene = null, mosaicMap = null, lastYearShown = -1;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

async function loadData() {
  const j = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(u); return r.json(); };
  const programmes = {};
  await Promise.all(CANDIDATES.map(async (c) => { programmes[c.id] = await j(`engine/programmes/${c.id}.json`); }));
  const [agg, cls, france] = await Promise.all([j('app/data/aggregates.json'), j('app/data/classements.json'), j('app/data/france.json')]);
  return { programmes, agg, cls, france };
}

// Ordre des candidats : un tirage par visite (Fisher-Yates sur l'aléa du navigateur), gardé le temps de la visite.
function drawOrder(saved) {
  const ids = CANDIDATES.map((c) => c.id);
  const kept = (saved || '').split(',').filter(Boolean);
  if (kept.length === ids.length && ids.every((id) => kept.includes(id))) return kept;
  const r = new Uint32Array(ids.length); crypto.getRandomValues(r);
  for (let i = ids.length - 1; i > 0; i--) { const j = r[i] % (i + 1); [ids[i], ids[j]] = [ids[j], ids[i]]; }
  return ids;
}

async function start(saved) {
  for (const k of Object.keys(S)) if (saved && saved[k] !== undefined && typeof saved[k] === typeof S[k]) S[k] = saved[k];
  if (saved && Number.isInteger(saved.world)) S.world = saved.world;
  try { D = await loadData(); } catch (e) {
    document.querySelector('main').prepend(h('p', { class: 'panel' }, `Les données de la simulation n'ont pas pu être chargées (${e.message}).`));
    return;
  }
  F = D.france; AGG = D.agg; CLS = D.cls; N = F.n;
  prepare(P);
  for (const c of CANDIDATES) CAND[c.id] = { ...c, prog: D.programmes[c.id] };
  const ids = drawOrder(S.order); S.order = ids.join(',');
  ORDER = ids.map((id) => CAND[id]);
  // Les couleurs suivent le rang du tirage, pas le candidat : aucune teinte n'est attachée à un parti, et la palette
  // évite le vert et le rouge, qui se lisent comme un jugement sur un graphique.
  ORDER.forEach((c, i) => { c.color = PALETTE[i]; });
  ALLP = ORDER.map((c) => ({ ...c.prog, id: c.id, politics: c.politics, fiscal: { ...c.prog.fiscal } }));
  const fresh = !CAND[S.cand];
  if (fresh) S.cand = ORDER[0].id;
  if (!IND[S.ind]) S.ind = 'debt';
  if (S.world !== null && (S.world < 0 || S.world >= N)) S.world = null;
  for (const i of INDICATORS) {
    let lo = Infinity, hi = -Infinity;
    for (const c of ORDER) for (const r of AGG.progs[c.id].q[i.k]) { lo = Math.min(lo, r[0]); hi = Math.max(hi, r[4]); }
    if (i.v0 !== null) { lo = Math.min(lo, i.v0); hi = Math.max(hi, i.v0); }
    SCALE[i.k] = [lo, hi];
  }
  for (const p of ALLP) { LIVE[p.id] = {}; for (const i of INDICATORS) LIVE[p.id][i.k] = [new Float32Array(N), new Float32Array(N)]; }
  for (const i of INDICATORS) MEAN[i.k] = [new Float32Array(N), new Float32Array(N)];
  CONJ = new Float32Array(N).fill(NaN);
  order = Array.from({ length: N }, (_, i) => i);
  let a = 20270411; const rnd = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; };
  for (let i = N - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  window.claude?.hot?.snapshot?.(() => ({ ...S }));
  buildHome(); buildResumeView(); buildWorldView(); buildFanView(); buildScoreView(); buildProgView(); fillMethod();
  const titlesOf = (id) => Object.fromEntries(CAND[id].prog.measures.map((m) => [m.id, m.title]));
  buildCoulisses({ h, fmt, ORDER: () => ORDER, ALLP, LIVE, order, done: () => done, N: () => N, AGG, PROGS: D.programmes, reduced,
    evText: (e, id) => eventText(e, id ? { name: CAND[id].name, titles: titlesOf(id) } : { name: '', titles: {} })?.t || '',
    openWorld: (i) => { openWorld(i, false); go('monde'); } });
  document.querySelectorAll('.order-note').forEach((e) => { e.textContent = `Ordre des candidats tiré au sort à chaque visite : ${ORDER.map((c) => c.short).join(', ')}.`; });
  document.querySelectorAll('.tabs a, .brand, a[href^="#"]').forEach((el) => el.addEventListener('click', (ev) => {
    const v = el.getAttribute('href').slice(1);
    if (VIEWS.includes(v)) { ev.preventDefault(); go(v); }
  }));
  addEventListener('hashchange', () => show(viewFromHash()));
  // les graphiques se redessinent quand la largeur change (rotation du téléphone, fenêtre redimensionnée)
  let lastW = innerWidth, rz = 0;
  addEventListener('resize', () => { if (innerWidth === lastW) return; lastW = innerWidth; clearTimeout(rz); rz = setTimeout(() => { if (current === 'eventail') renderFan(); }, 200); });
  addEventListener('keydown', onKey);
  if (S.world !== null) openWorld(S.world, false, S.t);
  show(viewFromHash());
  setTimeout(step, 30);
  // prise pour le contrôle automatique de neutralité (app/autotest.js)
  window.deuxMandats = { state: S, palette: PALETTE, order: () => ORDER.map((c) => c.id), draw: () => drawOrder(''), opened: S.cand, fresh, autotest: runAutotest, ready: () => done >= N, go, setWeights: (w) => { S.weights = { ...w }; renderScore(); }, setHorizon: (x) => { S.h = x; renderScore(); } };
  $('run-autotest')?.addEventListener('click', showAutotest);
  if (new URLSearchParams(location.search).has('autotest')) showAutotest();
}
// Contrôle de neutralité lancé depuis la page : le résultat s'écrit dans l'onglet Méthode et dans la console.
async function showAutotest() {
  const out = $('autotest-out'), btn = $('run-autotest');
  if (btn) btn.disabled = true;
  if (out) out.textContent = 'Contrôle en cours : la page parcourt ses propres vues.';
  const res = await runAutotest();
  window.deuxMandatsTest = res;
  console.table(res.rows);
  if (out) {
    out.innerHTML = '';
    out.append(h('p', {}, `${res.passed} contrôles passés sur ${res.total}. Ordre tiré pour cette visite : ${res.order.map((id) => CAND[id].short).join(', ')}.`),
      h('ul', { style: 'margin-top:8px;padding-left:18px;font-size:13px' }, res.rows.map((r) => h('li', { class: r.ok ? 'muted' : '' }, `${r.ok ? 'passé' : 'ÉCHEC'} · ${r.test}${r.ok ? '' : ' · ' + r.detail}`))));
  }
  if (btn) btn.disabled = false;
}
const viewFromHash = () => { const v = location.hash.slice(1); return VIEWS.includes(v) ? v : 'accueil'; };
function go(v) { if (location.hash.slice(1) !== v) { try { location.hash = v; } catch (e) { /* cadre sans historique */ } } show(v); }
let current = '';
function show(v) {
  if (v === 'monde' && S.world === null) openWorld(Math.floor(Math.random() * N), !reduced);
  if (current === v) return;
  current = v;
  for (const x of VIEWS) $('v-' + x).classList.toggle('on', x === v);
  document.querySelectorAll('.tabs a').forEach((a) => { if (a.getAttribute('href') === '#' + v) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  if (v === 'monde') { renderWorld(); scene.start(); } else { scene?.stop(); pause(); }
  if (v === 'eventail') renderFan();
  if (v === 'bareme') renderScore();
  if (v === 'resume') renderResume();
  if (v === 'coulisses') renderCoulisses(); else stopCoulisses();
  if (v === 'programmes') renderProg();
  if (v === 'accueil') drawHomeMap();
  hideTip();
  scrollTo(0, 0);
}
function setCandColor(id) { document.documentElement.style.setProperty('--cand', CAND[id].color); }

// ---------------------------------------------------------------- calcul en direct : un monde par pixel
function step() {
  const t0 = performance.now();
  const fresh = [];
  while (done < N && performance.now() - t0 < 16) {
    const i = order[done], seed = 'w' + i, w = genWorld(P, seed);
    for (const ind of INDICATORS) { MEAN[ind.k][0][i] = 0; MEAN[ind.k][1][i] = 0; }
    for (const p of ALLP) {
      const o = simulate(P, p, seed, w);
      for (const ind of INDICATORS) {
        const a = LIVE[p.id][ind.k], m = MEAN[ind.k];
        a[0][i] = o.s[ind.k][HS[0]]; a[1][i] = o.s[ind.k][HS[1]];
        m[0][i] += a[0][i] / ALLP.length; m[1][i] += a[1][i] / ALLP.length;
      }
    }
    let m = 0; for (let t = 0; t < T; t++) m += w.shock[t] - w.scar[t];
    CONJ[i] = m / T;
    fresh.push(i); done++;
  }
  drawHomeCells(fresh);
  $('progress').textContent = done < N ? `Calcul en cours : ${fmt(done, 0)} mondes sur ${fmt(N, 0)}.` : `${fmt(N, 0)} mondes simulés dans votre navigateur, ${fmt(N * ALLP.length, 0)} trajectoires.`;
  if (done < N) { if (current === 'eventail' && done % 8 === 0) drawMosaic(); setTimeout(step, 0); }
  else { scaleCache.clear(); if (current === 'eventail') renderFan(); if (current === 'bareme') renderScore(); }
}

// ---------------------------------------------------------------- accueil
function buildHome() {
  const cv = $('map'); cv.width = F.cols; cv.height = F.rows;
  cellAt = new Int32Array(F.cols * F.rows).fill(-1);
  F.rows_bits.forEach((row, r) => { for (let c = 0; c < F.cols; c++) if (row[c] === '1') { cellAt[r * F.cols + c] = cells.length; cells.push([c, r]); } });
  drawHomeMap();
  const at = (ev) => { const r = cv.getBoundingClientRect(); const c = Math.floor((ev.clientX - r.left) / r.width * F.cols), y = Math.floor((ev.clientY - r.top) / r.height * F.rows); return c < 0 || y < 0 || c >= F.cols || y >= F.rows ? -1 : cellAt[y * F.cols + c]; };
  cv.addEventListener('pointermove', (ev) => {
    const i = at(ev);
    if (i < 0) return hideTip();
    showTip(`<b>Monde n° ${fmt(i + 1, 0)}</b><br>${Number.isNaN(CONJ[i]) ? 'calcul en cours' : 'conjoncture mondiale ' + conjLabel(CONJ[i])}<br>cliquer pour l'ouvrir`, ev.clientX, ev.clientY);
  });
  cv.addEventListener('pointerleave', hideTip);
  cv.addEventListener('click', (ev) => { const i = at(ev); if (i >= 0) { openWorld(i, !reduced); go('monde'); } });
  $('go-random').addEventListener('click', () => { openWorld(Math.floor(Math.random() * N), !reduced); go('monde'); });
  const box = $('cands');
  for (const c of ORDER) {
    const em = h('canvas', { class: 'px' });
    emblem(em, c.initials, c.color);
    box.append(h('article', { class: 'cand', 'data-id': c.id, style: `--c:${c.color}` },
      h('div', { class: 'top' }, em, h('div', {}, h('h3', {}, c.name), h('span', { class: 'lab' }, c.party))),
      h('button', { class: 'btn', onclick: () => { setCand(c.id); openWorld(S.world ?? Math.floor(Math.random() * N), !reduced); go('monde'); } }, 'Suivre ses deux mandats')));
  }
  box.after(h('p', { class: 'muted', style: 'font-size:13px;margin-top:10px' },
    `Les cinq candidats les plus hauts dans les sondages de premier tour (${ELECTION.polls}). Les intentions de vote ne figurent que dans l'onglet Programmes. `, h('span', { class: 'order-note' })));
}
const firstSentence = (s) => { const m = s.match(/^.*?[.!?](\s|$)/); return m ? m[0].trim() : s; };
const conjLabel = (x) => (x > 0.35 ? 'porteuse' : x > -0.35 ? 'moyenne' : x > -1 ? 'difficile' : 'très difficile');
const conjColor = (x) => ramp(SEQ.slice(1), (x + 1.6) / 2.6);
function drawHomeMap() { const ctx = $('map').getContext('2d'); ctx.clearRect(0, 0, F.cols, F.rows); drawHomeCells(cells.map((_, i) => i)); }
function drawHomeCells(list) {
  const ctx = $('map').getContext('2d');
  for (const i of list) { const [c, r] = cells[i]; ctx.fillStyle = i === S.world ? INK : Number.isNaN(CONJ[i]) ? EMPTY : conjColor(CONJ[i]); ctx.fillRect(c, r, 1, 1); }
}

// ---------------------------------------------------------------- un monde
function buildWorldView() {
  scene = createScene($('scene'));
  const tl = $('timeline');
  for (let t = 0; t < T; t++) tl.append(h('button', { 'aria-label': `Année ${Y0 + t}`, class: t >= 5 ? 't2' : '', onclick: () => { pause(); setYear(t); } }, String(Y0 + t).slice(2)));
  $('play').addEventListener('click', () => (playing ? pause() : play()));
  $('speed').addEventListener('click', () => { S.speed = S.speed === 1 ? 2 : S.speed === 2 ? 4 : 1; $('speed').textContent = S.speed + '×'; if (playing) { pause(); play(); } });
  $('speed').textContent = S.speed + '×';
  $('restart').addEventListener('click', () => { pause(); setYear(0); if (!reduced) play(); });
  $('newworld').addEventListener('click', () => openWorld(Math.floor(Math.random() * N), !reduced));
  chips($('chips-monde'), () => S.cand, (id) => { setCand(id); renderWorld(); });
  const dl = $('scene-legend');
  for (const [a, b] of SCENE_LEGEND) dl.append(h('dt', {}, a), h('dd', { style: 'text-align:left;font-family:var(--body)' }, b));
  $('bilan-panel').hidden = false;
}
function chips(box, get, set) {
  box.innerHTML = '';
  for (const c of ORDER) {
    box.append(h('button', { class: 'chip', style: `--c:${c.color}`, 'data-id': c.id, 'aria-pressed': String(get() === c.id), onclick: () => { set(c.id); box.sync(); } }, h('i', {}), c.short));
  }
  box.sync = () => box.querySelectorAll('.chip').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === get())));
}
let autoTimer = 0;
function setCand(id) { S.cand = id; setCandColor(id); $('chips-monde').sync?.(); $('chips-eventail').sync?.(); $('chips-prog').sync?.(); $('chips-resume').sync?.(); }
function openWorld(i, autoplay, t = 0) {
  pause();
  const prev = S.world;
  S.world = i; S.t = Math.max(0, Math.min(T - 1, t)); lastYearShown = -1;
  const seed = 'w' + i;
  W = genWorld(P, seed);
  RUNS = {};
  for (const p of ALLP) RUNS[p.id] = simulate(P, p, seed, W);
  setCandColor(S.cand);
  if (cells.length) drawHomeCells(prev === null ? [i] : [prev, i]);
  if (current === 'monde') renderWorld();
  if (autoplay) autoTimer = setTimeout(play, 900);
}
function play() {
  if (playing) return;
  if (S.t >= T - 1) setYear(0);
  playing = true; $('play').textContent = 'Pause'; $('play').setAttribute('aria-pressed', 'true');
  timer = setInterval(() => { if (S.t >= T - 1) return pause(); setYear(S.t + 1); }, 2200 / S.speed);
}
function pause() { playing = false; clearInterval(timer); clearTimeout(autoTimer); const b = $('play'); if (b) { b.textContent = 'Lecture'; b.setAttribute('aria-pressed', 'false'); } }
function setYear(t) { S.t = Math.max(0, Math.min(T - 1, t)); renderWorld(); }
function onKey(ev) {
  if (current !== 'monde' || /INPUT|SELECT|TEXTAREA|BUTTON/.test(ev.target.tagName)) return;
  if (ev.key === ' ') { ev.preventDefault(); playing ? pause() : play(); }
  if (ev.key === 'ArrowRight') { pause(); setYear(S.t + 1); }
  if (ev.key === 'ArrowLeft') { pause(); setYear(S.t - 1); }
}
const stateAt = (m, year) => (m.state === 'abandon' ? 'abandon' : m.at === null || m.at > year ? 'attente' : m.state);
function rankOf(v, q) {
  const R = [5, 25, 50, 75, 95];
  if (v <= q[0]) return 3; if (v >= q[4]) return 97;
  for (let i = 0; i < 4; i++) if (v <= q[i + 1]) return R[i] + (R[i + 1] - R[i]) * (q[i + 1] === q[i] ? 0.5 : (v - q[i]) / (q[i + 1] - q[i]));
  return 97;
}
// moyenne des cinq candidats dans le monde ouvert : le repère des comparaisons, qui ne privilégie aucun programme
const worldMean = (k, t) => ORDER.reduce((a, c) => a + RUNS[c.id].s[k][t], 0) / ORDER.length;
function renderWorld() {
  if (!RUNS) return;
  const c = CAND[S.cand], prog = c.prog, run = RUNS[S.cand], t = S.t, y = Y0 + t, s = run.s;
  pixelLabel($('year'), String(y), INK);
  [...$('timeline').children].forEach((b, i) => { b.classList.toggle('past', i < t); b.classList.toggle('now', i === t); });
  // fiche du tirage
  const fiche = $('fiche'); fiche.innerHTML = '';
  fiche.append(h('span', { class: 'lab' }, `Monde n° ${fmt(S.world + 1, 0)} · ${y < 2032 ? 'premier' : 'second'} mandat`), h('h3', { style: 'margin:6px 0 2px' }, c.name), h('span', { class: 'lab' }, c.party),
    h('dl', { class: 'kv', style: 'margin-top:12px' },
      h('dt', {}, 'Majorité à l\'Assemblée'), h('dd', {}, MAJ[s.maj[t]]),
      h('dt', {}, 'Popularité du président'), h('dd', {}, fmt(s.appr[t], 0) + ' %'),
      h('dt', {}, 'Programme en vigueur'), h('dd', {}, fmt(s.impl[t], 0) + ' %'),
      h('dt', {}, 'Énergie en 2027 et 2028'), h('dd', {}, ENERGY[W.energyScen]),
      h('dt', {}, 'Washington'), h('dd', {}, US[W.us[t]]),
      h('dt', {}, 'Ukraine'), h('dd', {}, UKR[W.ukr[t]]),
      h('dt', {}, 'Taux allemand à dix ans'), h('dd', {}, fmt(W.bund[t], 1) + ' %')),
    h('p', { class: 'muted', style: 'font-size:13px;margin-top:10px' }, SCHOOL_LABEL[W.school]),
    h('p', { class: 'muted', style: 'font-size:13px;margin-top:6px' }, 'Les cinq candidats affrontent ici les mêmes crises, les mêmes taux et la même chance aux élections.'));
  // jauges
  const g = $('gauges'); g.innerHTML = '';
  for (const k of GAUGES) {
    const ind = IND[k], [lo, hi] = SCALE[k], v = s[k][t], mv = worldMean(k, t);
    const pos = (x) => Math.max(0, Math.min(100, 100 * (x - lo) / (hi - lo || 1)));
    g.append(h('div', { class: 'gauge', title: ind.desc },
      h('span', { class: 'name' }, ind.label), h('span', { class: 'val' }, fmt(v, ind.d)),
      h('div', { class: 'track' }, h('div', { class: 'fill', style: `width:${pos(v)}%` }), h('div', { class: 'mark ref', style: `left:${pos(mv)}%` }), ind.v0 !== null && h('div', { class: 'mark', style: `left:${pos(ind.v0)}%` })),
      h('span', { class: 'sub' }, `${ind.unit} · ${signed(v - mv, ind.d)} par rapport à la moyenne des cinq dans ce monde`)));
  }
  // scène
  const lev = { renewables: 0, nuclear: 0 };
  run.measures.forEach((m, i) => { if (m.state === 'applique' && m.since <= y) for (const k of Object.keys(lev)) lev[k] += (prog.measures[i].lev?.[k] || 0) * m.x; });
  scene.set(sceneState(run, t, c.color, W, lev, P.ref));
  // chiffres vedettes
  $('focus-lab').textContent = `En ${y}`;
  const f = $('focus'); f.innerHTML = '';
  for (const k of FOCUS) {
    const ind = IND[k], cv = h('canvas', { class: 'px' });
    pixelLabel(cv, fmt(s[k][t], k === 'debt' ? 0 : ind.d) + (ind.unit === '%' ? ' %' : ''), INK);
    f.append(h('div', { class: 'cell' }, h('span', { class: 'lab' }, ind.label), cv, h('small', {}, ind.unit === '%' ? (ind.v0 === null ? '' : `2026 : ${fmt(ind.v0, ind.d)} %`) : `${ind.unit} · 2026 : ${fmt(ind.v0, ind.d)}`)));
  }
  // programme, une case par mesure
  const mm = $('mmap'); mm.innerHTML = '';
  run.measures.forEach((m, i) => {
    const pm = prog.measures[i], st = stateAt(m, y), partial = st === 'applique' && m.x < 0.7;
    const txt = `${pm.title}. ${pm.desc} En ${y} : ${STATE_LABEL[st]}${st === 'applique' ? ` depuis ${m.since}${partial ? ', dans une version réduite' : ''}` : st !== 'attente' && st !== 'abandon' && m.at ? ` en ${m.at}` : ''}${m.note && st !== 'attente' && st !== 'applique' ? ` (${m.note})` : ''}.`;
    const b = h('button', { class: `${st}${partial ? ' partiel' : ''}`, 'aria-label': txt });
    const info = () => { $('mmap-info').textContent = txt; };
    b.addEventListener('pointerenter', info); b.addEventListener('focus', info); b.addEventListener('click', info);
    mm.append(b);
  });
  // place de ce monde parmi les simulations
  const pl = $('place'); pl.innerHTML = '';
  for (const k of PLACE) {
    const ind = IND[k], q = AGG.progs[S.cand]?.q[k][t]; if (!q) continue;
    const r = rankOf(s[k][t], q);
    pl.append(h('div', { class: 'line', title: `${ind.label} : ${fmt(s[k][t], ind.d)} ${ind.unit}. Médiane des simulations : ${fmt(q[2], ind.d)}.` },
      h('span', {}, ind.label), h('div', { class: 'strip' }, h('b', { style: `left:${r}%` })), h('span', { class: 'num', style: 'text-align:right' }, `${fmt(r, 0)}e`)));
  }
  // journal, du plus récent au plus ancien
  const titles = Object.fromEntries(prog.measures.map((m) => [m.id, m.title]));
  const jr = $('journal'); jr.innerHTML = '';
  for (let yy = y; yy >= Y0; yy--) {
    const evs = [...W.events.filter((e) => e.y === yy), ...run.events.filter((e) => e.y === yy)];
    jr.append(h('li', { class: 'year' }, `${yy}${yy === 2027 ? ' · début du premier mandat' : yy === 2032 ? ' · début du second mandat' : ''}`));
    if (!evs.length) jr.append(h('li', {}, h('span', {}), h('span', { class: 'muted' }, 'Année sans fait marquant dans la simulation.')));
    for (const e of evs) {
      const tx = eventText(e, { name: c.name, titles });
      jr.append(h('li', { class: yy === y && lastYearShown !== -1 && lastYearShown < t ? 'new' : '' }, iconCanvas(tx.cat, tx.cat === 'monde' || tx.cat === 'climat' ? SOFT : INK), h('span', {}, tx.t)));
    }
  }
  if (lastYearShown !== t) jr.scrollTop = 0;
  lastYearShown = t;
  // ce monde pour chaque président : une colonne par candidat dans l'ordre du tirage, aucune valeur mise en avant
  $('bilan-lab').textContent = `Le monde n° ${fmt(S.world + 1, 0)} en ${y}, pour chaque président`;
  const tb = $('bilan'); tb.innerHTML = '';
  tb.append(h('thead', {}, h('tr', {}, h('th', {}, 'Indicateur'), h('th', {}, '2026'), ORDER.map((x) => h('th', { class: x.id === S.cand ? 'sel' : '', title: x.name, 'data-id': x.id }, x.short)), h('th', {}, 'Moyenne des cinq'))));
  const body = h('tbody', {});
  for (const grp of GROUPS) {
    body.append(h('tr', {}, h('td', { colspan: ORDER.length + 3, class: 'lab', style: 'padding-top:14px' }, grp.label)));
    for (const ind of INDICATORS.filter((i) => i.g === grp.id)) {
      body.append(h('tr', { title: ind.desc }, h('td', {}, ind.label, h('span', { class: 'muted' }, ` · ${ind.modele ? (ind.unit === 'indice' ? 'indice du modèle' : ind.unit + ', calcul du modèle') : ind.unit}`)),
        h('td', {}, ind.v0 === null ? '' : fmt(ind.v0, ind.d)), ORDER.map((x) => h('td', { class: x.id === S.cand ? 'sel' : '' }, fmt(RUNS[x.id].s[ind.k][t], ind.d))), h('td', { class: 'same' }, fmt(worldMean(ind.k, t), ind.d))));
    }
  }
  tb.append(body);
}

// ---------------------------------------------------------------- l'éventail
const scaleCache = new Map();
// ---------------------------------------------------------------- l'essentiel : des phrases sur la moyenne de tous les mondes
function buildResumeView() {
  chips($('chips-resume'), () => S.cand, (id) => { setCand(id); renderResume(); });
  bindToggles('v-resume', renderResume);
}
function renderResume() {
  syncToggles('v-resume');
  const c = CAND[S.cand], A = AGG.progs[S.cand], hi = S.h === 5 ? 0 : 1, year = Y0 + S.h, box = $('resume'); box.innerHTML = '';
  setCandColor(S.cand);
  const li = (t) => h('li', {}, t);
  box.append(h('div', { class: 'panel bref', style: 'border-top:4px solid var(--cand)' },
    h('h3', {}, `${c.name}, ${year}`), h('span', { class: 'lab' }, hi ? 'Fin du second mandat' : 'Fin du premier mandat'),
    h('ul', { class: 'faits' },
      li(`Majorité absolue à l'Assemblée dans ${pct(A.maj.abs)} des mondes, majorité relative dans ${pct(A.maj.rel)}, cohabitation dans ${pct(A.maj.cohab)}.`),
      li(`En ${year}, ${fmt(A.moy.impl[hi].m, 0)} % du programme est en vigueur, en moyenne.`),
      li(`Une tension ou une crise sur la dette survient dans ${pct(A.crisis)} des mondes avant 2038.`),
      li(`Réélection en 2032 : ${pct(A.reelect)} de chances selon le modèle.${hi ? ' Le second mandat est joué dans tous les mondes.' : ''}`))));
  // matrice : les cinq côte à côte ; la case colorée est le meilleur résultat, pour les seuls indicateurs au sens consensuel
  const ids = S.order.split(',').filter((id) => CAND[id]), tb = $('matrice'); tb.innerHTML = '';
  tb.append(h('thead', {}, h('tr', {}, h('th', {}, `En ${year}`), ids.map((id) => h('th', { 'data-id': id, style: `--c:${CAND[id].color}` }, h('i', {}), CAND[id].short)))));
  const body = h('tbody', {});
  for (const sec of SECTIONS) {
    body.append(h('tr', { class: 'grp' }, h('th', { colspan: ids.length + 1 }, sec.titre)));
    for (const it of sec.items) {
      const ind = IND[it.k], ms = ids.map((id) => AGG.progs[id].moy[it.k][hi].m), dir = it.mieux || ind.sens, sg = dir === 'haut' ? 1 : dir === 'bas' ? -1 : 0;
      const top = sg ? it.val(sg > 0 ? Math.max(...ms) : Math.min(...ms)) : null;
      // sur téléphone, l'unité passe dans le libellé de la ligne pour que cinq chiffres tiennent côte à côte
      const unit = (it.val(ms[0]).match(/ (% du PIB|points|ans|Mt|TWh)$/) || [])[1];
      const cell = (t) => (unit ? [t.slice(0, -unit.length - 1), h('span', { class: 'u' }, ` ${unit}`)] : t);
      body.append(h('tr', { 'data-k': it.k }, h('th', {}, ind.label, unit ? h('span', { class: 'um' }, `, ${unit === 'ans' ? 'en années' : unit === 'Mt' ? 'en millions de tonnes' : unit === 'points' ? 'en points' : 'en ' + unit}`) : null, sg ? null : h('small', {}, 'selon vos convictions')),
        ids.map((id, i) => { const on = sg && it.val(ms[i]) === top; return h('td', on ? { class: 'best', style: `--c:${CAND[id].color}`, title: 'meilleur résultat de la ligne' } : {}, cell(it.val(ms[i]))); })));
    }
  }
  tb.append(body);
  for (const sec of SECTIONS) {
    const card = h('div', { class: 'panel bref' }, h('h3', {}, sec.titre));
    for (const it of sec.items) {
      const ind = IND[it.k], mo = A.moy[it.k][hi], q = A.q[it.k][S.h];
      const m = mo.m, d = mo.d, dse = mo.dse;
      card.append(h('div', { class: 'fait', 'data-k': it.k },
        h('p', { class: 'dire' }, it.dire(m, ind.v0)),
        h('p', { class: 'sous' }, h('span', { class: 'tag' }, place(it, m, d, dse)),
          `Moyenne des cinq : ${it.val(m - d)}. Neuf mondes sur dix : de ${it.val(q[0])} à ${it.val(q[4])}.`)));
    }
    box.append(card);
  }
}
function buildFanView() {
  chips($('chips-eventail'), () => S.cand, (id) => { setCand(id); renderFan(); });
  const sel = $('sel-ind');
  for (const grp of GROUPS) {
    const og = h('optgroup', { label: grp.label });
    for (const ind of INDICATORS.filter((i) => i.g === grp.id && i.k !== 'impl')) og.append(h('option', { value: ind.k }, ind.label));
    sel.append(og);
  }
  sel.value = S.ind;
  sel.addEventListener('change', () => { S.ind = sel.value; renderFan(); });
  bindToggles('v-eventail', renderFan);
  const cv = $('mosaic'); cv.width = F.cols; cv.height = F.rows;
  const at = (ev) => { const r = cv.getBoundingClientRect(); const c = Math.floor((ev.clientX - r.left) / r.width * F.cols), y = Math.floor((ev.clientY - r.top) / r.height * F.rows); const cell = c < 0 || y < 0 || c >= F.cols || y >= F.rows ? -1 : cellAt[y * F.cols + c]; return cell < 0 || !mosaicMap ? -1 : mosaicMap[cell]; };
  cv.addEventListener('pointermove', (ev) => {
    const i = at(ev);
    if (i < 0 || Number.isNaN(CONJ[i])) return hideTip();
    const ind = IND[S.ind], hi = S.h === 5 ? 0 : 1, v = LIVE[S.cand][S.ind][hi][i], mv = MEAN[S.ind][hi][i];
    showTip(`<b>Monde n° ${fmt(i + 1, 0)}</b> · ${Y0 + S.h}<br>${ind.label} : <b>${fmt(v, ind.d)}</b> ${ind.unit}<br>moyenne des cinq dans ce monde : ${fmt(mv, ind.d)} (${signed(v - mv, ind.d)})<br>cliquer pour ouvrir ce monde`, ev.clientX, ev.clientY);
  });
  cv.addEventListener('pointerleave', hideTip);
  cv.addEventListener('click', (ev) => { const i = at(ev); if (i >= 0) { openWorld(i, false, S.h); go('monde'); } });
}
// boutons à bascule d'une vue : horizon, couleur, ordre
function bindToggles(view, render) {
  const bind = (attr, get, set) => document.querySelectorAll(`#${view} [data-${attr}]`).forEach((b) => {
    b.addEventListener('click', () => { set(b.dataset[attr]); render(); });
    b.sync = () => b.setAttribute('aria-pressed', String(String(get()) === b.dataset[attr]));
  });
  bind('h', () => S.h, (v) => { S.h = +v; });
  bind('mode', () => S.mode, (v) => { S.mode = v; });
  bind('sort', () => (S.sorted ? 1 : 0), (v) => { S.sorted = v === '1'; });
}
const syncToggles = (view) => document.querySelectorAll(`#${view} [data-h], #${view} [data-mode], #${view} [data-sort]`).forEach((b) => b.sync?.());
function quantile(arr, q) { const s = Float32Array.from(arr).sort(); return s[Math.min(s.length - 1, Math.max(0, Math.floor(q * s.length)))]; }
function mosaicScale(k, hi, mode) {
  const key = `${k}|${hi}|${mode}|${done >= N}`;
  if (scaleCache.has(key)) return scaleCache.get(key);
  const ok = []; for (let i = 0; i < N; i++) if (!Number.isNaN(CONJ[i])) ok.push(i);
  const all = [];
  for (const p of ALLP) { const a = LIVE[p.id][k][hi], r = MEAN[k][hi]; for (const i of ok) all.push(mode === 'diff' ? Math.abs(a[i] - r[i]) : a[i]); }
  let sc;
  if (!all.length) sc = [0, 1];
  else if (mode === 'diff') { const m = quantile(all, 0.97) || 1; sc = [-m, m]; }
  else { sc = [quantile(all, 0.02), quantile(all, 0.98)]; if (sc[0] === sc[1]) sc[1] = sc[0] + 1; }
  if (done >= N) scaleCache.set(key, sc);
  return sc;
}
function drawMosaic() {
  const cv = $('mosaic'), ctx = cv.getContext('2d'), k = S.ind, hi = S.h === 5 ? 0 : 1, ind = IND[k];
  const a = LIVE[S.cand][k][hi], r = MEAN[k][hi], [lo, top] = mosaicScale(k, hi, S.mode);
  const val = (i) => (S.mode === 'diff' ? a[i] - r[i] : a[i]);
  const idx = Array.from({ length: N }, (_, i) => i);
  if (S.sorted) idx.sort((x, y) => (Number.isNaN(CONJ[x]) ? 1 : Number.isNaN(CONJ[y]) ? -1 : val(x) - val(y)));
  mosaicMap = idx;
  ctx.clearRect(0, 0, F.cols, F.rows);
  const stops = S.mode === 'diff' ? DIV : SEQ.slice(1);
  cells.forEach(([c, row], cell) => {
    const i = idx[cell];
    ctx.fillStyle = Number.isNaN(CONJ[i]) ? EMPTY : ramp(stops, (val(i) - lo) / (top - lo));
    ctx.fillRect(c, row, 1, 1);
  });
  if (S.world !== null && !Number.isNaN(CONJ[S.world])) { const cell = idx.indexOf(S.world); ctx.fillStyle = INK; ctx.fillRect(cells[cell][0], cells[cell][1], 1, 1); }
  const sc = $('scale').getContext('2d');
  for (let x = 0; x < 64; x++) { sc.fillStyle = ramp(stops, x / 63); sc.fillRect(x, 0, 1, 1); }
  $('scale-lo').textContent = S.mode === 'diff' ? signed(lo, ind.d) : fmt(lo, ind.d);
  $('scale-hi').textContent = (S.mode === 'diff' ? signed(top, ind.d) : fmt(top, ind.d)) + ' ' + ind.unit;
}
function renderFan() {
  const c = CAND[S.cand], ind = IND[S.ind], hIdx = S.h === 5 ? 0 : 1, year = Y0 + S.h, A = AGG.progs[S.cand];
  syncToggles('v-eventail');
  $('sel-ind').value = S.ind;
  drawMosaic();
  const d = A?.dev?.[S.ind]?.[hIdx];
  $('mosaic-cap').textContent = (done < N ? `Calcul en cours : ${fmt(done, 0)} mondes sur ${fmt(N, 0)}. ` : `${fmt(N, 0)} mondes, un par pixel${S.world !== null ? ', le monde que vous avez ouvert en ivoire' : ''}. `)
    + (S.mode === 'diff' ? 'Bleu : moins que la moyenne des cinq candidats dans le même monde. Orange : plus. ' : 'Du plus sombre (valeur basse) au plus clair (valeur haute). ')
    + (d ? `Sur ${fmt(AGG.n, 0)} mondes, écart de ${c.short} à la moyenne des cinq en ${year} : ${signed(d[2], ind.d)} en médiane, de ${signed(d[0], ind.d)} à ${signed(d[4], ind.d)} dans neuf mondes sur dix (${ind.unit}).` : '');
  $('fan-lab').textContent = `${ind.label} (${ind.unit}), ${c.name}, ${fmt(AGG.n, 0)} mondes`;
  if (A) {
    fanChart($('fan'), { q: A.q[S.ind], v0: ind.v0, color: c.color, ind, name: c.short, path: RUNS ? RUNS[S.cand].s[S.ind] : null });
    const tb = $('fan-table'); tb.innerHTML = '';
    tb.append(h('thead', {}, h('tr', {}, ['Année', '5e centile', '25e', 'Médiane', '75e', '95e'].map((x) => h('th', {}, x)))));
    const body = h('tbody', {});
    A.q[S.ind].forEach((row, t) => body.append(h('tr', {}, h('td', {}, Y0 + t), row.map((x) => h('td', {}, fmt(x, ind.d))))));
    tb.append(body);
  }
  $('strips-lab').textContent = `${ind.label} en ${year}, pour chaque candidat`;
  const rows = ORDER.map((x) => ({ id: x.id, name: x.short, short: x.short, color: x.color, q: AGG.progs[x.id].q[S.ind][S.h] }));
  rangeStrips($('strips'), { rows, v0: ind.v0, ind, year });
  $('strips-cap').textContent = `${ind.desc} ${ind.modele ? 'Cet indicateur est un indice construit par le modèle. ' : ''}Lignes dans l'ordre du tirage.`;
  // comparaison deux à deux dans le même monde
  const pr = AGG.pairs?.[S.ind]?.[hIdx], pt = $('pairs'); pt.innerHTML = '';
  $('pairs-lab').textContent = `${ind.label} en ${year} : part des mondes où la ligne dépasse la colonne`;
  if (pr) {
    const ix = (id) => AGG.ids.indexOf(id);
    pt.append(h('thead', {}, h('tr', {}, h('th', {}, ''), ORDER.map((x) => h('th', { title: x.name, 'data-id': x.id }, x.short)))));
    const body = h('tbody', {});
    for (const a of ORDER) body.append(h('tr', { 'data-id': a.id }, h('td', {}, a.short), ORDER.map((b) => (a.id === b.id ? h('td', { class: 'same' }, '') : h('td', { title: `Écart médian ${a.short} moins ${b.short} : ${signed(pr.gap[ix(a.id)][ix(b.id)], ind.d)} ${ind.unit}` }, pct(pr.up[ix(a.id)][ix(b.id)]))))));
    pt.append(body);
  }
}

// ---------------------------------------------------------------- barèmes et classements
const dirLabel = (k, s) => sensLabel(k, s);
// libellé d'un sens dans une phrase : les critères de position gardent le libellé écrit dans les termes de ceux qui le défendent
const dirShort = (k, s) => (IND[k].pos && IND[k].pos[s > 0 ? 'haut' : 'bas']) || `${IND[k].label} en ${s > 0 ? 'hausse' : 'baisse'}`;
const weightsText = (w) => {
  const e = Object.entries(w).sort((a, b) => Math.abs(b[1]) - Math.abs(a[1]));
  if (e.length === 1) return `${dirShort(e[0][0], e[0][1])}, seul critère`;
  return e.map(([k, v]) => `${dirShort(k, v)} (${Number.isInteger(v) ? 'poids ' + Math.abs(v) : pct(Math.abs(v))})`).join(', ');
};
// Libellés des priorités : [sens « baisse », sens « hausse »]. Un sens absent n'est visé par aucun programme ou
// contredit le sens que tous admettent ; il reste accessible par le réglage fin.
const PRIO = {
  gdpcap: [null, 'Plus de richesse par habitant'], u: ['Moins de chômage', null], pp: [null, 'Plus de pouvoir d\'achat'],
  def: ['Moins de déficit', null], debt: ['Moins de dette', null],
  spend: ['Moins de dépense publique', 'Plus de dépense publique'], tax: ['Moins d\'impôts et de cotisations', 'Plus d\'impôts et de cotisations'],
  pov: ['Moins de pauvreté', null], gini: ['Moins d\'inégalités de revenus', null], retage: ['Retraite plus tôt', 'Retraite plus tard'],
  health: [null, 'Meilleur accès aux soins'], edu: [null, 'Meilleur niveau scolaire'], housing: [null, 'Plus de logements construits'],
  crime: ['Moins de violences entre personnes', null], polv: ['Moins de tués et de blessés lors d\'interventions de police', null], immig: ['Moins d\'immigration', 'Plus d\'immigration'],
  ghg: ['Moins d\'émissions de CO2', null], elec: ['Électricité moins chère', null], lowc: [null, 'Plus d\'électricité bas-carbone'],
  land: ['Sols préservés', 'Plus de terrains à bâtir'], ldi: ['Dernier mot au suffrage', 'Contre-pouvoirs renforcés'],
  euRel: ['Rapport de force avec l\'Union européenne', 'Entente avec les partenaires européens'], defense: [null, 'Plus d\'effort de défense'],
  oda: ['Moins d\'aide au développement', 'Plus d\'aide au développement'], ukr: ['Moins de soutien à l\'Ukraine', 'Plus de soutien à l\'Ukraine'],
};
const EXEMPLES = [
  { label: 'Vie quotidienne', weights: { pp: 1, u: -1, health: 1, housing: 1, crime: -1, elec: -1 } },
  { label: 'Générations futures', weights: { debt: -1, ghg: -1, edu: 1, lowc: 1 } },
];
function buildScoreView() {
  const box = $('weights');
  for (const k of CRITERIA) {
    const ind = IND[k], seg = h('div', { class: 'seg', role: 'group', 'aria-label': ind.label });
    for (const v of [-2, -1, 0, 1, 2]) seg.append(h('button', { 'data-k': k, 'data-v': v, title: ['Je veux une forte baisse', 'Je veux une baisse', 'Sans avis', 'Je veux une hausse', 'Je veux une forte hausse'][v + 2], onclick: () => { if (v) S.weights[k] = v; else delete S.weights[k]; renderScore(); } }, v > 0 ? '+' + v : v < 0 ? '−' + -v : '0'));
    box.append(h('div', { class: 'weight', title: ind.desc }, h('span', { style: 'font-size:13px' }, ind.label, h('span', { class: 'muted' }, ` · ${ind.unit}`)), seg));
  }
  // priorités en langage courant : une pastille par sens admis
  const pr = $('prios');
  for (const grp of GROUPS) {
    const ks = CRITERIA.filter((k) => IND[k].g === grp.id);
    if (!ks.length) continue;
    const line = h('div', { class: 'pchips' });
    for (const k of ks) {
      // une pastille par sens ; une fois choisie, elle montre ses deux niveaux d'importance
      const mk = (sg) => {
        const lab = PRIO[k][sg < 0 ? 0 : 1];
        const set = (w) => { if (w) S.weights[k] = w * sg; else delete S.weights[k]; renderScore(); };
        return h('span', { class: 'pwrap', 'data-k': k, 'data-s': sg },
          h('button', { class: 'prio', 'aria-pressed': 'false', title: IND[k].desc, onclick: (e) => set(e.currentTarget.getAttribute('aria-pressed') === 'true' ? 0 : 1) }, lab),
          h('span', { class: 'lvl', role: 'group', 'aria-label': `Importance : ${lab}`, hidden: '' },
            h('button', { 'data-l': 1, 'aria-pressed': 'false', onclick: () => set(1) }, 'Important'),
            h('button', { 'data-l': 2, 'aria-pressed': 'false', onclick: () => set(2) }, 'Essentiel')));
      };
      const both = [-1, 1].filter((sg) => PRIO[k][sg < 0 ? 0 : 1]).map(mk);
      line.append(both.length > 1 ? h('span', { class: 'pair' }, both) : both[0]);
    }
    pr.append(h('div', { class: 'pgroup' }, h('span', { class: 'lab' }, grp.label), line));
  }
  // exemples : les quatre thèmes fixés par règle, puis deux exemples transversaux ajoutés après coup
  const pre = $('presets');
  for (const th of themes()) pre.append(h('button', { class: 'btn', onclick: () => { S.weights = { ...th.weights }; renderScore(); } }, th.label));
  for (const ex of EXEMPLES) pre.append(h('button', { class: 'btn', onclick: () => { S.weights = { ...ex.weights }; renderScore(); } }, ex.label));
  pre.append(h('button', { class: 'btn', onclick: () => { S.weights = {}; renderScore(); } }, 'Tout effacer'));
  // un classement calculé par la page ne s'affiche que si le lecteur l'ouvre ; la page retient qu'il l'a fait
  document.querySelectorAll('#v-bareme details.fold').forEach((d) => d.addEventListener('toggle', () => { if (d.open) S.foldsTouched = true; }));
  bindToggles('v-bareme', renderScore);
  $('result-bar').addEventListener('click', () => $('result').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }));
}
function renderScore() {
  syncToggles('v-bareme');
  const hi = S.h === 5 ? 0 : 1, year = Y0 + S.h;
  document.querySelectorAll('#weights .seg button').forEach((b) => b.setAttribute('aria-pressed', String((S.weights[b.dataset.k] || 0) === +b.dataset.v)));
  document.querySelectorAll('#prios .pwrap').forEach((b) => {
    const w = S.weights[b.dataset.k] || 0, on = Math.sign(w) === +b.dataset.s, lv = Math.min(2, Math.abs(w));
    b.classList.toggle('on', on); b.querySelector('.prio').setAttribute('aria-pressed', String(on)); b.querySelector('.lvl').hidden = !on;
    b.querySelectorAll('.lvl button').forEach((x) => x.setAttribute('aria-pressed', String(on && +x.dataset.l === lv)));
  });
  const ks = CRITERIA.filter((k) => S.weights[k]), pod = $('podium'), head = $('podium-head'); pod.innerHTML = '';
  $('podium-lab').textContent = ks.length ? `Vos priorités, appliquées à ${year}` : '';
  if (!ks.length) { head.textContent = 'Choisissez au moins une priorité.'; $('podium-cap').textContent = 'Sans priorité, la page ne classe personne.'; }
  else if (done < N) { head.textContent = ''; $('podium-cap').textContent = `Calcul des mondes en cours : ${fmt(done, 0)} sur ${fmt(N, 0)}.`; }
  else {
    const ids = ORDER.map((c) => c.id), X = {}, w = {};
    for (const id of ids) { X[id] = {}; for (const k of ks) X[id][k] = LIVE[id][k][hi]; }
    for (const k of ks) w[k] = S.weights[k];
    const res = firstShares(X, ids, w, scales(X, ids, ks)), ld = leader(res);
    // le tri vient des priorités du lecteur : part des mondes où le candidat a la meilleure note, la grandeur que la barre montre
    const rows = ids.map((id) => ({ id, mean: res.means[id], share: res.shares[id] })).sort((a, b) => b.share - a.share || b.mean - a.mean);
    rows.forEach((r, i) => pod.append(h('div', { class: 'line', 'data-id': r.id, style: `--c:${CAND[r.id].color}`, title: `note moyenne : ${signed(r.mean, 2)}` }, h('div', { class: 'who' }, h('b', {}, `${i + 1}. ${CAND[r.id].name}`), h('span', {}, `en tête dans ${pct(r.share)} des mondes`)), h('div', { class: 'barw' }, h('i', { style: `width:${100 * r.share}%` })))));
    const f = res.first;
    head.textContent = ld.clear ? `${CAND[ld.id].name} obtient le plus souvent les meilleurs résultats avec vos priorités.` : `${CAND[ld.id].short} et ${CAND[ld.second].short} sont trop proches pour être départagés.`;
    $('podium-cap').textContent = `Sur ${fmt(N, 0)} mondes, en ${year}. Barre : part des mondes où le candidat obtient la meilleure note avec vos priorités. `
      + (!f.tie && f.id !== ld.id ? `À la note moyenne sur tous les mondes, ${CAND[f.id].short} passe devant. ` : '')
      + (res.ties > 0.005 ? `Égalité dans ${pct(res.ties)} des mondes. ` : '')
      + 'Ce classement vaut pour ces priorités et change avec elles.';
  }
  // sur téléphone, le résultat est sous la liste : un bandeau fixe le rappelle
  const rb = $('result-bar'); rb.hidden = !ks.length || done < N; rb.textContent = `${head.textContent} Voir le détail.`;
  renderRankings();
}
// Classements calculés à part sur AGG.n mondes, par trois règles identiques pour les cinq candidats.
function renderRankings() {
  const C = CLS.horizons[S.h], year = C.year, ids = ORDER.map((c) => c.id);
  const who = (r) => (r.first ? CAND[r.first].short + (r.clear ? '' : ', avance non établie') : 'égalité');
  // 1. un critère à la fois
  $('single-lab').textContent = `Un critère à la fois, en ${year} : part des mondes où chaque candidat est en tête`;
  const t1 = $('single'); t1.innerHTML = '';
  t1.append(h('thead', {}, h('tr', {}, h('th', {}, 'Critère et sens souhaité'), ORDER.map((x) => h('th', { title: x.name, 'data-id': x.id }, x.short)), h('th', {}, 'Meilleure note moyenne'))));
  const b1 = h('tbody', {});
  for (const r of C.single) b1.append(h('tr', { title: IND[r.k].desc }, h('td', {}, dirLabel(r.k, r.s, r.position)), ids.map((id) => h('td', { class: r.first === id && r.clear ? 'first' : '' }, pct(r.shares[id]))), h('td', {}, who(r))));
  t1.append(b1);
  // 2. barèmes thématiques
  $('themes-lab').textContent = `Barèmes thématiques, en ${year} : note moyenne et part des mondes en tête`;
  const t2 = $('themes'); t2.innerHTML = '';
  t2.append(h('thead', {}, h('tr', {}, h('th', {}, 'Barème'), ORDER.map((x) => h('th', { title: x.name, 'data-id': x.id }, x.short)), h('th', {}, 'Meilleure note moyenne'))));
  const b2 = h('tbody', {});
  for (const th of C.themes) {
    const flags = [th.autreNorme !== th.first ? `${CAND[th.autreNorme]?.short || 'égalité'} avec l'autre normalisation` : null, th.siReelu && th.siReelu !== th.first ? `${CAND[th.siReelu].short} si chaque monde pèse la probabilité de réélection` : null].filter(Boolean);
    b2.append(h('tr', { title: weightsText(th.weights) }, h('td', {}, th.label, h('span', { class: 'muted' }, ` · ${Object.keys(th.weights).length} critères`)),
      ids.map((id) => h('td', { class: 'nw' + (th.first === id && th.clear ? ' first' : '') }, `${signed(th.means[id], 2)} · ${pct(th.shares[id])}`)), h('td', {}, who(th) + (flags.length ? ` ; ${flags.join(' ; ')}` : ''))));
  }
  t2.append(b2);
  // 3. pour chaque candidat : où il arrive en tête, et le barème admis qui lui est le plus favorable
  const box = $('best'); box.innerHTML = '';
  const fam = (b, id, nom) => {
    if (!b.exists) return h('p', {}, h('span', { class: 'lab' }, nom), ` Aucun barème de cette famille ne place ce programme en tête à la note moyenne : le plus favorable le laisse à ${fmt(-b.margin, 2)} écart-type de la première place.`);
    const grid = Object.keys(b.grid).length ? b.grid : null;
    return h('div', {}, h('p', {}, h('span', { class: 'lab' }, nom), ` ${weightsText(b.weights)}. Avance moyenne de ${fmt(b.gap, 2)} écart-type sur ${CAND[b.second].short}${b.clear ? '' : ', non établie à ce nombre de mondes'} ; en tête dans ${pct(b.shares[id])} des mondes.`
      + (b.autreNorme && b.autreNorme !== id ? ` Avec l'autre normalisation, ${CAND[b.autreNorme].short} passe devant.` : '')),
    grid && h('p', { class: 'muted', style: 'font-size:13px' }, `Sur la grille de la page (${weightsText(grid)}), ${b.gridFirst ? 'la première place revient à ' + CAND[b.gridFirst].short : 'il y a égalité en tête'}. `,
      h('button', { class: 'btn', style: 'padding:4px 8px', onclick: () => { S.weights = { ...grid }; renderScore(); $('podium-lab').scrollIntoView({ block: 'center' }); } }, 'Charger ce barème')));
  };
  for (const c of ORDER) {
    const singles = C.single.filter((r) => r.first === c.id && r.clear).map((r) => dirLabel(r.k, r.s, r.position));
    const ths = C.themes.filter((th) => th.first === c.id && th.clear).map((th) => th.label);
    box.append(h('article', { class: 'rk', 'data-id': c.id, style: `--c:${c.color}` }, h('h3', {}, c.name),
      h('p', {}, h('span', { class: 'lab' }, 'Critères seuls'), ' ', singles.length ? singles.join(' ; ') + '.' : 'Aucun critère pris seul ne place ce programme en tête avec une avance établie.'),
      h('p', {}, h('span', { class: 'lab' }, 'Barèmes thématiques'), ' ', ths.length ? ths.join(' ; ') + '.' : 'Aucun barème thématique ne place ce programme en tête avec une avance établie.'),
      fam(C.best.consensuels[c.id], c.id, 'Barème le plus favorable, critères consensuels'),
      fam(C.best.tous[c.id], c.id, 'Barème le plus favorable, tous critères')));
  }
  $('rank-cap').textContent = `Calcul sur ${fmt(CLS.n, 0)} mondes. Une avance est dite établie quand elle dépasse trois erreurs types.`;
}

// ---------------------------------------------------------------- programmes
function buildProgView() { chips($('chips-prog'), () => S.cand, (id) => { setCand(id); renderProg(); }); }
function centralNet(m) { let x = 0; for (const [, bn, yld] of m.lines || []) x += bn[1] * (yld ? (yld[0] + yld[1]) / 2 : 1); return x; }
function renderProg() {
  const c = CAND[S.cand], p = c.prog, A = AGG.progs[S.cand], box = $('prog'); box.innerHTML = '';
  setCandColor(S.cand);
  let cost = 0, gain = 0;
  for (const m of p.measures) for (const [, bn, yld] of m.lines || []) { const v = bn[1] * (yld ? (yld[0] + yld[1]) / 2 : 1); if (v > 0) cost += v; else gain -= v; }
  const ann = p.fiscal.announced.map((v, i) => (v === null ? null : `${fmt(v, 1)} % en ${Y0 + i} ; simulé la même année : ${fmt(A.q.def[i][2], 1)} % en médiane, de ${fmt(A.q.def[i][0], 1)} à ${fmt(A.q.def[i][4], 1)} % dans neuf mondes sur dix`)).filter(Boolean);
  const fv = AGG.fiscal, lect = (k) => `${fmt(fv[k][c.id].def, 1)} % et ${fmt(fv[k][c.id].debt, 0)} %`;
  const kv = (...rows) => h('dl', { class: 'kv', style: 'margin-top:10px;max-width:760px' }, rows.flatMap(([a, b]) => [h('dt', {}, a), h('dd', {}, b)]));
  const fold = (label, ...kids) => h('details', { style: 'margin-top:10px' }, h('summary', {}, label), ...kids);
  box.append(h('div', { class: 'panel', style: 'border-top:4px solid var(--cand)' },
    h('h3', {}, c.name), h('span', { class: 'lab' }, c.party),
    h('p', { style: 'margin-top:10px' }, p.summary),
    kv(['Mesures lues par le modèle', p.measures.length],
      ['Dépenses et baisses d\'impôts', `${fmt(cost, 0)} Md€ par an`],
      ['Économies et recettes', `${fmt(gain, 0)} Md€ par an`],
      ['Programme appliqué fin 2031 (majorité absolue, relative, cohabitation)', `${fmt(A.impl.abs, 0)} %, ${fmt(A.impl.rel, 0)} %, ${fmt(A.impl.cohab, 0)} %`]),
    fold('Europe et international', h('p', { class: 'muted', style: 'margin-top:8px' }, p.intl)),
    fold('Finances publiques',
      kv(['Déficit annoncé', ann.length ? ann.join(' · ') : 'aucune trajectoire publiée'],
        ['Déficit et dette en 2037, réaction budgétaire commune', lect('commune')],
        ['Programme chiffré seul, sans réaction', lect('seul')],
        ['Trajectoire annoncée tenue pour acquise', lect('annonce')],
        ['Mondes avec une tension sur la dette avant 2038', pct(A.crisis)]),
      h('p', { class: 'muted', style: 'font-size:13px;margin-top:10px' }, `${p.fiscal.note} Montants en euros de 2026, en supposant que tout est voté, ce que la simulation ne suppose pas. Les trois lectures de 2037 portent sur ${fmt(fv.n, 0)} mondes.`)),
    fold('Majorité, contestation, réélection',
      kv(['Hypothèse d\'entrée : majorité absolue, relative, cohabitation', `${pct(c.politics.maj.abs)}, ${pct(c.politics.maj.rel)}, ${pct(c.politics.maj.cohab)}`],
        ['Contestations par monde sur dix ans, dont mouvements de rue', `${fmt(A.moves, 1)}, dont ${fmt(A.movesRue ?? 0, 1)}`],
        ['Réélection en 2032, probabilité estimée', pct(A.reelect)])),
    fold('Sondages',
      kv(['Intentions de vote au premier tour', range(c.poll1)], [`Second tour, ${c.poll2.vs}`, range(c.poll2.range)]))));
  box.append(h('p', { class: 'muted', style: 'margin:22px 0 0;font-size:14px' }, 'Les mesures, par domaine. Ouvrez un domaine, puis une mesure pour lire son détail.'));
  const byDom = {};
  for (const m of p.measures) (byDom[m.domain] ||= []).push(m);
  for (const [dom, list] of Object.entries(byDom)) {
    const d = h('details', { class: 'fold dom' }, h('summary', {}, `${DOMAIN_LABEL[dom] || dom} · ${list.length} mesure${list.length > 1 ? 's' : ''}`));
    for (const m of list) {
      const st = A?.measures[m.id], net = centralNet(m);
      const obst = st ? Object.keys(OBSTACLE).map((k) => [k, st[k]]).sort((x, y) => y[1] - x[1])[0] : null;
      d.append(h('details', { class: 'mes' },
        h('summary', {}, h('span', { class: 'mt' }, m.title),
          st ? h('span', { class: 'mv' }, h('span', { class: 'meta' }, `en vigueur en 2037 : ${pct(st.a37)}`), h('span', { class: 'pbar' }, h('i', { style: `width:${100 * st.a37}%` }))) : h('span', {})),
        h('p', { style: 'font-size:14px;margin-top:6px' }, m.desc),
        h('p', { class: 'meta', style: 'margin-top:4px' }, [`voie : ${VEH_LABEL[m.veh] || m.veh}`, `à partir de ${m.start}`, `priorité ${m.prio}`, (m.cert ?? 1) < 1 ? 'engagement non confirmé' : null, m.est ? 'chiffrage estimé par le modèle' : null,
          (m.lines || []).length ? (net >= 0 ? `coût net ${fmt(net, 1)} Md€ par an` : `économie ou recette nette ${fmt(-net, 1)} Md€ par an`) : null,
          m.fam ? `défendue par ${m.fam} famille${m.fam > 1 ? 's' : ''} politique${m.fam > 1 ? 's' : ''} sur 5` : null, m.cline ? `contestation de type « ${CLINE_LABEL[m.cline]} »` : null,
          (m.pLegal ?? 1) < 1 ? `risque juridique : ${pct(1 - m.pLegal)}` : null,
          st ? `en vigueur fin 2031 : ${pct(st.a32)}` : null, st && obst && obst[1] > 0.05 ? `premier obstacle : ${OBSTACLE[obst[0]]} (${pct(obst[1])})` : null].filter(Boolean).join(' · '))));
    }
    box.append(d);
  }
  box.append(h('details', { class: 'fold dom' }, h('summary', {}, `Sources · ${p.sources.length}`), h('ul', { style: 'margin:8px 0 0;padding-left:20px;font-size:14px;display:grid;gap:4px' }, p.sources.map((s) => h('li', {}, s.url ? h('a', { href: s.url, target: '_blank', rel: 'noopener noreferrer' }, s.label) : s.label)))));
  if (p.notes?.length) box.append(h('details', { class: 'fold dom' }, h('summary', {}, 'Choix de modélisation pour ce programme'), h('ul', { style: 'font-size:14px;display:grid;gap:6px;max-width:80ch' }, p.notes.map((n) => h('li', {}, n)))));
}

// ---------------------------------------------------------------- méthode : chiffres insérés dans le texte de la page
function fillMethod() {
  const set = (id, v) => { const e = $(id); if (e) e.textContent = v; };
  set('m-n', fmt(AGG.n, 0)); set('m-traj', fmt(AGG.n * Object.keys(AGG.progs).length, 0)); set('m-live', fmt(N, 0)); set('m-date', new Date(AGG.generated + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }));
  const r = AGG.progs.ref, v = AGG.progs.vide;
  if (r) { set('m-ref-debt', fmt(r.q.debt[10][2], 0)); set('m-ref-def', fmt(r.q.def[10][2], 1)); set('m-ref-crisis', pct(r.crisis)); }
  if (v) { set('m-vide-debt', fmt(v.q.debt[10][2], 0)); set('m-vide-def', fmt(v.q.def[10][2], 1)); set('m-vide-adj', fmt(v.q.adj[10][2], 1)); }
  const five = CANDIDATES.map((c) => AGG.progs[c.id]), avg = (f) => five.reduce((x, p) => x + f(p), 0) / five.length;
  for (const k of ['abs', 'rel', 'cohab']) set('m-kept-' + k, fmt(avg((p) => p.kept[k]), 0));
  set('m-reel-min', pct(Math.min(...five.map((p) => p.reelect)))); set('m-reel-max', pct(Math.max(...five.map((p) => p.reelect))));
  // repères techniques et engagements : le seul endroit de la page où le tendanciel figure
  const years = [2027, 2028, 2029, 2030, 2031, 2032, 2037];
  for (const [k, id] of [['def', 'm-rep-def'], ['debt', 'm-rep-debt']]) {
    const tb = $(id); if (!tb || !r || !v) continue;
    tb.append(h('thead', {}, h('tr', {}, h('th', {}, k === 'def' ? 'Déficit public, % du PIB' : 'Dette publique, % du PIB'), years.map((y) => h('th', {}, y)))));
    const row = (label, f) => h('tr', {}, h('td', {}, label), years.map((y) => { const x = f(y); return h('td', {}, x === undefined ? '' : fmt(x, 1)); }));
    tb.append(h('tbody', {}, row('Tendanciel à législation constante, médiane', (y) => r.q[k][y - Y0][2]), row('Aucune mesure, réaction budgétaire commune, médiane', (y) => v.q[k][y - Y0][2]), ENGAGEMENTS.map((e) => row(e.label, (y) => e[k][y]))));
  }
}

if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data ?? {});
