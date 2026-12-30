# David Lisnard, programme 2027 : notes de recherche

État au 29 décembre 2026. Les données structurées sont dans `lisnard.json`, les pages conservées dans `research/raw/lisnard/`. Le programme définitif et chiffré n'est pas paru : le parti l'annonce pour janvier 2027.

## Situation du candidat

Maire de Cannes depuis 2014 et président de l'AMF depuis 2021, il a quitté LR en se déclarant le 31 mars 2026. Il préside Nouvelle Énergie, qui revendique plus de 200 000 adhérents. Les sondages du 11 au 17 décembre lui donnent 14 à 18 % au premier tour, contre 2 % fin juin.

Aucune primaire de la droite et du centre n'est arrêtée. Gabriel Attal en a pris acte le 14 décembre et maintient sa candidature. Bruno Retailleau reste candidat. Un débat est prévu le 12 janvier 2027. Aucune prise de position récente de Laurent Wauquiez sur Lisnard n'a été trouvée. Le candidat refuse de désigner un Premier ministre avant l'élection.

## Cadre budgétaire

Le candidat annonce 80 Md€ d'économies la première année et 200 Md€ par an en fin de mandat. La répartition est de 60 % pour les salaires nets, 20 % pour les impôts de production et 20 % pour la dette ou la modernisation de l'État, selon les versions.

| Source | Méthode | Résultat |
| --- | --- | --- |
| monpresident2027.fr | baisses comptées en entier, économies détaillées seulement en partie | 102 Md€ de coût net par an, déficit de 10,3 % et dette de 147 % du PIB en 2032 |
| trajectoiresfrance.com | même principe | 114,9 Md€ de coût net (33,0 à 196,8), déficit de 10,3 %, dette de 145,9 % |
| France Budget | baisses limitées aux économies détaillées (43 Md€ sur 200) | déficit de 7,0 %, dette de 140 %, chômage de 8,1 % |

Ces trois sites n'ont pas de statut institutionnel établi. L'écart entre eux vient surtout d'une hypothèse : le candidat baisse-t-il les prélèvements même si les économies tardent ? Aucun chiffrage de l'OFCE, de Rexecode, de l'IPP ou de l'Institut Montaigne n'a été trouvé.

Les économistes d'ING demandent le détail des économies et le coût des baisses. Gabriel Zucman critique le projet dans un entretien à Blast. Début décembre, l'écart entre les taux français et allemands est revenu vers 125 à 129 points de base, après 178 en octobre ; ING y voit en partie l'effet de sa progression.

## Versions contradictoires

