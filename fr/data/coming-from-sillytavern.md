# Passer de SillyTavern à Marinara

La plupart des fonctions que tu utilisais dans SillyTavern existent dans Marinara Engine (Marinara dans la suite), parfois sous un autre nom. Trouve le terme que tu connais dans le tableau, puis appuie sur **Me montrer** pour ouvrir l'endroit correspondant dans l'application, ou sur le nom pour lire son guide.

Tu peux aussi saisir le terme de SillyTavern dans la recherche (**Ctrl+K**, ou touche le titre sur un téléphone). "chat completion preset", "world info", "regex" et "author's note" mènent tous à la fonctionnalité de Marinara.

Pour transférer tes personnages, chats, presets et World Info, voir [Importer depuis SillyTavern](importing-from-sillytavern.md). Les chats gardent les dates de leurs messages, leur note d'auteur, leur persona, leurs variables de chat et leur raisonnement, les presets gardent leurs réglages d'échantillonnage, et les lorebooks restent liés aux personnages et personas auxquels ils appartenaient.

## La même fonction, sous son nom dans Marinara

| Dans SillyTavern | Dans Marinara | Où | |
| ------------------------------------------------------------- | ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | --------------------------------- |
| Presets Chat Completion, AI Response Configuration (échantillonnage) | [Presets](../prompts/presets.md) | Bibliothèque → **Presets**. Température, Top P/K, Min P et les pénalités sont les **Paramètres** du preset | [Montre-moi](#show-presets) |
| Prompt Manager | [Sections de preset](../prompts/presets.md) | Bibliothèque → **Presets**, ouvre un preset → **Ordre du prompt** | [Montre-moi](#show-presets) |
| Configurations de chat enregistrées, valeurs par défaut des chats | [Configurations de chat](../chats/settings-profiles.md) | Bibliothèque → **Configurations de chat**, ou Nouveau Roleplay → **Utiliser une configuration de chat** | [Montre-moi](#show-settingsProfiles) |
| World Info, World Book | [Lorebooks](../lorebooks/overview.md) | Bibliothèque → **Lorebooks** | [Me montrer](#show-lorebooks) |
| Author's Note | [Notes de l'auteur](../roleplay/getting-started.md#authors-notes) | Réglages du chat → **Notes de l'auteur** | [Me montrer](#show-authorsNotes) |
| Regex | [Scripts regex](../extending/regex-scripts.md) | Bibliothèque → **Scripts regex** | [Montre-moi](#show-regexScripts) |
| Chats de groupe | [Chats de groupe](../chats/group-chats.md) | Ajoute au moins deux personnages à un chat | [Montre-moi](#show-groupChats) |
| Fiches de personnage, salutations alternatives | [Fiches de personnage](../characters/import-export.md) | Bibliothèque → **Personnages** → **Importer**. Les salutations alternatives deviennent des swipes du premier message | |
| Réponses rapides | [Réponses rapides et commandes slash](../chats/guided-and-impersonate.md) | Paramètres → **En discussion** → **Zone de saisie** → **Réponses rapides** (activées au départ), ou saisis `/` | [Me montrer](#show-quickReplies) |
| Extensions (résumé, génération d'images…) | [Agents](../agents/agents-overview.md) | Bibliothèque → **Agents**, puis activation par chat | [Me montrer](#show-agents) |
| Résumé, stockage vectoriel | [Rappel de mémoire et résumés](../agents/memory.md) | Réglages du chat → **Memory Recall** | [Me montrer](#show-memory) |
| Banque de données | [Sources de connaissances](../agents/knowledge-sources.md) | Bibliothèque → **Agents** → **Knowledge Retrieval** ou **Knowledge Router**, puis activation par chat (Roleplay) | [Me montrer](#show-knowledgeSources) |
| Connexions API, profils de connexion | [Connexions](../connections/connecting-to-a-provider.md) | Bibliothèque → **Connexions** | [Me montrer](#show-connections) |
| Détail du prompt | [Aperçu du prompt](../chats/peek-prompt.md) | La réponse IA la plus récente → **⋯** → **Voir le prompt** | [Me montrer](#show-peekPrompt) |
| Extension AIO Prompt Viewer | [AIO](../prompts/prompt-viewer.md) | Le bouton **AIO** (🥞) dans la barre du haut, ou recherche `aio` | |
| Points de contrôle, branches | [Branches](../chats/branches.md) | Un message → **Créer une branche ici** | [Me montrer](#show-branches) |
| Swipes, nouveau tirage | [Swipes](../chats/messages.md) | Les flèches sous une réponse, ou un balayage sur un écran tactile | [Me montrer](#show-swipes) |
| Gestion des personas | [Personas](../characters/personas.md) | Bibliothèque → **Personas** | [Me montrer](#show-personas) |
| Thèmes d'interface, CSS personnalisé | [Thèmes et thèmes CSS](../appearance/custom-css-themes.md) | Paramètres → **Apparence** | [Me montrer](#show-themes) |

**Me montrer** ouvre la page ou lance l'étape quand c'est possible. Pour les fonctions à l'intérieur d'un chat (aperçu du prompt, mémoire), ouvre d'abord un chat ; sinon, le guide s'ouvre. Pour la note d'auteur, il ouvre le guide, qui indique où la trouver dans les réglages du chat.

Pour voir le prompt entier avant d'envoyer quoi que ce soit et modifier chaque partie sur place, ouvre **AIO** (le bouton 🥞 dans la barre du haut). Voir [AIO : visualiseur de prompt tout-en-un](../prompts/prompt-viewer.md).

## Ce qui fonctionne différemment

- **Presets.** Un preset s'ouvre sous forme de page. À gauche, **Vue d'ensemble**, **Prompts des modes**, **Variables**, **Paramètres** et **Regex** contiennent ses réglages, et **Ordre du prompt**, en dessous, liste ses sections, comme le Prompt Manager de SillyTavern.
- **Pas de modèles instruct ou de contexte.** Marinara envoie des messages de chat, et le serveur du modèle applique le modèle de mise en forme propre à celui-ci : il n'y a donc rien à choisir sous **Advanced Formatting** de SillyTavern. Les sections d'un preset remplacent la chaîne d'histoire.
- **Échantillonnage.** Les réglages d'un preset sont les valeurs de départ des chats qui l'utilisent. Les valeurs définies sur la connexion ou dans un chat l'emportent. La longueur maximale de réponse et la taille du contexte appartiennent à la connexion. Top A et la pénalité de répétition n'ont pas de réglage ici.
- **Note d'auteur.** Elle est insérée dans le chat à sa profondeur, tous les N messages selon le décompte de SillyTavern. Avec le rôle **Système**, quand **Post-traitement des messages** est réglé sur **Fusionner les messages de même rôle** (par défaut), elle est envoyée à l'intérieur du message après lequel elle se place, le tien ou celui de l'IA. Avec le rôle **Utilisateur** ou **Assistant**, elle est ajoutée à ton message ou à celui du personnage à cette profondeur, au lieu de former un message séparé. **Voir le prompt** indique où elle a été placée.
- **Chats de groupe.** En Roleplay, un narrateur fait parler tous les personnages par défaut, ce qui utilise moins de tokens. Pour que chaque personnage réponde à son tour, comme dans SillyTavern, ouvre Réglages du chat → **Chat de groupe** et change de mode. Les groupes importés depuis SillyTavern utilisent déjà le mode **Individuel**.
- **Touches.** En Roleplay, Enter ajoute une nouvelle ligne et **Ctrl+Enter** envoie. En Conversation et en Game Mode, Enter envoie. Pour changer ce comportement par mode, utilise **Envoyer avec Entrée** dans Paramètres → **En discussion** → **Zone de saisie**. Les touches fléchées ne passent d'un swipe à l'autre qu'après activation de **Flèches gauche/droite pour changer de swipe** dans le même onglet, sous **Modification et swipes**. Pour retrouver les touches de SillyTavern en un clic, active **Utiliser les touches de SillyTavern** dans Paramètres → **En discussion** → **Zone de saisie** (ou cherche "touches de SillyTavern" dans les paramètres ou avec **Ctrl+K**). Cela active les deux réglages ; le désactiver rétablit leurs valeurs par défaut. L'import de dossier propose la même option (voir [Importer un dossier SillyTavern](importing-from-sillytavern.md#import-a-sillytavern-folder)).
- **Réponses rapides.** Ici, ce sont les actions en un clic à côté de **Envoyer** : **Publier seulement**, **Réponse guidée** et **Incarner**, et en Roleplay une quatrième, **Incarner en brouillon** (ou **Incarner et publier**, selon ce que **Incarner** ne fait pas). Elles sont activées au départ, dans le bouton à trois points à côté de **Envoyer**. Pour les masquer ou choisir lesquelles afficher, utilise **Réponses rapides** dans Paramètres → **En discussion** → **Zone de saisie**. Sous **Réponses rapides personnalisées**, **Ajouter** crée tes propres boutons qui envoient un message fixe, une macro ou une commande slash. Les ensembles de réponses rapides de SillyTavern ne s'importent pas.
- **Réglages de World Info.** SillyTavern garde la profondeur de recherche, la récursion et le budget dans ses réglages globaux de World Info. Ici, chaque lorebook a les siens. Une importation de dossier copie les réglages de SillyTavern dans les lorebooks qu'elle importe. Un fichier World Info seul reçoit une profondeur de recherche de 2 avec la recherche récursive désactivée, sauf si ses entrées utilisent les interrupteurs de récursion ; l'importation indique ce qu'il en est.
- **Regex de personnage.** Les scripts regex d'une fiche restent limités à ce personnage. Les chats avec ce personnage commencent avec **Scripts regex ciblés** sur **Exclusif**, sauf si ton preset ou ta disposition de chat enregistrée choisit un autre mode : les scripts modifient donc les messages de ce personnage, comme dans SillyTavern. Voir [Scripts regex](../extending/regex-scripts.md#the-per-chat-scoped-regex-scripts-setting).
- **Regex par défaut.** Chaque installation contient un script global, **Clean HTML (Outgoing Prompt)**, qui retire le HTML du texte envoyé à l'IA. Les messages affichent toujours leur HTML. Une fiche dont la mise en forme repose sur du HTML, comme c'est courant sur Chub, envoie le texte sans ce HTML. Désactive le script dans Bibliothèque → **Scripts regex** si une fiche a besoin que l'IA voie le HTML.
- **Trois modes de chat.** Marinara répartit les chats entre **Conversation** (messagerie, comme des messages privés), **Roleplay** (longues scènes avec narration) et **Game** (un maître du jeu dirige un monde avec des règles). Chaque nouveau chat te demande lequel tu veux, et sa configuration ne montre que ce qu'utilise ce mode.
- **Lancer un chat.** Un nouveau chat ouvre une courte configuration. Enregistre une configuration que tu utilises souvent comme configuration de chat, et la suivante se fait en une étape : **Utiliser une configuration de chat**, puis **Appliquer et démarrer**. Ajoute une étoile à une configuration de chat pour en faire celle par défaut des nouveaux chats de ce mode.
- **La recherche trouve tout.** **Ctrl+K** trouve les chats, personnages, réglages et guides, exécute des commandes et répond aux questions avec l'aide de Professor Mari.
- **Professor Mari.** L'assistante intégrée de Marinara répond aux questions sur l'application et peut créer des personnages, lorebooks et agents pour toi. Ouvre son chat depuis l'accueil.

## Fonctions absentes ou différentes

| Dans SillyTavern | Dans Marinara |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| STscript (pipes, variables, fermetures, `/run`) | Un ensemble fixe de [commandes slash](../chats/slash-commands.md). Elles ne s'enchaînent pas et n'exécutent pas de scripts. Pour du texte répété, utilise une réponse rapide personnalisée ou une macro. |
| Biais des logits | Non disponible. |
| CFG (guidage sans classificateur) | Non disponible. |
| API de complétion de texte, modèles d'instruction et de contexte | Complétion de chat uniquement. Les serveurs locaux passent par leur point de terminaison de chat, qui applique le modèle de mise en forme propre au modèle. |
| Position de la note d'auteur | La note est toujours insérée dans le chat à sa profondeur. Les notes importées gardent leur profondeur, leur fréquence et leur rôle, et l'importation nomme les chats dont SillyTavern plaçait la note avant ou après la chaîne d'histoire. |
| Macros | Les plus courantes fonctionnent de la même façon, comme `{{char}}`, `{{user}}`, `{{random:a,b,c}}`, `{{random::a::b}}`, `{{pick}}`, `{{roll}}`, `{{setvar}}` et `{{getvar}}`, et les variables de chat sont transférées avec les chats importés. Les macros de fonctions absentes de Marinara, comme STscript, n'ont pas d'équivalent. Voir [Macros de prompt](../prompts/macros.md) pour la liste complète. |

## Guides associés

- [Importer depuis SillyTavern](importing-from-sillytavern.md)
- [Configurations de chat](../chats/settings-profiles.md)
- [Réglages du chat](../chats/chat-settings.md)
