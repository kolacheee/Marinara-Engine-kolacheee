# Créer et modifier des personnages

Une fiche de personnage est le fichier qui définit un personnage IA : qui il est, comment il parle, à quoi il ressemble et comment un chat démarre avec lui. Tu l'écris dans l'éditeur de personnage. L'IA relit les champs de la fiche à chaque réponse : plus l'écriture est claire et précise, plus le personnage reste cohérent.

<a id="create-a-character"></a>

## Créer un personnage

1. Ouvre **Bibliothèque**, puis **Personnages**.
2. Clique sur **Nouveau personnage** en haut. Un nouveau personnage non enregistré s'ouvre comme une page, avec **Nouveau · pas encore enregistré** sous son nom. (La tuile **Nouveau personnage** de la grille propose aussi un modèle.)
3. Saisis un **Nom**. Le nom est obligatoire.
4. Clique sur **Choisir un avatar** pour ajouter une image. Cette étape est facultative.
5. Écris une **Description** (qui est le personnage) et un **Premier message** (comment s'ouvre un chat Roleplay). Les deux sont facultatifs ici.
6. Clique sur **Enregistrer** en haut. Rien n'est enregistré avant cela.

Le personnage est enregistré, et l'éditeur de personnage complet s'ouvre à sa place pour tout le reste : salutations, lorebook, images et autres éléments. Clique de nouveau sur **Enregistrer** après toute modification.

Si tu quittes le nouveau personnage avant de cliquer sur **Enregistrer**, l'application te demande si tu veux l'enregistrer. Dans la disposition classique, **Nouveau personnage** ouvre plutôt la fenêtre **Créer un personnage**.

Si tu as déjà un fichier de fiche, clique plutôt sur **Import / Export**. Voir [Importer et exporter des fiches de personnage](import-export.md). Pour trouver des personnages créés par d'autres, clique sur **Parcourir en ligne**. Voir [Navigateur de fiches](bot-browser.md).

<a id="start-a-chat-with-your-character"></a>

### Démarrer un chat avec ton personnage

Clique sur **Chat** en haut de l'éditeur. S'il n'y a pas encore de chats, il te demande quel mode lancer : **Conversation**, **Roleplay** ou **Game Mode**. Dès que le personnage a des chats, **Chat** liste les plus récents, avec un nouveau chat en dessous.

Si le haut de la page indique **Changements non enregistrés**, **Chat** enregistre d'abord la fiche pour que le chat utilise tes modifications. Si l'enregistrement échoue, tu restes sur la fiche avec l'erreur et aucun chat ne s'ouvre.

Tu peux aussi choisir le personnage quand tu démarres un chat. Voir [Premiers pas en mode Roleplay](../roleplay/getting-started.md) ou [Premiers pas en mode Conversation](../conversation/getting-started.md).

## L'éditeur de personnage en un coup d'œil

L'éditeur de personnage s'ouvre comme une page dans son propre onglet. Le chemin en haut indique **Bibliothèque › Personnages ›** suivi du nom du personnage ; clique sur **Personnages** pour revenir à ta bibliothèque.

Le haut de la page contient les commandes que tu utilises le plus :

- **Chat**. Voir [Démarrer un chat avec ton personnage](#start-a-chat-with-your-character).
- **Enregistrer**. Il indique **Enregistré** quand il n'y a rien à enregistrer, puis **Changements non enregistrés** avec un bouton **Enregistrer** après une modification. Pendant l'opération, il affiche **Téléversement…** (un avatar est en cours de téléversement), **Création des embeddings…** (un lorebook est en cours d'ajout à la fiche) ou **Enregistrement…**. <kbd>Ctrl</kbd>+<kbd>S</kbd> (<kbd>Cmd</kbd>+<kbd>S</kbd> sur Mac) enregistre aussi. **Enregistrer** conserve le numéro de version de la fiche.
- **Enregistrer la version**. La flèche à côté de **Enregistrer** ouvre un petit menu avec **Enregistrer** et **Enregistrer la version**. **Enregistrer la version** affiche le prochain numéro, par exemple `Save version (v1.0 → v1.1)`. Ce bouton enregistre tes modifications et augmente le numéro de version d'un cran, même si rien d'autre n'a changé. <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> (<kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>S</kbd> sur Mac) fait la même chose. La flèche est visible tant que l'interrupteur **Historique des versions** est activé.
- Le menu **⋯** (**Plus d'actions**), qui contient :
  - **Ajouter aux favoris** (ou **Retirer des favoris**). Il fonctionne comme l'étoile d'une fiche de la bibliothèque : le choix est enregistré aussitôt, ne compte pas comme une modification non enregistrée et ne change pas la version de la fiche.
  - **Demander à Professor Mari**, pour interroger Professor Mari sur cette fiche.
  - **Exporter**. Voir [Importer et exporter des fiches de personnage](import-export.md).
  - **Mettre à jour depuis un fichier de fiche…**. Voir [Mettre à jour un personnage que tu as déjà](import-export.md#update-a-character-you-already-have).
  - **Déplacer vers Personas**, qui déplace cette fiche vers tes personas. Voir [Déplacer une fiche entre Characters et Personas](personas.md#move-a-card-between-characters-and-personas).
  - **Importer le personnage comme persona**, qui copie cette fiche dans un nouveau persona, le personnage que tu incarnes. Voir [Personas](personas.md).
  - **Dupliquer**, qui en fait une copie avec ses sprites et l'ouvre.
  - **Supprimer le personnage**.

À gauche se trouvent l'avatar (**Ajouter une image** et **Téléverser**), un champ de titre ou commentaire pour un court libellé comme `Modern AU version`, une ligne avec le créateur et la version, les tags et **Demander à Professor Mari**. À côté se trouve une suggestion pour le champ sur lequel tu travailles, qui change selon le champ : par exemple **Aide-moi à remplir ceci** quand il est vide, ou **Resserrer ceci** quand il est long.

En dessous, **Sur cette fiche** liste les parties utilisées par la fiche : toujours **Fiche** (avec **Description** et **Dialogues et salutations**), **Lorebook du personnage** et **Détails**, plus toute autre partie qui contient quelque chose, comme **Images**. Clique sur une partie pour la rejoindre. Les parties que la fiche laisse vides ont un **+**, dans cet ordre : **Configuration du joueur**, **Images**, **Couleurs**, **Voix**, **Profil Conversation**, **Caractéristiques de Roleplay**, **Game Mode** et **Avancé**. Clique sur l'une d'elles pour l'ajouter à la page.

Pendant que tu saisis un tag dans **+ tag**, les tags correspondants déjà utilisés dans ta bibliothèque apparaissent en dessous : clique sur l'un d'eux (ou appuie sur <kbd>↓</kbd> et <kbd>Enter</kbd>) pour l'ajouter avec son orthographe actuelle. Un tag saisi avec une casse différente de celle d'un tag existant reprend l'orthographe existante.

Sur une tablette ou dans une fenêtre étroite, l'image est petite et se place à côté du commentaire, de la ligne du créateur et des tags, avec **Recadrer**, **Générer** et **Remplacer** dessous. Sur téléphone, **Recadrer**, **Générer** et **Remplacer** sont de petits boutons à icône sous l'image (passe le pointeur dessus ou fais un appui long pour lire leur nom) ; ils sont aussi dans le menu **⋯** en haut à droite, sous les noms **Recadrer l'image**, **Générer une image** et **Remplacer l'image**. Les parties de la fiche forment une rangée de boutons qui défile horizontalement, et les parties **+** une autre, pour garder le premier champ près du haut de l'écran.

<a id="the-inspector-on-a-very-wide-window"></a>

### L'inspecteur dans une fenêtre très large

Dans une fenêtre très large (environ 2 560 pixels et plus, avec la barre latérale droite ouverte), les champs de la fiche gardent une largeur de lecture confortable et un **Inspecteur** se place à côté. Il contient quatre onglets :

- **Aperçu** montre le rendu de la fiche : le premier message sous forme de message de chat, avec `{{char}}` et `{{user}}` remplacés pour ton persona actif (les flèches parcourent les salutations alternatives), puis **Description**, **Personnalité**, **Scénario** et **Apparence**. **Chats avec ce personnage** liste tes derniers chats avec lui ; **Ouvrir à côté** en ouvre un en [vue fractionnée](../home/tabs-and-drafts.md#split-view-two-pages-at-once) à côté de l'éditeur.
- **Tokens** liste chaque champ de prompt avec son nombre estimé de tokens, la même estimation que sous chaque champ, et un total. Un chat commence par une seule salutation : le total ne compte donc que la plus longue.
- **Versions** est l'historique des versions de la fiche, la même liste que dans **Détails**.
- **Lorebooks** liste les lorebooks liés à la fiche, avec **Ouvrir** et **Ouvrir à côté**, ainsi que le nombre d'entrées du lorebook intégré. **Gérer les lorebooks** mène à la partie **Lorebook** de la fiche.

L'inspecteur montre ce que tu as saisi, enregistré ou non. **Masquer le panneau** le ferme et l'éditeur se centre à la même largeur que les autres éditeurs ; **Afficher le panneau** le fait revenir. Marinara retient ce choix pour l'éditeur de personnage et celui de persona. Dans les fenêtres plus petites et de chaque côté d'une vue fractionnée, il n'y a pas d'inspecteur et l'éditeur garde son aspect habituel.

Rien ne s'enregistre tout seul. Si tu quittes l'éditeur avec des modifications non enregistrées, Marinara te demande d'abord de choisir : **Enregistrer**, **Ne pas enregistrer** ou **Continuer à modifier**. Si la page se recharge avant l'enregistrement, l'éditeur te propose de récupérer tes modifications avec **Restaurer** ou **Abandonner**.

Parties qui ont leur propre guide :

| Partie | Guide |
| --- | --- |
| **Préparation du joueur** | [Préparation du joueur](interactive-onboarding.md) |
| **Profil Conversation** | [Profils du mode Conversation](../conversation/profiles.md) |
| **Lorebook du personnage** | [Lier des lorebooks aux personnages](../lorebooks/linking-to-characters.md) |
| **Images** | [Sprites des personnages](sprites.md) et [Galeries des personnages et des personas](galleries.md). Voir [Images](#images) ci-dessous. |
| **Couleurs** et **Caractéristiques de Roleplay** | [Couleurs des personnages et caractéristiques de Roleplay](colors-and-stats.md) |

Les sections ci-dessous couvrent **Détails**, **Fiche**, **Images**, **Voix** et **Avancé**, ainsi que les avatars et l'historique des versions.

## Images

**Images** regroupe l'apparence du personnage en images. Ses boutons en haut mènent à chaque partie :

- **Fiche de personnage** : une image de référence du personnage. Clique sur **Gérer** pour en créer, téléverser ou choisir une, et active **Utiliser comme référence pour les illustrations** pour la préférer à l'avatar lors de la génération d'images. Voir [Fiche de personnage](sprites.md#character-sheet).
- **Selfie instructions** (instructions pour les selfies) : des directives facultatives pour les selfies de ce personnage en mode Conversation, comme le style de prise de vue ou les expressions. Noodle et Slurp peuvent aussi les utiliser si tu actives cette option dans leurs réglages. Voir [Selfies](../conversation/selfies.md).
- **Sprites** : expressions, sprites en pied et clips d'appel. Voir [Sprites de personnage](sprites.md).
- **Galerie** : images et vidéos conservées avec le personnage. Voir [Galeries de personnages et de personas](galleries.md).

La partie **Images** d'un persona contient les mêmes éléments, sauf **Instructions pour les selfies**.

<a id="metadata-tab"></a>
<a id="basics"></a>

<a id="details"></a>

## Détails

**Détails** contient les informations d'identité et d'organisation. Elles t'aident à trier, partager et suivre une fiche. La plupart ne sont pas envoyées à l'IA.

- **Character ID**. En lecture seule. Il apparaît après l'enregistrement de la fiche. Clique sur **Copy** (copier) pour le copier.
- **Name**. Le nom affiché. Dans les prompts, le texte que Marinara envoie à l'IA, il correspond à `{{char}}` : un espace réservé que Marinara remplace par le nom du personnage.
- **Autres noms**. Surnoms, noms complets ou titres que le personnage porte aussi, par exemple `Clark Kent, Kal-El, Mr. Kent`. Sépare les noms par des virgules, puis appuie sur <kbd>Enter</kbd> ou clique sur **Ajouter**. Les chats Roleplay peuvent les afficher dans la couleur du nom. Le Character Tracker associe à la fiche tout personnage qu'il suit sous l'un de ces noms. Voir [Couleurs du personnage](colors-and-stats.md#the-three-colors).
- **Creator**. La personne qui a créé la fiche, pour la créditer lors du partage.
- **Version**. Le numéro de version de la fiche, par exemple `1.0`, qui accompagne les fiches exportées (Chub l'affiche). Une nouvelle fiche commence à `1.0`. Tu peux saisir toi-même un numéro à tout moment. Avec l'interrupteur **Historique des versions** activé, le numéro augmente d'un cran (1.0 → 1.1) uniquement quand tu utilises **Enregistrer la version** en haut de l'éditeur. **Enregistrer** conserve le numéro. Rien d'autre ne le change : ni la création de la fiche ou l'ajout de sa première image, ni les modifications enregistrées depuis l'éditeur de fiche d'un chat, ni les agents, Professor Mari, les imports ou les exports. L'historique des versions ne conserve les versions précédentes que si cet interrupteur est activé. Quand l'interrupteur est désactivé, le numéro reste tel quel et **Enregistrer la version** est masqué.
- **Talkativeness**. Un curseur de 0 à 100 pour cent. Il règle la fréquence à laquelle ce personnage prend la parole dans les chats de groupe. La valeur par défaut est 50 pour cent.
- **Tags**. Saisis des tags dans le champ d'ajout, puis appuie sur <kbd>Enter</kbd> ou clique sur **Add** (ajouter). Sépare plusieurs tags par des virgules. Le champ propose les tags que ta bibliothèque utilise déjà, les plus utilisés en premier. Retire un tag avec son X, ou retire-les tous avec **Tout supprimer**.
- **Notes du créateur**. Des notes privées qui ne sont jamais envoyées à l'IA.

**Répartir la description dans les champs** est un bouton situé sous **Version**. Il sort de **Description** les passages annoncés par un intitulé (personnalité, apparence, histoire, scénario, règles, exemple de dialogue) et place chacun dans son propre champ. Tu vois d'abord un court résumé, et l'appliquer enregistre la fiche en conservant la fiche non répartie dans l'historique des versions. Le bouton est inactif tant que **Description** est vide.

Le panneau **Historique des versions** se trouve lui aussi ici. Voir [Historique des versions](#version-history).

<a id="card-tab"></a>
<a id="personality--story"></a>
<a id="appearance"></a>

<a id="card"></a>

## Fiche

**Fiche** est l'espace principal de rédaction. **Description** et **Dialogue et salutations** sont toujours affichés. Les autres champs apparaissent d'abord comme des boutons **+** sur une rangée à la fin de la section **Fiche**, sous le dernier champ : **+ Résumé**, **+ Personnalité**, **+ Passé**, **+ Apparence**, **+ Garde-robe**, **+ Scénario**, **+ Résumé public** et **+ Exemple de dialogue**. Un champ contenant déjà du texte s'affiche directement comme un champ. Clique sur un bouton pour ajouter le champ. Chaque champ affiche une estimation du nombre de tokens.

| Champ | Quoi écrire | Envoyé à l'IA |
| --- | --- | --- |
| **Résumé** | Une courte présentation pour ta bibliothèque et l'aperçu de la fiche. | Non |
| **Description** | L'identité générale et le rôle du personnage. | Dans chaque prompt |
| **Personnalité** | Le tempérament, les habitudes de langage, les comportements types. | Oui |
| **Passé** | Le passé, les origines, les relations importantes. | Oui |
| **Apparence** | Le physique, les vêtements, les détails visuels. Sert aussi à préremplir un prompt d'avatar IA. | Oui |
| **Scénario** | Le cadre par défaut des nouveaux chats avec ce personnage. | Oui |
| **Résumé public** | La fiche sans ses parties privées. | Seulement là où une macro ou un réglage le demande |

**Résumé public** décrit ce que les autres personnages pourraient voir ou savoir du personnage : apparence, manière d'être, rôle, réputation et relations qui ne sont pas secrètes. N'y mets ni secrets, ni pensées intérieures, ni passé privé, ni instructions sur la façon de jouer le personnage. Ce texte n'est jamais envoyé avec la fiche de ce personnage. Un prompt ne le lit que là où tu places la macro `{{publicFace}}`, ou `{{personaPublicFace}}` pour ton persona. Voir [Macros de prompt](../prompts/macros.md#identity-character-and-persona-macros). Dans un chat de groupe Roleplay en mode Individual, **Résumés publics des autres** l'envoie lors des tours des autres personnages. Voir [Autres réglages Individual](../chats/group-chats.md#more-individual-settings). Un agent dont la source **Personnages** ou **Persona** est réglée sur **Résumé public** le lit à la place de la fiche. Voir [Autres réglages](../agents/custom-agents.md#other-settings). Avec **Envoyer les résumés publics** activé, Impersonate en Roleplay le lit à la place de la fiche. Voir [Les réglages d'Impersonate](../chats/guided-and-impersonate.md#the-impersonate-settings).

**Apparence** a deux onglets, **Prose** et **Tags d'image**. **Prose** contient le texte de l'apparence lui-même. **Tags d'image** contient de courts tags pour les prompts d'image, comme un mot déclencheur LoRA (un mot-clé qui active un style d'image personnalisé). Saisir des tags coche **Utiliser pour les prompts d'image**, et un point sur l'onglet indique qu'ils sont utilisés. Tant que la case est cochée et le champ contient des tags, les prompts d'image utilisent ces tags exactement tels qu'ils sont écrits, en incluant la prose uniquement comme informations de contexte. Décoche-la pour garder les tags sans les utiliser : les prompts d'image reviennent alors à **Prose**. Le prompt d'avatar IA est lui aussi rempli à partir des tags. Le narrateur voit toujours le texte de **Prose**. **Images** y mène avec **Aller à Apparence**. L’onglet a sa propre baguette. Voir [Tags d’image avec la baguette](#image-tags-from-the-wand).

Sous les tags, **Tags négatifs** liste ce avec quoi le personnage ne doit jamais être dessiné, par exemple `bangs` pour un personnage aux cheveux longs auquel le modèle ajoute sans cesse une frange. Ils partagent **Utiliser pour les prompts d'image** : les saisir coche aussi cette option. Si les tags au-dessus restent vides, les prompts d'image utilisent toujours **Prose**, plus les tags négatifs. Leur destination dépend de l'image :

- **NovelAI avec ses prompts par personnage** : dans le prompt négatif propre à ce personnage, pour que les autres gardent leur frange.
- **Ce personnage seul dans l'image** (une illustration, un selfie, un avatar, un portrait de tracker) : dans le prompt négatif de l'image.
- **Plusieurs personnages avec un autre modèle d'image** : ils sont exclus du prompt négatif commun, qui toucherait tout le monde. Illustrator veille quand même à ce que ces traits n'apparaissent pas dans l'image.

Pour Illustrator, ils suivent **Joindre l'apparence de la fiche**. Voir [Illustrator](../media/illustrator-agent.md).

La section **Dialogues et salutations** définit l'ouverture du chat et le ton du personnage :

- **Premier message**. Le message d'ouverture d'un nouveau chat Roleplay. Les chats Conversation et Game ne commencent pas par un message d'accueil.
- **Salutations alternatives**. Des messages d'ouverture supplémentaires. Dans un nouveau chat Roleplay, ils deviennent d'autres versions (swipes) du premier message : tu peux donc passer au swipe que tu veux. Les commandes haut et bas les réordonnent, et le X en supprime un. Le premier message est la salutation n° 1 : la première alternative est donc la salutation n° 2. Une salutation alternative laissée vide est supprimée à l'enregistrement.
- **Salutations réservées aux groupes**. Affichées seulement si la fiche en contient (les fiches V3 le permettent). L'auteur de la fiche les a écrites pour les chats de groupe. Tu peux les modifier ou les retirer, et elles restent dans la fiche et ses exports, mais les nouveaux chats dans Marinara commencent par le premier message ou une salutation alternative.
- **Exemple de dialogue**. Des échanges d'exemple qui apprennent au personnage sa façon de parler. Utilise `<START>` pour séparer les échanges, et `{{user}}` et `{{char}}` comme espaces réservés.

```text
<START>
{{user}}: Hello!
{{char}}: *waves excitedly* Hey there!
```

Les salutations et les messages d'exemple peuvent afficher des images de la Gallery du personnage. Voir [Réutiliser une image de galerie dans les messages et les salutations](galleries.md#reuse-a-gallery-image-in-messages-and-greetings). Quand les salutations affichent des images venues d'autres sites web, **Save images locally** (enregistrer les images localement) en garde une copie dans la Gallery. Voir [Enregistrer les images web des salutations](galleries.md#save-web-images-from-greetings).

<a id="write-a-card-field-with-the-wand"></a>

### Écrire un champ de la fiche avec la baguette

**Résumé**, **Description**, **Personnalité**, **Passé**, **Apparence** (ses deux onglets), **Scénario**, **Résumé public**, **Exemple de dialogue**, **Premier message** et chaque **Salutation alternative** possèdent un bouton avec une simple icône de baguette au-dessus du champ. Son infobulle indique le champ qu'il écrit.

Avant de commencer : configure une connexion texte fonctionnelle. Voir [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md).

1. Écris dans le champ les idées que tu veux conserver, par exemple `smart, scientist, handsome`, ou laisse-le vide.
2. Remplis les autres champs de la fiche que l'IA doit utiliser comme référence. Tu n'as pas besoin d'enregistrer d'abord.
3. Clique sur la baguette du champ. Marinara écrit ce champ en prenant ton texte comme point de départ. La longueur dépend des informations de ton texte et de la fiche. Si le champ suit un format, comme des puces ou des lignes avec un libellé, ou si son texte en demande un, la baguette le respecte.
4. Modifie le résultat, puis clique sur **Enregistrer**. Pour retrouver le texte précédent, clique sur **Annuler** dans le message qui apparaît quand la baguette a terminé.

Certaines baguettes écrivent autre chose :

| Champ | Ce qu'écrit la baguette |
| --- | --- |
| **Résumé** | Une ou deux phrases à partir du nom de la fiche, de **Description**, **Personnalité**, **Passé** et **Scénario**. Elles remplacent le texte du champ. |
| **Exemple de dialogue** | Deux ou trois courts exemples d'échanges. |
| **Premier message** et **Salutation alternative** | Un message d'ouverture d'un à trois paragraphes qui te laisse libre de ta réponse. Dans une **Salutation alternative** vide, il part d'une situation différente de tes autres salutations. |
| **Résumé public** | Le reste de la fiche sans les parties privées. |
| **Tags d'image** dans **Apparence** | Une ligne de tags d'image. Voir [Tags d'image avec la baguette](#image-tags-from-the-wand). |

La baguette utilise le modèle affecté à la tâche **Agents** dans **Connexions**, ou le modèle **Main** s'il n'y en a pas. Si ce modèle échoue, celui que tu as défini sous **En cas d'échec** prend le relais.

La baguette remplace uniquement le champ choisi dans ton brouillon non enregistré. Si la génération échoue, ton texte reste intact. Si tu modifies ce champ pendant l'attente, ou si tu passes à une autre fiche, un résultat tardif n'écrase pas ton travail. **Annuler** laisse aussi un champ intact si tu l'as modifié après la baguette. Tu n'as pas besoin de Professor Mari pour utiliser la baguette.

<a id="image-tags-from-the-wand"></a>

#### Tags d’image avec la baguette

La baguette de **Tags d'image** dans **Apparence** écrit des tags d’après l’apparence de la fiche, surtout **Apparence**. Elle coche **Utiliser pour les prompts d'image**.

- Les tags existants non expliqués par l’apparence, comme un déclencheur LoRA, restent inchangés au début.
- Viennent les nouveaux : `1girl`, `1boy` ou `1other`, puis les traits durables du corps, cheveux, yeux, peau, visage et marques. Sans tag conservé, la ligne commence par `1girl`, `1boy` ou `1other`.
- Ils sont en anglais, minuscules, séparés par des virgules, au style de Danbooru (site d’images anime dont beaucoup de modèles ont appris les tags).
- Ils utilisent uniquement les traits de la fiche, sans vêtements, expressions, poses ou lieux, qui changent avec la scène.

Ils viennent du modèle, pas d’une liste réelle de tags Danbooru ; une formulation peut être inconnue du modèle d’images. Relis et corrige avant d’enregistrer.

## Ajouter un avatar

L'avatar est l'image affichée pour le personnage dans le chat et dans ta bibliothèque.

### Téléverser une image

1. Clique sur **Téléverser** sur la vignette de l'image en haut à gauche de l'éditeur.
2. Choisis un fichier image. La nouvelle image apparaît aussitôt.

Dès qu'un personnage a un avatar, un outil de recadrage de l'avatar apparaît sous **Détails**. Il sert à déplacer ou à zoomer l'image dans son cercle, ou à retirer l'avatar.

### Générer un avatar avec l'IA

Avant de commencer : ajoute une connexion de génération d'images. Le bouton d'avatar IA n'apparaît que si tu en as une. Voir [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md).

1. Survole la vignette de l'avatar et clique sur le bouton baguette. La fenêtre **Générer l'avatar du personnage** s'ouvre.
2. Choisis une **Connexion de génération d'images**.
3. Vérifie ou modifie le **Prompt de l'avatar**. Il part des **Tags d'image** de **Apparence** quand **Utiliser pour les prompts d'image** est coché et qu'ils sont remplis. Sinon, il utilise **Apparence**, puis **Description**, puis **Personnalité**, le premier champ qui contient du texte.
4. Si la fiche a déjà un avatar, tu peux cocher **Utiliser l'avatar actuel comme référence**. Si elle a une [fiche de personnage](sprites.md#character-sheet), tu peux cocher **Utiliser la fiche de personnage comme référence** et laisser le prompt vide.
5. Clique sur **Generate** (générer). Pour un nouvel essai, clique sur **Regenerate** (régénérer).
6. Quand le résultat te convient, clique sur **Utiliser l'avatar**.

La taille de l'image vient du format **Portraits** dans **Bibliothèque → Configurations de chat → Réglages des images → Formats**. Elle vaut 1024 par 1024 par défaut. Si **Vérifier les prompts avant l'envoi** est activé, une étape de relecture du prompt s'intercale avant chaque requête.

## Voix

**Voix** définit la voix du personnage quand la synthèse vocale lit ses messages à voix haute.

- **Voix**. La voix de ce personnage. Toute modification est enregistrée aussitôt, sans passer par **Enregistrer**. C'est le même réglage que la ligne de ce personnage dans les réglages de la tâche **Voix** de **Connexions**. Laisse le champ vide pour utiliser la voix par défaut. Si une autre fiche au nom correspondant a une voix (par exemple, cette fiche en est une copie dans un univers alternatif, ou AU), le champ vide affiche le nom de cette voix, car cette fiche l'utilise aussi.
- **Preview** (écouter). Joue une courte phrase avec cette voix. La phrase dit le nom du personnage, ou le **Phonetic name** (nom phonétique) s'il est défini.
- **Phonetic name**. Une orthographe facultative, utilisée uniquement pour corriger la prononciation. Ce champ fait partie de la fiche : clique donc sur **Save** pour le conserver.

Si la synthèse vocale est désactivé, ou si tous les personnages partagent une seule voix, une courte note remplace le champ **Voix**. Avec une voix commune, la note propose **Utiliser une voix par personnage**. **Ouvrir les réglages de synthèse vocale** ouvre les réglages de la tâche **Voix** dans **Connexions**. Voir [Configuration du Text to Speech (TTS)](../media/tts-setup.md).

## Avancé

**Avancé** contient les contrôles du prompt. Laisse-les vides pour un personnage ordinaire. Ils s'appliquent aux modes Conversation, Roleplay et Game. En Conversation et Game, le preset fournit uniquement le prompt du mode (son prompt Conversation ou Game). Il ne désactive pas les consignes après l'historique ni le prompt en profondeur du personnage.

- **Prompt système**. Des instructions propres au personnage, ajoutées via le bloc de personnage du preset actif, le contexte de personnage en mode Conversation ou la fiche de personnage en Game Mode. Cela ne remplace pas le prompt système principal du chat, sauf comme dans SillyTavern : dans un chat Roleplay à un seul personnage, un prompt système contenant `{{original}}` remplace le **Prompt principal** du preset, et `{{original}}` représente le texte de ce prompt principal.
- **Consignes après l'historique**. Un texte placé après l'historique du chat, juste avant que l'IA écrive, par exemple "Reste dans le personnage".
- **Prompt en profondeur**. Un texte inséré dans l'historique du chat. **Profondeur** indique de combien de messages on remonte : 0 place le texte juste après le dernier message. La valeur par défaut est 4. **Rôle** vaut **Système**, **Utilisateur** ou **Assistant**. La valeur par défaut est Système. Avec **Post-traitement des messages** sur **Fusionner les messages de même rôle** (par défaut), un prompt en profondeur de rôle Système est envoyé à l'intérieur du message après lequel il se place, le tien ou celui de l'IA ; voir [Voir le prompt](../chats/peek-prompt.md).

La section **Scripts regex** contient les scripts de recherche-remplacement de ce seul personnage. Voir [Scripts regex](../extending/regex-scripts.md).

<a id="use-an-alternate-field-in-selected-chats"></a>

## Utiliser un champ alternatif dans certains chats

Un champ alternatif donne au même personnage une autre description, apparence, histoire ou autre détail dans les chats choisis, tandis que partout ailleurs l'original reste en place. **Description**, **Personnalité**, **Passé**, **Scénario**, **Résumé public**, **Apparence** et **Exemple de dialogue** possèdent chacun **Ajouter un champ alternatif** en dessous. Un champ que tu n'as pas encore ajouté n'en a pas : clique d'abord sur son bouton **+** à la fin de la section **Fiche** (par exemple **+ Passé**).

1. Clique sur **Ajouter un champ alternatif** sous le champ à varier. Marinara copie le texte du champ dans une nouvelle alternative.
2. Facultatif : clique sur son titre, par exemple **Alternative 1 de Passé**, et saisis un nom comme `Young`. Un nom compte au plus 60 caractères. Laisse le nom vide pour garder le titre numéroté.
3. Modifie l'alternative. Elle a sa propre baguette, qui prend le texte et le nom de l'alternative comme point de départ et ne modifie pas le champ d'origine. Sans texte ni nom, elle écrit une version différente de l'original et de tes autres alternatives.
4. Ouvre **Active in 0 chats** (actif dans 0 chats) et coche les chats qui doivent l'utiliser. Seuls les chats incluant ce personnage sont proposés.
5. Clique sur **Save**.

Tu peux aussi faire ce choix depuis un chat. Ouvre **Réglages du chat** et déplie **Alternatives des champs de la fiche**. La section liste le persona du chat et chaque personnage du chat qui a des alternatives, avec un menu par champ. Choisis **Original** ou une alternative par son nom. La fiche est enregistrée aussitôt, et le choix s'applique dès la prochaine réponse. La section est masquée quand rien dans le chat n'a d'alternatives.

Règles :

- Un chat ne peut utiliser qu'une seule alternative par champ. Cocher un chat dans une autre alternative, ou en choisir une autre dans Réglages du chat, l'y déplace.
- Sans chat coché, l'alternative reste inactive pour plus tard.
- Une alternative vide efface ce champ dans ses chats.
- Une alternative de **Apparence** a ses propres onglets **Prose** et **Tags d'image**, avec ses propres **Tags négatifs**. Dans ses chats, ses tags et ses tags négatifs remplacent ceux de la fiche. Si ses tags sont vides ou décochés, les prompts d'image utilisent la prose de l'alternative, jamais les tags de la fiche. Une nouvelle alternative copie aussi les tags de la fiche. Son onglet **Tags d'image** a une baguette qui lit le texte et les tags de l'alternative.
- Les remplacements de scénario et d'apparence pour les images propres au chat restent prioritaires.
- **Résumé** n'a pas d'alternatives. Celles que tu as créées dans une version antérieure restent dans la fiche et ses exports, mais rien ne les utilise.
- Si le personnage quitte un chat, son affectation est suspendue, puis reprend quand tu ajoutes à nouveau le personnage.
- L'exportation, l'importation, la duplication et la conversion entre personnages et personas conservent le texte alternatif, mais effacent les coches des chats. Les sauvegardes du profil complet conservent les coches.

Pour supprimer une alternative, clique sur sa corbeille, confirme avec **Delete** (supprimer), puis clique sur **Save**. Ses chats retrouvent le champ d'origine. Supprimer une alternative ne supprime jamais le champ d'origine.

<a id="dress-a-character-with-the-wardrobe"></a>

## Habiller un personnage avec la garde-robe

La **Garde-robe** se trouve juste sous **Apparence**, dans la partie **Fiche**. Elle contient des tenues, qui s'ajoutent à l'apparence, et des transformations, qui la remplacent : un chat peut ainsi changer l'apparence d'un personnage sans copier toute la fiche. Choisis ce que porte un personnage dans **Réglages du chat → Garde-robe**. Voir [Garde-robe : tenues et transformations](wardrobe.md).

<a id="version-history"></a>

## Historique des versions

Tant que l'interrupteur **Historique des versions** est activé, chaque enregistrement qui modifie la fiche ajoute un instantané dans **Historique des versions**, sous **Détails**, avec **Enregistrer** comme avec **Enregistrer la version**. Jusque-là, le panneau affiche `Previous card states will appear here after the next edit.` Un compteur indique le nombre d'instantanés enregistrés. Mettre à jour le personnage à partir d'une fiche plus récente enregistre toujours un instantané au préalable, même si l'interrupteur est désactivé. Voir [Mettre à jour un personnage que tu as déjà](import-export.md#update-a-character-you-already-have).

Pour comparer une version enregistrée avec ta fiche actuelle :

1. Ouvre **Détails**.
2. Dans **Version history**, clique sur une version enregistrée. Une fenêtre de comparaison liste côte à côte les champs de la fiche et signale chaque champ modifié.

Pour revenir à une version plus ancienne :

1. Ouvre la fenêtre de comparaison de cette version, ou clique sur son icône de restauration dans la liste.
2. Clique sur **Restore this version** (restaurer cette version), puis confirme.

Marinara enregistre d'abord ta fiche actuelle dans l'historique des versions (sauf si elle correspond déjà à cette version), pour que tu puisses y revenir plus tard.

Autres commandes du panneau :

- L'icône crayon modifie le numéro de version de fiche d'un instantané sans le restaurer.
- L'icône corbeille supprime un instantané. Ta fiche actuelle ne change pas.
- **Reset** (réinitialiser) supprime tous les instantanés enregistrés et remet la version de la fiche à 1.0. Marinara te demande de confirmer, et l'action est irréversible. **Reset** est inactif tant que tu as des modifications non enregistrées.

## Relire les mises à jour de fiche proposées par un agent

Pendant un chat Roleplay, un agent facultatif peut suggérer de petites modifications des champs de la fiche d'après la scène. La fenêtre **Examiner les mises à jour de la fiche de personnage** s'ouvre pour que tu décides de ce que tu gardes. Pour chaque modification proposée :

- **Approuver** l'applique et ajoute une entrée dans l'historique des versions. Le numéro de version reste tel quel.
- **Regenerate** demande à l'agent un nouvel essai.
- **Reject** (rejeter) l'écarte.

Si le texte a changé depuis la proposition, l'application te prévient avant de te laisser forcer la modification. Pour activer ou désactiver ces agents, voir [Agents : des aides IA pour tes chats](../agents/agents-overview.md).

## Si cela n'a pas fonctionné

- **La baguette ne fait rien ou échoue.** Vérifie que tu as une connexion texte fonctionnelle. Ton brouillon n'est jamais écrasé en cas d'échec.
- **Pas de bouton d'avatar IA.** Ajoute d'abord une connexion de génération d'images.
- **Impossible de supprimer Professor Mari.** C'est un personnage intégré : Marinara la réinitialise à chaque démarrage. Voir [Professor Mari, ton assistante intégrée](../home/professor-mari.md).

## Guides associés

- [Garde-robe : tenues et transformations](wardrobe.md)
- [Personas](personas.md)
- [Importer et exporter des fiches de personnage](import-export.md)
- [Organiser ta bibliothèque de personnages](library-organization.md)
