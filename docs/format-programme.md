# Format d'un programme pour le moteur

Un fichier `engine/programmes/<candidat>.json` décrit ce qu'un candidat ferait, sous une forme que le moteur sait jouer : des mesures datées, chacune avec ses lignes budgétaires, ses leviers et ses obstacles. Il se construit à partir de `research/programmes/<candidat>.json` et de sa note `.md`. Les cinq fichiers suivent le même barème, décrit ici, pour que les écarts entre candidats viennent des programmes et jamais de la méthode.

Le contrôle se lance depuis la racine du dépôt : `node scripts/check_programme.mjs engine/programmes/<candidat>.json`. Il valide le format et affiche les totaux par catégorie.

## Ce qui est une mesure

Une mesure est un écart à la législation en vigueur fin 2026. Ce qui est déjà acté n'en est pas une : la loi de programmation militaire (2,5 % du PIB en 2030), la reprise de la réforme des retraites en 2028 (64 ans atteints en 2033), la programmation de l'énergie et le programme de réacteurs EPR2.

Chaque fichier compte 30 à 45 mesures. Les mesures du fichier de recherche se regroupent quand elles relèvent du même levier et du même vote. Toute mesure de priorité 1 du fichier de recherche figure dans une mesure du modèle, seule ou fusionnée, et le champ `src` liste les identifiants d'origine. Les lignes de total (« 200 Md€ d'économies », « volet immigration du référendum ») se découpent en mesures identifiées plus, s'il reste un écart, une mesure résiduelle chiffrée avec le rendement le plus bas du barème. Aucun montant n'est compté deux fois : les avertissements de la note de recherche sur les doubles comptes s'appliquent.

Le programme vaut pour le premier mandat et reste en place pendant le second. Aucune mesure n'est inventée pour 2032-2037.

## Champs du fichier

```json
{
  "id": "philippe",
  "name": "Édouard Philippe",
  "party": "Horizons",
  "initials": "EP",
  "summary": "Deux ou trois phrases neutres : positionnement, état du programme fin décembre 2026.",
  "intl": "Une phrase sur la ligne internationale.",
  "fiscal": {
    "announced": [null, null, null, null, null, 2.5, null, null, null, null, null],
    "note": "Déficit sous 2,5 % du PIB en 2032, annoncé le ..."
  },
  "measures": [],
  "sources": [{ "label": "Programme, site du candidat", "url": "https://..." }],
  "notes": ["Choix de modélisation, variantes écartées, doubles comptes résolus."]
}
```

`fiscal.announced` porte la trajectoire de déficit public annoncée par le candidat, en % du PIB, de 2027 à 2037 (onze valeurs, `null` quand rien n'est annoncé pour l'année). Le moteur ne la tient pas pour acquise : il la compare au déficit simulé.

Le moteur n'attribue aucun ajustement particulier à un candidat pour sa trajectoire annoncée. La réaction budgétaire est la même pour les cinq : elle dépend du déficit et de la dette simulés, selon la règle estimée sur la France de 1991 à 2025 (`engine/calibration-fiscal.json`). Un test de sensibilité crédite la trajectoire annoncée (`scripts/audit.mjs structure`).

## Champs d'une mesure

```json
{
  "id": "retraite-65",
  "title": "Âge légal porté à 65 ans",
  "desc": "L'âge légal passe de 64 à 65 ans à raison d'un trimestre par génération, et la durée de cotisation à 45 annuités.",
  "domain": "retraites",
  "prio": 1,
  "cert": 1,
  "flag": true,
  "veh": "loi",
  "start": 2028,
  "ramp": 6,
  "cline": 1,
  "fam": 2,
  "lines": [["tr_mid", [-30, -22, -14]]],
  "lev": { "ret_age": 1 },
  "src": ["ret-65", "ret-45"]
}
```

`title` (70 caractères au plus) et `desc` (260 au plus) s'affichent à l'écran. Ils décrivent la mesure sans la juger, en français, avec la typographie française et sans tiret long.

`domain` prend l'une de ces valeurs : economie, fiscalite, social, retraites, travail, sante, education, logement, securite, justice, immigration, ecologie, energie, institutions, europe, defense, international, services-publics, agriculture, culture.

`prio` reprend la priorité de la recherche (1 pour un engagement central, 3 pour une mesure secondaire). `cert` vaut 1 pour une mesure ferme, 0,6 pour une mesure évoquée, 0,35 pour une position ancienne non reprise. Quand le programme du candidat et un accord de coalition divergent, la mesure suit le texte le plus récent signé par le candidat, avec `cert` à 0,6, et une ligne de `notes` le dit.

`flag` vaut `true` pour les cinq à huit mesures emblématiques, celles qui apparaissent dans le journal de la simulation.

