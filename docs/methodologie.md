# Méthode du modèle

Le modèle simule la France année par année de 2027 à 2037, pour un président et un programme donnés, dans un monde tiré au hasard. Ce document décrit ce que fait `engine/engine.js`, d'où viennent les paramètres de `engine/params.js` et ce que le modèle ne sait pas faire. L'onglet « Méthode » de la page en donne la version courte.

## Ce qu'une simulation produit

Une simulation prend un programme (`engine/programmes/<candidat>.json`), un jeu de paramètres politiques (`engine/candidates.js`) et une graine. Elle rend 44 séries annuelles, le sort de chaque mesure (appliquée, bloquée, censurée, retirée, rejetée par référendum, abandonnée, pas encore tentée) et un journal d'événements datés.

Tout est calculé en écart à un tendanciel, la législation de fin 2026 prolongée sans mesure nouvelle. Sans mesure et sans choc, le modèle reproduit ce tendanciel à la décimale près. Ce choix évite de refaire une prévision complète de l'économie française : le modèle n'a qu'à dire ce qu'un programme et un monde changent par rapport à des projections publiées.

## Le tendanciel et le programme vide

`P.ref` assemble des projections officielles de dates différentes : Banque de France (décembre 2026) pour la croissance, l'inflation et le chômage jusqu'en 2029, Conseil d'orientation des retraites ensuite, Haut Conseil des finances publiques pour le solde primaire, programmation pluriannuelle de l'énergie pour l'électricité bas-carbone. Le point de départ (`P.start`) décrit la fin 2026 : croissance de 0,2 %, chômage de 8,3 %, déficit de 5,4 % du PIB, dette de 119,6 %, écart de taux à dix ans avec l'Allemagne de 142 points de base. Les 718 valeurs sourcées de `research/contexte/etat-france-2026.json` donnent le détail.

La charge d'intérêts et la dette du tendanciel ne sont pas reprises des projections : le modèle les calcule, parce que l'écart de taux réagit à la dette. Sans aléa, il donne 5,8 % de déficit et 131,0 % de dette en 2031, pour 5,9 % et 129,1 % dans la projection de la Commission européenne et 5,9 % et 129,4 % dans le scénario de dérive de la Cour des comptes.

Le tendanciel ne décrit aucun avenir possible : le président sortant ne se représente pas et aucun candidat ne propose de tout laisser en l'état. Il sert de point fixe au calcul et n'entre dans aucune comparaison de la page. Un second repère technique, le programme vide (`emptyProgramme`), ne contient aucune mesure et subit la réaction budgétaire commune décrite plus bas. Les deux repères ne figurent que dans l'onglet Méthode. Un candidat se compare aux quatre autres dans le même monde, ou à la moyenne des cinq.

## Le monde

`genWorld(graine)` tire tout ce qui ne dépend pas du président, une fois, et le même tirage sert aux cinq candidats et aux deux repères techniques. Un écart entre deux candidats dans un même monde ne doit rien à la chance.

Le tirage comprend :

- le cycle mondial, un scénario d'énergie pour 2027 et 2028 (quatre scénarios pondérés 25, 45, 20 et 10 %), les chocs rares (crise financière à 2 % par an, pandémie à 2 %, récession mondiale à 3,5 %, choc énergétique à 9 %, crise à Taïwan à 3 %), avec une perte durable de PIB après les crises ;
- le taux allemand à dix ans, l'inflation importée, les droits de douane américains ;
- la politique américaine après 2028, 2032 et 2036, et la guerre en Ukraine, décrite par une chaîne à quatre états (guerre, cessez-le-feu, paix, escalade) ;
- les événements climatiques, dont la probabilité monte de 1,2 point par an, les attentats, les crises migratoires ;
- l'école économique du monde : chaque élasticité est tirée dans sa fourchette, et un facteur commun pousse ensemble les paramètres favorables à la demande ou à l'offre. Un second facteur règle la nervosité des marchés ;
- la chance politique : les nombres qui décident des législatives, des censures et des dissolutions.

Les chocs de demande sont recentrés année par année sur l'ensemble des mondes, pour que la médiane des simulations du tendanciel reste sur la trajectoire officielle. Les pertes durables ne le sont pas : elles tirent la moyenne vers le bas, comme dans les données.

## Les programmes

Le format et le barème de chiffrage sont décrits dans `docs/format-programme.md`. Quatre règles pèsent sur les résultats.

