# Traduction des messages

Marinara Engine sait traduire les messages du chat d'une langue à l'autre. Ce guide explique comment choisir un service de traduction, définir les langues, activer la traduction automatique et traduire un seul message.

La traduction se règle chat par chat. Chaque chat garde son propre service, ses langues et ses clés. Pour démarrer de nouveaux chats avec les mêmes réglages, enregistre-les comme [réglages de traduction par défaut](#translator-defaults-for-new-chats).

## Où trouver les réglages de traduction

1. Ouvre un chat dans n'importe quel mode (Conversation, Roleplay ou Game).
2. Ouvre **Réglages du chat**.
3. Repère la section **Translation** (traduction).

Tous les réglages ci-dessous se trouvent dans cette section.

## Choisir un service

La liste **Service** propose quatre options.

| Service | Ce qu'il demande | Remarques |
| --- | --- | --- |
| **Google Translate** | Rien | Option par défaut. Gratuit, sans clé. Jusqu'à 5 000 caractères par requête. |
| **DeepL API** | Une clé API DeepL | Meilleure qualité. Les clés gratuites comme payantes fonctionnent. |
| **DeepLX (self-hosted)** | L'URL d'un serveur DeepLX | Pour un serveur DeepLX que tu héberges toi-même. |
| **AI (via connection)** | Une connexion IA | Passe par un de tes modèles d'IA pour traduire. |

Google Translate fonctionne sans aucune configuration. N'en choisis un autre que si tu as besoin de ce qu'il apporte.

### Définir les langues

Deux champs définissent les langues. Les deux valent `en` (anglais) par défaut.

- **Langue du modèle** est la langue que le modèle d'IA comprend et dans laquelle il répond. Quand tu écris dans ta propre langue, ton message est traduit dans celle-ci avant que l'IA ne le lise. **Traduire mes messages** et **Traduire le brouillon** l'utilisent.
- **Ma langue** est la langue que tu lis. Les réponses de l'IA sont traduites dans celle-ci. **Traduire automatiquement les réponses** et le bouton **Traduire** de chaque message l'utilisent.

Par exemple, si tu écris en espagnol et que l'IA fonctionne mieux en anglais, règle **Langue du modèle** sur `en` et **Ma langue** sur `es`.

Pour Google Translate, DeepL API et DeepLX, saisis un code court comme `en`, `ja`, `es`, `de`, `fr`, `zh` ou `ko`. Pour AI (via connection), saisis un nom de langue comme `English`, `Japanese` ou `Spanish`.

Si ça n'a pas marché : un code ou un nom erroné donne une erreur ou un texte inchangé. Vérifie le format attendu par ton service.

### DeepL API

Choisis **DeepL API** et colle la clé de ta connexion DeepL dans **Clé API DeepL**. Une clé qui se termine par `:fx` est une clé de niveau gratuit, et Marinara l'envoie au service gratuit de DeepL. Toute autre clé est traitée comme payante.

```text
xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx:fx
```

### DeepLX

DeepLX est un serveur de traduction gratuit que tu fais tourner toi-même. Choisis **DeepLX (self-hosted)** et saisis l'adresse de ton serveur dans **DeepLX URL** (URL du serveur DeepLX), par exemple `http://localhost:1188`.

Un serveur DeepLX installé sur ton ordinateur ou sur ton réseau local a une adresse locale. Par sécurité, Marinara bloque par défaut les adresses locales. Pour les autoriser, ajoute cette ligne à ton fichier `.env` et enregistre. Aucun redémarrage n'est nécessaire. Le réglage prend effet en général en quelques secondes, jusqu'à environ 30 secondes. La [Référence de configuration du serveur](../CONFIGURATION.md) indique où se trouve le fichier.

```text
DEEPLX_LOCAL_URLS_ENABLED=true
```

Un serveur DeepLX situé à une adresse publique sur Internet n'a pas besoin de ce réglage.

### AI (via connection)

Choisis **AI (via connection)** pour utiliser un de tes modèles d'IA. Trois champs apparaissent.

- **Connection** (connexion) : la connexion IA qui traduit. Ce champ est obligatoire. S'il reste vide, la traduction échoue avec "Connection ID is required for AI translation". Voir [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md).
- **Prompt des messages envoyés** et **Prompt des réponses reçues** : les instructions que l'IA reçoit quand elle traduit tes messages et ses propres réponses. Les deux partent d'une valeur par défaut intégrée que tu peux modifier pour ce chat. `{{targetLanguage}}` devient **Langue du modèle** ou **Ma langue**. Après la modification d'un prompt, **Restaurer** le remet à sa valeur par défaut. Le prompt par défaut est :

```text
You are a translator. Translate the given text accurately into {{targetLanguage}}, preserving formatting, markdown, and any special characters like *asterisks* for actions. Output ONLY the translated text, nothing else -- no explanations, no extra commentary.
```

## Activer la traduction automatique

Quatre interrupteurs se trouvent sous les réglages du service. Tous sont désactivés au départ.

- **Traduire automatiquement les réponses** : traduit chaque réponse de l'IA dès qu'elle est générée. En Game Mode, Marinara retire d'abord de la narration les balises réservées au GM (le maître du jeu).
- **Traduire mes messages** : traduit ton message dans la langue **Langue du modèle** juste avant qu'il ne parte vers l'IA, en remplaçant le texte que tu as saisi. Si la traduction échoue, Marinara envoie ton texte d'origine et affiche une erreur.
- **Afficher le bouton de traduction du brouillon** : ajoute un bouton **Traduire le brouillon** à côté de **Envoyer**, pour que tu puisses relire et corriger la traduction avant l'envoi. C'est l'équivalent manuel de **Traduire mes messages**.
- **Afficher seulement la traduction** : affiche la traduction d'un message traduit à la place de l'original, au lieu des deux ensemble.

En mode Conversation, tu peux toujours traduire un brouillon non envoyé depuis le bouton souriant du champ de message, puis **Tools → Translate draft** (outils → traduire le brouillon), sur ordinateur ou mobile. Tu n'as besoin d'aucun de ces deux interrupteurs. Cette option du menu utilise les réglages de traduction des messages sortants du chat et remplace le brouillon par sa traduction pour que tu puisses la relire. Elle n'envoie rien. Un échec de traduction laisse le brouillon tel quel.

<a id="translator-defaults-for-new-chats"></a>

## Réglages de traduction par défaut pour les nouveaux chats

Sous les interrupteurs, **Enregistrer les réglages de traduction par défaut** enregistre les réglages de traduction de ce chat pour les nouveaux chats de tous les modes. Les réglages de l'assistant de configuration et ceux d'une configuration de chat passent en premier. Les chats existants gardent leurs propres réglages. **Oublier les réglages par défaut enregistrés** les efface. [Noodle](../agents/noodle-settings.md#translation) utilise les mêmes réglages par défaut.

La clé API DeepL et l'URL DeepLX restent sur cette installation de Marinara. Les exports de chat, les configurations de chat exportées et les fichiers **Exporter le profil** les laissent de côté, et l'import de l'un d'eux ne les définit jamais. Saisis-les de nouveau après avoir déplacé un chat vers une autre installation.

## Traduire un seul message

Chaque message, qu'il vienne de toi ou de l'IA, a une action **Traduire** (une icône de langues). Elle fonctionne sans aucun des interrupteurs ci-dessus.

1. Sur ordinateur, passe le pointeur sur le message et clique sur **⋯** (**Plus d'actions**). Sur téléphone ou tablette, fais un appui long sur le message.
2. Choisis **Traduire**. Si tu as placé **Traduire** sur le message dans **Paramètres → En discussion → Boutons des messages**, clique plutôt dessus à cet endroit.
3. La traduction s'affiche sous le message, ou à sa place si **Afficher seulement la traduction** est activé.
4. Choisis à nouveau cette action pour masquer la traduction. Son libellé indique alors **Masquer la traduction**.

La traduction est enregistrée avec le message. Elle survit à un rechargement de la page comme à un changement de chat. Elle utilise le même service et la même langue **Ma langue** que la section ci-dessus.

## Limites des services

- **Google Translate** refuse les textes de plus de 5 000 caractères avec "Text too long for Google Translate (max 5000 characters). Use DeepL or AI provider for longer texts."
- **DeepL API**, **DeepLX (self-hosted)** et **AI (via connection)** acceptent des textes plus longs, jusqu'à une limite serveur de 50 000 caractères par requête.
- **Google Translate**, **DeepL API** et **DeepLX (self-hosted)** s'arrêtent avec une erreur au bout de 15 secondes.
- **AI (via connection)** suit le délai d'expiration propre à ton modèle d'IA, pas la limite des 15 secondes.
- **DeepLX (self-hosted)** vers une adresse locale reste bloqué tant que `DEEPLX_LOCAL_URLS_ENABLED=true` n'est pas défini.

## Guides associés

- [Actions sur un message : modifier, supprimer, swipe, régénérer](../chats/messages.md)
- [Vue d'ensemble des Chat Settings](../chats/chat-settings.md)
- [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md)
- [Référence de configuration du serveur](../CONFIGURATION.md)
