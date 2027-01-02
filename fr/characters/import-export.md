# Importer et exporter des fiches de personnage

Une fiche de personnage est un fichier unique qui contient un personnage : son nom, sa description, sa personnalité, ses salutations et, souvent, un avatar. Importe des fiches pour ajouter des personnages venus d'autres applications et d'autres sites. Exporte tes propres personnages pour les sauvegarder ou les partager.

<a id="importing-a-character"></a>

## Importer un personnage

Avant de commencer : il te faut un fichier de fiche de personnage sur ton appareil. Pour trouver plutôt des fiches en ligne, voir [navigateur de fiches](bot-browser.md).

1. Ouvre **Bibliothèque**, puis **Personnages**.
2. Clique sur **Importer** en haut. Le bandeau **Importer un personnage** s'ouvre en haut de la page, au-dessus de tes fiches, avec les options d'import.
3. Règle les options d'import dans le bandeau si tu le souhaites, puis clique sur **Parcourir…** et choisis tes fichiers. Tu peux en choisir plusieurs et mélanger les types. Les options s'appliquent à tous les fichiers de ce lot. Tu peux aussi déposer des fichiers sur le bandeau. Pour importer depuis une page Chub ou JannyAI, colle plutôt son lien dans **Lien** et clique sur **Ouvrir** : la fiche s'ouvre dans [Parcourir en ligne](bot-browser.md#open-a-card-from-a-link), où **Importer** la télécharge.
4. Attends la liste des résultats dans le bandeau. Chaque fichier affiche une coche verte, ou une marque rouge avec une erreur. Le texte est `Imported "Name"`, `Imported "Name" with its embedded lorebook` ou `Imported "Name" without creating the embedded lorebook`.
5. Chaque personnage importé propose **Ouvrir** (son éditeur) et **Start a chat** (démarrer un chat) sous sa ligne, et un message avec **Ouvrir** apparaît aussi quand une seule fiche a été importée. Tu peux aussi retrouver le nouveau personnage dans **Personnages**. Clique sur **Fermer** ou **×** pour masquer le bandeau.

La fenêtre reste ouverte avec une liste de résultats quand quelque chose demande ton attention : un fichier a échoué (une marque rouge avec une erreur), tu as ignoré une fiche, un lorebook intégré n'a pas pu être créé, ou **Split description into fields** a déplacé du texte.

Marinara accepte quatre types de fichiers :

| Type de fichier | De quoi il s'agit |
| --- | --- |
| **.json** | Une fiche enregistrée sous forme de texte. Les exports Marinara (`.marinara.json`) sont aussi des fichiers .json. |
| **.png** | Une image de fiche, avec les données de la fiche dissimulées dans l'image. |
| **.charx** | Un paquet de fiche, enregistré sous forme de fichier zip. |
| **.marinara** | Un fichier d'export Marinara. |

Un export Marinara conserve le plus de détails. Les autres types viennent de SillyTavern, Chub, Risu et d'outils similaires.

Si ça n'a pas marché : lis le message rouge à côté du fichier. Les autres fichiers du lot sont tout de même importés.

<a id="import-options"></a>

### Options d'import

| Option | Choix |
| --- | --- |
| **Tags de la fiche** | **Tous** (par défaut) : conserver tous les tags. |
| | **Aucun** : les ignorer. |
| | **Existing only** : garde les tags déjà présents dans ta bibliothèque. |
| **Scripts regex** | **Ce personnage** (par défaut) : les règles s'appliquent à ce personnage. |
| | **Global** : les règles vont dans **Bibliothèque → Scripts regex** (**Presets → Regex** dans la disposition classique) et peuvent s'exécuter dans plusieurs chats. |
| **Lorebooks** | **Demander** (par défaut) : demander quand une fiche contient un lorebook intégré. Voir ci-dessous. |
| | **Tous** : importer aussi le lorebook de chaque fiche dans tes Lorebooks. |
| | **Masqués** : importer le lorebook de chaque fiche sans l'afficher dans ta liste de Lorebooks. Il fonctionne toujours pour son personnage. |
| | **Aucun** : garder les lorebooks uniquement dans les fiches. |
| **Description** | **Répartir la description dans les champs**, désactivé par défaut. Coche cette option pour sortir de **Description** les passages annoncés par un intitulé, comme la personnalité ou l'apparence, et les placer dans leurs propres champs. |
| **Import tags** (importer les tags) | **Tag imported** (activé par défaut) : ajoute le tag **Imported**. |
| | **Tag source** (activé par défaut) : ajoute l'origine du fichier : **ST** pour une fiche SillyTavern, **CharX** pour un fichier `.charx`, **Marinara** pour un export Marinara. |

