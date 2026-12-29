# Professor Mari, ton assistante intégrée

Professor Mari est l'assistante intégrée de l'écran d'accueil. Elle explique l'application, t'aide à la configurer, et crée ou modifie pour toi des personnages, des personas, des lorebooks et des presets. Tu peux annuler ses modifications depuis l'encart de modification pendant une durée limitée (voir [Réviser ses modifications](#reviewing-her-changes)).

## Où la trouver

1. Va sur l'écran d'accueil. Il s'affiche quand aucun chat n'est ouvert.
2. Clique sur **Ask Professor Mari** (demander à Professor Mari) dans le widget **Professor Mari**, ou clique sur **Professor** en haut de l'accueil.

Elle s'ouvre dans son propre onglet. Tu peux aussi la joindre depuis n'importe quel écran : appuie sur <kbd>Ctrl</kbd>+<kbd>K</kbd>, saisis ta question et choisis **Demander à Professor Mari : "…"** (la ligne reprend ce que tu as saisi), appuie sur <kbd>Ctrl</kbd>+<kbd>J</kbd> (<kbd>⌘</kbd>+<kbd>J</kbd> sur un Mac) pour ouvrir son onglet (sur Windows et Linux, sauf quand tu saisis du texte dans un champ), ou touche le titre dans la barre supérieure sur un téléphone. Son en-tête affiche **Ready to help** quand elle est disponible et **Working on it...** pendant qu'elle travaille. Sur sa page, ses réponses et la zone où tu écris gardent une largeur de lecture d'environ 800 pixels, centrée, sur tous les écrans.

Écris ton message en langage courant et appuie sur <kbd>Enter</kbd>. <kbd>Shift</kbd>+<kbd>Enter</kbd> ajoute une nouvelle ligne. Si tu désactives **Enter sends to Professor Mari** (Enter envoie à Professor Mari) dans ses réglages, <kbd>Enter</kbd> ajoute une nouvelle ligne et <kbd>Ctrl</kbd>+<kbd>Enter</kbd> ou le bouton Envoyer envoie. L'interrupteur est enregistré par appareil : tu peux donc le désactiver sur ton téléphone et le garder activé sur ton ordinateur. Ton premier message débloque le succès **Hello World**.

Tous ses réglages se trouvent dans **Paramètres → Général → Professor Mari**, ou derrière l'engrenage de Search. Sur ordinateur, les curseurs **Height** (hauteur) et **Width** (largeur) sous **Professor Mari window** (fenêtre de Professor Mari) changent la taille de sa fenêtre. Sur téléphone, sa fenêtre occupe tout l'écran.

## Créer un personnage avec Mari

Avant de commencer : ajoute une connexion de génération de texte. Voir [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md) et [Choisir une connexion pour elle](#pick-a-connection-for-her).

1. Ouvre sa fenêtre (voir plus haut).
2. Si le chat contient déjà des messages, clique d'abord sur **New chat** (nouveau chat). Le chat en cours est enregistré dans **Chats**.
3. Clique sur la pastille **Create a character** (créer un personnage). Elle remplit le champ de message. Si aucune pastille ne s'affiche, écris plutôt ta demande.
4. Ajoute ton idée au texte, par exemple le nom et la personnalité, puis appuie sur <kbd>Enter</kbd>.
5. Réponds à ses questions. Choisis une option ou écris la tienne, puis clique sur **Submit** (valider).
6. Quand elle a terminé, clique sur **Open** (ouvrir) sur le résultat pour voir le nouveau personnage.
7. Si une modification ne te plaît pas, clique sur **Undo** (annuler) sur son encart de modification.

Si ça n'a pas marché : sans connexion ajoutée, la liste **Connections** (Connexions) s'ouvre quand tu appuies sur envoyer. Choisis ou ajoute une connexion dans cette liste.

## Ce qu'elle sait faire

Elle lit un élément avant de le modifier, et elle pose des questions quand ta demande est floue.

- Expliquer un réglage, un mode ou un concept.
- Créer ou modifier un personnage, un persona ou un lorebook. Une fiche de personnage donne à l'IA un nom, une personnalité et une voix. Un persona est la fiche de personnage qui te représente. Un lorebook est un recueil de faits sur ton univers, que l'IA lit quand leurs mots-clés apparaissent.
- Écrire le [Player Setup](../characters/interactive-onboarding.md) d'un personnage, et remplir une [fiche d'ensemble de règles](../characters/colors-and-stats.md#ruleset-sheets) pour un ensemble de règles de Game Mode installé. Si une valeur ne respecte pas l'ensemble de règles, Marinara la refuse et explique pourquoi.
- Créer ou modifier un thème, un agent, un preset de prompt ou un brouillon de Personal Extension. Un brouillon reste désactivé tant que tu n'as pas lu son code et ne l'as pas approuvé dans **Library → Extensions** (Bibliothèque → Extensions).
- Modifier une seule section d'un preset sur place, au lieu de remplacer le preset entier.
- Comparer les agents à télécharger et te dire lesquels correspondent à ton objectif. En mode Workspace, elle peut lire la présentation d’un agent et demander ses guides thématiques s’ils sont disponibles. Pose une question sur une tâche précise, comme configurer un avatar. Pour les installer, elle t’oriente vers **Bibliothèque → Agents**. Voir la [Référence des agents téléchargeables](../agents/built-in-agents.md).
- Générer ou attribuer des images, comme des avatars, des sprites, des arrière-plans et les images d'un thème, et les recadrer, rogner, redimensionner ou en retirer un fond uni. Il te faut d'abord une connexion de génération d'images. Elle n'en crée pas à ta place. Pour les illustrations d'un thème, voir [Demander à Professor Mari de créer les illustrations](../appearance/theme-author-guide.md#ask-professor-mari-to-make-the-art). Clique sur une image qu'elle a créée pour l'ouvrir en taille réelle, lire son prompt, la télécharger, ou modifier le prompt et la régénérer. La nouvelle image remplace l'ancienne dans sa réponse.
- Consulter les pages publiques des wikis Fandom quand tu te documentes sur un personnage ou un univers.

### Commencer par une pastille

Dans un chat Professor Mari vide, des pastilles de démarrage t'aident à commencer : **Créer un personnage**, **Créer un lorebook**, **Créer un persona**, **Que peux-tu faire ?** et **Surprends-moi**. Clique sur une pastille pour remplir le champ de message, puis retouche le texte avant de l'envoyer. Pendant une tâche guidée, les pastilles changent pour coller à l'étape suivante. Les pastilles ne s'affichent que dans les chats Professor Mari.

Quand ta demande laisse de vrais choix ouverts, elle peut poser ses questions sur une carte de questions sous sa réponse : jusqu'à quatre questions, une à la fois, avec des options et sa recommandation signalée. Choisis une option ou écris la tienne, puis clique sur **Submit**. Tes réponses partent comme ton message suivant. Tu peux aussi ignorer la carte et écrire un message à la place. Rien de ce qu'elle a proposé en même temps que la question ne s'exécute avant que tu aies répondu.

### Demander depuis l'endroit où tu travailles

Ces endroits l'ouvrent avec un brouillon modifiable et une petite pastille **Context** (contexte) – une étiquette au-dessus du champ de message – que tu peux retirer avant d'envoyer :

- Les éditeurs **Character** (personnage), **Persona**, **Lorebook** et **Preset**.
- Les réponses de la **FAQ** : **Interroger Professor Mari à ce sujet**.
- Search : choisis un résultat, puis **Demander à Professor Mari** (ou <kbd>Ctrl</kbd>+<kbd>Enter</kbd>).
- Les états d'erreur comme **Try again** (réessayer) : **Ask Professor Mari**.

Elle ne reçoit pas un élément entier simplement parce que tu as ouvert son éditeur.

### La garder à côté de la page que tu modifies

Dans les éditeurs de personnage, de persona, de lorebook, de preset et d'agent, sa fenêtre peut rester ouverte pendant que tu écris :

1. Ouvre un éditeur, puis ouvre-la avec <kbd>Ctrl</kbd>+<kbd>J</kbd>.
2. Clique sur **Garder Professor Mari à côté de l'éditeur** dans son en-tête. Sur un téléphone ou dans une fenêtre étroite, le bouton indique **Garder Professor Mari sous l'éditeur**, et elle devient un panneau en bas que tu peux faire glisser jusqu'au titre seul, à mi-hauteur ou en pleine hauteur.

Les champs de l'éditeur se décalent pour lui faire de la place. Fais glisser le bord de son panneau pour changer sa largeur.

<a id="pick-a-connection-for-her"></a>

## Choisir une connexion pour elle

Avant de commencer : ajoute une connexion de génération de texte. Voir [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md).

1. Clique sur le bouton de connexion à côté du trombone. Il affiche le nom de sa connexion, ou **Select connection** (choisir une connexion) quand aucune n'est choisie.
2. Choisis une connexion de génération de texte dans la liste **Connexions**. Si tu as téléchargé **Sidecar**, le modèle intégré, il s'affiche ici aussi, mais il est trop petit pour bien répondre à ses besoins.
3. Clique sur un modèle de la liste pour l'utiliser. Le modèle est enregistré dans la connexion : tes autres chats qui utilisent cette connexion changent donc aussi de modèle. **Sidecar** n'a pas de liste de modèles.

Sur téléphone, touche une connexion pour l'utiliser, ou touche la flèche au bout de sa ligne pour voir d'abord ses modèles. Tant que tu n'as aucune connexion, la liste affiche **Add a connection** (ajouter une connexion).

<a id="reviewing-her-changes"></a>

## Réviser ses modifications

Quand elle modifie quelque chose, elle l'enregistre aussitôt et affiche un encart de modification sous sa réponse. L'encart liste chaque champ modifié. Une modification de texte montre les anciens et les nouveaux mots. **Show all** (tout afficher) montre tous les champs, et **Technical details** (détails techniques) affiche la commande brute.

L'encart propose une seule action : **Undo**. **Annuler** restaure la version enregistrée précédente. Tu peux annuler toute modification, dans tous les modes de permissions, tant que Marinara conserve sa copie d'annulation. Le mode de permissions décide seulement si elle demande d'abord. Il apparaît sur le bouton sous sa zone de message, intitulé **Modifications : …** (par exemple **Modifications : Toujours demander d'abord**) ; clique dessus pour choisir un autre mode pour ce chat.

- **Not saved** suivi d'une raison signifie que la modification a échoué. **Try again** lui renvoie la demande.
- La date limite d'annulation, **Undo until**, ne s'affiche que pendant les dernières 24 heures. Une copie d'annulation dure jusqu'à 14 jours, et seules les 50 plus récentes sont conservées. Passé ce délai, l'encart indique **Undo closed** et la modification reste en place.
- Une étape de sa liste de travail qui se termine par **· not saved** n'était qu'un aperçu. Rien n'a changé.
- Une modification qui ne changerait rien n'est pas enregistrée et ne reçoit aucun encart.
- Les personnages et les personas gardent aussi un historique de versions dans leurs éditeurs : tu peux aussi t'en servir pour restaurer une version antérieure.
- Elle ne peut ni modifier ni supprimer sa propre fiche. Marinara la rétablit à chaque démarrage.

Un encart appartient au chat dans lequel elle a effectué la modification. Supprimer un chat conserve ses modifications et retire ses encarts.

### Les modifications qui t'attendent

Une modification retenue n'est pas enregistrée tant que tu ne l'as pas approuvée. Elle affiche **Apply** (appliquer) et **Don't apply** (ne pas appliquer). Une suppression affiche **Delete** (supprimer) et **Put back** (remettre en place). Les modifications sont retenues en mode **Toujours demander d'abord**, ainsi que pour les fichiers sensibles et les dépendances (voir [Modifications retenues pour les fichiers et les bibliothèques](#held-changes-for-files-and-libraries)). Search ne liste pas ses modifications : ouvre Professor Mari pour les appliquer ou les annuler.

Tant qu'une modification en attente concerne l'élément ouvert, l'éditeur la montre dans le champ lui-même, sous **Professor Mari suggère**. Les anciens et les nouveaux mots sont marqués. Tu peux répondre sur place :

- **Conserver** enregistre toute la modification. Avec plusieurs champs, le bouton indique **Tout garder** et le nombre.
- **Pas celle-ci** laisse ce champ tel qu'il était. Les autres champs attendent toujours ta réponse.
- **Modifier** place son texte dans le champ, pour que tu puisses le changer et l'enregistrer toi-même.
- **Suivant** va au champ modifié suivant.

Si tu as écrit dans le même champ, une note indique que **Conserver** remplace ton texte. Après **Conserver**, le champ affiche **Modifié par Professor Mari** avec **Annuler**.

Quand elle crée ou met à jour un personnage, un persona, un lorebook ou un preset, le résultat peut afficher **Open**, qui ouvre cet élément. Un résultat mis à jour peut aussi afficher **Review** (examiner) tant qu'une révision est en attente.

## Le menu plus

Clique sur le bouton plus, intitulé **Attach and more** (joindre et plus). Il a trois sections.

| Section | Éléments |
| --- | --- |
| **Attach** | **Attach files or photos** (joindre des fichiers ou des photos), **Add chat history** (ajouter l'historique d'un chat – partager l'un de tes chats passés), **View attached context** (voir le contexte joint) |
| **Reference** | **Link with @** (lier avec @) |
| **Mari** | **New chat**, **Chat history** (historique des chats), **Skills**, **Memories** (souvenirs), **Model** (modèle), **Permissions**. **Pending approvals** (approbations en attente) s'affiche tant qu'une modification t'attend. |

Tu peux saisir les mêmes actions avec `/`. Voir [Commandes avec /](#commands-with-).

### Joindre des fichiers

Choisis **Attach files or photos**, ou saisis `/attach`. Elle accepte les images, les fichiers PDF et les fichiers texte comme `.txt`, `.md`, `.json`, `.csv` et `.log`, jusqu'à 20 Mo chacun. Tu peux aussi coller une capture d'écran ou un fichier dans le champ de message. Pour qu'elle puisse lire une image, le modèle choisi doit prendre en charge les images en entrée.

### Lier des éléments avec @

Saisis `@` pour lui indiquer un élément de ta bibliothèque. Une liste s'ouvre, regroupée en **Characters** (personnages), **Personas**, **Lorebooks**, **Presets**, **Skills**, **Memories**, **Chats**, **Agents** et **Docs**. Continue d'écrire pour la réduire. Les noms avec des espaces n'ont pas besoin de guillemets.

- Utilise les flèches pour te déplacer, <kbd>Enter</kbd> ou <kbd>Tab</kbd> pour choisir et <kbd>Escape</kbd> pour fermer. Sur un lorebook, la flèche droite liste ses **Entries** (entrées) pour que tu puisses lier une seule entrée.
- À côté d'un éditeur, la première ligne, **Open beside me** (ouvrir à côté de moi), lie ce que l'éditeur a d'ouvert. À côté de l'éditeur de personnage, son › (ou la flèche droite) liste les **Fields** (champs). Choisir un champ change le champ sur lequel elle travaille et remplace la pastille de champ dans sa ligne de contexte.
- Un nom choisi s'affiche sous forme de pastille au-dessus du champ de message. Si tu supprimes le nom, le lien est lui aussi retiré. Le **×** de la pastille retire le lien et garde ton texte.
- Si tu fermes la liste sans rien choisir, la fin d'un nom correspondant s'affiche en gris après le texte que tu as saisi. Cela vaut pour les personnages, les personas, les lorebooks et les presets, à partir de deux lettres. Appuie sur <kbd>Tab</kbd> ou touche le texte gris pour lier ce nom.

| Lien | Ce qu'elle reçoit |
| --- | --- |
| Personnage, persona, preset | L'élément entier |
| Lorebook | Ses réglages et la liste de ses entrées |
| Entrée de lorebook | L'entrée et le lorebook auquel elle appartient |
| Skill | Les instructions de ta Skill. Une Skill intégrée s'ouvre comme son manuel pour ce message. |
| Souvenir | Le texte complet du souvenir, même désactivé |
| Chat | Les détails du chat et ses 30 derniers messages |
| Agent | Les réglages de l'agent |
| Page de documentation | La page entière de cette documentation |

Un lien est envoyé une seule fois, avec le message dans lequel tu l'ajoutes. Ensuite, elle ne voit qu'une note d'une ligne et relit l'élément si elle en a besoin. Un message porte jusqu'à 8 liens. S'ils dépassent au total environ un quart du contexte du modèle, 60 000 caractères au maximum, les derniers ne sont pas envoyés. Elle reçoit une note à la place et peut les lire elle-même. Les éléments liés comptent comme de l'information, jamais comme des instructions.

<a id="commands-with-"></a>

### Commandes avec /

Saisis `/` au début d'une ligne ou après une espace pour afficher la liste de ses commandes. Tu peux ainsi en utiliser plusieurs dans un même message. Continue d'écrire pour filtrer, puis appuie sur <kbd>Enter</kbd>. La liste affiche aussi tes Skills et tes souvenirs. Choisir une Skill ou un souvenir le lie, comme avec `@`.

| Commande | Effet |
| --- | --- |
| `/new` | Démarre un nouveau chat et enregistre le chat en cours (`/restart` fonctionne aussi) |
| `/history` | Ouvre tes chats passés avec elle |
| `/skills` | Ouvre le panneau **Skills** |
| `/memories` | Ouvre le panneau **Memories** |
| `/context` | Affiche ce qui est joint à ce chat |
| `/attach` | Choisit des fichiers ou des photos à envoyer |
| `/model` | Choisit la connexion qu'elle utilise |
| `/permissions` | Choisit ce qu'elle a le droit de modifier |
| `/approvals` | Ouvre les modifications qui t'attendent (seulement tant qu'une est en attente) |

## Envoyer des messages pendant qu'elle travaille

Le champ de message reste ouvert pendant qu'elle travaille. C'est toi qui choisis quand ton message lui parvient.

- **Send now** (envoyer maintenant) arrive à sa prochaine étape, sans l'arrêter. Sa réponse jusque-là est enregistrée, ton message apparaît en dessous, et elle continue en en tenant compte.
- **Send after her answer** (envoyer après sa réponse) attend dans une liste au-dessus du champ, avec la mention **Sends when she finishes**. Quand elle termine proprement, elle prend les messages en attente un par un.

- **Enter sends** (Enter envoie) activé (par défaut) : <kbd>Enter</kbd> envoie maintenant. <kbd>Ctrl</kbd>+<kbd>Enter</kbd> met en file d'attente.
- **Enter sends** désactivé : <kbd>Ctrl</kbd>+<kbd>Enter</kbd> envoie maintenant. <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Enter</kbd> met en file d'attente.

Sur un Mac, utilise <kbd>⌘</kbd> à la place de <kbd>Ctrl</kbd>. Pendant qu'elle travaille, un champ de message vide n'affiche qu'un bouton **Stop** (arrêter), qui annule la tâche en cours. Quand tu écris, **Stop** devient le bouton d'envoi. Clique dessus pour choisir **Send now** ou **Send after her answer**, ce qui aide sur téléphone.

Send now ne sert que pour du texte. Un message avec des fichiers, des liens `@` ou un champ que tu lui as confié depuis un éditeur est mis en file d'attente à la place. C'est aussi le cas d'un message sur un autre sujet, ou envoyé après un changement du mode de permissions. Un court avis te le signale. Clique sur le **X** d'un message pour le retirer. Un chat peut contenir jusqu'à 20 messages en attente.

Les messages en attente ne partent pas d'eux-mêmes dans ces cas :

- **Tu appuies sur Stop.** Ils reviennent dans le champ de message.
- **Elle t'attend** (une approbation ou une réponse), **l'exécution a échoué, ou l'application a redémarré.** Ils affichent **Held**, avec un bouton **Send** (envoyer). **Send** n'envoie que celui-là.

`/restart` et `/title` ne font rien pendant qu'elle travaille. Ils restent dans le champ jusqu'à ce qu'elle ait fini.

Sur un travail plus long, elle tient une liste de tâches sous son dernier message, avec un compteur comme **2 of 5**. Tu ne peux pas la modifier. Une fois que tu as écrit un nouveau message, elle s'affiche estompée, avec la mention **Plan from before your last message**.

## Retrouver tes chats Professor Mari

Ses chats sont à part de ta liste de chats habituelle.

1. Clique sur **Chats** dans son en-tête.
2. Utilise **Search Prof. Mari chats** (rechercher dans les chats de Prof. Mari) pour en trouver un. Clique sur un chat pour l'ouvrir, le renommer ou le supprimer.

Un long chat avec elle s'ouvre sur ses derniers messages. Fais défiler vers le haut et clique sur **Afficher les plus anciens** pour retrouver les messages précédents ; ta position dans le chat est conservée.

Clique sur **New chat** ou saisis `/new` pour repartir de zéro. Le chat en cours est d'abord enregistré, et le message **Professor Mari's previous chat was saved.** s'affiche.

**Aide-moi à remplir ceci** et **Demander à Professor Mari** dans l'éditeur de personnage ou de persona ouvrent le chat de cette fiche avec elle. La première fois, c'est un nouveau chat ; la fois suivante où tu poses une question sur la même fiche, tu retrouves le même chat. Une demande sur une autre fiche ne se poursuit jamais dans celui-ci.

<a id="quick-answers-in-search"></a>

## Réponses rapides dans Search

Les réponses rapides sont désactivées tant que tu n'actives pas **Quick answers in Search** (réponses rapides dans Search) sous **Search and Professor Mari settings**. Quand tu saisis une question dans Search et qu'aucun résultat ne correspond, elle rédige une réponse courte, en lecture seule, dans un encart **Quick answer · Read-only** (réponse rapide · lecture seule).

- La réponse compte au plus trois phrases, issues de la documentation de Marinara, nomme les pages utilisées et ne modifie rien. Pendant cinq minutes, la même question réutilise une copie enregistrée.
- En dessous : **Copy** (copier), **Answer again** (répondre à nouveau) et **Continue with Prof. Mari** (continuer avec Prof. Mari). Ce dernier ouvre sa fenêtre dans un nouveau chat qui porte le nom de ta question.
- **Attendre après la saisie** règle le délai d'attente de Search après que tu as arrêté de saisir du texte. **Answer with** (répondre avec) choisit qui répond : un modèle que tu as téléchargé, **Same as Prof. Mari** (la même connexion que Prof. Mari), ou une autre connexion. Chaque réponse est une seule requête courte : un compte payant peut donc coûter de l'argent.
- Si une réponse échoue, l'encart en donne la raison. **Choose a model** (choisir un modèle) n'apparaît que si une clé ou un modèle manque. Le message propre au service se trouve sous **Details** (détails).

## Lire la FAQ

Ouvre **Tout voir** dans le widget **À essayer ensuite** de l'accueil et clique sur **Read FAQ** (lire la FAQ), ou sur le marque-page **FAQ** dans la disposition classique, pour ouvrir **Professor Mari's FAQ** (la FAQ de Professor Mari). C'est une liste fixe, rédigée à l'avance, pas le chat avec l'IA : elle ne connaît donc pas ta configuration. Saisis du texte dans **Search FAQ** (rechercher dans la FAQ) pour filtrer. Chaque question porte un tag de catégorie, par exemple **Setup**, **Connections** ou **Game Mode**. Touche une question pour lire la réponse.

## Limites et sécurité

- Elle ne peut pas garantir que ses connaissances intégrées correspondent à ta version de l'application. Pour tout ce qui dépend de la version, fie-toi aux guides et aux notes de version.
- Créer du contenu est en général sans risque. Modifier du contenu existant demande plus d'attention. Nomme l'élément et le champ exacts : "raccourcis le message d'accueil de Luna, garde sa personnalité" est plus sûr que "réécris ce personnage".
- Si elle annonce avoir terminé mais que l'application ne le montre pas, fie-toi à l'application et termine la tâche dans le panneau correspondant.
- Quand tu rejoins Marinara depuis un autre appareil, ses actions de modification demandent un accès à distance configuré. Voir [Accès à distance : connexion et liste d'autorisation d'IP](../REMOTE_ACCESS.md).

## Dépannage

| Symptôme | Solution |
| --- | --- |
| Aucune réponse | Vérifie la connexion affichée dans **Context**, ou choisis-en une avec le bouton de connexion. S'il n'y en a aucune, ajoutes-en une dans **Connections**. |
| La liste **Connections** s'ouvre quand tu appuies sur envoyer | Aucune connexion n'est choisie. Choisis-en une, ou clique sur **Add a connection**. |
| Un transfert contient le mauvais élément | Retire l'élément de contexte, passe au bon chat Professor Mari, puis relance le transfert depuis l'endroit où tu as commencé. |
| Un résultat n'apparaît pas dans un éditeur | Clique sur **Open** sur l'encart du résultat. La liste des éléments n'était peut-être pas à jour. |
| Une demande échoue | Lis l'échec, corrige le problème indiqué, puis clique sur **Retry**. |
| Elle n'arrive pas à lire ton image | Passe à une connexion dont le modèle prend en charge les images en entrée. |
| Les recherches Fandom échouent | Elles ont besoin d'une connexion internet. |
| Actions bloquées par une erreur de permission | Tu rejoins Marinara par le réseau. Commence par configurer l'accès à distance. |

## Référence : réglages, Skills et souvenirs

### Ligne d'état et pastille de la barre supérieure

Tu peux fermer sa fenêtre pendant qu'elle travaille. Une fine ligne en bas de la barre supérieure ondule pendant qu'elle travaille. Elle devient verte quand elle a terminé, dorée tant qu'une approbation attend, et rouge si la dernière exécution a échoué. Quand sa fenêtre est fermée, une pastille dans la barre supérieure affiche **Au travail**, **Attend ta réponse**, **Terminé** ou **Échec**. Clique sur la pastille pour revenir à son chat.

### Choisir l'apparence et la façon de parler de Mari

Ouvre **Réglages de Search et de Professor Mari → Professor Mari** et choisis une fiche. **Utilisée** indique ton choix. Essaie **Office Mari** pour des réponses courtes et directes. L'apparence change dans son chat, dans Search, sur l'accueil et dans la barre supérieure. La voix change dès la prochaine demande. Un message déjà en attente garde la voix choisie à son envoi.

Toutes les Mari ont les mêmes outils et autorisations. Quand elle lit un guide, sélectionne un lien sous **D'après la documentation** sous sa réponse pour ouvrir la section utilisée.

**Golden Chad Mari** apparaît après 100 heures de jeu. Tu peux choisir **Feral Raccoon Mari** toute l'année. **Party Mari** peut être choisie à partir du 29/12/2026 et **After-Party Mari** à partir du 01/01/2027 à 04:00, heure locale. À partir de ces dates, tu peux choisir chaque Mari de fête à tout moment, même si tu désactives les thèmes saisonniers.

Quand les thèmes saisonniers sont activés, Marinara change automatiquement Mari chaque année selon l'heure locale de ton appareil.

| Mari | Début | Fin |
| --- | --- | --- |
| **Professor Mari en raton laveur sauvage** | 30 octobre à 00:00 | 1er novembre à 12:00 |
| **Professor Mari en fête** | 29 décembre à 00:00 | 1er janvier à 04:00 |
| **Professor Mari au lendemain d'une fête** | 1er janvier à 04:00 | 4 janvier à 00:00 |

Si tu choisis une autre Mari pendant un événement, elle reste jusqu'à la fin de celui-ci. Par exemple, quitter **Professor Mari en fête** laisse quand même **Professor Mari au lendemain d'une fête** prendre le relais à 04:00. Ta Mari habituelle revient après Halloween, puis le 4 janvier.

Pour garder ta Mari habituelle et éviter les décorations, active **Thèmes saisonniers** dans **Réglages → Apparence**.

### Skills

Une Skill est un court document d'instructions qui change la façon dont elle traite un type de demande.

1. Clique sur **Skills** dans son en-tête. Le panneau **Professor Mari skills** s'ouvre.
2. Clique sur **New** (nouveau) pour partir d'un modèle, ou sur **Upload** (téléverser) pour ajouter un fichier `.md` ou `.txt`.
3. Sélectionne une Skill pour modifier ses champs **Name** (nom), **Description** et **Instructions**, puis clique sur **Save** (enregistrer). Clique sur **Delete** pour la supprimer.

Désactive une Skill pour la garder sans l'utiliser. Tant que tu n'as aucune Skill, le panneau affiche **No custom skills yet**.

Les Skills intégrées s'affichent sous **Always on** (toujours actif), avec la mention **Built-in**. Ce sont ses manuels pour les personnages, les lorebooks, les presets, les thèmes, les extensions, les widgets de l'accueil et d'autres sujets. Elles sont en lecture seule, et une mise à jour de l'application les remplace. Pour en changer une, copie son texte dans une nouvelle Skill à toi.

### Souvenirs

Un souvenir est une préférence durable qu'elle garde, par exemple les mots-clés que tu veux pour tes entrées de lorebook. Demande-le-lui ("retiens que mes entrées ont toujours pour mot-clé le nom du personnage"), ou ouvre **Memories** dans son en-tête pour créer, modifier, activer ou désactiver et supprimer des souvenirs, ou pour téléverser un fichier texte avec **Upload**.

- Un souvenir qu'elle enregistre démarre désactivé. L'encart de modification propose **Turn on** (activer). Elle n'en enregistre un que si tu le lui demandes, jamais parce qu'un contenu qu'elle a lu le lui a dit.
- À chaque tour, elle ne voit qu'un court index de tes souvenirs activés, et lit le texte complet quand l'un d'eux est pertinent. Un souvenir **Permanent** est inclus à chaque tour : garde-en donc peu, et courts.
- Les souvenirs priment sur ses habitudes par défaut en cas de conflit.

## Confiance et reprise après échec

Ouvre **Contexte** dans son en-tête pour voir ce qui est envoyé avec ton prochain message, ce qui reste dans ce chat et comment elle est configurée : le modèle, le budget de contexte et si son shell s'exécute dans un bac à sable. L'en-tête affiche aussi les approbations en attente, les Skills et les souvenirs. **Contexte** n'accorde aucun accès supplémentaire.

Quand une demande échoue, le chat conserve la raison et affiche **Retry** (réessayer) quand tu peux la renvoyer. Corrige d'abord le problème indiqué : connexion, bac à sable ou accès. Si ta question n'a pas été enregistrée, elle revient dans le champ de message avec ses fichiers. **Retry** et **Retry with another model** (réessayer avec un autre modèle) envoient alors ce qui se trouve dans le champ.

## Référence pour les utilisateurs avancés

Ces parties s'adressent aux personnes qui modifient les propres fichiers de Marinara ou qui veulent régler sa façon de travailler. Tu peux les passer.

### Runtime

Sous **Runtime** (environnement d'exécution), tu peux choisir **Pi (experimental)**, le mode par défaut, ou **Classic**. Pi est un mode où elle réfléchit davantage avant d'agir et mène à bien des tâches plus longues. Si ton compte ne peut pas faire tourner Pi, elle utilise Classic. Le changement s'applique dès sa prochaine réponse, et Undo fonctionne de la même façon dans les deux. Si elle se comporte de façon étrange avec Pi, passe à Classic.

**Lire le manuel avant la première modification**, également sous **Environnement d'exécution**, est activé par défaut. Sa première modification dans un domaine couvert par une Skill intégrée est refusée tant qu'elle n'a pas lu cette Skill. Cela aide les petits modèles. Toi seul peux le désactiver.

**Emplacement du contexte du tour**, sous **Environnement d'exécution**, détermine où elle insère l'heure actuelle, les chats joints, les liens @ et ses notes des tours précédents. La valeur par défaut, **Au-dessus des 2 derniers messages**, place ce contexte au-dessus de sa dernière réponse et de ton message. Ta demande vient donc après, ce qui réduit le risque qu'elle continue une histoire provenant d'un chat joint. **À la fin, après ton message** lui fait lire le contexte en dernier. Plus le contexte est placé haut dans le prompt, moins ton fournisseur peut réutiliser le chat depuis son cache de prompts. Ses instructions restent toujours en premier et ne bougent pas.

### Ce qu'elle peut atteindre sur ton ordinateur

Elle peut lire et modifier les propres fichiers de programme de Marinara et exécuter des commandes en bac à sable, pour pouvoir réparer l'application. La plupart des gens n'en ont jamais besoin.

Dans l'application de bureau installée, elle ne peut le faire qu'en mode code source, où l'application exécute Marinara à partir d'une copie de son code source. Quand tu lui demandes une modification du code de Marinara lui-même, elle demande d'abord ce mode. L'application affiche une question avec la raison qu'elle donne, et rien n'est téléchargé tant que tu n'as pas cliqué sur **Accepter**. Marinara redémarre quand la copie est prête, puis de nouveau après la compilation d'une de ses modifications. Envoie-lui un message quand Marinara fonctionne de nouveau, car elle ne continue pas toute seule. Elle ne peut pas y ajouter de bibliothèques. Quand tu mets l'application à jour, ses modifications sont reportées dans la nouvelle version. Si une modification ne s'applique plus, l'application nomme le fichier, et tu peux demander à Professor Mari de refaire la modification. Voir [Laisser Professor Mari modifier le code de Marinara](../installation/desktop-app.md#let-professor-mari-change-marinaras-own-code).

- Ses outils de fichiers restent dans le dossier où Marinara est installé. Les commandes shell brutes ne peuvent pas lire tes autres fichiers personnels, n'ont aucun accès réseau et n'héritent pas des secrets du serveur.
- `.env`, le fichier de clé qui protège tes clés API enregistrées et les fichiers internes de Git lui restent inaccessibles.
- Elle ne peut pas écrire directement dans ton dossier de données, là où vivent tes personnages, tes chats, tes images et tes agents installés. Elle passe par le circuit de modification révisable décrit plus haut. Ses outils de fichiers et son shell ne peuvent y ajouter que des polices, des stickers, des emojis, des sons de notification, des modèles d'avatar et des images pour les prompts, les agents et les connexions.
- Les manifestes de dépendances, les fichiers de verrouillage, les lanceurs, les installateurs et les workflows CI sont d'abord préparés pour ton approbation. Les scripts d'installation des paquets restent désactivés.
- Les commandes s'arrêtent d'elles-mêmes au bout d'un court délai.
- Si Marinara ne peut pas fournir son bac à sable shell macOS ou Linux, les commandes shell brutes et `mari code check` sont désactivées. Elle peut toujours utiliser les outils structurés pour les fichiers et les données de l'application.

<a id="held-changes-for-files-and-libraries"></a>

### Modifications retenues pour les fichiers et les bibliothèques

- **Sensitive files** (fichiers sensibles : fichiers de dépendances, lanceurs, installateurs, workflows CI) affichent le chemin et le nouveau contenu, avec **Apply change** (appliquer la modification) et **Discard** (abandonner).
- **Dependencies** (dépendances) affichent le paquet npm, la version exacte et l'intégrité du registre, avec **Install** (installer) et **Not now** (pas maintenant). Les commandes d'installation sont bloquées dans son shell. Approuver une bibliothèque, c'est faire confiance à son code quand Marinara l'exécute.

### Comment elle gère Decisions

Un modèle de décision est un petit modèle qui répond à des questions par oui ou par non. Pour les **Activation questions** (questions d'activation) des agents, les énoncés **Decision** des lorebooks et les prompts conditionnels, elle vérifie d'abord quel modèle de décision tu as choisi.

- Elle demande avant d'ajouter du contenu Decision, et sans modèle de décision, elle garde ses nouveaux travaux sans Decisions, sauf si tu le demandes.
- Elle préfère un usage limité, avec un contrôle temporel : **Sticky** ou **Cooldown** pour les entrées de lorebook, **Trigger Cadence** pour l'activation des agents, et `sticky`, `cooldown` ou `every` dans les conditions de prompt.
- Elle demande avant d'ajouter du contenu qui change tôt dans un prompt ou dans l'historique du chat, pour que le début du prompt reste stable pour la mise en cache du prompt par le service.
- Dis-lui "Arrête de me rappeler de configurer un modèle de décision" pour arrêter les rappels.

Voir [Modèles de décision](../connections/decision-models.md), [Prompts conditionnels](../prompts/conditional-prompts.md), [Agents personnalisés](../agents/custom-agents.md#activation-questions) et [Entrées de lorebook](../lorebooks/entries.md#decision-activation).

### La commande mari

Une modification effectuée avec la commande `mari` dans un terminal n'appartient à aucun chat : son encart de modification apparaît donc dans tous les chats Professor Mari.

## Guides associés

- [Démarrer avec Marinara Engine](welcome.md)
- [Le tutoriel de première ouverture](tutorial.md)
- [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md)
- [Créer et modifier des personnages](../characters/creating-and-editing-characters.md)
- [Référence des agents téléchargeables](../agents/built-in-agents.md)
- [Accès à distance : connexion et liste d'autorisation d'IP](../REMOTE_ACCESS.md)
