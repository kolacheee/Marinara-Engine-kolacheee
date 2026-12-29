# Mémoire et résumés de chat

Chaque modèle d'IA ne peut lire qu'une quantité limitée de texte à la fois, appelée la fenêtre de contexte. Dans un long chat (une conversation enregistrée), les messages les plus anciens en sortent et l'IA les oublie. Marinara Engine (appelé simplement Marinara dans la suite) a plusieurs façons de ramener cet historique. Ce guide montre comment activer chacune d'elles et comment la réparer quand elle ne fonctionne pas.

## Quelle fonction de mémoire choisir ?

Commence par **Memory Recall**. Il fonctionne sans configuration supplémentaire, car la **Recherche propre à Marinara** s'exécute sur ton ordinateur (sauf sur les builds Lite et Android). Ajoute des résumés quand les chats deviennent très longs.

| Fonction | Ce qu'elle fait | Disponible en |
| --- | --- | --- |
| **Memory Recall** | Recherche, dans les anciens messages qui ne tiennent plus dans le prompt, les passages liés à ce que tu viens de dire et les ajoute. | Tous les modes |
| **Summaries** (Roleplay) | Remplace les anciens messages par de courts récapitulatifs. | Roleplay |
| **Summaries** (Conversation) | Résume chaque journée, puis chaque semaine. Toujours actif. | Conversation |
| [**Advanced Memory Recall**](advanced-memory.md) | Gère ensemble l'historique actuel, les résumés de scènes et les extraits rappelés. Facultatif, et utilisé à la place de Memory Recall. | Roleplay et Game Mode |

Memory Recall et les résumés font des choses différentes et peuvent fonctionner ensemble. Memory Recall et Advanced Memory Recall ne peuvent pas fonctionner ensemble : ils forment donc un seul choix dans **Réglages du chat → Memory Recall**, où **Mémoire** propose **Désactivée**, **Simple** ou **Avancée**.

- **Simple** correspond à Memory Recall : il rappelle les anciens messages pertinents et les ajoute au prompt.
- **Avancée** correspond à Advanced Memory Recall : il crée et actualise des souvenirs pour les longs chats Roleplay. Ce choix n'apparaît qu'en Roleplay et en Game Mode. Les chats Conversation proposent **Désactivée** et **Simple**.
- **Désactivée** ne rappelle rien.

