# Actions sur un message : modifier, supprimer, swipe, régénérer

Chaque message, le tien comme celui de l'IA, a une barre d'outils. Elle sert à modifier, supprimer, régénérer ou masquer un message, ou à créer une branche à partir de lui.

Sur ordinateur, pointe sur un message pour afficher sa barre d'outils. En Roleplay, elle affiche **Modifier**, **Copier**, **Créer une branche ici** et **⋯** (**Plus d'actions**), avec **Régénérer** et les flèches de swipe sous la réponse. En Conversation, elle affiche les réactions rapides, **Répondre** et **⋯**, et **Modifier** se trouve dans **⋯**. Sur la réponse la plus récente, **Régénérer** et les flèches de swipe restent visibles sans la pointer. Sur téléphone ou tablette, fais un appui long sur un message : les mêmes actions s'ouvrent dans un panneau. La réponse la plus récente affiche aussi **Régénérer**, les flèches de swipe et **⋯** en dessous, et **⋯** ouvre ce panneau d'un toucher (pratique avec VoiceOver ou TalkBack, où un double toucher équivaut à un toucher).

Pendant que tu lis le message le plus récent, le chat reste dessus quand la fenêtre change de taille, qu'une tablette pivote ou qu'une réponse s'allonge après une modification. Fais défiler vers le haut : une flèche ronde **Aller au dernier message** apparaît au-dessus de la zone de message pour te ramener en bas.

## La barre d'outils du message

Les plus utilisés :

- **Edit** (modifier) change le texte du message.
- **Regenerate** (régénérer) demande au modèle une nouvelle version d'une réponse de l'IA. Chaque version s'appelle un swipe.
- **Delete** (supprimer) retire le message.

Les boutons sont des icônes. Leurs libellés sont listés ci-dessous. Certains n'apparaissent que dans des situations précises.

