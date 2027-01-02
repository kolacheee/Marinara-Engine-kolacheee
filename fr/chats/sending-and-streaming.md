# Envoyer des messages et le streaming

Saisis un message, envoie-le et regarde la réponse apparaître. Joins des fichiers, arrête une réponse, relance-la ou lis une erreur quand elle apparaît.

## Envoyer un message

Avant de commencer : ton chat a besoin d'un modèle. Voir [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md).

1. Saisis ton texte dans la barre de saisie, en bas du chat.
2. Clique sur **Envoyer**. En Roleplay, appuie sur <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>⌘</kbd>+<kbd>Enter</kbd> sur un Mac). En Conversation et en Game Mode, appuie sur <kbd>Enter</kbd>. Le texte indicatif de la zone de message et un conseil affiché une seule fois le précisent aussi.

Ton message apparaît, puis la réponse s'affiche au fil de son écriture, au rythme défini dans **Vitesse de streaming**. Un chat ne peut générer qu'une réponse à la fois. Pendant le streaming d'une réponse, **Send** se change en bouton d'arrêt.

Si ça n'a pas marché : si aucun modèle n'est défini pour le chat, la réponse échoue aussitôt avec un message qui indique qu'aucune connexion n'est configurée. Choisis-en un dans [Réglages du chat](chat-settings.md).

### Send on Enter

Ce réglage se trouve dans **Paramètres → En discussion → Zone de saisie**. Il y a un interrupteur par mode de chat, enregistré sur l'appareil où tu le règles : un téléphone et un ordinateur peuvent donc avoir des réglages différents.

| Mode de chat | Par défaut | Quand il est désactivé |
| --- | --- | --- |
| Roleplay | Désactivé | <kbd>Enter</kbd> ajoute une nouvelle ligne ; <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> sur Mac) envoie le message, tout comme **Envoyer**. |
| Conversations | Activé | <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> sur Mac) envoie le message. |
| Game | Activé | <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> sur Mac) envoie le message. |

Roleplay est désactivé par défaut, car les messages de roleplay sont souvent longs et ont besoin de sauts de ligne. Professor Mari a son propre interrupteur, **Enter sends to Professor Mari** (Enter envoie à Professor Mari), dans **Settings → General → Professor Mari** (Paramètres → Général → Professor Mari).

## Joindre des images et des fichiers

1. Touche le bouton plus dans la barre de saisie. Son menu s'ouvre au-dessus du bouton sur ordinateur, et dans un panneau qui monte du bas de l'écran sur téléphone. Sur téléphone, pendant que tu tapes, le bouton plus et le bouton **Modèle et persona** se replient dans un seul bouton fléché pour laisser de la place à ton texte ; touche la flèche pour les faire réapparaître.
2. Choisis **Joindre des fichiers ou des photos**, puis un fichier. Il s'affiche sous forme de petite pastille au-dessus de la saisie.
3. Envoie comme d'habitude.

Tu peux aussi coller une image ou un fichier dans le champ de message, ou l'y déposer, sans ouvrir le menu.

Marinara accepte les images, les fichiers PDF et les fichiers texte brut (`.txt`, `.md`, `.markdown`, `.json`, `.jsonl`, `.csv`, `.log`, `.xml`, `.yaml`, `.yml`). Chaque fichier doit peser 20 Mo au maximum. Marinara refuse un fichier plus lourd ou d'un type non pris en charge et affiche un message.

