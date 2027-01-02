// Indicateurs suivis par la simulation.
// sens : 'haut' quand une hausse est tenue pour une amélioration par l'ensemble du spectre politique, 'bas' pour
// l'inverse, 'neutre' quand le jugement dépend des convictions de chacun (ces indicateurs ne sont jamais colorés
// en bien ou en mal). modele : true pour un indice construit par le modèle, sans équivalent publié.
// Un indice composite dont les composantes relèvent de choix de position (Europe, aide, fiscalité du capital) est
// lui-même 'neutre' : le poids donné à chaque composante est déjà une pondération. Sa formule est dans sa description.

export const GROUPS = [
  { id: 'eco', label: 'Économie' },
  { id: 'fin', label: 'Finances publiques' },
  { id: 'soc', label: 'Société' },
  { id: 'env', label: 'Climat et énergie' },
  { id: 'inst', label: 'Institutions' },
  { id: 'intl', label: 'International' },
];

export const INDICATORS = [
  { k: 'g', g: 'eco', label: 'Croissance', unit: '%', d: 1, sens: 'haut', v0: 0.2, desc: 'Variation annuelle du PIB en volume.' },
  { k: 'gdp', g: 'eco', label: 'PIB en volume', unit: 'base 100 en 2026', d: 1, sens: 'haut', v0: 100, desc: 'Niveau du PIB, 2026 = 100.' },
  { k: 'gdpcap', g: 'eco', label: 'PIB par habitant', unit: 'base 100 en 2026', d: 1, sens: 'haut', v0: 100, desc: 'PIB en volume rapporté à la population, 2026 = 100. La population suit la tendance de l\'Insee, corrigée des entrées que la politique migratoire ajoute ou retire.' },
  { k: 'u', g: 'eco', label: 'Chômage', unit: '%', d: 1, sens: 'bas', v0: 8.3, desc: 'Taux de chômage au sens du BIT.' },
  { k: 'infl', g: 'eco', label: 'Inflation', unit: '%', d: 1, sens: 'neutre', v0: 2.5, desc: 'Hausse annuelle des prix à la consommation.' },
  { k: 'pp', g: 'eco', label: 'Pouvoir d\'achat', unit: 'base 100 en 2026', d: 1, sens: 'haut', v0: 100, desc: 'Revenu disponible réel par habitant, 2026 = 100.' },
  { k: 'attract', g: 'eco', label: 'Attractivité', unit: 'indice', d: 0, sens: 'neutre', v0: 100, modele: true, desc: 'Indice du modèle, 2026 = 100. Il monte avec la croissance, la baisse des impôts des entreprises, des hauts revenus et des cotisations, l\'entente européenne et certaines réformes ; il baisse avec l\'incertitude, l\'écart de taux et le prix de l\'électricité.' },

  { k: 'def', g: 'fin', label: 'Déficit public', unit: '% du PIB', d: 1, sens: 'bas', v0: 5.4, desc: 'Besoin de financement des administrations publiques.' },
  { k: 'debt', g: 'fin', label: 'Dette publique', unit: '% du PIB', d: 0, sens: 'bas', v0: 119.6, desc: 'Dette au sens de Maastricht.' },
  { k: 'interest', g: 'fin', label: 'Charge de la dette', unit: '% du PIB', d: 1, sens: 'bas', v0: 2.7, desc: 'Intérêts versés par les administrations publiques.' },
  { k: 'spread', g: 'fin', label: 'Écart de taux avec l\'Allemagne', unit: 'points de base', d: 0, sens: 'bas', v0: 142, desc: 'Écart entre l\'emprunt français à dix ans et le Bund.' },
  { k: 'notch', g: 'fin', label: 'Note souveraine', unit: 'crans perdus', d: 0, sens: 'bas', v0: 0, modele: true, desc: 'Crans perdus par rapport aux notes de 2026 (Aa3, A+, A+).' },
  { k: 'spend', g: 'fin', label: 'Dépense publique', unit: '% du PIB', d: 1, sens: 'neutre', v0: 57.2, desc: 'Dépenses des administrations publiques.' },
  { k: 'tax', g: 'fin', label: 'Prélèvements obligatoires', unit: '% du PIB', d: 1, sens: 'neutre', v0: 43.9, desc: 'Impôts et cotisations.' },
  { k: 'adj', g: 'fin', label: 'Réaction budgétaire hors programme', unit: 'points de PIB cumulés', d: 1, sens: 'neutre', v0: 0, modele: true, desc: 'Économies et hausses d\'impôts que le modèle prête à tout gouvernement, selon la règle observée en France de 1991 à 2025, et plans imposés par les marchés. Un chiffre négatif est un relâchement.' },

  { k: 'retbal', g: 'fin', label: 'Solde des retraites', unit: '% du PIB', d: 2, sens: 'neutre', v0: -0.16, desc: 'Solde du système de retraite, dans la convention du Conseil d\'orientation des retraites. Il fait déjà partie du déficit public.' },

  { k: 'pov', g: 'soc', label: 'Pauvreté', unit: '%', d: 1, sens: 'bas', v0: 15.4, desc: 'Part de la population sous le seuil de 60 % du niveau de vie médian.' },
  { k: 'gini', g: 'soc', label: 'Inégalités de revenus', unit: 'indice de Gini', d: 1, sens: 'neutre', admis: ['bas'], v0: 30.2, desc: 'Indice de Gini des niveaux de vie, de 0 (égalité) à 100.' },
  { k: 'retage', g: 'soc', label: 'Âge moyen de départ à la retraite', unit: 'ans', d: 1, sens: 'neutre', pos: { haut: 'Départ à la retraite plus tardif', bas: 'Départ à la retraite plus tôt' }, v0: 63.3, desc: 'Âge conjoncturel de départ calculé par le Conseil d\'orientation des retraites. Partir plus tôt ou financer le système par l\'âge : le jugement dépend des convictions de chacun.' },
  { k: 'health', g: 'soc', label: 'Accès aux soins', unit: 'indice', d: 0, sens: 'haut', v0: 100, modele: true, desc: 'Indice du modèle, 2026 = 100 : il suit la densité de médecins généralistes projetée par la DREES, que les moyens et l\'organisation déplacent.' },
  { k: 'edu', g: 'soc', label: 'Niveau scolaire', unit: 'points PISA', d: 0, sens: 'haut', v0: 458, desc: 'Score en mathématiques à l\'enquête PISA (équivalent).' },
  { k: 'housing', g: 'soc', label: 'Logements mis en chantier', unit: 'milliers par an', d: 0, sens: 'haut', v0: 320, desc: 'Mises en chantier de logements.' },
  { k: 'crime', g: 'soc', label: 'Violences entre personnes', unit: 'indice', d: 0, sens: 'bas', v0: 100, modele: true, desc: 'Indice du modèle, 2026 = 100 : violences subies, calé sur l\'enquête de victimation et les homicides, pas sur les faits enregistrés.' },
  { k: 'polv', g: 'soc', label: 'Tués et blessés graves lors d\'interventions de police', unit: 'indice', d: 0, sens: 'bas', v0: 100, modele: true, desc: 'Indice du modèle, 2026 = 100 : personnes décédées ou gravement blessées lors d\'interventions de police. Le recensement de l\'IGPN (111 en 2022, 140 en 2023, 115 en 2024) est croisé avec la base indépendante de Basta! et les saisines du Défenseur des droits, qui ne donnent pas la même tendance. Accidents et malaises compris.' },
  { k: 'prison', g: 'soc', label: 'Occupation des prisons', unit: '%', d: 0, sens: 'bas', v0: 144.3, desc: 'Détenus pour 100 places (144,3 au 1er novembre 2026).' },
  { k: 'life', g: 'soc', label: 'Espérance de vie', unit: 'ans', d: 1, sens: 'haut', v0: 83.1, desc: 'Espérance de vie à la naissance, femmes et hommes.' },
  { k: 'immig', g: 'soc', label: 'Premiers titres de séjour', unit: 'milliers par an', d: 0, sens: 'neutre', v0: 377, desc: 'Premiers titres de séjour délivrés.' },

  { k: 'ghg', g: 'env', label: 'Émissions de gaz à effet de serre', unit: 'Mt CO2e', d: 0, sens: 'bas', v0: 349.4, desc: 'Émissions territoriales brutes. Objectif 2030 : 273,5 Mt, soit 50 % de moins qu\'en 1990.' },
  { k: 'elec', g: 'env', label: 'Prix de l\'électricité', unit: 'indice', d: 0, sens: 'bas', v0: 100, desc: 'Prix payé par les ménages, 2026 = 100.' },
  { k: 'lowc', g: 'env', label: 'Électricité bas-carbone', unit: 'TWh', d: 0, sens: 'haut', v0: 521, desc: 'Production nucléaire et renouvelable (521 TWh en 2025, RTE).' },
  { k: 'land', g: 'env', label: 'Sols artificialisés', unit: 'milliers d\'hectares par an', d: 1, sens: 'neutre', pos: { haut: 'Foncier ouvert à la construction (sols artificialisés en hausse)', bas: 'Sols préservés (sols artificialisés en baisse)' }, v0: 15.1, desc: 'Espaces naturels, agricoles et forestiers consommés chaque année (15 100 hectares en 2024, Cerema). Construire davantage ou préserver les sols : le jugement dépend des convictions de chacun.' },

  { k: 'ldi', g: 'inst', label: 'Démocratie libérale', unit: 'indice V-Dem', d: 0, sens: 'neutre', pos: { haut: 'Contre-pouvoirs renforcés (indice de démocratie libérale en hausse)', bas: 'Dernier mot au suffrage (indice de démocratie libérale en baisse)' }, v0: 80, desc: 'Indice de démocratie libérale de V-Dem, de 0 à 100 : contre-pouvoirs, État de droit, libertés. Critère de position : une partie de l\'éventail politique veut renforcer les contre-pouvoirs, une autre donner le dernier mot au suffrage.' },
  { k: 'appr', g: 'inst', label: 'Popularité du président', unit: '% de satisfaits', d: 0, sens: 'neutre', v0: null, desc: 'Part des Français satisfaits du président.' },
  { k: 'impl', g: 'inst', label: 'Programme appliqué', unit: '%', d: 0, sens: 'neutre', v0: 0, modele: true, desc: 'Part du programme en vigueur, pondérée par la priorité des mesures.' },

  { k: 'influence', g: 'intl', label: 'Influence', unit: 'indice', d: 1, sens: 'neutre', v0: 65.8, modele: true, desc: 'Indice du modèle, calé en 2026 sur le Global Soft Power Index (65,8 ; 6e rang). Il additionne, avec des poids fixés par le modèle, l\'entente européenne, les capacités militaires, l\'aide au développement, la démocratie libérale, le PIB, la place dans l\'OTAN et les relations avec l\'Afrique et l\'Allemagne.' },
  { k: 'euRel', g: 'intl', label: 'Entente avec les partenaires européens', unit: 'indice', d: 0, sens: 'neutre', pos: { haut: 'Entente avec les partenaires européens en hausse', bas: 'Rapport de force avec l\'Union européenne (entente en baisse)' }, v0: 62, modele: true, desc: 'Indice du modèle, de 0 (rupture) à 100 (alignement).' },
  { k: 'defense', g: 'intl', label: 'Effort de défense', unit: '% du PIB', d: 2, sens: 'neutre', admis: ['haut'], v0: 2.21, desc: 'Dépenses de défense au sens de l\'OTAN.' },
  { k: 'mil', g: 'intl', label: 'Capacités militaires', unit: 'indice', d: 0, sens: 'neutre', v0: 100, modele: true, desc: 'Indice du modèle, 2026 = 100.' },
  { k: 'oda', g: 'intl', label: 'Aide au développement', unit: '% du RNB', d: 2, sens: 'neutre', v0: 0.37, desc: 'Aide publique au développement (0,37 % prévu en 2026, 0,42 % en 2025).' },
  { k: 'ukr', g: 'intl', label: 'Soutien à l\'Ukraine', unit: 'indice', d: 0, sens: 'neutre', v0: 60, modele: true, desc: 'Indice du modèle, de 0 (arrêt) à 100.' },
  { k: 'relUS', g: 'intl', label: 'Relation avec les États-Unis', unit: 'indice', d: 0, sens: 'neutre', v0: 55, modele: true, desc: 'Indice du modèle, de 0 à 100.' },
  { k: 'relDE', g: 'intl', label: 'Relation avec l\'Allemagne', unit: 'indice', d: 0, sens: 'neutre', v0: 60, modele: true, desc: 'Indice du modèle, de 0 à 100.' },
  { k: 'relCN', g: 'intl', label: 'Relation avec la Chine', unit: 'indice', d: 0, sens: 'neutre', v0: 50, modele: true, desc: 'Indice du modèle, de 0 à 100.' },
  { k: 'relRU', g: 'intl', label: 'Relation avec la Russie', unit: 'indice', d: 0, sens: 'neutre', v0: 15, modele: true, desc: 'Indice du modèle, de 0 à 100.' },
  { k: 'relAF', g: 'intl', label: 'Relation avec l\'Afrique et le Maghreb', unit: 'indice', d: 0, sens: 'neutre', v0: 45, modele: true, desc: 'Indice du modèle, de 0 à 100.' },
];

