# Outils personnalisés et appel de fonctions

Un outil personnalisé (aussi appelé fonction) permet à l'IA d'exécuter une petite action pendant un chat. L'action peut renvoyer un texte fixe, appeler une adresse web ou exécuter un court script sur le serveur. Utilises-en un quand tu veux que l'IA cherche une information ou fasse un calcul au lieu de deviner.

L'appel de fonctions, c'est quand l'IA demande à l'application d'exécuter une action, puis utilise le résultat dans sa réponse. Marinara fournit déjà des outils intégrés, comme les jets de dés, la recherche dans les lorebooks et la mise à jour de l'état du jeu. Tes outils personnalisés fonctionnent à côté d'eux. Un outil personnalisé n'est pas rattaché à une fiche de personnage. Tu l'actives pour un chat, ou tu le rattaches à un agent (une aide qui tourne en parallèle de ton chat).

> **Remarque :** les outils exigent une connexion qui les prend en charge. Les connexions par abonnement Claude et Grok ignorent les définitions d'outils : **Réglages du chat** affiche donc un avis et désactive les contrôles des outils pour elles. Les commandes textuelles et les balises de dés fonctionnent toujours.

## Créer un outil

Avant de commencer : tes outils se trouvent sur la page **Outils personnalisés**. Ouvre **Bibliothèque → Outils personnalisés**. Elle affiche tes outils à gauche et permet de modifier l'outil sélectionné à droite. Tu peux aussi créer un outil depuis un chat avec **Réglages du chat → Appel de fonctions → Ajouter des fonctions → Nouvelle fonction personnalisée**. Dans la disposition classique, les outils se trouvent dans la section **Functions** (fonctions, icône de clé à molette) du panneau **Presets**. Si tu ouvres Marinara depuis un autre appareil, enregistre d'abord le secret d'administration dans **Settings → Advanced → Security** (Paramètres → Avancé → Sécurité). Il doit correspondre au `ADMIN_SECRET` du serveur ; consulte la [Référence de configuration du serveur](../CONFIGURATION.md).

Pour un premier essai, choisis **Résultat fixe** : il n'a besoin de rien d'autre.

<a id="creating-a-tool"></a>

