# Connecter un chat Conversation à un chat Roleplay ou Game

Relie un chat Conversation à un chat Roleplay ou Game pour que les deux partagent le contexte. Un usage courant : tu mènes une histoire dans un chat et tu en parles hors personnage (OOC) dans un chat Conversation qui reste au courant de l'histoire.

La section **Chats connectés** de **Réglages du chat** regroupe deux fonctionnalités différentes. Un lien **Chats connectés** est un à un, et tu le crées à la main. **Conscience entre chats** est un interrupteur qui fonctionne tout seul et permet à un personnage de se souvenir de ses autres chats Conversation.

## Fonctionnement d'un lien

Un lien joint un chat Conversation à un chat Roleplay ou Game. Chaque chat ne peut avoir qu'un seul lien à la fois.

- La Conversation lit automatiquement les messages récents du chat d'histoire lié, à chaque tour, ainsi que sa scène actuelle dans le tracker World State (lieu, heure, date, météo).
- Le chat d'histoire ne lit pas la Conversation en retour. Les personnages font passer des informations dans l'autre sens avec des balises, décrites plus bas.

## Relier une Conversation à un chat Roleplay ou Game

Avant de commencer : prépare les deux chats. Voir [Gérer ta liste de chats](managing-chats.md).

1. Ouvre le chat Conversation, puis **Réglages du chat**. Voir [Réglages du chat](chat-settings.md).
2. Ouvre la section **Chats connectés**.
3. Clique sur **Link to Roleplay or Game** (relier à un Roleplay ou un Game).
4. Cherche le chat dans le sélecteur, puis clique dessus.

La section affiche alors le nom et le mode du chat lié, avec un petit bouton de déliaison.

Si ça n'a pas marché : seuls les chats qui ne sont pas déjà liés apparaissent dans le sélecteur. Délie d'abord l'autre chat.

Pour partir d'un chat Game, ouvre **Réglages du chat → Chats connectés** dans ce chat, clique sur **Relier à une Conversation** et choisis la Conversation. Un chat Roleplay n'a pas de bouton de liaison. Il affiche le lien une fois celui-ci créé : crée-le donc du côté Conversation.

### Supprimer un lien

Ouvre **Réglages du chat → Chats connectés** et clique sur le bouton de déliaison (libellé **Se déconnecter**). Cela efface aussi les influences en attente et les notes enregistrées rattachées au lien. Supprimer un chat le déconnecte également.

## Suivre le temps du Roleplay

**Follow roleplay time** est un interrupteur de la section **Chats connectés** d'une Conversation liée à un chat Roleplay ou Game. Une Conversation ouverte par un personnage Roleplay avec un message privé l'affiche aussi et suit alors ce Roleplay. Il est désactivé par défaut : un lien utilisé pour parler hors personnage continue donc de fonctionner comme avant.

Quand il est activé, le temps passé avec les personnages dans le chat lié compte comme du temps passé avec eux dans la Conversation :

