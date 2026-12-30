# Audit du bloc politique : mobilisations, promesses, réélection, présentation

Onze des douze types du barème actuel de `conflict` décrivent des mesures contestées par les syndicats ou la gauche (le douzième est la fiscalité des carburants), et les programmes le reflètent : la somme des valeurs atteint 4,85 chez David Lisnard et 4,65 chez Édouard Philippe, contre 0,45 chez Raphaël Glucksmann et 0,30 chez Jean-Luc Mélenchon. La liste de 69 épisodes réunie ici, de 1981 à 2026, montre que les gouvernements de gauche ont été contestés à un rythme voisin de celui des autres (21 épisodes en vingt ans de pouvoir, contre 34 en vingt-cinq ans et demi pour la droite et le centre). La contestation y prend une autre forme : fronde d'une profession, du patronat, des agriculteurs ou des routiers, plus souvent que journée syndicale. Elle se termine le plus souvent par un adoucissement, plus rarement par un retrait.

Ce document propose une échelle écrite, identique pour toute mesure quel que soit le candidat, et 16 lignes de barème, dont 9 nouvelles et 3 étendues. Les trois autres questions de l'audit aboutissent à quatre changements de paramètres : le centre de la logistique de réélection passe de 36 à 41, le second mandat devient conditionnel à un tirage, la cible de promesses tenues en majorité relative passe de 0,45 à 0,50, et la probabilité de retrait se dédouble selon la forme de la contestation. Les données structurées sont dans `research/audit/politique.json`.

## Mentions de lecture et limites

Chaque source porte une lettre. L signifie « lu dans le document », S « source secondaire lue », M « extrait de moteur de recherche, document non ouvert ». Les pages de Wikipédia en français ont été téléchargées et lues par extraits ; elles comptent comme sources secondaires. Les pages d'Universalis, de Public Sénat, de MoneyVox, de Basta et du Conseil constitutionnel ont été lues par un outil qui résume la page, ce qui vaut lecture secondaire. Un chiffre absent des sources porte la mention « introuvable ».

La liste part des épisodes contestés. Elle surestime donc la part de tentatives contestées pour les types de mesures dont les tentatives sans histoire n'ont pas été recensées, et les valeurs proposées sont arrondies vers le bas quand ce dénominateur manque. Les issues sont codées en trois classes : retirée (retrait, abandon, suspension sans date ou annulation pendant le mandat), adoucie (concession sur le point contesté ou retrait partiel), maintenue (appliquée sans concession sur le point contesté, même si un autre gouvernement l'abroge ensuite).

## 1. Mobilisations et retraits, des deux côtés

### Ce que la liste établit

Sur 66 tentatives retenues dans le calcul, 55 ont rencontré une contestation organisée, dont 24 d'ampleur nationale. Parmi ces 55 épisodes, 19 mesures ont été retirées (35 %), 22 adoucies (40 %) et 14 maintenues (25 %). Le moteur retire aujourd'hui une mesure contestée sur deux et adoucit toutes les autres.

La forme de la contestation sépare deux régimes. Après un mouvement de rue ou de grève, 15 mesures sur 34 sont retirées (44 %), 7 adoucies et 12 maintenues telles quelles. Après une fronde de profession, de secteur ou du patronat, 4 sur 21 sont retirées (19 %) et 15 adoucies (71 %). Les hausses d'impôt visant les entrepreneurs ou les épargnants en donnent l'exemple : plus-values de cession en 2012, taxe sur l'excédent brut d'exploitation et prélèvements sur les PEA et les PEL en 2013 ont tous été corrigés en quelques semaines, sans une seule manifestation.

Les gouvernements de gauche figurent 27 fois dans la liste, avec 6 mouvements nationaux : école privée en 1984, routiers en 1992, chasseurs en 1998, carburants en 2000, mariage en 2013, loi travail en 2016. Les gouvernements de droite d'avant 2017 y figurent 14 fois (8 mouvements nationaux), ceux du centre et de la droite depuis 2017 25 fois (10). Une fois contestée, une mesure d'un gouvernement de gauche est retirée dans 29 % des cas et adoucie dans 52 % ; pour la droite d'avant 2017, les parts sont de 50 % et 17 %.

### Échelle symétrique proposée pour `conflict`

La valeur répond à une seule question, la même pour toute mesure : quand un gouvernement a tenté ce type de mesure depuis 1981, à quelle fréquence une contestation organisée de portée nationale a-t-elle suivi ? Trois critères observables servent à y répondre, dans cet ordre.

1. Perdants identifiables et organisés : la mesure impose une perte immédiate et visible à un groupe doté d'une organisation capable d'agir à l'échelle du pays (confédérations syndicales, organisations lycéennes et étudiantes, ordre ou syndicat d'une profession, syndicats agricoles, fédérations de transporteurs, organisations patronales, réseaux familiaux et confessionnels, syndicats de police, associations écologistes).
2. Précédents français depuis 1981 pour le même type de mesure : part des tentatives suivies d'une contestation organisée, et ampleur de celle-ci (nationale à partir de 100 000 manifestants selon la police, d'un blocage ou d'une grève d'ampleur nationale, ou d'une pétition de plus d'un million de signatures ; sectorielle en dessous).
3. Ampleur de la mesure : seuils écrits dans le barème (plus de 150 000 postes, généralisation à tout le territoire, plusieurs millions de ménages perdants).

Cinq règles garantissent le même traitement à tous les programmes.

- La valeur dépend du type et de l'ampleur de la mesure, jamais du candidat qui la porte.
- Deux programmes qui contiennent la même mesure reçoivent la même valeur.
- Une mesure et son inverse se notent de la même façon, en regardant qui perd : l'école privée a mobilisé contre le projet Savary en 1984 et l'école publique contre la révision de la loi Falloux en 1994.
- Compte comme contestation toute action organisée qui a obligé le gouvernement à répondre : manifestation, grève, blocage, fronde d'une profession ou d'un secteur, pétition de plus d'un million de signatures.
- L'obstacle parlementaire et le Conseil constitutionnel ne passent pas par `conflict` : ils relèvent de la voie d'adoption et des champs `pLegal` et `cons`.

| Valeur | Critère d'attribution |
|---|---|
| 0,70 | Au moins deux tiers des tentatives suivies d'un mouvement national, sur trois précédents ou plus. |
| 0,60 | Chaque tentative suivie d'un mouvement national de plus de 250 000 manifestants selon la police, moins de trois précédents. |
| 0,50 | Au moins la moitié des tentatives suivies d'un mouvement national ou d'un blocage, perte immédiate pour plusieurs millions de personnes ou pour un statut entier. |
| 0,40 | La plupart des tentatives contestées par un groupe capable de faire grève ou de bloquer, à l'échelle nationale ou sectorielle. |
| 0,30 | Contestation récurrente, le plus souvent sectorielle ou inférieure à 100 000 manifestants, ou nationale avec une loi le plus souvent maintenue. |
| 0,15 | Opposants organisés identifiés, sans précédent français de mouvement depuis 1981, ou précédents limités au Parlement et au Conseil constitutionnel. |
| vide | Pas de perdants organisés : le champ reste vide. |

Le barème qui en découle garde les valeurs existantes et ajoute les types absents. La colonne « retraits » donne la part de retraits conseillée quand la contestation a lieu ; elle remplace la valeur unique de 0,5 si le moteur accepte un réglage par type.