Pour créer une image à envoyer, voir [Générer une image](#generate-a-picture).

Un modèle ne peut voir une image que s'il prend en charge la vision. Pour un modèle qui ne traite que du texte, active **Description des images** dans **Réglages du chat → Paramètres avancés**. Ce réglage est désactivé par défaut. Marinara décrit alors chaque image en texte, avec un modèle de ton choix, et envoie cette description à la place de l'image.

<a id="generate-a-picture"></a>

## Générer une image

Dans la section **Joindre** du menu plus, **Generate a picture** (générer une image) crée une image avec ta connexion d'images et la joint à ton prochain message. Tape aussi `/photo` pour ouvrir le formulaire. Le texte après la commande sert de description.

1. Sous **What it shows** (ce que montre l'image), décris l'image. Marinara envoie ta description telle quelle au modèle d'images, avec le profil de style et le style artistique du chat.
2. Facultatif : sous **Qui figure dans l'image**, coche les personnages à représenter et **Me** (moi) pour ton persona. Leur apparence est ajoutée à la description.
3. Facultatif : active **Rédiger le prompt à ma place**. Le modèle de prompt du chat transforme ta description et l'apparence des personnes choisies en prompt d'image, au lieu d'envoyer ton texte tel quel. Il ne lit que ces éléments, sans le chat. Le réglage est mémorisé pour tous les chats. Si le chat n'a pas de modèle de prompt ou si ce modèle échoue, le formulaire en indique la raison et aucune image n'est créée.
4. Choisis une **Shape** (forme) : **Square** (carrée), **Wide** (large) ou **Tall** (haute). Les trois formes prennent leurs tailles dans **Portraits**, **Arrière-plans** et **Illustrations** sous **Bibliothèque → Configurations de chat → Réglages des images → Canevas**, ajustées pour garder la forme.
5. Choisis **Générer**. Une image peut prendre une minute. Si **Vérifier les prompts avant l'envoi** est activé dans les Paramètres, tu vois d'abord le prompt et peux le modifier.
6. Dans **How it's sent** (mode d'envoi), choisis comment le modèle reçoit l'image. Avec **Sent in the chat** (envoyée dans le chat), il comprend que tu l'as envoyée. Avec **Reference for the narrator** (référence pour le narrateur), il comprend que tu lui fournis une image de référence hors de l'histoire. À chaque ouverture du formulaire, Conversation choisit **Sent in the chat** et Roleplay **Reference for the narrator**. Le modèle lit ta description pour savoir ce que l'image montre.
7. Choisis **Joindre**. L'image s'affiche sous forme de pastille au-dessus de la saisie, comme un fichier joint, et part avec ton prochain message.

Avant de joindre l'image, **Modifier** l'ouvre dans la visionneuse complète. Tu peux y relancer la génération avec un prompt modifié ou, si ta connexion le permet, retoucher l'image en peignant sur une zone. **Joindre** utilise l'image affichée quand tu fermes la visionneuse. **Modifier la description** te ramène à la première étape.

Les images que tu ne joins pas sont supprimées à la fermeture du formulaire, même si tu changes de chat ou recharges la page. Les essais ne remplissent donc pas la galerie du chat. L'image jointe y reste.

Avec un modèle d'images NovelAI, le prompt d'image comprend une description de personnage pour chaque personne choisie qui a des tags d'image. Quand **Rédiger le prompt à ma place** est activé, le modèle de prompt rédige aussi ces descriptions. La vérification du prompt affiche ces descriptions, et Marinara les envoie avec le prompt que tu confirmes.

L'envoi des avatars des personnes au modèle d'image comme images de référence suit le réglage propre au chat : celui des selfies en Conversation, celui d'Illustrator en Roleplay et le réglage propre à Game. Une [fiche de personnage](../characters/sprites.md#character-sheet) dont **Utiliser comme référence pour les illustrations** est activé est envoyée même quand ce réglage est désactivé. Une ligne sous l'image indique quand des avatars ou des fiches ont été envoyés comme références.

Une image jointe conserve son lien avec la galerie. Clique dessus dans le message envoyé pour l'ouvrir dans la visionneuse, qui propose **Régénérer** et affiche le prompt. Une nouvelle version remplace l'image dans le message, et la supprimer de la galerie la retire du message.

Conversation utilise la connexion d'images du chat, comme les selfies. Roleplay utilise celle de l'agent Illustrator. Sans connexion définie, Marinara utilise la connexion d'images par défaut.

<a id="the-plus-menu"></a>

## Le menu plus

En plus de **Joindre des fichiers ou des photos** et de **Générer une image**, le menu plus propose les [commandes slash](slash-commands.md) les plus utilisées sous forme de lignes, pour t'éviter de les mémoriser.

| Section | Conversation | Roleplay |
| --- | --- | --- |
| **Pièces jointes et plus** | **Joindre des fichiers ou des photos**, **Générer une image** | **Joindre des fichiers ou des photos**, **Générer une image** |
| **Fun** (divertissement) | **Selfie**, **Message vidéo**, **Games** (jeux), **Lancer les dés** | **Illustrer**, **Video clip** (clip vidéo), **Lancer les dés**, **Random event** (événement aléatoire), **HTML panel** (panneau HTML) |
| **Référence** | **Lier avec @** | aucun |
| **Chat** | **Status** (statut), **Remind me** (me rappeler), **New scene** (nouvelle scène), **Messages**, **Voir le prompt**, **Aide** | **Guide the reply** (guider la réponse), **Incarner**, **Speak as** (parler en tant que), **New scene**, **Messages**, **Voir le prompt**, **Aide** |

- **Jeux**, **Random event**, **Voir le prompt** et **Aide** s'exécutent aussitôt, comme si tu avais tapé `/games`, `/random`, `/prompt` ou `/help`. Ce que tu avais saisi reste dans la zone de message. **Voir le prompt** ouvre l'[aperçu du prompt](peek-prompt.md).
- Les autres commandes ouvrent un formulaire, dans une fenêtre sur ordinateur ou un volet qui monte du bas de l'écran sur téléphone. Le formulaire demande les détails et indique sous **Same as typing** (équivaut à taper) la commande à exécuter. Son bouton principal exécute la commande comme si tu l'avais tapée. Ce que tu avais saisi reste dans la zone de message.
  - **Message vidéo** te demande qui doit apparaître. Dans **Selfie**, tu peux sélectionner autant de personnages du chat que tu veux, et **Me** pour ton persona. La première personne choisie envoie le selfie, et les autres y figurent. Le formulaire te demande aussi ce que l'image doit montrer.
  - **Guide the reply** te demande qui doit répondre, avec l'option **Tout le monde**, et quelle direction donner à l'histoire.
  - **Status** demande le statut, et le personnage si le chat en contient plusieurs.
  - **Lancer les dés** démarre à `1d20`, avec des boutons de d4 à d100. Tu peux saisir n'importe quels dés, par exemple `2d6+3`.
  - **Remind me** demande le délai, en heures et minutes ou avec un bouton comme **15 min**, et ce qu'il faut te rappeler.
  - **Incarner** en Roleplay ouvre un sous-menu. Voir [Sous-menus](#submenus-and-more). **Write it as a draft** (écrire un brouillon) place la réponse dans la zone de message pour te laisser la modifier. **Publier** l'écrit et l'envoie aussitôt. Les deux acceptent une consigne facultative. **Impersonate prompt** (prompt d'Impersonate) montre la consigne qu'Impersonate utilise dans ce chat. Tu peux la modifier ou la rétablir avec **Réinitialiser par défaut**. Voir [Génération guidée et Impersonate](guided-and-impersonate.md).
  - **Speak as** (parler en tant que) en Roleplay demande qui parle et quel message envoyer. Les fichiers joints dans la zone de saisie partent avec le message de ce personnage, comme avec `/as`. Laisse le message vide, sans rien joindre, pour que le personnage écrive sa propre réponse.
  - **Text a character** (écrire à un personnage) en Roleplay demande à qui tu écris, le message et, avec une Conversation liée, s'il va dans le chat lié ou dans un chat privé. Voir [Écrire à un personnage depuis l'histoire](connected-chats.md#text-a-character-from-the-story).
  - **New scene** (nouvelle scène) demande ce qui se passe. Si tu ne précises rien, la scène poursuit la conversation. Comme `/scene`, cette commande crée une branche de Roleplay à partir du chat.
  - **HTML panel** (panneau HTML) en Roleplay demande ce que le panneau doit montrer. Quatre modèles sont proposés pour commencer : **Carte**, **Lettre**, **Notice board** (tableau d'affichage) et **Fiche de personnage**. Le panneau est affiché comme une image fixe sans scripts : il n'est donc pas interactif.
  - **Messages** est un sous-menu avec **Hide messages** (masquer des messages), **Unhide messages** (réafficher des messages) et **Go to message** (aller au message). Les deux premiers demandent un numéro de message ou une plage du premier au dernier. Les numéros commencent au premier message du chat. En Roleplay, les deux peuvent s'appliquer à un seul personnage. **Go to message** demande un numéro et fait défiler le chat jusqu'à ce message.
  - **Illustrer** peut s'appuyer sur une plage de messages, par exemple de 4 à 9. Précise ce qu'il faut montrer et sélectionne autant de personnes que tu veux parmi les personnages du chat et **Me**. Pour que la scène décide qui apparaît, ne choisis personne. Laisse la plage vide pour utiliser les derniers messages.
  - Si un élément manque, par exemple le texte d'un rappel, le formulaire l'indique à côté du champ concerné et n'exécute pas la commande.
  - Quand tu fermes un formulaire, tes saisies restent mémorisées pour ce chat jusqu'à ce que tu exécutes la commande.
  - Tant qu'une réponse est en cours de génération, tu ne peux pas utiliser le bouton du formulaire.
  - Si deux personnages ont le même nom, tu ne peux choisir ni l'un ni l'autre, car la commande ne peut pas les distinguer. Il en va de même quand un nom désigne quelqu'un d'autre pour la commande, par exemple Me dans **Selfie**. **Illustrer** écrit les personnes sous forme de liste. Tu ne peux donc pas y choisir un nom qui contient une virgule ou un guillemet, ni **Me** si un personnage porte le nom de ton persona. Dans **Selfie**, un personnage dont le nom contient une virgule ou un guillemet peut envoyer le selfie. Il ne peut pas figurer dans la liste des autres personnes. Le formulaire l'indique et te demande de le choisir en premier. **Illustrer** refuse aussi les noms de plus de 100 caractères.
- **Lier avec @** saisit `@` et ouvre la liste des personnages du chat, comme quand tu tapes `@`.

<a id="submenus-and-more"></a>

### Sous-menus et More

Une ligne avec une flèche, comme **Incarner** ou **Messages**, affiche ses options dans le même menu. Celui-ci reste ouvert et une ligne de retour en haut nomme le sous-menu actuel. Appuie sur <kbd>Right arrow</kbd> pour ouvrir un sous-menu, puis sur <kbd>Left arrow</kbd> ou <kbd>Escape</kbd> pour revenir. Depuis le premier niveau, <kbd>Escape</kbd> ferme le menu.

La dernière ligne, **Plus**, ouvre la liste de toutes les commandes du menu. Chaque ligne a une épingle. Au départ, toutes les lignes sont épinglées au premier niveau. Clique sur l'épingle d'une ligne (**Move … to More**) pour la retirer du premier niveau. Elle reste dans **Plus**. **Keep … in the menu** permet de l'épingler de nouveau. Pour réorganiser les lignes épinglées, fais glisser une ligne par sa poignée ou place le focus sur la poignée et appuie sur <kbd>Alt</kbd> + <kbd>Up</kbd> ou <kbd>Down</kbd>.

Roleplay et Conversation conservent chacun leurs propres épingles. Elles sont enregistrées avec tes réglages : tous tes appareils affichent donc le même menu.

Une ligne n'apparaît que si le chat peut utiliser sa commande : **Générer une image**, **Selfie**, **Message vidéo**, **Illustrer** et **Video clip** nécessitent l'agent Illustrator.

Utilise les flèches pour parcourir le menu et <kbd>Enter</kbd> pour choisir. <kbd>Escape</kbd> le ferme. Sur téléphone, tire le panneau vers le bas ou touche à l'extérieur pour le fermer.

## Afficher une image de galerie dans un message

Les pièces jointes sont là pour que le modèle les voie. Un lien de galerie, lui, t'affiche une image à l'intérieur du texte du message. Les messages acceptent la syntaxe d'image Markdown, et Marinara résout les liens `card://` vers les fichiers de galerie :

```text
![a caption](card://characters/<character-id>/gallery/<filename>.png)
```

En Conversation et en Roleplay, la **Galerie** du chat peut insérer un lien pour toi : saisis du texte dans son champ de recherche et clique sur une image dans les résultats. Tu peux aussi en coller un dans les messages, les salutations et les dialogues d'exemple.

Pour la galerie propre à un personnage, utilise la forme portable `card://self/gallery/<filename>`. Elle continue de fonctionner après l'export et l'import du personnage. Le bouton **Copy image reference** (copier la référence de l'image) de la galerie la produit. Voir [Galeries de personnages](../characters/galleries.md#reuse-a-gallery-image-in-messages-and-greetings).

## Le streaming de la réponse

Le streaming affiche la réponse mot après mot, au lieu de tout d'un coup. Ces réglages se trouvent dans **Settings → Chatting → Responses** (Paramètres → Chat → Réponses).

| Réglage | Par défaut | Ce qu'il fait |
| --- | --- | --- |
| **Enable streaming** (activer le streaming) | Activé | Affiche la réponse pendant son écriture. Quand il est désactivé, la réponse entière apparaît une fois que le modèle a fini. |
| **Streaming speed** (vitesse du streaming) | 50 | Curseur de 1 à 100. Plus la valeur est basse, plus l'effet machine à écrire est lent. Cela ne change pas la vitesse d'écriture du modèle. |
| **Trim incomplete sentences from the response** (retirer les phrases incomplètes de la réponse) | Désactivé | Supprime une dernière phrase inachevée avant l'enregistrement de la réponse. Les réponses complètes et les fins en style commande restent telles quelles. |

## Indicateurs de saisie et de progression

Avant l'arrivée du premier mot, tu vois le nom du personnage avec trois points animés. Dans un chat de groupe, le nom de chaque personnage qui répond s'affiche. Pendant que le serveur prépare le prompt, une ligne de progression fait défiler ces libellés. Certaines étapes ne s'exécutent que si le chat utilise la fonctionnalité concernée : tu ne les verras donc pas forcément toutes.

- **Préparation du contexte…**
- **Construction du prompt…**
- **Analyse des lorebooks…**
- **Rappel des souvenirs…**
- **Exécution des agents…**
- **Récupération des connaissances…**
- **Génération…**

Si le statut d'un personnage indique qu'il est occupé ou absent, un indicateur d'attente remplace les points. La réponse démarre quand le personnage est disponible.

Un service peut refuser une requête parce que tu en as envoyé trop en peu de temps. Marinara attend alors et réessaie, jusqu'à 6 fois. Pendant l'attente, une ligne à côté des points décompte les secondes et indique le prochain essai, par exemple **Rate limited. Retrying in 12s (3/6)…**. Si ton compte a une limite de **Requests per minute** (requêtes par minute), la ligne peut aussi afficher **Pacing requests. Continuing in 4s…**. Tu peux arrêter la réponse pendant l'attente.

## Voir la réflexion du modèle

Certains modèles renvoient une trace de raisonnement cachée, appelée "thinking". Quand une réponse en comporte une, une icône de cerveau, **View model thoughts** (voir les pensées du modèle), apparaît sur le message. Clique dessus pour lire le raisonnement.

Pour que cela fonctionne, le modèle doit renvoyer son raisonnement. Certains modèles l'encadrent de balises en texte brut. Pour ceux-là, définis **Balises de réflexion** dans les paramètres de génération, pour que Marinara puisse séparer le raisonnement de la réponse. Voir [Paramètres de génération](../prompts/generation-parameters.md).

## Arrêter une réponse

Clique sur le bouton d'arrêt, c'est-à-dire le bouton **Envoyer** pendant le streaming d'une réponse. Le texte déjà arrivé est en général conservé. Un arrêt volontaire n'affiche jamais d'erreur.

<a id="retry-without-retyping"></a>

## Relancer sans tout retaper

Si le dernier message est le tien et que l'IA n'a jamais répondu, laisse la zone de saisie vide et clique sur **Send** (ou appuie sur <kbd>Enter</kbd>). Marinara lance une nouvelle réponse sans ajouter de message en double. En mode Conversation, le bouton affiche une flèche circulaire dans cet état. Si la zone contient un brouillon, **Send** envoie plutôt ce brouillon.

En Roleplay, un **Send** à vide lance aussi une réponse toute neuve après que l'IA a déjà répondu. Il ne rallonge pas la réponse précédente. Pour prolonger la réponse précédente, utilise **Continuer à écrire** dans son menu **⋯**, ou `/continue`. Voir [Actions sur un message](messages.md).

## Quand une erreur de génération apparaît

Une réponse qui échoue affiche un toast (un court message flottant) en haut de l'écran pendant quelques secondes, et ton message reçoit une ligne **Échec · Réessayer**. Clique sur **Échec** pour revoir la raison, ou sur **Réessayer** pour redemander la réponse. Tu peux copier le texte du toast.

Quand le problème vient de la connexion du chat (son serveur est inaccessible, il a refusé la clé ou la connexion n'a plus de crédit), le toast le dit en une phrase et propose un bouton **Ouvrir la connexion** qui ouvre la page de cette connexion.

Marinara reformule d'autres erreurs en une marche à suivre :

| Cause | Ce que t'indique la notification |
| --- | --- |
| Le modèle refuse un paramètre qu'il ne prend pas en charge | Ouvre **Réglages du chat → Paramètres avancés** et désactive **Envoyer** pour ce paramètre. |
| Le modèle exige un paramètre qui est désactivé | Réactive **Send** au même endroit. |
| La réponse est revenue vide | Renvoie ton message. |
| Une réponse est déjà en cours de génération | Attends, ou arrête-la avec le bouton d'arrêt. |
| Aucune connexion n'est configurée | Configure une connexion pour le chat. |

Si une erreur revient sans cesse, voir [Dépannage](../TROUBLESHOOTING.md).

## Connexions lentes et onglets sur mobile

Une longue réponse peut prendre du temps. Tu peux l'arrêter à tout moment. Sur un téléphone, le navigateur peut mettre en pause l'onglet d'un chat quand tu passes à autre chose. Si une réponse était en streaming, Marinara affiche **Fin en arrière-plan…**, puis vérifie si la réponse s'est terminée sur le serveur. Si elle n'est pas apparue, actualise le chat un peu plus tard. Si la réponse a échoué pendant ton absence, l'erreur t'indique pourquoi.

## Guides associés

- [Actions sur les messages : modifier, supprimer, swipe et régénérer](messages.md) : ce que tu peux faire avec un message une fois envoyé.
- [Référence des commandes slash](slash-commands.md) : toutes les commandes du menu plus, et d'autres encore.
- [Galeries de personnages et de personas](../characters/galleries.md) : les images que tu peux afficher dans les messages.
- [Résoudre les problèmes de Marinara Engine](../TROUBLESHOOTING.md) : des solutions aux erreurs qui reviennent.
