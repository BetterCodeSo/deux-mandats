# Vérification à la source des élasticités et des paramètres du modèle

Sur les 53 valeurs d'`elasticites.json` signalées comme non ouvertes, 40 ont été reprises le 30 décembre 2026 : 26 sont confirmées, 8 sont à corriger et 6 restent introuvables. Quatre corrections pèsent sur le modèle. L'article de Boissel et Matray sur les dividendes a été rétracté. La borne haute de la contribution budgétaire de l'immigration vaut +0,05 % du PIB dans le document, le fichier écrit +0,5 %. L'emploi manufacturier américain recule de 1,4 % dans l'étude de la Réserve fédérale, le fichier écrit 1,8 %. Les émissions de 2025 baissent de 0,8 % selon le Citepa, le fichier écrit 1,5 %.

Dans `params.js`, la plupart des centrales tiennent face aux méta-analyses. Six fourchettes sont trop étroites ou décentrées : emplois publics, multiplicateurs d'impôt des ménages, SMIC, restriction de l'immigration, âge de la retraite, police. Le modèle ne penche pas d'un seul côté, avec un léger décalage vers l'offre à moyen terme dans le bloc budgétaire.

Le détail, une entrée par valeur et par canal, se trouve dans `research/audit/elasticites-verification.json`.

## Méthode et limites

Chaque chiffre porte l'une des trois mentions demandées. « Lu dans le document » couvre le document ouvert, ou son résumé lu sur la page de l'éditeur quand la colonne de localisation le précise. « Source secondaire lue » couvre les articles de presse, les fiches et les résumés reproduits par IDEAS/RePEc. « Extrait de moteur de recherche, document non ouvert » signale un chiffre vu dans un résultat de recherche seulement.

Les sites nber.org, imf.org, oecd.org, cepr.org, obr.uk, cairn.info et celui de la DG Trésor ont refusé l'accès automatisé (erreur 403). Aucun contournement n'a été tenté. Les résumés ont été lus sur IDEAS/RePEc ou sur les pages de l'American Economic Association, ce qui laisse plusieurs grandeurs hors de portée lorsque le résumé n'en donne pas.

Aucune page ouverte ne contenait de texte adressé à un agent, et aucune requête n'a mentionné le projet. Les conversions entre une élasticité publiée et l'unité d'un paramètre sont des calculs faits ici : elles sont signalées et restent des ordres de grandeur.

## Valeurs relues

Les lignes suivent l'ordre de la vérification. La colonne du fichier donne la centrale, puis la fourchette entre parenthèses.

