# Audit 1 : le moteur et son point de comparaison

Audit du 30 décembre 2026, mené sur la première livraison du projet. Il a changé quatre choses dans le moteur : le rôle de la « politique inchangée », le traitement des objectifs de déficit annoncés, la composition de l'effort budgétaire et une dizaine de paramètres mal centrés. Les chiffres « avant » viennent de la première livraison rejouée sur les mêmes 3 000 mondes que les chiffres « après ».

## Méthodes

Cinq contrôles ont servi, chacun relançable depuis la racine du dépôt.

| Contrôle | Méthode | Commande |
|---|---|---|
| Neutralité du moteur | onze tests d'invariance : programme renommé, programmes échangés, ordre de calcul, mesures renommées ou réordonnées | `npm run audit:neutralite` |
| Convergence | erreur type des médianes par la méthode des lots (20 lots de 1 000 mondes) | `npm run audit:convergence` |
| Sensibilité | corrélations de rangs de Spearman entre paramètres tirés et résultats de 2037 | `npm run audit:sensibilite` |
| Structure | 32 hypothèses changées une à la fois, avec relevé des cas où le premier ou le dernier change | `npm run audit:structure` |
| Finances publiques | 30 programmes de stabilité et lois de programmation de 2001 à 2025 comparés au réalisé d'Eurostat | `research/audit/finances-publiques.md` |

Les sorties complètes sont dans `research/audit/sorties/`.

## La politique inchangée

La première livraison comparait chaque candidat à un scénario « à politique inchangée », sur toutes les vues de la page. Le président sortant ne peut pas se représenter et aucun candidat ne propose de tout laisser en l'état : ce scénario ne décrit donc aucun avenir possible, et le prendre pour point de comparaison donnait à lire chaque programme comme un écart à une politique que personne ne défend.

Le moteur a pourtant besoin d'un point fixe pour chiffrer une mesure. La convention retenue est celle de la Commission européenne, de la Cour des comptes et du Haut Conseil des finances publiques : la législation de fin 2026 prolongée, sans mesure nouvelle. L'audit documentaire confirme que la table du projet suit ces institutions. Sans aléa, elle donne 5,8 % de déficit et 131,0 % de dette en 2031, pour 5,9 % et 129,1 % dans le Debt Sustainability Monitor 2025 de la Commission et 5,9 % et 129,4 % dans le scénario de dérive de la Cour des comptes (juin 2026).

Trois décisions en découlent.

- Le tendanciel garde son rôle de calcul et sort de toutes les comparaisons. Un candidat se compare aux quatre autres dans le même monde, ou à la moyenne des cinq.
- Un second repère technique est ajouté : un programme vide, soumis à la même réaction budgétaire que les candidats. En 2037, il finit à 137,0 % de dette et 4,3 % de déficit en médiane, contre 148,4 % et 7,3 % pour le tendanciel. L'écart (11 points de dette) vient de la seule réaction budgétaire, pour 3,0 points de PIB d'effort cumulé.
- Les deux repères n'apparaissent que dans l'onglet Méthode, à côté de la projection de la Commission, du scénario central du FMI et des engagements de la France.

## Les objectifs annoncés n'étaient pas traités de la même façon

Dans la première livraison, un candidat qui publiait une trajectoire de déficit recevait un effort budgétaire hors programme pour s'en rapprocher. Marine Le Pen avait publié une trajectoire complète (3,7 % en 2027, 2,2 % en 2032), Édouard Philippe une cible pour 2032, Jean-Luc Mélenchon et Raphaël Glucksmann une date de stabilisation de la dette, David Lisnard rien. Le modèle créditait donc les deux premiers d'un déficit bas en 2037 et laissait le dernier sans correction. La force de la réaction dépendait aussi du type de majorité.

Le relevé des trente textes français depuis 2001 ne justifie pas ce crédit. Hors années de crise, la France a réalisé 36 à 46 % de l'ajustement annoncé à trois ans et 28 à 40 % à cinq ans, quelle que soit la couleur du gouvernement.

La règle est désormais commune : à partir du budget 2028, le solde se redresse de 0,28 point par point de déficit au-delà de 3,7 % du PIB (0,14 à 0,42 et 2,9 à 4,4 % selon le monde). C'est une fonction de réaction du type de Bohn (1998), estimée sur les budgets français de 1991 à 2025 (`scripts/calibrate_fiscal.mjs`). Une trajectoire annoncée ne vaut plus aucun effort supplémentaire. Les deux lectures écartées restent calculées et affichées dans l'onglet Programmes : programme chiffré seul, et trajectoire annoncée tenue pour acquise.

La composition de l'effort a aussi été corrigée. Elle était faite à 60 % d'économies, à l'inverse de ce que la France a pratiqué en 2011-2013 et en 2025-2026. Elle passe à 35 % d'économies et 65 % de prélèvements.

## Effet sur les résultats

Médianes de 2037 sur les mêmes 3 000 mondes. La colonne « après » inclut les corrections des audits 2 et 3.