export const IND = Object.fromEntries(INDICATORS.map((i) => [i.k, i]));

// Critères offerts au barème du lecteur et aux classements. Les autres séries sont des intermédiaires (taux, notes)
// ou des doublons (croissance annuelle, niveau du PIB). Le niveau de vie se lit sur le PIB par habitant et non sur
// le PIB total, comme le recommande la commission Stiglitz, Sen et Fitoussi (2009) : le PIB total suit la
// population, donc le choix migratoire, qui est un critère de position. Le solde des retraites n'est pas un critère :
// il est une partie du déficit public.
// Deux indices composites du modèle, l'influence et l'attractivité, ne sont pas des critères : leurs composantes
// relèvent de choix de position et les poids que le modèle leur donne seraient une pondération cachée dans le barème.
export const CRITERIA = ['gdpcap', 'u', 'pp', 'def', 'debt', 'spend', 'tax', 'pov', 'gini', 'retage', 'health', 'edu', 'housing', 'crime', 'polv', 'immig',
  'ghg', 'elec', 'lowc', 'land', 'ldi', 'euRel', 'defense', 'oda', 'ukr'];
// Sens admis d'un critère de position dans les classements que la page calcule elle-même : ceux qu'au moins un des
// cinq programmes se donne pour objectif, mesure à l'appui (`admis` sur l'indicateur, les deux sens par défaut).
// Deux sens ne remplissent pas la condition fin 2026 : des inégalités de revenus plus fortes (aucun programme ne les
// vise ; elles sont au plus l'effet d'autres mesures) et un effort de défense plus faible (aucune mesure ne le porte).
// Le lecteur reste libre de les choisir dans son propre barème.
// `pos` donne à chaque sens d'un critère de position un libellé écrit dans les termes de ceux qui le défendent.
export function sensLabel(k, s) {
  const i = IND[k];
  if (i.sens !== 'neutre') return `${i.label} (${s > 0 ? 'hausse' : 'baisse'} souhaitée)`;
  return (i.pos && i.pos[s > 0 ? 'haut' : 'bas']) || `${i.label} en ${s > 0 ? 'hausse' : 'baisse'}`;
}
// Barèmes thématiques, construits par une règle et non par choix : dans chaque groupe d'indicateurs, tous les critères
// dont le sens fait consensus, à poids égal. Les critères de position n'y entrent pas. Il n'existe pas de barème
// « tous critères » : des poids égaux sur des groupes de tailles inégales pèsent chaque groupe par son nombre
// d'indicateurs, ce qui est une pondération que personne n'a choisie (OCDE et JRC, 2008).
export function themes() {
  const w = (ks) => Object.fromEntries(ks.map((k) => [k, IND[k].sens === 'haut' ? 1 : -1]));
  const val = CRITERIA.filter((k) => IND[k].sens !== 'neutre');
  return GROUPS.map((g) => ({ id: g.id, label: g.label, weights: w(val.filter((k) => IND[k].g === g.id)) })).filter((t) => Object.keys(t.weights).length);
}
