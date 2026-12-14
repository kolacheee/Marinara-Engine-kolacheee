# Game Mode : premiers pas

Game Mode transforme Marinara Engine en jeu de rôle solo, mené par un Game Master piloté par l'IA. Ce guide t'aide à lancer une partie, à jouer le premier tour et à trouver les contrôles.

Game Mode est l'un des trois modes de chat (Conversation, Roleplay et Game Mode). Le Game Master (GM), ou maître du jeu, est l'IA qui narre le monde, joue tous les personnages que tu croises et décide de la suite, comme le Dungeon Master d'un jeu de rôle sur table. Marinara suit la carte, ton équipe, les personnages non-joueurs (PNJ), les objets, les quêtes, l'heure dans le monde et la météo. Tu peux découper une longue partie en plusieurs **sessions**, comme les soirées de jeu d'une même campagne.

Rien ne t'oblige à utiliser toutes les mécaniques. Tu peux laisser de côté le combat et les dés, et jouer pour l'histoire.

## Avant de commencer

Il te faut une seule chose : une connexion d'IA pour le Game Master. Si tu n'en as pas encore ajoutée, va voir [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md).

Tout le reste est optionnel et désactivé par défaut. Tu peux l'ajouter plus tard :

- **Les images.** L'agent **Illustrator** dessine les portraits des PNJ, les arrière-plans des lieux et les images de scène. Télécharge-le depuis **Library → Agents** (Bibliothèque → Agents). Il lui faut une connexion de génération d'images. Sans lui, tu gardes l'histoire, le suivi de l'état et le combat, mais les zones visuelles restent vides.
- **Les effets de scène avec Sidecar.** Sidecar, le modèle intégré, tourne sur l'ordinateur où Marinara fonctionne pour choisir les arrière-plans et la musique, sans frais. Il devient la **Connexion des effets de scène** par défaut une fois que tu l'as téléchargé. D'ici là, le choix par défaut est **Ignorer – utiliser les balises intégrées du GM**. Voir [Configuration de Sidecar](../connections/local-model.md).
- **Les storyboards.** Télécharge l'agent Storyboard, puis active-le pour la partie. Voir [Guide de l'agent Storyboard](storyboard.md).
- **La vidéo.** Une connexion de génération de vidéos n'est nécessaire que pour les vidéos de scène ou les storyboards animés.
- **La musique.** L'agent **Music DJ** joue de la musique depuis Spotify ou un dossier de musique local.

## Lancer une partie

1. Clique sur **Game** dans l'écran d'accueil. Ou ouvre tes chats (**Bibliothèque** en haut à droite, puis **Chats** en haut de la barre latérale), choisis l'onglet **Game** et clique sur **Nouveau**. La page **Nouvelle partie** s'ouvre dans son propre onglet. Voir [Gérer la liste des chats](../chats/managing-chats.md).
2. Sous **Qui joue**, choisis les **Membres de l'équipe**, vérifie **Ton persona** (le dernier persona utilisé est sélectionné au départ, comme dans un nouveau chat Conversation ou Roleplay) et saisis **Tes objectifs**.
3. Vérifie le **Modèle**, le modèle qui fait tourner le Game Master, à la fin de la même section. Choisis une connexion que tu as déjà ajoutée. Si la liste est vide, ajoutes-en une d'abord. Pour la génération du monde, prends un modèle payant performant (voir [Choisir un modèle](#choosing-a-model)).
4. Tout le reste se trouve sous **Plus d'options** et possède une valeur par défaut : tu peux donc le laisser tel quel. Clique sur le titre en haut pour nommer ton aventure.
5. Clique sur **Démarrer** en bas (**Créer le monde** dans la disposition classique). Le bouton affiche **Génération du monde…** pendant que Marinara construit ton monde. C'est une seule grosse requête à ton modèle : attends qu'elle se termine.
6. Quand le monde est prêt, la partie démarre toute seule avec le modèle choisi : la vue d'ensemble du monde s'affiche au fil de l'écriture pendant que le GM rédige le premier message. Clique sur **Continuer** pour jouer.

