# Emplois du temps des personnages et messages autonomes

Les messages autonomes sont des messages qu'un personnage t'envoie en premier, après que tu es resté silencieux un moment. Un emploi du temps est le plan hebdomadaire d'un personnage, qui lui donne l'air d'être éveillé, occupé ou endormi à différents moments. Les deux ne fonctionnent qu'en mode Conversation.

Les emplois du temps sont facultatifs. Quand ils sont désactivés, les personnages te contactent quand même selon leur sociabilité (la fréquence à laquelle un personnage lance une conversation) et ta présence.

Voici combien de temps dure "un moment" :

- **Avec un emploi du temps :** le délai propre au personnage dans son emploi du temps, soit 2 heures sauf indication contraire (trois fois plus quand le personnage est occupé).
- **Sans emploi du temps :** d'environ 30 minutes pour un personnage très bavard à 6 heures pour un personnage discret (une sociabilité de 50 donne environ 3 heures d'attente). Quand ta présence est **Inactif**, l'attente est plus courte : de 10 minutes à 3 heures.

Aller à : [Activer les emplois du temps](#turn-on-schedules) si tu veux seulement un emploi du temps.

## Activer les messages autonomes

**Avant de commencer :** ouvre un chat Conversation. Les nouveaux chats démarrent avec cette option activée (voir [Mode Conversation : premiers pas](getting-started.md)).

1. Ouvre **Réglages du chat** dans le chat.
2. Trouve la section **Messagerie autonome** (messages autonomes).
3. Active **Messages autonomes**.

Si ça n'a pas marché : les personnages restent silencieux tant que ta présence est **Do Not Disturb** (voir [Ton statut de présence](getting-started.md#your-presence-status)).

### Définir la limite de check-ins

Dans **Réglages du chat → Messagerie autonome**, **Plafond de prises de contact du chat** limite le nombre de prises de contact que les personnages peuvent envoyer par jour dans ce chat.

- **Default chat ceiling (talkativeness-based)** prend la limite de la sociabilité de chaque personnage (tableau ci-dessous).
- **Numeric value** affiche un champ numérique. Saisis un nombre entier de 1 ou plus. Les nombres élevés peuvent signifier beaucoup de requêtes au modèle et de notifications.

Un personnage peut aussi avoir sa propre **Daily safety limit** (définie dans son emploi du temps). La limite d'un personnage fonctionne ainsi :

- Si le plafond du chat est sur **Numeric value** et qu'une **Daily safety limit** est définie, le nombre le plus bas gagne.
- Si un seul des deux est défini, ce nombre s'applique, même s'il est plus haut que le nombre de sociabilité ci-dessous.
- Si aucun n'est défini, le nombre vient de la sociabilité du personnage.

| Sociabilité du personnage | Check-ins par jour |
| --- | --- |
| 80 ou plus | 8 |
| 60 à 79 | 6 |
| 40 à 59 | 5 |
| 20 à 39 | 3 |
| moins de 20 | 2 |

## Activer les emplois du temps

**Avant de commencer :** active **Messages autonomes**.

1. Dans **Réglages du chat → Messagerie autonome**, active **Emplois du temps**. Les emplois du temps existants apparaissent tout de suite.
2. Choisis ton fuseau horaire dans le champ en dessous.
3. Clique sur **Generate** pour créer des emplois du temps pour les personnages qui n'en ont pas. Le bouton affiche **Regenerate** une fois que des emplois du temps existent.
4. Attends la fin. Une liste **Edit schedules** apparaît alors, avec une ligne par personnage. Une ligne indique combien de jours sont remplis (par exemple **3 days scheduled**) ou **Create schedule**. La liste s'affiche seulement une fois que des emplois du temps existent.
5. Clique sur la ligne d'un personnage pour ouvrir son éditeur d'emploi du temps (section suivante).

Un emploi du temps appartient au personnage et sert dans chaque chat Conversation. Désactiver **Schedules** dans un chat le garde désactivé là et garde l'emploi du temps.

Chaque demande d'emploi du temps utilise le modèle de la tâche **Emplois du temps** dans **Connexions → Tâches**. Si cette tâche n'a pas de modèle, elle utilise celui du chat, ou le modèle principal si aucun chat n'est ouvert. Le modèle **En cas d'échec** de la tâche répond une fois si le premier renvoie une erreur. Le **Gestionnaire des emplois du temps des personnages** et l'éditeur ont chacun une liste **Modèle de génération** qui remplace la tâche pour cette fenêtre seulement ; ce choix n'est pas enregistré. Les renouvellements et les autres endroits qui génèrent des emplois du temps utilisent la tâche.

Le renouvellement hebdomadaire automatique est désactivé, sauf si tu actives **Renew weekly** pour ce personnage dans le **Character Schedule Manager** (gestionnaire d'emplois du temps). Ouvre-le avec le bouton calendrier en bas de la liste des chats, à côté de la zone de statut.

Marinara tente un renouvellement une fois pour chaque personnage à chaque chargement de la page de l'application. S'il échoue, il ne réessaie pas avant que tu recharges la page. Clique sur **Generate** pour réessayer.

**Schedule generation preferences**, sous le fuseau horaire dans **Réglages du chat → Messagerie autonome**, contient des consignes en texte libre sur la façon d'écrire les emplois du temps. Elles s'appliquent à chaque chat Conversation la prochaine fois que des emplois du temps sont générés. Exemple :

```text
Make everyone go to sleep before midnight. I work 9-5 on weekdays.
```

## L'éditeur d'emplois du temps

Le titre de l'éditeur affiche **Edit**, plus le nom du personnage et **Schedule**.

En haut, **Routine profile** montre un résumé de la semaine en langage simple. Clique sur **Generate summary** pour le créer, ou sur **Refresh summary** pour le mettre à jour. Après une modification de l'emploi du temps, **Summary may be stale** apparaît. **Generation model** choisit le modèle qui écrit les emplois du temps. Le choix initial est **Schedules job (→ model)**, le modèle de la tâche **Emplois du temps** dans **Connexions → Tâches** ; choisis un autre modèle pour cet éditeur seulement.

### Réglages fins

Ouvre **Tuning** pour les contrôles principaux.

- **Chat talkativeness** : un curseur avec **Rare**, **Quiet**, **Balanced**, **Social** et **Very frequent**. La valeur par défaut est **Balanced**. Il règle la fréquence à laquelle le personnage lance des messages et se joint aux discussions de groupe, ainsi que sa limite quotidienne par défaut.
- **Wait before checking in** : les minutes de silence avant que le personnage puisse faire un check-in. La valeur par défaut est 120. Tu peux utiliser de 15 à 360.
- **Check-in moments** : des pastilles pour **Morning**, **Goodnight**, **Meal breaks**, **After busy** et **Long absence**. Toutes sont activées. Clique sur l'une pour la désactiver.

Ouvre **Advanced timing** dans **Tuning** pour trois contrôles de plus.

- **Daily safety limit** : le maximum de check-ins par jour pour ce personnage. Laisse **Default**, ou saisis un nombre entier de 1 ou plus. Si le chat a aussi un plafond numérique, le nombre le plus bas gagne. Sinon, ce nombre remplace le nombre de sociabilité.
- **Delay while you're away** : des minutes en plus avant que le personnage réponde quand son statut est **Away**. Laisse vide pour un délai aléatoire de 1 à 3 minutes. Tu peux utiliser de 0 à 120.
- **Delay while you're busy** : la même chose quand son statut est **Busy**. Laisse vide pour un délai aléatoire de 2 à 5 minutes. Tu peux utiliser de 0 à 120.

Une réponse à une `@mention` respecte aussi ces délais : 0 fait donc répondre le personnage immédiatement. Quand le champ reste vide, la réponse à une `@mention` arrive plus vite : 5 à 15 secondes avec **Absent**, 30 à 90 secondes avec **Occupé**.

### Temps partagé : lier les emplois du temps des personnages

Lie les personnages qui partagent leur quotidien, comme des colocataires, une escouade ou un couple. **IA de l'emploi du temps** planifie alors la semaine de ce personnage autour des leurs. Un lien ne modifie jamais l'emploi du temps de l'autre personnage.

1. Ouvre **Temps partagé** dans l'éditeur d'emploi du temps.
2. Clique sur **Lier des personnages** et choisis un ou plusieurs personnages. Chacun obtient une ligne. Les personnages du chat ouvert figurent en premier, sous **Dans ce chat**.
3. Choisis un **Type de lien** pour chaque ligne (tableau ci-dessous).
4. Facultatif : décris ce qu'ils partagent dans **Ce qu'ils partagent**, par exemple `roommates; breakfast together at 7`.
5. Clique sur **Enregistrer l'emploi du temps**. Les liens sont enregistrés avec l'emploi du temps.

| Type de lien | Résultat |
| --- | --- |
| **Ensemble** | Les deux personnages planifient leur semaine l'un en fonction de l'autre. |
| **Suit** | Ce personnage s'adapte à l'emploi du temps de l'autre. |
| **Mène** | L'autre personnage s'adapte à l'emploi du temps de celui-ci. |

Chaque paire de personnages possède un seul lien. Les éditeurs des deux personnages l'affichent, chacun de son point de vue (**Suit** d'un côté devient **Mène** de l'autre), et tu peux le modifier ou le supprimer depuis l'un ou l'autre. Si les liens **Suit** forment une boucle de trois personnages ou plus (A suit B, B suit C et C suit A), chaque paire directement liée planifie sa semaine ensemble, comme avec **Ensemble**.

Quand tu génères les emplois du temps de plusieurs personnages à la fois, avec **Générer** dans **Réglages du chat** ou dans le **Gestionnaire des emplois du temps des personnages**, ceux des personnages liés sont planifiés en groupe :

1. **IA de l'emploi du temps** définit d'abord ce que chaque groupe lié fait ensemble, comme un entraînement d'équipe ou un dîner, à la même heure pour tous ses membres. Le **Gestionnaire des emplois du temps des personnages** affiche alors **Planification du temps partagé** sur les lignes.
2. La semaine de chaque personnage est ensuite rédigée autour de ces projets. Les personnages que les autres suivent passent en premier, puis ceux qui les suivent s'adaptent aux nouveaux emplois du temps.

Les projets auxquels participe un emploi du temps figurent dans son éditeur sous **Temps partagé**, après **Prévu avec le groupe**. Ils sont en lecture seule ; génère à nouveau le groupe pour les modifier.

La carte **Emploi du temps hebdomadaire** de l'**Éditeur de personnage** (section **Conversation**) nomme les personnages liés sous le résumé, après **Temps partagé avec**. Les lignes sous **Modifier les emplois du temps** dans **Réglages du chat** et dans le **Gestionnaire des emplois du temps des personnages** les nomment aussi.

#### Emplois du temps périmés

Un emploi du temps garde en mémoire les emplois du temps liés sur lesquels il s'est basé. Quand l'un d'eux change ensuite, il est marqué **Périmé**, avec le nom du personnage dont l'emploi du temps a changé :

- une étiquette sur sa ligne dans le **Gestionnaire des emplois du temps des personnages**, qui propose aussi **Sélectionner les emplois du temps périmés** pour les régénérer ensemble,
- une ligne pour ce personnage sous **Temps partagé** dans l'éditeur,
- une ligne sur la carte **Emploi du temps hebdomadaire** dans l'**Éditeur de personnage**.

Un lien ajouté après la rédaction de l'emploi du temps, ou un personnage lié sans emploi du temps, ne marque rien comme périmé.

#### Réécrire les emplois du temps liés

Quand tu enregistres un emploi du temps modifié sur lequel d'autres personnages se basent, l'éditeur propose **Réécrire N emplois du temps liés** avant de se fermer. Il réécrit les semaines de ces personnages autour de celle que tu as enregistrée et les enregistre directement, comme **Générer**, en affichant la progression de chacun. Clique sur **Terminé** pour passer cette étape. Un personnage lié dont l'emploi du temps est périmé à cause de celui-ci peut aussi être réécrit seul, avec **Réécrire** sur sa ligne sous **Temps partagé**.

> **Remarque :** chaque lien **Ensemble** ou **Suit** ajoute l'emploi du temps de l'autre personnage à la requête Schedule AI : plus de liens consomment donc plus de tokens. Un lien **Mène** n'ajoute rien à la requête de ce personnage, sauf si les liens forment une boucle : une boucle compte comme **Ensemble**. Un personnage lié qui n'a pas encore d'emploi du temps est décrit par **Ce qu'ils partagent** et par le résumé de sa fiche (ou le début de sa description). Générer plusieurs personnages liés à la fois ajoute une requête Schedule AI par groupe pour leurs projets communs.

### Schedule AI : réécrire la semaine

Ouvre **Schedule AI** pour que le modèle réécrive l'emploi du temps. Choisis une **Week action** :

| Action | Résultat |
| --- | --- |
| **Rewrite** | Un nouveau brouillon de semaine complète. |
| **Adjust** | Garde l'essentiel de l'emploi du temps actuel et applique tes consignes. |
| **Vary** | Une semaine nettement différente mais toujours crédible. |
| **Repair** | Corrige les trous et les problèmes évidents par de petits changements. |

1. Choisis une **Week action**.
2. Sous **Weekly generation**, choisis **Entire week in one request** ou **One request per day**. Une requête par jour fait sept requêtes plus petites et peut utiliser plus de tokens (les petits morceaux de texte que comptent les modèles).
3. Saisis des indications facultatives dans **Week guidance**, par exemple `make weekdays more nocturnal, keep weekends social`.
4. Clique sur le bouton qui nomme ton action, comme **Rewrite week**.
5. Clique sur **Save schedule** pour garder le résultat. Jusque-là, c'est un brouillon (**Unsaved draft**).

Si ça n'a pas marché : ton brouillon est conservé. Si l'appel échoue encore après le modèle **En cas d'échec**, clique à nouveau sur le bouton. Une réponse dont le format est incorrect n'est pas envoyée au modèle **En cas d'échec**. Clique sur **Stop** ou ferme l'éditeur pour annuler une requête en cours. Si l'éditeur affiche **Edit generated schedule JSON**, le modèle a renvoyé un texte illisible. Corrige le texte là et clique sur **Apply to draft**.

### Activités quotidiennes

Chaque jour, du lundi au dimanche, a sa propre ligne. Un jour vide affiche **Aucune activité prévue pour ce jour.** Chaque activité a un statut, une plage horaire comme `09:00-11:30` et une courte activité comme `at work`.

1. Choisis le jour (sur téléphone, touche sa pastille au-dessus de la vue du jour), puis clique sur **Ajouter une activité** en haut des activités de ce jour. La page des emplois du temps s'ouvre sur aujourd'hui : ses activités sont donc prêtes à être modifiées sans devoir choisir un jour. La nouvelle activité est ajoutée en fin de liste pour ce jour et mise en évidence. Elle commence avec `09:00-10:00`, **En ligne**, `free`. Sur téléphone, **Ajouter une activité** se trouve aussi à côté du nom du jour au-dessus de la vue du jour, et tu peux toucher une heure vide dans cette vue : une activité `free` d'une heure commençant à cette heure est ajoutée de la même façon. La ligne avec **Enregistrer l'emploi du temps** reste en haut de l'écran pendant que tu fais défiler.
2. Choisis un statut : **Online**, **Away**, **Busy** ou **Offline**.
3. Saisis la plage horaire et l'activité.
4. Clique sur **Save schedule**. **Cancel** ferme l'éditeur sans enregistrer.

Utilise l'icône de corbeille pour supprimer une activité. Pour réécrire un seul jour, saisis une indication dans **Consigne pour lundi** (ou le jour voulu) et clique sur **Régénérer lundi**.

Pendant une activité **Hors ligne**, le personnage n'écrit jamais en premier et laisse tes messages sans réponse. Pendant une activité **Occupé**, il attend trois fois plus longtemps que d'habitude.

Quand aucune activité ne couvre l'heure actuelle, le personnage est **En ligne** avec l'activité `free`, et le **Gestionnaire des emplois du temps des personnages** affiche **Libre**.

### Déplacer un emploi du temps entre des personnages

Clique sur **Exporter l'emploi du temps** pour télécharger le brouillon comme fichier JSON (activités hebdomadaires, résumé, sociabilité, moments de check-in et délais). Dans l'éditeur d'un autre personnage, clique sur **Importer un emploi du temps** pour le charger. Marinara vérifie le fichier et déplace l'emploi du temps vers la semaine en cours. Rien n'est enregistré avant que tu cliques sur **Enregistrer l'emploi du temps**.

## Obtenir une réponse quand un personnage est hors ligne

Quand un personnage est **Hors ligne**, ton message reste sans réponse. Une carte en dessous indique qui est hors ligne, ce qu'il fait et quand son emploi du temps prévoit son retour, par exemple "Mira est hors ligne" avec "dort · de retour vers 07:00" en dessous. Elle reste jusqu'à l'arrivée d'une réponse, même après avoir rechargé le chat.

Clique sur **Répondre maintenant** pour que le personnage réponde quand même. Il répond comme s'il avait consulté son téléphone.

Avec les messages autonomes activés, la carte ajoute "répondra à son retour" : le personnage répond alors de lui-même quand son emploi du temps prévoit son retour. Avec les messages autonomes désactivés, personne ne répond tant que tu ne cliques pas sur **Répondre maintenant** ou n'envoies pas un autre message après son retour.

Quand un personnage est **Occupé** ou **Absent**, la même carte indique qu'il répondra à son retour, et **Répondre maintenant** met fin à l'attente. Choisir un personnage dans le sélecteur **Déclencher une réponse** fonctionne de la même façon : il répond immédiatement, même s'il est **Hors ligne**.

Un personnage qui participe à une scène en cours ne peut pas répondre, même avec **Répondre maintenant**.

## Définir un statut avec /status

`/status` définit ou efface un statut temporaire pour un personnage sans changer son emploi du temps enregistré. Il ne fonctionne qu'en mode Conversation. Le statut appartient au personnage, donc il s'applique dans chaque chat où ce personnage se trouve.

Tape l'une de ces lignes dans le champ de message :

```text
/status dnd Mira
/status clear Mira
```

La première rend Mira occupée. La seconde la remet sur son emploi du temps. Avec un seul personnage dans le chat, tu peux omettre le nom. `/status` seul liste les personnages et l'usage.

La forme complète est ci-dessous. `idle` veut dire **Away** et `dnd` veut dire **Busy**. Les crochets veulent dire que le nom est facultatif.

```text
/status online|idle|dnd|offline|clear [character name]
```

Un statut que tu définis reste jusqu'à ce que tu l'effaces, et un personnage ne peut pas le remplacer.

## Laisser les personnages changer leur propre statut

Avec **Schedule Updates** activé dans **Réglages du chat → Agents → Commandes**, un personnage peut définir son propre statut et sa propre activité temporaires. Par exemple, si tu lui demandes de se concentrer pendant une heure, il peut passer à **Busy** avec l'activité "Studying".

- Le changement dure aussi longtemps que le personnage le dit, ou une heure s'il ne le dit pas. Le maximum est de sept jours.
- Quand le temps est écoulé, le personnage revient à son emploi du temps, ou à **Online** s'il n'en a pas.
- Il ne modifie jamais l'emploi du temps enregistré.

## Rythme des check-ins

| Règle | Détail |
| --- | --- |
| Premier check-in | Le personnage attend que tu aies été silencieux pendant son délai **Wait before checking in** (120 minutes par défaut). |
| Réaction | Une réaction de ta part sans nouveau message ouvre une attente plus courte. |
| Statut **Offline** | Pas de check-in. |
| Statut **Busy** | L'attente est trois fois plus longue. |
| Relances | Jusqu'à deux de plus pendant que tu restes silencieux, trois au total. La première relance vient après deux fois l'attente, la seconde après quatre fois l'attente. |
| Ta réponse | Le compte repart à zéro. |
| Plusieurs personnages prêts | Celui qui a la plus haute sociabilité et le meilleur timing passe en premier. Un personnage **Online** passe avant. |

Dans un chat de groupe où chaque personnage répond dans sa propre réponse (voir [Chats de groupe](../chats/group-chats.md)), les personnages partagent une limite quotidienne et un rythme. Après le check-in d'un personnage, le check-in suivant de n'importe qui attend comme une relance. Tout personnage dont l'attente est écoulée peut l'envoyer, et celui qui a le moins de check-ins ce jour-là passe en premier. Après une longue absence, un seul personnage fait un check-in.

## Guides associés

- [Mode Conversation : premiers pas](getting-started.md)
- [Profils du mode Conversation](profiles.md)
- [Vue d'ensemble des réglages du chat](../chats/chat-settings.md)
