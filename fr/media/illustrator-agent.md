# Agent Illustrator

L'agent **Illustrator** est un agent téléchargeable qui dessine des images de tes scènes pendant que tu discutes. Ce guide explique comment l'activer, choisir un style graphique et un modèle d'image, et créer des clips. Un agent est un petit assistant IA qui tourne automatiquement pour un chat.

## Ce que fait l'agent Illustrator

L'agent Illustrator est un agent de post-traitement : il s'exécute une fois que l'IA a terminé chaque réponse. Il lit la dernière réponse et juge si le moment mérite une image. Si c'est le cas, il rédige un prompt d'image (le texte qui indique à un modèle d'image ce qu'il doit dessiner) et l'envoie à ton service d'images. Chaque image qu'il crée est enregistrée dans la **Gallery** (galerie) du chat.

Il ne dessine pas à chaque message. Après avoir créé une image, il attend par défaut 5 messages acceptés, les tiens comme ceux de l'assistant, avant de pouvoir en créer une autre. Chaque chat Roleplay peut modifier ce nombre. Faire un swipe (réponse alternative) ou régénérer une réponse ne fait pas avancer le compteur. S'il juge qu'un moment ne mérite pas d'image, il le laisse passer.

Il fonctionne dans les chats Roleplay et Game Mode. Son installation ajoute aussi les selfies et les [messages vidéo](../conversation/selfies.md#video-messages) en Conversation. La configuration décrite dans ce guide concerne Roleplay. Game Mode utilise un seul interrupteur (voir [Game Mode](#game-mode-the-game-illustrator-toggle)).

## Avant de commencer

L'agent Illustrator rédige le prompt, mais c'est un modèle d'image distinct qui dessine l'image. Il t'en faut un. Voir [Fournisseurs de génération d'images et configuration](image-providers.md).

Tu peux lui fournir un modèle d'image de deux façons.

1. Règle la tâche **Images** dans l'onglet **Tâches** (**Bibliothèque → Connexions**, puis **Tâches ›** sous **Modèle principal**).
2. Ou donne à l'agent Illustrator son propre modèle d'image sur son écran **Ouvrir la configuration**.

Si aucun modèle d'image n'est trouvé, l'image échoue et l'application te demande d'en choisir un.

## Activer l'agent Illustrator

Avant de commencer : installe **Illustrator** depuis **Library → Agents** (Bibliothèque → Agents). Voir [Présentation des agents](../agents/agents-overview.md).

1. Ouvre le chat Roleplay que tu veux illustrer.
2. Ouvre **Réglages du chat** et repère **Agents**.
3. Active **Activer les agents**.
4. Dans le groupe **Images et son**, repère **Illustrator** et ajoute-le avec le bouton plus.

Une carte **Illustrator** avec ses propres options apparaît. Les agents consomment des tokens supplémentaires et peuvent ajouter des appels au modèle à chaque tour. Les estimations de tokens ne portent que sur les instructions des agents.

<a id="game-mode-the-game-illustrator-toggle"></a>

### Game Mode : l'interrupteur Game Illustrator

Game Mode n'a pas d'options **Mode de prompt** ni **Modèle rédacteur de prompts**. Ouvre les **Réglages du chat** du jeu, puis **Agents**, et active **Illustrator de Game** sur la fiche **Illustrator** ("Génère automatiquement des illustrations de scène, des portraits de PNJ et des arrière-plans de lieux pendant la partie").

L'interrupteur est présent même si tu n'as téléchargé aucun agent. Choisis ensuite un **Modèle d'image** sur la même fiche. Tant que les deux ne sont pas définis, **Générer un fond** dans la fenêtre **Ressources du jeu** reste grisé et indique ce qui manque ; son lien **Ouvrir les réglages d'Illustrator** te mène à la fiche.

## Voir ce qu'utilisera la prochaine image

Dans un chat Roleplay, le haut de la carte **Illustrator** affiche un résumé, **Prochaine image dans ce chat**. Il répond à « quel modèle dessine ça ? » avant que tu ne dépenses quoi que ce soit :

- **Modèle d'image** dessine l'image. **En cas d'échec** est le modèle qui prend le relais.
- **Rédacteur du prompt** est le modèle qui écrit le prompt.
- **Style** est le profil de style.
- **Références** indique si les images des personnages vont au modèle d'images, au rédacteur du prompt, aux deux ou à aucun. Pour un workflow ComfyUI, il indique aussi combien d'emplacements d'image contient le workflow.

