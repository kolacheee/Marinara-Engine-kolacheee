# Connecter un chat Conversation à un chat Roleplay ou Game

Relie un chat Conversation à un chat Roleplay ou Game pour que les deux partagent le contexte. Avec un Roleplay, tu choisis ce qu'est la Conversation : un espace pour parler de l'histoire hors personnage (OOC), ou tes échanges de textos avec ses personnages.

La section **Chats connectés** de **Réglages du chat** regroupe deux fonctionnalités différentes. Un lien **Chats connectés** est un à un, et tu le crées à la main. **Conscience entre chats** est un interrupteur qui fonctionne tout seul et permet à un personnage de se souvenir de ses autres chats Conversation.

## Fonctionnement d'un lien

Un lien joint un chat Conversation à un chat Roleplay ou Game. Chaque chat ne peut avoir qu'un seul lien à la fois.

- La Conversation lit automatiquement les messages récents du chat d'histoire lié, à chaque tour, ainsi que sa scène actuelle dans le tracker World State (lieu, heure, date, météo). Pour un Roleplay, les [détails de l'histoire](#story-details) ajoutent ses personnages et peuvent désactiver les deux.
- Les personnages font passer des informations dans l'autre sens avec des commandes, décrites plus bas. Quand le lien fait partie de l'histoire d'un Roleplay, tes nouveaux textos rejoignent aussi cette histoire. Sinon, le chat d'histoire ne lit pas la Conversation en retour.

## Relier une Conversation à un chat Roleplay ou Game

Avant de commencer : prépare les deux chats. Voir [Gérer ta liste de chats](managing-chats.md).

1. Ouvre le chat Conversation, puis **Réglages du chat**. Voir [Réglages du chat](chat-settings.md).
2. Ouvre la section **Chats connectés**.
3. Clique sur **Link to Roleplay or Game** (relier à un Roleplay ou un Game).
4. Cherche le chat dans le sélecteur, puis clique dessus.

La section affiche alors le nom et le mode du chat lié, avec un petit bouton de déliaison. Clique sur le nom pour ouvrir ce chat. Pour un Roleplay, elle demande aussi [ce qu'est la Conversation](#out-of-character-or-part-of-the-story).

Si ça n'a pas marché : seuls les chats qui ne sont pas déjà liés apparaissent dans le sélecteur. Délie d'abord l'autre chat.

Pour partir plutôt du chat Roleplay ou Game, ouvre **Réglages du chat → Chats connectés** dans ce chat, clique sur **Relier à une Conversation** et choisis la Conversation.

### Supprimer un lien

Ouvre **Réglages du chat → Chats connectés** et clique sur le bouton de déliaison (libellé **Se déconnecter**). Cela efface aussi les influences en attente et les notes enregistrées rattachées au lien. Supprimer un chat le déconnecte également.

## Hors personnage ou dans l'histoire

Sous le chat lié, **Chats connectés** demande ce que **The Conversation is**. Le choix est commun aux réglages des deux chats : tu peux donc le modifier depuis l'un ou l'autre :

- **Out of character** : tu parles du Roleplay depuis l'extérieur. L'histoire et la Conversation restent séparées : ce que tu y écris ne fait pas partie de l'histoire, et les textos entre toi et un personnage vont dans des chats privés. Un nouveau lien commence ainsi.
- **Part of the story** : les personnages et toi échangez des textos dans la Conversation, à l'intérieur du Roleplay. Voir [Quand le lien fait partie de l'histoire](#when-the-link-is-part-of-the-story).

Tu peux changer à tout moment. Ce qui a été dit hors personnage reste en dehors de l'histoire après le changement.

Certains liens commencent autrement ou ne proposent pas de choix :

- Relier un chat privé au Roleplay qui l'a ouvert le garde dans l'histoire, puisqu'il en faisait déjà partie.
- Les liens antérieurs à ce choix continuent comme avant : dans l'histoire si **Suivre le temps du Roleplay** ou **Autoriser les messages privés des personnages** était activé, hors personnage sinon. Si un tel lien est désormais hors personnage, les textos de l'histoire n'y arrivent plus.
- Un lien vers un Game ne propose pas de choix, ni une scène en cours.

## Temps ensemble

**Time together** est un interrupteur de la section **Chats connectés** d'une Conversation liée à un Roleplay ou un Game. Un chat privé ouvert par un Roleplay l'affiche aussi et compte alors ce Roleplay. Il est désactivé par défaut et s'appelait auparavant **Suivre le temps du Roleplay**.

Quand il est activé, le temps passé avec les personnages dans le chat lié compte comme du temps passé avec eux dans la Conversation :

- Les messages autonomes attendent pendant que tu joues dans le chat lié. Un nouveau tour y met fin à une série de relances en cours, comme une réponse dans la Conversation. Les horaires, délais et limites quotidiennes restent identiques.
- Les messages autonomes ne disent plus aux personnages que tu gardes le silence ou que tu es absent.
- **Dernier contact** sur la carte de présence compte les messages des personnages dans le chat lié.

Il fonctionne de la même façon que la Conversation soit hors personnage ou dans l'histoire.

## Quand le lien fait partie de l'histoire

La Conversation représente alors des textos entre toi et les personnages de l'histoire, plutôt qu'une discussion extérieure sur l'histoire :

- Le Roleplay reçoit ce que la Conversation transmet comme des textos connus des personnages, et non comme des notes hors personnage.
- Le Roleplay ne propose plus la balise `<ooc>` à ses personnages.
- Un message privé du Roleplay, envoyé par le narrateur ou par toi avec `/dm`, lie les deux chats pendant un moment. Cela dure jusqu'à 8 rounds, un round étant ton message et les réponses qu'il reçoit. Dès que le chat transmet quelque chose avec `[influence]`, ou que tu écris à nouveau dans le Roleplay, le lien se termine après 2 rounds supplémentaires. Chaque nouveau `[influence]` lui redonne 2 rounds, sans jamais dépasser les 8. Le prochain message privé le relance.
- Pendant ce temps, les personnages de la Conversation suivent l'heure de l'histoire : l'heure et la date du tracker World State du Roleplay, ou celles indiquées par ses messages récents. L'horloge réelle et les emplois du temps du jour restent hors du prompt. Un personnage dont l'emploi du temps indique occupé ou hors ligne répond sans délai. Un statut défini par toi compte toujours. Ensuite, l'horloge et les emplois du temps reviennent. L'heure des messages, la présence et les messages autonomes restent toujours en temps réel.
- Une horloge à côté du nom du personnage en haut de la Conversation indique que ton prochain message suit l'heure de l'histoire. Sélectionne le nom pour voir l'heure là-bas et le nombre de rounds restants.
- Les textos échangés pendant ce temps rejoignent l'historique du Roleplay à ton prochain tour, dans une carte **Texts with**. Ce dont tu parles ensuite reste dans la Conversation. Voir [Les textos rejoignent l'histoire](#texts-join-the-story).
- Les personnages de la Conversation savent que leurs textos font partie de l'histoire et sont encouragés à y transmettre ce qui compte avec `[influence]`.

Un chat privé ouvert par un Roleplay (voir [Envoyer un texto à un personnage depuis l'histoire](#text-a-character-from-the-story)) fait toujours partie de l'histoire.

## Ce que l'autre chat sait

Une Conversation liée ou un chat privé ouvert depuis un Roleplay lit les 20 derniers messages du Roleplay avant chaque réponse. Il les lit comme des événements : le texte du narrateur, avec les textos envoyés par celui-ci intégrés, et des lignes comme "Ylli a envoyé un texto privé à Raven" pour les cartes. La narration de l'histoire atteint tous ces chats. Un texto, une réponse ou une information transmise n'atteint qu'un chat dont l'un des personnages l'a envoyé ou reçu : un texto privé à Raven n'apparaît donc jamais dans un chat de groupe sans Raven. **Voir le prompt** montre le même texte que celui reçu pour la réponse.

### Détails de l'histoire

**Story details** est un interrupteur de la section **Chats connectés** des deux chats liés et des chats privés ouverts par un Roleplay. Il est activé par défaut. Quand il est activé, la Conversation connaît toujours :

- **La scène** : le lieu, l'heure, la date et la météo du tracker World State du Roleplay.
- **Ses personnages**, tels que [Character Tracker](../agents/built-in-agents.md#character-tracker) les a enregistrés : humeur, tenue, présence actuelle dans la scène et lieu de celle-ci. Pour un personnage absent, il indique où et quand l'histoire l'a montré pour la dernière fois.
- **Leurs pensées et objectifs.** Dans un chat avec un seul personnage, ou un groupe où chacun répond seul (**Individuel**), chaque personnage ne reçoit que les siens. Dans un groupe **Fusionné**, une seule réponse est écrite pour tous : elle reçoit donc ceux de chacun, avec les noms. Quand tu régénères l'un de tes propres messages, le prompt n'en contient aucun.

Dans une Conversation hors personnage, toutes ces informations sont signalées comme appartenant à l'histoire : les personnages savent ce que la personne qu'ils jouent y porte, ressent et pense.

Désactive l'interrupteur et la Conversation ne reçoit rien de tout cela, même si tu la relies plus tard à un autre Roleplay. Les événements du Roleplay lui parviennent toujours, ainsi que l'heure de l'histoire pendant qu'elle répond à un message privé.

L'objectif vient d'un champ personnalisé nommé **Goal** ou **Goals** sur la carte de tracker du personnage. Le lieu et l'heure nécessitent le tracker World State.

Aucun tracker ne s'exécute dans la Conversation, et cela ne coûte aucune requête supplémentaire. Un champ masqué sur une carte de tracker ou désactivé dans les réglages de Character Tracker reste exclu. Si Character Tracker est désactivé dans le Roleplay, la Conversation ne reçoit que la scène. Un lien vers un Game n'a pas cet interrupteur.

## Conscience entre chats

**Conscience entre chats** est un interrupteur de la section **Chats connectés** d'un chat Conversation. Sa description indique "Characters know what happens in their other chats". Quand un personnage est présent dans plusieurs chats Conversation, il peut se souvenir de ce qui s'est passé dans les autres et en parler. Marinara rapproche ces chats par personnage partagé, pas par utilisateur partagé. L'interrupteur est activé par défaut et ne demande aucun lien.

Chaque ligne nomme la personne qui parle. Une réponse dans un chat de groupe Fusionné est divisée en une ligne par personnage, une carte **From** issue d'un Roleplay se lit comme ce que l'histoire a dit, et ce qu'une réponse a transmis avec `[influence]` est présenté comme une transmission. Les messages masqués à un personnage restent masqués pour lui dans ses autres chats.

## Faire passer des informations dans le lien

Les personnages écrivent ces commandes dans leurs messages, et Marinara les retire du texte que tu vois. Tu n'as rien à faire. C'est ainsi que les deux chats communiquent. Les anciennes balises `<influence>` et `<note>` fonctionnent encore.

| Commande | Ce qu'elle fait |
| --- | --- |
| `[influence]` | Une orientation ponctuelle de la Conversation vers le chat d'histoire lié, ou d'un chat privé vers le Roleplay qui l'a ouvert. La prochaine réponse de l'histoire l'utilise. Un Roleplay la conserve dans l'historique de cette réponse, pour que les tours suivants la connaissent, ainsi que son origine privée ou de groupe quand le lien fait partie de l'histoire ; régénérer cette réponse la réutilise, et si la réponse échoue, la suivante la reçoit. Un Game l'utilise une seule fois, au début de la prochaine réponse. |
| `[note]` | Enregistre un fait durable de la Conversation, ou d'un chat privé, dans le chat d'histoire. Il reste dans le prompt (le texte que Marinara envoie à l'IA) du chat d'histoire à chaque tour, jusqu'à ce que tu l'effaces. |
| `<ooc>` | Permet à un personnage Roleplay de sortir de l'histoire et de répondre à la Conversation liée. Marinara y publie le texte. |

### Les textos rejoignent l'histoire

Quand le lien fait partie de l'histoire, et dans chaque chat privé ouvert par un Roleplay, les textos qui suivent un message privé ont eu lieu dans cette histoire, [tant que les deux chats restent liés](#when-the-link-is-part-of-the-story). Ton prochain tour dans le Roleplay ajoute d'abord les nouveaux textos à son historique :

- Chaque chat reçoit une carte au-dessus de ton message : **Texts with Raven**, **Private texts with Raven** pour un chat privé, ou **Texts in** et le nom du chat pour un groupe. Les textos en attente dans plusieurs chats arrivent tous ensemble. Le narrateur lit les textos mot pour mot, et les résumés et souvenirs les incluent comme le reste de l'histoire. Cela ne nécessite aucune requête supplémentaire au modèle.
- Une carte contient les 20 messages les plus récents depuis le dernier tour et indique combien de messages antérieurs ont été omis. Les longs messages sont raccourcis.
- Les autres discussions restent dans leur chat. Quand un personnage en transmet quelque chose avec `[influence]`, ton message et ses réponses l'accompagnent, et rien d'autre. Cela fonctionne aussi si tu as joué un tour de Roleplay entre ton message et cette réponse.
- La première fois, seuls les textos plus récents que la dernière réponse du Roleplay sont ajoutés, pour qu'un ancien chat ne remplisse pas l'histoire.
- Les textos déjà affichés dans l'histoire ne sont pas ajoutés à nouveau : un message privé du narrateur, un texto envoyé avec `/dm` et sa réponse **Message de**. Les messages masqués à l'IA ou à l'un des personnages du Roleplay restent exclus.
- La carte conserve les textos tels qu'ils étaient. Modifier ou supprimer un message dans le chat ensuite ne la change pas. Tu peux supprimer la carte, et ces textos ne reviennent pas.
- Régénérer ou continuer une réponse n'ajoute rien ; les nouveaux textos attendent ton prochain tour. Les scènes et les salons hébergés ne reçoivent pas de carte.

Un lien hors personnage n'ajoute aucun texto à l'histoire.

### Voir ce qui a traversé le lien

Des cartes montrent ce qui est passé d'un chat à l'autre. Chacune a un bouton **Ouvrir le chat** vers l'autre chat, et les longs textes proposent **Tout afficher**. Quand l'autre chat est supprimé, la carte reste comme trace, sans bouton.

- **Message de Raven**, dans une réponse Roleplay : un message privé envoyé par le narrateur, avec l'image de Raven, affiché à l'endroit où il a été écrit dans l'histoire. La carte nomme le chat s'il s'agit d'un groupe (**Text from Raven in GalChat**) et indique **Private text from Raven** pour un chat privé.
- **From** et le nom du Roleplay, au-dessus d'un MP dans la Conversation : le message Roleplay auquel le MP répond.
- **Transmis à** et le nom du Roleplay, sous une réponse Conversation : ce que cette réponse a transmis avec `[influence]`.
- **You texted Raven**, dans le Roleplay d'où tu l'as envoyé : un texto envoyé depuis l'histoire avec **Text a character** ou `/dm`. La carte indique **privately** pour un chat privé, ou nomme le chat destinataire.
- **Message de Raven**, dans le Roleplay après ton texto : la première réponse de Raven, avec le même titre. Régénérer cette réponse met à jour la carte.
- **Texted from** et le nom du Roleplay, au-dessus de ce texto dans la Conversation : son point de départ, avec **Ouvrir le chat** pour y retourner.
- **De tes échanges avec Raven**, dans le Roleplay juste après la dernière réponse du narrateur : ce que la Conversation a transmis. Un chat de groupe Fusionné est nommé à la place du personnage qui a répondu. La carte apparaît dès l'envoi. Ta prochaine réponse Roleplay l'utilise.
- **Texts with Raven**, dans le Roleplay au-dessus de ton message : les nouveaux textos de ce chat. Voir [Les textos rejoignent l'histoire](#texts-join-the-story).

### Envoyer un texto à un personnage depuis l'histoire

Pour envoyer un texto sans quitter le Roleplay, ouvre le menu plus à côté du champ de saisie et choisis **Text a character**, ou tape `/dm`. Choisis le destinataire et écris le texto. Avec une Conversation liée, la liste commence aussi par **Everyone in the linked chat** : le texto arrive comme un message normal et le groupe répond comme d'habitude. Si tu choisis un personnage et que le chat lié en contient plusieurs, le texto commence par `@Name` pour que ce personnage réponde. **Send to** permet de choisir **Linked chat** ou **Private chat**. Sans Conversation liée, ou si ce personnage n'y est pas, le texto arrive dans un chat privé avec lui, créé par Marinara la première fois.

Quand la Conversation liée est [hors personnage](#out-of-character-or-part-of-the-story), les textos à un personnage vont toujours au chat privé, et **Send to** n'apparaît pas. Un texto à **Everyone in the linked chat** est alors un message hors personnage ordinaire : le groupe y répond comme d'habitude, le Roleplay n'affiche aucune carte et le narrateur ne le lit pas.

Pour tous les autres textos :

- Le texto arrive comme ton message dans ce chat, sous une carte **From** avec le nom du Roleplay et la situation actuelle de l'histoire.
- Le personnage répond immédiatement, même si son emploi du temps le dit occupé ou hors ligne. L'histoire garde sa propre heure : la réponse exclut donc l'emploi du temps réel du personnage et le statut qu'il définit. Si tu l'as mis **Hors ligne** avec `/status`, il répond aussi, comme s'il avait consulté son téléphone. Dans une Conversation de groupe, le personnage choisi répond : `@Name` le désigne au groupe. Un texto à **Everyone in the linked chat** fait intervenir les participants habituels.
- Le Roleplay ne répond pas. Il affiche une carte **You texted**, et le narrateur lit le texto à son prochain tour.
- La première réponse du personnage revient dans le Roleplay sous forme de carte **Message de**. En attendant, le narrateur est informé pendant ses deux prochaines réponses que le personnage n'a pas encore répondu, pour éviter qu'il n'écrive lui-même cette réponse.
- Un chat privé lit les messages récents et la scène du Roleplay comme une Conversation liée. Ses personnages peuvent retransmettre des informations à ce Roleplay, et à lui seul, avec `[influence]` et `[note]`, avec les mêmes cartes qu'un chat lié. Les textos suivants rejoignent l'histoire à ton prochain tour.
- Supprimer la carte **You texted** supprime le texto dans le chat, et supprimer le texto supprime la carte. La réponse du personnage et la carte **From** restent, mais la carte **Message de** de la réponse disparaît aussi. Supprimer la réponse supprime sa carte **Message de** ; supprimer cette carte laisse la réponse.

```text
/dm Raven "Running late, save me the window seat."
/dm private Raven Just between us.
/dm group Who wants to come hang out?
```

Avec `group`, le texto va à tout le monde dans le chat lié, sans personnage sélectionné. Quand ce chat est hors personnage, il s'agit d'un message ordinaire dans ce chat qui ne fait pas partie de l'histoire.

### Notes de Conversation

Les faits enregistrés avec `[note]` apparaissent dans une section **Notes de Conversation** (notes de la Conversation) de la fenêtre **Réglages du chat** du chat d'histoire. Chaque note a son bouton de suppression. **Effacer toutes les notes** (tout effacer) les supprime toutes après ta confirmation, et l'opération est irréversible. Sans note, la section indique que les notes enregistrées avec `[note]` apparaîtront à cet endroit.

## Passer d'un chat connecté à l'autre

Une fois le lien en place, un bouton **Connected chat** (chat connecté), avec une icône en double flèche, apparaît dans les deux chats. Sur ordinateur, il se trouve d'abord en haut à droite, et tu peux le faire glisser. Dans la disposition classique sur téléphone, ouvre le menu à trois points **Chat tools** (outils du chat), ouvre **Connected chat**, puis choisis **Switch to** (passer à) et le nom de l'autre chat.

Pour garder la commande dans Réglages du chat, choisis **Remettre dans Réglages du chat**. Elle apparaît alors comme une section **Chat connecté** à part entière. Utilise le bouton de détachement de cette section pour en refaire une fenêtre séparée.

## Les autres réglages de cette section

- **Discord webhook URL** : un champ sans étiquette, avec seulement un texte indicatif qui commence par `https://discord.com/api/webhooks/`. Colle l'URL d'un webhook pour recopier les messages du chat dans un salon Discord. Cette fonctionnalité a son propre guide.
- **Allow Noodle references** (autoriser les références Noodle) : permet à la timeline Noodle de récupérer les messages récents de ce chat. Désactivé par défaut, ce réglage n'apparaît que si Noodle est installé.
- **Allow character DMs** (autoriser les messages privés des personnages), côté Roleplay : permet à un personnage Roleplay de t'ouvrir un nouveau message privé en mode Conversation depuis l'histoire. Désactivé par défaut, ce réglage fonctionne même sans lien. Si le Roleplay est lié à une Conversation qui fait partie de l'histoire et que le personnage s'y trouve, le message y arrive à la place. Tous les autres t'écrivent dans un chat privé. Au-dessus du message, une carte **From** avec le nom du Roleplay montre le message Roleplay auquel il répond. Le personnage lit cette carte comme un contexte de l'histoire, pas comme un texte que tu aurais écrit dans le MP. La réponse Roleplay affiche une carte **Text from** à l'endroit où le MP a été envoyé, et le narrateur s'en souvient aux tours suivants. Le narrateur peut aussi envoyer un MP à un chat privé avec ce personnage plutôt qu'au chat lié.

Pendant que tu réponds au MP d'un personnage, la Conversation sait qu'il s'agit de textos et qu'une rencontre en personne avec ce personnage continue dans le Roleplay. Elle transmet ce qui ressort des textos avec `[influence]` quand cette commande est activée, au lieu de commencer une scène avec `[scene]`. Des projets avec d'autres personnages du même chat peuvent toujours démarrer une scène.