| | Dette avant | Dette après | Déficit avant | Déficit après | Effort hors programme avant | après |
|---|---|---|---|---|---|---|
| Glucksmann | 147,5 | 140,7 | 6,0 | 4,9 | 3,0 | 4,1 |
| Le Pen | 138,6 | 143,2 | 3,6 | 4,4 | 5,0 | 4,8 |
| Lisnard | 148,6 | 139,8 | 6,2 | 4,4 | 2,8 | 4,5 |
| Mélenchon | 168,8 | 154,6 | 7,6 | 5,9 | 6,5 | 7,1 |
| Philippe | 138,7 | 137,9 | 4,0 | 4,1 | 4,0 | 3,9 |

L'ordre des médianes de dette a changé. Le programme de Marine Le Pen passe du premier rang, à égalité avec celui d'Édouard Philippe, au quatrième. Celui de David Lisnard passe du quatrième au deuxième. L'écart entre le plus haut et le plus bas se réduit de 30 à 17 points.

## Autres corrections

- Réélection : le seuil de popularité qui donne une chance sur deux passe de 36 à 41, après ajustement sur les six présidents sortants de 1981 à 2022. La réélection reste un résultat du modèle. Le second mandat est joué dans tous les mondes, et les classements sont donnés en 2032 et en 2037.
- Séries de départ rectifiées : croissance de la population, tendance de l'accès aux soins, dérive de la population carcérale, mises en chantier, électricité bas-carbone, effort de défense de la loi de programmation, rythme tendanciel des émissions (−2,1 % par an au lieu de −2,6 %).
- Lien entre l'espérance de vie et la santé : il utilisait le niveau de l'indice au lieu de son écart à la tendance.
- Dix corrections d'élasticités après relecture des sources (`research/audit/elasticites-verification.md`). Les plus lourdes : multiplicateurs des baisses d'impôts des ménages recentrés à 0,5 (Gechert, 2015 ; Ramey, 2019), effet du SMIC sur le chômage structurel abaissé (Dube, 2019 ; Cengiz et al., 2019), effet de l'emploi public sur le chômage réduit (Algan, Cahuc et Zylberberg, 2002), effet d'une restriction de l'immigration sur le PIB total renforcé, effet de la police sur la délinquance réduit d'un tiers (Chalfin et McCrary, 2015).

## Convergence

Avec 20 000 mondes, l'erreur type de la médiane de 2037 vaut au pire 0,19 point pour la dette, 0,02 point pour le déficit et le chômage, 0,08 pour le pouvoir d'achat. Une part de mondes est connue à 0,35 point près, et à 1,1 point près avec les 2 023 mondes que la page rejoue. Dix-neuf écarts de médianes entre deux programmes ne se distinguent pas du bruit ; neuf sont des égalités exactes, entre programmes qui ne touchent pas à l'indicateur.

## Ce qui déplace les résultats

Le niveau de dette de chaque programme dépend d'abord du monde : la corrélation de rangs avec les chocs de demande cumulés va de −0,67 à −0,80. L'écart entre deux programmes dépend surtout de l'école économique tirée (demande ou offre), de la persistance de l'impulsion budgétaire et du multiplicateur de la dépense : corrélations de 0,40 à 0,59 pour les paires qui opposent un programme de relance à un programme d'économies.

## Hypothèses de structure

Sur 32 variantes, 11 changent le premier ou le dernier d'au moins un des huit indicateurs suivis. Les cas les plus instructifs :

- Pouvoir d'achat : le dernier est le programme de Mélenchon dans le cas central et celui de Le Pen dans sept variantes (multiplicateurs hauts, marchés plus patients, programme chiffré seul, effets d'offre nuls).
- Chômage : le plus bas est celui du programme de Lisnard dans le cas central et celui de Glucksmann dans quatre variantes.
- Dette : la plus basse est celle du programme de Philippe dans le cas central, celle de Lisnard si les effets d'offre sont doublés ou si la règle de partage des économies est toujours tenue, celle de Glucksmann si la réaction budgétaire a la composition des économies du programme.
- Aucune des six variantes de codage (aucune contestation, aucun risque juridique, codage neutre, même soutien parlementaire pour toute mesure, retraits à 35 % pour tout type de contestation, fronde aussi coûteuse que la rue) ne change un premier ou un dernier.

Ce relevé est la raison pour laquelle la page ne publie aucun classement sans barème : sur un même critère, le premier dépend d'hypothèses que les études ne tranchent pas.

## Non vérifié

- Sans aléa, la charge d'intérêts du tendanciel atteint 4,4 % du PIB en 2036, sous les 5,3 % que publie la Commission pour la même année. Avec les chocs, la médiane monte à 5,1 % en 2037. L'écart n'a pas été recalé.
- La fonction de réaction est estimée sur 35 budgets, avec un intervalle large. Le seuil de 3,7 % n'a pas d'équivalent publié pour la France.
- L'ajustement stock-flux de la dette est fixé à 0,3 point de PIB par an, valeur qui n'a pas été relue à la source.
