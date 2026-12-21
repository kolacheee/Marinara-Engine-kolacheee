# Mémoire et résumés de chat

Chaque modèle d'IA ne peut lire qu'une quantité limitée de texte à la fois, appelée la fenêtre de contexte. Dans un long chat (une conversation enregistrée), les messages les plus anciens en sortent et l'IA les oublie. Marinara Engine (appelé simplement Marinara dans la suite) a plusieurs façons de ramener cet historique. Ce guide montre comment activer chacune d'elles et comment la réparer quand elle ne fonctionne pas.

## Quelle fonction de mémoire choisir ?

Commence par **Memory Recall**. Il fonctionne sans configuration supplémentaire, car la **Recherche propre à Marinara** s'exécute sur ton ordinateur (sauf sur les builds Lite et Android). Ajoute des résumés quand les chats deviennent très longs.

| Fonction | Ce qu'elle fait | Disponible en |
| --- | --- | --- |
| **Memory Recall** | Recherche, dans les anciens messages qui ne tiennent plus dans le prompt, les passages liés à ce que tu viens de dire et les ajoute. | Tous les modes |
| **Summaries** (Roleplay) | Remplace les anciens messages par de courts récapitulatifs. | Roleplay |
| **Summaries** (Conversation) | Résume chaque journée, puis chaque semaine. Toujours actif. | Conversation |
| **Advanced Memory Recall** | Gère ensemble l'historique actuel, les résumés de scènes et les extraits rappelés. Facultatif, et utilisé à la place de Memory Recall. | Roleplay et Game Mode |

Memory Recall et les résumés font des choses différentes et peuvent fonctionner ensemble. Memory Recall et Advanced Memory Recall ne peuvent pas fonctionner ensemble : ils forment donc un seul choix dans **Réglages du chat → Memory Recall**, où **Mémoire** propose **Désactivée**, **Simple** ou **Avancée**.

- **Simple** correspond à Memory Recall : il rappelle les anciens messages pertinents et les ajoute au prompt.
- **Avancée** correspond à Advanced Memory Recall : il crée et actualise des souvenirs pour les longs chats Roleplay. Ce choix n'apparaît qu'en Roleplay et en Game Mode. Les chats Conversation proposent **Désactivée** et **Simple**.
- **Désactivée** ne rappelle rien.

