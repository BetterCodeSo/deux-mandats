# Audit 3 : la neutralité de la page et les classements

Audit du 30 décembre 2026. Il répond à deux demandes : garantir qu'aucun candidat n'est mis en avant par les chiffres tant qu'aucune pondération n'est posée, et montrer sous quelles pondérations chaque candidat arrive premier, sans rien forcer. La page applique maintenant neuf règles d'affichage, contrôlées par 29 tests qu'elle peut relancer sur elle-même. Les classements n'existent que sous un barème écrit et restent repliés jusqu'à ce que le lecteur les ouvre.

## Ce que la première livraison laissait passer

- L'ordre des candidats était fixe, et le premier de la liste s'affichait à l'ouverture.
- Chaque tableau comparait les candidats à la « politique inchangée » (voir le premier audit).
- Trois indices composites portaient un sens souhaitable alors que leurs composantes relèvent de choix de position.
- Les fiches de l'accueil affichaient la fourchette de sondage de chaque candidat.
- Chaque candidat avait une couleur fixe, dont un vert et un rouge qui se lisent comme « sain » et « alerte » sur un graphique de dette.

## Les règles

1. L'ordre des candidats est tiré au sort à chaque visite (mélange de Fisher-Yates sur le générateur cryptographique du navigateur) et sert partout. L'avantage du premier nom d'une liste est mesuré sur des bulletins de vote réels (Miller et Krosnick, 1998 ; Ho et Imai, 2008).
2. Aucun candidat n'est présélectionné : celui qui s'affiche à l'ouverture est le premier du tirage.
3. Les fiches de l'accueil ne portent qu'un nom, un parti et un bouton : ni sondage, ni chiffre, ni résumé de programme.
4. Les couleurs suivent le rang du tirage. La palette de cinq teintes évite le vert et le rouge. Toutes paires comparées, elle reste au-dessus du plancher de séparation pour les trois formes de daltonisme, à condition que le nom figure à côté de la couleur, ce qui est le cas sur tous les graphiques.
5. Un candidat se compare aux quatre autres dans le même monde ou à la moyenne des cinq. Le tendanciel et le programme vide n'apparaissent que dans l'onglet Méthode.
6. Sans barème, aucune valeur n'est encadrée, triée ou désignée comme la meilleure.
7. Les classements calculés par la page sont repliés à l'ouverture. Une case n'est encadrée que dans un tableau dont chaque ligne est un barème, et seulement quand l'avance dépasse trois erreurs types.
8. Il n'existe ni barème « tous critères » ni probabilité d'être premier tous barèmes confondus.
9. Le moteur ne lit ni le nom ni le parti.

## Les contrôles

Le moteur passe onze tests d'invariance (`npm run audit:neutralite`) : un programme renommé donne les mêmes trajectoires monde par monde, échanger deux programmes échange les résultats, l'ordre de calcul et l'ordre des mesures ne changent rien, aucun nom de candidat ou de parti ne figure dans le code du moteur.

La page passe 29 contrôles, lancés par le bouton « Lancer le contrôle » de l'onglet Méthode ou par `window.deuxMandats.autotest()`. Ils relisent les listes, tableaux et fiches réellement affichés. Sur 20 000 tirages, le test du khi-deux ne rejette pas l'uniformité (16 degrés de liberté, seuil de 39,25 à 0,1 %) et chaque candidat sort premier dans 19 à 21 % des cas.

## Pourquoi pas de classement général

Un classement « tous critères, poids égaux » existait dans une version intermédiaire. Il a été retiré pour deux raisons.

Des poids égaux par critère ne sont pas une absence de pondération. Les thèmes comptent deux, trois ou cinq critères consensuels : le climat pesait 3/13 et les finances publiques 2/13, sans que personne l'ait décidé. Le manuel de l'OCDE et du Centre commun de recherche sur les indicateurs composites (2008) décrit ce défaut.

Le résultat dépendait aussi de la statistique retenue. À la note moyenne, le programme de Raphaël Glucksmann arrivait premier ; à la part des mondes en tête, celui de Jean-Luc Mélenchon passait devant (37 % contre 35 %).

Pour la même raison, la page ne publie pas de probabilité d'être premier « tous barèmes confondus » (méthode SMAA) : elle suppose une loi de probabilité sur les poids, donc une pondération cachée.

## Les critères et leurs sens

Vingt-quatre critères servent aux barèmes. Treize sont consensuels au sens de Stokes (1963) : tous les partis affichent le même but. Onze sont des critères de position.

Les classements calculés par la page n'utilisent un sens d'un critère de position que si au moins un des cinq programmes contient une mesure qui le vise. Deux sens ne remplissent pas la condition : des inégalités de revenus plus fortes et un effort de défense plus faible. Il reste 33 barèmes à un seul critère. Dans son propre barème, le lecteur garde tous les sens.

Chaque sens d'un critère de position est nommé dans les termes de ceux qui le défendent. L'indice de démocratie libérale en baisse s'écrit « dernier mot au suffrage », l'entente européenne en baisse « rapport de force avec l'Union européenne ».

L'influence et l'attractivité, deux indices composites du modèle, ne sont plus des critères : leurs poids internes seraient une pondération cachée dans tout barème qui les utilise. Elles restent affichées comme indicateurs.

## Qui arrive premier, et sous quel barème

