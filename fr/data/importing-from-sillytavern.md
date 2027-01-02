# Importer depuis SillyTavern

Amène tes données SillyTavern dans Marinara Engine. Importe un fichier à la fois, ou analyse un dossier SillyTavern complet et importe tout d'un coup.

Tu viens plutôt de Character.AI ou de JanitorAI ? Voir [Venir de Character.AI ou de JanitorAI](coming-from-character-ai.md).

## Ce que tu peux amener

| Données SillyTavern | Dans Marinara |
| --- | --- |
| Characters | Personnages |
| Chats et chats de groupe | Chats |
| Presets | Presets (les sections du prompt et les réglages d'échantillonnage du preset) |
| World Info | Lorebooks (des notes que l'IA lit quand certains mots apparaissent) |
| Backgrounds | Arrière-plans de chat |
| Personas | Personas (le profil qui te représente) |
| Scripts regex | Scripts regex (règles de recherche et de remplacement de texte) : ceux de chaque fiche, ceux d'un preset et les scripts globaux de `settings.json` (import de dossier) |
| Liens de lorebooks | Le livre World Info d'une fiche, le lorebook d'un persona, les livres supplémentaires d'un personnage et les livres activés pour tous les chats (import de dossier) |
| Variables de chat, raisonnement | Les variables du chat et le raisonnement de chaque réponse |

## Imports rapides d'un seul fichier

1. Ouvre **Paramètres → Données → Import SillyTavern**.
2. Clique sur le bouton qui correspond à ton type de fichier.
3. Choisis le fichier. **Importer un personnage (JSON/PNG)**, **Importer un preset (JSON)** et **Importer un lorebook (JSON)** ouvrent la même fenêtre que **Importer** dans la bibliothèque, avec les mêmes choix et le même bilan de ce qui a été importé ou non.

| Bouton | Fichier |
| --- | --- |
| **Importer un personnage (JSON/PNG)** | Un personnage en `.json` ou `.png`. |
| **Importer un chat (JSONL)** | Un journal de chat en `.jsonl` (un enregistrement JSON par ligne, le format dans lequel SillyTavern enregistre les chats). |
| **Importer un preset (JSON)** | Un preset en `.json`. |
| **Importer un lorebook (JSON)** | Un fichier World Info en `.json`. |

Au-dessus des boutons, **Tag imported** (tag importé) et **Tag source** (tag de source), tous deux activés par défaut, ajoutent les tags **Imported** et **ST** à ce que tu importes. Décoche l'une de ces options pour ne pas ajouter le tag correspondant. La fenêtre qui s'ouvre reprend ce choix au départ. Les imports gardent leur propre nom et leur propre description. Un script regex est une règle de recherche et remplacement pour du texte. Voir [Importer et exporter des fiches de personnage](../characters/import-export.md).

Si une fiche de personnage contient un lorebook, le bandeau Importer un personnage te demande quoi en faire : **Importer le lorebook** le garde comme un lorebook réutilisable, **Importer en masquant** le garde lié au personnage sans l'afficher dans la liste des lorebooks, et **Skip lorebook** importe seulement le personnage.

Après l'import d'une fiche, sa ligne indique ce qui l'accompagne : ses scripts regex, sa note de personnage (conservée comme **Prompt en profondeur**), les entrées de lorebook déplacées à l'endroit le plus proche et son lorebook World Info. Une fiche nomme son livre World Info, qui lui est lié quand un lorebook de ce nom est présent ici. Sinon, la ligne indique le nom du livre. Importe-le avec **Importer un lorebook (JSON)** pour le lier à la fiche.

Un fichier World Info seul n'a pas de réglage propre de profondeur d'analyse ou de récursion, puisque SillyTavern les garde dans ses réglages globaux. Il reçoit une profondeur d'analyse de 2, sans analyse récursive, sauf si ses entrées utilisent les interrupteurs de récursion (la récursion est alors activée), et l'import indique le choix appliqué. Modifie-les dans les réglages du lorebook.

**Importer un chat (JSONL)** crée un chat Roleplay, sauf si le fichier indique un autre mode, et l'ouvre. Un rapport indique ce qui a été importé : l'Author's Note, le persona, les variables du chat et les messages qui restent masqués à l'IA. Il reste affiché jusqu'à ce que tu cliques sur **Fermer**. Quand aucun persona ne porte le nom de l'utilisateur du chat, il propose **Créer le persona "name"**, qui crée ce persona et l'attribue au chat.

### Importer des scripts regex depuis un fichier JSON

SillyTavern exporte les scripts regex en fichiers `.json`. Ouvre Bibliothèque → **Scripts regex** et clique sur **Importer** en haut. Les scripts propres à une fiche sont importés avec elle, et les scripts globaux de `settings.json` avec l'import d'un dossier.

### Importer un chat dans le mode de ton choix

Pour choisir le mode, importe le fichier du chat depuis la liste **Chats** : clique sur l'onglet du mode voulu, puis sur le bouton **Importer** (la flèche de téléchargement) à côté de **Nouveau**. Un chat SillyTavern s'ouvre dans le mode de cet onglet. Voir [Importer un chat comme nouveau chat](../chats/export-import.md#import-a-chat-as-a-new-chat).

<a id="import-a-sillytavern-folder"></a>

## Importer un dossier SillyTavern

Avant de commencer : quand l'application mobile exécute Marinara directement sur le téléphone, l'import de dossier n'est pas disponible ; importe donc des fichiers individuels. L'assistant lit les fichiers sur l'ordinateur du serveur. Si SillyTavern est sur un autre ordinateur, copie d'abord son dossier (celui où tu as installé SillyTavern) sur l'ordinateur de Marinara. Sur l'ordinateur de Marinara, l'assistant fonctionne tout de suite. Depuis un autre appareil, définis le secret d'administration et saisis-le dans **Paramètres → Avancé → Sécurité**. Voir [Sauvegarder et restaurer Marinara](backup-and-restore.md) et la section "Privileged APIs (ADMIN_SECRET)" de la [référence de configuration du serveur](../CONFIGURATION.md).

1. Ouvre **Paramètres → Données → Import SillyTavern**.
2. Clique sur **Importer depuis un dossier SillyTavern**.
3. Choisis ton dossier SillyTavern. Choisis le dossier principal, d'habitude celui qui contient un dossier `data/` ou `public/`. Utilise l'une de ces méthodes :
   - Clique sur **Browse** et choisis le dossier.
   - S'il n'y a pas de sélecteur de dossier (un serveur distant), un navigateur de dossiers intégré s'ouvre. Il liste seulement les dossiers dans le dossier personnel de l'utilisateur qui exécute le serveur. Clique sur **Choisir ce dossier**.
   - Saisis le chemin dans **Dossier**, par exemple `/home/you/SillyTavern`. Un chemin saisi fonctionne s'il se trouve dans le dossier personnel de l'utilisateur qui exécute le serveur. Si le réglage `IMPORT_ALLOWED_ROOTS` du serveur est défini, il doit plutôt se trouver dans l'un des dossiers indiqués.
4. Clique sur **Analyser le dossier**. Marinara affiche combien d'éléments il a trouvés dans chaque catégorie.
5. Dans **Choisis précisément ce qu'il faut importer**, coche les éléments que tu veux. Chaque catégorie a des boutons **Tous** et **Aucun**, et une flèche qui affiche ou masque ses éléments individuels.
6. Clique sur **Importer la sélection**. Une barre de progression montre l'élément en cours et un compteur par catégorie.
7. Quand tout a été importé, la fenêtre se ferme et un message **Import terminé !** affiche le nombre pour chaque catégorie. Si quelque chose a échoué, a été ignoré ou est à vérifier, la fenêtre reste ouverte : lis les résultats et clique sur **Terminé**. Chaque ligne indique combien d'éléments ont été importés et combien ont été ignorés parce que tu les avais déjà. Sous les nombres, **Non importés** liste ce que le dossier contient sans fonctionnalité équivalente ici, et une courte liste indique combien de chats ont gardé leur note d'auteur, leur persona et leurs variables de chat, quels noms d'utilisateur SillyTavern n'avaient pas de persona ici, comment les presets placent World Info, quels réglages de preset ont été laissés de côté et quels lorebooks ont été liés ou rendus globaux. Le lorebook propre à un chat (le chat lore de SillyTavern) est activé dans ce chat quand le dossier contient ce lorebook. L'import d'un chat seul l'active quand un lorebook de ce nom est déjà présent ici ; sinon, le résultat le nomme, et tu peux l'ajouter dans **Réglages du chat > Lorebooks** après l'avoir importé.

**Ignorer les éléments déjà présents** (activé par défaut) ignore les personnages, les chats, les personas, les presets et les lorebooks que tu as déjà, qu'ils viennent d'un précédent import de dossier ou d'imports fichier par fichier. Un preset ou un lorebook est considéré comme déjà présent quand un élément du même nom porte la date du fichier : un fichier modifié dans SillyTavern est donc importé à nouveau comme une nouvelle copie. Un persona SillyTavern qui porte le même nom qu'un des tiens n'est pas copié : ses chats sont liés au tien. Un chat importé comme fichier individuel par une ancienne version n'est pas reconnu et est importé une nouvelle fois.

Sous **Clavier**, **Utiliser les touches de SillyTavern (Enter envoie en Roleplay, ←/→ changent de swipe, → sur le dernier swipe en crée un nouveau)** est désactivé par défaut. Coche cette option et, à la fin de l'import, Marinara active **Envoyer avec Entrée** pour Roleplay et **Flèches gauche/droite pour changer de swipe**, pour que les touches fonctionnent comme dans SillyTavern. Ce sont deux réglages ordinaires. Pour retrouver les mêmes touches sans importer, ou pour les désactiver, utilise **Utiliser les touches de SillyTavern** dans **Paramètres → En discussion → Zone de saisie** : un seul interrupteur pour les deux (le désactiver rétablit leurs valeurs par défaut). Tu peux aussi modifier chacun séparément au même endroit, sous **Zone de saisie** et **Modification et swipes**.

La plupart des éléments sont cochés au départ. Marinara laisse décochés les presets de base de SillyTavern, comme `deterministic`, `neutral` et les presets `universal-*`, et une bannière l'indique. Laisse-les décochés sauf si tu veux des copies.

Si l'analyse trouve des personnages, trois options de plus apparaissent :

**Tags de la fiche** (par défaut **Tous**) :

- **Tous** garde les tags source.
- **Aucun** les ignore.
- **Existing only** garde seulement les tags que tu as déjà.

**Scripts regex** (par défaut **Chaque personnage**) :

- **Chaque personnage** garde les scripts de chaque fiche limités à ce personnage. Les chats avec ce personnage commencent avec **Scripts regex ciblés** sur **Exclusif**, pour que les scripts modifient les messages de ce personnage, comme dans SillyTavern. Voir [Scripts regex](../extending/regex-scripts.md#the-per-chat-scoped-regex-scripts-setting).
- **Global** les ajoute dans **Bibliothèque → Scripts regex**, où ils s'exécutent dans tous les chats. Voir [Scripts regex](../extending/regex-scripts.md#manage-your-scripts).

**Lorebooks** (par défaut **Tous**), pour les lorebooks intégrés aux fiches de personnage :

- **Tous** importe le lorebook de chaque fiche dans la bibliothèque de lorebooks.
- **Masqués** l'importe sans l'afficher dans la bibliothèque de lorebooks. Il fonctionne toujours pour son personnage.
- **Aucun** garde les lorebooks uniquement dans les fiches.

Si ça n'a pas marché :

- "Could not find SillyTavern data directory." veut dire que Marinara ne peut pas lire ce dossier. Choisis le dossier principal de SillyTavern.
- "Marinara can only read folders inside your home folder" signifie que le dossier se trouve hors du dossier personnel de l'utilisateur qui exécute le serveur. Déplace le dossier SillyTavern dedans, ou demande à la personne qui gère le serveur d'autoriser son emplacement avec le réglage `IMPORT_ALLOWED_ROOTS`. Si ce réglage est défini, même un dossier choisi avec le sélecteur doit se trouver dans l'un des dossiers indiqués. Voir la [Référence de configuration du serveur](../CONFIGURATION.md).
- Si **Parcourir** reçoit un chemin saisi hors du dossier personnel, le navigateur de dossiers s'ouvre plutôt sur le dossier personnel.
- Si un élément échoue, Marinara l'ignore, garde le reste et le liste sous les avertissements à la dernière étape, par exemple `Character "Foo": error message`.

## Ce qui arrive à tes données

- Les fichiers de chat qui appartiennent à un personnage s'importent comme des branches d'un seul chat. Une branche est une copie d'un chat que tu continues séparément. Chaque chat prend le nom de son fichier SillyTavern, comme lors d'un import individuel. Un fichier encore nommé "New Chat" prend le nom du personnage.
- Les chats de groupe s'importent comme des chats Roleplay en mode **Individuel** : chaque personnage répond à son tour, dans l'ordre de parole de SillyTavern. Un fichier de chat de groupe seul lie chaque réponse au personnage du même nom déjà présent dans ta bibliothèque : importe donc d'abord les personnages ; les répliques d'un interlocuteur sans correspondance restent sans personnage.
- Les messages masqués à l'IA dans SillyTavern restent masqués.
- Les éléments importés gardent la date de dernière modification du fichier source, pas la date de l'import. Chaque message de chat garde la date que SillyTavern lui avait donnée.
- La **note de l'auteur** d'un chat est importée avec sa profondeur, sa fréquence et son rôle. Si SillyTavern la plaçait avant ou après la chaîne d'histoire, Marinara l'ajoute dans le chat à sa profondeur, et l'import le signale. Une note désactivée dans SillyTavern (fréquence 0) reste désactivée. Un export JSONL réécrit la note avec les clés propres à SillyTavern.
- Un fichier de chat reçoit ton preset de prompt par défaut, comme un chat que tu démarres ici, et un import seul le nomme. Sans preset par défaut, le chat n'en a aucun, et l'import le signale. Choisis-en un autre dans **Réglages du chat > Preset de prompt**. Un chat importé comme branche garde le preset du chat ouvert.
- Le **Prompt système** d'une fiche contenant `{{original}}` remplace le **Prompt principal** du preset dans les chats Roleplay à un seul personnage, comme dans SillyTavern : `{{original}}` devient le texte du prompt principal, qui n'est donc envoyé qu'une fois, et la fiche omet son prompt système. Un prompt principal dont **Forbid Overrides** était activé dans SillyTavern est conservé, tout comme le prompt principal du preset dans les chats de groupe. Un prompt système de fiche sans `{{original}}` est envoyé dans la fiche, comme avant.
- Un chat est lié au persona que SillyTavern utilisait : celui auquel il était verrouillé, sinon celui qui porte le même nom que l'utilisateur du chat. Importe les personas en même temps, ou crées-en d'abord un de ce nom. S'il n'y a aucune correspondance, le chat n'a pas de persona et l'import nomme le persona manquant.
- Un preset garde les deux emplacements World Info de SillyTavern. **World Info (avant)** et **World Info (après)** deviennent leurs propres sections, pour que les entrées placées après le personnage restent après lui. Un preset qui désactive l'une de ces sections laisse ces entrées de côté, comme SillyTavern. Un preset avec un seul emplacement World Info reçoit une section **World Info** qui envoie les deux. Un preset importé par une ancienne version peut avoir une seule section **World Info**. Pour le séparer, importe-le à nouveau, ou ajoute **Marqueur de lorebook (avant)** et **Marqueur de lorebook (après)** aux emplacements souhaités dans son **Ordre du prompt**, puis retire l'ancienne section **World Info**.
- Les entrées World Info placées autour de la note d'auteur de SillyTavern sont insérées à la profondeur 4 avec le rôle système, là où se trouve la note d'auteur (les entrées après la note suivent immédiatement celles qui la précèdent : leur ordre augmente de 1, et l'import le signale). Les entrées placées autour des messages d'exemple vont après les définitions des personnages. L'import indique combien ont été déplacées.
- Un preset apporte ses réglages d'échantillonnage : température, Top P, Top K, Min P, pénalités de fréquence et de présence, effort de raisonnement, préremplissage de l'assistant et **Fusionner les messages système**. Ce sont les valeurs de départ des chats qui utilisent le preset ; les valeurs propres à une connexion ou à un chat l'emportent toujours. La longueur maximale de réponse et la taille du contexte restent sur ta connexion, et l'import indique les nombres du fichier pour que tu puisses les y définir. La pénalité de répétition n'est pas conservée dans les presets : l'import indique sa valeur, et tu peux la définir dans **Paramètres avancés**, sous **Échantillonneurs pour ton propre serveur**, sur la connexion ou le chat. Top A n'a pas de réglage ici et est écarté.
- SillyTavern remplit lui-même ses prompts marqueurs (Chat History, Char Description, World Info et autres), donc certains fichiers ne les nomment que dans l'ordre des prompts. Ils reçoivent quand même leurs sections, et l'import les liste. Les entrées d'ordre des prompts sans prompt dans le fichier sont signalées comme écartées. Un preset sans section **Historique du chat** n'envoie aucun message du chat : l'import t'en avertit, tout comme **Réglages du chat > Preset de prompt** tant qu'un chat l'utilise.
- Les lorebooks sont liés comme dans SillyTavern. Le livre World Info d'une fiche est lié au personnage, tout comme les livres supplémentaires que `settings.json` attribue à un personnage. Le lorebook d'un persona est lié à ce persona. Les livres activés pour tous les chats dans SillyTavern deviennent globaux. Un livre nommé mais absent du dossier et de ton installation est signalé, pour que tu puisses l'importer et le lier dans les réglages du lorebook. Quand le lorebook propre à une fiche porte le même nom que son livre World Info, seule la copie de la fiche est liée.
- Les lorebooks du dossier utilisent les réglages World Info de SillyTavern dans `settings.json` : profondeur d'analyse, analyse récursive, limite d'étapes de récursion (sans limite devient 10, le maximum ici) et plafond du budget de tokens. Le budget principal de SillyTavern est une part du contexte, sans équivalent ici : les livres gardent donc 2 048 tokens, sauf si un plafond était défini.
- Les variables d'un chat (`{{setvar}}` et `{{getvar}}`) deviennent ses variables de chat, et le raisonnement de chaque réponse devient sa réflexion.
- Un point de contrôle devient une branche du chat dont il provient, créée après leur dernier message commun, quand les deux sont importés dans la même opération.
- La note de personnage d'une fiche devient son **Prompt en profondeur** (onglet Avancé), envoyé à la même profondeur et avec le même rôle.
- Les personnages, personas, lorebooks, presets et chats reçoivent les tags **Imported** et **ST**, sauf si tu décoches **Tag importé** ou **Tag de source** au-dessus de **Importer la sélection**. Leurs noms et descriptions restent inchangés.

## Ce qui ne se transfère pas

L'assistant ne lit que les catégories du premier tableau. Les autres données de SillyTavern, comme les réglages globaux de l'application et les profils de connexion, ne sont pas importées. La liste **Non importés** du résultat de l'import de dossier compte les éléments trouvés sans fonctionnalité équivalente ici : ensembles de réponses rapides, modèles instruct, modèles de contexte et prompts système.

Sont aussi laissés de côté :

- Les scripts regex qui s'exécutent uniquement sur les commandes slash, World Info ou le raisonnement, que les scripts regex ne couvrent pas ici. L'import les compte.
- La position de la note d'auteur. La note est toujours insérée dans le chat à sa profondeur.
- STscript, logit bias et CFG, qui n'ont pas d'équivalent ici. Voir [Venir de SillyTavern](coming-from-sillytavern.md#not-available-or-different).

Les chats importés avant la prise en charge des dates des messages ont reçu l'heure de l'import comme date de leurs messages. Pour en corriger un, supprime-le et importe à nouveau son fichier (lors d'un import de dossier, décoche **Ignorer les éléments déjà présents**).

## Guides associés

- [Importer et exporter des fiches de personnage](../characters/import-export.md)
- [Importer et exporter des lorebooks](../lorebooks/import-export.md)
- [Exporter et importer des chats](../chats/export-import.md)
- [Scripts regex](../extending/regex-scripts.md)
