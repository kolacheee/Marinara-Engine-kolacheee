# Mode Roleplay : premiers pas

Le mode Roleplay est le mode de chat pensé pour les histoires. Il ajoute un plateau derrière tes messages (un arrière-plan et des sprites de personnages) et un affichage tête haute (HUD, heads-up display) qui montre les détails de l'histoire. Un agent est une aide qui tourne en parallèle des réponses, par exemple un agent qui suit la météo ou qui choisit un sprite.

Choisis Roleplay pour une scène d'histoire. Choisis [Conversation](../conversation/getting-started.md) pour une messagerie simple, ou [Game Mode](../game/getting-started.md) pour un jeu structuré, avec une équipe, des combats et des dés. Roleplay fonctionne comme un chat en texte seul sans génération d'images : les emplacements de sprites restent vides, l'arrière-plan est une couleur unie, et le HUD continue de suivre l'histoire.

## Lancer un roleplay

Avant de commencer : ajoute une connexion dans **Connexions**. Voir [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md).

1. Clique sur **Roleplay** sur l'écran d'accueil. Ou ouvre tes chats (**Bibliothèque** en haut à droite, puis **Chats** en haut de la barre latérale), choisis l'onglet **Roleplay** et clique sur **Nouveau**.
2. La page **Nouveau roleplay** s'ouvre dans son propre onglet. Clique sur le titre en haut pour nommer le roleplay (facultatif).
3. Sous **Qui**, choisis tes **Personnages** et **Ton persona**. **Ajouter un personnage aléatoire** ajoute un personnage tiré au dé parmi ceux qui ne sont pas encore dans le roleplay. Les personnages sont facultatifs : si tu n'en choisis aucun, la page affiche `No characters: the AI narrates.` et tu peux quand même démarrer.
4. Sous **Façon de raconter**, vérifie le **Modèle** et le **Preset**. Le preset par défaut convient à la plupart des chats.
5. Réponds aux choix d'histoire du preset sous **Preset**. La première fois, **Classification du contenu** n'a pas de valeur par défaut : tu dois donc choisir **NSFW** ou **SFW** avant de commencer. Ensuite, un nouveau roleplay sur cet appareil reprend la classification choisie la dernière fois avec ce preset ; tu peux toujours la modifier.
6. Clique sur **Démarrer** en bas.

La barre du bas indique ce qui manque encore : **Choisis un modèle pour commencer**, ou **1 choix à faire pour l'histoire** (clique dessus pour aller au choix). Tu pourras tout modifier plus tard dans **Réglages du chat**.

### Les choix d'histoire
   Les agents ne sont pas inclus dans une nouvelle installation. Installe d'abord ceux que tu veux, comme **Background**, **Expression Engine**, **World State** ou **Combat**, depuis **Bibliothèque → Agents**. Voir [Agents : des aides IA pour tes chats](../agents/agents-overview.md).

Ils viennent du preset. Avec le preset par défaut, **Marinara's Universal Preset**, les voici :

| Choix | Ce qu'il règle |
| --- | --- |
| **L'IA incarne** | Le rôle de l'IA dans l'histoire. Voir ci-dessous. |
| **Classification du contenu** | **NSFW** : contenu explicite, réservé aux adultes. **SFW** : la romance est permise, les scènes de sexe passent au noir et la violence n'est pas sanglante. Obligatoire. |
| **Narration** | **Troisième personne**, **Deuxième personne** ou **Première personne**. |
| **Point de vue** | **Le tien** : seulement ce que tu vois et sais. **Character's** : seulement ce que le personnage sait. **Omniscient** : les pensées de n'importe quel personnage. |
| **Temps** | **Past**, **Present** ou **Future**. |
| **Longueur des réponses** | De **One Sentence** à **Chapitre**. **Flexible** laisse l'IA choisir. |
| **Langue des réponses** | La langue dans laquelle l'IA écrit. |

