# Journal des mises à jour

Une entrée par mise à jour, la plus récente en haut : faits retenus avec leur source, fichiers modifiés, effet sur les résultats, points en attente.

## 2 janvier 2027, fourchettes contrôlées sur 21 pays, chômage recalé

Changement de méthode. Les fourchettes du modèle à cinq et dix ans sont comparées aux variations réellement observées dans 21 économies avancées de 1980 à 2025 (FMI, 738 fenêtres de cinq ans), avec un recoupement sur la base Jordà-Schularick-Taylor depuis 1950. La dette et la croissance tiennent. Le chômage était trop étroit à cinq ans : son aléa propre passe de 0,22 à 0,41 point par an, valeur tirée du résidu de la loi d'Okun estimée sur la France. Fichiers : `calibration/backtest_panel.py`, `engine/params.js`, `research/audit/couverture-panel.md`, données recalculées sur 20 000 mondes.

Effet sur les résultats : la fourchette du chômage passe de 3,7 à 4,0 points à cinq ans et de 5,6 à 5,8 à dix ans. Aucune médiane ne bouge de plus de 1 % de la largeur de sa fourchette, aucun classement ne change. L'onglet Méthode gagne une section sur le choix de la méthode (équations et Monte-Carlo plutôt qu'apprentissage profond).

Points en attente : la fourchette du chômage reste sous la référence française à cinq ans (4,5), la persistance du chômage dans le moteur est à réexaminer ; le déficit est un peu étroit face au panel mais conforme aux erreurs de prévision du FMI ; l'estimation hiérarchique des effets des mesures n'est pas faite.

## 2 janvier 2027, nouveau dessin de la page

La page passe d'un thème sombre à un thème clair : fond ivoire, encre bleu nuit, un seul accent abricot, formes arrondies, entrées de page et gestes animés (coupés quand le système demande moins d'animations). Les cinq couleurs de candidats sont reprises pour un fond clair et contrôlées avec le validateur de palette (contraste d'au moins 3 pour 1, écart suffisant en vision des couleurs altérée à condition de garder les noms affichés). Elles suivent toujours le rang du tirage, sans vert ni rouge. Aucun résultat ne change.

## 2 janvier 2027, page « Les coulisses »

Une page nouvelle montre le trajet d'un chiffre en six étapes : les sources, un monde tiré au sort, les cinq programmes appliqués dans ce monde, l'empilement de milliers de mondes, les trois lectures des résultats, le circuit de mise à jour. Tout ce qu'elle anime sort du moteur, dans le navigateur. La liste des sources vient de `app/data/sources.json`, que `scripts/sources.mjs` tire des notes de `research/contexte/` : 1 160 valeurs, 187 publications, et à part les valeurs que le projet a calculées ou estimées. Aucun résultat ne change.

## 2 janvier 2027, violences scindées, critères ajoutés à L'essentiel, mise à jour un jour sur deux

Changement de méthode. L'indicateur « Violences » devient « Violences entre personnes » (même série, même calcul). Un indicateur nouveau, « Tués et blessés graves lors d'interventions de police », entre dans le moteur et dans la liste des critères, au sens « baisse souhaitée » (25 critères, dont 14 au sens admis par tous). Le recensement de l'IGPN y est recoupé avec la base de Basta!, le Défenseur des droits et le recensement de David Dufresne ; les sources divergent sur la tendance, que le modèle laisse donc incertaine. Sources et paramètres : `research/contexte/interventions-de-police.md`.

Effet sur les résultats : les quantiles, les moyennes et les classements des autres indicateurs sont identiques à la version précédente, monde par monde (les paramètres nouveaux se tirent dans des suites aléatoires à part). Le barème Société compte un critère de plus ; son premier ne change pas, en 2032 comme en 2037.

L'essentiel passe de seize à vingt-deux lignes : inégalités de revenus, espérance de vie, occupation des prisons, charge de la dette et électricité bas-carbone s'ajoutent, toutes déjà calculées par le moteur. Dans le tableau comparatif, l'âge de départ à la retraite colore désormais l'âge le plus bas ; les autres lignes de position restent sans couleur.

La mise à jour passe d'une fois par semaine à un jour sur deux, et couvre aussi les notes de recherche (`docs/mise-a-jour.md`).

Points en attente : le recensement de l'IGPN pour 2025 n'a pas été lu (la page du rapport ne s'ouvrait pas le 2 janvier 2027) ; la base de Basta! et les rapports du Défenseur des droits sont cités d'après des reprises et restent à ouvrir ; le niveau de 2026 est un indice 100, sans valeur absolue.

## 2 janvier 2027, tableau comparatif dans L'essentiel

Aucun fait nouveau ni changement de calcul. L'onglet L'essentiel affiche les cinq candidats côte à côte sur seize indicateurs. La case du meilleur résultat est colorée sur les onze lignes dont le sens souhaitable fait consensus ; les cinq lignes de position (prélèvements, âge de départ, titres de séjour, dépense publique, effort de défense) restent sans couleur, et le tableau ne fait aucun total.

## 30 décembre 2026, refonte de la lecture

Aucun fait nouveau ni changement de calcul. Les textes sont raccourcis, la page Programmes replie les mesures par domaine, l'onglet L'essentiel décrit en phrases la moyenne des 20 000 mondes, l'onglet Mes priorités remplace la grille des barèmes par des priorités en langage courant, et l'onglet Tous les mondes pose une question par graphique. `scripts/batch.mjs` écrit en plus les moyennes et leurs erreurs types ; les quantiles et les classements sont inchangés.

## 30 décembre 2026, version 0.2.0

Première version publique. Sondages du 11 au 17 décembre 2026, programmes et contexte arrêtés au 29 décembre 2026. Trois audits ont précédé la mise en ligne (`docs/audits/`).

Points en attente : les dates du scrutin (11 et 25 avril 2027 dans la page) n'ont été lues que dans un extrait de recherche, le communiqué officiel reste à relire ; plusieurs candidats ont annoncé un programme chiffré pour janvier 2027.