Une fiche exportée par Marinara (tout fichier **Compatible** ou **Natif Marinara**) ne reçoit aucun des deux tags quand tu la réimportes, puisque c'est ta propre fiche qui revient. L'indication sous les cases le précise. Les fiches du [navigateur de fiches](bot-browser.md) reçoivent toujours le tag de leur site.

Les éléments importés conservent leur propre nom et leur propre description. Pour retrouver tout ce que tu as importé, choisis **Imported** dans le filtre **Tags** à côté de la recherche. Tous les bandeaux d'import de la bibliothèque (Characters, Personas, Lorebooks, Presets) et l'import de chat ont les deux mêmes cases **Import tags**. Le [Bot Browser](bot-browser.md) utilise le nom du site comme origine, par exemple **Chub**.

La date **Créé** d'un personnage importé correspond à la création de sa fiche : la date enregistrée dans la fiche si elle en a une, sinon celle du fichier sur ton ordinateur. **Mis à jour** correspond au moment de l'import. Mettre à jour un personnage depuis une fiche plus récente conserve sa date **Créé**. Le tri **Plus récents** ou **Plus anciens** utilise **Créé**.

Les scripts regex sont de petites règles de remplacement de texte. Garde **Character only**, sauf si tu veux ces règles partout. La répartition ne touche pas aux fiches de narrateur, d'univers ou à plusieurs personnages.

<a id="cards-with-a-built-in-lorebook"></a>

### Fiches avec un lorebook intégré

Un lorebook est un ensemble de faits de contexte que l'IA consulte pendant un chat. Si une fiche en contient un et que **Lorebooks** est réglé sur **Demander**, l'import s'interrompt et affiche **Lorebook intégré trouvé**. Chaque fichier est listé avec son nombre d'entrées. Choisis une option pour tout le lot :

- **Importer le lorebook** crée aussi un lorebook Marinara indépendant, lié au personnage.
- **Importer en masquant** le crée aussi, sans l'afficher dans ta liste de Lorebooks. Il fonctionne toujours pour son personnage. Choisis cette option si le lorebook ne concerne que ce personnage et que tu ne veux pas le voir parmi tes propres lorebooks.
- **Ne pas importer** garde le lorebook uniquement dans la fiche.

Pendant que l'import attend une réponse ici ou dans **Déjà dans ta bibliothèque**, les fichiers que tu déposes ou choisis ne sont pas perdus : le bandeau indique combien attendent et ils sont importés dès ta réponse. Le récapitulatif compte ensuite tous les fichiers, avec les fiches ignorées (ou annulées) indiquées comme **Ignoré**, séparément des fiches importées.

### Importer un dossier SillyTavern complet

Pour déplacer une installation SillyTavern entière, utilise l'importateur par lot dans **Paramètres**, sur l'onglet **Imports**. Il récupère ensemble les personnages, les chats, les presets et les lorebooks. Voir [Importer depuis SillyTavern](../data/importing-from-sillytavern.md).

<a id="update-a-character-you-already-have"></a>

## Mettre à jour un personnage que tu as déjà

