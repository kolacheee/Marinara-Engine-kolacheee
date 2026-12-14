# Créer et modifier des personnages

Une fiche de personnage est le fichier qui définit un personnage IA : qui il est, comment il parle, à quoi il ressemble et comment un chat démarre avec lui. Tu l'écris dans le Character Editor (l'éditeur de fiche de personnage). L'IA relit les champs de la fiche à chaque réponse : plus l'écriture est claire et précise, plus le personnage reste cohérent.

## Créer un personnage

1. Ouvre **Bibliothèque**, puis **Personnages**.
2. Clique sur **Nouveau personnage** en haut. Un nouveau personnage non enregistré s'ouvre comme une page, avec **Nouveau · pas encore enregistré** sous son nom. (La tuile **Nouveau personnage** de la grille propose aussi un modèle.)
3. Saisis un **Nom**. Le nom est obligatoire.
4. Clique sur **Choisir un avatar** pour ajouter une image. Cette étape est facultative.
5. Écris une **Description** (qui est le personnage) et un **Premier message** (comment s'ouvre un chat Roleplay). Les deux sont facultatifs ici.
6. Clique sur **Enregistrer** en haut. Rien n'est enregistré avant cela.

Le personnage est enregistré, et le Character Editor complet s'ouvre à sa place pour tout le reste : salutations, lorebook, images et autres éléments. Clique de nouveau sur **Enregistrer** après toute modification.

Si tu quittes le nouveau personnage avant de cliquer sur **Enregistrer**, l'application te demande si tu veux l'enregistrer. Dans la disposition classique, **Nouveau personnage** ouvre plutôt la fenêtre **Créer un personnage**.

Si tu as déjà un fichier de fiche, clique plutôt sur **Importer**. Voir [Importer et exporter des fiches de personnage](import-export.md). Pour trouver des personnages créés par d'autres, clique sur **Parcourir en ligne**. Voir [Navigateur de fiches](bot-browser.md).

### Démarrer un chat avec ton personnage

Clique sur **Chat** en haut de l'éditeur. S'il n'y a pas encore de chats, il te demande quel mode lancer : **Conversation**, **Roleplay** ou **Game Mode**. Dès que le personnage a des chats, **Chat** liste les plus récents, avec un nouveau chat en dessous.

Si le haut de la page indique **Changements non enregistrés**, **Chat** enregistre d'abord la fiche pour que le chat utilise tes modifications. Si l'enregistrement échoue, tu restes sur la fiche avec l'erreur et aucun chat ne s'ouvre.

Tu peux aussi choisir le personnage quand tu démarres un chat. Voir [Premiers pas en mode Roleplay](../roleplay/getting-started.md) ou [Premiers pas en mode Conversation](../conversation/getting-started.md).

## Le Character Editor en un coup d'œil

L'éditeur de personnage s'ouvre comme une page dans son propre onglet. Le chemin en haut indique **Bibliothèque › Personnages ›** suivi du nom du personnage ; clique sur **Personnages** pour revenir à ta bibliothèque.

Le haut de la page regroupe les éléments que tu utilises le plus :

- **Chat**. Voir [Démarrer un chat avec ton personnage](#start-a-chat-with-your-character).
- **Enregistrer**. Il indique **Enregistré** quand il n'y a rien à enregistrer, puis **Changements non enregistrés** avec un bouton **Enregistrer** après une modification. Pendant l'opération, il affiche **Téléversement…** (un avatar est en cours de téléversement), **Création des embeddings…** (un lorebook est en cours d'ajout à la fiche) ou **Enregistrement…**. <kbd>Ctrl</kbd>+<kbd>S</kbd> (<kbd>Cmd</kbd>+<kbd>S</kbd> sur Mac) enregistre aussi. **Enregistrer** conserve le numéro de version de la fiche.
- **Enregistrer la version**. La flèche à côté de **Enregistrer** ouvre un petit menu avec **Enregistrer** et **Enregistrer la version**. **Enregistrer la version** affiche le prochain numéro, par exemple `Save version (v1.0 → v1.1)`. Ce bouton enregistre tes modifications et augmente le numéro de version d'un cran, même si rien d'autre n'a changé. <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> (<kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>S</kbd> sur Mac) fait la même chose. La flèche est visible tant que l'interrupteur **Historique des versions** est activé.
- Le menu **⋯** (**Plus d'actions**), qui contient :
  - **Ajouter aux favoris** (ou **Retirer des favoris**). Il fonctionne comme l'étoile d'une fiche de la bibliothèque : le choix est enregistré aussitôt, ne compte pas comme une modification non enregistrée et ne change pas la version de la fiche.
  - **Demander à Professor Mari**, pour interroger Professor Mari sur cette fiche.
  - **Exporter**. Voir [Importer et exporter des fiches de personnage](import-export.md).
  - **Mettre à jour depuis un fichier de fiche…**. Voir [Mettre à jour un personnage que tu as déjà](import-export.md#update-a-character-you-already-have).
  - **Déplacer vers Personas**, qui classe cette même fiche parmi tes personas. Voir [Déplacer une fiche entre Personnages et Personas](personas.md#move-a-card-between-characters-and-personas).
  - **Importer le personnage comme persona**, qui copie cette fiche dans un nouveau persona, le personnage que tu incarnes. Voir [Personas](personas.md).
  - **Dupliquer**, qui en fait une copie avec ses sprites et l'ouvre.
  - **Supprimer le personnage**.

À gauche se trouvent l'avatar (**Ajouter une image** et **Téléverser**), un champ de titre ou commentaire pour un court libellé comme `Modern AU version`, une ligne avec le créateur et la version, les tags et **Demander à Professor Mari**. À côté se trouve une suggestion pour le champ sur lequel tu travailles, qui change selon le champ : par exemple **Aide-moi à remplir ceci** quand il est vide, ou **Resserrer ceci** quand il est long.

En dessous, **Sur cette fiche** liste les parties utilisées par la fiche : toujours **Fiche** (avec **Description** et **Dialogues et salutations**), **Lorebook du personnage** et **Détails**, plus toute autre partie qui contient quelque chose, comme **Images**. Clique sur une partie pour la rejoindre. Les parties que la fiche laisse vides ont un **+**, dans cet ordre : **Préparation du joueur**, **Images**, **Couleurs**, **Voix**, **Profil Conversation**, **Caractéristiques de Roleplay**, **Game Mode** et **Avancé**. Clique sur l'une d'elles pour l'ajouter à la page.

Pendant que tu saisis un tag dans **+ tag**, les tags correspondants déjà utilisés dans ta bibliothèque apparaissent en dessous : clique sur l'un d'eux (ou appuie sur <kbd>↓</kbd> et <kbd>Enter</kbd>) pour l'ajouter avec son orthographe actuelle. Un tag saisi avec une casse différente de celle d'un tag existant reprend l'orthographe existante.

Sur une tablette ou dans une fenêtre étroite, l'image est petite et se place à côté du commentaire, de la ligne du créateur et des tags, avec **Recadrer**, **Générer** et **Remplacer** dessous. Sur téléphone, **Recadrer**, **Générer** et **Remplacer** sont de petits boutons à icône sous l'image (passe le pointeur dessus ou fais un appui long pour lire leur nom) ; ils sont aussi dans le menu **⋯** en haut à droite, sous les noms **Recadrer l'image**, **Générer une image** et **Remplacer l'image**. Les parties de la fiche forment une rangée de boutons qui défile horizontalement, et les parties **+** une autre, pour garder le premier champ près du haut de l'écran.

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
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Préparation du joueur** | [Préparation du joueur](interactive-onboarding.md) |
| **Profil Conversation** | [Profils du mode Conversation](../conversation/profiles.md) |
| **Lorebook du personnage** | [Lier des lorebooks aux personnages](../lorebooks/linking-to-characters.md) |
| **Images** | [Sprites des personnages](sprites.md) et [Galeries des personnages et des personas](galleries.md). Voir [Images](#images) ci-dessous. |
| **Couleurs** et **Caractéristiques de Roleplay** | [Couleurs des personnages et caractéristiques de Roleplay](colors-and-stats.md) |

Les sections ci-dessous couvrent **Détails**, **Fiche**, **Images**, **Voix** et **Avancé**, ainsi que les avatars et l'historique des versions.

## Images

**Images** regroupe l'apparence du personnage en images. Ses boutons en haut mènent à chaque partie :

- **Fiche de personnage** : une image de référence du personnage. Clique sur **Gérer** pour en créer, téléverser ou choisir une, et active **Utiliser comme image de référence** pour la préférer à l'avatar lors de la génération d'images. Voir [Fiche de personnage](sprites.md#character-sheet).
- **Selfie instructions** (instructions pour les selfies) : des directives facultatives pour les selfies de ce personnage en mode Conversation, comme le style de prise de vue ou les expressions. Noodle et Slurp peuvent aussi les utiliser si tu actives cette option dans leurs réglages. Voir [Selfies](../conversation/selfies.md).
- **Sprites** : expressions, sprites en pied et clips d'appel. Voir [Sprites de personnage](sprites.md).
- **Galerie** : images et vidéos conservées avec le personnage. Voir [Galeries de personnages et de personas](galleries.md).

La partie **Images** d'un persona contient les mêmes éléments, sauf **Instructions pour les selfies**.

## Détails

**Détails** contient les informations d'identité et d'organisation. Elles t'aident à trier, partager et suivre une fiche. La plupart ne sont pas envoyées à l'IA.

- **Character ID**. En lecture seule. Il apparaît après l'enregistrement de la fiche. Clique sur **Copy** (copier) pour le copier.
- **Name**. Le nom affiché. Dans les prompts, le texte que Marinara envoie à l'IA, il correspond à `{{char}}` : un espace réservé que Marinara remplace par le nom du personnage.
- **Other names** (autres noms). Surnoms, noms complets ou titres que le personnage porte aussi, par exemple `Clark Kent, Kal-El, Mr. Kent`. Sépare les noms par des virgules, puis appuie sur <kbd>Enter</kbd> ou clique sur **Add** (ajouter). Les chats Roleplay peuvent les afficher dans la couleur du nom, et Character Tracker relie à la fiche un personnage qu'il suit sous l'un de ces noms. Voir [Couleurs du personnage](colors-and-stats.md#the-three-colors).
- **Creator**. La personne qui a créé la fiche, pour la créditer lors du partage.
- **Version**. Le numéro de version de la fiche, par exemple `1.0`, qui accompagne les fiches exportées (Chub l'affiche). Une nouvelle fiche commence à `1.0`. Tu peux saisir toi-même un numéro à tout moment. Avec l'interrupteur **Historique des versions** activé, le numéro augmente d'un cran (1.0 → 1.1) uniquement quand tu utilises **Enregistrer la version** en haut de l'éditeur. **Enregistrer** conserve le numéro. Rien d'autre ne le change : ni la création de la fiche ou l'ajout de sa première image, ni les modifications enregistrées depuis l'éditeur de fiche d'un chat, ni les agents, Professor Mari, les imports ou les exports. L'historique des versions ne conserve les versions précédentes que si cet interrupteur est activé. Quand l'interrupteur est désactivé, le numéro reste tel quel et **Enregistrer la version** est masqué.
- **Talkativeness**. Un curseur de 0 à 100 pour cent. Il règle la fréquence à laquelle ce personnage prend la parole dans les chats de groupe. La valeur par défaut est 50 pour cent.
- **Tags**. Saisis des tags dans le champ d'ajout, puis appuie sur <kbd>Enter</kbd> ou clique sur **Add** (ajouter). Sépare plusieurs tags par des virgules. Le champ propose les tags que ta bibliothèque utilise déjà, les plus utilisés en premier. Retire un tag avec son X, ou retire-les tous avec **Tout supprimer**.
- **Notes du créateur**. Des notes privées qui ne sont jamais envoyées à l'IA.

**Répartir la description dans les champs** est un bouton situé sous **Version**. Il sort de **Description** les passages annoncés par un intitulé (personnalité, apparence, histoire, scénario, règles, exemple de dialogue) et place chacun dans son propre champ. Tu vois d'abord un court résumé, et l'appliquer enregistre la fiche en conservant la fiche non répartie dans l'historique des versions. Le bouton est inactif tant que **Description** est vide.

Le panneau **Historique des versions** se trouve lui aussi ici. Voir [Historique des versions](#version-history).

## Fiche

**Fiche** est l'espace principal de rédaction. **Description** et **Dialogue et salutations** sont toujours affichés. Les autres champs apparaissent d'abord comme des boutons **+** sur une rangée à la fin de la section **Fiche**, sous le dernier champ : **+ Résumé**, **+ Personnalité**, **+ Passé**, **+ Apparence**, **+ Garde-robe**, **+ Scénario**, **+ Résumé public** et **+ Exemple de dialogue**. Un champ contenant déjà du texte s'affiche directement comme un champ. Clique sur un bouton pour ajouter le champ. Chaque champ affiche une estimation du nombre de tokens.

| Champ | Quoi écrire | Envoyé à l'IA |
| ------------------ | ---------------------------------------------------------------- | ----------------------------------------- |
| **Résumé** | Une courte présentation pour ta bibliothèque et l'aperçu de la fiche. | Non |
| **Description** | L'identité générale et le rôle du personnage. | Dans chaque prompt |
| **Personnalité** | Le tempérament, les habitudes de langage, les comportements types. | Oui |
| **Passé** | Le passé, les origines, les relations importantes. | Oui |
| **Apparence** | Le physique, les vêtements, les détails visuels. Sert aussi à préremplir un prompt d'avatar IA. | Oui |
| **Scénario** | Le cadre par défaut des nouveaux chats avec ce personnage. | Oui |
| **Résumé public** | La fiche sans ses parties privées. | Seulement là où une macro ou un réglage le demande |

**Résumé public** décrit ce que les autres personnages pourraient voir ou savoir du personnage : apparence, manière d'être, rôle, réputation et relations qui ne sont pas secrètes. N'y mets ni secrets, ni pensées intérieures, ni passé privé, ni instructions sur la façon de jouer le personnage. Ce texte n'est jamais envoyé avec la fiche de ce personnage. Un prompt ne le lit que là où tu places la macro `{{publicFace}}`, ou `{{personaPublicFace}}` pour ton persona. Voir [Macros de prompt](../prompts/macros.md#identity-character-and-persona-macros). Dans un chat de groupe Roleplay en mode Individual, **Résumés publics des autres** l'envoie lors des tours des autres personnages. Voir [Autres réglages Individual](../chats/group-chats.md#more-individual-settings). Un agent dont la source **Personnages** ou **Persona** est réglée sur **Résumé public** le lit à la place de la fiche. Voir [Autres réglages](../agents/custom-agents.md#other-settings). Avec **Envoyer les résumés publics** activé, Impersonate en Roleplay le lit à la place de la fiche. Voir [Les réglages d'Impersonate](../chats/guided-and-impersonate.md#the-impersonate-settings).

**Apparence** a deux onglets, **Prose** et **Tags d'image**. **Prose** contient le texte de l'apparence lui-même. **Tags d'image** contient des tags courts pour les prompts d'image, comme un mot déclencheur de LoRA (un mot-clé qui active un style d'image personnalisé). Saisir des tags coche **Utiliser pour les prompts d'image**, et un point sur l'onglet indique qu'ils sont utilisés. Tant que la case est cochée et que les tags sont remplis, les prompts d'image utilisent ces tags tels quels, en gardant la prose comme contexte. Décoche-la pour garder les tags sans les utiliser : les prompts d'image reviennent alors à **Prose**. Le prompt d'avatar IA part lui aussi des tags. Le narrateur voit toujours le texte de **Prose**. **Images** y mène avec **Aller à Apparence**. L’onglet a sa propre baguette. Voir [Tags d’image avec la baguette](#image-tags-from-the-wand).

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

### Écrire un champ de la fiche avec la baguette

**Résumé**, **Description**, **Personnalité**, **Passé**, **Apparence** (ses deux onglets), **Scénario**, **Résumé public**, **Exemple de dialogue**, **Premier message** et chaque **Salutation alternative** possèdent un bouton avec une simple icône de baguette au-dessus du champ. Son infobulle indique le champ qu'il écrit.

Avant de commencer : configure une connexion texte fonctionnelle. Voir [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md).

1. Écris dans le champ les idées que tu veux conserver, par exemple `smart, scientist, handsome`, ou laisse-le vide.
2. Remplis les autres champs de la fiche que l'IA doit utiliser comme référence. Tu n'as pas besoin d'enregistrer d'abord.
3. Clique sur la baguette du champ. Marinara demande 100–300 mots pour ce champ (40–150 pour **Personnalité**, qui est un résumé concis), en prenant ton texte comme point de départ. L'infobulle de la baguette indique la plage. Exemple de dialogue demande des exemples d'échanges. **Premier message** et chaque **Salutation alternative** demandent un seul message d'ouverture qui te laisse libre de ta réponse. **Résumé public** n'a pas de plage de longueur : sa baguette réécrit le reste de la fiche sans ses parties privées, donc sa longueur dépend de ta fiche. Dans **Tags d'image** de **Apparence**, la baguette transforme plutôt l’apparence en une ligne de tags. Voir [Tags d’image avec la baguette](#image-tags-from-the-wand).
4. Modifie le résultat, puis clique sur **Save**.

La baguette utilise ta connexion texte par défaut pour les agents ou, s'il n'y en a pas, ta connexion texte par défaut. Une connexion de secours configurée pour les agents s'applique toujours.

La baguette remplace uniquement le champ choisi dans ton brouillon non enregistré. Si la génération échoue, ton texte reste intact. Si tu modifies ce champ pendant l'attente, ou si tu passes à une autre fiche, un résultat tardif n'écrase pas ton travail. Tu n'as pas besoin de Professor Mari pour utiliser la baguette.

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

1. Survole la vignette de l'avatar et clique sur le bouton baguette. La fenêtre **Generate Character Avatar** (générer l'avatar du personnage) s'ouvre.
2. Choisis une connexion dans **Image Generation Connection** (connexion de génération d'images).
3. Vérifie ou modifie le **Prompt de l'avatar**. Il part des **Tags d'image** de **Apparence** quand **Utiliser pour les prompts d'image** est coché et qu'ils sont remplis. Sinon, il utilise **Apparence**, puis **Description**, puis **Personnalité**, le premier champ qui contient du texte.
4. Si la fiche a déjà un avatar, tu peux cocher **Use current avatar as a reference** (utiliser l'avatar actuel comme référence).
5. Clique sur **Generate** (générer). Pour un nouvel essai, clique sur **Regenerate** (régénérer).
6. Quand le résultat te convient, clique sur **Use Avatar** (utiliser l'avatar).

La taille de l'image vient du format **Portraits** dans **Bibliothèque → Configurations de chat → Réglages des images → Formats**. Elle vaut 1024 par 1024 par défaut. Si **Vérifier les prompts avant l'envoi** est activé, une étape de relecture du prompt s'intercale avant chaque requête.

## Voix

**Voix** définit la voix du personnage quand le Text to Speech (synthèse vocale) le lit à voix haute.

- **Voice**. La voix de ce personnage. Toute modification est enregistrée aussitôt, sans passer par **Save**. C'est le même réglage que la ligne de ce personnage dans les réglages de la tâche **Voix** dans **Connexions**. Laisse le champ vide pour utiliser la voix par défaut. Si une fiche au nom correspondant a une voix, par exemple l'original d'une copie AU (univers alternatif), le champ vide affiche le nom de cette voix, car cette fiche l'utilise aussi.
- **Preview** (écouter). Joue une courte phrase avec cette voix. La phrase dit le nom du personnage, ou le **Phonetic name** (nom phonétique) s'il est défini.
- **Phonetic name**. Une orthographe facultative, utilisée uniquement pour corriger la prononciation. Ce champ fait partie de la fiche : clique donc sur **Save** pour le conserver.

Si le Text to Speech est désactivé, ou si tous les personnages partagent une seule voix, une courte note remplace le champ **Voice**. Avec une voix commune, la note propose **Use a voice per character** (utiliser une voix par personnage). **Open Text to Speech settings** (ouvrir les réglages de synthèse vocale) ouvre les réglages de la tâche **Voix** dans **Connexions**. Voir [Configuration du Text to Speech (TTS)](../media/tts-setup.md).

## Avancé

**Avancé** contient les contrôles du prompt. Laisse-les vides pour un personnage ordinaire. Ils s'appliquent aux modes Conversation, Roleplay et Game. En Conversation et Game, le preset fournit uniquement le prompt du mode (son prompt Conversation ou Game). Il ne désactive pas les Post-History Instructions ni le Depth Prompt du personnage.

- **Prompt système**. Des instructions propres au personnage, ajoutées via le bloc de personnage du preset actif, le contexte de personnage en mode Conversation ou la fiche de personnage en Game Mode. Cela ne remplace pas le prompt système principal du chat, sauf comme dans SillyTavern : dans un chat Roleplay à un seul personnage, un prompt système contenant `{{original}}` remplace le **Prompt principal** du preset, et `{{original}}` représente le texte de ce prompt principal.
- **Post-History Instructions**. Un texte placé après l'historique du chat, juste avant que l'IA écrive, par exemple "Stay in character".
- **Prompt en profondeur**. Un texte inséré dans l'historique du chat. **Profondeur** indique de combien de messages on remonte : 0 place le texte juste après le dernier message. La valeur par défaut est 4. **Rôle** vaut **Système**, **Utilisateur** ou **Assistant**. La valeur par défaut est Système. Avec **Post-traitement des messages** sur **Fusionner les messages de même rôle** (par défaut), un prompt en profondeur de rôle Système est envoyé à l'intérieur du message après lequel il se place, le tien ou celui de l'IA ; voir [Voir le prompt](../chats/peek-prompt.md).

La section **Scripts regex** contient les scripts de recherche-remplacement de ce seul personnage. Voir [Scripts regex](../extending/regex-scripts.md).

## Utiliser un champ alternatif dans certains chats

Un champ alternatif donne au même personnage une autre description, apparence, histoire ou autre détail dans les chats choisis, tandis que partout ailleurs l'original reste en place. Chacun des huit champs de la fiche possède **Ajouter un champ alternatif** en dessous. Un champ que tu n'as pas encore ajouté n'en a pas : clique d'abord sur son bouton **+** à la fin de la section **Fiche** (par exemple **+ Passé**).

1. Clique sur **Ajouter un champ alternatif** sous le champ à varier. Marinara copie le texte du champ dans une nouvelle alternative.
2. Facultatif : clique sur son titre, par exemple **Alternative 1 de Passé**, et saisis un nom comme `Young`. Un nom compte au plus 60 caractères. Laisse le nom vide pour garder le titre numéroté.
3. Modifie l'alternative. Elle a sa propre baguette, qui prend le texte de l'alternative comme point de départ et ne modifie pas le champ d'origine.
4. Ouvre **Active in 0 chats** (actif dans 0 chats) et coche les chats qui doivent l'utiliser. Seuls les chats incluant ce personnage sont proposés.
5. Clique sur **Save**.

Tu peux aussi faire ce choix depuis un chat. Ouvre **Réglages du chat** et déplie **Alternatives des champs de la fiche**. La section liste le persona du chat et chaque personnage du chat qui a des alternatives, avec un menu par champ. Choisis **Original** ou une alternative par son nom. La fiche est enregistrée aussitôt, et le choix s'applique dès la prochaine réponse. La section est masquée quand rien dans le chat n'a d'alternatives.

Règles :

- Un chat ne peut utiliser qu'une seule alternative par champ. Cocher un chat dans une autre alternative, ou en choisir une autre dans Réglages du chat, l'y déplace.
- Sans chat coché, l'alternative reste inactive pour plus tard.
- Une alternative vide efface ce champ dans ses chats.
- Une alternative de **Apparence** a ses propres onglets **Prose** et **Tags d'image**, avec ses propres **Tags négatifs**. Dans ses chats, ses tags et ses tags négatifs remplacent ceux de la fiche. Si ses tags sont vides ou décochés, les prompts d'image utilisent la prose de l'alternative, jamais les tags de la fiche. Une nouvelle alternative copie aussi les tags de la fiche. Son onglet **Tags d'image** a une baguette qui lit le texte et les tags de l'alternative.
- Les remplacements de scénario et d'apparence pour les images propres au chat restent prioritaires.
- Les alternatives de **Summary** restent des métadonnées et ne sont pas envoyées à l'IA.
- Si le personnage quitte un chat, son affectation est suspendue, puis reprend quand tu ajoutes à nouveau le personnage.
- L'exportation, l'importation, la duplication et la conversion entre personnages et personas conservent le texte alternatif, mais effacent les coches des chats. Les sauvegardes du profil complet conservent les coches.

Pour supprimer une alternative, clique sur sa corbeille, confirme avec **Delete** (supprimer), puis clique sur **Save**. Ses chats retrouvent le champ d'origine. Supprimer une alternative ne supprime jamais le champ d'origine.

## Habiller un personnage avec la garde-robe

La **Garde-robe** se trouve juste sous **Apparence** dans l'onglet **Fiche**. Elle contient des apparences qu'un chat peut utiliser sans copier tout le champ Apparence :

- Une **tenue** s'ajoute à Apparence. Dans les chats où elle est portée, l'IA lit Apparence suivi de `Outfit (name): …`.
- Une **transformation** remplace Apparence, par exemple une forme de loup-garou, un gain de puissance ou un déguisement. L'IA lit `Form (name): …` à la place d'Apparence, et la tenue par défaut est aussi retirée. Une tenue choisie dans le chat peut toujours être portée par-dessus.

Un élément sans prose compte quand même. L'IA lit sa description à la place, ou ses tags d'image cochés s'il n'a pas de description, par exemple `Outfit (Pyjamas): striped flannel pyjamas`, ou `Current outfit: name` quand il n'a rien de tout cela. Une transformation sans prose ne remplace pas Apparence : l'Apparence de la fiche et la tenue par défaut restent en place, suivies de la ligne de la transformation. Une apparence qui n'a qu'un nom et un dossier de sprites n'est pas perdue.

Rien ne change tant qu'un chat ne choisit pas un élément : le jeu habituel reste donc identique. La seule exception est une **tenue par défaut**, décrite ci-dessous.

1. Clique sur **Ajouter une tenue** ou **Ajouter une transformation**.
2. Facultatif : clique sur son titre, par exemple **Tenue 1**, et saisis un nom comme `Pyjamas`. Un nom compte au plus 60 caractères.
3. Facultatif : saisis une **Description** d'une ligne, par exemple `white terry bathrobe`, de 120 caractères au plus. Elle apparaît sous le menu de l'élément dans **Réglages du chat › Garde-robe**, et Character Tracker la lit pour choisir l'élément. Le récit la voit dans le court rappel `<current_wardrobe>` tant que l'élément est porté, ou quand un tag mot-clé le fait apparaître (voir **Tags mots-clés** ci-dessous).
4. Décris son apparence dans l'onglet **Prose**, ou écris quelques mots et laisse la baguette terminer (voir **Terminer un élément avec la baguette** ci-dessous). Tu peux passer de **Tenue** à **Transformation** à tout moment ; le **?** à côté de l'interrupteur explique les deux.
5. Facultatif : ouvre **Tags d'image** et ajoute des tags et des **Tags négatifs** pour les prompts d'image, comme dans Apparence.
6. Facultatif : choisis un dossier de sprites sous **Sprites**, par exemple un dossier `Pyjamas`. Le menu liste les dossiers d'expressions et de sprites en pied ; un dossier de visages et un dossier de sprites en pied du même nom forment un seul choix, et un dossier qui ne contient qu'un seul type l'indique, par exemple `Beach (full-body only)`. Crée les dossiers dans l'onglet **Images**, sous **Sprites**.
7. Facultatif : ouvre **Images** et clique sur **Ajouter une image** pour ajouter jusqu'à quatre images de cette apparence, chacune avec une légende, ou sur **Générer avec l'IA** pour en dessiner une (voir **Générer une image d'un élément** ci-dessous).
8. Facultatif : sous **Tags**, saisis des étiquettes comme `date, sportswear` et appuie sur Enter ou clique sur **Ajouter**. La liste sous le champ propose des tags des autres éléments de la fiche. Clique sur un tag pour en faire un **mot-clé** : il s'illumine et affiche une clé. Voir **Tags mots-clés** ci-dessous.
9. Facultatif, pour les tenues seulement : clique sur l'étoile à côté du bouton de suppression pour en faire la **tenue par défaut** de la fiche. Une seule tenue peut l'être ; ajouter l'étoile à une autre déplace ce choix.
10. Clique sur **Enregistrer**.

Pour copier une garde-robe vers une autre fiche, ouvre le menu **⋯** à côté du titre **Garde-robe**. **Exporter en JSON** enregistre les tenues et transformations de cette fiche dans un fichier JSON (**Exporter le JSON avec N images** y ajoute aussi leurs images). **Importer un fichier JSON…** lit un fichier de garde-robe Marinara ou Slurp, et **Coller du JSON…** utilise le JSON que tu colles. Dans les deux cas, une liste s'ouvre directement dans la section Garde-robe pour te laisser choisir les éléments à ajouter. Clique ensuite sur **Enregistrer**.

**Terminer un élément avec la baguette** : la baguette à la fin de la ligne **Prose** et **Tags d'image** d'un élément ouvert réécrit cet élément ; elle n'en crée jamais de nouveau. Crée un élément, esquisse quelques détails, comme le nom `outfit a for beach` et une ligne de prose, puis clique sur la baguette. Dans **Prose**, elle écrit le nom, la **Description** et la prose à partir du contenu actuel de l'élément, avec la **Description** et l'**Apparence** de la fiche comme référence. Une tenue ne reçoit que ce qui est porté et transporté ; une transformation reçoit toute l'apparence modifiée. Un nom qui semble déjà définitif, comme `Beach bikini set`, est conservé ; un nom provisoire est remplacé. Dans **Tags d'image**, elle écrit les tags de l'élément : des tags de vêtements pour une tenue, puisque ceux de la fiche couvrent déjà le corps, et toute l'apparence pour une transformation, dont les tags remplacent ceux de la fiche. Les tags déjà présents que le texte de l'élément n'explique pas, comme un déclencheur LoRA, restent en premier, et les **Tags négatifs** ne changent pas. Elle utilise la même connexion que la baguette de la fiche (voir [Écrire un champ de fiche avec la baguette](#write-a-card-field-with-the-wand)) et ne change que ton brouillon non enregistré. Si tu modifies ces champs pendant qu'elle travaille, ou changes de fiche, le résultat tardif n'écrase pas ton travail.

**Générer une image d'un élément** : dans les **Images** d'un élément, clique sur **Générer avec l'IA**. Le générateur d'avatar s'ouvre, avec un cadrage de la tête aux pieds pour montrer toute la tenue. Son prompt est rempli comme l'enverrait un chat qui ne porte que cet élément : l'**Apparence** suivie de la tenue, ou seulement la transformation, sous forme de tags d'image quand la fiche en utilise, avec leurs tags négatifs. L'avatar de la fiche est proposé comme référence de ressemblance. Clique sur **Ajouter aux images** pour ajouter le résultat aux images de l'élément, où tu peux lui donner une légende ou cocher **Avatar quand cet élément est porté**.

**La tenue par défaut** est celle que le personnage porte dans un chat où aucune tenue n'a été choisie, par exemple ses vêtements habituels. Elle fonctionne comme une tenue choisie : l'IA la lit après Apparence, et ses tags d'image, son dossier de sprites et ses images de référence s'appliquent. Elle reste toutefois discrète : une tenue choisie est aussi rappelée à l'IA après l'historique du chat pour que le narrateur ne l'oublie pas, mais pas la tenue par défaut, afin que le récit puisse changer librement les vêtements. Choisir une autre tenue dans un chat la remplace ; choisir à nouveau **Par défaut (nom)** la rétablit. **Aucune** retire complètement la tenue, y compris celle par défaut : le chat lit alors l'Apparence de la fiche telle qu'elle est écrite. Une transformation portée qui contient de la prose retire aussi la tenue par défaut, puisqu'elle apporte sa propre apparence, avec ou sans vêtements. Le menu liste aussi la tenue par défaut sous son propre nom : la choisir à cet endroit la fait porter comme une tenue à part entière, rappel compris, et elle reste portée sous n'importe quelle transformation.

Les **tags mots-clés** font apparaître les tenues et transformations que le personnage possède sans les porter, quand le récit s'y prête. Quand l'un des deux derniers messages mentionne un mot-clé (comme mot entier, sans distinction de casse), la note `<current_wardrobe>` liste cet élément avec sa description, par exemple `Saved outfits Miyu owns that fit the scene, to use only if the story calls for a change` ou `Forms Miyu can take that fit the scene, to use only if the story calls for one`. Elle liste au plus trois éléments par personnage à chaque tour ; si davantage correspondent, par exemple plusieurs tenues `casual`, ils apparaissent à tour de rôle. Les éléments déjà portés ne sont jamais listés, et les tags eux-mêmes ne sont jamais transmis à l'IA.

Pour choisir ce qu'un personnage porte dans un chat, ouvre **Réglages du chat** et déplie **Garde-robe**. Chaque personnage et le persona qui possèdent des éléments de garde-robe ont un menu **Tenue**, ainsi qu'un menu **Forme** si leur fiche contient une transformation. Choisis **Aucune** pour retirer la tenue, ou **Original** pour annuler la transformation. Si la fiche a une tenue par défaut, le menu propose aussi **Par défaut (nom)**, que le chat utilise jusqu'à ce que tu choisisses autre chose, et liste cette même tenue par son nom comme un choix à part entière. Tant qu'une transformation avec de la prose est choisie, le menu commence plutôt sur **Aucune**, puisque la transformation retire la tenue par défaut discrète. Chaque menu efface uniquement son propre choix : la fiche retrouve donc son état d'origine une fois les deux choix effacés. Le choix est enregistré dans le chat, pas dans la fiche, et s'applique dès la prochaine réponse.

Character Tracker peut changer la tenue et la forme à ta place. Active **Changer les tenues et les formes selon l'histoire** dans ses réglages **Garde-robe**. Quand une réponse fait changer de vêtements ou se transformer un personnage, le tracker choisit la tenue ou la forme correspondante dans sa garde-robe, et une courte note t'indique ce qui a changé. Il peut aussi retirer une tenue si aucun élément ne décrit les vêtements portés (un peignoir après une douche) : le personnage porte alors ce que le tracker écrit dans son champ **Tenue**, sans y ajouter la tenue par défaut. Nommer la tenue par défaut la remet discrètement, ou la remet comme tenue choisie par-dessus une transformation avec de la prose. Mettre fin à une transformation rétablit la forme d'origine. Le tracker ne change jamais le persona : pour cela, active le même réglage dans **Persona Stats**, qui change alors la tenue et la forme du persona de la même façon. Un persona qui est aussi l'un des personnages du chat reste géré par Character Tracker. Un nom qui ne correspond à aucun élément laisse le choix intact. Verrouille le champ **Tenue** d'un personnage dans le tracker pour conserver sa tenue, ou son champ **Apparence** pour conserver sa forme. Le narrateur voit la nouvelle tenue dès la prochaine réponse. Un swipe ou une réponse régénérée n'annule pas le changement ; choisis à nouveau la tenue dans **Garde-robe** pour la rétablir.

Comment les prompts d'image l'utilisent :

- Si la fiche utilise **Tags d'image**, les tags cochés d'une tenue sont ajoutés après eux. Sans tags cochés, sa prose est ajoutée à la place. Ses **Tags négatifs** s'ajoutent à ceux de la fiche.
- Les tags cochés et les tags négatifs d'une transformation remplacent ceux de la fiche. Sans eux, les prompts d'image utilisent la prose de la transformation, jamais les tags de la fiche. Une transformation sans prose ni tags cochés conserve les tags de la fiche.
- Ce que la scène décrit, y compris la ligne de tenue de Character Tracker, reste prioritaire sur la garde-robe.

Comment les sprites l'utilisent : dès qu'un chat porte un élément avec un dossier de sprites, il affiche les sprites de ce dossier et du dossier de l'autre type (expressions ou sprites en pied) du même nom. **Expression Engine** y choisit aussi ses sprites. Pour une tenue, une expression absente du dossier vient de tes sprites non classés, ou à défaut d'un autre dossier. Une transformation n'affiche que les sprites de son propre dossier ; les autres ne servent que si ce dossier n'a aucun visage ou aucun sprite en pied. Si une transformation et une tenue sont portées ensemble, le dossier de la transformation est prioritaire. Un dossier supprimé compte comme absent. Un avatar 2D créé à partir de sprites suit le même dossier, et une configuration PNGTuber enregistrée affiche la version de chaque visage présente dans ce dossier s'il y en a une.

Comment le narrateur l'utilise : dans un chat où un élément est porté, le prompt se termine par une courte note `<current_wardrobe>` après l'historique du chat. Elle résume chaque transformation et tenue portée en une ligne, avec sa description ou à défaut le début de sa prose (par exemple `Raven has taken the "Possessed" form: white hair, red glowing eyes, horns, dark aura.`), pour les personnages et le persona, et précise qu'une forme change l'apparence du personnage et qu'une tenue remplace les vêtements de cette apparence. L'apparence complète reste dans Apparence. Les éléments mentionnés grâce aux **tags mots-clés** suivent. Les chats où rien n'est porté et où aucun mot-clé ne correspond ne reçoivent pas cette note. Pour placer la note ailleurs en Roleplay, ajoute un marqueur **Garde-robe actuelle** à ton [preset](../prompts/presets.md) et fais-le glisser à l'endroit voulu ; masque le marqueur pour exclure la note.

Tant qu'un élément n'est pas porté, son dossier reste exclu des choix simples d'Expression Engine : un simple `neutral` affiche ton `neutral` non classé, pas le `neutral_white` de la tenue. Le moteur voit toujours ces sprites et peut en choisir un par son nom complet, et une expression qui n'existe que dans ce dossier reste utilisée. Les dossiers qu'aucun élément ne lie fonctionnent comme avant. Dans **Images › Sprites**, un dossier lié affiche un badge comme **Tenue · White Raven** ; clique dessus pour ouvrir l'élément dans la Garde-robe. Dans l'élément, **Afficher White Raven dans Sprites**, sous le sélecteur de dossier, ouvre le dossier.

Comment les images de référence l'utilisent : avec **Envoyer l'avatar en référence** activé, Illustrator, les selfies et les clips (sauf un clip qui part de l'avatar) envoient les images de référence d'une tenue portée après l'avatar ou la fiche de personnage, et la première image de référence d'une transformation portée à leur place. Une image dont l'option **Référence pour la génération d'images** est désactivée n'est jamais envoyée (voir ci-dessous). Pour Illustrator, elles suivent **Envoyer les images de référence à**, pour que son rédacteur de prompts puisse aussi les voir (voir [Illustrator](../media/illustrator-agent.md)) ; les selfies les envoient toujours au modèle d'image, comme l'avatar. L'image propre à chaque personnage passe en premier ; les images de tenue occupent les places restantes. Un service d'image qui part de sa première référence, comme Stability AI, ne reçoit que la première image de référence d'une transformation. Un clip dont la première image est l'avatar n'envoie aucune image de garde-robe : il part de l'avatar, ou d'un sprite s'il n'y a pas d'avatar. Régénérer une image renvoie les mêmes images, dans la mesure où la connexion utilisée les accepte : une connexion qui part de sa première référence ne reçoit que les images de transformation. Les fiches exportées contiennent les images. Sur NovelAI V5, coche **Uniquement la tenue** sous une image de tenue si quelqu'un d'autre porte les vêtements : NovelAI reprend alors les vêtements, pas le visage de cette personne (voir [Fournisseurs d'images](../media/image-providers.md)).

**Une image comme avatar** : ouvre les **Images** d'une tenue ou d'une transformation. Tu peux aussi cliquer sur l'image ronde sur la ligne de l'élément pour les ouvrir. Sous une image, coche **Avatar quand cet élément est porté**. Pour la cadrer comme un avatar, clique sur **Ajuster le recadrage**. Dans un chat où l'élément est porté, cette image remplace l'avatar du personnage ou du persona. Elle apparaît à côté des messages (même les anciens), dans l'en-tête du chat et dans les portraits du tracker. La fiche conserve son propre avatar : la bibliothèque affiche l'avatar habituel et chaque autre chat suit ses propres choix de garde-robe. Une transformation portée est prioritaire. Elle affiche sa propre image cochée, ou l'avatar habituel si elle n'en a pas, même si la tenue portée dessous en a une. Certains éléments restent prioritaires : les sprites d'expression, là où ils remplacent les avatars (**Avatars d'expression**, **Utiliser les sprites d'expression pour les portraits des trackers**), ainsi qu'un portrait de scène défini dans le tracker. La liste des chats et les notifications gardent l'avatar habituel.

**Avatar ou référence, pour chaque image** : chaque image a aussi l'option **Référence pour la génération d'images**, activée par défaut. Décoche-la pour une image qui doit seulement servir d'avatar : elle ne sera alors jamais envoyée pour la génération d'images. Les deux options sont indépendantes : un portrait simple peut donc servir d'avatar et une fiche de personnage avec plusieurs vues, de référence. Pour une transformation, sa première image marquée comme référence est celle qui remplace l'avatar ou la fiche de personnage dans la génération d'images.

Comment les tags sont utilisés : ils servent d'étiquettes pour toi et pour les agents (ils ne changent pas l'ordre), et ne sont jamais envoyés à l'IA ni aux prompts d'image. Un élément replié affiche ses tags sous son nom. Un élément accepte jusqu'à 20 tags de 40 caractères au plus ; un tag qui ne diffère d'un tag existant que par la casse est ignoré. Les packages d'agents peuvent lister les éléments avec leurs tags et en choisir un par tag, par exemple une tenue marquée `date`, et peuvent modifier les tags d'un élément sans toucher au reste de la fiche. **Professor Mari** peut aussi les lire et les écrire.

Les presets peuvent placer la tenue seule avec `{{outfit}}` et `{{personaOutfit}}`. Ces macros sont vides quand rien n'est porté. Apparence inclut déjà la tenue : la plupart des presets n'ont donc besoin d'aucune des deux.

Pour supprimer un élément, clique sur son bouton corbeille, confirme avec **Supprimer**, puis clique sur **Enregistrer**. Les chats qui l'avaient choisi cessent de le porter ; leur autre choix reste en place.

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

Pendant un chat Roleplay, un agent facultatif peut suggérer de petites modifications des champs de la fiche d'après la scène. La fenêtre **Review Character Card Updates** (relire les mises à jour de la fiche) s'ouvre pour que tu décides de ce que tu gardes. Pour chaque modification proposée :

- **Approuver** l'applique et ajoute une entrée dans l'historique des versions. Le numéro de version reste tel quel.
- **Regenerate** demande à l'agent un nouvel essai.
- **Reject** (rejeter) l'écarte.

Si le texte a changé depuis la proposition, l'application te prévient avant de te laisser forcer la modification. Pour activer ou désactiver ces agents, voir [Agents : des aides IA pour tes chats](../agents/agents-overview.md).

## Si ça n'a pas marché

- **La baguette ne fait rien ou échoue.** Vérifie que tu as une connexion texte fonctionnelle. Ton brouillon n'est jamais écrasé en cas d'échec.
- **Pas de bouton d'avatar IA.** Ajoute d'abord une connexion de génération d'images.
- **Impossible de supprimer Professor Mari.** C'est un personnage intégré : Marinara la réinitialise à chaque démarrage. Voir [Professor Mari, ton assistante intégrée](../home/professor-mari.md).

## Guides associés

- [Personas](personas.md)
- [Importer et exporter des fiches de personnage](import-export.md)
- [Organiser ta bibliothèque de personnages](library-organization.md)
