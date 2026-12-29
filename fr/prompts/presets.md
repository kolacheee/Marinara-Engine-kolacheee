# Éditeur de presets et gestionnaire de prompts

Un preset est un plan enregistré du prompt, le texte que Marinara envoie au modèle pour chaque réponse. Il décide de ce qui y entre, et dans quel ordre : tes instructions, la fiche de personnage, ton persona, l'historique du chat, les entrées de lorebook et plus encore. Sers-toi du **Preset Editor** (éditeur de presets) pour en construire un, puis attribue-le à un chat.

Les presets construisent le prompt entier à partir des sections dans les chats **Roleplay**. Les chats **Conversation** et **Game** utilisent aussi un preset, mais uniquement pour un texte de prompt : son prompt Conversation ou Game (les champs **Conversation Mode** et **Game Mode** dans l'éditeur), ainsi que ses **Paramètres**. C'est le **Preset** que tu choisis en démarrant une Conversation. Voir [Chats Conversation et Game](#conversation-and-game-chats). Les presets n'ont pas besoin de clé API, mais il te faut tout de même une connexion fonctionnelle pour envoyer le prompt. Voir [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md).

## Attribuer un preset à un chat

Un preset ne fait rien tant qu'un chat ne l'utilise pas. Dans un chat **Roleplay**, tu peux attribuer un preset à l'un des deux endroits suivants. Pour créer le tien, voir [Créer un preset](#create-a-preset).

Depuis le panneau **Presets** :

1. Ouvre le chat.
2. Dans le panneau **Presets**, repère une ligne de preset. Sur un ordinateur, passe le pointeur sur la ligne pour afficher ses boutons.
3. Clique sur le bouton en forme de coche **Assign to chat** (attribuer au chat). Une coche indique que le preset est utilisé. Clique de nouveau dessus pour annuler l'attribution.

Depuis **Réglages du chat** :

1. Ouvre le chat, puis **Réglages du chat**.
2. Repère **Preset de prompt** et choisis un preset dans le menu déroulant.

Si le preset a des variables, la fenêtre **Configurer les variables du preset** s'ouvre. Voir [Variables de preset](preset-variables.md). Passer à un autre preset efface les choix de variables faits auparavant.

<a id="create-a-preset"></a>

## Créer un preset

1. Ouvre **Library → Presets** (Bibliothèque → Presets). La bibliothèque se trouve à droite.
2. Clique sur **Nouveau preset**. Un nouveau preset non enregistré s'ouvre sous forme de page.
3. Saisis un **Name** (nom). Ce champ est obligatoire. Ajoute une **Description** si tu veux.
4. Clique sur **Enregistrer** en haut. Rien n'est enregistré avant cette étape. Le preset s'ouvre dans le **Preset Editor** avec l'ordre de prompt par défaut.
5. Construis le prompt sous **Ordre du prompt** à gauche.
6. Clique sur **Save** (enregistrer) en haut à droite.

L'éditeur n'enregistre rien tout seul. Clique sur **Save** après chaque modification. Si tu quittes avec des modifications non enregistrées, un avertissement propose **Keep editing** (continuer à modifier), **Discard** (abandonner) et **Save & close** (enregistrer et fermer).

Pour exporter un preset, ouvre le menu **⋯** en haut et choisis **Exporter**. Marinara te demande d'enregistrer d'abord si tu as des modifications non enregistrées. Pour un fichier importable dans SillyTavern, choisis **Exporter pour SillyTavern** dans le même menu. Voir [Exporter pour SillyTavern](#export-for-sillytavern). Pour le supprimer, ouvre le menu **⋯** en haut et choisis **Supprimer le preset**. Dans la disposition classique, l'export est l'icône de flèche vers le haut (infobulle **Exporter le preset**) et la suppression est l'icône de corbeille.

<a id="export-for-sillytavern"></a>

### Exporter pour SillyTavern

**Exporter pour SillyTavern** enregistre le preset au format de preset de complétion de chat de SillyTavern. Importe-le dans le panneau **AI Response Configuration** de SillyTavern. Le fichier conserve :

- l'ordre du prompt, le rôle de chaque prompt, son état activé ou désactivé et les injections en profondeur,
- l'encapsulation XML ou Markdown, écrite dans le texte du prompt. Un groupe devient un prompt d'ouverture et un prompt de fermeture autour de ses prompts,
- les marqueurs Character, Persona, World Info, Chat Examples et Chat History, sous forme de marqueurs propres à SillyTavern,
- les variables du preset comme `{{POV}}`, remplacées par le choix par défaut du preset,
- la température, Top P, Top K, Min P, les pénalités et le préremplissage de l'assistant,
- les scripts regex liés au preset.

Les marqueurs pour lesquels SillyTavern n'a pas d'emplacement, comme Chat Summary, Memory Recall et les données des agents, sont exclus. **Exporter** (le fichier propre à Marinara) conserve tout.

## La page Presets

**Library → Presets** répertorie tes presets dans un tableau avec les colonnes **Description**, **Sections**, **Author** (auteur), **Default** (par défaut) et **Updated** (mis à jour). En haut se trouvent **Import** (importer : charger un fichier `.json`) et **New preset**. **All** (tous) / **Defaults** (valeurs par défaut) restreint la liste, **Tags** (tags) à côté de la recherche n'affiche que les presets portant les tags que tu choisis (les presets importés portent le tag **Imported** (importé) et leur provenance, par exemple **ST**), **List** (liste) / **Gallery** (galerie) change de vue, et le menu de tri propose **Recently edited** (modifiés récemment), **A to Z** (de A à Z), **Z to A** (de Z à A) et **My order** (mon ordre). Clique sur un preset pour l'ouvrir.

Pour organiser les presets :

- **⋯** au bout d'une ligne (ou un clic droit sur la ligne) propose **Duplicate** (dupliquer), **Move to folder** (déplacer vers un dossier), **Export** (exporter), **Exporter pour SillyTavern**, **Select** (sélectionner) et **Delete** (supprimer). **Duplicate** crée une copie modifiable et l'ouvre : c'est ainsi que tu personnalises un preset intégré. Le preset par défaut ne peut pas être supprimé.
- Fais glisser une ligne au-dessus ou en dessous d'une autre pour définir ton propre ordre. Le menu de tri passe à **My order**.
- **New folder** (nouveau dossier), l'icône de dossier à côté du titre, regroupe des presets. Fais glisser un preset sur un dossier, ou utilise **Move to folder**.
- **Supprimer** déplace un preset que tu as créé dans **Recently deleted** (éléments récemment supprimés), avec **Annuler** dans le message de confirmation. Restaure-le depuis cette page sous 30 jours. Supprimer un preset intégré rétablit plutôt ses valeurs par défaut. Voir [Éléments récemment supprimés](../chats/managing-chats.md#recently-deleted).
- **Select**, l'icône de coche à côté du titre, te permet de choisir plusieurs presets, puis d'utiliser **Move to folder**, **Export** (dans un seul fichier `marinara-presets.zip`) ou **Delete** depuis la barre du bas.

Les scripts regex ont leur propre page, [Bibliothèque → Scripts regex](../extending/regex-scripts.md), tout comme les outils personnalisés, [Bibliothèque → Outils personnalisés](../extending/custom-tools.md).

## Dans la disposition classique : le panneau Presets

Le panneau comporte quatre onglets : **Prompts**, **Regex**, **Outils** et **Configurations de chat**. Chaque onglet présente la même rangée de boutons en haut et un champ de recherche. Dans l'onglet **Prompts**, utilise **Créer un preset** pour en créer un, **Importer un preset** pour charger un fichier `.json`, ou **Sélectionner des presets** pour en exporter ou en supprimer plusieurs d'un coup ; **Sélectionner tous les presets** coche tous les presets affichés par la recherche. L'onglet **Regex** contient tes scripts regex ; voir [Scripts regex](../extending/regex-scripts.md#manage-your-scripts). L'onglet **Outils** contient tes outils personnalisés ; voir [Outils personnalisés](../extending/custom-tools.md). L'onglet **Configurations de chat** contient tes configurations de chat ; voir [Configurations de chat](../chats/settings-profiles.md#the-chat-setups-tab).

- **Search presets** filtre la liste.
- Le menu de tri propose **Ordre manuel**, **A-Z**, **Z-A**, **Plus récents**, **Plus anciens**, **Le plus de tokens** et **Le moins de tokens**. La taille ne compte que le texte des sections activées, c'est-à-dire ce que le preset envoie toujours. Les sections à marqueur, comme le personnage, le lorebook et l'historique du chat, sont remplies pour chaque chat et ne sont pas comptées. Chaque ligne affiche l'estimation. Avec **Ordre manuel**, fais glisser une ligne, ou appuie sur <kbd>Alt</kbd>+<kbd>Up</kbd> ou <kbd>Alt</kbd>+<kbd>Down</kbd> sur une ligne sélectionnée. Sur un écran tactile, appuie longuement sur une ligne pour la saisir.
- **New folder** (nouveau dossier) regroupe des presets. Fais glisser un preset sur un dossier, et double-clique ou double-tape sur un dossier pour le renommer. Les dossiers peuvent contenir des dossiers : voir [Dossiers dans des dossiers](../characters/library-organization.md#folders-inside-folders).

Chaque ligne affiche le nom, le format d'encadrement, le nombre de sections et l'auteur. Une étiquette **PAR DÉFAUT** indique le preset par défaut. Clique sur une ligne pour l'ouvrir.

## Les pages de l'éditeur de preset

La colonne de gauche de l'éditeur liste les pages du preset sous **Preset**, puis **Ordre du prompt**, la liste de ses sections. Clique sur une page ou une section pour l'ouvrir à droite. Sur téléphone, l'éditeur s'ouvre sur une liste des mêmes pages ; **Vue d'ensemble** s'y appelle **Détails**. Dans la disposition classique, les pages sont des onglets en haut, et **Ordre du prompt** correspond à l'onglet **Sections**.

| Page | Contenu |
| --- | --- |
| **Overview** (vue d'ensemble) | Le nom, la description, le format d'encapsulation et l'auteur. |
| **Prompts des modes** | Les prompts de mode des chats Conversation et Game, et les **Réglages de l'histoire du jeu**. L'onglet **Prompts** dans la disposition classique. |
| **Variables** | Les variables du preset. Voir [Variables de preset](preset-variables.md). |
| **Prompts** | Les prompts de mode des chats Conversation et Game. |
| **Regex** | Les scripts regex liés à ce preset et le réglage **Scoped regex default** (mode par défaut des regex à portée limitée). Voir [Scripts regex](../extending/regex-scripts.md). |
| **Ordre du prompt** | La structure du prompt, bâtie à partir de blocs et de marqueurs. Voir [Sections et marqueurs](#sections-and-markers). |

### Vue d'ensemble

- **Name** est le titre affiché dans le panneau **Presets**.
- **Description** est un court résumé.
- **Format d'encadrement** règle la mise en forme des sections (voir [Formats d'encapsulation](#wrap-formats)).
- **Author** est un nom de créateur facultatif, utile quand tu partages un preset.
- **Tags** trient les presets pour le filtre **Tags** de la page Presets. Saisis un tag et appuie sur Enter, ou clique sur le **×** d'un tag pour le retirer.

Deux cartes en lecture seule affichent le nombre de **Sections** et de **Groups** (groupes).

### Prompts des modes

- **Conversation Mode** est un champ de texte pour le prompt Conversation de ce preset. Laisse-le vide pour utiliser le prompt intégré.
- **Roleplay Mode** n'est pas modifiable ici. Le Roleplay utilise le prompt assemblé à partir de tes **Sections**.
- **Game Mode** est un champ de texte pour le prompt Game de ce preset. Laisse-le vide pour utiliser le prompt intégré.
- **Réglages de l'histoire du jeu** apporte un style d'histoire, un niveau de violence et des limites de contenu à Game Mode. Voir [Réglages de l'histoire du jeu](#game-story-settings).

<a id="game-story-settings"></a>

#### Réglages de l'histoire du jeu

Un preset peut apporter un style d'histoire, un niveau de violence et des limites de contenu au Game Mode, pour t'éviter de les définir à chaque partie. Voir [Style de l'histoire, violence et limites de contenu](../game/story-settings.md#story-style-violence-and-content-boundaries).

1. Sur **Prompts des modes**, sous **Réglages de l'histoire du jeu**, active **Appliquer les réglages de l'histoire aux jeux qui utilisent ce preset**.
2. Choisis un **Style de l'histoire** et un niveau de **Violence**. **Suivre la classification** garde la violence de chaque partie à la valeur par défaut de sa classification.
3. Facultatif : écris des **Limites de contenu**, une par ligne.
4. Clique sur **Enregistrer**.

Quand tu choisis le preset pour une partie, sur la page de configuration ou dans **Réglages du chat → Preset de prompt**, la partie prend le style d'histoire et la violence du preset. Les limites du preset s'ajoutent à celles que la partie a déjà : aucune limite propre à la partie n'est donc retirée. Les modifications ultérieures du preset ne changent pas les parties qui l'ont déjà choisi. Le réglage est conservé quand tu dupliques, exportes ou importes le preset.

## Modifier Marinara's Universal Preset

**Marinara's Universal Preset** est le preset intégré, marqué **Intégré** dans le panneau **Presets**. Ouvre-le et modifie-le comme n'importe quel autre preset. Tes modifications restent quand tu mets Marinara à jour.

Pour annuler tes modifications, remets la version intégrée :

1. Ouvre le preset. Dès qu'il diffère de la version intégrée, une icône de flèche circulaire (infobulle **Rétablir les valeurs par défaut**) apparaît dans la barre du haut.
2. Clique dessus, puis sur **Rétablir les valeurs par défaut** pour confirmer. Tes modifications du preset, enregistrées ou non, sont remplacées.

Supprimer le preset depuis le panneau **Presets** rétablit aussi ses valeurs par défaut au lieu de le retirer : les chats qui l'utilisent le gardent donc.

Quand une mise à jour apporte une nouvelle version du preset, Marinara ne l'applique que si tu n'as pas modifié le preset. Si tu l'as modifié, tes modifications sont conservées, et **Rétablir les valeurs par défaut** remplace ton preset par la nouvelle version.

Le preset fournit le texte du prompt, mais aucun paramètre de génération : sa page **Paramètres** ne contient donc aucun réglage. Ses anciens réglages enregistrés d'échantillonnage, de raisonnement, de mise en forme et de tokens sont ignorés : ce sont les réglages de ta connexion, les remplacements du chat et les valeurs par défaut de l'application qui s'appliquent.

<a id="sections-and-markers"></a>

## Sections et marqueurs

**Ordre du prompt** est l'endroit où tu construis le prompt. Les sections s'assemblent de haut en bas.

1. Clique sur **Ajouter une section**.
2. Choisis **Bloc de prompt**, un marqueur ou une section d'agent. La liste est regroupée selon ce qu'une section insère, et le champ de recherche permet d'en trouver une par son nom ou sa description. **In preset** indique ce que le preset contient déjà.

Un **Prompt block** est un texte que tu écris : instructions système, règles de ton, tout ce que tu veux voir dans chaque prompt. Un marqueur n'a pas de texte propre. Marinara le remplit avec le contenu réel du chat au moment d'envoyer le prompt.

| Marqueur | Ce qu'il insère |
| --- | --- |
| **Character Info** | Les détails de la fiche de personnage active. |
| **Persona** | Les détails de ton persona actif. |
| **Chat History** | Les messages du chat. |
| **Historique récent** | Messages récents pris dans **Historique du chat**. Voir [Diviser l’historique avec Recent History](#split-the-history-with-recent-history). |
| **Chat Summary** | Le résumé compilé du chat. |
| **Older Summaries** | Les résumés plus anciens que la **Récupération sémantique** rappelle pour une réponse, pris dans **Chat Summary**. Voir [Déplacer les résumés rappelés avec Older Summaries](#move-recalled-summaries-with-older-summaries). |
| **Dialogue Examples** | Les exemples de dialogue du personnage. |
| **Lorebook Marker (All)** | Toutes les entrées de lorebook actives. |
| **Lorebook Marker (Before)** | Les entrées de lorebook réglées pour s'insérer avant. |
| **Lorebook Marker (After)** | Les entrées de lorebook réglées pour s'insérer après. |
| **Memory Recall** | Les souvenirs que [Memory Recall](../agents/memory.md) trouve pour chaque réponse. Sans ce marqueur, ils sont placés juste avant l'historique du chat. |

Une ligne de marqueur affiche un badge **MARKER**. Tu ne peux pas écrire dans la plupart des marqueurs. Utilise **Lorebook Marker (All)**, sauf si tu veux répartir les entrées de lorebook entre avant et après.

Cinq marqueurs plus rares :

- **Current scene summary** (résumé de la scène en cours) et **Recalled scenes** (scènes rappelées) placent les résumés produits par Advanced Memory Recall. Sans marqueur **Recalled scenes**, ils apparaissent avant l'historique du chat. Voir [Advanced Memory Recall](../agents/advanced-memory.md#preset-placement).
- **Résumés publics des autres** place les résumés publics des autres personnages dans un chat de groupe Roleplay en mode Individuel avec **Résumés publics des autres** activé. Mets-le à côté de **Character Info** ou **Persona** pour garder les descriptions des personnages ensemble. Sans ce marqueur, ou s'il est masqué, ils se placent juste après le premier message système. Voir [Chats de groupe](../chats/group-chats.md).
- **Current Wardrobe** (garde-robe actuelle) place la note qui indique ce que chaque personnage porte dans ce chat. Sans ce marqueur, elle vient juste après l'historique du chat. Masque le marqueur pour omettre la note. Voir [Créer et modifier des personnages](../characters/creating-and-editing-characters.md).
- **Fiches par macro d'ID** place les fiches de personnage que tu fais entrer dans un prompt en tapant l'identifiant de fiche d'un personnage entre doubles accolades. Sans ce marqueur, elles vont à l'emplacement par défaut. Voir [Macros de prompt](macros.md).

Sans marqueur **Dialogue Examples** activé, les exemples de dialogue non vides sont ajoutés à **Character Info**, après le scénario, dans le format d'encapsulation du preset. Ajoute le marqueur pour choisir leur emplacement. Marinara ne les inclut jamais deux fois.

Si ton chat a des lorebooks actifs mais que le preset n'a aucun marqueur de lorebook, un avertissement indique : "Add a lorebook marker when this preset should receive active lorebook entries." Ajoutes-en un pour que les entrées parviennent au modèle. Voir [Vue d'ensemble des lorebooks](../lorebooks/overview.md).

Si tu as des agents personnalisés avec l'option "inject as section" activée, le menu d'ajout affiche **Sections d'agents**. Chacune insère la dernière sortie de son agent, et tu peux ajouter tes propres instructions autour.

### Modifier une section

1. Clique sur le nom ou sur la flèche d'une section pour la déplier.
2. Change son **Name** ou son rôle (**System**, **User** ou **Assistant**).
3. Pour un **Prompt block**, modifie **Content** (contenu). Il accepte les [macros](macros.md), des espaces réservés que Marinara remplace par du vrai texte.
4. Clique sur **Save** en haut à droite.

Les contrôles de la ligne :

- **Duplicate** (dupliquer) copie la section.
- L'icône en forme d'œil l'active ou la désactive.
- **Delete** (supprimer) la supprime.
- Pour réordonner, fais glisser la poignée, utilise les flèches haut et bas, ou fais un appui long sur un écran tactile.

### Groupes

Un groupe réunit plusieurs sections dans un même conteneur.

1. Sous **Ordre du prompt**, clique sur **Groupes**, puis sur **Nouveau groupe**.
2. Clique sur le nom du groupe pour le renommer.
3. Déplie une section et choisis le groupe dans son menu déroulant **Group**.

Avec **XML**, un groupe devient une seule balise parente. Avec **Markdown**, il devient un seul titre. Supprimer un groupe ne supprime pas ses sections. Elles perdent seulement leur groupe. Les sections restent, mais elles n'appartiennent plus à un groupe.

### Position et profondeur

Chaque section a un réglage **Position** dans son éditeur.

- **Ordered (in sequence)** place la section là où elle se trouve dans la liste. C'est le choix habituel.
- **Profondeur (depuis la fin du chat)** la place un certain nombre de messages avant la fin du chat, selon le nombre **Profondeur** (profondeur). Une profondeur de 0 la place après le dernier message. Sers-t'en pour les rappels que le modèle doit voir près des messages les plus récents. Avec **Post-traitement des messages** sur **Merge same-role messages** (fusionner les messages de même rôle) (valeur par défaut), une section System placée ainsi, ou après **Historique du chat**, est envoyée à l'intérieur du message qui la précède, que ce soit le tien ou celui de l'IA.

<a id="wrap-formats"></a>

## Formats d'encapsulation

Le réglage **Format d'encadrement** de la page **Vue d'ensemble** détermine la façon dont chaque section est encapsulée.

| Format | Résultat |
| --- | --- |
| **XML** | Chaque section est entourée de balises. Les groupes deviennent des balises parentes. C'est la valeur par défaut. |
| **Markdown** | Chaque section reçoit un titre. Les groupes deviennent des titres de niveau supérieur. |
| **NONE** | Aucune encapsulation. Le contenu part tel qu'il est écrit. |

XML convient à la plupart des modèles. N'essaie les autres que si un modèle répond mieux sans balises.

Pour envoyer un seul **Prompt block** sans sa balise ni son titre, déplie-le et active **Send without wrapper** (envoyer sans encapsulation). La balise d'un groupe peut quand même l'entourer : retire aussi le bloc de son groupe pour l'envoyer sans aucune balise ni aucun titre. Les marqueurs gardent toujours leur encapsulation, et l'interrupteur est masqué quand le format est **NONE**.

<a id="conversation-and-game-chats"></a>

## Les chats Conversation et Game

Ces chats ne construisent pas leur prompt à partir des sections. Ils utilisent un seul prompt de mode, tiré du champ **Conversation Mode** ou **Game Mode** du preset, ou le prompt intégré si ce champ est vide. Le sélecteur **Preset** de l'écran Nouvelle conversation le choisit, et tu peux le changer ensuite dans les réglages du chat. Dans **Réglages du chat**, la section **Preset de prompt** contient un menu déroulant **Source du prompt** avec tes presets. Il démarre sur **Prompt de conversation par défaut** ou **Prompt de jeu par défaut**, ou affiche **Aucun preset disponible** si tu n'en as aucun. Dans le panneau **Presets**, le bouton d'attribution indique "Les presets de prompt ne sont pas disponibles en mode Conversation."

Sous le menu déroulant, un badge indique d'où vient le prompt.

| Badge | Signification |
| --- | --- |
| **Default** | Le prompt intégré. |
| **Preset** | Le prompt du preset choisi. |
| **Style** | Le prompt du style de prompt du GM (le maître du jeu) sélectionné. Chats Game uniquement. |
| **Personnalisé** | Une modification locale, pour ce chat uniquement. Elle l'emporte sur toutes les autres. |

Le champ de texte montre le prompt utilisé. Modifie-le pour créer une copie locale au chat. Si ton texte correspond exactement au preset ou au prompt par défaut, Marinara considère qu'il n'est pas personnalisé. Tant qu'une modification personnalisée existe, une icône de réinitialisation apparaît (infobulle **Reset to default prompt**).

Les chats Game ajoutent d'autres contrôles. **Style de l'histoire**, **Violence**, **Limites de contenu** et **Règles de classification** définissent ce que l'histoire de la partie peut contenir. Voir [Les modifier pendant une partie](../game/story-settings.md#change-them-during-a-game). Deux autres contrôles façonnent le prompt. **Style de prompt du GM** ne remplace que le prompt Game, et une modification locale au chat l'emporte toujours. Le champ **Instructions supplémentaires** ajoute du texte au prompt Game, jusqu'à 2 000 caractères, par exemple "Écris dans le style de Terry Pratchett."

<a id="order-sections-for-prompt-caching"></a>

## Ordonner les sections pour la mise en cache du prompt

La mise en cache du prompt permet à un service de réutiliser le début d'un prompt qu'il a déjà lu, pour que les longs chats coûtent moins cher et répondent plus vite. Le service ne réutilise le prompt que jusqu'au premier texte qui a changé depuis le dernier message. Garde donc les textes stables vers le début et place les textes qui changent souvent vers la fin du prompt. La facturation et la longueur minimale mise en cache dépendent du fournisseur et du modèle.

Textes qui changent souvent d'un message à l'autre :

- **Souvenirs rappelés.** Par défaut, ils sont placés avant l'historique du chat : quand ils changent, le service ne peut donc pas réutiliser l'historique en cache. Pour choisir leur emplacement, ajoute un marqueur **Memory Recall** au preset. Fais-le glisser sous **Historique du chat**, ou règle sa **Position** sur **Profondeur (depuis la fin du chat)** pour le placer dans l'historique. Les souvenirs lus avant l'histoire orientent davantage les réponses vers leur contenu : leur emplacement par défaut reste donc avant l'historique.
- **Résumés rappelés.** Les résumés que **Semantic retrieval** rappelle changent de la même façon. Un marqueur **Older Summaries** les déplace sous l'historique. Voir [Déplacer les résumés rappelés avec Older Summaries](#move-recalled-summaries-with-older-summaries).
- **Détails qui changent pendant l'histoire**, comme les entrées de lorebook ou les sections d'agents. Place-les entre **Historique du chat** et **Recent History**. Voir [Séparer l'historique avec Recent History](#split-the-history-with-recent-history).
- **Blocs de décision et variables de preset.** Un changement de branche de décision, ou de valeur d'une variable modifiée par une décision, interrompt la réutilisation à partir de cet endroit. Une partie antérieure inchangée reste réutilisable. Voir [Blocs de décision et mise en cache du prompt](#decision-blocks-and-prompt-caching).
- **Historique du chat tronqué.** Quand **Limiter les messages du contexte** supprime le plus ancien message à chaque tour, le début de l'historique change à chaque tour. Voir [Retirer les anciens messages par étapes](generation-parameters.md#drop-old-messages-in-steps).

Sur un compte Anthropic direct avec **Activer la mise en cache du prompt** (activer le cache de prompts) actif, Marinara marque la fin du prompt système et un message du chat situé **Profondeur du cache** (profondeur du cache) messages avant le plus récent (5 par défaut). Un changement avant l'historique peut invalider la limite du système et l'historique qui suit. Un changement après la frontière marquée de l'historique peut préserver la partie en cache. Quand le chat contient un résumé, une troisième marque se place juste avant **Past Events** : le tour qui enregistre un nouveau résumé renvoie Past Events et l’historique, tandis que le prompt système qui précède reste lu depuis le cache. Les modèles Claude d’OpenRouter reçoivent la même marque. Consulte le guide actuel du fournisseur : le [guide du cache de prompts d'Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) ou le [guide du cache de prompts d'OpenAI](https://developers.openai.com/api/docs/guides/prompt-caching).

<a id="decision-blocks-and-prompt-caching"></a>

### Blocs de décision et cache de prompts

Une section peut contenir un bloc de décision, `{{#if decision:"..."}}`, pour que cette partie ne soit envoyée que si un énoncé sur le chat est vrai. Voir [Interroger le modèle de décision](conditional-prompts.md#asking-the-decision-model).

Place les blocs de décision qui changent souvent vers la fin du prompt, par exemple dans les instructions après l'historique ou dans une note de l'auteur à faible profondeur. Ne garde une décision vers le début que si sa réponse change rarement. Les options des variables de preset fonctionnent de la même façon, car leur texte est inséré là où se trouve `{{name}}`. Le cache de réponses propre à Marinara, qui réutilise les réponses aux décisions lors d'une régénération, est distinct du cache de prompt du fournisseur. Voir [Réutilisation des réponses](conditional-prompts.md#answer-reuse).

Les énoncés des sections et des groupes désactivés ne sont jamais interrogés et ne comptent pas dans **Decision statements per turn** (énoncés de décision par tour).

## Vérifier ce que l'IA a reçu

**Peek prompt** montre le prompt entièrement assemblé pour un message. C'est le moyen le plus rapide de comprendre une réponse étrange. Voir [Peek Prompt : voir ce que l'IA a reçu](../chats/peek-prompt.md).

<a id="split-the-history-with-recent-history"></a>

## Diviser l’historique avec Recent History

**Historique récent** insère les messages les plus récents du chat à sa position dans la liste, et **Historique du chat** insère les plus anciens. Les sections que tu places entre les deux marqueurs s'insèrent entre les anciens messages et les plus récents. Sers-t'en pour les détails qui changent au fil de l'histoire, comme le lieu de la scène ou les personnes présentes. Les détails qui ne changent jamais restent au-dessus de **Historique du chat**.

1. Sous **Ordre du prompt**, clique **Ajouter une section**, puis **Historique récent**. Il se place après **Historique du chat**.
2. Développe-le et règle **Messages récents** (défaut 4).
3. Glisse les sections changeantes, comme **Lorebook Marker** ou un agent, entre les deux.
4. Clique sur **Enregistrer**.

Le modèle lit les changements près des derniers messages et les garde mieux en tête. Les anciens messages restent fixes et réutilisables en cache. Avec Claude et le cache, la marque se place à leur fin.

- **Messages maximum** de **Historique du chat** compte les deux parties. Vide envoie tout.
- Sous **Messages récents**, tous vont dans **Historique récent**.
- Une section avec **Profondeur (depuis la fin du chat)** compte uniquement les messages du chat. Une profondeur supérieure à **Recent messages** place la section parmi les anciens messages et empêche le cache de les réutiliser.
- Sans **Historique du chat**, **Historique récent** envoie tout. Placé avant lui ou en second exemplaire, il n’envoie rien. La ligne avertit dans chaque cas.
- Avec **XML**, anciens : `<chat_history>`, récents : `<recent_history>`, dernier : `<last_message>`.
- Les anciennes versions ignorent **Historique récent** et peuvent refuser ces presets à l’import.

<a id="move-recalled-summaries-with-older-summaries"></a>

## Déplacer les résumés rappelés avec Older Summaries

Dans un long chat Roleplay avec le réglage **Récupération sémantique** activé, une réponse reçoit les résumés les plus récents, ainsi que des résumés plus anciens qui correspondent à ce qui se passe maintenant. Sans ce marqueur, **Résumé du chat** contient les deux. Avec lui, **Résumé du chat** garde les résumés récents et le marqueur **Résumés plus anciens** insère les résumés rappelés à sa position. Voir [Semantic retrieval](../agents/memory.md#semantic-retrieval).

Cet ordre fonctionne bien :

1. **Résumé du chat** : les résumés récents, juste avant les messages qui les suivent.
2. **Historique du chat** : les messages anciens.
3. **Résumés plus anciens** : les résumés plus anciens qui correspondent à ce qui se passe maintenant.
4. Les marqueurs de lorebook et les autres sections qui changent.
5. **Historique récent** : les messages les plus récents.

Les résumés rappelés peuvent changer à chaque message. Sous **Historique du chat**, ils n'empêchent plus la mise en cache de l'historique dans le prompt.

Pour l'ajouter, clique sur **Ajouter une section**, puis **Older Summaries**. Il se place juste avant **Historique récent**. Sans **Historique récent**, il va juste après **Chat Summary**, et tu peux le faire glisser plus bas.

- Le nombre de résumés récents et rappelés vient des curseurs sous **Récupération sémantique** dans le panneau **Chat Summary** du chat.
- Si la **Récupération sémantique** est désactivée ou n'a aucune source d'embeddings, tous les résumés restent dans **Chat Summary** et le marqueur n'envoie rien.
- Si le marqueur est masqué, les résumés rappelés retournent dans **Chat Summary**.
- Avec Advanced Memory activé, le marqueur n'envoie rien, car Advanced Memory place lui-même les résumés.
- Seul le premier **Older Summaries** d'un preset est utilisé.
- **Voir le prompt** montre où chaque résumé a été placé sous le badge **Requête exacte au modèle de texte**. Son **Aperçu en direct** ne rappelle rien : tous les résumés y sont donc dans **Chat Summary**.
- Les anciennes versions de Marinara ne connaissent pas **Older Summaries** et peuvent refuser un preset qui en contient à l'importation.

## Guides associés

- [Variables de preset](preset-variables.md)
- [Macros de prompt](macros.md)
- [Paramètres de génération](generation-parameters.md)
- [Configurations de chat](../chats/settings-profiles.md)
- [Vue d'ensemble des Chat Settings](../chats/chat-settings.md)
- [Peek Prompt : voir ce que l'IA a reçu](../chats/peek-prompt.md)
