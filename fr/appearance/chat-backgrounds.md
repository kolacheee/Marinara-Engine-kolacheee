# Bibliothèque d'arrière-plans

La bibliothèque d'arrière-plans rassemble toutes les images qui peuvent s'afficher derrière un chat : celles que tu téléverses, celles qu'Illustrator peint pour toi et les visuels fournis avec Marinara. Ce guide explique le choix d'une image pour un chat, l'import, les tags, les dossiers, l'arrière-plan par défaut du Roleplay et le **Flou de l'arrière-plan**.

Pour les arrière-plans qui changent avec l'histoire (l'agent Background, les lieux épinglés et les images qui suivent un personnage), voir [Des arrière-plans qui suivent l'histoire](../roleplay/backgrounds.md). Pour les images peintes par Illustrator, y compris leurs versions sous la pluie ou la neige, voir [Les arrière-plans créés par Illustrator](../media/scene-backgrounds.md).

Un arrière-plan de chat s'affiche dans tous les modes de chat. Dans les chats Conversation, le dégradé du réglage **Arrière-plan Conversation** reste par-dessus l'image, et **Opacité de l'image d'arrière-plan en Conversation** règle sa visibilité. Voir [Réglages d'apparence](appearance-settings.md).

## Où la trouver

Dans un chat Roleplay ou Game, ouvre **Réglages du chat → Arrière-plan**. Son sélecteur définit l'arrière-plan de ce chat, sur téléphone aussi.

Tu peux aussi ouvrir **Paramètres → Apparence** et repérer la section **Arrière-plans**. Elle commence par **Fond du chat ouvert** et se termine par ce sélecteur. Entre les deux se trouvent **Flou de l'arrière-plan**, **Surcouches du thème**, **Opacité de l'image d'arrière-plan en Conversation**, **Arrière-plan du chat derrière les panneaux latéraux** et **Fonds dans la liste des chats**.

Le sélecteur affiche un aperçu de l'arrière-plan du chat ouvert, ou **Fond par défaut** quand aucun n'est choisi. En dessous, jusqu'à trois arrière-plans **Récents** sont accessibles d'une seule touche. **Parcourir la bibliothèque** ouvre la fenêtre **Bibliothèque de fonds**. Son bouton indique combien d'arrière-plans tu possèdes. Sur téléphone, il n'y a pas de bouton séparé : touche l'image, qui affiche **Parcourir la bibliothèque** et le nombre, pour ouvrir la bibliothèque.

## Choisir un arrière-plan pour un chat

Avant de commencer : ouvre le chat que tu veux modifier. L'image que tu choisis s'applique uniquement à ce chat.

1. Ouvre **Réglages du chat → Arrière-plan**, ou clique sur **Parcourir la bibliothèque** dans **Paramètres → Apparence → Arrière-plans**.
2. Clique sur une image. Une coche apparaît, l'image devient l'arrière-plan de ce chat, et la fenêtre se ferme.
3. Pour revenir à l'arrière-plan par défaut, clique de nouveau sur l'image sélectionnée, ou clique sur la croix (**Effacer la sélection**) sur l'aperçu.

Pour utiliser ta propre image, importe-la d'abord (voir [Importer un arrière-plan](#import-a-background)).

## La bibliothèque d'arrière-plans

La bibliothèque mélange les images que tu as téléversées ou qu'Illustrator a peintes et les visuels livrés avec Marinara. Chaque image porte une étiquette.

| Étiquette | Signification |
| --- | --- |
| **Mon téléversement** | Une image que tu as téléversée ou qu'Illustrator a peinte. Tu peux la renommer, lui ajouter des tags et la supprimer. |
| **Intégré** | L'une des images que Marinara ajoute à ta bibliothèque au premier démarrage (Black, ancient_library, city_night et les autres). Tu peux la renommer, lui ajouter des tags et la supprimer comme les tiennes. |
| **Ressource de jeu** | Une illustration provenant des packs de ressources de jeu. Elle est en lecture seule : pas de renommage, de tags ni de suppression. |

Les choix de **Filtrer par source**, **Toutes les sources**, **Mes téléversements**, **Images intégrées** et **Ressources du jeu**, indiquent le nombre d'images de chaque source.

Dans le sélecteur du chat, toucher une image ou cliquer dessus l'utilise dans ce chat ; il n'y a pas de bouton séparé pour cela.

<a id="import-a-background"></a>

### Importer un arrière-plan

1. Dans la fenêtre **Bibliothèque de fonds**, repère **Importer des fonds** à côté du champ de recherche.
2. Touche-le ou clique dessus, puis choisis des fichiers image. Tu peux en choisir plusieurs d'un coup. Sur ordinateur, tu peux aussi y déposer des fichiers.
3. Attends. **Importing…** s'affiche pendant l'opération.

Les nouvelles images apparaissent dans la grille avec l'étiquette **My upload**.

Chaque fichier doit être au format JPG, PNG, GIF, WebP ou AVIF et peser au plus 20 Mo. Marinara vérifie le contenu du fichier, pas son nom. Un fichier qui n'est pas une image, renommé en `.png`, est refusé.

### Chercher et filtrer

- **Search backgrounds** (chercher des arrière-plans) filtre par nom, par tag ou par source. Une ligne de comptage indique combien d'images correspondent, par exemple "3 of 20 backgrounds". Clique sur la croix dans le champ pour l'effacer.
- **Sort backgrounds** (trier les arrière-plans) propose **Manual order** (ordre manuel), **A-Z**, **Z-A**, **Newest** et **Oldest**. Avec **Manual order**, fais glisser les images pour les réordonner, ou appuie sur <kbd>Alt</kbd>+<kbd>Up</kbd> ou <kbd>Alt</kbd>+<kbd>Down</kbd> sur une image qui a le focus.
- Les pastilles de dossier **All folders** (tous les dossiers), **Favorites** (favoris) et **Unfiled** (sans dossier), plus une pastille par dossier, filtrent par dossier.
- Côté tags, **Tous** efface les filtres de tags. Déplie **Tags** et choisis un ou plusieurs tags. Avec **Tous (ET)**, le choix par défaut, une image doit porter tous les tags choisis. Avec **Au moins un (OU)**, un seul suffit.

- **Versions** (le bouton avec les calques) apparaît dès que la bibliothèque contient des versions d'une image selon la météo ou l'heure. Désactivé, ces versions restent sous leur image d'origine. Activé, chacune est une image à part entière dans la grille, avec son propre menu **⋯**. Voir [Arrière-plans créés par Illustrator](../media/scene-backgrounds.md).

Clique sur l'étoile d'une image pour l'ajouter à tes favoris. Cela ne change pas l'arrière-plan par défaut.

<a id="find-pictures-by-what-they-show"></a>

### Retrouver les images d'après ce qu'elles montrent

Quand ton modèle **Embeddings** lit les images, comme le modèle intégré Nemotron-3.5-Embed-1B (voir [Modèle d'embedding intégré](../connections/providers-reference.md#built-in-embedding-model)), **Bibliothèque → Ressources → Arrière-plans** retrouve les images d'après ce qu'elles montrent, et pas seulement leur nom et leurs tags.

- Saisis quelques mots, comme `rainy rooftop`. Après les images dont le nom ou les tags correspondent, une ligne **Images qui ressemblent à "rainy rooftop"** liste celles qui montrent cela, même si elles s'appellent `IMG_2041.png`. Tes filtres de source, de dossier, de tags et de favoris s'appliquent toujours.
- Pour retrouver les copies d'une image et celles qui lui ressemblent, ouvre son menu **⋯** et choisis **Trouver des images similaires**. L'image vient en premier, suivie de celles qui lui ressemblent le plus. Une image probablement identique porte la mention **Même image ?**. Clique sur **Arrière-plans** en haut pour revenir en arrière.

Marinara lit chaque image une fois, en arrière-plan, dès que tu ouvres la page. Cela prend environ 10 à 15 secondes par image sur un processeur : une grande bibliothèque demande donc du temps la première fois. Avec un modèle Embeddings qui ne lit pas les images, rien de tout cela ne s'affiche.

La ligne **Rechercher par image** sous la barre d'outils indique combien d'images sont lues et te laisse choisir quand les lire :

- **Lire automatiquement les nouvelles images** (par défaut) lit chaque image pas encore lue dès qu'une fonctionnalité en a besoin. **Lire les images uniquement à ma demande** ne lit rien de sa propre initiative.
- **Tout lire maintenant** lit toutes les images pas encore lues. Pour en lire une partie, ouvre le menu **⋯** d'un dossier et choisis **Lire les images de ce dossier**, ou celui d'une image et choisis **Lire cette image maintenant**.
- **Pause** arrête la lecture après l'image en cours : la ligne affiche "mise en pause après cette image" jusqu'à la fin de sa lecture, puis "en pause". **Reprendre** poursuit la lecture des images restantes. Lancer la lecture d'un dossier ou d'une image depuis son menu **⋯** la reprend aussi.

Pendant la lecture des images, la barre supérieure affiche **Au travail**. Clique dessus pour voir ce qui s'exécute et avec quel modèle. La même liste affiche les autres tâches qu'Engine effectue de lui-même ; voir [Trouver ton chemin](../home/welcome.md#finding-your-way-around). Elle disparaît quand plus rien ne s'exécute.

### Ranger les arrière-plans dans des dossiers

Les dossiers organisent la bibliothèque sans déplacer ni masquer les fichiers image.

1. Clique sur **Nouveau dossier**, saisis un nom et clique sur **Ajouter**.
2. Touche le bouton **Move to folder** (déplacer vers un dossier) d'une image et choisis le dossier. Tu peux aussi faire glisser l'image sur une pastille de dossier. Sur téléphone ou tablette, appuie longuement sur l'image, puis fais-la glisser.
3. Pour sortir une image de son dossier, fais-la glisser sur **Unfiled**.
4. Sélectionne une pastille de dossier pour afficher les boutons crayon (**Rename folder**, renommer le dossier) et corbeille (**Delete folder**, supprimer le dossier).

Supprimer un dossier renvoie ses images dans **Unfiled**, sans les supprimer. Les dossiers sont enregistrés sur le serveur et inclus dans les sauvegardes. L'agent **Background** voit toujours tous les arrière-plans, y compris ceux rangés dans des dossiers.

### Renommer un arrière-plan

Seules les images **My upload** peuvent être renommées.

1. Clique sur le crayon (**Rename background**, renommer l'arrière-plan) sur l'image.
2. Saisis le nouveau nom. Inutile de taper l'extension du fichier.
3. Clique sur **Save** (enregistrer).

<a id="tag-a-background"></a>

### Taguer un arrière-plan

Seules les images **My upload** peuvent être taguées.

1. Clique sur l'icône de tag (**Edit tags**, modifier les tags) sur l'image.
2. Saisis un tag dans **Add tag…**. Marinara propose les tags que tu as déjà utilisés.
3. Appuie sur <kbd>Enter</kbd> ou clique sur **Add**.

Pour retirer un tag, clique dessus pendant la modification des tags.

Les tags sont en minuscules et peuvent contenir des lettres, des chiffres, des espaces, des traits d'union et des tirets bas, avec une limite de 40 caractères chacun.

Ajoute aux images des tags qui nomment les lieux représentés, comme `guest bedroom` ou `harbor tavern`. L'agent **Background** lit les tags pour faire son choix, et Illustrator réutilise une image dont un tag d'au moins deux mots nomme le lieu de l'histoire, au lieu d'en peindre une nouvelle (les tags d'un seul mot ne comptent pas ici). Voir [Réutiliser les images que tu possèdes déjà](../media/scene-backgrounds.md#reusing-pictures-you-already-have).

### Télécharger un arrière-plan

Clique sur l'icône de téléchargement (**Download background**, télécharger l'arrière-plan) sur n'importe quelle image, y compris les images intégrées. Dans **Bibliothèque → Ressources**, c'est **Exporter** dans le menu **⋯** de l'image. Sur iPhone ou iPad, la feuille de partage s'ouvre. Si elle ne s'ouvre pas, touche **Save file** (enregistrer le fichier) dans le message qui s'affiche.

### Supprimer un arrière-plan

Seules les images **My upload** peuvent être supprimées.

1. Clique sur l'icône de corbeille (**Delete background**, supprimer l'arrière-plan) sur l'image.
2. Confirme.

Si c'était l'arrière-plan du chat en cours ou l'arrière-plan Roleplay par défaut, Marinara revient à l'arrière-plan intégré par défaut.

## Définir un arrière-plan Roleplay par défaut

L'arrière-plan Roleplay par défaut est l'image avec laquelle démarre chaque nouveau chat Roleplay.

1. Dans la fenêtre **Bibliothèque de fonds**, repère l'image.
2. Clique sur son icône d'épingle (**Set as default for new Roleplay chats**, définir par défaut pour les nouveaux chats Roleplay).

La miniature affiche l'étiquette **Default** (par défaut). Pour annuler, clique de nouveau sur l'épingle de cette image, ou clique sur **Reset Roleplay default** (réinitialiser l'arrière-plan Roleplay par défaut) au-dessus de la grille. Ce bouton n'apparaît que si ton arrière-plan par défaut diffère de celui intégré.

## Flou de l'arrière-plan

Le réglage **Flou de l'arrière-plan** adoucit l'arrière-plan derrière le chat pour rendre le texte plus lisible. Il s'applique aux arrière-plans de tous les modes de chat.

1. Dans la section **Backgrounds**, repère le curseur **Flou de l'arrière-plan**.
2. Fais-le glisser entre 0 et 24. Plus la valeur est élevée, plus le flou est marqué.

À 0, il affiche **Off**, et les arrière-plans restent nets. La valeur par défaut est 0.

## Où tes choix d'arrière-plan sont enregistrés

| Réglage | Enregistrement |
| --- | --- |
| L'arrière-plan d'un chat | Avec ce chat, sur le serveur. Tu la vois sur tous les appareils où tu ouvres le chat. |
| Les dossiers et leurs affectations | Sur le serveur, avec la bibliothèque. |
| L'arrière-plan Roleplay par défaut et **Flou de l'arrière-plan** | Par appareil. Ils ne se synchronisent pas entre navigateurs ni entre appareils. |

Pour le détail du modèle de synchronisation, voir [Réglages d'apparence](appearance-settings.md).

## Guides associés

- [Des arrière-plans qui suivent l'histoire](../roleplay/backgrounds.md) : l'agent Background, les lieux épinglés et les arrière-plans des galeries.
- [Les arrière-plans créés par Illustrator](../media/scene-backgrounds.md) : les arrière-plans peints et leurs versions météo. Ils arrivent aussi dans cette bibliothèque.
- [Réglages d'apparence](appearance-settings.md) : tout l'onglet Appearance.
