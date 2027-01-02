# Paramètres de génération

Les paramètres de génération sont les réglages qui pilotent la façon dont le modèle rédige chaque réponse, comme **Température** (température) et **Tokens de sortie maximum** (nombre maximal de tokens en sortie). Les presets (des modèles de prompt enregistrés) et les connexions fournissent les valeurs par défaut, et la section **Paramètres avancés** (paramètres avancés) de **Réglages du chat** les remplace pour un chat. Les valeurs par défaut conviennent bien au chat courant et au roleplay : ne modifie ces réglages que pour corriger un problème précis.

## Où les trouver

| Quoi | Où |
| --- | --- |
| Les valeurs de départ d'un preset | **Presets**, ouvre un preset, onglet **Parameters** (paramètres) |
| Les valeurs enregistrées sur un modèle | **Bibliothèque → Connexions**, ouvre le modèle, **Paramètres de chat par défaut** sous **Paramètres**, puis active **Utiliser des valeurs par défaut personnalisées pour cette connexion** |
| Les remplacements pour un chat | **Réglages du chat**, section **Paramètres avancés** |

Les presets ne fixent pas de limites de tokens de contexte ou de sortie. Règle la fenêtre de contexte dans **Connections**, et les limites de sortie dans **Connections** ou **Paramètres avancés**. Les anciens fichiers de preset se chargent toujours, mais leurs limites de tokens enregistrées sont ignorées. Le **Marinara's Universal Preset** intégré ne fournit aucun paramètre de génération.

Pour remplacer les paramètres d'un chat :

