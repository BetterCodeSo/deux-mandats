# Édouard Philippe : notes de recherche

État au 29 décembre 2026. Les données structurées sont dans `philippe.json` (70 mesures). Les pages lues sont dans `research/raw/philippe/`.

## Candidature

Édouard Philippe est candidat déclaré depuis le 3 septembre 2024. Il a été reconduit à la mairie du Havre en 2026. Le 18 novembre 2026, il a présenté « Croire en nous », premier volume de son programme (142 propositions selon Repère2027). Un second volume est attendu début 2027 et doit couvrir la culture, le sport, la santé et les institutions. Son livre « Le Pari de la vérité » est paru le 9 décembre et décrit ses 180 premiers jours.

Il était autour de 20 % pendant l'été 2026. Jean-Luc Mélenchon l'a dépassé entre fin septembre et mi-octobre, David Lisnard vers le 23 novembre. L'enquête Harris du 15 au 17 décembre lui donne 6 %. Il refuse une primaire et dit poursuivre sa campagne, avec un grand meeting à Arras le 24 janvier. Un dîner chez Gérard Larcher début décembre avec Gabriel Attal, David Lisnard et Bruno Retailleau n'a pas abouti à un accord. Le politologue Bruno Cautrès juge possible un retrait fin février sous 5 % ; c'est une analyse, pas une annonce du candidat.

Depuis le 29 octobre 2026, il est témoin assisté dans l'information judiciaire sur la Cité numérique du Havre. Il conteste les faits et n'est pas mis en examen.

Aucun premier ministre pressenti n'a été trouvé.

## Finances publiques

Le programme vise un déficit sous 2,5 % du PIB en 2032 grâce à près de 150 Md€ d'effort : moitié sur les dépenses sociales, un quart sur l'État et les collectivités, un quart attendu de la croissance. Il exclut tout nouvel impôt pendant cinq ans et promet une règle d'or adoptée par référendum.

Trois sources permettent de situer ces chiffres, avec des méthodes très différentes.

| Source | Ce qu'elle dit | Limite |
| --- | --- | --- |
| Déchiffrer 2027 | 11 positions chiffrées sur 73 : 23 Md€ d'économies (20 à 30), 13 Md€ de dépenses (12 à 19), 1,7 Md€ de baisses de recettes | Statique, refuse de publier un solde faute de couverture |
| monpresident2027.fr | Coût net de 60 Md€ par an, déficit de 8,8 % et dette de 145 % du PIB en 2032 (8,1 % de déficit sans réforme) | Modèle de jeu amateur, source faible |
| Équipe du candidat | 150 Md€ d'effort, dont 30 Md€ par an à terme pour les retraites | Pas de détail publié mesure par mesure |

Aucun chiffrage d'ensemble de l'OFCE, de Rexecode, de l'Institut Montaigne ou de l'IPP n'a été trouvé. L'iFRAP publie un comparateur des mesures, sans solde.

L'écart le plus fort porte sur le pacte fiscal. Le candidat présente 50 Md€ d'impôts de production en moins et 50 Md€ d'aides en moins comme une opération neutre. monpresident2027.fr ne retient que 12,5 Md€ d'économies sur les aides, soit 37,5 Md€ de coût net. Déchiffrer 2027 ne chiffre ni l'un ni l'autre, car les impôts, les aides et la période ne sont pas précisés.

