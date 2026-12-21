# Stockage natif en fichiers

Ce guide décrit l'architecture de persistance locale de Marinara Engine. Pour l'organisation des dossiers côté utilisateur, voir [Où sont stockées tes données](../data/where-data-is-stored.md).

## Source de vérité

Marinara enregistre les lignes de l'application sous forme d'instantanés JSON dans `DATA_DIR/storage` :

```text
storage/
├── manifest.json
└── tables/
    ├── chats/
    │   ├── <encoded-chat-id>.json
    │   └── ...
    ├── characters/
    │   ├── <encoded-character-id>.json
    │   └── ...
    ├── messages/
    │   ├── <encoded-chat-id>.json
    │   └── ...
    ├── message_swipes/
    │   └── <encoded-chat-id>.json
    └── ...
```

La variable `FILE_STORAGE_DIR` permet de remplacer le dossier `storage`. Chaque fichier de table contient un tableau JSON. Le fichier `manifest.json` conserve la version du format de stockage, l'heure d'enregistrement, l'identifiant du backend et le nombre de lignes de chaque table enregistrée.

### Tables fragmentées

Depuis le format de stockage 5, le moteur conserve **chaque table adossée à des fichiers sous forme de fragments indexés par propriétaire**, au lieu de réécrire un fichier JSON monolithique pour toute la table. Les lignes enfants sont regroupées sous l'entité qui possède leur cycle de vie et leur mode d'accès : messages, mémoire, exécutions d'Agents et état de jeu par chat ; historique des fiches et galeries par personnage ou persona ; entrées, dossiers et liens de lorebook par lorebook ; enfants de prompt par preset ; et données sociales par compte ou publication. Les enregistrements autonomes utilisent un fichier par clé primaire. `message_swipes` est le seul cas indirect et retrouve son propriétaire via le message parent. `FILE_BACKED_TABLES` et `getFileTableShardStrategy()` dans `file-table-rows.ts` font référence ; pour les retours de version sûrs, la commande hors ligne `unshard` de `scripts/protect-launcher-data.mjs` reproduit la liste complète, dont un test de régression garantit la correspondance.

Le suivi des modifications fonctionne au niveau du fragment : une écriture ne touche donc que les propriétaires modifiés. Un fragment dont le nombre de lignes tombe à zéro est supprimé au lieu d'être écrit comme tableau vide. Les noms de fichiers sont encodés en pourcentage depuis la clé de propriété, avec des solutions de repli par hachage pour les noms trop longs ou réservés. Cet encodage constitue une limite de sécurité, car les profils importés peuvent contenir des ids arbitraires. Les fichiers ne sont que des conteneurs ; les lignes conservent leurs propres clés.

Au premier démarrage avec de nouvelles tables fragmentées, les fichiers monolithiques existants migrent automatiquement : les lignes sont regroupées par propriétaire et écrites en fragments, puis le fichier monolithique **et son `.bak`** sont renommés en `.pre-shard`. Ces fichiers constituent la sauvegarde automatique précédant la migration et le Engine ne les supprime jamais. Un marqueur `.migrating` rend la récupération après incident déterministe : le fichier monolithique reste la référence tant que le marqueur n'est pas retiré. Si une ancienne build recrée ensuite un fichier monolithique à côté des fragments, les fragments prévalent et le fichier conflictuel est isolé avec un suffixe horodaté `.post-downgrade-`, sans fusion. Les lignes enfants orphelines vont dans le fragment `orphaned-rows` au lieu d'être perdues. Un manifeste écrit par un format de stockage plus récent refuse de se charger.

### Bibliothèques de fiches (format 12)

Les personnages et les personas partagent un même ensemble de tables : `characters`, `character_card_versions`, `character_images` et `character_groups`. La colonne `library` (`"character"` ou `"persona"`) indique dans quelle bibliothèque une fiche ou un groupe est classé. Les listes, recherches et recherches par nom filtrent selon cette colonne ; les lectures par identifiant ne le font pas, donc une fiche reste accessible où qu'elle soit classée. L'API des personas (`/api/characters/personas/...`) est une vue sur la bibliothèque des personas : elle ne répond que pour les fiches de persona, liste les versions enregistrées sous forme d'instantanés plats de persona et les groupes avec `personaIds`, et indique `isActive: "false"` (le persona actif se trouve dans les réglages).

Les routes de liste des fiches (`GET /api/characters`, `/catalog`, `/catalog/tags`, `/groups/list`) acceptent `?library=character|persona` et utilisent `character` par défaut. `POST /api/characters/:id/move` classe une fiche dans l'autre bibliothèque sous le même identifiant : ses versions, sa galerie et ses chats restent donc rattachés. Deux dossiers sont conservés par bibliothèque et suivent la fiche : `avatar-models/<library>/<id>` et `gallery/<library>-videos/<id>` (`services/storage/card-library-folders.ts`). Le déplacement les renomme avant d'écrire `library`, et chaque démarrage remet un dossier classé dans la mauvaise bibliothèque dans celle de sa fiche (`reconcileCardLibraryFolders`). Restaurer une version enregistrée de persona restaure toute la fiche, sauf si la version est exactement la fiche reconstruite à partir de ses champs plats, comme toutes les versions migrées depuis le format 11 ; celles-ci conservent les champs propres à la fiche actuelle.