1. Ouvre le chat.
2. Ouvre **Réglages du chat**.
3. Repère la section **Paramètres avancés** et clique dessus pour la déplier. Sur téléphone ou tablette, touche **Tous les réglages**, puis **Paramètres avancés**, qui s'ouvre dans sa propre page.
4. Repère le paramètre, par exemple **Temperature**, et saisis une nouvelle valeur.
5. Vérifie le petit interrupteur à côté de son nom. S'il est désactivé, active-le. Un paramètre dont l'interrupteur est désactivé n'est pas envoyé : ta modification n'a donc aucun effet (voir [L'interrupteur Send](#the-send-switch)).

Le **?** à côté du titre de la section l'explique : les modifications ne s'appliquent qu'à ce chat, la ligne **Utilisé** sous chaque paramètre affiche la valeur qui l'emporte (voir [Comment les valeurs par défaut se superposent et se remplacent](#how-defaults-layer-and-override)), et les paramètres numériques supplémentaires comme Top A s'ajoutent sous **Paramètres**, puis **Avancé**, puis **Paramètres de requête personnalisés** (voir [Paramètres de requête personnalisés](#custom-request-parameters)). Les réglages que le modèle du chat n'utilise pas sont masqués (voir [Certains modèles ignorent certains paramètres](#some-models-ignore-some-parameters)). **Paramètres avancés** est disponible dans les chats Conversation, Roleplay et Game Mode.

## Chaque paramètre en langage clair

Chaque paramètre numérique a un champ de saisie et, sauf **Min P**, un interrupteur Send (voir plus bas).

| Paramètre | Ce qu'il fait | Plage |
| --- | --- | --- |
| **Temperature** | Le hasard. Plus la valeur est basse, plus la réponse est ciblée et prévisible. Plus elle est haute, plus la réponse est créative. Une valeur proche de 1 est un juste milieu courant. | 0 à 2 |
| **Tokens de sortie maximum** | La réponse la plus longue à demander au modèle pour un tour. Les tokens sont de petits morceaux de texte. Augmente cette valeur si les réponses sont coupées. Le **Nombre maximal de tokens en sortie (plafond)** propre au modèle, dans la section Modèle de sa page, la plafonne. | Pas de limite supérieure fixe |
| **Top P** | Le modèle ne puise que parmi les mots les plus probables dont la probabilité cumulée atteint cette valeur. Avec 1, il envisage tout. | 0 à 1 |
| **Top K** | Limite le modèle aux quelques mots les plus probables à chaque étape. 0 désactive cette limite. Beaucoup de services l'ignorent. | 0 à 500 |
| **Min P** | Écarte les mots dont la probabilité est inférieure à cette proportion de celle du mot le plus probable. 0 le désactive. Envoyé seulement au modèle intégré et aux points d'accès personnalisés comme llama.cpp ou KoboldCpp. | 0 à 1 |
| **Pénalité de fréquence** | Pénalise les mots d'autant plus qu'ils sont déjà apparus souvent. Les valeurs positives réduisent les répétitions de mots. | -2 à 2 |
| **Pénalité de présence** | Pénalise les mots déjà apparus, ne serait-ce qu'une fois. Les valeurs positives poussent vers de nouveaux sujets. | -2 à 2 |

**Pénalité de fréquence** et **Pénalité de présence** sont les pénalités de répétition.

**Effort de raisonnement** indique à un modèle capable de réflexion, c'est-à-dire un modèle qui décortique d'abord le problème par étapes cachées, à quel point raisonner avant de répondre. Les choix sont **Désactivé**, **Faible**, **Moyen**, **Élevé**, **Très élevé** et **Maximum**. Gemini Helium propose aussi **Minimal**. Si le modèle n'accepte pas ton niveau, Marinara envoie le niveau accepté le plus proche. Une fois un modèle choisi, les boutons portent le nom du niveau que reçoit ce modèle : **Maximum** peut donc s'afficher sous la forme **Max**, **Très élevé** ou **Élevé**. OpenRouter, NanoGPT et Mistral indiquent les niveaux de chaque modèle dans leur liste de modèles, et les boutons suivent cette liste.

- Quand l'interrupteur Send est activé, **Off** demande au service de désactiver la réflexion, si le modèle est réputé le prendre en charge. Certains modèles ne peuvent pas désactiver la réflexion et peuvent quand même renvoyer du raisonnement. Choisis un modèle sans raisonnement quand la réflexion doit être absente.
- Quand l'interrupteur Send est désactivé, aucune préférence de raisonnement n'est envoyée, et le service applique son propre comportement par défaut.

Certains modèles réfléchissent toujours, comme Mistral 5, Kimi K3 et MiniMax M4. Ils n'ont pas de bouton **Désactivé**, et Marinara envoie **Faible** pour un **Désactivé** enregistré auparavant. Leurs **Température** et **Top P** sont fixes : le panneau les omet donc tous les deux. MiniMax M4 réfléchit au niveau **Max** quand il ne reçoit aucun niveau.

**Verbosity** (verbosité) règle la longueur et le niveau de détail des réponses : **None**, **Low**, **Medium** ou **High**. Seuls certains modèles s'en servent.

## Conseils de réglage

Change un seul réglage à la fois, pour repérer ce qui a aidé. Ce sont des règles empiriques, et les modèles diffèrent.

| Problème | Essaie |
| --- | --- |
| Les réponses semblent rigides ou répétitives | Monte un peu **Temperature**, entre 1,1 et 1,3. |
| Les réponses partent dans tous les sens ou hors sujet | Baisse **Temperature**, entre 0,7 et 0,9. |
| Les réponses sont coupées | Augmente **Tokens de sortie maximum**. |
| Un personnage répète les mêmes tournures | Monte un peu **Pénalité de fréquence** ou **Pénalité de présence**, entre 0,3 et 0,6. |

Pour voir quels paramètres ont été envoyés pour un message, utilise **Voir le prompt**. Pour une réponse d'un service de complétion de chat (serveurs compatibles OpenAI, OpenAI, OpenRouter et similaires), son en-tête liste chaque réglage de la requête sous sa clé de requête, et **Copier le JSON de la requête** copie le corps complet de la requête tel qu'il a été envoyé. Pour les autres services, il affiche le modèle, la température, le maximum de tokens, l'effort de raisonnement et d'autres détails.

<a id="the-send-switch"></a>

## L'interrupteur Send

Chaque paramètre numérique sauf **Min P**, ainsi que **Reasoning effort** et **Verbosity**, a un petit interrupteur à côté de son nom. Il n'a pas d'étiquette. Passe le pointeur dessus pour lire "This parameter is sent to the model" ou "This parameter is not sent to the model."

- Activé : Marinara inclut le paramètre dans la requête.
- Désactivé : Marinara l'omet, et le service applique sa propre valeur par défaut. Ce n'est pas la même chose qu'une valeur comme 0 ou 1, qui dit encore au service quoi utiliser. **Min P** n'a pas d'interrupteur : 0 n'envoie rien, et toute valeur supérieure est envoyée aux services qui l'acceptent (voir le tableau ci-dessus).

Sers-t'en quand un service indique que deux réglages ne peuvent pas être utilisés ensemble (désactive l'un des deux), ou quand une erreur signale qu'un paramètre n'est pas accepté (désactive-le) ou qu'il est obligatoire (active-le).

Tant qu'un interrupteur n'a pas été modifié, un chat suit ceux de sa connexion et de son preset. Un nombre défini dans les **Paramètres avancés** propres au chat (Température, Tokens de sortie maximum, Top P, Top K, Min P, Pénalité de fréquence, Pénalité de présence) est envoyé même si l'interrupteur correspondant du modèle est désactivé, et reste envoyé quand tu passes le chat à un autre modèle. Pour arrêter de l'envoyer, désactive son interrupteur dans le chat. Un compte sans valeurs par défaut enregistrées envoie tous les réglages acceptés par son modèle : **Température**, **Top P**, **Tokens de sortie maximum** et **Effort de raisonnement**, plus **Top K**, **Min P**, **Fréquence** et **Présence** quand ils ne valent pas 0. Activer **Utiliser des valeurs par défaut personnalisées pour cette connexion** sur un modèle sans valeurs par défaut enregistrées initialise chaque réglage tel qu'il est envoyé actuellement : son interrupteur Send activé avec la valeur utilisée, ou désactivé. L'activer ne change donc rien à ce qui est envoyé tant que tu ne modifies pas un réglage.

La ligne **Utilisé** ("Utilisé : 0,95 · du preset") suit ce qui est vraiment envoyé et indique d'où vient la valeur : du preset, de la connexion, de ce chat ou de la valeur par défaut intégrée. Elle apparaît sur tous les appareils, y compris les pages Réglages du chat sur téléphone ou tablette. Par exemple, un point d'accès personnalisé sur ton propre serveur ne reçoit un niveau d'effort de raisonnement que pour quelques familles de modèles : pour les autres modèles, elle indique donc **non envoyé** (**Désactivé** est quand même envoyé, voir [Connecter un modèle local ou auto-hébergé](../connections/local-self-hosted.md#thinking-models)).

## Valeurs par défaut

Ce sont les valeurs affichées par l'éditeur, pas toujours celles qui sont envoyées. Sans preset, la génération démarre à 4 096 tokens de sortie avant les remplacements du modèle et du chat. La ligne **Utilisé** affiche la valeur retenue. La colonne "Envoyé" ci-dessous concerne un compte sans valeurs par défaut enregistrées (voir [L'interrupteur Send](#the-send-switch)).

| Paramètre | Valeur de départ | Envoyé |
| --- | --- | --- |
| Température | 1 | Oui |
| Tokens de sortie maximum | 4 096, aussi sur la page de configuration Roleplay et dans les **Paramètres de chat par défaut** du modèle | Oui : 4 096, sauf si un modèle ou un chat enregistre une autre valeur |
| Top P | 1 | Oui |
| Top K | 0 (désactivé) | Seulement si différent de 0 |
| Min P | 0 (désactivé) | Seulement si différent de 0, et seulement au modèle intégré et aux points d'accès personnalisés |
| Min P | 0 (désactivé) | Non ; une valeur supérieure à 0 est envoyée là où Min P est pris en charge |
| Fréquence | 0 | Seulement si différente de 0 |
| Présence | 0 | Seulement si différente de 0 |
| Effort de raisonnement | Maximum, affiché comme le niveau le plus élevé accepté par le modèle (souvent **Élevé**) | Quand le modèle l'accepte |
| Verbosité | Élevée | Quand le modèle l'accepte. Un point d'accès personnalisé ou auto-hébergé ne le reçoit que pour un identifiant de modèle GPT-5 ou GPT-6 |

Une valeur reste affichée dans le champ quand son interrupteur Send est désactivé. Elle n'est pas envoyée tant que tu n'actives pas l'interrupteur.

## Préremplissages et balises de réflexion

**Assistant prefill** (préremplissage de la réponse) est un texte facultatif ajouté au tout début de la réponse de l'IA. Laisse-le vide, sauf si un modèle le prend en charge.

- C'est la dernière chose envoyée, après ton message et toutes les instructions qui le suivent.
- Si le chat se termine sur une réponse de l'IA et que **Post-traitement des messages** vaut **Merge same-role messages** (fusionner les messages de même rôle), le préremplissage est ajouté à la fin de cette réponse.
- Certains modèles refusent un prompt qui se termine sur les propres mots de l'IA, dont **Claude (Subscription)** avec n'importe quel modèle. Pour eux, Marinara ajoute plutôt le préremplissage au début de la dernière réponse de l'IA : la nouvelle réponse ne commence donc pas par lui.
- Dans un chat qui n'a encore aucune réponse de l'IA, le préremplissage est envoyé à la fin, en tant que message de ta part.

**Pré-remplissage du raisonnement de l'assistant** est un texte caché facultatif ajouté au tout début du raisonnement de l'IA, avant la réponse visible. Ne l'utilise qu'avec les modèles qui prennent en charge un préremplissage de raisonnement distinct, comme Kimi K3. Il peut s'utiliser avec **Pré-remplissage de l'assistant**.

**Balises de réflexion** indiquent à Marinara comment un modèle délimite son raisonnement caché dans le texte brut, pour qu'il puisse masquer ce raisonnement derrière **View model thoughts** (voir les pensées du modèle). Écris une encapsulation par ligne, avec un emplacement au milieu pour le texte caché. Les encapsulations courantes, comme think, thinking, thought, pipe, channel et les paires de crochets, sont déjà reconnues. Tu n'en as besoin que pour une encapsulation inhabituelle.

## Paramètres personnalisés

**Custom parameters** (paramètres personnalisés) permet d'ajouter des réglages bruts pour lesquels Marinara n'a pas de champ. Saisis un objet JSON, et Marinara le fusionne dans la requête.

- Enregistrés comme valeurs par défaut de la connexion, ils partent avec chaque génération de texte qui utilise cette connexion : Conversation, Roleplay, Game, Noodle, résumés, agents et packages d'agents installés. Cela comprend les points d'accès personnalisés sur ta propre machine.
- Les paramètres personnalisés propres à un chat s'ajoutent pour ce chat et l'emportent sur les clés identiques de la connexion.
- Une clé erronée peut faire rejeter la requête par le service. Utilise `true`, `false` et `null` en minuscules. Laisse ce champ vide, sauf si le guide d'un service te demande d'ajouter une clé.

<a id="custom-request-parameters"></a>

## Paramètres de requête personnalisés

**Paramètres → Avancé → Paramètres de requête personnalisés** ajoute des réglages numériques pour lesquels Marinara n'a pas de champ, comme Top A ou une graine. Chacun a un **Nom**, une **Clé de requête** (la clé exacte attendue par le service, comme `top_a`), une **Valeur minimale**, une **Valeur maximale** et une infobulle facultative. Une fois ajouté, il apparaît dans les **Paramètres avancés** de chaque chat et dans les **Paramètres de chat par défaut** de chaque modèle, avec un interrupteur Send désactivé au départ. Les clés que Marinara envoie déjà lui-même, comme `temperature` ou `stop`, ne peuvent pas être ajoutées.

Un point d'accès personnalisé, ainsi qu'un serveur sur ton ordinateur ou ton réseau, affiche aussi **Échantillonneurs pour ton propre serveur** : pénalité de répétition et portée, DRY, XTC, Typical P, Mirostat et facteur de lissage, chacun désactivé jusqu'à ce que tu l'actives. Voir [Quels échantillonneurs parviennent à quel serveur](../connections/local-self-hosted.md#which-samplers-reach-which-server) pour leurs clés de requête.

## Séquences d'arrêt

**Séquences d'arrêt** dans **Paramètres avancés** termine la réponse dès que le modèle écrit l'une d'elles. Écris-en une par ligne, et `\n` pour un saut de ligne : `\nUser:` arrête avant une nouvelle ligne qui commence par "User:". Les séquences d'arrêt d'un preset s'appliquent jusqu'à ce qu'un chat ou une connexion définisse les siennes. Les agents ne les utilisent pas.

## Niveau de service

**Niveau de service** n'apparaît que si la connexion du chat utilise OpenRouter ou NanoGPT. Il choisit la façon dont le service achemine ta requête. **Default** n'envoie aucun niveau. **Flex** peut coûter moins cher et être plus lent. **Priority** peut aller plus vite et coûter davantage.

## Enregistrer comme valeur par défaut de la connexion

Tout en bas de **Paramètres avancés**, **Enregistrer comme valeur par défaut de la connexion** enregistre tes valeurs actuelles sur la connexion. Les nouveaux chats qui utilisent cette connexion partent ensuite de ces valeurs. Le bouton n'apparaît que si le chat a son propre modèle sur une connexion normale et enregistrée. Il est masqué quand le chat utilise **Comme Principal** (définis plutôt les valeurs par défaut sur le modèle Principal dans **Connexions**), pour le pool aléatoire et pour le modèle intégré.

**Réinitialiser les valeurs par défaut** efface toutes les modifications propres au chat et rétablit ses réglages hérités. Les interrupteurs Send hérités suivent la connexion sélectionnée. Un interrupteur Send que tu as modifié toi-même reste un remplacement propre au chat jusqu'à ce que tu le réinitialises.

<a id="how-defaults-layer-and-override"></a>

## Superposition et priorité des valeurs par défaut

Marinara détermine chaque paramètre en suivant cette liste. Les éléments plus bas l'emportent sur ceux du dessus.

1. Les **Parameters** du preset, ou les valeurs par défaut intégrées si aucun preset n'est utilisé. La sortie commence à 4 096 tokens, car les presets ne peuvent pas fixer de limites de sortie. En Roleplay, le preset imposé par une connexion l'emporte sur le preset sélectionné dans le chat.
2. Les **Paramètres de chat par défaut** du modèle.
3. Les **Paramètres avancés** de ce chat.
4. Les limites de sortie. Game Mode applique la limite de sortie connue du modèle, et le **Nombre maximal de tokens en sortie (plafond)** de la connexion plafonne les requêtes dans tous les modes. Le contexte disponible peut encore réduire le budget.

La ligne **Utilisé** à côté d'un paramètre affiche la valeur utilisée et la couche d'où elle vient, par exemple **Utilisé : 16384 · ce chat**, ou **Utilisé : 4096 · plafond de tokens de sortie** quand un plafond du modèle s'applique. Un interrupteur Send désactivé affiche **non envoyé**. Quand la connexion définit un nombre maximal de tokens de sortie inférieur à la valeur du champ, la ligne affiche **Limité par la connexion (400)**, avec la valeur de la connexion. Top K, Min P et les deux pénalités à 0 sont omis de la requête ; leur ligne affiche donc **Envoi : désactivé (0)**. Les services peuvent malgré tout imposer des paramètres ou adapter des valeurs non prises en charge. paramètres personnalisés et l'ajustement au contexte peuvent modifier la requête finale. Réinitialiser les paramètres du chat ne supprime que le remplacement de ce chat (élément 3). La valeur vient alors des **Paramètres de chat par défaut** du modèle s'ils sont définis, sinon du preset. Les limites de sortie (élément 4) s'appliquent toujours ensuite.

Aucun mode n'ajoute ses propres valeurs par-dessus. Une [scène](../roleplay/scenes.md) suit ces couches comme tout chat Roleplay. Game utilise les paramètres enregistrés de la connexion et du chat sans imposer l'échantillonnage, le raisonnement ni une taille minimale de sortie.

<a id="some-models-ignore-some-parameters"></a>

## Certains modèles ignorent certains paramètres

Tous les modèles n’acceptent pas tous les paramètres. Quand Marinara sait qu’un modèle ignore ou rejette un réglage, il l’omet de la requête et masque son contrôle. Ainsi, **Paramètres avancés** et la **Paramètres de chat par défaut** sous **Paramètres** d'un modèle n’affichent que ce que le modèle reçoit réellement. C’est fréquent avec les modèles de raisonnement, qui refusent les réglages d’échantillonnage comme la température. Par exemple, les modèles Gemini 3 et Gemini 4 n’acceptent ni **Température**, ni **Top P**, ni **Top K**, ni **Fréquence**, ni **Présence**. Un modèle inconnu de Marinara chez un fournisseur doté d’une liste de modèles intégrée ne reçoit que **Tokens de sortie maximum** et paramètres personnalisés.

Certains services bloquent aussi un réglage même si le modèle lui-même l’accepte. OpenRouter indique ce que chaque modèle accepte, et Marinara masque le reste. D’autres services ne le signalent qu’en refusant une requête. Si le refus nomme l’un de ces réglages, Marinara renvoie le message sans lui pour que la réponse arrive quand même, puis omet ce réglage pour ce service et ce modèle à partir de ce moment. Son contrôle est masqué comme les autres. Marinara s’en souvient pendant 30 jours. Un réglage que tu ajoutes toi-même dans paramètres personnalisés est toujours envoyé tel que tu l’as écrit.

Clique sur **Afficher les paramètres non pris en charge** pour voir quand même les contrôles masqués. Chacun porte la mention **Non envoyé à ce modèle**, et le modifier n’a aucun effet tant que ce modèle répond.

La liste dépend du modèle qui répondra au chat :

- Un chat avec son propre modèle utilise ce modèle, y compris un modèle choisi dans la liste de la connexion pour ce chat uniquement.
- Un chat sans modèle propre répond avec ton modèle Main : il affiche donc les réglages de Main, et Paramètres avancés le précise (« Ce chat n’a pas de modèle propre, il utilise donc ton modèle Main… »).
- Un chat réglé sur **Shuffle** affiche tous les réglages, car chaque réponse peut provenir d’un modèle différent. Chaque modèle ignore les réglages qu’il n’utilise pas.

Avec un modèle à routage automatique, qui change de modèle répondant à chaque fois, les paramètres peuvent réagir différemment d'un tour à l'autre. Épingle un seul modèle pour garder un comportement stable.

<a id="parameters-for-agents"></a>

## Paramètres des agents

Les appels des agents utilisent les **Paramètres de chat par défaut** enregistrés sur le modèle avec lequel ils s'exécutent : le modèle propre à l'agent, puis le modèle associé à la tâche **Agents**, puis le modèle du chat. Les interrupteurs Send et les limites des modèles s'appliquent comme pour une réponse du chat. Les règles ci-dessous expliquent quand les agents utilisent les **Paramètres avancés** d'un chat.

En Roleplay, le réglage **Reasoning effort** d'un chat et son interrupteur Send s'appliquent aussi au **Modèle rédacteur de prompts** d'Illustrator. Les illustrations automatiques, les commandes du narrateur et les illustrations manuelles utilisent ce réglage du chat quand tu le définis. Le modèle de secours utilise son propre effort enregistré s'il en a un.

- **Envoyés aux agents** : Température, Top P, Top K, Fréquence, Présence, Effort de raisonnement, Verbosité, Niveau de service, Paramètres personnalisés, les en-têtes personnalisés et les paramètres supplémentaires que tu ajoutes sous **Paramètres** (Paramètres), puis **Avancé** (avancé), puis **Paramètres de requête personnalisés**, comme Top A ou une seed. Un paramètre dont l'interrupteur Send est désactivé n'est pas envoyé.
- **Non envoyés aux agents** : Tokens de sortie maximum, les séquences d'arrêt, les préremplissages, Balises de réflexion et les autres réglages de format du prompt. Chaque agent garde son propre **Tokens de sortie maximum**.
- **Temperature** : un agent utilise la température de la connexion, ou 0,7 si aucune n'est enregistrée. Beholder utilise toujours 0, et le rédacteur de prompts d'Illustrator utilise sa propre valeur. Pendant une réponse du chat, les agents qui utilisent la connexion du chat prennent la température et les interrupteurs Send résolus par le chat. Les relances utilisent les valeurs enregistrées de la connexion.
- **Effort de raisonnement :** un niveau que tu choisis, ou **Désactivé**, s'applique à chaque agent de cette connexion dont le modèle l'accepte, une fois son interrupteur Send activé. **Utiliser des valeurs par défaut personnalisées pour cette connexion** initialise cet interrupteur selon ce qui est envoyé actuellement. Un niveau élevé rend les agents plus lents et plus coûteux : choisis donc un niveau inférieur, ou laisse l'interrupteur désactivé, pour les faire moins réfléchir. Sans niveau enregistré, les agents qui répondent en JSON demandent de désactiver la réflexion, et les autres gardent la valeur par défaut du modèle. Gemini 4 Argon et Carbon ne peuvent pas désactiver la réflexion : sur Google AI Studio et Vertex, leurs agents envoient donc **Moyen** à la place, et ceux de Gemini 4 Hydrogen, de Gemini 4 Neon et de Gemini Helium envoient **Élevé**.
- **Place supplémentaire pour la réflexion :** quand la connexion enregistre un effort de raisonnement, ou quand le modèle est Gemini 4 Argon, Carbon, Hydrogen ou Neon, ou Gemini Helium, Marinara ajoute de la place pour la réflexion en plus du **Tokens de sortie maximum** de l'agent, dans la limite du plafond de sortie de la connexion, de la limite du modèle et du contexte libre. Un point d'accès personnalisé en bénéficie même quand il n'envoie pas le niveau.

Les packages d'agents installés suivent les mêmes valeurs de la connexion. Une valeur que la connexion enregistre et envoie remplace celle que demande le package, et tout ce qui n'est pas défini garde le réglage propre au package. Un **Effort de raisonnement** ou un **Tokens de sortie maximum** désactivé sur la connexion n'est pas envoyé, même si le package le demande. Temperature et Verbosity démarrent désactivés : la valeur propre au package est donc conservée.

La planification d'une scène et le résumé écrit par **Terminer la scène** suivent de la même façon les valeurs enregistrées du modèle. La planification garde sa propre limite de 16 384 tokens de sortie, sauf si le modèle enregistre une valeur supérieure ; un faible **Nombre maximal de tokens en sortie** enregistré ne raccourcit donc pas le plan.

## Limites de l'historique du chat

Ces réglages de **Advanced parameters** déterminent la quantité d'historique du chat que chaque prompt contient. Ils ne sont pas envoyés au modèle comme paramètres.

### Limite de messages de contexte

**Limiter les messages du contexte** (limiter les messages de contexte, aussi affiché sous le nom **Limite de messages du contexte**) n'envoie que les N derniers messages au lieu du chat entier. Il est désactivé par défaut. Quand tu l'actives, le compteur démarre à 50, et tu peux choisir de 1 à 9 999. Un nombre plus petit réduit le coût et accélère les échanges, et l'IA se souvient de moins de choses. L'activer active aussi **Retirer les anciens messages par lots** à 10, sauf si tu as déjà défini un pas : retirer un message par réponse empêche le cache de réutiliser l'historique.

Dans un chat Roleplay où **Rappel avancé des souvenirs** (rappel de mémoire avancé) est activé, cette limite n'est pas utilisée. Advanced Memory Recall décide de la quantité d'historique envoyée avec **Contexte maximal autorisé avant compression (tokens)** (contexte maximal autorisé avant compression, en tokens). Pour envoyer moins, baisse ce réglage dans **Réglages du chat → Memory Recall**. Voir [Advanced Memory Recall](../agents/advanced-memory.md).

<a id="drop-old-messages-in-steps"></a>

### Retirer les anciens messages par lots

**Retirer les anciens messages par lots** est désactivé par défaut. Quand ce réglage est activé, Marinara retire les anciens messages du prompt par lots de cette taille au lieu d'un seul par réponse. Le compteur démarre à 10, et tu peux choisir de 2 à 100.

Sans ce réglage, un long chat retire son message le plus ancien à chaque réponse une fois une limite atteinte. Le début de l'historique change alors à chaque tour, ce qui empêche la mise en cache du prompt de le réutiliser. Avec des lots de 10, l'historique garde le même début pendant environ dix nouveaux messages, puis en retire dix d'un coup. La plupart des réponses réutilisent l'historique en cache, et environ une réponse sur dix écrit un nouveau cache. Pour le reste du prompt, voir [Ordonner les sections pour la mise en cache du prompt](presets.md#order-sections-for-prompt-caching).

Cela s’applique partout où les anciens messages sont coupés :

- **Limiter les messages du contexte**.
- La taille de contexte de la connexion quand le prompt dépasse.
- **Messages maximum** de l'historique du chat du preset.
- Les messages résumés, quand **Masquer les messages résumés** est activé. Ici, le lot correspond au résumé lui-même : les messages résumés ne sont retirés de l'historique du chat qu'au tour où un nouveau résumé est enregistré, un tour où Past Events change de toute façon. Entre deux résumés, l'historique garde le même point de départ.

Contrepartie : juste après un pas, l’IA voit jusqu’à ce nombre de messages anciens en moins que la capacité. Un pas supérieur à la moitié de **Limiter les messages du contexte** compte comme la moitié de la limite, pour ne jamais laisser seulement quelques messages. Advanced Memory Recall dimensionne par scènes et masque ce réglage.

Avec des résumés automatiques masquant les messages résumés, garde **Limiter les messages du contexte** au moins égal à cette somme : **Fin des messages récents**, le nombre **Tous les** du résumé, deux messages pour chaque réponse de **Lecture en arrière**, un pour le message auquel on répond et le pas. Avec une fin de 10, Tous les à 5, Lecture en arrière à 1 et un pas de 10, cela donne 28. Une limite plus basse retire des messages entre les résumés, et chaque retrait réécrit le cache. Paramètres avancés affiche le nombre quand la limite est inférieure.

Avec **Memory Recall** activé, les messages sont enregistrés pour le rappel dès qu'ils sortent de la limite. Avec les pas activés, cela commence un pas plus tôt, pour qu'un message retiré en avance puisse encore être rappelé.

### Exclure le raisonnement passé

**Exclure le raisonnement passé** est activé par défaut. Il écarte des nouveaux prompts le raisonnement enregistré lors des tours précédents. Laisse-le activé, sauf raison précise de renvoyer l'ancien raisonnement au modèle.

Le désactiver fait apparaître **Past reasoning blocks** (blocs de raisonnement antérieurs). La valeur par défaut est 1, qui conserve le bloc de raisonnement disponible le plus récent. Une valeur de 0 inclut tous les blocs disponibles. Cela ne supprime pas les pensées enregistrées, et seul le raisonnement que la connexion actuelle prend en charge peut être renvoyé.

## Image captioning

**Image captioning** (description des images) fait décrire par Marinara chaque image jointe avec des mots, à l'aide d'un autre modèle, au lieu d'envoyer l'image. Utilise-le pour les modèles qui ne voient pas les images. Il est désactivé par défaut.

1. Dans **Paramètres avancés**, active **Image captioning**.
2. Choisis un modèle dans le menu déroulant **Captioning model** (modèle de description).
3. Tu peux modifier le **Prompt de description**, les instructions envoyées avec chaque image. Le bouton de réinitialisation, ou le fait de vider le champ, revient au prompt de lecture d'images commun à tout le moteur. Le prompt n'est enregistré que pour ce chat, et **Enregistrer comme valeur par défaut de la connexion** ne le copie pas.

Le champ apparaît aussi quand l'interrupteur est désactivé mais qu'un modèle de **Lecture d'images** est défini dans **Bibliothèque › Connexions** : ce modèle décrit alors les images de ce chat chaque fois que le modèle propre au chat ne peut pas les voir.

### Ce qui est demandé au modèle de lecture

Dans **Bibliothèque › Connexions**, ouvre **Lecture d'images** dans **Valeurs par défaut** et choisis **Réglages de lecture d'images** sous la liste des modèles. Ces réglages s'appliquent à tous les chats :

- **Instructions** : le prompt système envoyé avec chaque image. Le **Prompt de description** propre à un chat le remplace.
- **Requête** : le message envoyé avec chaque image. `{{filename}}` devient le nom de fichier de l'image.
- **Longueur de réponse (tokens)** : 700 par défaut. Un modèle de raisonnement en consomme une partie pour réfléchir : laisse-lui donc plus de place (ou désactive sa réflexion) si les descriptions reviennent vides ou coupées. Une limite de **Nombre maximal de tokens en sortie** sur le modèle s'applique toujours.
- **Température** : 0,2 par défaut.

**Instructions** et **Requête** ont un bouton de réinitialisation qui remet le texte intégré. Vide **Longueur de réponse** ou **Température** pour réutiliser sa valeur intégrée. Si un modèle local décrit bien une image quand tu le lui demandes directement, mais pas via Marinara, copie le prompt système et la question que tu utilises directement dans **Instructions** et **Requête**. La réflexion intégrée du modèle (`<think>…</think>`) est retirée de la description.

Si ça n'a pas marché : quand la description échoue, parce que la connexion utilisée pour les descriptions est défaillante, a été supprimée ou ne renvoie rien, la réponse s'arrête avec l'erreur **Image captioning failed**. Marinara n'envoie pas l'image à la place. Répare ou change le modèle de description, ou désactive **Image captioning**.

## Guides associés

- [Éditeur de presets et gestionnaire de prompts](presets.md)
- [Peek Prompt : voir ce que l'IA a reçu](../chats/peek-prompt.md)
- [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md)
