# Game Mode : combats avec un ensemble de règles

Certains ensembles de règles, comme 5e (SRD 5.1), mènent une bataille entière selon leurs propres règles au lieu de prêter quelques nombres au combat de Marinara. Ce guide montre à quoi ressemble un tel combat et comment jouer ton tour. Pour les parties utilisant les règles propres à Marinara, voir [Game Mode : combat](combat.md). Pour choisir un ensemble de règles, voir [Jouer avec un ensemble de règles](rulesets.md).

Tu ne déclenches pas ces combats. Le Game Master (GM, le maître du jeu) en déclenche un quand l'histoire le demande, comme dans toute partie. Marinara le construit à partir des fiches de l'équipe et des créatures de l'ensemble de règles, ou à partir d'adversaires que le GM décrit dans les termes de l'ensemble de règles.

## L'écran de combat

L'écran est celui de l'ensemble de règles :

- **Le menu** présente les attaques et les capacités de ton personnage. Chacune indique ce qu'elle dépense dans l'économie d'actions de l'ensemble de règles (ce que tu peux faire à chaque tour) et dans ses réserves (des stocks comme les emplacements de sorts).
- **Le panneau en dessous** affiche l'ordre des tours, le round, les états de chacun sous les noms de l'ensemble de règles et ce qui reste de chaque budget.
- **Le journal** affiche le vrai calcul, par exemple "Juno attacks Rust jackal with Road axe: 8 (5 + 3) + 3 = 11 against Guard 6, a hit."

Chaque action est écrite dans la feuille de personnage dès qu'elle aboutit. Fermer l'onglet en plein combat ne fait rien perdre, et le GM est ensuite informé que les chiffres sont réglés.

Pour examiner une action sans l'utiliser, passe le pointeur dessus ou appuie sur <kbd>Tab</kbd> pour lui donner le focus. Sur téléphone, touche **Inspect action** à côté. Les détails montrent la description et les effets possibles fournis par l'ensemble de règles. Appuie sur <kbd>Esc</kbd> ou touche à l'extérieur pour les fermer.

## Jouer ton tour

1. Lis le journal et le panneau pour connaître le round, l'ordre et tes budgets.
2. Choisis une attaque ou une capacité dans le menu.
3. Si elle a besoin d'une cible, choisis-en une dans la liste. Sur un champ de bataille, tu peux aussi cliquer sur une cible sur le plateau.
4. Lis la ligne du journal pour voir ce qui s'est passé.
5. Quand il ne reste rien à faire, ou si tu veux passer, choisis **Pass** (passer).

Si tu ne peux pas agir, une action peut manquer volontairement dans le menu. Vérifie ces points :

