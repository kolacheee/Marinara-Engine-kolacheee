# Galeries de personnages et de personas

La **Galerie**, dans l'onglet **Images** des éditeurs de personnage et de persona, conserve des images et des vidéos rattachées à un personnage ou à un persona : elles restent même si tu supprimes des chats. Sers-t'en pour les planches de référence, les variantes de tenue et les packs d'images importés. Tu peux aussi créer de nouvelles images avec l'IA, et marquer une image de la galerie comme emoji personnalisé, sticker ou arrière-plan qui suit le personnage dans chaque chat.

## Trouver la galerie

Chaque personnage et chaque persona possède sa propre galerie. Ouvre le personnage dans le Character Editor (éditeur de personnage) ou le persona dans le Persona Editor (éditeur de persona), clique sur l'onglet **Images**, puis sur **Galerie** en haut de celui-ci. La galerie d'un personnage s'intitule **Galerie du personnage**, et celle d'un persona **Galerie du persona**. Les deux fonctionnent de la même façon.

La galerie compte deux sous-onglets :

- **Images** contient les images que tu téléverses.
- **Videos** contient les vidéos que tu téléverses, ainsi que les vidéos de scène et les extraits d'appel vidéo liés à ce personnage.

La galerie propre à un chat est différente. Elle contient les illustrations de scène et les pièces jointes générées pour ce seul chat. Garde-y les images de scène éphémères, et garde ici les images durables.

### Ajouter des images

1. Ouvre **Images → Galerie** et sélectionne **Images**.
2. Fais glisser des fichiers image sur **Upload Character Images** (téléverser des images de personnage), ou clique dessus pour choisir des fichiers. Dans un persona, la zone s'appelle **Upload Persona Images** (téléverser des images de persona).
3. Attends la fin du téléversement. Les nouvelles images apparaissent dans la grille.

Clique sur une image pour la voir en plus grand. Chaque vignette a une commande de téléchargement et une commande de suppression.

### Ajouter des vidéos

1. Ouvre **Images → Galerie** et sélectionne **Vidéos**.
2. Fais glisser des fichiers vidéo sur **Upload Character Videos** (téléverser des vidéos de personnage), ou clique dessus pour choisir des fichiers. Dans un persona, la zone s'appelle **Upload Persona Videos** (téléverser des vidéos de persona).
3. Attends la fin du téléversement.

