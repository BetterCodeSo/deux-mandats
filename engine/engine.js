// Deux mandats : moteur de simulation. Module ES sans dépendance, identique dans Node et dans le navigateur.
//
// simulate(P, prog, seed) joue une trajectoire 2027-2037 pour un programme donné dans un « monde » tiré au sort.
// Le monde (conjoncture, géopolitique, élasticités, aléas communs) ne dépend que de la graine : deux candidats
// simulés avec la même graine affrontent les mêmes chocs et les mêmes lois économiques. Seuls diffèrent leurs
// mesures, leur majorité et la façon dont le pays y répond.
//
// Tout se calcule en écart au tendanciel à législation constante (P.ref), qui reprend les projections publiques
// disponibles fin 2026. Sans mesure et sans choc, le moteur rend cette trajectoire. Le tendanciel est un repère
// technique : aucun candidat ne le porte et il n'entre dans aucun classement.
//
// Neutralité : le moteur ne lit jamais le nom d'un programme ni celui d'une mesure. Le sort d'une mesure se tire sur
// une clé faite de son contenu (measureKey), les aléas politiques sur le monde. Renommer un programme, changer
// l'ordre de simulation ou échanger deux programmes ne change aucun résultat (scripts/audit.mjs neutralite).

export const Y0 = 2027;
export const T = 11; // 2027 à 2037
export const YEARS = Array.from({ length: T }, (_, i) => Y0 + i);
export const FISC = ['g_cons', 'g_inv', 'tr_low', 'tr_mid', 'tax_hh', 'cot_sal', 'tax_top', 'tax_biz', 'cot', 'vat', 'sub_biz', 'eu', 'eco'];
const SHIFT = ['sup', 'nairu', 'price', 'unc', 'hh', 'pov', 'gini', 'health', 'edu', 'housing', 'crime', 'immig', 'ghg',
  'elec', 'lowc', 'ldi', 'euRel', 'mil', 'ukr', 'nato', 'relUS', 'relCN', 'relRU', 'relAF', 'relDE', 'soft', 'attract', 'jobs',
  'land', 'retage', 'polv'];

