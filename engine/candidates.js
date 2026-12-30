// Les cinq candidats les mieux placés dans les sondages de décembre 2026, et leurs chances de majorité.
// Sondages : dernière vague de chaque institut (Harris, Ifop, YouGov, OpinionWay, Elabe), terrain du 11 au 17 décembre 2026.
// Majorités : research/contexte/politique-institutions.md (modèle du Millénaire, précédents, cohésion des blocs).
//
// Les paramètres politiques qui ne viennent pas d'une source propre au candidat sont communs aux cinq :
// chance de faire voter un texte sous majorité relative, motion de censure, dissolution, popularité de départ.
// Les différences passent par les mesures elles-mêmes (familles politiques qui les soutiennent, voie d'adoption,
// risque juridique, type de contestation), codées en aveugle par trois codeurs.

const COMMON = { coalition: 0.59, senat: 0.4, pCensure: 0.3, pDissol: 0.15, apprShift: 0 };

export const CANDIDATES = [
  {
    id: 'le-pen', name: 'Marine Le Pen', short: 'Le Pen', initials: 'MLP', party: 'Rassemblement national', color: '#338CED',
    poll1: [30, 32], poll2: { vs: 'selon l\'adversaire', range: [47, 68] },
    politics: { ...COMMON, maj: { abs: 0.48, rel: 0.31, cohab: 0.21 } },
  },
  {
    id: 'melenchon', name: 'Jean-Luc Mélenchon', short: 'Mélenchon', initials: 'JLM', party: 'La France insoumise', color: '#EB6263',
    poll1: [13, 19], poll2: { vs: 'face à Le Pen', range: [32, 36] },
    politics: { ...COMMON, maj: { abs: 0.38, rel: 0.40, cohab: 0.22 } },
  },
  {
    id: 'lisnard', name: 'David Lisnard', short: 'Lisnard', initials: 'DL', party: 'Nouvelle Énergie', color: '#00A888',
    poll1: [14, 18], poll2: { vs: 'face à Le Pen', range: [47, 53] },
    politics: { ...COMMON, maj: { abs: 0.38, rel: 0.46, cohab: 0.16 } },
  },
  {
    id: 'glucksmann', name: 'Raphaël Glucksmann', short: 'Glucksmann', initials: 'RG', party: 'Place publique', color: '#D28E05',
    poll1: [10, 12], poll2: { vs: 'face à Le Pen', range: [44, 45] },
    // il veut faire voter la proportionnelle avant de dissoudre : la première année se joue avec l'Assemblée de 2024
    politics: { ...COMMON, maj: { abs: 0.18, rel: 0.56, cohab: 0.26 }, dissolveAt: 1, maj0: 'rel' },
  },
  {
    id: 'philippe', name: 'Édouard Philippe', short: 'Philippe', initials: 'EP', party: 'Horizons', color: '#9887EF',
    poll1: [6, 7], poll2: { vs: 'face à Le Pen', range: [42, 46.5] },
    politics: { ...COMMON, maj: { abs: 0.30, rel: 0.50, cohab: 0.20 } },
  },
];


// Règle d'inclusion : les cinq personnalités aux intentions de vote les plus hautes au premier tour dans la dernière
// vague de chaque institut. La page les présente dans un ordre tiré au sort à chaque visite.
export const ELECTION = { round1: '11 avril 2027', round2: '25 avril 2027', polls: 'sondages du 11 au 17 décembre 2026' };
