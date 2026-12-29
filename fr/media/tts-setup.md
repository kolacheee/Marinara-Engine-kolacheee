# Configuration du Text to Speech (TTS)

Le Text to Speech (TTS), ou synthèse vocale, lit à voix haute les messages du chat et la narration du jeu. Ce guide explique comment l'activer, choisir un service de voix et des voix, configurer la lecture automatique et utiliser les commandes de chaque message.

## Démarrage rapide

1. Ouvre **Bibliothèque → Connexions** et clique sur **Nouvelle connexion**.
2. Clique sur l'onglet **Voix**, choisis un service et colle ta clé dans **Clé API**. Clique sur **Connecter**.
3. Sous **Found in … — use it for:**, coche **Voice**, puis clique sur **Done** (terminé). Choisir un modèle Voice active la synthèse vocale.
4. Clique sur **Tâches ›** sous **Modèle principal**. Clique sur l'icône de curseurs au bout de la ligne **Voix** pour ouvrir **Réglages de voix**, puis sur **Aperçu** pour écouter un extrait. Dans un chat, clique sur **Lire à voix haute** sous un message. Sur téléphone ou tablette, maintiens le message appuyé et touche **Lire à voix haute**.

## Activer la synthèse vocale

Choisir un modèle pour la tâche **Voice** active la synthèse vocale. Une fois la synthèse vocale activée, Marinara ne lit rien à voix haute de lui-même. Le bouton **Speak** apparaît sur chaque message, ainsi que les options **Auto-play**. Tu choisis toujours ce qui est lu et quand.

1. Ouvre **Bibliothèque → Connexions** et clique sur **Tâches ›** sous **Modèle principal**. Sur la page **Tâches**, clique sur **Voix**. La fenêtre **Modèle pour Voix** s'ouvre.
2. Choisis un modèle vocal d'une de tes connexions, ou un moteur vocal sur cet appareil comme **PocketTTS local**. La tâche **Voix** affiche ton choix.
3. Tu n'as pas encore de connexion vocale ? Clique sur **Nouvelle connexion** en bas de la fenêtre, ou sur **Nouvelle connexion** sur la page Connexions, puis ouvre l'onglet **Voix**.
4. Pour désactiver la synthèse vocale, clique de nouveau sur **Voix (synthèse vocale)** et choisis **Turn voice off** (désactiver la voix). Tant qu'elle est désactivée, rien n'est lu à voix haute.

Pour ouvrir **Réglages de voix**, clique sur l'icône de curseurs au bout de la ligne **Voix** sur la page **Tâches**. Pour un moteur vocal sur cet appareil, comme **Local PocketTTS**, tu peux aussi ouvrir **Bibliothèque → Connexions**, cliquer dessus sous **Sur cet appareil**, puis sur **Ouvrir ses réglages**.

Un service vocal est le service qui produit l'audio. Marinara prend en charge les suivants :

- **OpenAI-compatible** : OpenAI, ou tout serveur qui reproduit le format TTS d'OpenAI. C'est la valeur par défaut.
- **ElevenLabs** : le service de voix ElevenLabs.
- **PocketTTS** : un serveur de voix gratuit que tu fais tourner sur ton propre ordinateur.
- **xAI Voice** : le service de voix de xAI.

Marinara garde un profil enregistré distinct pour chaque service vocal : sa clé, son adresse, son modèle, ses voix et ses paramètres. Changer de service restaure la configuration précédente de celui-ci. Un service que tu n'as pas encore configuré démarre avec les valeurs par défaut.

Les requêtes passent par le propre serveur de Marinara. Ta clé API est stockée chiffrée sur le serveur. Une fois que tu l'as enregistrée, le champ affiche des points masqués et la vraie clé ne revient jamais vers ton navigateur.

<a id="use-a-voice-model-from-a-connection"></a>

### Utiliser un modèle vocal d'une connexion

