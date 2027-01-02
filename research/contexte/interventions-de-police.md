# Tués et blessés graves lors d'interventions de police

Note ajoutée le 2 janvier 2027, quand l'indicateur des violences a été scindé en deux. Elle fixe ce que l'indicateur `polv` mesure, d'où viennent ses paramètres et ce qu'il ne dit pas.

## Ce qui est mesuré

L'IGPN tient un recensement des particuliers gravement blessés (incapacité de neuf jours ou plus) ou décédés à l'occasion d'une mission de la police nationale. Le rapport 2024 donne la série révisée :

| Année | Déclarations | Décès | Blessés graves | Dont maintien de l'ordre et violences urbaines |
|---|---|---|---|---|
| 2022 | 111 | 38 | 73 | non relevé |
| 2023 | 140 | 36 | 104 | 43 |
| 2024 | 115 | 47 | 68 | 10 |

Le rapport 2022 donnait 37 décès et 79 blessés pour 2021. En 2024, 16 des 47 décès suivent l'usage d'une arme à feu par un policier, 9 un accident de la route, et 15 surviennent dans des locaux de police. Le recensement compte donc aussi des accidents et des malaises : il décrit les conséquences de l'action de police, sans dire si l'usage de la force était légitime, ce que l'IGPN rappelle elle-même. La gendarmerie publie ses chiffres à part (décès d'un tiers ayant donné lieu à une procédure judiciaire : 12 en 2022, 13 en 2023, 22 en 2024, rapport 2024 de l'IGGN). L'indicateur suit la seule police nationale.

Le modèle exprime la série en indice, 100 en 2026, faute de chiffre publié pour 2025 et 2026 à la date de cette note.

## Ce que disent les sources indépendantes

Le recensement de l'IGPN repose sur les déclarations des services de police eux-mêmes, et l'inspection appartient à l'institution qu'elle contrôle. Il ne peut pas servir seul. Trois autres sources le recoupent.

Basta! tient depuis 2014 une base des décès liés à une intervention de la police ou de la gendarmerie, construite à partir de la presse, des familles et des procédures. Elle compte 10 morts en 2010, 52 en 2021, 39 en 2022 et plus de 65 en 2024 (chiffres repris par Statista et par Politis en octobre 2025), dont 18 personnes tuées par balle en 2021 et 26 en 2022. Le total officiel de 2024, police et gendarmerie réunies (47 et 22), est du même ordre ; celui de 2022 (38 et 12) est au-dessus de la base. Les deux séries ne racontent pas la même évolution : la base indépendante monte depuis 2010, le recensement officiel est presque plat de 2021 à 2023.

Le Défenseur des droits, autorité indépendante, a reçu 2 455 réclamations sur la déontologie de la sécurité en 2022, la majorité sur l'action des forces de l'ordre, et son rapport 2025 cite l'usage excessif de la force comme premier motif. Ces réclamations couvrent des faits bien plus nombreux que les seuls blessés graves.

Pour les manifestations, le recensement du journaliste David Dufresne pendant le mouvement des Gilets jaunes comptait fin novembre 2019 deux décès, 316 blessures à la tête, 25 personnes éborgnées et 5 mains arrachées sur 861 signalements, quand le ministère de l'Intérieur publiait 2 448 à 2 549 manifestants blessés sans détail de gravité.

Conséquences pour le modèle. L'indicateur est un indice, donc un sous-enregistrement constant ne le déforme pas. Le désaccord sur la tendance, lui, compte : le paramètre `polv_trend` laisse la pente annuelle aller de -1 % à +4 % (centre +1 %), la même pour les cinq candidats. L'aléa annuel est porté à 10 %.

## Ce qui la fait bouger dans le modèle

Les mouvements de rue. En 2023, année de la réforme des retraites et des émeutes de l'été, 43 déclarations relèvent du maintien de l'ordre ou des violences urbaines, contre 10 en 2024, sur un socle d'une centaine. Le paramètre `polv_rue` vaut de 0,1 à 0,6 par unité de sévérité d'un mouvement (centre 0,3), l'année du mouvement seulement.

