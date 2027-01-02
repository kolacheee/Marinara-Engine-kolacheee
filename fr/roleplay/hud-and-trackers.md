# HUD et trackers en Roleplay

Le HUD (heads-up display, affichage tête haute) montre en direct les détails de l'histoire dans un chat Roleplay : l'heure, la météo, qui est présent, tes caractéristiques, tes objets et tes quêtes. Tu peux corriger n'importe quelle valeur à la main, verrouiller une valeur pour que l'IA arrête de la changer, et relancer un tracker à la demande.

Les valeurs viennent des agents trackers. Un agent est une aide qui tourne en parallèle des réponses. Un agent tracker observe l'histoire et met à jour une partie du HUD après chaque message. Un widget n'apparaît que si son agent est activé pour le chat, ou un [agent personnalisé](../agents/custom-agents.md) qui met à jour le même tracker.

## Activer le HUD

Les agents trackers sont téléchargeables : une nouvelle installation n'en contient donc pas encore.

Le moyen le plus rapide est **Ajouter un HUD de base**. Ce bouton se trouve dans le panneau des trackers vide et dans **Réglages du chat → Agents**, sous **Activer les agents**. Il active **World State** et **Character Tracker** pour le chat : le lieu, l'heure, la météo et les personnes présentes. S'ils ne sont pas encore installés, Marinara te demande confirmation avant de les télécharger. Le HUD se remplit après la prochaine réponse.

Pour choisir toi-même les agents :

1. Télécharge les agents une seule fois : ouvre **Bibliothèque → Agents**, trouve **World State** (et ceux que tu veux parmi **Persona Stats**, **Character Tracker** ou **Quest Tracker**) et installe-le. Dans les réglages du chat, le bouton **Parcourir les agents** sous **Agents** ouvre le même endroit.
2. Ouvre **Réglages du chat** (en haut à droite).
3. Va dans **Agents** et active **Activer les agents**. Dans la vue **Rapides**, l'interrupteur **Agents** fait la même chose.
4. Ajoute les agents depuis les listes sous l'interrupteur. Pour un HUD de base, ajoute d'abord **World State**.
5. Envoie un message.

Après la réponse, le tracker apparaît : dans le **Panneau des trackers** ou la fenêtre **Trackers** (voir plus bas). Le tableau des widgets indique quel agent alimente quel widget.

Pour retrouver les interrupteurs plus tard, saisis "tracker" dans **Trouver un réglage** en haut des réglages du chat, ou appuie sur **Ctrl+K** (**⌘K** sur Mac) depuis n'importe où.

Si ça n'a pas marché : sans agent tracker activé, le panneau des trackers affiche "Aucun tracker dans ce chat pour le moment." Son bouton **Configurer les trackers** ouvre **Réglages du chat** à la section **Agents**. Vérifie que **Activer les agents** est activé et qu'au moins un agent tracker a été ajouté.

## Où le HUD apparaît

L'interrupteur **Panneau des trackers** détermine où les trackers s'affichent. Il se trouve à trois endroits dans **Réglages du chat**, et les trois correspondent au même interrupteur :

- le bouton en forme de dé dans la barre de titre des réglages du chat (ancrés ou flottants),
- l'interrupteur **Panneau des trackers** dans la vue **Rapides**, à côté de **Agents** et **Traduire**,
- la ligne **Panneau des trackers** en haut de **Agents → Contrôle des trackers**.

Sur téléphone ou tablette tenue à la verticale, une fine bande de scène sous la barre supérieure indique où et quand la scène se déroule et qui est présent, que le panneau des trackers soit activé ou non. Touche-la pour ouvrir le volet des trackers. Ce volet recouvre le chat comme une boîte de dialogue : fais glisser sa poignée vers le haut pour l'afficher en plein écran, et touche en dehors, appuie sur **Esc** ou touche **X** pour le fermer.

