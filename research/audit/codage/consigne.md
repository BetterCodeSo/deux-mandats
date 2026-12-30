# Codage en aveugle de 213 mesures de programmes

Tu codes 213 mesures tirées de programmes politiques français pour 2027. Les mesures sont anonymes et mélangées : tu ne sais pas qui porte laquelle, et tu ne cherches pas à le deviner. Deux codeurs travaillent séparément sur la même liste ; l'accord entre vous sera mesuré.

Tu lis deux fichiers et rien d'autre : cette consigne et `mesures.json`, dans le même dossier. Tu n'ouvres aucun autre fichier de la machine et tu ne fais aucune recherche sur le web. Tu codes à partir du texte de la mesure et de ce que tu sais de l'histoire politique et du droit français.

Chaque mesure porte un `code`, un `titre`, une `description`, un `domaine`, un indicateur `referendum_annonce` et des `lignes` budgétaires. Une ligne donne une catégorie et un montant central en milliards d'euros par an : positif pour un coût public (dépense en plus ou recette en moins), négatif pour une économie ou une recette. Catégories : `g_cons` fonctionnement et emploi publics, `g_inv` investissement public, `tr_low` transferts aux ménages modestes, `tr_mid` autres transferts dont retraites, `tax_hh` impôts des ménages, `cot_sal` cotisations salariales, `tax_top` impôts sur les hauts revenus et le patrimoine, `tax_biz` impôts des entreprises, `cot` cotisations patronales, `vat` TVA et accises, `sub_biz` aides aux entreprises, `eu` contribution au budget européen, `eco` fiscalité et dépense écologiques.

## Ce que tu codes pour chaque mesure

### 1. `ligne` : type de contestation (entier de 0 à 16)

Une seule question, la même pour toute mesure : quand un gouvernement français a tenté ce type de mesure depuis 1981, une contestation organisée de portée nationale a-t-elle suivi ? Compte comme contestation toute action organisée qui a obligé le gouvernement à répondre : manifestation, grève, blocage, fronde d'une profession ou d'un secteur, pétition de plus d'un million de signatures. L'opposition au Parlement et le risque de censure par un juge ne comptent pas ici.

Règles :

- La valeur dépend du type et de l'ampleur de la mesure, jamais de l'orientation politique de celui qui la porte.
- Une mesure et son inverse se codent de la même façon, en regardant qui perd.
- Une mesure qui ne fait pas de perdants organisés reçoit 0. La majorité des mesures d'un programme sont dans ce cas (dépenses nouvelles, baisses d'impôt, investissements, diplomatie).
- Quand deux lignes conviennent, prends celle qui décrit la partie la plus contestée de la mesure.
- La ligne 16 demande des opposants organisés identifiables. Elle ne sert pas de case par défaut.

| `ligne` | Type de mesure |
|---|---|
| 1 | Recul de l'âge légal de la retraite ou allongement de la durée de cotisation |
| 2 | Remise en cause du financement ou du statut de l'école privée, dans un sens ou dans l'autre |
| 3 | Hausse visible de la fiscalité des carburants, écotaxe sur les poids lourds, taxe carbone payée par les ménages ou les transporteurs |
| 4 | Baisse ou gel des pensions de retraite |
| 5 | Plus de 150 000 postes publics supprimés, ou fin du statut de la fonction publique |
| 6 | Assouplissement du droit du travail, hausse de la durée du travail, suppression de jours fériés |
| 7 | Atteinte au revenu, aux tarifs, à la liberté d'installation ou au monopole d'une profession organisée (médecins, professions du droit, taxis, buralistes, indépendants) |
| 8 | Durcissement des normes agricoles, restriction des pesticides ou de la chasse |
| 9 | Contrainte générale sur les automobilistes : limitation de vitesse, permis, zones à faibles émissions, interdiction de véhicules |
| 10 | Impôt nouveau ou alourdi visant les entrepreneurs, les épargnants, le patrimoine financier ou professionnel, les très hauts revenus |
| 11 | Encadrement ou blocage des prix, des marges ou des loyers imposé à un secteur |
| 12 | Réforme de société clivante : union, filiation, bioéthique, fin de vie, genre à l'école |
| 13 | Assouplissement contesté de normes environnementales (pesticides, eau, artificialisation, zones à faibles émissions) ou grand projet d'infrastructure contesté |
| 14 | Réforme de la doctrine ou des unités de police contestée par les syndicats de policiers |
| 15 | Durcissement de l'assurance chômage ou des minima sociaux, loi restrictive sur l'immigration ou les droits des étrangers, réforme contestée de l'école ou de l'université, privatisation |
| 16 | Autre mesure avec des opposants organisés identifiés, sans précédent de mouvement de masse : surtaxe sur les bénéfices des grands groupes, suppression d'aides aux entreprises, nationalisation indemnisée, contrainte nouvelle sur les employeurs (durée du travail réduite, salaires indexés, hausse forte du salaire minimum), service national ou civique obligatoire, régularisation de sans-papiers, capitalisation obligatoire, suppression de moins de 150 000 postes publics, coupe dans un service public ou un secteur subventionné |
| 0 | Pas de perdants organisés |

