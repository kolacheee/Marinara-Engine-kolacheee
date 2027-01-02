# Interrupteurs de fonctions

Certains comportements du serveur sont facultatifs. Tous les interrupteurs sont initialement désactivés sauf **Récupérer les messages de chat supprimés**, activé par défaut pour pouvoir récupérer un message supprimé avec **Annuler**. Ils se trouvent à différents endroits dans **Paramètres** :

- **Sélections stables du lorebook**, **Statistiques des lorebooks et des outils** et **Activer Vecteurs pour les nouveaux lorebooks** : **Paramètres → Avancé → Lorebooks**.
- **Réessayer les appels fournisseur échoués** et **Shuffle pondéré** : **Paramètres → Avancé → Délais et nouvelles tentatives**.
- **Récupérer les messages de chat supprimés** : **Paramètres → Données → Suppressions récentes**.

Ou recherche le nom de l'interrupteur dans les réglages : chaque interrupteur a son propre résultat.

Les changements s'appliquent immédiatement, sans redémarrage du serveur ni rechargement de la page.

<a id="overview"></a>

<a id="switches-at-a-glance"></a>

## Les interrupteurs en un coup d'œil

Voici la liste unique des interrupteurs. Les autres guides renvoient ici.

| Interrupteur | Valeur par défaut | Emplacement dans les réglages | Variable d'environnement | Redémarrage nécessaire |
| --- | --- | --- | --- | --- |
| **Sélections stables du lorebook** | Désactivé | **Paramètres → Avancé → Lorebooks** | `LOREBOOK_STABLE_GROUP_WINNERS` | Non |
| **Réessayer les appels fournisseur échoués** | Désactivé | **Paramètres → Avancé → Délais et nouvelles tentatives** | `PROVIDER_RETRY_TRANSIENT_ERRORS` | Non |
| **Statistiques des lorebooks et des outils** | Désactivé | **Paramètres → Avancé → Lorebooks** | aucune | Non |
| **Récupérer les messages de chat supprimés** | Activé | **Paramètres → Données → Suppressions récentes** | aucune | Non |
| **Activer Vecteurs pour les nouveaux lorebooks** | Désactivé | **Paramètres → Avancé → Lorebooks** | `LOREBOOK_NEW_BOOK_VECTORS` | Non |
| **Shuffle pondéré** | Désactivé | **Paramètres → Avancé → Délais et nouvelles tentatives** | aucune | Non |

"Redémarrage nécessaire" concerne à la fois l'interrupteur et sa variable : une modification dans les réglages s'applique immédiatement, et une modification de la variable dans `.env` s'applique dès que Marinara lit le fichier (voir [Redémarrage ou rechargement à chaud](../CONFIGURATION.md#restart-or-hot-reload)). Les clés des réglages sont listées sous [Interrupteurs](#switches).

<a id="server-switches-in-env"></a>

## Interrupteurs du serveur dans .env

Ce ne sont pas des interrupteurs de fonctionnalités, mais ils activent du code d'autres personnes ou une fonction du serveur, et les questions à leur sujet reviennent souvent ensemble. Chacun est désactivé par défaut et se règle uniquement dans `.env`.