`tied` vaut `true` pour une baisse de prélèvements ou une dépense que le candidat conditionne lui-même, par une règle publiée, aux économies réalisées (« 60 % des économies iront au salaire net »). Le moteur applique alors à ses lignes la part des économies annoncées qui est réalisée dans l'année : économies et recettes en vigueur, au rendement tiré, rapportées au total des économies et recettes annoncées par les mesures non conditionnées. Une promesse d'équilibre global (« programme entièrement financé ») ne suffit pas : il faut une règle qui lie la mesure aux économies. Une mesure conditionnée ne porte pas elle-même d'économie.

`start` est l'année du premier effet (2027 pour un collectif budgétaire d'été ou un décret, 2028 pour une loi de finances votée à l'automne 2027). `ramp` est le nombre d'années jusqu'au plein effet. `end` borne une mesure temporaire : elle dure de `start` à `end`, et garde cette durée si son adoption prend du retard.

## Voie d'adoption

`veh` dit par où la mesure passe :

- `loi` : loi ordinaire, ordonnances comprises.
- `plf` : loi de finances ou de financement de la sécurité sociale.
- `organique` : loi organique.
- `constit` : révision par l'article 89, qui demande l'accord du Sénat. Le champ `pSenat` donne la probabilité que le Sénat l'accepte.
- `ref11` : référendum de l'article 11. Le champ `pop` déplace la probabilité de victoire : (soutien dans les sondages moins 50) divisé par 100, borné à plus ou moins 0,3, et 0 sans sondage.
- `ue` : mesure qui dépend d'un accord des partenaires européens. Le champ `pUE` donne la probabilité de l'obtenir en cinq ans.
- `decret` : décision réglementaire.
- `diplo` : décision de politique étrangère du président.

`pLegal` est la probabilité que la disposition centrale de la mesure survive au contrôle du Conseil constitutionnel ou du droit de l'Union. Quatre classes : aucun risque identifié (champ omis), risque limité (0,85), risque sérieux quand une mesure comparable a déjà été censurée (0,6), censure probable sous la forme décrite (0,3). Une valeur plus fine vient de `research/contexte/politique-institutions.md` quand elle tombe dans la même classe. Une mesure adoptée par référendum ou par révision de la Constitution échappe au Conseil constitutionnel. `pPartial` (0,3 par défaut) est la part des censures qui laissent passer une version réduite. `legal` nomme le juge : `cc`, `ue`, `cedh` ou `ce` (Conseil d'État, pour un décret).

`fam` est le nombre de familles politiques qui ont défendu ou voté ce type de mesure depuis 2017, de 1 à 5 : gauche radicale, gauche sociale-démocrate et écologiste, centre, droite, droite nationale. Sous majorité relative, le moteur multiplie les chances de vote par 0,6 pour une famille, 1 pour deux, 1,2 pour trois et 1,3 au-delà (`P.pol.consFam`). Une promesse partagée par un autre parti est plus souvent tenue (Thomson et al., 2017).

`cline` range la mesure dans un type de contestation. La question est la même pour toute mesure : quand un gouvernement a tenté ce type de mesure depuis 1981, une contestation organisée de portée nationale a-t-elle suivi ? Compte toute action organisée qui a obligé le gouvernement à répondre : manifestation, grève, blocage, fronde d'une profession ou d'un secteur, pétition de plus d'un million de signatures. Le type dépend de la mesure et de son ampleur, jamais du candidat ; une mesure et son inverse se rangent de la même façon, en regardant qui perd. Une mesure sans perdants organisés n'a pas de `cline`. L'opposition au Parlement et le risque de censure passent par `fam`, `veh` et `pLegal`.

Le barème vient de 69 épisodes relevés de 1981 à 2026 (`research/audit/politique.md`). La probabilité est celle d'une contestation si la mesure est tentée ; la part de retraits vaut quand la contestation a lieu.

| `cline` | Type de mesure | Probabilité | Retraits | Forme |
|---|---|---|---|---|
| 1 | Recul de l'âge légal de la retraite ou allongement de la durée de cotisation | 0,7 | 0,4 | rue |
| 2 | Financement ou statut de l'école privée, dans un sens ou dans l'autre | 0,6 | 0,8 | rue |
| 3 | Hausse visible de la fiscalité des carburants, écotaxe, taxe carbone | 0,5 | 0,6 | rue |
| 4 | Baisse ou gel des pensions | 0,5 | 0,5 | rue |
| 5 | Plus de 150 000 postes publics supprimés, fin du statut de la fonction publique | 0,5 | 0,3 | rue |
| 6 | Assouplissement du droit du travail, hausse de la durée du travail, jours fériés supprimés | 0,4 | 0,5 | rue |
| 7 | Revenu, tarifs, installation ou monopole d'une profession organisée | 0,4 | 0,2 | fronde |
| 8 | Durcissement des normes agricoles, restriction des pesticides ou de la chasse | 0,4 | 0,5 | rue |
| 9 | Contrainte générale sur les automobilistes | 0,4 | 0,2 | rue |
| 10 | Impôt nouveau ou alourdi visant les entrepreneurs, les épargnants, le patrimoine, les très hauts revenus | 0,3 | 0,1 | fronde |
| 11 | Encadrement ou blocage des prix, des marges ou des loyers | 0,3 | 0,4 | fronde |
| 12 | Réforme de société clivante | 0,3 | 0,4 | rue |
| 13 | Assouplissement contesté de normes environnementales, grand projet d'infrastructure | 0,3 | 0,3 | fronde |
| 14 | Doctrine ou unités de police contestées par les syndicats de policiers | 0,3 | 0,3 | fronde |
| 15 | Durcissement de l'assurance chômage ou des minima sociaux, loi restrictive sur l'immigration, réforme contestée de l'école ou de l'université, privatisation | 0,3 | 0,4 | rue |
| 16 | Autre mesure aux opposants organisés, sans précédent de mouvement de masse | 0,15 | 0,2 | fronde |

