# Vue d'ensemble des lorebooks

Un lorebook est un recueil de faits sur ton univers que l'IA lit quand leurs mots-clés apparaissent dans le chat. Utilises-en un pour les lieux, les factions, les histoires personnelles et les règles, pour ne pas avoir à les répéter dans chaque message.

Chaque lorebook contient des entrées. Une entrée a des mots-clés déclencheurs et un bloc de texte. Quand un mot-clé apparaît dans les messages récents du chat, Marinara ajoute le texte de l'entrée au prompt, le texte envoyé au modèle pour une réponse. Dans d'autres outils, les lorebooks s'appellent aussi World Info.

Par exemple, une entrée avec le mot-clé `Eldoria` et le texte ci-dessous fait connaître la ville à l'IA chaque fois que quelqu'un la mentionne.

```text
Eldoria is a rainy port city ruled by a council of nine merchants.
```

La correspondance par mots-clés fonctionne avec n'importe quel modèle, sans aucune configuration. Pour une correspondance par le sens plutôt que par les mots exacts, voir [Recherche sémantique pour les lorebooks](semantic-search.md).

## Créer un lorebook et ajouter une entrée

1. Ouvre **Bibliothèque**, puis **Lorebooks**. Sur ordinateur, la Bibliothèque est la barre latérale à droite ; sur téléphone ou tablette à la verticale, c'est une page entière qui s'ouvre depuis **Bibliothèque** en haut à droite.
2. Clique sur **Nouveau lorebook** en haut. Un nouveau lorebook non enregistré s'ouvre sous forme de page.
3. Saisis un nom dans le champ **Name** (nom). Ce champ est obligatoire.
4. Ajoute une **Description** si tu veux.
5. Choisis une catégorie dans le menu **Category** (catégorie). La valeur par défaut est **Other**. Si tu comptes lier ce lorebook à un personnage, choisis **Character**, car le sélecteur du personnage n'affiche que cette catégorie.
6. Clique sur **Enregistrer** en haut. Rien n'est enregistré avant cette étape. Le lorebook est enregistré et s'ouvre sous forme de page, avec ses entrées listées à gauche. Il n'y a pas d'onglets : **Réglages du lorebook**, en haut, contient les réglages du lorebook entier.
8. Clique sur **Nouvelle entrée** au-dessus de la liste des entrées. La nouvelle entrée, nommée **Nouvelle entrée**, s'ouvre dans l'éditeur d'entrée. Sur ordinateur, elle remplit le côté droit de la page ; sur téléphone ou tablette à la verticale, elle s'ouvre en pleine page.
9. Saisis un nom dans **Nom**, par exemple `Eldoria`.
10. Dans **Clés principales**, tape `Eldoria` et appuie sur <kbd>Enter</kbd>.
11. Dans **Contenu**, écris le texte destiné à l'IA.
12. Clique sur **Enregistrer** en haut. Le haut affiche **Modifications non enregistrées** tant que tu ne le fais pas, puis **Enregistré**.

L'entrée rejoint le prompt chaque fois que son mot-clé correspond. Pour les mots-clés, la position et le déclenchement, voir [Les entrées de lorebook : mots-clés, position et déclenchement](entries.md).

Si ça n'a pas marché : vérifie que le lorebook est actif dans le chat (voir plus bas), que son interrupteur **Activé** est allumé, et que le mot-clé apparaît dans les derniers messages. Marinara n'examine que le nombre de messages indiqué par le réglage **Profondeur d'analyse**.

## Rendre un lorebook actif dans un chat

L'IA ne reçoit les entrées d'un lorebook que si celui-ci est actif dans le chat ouvert. Il y a trois façons de l'activer.

| Façon | Où la régler | Actif dans |
| --- | --- | --- |
| Global | L'interrupteur **Actif dans tous les chats (global)** dans **Réglages du lorebook**, activé | Tous les chats |
| Lié | **Personnages liés** et **Personas liés** dans **Réglages du lorebook**, ou l'éditeur de personnage ou de persona | Les chats avec ce personnage ou ce persona |
| Ajouté à un seul chat | **Réglages du chat → Lorebooks**, ou le bouton de chat sur une ligne du panneau **Lorebooks** | Ce chat uniquement |