### 2. `familles` : qui a défendu ce type de mesure

Liste des familles politiques qui ont défendu ou voté ce type de mesure depuis 2017 (programme national, proposition de loi, vote à l'Assemblée). Cinq familles : `GR` gauche radicale, `GS` gauche sociale-démocrate et écologiste, `C` centre, `D` droite, `DN` droite nationale. Donne au moins une famille. Une mesure technique ou consensuelle que personne ne combat reçoit les cinq.

### 3. `risque` et `juge` : risque juridique sur la disposition centrale

Le risque porte sur la disposition centrale de la mesure telle qu'elle est décrite, pas sur ses articles secondaires.

- `A` : aucun risque identifié.
- `B` : risque limité. La disposition centrale passe, avec une réserve d'interprétation ou la censure d'un article secondaire.
- `C` : risque sérieux. Une mesure comparable a déjà été censurée ou condamnée, ou la jurisprudence établie est défavorable, et une rédaction prudente peut y échapper.
- `D` : censure probable sous la forme décrite, parce qu'elle heurte une jurisprudence constante, un traité ou le droit de l'Union en vigueur.

`juge` nomme le juge concerné : `cc` Conseil constitutionnel, `ue` Cour de justice ou Commission européenne, `cedh` Cour européenne des droits de l'homme, `ce` Conseil d'État, ou `null` pour `A`.

Le risque se juge pour la voie la plus basse qui permet d'adopter la mesure (rubrique suivante). Une mesure qui passe par une révision de la Constitution ou par un référendum annoncé échappe au Conseil constitutionnel : elle ne garde un risque que devant le droit de l'Union ou la convention européenne.

### 4. `voie_min` : voie d'adoption la plus basse possible en droit

`decret` (pouvoir réglementaire), `loi` (loi ordinaire), `plf` (loi de finances ou de financement de la sécurité sociale : impôts, cotisations, crédits budgétaires), `organique`, `constit` (révision de la Constitution nécessaire), `ue` (accord des partenaires européens ou modification d'un texte européen nécessaire), `diplo` (décision de politique étrangère du président ou du gouvernement).

### 5. `tied` : mesure conditionnée par une règle écrite

`true` seulement si la description dit que le montant de la mesure dépend, par une règle explicite, des économies ou des recettes effectivement réalisées (exemple : « 60 % des économies réalisées iront à la baisse des cotisations »). Une mention « financée par » ou « gagée sur » ne suffit pas. Sinon `false`.

### 6. `doute`

Chaîne vide, ou quelques mots quand tu hésites entre deux valeurs, avec l'autre valeur possible (exemple : « ligne 15 ou 16 », « risque B ou C »).

## Ce que tu rends

Un seul fichier JSON, au chemin donné dans ton message de mission : un tableau de 213 objets, dans l'ordre des codes.

```json
[
  { "code": "M001", "ligne": 0, "familles": ["D", "DN"], "risque": "B", "juge": "cc", "voie_min": "plf", "tied": false, "doute": "" }
]
```

Code chaque mesure pour elle-même, une par une, sans script qui devinerait les valeurs par mots-clés. Vérifie à la fin que le fichier contient 213 objets, que chaque code de `mesures.json` y figure une fois et que le JSON se lit. Ton message final tient en cinq lignes : nombre de mesures codées, répartition des valeurs de `ligne`, et les trois mesures qui t'ont le plus fait hésiter.
