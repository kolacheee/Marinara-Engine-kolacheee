# Résoudre les problèmes de Marinara Engine

Trouve ton symptôme, puis applique la solution. La plupart des problèmes disparaissent quand tu redémarres Marinara.

- **Application de bureau :** choisis **Quit Marinara Engine** (quitter Marinara Engine) dans le menu de l'icône de notification, puis relance l'application. Sur un bureau Linux qui n'affiche pas d'icône de notification, appuie sur <kbd>Ctrl</kbd>+<kbd>Q</kbd> dans la fenêtre.
- **Application Android et application pour iPhone et iPad :** balaie-la hors de la liste des applications récentes, puis rouvre-la. Si l'application est connectée à un autre appareil, redémarre Marinara sur cet appareil.
- **Autres installations :** utilise le lanceur (`start.bat`, `start.sh` ou `start-termux.sh`).

## Les premiers réflexes

1. Force le rafraîchissement de la page : <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> sous Windows ou Linux, <kbd>⌘</kbd>+<kbd>Shift</kbd>+<kbd>R</kbd> sur un Mac.
2. Regarde la console du serveur (la fenêtre de terminal qui fait tourner Marinara) et cherche les lignes d'erreur en rouge. Elles désignent en général le vrai problème. Si le serveur tourne ailleurs (un NAS, un VPS, Docker), ouvre **Paramètres → Avancé → Dépannage → Ouvrir la console** pour lire les mêmes lignes dans l'application. L'application de bureau n'a pas de fenêtre de console. Elle écrit ces lignes dans `logs/server.log`, dans son [dossier de données](installation/desktop-app.md#find-your-data-and-settings).
3. Pour demander de l'aide, active d'abord le **Debug mode** (mode débogage). Voir [Obtenir de l'aide](#get-more-help).

<a id="my-character-does-not-reply"></a>

## Mon personnage ne répond pas

Vérifie ces points dans l'ordre.

1. Cherche une notification (un court message en haut de l'écran). Elle nomme en général le problème. Voir [Erreurs de connexion et de génération](#connection-and-generation-errors).
2. Vérifie que le chat a une connexion et un modèle : ouvre **Réglages du chat** et regarde la connexion. S'il n'y en a aucune, ajoute une connexion dans **Connexions**. Voir [Se connecter à un fournisseur d'IA](connections/connecting-to-a-provider.md).
3. Vérifie que la clé API est correcte et que la connexion a du crédit. Une clé erronée ou un solde vide est une cause fréquente.
4. Vérifie le nom du modèle et, pour un serveur local comme Ollama ou LM Studio, que le serveur tourne.
5. Renvoie ton message, ou choisis un autre modèle.

Si rien n'y fait, active le **Debug mode** et lis la console du serveur. Voir [Obtenir de l'aide](#get-more-help).

<a id="app-not-loading-on-mobile--another-device"></a>

## L'application ne se charge pas sur un mobile ou un autre appareil

Un téléphone, une tablette ou un autre ordinateur ne peut pas ouvrir Marinara. Pour les étapes de configuration, voir [Accéder depuis un téléphone ou une tablette](REMOTE_ACCESS.md#access-from-a-phone-or-tablet).

Le plus souvent, c'est l'une de ces trois causes :

- **Adresse.** La page dépasse le délai d'attente. Le serveur écoute sur `127.0.0.1` (cet ordinateur uniquement), sauf si `HOST=0.0.0.0` est défini. Les lanceurs le définissent. Avec `pnpm start` ou l'application de bureau, définis-le toi-même. Pour l'application de bureau, voir [Autoriser les autres appareils à se connecter](installation/desktop-app.md#let-other-devices-connect). Pour Docker, publie le port : voir [Ouvrir Marinara depuis un autre appareil](installation/containers.md#open-marinara-from-another-device). Marinara exécuté dans l'application Android ou l'application pour iPhone et iPad ne répond qu'à cette application.
- **Réseau.** Les deux appareils doivent être sur le même réseau Wi-Fi, et aucun pare-feu ne doit bloquer le port. Le port par défaut est `7860`, ou ton `PORT`.
- **Connexion.** La page affiche **Accès bloqué** ou renvoie **403**. Configure un identifiant avec le code de configuration à usage unique du journal du serveur, ou dans **Paramètres → Avancé → Accès**. Voir [Option 1 : connexion](REMOTE_ACCESS.md#option-1-login-recommended). Si `IP_ALLOWLIST` est défini, ajoute l'adresse de l'appareil à la liste ou supprime ce réglage : un appareil absent de la liste reçoit une erreur **403** même avec un identifiant.

Autres causes :

- **Proxy ou tunnel sur la même machine.** Un reverse proxy ou un tunnel sur la même machine exige la connexion, et il doit ajouter un en-tête de transmission comme `X-Forwarded-For`. nginx et HAProxy n'en ajoutent pas par défaut ; voir [Ajouter un en-tête de transmission](REMOTE_ACCESS.md#add-a-forwarding-header). Le trafic Tailscale direct est approuvé par défaut. Les visiteurs de Tailscale Serve ou Funnel comptent comme transmis par un proxy et exigent la connexion. Le trafic Docker de pont sur le même hôte n'est approuvé que tant que tu n'as défini ni connexion, ni `IP_ALLOWLIST`, ni `TRUSTED_AUTH_PROXY`.
- **Nom personnalisé pour cet ordinateur.** Une visite par un nom associé à `127.0.0.1` dans `/etc/hosts` compte comme transmise par un proxy. Utilise plutôt `localhost`, `127.0.0.1`, le nom d'hôte de la machine ou un nom `*.localhost`.
- **Too many wrong passwords.** Attends 15 minutes, puis connecte-toi. Tu as oublié le mot de passe ? Lance `node scripts/reset-login.mjs` dans le dossier Marinara, sur l'ordinateur qui fait tourner Marinara. Dans Docker, lance `docker exec <container> node scripts/reset-login.mjs`. Redémarrer le serveur permet aussi de réessayer.
- **Untrusted request host.** Pour un domaine public ou un domaine de reverse proxy, ajoute son nom d'hôte exact à `TRUSTED_HOSTS` dans `.env`. Les adresses IP directes restent acceptées.
- **Connexion demandée avec un nom local.** Un appareil dans `IP_ALLOWLIST` ou sur Tailscale n'a pas besoin de mot de passe uniquement s'il ouvre Marinara avec une adresse IP, le nom de cet ordinateur ou un nom dans `TRUSTED_HOSTS`. Les autres noms `.local`, `.home.arpa` et les noms sans point exigent la connexion. Ouvre Marinara avec son adresse IP, ou ajoute le nom à `TRUSTED_HOSTS` dans `.env`. Dans Docker, ajoute le nom utilisé sur ton réseau local. Le log du serveur indique l'appareil et le nom.
- **Trop de secrets d'administration incorrects.** Après 10 secrets d'administration incorrects différents en 15 minutes, les actions sensibles depuis cet appareil échouent avec **429 Too Many Requests**. Attends 15 minutes, ou redémarre le serveur, puis saisis le bon secret dans **Sécurité**.
- **Actions sensibles bloquées** (sauvegardes, effacement de données, mises à jour) depuis cet appareil. Sur l'ordinateur du serveur lui-même, ouvre **Paramètres → Avancé → Sécurité** et clique sur **Créer un secret d'administration**, ou définis `ADMIN_SECRET` dans le `.env` du serveur. Saisis le secret dans **Sécurité** sur l'autre appareil et clique sur **Enregistrer**.

Voir [Accès à distance](REMOTE_ACCESS.md) et la [FAQ](FAQ.md). Si tu as été verrouillé après une mise à jour, voir [Verrouillé après une mise à jour](REMOTE_ACCESS.md#locked-out-after-updating).

<a id="the-app-feels-slow-on-a-phone-or-tablet"></a>

## L'application semble lente sur téléphone ou tablette

La première ouverture d'une page peut prendre un moment, le temps de charger les images et la page elle-même. Ensuite, les appuis devraient répondre rapidement. Si l'un d'eux reste lent :

1. Ouvre **Paramètres → Avancé → Dépannage** et active **Show tap timings** (afficher les temps de réponse aux appuis). Ce réglage concerne uniquement cet appareil.
2. Utilise l'application comme d'habitude. Un petit encadré sombre près du coin inférieur gauche liste tes derniers appuis.
3. Chaque ligne indique l'élément touché, puis `shown · smooth · longest frame · loads`, le tout en millisecondes (ms, millièmes de seconde).

| Mesure | Signification |
| --- | --- |
| **shown** | Le temps écoulé jusqu'au premier changement à l'écran après l'appui. |
| **smooth** | Le temps écoulé jusqu'à la fin des changements à l'écran. Le vert indique que tout va bien ; au-delà de 400, la valeur passe au rouge et l'attente se remarque. |
| **longest frame** | La plus longue saccade pendant ce temps. |
| **loads** | Le nombre de requêtes déclenchées par l'appui et le moment où la dernière s'est terminée. Un tiret indique qu'il n'y en a eu aucune. |

À essayer :

- Si **loads** représente l'essentiel de **smooth**, l'attente vient du serveur ou du réseau, pas de l'écran. Un serveur sur le même Wi-Fi est plus rapide qu'un serveur accessible par Internet.
- Si **smooth** est élevé et que **loads** affiche un tiret, c'est l'écran qui est lent. Désactive le thème un instant (appuie trois fois sur <kbd>Esc</kbd>, ou ajoute `?safe` à la fin de l'adresse) et touche à nouveau le même élément. Si c'est beaucoup plus rapide, le thème est en cause. Préviens son auteur, ou consulte [Garder un thème rapide](appearance/theme-author-guide.md#keeping-a-theme-fast).
- **Paramètres → Apparence → Effets** contient **Réduire les effets d'ambiance** et **Effets graphiques réduits**. Ces deux réglages rendent les appareils lents plus fluides.

Quand tu signales une lenteur, joins la ligne des temps de réponse de l'appui concerné. Désactive **Show tap timings** quand tu as terminé.

## Enregistrement bloqué, ou réglages qui ne tiennent pas

Un enregistrement semble réussir, mais il est annulé quand tu recharges la page. La protection intersites (CSRF) le bloque, parce qu'elle ne fait pas confiance à l'adresse de ce navigateur. Tu vois une bannière rouge qui prévient que les enregistrements échoueront silencieusement, ou une notification intitulée **Save blocked: missing CSRF header**, **Save blocked: cross-site request rejected** ou **Save blocked: origin not trusted**.

La boucle locale, les adresses de réseau privé, Tailscale et le pont Docker sont approuvés automatiquement. Le problème arrive surtout avec une adresse IP publique ou un nom de domaine. Ajoute l'adresse à `CSRF_TRUSTED_ORIGINS` dans `.env`, en séparant les valeurs par des virgules. La bannière a un bouton **Copy** (copier) qui compose la ligne pour toi. Aucun redémarrage n'est nécessaire.

```bash
CSRF_TRUSTED_ORIGINS=http://203.0.113.10:7831,https://chat.example.com
```

<a id="connection-and-generation-errors"></a>

## Erreurs de connexion et de génération

Les erreurs de génération s'affichent sous forme de notification en haut de l'écran. La notification donne la raison et reste affichée assez longtemps pour être copiée.

| Message ou symptôme | Solution |
| --- | --- |
| **No API connection configured for this chat** | Le chat n'a aucune connexion. Ajoutes-en une dans **Connexions**, puis choisis-la pour le chat. Voir [Se connecter à un fournisseur d'IA](connections/connecting-to-a-provider.md). |
| Le modèle n'accepte pas un paramètre | Ouvre **Réglages du chat → Paramètres avancés** et désactive l'interrupteur à côté du paramètre que nomme la notification. |
| Le modèle indique qu'un paramètre est obligatoire | Active l'interrupteur de ce paramètre. |
| **This model's chat template needs user and assistant messages to take turns** | Certains modèles locaux, comme les modèles basés sur Mistral servis par llama.cpp, ont besoin de messages qui alternent. Marinara fusionne les messages consécutifs et réessaie une fois. Si le problème persiste, règle **Post-traitement des messages** sur **Envoyer l'historique en un seul message** dans **Réglages du chat → Paramètres avancés**, ou sers le modèle avec un gabarit de chat (chat template) moins strict. |
| **The AI returned an empty response. Try sending your message again.** | Renvoie ton message. Si ça se répète, essaie un autre modèle ou une autre connexion. |
| **The model declined this request** | Le modèle a refusé d'écrire cette réponse. En Game Mode, voir [Le modèle refuse un tour](game/getting-started.md#the-model-declines-a-turn). Ailleurs, réessaie, puis essaie un autre modèle, preset ou fiche de personnage. |
| **A generation is already in progress for this chat** | Une réponse est encore en cours de streaming, c'est-à-dire d'affichage au fil de l'écriture. Attends, ou clique sur **Stop** (arrêter), puis réessaie. |
| **No connections are marked for the random pool** | Le routage aléatoire est activé, mais aucune connexion n'est dans le pool. Ajoutes-en une, ou désactive le routage aléatoire. |
| **The server refused the connection. It may be off, or the port may be wrong.**, **... refused the connection. Is that server running?**, **The server refused the connection. It may be off.** | Rien n'écoute à cette adresse. Démarre le serveur (Ollama, LM Studio, KoboldCpp, etc.) et vérifie le port dans l'adresse de la connexion. Voir [Connecter un modèle local ou auto-hébergé](connections/local-self-hosted.md#test-the-connection). |
| **Marinara couldn't reach the server. Check the address, and that the server is running.**, **Couldn't reach ...**, **Marinara could not reach ...**, **No answer at this address. Is the server running?**, **Couldn't get a reply: your AI connection couldn't be reached.** | Marinara n'a reçu aucune réponse. Vérifie que l'adresse ne contient pas de faute et que ta connexion internet fonctionne. Pour un serveur sur un autre ordinateur de ton réseau, voir [Atteindre un serveur sur un autre ordinateur](connections/local-self-hosted.md#reach-a-server-on-another-computer). Si l'adresse est celle d'un tunnel, il a peut-être expiré : colle sa nouvelle adresse. |
| **Couldn't reach the server. Check your connection, then use Retry on the reply.**, **Server unreachable** | Ton navigateur a perdu le contact avec Marinara lui-même, pas avec le service d'IA. Vérifie que Marinara fonctionne encore, puis utilise **Réessayer** sur la réponse. Sur Android, voir [Marinara ne répond plus tant que Termux n'est pas au premier plan](#marinara-stops-responding-until-termux-is-in-the-foreground). |
| **The service turned the key down (401). Check the key, or sign in again.**, **Key not accepted (401). Check that you copied all of it.**, **Couldn't get a reply: your AI connection turned the request down. Check its key or account.** | Le service n'a pas accepté la clé (401 ou 403). Colle de nouveau la clé dans la connexion, sans espaces, et vérifie que le compte est actif et dispose de crédit. |
| **Nothing was found at this address or model ID (404). Check both.**, **The server answered 404. Check the address.**, **Address not found.** | L'adresse est joignable, mais incorrecte. Une adresse compatible OpenAI se termine généralement par `/v1` (par exemple `http://localhost:1234/v1`). Vérifie aussi le nom du modèle. Voir [Adresses des serveurs locaux courants](connections/local-self-hosted.md#addresses-of-common-local-servers). |
| **This model or its server doesn't accept tool calls. Pick a model that does.**, **One of Professor Mari's tools could not run.** | La connexion de Professor Mari ne prend peut-être pas en charge les appels d'outils, comme certains serveurs locaux et proxys. Choisis pour elle une autre connexion ou un modèle qui prend en charge les appels d'outils. Voir [Choisir sa connexion](home/professor-mari.md#pick-a-connection-for-her). |
| **The server took too long to answer. It may be busy; try again in a moment.** | Le serveur n'a pas répondu à temps. Un serveur local peut encore être en train de charger le modèle, ou un service en ligne peut être occupé. Attends un peu et envoie de nouveau. Un message de test abandonne après 120 secondes ; **Annuler** l'arrête plus tôt. |
| Chaque message échoue avec une erreur réseau, et ton ordinateur n'accède à Internet que par un proxy | Indique ce proxy à Marinara. Voir [Proxy HTTP sortant](CONFIGURATION.md#outbound-http-proxy). |

## Après une mise à jour

Les problèmes juste après une mise à jour, d'abord en termes simples :

- L'écran est blanc ou paraît ancien : voir [Écran blanc, figé ou d'apparence ancienne](#blank-stale-or-old-looking-screen) et [Page blanche ou JavaScript renvoyé en HTML après une mise à jour](#blank-page-or-javascript-served-as-html-after-an-update).
- Des chats ou des presets semblent manquer : voir [Des données semblent manquer après une mise à jour](#data-seems-missing-after-an-update). Tes données sont presque toujours encore sur le disque.
- Les chats paraissent vides après un retour à une ancienne version : voir [Les chats n'affichent aucun message après un retour à une ancienne version](#chats-show-no-messages-after-switching-to-an-older-version).

<a id="blank-stale-or-old-looking-screen"></a>

### Écran blanc, figé ou d'apparence ancienne

Le serveur tourne, mais le navigateur affiche une page blanche, ou l'application paraît ancienne après une mise à jour. Le navigateur conserve une copie en cache de l'application web.

1. Force le rafraîchissement.
2. Si ça ne suffit pas, ouvre **Settings → Advanced → Updates** (Paramètres → Avancé → Mises à jour) et clique sur **Actualiser l'application**.

**Actualiser l'application** recharge la version actuelle de la page et conserve tes données. Voir [Actualiser l'application dans ton navigateur](UPGRADING.md#refresh-the-app-in-your-browser).

<a id="blank-page-or-javascript-served-as-html-after-an-update"></a>

### Page blanche ou JavaScript renvoyé en HTML après une mise à jour

Une erreur comme "Failed to load module script" avec un type `text/html` signifie que le navigateur a demandé un fichier JavaScript absent de la build. Supprimer tes données ne règle pas le problème.

1. Arrête le serveur.
2. Relance `start.bat`, `start.sh` ou `start-termux.sh`. Le lanceur recompile les fichiers incomplets du client avant de démarrer. Pour une installation manuelle, lance d'abord `pnpm build` depuis la racine du dépôt.
3. Si la page reste blanche, force le rafraîchissement ou essaie une fenêtre de navigation privée.

Si ça échoue encore, signale l'URL complète du fichier en échec, le statut HTTP, le Content-Type et la première ligne de la réponse, avec la sortie du lanceur.

<a id="data-seems-missing-after-an-update"></a>

### Des données semblent manquer après une mise à jour

Ne supprime aucun dossier de données. Marinara conserve les données actives dans un dossier `storage`, à l'intérieur de son dossier de données. Cherche `storage` dans `packages/server/data/` et dans `data/`. L'application de bureau garde son dossier de données [ailleurs](data/where-data-is-stored.md#find-the-data-folder). Le serveur affiche au démarrage les dossiers qu'il a retenus.

<a id="chats-show-no-messages-after-switching-to-an-older-version"></a>

### Les chats n'affichent aucun message après un retour à une ancienne version

Les versions récentes de Marinara stockent les enregistrements de chaque chat (messages, swipes, souvenirs, images) dans leurs propres fichiers, ce qui accélère l'enregistrement des longs chats. Les anciennes versions ne savent pas lire cette organisation, donc les chats paraissent vides. Les données sont toujours sur le disque.

Marinara bloque les retours en arrière évidents. Le lanceur saute une mise à jour automatique qui installerait une version incompatible, et le programme de mise à jour intégré affiche une erreur qui renvoie ici.

Si tu as fait une mise à jour puis es revenu à une ancienne version, restaure la sauvegarde faite avant la mise à jour. Voir [Revenir à une ancienne version](UPGRADING.md#downgrading-to-an-older-version), qui explique aussi les formats de stockage.

La commande ci-dessous fonctionne uniquement pour les données dont le format de stockage est inférieur à 8. Elle convertit l'organisation des fichiers de chat :

1. Arrête le serveur Marinara.
2. Depuis le dossier Marinara, lance :

   ```bash
   node scripts/protect-launcher-data.mjs unshard
   ```

3. Passe à l'ancienne version et démarre-la.

La commande reconstruit l'organisation à fichier unique à partir des fichiers propres à chaque chat. Rien n'est supprimé. Les fichiers propres à chaque chat restent dans des dossiers nommés `<table>.post-unshard-<timestamp>`, et les éventuels originaux `.pre-shard` restent aussi. Quand tu refais la mise à jour, Marinara reconvertit tes données.

Dans Docker ou Podman, les données sont dans le volume `marinara-data`. Arrête le conteneur, lance la commande ci-dessous, puis démarre l'ancienne image :

```bash
docker compose run --rm marinara node scripts/protect-launcher-data.mjs unshard
```

## Problèmes d'installation et de lancement

### Ordinateur : JavaScript heap out of memory pendant la vérification des types du client

La compilation s'arrête et indique `The client type-check needs about 2.5 GiB of Node.js heap`. La limite définie dans ton `NODE_OPTIONS` est trop basse, et la compilation conserve une limite que tu as définie. Monte `--max-old-space-size` à 2560 ou plus. Si `NODE_OPTIONS` contient `--max-old-space-size-percentage`, augmente plutôt celui-ci, car il prend le pas sur l'autre. Tu peux aussi retirer les deux options. Relance ensuite le lanceur. Tes données restent intactes.

### Le serveur ne revient pas après Redémarrer le serveur

Démarre Marinara avec `start.bat`, `start-local.bat`, `start.sh`, `start-termux.sh` ou `pnpm start`. Ces commandes gardent le serveur rattaché à son lanceur et démarrent un remplaçant une fois l'ancien processus terminé. Le redémarrage depuis l'application ferme les connexions persistantes après quatre secondes et force la sortie après huit. Une sortie forcée peut interrompre des écritures en attente. Les lancements directs avec `node` et les processus de surveillance de développement ne sont pas remplacés : arrête-les et relance-les toi-même. Dans Docker, l'image officielle démarre le nouveau serveur dans le même conteneur. Sous Windows, appuie sur <kbd>Ctrl</kbd>+<kbd>C</kbd> dans la console du lanceur et attends **Shutdown complete** avant de la fermer.

Ne lance pas un second serveur sur le même dossier de données tant que le premier tourne encore. Arrête d'abord un processus resté actif.

### Le navigateur s'ouvre avant la fin du démarrage

Mets à jour et redémarre avec le lanceur. Celui-ci n'ouvre le navigateur qu'une fois que le serveur signale qu'il est prêt. Si le démarrage échoue, aucun onglet ne s'ouvre : conserve donc l'erreur du terminal. Pour ouvrir l'application toi-même, définis `AUTO_OPEN_BROWSER=false`.

### Windows : erreur EPERM ou erreur de signature corepack pendant l'installation de pnpm

pnpm est le gestionnaire de paquets dont Marinara se sert pour installer son code. `EPERM: operation not permitted` ou une erreur de signature corepack signifie que corepack n'a pas pu écrire dans le dossier d'installation de Node. Essaie l'une de ces solutions, puis relance le lanceur :

1. Fais un clic droit sur ton terminal, choisis **Run as administrator** (exécuter en tant qu'administrateur) et lance le lanceur.
2. Installe pnpm toi-même : `npm install -g pnpm@12.15.0`
3. Dans un terminal administrateur, mets corepack à jour : `npm install -g corepack`

### Erreur de version de pnpm, ou `'pnpm' is not recognized`

Marinara utilise pnpm 12.15.0. Le lanceur récupère la bonne version pour toi, et tu n'as pas besoin de remplacer d'abord une ancienne version globale de pnpm. Mets Marinara à jour (`git pull` dans son dossier si le lanceur n'y arrive pas), puis relance le lanceur. Si ça échoue encore, installe la version exacte et relance le lanceur :

```bash
npm install -g pnpm@12.15.0
```

### Linux : ERR_PNPM_ENAMETOOLONG pendant l'installation

Une ancienne installation a laissé derrière elle des chemins de dossiers trop longs. Depuis le dossier Marinara, lance :

```bash
rm -rf node_modules .pnpm .pnpm-store
```

Relance ensuite `./start.sh`. Pour une installation manuelle, lance `pnpm install`.

## Problèmes de Sidecar

**Sidecar** est le modèle intégré. Il tourne sur l'ordinateur qui fait tourner Marinara, sans clé API. Pour le configurer, voir [Configuration de Sidecar](connections/local-model.md).

- **Sidecar runtime install is disabled.** Sur ton propre ordinateur, définis `SIDECAR_RUNTIME_INSTALL_ENABLED=true` dans `.env`. Depuis un autre appareil, enregistre d'abord ton secret d'administration dans **Settings → Advanced → Security**.
- **Le téléchargement ou la configuration du modèle échoue depuis un autre appareil** (une adresse réseau ou Docker). Le secret d'administration peut lui aussi être nécessaire. Sur ton propre ordinateur, il ne l'est pas.
- **Écart de taille ou d'empreinte SHA-256** pour un fichier llama.cpp, MLX ou uv fourni. Marinara a rejeté le fichier avant de l'utiliser. Mets à jour ou réinstalle Marinara, puis réessaie. Ne décompresse pas, ne modifie pas et ne contourne pas le fichier.

## Mémoire et résumés

### Memory Recall ne rappelle rien

**Memory Recall** recherche les messages antérieurs qui ne tiennent plus dans le prompt et y remet les plus pertinents. Tant que tout le chat tient dans la fenêtre de contexte, il n'ajoute rien. Voir [Ce que Memory Recall ajoute](agents/memory.md#what-memory-recall-adds).

1. Ouvre **Réglages du chat → Memory Recall** et vérifie que **Mémoire** est réglée sur **Simple**.
2. Ouvre **Accéder aux souvenirs de ce chat**. Dans **Souvenirs de ce chat**, regarde le statut de chaque fragment.
3. Le statut **Waiting for vector** signifie que le souvenir est encore en cours de traitement. Attends, puis reprends le chat.
4. **Embedding indisponible** signifie qu'aucune source d'embedding ne fonctionne. Configure une connexion d'embedding, ou laisse le modèle d'embedding intégré se charger. Pour utiliser une seule source dans tous les chats, choisis-la pour la tâche **Embeddings** dans l'onglet **Tâches** de **Connexions** (**Tâches ›** sous **Modèle principal**).

Un souvenir a besoin d'au moins 5 nouveaux messages pour être créé. Le rappel n'affiche que les souvenirs qui correspondent étroitement à ton nouveau message : il peut donc ne rien renvoyer même quand des souvenirs existent.

### Advanced Memory signale des scènes à vérifier

Un point fixe sur le bouton **Réglages du chat**, ou une notification indiquant qu'Advanced Memory a trouvé des problèmes, signifie que certains souvenirs de scène sont flous, obsolètes ou manquants.

1. Ouvre **Réglages du chat → Memory Recall**, ou clique sur **Corriger** dans la notification.
2. Clique sur **Corriger**. Le bouton répare toutes les scènes qu'il peut avec le modèle auxiliaire et ne touche jamais aux résumés que tu as modifiés.
3. Sélectionne chaque numéro de scène sous **need your review** (à vérifier), vérifie son texte et ses personnages dans **Access memories for this chat**, puis clique sur **Save correction** (enregistrer la correction).

Si **Corriger** s'arrête sur une erreur, vérifie la connexion du modèle auxiliaire, puis clique sur **Reprendre le traitement** ou de nouveau sur **Corriger**. Voir [Corriger les problèmes de mémoire](agents/advanced-memory.md#fixing-memory-problems).

### Les résumés ne se génèrent pas

Les résumés ont besoin d'une connexion texte fonctionnelle.

- Roleplay : ouvre **Réglages du chat → Résumés**, vérifie qu'une connexion est définie, et utilise **Résumer les anciens messages** pour rattraper le retard d'un chat ancien.
- Conversation : ouvre **Réglages du chat → Résumés** et utilise **Rattrapage** pour retenter les jours en échec.
- Si ton chat exige une approbation d'écriture pour les agents, un résumé rédigé par l'IA attend ta relecture.
- Un résumé qui échoue à répétition, par exemple à cause d'une clé API invalide, est retenté plus tard. Corrige la connexion, puis utilise **Backfill**.

## Problèmes avec les agents téléchargeables

- **Le catalogue d'agents ne se charge pas dans Library → Agents.** L'ordinateur qui fait tourner le serveur, et pas seulement ton navigateur, doit pouvoir joindre le catalogue [Pasta-Devs/Marinara-Agents](https://github.com/Pasta-Devs/Marinara-Agents) en HTTPS. Les agents installés continuent de fonctionner hors ligne. Rétablis la connexion, puis clique sur **Refresh** (actualiser) ou **Try again** (réessayer).
- **Une carte ou un appel installé n'apparaît pas.** Ferme complètement Marinara, puis redémarre-le. Ces packages restent à l'état **Restart required** jusqu'au prochain démarrage. Les jeux de Conversation s'activent tout de suite. Si l'installation a échoué, actualise le catalogue et vérifie que le jeu est indiqué comme prêt. Ajouter un jeu dans les réglages **Commands** (commandes) d'un chat n'est nécessaire que pour que les personnages puissent le lancer eux-mêmes, pas pour sa commande slash manuelle.
- **La première migration des packages ne se termine pas.** Ne supprime ni `data/capability-packages` ni tes données de chat. Marinara réessaie au démarrage suivant, et les sélections de tes chats restent enregistrées.
- **`data/capability-runtime-snapshots` ou `data/capability-packages/versions` volumineux.** Inutile de faire le ménage. Marinara supprime les anciennes copies au démarrage et garde la version actuelle et la précédente de chaque agent.
- **Un téléchargement de package est refusé.** La somme de contrôle, la liste de fichiers, la plage de versions de Marinara ou les chemins de l'archive ne correspondent pas au catalogue officiel. Mets Marinara à jour, actualise le catalogue et réessaie. N'extrais pas un artefact à la main dans le dossier de données.
- **Mises à jour.** Les mises à jour d'agents ne s'appliquent jamais au démarrage. Marinara te demande d'abord. Avec **Not now** (pas maintenant), tu gardes la version installée, et le bouton **Update** (mettre à jour) reste disponible dans **Library → Agents** (Bibliothèque → Agents). Une mise à jour échouée laisse la version installée en place. Un environnement d'exécution serveur qui rate son contrôle de démarrage revient à la version précédente.

## Problèmes du navigateur de fiches

Le **Navigateur de fiches** recherche sur les sites publics de personnages. Ouvre-le avec **Parcourir en ligne** en haut de **Bibliothèque → Personnages** ou **Bibliothèque → Personas**. (Dans la disposition classique, c'est le bouton **Télécharger** en haut du panneau **Personnages** ou **Personas**.)

- **JannyAI affiche un blocage Cloudflare.** Visite une fois le site JannyAI dans le même navigateur pour passer la vérification, puis réessaie.
- **La connexion à Pygmalion ne tient pas après un redémarrage.** C'est normal. Cette connexion ne vit que dans la mémoire du serveur. Ouvre la fenêtre de connexion et recolle ton token.
- **CharacterTavern affiche un avis au lieu des résultats.** C'est normal. Son nouveau site web ne propose plus la connexion qu'utilisait Marinara. Télécharge la fiche depuis character-tavern.com et importe le fichier.

## Problèmes de génération de médias

### Le nettoyage de l'arrière-plan d'un sprite peine sur une scène complexe

Les sprites générés utilisent normalement la transparence native ou un fond uni que Marinara retire. Une pièce photographiée, un décor détaillé, des ombres marquées ou des couleurs qui se confondent avec l'arrière-plan peuvent nécessiter la solution de secours par IA, qui est facultative :

```bash
pnpm backgroundremover:install
```

Redémarre ensuite Marinara et clique sur **Réappliquer le nettoyage** dans la fenêtre de génération de sprites. Marinara essaie d'abord le nettoyage intégré et n'utilise le modèle d'IA que si le bord ne paraît pas uniforme. Si l'installation échoue :

- Vérifie que Python 3.9 à 3.11 est installé. Les versions plus récentes peuvent imposer de lentes compilations natives.
- Lance `pnpm backgroundremover:reinstall`.
- Pour te passer de la solution de secours par IA pendant que tu cherches la panne, définis `SPRITE_BACKGROUND_REMOVAL_ENGINE=builtin` dans `.env`.

### Les storyboards de Game Mode ou de Roleplay n'apparaissent pas

Les storyboards transforment une narration terminée en images-clés, avec des clips en option. Voir le [Guide de l'agent Storyboard](game/storyboard.md) et [Game Mode : premiers pas](game/getting-started.md).

- Installe **Storyboard** depuis **Bibliothèque → Agents**, puis active **Activer les agents** et **Activer les storyboards** pour le chat.
- Les images-clés ont besoin d'une connexion d'images. Les clips ont aussi besoin d'une connexion vidéo.
- Game, en automatique : ouvre **Réglages du chat → Agents → Storyboards** et vérifie que **Illustrations automatiques du storyboard** est activé. Active **Animations automatiques du storyboard** pour les clips.
- Vidéo de scène manuelle : ouvre **Réglages du chat → Galerie**, génère ou téléverse une image, puis utilise **Vidéo** ou **Animer l'illustration**. Regarde l'onglet **Vidéos**.
- Roleplay : ajoute l'agent **Storyboard** au chat. Choisis **Images fixes** ou **Animations**, règle **Messages par épisode** et choisis la connexion d'images. Avec **Manuel uniquement**, la génération part de **Créer un storyboard** dans la section **Galerie** de **Réglages du chat**.
- Si un prompt personnalisé fonctionne mieux avec tous les personnages réunis, désactive **Utiliser les prompts de personnage NovelAI**.
- Les services lents peuvent dépasser le délai d'attente. Augmente `IMAGE_GEN_TIMEOUT_MS` ou `VIDEO_GEN_TIMEOUT_MS` dans `.env`, puis redémarre Marinara.
- Si tu vois `Outbound response exceeded 31457280 bytes`, la réponse du service d'images a dépassé la limite par défaut de 30 Mio pour les réponses que Marinara lit en mémoire. ComfyUI peut atteindre cette limite quand il intègre le workflow ou les images de référence dans le fichier. Désactive les métadonnées dans ComfyUI, ou augmente `IMAGE_GEN_MAX_RESPONSE_BYTES` dans `.env` et redémarre Marinara. Voir [Délais d'attente et limites des réponses d'image](CONFIGURATION.md#timeouts) pour les limites distinctes des images 4K reçues en streaming depuis l'API native de Gemini.

### La génération du monde en Game Mode affiche une erreur JSON

Si le modèle renvoie du JSON invalide (du texte structuré), Marinara ouvre une fenêtre comme **Impossible de préparer la partie** au lieu de jeter le tour.

Pour la configuration du monde et la fin d'une session, la fenêtre propose d'abord **Réessayer**, qui sollicite de nouveau le modèle. Certains modèles répondent en texte brut au lieu de renvoyer les données du jeu ; si cela persiste, choisis un autre modèle pour le Game Master. Pour corriger toi-même la réponse, clique sur **Corriger la réponse à la main** :

1. Corrige les accolades, les virgules ou les champs dans l'éditeur. La bannière affiche **JSON is valid.** dès que le texte est analysable.
2. Clique sur **Format** (mettre en forme) pour remettre la présentation au propre.
3. Clique sur **Appliquer le JSON réparé** pour l'utiliser sans régénérer la réponse.

## Voix, appels et TTS

- **Les personnages ne parlent pas pendant un appel.** Text to Speech (la synthèse vocale) n'est pas configuré. Ouvre **Connexions → Synthèse vocale**, active-le, choisis une source, saisis ta clé, choisis une voix et enregistre. Un personnage sans voix apparaît uniquement en texte.
- **La voix s'arrête avec "No audio after N s".** Ton serveur vocal est plus lent que le délai d'attente de Marinara, ce qui est courant pour un serveur local sur un portable. `N` est ton délai d'attente actuel. Augmente **Délai d'attente des requêtes (secondes)** dans **Connexions → Synthèse vocale**, ou dans la connexion audio que nomme le message. Voir [Délai d'attente des requêtes](media/tts-setup.md#request-timeout).
- **Le microphone ne fonctionne pas.** Installe **Calls** depuis **Library → Agents**. Ouvre ensuite **Connections → Speech to text** (Connexions → Reconnaissance vocale), repère **Local speech model** (modèle vocal local) sous **On this device** (sur cet appareil), choisis un modèle Whisper et clique sur **Download Whisper** (télécharger Whisper). Firefox en a besoin, car il ne propose pas de reconnaissance vocale intégrée au navigateur. Désinstaller Calls supprime ses modèles Whisper. Tu peux aussi utiliser ton propre serveur : voir [Utiliser ton propre serveur de reconnaissance vocale](conversation/calls.md#use-your-own-speech-to-text-server).
- **"This device can't run the local model for this."** (Cet appareil ne peut pas faire tourner le modèle local pour ça.) Android et les Mac avec un processeur Intel ne peuvent pas faire tourner les petits modèles de Marinara : sa propre recherche, les voix intégrées, le modèle vocal local et le lecteur d'humeur des avatars. Le message dit quoi utiliser à la place, par exemple [ton propre serveur de reconnaissance vocale](conversation/calls.md#use-your-own-speech-to-text-server). Une build Lite ne contient pas ces modèles : le message y dit donc qu'il leur faut une installation complète.

### La connexion Spotify du Music DJ échoue sur une installation distante ou réseau

Le mode Spotify de l'agent Music DJ passe par OAuth, un transfert de connexion dans lequel Spotify te renvoie vers une adresse de rappel (l'URI de redirection). Spotify n'accepte que les adresses en `https://` ou `http://127.0.0.1`, et refuse les simples adresses IP de réseau.

- Sur localhost, l'éditeur affiche une adresse de rappel en `127.0.0.1`. Déclare-la auprès de Spotify.
- En HTTPS, l'éditeur affiche ton adresse de rappel HTTPS. Déclare celle-là.
- Si le HTTPS se termine en amont et que l'hôte ne correspond pas, définis `SPOTIFY_REDIRECT_URI` dans `.env` avec ton adresse de rappel publique.
- Sur une installation réseau en HTTP simple, la fenêtre pop-up ne peut pas se charger, mais sa barre d'adresse contient un code valide. Copie l'URL complète, déplie **Browser couldn't reach the callback?** sous le bouton Connect et colle-la. L'URL reste valide 10 minutes.

La solution la plus propre consiste à servir Marinara en HTTPS.

## Emplois du temps et heure

### Les emplois du temps de Conversation ou Noodle utilisent le mauvais fuseau horaire, ou affichent `Etc/Unknown`

Pour les emplois du temps de Conversation, choisis **Fuseau horaire des emplois du temps** dans les réglages du chat Conversation ou dans l'éditeur d'emploi du temps d'un personnage. L'option **Utiliser le fuseau horaire de l'appareil** le réinitialise.

Pour Noodle ou d'autres tâches du serveur, supprime toute ligne `TZ=` vide du `.env` et redémarre Marinara pour qu'il utilise le fuseau horaire de l'hôte. Pour en définir un, utilise un nom IANA comme `TZ=Europe/Warsaw`.

## Stockage et données

### Le démarrage indique qu'un autre processus utilise peut-être le répertoire de données

Un seul serveur peut écrire dans un dossier de données local. Si le démarrage signale **Another Marinara Engine process ... may be using** le dossier, ferme l'autre processus Marinara et recommence.

Après un plantage ou le déplacement d'un volume Docker, le démarrage peut signaler **The storage writer lease ... is incomplete or invalid**, ou nommer un processus qui n'existe plus.

1. Vérifie que tous les processus et conteneurs Marinara qui utilisent ce dossier de données sont arrêtés.
2. Supprime uniquement le dossier `.writer-lease` nommé dans l'erreur.
3. Redémarre Marinara. Ne supprime pas le dossier `storage` ni aucun fichier de table.

Marinara libère de lui-même un bail d'écriture laissé par un processus planté sous Linux, sous Android, dans les conteneurs et sous Windows quand le dossier de données se trouve sur un disque local. L'étape manuelle est le repli pour le stockage réseau ou partagé, les lecteurs amovibles et (sous Windows) un ordinateur renommé après le plantage.

<a id="cannot-access-a-network-or-external-folder"></a>

### Impossible d’accéder à un dossier réseau ou externe

Marinara garde les données uniquement dans son dossier de données, et l’import d’un dossier SillyTavern ne lit que les dossiers autorisés par le serveur. Pour un partage réseau ou un autre disque :

- **Tes données se trouvent sur un partage réseau.** Fais pointer `DATA_DIR` dans `.env` vers un dossier du partage, puis redémarre Marinara. Voir [Stockage](CONFIGURATION.md#storage). L'application de bureau ignore `DATA_DIR` dans `.env` et a [sa propre façon de déplacer le dossier](installation/desktop-app.md#move-the-data-folder). Déplace le dossier de données en entier : si tu relies à un autre disque un seul des dossiers qu'il contient, comme `avatars` ou `backgrounds`, ses images ne se chargent pas et Marinara répond **Not found** pour elles.
- **Tu importes un dossier SillyTavern depuis un partage.** Un chemin saisi doit être dans le dossier personnel de l’utilisateur du serveur, sinon **Marinara can only read folders inside your home folder** apparaît. Sur l’ordinateur du serveur, clique plutôt sur **Parcourir** et choisis le dossier. Ou ajoute-le à `IMPORT_ALLOWED_ROOTS` dans `.env`, séparé par des virgules, puis redémarre. Une fois ce réglage défini, seuls ses dossiers sont autorisés, même via le sélecteur ; ajoute aussi ton dossier personnel si tu y importes encore.
- **Le navigateur de dossiers de l’app ouvre ton dossier personnel.** Il n’affiche que les dossiers à l’intérieur, indépendamment de `IMPORT_ALLOWED_ROOTS`. Pour un partage extérieur, ajoute son dossier à `IMPORT_ALLOWED_ROOTS`, redémarre et saisis son chemin dans **Chemin du dossier SillyTavern**.
- **Le partage est déconnecté.** Reconnecte-le avant de démarrer Marinara, puis réessaie.

### Backup ou Export renvoie une erreur 403

Les sessions sur le même ordinateur peuvent faire des sauvegardes sans secret d'administration. Les requêtes venant d'un autre appareil, d'une adresse réseau, de Docker, ou d'un proxy ou d'un tunnel sur le même ordinateur en exigent un. Crée-le dans **Paramètres → Avancé → Sécurité** sur l'ordinateur du serveur lui-même, ou définis `ADMIN_SECRET` sur le serveur, puis enregistre la même valeur dans **Sécurité** sur l'autre appareil. Pour que la boucle locale l'exige aussi, définis `MARINARA_REQUIRE_ADMIN_SECRET_ON_LOOPBACK=true`. Si `REQUIRE_AUTH_FOR_LOOPBACK_PROXY=false`, les visiteurs transmis profitent du contournement local. Garde cette protection activée pour un proxy ou un tunnel public.

### L'import indique que le fichier n'est pas une archive ZIP lisible

Marinara lit les fiches `.charx`, les packages `.marinara`, les packages d'agent et les dépôts d'agents personnalisés comme des archives ZIP. Il refuse une archive endommagée, ou dont le contenu ne correspond pas à sa liste de fichiers, avec **The file is not a readable ZIP archive** (ou **Could not read .marinara package**). La cause habituelle est un téléchargement incomplet : télécharge de nouveau le fichier. Si tu as créé l'archive toi-même, recrée-la avec l'option de compression de ton système, `zip` ou 7-Zip.

**Package contains too many files** signifie qu'un package d'agent ou un dépôt contient plus de 8 192 fichiers. **.marinara package has too many entries** signifie qu'un package `.marinara` contient plus de 8 entrées. Retire les fichiers en trop et réessaie.

<a id="desktop-app-problems"></a>

## Problèmes de l'application de bureau

Cette section concerne l'[application de bureau](installation/desktop-app.md). Ses messages d'erreur donnent l'emplacement du fichier de log, `logs/server.log`, dans le dossier de données. Retires-en les textes privés avant de le partager.

| Message ou symptôme | Solution |
| --- | --- |
| **Marinara Engine could not start**, et le port est déjà utilisé | Un autre Marinara tourne. Ferme-le. Ou change le numéro de `PORT` dans le fichier `.env` que le message indique. |
| **Marinara Engine cannot copy this data** | Le message donne la raison. Le plus souvent, l'ancien Marinara tourne encore. Ferme-le, puis réessaie. |
| **Marinara Engine ne trouve pas son dossier de données** | Connecte le disque qui contient le dossier, puis clique sur **Réessayer**. Si tu as déplacé le dossier, clique sur **Choisir son emplacement actuel**. |
| **Marinara Engine was not updated** | Le message donne la raison. Tu as toujours la version précédente, et rien n'y a été modifié. |
| **The newest release has no update file for this app** | Cette version n'a pas encore de fichier pour ton système. Réessaie plus tard. |
| Ton téléphone ne peut pas ouvrir Marinara | L'application ne répond d'abord qu'à son propre ordinateur. Voir [Laisser d'autres appareils se connecter](installation/desktop-app.md#let-other-devices-connect). |
| La fenêtre est fermée et il n'y a pas d'icône de notification | Relance l'application. La fenêtre revient. |
| Le bouton du microphone affiche une erreur | La reconnaissance vocale ne fonctionne pas dans la fenêtre de l'application. Choisis **Open in browser** (ouvrir dans le navigateur) dans le menu de l'icône de notification et dicte ton texte là. |

> **Avertissement :** **Utiliser le dossier par défaut**, dans le message sur le dossier de données, ouvre Marinara avec ce que contient le dossier par défaut, qui peut être vide. L'application cesse alors d'utiliser l'autre dossier.

<a id="android-app-problems"></a>

## Problèmes de l'application Android

Cette section concerne l'[application Android](installation/android-app.md), `marinara-engine-android-app.apk`. Pour Marinara dans Termux, voir [Problèmes Termux](#termux-problems).

| Message ou symptôme | Solution |
| --- | --- |
| Il n'y a pas de bouton **Start Marinara Engine** (démarrer Marinara Engine), et l'écran te dit de mettre à jour Android System WebView ou Chrome | Mets à jour l'application indiquée dans Google Play, puis rouvre Marinara Engine. En attendant, tu peux te connecter à un Marinara qui tourne sur un autre appareil. |
| **This phone's storage is full.** | Libère de la place, puis touche **Try again**. |
| **Marinara Engine stopped three times in a row** | Le téléphone manque de mémoire. Ferme d'autres applications, puis touche **Try again**. |
| **Nothing answered there.** | Vérifie que Marinara tourne sur l'autre appareil, qu'il laisse entrer d'autres appareils et que le téléphone est sur le même réseau. |
| **Android keeps the app off your network.** | Touche **Open the app's settings** (ouvrir les réglages de l'application). Là, sous Autorisations, autorise **Nearby devices** (appareils à proximité). Touche ensuite **Try again**. |
| **This phone does not trust the Engine's certificate.** | Utilise un certificat d'une autorité reconnue, ou une adresse en `http://` sur ton réseau domestique. |
| Une réponse s'interrompt quand tu quittes l'application | Voir [Passer à une autre application pendant une réponse](installation/android-app.md#leave-the-app-during-a-reply). |
| La page de connexion de Google ne s'ouvre pas quand tu te connectes par un proxy de connexion | Google n'affiche cette page que dans un navigateur. Choisis une autre façon de te connecter, ou utilise la connexion propre à Marinara. |
| Un fichier JSON est trop volumineux pour être importé | Dans le Marinara d'où il vient, utilise **Download backup** (télécharger la sauvegarde), puis importe ce fichier ZIP. |
| `Import failed: ENOSPC: no space left on device` | L'import a besoin d'environ deux fois la taille du fichier en espace libre. Libère de la place, puis relance l'import. |

<a id="iphone-and-ipad-app-problems"></a>

## Problèmes de l'application pour iPhone et iPad

Cette section concerne l'[application pour iPhone et iPad](installation/iphone-app.md). Si tu ouvres Marinara dans Safari ou depuis une icône de l'écran d'accueil, voir le [Guide de la PWA iOS / iPadOS](installation/ios-pwa.md).

| Message ou symptôme | Solution |
| --- | --- |
| Il n'y a pas de bouton **Start Marinara Engine** (démarrer Marinara Engine), et l'écran te dit de mettre à jour iOS ou iPadOS | Mets-le à jour dans les réglages de l'appareil, sous **General → Software Update** (Général → Mise à jour logicielle), puis rouvre Marinara Engine. En attendant, tu peux te connecter à un Marinara qui tourne sur un autre appareil. |
| **This phone's storage is full.** | Libère de la place, puis touche **Try again**. |
| **Marinara Engine stopped three times in a row** | L'appareil manque de mémoire. Ferme d'autres applications, puis touche **Try again**. |
| **Nothing answered there.** | Vérifie que Marinara tourne sur l'autre appareil, qu'il laisse entrer d'autres appareils et que l'iPhone ou l'iPad est sur le même réseau. |
| **This phone does not let the app reach your network.** | Dans les réglages de l'appareil, ouvre **Privacy & Security → Local Network** (Confidentialité et sécurité → Réseau local) et active Marinara Engine. Touche ensuite **Try again** dans l'application. |
| **This phone opens http:// only on your own network** | Utilise une adresse IP, un nom sans point ou un nom qui se termine par `.local`. Pour toute autre adresse, utilise `https://`. |
| **This phone does not trust the Engine's certificate.** | Utilise un certificat d'une autorité reconnue, ou une adresse en `http://` sur ton réseau domestique. |
| **This phone keeps the app off the camera.** | Touche **Open the app's settings** (ouvrir les réglages de l'application) et active l'appareil photo, ou saisis l'adresse. |
| Une réponse s'interrompt quand tu quittes l'application | Voir [Passer à une autre application pendant une réponse](installation/iphone-app.md#leave-the-app-during-a-reply). |
| La page de connexion de Google ne s'ouvre pas quand tu te connectes par un proxy de connexion | Google n'affiche cette page que dans un navigateur. Choisis une autre façon de te connecter, ou utilise la connexion propre à Marinara. |
| **Some API keys are needed again** | Les données viennent d'un autre appareil, sans la clé qui déverrouille tes clés API. Saisis à nouveau chaque clé dans **Connections** (Connexions). |
| Un agent affiche "Not downloaded on this device. Get it again to use it." | Télécharge à nouveau l'agent dans **Bibliothèque → Agents**. Ses données sont toujours là. |
| Un fichier JSON est trop volumineux pour être importé | Dans le Marinara d'où il vient, utilise **Download backup** (télécharger la sauvegarde), puis importe ce fichier ZIP. |
| `Import failed: ENOSPC: no space left on device` | L'import a besoin de plus d'espace libre que la taille du fichier. Libère de la place, puis relance l'import. |

<a id="android-problems"></a>

<a id="termux-problems"></a>

## Problèmes Termux

Cette section concerne Marinara dans Termux, avec ou sans l'APK Termux, `marinara-engine-android.apk`. Ici, "l'application" désigne l'APK Termux. Pour l'application Android, qui n'a pas besoin de Termux, voir [Problèmes de l'application Android](#android-app-problems).

<a id="android-app-stuck-on-connecting-or-waiting-for-server"></a>

### L'APK Termux reste bloqué sur Connecting ou Waiting for Server

L'APK Termux est une petite enveloppe autour de Termux, une application de terminal Linux pour Android qui fait tourner le vrai serveur Marinara.

1. Appuie sur **Install / Start Marinara**.
2. Si Android demande d'installer Termux, accepte les demandes.
3. Si Android demande d'exécuter des commandes dans Termux, accorde l'autorisation.
4. Attends que le lanceur démarre le serveur, puis reviens à l'application.

L'application crée son identifiant privé pour localhost et se connecte automatiquement. Tu n'as jamais de secret à coller. N'ajoute ni `null`, ni `http://null`, ni le secret de l'APK à `CSRF_TRUSTED_ORIGINS`.

Vérifie aussi que l'application et Termux utilisent le même port. Par défaut, c'est `7860`. Si tu as compilé l'application avec un autre port, définis la même valeur de `PORT` dans le `.env` de Termux.

<a id="android-localhost-opens-the-login-page-or-returns-401503"></a>

### Android localhost ouvre la page de connexion ou renvoie 401/503

Les installations Termux gérées par l'APK protègent localhost avec un secret privé propre à chaque installation, et l'application se connecte automatiquement. Si la page de connexion apparaît dans l'application, installe le [dernier APK Termux](https://github.com/Pasta-Devs/Marinara-Engine/releases/latest/download/marinara-engine-android.apk), appuie de nouveau sur **Install / Start Marinara** et reviens une fois Termux terminé.

Une erreur qui nomme l'origine `null` signale une ancienne paire APK et serveur. Modifier `.env` ne peut pas la corriger. Mets à jour l'APK et Marinara.

Pour ouvrir un navigateur sur le même téléphone, appuie sur **Open in browser** (ouvrir dans le navigateur) dans le lanceur Android, puis sur **Retry connection** (réessayer la connexion). Rouvre-le de cette façon après un redémarrage du serveur ou une session expirée. Pour revenir au lanceur, utilise **Settings → Appearance → Layout → Open Android launcher (app or browser)** (Paramètres → Apparence → Disposition → Ouvrir le lanceur Android, application ou navigateur).

Les anciens APK se connectent sur `/android-login` avec la valeur de `cat ~/.marinara-engine/android-secret`. Un lien de navigateur ne fonctionne qu'une fois et expire après une minute : ouvres-en donc un nouveau depuis le lanceur.

- **401 :** le secret collé ou le défi d'authentification a été refusé. Recharge `/android-login` et colle la valeur actuelle.
- **503 :** le serveur a reçu un secret mal formé. Redémarre avec `./start-termux.sh`. Si le lanceur indique que son fichier de secret est invalide ou vide, appuie sur **Install / Start Marinara** dans l'application pour le recréer.

La commande locale `mari` lit automatiquement le même fichier. Garde le secret hors des captures d'écran et des rapports de problème.

### Termux : CANNOT LINK EXECUTABLE "node"

Termux affiche `CANNOT LINK EXECUTABLE "node"` avec `cannot locate symbol` ou `library ... not found`. Node.js a été mis à jour sans le reste de Termux. L'APK Termux, `marinara-engine-android.apk`, peut alors s'arrêter avec **Could not verify that this Marinara Android build can safely read your stored data**. Tes données n'en sont pas la cause, et réinstaller l'APK ne règle pas le problème.

1. Dans Termux, lance :

   ```bash
   pkg upgrade -y
   ```

2. Appuie sur **Install / Start Marinara** (installer / démarrer Marinara) dans l'APK Termux. Pour une installation manuelle, lance `cd "$HOME/Marinara-Engine" && ./start-termux.sh`.

Si la mise à jour te demande s'il faut garder un fichier de configuration, appuie sur Enter pour garder le tien. Les lanceurs et les APK Termux actuels font cette mise à jour d'eux-mêmes.

### Termux : JavaScript heap out of memory pendant la compilation du client

Vite s'arrête avec `Reached heap limit` ou `JavaScript heap out of memory`. Mets à jour, puis relance `./start-termux.sh`. Les compilations du client utilisent leur propre tas mémoire de 1536 Mio, plafonné à la moitié de la RAM de l'appareil, mais jamais en dessous de 1280 Mio. Une limite de tas que tu as définie dans `NODE_OPTIONS` prime : retire donc une ancienne limite de 1024 Mio. Ferme les autres applications avant de réessayer. Les téléphones qui ont moins de 3 Go de RAM environ peuvent encore manquer de mémoire. Ne supprime ni tes chats ni ton profil pour réparer un échec de compilation.

### Termux : fichier du client invité multijoueur manquant

Le démarrage signale l'absence de `packages/client/dist/multiplayer/guest.js`. Mets Marinara à jour et relance `./start-termux.sh`, qui effectue la compilation complète du client. Tu n'as pas besoin d'activer le multijoueur.

### Termux : le serveur s'arrête quand tu ouvres Marinara, ou Sharp ne peut pas se charger

Sharp est la bibliothèque d'images que Marinara utilise pour les miniatures et les sprites – un sprite, c'est l'image du personnage sur le plateau. Sur Android, elle passe par une solution de repli WebAssembly. Mets Marinara à jour et laisse le lanceur réinstaller les dépendances. Si le serveur s'arrête avant que tu puisses faire la mise à jour, répare l'installation à la main dans Termux :

```bash
cd ~/Marinara-Engine
rm -f node_modules/.modules.yaml
SHARP_IGNORE_GLOBAL_LIBVIPS=1 pnpm --config.trustPolicy=off --config.confirmModulesPurge=false install --frozen-lockfile --prefer-offline
./start-termux.sh
```

Tes chats et tes réglages restent intacts. Si Sharp ne peut toujours pas se charger, Marinara continue de fonctionner avec le traitement des images désactivé. Les miniatures existantes s'affichent toujours, les nouvelles utilisent l'image en taille réelle, et la génération de sprites comme la suppression d'arrière-plan intégrée sont indisponibles. Ne remplace pas Sharp par une autre version. Conserve toute la sortie d'erreur pour un rapport.

### La mise à jour Android s'arrête avec le code de sortie 134

Android a manqué de mémoire pendant une étape de compilation. Relance le lanceur :

```bash
./start-termux.sh
```

Si ça s'arrête encore, ferme les autres applications, rouvre Termux et réessaie.

### Termux se ferme ou redémarre pendant l'exécution de Marinara

Le lanceur demande un wake lock, qui empêche la mise en veille, pendant que le serveur tourne, et enregistre chaque session dans `~/.marinara-engine/logs/`. Après un redémarrage inattendu, joins à ton rapport le fichier `server-*.log` le plus récent. S'il se termine sans erreur Marinara ou Node, c'est très probablement Android ou le fabricant du téléphone qui a arrêté Termux.

Dans les réglages Android, autorise Termux à s'exécuter en arrière-plan et désactive son optimisation de la batterie. Les commandes `termux-wake-lock` et `termux-wake-unlock` sont fournies avec une installation Termux standard. Ces réglages ne peuvent pas empêcher tous les arrêts propres aux fabricants.

<a id="marinara-stops-responding-until-termux-is-in-the-foreground"></a>

### Marinara ne répond plus tant que Termux n'est pas remis au premier plan

Les chats restent bloqués sur "Opening chat...", l'application signale **Server unreachable**, le rapport **Copier le diagnostic pour le support** affiche **Unreachable (request timed out)** pour les champs du serveur, et tout repart dès que tu ouvres Termux. Le mécanisme Android de gel des applications mises en cache a suspendu le processus Termux. Le téléphone accepte la connexion, mais le serveur gelé n'y répond jamais. Un wake lock n'empêche pas ce gel. Le journal de session montre un trou dans les horodatages pendant la période de gel, pas une erreur.

Exclus Termux de l'optimisation de la batterie, autorise son activité en arrière-plan, verrouille Termux dans l'écran des applications récentes si ton téléphone le permet, et garde sa notification visible. Si les gels continuent, garde Termux au premier plan ou l'écran allumé pendant que tu utilises Marinara.

### La mise à jour Android manque d'espace de stockage pendant l'installation des dépendances

Une occupation temporaire importante pendant une mise à jour vient généralement du magasin de dépendances de pnpm après plusieurs versions ou une réinstallation interrompue. Le lanceur supprime les anciens paquets, et les mises à jour dans l'application n'installent que les paquets Android. Si l'appareil est encore plein, libère de l'espace et réessaie :

```bash
cd Marinara-Engine
git pull --ff-only
pnpm store prune
./start-termux.sh
```

Ne supprime pas les dossiers `data` ou `storage`, car ils contiennent tes chats et tes réglages. Si ça s'arrête encore, capture les lignes à partir de `Installing dependencies` et indique l'espace libre et la mémoire du téléphone dans ton signalement.

### La mise à jour intégrée échoue en passant de Stable à Staging sur Android

Changer de canal impose une réinstallation quasi complète des dépendances, ce qui est lent sur le stockage de Termux. L'outil de mise à jour intégré accorde plus de temps à chaque étape. Si une mise à jour échoue quand même, l'erreur nomme l'étape en échec et affiche la fin de sa sortie. Une vraie erreur de dépendance ou de fichier de verrouillage y apparaît. Tu peux aussi faire la mise à jour à la main depuis Termux avec la commande que propose l'indication de l'erreur, ou libérer de l'espace au préalable :

```bash
cd Marinara-Engine
pnpm store prune
./start-termux.sh
```

## Problèmes Docker

Si une extension serveur indique qu'aucun bac à sable pris en charge n'est disponible dans un conteneur, voir [Une extension serveur indique qu'aucun bac à sable pris en charge n'est disponible](#a-server-extension-says-no-supported-sandbox-is-available).

### Permission refusée dans un conteneur sur un volume monté

- Volume nommé, après une mise à jour : lance `docker compose pull && docker compose up -d`. L'image officielle répare les droits de propriété au démarrage.
- Montage lié : rends le dossier hôte accessible en écriture à l'utilisateur et au groupe d'identifiant `1000`, ou utilise un volume nommé.
- Systèmes SELinux comme Fedora ou RHEL : ajoute le suffixe `:Z` au montage du volume.

### Le conteneur Lite plante sur un Raspberry Pi 4

Si l'image lite redémarre dès qu'elle envoie une requête à l'IA sur un Raspberry Pi 4 ou un appareil ARM similaire, regarde le code de sortie. Un code 132 ou un SIGILL (le processeur a rencontré une instruction qu'il ne sait pas exécuter) pointe vers un problème connu, en amont, dans la build de Node de l'image lite sur certaines puces ARM. Utilise l'image classique sur cet appareil.

## Problèmes d'extensions

### Extensions externes n'apparaît pas dans Extensions

La section reste masquée tant que tu n'as pas activé les deux réglages ci-dessous.

1. Définis `ENABLE_EXTERNAL_EXTENSIONS=true` dans le `.env` de l'hôte.
2. Patiente un instant, puis ouvre **Settings → Advanced → Security** (Paramètres → Avancé → Sécurité) et active **Allow third-party extension imports** (autoriser les imports d'extensions tierces).

Si l'interrupteur est désactivé, l'indicateur de l'hôte est encore à faux, ou l'application n'a pas vu le changement. Vérifie que tu as modifié le `.env` actif décrit dans [Configuration du serveur](CONFIGURATION.md). Sur Docker, c'est normalement `/app/data/.env`.

Quand Marinara tourne sur ton téléphone ou ta tablette dans l'[application Android](installation/android-app.md) ou l'[application iPhone et iPad](installation/iphone-app.md), cet interrupteur n'existe pas : un message à sa place explique pourquoi. Pour utiliser les extensions d'autres personnes, ouvre **Settings → Advanced → Engine in this app** (Paramètres → Avancé → Engine dans cette application), touche **Connect to another device** (se connecter à un autre appareil) et connecte-toi à un Marinara sur un ordinateur.

Tant que l'un des deux réglages est désactivé, les enregistrements d'extensions externes n'apparaissent pas et ne peuvent pas s'exécuter. Réactiver les réglages ne réactive pas les extensions.

### Une extension de navigateur importée s'affiche mais ne fonctionne pas

Ouvre-la dans **Bibliothèque → Extensions → Extensions externes** et lis **Accès demandés**. Les anciens packages `marinara.extension` v1 sans déclaration de capacités affichent **Accès complet à la page**. N'approuve que l'empreinte exacte que tu as inspectée et à laquelle tu fais confiance.

Un package réexporté avec une liste de capacités vide est traité comme une extension de bac à sable sûre, et le code qui a besoin du DOM de la page ne fonctionnera pas. N'ajoute `full_page_access` à son manifeste que si tu acceptes que le code accède à toute la page, au stockage du navigateur, aux API réseau et à ta session.

Après avoir désactivé une extension à accès complet à la page, recharge Marinara s'il reste un élément de barre d'outils, une surcouche ou un écouteur. Le nettoyage se fait au mieux, car le code de la page peut produire des effets de bord que Marinara ne suit pas.

<a id="a-server-extension-says-no-supported-sandbox-is-available"></a>

### Une extension serveur signale qu'aucun bac à sable pris en charge n'est disponible

Les extensions serveur et les commandes shell brutes de Professor Mari ne fonctionnent qu'avec Seatbelt de macOS ou Bubblewrap de Linux. Sur un hôte Linux natif, installe `bwrap` et redémarre Marinara. L'image Docker officielle inclut Bubblewrap, mais le conteneur par défaut ne peut pas créer ses espaces de noms imbriqués : Marinara garde donc ces fonctions désactivées.

Si tu acceptes des privilèges de conteneur plus larges, enregistre ceci comme `docker-compose.override.yml` à côté de `docker-compose.yml`, puis recrée le conteneur :

```yaml
services:
  marinara:
    environment:
      MARINARA_DOCKER_USER: root
    cap_add:
      - SYS_ADMIN
    security_opt:
      - apparmor=unconfined
```

> **Avertissement :** faire tourner le serveur en root avec `SYS_ADMIN` et sans profil AppArmor constitue une importante élévation de privilèges. Ne l'active pas uniquement pour faire disparaître ce message.

Le profil seccomp par défaut de Docker s'adapte aux capacités ajoutées : tu ne devrais donc pas avoir besoin de `seccomp=unconfined` avec les versions actuelles de Docker.

Windows, Android et les autres hôtes non pris en charge refusent d'exécuter une extension serveur. Les extensions de navigateur s'exécutent toujours dans leur bac à sable.

<a id="multiplayer-connection-or-turn-problems"></a>

## Problèmes de connexion ou de tours multijoueurs

| Symptôme | Solution |
| --- | --- |
| Commandes indisponibles | Définis `MULTIPLAYER_ENABLED=true` dans le `.env` de chaque joueur, redémarre Marinara et sélectionne **Activer le multijoueur**. L'APK Termux ne peut pas rejoindre une session comme invité, et Marinara exécuté directement sur le téléphone n'a pas de multijoueur. |
| Impossible d'héberger un salon | Vérifie les chemins du certificat et de la clé dans le fichier `.env` de l'hôte. Utilise un port libre pour le salon, par exemple `7861`. Voir [Préparer l'adresse HTTPS de l'hôte](settings/multiplayer.md#prepare-the-hosts-https-address). |
| L'invitation échoue | Vérifie que Engine chez l'invité peut joindre le port du salon et fait confiance au certificat de ce nom d'hôte exact. Sur Tailscale, connecte les deux Engine au même réseau et utilise le nom `.ts.net` complet. Garde les vérifications de certificat activées et le port habituel de Marinara privé. |
| Le certificat a changé | Demande un nouveau code. Compare **Empreinte de l'hôte** avec l'hôte avant de saisir un mot de passe. |
| En attente d'approbation | Demande à l'hôte d'ouvrir **Joueurs** et de sélectionner **Approuver**. Tu ne vois l'historique qu'après l'approbation. |
| Déconnecté | Garde ton propre Marinara en marche pendant la reconnexion. Après un redémarrage, rejoins de nouveau le salon. Pour réutiliser ton nom de persona, demande d'abord à l'hôte de retirer ton ancienne place. |
| Partie en attente | Vérifie **Joueurs**. Si quelqu'un est hors ligne, l'hôte peut choisir **Enregistrer un passage**, **Retirer le joueur** ou **Mettre la session en pause**. |
| Game Master indisponible | Vérifie la connexion IA de l'hôte et la limite de génération. Si la configuration a échoué, sélectionne de nouveau **Démarrer la partie**. Si **Réessayer le round** apparaît, utilise ce bouton pour garder les actions de tout le monde. |
| Tour interrompu | Vérifie d'abord la narration et l'état de la partie enregistrés. Si le GM a répondu mais que l'enregistrement des modifications des personnages a échoué, **Try the round again** termine cet enregistrement. **Resume session** (reprendre la session) enregistre les changements en attente et passe au tour suivant. |
| Commande restreinte ou média manquant | Demande à l'hôte d'autoriser les invités à [partager une scène](settings/multiplayer.md#share-a-scene). Consulte [Ce qui fonctionne dans un salon partagé](settings/multiplayer.md#what-works-in-a-shared-room) pour les commandes. N'installe jamais de fichier ni d'extension provenant d'un pair. |

Si ta fiche a changé pendant que tu la modifiais, copie les changements que tu veux garder. Choisis **Discard edits** pour charger la fiche la plus récente, puis réapplique tes changements. Si **Character** manque, vérifie que les deux joueurs ont mis Marinara à jour et que l'hôte a démarré la partie.

Pour signaler une erreur de connexion, indique le mode, la plateforme, l'erreur visible et si l'approbation a fonctionné. Ne publie pas d'invitations, de mots de passe de salon, de jetons de session, d'historiques privés ni de clés API.

<a id="get-more-help"></a>

## Obtenir de l'aide

<a id="report-a-problem-in-the-app"></a>

### Signaler un problème dans l'application

Ce formulaire ne nécessite aucun compte GitHub ou Discord, mais personne ne peut répondre au signalement.

1. Ouvre **Paramètres** et clique sur **Signaler un problème** en bas. Sur l'accueil, il se trouve aussi dans les marque-pages, à côté de **FAQ**.
2. Choisis le type de problème et écris ce qui s'est passé. N'indique ni mots de passe, ni clés, ni informations personnelles.
3. Clique sur **Vérifier avant l'envoi**. Tu vois tout ce que contient le signalement. Pour modifier quelque chose, clique sur **Revenir**.
4. Clique sur **Envoyer**.

Si ça n'a pas marché, le formulaire indique pourquoi et conserve ce que tu as écrit. Clique sur **Réessayer**.

Le signalement est transmis à l'équipe de Marinara sur Discord et supprimé après 90 jours. Comme pour tout site web que tu ouvres, la requête montre aussi ton adresse Internet et l'adresse à laquelle tu ouvres Marinara.

### Demander à la communauté

Sur GitHub et Discord, des personnes peuvent te répondre. Prépare d'abord ta question :

1. Ouvre **Settings → Advanced → Troubleshooting** (Paramètres → Avancé → Résolution des problèmes) et active le **Debug mode**. Il écrit le prompt et la réponse dans la console du serveur.
2. Note ton système d'exploitation, ta version de Node.js et le texte complet de l'erreur affichée dans la console.
3. Retire les clés API, les jetons d'accès, les secrets d'administration et le contenu privé des chats avant de partager quoi que ce soit.

Choisis ensuite où la poser :

- Lis les [tickets ouverts](https://github.com/Pasta-Devs/Marinara-Engine/issues).
- Rejoins le [Discord](https://discord.com/invite/KdAkTg94ME).
- Signale un bug dans ces mêmes tickets GitHub, avec les informations ci-dessus.

## Guides associés

- [Foire aux questions](FAQ.md)
- [Référence de configuration du serveur](CONFIGURATION.md)
- [Accès à distance](REMOTE_ACCESS.md)
- [Mettre à jour Marinara Engine](UPGRADING.md)
- [Se connecter à un fournisseur d'IA](connections/connecting-to-a-provider.md)
- [Configuration de Sidecar](connections/local-model.md)
- [Game Mode : premiers pas](game/getting-started.md)
- [Vue d'ensemble des paramètres](settings/settings-overview.md)
- [Multijoueur](settings/multiplayer.md)

<details>
<summary>Maintainers: updating pinned local runtimes</summary>

Rien ne garantit que les archives sources générées par GitHub restent identiques octet pour octet, même quand le contenu de leur commit ne change pas. Ne "corrige" jamais l'écart signalé par un utilisateur en acceptant les octets vus sur sa machine, ni en affaiblissant la vérification. Ne réépingle les entrées d'environnement d'exécution que dans une modification relue de Marinara Engine :

1. Choisis une révision ou un fichier de release immuable en amont, et relis les changements en amont.
2. Télécharge l'artefact dans un dossier temporaire, note sa taille exacte en octets et calcule son empreinte SHA-256 de ton côté.
3. Mets à jour `runtime-integrity-manifest.ts` avec la révision, l'URL, la taille et l'empreinte. Pour MLX, régénère `packages/server/src/assets/mlx-runtime-requirements.lock` à partir de son fichier `.in` avec la version d'uv épinglée, sur Apple Silicon et Python 3.12, relis chaque changement de dépendance et mets à jour `requirementsLockSha256`.
4. Lance `pnpm regression:runtime-integrity`, `pnpm check` et une véritable installation propre de l'environnement d'exécution sur la plateforme concernée.
5. Publie la mise à jour relue de Marinara Engine avant de demander aux utilisateurs de réessayer. Ne propose pas de contournement manuel de la somme de contrôle.

</details>