Un lorebook ne peut pas être à la fois global et lié. Quand l'interrupteur est désactivé (**Désactivé : uniquement là où il est lié ci-dessous**), le texte à côté indique où il est actif, par exemple **Pas encore actif dans un chat**. L'activer efface ses liens vers des personnages et des personas au moment de l'enregistrement.

Pour donner les mêmes liens à un autre lorebook, clique sur **Copier les liens** dans l'onglet **Vue d'ensemble**, ouvre l'autre lorebook, clique sur **Coller les liens** et enregistre. Le collage ajoute les liens à ceux que ce lorebook a déjà.

Un lorebook actif a quand même besoin que son interrupteur **Enabled** soit allumé. Pour les liens, voir [Lier des lorebooks à des personnages et à des personas](linking-to-characters.md).

## Les Réglages du lorebook

Ouvre un lorebook et clique sur **Réglages du lorebook** en haut pour régler le comportement du lorebook entier. Clique sur **Enregistrer** après les avoir modifiés.

| Réglage | Rôle | Par défaut |
| --- | --- | --- |
| **Profondeur d'analyse** | Le nombre de messages récents que Marinara examine à la recherche de mots-clés. 0 analyse tout le chat. | 2 |
| **Budget de tokens** | Le nombre maximal de tokens que ce lorebook peut ajouter à une réponse. 0 signifie aucune limite. | 2048 |
| **Limite d'entrées** | Le nombre maximal d'entrées que ce lorebook peut ajouter à une réponse. Plage de 1 à 1000. | 100 |
| **Profondeur max.** | Le nombre de passes supplémentaires pour la récursivité. Affiché seulement quand **Recursive** (récursif) est activé. Plage de 1 à 10. | 3 |

Les tokens sont de petits morceaux de texte que les modèles comptent ; en anglais, un token vaut environ trois quarts de mot. Pour le rôle de chaque limite et le sens de la récursivité, voir [Budgets de tokens et récursivité des lorebooks](token-budgets.md).

**Réglages du lorebook** propose aussi ces interrupteurs. **Activé** et **Actif dans tous les chats (global)** occupent des lignes de pleine largeur sous **Tags**, avec l'interrupteur à droite, comme dans les réglages.