**L'IA incarne** propose trois choix :

Un nouveau roleplay commence avec **Roleplayer**, ou **Game Master** dès que tu ajoutes un deuxième personnage, sauf si tu as enregistré un autre rôle comme valeur par défaut du preset.

- **Game Master** : gère le monde et tous les autres personnages. Adapté aux aventures avec beaucoup de personnes et de lieux.
- **Roleplayer** : joue le personnage, comme un coauteur. Adapté à une scène en tête-à-tête avec un personnage.
- **Writer** : écrit l'histoire en tant qu'auteur, comme un romancier. Adapté si tu préfères de la prose à un échange de répliques.

Coche **Mémoriser ces choix pour ce preset** pour commencer avec les mêmes réponses la prochaine fois. **Enregistrer par défaut** conserve toute la page comme point de départ des nouveaux roleplays. **Utiliser une configuration de chat** ouvre une page où tu choisis une configuration de chat enregistrée et cliques sur **Appliquer et démarrer** (voir [Configurations de chat](../chats/settings-profiles.md)).

**Arrière-plan** définit l'image d'arrière-plan du chat. Clique sur **Plus d'options** pour le reste : **Lorebooks** (recueils de faits sur l'univers que l'IA lit quand leurs mots-clés apparaissent), **Agents**, **Paramètres** et **Style d'affichage** (**Classique** ou **Roman visuel**). Les agents ne s'affichent ici qu'après leur téléchargement depuis **Bibliothèque → Agents**.

Quand le roleplay démarre, **Réglages du chat → ⋯ → Qu'y a-t-il sur cet écran ?** ouvre une courte aide superposée qui numérote les parties du chat (sur téléphone ou tablette, cette commande se trouve à la fin de **Réglages du chat → Tous les réglages**) ; clique n'importe où pour la fermer. Saisis ton premier message dans la zone de saisie et appuie sur <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> sur Mac) ou sur le bouton d'envoi. En Roleplay, <kbd>Enter</kbd> commence une nouvelle ligne.

## Le plateau : arrière-plan, sprites et HUD

- **Arrière-plan** : une image pleine scène derrière tes messages, qui change en fondu. L'agent **Background** peut en choisir un à chaque tour, ou tu peux en fixer un par chat. Voir [Des arrière-plans qui suivent l'histoire](backgrounds.md).
- **Sprites** : les images des personnages sur le plateau. Chaque personnage dont les sprites sont activés peut apparaître. Un personnage a besoin de sprites téléversés sur sa fiche. Sans eux, son emplacement reste vide. Voir [Sprites de personnage](../characters/sprites.md).
- **HUD** : tes trackers (date, heure, météo, lieu, personnes présentes, inventaire, quêtes, caractéristiques). Active-les dans **Réglages du chat → Agents**. Voir [HUD et trackers en Roleplay](hud-and-trackers.md).

### Réglages d'affichage des sprites

Ouvre **Réglages du chat** (en haut à droite), va dans **Agents** et trouve la carte **Expression Engine**. C'est l'agent qui choisit les expressions des sprites. Ces contrôles apparaissent dès qu'au moins un personnage a des sprites activés.

| Contrôle | Ce qu'il fait |
| --- | --- |
| **Source des sprites** | Choisis **Expressions**, **Full-body** (corps entier) ou les deux. L'un des deux doit rester actif. |
| **Taille des expressions**, **Taille en pied** | Règlent la taille de chaque type de sprite. |
| **Opacité des expressions**, **Opacité en pied** | Règlent la transparence de chaque type. |
| **Côté par défaut** | **Gauche** ou **Droite** : le côté où démarrent les nouveaux sprites. |
| **Avatars d'expression** | Quand l'option est activée, les avatars des messages utilisent le sprite d'expression actuel du personnage. |

Les quatre curseurs de taille et d'opacité sont enregistrés dans ce navigateur seulement. Ils ne se synchronisent pas avec les autres appareils.