La doctrine. Le levier `proximity` à 1 (fin des unités d'intervention en manifestation, interdiction du LBD et du pistolet à impulsion, désescalade) baisse l'indice de 0 à 35 % (centre 15 %), en trois ans. La borne haute correspond à la part du maintien de l'ordre dans les déclarations d'une année agitée (43 sur 140) augmentée de celle du LBD dans les blessures (5 % en 2022, 9 % en 2021) ; la borne basse admet que la réforme ne change rien.

Les effectifs. Mille agents de plus ajoutent de 0 à 0,7 % (centre 0,3 %) : au plus la proportion des effectifs, autour de 150 000 policiers.

L'aléa annuel a un écart type de 10 %, inférieur à celui de la série officielle (13 % sur trois ans), dont une part vient des mouvements de rue que le modèle traite à part.

La présomption de légitime défense des forces de l'ordre appartient au scénario de référence (loi validée le 17 décembre 2026) : elle n'est un levier pour aucun candidat. Son effet sur les tirs est discuté. Roché, Le Derff et Varaine (Esprit, septembre 2022) mesurent cinq fois plus de tirs mortels sur des véhicules en mouvement entre 2012-2016 et 2017-2021, après la loi du 28 février 2017 ; la mission d'information de l'Assemblée nationale sur les refus d'obtempérer relève que le nombre de tirs baisse depuis 2017 et que la hausse avait commencé avant.

## Limites

Trois années de série révisée ne suffisent pas à estimer une élasticité : les fourchettes sont larges à dessein et incluent l'absence d'effet. L'indicateur ne couvre ni la gendarmerie, ni les blessures de moins de neuf jours d'incapacité, ni les contrôles d'identité, ni les violences subies par les policiers (1 528 blessés dans la police nationale pendant le mouvement des Gilets jaunes, selon une réponse ministérielle).

## Sources

- Basta!, base des décès liés à une intervention des forces de l'ordre, chiffres repris par Statista : https://fr.statista.com/statistiques/1396092/nombre-annuel-morts-liees-intervention-police-france et par Politis, 27 juin 2023 et octobre 2025 : https://www.politis.fr/articles/2023/06/morts-suite-a-un-tir-policier-des-chiffres-records-en-2021-et-2022/ et https://www.politis.fr/articles/2025/10/depuis-zyed-et-bouna-la-police-tue-toujours-plus/ (résumés lus le 2 janvier 2027 ; la base elle-même n'a pas été ouverte).
- Défenseur des droits, rapports annuels 2022 et 2025 : https://www.vie-publique.fr/rapport/289053-le-defenseur-des-droits-rapport-annuel-d-activite-2022 et https://www.vie-publique.fr/rapport/302762-defenseur-des-droits-rapport-annuel-d-activite-2025 (résumés lus le 2 janvier 2027).
- David Dufresne, « Allô Place Beauvau », bilan cité par Reporters sans frontières et Le Temps : https://rsf.org/fr/actualites/six-mois-de-manifestations-gilets-jaunes-et-de-violences-policieres-au-moins-54-journalistes-blesses (résumé lu le 2 janvier 2027).
- Réponses ministérielles sur les blessés du mouvement des Gilets jaunes : https://www.assemblee-nationale.fr/dyn/15/questions/QANR5L15QE18161.pdf (résumé lu le 2 janvier 2027).

- IGPN, rapport annuel 2024, partie IV, pages 60 et 61 : https://www.vie-publique.fr/files/rapport/pdf/300479.pdf (consulté le 2 janvier 2027).
- IGPN, rapport annuel 2022 : https://www.vie-publique.fr/files/rapport/pdf/291187.pdf (consulté le 2 janvier 2027).
- IGGN, rapport annuel 2024 : https://www.vie-publique.fr/files/rapport/pdf/300368.pdf (consulté le 2 janvier 2027).
- Roché, Le Derff et Varaine, « Homicides policiers et refus d'obtempérer », Esprit, septembre 2022 : https://halshs.archives-ouvertes.fr/halshs-03930552v1 (résumé lu le 2 janvier 2027, article non relu en entier).
- Assemblée nationale, mission d'information sur les refus d'obtempérer, dossier de presse : https://www.assemblee-nationale.fr/dyn/contenu/telechargement/832518/file/DP%20final_refus%20d%27obtemp%C3%A9rer.pdf (résumé lu le 2 janvier 2027).