1. Ouvre **Library → Custom tools** et clique sur **New tool** (nouvel outil). Un éditeur d'outil vierge s'ouvre.
2. Saisis un nom en minuscules et en snake_case, comme `check_weather`. C'est exactement ce nom que l'IA appelle. Il commence par une lettre minuscule, puis n'emploie que des lettres minuscules, des chiffres et des tirets bas.
3. Remplis **Description** (description). Rédige-la comme une consigne adressée à l'IA, car c'est ce texte qu'elle lit pour décider quand appeler l'outil. Exemple : `Get the current weather for a city the user names.`
4. Ajoute les paramètres dont l'outil a besoin (voir [Ajouter des paramètres](#add-parameters)).
5. Choisis un type dans le menu déroulant **Type d'exécution** : **Résultat fixe**, **Webhook** ou **Script**. La description du type s'affiche sous le menu déroulant.
6. Remplis le champ correspondant à ce type (voir [Choisir un type d'exécution](#choose-an-execution-type)).
7. Clique sur **Save** (enregistrer). Un **Saved** vert s'affiche brièvement près du bouton.

Règles pour les noms et les descriptions :

- Le nom compte de 1 à 100 caractères. La description compte de 1 à 500 caractères.
- Deux outils ne peuvent pas porter le même nom, et un outil ne peut pas utiliser un nom intégré comme `roll_dice`, `update_game_state`, `set_expression`, `trigger_event`, `search_lorebook`, `web_search`, `web_fetch` ou `update_about_me`. Un conflit affiche un message comme `"your_name" is a reserved built-in tool name.`
- Si tu quittes l'éditeur avec des modifications non enregistrées, une bannière propose **Keep editing** (continuer à modifier), **Discard** (abandonner) ou **Save & close** (enregistrer et fermer).

## Gérer tes outils

Sur la page **Custom tools**, chaque outil de la liste affiche son nom, son type et son nombre de paramètres, avec un interrupteur marche/arrêt. Clique sur un outil pour le modifier.

- **Import** (importer), au-dessus de la liste, charge des outils depuis un fichier `.zip` ou `.json`. Les outils Webhook et Script sont importés désactivés pour que tu puisses les vérifier avant de les activer.
- **Export all** (tout exporter) enregistre tous les outils dans `marinara-functions.zip`. Si une adresse de webhook est incluse, Marinara t'avertit d'abord, car elle peut contenir une clé.
- Le bouton **⋯** d'un outil, ou un clic droit dessus, propose **Export** (exporter), **Select** (sélectionner) et **Delete** (supprimer).
- **Select**, au-dessus de la liste, te permet de choisir plusieurs outils, puis de les **Export** ou de les **Delete** depuis la barre sous la liste.

Dans la disposition classique, l'en-tête **Outils** comporte **Créer une fonction**, **Importer des fonctions depuis un ZIP ou un JSON** et **Exporter les fonctions en ZIP**, et chaque ligne propose **Modifier la fonction** et **Supprimer l'outil**.

<a id="add-parameters"></a>

## Ajouter des paramètres

Les paramètres sont les valeurs d'entrée que l'IA envoie quand elle appelle ton outil. Chacun a un nom, un type, un indicateur d'obligation et une description.

1. Dans le groupe **Paramètres**, clique sur **Ajouter un paramètre**.
2. Saisis un nom, comme `city`.
3. Choisis un type : `string`, `number`, `boolean`, `array` ou `object`.
4. Active **Required** (obligatoire) si l'IA doit toujours envoyer cette valeur.
5. Rédige une description qui indique à l'IA ce que représente la valeur, comme `The city name to look up, such as Tokyo.`
6. Facultatif : pour un paramètre `string` ou `number`, indique les valeurs que l'IA peut envoyer dans **Valeurs autorisées**. Saisis-les en les séparant par des virgules, comme `celsius, fahrenheit`, puis appuie sur Enter. Laisse ce champ vide pour accepter n'importe quelle valeur.

L'IA voit la liste quand elle appelle l'outil. Si elle envoie une autre valeur, Marinara refuse l'appel et lui indique les valeurs autorisées pour qu'elle puisse réessayer. Les majuscules comptent : `Celsius` n'est pas `celsius`. Pour retirer une valeur, clique sur le **×** à côté. Changer le type efface la liste.

> **Remarque :** les modèles Gemini ne peuvent pas lire une liste de nombres. Écris aussi les nombres dans la description, pour que l'IA les connaisse avant son premier appel.

Ajoute d'autres lignes avec **Ajouter un paramètre**, ou supprime une ligne avec son bouton moins. Une ligne dont le nom est vide est écartée à l'enregistrement.

Si l'IA ne semble jamais appeler un outil importé, ses paramètres sont peut-être invalides : l'application ignore alors l'outil sans te prévenir. Supprime les paramètres et ajoute-les de nouveau à la main.

<a id="choose-an-execution-type"></a>

## Choisir un type d'exécution

### Résultat fixe

Un outil **Résultat fixe** renvoie le même texte à chaque fois. Il n'a besoin d'aucun service extérieur. Sa description indique **Renvoie une chaîne fixe à chaque appel.**

Le seul champ est **Résultat fixe**, une zone de texte multiligne. Si tu le laisses vide, l'outil renvoie `OK`.

Exemple : un outil nommé `store_hours`, sans paramètre, avec ce **Résultat fixe** :

```text
We are open Monday to Friday, 9am to 5pm. We are closed on weekends.
```

Quand l'IA appelle `store_hours`, elle reçoit ce texte avec le nom de l'outil et les arguments qu'elle a envoyés, et peut annoncer tes horaires à l'utilisateur.

### Webhook

Un outil **Webhook** envoie l'appel à une adresse web et renvoie la réponse de ce service à l'IA. Un webhook est une adresse qui accepte des données et en renvoie. Sa description indique **Sends a POST request to an external URL.**

Le seul champ est **Webhook URL** (URL du webhook). L'application envoie une requête POST, une façon d'envoyer des données à un service web. Le corps est du JSON, un format texte pour les données structurées, de cette forme :

```json
{ "tool": "your_tool_name", "arguments": { ... } }
```

Si tu actives **Include hidden chat context** (inclure le contexte caché du chat), le corps contient aussi une valeur `context`. Le service répond en JSON ou en texte brut, et cette réponse est transmise à l'IA.

Une adresse de webhook contient souvent un jeton secret : après l'enregistrement, **URL du webhook** affiche donc des points à la place de l'adresse. Laisse les points pour garder l'adresse enregistrée, ou remplace-les par une nouvelle.

Exemple : un outil nommé `check_weather` avec un paramètre obligatoire de type chaîne, `city`, et cette **Webhook URL** :

```text
https://api.example.com/weather
```

Quand l'IA l'appelle avec `city` réglé sur Tokyo, ton service consulte la météo et répond, et l'IA utilise la réponse dans son message.

Limites :

- La réponse est plafonnée à 512 Ko.
- Chaque appel a un délai maximal. Par défaut, 60 secondes (`CUSTOM_TOOL_TIMEOUT_MS`).
- Par défaut, seules les adresses en `https://` sont autorisées. Les adresses privées et locales, comme `localhost` ou une adresse de réseau domestique, sont bloquées tant qu'un administrateur du serveur ne les autorise pas. Consulte la [Référence de configuration du serveur](../CONFIGURATION.md).
- Si l'appel échoue ou expire, l'IA reçoit un résultat d'erreur et le chat continue.

Si ça n'a pas marché : vérifie que l'adresse commence par `https://` et qu'elle est joignable. Une adresse locale reste bloquée tant que l'administrateur ne l'autorise pas. Un service lent peut atteindre la limite de 60 secondes.

### Script

Un outil **Script** exécute un court morceau de JavaScript sur le serveur et en renvoie le résultat. JavaScript est un langage de programmation courant. Sa description indique **Runs a JavaScript expression server-side.**

Les outils de type script sont désactivés par défaut. Si ton serveur ne les a pas activés, **Script** est grisé dans le menu déroulant **Type d'exécution**, et un bandeau ambré indique **Les outils Script sont désactivés sur ce serveur.** Pour les activer, l'administrateur du serveur ajoute cette ligne au fichier `.env` du serveur. Marinara prend le changement en compte tout seul : aucun redémarrage n'est nécessaire (voir [Interrupteurs de fonctionnalités](../settings/features.md#server-switches-in-env)) ; recharge ensuite la page.

```text
CUSTOM_TOOL_SCRIPT_ENABLED=true
```

Quand l'application mobile fait tourner Marinara sur le téléphone lui-même, active plutôt **Run custom script tools** (exécuter les outils de script personnalisés) dans **Settings → Advanced → Custom script tools** (Paramètres → Avancé → Outils de script personnalisés). Le changement s'applique aussitôt.

Le seul champ est **Corps du script**. Le script lit `args` (les valeurs envoyées par l'IA) et doit faire un `return` d'un résultat. `JSON`, `Math` et `Date` sont disponibles.

Exemple : un outil nommé `add_numbers` avec deux paramètres numériques obligatoires, `x` et `y`, et ce **Corps du script** :

```js
const result = args.x + args.y;
return { sum: result };
```

Quand l'IA l'appelle avec `x` réglé sur 2 et `y` sur 3, l'outil renvoie une somme de 5. Si le script lève une erreur, l'IA reçoit un résultat d'erreur.

Pour suivre ce que fait un script, écris dans sa console avec `console.log`, `console.info`, `console.debug`, `console.warn` ou `console.error` :

```js
console.log("Adding", args);
```

L'IA ne voit jamais cette sortie. Tu la retrouves à deux endroits :

- Dans le log du serveur, avec le nom de l'outil. `console.warn` et `console.error` produisent un avertissement, que le log affiche par défaut. Les trois autres n'apparaissent qu'au niveau `debug`. Voir [Niveaux de journalisation](../CONFIGURATION.md#logging-levels).
- Avec l'erreur dans les **Échecs récents** de l'outil, si l'appel a échoué. Voir [Suivre le fonctionnement d'un outil dans tes chats](#see-how-a-tool-does-in-your-chats).

Marinara conserve les 20 premières entrées de chaque appel et jusqu'à 512 caractères par entrée, même quand le script lève une erreur ou atteint sa limite de durée. `args` et `context` peuvent contenir du texte de ton chat : vérifie donc le log avant de le partager.

Un script exécute du vrai code sur ton serveur, dans un bac à sable (un espace cloisonné qui limite ce que le code peut faire) :

- Aucun accès réseau et aucun accès aux fichiers.
- Aucun accès aux variables d'environnement ni aux secrets du serveur.
- Un délai maximal. Par défaut, 60 secondes.

Le bac à sable n'est pas une isolation complète au niveau du système d'exploitation. Quelqu'un qui peut créer des outils reste capable d'écrire un script qui gaspille le processeur ou la mémoire. N'active les outils de type script que sur des serveurs de confiance, et sois prudent avec les scripts écrits par d'autres personnes.

Si ça n'a pas marché : quand **Script** est grisé, demande à l'administrateur de définir `CUSTOM_TOOL_SCRIPT_ENABLED=true`, puis recharge la page. Quand Marinara tourne sur ton téléphone, active plutôt **Run custom script tools**.

### Inclure le contexte caché du chat

Les outils **Webhook** et **Script** peuvent recevoir des données de chat supplémentaires que l'IA ne voit pas comme des entrées d'outil. Active **Include hidden chat context** dans l'éditeur d'outil (désactivé par défaut). Ton outil reçoit alors une valeur `context` qui peut contenir :

- le mode du chat
- le nom du persona actif et les noms des personnages
- les variables de chat enregistrées
- en Game Mode, l'état du jeu

Un outil peut ainsi personnaliser son résultat sans que l'IA ait à transmettre toutes ces données.

## Activer les outils dans un chat

Créer un outil ne suffit pas à ce que l'IA s'en serve. Tu dois aussi activer l'usage des outils pour le chat.

1. Ouvre un chat, puis **Réglages du chat**.
2. Ouvre la section **Appel de fonctions** (icône de clé à molette).
3. Active **Autoriser le modèle à utiliser des outils**. Sa description indique **Autoriser l'IA à appeler des fonctions (lancers de dés, état du jeu, etc.)**. Il est désactivé par défaut dans un nouveau chat.
4. Vérifie que ça marche : pose à l'IA une question à laquelle ton outil répond, comme "What are your store hours?" pour l'exemple `store_hours`. La réponse devrait utiliser le texte de l'outil.

Quand **Autoriser le modèle à utiliser des outils** est activé et qu'aucun outil n'est ajouté en dessous, le chat peut utiliser tous les outils activés globalement qu'il prend en charge : les outils intégrés, plus chaque outil personnalisé dont l'interrupteur est activé dans **Bibliothèque → Outils personnalisés**. Les chats Game exigent aussi **Laisser le GM rechercher dans le lore** pour `search_lorebook`.

> **Note :** Certains outils intégrés restent désactivés tant que tu ne les coches pas, même avec **Autoriser le modèle à utiliser des outils** activé. C'est le cas de `web_fetch`, car il laisse l'IA choisir l'adresse web à lire. Les outils Spotify fonctionnent de la même façon.

Pour limiter un chat à une sélection :

1. Clique sur **Ajouter des fonctions**. Un sélecteur s'ouvre, avec un champ de recherche qui ne compare que les noms d'outils.
2. Coche les outils voulus. La liste mélange outils intégrés et outils personnalisés.
3. Clique sur **Ajouter la sélection**.

Dès que tu ajoutes des outils, seuls ceux-là fonctionnent dans ce chat. **Nouvelle fonction personnalisée**, le bouton sous **Ajouter des fonctions**, ouvre l'éditeur d'outils pour un nouvel outil.

Les chats Game peuvent utiliser une connexion séparée pour planifier les outils. Consulte [Planification facultative des outils et recherches dans le lore](../game/getting-started.md#optional-tool-planning-and-lore-searches) pour connaître son coût et son fonctionnement.

Si ça n'a pas marché : vérifie que **Autoriser le modèle à utiliser des outils** est activé, que l'outil figure dans la liste du chat si tu as ajouté des outils précis, et que l'interrupteur de l'outil est activé dans **Bibliothèque → Outils personnalisés**. Une **Description** plus claire et des descriptions de paramètres plus claires aident l'IA à décider quand l'appeler.

## Rattacher des outils à un agent

Tu peux aussi confier un outil à un agent plutôt qu'à un chat.

1. Ouvre **Library → Agents** (Bibliothèque → Agents) et ouvre un agent.
2. Ouvre son groupe **Outils / appels de fonctions**.
3. Active les outils que cet agent peut utiliser.

Tu dois quand même activer **Autoriser le modèle à utiliser des outils** dans la section **Appel de fonctions** du chat. Le pied de page de l'éditeur d'agent te le rappelle. Pour les agents en général, consulte [Créer des agents personnalisés](../agents/custom-agents.md).

<a id="see-how-a-tool-does-in-your-chats"></a>

## Suivre le fonctionnement d'un outil dans tes chats

Marinara peut compter combien de fois l'IA appelle chaque outil personnalisé et combien d'appels échouent. Sers-t'en pour savoir si l'IA envoie de mauvaises valeurs ou si l'outil lui-même fonctionne mal.

1. Va dans **Paramètres → Avancé → Lorebooks** et active **Statistiques des lorebooks et des outils**. Ce réglage est désactivé par défaut, et seuls les appels faits quand il est activé sont comptés.
2. Utilise l'outil dans un chat ou via un agent.
3. Ouvre **Bibliothèque → Outils personnalisés** et clique sur l'outil. Le groupe **Utilisation** en bas de l'éditeur affiche **Appels**, **Appels en échec** et **Dernier appel**.

**Échecs récents** liste les cinq dernières erreurs, de la plus récente à la plus ancienne. Chaque erreur indique son heure et les arguments, c'est-à-dire les valeurs envoyées par l'IA. Les arguments longs sont coupés. Si un script a écrit dans sa console avant d'échouer, clique sur **Sortie de la console** pour la lire. Dans la liste des outils, chaque outil avec des appels en échec le signale en rouge, par exemple **Appels en échec : 2 sur 9**.

Une erreur qui commence par `Invalid arguments` signifie que l'IA a envoyé de mauvaises valeurs : l'outil ne s'est donc pas exécuté. Décris les paramètres plus clairement, ou désactive **Obligatoire** pour une valeur dont l'outil peut se passer. Clique ensuite sur **Effacer les statistiques** pour remettre les compteurs à zéro.

Supprimer un outil supprime ses statistiques. Un outil exporté ne les inclut pas.

Le log du serveur reçoit aussi un avertissement pour chaque appel en échec, même quand l'interrupteur est désactivé. L'avertissement indique le nom de l'outil, son type et l'erreur, mais jamais l'adresse d'un webhook. Les arguments n'apparaissent dans le log qu'au niveau `debug`. Voir [Niveaux de journalisation](../CONFIGURATION.md#logging-levels).

## Exporter et importer des outils

- Pour exporter un outil, ouvre-le et choisis **Exporter** dans le menu **⋯** en haut de l'éditeur, ou choisis **Exporter** dans le menu **⋯** de l'outil dans la liste. Cela enregistre un fichier `.json`.
- Pour exporter tous les outils, clique sur **Tout exporter** au-dessus de la liste.
- Pour importer, clique sur **Importer** au-dessus de la liste et choisis un fichier `.json` ou `.zip`. Un message indique combien d'outils ont été importés.

Dans la disposition classique, ces commandes sont **Exporter l'outil**, **Exporter les fonctions en ZIP** et **Importer des fonctions depuis un ZIP ou un JSON**.

Un export omet chaque **URL du webhook** enregistrée. Après avoir importé un outil webhook, saisis à nouveau son adresse.

Les outils de type webhook et script importés sont toujours enregistrés désactivés, avec **Include hidden chat context** désactivé, même si le fichier demande l'un ou l'autre. Marinara affiche ensuite le type, l'adresse du webhook et les permissions demandées par le fichier. Ouvre chaque outil importé, examine-le, et ne l'active que si tu lui fais confiance. Les outils statiques conservent l'état marche/arrêt qu'ils avaient à l'import.

Un import ignore tout outil dont le nom entre en conflit avec un outil existant ou intégré. Les packages d'agents n'embarquent pas les outils personnalisés : exporte-les et examine-les séparément, puis rattache-les après avoir importé l'agent.

## Guides associés

- [Créer des agents personnalisés](../agents/custom-agents.md)
- [Intégration Home Assistant](../integrations/home-assistant.md)
- [Référence de configuration du serveur](../CONFIGURATION.md)