| Entrée | Fichier | Valeur lue | Source, date, page | Accès | Verdict |
|---|---|---|---|---|---|
| `c02_retour_62` | 10,4 Md€ par an | 10,4 Md€ en 2035 ; les 5,8 et 13 Md€ de la note sont absents de la page | [Public Sénat](https://www.publicsenat.fr/actualites/emploi/retraites-si-vous-abrogez-la-reforme-de-2023-cest-10-milliards-deuros-de-plus-quil-faut-trouver-souligne-pierre-moscovici), 5 mars 2025, corps de l'article | source secondaire lue | confirmée |
| `c03_cice_emplois` | 100 000 (100 000 à 240 000) emplois | 100 000 (micro), 160 000 (macro), près de 240 000 avec le Pacte de responsabilité | [France Stratégie](https://www.strategie-plan.gouv.fr/files/files/Presse/CP%202020/2020-09-01_Evaluation%20du%20CICE%20%3B%20France%20Strat%C3%A9gie%20publie%20une%20synth%C3%A8se%20des%20travaux%20d%27approfondissement.pdf), communiqué du 1er septembre 2020, p. 1-2 ; Banque de France, Bulletin 231/6 | lu dans le document | confirmée |
| `c03_espagne` | -0,6 (bas -1,0) % | -0,6 % parmi les 7 % de salariés touchés ; gains +5,8 % | [OCDE WP 298 sur IDEAS](https://ideas.repec.org/p/oec/elsaab/298-en.html), 2023, résumé | source secondaire lue | confirmée |
| `c03_allemagne` | -0,2 élasticité | -0,196 (écart type 0,089), en volume d'heures | [IZA DP 17575](https://docs.iza.org/dp17575.pdf), décembre 2024, p. 3 et p. 18-19 | lu dans le document | confirmée |
| `c04_cdhr` | 0,4 Md€ | 0,4 Md€ contre 1,9 Md€ prévus ; 650 M€ attendus en 2026 | [Légifiscal](https://www.legifiscal.fr/actualites-fiscales/4455-contribution-differentielle-hauts-revenus-04-md-recettes-lieu-19-prevu.html), 24 mars 2026 | source secondaire lue | confirmée |
| `c04_dividendes_invest` | 0,2 (0 à 0,2) élasticité | article rétracté en juillet 2023 ; pas d'effet positif net selon le commentaire publié | [AER, avis de rétractation](https://www.aeaweb.org/doi/10.1257/aer.113.7.2053), AER 113(7), p. 2053-2054 et p. 2048-2052 | lu dans le document | à corriger |
| `c05_carburant` | 89 (85 à 100) % | 15 centimes sur 17 (gazole), 31 sur 35 (essence) | [Université Leuphana](https://www.leuphana.de/en/institutes/ivwl/news/ansicht/2024/08/27/mats-kahl-published-in-energy-economics.html), 27 août 2024 | source secondaire lue | confirmée |
| `c05_tva_baisse` | 13 (10 à 70) % | réaction deux fois plus faible aux baisses qu'aux hausses, sans pourcentage | [JPE 2020 sur IDEAS](https://ideas.repec.org/a/ucp/jpolec/doi10.1086-710558.html), résumé | source secondaire lue | introuvable |
| `c05_tva_hausse` | 55 (38 à 80) % | même résumé, sans pourcentage | [JPE 2020 sur IDEAS](https://ideas.repec.org/a/ucp/jpolec/doi10.1086-710558.html), résumé | source secondaire lue | introuvable |
| `c05_tva_alim_es` | 70 (70 à 100) % | répercussion presque complète (Banco de España), 80 à 100 % (blog) | [Banco de España, DT 2417](https://www.bde.es/wbe/es/publicaciones/analisis-economico-investigacion/documentos-trabajo/analysing-the-vat-cut-pass-through-in-spain-using-web-scraped-supermarket-data-and-machine-learning.html), mai 2024 | extrait de moteur de recherche, document non ouvert | introuvable |
| `c07_choc_truss` | 120 point de base | +1,2 point en trois séances, du 22 au 27 septembre 2022 | [AJ Bell](https://www.ajbell.co.uk/group/news/three-years-after-mini-budget-why-isnt-market-panicking-about-higher-gilt-yields), septembre 2025 | source secondaire lue | confirmée |
| `c07_choc_italie` | 336 point de base | 336 points de base en début de séance | [ANSA](https://www.ansa.it/english/news/politics/2018/11/20/bond-spread-will-come-down-says-govt_a18f4dd9-b190-4440-b134-72858d23fbf0.html), 20 novembre 2018 | lu dans le document | confirmée |
| `c07_degradation` | 8 (0 à 13) point de base | +0,08 point d'écart et +0,13 de CDS sur deux jours, par événement négatif | [BCE WP 1347](https://www.ecb.europa.eu/pub/pdf/scpwps/ecbwp1347.pdf), juin 2011, tableau 3, p. 12-13 | lu dans le document | confirmée |
| `c08_brexit_pib` | -6 (-8 à -4) % | PIB -6 à -8 % fin 2025 (le résumé ne dit pas « par habitant ») | [NBER 34459 sur IDEAS](https://ideas.repec.org/p/nbr/nberwo/34459.html), novembre 2025, résumé | source secondaire lue | confirmée |
| `c08_brexit_invest` | -15 (-18 à -12) % | -12 à -13 % dans le résumé ; 18 % dans la presse | [NBER 34459 sur IDEAS](https://ideas.repec.org/p/nbr/nberwo/34459.html), novembre 2025, résumé | source secondaire lue | à corriger |
| `c08_populisme` | -10 % | environ -10 % après quinze ans, 51 dirigeants | [AER 2023](https://www.aeaweb.org/articles?id=10.1257/aer.20202045), résumé, page de l'éditeur | lu dans le document | confirmée |
| `c09_emploi_manuf` | -1,8 % | -1,4 % ; protection +0,3 ; intrants -1,1 ; représailles -0,7 | [FEDS 2019-086](https://www.federalreserve.gov/econres/feds/files/2019086pap.pdf), 23 décembre 2019, p. 4 et p. 20 | lu dans le document | à corriger |
| `c09_revenu` | -0,04 % du PIB | 7,2 Md$, soit 0,04 % du PIB | [QJE 2020 sur IDEAS](https://ideas.repec.org/a/oup/qjecon/v135y2020i1p1-55..html), résumé | source secondaire lue | confirmée |
| `c09_passthrough` | 20 (20 à 30) % | 20 %, sans horizon dans le résumé | [NBER 34496 sur IDEAS](https://ideas.repec.org/p/nbr/nberwo/34496.html), novembre 2025, résumé | source secondaire lue | confirmée |
| `c09_us_ipc` | 0,7 (0,7 à 0,76) point d'IPC | environ 0,7 point à septembre 2025 | [NBER 34496 sur IDEAS](https://ideas.repec.org/p/nbr/nberwo/34496.html), novembre 2025, résumé | source secondaire lue | confirmée |
| `c09_fr_droits_us` | -0,1 point de PIB | -0,1 point | [Insee](https://www.insee.fr/fr/statistiques/fichier/8594934/ndc-juin-2025-ecl6-Choc_US.pdf), juin 2025, p. 1 | lu dans le document | confirmée |
| `c10_solde_budgetaire` | 0 (-0,5 à 0,5) % du PIB | -0,5 à +0,05 % du PIB, 1979-2011 | [CEPII, Lettre 394](https://imap.cepii.fr/PDF_PUB/lettre/2018/let394.pdf), décembre 2018, p. 1 et tableau 1 p. 3 | lu dans le document | à corriger |
| `c10_salaires` | -0,6 (-0,9 à 0) % | -0,27 en moyenne convertie, effet centré sur zéro ; le -0,6 vient de Longhi et al. (2005) | [CEPII WP 2025-07](https://www.cepii.fr/PDF_PUB/wp/2025/wp2025-07.pdf), mai 2025, p. 3-4 et p. 11 | lu dans le document | à corriger |
| `c10_danemark` | -5000 personnes par an | valeurs exactes, mais tirées d'un autre article que celui du lien | [AER: Insights 2020](https://www.aeaweb.org/articles?id=10.1257/aeri.20190510), résumé, page de l'éditeur | lu dans le document | à corriger |
| `c10_regularisation` | 4000 (haut 4398) € par an | 4 398 € | [IZA DP 10687](https://docs.iza.org/dp10687.pdf), 2017, p. 3 | lu dans le document | à corriger |
| `c11_police` | -0,5 (-1,3 à -0,2) élasticité | -0,47 pondéré par le coût ; -0,34 violences ; -0,17 atteintes aux biens | [Chalfin et McCrary](https://eml.berkeley.edu/~jmccrary/chalfin_mccrary2015.pdf), octobre 2015, p. 4 et p. 20 | lu dans le document | confirmée |
| `c12_emissions` | -1,7 (-6,8 à -1,5) % par an | 2025 : -0,8 % ; 2024 : -1,8 % ; 2023 : -6,8 % | [Citepa](https://www.citepa.org/le-citepa-devoile-la-mise-a-jour-de-son-estimation-du-barometre-pour-lannee-2025/), 10 octobre 2025 ; baromètre du 13 octobre 2026, p. 1 | lu dans le document | à corriger |
| `c12_enr_prix` | -0,6 % | -0,6 % par point | [FMI WP 2022/220 sur IDEAS](https://ideas.repec.org/p/imf/imfwpa/2022-220.html), résumé | source secondaire lue | confirmée |
| `c12_iberique` | -35,3 % | -35,3 % ; gaz brûlé +19,2 % | [EPRG WP 2513](https://www.jbs.cam.ac.uk/wp-content/uploads/2025/06/eprg-wp2513.pdf), juin 2025, p. 2 et p. 28-29 | lu dans le document | confirmée |
| `c13_depense_eleve` | 0,032 écart type | 0,0316 écart type ; +2,8 points d'accès au supérieur | [AEJ: Applied 2024](https://www.aeaweb.org/articles?id=10.1257/app.20220279), résumé, page de l'éditeur | lu dans le document | confirmée |
| `c13_medecins` | 0 (haut 1,5) % par an | stabilité jusqu'en 2030, puis +1,5 % par an | [DREES, dossier 76](https://medias.amf.asso.fr/upload/files/Drees_Demo.pdf), mars 2021, p. 6 | lu dans le document | confirmée |
| `c13_dedoublement` | 0,1 (0,08 à 0,13) écart type | 0,08 en français, 0,13 en mathématiques ; écart disparu en sixième | [DEPP](https://education.gouv.fr/media/21722/download), 2019 et 3 février 2026 | extrait de moteur de recherche, document non ouvert | confirmée |
| `c14_encadrement_loyers` | -5,2 (-8,2 à -4,2) % | -5 à -5,2 % ; -8,2 % sur 2023-2024 | [APUR](https://www.apur.org/sites/default/files/2025-06/rapport-impact_encadrement_loyers_paris.pdf), juin 2025, tableau 9 p. 27, conclusion p. 43 | lu dans le document | confirmée |
| `c14_pinel` | 26 500 (23 000 à 30 000) € | 23 000 € (Cour des comptes), environ 30 000 € (auteur) | [politiquedulogement.com](https://politiquedulogement.com/2022/10/dispositif-pinel-stop-ou-encore/), octobre 2022 | source secondaire lue | confirmée |
| `c16_greve_pib` | -0,1 (-0,2 à -0,05) point de PIB | -0,1 point en moyenne, rattrapage partiel | [vie-publique.fr](https://www.vie-publique.fr/en-bref/300260-mouvements-sociaux-en-france-quelles-consequences-sur-leconomie), étude du 19 septembre 2025 | extrait de moteur de recherche, document non ouvert | confirmée |
| `c12_flamanville` | 23,7 (22,6 à 23,7) Md€ 2023 | 23,7 Md€ de 2023 (Cour), 22,6 (EDF) | [AFP sur Connaissance des énergies](https://www.connaissancedesenergies.org/afp/programme-depr-la-cour-des-comptes-publie-un-rapport-critique-et-recalcule-le-cout-de-flamanville-3-250114), 14 janvier 2025 | source secondaire lue | confirmée |
| `c06_canada` | 4,9 points de PIB | de près de 6 % à 1,1 % du PIB ; 6,90 $ de dépense pour 1 $ de recette | [Chambre des communes](https://www.ourcommons.ca/documentviewer/en/36-1/FINA/report-2/page-21), 1997, p. 21 | lu dans le document | confirmée |
| `c09_us_pib` | -0,4 point de PIB | non lu : page tronquée | [Yale Budget Lab](https://budgetlab.yale.edu/research/state-us-tariffs-january-19-2026), 19 janvier 2026 | extrait de moteur de recherche, document non ouvert | introuvable |
| `c10_pib_potentiel` | -0,1 (-0,15 à 0) point de croissance par an | non lu : erreur 403 | [cairn.info](https://shs.cairn.info/revue-reflets-et-perspectives-de-la-vie-economique-2019-1-page-121?lang=fr), 2019 | extrait de moteur de recherche, document non ouvert | introuvable |
| `c16_greve_jours` | 85 (58 à 107) jours | non lu : page vide | [vie-publique.fr](https://www.vie-publique.fr/en-bref/297208-greves-2023-la-reforme-des-retraites-premier-motif-de-contestation), 2025 | extrait de moteur de recherche, document non ouvert | introuvable |

## Corrections à porter dans elasticites.json

| Entrée | Correction |
|---|---|
| `c04_dividendes_invest` | retirer la valeur de +0,2, ramener la centrale à 0 et citer l'avis de rétractation |
| `c08_brexit_invest` | centrale à -12,5 d'après le résumé ; garder -18 en borne en précisant qu'il vient du Digest du NBER |
| `c09_emploi_manuf` | -1,4 ; protection +0,3 ; coût des intrants -1,1 ; représailles -0,7 |
| `c10_solde_budgetaire` | borne haute à +0,05 |
| `c10_salaires` | -0,27 par point selon le CEPII, en rappelant que les auteurs lisent un effet nul ; attribuer le -0,6 à Longhi et al. (2005) |
| `c10_danemark` | remplacer le lien par celui d'Agersnap, Jensen et Kleven (AER: Insights, 2020) |
| `c10_regularisation` | 4 398 € |
| `c12_emissions` | -0,8 % pour 2025 ; moyenne 2024-2026 de -1,8 % par an |
| `c14_encadrement_loyers` | note à corriger : le -8,2 % figure au tableau 9 |
| `c12_iberique` | note à corriger : gaz brûlé +19,2 % ; les 24,8 % portent sur le prix |
| `c08_brexit_pib` | libellé : le résumé parle du PIB ; « par habitant » vient du Digest |
| `c08_populisme` | libellé : « de droite et de gauche » n'est pas dans le résumé |
| `c06_canada` | note : environ 87 % par la dépense (6,90 $ pour 1 $) |
| `c02_retour_62` | sourcer ou retirer les 5,8 et 13 Md€ de la note |
| `c11_police` | préciser que -0,5 est l'élasticité pondérée par le coût social ; -0,17 à -0,34 en nombre de faits |
| `c07_degradation` | préciser qu'il s'agit d'un effet d'annonce sur deux jours, par événement |

## Paramètres confrontés à la littérature

Les fourchettes de `params.js` sont données dans l'ordre bas, centre, haut. Les sources de chaque canal, avec lien, date, page et mode d'accès, sont dans le fichier JSON.

| Canal | `params.js` | Fourchette lue | Verdict |
|---|---|---|---|
| Multiplicateurs de dépense publique | `mult_g_cons` 0,4 / 0,78 / 1,1 ; `mult_g_inv` 0,7 / 1,0 / 1,4 ; `mult_tr_low` 0,5 / 0,8 / 1,1 ; `mult_tr_mid` 0,3 / 0,6 / 0,9 ; `gap_rho` 0,7 / 0,82 / 0,9 | dépense publique : 0,6 à 1 en temps normal, proche de 1 en moyenne, 0,7 à 0,9 de plus en bas de cycle ; investissement public : environ 0,5 de plus que la dépense courante, 1,4 à deux ans dans Mésange ; transferts : 0,3 à 0,4 de moins que la dépense | dans la fourchette pour les centrales ; trop étroit vers le haut ; décroissance plus rapide que la source Mésange |
| Multiplicateurs d'impôt | `mult_tax_hh` 0,2 / 0,41 / 0,6 ; `mult_cot_sal` 0,2 / 0,41 / 0,6 ; `mult_vat` 0,2 / 0,32 / 0,5 ; `mult_tax_top` 0 / 0,2 / 0,5 ; `mult_tax_biz` 0,1 / 0,2 / 0,4 ; `mult_cot` 0,1 / 0,2 / 0,5 | impôts des ménages : 0,6 à 0,7 selon les méta-analyses (dépense moins 0,3 à 0,4), 0,41 puis 0,83 la deuxième année dans Mésange, 2 à 3 selon les estimations narratives ; hauts revenus : effet faible ; TVA : 0,3 la première année, 0,66 la deuxième dans Mésange | trop bas à partir de la deuxième année et trop étroit vers le haut pour les impôts des ménages et la TVA ; dans la fourchette pour les hauts revenus et les entreprises |
| Salaire minimum et emploi | `smic.nairu (point de chômage structurel par % de hausse réelle)` 0,008 / 0,05 / 0,1 | de 0,002 (Espagne 2019) à 0,065 (Kramarz et Philippon repris par le groupe d'experts en 2012) ; 0,015 avec l'élasticité médiane de Dube, 0,035 avec celle de l'OBR (conversions faites ici) | trop haut pour la centrale ; fourchette correcte |
| Allègements de cotisations employeurs | `sup_cot` 0,1 / 0,6 / 1,0 ; `nairu_cot` 0,1 / 0,35 / 0,8 ; `mult_cot` 0,1 / 0,2 / 0,5 | évaluations ex post : 100 000 à 160 000 emplois pour le CICE, effet positif sous 1,6 SMIC, peu d'effet sur les exportations au-dessus ; Mésange : +0,6 point de PIB à deux ans et +1,0 à cinq ans pour un point de PIB de baisse, 210 000 puis 320 000 emplois | dans la fourchette |
| Âge de la retraite | `ret_age.sup (% de PIB potentiel par année d'âge)` 0,49 / 0,6 / 0,71 ; `ret_age.nairu (point par année d'âge)` -0,15 / 0 / 0,2 | PIB à dix ans : 0,49 (OFCE), 0,6 (DG Trésor), 0,71 (I-MIP) ; à long terme 0,7 à 0,93 ; à cinq ans 0,36 à 0,5. Chômage à cinq ans : de -0,30 point (I-MIP) à +0,31 (OFCE), +0,56 à deux ans pour l'OFCE | trop étroit |
| Fiscalité du capital et des hauts patrimoines | `sup_tax_top` -0,05 / 0,1 / 0,4 ; `mult_tax_top` 0 / 0,2 / 0,5 ; `attract_tax_top` 0,5 / 3 / 7 ; `unc_tax_top` 0 / 0,5 / 1,5 | un point de taux marginal d'impôt sur la fortune : stock de contribuables fortunés -2 %, valeur ajoutée -0,10 %, investissement -0,07 %, emploi -0,02 % ; élasticité de long terme du patrimoine taxable élevée au sommet ; aucun effet positif établi de la taxation des dividendes sur l'investissement | dans la fourchette ; signe discutable pour la borne basse |
| Impôt sur les sociétés et impôts de production | `sup_tax_biz` 0 / 0,25 / 0,6 ; `nairu_tax_biz` 0 / 0,05 / 0,15 ; `mult_tax_biz` 0,1 / 0,2 / 0,4 ; `attract_tax_biz` 1 / 4 / 8 | de zéro (méta-analyse corrigée du biais de publication, évaluations ex post françaises) à 0,4 à long terme dans les modèles macroéconomiques ; la C3S réduirait les exportations d'environ 1 % | dans la fourchette |
| Immigration, croissance et finances publiques | `immig_restrict.sup (% de PIB potentiel pour un indice de 1)` -1,1 / -0,5 / -0,05 ; `immig_restrict.immig (%)` -55 / -45 / -30 ; `regularize.sup (par millier)` 0 / 0,0003 / 0,0008 | PIB total : à peu près proportionnel à la population (OBR : +200 000 de solde par an pendant cinq ans, PIB +1,5 %) ; PIB par habitant : de zéro à -0,4 % dans le scénario bas de l'OBR ; solde budgétaire : -0,5 à +0,05 % du PIB en France ; salaires des natifs : effet moyen nul | trop bas en valeur absolue pour le PIB total ; dans la fourchette pour le PIB par habitant |
| Contrôle des prix et des loyers | `price_freeze.price` -2,5 / -1,2 / -0,3 ; `price_freeze.sup` -0,5 / -0,15 / 0 ; `rent_control.housing (milliers de mises en chantier)` -40 / -15 / 0 | prix : effet temporaire sur l'inflation, contournement par de nouvelles références plus chères ; loyers : baisse des loyers encadrés dans 14 études sur 18, effet négatif sur la construction dans plus de la moitié des études, offre locative des bailleurs concernés -15 % à San Francisco, pas d'effet durable détecté à Paris | dans la fourchette pour les loyers ; signe discutable à long terme pour l'effet du blocage sur le niveau des prix |
| Protectionnisme | `protection.price` 0,1 / 0,6 / 1,3 ; `protection.sup` -1,5 / -0,6 / 0 | répercussion complète des droits sur les prix à l'importation, 20 % dans les prix de détail ; perte nette de revenu réel de 0,04 % du PIB américain en 2018 ; emploi manufacturier -1,4 % pour les secteurs exposés ; baisse durable de la production après une hausse de droits | dans la fourchette |
| Durée du travail | `work_time.sup (% de PIB potentiel par % d'heures)` 0,15 / 0,4 / 0,7 | de zéro (créations d'emplois compensant la baisse des heures, selon la Dares) à près de 1 (pertes d'emploi de 2 à 4 % pour les salariés passés de 40 à 39 heures) ; pas de différence d'emploi mesurable en Alsace-Moselle | dans la fourchette ; borne basse un peu haute |
| Police et délinquance | `police.crime (% par millier d'agents)` -0,5 / -0,19 / -0,08 ; `prison.crime` -0,3 / -0,12 / 0 | élasticité de -0,17 (atteintes aux biens) à -0,34 (violences) en nombre de faits, -0,47 pour l'indice pondéré par le coût social, voisine de -1,1 chez Mello ; avec 256 365 policiers et gendarmes, un millier d'agents représente 0,39 % des effectifs | dans la fourchette si l'indicateur est pondéré par la gravité ; trop haut si c'est un nombre de faits |
| Dépenses d'éducation | `edu_invest.edu (points par Md€ par an)` 0,05 / 0,25 / 0,6 | +0,0316 écart type pour 1 000 $ par élève pendant quatre ans, soit environ 0,28 point par milliard d'euros annuel pour une échelle d'écart type 100 et douze millions d'élèves (ordre de grandeur calculé ici) ; à l'autre bout, peu de gain des hausses de moyens sans changement des incitations, et effet du dédoublement disparu en sixième | dans la fourchette ; borne basse à ramener à zéro |
| Climat : tendance des émissions, rénovation, prix du carbone | `ghg_trend (% par an)` -3,4 / -2,6 / -1,6 ; `renov.ghg (Mt par Md€ par an)` -4 / -1,5 / -0,4 ; `carbon_price.ghg (Mt par € par tonne)` -0,1 / -0,05 / -0,02 | tendance : -0,8 % (2025) à -6,8 % (2023), -1,8 % en moyenne 2024-2026, -3,2 % sur 2022-2026 ; rénovation : économies réalisées environ trois fois inférieures aux économies projetées ; prix du carbone : émissions des transports -11 % en Suède, -4 à -6 % d'émissions cumulées pour 40 $ par tonne sur 30 % des émissions | tendance : dans la fourchette, trop étroite du côté lent ; rénovation : dans la fourchette ; prix du carbone : trop bas |
| Incertitude politique et investissement | `gap_unc` 0,08 / 0,2 / 0,35 ; `unc_eu` 0,3 / 0,8 / 1,6 ; `eu_disobey.unc` 0,8 / 2,2 / 4,5 ; `spread_unc` 4 / 10 / 20 | choc d'incertitude de 2024 en France : -0,1 point de croissance en 2024, -0,3 à -0,4 en 2025, -0,3 en 2026 ; sortie de l'Union européenne : PIB -6 à -8 % en neuf ans, investissement -12 à -13 % | dans la fourchette |
| Dirigeants populistes (comparaison externe) | aucun | PIB par habitant inférieur d'environ 10 % après quinze ans, moyenne sur 51 dirigeants de 1900 à 2020 | sans objet : aucun paramètre ne doit en dériver |
| Emplois publics et emplois aidés (hors liste minimale) | `public_jobs.jobs (point de chômage par millier de postes)` -0,003 / -0,002 / -0,001 ; `job_guarantee.jobs` -0,003 / -0,0022 / -0,0012 | de -0,003 (aucune éviction, tous les postes pourvus par des chômeurs) à +0,001 (Algan, Cahuc, Zylberberg : 100 emplois publics détruisent environ 150 emplois privés et ajoutent 33 chômeurs) ; au niveau local, pas d'effet net sur l'emploi privé | trop étroit, centré du côté de la demande |
| TVA et prix (hors liste minimale) | `price_vat` 0,25 / 0,8 / 1,5 | répercussion de 88 à 100 % pour les carburants et l'alimentation en Espagne ; réaction deux fois plus forte aux hausses qu'aux baisses | dans la fourchette |
| Simplification et concurrence (hors liste minimale) | `dereg.sup` 0,1 / 0,9 / 2,0 | aucune source ouverte | non confronté |

### Multiplicateurs

La méta-analyse de [Gechert (2015)](https://ideas.repec.org/a/oup/oxecpp/v67y2015i3p553-580..html) situe le multiplicateur de dépense près de 1, l'investissement public 0,5 au-dessus, les impôts et les transferts 0,3 à 0,4 en dessous. [Gechert et Rannenberg (2018)](https://ideas.repec.org/a/bla/jecsur/v32y2018i4p1160-1182.html) ajoutent 0,7 à 0,9 en bas de cycle. [Ramey (2019)](https://www.aeaweb.org/articles?id=10.1257/jep.33.2.89) retient 0,6 à 1 pour la dépense et 2 à 3 pour les impôts, ce qui contredit l'ordre des deux premières. Les centrales du modèle reprennent la première année du [tableau 7 de l'Institut Avant-garde](https://www.institutavantgarde.fr/wp-content/uploads/2025/10/Institut_avant-garde-Redresser-les-finances-publiques.pdf) (p. 16), tiré de Mésange.

Deux écarts ressortent. Les bornes hautes sont basses : 1,1 pour la dépense courante correspond à la moyenne de Gechert, et 0,6 pour les impôts des ménages laisse dehors toute la littérature narrative. La dynamique s'écarte ensuite du tableau source, comme le montre la comparaison ci-dessous, calculée avec `gap_rho` à 0,82, un report de 0,45 et un effet d'offre lissé sur six ans.

| Mesure d'un point de PIB | Année 1 | Année 2 | Année 3 | Année 4 | Année 5 | Année 6 |
|---|---|---|---|---|---|---|
| Dépense publique, modèle | 0,78 | 1,0 | 0,82 | 0,68 | 0,56 | 0,46 |
| Dépense publique, tableau source | 0,78 | 1,06 | 1,03 | 0,95 | 0,86 | 0,78 |
| Impôt sur le revenu et CSG, modèle | 0,47 | 0,62 | 0,56 | 0,51 | 0,47 | 0,43 |
| Impôt sur le revenu et CSG, tableau source | 0,41 | 0,83 | 0,88 | 0,8 | 0,81 | 0,8 |
| TVA, modèle | 0,38 | 0,51 | 0,47 | 0,44 | 0,41 | 0,38 |
| TVA, tableau source | 0,32 | 0,66 | 0,72 | 0,77 | 0,81 | 0,85 |
| Cotisations employeurs, modèle | 0,34 | 0,5 | 0,54 | 0,56 | 0,58 | 0,59 |
| Cotisations employeurs, tableau source | 0,2 | 0,55 | 0,76 | 0,87 | 0,97 | 1,1 |
| Impôt sur les sociétés, modèle | 0,26 | 0,36 | 0,35 | 0,33 | 0,32 | 0,31 |
| Impôt sur les sociétés, tableau source | 0,2 | 0,3 | 0,4 | 0,4 | 0,4 | 0,4 |

Pour les cotisations employeurs et l'IS, l'effet du chômage structurel ajoute environ 0,19 et 0,03 la sixième année. Le calcul ignore le bouclage par les taux d'intérêt et l'incertitude.

### Salaire minimum

La centrale de 0,05 point de chômage structurel par point de SMIC réel équivaut à environ 15 000 chômeurs pour une population active de 31 millions. Elle est proche de l'estimation de [Kramarz et Philippon (2001)](https://ideas.repec.org/a/eee/pubeco/v82y2001i1p115-146.html), reprise par le groupe d'experts en 2012 : 20 000 emplois par point (copie locale `smic_experts_2012-11.txt`, note 5).

Les travaux récents donnent moins. [Cengiz et ses coauteurs (2019)](https://ideas.repec.org/a/oup/qjecon/v134y2019i3p1405-1454..html) ne trouvent pas de baisse du nombre d'emplois à bas salaire après 138 hausses américaines. La [revue de Dube (2019)](https://assets.publishing.service.gov.uk/media/5dc0312940f0b637a03ffa96/impacts_of_minimum_wages_review_of_the_international_evidence_Arindrajit_Dube_web.pdf) retient une élasticité médiane de -0,17 (p. 31) quand l'OBR supposait -0,4 (p. 51). L'Allemagne de 2022 donne -0,2 en heures, l'Espagne de 2019 -0,6 % d'emploi parmi 7 % de salariés pour une hausse de 22 %.

Converties dans l'unité du paramètre, avec un cinquième des salariés concernés et un salaire moyen relevé de la moitié de la hausse (hypothèses posées ici), ces élasticités donnent 0,015 pour Dube et 0,035 pour l'OBR ; le cas espagnol donne 0,002. Le SMIC français atteint 62,5 % du salaire médian selon le [compte rendu du rapport 2026](https://salerya.fr/bulletin/groupe-experts-smic-rapport-2026-coup-de-pouce/), au-dessus des niveaux où ces évaluations ont été menées, ce qui justifie de garder la borne haute. La centrale proposée est 0,035.

### Âge de la retraite

La centrale de 0,6 % de PIB par année d'âge correspond au [tableau 4 du COR](https://www.cor-retraites.fr/sites/default/files/2026-03/Doc_02_Simul%20macro%C3%A9co%20leviers%20d%27%C3%A9quilibre.pdf) (mars 2026, p. 7). Les bornes de 0,49 et 0,71 sont les estimations ponctuelles de l'OFCE et du modèle I-MIP à dix ans. Lues comme 5e et 95e centiles, elles supposent que la vérité se trouve entre trois modèles et ignorent l'horizon : le même tableau va de 0,36 à 0,5 à cinq ans et de 0,7 à 0,93 à long terme. Pour le chômage, l'OFCE trouve +0,31 point à cinq ans et I-MIP -0,30, quand le modèle retient -0,15 à +0,2. Les simulations portent sur un relèvement à partir de 64 ans, et trois programmes abaissent l'âge de deux à quatre ans.

### Immigration

Un indice de 1 retire 45 % des 377 milliers d'entrées de départ, soit environ 170 000 par an. Si six entrants sur dix restent (hypothèse posée ici), la population compte un million d'habitants de moins au bout de dix ans, environ 1,5 %. Les scénarios de l'OBR, vus en extrait seulement, donnent un PIB à peu près proportionnel à la population : +1,5 % pour 200 000 personnes de plus par an pendant cinq ans, avec un PIB par personne presque inchangé.

Le modèle retient -0,5 % de PIB potentiel, atteint à 86 % au bout de dix ans. Comme `macro.popG` reste fixé à 0,25, cette perte est lue comme une perte par habitant, et le dénominateur du ratio de dette baisse deux fois moins que dans un calcul comptable. La [Lettre 394 du CEPII](https://imap.cepii.fr/PDF_PUB/lettre/2018/let394.pdf) borne l'effet budgétaire direct entre -0,5 et +0,05 % du PIB. La proposition de -1,1 pour le PIB total, avec une population qui suit `immig`, est un calcul fait ici et demande une source française.

### Emplois publics

Avec -0,002 point de chômage par millier de postes, 1 000 postes créés retirent 620 chômeurs à la centrale et 310 à la borne la moins favorable. [Faggio et Overman (2014)](https://ideas.repec.org/a/eee/juecon/v79y2014icp91-107.html) ne trouvent pas d'effet net sur l'emploi privé local. Algan, Cahuc et Zylberberg (2002), vus en extrait, trouvent sur 17 pays de l'OCDE que 100 emplois publics détruisent environ 150 emplois privés et ajoutent 33 chômeurs. La fourchette actuelle ne contient pas ce résultat. C'est le canal qui déplace le plus le chômage simulé : 2,5 points pour le programme qui crée 600 000 postes et 600 000 emplois garantis.

### Police, climat, autres canaux

La centrale de la police reproduit l'élasticité pondérée par le coût social de [Chalfin et McCrary](https://eml.berkeley.edu/~jmccrary/chalfin_mccrary2015.pdf) (-0,47, p. 20), appliquée aux 256 365 policiers et gendarmes de la loi de finances 2026 (projet annuel de performances Sécurités, p. 20). Si l'indicateur du modèle compte des faits, l'élasticité lue va de -0,17 à -0,34 et la centrale devrait descendre vers -0,12.

La tendance des émissions de -2,6 % par an est une hypothèse de travail, comme l'écrit `etat-france-2026.md`. Le [Citepa](https://www.citepa.org/le-citepa-devoile-la-mise-a-jour-de-son-estimation-du-barometre-pour-lannee-2025/) donne -3,9 % en 2022, -6,8 % en 2023, -1,8 % en 2024, -0,8 % en 2025 et prévoit -2,8 % en 2026. La borne lente de -1,6 % reste plus rapide que la moyenne de 2024 et 2025, qui est de -1,3 %. Le prix du carbone est calibré bas au regard d'[Andersson (2019)](https://www.aeaweb.org/articles?id=10.1257/pol.20170144) et de [Metcalf et Stock (2023)](https://www.aeaweb.org/articles?id=10.1257/mac.20210052), sans conséquence aujourd'hui puisqu'aucun programme ne l'utilise.

Pour la fiscalité du capital, la borne basse négative de `sup_tax_top` reposait sur l'article rétracté. [Jakobsen et ses coauteurs (2024)](https://ideas.repec.org/p/nbr/nberwo/32153.html) chiffrent à -0,10 % de valeur ajoutée l'effet d'un point de taux d'impôt sur la fortune, ce qui reste compatible avec la centrale. Pour l'IS et les impôts de production, [Gechert et Heimberger (2022)](https://ideas.repec.org/a/eee/eecrev/v147y2022ics0014292122000885.html) ne rejettent pas un effet nul sur la croissance et le [rapport 60 de l'IPP](https://www.ipp.eu/wp-content/uploads/2025/10/FS_ImpotsProductions-9.pdf) ne détecte pas d'effet sur l'investissement (synthèse, p. 12-13) ; la [note 53 du CAE](https://www.cae-eco.fr/staticfiles/pdf/cae-note053.pdf) chiffre à 1 % la perte d'exportations due à la C3S (p. 1). La centrale de 0,25 se place entre les deux.

L'étude de [Funke, Schularick et Trebesch (2023)](https://www.aeaweb.org/articles?id=10.1257/aer.20202045) sert de point de comparaison externe : environ 10 % de PIB par habitant en moins après quinze ans, en moyenne sur 51 dirigeants. Aucun paramètre n'en dérive et aucun ne doit en dériver.

## Biais de famille

Le modèle ne penche pas d'un seul côté. Trois écarts vont vers l'école de l'offre et deux vers celle de la demande.

Dans le bloc budgétaire, le modèle amortit plus vite les mesures portées par la demande que celles qui passent par les entreprises, par rapport à sa propre source. À six ans il conserve 85 % de l'effet du tableau pour l'IS et 71 % pour les cotisations employeurs, contre 59 % pour la dépense, 54 % pour l'impôt sur le revenu et la CSG, 45 % pour la TVA. L'écart vient de la construction : l'effet de demande décroît au rythme de `gap_rho` pendant que l'effet d'offre s'installe.

Les bornes hautes des multiplicateurs coupent la partie keynésienne de la littérature. Le facteur commun tiré par monde ne peut pas atteindre un multiplicateur de dépense de 1,5 ni un multiplicateur d'impôt de 1, même dans un monde de demande. La centrale du SMIC, enfin, reprend l'estimation française de 2001 et se situe au-dessus des évaluations publiées depuis 2019.

En sens inverse, les emplois publics réduisent le chômage d'au moins 31 % de leur nombre, ce qui écarte les résultats d'éviction. Le blocage des prix abaisse le niveau des prix pour toujours alors que la seule évaluation ouverte, celle d'[Aparicio et Cavallo](https://ideas.repec.org/p/nbr/nberwo/24275.html), décrit un effet temporaire.

Le coût d'une restriction de l'immigration en PIB total est sous-estimé d'un facteur deux environ. Les deux écoles n'ont pas de position opposée sur ce point, et l'écart profite aux programmes restrictifs sur le PIB et le ratio de dette.

Ces écarts ne se compensent pas d'un programme à l'autre, parce que chaque paramètre touche des mesures que seuls certains candidats portent. Le tableau reprend les valeurs lues dans `engine/programmes`.

| Paramètre | Programmes concernés | Sens de la correction proposée |
|---|---|---|
| `smic.nairu` | Mélenchon (+13,2 %), Glucksmann (+7,5 %) | moins de chômage structurel pour ces deux programmes |
| `public_jobs`, `job_guarantee` | Mélenchon (+600 000 postes, 600 000 emplois garantis), Lisnard (-450 000), Philippe (-250 000) | moins de baisse du chômage pour le premier, moins de hausse pour les deux autres |
| `immig_restrict.sup` | Lisnard et Philippe (1,0), Le Pen (0,8), Mélenchon (-0,2) | PIB total plus bas pour les trois premiers |
| `mult_cot_sal`, `mult_tax_hh`, `mult_vat` | Lisnard (91,5 Md€ de cotisations salariales), Mélenchon (39 Md€), Le Pen (20,7 Md€ de TVA) | plus de demande à court terme pour ces baisses ; coût plus élevé des hausses d'impôt des ménages |
| `ret_age` | Mélenchon (-4 ans), Le Pen (-2,3), Glucksmann (-2,2), Lisnard et Philippe (+1) | centrale inchangée, intervalles plus larges |
| `police.crime` | Lisnard (15 000 agents), Le Pen (7 000) | baisse de la délinquance réduite d'un tiers |

Les corrections jouent dans les deux sens pour chaque famille politique. Leur effet net par candidat n'a pas été simulé et demande de relancer le moteur.

## Corrections proposées pour params.js, par effet attendu

| Rang | Paramètre | Actuel | Proposé | Source | Effet attendu |
|---|---|---|---|---|---|
| 1 | `public_jobs.jobs ; job_guarantee.jobs` | -0,003 / -0,002 / -0,001 ; -0,003 / -0,0022 / -0,0012 | -0,003 / -0,0015 / 0,0005 ; -0,003 / -0,0018 / 0 | Algan, Cahuc, Zylberberg (2002, extrait) ; Faggio et Overman (2014, résumé lu) | jusqu'à 0,5 point de chômage en moins d'effet pour 600 000 postes et 600 000 emplois garantis ; 0,2 point pour 450 000 suppressions |
| 2 | `mult_tax_hh ; mult_cot_sal ; mult_vat` | 0,2 / 0,41 / 0,6 ; idem ; 0,2 / 0,32 / 0,5 | 0,2 / 0,5 / 1,0 ; idem ; 0,15 / 0,4 / 0,8 | Gechert (2015) ; Ramey (2019) ; tableau 7 de l'Institut Avant-garde | environ +0,3 point de PIB la première année pour une baisse de cotisations salariales de trois points de PIB ; intervalles élargis pour tous |
| 3 | `smic.nairu` | 0,008 / 0,05 / 0,1 | 0,005 / 0,035 / 0,1 | Dube (2019), p. 31 et 51 ; Cengiz et al. (2019) ; Bossler et al. (2024) ; Hijzen et al. (2023) ; groupe d'experts 2012 | 0,2 point de chômage structurel en moins et 0,12 % de PIB potentiel en plus pour une hausse réelle de 13 % ; moitié moins pour 7,5 % |
| 4 | `immig_restrict.sup, avec macro.popG lié à immig` | -1,1 / -0,5 / -0,05 | -2,0 / -1,1 / -0,3 pour le PIB total | OBR (extrait) ; Insee, projections ; calcul comptable | environ -0,5 point de PIB total à dix ans pour un indice de 1 ; PIB par habitant presque inchangé ; ratio de dette relevé |
| 5 | `ret_age.sup ; ret_age.nairu` | 0,49 / 0,6 / 0,71 ; -0,15 / 0 / 0,2 | 0,3 / 0,6 / 0,95 ; -0,35 / 0 / 0,4 | COR, mars 2026, tableau 4 | centrale inchangée ; intervalle environ trois fois plus large sur le PIB des programmes qui déplacent l'âge de deux à quatre ans |
| 6 | `mult_g_cons ; mult_g_inv` | 0,4 / 0,78 / 1,1 ; 0,7 / 1,0 / 1,4 | 0,4 / 0,78 / 1,5 ; 0,7 / 1,1 / 1,8 | Gechert (2015) ; Gechert et Rannenberg (2018) ; Mésange via FIPECO | centrales presque inchangées ; queue haute ouverte pour les mondes de demande |
| 7 | `police.crime` | -0,5 / -0,19 / -0,08 | -0,45 / -0,12 / -0,03 si l'indicateur est un nombre de faits | Chalfin et McCrary (2015), p. 20 ; PAP Sécurités 2027, p. 20 | environ un tiers d'effet en moins : -1,8 % au lieu de -2,85 % pour 15 000 agents |
| 8 | `ghg_trend` | -3,4 / -2,6 / -1,6 | -3,4 / -2,6 / -1,0 | Citepa, octobre 2025 et octobre 2026 | centrale inchangée ; intervalle élargi du côté lent, de la même façon pour tous les candidats |
| 9 | `sup_tax_top ; work_time.sup ; edu_invest.edu ; price_freeze.price` | -0,05 / 0,1 / 0,4 ; 0,15 / 0,4 / 0,7 ; 0,05 / 0,25 / 0,6 ; -2,5 / -1,2 / -0,3 | 0 / 0,1 / 0,4 ; 0 / 0,4 / 0,8 ; 0 / 0,25 / 0,6 ; -2,5 / -0,6 / 0 avec retour vers zéro | rétractation AER 2023 ; Gubian et al. (2005) ; Hanushek (2003) et DEPP (2026, extrait) ; Aparicio et Cavallo | faible |
| 10 | `carbon_price.ghg` | -0,1 / -0,05 / -0,02 | -0,3 / -0,1 / -0,03 | Andersson (2019) ; Metcalf et Stock (2023) | nul aujourd'hui : aucun programme n'utilise ce paramètre |

Deux propositions passent par le moteur plutôt que par une fourchette : lier `macro.popG` au niveau de `immig`, et faire revenir vers zéro l'effet du blocage des prix sur le niveau des prix. Le paramètre `dereg` n'a pu être confronté à aucune source ouverte.

## Ce qui reste à vérifier

- c09_us_pib (Yale Budget Lab) : page tronquée, copie locale illisible
- c10_pib_potentiel : erreur 403 sur cairn.info ; pays étudié probablement la Belgique
- c16_greve_jours : page vie-publique revenue vide
- c05_tva_baisse et c05_tva_hausse : 13 % et 55 % introuvables
- c05_tva_alim_es : 70 % du JRC non relus
- bornes secondaires : 5,8 et 13 Md€ (c02_retour_62), -1 % Banco de España (c03_espagne), -4 OBR (c08_brexit_pib), -1,3 Mello (c11_police), -0,2 et -0,05 (c16_greve_pib)
- non ouverts faute de temps : c02_transition_chili, c06_suede, c06_grece, c06_portugal, c06_argentine_pauvrete, c06_argentine_opinion, c08_hongrie, c08_grece2015, c09_preference, c10_renvois, c12_mix, c15_import_ue, c16_pop_plancher
- textes complets inaccessibles (erreur 403 ou 404) : nber.org, imf.org, oecd.org, cepr.org, obr.uk, tresor.economie.gouv.fr, cairn.info, avis du comité de France Stratégie sur la fiscalité du capital, document de travail de Kiel de Funke et al.
- grandeurs absentes des résumés lus : Furceri et al. (2020), Jakobsen et al. (2020), Baker, Bloom et Davis (2016), Mertens et Ravn (2013), Levitt (1997), Boubtane et al. (2016)
- paramètre dereg : aucune source ouverte
- effet net des corrections par candidat : non simulé