Si tu as déjà ajouté une connexion **Audio** (voir [Fournisseurs d'IA pris en charge](../connections/providers-reference.md#audio)), tu n'as pas besoin de saisir de nouveau ses informations. Ses modèles vocaux apparaissent dans le sélecteur **Voix (synthèse vocale)**.

1. Clique sur **Voice** sur l'onglet **Jobs** et choisis le modèle.
2. Clique sur l'icône de curseurs au bout de la ligne **Voix** pour ouvrir **Réglages de voix**. Choisis tes voix et les autres réglages.

Marinara utilise alors l'adresse, la clé, le modèle et le **Délai d'attente des requêtes (secondes)** de cette connexion : les réglages vocaux n'affichent donc pas ces champs. La clé reste dans la connexion : elle n'est jamais copiée dans les réglages vocaux ni envoyée à ton navigateur. Les modifications de la connexion, comme une nouvelle clé, s'appliquent tout de suite.

Les voix, la vitesse et les autres réglages de parole sont enregistrés pour chaque connexion. Deux connexions du même type ne les partagent jamais. Tes réglages pour les quatre services vocaux habituels restent tels quels.

Si la connexion choisie est supprimée ou inutilisable, la ligne affiche **La connexion vocale est manquante** et rien n'est lu tant que tu n'as pas choisi un autre modèle vocal. Marinara ne change jamais tout seul.

## Renseigner l'adresse, la clé et le modèle

La fenêtre **Nouvelle connexion** demande uniquement la clé ou l'adresse. Pour les modifier plus tard, clique sur **⋯** sur la connexion dans **Connexions**, puis sur **Modifier**. Passe cette section si tu as choisi une connexion Audio : c'est la connexion qui fournit ces valeurs.

1. Vérifie **Adresse**. Chaque service remplit une valeur par défaut (tableau ci-dessous). Ne la change que pour un proxy ou un serveur que tu gères. Pour **Compatible OpenAI**, l'adresse peut être l'adresse `/v1` du serveur ou son URL complète de synthèse vocale se terminant par `/audio/speech`.
2. Colle ta clé dans **API key**. Pour garder une clé existante, laisse les points masqués. Pour la supprimer, vide le champ.
3. Choisis le modèle, ou saisis l'identifiant d'un autre modèle pris en charge par ton service.

| Service vocal | Adresse par défaut | Modèle par défaut | Voix par défaut |
| --- | --- | --- | --- |
| OpenAI-compatible | `https://api.openai.com/v1` | `tts-1` | `alloy` |
| ElevenLabs | `https://api.elevenlabs.io` | `eleven_multilingual_v2` | aucune, tu dois en choisir une |
| PocketTTS | `http://localhost:8000` | `pocket-tts` | `alba` |
| xAI Voice | `https://api.x.ai/v1` | `grok-tts` | `eve` |

Pour **ElevenLabs**, la liste des modèles charge les modèles de parole que ton compte peut utiliser. Choisis un modèle de parole classique. Les identifiants de modèle qui contiennent `ttv` désignent des modèles de conception de voix, incapables de lire un texte. Si tu en choisis un, la lecture échoue avec une erreur qui te demande d'utiliser un modèle de parole.

### PocketTTS

PocketTTS n'est pas intégré à Marinara. Installe [le serveur officiel de PocketTTS](https://github.com/kyutai-labs/pocket-tts) séparément, puis démarre-le avec `uvx pocket-tts serve`. Marinara ne le télécharge pas et ne le gère pas. Le serveur officiel utilise `http://localhost:8000`. Garde cette valeur dans **Adresse**, sauf si tu as changé l'hôte ou le port. Marinara détecte l'API multipart officielle `/tts`. Les URL personnalisées de l'[adaptateur PocketTTS compatible avec OpenAI](https://github.com/teddybear082/pocket-tts-openai_streaming_server) fonctionnent toujours.

<a id="your-own-speech-server"></a>

### Ton propre serveur vocal

Utilise **Serveur vocal personnel** pour un serveur vocal que tu gères et qui accepte le format de synthèse vocale d'OpenAI, comme Kokoro ou AllTalk. Marinara ne l'installe pas et ne le démarre pas.

1. Ouvre **Bibliothèque → Connexions** et clique sur **Nouvelle connexion**.
2. Clique sur **Voix** dans les pastilles de type, puis sur **Serveur vocal personnel**. Il porte le tag **Auto-hébergé**.
3. Saisis l'adresse dans **Adresse du serveur**. Il peut s'agir de l'adresse `/v1` du serveur, comme `http://localhost:8880/v1`, ou de son URL complète de synthèse vocale se terminant par `/audio/speech`.
4. Si le serveur exige une clé, colle-la dans **Clé API (facultative)**. Clique sur **Connecter**.
5. Sous **Trouvé dans … – à utiliser pour :**, coche **Voix**, puis clique sur **Terminé**.

Une adresse qui se termine par `/audio/speech` est utilisée pour la synthèse vocale telle que tu l'as saisie. Toute autre adresse reçoit `/audio/speech` à la fin de son chemin. Une chaîne de requête, comme `?api-version=2`, reste dans chaque requête. La liste des voix et celle des modèles viennent du même serveur.

Si ça n'a pas marché : une erreur indiquant "TTS provider unreachable" signifie que Marinara n'a pas pu joindre le serveur. Vérifie que le serveur fonctionne et que **Adresse du serveur** contient le bon hôte et le bon port.

<a id="request-timeout"></a>

### Délai d'attente des requêtes

Marinara attend jusqu'à 60 secondes pour chaque réplique lue. Un serveur vocal sur ton ordinateur, surtout un portable, peut avoir besoin de plus de temps pour une longue réplique. Augmente **Délai d'attente des requêtes (secondes)** sous **Plus** dans **Réglages de voix** (sur la page **Tâches**, clique sur l'icône de curseurs au bout de la ligne **Voix**). La plage va de 10 à 3 600 secondes.

Une connexion Audio a son propre **Délai d'attente des requêtes (secondes)**, sous **Voix par défaut** dans la fenêtre **Modifier le modèle** de son modèle et dans **Voice settings**. Les chats qui parlent par une connexion Audio, y compris une connexion choisie pour la tâche **Voix (synthèse vocale)**, utilisent cette limite. La limite dans **Voice settings** couvre la parole produite avec ces réglages, y compris **Preview**. Si une réplique prend trop de temps, l'erreur indique combien de secondes Marinara a attendu et quel réglage augmenter.

## Choisir les voix

Tous les intervenants utilisent **Shared voice** (voix partagée) tant que tu n'as pas donné sa propre voix à un personnage ou à un persona. La section **Who speaks** (qui parle) de **Voice settings** contient les deux options.

### Une seule voix pour tous (One voice for all)

Choisis la voix dans **Shared voice**. Pour charger la vraie liste de voix de ton service, clique sur **Refresh voices from provider** (actualiser les voix du fournisseur, l'icône de flèche circulaire). Avant la connexion, une courte liste intégrée s'affiche pour que le champ ne soit pas vide. Si le service renvoie une erreur, Marinara l'affiche et ne présente pas la liste intégrée comme une actualisation réussie.

Le serveur officiel de PocketTTS n'a pas de point d'accès pour lister les voix : Marinara affiche donc ses voix intégrées et garde un champ de texte à côté de la liste pour un autre nom intégré ou une URL de voix prise en charge. Les serveurs adaptateurs compatibles peuvent renvoyer leur propre liste et accepter des identifiants ou des chemins personnalisés.

Pour **ElevenLabs**, tu dois choisir une voix. Marinara charge toute la bibliothèque de la connexion : voix personnelles, voix de l'espace de travail, voix enregistrées et voix par défaut. Le sélecteur propose un champ de recherche et indique le nombre de voix chargées. Il démarre sur "Select an ElevenLabs voice", et la lecture reste bloquée tant que tu n'as pas choisi une vraie voix.

### Une voix par personnage ou persona (Selected per character or persona)

1. Dans **Character and persona voices** (voix des personnages et des personas), clique sur **Add voice** (ajouter une voix).
2. Choisis un personnage ou un persona dans la liste de gauche et une voix dans la liste de droite.
3. Répète l'opération pour chacun.

Tu peux aussi définir la voix d'un personnage dans la section **Voice** du **Character Editor** (éditeur de personnage). Ce réglage modifie la même entrée que **Voice settings**. Tant que les personnages partagent une voix, la section indique **All characters share one voice right now.** Clique sur **Use a voice per character** pour changer, puis choisis une voix. Clique sur **Open Text to Speech settings** pour ouvrir **Voice settings**. **Refresh** (actualiser) dans **Character and persona voices** recharge la liste des voix. Crée d'abord tes personnages. Si tu n'en as aucun, l'application t'invite à ajouter un personnage ou un persona avant d'attribuer des voix.

Un personnage sans voix personnelle utilise la voix d'une fiche au nom correspondant, par exemple l'original d'une copie AU (univers alternatif). Sinon, il utilise la voix partagée. Voir [Créer et modifier des personnages](../characters/creating-and-editing-characters.md).

Une réplique qui commence par le nom d'un personnage du chat ou de ton persona suivi de deux-points, comme `Lilya: I was hoping you'd stop by!`, est lue avec la voix de ce personnage, sans lire le nom ni les deux-points. Le **Nom affiché** d'un personnage fonctionne de la même façon.

### Voix du narrateur

La narration, c'est le texte qu'aucun personnage ne prononce, comme une description de scène ou les répliques d'un Game Master (le maître du jeu).

1. Dans **Narrator voice** (voix du narrateur), active **Use separate narrator voice** (utiliser une voix de narrateur distincte).
2. Laisse **Source du narrateur** sur **Identique aux voix des personnages**, ou choisis un autre modèle vocal pour la narration.
3. Choisis une voix.

Marinara utilise la voix du narrateur quand le locuteur d'une réplique est Narrator, GM, Game Master ou System, dans les messages Roleplay et Conversation, pour la narration que **Roleplay speaker extractor** (identification des locuteurs en Roleplay) sépare du dialogue, ainsi que pour la narration de Game Mode sans locuteur nommé. Avec ElevenLabs, choisis une voix de narrateur ici. Si tu laisses ce champ vide, la narration ne peut utiliser une autre voix que si une voix globale est définie.

**Source du narrateur** liste les modèles vocaux de tes connexions Audio et les services vocaux que le sélecteur **Voix** marque **Cet appareil**, comme **PocketTTS local** et, une fois un modèle vocal intégré téléchargé, **Modèle intégré (TTS)**. La narration utilise alors cette source et la voix que tu choisis en dessous, tandis que les personnages et les personas gardent le modèle vocal principal. Par exemple, le modèle intégré peut lire la narration gratuitement pendant qu'ElevenLabs lit les dialogues. Si tu laisses la voix vide, la narration utilise la voix par défaut de cette source. ElevenLabs n'en a pas : choisis donc une voix ici pour ElevenLabs, ou définis **Voix par défaut** sur son modèle. Sans cela, la narration revient au modèle des voix des personnages.

Si cette connexion est supprimée ou si cette source n'est plus proposée, par exemple après la suppression du modèle intégré, la narration revient au modèle des voix des personnages et à la voix du narrateur. **Réglages de voix** l'indique sous **Source du narrateur** jusqu'à ce que tu choisisses une autre source.

<a id="random-npc-voices-game-mode-only"></a>

### Voix aléatoires des PNJ (Game Mode uniquement)

Ce réglage attribue des voix provenant d'une réserve commune aux personnages secondaires du jeu que Game Mode suit, les PNJ (personnages non-joueurs). Il n'a aucun effet en Roleplay ni en Conversation.

1. Dans **Random NPC voices** (voix aléatoires des PNJ), active **Use default voices for random NPCs** (utiliser des voix par défaut pour les PNJ aléatoires).
2. Coche des voix dans **Male NPC defaults** (voix par défaut des PNJ masculins) et **Female NPC defaults** (voix par défaut des PNJ féminins).

Un PNJ suivi sans voix personnelle reçoit une voix stable tirée de la réserve correspondante et la garde pendant toute la session. Un PNJ à qui une voix a été attribuée garde cette voix. Les PNJ dont le genre est incertain puisent dans les deux réserves. Si l'application ne trouve pas de voix étiquetées masculines ou féminines, chaque réserve utilise la liste complète.

Pour choisir toi-même la voix d'un PNJ, utilise sa ligne dans l'Adventure Journal. Voir [Les voix des PNJ](../game/party-and-npcs.md#npc-voices).

## Format audio et vitesse

**Audio format** (format audio) vaut **MP3** (par défaut) ou **WAV**. Utilise WAV pour les serveurs locaux incapables de produire du MP3. Ce réglage est masqué pour ElevenLabs, qui utilise toujours le MP3. Il s'affiche pour xAI Voice mais n'y a aucun effet, car xAI renvoie toujours du MP3.

La plage du curseur **Speed** (vitesse) dépend du service vocal :

| Service vocal | Plage |
| --- | --- |
| OpenAI-compatible | de 0,25 à 4,0 fois |
| PocketTTS | de 0,25 à 4,0 sur les adaptateurs compatibles. Le serveur officiel contrôle lui-même la vitesse. |
| ElevenLabs | de 0,7 à 1,2 fois. Les modèles Eleven v3 et v4 n'ont pas de réglage de vitesse : le curseur est donc désactivé. |
| xAI Voice | de 0,7 à 1,5 fois |

Une vitesse enregistrée hors de la plage est ramenée à la valeur autorisée la plus proche. Pour ElevenLabs, deux réglages de plus apparaissent : **Language** (langue), qui impose une langue ou reste sur **Auto detect** (détection automatique), et **Stability** (stabilité), qui va de plus expressive à plus régulière.

## Lecture automatique

Chaque interrupteur **Lecture automatique** lit un type de nouveau message dès que sa génération se termine. Ils nécessitent un modèle pour la tâche **Voix (synthèse vocale)**. Tous sont désactivés au départ.

- **Roleplay messages** : les nouvelles réponses en Roleplay.
- **Conversation messages** : les nouvelles réponses en mode Conversation.
- **Game narration** : les nouvelles lignes de narration et de combat de Game Mode.
- **Progressive playback** : lance tout de suite la première ligne d'une réponse en plusieurs lignes, au lieu d'attendre la réponse entière.
- **Only read dialogues** : ne lit que les répliques entre guillemets ou balisées, et saute la narration simple.

La lecture automatique ne se déclenche qu'une fois, sur la réponse la plus récente, quand elle se termine. Elle ne relit pas les anciens messages quand tu rouvres un chat ou que tu le fais défiler.

En Roleplay, la préparation de la voix commence dès que la réponse principale est enregistrée. Si un agent activé réécrit la réponse, comme Prose Guardian, Marinara attend le texte définitif.

### Indices sonores de Roleplay

Quand la lecture automatique ou **Lire à voix haute** lit une réponse Roleplay, chaque son de **Indices sonores** est joué là où le personnage l'a écrit, entre deux répliques lues. Une réplique avec un son au milieu est lue en deux parties, avec le son entre les deux. La réplique suivante n'attend pas la fin du son.

- Si un son est encore en cours de génération, la lecture l'attend jusqu'à 20 secondes. Si la génération du son échoue, la lecture continue sans lui.
- Avec **Lire uniquement les dialogues** activé, un son situé dans une narration non lue est joué avant la réplique suivante.
- Les réponses plus anciennes n'ont pas enregistré l'emplacement de leurs sons : **Speak** lit donc ces réponses sans les sons.

Quand rien ne lit la réponse, chaque son est joué dès qu'il est prêt.

<a id="whispers-to-your-persona"></a>

### Murmures à ton persona

Quand Auto-play ou **Speak** lit une réponse Roleplay, un [murmure](../roleplay/commands.md#whispers-and-secrets) à ton persona est lu là où le personnage l'a écrit, avec la voix du personnage qui a envoyé la réponse. Une réponse qui n'est qu'un murmure à ton persona est lue aussi.

- La voix reçoit la consigne de chuchoter. Le résultat dépend du modèle vocal, et certains modèles ignorent cette consigne.
- Quand **Only read dialogues** est activé, un murmure sans guillemets est lu en entier.
- **Roleplay speaker extractor** ne reçoit pas le murmure. Le murmure a quand même sa propre ligne dans **Voice script & takes** (script vocal et prises), où tu peux le modifier.
- Un murmure à un personnage n'est jamais lu à voix haute, même après un clic sur **Reveal a secret** (révéler un secret).

### Filtres de texte et consignes d'émotion

Ces filtres s'appliquent à la lecture manuelle et à la lecture automatique, y compris à la narration Game et à l'identification des locuteurs en Roleplay. Les blocs de code, les emojis et les stickers sont ignorés par défaut. Les deux autres filtres sont désactivés au départ.

- **Skip text inside HTML and custom tags** (ignorer le texte dans les balises HTML et personnalisées) : retire le texte contenu, par exemple un bloc caché `<simulation>...</simulation>`. Les balises de locuteur utilisées pour choisir les voix restent.
- **Skip fenced code blocks** (ignorer les blocs de code délimités).
- **Skip text inside square brackets** (ignorer le texte entre crochets).
- **Skip emojis and stickers** : ignore les emojis, les codes emoji comme `:wave:` et les stickers. Un message contenant uniquement des emojis ou des stickers n'est pas lu.

Active **Roleplay speaker extractor** (identification des locuteurs en Roleplay) pour afficher **Enable emotion indicators** (activer les indications d'émotion). Ce réglage ajoute des consignes vocales sans changer les mots du dialogue. Quand les indications d'émotion sont activées, le texte entre crochets est envoyé au service de synthèse vocale même si **Skip text inside square brackets** est activé. Cela peut inclure des notes. Pour que les notes entre crochets ne soient pas lues, désactive les indications d'émotion et laisse l'option d'exclusion activée. Les consignes comme `[Low, steady voice, restrained urgency]` restent entières quand une longue réplique est découpée. Les étiquettes de locuteur et de scène reconnues sont toujours retirées. Le modèle vocal décide comment utiliser chaque consigne. Avec un modèle pour la tâche **Voix (synthèse vocale)**, et quand **Game narration** et les indications d'émotion sont activés, les dialogues de scène, d'équipe et de combat en Game Mode peuvent aussi contenir des consignes.

## Lire un message

Une fois un modèle défini pour la tâche **Voix**, un bouton **Lire à voix haute** (une icône de haut-parleur) apparaît dans la barre d'outils sous chaque message de personnage ou de narrateur. Sur téléphone ou tablette, maintiens le message appuyé et touche **Lire à voix haute** dans les actions qui s'ouvrent.

- Clique sur **Speak** pour le lire. Le bouton affiche un état de chargement pendant la récupération de l'audio.
- Avec **Extracteur des interlocuteurs du roleplay** activé, **Lire à voix haute** sur une réponse Roleplay demande d'abord à l'extracteur qui dit chaque réplique, sauf si la lecture automatique l'a déjà fait. Cela ajoute une requête, et l'état de chargement couvre l'attente.
- Clique de nouveau pendant la lecture pour l'arrêter. L'infobulle indique **Stop speaking**.
- Un message sans texte lisible, par exemple une image seule, ou uniquement des emojis et des stickers quand **Skip emojis and stickers** est activé, affiche **Aucun dialogue à lire** et reste désactivé. Avec **Extracteur des interlocuteurs du roleplay** activé, **Lire à voix haute** reste activé sur une réponse Roleplay contenant uniquement des emojis ou des stickers, mais ne lit rien.

Pendant la lecture d'un message, les boutons **Pause speaking** (mettre la lecture en pause), **Resume speaking** (reprendre la lecture) et **Restart speaking** (relancer la lecture) apparaissent. Le bouton en forme de haut-parleur ouvre un curseur **Line volume** (volume de la réplique), de 0 à 100 pour cent (50 par défaut). Il est indépendant du mixeur de Game Mode et du volume des appels en Conversation.

En cas d'échec, consulte [Résolution des problèmes](#troubleshooting).

## Clips en cache

Marinara garde l'audio généré dans ton navigateur pour ne pas générer deux fois la même réplique. La section **Cached clips** (clips en cache) de **Voice settings** affiche un compteur en direct et la taille totale. Clique sur **Export cached TTS clips** (exporter les clips TTS en cache), l'icône de téléchargement, pour enregistrer chaque clip en cache sous forme de fichiers audio séparés. Le cache supprime tout seul ses clips les plus anciens. L'application n'a pas de bouton pour effacer le cache. Pour le vider, efface les données de ton navigateur.

## Le TTS dans chaque mode de chat

- **Roleplay** utilise l'interrupteur **Roleplay messages** et les commandes **Speak**. Voir [Mode Roleplay : premiers pas](../roleplay/getting-started.md).
- **Conversation** utilise l'interrupteur **Conversation messages** et les mêmes commandes. Les appels audio sont traités dans [Appels audio et vidéo en Conversation](../conversation/calls.md).
- **Game Mode** utilise l'interrupteur **Game narration**. Son mixeur a un canal **TTS** à côté de **Master**, **Music**, **Sound Effects** et **Ambient**. Ce canal règle le volume de l'audio parlé du jeu et démarre à 100 pour cent. Voir [Les contrôles du jeu](../game/getting-started.md#the-games-controls).

### Nom phonétique (prononciation pendant les appels)

Si la voix prononce mal le nom d'un personnage ou d'un persona, ajoute un **Phonetic name** (nom phonétique) et saisis la façon dont il doit sonner. Dans le **Character Editor**, il se trouve dans la section **Voice**. Dans le **Persona Editor** (éditeur de persona), il figure avec les champs d'informations de base. Le nom phonétique ne sert que pendant les appels audio et vidéo en Conversation. **Speak**, la lecture automatique et la narration de Game Mode l'ignorent.

<a id="troubleshooting"></a>

## Dépannage

- **Rien ne parle** : vérifie que la tâche **Voix (synthèse vocale)** de l'onglet **Tâches** n'est pas sur **Désactivé**. Vérifie ensuite le bon interrupteur **Lecture automatique**, ou utilise **Lire à voix haute** sur un message.
- **La ligne Voix affiche La connexion vocale est manquante** : la connexion du modèle vocal a été supprimée ou ne peut pas être utilisée. Choisis un autre modèle vocal. Voir [Utiliser un modèle vocal d'une connexion](#use-a-voice-model-from-a-connection).
- **Aucune voix dans la liste** : vérifie que la ligne **Voix (synthèse vocale)** a un modèle et une clé valide, puis clique sur **Actualiser les voix depuis le fournisseur**. Le serveur officiel de PocketTTS utilise la liste intégrée de Marinara. Pour un adaptateur PocketTTS compatible, vérifie que `<Base URL>/v1/voices` répond.
- **ElevenLabs refuse de parler** : choisis une vraie voix, et non le texte indicatif "Choisir une voix ElevenLabs". Vérifie que le modèle vocal est un modèle de parole, et non un modèle de conception de voix dont l'identifiant contient `ttv`.
- **Une réplique s'arrête avec "No audio after 60 s"** : le serveur vocal a besoin de plus de temps. Augmente **Délai d'attente des requêtes (secondes)** à l'endroit indiqué par le message d'erreur. Voir [Délai d'attente des requêtes](#request-timeout).
- **Un serveur auto-hébergé à une adresse locale est bloqué** : active `TTS_LOCAL_URLS_ENABLED` dans `.env`. Cela permet à Marinara d'accéder à une adresse locale ou privée pour les serveurs au format ElevenLabs. PocketTTS et les serveurs compatibles OpenAI, comme un **Serveur vocal personnel**, n'en ont pas besoin. Voir [Référence de configuration du serveur](../CONFIGURATION.md).
- **Tester rapidement** : clique sur **Preview** dans **Voice settings** pour entendre un court extrait avec tes réglages actuels.

<a id="reference-music-sound-effects-and-gacha-forge"></a>
<a id="game-music-and-sound-effects-on-a-compatible-audio-server"></a>

## Musique et effets sonores

La génération de musique et d'effets sonores utilise un compte **Musique et effets sonores** distinct, et non la tâche **Voix**. Pour le configurer, y compris avec ton propre serveur audio compatible, voir [Générer de la musique et des effets sonores](music.md#generate-music-and-sound-effects).

### Dialogues et audio dans Gacha Forge

Gacha Forge utilise la connexion choisie pour la tâche **Voix (synthèse vocale)** et ses attributions de voix par personnage.

- Active **Read character dialogue** (lire les dialogues des personnages) pour lire les dialogues des personnages importés auxquels une voix a été attribuée. Ce réglage se trouve à l'étape de configuration **Lore** (contexte de l'univers) d'un nouveau monde, ou dans les réglages de monde propres à Gacha Forge pour un monde existant. La narration, les pensées, les unités générées sans identifiant de personnage de Marinara Engine et les personnages sans voix restent silencieux. Gacha Forge n'attribue jamais la voix d'un autre personnage à une unité uniquement parce que leurs noms correspondent.
- Une connexion Audio sélectionnée peut être utilisée quand la tâche **Voix (synthèse vocale)** n'est pas sur **Désactivé**.
- La musique et les effets sonores fournis avec Game n'ont besoin d'aucune connexion de génération. Pour composer de nouvelles pistes, active **Generate music and sound effects** (générer de la musique et des effets sonores) dans Gacha Forge et choisis une connexion Music & Sound Effects sous **Audio connection** (connexion audio). Ce champ apparaît quand la génération est activée. Les pistes de Home, des combats, des boss, des scènes de l'histoire et des histoires de personnages sont générées au premier besoin, puis réutilisées. Ces requêtes utilisent ton compte chez le service. Voir [Générer de la musique et des effets sonores](music.md#generate-music-and-sound-effects).
- Le bouton muet en haut à droite coupe ensemble la musique, les dialogues et les effets sonores. Les réglages visuels de Gacha Forge proposent des commandes de volume distinctes pour les trois, jusqu'à zéro, ainsi que la pause de lecture automatique (**3 seconds** par défaut, après l'affichage du texte et les éventuels dialogues parlés). Les choix attendent toujours le joueur. Les dialogues parlés sont annulés quand tu quittes une scène. Quitter le monde arrête son audio.

## Guides associés

- [Appels audio et vidéo en Conversation](../conversation/calls.md)
- [Synchronisation labiale avec la synthèse vocale](../agents/avatars.md#lip-sync-with-text-to-speech) pour les avatars 2D et 3D
- [Mode Roleplay : premiers pas](../roleplay/getting-started.md)
- [Game Mode : premiers pas](../game/getting-started.md)
- [Fournisseurs d'IA pris en charge](../connections/providers-reference.md)
- [Créer et modifier des personnages](../characters/creating-and-editing-characters.md)
- [Référence de configuration du serveur](../CONFIGURATION.md)
