# Les fourchettes du modèle face à l'histoire des économies avancées

Contrôle du 2 janvier 2027. Script : `calibration/backtest_panel.py` (`npm run couverture`). Sortie chiffrée : `research/audit/couverture-panel.json`.

## La question

Entre 2026 et 2031, puis 2036, le modèle laisse à la dette, au déficit, au chômage et à la croissance une fourchette qui contient neuf mondes sur dix. Cette fourchette est-elle aussi large que ce que des pays comparables ont réellement connu sur cinq et dix ans ?

La France seule donne une quarantaine de fenêtres de cinq ans depuis 1980, qui se chevauchent. Le contrôle élargit donc l'échantillon à 21 économies avancées.

## Les données

Perspectives de l'économie mondiale du FMI, 21 pays, 1980 à 2025 : dette brute, solde public, taux de chômage, croissance en volume (https://www.imf.org/external/datamapper/api/v1/GGXWDG_NGDP et séries voisines, téléchargées le 30 décembre 2026). Les années postérieures à 2025 sont des prévisions et sont écartées. Cela donne 738 fenêtres de cinq ans et 633 de dix ans.

Base Jordà-Schularick-Taylor, version 6, 18 pays, 1950 à 2020 (https://www.macrohistory.net/app/download/9834512569/JSTdatasetR6.xlsx, même date), en recoupement sur une période plus longue.

## Quatre références

Chaque référence mesure la largeur de l'intervalle qui contient 90 % des variations observées. Elles vont de la plus large à la plus stricte.

1. État comparable : toutes les fenêtres, pondérées par leur ressemblance avec la France de 2026 (dette de 119,6 % du PIB, déficit de 5,4 %, chômage de 8,3 %), par un noyau gaussien sur les écarts réduits. La taille efficace de l'échantillon tombe à 334 fenêtres sur 738.
2. Effets fixes, 21 pays : ce qui reste une fois retirés l'état de départ (dette, déficit, chômage, croissance des trois dernières années) et la moyenne propre à chaque pays.
3. Effets fixes, 11 grands pays : le même calcul sans les petites économies ouvertes, dont l'Irlande et la Grèce.
4. France seule : les variations françaises brutes, sans correction.

Les fenêtres se chevauchent et les pays subissent les mêmes crises (2008, 2020). Les intervalles d'incertitude du fichier JSON viennent d'un rééchantillonnage par pays entier, qui conserve cette dépendance.

## Résultats

Largeur de l'intervalle à 90 %, modèle en moyenne des cinq candidats, après correction du chômage.

| Cinq ans | Modèle | France seule | 11 grands pays | 21 pays | État comparable |
|---|---|---|---|---|---|
| Dette (points de PIB) | 34,5 | 22,7 | 40,2 | 42,4 | 58,1 |
| Déficit (points de PIB) | 6,3 | 7,6 | 8,9 | 9,9 | 12,3 |
| Chômage (points) | 4,0 | 4,5 | 5,9 | 7,0 | 8,0 |
| Croissance moyenne (% par an) | 2,6 | 2,6 | 3,2 | 3,9 | 4,8 |

| Dix ans | Modèle | France seule | 11 grands pays | 21 pays | État comparable |
|---|---|---|---|---|---|
| Dette (points de PIB) | 68,4 | 24,0 | 50,4 | 57,9 | 101,1 |
| Déficit (points de PIB) | 7,7 | 6,4 | 8,4 | 9,7 | 13,3 |
| Chômage (points) | 5,8 | 5,1 | 6,1 | 7,6 | 12,3 |
| Croissance moyenne (% par an) | 1,9 | 1,7 | 2,0 | 2,4 | 4,2 |

La dette tient : à cinq ans, la fourchette du modèle se place entre la France seule et les grands pays, et elle rejoint la largeur des erreurs de prévision du FMI sur la France (36,4 points, `research/audit/finances-publiques.md`). À dix ans elle est plus large que les références strictes.

La croissance tient aussi, au niveau de la France seule et un peu sous les grands pays.

Le déficit est un peu étroit à cinq ans face au panel (6,3 contre 7,6 à 9,9). La dispersion des erreurs de prévision du FMI sur la France, biais retiré, vaut 6,1 points. Les deux repères ne concordent pas et le paramètre n'est pas modifié.

Le chômage était trop étroit : 3,7 points à cinq ans avant correction, sous les quatre références. L'aléa propre du chômage (`uSd`) valait 0,22 point par an. L'écart type résiduel de la loi d'Okun estimée sur la France vaut 0,47 point par an (`engine/calibration.json`), ce qui correspond à 0,41 avec la persistance de 0,5 du moteur. Le paramètre passe à 0,41. La fourchette passe de 3,7 à 4,0 points à cinq ans et de 5,6 à 5,8 à dix ans. Elle reste sous la référence française à cinq ans (4,5) : la persistance du chômage dans le moteur est sans doute trop faible, et ce point reste ouvert.

## Effet de la correction

Sur 20 000 mondes, aucune médiane ne bouge de plus de 1 % de la largeur de sa fourchette. Aucun classement par thème ni par critère seul ne change, en 2032 comme en 2037.

## Un écart de niveau, laissé tel quel

Le modèle est plus sombre que la référence « état comparable » sur le centre : la dette médiane monte de 10,8 points en cinq ans, contre 4,0 dans l'histoire des pays partis d'un état proche, et la croissance moyenne vaut 1,0 % par an contre 1,7 %. La référence historique couvre des décennies à croissance plus forte, et le centre du modèle suit les projections françaises de 2026 (COR, HCFP, Banque de France). L'écart est signalé sans correction.

## Limites

Un pays qui a sa propre monnaie ne réagit pas à une crise de dette comme un membre de la zone euro, et la pondération par ressemblance ne le voit pas. Les quatre références mesurent la variation observée, pas l'erreur d'une prévision : elles bornent la largeur attendue par le haut. Le test ne rejoue pas le modèle depuis une date passée, ce qui demanderait les projections officielles de l'époque pour chaque pays.
