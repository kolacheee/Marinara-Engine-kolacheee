# Envoyer des messages et le streaming

Saisis un message, envoie-le et regarde la réponse apparaître. Ce guide couvre l'envoi, les pièces jointes, le streaming, l'arrêt d'une réponse, la relance et la lecture d'une erreur.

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

Marinara accepte les images, les fichiers PDF et les fichiers texte brut (`.txt`, `.md`, `.markdown`, `.json`, `.jsonl`, `.csv`, `.log`, `.xml`, `.yaml`, `.yml`). Chaque fichier doit peser 20 Mo au maximum. Marinara refuse un fichier plus lourd ou d'un type non pris en charge, avec une note.

Pour créer plutôt une image à envoyer, voir [Générer une image](#generate-a-picture).

Un modèle ne peut voir une image que s'il prend en charge la vision. Pour un modèle qui ne traite que du texte, active **Description des images** dans **Réglages du chat → Paramètres avancés**. Ce réglage est désactivé par défaut. Marinara décrit alors chaque image en texte, avec un modèle de ton choix, et envoie cette description à la place de l'image.

## Générer une image

**Générer une image**, dans la section **Pièces jointes et plus** du menu plus, crée une image avec ta connexion d'images et la joint à ton prochain message. Taper `/photo` ouvre aussi ce formulaire, avec le texte qui suit la commande comme description.

1. Sous **What it shows** (ce qu'elle montre), décris l'image. Le modèle d'image reçoit cette description telle quelle, avec le profil de style et le style artistique du chat.
2. Facultatif : sous **Who's in it** (qui y figure), coche les personnages présents dans l'image, et **Me** (moi) pour ton persona. Leur apparence est ajoutée à la description.
3. Facultatif : active **Write the prompt for me** (rédiger le prompt pour moi). Le modèle rédacteur de prompts du chat transforme alors ta description et l'apparence des personnes choisies en prompt d'image, au lieu d'envoyer tes mots tels quels. Il ne lit que ces éléments, pas le chat. L'interrupteur est mémorisé pour tous les chats. Si le chat n'a pas de modèle rédacteur de prompts, ou si ce modèle échoue, le formulaire en indique la raison et aucune image n'est dessinée.
4. Choisis une **Shape** (forme) : **Square** (carrée), **Wide** (large) ou **Tall** (haute). Elles utilisent les tailles **Portraits**, **Arrière-plans** et **Illustrations** dans **Bibliothèque → Configurations de chat → Réglages des images → Formats**, en conservant cette forme.
5. Choisis **Générer**. Une image peut prendre une minute. Si **Vérifier les prompts avant l'envoi** est activé dans les Paramètres, tu vois d'abord le prompt et peux le modifier.
6. Sous **How it's sent** (mode d'envoi), choisis comment le modèle lit l'image : **Sent in the chat** (envoyée dans le chat, le modèle lit que tu l'as envoyée) ou **Reference for the narrator** (référence pour le narrateur, le modèle la lit comme une image de référence de ta part, pas comme un élément de l'histoire). À chaque ouverture du formulaire, Conversation démarre sur **Sent in the chat**, et Roleplay sur **Reference for the narrator**. Ta description est ce que le modèle lit à propos de l'image.
7. Choisis **Joindre**. L'image apparaît dans une pastille au-dessus de la saisie, comme un fichier joint, et accompagne ton prochain message.

Avant de joindre l'image, **Modifier** l'ouvre dans la visionneuse complète, où tu peux la régénérer avec un prompt modifié ou, si ta connexion le permet, la modifier en peignant sur une zone. **Joindre** utilise la dernière image affichée dans la visionneuse. **Change description** (modifier la description) revient à la première étape.

Toute image que tu ne joins pas est supprimée à la fermeture du formulaire, y compris si tu changes de chat ou recharges la page, pour que tes essais ne remplissent pas la galerie du chat. L'image jointe reste dans la galerie.

Avec un modèle d'image NovelAI, chaque personne choisie qui possède des tags d'image reçoit sa propre description de personnage dans l'image. Si **Write the prompt for me** est activé, le modèle rédacteur de prompts écrit aussi ces descriptions. L'écran de vérification les affiche, et elles sont renvoyées avec le prompt que tu confirmes.

L'envoi des avatars des personnes au modèle d'image comme images de référence suit le réglage propre au chat : celui des selfies en Conversation, celui d'Illustrator en Roleplay, et celui de Game en Game. Quand ils ont été envoyés, une ligne sous l'image l'indique.

Une image jointe conserve son lien avec la galerie. Clique dessus dans le message envoyé pour l'ouvrir dans la visionneuse, qui propose **Régénérer** et affiche le prompt. Une nouvelle version remplace l'image dans le message, et la supprimer de la galerie la retire du message.

Conversation utilise la connexion d'images du chat, comme les selfies. Roleplay utilise celle de l'agent Illustrator. Sans connexion définie, Marinara utilise la connexion d'images par défaut.

## Le menu plus

En plus de **Joindre des fichiers ou des photos** et de **Générer une image**, le menu plus propose les [commandes slash](slash-commands.md) les plus utilisées sous forme de lignes, pour t'éviter de les mémoriser.

| Section | Conversation | Roleplay |
| --- | --- | --- |
| **Pièces jointes et plus** | **Joindre des fichiers ou des photos**, **Générer une image** | **Joindre des fichiers ou des photos**, **Générer une image** |
| **Fun** (divertissement) | **Selfie**, **Message vidéo**, **Games** (jeux), **Lancer les dés** | **Illustrer**, **Video clip** (clip vidéo), **Lancer les dés**, **Random event** (événement aléatoire), **HTML panel** (panneau HTML) |
| **Référence** | **Lier avec @** | aucun |
| **Chat** | **Status** (statut), **Remind me** (me rappeler), **New scene** (nouvelle scène), **Messages**, **Voir le prompt**, **Aide** | **Guide the reply** (guider la réponse), **Incarner**, **Speak as** (parler en tant que), **New scene**, **Messages**, **Voir le prompt**, **Aide** |

- **Games**, **Random event**, **Voir le prompt** et **Aide** s'exécutent tout de suite, comme si tu avais tapé `/games`, `/random`, `/prompt` ou `/help`. Le texte que tu avais saisi reste dans le champ. **Voir le prompt** ouvre l'[aperçu du prompt](peek-prompt.md).
- Les autres lignes de commande ouvrent un formulaire : une fenêtre sur ordinateur, un panneau qui monte du bas de l'écran sur téléphone. Le formulaire demande les détails et affiche, sous **Same as typing** (équivaut à taper), la commande qu'il exécutera. Son bouton principal exécute cette commande comme si tu l'avais tapée, et le texte déjà saisi reste dans le champ.
  - **Message vidéo** demande qui. **Selfie** demande qui figure dans l'image : choisis autant de personnages du chat que tu veux, ainsi que **Me**, ton persona. Le premier choisi envoie le selfie, et les autres y figurent. Le formulaire demande aussi ce que l'image doit montrer.
  - **Guide the reply** demande qui répond, ou **Anyone** (n'importe qui), et quelle direction donner à l'histoire.
  - **Status** demande le statut, et le personnage si le chat en contient plusieurs.
  - **Lancer les dés** démarre à `1d20`, avec des boutons de d4 à d100. Tu peux saisir n'importe quels dés, par exemple `2d6+3`.
  - **Remind me** demande le délai, en heures et minutes ou avec un bouton comme **15 min**, et ce qu'il faut te rappeler.
  - **Incarner** (Roleplay) est un sous-menu, voir [Sous-menus](#submenus-and-more). **Write it as a draft** (rédiger un brouillon) place la réponse dans ton champ de message pour la modifier d'abord. **Post it** (publier) l'écrit et l'envoie tout de suite. Les deux acceptent une direction facultative. **Impersonate prompt** (prompt d'incarnation) affiche l'instruction utilisée pour incarner dans ce chat, pour la modifier ou la rétablir avec **Rétablir la valeur par défaut**. Voir [Génération guidée et incarnation](guided-and-impersonate.md).
  - **Speak as** (Roleplay) demande qui parle et un message. Les fichiers joints dans le champ accompagnent le message de ce personnage, comme avec `/as`. Laisse le message vide, sans pièce jointe, pour que le personnage écrive sa propre réponse.
  - **Text a character** (Roleplay) demande le destinataire, le texto et, avec une Conversation liée, s'il va dans le chat lié ou un chat privé. Voir [Envoyer un texto à un personnage depuis l'histoire](connected-chats.md#text-a-character-from-the-story).
  - **New scene** demande ce qui se passe, ou rien pour poursuivre le fil du chat. Cela crée une scène Roleplay en branche du chat, comme `/scene`.
  - **HTML panel** (Roleplay) demande ce que le panneau doit montrer, avec quatre points de départ : **Carte**, **Lettre**, **Notice board** (panneau d'affichage) et **Character sheet** (fiche de personnage). Le panneau est dessiné sans scripts : c'est une image, pas un plateau sur lequel déplacer des pièces.
  - **Messages** est un sous-menu avec **Hide messages** (masquer des messages), **Unhide messages** (réafficher des messages) et **Go to message** (aller au message). Les deux premiers demandent un message ou un premier et un dernier message, comptés depuis le début du chat. En Roleplay, **Hide messages** peut les masquer pour un seul personnage. **Go to message** demande un numéro et fait défiler le chat jusqu'à ce message.
  - **Illustrer** accepte une plage de messages à illustrer, par exemple de 4 à 9, les personnes présentes (autant de personnages du chat et **Me** que tu veux, ou personne pour laisser la scène décider), et ce qu'il faut montrer. Laisse la plage vide pour les derniers messages.
  - Avant toute exécution, le formulaire indique au niveau du champ ce qui manque, par exemple le texte d'un rappel.
  - Fermer un formulaire conserve ce que tu y as saisi pour ce chat, jusqu'à son exécution.
  - Tant qu'une réponse est en cours, le bouton du formulaire attend qu'elle soit terminée.
  - Deux personnages du même nom ne peuvent pas être choisis, car la commande ne peut pas les distinguer. Il en va de même si la commande interpréterait le nom comme quelqu'un d'autre, par exemple un personnage nommé Me dans **Selfie**. **Illustrer** écrit les personnes sous forme de liste : cela vaut donc aussi pour un nom contenant une virgule ou un guillemet, et pour **Me** si un personnage porte le nom de ton persona. **Selfie** peut envoyer un selfie au nom d'un personnage dont le nom contient une virgule ou un guillemet, mais ne peut pas l'ajouter à la liste des autres : le formulaire le signale et te demande de le choisir en premier. **Illustrer** refuse aussi un nom de plus de 100 caractères.
- **Lier avec @** saisit `@` et ouvre la liste des personnages du chat, comme quand tu tapes `@`.

### Sous-menus et More

Une ligne avec une flèche, comme **Incarner** ou **Messages**, ouvre ses choix sur place. Le menu reste ouvert, avec une ligne de retour en haut qui indique où tu es. Appuie sur <kbd>Right arrow</kbd> pour ouvrir un sous-menu, et sur <kbd>Left arrow</kbd> ou <kbd>Escape</kbd> pour revenir en arrière. <kbd>Escape</kbd> ferme le menu depuis le niveau principal.

La dernière ligne, **More** (plus), ouvre une liste de toutes les commandes, chacune avec une épingle. Chaque ligne est épinglée au départ, donc présente au niveau principal. Appuie sur son épingle (**Move … to More**, déplacer vers More) pour la retirer du niveau principal. Elle reste dans **More**, et **Keep … in the menu** (garder dans le menu) l'épingle à nouveau. Pour ordonner les lignes épinglées, fais glisser une ligne par sa poignée, ou donne le focus à la poignée et appuie sur <kbd>Alt</kbd> + <kbd>Up</kbd> ou <kbd>Down</kbd>.

Roleplay et Conversation conservent chacun leurs propres épingles. Elles sont enregistrées avec tes réglages : tous tes appareils affichent donc le même menu.

Une ligne n'apparaît que si le chat peut utiliser sa commande : **Générer une image**, **Selfie**, **Message vidéo**, **Illustrer** et **Video clip** nécessitent l'agent Illustrator.

Utilise les flèches pour parcourir le menu et <kbd>Enter</kbd> pour choisir. <kbd>Escape</kbd> le ferme. Sur téléphone, tire le panneau vers le bas ou touche à l'extérieur pour le fermer.

## Afficher une image de galerie dans un message

Les pièces jointes sont là pour que le modèle les voie. Un lien de galerie, lui, t'affiche une image à l'intérieur du texte du message. Les messages acceptent la syntaxe d'image Markdown, et Marinara résout les liens `card://` vers les fichiers de galerie :

```text
![a caption](card://characters/<character-id>/gallery/<filename>.png)
```

En Roleplay, le navigateur de ressources du chat peut insérer un lien pour toi. Tu peux aussi en coller un dans les messages, les salutations et les dialogues d'exemple.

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

- **Preparing context...**
- **Building prompt...**
- **Scanning lorebooks...**
- **Recalling memories...**
- **Running agents...**
- **Retrieving knowledge...**
- **Generating...**

Si le statut d'un personnage indique qu'il est occupé ou absent, un indicateur d'attente remplace les points. La réponse démarre quand le personnage est disponible.

## Voir la réflexion du modèle

Certains modèles renvoient une trace de raisonnement cachée, appelée "thinking". Quand une réponse en comporte une, une icône de cerveau, **View model thoughts** (voir les pensées du modèle), apparaît sur le message. Clique dessus pour lire le raisonnement.

Pour que cela fonctionne, le modèle doit renvoyer son raisonnement. Certains modèles l'encadrent de balises en texte brut. Pour ceux-là, définis **Balises de réflexion** dans les paramètres de génération, pour que Marinara puisse séparer le raisonnement de la réponse. Voir [Paramètres de génération](../prompts/generation-parameters.md).

## Arrêter une réponse

Clique sur le bouton d'arrêt, c'est-à-dire le bouton **Send** pendant le streaming d'une réponse. Le texte déjà arrivé est en général conservé. Un arrêt volontaire n'affiche jamais d'erreur.

## Relancer sans tout retaper

Si le dernier message est le tien et que l'IA n'a jamais répondu, laisse la zone de saisie vide et clique sur **Send** (ou appuie sur <kbd>Enter</kbd>). Marinara lance une nouvelle réponse sans ajouter de message en double. En mode Conversation, le bouton affiche une flèche circulaire dans cet état. Si la zone contient un brouillon, **Send** envoie plutôt ce brouillon.

En Roleplay, un **Send** à vide lance aussi une réponse toute neuve après que l'IA a déjà répondu. Il ne rallonge pas la réponse précédente. Pour prolonger la réponse précédente, utilise **Continuer à écrire** dans son menu **⋯**, ou `/continue`. Voir [Actions sur un message](messages.md).

## Quand une erreur de génération apparaît

Une réponse qui échoue affiche un toast (un court message flottant) en bas de l'écran pendant quelques secondes, et ton message reçoit une ligne **Échec · Réessayer**. Clique sur **Échec** pour revoir la raison, ou sur **Réessayer** pour redemander la réponse. Tu peux copier le texte du toast.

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

Une longue réponse peut prendre du temps. Tu peux l'arrêter à tout moment. Sur un téléphone, le navigateur peut mettre en pause l'onglet d'un chat quand tu passes à autre chose. Si une réponse était en streaming, Marinara affiche **Finishing in background...**, puis vérifie si la réponse s'est terminée sur le serveur. Si elle n'est pas apparue, actualise le chat un peu plus tard.
