# Fournisseurs d'IA pris en charge

Cette page est une référence pour les principaux services auxquels Marinara Engine peut se connecter : où obtenir leur clé API, leur adresse par défaut et leurs particularités. Pour ajouter une connexion pas à pas, lis d'abord [Se connecter à un fournisseur d'IA](connecting-to-a-provider.md).

Tu choisis un service après **Nouvelle connexion**, dans l'onglet qui correspond à ce qu'il produit : **Texte**, **Image**, **Vidéo**, **Voix** ou **Décision**. Le champ de recherche parcourt tous les onglets. La liste porte le nom indiqué ci-dessous. L'adresse est l'adresse web à laquelle Marinara envoie les requêtes. Elle appartient à la connexion : clique sur **Clé, adresse, solde** sur la carte de la connexion pour ouvrir **Modifier la connexion**, où elle s'appelle **Adresse**. Marinara la remplit pour les services connus. Ne la change que pour un proxy ou un serveur que tu fais tourner. Un modèle utilise l'adresse de sa connexion ; pour un proxy avec un chemin par fournisseur, clique sur **+ Adresse propre** dans l'éditeur du modèle pour donner à un modèle un autre chemin sur le même serveur.

Les modèles changent souvent, cette page ne les liste donc pas. Une fois le compte connecté, la liste des modèles se charge dans le sélecteur. Clique sur **Refresh model list** (actualiser la liste des modèles) dans le sélecteur pour la recharger.

## Services de chat

Ces services utilisent une clé API, sauf les trois services par abonnement, qui passent par une identification sur ton ordinateur.

