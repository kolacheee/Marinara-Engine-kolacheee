# Organiser ta bibliothèque de personnages

La page **Characters** (personnages) de la Library, à droite, liste tous les personnages que tu as créés ou importés. Sers-t'en pour rechercher, trier, regrouper des personnages dans des dossiers, marquer des favoris, filtrer par tags, et exporter ou supprimer plusieurs personnages d'un coup.

<a id="the-characters-page"></a>

## La page Characters

Ouvre **Library → Characters** (Bibliothèque → Personnages). La page affiche tes personnages sous forme de fiches avec portrait. En haut :

- **Browse online** (parcourir en ligne) ouvre le [Card Browser](bot-browser.md) pour trouver des personnages sur des sites publics.
- **Import** (importer) récupère un fichier de personnage. Voir [Importer et exporter des fiches de personnage](import-export.md).
- **Nouveau personnage** ouvre un nouveau personnage non enregistré sous forme de page ; il est enregistré quand tu cliques sur **Enregistrer** (voir [Créer un personnage](creating-and-editing-characters.md#create-a-character)). La fiche **Nouveau personnage** de la grille fait la même chose, vide ou à partir d'un modèle.
- **Search characters or tag:name** (rechercher des personnages ou tag:nom) filtre les fiches (voir [Recherche](#search)).
- **Tags**, à côté du champ de recherche, limite les fiches aux tags que tu choisis (voir [Tags](#tags)).
- **Favoris** et **Modifiés récemment** limitent les fiches affichées. Sur téléphone, ces filtres sont réunis dans une seule liste **Filtrer**.
- Le menu de tri propose **A to Z**, **Z to A**, **Newest** (plus récents), **Oldest** (plus anciens) et **My order** (mon ordre).
- Les trois boutons de taille affichent les fiches en petit, moyen ou grand.
- **New folder** (nouveau dossier), l'icône de dossier, et **Select** (sélectionner), l'icône de coche, se trouvent à côté du titre de la page. Les personnages supprimés restent dans [Recently deleted](../chats/managing-chats.md#recently-deleted) pendant 30 jours. Ouvre cette liste avec le bouton **Suppressions récentes** (une corbeille avec une flèche de restauration) en haut de la liste des chats, ou depuis **Paramètres → Données → Suppressions récentes**.

Sur chaque page de liste de la bibliothèque, **Nouveau** ouvre un nouvel élément non enregistré sous forme de page. Rien n'est enregistré tant que tu ne cliques pas sur **Enregistrer**.

Dans une fenêtre large, la page Personnages, comme l'Accueil et les autres listes de la Bibliothèque (Personas, Lorebooks, Presets, Connexions, Agents, Ressources et les autres), occupe une colonne centrée à peu près aussi large que celle de l'Accueil. Un personnage, un lorebook ou un preset ouvert dans l'éditeur utilise toujours toute la largeur.

Clique sur une fiche pour ouvrir le personnage. Son bouton **Chat** lance un chat avec ce personnage. Si tu as beaucoup de personnages, clique sur **Charger plus** en bas. Au clavier, les flèches permettent de passer d'un nom de fiche à l'autre (<kbd>Home</kbd> et <kbd>End</kbd> vont au premier et au dernier), et <kbd>Enter</kbd> ouvre la fiche.

<a id="very-wide-windows-the-side-panel"></a>

### Fenêtres très larges : le panneau latéral

Quand la page elle-même est très large (environ 2 560 pixels et plus avec la barre latérale ouverte, par exemple sur un écran ultralarge), Personnages, Personas, Lorebooks et Presets affichent un **panneau latéral** à côté de la liste. La liste garde sa largeur habituelle d'environ 1 300 pixels, le panneau se place juste à côté et les deux sont centrés ensemble sur la page. La documentation, les paramètres, l'accueil et les chats avec des fenêtres ancrées à côté suivent la même règle. Les fenêtres plus étroites, notamment celles de 1 920 et 1 440 pixels, ne changent pas. Les pages sans panneau latéral (les éditeurs, Connexions, Configurations de chat, Scripts regex, les chats Conversation) sont centrées sur cette même largeur au lieu de s'étirer sur l'écran. Sur la page de Professor Mari, ses réponses et le champ où tu écris gardent une largeur de lecture d'environ 800 pixels, centrée, sur tous les écrans.

- Un **clic** ouvre une fiche ou une ligne en pleine page, comme sur les autres écrans. Le panneau affiche la fiche ou la ligne sous le pointeur de ta souris, ou celle que tu atteins avec <kbd>Tab</kbd> ou les flèches ; <kbd>Enter</kbd> l'ouvre.
- Pour un personnage, le panneau montre l'image, la description, le premier message, tes chats avec lui, ses lorebooks et le budget de tokens par champ, avec **Chat**, **Modifier** et **Ouvrir à côté**. Un persona présente le même type d'informations et les chats où tu l'incarnes.
- Pour un lorebook, il affiche les entrées dans un tableau (mots-clés, tokens, conditions d'activation) ; clique sur une entrée pour la lire. Pour un preset, il affiche ses détails et les chats qui l'utilisent. Tous deux proposent **Ouvrir l'éditeur** et **Ouvrir à côté**.
- **Ouvrir à côté** ouvre l'élément dans la seconde moitié de la vue scindée, et la liste reste dans la première. Chaque moitié étant plus étroite, le panneau s'efface dans cette vue.
- **Masquer le panneau**, dans la ligne de titre du panneau, le masque pour ce type de page (Personnages, Lorebooks…), sur tous les appareils. **Afficher le panneau**, à côté du titre de la page, le rétablit.

<a id="a-cards-actions"></a>

### Actions d'une fiche

Passe le pointeur sur une fiche et clique sur **⋯** dans son coin supérieur gauche, ou fais un clic droit sur la fiche. Sur écran tactile, appuie sur **⋯** dans le coin supérieur droit de la fiche, ou fais un appui long dessus. Le menu propose :

- **Duplicate** (dupliquer) crée une copie du personnage.
- **Move to folder** (déplacer vers un dossier) range le personnage dans un dossier, ou l'en retire avec **No folder** (aucun dossier).
- **Tags** modifie les tags de ce personnage : chaque tag de ta bibliothèque est coché quand le personnage le porte, et en choisir un l'ajoute ou le retire. **Nouveau tag…** demande un nom et l'ajoute. Pour filtrer la page par tag, utilise le bouton **Tags** à côté du champ de recherche.
- **Ajouter aux favoris** (ou **Retirer des favoris**) marque le personnage sans l'ouvrir.
- **Export** (exporter) télécharge le personnage au format natif de Marinara.
- **Select** lance la sélection en choisissant déjà cette fiche.
- **Supprimer** déplace le personnage dans **Recently deleted** (éléments récemment supprimés) après confirmation. Un message **Moved … to Recently deleted** avec **Annuler** s'affiche pendant quelques secondes. Ensuite, tu peux le restaurer depuis [Recently deleted](../chats/managing-chats.md#recently-deleted) pendant 30 jours, avec ses chats, ses liens de lorebook, ses sprites et sa galerie.

### Ton propre ordre

Fais glisser une fiche et dépose-la avant ou après une autre. Le menu de tri passe sur **My order** et conserve cet ordre jusqu'à ce que tu choisisses un autre tri. Choisis de nouveau **My order** pour y revenir. L'option **Manual order** (ordre manuel) du panneau classique correspond au même ordre.

### Dossiers

1. Clique sur **Nouveau dossier** à côté du titre de la page. Une petite fenêtre demande le nom du dossier (**Annuler** ne crée aucun dossier). Le dossier apparaît au-dessus des fiches.
2. Pour le renommer plus tard, clique sur **⋯** sur le dossier et choisis **Renommer**.
3. Fais glisser une fiche sur le dossier, ou utilise **Move to folder** dans le menu de la fiche.

Un dossier ouvert sans contenu indique qu'il est vide et comment le remplir. Clique sur le nom d'un dossier pour le replier ou le déplier. Le nombre à côté du nom indique combien de personnages il contient. Dans le menu **⋯** du dossier, **Supprimer le dossier** retire uniquement le dossier : ses personnages reviennent sur la page.

<a id="export-or-delete-many-characters"></a>

### Exporter ou supprimer plusieurs personnages

1. Clique sur **Select** à côté du titre de la page. Une case à cocher apparaît sur chaque fiche.
2. Clique sur les fiches voulues. Une barre en bas indique combien sont sélectionnées et propose **Tout sélectionner**. <kbd>Shift</kbd>+clic sélectionne toutes les fiches entre la dernière sur laquelle tu as cliqué et celle-ci, et <kbd>Ctrl</kbd>+<kbd>A</kbd> (<kbd>⌘</kbd>+<kbd>A</kbd> sur Mac) sélectionne toutes les fiches affichées.
3. Choisis **Déplacer vers un dossier**, **Tags**, **Exporter** ou **Supprimer** dans la barre.

**Tags**, dans la barre, liste tous les tags de ta bibliothèque : en choisir un l'ajoute à tous les personnages sélectionnés, ou le retire s'ils l'ont déjà tous. **Nouveau tag…**, en haut, ajoute le tag que tu saisis à chacun d'eux. Un nom qui correspond à un tag existant avec une casse différente utilise ce tag existant.

**Export** télécharge un seul zip nommé `marinara-characters.zip`. **Supprimer** te demande d'abord de confirmer, puis déplace les personnages dans **Recently deleted** ; un seul clic sur **Annuler** les remet tous en place. Clique sur **X** dans la barre ou appuie sur <kbd>Esc</kbd> pour arrêter la sélection.

Le tri **Favorites first** (favoris en premier) et la suppression d'un tag sur tous les personnages se trouvent dans le panneau Characters de la disposition classique, décrit plus bas. Passe à cette disposition avec **New layout** (nouvelle disposition) dans **Settings → Appearance → Theme** (Paramètres → Apparence → Thème), et reviens de la même manière.

## Dans la disposition classique : le panneau Characters

Depuis le haut du panneau, tu peux :

- Cliquer sur **Download** (télécharger) pour ouvrir le [Card Browser](bot-browser.md) et trouver des personnages sur des sites publics.
- Cliquer sur **Open Library** (ouvrir la bibliothèque) pour ouvrir une grille plus grande, en pleine page, des mêmes personnages.
- Cliquer sur **New** (nouveau), l'icône plus, pour ouvrir la fenêtre **Créer un personnage**.
- Cliquer sur **Import** (importer), l'icône de téléchargement, pour importer un fichier de personnage. Voir [Importer et exporter des fiches de personnage](import-export.md).
- Cliquer sur **Select** (sélectionner), l'icône de coche, pour activer le mode sélection et agir en bloc.

La bibliothèque complète conserve la fiche sélectionnée, l'ordre de tri et la position de défilement quand tu ouvres un personnage pour le modifier, puis que tu reviens.

Chaque ligne affiche l'avatar, le nom, une ligne de titre facultative, le créateur et la version, jusqu'à 3 tags et une estimation approximative du nombre de tokens (un token est un petit morceau de texte). Une petite étoile signale un favori. Passe le pointeur sur une ligne pour voir **Duplicate** (dupliquer) et **Delete** (supprimer). Si tu as beaucoup de personnages, clique sur **Load more** (charger plus) en bas pour charger la page suivante.

<a id="search"></a>

## Recherche

Saisis du texte dans le champ de recherche en haut. Son texte indicatif est **Rechercher des personnages ou tag:nom** (**Rechercher des personnages/tags** dans la disposition classique). Le texte simple cherche dans le nom du personnage, ses autres noms, son titre, sa description, son résumé, ses notes du créateur et ses tags, sans tenir compte de la casse. Saisir `knight` affiche tous les personnages dont l'un de ces champs contient "knight". `tag:` suivi d'une partie d'un tag cherche uniquement dans les tags. Les sélecteurs de personnage (pour ajouter un personnage à un chat, par exemple) cherchent de la même façon.

| Recherche | Ce qu'elle trouve |
| --- | --- |
| `male genshin` ou `male,genshin` | Les fiches qui portent ces deux tags exacts. |
| `male "Modern AU"` | Mets entre guillemets un tag qui contient des espaces ou des virgules. |
| `-tag:"slow burn"` | Masque toutes les fiches qui portent ce tag, même si le reste de ta recherche leur correspond. |
| `-vampire` | La même chose, pour un tag d'un seul mot. Tu peux omettre les guillemets. |
| `mage -tag:"villain"` | Les fiches correspondant à "mage", sans celles taguées "villain". |

Les recherches de phrases habituelles fonctionnent toujours. La même recherche fonctionne dans la Character Library en pleine page et pour les personas.

## Tri (disposition classique)

Le menu déroulant de tri du panneau classique propose :

| Option | Ce qu'elle fait |
| --- | --- |
| **Manual order** (ordre manuel) | L'ordre que tu as défini toi-même. |
| **A-Z** | Les noms de A à Z. |
| **Z-A** | Les noms de Z à A. |
| **Newest** (plus récents) | Les créations les plus récentes d'abord. |
| **Oldest** (plus anciens) | Les créations les plus anciennes d'abord. |
| **Favorites** (favoris) | Les favoris d'abord, puis le reste. |
| **Le plus de tokens** | Les fiches les plus volumineuses d'abord, selon la taille estimée affichée sur chaque ligne. Les dossiers sont triés selon le total de leurs fiches. |
| **Le moins de tokens** | Les fiches les moins volumineuses d'abord. |

Le tri par taille t'aide à repérer les fiches à raccourcir ou à développer. Le nombre estime la taille du texte propre à la fiche sans passer par le tokenizer de ton modèle. Les personas, les lorebooks et les presets de prompt proposent les deux mêmes tris.

Pour définir un ordre manuel, fais glisser une ligne vers le haut ou vers le bas, ou appuie sur <kbd>Alt</kbd>+<kbd>Up</kbd> ou <kbd>Alt</kbd>+<kbd>Down</kbd> sur une ligne qui a le focus. Dans les deux cas, le tri passe sur **Manual order**.

## Dossiers (disposition classique)

Les dossiers regroupent des personnages liés, par exemple par histoire ou par série, pour qu'une longue liste soit plus facile à parcourir. Ils sont facultatifs, et la nouvelle disposition affiche les mêmes dossiers.

1. Clique sur **New Folder** (nouveau dossier). Un dossier nommé **unnamed** apparaît.
2. Renomme-le : double-clique ou double-tape dessus, ou sélectionne-le et appuie sur <kbd>F2</kbd>. Saisis le nouveau nom et appuie sur <kbd>Enter</kbd>.
3. Fais glisser une ligne de personnage sur le dossier pour l'y ranger. Dès que tu as un dossier, une ligne d'aide indique **Drag and drop characters to folders, double-click or double-tap to rename**.

Pour ressortir un personnage, passe le pointeur sur sa ligne dans le dossier et clique sur le bouton de retrait du dossier, ou fais-le glisser en dehors. Clique sur un dossier pour le déplier ou le replier. Le nombre à côté de son nom indique combien de personnages il contient.

Sur écran tactile, appuie longuement sur une ligne pour la saisir, puis fais-la glisser. Un balayage normal fait toujours défiler la liste.

Pour en déplacer plusieurs à la fois, maintiens une ligne et touche d'autres lignes avec un deuxième doigt pour les ajouter à une pile. Fais ensuite glisser la pile sur un dossier.

Pour supprimer un dossier, passe le pointeur dessus et clique sur son bouton corbeille. Un dossier qui contient des personnages te demande de confirmer : **Delete "name"? Its N characters will stay in the library and move out of the folder.** Un dossier vide est supprimé immédiatement. Supprimer un dossier ne supprime jamais les personnages qu'il contient.

<a id="folders-inside-folders"></a>

## Des dossiers dans les dossiers

Un dossier peut contenir d'autres dossiers, sur six niveaux au maximum. Par exemple, un dossier **Fantasy** peut contenir un dossier par série. Les dossiers s'imbriquent de la même façon sur les pages Personnages, Personas, Lorebooks, Presets, Scripts regex et Configurations de chat, dans **Connexions**, dans la liste des chats et dans les panneaux classiques.

- Pour créer un dossier dans un autre, ouvre le menu **⋯** du dossier (ou fais un clic droit sur le dossier) et choisis **Nouveau sous-dossier**, puis saisis un nom. Dans les panneaux classiques, survole le dossier et clique sur **Nouveau sous-dossier**.
- Pour mettre un dossier dans un autre, fais-le glisser sur ce dossier (sur son nom, ou au centre de son image sur les pages Personnages et Personas). Sur écran tactile, fais d'abord un appui long sur le dossier. Tu peux aussi choisir **Déplacer le dossier** dans son menu **⋯** et choisir sa destination. **Premier niveau** le sort de tous les dossiers.
- Pour sortir un dossier, fais-le glisser sur la ligne de retour du dossier qui le contient pour le remonter d'un niveau, ou sur un élément qui n'est dans aucun dossier pour le déplacer au premier niveau. Dans les panneaux classiques, dépose-le plutôt au-dessus ou au-dessous d'un dossier pour le placer à côté, au même niveau.

Sur les pages Personnages et Personas, ouvrir un dossier affiche ses sous-dossiers au-dessus de ses fiches, et la ligne de retour remonte d'un dossier à la fois. Sur les pages en liste, un sous-dossier apparaît sous son dossier parent, en retrait, et fermer un dossier masque ses sous-dossiers. Le nombre à côté d'un dossier compte son contenu et celui de ses sous-dossiers. Une recherche affiche chaque dossier contenant un résultat, à son niveau. Les sélecteurs, comme ceux des presets et des lorebooks dans **Réglages du chat**, affichent eux aussi les sous-dossiers sous leur dossier parent.

Supprimer un dossier rangé dans un autre fait passer son contenu, sous-dossiers compris, dans son dossier parent. Supprimer un dossier de premier niveau fait remonter ses sous-dossiers au premier niveau.

Un dossier ne peut pas être placé dans lui-même, dans l'un de ses propres sous-dossiers ou au-delà de six niveaux de profondeur. Marinara t'explique pourquoi lorsque tu essaies.

## Utiliser un dossier comme liste de participants d'un chat de groupe

Chaque dossier est aussi une liste de participants enregistrée pour les chats de groupe. Quand tu configures un chat avec plusieurs personnages, **Add from Folder** (ajouter depuis un dossier) ajoute en une étape tous les personnages d'un dossier. Voir [Chats de groupe et conversations de groupe](../chats/group-chats.md).

## Favoris et tags

### Favoris

Ouvre un personnage et clique sur son étoile **Favori** (ou sur **⋯ › Ajouter aux favoris**) pour l'activer ou la désactiver. Le choix est enregistré immédiatement, comme l'étoile d'une fiche de la Bibliothèque, sans modifier la version de la fiche. Sur la page Personnages, un favori affiche une petite étoile après son nom, sur les fiches et dans la liste, et le filtre **Favoris** n'affiche que les favoris. Dans le panneau classique, les favoris portent un petit badge étoilé, et trois boutons sous le champ de recherche filtrent la liste :

- **All** (tous) affiche tous les personnages.
- **Favs** (favoris) n'affiche que les favoris.
- **Non-favs** (non favoris) n'affiche que les personnages qui ne sont pas en favoris.

Tu peux aussi choisir **Favorites** dans le menu déroulant de tri pour placer les favoris en haut.

### Tags

Les tags sont des étiquettes comme `fantasy` ou `slow burn`. Tu les ajoutes dans l'éditeur de personnage. Voir [Créer et modifier des personnages](creating-and-editing-characters.md#details). Les imports ajoutent **Importé** et un tag indiquant l'origine de la fiche, comme **ST** ou **CharX**. Voir [Options d'import](import-export.md#import-options).

Pour filtrer par tag sur la page Personnages :

1. Clique sur **Tags** à côté du champ de recherche. Une liste de tous les tags s'ouvre, avec le nombre de personnages qui portent chacun d'eux.
2. Saisis du texte dans **Rechercher des tags** pour en trouver un, puis clique sur les tags souhaités. Si tu en sélectionnes plusieurs, seuls les personnages qui les portent **tous** s'affichent. **Sans tag** affiche les personnages qui n'ont aucun tag.

Quand une recherche ne trouve rien alors que des tags ou **Favoris** sont sélectionnés, la page indique les filtres actifs et propose **Effacer les filtres** pour les retirer.
3. Le bouton **Tags** indique combien tu en as sélectionné. Clique sur **Effacer** dans la liste pour les retirer.

Les pages **Personas** et **Lorebooks** ont le même bouton **Tags**, et **Presets** en a un aussi. Saisir `tag:name` dans le champ de recherche fonctionne toujours sur chacune de ces pages.

Dans le panneau classique, dès que tes personnages ont des tags, un bouton **Tags** apparaît avec un nombre, par exemple **Tags (12)**. Clique dessus pour déplier la liste complète :

- Clique sur un tag pour l'ajouter comme filtre. Avec plusieurs tags sélectionnés, un personnage correspond s'il porte au moins l'un d'eux.
- Clique sur le X d'un tag pour supprimer ce tag de tous les personnages qui le portent. Une confirmation t'est demandée : **Remove tag "name" from all characters?**
- **Clear** (effacer) apparaît dès qu'un filtre de tag est actif. Clique dessus pour effacer les filtres de tag.

Pour exclure un tag à la place, utilise `-tag:` dans le champ de recherche, comme le montre [Recherche](#search).

## Exporter ou supprimer plusieurs personnages (disposition classique)

1. Clique sur **Select** en haut du panneau. Une case à cocher apparaît sur chaque ligne.
2. Clique sur les personnages voulus. L'en-tête du panneau indique combien sont sélectionnés.
3. Sers-toi de la barre d'actions en bas.

La barre d'actions comporte deux boutons :

- **Export** (exporter) télécharge les personnages sélectionnés dans un seul zip nommé `marinara-characters.zip`, au format natif de Marinara.
- **Delete** supprime les personnages sélectionnés. Une confirmation t'est d'abord demandée : **Delete N characters?**

En mode sélection, tu peux aussi faire glisser ensemble les personnages sélectionnés dans un dossier. Pour les formats de fichiers, voir [Importer et exporter des fiches de personnage](import-export.md).

## Guides associés

- [Importer et exporter des fiches de personnage](import-export.md)
- [Créer et modifier des personnages](creating-and-editing-characters.md)
- [Chats de groupe et conversations de groupe](../chats/group-chats.md)
