# Selfies

Un selfie est une image qu'un personnage génère de lui-même et envoie dans un chat Conversation, comme une photo partagée dans une application de messagerie. Tu peux aussi en demander un à la main, d'un personnage ou de ton persona. Ce guide couvre l'activation des selfies, le choix de leur apparence, la demande manuelle d'un selfie et les messages vidéo.

Les selfies viennent du package facultatif **Illustrator** et utilisent la génération d'images. Chaque selfie est une requête d'image au service que tu choisis, donc ils restent désactivés jusqu'à ce que tu les actives. Ils sont différents des images de scène en mode Roleplay et en Game Mode.

## Activer les selfies

**Avant de commencer :** installe **Illustrator** depuis **Bibliothèque → Agents**, et ajoute une connexion d'image, c'est-à-dire une clé ou une adresse enregistrée pour un service qui fait des images (voir [Fournisseurs de génération d'images et configuration](../media/image-providers.md)).

1. Ouvre un chat Conversation, puis ouvre **Réglages du chat**.
2. Trouve la section **Agents** et ouvre **Réglages d'Illustrator**.
3. Active **Selfies générés**. Les réglages de selfie apparaissent en dessous.
4. Dans **Selfie model**, choisis une connexion d'image, ou laisse le champ vide pour utiliser ton modèle Images par défaut (**Connexions → Tâches**).

Activer **Selfies générés** active aussi l'interrupteur principal **Commands** du chat.

Les personnages envoient des selfies seulement quand un modèle d'image est disponible : **Selfie model**, ou ton modèle Images par défaut. Sans aucun des deux, les réglages affichent "Choose a Selfie Provider to let characters generate selfie images."

Si ça n'a pas marché : **Réglages d'Illustrator** s'affiche seulement quand Illustrator est installé. Un selfie a aussi besoin de la commande **Selfies** activée (voir [Choisir quelles Commands un personnage peut utiliser](getting-started.md#choose-which-commands-a-character-can-use)).

## Réglages des selfies

Tous ces réglages sont dans **Réglages d'Illustrator** et s'appliquent seulement au chat actuel.

- **Selfie model** : la connexion d'image qui dessine l'image. La valeur par défaut est **Valeur par défaut d'Images** : ton modèle Images par défaut dans **Connexions → Tâches**. Sans modèle Images par défaut, le libellé est **None (no default Images model)**.
- **Modèle rédacteur de prompts** : le modèle de texte qui écrit la description de l'image. La valeur par défaut est **Agent default** : le modèle propre à Illustrator, sinon ton modèle Agents, sinon celui du chat.
- **Style d'image** : un ensemble enregistré de mots de style artistique, comme "anime". La valeur par défaut est le style par défaut des Style Profiles dans Advanced settings. Voir [Profils de style d'image](../media/style-profiles.md).
- **Images par génération** : combien de variantes faire pour chaque illustration ou selfie.
- **Resolution** : la taille de l'image. Elle s'affiche dès que les selfies disposent d'un modèle d'image. La valeur par défaut est 896x1152.
- **Envoyer l'avatar en référence** : envoie l'avatar ou le sprite de la personne présente dans le selfie comme image de référence, y compris ceux de ton persona. Désactivé par défaut. Il fonctionne seulement si le service d'image accepte des images de référence. Une [fiche de personnage](../characters/sprites.md#character-sheet) dont **Utiliser comme référence pour les illustrations** est activé remplace l'avatar, même quand ce réglage est désactivé.
- **Joindre l'apparence de la fiche** : ajoute au prompt le texte **Apparence** de chaque personnage ou persona présent dans le selfie. Désactivé par défaut.

Options de **Resolution** : 512x512, 512x768, 768x768, 768x1024, 896x1152 et 1024x1024. 896x1152 est un grand portrait qui convient à la plupart des selfies.

**Envoyer l'avatar en référence** et **Joindre l'apparence de la fiche** proposent chacun **Off**, **Images only**, **Videos only** et **Images and videos**.

Si la fiche ou le persona utilise des **Tags d'image** (l'onglet **Tags d'image** de **Apparence** dans l'éditeur, avec **Utiliser pour les prompts d'image** coché), Marinara les envoie à la place de la prose de **Apparence**. Une alternative d'apparence active dans le chat utilise ses propres tags ou sa propre prose. Utilise cette option quand **Apparence** est écrit pour l'histoire, pas pour les images. Quand **Joindre l'apparence de la fiche** est activé et qu'un seul personnage ou persona figure dans le selfie, ses **Tags négatifs** sont ajoutés au prompt négatif. Un selfie de groupe les omet.

Un selfie qu'un personnage envoie dans une réponse transmet aussi les images placées dans les **Images de référence** des entrées de lorebook actives pour cette réponse, quand le service d'image accepte des images de référence. Aucun réglage ne les active. Stability AI, Arli AI, SD Web UI et Draw Things n'en reçoivent aucune, car ils partiraient de l'image de l'entrée pour créer le selfie. Un selfie que tu demandes à la main n'en envoie aucune.

<a id="ask-for-a-selfie-by-hand"></a>

## Demander un selfie à la main

Saisis `/selfie` dans la zone de message, ou clique sur **Selfie** dans la **Galerie** du chat. Chaque selfie utilise **Selfie model** et coûte une requête d'image.

1. Saisis `/selfie`, puis qui y figure, puis ce que l'image doit montrer :
   - `/selfie at the beach` : le premier personnage du chat, à la plage.
   - `/selfie Emma at the beach` : le personnage Emma. Un prénom suffit quand un seul personnage le porte. Sinon, saisis le nom complet.
   - `/selfie me in the rain` : ton persona. `myself` et le nom de ton persona fonctionnent aussi.
   - `/selfie Emma with="James, me" at the beach` : un selfie de groupe. Emma le prend, James et toi y figurez. `with=` vient après le nom et accepte jusqu'à 6 personnes. Indique leur nom complet, un prénom porté par un seul personnage ou `me`.
2. Clique sur **Envoyer**, ou appuie sur <kbd>Enter</kbd> si **Envoyer avec Entrée** est activé pour ton mode de chat.
3. Si **Vérifier les prompts avant l'envoi** est activé (dans **Paramètres → Médias → Valeurs de génération par défaut**), relis ou modifie le prompt et clique sur **Générer**. Si tu annules, aucune requête d'image n'est envoyée.

Le selfie arrive dans un nouveau message de la personne qui y figure et est enregistré dans la Gallery. Ton propre selfie est publié comme ton message, sans demander de réponse. Envoie un message quand tu veux que les personnages répondent. Les réponses suivantes reçoivent une courte note qui décrit l'image, comme pour un selfie envoyé par un personnage.

Le modèle qui écrit le prompt de l'image ajoute aussi une phrase simple sur ce qu'elle montre. Clique sur l'image pour la lire au-dessus du prompt. Les réponses suivantes lisent cette phrase à la place du prompt. Si **Description des images** est activé, elles lisent plutôt la description du modèle de description d'image. Si le modèle omet la phrase, l'image n'en a pas et les réponses suivantes lisent le début du prompt.

Le modèle qui écrit la description de l'image lit les derniers messages du chat, autant qu'Illustrator en lit pour une image (son **Budget de l'agent**). Le texte tapé après le nom arrive en dernier et oriente l'image. Demande un selfie de groupe, par exemple `/selfie me group selfie with everyone`, pour inclure tous les personnages. Le tien t'inclut aussi.

L'entrée **Selfie** du menu plus ouvre un formulaire pour la même commande. Dans **Qui figure dans l'image**, sélectionne autant de personnages que tu veux et **Me**. Le premier personnage choisi envoie le selfie, et les autres y figurent. Le formulaire montre la ligne qu'il exécute, sous la forme `/selfie "Emma" with="James, me"`. Un personnage dont le nom contient une virgule ou un guillemet peut envoyer le selfie si tu le choisis en premier, mais il ne peut pas figurer parmi les autres, car la liste `with="..."` ne peut pas inclure ce nom ; le formulaire le signale. Répéter le nom de la personne qui envoie le selfie dans `with=` n'a aucun effet.

Un selfie de groupe est publié par la personne qui l'a pris. Le modèle qui écrit l'image reçoit la liste des autres personnes présentes, et chacune est dessinée à partir de sa propre apparence et de sa propre image de référence, selon les réglages **Envoyer l'avatar en référence** et **Joindre l'apparence de la fiche**. Leurs **Tags négatifs** sont exclus. Les réponses suivantes voient une note comme `[Emma sent a selfie with James and Fel: …]`.

Un nom ne correspond jamais à une partie de mot. Dans `/selfie a cozy morning`, le texte entier décrit l'image. Pour être sûr qu'un nom soit lu comme un nom, mets-le entre guillemets : `/selfie "Emma Frost" waving`.

Pour utiliser plutôt la galerie :

1. Ouvre **Réglages du chat** et déploie la section **Galerie**.
2. Clique sur **Selfie**. Avec plus d'un personnage, choisis celui qui le prend dans la liste à côté du bouton.
3. Attends pendant que le bouton affiche **Generating...**.

Tu vois "Selfie generated." et l'image apparaît dans le chat.

Si ça n'a pas marché : si l'image a été créée mais ne peut pas être publiée, elle reste dans la galerie et tu vois "The selfie was saved to the Gallery." `/selfie me` nécessite un persona sélectionné pour le chat.

## Comment les personnages envoient des selfies

Un personnage décide seul quand envoyer un selfie. Tu n'as rien à taper. Marinara génère l'image et la publie, et les réponses suivantes reçoivent une courte note qui la décrit.

Si le chat a des [agents personnalisés](../agents/custom-agents.md) qui s'exécutent avant la réponse et y ajoutent du texte, le modèle qui écrit la description de l'image lit ce qu'ils ont écrit pour cette réponse. Il s'agit des agents réglés sur **Pre-Generation** (avant la génération) avec **Context Injection**. Un agent qui suit où se trouve le personnage et ce qu'il porte ou tient en main influence donc aussi l'image. En cas de contradiction, la description du selfie lui-même l'emporte. Un selfie que tu demandes à la main ne lit pas ces notes.

Dans un chat de groupe avec **Échanges entre personnages** activé (**Réglages du chat → Messagerie autonome**), un personnage peut aussi prendre un selfie avec d'autres personnages du chat. Le tag les nomme et ils figurent tous sur l'image. Si **Échanges entre personnages** est désactivé ou si un nom ne correspond à aucun personnage du chat, le selfie montre seulement le personnage qui l'a envoyé. Lorsque **Échanges entre personnages** est désactivé, cela vaut aussi quand un personnage demande un "group selfie with everyone" dans sa propre réponse. Quand tu le demandes à la main, ces mots incluent toujours tout le chat.

Si ça n'a pas marché : quand tu vois le texte littéral `[selfie...]` dans un message, vérifie que le chat est en mode Conversation, que **Commandes** et **Selfies** sont activés, que **Selfies générés** est activé et que **Selfie model** ou ton modèle Images par défaut est défini. Si la génération démarre mais échoue, lis l'erreur concernant la connexion d'image.

## Refaire un selfie

1. Clique sur un selfie dans le chat pour l'ouvrir.
2. Clique sur **Regenerate image** (le bouton à flèche circulaire à côté du bouton épingle).
3. Modifie les prompts si tu le veux, y compris les **Character prompts**. Choisis un **Image model**, ou garde **Chat's image provider**.
4. Clique sur **Generate image**.

La nouvelle image remplace l'ancienne dans le message. L'ancienne reste dans la Gallery. Si tu laisses le prompt inchangé, la nouvelle image conserve la phrase sur ce qu'elle montre. Après une modification du prompt ou des **Prompts de personnage**, ou l'utilisation de **Retoucher par inpainting**, elle n'en a plus. Chaque essai est une requête d'image. Les images faites avant l'existence de cette option utilisent la connexion de selfie du chat, et leurs prompts négatifs et de personnage n'ont pas été enregistrés.

<a id="video-messages"></a>

## Messages vidéo

Un personnage peut envoyer un court clip vidéo. Installe d'abord Illustrator. Les selfies peuvent rester désactivés.

Pour en demander un toi-même, tape `/video`, ou `/video Aster` pour choisir un personnage. Ou clique sur **Video** dans la **Gallery** du chat, qui utilise le personnage choisi là. Le clip arrive comme un nouveau message et se joue dans le chat. Il montre le dernier moment de la conversation : le modèle qui l'écrit lit autant de messages récents qu'Illustrator pour une image (son **Agent Budget**). Tu peux aussi animer une image depuis la Gallery. Le clip continue cette image et rejoint la réponse la plus récente.

Si un clip ne peut pas être ajouté au chat, il est quand même enregistré dans l'onglet **Videos** de la Gallery. La galerie d'un personnage liste une vidéo seulement quand le clip montre ce personnage (voir [Galeries de personnages et de personas](../characters/galleries.md)).

### Réglages vidéo

Ouvre **Réglages du chat → Agents → Réglages d'Illustrator**, **Messages vidéo**.

- **Vidéos générées** : laisse les personnages envoyer des messages vidéo d'eux-mêmes. Désactivé par défaut dans les nouveaux chats, parce qu'un clip vidéo est une requête vidéo. Il s'affiche aussi comme **Videos** dans la liste **Commands**.
- **Video Run Interval** : affiché une fois **Vidéos générées** activé. Combien de messages doivent passer entre deux clips. Règle-le sur **0** pour arrêter les clips automatiques.
- **Video model** : la connexion vidéo. **Default video provider** utilise ta connexion par défaut.
- **First frame** : l'image de départ du clip (voir ci-dessous).

`/video` et le bouton **Video** de la Gallery fonctionnent dans les deux cas et ignorent l'intervalle. Balayer une réponse qui a envoyé un clip laisse le nouveau swipe envoyer le sien. Dans un chat de groupe, chaque personnage peut envoyer un clip par réponse, jusqu'à **Videos per reply** (3 par défaut) sous **Paramètres → Médias → Génération de vidéos**.

Options de **First frame** :

- **New selfie, or the avatar if no selfie provider** (par défaut) : un nouveau selfie quand les selfies sont activés et disposent d'un modèle d'image, sinon l'avatar.
- **New selfie, then animate it** : toujours un nouveau selfie, aussi enregistré dans la Gallery. Il nécessite des selfies activés et un modèle d'image.
- **Avatar or sprite** : l'avatar, ou un sprite en pied s'il n'y a pas d'avatar.
- **Prompt seul (sans image)** : aucune image. Certains workflows ComfyUI échouent sans image. Si **Envoyer l'avatar en référence** inclut les vidéos, le libellé devient **Prompt seul (avatar fourni par Send Avatar References)** et le clip démarre depuis l'avatar.

Avec **Vérifier les prompts avant l'envoi** activé, tu relis le prompt du selfie avec le prompt du clip.

Les images dans d'autres formats, comme WebP, sont converties pour le service vidéo. Un message vidéo est une requête vidéo, plus une requête d'image quand il démarre d'un nouveau selfie. Ton **Modèle rédacteur de prompts** écrit le prompt vidéo, et **Paramètres → Médias → Remplacements de prompt → Message vidéo de Conversation** contient ses instructions.

## Référence : le tag selfie

Les personnages demandent un selfie avec un tag dans leur réponse. Tu ne le tapes jamais. Il ressemble à `[selfie]`, avec un contexte facultatif :

```text
[selfie: context="standing beside the river at sunset"]
```

`[selfie: "standing beside the river"]` et `[selfie: standing beside the river]` fonctionnent aussi, quelle que soit la casse. Marinara retire le tag et publie l'image.

Avec **Échanges entre personnages** activé, une balise peut nommer les autres personnes présentes, avec `context` avant ou après :

```text
[selfie: with="Starfire, Raven" context="the three of us on the rooftop"]
```

## Guides associés

- [Mode Conversation : premiers pas](getting-started.md)
- [Fournisseurs de génération d'images et configuration](../media/image-providers.md)
- [Profils de style d'image](../media/style-profiles.md)