Une partie dont le monde est prêt mais qui n'a pas encore démarré (par exemple après un rechargement, ou si elle a été configurée sur un autre appareil) affiche plutôt **Start Game** (démarrer la partie). Clique dessus pour démarrer. Elle ne demande le **Modèle du GM** que si elle n'a pas encore de modèle. Si les widgets HUD personnalisés sont activés (c'est le cas par défaut), un bouton **Review Starting Widgets** (vérifier les widgets de départ) se trouve sous **Start Game**. Tu peux l'ignorer, ou t'en servir pour modifier d'abord les widgets de départ. Voir [Game Mode : les widgets HUD](hud-widgets.md).

Si tu fermes la page avant de cliquer sur **Démarrer**, la partie reste dans tes chats sous **Configuration inachevée**. Ouvre-la pour terminer la configuration.

> **Astuce :** si tu débutes en Game Mode, laisse **GM** sur **GM autonome**. Marinara te construit un narrateur sarcastique.

Si ça n'a pas marché, voir [La génération du monde échoue avec une erreur JSON ou 422](#world-generation-fails-with-a-json-or-422-error).

### La page de configuration

La page commence par une courte section, **Qui joue**. Tout le reste est replié sous **Plus d'options** sur la même page. Plus d'options s'ouvre automatiquement lorsqu'un de ses champs doit être corrigé avant de commencer.

| Section | Ce que tu définis |
| --- | --- |
| **Qui joue** | Les **Membres de l'équipe**, **Ton persona** (le personnage que tu incarnes), **Tes objectifs** pour l'aventure et le **Modèle** qui fait tourner le Game Master. L'arbre MRPG de départ de chaque membre vient de la section **Game Mode** de sa fiche (voir [Choisir les arbres d'un personnage](mrpg-classes.md#choose-a-characters-trees)). |
| **Plus d'options : Jeu** | Une **Connexion des effets de scène** facultative, les **Paramètres personnalisés** et le **Game Mode** (**Roman visuel** uniquement pour l'instant, affiché comme un simple texte plutôt qu'un choix). **Expériences** permet de jouer avec une expérience téléchargée. |
| **Plus d'options : Monde** | **Genre**, **Cadre**, **Ton**, **Difficulté**, **Combat** (**Turn-Based** ou **Tactique**), les options des boss et des compagnons, **Classification du contenu**, **Style de l'histoire**, **Violence**, **Limites de contenu** et **Langue**. Chaque nouvelle partie utilise les classes **MRPG** (Marinara RPG) (voir [Classes MRPG](mrpg-classes.md)). Quand un ensemble de règles est installé, un choix **Règles** apparaît (voir [Choisir les règles](#choose-rules)). |
| **Plus d'options : GM** | **GM** (**GM autonome** ou une fiche de personnage), **Message d'introduction du GM** (voir [Le message d'introduction du GM](#the-gm-intro-message)) et **Préférences** facultatives. |
| **Plus d'options : le reste** | Les **Lorebooks** qui font foi pour le GM (un lorebook est un recueil de faits sur ton univers, voir [Lorebooks](../lorebooks/overview.md)). **Fonctionnalités** : **Événements de réflexes**, **Activer les agents** avec un encart pour chaque agent téléchargé (**Illustrator**, **Music DJ**, **Lorebook Keeper**), **Audio du jeu**, **Widgets HUD personnalisés**, **Commencer en sourdine** et **Ajuster les Game Assets pour ce jeu**. **Instructions du GM** : **Présentation de Game** et **Prompt du GM**. |

Si aucun agent n'est téléchargé, **Fonctionnalités** affiche **Aucun agent téléchargé pour l'instant.** à la place de **Activer les agents**, avec un bouton **Parcourir les agents** qui ouvre la page **Agents**, où tu peux les télécharger.

La barre du bas fonctionne comme celle des pages de configuration de Conversation et de Roleplay :

| Bouton | Ce qu'il fait |
| --- | --- |
| **Importer une configuration** | Charge un fichier de configuration enregistré. Sur un écran étroit, seule son icône apparaît. |
| **Exporter la configuration** | Enregistre cette configuration dans un fichier. Sur un écran étroit, seule son icône apparaît. |
| **Enregistrer par défaut** | Chaque nouvelle partie dans ce navigateur démarre avec ces choix. Le nom de la partie n'est pas enregistré. Après l'enregistrement, le bouton indique **Réinitialiser les valeurs par défaut** : clique dessus pour oublier ces valeurs et recommencer cette page avec les choix intégrés. |
| **Démarrer** | Crée le monde et démarre la partie. |

Les boutons **Idées** à côté de **Cadre** et de **Tes objectifs** proposent des suggestions qui changent à chaque ouverture de la page. Dans une partie Tactical, le GM rédige une courte description de chaque combat, et Marinara construit un plateau à partir de celle-ci. Voir [Combat](combat.md#tactical-battles-and-terrain).

La section **Monde** propose aussi des options de combat pour les boss. **GM directs bosses** (le GM dirige les boss) est activé par défaut. Il laisse le GM décider des tours des boss avec ta connexion de GM, ce qui peut prendre un moment. Les ennemis ordinaires décident seuls, sauf si **GM directs bosses** est activé et que l'ensemble de règles de la partie confie l'opposition au Game Master (voir [Texte du Game Master](../extending/ruleset-sheets.md#game-master-text)). Tant que **GM directs bosses** est activé, **Game Master also plays named and brilliant opponents** (le Game Master joue aussi les adversaires nommés et brillants), activé par défaut, permet au GM de jouer aussi les personnages nommés et les ennemis très rusés. Deux autres options sont toujours affichées : **Companions fight on their own** (les compagnons combattent seuls), activé par défaut (désactive-le pour jouer toi-même toute l'équipe), et **Let cruel opponents strike the fallen** (laisser les adversaires cruels frapper ceux qui sont à terre), désactivé par défaut. Une nouvelle partie propose aussi **Permadeath** (mort permanente), désactivé par défaut : un membre de l'équipe qui tombe au combat et n'est pas sauvé avant la fin disparaît définitivement. Voir [Combat](combat.md).

Avec l'agent **Hierarchical Maps** téléchargé (désormais appelé World Maps, voir [World Maps](../agents/hierarchical-maps.md)) et **Activer les agents** activé, **Fonctionnalités** peut aussi esquisser une **Hierarchical world map** (carte hiérarchique du monde), utiliser un modèle de carte enregistré ou lier un monde partagé.

### Valeurs par défaut à connaître

| Réglage | Par défaut | Notes |
| --- | --- | --- |
| Genre | Fantasy | Choix multiple, avec tes propres entrées. |
| Tone | Heroic | Choix multiple. |
| Difficulty | Normal | **Casual**, **Normal**, **Hard** ou **Brutal**. Plus le niveau est élevé, plus les combats sont difficiles : des ennemis plus nombreux et plus puissants dans une partie MRPG (voir [Batailles dans une partie MRPG](combat.md#battles-in-an-mrpg-game)), et des ennemis qui frappent plus fort dans une partie Legacy (voir [L'ajustement selon la difficulté](combat.md#difficulty-scaling)). |
| Classification du contenu (contenu sexuel uniquement) | SFW | **SFW** ou **NSFW**. Cela détermine uniquement le contenu sexuel. NSFW autorise les scènes explicites, il ne les impose pas. |
| Style de l'histoire | Standard | **Doux** propose un GM moins stressant. Voir [Style de l'histoire, violence et limites de contenu](#story-style-violence-and-content-boundaries). |
| Violence | Grave (SFW) ou Explicite (NSFW) | **Légère**, **Grave** ou **Explicite**. Réglée indépendamment de la classification du contenu. |
| Limites de contenu | Aucune | Les sujets que le GM exclut de l'histoire. |
| Language | English | Tout le texte en jeu est écrit dans cette langue. |
| GM | Standalone GM | **Character GM** prend une de tes fiches de personnage comme GM. |
| Scene effects model | Built-in model | Seulement une fois que tu l'as téléchargé. D'ici là, le choix par défaut est **Skip - use inline tags from GM**. |
| Activer les agents | Off | Apparaît une fois qu'un agent est téléchargé. À activer pour voir les encarts des agents. |
| Illustrator | Off | Nécessite l'agent Illustrator et une connexion de génération d'images. |
| Music DJ | Off | Nécessite Spotify ou un dossier de musique local. |
| Custom HUD Widgets | On | Le modèle conçoit des widgets d'état pour le nouveau monde. |
| Quick Time Events | On | À désactiver pour jouer avec un lecteur d'écran ou sans limite de temps. |
| Start Muted | Off | Démarre la partie avec tout le son coupé. |
| Présentation de Game | Standard | Voir plus bas. |

### Style de l'histoire, violence et limites de contenu

La section **Monde** propose quatre réglages qui décident de ce que l'histoire peut contenir et de son intensité. Ils sont regroupés sous **Classification du contenu**. Tu peux tous les modifier après le début de la partie, sauf la classification du contenu. Voir [Les modifier en cours de partie](#change-them-during-a-game).

| Réglage | Ce qu'il détermine |
| --- | --- |
| **Classification du contenu** | **SFW** : une histoire pour tous les publics. La romance et l'affection se limitent à se tenir la main, aux câlins et aux baisers, et les scènes de sexe sont éludées. **NSFW** : les scènes de sexe peuvent être décrites explicitement. Cela ne détermine rien d'autre. |
| **Style de l'histoire** | **Standard** : les erreurs et la malchance ont de vraies conséquences. **Doux** : de vrais défis, mais les revers ne dégénèrent pas en punition ou en traumatisme. |
| **Violence** | **Légère**, **Grave** ou **Explicite** : la façon dont la violence est montrée. Elle commence à **Grave** pour SFW et **Explicite** pour NSFW, ce que chaque classification a toujours signifié. |
| **Limites de contenu** | Les sujets que tu ne veux jamais dans l'histoire, un par ligne, comme `harm to animals`. |

#### Le style d'histoire Doux

Choisis **Doux** si tu veux profiter de l'histoire et de ses personnages sans que le GM punisse chaque faux pas. Avec **Doux** :

- Les revers coûtent du temps, de la face, des ressources ou un détour. Le GM n'y répond pas par une blessure, une humiliation, la perte d'un être cher ou un traumatisme vers lequel tu n'as pas orienté l'histoire.
- Le GM ne demande un test de compétence que si la compétence ou le choix de ton personnage compte. Il ne lance jamais de dés contre ce que ton personnage ne contrôle pas, comme un handicap, un trouble, son corps ou ses origines. Voir [Tests de compétence dans une partie Doux](dice-and-skill-checks.md#skill-checks-in-a-gentle-game).
- Le monde est conçu avec chaleur : les arcs naissent autant des espoirs et des relations que des blessures, et les rebondissements te surprennent au lieu de te trahir.

**Doux** remplace seulement les instructions intégrées du GM. Si tu as écrit ton propre **Prompt du GM**, le GM garde ton texte. Le combat, les dégâts et le réglage de difficulté fonctionnent de la même façon dans les deux styles.

#### Limites de contenu

Écris un sujet par ligne, jusqu'à 40 sujets et 2 000 caractères au total. Tout ce qui dépasse l'une ou l'autre limite est ignoré. Le GM traite chaque sujet comme une limite absolue, au-dessus de la classification, du ton, de la personnalité des personnages et de l'intrigue. Il ne les évoque pas, ne les utilise pas comme menace, rebondissement ou passé, et n'y fait pas allusion. Si tu en évoques un toi-même, le GM reste bref et passe à autre chose. Les limites fonctionnent dans les deux styles d'histoire et les deux classifications, et tes propres consignes de classification ne peuvent pas les supprimer.

> **Note :** L'histoire est écrite par un modèle d'IA : Marinara ne peut donc pas garantir qu'un sujet indiqué n'apparaîtra jamais. Si l'un d'eux se glisse dans la réponse, génère un swipe ou modifie-la.

#### Modifier les consignes de classification

Sous les boutons de classification, déplie **Modifier les consignes de classification** pour voir le texte que reçoit le GM pour la classification, la violence et le style d'histoire choisis. Modifie-le pour définir tes propres règles de contenu pour cette partie, ou clique sur **Rétablir les valeurs par défaut** pour revenir au texte intégré. Tant que tu le laisses inchangé, il suit la classification, la violence et le style que tu choisis.

#### Les modifier en cours de partie

Ouvre **Réglages du chat → Preset de prompt**. Pour une partie, cette section contient aussi **Style de l'histoire**, **Violence**, **Limites de contenu** et **Consignes de classification**. Les changements s'appliquent dès le prochain tour. La classification du contenu elle-même est fixée à la création de la partie.

Un preset de prompt peut aussi contenir un style d'histoire, un niveau de violence et des limites, pour les réutiliser dans chaque partie. Voir [Réglages de l'histoire du jeu](../prompts/presets.md#game-story-settings).

### Choisir les règles

**Rules** n'apparaît que pour une nouvelle partie, et seulement si au moins un ensemble de règles est installé. **Marinara's own rules** (règles propres à Marinara) est le choix par défaut : les tests intégrés au d20 et la fiche à six attributs. Un ensemble de règles comme **5e (SRD 5.1)** les remplace par les tests et la fiche de personnage propres à un système de jeu de rôle sur table, et peut aussi résoudre les combats selon ses propres règles. La page de configuration montre ce que couvre chaque ensemble de règles. Le choix est fixé une fois la partie créée. Voir [Jouer avec un ensemble de règles](rulesets.md).

### Le message d'introduction du GM

**GM intro message** (sous **Équipe**) décide de la façon dont la partie s'ouvre :

- **None** (aucun), le choix par défaut : le GM ouvre la partie comme il l'entend.
- **Defined** (défini) : saisis le premier message exactement tel qu'il doit se lire. La partie s'ouvre avec ce texte, et le régénérer donne le même texte.
- **Guided** (guidé) : décris comment l'ouverture doit se passer, par exemple où elle commence et qui est là. Le GM écrit l'ouverture à partir de là.

Le texte peut compter jusqu'à 8 000 caractères. Il ne peut pas contenir de doubles accolades, et le texte **Guided** ne peut pas non plus contenir de crochets. Le champ t'indique quand le texte ne peut pas être utilisé. L'histoire d'un monde peut définir sa propre introduction. Le champ l'affiche alors comme verrouillée, et tu ne peux pas la changer.

### Storyboard Optimized

Sous **Plus d'options → Instructions du GM**, **Présentation de Game** peut valoir **Standard** ou **Storyboard Optimized**. **Storyboard Optimized** utilise le Storyboard Game Prompt, qui façonne les tours du GM en séquences visuelles filmables. Il ne télécharge pas l'agent Storyboard et ne l'active pas, il n'active pas la génération d'images ou de vidéos et il ne change pas tes comptes. Une fois la partie créée, configure tout cela dans **Réglages du chat → Agents → Storyboards**.

L'éditeur **GM Prompt** affiche un aperçu du prompt de la présentation choisie. Si tu laisses le texte tel quel, le preset intégré reste sélectionné. Si tu le modifies, ton texte prend le pas sur le preset.

Une autre combinaison, celle du plan unique façon anime, reste disponible après la configuration : choisis **Anime Episode Director** pour l'Animation Planner et **Anime Game Video** pour le Prompt vidéo du storyboard.

## Jouer ton premier tour

Tape ce que ton personnage fait ou dit, puis envoie-le. Le GM répond, met à jour le monde et peut demander un jet de dés ou lancer un combat.

Le bouton en forme de bulle, à côté du bouton de pièces jointes (infobulle **Choose who to address**, choisir à qui s'adresser), définit qui reçoit ton message :

| Mode | Ce qu'il fait |
| --- | --- |
| Par défaut | Ton message part dans la scène, comme une action ou une réplique. Le GM et ton équipe répondent dans l'histoire. |
| **Talk to Party** (parler à l'équipe) | Ajoute un marqueur `[To the party]` et s'adresse à tes compagnons. N'apparaît que si ton équipe n'est pas vide. |
| **Talk to GM** (parler au GM) | Ajoute un marqueur `[To the GM]` et interroge le GM hors personnage, par exemple "Est-ce que mon personnage connaît le temple ?". |

Le mode actif affiche **On** dans le menu. Clique de nouveau sur la même entrée pour le désactiver.

## Les outils sous la narration

Sous la boîte de narration se trouvent **Journaux** (tout ce que le GM a raconté), **Inventaire** (avec le nombre d'objets que tu portes), **Combat** (pour lancer un combat contre les personnages présents) et un bouton qui replie la boîte de narration pour laisser voir la scène. Sur ordinateur, ou sur une tablette tenue à l'horizontale, ils forment une rangée de boutons avec des libellés.

Sur téléphone, ou sur une tablette tenue à la verticale, ils sont regroupés dans un bouton **Actions**. Il ouvre un panneau depuis le bas de l'écran qui liste **Journaux**, **Inventaire**, **Combat**, **Carte**, **Équipe**, **Journal**, **Lancer les dés** et **Replier la narration**, chacun avec une ligne d'explication. **Carte**, **Équipe** et **Journal** ouvrent le panneau de jeu sur l'onglet correspondant, et **Lancer les dés** ouvre le même sélecteur de dés que le bouton de dés de la zone de message (il est disponible quand c'est à toi d'écrire). Sur une note ou un livre que le GM te montre, **Inventaire** et **Combat** ne sont pas proposés. Touche l'extérieur du panneau, touche **Fermer** ou fais le geste de retour pour le fermer.

Les boutons qui corrigent une ligne (**Modifier**, **Copier**, **Traduire** et **Créer une branche avant cette décision**) se trouvent dans le coin de la boîte de narration sur ordinateur. Sur téléphone, appuie plutôt longuement sur la boîte de narration : un panneau s'ouvre avec **Modifier**, **Copier**, **Branche** et **Traduire**, comme quand tu appuies longuement sur un message de chat.

## Les contrôles du jeu

Les commandes d'une partie sont réparties à deux endroits.

**Le panneau de jeu** se trouve à droite du jeu. Ses onglets sont **Équipe**, **Inventaire**, **Journal**, **Carte** et **Sessions**. Le bouton de manette de la barre supérieure l'affiche ou le masque (**Afficher le volet de jeu**, **Masquer le volet de jeu**). Quand la fenêtre est trop étroite pour placer le panneau à côté de la scène, il s'ouvre par-dessus. **Équipe** affiche la fiche de chaque membre, avec **Ouvrir la fiche ›** pour sa fiche complète. **Sessions** contient l'historique des sessions et les boutons de la session en cours (voir [Game Mode : sessions et sauvegardes](sessions-and-saves.md)).

**Réglages du chat** contient les outils dont tu as moins souvent besoin, dans trois sections en haut. Sur téléphone, ou sur une tablette tenue à la verticale, ouvre Réglages du chat, puis **Tous les réglages**.

| Section | Ce qu'elle contient |
| --- | --- |
| **Session** | Le numéro et le statut de la session. **Points de contrôle** revient à un moment antérieur (voir [Comment ta partie s'enregistre](sessions-and-saves.md#how-your-game-saves)). **Terminer la session**, ou **Nouvelle session** une fois la session terminée. Pour un arrière-plan de storyboard, aussi relecture, lecture/pause et coupure du son. Avec une carte ouverte, **Afficher la carte** ou **Afficher la carte du monde** change la vue. |
| **Volume** | Le volume **Général**, de la **Musique**, des **Effets sonores**, de la **Synthèse vocale** et de l'**Ambiance**. |
| **Outils de jeu** | **Ressources du jeu** (médias de scène et Asset Browser, voir [Ressources de jeu](game-assets.md)), **Modifier les données de jeu** (voir [Modifier les données de la partie à la main](sessions-and-saves.md#editing-game-data-by-hand)) et **Réglages de narration et de lecture**, qui ouvre **Paramètres → Game Mode**. Puis **Relancer le tour**, **Relancer l'analyse de scène**, **Relancer Music DJ** (quand Music DJ joue la musique) et **Relancer les images des ressources**. |

Quand la partie est liée à une Conversation, la commande **Chat connecté** permet de passer de l'une à l'autre. Voir [Chats connectés](../chats/connected-chats.md#switching-between-connected-chats).

### Dans la disposition classique

Sur ordinateur, les contrôles s'ouvrent avec les boutons près du coin supérieur droit du chat. Sur téléphone, ils se trouvent dans le menu à trois points déplaçable **Chat tools** (outils du chat). Une tablette s'adapte à son orientation : à l'horizontale, elle utilise la disposition de l'ordinateur et ses boutons ; à la verticale, celle du téléphone et le menu **Outils du chat**.

| Contrôle | Ce qu'il contient |
| --- | --- |
| **Game controls** (contrôles du jeu, icône de manette) | **Retry turn** (relancer le tour), **Retry scene analysis** (relancer l'analyse de scène), **Retry Music DJ** (relancer Music DJ, quand Music DJ joue la musique) et **Relancer les images des ressources**. Pour un arrière-plan de storyboard, aussi relecture, lecture/pause et coupure du son. **Edit game data** (modifier les données de jeu) corrige à la main les données enregistrées (voir [Modifier les données de la partie à la main](sessions-and-saves.md#editing-game-data-by-hand)). **Checkpoints** (points de contrôle) ramène la partie à un moment antérieur (voir [Comment ta partie s'enregistre](sessions-and-saves.md#how-your-game-saves)). |
| **Session** (icône de plume) | L'historique des sessions, le journal et les contrôles de session. Voir [Game Mode : sessions et sauvegardes](sessions-and-saves.md). |
| **Volume** (icône de haut-parleur) | Le volume de **Master** (général), **Music** (musique), **Sound Effects** (effets sonores), **TTS** (synthèse vocale) et **Ambient** (ambiance). |
| **Game Assets** (ressources de jeu, icône de dossier) | Les médias de scène et l'Asset Browser. Voir [Ressources de jeu](game-assets.md). |
| **Connected chat** (chat connecté) | Affiché quand la partie est liée à un chat Conversation. Voir [Chats connectés](../chats/connected-chats.md#switching-between-connected-chats). |

Choisis un outil pour l'ouvrir dans une fenêtre déplaçable sur ordinateur, ou dans un panneau sur toute la largeur sur téléphone. Sur ordinateur, fais glisser le bouton d'un outil pour le déplacer. Sur téléphone, déplace le menu à trois points, ou déverrouille-le pour réordonner les outils qu'il contient. Voir [Fenêtres de contrôles et leurs boutons](../chats/chat-settings.md#control-windows-and-their-buttons).

Tu peux aussi garder un contrôle dans **Réglages du chat**. Ouvre la fenêtre du contrôle et choisis **Remettre dans les réglages du chat** (remettre dans Réglages du chat). Il y apparaît alors comme une section repliable, et son bouton de détachement en refait une fenêtre. Chaque partie enregistre ton choix. **Réinitialiser la vue** rétablit la disposition de départ.

**Character Profiles** (profils des personnages) reste en dehors de Chat tools, sur ordinateur comme sur téléphone. Fais glisser son bouton en forme de portrait où tu veux, puis ouvre-le pour choisir un membre de l'équipe et consulter ou modifier sa feuille de personnage. Sur téléphone, **Map** (carte) a aussi son propre bouton déplaçable. Les deux suivent le style de widget de ton chat, enregistrent leur position pour cette partie et peuvent être verrouillés depuis leur fenêtre ouverte.

## Choisir un modèle

La génération du monde est la partie la plus difficile de Game Mode. Elle demande au modèle un long document JSON strict (un format texte qui doit être exact, sinon le jeu ne peut pas le lire), sans le moindre champ manquant. Un modèle à l'aise dans un chat peut malgré tout échouer à cette étape.

- Pour la génération du monde, prends un modèle récent et performant, du haut du panier, sur un compte payant. En 2026, les joueurs rapportent de bons résultats avec les gammes phares des grands fournisseurs, comme Anthropic Claude, OpenAI GPT et Google Gemini. Les noms de modèles changent souvent : vois-y des exemples, pas une liste figée.
- Les modèles les moins chers que nous recommandons, tous deux testés en jeu au 31/10/2026, sont DeepSeek V4 Flash et Claude Haiku 5.5.
- Pour les tours suivants, tu peux parfois passer à un modèle moins cher, car un tour demande de la narration, pas du JSON strict. Si le GM oublie des PNJ ou contredit des détails passés, reviens à un modèle plus solide.
- Évite les modèles gratuits ou à routage automatique pour la génération du monde. Ils peuvent basculer vers un petit modèle incapable de produire un JSON valide. Les petits modèles à poids ouverts échouent en général aussi.

Pour la référence complète des paramètres, voir [Paramètres de génération](../prompts/generation-parameters.md).

## Ce que coûte un tour

Game Mode fait trois types de requêtes à l'IA :

1. **La génération du monde.** Une seule fois, quand tu cliques sur **Démarrer**. Une grosse requête qui renvoie la présentation du monde, la carte de départ, les PNJ, les feuilles de l'équipe et les widgets.
2. **Les tours de jeu.** Chaque message construit un nouveau prompt avec l'état courant. Le GM narre et met à jour le monde. C'est le moteur, et non le modèle, qui fait les calculs des rounds de combat : les résultats restent justes.
3. **Les résumés de session.** Quand tu termines une session, le GM écrit un récapitulatif et des notes de continuité. Quand tu démarres la suivante, il écrit un court message de transition. Les sessions plus anciennes sont compressées en résumés, pour que les longues campagnes tiennent dans le modèle.

## Planification facultative des outils et recherches dans le lore

Pendant la partie, ouvre **Réglages du chat → Appel de fonctions**.

- **Let the GM search lore** (laisser le GM rechercher dans le lore) permet au GM de chercher des faits des lorebooks par leur sens. Active d'abord la vectorisation des lorebooks et vectorise leurs entrées. Les recherches respectent les livres et dossiers activés ainsi que les interrupteurs d'entrées propres au chat. Elles utilisent ta connexion d'embeddings et peuvent ajouter une requête au modèle. Les chats Game ont besoin de cet interrupteur pour les recherches dans les lorebooks, même quand **Autoriser le modèle à utiliser des outils** (autoriser l'usage des outils) est activé. Tant qu'il est désactivé, `search_lorebook` est indisponible dans le sélecteur d'outils.
- **Game tool provider** (fournisseur des outils du jeu) vaut par défaut **Same as narrator** (comme le narrateur), ce qui conserve la boucle d'outils habituelle (jusqu'à quatre cycles d'outils par tour). Choisir une autre connexion lance une requête de planification séparée avant la narration. Ce modèle choisit les outils, et le narrateur reçoit leurs résultats sous forme de texte. Cela coûte une requête de plus par tour sur cette connexion. Un modèle moins cher peut réduire le coût, mais choisir d'autres outils. Une seule phase de planification ne peut pas enchaîner une deuxième recherche.
- **Finish rolled turns in one request** (terminer les tours avec des dés en une requête) est activé par défaut et économise une requête sur les tours où l'on lance des dés. Voir [Game Mode : jets de dés et jets de compétence](dice-and-skill-checks.md#finishing-a-rolled-turn-in-one-request).

Les connexions par abonnement Claude et Grok ne prennent pas en charge les appels natifs aux outils. Les contrôles l'expliquent et restent désactivés tant qu'un **Game tool provider** compatible n'est pas choisi. Les commandes textuelles et les balises de dés fonctionnent toujours. Si une connexion séparée manque ou si sa requête échoue, le tour signale l'échec au lieu de narrer sans le travail des outils.

Si tes modèles locaux partagent une mémoire GPU limitée, ouvre **Réglages du chat → Agents** (réglages du chat → agents) et active **Run Game tasks one at a time** (exécuter les tâches Game une par une). La narration, les agents et les médias de scène s'attendent alors les uns les autres dans ce chat Game. L'option est désactivée par défaut et ne réserve pas le GPU face aux autres chats ou applications.

## Activer les agents

Les agents sont des aides IA facultatives qui tournent aux côtés du GM. Ils font des requêtes supplémentaires, ce qui augmente le coût. Pour t'en servir, ouvre **Réglages du chat → Agents** pendant la partie et active **Activer les agents**. Deux agents sont utiles en Game Mode :

- **Game Session Keeper** aide à maintenir la continuité d'une session à l'autre.
- **Music DJ** choisit la musique d'ambiance.

**Examiner les sorties des agents** (relire les sorties des agents) te permet de vérifier ce qu'un agent a produit. Voir [Agents : des aides IA pour tes chats](../agents/agents-overview.md).

## Dépannage

### La génération du monde échoue avec une erreur JSON ou 422

Le modèle n'a probablement pas réussi à produire l'intégralité du JSON. Essaie ceci, dans l'ordre.

1. Regarde quel modèle utilise le GM. Si c'est un modèle gratuit ou à routage automatique, passe à un modèle payant performant.
2. Réessaie. Certains échecs sont ponctuels.
3. Raccourcis un champ de cadre ou de préférences trop long. Une saisie longue laisse moins de place au JSON.

Si un appel a presque abouti, Marinara propose une fenêtre **Réparer le JSON**. Pour la configuration du monde et la fin d'une session, elle propose d'abord **Réessayer** ; **Corriger la réponse à la main** ouvre la sortie brute du modèle dans un éditeur numéroté ligne par ligne. Une ligne d'état indique si le JSON est valide, ou affiche l'erreur d'analyse. Pour la configuration du monde, elle liste aussi les champs dont le jeu a encore besoin (comme `storyArc` ou `worldOverview`) avant l'application. Clique sur **Format** pour remettre au propre un JSON valide, puis sur **Appliquer le JSON réparé** pour utiliser ta correction sans payer un nouvel essai. **Réparer le JSON** apparaît aussi pour les résumés de session et les autres appels structurés. Pour d'autres solutions, voir [Résoudre les problèmes de Marinara Engine](../TROUBLESHOOTING.md).

### Le GM narre gaiement alors que tu as choisi un ton sombre

Vérifie que le **Style de l'histoire** de la partie est **Standard** : **Doux** garde volontairement des revers légers (voir [Le style d'histoire Doux](#the-gentle-story-style)). Certains modèles restent enjoués. Ajoute une consigne claire dans le champ **Préférences** de la configuration, par exemple "garde une narration sombre, n'adoucis pas les échecs". Ou passe à un modèle dont la voix par défaut colle au ton.

### Le modèle refuse un tour

Une notification indique **Le modèle a refusé cette demande** quand le modèle refuse d'écrire le tour. Certains modèles refusent à cause de certaines formulations dans les consignes de classification d'une partie, un preset ou une fiche de personnage. Essaie dans cet ordre :

1. Relance le tour. Certains refus sont ponctuels.
2. Si tu as modifié les consignes de classification, ouvre **Réglages du chat → Preset de prompt** et rétablis le texte intégré de **Consignes de classification**.
3. Essaie un autre modèle pour cette partie.

## Où trouver chaque sujet

- [Game Mode : le combat](combat.md) : les rencontres, le menu d'action, le calcul des dégâts et les quick-time events.
- [Game Mode : classes MRPG](mrpg-classes.md) : le choix des classes, les caractéristiques, les niveaux et les promotions, la fiche de classe, les parties partagées et le passage d'une partie Legacy à MRPG.
- [Game Mode : l'équipe et les PNJ](party-and-npcs.md) : Character Profiles, les feuilles de personnage et l'Adventure Journal.
- [Game Mode : sessions et sauvegardes](sessions-and-saves.md) : la fin et le début des sessions, l'historique et les points de contrôle.
- [Game Mode : carte, heure et météo](map-time-weather.md) : les vues de la carte, l'horloge, la météo et le moral.
- [Game Mode : jets de dés et jets de compétence](dice-and-skill-checks.md) : le menu des dés et les règles des jets de compétence.
- [Game Mode : les widgets HUD](hud-widgets.md) : les widgets d'état affichés à l'écran.
- [Ressources de jeu](game-assets.md) : la bibliothèque de musiques, de sons, de sprites et d'arrière-plans.
- [Guide de l'agent Storyboard](storyboard.md) : les storyboards pour Game Mode et Roleplay.
- [Mode Roleplay : premiers pas](../roleplay/getting-started.md) : les Author's Notes (notes de l'auteur) fonctionnent ici de la même façon.