Les routes de fiche par identifiant (`/api/characters/:id/...`) servent une fiche de l'une ou l'autre bibliothèque. Les routes de persona (`/api/characters/personas/:id/...`) restent en place jusqu'à ce que les packages Agents cessent de les utiliser : leurs routes de galerie, de clips et de versions sont les mêmes gestionnaires enregistrés pour l'accès persona (`registerCardMediaRoutes` dans `characters.routes.ts`), et leurs sauvegardes à plat passent par le codec de persona avec la même file d'attente et les mêmes vérifications. Les sauvegardes d'une même fiche attendent dans une seule file (`withCardUpdateQueue` dans `characters.storage.ts`), quelle que soit leur route d'origine ; l'ordre de verrouillage est la file, puis le verrou de la fiche ou du fichier d'avatar, puis la transaction du magasin. Une écriture de `data` sur une fiche remplace les réglages entiers au lieu de fusionner avec eux (`WHOLE_VALUE_CARD_EXTENSIONS`, `null` en efface un), et vérifie les nouvelles couleurs, les couleurs des trackers et le recadrage de l'avatar pour les deux bibliothèques ; les valeurs que l'écriture ne modifie pas ne sont pas revérifiées, ce qui permet toujours d'enregistrer en entier une fiche contenant une ancienne valeur stockée. Une version enregistrée dont le JSON stocké est illisible apparaît comme une fiche vide et refuse la restauration. Ce qui appartient à une fiche dans les chats dépend de son rôle dans ceux-ci, et non de sa bibliothèque : une suppression efface ses liens de lorebook et ses comptes Noodle des deux types, et ses clips de scène et ses alternatives des champs de la fiche comptent les chats où elle est un membre de la distribution ou le joueur. La création (`POST /api/characters` avec `library`), la duplication et l'export passent par la bibliothèque de la fiche elle-même : un persona exporté par la route des fiches se réimporte donc comme persona.

Le format 11 et les précédents gardaient les personas dans `personas`, `persona_card_versions`, `persona_images` et `persona_groups`. Ces tables restent enregistrées comme `RETIRED_FILE_BACKED_TABLES` pour que la récupération normale par fichier puisse les charger, et `mergeLegacyPersonaTables()` les fusionne une fois au démarrage, sans changer les identifiants (`db/persona-library-migration.ts`). Un identifiant déjà utilisé par un personnage bloque le démarrage sur la page de blocage du stockage avant toute écriture ; sinon, le manifeste passe à 12, les lignes sont écrites dans les tables de personnages, `storage/persona-library-merge.done` enregistre les clés fusionnées, et chaque ancien répertoire est conservé sous `tables/<name>.pre-v12`. Les sauvegardes de profil contiennent toujours les personas dans les quatre tables de personas, sous leur forme du format 11, pour qu'une installation plus ancienne puisse les importer ; l'import les reconvertit (`services/backup/profile-card-tables.ts`).

## Modèle d'exécution

`createFileNativeDB()` dans `packages/server/src/db/file-backed-store.ts` charge les instantanés des tables en mémoire au démarrage. `db/file-table-store.ts` garde les lignes en mémoire et exécute les requêtes et les transactions sans importer de module Node, et `platform/file-table-disk.ts` lit et écrit les fichiers. Le serveur lit et modifie ces lignes via les opérations natives en fichiers exposées par `db/file-query.ts`. Le fichier `db/file-schema.ts` fournit des métadonnées de tables et de colonnes sans risque de collision pour les définitions de `db/schema/`.

L'API fluide `select`, `insert`, `update` et `delete` garde les services de stockage compacts, sans dépendre d'une base de données externe ni d'un ORM. Les filtres et les tris pris en charge sont des objets d'expression explicites : le store n'analyse donc jamais de chaînes de requête.

Les tables déclarent leurs clés naturelles avec `fileTable(..., { uniqueBy: [...] })`. Les insertions et les mises à jour valident les clés primaires et les clés naturelles déclarées sur l'ensemble du changement candidat avant de modifier les lignes en mémoire. Une contrainte non respectée laisse ainsi la table intacte. Une règle peut inclure un prédicat `when` lorsque l'unicité ne s'applique qu'à une partie des lignes.

Les capability packages téléchargés peuvent embarquer leurs propres instances de file-table. Le store résout ces instances par le nom de table enregistré, après avoir vérifié l'identité des objets. Le code de stockage fourni par un package peut donc utiliser les tables du moteur en toute sécurité.

## Persistance et récupération

