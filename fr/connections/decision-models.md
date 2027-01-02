# Modèles de décision

Un modèle de décision est un petit modèle qui répond pour Marinara à de courtes questions sur ton chat, par exemple "Le dernier message déplace-t-il la scène vers un nouveau lieu ?" ou "Quelle est l'humeur de Kaelen : en colère, triste ou calme ?". Certains peuvent aussi examiner les images et les clips du chat. Les lorebooks, les agents personnalisés, les prompts, les chats de groupe et Illustrator s'en servent. Il est facultatif. Sans lui, les chats fonctionnent quand même et chaque fonctionnalité utilise le comportement de repli décrit dans [Où Marinara l'utilise](#where-marinara-uses-it).

Marinara utilise les réponses du modèle de décision pour décider quoi faire et ne les publie jamais dans le chat. Consulte [Ce qu'un modèle de décision peut répondre](#what-a-decision-model-can-answer) pour les types de questions et des exemples.

Notre conseil : laisse **Aucun** si tu hésites. Si tu veux utiliser les décisions, choisis Sidecar (le modèle intégré) si tu l'as déjà téléchargé, ou un modèle de chat sur un serveur que tu fais déjà tourner. Les deux ne coûtent rien de plus.

<a id="what-a-decision-model-can-answer"></a>

## Ce à quoi un modèle de décision peut répondre

Chaque réponse est un nombre de 0 à 1 : le degré de confiance du modèle. Marinara transforme ce nombre en la réponse dont une fonctionnalité a besoin.

### Oui ou non

Le modèle lit un énoncé et indique la probabilité qu'il soit vrai. Marinara la compare à un [seuil](#thresholds) : si elle l'atteint ou le dépasse, la réponse est oui. C'est le type le plus courant, utilisé par les questions d'activation, les champs **Décision** des lorebooks, `{{#if decision:"..."}}` et les vérifications d'Illustrator.

| Énoncé | Ce qu'il pourrait déclencher |
| --- | --- |
| `In the latest message, the characters move to a different location` | Un tracker met à jour le lieu uniquement aux tours où il a changé. |
| `In the latest message, a dragon is physically present` | Une entrée de lorebook sur les dragons rejoint le prompt. |
| `{{user}} asked a question that {{char}} has not answered yet` | Une ligne de prompt rappelle au modèle d'y répondre. |
| `The latest message describes a fight` | Un agent de combat s'exécute uniquement à ce tour. |

### Une réponse parmi plusieurs

Le modèle choisit ce qui convient le mieux dans une courte liste que tu écris. Marinara l'interroge sur chaque option et garde celle dont le score est le plus élevé : tu obtiens donc une seule réponse, pas plusieurs. Utilise `{{#if decision_choice:"..." == "..."}}` :

```text
{{#if decision_choice:"Kaelen's mood in the latest message" == "angry"}}
Kaelen speaks in short, clipped sentences.
{{else if decision_choice:"Kaelen's mood in the latest message" == "sad"}}
Kaelen speaks quietly and avoids eye contact.
{{else if decision_choice:"Kaelen's mood in the latest message" == "calm"}}
Kaelen speaks normally.
{{/if}}
```

D'autres listes fonctionnent bien : le type de scène (`combat`, `dialogue`, `exploration`, `rest`), le moment de la journée (`morning`, `afternoon`, `evening`, `night`) ou la pièce de la maison où se déroule la scène. Garde des options bien distinctes et ajoute une option comme `none of these` si aucune ne risque de convenir. Les agents utilisent le même mécanisme pour choisir parmi plusieurs ensembles d'instructions, et Illustrator s'en sert pour choisir le type de météo.

### Un score

Certaines fonctionnalités utilisent le nombre lui-même plutôt qu'un oui ou un non. L'[ordre de réponse Smart](../chats/group-chats.md#response-order-individual-only) évalue la probabilité que chaque personnage parle ensuite et choisit le score le plus élevé. [Advanced Memory](../agents/memory.md#optional-decision-model) évalue la pertinence de chaque scène passée. Le bouton **Tester les décisions** de Peek Prompt affiche le score de chaque énoncé, ce qui t'aide à choisir un seuil. Voir [Tester les énoncés de décision](../chats/peek-prompt.md#testing-decision-statements).

<a id="pictures-and-clips"></a>

### Images et clips

Un modèle de décision intégré capable de lire les images peut répondre aux mêmes types de questions sur les images du chat, par exemple `The picture shows the character at the beach`. Liquid d1, Valen et Winnow lisent les images, et la version complète de Valen lit aussi les clips courts. Les autres modèles, ainsi que toutes les connexions hébergées ou sur serveur, ne lisent que le texte et ne reçoivent jamais d'images.

Les images ne sont jamais envoyées sans que tu le demandes, car chacune ralentit la réponse :

- Dans un énoncé, ajoute `pictures:1` (jusqu'à 3) ou `clips:1`. Ajoute `media_within:2` pour ne poser la question que si l'un des 2 derniers messages contient une image. Voir [Images et clips](../prompts/conditional-prompts.md#pictures-and-clips).
- Sur une entrée de lorebook, règle **Montrer au modèle de décision** sous son champ **Décision**. Voir [Activation par décision](../lorebooks/entries.md#decision-activation).
- Sur la question d'activation d'un agent personnalisé, règle **Montrer au modèle de décision**. Voir [Questions d'activation](../agents/custom-agents.md#activation-questions).
- Pour les fonctionnalités d'image propres à Marinara, voir [Fonctionnalités qui examinent les images](#features-that-look-at-pictures).

<a id="what-a-model-page-lists"></a>

### Ce qu'indique la page d'un modèle

La page de chaque modèle de décision intégré affiche deux lignes :

- **Réponses** indique ce à quoi le modèle a été conçu pour répondre : **Oui/non**, **Choix pondéré**, **Score sur une échelle** et, pour certains, **Cadres sur une image** (pour localiser quelque chose dans l'image). Marinara pose des questions oui/non et à choix, puis lit leurs scores. Il ne demande pas encore de cadres : cette ligne décrit donc seulement le modèle.
- **Lit** indique **Texte**, **Images** et **Vidéo**. Un type que seule une autre version du modèle peut lire est indiqué après les autres, par exemple "Vidéo dans sa version complète".

## Choisir un modèle de décision

Avant de commencer, consulte [Lequel choisir](#which-one-to-pick).

1. Ouvre **Bibliothèque → Connexions** et clique sur **Tâches ›** sous **Modèle principal**.
2. Clique sur **Décision**. **Modèle pour Décision** s'ouvre.
3. Choisis un modèle :
   - **Aucun (décisions désactivées)**, le bouton en bas, est le choix par défaut. Rien n'est demandé, et les champs des questions d'activation restent désactivés dans l'éditeur d'agents.
   - Les modèles que Marinara exécute sur ton ordinateur figurent en haut de la liste : **Modèle intégré**, **Modèle intégré (utilitaire)** et **Modèle intégré (décisions)**. Rien ne quitte ton ordinateur.
   - Tes connexions figurent en dessous : hébergées, ou un modèle de chat sur un serveur que tu fais déjà tourner. Marinara teste le modèle d'un compte quand tu le choisis dans la liste de ce compte et ne l'utilise que si le test réussit.

   Clique sur une connexion à gauche pour parcourir ses modèles. Une connexion NanoGPT, OpenRouter ou Google Gemini liste d'abord ses propres modèles de décision sous **Modèles de décision**, puis ses modèles de chat sous **Modèles de chat**. Un compte Google Gemini ne liste que ses modèles de décision, car ses modèles de chat ne peuvent pas répondre aux décisions. Un modèle de décision que tu as choisi auparavant apparaît au-dessus de **Favoris**, avec le nom de sa connexion en dessous.
4. Pour le tester, clique sur l'icône de curseurs (**Réglages de Décision**) de la ligne, puis sur **Tester**. Ce bouton s'affiche pour les entrées du modèle intégré. Pour un modèle de décision TypeSafe, OpenRouter, NanoGPT ou Google Gemini, ouvre **Modifier le modèle** et clique sur **Tester le fournisseur**. Pour une connexion **Serveur de décision personnel**, utilise **Tester** dans le menu **⋯** de la connexion.

Un test réussi affiche la probabilité du oui et la durée de la réponse. Pour un modèle sur ton ordinateur, il indique aussi si les log-probabilités étaient disponibles et si le modèle répond directement. Les log-probabilités sont les nombres de confiance du modèle pour chaque mot qu'il pourrait écrire. Le test envoie un exemple fixe, pas ton chat.

Si le test échoue, le message explique pourquoi. Causes fréquentes : la clé a été refusée, le service limite les requêtes, le modèle intégré ne tourne pas, ou la réponse a dépassé le délai. Consulte [Résolution des problèmes](#troubleshooting).

Les modèles qui ne peuvent pas répondre pour l'instant ne figurent pas dans la liste. Choisir **Aucun** désactive les décisions sans supprimer aucune question d'activation ni aucun énoncé de décision.

<a id="which-one-to-pick"></a>

### Lequel choisir

- **Un modèle que tu exécutes déjà dans Sidecar.** Ne coûte rien de plus. Le meilleur choix pour la plupart des personnes qui utilisent Sidecar.
- **Un modèle de chat sur ton propre serveur** (Ollama, LM Studio, llama.cpp ou un autre serveur compatible OpenAI). Ne coûte rien de plus. Pratique quand ton modèle tourne hors de Marinara : il n'est pas chargé deux fois.
- **Un modèle de décision hébergé** (TypeSafe, OpenRouter, NanoGPT ou Google Gemini). Facturé à la requête, et un tour peut en faire plusieurs. Un abonnement NanoGPT inclut certains modèles de décision, et OpenRouter en propose des gratuits. Pratique pour les téléphones et les ordinateurs qui ne font tourner aucun modèle local.
- **Le modèle de décision intégré.** Un modèle conçu pour les décisions, que Marinara télécharge et exécute à côté de ton modèle de chat, avec son propre espace disque et sa propre consommation de mémoire. La plupart fonctionnent sur presque tous les ordinateurs, certains sur le processeur seul. C'est le seul choix qui peut examiner les images et les clips. Voir [Laisser Marinara installer un modèle de décision](#let-marinara-install-a-decision-model).

Si tu fais déjà tourner un modèle local, essaie-le d'abord, et teste des tours tirés de tes propres chats. La formulation compte beaucoup. Consulte [Rédiger les énoncés](../prompts/conditional-prompts.md#writing-statements).

Jev et Open-Jev sont des modèles différents. Jev est le modèle hébergé de TypeSafe, disponible directement ou via OpenRouter. [Open-Jev](https://huggingface.co/ZefanCai/Open-Jev-2B) est un modèle publié séparément, construit sur Qwen, que Marinara peut exécuter localement. Les tests d'Open-Jev ne mesurent pas Jev hébergé.

Sur Android (Termux), seuls JevK5 et Liquid d1 sont proposés comme **Built-in decision model** (modèle de décision intégré), et le processeur d'un téléphone peut être trop lent pour eux. Une connexion hébergée est le choix pratique, par exemple Jev via OpenRouter. Consulte [Configurer une connexion de décision](#set-up-a-decision-connection).

Écris les presets, les fiches et les agents pour "un modèle de décision", jamais avec "nécessite Jev". Un énoncé qui demande des images fonctionne quand même avec un modèle qui ne lit que le texte : il reçoit uniquement le texte. Ils utilisent la même syntaxe d'énoncés avec n'importe quel modèle, mais les modèles peuvent donner des réponses différentes. Quand tu importes du contenu qui utilise des décisions, y compris des agents personnalisés et des installations depuis la page Agents, Marinara affiche un avis avec un lien vers ce guide. La restauration d'un profil complet depuis un ZIP ne l'affiche pas.

## Utiliser Sidecar

Si tu as téléchargé Sidecar, tu peux l'utiliser pour les décisions sans compte et sans frais. Dans la liste des modèles de décision, ses entrées s'appellent **Modèle intégré**. Consulte [Configuration de Sidecar](local-model.md).

1. Clique sur **Décision** sur la page **Tâches** (**Tâches ›** sur la page Connexions).
2. Choisis **Built-in model** (ou **Built-in model (utility)** si tu en as un).
3. Clique sur l'icône de curseurs (**Réglages de Décision**), puis sur **Tester**.

Marinara pose au modèle une seule question oui/non, le laisse écrire un token et lit la réponse dans les probabilités de ce token. Aucune réponse de chat n'est écrite : la requête est donc courte. Un choix entre plusieurs réponses devient une question oui/non par réponse.

Le réglage **Thinking** (raisonnement) contrôle ce qui se passe quand un modèle ne peut pas répondre en un mot. Certains modèles raisonnent toujours d'abord.

| Thinking | Effet |
| --- | --- |
| **Auto (try one word, allow thinking if the model cannot)** | Par défaut. Après deux échecs de suite de la réponse en un mot, le modèle est autorisé à raisonner d'abord, et Marinara te le signale. |
| **Off (always answer in one word)** | Un modèle qui ne peut pas répondre en un mot ne donne aucune réponse. |
| **Allowed (let the model think first)** | Ne demande jamais au modèle de sauter le raisonnement. |

Un modèle qui raisonne d'abord prend plusieurs secondes : par défaut, il ne répond donc que pour les vérifications exécutées une fois la réponse affichée, comme les agents de post-traitement. Pour que le modèle décide aussi si les agents exécutés avant la réponse doivent s'exécuter, active **Also gate agents that run before the reply** (évaluer aussi les agents exécutés avant la réponse). Chaque réponse attend alors la réponse du modèle.

Tu peux utiliser un seuil avec les probabilités oui/non d'un modèle de chat généraliste, mais ce modèle n'a pas été entraîné pour les rendre aussi précises que celles d'un modèle conçu pour les décisions. Un environnement d'exécution qui ne renvoie pas de log-probabilités répond par un simple 1 ou 0. Ajuste les seuils sur tes propres chats.

<a id="on-a-server-you-already-run"></a>

### Sur un serveur déjà en cours d'exécution

Si ton modèle de chat tourne dans Ollama, LM Studio, llama.cpp ou un autre serveur compatible OpenAI, il peut répondre aux décisions sans que Marinara en charge une seconde copie.

1. Ouvre **Bibliothèque → Connexions**, clique sur **Nouvelle connexion**, ouvre l'onglet **Décision** et choisis **Serveur de décision personnel**. Saisis la même adresse et la même clé que pour ton modèle de chat. (Dans l'interface classique, le menu **⋯** du modèle propose **Utiliser ce modèle pour les décisions**, qui les remplit.)
2. Choisis le modèle, puis clique sur **Test decision** (tester la décision). Un test réussi indique si le serveur a renvoyé des log-probabilités et si le modèle a dû raisonner d'abord. Clique sur **Done** (terminé).
3. Clique sur **Décision** sur la page **Tâches** et choisis le nouveau modèle.

Tu peux aussi le créer toi-même. Utilise une connexion Decision avec la source **OpenAI-compatible chat model (Ollama, LM Studio, llama.cpp)**, la même adresse que ta connexion de chat (par exemple `http://localhost:11434/v1` pour Ollama) et le nom de modèle qu'utilise le serveur.

Il est interrogé comme Sidecar : un mot oui ou non par énoncé. Les énoncés passent un par un, car Marinara ne peut pas savoir combien de requêtes ton serveur traite à la fois. **Réflexion** est toujours sur **Auto** pour un compte. Un serveur sur un autre ordinateur nécessite `PROVIDER_LOCAL_URLS_ENABLED`. Consulte [Connecter un modèle local ou auto-hébergé](local-self-hosted.md).

<a id="set-up-a-decision-connection"></a>

## Configurer une connexion de décision

Une connexion Decision hébergée envoie au service les messages récents sélectionnés et les énoncés, et peut coûter de l'argent. L'ordre de réponse Smart envoie aussi une [liste des personnages](#what-the-model-sees).

1. Ouvre **Bibliothèque → Connexions** et clique sur **Nouvelle connexion**.
2. Dans l'onglet **Décision**, clique sur **TypeSafe** ou **Serveur de décision personnel**. Pour NanoGPT, voir [Via NanoGPT](#through-nanogpt). Pour OpenRouter ou Google Gemini, voir [Via OpenRouter ou Google Gemini](#through-openrouter-or-google-gemini).
3. Saisis le champ **API key** (clé API) ou, pour **Own decision server**, le champ **Server address** (adresse du serveur). Clique sur **Connect** (connecter). La fenêtre se ferme et la page Connections affiche la nouvelle connexion.
4. Clique sur **Décision** sur la page **Tâches** et choisis le nouveau modèle.
5. Pour le tester, clique sur le modèle sur la page Connections pour ouvrir **Edit model**, puis clique sur **Test provider** dans la carte **Provider tests** (tests du fournisseur). Un modèle **Own decision server** n'y a pas de bouton **Test provider**. Clique plutôt sur **⋯** sur la connexion, choisis **Modifier la connexion**, puis clique sur **Tester la connexion**.

Un **Test provider** réussi affiche la probabilité, la durée de la réponse et le délai de la connexion. **Tester la connexion** indique seulement s'il a fonctionné et combien de temps il a pris. Le test attend au moins 10 secondes, ou 5 secondes au-delà d'un délai plus long. Si la réponse a pris plus de temps que le délai, le résultat le signale : pendant un chat, cette réponse compterait comme une absence de réponse.

En cas d'échec, consulte [Résolution des problèmes](#troubleshooting).

Un modèle de décision propose ces champs. Clique sur le modèle dans le panneau pour ouvrir **Modifier le modèle**, ou clique sur l'engrenage **Réglages de Décision** du modèle de décision actuel :

| Champ | Ce qu'il fait |
| --- | --- |
| **Source de décision** | **TypeSafe**, **OpenRouter**, **NanoGPT**, **Google Gemini**, **Point d'accès System One personnalisé** ou **Modèle de chat compatible OpenAI (Ollama, LM Studio, llama.cpp)**. Elle est fixée à la création du modèle. |
| **API key source** (source de la clé API) | **Enter a separate key (optional for local servers)** ou **Use key from …** (utiliser la clé de …) une autre connexion. Les clés liées suivent les modifications ultérieures de la clé. Un modèle System One personnalisé ou compatible OpenAI ne peut emprunter la clé d'une connexion de chat personnalisée que si les deux adresses ont le même schéma, le même hôte et le même port. |
| **Budget de tokens des messages récents** | Le nombre estimé de tokens de chat à envoyer. De 1 à 30 000. 30 000 par défaut pour TypeSafe, OpenRouter, NanoGPT et Google Gemini, et 3 500 pour les serveurs personnalisés. Un modèle de décision d'un compte NanoGPT, OpenRouter ou Google Gemini avec une limite d'entrée inférieure reçoit plutôt les trois quarts de celle-ci. Marinara retire d'abord les anciens messages, puis tronque la partie la plus ancienne du message le plus récent. Une requête refusée ou hors budget ne donne aucune réponse. |
| **Délai (secondes)** | Durée d'attente de chaque énoncé pendant les chats. De 0,5 à 30. 1,5 par défaut, ou 4 pour NanoGPT et pour un modèle de chat compatible OpenAI. Consulte [Délais](#time-limits). |
| **En-têtes de requête personnalisés** | Des en-têtes supplémentaires envoyés avec chaque requête de décision, sous forme d'objet JSON, par exemple `{"x-billing-mode": "paygo"}`. Pas pour les clés : les en-têtes d'authentification sont refusés. |

TypeSafe envoie ses requêtes à `https://api.typesafe.ai`. Tu peux remplacer son champ **URL de base** par un autre serveur qui exécute l'API de TypeSafe, sans `/v1/systemone`. Le compte a toujours besoin de ta clé TypeSafe, qui est envoyée à ce serveur. La source **Point d'accès System One personnalisé** accepte un serveur System One que tu fais tourner, comme Open-Jev ou [Strands decider](#run-strands-decider-yourself). Saisis son adresse sans `/v1/systemone`. Un serveur de modèles de chat comme Ollama ne parle pas System One. Pour celui-ci, voir [Sur un serveur que tu fais déjà tourner](#on-a-server-you-already-run).

<a id="through-nanogpt"></a>

### Via NanoGPT

NanoGPT liste ses propres modèles de décision, comme Jev Latest, et répond aux requêtes via son API de décision avec ta clé NanoGPT. Certains modèles sont compris dans l'abonnement NanoGPT, les autres sont débités de ton solde.

1. Connecte NanoGPT comme d'habitude. Dans **Nouvelle connexion**, l'onglet **Décision** le liste aussi.
2. Sous **Trouvé dans NanoGPT – à utiliser pour :**, coche **Décision**. Marinara choisit un modèle de décision inclus dans ton offre, Jev Latest en premier.
3. Pour en choisir un autre, clique sur **⋯** sur la connexion NanoGPT, sur **Ajouter un modèle**, puis sur l'onglet **Décision**. Il ne liste que les modèles de décision. Une pastille **Forfait** indique ceux de ton abonnement. Sélectionne-en un et clique sur **Tester la décision**.

Les modèles de décision sont exclus de toutes les listes de modèles de chat, puisqu'ils ne peuvent pas discuter.

Par défaut, NanoGPT décide si une requête utilise ton abonnement ou ton solde. Pour toujours utiliser le solde, ouvre **Modifier le modèle** sur le modèle de décision et saisis `{"x-billing-mode": "paygo"}` dans **En-têtes de requête personnalisés**.

<a id="through-openrouter-or-google-gemini"></a>

### Via OpenRouter ou Google Gemini

Les connexions OpenRouter et Google Gemini listent aussi leurs propres modèles de décision, et Marinara les interroge via l'API de décision du service avec la clé de cette connexion. OpenRouter en liste de nombreux, dont certains gratuits (leur nom se termine par `:free`). Google Gemini en liste un, **Gemini Decision 1**.

1. Connecte OpenRouter ou Google Gemini comme d'habitude.
2. Clique sur la ligne **Décision** sous **En coulisses** dans l'encadré **Tâches**, puis sur la connexion à gauche. Choisis un modèle sous **Modèles de décision**.
3. Pour le tester, ouvre **Modifier le modèle** et clique sur **Tester le fournisseur**.

Sur une connexion OpenRouter, les modèles de chat qui renvoient des log-probabilités suivent sous **Modèles de chat** et fonctionnent aussi. Une connexion Google Gemini ne propose que son modèle de décision.

Une connexion ajoutée avant cette version peut n'afficher aucun **Modèle de décision** au départ, car sa liste de modèles enregistrée est antérieure à leur ajout. Clique sur le bouton d'actualisation du sélecteur, ou attends : Marinara actualise les listes de modèles enregistrées une fois par jour.

Une connexion de décision **OpenRouter** autonome créée dans **Nouvelle connexion** continue de fonctionner. Elle interroge la même API avec sa propre clé.

Certains services hébergés répondent parfois en plus de 1,5 seconde, ce qui donne l'impression que les décisions tombent en panne au hasard. Teste plusieurs fois et règle le délai au-dessus de la réponse la plus lente. Les énoncés posés avant la réponse, comme les décisions d'un preset ou la question d'activation d'un agent exécuté avant la réponse, peuvent chacun retarder la réponse jusqu'à cette durée.

Supprimer une connexion dont la clé sert aux décisions affiche un avertissement. La connexion Decision doit alors être reliée de nouveau, et d'ici là les décisions ne donnent aucune réponse. Les fichiers de connexion importés ne contiennent jamais de clés API ni de liens vers des connexions empruntées : restaure-les à la main.

<a id="where-marinara-uses-it"></a>

## Où Marinara l'utilise

- Les [questions d'activation](../agents/custom-agents.md#activation-questions) décident si un agent personnalisé s'exécute. Sans réponse : la question n'empêche pas l'agent de s'exécuter. Les mots-clés et **Fréquence de déclenchement** s'appliquent toujours.
- Les [énoncés dans les prompts](../prompts/conditional-prompts.md#asking-the-decision-model) choisissent du texte lors de la construction du prompt d'un chat ou d'un agent. Sans réponse : la décision vaut non, et un bloc de décision utilise donc sa branche `{{else}}`, s'il en a une.
- Les [champs Decision des lorebooks](../lorebooks/entries.md#decision-activation) vérifient Require ou Trigger pendant l'analyse des lorebooks. Sans réponse : une entrée Require ne peut pas s'activer si elle ne l'est pas déjà, et l'énoncé Trigger n'active pas d'entrée. Une entrée que **Persistant** maintient déjà active le reste, et une entrée Trigger peut toujours s'activer par ses mots-clés.
- L'[ordre de réponse Smart](../chats/group-chats.md#response-order-individual-only) évalue qui parle ensuite dans un chat de groupe, s'il est activé. Sans réponse : l'ordre Smart effectue son appel IA habituel.
- [Automate active characters](../chats/group-chats.md#automate-active-characters-merged-only) demande qui est dans la scène avant chaque réponse dans un groupe Roleplay Merged, s'il est réglé sur **Decision model** (modèle de décision). Sans réponse : si aucun personnage n'obtient de réponse, Marinara utilise la dernière scène de Character Tracker, ou conserve la liste actuelle.
- Les [vérifications d'Illustrator par modèle de décision](../media/scene-backgrounds.md#check-every-reply-with-a-decision-model) examinent chaque réponse de Roleplay pour détecter un nouveau lieu ou un changement de météo, si elles sont activées dans les réglages d'Illustrator du chat. Sans réponse : les arrière-plans ne changent que lorsque Illustrator ou le World State le demande, comme avant.
- [Advanced Memory Recall](../agents/memory.md#optional-decision-model) peut utiliser son propre modèle de décision pour les limites de scène et la sélection des souvenirs en Roleplay. Active **Utiliser un modèle de décision** dans les réglages Advanced Memory de ce chat. Sans réponse : les décisions échouées reviennent au rappel ou aux vérifications de scène habituels. Les résumés utilisent toujours le modèle auxiliaire.

- Les [fonctionnalités qui examinent les images](#features-that-look-at-pictures) vérifient les nouvelles images, évitent les répétitions, réutilisent les arrière-plans et signalent les visages des sprites, si elles sont activées. Elles nécessitent un modèle de décision capable de lire les images.

Une question d'activation décide si un agent s'exécute. Un énoncé de décision dans son prompt décide de ce qui est dit à cet agent pendant son exécution. Utilise `{{#if decision:"..."}}` pour les conditions oui/non et `{{#if decision_choice:"..." == "..."}}` pour un choix entre plusieurs réponses.

<a id="features-that-look-at-pictures"></a>

### Fonctionnalités qui examinent les images

Elles nécessitent un modèle de décision intégré capable de lire les images (Liquid d1, Valen ou Winnow). Elles restent toutes désactivées tant que tu ne les actives pas. Sans un tel modèle, elles sont grisées, avec un ⓘ qui explique pourquoi. Tu peux toujours désactiver celles que tu avais activées auparavant.

| Fonctionnalité | Emplacement | Ce qu'elle fait |
| --- | --- | --- |
| **Vérification des images** | **Réglages du chat → Agents → Illustrator** | Examine chaque nouvelle image, version météo et selfie d'Illustrator, et vérifie que l'image montre ce qui a été demandé. Un selfie est aussi comparé à l'avatar du personnage. **En créer une autre si elle ne correspond pas** crée une nouvelle image après un échec. **Toujours en créer deux et garder la meilleure** crée deux images et garde celle qui correspond le mieux. Chaque image supplémentaire coûte une génération d'image de plus. |
| **Vérifier aussi** | Sous **Vérification des images** | Tes propres vérifications, une par ligne, jusqu'à 6, par exemple `Kaelen has short red hair`. Commence une ligne par `not:` pour quelque chose que l'image ne doit pas montrer, par exemple `not: The picture has writing or a watermark`. |
| **Ne pas créer d'image si la dernière montre déjà la scène** | Carte Illustrator | Avant de dessiner, compare l'image la plus récente du chat avec ce qui va être dessiné et évite de refaire la même scène. Les images que tu demandes sont toujours créées. |
| **Réutiliser un arrière-plan de la bibliothèque qui ressemble au lieu** | Carte Illustrator | Si aucun arrière-plan de ta bibliothèque ne porte le nom du nouveau lieu, examine jusqu'à 4 arrière-plans qui partagent des mots avec lui et affiche celui qui correspond, au lieu d'en créer un. Voir [Réutiliser les images que tu as déjà](../media/scene-backgrounds.md#reusing-pictures-you-already-have). |
| **Signaler les visages qui ne correspondent pas à leur expression** | Fenêtre **Générer les sprites**, expressions uniquement | Examine chaque visage après sa création et signale ceux qui pourraient ne pas montrer l'expression attendue, pour que tu puisses les décocher ou les refaire. Voir [Générer des sprites avec l'IA](../characters/sprites.md#generate-sprites-with-ai). |

Une vérification qui ne peut pas s'exécuter, parce que le modèle est désactivé, lent ou échoue, compte comme réussie : l'image est conservée telle qu'elle a été créée.

<a id="what-the-model-sees"></a>

## Ce que voit le modèle

Pour les questions d'activation et les énoncés des prompts et des lorebooks, le modèle reçoit l'énoncé et les messages récents tels qu'ils sont enregistrés dans le chat. Il ne reçoit ni ton preset, ni la fiche de personnage, ni le persona, ni les entrées de lorebook (Constant comprises), ni les résumés, ni les sorties des agents. Le texte placé entre les messages, comme une entrée réglée sur **@ Depth** (à une profondeur donnée), est aussi omis. Un énoncé qui dépend de l'un de ces éléments doit énoncer le fait lui-même.

- Les énoncés des prompts et des lorebooks, l'ordre de réponse Smart et Automate active characters lisent les 5 derniers messages. Ce nombre est fixe.
- Les questions d'activation lisent la **Profondeur d'analyse** de l'agent, 5 par défaut.
- Chaque message porte le nom de son auteur. Les messages cachés à l'IA sont exclus.
- Une vérification exécutée après la réponse, comme la question d'un agent de post-traitement, voit aussi la réponse qui a été écrite.
- Les macros de l'énoncé sont d'abord remplacées : `{{char}}` arrive donc sous forme du nom du personnage.
- Quand les messages ne tiennent pas dans le budget du modèle, les plus anciens sont retirés en premier.

Le réglage **Ordre de réponse intelligent** envoie aussi une liste de personnages : le nom, le statut, l'activité et le niveau de bavardage de chaque candidat lorsqu'ils sont connus, plus sa personnalité ou, si ce champ est vide, sa description. Quand ces textes ne tiennent pas dans le budget du modèle, chaque candidat reçoit une part égale de la place disponible.

Le réglage **Automatiser les personnages actifs** envoie aussi une liste de personnages : le nom de chaque personnage et sa description ou, si ce champ est vide, sa personnalité, plus les noms que Character Tracker a vus en dernier. Quand l'entrée du modèle est trop petite pour la liste et les messages, les descriptions s'en partagent équitablement la moitié, ou seuls les noms sont envoyés. Si les seuls noms laissent trop peu de place aux messages, le modèle n'est pas interrogé et Character Tracker prend le relais. Dans un groupe Merged, les réponses sont étiquetées "the narrator", puisqu'une seule réponse fait parler tout le monde.

Un service de décision hébergé reçoit ces listes en plus des messages.

**Advanced Memory** utilise son propre modèle de décision par chat, et non la règle des 5 derniers messages. Les vérifications de scène lisent la fenêtre concernée de l'historique. Le rappel envoie le texte de la conversation récente et jusqu'à 24 résumés archivés présélectionnés, ou davantage si **Maximum de scènes rappelées** (maximum de scènes rappelées) est plus élevé, puis les messages originaux des scènes choisies par le modèle, après vérification de l'accès des personnages. Les services hébergés reçoivent ces textes, parfois en plusieurs lots. Chaque passe de rappel dispose normalement de 10 à 25 secondes, selon la vitesse du modèle. Les deux passes partagent 40 secondes par réponse : une passe peut donc disposer de moins de 10 secondes. Les souvenirs sans réponse à temps reviennent au rappel habituel. Consulte [Modèle de décision facultatif](../agents/memory.md#optional-decision-model).

<a id="thresholds"></a>

## Seuils

Les probabilités ne sont pas comparables d'un modèle à l'autre. Le même exemple peut obtenir 0,99 sur l'un et 0,2 sur un autre. Le seuil oui/non par défaut dépend du modèle :

- **Modèle intégré, ou connexion de modèle de chat compatible OpenAI** : 0,5
- **Connexion TypeSafe, OpenRouter, NanoGPT, Google Gemini ou Custom System One** : 0,5
- **Modèle de décision intégré** : la recommandation propre au modèle, mesurée sur des tours de Roleplay quand c'était possible : 0,3 pour JevK5, Liquid d1 et Valen-Decision 1.5 4B ; 0,5 pour la version complète de Valen et Winnow (pas encore mesurés) ; 0,1 pour Open-Jev 2B et 9B

Le réglage **Run when probability is at least** (exécuter si la probabilité atteint au moins) d'un agent remplace cette valeur. L'éditeur propose de restaurer la recommandation du modèle quand la valeur enregistrée diffère. Vérifie-le chaque fois que tu changes de modèle. Les énoncés des prompts et les champs Decision des lorebooks utilisent la valeur par défaut du modèle, et le seuil d'un agent ne change pas le leur.

Un Open-Jev auto-hébergé derrière une connexion Custom System One utilise toujours 0,5, car Marinara ne peut pas calibrer n'importe quel point d'accès personnalisé. Ses résultats peuvent différer de ceux de l'Open-Jev intégré, notamment en interprétant comme non un résultat positif inférieur à 0,5.

<a id="time-limits"></a>

## Délais

Une décision qui n'arrive pas à temps ne donne aucune réponse, et la génération continue avec le comportement de repli de la fonctionnalité (voir [Où Marinara l'utilise](#where-marinara-uses-it)). Chaque délai s'applique par énoncé. Une requête portant sur plusieurs énoncés reçoit le délai pour chacun, et chaque réponse Choice compte comme un énoncé. Un modèle local ne traite que quelques requêtes à la fois : les énoncés attendent donc leur tour, et le délai d'un énoncé commence quand le modèle commence à le traiter.

- **Connexion TypeSafe, OpenRouter, Google Gemini ou Custom System One** : 1,5 seconde, ou ton **Délai**. OpenRouter et Google Gemini ont répondu en 0,2 à 0,5 seconde lors des mesures.
- **Modèle de décision NanoGPT** : 4 secondes, ou ton **Délai**. Il a répondu en 0,4 à 2,5 secondes lors des mesures.
- **Connexion de modèle de chat compatible OpenAI** : 4 secondes, ou ton **Time limit**. Un modèle qui doit raisonner d'abord dispose d'au moins 20 secondes.
- **Modèle intégré** : 4 secondes. Un modèle qui doit raisonner d'abord dispose de 20 secondes.
- **Modèle de décision intégré** : Open-Jev reçoit 4 secondes pour le premier énoncé, puis chaque énoncé suivant reçoit le temps mesuré : 0,35 seconde pour le 2B et 0,8 seconde pour le 9B. Les autres modèles mesurent leur vitesse de lecture à chaque démarrage et leurs délais s'y adaptent : un processeur lent a donc plus de temps. Chaque image ou clip demandé par un énoncé ajoute du temps. Tant que le modèle n'a pas démarré une première fois, il reçoit 4 secondes par énoncé, 30 secondes par image et 60 par clip.

Les requêtes de décision s'arrêtent quand tu annules une génération.

## Autres réglages

Ils se trouvent dans l'engrenage **Decision settings** :

- Le réglage **L'utiliser aussi pour choisir qui parle quand Ordre des réponses est réglé sur Intelligent** (l'utiliser aussi pour choisir qui parle dans l'ordre Smart) est désactivé par défaut. Consulte [Chats de groupe](../chats/group-chats.md#response-order-individual-only).
- Le réglage **Decision statements per turn** (énoncés de décision par tour) limite la planification des énoncés des prompts et des lorebooks. 32 par défaut, jusqu'à 255. Ce budget s'applique à plusieurs étapes et n'est pas un plafond unique pour toutes les requêtes ou dépenses d'un tour. Les questions d'activation des agents et l'ordre de réponse Smart sont à part. Consulte [Limites et coût](../prompts/conditional-prompts.md#limits-and-cost).
- **Also gate agents that run before the reply** et **Thinking** s'affichent pour les entrées du modèle intégré capables de raisonner. Le **Built-in decision model** ne raisonne jamais : il n'a donc ni l'un ni l'autre.

<a id="plan-for-wrong-answers"></a>

## Prévoir les mauvaises réponses

Tout modèle peut se tromper, et des "oui" corrects peuvent se situer tout près du seuil.

- Utilise une décision pour affiner une réponse, jamais pour quelque chose dont le chat ne peut pas se passer. Si une décision est fausse ou manque, la réponse doit être moins adaptée, pas devenir inutilisable.
- Ne conditionne pas le consentement, les avertissements de contenu ou les instructions de sécurité à une décision.
- Pour un agent qui ne s'exécute que sur une question d'activation, règle **Bypass the question after this many messages** (ignorer la question après ce nombre de messages), pour qu'un modèle qui répond sans cesse non ne puisse pas empêcher l'agent de s'exécuter indéfiniment.

<a id="troubleshooting"></a>

## Dépannage

- **Le test échoue.** Le message explique pourquoi : la clé a été refusée, le service limite les requêtes, le modèle intégré ne tourne pas, le modèle de décision n'est pas installé, le modèle n'a pas répondu par oui ou non, ou le délai a été dépassé.
- **Une connexion n'affiche aucun modèle de décision dans le sélecteur.** Sa liste de modèles enregistrée est antérieure à ses modèles de décision. Clique sur le bouton d'actualisation à côté du nom de la connexion dans le sélecteur.
- **Le serveur n'a pas ce point d'accès.** La source Decision ne correspond pas au serveur. **Point d'accès System One personnalisé** est réservé aux serveurs System One comme Open-Jev. Connecte Ollama, LM Studio et les autres serveurs de modèles de chat comme d'habitude, puis voir [Sur un serveur que tu fais déjà tourner](#on-a-server-you-already-run).
- **La réponse a dépassé le délai, ou les décisions ne fonctionnent que parfois.** Le service est parfois plus lent que le **Time limit**. Teste plusieurs fois et augmente le délai au-dessus de la réponse la plus lente.
- **Un agent avec une question d'activation s'exécute à chaque tour.** Aucun modèle de décision n'est défini, ou il ne répond pas : l'agent s'exécute donc comme s'il n'avait aucune question. Lance un test.
- **Une branche de décision n'apparaît jamais dans un prompt.** Consulte [Quand une branche de décision n'apparaît jamais](../prompts/conditional-prompts.md#when-a-decision-branch-never-appears).
- **L'ordre de réponse Smart fait toujours son appel IA habituel.** L'interrupteur est désactivé, ou le modèle de décision n'a pas répondu à ce tour.
- **Les réglages d'image sont grisés avec un ⓘ.** Le modèle de décision sélectionné ne lit que le texte, ou aucun modèle de décision n'est défini. Choisis Liquid d1, Valen ou Winnow comme **Built-in decision model**. Voir [Quel modèle de décision intégré choisir](#which-built-in-decision-model).
- **Un énoncé avec `pictures:` vaut non.** Avec `media_within:`, aucun des derniers messages ne contenait d'image. Sinon, l'image a ralenti la réponse au-delà du délai imparti. La ligne **Sur cet ordinateur** de la page du modèle indique le temps nécessaire pour une image.
- **Un modèle indique qu'il ne peut pas fonctionner ici.** La raison sous la liste précise ce qui manque, par exemple une fonctionnalité du processeur, une génération de carte graphique ou une bibliothèque logicielle. Choisis un autre modèle ; Liquid d1 et JevK5 fonctionnent sur presque tous les ordinateurs.
- **Automate active characters suit Character Tracker.** Le modèle n'a pas répondu pour chaque personnage, il raisonne d'abord et **Also gate agents that run before the reply** est désactivé, ou le casting est trop grand pour l'entrée du modèle, même avec les seuls noms.

Pour voir les scores et les sorties des décisions pendant la génération, active Debug Mode ou règle le niveau de log sur debug. Consulte [Niveaux de log](../CONFIGURATION.md#logging-levels). Pour tester tes propres énoncés sans générer de réponse, ouvre **Voir le prompt → Diagnostic des décisions → Tester les décisions**. Les tests explicites appellent le modèle sélectionné et peuvent coûter de l'argent avec un service hébergé. Consulte [Tester les énoncés de décision](../chats/peek-prompt.md#testing-decision-statements).

<a id="let-marinara-install-a-decision-model"></a>

## Laisser Marinara installer un modèle de décision

Le **Built-in decision model** est un modèle conçu pour les décisions, que Marinara télécharge et exécute sur ton ordinateur, à côté de ton modèle de chat. Rien ne quitte ton ordinateur. Sa consommation de mémoire s'ajoute à celle de ton modèle de chat. Si tu fais déjà tourner un modèle local, essaie d'abord ses décisions.

<a id="which-built-in-decision-model"></a>

### Quel modèle de décision intégré choisir

| Modèle | Téléchargement | Lit | Langues | Fonctionne sur |
| --- | --- | --- | --- | --- |
| **JevK5 4B** | Environ 2,7 Go | Texte | Anglais | Presque tous les ordinateurs : carte graphique NVIDIA, AMD, Intel ou Apple, ou processeur seul. Utilise le même environnement d'exécution que Sidecar. |
| **JevK5 2B** | Environ 2 Go | Texte | Anglais | Comme le 4B. Plus rapide sur un processeur ou une petite carte graphique, un peu moins précis. |
| **Liquid d1 3B** | Environ 2,3 Go | Texte, images | 16, dont le japonais, le chinois, le coréen, l'allemand, l'espagnol et le russe | Presque tous les ordinateurs. Le choix adapté aux chats qui ne sont pas en anglais. Gratuit pour les particuliers et les entreprises dont le chiffre d'affaires annuel est inférieur à 10 millions de dollars. |
| **Valen-Decision 1.5 4B** | Environ 5,8 Go | Texte, images | 8 vérifiées | Linux sur un processeur Intel ou AMD 64 bits, uniquement sur le processeur. |
| **Valen-Decision 1.5 2B (version complète)** | Environ 6,4 Go | Texte, images, clips | Non précisé | Windows, macOS sur puce Apple et Linux, sur le processeur. Nécessite environ 6 Go de mémoire. |
| **Valen-Decision 1.5 4B (version complète)** | Environ 11,8 Go | Texte, images, clips | 8 vérifiées | Comme le 2B. Nécessite environ 12 Go de mémoire ; plus lent, mais plus précis. |
| **Winnow E4B** | Environ 9 Go | Texte, images | Non précisé | Uniquement Linux avec une carte NVIDIA de la série RTX 50, les bibliothèques CUDA 13 et un processeur avec AVX-512 (comme les AMD Ryzen 7000 ou 9000 ; les puces Intel actuelles pour ordinateurs portables et de bureau n'en disposent pas). Nécessite environ 11 Go de mémoire graphique. |
| **Open-Jev 2B** | Environ 4,6 Go | Texte | Anglais | Linux avec une carte NVIDIA de la série RTX 20 ou plus récente et un pilote 580 ou plus récent. Utilise environ 4,8 Go de mémoire graphique et 10 Go de disque. |
| **Open-Jev 9B** | Environ 19,4 Go | Texte | Anglais | Comme le 2B. Utilise environ 23,6 Go de mémoire graphique : sur une carte de 24 Go, il ne reste donc plus de place pour autre chose. |

Sur 20 tours de Roleplay dans 8 langues, JevK5 4B, Liquid d1 et Valen-Decision 1.5 4B ont répondu correctement aux 20. Choisis Liquid d1 si tu hésites, ou la version complète de Valen si tu veux faire lire des clips.

Avant tout téléchargement, Marinara vérifie que ton ordinateur peut exécuter le modèle : le système, les fonctionnalités du processeur, la carte graphique et ses bibliothèques, et la mémoire libre. Un modèle qui ne peut pas fonctionner reste dans la liste, marqué **(ne peut pas s'exécuter ici)**, avec la raison.

### En installer un

1. Ouvre **Bibliothèque → Connexions**. Sous **Sur cet appareil**, clique sur **Décisions**. Si tu ne le vois pas, clique d'abord sur **… de plus sur cet appareil**.
2. Choisis un modèle dans la liste **Modèle**. En dessous figurent sa description, puis **Réponses** et **Lit** (voir [Ce qu'indique la page d'un modèle](#what-a-model-page-lists)), ses langues et ses licences.
3. Clique sur **Télécharger**, accompagné du nom du modèle et de sa taille. Confirme la taille, le verdict matériel et les licences. Rien n'est téléchargé avant cette étape.
4. Clique sur **Utiliser pour Décision**, ou choisis **Modèle intégré (décisions)** pour **Décision** sur la page **Tâches**.

Une fois qu'un modèle a fonctionné, sa page affiche aussi **Sur cet ordinateur**, avec les temps mesurés sur cet ordinateur : quelques tours de chat, une image et un clip pour les modèles capables de les lire. Ces temps viennent de ton propre ordinateur : ils t'indiquent donc de combien un énoncé est ralenti quand il demande une image.

Pour changer de modèle, choisis-en un autre dans la liste. Un modèle déjà téléchargé est marqué **(téléchargé)**, et **Utiliser ce modèle** permet d'y passer sans le télécharger à nouveau.

Autres contrôles de la page :

- **Désactiver** arrête le modèle et conserve ses fichiers. **Activer** le redémarre.
- **Exécution sur** permet de choisir la carte sur un ordinateur équipé de plusieurs cartes NVIDIA. La changer arrête le modèle, qui redémarre sur la nouvelle carte.
- **Démarre** est réglé sur **Quand un agent en a besoin pour la première fois** par défaut, ou sur **Avec Marinara**.
- **Installer depuis un dépôt** accepte un modèle de décision sur Hugging Face sous la forme `owner/model-name` : un checkpoint Open-Jev, un GGUF qui se déclare comme modèle de décision ou un package GGUF Valen. Ajoute `:Q8_0` après le nom pour choisir une taille de GGUF. Clique sur **Vérifier**. Marinara lit les informations que les fichiers donnent sur eux-mêmes et affiche la taille et les licences. Un dépôt dont il ne peut pas garantir la fiabilité est refusé avec une explication. Clique ensuite sur **Télécharger et installer celui-ci**.
- **Supprimer les fichiers** supprime le modèle et son environnement d'exécution.
- **Réinstaller** apparaît quand le modèle installé ne peut pas démarrer parce que ses fichiers ou son environnement d'exécution sont absents ou périmés, généralement après une mise à jour. Le modèle est marqué **Réinstallation nécessaire**. La réinstallation conserve les fichiers déjà téléchargés et intacts : en général, seul l'environnement d'exécution est téléchargé à nouveau.

La première réponse d'un modèle après son démarrage est plus lente : Marinara pose donc une question de chauffe pendant le chargement. Si elle échoue, le modèle démarre quand même et la première vraie question subit ce délai. Si le modèle s'arrête juste après le démarrage, la page explique pourquoi, par exemple parce que le processeur ne possède pas une fonctionnalité nécessaire.

<a id="run-strands-decider-yourself"></a>

### Exécuter Strands Decider toi-même

[Strands decider 2B](https://huggingface.co/StrandsAgents/strands-decider-2B-hobson-v19) est un autre modèle de décision ouvert (Apache-2.0) qui parle System One. Marinara ne peut pas l'installer, mais il fonctionne comme **Custom System One endpoint** tant que tu le laisses tourner.

1. Dans un environnement Python 3.10 ou plus récent, installe-le et démarre son serveur :

   ```bash
   pip install strands-decider
   strands-decider serve StrandsAgents/strands-decider-2B-hobson-v19 --port 8000
   ```

   Il utilise un GPU NVIDIA ou Apple silicon s'il en trouve un, sinon le processeur, plus lentement. Le premier démarrage télécharge le modèle et environ 4,6 Go de poids de base, et ses paquets Python occupent environ 5,5 Go. Le serveur n'a pas de mot de passe : garde-le donc sur `127.0.0.1`.

2. Ajoute une connexion **Own decision server** avec `http://127.0.0.1:8000` comme **Server address**. N'importe quel nom de modèle convient.
3. Choisis-le sur la ligne **Decision**, puis teste-le avec **Test** dans le menu **⋯** de la connexion. Sa première réponse après le démarrage prend environ 2 secondes, plus que le délai par défaut : teste-le donc une fois avant de discuter.

Ses probabilités sont calibrées : le seuil par défaut de 0,5 lui convient, contrairement à un Open-Jev auto-hébergé (voir [Seuils](#thresholds)). Ses réponses dépendent de la formulation : suis donc [Rédiger les énoncés](../prompts/conditional-prompts.md#writing-statements).

## Guides associés

- [Créer des agents personnalisés](../agents/custom-agents.md)
- [Prompts conditionnels](../prompts/conditional-prompts.md)
- [Chats de groupe](../chats/group-chats.md)
- [Configuration de Sidecar](local-model.md)
- [Se connecter à un fournisseur d'IA](connecting-to-a-provider.md)