- Les messages autonomes attendent pendant que tu joues dans le chat lié. Un nouveau tour y met fin à une série de relances en cours, comme une réponse dans la Conversation. Les horaires, délais et limites quotidiennes restent identiques.
- Les messages autonomes ne disent plus aux personnages que tu gardes le silence ou que tu es absent.
- **Dernier contact** sur la carte de présence compte les messages des personnages dans le chat lié.
- Le lien fait partie de l'histoire. Voir [Quand le lien fait partie de l'histoire](#when-the-link-is-part-of-the-story).

## Quand le lien fait partie de l'histoire

Un lien entre une Conversation et un Roleplay fait partie de l'histoire quand **Follow roleplay time** est activé dans la Conversation, ou **Autoriser les messages privés des personnages** dans le Roleplay. La Conversation représente alors des textos entre toi et les personnages de l'histoire, plutôt qu'une discussion extérieure sur l'histoire :

- Le Roleplay reçoit ce que la Conversation transmet comme des textos connus des personnages, et non comme des notes hors personnage.
- Le Roleplay ne propose plus la balise `<ooc>` à ses personnages.
- Les personnages de la Conversation savent que leurs textos font partie de l'histoire quand ils transmettent quelque chose avec `<influence>`.

## Conscience entre chats

**Conscience entre chats** est un interrupteur de la section **Chats connectés** d'un chat Conversation. Sa description indique "Characters know what happens in their other chats". Quand un personnage est présent dans plusieurs chats Conversation, il peut se souvenir de ce qui s'est passé dans les autres et en parler. Marinara rapproche ces chats par personnage partagé, pas par utilisateur partagé. L'interrupteur est activé par défaut et ne demande aucun lien.

## Faire passer des informations dans le lien

Les personnages écrivent ces balises dans leurs messages. Tu n'as rien à faire. C'est ainsi que les deux chats communiquent.

| Balise | Ce qu'elle fait |
| --- | --- |
| `<influence>` | Une orientation ponctuelle de la Conversation vers le chat d'histoire lié. La prochaine réponse de l'histoire l'utilise. Un Roleplay la conserve dans l'historique de cette réponse, pour que les tours suivants la connaissent ; régénérer cette réponse la réutilise, et si la réponse échoue, la suivante la reçoit. Un Game l'utilise une seule fois, au début de la prochaine réponse. |
| `<note>` | Enregistre un fait durable de la Conversation dans le chat d'histoire. Il reste dans le prompt (le texte que Marinara envoie à l'IA) du chat d'histoire à chaque tour, jusqu'à ce que tu l'effaces. |
| `<ooc>` | Permet à un personnage Roleplay de sortir de l'histoire et de répondre à la Conversation liée. Marinara y publie le texte. |

### Voir ce qui a traversé le lien

Des cartes montrent ce qui est passé d'un chat à l'autre. Chacune a un bouton **Ouvrir le chat** vers l'autre chat, et les longs textes proposent **Tout afficher**. Quand l'autre chat est supprimé, la carte reste comme trace, sans bouton.

- **Text from Raven**, dans une réponse Roleplay : un message privé envoyé par le narrateur, avec l'image de Raven, affiché à l'endroit où il a été écrit dans l'histoire.
- **From** et le nom du Roleplay, au-dessus d'un MP dans la Conversation : le message Roleplay auquel le MP répond.
- **Passed to** et le nom du Roleplay, sous une réponse Conversation : ce que cette réponse a transmis avec `<influence>`.
- **You texted Raven**, dans le Roleplay d'où tu l'as envoyé : un texto envoyé depuis l'histoire avec **Text a character** ou `/dm`. La carte indique **privately** pour un chat privé, ou nomme le chat destinataire.
- **Texted from** et le nom du Roleplay, au-dessus de ce texto dans la Conversation : son point de départ, avec **Ouvrir le chat** pour y retourner.
- **From your texts with Raven**, dans le Roleplay juste après la dernière réponse du narrateur : ce que la Conversation a transmis. La carte apparaît dès l'envoi. Ta prochaine réponse Roleplay l'utilise et voit les derniers textos qui y ont mené, jusqu'au MP de Raven si elle lui répond.

### Envoyer un texto à un personnage depuis l'histoire

Pour envoyer un texto sans quitter le Roleplay, ouvre le menu plus à côté du champ de saisie et choisis **Text a character**, ou tape `/dm`. Choisis le destinataire et écris le texto. Avec une Conversation liée, la liste commence aussi par **Everyone in the linked chat** : le texto arrive comme un message normal et le groupe répond comme d'habitude. Si tu choisis un personnage et que le chat lié en contient plusieurs, le texto commence par `@Name` pour que ce personnage réponde. Avec une Conversation liée, **Send to** permet de choisir **Linked chat** ou **Private chat** ; sans lien, ou si ce personnage n'est pas dans le chat lié, le texto arrive dans un chat privé avec lui, créé par Marinara la première fois.

