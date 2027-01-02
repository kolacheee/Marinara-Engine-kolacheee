# Connecter un modèle local ou auto-hébergé

Ce guide relie Marinara Engine à un modèle d'IA qui tourne sur ton propre ordinateur ou sur ton propre serveur, via un programme comme Ollama, LM Studio, KoboldCpp, llama.cpp, TabbyAPI, vLLM ou text-generation-webui (oobabooga). Pour Sidecar, le petit modèle intégré que Marinara fait tourner sans serveur séparé, voir [Configuration de Sidecar](local-model.md).

## Configurer une connexion compatible OpenAI

Dans l'application, ce type de connexion s'appelle **Compatible avec OpenAI**. Cela veut dire que le serveur accepte le même format de requêtes que l'API de chat d'OpenAI. Ollama, LM Studio, KoboldCpp, llama.cpp, TabbyAPI, vLLM et text-generation-webui l'acceptent tous.

Avant de commencer, installe un serveur de modèles, démarre-le et charge un modèle dans ce serveur. Par exemple, télécharge Ollama depuis `ollama.com` et suis ses étapes pour récupérer un modèle. Marinara se connecte au serveur et ne le démarre pas à ta place. Le serveur répond aux requêtes à une adresse web sur ton ordinateur, appelée point d'accès (endpoint).