Le chiffrage suit la même échelle pour tous. La valeur centrale d'une ligne est la médiane des chiffrages de tiers quand il y en a. Une dépense que seul le candidat chiffre est tirée entre 90 et 140 % du montant annoncé. Une économie ou une recette que seul le candidat chiffre reçoit un rendement tiré au sort, dans une fourchette qui dépend de la précision de l'annonce : 50 à 100 % pour une mesure détaillée, 25 à 80 % pour un principe, 10 à 50 % pour un objectif global sans mesure. Un montant donné par une seule source sans fourchette reçoit une marge de 20 % de part et d'autre.

Une baisse d'impôts que le candidat conditionne à ses économies par une règle publiée (`tied`) est appliquée au prorata des économies que le modèle réalise.

Un objectif de déficit ou de dette annoncé ne vaut aucun effort supplémentaire. Depuis 2001, la France a réalisé 28 à 40 % de l'ajustement annoncé à cinq ans dans ses programmes de stabilité, quelle que soit la majorité (`research/audit/finances-publiques.md`). La même réaction budgétaire s'applique donc à tous à partir du budget 2028 : le solde se redresse de 0,28 point par point de déficit au-delà de 3,7 % du PIB (0,14 à 0,42 et 2,9 à 4,4 % selon le monde), dans la limite de 1,2 point par an. C'est une fonction de réaction du type de Bohn (1998), estimée sur les budgets français de 1991 à 2025 (`scripts/calibrate_fiscal.mjs`). L'effort se compose à 35 % d'économies et à 65 % de prélèvements, comme en 2011-2013 et en 2025-2026. La page l'affiche sous le nom de réaction budgétaire hors programme, et l'onglet Programmes donne deux autres lectures : programme chiffré seul, trajectoire annoncée tenue pour acquise.

Le programme vaut pour le premier mandat. Au second, les mesures non tentées gardent une chance réduite de moitié, et rien n'est ajouté.

## La politique

L'Assemblée élue en 2024 siège jusqu'en juin 2029. Le modèle suppose une dissolution dès 2027, sauf pour un candidat qui annonce gouverner avec l'Assemblée en place. Les législatives donnent une majorité absolue, une majorité relative ou une cohabitation, avec des probabilités propres à chaque candidat (`engine/candidates.js`), tirées des projections en sièges disponibles fin 2026 et des précédents de 2017, 2022 et 2024.

Chaque année, une mesure en attente est tentée avec une probabilité qui dépend de sa priorité (55, 25 ou 12 %). Elle passe selon sa voie : loi ou loi de finances (91 % avec une majorité absolue, sinon la probabilité de coalition corrigée du nombre de familles politiques favorables à la mesure), révision constitutionnelle (accord du Sénat en plus), référendum de l'article 11 (selon la popularité du président), accord européen, décret, décision diplomatique. Une mesure votée peut être censurée en tout ou partie par un juge, avec les probabilités de `research/contexte/politique-institutions.md`. Une mesure peut aussi être contestée. Seize types de mesures portent chacun une probabilité de contestation, une forme (mouvement de rue ou fronde d'une profession) et une probabilité de retrait, tirées de 69 épisodes français de 1981 à 2026 (`research/audit/politique.md`). Après un mouvement de rue, une mesure maintenue garde 78 % de son effet ; après une fronde, 65 %.

Le type de contestation, le risque juridique, le véhicule minimal et le nombre de familles favorables de chacune des 213 mesures ont été codés en aveugle par trois codeurs, sur des descriptions sans nom de candidat ni de parti (`research/audit/codage/`). L'alpha de Krippendorff vaut 0,92 pour la contestation, 0,88 pour le risque juridique, 0,86 pour le véhicule et 0,60 pour le nombre de familles.

La popularité suit le profil moyen des sept mandats de la Ve République depuis 1981, corrigé du pouvoir d'achat, du chômage, des mouvements sociaux et des crises. En majorité relative, le gouvernement risque la censure chaque année, et le président peut dissoudre à nouveau.

La réélection de 2032 est imposée, pour comparer des bilans sur dix ans. Le modèle garde la probabilité de réélection qu'il estimait (une chance sur deux à 41 % d'opinions favorables, seuil ajusté sur les six sortants de 1981 à 2022) et la page l'affiche. Les classements sont donnés en 2032 et en 2037.

## L'économie

L'écart de production suit un processus autorégressif (persistance de 0,82 au centre). Il reçoit l'impulsion budgétaire de l'année, pondérée par un multiplicateur propre à chacune des treize catégories budgétaires (de 0,2 pour les impôts des entreprises à 1,0 pour l'investissement public, valeurs de FIPECO, du modèle Mésange et de l'OFCE), le choc mondial, la variation des taux et de l'incertitude, les mouvements sociaux.