Quand l'auteur d'une fiche publie une nouvelle version, tu peux mettre à jour ta copie sur place au lieu d'en ajouter une deuxième. Le personnage conserve son **Title / comment** (titre / commentaire), ses chats, ses souvenirs, sa galerie, ses sprites, son dossier, son étoile de favori, ses couleurs et tes propres tags. Sa fiche actuelle est d'abord enregistrée dans **Historique des versions** (même si l'enregistrement automatique des versions est désactivé), pour que tu puisses revenir en arrière.

### Depuis le bandeau d'import

1. Importe le nouveau fichier de fiche comme d'habitude (étapes ci-dessus).
2. S'il ressemble à un personnage que tu as déjà, l'import s'interrompt sur **Déjà dans ta bibliothèque**, et la fenêtre remonte jusqu'à lui. Marinara reconnaît une fiche téléchargée depuis la même page du navigateur de fiches, ou portant le même nom et le même créateur. La raison s'affiche sous chaque choix.
3. Pour chaque fiche, choisis une option :
   - **Mettre à jour "Name"** : mettre à jour ce personnage sur place. C'est l'option par défaut uniquement pour une fiche provenant de la même page du navigateur de fiches.
   - **Mettre à jour un autre personnage…** : choisir n'importe quel personnage dans une liste. Utilise cette option pour une fiche arrivée par un autre chemin, par exemple d'un site web à SillyTavern puis à Marinara, et dont le nom ou le créateur ne correspond donc plus.
   - **Ajouter comme nouveau personnage** : garder les deux. C'est l'option par défaut quand seuls le nom et le créateur correspondent, par exemple pour une fiche que tu as exportée toi-même : rien n'est donc écrasé sans ton choix.
   - **Passer cette fiche** : l'ignorer.
4. Choisis si tu veux **Utiliser l'image de la nouvelle fiche**, et ce qu'il faut faire des **Notes du créateur** (voir ci-dessous).
5. Clique sur le bouton sous les choix. Pour une seule fiche, il indique ce qu'il fera (**Mettre à jour "Name"**, **Ajouter comme nouveau personnage** ou **Passer cette fiche**) ; pour plusieurs, il indique **Continuer**. **Annuler** ignore les fiches, et le résultat indique combien ont été ignorées. Si la fiche contient un lorebook intégré, l'étape suivante te demande quoi en faire comme d'habitude. Le lorebook lié au personnage mis à jour reçoit les nouvelles entrées, sans être copié une deuxième fois.
6. La fenêtre se ferme et un message indique `Updated "Name". Its old card is in Version history.` Si tu as ignoré une fiche, la fenêtre reste ouverte et affiche les résultats.

### Depuis l'éditeur de personnage

1. Ouvre le personnage et enregistre d'abord les modifications éventuelles.
2. Clique sur **⋯** en haut et choisis **Mettre à jour depuis un fichier de fiche…**.
3. Choisis la fiche plus récente (.png, .json ou .charx), vérifie les choix et clique sur **Mettre à jour**.

Pour un personnage téléchargé depuis le [navigateur de fiches](bot-browser.md), le même menu propose **Rechercher une mise à jour**. Il ouvre la page de cette fiche dans le navigateur de fiches, où tu peux comparer et importer la nouvelle version.

### Notes du créateur

Les notes du créateur sont les notes de l'auteur au sujet de la fiche, et certaines personnes y conservent du CSS personnalisé. Choisis une option :

| Choix | Ce qui se passe |
| --- | --- |
| **Fusionner mes notes et les siennes** (par défaut) | Ton texte et ton CSS restent. Les lignes ajoutées par l'auteur sont insérées avant ton premier bloc de style, et celles qu'il a retirées sont supprimées si tu ne les avais pas modifiées. Si tu n'as jamais modifié les notes, elles deviennent simplement celles de la nouvelle fiche. |
| **Utiliser les notes de la fiche** | Tes notes sont remplacées par celles de la fiche. |
| **Garder mes notes** | Tes notes restent exactement telles quelles. |

Les fiches importées avant cette fonctionnalité ne conservent pas leurs notes d'origine : la première fusion ajoute donc seulement les lignes que tu n'as pas encore.

### Annuler une mise à jour

Ouvre le personnage, trouve **Historique des versions** sous **Détails** et restaure la version d'avant la mise à jour. Voir [Historique des versions](creating-and-editing-characters.md#version-history).

## Exporter un personnage

1. Ouvre le personnage dans l'éditeur.
2. Clique sur **⋯** en haut, puis sur **Exporter le personnage**. La fenêtre **Exporter le personnage** s'ouvre.
3. Choisis un format. Marinara télécharge le fichier.

| Format | Ce que tu obtiens | Idéal pour |
| --- | --- | --- |
| **Natif Marinara** | Un fichier `.marinara.json` avec les métadonnées Marinara, les sprites, les images de la galerie et les lorebooks attachés. | Déplacer un personnage d'une installation Marinara à une autre en gardant tous les détails. |
| **Compatible JSON** | Un fichier de fiche simple que les autres applications savent lire. Il abandonne les éléments propres à Marinara, comme les sprites et les images de la galerie. | Les autres applications qui lisent les fiches JSON. |
| **Fiche PNG compatible** | Une image de fiche avec les données intégrées à l'image. Elle exclut les sprites et les images de la galerie, sauf si tu coches **Inclure les sprites** (voir ci-dessous). | Les applications et les sites qui attendent une fiche PNG, comme SillyTavern, Chub et Risu. |

Quand le personnage a des sprites, la fenêtre affiche une case **Inclure les sprites** sous les formats, avec la taille qu'ils ajoutent au fichier (par exemple "environ 7,5 Mo de plus"). Elle est décochée au départ : les autres applications ignorent les sprites de Marinara, et ceux-ci peuvent multiplier la taille d'une fiche PNG. Coche-la quand le PNG est destiné à un autre utilisateur de Marinara, qui recevra alors les sprites à l'import. **Natif Marinara** les conserve toujours.

**Fiche PNG compatible** utilise l'avatar tel que tu l'as recadré dans l'éditeur : le cadrage reste donc le même dans les autres applications. Sans recadrage, l'image entière est utilisée.

Chaque format est créé à partir de la fiche enregistrée. Si l'éditeur contient des modifications non enregistrées, comme un recadrage que tu viens de définir, la fenêtre **Exporter le personnage** le signale et propose **Enregistrer les modifications** ; enregistre avant de choisir un format pour les inclure.

Les deux formats **Compatible** omettent ce qui ne concerne que ta bibliothèque : la manière dont la fiche a été importée, sa provenance et l'interrupteur d'historique des versions. Le court **Résumé** de Marinara est placé dans l'extension Marinara de la fiche et revient quand tu importes le fichier dans Marinara.

Si le personnage a un lorebook lié depuis **Lorebooks** qui n'est pas intégré à la fiche, le fichier ne le contiendra pas. La fenêtre **Exporter le personnage** le signale avant que tu choisisses un format :

- Un lorebook de **personnage** peut accompagner la fiche : utilise d'abord **Intégrer à la fiche** dans la section **Lorebook** du personnage.
- Un lorebook de **monde** (ou tout lorebook qui n'est pas un lorebook de personnage) est toujours lié, jamais intégré : aucun format ne le contient donc. La fenêtre propose pour chacun un bouton **Exporter**, qui le télécharge dans son propre fichier Compatible JSON à envoyer avec la fiche.

Les deux formats **Compatible** ajoutent les champs **Backstory** (histoire du personnage) et **Appearance** (apparence) non vides à la **Description** standard, pour que les autres applications conservent ces informations. Ta fiche enregistrée ne change pas.

Les trois formats conservent le **Title / comment** du personnage, la courte note sous son nom. Si tu importes le fichier dans Marinara comme nouveau personnage, ou si quelqu'un avec qui tu partages la fiche le fait, ce personnage a la même note. Les autres applications l'ignorent.

La [Préparation du joueur](interactive-onboarding.md) d'une fiche est conservée par **Natif Marinara** et **Fiche PNG compatible** : la fiche pose donc toujours ses questions quand quelqu'un l'importe dans Marinara. **JSON compatible** l'omet.

## Exporter plusieurs personnages d'un coup

1. Ouvre **Library → Characters** (Bibliothèque → Personnages).
2. Clique sur **Select** (sélectionner) à côté du titre de la page (l'icône de coche) et clique sur les personnages voulus.
3. Clique sur **Export** (exporter) dans la barre du bas. Marinara télécharge `marinara-characters.zip`.

Le zip contient un fichier **Natif Marinara** par personnage. L'export par lot ne propose ni PNG ni JSON. Pour ces formats, passe par l'export d'un seul personnage. Pour d'autres façons de sélectionner des personnages, voir [Organiser ta bibliothèque de personnages](library-organization.md#export-or-delete-many-characters).

## Guides associés

- [Créer et modifier des personnages](creating-and-editing-characters.md)
- [Card Browser : trouver et importer des personnages](bot-browser.md)
- [Importer depuis SillyTavern](../data/importing-from-sillytavern.md)