1. Ouvre **Bibliothèque → Connexions**, clique sur **Nouvelle connexion**, puis sur **Sur cet ordinateur** en haut. (Sur un téléphone ou un autre ordinateur qui accède à Marinara par le réseau, il s'agit de l'ordinateur qui exécute Marinara.) La liste s'ouvre dans l'onglet **Texte**.
2. Les serveurs que Marinara a trouvés en cours d'exécution sur son ordinateur apparaissent en premier, avec leur nombre de modèles. Sous **Auto-hébergé**, clique sur ton serveur : **Ollama**, **LM Studio**, **KoboldCpp**, **llama.cpp**, **TabbyAPI**, **vLLM** ou **text-generation-webui**. Tu peux aussi taper son nom dans **Rechercher des services** : `tabby`, `vllm`, `ooba` et `oobabooga` permettent aussi de les trouver. Pour tout autre serveur, clique sur **Proxy** en haut et tape son adresse.
3. Vérifie le champ **Adresse du serveur**. Pour les serveurs nommés, il est déjà rempli avec leur adresse habituelle. Pour un autre serveur, tape son adresse. Voir le tableau ci-dessous. Une adresse de chat complète se terminant par `/chat/completions` fonctionne aussi. Marinara utilise la partie qui précède. Marinara vérifie l'adresse pendant que tu la saisis et indique sous le champ si le serveur répond.
4. La plupart des serveurs locaux n'ont besoin d'aucune clé : laisse donc le champ **Clé API (facultative)** vide. TabbyAPI est différent : il crée une clé au premier démarrage et refuse les requêtes sans elle, donc son champ **Clé API** se trouve juste sous l'adresse. Colle la valeur `api_key` de `api_tokens.yml`, dans le dossier de TabbyAPI (ou désactive la vérification de clé avec `disable_auth`). **Plus d'options** contient **Requêtes par minute** et **Requêtes en parallèle** (voir [Les requêtes passent dans l'ordre des tâches](#requests-go-in-task-order)).
5. Clique sur **Connecter**. Si la vérification a échoué, le bouton indique **Continuer quand même** et enregistre la connexion sans vérification réussie.
6. La fenêtre indique maintenant "_Ta connexion_ est connectée", puis "N modèles trouvés dans _ta connexion_. Les utiliser pour :" (ou "Trouvé dans _ta connexion_ – à utiliser pour :"). Coche **Principal** pour que ce serveur réponde à tes chats. Quand le serveur propose plusieurs modèles, choisis le modèle dans le menu déroulant sous **Principal** ; sinon, la ligne en dessous nomme le modèle qu'il utilisera. Clique sur **Terminé**. **Passer pour l'instant** (ou fermer le panneau) ajoute la connexion sans lui attribuer de tâche ; attribue-lui-en une plus tard dans l'encadré **Modèle principal**, en haut de **Connexions**.

La connexion apparaît maintenant dans **Connexions** avec ses modèles. Un serveur nommé (Ollama, LM Studio...) garde son nom ; une connexion ajoutée par adresse sous **Proxy** porte le nom de cette adresse, comme `192.168.1.20:5001`. Pour la renommer, clique sur son titre.

Si ça n'a pas marché :

- **Marinara n'a pas pu joindre** s'affiche quand Marinara n'a pas pu joindre l'adresse. Vérifie que le serveur tourne et que l'adresse et le port correspondent.
- L'adresse se trouve sur un autre ordinateur. Voir [Joindre un serveur sur un autre ordinateur](#reach-a-server-on-another-computer).

Pour un serveur vocal que tu fais tourner, comme Kokoro ou AllTalk, voir [Ton propre serveur vocal](../media/tts-setup.md#your-own-speech-server).

<a id="use-whatever-model-the-server-has-loaded"></a>

## Utiliser le modèle chargé sur le serveur

Un serveur local ou auto-hébergé peut répondre avec le modèle qu'il a chargé ; sa connexion peut donc contenir un modèle **Par défaut**. Dans le tableau des connexions, il porte la mention "Le modèle chargé par le serveur" et n'a pas d'étoile.

- llama.cpp et KoboldCpp exécutent un seul modèle et répondent avec lui quel que soit le nom indiqué dans la requête ; Par défaut n'envoie donc aucun nom de modèle.
- Ollama et LM Studio ont besoin d'un nom. Pour eux, Par défaut demande au serveur quel modèle tourne (`/api/ps` pour Ollama, le modèle chargé pour LM Studio) et envoie ce nom. Si aucun modèle ne tourne dans Ollama, la réponse s'arrête avec "Aucun modèle ne tourne dans Ollama" : démarre-en un avec `ollama run <model>`, ou ajoute un modèle nommé. Si Ollama, à son adresse habituelle (port 11434), ne répond pas à cette question, la réponse s'arrête avec "Ollama did not say which model is running" au lieu d'envoyer une requête sans nom.
- Une nouvelle connexion pour un serveur sur ton ordinateur ou ton réseau peut commencer avec un modèle **Par défaut**, selon le serveur. Si la tienne n'en a pas, ou pour en ajouter un plus tard, clique sur **⋯** sur la connexion et choisis **Ajouter un modèle**. **Par défaut** est la première ligne.
- Utilise **Par défaut** comme n'importe quel autre modèle : définis-le comme **Principal** dans l'encadré **Modèle principal**, ou choisis-le dans **Modèle pour ce chat**.
- Clique sur **Par défaut** pour lui attribuer ses propres réglages, comme ses paramètres et son preset de prompt, comme tu le ferais pour un modèle nommé.

**Par défaut** est disponible pour un serveur sur ton ordinateur ou ton réseau, ainsi que pour la CLI Grok, qui a sa propre valeur par défaut (voir [CLI avec abonnement](subscription-clis.md)). Un service d'API hébergé a besoin d'un nom de modèle.

<a id="addresses-of-common-local-servers"></a>

## Adresses des serveurs locaux courants

Un port est le canal numéroté qu'un serveur utilise sur ton ordinateur. `localhost` désigne ce même ordinateur : ces adresses fonctionnent donc telles quelles quand Marinara et le serveur tournent sur le même ordinateur (pas dans Docker, voir [Marinara dans Docker](#marinara-in-docker)).

| Serveur                | Adresse                     | Notes                                                         |
| --- | --- | --- |
| Ollama                | `http://localhost:11434/v1` |                                                               |
| LM Studio             | `http://localhost:1234/v1`  |                                                               |
| KoboldCpp             | `http://localhost:5001/v1`  |                                                               |
| llama.cpp             | `http://localhost:8080/v1`  |                                                               |
| TabbyAPI              | `http://localhost:5000/v1`  | Nécessite sa clé dans `api_tokens.yml`, sauf si tu as désactivé sa vérification. |
| vLLM                  | `http://localhost:8000/v1`  | Une clé seulement si tu l'as démarré avec `--api-key`. |
| text-generation-webui | `http://localhost:5000/v1`  | Aussi appelé oobabooga. Démarre-le avec `--api`. |

Chaque serveur nommé a sa propre tuile sous **Auto-hébergé**, qui renseigne cette adresse. TabbyAPI et text-generation-webui utilisent tous deux le port 5000 : n'en fais tourner qu'un sur ce port, ou change le port dans l'un d'eux et dans **Adresse du serveur**.

Les noms qui se terminent par `.local` (comme `http://gpu-box.local:11434/v1`) fonctionnent sans aucun réglage, comme `localhost`.

Ne saisis qu'une adresse que tu as configurée toi-même ou en laquelle tu as pleinement confiance. Un serveur malveillant pourrait intercepter tes messages et tes clés API.

Sous Windows, un serveur qui tourne peut quand même être bloqué. Si Marinara ne le détecte pas, le pare-feu Windows Defender le bloque peut-être. Ouvre **Windows Security → Firewall & network protection → Allow an app through firewall** (Sécurité Windows → Pare-feu et protection du réseau → Autoriser une application via le pare-feu), et ajoute Node.js ou le programme de ton serveur.

<a id="test-the-connection"></a>

## Tester la connexion

**Connecter** a déjà vérifié l'adresse. Pour vérifier que le modèle répond :

1. Dans le panneau **Connexions**, clique sur **⋯** sur le compte et choisis **Tester**. Le test vérifie que l'adresse est joignable et affiche le temps écoulé.
2. Sous **Tests de connexion**, clique sur **Envoyer un message de test**. Ce bouton envoie un court message et affiche la réponse, avec le nombre de tokens utilisés et la raison de son arrêt. **Coupé à la limite de sortie** signifie que **Tokens de sortie maximum** l'a arrêtée.

Si le test réussit, ouvre un chat et choisis le modèle dans **Modèle pour ce chat**. Voir [Choisir un modèle pour un seul chat](connecting-to-a-provider.md#choosing-a-model-for-one-chat).

Si le test échoue, vérifie que le serveur tourne avec un modèle chargé, et que l'adresse et le port correspondent exactement. Pour un serveur sur un autre ordinateur, vérifie les étapes ci-dessous.

<a id="reach-a-server-on-another-computer"></a>

## Joindre un serveur sur un autre ordinateur

Les adresses comme `localhost`, `127.0.0.1` et les noms en `.local` fonctionnent toujours. Si ton serveur de modèles se trouve sur un autre ordinateur de ton réseau, Marinara bloque cette adresse privée par défaut, et la vérification de l'adresse le signale. La personne qui gère le serveur Marinara peut l'autoriser avec une variable d'environnement, un réglage que le serveur lit à son démarrage.

1. Ouvre le fichier `.env` du serveur. Sur une installation normale, il se trouve dans le dossier du projet Marinara. Pour Docker et Podman, voir [Référence de configuration du serveur](../CONFIGURATION.md#edit-the-env-file).
2. Ajoute cette ligne :

```
PROVIDER_LOCAL_URLS_ENABLED=true
```

3. Enregistre le fichier et redémarre le serveur Marinara.
4. Utilise l'adresse de l'autre ordinateur, par exemple `http://192.168.1.50:11434/v1`.

Sur Android, ce réglage est activé par défaut tant que tu ne le définis pas.

## Utiliser le modèle pour les décisions

Le même modèle peut répondre aux questions de décision, comme les vérifications d'activation des agents, sans charger une seconde copie. Ouvre **Bibliothèque → Connexions**, clique sur **Nouvelle connexion**, ouvre l'onglet **Décision**, choisis **Serveur de décision personnel** et saisis la même adresse. (Dans la disposition classique, le menu **⋯** du modèle propose un raccourci **Utiliser ce modèle pour les décisions** qui remplit les champs à ta place.) Voir [Modèles de décision](decision-models.md#on-a-server-you-already-run).

<a id="requests-go-in-task-order"></a>

## Les requêtes passent dans l'ordre des tâches

Une connexion compatible OpenAI à un serveur sur ton propre ordinateur ou ton réseau domestique reçoit deux requêtes à la fois de Marinara, dans l'ordre des tâches : les agents qui s'exécutent avant la réponse, puis la réponse, puis les agents qui s'exécutent en parallèle ou après elle, puis tout le reste. Une des deux places reste libre pour la réponse : un tracker ou un assistant de mémoire ne fait donc jamais attendre la réponse derrière lui.

Si ton serveur exécute un nombre différent de requêtes à la fois (par exemple avec `OLLAMA_NUM_PARALLEL` dans Ollama, ou le réglage de parallélisme dans LM Studio ou KoboldCpp), clique sur **Clé, adresse, solde** sur la carte de la connexion pour ouvrir **Modifier la connexion**, ouvre **Plus d'options** et règle **Requêtes parallèles** sur le même nombre (le champ affiche 2 quand il est vide). Avec deux requêtes simultanées ou plus, les trackers et les tâches en arrière-plan laissent une place libre pour la réponse. Avec 1, Marinara envoie une requête à la fois : une réponse peut donc devoir attendre qu'un tracker en cours ait terminé. Un compte pour un service nommé, comme OpenAI, qui passe par un proxy sur ton ordinateur n'a pas de limite tant que tu n'en définis pas une ici.

## L'interrupteur Treat as local/custom endpoint

Dans **Edit model**, un interrupteur nommé **Treat as local/custom endpoint** (traiter comme un point d'accès local ou personnalisé) se trouve sous **Local / custom endpoint** (point d'accès local ou personnalisé). Ce réglage est désactivé par défaut. L'interrupteur n'apparaît que pour les anciens modèles qui ne sont pas liés à une connexion. Les modèles que tu ajoutes aujourd'hui ne l'affichent jamais.

Active-le pour un proxy ou un serveur auto-hébergé qui n'est pas un service connu. Il pousse Marinara à toujours tenter les appels d'outils, et il permet à Professor Mari d'utiliser une méthode d'outils de secours (un protocole d'outils en JSON) au lieu des seuls appels d'outils natifs. Active-le si Professor Mari s'arrête après avoir utilisé un outil, ou si ton serveur se dit compatible OpenAI mais gère mal les appels d'outils. Si ton modèle fonctionne sans, laisse-le désactivé.

## Pour les utilisateurs avancés de modèles locaux

### Complétion de chat uniquement

Marinara envoie chaque requête au point d'accès de complétion de chat du serveur (`/v1/chat/completions`) sous forme de liste de messages. Il n'a ni mode de complétion de texte ni templates d'instructions propres : le serveur transforme les messages dans le format de prompt du modèle avec son template de chat. Si les réponses sortent dans le mauvais format, corrige le template sur le serveur, par exemple avec `--jinja` ou `--chat-template <name>` de llama.cpp, ou le réglage du template de chat dans LM Studio, KoboldCpp ou TabbyAPI.

<a id="which-samplers-reach-which-server"></a>

### Quels échantillonneurs sont envoyés à quels serveurs

| Réglage dans Marinara | Clé de la requête | Notes |
| --- | --- | --- |
| **Température**, **Top P**, **Tokens de sortie maximum** | `temperature`, `top_p`, `max_tokens` | Tous les serveurs. |
| **Pénalité de fréquence**, **Pénalité de présence** | `frequency_penalty`, `presence_penalty` | Envoyés quand ils ne valent pas 0. |
| **Top K**, **Min P** | `top_k`, `min_p` | Envoyés aux points d'accès personnalisés quand ils ne valent pas 0. |
| **Verbosité** | `verbosity` | Uniquement quand l'identifiant du modèle correspond à un modèle GPT-5 ou GPT-6. Les autres modèles ne reçoivent jamais ce paramètre. |
| **Séquences d'arrêt** | `stop` | Une par ligne dans **Paramètres avancés** ; écris `\n` pour un saut de ligne. |
| **Échantillonneurs pour ton propre serveur** | voir ci-dessous | Chacun est désactivé jusqu'à ce que tu actives son interrupteur. |
| **Paramètres personnalisés** | n'importe laquelle | JSON brut, pour tout le reste. |

**Échantillonneurs pour ton propre serveur** se trouve dans **Paramètres avancés** (d'un chat, ou dans **Paramètres de chat par défaut** du modèle) pour ton propre serveur, sur ton ordinateur, ton réseau ou Internet (un GPU loué ou un tunnel). Les services en ligne connus comme OpenRouter, DeepSeek ou Chutes ne l'affichent pas. Cette section contient **Pénalité de répétition** (`repetition_penalty`), **Portée de la pénalité de répétition** (`repetition_penalty_range`), **Multiplicateur DRY**, **Base DRY**, **Longueur autorisée DRY** (`dry_multiplier`, `dry_base`, `dry_allowed_length`), **Seuil XTC** et **Probabilité XTC** (`xtc_threshold`, `xtc_probability`), **Typical P** (`typical_p`), **Mode Mirostat**, **Tau Mirostat** et **Eta Mirostat** (`mirostat`, `mirostat_tau`, `mirostat_eta`) et **Facteur de lissage** (`smoothing_factor`). Un serveur ignore les clés qu'il ne connaît pas, et certains échantillonneurs portent des noms différents selon le serveur : llama.cpp accepte `repeat_penalty` et `repeat_last_n`, KoboldCpp `rep_pen` et `rep_pen_range`, TabbyAPI et text-generation-webui `mirostat_mode`. Mets ces noms dans **Paramètres personnalisés** :

```json
{ "repeat_penalty": 1.1, "repeat_last_n": 256 }
```

Les séparateurs de séquence de DRY forment une liste, donc ils vont aussi dans **Paramètres personnalisés** :

```json
{ "dry_multiplier": 0.8, "dry_base": 1.75, "dry_allowed_length": 2, "dry_sequence_breakers": ["\n", ":", "\"", "*"] }
```

```json
{ "xtc_threshold": 0.1, "xtc_probability": 0.5 }
```

Le point d'accès OpenAI d'Ollama n'accepte que les réglages OpenAI (température, top P, les pénalités, stop, seed). Configure ses autres échantillonneurs et sa taille de contexte dans un Modelfile (`PARAMETER num_ctx 16384`) ou avec `OLLAMA_CONTEXT_LENGTH`.

Pour voir ce qui a été envoyé, ouvre **Voir le prompt** sur une réponse : son en-tête liste chaque réglage de la requête sous sa clé de requête, et **Copier le JSON de la requête** copie le corps de la requête exactement tel qu'il a été envoyé.

### Ce que contient le prompt

Voir le prompt affiche les messages tels qu'ils ont été envoyés. Deux éléments viennent du mode de chat, pas de ton preset :

- Dans un chat **Conversation**, chaque message commence par son heure et son auteur, comme `[14:05] Mari: hi`, avec une ligne de date pour les jours précédents, et un bloc `<context>` indique au modèle l'heure et la date actuelles, qui est en ligne et les emplois du temps de chacun. Le modèle en a besoin pour se repérer dans le temps, donc aucun réglage ne permet de les désactiver. Un chat Roleplay n'ajoute ni l'un ni l'autre.
- En Roleplay et en Game Mode, les valeurs des trackers des agents vont dans un bloc `<context>` quand le preset encadre les sections en XML.

### Taille du contexte

Marinara ajuste la taille du prompt à la **Fenêtre de contexte maximale** du modèle et retire les messages les plus anciens pour qu'il tienne dedans. À chaque ouverture de l'application, il demande au serveur sur ton ordinateur ou ton réseau la taille de contexte qu'il utilise et remplit cette valeur :

| Serveur | Où Marinara lit cette valeur |
| --- | --- |
| llama.cpp | `/props` (le `-c` utilisé au démarrage) |
| KoboldCpp | `/api/extra/true_max_context_length` |
| TabbyAPI | `/v1/model` (`max_seq_len`) |
| text-generation-webui | `/v1/internal/model/info` (`truncation_length`) |
| Ollama | `/api/ps` pour un modèle en cours d'exécution, sinon un `num_ctx` défini dans le Modelfile du modèle |
| LM Studio | `/api/v0/models`, pour un modèle chargé |
| vLLM ou un autre serveur | `/v1/models` (`max_model_len` ou `context_length`), quand aucun des points d'accès ci-dessus n'a répondu |

Une valeur que tu saisis dans **Fenêtre de contexte maximale** t'appartient : l'application ne la modifie jamais, et la ligne sous le champ indique "Valeur définie par toi. Marinara ne la modifie jamais." Une valeur indiquée par le serveur porte la mention "Valeur indiquée par ton serveur à l'ouverture de l'application.", et une valeur issue de la liste des modèles est signalée comme telle.

Quand le serveur n'indique rien, le modèle reçoit une valeur supposée de 32K (32 768 tokens). La page Connexions l'affiche comme "Contexte : 32K (supposé)", et l'éditeur de modèle le précise sous **Fenêtre de contexte maximale**. Les modèles enregistrés avant ce changement gardent leurs 128K (également indiqués comme supposés, car Marinara ne peut pas les distinguer d'une valeur que tu as saisie). Règle-la sur la valeur que le serveur utilise réellement. Un serveur avec un contexte plus petit coupe lui-même le prompt, souvent par le début : la fiche de personnage et les instructions peuvent donc disparaître sans aucune erreur.

Professor Mari envoie environ 15 000 tokens (ses instructions et ses outils) avant ta question. Elle a donc besoin d'un modèle avec au moins 16K de contexte, et 32K laisse de la place pour ses réponses.

<a id="thinking-models"></a>

### Modèles qui réfléchissent

Marinara masque le raisonnement d'un modèle derrière **Voir les pensées du modèle** quand il arrive sous forme de `reasoning_content`, dans des balises `<think>`, `<thinking>` ou `<thought>`, ou avec les marqueurs de canal de Gemma. Ajoute d'autres encadrements sous **Balises de réflexion** dans **Paramètres avancés**. **Effort de raisonnement : Désactivé** envoie `reasoning_effort: "none"` et `chat_template_kwargs: {"enable_thinking": false}`, ce qui désactive la réflexion dans Qwen 3 et les templates de chat similaires. Les autres niveaux ne sont pas envoyés à un modèle sur ton propre serveur, sauf pour quelques familles qui les acceptent où qu'elles tournent (comme Kimi K3 et les modèles GPT-5 et ultérieurs d'OpenAI). **Paramètres avancés** indique donc que l'effort de raisonnement n'est pas envoyé.

<a id="marinara-in-docker"></a>

### Marinara dans Docker

Dans un conteneur Docker, `localhost` désigne le conteneur lui-même, pas ton ordinateur. Pour joindre un serveur de modèles sur l'ordinateur qui exécute Docker :

1. Utilise `http://host.docker.internal:11434/v1` (avec le port de ton serveur). Sous Linux, ajoute d'abord `extra_hosts: ["host.docker.internal:host-gateway"]` au service dans `docker-compose.yml`.
2. `host.docker.internal` est une adresse privée : définis donc `PROVIDER_LOCAL_URLS_ENABLED=true` comme dans [Joindre un serveur sur un autre ordinateur](#reach-a-server-on-another-computer).
3. Fais écouter le serveur de modèles au-delà de l'interface de boucle locale (par exemple `OLLAMA_HOST=0.0.0.0`, `--host 0.0.0.0` pour llama.cpp).

## Guides associés

- [Se connecter à un fournisseur d'IA](connecting-to-a-provider.md)
- [Configuration de Sidecar](local-model.md)
- [Modèles de décision](decision-models.md)
- [Référence de configuration du serveur](../CONFIGURATION.md)