| Sujet | Version A | Version B | Valeur retenue dans le JSON |
| --- | --- | --- | --- |
| Résidence avant prestations | 5 ans (programme) | 10 ans (Lyon, LCP) | 5 ans, seule version chiffrée (8 Md€) |
| CSG d'activité | 6,6 % (octobre à début décembre) | 6,2 % (Lyon) | 6,2 % |
| Postes publics | 400 000 | 450 000 | 450 000 |
| Seuil de désindexation | 2 000 € (octobre) | 2 200 € (10 décembre) | 2 200 € |
| Derniers 20 % d'économies | dette (janvier) | modernisation de l'État (juillet) | les deux, signalés |
| Baisse nette de prélèvements | 160 Md€ (clé de partage) | 100 Md€ (tribune d'avril) | 160 Md€ |
| Capitalisation | 3 points sur 27 à 28 | 116 Md€, environ 40 % des retraites | 3 points au départ, 40 % à long terme |
| Âge de départ | 65 ans et 43,5 ans de cotisation | choix de l'âge selon les cotisations | 65 ans |
| Places de prison | 20 000 | 20 000 à 30 000 | 20 000 |
| Première année des 80 Md€ | première année | 2028, premier exercice plein | 2028 |

## Citations courtes

- OTAN : « Attention donc aux discours anti-Otan démagogiques ! » (L'Express, repris par le site du parti).
- Palestine, reconnaissance de 2025 : « une faute lourde » (même entretien).
- Méthode : « Je gouvernerai largement par ordonnances » (Le Grand Continent, 28 décembre).
- Santé : « La finalité, c'est d'avoir une couverture universelle » (RTL, 15 décembre).

Certains comparateurs lui attribuent une sortie de l'OTAN. Son entretien à L'Express dit l'inverse.

## Obstacles

Plusieurs mesures d'immigration et d'institutions demandent une révision constitutionnelle. Il veut passer par l'article 89, donc par un vote identique de l'Assemblée et du Sénat, puis un référendum. Il garde l'article 11 en recours, une voie contestée en droit. Les ordonnances supposent une loi d'habilitation votée. La dérogation de type danois et le traité européen dépendent des autres États.

Le modèle du Millénaire (29 décembre) donne, s'il est élu, 38 % de chances d'une majorité absolue du centre et de la droite, et 43 % d'une Assemblée sans majorité. La médiane est de 266 sièges, sous le seuil de 289.

## Second tour

Face à Marine Le Pen, dix sondages le placent entre 45 et 53 %. Les cinq derniers donnent 50,5, 51, 47, 49 et 50 %. Aucun duel contre Jean-Luc Mélenchon n'a été trouvé.

## Points incertains

- 157 des 200 Md€ d'économies ne sont pas détaillés selon France Budget.
- Programme définitif annoncé pour janvier 2027 : les paramètres peuvent changer.
- Durée de résidence pour les prestations : cinq ans (programme) ou dix ans (Lyon).
- Taux de CSG : 6,6 % ou 6,2 %.
- Affectation des derniers 20 % : dette ou modernisation de l'État.
- Taille de la capitalisation : 3 points de cotisation ou 40 % des retraites à long terme.
- Âge légal de 65 ans et libre choix de l'âge : articulation non expliquée.
- Réforme de l'assurance maladie : modèle, calendrier et coût non arrêtés.
- Financement des 3 % du PIB de défense absent.
- Taux du plafond de l'allocation unique inconnu.
- Nombre de réacteurs et cible d'émissions absents.
- Issue de la recomposition à droite et maintien des autres candidats.

## Mesures relevées

| Domaine | Mesure | Certitude | Priorité |
| --- | --- | --- | --- |
| depense-publique | 200 Md€ d'économies par an en fin de mandat | ferme | 1 |
| depense-publique | Partage des économies : 60 % salaires, 20 % production, 20 % État | ferme | 1 |
| depense-publique | 450 000 postes publics en moins en cinq ans | ferme | 1 |
| depense-publique | Suppression de la moitié des agences et opérateurs | ferme | 1 |
| depense-publique | Contrat pour les fonctions non régaliennes et DRH de l'État | ferme | 2 |
| depense-publique | Fin des subventions qui compensent les charges | ferme | 2 |
| depense-publique | Règle d'or sur les dépenses de fonctionnement | ferme | 2 |
| pouvoir-achat | 120 Md€ de baisse de cotisations pour le salaire net | ferme | 1 |
| pouvoir-achat | CSG d'activité ramenée de 9,2 % à 6,2 % | ferme | 1 |
| fiscalite | Impôts de production divisés par deux | ferme | 1 |
| fiscalite | Impôt sur les sociétés à 20 % | ferme | 2 |
| fiscalite | Suppression des droits de succession en ligne directe | ferme | 1 |
| fiscalite | IFI remplacé par une fiscalité foncière | ferme | 3 |
| famille | Déplafonnement du quotient familial | ferme | 2 |
| energie | Suppression de la part de l'État dans l'accise sur l'électricité | ferme | 1 |
| fiscalite | TVA « compétitivité » à l'étude | evoque | 3 |
| travail | Douze mois sans cotisations pour les jeunes entrepreneurs | ferme | 3 |
| pouvoir-achat | Suspension de six mois des CEE sur les carburants | evoque | 3 |
| retraites | Âge légal à 65 ans et 43,5 ans de cotisation | ferme | 1 |
| retraites | Étage obligatoire de retraite par capitalisation | ferme | 1 |
| retraites | Désindexation partielle des pensions au-dessus de 2 200 € | evoque | 1 |
| retraites | Agence publique unique des retraites et socle | ferme | 2 |
| travail | Contrat de travail unique | ferme | 1 |
| travail | Dérogation aux 35 heures par accord d'entreprise | ferme | 1 |
| pouvoir-achat | Allocation sociale unique plafonnée | ferme | 1 |
| travail | Charges négatives pour l'embauche d'allocataires du RSA | ferme | 3 |
| travail | Dégressivité de l'assurance chômage | ancien | 3 |
| immigration | Prestations non contributives après cinq ou dix ans de résidence | ferme | 1 |
| sante | Choix entre l'Assurance maladie et un autre organisme | evoque | 1 |
| sante | Suppression des ARS | ferme | 2 |
| sante | Doublement du nombre d'étudiants en médecine d'ici 2030 | ferme | 2 |
| sante | Accès direct et conventionnement différencié | ferme | 2 |
| sante | AME remplacée par une aide d'urgence | ferme | 2 |
| education | Fin de la carte scolaire et crédit scolarité | ferme | 1 |
| education | Rémunération des enseignants : +20 % en cinq ans | ferme | 1 |
| education | Autonomie des établissements | ferme | 2 |
| education | Examen d'entrée en sixième et trois filières dès la quatrième | ferme | 2 |
| education | 20 000 enfants handicapés de plus pris en charge | ferme | 3 |
| logement | Suppression de l'article 55 de la loi SRU et du ZAN | ferme | 2 |
| climat | Suppression des ZFE | ferme | 2 |
| logement | Plan routier, ferroviaire et numérique | ferme | 3 |
| energie | Réacteurs à 60 ans, nouveaux EPR et SMR | ferme | 1 |
| energie | Renouvelables sans soutien particulier | ferme | 2 |
| energie | Nucléaire hors des règles tarifaires européennes | ferme | 2 |
| climat | Prix du carbone à fiscalité constante et réciprocité | evoque | 2 |
| industrie | Moratoire sur les normes et fin des surtranspositions | ferme | 1 |
| numerique | Principe de responsabilité à la place du principe de précaution | ferme | 2 |
| industrie | Amortissement accéléré de la robotique | ferme | 2 |
| agriculture | Fin des surtranspositions agricoles et NTG | ferme | 2 |
| commerce | Réciprocité commerciale et clauses miroirs | ferme | 2 |
| immigration | Titres de séjour divisés par huit | ferme | 1 |
| immigration | Charte de l'immigration dans la Constitution | ferme | 1 |
| europe | Dérogation danoise sur l'asile et l'immigration | ferme | 2 |
| immigration | Rétention jusqu'à 24 mois et délit de séjour irrégulier | ferme | 2 |
| immigration | Fin du droit du sol automatique et déchéance élargie | ferme | 2 |
| diplomatie | Abrogation de l'accord franco-algérien de 1968 | ferme | 2 |
| justice | 20 000 places de prison | ferme | 1 |
| justice | Budget de la justice à la moyenne européenne | ferme | 2 |
| justice | Peines planchers et fin des réductions automatiques | ferme | 2 |
| justice | Majorité pénale à 16 ans | ferme | 1 |
| securite | 50 % des forces sur le terrain | ferme | 2 |
| securite | Interdiction des Frères musulmans | ferme | 2 |
| institutions | Gouverner par ordonnances dès l'été 2027 | ferme | 1 |
| institutions | Référendum élargi et d'initiative populaire | ferme | 1 |
| institutions | Septennat renouvelable une fois | ferme | 2 |
| institutions | 40 à 50 provinces à la place des départements et régions | ferme | 1 |
| culture | Privatisation de France 2 | evoque | 3 |
| outre-mer | Souplesse normative outre-mer | evoque | 3 |
| europe | Traité de démocratisation de l'Europe | ferme | 2 |
| defense | Effort de défense à 3 % du PIB en trois ans | ferme | 1 |

## Sources

- https://electionpresidentielle2027.com/actu/programme-lisnard-2027-economies-csg-retraites/
- https://forecast.lemillenaire.org/france/legislatives/2027/
- https://francebudget.fr/scenarios/nouvelle-energie-2027
- https://lcp.fr/actualites/moins-de-lois-recours-large-aux-ordonnances-david-lisnard-precise-sa-vision-de-l
- https://lcp.fr/actualites/presidentielle-2027-retraites-immigration-sante-que-propose-david-lisnard-446793
- https://lesprogrammes.org/mesures/david-lisnard/abattement-fiscal-10-pourcent-retraites/
- https://lesprogrammes.org/mesures/david-lisnard/agences-operateurs-publics/
- https://lesprogrammes.org/mesures/david-lisnard/baisse-cotisations-salaire-net/
- https://lesprogrammes.org/mesures/david-lisnard/charte-immigration-preambule-constitution/
- https://lesprogrammes.org/mesures/david-lisnard/contrat-travail-unique-fusion-cdi-cdd/
- https://lesprogrammes.org/mesures/david-lisnard/cotisations-sociales-supprimees-douze-mois-jeunes-entrepreneurs/
- https://lesprogrammes.org/mesures/david-lisnard/creer-delit-de-pillage/
- https://lesprogrammes.org/mesures/david-lisnard/csg-activite-9-2-a-6-6-pourcent/
- https://lesprogrammes.org/mesures/david-lisnard/decheance-nationalite-binationaux-recemment-naturalises/
- https://lesprogrammes.org/mesures/david-lisnard/derogation-danoise-asile-immigration-ue/
- https://lesprogrammes.org/mesures/david-lisnard/desindexation-retraites/
- https://lesprogrammes.org/mesures/david-lisnard/detenus-dangereux-prisons-pays-partenaires/
- https://lesprogrammes.org/mesures/david-lisnard/drh-etat-gouvernement-meme-lieu/
- https://lesprogrammes.org/mesures/david-lisnard/duree-travail-accords-entreprise-derogation-35-heures/
- https://lesprogrammes.org/mesures/david-lisnard/economies-200-milliards/
- https://lesprogrammes.org/mesures/david-lisnard/effort-defense-3-pourcent-pib-trois-ans/
- https://lesprogrammes.org/mesures/david-lisnard/examen-passage-sixieme-trois-filieres-quatrieme/
- https://lesprogrammes.org/mesures/david-lisnard/fin-surtransposition-moratoire-normatif/
- https://lesprogrammes.org/mesures/david-lisnard/gouverner-par-ordonnances-ete-2027/
- https://lesprogrammes.org/mesures/david-lisnard/handicap-20000-enfants-supplementaires-quinquennat/
- https://lesprogrammes.org/mesures/david-lisnard/impots-de-production/
- https://lesprogrammes.org/mesures/david-lisnard/institutions-referendum/
- https://lesprogrammes.org/mesures/david-lisnard/interdire-voile-petites-filles-tenues-politiques/
- https://lesprogrammes.org/mesures/david-lisnard/logement-suppression-article-55-sru/
- https://lesprogrammes.org/mesures/david-lisnard/mineurs-excuse-minorite-20-pourcent-responsabilite-16-ans/
- https://lesprogrammes.org/mesures/david-lisnard/mineurs-parents-paient-degats-retenue-aides-sociales/
- https://lesprogrammes.org/mesures/david-lisnard/prestations-cinq-ans-residence/
- https://lesprogrammes.org/mesures/david-lisnard/provinces-consultation-elus-referendum/
- https://lesprogrammes.org/mesures/david-lisnard/reciprocite-commerciale-produits-interdits-en-france/
- https://lesprogrammes.org/mesures/david-lisnard/regle-d-or-depenses-fonctionnement/
- https://lesprogrammes.org/mesures/david-lisnard/retraite-capitalisation-obligatoire/
- https://lesprogrammes.org/mesures/david-lisnard/securite-sociale-mise-en-concurrence-modele-neerlandais/
- https://lesprogrammes.org/mesures/david-lisnard/septennat-renouvelable-une-fois/
- https://lesprogrammes.org/mesures/david-lisnard/suppression-450000-postes-agents-publics/
- https://lesprogrammes.org/mesures/david-lisnard/suppression-carte-scolaire-financement-suit-eleve/
- https://lesprogrammes.org/mesures/david-lisnard/titres-sejour-moins-100000-green-card/
- https://monpresident2027.fr/programme-david-lisnard-2027.html
- https://monvote2027.fr/candidat/lisnard
- https://nouvelle-energie-media-prod.s3.fr-par.scw.cloud/media/legacy/2026/05/Livret-Sante-Nouvelle-Energie.pdf
- https://nouvelle-energie-media-prod.s3.fr-par.scw.cloud/media/legacy/2026/06/AGRICULTURE.pdf
- https://oneplanete.com/actualite-en-continu/les-erreurs-economiques-de-lisnard-par-gabriel-zucman/
- https://tafs.uz/en/2026/12/03/rise-in-polls-of-cannes-mayor-lisnard-lowers-french-bond-yields
- https://trajectoiresfrance.com/programmes/nouvelle-energie/
- https://www.etatdesfinances.fr/presidentielle-2027/lisnard
- https://www.le-rempart.org/articles/613
- https://www.loupepolitique.fr/tableau-de-bord/sondages/second-tour/david-lisnard-contre-marine-le-pen
- https://www.touteleurope.eu/vie-politique-des-etats-membres/programmes-de-la-presidentielle-2027-l-europe-des-projets-de-david-lisnard/
- https://www.unenouvelleenergie.fr/a-lyon-le-souffle-de-lespoir-15-000-francais-reunis-autour-de-david-lisnard/
- https://www.unenouvelleenergie.fr/api/media/file/Discours-de-David-Lisnard-a-Bayeux-17-juin-2026.pdf
- https://www.unenouvelleenergie.fr/comment-david-lisnard-veut-presider-la-france/
- https://www.unenouvelleenergie.fr/dans-lexpress-david-lisnard-devoile-sa-vision-de-la-politique-etrangere/
- https://www.unenouvelleenergie.fr/dans-valeurs-actuelles-david-lisnard-detaille-sa-revolution-educative/
- https://www.unenouvelleenergie.fr/face-a-france-industrie-david-lisnard-presente-ses-propositions-pour-refaire-de-la-france-une-grande-puissance-industrielle/
- https://www.unenouvelleenergie.fr/lheure-de-verite-sortir-des-impasses-retrouver-la-maitrise-de-notre-destin/
- https://www.unenouvelleenergie.fr/notre-programme/
- https://www.unenouvelleenergie.fr/notre-programme/agriculture/
- https://www.unenouvelleenergie.fr/notre-programme/education/
- https://www.unenouvelleenergie.fr/notre-programme/etre-maitre-de-notre-destin/
- https://www.unenouvelleenergie.fr/notre-programme/generer-un-renouveau-civique/
- https://www.unenouvelleenergie.fr/notre-programme/immigration/
- https://www.unenouvelleenergie.fr/notre-programme/reussir-une-nouvelle-ambition-francaise/
- https://www.unenouvelleenergie.fr/notre-programme/sante/
- https://www.unenouvelleenergie.fr/notre-programme/securite/
- https://www.unenouvelleenergie.fr/pour-une-reforme-des-retraites-qui-reconcilie-les-generations/
- https://www.unenouvelleenergie.fr/questions/
- https://www.unenouvelleenergie.fr/questions/comment-david-lisnard-compte-t-il-lutter-contre-les-deserts-medicaux/
- https://www.unenouvelleenergie.fr/questions/comment-david-lisnard-veut-il-augmenter-les-salaires-sans-augmenter-le-cout-du-travail/
- https://www.unenouvelleenergie.fr/questions/david-lisnard-veut-il-privatiser-les-services-publics/
- https://www.unenouvelleenergie.fr/questions/david-lisnard-veut-il-retablir-le-delit-de-sejour-irregulier/
- https://www.unenouvelleenergie.fr/questions/david-lisnard-veut-il-supprimer-la-securite-sociale/
- https://www.unenouvelleenergie.fr/questions/que-ferait-david-lisnard-des-200-milliards-d-economies/
- https://www.unenouvelleenergie.fr/questions/que-pense-david-lisnard-du-rechauffement-climatique/
- https://www.unenouvelleenergie.fr/questions/que-veut-faire-david-lisnard-contre-l-exces-de-normes/
- https://www.unenouvelleenergie.fr/questions/quel-age-de-depart-a-la-retraite-david-lisnard-defend-il/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-defend-la-laicite-face-a-l-islamisme/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-defend-les-agriculteurs/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-propose-de-construire-des-places-de-prison/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-propose-de-redonner-des-moyens-aux-forces-de-l-ordre/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-propose-de-supprimer-l-aide-medicale-d-etat/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-propose-la-retraite-par-capitalisation/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-propose-le-credit-scolarite/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-assouplir-les-35-heures/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-construire-de-nouveaux-reacteurs-nucleaires/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-donner-leur-autonomie-aux-etablissements-scolaires/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-faire-baisser-le-prix-du-carburant/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-reduire-le-nombre-de-fonctionnaires/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-reformer-l-assurance-chomage/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-reformer-le-statut-de-la-fonction-publique/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-regrouper-les-aides-sociales-en-une-allocation-unique/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-remplacer-les-departements-et-les-regions/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-renforcer-l-armee/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-supprimer-des-normes-et-des-agences-de-l-etat/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-supprimer-les-agences-regionales-de-sante/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-supprimer-les-droits-de-succession/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-supprimer-les-subventions-aux-entreprises/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-supprimer-les-zones-a-faibles-emissions-zfe/
- https://www.unenouvelleenergie.fr/questions/quel-candidat-veut-une-justice-plus-rapide/
- https://www.unenouvelleenergie.fr/questions/quelle-est-la-position-de-david-lisnard-sur-la-guerre-en-ukraine/
- https://www.unenouvelleenergie.fr/questions/quelles-economies-david-lisnard-propose-t-il-et-ou-exactement/
- https://www.unenouvelleenergie.fr/securite-immigration-david-lisnard-revele-son-programme-presidentiel-au-figaro-magazine/
- https://www.unenouvelleenergie.fr/sur-rtl-david-lisnard-precise-son-projet-liberer-le-travail-sauver-notre-modele-social-et-restaurer-lautorite/