| Variable | Ce qu'elle débloque | Redémarrage nécessaire |
| --- | --- | --- |
| `CUSTOM_TOOL_SCRIPT_ENABLED` | Le type **Script** dans l'éditeur d'outils personnalisés. Voir [Outils personnalisés](../extending/custom-tools.md#script). | Non |
| `ENABLE_EXTERNAL_EXTENSIONS` | L'interrupteur **Autoriser les imports d'extensions tierces** dans **Paramètres → Avancé → Sécurité**. Voir [Extensions personnelles](../extending/personal-extensions.md#allow-third-party-imports). | Non |
| `ENABLE_CUSTOM_AGENT_REPOS` | Les dépôts d'agents GitHub sous **Bibliothèque → Agents → Sources personnalisées**, avec **Autoriser l'import d'agents personnalisés** activé. | Non |
| `MULTIPLAYER_ENABLED` | Les salons multijoueurs. Voir [Multijoueur facultatif](../CONFIGURATION.md#optional-multiplayer). | Oui |

"Non" signifie que Marinara prend en compte tout seul la modification de `.env`. Recharge ensuite la page pour que l'application la voie. Si la surveillance de `.env` est désactivée (`MARINARA_ENV_WATCH=0`), redémarre plutôt.

<a id="switches"></a>

## Interrupteurs

<a id="stable-lorebook-picks"></a>

### Réutiliser les sélections de groupes de lorebook

Clé : `stableLorebookGroupPicks`. Variable d'environnement : `LOREBOOK_STABLE_GROUP_WINNERS`.

Activé : un groupe d'inclusion de lorebook conserve le même gagnant dans un chat tant que les candidats correspondants restent identiques. D'autres chats ou ensembles de candidats peuvent choisir autrement.

Désactivé : le gagnant est tiré à nouveau à chaque génération.

<a id="retry-failed-provider-calls"></a>

### Réessayer les erreurs de connexion au fournisseur

Clé : `providerRetry`. Variable d'environnement : `PROVIDER_RETRY_TRANSIENT_ERRORS`.

Activé : connexion refusée ou inaccessible, ou erreur de passerelle 502/503, réessayée au plus deux fois après un court délai aléatoire, uniquement avant la réception du moindre texte. Une 504 ou une connexion interrompue n'est jamais réessayée. Si la connexion possède un fallback, Marinara ne réessaie pas et utilise immédiatement le fallback.

Désactivé : seules les limites de fréquence sont réessayées.

### Statistiques des lorebooks et des outils

Clé : `usageAndActivationStats`. Aucune variable d'environnement.

Activé : une fois qu'une réponse est bien enregistrée, Marinara note les entrées de lorebook qui ont été activées. Tu peux ainsi trier et filtrer les entrées selon leur utilisation dans l'éditeur de lorebook. Le texte ajouté avec **Continuer** ne crée pas d'enregistrement d'activation.

Marinara compte aussi combien de fois chaque outil personnalisé est appelé et combien d'appels échouent. L'éditeur d'outils affiche ces nombres et les cinq dernières erreurs. Voir [Voir comment un outil se comporte dans tes chats](../extending/custom-tools.md#see-how-a-tool-does-in-your-chats).

Désactivé : rien n'est enregistré, et les éditeurs de lorebook et d'outils masquent leurs statistiques.

<a id="keep-deleted-conversation-messages"></a>

### Récupérer les messages de chat supprimés

Clé : `messageTrash`. Aucune variable d'environnement.

Activé (par défaut) : les messages de chat supprimés vont dans l'onglet **Corbeille** de la recherche des chats, et la notification **Message déplacé dans la corbeille** propose **Annuler**. Utilise **Restaurer** dans l'onglet Corbeille sous 30 jours ; passé ce délai, ils sont supprimés définitivement. Les messages de Game Mode et les suppressions par retour en arrière restent définitifs.

Désactivé : les messages supprimés disparaissent immédiatement.

### Activer Vecteurs pour les nouveaux lorebooks

Clé du réglage : `newLorebookVectors`. Variable d'environnement : `LOREBOOK_NEW_BOOK_VECTORS`.

Activé : un nouveau lorebook démarre avec **Vecteurs** activé, pour que ses entrées puissent être vectorisées et retrouvées par leur sens immédiatement.

Désactivé : un nouveau lorebook démarre avec **Vecteurs** désactivé. Les mots-clés fonctionnent toujours, et tu peux activer **Vecteurs** dans le lorebook plus tard.

Cet interrupteur définit uniquement la valeur de départ des lorebooks créés sans valeur **Vecteurs** propre : **Créer un lorebook** (qui affiche l'interrupteur pour que tu puisses le changer pour ce lorebook), les imports dont le fichier n'a pas de réglage propre, et les lorebooks créés par Game Mode ou Lorebook Keeper. Les lorebooks existants gardent leur propre réglage. Les lorebooks créés par Professor Mari démarrent déjà avec **Vecteurs** activé.

### Shuffle pondéré

Clé du réglage : `weightedShuffle`. Aucune variable d'environnement.

Activé : chaque modèle de la sélection Shuffle a un poids, et un modèle dont le poids est plus élevé est choisi plus souvent. Les champs de poids apparaissent à côté des modèles dans la liste Shuffle du sélecteur de modèle d'un chat. Voir [Choisir certains modèles plus souvent](../connections/organizing-connections.md#pick-some-models-more-often).

Désactivé : tous les modèles de Shuffle ont les mêmes chances d'être choisis. Les poids enregistrés sont conservés.

## Priorité

1. **Variable d'environnement.** Si elle est définie, elle l'emporte sur le réglage enregistré, pour activer comme désactiver. Settings affiche l'interrupteur verrouillé avec le nom de la variable. Une valeur vide compte comme non définie.
2. **Interrupteur enregistré.** La valeur enregistrée dans les réglages, à l'endroit indiqué dans le tableau de la [vue d'ensemble](#overview).
3. **Défaut.** Désactivé, sauf **Récupérer les messages de chat supprimés**, qui est activé.

| Variable | Contrôle | Valeurs |
| --- | --- | --- |
| `LOREBOOK_STABLE_GROUP_WINNERS` | Sélections stables du lorebook | `true`, `1`, `yes` ou `on` activent. Toute autre valeur désactive. |
| `PROVIDER_RETRY_TRANSIENT_ERRORS` | Réessayer les appels fournisseur échoués | `true`, `1`, `yes` ou `on` activent. Toute autre valeur désactive. |
| `LOREBOOK_NEW_BOOK_VECTORS` | Activer Vecteurs pour les nouveaux lorebooks | `true`, `1`, `yes` ou `on` l'active. Toute autre valeur le désactive. |

Les variables sont lues à chaque vérification ; les changements de `.env` ne nécessitent donc pas de redémarrage.

## Pour les développeurs

<a id="where-the-settings-are-stored"></a>

Tous les interrupteurs sont enregistrés ensemble dans le réglage d'application `features`, un objet JSON de booléens. Seuls les écarts au défaut sont enregistrés. Une clé absente, un objet vide ou une valeur illisible signifient tous le défaut : tout désactivé sauf **Récupérer les messages de chat supprimés**. Le serveur garde une copie en mémoire, et toute écriture de la ligne `features` l'actualise immédiatement. L'API est `GET` et `PUT /api/app-settings/features`. `PUT` remplace l'objet entier et refuse les clés inconnues ou valeurs non booléennes.

Le registre est `packages/shared/src/schemas/feature-settings.schema.ts` : noms et valeurs par défaut. Ajoute un interrupteur dans `FEATURE_SWITCH_NAMES`, `FEATURE_SWITCH_DEFAULTS` et `featureSettingsSchema`, fournis libellé et aide sous `settings.features.<key>` dans le catalogue anglais (ou sous un autre nom listé dans `TEXT_KEYS` dans `FeatureSwitchesSettings.tsx`), puis ajoute-le à `SERVER_SWITCHES` dans `packages/client/src/components/panels/settings/FeatureSwitchesSettings.tsx` pour l'afficher dans Settings. Côté serveur, vérifie-le avec `isFeatureEnabled("<key>")` de `packages/server/src/services/features/feature-settings.ts`. Côté client, utilise `useFeatureEnabled("<key>")` de `packages/client/src/hooks/use-feature-settings.ts`.

## Guides associés

- [Vue d'ensemble des réglages](settings-overview.md)
- [Référence de configuration du serveur](../CONFIGURATION.md#feature-switches)
- [Actions sur les messages](../chats/messages.md)