| Bouton | Ce qu'il fait |
| --- | --- |
| **Copy** (copier) | Copie le texte du message. |
| **Edit** | Ouvre le message en modification. |
| **Regenerate** | Crée un nouveau swipe (une autre version de la réponse). Messages de l'IA uniquement. Présent aussi sur tes messages en Roleplay, et sur tes messages Impersonate en mode Conversation. |
| **Delete** | Supprime le message. |
| **Translate** / **Hide translation** (traduire / masquer la traduction) | Traduit le message dans ta langue, puis masque la traduction. |
| **Add reaction** (ajouter une réaction) | Ouvre un sélecteur d'émojis. En mode Conversation uniquement. |
| **Changer d'intervenant** | Chats de groupe uniquement. Attribue un message de l'IA à un autre personnage ou, en Roleplay, au narrateur. Voir [Changer l'auteur d'un message](#change-who-said-a-message). |
| **Hide from AI** / **Unhide from AI** (masquer à l'IA / rendre visible à l'IA) | Arrête ou reprend l'envoi de ce message au modèle. Dans un chat de groupe Roleplay, le libellé devient **Choisis à qui masquer ceci** et ouvre un sélecteur de personnages. |
| **Bookmark, pin or note** (ajouter un signet, épingler ou annoter) | Ajoute un signet au message, l'épingle pour qu'il reste dans le prompt au-delà de la limite d'historique (jusqu'à 10 par chat), ou ajoute une **Private note** (note privée). Le modèle ne voit jamais une note, sauf si tu actives **Le narrateur voit la note**, ce qui fonctionne dans les chats à un seul personnage et dans les chats de groupe à réponses individuelles. |
| **Masques** | Roleplay uniquement, quand la commande **Masques** est activée. Affiche la vérité cachée derrière les expressions masquées du message, pour que tu puisses la lire, la modifier ou la supprimer. Voir [Cacher une vérité derrière une expression](../roleplay/commands.md#hide-a-truth-behind-a-phrase). |
| **Branch from here** (créer une branche ici) | Copie le chat jusqu'à ce message dans une nouvelle branche. Absent des chats de scène. |
| **Clone from here** (cloner à partir d'ici) | Copie un chat de scène jusqu'à ce message dans un nouveau Roleplay. Chats de scène uniquement. |
| **Peek prompt** (voir le prompt) | Affiche le prompt exact de cette réponse. Dernier message de l'IA uniquement. |
| **Stored guidance** (consigne enregistrée) | Affiche la direction qui a orienté cette réponse. Seulement pour les réponses produites avec une consigne ou avec Impersonate. |
| **View model thoughts** (voir les pensées du modèle) | Ouvre le raisonnement caché du modèle. Seulement si le modèle a renvoyé un raisonnement. |
| **Show original before rewrite** / **Show rewritten version** (voir l'original avant réécriture / voir la version réécrite) | Bascule entre le texte d'origine et le texte réécrit quand un agent (une aide qui s'exécute en parallèle des réponses) a réécrit le message. |
| **Marquer comme nouveau départ** | Roleplay uniquement. Fait partir de ce message la mémoire que le modèle garde du chat, quand Advanced Memory (la fonctionnalité de mémoire à long terme de Marinara) est activé. Voir [Advanced Memory](../agents/memory.md). |
| **Mettre la lecture en pause** / **Reprendre la lecture** / **Relancer la lecture** | Pilote l'audio parlé quand Text to Speech (une voix lit les messages à haute voix) est activé et en train de parler. |

Pour aller plus loin : [Peek Prompt](peek-prompt.md), [Branches de chat](branches.md), [Les scènes](../roleplay/scenes.md) (un chat de scène est un court Roleplay créé en branche à partir d'un chat), [Traduction des messages](../integrations/message-translation.md), [Configuration du Text to Speech (TTS)](../media/tts-setup.md), [Génération guidée et Impersonate](guided-and-impersonate.md), [notes privées](../roleplay/commands.md#your-private-notes).

## Modifier un message

1. Ouvre le message pour le modifier :
   - En Roleplay, clique sur **Modifier** (le crayon) sur le message.
   - En Conversation, clique sur **⋯** (**Plus d'actions**) sur le message, puis sur **Modifier**.
   - Sur téléphone ou tablette, fais un appui long sur le message et touche **Modifier**.
2. Modifie le texte.
3. Clique sur **Enregistrer** (**enregistrer** en Conversation), ou appuie sur <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> sur un Mac). <kbd>Enter</kbd> seul ajoute une nouvelle ligne. Sur ordinateur, les boutons affichent les touches : **Esc annuler** et **Ctrl+Enter enregistrer**.
4. Pour arrêter sans enregistrer, clique sur **Annuler** (**annuler** en Conversation) ou appuie sur <kbd>Esc</kbd>.

Deux réglages de **Paramètres → En discussion → Modification et swipes** permettent de lancer une modification plus vite. Les deux sont activés par défaut.

- **La flèche haut modifie le dernier message** : appuie sur <kbd>Up</kbd> quand la zone de saisie est vide pour modifier le dernier message, le tien ou celui de l'IA. <kbd>Ctrl</kbd>+<kbd>Up</kbd> modifie plutôt ton propre dernier message. Le curseur se place à la fin du texte, et enregistrer ou annuler te ramène dans la zone de saisie.
- **Double-clic pour modifier les messages** : double-clique sur un message Roleplay, ou touche-le deux fois.

<a id="delete-a-message"></a>

## Supprimer un message

1. Clique sur **Delete** sur le message. La boîte de dialogue **Supprimer le message** s'ouvre.
2. Choisis une option.

| Option | Ce qu'elle fait |
| --- | --- |
| **Delete only this swipe (1/3)** | Retire le swipe affiché. Visible seulement s'il y a plus d'un swipe. |
| **Delete all other swipes** | Garde le swipe affiché et retire les autres. Visible seulement s'il y a plus d'un swipe. |
| **Delete this message** | Retire le message et tous ses swipes. |
| **Delete more** | Sélectionne ce message et tous ceux qui se trouvent en dessous, puis ouvre la barre de sélection. |
| **Cancel** | Ferme la boîte de dialogue. |

Dans la barre de sélection, clique sur des messages pour les ajouter. **Sélectionner tous les messages au-dessus** et **Sélectionner tous les messages en dessous** étendent la sélection, **Tout désélectionner** la vide, et **Supprimer la sélection** supprime les messages sélectionnés. La barre indique combien de messages sont sélectionnés.

Les messages supprimés vont dans la corbeille du chat. Pour en récupérer un, clique sur **Annuler** dans la notification, ou utilise **Restaurer** dans l'onglet **Corbeille** de la recherche de messages du chat sous 30 jours.

## Les swipes : des réponses alternatives

Un swipe est une version d'une réponse de l'IA. Un même message peut en contenir plusieurs : tu compares les réponses et tu gardes celle qui te plaît. En Conversation et en Roleplay, les réponses de l'IA ont un contrôle de swipe qui affiche le swipe actif et le total, par exemple "2/4". Pour ne l'afficher que lorsqu'un message a deux swipes ou plus, désactive **Toujours afficher le menu des swipes** dans **Paramètres → Apparence**.

- **Previous swipe** et **Next swipe** (swipe précédent et swipe suivant) parcourent les swipes.
- La zone numérique permet de sauter à un swipe. Saisis un numéro et appuie sur <kbd>Enter</kbd>. Son libellé est **Jump to swipe 1-N**.
- Sur le swipe le plus récent, le bouton pour avancer devient **Generate next swipe** (générer le swipe suivant) et crée un nouveau swipe.

Tu ne peux pas supprimer le dernier swipe. L'application affiche "Cannot delete the last remaining swipe". Utilise plutôt **Supprimer ce message**.

<a id="touch-gestures"></a>

## Gestes tactiles

Dans la nouvelle disposition sur un téléphone ou une tablette, les swipes et les appuis prolongés remplacent les boutons qui apparaissent au passage du pointeur sur un ordinateur.

- **Fais glisser la réponse la plus récente** vers la gauche ou la droite pour parcourir ses swipes. Un glissement vers la gauche au-delà du dernier demande "Generate a new reply?" avant d'en créer un, car une nouvelle réponse coûte une requête.
- **Fais glisser le titre** de la barre du haut vers la gauche ou la droite pour parcourir tes onglets ouverts. Home compte comme l'onglet précédant le premier. Cela fonctionne dans la disposition pour téléphone, qu'une tablette utilise quand elle est tenue à la verticale ; tournée sur le côté, une tablette affiche plutôt la barre d'onglets.
- **Fais glisser un chat** de la liste des chats vers la gauche pour afficher **Pin**, **Rename**, **Tags** et **Delete**.
- **Appuie longuement sur un message** pour afficher ses actions : Regenerate, Edit, Copy, Branch et les autres. Maintenir un message ne sélectionne pas son texte. Pour copier une partie d'un message, ouvre **Modifier** et sélectionne les mots à cet endroit. Sur la réponse la plus récente, **⋯** en dessous ouvre les mêmes actions d'un toucher.
- **Appuie longuement sur un chat** dans la liste des chats pour afficher les mêmes actions.

Désactive les swipes avec **Gestes de balayage sur écran tactile** dans **Paramètres › Gestes tactiles** sur un téléphone, ou à la fin de **Paramètres › Général** sur une tablette. L'appui long continue de fonctionner dans tous les cas. Voir [Raccourcis et gestes](../home/shortcuts-and-gestures.md#turning-swipes-off).

La première fois que Marinara s'ouvre sur un téléphone, une tablette ou un ordinateur, une courte visite montre où se trouvent les éléments sur ce type d'appareil, y compris ces gestes sur écran tactile. Après la première réponse d'un chat, un petit conseil peut apparaître ; un chat en affiche au plus un par visite. L'aide de chaque mode s'ouvre depuis **Qu'y a-t-il sur cet écran ?** dans les réglages du chat (voir [Aide pour chaque mode de chat](../home/tutorial.md#help-for-each-chat-mode)). Relance la visite, ou réinitialise les conseils, depuis **Paramètres › Général › Confirmations et aide › Visites guidées**.

## Lire les anciens messages

Un chat s'ouvre sur ses messages les plus récents. En Conversation et en Roleplay, remonte tout en haut : les messages plus anciens se chargent automatiquement, deux fois de suite. Ensuite, continue à faire défiler au-delà du haut, ou tire vers le bas avec un doigt. Un anneau se remplit à côté de **Continue à tirer** ; quand **Relâche pour charger** apparaît, relâche. Tu peux aussi cliquer sur **Charger plus** en haut. Tu restes au même endroit dans le chat.

Dans un long chat, Marinara n'en affiche qu'une partie à la fois. Quand tu es remonté loin, **Afficher les plus récents** et **Plus récents**, en bas, te ramènent vers les messages récents. Règle le nombre de messages chargés à la fois avec **Messages par page** dans **Paramètres → En discussion**.

<a id="regenerate-continue-and-retry"></a>

## Régénérer, continuer et relancer

Ces trois actions se ressemblent, mais font des choses différentes.

| Action | Résultat |
| --- | --- |
| **Regenerate** | Un nouveau swipe. L'original est conservé. Sur écran tactile, l'application demande "Générer une nouvelle réponse ?" uniquement la première fois, alors qu'elle ne le demande jamais sur ordinateur ; après avoir choisi **Générer**, elle ne le demande plus (réactive la question avec **Demander avant de régénérer sur écran tactile** dans **Paramètres › En discussion › Modification et swipes**). Quand **Guider les swipes et régénérations avec la zone de saisie** est activé et que la zone de message contient du texte, le bouton affiche **Régénérer (guidé)**. |
| **Continuer à écrire** (ou `/continue`) | Plus de texte dans le même message, sans nouveau swipe. |
| **Send** (envoyer) à vide | Une réponse toute neuve. |

### Continuer une réponse

Ouvre **⋯** sur la dernière réponse de l'IA et choisis **Continuer à écrire** (sur un téléphone ou une tablette, maintiens le doigt sur le message). Le modèle reprend là où sa dernière réponse s'est arrêtée et le nouveau texte arrive progressivement dans le même message, sur le swipe que tu regardes. Continuer à écrire n'apparaît que sur le dernier message du chat, si c'est une réponse de l'IA.

Pour garder Continuer à écrire sur le message, sélectionne cette action dans **Paramètres → En discussion → Boutons des messages**. Le bouton se trouve sous le message, à côté de **Régénérer**.

Tu peux aussi saisir `/continue` (ou `/cont`) dans la zone de saisie et l'envoyer :

```text
/continue
```

Marinara ajoute une ligne vide avant le nouveau texte. Pour l'accrocher directement au dernier caractère, désactive **Paramètres → En discussion → Réponses → Ajouter une nouvelle ligne avant le texte de Continuer à écrire**.

### Relancer avec un Send à vide

Si le dernier message est le tien et que la zone de saisie est vide, **Send** relance au lieu d'envoyer. En Roleplay, un **Send** à vide lance aussi un nouveau tour après la réponse de l'IA. Il ne rallonge jamais la réponse précédente. Voir [Envoyer des messages et le streaming](sending-and-streaming.md#retry-without-retyping).

## Masquer un message à l'IA

Clique sur **Hide from AI** pour garder un message hors du prompt lors des tours suivants. Le message reste visible pour toi, avec une étiquette **Hidden from AI**. Clique sur **Unhide from AI** pour l'envoyer de nouveau.

Dans un chat de groupe Roleplay, la commande s'appelle **Choisis à qui masquer ceci** (ou **Changer à qui ceci est masqué** une fois le message masqué) et ouvre un sélecteur d'avatars. Choisis l'avatar du groupe pour masquer le message à tout le monde, ou choisis un ou plusieurs personnages pour ne le masquer qu'à eux. Un marqueur en forme d'œil barré sur le message montre qui ne peut pas le voir. Dans un chat à un seul personnage, le bouton masque ou réaffiche directement.

Si tu masques un message à un personnage et que ce message contient un murmure qui lui est destiné, il reçoit quand même ce murmure, mais rien du reste. Masquer le message à tout le monde retire aussi les murmures. Voir [Murmures et secrets](../roleplay/commands.md#whispers-and-secrets).

Pour masquer une plage de messages, utilise `/hide` et `/unhide`. Voir [Commandes slash](slash-commands.md). La numérotation des messages commence à 1 au premier message.

Quand l'option **Décider qui voit les nouveaux messages** d'Advanced Memory est activée, les nouveaux messages d'un chat de groupe où les personnages répondent un par un sont automatiquement masqués aux personnages absents. Ton propre choix l'emporte toujours. Voir [Décider qui voit les nouveaux messages](../agents/advanced-memory.md#deciding-who-sees-new-messages).

<a id="change-who-said-a-message"></a>

## Changer l'auteur d'un message

Dans un chat de groupe, tu peux attribuer un message de l'IA à un autre intervenant sans le supprimer.

1. Ouvre **⋯** (**Plus d'actions**) sur le message et clique sur **Changer d'intervenant**. Sur ordinateur, tu peux aussi faire un clic droit sur le message.
2. Choisis un personnage. En Roleplay, tu peux aussi choisir **Narrator** (narrateur).

Le message affiche le nouvel intervenant, et les tours suivants le lisent comme le sien. Le texte, les swipes, le raisonnement et l'heure restent les mêmes.

- Tous les swipes déjà présents sur le message changent avec lui, même si des intervenants différents les ont écrits. Un swipe que tu génères plus tard appartient à celui qui l'écrit.
- Si le message était masqué au personnage que tu choisis, ce personnage peut de nouveau le lire.
- Un message **Grouped** (groupé) de Conversation qui nomme ses intervenants dans le texte n'a pas de bouton **Change speaker**. Modifie plutôt les noms dans le texte.

## Ouvrir la fiche d'un personnage depuis un message

Clique ou touche l'image d'un personnage à côté de son message pour la voir en grand. Le bouton **Ouvrir la fiche de personnage de {name}** (l'icône de personne) de la visionneuse la ferme et ouvre la fiche de ce personnage, pour le modifier sans passer par les réglages du chat. Dans une réponse de groupe dont les images alternent, il ouvre le personnage affiché au moment où tu as touché l'image.

<a id="message-display-toggles"></a>

## Interrupteurs d'affichage des messages

Ils se trouvent dans **Paramètres → En discussion → Informations des messages**.

| Interrupteur | Par défaut | Ce qu'il affiche |
| --- | --- | --- |
| **Show message numbers** (afficher les numéros de message) | Désactivé | Un numéro sur chaque message, les mêmes numéros que ceux qu'utilisent `/goto`, `/hide` et `/unhide`. |
| **Show token usage on messages** (afficher l'usage des tokens sur les messages) | Désactivé | Les tokens du prompt et de la réponse pour chaque réponse de l'IA (les tokens sont de petits morceaux de texte que le modèle compte), plus les accès au cache et le temps de réponse quand ils sont disponibles. |
| **Show model name on messages** (afficher le nom du modèle sur les messages) | Désactivé | Le modèle qui a écrit chaque réponse. |
| **Afficher la note "anciens messages non envoyés"** | Activé | Une note sous une réponse, comme "1109 older messages not sent", quand des messages plus anciens ne tenaient pas dans le prompt. Les notes sur une réponse coupée ou vide s'affichent toujours. |

## Guides associés

- [Envoi et streaming des messages](sending-and-streaming.md) : envoyer, arrêter et relancer les réponses.
- [Branches de chat](branches.md) : **Créer une branche ici** et la liste des branches.
- [Génération guidée et Impersonate](guided-and-impersonate.md) : régénérations guidées et consigne enregistrée.
- [Référence des commandes slash](slash-commands.md) : `/continue`, `/hide`, `/unhide` et `/goto`.