Un mouvement de rue ou de grève coûte de l'activité et de la popularité ; une fronde en coûte environ trois fois moins (`P.pol.sevFronde`). Une mesure maintenue après la rue garde 78 % de son ampleur en moyenne, 65 % après une fronde.

Les champs `cline`, `fam` et la classe de risque juridique des cinq programmes viennent d'un codage en aveugle : trois codeurs ont classé les 213 mesures sans connaître le candidat, et les désaccords ont été tranchés à la majorité (`research/audit/codage/`). Toute mesure ajoutée ou modifiée se code avec la même consigne.

Les réactions des détenteurs de capitaux et des marchés ne passent pas par `cline` : elles sont dans les leviers.

## Lignes budgétaires

Une ligne s'écrit `[catégorie, [bas, centre, haut], [rendementBas, rendementHaut]]`. Les montants sont en milliards d'euros de 2026 par an, à plein régime. Un coût pour les finances publiques est positif (dépense en plus, recette en moins), une économie ou une recette est négative. La fourchette est ordonnée : bas inférieur ou égal au centre, lui-même inférieur ou égal au haut.

Les catégories sont celles de `P.fiscCats` dans `engine/params.js` : `g_cons`, `g_inv`, `tr_low`, `tr_mid`, `tax_hh`, `cot_sal`, `tax_top`, `tax_biz`, `cot`, `vat`, `sub_biz`, `eu`, `eco`. Une mesure qui touche plusieurs catégories a plusieurs lignes.

Le barème de chiffrage est le même pour tous :

1. Avec un ou plusieurs chiffrages tiers, le centre est la médiane de leurs valeurs centrales. Les bornes couvrent le chiffre du candidat et les extrêmes des tiers.
2. Avec le seul chiffre du candidat, pour une dépense ou une baisse d'impôt : centre au chiffre du candidat, bas à 0,9 fois, haut à 1,4 fois.
3. Avec le seul chiffre du candidat, pour une recette ou une économie : la fourchette porte trois fois le montant annoncé, et le troisième élément donne le rendement. `[0.5, 1]` quand la mesure est détaillée (assiette, taux ou texte), `[0.25, 0.8]` quand le principe est annoncé sans détail, `[0.1, 0.5]` quand le montant est un objectif global sans mesure identifiée.
4. Sans aucun chiffre, la ligne est estimée à partir de `research/contexte/etat-france-2026.md`, avec une fourchette large, et la mesure porte `"est": true`.

Pour les retraites, la ligne porte l'effet direct sur les comptes (pensions versées, cotisations). L'effet sur l'emploi et la croissance passe par le levier `ret_age`. Les lignes des mesures du domaine `retraites` entrent dans le solde du système de retraite que le moteur affiche.

## Leviers

`lev` associe des identifiants de `P.levers` (dans `engine/params.js`) à une valeur, dans l'unité indiquée par le champ `unit` du levier. Seuls ces identifiants sont admis. Les valeurs d'un même levier s'additionnent entre mesures : un levier ne se répète que si les mesures se cumulent.

Quelques leviers ont une règle propre :

- `ret_age` se mesure par rapport à la loi en vigueur (64 ans) : +1 pour 65 ans, -2 pour 62 ans. Un dispositif partiel (carrières longues, départ modulé) prend la variation moyenne de l'âge effectif.
- `defense_target` et `oda_target` portent leur coût : le moteur ajoute la dépense, la mesure n'a pas de ligne pour elle. `oda_target` part de 0,37 % du revenu national, la prévision officielle pour 2026.
- `zan` est la part de la contrainte de zéro artificialisation nette qui est levée : 1 pour une suppression, une fraction quand un secteur en sort.
- `natz` est un stock de rachats en Md€, ajouté à la dette. La mesure n'a pas de ligne pour le rachat.
- `public_jobs`, `police` et `prison` ne portent que l'effet sur l'emploi, la délinquance ou la surpopulation carcérale. Le coût ou l'économie figure dans une ligne.
- `smic` est la hausse réelle en %, au-delà de la revalorisation légale.

Une mesure sans ligne ni levier n'a aucun effet dans le modèle. Elle n'a sa place que si elle est emblématique (`flag`), pour le récit.
