# Les entrées de lorebook : mots-clés, position et déclenchement

Une entrée, c'est un fait dans un lorebook (un recueil de faits sur ton univers), accompagné des règles qui décident quand Marinara l'ajoute au prompt, le texte que Marinara envoie à l'IA. Ce guide explique comment ajouter des entrées, choisir les clés et les types d'entrée, décider où une entrée se place dans le prompt, et régler le déclenchement.

Avant de commencer : crée un lorebook et ouvre-le. Voir [Vue d'ensemble des lorebooks](overview.md).

## La liste des entrées

Ouvre un lorebook depuis **Bibliothèque → Lorebooks**. Le lorebook s'ouvre sous forme de page : les entrées sont listées à gauche sous **Entrées**, et celle que tu choisis s'ouvre à droite (sur téléphone ou tablette à la verticale, sur sa propre page). Il n'y a pas d'onglets.

Au-dessus de la liste :

- **Search entries…** filtre par nom, par clés ou par contenu.
- **Ordre du prompt** ouvre le menu de tri : **Ordre du prompt**, **Entrées**, **Nom A→Z**, **Nom Z→A**, **Tokens ↓**, **Clés ↓**, **Déclenchements ↓**, **Plus récents** et **Plus anciens**. Les options ↓ trient du plus grand au plus petit.
- **Nouveau dossier** (l'icône de dossier) crée un dossier (voir [Les dossiers d'entrées](#entry-folders)).
- **Sélectionner** (l'icône de coche) active la sélection multiple, pour copier, déplacer ou supprimer plusieurs entrées.
- **Nouvelle entrée** ajoute une entrée vide et l'ouvre. Si tu ouvres une autre entrée ou quittes le lorebook sans rien y saisir, l'entrée vide est supprimée.

Le haut de la page affiche le nombre d'entrées et le total estimé, en tokens, du contenu de toutes les entrées.

## Ajouter et modifier une entrée

1. Clique sur **Nouvelle entrée**. Une nouvelle entrée nommée **Nouvelle entrée** s'ouvre dans l'éditeur d'entrée.
2. Saisis un nom dans **Nom**. Chaque entrée doit en avoir un. Le nom te sert à toi et à la recherche, pas à l'IA.
3. Saisis une clé dans **Clés principales**, juste sous **Nom**, et appuie sur <kbd>Enter</kbd>. Écris ensuite le texte destiné à l'IA dans **Contenu**, sous les clés. Voir [Contenu et clés](#content-and-keys).
4. Clique sur **Enregistrer** en haut. Tant que tu ne le fais pas, le haut affiche **Modifications non enregistrées**. Si tu pars sans enregistrer, Marinara te demande d'abord de choisir : **Enregistrer**, **Ne pas enregistrer** ou **Continuer à modifier**.

Pour copier une entrée, clique sur **Dupliquer l'entrée** en bas de l'éditeur d'entrée. Pour la supprimer, clique sur **Supprimer** au même endroit et confirme.

Dans la disposition classique, les entrées sont des lignes dans l'onglet **Entrées**. Clique sur **Ajouter une entrée**, saisis un nom dans la ligne, puis clique dessus pour ouvrir ses champs. Ces modifications s'enregistrent d'elles-mêmes : la ligne affiche **Enregistrement automatique…**, puis **Enregistrement…**, puis **Enregistré automatiquement**. Si un enregistrement échoue, ton texte reste en place et Marinara réessaie à ta modification suivante.

<a id="content-and-keys"></a>

### Contenu et clés

| Champ | Ce que c'est |
| --- | --- |
| **Clés principales** | Les mots qui déclenchent l'entrée. Saisis une clé et appuie sur <kbd>Enter</kbd> pour l'ajouter. Une seule correspondance suffit à activer une entrée **Normal**. |
| **Content** | Le texte envoyé à l'IA. Écris un simple fait. Il peut utiliser des [macros](../prompts/macros.md), des espaces réservés que Marinara remplace par du vrai texte, et une estimation en tokens s'affiche sous le champ. |
| **Secondary keys** (clés secondaires) | Des clés supplémentaires, utilisées seulement par les entrées **Selective**. |
| **Description** | Un court résumé que seul l'agent **Knowledge Router** lit. Il n'est jamais envoyé au modèle principal. Voir [Sources de connaissances](../agents/knowledge-sources.md). |

Une liste de plus de 10 clés n'affiche que les 10 premières. Clique sur **Show N more** (en afficher N de plus) pour voir le reste, et sur **Collapse** (replier) pour les masquer. Les clés masquées continuent de correspondre.

Par exemple, une entrée nommée `Silverhaven`, avec les clés `Silverhaven` et `the capital` et le contenu `Silverhaven is the mountain capital. Its people mine blue crystal and distrust outsiders.`, parvient à l'IA dès que l'une des deux clés apparaît dans le chat récent.

### Écrire le contenu avec la baguette

Le bouton baguette au-dessus de **Contenu** écrit le texte pour toi. Donne d'abord un nom à l'entrée et ajoute les notes que l'IA doit utiliser, par exemple quelques mots dans **Contenu** ou **Description**. Marinara demande 50–200 mots, ou à peu près autant que dans **Contenu** s'il en contient davantage. Si l'entrée n'a pas de clés principales et n'est pas **Constante** (voir [Choisir un type d'entrée](#choose-an-entry-type)), la baguette propose aussi des clés.

L'IA lit aussi le nom et la description du lorebook, ainsi que ses autres entrées. Les entrées que le texte de ton brouillon activerait et les entrées **Constante** sont envoyées avec leur contenu, dans la limite de la place disponible et de leurs propres filtres. Seuls les noms des autres sont envoyés, et les entrées désactivées ne sont pas envoyées.

Le résultat s'enregistre tout seul, comme quand tu écris. Si tu modifies **Contenu** pendant que la baguette travaille, ton texte reste. La baguette utilise le même modèle que celle des fiches. Voir [Écrire un champ de fiche avec la baguette](../characters/creating-and-editing-characters.md#write-a-card-field-with-the-wand).

### Règles de correspondance

Par défaut, une clé correspond dès qu'elle apparaît quelque part dans le chat récent, sans distinction de majuscules ni de minuscules. Trois interrupteurs sous les clés dans le panneau de l'entrée modifient ce comportement. Tous trois sont désactivés par défaut. Sur un téléphone ou une tablette tenue à la verticale, ils sont repliés : touche **Options de correspondance** sous **Correspondance** pour les voir.

- **Clés regex** : traite chaque clé comme une expression régulière, c'est-à-dire un motif de recherche dans le texte.
- **Mots entiers** : la clé doit être un mot entier. `Ash` correspond à "Ash", mais pas à "cash".
- **Sensible à la casse** : les majuscules doivent correspondre. `IT` correspond à "IT", mais pas à "it".

Dans la disposition classique, **Mots entiers** et **Sensible à la casse** se trouvent dans l'entrée dépliée, et la regex est une icône sur la ligne (infobulle **Activer la correspondance regex des clés**) qui devient orange quand l'option est active.

N'utilise **Clés regex** que si tu connais les expressions régulières. Chaque motif s'exécute avec un court délai limite, et un motif trop long à s'exécuter ne correspond à rien : garde donc des motifs simples. Par exemple, `\bVlad(?:'s)?\b` correspond à "Vlad" et à "Vlad's".

<a id="choose-an-entry-type"></a>

## Choisir un type d'entrée

Ouvre l'entrée et choisis **Normal**, **Constant** ou **Selective** sous **Type d'entrée**, à côté de **Nom**. Dans la liste des entrées, le point avant chaque nom indique son type. Dans la disposition classique, clique sur ce point sur la ligne pour ouvrir le menu des types.

- **Normal** (point vert, le type par défaut) : s'active quand une clé principale correspond. Utilise-le pour la plupart des entrées : personnes, lieux, objets. Donne à chacune trois à huit clés précises.
- **Constante** (point jaune) : s'active à chaque fois que le lorebook est actif, sans aucune clé. Utilise-le pour les quelques faits qui doivent toujours être présents, comme l'année ou le ton. Le déclenchement, la probabilité et les filtres s'appliquent toujours.
- **Selective** (point rouge) : s'active quand une clé principale correspond et que la logique des clés secondaires passe. Utilise-le quand une clé courante partirait dans la mauvaise scène.

Chaque entrée **Constant** coûte des tokens à chaque message : garde-en peu.

Pour une entrée **Selective**, ajoute des **Clés secondaires** et choisis la **Logique secondaire** sous les clés (sur un téléphone, sous **Options de correspondance** ; dans la disposition classique, un bouton **Logique :**).

| Logique | L'entrée part quand |
| --- | --- |
| **ET au moins une** | Au moins une clé secondaire apparaît aussi. |
| **ET toutes** | Toutes les clés secondaires apparaissent aussi. |
| **PAS une seule** | Aucune clé secondaire n'apparaît. |
| **PAS toutes** | Les clés secondaires n'apparaissent pas toutes ensemble. |

Par exemple, la clé principale `king` avec la clé secondaire `Silverhaven` et **ET au moins une** ne part que si le chat mentionne les deux.

Si ça n'a pas marché : une entrée **Normal** sans clé n'a rien à faire correspondre. Ajoute des clés, ou passe-la en **Constant**. Une entrée sans clé peut encore être retrouvée par le sens, mais seulement si la [recherche sémantique](semantic-search.md) est complètement configurée.

## Position, Depth et Order

Ces contrôles décident de l'endroit où une entrée activée est placée dans le prompt. Ils se trouvent près du haut du panneau de l'entrée, dans sa colonne latérale quand la fenêtre est assez large (sur un téléphone ou une tablette tenue à la verticale, sous **Placement**). Dans la liste des entrées, chaque ligne indique où son entrée est placée, par exemple **Avant**, **Après** ou **Profondeur 4**, puis son **Ordre**. Avec le tri **Ordre du prompt**, une liste qui mélange plusieurs emplacements affiche un titre au-dessus de chacun, par exemple **Avant les définitions du personnage** ou **Dans le chat, les plus profondes d'abord**. Dans la disposition classique, les contrôles se trouvent sur la ligne compacte (sur un écran étroit, derrière **Commandes rapides de l'entrée**), avec les libellés **↑Perso**, **↓Perso** et **@Profondeur**.

| Contrôle | Ce qu'il fait |
| --- | --- |
| **Position** | L'endroit où va l'entrée. La valeur par défaut est **Before character definitions**. |
| **Avant les définitions du personnage** | Avant la fiche de personnage dans le prompt. Étiquette de la ligne : **Avant**. |
| **Après les définitions du personnage** | Après la fiche de personnage. Étiquette de la ligne : **Après**. |
| **@ Profondeur** | À l'intérieur de l'historique du chat. Étiquette de la ligne : **Profondeur** et la profondeur, par exemple **Profondeur 4**. |
| **Outlet** | Nulle part automatiquement (voir plus bas). |
| **Depth** (profondeur) | N'apparaît que pour **@ Depth**. Le nombre de messages à remonter, depuis le dernier, pour placer l'entrée. 4 par défaut. |
| **Ordre** | L'ordre quand plusieurs entrées s'activent. Un nombre plus petit passe en premier et est conservé quand le budget est trop petit pour toutes les entrées. 100 par défaut. |

**Avant les définitions du personnage** et **Après les définitions du personnage** placent les entrées là où le preset situe ses marqueurs de lorebook. Un **Marqueur de lorebook (tous)** ajoute les positions qu'aucun marqueur précédent n'a ajoutées. S'il est le seul marqueur, il ajoute les deux ensemble. Le preset intégré **Marinara's Universal Preset** en contient un avant l'historique du chat. Voir [Sections et marqueurs](../prompts/presets.md#sections-and-markers).

**Rôle** se trouve sous **Position**. Il étiquette le texte inséré **Système**, **Utilisateur** ou **Assistant**, ne compte que pour **@ Profondeur**, et vaut **Système** par défaut.

Laisse ces contrôles sur leurs valeurs par défaut, sauf si une entrée a besoin de plus. Utilise **@ Profondeur** avec parcimonie. Le texte est inséré entre les messages récents et interrompt la conversation : réserve-le à une règle que le modèle oublie sans cesse ou à un fait qui vient de changer. Par exemple, "The tavern is now on fire." en **@ Profondeur** 1.

### Outlet

Une entrée **Outlet** n'apparaît qu'à l'endroit où tu places une macro.

1. Règle **Position** sur **Outlet**. Un champ **Outlet name** (nom de l'outlet) apparaît.
2. Saisis un nom exact, sensible à la casse, par exemple `character_rules`.
3. Place `{{outlet::character_rules}}` dans une section de prompt de ton [preset](../prompts/presets.md), un modèle de prompt enregistré, ou dans le prompt d'un [chat Conversation](../prompts/presets.md#conversation-and-game-chats).

Les entrées qui partagent un même nom sont réunies dans l'ordre défini par **Order**, séparées par des sauts de ligne. Les macros outlet fonctionnent dans les sections de prompt des chats Conversation, Roleplay et Game, ainsi que dans le prompt de Conversation. Dans un chat Conversation, une entrée Outlet dont le nom n'est jamais utilisé par le prompt est ajoutée au bloc du lorebook avec les autres entrées, et est donc quand même envoyée au modèle. Seules les entrées activées pour cette réponse apparaissent. Elles suivent toujours les clés, la probabilité, les filtres, le déclenchement, **Limite d'entrées** et **Token budget** (budget de tokens). Sans entrée active, la macro n'ajoute rien. Une entrée Outlet ne peut pas appeler une autre macro outlet. Pour la macro, voir [les macros](../prompts/macros.md).

## Probabilité et déclenchement

**Probabilité** est la chance qu'une entrée se déclenche quand ses clés correspondent. La valeur par défaut est 100 %. Règle-la sur 25 % pour une chance sur quatre à chaque fois. Quand une entrée correspondait lors de la dernière réponse mais a perdu son tirage, **Contexte actif** dans **Réglages du chat** la liste sous "ont perdu leur tirage au sort à la dernière réponse", avec sa probabilité et les clés correspondantes. Le **Test de mots-clés** et l'analyseur ne font pas de tirage, donc ils la montrent comme déclenchée.

Les champs **Timing** (déclenchement) règlent le comportement sur plusieurs messages. Au départ, les quatre ne sont pas définis, c'est-à-dire désactivés.

| Champ | Ce qu'il fait | Exemple |
| --- | --- | --- |
| **Sticky** | Après son déclenchement, l'entrée reste active pendant ce nombre de messages supplémentaires, même sans correspondance de clé. | Un secret révélé, réglé sur 3, reste présent pendant trois messages. |
| **Cooldown** | Après son déclenchement, elle attend ce nombre de messages avant de pouvoir repartir. | Un présage réglé sur 5 part au maximum une fois tous les cinq messages. |
| **Delay** | Elle ne peut pas partir avant ce nombre de messages dans le chat. | Un rebondissement réglé sur 20 reste caché au début. |
| **Ephemeral** | Elle se désactive d'elle-même après ce nombre d'activations. 0 signifie illimité. | Une note d'introduction réglée sur 1 part une seule fois. |

**Persistant**, **Temps de recharge** et **Délai** comptent des messages. **Éphémère** compte des activations. Régénérer une réponse (un nouveau swipe) ne fait avancer aucun de ces compteurs. Régénérer la dernière réponse fait partir son nouveau swipe du déclenchement tel qu'il était avant cette réponse, à condition que celle-ci ait enregistré cet état, et le chat garde l'état du swipe que tu regardes. Toute autre régénération garde l'état actuel du chat : celle d'une réponse plus ancienne, ou d'une réponse qui n'avait rien enregistré (une réponse enregistrée avant que cet état soit conservé, ou une réponse après la première d'un tour qui en avait enregistré plusieurs, comme les répondants suivants d'un chat de groupe). Supprimer une réponse annule ses effets sur le déclenchement.

<a id="decision-activation"></a>

## Activation par Decision

Le champ **Décision** laisse ton modèle de décision, un petit modèle qui répond à des questions par oui ou par non, déterminer si une entrée s'applique. Écris un énoncé sur le chat récent, comme `In the latest message, a dragon is physically present`, et choisis un mode.

| Mode | Effet |
| --- | --- |
| **Off** (désactivé) | L'entrée s'active normalement. C'est la valeur par défaut. |
| **Exiger** | L'entrée s'active normalement, et seulement si l'énoncé est aussi vrai. Cela exclut les mentions passagères. |
| **Déclencher** | L'énoncé est une autre façon d'activer l'entrée, même sans clé présente. Il peut activer l'entrée pour des reformulations et des situations que les clés ne détectent pas. |

Tu peux utiliser des macros comme `{{user}}` et `{{char}}` dans l'énoncé.

Avant de commencer : clique sur **Décision** dans l'onglet **Tâches** du panneau **Connexions** et choisis un modèle. Sans modèle de décision, ou sans réponse, l'énoncé compte comme non. L'éditeur t'avertit quand aucun n'est défini.

- Une entrée **Exiger** ne s'active alors pas de nouveau, mais une entrée encore **Persistant** reste active.
- Un énoncé **Déclencher** n'active alors pas l'entrée, mais ses clés peuvent toujours l'activer.

Donne aux entrées importantes des clés ou un autre moyen normal de s'activer, et n'utilise **Exiger** que pour filtrer du lore facultatif.

**Exiger** ne vérifie qu'une entrée déjà admissible par ses clés, une correspondance sémantique, **Constante** ou un lieu de carte, et l'entrée ne passe alors que si l'énoncé est aussi vrai. Sur une entrée **Constante**, il limite l'entrée à certaines situations, par exemple des règles de combat avec `A fight is happening in the latest message`. Il ne vérifie pas les entrées qui ne sont pas déjà admissibles.

Les énoncés de décision ajoutent des requêtes au modèle et partagent la limite **Decision statements per turn** (énoncés de décision par tour). Pour les conseils de formulation, les limites, le coût et la réutilisation des réponses, voir [Rédiger les énoncés](../prompts/conditional-prompts.md#writing-statements), [Limites et coût](../prompts/conditional-prompts.md#limits-and-cost) et [Réutilisation des réponses](../prompts/conditional-prompts.md#answer-reuse). Pour la configuration du modèle, voir [Modèles de décision](../connections/decision-models.md).

Plus de détails :

- L'énoncé n'est pas soumis à nouveau tant qu'une entrée est **Persistant**, et il n'est pas soumis pendant son temps de recharge.
- La liste des lorebooks actifs affiche **decision** pour une entrée activée par un énoncé **Trigger**.
- **Peek prompt** n'interroge jamais. Il affiche les réponses dont le tour dispose déjà.
- L'activation par décision ne s'applique qu'aux tours du chat. Pendant la configuration d'une partie et quand les agents analysent des lorebooks pour eux-mêmes, chaque énoncé de décision compte comme un non.
- Un `{{#if decision:"..."}}` dans le contenu de l'entrée, c'est autre chose. Il détermine quelles parties du texte sont incluses dans une entrée déjà activée.

### Laisser le modèle de décision voir les images

Avec un modèle de décision intégré capable de lire les images (Liquid d1, Valen ou Winnow), l'énoncé peut porter sur les images du chat, par exemple `The newest picture shows a dragon`. Sous le champ **Décision**, **Montrer au modèle de décision** propose deux listes :

- **Images** : **Aucune image** (par défaut), ou les 1 à 3 images les plus récentes du chat. Chaque image ralentit l'énoncé.
- **Demander uniquement si une image figure dans** : **N'importe quel message (demander à chaque fois)**, ou les 1 à 20 derniers messages. Sans image dans ces messages, l'énoncé vaut non et n'est pas posé.

Sans modèle capable de lire les images, ces réglages sont grisés, avec un ⓘ qui explique pourquoi, et l'énoncé reçoit uniquement le texte. Quand plusieurs entrées partagent un même énoncé, il n'est posé qu'une fois, avec le plus grand nombre d'images demandé par l'une d'elles. Voir [Ce à quoi un modèle de décision peut répondre](../connections/decision-models.md#pictures-and-clips).

<a id="groups-filters-and-other-options"></a>

## Groupes, filtres et autres options

Le panneau de l'entrée contient d'autres champs. **Groupe**, **Poids** et **Tag** se trouvent sous **Groupe et tag**. Les interrupteurs se trouvent sous **Comportement**.

| Champ | Ce qu'il fait |
| --- | --- |
| **Group** (groupe) | Les entrées d'un même groupe s'excluent mutuellement. Une seule s'active par réponse. Utilise-le pour des variantes, comme trois entrées "météo du jour". Associe-le à une **Probability** basse pour que les rumeurs restent occasionnelles. Par défaut, le gagnant est tiré à nouveau à chaque réponse ; pour garder le même gagnant dans un chat tant que les mêmes entrées correspondent, active **Sélections stables du lorebook** dans **Paramètres → Avancé → Lorebooks** (voir [Sélections stables du lorebook](../settings/features.md#stable-lorebook-picks)). |
| **Poids** | La fréquence à laquelle cette entrée gagne dans son groupe par rapport aux autres. Vide signifie 100. Une entrée de poids 200 gagne environ deux fois plus souvent qu'une entrée de poids 100. |
| **Tag** | Une étiquette libre, pour ton propre classement. Elle n'influence pas l'activation. |
| **Locked** (verrouillé) | Empêche l'agent **Lorebook Keeper** de modifier cette entrée. Voir [Référence des agents téléchargeables](../agents/built-in-agents.md). |
| **Empêcher la récursion** | Le contenu de cette entrée ne peut pas déclencher d'autres entrées. Activé pour une nouvelle entrée. |
| **Exclure de la récursion** | Le contenu des autres entrées ne peut pas activer cette entrée ; seul le chat le peut. Désactivé par défaut. |
| **Différer jusqu'à la récursion** | Cette entrée ne s'active qu'à partir du contenu d'autres entrées, jamais à partir du chat seul. Désactivé par défaut. |
| **Pas de vecteur** | Exclut l'entrée de la recherche sémantique. Voir [Recherche sémantique pour les lorebooks](semantic-search.md). |

Les trois interrupteurs de récursion ne comptent que lorsque le réglage **Récursif** du lorebook est activé. Voir [Analyse récursive](token-budgets.md#recursive-scanning). Dans la disposition classique, il n'y a qu'un interrupteur **Récursion**, désactivé par défaut, qui est l'inverse de **Empêcher la récursion**.

La section **Filtres de contexte et sources de correspondance** limite une entrée à certains personnages, à certains tags de personnage ou à certains types de génération. Elle permet aussi d'analyser des champs supplémentaires de la fiche, comme la description du personnage, à la recherche des clés de l'entrée. Dans un chat de groupe en mode **Individuel**, chaque réponse ne compte que le personnage qui l'écrit : un filtre de personnage tient donc l'entrée à l'écart des réponses des autres personnages. Dans une réponse **Fusionné (narrateur)**, tous les personnages du chat comptent : l'entrée reste donc présente si l'un des personnages filtrés est dans le chat. Utilise ce filtre pour les secrets qu'un seul personnage connaît.

## Choisir les réglages d'un fait

Demande-toi quand l'IA doit voir le fait, puis sers-toi de ce tableau.

| Le fait | Réglage |
| --- | --- |
| Toujours vrai | **Constant**. Garde-en peu. |
| Ne compte que lorsqu'il est nommé | **Normal** avec des clés précises, comme `Castle Dracul`, `the castle`, `the fortress`. |
| Sa clé est un mot courant, comme `king` ou `home` | **Mots entiers**, ou **Selective** avec des clés secondaires. |
| Important mais rarement nommé | **Normal** avec la [recherche sémantique](semantic-search.md), ou des clés plus larges. |
| Plusieurs versions qui ne doivent pas apparaître ensemble | Le même **Group**. |
| Une règle que le modèle oublie en pleine scène | **@ Depth**, entre 1 et 4 environ. |

Les habitudes qui gardent un lorebook léger :

- Utilise des clés précises. Une clé comme `he` ou `the city` correspond à presque tous les messages et gaspille le budget.
- Remplis **Description** sur chaque entrée que tu comptes faire router par le **Knowledge Router**. Il lit la description, pas le contenu.
- Construis les grands univers en arbre. Ajoute une entrée pivot pour un ensemble, par exemple une entrée The Empire qui liste ses membres, à côté d'une entrée pour chaque membre.
- Garde **Empêcher la récursion** activé sur les pivots. Sinon, nommer l'ensemble tire d'un coup l'entrée complète de chaque membre dans le prompt.

Prends par exemple la règle qui dit comment le méchant peut être tué, un fait que l'IA a tendance à oublier. Passe l'entrée en **SÉLECTIVE** avec **ET au moins une**, **Mots entiers** activé et **Ordre** 10. Utilise les clés principales `weakness`, `kill`, `destroy`, `stake` et les clés secondaires `Vlad`, `the count`. Les clés secondaires la gardent muette quand l'équipe tue un loup. **Mots entiers** empêche `stake` de correspondre à "mistake". La faible valeur de **Ordre** lui évite d'être écartée quand de nombreuses entrées s'activent.

La configuration d'un lorebook (global, lié ou intégré) détermine quels chats l'utilisent. Pour les détails, voir [Vue d'ensemble des lorebooks](overview.md) et [Lier des lorebooks à des personnages et à des personas](linking-to-characters.md).

## Les macros dans le contenu d'une entrée

**Content** est développé comme n'importe quel autre texte de prompt avant d'être envoyé. Les macros utiles :

- `{{char}}` et `{{user}}` donnent les noms, pour qu'une entrée partagée se lise bien dans n'importe quel chat.
- `{{roll:1d6}}` lance un dé. `{{setvar::mood::angry}}` enregistre une valeur pour ce chat, et `{{getvar::mood}}` la relit.
- `{{random::a::b::c}}` tire une option au hasard. Ajoute des poids, comme dans `{{random::common@3::rare@1}}`. Associe-le à une **Probabilité** basse pour faire tenir toute une table de rencontres aléatoires dans une seule entrée.
- `{{include::Entry name}}` insère le texte d'une autre entrée du même lorebook, même désactivée. Voir [Macro d'inclusion de lorebook](../prompts/macros.md#lorebook-include-macro).
- `{{// note}}` est un commentaire. Il est retiré avant que l'IA le voie, et avant les analyses de récursivité : il ne peut donc jamais rien déclencher.

Pour la liste complète, voir [Macros de prompt](../prompts/macros.md).

Quand **Récursif** est activé dans **Réglages du lorebook**, Marinara réanalyse le contenu développé des entrées activées dont **Empêcher la récursion** est désactivé. Le texte produit par une macro peut déclencher d'autres entrées.

## Modifier plusieurs entrées à la fois

1. Dans l'onglet **Entrées**, clique sur **Sélectionner**. Une note indique que tu es en mode d'édition groupée.
2. Coche les entrées voulues, ou clique sur **Tout sélectionner** pour choisir toutes celles qui correspondent à la recherche actuelle. Fais <kbd>Shift</kbd>+clic sur une entrée pour sélectionner une plage.
3. Fais une modification. Une modification appliquée à une entrée sélectionnée s'applique à toutes les entrées sélectionnées. Les noms, descriptions, clés et contenus restent propres à chaque entrée.
4. Ou utilise le panneau **Modifier N entrées en groupe** :
   - **État** : **Activer**, **Désactiver**, **Constante activée** ou **Constante désactivée**.
   - **Dossier** : choisis un dossier, ou **Aucun dossier (niveau supérieur)**, puis clique sur **Se déplacer**.
   - **Clés** : choisis **Clés principales** ou **Clés secondaires**, saisis les clés séparées par des virgules, puis clique sur **Ajouter** ou **Retirer**.
   - **Ordre, profondeur** : **Définir l'ordre** et **Définir la profondeur**.
   - **Probabilité** : une nouvelle valeur, ou vide pour toujours.
5. Pour copier ou déplacer les entrées sélectionnées vers un autre lorebook, clique sur **Copier** ou **Se déplacer** et choisis le **Lorebook de destination**. **Supprimer** les retire après confirmation.
6. Clique sur **Terminé** pour quitter l'édition groupée.

## Ajouter des images de référence à une entrée

Une entrée peut contenir jusqu'à quatre **Images de référence**, comme une carte ou un portrait. Quand l'entrée s'active, Marinara peut les envoyer avec le prompt, si le modèle accepte les images et si la requête a assez de place. Omettre les images ne retire jamais le texte de l'entrée.

1. Ouvre le panneau de l'entrée.
2. Sous **Images de référence**, clique sur **Ajouter une image** et choisis un fichier PNG, JPEG ou WebP de 5 Mo maximum.

Si le modèle n'accepte pas les images, ou si la requête en contient déjà trop, Marinara les ignore et affiche un avis. Le texte et les légendes de l'entrée sont toujours envoyés.

## Vérifier les problèmes d'un lorebook

Le panneau **Vérifier le lorebook**, en haut de l'onglet **Entrées**, liste les entrées qui risquent de ne pas fonctionner comme prévu, par exemple :

- une entrée sans clés qui n'est pas **Constante**, ou dont le contenu est vide
- une clé très courte ou un mot courant, qui risque donc de se déclencher trop souvent
- une clé qu'une autre entrée utilise aussi, ou un contenu qu'une autre entrée répète
- une clé **Regex** invalide ou très lente, qui est comparée comme du texte brut
- une entrée qui dépasse la limite de tokens, ou qui est désactivée

Filtre la liste par **Erreurs**, **Avertissements** ou **Remarques**, puis clique sur **Aller à l'entrée** pour ouvrir une entrée. Quand il n'y a aucun problème, le panneau le dit.

## L'outil Keyword test

Le panneau **Test de mots-clés** vérifie tes clés sans chat. Sur ordinateur, clique sur **Test de mots-clés** sous **Lorebook** en haut de la colonne de gauche ; le panneau s'ouvre à droite. Sur téléphone, ou sur une tablette tenue à la verticale, ouvre **⋯** en haut du lorebook et choisis **Test de mots-clés** ; il s'ouvre sur sa propre page. Dans la disposition classique, il se trouve en haut de l'onglet **Entrées**.

1. Déplie **Keyword test**.
2. Colle un paragraphe d'exemple ou quelques messages dans le champ.
3. Pour tester comme lors d'une vraie réponse, choisis **Texte collé** ou **Chat actuel** et clique sur **Lancer l'analyse**. L'outil liste les entrées qui se déclencheraient et pourquoi, ainsi que celles qui correspondent mais n'ont pas été retenues.

Les entrées qui correspondraient reçoivent un liseré vert et une pastille **Would activate**. Les entrées **Constant** reçoivent une pastille **Always active**. Une ligne de décompte indique combien d'entrées activées se déclencheraient. L'interrupteur **Include other lorebooks** (inclure les autres lorebooks) vérifie aussi les entrées activées de tes autres lorebooks.

Le test ignore le déclenchement, la probabilité, les filtres de personnage et de persona, et la correspondance par le sens : un vrai chat peut donc encore différer.

<a id="entry-folders"></a>

## Les dossiers d'entrées

Les dossiers regroupent des entrées à l'intérieur d'un même lorebook. Ils sont distincts des dossiers de bibliothèque du panneau **Lorebooks**.

- Clique sur **Nouveau dossier** (l'icône de dossier) au-dessus de la liste des entrées, puis renomme le dossier sur place.
- Fais glisser une entrée sur un dossier, ou utilise le sélecteur **Folder** (dossier) de l'entrée (il fonctionne au toucher).
- Fais glisser un dossier sur un autre pour l'imbriquer, ou sur la bande du haut pour le sortir de son parent.
- Chaque dossier a un interrupteur d'activation (infobulle "Folder enabled"). Quand il est désactivé, toutes les entrées qu'il contient cessent de s'activer.
- **Clone folder** (cloner le dossier) copie le dossier avec toutes ses entrées et ses sous-dossiers.
- **Supprimer le dossier** ne supprime que le dossier. Son contenu passe au premier niveau.

Les dossiers ne s'affichent comme des groupes que si la liste est triée par **Ordre du prompt** (par défaut) sans recherche. Sinon, tu vois une liste à plat et la note **Vue par dossiers en pause (efface la recherche et trie par Ordre du prompt)**.

## Dépannage

| Symptôme | Solution |
| --- | --- |
| Une entrée ne part jamais. | Donne-lui des clés ou passe-la en **Constant**. Vérifie que le lorebook est activé et actif dans le chat. |
| Une clé fonctionnait, puis a cessé. | Marinara n'analyse que les derniers messages (**Profondeur d'analyse**, profondeur d'analyse, 2 par défaut). Augmente **Profondeur d'analyse**, ajoute du **Persistant**, ou passe l'entrée en **Constante**. |
| Une entrée part dans les mauvaises scènes. | Utilise **Mots entiers**, des clés secondaires **Selective**, ou un filtre de personnage. |
| Du lore important est écarté. | Donne-lui un **Ordre** plus bas ou augmente le **Budget de tokens**. **Contexte actif**, dans **Réglages du chat**, montre ce qui a été écarté, et pourquoi. Voir [Budgets de tokens et récursivité des lorebooks](token-budgets.md). |
| L'IA ignore une entrée. | Vérifie dans **Contexte actif** qu'elle s'est bien activée. Un fait placé loin du dernier message a moins d'influence qu'un fait placé près de celui-ci avec **@ Profondeur**. |

## Guides associés

- [Vue d'ensemble des lorebooks](overview.md)
- [Modèles de décision](../connections/decision-models.md)
- [Budgets de tokens et récursivité des lorebooks](token-budgets.md)
- [Recherche sémantique pour les lorebooks](semantic-search.md)
- [Sources de connaissances : les agents Knowledge Retrieval et Knowledge Router](../agents/knowledge-sources.md)
