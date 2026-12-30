// Scène en pixels : une ville française qui change avec l'état du pays. Dessin procédural, sans image.
// Ce que montre la scène se lit dans la légende sous le canvas ; rien n'y est décoratif.
import { drawText, textWidth } from './pixel.js';

const W = 240, H = 124, GROUND = 96;
const PAL = {
  sky: ['#0E1626', '#14203A', '#1B2D50', '#253D68'], heat: ['#1C1A2A', '#3A2433', '#6B3530', '#A8552A'],
  grey: ['#12161F', '#1A202C', '#252C3A', '#323A4A'], hill: '#15233A', hill2: '#1A2B47', ground: '#0C1220', road: '#161D2C',
  wall: '#2A3550', wall2: '#34415F', dark: '#0B101B', paper: '#EDE6D6', dim: '#8E98AD', lit: '#F1D37A', steel: '#55617A',
  water: '#2C6FBD', fire: '#E7662A', smoke: '#7C869A', leaf: '#2F6B55', dry: '#6B5A3A', flagB: '#2C5FB8', flagR: '#C8444A', eu: '#2B4FA8', star: '#F1D37A',
};
const CLOTHES = ['#5C9BE6', '#EB6263', '#00A888', '#D28E05', '#9887EF', '#EDE6D6', '#8E98AD'];