- Le texto arrive comme ton message dans ce chat, sous une carte **From** avec le nom du Roleplay et la situation actuelle de l'histoire.
- Le personnage répond immédiatement, même si son emploi du temps le dit occupé. Dans une Conversation de groupe, le personnage choisi répond : `@Name` le désigne au groupe. Un texto à **Everyone in the linked chat** fait intervenir les participants habituels.
- Le Roleplay ne répond pas. Il affiche une carte **You texted**, et le narrateur lit le texto à son prochain tour.
- Un chat privé lit les messages récents et la scène du Roleplay comme une Conversation liée, mais rien de ce qui y est dit n'est retransmis à l'histoire.
- Supprimer la carte **You texted** supprime le texto dans le chat, et supprimer le texto supprime la carte. La réponse du personnage et la carte **From** restent.

```text
/dm Raven "Running late, save me the window seat."
/dm private Raven Just between us.
/dm group Who wants to come hang out?
```

Avec `group`, le texto va à tout le monde dans le chat lié, sans personnage sélectionné.

### Notes de Conversation

Les faits enregistrés avec `<note>` apparaissent dans une section **Notes de Conversation** (notes de la Conversation) de la fenêtre **Réglages du chat** du chat d'histoire. Chaque note a son bouton de suppression. **Effacer toutes les notes** (tout effacer) les supprime toutes après ta confirmation, et l'opération est irréversible. Sans note, la section indique que les notes encadrées par une balise `<note>` apparaîtront à cet endroit.

## Passer d'un chat connecté à l'autre

Une fois le lien en place, un bouton **Connected chat** (chat connecté), avec une icône en double flèche, apparaît dans les deux chats. Sur ordinateur, il se trouve d'abord en haut à droite, et tu peux le faire glisser. Dans la disposition classique sur téléphone, ouvre le menu à trois points **Chat tools** (outils du chat), ouvre **Connected chat**, puis choisis **Switch to** (passer à) et le nom de l'autre chat.

Pour garder la commande dans Réglages du chat, choisis **Remettre dans Réglages du chat**. Elle apparaît alors comme une section **Chat connecté** à part entière. Utilise le bouton de détachement de cette section pour en refaire une fenêtre séparée.

## Les autres réglages de cette section

- **Discord webhook URL** : un champ sans étiquette, avec seulement un texte indicatif qui commence par `https://discord.com/api/webhooks/`. Colle l'URL d'un webhook pour recopier les messages du chat dans un salon Discord. Cette fonctionnalité a son propre guide.
- **Allow Noodle references** (autoriser les références Noodle) : permet à la timeline Noodle de récupérer les messages récents de ce chat. Désactivé par défaut, ce réglage n'apparaît que si Noodle est installé.
- **Allow character DMs** (autoriser les messages privés des personnages), côté Roleplay : permet à un personnage Roleplay de t'ouvrir un nouveau message privé en mode Conversation depuis l'histoire. Désactivé par défaut, ce réglage fonctionne même sans lien. Si le Roleplay est lié à une Conversation, le message y arrive à la place. Au-dessus du message, une carte **From** avec le nom du Roleplay montre le message Roleplay auquel il répond. Le personnage lit cette carte comme un contexte de l'histoire, pas comme un texte que tu aurais écrit dans le MP. La réponse Roleplay affiche une carte **Text from** à l'endroit où le MP a été envoyé, et le narrateur s'en souvient aux tours suivants. Le narrateur peut aussi envoyer un MP à un chat privé avec ce personnage plutôt qu'au chat lié.

Pendant que tu réponds au MP d'un personnage, la Conversation sait qu'il s'agit de textos et qu'une rencontre en personne avec ce personnage continue dans le Roleplay. Elle le transmet avec `<influence>` quand cette balise est activée, au lieu de commencer une scène avec `[scene]`. Des projets avec d'autres personnages du même chat peuvent toujours démarrer une scène.