// ------------------------------------------------------------------ hasard reproductible
export function hash(...parts) {
  let h = 2166136261 >>> 0;
  const s = parts.join('|');
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); h ^= h >>> 16;
  return h >>> 0;
}
// loi normale dissymétrique : [bas, centre, haut] lus comme les 5e, 50e et 95e centiles
export function splitNormal(r, z) {
  if (typeof r === 'number') return r;
  const [lo, c, hi] = r;
  z = Math.max(-2.6, Math.min(2.6, z));
  return z < 0 ? c + z * (c - lo) / 1.645 : c + z * (hi - c) / 1.645;
}
export class Rng {
  constructor(seed) { this.a = seed >>> 0; this.spare = null; }
  u() {
    this.a = (this.a + 0x6D2B79F5) | 0;
    let t = Math.imul(this.a ^ (this.a >>> 15), 1 | this.a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  n() {
    if (this.spare !== null) { const s = this.spare; this.spare = null; return s; }
    let u = 0;
    while (u === 0) u = this.u();
    const v = this.u();
    const m = Math.sqrt(-2 * Math.log(u));
    this.spare = m * Math.sin(2 * Math.PI * v);
    return m * Math.cos(2 * Math.PI * v);
  }
  bern(p) { return this.u() < p; }
  range(r, z) { return splitNormal(r, z === undefined ? this.n() : z); }
  pick(w) {
    const keys = Object.keys(w);
    let s = 0; for (const k of keys) s += w[k];
    let x = this.u() * s;
    for (const k of keys) { x -= w[k]; if (x <= 0) return k; }
    return keys[keys.length - 1];
  }
}
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const logistic = (x) => 1 / (1 + Math.exp(-x));
const at = (arr, t) => arr[Math.min(t, arr.length - 1)];
const zeros = () => new Array(T).fill(0);

// ------------------------------------------------------------------ le monde
// Tire la conjoncture et la géopolitique des onze années, ainsi que les « lois » économiques de ce monde.
// brut = true : sans recentrage ni tirage des élasticités (sert au calcul du recentrage).
export function genWorld(P, seed, brut = false) {
  const r = new Rng(hash(seed, 'monde'));
  const w = P.world;
  const W = {
    seed, zK: r.n(), zM: r.n(), zY: r.n(),
    shock: zeros(), scar: zeros(), bund: [], piDev: [], energy: zeros(), oneoff: zeros(),
    ukr: [], us: [], tariff: [], clim: [], euMood: [], ai: [], migr: zeros(),
    stress: zeros(), rally: zeros(), lifeHit: zeros(), events: [],
  };
  const ev = (t, key, data = {}) => W.events.push({ y: Y0 + t, key, ...data });
  // énergie en 2027 et 2028 : l'un des quatre scénarios de la BCE
  const scenW = {}; for (const [k, v] of Object.entries(w.energyScen)) scenW[k] = v.p;
  const scen = r.pick(scenW);
  W.energyScen = scen;
  for (let i = 0; i < 2; i++) { W.shock[i] += w.energyScen[scen].g[i]; W.energy[i] += w.energyScen[scen].pi[i]; }
  if (scen !== 'central') ev(0, 'energie_' + scen, {});
  // gains de productivité de l'intelligence artificielle, en écart à la référence
  const aiRate = r.range(w.aiBoost);
  const aiStart = 1 + Math.floor(r.u() * 5);
  if (aiRate > 0.3) ev(aiStart, 'ia_gains', {});
  let ukr = w.ukr0, us = w.us0, eps = 0, bund = w.bund0, euMood = w.euMood0, tariff = w.tariff0, pi = 0;
  let changed2028 = false, scar = 0, ai = 0;
  for (let t = 0; t < T; t++) {
    const y = Y0 + t;
    // États-Unis : le président élu en novembre prend ses fonctions en janvier suivant
    if (y === 2029) {
      changed2028 = r.bern(w.pDem2028);
      if (changed2028) us = 'atlantiste';
      ev(t, changed2028 ? 'us_alternance' : 'us_continuite', { us });
    } else if (y === 2033 || y === 2037) {
      const p = y === 2033 ? (changed2028 ? w.pAlt2032IfChanged : w.pAlt2032IfNot) : w.pAlt2036;
      const alt = r.bern(p);
      if (alt) us = us === 'repli' ? 'atlantiste' : 'repli';
      ev(t, alt ? 'us_alternance' : 'us_continuite', { us });
    }
    tariff = clamp(tariff + (us === 'repli' ? 0.06 : -0.12) + 0.08 * r.n(), 0, 1);
    // Ukraine : chaîne de Markov annuelle
    const nx = r.pick(w.ukrMarkov[ukr]);
    if (nx !== ukr) ev(t, 'ukr_' + nx, {});
    ukr = nx;
    // humeur européenne : appétit d'intégration des partenaires
    euMood = clamp(0.8 * euMood + 0.25 * r.n() + (ukr === 'escalade' ? 0.2 : 0), -1, 1);
    if (y === 2029 || y === 2034) euMood = clamp(euMood + 0.3 * r.n(), -1, 1);
    // chocs macroéconomiques
    eps = w.cycleRho * eps + w.cycleSd * r.n();
    let s = eps;
    if (r.bern(w.pFinCrisis)) {
      const d = Math.abs(r.range(w.finCrisisDepth));
      s -= d; if (t + 1 < T) W.shock[t + 1] -= 0.3 * d;
      scar += 0.35 * d;
      W.stress[t] += 0.5; if (t + 1 < T) W.stress[t + 1] += 0.3;
      W.oneoff[t] += 0.3 * d; bund -= 0.7;
      ev(t, 'crise_financiere', { d });
    } else if (r.bern(w.pPandemic)) {
      const d = Math.abs(r.range(w.pandemicDepth));
      s -= d; if (t + 1 < T) W.shock[t + 1] += 0.55 * d;
      scar += 0.15 * d;
      W.oneoff[t] += 0.45 * d; if (t + 1 < T) W.oneoff[t + 1] += 0.15 * d;
      W.rally[t] += 6; W.lifeHit[t] -= 0.5; bund -= 0.5;
      ev(t, 'pandemie', { d });
    } else if (r.bern(w.pRecession)) {
      const d = Math.abs(r.range(w.recessionDepth));
      s -= d; scar += 0.1 * d; bund -= 0.3;
      ev(t, 'recession_mondiale', { d });
    }
    if (t >= 2 && r.bern(w.pEnergy)) {
      const d = Math.abs(r.range(w.energyInfl));
      W.energy[t] += d; if (t + 1 < T) W.energy[t + 1] += 0.35 * d;
      s -= 0.35 * d; bund += 0.4;
      ev(t, 'choc_energie', { d });
    }
    if (r.bern(w.pTaiwan)) {
      const war = r.bern(w.taiwanWarShare);
      const d = Math.abs(r.range(war ? w.taiwanWar : w.taiwanBlockade));
      s -= d; W.energy[t] += 1.2; W.stress[t] += 0.3; if (t + 1 < T) W.shock[t + 1] -= 0.4 * d;
      scar += 0.3 * d;
      ev(t, war ? 'guerre_taiwan' : 'blocus_taiwan', { d });
    }
    if (ukr === 'escalade') { s -= 0.8; W.energy[t] += 0.8; W.stress[t] += 0.2; W.rally[t] += 4; }
    if (r.bern(w.pBoom)) { s += Math.abs(r.range(w.boomSize)); ev(t, 'embellie_mondiale', {}); }
    W.shock[t] += s;
    W.scar[t] = scar;
    // climat : sévérité 0 à 3
    let c = 0;
    if (r.bern(w.pClimate0 + w.pClimateTrend * t)) {
      c = 1 + (r.bern(0.35) ? 1 : 0) + (r.bern(0.12) ? 1 : 0);
      ev(t, 'climat_' + r.pick(w.climateKinds), { c });
    }
    W.clim.push(c);
    if (c >= 2) W.lifeHit[t] -= 0.05 * c;
    if (r.bern(w.pTerror)) { W.rally[t] += 5; ev(t, 'attentat', {}); }
    if (r.bern(w.pMigrCrisis)) {
      W.migr[t] += Math.abs(r.range(w.migrShock)); if (t + 1 < T) W.migr[t + 1] += 0.5 * W.migr[t];
      ev(t, 'crise_migratoire', {});
    }
    // taux allemand et écart d'inflation de la zone euro à la référence
    bund = clamp(w.bundMean + w.bundRho * (bund - w.bundMean) + w.bundSd * r.n() + 0.25 * W.energy[t], 0.2, 6.5);
    pi = w.piRho * pi + w.piSd * r.n();
    if (t >= aiStart) ai += aiRate * Math.min(1, (t - aiStart + 1) / 3);
    W.bund.push(bund); W.piDev.push(pi); W.ukr.push(ukr); W.us.push(us); W.tariff.push(tariff); W.euMood.push(euMood); W.ai.push(ai);
  }
  W.aiRate = aiRate;
  if (brut) return W;
  // recentrage : les chocs de demande sont de moyenne nulle, année par année (la référence est un scénario central)
  const c = centre(P);
  for (let t = 0; t < T; t++) W.shock[t] -= c.shock[t];
  // lois économiques de ce monde : un tirage par paramètre, corrélé à l'orientation du monde (zK) et des marchés (zM)
  const rE = new Rng(hash(seed, 'lois'));
  W.E = {};
  for (const [k, v] of Object.entries(P.elast)) W.E[k] = drawTagged(rE, v, W);
  W.FX = {};
  for (const [lev, def] of Object.entries(P.levers)) {
    W.FX[lev] = (def.fx || []).map((f) => ({ on: f.on, v: drawTagged(rE, f, W), lag: f.lag || 0, fade: f.fade || 0 }));
  }
  // paramètres ajoutés après la première publication : ils se tirent dans des suites à part, pour que les tirages
  // déjà publiés de chaque monde ne bougent pas
  const rE2 = new Rng(hash(seed, 'lois2'));
  W.E2 = {};
  for (const [k, v] of Object.entries(P.elast2 || {})) W.E2[k] = drawTagged(rE2, v, W);
  for (const [lev, def] of Object.entries(P.levers)) {
    for (const f of def.fx2 || []) W.FX[lev].push({ on: f.on, v: drawTagged(rE2, f, W), lag: f.lag || 0, fade: f.fade || 0 });
  }
  const rP = new Rng(hash(seed, 'police'));
  W.Zp = Array.from({ length: T }, () => rP.n());
  W.school = W.zK > 0.5 ? 'demande' : W.zK < -0.5 ? 'offre' : 'mixte';
  // aléas communs à tous les candidats : bruits annuels et chance politique
  const rn = new Rng(hash(seed, 'bruit'));
  W.Z = Array.from({ length: T }, () => Array.from({ length: 29 }, () => rn.n()));
  W.U = Array.from({ length: T }, () => Array.from({ length: 8 }, () => rn.u()));
  // Attitude de la BCE envers un pays en conflit avec l'Union (entente très dégradée, ou conflit juridique ouvert) :
  // personne ne la connaît. Dans une part P.mkt.pEcbStrict des mondes elle retire son filet (Grèce 2015, Italie 2018),
  // dans les autres elle le maintient tant que le pays ne refuse pas un plan.
  W.ecbStrict = new Rng(hash(seed, 'bce')).u() < P.mkt.pEcbStrict;
  // un président tient-il la règle par laquelle il conditionne une baisse d'impôt à ses économies ? Tiré par monde,
  // identique pour tous les programmes
  W.tiedHolds = new Rng(hash(seed, 'conditions')).u() < P.pol.pTied;
  return W;
}
// f : { r:[bas, centre, haut], k: +1|-1|0, m: +1|0 } ; k et m donnent le sens de la corrélation avec les facteurs du monde
function drawTagged(r, f, W) {
  const zi = r.n();
  const k = f.k || 0, m = f.m || 0;
  const load = Math.sqrt(Math.max(0, 1 - 0.36 * (k !== 0) - 0.36 * (m !== 0)));
  let v = splitNormal(f.r, 0.6 * k * W.zK + 0.6 * m * W.zM + load * zi);
  if (f.min !== undefined) v = Math.max(f.min, v);
  if (f.max !== undefined) v = Math.min(f.max, v);
  return v;
}
// moyenne des chocs de demande par année, sur un échantillon fixe de mondes
const centres = new WeakMap();
export function centre(P) {
  let c = centres.get(P);
  if (c) return c;
  const N = 4000;
  c = { shock: zeros(), scar: zeros() };
  for (let i = 0; i < N; i++) {
    const W = genWorld(P, 'centre' + i, true);
    for (let t = 0; t < T; t++) { c.shock[t] += W.shock[t] / N; c.scar[t] += W.scar[t] / N; }
  }
  centres.set(P, c);
  return c;
}

// ------------------------------------------------------------------ outils sur un programme
// Trajectoire de déficit que le candidat annonce, en % du PIB (fiscal.announced). Avant la première année renseignée,
// elle part du déficit de 2026 et rejoint l'annonce en ligne droite. Après la dernière, elle reste à son niveau.
// Le moteur ne prête aucune mesure au candidat pour tenir cette trajectoire. Elle sert à deux choses : ne pas lui
// imputer un relâchement tant qu'il fait mieux que le seuil commun, et afficher l'écart entre l'annonce et la simulation.
export function targetPath(prog, P) {
  const a = ((prog.fiscal || {}).announced || []).slice();
  const out = new Array(T).fill(null);
  let last = -1;
  for (let t = 0; t < T; t++) {
    if (a[t] === null || a[t] === undefined) continue;
    if (last >= 0) for (let k = last + 1; k < t; k++) out[k] = a[last] + (a[t] - a[last]) * (k - last) / (t - last);
    else if (P) for (let k = 0; k < t; k++) out[k] = P.start.def + (a[t] - P.start.def) * (k + 1) / (t + 1);
    out[t] = a[t]; last = t;
  }
  if (last >= 0) for (let k = last + 1; k < T; k++) out[k] = a[last];
  return out;
}
// Déficit qui stabilise la dette du tendanciel une année donnée (repère d'affichage).
export function stabilisingDeficit(P, t) {
  const gn = (1 + P.ref.g[t] / 100) * (1 + P.ref.defl[t] / 100) - 1;
  const d = t > 0 ? P.ref.debt[t - 1] : P.start.debt;
  return d * gn / (1 + gn) - P.fisc.sfa;
}
// Composition des économies et recettes du programme lui-même. Ne sert qu'au test de sensibilité P.fisc.ownMix :
// par défaut, la réaction budgétaire a la même composition pour tous (P.fisc.adjMix).
export function adjustMix(P, prog) {
  const mix = {}; let tot = 0;
  for (const m of prog.measures || []) {
    if (m.end) continue;
    for (const [cat, r, y] of m.lines || []) {
      if (r[1] >= 0 || cat === 'eco' || cat === 'eu') continue;
      const v = -r[1] * (y ? (y[0] + y[1]) / 2 : 1) * (m.cert ?? 1);
      mix[cat] = (mix[cat] || 0) + v; tot += v;
    }
  }
  if (tot < 5) return { ...P.fisc.adjMix };
  for (const k of Object.keys(mix)) mix[k] /= tot;
  return mix;
}
// Clé de hasard d'une mesure : une empreinte de son contenu, sans son identifiant ni ses textes. Deux mesures codées
// à l'identique dans deux programmes partagent leur sort ; deux mesures différentes ont des sorts indépendants, quel
// que soit leur nom.
// leviers par lesquels un programme dit lui-même ce que ses économies ou ses dépenses font aux services publics
const SERVICE_LEVERS = ['health_invest', 'edu_invest', 'justice', 'police'];
const PRESENTATION = new Set(['id', 'title', 'desc', 'domain', 'flag', 'src', 'est', 'legal', 'note']);
const canon = (v) => (Array.isArray(v) ? '[' + v.map(canon).join(',') + ']'
  : v && typeof v === 'object' ? '{' + Object.keys(v).sort().map((k) => k + ':' + canon(v[k])).join(',') + '}' : String(v));
const keys = new WeakMap();
export function measureKey(m) {
  let k = keys.get(m);
  if (k === undefined) {
    const o = {}; for (const f of Object.keys(m)) if (!PRESENTATION.has(f)) o[f] = m[f];
    k = hash('contenu', canon(o)); keys.set(m, k);
  }
  return k;
}

// ------------------------------------------------------------------ une trajectoire
export function simulate(P, prog, seed, world) {
  if (!P.ref.interest) prepare(P);
  const W = world || genWorld(P, seed);
  const E = W.E, S0 = P.start, ref = P.ref;
  const pol = prog.politics;
  const tech = !!prog.technical; // tendanciel : ni mesure, ni vie politique, ni réaction budgétaire
  const out = { id: prog.id, seed, years: YEARS, s: {}, events: [], measures: [], world: W };
  for (const k of P.outputs) out.s[k] = zeros();
  const ev = (t, key, data = {}) => out.events.push({ y: Y0 + t, key, ...data });
  const gdp26 = S0.gdpBn; // les montants des programmes sont en milliards d'euros de 2026
  const target = targetPath(prog, P);
  const mix = P.fisc.ownMix ? adjustMix(P, prog) : P.fisc.adjMix;
  const looseMix = P.fisc.adjMix;
  // une demande européenne : la probabilité codée vaut pour cinq ans ; elle est ramenée à une probabilité par
  // négociation en la divisant par la chance que la demande soit portée dans le mandat, selon sa priorité
  const pAsk5 = P.pol.pTry.map((q) => 1 - (1 - q) ** 5);

  // ---- état
  let gapDev = 0, gapFisc = 0, gapOth = 0, popIdx = 100, popRef = 100, potPrev = 0, uDev = 0, uJobs = 0, apprDev = 0;
  let debt = S0.debt, def = S0.def, rEff = S0.rEff, spread = S0.spread;
  let gdp = 100, pp = 100;
  let pov = S0.pov, gini = S0.gini, health = 100, edu = S0.edu, housing = S0.housing, crime = 100, immig = S0.immig;
  let ghg = S0.ghg, elec = 100, ldi = S0.ldi, euRel = S0.euRel, milCap = 100, influence = S0.influence, attract = S0.attract;
  const rel = { US: S0.relUS, CN: S0.relCN, RU: S0.relRU, AF: S0.relAF, DE: S0.relDE };
  let maj = pol.maj0 || 'rel', pms = 0, censures = 0, dissolutions = 0, lastElection = -9, pivot = 0, pivots = 0;
  let stressState = S0.stress, adjCum = 0, moves = 0, movesRue = 0, lifeExp = S0.lifeExp, prisonCap = 0;
  let reelect = null, crisisCount = 0, tpiDenied = false, impulsePrev = 0, uPrev = S0.u, housingDev = 0, costPrev = 0;
  let apprLast = P.pol.apprPath1[0] + (pol.apprShift || 0);
  const adjCat = {}, prevFisc = {}, prevShift = {}, sm = {};
  for (const c of FISC) { adjCat[c] = 0; prevFisc[c] = 0; }
  for (const k of SHIFT) prevShift[k] = 0;
  const dissolveAt = pol.dissolveAt || 0;

  // ---- mesures : montants et rendements tirés une fois, puis état au fil des années
  const seen = new Map();
  const M = (prog.measures || []).map((m) => {
    const key = measureKey(m), dup = seen.get(key) || 0; seen.set(key, dup + 1);
    const rm = new Rng(hash(seed, 'mesure', key, dup));
    const lines = (m.lines || []).map(([cat, bn, yld]) => {
      // un montant donné par une seule source, sans fourchette, reçoit une marge de 20 % de part et d'autre
      const one = !yld && bn[0] === bn[2] ? Math.abs(bn[1]) * 0.2 : 0;
      let v = rm.range(one ? [bn[1] - one, bn[1], bn[1] + one] : bn);
      if (yld) {
        const z = P.fisc.yieldLoad * W.zY + Math.sqrt(1 - P.fisc.yieldLoad ** 2) * rm.n();
        v *= clamp(splitNormal([yld[0], (yld[0] + yld[1]) / 2, yld[1]], z), 0.6 * yld[0], Math.min(1, yld[1] + 0.1));
      }
      return { cat, bn: v };
    });
    let net = 0; for (const ln of lines) net += ln.bn;
    // la défense et l'aide au développement se codent par un levier en points de PIB : leur coût compte aussi
    net += ((m.lev?.defense_target || 0) + (m.lev?.oda_target || 0)) * gdp26 / 100;
    const o = { m, rm, lines, net, state: 'attente', x: 0, since: null, tries: 0, note: null, svc: SERVICE_LEVERS.some((k) => m.lev?.[k]) };
    // économies et recettes pérennes annoncées par la mesure, à la valeur centrale des chiffrages, hors mesures conditionnées
    o.promised = 0;
    if (!m.tied && !m.end) for (const [cat, bn] of m.lines || []) if (bn[1] < 0 && cat !== 'eu') o.promised -= bn[1];
    if (!rm.bern(m.cert ?? 1)) { o.state = 'abandon'; o.note = 'non repris'; }
    return o;
  });

  let promisedTot = 0; for (const o of M) promisedTot += o.promised;

  // Premier mandat : la loterie des législatives propre au candidat, tirée des sondages de 2026. À partir de 2032,
  // le rapport de forces des partis n'est plus connu : la même loterie pour tous (P.pol.maj2), modulée par la popularité.
  function drawMajority(t, tilt, u) {
    const p = { ...(Y0 + t >= 2032 ? P.pol.maj2 : pol.maj) };
    const k = Math.exp(tilt);
    p.abs *= k; p.cohab /= k;
    const tot = p.abs + p.rel + p.cohab;
    // même quantile de chance pour tous les candidats : u petit = majorité absolue
    maj = u < p.abs / tot ? 'abs' : u < (p.abs + p.rel) / tot ? 'rel' : 'cohab';
    lastElection = t;
  }

  for (let t = 0; t < T; t++) {
    const y = Y0 + t;
    const Z = W.Z[t], U = W.U[t];
    const half = t === 0 ? 0.5 : 1; // en 2027, le président n'agit que sur la seconde moitié de l'année
    const term2 = y >= 2032;
    const inPlan = pivot > 0; // plan de rigueur en cours : il porte sur les budgets des années qui suivent son annonce

    // ------------------------------------------------ politique
    // le tendanciel garde la situation de 2026 : pas de majorité, pas d'élection, pas de censure
    if (!tech && t === 0) { pms = 1; ev(t, 'election', {}); }
    if (tech) maj = 'rel';
    else if (t === dissolveAt) {
      drawMajority(t, 0, U[0]);
      if (t > 0) pms++;
      ev(t, 'legislatives_' + maj, {});
    } else if (y === 2032) {
      reelect = clamp(logistic((apprLast - P.pol.reelectAt) / P.pol.reelectScale), P.pol.reelectBounds[0], P.pol.reelectBounds[1]);
      ev(t, 'reelection', { p: reelect });
      apprDev = 0.4 * apprDev;
      drawMajority(t, (apprLast - 38) / 16, U[0]);
      pms++;
      ev(t, 'legislatives_' + maj, {});
    } else if (t > dissolveAt) {
      if (maj === 'rel') {
        if (U[1] < pol.pCensure) { censures++; pms++; apprDev -= 1; ev(t, 'censure', {}); }
        if (t - lastElection >= 1 && U[2] < pol.pDissol) {
          dissolutions++; pms++;
          drawMajority(t, (apprLast - 42) / 14, U[3]);
          ev(t, 'dissolution_' + maj, {});
        }
      } else if (maj === 'cohab') {
        if (t - lastElection >= 1 && apprLast > 40 && U[2] < P.pol.pDissolCohab) {
          dissolutions++; pms++;
          drawMajority(t, (apprLast - 42) / 14, U[3]);
          ev(t, 'dissolution_' + maj, {});
        }
      } else if (U[1] < 0.22) pms++;
    }
    const coal = maj === 'abs' ? 1 : maj === 'rel' ? pol.coalition : P.pol.cohabCap;

    // ------------------------------------------------ mise en œuvre du programme
    let moveSev = 0;
    for (const o of M) {
      const m = o.m, rm = o.rm;
      if (o.state !== 'attente' || m.start > y) continue;
      if (inPlan && o.net > 0.0012 * gdp26) continue; // en période de rigueur, les mesures coûteuses attendent
      const isIntl = m.veh === 'diplo';
      const pTry = P.pol.pTry[m.prio - 1] * (term2 ? P.pol.secondTerm : 1) * (maj === 'cohab' && !isIntl ? 0.25 : 1) * (o.tries ? 0.6 : 1);
      if (!rm.bern(pTry)) continue;
      o.tries++;
      // vote ou décision
      let pPass;
      const parl = maj === 'abs' ? P.pol.pPassAbs : coal * (m.fam ? P.pol.consFam[m.fam] : 1);
      if (m.veh === 'constit') pPass = parl * (m.pSenat ?? pol.senat);
      else if (m.veh === 'ref11') pPass = (maj === 'cohab' ? 0.1 : 1) * clamp(P.pol.refBase + (apprLast - 40) / 80 + (m.pop ?? 0), 0.1, 0.9);
      else if (m.veh === 'ue') pPass = clamp((m.pUE ?? 0.3) / pAsk5[m.prio - 1] + 0.15 * W.euMood[t] + (euRel - S0.euRel) / 150, 0.02, 0.9) * (maj === 'cohab' ? 0.6 : 1);
      else if (m.veh === 'organique') pPass = parl * (0.6 + 0.4 * pol.senat);
      else if (m.veh === 'decret') pPass = maj === 'cohab' ? P.pol.cohabCap : 0.95;
      else if (isIntl) pPass = maj === 'cohab' ? 0.65 : 0.94;
      else pPass = parl;
      if (!rm.bern(clamp(pPass, 0, 0.98))) {
        if (m.veh === 'ref11') { o.state = 'rejete'; o.note = 'référendum perdu'; apprDev -= 3; ev(t, 'referendum_perdu', { id: m.id }); }
        else if (m.veh === 'ue') { o.state = 'bloque'; o.note = 'refus des partenaires européens'; if (m.flag) ev(t, 'bloque', { id: m.id, why: 'ue' }); }
        else if (m.veh === 'constit') { o.state = 'bloque'; o.note = 'pas de majorité pour réviser la Constitution'; if (m.flag) ev(t, 'bloque', { id: m.id, why: 'senat' }); }
        else if (o.tries >= 2) { o.state = 'bloque'; o.note = 'pas de majorité au Parlement'; if (m.flag) ev(t, 'bloque', { id: m.id, why: 'parlement' }); }
        continue;
      }
      // contrôle juridique (Conseil constitutionnel, droit de l'Union, CEDH)
      let x = clamp((maj === 'abs' ? P.pol.xAbs : P.pol.xRel) + 0.12 * rm.n(), 0.3, 1);
      if (m.veh === 'ref11' || isIntl || m.veh === 'decret') x = clamp(0.92 + 0.08 * rm.n(), 0.6, 1);
      const pl = m.pLegal ?? 1;
      if (pl < 1 && !rm.bern(pl)) {
        if (rm.bern(m.pPartial ?? 0.3)) { x *= 0.4; o.note = 'censure partielle'; if (m.flag) ev(t, 'censure_partielle', { id: m.id, who: m.legal || 'cc' }); }
        else { o.state = 'censure'; o.note = 'censure'; ev(t, 'censure_cc', { id: m.id, who: m.legal || 'cc' }); continue; }
      }
      // contestation organisée : mouvement de rue ou de grève, ou fronde d'une profession ou d'un secteur
      const cl = m.cline ? P.pol.clines[m.cline] : null;
      if (cl) {
        const pMove = clamp(cl.p * clamp(1.3 - apprLast / 75, 0.45, 1.15), 0, 0.95);
        if (rm.bern(pMove)) {
          const rue = cl.form === 'rue';
          const sev = (0.6 + 0.8 * rm.u()) * (rue ? 1 : P.pol.sevFronde);
          moveSev = Math.max(moveSev, sev); moves++; if (rue) movesRue++;
          if (rm.bern(clamp(cl.wd * (maj === 'rel' ? P.pol.wdRel : 1), 0, 0.95))) {
            o.state = 'retire'; o.note = rue ? 'retirée après un mouvement social' : 'retirée après une fronde';
            ev(t, 'mouvement_retrait', { id: m.id, sev, form: cl.form }); continue;
          }
          x *= rue ? P.pol.softRue : P.pol.softFronde; o.note = rue ? 'adoucie après un mouvement social' : 'adoucie après une fronde';
          ev(t, 'mouvement_maintien', { id: m.id, sev, form: cl.form });
        }
      }
      o.state = 'applique'; o.x = x; o.since = t;
      if (m.flag) ev(t, 'adopte', { id: m.id, x });
    }

    for (const o of M) if (o.state !== 'attente' && o.at === undefined) o.at = t; // année où le sort de la mesure s'est joué
    // ------------------------------------------------ leviers et lignes budgétaires de l'année
    const L = {};
    const fisc = {}; for (const c of FISC) fisc[c] = 0;
    // part des économies annoncées qui est réalisée cette année : elle règle les mesures que le candidat conditionne
    // à ses économies (champ tied)
    let saved = 0, gSave = 0, penCost = 0; // gSave : économies de fonctionnement en vigueur ; penCost : coût net des mesures de retraite (points de PIB)
    for (const o of M) {
      if (o.state !== 'applique' || o.m.tied) continue;
      const age = t - o.since + (o.since === 0 ? 0.5 : 1);
      const a = o.x * Math.min(half, clamp(age / Math.max(0.5, o.m.ramp ?? 1), 0, 1)) * (o.m.end && t - o.since > o.m.end - o.m.start ? 0 : 1);
      for (const ln of o.lines) if (ln.bn < 0 && ln.cat !== 'eu') saved -= a * ln.bn;
    }
    const realised = promisedTot > 0 ? clamp(saved / promisedTot, 0, 1) : 1;
    out.s.fin[t] = promisedTot > 0 ? 100 * realised : 0;
    for (const o of M) {
      if (o.state !== 'applique') continue;
      const age = t - o.since + (o.since === 0 ? 0.5 : 1);
      const ramp = Math.min(half, clamp(age / Math.max(0.5, o.m.ramp ?? 1), 0, 1)); // en 2027, une demi-année au plus
      const a = o.x * ramp;
      const live = o.m.end ? (t - o.since > o.m.end - o.m.start ? 0 : 1) : 1; // une mesure temporaire dure le temps prévu, à partir de son entrée en vigueur
      // une mesure conditionnée suit les économies réalisées, dans la version votée, quand la règle est tenue dans
      // ce monde ; sinon elle est votée en entier comme les autres
      const frac = o.m.tied && W.tiedHolds ? realised * o.x : a;
      for (const ln of o.lines) {
        fisc[ln.cat] += frac * live * ln.bn / gdp26 * 100; // % du PIB, coût positif
        if (ln.cat === 'g_cons' && ln.bn < 0 && !o.svc) gSave -= frac * live * ln.bn / gdp26 * 100;
        if (o.m.domain === 'retraites') penCost += frac * live * ln.bn / gdp26 * 100;
      }
      for (const [k, v] of Object.entries(o.m.lev || {})) L[k] = (L[k] || 0) + a * (k === 'natz' ? 1 : live) * v;
    }
    // défense et aide au développement : écart à la trajectoire de référence, financé sur le budget
    const defTarget = L.defense_target || 0;
    fisc.g_cons += 0.6 * defTarget; fisc.g_inv += 0.4 * defTarget;
    fisc.g_cons += L.oda_target || 0;

    // ------------------------------------------------ réaction budgétaire commune
    // La même règle pour tous les programmes, estimée sur les budgets français de 1991 à 2025
    // (scripts/calibrate_fiscal.mjs) : à partir du budget 2028, le solde structurel se redresse chaque année de phi
    // point par point de déficit de l'année précédente au-delà d'un seuil, et se relâche d'autant en deçà. Les
    // estimations ne distinguent ni le type de majorité ni la couleur du gouvernement. La trajectoire qu'un candidat
    // annonce ne lui vaut aucun effort supplémentaire (P.fisc.announceCredit = 0).
    let effort = 0;
    if (t >= 1 && !tech) {
      let anchor = E.frf_anchor, phi = E.frf_phi, capEff = P.fisc.reactCap;
      if (L.fiscal_rule) anchor -= E.rule_anchor * Math.min(1, L.fiscal_rule); // règle inscrite dans la Constitution
      const tg = target[t], has = tg !== null && tg !== undefined;
      if (has && P.fisc.announceCredit) anchor += P.fisc.announceCredit * (tg - anchor); // test de sensibilité
      // tant qu'il tient une annonce plus stricte que le seuil, un candidat n'est pas supposé relâcher l'effort
      const floor = has ? Math.min(anchor, tg) : anchor;
      if (inPlan) { phi = Math.max(phi, P.fisc.pivotReact); capEff = P.fisc.pivotCap; anchor = Math.min(anchor, P.fisc.pivotTarget); }
      if (def > anchor) effort = Math.min(capEff, phi * (def - anchor));
      else if (def < floor && !inPlan) effort = Math.max(-capEff, phi * (def - floor));
      if (effort !== 0) {
        adjCum += effort;
        const mx = effort > 0 && !inPlan ? mix : looseMix;
        for (const [c, shr] of Object.entries(mx)) adjCat[c] -= effort * shr; // un effort réduit le coût net de la catégorie
        // même hasard pour tous : U[5] dit si l'année est propice à un mouvement, U[6] en donne l'ampleur
        if (effort > 0.45 && U[5] < 0.25 * effort * clamp(1.3 - apprLast / 75, 0.45, 1.15)) {
          const sev = 0.5 + 0.7 * U[6]; moveSev = Math.max(moveSev, sev); moves++;
          ev(t, 'mouvement_rigueur', { sev });
        }
      }
    }
    for (const c of FISC) fisc[c] += adjCat[c];

    // ------------------------------------------------ effets structurels des leviers (lissés selon leur délai)
    const sh = {}; for (const k of SHIFT) sh[k] = 0;
    for (const lev of Object.keys(W.FX)) {
      const val = L[lev] || 0;
      const fx = W.FX[lev];
      for (let i = 0; i < fx.length; i++) {
        const key = lev + ':' + i;
        const prev = sm[key] || 0;
        if (val === 0 && prev === 0) continue;
        const f = fx[i];
        const a = f.lag <= 0 ? 1 : 1 - Math.exp(-1.6 / f.lag);
        const cur = prev + (val - prev) * a;
        sm[key] = cur;
        // effet passager : il s'efface à mesure que le levier dure (blocage des prix, Aparicio et Cavallo 2018)
        let keep = 1;
        if (f.fade) { const age = sm[key + ':âge'] || 0; keep = Math.exp(-age / f.fade); sm[key + ':âge'] = age + 1; }
        sh[f.on] += f.v * cur * keep;
      }
    }
    // effets d'offre et de répartition des lignes budgétaires, par point de PIB ; une baisse d'impôt est un coût positif
    const supFiscTarget = fisc.tax_biz * E.sup_tax_biz + fisc.cot * E.sup_cot + fisc.tax_top * E.sup_tax_top + fisc.g_inv * E.sup_g_inv
      + fisc.tax_hh * E.sup_tax_hh + fisc.cot_sal * E.sup_cot_sal + fisc.vat * E.sup_vat + fisc.sub_biz * E.sup_sub_biz
      + (fisc.g_cons + fisc.tr_mid + fisc.tr_low) * E.sup_spend;
    sm.supFisc = (sm.supFisc || 0) + (supFiscTarget - (sm.supFisc || 0)) * (1 - Math.exp(-1.6 / 6));
    sh.sup += sm.supFisc;
    const nairuFiscTarget = -fisc.cot * E.nairu_cot - fisc.tax_biz * E.nairu_tax_biz;
    sm.nairuFisc = (sm.nairuFisc || 0) + (nairuFiscTarget - (sm.nairuFisc || 0)) * (1 - Math.exp(-1.6 / 4));
    sh.nairu += sm.nairuFisc;
    sh.pov += -fisc.tr_low * E.pov_tr_low - fisc.tr_mid * E.pov_tr_mid - fisc.vat * E.pov_vat;
    sh.gini += -fisc.tr_low * E.gini_tr_low + fisc.tax_top * E.gini_tax_top - fisc.tr_mid * E.gini_tr_mid + fisc.tax_hh * E.gini_tax_hh;
    const priceVat = -fisc.vat * E.price_vat;
    sh.price += priceVat;
    // linéaire comme les autres effets : une hausse et une baisse de même ampleur ont des effets opposés
    sh.unc += -fisc.tax_top * E.unc_tax_top;
    sh.attract += fisc.tax_biz * E.attract_tax_biz + fisc.tax_top * E.attract_tax_top + fisc.cot * E.attract_cot;
    // Économies de fonctionnement sans levier de service, qu'elles viennent du programme ou de la réaction
    // budgétaire : même traitement. Personne ne sait quelle part se fait sans toucher aux services. Le monde tire
    // cette part (svc_cut : 0 = gains d'efficacité purs, 1 = le tarif des leviers health_invest, edu_invest et justice).
    gSave += Math.max(0, -adjCat.g_cons);
    for (const [k, v] of Object.entries(P.fisc.adjServices)) sh[k] += v * E.svc_cut * gSave;

    // ------------------------------------------------ incertitude et marchés
    const euGap = Math.max(0, S0.euRel - euRel);
    const instab = (maj === 'rel' ? 0.6 : maj === 'cohab' ? 0.9 : 0) - 0.6; // 2026 : pas de majorité
    const unc = sh.unc + E.unc_eu * euGap / 10 + instab + (inPlan ? 0.5 : 0) + 3 * W.stress[t];
    // nervosité des marchés : chocs mondiaux, incertitude, et au-delà de seuils de déficit et de dette
    stressState = clamp(0.55 * stressState + 0.45 * clamp(S0.stress + P.mkt.stressDebt * Math.max(0, debt - P.mkt.debtAt)
      + P.mkt.stressDef * Math.max(0, def - P.mkt.defAt) + P.mkt.stressUnc * unc + W.stress[t], 0, 1.5), 0, 1.5);
    const tense = clamp((stressState - S0.stress) / (1 - S0.stress), 0, 1); // 0 : régime calme de 2026 ; 1 : régime de crise de 2010-2014
    const legalConflict = L.eu_disobey > 0.3 || L.law_primacy > 0.5;
    const tpi = !tpiDenied && !(W.ecbStrict && (legalConflict || euRel <= P.mkt.tpiEuRel));
    const bD = E.spread_debt_calm + (E.spread_debt_stress - E.spread_debt_calm) * tense;
    const bB = E.spread_bal_calm + (E.spread_bal_stress - E.spread_bal_calm) * tense;
    const fund = Math.max(20, S0.spreadAnchor + bD * (debt - S0.debt) + bB * (def - S0.def) + E.spread_unc * unc + 60 * W.stress[t]);
    let newSpread = 0.45 * spread + 0.55 * fund + P.mkt.noise * (0.6 + stressState) * Z[0];
    // Plafond de l'écart de taux. Sans soutien : aucun avant le défaut. Avec le soutien de la BCE : autour de
    // P.mkt.tpiCap. Pendant un plan de rigueur, le plafond recule d'année en année, comme les écarts italien et
    // espagnol après l'été 2012.
    const cap2 = inPlan ? P.mkt.tpiCap - P.mkt.planGlide * (P.mkt.planYears - pivot) + 40 * Z[1]
      : tpi ? P.mkt.tpiCap + 40 * Z[1] : P.mkt.maxSpread;
    const tension = (x) => x > P.mkt.crisisAt || x - spread > P.mkt.crisisJump;
    if (tension(newSpread) && !tpi && !inPlan) newSpread += Math.abs(splitNormal(P.mkt.overshoot, Z[2])); // emballement sans filet
    newSpread = clamp(newSpread, 15, cap2);
    // la crise se juge sur l'écart de taux que le pays paie vraiment, une fois le soutien compté
    const bondCrisis = tension(newSpread);
    if (bondCrisis) {
      if (!sm.crisisPrev) {
        crisisCount++;
        ev(t, tpi || inPlan ? 'tension_marches_bce' : 'crise_obligataire', { spread: newSpread });
      }
      if (pivot === 0) {
        // l'exécutif engage un plan de rigueur, ou résiste une année de plus ; au-delà d'un seuil, le plan est imposé
        const forced = newSpread > P.mkt.forcedAt;
        if (U[4] < P.mkt.pPivot || forced) {
          pivot = P.mkt.planYears + 1; pivots++; tpiDenied = false; // le plan porte sur les planYears budgets suivants
          for (const o of M) if (o.state === 'applique' && o.net > 0.0012 * gdp26 && !o.cut) { o.cut = true; o.x *= 0.7; o.note = 'réduite pendant la rigueur'; }
          ev(t, forced ? 'plan_assistance' : 'tournant_rigueur', {});
        } else if (tpi) tpiDenied = true; // sans engagement budgétaire, la BCE ne renouvelle pas son soutien
      }
    }
    sm.crisisPrev = bondCrisis;
    const dSpread = (newSpread - spread) / 100;
    spread = newSpread;
    const y10 = W.bund[t] + spread / 100;

    // ------------------------------------------------ macroéconomie
    let impulse = 0;
    for (const c of FISC) impulse += (fisc[c] - prevFisc[c]) * (E['mult_' + c] || 0);
    const dUncOwn = unc - (sm.uncPrev ?? 0); sm.uncPrev = unc;
    const dUnc = dUncOwn - (ref.dUnc ? ref.dUnc[t] : dUncOwn); // comme pour les taux : seul l'écart au tendanciel agit
    const dBund = W.bund[t] - (t ? W.bund[t - 1] : P.world.bund0);
    // la hausse des taux déjà inscrite dans le tendanciel est comptée dans sa croissance : seul l'écart agit
    const dRate = dSpread + 0.5 * dBund - (ref.dRate ? ref.dRate[t] : dSpread + 0.5 * dBund);
    const gapPrev = gapDev;
    // deux persistances : celle des impulsions budgétaires, calée sur Mésange, et celle des autres chocs
    gapFisc = E.gap_rho_fisc * gapFisc + impulse + P.macro.lagImpulse * impulsePrev;
    gapOth = E.gap_rho * gapOth + E.beta_world * W.shock[t]
      - E.gap_unc * dUnc - E.gap_rate * dRate - P.pol.moveCost * moveSev + (bondCrisis ? -0.4 : 0) + P.macro.gSd * Z[3];
    gapDev = gapFisc + gapOth;
    impulsePrev = impulse;
    // potentiel : effets d'offre des mesures, cicatrices des crises, productivité, droits de douane, climat
    const supPolicy = sh.sup - E.sup_nairu * sh.nairu;
    sm.climCum = (sm.climCum || 0) + 0.03 * W.clim[t];
    const pot = supPolicy - W.scar[t] + W.ai[t] - 0.4 * (W.tariff[t] - P.world.tariff0) - sm.climCum;
    const g = ref.g[t] + (pot - potPrev) + (gapDev - gapPrev);
    potPrev = pot;
    gdp *= 1 + g / 100;
    uJobs = 0.75 * uJobs + (sh.jobs - prevShift.jobs);
    uDev = 0.5 * uDev + 0.5 * (sh.nairu - E.okun * gapDev) + P.macro.uSd * Z[4];
    const u = clamp(ref.u[t] + uDev + uJobs, 3.5, 16);
    const dPrice = sh.price - prevShift.price;
    const piGap = W.piDev[t] + W.energy[t] + E.phillips * gapPrev + dPrice + 0.35 * (W.tariff[t] - (t ? W.tariff[t - 1] : P.world.tariff0)) + P.macro.piSd * Z[5];
    const infl = clamp(ref.pi[t] + piGap, -1.5, 14);
    const gNom = g + ref.defl[t] + 0.7 * (piGap - 0.5 * W.energy[t]);

    // ------------------------------------------------ finances publiques
    let cost = 0; for (const c of FISC) cost += fisc[c];
    const one = W.oneoff[t] + (W.clim[t] >= 2 ? 0.08 * W.clim[t] : 0);
    // revenu des actifs nationalisés : un même rendement pour tous les programmes, sur le prix payé
    const natzInc = E.natz_return * (sm.natzPrev || 0) / gdp26 * 100;
    const pb = ref.pb[t] - cost + E.rev_sup * pot + E.cyc * gapDev - one + natzInc;
    const refi = clamp(P.fisc.refi + Math.max(0, def) / Math.max(60, debt), 0.08, 0.3);
    rEff += refi * (y10 - P.fisc.issueGap - rEff);
    const interest = rEff * debt / (1 + gNom / 100) / 100;
    def = -pb + interest;
    const natzBuy = Math.max(0, (L.natz || 0) - (sm.natzPrev || 0)) / gdp26 * 100; sm.natzPrev = Math.max(sm.natzPrev || 0, L.natz || 0);
    debt = debt / (1 + gNom / 100) + def + P.fisc.sfa + natzBuy;
    // dépense et prélèvements (% du PIB), en écart à la référence
    const spendDelta = fisc.g_cons + fisc.g_inv + fisc.tr_low + fisc.tr_mid + fisc.sub_biz + fisc.eu + fisc.eco;
    const taxDelta = -(fisc.tax_hh + fisc.cot_sal + fisc.tax_top + fisc.tax_biz + fisc.cot + fisc.vat);
    const spendR = ref.spend[t] + spendDelta + (interest - ref.interest[t]) - 0.45 * (gapDev + pot) + one;
    const taxR = ref.tax[t] + taxDelta + 0.1 * gapDev;
    // notation souveraine : crans perdus par rapport à 2026
    // les agences révisent leurs notes avec retard : la moitié de l'écart est comblée chaque année
    const notchRaw = (debt - S0.debt) / 12 + (def - S0.def) / 2.2 + (stressState - S0.stress) * 2.2 + (bondCrisis ? 1 : 0);
    sm.notchS = (sm.notchS || 0) + 0.5 * (notchRaw - (sm.notchS || 0));
    const notch = clamp(Math.round(sm.notchS), -2, 8);

    // ------------------------------------------------ ménages
    const hhFisc = fisc.tr_low + fisc.tr_mid + fisc.tax_hh + fisc.cot_sal + 0.6 * fisc.tax_top + 0.25 * fisc.g_cons + 0.3 * fisc.cot
      + fisc.vat * Math.min(1, E.price_vat / 1.6);
    const dHh = (hhFisc - (sm.hhPrev || 0)) * E.hh_gdp + (sh.hh - prevShift.hh); sm.hhPrev = hhFisc;
    // population : la tendance, plus l'effet des entrées que la politique migratoire ajoute ou retire (avec un an de délai)
    const popG0 = at(P.macro.popG, t);
    const popG = popG0 + P.macro.popImmig * S0.immig * prevShift.immig / 100;
    popIdx *= 1 + popG / 100; popRef *= 1 + popG0 / 100;
    const dppRef = E.pp_g * (ref.g[t] - popG0);
    const dpp = E.pp_g * (g - popG) + dHh - E.pp_infl * (piGap - (priceVat - (sm.priceVatPrev || 0))) + P.macro.ppSd * Z[6];
    sm.priceVatPrev = priceVat;
    pp *= 1 + dpp / 100;

    // ------------------------------------------------ société
    const du = u - uPrev, duRef = ref.u[t] - (t ? ref.u[t - 1] : S0.u); uPrev = u;
    pov = clamp(pov + E.pov_u * (du - duRef) + (sh.pov - prevShift.pov) - 0.03 * (dpp - dppRef) + P.soc.povSd * Z[7], 8, 26);
    gini = clamp(gini + 0.04 * (du - duRef) + (sh.gini - prevShift.gini) + P.soc.giniSd * Z[8], 22, 38);
    health = clamp(health + at(P.soc.healthTrend, t) + (sh.health - prevShift.health) + 0.5 * Z[9]
      - (W.lifeHit[t] < -0.3 ? 2 : 0) - (inPlan ? 0.5 : 0), 60, 140);
    edu = edu + P.soc.eduTrend + (sh.edu - prevShift.edu) + P.soc.eduSd * Z[10];
    housingDev += 0.4 * (sh.housing - 14 * (y10 - (ref.y10 ? ref.y10[t] : y10)) + 6 * gapDev - housingDev) + P.soc.housingSd * Z[11];
    housing = clamp(ref.housing[t] + housingDev, 120, 560);
    crime = clamp(crime * (1 + (P.soc.crimeTrend + E.crime_u * (du - duRef) + P.soc.crimeSd * Z[12]) / 100) * (1 + (sh.crime - prevShift.crime) / 100), 50, 180);
    // tués et blessés graves lors de missions de police : niveau de 2026, pente incertaine, doctrine et effectifs, mouvements de rue de l'année
    const polv = clamp(100 * (1 + W.E2.polv_trend / 100) ** (t + 1) * (1 + sh.polv / 100) * (1 + W.E2.polv_rue * moveSev) * Math.exp(P.soc.polvSd * W.Zp[t] - P.soc.polvSd ** 2 / 2), 30, 300);
    const immTarget = S0.immig * (1 + sh.immig / 100) * (1 + W.migr[t]) + P.soc.immTrend * t;
    immig = clamp(immig + 0.55 * (immTarget - immig) + S0.immig * 0.04 * Z[13], 60, 700);
    lifeExp += P.soc.lifeTrend + 0.012 * (health - (sm.healthPrev ?? 100) - at(P.soc.healthTrend, t)) + W.lifeHit[t] + (t && W.lifeHit[t - 1] < -0.3 ? 0.4 : 0) + 0.06 * Z[14];
    sm.healthPrev = health;
    prisonCap += 0.3 * ((L.prison || 0) - prisonCap); // les places annoncées se livrent lentement
    sm.prisonDrift = (sm.prisonDrift || 0) + at(P.soc.prisonDrift, t);
    const prison = clamp(S0.prisonOcc + (L.penal_severity || 0) * 9 - prisonCap * 1.55 + sm.prisonDrift + 1.5 * Z[15], 85, 215);

    // ------------------------------------------------ retraites et sols
    // solde du système : référence du COR, coût net des mesures de retraite en vigueur, chômage et population
    const retbal = ref.retbal[t] - penCost - E.retbal_u * (u - ref.u[t]) + E.retbal_pop * (popIdx / popRef - 1) * 100;
    const retage = ref.retage[t] + sh.retage;
    const land = Math.max(3, ref.land[t] + sh.land);

    // ------------------------------------------------ énergie et climat
    ghg = Math.max(120, ghg * (1 + (E.ghg_trend + E.ghg_gdp * (g - ref.g[t]) + P.env.ghgSd * Z[16]) / 100) + (sh.ghg - prevShift.ghg));
    elec = Math.max(55, elec * (1 + (P.env.elecTrend + 0.9 * Z[17]) / 100) * (1 + (sh.elec - prevShift.elec) / 100) * (1 + 0.05 * (W.energy[t] - (t ? 0.5 * W.energy[t - 1] : 0))));
    const lowc = ref.lowc[t] + sh.lowc;

    // ------------------------------------------------ institutions
    ldi = clamp(ldi + (sh.ldi - prevShift.ldi) + 0.3 * Z[18] - (bondCrisis ? 0.2 : 0), 30, 92);

    // ------------------------------------------------ international
    const defense = ref.defense[t] + defTarget - (inPlan ? 0.08 : 0);
    milCap += 0.28 * ((100 + (defense - S0.defense) * P.intl.milPerPt + sh.mil) - milCap);
    const oda = Math.max(0.1, S0.oda + (L.oda_target || 0) - (inPlan ? 0.03 : 0));
    // Procédure de déficit excessif : au-dessus de 3 % de déficit, l'effort structurel demandé est de P.intl.edpEffort
    // point par an. Tout l'effort compte, mesures du programme comprises ; le manquement est proportionnel à ce qui manque.
    const structEffort = costPrev - cost; costPrev = cost;
    const defBreach = def > 3 && t > 1 ? clamp((P.intl.edpEffort - structEffort) / P.intl.edpEffort, 0, 1) : 0;
    const euTarget = S0.euRel + sh.euRel + 5 * W.euMood[t] - 3 * defBreach - (bondCrisis && !tpi ? 6 : 0) + (W.ukr[t] === 'escalade' ? 3 : 0);
    euRel = clamp(euRel + 0.5 * (euTarget - euRel) + 2 * Z[19], 5, 98);
    if (euRel < P.intl.euConflictAt && (sm.euFlag || 0) < 1) { sm.euFlag = 1; ev(t, 'ue_manquement', {}); }
    if (euRel < P.intl.euCrisisAt && (sm.euFlag || 0) < 2) { sm.euFlag = 2; ev(t, 'ue_crise', {}); }
    if (euRel > P.intl.euLeadAt && !sm.euLead && t > 1) { sm.euLead = 1; ev(t, 'ue_initiative', {}); }
    const usW = W.us[t] === 'repli' ? -1 : 1;
    const relT = {
      US: S0.relUS + sh.relUS + (usW > 0 ? 12 : 0),
      CN: S0.relCN + sh.relCN,
      RU: S0.relRU + sh.relRU + (W.ukr[t] === 'paix' ? 8 : W.ukr[t] === 'escalade' ? -8 : 0),
      AF: S0.relAF + sh.relAF,
      DE: S0.relDE + sh.relDE + 4 * W.euMood[t] - 2 * defBreach,
    };
    let zi = 24; // cinq bruits propres aux relations bilatérales (colonnes 24 à 28)
    for (const k of Object.keys(rel)) rel[k] = clamp(rel[k] + 0.45 * (relT[k] - rel[k]) + 1.2 * Z[zi++], 2, 98);
    const ukrSupport = clamp(S0.ukr + sh.ukr - (inPlan ? 5 : 0), 0, 100);
    const gdpRel = (gdp / ref.gdp[t] - 1) * 100; // PIB en écart à la référence, %
    const inflTarget = S0.influence + P.intl.wEu * (euRel - S0.euRel) + P.intl.wMil * (milCap - 100) + P.intl.wOda * (oda - S0.oda) * 100
      + P.intl.wLdi * (ldi - S0.ldi) + P.intl.wGdp * gdpRel + sh.soft + P.intl.wNato * sh.nato - 0.6 * instab - (bondCrisis ? 2 : 0)
      + (usW < 0 ? P.intl.usRetreatBonus * (milCap - 100) / 10 : 0) + P.intl.wRel * ((rel.AF - S0.relAF) + (rel.DE - S0.relDE)) / 2;
    influence = clamp(influence + 0.4 * (inflTarget - influence) + 0.8 * Z[23], 10, 98);
    const attrT = S0.attract + sh.attract - 2.5 * unc - 0.08 * (spread - S0.spread) + 0.25 * (euRel - S0.euRel) - 0.15 * (elec - 100 - P.env.elecTrend * (t + 1))
      + 4 * (g - ref.g[t]);
    attract = clamp(attract + 0.45 * (attrT - attract) + 1.5 * Z[22], 20, 160);

    // ------------------------------------------------ popularité
    const base = term2 ? at(P.pol.apprPath2, t - 5) : at(P.pol.apprPath1, t);
    apprDev = P.pol.apprRho * apprDev + P.pol.apprPp * (dpp - dppRef) - P.pol.apprU * (du - duRef) - 3.2 * moveSev - (bondCrisis ? 4 : 0)
      + W.rally[t] - (t ? 0.5 * W.rally[t - 1] : 0) + P.pol.apprSd * Z[21];
    const appr = clamp(base + (pol.apprShift || 0) + apprDev + (maj === 'cohab' ? P.pol.cohabBonus : 0), 10, 72);
    apprLast = appr;
    if (pivot > 0) pivot--;

    // ------------------------------------------------ enregistrement
    const s = out.s;
    s.g[t] = g; s.gdp[t] = gdp; s.gdpcap[t] = gdp / popIdx * 100; s.u[t] = u; s.infl[t] = infl; s.pp[t] = pp; s.def[t] = def; s.debt[t] = debt;
    s.spread[t] = spread; s.y10[t] = y10; s.interest[t] = interest; s.spend[t] = spendR; s.tax[t] = taxR; s.notch[t] = notch;
    s.pov[t] = pov; s.gini[t] = gini; s.health[t] = health; s.edu[t] = edu; s.housing[t] = housing; s.crime[t] = crime; s.polv[t] = polv;
    s.immig[t] = immig; s.life[t] = lifeExp; s.prison[t] = prison; s.ghg[t] = ghg; s.elec[t] = elec; s.lowc[t] = lowc;
    s.retbal[t] = retbal; s.retage[t] = retage; s.land[t] = land;
    s.ldi[t] = ldi; s.appr[t] = appr; s.euRel[t] = euRel; s.defense[t] = defense; s.mil[t] = milCap; s.oda[t] = oda;
    s.influence[t] = influence; s.attract[t] = attract; s.relUS[t] = rel.US; s.relCN[t] = rel.CN; s.relRU[t] = rel.RU;
    s.relAF[t] = rel.AF; s.relDE[t] = rel.DE; s.ukr[t] = ukrSupport; s.adj[t] = adjCum; s.unrest[t] = moveSev;
    s.maj[t] = maj === 'abs' ? 2 : maj === 'rel' ? 1 : 0; s.gap[t] = gapDev; s.unc[t] = unc;
    let wDone = 0, wAll = 0;
    for (const o of M) { const wgt = 4 - o.m.prio; wAll += wgt; if (o.state === 'applique') wDone += wgt * o.x; }
    s.impl[t] = wAll ? 100 * wDone / wAll : 0;
    for (const c of FISC) prevFisc[c] = fisc[c];
    for (const k of SHIFT) prevShift[k] = sh[k];
    // jalons
    if (notch !== (sm.notchPrev ?? 0)) { ev(t, notch > (sm.notchPrev ?? 0) ? 'note_baisse' : 'note_hausse', { notch }); sm.notchPrev = notch; }
    if (g < -0.2 && sm.recFlag !== t - 1) ev(t, 'recession_france', { g });
    if (g < -0.2) sm.recFlag = t;
    if (u < 7 && !sm.u7) { sm.u7 = 1; ev(t, 'chomage_bas', { u }); }
    if (u > 10 && !sm.u10) { sm.u10 = 1; ev(t, 'chomage_haut', { u }); }
    if (def < 3 && !sm.d3) { sm.d3 = 1; ev(t, 'deficit_3', { def }); }
    if (debt > 130 && !sm.debt130) { sm.debt130 = 1; ev(t, 'dette_130', {}); }
    if (debt < S0.debt - 3 && !sm.debtDown) { sm.debtDown = 1; ev(t, 'dette_baisse', { debt }); }
  }

  out.measures = M.map((o) => ({ id: o.m.id, state: o.state, x: o.x, since: o.since === null ? null : Y0 + o.since, at: o.at === undefined ? null : Y0 + o.at, note: o.note }));
  out.sum = { pms, censures, dissolutions, moves, movesRue, pivots, crisisCount, reelect, adj: adjCum, school: W.school };
  return out;
}

// Tendanciel à législation constante : aucune mesure nouvelle, aucune réaction budgétaire tant que les marchés ne
// l'imposent pas, la situation politique de 2026 figée. C'est la convention des projections officielles (Cour des
// comptes, HCFP, Commission européenne, CBO) : un repère pour mesurer, pas une prévision ni un sixième candidat.
export function referenceProgramme(P) {
  return { id: 'ref', name: 'Tendanciel à législation constante', technical: true, measures: [], politics: P.refPolitics, fiscal: { announced: [] } };
}

// Second repère technique : aucune mesure, mais la réaction budgétaire que le moteur prête à tout gouvernement et la
// vie politique commune. Il montre ce que les cinq programmes doivent à cette réaction, que le tendanciel n'a pas.
export function emptyProgramme(P) {
  return { id: 'vide', name: 'Aucune mesure, réaction budgétaire commune', measures: [], politics: { ...P.refPolitics, maj: { ...P.pol.maj2 } }, fiscal: { announced: [] } };
}

// Complète le tendanciel : PIB en indice, charge d'intérêts, déficit, dette et taux calculés par le moteur sans aléa.
export function prepare(P) {
  let g = 100;
  P.ref.gdp = P.ref.g.map((x) => (g *= 1 + x / 100));
  P.ref.interest = zeros(); P.ref.dRate = null; P.ref.dUnc = null; P.ref.y10 = null;
  const d = deterministicReference(P);
  P.ref.interest = d.s.interest.slice(); P.ref.def = d.s.def.slice(); P.ref.debt = d.s.debt.slice();
  P.ref.spread = d.s.spread.slice(); P.ref.pp = d.s.pp.slice(); P.ref.y10 = d.s.y10.slice();
  // variation de taux déjà contenue dans le tendanciel (écart de taux, et moitié de la variation du taux allemand)
  const bund = d.world.bund;
  P.ref.dRate = YEARS.map((_, t) => (d.s.spread[t] - (t ? d.s.spread[t - 1] : P.start.spread)) / 100 + 0.5 * (bund[t] - (t ? bund[t - 1] : P.world.bund0)));
  P.ref.dUnc = YEARS.map((_, t) => d.s.unc[t] - (t ? d.s.unc[t - 1] : 0));
  return P;
}

// Trajectoire sans aléa ni mesure : sert à vérifier que le moteur rend le tendanciel.
export function deterministicReference(P) {
  const W = genWorld(P, 'déterministe');
  for (const k of ['shock', 'scar', 'energy', 'oneoff', 'migr', 'stress', 'rally', 'lifeHit', 'clim', 'ai', 'piDev']) W[k] = zeros();
  W.bund = YEARS.map((_, t) => P.world.bundMean + (P.world.bund0 - P.world.bundMean) * P.world.bundRho ** (t + 1));
  W.tariff = zeros().map(() => P.world.tariff0); W.euMood = zeros(); W.ukr = zeros().map(() => 'guerre'); W.us = zeros().map(() => 'repli');
  W.Z = W.Z.map((z) => z.map(() => 0)); W.U = W.U.map((u) => u.map(() => 0.45)); W.ecbStrict = true;
  for (const [k, v] of Object.entries(P.elast)) W.E[k] = v.r[1];
  for (const [k, v] of Object.entries(P.elast2 || {})) W.E2[k] = v.r[1];
  W.Zp = zeros();
  return simulate(P, referenceProgramme(P), 'déterministe', W);
}
