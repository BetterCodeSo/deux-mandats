# Jean-Luc Mélenchon : notes sur le programme 2027

État des sources au 29 décembre 2026. Les données exploitables sont dans `melenchon.json` (71 mesures). Les pages enregistrées sont dans `research/raw/melenchon/`.

## Statut

Candidature annoncée le 3 mai 2026 au journal de 20 heures de TF1. La campagne revendique 550 000 parrainages citoyens, sans valeur légale. Pour les 500 présentations d'élus, Parlons politique parle de 200 à 250 promesses et Ouest-France confirme que le compte n'y est pas. Le recueil officiel doit s'ouvrir au plus tard le 31 janvier 2027. NosParlementaires donne un premier tour le 11 avril et un second le 25 avril ; le dossier bancaire de LFI, d'octobre, porte encore les dates du 18 avril et du 2 mai.

Les Écologistes ont ratifié un accord de coalition le 13 décembre, à 67 %. Génération·s, L'Après et neuf des dix-sept députés du groupe GDR soutiennent aussi le candidat. Fabien Roussel se maintient. François Ruffin s'est retiré le 21 novembre sans consigne de vote. Le PS refuse une alliance à la présidentielle. Aucun nom de Premier ministre n'est annoncé.

## Hiérarchie des textes

1. L'Avenir en commun, édition 2027 (6 novembre 2026). C'est la base des mesures notées « ferme ».
2. Le contre-budget du 14 octobre 2026, seul texte chiffré : 106,4 Md€ de recettes, 81,7 Md€ de dépenses, déficit à 5 % du PIB en 2027. Il ne couvre qu'une année.
3. L'accord avec Les Écologistes, postérieur au livre et plus prudent sur trois points : sortie « graduelle » de l'OTAN avec vote de l'Assemblée, poursuite des livraisons d'armes à l'Ukraine, dérogations européennes temporaires.
4. Les plans thématiques et d'investissement publiés sur le site de campagne.

Pour le modèle, deux variantes méritent d'être testées : application du livre, ou application de l'accord de coalition.

## Chiffrages

Les montants annoncés dans le JSON pour les lignes du contre-budget totalisent exactement 81,7 et 106,4 Md€. Les parts de l'État dans les plans automobile et bâtiment sont à part et recoupent en partie les 10 Md€ du plan climat. Il ne faut pas les additionner.

Convention : un `net_cost_bn_eur_per_year` négatif est une recette. Quand une fourchette existait sans valeur centrale, le milieu a été calculé ici et la note le dit.

| Mesure | Candidat | Tiers |
| --- | --- | --- |
| Retour à 62 ans | 9 | 10,4 en 2035 (Cour des comptes) |
| Retraite à 60 ans, 40 annuités | non publié | 36 à 112,8 (Montaigne, 2022), 49 à 67 (Montaigne, 2024), 68,8 brut (iFRAP, 2024) |
| Taxe Zucman | 15 | 2 à 3 (Levy), 5 (sept économistes), 7,2 (France Budget), 19,4 (Zucman) |
| ISF climatique | 10 | 3,5 (Montaigne, 2022), 8,2 (France Budget) |
| Suppression de la flat tax | 9 | 1 à 2,1 |
| Successions | 20 | 9 (Montaigne) |
| Point d'indice, +10 % | 17 | 15 à 24 (ministère) |
| Cantine gratuite | 3,6 | 7 à 9 (HCFEA) |

Montants en milliards d'euros par an. Les références de 2022 et de 2024 portent sur des programmes voisins et n'ont pas été actualisées.

Aucun organisme établi n'a chiffré le programme 2027. L'Institut Montaigne et LFI annoncent chacun un chiffrage pour le premier trimestre 2027. Le simulateur France Budget projette pour 2032 un déficit de 8,9 % du PIB, une dette de 141 % et un chômage de 7,2 %. Son auteur et sa méthode n'ont pas été vérifiés, et il laisse de côté les mesures sans montant (100 % Sécu, impôt à 14 tranches, pension minimale). Son coût de 9,5 Md€ pour tout le volet retraites est très inférieur à celui des autres tiers.

Sur l'emploi, le SMIC à 1 700 euros net détruirait plus de 230 000 postes selon le ministre du Travail. Éric Heyer (OFCE) arrive à 34 500 si les allègements restent indexés, et à 217 500 sinon. Le contre-budget ne dit pas si les allègements suivraient le SMIC. Le coût « marginal » annoncé suppose leur gel, d'après Bourse en direct, donc le cas le moins favorable à l'emploi chez Éric Heyer. Ce rapprochement est une déduction de cette note.

## Obstacles