- Elle coûte plus que ce qu'il te reste. Regarde les budgets (ce qui reste de chaque réserve et de chaque action) dans le panneau.
- Elle dépasse une limite par tour sur une ressource. Elle est de nouveau proposée à ton prochain tour.
- C'est un moyen de te libérer, qui n'apparaît que tant que quelque chose te retient.
- Elle a besoin d'une cible et personne n'est à portée. Le menu indique **Nobody is in reach. Move closer.** Voir [Sur un champ de bataille](#on-a-battlefield).

Le menu regroupe ses choix sous ces titres, quand l'ensemble de règles les a :

| Groupe | Ce qu'il contient |
| --- | --- |
| **Attacks**, **Abilities**, **Items** | Tes attaques, tes capacités et tes objets. |
| **Standard actions** | Les actions courantes de l'ensemble de règles. |
| **Stat block actions** | Les actions que liste le bloc de statistiques d'une créature. |
| **Contests** | Les saisies, les bousculades et les libérations (voir [Confrontations](#contests)). |
| **Movement** | La marche sur un champ de bataille (voir [Sur un champ de bataille](#on-a-battlefield)). |
| **Spend symbols** | Ce que les symboles restants permettent d'obtenir, dans un ensemble de règles à dés à symboles. |
| **Reload**, **Switches** | Le rechargement, et les interrupteurs que définit l'ensemble de règles. |
| **End of turn** | La fin de ton tour. |

## Ce qu'un tour peut contenir

L'ensemble de règles décide de ce qu'un tour contient.

- Un coup peut infliger plusieurs types de dégâts. Chaque partie est lancée, résistée et soumise à un jet de sauvegarde séparément, mais le tout reste un seul coup.
- Dépenser une action peut acheter plusieurs attaques. Tant qu'il en reste, le menu les propose gratuitement et indique combien tu en as en main : tu peux frapper de nouveau, utiliser autre chose ou marcher entre elles.
- Une capacité peut ne rien coûter, te donner une seconde action pour ce tour seulement, ou te permettre de sprinter, de te désengager ou de te cacher avec une plus petite part de ton tour.
- Ce que ton personnage fait toujours, comme des dégâts supplémentaires au premier coup qui porte d'un tour, s'ajoute de lui-même et apparaît dans le journal.

## États

Un état est un effet durable sur un combattant. Selon l'ensemble de règles, il peut rendre tes jets de sauvegarde (les jets pour résister à un effet) plus difficiles ou plus faciles, réduire de moitié tous les types de dégâts, t'empêcher de t'en prendre à celui qui te l'a infligé ou de t'approcher de lui, ou prendre fin quand celui-ci tombe. Il peut aussi modifier un nombre : s'ajouter à ta défense, ajouter ou retirer des dés à tes attaques, tes jets de sauvegarde et tes confrontations, ou te ralentir. Le journal montre chacun à côté du jet qu'il a modifié, et les chances affichées dans le menu en tiennent compte. Certains durent jusqu'au début de ton prochain tour, ou seulement jusqu'à la prochaine attaque ou sauvegarde à laquelle ils s'appliquent. Un ensemble de règles peut aussi compter quelque chose comme l'épuisement sur une piste de ta fiche, de sorte que chaque niveau aggrave un peu les choses tant qu'il dure.

## Quand un personnage tombe

Certains ensembles de règles comptent l'agonie avec un seul nombre qui monte et descend, au lieu de jets qui s'accumulent en réussites et en échecs. La carte de statut affiche le compteur avec son libellé et une rangée de points, un par étape vers la mort, remplis jusqu'au niveau actuel du personnage. Dans l'ordre des tours, la ligne du personnage l'indique aussi, et les points apparaissent quand tu l'ouvres. Un lecteur d'écran dit "Agonie 2 sur 4", et le journal utilise les mêmes mots. Les noms viennent de l'ensemble de règles, tout comme les libellés d'un personnage déjà blessé (blessé) ou frappé d'une condamnation (condamné). Chacun ne s'affiche que s'il est supérieur à 0.

- **Tomber.** À 0 point de vie, le personnage commence à agoniser au nombre fixé par l'ensemble de règles, par exemple 1, ou un nombre supérieur comme 2 après un coup critique. Le compteur de blessures s'y ajoute : un personnage qui a déjà agonisé tombe donc plus bas la fois suivante. La plupart des ensembles rendent aussi le personnage inconscient et déplacent son tour juste avant celui pendant lequel il est tombé. La puissance d'un coup ne tue jamais à elle seule avec cette règle : le personnage meurt quand le compteur atteint sa limite.
- **Le test de rétablissement.** Au début du tour du personnage agonisant, Marinara lance un test sans modificateur contre un nombre qui augmente avec le compteur. Tu ne le lances pas et tu ne peux pas le sauter. Une réussite diminue le compteur et une réussite critique le diminue de 2. Un échec l'augmente et un échec critique l'augmente de 2. Le résultat est critique si l'écart atteint au moins 10 dans un sens ou dans l'autre. Quelle que soit la marge, la face maximale du dé améliore ensuite le résultat d'un degré et la face minimale le dégrade d'un degré. Le journal indique le jet, le nombre à atteindre et le changement : "Test de rétablissement de Mira : 15 contre 12, réussite. Agonie de 2 à 1."
- **Subir des dégâts à terre.** Chaque coup augmente le compteur selon l'ensemble de règles, et un coup critique peut l'augmenter davantage.
- **Atteindre 0.** Si le compteur descend à 0, le personnage cesse d'agoniser et son compteur de blessures augmente de 1, mais il reste à terre à 0 point de vie et ne fait plus de tests. Un allié peut encore le soigner, et un coup relance l'agonie.
- **Recevoir des soins.** Des soins qui ramènent au-dessus de 0 point de vie réveillent le personnage, qui agit à son prochain tour. S'il agonisait encore, l'agonie prend fin et son compteur de blessures augmente de 1, sauf si l'ensemble de règles précise que ce soin ne l'augmente pas. Un personnage déjà stable garde les blessures reçues quand le compteur a atteint 0.
- **Mourir.** Quand le compteur atteint la limite de l'ensemble de règles, le personnage meurt. Le compteur de condamnation abaisse cette limite.
- **Échapper à la mort.** Un ensemble de règles peut permettre à des points, comme les points d'héroïsme, de sauver un personnage. Marinara les dépense alors tous automatiquement au moment où le compteur tuerait, sans te demander d'abord. Le personnage cesse d'agoniser et reste stable à 0 point de vie, sans augmentation des blessures. Le journal indique la dépense. Sans points restants, le personnage meurt. Ces points n'aident pas quand la condamnation abaisse la limite jusqu'au niveau actuel du personnage, ni contre un effet qui tue sur le coup.
- **Premiers secours.** Un ensemble de règles peut proposer une action de premiers secours à quelqu'un à côté d'un personnage agonisant. Le nombre à atteindre augmente à mesure qu'il approche de la mort. Une réussite le stabilise, et un échec critique peut le rapprocher de la mort d'un cran.
- **Plus personne debout.** Le combat est perdu quand personne dans ton groupe n'est debout, même si quelqu'un agonise encore. Il continue seulement si un personnage agonisant régénère sa santé et peut ainsi se relever.

La santé, les dégâts et les compteurs sont écrits sur la fiche à chaque changement, comme le reste du combat. Ce que ton ensemble de règles laisse au Game Master, comme mettre fin aux blessures par un traitement ou du repos, reste de son ressort.

## Ensembles avec réserves de dés

Un ensemble de règles dont les tests lancent une poignée de dés et comptent ceux qui atteignent une cible combat de la même façon.

- **Attaques.** Une attaque lance ta réserve et doit obtenir un certain nombre de succès pour porter, jamais moins d'un. Chaque succès au-delà ajoute un dé aux dégâts. Les dégâts sont aussi lancés sous forme de dés.
- **Absorption.** La cible peut absorber une partie des dégâts selon le type de dégâts. L'absorption est une défense qui soit lance des dés qui en retirent chacun un, soit retire des dés avant que les dégâts soient lancés. Ce qui reste marque ses blessures.
- **Pénalités et états.** Ta pénalité de blessures retire des dés de tes réserves comme de tes tests, et un état ajoute ou retire des dés. Les jets de sauvegarde et les confrontations sont aussi des réserves.
- **Le journal** indique combien de dés ont été lancés, ce qu'ils devaient atteindre, combien de succès ils ont obtenus et ce que l'absorption a retiré.
- **Initiative et limites.** Un tel ensemble de règles peut relancer l'initiative à chaque round, et limiter la quantité d'une ressource que tu dépenses en un tour.

Certains ensembles à réserves gardent l'initiative comme un seul nombre valable pour tout le combat, que les attaques font bouger. Tu choisis comment mener chaque attaque : prendre pour toi une partie du nombre de ta cible au lieu de la blesser, ou dépenser ton propre nombre comme dés de dégâts. Une attaque qui dépense et qui touche réinitialise ton nombre. Une attaque qui rate t'en coûte autant que le prévoit l'ensemble de règles. Celui qui tombe au seuil d'effondrement de l'ensemble de règles (sa propre limite basse pour ce nombre) s'est effondré et ne peut plus dépenser tant qu'il n'a pas récupéré. L'ordre suit les nombres à chaque round, et le nombre de chacun s'affiche à côté de sa santé.

Un ensemble de règles qui lance des dés à symboles narratifs, comme un système de type Genesys, les utilise aussi pour combattre. Une attaque lance tes dés contre les dés de difficulté de la cible, les symboles s'annulent comme lors d'un test et ce qui reste décide si elle porte. L'ensemble de règles indique ce que les symboles restants permettent d'obtenir : le GM n'a donc jamais à en décider.

## Confrontations

Un ensemble de règles peut permettre à n'importe qui dans un combat de lancer une confrontation : un jet contre un adversaire. Tu peux saisir quelqu'un, le renverser ou le repousser, ou te libérer d'une prise. Dans la plupart des confrontations, les deux camps lancent les dés et ajoutent leur propre nombre, et le total le plus élevé l'emporte. Dans d'autres, toi seul lances les dés, contre un nombre fixe ou tiré de la sauvegarde ou de la compétence de ton adversaire. Le menu affiche tes chances de gagner avant que tu choisisses.

- Réussir une saisie immobilise ton adversaire jusqu'à ce qu'il se libère ou que tu tombes. Échouer n'a généralement aucun effet.
- Dans un ensemble de règles avec des réussites et des échecs critiques, une confrontation peut avoir plus d'effet sur une réussite critique. Un échec critique peut aussi te coûter, par exemple en te renversant.
- Se libérer n'apparaît dans le menu que tant que quelque chose te retient, et seulement contre celui qui te retient.
- Une poussée ne déplace quelqu'un que sur un champ de bataille, et s'arrête aux murs et à quiconque se trouve sur le chemin.

## Répondre à l'action de quelqu'un d'autre

Certaines capacités répondent à l'action d'un autre combattant au lieu d'être utilisées pendant ton propre tour. Le combat se met en pause et le menu propose ta réponse à côté de **Pass** quand :

- un adversaire s'apprête à utiliser quelque chose,
- quelque chose te vise,
- une attaque vient de te toucher, ou
- quelque chose vient de te blesser,

et que tu disposes d'une réponse pour ce moment. Après un coup, le journal indique ce que l'attaque a obtenu et contre quelle valeur, pour que tu voies si une réponse comme Shield la transformerait en échec. Si tu la prends, le même jet est vérifié de nouveau et le journal indique s'il porte toujours.

Les adversaires peuvent aussi répondre, avec leur propre parade. Un contre peut arrêter la capacité d'un adversaire avant qu'elle ait lieu, quelle que soit sa cible, tant que l'adversaire est à portée du contre. Un ensemble de règles peut préciser qu'il ne répond qu'à certains types de capacités, comme les sorts. Ce que coûtait la capacité arrêtée est quand même dépensé, et rien ne peut répondre à un contre.

## Sur un champ de bataille

Un ensemble de règles peut définir ce que vaut une case d'un champ de bataille dans sa propre distance, en pieds, en pas ou dans sa propre unité. S'il le fait et que le réglage **Combat Preference** (préférence de combat) de ta partie est sur **Tactical** (tactique), le combat se déroule sur un champ de bataille : les mêmes plateaux (générés ou faits à la main pour le lieu), terrains et déploiements que les [batailles Tactical](combat.md#tactical-battles-and-terrain) propres à Marinara. Un ensemble de règles sans distance, ou une partie réglée sur **Turn-Based** (tour par tour), combat sans positions, et chacun peut cibler n'importe qui.

Sur le champ de bataille, les nombres de l'ensemble de règles déterminent tout :

- La distance qu'un tour permet de parcourir vient de la règle de mouvement de l'ensemble de règles ou de la vitesse de la créature.
- La portée d'une arme, au contact ou à distance, vient de ses propres lignes.
- La zone d'une capacité devient une véritable explosion, un cône ou une ligne, et un mur bloque un tir.
- Se tenir derrière quelque chose ajoute ce que l'ensemble de règles prévoit pour le couvert.
- Sortir de la portée de quelqu'un lui permet de te frapper quand l'ensemble de règles dit qu'une telle attaque coûte quelque chose.
- Le mouvement suit huit directions à une case chacune, comme sur les grilles de jeu sur table. Ce n'est pas le modèle à quatre directions des batailles Tactical propres à Marinara.

Utiliser le plateau :

1. Chaque case est un bouton à part entière. Utilise le pointeur ou les flèches du clavier. Chaque case indique ce qu'elle est, qui s'y tient et ce qu'il en coûte d'y aller.
2. Choisis **Move** (se déplacer). Les cases que tu peux atteindre s'éclairent avec leur coût dans l'unité de l'ensemble de règles. Le chemin se dessine quand tu passes le pointeur sur une case ou que tu lui donnes le focus. L'ambre marque une case dont le chemin provoquerait une attaque de quelqu'un, et les personnes concernées sont nommées sous le plateau.
3. Choisis quelque chose qui a besoin d'une cible. Les cibles valides s'éclairent, et tu peux cliquer dessus sur le plateau ou dans la liste.
4. Pour une capacité de zone, vise une case. Les cases que tu peux viser sont éclairées, et celle sous ton pointeur indique qui elle toucherait, alliés compris.
5. Appuie sur <kbd>Esc</kbd> pour abandonner un choix inachevé et ramener le clavier sur le menu.

Tu peux dépenser ton déplacement avant et après une action. Le menu revient avec ce qu'il reste, et le panneau l'affiche sous **Movement** dans l'unité de l'ensemble de règles.

Certains ensembles de règles font payer une action pour marcher. Ton tour commence alors sans déplacement, et chaque case indique son coût, par exemple "1 action". Un seul **Move** peut acheter plusieurs fois ta vitesse complète, et le journal indique combien d'actions il a dépensées. La distance achetée et inutilisée est perdue dès que tu fais autre chose qui coûte l'une de ces actions : utilise-la avant de frapper, ou marche en dernier.

Un ensemble de règles peut exploiter davantage le champ de bataille : un couvert gradué jusqu'au couvert aux trois quarts, des hauteurs qui modifient les attaques et les chutes, des créatures qui volent, nagent, grimpent ou creusent, **Hide** (se cacher) et **Search** (fouiller) dans le menu, et une pause qui demande à un adversaire s'il veut frapper quand quelqu'un se dégage de lui. Ce qu'un combat utilise parmi ces éléments dépend de l'ensemble de règles. Un ensemble de règles peut aussi permettre à une créature de se faufiler dans un espace plus petit, de monter une monture ou de traîner quelqu'un qu'elle tient. Le vol au-dessus des obstacles n'est pas encore implémenté : une créature volante se déplace comme n'importe qui d'autre.

## Guides associés

- [Game Mode : jouer avec un ensemble de règles](rulesets.md)
- [Game Mode : le combat](combat.md)
- [Game Mode : les dés et les tests de compétence](dice-and-skill-checks.md)
- [Écrire des ensembles de règles de Game Mode](../extending/writing-rulesets.md)