export function createScene(canvas) {
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  let S = defaultState(), frame = 0, raf = 0, last = 0, running = false;
  const rnd = mulberry(7);
  const walkers = Array.from({ length: 22 }, (_, i) => ({ x: rnd() * W, y: 104 + Math.floor(rnd() * 12), v: (rnd() < 0.5 ? -1 : 1) * (0.25 + rnd() * 0.35), c: CLOTHES[i % CLOTHES.length], k: rnd() }));
  const smoke = [], clouds = Array.from({ length: 4 }, () => ({ x: rnd() * W, y: 6 + rnd() * 26, w: 14 + rnd() * 18, v: 0.03 + rnd() * 0.05 }));
  const stars = Array.from({ length: 26 }, () => [Math.floor(rnd() * W), Math.floor(rnd() * 44), rnd()]);
  const jets = [];

  const px = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };

  function draw() {
    const t = frame;
    // ciel
    const sky = S.climate === 'canicule' || S.climate === 'incendies' ? PAL.heat : S.climate === 'inondations' || S.pandemic ? PAL.grey : PAL.sky;
    for (let i = 0; i < 4; i++) px(0, i * 18, W, i === 3 ? GROUND - 54 : 18, sky[i]);
    if (sky === PAL.sky) for (const [x, y, k] of stars) if ((t / 30 + k * 9) % 3 > 0.5) px(x, y, 1, 1, '#5C6A88');
    // astre : gros soleil en canicule, sinon disque pâle
    const big = S.climate === 'canicule' ? 9 : 5;
    disc(198, 20, big, S.climate === 'canicule' ? '#F1B45A' : S.climate === 'incendies' ? '#E7662A' : '#C9D3E6');
    for (const c of clouds) {
      c.x += c.v * (S.climate === 'inondations' ? 3 : 1); if (c.x > W + 20) c.x = -30;
      const col = S.climate === 'inondations' ? '#3A4252' : '#26334D';
      px(c.x, c.y, c.w, 3, col); px(c.x + 3, c.y - 2, c.w - 8, 2, col);
    }
    // avions de chasse : un par demi-point de PIB d'effort de défense au-delà de la loi de programmation
    if (S.jets > 0 && t % 220 === 0) for (let i = 0; i < S.jets; i++) jets.push({ x: -10 - i * 9, y: 14 + i * 4 });
    for (const j of jets) { j.x += 2.2; px(j.x, j.y, 5, 1, PAL.dim); px(j.x + 1, j.y - 1, 2, 1, PAL.dim); px(j.x + 1, j.y + 1, 2, 1, PAL.dim); }
    while (jets.length && jets[0].x > W + 10) jets.shift();
    // collines, rougeoiement des incendies
    hills(58, 16, PAL.hill2, 0.05, 0); hills(66, 12, PAL.hill, 0.08, 2);
    if (S.climate === 'incendies') for (let x = 4; x < 70; x += 3) if ((x * 7 + Math.floor(t / 6)) % 5 < 2) px(x, 62 + (x % 7), 2, 2 + (x % 3), PAL.fire);
    px(0, 78, W, GROUND - 78, S.climate === 'secheresse' ? PAL.dry : '#13203A');
    // tours de refroidissement et éoliennes
    for (let i = 0; i < S.towers; i++) tower(40 + i * 13, 78);
    for (let i = 0; i < S.turbines; i++) turbine(6 + i * 11, 74 - (i % 2) * 5, t);
    if (S.epr) { px(30, 70, 8, 8, PAL.steel); crane(27, 78, 20, t); } // chantier de réacteur
    // usine : la fumée suit les émissions
    px(64, 74, 34, GROUND - 74, PAL.wall); px(64, 72, 34, 2, PAL.wall2);
    for (let i = 0; i < 3; i++) { px(66 + i * 11, 70 - i, 8, 2 + i, PAL.wall2); }
    px(70, 56, 4, 18, PAL.steel); px(84, 60, 4, 14, PAL.steel);
    for (let i = 0; i < 6; i++) px(67 + i * 5, 80, 3, 3, i < S.activity ? PAL.lit : PAL.dark);
    if (t % Math.max(2, Math.round(9 / S.ghg)) === 0) { smoke.push({ x: 71, y: 55, a: 1 }); if (S.ghg > 0.8) smoke.push({ x: 85, y: 59, a: 1 }); }
    for (const p of smoke) { p.y -= 0.35; p.x += 0.18 + 0.1 * Math.sin((p.y + t) / 5); p.a -= 0.012; px(p.x, p.y, 2, 2, p.a > 0.6 ? PAL.smoke : '#4A5266'); }
    while (smoke.length && smoke[0].a <= 0) smoke.shift();
    // agence pour l'emploi et sa file : une personne par demi-point de chômage au-dessus de 5 %
    px(100, 82, 14, GROUND - 82, PAL.wall2); px(101, 84, 12, 4, PAL.dark); drawText(ctx, 'FT', 102, 83, PAL.paper);
    // mairie : drapeaux, horloge, affiches les années d'élection
    px(118, 66, 44, GROUND - 66, PAL.wall2); px(116, 64, 48, 3, PAL.paper);
    for (let i = 0; i < 6; i++) px(133 + i, 58 + (i < 3 ? 2 - i : i - 3) + 3, 1, 1, PAL.paper);
    px(124, 61, 32, 3, PAL.wall); px(138, 55, 4, 6, PAL.wall); disc(140, 71, 3, PAL.paper); px(140, 69, 1, 3, PAL.dark); px(140, 71, 2, 1, PAL.dark);
    for (let i = 0; i < 5; i++) px(121 + i * 8, 78, 4, 7, i === 2 ? PAL.dark : PAL.lit);
    px(136, 86, 8, GROUND - 86, PAL.dark);
    const fy = S.mourning ? 52 : 47;
    px(128, 46, 1, 18, PAL.dim); flag(129, fy, [PAL.flagB, PAL.paper, PAL.flagR], t);
    px(151, 46, 1, 18, PAL.dim);
    if (S.eu > 0.25) { flag(152, 47 + (S.eu < 0.5 ? 5 : 0), [PAL.eu, PAL.eu, PAL.eu], t); if (S.eu >= 0.5) px(154, 49, 1, 1, PAL.star), px(156, 50, 1, 1, PAL.star), px(155, 51, 1, 1, PAL.star); }
    if (S.election) { for (let x = 118; x < 162; x += 4) px(x, 67 + ((x / 4) % 2), 2, 2, [PAL.flagB, PAL.paper, PAL.flagR][(x / 4) % 3]); px(146, 87, 7, 8, PAL.paper); px(147, 88, 5, 2, S.color); }
    // immeubles et grues : une grue pour 45 000 logements mis en chantier au-delà de 230 000
    for (let b = 0; b < 3; b++) {
      const bx = 166 + b * 14, bh = 22 + ((b * 7) % 9);
      px(bx, GROUND - bh, 12, bh, b % 2 ? PAL.wall : PAL.wall2);
      for (let wy = GROUND - bh + 3; wy < GROUND - 8; wy += 5) for (let wx = bx + 2; wx < bx + 11; wx += 4) px(wx, wy, 2, 3, ((wx * 3 + wy * 5 + b) % 7) < S.lights ? PAL.lit : PAL.dark);
      px(bx + 1, GROUND - 7, 10, 7, S.shops > b ? '#3D4B6E' : PAL.dark); if (S.shops <= b) for (let k = 0; k < 3; k++) px(bx + 1, GROUND - 6 + k * 2, 10, 1, PAL.steel); // rideau baissé
    }
    for (let i = 0; i < S.cranes; i++) crane(168 + i * 12, GROUND - 30 - (i % 2) * 4, 26, t + i * 40);
    // hôpital : la croix brille quand l'accès aux soins s'améliore
    px(208, 72, 28, GROUND - 72, PAL.paper); px(208, 70, 28, 2, PAL.dim);
    const crossOn = S.health >= 1 || (S.health > 0.5 && Math.floor(t / 14) % 2 === 0);
    px(220, 75, 4, 10, crossOn ? '#C8444A' : '#5A3A40'); px(217, 78, 10, 4, crossOn ? '#C8444A' : '#5A3A40');
    for (let i = 0; i < 4; i++) px(211 + i * 6, 88, 3, 4, i < 2 + Math.round(S.health * 2) ? PAL.lit : '#9A9484');
    // écran de la place financière : l'écart de taux avec l'Allemagne, une barre pour 50 points de base
    px(192, 78, 14, GROUND - 78, PAL.wall); px(193, 80, 12, 9, PAL.dark);
    const bars = Math.min(6, Math.round(S.spread / 50));
    for (let i = 0; i < bars; i++) px(194 + i * 2, 88 - i - 1, 1, i + 1, S.crisis && Math.floor(t / 5) % 2 ? PAL.fire : PAL.paper);
    // sol, route, eau des inondations
    px(0, GROUND, W, H - GROUND, PAL.ground); px(0, 101, W, 15, PAL.road);
    for (let x = (-(t >> 2) % 14); x < W; x += 14) px(x, 108, 6, 1, '#2A3246');
    // file d'attente
    for (let i = 0; i < S.queue; i++) person(98 - i * 4, 96 + (i % 2), PAL.dim, 0, S.pandemic);
    // passants : moins nombreux en récession ou en pandémie
    const n = Math.round(walkers.length * S.crowd);
    for (let i = 0; i < n; i++) {
      const w = walkers[i];
      w.x += w.v; if (w.x < -4) w.x = W + 3; if (w.x > W + 4) w.x = -3;
      person(w.x, w.y, w.c, Math.floor((t / 5 + w.k * 9)) % 2, S.pandemic);
    }
    // manifestation : cortège, pancartes et banderole
    if (S.protest > 0) {
      const m = Math.round(8 + 10 * S.protest), bx = 60 + ((t / 3) % 60);
      for (let i = 0; i < m; i++) {
        const x = bx + (i % 9) * 5, y = 98 + Math.floor(i / 9) * 4 + (i % 2);
        person(x, y, CLOTHES[(i * 3) % CLOTHES.length], Math.floor(t / 5 + i) % 2, false);
        if (i % 3 === 0) { px(x + 1, y - 7, 1, 4, PAL.dim); px(x - 1, y - 10, 5, 3, PAL.paper); }
      }
      px(bx - 2, 95, 34, 3, PAL.paper); px(bx - 2, 95, 1, 8, PAL.dim); px(bx + 31, 95, 1, 8, PAL.dim);
    }
    if (S.climate === 'inondations') { px(0, 112, W, H - 112, PAL.water); for (let x = (t >> 1) % 8; x < W; x += 8) px(x, 112, 3, 1, '#5C9BE6'); }
    if (S.climate === 'inondations') for (let i = 0; i < 60; i++) { const x = (i * 37 + t * 2) % W, y = (i * 53 + t * 5) % 110; px(x, y, 1, 3, '#5C7FB8'); }
    // année
    px(4, 4, textWidth(String(S.year)) + 4, 11, 'rgba(11,16,27,0.7)'); drawText(ctx, String(S.year), 6, 6, PAL.paper);
  }
  function disc(cx, cy, r, c) { ctx.fillStyle = c; for (let y = -r; y <= r; y++) { const w = Math.round(Math.sqrt(r * r - y * y)); ctx.fillRect(cx - w, cy + y, 2 * w + 1, 1); } }
  function hills(base, amp, c, f, ph) { ctx.fillStyle = c; for (let x = 0; x < W; x++) { const y = base - Math.round(amp * (0.5 + 0.5 * Math.sin(x * f + ph)) * (x < 100 ? 1 : 0.45)); ctx.fillRect(x, y, 1, 80 - y); } }
  function tower(x, base) {
    for (let y = 0; y < 16; y++) { const w = 5 - Math.round(2 * Math.sin((y / 16) * Math.PI)); px(x - w, base - y, 2 * w, 1, y % 5 === 0 ? '#3A4763' : PAL.steel); }
    for (let i = 0; i < 5; i++) px(x - 3 + ((frame / 8 + i * 3) % 7), base - 19 - i * 3 - ((frame / 6) % 3), 3 + (i % 2), 2, '#9AA3B5');
  }
  function turbine(x, base, t) {
    px(x, base - 16, 1, 18, PAL.paper);
    const a = t / 9 + x;
    for (let b = 0; b < 3; b++) { const an = a + b * 2.094; for (let r = 1; r <= 5; r++) px(x + Math.cos(an) * r, base - 16 + Math.sin(an) * r, 1, 1, PAL.paper); }
  }
  function crane(x, base, h, t) {
    px(x, base - h, 1, h, '#D28E05'); px(x - 3, base - h, 14, 1, '#D28E05'); px(x - 3, base - h + 1, 2, 2, PAL.steel);
    const hook = 4 + Math.round(3 + 3 * Math.sin(t / 40)); px(x + 9, base - h + 1, 1, hook, PAL.dim); px(x + 8, base - h + hook + 1, 3, 2, PAL.steel);
  }
  function flag(x, y, cols, t) { for (let i = 0; i < 3; i++) px(x + i * 2, y + ((Math.floor(t / 8) + i) % 3 === 0 ? 1 : 0), 2, 5, cols[i]); }
  function person(x, y, c, step, mask) {
    px(x, y - 6, 2, 2, '#E8C9A0'); if (mask) px(x, y - 5, 2, 1, PAL.paper);
    px(x, y - 4, 2, 3, c); px(x + (step ? 0 : 1), y - 1, 1, 1, PAL.dim); px(x + (step ? 1 : 0), y - 1, 1, 1, '#3A4252');
  }
  function loop(ts) {
    if (!running) return;
    if (ts - last > 70) { last = ts; frame++; draw(); }
    raf = requestAnimationFrame(loop);
  }
  return {
    set(state) { S = { ...S, ...state }; if (!running) draw(); },
    start() { if (running) return; if (matchMedia('(prefers-reduced-motion: reduce)').matches) { draw(); return; } running = true; raf = requestAnimationFrame(loop); },
    stop() { running = false; cancelAnimationFrame(raf); },
    draw,
  };
}