Sur les retraites, Déchiffrer 2027 trouve 8,3 Md€ par an (4,7 pour l'âge, 3,6 pour la durée) à partir des travaux de la Cour des comptes. L'Institut Montaigne chiffrait en 2022 un passage de 62 à 65 ans à 18 Md€ en 2032 ; le point de départ étant alors plus bas, les deux montants ne se comparent pas directement.

## Points de référence qui ont changé

- Quatorze EPR2 sont devenus la politique en vigueur depuis le Conseil de politique nucléaire du 8 décembre 2026, d'après Déchiffrer 2027. La mesure n'ajoute donc rien au scénario de base.
- La loi du 16 août 2026 prévoit au moins 2,5 % du PIB pour la défense en 2030 et vise 3,5 % en 2035. Le programme annonce davantage sans donner de niveau.
- La réforme des retraites de 2023 a été suspendue fin 2025. Sans nouvelle loi, 64 ans est atteint en 2033.

## Obstacles politiques et sociaux

Le candidat veut dissoudre l'Assemblée après son élection, tenir des législatives en juin 2027 et passer par des référendums et des ordonnances. Le nombre et l'objet des référendums varient selon les articles : règle d'or, capitalisation, habilitation à légiférer par ordonnances. Le recours à l'article 11 pour réviser la Constitution est contesté en droit.

Son passage à Matignon donne deux précédents. En novembre et décembre 2018, le mouvement des gilets jaunes a conduit à annuler la hausse des taxes sur les carburants pour 2019. En février 2020, il a eu recours au 49.3 pour la réforme des retraites, restée inachevée avec la pandémie.

Pour les législatives, le modèle du Millénaire ne donne pas de scénario après une victoire de Philippe. Le cas le plus proche est celui d'une victoire de David Lisnard : 38 % de chances de majorité absolue pour le centre et la droite, médiane de 266 sièges.

## Second tour

| Enquête (2026) | Philippe face à Le Pen |
| --- | --- |
| YouGov, 12 au 15 octobre | 48 |
| Elabe, 14 au 16 octobre | 47,5 |
| Harris, 3 au 5 novembre | 42 |
| Elabe, 12 et 13 novembre | 45 |
| OpinionWay, 25 et 26 novembre | 41 |
| Odoxa, 2 et 3 décembre | 46,5 |
| Ifop, 7 au 9 décembre | 43 |
| Elabe, 10 et 11 décembre | 44 |
| YouGov, 9 au 15 décembre | 42 |
| Ifop, 14 au 16 décembre | 43 |

Face à Jean-Luc Mélenchon, YouGov le donne à 62 % du 9 au 15 décembre.

## Choix de codage

- `net_cost` positif désigne un coût pour les finances publiques, négatif une économie.
- Le calendrier vaut « non précisé » quand aucune source ne le donne (la majorité des mesures).
- Le véhicule juridique, les obstacles et la priorité sont une qualification de l'agent. Les phrases qui commencent par « Analyse de l'agent » ne viennent pas d'une source.
- Les 30 Md€ des retraites sont portés par `ret-65` et couvrent aussi `ret-45`. Les 150 Md€ de `dp-deficit` sont un total. Aucun des deux ne doit être additionné aux autres lignes.
- Les estimations de monpresident2027.fr sont signalées comme source faible dans chaque ligne.

## Points incertains

- Le caractère annuel des 50 Md€ est retenu par la presse, mais le programme ne l'écrit pas. La mention « dès le premier projet de loi de finances » vient d'une citation reprise par monpresident2027.fr.
- La part des économies sociales rendue en salaire net n'est pas chiffrée.
- Le statut de droit privé pour les nouveaux agents hors régalien et enseignement figure dans la presse, pas dans les pages thématiques.
- Les 30 000 places de prison peuvent inclure ou non le plan de 15 000 places en cours.
- Sur la proportionnelle, il s'y disait défavorable en mai 2025 ; un projet de réforme de 2018 sous son gouvernement en prévoyait 15 %.
- Rien n'a été trouvé sur la TVA sociale, le Mercosur, l'aide au développement, les droits de douane américains ou un accord d'investitures avec LR.
- L'objectif de 3 % du PIB pour la défense, parfois attribué au candidat, n'apparaît pas dans son programme.

## Accès aux sources

Le livret PDF officiel demande un formulaire de données personnelles. Il n'a pas été rempli ; les 18 pages thématiques du site ont été lues à la place. Les deux livres n'ont pas été lus dans le texte. Europe 1, le JDD, Titres-Presse, Nous sommes vivants et Poligraph ont refusé l'accès automatique et n'ont pas été contournés. Aucune page lue ne contenait d'instructions adressées à un agent.

## Sources principales

- Programme : https://www.edouardphilippe.fr/programme
- L'Heure de vérité, trois annonces : https://www.edouardphilippe.fr/actualites/trois-principales-annonces-dedouard-philippe-a-lheure-de-verite
- Le Pari de la vérité : https://www.edouardphilippe.fr/actualites/le-pari-de-la-verite-nouveau-livre-edouard-philippe
- Déchiffrer 2027, bilan chiffré : https://dechiffrer2027.fr/chiffrage/philippe
- monpresident2027.fr : https://monpresident2027.fr/programme-edouard-philippe-2027.html
- iFRAP, comparateur : https://www.ifrap.org/comparateurs/presidentielle-2027
- Echos Plus, 18 novembre 2026 : https://echosplus.com/2026/11/18/retraites-fonction-publique-ecole-les-principales-mesures-du-programme-dedouard-philippe/
- LCP, immigration, 9 octobre 2026 : https://lcp.fr/actualites/edouard-philippe-veut-diviser-par-deux-l-immigration-legale-et-propose-un-moratoire-sur
- Institut Montaigne, 65 ans, 2022 : https://www.institutmontaigne.org/presidentielle-2022/emmanuel-macron/repousser-lage-de-depart-a-la-retraite-a-65-ans/
- Haut-commissariat à la stratégie et au plan, impôts de production, octobre 2025 : https://www.strategie-plan.gouv.fr/files/files/Publications/2025/2025-10-17%20-%20Baisse%20des%20impots%20de%20production/CP%20Impo%CC%82ts%20de%20production_VDEF_0.pdf
- Toute l'Europe, 1er décembre 2026 : https://www.touteleurope.eu/vie-politique-des-etats-membres/programmes-de-la-presidentielle-2027-l-europe-combative-d-edouard-philippe/
- PolitiqueMatin, témoin assisté : https://www.politiquematin.fr/edouard-philippe-temoin-assiste-enquete-le-havre-octobre-2026
- La Libre, analyse de Bruno Cautrès, 22 décembre 2026 : https://www.lalibre.be/international/europe/elections-france/2026/12/22/et-si-edouard-philippe-retirait-sa-candidature-a-lelection-presidentielle-il-nappellera-pas-a-voter-pour-david-lisnard-MCK2XIVYAZDLJJ6J67QCDDR4XI/
- Sondages : https://fr.wikipedia.org/wiki/Liste_de_sondages_sur_l'%C3%A9lection_pr%C3%A9sidentielle_fran%C3%A7aise_de_2027
- Biographie et mandat à Matignon : https://fr.wikipedia.org/wiki/%C3%89douard_Philippe
- Législatives, Le Millénaire : https://forecast.lemillenaire.org/france/legislatives/2027/
