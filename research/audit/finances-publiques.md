# Audit du bloc finances publiques

Audit documentaire du 30 décembre 2026. Les données détaillées, avec une URL, une date et un statut par chiffre, sont dans `research/audit/finances-publiques.json`.

Le bloc finances publiques du moteur tient face aux sources sur trois points et s'en écarte sur un quatrième. La référence à législation constante reproduit à un point de PIB près les projections officielles à politique inchangée (dette de 129 à 131 % du PIB en 2031). La réaction budgétaire commune (pente 0,28, seuil de déficit 3,7 %) rend la part de l'ajustement annoncé que la France a réalisée depuis 2001 : 36 à 46 % à trois ans, 28 à 40 % à cinq ans hors années de crise. Les éventails de dette sont larges, sans sortir de ce que donnent les erreurs de prévision passées. La composition de l'ajustement (60 % de dépenses) est à l'inverse de ce que la France a fait en 2011-2013, en 2025 et en 2026.

## Statut des sources

Chaque chiffre porte l'une de trois mentions : « lu dans le document », « source secondaire lue », « extrait de moteur de recherche, document non ouvert ». Trois recherches ont été déléguées (trajectoires 2012-2025, littérature et règlements, évaluations des programmes) ; leurs relevés sont repris avec leur propre statut et la précision « recherche déléguée » dans le fichier de données. Les calculs faits ici sont signalés comme tels. Le moteur a été relu à 02 h 03 le 30 décembre : les recommandations portent sur l'état de `engine/params.js` à cette heure, où la réaction budgétaire est commune à tous les programmes.

## 1. Trajectoires annoncées et réalisations, 2001-2025

Trente textes ont été relevés : 22 programmes de stabilité, 6 lois de programmation, le plan de moyen terme d'octobre 2024 et le rapport d'avancement d'avril 2025. Le réalisé vient d'[Eurostat](https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10dd_edpt1) (série gov_10dd_edpt1, mise à jour du 21 octobre 2026, lu dans le document). La part réalisée rapporte la variation du solde observée entre l'année de base et l'année visée à la variation que le texte annonçait. Elle n'est calculée que pour un ajustement annoncé d'au moins 0,5 point de PIB (n. c. sinon). Soldes en % du PIB.

| Texte (dépôt) | Base | Cible à 1 an | Réalisé | Cible à 3 ans | Réalisé | Part | Dernière cible échue | Réalisé | Part |
|---|---|---|---|---|---|---|---|---|---|
| PS 2003-2005 (déc. 2001) | 2001 : -1,4 | 2002 : -1,4 | -3,2 | 2004 : -0,5 | -3,6 | -244 % | 2005 : 0,0 | -3,5 | -150 % |
| PS 2004-2006 (déc. 2002) | 2002 : -3,1 | 2003 : -2,6 | -4,1 | 2005 : -1,6 | -3,5 | -20 % | 2006 : -1,0 | -2,7 | 24 % |
| PS 2005-2007 (déc. 2003) | 2003 : -4,1 | 2004 : -3,55 | -3,6 | 2006 : -2,2 | -2,7 | 74 % | 2007 : -1,5 | -3,0 | 42 % |
| PS 2006-2008 (déc. 2004) | 2004 : -3,6 | 2005 : -2,9 | -3,5 | 2007 : -1,6 | -3,0 | 30 % | 2008 : -0,9 | -3,5 | 4 % |
| PS 2007-2009 (janv. 2006) | 2005 : -2,9 | 2006 : -2,9 | -2,7 | 2008 : -1,9 | -3,5 | 0 % | 2009 : -1,0 | -7,4 | -205 % |
| PS 2008-2010 (déc. 2006) | 2006 : -2,3 | 2007 : -2,5 | -3,0 | 2009 : -0,9 | -7,4 | -336 % | 2010 : 0,0 | -7,2 | -196 % |
| PS 2009-2012 (déc. 2007) | 2007 : -2,7 | non relevée | | 2010 : -1,2 | -7,2 | -280 % | 2012 : 0,0 | -5,2 | -81 % |
| PS 2009-2012 (déc. 2008) | 2008 : -3,3 | 2009 : -3,9 | -7,4 | 2011 : -1,9 | -5,3 | -129 % | 2012 : -1,1 | -5,2 | -77 % |
| LPFP 2009-2012 (févr. 2009) | 2008 : -3,3 | 2009 : -4,4 | -7,4 | 2011 : -2,3 | -5,3 | -180 % | 2012 : -1,5 | -5,2 | -94 % |
| PS 2010-2013 (janv. 2010) | 2009 : -7,5 | 2010 : -8,2 | -7,2 | 2012 : -4,6 | -5,2 | 76 % | 2013 : -3,0 | -4,9 | 56 % |
| LPFP 2011-2014 (déc. 2010) | 2010 : -7,7 | 2011 : -6,0 | -5,3 | 2013 : -3,0 | -4,9 | 49 % | 2014 : -2,0 | -4,6 | 46 % |
| PS 2011-2014 (avr. 2011) | 2010 : -7,0 | 2011 : -5,7 | -5,3 | 2013 : -3,0 | -4,9 | 57 % | 2014 : -2,0 | -4,6 | 52 % |
| PS 2012-2016 (avr. 2012) | 2011 : -5,2 | 2012 : -4,4 | -5,2 | 2014 : -2,0 | -4,6 | 22 % | 2016 : 0,0 | -3,8 | 29 % |
| LPFP 2012-2017 (déc. 2012) | 2011 : -5,2 | 2012 : -4,5 | -5,2 | 2014 : -2,2 | -4,6 | 23 % | 2017 : -0,3 | -3,4 | 39 % |
| PS 2013-2017 (avr. 2013) | 2012 : -4,8 | 2013 : -3,7 | -4,9 | 2015 : -2,0 | -3,9 | 46 % | 2017 : -0,7 | -3,4 | 44 % |
| PS 2014-2017 (avr. 2014) | 2013 : -4,3 | 2014 : -3,8 | -4,6 | 2016 : -2,2 | -3,8 | 52 % | 2017 : -1,3 | -3,4 | 50 % |
| LPFP 2014-2019 (déc. 2014) | 2013 : -4,1 | 2014 : -4,4 | -4,6 | 2016 : -3,6 | -3,8 | 220 % | 2019 : -0,7 | -2,4 | 74 % |
| PS 2015-2018 (avr. 2015) | 2014 : -4,0 | 2015 : -3,8 | -3,9 | 2017 : -2,7 | -3,4 | 92 % | 2018 : -1,9 | -2,3 | 110 % |
| PS 2016-2019 (avr. 2016) | 2015 : -3,5 | 2016 : -3,3 | -3,8 | 2018 : -1,9 | -2,3 | 100 % | 2019 : -1,2 | -2,4 | 65 % |
| PS 2017-2020 (avr. 2017) | 2016 : -3,4 | 2017 : -2,8 | -3,4 | 2019 : -1,6 | -2,4 | 78 % | 2020 : -1,3 | -8,9 | -243 % |
| LPFP 2018-2022 (janv. 2018) | 2016 : -3,4 | 2017 : -2,9 | -3,4 | 2019 : -2,9 | -2,4 | 280 % | 2022 : -0,3 | -4,7 | -29 % |
| PS 2018-2022 (avr. 2018) | 2017 : -2,6 | 2018 : -2,3 | -2,3 | 2020 : -0,9 | -8,9 | -324 % | 2022 : 0,3 | -4,7 | -45 % |
| PS 2019-2022 (avr. 2019) | 2018 : -2,5 | 2019 : -3,1 | -2,4 | 2021 : -1,6 | -6,6 | -478 % | 2022 : -1,2 | -4,7 | -185 % |
| PS 2021-2027 (avr. 2021) | 2020 : -9,2 | 2021 : -9,0 | -6,6 | 2023 : -4,4 | -5,4 | 73 % | 2025 : -3,5 | -5,1 | 67 % |
| PS 2022-2027 (juil. 2022) | 2021 : -6,4 | 2022 : -5,0 | -4,7 | 2024 : -4,6 | -5,8 | 44 % | 2025 : -4,0 | -5,1 | 62 % |
| PS 2023-2027 (avr. 2023) | 2022 : -4,7 | 2023 : -4,9 | -5,4 | 2025 : -3,7 | -5,1 | -40 % | | | |
| LPFP 2023-2027 (déc. 2023) | 2022 : -4,8 | 2023 : -4,9 | -5,4 | 2025 : -3,7 | -5,1 | -36 % | | | |
| PS 2024-2027 (avr. 2024) | 2023 : -5,5 | 2024 : -5,1 | -5,8 | | | | | | |
| PSMT 2025-2029 (oct. 2024) | 2023 : -5,5 | 2024 : -6,1 | -5,8 | | | | | | |
| RAA (avr. 2025) | 2024 : -5,8 | 2025 : -5,4 | -5,1 | | | | | | |