Le PIB potentiel bouge avec les effets d'offre : âge de la retraite, durée du travail, cotisations, fiscalité du capital, investissement public, immigration de travail, et les 72 leviers structurels de `P.levers`, chacun avec son délai. Le chômage suit la loi d'Okun (coefficient de 0,40 au centre, estimé à 0,30 sur 43 ans de données françaises) et le chômage structurel. L'inflation suit une courbe de Phillips, les prix de l'énergie, la TVA et les droits de douane.

Le pouvoir d'achat par habitant combine la croissance, les transferts et prélèvements des ménages et l'inflation. La pauvreté et les inégalités réagissent au chômage et aux transferts ciblés.

## Les finances publiques et les marchés

Le solde primaire part de celui du tendanciel, retire le coût net des mesures appliquées, ajoute la réaction budgétaire, ajoute les recettes liées à la croissance (57 % de l'écart de production au centre) et à l'offre. La charge d'intérêts suit le taux apparent de la dette, qui rejoint le taux de marché à mesure que la dette se refinance (environ 12 % par an). La dette s'en déduit.

L'écart de taux avec l'Allemagne dépend de la dette, du déficit et de l'incertitude politique. Ses coefficients passent d'un régime calme (1,5 point de base par point de dette au centre) à un régime de tension (6,3), selon un indice de nervosité qui monte avec la dette au-delà de 130 % du PIB, le déficit au-delà de 6 % et l'incertitude. Le panel de la zone euro de 1999 à 2025 donne 0,7 à 1,1 point de base en temps calme et 6,3 en 2010-2014.

Au-delà de 250 points de base, ou après un saut de 105 points en un an, le modèle ouvre un épisode de tension. Si la France respecte le droit de l'Union, la BCE plafonne l'écart autour de 300 points. Dans huit cas sur dix l'exécutif engage un plan de rigueur de trois ans (cible de 3 %, effort jusqu'à 1,5 point par an, mesures coûteuses réduites de 30 %). S'il refuse, la BCE ne renouvelle pas son soutien. Au-delà de 480 points, un plan d'assistance s'impose.

## Société, climat, international

Les indices d'accès aux soins, de niveau scolaire, de violences, de logement, d'immigration, d'émissions et de prix de l'électricité partent d'une tendance et réagissent aux leviers des programmes. Les effets viennent de `research/contexte/elasticites.md`.

L'influence internationale est un indice construit par le modèle, calé en 2026 sur le Global Soft Power Index. Il agrège l'entente avec les partenaires européens, les capacités militaires, l'aide au développement, l'indice de démocratie libérale, le poids économique et les relations bilatérales. Les relations avec les États-Unis, la Chine, la Russie, l'Allemagne et l'Afrique sont des indices de 0 à 100 qui réagissent aux positions du candidat et à l'état du monde.

Ces indices n'ont pas d'équivalent publié. Leur niveau a peu de sens, leurs écarts entre candidats en ont davantage.

### Deux mesures des violences