Les écritures marquent les tables concernées comme modifiées. Un court anti-rebond regroupe les changements rapprochés, pendant qu'un minuteur de sécurité vide régulièrement le travail en attente. À l'arrêt propre, Marinara attend la fin des écritures en cours, puis enregistre les lignes modifiées pendant cette écriture.

Chaque instantané est écrit dans un fichier temporaire, vidé sur le disque, puis renommé de façon atomique. Avant le remplacement, l'instantané sain précédent est rafraîchi sous forme de fichier `.bak`. Au démarrage, un fichier principal illisible est restauré depuis sa sauvegarde quand c'est possible. Si aucune des deux copies n'est exploitable, Marinara met les fichiers corrompus en quarantaine avec un suffixe horodaté et ne démarre que cette table à vide, pour que l'interface reste accessible et permette la récupération.

## Bail d'écriture

Un seul processus serveur écrit dans un dossier de stockage à la fois. Au démarrage, le store y crée le dossier `.writer-lease`, avec un `owner.json` qui enregistre le PID de l'écrivain, l'identifiant d'hôte, l'identifiant de démarrage, l'espace de noms PID, le nom d'hôte et un jeton aléatoire, et le supprime à l'arrêt. Un second processus qui trouve un bail refuse de démarrer avec une `StorageWriterLeaseError`, sauf s'il peut prouver que l'écrivain précédent a disparu.

Cette preuve exige d'abord la même machine : un identifiant d'hôte identique, le dossier personnel privé de l'application Termux ou, quand un des deux côtés n'a pas d'identifiant d'hôte, un stockage que seule cette machine peut atteindre. Sous Linux et Android, il s'agit d'un système de fichiers local. Sous Windows, il s'agit d'un lecteur `Fixed` (pas d'un chemin réseau, amovible ou UNC), et le bail doit provenir d'un écrivain Windows natif portant le nom de cet ordinateur. Un bail sur la même machine est récupéré quand il appartient à un démarrage antérieur (sous Windows, des heures de démarrage distantes de 5 minutes au plus comptent comme le même démarrage), quand son socket de vivacité ne répond plus (Docker et Termux), ou quand son PID s'est terminé ou appartient désormais à un processus plus récent (sauf avec la preuve par lecteur Windows). Un stockage partagé ou réseau reste verrouillé, et l'erreur nomme le bail à supprimer à la main une fois tous les processus arrêtés.

`scripts/regressions/server/storage-writer-lock.regression.ts` couvre ces preuves.

## Transactions

Les transactions reposent sur des instantanés en copie sur écriture, délimités par `AsyncLocalStorage`. Une table n'est clonée qu'au moment où la transaction la modifie pour la première fois. Si le callback lève une erreur, seules les tables modifiées par cette transaction sont restaurées ; les écritures concurrentes sans rapport sont préservées.

## Ajouter une table

Pour ajouter des données persistantes :

1. Définis la table dans `packages/server/src/db/schema/` avec `fileTable` et les constructeurs de colonnes natifs en fichiers.
2. Exporte-la depuis `db/schema/index.ts`.
3. Déclare les éventuelles clés naturelles avec l'option de table `uniqueBy`.
4. Enregistre son nom dans `FILE_BACKED_TABLES` ; ajoute sa colonne parent stable à `SHARD_KEY_COLUMNS` lorsque les lignes doivent être regroupées avec un propriétaire plutôt que par leur clé primaire.
5. Définis les relations en cascade ou de mise à null dans `file-table-rows.ts` si nécessaire. Une table qui garde des lignes par swipe de message (une colonne `swipeIndex`) va dans `SWIPE_KEYED_TABLES` dans `services/storage/swipe-state.ts`, pour que supprimer un swipe retire ses lignes et renumérote les suivants, ou dans `SWIPE_INDEX_EXEMPT_TABLES` avec la raison. Le test de régression de l'état des swipes échoue tant qu'elle n'est dans aucune des deux listes. Un état qui modifie d'autres lignes pendant l'affichage de son swipe va dans la liste des gestionnaires du swipe affiché dans `chats.storage.ts` ; ces gestionnaires s'exécutent dans la transaction du message. Deux effets sont écrits après sa validation, car ils utilisent la file d'attente des métadonnées du chat : les changements de variables de chat et de temporalité des lorebooks recueillis par les gestionnaires (rejoués une fois les files des messages libérées), et l'inventaire de Game Mode, que `setActiveSwipe` et `removeSwipe` changent eux-mêmes.
6. Ajoute les métadonnées de colonne JSON dans `services/mari-db/mari-db.service.ts` quand un champ texte contient du JSON structuré.
7. Vérifie le comportement de sauvegarde et de restauration du profil.
8. Lance `pnpm check` et les régressions de stockage concernées.

Garde alignés dans le même changement les définitions de tables, les métadonnées de relations, la portabilité des profils et la validation Mari DB.
