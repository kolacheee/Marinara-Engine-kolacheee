# Se connecter à un fournisseur d'IA

Pour discuter, Marinara Engine a besoin d'un modèle d'IA. Tu peux ajouter un compte pour un service d'IA, coller sa clé API et choisir un modèle. Une clé API est un code secret fourni par le service, qui permet à Marinara d'utiliser ton compte chez lui. Traite-la comme un mot de passe. Marinara propose aussi **Sidecar**, le modèle intégré qui tourne sur l'ordinateur où Marinara s'exécute. Il n'a pas besoin de clé, mais il est conçu pour les tâches d'assistance, pas pour tes chats. Voir [Configuration de Sidecar](local-model.md).

> **Est-ce gratuit ?** Marinara est gratuit. Le service d'IA ne l'est généralement pas : la plupart des services facturent ton utilisation ou demandent d'ajouter du crédit avant qu'une clé fonctionne. Pour commencer gratuitement :
>
> - **AI Horde** ne demande aucune inscription. Marinara remplit sa clé anonyme pour toi. Des bénévoles font tourner les modèles, donc les réponses peuvent attendre dans une file. Un compte AI Horde gratuit réduit l'attente.
> - **OpenRouter** propose des modèles gratuits (avec l'étiquette **Modèles gratuits** dans la liste). Il te faut un compte gratuit et une clé, et OpenRouter limite le nombre de requêtes acceptées par les modèles gratuits par minute et par jour. Voir [Les limites d'OpenRouter](https://openrouter.ai/docs/api-reference/limits).
> - **Sidecar** ne coûte rien, mais il est trop petit pour de bons chats ou du roleplay. Il sert aux tâches d'assistance, comme les trackers et les effets de scène.

## Ajouter un compte

Avant de commencer, procure-toi une clé API auprès d'un service que tu veux utiliser. Après avoir choisi un service, l'étape de la clé propose un lien **Where do I find my key?** (où trouver ma clé ?). Voici les pages qu'il ouvre pour les services courants.

- AI Horde (gratuit, fonctionne sans compte) : [aihorde.net/register](https://aihorde.net/register)
- OpenRouter (propose des modèles gratuits) : [openrouter.ai/keys](https://openrouter.ai/keys)
- LinkAPI : [linkapi.ai](https://linkapi.ai/)
- NanoGPT : [nano-gpt.com/api](https://nano-gpt.com/api)
- OpenAI : [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
- Anthropic : [console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys)
- Google Gemini : [aistudio.google.com/apikey](https://aistudio.google.com/apikey)

La plupart des services te demandent de créer un compte, et certains d'ajouter du crédit, avant qu'une clé fonctionne. Pour les autres services, voir [Fournisseurs d'IA pris en charge](providers-reference.md). Pour utiliser un modèle sur ton propre ordinateur, voir [Connecter un modèle local ou auto-hébergé](local-self-hosted.md).

1. Ouvre **Bibliothèque → Connexions**. (Clique sur **Bibliothèque** en haut à droite, puis sur **Connexions**. Ou appuie sur <kbd>Ctrl</kbd>+<kbd>K</kbd> et tape `connections`. Sur un téléphone ou une tablette, touche le titre dans la barre du haut pour chercher.)
2. Clique sur **Nouvelle connexion** (sur un téléphone, **Nouveau**). En haut, choisis où le modèle s'exécute :
   - **Service en ligne** : un service hébergé comme OpenAI, Anthropic, Google ou OpenRouter, avec sa clé. Ce guide suit ce choix.
   - **Proxy** : une adresse compatible avec OpenAI, par exemple un proxy que quelqu'un a partagé avec toi. Voir [Ajouter un proxy](#adding-a-proxy).
   - **Sur cet ordinateur** : un serveur que tu exécutes, comme Ollama ou LM Studio. Voir [Connecter un modèle local ou auto-hébergé](local-self-hosted.md).

   Marinara mémorise ton choix sur cet appareil. La première fois, la fenêtre s'ouvre sur **Proxy**, ou sur **Service en ligne** si tu n'as pas encore de compte de chat.
3. Sous **Service en ligne**, la liste affiche **Recommandé**, puis **Abonnements** et **Services A–Z**. Les onglets sous le champ de recherche (**Texte**, **Image**, **Vidéo**, **Voix**, **Décision** et **Musique**) filtrent la liste. **Texte** regroupe les services de chat. Clique sur le service voulu ou tape dans **Rechercher des services ou coller une clé**. Tu peux aussi coller ta clé dans ce champ : une clé commençant par `sk-ant-` (Anthropic), `sk-or-` (OpenRouter), `sk-proj-` (OpenAI), `AIza` (Google) ou `pst-` (NovelAI) ouvre son service avec la clé déjà remplie. Marinara ne lit que le début de la clé et ne l'envoie nulle part pour identifier le service. Pour les autres clés, y compris les clés commençant simplement par `sk-` que de nombreux services utilisent, tu dois choisir le service. Tant que tu n'as pas de compte de chat, l'onglet **Texte** ne liste que les services **Recommandé**. Clique sur **Afficher tous les services** pour voir les autres.
4. Colle ta clé dans **Clé API**, sauf si elle y est déjà. Clique sur le bouton en forme d'œil pour vérifier que tu l'as collée en entier. Pour **AI Horde**, la clé anonyme est déjà remplie.
5. Clique sur **Connecter**. Marinara teste la clé et lit la liste des modèles du service.
6. Une carte indique **… est connecté**. Sous **Trouvé dans … – à utiliser pour :**, chaque ligne correspond à une tâche, comme **Principal** ou **Images**. Principal, c'est la tâche qui consiste à écrire les réponses de tes chats. Coche les tâches qui doivent utiliser le modèle trouvé par Marinara. Si le service n'a pas de liste de modèles, saisis l'ID du modèle dans la ligne.
7. Clique sur **Terminé**. Un message indique les tâches que le compte assure désormais, avec **Annuler**. Ou clique sur **Passer pour l'instant** pour garder le compte sans lui attribuer de tâche.

Ce que tu vois : la page Connexions affiche la carte du compte, et **Modèle principal**, en haut, affiche le modèle qui écrit tes réponses. Démarre un chat et envoie un message : une réponse veut dire que tout fonctionne.

Deux autres endroits ouvrent la même fenêtre, avec une fin différente :

- **Depuis un nouveau chat**, la fenêtre affiche les modèles du service après **Connecter**. Les modèles **Recommandé** sont en haut. Clique sur l'un d'eux ou tape un nom dans **Rechercher ou saisir un ID de modèle…**, puis clique sur **Commencer à discuter**. Le chat utilise ce modèle. **Faire de … mon Main** (ou **Définir … comme Main**) en fait aussi ton modèle Main.
- **Depuis la liste des modèles d'une tâche**, la fenêtre te ramène à cette tâche, avec le nouveau modèle dans sa liste.

Si ça n'a pas marché :

- **The key was not accepted. Check that you copied all of it.** veut dire que la clé a été refusée : vérifie que tu l'as copiée en entier. Colle de nouveau la clé et clique sur **Try again** (réessayer). La clé doit venir du service que tu as choisi.
- **The service is busy, or your credit is used up.** veut dire que le service est occupé, ou que ton crédit est épuisé. Ajoute du crédit sur le site du service, ou attends et réessaie.
- **Marinara could not reach** s'affiche quand Marinara n'a pas pu joindre le service. Vérifie ta connexion internet, puis clique sur **Try again**.

### Ajouter un proxy

Un proxy est un serveur qui transmet tes requêtes à un modèle, par exemple un proxy inverse géré par une communauté. La plupart des proxies acceptent le format de requête d'OpenAI.

1. Dans **Bibliothèque → Connexions**, clique sur **Nouvelle connexion**, puis sur **Proxy**.
2. Saisis l'adresse du proxy dans **Adresse du serveur**, par exemple `https://proxy.example.com/v1`.
3. Si le proxy t'a fourni un mot de passe ou une clé, colle-le dans **Clé API (facultative)**.
4. Clique sur **Connecter**. Marinara lit la liste des modèles du proxy. Choisis ensuite les tâches qu'il doit assurer, comme à l'étape 6 ci-dessus.

Un proxy qui ne comprend que le format de Claude ou de Gemini se configure sous **Service en ligne** : choisis **Anthropic** ou **Google Gemini**, puis saisis l'adresse du proxy dans **Plus d'options → Adresse**.

**Modifier le compte** indique la catégorie à laquelle appartient un compte (**Service en ligne**, **Proxy** ou **Sur cet ordinateur**) avant le nom du service.

### Champs facultatifs du compte

Clique sur **More options** (plus d'options) à l'étape de la clé pour afficher ces champs. Laisse-les vides, sauf si tu en as besoin.

- **Name (optional)** (nom, facultatif) : le nom affiché sur la page Connections. Vide, c'est le nom du service. Un deuxième compte pour le même service reçoit les 4 derniers caractères de sa clé, par exemple `OpenAI · …a1b2`.
- **Adresse** : l'endroit où Marinara envoie les requêtes. Quand ce champ est vide, Marinara utilise l'adresse propre au service. Ne le remplis que pour un proxy, une passerelle ou un serveur que tu fais tourner toi-même. Les services qui passent par une identification sur ton ordinateur ne l'affichent pas. Pour un service qui utilise le format de chat d'OpenAI, une adresse complète se terminant par `/chat/completions` fonctionne aussi. Marinara utilise la partie qui précède pour chaque requête.
- **Requests per minute** (requêtes par minute) : ralentit Marinara sur ce compte. Vide veut dire sans limite. Les valeurs autorisées vont de 1 à 600.
- **Parallel jobs** (tâches en parallèle) : le nombre de requêtes exécutées en même temps. Vide veut dire sans limite, sauf pour un compte Custom sur ton propre ordinateur ou ton réseau domestique (ou un compte marqué comme auto-hébergé), où un champ vide signifie deux requêtes à la fois. Les valeurs autorisées vont de 1 à 16. Dans **Edit account** (modifier le compte), ce même réglage s'appelle **Parallel requests** (requêtes en parallèle). Quand des requêtes attendent une place, elles passent dans l'ordre des tâches : les agents qui s'exécutent avant la réponse, puis la réponse, puis les agents qui s'exécutent en parallèle ou après elle, puis tout le reste. Avec deux requêtes simultanées ou plus, la réponse trouve toujours une place libre.

Certains services utilisent une identification sur ton ordinateur au lieu d'une clé. Ils affichent l'étiquette **Sign in** (se connecter) et n'ont pas de champ de clé. Voir [Connexions par abonnement Claude, ChatGPT et Grok](subscription-clis.md). Pour un serveur sur ton propre ordinateur, voir [Connecter un modèle local ou auto-hébergé](local-self-hosted.md). Après un test raté, **Continue anyway** (continuer quand même) apparaît. Ce bouton enregistre le compte sans test réussi.

### Ajouter un compte Musique et effets sonores

Un compte **Musique et effets sonores** compose de la musique et des effets sonores pour Game Mode, les **Indices sonores** de Roleplay et des agents comme Gacha Forge. Il est distinct des comptes de synthèse vocale qui lisent les messages à voix haute.

1. Dans **Bibliothèque → Connexions**, clique sur **Nouvelle connexion**, puis sur l'onglet **Musique**. La liste affiche **ElevenLabs**, **SunoAPI** et **Serveur de musique personnel**.
2. Clique sur ton service.
3. Colle sa clé API. Pour **Serveur de musique personnel**, saisis d'abord l'**Adresse du serveur**. Sa clé est facultative.
4. Clique sur **Connecter**. Marinara enregistre le compte sans tester la clé. Les effets sonores sont activés. La musique est activée pour **ElevenLabs** et **Serveur de musique personnel**. La musique de SunoAPI reste désactivée tant que tu n'as pas ajouté son URL de rappel à l'étape suivante. Avec **ElevenLabs**, la fenêtre se ferme et le compte est prêt.
5. Avec **SunoAPI** ou **Serveur de musique personnel**, l'éditeur de modèle du compte s'ouvre. Pour SunoAPI, saisis l'**URL de rappel pour la musique SunoAPI** et active **Génération de musique**. Pour ton propre serveur, choisis le **Format de l'API de génération** et saisis les chemins des points d'accès. Puis enregistre.

Ton premier compte Musique et effets sonores devient le compte par défaut, utilisé par **Utiliser la connexion Musique et effets sonores par défaut** dans la configuration de Game Mode. Pour vérifier la clé, ouvre le modèle du compte avec **Modifier le modèle** et clique sur **Générer une musique de test**. Chaque morceau de test peut être payant auprès de ton service. Pour les détails de chaque service, voir [Musique et effets sonores](providers-reference.md#music--sound-effects).

### Démarrer un chat sans compte

Si tu démarres un chat avant d'avoir un modèle, Marinara ouvre d'abord la fenêtre **Nouvelle connexion**. Après **Connect**, clique sur un modèle, puis sur **Start chatting**.

## La page Connections

Les comptes se gèrent sur la page **Connexions** (**Bibliothèque → Connexions**). Le titre indique combien de comptes et de modèles tu as. De haut en bas, elle affiche :

- **Importer** (charger un fichier de compte), le bouton d'export et **Nouvelle connexion** (sur un téléphone, **Nouveau**).
- **Modèle principal** : le modèle qui écrit tes réponses. Clique dessus pour en choisir un autre. En dessous, une phrase indique les tâches qui utilisent Principal et celles qui ont leur propre modèle, avec **Tâches ›**. **Tâches ›** ouvre la page **Tâches** (voir [Choisir le modèle de chaque tâche](#choosing-the-model-for-each-job)). Si une tâche a besoin d'un modèle, la ligne indique combien **nécessitent ton attention**.
- Une carte par compte. Elle liste les modèles que tu as ajoutés aux favoris, avec les tâches de chacun (comme **Principal** ou **Agents**). **Parcourir les … modèles**, en bas de la carte, ouvre la liste complète du compte. **Clé, adresse, solde ›** (ou **Corriger la clé** quand elle manque) ouvre la page du compte. Une carte n'affiche **Clé requise** ou **Désactivé** que si quelque chose ne va pas.
- **Sur cet appareil** : [Sidecar](local-model.md) et les autres composants que Marinara peut exécuter sur son propre ordinateur, comme un modèle vocal. Ceux que tu n'as pas configurés se trouvent derrière **… de plus sur cet appareil**.

D'autres outils apparaissent à mesure que ta liste grandit. **Rechercher des comptes et des modèles** apparaît dès que tu as environ huit modèles ou trois comptes. **Tous les types** (**Chat**, **Images**, **Vidéo** ou **Voix**) apparaît dès que tu as plusieurs types de comptes. **Par compte** / **Par dossier** apparaît dès que tu crées un dossier.

Chaque compte dispose d'un bouton **⋯** avec **Modifier le compte**, **Remplacer la clé** et **Ajouter un modèle**. **Modifier le compte** contient aussi **Tester le compte**, **Utiliser ce compte** (désactive-le pour arrêter de l'utiliser sans le supprimer) et les [champs facultatifs](#optional-account-fields). Pour regrouper les modèles dans des dossiers, voir [Organiser les connexions](organizing-connections.md).

Un **compte**, c'est une clé, une identification ou une adresse enregistrée pour un service. Si tu utilises deux clés pour le même service, tu as deux comptes. Un **modèle** est un modèle d'IA que tu as enregistré depuis un compte. Chaque modèle enregistré garde ses propres réglages.

## Choisir le modèle de chaque tâche

Une tâche, c'est quelque chose qu'un modèle fait pour toi. Pour les voir toutes, clique sur **Tâches ›** sous **Modèle principal** sur la page Connexions. La page **Tâches** liste toutes les tâches avec leur fonction :

| Tâche | Fonction |
| --- | --- |
| **Principal** | Écrit les réponses dans tes chats |
| **Agents** | Exécute les tâches des agents en arrière-plan |
| **Incarner** | Écrit un message à ta place quand tu le demandes |
| **Professor Mari** | Te répond dans le chat de Professor Mari |
| **Réponses rapides** | Répond aux questions courtes dans la recherche |
| **Images**, **Vidéo**, **Voix** | Dessine des images, crée des clips vidéo, lit les réponses à voix haute |
| **Dictée** | Transforme tes paroles en texte |
| **Décision** | Petites vérifications oui/non pour les agents et Illustrator |
| **Embeddings** | Retrouve les anciens messages et le lore par leur sens |
| **Lecture d'images** | Décrit les images que tu envoies |

La page les classe dans **Modèle principal**, **Modèle propre** (les tâches qui ont leur propre modèle), **Suit une autre tâche** (la plupart utilisent Principal) et **Désactivé ou non configuré**. Une tâche n'a besoin de son propre modèle que si elle doit utiliser autre chose que Principal.

Pour changer le modèle d'une tâche, clique dessus sur la page **Tâches**. La fenêtre **Modèle pour** cette tâche s'ouvre. Pour **Décision** et **Embeddings**, voir aussi [Modèles de décision](decision-models.md) et [Fournisseurs d'IA pris en charge](providers-reference.md#embeddings). **Dictée** ouvre la configuration de la reconnaissance vocale.

Dans **Model for** :

1. Regarde la liste.
2. Clique sur un modèle. La liste l'affiche sous **Now** (actuel), puis tes modèles **Starred** (favoris), puis tes modèles enregistrés, classés par compte. **All models** (tous les modèles), sous un compte, ouvre sa liste complète. Tape dans **Search all models or paste a model ID** (rechercher dans tous les modèles ou coller un ID de modèle) pour chercher dans tous les comptes à la fois. Inutile d'enregistrer un modèle d'abord.

**En cas d'échec**, en haut de la fenêtre, choisit un second modèle qui répond quand le premier échoue. **Nouvelle connexion**, en bas, ouvre la fenêtre **Nouvelle connexion**.

### Quand une fonction a besoin d'un modèle

Une fonction qui ne peut pas marcher sans un certain type de modèle affiche une étiquette **Nécessite un modèle d'image** (ou son équivalent pour la vidéo, l'audio, la décision ou le chat). Tu la vois sur la carte de l'agent sur la page **Agents**, dans **Réglages du chat**, dans l'éditeur d'agent et dans les fenêtres d'images et de vidéo. Clique sur **Configurer** à côté, puis choisis un modèle ou clique sur **Nouvelle connexion**. L'étiquette disparaît dès que la tâche a un modèle.

## Tester un compte

**Connect** teste déjà la clé. Pour tester de nouveau plus tard, clique sur **⋯** sur le compte, choisis **Edit account** et clique sur **Test account**. Ce bouton vérifie la clé et l'adresse telles que tu les as saisies, avant l'enregistrement.

## Choisir un modèle pour un seul chat

Un nouveau chat utilise ton modèle **Principal**. Pour donner un autre modèle à un chat, clique sur le bouton du modèle dans la zone de saisie du chat (l'icône de lien, qui porte le nom du modèle actuel), ou utilise le champ **Modèle** dans **Réglages du chat → Connexion**. Les deux ouvrent **Modèle pour ce chat** :

- **Actuel** indique le modèle qu'utilise le chat. **Ce chat uniquement** veut dire que le chat a son propre choix. **comme Main** veut dire qu'il utilise Main.
- **Recent** (récents) et **Starred** listent tes modèles par compte.
- **Search models or paste an ID…** (rechercher des modèles ou coller un ID) cherche dans tous les comptes. **Browse** (parcourir) ouvre la liste complète d'un compte.
- **Comme Main** efface le choix propre au chat. **Shuffle** choisit un modèle différent à chaque fois.

Un choix ne change que ce chat. Le message qui suit un choix propose **Make it my Main model** (en faire mon modèle Main) et **Undo** (annuler). En Game Mode, le champ s'intitule **Game Master model** (modèle du maître du jeu).

## Erreurs fréquentes

Si un test ou un message échoue, commence par vérifier ces points :

- Une clé erronée ou expirée. Clique sur **⋯** sur le compte, choisis **Remplacer la clé** et colle à nouveau la clé. Un compte sans clé affiche **Clé requise**.
- Un compte désactivé. Il affiche **Off**. Clique sur **⋯**, choisis **Edit account** et active **Use this account**.
- Une clé venant d'un autre service. Chaque service exige sa propre clé.
- Une **Address** bloquée. Vide, elle utilise l'adresse propre au service.

Pour d'autres solutions, consulte [Résoudre les problèmes de Marinara Engine](../TROUBLESHOOTING.md).

## Guides associés

- [Organiser les connexions](organizing-connections.md)
- [Fournisseurs d'IA pris en charge](providers-reference.md)
- [Connexions par abonnement Claude, ChatGPT et Grok](subscription-clis.md)
- [Connecter un modèle local ou auto-hébergé](local-self-hosted.md)
