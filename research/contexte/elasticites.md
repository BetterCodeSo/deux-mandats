# Élasticités : des mesures aux effets

Ce document donne, canal par canal, l'ordre de grandeur de l'effet d'une mesure sur l'économie et la société. Les mêmes valeurs servent pour les cinq programmes. Il a été arrêté le 29 décembre 2026. Les tableaux sont produits à partir de `elasticites.json`, qui contient une note par ligne.

Chaque note du JSON dit comment la valeur a été obtenue. « Lu dans le document » : la source a été ouverte. « Source secondaire lue » : un article ou un institut rapporte la source d'origine. « Extrait de moteur de recherche » : le document n'a pas été ouvert, la valeur est à vérifier avant publication. « Choisie par nous » : la centrale ou les bornes relèvent d'un choix de calibrage. `null` signifie qu'aucune valeur n'a été trouvée.

## 1. Multiplicateurs budgétaires

Une coupe de 1 point de PIB dans la dépense réduit le PIB d'environ 0,8 % la première année et 1 % la troisième, puis l'effet se résorbe lentement. L'impôt agit moins vite. Les cotisations employeurs font exception : leur effet grandit avec le temps dans Mésange, alors qu'il reste faible dans le modèle I-MIP publié par le COR.

| Paramètre | Centrale | Basse | Haute | Unité | Source |
|---|---|---|---|---|---|
| Multiplicateur de la dépense publique, année 1 | 0,78 | 0,4 | 1,1 | euro de PIB par euro | [Institut Avant-garde, Redresser les finances publiques, tableau 7](https://www.institutavantgarde.fr/wp-content/uploads/2025/10/Institut_avant-garde-Redresser-les-finances-publiques.pdf) |
| Multiplicateur de la dépense publique, année 3 | 1,03 | 0,6 | 1,4 | euro de PIB par euro | [Institut Avant-garde, Redresser les finances publiques, tableau 7](https://www.institutavantgarde.fr/wp-content/uploads/2025/10/Institut_avant-garde-Redresser-les-finances-publiques.pdf) |
| Multiplicateur de la dépense publique, année 5 | 0,86 | 0,3 | 1,2 | euro de PIB par euro | [Institut Avant-garde, Redresser les finances publiques, tableau 7](https://www.institutavantgarde.fr/wp-content/uploads/2025/10/Institut_avant-garde-Redresser-les-finances-publiques.pdf) |
| Multiplicateur de l'investissement public à deux ans | 1,4 | 1,0 | 1,7 | euro de PIB par euro | [FIPECO, d'après Mésange 2017 (DG Trésor, Insee)](https://fipeco.fr/fiche/Leffet-multiplicateur-dune-variation-du-d%C3%A9ficit-public) |
| Hausse des cotisations employeurs, année 1 | -0,2 | -0,5 | -0,1 | % du PIB par point de PIB de mesure | [Institut Avant-garde, Redresser les finances publiques, tableau 7](https://www.institutavantgarde.fr/wp-content/uploads/2025/10/Institut_avant-garde-Redresser-les-finances-publiques.pdf) |
| Hausse des cotisations employeurs, année 5 | -0,97 | -1,3 | -0,25 | % du PIB par point de PIB de mesure | [Institut Avant-garde, Redresser les finances publiques, tableau 7](https://www.institutavantgarde.fr/wp-content/uploads/2025/10/Institut_avant-garde-Redresser-les-finances-publiques.pdf) |
| Hausse de TVA, année 1 | -0,32 | -0,5 | -0,2 | % du PIB par point de PIB de mesure | [Institut Avant-garde, Redresser les finances publiques, tableau 7](https://www.institutavantgarde.fr/wp-content/uploads/2025/10/Institut_avant-garde-Redresser-les-finances-publiques.pdf) |
| Hausse de TVA, année 5 | -0,81 | -1,0 | -0,3 | % du PIB par point de PIB de mesure | [Institut Avant-garde, Redresser les finances publiques, tableau 7](https://www.institutavantgarde.fr/wp-content/uploads/2025/10/Institut_avant-garde-Redresser-les-finances-publiques.pdf) |
| Hausse d'impôt sur le revenu ou de CSG, année 1 | -0,41 | -0,6 | -0,2 | % du PIB par point de PIB de mesure | [Institut Avant-garde, Redresser les finances publiques, tableau 7](https://www.institutavantgarde.fr/wp-content/uploads/2025/10/Institut_avant-garde-Redresser-les-finances-publiques.pdf) |
| Hausse d'impôt sur le revenu ou de CSG, année 3 | -0,88 | -1,1 | -0,5 | % du PIB par point de PIB de mesure | [Institut Avant-garde, Redresser les finances publiques, tableau 7](https://www.institutavantgarde.fr/wp-content/uploads/2025/10/Institut_avant-garde-Redresser-les-finances-publiques.pdf) |
| Hausse d'impôt sur les sociétés, année 5 | -0,4 | -0,8 | -0,2 | % du PIB par point de PIB de mesure | [Institut Avant-garde, Redresser les finances publiques, tableau 7](https://www.institutavantgarde.fr/wp-content/uploads/2025/10/Institut_avant-garde-Redresser-les-finances-publiques.pdf) |
| Hausse d'impôt sur le patrimoine, toutes années | -0,2 | -0,5 | 0 | % du PIB par point de PIB de mesure | [Institut Avant-garde, Redresser les finances publiques, tableau 7](https://www.institutavantgarde.fr/wp-content/uploads/2025/10/Institut_avant-garde-Redresser-les-finances-publiques.pdf) |
| Amélioration du solde public pour +1 point de PIB | 0,57 | 0,5 | 0,6 | point de PIB | [Institut Avant-garde, Redresser les finances publiques, tableau 7](https://www.institutavantgarde.fr/wp-content/uploads/2025/10/Institut_avant-garde-Redresser-les-finances-publiques.pdf) |
| Majoration du multiplicateur en récession ou au plancher des taux | null | null | null | euro de PIB par euro | voir note du JSON |


Le multiplicateur monte en récession. [Blanchard et Leigh](https://www.nber.org/papers/w18779) l'ont estimé à environ 1,6 en Europe en 2010-2012, contre 0,5 supposé par les prévisionnistes. La [BCE](https://www.ecb.europa.eu/pub/economic-research/resbull/2018/html/ecb.rb180905.en.html) le trouve inférieur à 1. Avec un chômage de 8,2 % et un taux directeur à 2,75 %, la France de fin 2026 n'est pas au plancher des taux.

Précédents : zone euro 2010-2013 et consolidation française de 2025-2026 (voir canal 8 pour la part de l'incertitude).

## 2. Retraites

Les trois modèles comparés par le COR en mars 2026 s'accordent sur le PIB à dix ans (+0,5 à +0,7 % par année d'âge) et divergent sur le chômage. L'OFCE le fait monter de 0,3 point à cinq ans, l'I-MIP le fait baisser.

| Paramètre | Centrale | Basse | Haute | Unité | Source |
|---|---|---|---|---|---|
| Âge légal +1 an, effet sur le PIB après 1 an | 0,1 | 0,01 | 0,21 | % du PIB | [COR, simulations macroéconomiques des leviers d'équilibre (DG Trésor, OFCE, I-MIP)](https://www.cor-retraites.fr/sites/default/files/2026-03/Doc_02_Simul%20macro%C3%A9co%20leviers%20d%27%C3%A9quilibre.pdf) |
| Âge légal +1 an, effet sur le PIB après 5 ans | 0,44 | 0,36 | 0,5 | % du PIB | [COR, simulations macroéconomiques des leviers d'équilibre (DG Trésor, OFCE, I-MIP)](https://www.cor-retraites.fr/sites/default/files/2026-03/Doc_02_Simul%20macro%C3%A9co%20leviers%20d%27%C3%A9quilibre.pdf) |
| Âge légal +1 an, effet sur le PIB après 10 ans | 0,6 | 0,49 | 0,71 | % du PIB | [COR, simulations macroéconomiques des leviers d'équilibre (DG Trésor, OFCE, I-MIP)](https://www.cor-retraites.fr/sites/default/files/2026-03/Doc_02_Simul%20macro%C3%A9co%20leviers%20d%27%C3%A9quilibre.pdf) |
| Âge légal +1 an, effet sur l'emploi après 5 ans | 142 000 | 140 000 | 172 000 | emplois | [COR, simulations macroéconomiques des leviers d'équilibre (DG Trésor, OFCE, I-MIP)](https://www.cor-retraites.fr/sites/default/files/2026-03/Doc_02_Simul%20macro%C3%A9co%20leviers%20d%27%C3%A9quilibre.pdf) |
| Âge légal +1 an, effet sur le taux de chômage après 5 ans | 0 | -0,44 | 0,31 | point | [COR, simulations macroéconomiques des leviers d'équilibre (DG Trésor, OFCE, I-MIP)](https://www.cor-retraites.fr/sites/default/files/2026-03/Doc_02_Simul%20macro%C3%A9co%20leviers%20d%27%C3%A9quilibre.pdf) |
| Âge légal +1 an, solde primaire public après 5 ans | 0,4 | 0,19 | 0,4 | point de PIB | [COR, simulations macroéconomiques des leviers d'équilibre (DG Trésor, OFCE, I-MIP)](https://www.cor-retraites.fr/sites/default/files/2026-03/Doc_02_Simul%20macro%C3%A9co%20leviers%20d%27%C3%A9quilibre.pdf) |
| Âge légal +1 an, solde primaire public après 10 ans | 0,5 | 0,25 | 0,59 | point de PIB | [COR, simulations macroéconomiques des leviers d'équilibre (DG Trésor, OFCE, I-MIP)](https://www.cor-retraites.fr/sites/default/files/2026-03/Doc_02_Simul%20macro%C3%A9co%20leviers%20d%27%C3%A9quilibre.pdf) |
| Relèvement de 60 à 62 ans : hausse de la probabilité d'être au chômage à 60 ans | 7 | null | null | point | [FIPECO, Reculer ou avancer l'âge de la retraite](https://fipeco.fr/commentaire/Reculer%20ou%20avancer%20l'%C3%A2ge%20de%20la%20retraite) |
| Éviction vers l'invalidité et les minima | 0,2 | null | null | point de PIB pour +2 ans | [FIPECO, Reculer ou avancer l'âge de la retraite](https://fipeco.fr/commentaire/Reculer%20ou%20avancer%20l'%C3%A2ge%20de%20la%20retraite) |
| Retour à 62 ans, coût pour le système de retraite en 2035 | 10,4 | null | null | Md€ par an | [Cour des comptes 2025, citée par Public Sénat](https://www.publicsenat.fr/actualites/emploi/retraites-si-vous-abrogez-la-reforme-de-2023-cest-10-milliards-deuros-de-plus-quil-faut-trouver-souligne-pierre-moscovici) |
| Retraite à 60 ans avec 40 annuités | 26,5 | 23,5 | null | Md€ par an | [Institut Montaigne, chiffrage législatives 2022](https://www.institutmontaigne.org/presidentielle-2022/legislatives-2022/rassemblement-national/restaurer-la-retraite-a-60-ans-a-taux-plein-avec-40-annuites-et-revaloriser-le-minimum-vieillesse-2) |
| Coût annuel de transition vers la capitalisation au Chili, années 1980 | 5 | null | null | % du PIB par an | [IREF, Chile, Sweden and Poland](https://en.irefeurope.org/publications/online-articles/article/fully-funded-pension-systems-chile-sweden-and-poland-show-the-way/) |
| Coût de transition pour une dose de capitalisation en France | null | null | null | % du PIB par an | voir note du JSON |


La suspension de la réforme de 2023 court jusqu'au 1er janvier 2028 et coûte environ 1,4 Md€ en 2027 selon [Franceinfo](https://www.franceinfo.fr/economie/retraite/reforme-des-retraites/la-suspension-de-la-reforme-des-retraites-coutera-1-4-milliard-d-euros-en-2027-les-complementaires-sante-et-les-retraites-mis-a-contribution_7570171.html). C'est le point de départ de toute mesure d'âge.

Précédents. Le Chili a payé environ 5 % du PIB par an de transition dans les années 1980. La Suède consacre 2,5 points de cotisation à la capitalisation, sur 18,5, et a financé la transition par des excédents accumulés auparavant (extraits de recherche). Les Pays-Bas n'ont pas été documentés.

## 3. SMIC et coût du travail

Le désaccord entre économistes est d'un facteur dix. Les études sur données françaises des années 1990 et 2000 donnent des pertes élevées ; l'OFCE et les expériences étrangères récentes donnent des pertes faibles. Le modèle devrait tirer dans toute la fourchette.

| Paramètre | Centrale | Basse | Haute | Unité | Source |
|---|---|---|---|---|---|
| SMIC +10 % sans compensation, emplois à terme | -150 000 | -290 000 | -23 000 | emplois | [Institut Montaigne, SMIC à 1 600 euros net](https://www.institutmontaigne.org/legislatives-2024/nouveau-front-populaire/augmenter-le-smic-a-1600-e-net) |
| SMIC à 1 600 euros net (+14,4 % en 2024), emplois | -300 000 | -380 000 | -230 000 | emplois | [Institut Montaigne, SMIC à 1 600 euros net](https://www.institutmontaigne.org/legislatives-2024/nouveau-front-populaire/augmenter-le-smic-a-1600-e-net) |
| SMIC à 1 600 euros net (+14,4 % en 2024), coût public | 19 | 17 | 21 | Md€ par an | [Institut Montaigne, SMIC à 1 600 euros net](https://www.institutmontaigne.org/legislatives-2024/nouveau-front-populaire/augmenter-le-smic-a-1600-e-net) |
| Gel de la référence des allègements généraux, emplois | -110 000 | -123 800 | -83 400 | emplois ETP | [Salerya, compte rendu du rapport du groupe d'experts SMIC de décembre 2026](https://salerya.fr/bulletin/groupe-experts-smic-rapport-2026-coup-de-pouce/) |
| CICE, emplois créés ou sauvegardés | 100 000 | 100 000 | 240 000 | emplois | [France Stratégie 2020, via vie-publique.fr](https://www.vie-publique.fr/en-bref/276413-credit-dimpot-le-cice-t-il-atteint-ses-objectifs) |
| CICE, coût par emploi | null | null | null | € par emploi | voir note du JSON |
| Espagne 2019, SMIC +22 % : emploi des salariés touchés | -0,6 | -1,0 | null | % | [OCDE, Minimum wages in a dual labour market](https://www.oecd.org/social-issues-migration-health/minimum-wages-in-a-dual-labour-market_7ff44848-en) |
| Allemagne 2022, SMIC +22 % : élasticité du volume d'heures | -0,2 | null | null | élasticité | [IZA, DP 17575](https://docs.iza.org/dp17575.pdf) |


Le SMIC atteint 62,5 % du salaire médian et les exonérations pèsent environ 70 Md€ en 2026 selon le compte rendu du [rapport du groupe d'experts](https://salerya.fr/bulletin/groupe-experts-smic-rapport-2026-coup-de-pouce/). Une hausse du SMIC à référence d'allègement gelée renchérit le travail peu qualifié plus que le SMIC lui-même.

Précédents : Espagne 2019 ([Banco de España](https://repositorio.bde.es/bitstream/123456789/16842/1/do2113.pdf), [OCDE](https://www.oecd.org/social-issues-migration-health/minimum-wages-in-a-dual-labour-market_7ff44848-en)) et Allemagne 2022 ([IZA](https://docs.iza.org/dp17575.pdf)). Le Royaume-Uni n'a pas été chiffré.

## 4. Fiscalité du capital et des hauts revenus

L'exil fiscal mesuré est faible. L'optimisation l'est moins : le CAE estime que 54 centimes par euro attendu disparaissent. La CDHR a rapporté 0,4 Md€ en 2025 contre 1,9 prévu.

| Paramètre | Centrale | Basse | Haute | Unité | Source |
|---|---|---|---|---|---|
| Départs de hauts patrimoines pour +1 point d'impôt effectif | null | 0,02 | 0,23 | % des foyers concernés | [CAE Focus 118 (juillet 2025), via Public Sénat](https://www.publicsenat.fr/actualites/economie/budget-la-taxation-des-ultra-riches-nentrainerait-pas-dexil-fiscal-significatif) |
| Part du rendement mécanique perdue par réaction des contribuables | 54 | 30 | 70 | % | [CAE Focus 118 (juillet 2025), via Public Sénat](https://www.publicsenat.fr/actualites/economie/budget-la-taxation-des-ultra-riches-nentrainerait-pas-dexil-fiscal-significatif) |
| Taxe plancher de 2 % sur les patrimoines de plus de 100 M€, rendement | 7,5 | 5 | 25 | Md€ par an | [Sénat, rapport 689 (2024-2025), taxe sur les hauts patrimoines](https://www.senat.fr/rap/l24-689/l24-6891.pdf) |
| Nouvel ISF de 4 Md€, effet maximal sur la valeur ajoutée | -0,05 | -0,05 | 0 | % | [CAE Focus 118 (juillet 2025), via Public Sénat](https://www.publicsenat.fr/actualites/economie/budget-la-taxation-des-ultra-riches-nentrainerait-pas-dexil-fiscal-significatif) |
| CDHR, encaissé en 2025 | 0,4 | null | null | Md€ | [Légifiscal, exécution de la CDHR](https://www.legifiscal.fr/actualites-fiscales/4455-contribution-differentielle-hauts-revenus-04-md-recettes-lieu-19-prevu.html) |
| Élasticité de l'investissement au taux d'impôt sur les dividendes | 0,2 | 0 | 0,2 | élasticité | [Boissel et Matray, Dividend Taxes and the Allocation of Capital, NBER 30099](https://www.nber.org/system/files/working_papers/w30099/w30099.pdf) |
| Baisse des impôts de production, effet sur l'investissement à court terme | 0 | null | null | % | [IPP, évaluation de la baisse des impôts de production](https://www.ipp.eu/wp-content/uploads/2025/10/FS_ImpotsProductions-9.pdf) |
| Taxe à 75 % (2013-2014), rendement | null | null | null | M€ par an | voir note du JSON |


En sens inverse, les baisses d'impôt sur le capital et la production n'ont pas d'effet net bien identifié sur l'investissement. L'[IPP](https://www.ipp.eu/wp-content/uploads/2025/10/FS_ImpotsProductions-9.pdf) et le [comité d'évaluation](https://www.vie-publique.fr/rapport/292639-comite-d-evaluation-des-reformes-de-la-fiscalite-du-capital) le disent tous deux. L'absence de détection laisse ouverte la possibilité d'effets lents.

Précédents : hausse française de 2013 sur les dividendes, remplacement de l'ISF par l'IFI en 2018.

## 5. Prix et TVA

Les hausses de TVA passent dans les prix bien plus que les baisses. Une baisse sur un produit très concurrentiel et visible (carburant, alimentation) est mieux répercutée qu'une baisse sur un service.

| Paramètre | Centrale | Basse | Haute | Unité | Source |
|---|---|---|---|---|---|
| TVA restauration 2009, part de la baisse passée dans les prix | 9,7 | 9,7 | 20 | % | [IPP, note 32](https://www.ipp.eu/wp-content/uploads/2018/05/n32-notesIPP-mai2018.pdf) |
| Baisse de TVA en Europe, part répercutée | 13 | 10 | 70 | % | [Benzarti, Carloni, Harju, Kosonen, résumé CEPR](https://cepr.org/article/assessing-incidence-value-added-taxes) |
| Hausse de TVA en Europe, part répercutée | 55 | 38 | 80 | % | [Benzarti, Carloni, Harju, Kosonen, résumé CEPR](https://cepr.org/article/assessing-incidence-value-added-taxes) |
| Baisse de TVA alimentaire en Espagne 2023, part répercutée | 70 | 70 | 100 | % | [JRC, Commission européenne ; Banco de España 2417 trouve une répercussion presque complète](https://publications.jrc.ec.europa.eu/repository/handle/JRC132542) |
| Baisse de taxe sur les carburants, part répercutée | 89 | 85 | 100 | % | [Kahl, Energy Economics, présentation Leuphana](https://www.leuphana.de/en/institutes/ivwl/news/ansicht/2024/08/27/mats-kahl-published-in-energy-economics.html) |
| Bouclier tarifaire, effet cumulé sur l'inflation 2022-2023 | -2,2 | -3,1 | -2,2 | point | [Banque de France, Bulletin 253/4](https://banque-france.fr/system/files/2024-07/BDF253_4_Bouclier_tarifaire_web.pdf) |
| Bouclier tarifaire, coût brut 2022-2024 | 2,6 | 2,2 | 2,6 | % du PIB | [Banque de France, Bulletin 253/4](https://banque-france.fr/system/files/2024-07/BDF253_4_Bouclier_tarifaire_web.pdf) |
| Blocage des prix alimentaires, effet durable sur l'inflation | null | null | null | point | voir note du JSON |


Précédents : restauration française en 2009, plafonds hongrois ([FMI](https://www.imf.org/-/media/files/publications/selected-issues-papers/2023/english/sipea2023004.pdf.md)), remise allemande sur les carburants de 2022 puis d'octobre 2026 ([ifo](https://www.ifo.de/en/press-release/2026-10-22/fuel-discount-passed-germany-gasoline-only-partly-diesel)).

## 6. Consolidations rapides

Les réussites citées en exemple ont bénéficié d'une demande extérieure forte ou d'une dévaluation, deux conditions qu'un pays de la zone euro ne maîtrise pas.

| Paramètre | Centrale | Basse | Haute | Unité | Source |
|---|---|---|---|---|---|
| Canada, baisse du déficit fédéral 1993-94 à 1996-97 | 4,9 | null | null | points de PIB | [Chambre des communes du Canada, comité des finances](https://www.ourcommons.ca/documentviewer/en/36-1/FINA/report-2/page-21) |
| Suède, amélioration du solde 1994-1998 | 12,5 | null | null | points de PIB | [FMI, article IV Suède](https://www.imf.org/external/np/sec/pn/1998/pn9876.htm) |
| Grèce, revenu par habitant fin 2014 par rapport à 2009 | -25 | null | null | % | [CEPR, Austerity in the aftermath of the Great Recession](https://cepr.org/article/austerity-aftermath-great-recession) |
| Portugal, PIB réel par habitant | -4,9 | null | null | % | [Reis, Brookings Papers on Economic Activity](https://www.brookings.edu/wp-content/uploads/2015/09/ReisTextFall15BPEA.pdf) |
| Royaume-Uni 2010-2015, perte de PIB due à la consolidation | null | null | null | % | voir note du JSON |
| Argentine, taux de pauvreté au premier semestre 2026 | 32,3 | null | null | % de la population | [Al Jazeera, chiffres INDEC](https://www.aljazeera.com/news/2026/9/25/argentinas-poverty-rises-to-32-percent-under-milei-with-more-pain-forecast) |
| Argentine, approbation de l'exécutif après trois ans | 35,1 | 32 | 40,4 | % | [El Esquiú, enquête Zuban Córdoba](https://www.elesquiu.com/nacionales/2026/12/10/aprobacion-de-milei-cae-a-351-y-kicillof-supera-su-imagen-606588.html) |


Le Canada et la Suède forment la classe favorable, la Grèce la classe défavorable. L'Argentine a obtenu en 2024 son premier excédent depuis 2008, puis le PIB a reculé au deuxième et au troisième trimestre 2026 selon [Business Magazine](https://businessmagazine.es/en/argentina-recession-milei-plan-inflation-wages-poverty-2026/).

## 7. Marchés et dette

La relation moyenne entre dette et spread est douce. Les crises ne le sont pas : le spread français a pris 116 points de base en moins d'un an en 2026. Le modèle a besoin d'un terme linéaire et d'un risque de saut.

| Paramètre | Centrale | Basse | Haute | Unité | Source |
|---|---|---|---|---|---|
| Spread pour +1 point de dette sur PIB | 3 | 2 | 7 | point de base | [Commission européenne, Pamies, Carnot, Pătărău, DP 141](https://economy-finance.ec.europa.eu/system/files/2021-06/dp141_en.pdf) |
| Spread pour -1 point de croissance potentielle | 20 | null | null | point de base | [Commission européenne, Pamies, Carnot, Pătărău, DP 141](https://economy-finance.ec.europa.eu/system/files/2021-06/dp141_en.pdf) |
| Spread OAT-Bund à dix ans, 28 décembre 2026 | 144 | 59 | 175 | point de base | [Crossvol Research, spread OAT-Bund](https://crossvolresearch.com/notes/the-oat-bund-spread-explained-france/) |
| Royaume-Uni 2022, hausse du taux à trente ans en trois jours | 120 | null | null | point de base | [AJ Bell, trois ans après le mini-budget](https://www.ajbell.co.uk/group/news/three-years-after-mini-budget-why-isnt-market-panicking-about-higher-gilt-yields) |
| Italie 2018, niveau du spread au pic du 20 novembre | 336 | null | null | point de base | [ANSA](https://www.ansa.it/english/news/politics/2018/11/20/bond-spread-will-come-down-says-govt_a18f4dd9-b190-4440-b134-72858d23fbf0.html) |
| France, hausse du spread entre début 2026 et le pic d'octobre 2026 | 116 | null | null | point de base | [Crossvol Research, spread OAT-Bund](https://crossvolresearch.com/notes/the-oat-bund-spread-explained-france/) |
| Dégradation de la note, effet sur le spread | 8 | 0 | 13 | point de base | [Afonso, Furceri, Gomes, BCE WP 1347](https://www.ecb.europa.eu/pub/pdf/scpwps/ecbwp1347.pdf) |
| Maturité moyenne de la dette négociable | 8,5 | null | null | années | [Crossvol Research, spread OAT-Bund](https://crossvolresearch.com/notes/the-oat-bund-spread-explained-france/) |


Fin décembre 2026, l'OAT à dix ans est à 4,71 %. Le déficit de 2026 est attendu à 5,4 % du PIB, avec une cible de 5 % en 2027. Fitch et S&P notent la France A+ avec perspective négative.

Le [TPI de la BCE](https://www.ecb.europa.eu/press/pr/date/2022/html/ecb.pr220721~973e6e7273.en.html) a quatre critères cumulatifs. Un pays en procédure de déficit excessif reste éligible s'il n'a pas été jugé en défaut d'action effective. Un conflit budgétaire ouvert avec la Commission fragilise donc ce soutien.

Précédents : Royaume-Uni 2022, Italie 2018, et France 1981-1983 (trois dévaluations, puis rigueur en mars 1983, selon [Universalis](https://www.universalis.fr/encyclopedie/france-le-territoire-et-les-hommes-un-siecle-de-politique-economique/4-le-revirement-des-annees-1980-et-ses-suites/)).

## 8. Conflit avec l'Union européenne et incertitude

Une sortie coûte plusieurs points de PIB, étalés sur une décennie. Un conflit sans sortie agit surtout par l'incertitude et la prime de risque.

| Paramètre | Centrale | Basse | Haute | Unité | Source |
|---|---|---|---|---|---|
| Sortie de l'UE, PIB par habitant après neuf ans | -6 | -8 | -4 | % | [Bloom et al., NBER 34459](https://www.nber.org/papers/w34459) |
| Sortie de l'UE, investissement | -15 | -18 | -12 | % | [Bloom et al., NBER 34459](https://www.nber.org/papers/w34459) |
| Dirigeants populistes de droite et de gauche, PIB par habitant après quinze ans | -10 | null | null | % | [Funke, Schularick, Trebesch, American Economic Review](https://www.aeaweb.org/doi/10.1257/aer.20202045) |
| Incertitude politique post-dissolution, croissance 2025 | -0,4 | null | null | point de PIB | [OFCE, prévision d'automne, incertitude politique](https://ofce.sciences-po.fr/prev/prev2509/france/incertitude.html) |
| Incertitude politique, investissement des entreprises en 2026 | -1,5 | null | null | point de croissance | [OFCE, prévision d'automne, incertitude politique](https://ofce.sciences-po.fr/prev/prev2509/france/incertitude.html) |
| Hongrie, fonds européens gelés | 10 | null | null | % du PIB | [FocusEconomics](https://www.focus-economics.com/countries/hungary/news/politics/hungary-politics-05-05-2026-tiszas-election-win-should-support-economy-but-significant-fiscal-constraints-remain/) |
| Grèce, croissance en 2015 | -0,3 | null | null | % | [FMI, rapport pays 17/44](https://www.imf.org/-/media/files/publications/cr/2017/cr1744.pdf.md) |


Précédents contrastés. En Hongrie, les fonds ont été gelés, puis une partie doit revenir après l'alternance d'avril 2026. En Italie, le gouvernement Meloni a évité l'affrontement budgétaire : le déficit de 2026 est attendu vers 2,9 % du PIB, avec une croissance de 0,5 à 1 % ([Mondoexpat](https://www.mondoexpat.com/politics/meloni-italian-economy/), source faible). La France empruntait plus cher que l'Italie en novembre 2026. La Pologne n'a pas été chiffrée.

## 9. Protectionnisme

La protection aide un peu les branches visées et coûte aux branches qui achètent leurs intrants. Les représailles s'ajoutent. Une politique commerciale française passe par l'Union : un droit de douane national est hors du droit européen.

| Paramètre | Centrale | Basse | Haute | Unité | Source |
|---|---|---|---|---|---|
| Part d'un droit de douane passée dans les prix de détail à six mois | 20 | 20 | 30 | % | [Cavallo, Llamas, Vazquez, NBER 34496](https://www.nber.org/papers/w34496) |
| États-Unis, effet des droits de 2025 sur les prix | 0,7 | 0,7 | 0,76 | point d'IPC | [Cavallo, Llamas, Vazquez, NBER 34496](https://www.nber.org/papers/w34496) |
| États-Unis, effet des droits sur la croissance 2026 | -0,4 | null | null | point de PIB | [Yale Budget Lab](https://budgetlab.yale.edu/research/state-us-tariffs-january-19-2026) |
| France, effet des droits américains | -0,1 | null | null | point de PIB | [Insee, note de conjoncture](https://www.insee.fr/fr/statistiques/fichier/8594934/ndc-juin-2025-ecl6-Choc_US.pdf) |
| États-Unis 2018-2019, emploi manufacturier des branches exposées | -1,8 | null | null | % | [Flaaen et Pierce, Réserve fédérale, FEDS 2019-086](https://federalreserve.gov/econres/feds/disentangling-the-effects-of-the-2018-2019-tariffs-on-a-globally-connected-us-manufacturing-sector.htm) |
| États-Unis 2018, perte nette de revenu réel | -0,04 | null | null | % du PIB | [Fajgelbaum et al., NBER 25638](https://www.nber.org/papers/w25638) |
| Surcoût d'une règle de contenu local dans l'achat public | 25 | 15 | 50 | % | [Peterson Institute, cité par EUobserver](https://euobserver.com/227142/eus-new-made-in-europe-push-is-a-costly-patchwork-one-label-four-policies-no-design/) |


Précédents : droits américains de 2018-2019 et de 2025-2026.

## 10. Immigration

L'effet budgétaire est petit dans les deux sens. L'effet sur le PIB total suit la population active, l'effet par habitant est faible ou incertain selon l'[OBR](https://obr.uk/box/the-impact-of-migration-on-the-fiscal-forecast/).

| Paramètre | Centrale | Basse | Haute | Unité | Source |
|---|---|---|---|---|---|
| Contribution budgétaire nette de l'immigration en France | 0 | -0,5 | 0,5 | % du PIB | [CEPII, Lettre 394 ; CAE Focus 72](https://imap.cepii.fr/PDF_PUB/lettre/2018/let394.pdf) |
| Solde migratoire fortement réduit, PIB potentiel | -0,1 | -0,15 | 0 | point de croissance par an | [Reflets et perspectives de la vie économique 2019/1](https://shs.cairn.info/revue-reflets-et-perspectives-de-la-vie-economique-2019-1-page-121?lang=fr) |
| Hausse de la part d'immigrés dans l'emploi, salaires des natifs | -0,6 | -0,9 | 0 | % | [CEPII WP 2025-07, méta-analyse](https://2fwww.cepii.fr/PDF_PUB/wp/2025/wp2025-07.pdf) |
| Taux d'exécution des OQTF en 2025 | 10,6 | 3 | 10,6 | % | [Sénat, rapport 874 (2025-2026)](https://www.senat.fr/rap/r25-874/r25-8747.html) |
| Baisse de 40 à 50 % des aides au Danemark, flux net | -5000 | null | null | personnes par an | [AEJ Economic Policy, Danemark](https://www.aeaweb.org/doi/10.1257/pol.20220062) |
| Régularisation espagnole de 2005, cotisations par régularisé | 4000 | null | 4398 | € par an | [Monras et al., IZA 10687](https://docs.iza.org/dp10687.pdf) |
| Renvois massifs, effet sur l'emploi des natifs | null | null | null | % | [Lee, Peri, Yasenov, NBER 26399](https://www.nber.org/papers/w26399) |


La capacité d'exécution borne les programmes d'éloignement : une OQTF sur dix est exécutée. La demande borne mal les régularisations : l'Espagne attendait environ 500 000 dossiers en 2026 et en a reçu 1 174 978 selon [Catalan News](https://www.catalannews.com/politics/item/spains-migrant-regularisation-scheme-draws-117-million-applications-with-catalonia-leading-demand).

Précédents : Danemark (baisse des aides), Royaume-Uni (solde net de 77 000 sur l'année close en juin 2026, contre 204 000 un an avant, [ONS](https://blog.ons.gov.uk/2026/11/26/behind-the-numbers-what-is-driving-the-latest-fall-in-net-migration/)).

## 11. Sécurité, justice, cannabis

Les effectifs de police ont un effet mesuré, aux États-Unis. Les peines planchers ont allongé les peines de 73 % en moyenne ; leur effet sur la récidive est d'environ 10 % pour les personnes condamnées et l'effet dissuasif général n'est pas établi.

| Paramètre | Centrale | Basse | Haute | Unité | Source |
|---|---|---|---|---|---|
| Élasticité de la criminalité aux effectifs de police | -0,5 | -1,3 | -0,2 | élasticité | [Chalfin et McCrary, NBER 18815](https://www.nber.org/system/files/working_papers/w18815/w18815.pdf) |
| Peines planchers 2007-2014, quantum moyen | 73 | null | null | % | [Sénat, rapport 219 (2026-2027), citant le ministère de la justice et l'IPP](https://www.senat.fr/rap/l26-219/l26-219_mono.html) |
| Peines planchers, récidive des personnes condamnées | -10 | -10 | 0 | % | [Sénat, rapport 219 (2026-2027), citant le ministère de la justice et l'IPP](https://www.senat.fr/rap/l26-219/l26-219_mono.html) |
| Plan 15 000, places nettes livrées en sept ans | 5411 | null | null | places | [Cour des comptes, plan 15 000 places de prison](https://www.ccomptes.fr/sites/default/files/2025-12/20251217-Plan-15000-places-de-prison.pdf) |
| Coût d'une place nette de prison | 0,27 | 0,16 | 0,45 | M€ | [Cour des comptes, plan 15 000 places de prison](https://www.ccomptes.fr/sites/default/files/2025-12/20251217-Plan-15000-places-de-prison.pdf) |
| Plan 15 000, dépassement de coût | 46 | null | null | % | [Cour des comptes, plan 15 000 places de prison](https://www.ccomptes.fr/sites/default/files/2025-12/20251217-Plan-15000-places-de-prison.pdf) |
| Légalisation du cannabis, recettes fiscales en France | 2 | 1 | 2,8 | Md€ par an | [CAE, note 52, Auriol et Geoffard](https://cae-eco.fr/static/pdf/cae-note052.pdf) |
| Légalisation du cannabis, emplois | 27 500 | 27 500 | 57 000 | emplois | [CAE, note 52, Auriol et Geoffard](https://cae-eco.fr/static/pdf/cae-note052.pdf) |


Les prisons sont une contrainte physique : 5 411 places nettes en sept ans pour 15 000 promises.

Précédents : peines planchers françaises de 2007-2014 ; Canada pour le cannabis, avec 2,5 Md CAD de recettes publiques en 2024-2025 selon [Le Cannabiste](https://lecannabiste.com/cannabis-au-canada-25-milliards-de-recettes/).

## 12. Énergie et climat

Un réacteur décidé en 2026 ne produit pas avant 2038. Sur 2027-2037, le nucléaire neuf est une dépense sans production, quel que soit le programme. La production se joue sur le parc existant et les renouvelables, le prix se joue sur la consommation.

| Paramètre | Centrale | Basse | Haute | Unité | Source |
|---|---|---|---|---|---|
| Six EPR2, coût hors financement | 72,8 | 72,8 | 110 | Md€ 2020 | [EDF, communiqué de décision finale d'investissement EPR2](https://www.aeaee.org/wp-content/uploads/2026/12/CP-EDF-FID-EPR2-10.12.2026.pdf) |
| Mise en service du premier EPR2 | 2038 | 2038 | 2043 | année | [EDF, communiqué de décision finale d'investissement EPR2](https://www.aeaee.org/wp-content/uploads/2026/12/CP-EDF-FID-EPR2-10.12.2026.pdf) |
| Flamanville 3, coût total | 23,7 | 22,6 | 23,7 | Md€ 2023 | [Cour des comptes, filière EPR, via AFP](https://www.connaissancedesenergies.org/afp/programme-depr-la-cour-des-comptes-publie-un-rapport-critique-et-recalcule-le-cout-de-flamanville-3-250114) |
| +1 point de part renouvelable, prix de gros | -0,6 | null | null | % | [FMI, WP 2022/220](https://imf.org/-/media/Files/Publications/WP/2022/English/wpiea2022220-print-pdf.ashx) |
| Électrification lente, coût complet du système en 2030 | 7 | 0 | 10 | % | [RTE, Bilan prévisionnel 2025-2035, synthèse](https://assets.rte-france.com/prod/public/2025-12/2025-12-09-BP2025-resume-executif-synthese.pdf) |
| Sous-production du type 2022, coût complet de production sur l'année | 40 | null | null | % | [RTE, Bilan prévisionnel 2025-2035, synthèse](https://assets.rte-france.com/prod/public/2025-12/2025-12-09-BP2025-resume-executif-synthese.pdf) |
| Coût annuel du système en 2060, sans nouveau nucléaire moins avec | 12 | 5 | 21 | Md€ par an | [RTE, Futurs énergétiques 2050](https://www.vie-publique.fr/sites/default/files/rapport/pdf/282232.pdf) |
| Exception ibérique, prix spot | -35,3 | null | null | % | [EPRG Cambridge, WP 2513](https://www.jbs.cam.ac.uk/wp-content/uploads/2025/06/eprg-wp2513.pdf) |
| Baisse annuelle des émissions, tendance récente | -1,7 | -6,8 | -1,5 | % par an | [Citepa, baromètre 2025](https://www.citepa.org/le-citepa-devoile-la-mise-a-jour-de-son-estimation-du-barometre-pour-lannee-2025/) |
| Coût d'abattement des principales options en 2030 | 200 | 100 | 270 | € par tonne | [France Stratégie, commission Criqui](https://www.strategie.gouv.fr/files/files/Publications/Rapport/fs-2023-note_de_synthese-les_couts_abattement_en_france-mai_2023.pdf) |


RTE décrit en 2025 une situation de surcapacité. Un ralentissement des renouvelables coûte donc peu avant 2030 et davantage si l'électrification repart. Aucun chiffrage officiel d'un moratoire n'a été trouvé.

Précédents : Flamanville 3, Hinkley Point C (environ 35 Md£ 2015, première unité en 2030, [New Civil Engineer](https://www.newcivilengineer.com/latest/hinkley-point-cs-cost-climbs-to-35bn-with-confirmation-unit-1-will-power-up-in-2030-20-02-2026/)), exception ibérique de 2022.

## 13. Éducation et santé

Les effets sur les résultats scolaires sont petits et lents. Le dédoublement des CP a produit un gain net la première année, qui n'apparaît plus à l'entrée en sixième selon la DEPP, d'après l'agence AEF du 4 février 2026.

| Paramètre | Centrale | Basse | Haute | Unité | Source |
|---|---|---|---|---|---|
| Dédoublement des CP, gain en fin de première année | 0,1 | 0,08 | 0,13 | écart type | [Gouvernement, première évaluation du dédoublement](https://www.info.gouv.fr/actualite/dedoublement-des-cp-une-premiere-evaluation-positive) |
| +1 000 dollars par élève pendant quatre ans, résultats | 0,032 | null | null | écart type | [Jackson et Mackevicius, AEJ Applied](https://www.aeaweb.org/doi/10.1257/app.20220279) |
| Autonomie des établissements, effet sur les résultats | null | null | null | écart type | voir note du JSON |
| Nombre de médecins, évolution jusqu'en 2030 | 0 | null | 1,5 | % par an | [DREES, projections de médecins](https://medias.amf.asso.fr/upload/files/Drees_Demo.pdf) |


Former un médecin prend dix ans environ (ordre de grandeur courant, non sourcé ici) : une mesure de 2027 n'augmente pas l'offre avant 2037. Dans l'horizon du modèle, seules la répartition et le temps médical bougent.

Précédents : dédoublement français de 2017, réformes américaines de financement des écoles.

## 14. Logement

L'encadrement fait baisser les loyers visés. Son effet sur l'offre dépend de sa conception : l'APUR n'en trouve pas de durable à Paris, le [DIW](https://www.diw.de/de/diw_01.c.808954.de/publikationen/diskussionspapiere/2021_1928/forward_to_the_past__short-term_effects_of_the_rent_freeze_in_berlin.html) mesure une chute des annonces à Berlin.

| Paramètre | Centrale | Basse | Haute | Unité | Source |
|---|---|---|---|---|---|
| Encadrement à Paris, loyers | -5,2 | -8,2 | -4,2 | % | [APUR, encadrement des loyers à Paris](https://www.apur.org/sites/default/files/2025-06/rapport-impact_encadrement_loyers_paris.pdf) |
| Encadrement, effet sur la construction | null | null | null | % | [Kholodilin, DIW Roundup 139](https://www.diw.de/documents/publikationen/73/diw_01.c.833177.de/diw_roundup_139_en.pdf) |
| Pinel, coût public par logement | 26 500 | 23 000 | 30 000 | € | [Politique du logement, citant la Cour des comptes](https://politiquedulogement.com/2022/10/dispositif-pinel-stop-ou-encore/) |
| Réponse de la construction aux aides | null | null | null | élasticité | voir note du JSON |


Précédents : Paris depuis 2019, gel berlinois de 2020-2021, dispositif Pinel.

## 15. Défense

La dépense de défense vaut à peu près la dépense publique moyenne si elle est produite sur place. Annoncée longtemps à l'avance ou importée, elle rapporte moins.

| Paramètre | Centrale | Basse | Haute | Unité | Source |
|---|---|---|---|---|---|
| Multiplicateur de la dépense de défense à deux ans | 0,93 | 0,42 | 1,2 | euro de PIB par euro | [BCE, Bulletin économique 6/2025](https://www.ecb.europa.eu/press/economic-bulletin/articles/2025/html/ecb.ebart202506_01~d41c118e13.en.html) |
| Défense, part autofinancée à long terme | 53 | 0 | 53 | % | [MES, stability watch](https://www.esm.europa.eu/stability-watch/chapter/security-what-cost-defence-spending-growth-and-fiscal-arithmetic) |
| Achats de défense annoncés par l'UE passés hors UE, 2022-2023 | 78 | null | null | % | [IRIS (Maulny), cité par arXiv 2612.26746](https://arxiv.org/pdf/2612.26746) |
| Part importée des équipements militaires français | null | null | null | % | voir note du JSON |


Précédents : engagements de l'OTAN de juin 2025. Aucun délai de livraison français n'a été chiffré.

## 16. Popularité et conflit social

Les présidents partent entre 51 et 65 % de satisfaits et perdent vite. La chute est la plus forte dans les premiers mois. Le chômage et l'inflation accélèrent l'érosion, tandis que les bons chiffres sont peu récompensés ([HAL](https://hal.archives-ouvertes.fr/hal-02501677)).

| Paramètre | Centrale | Basse | Haute | Unité | Source |
|---|---|---|---|---|---|
| Popularité au début du mandat | 61 | 51 | 65 | % de satisfaits | [Ifop, via Public Sénat](https://www.publicsenat.fr/actualites/non-classe/popularite-62-des-francais-satisfaits-du-president-macron-55-du-premier-ministre) |
| Érosion annuelle moyenne de la popularité | -5 | -10 | -2 | points par an | [Ifop, baromètre de décembre 2026](https://www.ifopgroup.com/article/les-indices-de-popularite-barometre-ifop-opinion-decembre-2026/) |
| Plancher de popularité | 14 | null | null | % de satisfaits | [Ifop, baromètre de décembre 2026](https://www.ifopgroup.com/article/les-indices-de-popularite-barometre-ifop-opinion-decembre-2026/) |
| Mouvement social national, PIB du trimestre | -0,1 | -0,2 | -0,05 | point de PIB | [DG Trésor, Flash conjoncture](https://www.tresor.economie.gouv.fr/Articles/2025/09/19/flash-conjoncture-france-effet-des-mouvements-sociaux-sur-l-activite-en-france) |
| Jours de grève pour 1 000 salariés, année ordinaire | 85 | 58 | 107 | jours | [Dares, via vie-publique.fr et Éditions Tissot](https://www.vie-publique.fr/en-bref/297208-greves-2023-la-reforme-des-retraites-premier-motif-de-contestation) |


Un grand mouvement social coûte peu de PIB et beaucoup de capital politique. Les années de réforme des retraites (2019, 2023) comptent environ deux fois plus de jours de grève que les autres.

Précédents : 2019, 2023, et les gilets jaunes (0,1 point de PIB au quatrième trimestre 2018 selon le ministre de l'économie de l'époque).

## Limites

Les élasticités viennent d'études qui isolent une mesure. Les programmes en cumulent des dizaines, et rien ne garantit que les effets s'additionnent. Les précédents étrangers ont des monnaies, des institutions et des conjonctures différentes. Une part des valeurs vient d'extraits de recherche et doit être vérifiée dans le document d'origine avant d'être citée à l'écran.
