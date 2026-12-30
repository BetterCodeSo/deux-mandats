# Contribuer

Le projet accepte les corrections de faits, les sources nouvelles, les critiques de méthode et les améliorations du code. Chaque changement passe par une pull request, relue avant fusion.

## Ce qu'une contribution doit respecter

Le même barème s'applique aux cinq candidats. Une règle de chiffrage, une probabilité ou une élasticité ne peut pas dépendre du nom d'un candidat ou d'un parti. `npm run audit:neutralite` le vérifie par onze tests, dont l'échange des étiquettes entre programmes.

La page ne classe personne sans barème écrit. Les règles sont dans `docs/audits/audit-3-neutralite.md`, et le bouton « Lancer le contrôle » de l'onglet Méthode les vérifie sur la page affichée.

Un fait porte sa source : une adresse, une date de consultation et, pour un chiffre, la page ou le tableau. Une source primaire (texte de loi, programme publié, série statistique, rapport) passe avant un article de presse. Les faits qui concernent une personne se limitent à sa candidature et à son programme, sauf s'ils changent son éligibilité.

Le site n'appelle aucun serveur tiers. Une contribution n'ajoute ni dépendance chargée depuis un autre domaine, ni outil de mesure d'audience, ni cookie.

## Avant d'ouvrir une pull request

```bash
npm run check
```

```bash
npm run audit:neutralite
```

```bash
node scripts/check_site.mjs
```

Si le moteur, un paramètre ou un programme change, relancez aussi `node scripts/batch.mjs 20000` et joignez les fichiers de `app/data/` qu'il réécrit. Décrivez dans la pull request ce qui change dans les résultats et pourquoi.

## Signaler sans coder

Un ticket suffit pour une erreur de fait, une mesure de programme oubliée ou une source périmée. Donnez la source qui établit la correction.