Calcul sur 20 000 mondes. Les notes sont en écarts-types autour de la moyenne des cinq (normalisation de l'OCDE et du JRC). Une seconde normalisation, faite monde par monde, et une pondération de chaque monde par la probabilité de réélection ne changent le premier d'aucun barème thématique.

| Barème thématique (critères consensuels, poids égaux) | Premier en 2032 | Premier en 2037 |
|---|---|---|
| Économie (PIB par habitant, chômage, pouvoir d'achat) | Mélenchon, 55 % des mondes | Lisnard, 50 % |
| Finances publiques (déficit, dette) | Philippe, 32 % | Philippe, 46 % |
| Société (pauvreté, soins, école, logement, violences) | Mélenchon, 79 % | Mélenchon, 55 % |
| Climat et énergie (émissions, prix de l'électricité, électricité bas-carbone) | Mélenchon, 54 % | Mélenchon, 55 % |

Aucun barème thématique ne place premier le programme de Marine Le Pen ni celui de Raphaël Glucksmann. La page l'écrit sur leurs fiches et n'ajuste rien.

Pour chaque candidat, un programme linéaire cherche le barème qui maximise son avance moyenne sur son meilleur rival. La solution est exacte : si la marge optimale est négative, aucun barème de la famille ne le place premier. Elle est positive pour les cinq, dans les deux familles et aux deux horizons.

| Candidat | Barème le plus favorable en 2037, critères consensuels | Avance | En tête dans |
|---|---|---|---|
| Glucksmann | dette en baisse (55 %), électricité bas-carbone en hausse (45 %) | 0,31 | 61 % des mondes |
| Le Pen | prix de l'électricité en baisse (60 %), déficit en baisse (40 %) | 0,11 | 35 % |
| Lisnard | pouvoir d'achat en hausse (70 %), violences en baisse (30 %) | 0,21 | 59 % |
| Mélenchon | pauvreté en baisse | 0,53 | 87 % |
| Philippe | déficit en baisse (86 %), électricité bas-carbone en hausse (14 %) | 0,18 | 48 % |

| Candidat | Barème le plus favorable en 2037, tous sens admis | Avance | En tête dans |
|---|---|---|---|
| Glucksmann | soutien à l'Ukraine en hausse (67 %), titres de séjour en hausse (33 %) | 1,16 | 99 % |
| Le Pen | rapport de force avec l'Union européenne (95 %), aide au développement en baisse (5 %) | 1,41 | 96 % |
| Lisnard | effort de défense en hausse | 1,46 | 87 % |
| Mélenchon | aide au développement en hausse (85 %), soutien à l'Ukraine en baisse (15 %) | 1,64 | 82 % |
| Philippe | titres de séjour en baisse (66 %), sols préservés (34 %) | 0,79 | 72 % |

Les avances sur critères consensuels sont faibles : de 0,11 à 0,53 écart-type. Celle du programme de Marine Le Pen est la plus courte, et il n'est en tête que dans 35 % des mondes sous son meilleur barème consensuel. Les avances sur critères de position sont larges parce qu'elles mesurent ce que chaque programme revendique.

Chaque barème optimal peut être chargé dans la grille de la page (poids entiers de −2 à +2) pour vérification. Dans les dix cas de 2037, la grille arrondie donne le même premier.

## La lecture à froid

Un lecteur qui ne connaissait pas le projet a lu onze captures d'écran avec une question : un électeur pressé repart-il avec un gagnant sans avoir posé de barème ? Ses huit constats ont donné lieu aux corrections suivantes.

| Constat | Correction |
|---|---|
| Les tableaux de classements étaient visibles sous la mention « aucun barème posé », et la ligne « tous critères » se lisait comme un verdict | classements repliés par défaut, barème « tous critères » retiré |
| « Démocratie libérale, si l'on souhaite une baisse » et « Inégalités, si l'on souhaite une hausse » sonnaient comme une charge | sens nommés dans les termes de leurs défenseurs ; sens qu'aucun programme ne vise retirés |
| Dette consensuelle et inégalités de position : le partage semblait favoriser la rigueur | règle écrite dans la méthode, avec son fondement et sa limite |
| « Finit au-dessus » se lisait « gagne » | « la valeur dépasse celle de » |
| L'échelle de −2 à +2 n'était expliquée qu'après la grille | explication placée avant |
| Vert et rouge sur un graphique de dette | palette sans vert ni rouge, attribuée par le tirage |
| Les fourchettes de sondage classaient les candidats dès l'accueil, et les résumés de programme étaient de longueur et de contenu inégaux | retirés des fiches, visibles dans l'onglet Programmes |
| Formulations ambiguës (« programme linéaire », « le monde ouvert », « −0 ») | reformulées |

## Ce que la garantie ne couvre pas

- Le partage entre critères consensuels et critères de position reste un jugement du projet. Tenir la dette pour consensuelle et les inégalités pour un critère de position suit la distinction de Stokes et les programmes des cinq, qui annoncent tous une dette stabilisée ou un déficit réduit. Un lecteur peut le contester ; son propre barème n'est pas contraint.
- La liste des indicateurs est elle-même un choix. Le deuxième audit l'a confrontée à six cadres reconnus, sans prouver qu'elle est complète.
- Les contrôles de la page vérifient l'affichage. Ils ne disent rien de la justesse du modèle, que traitent les deux premiers audits.
- La lecture à froid a été faite par un agent d'intelligence artificielle, sur captures d'écran d'ordinateur. Aucun lecteur humain n'a relu la page, et la version pour téléphone n'a été contrôlée que sur la largeur de la mise en page.
- Sur 32 variantes d'hypothèses de structure, 11 changent le premier ou le dernier d'un indicateur (voir le premier audit). Un classement vaut pour un barème et pour le jeu d'hypothèses central.