Sur ordinateur (et sur un iPad tenu à l'horizontale) :

- Quand le panneau des trackers est activé, c'est un panneau latéral à côté de tes messages. Voir [Le panneau des trackers](#the-tracker-panel).
- Quand le panneau des trackers est désactivé, les trackers sont dans la fenêtre déplaçable **Trackers**. Voir [La fenêtre Trackers](#the-trackers-window).

Dans la disposition classique sur téléphone, les trackers sont plutôt les boutons déplaçables **World State** et **Joueur et tracker**. Appuie sur l'un d'eux pour ouvrir son panneau, et sur **X** pour le fermer. Dès que World State a des détails, son bouton affiche une petite bannière avec le lieu, le jour, l'heure, la météo et la température. Fais glisser les boutons où tu veux. Ton chat mémorise l'endroit où tu les as placés. Ils suivent ton **Style des widgets du chat** dans **Paramètres → Apparence → Boutons et fenêtres du chat**.

Une valeur qu'aucun tracker n'a encore renseignée affiche **Pas encore défini**. Clique dessus pour en saisir une toi-même.

<a id="the-hud-widgets"></a>

## Les widgets du HUD

| Widget | Agent requis | Contenu affiché |
| --- | --- | --- |
| **World State** | World State | Le lieu, la date, l'heure, la météo, la température et tes champs de monde personnalisés |
| **Persona Stats** | Persona Stats | Les barres d'état de ton persona et une ligne de statut, plus des réserves de RPG, une tenue et des champs personnalisés quand ils sont activés |
| **Personnages présents** | Character Tracker | Qui est dans la scène, avec l'humeur, l'apparence et les champs personnalisés |
| **Inventory** | Persona Stats | Les objets que tu transportes, avec leurs quantités |
| **Inventory Tracker** | Inventory Tracker | Des listes séparées pour les monnaies, l'équipement porté et les objets transportés |
| **Quêtes actives** | Quest Tracker | Ton objectif actuel |
| **Custom Tracker** | Custom Tracker | Tes propres champs nommés, comme des compteurs ou une monnaie |

Le widget **Inventaire** range les entrées en trois groupes, **Devises**, **Équipé** et **Inventaire**, et ne liste jamais deux fois l'équipement porté.

Chaque entrée est une petite pastille. Une quantité ne s'affiche sous la forme `×4` que si elle dépasse un. Pour changer une quantité qui vaut un, active le mode ajout ou le mode verrouillage : les deux font apparaître le contrôle de quantité sur chaque entrée. Le mode ajout correspond à **Ajouter** sous **Modifier les trackers** derrière l'icône de curseurs dans l'en-tête du panneau des trackers, ou à **Modifier les trackers** (le crayon) sur l'inventaire dans la fenêtre Trackers. Le [mode verrouillage](#lock-mode) est expliqué plus bas.

Un [agent personnalisé](../agents/custom-agents.md#what-a-tracker-agent-may-return) peut afficher un widget sans l'agent du tableau. Son **Type de résultat** décide duquel. **État du jeu** affiche **World State**. **Persona Stats**, **Character Tracker**, **Inventory Tracker** et **Custom Tracker** affichent le widget de l'agent du même nom.

Une section que tu replies dans la fenêtre Trackers affiche un petit aperçu : **Inventaire** indique le nombre d'entrées, et **Personnalisé** affiche ses champs un par un.

## Modifier une valeur de tracker

Tous les champs sont modifiables : tu peux donc corriger une valeur sur laquelle l'IA s'est trompée. Ta modification est enregistrée tout de suite. La réponse suivante part de ta valeur corrigée, y compris quand tu régénères la réponse que tu as corrigée ou que tu en demandes un swipe (une réponse alternative).

1. Ouvre le tracker : appuie sur son bouton sur téléphone, ou ouvre sa section dans le panneau des trackers ou la fenêtre Trackers sur ordinateur.
2. Clique sur la valeur et tape la nouvelle. Sur téléphone, appuie deux fois sur la valeur dans **Joueur et tracker**.
3. Pour un texte long, clique sur **Expand editor** (agrandir l'éditeur, les deux flèches au-dessus du champ) et écris dans un grand éditeur. Sur téléphone, il remplit l'écran. Ferme-le pour enregistrer.

**Expand editor** apparaît pendant que tu modifies un texte comme **Look**, **Outfit**, **Thinks**, une valeur de monde, un champ personnalisé ou une quête. Quand le champ n'a qu'une ligne, un texte avec des retours à la ligne s'ouvre tout de suite dans le grand éditeur. Si une réponse change le champ pendant que l'éditeur est ouvert, le texte que tu as tapé est gardé à la fermeture, ou celui de la réponse si tu n'as rien tapé. Quand une réponse reformule ou supprime l'objectif de quête que tu modifies, l'éditeur se ferme sans enregistrer. Un tracker détaché dans sa propre fenêtre de navigateur n'a pas de bouton **Expand editor**.

- **World State** : **Lieu**, **Date**, **Heure**, **Météo**, **Température** et les champs de monde personnalisés. Pour choisir la date dans un calendrier, clique sur l'icône de calendrier à côté, choisis un jour et clique sur **Définir la date**. Marinara l'enregistre en anglais avec son jour de la semaine, par exemple "Wednesday, October 14, 2026".
- **Persona Stats** : une ligne **Status**, et des barres nommées avec une valeur actuelle et une valeur maximale. Ajoute ou supprime des barres. Une barre avec des [plages sur la fiche du persona](../characters/colors-and-stats.md#say-what-a-status-bar-means) affiche aussi le nom de sa plage actuelle. Une barre avec son propre minimum affiche ses deux extrémités, et sa valeur reste entre les deux. Si les **Persona fields** (champs du persona) correspondants sont activés dans l'agent, une ligne **Outfit**, tes champs personnalisés et tes réserves de RPG, comme les HP et les MP, s'affichent aussi sous les barres. Modifie-les et verrouille-les comme les barres. Les réserves viennent du persona et les noms des champs personnalisés, des réglages de l'agent.
- **Personnages présents** : ajoute ou supprime des personnages. Modifie pour chacun l'emoji, le nom, **Humeur**, **Apparence**, **Tenue**, **Pensées** (les pensées privées) et les champs personnalisés. Tu peux téléverser un avatar pour chacun. Dans le panneau des trackers et la fenêtre Trackers, le bouton en forme d'étincelles active ou désactive les avatars automatiques.
- **Inventaire** : ajoute ou supprime des entrées sous **Devises**, **Équipé** et **Inventaire**. Modifie les noms et les quantités. Pour déplacer un objet vers un autre groupe, retire-le et ajoute-le dans cet autre groupe.
- **Quêtes actives** : ajoute ou supprime des quêtes. Chaque quête a des objectifs avec des cases à cocher.
- **Personnalisé** : ajoute, supprime ou modifie les champs de nom et de valeur.

Pour corriger beaucoup de valeurs d'un coup, utilise le [State Editor](#the-state-editor).

<a id="lock-mode"></a>

## Le mode verrouillage

Les agents trackers écrasent les valeurs du HUD après chaque tour. Le mode verrouillage te permet de protéger une valeur. Quand un champ est verrouillé, l'exécution automatique suivante n'y touche pas. Utilise-le quand l'IA remplace sans cesse une valeur par une valeur fausse.

1. Ouvre le tracker.
2. Clique sur l'interrupteur de verrouillage près du haut du tracker (infobulle **Activer le mode verrouillage**). Dans le panneau des trackers, cet interrupteur se trouve derrière l'icône de curseurs de l'en-tête. Un petit bouton de verrouillage apparaît à côté de chaque valeur modifiable.
3. Clique sur le bouton de verrouillage à côté de la valeur (infobulle **Lock field**). Les champs verrouillés sont signalés.

Pour déverrouiller, clique de nouveau sur le même bouton (**Unlock field**). Pour quitter le mode verrouillage, clique de nouveau sur l'interrupteur du haut (**Exit lock mode**). Le mode verrouillage est partagé par tout le HUD : l'activer dans un tracker fait apparaître les boutons de verrouillage partout.

Sur téléphone ou tablette à la verticale, le tracker n'a pas d'interrupteur de verrouillage. Touche le bandeau de scène pour ouvrir le volet des trackers, touche **Modifier les trackers** (le crayon), puis **Verrouiller** dans la barre d'outils (**Masquer**, **Verrouiller**, **Ajouter**, **Supprimer**). Touche le cadenas d'une valeur pour la verrouiller, puis **Terminé** quand tu as fini. Le panneau des trackers sur ordinateur propose le même parcours **Modifier les trackers** → **Verrouiller**.

Les verrous valent aussi pour les [agents personnalisés](../agents/custom-agents.md#what-a-tracker-agent-may-return) qui modifient des trackers.

Le tracker liste peut-être déjà quelqu'un comme personnage secondaire. Si tu ajoutes ensuite au chat une fiche de personnage pour lui, la prochaine exécution du tracker relie son entrée à cette fiche et conserve les verrouillages et les champs masqués de l'entrée. La fiche garde son propre portrait. Un nom plus court est relié à la fiche quand elle l'indique dans **Other names** (autres noms), et le tracker continue d'afficher le nom utilisé dans le récit.

## Relancer un tracker

Pour mettre à jour un tracker tout de suite au lieu d'attendre le message suivant, clique sur le bouton en forme de flèche circulaire à l'intérieur. Il relance seulement ce tracker sur le dernier tour. L'infobulle nomme le tracker, par exemple **Re-run world state tracker only**. Un tracker que seul un agent personnalisé met à jour n'a pas ce bouton.

Pour qu'un tracker ne s'exécute que quand tu le demandes, ouvre **Réglages du chat → Agents → Contrôle des trackers** et active le tracker sous **Planification individuelle des trackers**. Un tracker manuel ne s'exécute pas après chaque réponse.

Tant qu'au moins un tracker est manuel, un bouton d'actualisation apparaît : en haut du chat sur téléphone, et à côté du titre de la fenêtre Trackers sur ordinateur. Clique dessus pour lancer les trackers manuels sur le tour actuel.

**Activité des agents** est l'endroit où relancer tous les trackers, réessayer les agents en échec et utiliser **Effacer les trackers**. Voir [Agent activity](getting-started.md#agent-activity).

> **Avertissement :** **Effacer les trackers** efface tout l'état du monde suivi pour le chat, et c'est irréversible.

## Remplir les trackers à partir d'anciens messages

Les trackers ne lisent que les derniers messages. Si tu en actives un dans un long chat, ou si tu ajoutes une barre ou un champ personnalisé, utilise **Rattraper les trackers** pour qu'il lise les messages qu'il a manqués.

Avant de commencer : active les trackers pour ce chat. Un rattrapage envoie beaucoup de requêtes au modèle, regarde donc d'abord le nombre indiqué dans la fenêtre.

1. Ouvre [Agent activity](getting-started.md#agent-activity) et clique sur **Rattraper les trackers**, sous **Relancer les trackers**.
2. Sous **Trackers**, décoche la case de chaque tracker qui ne doit pas s'exécuter.
3. Sous **Messages**, choisis **Whole chat** (tout le chat), ou **Last messages** (derniers messages) et un nombre. Tout le chat commence au message que tu as marqué avec **Mark as new start** (marquer comme nouveau début), s'il y en a un. Les messages masqués à l'IA sont laissés de côté.
4. Règle **Messages per step** (messages par étape). Les trackers lisent ce nombre de messages à la fois, du plus ancien au plus récent.
5. Vérifie la ligne du bas, par exemple "12 steps, about 12 requests." (12 étapes, environ 12 requêtes), puis clique sur **Lancer le rattrapage**.

La fenêtre indique quels messages les trackers sont en train de lire. Tu peux la fermer et continuer à lire le chat, mais tu ne peux pas envoyer de message avant la fin du rattrapage. Pour la revoir, clique sur **Afficher la progression** dans Agent activity. À la fin, un message te prévient et les trackers affichent les nouvelles valeurs, enregistrées sur la dernière réponse.

- **Keep values that are already filled in** (garder les valeurs déjà remplies ; activé par défaut) : remplit seulement ce qui est vide ou encore à sa valeur de départ. Désactive cette option pour remplacer les valeurs actuelles. Les [champs verrouillés](#lock-mode) gardent leur valeur dans les deux cas.
- **Messages per step** : de 5 à 100, 20 par défaut. Moins de messages par étape permet de relever plus de détails et convient aux modèles dont la fenêtre de contexte (la quantité de texte qu'un modèle peut lire en une fois) est petite. Plus de messages par étape demande moins de requêtes.

Rien n'est enregistré avant la fin. Si tu cliques sur **Stop** (arrêter), si tu fermes Marinara ou si une étape échoue deux fois, les trackers restent comme ils étaient.

Si ça n'a pas fonctionné : l'erreur indique les messages que les trackers n'ont pas pu lire. Recommence avec moins de **Messages per step**, ou utilise un modèle avec une plus grande fenêtre de contexte pour les agents trackers.

<a id="the-trackers-window"></a>

## La fenêtre Trackers

Sur ordinateur, les trackers utilisent la fenêtre **Trackers** quand le panneau des trackers est désactivé. Quand tes messages gardent au moins 560 pixels à côté, elle s'ouvre ancrée dans une colonne à leur gauche, sans rien recouvrir (sur un iPad tenu à l'horizontale aussi). Voir [Ancrer des fenêtres à côté du chat](../chats/chat-settings.md#docking-windows-beside-the-chat). Avec moins de place, par exemple quand la barre latérale et Réglages du chat sont tous deux ouverts sur un petit écran, elle flotte : à gauche si elle tient à côté des messages, sinon sous forme d'un petit bouton **Trackers** en haut à gauche du chat. Clique sur le bouton pour l'ouvrir. Une fois que tu en refais une fenêtre (**Rétablir en fenêtre**, ou en éloignant son onglet par glisser-déposer), elle s'ouvre ensuite comme fenêtre flottante jusqu'à ce que tu l'ancres à nouveau. Un chat avec une disposition enregistrée garde ton agencement.

Déplace la fenêtre par sa barre de titre et redimensionne-la par ses bords. Sa barre de titre contient **⋯** et **Fermer**. **⋯** ouvre un menu avec :

- **Épingler la fenêtre** : la garde ouverte quand tu cliques ailleurs. Elle commence épinglée.
- **Verrouiller la fenêtre** : l'empêche d'être déplacée ou redimensionnée, et fixe son bouton en place. Le bouton ouvre toujours la fenêtre.
- **Ancrer à gauche** et **Ancrer à droite** : voir [Ancrer des fenêtres à côté du chat](../chats/chat-settings.md#docking-windows-beside-the-chat).

**Fermer** la réduit au bouton déplaçable **Trackers**.

**Reset view** (réinitialiser la vue) dans Chat Settings efface l'agencement enregistré. Marinara affiche ensuite la fenêtre ou le bouton, selon la place disponible.

Chaque tracker a une section repliable. Clique sur son en-tête pour la réduire à un petit aperçu, puis à nouveau pour l'ouvrir. Marinara mémorise celles que tu as repliées. L'en-tête de la section contient le nom du tracker et ses propres boutons : relancer, verrouiller et, pour **Personnages présents** et **Inventory Tracker**, **Modifier les trackers** (le crayon). Dans la fenêtre propre à un tracker sur ordinateur ou sur un iPad tenu à l'horizontale, ce sont des lignes de son menu **⋯**, chacune avec son nom. **Modifier les trackers** affiche les boutons d'ajout et de suppression, ainsi que les champs **Description** et **Emplacement** de chaque entrée de l'inventaire ; clique sur **Terminé** pour les masquer à nouveau.

Pour donner à un tracker sa propre fenêtre, clique sur le bouton de détachement à côté de sa flèche, ou fais glisser son titre hors de la fenêtre Trackers. La nouvelle fenêtre n'est pas épinglée au départ. Épingle-la pour la garder ouverte. Son menu **⋯** contient les boutons du tracker (y compris le [mode verrouillage](#lock-mode)), **Ouvrir dans l'éditeur d'état**, **Remettre dans Trackers**, les choix d'ancrage, **Épingler la fenêtre** et **Verrouiller la fenêtre**. **X** la réduit à un petit bouton portant l'icône du tracker. **World State**, lui, se réduit plutôt en bannière, avec le même lieu, la même date, la même heure, la même météo et la même température que sur téléphone : tu peux donc la faire glisser où tu veux, par exemple en haut au centre du chat. Survole une icône de la bannière pour voir sa valeur. Pour la ranger, clique sur **⋯**, puis sur **Remettre dans Trackers**, ou fais-la glisser sur la fenêtre Trackers. La fenêtre propre à un tracker a la même hauteur que lui et grandit ou rétrécit avec lui, jusqu'à ce que tu redimensionnes toi-même la fenêtre. Plus la fenêtre ou la colonne ancrée d'un tracker est large, plus son texte et ses icônes sont grands. Chaque chat mémorise quels trackers sont détachés et où. Quand tous les trackers sont détachés, la fenêtre Trackers l'indique.

<a id="the-tracker-panel"></a>

## Le panneau des trackers

Le **Panneau des trackers** est un panneau latéral plus grand, avec les mêmes données. Il affiche aussi les portraits et les pensées des personnages.

1. Ouvre **Réglages du chat**.
2. Clique sur le bouton **Panneau des trackers** (le dé) dans sa barre de titre, ou active l'interrupteur **Panneau des trackers** dans la vue **Rapides**. Le dé reste mis en évidence tant que le panneau est activé.
3. Clique à nouveau dessus pour masquer le panneau. Sur ordinateur, les trackers s'affichent alors dans la fenêtre Trackers.

Sur ordinateur, le panneau s'ancre à gauche ou à droite du chat et tient à côté de tes messages, jusqu'à la largeur définie par **Taille sur ordinateur**. Son en-tête propose **Modifier les trackers** (le crayon), **Options d'affichage** (les curseurs) et **Fermer le panneau de tracker** (**X**). Un panneau fermé se replie en un onglet **Panneau des trackers** sur le même bord ; clique sur l'onglet pour le rouvrir. Quand la fenêtre est trop étroite pour les deux, par exemple quand la barre latérale est ouverte, tes messages et la zone de saisie se rétrécissent un peu. Dans une fenêtre très large (environ 2 400 pixels et plus, comme sur un écran ultralarge), le panneau forme une colonne sur toute la hauteur juste à côté de tes messages, au lieu de rester au bord de l'écran. Tes messages se décalent pour lui faire de la place : les deux restent ainsi ensemble au milieu. Sur un iPad tenu à l'horizontale, il n'y a pas de place à côté des messages : le panneau s'ouvre donc par-dessus le bord du chat avec une largeur lisible. Le bandeau de scène sous la barre supérieure l'ouvre et le ferme à la place de l'onglet latéral, comme sur une tablette à la verticale, et **X** le ferme aussi. Dans un chat qui affiche la fenêtre Trackers, le premier appui sur le bandeau fait passer ce chat au panneau. Sur ordinateur, si le panneau devient très étroit, il se transforme en une fine colonne de tuiles : le lieu, l'heure et la météo de la scène, un portrait de chaque personnage avec son humeur, et l'activité des agents. Clique sur une tuile pour élargir le panneau par-dessus le chat au niveau de ce tracker ; clique en dehors ou appuie sur **Esc** pour le réduire de nouveau. **Modifier les trackers** l'élargit aussi jusqu'à ce que tu cliques sur **Terminé**. Pendant la modification, une poignée apparaît sur le bord mobile du panneau : fais-la glisser pour élargir ou rétrécir le panneau, qui se cale sur **Compact**, **Standard** ou **Étendu** (la même **Taille sur ordinateur** que dans Options d'affichage) quand tu relâches. Quand la poignée a le focus, les flèches gauche et droite passent d'une taille à l'autre. Hors du mode de modification, le bord n'a pas de poignée, ce qui évite les redimensionnements accidentels. Sur téléphone ou tablette tenue à la verticale, chaque chat Roleplay avec des trackers les affiche de la même façon, quel que soit le choix sur ordinateur : une bande de scène sous la barre supérieure avec le lieu, l'heure, la météo et les visages des personnes présentes. Touche-la pour ouvrir le volet des trackers, et touche-la de nouveau pour le fermer. Le réglage du panneau des trackers et le choix entre panneau et fenêtre pour le chat ne changent que la vue sur ordinateur. Tant que le panneau ou un autre écran recouvre le chat, les boutons déplaçables du chat sont masqués, puis ils reviennent aux mêmes endroits.

### Options d'affichage

**Options d'affichage** (les curseurs dans l'en-tête du panneau) propose :

- **Ancrer à** : **Gauche** ou **Droite** du chat.
- **Taille** : **Compact**, **Standard** ou **Étendu**.
- **Afficher les statistiques en** : **Barres** ou **Jauges**.
- **Ouvrir dans sa propre fenêtre** déplace le panneau dans une fenêtre du navigateur que tu peux placer où tu veux. Dans cette fenêtre, la même ligne indique **Ré-ancrer dans Marinara**.
- **Modifier les données brutes des trackers** ouvre les trackers du chat dans le State Editor.
- **Réglages du panneau de tracker** ouvre les réglages du panneau dans **Paramètres**.
- **Fonctionnement du panneau de tracker** affiche une courte explication.

### Personnaliser les champs des trackers

Clique sur **Modifier les trackers** (le crayon) dans l'en-tête du panneau. L'en-tête devient une barre de modification avec quatre outils et une ligne qui explique celui que tu as choisi. Clique sur **Terminé** quand tu as fini.

- **Ajouter** : la section World gagne **Add world field** (ajouter un champ de monde), et la carte de chaque personnage présent gagne **Add custom field** (ajouter un champ personnalisé). Les noms des champs restent visibles en mode normal.
- **Supprimer** : retire des champs de monde ou de personnage personnalisés. Retirer un champ retire aussi ses verrouillages.
- **Verrouiller** : les champs personnalisés se verrouillent de la même façon que les champs intégrés.
- **Masquer** : choisis **Humeur**, **Apparence**, **Tenue** ou **Pensées** sur la carte d'un personnage. Un champ masqué disparaît du panneau des trackers et du HUD, est vidé et reste verrouillé, pour que les agents ne le remplissent pas de nouveau. Choisis de nouveau **Masquer** pour l'afficher de nouveau, sous forme de champ vide. Pour empêcher le tracker de renseigner un champ pour tous les personnages dans tous les chats, désactive-le sous **Champs des personnages** dans les réglages de [Character Tracker](../agents/built-in-agents.md#character-tracker).

Les agents mettent à jour les valeurs de tes champs personnalisés. Un agent peut aussi supprimer un champ de monde ou un champ **Custom Tracker** en le nommant sous `removed` dans sa réponse. Pour garder un champ, [verrouille-le](#lock-mode).

<a id="bring-card-changes-into-a-chat"></a>

### Reporter les changements d'une carte dans un chat

Un chat garde ses propres barres et champs personnalisés. Si tu en ajoutes sur une carte, ou si tu changes le maximum ou la couleur d'une barre, un chat déjà commencé reste comme il était. **Sync from card** (synchroniser depuis la carte) le met à jour, sans rien envoyer à un modèle.

1. Ouvre **Options d'affichage** (les curseurs) dans l'en-tête du panneau des trackers, ou dans le volet des trackers sur un téléphone.
2. Clique sur **Synchroniser depuis la fiche**. Un message indique ce qui a été ajouté ou mis à jour.

Le [State Editor](#the-state-editor) a le même bouton. Il n'apparaît que si l'agent **Persona Stats** ou **Character Tracker** est activé dans le chat.

- **Barres du persona** : ajoute les barres que le chat n'a pas, et prend sur la carte le maximum et la couleur des autres. Une valeur au-dessus du nouveau maximum descend jusqu'à lui, et une valeur sous le nouveau minimum remonte jusqu'à lui. Une valeur ou un maximum verrouillé ne change pas.
- **Champs personnalisés du persona** : ajoute ceux qui manquent, depuis la carte et les réglages de l'agent **Persona Stats**.
- **Personnages de la scène** : ajoute les champs personnalisés que leur carte a et qu'ils n'ont pas.

Les valeurs actuelles restent, tout comme les barres et les champs que seul le chat possède.

### Créer un nouveau portrait

La grande fiche d'un personnage peut créer un portrait une fois Character Tracker relié à une connexion d'images. Sur une fiche compacte, clique sur **Mettre en avant la fiche du personnage** pour ouvrir la grande. La fenêtre Trackers montre toujours les grandes fiches. Tous les boutons d'image se trouvent dans le menu **⋯** en haut à droite du portrait (survole le portrait pour le voir ; sur écran tactile, il reste visible). Choisis **Créer un nouveau portrait à partir de l'apparence**, ou **Créer un nouveau portrait à partir de l'apparence et de la tenue** pour utiliser **Apparence** et **Tenue** ; cette option ne s'affiche que si le personnage a une tenue. **Changer l'illustration du tracker** permet plutôt de choisir une image (voir [Choisir toi-même une image](#choose-a-picture-yourself)). Pour les fiches de personnage, cela enregistre un portrait pour la scène actuelle seulement, sans remplacer l'avatar de la fiche, et **Rétablir le portrait de la carte** dans le même menu revient au portrait de la fiche. Le même menu permet de zoomer, dézoomer et réinitialiser la vue du portrait ; fais glisser l'image elle-même pour déplacer son cadrage. L'ancien portrait reste jusqu'à ce que le nouveau soit prêt (le ⋯ tourne pendant ce temps) ; en cas d'échec, tu gardes l'ancien. Les personnages affichés avec un sprite d'expression masquent ces options jusqu'à désactivation de **Utiliser les sprites d'expression pour les portraits des trackers** ou absence de sprite correspondant.

Active **Réécrire les prompts de portraits avec l'IA** dans Character Tracker pour que le modèle d’Illustrator combine **Apparence**, **Humeur** et le haut de **Tenue** en un prompt de portrait, avec un champ modifiable pour ajuster les instructions.

<a id="choose-a-picture-yourself"></a>

### Choisir toi-même une image

Utilise cette option si tu as déjà une image du personnage, par exemple dans son entrée de lorebook.

1. Clique sur l'image ronde du personnage sur une fiche compacte, ou ouvre le menu **⋯** du portrait d'une grande fiche et choisis **Changer l'illustration du tracker**.
2. Choisis la provenance de l'image :
   - **Lorebook** montre les images des entrées des lorebooks utilisés par ce chat. Les entrées qui portent le nom du personnage apparaissent en premier.
   - **Galerie** montre les images du chat, ainsi que les galeries et les sprites de ses personnages et de son persona.
   - **Upload from this device** ouvre tes fichiers.
3. Clique sur une image. Elle remplace celle du personnage dans le tracker.

Marinara enregistre une copie, tu peux donc supprimer l'original plus tard. Pour les fiches de personnage, l'image ne s'applique qu'à la scène actuelle, et **Revert to card portrait** ramène celui de la fiche.

Quand un personnage est affiché avec un sprite d'expression, la grande fiche ne propose pas **Changer l'illustration du tracker** et ne montre pas l'image choisie. Désactive **Utiliser les sprites d'expression pour les portraits des trackers** pour l'y voir.

### Réglages du panneau des trackers

Ouvre **Paramètres → Roleplay** et trouve la section **Panneau des trackers**.

| Réglage | Ce qu'il fait |
| --- | --- |
| **Panneau des trackers** | Active ou désactive le panneau, comme le bouton en forme de dé. Activé par défaut. Quand il est activé, l'étiquette indique "Shown in the Roleplay HUD". |
| **Ancrer le Panneau des trackers au bord** | Place le panneau contre le bord de l'écran et empêche les contrôles du chat voisins de le chevaucher. |
| **Utiliser les sprites d'expression pour les portraits des trackers** | Utilise le sprite d'expression actuel d'un personnage au lieu du simple avatar, quand il en existe un. Voir [Sprites de personnage](../characters/sprites.md). |
| **Panel background** (arrière-plan du panneau) | Une couleur ou un dégradé pour le panneau. |
| **Desktop size** | La largeur du panneau : **Compact**, **Standard** ou **Expanded**. |
| **Thought display mode** (mode d'affichage des pensées) | **Docked** ouvre les pensées dans la carte du personnage. **Floating** les ouvre dans une bulle à côté du portrait. |
| **Toujours afficher les pensées ancrées** | Avec **Ancré**, garde visible la pensée de chaque personnage mis en avant, au lieu de la cacher derrière un bouton. |
| **Stat display mode** (mode d'affichage des caractéristiques) | Affiche les caractéristiques sous forme de barres ou de jauges circulaires. |
| **Temperature unit** (unité de température) | **°C** (par défaut) ou **°F**. Cela ne change que l'affichage, pas la valeur enregistrée. |

<a id="the-state-editor"></a>

## L'éditeur d'état

Le **Éditeur d'état** affiche toutes les valeurs des trackers du tour en cours dans une seule fenêtre, pour que tu puisses retrouver une valeur et la corriger sans ouvrir chaque tracker. Il fonctionne aussi sur téléphone.

Ouvre-le depuis l'un de ces endroits :

- **Options d'affichage** (les curseurs) dans l'en-tête du panneau des trackers, puis **Modifier les données brutes des trackers**.
- Le bouton **{ }** dans la barre de titre de la fenêtre **Trackers**, ou d'un tracker que tu as détaché.
- Sur téléphone, **Options d'affichage** dans le volet des trackers, ou, dans la disposition classique, le bouton **{ }** dans les panneaux **World State** et **Joueur et tracker**.
- Le lien **Ouvrir dans l'éditeur d'état** sous **Données des trackers** dans **Agent Suite**.

Il s'ouvre sur la section du tracker d'où tu viens. World State s'ouvre sur **Scene**, par exemple.

- **Ligne du tour** : sous le champ de recherche. Elle nomme le message et le swipe que tu modifies, par exemple "Editing message #12 · swipe 2 of 3". **Latest** (le plus récent) marque le tour le plus récent. Chaque swipe a son propre état : change donc de swipe d'abord pour en modifier un autre.
- **Sections** : **Scène**, **Personnages présents**, **Persona Stats**, **Inventory Tracker**, **Champs du tracker personnalisé** et **Quêtes actives**. Sur téléphone, ce sont des pastilles au-dessus de l'éditeur. Un point signale une section modifiée. **Persona Stats** affiche aussi les champs désactivés dans les réglages de l'agent.
- **Sync from card** : apporte dans ce tour les nouvelles barres et les nouveaux champs personnalisés des cartes. Voir [Reporter les changements d'une carte dans un chat](#bring-card-changes-into-a-chat).
- **Recherche** : tape une clé ou une valeur, comme `mood`. Clique sur un résultat pour y aller directement.
- **Fields** (champs) : chaque section s'ouvre en **Fields**, avec des champs pour le texte, les nombres et les valeurs activé/désactivé.
- **No value** (aucune valeur) : un champ vide propose un choix entre **Text** (texte), **Number** (nombre) ou **On/off** (activé/désactivé).
- **Add item** (ajouter un élément) : ajoute une entrée, en copiant celle du dessus.
- **Add** (ajouter) : ajoute un champ nommé à une section, à une carte vide ou aux champs personnalisés d'un personnage.
- **×** : retire une entrée, ou vide une valeur.
- **JSON** : modifie les données brutes. **Format** (mettre en forme) les remet en ordre. Une section au JSON invalide ne peut pas être enregistrée tant que tu ne l'as pas corrigée.
- **Revert** (annuler) : défait tes changements dans une section.

Tu ne peux pas ajouter ici de nouvelles cartes de personnage ou de quête, car c'est l'histoire qui les crée. Tu peux modifier les listes qu'elles contiennent, comme les caractéristiques d'un personnage.

Pour enregistrer :

1. Clique sur **Review changes** (relire les changements) pour voir chaque changement, ligne par ligne.
2. Clique sur **Save changes** (enregistrer les changements). Cela écrit toutes les sections d'un coup dans le tour que tu modifiais.

Tant que tu n'as pas enregistré, tes modifications restent dans la fenêtre. Si tu fermes la fenêtre, Marinara demande confirmation avant de les jeter.

Si ça n'a pas marché : si l'histoire a avancé pendant que tu modifiais, l'éditeur n'écrase pas les nouvelles valeurs. Une nouvelle réponse ou un nouveau swipe, ou une mise à jour d'un tracker sur une section que tu as changée, fait refuser l'enregistrement avec un bouton **Reload** (recharger). **Reload** affiche l'état le plus récent et abandonne tes brouillons.

## Guides associés

- [Référence des agents téléchargeables](../agents/built-in-agents.md)
- [Agents : des aides IA pour tes chats](../agents/agents-overview.md)
- [Couleurs des personnages et Caractéristiques de Roleplay](../characters/colors-and-stats.md) : l'onglet **Stats** (caractéristiques) définit les barres et les attributs avec lesquels un persona ou un personnage commence.
- [Mode Roleplay : premiers pas](getting-started.md)
- [Game Mode : les widgets du HUD](../game/hud-widgets.md)