À côté de chaque valeur figure sa provenance, comme **Ce chat**, **Configuration d'Illustrator** ou **Valeur par défaut d'Images**. Clique dessus pour ouvrir ce réglage. Les chats Conversation où les selfies sont activés affichent le même résumé sous le nom **Prochain selfie dans ce chat**.

## Choisir un style graphique

Le sélecteur **Prompt Mode** (libellé **Prompt** sur la carte) définit le style graphique de chaque prompt que l'agent Illustrator rédige. Un nouvel agent Illustrator démarre sur **Background**.

| Style | Ce qu'il dessine |
| --- | --- |
| **Illustration** | Une image de scène unique et soignée. Le style généraliste. |
| **Comic Page** | Une page de bande dessinée avec cases, bulles de dialogue, cartouches et onomatopées. |
| **Colored Manga** | Une scène de manga en couleur, avec bulles stylisées et onomatopées. |
| **B&W Manga** | Une page de manga en noir et blanc, au trait encré et aux ombres en trames. |
| **Background** | Un lieu ou un plan d'ambiance, sans personnage. |
| **Selfie** | Un selfie dans la peau du personnage, ou un portrait pris sur le vif. |

Le rendu final dépend aussi de ton profil de style. Voir [Profils de style d'image](style-profiles.md).

Pour dessiner une seule image dans un autre style sans changer le choix du chat, saisis `/illustrate template=` et le nom du style, par exemple `/illustrate template="Comic Page"`. Voir [Commandes slash](../chats/slash-commands.md#illustrate-and-make-artifacts).

## Choisir le modèle de rédaction du prompt

Le **Modèle rédacteur de prompts** est le modèle de texte qui écrit le prompt d'image. Il ne dessine pas. Choisis-le dans la liste **Modèle rédacteur de prompts** de la carte. La valeur par défaut est **Valeur par défaut de l'agent** : le modèle propre à Illustrator si tu lui en as attribué un, sinon ton modèle Agents, sinon celui du chat. Les images de scènes Game utilisent le modèle de scène, puis celui du chat, puis ton modèle Agents. Le champ indique le modèle utilisé, qui sert aussi aux selfies, aux vidéos et aux images créées depuis le champ de saisie. Choisis un autre modèle de texte si tu veux que ce soit un autre modèle qui rédige les prompts.

Le modèle d'image qui dessine l'image est celui que tu as défini dans **Avant de commencer**.

## Garder des personnages cohérents

Deux réglages sur la fiche aident les personnages à garder la même apparence d'une image à l'autre. **Joindre l'apparence de la fiche** est activé par défaut pour les images, car il ajoute seulement du texte et ne coûte rien de plus. **Envoyer l'avatar en référence** est désactivé par défaut. Marinara l'a activé une fois sur les configurations d'Illustrator antérieures à ce réglage par défaut, car il était impossible de distinguer une option laissée désactivée d'un choix explicite. Si tu veux la désactiver, désactive-la de nouveau sur l'agent ou dans un chat : elle le restera.

**Joindre l'apparence de la fiche** ajoute le texte d'apparence enregistré de chaque personnage visible au prompt d'image. Dans un chat Roleplay, c'est une liste avec quatre choix.

- **Off** (désactivé)
- **Images only** (images seulement), le comportement habituel.
- **Videos only** (vidéos seulement) : un clip reçoit le texte d'apparence des personnages qu'il montre. C'est surtout utile pour un clip **Prompt only**, qui n'a pas d'image.
- **Images and videos** (images et vidéos) : les deux.

Quand ce réglage est activé, une fiche ou un persona qui utilise des **Tags d'image** envoie ces tags à la place de la prose de **Apparence**. Utilise-les quand la prose est écrite pour le narrateur mais convient mal à un modèle d'image. Garde la description complète dans l'onglet **Prose** de **Apparence** et mets une version plus courte, sous forme de tags, dans son onglet **Tags d'image**, avec **Utiliser pour les prompts d'image** coché. Si les tags sont décochés ou vides, les prompts d'image utilisent la prose. Le narrateur voit toujours la prose. Une alternative d'apparence active dans le chat utilise ses propres tags ou sa propre prose.

Les **Tags négatifs** d'une fiche ou d'un persona parviennent au rédacteur du prompt de la même façon. Il les copie dans le prompt négatif propre à ce personnage sur NovelAI, ou dans celui de l'image quand le personnage y est seul, sauf si un tag entre directement en conflit avec la scène. Avec plusieurs personnages sur un autre modèle d'image, ils restent hors du prompt négatif, qui toucherait tout le monde. Marinara n'ajoute rien par-dessus : ils ne sont donc jamais envoyés deux fois, même avec **Grammaire du prompt** sur **Désactivé** (voir [Profils de style](style-profiles.md#prompt-grammar-modes)).

**Envoyer l'avatar en référence** (envoyer les avatars en référence) envoie au service d'images les avatars des personnages et des personas, ou leurs sprites, comme images de référence, pour que le modèle puisse reprendre un visage ou une tenue. Tous les services ne les acceptent pas. Dans un chat Roleplay, c'est une liste comme **Joindre l'apparence de la fiche**. Si les vidéos sont incluses, un clip dont **First frame** (première image) vaut **Prompt only** part de l'avatar ou du sprite du personnage, et le choix s'affiche comme **Prompt only (avatar from Envoyer l'avatar en référence)**.

Un personnage ou un persona dont **Utiliser comme référence pour les illustrations** est activé, sous sa [fiche de personnage](../characters/sprites.md#character-sheet), envoie cette fiche à la place de l'avatar. La fiche part avec les illustrations même quand **Envoyer l'avatar en référence** est désactivé. Dans ce cas, seules les fiches sont envoyées, sans avatars ni sprites.

**Reference pictures go to** (destinataires des images de référence) choisit qui reçoit les images de référence, fiches comprises :

- **Automatique** (par défaut) : le modèle d'image si sa connexion accepte les images de référence, sinon le rédacteur du prompt.
- **Image model** (modèle d'image) : uniquement le modèle d'image. Une connexion qui ne les accepte pas n'en reçoit aucune.
- **Prompt writer** (rédacteur du prompt) : seulement le rédacteur de prompts d'Illustrator, qui les regarde et décrit ce qu'il voit dans le prompt d'image.
- **Les deux** : le modèle d'image et le rédacteur du prompt.

Utilise l'option du modèle qui rédige le prompt pour les connexions d'image qui ne peuvent pas recevoir d'images de référence, comme Pollinations ou les modèles NovelAI antérieurs à V4.5. Il faut qu'il puisse lire les images. Si le rédacteur les refuse, sa requête est renvoyée sans les images, et il n'en reçoit plus jusqu'au redémarrage du serveur. Un rédacteur dont la connexion est marquée comme incapable de lire les images n'en reçoit aucune. Envoyer des images au rédacteur consomme des tokens à chaque exécution. Au plus quatre images sont envoyées : celles des fiches nommées dans `[illustrate: characters="…"]`, ou, à défaut, celles des personnages actifs du chat et du persona, puis les images de leurs éléments de [garde-robe](../characters/wardrobe.md#reference-pictures) portés, puis les images des entrées de lorebook actives. **What to carry over from the pictures** (ce qu'il faut reprendre des images) indique ce que le modèle de rédaction copie, par exemple seulement l'apparence et pas le style graphique. Un chat Roleplay peut définir son propre réglage **Envoyer les images de référence à** sous **Envoyer l'avatar en référence**.

Dans un chat Roleplay, les images de **Images de référence** d'une entrée de lorebook sont aussi envoyées au modèle d'images quand l'entrée est active pour la réponse. Utilise-les pour une tenue, un objet ou une pièce à reproduire. Aucun réglage n'est à activer. Seuls les services acceptant les images de référence les reçoivent. Stability AI, Arli AI, SD Web UI et Draw Things n'en reçoivent pas, car ils prendraient l'image de l'entrée comme point de départ. Avec **Envoyer l'avatar en référence** activé, elles suivent **Envoyer les images de référence à**, comme les avatars : **Rédacteur de prompts** les envoie plutôt au rédacteur, après les images des personnages. Elles suivent **Image de référence du lieu** de [World Maps](../agents/hierarchical-maps.md) et les avatars, dans la limite de six images au total. Une entrée dont **Position** vaut **Sortie** n'envoie ses images que lorsque son Outlet est utilisé, et jamais depuis le bouton **Illustrer** de la galerie.

<a id="control-how-often-it-draws"></a>

## Contrôler la fréquence des images

La carte Illustrator a un bouton **Ouvrir la configuration** qui ouvre l'écran de configuration complet. Tu y règles l'intervalle d'exécution par défaut et tu donnes à l'agent son propre modèle d'image.

Chaque chat Roleplay a son propre **Intervalle de génération d'images** (intervalle des images) sur la carte, dans **Réglages du chat** ("Nombre de messages entre deux images automatiques dans ce chat. 0 signifie uniquement sur demande."). Un chat sans valeur définie utilise celle de l'écran de configuration, **5** par défaut. La carte affiche **Valeur par défaut de l'agent utilisée** ou **Remplacement du chat**. Appuie sur **Utiliser la valeur par défaut de l'agent** (utiliser la valeur par défaut de l'agent) pour y revenir. Quand tu ajoutes l'agent Illustrator à un chat, la fenêtre d'ajout affiche le même champ et l'enregistre pour ce chat uniquement.

Règle **Image Run Interval** sur **0** pour passer en mode manuel uniquement. Cela arrête les exécutions automatiques, y compris les arrière-plans de scène automatiques, mais garde l'agent disponible pour les actions de la Gallery. Indique un nombre positif pour reprendre.

Pour créer une image tout de suite, ouvre **Réglages du chat**, déplie **Galerie** et clique sur **Illustrer** (illustrer). L'agent Illustrator s'exécute une fois, sur-le-champ, et le bouton affiche **Génération...**.

## Créer des clips

Dans un chat Roleplay, **Réglages du chat → Agents → Illustrator** (réglages du chat → Agents → Illustrator) propose un réglage **Illustrator crée** (ce que crée Illustrator).

- **Pictures** (par défaut) : des images seulement.
- **Pictures and clips** : Illustrator peut aussi transformer une nouvelle image en court clip quand le mouvement fait tout l'intérêt du moment, par exemple une scène d'action, une poursuite ou un objet qui se brise. Cela comprend les images que le narrateur demande avec `[illustrate]`. Il décrit lui-même le mouvement, en suivant les **Video prompting instructions** (instructions de prompt vidéo) du modèle vidéo. L'image s'affiche d'abord, puis Marinara ajoute le clip au même message quand il est prêt.
- **Clips only** : partout où Illustrator afficherait une image, il affiche un court clip. L'image qu'il dessine devient l'image de départ du clip et va dans la Gallery, pas dans la réponse. Si le clip échoue, l'image s'affiche.

Les clips utilisent le modèle vidéo défini sous **Vidéos de scène**, et chaque clip représente une requête vidéo. Sans modèle vidéo fonctionnel, Illustrator crée des images, même avec **Clips only**. Les agents personnalisés qui créent des images suivent le même réglage. Voir [Génération de vidéos de scène](scene-video.md).

**Video Run Interval** (intervalle des vidéos) apparaît dès qu'Illustrator crée des clips. C'est le nombre de messages, les tiens comme ceux de l'assistant, qui doivent passer après un clip avant le suivant. Il est distinct de **Image Run Interval**.

- Avec **Clips only**, chaque exécution produit un clip, **Video Run Interval** fixe la fréquence d'exécution d'Illustrator, et **Image Run Interval** est masqué.
- Un chat sans valeur utilise la valeur **Intervalle de génération vidéo** de l'écran **Ouvrir la configuration**, ou 5.
- **0** : Illustrator ne crée aucun clip de lui-même, y compris pour les images demandées avec `[illustrate]`, qui reçoivent leur image à la place.
- Une réponse reçoit au plus le nombre de clips fixé par **Videos per reply** (vidéos par réponse), sous **Réglages → Médias → Génération de vidéos** (Paramètres → Médias → Génération de vidéos).
- Tu peux toujours animer une image depuis la Gallery. Avec **Clips only**, le bouton **Illustrate** d'un message crée un clip.
- Un swipe d'une réponse qui a reçu un clip compte comme une nouvelle réponse et peut recevoir son propre clip. Le swipe précédent garde son clip.

**First frame**, dans la même section, détermine le point de départ de chaque clip Roleplay : les clips d'Illustrator, `/video` et le bouton **Video** de la Gallery. Les choix sont une nouvelle image d'Illustrator, l'avatar ou le sprite du personnage nommé, l'image avec l'avatar comme solution de repli, ou aucune image. Les messages vidéo de Conversation utilisent le même réglage.

- **Clips only** avec l'avatar ou sans image : aucune image n'est dessinée. Le clip est créé à partir de la scène et du mouvement décrits par Illustrator.
- **Pictures and clips** : l'image s'affiche toujours, et seul le clip part de l'avatar ou de rien.
- Aucune première image choisie : un clip ne fait jamais dessiner une image rien que pour lui. **Pictures and clips** anime l'image qu'Illustrator vient de créer. **Clips only**, `/video` et **Video** créent le clip à partir de la scène seule.

Un clip sans image propre décrit toutes les personnes qu'il nomme, y compris ton persona. L'avatar de départ est celui de la première personne nommée.

Relancer Illustrator depuis le bouton **Illustrate** d'un message suit aussi **Illustrator makes** et **First frame**.

## Arrière-plans et météo

Illustrator peint aussi des arrière-plans. Sur la carte Illustrator dans **Réglages du chat → Agents** :

- **Générer les arrière-plans de scène** peint un arrière-plan quand l'histoire arrive dans un nouveau lieu, sauf si tu as déjà une image pour celui-ci.
- **Variantes météo des arrière-plans** repeint l'arrière-plan actuel selon la météo de l'histoire, en ne dessinant la pluie ou la neige animée que sur les fenêtres de la pièce.
- **Versions des arrière-plans selon l'heure de la journée** repeint l'arrière-plan à l'aube, de jour, au coucher du soleil ou de nuit lorsque l'heure de l'histoire change.
- **Vérifications du modèle de décision** fait vérifier chaque réponse par un modèle de décision pour détecter un nouveau lieu, une nouvelle météo ou une nouvelle heure, sans attendre l’intervalle d’exécution.

Les trois sont désactivés par défaut. Voir [Arrière-plans créés par Illustrator](scene-backgrounds.md).

<a id="check-pictures-with-a-decision-model"></a>

## Vérifier les images avec un modèle de décision

Avec un [modèle de décision intégré capable de lire les images](../connections/decision-models.md#features-that-look-at-pictures) (Liquid d1, Valen ou Winnow), la carte Illustrator propose trois réglages supplémentaires. Tous sont désactivés par défaut et grisés avec un ⓘ en l'absence d'un tel modèle.

- **Vérification des images** examine chaque nouvelle image, version météo et selfie, et vérifie que l'image montre ce qui a été demandé. Un selfie est aussi comparé à l'avatar du personnage. **En créer une autre si elle ne correspond pas** crée une nouvelle image après un échec. **Toujours en créer deux et garder la meilleure** crée deux images et garde la meilleure. Chaque image supplémentaire est une génération d'image de plus.
- **Vérifier aussi** (sous **Vérification des images**) ajoute tes propres vérifications, une par ligne, jusqu'à 6, par exemple `Kaelen has short red hair`. Commence une ligne par `not:` pour quelque chose que l'image ne doit pas montrer, par exemple `not: The picture has writing or a watermark`.
- **Ne pas créer d'image si la dernière montre déjà la scène** compare la dernière image du chat à ce qui va être dessiné et évite une répétition. Les images que tu demandes sont toujours créées.
- **Réutiliser un arrière-plan de la bibliothèque qui ressemble au lieu** affiche un arrière-plan de la bibliothèque correspondant au nouveau lieu au lieu d'en créer un. Quand ton modèle **Embeddings** lit les images, comme le modèle intégré Nemotron-3.5-Embed-1B, les 2 arrière-plans qui ressemblent le plus au lieu passent en premier, même sans mot en commun avec lui. Voir [Réutiliser les images que tu as déjà](scene-backgrounds.md#reusing-pictures-you-already-have).

Dans un chat Conversation, **Vérification des images** se trouve sur la carte Illustrator pour les selfies.

Une vérification qui ne peut pas s'exécuter compte comme réussie : l'image est donc conservée.

## Plusieurs personnages avec NovelAI

Quand le modèle d'image d'Illustrator est NovelAI sur un modèle V4, V4.5 ou V5, le modèle qui rédige le prompt ajoute une description par personnage visible, même s'il n'y en a qu'un. Chaque description contient l'apparence, la tenue, l'expression et la pose de ce personnage. Elle ne reçoit une position approximative dans le cadre que si la scène a une disposition claire ; sinon, NovelAI place les personnages lui-même. Marinara compare les descriptions à la liste des personnages de la scène, supprime celles qu'il ne peut pas associer, et envoie les autres à NovelAI sous forme de prompts natifs par personnage, à côté du prompt principal. Cela évite de mélanger les cheveux, les vêtements et les autres traits entre personnages. Les images créées avec **Illustrer** et avec la commande `[illustrate]` d'un personnage reçoivent les mêmes descriptions.

V5 accepte jusqu'à 22 personnages. V4 et V4.5 en acceptent jusqu'à 6. S'il y a davantage de personnages visibles, les plus importants sont conservés et les autres deviennent des figurants anonymes à l'arrière-plan.

Les traits fixes viennent du champ **Appearance**. S'il contient déjà des tags Danbooru, ils sont copiés tels quels. S'il est rédigé en prose, le modèle qui rédige le prompt le convertit en tags. Les vêtements viennent de la tenue actuelle du tracker de personnages quand celui-ci tourne, convertie elle aussi en tags.

Avec **Attach card appearance** activé, ce modèle reçoit aussi le texte Appearance complet de chaque fiche et de chaque persona du chat, pour que les fiches longues ou regroupant plusieurs personnages ne soient pas tronquées. Les fiches de groupe qui décrivent plusieurs personnages sous la forme `[NAME] tags | [NAME] tags` sont listées personnage par personnage. Le modèle copie les traits fixes dans la description correspondante, considère les tags de vêtements de la fiche comme une valeur par défaut que le tracker ou la scène remplace, et ignore les personnages absents de la scène. Quand des descriptions reviennent, Marinara ajoute une ligne d'apparence au prompt principal seulement pour un personnage visible que le rédacteur a laissé sans description. Quand le rédacteur omet toutes les descriptions, Marinara n'ajoute cette ligne que pour les personnages qu'il a indiqués comme visibles, et laisse de côté ceux dont les tags sont déjà dans le prompt principal.

Aucun réglage n'est nécessaire. Les descriptions n'apparaissent qu'avec NovelAI sur son propre serveur : un proxy ou un autre service n'est donc pas concerné. Avec **Vérifier les prompts avant l'envoi** activé, la fenêtre de vérification liste les descriptions sous le prompt principal, en lecture seule. Modifie le prompt principal comme d'habitude.

## Enregistrement dans les galeries et inspection du prompt

Dans **Bibliothèque → Configurations de chat → Réglages des images → Valeurs par défaut**, **Enregistrer automatiquement les images générées dans les galeries des personnages** est activé par défaut. Désactive-le pour ne plus ajouter les illustrations et les selfies du chat aux galeries des personnages et des personas représentés. Les images apparaissent toujours dans le chat et dans sa Gallery, et les enregistrements explicites dans une galerie fonctionnent toujours. Les entrées existantes ne changent pas. Les galeries partagent les fichiers d'images : ce réglage contrôle donc quelles galeries listent une image. Il ne supprime aucun fichier.

Pour les nouvelles illustrations NovelAI, l'inspecteur d'image affiche le prompt de scène et de style, suivi des descriptions positives des personnages, séparés par ` | `. Le prompt enregistré dans la galerie est le même.

Pour redessiner une illustration avec un prompt modifié, sans régénérer la réponse, ouvre-la et utilise **Regenerate image** (régénérer l'image). Voir [Régénérer une image](../chats/chat-gallery.md#regenerating-an-image).

Pour illustrer un ancien message Roleplay ou une plage de messages, utilise `/illustrate range=12` ou `/illustrate range=12-18`. Voir [Commandes slash](../chats/slash-commands.md).

## Guides associés

- [Fournisseurs de génération d'images et configuration](image-providers.md)
- [Profils de style d'image](style-profiles.md)
- [Arrière-plans créés par Illustrator](scene-backgrounds.md)
- [La galerie du chat](../chats/chat-gallery.md)
- [Agents : des aides IA pour tes chats](../agents/agents-overview.md)
- [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md)
