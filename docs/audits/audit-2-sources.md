# Audit 2 : les angles oubliés, les sources et le codage des obstacles

Audit du 30 décembre 2026. Il a trouvé un biais dans la première livraison : la probabilité de contestation sociale était codée presque uniquement pour les mesures que la gauche et les syndicats contestent. Le codage a été refait en aveugle par trois codeurs indépendants. L'audit a aussi ajouté quatre indicateurs, retiré le sens « souhaitable » de trois autres et relu à la source quarante élasticités.

## Les angles examinés

Vingt-quatre angles absents ou peu traités ont été confrontés à six cadres de mesure reconnus : les nouveaux indicateurs de richesse de la loi du 13 avril 2015, « Comment va la vie ? » de l'OCDE, le tableau de bord des objectifs de développement durable de l'Insee, le rapport Stiglitz-Sen-Fitoussi (2009), le tableau de bord social européen et les indices internationaux d'influence. Le détail, avec 139 sources et 34 projections officielles, est dans `research/audit/couverture.md`.

Un angle entre dans le modèle s'il remplit six conditions écrites avant l'examen : il figure dans un cadre reconnu, deux programmes au moins s'en saisissent, une série publique annuelle existe, une projection officielle va jusqu'en 2037, un levier du modèle agit déjà dessus ou une étude publiée en donne l'ordre de grandeur, et l'ajout ne laisse pas l'objectif d'une famille de programmes sans contrepartie.

La dernière condition protège la neutralité. Une liste d'indicateurs avantage une famille de programmes avant toute pondération si elle mesure ses objectifs et pas ceux des autres. Le solde des retraites, objectif de trois programmes, est donc entré avec l'âge moyen de départ, objectif des deux autres.

| Angle | Décision | Raison |
|---|---|---|
| Solde du système de retraite | ajouté, sens laissé au lecteur | projection du COR jusqu'en 2037 |
| Âge moyen de départ | ajouté, sens laissé au lecteur | contrepartie du précédent |
| Sols artificialisés | ajouté, sens laissé au lecteur | contrepartie des mises en chantier |
| PIB par habitant | ajouté | le PIB total avantage un programme qui accroît la population |
| Médecins dans les territoires | tendance de l'indice d'accès aux soins recalée sur la projection de la DREES | pas de second indicateur |
| Taux d'emploi, natalité, solde courant, poids du logement | écartés | aucune élasticité sourcée pour relier les mesures à l'indicateur |
| Dissuasion, adaptation au climat, outre-mer, productivité | traités dans le contexte | pas de série annuelle projetée |
| Treize autres angles (industrie, égalité entre les femmes et les hommes, confiance, recherche, etc.) | écartés | moins de deux programmes concernés, ou pas de projection |

Trois indices composites du modèle (attractivité, démocratie libérale, influence) étaient présentés avec un sens souhaitable. Leurs composantes relèvent de choix de position, par exemple l'entente avec l'Union européenne ou la fiscalité du capital, et le poids de chaque composante est déjà une pondération. Leur sens est désormais laissé au lecteur.

Seize corrections de séries ont été proposées, dont onze contredisaient une valeur du projet ou la rendaient périmée. Elles sont appliquées (voir le rapport du premier audit).

## Les élasticités relues à la source

Quarante valeurs de `research/contexte/elasticites.json` ont été confrontées au document cité : 26 confirmées, 8 corrigées, 6 introuvables dans la source. L'examen de l'ensemble ne trouve pas de penchant uniforme pour une famille de programmes. Il relève un léger penchant du côté de l'offre dans le bloc budgétaire : à six ans, le modèle conserve 85 % de l'effet de la source pour l'impôt sur les sociétés et environ 70 % pour les cotisations des employeurs, contre 59 % pour la dépense publique, 54 % pour l'impôt sur le revenu et 45 % pour la TVA. Dix corrections ont été appliquées. Les variantes « multiplicateurs hauts », « effets d'offre nuls » et « effets d'offre doublés » du premier audit mesurent ce que ce penchant déplace.

## La contestation sociale était codée d'un seul côté

Dans la première livraison, chaque mesure portait une probabilité de contestation choisie dans un barème de douze types. Onze décrivaient des mesures contestées par les syndicats ou par la gauche. La somme des probabilités atteignait 4,85 pour le programme de David Lisnard et 4,65 pour celui d'Édouard Philippe, contre 0,45 pour celui de Raphaël Glucksmann et 0,30 pour celui de Jean-Luc Mélenchon.

L'histoire ne confirme pas cette asymétrie. Une liste de 69 épisodes de 1981 à 2026 (`research/audit/politique.md`) montre des gouvernements de gauche contestés à un rythme voisin de celui des autres : école privée en 1984, routiers en 1992, chasseurs en 1998, carburants en 2000, mariage en 2013, loi travail en 2016. Sur 55 épisodes contestés, 19 mesures ont été retirées (35 %), 22 adoucies et 14 maintenues. La forme compte : après un mouvement de rue ou de grève, 44 % des mesures sont retirées ; après une fronde de profession ou du patronat, 19 % sont retirées et 71 % adoucies.

Le barème a été réécrit en seize types, avec une question unique pour toute mesure : quand un gouvernement a tenté ce type de mesure depuis 1981, à quelle fréquence une contestation organisée de portée nationale a-t-elle suivi ? Chaque type porte une probabilité, une forme (rue ou fronde) et une probabilité de retrait tirées de la liste.

