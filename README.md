# Deux mandats

Simulation de la France de 2027 à 2037 selon le président élu en 2027, pour les cinq candidats en tête des sondages de décembre 2026 : Marine Le Pen, Jean-Luc Mélenchon, David Lisnard, Raphaël Glucksmann et Édouard Philippe. Le rendu est une page en pixels, où un pixel vaut une France simulée.

Le moteur joue le programme de chaque candidat dans des milliers de mondes tirés au hasard (conjoncture, crises, majorité à l'Assemblée, censures, marchés) et compare les candidats entre eux, dans le même monde. La page ne classe personne tant que le lecteur n'a pas posé de barème, et l'ordre des candidats est tiré au sort à chaque visite. Tout tourne en JavaScript, dans Node pour les calculs en série et dans le navigateur pour la page. Aucune donnée ne quitte la machine du lecteur.

## Lancer la page

```bash
npm run serve
```

La page s'ouvre ensuite sur http://127.0.0.1:8787/. Elle se compose de `index.html`, des modules de `app/` et `engine/`, et des fichiers de données de `app/data/` et `engine/programmes/`. Il n'y a ni dépendance ni étape de build.

## Refaire les calculs

```bash
node scripts/batch.mjs 20000
```

Cette commande joue 20 000 mondes pour les cinq programmes et les deux repères techniques (140 000 trajectoires, moins d'une minute). Elle écrit `app/data/aggregates.json`, que la page lit pour ses éventails, et `app/data/classements.json`, qui contient les classements sous barème en 2032 et en 2037. Elle affiche aussi un tableau de contrôle : médianes, part du programme appliquée selon la majorité, fréquence des crises.

`npm run check` valide le format des cinq programmes. `npm run calibrate` affiche le tendanciel et ses quantiles, pour vérifier le calage après un changement de paramètre. `npm run calibrate:politics` compare la part des mesures tenues fin 2031 aux cibles tirées des études de promesses (65, 50 et 28 % selon la majorité). `npm run audit` relance les contrôles du moteur : neutralité, convergence, sensibilité, hypothèses de structure. Les contrôles d'affichage se lancent depuis l'onglet Méthode de la page.

## Organisation

- `research/` : notes de recherche sourcées, arrêtées au 29 décembre 2026. `programmes/` contient un fichier par candidat (environ 70 mesures chacun), `contexte/` l'état de la France fin 2026, le monde de 2027 à 2037, les élasticités tirées des études et le fonctionnement des institutions.
- `data/raw/` : séries publiques téléchargées par `scripts/download_data.py` (Banque mondiale, FMI, Eurostat, base Jordà-Schularick-Taylor, sondages, contours géographiques). Ce dossier n'est pas versionné.
- `calibration/calibrate.py` : régressions de calage (loi d'Okun, courbe de Phillips, écart de taux, fréquence des crises), dont le résultat est dans `engine/calibration.json`.
- `engine/` : le moteur. `params.js` porte tous les paramètres avec leur fourchette, `engine.js` la simulation, `programmes/` les cinq programmes traduits en mesures, `candidates.js` les sondages et les probabilités de majorité, `indicators.js` les indicateurs et les critères, `ranking.js` les classements sous barème, `texts.js` les phrases du journal.
- `app/` : la page (scène en pixels, graphiques, logique d'interface) et ses données.
- `docs/format-programme.md` : le format d'un programme et le barème de chiffrage commun aux cinq candidats. `docs/methodologie.md` décrit le modèle.
- `docs/audits/` : les trois rapports d'audit (moteur, sources et codage, neutralité et classements). `research/audit/` contient leurs pièces : relecture des élasticités, 69 épisodes de contestation, codage en aveugle des 213 mesures, sorties des contrôles.

## Hypothèses et limites

La méthode est décrite dans l'onglet « Méthode » de la page. Trois points méritent d'être connus avant de lire un résultat.

Les programmes sont incomplets fin 2026. Plusieurs candidats n'ont publié ni chiffrage ni trajectoire de déficit, et une partie des montants vient de tiers ou d'estimations signalées comme telles dans chaque fichier (`est`, `notes`).

Le barème est le même pour tous : médiane des chiffrages tiers quand ils existent, rendement tiré au sort pour les économies que seul le candidat chiffre, mêmes probabilités de vote pour une même voie d'adoption. Les écarts entre candidats viennent de leurs mesures.

Quarante élasticités ont été relues à la source ; les autres viennent de résumés d'études. La liste est dans `research/audit/elasticites-verification.md`.

## Site public, mises à jour et réutilisation

La page est en ligne sur https://bettercodeso.github.io/deux-mandats/. Elle est reconstruite à chaque fusion dans `main`, à partir de `index.html`, `app/` et `engine/`.

La simulation est remise à jour chaque semaine jusqu'au second tour, selon `docs/mise-a-jour-hebdomadaire.md`. Le journal des changements est dans `docs/journal.md`.

Le code est sous licence MIT, les textes et les données sous CC BY 4.0 (`LICENCE-CONTENU.md`). Pour proposer une correction ou une critique de méthode, voir `CONTRIBUTING.md`. Pour une faille, voir `SECURITY.md`.

Les recherches, le code et le codage des mesures ont été produits avec un assistant d'intelligence artificielle. Aucun humain n'a relu l'ensemble des sources : une erreur de fait se signale par un ticket.

## Mettre à jour un programme

Un programme se modifie dans `engine/programmes/<candidat>.json`, en suivant `docs/format-programme.md`. Après une modification, relancer `npm run check` puis `node scripts/batch.mjs 20000`. Une mesure nouvelle doit recevoir son codage (type de contestation, risque juridique, véhicule, familles favorables) selon la consigne de `research/audit/codage/consigne.md`.
