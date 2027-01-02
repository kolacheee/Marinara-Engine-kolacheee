# Réglages d'apparence

L'onglet **Appearance** (apparence) change l'aspect de Marinara : les couleurs, la taille du texte, l'espacement, les arrière-plans ainsi que les boutons et les fenêtres du chat. Les onglets **Conversation**, **Roleplay** et **Game** à côté règlent le style de chaque mode de chat.

Quatre sélecteurs changent l'apparence. La ligne sous **Thème** explique le rôle de chacun : **Style visuel** définit l'apparence de base, un **Thème CSS** change ensuite le style de toute l'application, **Style des widgets du chat** (**Boutons et fenêtres du chat**) change uniquement les boutons et les fenêtres du chat, et le **Thème** propre au chat dans **Réglages du chat** est prioritaire pour ce chat. Sur téléphone, touche **?** à côté de **Apparence** pour lire cette explication.

Tu cherches autre chose ?

- Une apparence toute faite ou ton propre thème : [Thèmes CSS personnalisés](custom-css-themes.md).
- Une autre police : [Polices personnalisées et Google Fonts](fonts.md).
- Une image d'arrière-plan pour le chat : [Bibliothèque d'arrière-plans](chat-backgrounds.md).
- L'apparence propre à un personnage dans le chat : [Guide du thème CSS de fiche](card-css-theming.md).

## Ouvrir les réglages d'apparence

1. Ouvre **Library → Settings** (Bibliothèque → Paramètres).
2. Clique sur l'onglet **Appearance**.
3. Clique sur le nom d'une section dans la rangée sous les onglets pour y accéder directement, ou fais défiler la page.

Sur téléphone, **Paramètres → Apparence** présente une liste des sections. Touche une section pour l'ouvrir. **Disposition** n'apparaît sur téléphone ou tablette que dans l'application Android.

| Onglet | Sections |
| --- | --- |
| **Apparence** | **Thème**, **Thèmes CSS**, **Polices et taille du texte**, **Accessibilité**, **Couleurs du texte**, **Disposition**, **Effets**, **Arrière-plans**, **Boutons et fenêtres du chat** |
| **Conversation** | **Disposition Conversation**, **Emplois du temps et fuseau horaire**, **Arrière-plan Conversation** |
| **Roleplay** | **Panneau des trackers**, **Messages Roleplay**, **Avatars**, **Roman visuel** |
| **Game** | **Texte du jeu**, **Illustrations du jeu**, **Ressources du jeu** |

Pour repartir de zéro, clique sur **Réinitialiser l'apparence** en bas de **Thème**. Ce bouton ramène l'apparence aux valeurs par défaut de Marinara, efface l'arrière-plan du chat en cours et désactive tout thème personnalisé.

Dans la disposition classique, ces sections se trouvent dans l'onglet **Appearance**, derrière quatre boutons : **App**, **Conversation**, **Roleplay** et **Game**.

## Thème

| Réglage | Rôle |
| --- | --- |
| **Style visuel** | Un menu déroulant, avec la description du style choisi en dessous. **Par défaut (Marinara)** utilise des tons prune et rose, sur un fond étoilé. **SillyTavern** est un rendu épuré et minimaliste, comme le SillyTavern d'origine. Ce choix ne change que l'apparence et n'a rien à voir avec l'import depuis SillyTavern. **Stage** reprend les tons prune, laiton et cramoisi de la nouvelle disposition. Un style modifie l'accent, les surfaces et les effets ; les couleurs des modes de chat (cyan pour Conversation, orange pour Roleplay, rose pour Game) restent les mêmes dans tous les styles, tout comme les widgets et les badges de l'accueil qui les reprennent. |
| **Nouvelle disposition** | Activé par défaut. Désactive-le pour revenir à la disposition classique. Ces guides décrivent d'abord la nouvelle disposition. |
| **Look on this device** (apparence sur cet appareil) | **Same as my other devices** (comme sur mes autres appareils, valeur par défaut) partage ton style visuel, tes couleurs, ta police et ton thème personnalisé avec tous tes appareils. **Only this device** (uniquement cet appareil) donne à cet appareil sa propre apparence, par exemple un thème clair sur ton téléphone et sombre sur ton ordinateur. |
| **Jeu de couleurs** | **Dark** (valeur par défaut), **Light**, **Follow system** ou **Follow time of day**, qui change selon l'horloge de cet appareil aux heures que tu choisis. |
| **Curseur de souris personnalisé** | Activé par défaut. Affiche le curseur aux couleurs d'accentuation de Marinara. Désactive-le pour retrouver le curseur du système, ou pour laisser un thème personnalisé le définir. |
| **Couleur d'accentuation** | Les boutons, les icônes actives, les contours de focus, les surbrillances et les bordures. Par défaut : **Dégradé Marinara**, un dégradé de rose, d'orange et de cyan. |
| **Pulsation de l'accent** | Éclaircit et assombrit doucement l'accentuation, ou fait défiler les couleurs d'un dégradé. Activé par défaut sur ordinateur et désactivé sur téléphone. |
| **Mode RGB** | Fait défiler l'accentuation dans une palette arc-en-ciel. La couleur enregistrée dans **Couleur d'accentuation** ne change pas. Désactivé par défaut. |
| **Tint menus with the accent color** | Désactivé par défaut. Applique un voile transparent de ta couleur d'accentuation sur chaque menu, liste et fenêtre contextuelle, sur téléphone aussi. Il suit **Pulsation de l'accent** et **Mode RGB** ; si aucun des deux n'est activé et que l'accent est un dégradé, il utilise sa couleur principale. |

