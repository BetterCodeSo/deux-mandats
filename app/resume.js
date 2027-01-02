// Page « L'essentiel » : des phrases construites sur la moyenne de tous les mondes simulés. Le même gabarit sert aux
// cinq candidats. Seule la matrice signale un meilleur résultat, et seulement quand le sens souhaitable fait consensus.
import { fmt } from './charts.js';

const abs = (x, d) => fmt(Math.abs(x), d);
const nul = (x, d) => Math.abs(x) < 0.5 * 10 ** -d;
const pct100 = (d = 1) => (v) => (nul(v - 100, d) ? '0 %' : `${v > 100 ? '+' : '−'}${abs(v - 100, d)} %`);
const plain = (d, u) => (v) => `${fmt(v, d)}${u}`;

// mieux : sens coloré dans la matrice quand il ne vient pas de l'indicateur (âge de départ : le plus bas, choix de l'éditeur).
// k : indicateur ; dire(v, v0) : la phrase ; val(v) : la même grandeur, en court, pour la moyenne des cinq et la fourchette
export const SECTIONS = [
  { titre: 'Votre argent', items: [
    { k: 'pp', val: pct100(1), dire: (v) => (nul(v - 100, 1) ? 'Le pouvoir d\'achat par habitant reste au niveau de 2026.' : `Le pouvoir d'achat par habitant ${v > 100 ? 'gagne' : 'perd'} ${abs(v - 100, 1)} % par rapport à 2026.`) },
    { k: 'tax', val: plain(1, ' % du PIB'), dire: (v, v0) => `Impôts et cotisations représentent ${fmt(v, 1)} % de la richesse produite, contre ${fmt(v0, 1)} % fin 2026.` },
    { k: 'gini', val: plain(1, ''), dire: (v, v0) => `Les inégalités de revenus sont à ${fmt(v, 1)} sur l'échelle de Gini (0 : égalité parfaite, 100 : un seul a tout), contre ${fmt(v0, 1)} en 2026.` },
    { k: 'elec', val: pct100(0), dire: (v) => (nul(v - 100, 0) ? 'L\'électricité coûte autant qu\'en 2026.' : `L'électricité coûte ${abs(v - 100, 0)} % de ${v > 100 ? 'plus' : 'moins'} qu'en 2026.`) },
  ] },
  { titre: 'Votre travail et votre retraite', items: [
    { k: 'u', val: plain(1, ' %'), dire: (v, v0) => `Le chômage touche ${fmt(v, 1)} % des actifs, contre ${fmt(v0, 1)} % fin 2026.` },
    { k: 'retage', mieux: 'bas', val: plain(1, ' ans'), dire: (v, v0) => `On part à la retraite à ${fmt(v, 1)} ans en moyenne, contre ${fmt(v0, 1)} ans en 2026.` },
    { k: 'pov', val: plain(1, ' %'), dire: (v, v0) => `${fmt(v, 1)} % des habitants vivent sous le seuil de pauvreté, contre ${fmt(v0, 1)} % en 2026.` },
  ] },
  { titre: 'Vos services publics et votre cadre de vie', items: [
    { k: 'health', val: pct100(0), dire: (v) => (nul(v - 100, 0) ? 'L\'accès à un médecin reste au niveau de 2026.' : `L'accès à un médecin ${v > 100 ? 'progresse' : 'recule'} de ${abs(v - 100, 0)} % par rapport à 2026.`) },
    { k: 'life', val: plain(1, ' ans'), dire: (v, v0) => `L'espérance de vie atteint ${fmt(v, 1)} ans, contre ${fmt(v0, 1)} ans en 2026.` },
    { k: 'edu', val: plain(0, ' points'), dire: (v, v0) => `Le niveau des élèves en mathématiques atteint ${fmt(v, 0)} points à l'enquête PISA, contre ${fmt(v0, 0)}.` },
    { k: 'housing', val: plain(0, ' 000'), dire: (v, v0) => `${fmt(v, 0)} 000 logements sont mis en chantier par an, contre ${fmt(v0, 0)} 000 en 2026.` },
    { k: 'immig', val: plain(0, ' 000'), dire: (v, v0) => `${fmt(v, 0)} 000 premiers titres de séjour sont délivrés par an, contre ${fmt(v0, 0)} 000 en 2026.` },
  ] },
  { titre: 'Sécurité et justice', items: [
    { k: 'crime', val: pct100(0), dire: (v) => (nul(v - 100, 0) ? 'Les violences entre personnes restent au niveau de 2026.' : `Les violences entre personnes ${v > 100 ? 'augmentent' : 'reculent'} de ${abs(v - 100, 0)} % par rapport à 2026.`) },
    { k: 'polv', val: pct100(0), dire: (v) => (nul(v - 100, 0) ? 'Les interventions de police font autant de tués et de blessés graves qu\'en 2026.' : `Les interventions de police font ${abs(v - 100, 0)} % de tués et de blessés graves ${v > 100 ? 'de plus' : 'de moins'} qu'en 2026.`) },
    { k: 'prison', val: plain(0, ' %'), dire: (v, v0) => `Les prisons comptent ${fmt(v, 0)} détenus pour 100 places, contre ${fmt(v0, 0)} fin 2026.` },
  ] },
  { titre: 'Les comptes du pays', items: [
    { k: 'spend', val: plain(1, ' % du PIB'), dire: (v, v0) => `La dépense publique représente ${fmt(v, 1)} % de la richesse produite, contre ${fmt(v0, 1)} % fin 2026.` },
    { k: 'def', val: plain(1, ' % du PIB'), dire: (v, v0) => `Le déficit public est de ${fmt(v, 1)} % du PIB, contre ${fmt(v0, 1)} % fin 2026.` },
    { k: 'debt', val: plain(0, ' % du PIB'), dire: (v, v0) => `La dette publique atteint ${fmt(v, 0)} % du PIB, contre ${fmt(v0, 0)} % fin 2026.` },
    { k: 'interest', val: plain(1, ' % du PIB'), dire: (v, v0) => `Les intérêts de la dette coûtent ${fmt(v, 1)} % du PIB par an, contre ${fmt(v0, 1)} % en 2026.` },
  ] },
  { titre: 'Le climat et la défense', items: [
    { k: 'ghg', val: plain(0, ' Mt'), dire: (v, v0) => (nul(100 * (v / v0 - 1), 0) ? 'Les émissions de gaz à effet de serre restent au niveau de 2026.' : `Les émissions de gaz à effet de serre ${v > v0 ? 'augmentent' : 'baissent'} de ${abs(100 * (v / v0 - 1), 0)} % par rapport à 2026.`) },
    { k: 'lowc', val: plain(0, ' TWh'), dire: (v, v0) => `La France produit ${fmt(v, 0)} TWh d'électricité bas-carbone par an, contre ${fmt(v0, 0)} en 2025.` },
    { k: 'defense', val: plain(2, ' % du PIB'), dire: (v, v0) => `L'effort de défense atteint ${fmt(v, 2)} % du PIB, contre ${fmt(v0, 2)} % en 2026.` },
  ] },
];

// Place par rapport à la moyenne des cinq dans le même monde. Deux conditions : l'écart dépasse trois erreurs types,
// et il se voit à la précision affichée. Les mots décrivent une position, sans dire si elle est souhaitable.
export function place(item, m, d, dse) {
  if (Math.abs(d) <= 3 * dse || item.val(m) === item.val(m - d)) return 'dans la moyenne des cinq';
  return d > 0 ? 'au-dessus de la moyenne des cinq' : 'en dessous de la moyenne des cinq';
}