Sources des cibles. Programmes de 2001 à avril 2011 : [Sénat, rapport d'information n° 456](https://www.senat.fr/rap/r10-456/r10-4561.pdf), avril 2011, tableau « La programmation du solde public : prévision et exécution », lu dans le document. Programmes de 2016 à 2019 : évaluations de la Commission, tableau 2, lues dans le document (liens dans le fichier de données). Les quatorze autres textes : cinq lus dans le document (LPFP 2012-2017, 2014-2019, 2018-2022 et 2023-2027, PSMT, RAA 2025), neuf par une source secondaire lue (rapports du Sénat n° 501, 532, 483, 601 et 555, avis du HCFP 2021-2, 2022-3, 2023-6 et 2024-2), recherche déléguée.

Synthèse par horizon, calculée ici.

| Horizon | Cibles | Écart moyen réalisé moins cible | Idem hors crises | Part réalisée, toutes années | Part réalisée hors crises | Cibles atteintes |
|---|---|---|---|---|---|---|
| 1 an | 29 | -0,4 | -0,35 | 68 % (médiane 64 %) | 68 % (64 %) | 11 |
| 2 ans | 29 | -1,4 | -0,7 | 14 % (61 %) | 66 % (64 %) | 6 |
| 3 ans | 27 | -2,2 | -1,5 | -4 % (30 %) | 36 % (46 %) | 1 |
| 4 ans | 25 | -3,3 | -2,4 | -10 % (33 %) | 25 % (41 %) | 0 |
| 5 ans | 8 | -3,5 | -3,2 | 16 % (31 %) | 28 % (33 %) | 0 |

La part réalisée est le rapport de la somme des ajustements observés à la somme des ajustements annoncés ; la médiane des parts par texte figure entre parenthèses. « Hors crises » écarte les cibles visant 2009, 2010, 2020 et 2021. Depuis 2012 et hors crises, la part monte à 55 % à trois ans et 40 % à cinq ans.

La France réalise donc environ deux tiers de l'ajustement annoncé pour l'année suivante, un tiers à la moitié de celui annoncé à trois ans, et à peu près 30 % de celui annoncé à cinq ans. Crises comprises, l'ajustement moyen à trois ans est nul. Une seule cible à trois ans sur 27 a été atteinte, aucune à quatre ou cinq ans.

Quatre limites. L'estimation de l'année de base propre à chaque programme manque pour 2001-2010 ; la base retenue est alors la réalisation en temps réel du tableau du Sénat. Les textes d'une même année se recouvrent ; en ne gardant que le dernier de chaque année, la part hors crises passe à 32 % à trois ans et reste à 28 % à cinq ans. Le rebond qui suit 2020 gonfle la part du programme d'avril 2021. Le millésime actuel des comptes s'écarte du temps réel de 0,7 point au plus.

### Ce que dit la littérature

| Référence | Échantillon | Résultat | France |
|---|---|---|---|
| [Beetsma, Giuliodori, Wierts (2009)](https://icmaif.soc.uoc.gr/Year/2009/papers/paper_1_194.pdf), version de conférence d'Economic Policy 24(60) | 14 pays, programmes 1998-2007 | ajustement annoncé +0,12 / +0,24 / +0,29 point à 1, 2, 3 ans ; écart d'exécution -0,15 / -0,35 / -0,51 ; un point d'ajustement annoncé en plus ajoute 0,3 point de manque | -0,31 / -0,46 / -0,61 ; dépenses +0,63 / +0,64 / +0,66 |
| [Frankel et Schreger (2012)](https://web.archive.org/web/2023id_/https://www.nber.org/system/files/working_papers/w18283/w18283.pdf), NBER WP 18283 | 24 pays jusqu'en 2011 | biais de prévision du solde 0,28 / 0,93 / 1,90 point ; au-dessus de 3 % en zone euro, +1,6 point à 1 an et +2,1 à 2 ans | 0,4 / 1,5 / 2,6 (1996-2011) |
| Frankel (2011), NBER WP 17239 | 33 pays | 0,2 / 0,8 / 1,5 | 0,6 / 1,5 / 2,2 (1996-2009) |
| [Comité budgétaire européen (2019)](https://commission.europa.eu/system/files/2019-09/2019-09-10-assessment-of-eu-fiscal-rules_en.pdf), tableau 3.5 | procédures françaises | ajustement structurel exigé puis observé | 2013-2014 : 1,2 sur 2,1 ; 2015-2017 : 0,9 sur 2,2 |
| [Metz (2025)](https://opee.unistra.fr/IMG/pdf/bulletinopee_50_final_article_4.pdf), Bulletin OPEE n° 50 | programmes français 1998-2023 | erreur moyenne sur la cible de déficit | -1,4 point hors crises |
| [Mauro, Romeu, Binder, Zaman (2013)](https://www.imf.org/external/pubs/ft/wp/2013/wp1305.pdf), IMF WP 13/5 | 55 pays | réaction du solde primaire à la dette d'environ 0,03 | -0,042 sur 1950-2011 |
| Berti et al. (2016), Commission DP 028 | 13 pays, 1950-2013 | 0,04 en panel | -0,018 |
| [Checherita-Westphal et Žďárek (2017)](https://www.ecb.europa.eu/pub/pdf/scpwps/ecb.wp2036.en.pdf), BCE WP 2036 | zone euro, 1970-2013 | 0,03 à 0,05 | non significatif |
| FMI, rapport 19/246 (2019) | France 1981-2017 | | -0,004, non significatif |
| Darvas et al. (2025), Bruegel WP 28/2025 | UE | 0,036 puis 0,025 après 2008 | 0,045 puis -0,047, non significatifs |

Tout est lu dans le document par la recherche déléguée, sauf von Hagen (2010) et Bohn (1998), connus par des sources secondaires (coefficient de Bohn : 0,054 selon le document de la BCE). Les liens manquants sont dans le fichier de données.

Deux lectures pour le moteur. Aucune étude ne trouve en France une réaction du solde primaire à la dette depuis 1950 : faire réagir le budget au déficit de l'année précédente, comme le fait le moteur, colle mieux aux données qu'une réaction à la dette. Avec une pente de 0,28 et un seuil de 3,7 %, un déficit de 5,4 % appelle 0,48 point d'effort la première année, environ 1,1 point en trois ans et 1,4 point en cinq ans (calcul, hors dérive des intérêts). Rapporté à la trajectoire du PSMT, cela fait 41 % à trois ans et 37 % à cinq ans, dans la fourchette mesurée ci-dessus.

## 2. Contrainte européenne commune aux cinq candidats

La France est en procédure de déficit excessif depuis la décision du 26 juillet 2024. La [recommandation du Conseil du 21 janvier 2025](https://economy-finance.ec.europa.eu/document/download/d70549fa-ab20-439a-a5d5-4391bd3f963e_en?filename=ecofin_5033_fr.pdf) (lu dans le document) fixe la sortie à 2029 au plus tard et plafonne la croissance de la dépense primaire nette à 0,8 % en 2025, 1,2 % en 2026, 2027 et 2028, puis 1,1 % en 2029. L'ajustement est réparti sur sept ans. Si la trajectoire est tenue, la Commission projette un déficit de 2,4 % en 2031 et une dette de 122,6 % fin 2029.

Fin 2026, la procédure est suspendue (« held in abeyance »). Selon l'[avis de la Commission du 24 novembre 2026](https://economy-finance.ec.europa.eu/document/download/d9859437-3474-40c0-a9a9-3c4924ee7601_en?filename=C_2026_9506_1_EN_France_v2.pdf) (lu dans le document), la dépense nette progresse de 0,9 % en 2025 pour un plafond de 0,8 %, de 1,1 % en 2026 et en 2027 pour un plafond de 1,2 %, et le compte de contrôle affiche -0,3 % du PIB en cumulé en 2027, dans les limites. Aucune étape 126(8) ou 126(9) n'a été franchie ([page de la Commission](https://economy-finance.ec.europa.eu/economic-governance-framework/stability-and-growth-pact/corrective-arm-excessive-deficit-procedure/excessive-deficit-procedures-overview/france_en), revue le 20 août 2026). La prochaine évaluation tombe au printemps 2027, après l'élection.

Ce que les règles de 2024 imposent pour 2027-2032, d'après les textes lus sur EUR-Lex par la recherche déléguée :

- tant que le déficit dépasse 3 %, un ajustement structurel annuel d'au moins 0,5 % du PIB à titre de référence (règlement 1467/97 modifié, article 3, paragraphe 4), apprécié en primaire en 2025-2027 ;
- un écart toléré de 0,3 point de PIB par an et de 0,6 point en cumulé sur la trajectoire de dépense nette (article 2, paragraphe 2) ;
- une prolongation d'un an de l'échéance, « en règle générale », si l'État a suivi sa trajectoire de dépense nette sans repasser sous 3 % (article 3, paragraphe 6, et code de conduite de décembre 2025), ce qui porte l'échéance utile à 2030 ;
- pour un gouvernement nouvellement nommé, la faculté de présenter un plan révisé sur quatre ou cinq ans, qui « ne repousse pas l'effort d'ajustement budgétaire en fin de période et, en principe, ne conduit pas à un moindre effort » (règlement 2024/1263, article 15) ;
- après la sortie de procédure, une baisse moyenne de la dette d'un point de PIB par an tant qu'elle dépasse 90 % (article 7) et une marge de 1,5 % du PIB sous les 3 % en termes structurels, à atteindre par 0,4 point d'amélioration annuelle du solde primaire structurel, ou 0,25 point en cas de prolongation (article 8).

Effort demandé et effort fait, en points de PIB.

| Période | Demandé | Fait | Source, statut |
|---|---|---|---|
| 2013-2014 | 2,1 de solde structurel en cumulé | 1,2 (57 %) | Comité budgétaire européen, août 2019, tableau 3.5, lu dans le document (recherche déléguée) ; part calculée |
| 2015-2017 | 2,2 en cumulé | 0,9 (41 %) | idem |
| 2023-2024 | | ajustement structurel de -0,8 puis -0,4 | [RAA 2026](https://medias.amf.asso.fr/upload/files/RAA%202026.pdf), mai 2026, tableau 7, lu dans le document |
| 2025 | dépense nette à +0,8 % au plus | +0,8 % selon le Gouvernement, +0,9 % selon la Commission ; ajustement structurel +0,8, primaire +1,0 | RAA 2026 et avis de la Commission, lus dans le document |
| 2025-2026 | 1,0 par an de solde primaire structurel dans le plan | 0,7 par an | [FMI, rapport 26/187](https://www.imf.org/-/media/files/publications/cr/2026/english/1fraea2026001.pdf), juillet 2026, lu dans le document |
| 2026 | | ajustement structurel +0,2, primaire +0,6 (prévu) | RAA 2026 |

Sous procédure, la France a donc fourni 0,3 à 0,6 point d'ajustement structurel par an en 2013-2017, soit 41 à 57 % de la demande, et 0,7 à 1,0 point en 2025.

Aucune amende pour déficit excessif n'a jamais été payée par un État. Le 25 novembre 2003, le Conseil a suspendu les procédures allemande et française, conclusions annulées par la Cour de justice le 13 juillet 2004 (C-27/04) sans sanction. La suspension de 495 millions d'euros de Fonds de cohésion visant la Hongrie (13 mars 2012) a été levée le 22 juin 2012 avant d'entrer en vigueur. L'amende de 0,2 % du PIB visant l'Espagne et le Portugal a été annulée le 9 août 2016. La seule sanction payée est l'amende statistique espagnole de 18,93 millions d'euros en 2015. L'amende encourue est de 0,05 % du PIB par semestre au plus (règlement 1467/97, article 12). La recherche déléguée signale deux faits de décembre 2026 que je n'ai pas rouverts : un règlement (UE) 2026/2668 qui ramène l'amende du règlement 1173/2011 à 0,02 % du PIB par semestre, et une décision 126(8) visant la Bulgarie le 11 décembre 2026.

## 3. Scénarios à politique inchangée

Déficit public, en % du PIB.

| Source (date) | Nature | 2027 | 2028 | 2029 | 2030 | 2031 | 2032 |
|---|---|---|---|---|---|---|---|
| Référence du modèle (table du projet) | législation constante | 5,4 | 5,7 | 5,8 | 5,8 | 5,9 | 6,0 |
| Commission, DSM 2025 (2026) | politique inchangée | 5,2 | 5,5 | 5,4 | 5,6 | 5,9 | structurel 6,2 |
| Commission, automne 2026 | politique inchangée, budget 2027 inclus | 5,4 | 5,7 | | | | |
| Mission sur la transparence (juil. 2026) | tendanciel avant budget 2027 | 5,9 | 6,2 | 6,6 | 6,8 | | |
| Cour des comptes (juin 2026), « dérive » | dépense à +1 % par an en volume | 5,2 | | 5,4 | | 5,9 | |
| Cour des comptes, scénario cumulé | dérive, choc de croissance, +100 points de base | 6,1 | | 6,2 | | 7,0 | |
| FMI, avril 2025 | central sans mesures non votées | 6,1 | 6,1 | 6,0 | 6,1 | | |
| Trajectoires France (2026) | solde primaire structurel constant | 5,8 | 6,1 | 6,5 | 6,9 | 7,2 | 7,6 |
| France Budget (2026) | budget 2026 reconduit | 6,0 | | | | | 7,1 |
| FMI, article IV (juil. 2026) | central, 0,5 point d'effort par an | 4,9 | 4,5 | 4,1 | 3,8 | 3,5 | |
| Gouvernement, plan budgétaire 2027 (oct. 2026) | engagement | 5,0 | 3,9 | 2,8 | 2,4 | | |
| RAA 2026 et PSMT, repris par la Cour | engagement | 4,1 | | 2,8 | | 1,7 | |

Dette publique, en % du PIB.

| Source | 2027 | 2028 | 2029 | 2030 | 2031 | 2032 |
|---|---|---|---|---|---|---|
| Référence du modèle | 122,0 | 124,0 | 126,0 | 128,3 | 130,7 | 133,0 |
| Commission, DSM 2025 | 120,0 | 122,2 | 124,2 | 126,5 | 129,1 | 131,7 |
| Commission, automne 2026 | 122,1 | 123,2 | | | | |
| Mission sur la transparence | 121,4 | 124,2 | 127,3 | 130,5 | | |
| Cour des comptes, « dérive » | 120,6 | | 124,3 | | 129,4 | |
| Cour des comptes, scénario cumulé | 123,2 | | 127,6 | | 134,6 | |
| FMI, avril 2025 | 121,6 | 123,9 | 126,1 | 128,4 | | |
| Trajectoires France | 122,2 | | | | | 139,8 |
| France Budget | 122,2 | | | | | 139,8 |
| FMI, article IV, central | 120,3 | 121,1 | 121,6 | 121,8 | 121,8 | |
| FMI, octobre 2026 | 120,4 | 121,7 | 122,6 | 123,2 | 123,6 | |
| Gouvernement, plan budgétaire 2027 | 121,7 | 122,4 | 121,9 | 120,9 | | |
| RAA 2026 et PSMT | 119,5 | | 118,8 | | 116,6 | |

Sources et statut. [Commission, Debt Sustainability Monitor 2025](https://economy-finance.ec.europa.eu/document/download/39b3b61d-42c1-46d7-8088-0aad82e8731e_en?filename=ip332_en.pdf) (Institutional Paper 332, fondé sur les prévisions d'automne 2025), lu dans le document ; le déficit y est calculé ici comme le solde primaire moins les intérêts. [Cour des comptes, juin 2026](https://www.vie-publique.fr/files/rapport/pdf/303867.pdf), tableaux n° 20 et 21, lu dans le document. FMI, rapport 26/187, lu dans le document. FMI d'avril 2025 : série lue par l'API DBnomics. Avis de la Commission du 24 novembre 2026 pour le plan du Gouvernement et les prévisions d'automne 2026, lu dans le document. Trajectoires France et France Budget : lus par la recherche déléguée. Mission de juillet 2026 et FMI d'octobre 2026 : déjà dans `research/contexte/etat-france-2026.json`, non rouverts.

La Commission prolonge le scénario jusqu'à 144,0 % en 2036 (modèle : 143,2 %), avec une croissance de 0,7 % par an, un taux apparent de 3,3 % en 2032 et 3,9 % en 2036, et une charge d'intérêts de 4,1 % du PIB en 2032 puis 5,3 % en 2036. La table du projet donne 3,76 % en 2032 et 4,16 % en 2037 : la charge d'intérêts de la référence est à vérifier sur les sorties du moteur.

La référence du modèle (133 % en 2032, 5,9 à 6,0 % de déficit) se confond avec les trois projections officielles à politique inchangée. Elle est 0,9 point de déficit sous la mission de juillet 2026 en 2030, qui précède le budget 2027, et 1,2 à 1,6 point sous les simulateurs tiers en 2032. L'OFCE, le CAE, l'Institut Montaigne et Rexecode ne publient pas de projection propre au-delà de 2028 ; le CAE reprend celle de la mission. Le HCFP ne produit pas de trajectoire, il rend des avis sur celles du Gouvernement. Le FMI ne publie sa courbe « politiques inchangées » qu'en graphique.

Sur la pertinence d'une « politique inchangée » alors que le président sortant ne se représente pas : dans toutes ces sources, le terme désigne une convention technique (législation votée, solde primaire structurel constant), et aucune ne décrit la poursuite d'une politique. Le moteur l'appelle déjà « tendanciel à législation constante ». Deux autres repères existent et valent d'être affichés à côté : le scénario central du FMI, qui suppose 0,5 point d'effort par an et correspond à la réaction commune du moteur (4,1 % de déficit en 2029, 121,8 % de dette en 2031), et la trajectoire d'engagement (2,8 % en 2029, 116,6 % en 2031).

## 4. Largeur des éventails

| Source | Mesure | Valeur | Statut |
|---|---|---|---|
| Commission, DSM 2025 | écart entre les 10e et 90e centiles de la dette à cinq ans (2030) | 18,1 points (20,4 avec la méthode de 2024) | lu dans le document |
| FMI, rapport 26/187, annexe VI, figure 6 | largeur de l'éventail (5e au 95e centile) à cinq ans (2031) | 32,1 points | lu dans le document, page rendue en image |
| [Banque de France, document de travail n° 1019](https://www.banque-france.fr/en/publications-and-statistics/publications/quantifying-uncertainty-frances-debt-trajectory-var-based-analysis) (14 nov. 2025) | éventail VAR à 2028 | « entre la Commission et la BCE », chiffre non relevé | source secondaire lue (page de présentation) |
| RAA 2026 | écart-type de l'erreur sur le déficit de l'année en cours | 0,39 point ; intervalle à 90 % pour 2026 : 4,4 à 5,7 % | lu dans le document |
| HCFP, note n° 2025-1 | variation du ratio de dette prévue puis observée | -3,1 contre +10,3 (LPFP 2012-2017), +0,2 contre +4,0 (2014-2019), -4,9 contre +13,8 (2018-2022) | lu dans le document (recherche déléguée) |

Erreurs historiques du FMI sur la France, calculées ici à partir des éditions d'avril et d'octobre des Perspectives de l'économie mondiale, d'avril 2010 à avril 2025 (séries lues par l'API DBnomics). L'erreur compare la variation observée à la variation prévue depuis la dernière année connue.

| Années après la base | Dette : erreur moyenne | Dette : erreur quadratique moyenne | Idem hors fenêtres contenant 2020-2021 | Déficit : erreur quadratique moyenne |
|---|---|---|---|---|
| 1 | -0,9 | 1,8 | 1,8 | 0,7 |
| 2 | +0,2 | 5,1 | 2,7 | 2,0 |
| 3 | +2,0 | 7,2 | 3,5 | 2,3 |
| 4 | +4,2 | 9,0 | 4,2 | 2,7 |
| 5 | +7,4 | 11,1 | 5,5 | 3,2 |

À cinq ans, la dette a dépassé la prévision de 7,4 points en moyenne. L'erreur quadratique de 11,1 points équivaut à un intervalle à 90 % large de 36 points (18 points sans les fenêtres touchées par la crise sanitaire). Aucune série de prévisions à dix ans confrontée aux réalisations n'a été trouvée.

Le modèle donne, d'après la demande d'audit, 120 à 162 % en 2032 pour neuf mondes sur dix, soit 42 points à six ans, et 121 à 202 % en 2037, soit 81 points à onze ans. Portés à six ans, les repères valent 25 à 28 points pour la Commission, 35 à 39 pour le FMI et 40 à 44 pour les erreurs historiques. L'éventail de 2032 est donc défendable, du côté large. À onze ans, les mêmes extrapolations donnent 48 à 71 points pour le FMI et 54 à 80 pour les erreurs historiques : l'éventail de 2037 est au sommet de la fourchette. L'écart vient de l'asymétrie. Le FMI place ses bornes à environ 13 points sous le central et 18 au-dessus en 2031 ; le modèle à 13 sous la médiane et 29 au-dessus en 2032, puis 27 et 54 en 2037. Le haut de l'éventail de la référence décrit un pays qui ne réagit jamais, y compris sous tension de marché. Ces intervalles datent d'avant la refonte de la réaction budgétaire et sont à recalculer.

## 5. Évaluations d'ensemble des cinq programmes par des tiers

Au 30 décembre 2026, un seul institut établi a publié une évaluation d'ensemble, et pour un seul candidat : l'[Institut de l'Entreprise](https://www.institut-entreprise.fr/wp-content/uploads/2026/10/Analyse-primaire-contre-budget-RN-Note-de-contexte-IDEP.pdf) sur le contre-budget du RN (6 octobre 2026). Il retient 7,5 Md€ d'amélioration nette (fourchette -25 à +50) pour 141,7 Md€ affichés, un déficit de 5,9 % en 2027 et 6,5 % en 2031, une dette proche de 130 % en 2031. L'Institut Montaigne annonce son chiffrage pour le premier trimestre 2027. Rien n'a été trouvé à l'OFCE, chez Rexecode, à l'IPP ni à la Fondapol. Le CAE (Focus n° 147, 8 octobre 2026) publie une base de chiffrage de plus de 150 mesures, sans bilan par candidat. L'iFRAP tient un comparateur sans solde d'ensemble.

Les autres chiffres viennent de simulateurs en ligne tenus par des particuliers ou sans éditeur déclaré. Déficit et dette en 2032, en % du PIB, avec la référence de chaque site entre parenthèses dans l'en-tête.

| Candidat | Trajectoires France (7,56 / 139,75) | France Budget (7,1 / 139,78) | monpresident2027.fr (8,1 / non publiée) | etatdesfinances.fr (7,2 / 137,5) |
|---|---|---|---|---|
| Le Pen | 6,2 / 135,4 | 7,8 / 140,9 | 9,3 / 147 | 7,6 / 139,0 |
| Mélenchon | 8,3 / 141,9 | 8,9 / 141,1 | 20,3 / 186 | 12,6 / 159,6 |
| Lisnard | 10,3 / 145,9 | 7,0 / 140,0 | 10,3 / 147 | 7,5 / 138,3 |
| Glucksmann | 8,6 / 140,5 | 8,0 / 140,2 | 10,0 / 149 | 8,1 / 141,2 |
| Philippe | 7,6 / 141,4 | 6,8 / 139,4 | 8,8 / 145 | 8,1 / 141,9 |

Solde net des mesures en 2032, en Md€ par an (positif : le solde s'améliore).

| Candidat | Institut de l'Entreprise (2031) | Trajectoires France (fourchette) | monpresident2027.fr | etatdesfinances.fr | chiffrage2027.fr | mon-budget-2027.fr |
|---|---|---|---|---|---|---|
| Le Pen | +7,5 | +38,8 (-35,1 à +126,8) | -33 | -11,6 | -114,9 | -44 |
| Mélenchon | rien trouvé | -58,2 (-152,9 à +36,6) | -273 | -171,2 | -279,6 | -353 |
| Lisnard | rien trouvé | -114,9 (-196,8 à -33,0) | -102 | -9,0 | -250,2 | -131 |
| Glucksmann | rien trouvé | -73,8 (-108,0 à -39,6) | -80 | -25,4 | -98,9 | -86 |
| Philippe | rien trouvé | +4,0 (-40,0 à +48,0) | -60 | -26,7 | -41,7 | +11 |

Tout est lu dans le document par la recherche déléguée ; les URL et dates par cellule sont dans le fichier de données. France Budget donne aussi le chômage en 2032 (Le Pen 7,4 %, Mélenchon 7,2 %, Lisnard 8,1 %, Glucksmann 7,4 %, Philippe 7,9 %, référence 8,0 %) et Trajectoires France la croissance moyenne 2027-2032 (1,03 / 1,33 / 1,29 / 1,38 / 1,11 % dans le même ordre, référence 1,03 %). Personne ne publie un nombre d'emplois. Déchiffrer 2027 ne publie aucune somme (12 à 34 % des mesures couvertes, pour un seuil de publication à 60 %).

Méthodes et références.

| Organisme | Méthode | Référence |
|---|---|---|
| Institut de l'Entreprise | somme comptable de 125 mesures classées de A à D (retenues à 100 %, 50 %, 0 %, 0 %), sans bouclage macroéconomique, intérêts à 4 % | la trajectoire du dossier du RN (7,2 % et 133 % en 2031) |
| Trajectoires France | modèle comptable, multiplicateurs du modèle FR-BDF, intérêts, économies non détaillées retenues à 20 % (0 à 40 %) | législation au 7 octobre 2026 puis solde primaire structurel constant : 5,77 % en 2027, 7,56 % en 2032 |
| France Budget | modèle macroéconomique maison (Okun, Phillips, multiplicateurs, boucle dette et taux), enveloppes non détaillées non comptées | budget 2026 reconduit : 6,04 % et 122,2 % en 2027, 7,1 % et 139,8 % en 2032 |
| monpresident2027.fr | modèle simple, 25 % des enveloppes non détaillées, multiplicateurs par canal | 8,1 % de déficit en 2032 |
| etatdesfinances.fr | synthèse d'évaluations publiées, économies sans détail à 0 % | 5,8 % en 2027, 7,2 % et 137,5 % en 2032 |
| Déchiffrer 2027, chiffrage2027.fr, mon-budget-2027.fr | sommes statiques, sans retour macroéconomique ni trajectoire de dette | aucune |

Le classement des candidats change d'un site à l'autre : Lisnard a le déficit le plus élevé chez Trajectoires France et l'un des plus bas chez France Budget ; Le Pen améliore le solde de 38,8 Md€ chez l'un et le dégrade de 114,9 Md€ chez un autre. La part des économies non détaillées qu'un site accepte de compter (0 %, 20 %, 25 %) explique l'essentiel de ces écarts. Aucune de ces sources ne peut servir d'étalon ; elles montrent que le résultat dépend d'une convention que le modèle doit afficher.

## 6. Effet d'une règle budgétaire inscrite dans la Constitution

| Étude | Résultat | Statut |
|---|---|---|
| [Heinemann, Moessinger, Yeter](https://ftp.zew.de/pub/zew-docs/dp/dp16027.pdf), ZEW DP 16-027 (European Journal of Political Economy, 2018) : méta-analyse de 30 études, 9 pour la taille de l'effet | une règle de déficit réduit le déficit primaire de 1,2 à 1,5 % du PIB, environ 0,5 point de moins sur le déficit total ; effet affaibli quand l'identification est soignée, biais de publication | lu dans le document |
| [Asatryan, Castellón, Stratmann](https://ftp.zew.de/pub/zew-docs/dp/dp16034.pdf), ZEW DP 16-034, version d'octobre 2017 (Journal of Public Economics, 2018) : constitutions depuis le XIXe siècle | une règle d'équilibre constitutionnelle abaisse la dette d'environ 11 points de PIB et les dépenses d'environ 3 points en cinq ans, sans retour en arrière | lu dans le document |
| Pfeil et Feld (2016), frein à l'endettement suisse | solde amélioré de 3,6 points en moyenne sur cinq ans | source secondaire lue (cité par Asatryan et al.) |
| Beetsma, Giuliodori, Wierts (2009) | du bas au haut de l'indice de règles budgétaires, 1,12 point de manque à l'exécution en moins | lu dans le document (recherche déléguée) |
| Caselli et Reynaud (2019), IMF WP 19/49 | pas d'effet significatif en moyenne une fois la règle instrumentée, d'après mon souvenir | non vérifié, document non ouvert |

La fourchette va de zéro (études instrumentées) à 1,5 point de PIB de solde primaire (méta-analyse), avec le cas suisse à 3,6 points. Le moteur abaisse le seuil de déficit toléré de 0,4 point (0 à 1,0) quand une règle est inscrite dans la Constitution. La valeur centrale est prudente et la borne basse fondée ; la borne haute peut monter à 1,5.

## 7. Composition des consolidations françaises

La [Cour des comptes (juin 2017)](https://www.vie-publique.fr/files/rapport/pdf/174000536.pdf), lue dans le document, écrit que sur 2012-2016 « l'effort structurel réalisé par la France a porté quasi exclusivement sur les recettes » : hausses de prélèvements jusqu'en 2013, puis effort en dépenses à partir de 2014. Son tableau n° 6 donne les mesures nouvelles en prélèvements obligatoires.

| | 2011 | 2012 | 2013 | 2014 | 2015 | 2016 |
|---|---|---|---|---|---|---|
| Mesures nouvelles, Md€ | 20,4 | 22,8 | 29,5 | 2,4 | -2,2 | -4,0 |
| En points de PIB (calcul) | 1,0 | 1,1 | 1,4 | 0,1 | -0,1 | -0,2 |

Les deux années récentes vont dans le même sens. En 2025, l'effort structurel est de 0,7 point, dont 0,8 point de mesures en prélèvements (RAA 2026, tableau 7) : l'effort en dépense est nul ou négatif. Pour 2026, le FMI recense 13,0 Md€ de mesures en recettes, dont 8,0 sur les sociétés, 2,0 sur le revenu et les produits et 1,5 de cotisations, contre 8,2 Md€ en dépenses (rapport 26/187, page 13), soit 61 % de recettes.

Pour le partage entre ménages et entreprises, la commission des finances du [Sénat (rapport n° 759, juillet 2016)](https://www.senat.fr/rap/l15-759-1/l15-759-13.html), lue dans le document, constate qu'« un transfert de la charge fiscale avait été opéré vers les ménages au cours de la période 2011-2015 » et que les ménages ont supporté « l'essentiel des efforts de redressement ». Les montants viennent d'un extrait de moteur de recherche, le billet de l'OFCE n'ayant pas pu être ouvert : +52,5 Md€ pour les ménages et +0,5 Md€ pour les entreprises sur 2010-2017, +2,4 points de PIB contre +1,3 point sur 2010-2013. En 2026, les sociétés portent 62 % des mesures en recettes (calcul sur le tableau du FMI). Le partage de l'effort en dépense entre fonctionnement et transferts pour 2014-2017 est introuvable à ce stade.

Le moteur répartit la réaction budgétaire en 30 % de dépenses de fonctionnement, 30 % de transferts, 25 % d'impôts des ménages et 15 % d'impôts des entreprises. Les ajustements français de 2011-2013, 2025 et 2026 passent au contraire par les recettes pour 60 à 100 %.

## 8. Recommandations pour `engine/params.js`

| Paramètre | Valeur actuelle | Proposition | Motif |
|---|---|---|---|
| `fisc.adjMix` | g_cons 0,3 ; tr_mid 0,3 ; tax_hh 0,25 ; tax_biz 0,15 | g_cons 0,15 ; tr_mid 0,2 ; tax_hh 0,4 ; tax_biz 0,25, la répartition actuelle passant en test de sensibilité | recettes majoritaires dans les ajustements observés ; la répartition actuelle correspond aux intentions du PSMT, pas aux réalisations |
| `elast.frf_phi`, `elast.frf_anchor` | 0,14 / 0,28 / 0,42 et 2,9 / 3,7 / 4,4 | inchangé | 41 % de l'ajustement du PSMT à trois ans et 37 % à cinq ans, pour 36 à 46 % et 28 à 40 % mesurés ; effort initial de 0,48 point, égal au repère européen et à l'hypothèse du FMI |
| `fisc.reactCap` | 1,2 | inchangé | maximum observé hors plan de rigueur : 1,4 point de mesures en prélèvements en 2013, 1,0 point d'ajustement primaire structurel en 2025 |
| `elast.rule_anchor` | 0 / 0,4 / 1,0 | 0 / 0,4 / 1,5 | méta-analyse à 1,2 à 1,5 point ; zéro dans les études instrumentées |
| `ref.pb` | -2,4 ; -2,4 ; -2,27 ; -2,24 ; -2,23 ; -2,23 ; -2,22 ; -2,21 ; -2,2 ; -2,25 ; -2,31 | inchangé, avec un test à -3,0 en 2027-2028 puis -3,1 | conforme à la Commission après le budget 2027 (-2,3, puis -2,1 en structurel) ; la mission de juillet 2026 donne -3,0 à -3,1 avant ce budget |
| Référence technique (programme « ref ») | aucune réaction budgétaire | la garder comme étalon et afficher deux autres repères : la référence avec la réaction commune, et la trajectoire d'engagement | les candidats reçoivent la réaction commune, la référence non : l'écart à la référence crédite chacun d'environ 0,5 point d'effort par an qu'il n'a pas annoncé |
| `fisc.sfa` | 0,3 | inchangé, à documenter | la Commission retient zéro dès 2027 ; moyenne française non vérifiée |
| Éventail de dette (`macro.gSd`, `macro.ppSd`, bloc `mkt`) | 42 points en 2032, 81 en 2037 (valeurs de la demande) | viser 35 à 44 points en 2032 et 54 à 80 en 2037 ; vérifier que le 95e centile de 2037 ne dépasse pas la médiane de plus de 40 points | éventail du FMI de 32,1 points à cinq ans, erreurs historiques de 36 points |

## 9. Ce qui n'a pas été vérifié à la source

- Caselli et Reynaud (2019) : document non ouvert, le site du FMI a répondu 404.
- OFCE, partage des hausses de prélèvements entre ménages et entreprises : extrait de moteur de recherche ; l'adresse du billet redirige vers ife.eco, qui répond 404.
- von Hagen (2010) et Bohn (1998) : sources secondaires.
- FMI : valeurs de la courbe « politiques inchangées » et bornes exactes de l'éventail, publiées en graphique.
- Banque de France, document de travail n° 1019 : largeur de l'éventail non relevée.
- Erreurs de prévision à dix ans sur la dette française : introuvable.
- Règlement (UE) 2026/2668 et décision visant la Bulgarie : lus par la recherche déléguée, non rouverts.
- Estimation de l'année de base dans les programmes de 2001 à janvier 2010 ; neuf trajectoires de 2012-2025 lues dans des rapports du Sénat ou des avis du HCFP.
- Presse économique : domaines refusés à l'outil de recherche.
- Ajustement stock-flux moyen de la France.
- Intervalles du modèle : repris de la demande, non recalculés après la refonte du moteur.

Aucun texte adressé à un agent n'a été rencontré dans les pages et documents lus. Anomalies relevées par la recherche déléguée : quatre adresses de assemblee-nationale.fr ont renvoyé une page « Defaced by 0xRuby » avec des liens vers un forum et une adresse .onion, non suivis ; la page RN de Trajectoires France contient des notes internes de collecte par IA ; mon-budget-2027.fr se dit entièrement produit par IA ; deux projets du Conseil portent la mention LIMITE bien que servis publiquement.