| `conflict` | Retraits | Statut | Type de mesure | Base observée depuis 1981 | Programmes typiques |
|---|---|---|---|---|---|
| 0,70 | 0,4 | inchangé | Recul de l'âge légal ou allongement de la durée de cotisation | 7 tentatives depuis 1993 : 5 mouvements nationaux (1995, 2003, 2010, 2019-2020, 2023), 1 mobilisation faible (2013), 1 sans mouvement (1993) ; 2 retraits sur 5 mouvements | droite et centre |
| 0,60 | 0,8 | nouveau | Remise en cause du financement ou du statut de l'école privée, dans un sens ou dans l'autre | 2 tentatives (1984, 1993-1994), 2 mouvements nationaux (850 000 et 260 000 manifestants selon la police), 2 échecs | gauche si le financement est réduit, droite s'il est étendu |
| 0,50 | 0,6 | étendu | Hausse visible de la fiscalité des carburants, écotaxe sur les poids lourds, taxe carbone | 7 tentatives : 5 contestées dont 3 à l'échelle nationale (2000, 2018, 2024), 1 abandon après censure (2010), 1 sans contestation (2014) ; 4 retraits, 2 adoucissements | écologistes, gauche, centre |
| 0,50 | 0,5 | inchangé | Baisse ou gel des pensions | 2 tentatives : hausse de CSG de 2018 adoucie, gel de 2024 annulé par la censure du gouvernement | droite et centre |
| 0,50 | 0,3 | inchangé | Plus de 150 000 postes publics supprimés, fin du statut | 4 épisodes sur le statut, les postes et l'organisation des services publics, tous contestés : 1 retrait (Bercy, 2000), 1 adoucissement (postes d'enseignants, 2026), 2 maintiens (Sécurité sociale 1995, SNCF 2018) | droite et centre |
| 0,40 | 0,5 | étendu | Assouplissement du droit du travail, hausse de la durée du travail, suppression de jours fériés | 6 tentatives, toutes contestées, 3 à l'échelle nationale ; 3 retraits (CIP 1994, CPE 2006, jours fériés 2025), 1 adoucissement, 2 maintiens | droite et centre |
| 0,40 | 0,2 | nouveau | Revenu, tarifs, installation ou monopole d'une profession organisée (médecins, professions du droit, taxis, buralistes, indépendants) | 6 épisodes, tous contestés par la profession ; 1 retrait (taxis, 2008), 5 adoucissements | tous bords |
| 0,40 | 0,5 | nouveau | Durcissement des normes agricoles, restriction des pesticides ou de la chasse | 2 épisodes (chasse 1998, plan Ecophyto 2024), 2 mouvements nationaux ; 1 adoucissement, 1 retrait | écologistes et gauche |
| 0,40 | 0,2 | nouveau | Contrainte générale sur les automobilistes : limitation de vitesse, permis, zones à faibles émissions | 3 épisodes, tous contestés (1992, 2018, 2025-2026) ; 2 adoucissements, 1 maintien obtenu par la censure de la suppression votée | écologistes, gauche, centre |
| 0,30 | 0,1 | nouveau | Impôt nouveau ou alourdi visant les entrepreneurs, les épargnants, le patrimoine financier ou professionnel, les très hauts revenus | 6 tentatives : 3 frondes (plus-values 2012, taxe sur l'EBE 2013, PEA et PEL 2013), 1 censure (taxe à 75 %), 2 sans contestation (IGF 1982, surtaxe de 2025) ; aucun retrait complet, 4 adoucissements | gauche, et droite nationale pour l'impôt sur la fortune financière |
| 0,30 | 0,4 | nouveau | Encadrement ou blocage des prix, des marges ou des loyers imposé à un secteur | 3 tentatives : 1 retrait en huit jours (vente à perte, 2023), 1 adoucissement (loi ALUR, 2014), 1 maintien jusqu'à l'alternance (loi Quilliot, 1982) | gauche |
| 0,30 | 0,4 | nouveau | Réforme de société clivante : union, filiation, bioéthique, genre à l'école | 5 épisodes, tous contestés : 3 lois maintenues (PACS, mariage, PMA), 2 projets retirés (loi famille et ABCD de l'égalité, 2014) | gauche et centre |
| 0,30 | 0,3 | nouveau | Assouplissement contesté de normes environnementales (pesticides, eau, artificialisation, zones à faibles émissions), grand projet d'infrastructure | 3 épisodes : loi Duplomb adoucie par censure (2025, pétition de 2,1 millions de signatures), suppression des ZFE censurée (2026), aéroport de Notre-Dame-des-Landes abandonné (2018) | droite |
| 0,30 | 0,3 | nouveau | Réforme de la doctrine ou des unités de police contestée par les syndicats de policiers | 1 épisode (clé d'étranglement, 2020) : recul en une semaine. Valeur de jugement, un seul précédent | gauche |
| 0,30 | 0,4 | inchangé | Assurance chômage, loi immigration restrictive, réforme contestée de l'école ou de l'université, privatisation | École et université : 5 épisodes contestés, 2 retraits. Immigration et libertés : 3 lois contestées par la gauche, toutes adoucies, aucune retirée | droite et centre ; gauche pour l'école |
| 0,15 | 0,2 | étendu | Surtaxe sur les bénéfices des grands groupes, suppression d'aides aux entreprises, nationalisation indemnisée, contrainte nouvelle sur les employeurs (durée du travail réduite, salaires indexés), service national ou civique obligatoire, régularisation, autre mesure contestée | 35 heures en 1999 : rassemblement patronal, loi maintenue. Nationalisations de 1982 : bataille parlementaire et constitutionnelle, loi maintenue. Surtaxe de 2025 adoptée sans fronde. Service national universel jamais généralisé, pour son coût. Aucun mouvement recensé contre une régularisation | tous bords |

Trois lignes reposent sur peu de cas et relèvent du jugement : l'école privée (deux tentatives), la police (un épisode) et le service obligatoire, pour lequel aucune tentative n'a été menée à terme depuis 1981. Le service national universel n'a jamais été généralisé, pour un coût estimé de 3,5 à 5 Md€ par an, sans mouvement de masse. Les trois programmes qui prévoient un service obligatoire portent déjà la même valeur de 0,15 ; elle peut rester, avec 0,3 en variante haute.

### Fréquences observées par type de mesure

| Type | Tentatives recensées | Contestées | dont nationales | Retirées | Adoucies | Maintenues |
|---|---|---|---|---|---|---|
| Recul de l'âge ou allongement de la durée de cotisation | 7 | 5 | 5 | 2 | 0 | 3 |
| Gel, baisse ou fiscalité des pensions | 2 | 1 | 0 | 0 | 1 | 0 |
| Droit du travail, contrats, durée du travail | 6 | 6 | 3 | 3 | 1 | 2 |
| Statut, postes et organisation des services publics, budget social | 4 | 4 | 3 | 1 | 1 | 2 |
| Réforme de l'école ou de l'université | 5 | 5 | 1 | 2 | 0 | 3 |
| Financement ou statut de l'école privée | 2 | 2 | 2 | 2 | 0 | 0 |
| Fiscalité des carburants, écotaxe, taxe carbone | 7 | 5 | 3 | 3 | 2 | 0 |
| Impôt ciblé sur les entrepreneurs, les épargnants, le patrimoine ou les entreprises | 6 | 3 | 0 | 0 | 3 | 0 |
| Impôt local ou direct touchant un grand nombre de ménages | 1 | 0 | 0 | 0 | 0 | 0 |
| Revenu, tarifs ou monopole d'une profession organisée | 6 | 6 | 0 | 1 | 5 | 0 |
| Normes agricoles, chasse, pesticides | 3 | 3 | 3 | 1 | 2 | 0 |
| Contrainte générale sur les automobilistes | 3 | 3 | 1 | 0 | 2 | 1 |
| Réforme de société (union, filiation, bioéthique, genre à l'école) | 5 | 5 | 1 | 2 | 0 | 3 |
| Immigration, sécurité, libertés publiques, police | 4 | 4 | 2 | 0 | 4 | 0 |
| Encadrement ou blocage des prix et des loyers | 3 | 2 | 0 | 1 | 1 | 0 |
| Nationalisation | 1 | 0 | 0 | 0 | 0 | 0 |
| Grand projet d'infrastructure | 1 | 1 | 0 | 1 | 0 | 0 |

Les trois dernières colonnes portent sur les seules tentatives contestées.

### Issue selon les contestataires, le bord et la majorité

| Contestataires | Épisodes | dont nationaux | Retirées | Adoucies | Maintenues |
|---|---|---|---|---|---|
| syndicats, jeunesse, associations de gauche | 24 | 15 | 9 | 5 | 10 |
| droite, mouvements conservateurs et familiaux | 6 | 2 | 3 | 0 | 3 |
| patronat, épargnants, indépendants | 8 | 0 | 1 | 6 | 1 |
| profession organisée | 5 | 0 | 1 | 4 | 0 |
| agriculteurs, routiers, ruraux, automobilistes | 7 | 5 | 2 | 4 | 1 |
| syndicats de police | 1 | 0 | 0 | 1 | 0 |
| écologistes et associations | 2 | 1 | 1 | 1 | 0 |
| mouvement transversal | 3 | 1 | 2 | 1 | 0 |
| opposition parlementaire ou juge constitutionnel, sans mouvement | 5 | 0 | 3 | 1 | 1 |
| aucune contestation organisée recensée | 5 | 0 | 0 | 0 | 5 |

| Situation | Tentatives | Contestées | dont nationales | Retirées parmi les contestées | Adoucies | Maintenues |
|---|---|---|---|---|---|---|
| Gouvernements de gauche | 27 | 21 | 6 | 6 (29 %) | 11 | 4 |
| Gouvernements de droite, 1986-2012 | 14 | 12 | 8 | 6 (50 %) | 2 | 4 |
| Centre et droite, 2017-2026 | 25 | 22 | 10 | 7 (32 %) | 9 | 6 |
| Majorité absolue à l'Assemblée | 52 | 44 | 17 | 15 (34 %) | 17 | 12 |
| Majorité relative (1988-1993, 2022-2026) | 14 | 11 | 7 | 4 (36 %) | 5 | 2 |

En majorité relative, la part de retraits parmi les épisodes contestés est voisine de celle de la majorité absolue ; elle monte à 6 sur 14 si l'on ajoute les reculs sans mouvement, comme le gel des pensions de 2024 ou la taxe foncière de 2025. La majoration de 1,3 du moteur n'est ni confirmée ni contredite par onze épisodes.

### Censure et réserves du Conseil constitutionnel

Le bilan statistique du Conseil ne ventile pas les solutions par type de texte. Du 1er janvier 1959 au 30 juin 2026, il compte 464 décisions de conformité, 407 de non-conformité partielle, 20 de non-conformité totale et 10 autres, soit 47 % de décisions avec au moins une censure ([bilan](https://www.conseil-constitutionnel.fr/bilan-statistique), S). Pour les questions prioritaires de constitutionnalité depuis 2010, la part est de 32 % (269 non-conformités totales et 79 partielles sur 1 091 décisions). Le site recense 622 décisions sur des lois ordinaires, 188 sur des lois organiques, 90 sur des règlements d'assemblée et 14 sur des traités.

Pour obtenir des taux par type, les décisions ont été relevées une à une sur la liste du site : les 76 dernières sur des lois ordinaires (mai 2021 à décembre 2026, hors récusations et irrecevabilités) et les 40 dernières sur des lois organiques (juillet 2016 à juillet 2026).

| Type de texte | Décisions | Avec censure | Avec réserve | Conformes sans réserve |
|---|---|---|---|---|
| Loi de finances, initiale ou rectificative | 6 | 5 (83 %) | 2 (33 %) | 0 |
| Loi de financement de la sécurité sociale | 6 | 6 (100 %) | 2 (33 %) | 0 |
| Autre loi ordinaire déférée | 64 | 38 (59 %) | 30 (47 %) | 18 (28 %) |
| Toutes lois ordinaires déférées | 76 | 49 (64 %) | 34 (45 %) | 18 (24 %) |
| Loi organique, contrôle obligatoire | 40 | 8 (20 %) | 11 (28 %) | 26 (65 %) |

Sources : [lois ordinaires](https://www.conseil-constitutionnel.fr/les-decisions/type/dc-loi) et [lois organiques](https://www.conseil-constitutionnel.fr/les-decisions/type/dc-lo), S ; classement par type fait ici. Une loi ordinaire n'arrive au Conseil que si elle est déférée, ce qui sélectionne les textes disputés ; une loi organique y passe toujours.

Ces taux comptent les décisions qui censurent au moins une disposition, le plus souvent un cavalier ou un article ajouté par amendement. Ils ne mesurent pas le risque que la mesure centrale d'un texte tombe. Dans la liste des épisodes, la disposition centrale a été censurée dans six cas : la première loi de nationalisation en 1982 (revotée en vingt-six jours avec une indemnisation relevée), l'article 2 de la révision de la loi Falloux en 1994, la taxe carbone en 2009, la taxe à 75 % en 2012, la réintroduction de l'acétamipride en 2025 et la suppression des zones à faibles émissions en 2026. Trois profils de risque en ressortent : un impôt nouveau assorti d'exemptions ou d'un taux très élevé (égalité devant les charges publiques), une disposition ajoutée par amendement sans lien avec le texte, fréquente dans les lois de compromis d'une majorité relative (35 articles sur 86 dans la loi immigration de 2024), et une atteinte à la propriété mal indemnisée. La réforme des retraites de 2023, portée par une loi de financement rectificative, a été validée sur l'essentiel.

Le type de majorité change peu ces parts dans l'échantillon. Avant juin 2022, sous majorité absolue, 13 décisions sur 17 comportent une censure (76 %) ; depuis, sous majorité relative, 36 sur 59 (61 %).

| Voie d'adoption | Contrôle du Conseil constitutionnel | Source | Mention |
|---|---|---|---|
| Loi adoptée par référendum (article 11) | aucun contrôle après le vote : le Conseil se déclare incompétent | [Décision n° 62-20 DC du 6 novembre 1962](https://www.conseil-constitutionnel.fr/decision/1962/6220DC.htm) | S |
| Révision constitutionnelle (article 89) | aucun contrôle : le Conseil se déclare incompétent | [Décision n° 2003-469 DC du 26 mars 2003](https://www.conseil-constitutionnel.fr/decision/2003/2003469DC.htm) | S |
| Référendum d'initiative partagée | contrôle préalable de la proposition : 1 conforme (aérodromes de Paris, 2019) et 6 non conformes sur 7 propositions de 2019 à 2026 | [Liste des décisions RIP](https://www.conseil-constitutionnel.fr/les-decisions/type/rip) | S |
| Ordonnance, décret | relèvent du Conseil d'État tant que l'ordonnance n'est pas ratifiée ; taux d'annulation non recherché |  | non traité |

Selon un ancien membre du Conseil, les réserves d'interprétation figurent dans environ un quart des décisions (M) ; l'échantillon récent en trouve davantage, près d'une décision sur deux pour les lois ordinaires déférées.

### Application indicative aux cinq programmes

Le tableau applique le barème aux mesures qui n'ont pas de valeur ou dont la valeur s'écarte de la règle. C'est une proposition à arbitrer à la lecture de chaque descriptif ; aucun fichier de programme n'a été modifié.

| Candidat | Mesure | Titre | Actuel | Proposé | Ligne du barème |
|---|---|---|---|---|---|
| Mélenchon | `isf-capital` | ISF climatique, revenus du capital imposés au barème | vide | 0,30 | impôt visant entrepreneurs, épargnants, patrimoine |
| Mélenchon | `zucman` | Impôt plancher de 2 % sur les patrimoines de plus de 100 M€ | vide | 0,30 | impôt visant entrepreneurs, épargnants, patrimoine |
| Mélenchon | `successions` | Héritage plafonné à 12 M€, barème des successions plus progressif | vide | 0,30 | impôt visant entrepreneurs, épargnants, patrimoine |
| Mélenchon | `superprofits` | Taxe sur les superprofits des grandes entreprises | vide | 0,15 | surtaxe ou aides des entreprises |
| Mélenchon | `fiscalite-entreprises` | Impôt sur les sociétés progressif, CVAE, taxes sur la finance | vide | 0,15 | surtaxe ou aides des entreprises |
| Mélenchon | `impot-universel` | Taxe universelle sur les multinationales, taxe GAFAM à 15 % | vide | 0,15 | surtaxe ou aides des entreprises |
| Mélenchon | `niches` | 22 Md€ de niches fiscales et sociales supprimées | vide | 0,15 | surtaxe ou aides des entreprises |
| Mélenchon | `ir-14` | Impôt sur le revenu à 14 tranches, fin du quotient conjugal | vide | 0,15 | autre mesure contestée (impôt direct des ménages) |
| Mélenchon | `loyers` | Loyers gelés puis encadrés dans tout le pays | vide | 0,30 | encadrement des prix, des marges ou des loyers |
| Mélenchon | `blocage-prix` | Blocage des prix de première nécessité, carburant à 1,70 € le litre | vide | 0,30 | encadrement des prix, des marges ou des loyers |
| Mélenchon | `nationalisations` | Nationalisation des autoroutes, d'aéroports, d'Engie et d'autres | vide | 0,15 | nationalisation indemnisée |
| Mélenchon | `pole-bancaire` | Pôle public bancaire, 100 Md€ de financements de plus par an | vide | 0,15 | nationalisation indemnisée |
| Mélenchon | `energie` | Arrêt des EPR2, 100 % renouvelables, pôle public de l'énergie | vide | 0,15 | autre mesure contestée, sans précédent de mouvement |
| Mélenchon | `secu-100` | 100 % Sécu : remboursement intégral des soins prescrits | vide | 0,40 | profession organisée |
| Mélenchon | `code-travail` | Lois El Khomri et Pénicaud abrogées, 32 heures et sixième semaine | vide | 0,15 | contrainte nouvelle sur les employeurs |
| Mélenchon | `indexation-salaires` | Salaires indexés sur l'inflation | vide | 0,15 | contrainte nouvelle sur les employeurs |
| Mélenchon | `police` | Police de proximité, suppression des BAC et de la BRAV-M | 0,15 | 0,30 | doctrine et unités de police |
| Mélenchon | `regularisation` | Régularisation des travailleurs, étudiants et parents sans papiers | vide | 0,15 | autre mesure contestée, sans précédent de mouvement |
| Mélenchon | `cannabis` | Cannabis légalisé sous monopole d'État | vide | 0,15 | autre mesure contestée, sans précédent de mouvement |
| Glucksmann | `mega-heritages` | Taxe sur les plus grosses successions | vide | 0,30 | impôt visant entrepreneurs, épargnants, patrimoine |
| Glucksmann | `cepic` | Contribution exceptionnelle sur les patrimoines de plus de 100 M€ | vide | 0,30 | impôt visant entrepreneurs, épargnants, patrimoine |
| Glucksmann | `taxe-zucman` | Impôt plancher de 2 % sur les patrimoines de plus de 100 M€ | vide | 0,30 | impôt visant entrepreneurs, épargnants, patrimoine |
| Glucksmann | `niches-entreprises` | Révision des niches et des aides aux entreprises | vide | 0,15 | surtaxe ou aides des entreprises |
| Glucksmann | `superprofits-energie` | Taxe européenne sur les superprofits pétroliers et gaziers | vide | 0,15 | surtaxe ou aides des entreprises |
| Glucksmann | `fiscalite-aerienne` | Taxation du transport aérien, des jets privés et des yachts | vide | 0,15 | surtaxe ou aides des entreprises |
| Glucksmann | `marges-carburant` | Baisse de 20 centimes par litre de carburant | vide | 0,30 | encadrement des prix, des marges ou des loyers |
| Glucksmann | `logement` | Objectif de 420 000 logements et encadrement des loyers | vide | 0,30 | encadrement des prix, des marges ou des loyers |
| Glucksmann | `agriculture` | Réforme de la PAC, prix planchers, sortie de pesticides | 0,15 | 0,40 | durcissement des normes agricoles |
| Glucksmann | `ecole-mixite-orientation` | Parcoursup abrogé, aide à l'école privée liée à la mixité sociale | 0,15 | 0,30 | réforme contestée de l'école |
| Glucksmann | `regularisation` | Régularisation d'environ 300 000 travailleurs sans papiers | vide | 0,15 | autre mesure contestée, sans précédent de mouvement |
| Le Pen | `fortune-financiere` | Impôt sur la fortune financière à la place de l'IFI | vide | 0,30 | impôt visant entrepreneurs, épargnants, patrimoine |
| Le Pen | `grands-groupes` | Impôt sur les sociétés assis sur le chiffre d'affaires en France | vide | 0,15 | surtaxe ou aides des entreprises |
| Le Pen | `rachats-actions-exceptionnelle` | Taxe exceptionnelle sur les rachats d'actions et superdividendes | vide | 0,15 | surtaxe ou aides des entreprises |
| Le Pen | `autoroutes-fonds-souverain` | Nationalisation des autoroutes et fonds souverain | vide | 0,15 | nationalisation indemnisée |
| Le Pen | `moratoire-renouvelables` | Moratoire sur l'éolien et le solaire, fin des subventions | vide | 0,15 | autre mesure contestée, sans précédent de mouvement |
| Le Pen | `logement-construction` | Fin de la loi SRU et du zéro artificialisation nette | vide | 0,30 | assouplissement de normes environnementales |
| Le Pen | `simplification` | Ordonnances de simplification, fin des surtranspositions | vide | 0,15 | assouplissement de normes environnementales |
| Lisnard | `sru-zan` | Suppression du ZAN, des ZFE et de l'article 55 de la loi SRU | vide | 0,30 | assouplissement de normes environnementales |
| Lisnard | `agriculture` | Agriculture : fin des surtranspositions, NTG, stockage d'eau | vide | 0,30 | assouplissement de normes environnementales |
| Lisnard | `normes` | Moratoire sur les normes et fin des surtranspositions | vide | 0,15 | assouplissement de normes environnementales |
| Lisnard | `enr` | Renouvelables sans soutien public particulier | vide | 0,15 | autre mesure contestée, sans précédent de mouvement |
| Lisnard | `aides-entreprises` | Fin des subventions qui compensent les charges | vide | 0,15 | surtaxe ou aides des entreprises |
| Philippe | `soins-organisation` | Déserts médicaux, formation des soignants, autonomie des hôpitaux | 0,15 | 0,40 | profession organisée |
| Philippe | `capitalisation` | Capitalisation collective obligatoire, PER à 500 € | vide | 0,15 | autre mesure contestée, sans précédent de mouvement |
| Philippe | `regroupement-familial` | Moratoire sur le regroupement familial | vide | 0,30 | loi immigration restrictive |
| Philippe | `aides-etrangers` | Aides sociales aux étrangers alignées sur la moyenne européenne | vide | 0,15 | autre mesure contestée, sans précédent de mouvement |
| Philippe | `pacte-fiscal` | 50 Md€ d'impôts de production et 50 Md€ d'aides en moins | vide | 0,15 | surtaxe ou aides des entreprises |
| Philippe | `normes-simplification` | Loi annuelle de suppression de normes, fin des surtranspositions | vide | 0,15 | assouplissement de normes environnementales |
| Philippe | `logements-normes` | 4 millions de logements en dix ans, moratoire sur les normes | vide | 0,15 | assouplissement de normes environnementales |

| Candidat | Mesures notées avant | Mesures notées après | Somme actuelle | Somme proposée |
|---|---|---|---|---|
| Mélenchon | 2 sur 45 | 20 sur 45 | 0,30 | 4,15 |
| Glucksmann | 3 sur 41 | 12 sur 41 | 0,45 | 2,95 |
| Le Pen | 9 sur 45 | 16 sur 45 | 1,80 | 3,15 |
| Lisnard | 17 sur 44 | 22 sur 44 | 4,85 | 5,90 |
| Philippe | 15 sur 38 | 21 sur 38 | 4,65 | 5,95 |

L'écart entre programmes se réduit sans disparaître. Ce qui reste reflète l'histoire : le recul de l'âge de la retraite, les suppressions de postes et le droit du travail sont les types de mesures les plus souvent suivis d'un mouvement national, et ils figurent dans les programmes de droite et du centre. Quatre points appellent un arbitrage. La capitalisation obligatoire porte 0,15 chez David Lisnard et chez Marine Le Pen, rien chez Édouard Philippe. Le moratoire sur le regroupement familial n'a pas de valeur alors que les autres restrictions de l'immigration portent 0,3. La réforme fiscale à quatorze tranches de Jean-Luc Mélenchon passerait à 0,3 si la fin du quotient conjugal faisait plusieurs millions de foyers perdants. L'aide à l'école privée liée à la mixité, chez Raphaël Glucksmann, passerait à 0,6 si elle réduisait de fait le financement des établissements.

### Changements à porter dans le moteur

La définition de `conflict` dans `docs/format-programme.md` s'élargit à toute contestation organisée de portée nationale, fronde de profession ou de secteur comprise. La note qui renvoie les réactions des détenteurs de capitaux vers les seuls effets économiques ne tient plus pour les frondes fiscales : les trois recensées ont obtenu une correction de la loi. La probabilité de retrait gagne à dépendre de la forme : 0,44 après un mouvement de rue ou de grève, 0,19 après une fronde, ou la part conseillée ligne par ligne dans le barème. Si le moteur garde une seule valeur, 0,35 décrit mieux la liste que 0,5 (intervalle de Wilson à 95 % de 0,23 à 0,48 pour 55 épisodes).

Le moteur adoucit aujourd'hui toute mesure contestée et non retirée, avec un coefficient de 0,78. Après un mouvement de rue sans retrait, 12 mesures sur 19 sont restées intactes et 7 ont été adoucies : un coefficient moyen de 0,78 reste plausible. Après une fronde sans retrait, 2 mesures sur 17 sont restées intactes : un coefficient plus bas, de l'ordre de 0,65, décrit mieux ce cas. L'ampleur des concessions n'a pas été mesurée, ces deux coefficients restent des jugements.

### Liste des épisodes, 1981-2026

| Année | Gouvernement | Mesure | Contestataires | Mobilisation | Issue | Sources |
|---|---|---|---|---|---|---|
| 1981-1982 | Mauroy (gauche) | Nationalisation de cinq groupes industriels, 39 banques et deux compagnies financières | opposition parlementaire ou juge constitutionnel, sans mouvement | Bataille parlementaire (près de 1 400 amendements) et saisine du Conseil constitutionnel ; aucune manifestation recensée dans la source lue | maintenue : Première loi censurée le 16 janvier 1982 sur l'indemnisation, seconde loi promulguée le 11 février 1982 | [S](https://fr.wikipedia.org/wiki/Loi_de_nationalisation_du_11_f%C3%A9vrier_1982) |
| 1982 | Mauroy (gauche) | Impôt sur les grandes fortunes au-dessus de 3 millions de francs (0,5 à 1,5 %) | aucune contestation organisée recensée | Aucune mobilisation recensée dans la source lue ; 104 000 déclarants en 1982 | maintenue : Biens professionnels exemptés jusqu'à 2,2 millions de francs ; impôt supprimé au 1er janvier 1987 après l'alternance | [S](https://fr.wikipedia.org/wiki/Imp%C3%B4t_de_solidarit%C3%A9_sur_la_fortune) |
| 1982 | Mauroy (gauche) | Loi Quilliot du 22 juin 1982 : encadrement des loyers et droits des locataires | aucune contestation organisée recensée | Opposition des propriétaires introuvable dans les sources lues | maintenue : Abrogée par la loi Méhaignerie du 23 décembre 1986 après l'alternance ; une étude de l'ANIL date de 1982 le recul du parc locatif privé | [M](https://www.banquedesterritoires.fr/sites/default/files/ra/L%27%C3%A9tude%20de%20l%27Anil%20%22bailleurs%20et%20locataires%20dans%20le%20parc%20priv%C3%A9%22%2C%20Jean%20Bosvieux%2C%20novembre%202012.pdf) |
| 1982 | Mauroy (gauche) | Hausse des charges sociales et fiscales des entreprises en 1981-1982 | patronat, épargnants, indépendants | États généraux de l'entreprise à Villepinte le 14 décembre 1982 : près de 20 000 chefs d'entreprise à l'appel du CNPF | non établie : Suite donnée par le gouvernement introuvable dans les sources lues | [M](https://www.universalis.fr/chronologie/france/1982/1/) |
| 1984 | Mauroy (gauche) | Projet Savary de service public unifié de l'éducation | droite, mouvements conservateurs et familiaux | Paris, 24 juin 1984 : 850 000 (police), 2 000 000 (organisateurs). Versailles, 4 mars 1984 : plus de 500 000 (police), 800 000 (organisateurs) | retirée : Retrait annoncé par François Mitterrand le 14 juillet 1984 ; démissions d'Alain Savary et de Pierre Mauroy le 17 juillet | [S](https://fr.wikipedia.org/wiki/Mouvement_de_l%27%C3%89cole_libre_de_1984) [S](https://fr.wikipedia.org/wiki/Projet_de_loi_Savary) |
| 1986 | Chirac (droite) | Projet Devaquet : sélection et droits d'inscription à l'université | syndicats, jeunesse, associations de gauche | Au moins 200 000 manifestants le 23 novembre ; 500 000 à Paris le 27 novembre selon l'UNEF-ID ; mort de Malik Oussekine dans la nuit du 5 au 6 décembre | retirée : Projet retiré le 8 décembre 1986 | [S](https://fr.wikipedia.org/wiki/Projet_de_loi_Devaquet) |
| 1992 | Bérégovoy (gauche) | Entrée en vigueur du permis à points le 1er juillet 1992 | agriculteurs, routiers, ruraux, automobilistes | Barrages de routiers : plus de 150 le soir du 6 juillet 1992 ; recours à l'armée pour dégager les axes | adoucie : Permis maintenu ; commission de suivi, adaptations pour les transporteurs, aide aux entreprises touchées | [M](https://www.publicsenat.fr/actualites/politique/blocages-quand-beregovoy-envoyait-l-armee-135410) [M](https://www.senat.fr/questions/base/1992/qSEQ920721916.html) |
| 1993 | Balladur (droite) | Réforme Balladur des retraites du privé, par décrets pendant l'été | aucune contestation organisée recensée | Pas de mobilisation notable : calendrier estival, fonction publique épargnée | maintenue : Appliquée | [M](https://www.europe1.fr/node/52429) |
| 1993-1994 | Balladur (droite) | Révision de la loi Falloux : financement libre des écoles privées par les collectivités | syndicats, jeunesse, associations de gauche | Paris, 16 janvier 1994 : 260 000 (police), 1 000 000 (organisateurs). Manifestation laïque maintenue après la censure | retirée : Article 2 censuré par le Conseil constitutionnel le 13 janvier 1994 ; pas de nouvelle tentative | [S](https://fr.wikipedia.org/wiki/Loi_Falloux) |
| 1994 | Balladur (droite) | Contrat d'insertion professionnelle : moins de 26 ans payés 80 % du SMIC | syndicats, jeunesse, associations de gauche | Manifestations d'étudiants et de lycéens rejoints par les syndicats après les décrets du 23 février 1994 ; chiffres introuvables dans la source lue ; 55 % d'opposés selon un sondage CSA | retirée : Suspendu puis retiré le 30 mars 1994, abrogé par la loi du 8 août 1994 | [S](https://fr.wikipedia.org/wiki/Contrat_d%27insertion_professionnelle) |
| 1995 | Juppé (droite) | Plan Juppé, volet retraites : alignement des régimes spéciaux et de la fonction publique | syndicats, jeunesse, associations de gauche | 12 décembre 1995 : 1 000 000 (police), 2 000 000 (organisateurs). 5 à 6 millions de journées de grève selon la DARES | retirée : Volet retraites retiré le 15 décembre 1995 | [S](https://fr.wikipedia.org/wiki/Gr%C3%A8ves_de_1995_en_France) [S](https://fr.wikipedia.org/wiki/Plan_Jupp%C3%A9_de_1995) |
| 1995 | Juppé (droite) | Plan Juppé, volet Sécurité sociale : ordonnances, loi de financement annuelle | syndicats, jeunesse, associations de gauche | 12 décembre 1995 : 1 000 000 (police), 2 000 000 (organisateurs). Même mouvement que le volet retraites | maintenue : Loi d'habilitation du 30 décembre 1995, ordonnances de 1996 | [S](https://fr.wikipedia.org/wiki/Plan_Jupp%C3%A9_de_1995) |
| 1997 | Juppé (droite) | Loi Debré sur l'immigration : déclaration des départs par les hébergeants | syndicats, jeunesse, associations de gauche | 100 000 personnes à Paris le 22 février 1997 derrière l'appel à la désobéissance | adoucie : Article sur les certificats d'hébergement réécrit par amendement le 26 février ; texte adopté le 27 février par 113 voix contre 61 | [M](https://www.universalis.fr/evenement/7-27-fevrier-1997-mobilisation-contre-le-projet-de-loi-sur-l-immigration/) |
| 1998 | Jospin (gauche) | Application de la directive oiseaux aux dates de chasse des migrateurs | agriculteurs, routiers, ruraux, automobilistes | Environ 150 000 chasseurs à Paris le 14 février 1998 selon Universalis, « plus de 100 000 » selon un autre titre | adoucie : Loi du 3 juillet 1998 échelonnant les fermetures du 31 janvier à fin février, compromis accepté par les chasseurs | [M](https://www.universalis.fr/evenement/14-fevrier-1998-manifestation-de-chasseurs-a-paris/) [M](https://www.senat.fr/leg/98-549.html) |
| 1998-1999 | Jospin (gauche) | Pacte civil de solidarité | droite, mouvements conservateurs et familiaux | Forte opposition de la droite et d'associations familiales ; chiffres des manifestations introuvables dans la source lue | maintenue : Adopté le 13 octobre 1999, loi du 15 novembre 1999 | [S](https://fr.wikipedia.org/wiki/Pacte_civil_de_solidarit%C3%A9) |
| 1999 | Jospin (gauche) | Seconde loi Aubry sur les 35 heures | patronat, épargnants, indépendants | Rassemblement du MEDEF et de la CGPME à Paris le 4 octobre 1999 ; affluence introuvable | maintenue : Loi du 19 janvier 2000 | [M](https://www.eurofound.europa.eu/en/resources/article/1999/opposing-demonstrations-over-35-hour-week) [S](https://fr.wikipedia.org/wiki/R%C3%A9duction_du_temps_de_travail_en_France) |
| 2000 | Jospin (gauche) | Taxation des carburants pendant la flambée du pétrole | agriculteurs, routiers, ruraux, automobilistes | Blocage de raffineries et de dépôts du 4 au 9 septembre 2000 par les transporteurs, rejoints par des agriculteurs : une centaine de sites sur 300 le 7 septembre | adoucie : TIPP des transporteurs réduite de 35 centimes par litre en 2000 et de 25 en 2001 ; TIPP flottante dans le budget du 20 septembre, soit 20 centimes de moins à la pompe | [S](https://www.universalis.fr/evenement/4-20-septembre-2000-mouvements-des-transporteurs-contre-la-hausse-du-prix-des-carburants/) |
| 2000 | Jospin (gauche) | Réforme Sautter du ministère des finances (fusion des réseaux des impôts et du Trésor) | syndicats, jeunesse, associations de gauche | Grève des agents des impôts et du Trésor | retirée : Abandon annoncé le 20 mars 2000 ; démission de Christian Sautter le 27 mars | [M](https://www.eurofound.europa.eu/en/publications/all/ministry-finance-reform-shelved) [M](https://www.letemps.ch/monde/syndicats-reculer-gouvernement-jospin-poussent-un-ministre-vers-sortie) |
| 1998-2000 | Jospin (gauche) | Réformes Allègre du lycée et de l'enseignement professionnel | syndicats, jeunesse, associations de gauche | Manifestations lycéennes à l'automne 1998, mobilisation nationale des enseignants le 16 mars 2000 ; chiffres introuvables dans les sources lues | retirée : Réformes retirées ; Claude Allègre quitte le gouvernement le 27 mars 2000 | [S](https://fr.wikipedia.org/wiki/Claude_All%C3%A8gre) [M](https://www.universalis.fr/evenement/27-29-mars-2000-remaniement-du-gouvernement/) |
| 2003 | Raffarin (droite) | Réforme Fillon : alignement de la fonction publique sur 40 annuités, allongement programmé | syndicats, jeunesse, associations de gauche | 13 mai 2003 : 1 à 2 millions de manifestants selon les sources | maintenue : Loi du 21 août 2003 | [S](https://fr.wikipedia.org/wiki/Loi_du_21_ao%C3%BBt_2003_portant_r%C3%A9forme_des_retraites) |
| 2003 | Raffarin (droite) | Hausses répétées des taxes sur le tabac | profession organisée | Environ 15 000 buralistes à Paris le 24 novembre 2003 | adoucie : « Contrat d'avenir » du 14 novembre 2003 : gel des hausses pendant quatre ans à partir de janvier 2004, 150 M€ d'aides ; hausse de janvier 2004 limitée à 10 % | [S](https://www.universalis.fr/evenement/13-26-novembre-2003-dispositions-en-faveur-des-buralistes/) |
| 2006 | Villepin (droite) | Contrat première embauche | syndicats, jeunesse, associations de gauche | 28 mars 2006 : 1 055 000 (police), 3 000 000 (organisateurs). 16 mars : 447 500 (police), 500 000 à 800 000 (organisateurs) | retirée : Retrait annoncé le 10 avril 2006, article remplacé | [S](https://fr.wikipedia.org/wiki/Mouvement_contre_le_contrat_premi%C3%A8re_embauche_de_2006) |
| 2007 | Fillon (droite) | Loi sur l'autonomie des universités | syndicats, jeunesse, associations de gauche | Blocages d'universités à l'automne 2007 ; chiffres non relevés dans la source lue | maintenue : Loi du 10 août 2007 appliquée | [S](https://fr.wikipedia.org/wiki/Loi_relative_aux_libert%C3%A9s_et_responsabilit%C3%A9s_des_universit%C3%A9s) |
| 2008 | Fillon (droite) | Déréglementation des taxis proposée par le rapport Attali | profession organisée | Manifestations de taxis dans plusieurs villes, audience auprès de Nicolas Sarkozy | retirée : Propositions enterrées ; hausse tarifaire de 3 à 4 % et compensation de la détaxe carburant | [S](https://fr.wikipedia.org/wiki/Taxis_parisiens) |
| 2009-2010 | Fillon (droite) | Taxe carbone à 17 € la tonne au 1er janvier 2010 | opposition parlementaire ou juge constitutionnel, sans mouvement | Pas de mouvement ; censure du Conseil constitutionnel le 29 décembre 2009 | retirée : Abandon annoncé par François Fillon le 23 mars 2010 | [S](https://fr.wikipedia.org/wiki/Taxe_carbone_en_France) |
| 2010 | Fillon (droite) | Réforme Woerth : âge légal porté de 60 à 62 ans | syndicats, jeunesse, associations de gauche | 12 octobre 2010 : 1 230 000 (police), 3 500 000 (organisateurs). 7 septembre : 1,12 million (Intérieur), 2,735 millions (CGT) | maintenue : Loi promulguée en novembre 2010 | [S](https://fr.wikipedia.org/wiki/Mouvement_social_contre_la_r%C3%A9forme_des_retraites_en_France_de_2010) |
| 2012 | Ayrault (gauche) | Plus-values de cession imposées au barème de l'impôt sur le revenu | patronat, épargnants, indépendants | Fronde en ligne d'entrepreneurs en octobre 2012 | adoucie : Aménagements annoncés aux Assises de l'entrepreneuriat d'avril 2013, entrés en vigueur avec la loi de finances suivante | [S](https://fr.wikipedia.org/wiki/Mouvement_des_Pigeons) |
| 2012-2013 | Ayrault (gauche) | Contribution de 18 % portant à 75 % l'imposition des revenus d'activité au-delà d'un million d'euros | opposition parlementaire ou juge constitutionnel, sans mouvement | Pas de mouvement ; censure du Conseil constitutionnel le 29 décembre 2012 (décision 2012-662 DC) | adoucie : Transformée en taxe payée par les entreprises sur les salaires de plus d'un million d'euros, annoncée le 28 mars 2013 | [M](https://www.moneyvox.fr/actu/35084/loi-de-finances-2013-le-conseil-constitutionnel-censure-la-taxation-a-75-et-plusieurs-dispositions) [M](https://www.legifiscal.fr/actualites-fiscales/110-la-taxe-75-la-charge-des-entreprises.html?pdf=1) |
| 2013 | Ayrault (gauche) | Projet Pinel : sortie du régime d'auto-entrepreneur au-delà de 19 000 € de chiffre d'affaires deux ans de suite | patronat, épargnants, indépendants | Mouvement des « Poussins », pétition remise le 6 juin 2013 | adoucie : Seuils retirés du projet présenté en août 2013 ; régime conservé par la loi adoptée en commission mixte paritaire | [M](https://www.webmanagercenter.com/2013/08/13/138625/auto-entrepreneurs-les-poussins-observent-un-premier-signal-positif/) [M](https://www.legifiscal.fr/actualites-fiscales/486-loi-sur-le-commerce-lartisanat-et-les-tpe-les-principes-du-statut-auto-entrepreneur-sauvegardes.html) |
| 2013-2014 | Ayrault (gauche) | Écotaxe sur les poids lourds, votée en 2009, 1,2 Md€ par an attendus | mouvement transversal | Bonnets rouges en Bretagne : 15 000 à 30 000 personnes à Quimper le 2 novembre 2013, 17 000 à 40 000 à Carhaix le 30 novembre ; portiques détruits | retirée : Suspension annoncée le 29 octobre 2013, définitive le 9 octobre 2014 ; contrat Ecomouv' résilié pour 403 M€ d'indemnités | [S](https://fr.wikipedia.org/wiki/Mouvement_des_Bonnets_rouges) [S](https://fr.wikipedia.org/wiki/Taxe_nationale_sur_les_v%C3%A9hicules_de_transport_de_marchandise) |
| 2013 | Ayrault (gauche) | Taxe sur l'excédent brut d'exploitation dans le budget 2014 | patronat, épargnants, indépendants | Opposition des organisations patronales en octobre 2013 | adoucie : Taxe abandonnée et remplacée par une surtaxe d'impôt sur les sociétés relevée | [M](https://www.lafinancepourtous.com/2013/10/28/prelevements-sociaux-le-gouvernement-fait-marche-arriere/) |
| 2013 | Ayrault (gauche) | Taux unique de 15,5 % de prélèvements sociaux sur les gains anciens des PEA, PEL, épargne salariale et assurance-vie (600 M€ attendus) | patronat, épargnants, indépendants | Pétition du journal Investir : près de 40 000 signatures ; critiques de l'UMP, du FN et du rapporteur socialiste | adoucie : PEA, PEL et épargne salariale retirés le 26 octobre 2013 ; une partie de l'assurance-vie reste concernée | [S](https://www.moneyvox.fr/placement/actualites/40986/prelevements-sociaux-retour-sur-la-polemique-qui-a-fait-plier-le-gouvernement) |
| 2012-2013 | Ayrault (gauche) | Mariage et adoption pour les couples de même sexe | droite, mouvements conservateurs et familiaux | 13 janvier 2013 : 340 000 (police), 1 000 000 (organisateurs). 24 mars : 300 000 (police), 1,4 million (organisateurs) | maintenue : Loi promulguée le 17 mai 2013 | [S](https://fr.wikipedia.org/wiki/Opposition_au_mariage_entre_personnes_de_m%C3%AAme_sexe_et_%C3%A0_l%27homoparentalit%C3%A9_en_France) |
| 2014 | Ayrault (gauche) | Projet de loi sur la famille, où devait être examinée l'ouverture de la PMA | droite, mouvements conservateurs et familiaux | Paris, 2 février 2014 : 80 000 (police), 500 000 (organisateurs). Lyon : 20 000 à 40 000 | retirée : Projet de loi reporté sans nouvelle date | [S](https://fr.wikipedia.org/wiki/Opposition_au_mariage_entre_personnes_de_m%C3%AAme_sexe_et_%C3%A0_l%27homoparentalit%C3%A9_en_France) |
| 2013-2014 | Ayrault puis Valls (gauche) | ABCD de l'égalité, expérimentation scolaire sur les stéréotypes de genre | droite, mouvements conservateurs et familiaux | Campagne de rumeurs et « journées de retrait de l'école » | retirée : Non généralisés : annonce du 25 juin 2014, remplacement par un plan de formation des enseignants | [S](https://fr.wikipedia.org/wiki/ABCD_de_l%27%C3%A9galit%C3%A9) |
| 2014 | Valls (gauche) | Loi ALUR : encadrement des loyers et garantie universelle des loyers | patronat, épargnants, indépendants | Critiques des professionnels du logement et d'économistes ; aucune manifestation recensée | adoucie : Le 29 août 2014, Manuel Valls restreint l'encadrement ; la garantie universelle n'est jamais appliquée et laisse place à Visale | [S](https://fr.wikipedia.org/wiki/Loi_pour_l%27acc%C3%A8s_au_logement_et_un_urbanisme_r%C3%A9nov%C3%A9) |
| 2014-2015 | Valls (gauche) | Loi Macron : tarifs et installation des notaires, huissiers et autres professions du droit | profession organisée | Manifestation des professions du droit à Paris le 10 décembre 2014 ; 30 000 à 50 000 personnes attendues par les organisateurs, comptage introuvable | adoucie : « Corridor tarifaire » abandonné début 2015 ; loi adoptée par l'article 49.3 et promulguée le 6 août 2015 | [S](https://fr.wikipedia.org/wiki/Loi_pour_la_croissance%2C_l%27activit%C3%A9_et_l%27%C3%A9galit%C3%A9_des_chances_%C3%A9conomiques) [M](https://paris.notaires.fr/fr/actualites/les-professions-du-droit-manifestaient-paris-le-10-decembre-2014) |
| 2014-2017 | Valls (gauche) | Loi santé : tiers payant généralisé et obligatoire | profession organisée | Fermetures de cabinets fin 2014 ; environ 50 000 professionnels de santé à Paris le 15 mars 2015 selon Le Quotidien du médecin | adoucie : Loi votée le 17 décembre 2015 ; volet complémentaires censuré par le Conseil constitutionnel ; obligation suspendue par la ministre suivante en 2017 | [S](https://fr.wikipedia.org/wiki/Loi_de_modernisation_du_syst%C3%A8me_de_sant%C3%A9) [M](https://www.lequotidiendumedecin.fr/actus-medicales/sante-publique/les-medecins-la-bagarre-le-vote-malgre-tout) |
| 2015 | Valls (gauche) | Réforme du collège | syndicats, jeunesse, associations de gauche | Grève des enseignants le 19 mai 2015 à l'appel de syndicats réunissant 80 % des voix aux élections professionnelles ; nouvelle journée le 11 juin | maintenue : Décret publié au lendemain de la grève | [S](https://fr.wikipedia.org/wiki/R%C3%A9forme_du_coll%C3%A8ge_de_2015) |
| 2016 | Valls (gauche) | Loi El Khomri | syndicats, jeunesse, associations de gauche | 31 mars 2016 : 390 000 (police), 1 200 000 (organisateurs). Journées d'action au printemps 2016 | adoucie : Barème prud'homal rendu indicatif ; loi adoptée par l'article 49.3, promulguée le 8 août 2016 | [S](https://fr.wikipedia.org/wiki/Mouvement_social_contre_la_loi_Travail_en_France_de_2016) |
| 2017 | Philippe (centre et droite) | Ordonnances réformant le code du travail | syndicats, jeunesse, associations de gauche | Journée du 12 septembre 2017 à l'appel de la CGT, sans FO ni la CFDT ; chiffres non relevés dans la source lue | maintenue : Ordonnances ratifiées par la loi du 29 mars 2018 | [S](https://fr.wikipedia.org/wiki/R%C3%A9forme_du_code_du_travail_en_2017) |
| 2018 | Philippe (centre et droite) | Loi ORE et Parcoursup | syndicats, jeunesse, associations de gauche | Blocages d'universités au printemps 2018 ; chiffres non relevés | maintenue : Loi du 8 mars 2018 appliquée | [S](https://fr.wikipedia.org/wiki/Loi_relative_%C3%A0_l%27orientation_et_%C3%A0_la_r%C3%A9ussite_des_%C3%A9tudiants) |
| 2018 | Philippe (centre et droite) | Nouveau pacte ferroviaire : fin des embauches au statut, ouverture à la concurrence | syndicats, jeunesse, associations de gauche | 36 jours de grève programmés du 3 avril au 28 juin 2018 ; 33,9 % puis 29,7 % de grévistes début avril | maintenue : Loi adoptée définitivement en juin 2018 | [M](https://www.tourmag.com/SNCF-voici-les-36-jours-de-greve-prevus-jusque-fin-juin-2018_a92189.html) [M](https://fr.euronews.com/2018/04/04/la-greve-a-la-sncf-passee-au-crible) |
| 2018-2019 | Philippe (centre et droite) | Vitesse limitée à 80 km/h sur les routes à double sens sans séparateur, au 1er juillet 2018 | agriculteurs, routiers, ruraux, automobilistes | Fronde d'élus locaux et d'associations d'automobilistes ; chiffres introuvables | adoucie : La loi d'orientation des mobilités du 24 décembre 2019 permet aux départements de revenir à 90 km/h | [M](https://questions.assemblee-nationale.fr/q15/15-4063QE.htm) |
| 2018 | Philippe (centre et droite) | Hausse de la CSG de 1,7 point sur les pensions | mouvement transversal | Manifestations de retraités puis mouvement des Gilets jaunes ; chiffres non relevés | adoucie : Hausse annulée en décembre 2018 pour les pensions de moins de 2 000 € par mois | [S](https://fr.wikipedia.org/wiki/Contribution_sociale_g%C3%A9n%C3%A9ralis%C3%A9e) |
| 2018 | Philippe (centre et droite) | Hausse programmée de la taxe carbone sur les carburants | mouvement transversal | Gilets jaunes à partir du 17 novembre 2018 : blocages de ronds-points et manifestations chaque samedi ; chiffre du 17 novembre non retrouvé dans l'extrait lu | retirée : Moratoire de six mois puis annulation ; taxe gelée à 44,60 € la tonne ; mesures d'urgence de 10 Md€ | [S](https://fr.wikipedia.org/wiki/Mouvement_des_Gilets_jaunes) [S](https://fr.wikipedia.org/wiki/Taxe_carbone_en_France) |
| 2019-2021 | Philippe (centre et droite) | Ouverture de la PMA aux couples de femmes et aux femmes seules | droite, mouvements conservateurs et familiaux | Paris, 6 octobre 2019 : environ 74 500 personnes ; plus de 26 000 lors d'une manifestation suivante | maintenue : Loi de bioéthique adoptée | [M](https://pediatrie.lequotidiendumedecin.fr/actus-medicales/ethique/manifestation-anti-pma-pour-toutes-des-medecins-dans-le-cortege) [M](https://www.publicsenat.fr/actualites/societe/pma-la-strategie-de-l-evitement-du-gouvernement-146190) |
| 2019-2020 | Philippe (centre et droite) | Système universel de retraite à points avec âge pivot | syndicats, jeunesse, associations de gauche | 5 décembre 2019 : 806 000 (police), 1 500 000 (organisateurs). 10 décembre : 339 000 (Intérieur), 885 000 (CGT) | retirée : Suspendue le 16 mars 2020, puis abandonnée | [S](https://fr.wikipedia.org/wiki/Mouvement_social_contre_le_projet_de_r%C3%A9forme_des_retraites_en_France_de_2019-2020) |
| 2019-2024 | Philippe à Borne (centre et droite) | Suppression du tarif réduit du gazole non routier pour le bâtiment et les travaux publics | patronat, épargnants, indépendants | Protestations des entreprises du secteur | adoucie : Suppression reportée quatre fois en cinq ans (juillet 2020, juillet 2021, janvier 2023, janvier 2024), aide de 5,99 centimes par litre pour les petites entreprises en 2024 | [S](https://fr.wikipedia.org/wiki/Gazole_non_routier) [M](https://questions.assemblee-nationale.fr/dyn/16/questions/QANR5L16QE15036.pdf) |
| 2014 | Ayrault (gauche) | Création de la composante carbone à 7 € la tonne | aucune contestation organisée recensée | Aucune contestation recensée : la hausse est masquée par la baisse des prix du pétrole jusqu'en 2017 | maintenue : Appliquée | [S](https://fr.wikipedia.org/wiki/Taxe_carbone_en_France) |
| 2020 | Philippe (centre et droite) | Abandon de la clé d'étranglement annoncé le 8 juin 2020 | syndicats de police | Rassemblements de policiers et protestation de leurs syndicats | adoucie : Interdiction suspendue par une note du 15 juin 2020 ; technique remplacée en juillet 2021 | [M](https://www.lecourrierdelatlas.com/castaner-amnesty-international-denonce-sa-volte-face/) [M](https://www.publicsenat.fr/actualites/politique/police-sous-pression-christophe-castaner-tente-d-apaiser-les-syndicats-183146) |
| 2020-2021 | Castex (centre et droite) | Loi sécurité globale, article 24 sur la diffusion d'images de policiers | syndicats, jeunesse, associations de gauche | 28 novembre 2020 : 133 000 (police), 500 000 (organisateurs). Paris : 46 000 (Intérieur), 200 000 (organisateurs) | adoucie : Réécriture complète de l'article 24 annoncée le 30 novembre 2020 ; loi adoptée le 15 avril 2021 | [S](https://fr.wikipedia.org/wiki/Loi_pour_une_s%C3%A9curit%C3%A9_globale_pr%C3%A9servant_les_libert%C3%A9s) |
| 2018 | Philippe (centre et droite) | Aéroport de Notre-Dame-des-Landes | écologistes et associations | Occupation du site et recours ; consultation locale de 2016 favorable au transfert à 55 % | retirée : Projet abandonné en 2018 après une mission de médiation | [S](https://fr.wikipedia.org/wiki/Projet_d%27a%C3%A9roport_du_Grand_Ouest) |
| 2023 | Borne (centre et droite) | Âge légal porté de 62 à 64 ans | syndicats, jeunesse, associations de gauche | 7 mars 2023 : 1 280 000 (police), 3 500 000 (organisateurs). 31 janvier : 1,27 million (Intérieur) ; 23 mars : 1,089 million (Intérieur), 3,5 millions (CGT) | maintenue : Promulguée en avril 2023 après validation du Conseil constitutionnel le 14 avril ; suspendue à l'automne 2025 par un autre gouvernement du même mandat | [S](https://fr.wikipedia.org/wiki/Mouvement_social_contre_la_r%C3%A9forme_des_retraites_en_France_de_2023) |
| 2023 | Borne (centre et droite) | Autorisation de la vente à perte des carburants pour six mois | patronat, épargnants, indépendants | Refus public de TotalEnergies, Carrefour, Leclerc, Intermarché et Système U | retirée : Annoncée le 16 septembre 2023, abandonnée le 24 septembre ; remplacée par des opérations à prix coûtant | [M](https://maire-info.com/economie/carburants-apres-l%27echec-de-la-vente-%C3%A0-perte-l%27executif-obtient-des-operations-%C3%A0-prix-co%C3%BBtant-des-distributeurs-article-27836) [M](https://lcp.fr/index%2Ephp/actualites/vente-a-perte-de-carburant-la-grande-distribution-dit-non-218586) |
| 2023-2024 | Borne puis Attal (centre et droite) | Loi immigration du 26 janvier 2024 | syndicats, jeunesse, associations de gauche | 21 janvier 2024 : 75 000 (police), 150 000 (organisateurs). Quelque 160 marches ; chiffres du ministère de l'Intérieur et de la CGT | adoucie : 35 articles sur 86 censurés par le Conseil constitutionnel le 25 janvier 2024, dont 32 cavaliers | [M](https://www.publicsenat.fr/actualites/politique/loi-immigration-le-conseil-constitutionnel-censure-32-articles-du-projet-de-loi) [S](https://fr.wikipedia.org/wiki/Loi_du_26_janvier_2024_pour_contr%C3%B4ler_l%27immigration%2C_am%C3%A9liorer_l%27int%C3%A9gration) |
| 2024 | Attal (centre et droite) | Hausse de la fiscalité du gazole non routier agricole | agriculteurs, routiers, ruraux, automobilistes | Blocages d'autoroutes à partir du 18 janvier 2024, « siège » de Paris annoncé le 27 janvier | retirée : Hausse abandonnée le 26 janvier 2024 | [S](https://fr.wikipedia.org/wiki/Crise_agricole_fran%C3%A7aise_depuis_2024) [M](https://www.info.gouv.fr/actualite/des-mesures-en-faveur-du-monde-agricole) |
| 2024 | Attal (centre et droite) | Plan Ecophyto de réduction des pesticides | agriculteurs, routiers, ruraux, automobilistes | Même mouvement ; la FNSEA et les JA suspendent les blocages le 1er février 2024 | retirée : Plan mis à l'arrêt le 1er février 2024, indicateur Nodu abandonné ensuite | [S](https://fr.wikipedia.org/wiki/Crise_agricole_fran%C3%A7aise_depuis_2024) [M](https://www.vie-publique.fr/discours/292879-gabriel-attal-01022024-conference-de-presse-sur-les-annonces-agricoles) |
| 2024 | Barnier (centre et droite) | Report de la revalorisation des pensions dans le budget 2025 | opposition parlementaire ou juge constitutionnel, sans mouvement | Pas de mouvement ; gouvernement renversé le 4 décembre 2024 | retirée : Mesure annulée de fait par la non-adoption du texte | [S](https://fr.wikipedia.org/wiki/Budget_de_l%27%C3%89tat_fran%C3%A7ais_en_2025) |
| 2025 | Bayrou (centre et droite) | Contribution exceptionnelle sur les bénéfices des grandes entreprises (8 Md€ en 2025, environ 440 entreprises) | aucune contestation organisée recensée | Pas de fronde recensée | maintenue : Loi de finances du 14 février 2025 ; durée ramenée de deux ans à un an en commission mixte paritaire | [S](https://fr.wikipedia.org/wiki/Budget_de_l%27%C3%89tat_fran%C3%A7ais_en_2025) [M](https://www.publicsenat.fr/actualites/economie/budget-la-surtaxe-sur-les-grandes-entreprises-limitee-a-un-an-au-lieu-de-deux) |
| 2025 | Bayrou (centre et droite) | Loi Duplomb : réintroduction dérogatoire de l'acétamipride | écologistes et associations | Pétition sur le site de l'Assemblée nationale : environ 2,1 millions de signatures | adoucie : Réintroduction censurée par le Conseil constitutionnel le 7 août 2025, reste de la loi promulgué le 12 août | [M](https://lcp.fr/actualites/loi-agricole-duplomb-le-conseil-constitutionnel-censure-la-reintroduction-de-l) |
| 2025 | Bayrou puis Lecornu (centre et droite) | Suppression de deux jours fériés (4,2 Md€ attendus) | syndicats, jeunesse, associations de gauche | 18 septembre 2025 : 500 000 (police), 1 000 000 (organisateurs). « Bloquons tout » le 10 septembre 2025 : 197 000 (Intérieur), 250 000 (CGT) | retirée : Mesure retirée par Sébastien Lecornu le 13 septembre 2025 | [S](https://fr.wikipedia.org/wiki/Crise_politique_fran%C3%A7aise_depuis_2024) [M](https://www.letemps.ch/monde/le-premier-ministre-francais-sebastien-lecornu-revient-sur-la-suppression-de-deux-jours-feries) |
| 2025 | Lecornu (centre et droite) | Mise à jour des « éléments de confort » de la taxe foncière pour 7,4 millions de contribuables | opposition parlementaire ou juge constitutionnel, sans mouvement | Tollé parlementaire, dont le groupe LR du Sénat ; pas de mouvement | retirée : Calendrier repoussé au printemps 2026 le 26 novembre 2025, méthode nationale abandonnée | [S](https://www.publicsenat.fr/actualites/economie/taxe-fonciere-sebastien-lecornu-annonce-changer-de-methode-et-lance-des-travaux-jusquau-printemps) |
| 2026 | Lecornu (centre et droite) | Objectifs de réduction des arrêts de travail prescrits et fixation unilatérale de tarifs | profession organisée | Grève des médecins libéraux à partir du 5 janvier 2026 | adoucie : Les deux dispositions sont retirées en janvier 2026 | [S](https://entrevue.fr/manifestations-et-conflits-sociaux/arrets-maladie-lexecutif-recule-face-a-la-mobilisation-des-medecins-liberaux-contre-la-reduction-des-prescriptions/) |
| 2025-2026 | Lecornu (centre et droite) | Zones à faibles émissions | agriculteurs, routiers, ruraux, automobilistes | Fronde d'automobilistes relayée au Parlement : suppression votée par amendements du RN et de LR, loi adoptée le 15 avril 2026 | maintenue : Suppression censurée comme cavalier législatif le 21 mai 2026 (décision 2026-903 DC) ; les zones restent en vigueur | [M](https://lcp.fr/actualites/zfe-le-conseil-constitutionnel-censure-la-suppression-des-zones-a-faibles-emissions) [M](https://www.banquedesterritoires.fr/loi-de-simplification-les-zfe-remises-en-piste-apres-la-decision-du-conseil-constitutionnel) |
| 2026 | Lecornu (centre et droite) | Budget 2027 : 1 588 suppressions de postes d'enseignants, dont 836 en lycée | syndicats, jeunesse, associations de gauche | Mouvement lycéen et étudiant depuis septembre 2026 (400 lycées bloqués revendiqués le 29 septembre) ; 550 000 à 800 000 manifestants le 17 octobre 2026 avec le mouvement contre la vie chère | adoucie : 836 suppressions annulées le 26 octobre 2026 ; 400 à 500 M€ et d'autres mesures annoncés le 7 décembre | [S](https://basta.media/Le-gouvernement-a-recule-les-5-conquetes-du-mouvement-lyceen-et-etudiant) [S](https://fr.wikipedia.org/wiki/Manifestations_du_17_octobre_2026_en_France) [S](https://fr.wikipedia.org/wiki/Mouvement_lyc%C3%A9en_et_%C3%A9tudiant_de_2026_en_France) |
| 2013 | Ayrault (gauche) | Réforme Touraine : durée de cotisation portée à 43 ans | syndicats, jeunesse, associations de gauche | Journées des 10 septembre et 15 octobre 2013 : 150 rassemblements, 2 100 à 20 000 personnes à Marseille selon les sources | maintenue : Loi promulguée en janvier 2014 | [S](https://fr.wikipedia.org/wiki/R%C3%A9forme_des_retraites_en_France_en_2013-2014) |
| 2025 | proposition de l'opposition (gauche) | Impôt plancher de 2 % sur les patrimoines de plus de 100 M€ | patronat, épargnants, indépendants | Rassemblement patronal du MEDEF prévu le 13 octobre 2025, reporté le 6 octobre | rejetée au Parlement : Adoptée par l'Assemblée le 20 février 2025, rejetée par le Sénat le 12 juin, rejetée par l'Assemblée le 31 octobre 2025 | [S](https://fr.wikipedia.org/wiki/Taxe_Zucman) [M](https://www.publicsenat.fr/actualites/politique/crise-politique-le-medef-reporte-son-rassemblement-prevu-a-bercy-apres-la-demission-de-sebastien-lecornu) |
| 2018-2025 | Philippe à Lecornu (centre et droite) | Généralisation du service national universel | aucune contestation organisée recensée | Pas de mouvement de masse ; coût d'une généralisation estimé de 3,5 à 5 Md€ par an par la Cour des comptes | retirée : Jamais généralisé ; mise en extinction annoncée en septembre 2025 pour raison budgétaire | [M](https://www.banquedesterritoires.fr/snu-les-parlementaires-votent-sa-suppresssion-le-gouvernement-maintient-sa-position) [M](https://www.publicsenat.fr/actualites/parlementaire/le-ministre-confirme-que-le-snu-ne-sera-pas-generalise-en-2026-haro-des-senateurs-sur-un-dispositif-tres-couteux) |

Trois lignes restent hors du calcul des fréquences : les états généraux de Villepinte (issue non établie), la taxe Zucman (proposition de l'opposition) et le service national universel (abandon budgétaire).

### Épisodes écartés faute de vérification

- Régimes spéciaux de retraite, 2007 : grèves de novembre, réforme maintenue ; page lue hors sujet, non vérifié
- Déchéance de nationalité, 2016 : abandon ; page lue trop courte, non vérifié
- Passe sanitaire, 2021 : manifestations de l'été ; page lue hors sujet, non vérifié
- Taxe à 75 % et menace de grève des clubs de football, 2013 : non retrouvé
- Abattement de 10 % des retraités, 2026 : mesure réduite selon un extrait de moteur, lien non conservé
- Loi sur le 1er-Mai, 2026 : texte abandonné après mobilisation syndicale selon un extrait de moteur tiré d'un site peu fiable
- Hausses d'impôts de 2011 à 2013 et surtaxe d'impôt sur les sociétés de 2017 adoptées sans retrait : non vérifié
- Nationalisation temporaire de Florange, 2012 : menace abandonnée par arbitrage interne après un accord avec ArcelorMittal (extrait de moteur), hors du champ des mesures contestées
- Régularisations de 1981-1982 et de 1997-1998 : aucune mobilisation connue, non vérifié
- Barrage de Sivens, autoroute A69, retenues d'eau de Sainte-Soline : non traités

## 2. Promesses tenues selon le type de gouvernement

Les cibles de 0,65 en majorité absolue et de 0,28 en cohabitation tiennent ; celle de 0,45 en majorité relative se situe en bas de la plage que donnent les comparaisons internationales. Thomson et ses coauteurs suivent plus de 20 000 promesses dans douze pays. Les partis au gouvernement en tiennent 59 % au moins en partie, avec un écart net selon le type de gouvernement.

| Situation | Tenues en entier ou en partie | N | Mention |
|---|---|---|---|
| Gouvernement majoritaire d'un seul parti | ≈ 74 % | 1 575 | L, graphique |
| Gouvernement minoritaire d'un seul parti | ≈ 65,5 % | 1 667 | L, graphique |
| Coalition majoritaire | ≈ 52,5 % | 4 515 | L, graphique |
| Coalition minoritaire | ≈ 53 % | 790 | L, graphique |
| Tous partis au gouvernement | 59 % | 8 547 | L, texte |
| Opposition face à un gouvernement majoritaire d'un seul parti | ≈ 27,5 % | 2 909 | L, graphique |
| Opposition, tous cas | ≈ 34 % | 10 196 | L, graphique |

Source : [Thomson et al., American Journal of Political Science, 2017, manuscrit accepté](https://strathprints.strath.ac.uk/59403/1/Thomson_etal_AJPS_2016_The_fulfillment_of_parties_election_pledges.pdf). Dans la régression (tableau 2, modèle 2), un gouvernement minoritaire d'un seul parti ne tient pas moins qu'un gouvernement majoritaire (coefficient 0,33, p = 0,08), une coalition tient moins (−0,90 en majorité, −1,26 en minorité), chaque année de durée ajoute 0,28, et un parti sans expérience du gouvernement tient deux fois moins en rapport de cotes (−0,80, rapport 0,50).

| Mandat français | Promesses | Tenues en entier ou en partie | Source |
|---|---|---|---|
| Moyenne de cinq mandats, 1995-2022 | 921 | près de 60 % | [Sciences Po, Partipol](https://www.sciencespo.fr/centre-etudes-europeennes/fr/actualites/en-france-tenir-ses-promesses-electorales-ne-rapporte-rien/), L |
| Macron, 2017-2022 | 398 | 60,3 % ; 65,8 % hors inévaluables ; plus de 70 % selon Partipol | [Lui Président](https://www.luipresident.fr/), L |
| Hollande, 2012-2017 | 539 | 64,9 % ; 73,2 % hors inévaluables | [Lui Président](https://www.luipresident.fr/), L |
| Sarkozy, 2007-2012 | 164 | 54 % selon Partipol ; « un peu plus de la moitié » | Bouillaud, Guinaudeau et Persico, 2017, M |
| Chirac, 1995-2002, dont cinq ans de cohabitation |  | 30 % | Sciences Po, Partipol, L |
| Macron, 2022-2027, majorité relative |  | introuvable | aucun décompte universitaire |

Pour la majorité relative, aucun décompte français n'existe. Le rapport entre gouvernement minoritaire et gouvernement majoritaire d'un seul parti vaut 0,89 chez Thomson (65,5 sur 74) et 0,72 pour une coalition minoritaire (53 sur 74). Appliqués à la cible française de 0,65, ces rapports donnent 0,58 et 0,47. Le modèle retient 0,45, soit un rapport de 0,69. Une valeur centrale de 0,50, avec une plage de 0,45 à 0,58, couvre les deux cas ; c'est un jugement fondé sur un rapport, à présenter comme tel.

Le coefficient qui pénalise les partis sans expérience du gouvernement toucherait deux candidats sur cinq à partir de quelques cas étrangers. Il n'a pas sa place dans le réglage par défaut ; un test de sensibilité étiqueté peut le montrer.

Aucune étude ne porte sur un second mandat présidentiel français. Deux résultats voisins vont dans le sens d'un rythme réduit pour ce qui reste d'un premier programme : les promesses sont rarement tenues après la deuxième année de mandat (Partipol), et une promesse canadienne non tenue dans la première moitié du mandat a peu de chances de l'être ensuite (Duval et Pétry, résumé lu). Thomson trouve à l'inverse que les sortants tiennent au moins autant que les nouveaux venus. Le facteur de 0,5 reste un jugement, à garder avec une plage de 0,3 à 1.

## 3. Réélection

La forme logistique et l'échelle de 6 se défendent ; le centre de 36 % de satisfaits est trop bas de cinq points environ. Le fichier `research/raw/politique/popularite.csv` permet de le vérifier sur les six sortants depuis 1981, avec la moyenne de tous les instituts sur les trois derniers mois avant le premier tour.

| Sortant | Scrutin | Satisfaits, trois derniers mois | Satisfaits, sept à cinq mois avant | Issue | Probabilité, centre 36 | Probabilité, centre 41 |
|---|---|---|---|---|---|---|
| Giscard d'Estaing | 1981 | 40,2 % (6 sondages) | 47,0 % | battu | 0,67 | 0,47 |
| Mitterrand (cohabitation) | 1988 | 59,0 % (9 sondages) | 56,4 % | réélu | 0,98 | 0,95 |
| Chirac (cohabitation) | 2002 | 48,8 % (14 sondages) | 57,6 % | réélu | 0,89 | 0,79 |
| Sarkozy | 2012 | 33,1 % (13 sondages) | 32,2 % | battu | 0,38 | 0,21 |
| Hollande | 2017 | 21,2 % (14 sondages) | 15,3 % | ne se représente pas | 0,08 | 0,04 |
| Macron | 2022 | 41,0 % (22 sondages) | 38,8 % | réélu | 0,70 | 0,50 |

Hors cohabitation, la bascule se situe entre Valéry Giscard d'Estaing, battu à 40 %, et Emmanuel Macron, réélu à 41 %. Avec un centre à 36, le modèle donne 0,67 de chances de réélection au premier et 0,38 à Nicolas Sarkozy. Sur ces six cas, la perte logarithmique moyenne est minimale pour un centre de 41 (0,360 à 36, 0,314 à 41, 0,373 à 46). Six observations suffisent à écarter 36 et rendent plausible une valeur de 40 à 42, sans fixer le paramètre.

| Résultat | Valeur | Source | Mention |
|---|---|---|---|
| Coût de gouverner : variation moyenne du score du gouvernement sortant, 282 élections, 19 pays, 1948-1997 | -2,54 points | [Nannestad et Paldam, document de travail 1999-9, Aarhus](https://repec.econ.au.dk/repec/afn/wp/99/wp99_9.pdf) ; écart type 5,97 ; France, législatives, N = 14 : −3,27 | L |
| Part des élections où le parti sortant garde le pouvoir, 882 scrutins | 0,57 part | [Cuzán, PS: Political Science & Politics 52(3), prépublication](https://ircommons.uwf.edu/view/pdfCoverPage?instCode=01FALSC_UWF&filePid=13216485360006600&download=true) ; 0,61 en régime parlementaire (628), 0,50 en régime présidentiel (254) ; perte moyenne de 4,4 points | L |
| Dirigeants candidats réélus, 74 démocraties, 1960-2003 | 0,498 part | [Brender et Drazen, document de travail Foerder 13-2006, paru dans l'American Economic Review en 2008](https://en-econ.tau.ac.il/sites/economy_en.tau.ac.il/files/media_server/Economics/foerder/papers/13-2006.pdf) ; 127 sur 255 ; pays développés : 86 sur 164, soit 52,4 % | L |
| États-Unis : le parti garde la présidence quand le sortant se représente | 0,69 part | [Mayhew, chapitre de 2013 mettant à jour Political Science Quarterly 123(2)](https://isps.yale.edu/resource/download/864) ; 22 sur 32 ; 11 sur 23, soit 48 %, sans sortant candidat | L |
| États-Unis : tous les sortants à 50 % d'approbation ou plus ont été réélus | 50 % d'approbation | [Gallup](https://news.gallup.com/poll/311825/presidential-job-approval-related-reelection-historically.aspx) ; Bush en 2004 réélu à 48 %, Trump en 2020 battu à 46 %, Carter à 37 % et Bush père à 34 % battus | L |
| France, vote du second tour pour le sortant ou son camp = 27,44 + 0,47 × satisfaits six mois avant (Ifop) | 48 % de satisfaits au seuil de 50 % des voix | [Lewis-Beck, Journal de la Société de statistique de Paris 136(1)](https://www.numdam.org/item/JSFS_1995__136_1_29_0.pdf) ; N = 5 scrutins de 1965 à 1988, R² 0,60, erreur type 2,65 ; seuil calculé ici | L |
| France, hors cohabitation : majorités battues à 46 % de satisfaits ou moins, reconduites à 54 % ou plus |  | [Lafay, même numéro](https://www.numdam.org/item/JSFS_1995__136_1_17_0.pdf) | L |
| France, vote du premier tour du parti sortant : erreur quadratique moyenne du modèle synthétique | 6,4 points | [Lewis-Beck et Dassonneville, Electoral Studies, version acceptée](https://lirias.kuleuven.be/server/api/core/bitstreams/2ef8a9b4-48d5-4a5e-b370-3a1baa261c87/content) ; N = 8 | L |
| France, prévision 2022 : erreur type de la régression | 4,47 points | [Jérôme, Mongrain et Nadeau, annexe en ligne, PS 55(4)](https://static.cambridge.org/content/id/urn:cambridge.org:id:article:S1049096522000488/resource/name/S1049096522000488sup001.pdf) | L |
| Prévision publiée pour 2027 : probabilité de victoire de Marine Le Pen | 0,73 probabilité | [Le Grand Continent et BLUE, modèle fondé sur les sondages](https://legrandcontinent.eu/fr/2026/12/07/marine-le-pen-a-73-de-chances-de-remporter-lelection-presidentielle-de-2027/) ; David Lisnard : 17 % ; chiffre de contexte, non repris dans le modèle | L |

Les seuils publiés pour la France sont plus hauts que 41 parce qu'ils viennent d'une autre mesure (l'Ifop seul, six mois avant) et d'avant 2002 : 48 % chez Lewis-Beck, une zone de 46 à 54 % chez Lafay. Emmanuel Macron a été réélu à 41 % avec 58,5 % des voix au second tour, ce qui tire le centre vers le bas. Une plage de 38 à 46 couvre les deux lectures. L'échelle de 6 correspond à une erreur type d'environ cinq points de vote, dans la plage de 4,1 à 5,5 points relevée hors échantillon (Royaume-Uni, Irlande, France en 2022).

Supposer le second mandat acquis n'est pas défendable : les sortants candidats sont réélus une fois sur deux dans 74 démocraties, et le parti sortant garde le pouvoir dans 57 % des scrutins. Le remède le plus simple consiste à tirer la réélection dans chaque simulation avec la probabilité calculée, à ne calculer les résultats de 2032 à 2037 que sur les tirages réélus, et à afficher la part de tirages concernés. Les tirages réélus sont ceux où la popularité de fin de mandat est la plus haute ; les conserver seuls évite de prêter un second mandat à un président impopulaire. Le coût de gouverner (2,5 points en moyenne sur 282 élections) appartient à la trajectoire de popularité, déjà calée sur sept mandats, et ne demande pas de terme supplémentaire.

## 4. Présentation neutre des candidats

Le premier nom d'une liste gagne de 1 à 3 points dans les scrutins bien informés et jusqu'à 10 points dans les scrutins peu suivis ; un écran trié fait pire qu'un bulletin, puisque le premier résultat d'une recherche capte un tiers des clics. L'ordre des candidats sur la page doit donc être tiré au hasard et dit.

| Résultat | Valeur | Source | Mention |
|---|---|---|---|
| Ohio 1992, 118 scrutins : gain moyen du premier nom sur le bulletin | 2,33 points | [Miller et Krosnick, Public Opinion Quarterly 62(3), 1998, via le communiqué de l'Ohio State University](https://news.osu.edu/candidates-whose-names-are-first-on-ballot-receive-election-boost/) ; 48 % des scrutins touchés de façon significative, jusqu'à 6 points ; article non ouvert | S |
| Californie 1978-2002 : effet du premier rang dans les primaires | 2 points | [Ho et Imai, Public Opinion Quarterly 72(2), 2008](https://dho.stanford.edu/wp-content/uploads/alphabet.pdf) ; 1 à 3 points ; aucun effet détectable pour les candidats des grands partis aux élections générales | L |
| New Hampshire : effet de primauté dans 86 % de 84 tests | 86 % | [MacInnis et al., PLoS ONE 16(3)](https://pprg.stanford.edu/sites/g/files/sbiybj27141/files/media/file/journal.pone_.0248049.pdf) ; 2016 : +1,7 point pour Trump et +1,5 pour Clinton en tête de bulletin | L |
| Californie, élections locales : le premier nom est élu 4 à 5 points plus souvent | 4,5 points | [Meredith et Salant, Political Behavior 35(1)](https://www.kellogg.northwestern.edu/academics-research/research/detail/2013/on-the-causes-and-consequences-of-ballot-order-effects/) | résumé officiel lu, article non ouvert |
| Texas, primaires judiciaires peu médiatisées : environ 10 points | 10 points | [Grant, Public Choice 172(3-4)](https://doi.org/10.1007/s11127-017-0454-8) | résumé officiel lu, article non ouvert |
| Belgique : la première place sur la liste multiplie les voix de préférence par 2,32 | 2,32 facteur | [van Erkel et Thijssen, Electoral Studies 44](https://repository.uantwerpen.be/docman/irua/c5e238/135235_2019_12_01.pdf) | résumé officiel lu, article non ouvert |
| Classement biaisé de résultats de recherche : déplacement des préférences des indécis | 20 % ou plus | [Epstein et Robertson, PNAS 112(33)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4547273/) ; 32,5 % des clics sur le premier résultat | L |
| Smartvote : gain maximal de visibilité selon la règle de départage des ex æquo | 210 % | [Berdoz et al., arXiv 2505.13329](https://arxiv.org/pdf/2505.13329) ; méthode d'appariement : 105 % ; choix des questions : 261 % ; ordre des questions : 6 % | L |
| Ordre officiel de la liste des candidats : tirage au sort par le Conseil constitutionnel |  | [Décision n° 2021-150 ORGA, article 1er ; décision n° 2022-187 PDR du 7 mars 2022](https://www.conseil-constitutionnel.fr/decision/2021/2021150ORGA.htm) ; décret n° 2001-213, articles 7, 16 et 23 ; décision d'organisation pour 2027 introuvable | L |
| Premier tour le 11 avril 2027, second tour le 25 avril |  | [Communiqué de l'Élysée](https://www.elysee.fr/emmanuel-macron/2026/12/23/communique-de-presse-1) ; liste des candidats attendue au Journal officiel le 9 mars 2027 selon des sources secondaires | L |
| Arcom : équité du 4 janvier au 15 mars 2027, équité renforcée ensuite, égalité pendant la campagne officielle |  | [Recommandation n° 2026-02 du 4 novembre 2026](https://www.arcom.fr/sites/default/files/2026-12/Arcom-Recommandation-4-novembre-2026-de-Arcom-aux-services-communication-audiovisuelle-en-vue-de-election-du-President-de-la-Republique-01.pdf) ; calendrier écrit pour un premier tour le 18 avril ; rien sur l'ordre d'affichage | L |
| Sondages : marges d'erreur obligatoires ; la liste officielle s'impose aux instituts une fois arrêtée |  | [Loi n° 77-808, article 2 ; rapport d'activité 2024 de la Commission des sondages, section 3.2](https://www.commission-des-sondages.fr/oblig/obligations.htm) ; aucune règle écrite sur l'ordre aléatoire des noms | L |
| Wahl-O-Mat : aucun parti présélectionné ; ordre selon le résultat précédent puis alphabétique |  | [Bundeszentrale für politische Bildung, questions fréquentes 2025](https://www.bpb.de/themen/wahl-o-mat/bundestagswahl-2025/558464/haeufig-gestellte-fragen-zum-wahl-o-mat) ; mention « pas une recommandation de vote » | L |
| Elyze, janvier 2022 : ex æquo affichés dans l'ordre de la base, Emmanuel Macron en premier, corrigé ensuite |  | [L'Éclaireur Fnac](https://leclaireur.fnac.com/article/62547-elyze-le-tinder-de-la-presidentielle-sexplique-apres-des-failles-informatiques/) | S |
| Indicateurs composites : les pondérations sont des jugements de valeur, l'analyse de sensibilité est attendue |  | [OCDE et Centre commun de recherche, Handbook on Constructing Composite Indicators](https://www.unescap.org/sites/default/files/JRC-OECD_Handbook%20Composite%20Indicators.pdf) ; p. 31 et section 1.7 | L |
| Applications d'aide au vote : une majorité d'utilisateurs recevrait un autre conseil avec un autre modèle spatial |  | [Louwerse et Rosema, Acta Politica 49(3)](https://www.tomlouwerse.nl/publications/2014-louwerse-rosema-actapolitica/) | résumé officiel lu, article non ouvert |

En France, l'ordre officiel des candidats vient d'un tirage au sort du Conseil constitutionnel et s'impose aux panneaux d'affichage. Ni l'Arcom ni la Commission des sondages n'ont de règle sur l'ordre d'affichage d'un site ; la seconde rappelle que l'ordre des questions peut orienter les réponses. Les applications d'aide au vote ont rencontré le problème en 2022, quand Elyze affichait Emmanuel Macron en tête des ex æquo par simple ordre de base de données. Pour un classement à plusieurs critères, le manuel de l'OCDE et du Centre commun de recherche rappelle que les pondérations sont des jugements de valeur et demande une analyse de sensibilité.

### Recommandations pour la page interactive

1. Tirer l'ordre des cinq candidats au hasard à chaque visite, le garder identique dans tous les composants de la page et l'écrire sur la page.
2. Après la publication de la liste officielle, prévue le 9 mars 2027, proposer l'ordre tiré au sort par le Conseil constitutionnel comme second ordre de référence ; éviter l'ordre alphabétique et l'ordre d'insertion dans le code.
3. Ne présélectionner aucun candidat : état initial vide ou bouton « tous ».
4. Ne trier par score qu'à la demande du visiteur, avec un libellé qui nomme l'indicateur et le sens du tri.
5. Afficher les ex æquo comme tels, dans un ordre interne aléatoire, et traiter deux intervalles qui se recouvrent comme un ex æquo.
6. Donner à chaque candidat la même taille, la même graisse et le même traitement du portrait, sans couleur de rang.
7. Publier un intervalle pour chaque chiffre simulé, nommer la simulation comme telle et la tenir à l'écart des sondages.
8. Ne publier aucun classement composite par défaut. Publier la dominance de Pareto, les parts de premier rang sur l'ensemble des pondérations (méthode SMAA) et le meilleur score de chaque candidat sous la pondération qui lui est la plus favorable : un candidat n'apparaît premier que si une pondération le place premier.
9. Écrire la règle d'inclusion des candidats et la date de passage à la liste officielle.
10. Publier la méthode, les données, la règle d'ordre et le code, avec la mention « ceci n'est pas un conseil de vote ».
11. Fixer l'ordre des indicateurs une fois pour toutes et le documenter.

## Paramètres : valeur actuelle, valeur proposée, source

| Paramètre | Fichier | Actuel | Proposé | Plage | Source | Nature |
|---|---|---|---|---|---|---|
| barème de `conflict` | docs/format-programme.md | 12 types sur 5 niveaux, dont 11 contestés par les syndicats ou la gauche | 16 lignes, critères écrits, dont 9 nouvelles et 3 étendues |  | 69 épisodes de 1981 à 2026, section 1 | mesuré sur la liste, arrondi à la grille existante |
| définition de `conflict` | docs/format-programme.md | probabilité d'un mouvement social d'ampleur nationale | probabilité d'une contestation organisée de portée nationale : rue, grève, blocage ou fronde d'une profession ou d'un secteur |  | section 1 | définition |
| `pol.pWithdraw` | engine/params.js | 0,5 | 0,44 pour un mouvement de rue ou de grève, 0,19 pour une fronde de profession ou de secteur ; 0,35 si le moteur garde une seule valeur | 0,23 à 0,48 pour la valeur unique (intervalle de Wilson à 95 %, n = 55) | fréquences de la liste | mesuré, échantillon sélectionné |
| majoration du retrait en majorité relative | engine/engine.js, ligne 434 | × 1,3 | inchangé |  | 4 retraits sur 11 épisodes contestés en majorité relative, 15 sur 44 en majorité absolue | non contredit, échantillon trop petit pour trancher |
| coefficient d'une mesure adoucie | engine/engine.js | × 0,78 pour toute mesure contestée et non retirée | × 0,78 conservé après un mouvement de rue ; × 0,65 après une fronde |  | après un mouvement de rue non suivi de retrait, 7 mesures adoucies pour 12 maintenues ; après une fronde, 15 pour 2 | jugement : la fréquence des adoucissements est mesurée, leur ampleur ne l'est pas |
| centre de la logistique de réélection | engine/engine.js, ligne 369 | 36 | 41 | 38 à 46 | popularite.csv, six sortants de 1981 à 2022 ; Lewis-Beck 1995 (seuil à 48 avec l'Ifop six mois avant) ; Lafay 1995 ; Gallup | mesuré sur six cas, puis jugement |
| échelle de la logistique de réélection | engine/engine.js, ligne 369 | 6 | 6 | 5 à 7 | erreurs de prévision hors échantillon de 4,1 à 5,5 points de vote et pente de 0,47 (Lewis-Beck 1995, Jérôme et al. 2022) | dérivé |
| bornes de la probabilité de réélection | engine/engine.js | aucune | 0,05 à 0,95 |  | un sortant à 21 % ne s'est pas représenté en 2017 ; aucun cas observé au-delà de 59 % | jugement |
| second mandat | engine/engine.js | simulé pour tous les tirages | tiré à pile ou face avec la probabilité de réélection ; résultats 2032-2037 calculés sur les tirages réélus et affichés comme conditionnels, avec la part de tirages concernés |  | 50 à 57 % de sortants reconduits dans les comparaisons internationales (Brender et Drazen, Cuzán) | méthode |
| cible de promesses tenues à cinq ans, majorité absolue | research/contexte/politique-institutions.md | 0,65 | 0,65 | 0,54 à 0,74 | Thomson et al. 2017 (74 %), Partipol (60 % en moyenne, 54 à plus de 70 %), Lui Président (65 % et 60 %) | confirmé |
| cible de promesses tenues à cinq ans, majorité relative | research/contexte/politique-institutions.md | 0,45 | 0,50 | 0,45 à 0,58 | Thomson et al. 2017 : rapport de 0,72 (coalition minoritaire) à 0,89 (minoritaire d'un seul parti) avec le gouvernement majoritaire d'un seul parti, appliqué à 0,65 | jugement fondé sur un rapport ; aucun décompte français en majorité relative |
| cible de promesses tenues à cinq ans, cohabitation | research/contexte/politique-institutions.md | 0,28 | 0,28 | 0,25 à 0,38 | Thomson et al. 2017 (opposition : 27,5 % à 38 %), Partipol (Chirac 1995-2002 : 30 %) | confirmé |
| `pol.secondTerm` | engine/params.js | 0,5 | 0,5 | 0,3 à 1 | aucune étude sur un second mandat français ; promesses rarement tenues après la deuxième année (Partipol), chute après la première moitié du mandat (Duval et Pétry) | jugement, à garder en analyse de sensibilité |
| effet « sans expérience du gouvernement » | absent | absent | ne pas l'introduire par défaut ; test de sensibilité étiqueté | rapport de cotes 0,50 | Thomson et al. 2017, tableau 2 | l'effet pèserait sur deux candidats sur cinq à partir de peu de cas étrangers |

## Ce qui n'a pas été vérifié à la source

- Thomson et al. 2017 : les taux par type de gouvernement sont relevés sur les graphiques du manuscrit accepté, à un point près ; la version publiée n'a pas été ouverte.
- Bouillaud, Guinaudeau et Persico (2017) sur Nicolas Sarkozy, Duval et Pétry sur le Canada, le numéro de 2018 de la Revue française de science politique : articles non ouverts.
- Bilans des Décodeurs du Monde sur François Hollande et Emmanuel Macron : non ouverts. Aucun décompte universitaire du second mandat d'Emmanuel Macron.
- Mass Mobilization Project (Clark et Regan) : téléchargement refusé par le serveur (HTTP 429), base non consultée.
- Ouvrages de Danielle Tartakowsky (Les droites et la rue, 2014), d'Alexis Spire (Résistances à l'impôt, attachement à l'État, 2018) et de Nicolas Delalande (Les batailles de l'impôt, 2011) : existence vérifiée, contenu non lu.
- Chiffres de manifestants : la plupart viennent de Wikipédia en français, qui cite la presse ; les communiqués du ministère de l'Intérieur n'ont pas été ouverts.
- 18 épisodes sur 69 ne reposent que sur des extraits de moteur de recherche, et 29 en citent au moins un (mention M dans le tableau).
- Conseil constitutionnel : le bilan officiel ne ventile pas les solutions par type de texte ; les taux par type viennent d'un échantillon de 116 décisions relevé sur la liste du site, lue par un outil de résumé. La réponse ministérielle à la question écrite n° 15699, qui donnait les censures par année, était remplacée par une page de défiguration le 30 décembre 2026.
- Effets d'ordre : la plupart des articles n'ont été lus que par leur résumé ; aucune méta-analyse trouvée. Déclaration de Lausanne sur les applications d'aide au vote : texte introuvable. Légifrance : non ouvert.
- Popularité de Charles de Gaulle avant 1965 : absente du fichier popularite.csv, qui commence en 1978.
