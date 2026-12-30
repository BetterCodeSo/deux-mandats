// Textes du journal : une phrase par événement. cat sert au pictogramme, ton à la couleur (jamais pour un fait
// dont le jugement dépend des convictions : adoption ou blocage d'une mesure restent neutres).

const fr = (x, d = 1) => x.toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d });
const MAJ = { abs: 'une majorité absolue', rel: 'une majorité relative', cohab: 'une majorité d\'opposition' };
const JUGE = { cc: 'Le Conseil constitutionnel censure', ue: 'La justice européenne écarte', cedh: 'La Cour européenne des droits de l\'homme condamne', ce: 'Le Conseil d\'État annule' };
const CLIMAT = {
  canicule: ['Canicule', 'Canicule sévère', 'Canicule exceptionnelle'],
  secheresse: ['Sécheresse', 'Sécheresse sévère', 'Sécheresse exceptionnelle'],
  inondations: ['Inondations', 'Inondations majeures', 'Inondations exceptionnelles'],
  incendies: ['Incendies', 'Grands incendies', 'Incendies exceptionnels'],
};

// e : événement ; c : { name, titles: { idMesure: titre } }
export function eventText(e, c) {
  const k = e.key;
  const titre = e.id ? (c.titles[e.id] || e.id) : '';
  if (k === 'election') return { cat: 'pol', ton: 0, t: `${c.name} entre à l'Élysée en mai 2027.` };
  if (k.startsWith('legislatives_')) {
    const m = k.slice(13);
    const quand = e.y === 2027 ? 'Législatives de juin' : e.y === 2032 ? 'Législatives après la réélection' : 'Législatives';
    const suite = m === 'abs' ? 'Le programme peut être voté.' : m === 'rel' ? 'Chaque texte se négocie.' : 'Cohabitation : le programme est à l\'arrêt.';
    return { cat: 'pol', ton: 0, t: `${quand} : ${MAJ[m]}. ${suite}` };
  }
  if (k === 'reelection') return { cat: 'pol', ton: 0, t: `Second mandat. La simulation le suppose acquis pour les cinq candidats ; le modèle estimait ici la réélection à ${fr(100 * e.p, 0)} %.` };
  if (k === 'censure') return { cat: 'pol', ton: 0, t: 'Le gouvernement tombe sur une motion de censure.' };
  if (k.startsWith('dissolution_')) return { cat: 'pol', ton: 0, t: `Dissolution. Les urnes rendent ${MAJ[k.slice(12)]}.` };
  if (k === 'adopte') return { cat: 'mes', ton: 0, t: `${e.x < 0.7 ? 'Entrée en vigueur, dans une version réduite' : 'Entrée en vigueur'} : ${titre}.` };
  if (k === 'bloque') return { cat: 'mes', ton: 0, t: `${e.why === 'ue' ? 'Refus des partenaires européens' : e.why === 'senat' ? 'Pas de majorité pour réviser la Constitution' : 'Pas de majorité au Parlement'} : ${titre}.` };
  if (k === 'censure_cc') return { cat: 'mes', ton: 0, t: `${JUGE[e.who] || JUGE.cc} la mesure : ${titre}.` };
  if (k === 'censure_partielle') return { cat: 'mes', ton: 0, t: `Censure partielle : ${titre}.` };
  if (k === 'referendum_perdu') return { cat: 'pol', ton: 0, t: `Référendum perdu : ${titre}.` };
  if (k === 'mouvement_retrait') return { cat: 'soc', ton: 0, t: `${e.form === 'fronde' ? 'Fronde des intéressés' : 'Grèves et manifestations'}. Le gouvernement retire la mesure : ${titre}.` };
  if (k === 'mouvement_maintien') return { cat: 'soc', ton: 0, t: `${e.form === 'fronde' ? 'Fronde des intéressés' : 'Grèves et manifestations'}. La mesure passe, adoucie : ${titre}.` };
  if (k === 'mouvement_rigueur') return { cat: 'soc', ton: -1, t: 'Grèves et manifestations contre le plan d\'économies.' };
  if (k === 'tension_marches_bce') return { cat: 'fin', ton: -1, t: `L'écart de taux avec l'Allemagne atteint ${fr(e.spread, 0)} points de base. La BCE intervient.` };
  if (k === 'crise_obligataire') return { cat: 'fin', ton: -1, t: `Crise de la dette : l'écart de taux atteint ${fr(e.spread, 0)} points de base, sans filet de la BCE.` };
  if (k === 'tournant_rigueur') return { cat: 'fin', ton: -1, t: 'Tournant de la rigueur : trois ans d\'économies et de hausses d\'impôts hors programme.' };
  if (k === 'plan_assistance') return { cat: 'fin', ton: -1, t: 'La France demande une assistance européenne, assortie de trois ans d\'ajustement.' };
  if (k === 'ue_manquement') return { cat: 'eur', ton: 0, t: 'La Commission européenne ouvre une procédure contre la France.' };
  if (k === 'ue_crise') return { cat: 'eur', ton: 0, t: 'Crise ouverte entre Paris et ses partenaires européens.' };
  if (k === 'ue_initiative') return { cat: 'eur', ton: 0, t: 'Paris et ses partenaires lancent une initiative européenne commune.' };
  if (k === 'note_baisse') return { cat: 'fin', ton: -1, t: `Les agences abaissent la note de la France (${e.notch} cran${e.notch > 1 ? 's' : ''} sous le niveau de 2026).` };
  if (k === 'note_hausse') return { cat: 'fin', ton: 1, t: 'Les agences relèvent la note de la France.' };
  if (k === 'recession_france') return { cat: 'eco', ton: -1, t: `Récession : le PIB recule de ${fr(-e.g)} %.` };
  if (k === 'chomage_bas') return { cat: 'eco', ton: 1, t: `Le chômage passe sous 7 % (${fr(e.u)} %).` };
  if (k === 'chomage_haut') return { cat: 'eco', ton: -1, t: `Le chômage dépasse 10 % (${fr(e.u)} %).` };
  if (k === 'deficit_3') return { cat: 'fin', ton: 1, t: `Le déficit repasse sous 3 % du PIB (${fr(e.def)} %).` };
  if (k === 'dette_130') return { cat: 'fin', ton: -1, t: 'La dette publique dépasse 130 % du PIB.' };
  if (k === 'dette_baisse') return { cat: 'fin', ton: 1, t: `La dette recule : ${fr(e.debt, 0)} % du PIB.` };
  // le monde
  if (k === 'energie_favorable') return { cat: 'monde', ton: 1, t: 'Les prix de l\'énergie refluent plus vite que prévu.' };
  if (k === 'energie_adverse') return { cat: 'monde', ton: -1, t: 'La crise dans le Golfe se prolonge : l\'énergie renchérit encore.' };
  if (k === 'energie_severe') return { cat: 'monde', ton: -1, t: 'Choc énergétique sévère : le détroit d\'Ormuz reste fermé.' };
  if (k === 'ia_gains') return { cat: 'monde', ton: 1, t: 'Les gains de productivité de l\'intelligence artificielle apparaissent dans les comptes.' };
  if (k === 'us_alternance') return { cat: 'monde', ton: 0, t: e.us === 'atlantiste' ? 'Alternance à Washington : la nouvelle administration renoue avec ses alliés.' : 'Alternance à Washington : retour d\'une ligne de repli.' };
  if (k === 'us_continuite') return { cat: 'monde', ton: 0, t: e.us === 'atlantiste' ? 'Washington : le camp sortant garde la Maison-Blanche, l\'alliance tient.' : 'Washington : le camp sortant garde la Maison-Blanche, le repli continue.' };
  if (k === 'ukr_cessez') return { cat: 'monde', ton: 1, t: 'Cessez-le-feu en Ukraine.' };
  if (k === 'ukr_paix') return { cat: 'monde', ton: 1, t: 'Accord de paix en Ukraine.' };
  if (k === 'ukr_guerre') return { cat: 'monde', ton: -1, t: 'Les combats reprennent en Ukraine.' };
  if (k === 'ukr_escalade') return { cat: 'monde', ton: -1, t: 'Accrochage armé entre la Russie et l\'OTAN.' };
  if (k === 'crise_financiere') return { cat: 'monde', ton: -1, t: 'Crise financière mondiale.' };
  if (k === 'pandemie') return { cat: 'monde', ton: -1, t: 'Nouvelle pandémie.' };
  if (k === 'recession_mondiale') return { cat: 'monde', ton: -1, t: 'Récession mondiale.' };
  if (k === 'choc_energie') return { cat: 'monde', ton: -1, t: 'Nouveau choc sur les prix de l\'énergie.' };
  if (k === 'blocus_taiwan') return { cat: 'monde', ton: -1, t: 'Blocus de Taïwan : les chaînes d\'approvisionnement se grippent.' };
  if (k === 'guerre_taiwan') return { cat: 'monde', ton: -1, t: 'Guerre dans le détroit de Taïwan.' };
  if (k === 'embellie_mondiale') return { cat: 'monde', ton: 1, t: 'Embellie de l\'économie mondiale.' };
  if (k.startsWith('climat_')) return { cat: 'climat', ton: -1, t: `${(CLIMAT[k.slice(7)] || CLIMAT.canicule)[Math.min(2, (e.c || 1) - 1)]}.` };
  if (k === 'attentat') return { cat: 'monde', ton: -1, t: 'Attentat meurtrier sur le sol français.' };
  if (k === 'crise_migratoire') return { cat: 'monde', ton: 0, t: 'Crise migratoire aux frontières de l\'Europe.' };
  return { cat: 'pol', ton: 0, t: k };
}