Les formats pris en charge sont MP4, WebM et MOV. Les vidéos les plus récentes sont listées en premier. Pour savoir quelles vidéos de scène et quels extraits apparaissent pour quel personnage, voir [Quelles vidéos sont listées](#which-videos-are-listed).

## Créer des images avec l'IA

**Créer avec l'IA**, dans la galerie, produit de nouvelles images pour ce personnage ou ce persona avec ta connexion de génération d'images. Choisis ce que tu veux créer dans **Type** :

| Type                | Ce que tu obtiens |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Fiche de personnage** | Une planche de référence, enregistrée de la même façon que depuis la section **Fiche de personnage**. |
| **Arrière-plan**      | Une image large d'un lieu, créée à partir du scénario de la fiche. Elle est enregistrée dans la galerie et marquée comme arrière-plan de chat. |
| **Planche de stickers**   | Une image contenant plusieurs stickers, découpée en une image par sticker. |
| **Planche d'emojis**     | La même chose, sous forme de petits emojis de visage. |

Avant de commencer : ajoute une connexion de génération d'images.

1. Ouvre **Images → Galerie** et clique sur **Créer avec l'IA**.
2. Choisis un **Type**, et modifie le prompt si tu veux une autre apparence ou un autre lieu.
   La ligne **Style** sous le modèle d'image indique le style artistique de l'image. Sélectionne **Changer** pour utiliser un autre style uniquement pour cette image. Voir [Style pour une seule image](../media/style-profiles.md#style-for-one-picture).
3. Pour une planche de stickers ou d'emojis, liste les noms dans **Stickers à dessiner** ou **Emojis à dessiner**, séparés par des virgules. Une planche peut en contenir jusqu'à 16.
4. Clique sur **Générer**.
5. Clique sur **Enregistrer comme arrière-plan**, **Enregistrer les stickers** ou **Enregistrer les emojis**, ou sur **Enregistrer comme fiche de personnage**.

### Corriger le découpage d'une planche

Après la génération d'une planche de stickers ou d'emojis, chaque sticker est repéré par son contour, son arrière-plan vert est supprimé et il apparaît dans sa propre vignette avec son nom. Avec un modèle qui dessine des images transparentes (voir [Arrière-plans transparents](../media/image-providers.md#transparent-backgrounds)), la planche est plutôt demandée sur fond transparent, le vert servant seulement de solution de repli ; une planche reçue avec un fond transparent conserve ses contours tels qu'ils ont été dessinés. Les stickers enregistrés mesurent au plus 512 sur 512 pixels, et les emojis au plus 256 sur 256 ; chacun est marqué avec son nom.

- Clique sur une vignette pour la garder ou l'ignorer. Les vignettes ignorées ne sont pas enregistrées.
- Modifie le nom sous une vignette pour la renommer.
- Clique sur **Redécouper avec un cadre** sur une vignette pour placer un cadre sur la planche entière. Fais glisser le cadre, tire ses coins ou dessine un nouveau cadre autour du sticker, puis clique sur **Utiliser ce cadre**.
- Clique sur **Ajouter un sticker** ou **Ajouter un emoji** pour découper un élément qui a été oublié.
- Clique sur **Redécouper** pour recommencer le découpage et annuler tes cadres.

### Écrire toi-même tout le prompt

Le prompt envoyé au modèle d'images est construit à partir des champs de la boîte de dialogue. Pour le modifier en entier, par exemple pour demander des stickers de choses que le personnage aime et pas seulement du personnage, clique sur **Modifier le prompt complet**. Il est envoyé exactement tel que tu l'écris. Les changements dans les autres champs ne sont ajoutés que lorsque tu cliques sur **Reconstruire**, ce qui remplace aussi tes modifications. Clique sur le bouton de fermeture à côté de **Reconstruire** pour revenir au prompt construit.

## Marquer une image de la galerie comme emoji ou sticker personnalisé

Un emoji personnalisé est une petite image insérée dans le texte, écrite `:name:`. Un sticker est une image plus grande affichée en bloc, écrite `sticker:name:`. Les deux ne fonctionnent que dans les chats en mode Conversation, le mode façon messagerie.

1. Ouvre **Images → Galerie** et sélectionne **Images**.
2. Clique sur le petit bouton de marquage dans le coin supérieur gauche de l'image (infobulle **Tag as emoji or sticker**).
3. Clique sur **Make emoji** (en faire un emoji) ou sur **Make sticker** (en faire un sticker).
4. Dans la boîte de dialogue **Custom Emoji** ou **Custom Sticker**, saisis un nom et confirme.

Un nom compte de 1 à 32 lettres minuscules, chiffres et tirets bas. Les autres caractères sont convertis à ta place : "Big Grin" devient ainsi `big_grin`.

Si ça n'a pas marché : une image d'emoji ne doit pas dépasser 256 sur 256 pixels, et un sticker 512 sur 512. Si l'image est trop grande, une erreur s'affiche et rien n'est marqué.

### Gérer une image marquée

Une fois l'image marquée, son bouton en surimpression affiche le nom. Clique dessus pour d'autres options :

- **Rename** (renommer) change le nom.
- **Switch to sticker** (passer en sticker) ou **Switch to emoji** (passer en emoji) change le type. La limite de taille du nouveau type est vérifiée : un sticker de plus de 256 sur 256 pixels ne peut donc pas devenir un emoji. Une erreur s'affiche et le type reste inchangé.
- **Remove emoji** (retirer l'emoji) ou **Remove sticker** (retirer le sticker) retire le marquage. L'image reste dans la galerie.

Un emoji ou un sticker marqué dans la galerie ne fonctionne que pour ce seul personnage ou persona, dans les chats en mode Conversation qui l'incluent. C'est indépendant des collections globales d'emojis et de stickers de la zone de rédaction des messages. Si un nom de la galerie correspond à un nom global, c'est la version de la galerie qui l'emporte dans ce chat. L'unicité des noms n'est pas vérifiée : choisis donc un nom distinct pour chaque image.

## Utiliser une image de galerie comme arrière-plan

Une image marquée comme arrière-plan apparaît, prête à être sélectionnée, dans chaque chat auquel participe le personnage (ou le persona) et peut représenter un lieu comme sa chambre.

1. Ouvre **Images → Galerie** et sélectionne **Images**.
2. Clique sur le bouton de tag dans le coin supérieur gauche de l'image et choisis **Use as background** (utiliser comme arrière-plan).
3. Saisis les lieux représentés, séparés par des virgules, comme `{{char}}'s bedroom, {{char}}'s room`, ou laisse le champ vide. Dans la galerie d'un persona, utilise `{{user}}`.

Le bouton affiche alors **Background:** (arrière-plan) suivi des lieux. Clique dessus pour choisir **Edit places** (modifier les lieux) ou **Remove background tag** (retirer le tag d'arrière-plan). Pour savoir comment ces images s'affichent dans les chats, voir [Les arrière-plans qui suivent un personnage](../roleplay/backgrounds.md#backgrounds-that-follow-a-character).

Les images peintes dans un chat peuvent être déplacées ici depuis la galerie du chat avec le bouton en forme de personne. Voir [La galerie du chat](../chats/chat-gallery.md#per-image-actions).

L'export au format **Marinara Native** conserve chaque étiquette (emoji, sticker et arrière-plan) avec la galerie.

## Décrire les images

Toute image de galerie peut avoir une courte description de ce qu'elle représente. Les chats Conversation utilisent les descriptions des emojis et stickers marqués pour choisir lesquels proposer (voir [Décrire les emojis et les stickers](../conversation/emoji-stickers-gifs.md#describe-emojis-and-stickers)). Une description est enregistrée avec l'image et l'accompagne dans un export **Marinara Native**.

- Pour en écrire une, clique sur le bouton de tag dans le coin supérieur gauche de l'image et choisis **Ajouter une description**, ou **Modifier la description** pour la changer.
- Pour les faire écrire par l'IA, clique sur **Sélectionner des images**, choisis les images, puis clique sur **Décrire avec l'IA**. Le modèle **Lecture d'images** regarde chacune d'elles et rédige une courte description. Si certaines en ont déjà une, choisis de décrire seulement celles qui n'en ont pas, ou de toutes les décrire à nouveau.

Avant de commencer : les descriptions par l'IA nécessitent un modèle capable de lire les images. Marinara utilise le modèle **Lecture d'images** si tu en définis un sous **Behind the scenes** (en coulisses) dans les réglages de connexion, et sinon le modèle de tes agents. Jusqu'à 8 images sont envoyées à la fois : une grande sélection prend donc un moment.

La galerie propre à un chat propose le même bouton **Décrire avec l'IA** en mode sélection.

<a id="reuse-a-gallery-image-in-messages-and-greetings"></a>

## Réutiliser une image de galerie dans les messages et les salutations

Toute image de la galerie d'un personnage peut s'afficher dans le texte du chat : une salutation, un message d'exemple ou un message envoyé par le personnage. Passe le pointeur sur une image de la galerie et clique sur **Copy image reference** (copier la référence de l'image), l'icône de lien. Un fragment de Markdown est copié, à coller partout où le personnage parle :

```text
![sunset selfie](card://self/gallery/k3m2xq7.png)
```

`self` désigne le personnage qui prononce ce message. À l'affichage du message, Marinara remplace `self` par ce personnage et charge l'image depuis sa galerie.

Cela fonctionne dans :

- **First Message** (message d'accueil), **Alternate Greetings** (salutations alternatives) et **Example Dialogue** (exemples de dialogue) sur la fiche de personnage. L'aperçu Markdown du champ affiche l'image pendant que tu modifies le texte.
- Tout message envoyé par un personnage, en mode Roleplay comme en mode Conversation.
- Les chats de groupe. Dans une réponse à plusieurs intervenants, `self` est résolu pour chaque intervenant. Si la galerie de l'intervenant ne contient pas le fichier, Marinara le cherche chez les autres personnages du chat, dans l'ordre du chat. Si deux personnages ont le même nom de fichier, l'image propre à l'intervenant l'emporte.

Cela ne fonctionne pas dans :

- **Tes propres messages**. Ils n'ont pas de personnage qui parle : une référence `self` s'affiche donc comme une image cassée. Pour publier toi-même l'image d'un personnage, utilise l'insertion du navigateur de ressources du chat, qui écrit la forme complète `card://characters/<id>/...`.
- **Les messages système**. Ils n'affichent pas les images Markdown : la référence s'affiche donc comme du texte.
- **Les galeries de persona**. Tes messages n'ont pas d'intervenant : utilise donc la forme de persona `card://personas/<id>/gallery/<file>`.

Un lien complet contient l'id interne du personnage, et les id sont régénérés à l'import d'un personnage : les liens complets se brisent donc pour toute personne avec qui tu partages le personnage. La forme `self` ne contient aucun id. Elle résiste à un export puis un import **Marinara Native**, car les images de la galerie voyagent dans l'export avec leur nom de fichier. Les exports **Compatible PNG Card** et **Compatible JSON** n'incluent pas la galerie : aucune référence de galerie ne peut donc fonctionner après un partage de ce type. Utilise **Marinara Native** quand un personnage utilise des images de galerie.

<a id="save-web-images-from-greetings"></a>

### Enregistrer les images web des salutations

Beaucoup de fiches affichent dans leurs salutations des images venues d'autres sites web, et ces liens peuvent cesser de fonctionner. Quand **First Message** ou **Alternate Greetings** affichent des images web, **Dialogue & Greetings** (dialogues et salutations) propose un bouton **Save images locally** (enregistrer les images localement).

1. Ouvre l'onglet **Card** (fiche) et trouve **Dialogue & Greetings**.
2. Clique sur **Save images locally**. Marinara télécharge les images dans la galerie et remplace chaque lien par une référence `card://self/gallery/...`.
3. Clique sur **Save** (enregistrer) pour conserver les nouveaux liens.

Rien n'est téléchargé tant que tu ne cliques pas sur le bouton. Seules les images PNG, JPEG, GIF et WebP d'au plus 10 Mo et 40 mégapixels sont enregistrées. Les liens vers ton propre ordinateur ou ton réseau domestique sont refusés. Une image qui ne peut pas être enregistrée garde son lien web, et un avertissement en indique la raison.

**Restore web links** (restaurer les liens web) remet les liens d'origine dans les salutations. Les copies enregistrées restent dans la galerie jusqu'à ce que tu les supprimes. Les images des lorebooks ne sont pas concernées.

<a id="which-videos-are-listed"></a>

## Quelles vidéos sont listées

Le sous-onglet **Videos** liste les vidéos de scène générées dans les chats avec ce personnage, ainsi que les extraits d'appel vidéo. Le personnage qui liste une vidéo dépend de sa provenance :

- Un message vidéo de Conversation est listé pour les personnages qu'il montre : celui qui l'a envoyé et toute personne qu'il nomme. Un prénom suffit quand personne d'autre dans le chat ne le porte, à condition qu'il soit écrit avec une majuscule. Tout le monde dans le chat est inclus quand le texte demande une photo ou un selfie de groupe. Les noms entre guillemets ne comptent pas.
- La galerie de ton persona ne liste un extrait que s'il nomme ton persona.
- Les vidéos plus anciennes, et celles des chats Roleplay et Game Mode, sont listées pour chaque personnage et pour le persona de leur chat.

## Guides associés

- [Créer et modifier des personnages](creating-and-editing-characters.md)
- [Personas](personas.md)
- [Emojis, stickers et GIF personnalisés](../conversation/emoji-stickers-gifs.md)
- [Des arrière-plans qui suivent l'histoire](../roleplay/backgrounds.md)
- [La galerie du chat](../chats/chat-gallery.md)