Pour déplacer les sprites à la main :

1. Clique sur **Arrange** (disposer), le bouton sur la scène. Il devient **Done** (terminé).
2. Fais glisser un sprite, puis clique sur la petite coche au-dessus pour valider.
3. Clique sur **Done** pour terminer. **Reset** (réinitialiser) efface tous les placements personnalisés.

Pour définir une expression en tapant, envoie `/emote happy` pour la scène, ou `/emote "Aria" angry` pour un seul personnage. Envoie `/emote` seul pour lister les expressions de chaque personnage.

Si ça n'a pas marché : les sprites ont besoin d'une bibliothèque de sprites téléversée sur le personnage. Sans elle, l'agent d'expression tourne mais n'a rien à afficher.

## Les outils du chat

Les outils du chat (recherche, branches, résumé, contexte actif, Activité des agents, Notes de l'auteur, Galerie) sont des sections de **Réglages du chat**. Ouvre-le avec le bouton **Réglages du chat** en haut à droite (sur téléphone, l'icône de curseurs). Voir [Vue d'ensemble des Chat Settings](../chats/chat-settings.md) pour le rôle de chacune, et [Détacher une section dans sa propre fenêtre](../chats/windows-and-layouts.md#pop-a-section-out-into-its-own-window).

### Author's Notes

Le réglage **Notes de l'auteur** est une note que l'IA lit à chaque réponse, ou toutes les quelques réponses. Utilise-la pour un rappel permanent, comme une règle de ton ou un fait caché.

1. Ouvre **Réglages du chat** et ouvre **Notes de l'auteur**. Sur téléphone ou sur une tablette tenue à la verticale, cette section se trouve sous **Écriture** dans **Tous les réglages**. Sur ordinateur, elle vient après **Galerie**.
2. Tape ta note, par exemple : "Garde un ton sombre et plein de suspense."
3. Laisse le champ **Profondeur d'insertion** tel quel si tu hésites. Il règle la place de la note dans le chat : 0 la place après le message le plus récent, et 4 la place quatre messages avant la fin.

Deux autres réglages se trouvent à côté de **Profondeur d'insertion** :

| Réglage | Ce qu'il fait |
| --- | --- |
| **Tous les N messages** | La fréquence d'envoi de la note. 1 (par défaut) l'envoie avec chaque réponse, et 0 la désactive. Avec 3, elle est envoyée quand le nombre de tes messages dans le chat est un multiple de 3, comme dans SillyTavern. |
| **Rôle** | Le rôle sous lequel la note s'exprime. **Système** (par défaut) l'envoie comme une instruction à sa profondeur. Quand **Post-traitement des messages** est réglé sur **Fusionner les messages de même rôle** (par défaut dans les paramètres de génération du modèle et du preset), cette instruction est intégrée au message après lequel elle se place, le tien ou celui du personnage : Voir le prompt l'affiche donc dans un message **Toi** ou du personnage. C'est voulu ; **Garder les messages séparés** l'envoie plutôt comme un message séparé. **Utilisateur** ou **Assistant** l'ajoute à la fin de ton message ou de celui du personnage à cette profondeur, au lieu d'envoyer un message séparé, car la plupart des modèles attendent un seul message système au début, puis une alternance entre tes tours et ceux de l'IA. Si le message à cette profondeur a l'autre rôle, le message plus ancien le plus proche avec le rôle choisi reçoit la note. |

**Voir le prompt** montre dans quel message la note a été placée. Voir [Voir le prompt](../chats/peek-prompt.md).

Tu peux aussi définir la note depuis la zone de message : tape `/note` et le texte. Voir [Commandes slash](../chats/slash-commands.md).

Pour une note plus longue, fais glisser le coin inférieur du champ sur ordinateur. Author's Notes fonctionne de la même façon en Game Mode et en mode Conversation.

## Agent activity

**Activité des agents** montre ce que les agents du chat ont fait. Cette section apparaît dès que le chat utilise des agents ou Advanced Memory. Tu la trouves comme section à part, juste sous **Agents** dans **Réglages du chat**, en bas du Panneau des trackers et, sur ordinateur, en bas de la fenêtre Trackers.

- Onglet **Activity** (activité) : les sorties que les agents ont enregistrées, appelées bulles de pensée. Écarte-en une, ou utilise **Clear all** (tout effacer). Les sorties des agents personnalisés apparaissent ici aussi.
- Pendant que les agents travaillent, son icône se change en roue de chargement. Si un agent échoue, un point apparaît sur l'icône jusqu'à ce que tu l'ouvres.
- Les agents en échec sont listés avec un bouton pour réessayer. Tu peux aussi arrêter les agents en cours, relancer les trackers et utiliser **Clear Trackers** (effacer les trackers).
- Onglet **Injections** : affiché seulement quand **Debug mode** (mode débogage) est activé dans **Settings → Advanced → Troubleshooting** (Paramètres → Avancé → Dépannage). Il liste les fragments de prompt que les agents de type rédacteur ont enregistrés avant la dernière réponse. Parmi ces agents figurent **Prose Guardian**, qui réécrit les réponses selon tes règles de style, et le **Narrative Director**, qui oriente l'intrigue. Tu peux consulter, modifier et relancer un fragment. Une modification ne change que ce qui sera utilisé quand tu régénéreras cette même réponse, si bien que la régénération reste reproductible. Elle ne change pas la réponse affichée à l'écran.

Pour tous les agents, voir [Agents : des aides IA pour tes chats](../agents/agents-overview.md). Pour l'agent qui oriente l'histoire, voir [Narrative Director et Secret Plot](narrative-director.md).

## Combat et scènes

- Le mode Roleplay a une couche de combat légère. Installe et ajoute l'agent Combat, puis clique sur **Encounter** (rencontre) au-dessus de la zone de saisie. Voir [Rencontres de combat (Roleplay)](combat-encounters.md).
- Une scène est une branche latérale pour un flash-back ou un lieu secondaire. Voir [Scènes : créer une branche d'un roleplay](scenes.md).
- Pour orienter l'intrigue, voir [Narrative Director et Secret Plot](narrative-director.md).
- Pour jouer selon des règles sur table, avec des tests de dés et des fiches de personnage, voir [Roleplay : jouer avec un ensemble de règles](rulesets.md).

## Choisir les modèles

La connexion du chat écrit la prose des personnages. Un modèle plus puissant garde la voix d'un personnage plus cohérente sur les longues scènes. Les connexions des agents exécutent de petites tâches structurées, comme lire l'état ou choisir une expression, et les petits modèles peuvent s'y tromper. Beaucoup de gens font tourner le chat sur un modèle puissant et les agents sur un modèle rapide et bon marché. Si les valeurs du HUD ou les sprites sont souvent incorrects, passe les agents sur un modèle plus puissant. Pour les réglages du sampler, voir [Paramètres de génération](../prompts/generation-parameters.md).

## Commandes

<a id="turn-on-a-command"></a>
<a id="illustrations"></a>
<a id="sound-cues"></a>
<a id="artifacts-on-demand"></a>
<a id="whispers-and-secrets"></a>
<a id="notes-in-a-merged-group"></a>
<a id="your-private-notes"></a>
<a id="video-clips"></a>
<a id="character-interruptions"></a>

Les commandes sont des actions facultatives qu'un personnage peut effectuer de lui-même, écrites dans sa réponse sous forme de courts textes entre crochets comme `[illustrate: ...]`. Les personnages peuvent afficher des [illustrations](commands.md#illustrations) et des [clips vidéo](commands.md#video-clips), jouer des [effets sonores](commands.md#sound-cues), créer des [objets de l'univers](commands.md#artifacts-on-demand), [chuchoter des secrets](commands.md#whispers-and-secrets), garder des [notes privées](commands.md#your-private-notes), lancer des dés, déclencher un combat et [t'interrompre](commands.md#character-interruptions). [Active-les](commands.md#turn-on-a-command) dans **Réglages du chat → Agents → Commandes**. Voir [Commandes Roleplay](commands.md) pour chaque commande et ses prérequis.

## Echo Chamber

**Echo Chamber** est un agent facultatif qui ajoute un public simulé qui réagit à ta scène en direct. Il fonctionne comme un chat de diffusion en direct et publie une nouvelle réaction à intervalle régulier. Active-le dans **Réglages du chat → Agents**, sur la carte **Echo Chamber**.

- Sur ordinateur, fais glisser sa barre de titre pour le déplacer, et un bord pour le redimensionner. Épingle-le pour le garder ouvert. **X** ferme la fenêtre et la réduit à un bouton déplaçable.
- Sur téléphone, il démarre dans une fenêtre compacte au-dessus des messages. Fais glisser sa barre de titre pour le déplacer, ou un bord ou un coin pour le redimensionner. **Épingler** garde la fenêtre ouverte quand tu appuies ailleurs, et **Verrouiller** t'empêche de la déplacer par accident.
- Il suit ton **Chat widget style** (style des widgets du chat) dans **Paramètres → Apparence → Boutons et fenêtres du chat**. Chaque chat mémorise sa disposition.

## Choix CYOA

CYOA signifie Choose Your Own Adventure, soit "l'aventure dont tu es le héros". L'agent CYOA Choices est désactivé par défaut et ne fonctionne qu'en Roleplay. Quand il est activé, il ajoute des boutons de choix cliquables après une réponse, et cliquer sur l'un d'eux l'envoie comme ton message suivant. Clique sur **Relancer** pour obtenir un nouvel ensemble de choix, ou sur **Guidé** pour saisir ce que les nouveaux choix doivent proposer. Pour combiner des choix ou en modifier un d'abord, active **Add CYOA choices to the message box instead of sending them** (ajouter les choix CYOA à la zone de saisie au lieu de les envoyer) dans **Paramètres → En discussion → Zone de saisie**. Cliquer sur un choix ajoute alors son texte à ta zone de saisie.

## Dépannage

| Symptôme | Solution |
| --- | --- |
| Une valeur du HUD est fausse. | Modifie-la à la main et verrouille-la pour que la prochaine exécution ne la modifie pas. Voir [HUD et trackers en Roleplay](hud-and-trackers.md). Si les valeurs sont souvent incorrectes, utilise un modèle d'agent plus puissant. |
| Les sprites ne changent pas. | Vérifie que le personnage a une bibliothèque de sprites. Tu peux aussi utiliser `/emote`. |
| L'arrière-plan ne change jamais. | L'agent **Background** choisit dans ta bibliothèque : ajoute donc d'autres arrière-plans. Voir [Des arrière-plans qui suivent l'histoire](backgrounds.md). |
| Une réponse régénérée garde la mauvaise direction. | Active **Debug mode**, ouvre **Agent activity → Injections**, puis modifie ou relance le fragment enregistré avant de régénérer. |

Pour plus d'aide, voir [Résoudre les problèmes de Marinara Engine](../TROUBLESHOOTING.md).

## Guides associés

- [Des arrière-plans qui suivent l'histoire](backgrounds.md)
- [HUD et trackers en Roleplay](hud-and-trackers.md)
- [Rencontres de combat (Roleplay)](combat-encounters.md)
- [Narrative Director et Secret Plot](narrative-director.md)
- [Roleplay : jouer avec un ensemble de règles](rulesets.md)
- [Scènes : créer une branche d'un roleplay](scenes.md)
- [Sprites de personnage](../characters/sprites.md)
- [Connecter un chat Conversation à un chat Roleplay ou Game](../chats/connected-chats.md)
- [Macros](../prompts/macros.md)