Depuis le 2 janvier 2027, le modèle suit à part les violences entre personnes (indice calé sur l'enquête de victimation et les homicides) et les tués et blessés graves lors d'interventions de police (recensement de l'IGPN recoupé avec des sources indépendantes, en indice). Le second dépend des mouvements de rue de l'année, de la doctrine de police et des effectifs, avec des fourchettes larges qui incluent l'absence d'effet. Ses paramètres se tirent dans des suites aléatoires à part, de sorte que les autres résultats de chaque monde sont restés identiques. Le détail et les sources sont dans `research/contexte/interventions-de-police.md`.

## Le choix de la méthode

Le modèle combine des équations écrites à la main, qui décrivent les mécanismes, et un tirage de Monte-Carlo, qui les rejoue dans des milliers de mondes pour mesurer l'incertitude. Aucun réseau de neurones ne produit de prédiction.

Les données manquent pour un apprentissage profond. Un réseau apprend sur des milliers d'exemples, et la France offre moins de quatre-vingts années de comptes nationaux et onze présidentielles au suffrage direct. Dans la compétition de prévision M4 (100 000 séries, 2018), les méthodes d'apprentissage pur ont été moins précises que les méthodes statistiques de référence, et la méthode gagnante mêlait un lissage exponentiel et un réseau récurrent entraîné sur l'ensemble des séries (Makridakis, Spiliotis et Assimakopoulos, International Journal of Forecasting, 2020).

Les programmes sortent de l'historique. Un réseau reproduit les régularités du passé, alors que plusieurs mesures n'ont jamais été appliquées en France et qu'une politique nouvelle modifie les comportements que le passé a enregistrés (Lucas, 1976). Une équation dit par quel mécanisme une mesure agit, ce qui permet de la simuler sans l'avoir observée.

Chaque chiffre doit pouvoir se vérifier. Une équation et sa source se lisent ligne à ligne, ce que les poids d'un réseau ne permettent pas, et un biais en faveur d'un candidat y passerait inaperçu.

L'estimation sur données sert là où les données suffisent : régressions pour la loi d'Okun, la courbe de Phillips et l'écart de taux, fréquences historiques pour les récessions et les crises, études de promesses tenues pour l'application des programmes (section Calage). Le tirage de Monte-Carlo propage ces incertitudes jusqu'aux résultats. Il mesure ce que l'on ignore et laisse intacte une erreur d'équation.

Un modèle hybride se défend dans un seul ordre : la structure d'abord, l'apprentissage ensuite, sur ce que les données permettent d'identifier, c'est-à-dire la loi des chocs ou l'écart systématique entre le modèle et le passé (Kennedy et O'Hagan, 2001). Un réseau corrigé par Monte-Carlo ne tient pas, puisqu'un tirage aléatoire élargit une fourchette sans déplacer une prédiction fausse. Le contrôle des fourchettes sur un panel de 21 économies avancées applique ce principe (section Calage). Les références de cette section sont citées de mémoire bibliographique et n'ont pas été rouvertes le 2 janvier 2027.

## Calage

`calibration/calibrate.py` estime sur données publiques la loi d'Okun, la courbe de Phillips (R² de 0,84), l'équation d'écart de taux, la fréquence des années de recul du PIB (13,3 % dans les pays avancés depuis 1980) et celle des crises financières (1,96 % par an et par pays depuis 1950 dans la base Jordà, Schularick et Taylor). `scripts/calibrate_engine.mjs` vérifie ensuite que le tendanciel simulé reste proche des projections officielles et que les fréquences simulées restent proches des fréquences observées.

Les taux d'application des programmes sont calés sur les études de promesses tenues : environ 65 % avec une majorité absolue, 50 % avec une majorité relative, 28 % en cohabitation (Thomson et al., 2017 ; `research/audit/politique.md`). Sur 20 000 mondes, la part des mesures en vigueur fin 2031, en entier ou en partie, vaut en moyenne des cinq candidats 64 %, 50 % et 27 % selon la première majorité (`node scripts/calibrate_politics.mjs`).

Les fourchettes à cinq et dix ans sont confrontées à l'histoire de 21 économies avancées depuis 1980 (`calibration/backtest_panel.py`, 738 fenêtres de cinq ans pondérées par leur ressemblance avec la France de 2026). La dette et la croissance tiennent. L'aléa propre du chômage a été relevé de 0,22 à 0,41 point par an, valeur tirée du résidu de la loi d'Okun française, après que le contrôle a montré une fourchette trop étroite à cinq ans. Résultats et limites : `research/audit/couverture-panel.md`.

## Limites

Les programmes sont incomplets fin décembre 2026. Plusieurs candidats n'ont publié ni chiffrage ni trajectoire, et les montants marqués `est` dans les fichiers sont des estimations du modèle.

Les élasticités viennent d'études qui isolent une mesure. Le modèle les additionne, alors qu'un programme entier peut produire des effets que la somme ne décrit pas. Quarante valeurs ont été relues à la source : 26 confirmées, 8 corrigées, 6 introuvables dans le document cité. Les autres viennent de résumés d'études ; `research/audit/elasticites-verification.md` en donne la liste.

Les probabilités politiques (majorités, coalition, censure, accord européen) sont des estimations raisonnées. Aucune série statistique ne permet de les estimer pour une configuration inédite.

Le modèle est annuel et national. Il ne voit ni les territoires, ni les secteurs, ni les ménages un par un. Il ne modélise pas la réaction de l'opposition, des syndicats ou des partenaires étrangers au-delà de quelques probabilités.

Dix ans dépassent l'horizon de toute prévision. Les éventails décrivent ce que les hypothèses impliquent. Ils s'élargissent vite, et un écart entre deux candidats plus petit que la largeur de l'éventail ne permet pas de conclure.

## Classements

La page ne classe personne sans barème. Les règles, les barèmes calculés et la preuve qu'un barème place ou non un candidat en tête sont dans `engine/ranking.js` et dans `docs/audits/audit-3-neutralite.md`. Les trois rapports d'audit du dossier `docs/audits/` décrivent ce qui a changé depuis la première version et ce qui n'a pas pu être vérifié.

## Reproduire

```bash
node scripts/batch.mjs 20000
```

Les graines sont fixes (`m0` à `m19999` pour le calcul en série, `w0` à `w2022` pour la carte de la page) : deux exécutions donnent les mêmes résultats. `npm run audit` relance les quatre contrôles du moteur (neutralité, convergence, sensibilité, hypothèses de structure).