| Service | Où obtenir une clé |
| --- | --- |
| LinkAPI | `linkapi.ai` |
| OpenAI | `platform.openai.com/api-keys` |
| Anthropic | `console.anthropic.com/settings/keys` |
| Google Gemini | `aistudio.google.com/apikey` |
| Google Vertex AI | `cloud.google.com/vertex-ai/docs/authentication` (guide des identifiants) |
| Mistral | `console.mistral.ai/api-keys` |
| Cohere | `dashboard.cohere.com/api-keys` |
| OpenRouter | `openrouter.ai/keys` |
| NanoGPT | `nano-gpt.com/api` |
| xAI / Grok | `console.x.ai` |
| Arli AI | `www.arliai.com/connection` |
| Z.AI | `z.ai/manage-apikey/apikey-list` |
| DeepSeek | `platform.deepseek.com/api_keys` |
| AI Horde | `aihorde.net/register` (facultatif, voir [AI Horde](#ai-horde)) |
| BeaverNet | `net.beaverai.org/connection` |
| OpenAI-compatible, Claude (Subscription), OpenAI (ChatGPT), Grok CLI (Subscription) | Pas de page de clé. Voir les notes ci-dessous. |

Adresses par défaut, que Marinara remplit pour toi :

- LinkAPI : `https://linkapi.ai/v1` (une passerelle compatible OpenAI avec sa propre clé)
- OpenAI : `https://api.openai.com/v1`
- Anthropic : `https://api.anthropic.com/v1`
- Google Gemini : `https://generativelanguage.googleapis.com/v1beta`
- Google Vertex AI : `https://us-central1-aiplatform.googleapis.com/v1/projects/YOUR_PROJECT_ID/locations/us-central1`
- Mistral : `https://api.mistral.ai/v1`
- Cohere : `https://api.cohere.ai/compatibility/v1`
- OpenRouter : `https://openrouter.ai/api/v1`
- NanoGPT : `https://nano-gpt.com/api/v1`
- xAI / Grok : `https://api.x.ai/v1`
- Arli AI : `https://api.arliai.com/v1`
- Z.AI : `https://api.z.ai/api/paas/v4`
- DeepSeek : `https://api.deepseek.com/v1`
- AI Horde: `https://oai.aihorde.net/v1`
- BeaverNet: `https://net.beaverai.org/v1`
- OpenAI-compatible et les services par abonnement : aucune. Tu saisis une adresse, ou aucune n'est nécessaire.

Toutes les pages de clés commencent par `https://`.

Les trois services par abonnement masquent le champ **API key** (clé API) et le champ d'adresse. Ils ne proposent pas d'embeddings. Les étapes d'installation et d'identification se trouvent dans [Connexions par abonnement Claude, ChatGPT et Grok](subscription-clis.md), qui traite aussi de la consommation du forfait.

Un agrégateur est un service où une seule clé donne accès aux modèles de nombreuses entreprises. OpenRouter et NanoGPT sont des agrégateurs. Une passerelle est un proxy que tu fais tourner ou que tu loues et qui fonctionne de la même façon.

## Notes par service

### OpenAI

**OpenAI** fait tourner les modèles GPT. Pour les images GPT Image, ajoute **OpenAI** et choisis des modèles **Image** sur la même connexion. Il en va de même pour les autres services qui génèrent des images avec la même clé.

### Anthropic

**Anthropic** fait tourner les modèles Claude. La mise en cache des prompts permet au service de réutiliser le début de ton prompt, ce qui peut réduire le coût des longs chats. Active-la avec **Enable prompt caching** (activer la mise en cache des prompts) dans l'éditeur du modèle. **Anthropic** ne propose pas d'embeddings (voir [Embeddings](#embeddings)).

### Google Gemini et Google Vertex AI

**Google Gemini** fait tourner les modèles Gemini via Google AI Studio. C'est la plus simple des deux options Google. Sur les deux options Google, Marinara désactive les filtres de sécurité ajustables de Google, sauf pour toute catégorie que tu règles toi-même dans **Paramètres personnalisés**. Les protections de base de Google, comme la protection de l'enfance, s'appliquent toujours.

**Google Vertex AI** fait tourner Gemini via un projet Google Cloud et demande plus de configuration. Modifie l'adresse et remplace `YOUR_PROJECT_ID` par l'identifiant de ton projet. Change la région si ce n'est pas `us-central1`. Le champ **API key** accepte l'un des éléments suivants, et Marinara reconnaît celui que tu as collé :

1. Une clé JSON de compte de service (un fichier fourni par Google Cloud qui désigne un compte de service).
2. Un jeton d'accès OAuth, par exemple issu de `gcloud auth print-access-token`.
3. Une clé API Vertex. Google ne donne pas la liste de ses modèles pour ces clés : le sélecteur de modèles affiche donc la liste propre à Marinara.

**Gemini 4 Argon**, **Gemini 4 Carbon** et **Gemini 4 Neon** ne fonctionnent que dans les emplacements `global`, `us` et `eu`, pas dans une région unique comme `us-central1`, d'après une note du code de Marinara qui suit la documentation de Google. Pour utiliser l'un de ces modèles, règle l'adresse sur `https://aiplatform.googleapis.com/v1/projects/YOUR_PROJECT_ID/locations/global`. Avec un autre emplacement, Google renvoie une erreur, et Marinara l'affiche.

### Cohere

**Cohere** utilise son point d'accès compatible OpenAI. Si tu colles une ancienne adresse Cohere v2, Marinara la bascule pour toi vers le point d'accès de compatibilité.

### OpenRouter

**OpenRouter** est un agrégateur qui ajoute deux options dans l'éditeur du modèle :

- Le champ **Preferred provider** (fournisseur préféré) force le routage vers un backend nommé. Le nom doit correspondre à celui de la page des modèles d'OpenRouter. Laisse-le vide pour un routage automatique.
- **Activer la mise en cache du prompt** marque les parties du prompt que le modèle peut réutiliser pour ton prochain message, afin de réduire le coût des longs chats. Ce réglage est activé au départ pour chaque modèle que tu ajoutes à une connexion OpenRouter. Les parties marquées dépendent du modèle :

| Modèle | Ce qui est mis en cache | Durée |
| --- | --- | --- |
| Claude | Prompt système (en deux parties avec un résumé, pour garder en cache ce qui précède **Past Events** lors d’un nouveau résumé), historique jusqu’à **Profondeur du cache**, dernier message | 5 minutes, ou 1 heure avec **Mise en cache des tokens prolongée (1 heure)** |
| Qwen | Le prompt système et l'historique du chat jusqu'à **Profondeur du cache** | 5 minutes |
| Gemini | Le prompt système | 5 minutes |
| GPT-5.6 et versions ultérieures | Le prompt système, l'historique du chat jusqu'à des points fixes tous les 10 messages situés au moins à la **Profondeur du cache** en arrière, et le message le plus récent | 30 minutes |
| GPT plus anciens, DeepSeek, Grok, Kimi et autres | Le service met en cache de lui-même, avec ou sans l'interrupteur | Définie par le service |

Marinara demande aussi à OpenRouter de garder chaque chat sur le même backend, pour que le cache de ton dernier message soit toujours là. Cela fonctionne aussi quand l'interrupteur est désactivé. **Fournisseur préféré** fixe plutôt le backend à utiliser.

Quand OpenAI exécute lui-même GPT-5.6 ou une version ultérieure, l'historique du chat reste en cache. Quand c'est Google Vertex qui l'exécute, un nouveau message ne lit que le prompt système dans le cache. Le prompt entier n'est lu dans le cache que si tu le renvoies à l'identique. Les autres services vers lesquels OpenRouter envoie GPT, comme Azure et Amazon Bedrock, n'ont pas été testés. Pour qu'OpenRouter essaie d'abord OpenAI, définis le **Fournisseur préféré** du modèle sur `openai`. Quand OpenAI ne peut pas prendre une requête, OpenRouter peut quand même l'envoyer à un autre service, et ce message relit l'historique du chat sans le cache.

La mise en cache économise le plus quand le début du prompt reste identique entre les messages. Voir [Mise en cache du prompt](../prompts/conditional-prompts.md#prompt-caching).

> **Note :** Écrire dans le cache coûte plus cher qu'une entrée ordinaire, par exemple 1,25 fois pour le cache de 5 minutes de Claude et 2 fois pour son cache d'une heure. La lecture coûte beaucoup moins cher. Voir le [guide de mise en cache du prompt](https://openrouter.ai/docs/guides/best-practices/prompt-caching) d'OpenRouter.

### NanoGPT

**NanoGPT** est un agrégateur sans liste de modèles intégrée. Une fois le compte connecté, le sélecteur charge les modèles auxquels ton compte a droit. Il lit le catalogue détaillé de NanoGPT et indique quels modèles ton abonnement couvre :

| Pastille | Signification |
| --- | --- |
| **Forfait** | Inclus dans ton abonnement, au tarif normal. |
| Un tarif supérieur comme **Forfait ×2** | Inclus, mais chaque token consomme ce multiple du quota. |
| **Payant**, ou un prix | Non inclus. L'utilisation est facturée sur ton solde payant. |
| Pas de pastille | NanoGPT n'avait aucune donnée d'abonnement pour ce modèle. |

#### Consommation de l'abonnement

Avec un abonnement NanoGPT, la connexion peut afficher ton quota en temps réel.

1. Clique sur **⋯** sur la ligne de la connexion, choisis **Modifier la connexion** et ouvre **Usage and balance** (utilisation et solde).
2. Si les lectures externes sont désactivées, clique sur **Turn on** (activer). Pour ajouter une clé de gestion, clique sur **Add a usage-only key** (ajouter une clé réservée à la consommation), colle-la, puis clique sur **Show usage** (afficher la consommation).
3. Active **Show the usage meter on the card** (afficher l'indicateur de consommation sur la carte) et enregistre.

L'indicateur affiche tes quotas hebdomadaires et quotidiens de tokens d'entrée, avec ce qu'il reste et le moment où chacun se réinitialise, par exemple `42M remaining · resets in 4d`. Un quota que NanoGPT ne peut pas communiquer apparaît comme inconnu, et non comme inutilisé. Un abonnement inactif est signalé au lieu d'être représenté comme plein. Le bouton d'actualisation le relit.

Deux identifiants permettent de lire la consommation :

- **Management key** (clé de gestion, recommandée). Crée-en une sur `https://nano-gpt.com/settings#management-api-tokens`, uniquement pour lire la consommation. Elle lit les quotas, mais ne peut ni exécuter de modèles ni dépenser ton solde. Marinara la conserve chiffrée et l'envoie uniquement au point d'accès de gestion de NanoGPT.
- **Ta clé API**, utilisée quand aucune clé de gestion n'est enregistrée. Cela fonctionne, mais la lecture du quota utilise alors une clé qui peut dépenser ton solde.

Le même indicateur apparaît sous la barre de contexte dans le sélecteur de connexion d'un chat et dans les réglages **Connection** (connexion) du chat. Il n'apparaît que si le modèle du chat est un modèle NanoGPT dont l'indicateur est activé, et pas pour **Shuffle** (mélange).

### xAI / Grok

**xAI / Grok** fait tourner les modèles Grok. Grok 4.6 et 4.7 disposent d'une fenêtre de contexte de 500 000 tokens et d'un raisonnement allant jusqu'à **Extra high** (très élevé). Ils prennent en charge les outils du chat, dont **Web Search** (recherche web), pour que les résultats de recherche alimentent la réponse finale.

### Arli AI

**Arli AI** est un service de chat hébergé sans liste de modèles intégrée. Une fois la connexion connectée, le sélecteur charge ses modèles. Pour les images Arli AI, ajoute **Arli AI** et choisis des modèles **Image** sur la même connexion.

### Z.AI

**Z.AI** propose les modèles GLM (GLM 5.4, GLM 5.3, GLM 5.3 Flash et précédents) via sa propre API. Les modèles GLM 5.2, 5.3 et 5.4 acceptent le niveau de raisonnement **Max**. L'adresse par défaut est le point d'accès facturé à l'usage. Le Coding Plan de Z.AI utilise un autre point d'accès, donc sa clé peut ne pas fonctionner ici.

Pour utiliser une clé GLM Coding Plan, règle l'**Adresse** de la connexion sur `https://api.z.ai/api/coding/paas/v4`. GLM 5.4 raisonne toujours : son **Effort de raisonnement** propose **Faible**, **Élevé** et **Max**, sans **Désactivé**.

### DeepSeek

**DeepSeek** sert `deepseek-flash` et `deepseek-v4-pro`. DeepSeek réfléchit par défaut. Son réglage **Effort de raisonnement** utilise les niveaux propres à DeepSeek, et **Désactivé** coupe la réflexion pour cette requête. DeepSeek traite une requête au niveau **Moyen** comme une requête au niveau **Élevé**. La réflexion apparaît dans la réponse, avec l'affichage habituel des pensées.

Certains paramètres ne s'appliquent pas : le panneau les omet donc. **Verbosité**, **Top K** et les pénalités sont abandonnés et ignorés. Tu vois **Température** uniquement quand la réflexion est désactivée. Tu vois **Top P** pour `deepseek-v4-pro` quand la réflexion est désactivée, et pour `deepseek-flash` quand elle est activée.

Connecte DeepSeek avec sa propre tuile, plutôt que de diriger **OpenAI** vers l'adresse de DeepSeek. Le service OpenAI attend les modèles d'OpenAI : avec un modèle DeepSeek, il masque donc les commandes de génération et n'envoie presque aucun de tes réglages.

DeepSeek facture à moitié prix en dehors de ses heures de pointe. Pour voir le prix actuel et quand il change, clique sur **⋯** sur la ligne du compte, choisis **Modifier la connexion** et regarde sous **Utilisation et solde**. Quand Marinara affiche un prix à côté d'un modèle DeepSeek, c'est celui qui s'applique actuellement.

### AI Horde

**AI Horde** est un réseau gratuit où des bénévoles font tourner des modèles sur leurs ordinateurs. Sa tuile crée une connexion **OpenAI-compatible** avec son adresse.

**Clé API** contient d’abord `0000000000`, clé anonyme sans compte. Les requêtes anonymes attendent le plus. Une clé gratuite de `aihorde.net/register` réduit l’attente. Partager ton ordinateur rapporte des kudos (points Horde qui font avancer tes demandes).

Sans kudos, AI Horde limite aussi la longueur d'une réponse et d'un prompt (tout ce que Marinara envoie avec ton message). Les limites baissent quand le réseau est très sollicité. Marinara refait alors la demande de lui-même : avec une réponse plus courte et, si le prompt est trop long, sans les messages les plus anciens.

La liste des modèles actifs change souvent. La file détermine l’attente, de quelques secondes à plusieurs minutes. En cas d’expiration, essaie un autre modèle ou augmente les limites du serveur (voir [Délais](#timeouts)).

### BeaverNet

**BeaverNet** est un réseau communautaire gratuit : des personnes prêtent leurs cartes graphiques pour exécuter des modèles accessibles à tous. Sa tuile crée une connexion **OpenAI-compatible** avec son adresse. Crée une clé gratuite sur `net.beaverai.org/connection`.

### OpenAI-compatible

**Compatible avec OpenAI** connecte un serveur ou un proxy qui accepte le format de requête OpenAI, comme Ollama, LM Studio ou KoboldCpp. Dans la liste **Nouvelle connexion**, il apparaît sous **Adresse compatible avec OpenAI**. La clé peut rester vide pour la plupart des serveurs locaux. Tu saisis l'adresse : l'adresse `/v1` du serveur, ou son adresse de chat complète se terminant par `/chat/completions`. Seules les complétions de chat sont acceptées ; le serveur applique son propre modèle de mise en forme du chat. Voir [Connecter un modèle local ou auto-hébergé](local-self-hosted.md). Pour le petit modèle que Marinara fait tourner tout seul, voir [Configurer Sidecar](local-model.md).

## Images et vidéo

NovelAI est uniquement un service d'images pour le moment : il n'a pas de tuile de chat.

Sous **Images et vidéo**, chaque tuile a sa propre adresse et sa propre règle sur la nécessité d'une clé. Les tuiles sont NovelAI, Venice.ai, Atlas Cloud, fal.ai, SpicyAPI, Pollinations, Stable Horde, Seedance 2.0, Kling et des serveurs locaux : ComfyUI, SD Web UI (AUTOMATIC1111 / Forge), SwarmUI, RunPod Serverless (ComfyUI), Draw Things et Block Entropy. Draw Things, ComfyUI, SwarmUI, SD Web UI et RunPod portent l'étiquette **Auto-hébergé**.

Les modèles d'images et de vidéo d'OpenAI, OpenRouter, xAI, NanoGPT, Arli AI, Z.AI et Google proviennent de ta connexion de chat pour ce service. Ajoute la connexion de chat, puis choisis des modèles **Image** ou **Video** (vidéo) sur cette connexion.

**Kling** nécessite une clé API de [kling.ai/dev/api-key](https://kling.ai/dev/api-key) et des unités prépayées. Un abonnement à l'application Kling ne les inclut pas. Voir [Modèles Kling](../media/scene-video.md#kling-models).

Consulte [Fournisseurs de génération d'images et configuration](../media/image-providers.md) et [Génération de vidéos de scène](../media/scene-video.md).

## Decision

Dans l'onglet **Décision**, les tuiles sont **TypeSafe** (adresse par défaut `https://api.typesafe.ai`), **Own decision server** (ton propre serveur de décision) et **Built-in model (decisions)**. L'onglet liste aussi **NanoGPT**, **OpenRouter** et **Google Gemini**, qui proposent leurs propres modèles de décision (voir [Via NanoGPT](decision-models.md#through-nanogpt) et [Via OpenRouter ou Google Gemini](decision-models.md#through-openrouter-or-google-gemini)). Les autres services de chat qui utilisent le format de chat d'OpenAI peuvent aussi prendre des décisions, mais seulement avec un modèle qui renvoie des log-probabilités (des scores pour chaque réponse possible). Un modèle de décision répond par oui ou par non à des questions sur ton chat. Consulte [Modèles de décision](decision-models.md).

## Audio

Sous **Voice**, un service audio fait parler les voix des personnages et la narration. Choisis une **Audio source** (source audio) :

| Source | Ce que c'est |
| --- | --- |
| ElevenLabs | Voix des personnages et narration. |
| Compatible OpenAI | Tout serveur qui reprend le format vocal d'OpenAI, ainsi qu'OpenRouter, Mistral et NanoGPT. Son adresse peut être l'URL vocale complète se terminant par `/audio/speech`. |
| PocketTTS | Un serveur de voix gratuit que tu fais tourner sur ton propre ordinateur. |
| xAI Voice | Le service de voix de xAI. |

La pastille de type **Voix** dans **Ajouter** liste **ElevenLabs**, **PocketTTS**, **Serveur vocal personnel**, **Modèle intégré (TTS)** quand ton ordinateur peut le faire tourner, ainsi que les services de chat dont la clé donne aussi accès à la voix : OpenRouter, Mistral, xAI et NanoGPT. OpenAI n'en fait pas partie, car il [désactive ses modèles vocaux](../media/tts-setup.md#set-the-address-key-and-model) le 06/01/2027. **Serveur vocal personnel** est un serveur vocal compatible avec OpenAI que tu fais tourner, comme Kokoro ou AllTalk, avec une **Adresse du serveur** et une clé facultative. Voir [Ton propre serveur vocal](../media/tts-setup.md#your-own-speech-server).

Chaque source remplit une adresse et un modèle par défaut. Le réglage **Default voice** (voix par défaut) désigne la voix utilisée quand rien de plus précis, comme une voix propre à un personnage, n'est défini. Le réglage **Request timeout (seconds)** (délai d'attente de la requête, en secondes) fixe le temps pendant lequel Marinara attend une réplique parlée. Augmente-le pour un serveur vocal lent.

Pour choisir la connexion vocale que Marinara utilise par défaut, clique sur **Tâches ›** sous le modèle principal sur la page Connexions, puis sur **Voix (synthèse vocale)**. Pour lire les messages à voix haute avec une connexion, choisis-la comme **Source** dans la carte **Synthèse vocale**. Voir [Configurer la synthèse vocale (TTS)](../media/tts-setup.md) et [Utiliser une connexion audio](../media/tts-setup.md#use-a-voice-model-from-a-connection).

<a id="music--sound-effects"></a>

## Musique et effets sonores

Ce type de connexion produit de la musique instrumentale et des effets sonores, séparément de la voix. Pour en ajouter une, clique sur **Musique** dans **Bibliothèque → Connexions → Nouvelle connexion**, puis sur **ElevenLabs**, **SunoAPI** ou **Serveur de musique personnel**. Voir [Ajouter une connexion de musique et d'effets sonores](connecting-to-a-provider.md#adding-a-music--sound-effects-connection). Une mise à jour (voir ci-dessous) ou une importation peut aussi en créer une. Tu la modifies avec **Modifier le modèle**, où tu choisis son service et actives **Génération de musique**, **Génération d'effets sonores**, ou les deux. La configuration de partie en demande une dans **Connexion Musique et effets sonores**, avec le choix par défaut **Utiliser la connexion Musique et effets sonores par défaut**.

Les services :

- **ElevenLabs** : adresse par défaut `https://api.elevenlabs.io`. Nécessite une clé ElevenLabs. La musique et les effets sonores ont des champs de modèle distincts. ElevenLabs retire `music_v1` le 31/01/2027 et `eleven_text_to_sound_v2` le 01/03/2027. Si ton compte nomme encore l'un d'eux, Marinara demande `music_v2_5` ou `eleven_text_to_sound_v3` à la place et conserve les pistes que tu as déjà.
- **SunoAPI** : adresse par défaut `https://apibox.erweima.ai`. Nécessite une clé de [sunoapi.org](https://sunoapi.org/) et, quand la musique est activée, une **SunoAPI music callback URL** (URL de rappel pour la musique SunoAPI) publique en HTTPS. Il s'agit du service propre à SunoAPI, pas d'une identification avec un abonnement Suno.
- **Serveur compatible personnalisé** (**Serveur de musique personnel** dans **Nouvelle connexion**) : l'adresse de ton serveur. Nécessite un chemin de point de terminaison explicite pour la musique ou les effets sonores et un format de requête pris en charge. Voir [Contrats audio compatibles](../media/tts-setup.md#game-music-and-sound-effects-on-a-compatible-audio-server).

À savoir :

- SunoAPI a besoin de l'adresse de rappel, même si Marinara vérifie lui-même quand la piste est terminée. C'est toi qui fournis l'adresse. Marinara n'en crée pas.
- Les prompts de style musical peuvent compter jusqu'à 1 000 caractères. Ceux des effets sonores, jusqu'à 500.
- Chaque requête peut être facturée par ton fournisseur. Consulte l'[API de musique](https://docs.sunoapi.org/suno-api/generate-music) et l'[API d'effets sonores](https://docs.sunoapi.org/suno-api/generate-sounds). Les effets sonores SunoAPI n'ont pas été vérifiés avec un compte payant.

Lors de la mise à jour, chaque connexion Audio dont la génération est activée reçoit une connexion Music & Sound Effects distincte. Les anciens réglages ElevenLabs autonomes de Game peuvent créer la leur : tu peux donc en voir plusieurs. Les connexions de voix et les voix attribuées ne changent pas, et les identifiants de compte enregistrés pour Game non plus. La génération ne fonctionne que si la connexion migrée correspondante est disponible et que l'option de musique ou d'effets sonores y est activée. Sinon, choisis une autre connexion adaptée. Supprimer une connexion migrée ne la recrée pas au redémarrage. Les points d'accès restaurés depuis un profil restent indisponibles tant que tu ne les as pas vérifiés et enregistrés localement.

Active l'audio généré pour chaque Game, ou active **Indices sonores** dans les réglages des commandes de Roleplay pour utiliser `[sound: description="..."]`. Gacha Forge possède son propre réglage d'audio génératif. L'audio fourni avec Game reste disponible quand la génération est désactivée.

## Embeddings

Les embeddings transforment le texte en listes de nombres pour que Marinara puisse retrouver du texte apparenté. Ils font tourner la recherche sémantique des lorebooks et Memory Recall. La plupart des services de chat te permettent de définir un modèle d'embedding et, en option, une **URL du point de terminaison d'embedding** sous **Plus** → **Recherche sémantique (embeddings)** dans la fenêtre **Modifier le modèle** du modèle.

**Anthropic**, **Claude (Subscription)**, **OpenAI (ChatGPT)** et **Grok CLI (Subscription)** ne savent pas produire d'embeddings. Pour ceux-là, utilise le menu déroulant **Embedding provider** (fournisseur d'embeddings) pour emprunter une autre connexion, comme une connexion compatible OpenAI, **Google Gemini** ou le **Built-in model** (modèle intégré).

Pour utiliser une seule source d'embeddings pour toutes les connexions sans réglages d'embeddings propres, clique sur **Tâches ›** sous le modèle principal sur la page Connexions, puis sur **Embeddings**. **Aucun (modèle local intégré)** garde le modèle d'embeddings intégré. Le modèle d'embeddings propre à un compte ou son **Connexion d'embedding** reste prioritaire. Vectorise à nouveau tes lorebooks et tes souvenirs après ce changement. Voir [Recherche sémantique pour les lorebooks](../lorebooks/semantic-search.md).

<a id="built-in-embedding-model"></a>

### Modèle d'embedding intégré

Marinara peut exécuter un modèle d'embedding sur ton ordinateur, sans compte. Ouvre **Bibliothèque → Connexions**, puis **Sur cet appareil → Embeddings**, choisis un modèle dans **Modèle** et télécharge-le. **Utiliser pour les embeddings** l'affecte à la tâche **Embeddings**.

| Modèle | Téléchargement | Idéal pour |
| --- | --- | --- |
| Qwen3-Embedding-0.6B (**Recommandé**) | 0,64 Go | Meilleurs résultats sur le texte, textes longs |
| EmbeddingGemma-300M | 0,33 Go | Ordinateurs moins puissants, textes courts |
| Nemotron-3.5-Embed-1B | 2,06 Go | Texte et images |

Nemotron-3.5-Embed-1B lit aussi les images. Avec ce modèle pour **Embeddings**, [Knowledge Retrieval](../agents/knowledge-sources.md#search-files-by-page) retrouve les pages de PDF d'après ce qu'elles montrent, [Rechercher les ressources par le sens](../game/game-assets.md#match-assets-by-meaning) examine les images des arrière-plans, la [réutilisation des arrière-plans](../media/scene-backgrounds.md) examine les images de ta bibliothèque, l'[agent Background](../roleplay/backgrounds.md) peut choisir des images de bibliothèque aux noms illisibles, la [page Arrière-plans](../appearance/chat-backgrounds.md#find-pictures-by-what-they-show) de la bibliothèque retrouve les images d'après ce qu'elles montrent, et les [emojis et stickers](../conversation/emoji-stickers-gifs.md) sont proposés d'après leur image. Il a besoin de plus de mémoire (environ 3,6 Go pendant son fonctionnement) et lit une image en environ 10 à 15 secondes sur un processeur, plus vite sur une carte graphique. Son téléchargement inclut aussi la version plus récente du programme llama.cpp utilisée par les modèles de décision, si ton ordinateur ne l'a pas encore. Il ne prend pas en charge le polonais.

Tu peux changer de modèle sans risque : Marinara ne mélange jamais les vecteurs de deux modèles. Vectorise à nouveau tes lorebooks et tes souvenirs après le changement. Les pages de fichiers, la recherche de ressources et les images d'arrière-plan sont préparées à nouveau automatiquement.

### Modèle d'embedding intégré

Marinara peut exécuter un modèle d'embedding sur ton ordinateur, sans compte. Ouvre **Connexions**, va dans l'onglet **Intégré** et ouvre **Modèle intégré**. Descends jusqu'à **Modèle intégré (embeddings)**, choisis un modèle dans **Modèle** et télécharge-le. **Utiliser pour les embeddings** l'affecte à la tâche **Embeddings**.

| Modèle | Téléchargement | Idéal pour |
| --- | --- | --- |
| Qwen3-Embedding-0.6B (**Recommandé**) | 0,64 Go | Meilleurs résultats sur le texte, textes longs |
| EmbeddingGemma-300M | 0,33 Go | Ordinateurs moins puissants, textes courts |
| Nemotron-3.5-Embed-1B | 2,06 Go | Texte et images |

Nemotron-3.5-Embed-1B lit aussi les images. Avec ce modèle pour **Embeddings**, [Knowledge Retrieval](../agents/knowledge-sources.md#search-files-by-page) retrouve les pages de PDF d'après ce qu'elles montrent, [Rechercher les ressources par le sens](../game/game-assets.md#match-assets-by-meaning) examine les images des arrière-plans, la [réutilisation des arrière-plans](../media/illustrator-agent.md#check-pictures-with-a-decision-model) examine les images de ta bibliothèque, l'[agent Background](../roleplay/backgrounds.md) peut choisir des images de bibliothèque aux noms illisibles, la [page Arrière-plans](../appearance/chat-backgrounds.md#find-pictures-by-what-they-show) de la bibliothèque retrouve les images d'après ce qu'elles montrent, et les [emojis et stickers](../conversation/emoji-stickers-gifs.md) sont proposés d'après leur image. Il a besoin de plus de mémoire (environ 3,6 Go pendant son fonctionnement) et lit une image en environ 10 à 15 secondes sur un processeur, plus vite sur une carte graphique. Son téléchargement inclut aussi la version plus récente du programme llama.cpp utilisée par les modèles de décision, si ton ordinateur ne l'a pas encore. Il ne prend pas en charge le polonais.

Tu peux changer de modèle sans risque : Marinara ne mélange jamais les vecteurs de deux modèles. Vectorise à nouveau tes lorebooks et tes souvenirs après le changement. Les pages de fichiers, la recherche de ressources et les images d'arrière-plan sont préparées à nouveau automatiquement.

<a id="timeouts"></a>

## Délais d'expiration

Les modèles lents peuvent atteindre les délais d'expiration du serveur pour les réponses de chat et les appels d'agents. Pour les augmenter, ouvre **Paramètres → Avancé → Délais des requêtes**. Voir [Configuration](../CONFIGURATION.md#timeouts).

## Guides associés

- [Se connecter à un fournisseur d'IA](connecting-to-a-provider.md)
- [Connexions par abonnement Claude, ChatGPT et Grok](subscription-clis.md)
- [Connecter un modèle local ou auto-hébergé](local-self-hosted.md)
- [Fournisseurs de génération d'images et configuration](../media/image-providers.md)
- [Génération de vidéos de scène](../media/scene-video.md)
- [Modèles de décision](decision-models.md)
- [Configuration du Text to Speech (TTS)](../media/tts-setup.md)