export const STATE_LABEL = {
  attente: 'pas encore tentée', applique: 'en vigueur', bloque: 'bloquée', censure: 'censurée', retire: 'retirée',
  rejete: 'rejetée par référendum', abandon: 'abandonnée',
};
export const SCHOOL_LABEL = {
  demande: 'Dans ce monde, la dépense publique soutient fortement l\'activité et les baisses d\'impôts rapportent peu.',
  offre: 'Dans ce monde, les baisses de charges et les réformes de structure rapportent beaucoup, la dépense publique peu.',
  mixte: 'Dans ce monde, relance et réformes de structure ont des effets proches de la moyenne des études.',
};
export const VEH_LABEL = {
  loi: 'loi', plf: 'loi de finances', organique: 'loi organique', constit: 'révision de la Constitution (article 89)',
  ref11: 'référendum (article 11)', ue: 'accord européen', decret: 'décret', diplo: 'décision du président',
};
export const DOMAIN_LABEL = {
  economie: 'Économie', fiscalite: 'Fiscalité', social: 'Social', retraites: 'Retraites', travail: 'Travail', sante: 'Santé',
  education: 'Éducation', logement: 'Logement', securite: 'Sécurité', justice: 'Justice', immigration: 'Immigration',
  ecologie: 'Écologie', energie: 'Énergie', institutions: 'Institutions', europe: 'Europe', defense: 'Défense',
  international: 'International', 'services-publics': 'Services publics', agriculture: 'Agriculture', culture: 'Culture',
};
// Types de contestation (champ cline d'une mesure, barème dans P.pol.clines et docs/format-programme.md).
export const CLINE_LABEL = [null,
  'âge de la retraite ou durée de cotisation', 'école privée', 'fiscalité des carburants', 'baisse ou gel des pensions',
  'emploi public et statut', 'droit et durée du travail', 'profession organisée', 'normes agricoles, pesticides ou chasse',
  'automobilistes', 'impôt sur le patrimoine, l\'épargne ou les très hauts revenus', 'prix, marges ou loyers encadrés',
  'réforme de société', 'normes environnementales ou grand projet', 'police',
  'chômage, immigration, école ou privatisation', 'autres opposants organisés'];