## Un codage refait en aveugle

Changer le barème ne suffisait pas : la même main aurait recodé les 213 mesures en connaissant leur auteur. Le protocole suivi est celui de l'analyse de contenu (Krippendorff, 2018).

1. Les 213 mesures sont anonymisées : nom du candidat, du parti et du programme retirés, ordre mélangé (`research/audit/codage/anonymiser.mjs`).
2. Une consigne écrite fixe les seize types, quatre classes de risque juridique, le nombre de familles politiques favorables et le véhicule juridique minimal (`consigne.md`).
3. Trois codeurs travaillent séparément, sans voir le codage d'origine ni celui des autres.
4. Les désaccords sont tranchés par une règle écrite d'avance : majorité pour le type, médiane pour le reste (`reconcilier.mjs`).

Les trois codeurs sont des agents d'intelligence artificielle du même modèle, lancés sans mémoire commune. Leur accord mesure la clarté de la consigne. Il ne prouve pas l'absence d'un biais que les trois partageraient.

| Variable | Alpha de Krippendorff | Unanimité sur 213 |
|---|---|---|
| Type de contestation | 0,92 | 196 |
| Risque juridique | 0,88 | 172 |
| Véhicule minimal | 0,86 | 182 |
| Nombre de familles favorables | 0,60 | 109 |

Le seuil d'usage est 0,80, et 0,67 pour des conclusions provisoires. Le nombre de familles favorables passe sous ce second seuil ; la variante « même soutien parlementaire pour toute mesure » montre qu'il ne change aucun premier ni dernier.

L'accord entre le codage d'origine et le codage réconcilié est de 0,57 pour la contestation et de 0,56 pour le risque juridique. Le premier codage n'était donc pas reproductible.

| | Mesures contestables, avant | après | Risque juridique moyen (0 à 3), avant | après |
|---|---|---|---|---|
| Glucksmann (41 mesures) | 3 | 15 | 0,37 | 0,37 |
| Le Pen (45) | 9 | 18 | 0,33 | 0,80 |
| Lisnard (44) | 17 | 25 | 0,02 | 0,39 |
| Mélenchon (45) | 2 | 20 | 0,71 | 0,82 |
| Philippe (38) | 15 | 24 | 0,61 | 0,53 |

## Écarts au protocole

- Deux descriptions contenaient le mot « candidate » au féminin, ce qui désignait une personne. Les codeurs A et B les ont vues ainsi. Elles ont été corrigées avant le passage du codeur C, et les deux mesures ne figurent pas parmi les désaccords.
- Deux règles de réconciliation ont été ajoutées après lecture du troisième codage. La règle 3 bis retire le risque juridique d'une mesure dont l'obstacle est déjà compté comme un refus européen (deux mesures). La règle 5 bis conserve le lien entre une baisse de CSG et les économies qui la financent, fait tiré de la règle de partage publiée par le candidat et invisible pour les codeurs (une mesure). Les variantes « aucun risque juridique » et « règle de partage jamais tenue » en bornent l'effet.
- Dix-sept désaccords sur le type ont été tranchés à deux contre un. La liste est dans `research/audit/codage/reconciliation.txt`.

## Recalage politique

Après le recodage, le bloc politique a été recalé sur les parts de promesses tenues observées : 65 % avec une majorité absolue, 50 % avec une majorité relative, 28 % en cohabitation (Thomson et al., 2017, sur plus de 20 000 promesses dans douze pays, et les décomptes français de Partipol et de Lui Président). Trois paramètres ont bougé : le soutien de base passe de 0,50 à 0,59, le plafond de cohabitation de 0,05 à 0,12, la probabilité de vote en majorité absolue de 0,90 à 0,91. Le modèle rend 64,4 %, 50,3 % et 27,3 % sur 20 000 mondes.

## Ce qui reste asymétrique

Un programme subit en moyenne 0,36 épisode contesté par an dans la simulation, contre 1,21 dans l'histoire récente. L'écart est attendu : seules les mesures des programmes peuvent être contestées, alors que beaucoup de conflits naissent de décisions prises en cours de mandat.

Les mouvements de rue restent plus nombreux pour les programmes de Lisnard et de Philippe (2,7 et 2,8 par décennie) que pour ceux de Le Pen (0,6), de Glucksmann (0,3) et de Mélenchon (aucun). Cette différence vient de la liste historique : les retraites, le droit du travail et les suppressions de postes ont mis des gens dans la rue, les hausses d'impôts sur le capital ont produit des frondes. Elle n'est plus un choix du codeur, et la variante « une fronde coûte autant qu'un mouvement de rue » ne change aucun premier ni dernier.

## Non vérifié

- Onze points de la relecture des élasticités : six valeurs introuvables dans la source citée, treize documents non ouverts, et les textes complets du NBER, du FMI, de l'OCDE et de l'OBR inaccessibles (erreurs 403).
- Les taux de Thomson et al. (2017) ont été relevés sur les graphiques du manuscrit accepté, à un point près.
- Les probabilités de majorité aux législatives sont des estimations raisonnées, sans série statistique.
- Le modèle de réélection ne prévoit pas de rebond de popularité après une cohabitation.
- Un communiqué du 23 décembre 2026 fixant le scrutin aux 11 et 25 avril 2027 n'a été lu que par un extrait de moteur de recherche. La page affiche ces dates ; des notes de recherche antérieures mentionnent les 18 avril et 2 mai.