- Constituante : le candidat veut passer par l'article 11. Dominique Rousseau et Jean-Philippe Derosier contestaient cette voie dès 2017. Le candidat répond que l'article 89 ne lie pas le pouvoir constituant.
- Patrimoine : impôt plancher et héritage maximal sont exposés à une censure pour caractère confiscatoire (appréciation de cette note).
- Europe : le financement monétaire se heurte à l'article 123 du traité, le contrôle des capitaux à l'article 63, les droits de douane nationaux à la compétence exclusive de l'Union.
- Parlement : le Sénat reste à droite.

## Assemblée et second tour

Si Mélenchon est élu, Le Millénaire donne à la gauche 290 sièges en valeur centrale et 51 % de chances de majorité absolue. Ce bloc inclut le PS. Face à Marine Le Pen, les sondages de décembre donnent au candidat de 32 à 36 %. Face à Édouard Philippe, YouGov le place à 38 % le 15 décembre.

## Points incertains

- Dissuasion nucléaire : le livre demande un désarmement multilatéral et ne prend pas position sur le maintien de la force française. L'Hémicycle lui prête son maintien national. Un résumé de recherche lui attribuait un budget de 2,5 % du PIB et 20 frégates : aucune source primaire ne le confirme, l'information est écartée.
- Le chiffre de 160 000 enseignants vient de L'Hémicycle seul.
- Les chiffres repris par Bourse en direct (auteur individuel) et Atelier insoumis (site militant) sont de seconde main.
- La note du gouvernement sur le SMIC n'a pas été transmise à la presse.
- Mesures du livre laissées hors du JSON pour tenir le format : désert médical, pôle public du médicament, places d'EHPAD, régulation carcérale, écart de salaire de 1 à 20, pesticides, règle verte, concentration des médias, vols intérieurs, premières quantités d'énergie gratuites, droits des salariés dans les conseils, financement des retraites par la cotisation.

## Sources principales

- Livre : https://melenchon2027.fr/programme/livre/
- Contre-budget : https://melenchon2027.fr/wp-content/uploads/2026/10/Comment-nous-allons-remettre-de-l-ordre-dans-les-comptes-publics.pdf
- Pôle public bancaire : https://melenchon2027.fr/wp-content/uploads/2026/10/DP-POLE-PUBLIC-BANCAIRE_ST.pdf
- Accords de coalition : https://melenchon2027.fr/programme/les-accords-de-coalition/
- LCP, contre-budget : https://lcp.fr/actualites/contre-budget-lfi-propose-1064-milliards-d-euros-de-recettes-supplementaires-et-817
- Institut Montaigne, 2022 : https://www.institutmontaigne.org/presidentielle-2022/candidats/jean-luc-melenchon/
- iFRAP, 2024 : https://www.ifrap.org/budget-et-fiscalite/le-vrai-cout-du-programme-du-nouveau-front-populaire
- Carriva, retraites : https://carriva.fr/blog/programme-retraite-melenchon-lfi-2027
- Bourse en direct : https://bourseendirect.com/mag/contre-budget-lfi-2027-106-milliards-recettes-verification
- Atelier insoumis : https://atelier-insoumis.fr/blog/chiffrage-programme-lfi-2027/
- France Budget : https://francebudget.fr/scenarios/lfi-2027
- franceinfo, SMIC : https://www.franceinfo.fr/vrai-ou-fake/vrai-ou-faux-une-hausse-du-smic-a-1-700-euros-entrainerait-elle-la-destruction-de-230-000-emplois-comme-l-affirme-le-gouvernement_8274335.html
- Vert, accord de coalition : https://vert.eco/politique/guerre-en-ukraine-climat-ce-que-contient-laccord-entre-les-ecologistes-et-la-france-insoumise-pour-la-presidentielle/
- Public Sénat, Constituante (2017) : https://www.publicsenat.fr/actualites/politique/l-assemblee-constituante-voulue-par-jean-luc-melenchon-est-elle-possible-58777
- Le Millénaire : https://forecast.lemillenaire.org/france/legislatives/2027/
- Duels : https://votons-2027.fr/sondages/second-tour et https://sondax.fr/second-tour/le-pen-melenchon.html
- CNews, ralliements : https://www.cnews.fr/france/2026-12-15/presidentielle-2027-ambiguite-jeu-de-dupes-resignation-cette-gauche-qui-rallie
- France 24, retrait de François Ruffin : https://www.france24.com/fr/france/20261121-pr%C3%A9sidentielle-prenant-acte-de-l-impasse-de-sa-campagne-fran%C3%A7ois-ruffin-retire-sa-candidature
- Parrainages : https://nosparlementaires.fr/actualites/parrainages-presidentielle-2027-qui-peut-signer-date-limite et https://www.parlons-politique.fr/elections/presidentielle-2027-pourquoi-lacces-au-bulletin-de-vote-depend-encore-des-signatures-delus-locaux_26444/