**Couleur d'accentuation** accepte une couleur unie ou un dégradé, un fondu progressif entre deux couleurs ou plus. Clique sur **Rétablir la valeur par défaut** pour revenir à la valeur par défaut. L'arrière-plan de l'application suit le mode sombre ou clair, et un thème personnalisé peut définir le sien. Un seul des réglages **Pulsation de l'accent** et **Mode RGB** peut être activé à la fois.

### App icon

L'application de bureau et les applications pour téléphone peuvent afficher une autre icône. Ce réglage n'existe pas dans un navigateur, ni dans l'APK Termux.

1. Ouvre **Paramètres → Apparence → Thème**.
2. Sous **App icon** (icône de l'application), choisis l'une des sept icônes.

Pour revenir à l'icône habituelle, choisis **Default** (par défaut).

| Application | Ce qui affiche ton icône |
| --- | --- |
| Android | L'écran d'accueil et la liste des applications, quelques secondes après que tu as quitté l'application. |
| iPhone et iPad | L'écran d'accueil, tout de suite. Le système affiche un message à ce sujet. |
| Windows | La fenêtre, la barre des tâches et la zone de notification. Les raccourcis gardent l'icône par défaut. |
| macOS | Le Dock, tant que l'application est ouverte. |
| Linux | La fenêtre et la zone de notification. Le dock et le menu des applications peuvent garder l'icône par défaut. |

L'application garde ce choix sur l'appareil où tu l'as fait. Il n'est ni dans tes sauvegardes ni dans ton profil, et tes autres appareils gardent leur propre icône. Une mise à jour de l'application ne le change pas.

## Polices et taille du texte

- **Font** (police) choisit la police de l'application. Voir [Polices personnalisées et Google Fonts](fonts.md).
- **Taille d'affichage** fixe la taille de texte de base de toute l'application sur cet appareil. Le changement s'applique aussitôt.

| Choix | Taille |
| --- | --- |
| **Tiny** | 12 px |
| **Small** | 14 px |
| **Medium** | 16 px |
| **Default** | 17 px |
| **Large** | 19 px |
| **Plus grand** | 22 px |
| **Extra large** | 26 px |
| **Extra extra large** | 30 px |
| **Maximum** | 34 px |

Sur un téléphone, avec les grandes tailles, les écrans font de la place au texte agrandi. Les boutons de la barre supérieure cessent de grandir et le titre du chat affiche le symbole du mode sans son code court (**CO**, **RP** ou **GM**). Les boutons **Conversation**, **Roleplay** et **Game Mode** de l'accueil se répartissent sur plusieurs lignes au lieu de tronquer leur nom. **Chats récents** affiche le mode de chaque chat par son symbole, ce qui laisse jusqu'à deux lignes pour le nom du chat.

- **Taille de police du chat** est un curseur qui règle la taille du texte des messages, de 12 px à 72 px. Par défaut : 16 px. La taille affichée correspond à la taille d'affichage Par défaut ; une **Taille d'affichage** plus grande ou plus petite redimensionne le texte du chat avec le reste de l'application.
- **Taille des images du chat** règle la taille des images dans les messages Conversation et Roleplay : **Petite**, **Moyenne**, **Grande** (par défaut) ou **Pleine taille**, sans limite de hauteur. Avec **Pleine taille**, les images dans le texte occupent aussi toute la largeur du message. Pour régler un seul chat, pointe une image (sur téléphone, touche le message), sélectionne le bouton **Taille des images** dans son coin et choisis une taille. Ce chat conserve alors sa propre taille. Une image dont la fiche définit elle-même le style reste telle que la fiche l'a prévue.

## Accessibilité

| Réglage | Rôle |
| --- | --- |
| **Line spacing** (espacement des lignes) | L'espace entre les lignes des messages et des textes longs : **Default**, **Relaxed (1.6)**, **Loose (1.8)** ou **Double (2.0)**. Les menus et les boutons gardent leur taille. |
| **Letter spacing** (espacement des lettres) | L'espace entre les lettres partout : **Default**, **A little wider**, **Wider** ou **Widest**. |
| **High contrast** (contraste élevé) | Renforce le texte, les bordures et les couleurs de focus. **Follow system** l'active lorsque ton appareil demande plus de contraste. |
| **Strong focus rings** (contours de focus renforcés) | Ajoute un contour épais à l'élément sélectionné au clavier. <kbd>Tab</kbd> propose aussi des liens **Skip to content**. |
| **Reduce motion** (réduire les animations) | Arrête les animations, les transitions, **Pulsation de l'accent** et les effets de thème. Ce réglage s'active tout seul lorsque ton appareil demande moins d'animations. |
| **Theme art strength** (intensité des illustrations du thème) | Règle la visibilité de l'image d'arrière-plan et de la surcouche d'un thème personnalisé (pluie, feuilles, lignes de balayage). Réduis-la si les illustrations d'un thème rendent le texte difficile à lire. |
| **Couleurs adaptées au daltonisme** | Utilise du bleu et de l'orange au lieu du vert et du rouge pour les points d'état, les jauges et les boutons Supprimer. |

## Couleurs du texte

Chaque couleur a sa propre valeur pour les modes sombre et clair, et son nom se termine par **(Sombre)** ou **(Clair)** selon le jeu de couleurs utilisé.

- **Couleur du texte du chat** est la couleur principale du texte des messages. Par défaut : `#d4d4d4` en mode sombre et `#1a1025` en mode clair.
- **Couleur des dialogues par défaut** colore les dialogues entre guillemets quand un personnage ou un persona n'a pas sa propre Dialogue Highlight Color. Les couleurs des fiches ont la priorité. Tant que **Appliquer les couleurs du preset** est activé dans **Boutons et fenêtres du chat**, les dialogues prennent la couleur de texte de ce style.
- **Couleur du texte de l'interface du chat** définit le texte des contrôles autour du chat : les widgets de tracker, les libellés de dossier, les descriptions de réglages et les fenêtres ouvertes depuis les boutons du chat. Mêmes valeurs par défaut que **Couleur du texte du chat**.
- **Contour du texte** ajoute un contour pour que le texte reste lisible sur les arrière-plans chargés. Règle la couleur et une largeur (**Width**) de 0 à 5 px. Par défaut : 0,5 px, et 0 supprime le contour. En mode **Clair**, le contour noir par défaut n'est pas dessiné (il donnait au texte sombre un aspect gras) ; choisis une couleur de contour pour ce mode pour en utiliser un.

## Disposition

- **Largeur de la barre latérale sur ordinateur** règle la largeur des deux barres latérales sur ordinateur. Tu peux aussi faire glisser le bord intérieur d'une barre latérale, ou sélectionner ce bord au clavier et appuyer sur les touches fléchées. Double-clique sur le bord, ou appuie sur **Réinitialiser la largeur**, pour retrouver la largeur par défaut. Ce réglage s'applique uniquement à cet appareil. Les téléphones gardent leur disposition.
- **Côté de la bibliothèque** ancre la barre latérale contenant **Chats** et **Bibliothèque** à **Droite** (par défaut) ou à **Gauche** de la fenêtre. À gauche, le bouton **Bibliothèque** se déplace à gauche de la barre supérieure, à côté du logo, et le bord de la barre latérale ainsi que sa poignée de redimensionnement se déplacent avec elle. Sur un téléphone ou une tablette en orientation portrait, le bouton **Bibliothèque** se trouve à côté du logo et la barre latérale glisse depuis la gauche. **Réglages du chat** reste à droite.
- **Afficher la dernière utilisation des chats** affiche l'heure à la fin de chaque ligne dans la liste des chats. Cette option est activée par défaut.
- **Afficher le nombre de messages** affiche le nombre de messages de chaque chat à la fin de sa ligne dans la liste des chats. Cette option est activée par défaut.
- **Show Android status bar** (afficher la barre d'état Android) affiche la barre d'état du téléphone dans l'application Android.

<a id="effects"></a>

## Effets

- **Dynamic weather effects (rain, snow, fog, etc.)** (effets météo dynamiques : Il affiche une météo d'après la météo et l'heure de l'histoire, que suit l'agent **World State**. Dans un chat Roleplay, tu peux aussi choisir toi-même la météo, sans aucun agent : voir [Régler la météo toi-même](../roleplay/backgrounds.md#set-the-weather-yourself).
- **Réduire les effets d'ambiance** arrête les animations décoratives, les particules, les aperçus qui tournent et l'apparition progressive du texte. L'application de bureau l'active quand tu désactives **Accélération matérielle** dans [le menu de son icône de notification](../installation/desktop-app.md#use-the-tray-icon). Tu peux le désactiver à nouveau.
- **Afficher les jets de dés en texte** (désactivé par défaut) affiche chaque jet sous forme de courte ligne avec les dés, leurs résultats et le total, au lieu de dés animés. Les jets ont toujours lieu et le modèle comme le jeu reçoivent leurs résultats. Cela vaut dans tous les modes de chat, y compris pour les dés des tests de compétence.
- **Reduced paint effects** (effets de rendu réduits) aplatit les panneaux transparents et les ombres coûteux pour que les appareils plus lents restent fluides.

## Arrière-plans

La section commence par le nom **Fond du chat ouvert** ; son sélecteur se trouve à la fin. Les réglages entre les deux s'appliquent à tous les chats :

- **Flou de l'arrière-plan** : adoucit l'arrière-plan derrière le chat, de **Désactivé** à 24 px.
- **Surcouches du thème** : l'intensité de la teinte, de la grille et de l'ombrage des bords du thème sur l'image d'arrière-plan : **Complètes**, **Doux** ou **Désactivé**.
- **Conversation background image opacity** (opacité de l'image d'arrière-plan en Conversation) : la visibilité de l'arrière-plan du chat en mode Conversation.
- **Chat background behind side panels** (arrière-plan du chat derrière les panneaux latéraux) : étend l'arrière-plan du chat ouvert, en l'adoucissant, derrière les barres latérales et la barre supérieure.
- **Fonds dans la liste des chats** : affiche l'arrière-plan de chaque chat sous forme de bandeau atténué derrière sa ligne, dans la liste des chats. Choisis **Actif et survolé**, **Chaque ligne** ou **Désactivé**.

Le sélecteur à la fin de la section affiche l'arrière-plan du chat ouvert (ou **Fond par défaut**) et jusqu'à trois choix **Récents**. Clique sur une image pour l'utiliser dans ce chat, ou sur **Parcourir la bibliothèque** pour en choisir une autre. Dans un chat, **Réglages du chat → Arrière-plan** fait la même chose.

Voir [Bibliothèque d'arrière-plans](chat-backgrounds.md).

<a id="chat-buttons--windows"></a>

## Boutons et fenêtres du chat

**Style des widgets du chat** règle l'apparence des boutons, des fenêtres et des sections déplaçables du chat. Choisis **Par défaut**, **Dottore** (bleu glacé, métal pâle et coins coupés) ou **Professor Mari** (cadres de livre d'histoires bordés d'or et bleus de pierres précieuses). Ce choix réinitialise les contrôles en dessous.

| Contrôle | Rôle |
| --- | --- |
| **Font** | **Preset font**, **App font**, **Sans serif**, **Storybook serif** ou **Technical monospace**. |
| **Shape** (forme) | **Preset shape**, **Rounded**, **Square**, **Cut corners** ou **Arched**. |
| **Button size (px)** (taille des boutons en pixels) | Change la taille des boutons déplaçables du chat et de leurs icônes. Saisis une valeur de 32 à 96, ou laisse le champ vide pour la valeur par défaut. |
| **Couleur des bordures et des boutons**, **Couleur d'arrière-plan**, **Couleur du texte** | Les trois couleurs principales. Réinitialise l'une d'elles pour qu'elle suive le preset et le mode sombre ou clair. |
| **Apply preset font** (appliquer la police du preset), **Apply preset shape** (appliquer la forme du preset), **Apply preset colors** | Étend aussi le style aux messages, aux champs de saisie et aux contrôles du chat. Désactivé par défaut. |

Professor Mari peut créer un style de chat personnalisé pour toi. Demande-le-lui dans son chat.

## Thèmes CSS

Des thèmes tout faits, ainsi que ceux que tu crées ou importes. Voir [Thèmes CSS personnalisés](custom-css-themes.md).

## Onglet Conversation

- **Disposition du chat** (disposition du chat, dans **Disposition Conversation**) change l'aspect des messages en mode Conversation, avec un aperçu en direct. **Linéaire** (valeur par défaut) affiche des lignes façon chat. **Bulles** affiche des bulles façon messagerie.
- **Custom bubble width** (largeur personnalisée des bulles, désactivé par défaut) définit la largeur maximale des bulles de la disposition **Bubbles** sur les grands écrans. Désactivé, une bulle s'arrête à une largeur de lecture d'environ 65 à 75 caractères par ligne. Active-le pour afficher le curseur **Bubble width** (largeur des bulles), de 40% à 100% de la zone de chat, avec 75% au départ ; à 100%, les bulles remplissent la ligne à côté de l'avatar. Les lignes **Linear** occupent déjà toute la largeur et ne changent pas.
- **Custom message box width** (largeur personnalisée de la zone de message, désactivé par défaut) réduit la largeur de la zone de message en bas du chat et la centre. Active-le pour afficher le curseur **Message box width** (largeur de la zone de message), de 40% à 100% de la zone de chat, avec 75% au départ.
- Les téléphones et les fenêtres de moins de 768 pixels de large conservent les largeurs par défaut pour ces deux réglages.
- **Forme de l'avatar** vaut **Circular** ou **Square**. La taille de l'avatar ne change pas.
- **Photos de profil sur téléphone** définit les images à côté des messages sur téléphone, dans tous les modes de chat. **Mini** (par défaut) place une petite image près de chaque nom, avant le nom d'un personnage et après le tien, pour que les messages gardent toute la largeur. **Complètes** conserve la colonne d'images, et **Désactivées** n'affiche aucune image. Les tablettes et les ordinateurs affichent toujours l'image complète.
- **Thème de Conversation** (thème de Conversation, dans **Arrière-plan Conversation**) définit un dégradé de deux couleurs derrière tous les chats Conversation. Les onglets **Sombre** et **Clair** gardent chacun leur propre dégradé. C'est la valeur par défaut de tous les chats Conversation, pas un réglage chat par chat.

Les interrupteurs du menu des swipes se trouvent dans **Paramètres → En discussion → Modification et swipes**.

## Onglet Roleplay

**Panneau des trackers** habille le panneau des statistiques, de la tenue et du lieu à côté des chats Roleplay. Voir [HUD et trackers en Roleplay](../roleplay/hud-and-trackers.md).

**Messages Roleplay**

| Réglage | Rôle | Par défaut |
| --- | --- | --- |
| **Chat position** (position du chat) | L'emplacement des messages et de la zone de saisie sur un écran large : **Left**, **Center** ou **Right**. Sur téléphone, le chat garde toute la largeur. | **Center** |
| **Custom chat width** (largeur de chat personnalisée) | Définit ta propre largeur pour la colonne des messages. | Désactivé |
| **Opacité du fond des messages de roleplay** | Baisse-la pour laisser l'arrière-plan transparaître à travers les bulles de message. Elle prend le pas sur les couleurs transparentes des fiches et des presets. | 90 % |
| **Étirer les messages** | Chaque message occupe toute la largeur de la ligne, pour aligner les messages courts sur les longs. | Désactivé |
| **Ligne sous les noms** | Affiche la fine ligne sous les noms. Activé par défaut. | Désactivé |

**Avatars**

| Réglage | Rôle | Par défaut |
| --- | --- | --- |
| Style d'avatar | **Aucun**, **Petits cercles**, **Petits rectangles**, **Panneau latéral collé** ou **Panneau latéral estompé**, un portrait large qui se fond dans le message. Sur cet appareil uniquement. | **Petits cercles** |
| **Avatars défilants** | Garde les avatars visibles pendant que tu fais défiler un long message. | Désactivé |
| **Avatars alternés du narrateur**, **Bordures d'avatar du narrateur** | Règlent l'apparence de l'avatar du narrateur quand un seul narrateur parle pour un groupe : les images des membres défilent (alternance activée) ou s'affichent côte à côte (alternance désactivée). Sur un téléphone ou une tablette en orientation portrait, le nom du narrateur porte plutôt une petite image **N**. | |
| **Échelle des avatars des messages** | De 75 % à 250 %. Sur cet appareil uniquement. | 100 % |
| **Default sprite scale** (échelle par défaut des sprites) | De 50 % à 175 %. La taille de sprite propre à un chat reste prioritaire. | 100 % |

**Roman visuel**

**Affichage Visual Novel** affiche un paragraphe terminé à la fois, avec un portrait de dialogue et tes sprites (les images des personnages sur le plateau). Il définit l'affichage des nouveaux Roleplays et de ceux qui n'ont pas leur propre choix. **Lecture automatique des paragraphes VN**, avec le réglage **Délai entre les paragraphes**, **Échelle du portrait de dialogue** et **Échelle des sprites en pied**, règle la lecture.

**Afficher la réflexion dans les messages** et **Ne pas replier la réflexion** se trouvent dans **Paramètres → En discussion → Raisonnement**.

## Onglet Game

**Texte du jeu**

- **Instantly reveal game text** (afficher instantanément le texte du jeu) supprime l'effet de saisie progressive.
- **Mouse-wheel + click navigation** (navigation à la molette et au clic) permet d'avancer dans l'histoire avec la souris.
- **Game narration speed** (vitesse de narration du jeu) et **Game auto-play segment delay** (délai entre les segments en lecture automatique) règlent la vitesse d'affichage et de progression du texte.
- **Affichage des dialogues du jeu** : **Boîte de dialogue classique** (valeur par défaut) affiche un segment, les lignes plus anciennes se trouvant dans **Journaux**. **Historique au-dessus de la boîte de dialogue** affiche les segments précédents au-dessus de la boîte.
- **Game text effects** (effets de texte du jeu, activé par défaut) anime les mots dramatiques, l'emphase en MAJUSCULES, les apartés et les balises d'effet de texte. Désactive-le pour un texte simple.

La section **Illustrations du jeu** propose deux curseurs : **Échelle du portrait de dialogue** (de 75 % à 175 %, 100 % par défaut) et **Échelle des sprites en pied** (de 75 % à 275 %, 135 % par défaut).

La section **Ressources du jeu** est décrite dans [Ressources de jeu](../game/game-assets.md).

## Les réglages qui restent sur cet appareil

La plupart des réglages d'apparence se synchronisent avec tes autres appareils. Ceux qui portent la mention **Sur cet appareil uniquement**, non. Ils sont enregistrés dans le navigateur que tu utilises : **Nouvelle disposition**, **Pulsation de l'accent**, **Mode RGB**, **Taille d'affichage**, **Taille de police du chat**, **Largeur de la barre latérale sur ordinateur**, **Effets graphiques réduits**, le style d'avatar et **Échelle des avatars des messages**. Pour donner une apparence entièrement différente à un appareil, utilise **Apparence sur cet appareil** dans **Thème**. Pour savoir ce qui se synchronise, voir [Vue d'ensemble des paramètres](../settings/settings-overview.md).

## Guides associés

- [Thèmes CSS personnalisés](custom-css-themes.md)
- [Polices personnalisées et Google Fonts](fonts.md)
- [Bibliothèque d'arrière-plans](chat-backgrounds.md)
- [Guide du thème CSS de fiche](card-css-theming.md)
- [Vue d'ensemble des paramètres](../settings/settings-overview.md)