Changer de mode conserve les souvenirs préparés par chacun. Les chats Game Mode ont Memory Recall et, en option, Advanced Memory Recall (voir [En Game Mode](#in-game-mode)). Ils n'ont pas de fonction de résumé propre.

## Memory Recall

Memory Recall utilise des embeddings. Un embedding est une empreinte numérique du sens d'un message. Marinara stocke les anciens messages en petits groupes appelés blocs (chunks). Marinara compare l'empreinte de ton nouveau message aux empreintes stockées, puis ajoute au prompt les blocs les plus proches.

### Activer Memory Recall

1. Ouvre un chat et clique sur **Réglages du chat**.
2. Repère la section **Memory Recall**.
3. Règle **Mémoire** sur **Simple**.

Ce réglage est propre à chaque chat. Il est sur **Simple** au départ dans les chats Conversation, ainsi que dans les chats Roleplay ou Game qui ont une scène active. Il est sur **Désactivée** au départ dans les autres chats. **Désactivée** arrête le rappel, mais ne supprime pas les souvenirs stockés.

Si ça n'a pas marché : Memory Recall a besoin d'une source d'embeddings (section suivante). Si tu n'en définis aucune, Marinara utilise la **Recherche propre à Marinara** : la plupart des gens peuvent donc sauter cette section. Vérifie que la section **Memory Recall** apparaît bien. Certaines builds pour conteneurs, appelées Marinara Lite, la désactivent complètement.

### Définir la source d'embeddings (facultatif)

Memory Recall a besoin d'un modèle qui fabrique les empreintes. Si tu ne définis rien, Marinara utilise la **Recherche propre à Marinara** (voir plus bas), la solution simple pour la plupart des gens. Pour utiliser plutôt un service, règle-le sur un compte, pas dans les réglages du chat.

Avant de commencer : il te faut une connexion qui propose des embeddings. Voir [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md).

1. Ouvre **Connexions** et clique sur le modèle pour ouvrir **Modifier le modèle**.
2. Clique sur **Plus** et repère **Recherche sémantique (embeddings)**.
3. Saisis un nom de modèle d'embeddings, par exemple `text-embedding-3-small`.
4. Facultatif : renseigne **Embedding endpoint URL** (URL du point d'accès des embeddings) pour changer l'adresse.
5. Facultatif : utilise le menu **Embedding provider** (fournisseur d'embeddings) pour emprunter la clé et l'adresse d'une autre connexion. **Same as this provider** (comme ce fournisseur) garde celles de cette connexion.

Certains services ne proposent pas d'embeddings. Marinara te demande alors de choisir une connexion d'embeddings dédiée, par exemple une connexion compatible OpenAI, Google ou le modèle intégré.

Pour utiliser une même source partout, choisis-la pour la tâche **Embeddings** sur la page **Tâches** de **Connexions** (**Tâches ›** sous **Modèle principal**). Les connexions qui n'ont pas de modèle d'embeddings propre l'utilisent. Le réglage propre à une connexion garde la priorité.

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

- Marinara stocke les blocs en arrière-plan dès qu'une source d'embeddings existe, même si **Mémoire** est sur **Désactivée**. Ce choix décide seulement si les souvenirs sont ajoutés au prompt.
- Il faut au moins 5 nouveaux messages pour créer un bloc.
- Les correspondances faibles sont écartées : le rappel peut donc ne rien renvoyer alors que des souvenirs existent. Seule une petite part du prompt sert aux souvenirs rappelés.
- Après un changement de modèle d'embeddings, les anciens blocs ne correspondent plus. Reconstruis-les.
- Supprimer les messages d'un chat supprime aussi ses blocs.

## Résumés en Roleplay

En Roleplay, la section **Summaries** (résumés) compresse les anciens messages en courts récapitulatifs appelés entrées de résumé. Chaque entrée peut être écrite par l'IA ou par toi, et chacune peut être activée ou désactivée.

Ouvre **Réglages du chat** et déplie **Summaries**, sous **Lorebooks**. Sur un ordinateur, tu peux l'ouvrir dans sa propre fenêtre. Voir [Vue d'ensemble des Chat Settings](../chats/chat-settings.md#popping-a-section-out-into-its-own-window).

### Créer une entrée de résumé

1. Sous **Summary Scope** (portée du résumé), choisis **Last** (derniers) pour les messages les plus récents, ou **Range** (plage) pour une plage de messages.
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

**Combiner automatiquement les anciens résumés** est désactivé par défaut. Active-le et règle **Quand il y en a plus de** (10 au départ, de 2 à 100). Lorsqu’un nouveau résumé automatique dépasse ce nombre de résumés actifs hors chapitres, tous sauf le dernier deviennent un **Chapitre** avec ton **Prompt de fusion**. Le chapitre conserve les messages couverts dans l’ordre et porte l’étiquette **Chapitre**. Les regroupements suivants le laissent intact, évitant de résumer sans cesse les premiers événements et de perdre leurs détails. Ce n’est que lorsque les chapitres dépassent eux-mêmes ce nombre que tous sauf le dernier sont regroupés, ce qui demande un long chat. Cela suit immédiatement l’enregistrement du résumé, quand le bloc change déjà, sans casser davantage le cache du prompt. En cas d’échec, les entrées restent intactes.

### Prompt, fournisseur et taille de sortie des résumés

- **Summary Prompt** (prompt de résumé) : clique sur **Edit** pour changer les instructions que l'IA suit. Clique sur **Templates** (modèles) pour gérer les prompts enregistrés avec **New template** (nouveau modèle), **Duplicate** (dupliquer), **Edit** et **Delete**. Les modèles sont globaux : en choisir un dans un chat Roleplay change le prompt de tous les chats Roleplay.
- **Summary Provider** (fournisseur de résumés) : la connexion qui rédige les résumés. Elle utilise d'abord ta connexion d'agent par défaut, puis celle du chat.
- **Maximum output size** (taille de sortie maximale) : la longueur maximale d'un résumé. La valeur par défaut est 4096 tokens. La plage va de 1 à 32768.

### Sources de contexte

Ce que le modèle de résumé reçoit en plus du prompt et des messages à résumer, choisi comme les sources de contexte d'un agent. Chaque demande de résumé liste aussi les noms de tous les personnages du chat, même ceux absents de la scène actuelle, pour utiliser les bons noms. Cela s'applique à **Générer**, **Plage**, **Backfill** et aux résumés automatiques ; **Combiner** ne reçoit rien de tout cela.

- **Personnages** : les fiches de tous les personnages du chat. **Résumé public** envoie uniquement chaque nom et son résumé public. Activé sur Résumé public par défaut.
- **Persona** : la fiche de ton persona, en **Résumé public** ou **Fiche complète**. Activé sur Résumé public par défaut.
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

Avec **Drop Old Messages in Steps** activé (Réglages du chat → Paramètres avancés), les derniers messages conservés sont comptés à partir du dernier message couvert par un résumé, au lieu du dernier message du chat. Les messages résumés quittent alors le prompt uniquement au tour où un nouveau résumé est enregistré : le début de l'historique reste donc identique entre les résumés et le cache du prompt continue de le réutiliser. Voir [Retirer les anciens messages par paliers](../prompts/generation-parameters.md#drop-old-messages-in-steps).

### Notes privées

Certains faits ne sont connus que de certains personnages : un secret, un mensonge connu du seul menteur, une scène qu'un autre personnage a manquée. Avec **Private notes** activé, le modèle de résumé peut ajouter ces faits à une entrée sous forme de notes privées, chacune nommant les personnages qui les connaissent. Une note désigne les personnages par leur nom ; un nom qui ne correspond à aucun personnage du chat est écarté, et une note sans nom connu est également écartée.

Dans le prompt de réponse, chaque personnage ne voit que les notes qui le nomment, après le texte partagé du résumé, dans un bloc par groupe de personnages, par exemple `[Known only to Kaito: Kaito took the key from the desk.]`. Dans un chat de groupe fusionné, les personnages qui répondent ensemble partagent un prompt : chaque bloc apparaît une fois, marqué avec les personnages qu'il nomme, et le modèle est informé de qui le connaît au lieu de ne le montrer qu'à eux. Les notes suivent le nom du personnage, donc deux personnages portant le même nom les partagent. Les agents qui reçoivent le résumé du chat, Advanced Memory et les embeddings du résumé ne voient jamais les notes privées. Un agent qui modifie le prompt de réponse le lit tel quel, notes comprises.

Quand **Private notes** est activé, la carte **Prompt de résumé** reçoit un onglet **Private notes**. Son prompt indique au modèle de résumé ce qui est privé et comment rédiger chaque note. Le prompt intégré demande des faits à la troisième personne, avec une courte réplique réellement prononcée par le personnage lorsqu'elle illustre sa façon de parler, pour pouvoir retrouver sa voix plus tard. Choisis **Modifier** pour changer le prompt sur place, par exemple pour que chaque personnage garde un souvenir à la première personne ; cela fonctionne aussi dans un chat avec un seul personnage. **Réinitialiser par défaut** rétablit le prompt intégré. L'application ajoute le format de réponse après ton prompt : le modifier ne peut donc pas casser la lecture des notes. Ce prompt s'applique à tous les chats, et le prompt d'import de mémoire à long terme ne le reçoit jamais.

Déplie une entrée pour lire ses notes. Dans **Modifier**, change le texte d'une note, choisis qui la connaît, ajoute une note avec **Add private note** ou supprime-en une. Une entrée peut contenir des notes sans texte de résumé.

Quand des entrées sont fusionnées, seul le texte du résumé est raccourci. Leurs notes sont conservées telles quelles, chacune indiquant l'entrée dont elle provient, comme `Messages #12–#20 — The harbor`. Les entrées qui contiennent ensemble plus de 50 notes ne peuvent pas être fusionnées ; supprime d'abord quelques notes.

Désactiver **Private notes** arrête la création de notes. Les notes déjà enregistrées restent dans leurs entrées et parviennent toujours aux personnages concernés ; supprime-les dans **Modifier** pour les retirer. Avec Advanced Memory activé, les réponses reçoivent les résumés via Advanced Memory, qui utilise seulement leur texte partagé : les notes privées ne parviennent donc à personne.

### Récupération sémantique

Les longs chats accumulent de nombreux résumés. Avec **Récupération sémantique** activé, une réponse conserve les résumés récents et ne rappelle que les anciens qui correspondent à la situation actuelle, au lieu de tous les envoyer. Il lui faut une source d'embeddings, la même que Memory Recall (voir [Définir la source d'embeddings](#set-the-embedding-source-optional)). Quand Advanced Memory est activé, il gère le rappel des résumés et ce réglage n'est pas utilisé.

- Les **Résumés récents** sont toujours conservés.
- **Anciens résumés** définit combien d'anciens résumés une réponse peut rappeler.
- **Seuil de pertinence** écarte les résumés rappelés dont la correspondance est trop faible.

Une réponse reçoit les deux types dans la section **Chat Summary** du preset, les résumés rappelés en premier. Pour envoyer ces derniers ailleurs, par exemple après l'historique du chat, ajoute un marqueur **Older Summaries** au preset. Voir [Déplacer les résumés rappelés avec Older Summaries](../prompts/presets.md#move-recalled-summaries-with-older-summaries).

Pour comparer les résumés à la conversation, Marinara transforme chacun en vecteur (un embedding) et l'enregistre avec le chat. Tant que la récupération sémantique est activée, chaque résumé reçoit son vecteur peu après son enregistrement ou sa modification, qu'il soit écrit par toi, créé automatiquement, par rattrapage ou par fusion. Sous les curseurs, Chat Summary indique combien de résumés en ont un, par exemple `12/15 summaries vectorized`, et quel modèle d'embeddings les crée :

- **Vectoriser les N manquants** crée les vecteurs manquants immédiatement. Utilise cette option après avoir activé la récupération sémantique dans un chat qui a déjà des résumés.
- **Tout revectoriser** recrée tous les vecteurs. Utilise cette option après un changement de modèle d'embeddings.

### Voir quels résumés une réponse a utilisés

Sous **Chat Summary**, **Contexte actif** dans **Réglages du chat** liste les résumés utilisés pour la dernière réponse, comme les entrées de lorebook. La ligne de décompte indique leur nombre et leur volume approximatif en tokens. **Chat Summary** dans la liste du haut ouvre le panneau Chat Summary.

- **RECALLED** : un ancien résumé rappelé par la récupération sémantique, avec son score de correspondance, par exemple `Vector 0.312`.
- **RECENT** : un des résumés les plus récents, que la récupération sémantique conserve toujours.
- **ALWAYS** : envoyé parce que la récupération sémantique est désactivée, ou qu'elle est activée mais n'a pas pu choisir (par exemple, sans source d'embeddings).

Les résumés rappelés viennent en premier, puis les récents. Chaque ligne montre les messages couverts, comme `#12–#40`, et une ligne `Known only to …` pour chaque groupe de personnages nommé dans ses notes privées. Choisis une ligne pour lire son texte et ses notes. **Ouvrir** mène à cette entrée dans le panneau Chat Summary.

Une réponse écrite par une ancienne version de Marinara n'a pas cet enregistrement. Jusqu'à la prochaine réponse, Contexte actif montre les résumés reçus par toutes les réponses et signale que la liste est une estimation ; les résumés rappelés apparaissent après cette réponse. Avec Advanced Memory activé, Contexte actif affiche une seule ligne au lieu des entrées, car Advanced Memory décide de ce que chaque réponse reçoit.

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

Les chats Conversation résument chaque journée du calendrier, puis regroupent les semaines terminées en un résumé de semaine. Le prompt ne contient ensuite que les résumés de semaine, les résumés de jour de la semaine en cours et les messages du jour. Ce traitement tourne tout seul et ne peut pas être désactivé.

### Modifier les résumés

1. Ouvre un chat Conversation et clique sur **Réglages du chat**.
2. Repère **Summaries**.
3. Clique sur **Modifier les résumés**.

La fenêtre liste d'abord les semaines, puis les jours pas encore rattachés à une semaine. Déplie une entrée pour modifier son texte **Summary** (résumé) et ses lignes **Key Details** (détails clés).

### Définir la fin d'une journée

- **Heure de changement de jour** : l'heure à laquelle une nouvelle journée commence pour les résumés. La valeur par défaut est 4 AM. Tu peux choisir n'importe quelle heure de 12 AM (minuit) à 11 AM. Les messages envoyés avant cette heure comptent pour la journée précédente. Choisis un moment où tu ne discutes pas. Si tu la changes alors que des résumés existent déjà, Marinara t'avertit que les anciens résumés ont utilisé l'heure précédente.
- **Fin des messages récents** : le nombre de messages les plus récents du jour qui restent mot pour mot après avoir été résumés. La valeur par défaut est 10. Plus la valeur est élevée, plus les prompts sont longs et coûteux.

### Compléter les jours manquants

Il arrive qu'une journée n'ait pas de résumé, par exemple après l'import d'un ancien chat. Dans la fenêtre, le panneau **Missing Summaries** (résumés manquants) contient un bouton **Backfill** (rattraper). Il réessaie jusqu'à 14 journées récentes à la fois. Changer de modèle de résumé ne réécrit pas les entrées de jour ou de semaine existantes.

## Advanced Memory Recall (Roleplay et Game Mode)

Advanced Memory Recall est un mode facultatif qui gère ensemble la fenêtre d'historique actuel, les résumés de continuité et les anciens extraits. C'est le choix **Avancée** de **Mémoire**, à la place de **Simple** (Memory Recall). Il découpe le chat en scènes, résume chaque scène terminée et rappelle les scènes et les messages exacts qui comptent pour chaque réponse. Il fonctionne sans l'interrupteur Agents et ne nécessite aucun agent téléchargeable.

### L'activer

1. Ouvre **Réglages du chat → Memory Recall**.
2. Règle **Mémoire** sur **Avancée**. Ses réglages s'affichent en dessous. Tu peux aussi régler **Mémoire** sur la page de configuration Roleplay, sous Agents.
3. Règle **Maximum allowed context before compression (tokens)** (contexte maximal autorisé avant compression, en tokens) dans les limites de la fenêtre de contexte de ton modèle.
4. Règle **Summary and recall budget (tokens)** (budget des résumés et du rappel, en tokens) dans les limites de ce plafond.
5. Facultatif : choisis un **Helper model** (modèle auxiliaire).

Pour un chat qui a déjà un historique, clique d'abord sur **Prepare existing history** (préparer l'historique existant), décrit plus bas. Les réglages et la progression s'affichent à la fois dans l'assistant et dans le panneau latéral **Réglages du chat**, sur ordinateur comme sur mobile. La consultation des archives reste dans le panneau latéral.

### Réglages

| Réglage | Par défaut | Rôle |
| --- | --- | --- |
| **Maximum allowed context before compression (tokens)** | 65 000 | Quand le prompt sortant atteint cette taille, le contexte le plus ancien est coupé et résumé pour le rappel. |
| **Summary and recall budget (tokens)** | 6 500 | La part du contexte consacrée aux souvenirs. Au moins 10% du maximum est recommandé. |
| **Helper model** | Connexion des agents, puis connexion du chat | Prend les décisions de scène, rédige les résumés et gère la continuité. |
| **Maximum recalled scenes** (maximum de scènes rappelées) | 3 | Plafond du nombre de scènes rappelées par réponse. 0 désactive le rappel facultatif des scènes. |
| **Moving context** (contexte mobile) | 3 à 5 messages | Messages de chaque extrait rappelé. 0 pour les deux donne des résumés sans extraits. |
| **Standalone scene check interval (messages)** (intervalle de vérification de scène autonome, en messages) | 5 | Nombre de nouveaux messages entre deux vérifications de scène. |
| **Use Decision model** (utiliser un modèle de décision) | Désactivé | Permet à un modèle de décision de trouver les fins de scène et de choisir les souvenirs. |
| **Decide who sees new messages** (décider qui voit les nouveaux messages) | Désactivé | Uniquement dans les chats de groupe où les personnages répondent l'un après l'autre. |
| **Character recollections** (souvenirs personnels des personnages) | Désactivé | Donne à chaque personnage son propre souvenir d'une scène. |

La valeur par défaut du budget est 10% du maximum par défaut. Modifier le maximum ensuite ne la change pas. Le plafond couvre tout le prompt sortant estimé : instructions, messages, contexte rappelé, outils et pièces jointes. Les tokens de réponse et la marge de sécurité sont comptés à part. C'est une estimation, pas un décompte exact du tokenizer ni une limite de facturation.

Tous les appels de résumé de la mémoire utilisent **Summaries → Maximum output size** (Roleplay), avec au moins 8 196 tokens de sortie pour laisser de la place au raisonnement.

### Préparer l'historique existant

1. Clique sur **Prepare existing history**. Les modèles retenus s'affichent avant le début.
2. Patiente. Le traitement parcourt l'ancien historique par lots et affiche son étape actuelle.
3. Utilise **Cancel** (annuler) pour l'arrêter. Le travail terminé est conservé. Utilise **Resume** (reprendre) pour continuer, même après avoir fermé le panneau latéral, redémarré le serveur ou mis à jour l'application.

Un appel au modèle qui échoue conserve la mémoire valide précédente et affiche une erreur pour réessayer. Ne réinitialise pas la mémoire après un échec : **Resume** réutilise les résumés terminés. La dernière scène en cours reste ouverte et sera résumée à sa fermeture.

Si l'historique récupéré change une scène couverte par une correction manuelle, désactive ce souvenir pour garder son texte comme référence, ou supprime-le, puis prépare de nouveau l'historique. **Fix** (corriger) ignore cette scène et la liste au lieu de s'arrêter.

Une branche créée à partir d'un chat préparé, par exemple avec **Branch from here** (créer une branche ici), garde son Advanced Memory. Une branche créée à l'intérieur d'une scène rouvre cette scène : son ancien résumé est supprimé et un nouveau est écrit à sa fermeture. Un chat Roleplay importé depuis un fichier Marinara **JSONL** contenant un chat entier garde lui aussi son Advanced Memory. Les autres chats importés sont préparés comme d'habitude. Voir [Exporter et importer des chats](../chats/export-import.md).

Supprimer des messages dans un chat Roleplay met à jour son Advanced Memory de la même façon, sans appel au modèle, que les messages aillent ou non dans l'onglet **Corbeille** :

- Une scène dont tous les messages sont supprimés perd son résumé et tous les autres souvenirs qui la concernent.
- Supprimer les derniers messages du chat à l'intérieur d'une scène terminée rouvre cette scène, même si elle avait déjà perdu des messages lors d'une suppression précédente. Son ancien résumé est supprimé et un nouveau est écrit à sa fermeture. Les scènes précédentes gardent leurs résumés.
- Une scène qui perd certains messages alors que des messages ultérieurs restent conserve son résumé et est signalée comme un problème de mémoire. Voir [Corriger les problèmes de mémoire](#fixing-memory-problems).

Restaurer des messages depuis l'onglet **Corbeille** ne rétablit pas les souvenirs effacés par la suppression. Les messages restaurés à la fin du chat rejoignent la scène en cours et sont traités comme de nouveaux messages. Un message restauré plus tôt dans le chat n'est pas réexaminé pour détecter un changement de scène. Les souvenirs qu'une scène a gardés alors que certains de ses messages étaient supprimés peuvent de nouveau être pris en compte une fois tous ces messages rétablis.

### Corriger les problèmes de mémoire

Quand quelque chose est cassé dans la mémoire d'un chat, un point fixe de ta couleur d'accentuation apparaît sur le bouton **Réglages du chat**, et une notification indique combien de scènes posent problème. Chaque série de problèmes n'est annoncée qu'une fois, et le point reste affiché jusqu'à ce qu'ils soient réglés. Dans **Réglages du chat → Memory Recall**, les problèmes sont listés au-dessus des réglages. **Access memories for this chat** affiche le même point.

Appuie sur **Fix**, dans la notification ou dans la liste, pour réparer toutes les scènes signalées en une seule passe. La réparation utilise le **Helper model**. **Pause processing** (suspendre le traitement) l'interrompt et **Resume processing** (reprendre le traitement) la poursuit. Fix :

- redemande à l'auxiliaire qui était présent dans les scènes marquées **Check who was there** (vérifier qui était là). S'il ne peut toujours pas trancher, personne n'obtient d'accès et la scène est listée pour toi ;
- vérifie qui était présent dans les anciennes scènes enregistrées avant l'existence des vérifications de participants ;
- rédige de nouveaux résumés pour les scènes dont les messages, les messages masqués, les noms des personnages ou les résumés sur lesquels elles s'appuient ont changé, ainsi que pour les scènes terminées sans résumé. Les résumés que tu as supprimés restent supprimés ;
- reprend le travail de mémoire qui s'est arrêté sur une erreur.

Fix ne réécrit jamais un résumé que tu as modifié à la main. Il le liste sous **need your review** (à vérifier) et continue. Il ne peut pas changer des réglages à ta place, comme la plage de connaissance d'un personnage ou le choix d'une connexion de décision qui fonctionne.

Quand Fix a terminé, il affiche "Advanced Memory fixed N scenes" et les numéros des scènes à vérifier. Sélectionne un numéro pour ouvrir cette scène dans **Access memories for this chat**. Si Réglages du chat était fermé, une notification avec **Show** (afficher) t'y amène. Le Fix suivant ne redemande rien sur une scène que Fix n'a pas pu trancher : enregistre donc toi-même l'accès de ses personnages.

### Réanalyser les scènes

Si des changements de scène ont été manqués, par exemple quand une scène ne s'est jamais terminée, utilise **Re-scan scenes** (réanalyser les scènes) dans **Réglages du chat → Memory Recall**.

1. Saisis le numéro du premier et du dernier message à vérifier. Au départ, la plage couvre la scène en cours.
2. Appuie sur **Re-scan** (réanalyser).

Advanced Memory retrouve les changements de scène dans ces messages et résume les scènes qui ont changé. Il utilise le modèle de décision quand **Use Decision model** est activé, et le modèle auxiliaire sinon. Les scènes hors de la plage gardent leurs limites et leurs résumés. Si un résumé que tu as modifié devait changer, la réanalyse s'arrête et nomme cette scène.

### Modèle de décision facultatif

Un modèle de décision est un petit modèle qui répond à des questions par oui ou par non. Cette option est désactivée par défaut et enregistrée pour chaque chat Roleplay.

1. Active **Use Decision model** dans Advanced Memory.
2. Choisis un modèle dans **Memory Decision connection** (connexion de décision pour la mémoire). Sous **Built-in model** (modèle intégré), la liste propose les mêmes modèles que le **Decision model** (modèle de décision) global. Un modèle qui ne peut pas encore répondre est grisé et indique pourquoi, et un modèle arrêté démarre quand il est sollicité. Sous **Connections**, elle affiche tes connexions de décision enregistrées. Voir [Modèles de décision](../connections/decision-models.md).

Ce choix est distinct du réglage global de décision par défaut.

Le modèle identifie les limites de scène pendant la préparation de l'historique et la vérification des scènes en cours. Avant une nouvelle réponse, il choisit les souvenirs en deux passes. Voir [Fonctionnement du rappel par décision](#how-decision-recall-works) pour les détails.

Les connexions de services hébergés reçoivent le texte récent de la conversation et les récapitulatifs ou messages présélectionnés à évaluer, et peuvent facturer plusieurs requêtes pour une réponse. Le rappel filtre les accès des personnages avant d'envoyer les candidats.

### Décider qui voit les nouveaux messages

Dans un chat de groupe Roleplay où les personnages répondent l'un après l'autre, Advanced Memory peut décider quels personnages voient chaque nouveau message. Tu n'as alors pas à masquer chaque réplique à un personnage qui a quitté la scène. Les chats de groupe fusionnés et les chats à un seul personnage ne proposent pas cette option.

1. Active **Decide who sees new messages** dans Advanced Memory.

Chaque nouveau message, le tien ou celui d'un personnage, est masqué aux personnages qui ne sont pas dans la scène. Le résultat utilise le même masquage **Hide from AI** (masquer à l'IA) par personnage que le bouton du message lui-même : le marqueur en forme d'œil barré montre donc qui ne peut pas le voir. Pour ton message, la décision est prise dès que tu l'envoies. Pour les messages précédents, elle est prise avant que le personnage suivant réponde.

- Le **Narrator** choisi ici et le **Narrator character** (personnage narrateur) choisi dans les réglages des commandes Roleplay voient tous les messages. L'auteur d'un message voit toujours son propre message. Le destinataire d'un murmure qui n'est pas dans la scène reçoit quand même le murmure.
- Avec **Use Decision model** activé, on demande à ce modèle, pour chaque personnage, s'il ne peut clairement ni voir ni entendre le message. Un personnage que l'histoire ne place jamais dans la scène compte comme étant ailleurs. Sinon, c'est le **Helper model** qui décide. Un message n'est masqué que si le modèle en est sûr.
- Le modèle lit les messages déjà échangés dans la scène en cours, et au moins les quelques messages précédents. Il reçoit aussi la liste des personnages qui ont parlé depuis le début de la scène. Cette liste n'est qu'une indication : un personnage qui écoute en silence compte quand même comme présent.
- Si tu modifies toi-même le réglage **Hide from AI** d'un message, ou si tu utilises `/hide` ou `/unhide`, ton choix est conservé et Advanced Memory ne modifie plus jamais ce message.
- Chaque message ne fait l'objet que d'une seule décision. Si le modèle échoue ou ne répond pas à temps, rien n'est masqué et l'erreur est inscrite dans le log (le journal du serveur).

Avec Advanced Memory activé, une nouvelle réponse de personnage peut changer de scène ou de point de vue grâce à une ligne de séparation comme `***`, `---` ou `* * *`. La réponse est alors enregistrée sous forme de messages distincts du même personnage, un par partie.

- Chaque partie a son propre public. **Decide who sees new messages**, **Hide from AI** et les murmures s'appliquent à chaque partie.
- L'auteur voit toujours toutes les parties. Masque-lui toi-même une partie s'il ne doit pas la voir.
- La ligne de séparation reste en haut de la partie qui la suit. Une séparation à l'intérieur d'un bloc de code ou d'un bloc HTML comme `<details>` ne compte pas.
- La réflexion de la réponse s'affiche sur la première partie. Elle n'est pas renvoyée au modèle, même avec **Exclure le raisonnement passé** désactivé.
- Les informations du message, les trackers et les résultats des agents vont avec la dernière partie.
- Les agents de réécriture comme Prose Guardian réécrivent chaque partie séparément. Avec **Retenir le message jusqu'à la réécriture** activé, chaque partie attend sa propre réécriture. Si une réécriture échoue, cette partie reste telle qu'elle a été écrite.
- La lecture automatique à voix haute lit toutes les parties dans l'ordre.
- Faire un swipe sur une partie (demander une réponse alternative) ou la régénérer crée une nouvelle version de ce seul message. Pour une partie antérieure, la nouvelle version garde le texte situé avant la première séparation.
- Continue et Impersonate ne découpent jamais la réponse.

### Souvenirs personnels des personnages

Active **Character recollections** pour donner à chaque personnage son propre souvenir d'une scène. Cette option est désactivée par défaut.

- Chaque personnage présent dans une scène terminée en reçoit un court souvenir, d'environ 50 à 100 mots, écrit à la première personne et avec sa propre voix. Sa fiche de personnage détermine ce qu'il remarque. Le **Narrator**, ton persona et les personnages qui étaient ailleurs n'en reçoivent aucun.
- Le modèle ne doit utiliser que ce que chaque personnage pouvait savoir. Un souvenir personnel qui recopie quatre mots d'affilée de quelque chose que son personnage ne pouvait pas savoir est écarté. Un fait redit avec d'autres mots n'est protégé que par les instructions.

Comment ils restent exacts :

- Un souvenir personnel ne compte que tant que son personnage peut lire exactement ce qu'il pouvait lire au moment où ce souvenir a été écrit. Si un message de la scène lui est ensuite masqué ou affiché, un souvenir généré est réécrit. Un souvenir que tu as modifié reste hors des prompts jusqu'à ce que tu le vérifies et l'enregistres de nouveau.
- Les souvenirs personnels d'une nouvelle scène viennent de la même requête que son résumé. Si une fiche de personnage est trop volumineuse pour ça, ils suivent dans leurs propres requêtes. Un personnage dont la fiche occupe plus de la moitié de la place dont le modèle auxiliaire dispose pour la scène n'en reçoit aucun.
- L'activer dans un chat dont les scènes sont déjà résumées ajoute des souvenirs personnels une scène à la fois ; la progression s'affiche sous le nom **Writing character recollections**. Les résumés de scènes ne changent jamais. **Resume** relance les scènes qui ont échoué.
- Si le modèle n'écrit rien d'utilisable, la scène garde un souvenir personnel vide jusqu'à ce que son résumé ou le texte que le personnage peut lire change. Tu peux en écrire un dans **Access memories for this chat**.

Où ils apparaissent et ce qu'ils coûtent :

- Les souvenirs personnels n'apparaissent qu'avec les scènes rappelées, sous le résumé de la scène et avant son extrait, une ligne par personnage. Dans un chat de groupe où les personnages répondent l'un après l'autre, un personnage ne voit que le sien. Dans une réponse fusionnée, chaque personnage présent qui se souvient de la scène figure avec son nom.
- Ils comptent dans **Summary and recall budget**. Les résumés passent en premier, puis les souvenirs personnels, puis les extraits. Les extraits rétrécissent d'abord, puis des souvenirs personnels entiers sont retirés. Un souvenir personnel n'est jamais tronqué.
- Les souvenirs personnels ne vont jamais dans les **Chat Summaries** et ne décident jamais des scènes rappelées.
- Après un changement du résumé d'une scène, ses souvenirs personnels générés sont réécrits pour au plus trois scènes après chaque réponse, en commençant par les plus récentes. **Prepare existing history**, **Re-scan scenes** et **Resume** les réécrivent tous.

Modifier et désactiver :

- Dans **Access memories for this chat**, ouvre une scène pour lire et modifier chaque souvenir personnel. Un souvenir modifié est marqué **Manually edited** et n'est jamais remplacé. **Delete** le retire définitivement des prompts, mais tu peux en saisir un nouveau.
- Désactiver ce réglage conserve les souvenirs personnels enregistrés, mais les laisse hors des prompts. L'export, l'import et les branches les incluent.

### En Game Mode

Les chats Game Mode activent Advanced Memory Recall de la même façon : règle **Mémoire** sur **Avancée** dans **Réglages du chat → Memory Recall**. Sans cette option, une session Game envoie tout son historique à chaque tour jusqu'à la limite de contexte : une longue session coûte donc bien plus de tokens d'entrée par tour. Avec elle, le prompt reste sous **Maximum allowed context before compression**. La scène en cours est envoyée sous forme de messages actuels, et les scènes précédentes sous forme de récapitulatifs accompagnés des moments que le rappel choisit.

- **Le Game Master (GM, le maître du jeu) lit tous les souvenirs.** Il n'y a ni choix de Narrator, ni plages de connaissance, ni visibilité automatique des messages, ni souvenirs personnels des personnages.
- **Emplacement.** Les récapitulatifs et les scènes rappelées se placent après l'historique, juste avant les instructions du tour du GM. Les instructions et l'historique placés avant restent identiques d'un tour à l'autre : une connexion avec mise en cache des prompts peut donc les réutiliser. Quand une scène se termine, une requête ne profite pas du cache.
- **Source.** Les récapitulatifs suivent l'histoire telle que tu la vois : tes modifications de segments s'appliquent, et les balises de commande du GM sont exclues.
- **Sessions.** Une nouvelle session conserve tes réglages, mais commence sa propre archive. Le GM reçoit toujours les récapitulatifs des sessions précédentes.
- **Modèle de décision.** Facultatif et désactivé par défaut. Voir [Modèle de décision facultatif](#optional-decision-model). Il ajoute de petites requêtes à chaque tour.
- **Coût.** Le modèle auxiliaire écrit un récapitulatif par scène et vérifie s'il y a un changement de scène tous les quelques tours. Ces requêtes sont petites par rapport au renvoi d'une longue session.
- L'aperçu du prompt d'un chat Game n'affiche pas encore Advanced Memory. Utilise l'inspecteur final du prompt.

## Dépannage

| Problème | Solution |
| --- | --- |
| Memory Recall ne rappelle rien | Vérifie qu'une source d'embeddings est configurée. Si des blocs affichent **Embedding unavailable**, définis un modèle dans **Semantic search (embeddings)** ou utilise le modèle intégré. Voir [Configuration de Sidecar](../connections/local-model.md). |
| Des blocs affichent **Waiting for vector** | Laisse-leur le temps. Les empreintes se construisent après les réponses. |
| Rien ne semble lié | Le rappel n'ajoute que les souvenirs étroitement liés. Ne rien ajouter est normal. |
| Memory Recall n'ajoute rien tant que le chat est court | C'est normal. Le rappel n'ajoute que les messages qui ne tiennent plus dans la fenêtre de contexte. Voir [Ce que Memory Recall ajoute](#what-memory-recall-adds). |
| Le rappel s'est dégradé après un changement de modèle d'embeddings | Utilise l'icône de reconstruction dans **Memories for This Chat**. |
| Les résumés ne se génèrent pas | Le chat a besoin d'une connexion texte qui fonctionne. **Summaries** en Roleplay utilise **Summary Provider**. Si aucune ne fonctionne, la génération est ignorée. |
| Les résumés de l'IA n'apparaissent jamais | **Examiner les sorties des agents** attend peut-être ton approbation. |
| Un résumé est bloqué | Les résumés qui échouent sont réessayés après un délai. Lance **Résumer les anciens messages** (Roleplay) ou **Backfill** (Conversation). |
| Une scène est marquée **Check who was there** | Appuie sur **Fix**, ou ouvre-la dans **Access memories for this chat** et utilise **Edit character access** (modifier l'accès des personnages). |

Pour les autres problèmes, voir [Résoudre les problèmes de Marinara Engine](../TROUBLESHOOTING.md).

## Référence d'Advanced Memory

Des détails dont la plupart des lecteurs n'ont pas besoin. Les réglages ci-dessus fonctionnent sans lire cette partie.

### Comment les scènes sont détectées et résumées

- La détection des scènes intervient après l'enregistrement de la réponse principale Roleplay. Dès que l'intervalle de nouveaux messages est atteint, le vérificateur reçoit tous les messages depuis la dernière vérification (jusqu'au double de l'intervalle), le message sur lequel la dernière vérification s'est arrêtée, les instructions de scène et le format de sortie. Il indique le message exact qui termine chaque scène, ou aucun quand la scène continue. Les messages de persona et de personnage comptent tous.
- Quand le mode de décision est désactivé, une vérification due partage un appel admissible de tracker après génération si la visibilité et le budget de contexte le permettent. Sinon, l'auxiliaire fait son propre appel. Les changements incertains laissent la scène ouverte.
- Seule une fin détectée déclenche la préparation en arrière-plan du résumé et de l'index des messages de cette scène. **Réglages du chat → Agent activity** (réglages du chat → activité des agents) affiche la progression sous le nom **Advanced Recall**, même quand les agents ordinaires sont désactivés.
- Chaque demande de résumé de scène contient les instructions de résumé, les messages admissibles de la scène, les corrections par plage applicables et le format de sortie JSON. Les scènes trop longues pour une seule demande sont traitées par lots enregistrés, puis combinées. Les récapitulatifs utilisent le prompt choisi dans **Résumés**, y compris celui par défaut. Chaque demande de récapitulatif demande aussi un récapitulatif historique, sans section sur la situation actuelle.
- La détection initiale dans l'historique peut utiliser le modèle principal ou l'auxiliaire. Les résumés utilisent toujours l'auxiliaire.
- Chaque résumé enregistre aussi qui y a participé. Un nom de participant différent de celui de la fiche, comme "Kaito" pour **Kaito Nakamura**, compte quand il correspond à un seul personnage et n'est pas le nom de ton persona. Les noms partagés, les descriptions comme "Kaito's sister" et les noms accompagnés d'une note comme "(mentioned)" ne donnent aucun accès. Quand l'auxiliaire ne dit pas qui a participé, la scène est attribuée à tous les personnages et, dans un chat de groupe, elle est marquée **Check who was there**. Une scène qui ne liste que toi reste réservée au narrateur. Les scènes enregistrées avant l'existence des vérifications de participants restent réservées au narrateur jusqu'à ce que **Fix** ou **Prepare existing history** les vérifie. Chaque réponse qui termine une scène en vérifie aussi jusqu'à trois.
- Dans un ancien chat de groupe où les personnages répondent l'un après l'autre, confirme une fois les plages de connaissance manquantes. La première réplique d'un personnage ne prouve pas qu'il savait tout ce qui la précédait. Choisis un véritable personnage comme **Narrator** seulement s'il doit contourner les limites de participation. Le masquage global **Hide from AI** retire seulement un tour de la transcription active. Advanced Memory continue de l'analyser, de le résumer et de l'indexer. Les marqueurs de début raccourcissent la transcription active.

### La fenêtre actuelle et le budget

- La priorité dans le prompt va aux constantes (les résumés toujours actifs), puis aux résumés des scènes sélectionnées, puis aux souvenirs personnels des personnages, puis aux extraits de messages. Les constantes visent au plus 70% du budget. La mémoire totale peut utiliser jusqu'à 2 000 tokens supplémentaires si nécessaire, dans la limite du plafond de contexte. Les messages actuels ne comptent pas dans la part des constantes.
- Quand le prompt sortant atteint le plafond, la fenêtre actuelle repart du début de la scène la plus récente pour tous les personnages, puis grandit de nouveau. Les réponses de suivi après un appel de fonction ou un jet de dés ne comptent pas. La coupure apparaît dans **Mark as new start** (marquer comme nouveau début) avec **All** (tous) sélectionné. Décoche All pour l'annuler. Les marques de début personnelles restent applicables. Si une scène inachevée ou une constante trop longue ne tient pas, la requête utilise des extraits sources signalés et conserve les derniers messages. Les résumés et les messages enregistrés ne sont jamais écrasés.
- La génération principale lit immédiatement la mémoire enregistrée. Elle n'attend jamais une tâche de continuité.
- Après la réponse principale, Advanced Memory ajoute des **Chat Summaries** pour les messages archivés qu'aucun résumé ne couvre encore. Dans un chat de groupe où les personnages répondent l'un après l'autre, tous ceux qui ont lu une scène en partagent un seul résumé.
- Quand les résumés actifs que lit un personnage dépassent 70% du budget, **Updating continuity** les combine après la réponse en un seul résumé d'environ la moitié de leur taille, avec l'auxiliaire. La réponse n'attend jamais. Un résumé qui couvre encore des messages actuels attend qu'ils sortent de la fenêtre actuelle. Si le résumé combiné dépasse encore la part, la mise à jour suivante le réduit de nouveau de moitié.
- Chaque requête ne contient que ton **Combine prompt** (prompt de fusion), une ligne qui demande environ la moitié de la longueur, et le texte du résumé. Quand le texte contient des macros comme `{{user}}`, cette ligne demande aussi de les garder telles qu'elles sont écrites. Un texte trop long pour une seule requête est envoyé en plusieurs parties, et chaque partie est réduite de moitié. La réponse de l'auxiliaire peut atteindre la longueur du texte plus 1 024 tokens, dans la limite de 8 196 tokens, ou de **Chat Summary → Maximum output size** si cette valeur est plus élevée.
- Les résumés que lisent différents personnages sont combinés en un seul, y compris ceux que tu as rédigés. Les parties privées restent dans leurs sections `{{#if char == "Name"}}…{{/if}}`, réservées exactement aux personnages qui les connaissaient. Le texte que lit chaque groupe de personnages est raccourci dans une requête à part, sans sa condition, puis remis à l'intérieur de cette même condition. Les groupes suivent l'ordre dans lequel chacun apparaît pour la première fois. Une partie de moins de 64 tokens reste telle quelle, sans requête. Les résumés qui utilisent d'autres macros restent tels quels. Si eux seuls remplissent la part d'un personnage, raccourcis-les à la main ou augmente le budget. Les entrées remplacées deviennent inactives : tu peux donc les réactiver.
- Si la réponse du modèle auxiliaire pour une partie ou un groupe de lecteurs est tronquée, vide, pas plus courte ou ajoute une macro, cette partie garde son texte et les parties raccourcies sont tout de même enregistrées. Si rien n’est raccourci ou si les droits de lecture changeraient, les résumés restent intacts et la mise à jour se termine. Ils ne sont renvoyés que si l’un change, ou si tu modifies le modèle auxiliaire ou **Prompt de fusion**. **Reprendre le traitement** réessaie une mise à jour arrêtée sur erreur.
- Le prompt d'un personnage n'affiche la plage de messages et les dates d'un résumé qu'à partir des messages que ce personnage peut voir. Quand il répond seul, le Narrator lit une fois chaque partie.

### Ce que renvoie le rappel

- Une seule section **Recalled Scenes** (scènes rappelées) contient chaque résumé suivi de son extrait éventuel, sous un seul en-tête de plage. Le bloc indique la plage actuelle de l'historique et le numéro du dernier message de l'utilisateur, pour que les événements passés ne soient pas pris pour le tour actuel.
- Une scène n'est rappelée que si tous ses messages sources sont hors de l'historique actuel envoyé. Les **Chat Summaries** par plage sont omis tant qu'un message couvert fait partie de l'historique actuel. Ils restent enregistrés et activés. Les constantes admissibles priment sur le rappel facultatif. Tous les résumés sélectionnés réservent leur place avant les extraits.
- Les illustrations jointes et les légendes d'images sont omises du texte rappelé et des nouvelles entrées à résumer. Les pièces jointes textuelles lisibles restent.
- Quand le mode de décision est désactivé, le rappel lit les souvenirs préparés. L'embedding de la requête a un délai court et se rabat sur une recherche textuelle. La recherche textuelle donne plus de poids aux termes distinctifs de tes messages depuis la dernière prise de parole du personnage qui répond. Un nom qui y figure compte le plus. Les noms des personnages qui répondent et celui de ton persona ne comptent pas, pas plus qu'un nom présent dans la plupart des souvenirs. Elle n'ajoute aucun appel au modèle.
- Le rappel ne fonctionne que pour la génération principale de Roleplay. Les appels d'agents, les relances manuelles d'agents et les essais à blanc ne le déclenchent pas et ne le reçoivent pas.
- Les swipes réutilisent la première mémoire compatible enregistrée pour cette réponse. Un swipe relance le rappel quand une scène antérieure que son personnage pouvait rappeler a été enregistrée, modifiée, activée ou désactivée depuis. Continuer une réponse conserve la mémoire avec laquelle elle a commencé. Les modifications de l'historique, des réglages d'accès, des résumés ou des souvenirs invalident les instantanés enregistrés.
- Modifier, faire un swipe, masquer ou supprimer des messages sources entraîne une nouvelle vérification de la mémoire concernée avant utilisation. Une régénération historique n'utilise que les sources antérieures à la réponse visée.
- Le reçu de mémoire indique la taille estimée du contexte, la limite choisie et les sources rappelées. Quand rien n'a été rappelé, il précise s'il n'existait aucune scène antérieure, s'il ne restait plus de place ou si rien n'était pertinent. L'aperçu du prompt utilise la mémoire préparée et ne lance aucun appel au modèle. L'inspecteur final du prompt montre ce qui a été envoyé au modèle.
- Quand une scène rappelée n'a pas d'extrait, le reçu en indique la raison : il ne restait plus de place après les résumés, ou aucun de ses messages ne peut être cité.

### Access memories for this chat

Ouvre cette vue pour chercher dans les résumés de scènes numérotés, voir leurs périodes et leurs publics, modifier **Summary text** (texte du résumé) ou lire les originaux avec **Inspect source messages** (examiner les messages sources). Tu peux désactiver des enregistrements, utiliser **Reindex** (réindexer), exporter et importer, ou utiliser **Delete all memories** (supprimer tous les souvenirs) pour recommencer la préparation en conservant le chat et ses réglages. Les corrections des résumés manuels sont conservées et invalident la continuité qui en dépend. **Delete summary** (supprimer le résumé), en bas d'un résumé, le supprime après que tu as confirmé le résumé et son public. Cela fonctionne aussi pour les anciennes entrées **Continuity** (continuité) et **Ongoing scene** (scène en cours). La préparation habituelle ne recrée pas les récapitulatifs supprimés.

Pour exclure une scène du rappel, désactive son enregistrement de mémoire. Le masquage propre à chaque personnage contrôle toujours qui peut y accéder. Le masquage global ne la retire pas de l'archive.

### Qui peut lire une scène

- Un personnage présent pendant une partie d'une scène partage l'accès à son souvenir, même si certains messages lui sont masqués. Une scène sans message source accessible est indisponible. Mentionner un personnage absent n'en fait pas un participant.
- Les nouveaux récapitulatifs indiquent la visibilité des messages, décrivent les événements communs en texte simple et utilisent `{{#if character == "Name"}}…{{/if}}` pour les sections privées. Si la visibilité ou le personnage pour lequel un récapitulatif a été rédigé change, l'ancien récapitulatif n'est plus transmis aux lecteurs ayant un accès partiel jusqu'à ce que tu prépares de nouveau cette scène (**Fix** le fait pour toutes ces scènes), ou que tu vérifies et enregistres ses conditions privées. Un personnage qui rejoint le chat plus tard ne compte pas, sauf si une partie seulement de la scène lui est visible. Les anciens récapitulatifs nécessitent un **Fix** après l'arrivée d'un personnage. Les lecteurs qui ont accès à tous les messages sources peuvent toujours rappeler la scène. Le texte corrigé à la main n'est jamais réécrit en silence.
- Les dates d'une scène sont communes à tous les participants assignés. Les extraits bruts ne contiennent jamais de messages masqués au personnage ni de murmures. Un résumé dont certaines parties ne sont destinées qu'à certains personnages reçoit quand même un extrait, qui ne cite que ce que ce personnage a vu. Pour garder un message hors de la mémoire d'un personnage, masque-le à ce personnage.
- Dans un chat de groupe fusionné, le rappel inclut ce dont au moins un personnage se souvient. Une scène ou une partie privée que tous les personnages ne connaissent pas est marquée, par exemple "known only to Kaito". Un extrait ne cite que les messages que tous les personnages qui se souviennent de la scène ont vus. Ce dont aucun personnage ne se souvient, comme les scènes réservées au narrateur, reste exclu. Dans les chats de groupe où les personnages répondent l'un après l'autre, chaque personnage ne rappelle que ses propres souvenirs.

### Fonctionnement du rappel par décision

- Le rappel habituel présélectionne d'abord jusqu'à 24 récapitulatifs de scène, ou jusqu'à **Maximum recalled scenes** si cette valeur est plus élevée. La présélection combine la recherche textuelle et les embeddings. Les embeddings comparent chaque scène à au plus six de tes messages envoyés depuis la dernière prise de parole du personnage qui répond. Une première réponse utilise ton dernier message. Tant que les embeddings ne couvrent pas presque toutes les scènes, la présélection utilise le classement du rappel habituel. La scène qui suit chacune des trois meilleures obtient aussi une place.
- Chaque récapitulatif que le modèle évalue commence par une ligne : plage de messages, date dans l'histoire et qui a parlé. Le modèle retient les scènes pertinentes, puis évalue jusqu'à 12 messages originaux de chaque scène retenue, ceux qui correspondent le mieux, pour choisir son extrait. Le meilleur choix en est le centre, et les autres l'allongent jusqu'à **Maximum messages per excerpt** (nombre maximal de messages par extrait).
- Pour chaque nouveau message, le modèle vérifie aussi si l'histoire passe à un autre lieu ou à un autre moment, bascule vers des personnages qui se trouvent ailleurs, ou suit une ligne de séparation de scène. Il voit les trois messages précédents et qui les a écrits. Les limites incertaines laissent la scène ouverte. Une décision valide peut ne rien sélectionner.
- Délais : chaque passe reçoit environ le temps dont le modèle a besoin par question, multiplié par le nombre de questions, puis augmenté de moitié, avec au moins 10 et au plus 25 secondes. Les deux passes ensemble disposent d'au plus 40 secondes par réponse. Quand un modèle ne peut pas traiter toutes les questions, il en évalue moins, en commençant par les meilleures correspondances. Les requêtes sont courtes : les réponses qui arrivent à temps comptent donc quand même. Pendant ce temps, la réponse affiche son indicateur habituel **Thinking…**.
- Quand une requête échoue, dépasse le délai ou est trop volumineuse, seuls ces souvenirs reviennent au rappel habituel, après les scènes choisies par le modèle, et le reçu le signale. Une connexion manquante ou une passe sans réponse fait revenir entièrement au classement de la présélection et à la recherche textuelle. Les décisions de scène indisponibles reviennent au vérificateur de scène standard.
- Les embeddings sont aussi créés dans ce mode. Une scène qui vient d'être résumée les reçoit tout de suite. Les scènes plus anciennes et celles créées avec un autre modèle d'embeddings les reçoivent après les réponses, quelques-unes à la fois. **Reindex** les crée toutes d'un coup.
- **Peek Prompt → Decision diagnostics → Advanced Memory activity** (Peek Prompt → diagnostic des décisions → activité d'Advanced Memory) affiche les résultats enregistrés du dernier rappel et de la dernière vérification de scène : modèle, durée, scores, souvenirs ou débuts de scène sélectionnés, état du repli et raison pour laquelle une scène n'a pas d'extrait. Il conserve jusqu'à 128 résultats. Ils décrivent une activité passée, pas des prévisions. L'ouvrir ne relance pas les décisions. Les swipes compatibles réutilisent les sélections enregistrées. Une continuation choisit de nouveau ses souvenirs.
- Les connexions de décision hébergées reçoivent des lots limités par leur budget de contexte. Les modèles Open-Jev gérés utilisent leur temps mesuré par question, et une connexion de décision répond ensemble aux questions d'une même requête : elle compte donc chaque requête une seule fois.

### Placement dans un preset

Les auteurs de presets peuvent placer ces marqueurs de contenu avec les commandes habituelles d'ordre, de nom, de rôle et de groupe des sections :

| Marqueur | Contenu |
| --- | --- |
| `chat_summary` | Entrées constantes admissibles de Chat Summaries. |
| `current_scene_summary` | Extraits sources de la partie la plus ancienne d'une scène en cours. |
| `recalled_scenes` | Tous les résumés de scènes sélectionnés, chacun suivi de son extrait. |

Chacun suit le format **XML**, **Markdown** ou **None** du preset. Les composants vides ne produisent rien. Le premier marqueur activé détermine la position. Les composants sans marqueur activé apparaissent une seule fois avant l'historique, pour que les anciens presets fonctionnent. Le sélecteur du preset propose uniquement **Recalled Scenes**. Un ancien marqueur `recalled_messages` est un alias, et un marqueur `recalled_scenes` activé a priorité. Ces marqueurs sont vides quand Advanced Memory est désactivé.

### Limites

Le rappel est sélectif, et les résumés peuvent perdre des nuances. Conserve les corrections importantes dans la transcription source ou dans l'éditeur de résumés. Si les embeddings échouent, un rappel textuel limité et la continuité valide restent disponibles. L'archive n'est jamais insérée en entier. Si les instructions ou une pièce jointe ne tiennent pas dans le plafond, réduis-les ou augmente le plafond. Si la réserve de réponse ne tient pas dans le contexte total du modèle, réduis la taille de sortie ou choisis un modèle au contexte plus grand. Advanced Memory s'arrête plutôt que de supprimer silencieusement des instructions.

Tant qu'il est activé, le mode avancé gère la récupération des souvenirs : Standard Recall n'insère donc pas de deuxième copie. Il remplace aussi le calendrier habituel des résumés automatiques Roleplay de ce chat. Le désactiver rétablit les réglages habituels. Les lorebooks existants et les agents téléchargeables gardent leurs propres règles de portée.

## Guides associés

- [Configuration de Sidecar](../connections/local-model.md)
- [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md)
- [Mode Conversation : premiers pas](../conversation/getting-started.md)
- [Mode Roleplay : premiers pas](../roleplay/getting-started.md)
- [Résoudre les problèmes de Marinara Engine](../TROUBLESHOOTING.md)
