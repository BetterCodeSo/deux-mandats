# Sécurité

Pour signaler une faille (injection de contenu dans la page, fuite d'un secret, défaut d'un workflow), utilisez le signalement privé de GitHub : onglet « Security » du dépôt, puis « Report a vulnerability ». N'ouvrez pas de ticket public pour une faille.

Le site est statique. Il ne dépose aucun cookie, n'appelle aucun serveur tiers, ne collecte aucune donnée et n'a ni formulaire ni compte. Tous les calculs se font dans le navigateur du lecteur. Une politique de sécurité du contenu interdit tout script qui ne vient pas du dépôt, et `scripts/check_site.mjs` refuse à chaque changement une ressource externe, un script en ligne, du HTML écrit à partir de données, un secret ou un chemin de machine personnelle.

La branche `main` n'accepte que des pull requests dont les contrôles passent. Les actions GitHub sont épinglées par empreinte de commit et tournent avec un jeton en lecture seule. Le dépôt ne contient aucun secret.

Une erreur de fait sur un candidat ou sur une source n'est pas une faille : elle se signale par un ticket « Erreur factuelle ».