Changer de mode conserve les souvenirs préparés par chacun. Les chats Game Mode ont Memory Recall et, en option, Advanced Memory Recall (voir [En Game Mode](advanced-memory.md#in-game-mode)). Ils n'ont pas de fonction de résumé propre.

Les agents téléchargeables [Long-Term Memory](built-in-agents.md#long-term-memory) et [Memory Nag](built-in-agents.md#memory-nag) sont des paquets distincts avec leurs propres réserves de souvenirs.

## Memory Recall

Memory Recall utilise des embeddings. Un embedding est une empreinte numérique du sens d'un message. Marinara stocke les anciens messages en petits groupes appelés blocs (chunks). Marinara compare l'empreinte de ton nouveau message aux empreintes stockées, puis ajoute au prompt les blocs les plus proches.

### Activer Memory Recall

1. Ouvre un chat et clique sur **Réglages du chat**.
2. Repère la section **Memory Recall**.
3. Règle **Mémoire** sur **Simple**.

Ce réglage est propre à chaque chat. Il est sur **Simple** au départ dans les chats Conversation, ainsi que dans les chats Roleplay ou Game qui ont une scène active. Il est sur **Désactivée** au départ dans les autres chats.

Tant que **Mémoire** n'est pas sur **Simple**, Marinara ne crée pas de nouveaux fragments pour le chat, sauf si l'un de ses agents personnalisés les lit. Les blocs existants sont conservés. Quand tu choisis **Simple**, Marinara rattrape son retard en arrière-plan et crée des fragments à partir des messages écrits entre-temps. Tu peux continuer à discuter. Sur un long chat, cela prend un moment. Avec une connexion pour les embeddings, ces anciens messages sont alors envoyés à ce service.

Si ça n'a pas marché : Memory Recall a besoin d'une source d'embeddings (section suivante). Si tu n'en définis aucune, Marinara utilise la **Recherche propre à Marinara** : la plupart des gens peuvent donc sauter cette section. Vérifie que la section **Memory Recall** apparaît bien. Certaines builds pour conteneurs, appelées Marinara Lite, la désactivent complètement.

<a id="set-the-embedding-source-optional"></a>

### Définir la source d'embeddings (facultatif)

Memory Recall a besoin d'un modèle qui fabrique les empreintes. Si tu ne définis rien, Marinara utilise la **Recherche propre à Marinara** (voir plus bas), la solution simple pour la plupart des gens. Pour utiliser plutôt un service, règle-le sur un compte, pas dans les réglages du chat.

Avant de commencer : il te faut une connexion qui propose des embeddings. Voir [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md).

1. Ouvre **Connexions** et clique sur le modèle pour ouvrir **Modifier le modèle**.
2. Clique sur **Plus** et repère **Recherche sémantique (embeddings)**.
3. Saisis un nom de modèle d'embeddings, par exemple `text-embedding-3-small`.
4. Facultatif : renseigne **Embedding endpoint URL** (URL du point d'accès des embeddings) pour changer l'adresse.
5. Facultatif : utilise le menu **Embedding provider** (fournisseur d'embeddings) pour emprunter la clé et l'adresse d'une autre connexion. **Same as this provider** (comme ce fournisseur) garde celles de cette connexion.

Certains services ne proposent pas d'embeddings. Marinara te demande alors de choisir une connexion d'embeddings dédiée, par exemple une connexion compatible OpenAI, Google ou le modèle intégré.

Pour utiliser une seule source partout, choisis-la pour la tâche **Embeddings** dans l'onglet **Tâches** de **Connexions** (**Tâches ›** sous **Modèle principal**). Les connexions qui n'ont pas de modèle d'embeddings propre l'utilisent. Le réglage propre à une connexion garde la priorité.

Sans connexion d'embeddings ni valeur par défaut **Embeddings**, Marinara se rabat sur la **Recherche propre à Marinara** : un petit modèle qu'il télécharge une seule fois, au premier besoin, et fait tourner sur ton ordinateur, sans clé API (un code secret, un peu comme un mot de passe). Il ne fonctionne pas sur les builds Lite ni sur Android. Pour de meilleurs résultats, surtout dans d'autres langues que l'anglais, télécharge le modèle d'embeddings intégré dans **Bibliothèque → Connexions → Sur cet appareil → Embeddings**. Il utilise le programme installé par le téléchargement de [Sidecar](../connections/local-model.md).

Ce même réglage alimente aussi la recherche sémantique des lorebooks : tu le configures donc une seule fois pour les deux.

### Voir et gérer les souvenirs stockés

1. Ouvre **Réglages du chat → Memory Recall**.
2. Clique sur **Access memories for this chat** (accéder aux souvenirs de ce chat). La fenêtre **Memories for This Chat** s'ouvre. Avec Advanced Memory activé, la consultation reste dans le panneau latéral Roleplay.

La fenêtre affiche le nombre de blocs stockés et une estimation approximative en tokens (un token est un petit morceau de texte). Chaque carte de bloc indique sa période, son nombre de messages, sa date de création et un statut.

| Statut | Signification |
| --- | --- |
| **Vectorized** | L'empreinte est construite et prête pour la recherche. |
| **Waiting for vector** | L'empreinte est encore en cours de fabrication. |
| **Embedding unavailable** | Aucune source d'embeddings n'a pu la construire. |

La barre d'outils propose des icônes pour exporter, importer, reconstruire et effacer les souvenirs.

- L'icône de corbeille d'un bloc ouvre **Forget Memory** (oublier le souvenir). Confirme avec **Forget** (oublier).
- L'icône pour tout effacer ouvre **Clear Memories** (effacer les souvenirs). Confirme avec **Clear** (effacer). Ça supprime les souvenirs de rappel, pas les messages du chat.
- L'icône d'actualisation reconstruit tous les blocs à partir des messages actuels. Sers-t'en après avoir changé de modèle d'embeddings.
- L'export enregistre un fichier `.marinara.json`. L'import accepte les fichiers `.json` ou `.marinara` et les fusionne avec les souvenirs existants.

<a id="what-memory-recall-adds"></a>

### Ce que Memory Recall ajoute

Memory Recall ne rappelle que les messages qui ne sont plus dans le prompt. Tant que tout le chat tient dans la fenêtre de contexte, il n'ajoute rien, car l'IA lit déjà chaque message. Dès que d'anciens messages sont écartés pour que le prompt tienne, le rappel cherche parmi eux.

- Un bloc n'est rappelé que si aucun de ses messages ne figure dans le prompt.
- Les souvenirs prennent aussi de la place. Quand ils sont ajoutés, les messages les plus anciens qui tiendraient encore peuvent être écartés pour leur faire de la place. Le rappel peut aussi les faire revenir.
- Les messages écartés par **Limite de messages du contexte** comptent comme absents du prompt.
- Les souvenirs importés d'un autre chat peuvent être rappelés à tout moment.

Pour permettre au rappel de choisir n'importe quel message antérieur, active **Rappeler des messages de tout le chat**, qui apparaît sous **Mémoire** quand ce réglage est sur **Simple**. Les souvenirs répètent alors souvent des messages déjà présents dans le prompt. Ces répétitions coûtent des tokens et, comme les souvenirs se trouvent avant l'historique du chat et changent à chaque tour, le cache de prompt du service ne peut pas réutiliser l'historique.

Les souvenirs rappelés sont placés juste avant l'historique du chat. Pour les placer toi-même, ajoute un marqueur **Memory Recall** au preset du chat. Voir [Ordonner les sections pour la mise en cache du prompt](../prompts/presets.md#order-sections-for-prompt-caching). Dans un prompt Conversation, la macro `{{memories}}` les place.

L'aperçu en direct de [Voir le prompt](../chats/peek-prompt.md) n'exécute pas Memory Recall. Quand le rappel est activé, il peut afficher plus d'historique qu'une réponse n'en reçoit.

### Le comportement de Memory Recall

- Marinara crée des fragments en arrière-plan après chaque réponse tant que **Mémoire** est sur **Simple**. Sinon, il n'en crée que si le chat utilise un [agent personnalisé](custom-agents.md) qui a **Vectors/embeddings** et la source **Souvenirs rappelés**.
- Il faut au moins 5 nouveaux messages pour créer un bloc.
- Les correspondances faibles sont écartées : le rappel peut donc ne rien renvoyer alors que des souvenirs existent. Seule une petite part du prompt sert aux souvenirs rappelés.
- Après un changement de modèle d'embeddings, les anciens blocs ne correspondent plus. Reconstruis-les.
- Supprimer les messages d'un chat supprime aussi ses blocs.

<a id="summaries-in-roleplay"></a>

## Résumés en Roleplay

En Roleplay, la section **Summaries** (résumés) compresse les anciens messages en courts récapitulatifs appelés entrées de résumé. Chaque entrée peut être écrite par l'IA ou par toi, et chacune peut être activée ou désactivée.

Ouvre **Réglages du chat** et déplie **Summaries**, sous **Lorebooks**. Sur un ordinateur, tu peux l'ouvrir dans sa propre fenêtre. Voir [Détacher une section dans sa propre fenêtre](../chats/windows-and-layouts.md#pop-a-section-out-into-its-own-window).

### Créer une entrée de résumé

1. Sous **Summary scope** (portée du résumé), choisis **Last** (derniers) pour les messages les plus récents, ou **Range** (plage) pour une plage de messages.
2. Clique sur **Generate** (générer) pour que l'IA rédige une entrée, ou sur **Write** (écrire) pour en écrire une toi-même.

Chaque entrée affiche un titre, sa plage source ou son nombre de messages, sa période si elle en a une, et une estimation en tokens. La période indique quand l'entrée se déroule dans l'histoire, par exemple "Jour 3, soirée". L'IA la renseigne quand son prompt de résumé le demande, ce que fait le prompt intégré. Tu peux aussi la définir dans **Modifier**. Tu peux l'activer ou la désactiver, la déplier, la modifier avec **Edit** (modifier) ou la supprimer avec **Delete** (supprimer). **Show Inactive** (afficher les inactives) et **Hide Inactive** (masquer les inactives) changent ce que la liste affiche. **Activate All** (tout activer) et **Deactivate All** (tout désactiver) basculent toutes les entrées d'un coup.

Pour modifier plusieurs entrées, coche-les (sur un ordinateur, clique en maintenant Shift pour sélectionner une plage), puis utilise **Enable selected** (activer la sélection) ou **Disable selected** (désactiver la sélection).

Si **Examiner les sorties des agents** est activé, les résumés de l'IA attendent ton approbation. Voir [Approbations d'agents et Agent Suite](approvals-and-agent-suite.md).

### Automatic Summaries

Le panneau **Automatic Summaries** (résumés automatiques) maintient les résumés à jour au fil du chat.

1. Active **Enabled** (activé).
2. Règle **Every** (tous les) sur le nombre de messages, les tiens et ceux de l'IA, entre deux résumés. La valeur par défaut est 5. La plage va de 1 à 200.
3. Règle **Lecture en arrière** sur le nombre de réponses récentes de l'IA qu'un résumé attend. La valeur par défaut est 1 : la dernière réponse est résumée quand la suivante arrive, pour qu'un swipe ne modifie jamais une réponse déjà couverte par un résumé. 0 inclut la dernière réponse. La plage va de 0 à 20.
4. Facultatif : clique sur **Résumer les anciens messages** pour résumer un ancien chat qui n'a jamais eu de résumés. Une barre de progression s'affiche. Clique sur **Stop** (arrêter) pour l'interrompre avant la fin.

Chaque résumé automatique couvre uniquement les messages qu'aucun résumé ne couvre encore. Le compteur commence après le dernier message couvert par un résumé : après **Résumer les anciens messages** ou un résumé fait à la main, le prochain résumé automatique attend donc le nombre de nouveaux messages indiqué dans **Tous les**. Dans un chat sans résumé, le premier résumé automatique ne couvre que les messages les plus récents. Utilise **Résumer les anciens messages** pour le reste.

**Combiner automatiquement les anciens résumés** est désactivé par défaut. Active-le et règle **Quand il y en a plus de** (10 au départ, de 2 à 100). Lorsqu’un nouveau résumé automatique dépasse ce nombre de résumés actifs hors chapitres, tous sauf le dernier deviennent un **Chapitre** avec ton **Prompt de fusion**. Le chapitre conserve les messages couverts dans l’ordre et porte l’étiquette **Chapitre**. Les chapitres restent tels qu'ils ont été écrits : les fusions suivantes n'y touchent pas, afin que les premiers événements ne soient pas résumés encore et encore au point de perdre des détails. Ce n’est que lorsque les chapitres dépassent eux-mêmes ce nombre que tous sauf le dernier sont regroupés, ce qui demande un long chat. Cela suit immédiatement l’enregistrement du résumé, quand le bloc change déjà, sans casser davantage le cache du prompt. En cas d’échec, les entrées restent intactes.

### Prompt, fournisseur et taille de sortie des résumés

- **Summary Prompt** (prompt de résumé) : clique sur **Edit** pour changer les instructions que l'IA suit. Clique sur **Templates** (modèles) pour gérer les prompts enregistrés avec **New template** (nouveau modèle), **Duplicate** (dupliquer), **Edit** et **Delete**. Les modèles sont globaux : en choisir un dans un chat Roleplay change le prompt de tous les chats Roleplay.
- **Summary Provider** (fournisseur de résumés) : la connexion qui rédige les résumés. Elle utilise d'abord ta connexion d'agent par défaut, puis celle du chat.
- **Maximum output size** (taille de sortie maximale) : la longueur maximale d'un résumé. La valeur par défaut est 4096 tokens. La plage va de 1 à 32768.

### Sources de contexte

Ce que le modèle de résumé reçoit en plus du prompt et des messages à résumer, choisi comme les sources de contexte d'un agent. Chaque demande de résumé liste aussi les noms de tous les personnages du chat, même ceux absents de la scène actuelle, pour utiliser les bons noms. Cela s'applique à **Générer**, **Plage**, **Backfill** et aux résumés automatiques ; **Combiner** ne reçoit rien de tout cela.

- **Personnages** : les fiches de tous les personnages du chat. **Profil public** n'envoie que le nom et le profil public de chacun. Activé par défaut, sur **Profil public**.
- **Persona** : la fiche de ton persona, sur **Profil public** ou **Fiche complète**. Activé par défaut, sur **Profil public**.
- **Données des trackers** : le tracker au dernier message résumé, ou seulement les sections choisies, ainsi que la date, l'heure et le lieu à chaque changement dans ces messages. Désactivé par défaut.
- **Entrées de lorebook** : les entrées toujours actives et celles dont les mots-clés apparaissent dans les messages résumés, quelle que soit la profondeur de recherche du lorebook. Désactivé par défaut.
- **Notes d'auteur** : les notes d'auteur actuelles du chat. Désactivé par défaut.

Comme les options d'affichage ci-dessous, ces choix s'appliquent à tous les chats Roleplay jusqu'à leur modification dans un chat. **Enregistrer par défaut** fait alors du choix de ce chat la valeur par défaut, et **Réinitialiser** y revient.

### Options d'affichage

- **En-têtes des résumés et plage présente** : identifie chaque entrée dans le prompt de réponse par ses messages, sa période et son titre, par exemple `Messages #40–#55 · Day 3 — The harbor`, et indique quels messages le prompt envoie en entier. Cette ligne va dans le bloc `<context>` juste avant le dernier message, avec les données des trackers, car elle change à chaque message. Désactivé par défaut. Ce choix s'applique à tous les chats Roleplay, sauf si tu le modifies dans un chat. **Enregistrer par défaut** fait alors du choix de ce chat la valeur par défaut, et **Réinitialiser** y revient.
- **Private notes** : permet aux résumés de conserver des faits connus seulement de certains personnages. Désactivé par défaut, avec **Enregistrer par défaut** et **Réinitialiser** comme ci-dessus. Voir [Notes privées](#private-notes).
- **Hide summarised messages** (masquer les messages résumés) : masque les messages bruts dès qu'un résumé les couvre. Désactivé par défaut.
- **Recent message tail** (derniers messages conservés) : garde ce nombre de messages parmi les plus récents visibles, même quand le masquage est actif. La valeur par défaut est 10. Tout nombre entier à partir de 0 fonctionne. Avec 0, tout le lot résumé est masqué. Plus la valeur est élevée, plus les prompts sont longs et coûteux.
- **Collapse hidden messages** (replier les messages masqués) : change l'apparence des messages masqués dans la transcription.

Le nombre de derniers messages conservés limite les messages résumés. Un message résumé plus ancien que ces derniers messages est exclu du prompt tout de suite, avant même que le prochain résumé ne le masque. Un message plus ancien qui n'est encore couvert par aucun résumé est toujours envoyé, car l'exclure reviendrait à le perdre. Quand il y a de tels messages, Summaries en affiche le nombre sous **Recent message tail**. Clique sur **Résumer les anciens messages** pour les résumer.

Avec **Drop old messages in steps** activé (Réglages du chat → Paramètres avancés), les derniers messages conservés sont comptés à partir du dernier message couvert par un résumé, au lieu du dernier message du chat. Les messages résumés quittent alors le prompt uniquement au tour où un nouveau résumé est enregistré : le début de l'historique reste donc identique entre les résumés et le cache du prompt continue de le réutiliser. Voir [Retirer les anciens messages par paliers](../prompts/generation-parameters.md#drop-old-messages-in-steps).

<a id="private-notes"></a>

### Notes privées

Certains faits ne sont connus que de certains personnages : un secret, un mensonge connu du seul menteur, une scène qu'un autre personnage a manquée. Avec **Private notes** activé, le modèle de résumé peut ajouter ces faits à une entrée sous forme de notes privées, chacune nommant les personnages qui les connaissent. Une note désigne les personnages par leur nom ; un nom qui ne correspond à aucun personnage du chat est écarté, et une note sans nom connu est également écartée.

Dans le prompt de réponse, chaque personnage ne voit que les notes qui le nomment, après le texte de résumé partagé, sous forme d'un bloc par groupe de personnages, par exemple `[Known only to Kaito: Kaito took the key from the desk.]`. Dans un chat de groupe fusionné, les personnages qui répondent ensemble partagent un seul prompt : chaque bloc apparaît une fois, marqué des personnages qu'il nomme, et le modèle est informé de qui le connaît plutôt que le bloc ne soit montré qu'à ces personnages. Les notes sont associées aux personnages d'après leur nom, donc deux personnages qui portent le même nom les partagent. Les agents à qui le résumé du chat est envoyé, Advanced Memory et les embeddings du résumé ne voient jamais les notes privées. Un agent qui modifie le prompt de réponse lit ce prompt tel quel, notes comprises.

Quand **Private notes** est activé, la carte **Prompt de résumé** reçoit un onglet **Private notes**. Son prompt indique au modèle de résumé ce qui est privé et comment rédiger chaque note. Le prompt intégré demande des faits à la troisième personne, avec une courte réplique réellement prononcée par le personnage lorsqu'elle illustre sa façon de parler, pour pouvoir retrouver sa voix plus tard. Choisis **Modifier** pour changer le prompt sur place, par exemple pour que chaque personnage garde un souvenir à la première personne ; cela fonctionne aussi dans un chat avec un seul personnage. **Réinitialiser par défaut** rétablit le prompt intégré. L'application ajoute le format de réponse après ton prompt : le modifier ne peut donc pas casser la lecture des notes. Ce prompt s'applique à tous les chats, et le prompt d'import de mémoire à long terme ne le reçoit jamais.

Déplie une entrée pour lire ses notes. Dans **Modifier**, change le texte d'une note, choisis qui la connaît, ajoute une note avec **Add private note** ou supprime-en une. Une entrée peut contenir des notes sans texte de résumé.

Quand des entrées sont combinées, seul le texte de résumé est raccourci. Leurs notes sont conservées telles quelles, chacune étiquetée avec l'entrée d'où elle vient, par exemple `Messages #12–#20 — The harbor`. Des entrées qui contiennent ensemble plus de 50 notes ne peuvent pas être combinées ; supprime d'abord quelques notes.

Désactiver **Private notes** arrête les nouvelles notes. Les notes déjà enregistrées restent dans leurs entrées et continuent d'atteindre leurs personnages ; supprime-les dans **Modifier** pour les retirer. Avec Advanced Memory activé, les réponses reçoivent les résumés par Advanced Memory, qui n'utilise que leur texte partagé : aucun personnage ne reçoit donc les notes privées.

<a id="semantic-retrieval"></a>

### Récupération sémantique

Les longs chats accumulent de nombreux résumés. Avec **Récupération sémantique** activé, une réponse conserve les résumés récents et ne rappelle que les anciens qui correspondent à la situation actuelle, au lieu de tous les envoyer. Il lui faut une source d'embeddings, la même que Memory Recall (voir [Définir la source d'embeddings](#set-the-embedding-source-optional)). Quand Advanced Memory est activé, il gère le rappel des résumés et ce réglage n'est pas utilisé.

- Les **Résumés récents** sont toujours conservés.
- **Anciens résumés** définit combien d'anciens résumés une réponse peut rappeler.
- **Seuil de pertinence** écarte les résumés rappelés dont la correspondance est trop faible.

Une réponse reçoit les deux types dans la section **Chat Summary** du preset, les résumés rappelés en premier. Pour envoyer ces derniers ailleurs, par exemple après l'historique du chat, ajoute un marqueur **Older Summaries** au preset. Voir [Déplacer les résumés rappelés avec Older Summaries](../prompts/presets.md#move-recalled-summaries-with-older-summaries).

Pour comparer les résumés à la conversation, Marinara transforme chacun en vecteur (un embedding) et l'enregistre avec le chat. Tant que la récupération sémantique est activée, chaque résumé reçoit son vecteur peu après son enregistrement ou sa modification, qu'il soit écrit par toi, créé automatiquement, par rattrapage ou par fusion. Sous les curseurs, Chat Summary indique combien de résumés en ont un, par exemple `12/15 summaries vectorized`, et quel modèle d'embeddings les crée :

- **Vectoriser les N manquants** crée les vecteurs manquants immédiatement. Utilise cette option après avoir activé la récupération sémantique dans un chat qui a déjà des résumés.
- **Tout revectoriser** recrée tous les vecteurs. Utilise cette option après un changement de modèle d'embeddings.

<a id="see-which-summaries-a-reply-used"></a>

### Voir quels résumés une réponse a utilisés

Sous **Chat Summary**, **Contexte actif** dans **Réglages du chat** liste les résumés utilisés pour la dernière réponse, comme les entrées de lorebook. La ligne de décompte indique leur nombre et leur volume approximatif en tokens. **Chat Summary** dans la liste du haut ouvre le panneau Chat Summary.

- **RECALLED** : un ancien résumé rappelé par la récupération sémantique, avec son score de correspondance, par exemple `Vector 0.312`.
- **RECENT** : un des résumés les plus récents, que la récupération sémantique conserve toujours.
- **ALWAYS** : envoyé parce que la récupération sémantique est désactivée, ou qu'elle est activée mais n'a pas pu choisir (par exemple, sans source d'embeddings).

Les résumés rappelés viennent en premier, puis les récents. Chaque ligne montre les messages couverts, comme `#12–#40`, et une ligne `Known only to …` pour chaque groupe de personnages nommé dans ses notes privées. Choisis une ligne pour lire son texte et ses notes. **Ouvrir** mène à cette entrée dans le panneau Chat Summary.

Une réponse écrite par une ancienne version de Marinara n'a pas cet enregistrement. Jusqu'à la prochaine réponse, Contexte actif montre les résumés reçus par toutes les réponses et signale que la liste est une estimation ; les résumés rappelés apparaissent après cette réponse. Avec Advanced Memory activé, Contexte actif affiche une seule ligne au lieu des entrées, car Advanced Memory décide de ce que chaque réponse reçoit.

<a id="when-messages-change"></a>

### Quand les messages changent

Chaque entrée de résumé mémorise le texte des messages qu'elle couvre. Quand tu modifies un de ces messages, passes à une autre version par swipe ou le supprimes, l'entrée affiche **Messages changed**. Masquer ou afficher un message ne compte pas. Le suivi des entrées écrites avant cet ajout commence lors de leur première vérification par Chat Summary : les modifications antérieures n'apparaissent donc pas.

Une entrée marquée propose deux boutons, et rien ne change tant que tu n'en choisis pas un :

- **Re-summarize** réécrit l'entrée à partir de ses messages, y compris ceux qu'elle masquait, avec le **Prompt de résumé** et les sources de contexte actuels. Un message que tu as toi-même masqué à l'IA reste exclu, et l'entrée cesse de le couvrir. L'entrée garde sa place dans la liste, reste activée ou désactivée et conserve les messages qu'elle masquait. Si tu l'as modifiée à la main, Chat Summary demande d'abord confirmation, car tes modifications sont remplacées. Il le demande aussi pour les entrées écrites avant le début du suivi, car il ne peut pas savoir si elles ont été modifiées. Avec **Private notes** activé, les nouvelles notes remplacent les anciennes ; sinon, l'entrée conserve ses notes. Une entrée couvrant plus de 500 messages ne peut pas être résumée à nouveau.
- **Keep as is** conserve le texte tel quel et efface la marque jusqu'au prochain changement des messages.

Fusionner une entrée marquée donne une entrée fusionnée elle aussi marquée. Avec Advanced Memory activé, les entrées ne sont jamais marquées : Advanced Memory maintient ses propres résumés à jour.

### Supprimer des messages

Supprimer des messages met aussi à jour les entrées de résumé, que les messages aillent ou non dans l'onglet **Corbeille** :

- Une entrée dont tous les messages sont supprimés est supprimée avec eux.
- Supprimer les derniers messages du chat supprime aussi chaque entrée qui couvre l'un d'eux, comme **Créer une branche ici** exclut ces entrées. Une entrée que tu as saisie avec **Écrire** sous **Derniers** ne couvre aucun message : elle reste donc en place.
- Une entrée qui perd certains de ses messages alors que d'autres restent est conservée telle quelle et affiche **Messages changed**. Voir [Quand les messages changent](#when-messages-change).

Les messages restants qu'une entrée supprimée masquait sont de nouveau affichés, comme lorsque tu supprimes toi-même l'entrée. Restaurer des messages depuis l'onglet **Corbeille** ne rétablit pas leurs entrées.

### Chats de groupe fusionnés

Dans un chat de groupe fusionné, une seule réponse parle pour tous les personnages. Une partie d'une entrée rédigée pour certains personnages, comme `{{#if char == "Kaito"}}…{{/if}}`, est conservée pour chaque personnage qu'elle concerne et indique qui la connaît, par exemple "known only to Kaito". Les parties que seul le **Narrator** (narrateur) d'Advanced Memory reçoit restent exclues. Dans les chats de groupe où les personnages répondent l'un après l'autre et dans les chats à un seul personnage, chaque personnage lit les entrées comme avant, et le Narrator lit toutes les parties.

## Résumés en Conversation

Les chats Conversation résument chaque journée du calendrier, puis regroupent les semaines terminées en un résumé de semaine. Le prompt ne contient ensuite que les résumés de semaine, les résumés de jour de la semaine en cours et les messages du jour. Ce traitement s'exécute automatiquement et ne peut pas être désactivé.

### Modifier les résumés

1. Ouvre un chat Conversation et clique sur **Réglages du chat**.
2. Repère **Summaries**.
3. Clique sur **Modifier les résumés**.

La fenêtre liste d'abord les semaines, puis les jours pas encore regroupés dans un résumé de semaine. Déplie une entrée pour modifier son texte **Résumé** et ses lignes **Détails clés**.

### Définir la fin d'une journée

- **Heure de changement de jour** : l'heure à laquelle une nouvelle journée commence pour les résumés. La valeur par défaut est 4 AM. Tu peux choisir n'importe quelle heure de 12 AM (minuit) à 11 AM. Les messages envoyés avant cette heure comptent pour la journée précédente. Choisis un moment où tu ne discutes pas. Si tu la changes alors que des résumés existent déjà, Marinara t'avertit que les anciens résumés ont utilisé l'heure précédente.
- **Fin des messages récents** : le nombre de messages les plus récents du jour qui restent mot pour mot après avoir été résumés. La valeur par défaut est 10. Plus la valeur est élevée, plus les prompts sont longs et coûteux.

### Compléter les jours manquants

Il arrive qu'une journée n'ait pas de résumé, par exemple après l'import d'un ancien chat. Dans la fenêtre, le panneau **Résumés manquants** contient un bouton **Rattrapage**. Il réessaie jusqu'à 14 journées récentes à la fois. Changer de modèle de résumé ne réécrit pas les entrées de jour ou de semaine existantes.

## Advanced Memory Recall (Roleplay et Game Mode)

<a id="fixing-memory-problems"></a>
<a id="optional-decision-model"></a>
<a id="deciding-who-sees-new-messages"></a>
<a id="turn-it-on"></a>
<a id="settings"></a>
<a id="prepare-existing-history"></a>
<a id="re-scan-scenes"></a>
<a id="character-recollections"></a>
<a id="in-game-mode"></a>
<a id="advanced-memory-reference"></a>
<a id="how-scenes-are-detected-and-summarized"></a>
<a id="the-live-window-and-the-budget"></a>
<a id="what-recall-returns"></a>
<a id="access-memories-for-this-chat"></a>
<a id="who-can-read-a-scene"></a>
<a id="how-decision-recall-works"></a>
<a id="preset-placement"></a>
<a id="limits"></a>

Advanced Memory Recall est un mode facultatif qui gère ensemble la fenêtre d'historique actuel, les résumés de continuité et les anciens extraits. Il découpe le chat en scènes, résume chaque scène terminée et rappelle les scènes et les messages exacts qui comptent pour chaque réponse. Il fonctionne sans l'interrupteur Agents et ne nécessite aucun agent téléchargeable. Sa configuration, ses réglages et sa référence ont leur propre guide : voir [Advanced Memory Recall](advanced-memory.md). Accède directement à [Résoudre les problèmes de mémoire](advanced-memory.md#fixing-memory-problems), [Modèle de décision facultatif](advanced-memory.md#optional-decision-model) ou [Décider qui voit les nouveaux messages](advanced-memory.md#deciding-who-sees-new-messages). Pour comprendre son fonctionnement, consulte la [Référence d'Advanced Memory](advanced-memory.md#advanced-memory-reference).

<a id="troubleshooting"></a>

## Dépannage

| Problème | Solution |
| --- | --- |
| Memory Recall ne rappelle rien | Vérifie qu'une source d'embeddings est configurée. Si des blocs affichent **Embedding unavailable**, définis un modèle dans **Semantic search (embeddings)** ou utilise le modèle intégré. Voir [Configuration de Sidecar](../connections/local-model.md). |
| Des blocs affichent **Waiting for vector** | Laisse-leur le temps. Les empreintes sont créées après les réponses tant que **Mémoire** est sur **Simple**. |
| Rien ne semble lié | Le rappel n'ajoute que les souvenirs étroitement liés. Ne rien ajouter est normal. |
| Memory Recall n'ajoute rien tant que le chat est court | C'est normal. Le rappel n'ajoute que les messages qui ne tiennent plus dans la fenêtre de contexte. Voir [Ce que Memory Recall ajoute](#what-memory-recall-adds). |
| Le rappel s'est dégradé après un changement de modèle d'embeddings | Utilise l'icône de reconstruction dans **Memories for This Chat**. |
| Les résumés ne se génèrent pas | Le chat a besoin d'une connexion texte qui fonctionne. **Summaries** en Roleplay utilise **Summary Provider**. Si aucune ne fonctionne, la génération est ignorée. |
| Les résumés de l'IA n'apparaissent jamais | **Examiner les sorties des agents** attend peut-être ton approbation. |
| Un résumé est bloqué | Les résumés qui échouent sont réessayés après un délai. Lance **Résumer les anciens messages** (Roleplay) ou **Backfill** (Conversation). |

Pour les autres problèmes, voir [Résoudre les problèmes de Marinara Engine](../TROUBLESHOOTING.md).

## Guides associés

- [Configuration de Sidecar](../connections/local-model.md)
- [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md)
- [Mode Conversation : premiers pas](../conversation/getting-started.md)
- [Mode Roleplay : premiers pas](../roleplay/getting-started.md)
- [Résoudre les problèmes de Marinara Engine](../TROUBLESHOOTING.md)