function defaultState() {
  return { year: 2026, color: '#EDE6D6', turbines: 3, towers: 2, epr: false, ghg: 1, activity: 4, queue: 7, cranes: 2, lights: 4, shops: 3,
    health: 0.6, spread: 140, crisis: false, crowd: 1, protest: 0, climate: null, pandemic: false, election: false, eu: 0.6, jets: 0, mourning: false };
}

// traduit une année de trajectoire en état de la scène
// tend : séries du tendanciel (P.ref), pour situer l'électricité bas-carbone par rapport à la trajectoire prévue
export function sceneState(run, t, color, world, lev = {}, tend = null) {
  const s = run.s, cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const y = 2027 + t;
  const evs = [...run.events, ...world.events].filter((e) => e.y === y).map((e) => e.key);
  const clim = evs.find((k) => k.startsWith('climat_'));
  return {
    year: y, color,
    turbines: cl(3 + Math.round((s.lowc[t] - (tend ? tend.lowc[t] : 530 + 6 * t)) / 18) + (lev.renewables > 0.3 ? 1 : lev.renewables < -0.3 ? -1 : 0), 1, 6),
    towers: lev.nuclear < -0.3 ? 1 : 2, epr: !(lev.nuclear < -0.3) && y >= 2030,
    ghg: cl(s.ghg[t] / 349.4, 0.35, 1.3),
    activity: cl(Math.round(3 + s.g[t] * 1.2), 0, 6),
    queue: cl(Math.round((s.u[t] - 5) * 2), 0, 14),
    cranes: cl(Math.round((s.housing[t] - 230) / 45), 0, 4),
    lights: cl(Math.round(4 + (s.pp[t] - 100) / 3), 1, 7),
    shops: s.g[t] < -0.5 ? 1 : s.g[t] < 0.3 ? 2 : 3,
    health: cl((s.health[t] - 90) / 15, 0, 1.2),
    spread: s.spread[t],
    crisis: evs.includes('crise_obligataire') || evs.includes('tension_marches_bce'),
    crowd: evs.includes('pandemie') ? 0.25 : s.g[t] < -0.5 ? 0.6 : 1,
    protest: s.unrest[t],
    climate: clim ? clim.slice(7) : null,
    pandemic: evs.includes('pandemie'),
    election: y === 2027 || y === 2032 || evs.some((k) => k.startsWith('dissolution_')),
    eu: cl(s.euRel[t] / 100, 0, 1),
    jets: cl(Math.round((s.defense[t] - (y <= 2030 ? 2.26 + 0.08 * t : 2.5)) / 0.25), 0, 3),
    mourning: evs.includes('attentat'),
  };
}
export const SCENE_LEGEND = [
  ['File devant l\'agence', 'une personne par demi-point de chômage au-dessus de 5 %'],
  ['Fumée de l\'usine', 'émissions de gaz à effet de serre'],
  ['Grues', 'logements mis en chantier'],
  ['Écran de la banque', 'écart de taux avec l\'Allemagne, une barre pour 50 points de base'],
  ['Croix de l\'hôpital', 'accès aux soins'],
  ['Éoliennes et tours', 'électricité bas-carbone'],
  ['Drapeau européen', 'entente avec les partenaires européens'],
  ['Cortège', 'mouvement social national dans l\'année'],
];

function mulberry(a) { return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