- **Activé** (**Les entrées peuvent s'activer**) active ou désactive le lorebook entier. Il est activé par défaut.
- **Actif dans tous les chats (global)** rend le lorebook actif dans tous les chats.
- **Recursive** autorise le texte d'une entrée activée à déclencher d'autres entrées. Il est désactivé par défaut.
- **Vecteurs** permet aux entrées de correspondre aussi par le sens. Un nouveau lorebook reprend la valeur de **Vecteurs activés pour les nouveaux lorebooks** dans **Paramètres → Avancé → Fonctionnalités** (désactivé par défaut), ou le choix fait dans la fenêtre **Créer un lorebook**. Les mots-clés fonctionnent dans les deux cas.

Le panneau **Semantic search (embeddings)** (recherche sémantique), sous les interrupteurs, est traité dans [Recherche sémantique pour les lorebooks](semantic-search.md).

## Donner une image à un lorebook

L'image s'affiche sur la page **Lorebooks** (dans le tableau et les vignettes de la galerie) et dans les sélecteurs de lorebooks.

1. Ouvre le lorebook et clique sur **Book settings** (réglages du livre). **Image** se trouve à côté de **Nom** et **Catégorie** (en dessous dans une fenêtre étroite).
2. Clique sur **Téléverser** (ou **Remplacer**) et choisis un fichier, ou clique sur **Générer avec l'IA** pour créer une couverture avec ta connexion de génération d'images. **Générer avec l'IA** apparaît une fois que tu en as configuré une.
3. Clique sur **Ajuster le recadrage** (ou sur la petite image). Fais glisser le carré sur l'image pour choisir la partie visible, et tire ses coins pour le redimensionner.
4. Clique sur **Enregistrer**.

Une nouvelle image n'est pas recadrée au départ. Pour retirer l'image, ouvre **Ajuster le recadrage** et clique sur **Retirer**.

Dans la disposition classique, l'image se trouve dans la section **Image** en haut de l'onglet **Overview** du lorebook, avec les mêmes boutons.

## La page Lorebooks

Ouvre **Library → Lorebooks** (Bibliothèque → Lorebooks). En haut se trouvent **Parcourir en ligne** (les lorebooks à télécharger depuis Chub, voir [Importer et exporter des lorebooks](import-export.md#download-a-lorebook-from-chub)), **Import** (importer, voir [Importer et exporter des lorebooks](import-export.md)) et **New lorebook** (nouveau lorebook). En dessous :

- **All kinds** (tous les types) limite la liste aux lorebooks **Global**, **World**, **Character**, **NPC** ou **Spellbook**.
- **List** (liste) et **Gallery** (galerie) permettent de passer d'un tableau à des vignettes illustrées.
- Le menu de tri propose **Recently edited** (modifiés récemment), **A to Z**, **Z to A** et **My order** (mon ordre).

Clique sur un lorebook pour l'ouvrir.

Dans une fenêtre très large (environ 2 560 pixels ou plus), un panneau latéral à côté de la liste affiche le lorebook sur lequel repose le pointeur de ta souris (ou celui auquel tu accèdes au clavier) : ses entrées sous forme de tableau avec leurs mots-clés, leurs tokens et leurs conditions de déclenchement, ainsi que le texte de l'entrée sur laquelle tu cliques. Un clic sur un lorebook, ou <kbd>Enter</kbd>, l'ouvre comme sur tous les autres écrans. Son éditeur est alors centré, avec la même largeur que les autres pages de la bibliothèque. Le panneau propose **Ouvrir l'éditeur**, **Ouvrir à côté** (vue fractionnée) et **Masquer le panneau**. Voir [Le panneau latéral](../characters/library-organization.md#very-wide-windows-the-side-panel).

### Organiser tes lorebooks

- Le bouton **⋯** à la fin d'une ligne (ou un clic droit sur la ligne) propose **Tags**, **Duplicate** (dupliquer), **Move to folder** (déplacer vers un dossier), **Export**, **Select** et **Delete**. Sur un écran tactile, maintiens la ligne appuyée. **Duplicate** copie le lorebook avec toutes ses entrées et ouvre la copie. **Tags** ajoute au lorebook un des tags de la page ou le retire, et **Nouveau tag…** en crée un nouveau.
- Fais glisser une ligne au-dessus ou en dessous d'une autre pour définir ton propre ordre. Le menu de tri passe à **My order**.
- **New folder** (nouveau dossier, l'icône de dossier à côté du titre) ajoute un dossier de bibliothèque. Fais glisser un lorebook dessus, ou utilise **Move to folder**. Ces dossiers sont distincts des dossiers d'entrées à l'intérieur d'un lorebook. Clique sur un dossier pour le replier, et utilise son bouton **⋯** pour le renommer ou le supprimer. Supprimer un dossier conserve ses lorebooks.
- **Supprimer** déplace le lorebook dans **Suppressions récentes**, avec **Annuler** dans le message de confirmation. Restaure-le dans les 30 jours pour le retrouver avec ses entrées et ses liens aux personnages et aux chats. Voir [Suppressions récentes](../chats/managing-chats.md#recently-deleted).
- **Select** (l'icône de coche à côté du titre) ajoute une case à cocher sur chaque ligne. Choisis des lorebooks, puis utilise la barre du bas : **Move to folder**, **On or off** (activé ou désactivé), **Export** (un fichier `marinara-lorebooks.zip`) ou **Delete**.

## Dans la disposition classique : le panneau Lorebooks

Le panneau classique affiche les mêmes dossiers et le même ordre sous forme de liste. En haut du panneau, **Télécharger** ouvre le navigateur de fiches sur les lorebooks à télécharger, et **Ouvrir la bibliothèque** ouvre la bibliothèque de lorebooks, une vue pleine page de tes lorebooks avec leurs images, leurs descriptions et leur nombre d'entrées. Clique sur un lorebook pour le voir en plus grand ; **Modifier le lorebook** ouvre l'éditeur, et **Actif** active ou désactive le lorebook pour tous les chats.

En dessous se trouvent deux boutons.

- **Ajouter** ouvre la fenêtre **Créer un lorebook**.
- **Importer** ouvre le bandeau **Importer le lorebook** en haut de la page, avec les options d'import et un bouton **Parcourir…**. Voir [Importer et exporter des lorebooks](import-export.md).

Sous les boutons :

- **Rechercher des lorebooks** filtre par nom, description, nom du personnage ou du persona lié, et tags. `tag:name` fonctionne ici aussi.
- **Tags**, à côté du champ de recherche, affiche uniquement les lorebooks avec tous les tags que tu choisis, ou **Sans tag**. Voir [Tags](../characters/library-organization.md#tags).
- **Sort order** (ordre de tri) propose **Manual order** (ordre manuel), **A-Z**, **Z-A**, **Newest**, **Oldest**, **Le plus de tokens** et **Le moins de tokens**. Les tris par taille utilisent la taille estimée de toutes les entrées d'un lorebook, y compris celles désactivées, qui s'affiche aussi sur chaque ligne. Avec **Manual order**, fais glisser les lorebooks à leur place, ou utilise <kbd>Alt</kbd>+<kbd>Up</kbd> et <kbd>Alt</kbd>+<kbd>Down</kbd>.
- **Plus d'actions** (les trois points) propose **Sélectionner des lorebooks**, qui active la sélection multiple pour **Activer**, **Désactiver**, **Déplacer**, **Exporter** ou **Supprimer** plusieurs lorebooks à la fois.
- **New folder** (nouveau dossier) crée un dossier de bibliothèque. Fais glisser un lorebook dessus. Sur téléphone, maintiens le lorebook appuyé, puis fais-le glisser. Ces dossiers sont distincts des dossiers d'entrées à l'intérieur d'un lorebook. Les dossiers peuvent contenir des dossiers : voir [Dossiers dans des dossiers](../characters/library-organization.md#folders-inside-folders).

Chaque ligne comporte un bouton qui ajoute le lorebook au chat ouvert, **Copier** (duplique le lorebook) et **Supprimer**. Ils apparaissent quand tu passes le pointeur sur la ligne, et restent toujours visibles sur mobile. Un lorebook désactivé affiche un badge **DÉSACTIVÉ**. Clique sur l'image pour la téléverser ou la remplacer.

### Les catégories

Une catégorie est une étiquette pour ta bibliothèque. Elle ne change pas le moment où le lorebook s'active. Les onglets sont **Tous**, **Actif** (les lorebooks pertinents pour le chat ouvert), **Monde**, **Personnage**, **PNJ**, **Grimoire** et **Autre**. Tu peux changer la catégorie d'un lorebook dans **Réglages du lorebook**, où **Autre** s'appelle **Sans catégorie**.

## Enregistrer un ensemble de lorebooks

Un ensemble de lorebooks est un groupe nommé de lorebooks que tu utilises en même temps, par exemple les lorebooks d'un même univers. Tu choisis tout le groupe d'un coup au lieu de choisir chaque lorebook. Un ensemble pointe vers tes lorebooks et ne les copie pas.

1. Sur la page **Lorebooks**, clique sur **Ensembles** (à côté de **Livres**), puis sur **Nouvel ensemble**. Dans le panneau classique **Lorebooks**, clique sur **Nouvel ensemble** ; le nouvel ensemble s'ouvre sous **Ensembles de lorebooks**.
2. Saisis un nom dans **Nom de l'ensemble**.
3. Clique sur **Choose lorebooks** (choisir des lorebooks) et coche les lorebooks de l'ensemble. Chaque modification s'enregistre toute seule.

Pour le modifier, clique dessus sous **Ensembles de lorebooks**. **Supprimer l'ensemble** supprime l’ensemble, mais garde ses lorebooks dans la bibliothèque. Un lorebook supprimé quitte tous les ensembles.

Choisis un ensemble dans **Utiliser un ensemble enregistré**, au-dessus de **Choisir des lorebooks**. Ce champ apparaît dès qu’un ensemble existe :

- Dans **Plus d'options → Lorebooks** sur la page de configuration d'un nouveau roleplay.
- Dans les lorebooks sources fixes d’un agent, comme Knowledge Router. Voir [Sources de connaissances : agents de récupération et de routage](../agents/knowledge-sources.md#choose-the-sources).

Choisir un ensemble remplace les lorebooks sélectionnés. Tu peux ensuite en ajouter ou en retirer pour ce chat ou cet agent sans modifier l’ensemble enregistré.

## Guides associés

- [Les entrées de lorebook : mots-clés, position et déclenchement](entries.md)
- [Budgets de tokens et récursivité des lorebooks](token-budgets.md)
- [Recherche sémantique pour les lorebooks](semantic-search.md)
- [Lier des lorebooks à des personnages et à des personas](linking-to-characters.md)
- [Importer et exporter des lorebooks](import-export.md)
- [Sources de connaissances : les agents Knowledge Retrieval et Knowledge Router](../agents/knowledge-sources.md)
