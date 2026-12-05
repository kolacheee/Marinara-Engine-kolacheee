# Interrupteurs de fonctions

Certains comportements du serveur sont facultatifs. Tous les interrupteurs sont initialement désactivés sauf **Récupérer les messages de chat supprimés**, activé par défaut pour pouvoir récupérer un message supprimé avec **Annuler**. Ils se trouvent à différents endroits dans **Paramètres** :

- **Sélections stables du lorebook**, **Statistiques d'activation du lorebook** et **Activer Vecteurs pour les nouveaux lorebooks** : **Paramètres → Avancé → Lorebooks**.
- **Retry failed provider calls** (réessayer les appels fournisseur échoués) : **Settings → Advanced → Timeouts & Retries** (Paramètres → Avancé → Délais et nouvelles tentatives).
- **Recover deleted chat messages** (récupérer les messages de chat supprimés) : **Settings → Data → Backup & Restore** (Paramètres → Données → Sauvegarde et restauration).

Dans la disposition classique, recherche le nom de l'interrupteur dans Settings.

Les changements s'appliquent immédiatement, sans redémarrage du serveur ni rechargement de la page.

## Vue d'ensemble

| Interrupteur | Clé du réglage | Valeur par défaut | Variable d'environnement |
| --- | --- | --- | --- |
| **Stable lorebook picks** (sélections stables du lorebook) | `stableLorebookGroupPicks` | Désactivé | `LOREBOOK_STABLE_GROUP_WINNERS` |
| **Retry failed provider calls** (réessayer les appels fournisseur échoués) | `providerRetry` | Désactivé | `PROVIDER_RETRY_TRANSIENT_ERRORS` |
| **Lorebook activation stats** (statistiques d'activation du lorebook) | `usageAndActivationStats` | Désactivé | aucune |
| **Récupérer les messages de chat supprimés** | `messageTrash` | Activé | aucune |
| **Activer Vecteurs pour les nouveaux lorebooks** | `newLorebookVectors` | Désactivé | `LOREBOOK_NEW_BOOK_VECTORS` |
| **Shuffle pondéré** | `weightedShuffle` | Désactivé | aucune |

Recherche le nom d'un interrupteur dans les réglages pour l'ouvrir.

## Stockage des réglages

Tous les interrupteurs sont enregistrés ensemble dans le réglage d'application `features`, un objet JSON de booléens. Seuls les écarts au défaut sont enregistrés. Une clé absente, un objet vide ou une valeur illisible signifient tous le défaut : tout désactivé sauf **Récupérer les messages de chat supprimés**.

Le serveur garde une copie en mémoire pour éviter tout coût de lecture sur les chemins fréquents, comme les appels fournisseur et scans de lorebooks. Un enregistrement dans Settings, ou toute autre écriture de la ligne `features`, actualise cette copie immédiatement.

L'API est `GET` et `PUT /api/app-settings/features`. `PUT` remplace l'objet entier et refuse les clés inconnues ou valeurs non booléennes.

## Interrupteurs

### Sélections stables du lorebook

Clé : `stableLorebookGroupPicks`. Variable d'environnement : `LOREBOOK_STABLE_GROUP_WINNERS`.

Activé : un groupe d'inclusion de lorebook conserve le même gagnant dans un chat tant que les candidats correspondants restent identiques. D'autres chats ou ensembles de candidats peuvent choisir autrement.

Désactivé : le gagnant est tiré à nouveau à chaque génération.

### Réessayer les appels fournisseur échoués

Clé : `providerRetry`. Variable d'environnement : `PROVIDER_RETRY_TRANSIENT_ERRORS`.

Activé : connexion refusée ou inaccessible, ou erreur de passerelle 502/503, réessayée au plus deux fois après une courte attente à variation aléatoire, uniquement avant la réception du moindre texte. Une 504 ou une connexion interrompue n'est jamais réessayée. Si la connexion possède un fallback, celui-ci est essayé immédiatement à la place.

Désactivé : seules les limites de fréquence sont réessayées, comme avant.

### Statistiques d'activation du lorebook

Clé : `usageAndActivationStats`. Aucune variable d'environnement.

Activé : une fois qu'une réponse est bien enregistrée, Marinara note les entrées de lorebook qui ont été activées. Tu peux ainsi trier et filtrer les entrées selon leur utilisation dans l'éditeur de lorebook. Les morceaux ajoutés en prolongeant une réponse (Continue) ne créent pas d'enregistrement d'activation.

Désactivé : rien n'est enregistré, et l'éditeur de lorebook masque ses statistiques d'activation.

### Récupérer les messages de chat supprimés

Clé : `messageTrash`. Aucune variable d'environnement.

Activé (par défaut) : les messages de chat supprimés vont dans l'onglet **Corbeille** de la recherche des chats, et la notification **Message déplacé dans la corbeille** propose **Annuler**. Utilise **Restaurer** dans l'onglet Corbeille sous 30 jours ; passé ce délai, ils sont supprimés définitivement. Les messages de Game Mode et les suppressions par retour en arrière restent définitifs.

Désactivé : les messages supprimés disparaissent immédiatement.

### Activer Vecteurs pour les nouveaux lorebooks

Clé du réglage : `newLorebookVectors`. Variable d'environnement : `LOREBOOK_NEW_BOOK_VECTORS`.

Activé : un nouveau lorebook démarre avec **Vecteurs** activé, pour que ses entrées puissent être vectorisées et retrouvées par leur sens immédiatement.

Désactivé : un nouveau lorebook démarre avec **Vecteurs** désactivé. Les mots-clés fonctionnent toujours, et tu peux activer **Vecteurs** dans le lorebook plus tard.

Ce réglage ne décide que de la valeur de départ des lorebooks créés sans valeur propre : **Créer un lorebook** (qui affiche l'interrupteur pour que tu puisses le changer pour ce lorebook), les imports dont le fichier n'a pas de réglage propre, et les lorebooks créés par Game Mode ou Lorebook Keeper. Les lorebooks existants gardent leur propre réglage. Les lorebooks créés par Professor Mari démarrent déjà avec **Vecteurs** activé.

### Shuffle pondéré

Clé du réglage : `weightedShuffle`. Aucune variable d'environnement.

Activé : chaque modèle de la sélection Shuffle a un poids, et un modèle dont le poids est plus élevé est choisi plus souvent. Les champs de poids apparaissent à côté des modèles dans la liste Shuffle du sélecteur de modèle d'un chat. Voir [Choisir certains modèles plus souvent](../connections/organizing-connections.md#pick-some-models-more-often).

Désactivé : chaque modèle de la sélection a la même chance, comme avant. Les poids enregistrés sont conservés.

## Priorité

1. **Variable d'environnement.** Si elle est définie, elle l'emporte sur le réglage enregistré, pour activer comme désactiver. Settings affiche l'interrupteur verrouillé avec le nom de la variable. Une valeur vide compte comme non définie.
2. **Interrupteur enregistré.** La valeur enregistrée dans Settings > Advanced > Lorebooks.
3. **Défaut.** Désactivé, sauf **Récupérer les messages de chat supprimés**, qui est activé.

| Variable | Contrôle | Valeurs |
| --------------------------------- | ---------------------------- | -------------------------------------------------------------------- |
| `LOREBOOK_STABLE_GROUP_WINNERS` | Sélections stables du lorebook | `true`, `1`, `yes` ou `on` activent. Toute autre valeur désactive. |
| `PROVIDER_RETRY_TRANSIENT_ERRORS` | Réessais des appels fournisseur échoués | `true`, `1`, `yes` ou `on` activent. Toute autre valeur désactive. |
| `LOREBOOK_NEW_BOOK_VECTORS` | Activer Vecteurs pour les nouveaux lorebooks | `true`, `1`, `yes` ou `on` l'active. Toute autre valeur le désactive. |

Les variables sont lues à chaque vérification ; les changements de `.env` ne nécessitent donc pas de redémarrage.

## Pour les développeurs

Le registre est `packages/shared/src/schemas/feature-settings.schema.ts` : noms et valeurs par défaut. Ajoute un interrupteur dans `FEATURE_SWITCH_NAMES`, `FEATURE_SWITCH_DEFAULTS` et `featureSettingsSchema`, fournis libellé et aide sous `settings.features.<key>` dans le catalogue anglais, puis ajoute-le à `SERVER_SWITCHES` dans `packages/client/src/components/panels/settings/FeatureSwitchesSettings.tsx` pour l'afficher dans Settings. Côté serveur, vérifie-le avec `isFeatureEnabled("<key>")` de `packages/server/src/services/features/feature-settings.ts`. Côté client, utilise `useFeatureEnabled("<key>")` de `packages/client/src/hooks/use-feature-settings.ts`.
