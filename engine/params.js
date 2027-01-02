// Deux mandats : paramètres du modèle.
// Chaque fourchette [bas, centre, haut] se lit comme les 5e, 50e et 95e centiles du tirage.
// Les sources sont dans research/contexte/*.md et engine/calibration.json (estimations sur données publiques).
// k = +1 : la valeur monte dans un monde « de la demande » (multiplicateurs forts, offre peu réactive) ;
// k = -1 : elle monte dans un monde « de l'offre ». m = +1 : elle monte quand les marchés sont nerveux.

const R = (lo, c, hi, o = {}) => ({ r: [lo, c, hi], ...o });
const fx = (on, lo, c, hi, lag = 0, o = {}) => ({ on, r: [lo, c, hi], lag, ...o });

export const P = {
  version: '2026-12-30',

  // ---------------------------------------------------------------- point de départ, fin 2026
  // Banque de France (18/12/2026), HCFP avis 2026-7, Insee, Citepa, SSMSI, V-Dem, Brand Finance.
  start: {
    gdpBn: 3049, u: 8.3, debt: 119.6, def: 5.4, interest: 2.7, rEff: 2.3, spread: 142, spreadAnchor: 133, y10: 4.66,
    stress: 0.35, spend: 57.2, tax: 43.9,
    pov: 15.4, gini: 30.2, edu: 458, housing: 320, immig: 377, lifeExp: 83.1, prisonOcc: 144.3,
    ghg: 349.4, lowc: 521, ldi: 80, euRel: 62, defense: 2.21, oda: 0.37, influence: 65.8, attract: 100,
    retage: 63.29, retbal: -0.16, land: 15.1,
    relUS: 55, relCN: 50, relRU: 15, relAF: 45, relDE: 60, ukr: 60,
  },

  // ---------------------------------------------------------------- tendanciel à législation constante
  // Lois en vigueur et programmations votées ; les objectifs sans moyens votés n'en font pas partie (research/audit/couverture.md).
  // Croissance, chômage, inflation : Banque de France jusqu'en 2029, puis COR (rapport 2026).
  // Solde primaire : HCFP et Banque de France jusqu'en 2027, HCSP ensuite. La charge d'intérêts et la dette sont calculées.
  ref: {
    g: [0.5, 1.0, 1.2, 1.35, 1.36, 1.31, 1.28, 1.03, 1.03, 0.95, 0.88],
    u: [8.4, 8.3, 8.0, 7.79, 7.63, 7.48, 7.32, 7.27, 7.23, 7.18, 7.14],
    pi: [2.9, 2.1, 1.8, 1.85, 1.85, 1.85, 1.85, 1.85, 1.85, 1.85, 1.85],
    defl: [2.3, 1.7, 1.75, 1.75, 1.75, 1.75, 1.75, 1.75, 1.75, 1.75, 1.75],
    // mises en chantier, milliers : rechute de 2027 (prévision de la FFB), puis retour au niveau de 2026, hypothèse sans source officielle
    housing: [275, 290, 305, 315, 320, 320, 320, 320, 320, 320, 320],
    lowc: [530, 534, 538.5, 543, 550, 557, 564, 571, 578, 585, 592], // production bas-carbone, TWh (RTE, 521 TWh en 2025, scénario R1)
    pb: [-2.4, -2.4, -2.27, -2.24, -2.23, -2.23, -2.22, -2.21, -2.2, -2.25, -2.31],
    spend: [57.0, 57.1, 57.2, 57.3, 57.3, 57.4, 57.4, 57.5, 57.5, 57.6, 57.7],
    tax: [44.2, 44.2, 44.2, 44.2, 44.2, 44.2, 44.2, 44.2, 44.2, 44.2, 44.2],
    // loi de programmation actualisée (août 2026) : 2,4 % en 2027, 2,5 % dès 2028 ; plancher prolongé après 2030, hypothèse
    defense: [2.4, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5, 2.5],
    // Conseil d'orientation des retraites, rapport de juin 2026 : solde du système (% du PIB) et âge conjoncturel de départ
    retbal: [-0.224, -0.239, -0.172, -0.199, -0.244, -0.262, -0.273, -0.34, -0.383, -0.428, -0.487],
    retage: [63.44, 63.61, 63.78, 63.94, 64.08, 64.18, 64.26, 64.29, 64.32, 64.35, 64.4],
    // consommation d'espaces naturels, agricoles et forestiers, milliers d'hectares par an : de 15,1 (2024, Cerema)
    // vers le milieu entre la tendance et le plafond légal de 6,8 ; hypothèse, la loi ne dit pas comment elle sera tenue
    land: [13.5, 12.8, 12.1, 11.5, 11.0, 10.5, 10.5, 10.5, 10.5, 10.5, 10.5],
    world: [103.3, 106.6, 110.0, 113.5, 117.2, 121.0, 124.8, 128.8, 132.9, 137.2, 141.6], // PIB mondial, 2026 = 100 (3,2 % par an)
  },

  // popG : croissance de la population, scénario central de l'Insee (projections de 2026), % par an
  // uSd : aléa propre du chômage. 0,41 rend l'écart type résiduel de la loi d'Okun estimée sur la France (0,47 point par an,
  // engine/calibration.json) compte tenu de la persistance de 0,5 ; l'ancienne valeur de 0,22 donnait à cinq ans une fourchette
  // plus étroite que l'histoire des pays avancés (research/audit/couverture-panel.md).
  macro: { gSd: 0.38, uSd: 0.41, piSd: 0.3, ppSd: 0.45, popG: [0.17, 0.11, 0.10, 0.09, 0.08, 0.06, 0.05, 0.04, 0.02, 0.01, 0.0], lagImpulse: 0.45,
    // point de population par an et par millier de premiers titres en plus ou en moins : solde migratoire de
    // 152 000 personnes pour 337 000 premiers titres en 2024 (Insee, ministère de l'Intérieur), population de 68,6 millions
    popImmig: 0.00066 },
  fisc: {
    refi: 0.118, issueGap: 1.35, sfa: 0.3, yieldLoad: 0.5,
    // Réaction budgétaire commune à tous les programmes (engine/calibration-fiscal.json). La pente et le seuil sont
    // tirés par monde (elast.frf_phi, elast.frf_anchor) ; reactCap borne l'effort d'une année, en points de PIB.
    reactCap: 1.2, pivotReact: 0.45, pivotCap: 1.5, pivotTarget: 3,
    // composition de la réaction, la même pour tous : 65 % de recettes et 35 % de dépenses, comme les consolidations
    // françaises de 2011-2013 et de 2025-2026 (Cour des comptes 2017, FMI 2026 ; research/audit/finances-publiques.md)
    adjMix: { g_cons: 0.15, tr_mid: 0.2, tax_hh: 0.4, tax_biz: 0.25 },
    // effet plein sur les services d'un point de PIB d'économies de fonctionnement sans levier de service : part de la
    // santé (18 %), de l'éducation (23 %) et de la sécurité-justice (8 %) dans ces dépenses, au tarif des leviers.
    // Le monde en retient une part tirée entre 0 et 1 (elast.svc_cut).
    adjServices: { health: -1.9, edu: -1.75, crime: 1.0 },
    // tests de sensibilité (scripts/audit.mjs) : crédit accordé à la trajectoire annoncée, composition propre au programme
    announceCredit: 0, ownMix: false,
  },

  // ---------------------------------------------------------------- marchés
  mkt: { noise: 20, crisisAt: 250, crisisJump: 105, tpiCap: 300, tpiEuRel: 42, overshoot: [40, 110, 260], pPivot: 0.8, planYears: 3, planGlide: 50, pEcbStrict: 0.67,
    stressDebt: 0.008, debtAt: 130, stressDef: 0.05, defAt: 6, stressUnc: 0.07, maxSpread: 650, forcedAt: 480 },

  // ---------------------------------------------------------------- politique
  pol: {
    // part du programme tentée chaque année selon la priorité de la mesure (1, 2, 3)
    pTry: [0.55, 0.25, 0.12], pPassAbs: 0.91, secondTerm: 0.5, cohabCap: 0.12, xAbs: 0.88, xRel: 0.62, refBase: 0.45,
    moveCost: 0.12, pDissolCohab: 0.2,
    // Contestation d'une mesure tentée, selon son type (champ cline de la mesure, docs/format-programme.md) :
    // p, probabilité qu'une contestation organisée suive ; wd, part de retraits quand elle a lieu ; form, mouvement de
    // rue ou de grève, ou fronde d'une profession, d'un secteur, du patronat. Fréquences relevées sur 69 épisodes
    // de 1981 à 2026 (research/audit/politique.md). Le barème ne regarde ni le candidat ni l'orientation de la mesure.
    clines: [null,
      { p: 0.7, wd: 0.4, form: 'rue' }, //  1 âge légal de la retraite, durée de cotisation
      { p: 0.6, wd: 0.8, form: 'rue' }, //  2 financement ou statut de l'école privée, dans un sens ou dans l'autre
      { p: 0.5, wd: 0.6, form: 'rue' }, //  3 carburants, écotaxe, taxe carbone
      { p: 0.5, wd: 0.5, form: 'rue' }, //  4 baisse ou gel des pensions
      { p: 0.5, wd: 0.3, form: 'rue' }, //  5 plus de 150 000 postes publics, fin du statut
      { p: 0.4, wd: 0.5, form: 'rue' }, //  6 droit et durée du travail, jours fériés
      { p: 0.4, wd: 0.2, form: 'fronde' }, //  7 revenu, installation ou monopole d'une profession organisée
      { p: 0.4, wd: 0.5, form: 'rue' }, //  8 normes agricoles, pesticides, chasse
      { p: 0.4, wd: 0.2, form: 'rue' }, //  9 contrainte générale sur les automobilistes
      { p: 0.3, wd: 0.1, form: 'fronde' }, // 10 impôt visant entrepreneurs, épargnants, patrimoine, très hauts revenus
      { p: 0.3, wd: 0.4, form: 'fronde' }, // 11 encadrement des prix, des marges ou des loyers
      { p: 0.3, wd: 0.4, form: 'rue' }, // 12 réforme de société clivante
      { p: 0.3, wd: 0.3, form: 'fronde' }, // 13 assouplissement contesté de normes environnementales, grand projet
      { p: 0.3, wd: 0.3, form: 'fronde' }, // 14 doctrine ou unités de police
      { p: 0.3, wd: 0.4, form: 'rue' }, // 15 assurance chômage, immigration restrictive, école et université, privatisation
      { p: 0.15, wd: 0.2, form: 'fronde' }, // 16 autre mesure aux opposants organisés, sans précédent de mouvement de masse
    ],
    // après la rue, 12 lois maintenues sur 19 le sont intactes ; après une fronde, 2 sur 17 : coefficient moyen de la
    // mesure adoptée. sevFronde : une fronde ne coûte ni grève ni blocage. wdRel : retraits plus fréquents sans majorité absolue.
    softRue: 0.78, softFronde: 0.65, sevFronde: 0.35, wdRel: 1.3,
    // réélection : logistique de la popularité de fin de mandat, ajustée sur les six sortants de 1981 à 2022
    reelectAt: 41, reelectScale: 6, reelectBounds: [0.05, 0.95],
    // vote sous majorité relative selon le nombre de familles politiques qui ont défendu ce type de mesure depuis 2017
    // (champ fam de la mesure, de 1 à 5) : une promesse partagée par un autre parti est plus souvent tenue
    // (Thomson et al., 2017)
    consFam: [null, 0.6, 1, 1.2, 1.3, 1.3],
    // popularité moyenne en fin d'année civile, sept mandats de la Ve République (research/contexte/politique-institutions.md)
    apprPath1: [48, 38.5, 39, 36, 37.5], apprPath2: [44, 37, 35.5, 34, 34.5, 35],
    apprPp: 1.6, apprU: 2.2, apprRho: 0.55, apprSd: 3.2, cohabBonus: 9,
    // législatives à partir de 2032 : la même loterie pour tous, moyenne des cinq loteries de 2027 (engine/candidates.js)
    maj2: { abs: 0.344, rel: 0.446, cohab: 0.21 },
    // chance qu'une règle de partage annoncée (champ tied) soit tenue : aucune mesure ne permet de trancher
    pTied: 0.5,
  },

  // ---------------------------------------------------------------- société, environnement
  soc: {
    povSd: 0.3, giniSd: 0.3, crimeTrend: 0.5, crimeSd: 2.2, polvSd: 0.1, immTrend: 0, eduTrend: -0.3, eduSd: 1.2,
    // densité standardisée de médecins généralistes (DREES, projections d'octobre 2026) : stable jusqu'en 2030,
    // puis 111 en 2037 pour 100 en 2026 ; série lissée, la source publie des valeurs arrondies
    healthTrend: [-0.4, -0.2, 0.3, 0.3, 1.0, 1.1, 1.4, 1.5, 1.6, 2.2, 2.4],
    // occupation des prisons : +30 points de 2022 à 2026, 6 111 places livrées sur 15 000 ; dérive annuelle, hypothèse
    prisonDrift: [2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1],
    lifeTrend: 0.12, housingSd: 10,
  },
  env: { ghgSd: 1.9, elecTrend: 0.6 },

  // ---------------------------------------------------------------- international
  intl: {
    milPerPt: 22, wEu: 0.14, wMil: 0.1, wOda: 0.05, wLdi: 0.35, wGdp: 0.25, wNato: 0.12, wRel: 0.06, usRetreatBonus: 0.6,
    edpEffort: 0.5, // effort structurel annuel demandé sous procédure de déficit excessif, en points de PIB
    euConflictAt: 45, euCrisisAt: 30, euLeadAt: 76,
  },

  // ---------------------------------------------------------------- le monde (research/contexte/monde-2027-2037.md)
  world: {
    // 2027-2028 : quatre scénarios énergie de la BCE (poids proposés 25/45/20/10) ; écarts au scénario central
    energyScen: {
      favorable: { p: 0.25, g: [0.2, 0.2], pi: [-0.4, -0.2] },
      central: { p: 0.45, g: [0, 0], pi: [0, 0] },
      adverse: { p: 0.2, g: [-0.6, 0.2], pi: [0.6, 0.5] },
      severe: { p: 0.1, g: [-1.3, -0.1], pi: [3.5, 1.6] },
    },
    cycleRho: 0.3, cycleSd: 0.6,
    pFinCrisis: 0.02, finCrisisDepth: [1.5, 3.5, 5.5],
    pPandemic: 0.02, pandemicDepth: [1.5, 4.0, 7.4],
    pRecession: 0.035, recessionDepth: [0.8, 1.7, 3.0],
    pEnergy: 0.09, energyInfl: [0.6, 1.6, 3.5],
    pTaiwan: 0.03, taiwanWarShare: 0.4, taiwanBlockade: [0.8, 2.0, 3.5], taiwanWar: [3.0, 5.5, 10.9],
    pBoom: 0.08, boomSize: [0.3, 0.7, 1.2],
    pClimate0: 0.2, pClimateTrend: 0.012, climateKinds: { canicule: 0.45, secheresse: 0.2, inondations: 0.25, incendies: 0.1 },
    pTerror: 0.08, pMigrCrisis: 0.04, migrShock: [0.1, 0.22, 0.4],
    aiBoost: [-0.1, 0.1, 0.6],
    bund0: 3.27, bundMean: 3.0, bundRho: 0.82, bundSd: 0.42,
    piRho: 0.45, piSd: 0.4,
    us0: 'repli', pDem2028: 0.68, pAlt2032IfChanged: 0.4, pAlt2032IfNot: 0.75, pAlt2036: 0.58,
    tariff0: 0.4,
    ukr0: 'guerre',
    ukrMarkov: {
      guerre: { guerre: 0.72, cessez: 0.25, escalade: 0.03 },
      cessez: { cessez: 0.8, paix: 0.12, guerre: 0.08 },
      paix: { paix: 0.95, guerre: 0.05 },
      escalade: { escalade: 0.3, cessez: 0.5, guerre: 0.2 },
    },
    euMood0: 0.1,
  },

  // ---------------------------------------------------------------- élasticités (research/contexte/elasticites.md)
  // paramètres ajoutés le 2 janvier 2027, tirés dans une suite à part (voir genWorld)
  // polv_rue : hausse des tués et blessés graves par unité de sévérité d'un mouvement de rue. En 2023 (retraites, émeutes de
  // l'été), 43 déclarations de l'IGPN relèvent du maintien de l'ordre ou des violences urbaines, contre 10 en 2024.
  // polv_trend : pente annuelle en %, commune aux cinq. Les sources ne s'accordent pas : stable selon l'IGPN de 2021 à 2023,
  // en hausse selon la base indépendante de Basta! (39 morts en 2022, plus de 65 en 2024, police et gendarmerie).
  elast2: { polv_rue: R(0.1, 0.3, 0.6), polv_trend: R(-1, 1, 4) },
  elast: {
    // multiplicateurs de première année, par point de PIB de mesure (FIPECO, Mésange, OFCE)
    mult_g_cons: R(0.4, 0.78, 1.5, { k: 1 }), mult_g_inv: R(0.7, 1.1, 1.8, { k: 1 }), mult_tr_low: R(0.5, 0.8, 1.1, { k: 1 }),
    mult_tr_mid: R(0.3, 0.6, 0.9, { k: 1 }), mult_tax_hh: R(0.2, 0.5, 1.0, { k: 1 }), mult_cot_sal: R(0.2, 0.5, 1.0, { k: 1 }),
    mult_tax_top: R(0, 0.2, 0.5, { k: 1 }), mult_tax_biz: R(0.1, 0.2, 0.4), mult_cot: R(0.1, 0.2, 0.5), mult_vat: R(0.15, 0.4, 0.8, { k: 1 }),
    mult_sub_biz: R(0.1, 0.3, 0.6), mult_eu: R(0, 0, 0), mult_eco: R(0.2, 0.5, 0.9, { k: 1 }),
    gap_rho: R(0.7, 0.82, 0.9, { k: 1, max: 0.93 }),
    // persistance propre aux impulsions budgétaires, calée sur les variantes de Mésange (0,78 la première année,
    // 1,06 la deuxième, 0,78 la sixième pour un point de PIB de dépense) ; plus courte dans les mondes d'offre
    gap_rho_fisc: R(0.75, 0.9, 0.95, { k: 1, max: 0.96 }),
    // effets d'offre des lignes budgétaires, en % de PIB potentiel par point de PIB, à long terme
    sup_tax_biz: R(0, 0.25, 0.6, { k: -1 }), sup_cot: R(0.1, 0.6, 1.0, { k: -1 }), sup_tax_top: R(0, 0.1, 0.4, { k: -1 }),
    sup_tax_hh: R(0, 0.25, 0.6, { k: -1 }), sup_cot_sal: R(0, 0.25, 0.6, { k: -1 }), sup_vat: R(0, 0.25, 0.6, { k: -1 }), sup_g_inv: R(0.1, 0.4, 0.9, { k: 1 }),
    sup_sub_biz: R(0, 0.15, 0.4), sup_spend: R(-0.05, 0.02, 0.1, { k: 1 }),
    nairu_cot: R(0.1, 0.35, 0.8, { k: -1 }), nairu_tax_biz: R(0, 0.05, 0.15, { k: -1 }),
    // répartition
    pov_tr_low: R(0.4, 0.9, 1.5), pov_tr_mid: R(0.05, 0.2, 0.4), pov_vat: R(0, 0.05, 0.15),
    gini_tr_low: R(0.4, 0.8, 1.2), gini_tax_top: R(0.2, 0.4, 0.7), gini_tr_mid: R(0, 0.15, 0.3), gini_tax_hh: R(-0.1, 0.05, 0.2),
    price_vat: R(0.25, 0.8, 1.5), // % sur le niveau des prix par point de PIB de TVA (répercussion de 13 à 90 %)
    unc_tax_top: R(0, 0.5, 1.5, { k: -1 }), attract_tax_biz: R(1, 4, 8), attract_tax_top: R(0.5, 3, 7), attract_cot: R(0.5, 2, 4),
    // marchés (panel zone euro 1999-2025, engine/calibration.json ; France Stratégie : environ 3 pb par point de dette)
    spread_debt_calm: R(0.7, 1.5, 3.5, { m: 1 }), spread_debt_stress: R(4, 6.3, 10, { m: 1 }),
    spread_bal_calm: R(2.5, 5, 8, { m: 1 }), spread_bal_stress: R(15, 25, 35, { m: 1 }), spread_unc: R(4, 10, 20, { m: 1 }),
    unc_eu: R(0.3, 0.8, 1.6), gap_unc: R(0.08, 0.2, 0.35), gap_rate: R(0.1, 0.25, 0.45),
    beta_world: R(0.75, 0.9, 1.05), okun: R(0.25, 0.4, 0.55), phillips: R(0.05, 0.15, 0.3),
    sup_nairu: R(0.4, 0.6, 0.8), rev_sup: R(0.25, 0.4, 0.55), cyc: R(0.5, 0.57, 0.6),
    hh_gdp: R(1.4, 1.55, 1.7), pp_g: R(0.6, 0.8, 1.0), pp_infl: R(0.1, 0.25, 0.45),
    pov_u: R(0.08, 0.15, 0.25), crime_u: R(0, 0.4, 1.0),
    // solde des retraites : variantes du COR (deux points de chômage, 0,17 point de PIB ; solde migratoire, 0,25 point pour 0,8 % de population)
    retbal_u: R(0.05, 0.085, 0.12), retbal_pop: R(0.2, 0.31, 0.42),
    ghg_trend: R(-3.2, -2.1, -1.0), ghg_gdp: R(0.4, 0.76, 1.0),
    // réaction budgétaire : pente et seuil estimés sur la France, 1991-2025 (bootstrap, 5e, 50e et 95e centiles)
    frf_phi: R(0.14, 0.28, 0.42), frf_anchor: R(2.9, 3.7, 4.4),
    // une règle constitutionnelle abaisse le seuil de réaction ; l'effet mesuré des règles s'affaiblit quand on corrige
    // le biais de sélection (Heinemann, Moessinger et Yeter 2018), d'où une borne basse à zéro
    rule_anchor: R(0, 0.4, 1.5),
    // part des économies de fonctionnement non détaillées qui se retrouve dans les services (santé, école, sécurité) :
    // de zéro (gains d'efficacité) à un (le tarif des leviers budgétaires) ; plus forte dans les mondes de demande
    svc_cut: R(0, 0.5, 1.0, { k: 1, min: 0 }),
    // revenu annuel d'un actif nationalisé, en part du prix payé : du rendement du portefeuille de l'État
    // actionnaire à celui d'une concession d'autoroutes
    natz_return: R(0.02, 0.05, 0.09),
  },

  // ---------------------------------------------------------------- catégories budgétaires
  fiscCats: {
    g_cons: 'Fonctionnement et rémunérations publiques', g_inv: 'Investissement public',
    tr_low: 'Transferts ciblés sur les ménages modestes', tr_mid: 'Transferts larges (retraites, famille, santé)',
    tax_hh: 'Impôts des ménages à assiette large', cot_sal: 'Cotisations et CSG des salariés',
    tax_top: 'Impôts sur hauts revenus, patrimoines, successions', tax_biz: 'Impôts des entreprises',
    cot: 'Cotisations employeurs', vat: 'TVA et taxes sur la consommation', sub_biz: 'Aides aux entreprises',
    eu: 'Contribution au budget européen', eco: 'Économies de gestion et lutte contre la fraude',
  },

  // ---------------------------------------------------------------- leviers structurels
  // Chaque mesure d'un programme règle un ou plusieurs leviers. Les effets valent pour une unité de levier.
  levers: {
    ret_age: { label: 'Âge légal de départ', unit: 'années par rapport à la loi en vigueur (64 ans atteints en 2033)', fx: [fx('sup', 0.3, 0.6, 0.95, 6), fx('nairu', -0.35, 0, 0.4, 3), fx('retage', 0.4, 0.6, 0.8, 3)] },
    work_time: { label: 'Durée du travail', unit: '% d\'heures travaillées en plus par salarié', fx: [fx('sup', 0, 0.4, 0.8, 4, { k: -1 })] },
    smic: { label: 'SMIC', unit: '% de hausse réelle au-delà de la revalorisation légale', fx: [fx('nairu', 0.005, 0.035, 0.1, 3, { k: -1 }), fx('hh', 0.03, 0.07, 0.11), fx('price', 0.01, 0.04, 0.08, 1), fx('pov', -0.06, -0.03, 0), fx('gini', -0.07, -0.04, -0.01)] },
    wage_index: { label: 'Indexation des salaires sur les prix', unit: 'indice 0 à 1', fx: [fx('hh', 0, 0.5, 1.0), fx('price', 0.1, 0.5, 1.2, 2), fx('nairu', 0, 0.15, 0.4, 3, { k: -1 })] },
    ui_tighten: { label: 'Durcissement de l\'assurance chômage', unit: 'indice 0 à 1', fx: [fx('nairu', -0.5, -0.25, 0, 3, { k: 1 }), fx('pov', 0.05, 0.25, 0.5, 1)] },
    labor_flex: { label: 'Assouplissement du droit du travail', unit: 'indice 0 à 1', fx: [fx('nairu', -0.9, -0.4, 0, 5, { k: 1 }), fx('gini', 0, 0.3, 0.6, 4), fx('attract', 0, 3, 6, 2)] },
    public_jobs: { label: 'Emplois publics', unit: 'milliers de postes nets', fx: [fx('jobs', -0.003, -0.0015, 0.0005, 0, { k: -1 })] },
    job_guarantee: { label: 'Emplois aidés ou garantis', unit: 'milliers d\'emplois', fx: [fx('jobs', -0.003, -0.0018, 0, 0, { k: -1 })] },
    dereg: { label: 'Simplification et concurrence', unit: 'indice 0 à 1', fx: [fx('sup', 0, 0.9, 2.0, 7, { k: -1 }), fx('attract', 1, 5, 9, 3)] },
    price_freeze: { label: 'Blocage ou encadrement des prix', unit: 'indice 0 à 1', fx: [fx('price', -2.5, -0.6, 0, 0, { fade: 3 }), fx('sup', -0.5, -0.15, 0, 3, { k: 1 }), fx('hh', 0, 0.3, 0.6), fx('unc', 0, 0.4, 1.0)] },
    protection: { label: 'Protection commerciale unilatérale', unit: 'indice 0 à 1', fx: [fx('price', 0.1, 0.6, 1.3, 2), fx('sup', -1.5, -0.6, 0, 5, { k: 1 }), fx('euRel', -20, -12, -5, 2), fx('attract', -10, -5, -1, 2), fx('relCN', -9, -5, -1, 2)] },
    trade_open: { label: 'Ouverture commerciale', unit: '-1 (refus des accords) à +1 (nouveaux accords)', fx: [fx('sup', 0, 0.15, 0.4, 6, { k: -1 }), fx('soft', 0, 0.5, 1.2, 3)] },
    eu_stance: { label: 'Orientation européenne', unit: '-1 (Europe des nations) à +1 (fédéralisme)', fx: [fx('euRel', 5, 10, 15, 2), fx('relDE', 3, 7, 11, 2), fx('soft', 0, 1.5, 3, 3)] },
    eu_disobey: { label: 'Désobéissance aux règles européennes', unit: 'indice 0 à 1', fx: [fx('euRel', -32, -22, -12, 1), fx('unc', 0.8, 2.2, 4.5, 1, { m: 1 }), fx('relDE', -20, -12, -5, 2), fx('attract', -15, -8, -2, 2), fx('soft', -4, -2, 0, 3)] },
    law_primacy: { label: 'Primauté du droit national sur le droit de l\'Union', unit: '0 ou 1', fx: [fx('euRel', -30, -20, -10, 1), fx('unc', 0.5, 1.5, 3.5, 1, { m: 1 }), fx('ldi', -5, -2, 0, 2), fx('attract', -10, -5, -1, 2)] },
    eu_budget_cut: { label: 'Baisse unilatérale de la contribution européenne', unit: 'Md€ par an', fx: [fx('euRel', -3, -1.5, -0.5, 1)] },
    elec_market: { label: 'Sortie des règles européennes de prix de l\'électricité', unit: 'indice 0 à 1', fx: [fx('elec', -25, -12, 0, 2), fx('euRel', -14, -7, -2, 2), fx('hh', 0, 0.15, 0.3, 2)] },
    immig_restrict: { label: 'Restriction de l\'immigration légale', unit: 'indice 0 à 1 (1 = entrées divisées par deux)', fx: [fx('immig', -55, -45, -30, 2), fx('sup', -2.0, -1.1, -0.3, 8), fx('relAF', -12, -6, -1, 2), fx('soft', -3, -1.5, 0, 3)] },
    regularize: { label: 'Régularisations', unit: 'milliers de personnes', fx: [fx('sup', 0, 0.0003, 0.0008, 3)] },
    natpref: { label: 'Priorité nationale', unit: 'indice 0 à 1', fx: [fx('pov', 0.1, 0.35, 0.7, 2), fx('ldi', -3.5, -1.5, -0.3, 2), fx('euRel', -14, -8, -3, 2), fx('relAF', -8, -4, -1, 2), fx('soft', -3, -1.5, 0, 3)] },
    expel: { label: 'Exécution des éloignements', unit: 'indice 0 à 1 (1 = taux d\'exécution triplé)', fx: [fx('relAF', -10, -5, -1, 2), fx('crime', -1.5, -0.5, 0.3, 3), fx('immig', -4, -2, 0, 2)] },
    asylum_restrict: { label: 'Restriction de l\'asile', unit: 'indice 0 à 1', fx: [fx('immig', -14, -8, -3, 2), fx('euRel', -6, -3, 0, 2), fx('ldi', -1.2, -0.5, 0, 2)] },
    integration: { label: 'Politique d\'intégration', unit: 'indice 0 à 1', fx: [fx('sup', 0, 0.1, 0.25, 8), fx('crime', -1, -0.3, 0.2, 5)] },
    police: { label: 'Effectifs de police et de gendarmerie', unit: 'milliers d\'agents en plus', fx: [fx('crime', -0.45, -0.12, -0.03, 2)],
      fx2: [fx('polv', 0, 0.3, 0.7, 2)] }, // plus d'agents, plus d'interventions : au plus proportionnel aux effectifs (150 000 policiers)
    justice: { label: 'Moyens de la justice', unit: 'Md€ par an en plus', fx: [fx('crime', -1.0, -0.4, 0, 3)] },
    prison: { label: 'Places de prison', unit: 'milliers de places nettes livrées', fx: [fx('crime', -0.3, -0.12, 0, 2)] },
    penal_severity: { label: 'Sévérité pénale', unit: 'indice 0 à 1', fx: [fx('crime', -3, -1, 0.5, 3), fx('ldi', -1, -0.3, 0, 2)] },
    cannabis: { label: 'Légalisation du cannabis', unit: '0 ou 1', fx: [fx('crime', -5, -1.5, 1.5, 3)] },
    // à 1 : fin des unités d'intervention en manifestation, interdiction du LBD, désescalade. Le maintien de l'ordre pèse
    // de 9 à 31 % des déclarations de l'IGPN (2024, 2023) et le LBD de 5 à 9 % des blessures (2022, 2021)
    proximity: { label: 'Police de proximité et refonte des doctrines', unit: 'indice 0 à 1', fx: [fx('crime', -3, -0.5, 2, 4)], fx2: [fx('polv', -35, -15, 0, 3)] },
    health_invest: { label: 'Moyens de la santé', unit: 'Md€ par an au-delà de la tendance', fx: [fx('health', 0.1, 0.35, 0.6, 4)] },
    health_org: { label: 'Organisation des soins', unit: 'indice 0 à 1', fx: [fx('health', 0, 3, 6, 5)] },
    ame_cut: { label: 'Aide médicale d\'État réduite à l\'urgence', unit: '0 ou 1', fx: [fx('health', -1, -0.3, 0, 2)] },
    edu_invest: { label: 'Moyens de l\'école et de l\'université', unit: 'Md€ par an en plus', fx: [fx('edu', 0, 0.25, 0.6, 8)] },
    edu_reform: { label: 'Réforme de l\'école', unit: 'indice 0 à 1', fx: [fx('edu', -2, 3, 9, 8)] },
    housing_support: { label: 'Aides à la construction', unit: 'Md€ par an en plus', fx: [fx('housing', 2, 7, 12, 3)] },
    zan: { label: 'Objectif de zéro artificialisation nette', unit: 'part de la contrainte levée, 0 à 1', fx: [fx('land', 3, 7, 9, 3)] },
    housing_dereg: { label: 'Assouplissement des règles de construction', unit: 'indice 0 à 1', fx: [fx('housing', 10, 35, 70, 3), fx('ghg', 0, 0.3, 1, 4)] },
    rent_control: { label: 'Encadrement des loyers', unit: 'indice 0 à 1', fx: [fx('housing', -40, -15, 0, 3), fx('hh', 0, 0.15, 0.3, 2), fx('pov', -0.2, -0.1, 0, 2)] },
    renewables: { label: 'Rythme des renouvelables', unit: '-1 (moratoire) à +1 (doublement), 0 = PPE3', fx: [fx('lowc', 25, 45, 65, 6), fx('ghg', -10, -5, -1, 6), fx('elec', -6, -1, 4, 5)] },
    nuclear: { label: 'Programme nucléaire', unit: '-1 (arrêt des EPR2) à +1 (accélération), 0 = programme acté', fx: [fx('lowc', 10, 30, 50, 8)] },
    renov: { label: 'Rénovation des bâtiments', unit: 'Md€ par an d\'aides en plus', fx: [fx('ghg', -4, -1.5, -0.4, 9)] },
    transport_green: { label: 'Transports décarbonés', unit: 'Md€ par an en plus', fx: [fx('ghg', -3, -1.2, -0.3, 8)] },
    industry_decarb: { label: 'Décarbonation de l\'industrie', unit: 'Md€ par an en plus', fx: [fx('ghg', -4, -2, -0.6, 7)] },
    green_invest: { label: 'Investissement vert non détaillé', unit: 'Md€ par an en plus', fx: [fx('ghg', -3, -1.3, -0.3, 8)] },
    carbon_price: { label: 'Prix du carbone sur carburants et chauffage', unit: '€ par tonne par rapport au marché ETS2 prévu', fx: [fx('ghg', -0.3, -0.1, -0.03, 4), fx('price', 0.003, 0.006, 0.009, 1), fx('hh', -0.009, -0.006, -0.003, 1)] },
    green_rollback: { label: 'Recul des normes environnementales', unit: 'indice 0 à 1', fx: [fx('ghg', 2, 8, 16, 6), fx('hh', 0, 0.1, 0.25, 2), fx('euRel', -8, -4, -1, 2), fx('sup', 0, 0.1, 0.3, 4)] },
    green_plan: { label: 'Planification écologique contraignante', unit: 'indice 0 à 1', fx: [fx('ghg', -28, -14, -4, 7), fx('sup', -1.0, -0.3, 0.2, 6, { k: 1 })] },
    agri_green: { label: 'Transition agricole', unit: '-1 à +1', fx: [fx('ghg', -6, -3, -1, 7)] },
    constituent: { label: 'Assemblée constituante', unit: '0 ou 1', fx: [fx('unc', 0.5, 1.8, 4, 1, { m: 1 }), fx('ldi', -6, 0, 5, 3), fx('attract', -9, -4, 0, 2)] },
    art11_bypass: { label: 'Révision de la Constitution par l\'article 11', unit: '0 ou 1', fx: [fx('ldi', -6, -2.5, -0.3, 2), fx('unc', 0.2, 0.8, 2, 1), fx('euRel', -4, -2, 0, 2)] },
    counterpowers: { label: 'Contre-pouvoirs', unit: '-1 (affaiblis) à +1 (renforcés)', fx: [fx('ldi', 1.5, 4, 7, 3), fx('soft', 0.3, 1.5, 3, 3)] },
    proportional: { label: 'Scrutin proportionnel', unit: '0 ou 1', fx: [fx('ldi', 0, 0.8, 2, 2)] },
    direct_democracy: { label: 'Démocratie directe', unit: 'indice 0 à 1', fx: [fx('ldi', -0.5, 0.8, 2.5, 3)] },
    decentral: { label: 'Décentralisation', unit: 'indice 0 à 1', fx: [fx('sup', 0, 0.15, 0.4, 7)] },
    defense_target: { label: 'Effort de défense', unit: 'points de PIB au-dessus de la loi de programmation (2,5 % en 2030)', fx: [fx('soft', 0.2, 1, 2, 4), fx('relUS', 0, 3, 6, 3), fx('relDE', 0, 2, 4, 3)] },
    nato: { label: 'Position dans l\'OTAN', unit: '-1 (sortie de l\'Alliance), -0,5 (sortie du commandement intégré), 0, +0,5', fx: [fx('nato', 6, 10, 14, 1), fx('relUS', 4, 10, 16, 2), fx('relDE', 3, 8, 13, 2), fx('euRel', 1, 5, 9, 2), fx('relRU', -12, -6, -2, 2)] },
    ukraine: { label: 'Soutien à l\'Ukraine', unit: '-1 (arrêt) à +1 (renforcement)', fx: [fx('ukr', 15, 25, 35, 1), fx('relRU', -16, -10, -4, 1), fx('euRel', 2, 5, 8, 2), fx('relDE', 0, 3, 6, 2), fx('soft', 0, 1.5, 3, 3)] },
    russia: { label: 'Relation avec la Russie', unit: '-1 (durcissement) à +1 (détente, levée de sanctions)', fx: [fx('relRU', 10, 18, 26, 2), fx('euRel', -12, -7, -3, 2), fx('relDE', -8, -4, -1, 2), fx('relUS', -5, -2, 1, 2), fx('soft', -2.5, -1, 0.5, 3)] },
    us_align: { label: 'Alignement sur les États-Unis', unit: '-1 à +1', fx: [fx('relUS', 4, 9, 14, 2)] },
    china_firm: { label: 'Fermeté envers la Chine', unit: '-1 (rapprochement) à +1 (fermeté)', fx: [fx('relCN', -18, -12, -6, 2), fx('relUS', 0, 2, 4, 2), fx('sup', -0.3, -0.1, 0.05, 4)] },
    africa_reset: { label: 'Relation avec l\'Afrique et le Maghreb', unit: '-1 (confrontation) à +1 (partenariat)', fx: [fx('relAF', 6, 12, 18, 2), fx('soft', 0.3, 1.5, 3, 3)] },
    oda_target: { label: 'Aide publique au développement', unit: 'points de RNB en plus (0,37 % prévu en 2026)', fx: [fx('relAF', 5, 17, 30, 3)] },
    openness: { label: 'Ouverture aux étudiants et aux talents', unit: '-1 à +1', fx: [fx('soft', 0.5, 2.5, 5, 3), fx('sup', 0, 0.08, 0.2, 8), fx('attract', 0, 2, 4, 2)] },
    climate_diplo: { label: 'Diplomatie climatique', unit: '-1 à +1', fx: [fx('soft', 0.2, 1.5, 3, 3), fx('euRel', 0, 2, 4, 2)] },
    diplo_net: { label: 'Réseau diplomatique et culturel', unit: 'Md€ par an en plus', fx: [fx('soft', 0.2, 1.2, 2.5, 4)] },
    natz: { label: 'Nationalisations', unit: 'Md€ de rachats (stock)', fx: [fx('unc', 0.003, 0.012, 0.03, 1, { m: 1 }), fx('attract', -0.12, -0.05, 0, 2)] },
    credit_public: { label: 'Crédit public dirigé', unit: 'Md€ de financements par an', fx: [fx('sup', -0.002, 0.002, 0.006, 6, { k: 1 }), fx('unc', 0, 0.004, 0.01, 1)] },
    capitalisation: { label: 'Retraite par capitalisation', unit: 'points de cotisation basculés', fx: [fx('sup', 0, 0.05, 0.15, 10, { k: -1 }), fx('attract', 0, 0.5, 1.2, 4)] },
    innovation: { label: 'Recherche et innovation', unit: 'Md€ par an en plus', fx: [fx('sup', 0.005, 0.04, 0.1, 9), fx('soft', 0, 0.1, 0.3, 5)] },
    training: { label: 'Formation et apprentissage', unit: 'Md€ par an en plus', fx: [fx('nairu', -0.03, -0.012, 0, 4)] },
    fiscal_rule: { label: 'Règle budgétaire inscrite dans la Constitution', unit: '0 ou 1', fx: [fx('unc', -1.2, -0.5, 0, 1, { m: 1 })] },
    family: { label: 'Politique familiale et petite enfance', unit: 'Md€ par an en plus', fx: [fx('pov', -0.06, -0.03, 0, 2)] },
  },

  // ---------------------------------------------------------------- scénario de référence : aucune mesure nouvelle
  refPolitics: { maj: { abs: 0.3, rel: 0.5, cohab: 0.2 }, coalition: 0.59, senat: 0.5, pCensure: 0.2, pDissol: 0.1 },

  // ---------------------------------------------------------------- séries enregistrées
  outputs: ['retbal', 'retage', 'land', 'g', 'gdp', 'gdpcap', 'u', 'infl', 'pp', 'def', 'debt', 'spread', 'y10', 'interest', 'spend', 'tax', 'notch', 'pov', 'gini',
    'health', 'edu', 'housing', 'crime', 'polv', 'immig', 'life', 'prison', 'ghg', 'elec', 'lowc', 'ldi', 'appr', 'euRel', 'defense', 'mil',
    'oda', 'influence', 'attract', 'relUS', 'relCN', 'relRU', 'relAF', 'relDE', 'ukr', 'adj', 'unrest', 'maj', 'gap', 'unc', 'impl', 'fin'],
};

export default P;
