# Profils de style d'image

Un profil de style est un "style maison" réutilisable qui façonne chaque prompt d'image (le texte que Marinara envoie à l'IA) avant que Marinara ne le transmette à ton service d'images. Sers-t'en pour donner un rendu cohérent aux avatars, portraits, selfies, arrière-plans, illustrations et sprites. Ce guide explique comment en choisir un, le modifier et le tester.

## Ce qu'est un profil de style

Chaque image générée part d'un prompt textuel : avatars, portraits, selfies de Conversation, arrière-plans de scène, illustrations et sprites. Un profil de style est un ensemble de règles enregistré que Marinara ajoute à ce prompt. Il peut ajouter des mots positifs (ce que tu veux), des mots négatifs (ce que tu veux éviter) et un style de prompt préféré. Tu choisis un profil comme valeur par défaut pour toute l'application. Tu peux le remplacer pour un chat ou pour un modèle d'image.

Pour trouver l'éditeur, ouvre **Bibliothèque → Configurations de chat → Réglages des images** et choisis l'onglet **Styles**. (**Réglages → Médias → Génération d'images** propose aussi un bouton **Ouvrir les réglages des images** qui y mène.)

## Les profils intégrés

Marinara a 10 profils de style intégrés. **Auto** est le profil par défaut. Tu peux modifier n'importe lequel d'entre eux et rétablir à tout moment les valeurs d'origine d'un profil intégré.

Termes employés ci-dessous :

- SDXL, c'est Stable Diffusion XL, un modèle d'image ouvert très répandu que tu peux faire tourner sur ton ordinateur ou via un service en ligne.
- Un checkpoint est un fichier de modèle d'image entraîné. Illustrious, Pony et NovelAI sont des exemples cités ici.
- Danbooru est un grand site d'images anime. Ses tags courts séparés par des virgules, comme "1girl, long hair, smile", sont devenus une façon courante de rédiger les prompts des modèles d'images anime.

Voici les profils intégrés :

- **Désactivé** : n'ajoute aucun style maison et utilise par défaut la grammaire **Désactivé**, qui conserve le texte du prompt assemblé sans nettoyage. Si tu as une version enregistrée de ce profil, choisis **Désactivé** sous **Grammaire du prompt** ou utilise **Réinitialiser** pour obtenir la nouvelle valeur par défaut.
- **Auto** : déduit un rendu cohérent à partir du personnage, du jeu, de la scène et du modèle d'image sélectionné. C'est le profil par défaut.
- **Anime** : tags génériques de style anime, pour un rendu de personnage net.
- **Danbooru / Illustrious** : tags à la Danbooru, pensés pour les checkpoints anime SDXL comme Illustrious, Pony et NovelAI.
- **Realistic SDXL** : réalisme en langage naturel pour les modèles SDXL.
- **Photorealistic** : prompts de type photo, avec une peau, une lumière et des matières crédibles.
- **Cinematic** : éclairage dramatique et composition forte, pour des visuels clés.
- **Digital Painting** : touche de pinceau façon concept art et éclairage travaillé.
- **Painterly Fantasy** : illustration fantasy peinte, aux contours doux.
- **Z-Image Turbo Narrative** : prose compacte pour les modèles Z-Image Turbo, qui comprennent bien les phrases simples.

Le **Texte du style** de chaque profil intégré décrit un aspect, par exemple "Illustration anime soignée avec des contours nets, des couleurs vives, des yeux détaillés et des ombres douces en aplats." Il peut se retrouver dans le prompt d'image : il ne décrit donc jamais le profil lui-même. D'anciennes versions en incluaient quelques-uns qui le faisaient, comme "Génération anime avec des tags Danbooru pour SDXL, Illustrious, Pony, NovelAI et les checkpoints similaires." Un profil ou une copie qui contient encore l'un de ces anciens textes, mot pour mot, utilise désormais le nouveau. Le texte de style que tu as modifié reste tel que tu l'as écrit.

## Changer le style global

Le profil par défaut s'applique à toutes les images, sauf si un chat ou un modèle d'image le remplace.

1. Ouvre **Bibliothèque → Configurations de chat → Réglages des images → Styles**.
2. Choisis un profil dans la liste **Profils**. Choisir un profil ouvre seulement son édition ; ton style par défaut reste le même. Sur téléphone, choisis-le dans le menu déroulant **Profils**.
3. Clique sur **Définir par défaut**. Le profil affiche **Par défaut** dans la liste, et le bouton indique **Le style par défaut**.

Ton choix s'enregistre aussitôt, et les nouvelles images l'utilisent.

## Dupliquer et personnaliser un profil

Tu peux modifier un profil intégré directement, ou utiliser **Clone** (dupliquer) pour garder l'original et construire le tien.

1. Choisis le profil le plus proche de ce que tu veux dans la liste **Profils**.
2. Clique sur **Cloner**. Marinara crée une copie nommée d'après l'original avec "Custom" ajouté, et la sélectionne pour l'édition. Ton style par défaut reste le même.
3. Remplace le contenu du champ **Name** (nom) par un intitulé que tu reconnaîtras.
4. Choisis une **Prompt grammar** (grammaire du prompt), expliquée dans la section suivante.
5. Renseigne le champ **Style text** (texte de style) avec une description simple du rendu voulu. Quand une IA écrit le prompt d'image, comme le font l'agent Illustrator, les selfies et Noodle, elle suit ton Style text au lieu de le recopier. Pour d'autres images, comme les avatars, le Style text peut être ajouté tel quel.
6. Ajoute des **Positive tags** (mots à inclure) et des **Negative tags** (mots à éviter).
7. Ouvre l'onglet **Tags par image** pour ajouter des tags propres à chaque type d'image (avatar, portrait, selfie, arrière-plan, illustration, sprite).
8. Pour faire de ta copie le style par défaut de toute l'application, clique sur **Définir par défaut**. Un chat ou un modèle d'image ayant son propre profil de style continue de l'utiliser.

Deux boutons aident à gérer les profils :

- Le bouton **Reset** (réinitialiser) ne fonctionne que sur les profils intégrés. Il rétablit les valeurs d'origine du profil intégré concerné.
- Le bouton **Delete** (supprimer) ne fonctionne que sur les profils que tu as créés, et seulement tant qu'il reste plus d'un profil.

<a id="prompt-grammar-modes"></a>

## Les modes de grammaire du prompt

**Prompt grammar** indique à Marinara comment le modèle d'image préfère lire un prompt. Choisis le mode qui correspond à ton modèle.

- **Hybrid** : un mélange de phrases et de tags. Un choix général sans risque.
- **Danbooru tags** : tags courts façon Danbooru, séparés par des virgules. Idéal pour les checkpoints anime SDXL comme Illustrious, Pony et NovelAI.
- **Tags** : mots-clés courts séparés par des virgules, sans la convention Danbooru.
- **Natural language** : des phrases simples. Idéal pour les modèles qui lisent de la prose, comme DALL-E et les modèles Z-Image Turbo.
- **Désactivé** : conserve le texte du prompt assemblé dans son ordre d'origine, y compris les tags répétés. Choisis cette option quand ton modèle d'image exige des suites de tags exactes.

### Grammaire du prompt : Désactivé

Choisis **Désactivé** pour désactiver le traitement grammatical et le nettoyage du prompt pour n'importe quel profil de style. Marinara ne découpe ni ne réécrit le texte fourni, ne supprime pas les doublons, ne résout pas les contradictions entre tags de genre et ne déplace pas les expressions comme `no watermark` dans le prompt négatif. Les espaces, sauts de ligne et signes de ponctuation à l'intérieur de chaque source restent tels que tu les as fournis.

Par exemple, cette suite garde chaque marqueur de participant à côté de sa description :

```text
2boys, 3girls, 1boy, black hair, 1boy, brown hair, 1girl, long hair, 1girl, short hair, 1girl, red hair
```

Marinara assemble toujours les sources configurées, comme les préfixes de connexion, les tags du profil, le texte généré et tes remplacements d'apparence. Il ajoute une virgule et une espace entre les sources. **Désactivé** empêche aussi la suppression des consignes de style recopiées par les modèles qui rédigent les prompts d'image. Ce réglage ne contrôle pas ce que le modèle rédacteur génère.

Avec **Désactivé**, Illustrator garde les tags **Illustration** que tu as configurés, même quand son modèle de prompt mentionne des cases ou des mises en page de bande dessinée. Il laisse aussi le prompt négatif assemblé tel quel, sans supprimer les négations répétées ni ajouter d'interdictions de texte par défaut.

Tu peux choisir la grammaire **Désactivé** sur un profil qui ajoute des tags de style. Le profil intégré **Désactivé** laisse aussi ses champs de style vides. Tes profils enregistrés gardent leur grammaire actuelle tant que tu ne la changes pas.

## Le banc d'essai

Le **Test bench** (banc d'essai), dans l'éditeur Style Profiles, montre exactement ce que Marinara enverrait, sans créer de vraie image.

1. Choisis un **Image kind** (type d'image), par exemple portrait ou arrière-plan.
2. Saisis un prompt approximatif dans **Sample input** (exemple de saisie).
3. Lis les cadres **Final positive prompt** et **Final negative prompt**.

Le **Test bench** affiche aussi une courte note sur le nettoyage. Quand rien ne change, il indique "No cleanup needed for this sample." Quand Marinara modifie le prompt, il précise combien de fragments en double ou mal placés il a nettoyés.

## Comment Marinara nettoie le prompt

Avant qu'une requête d'image ne quitte Marinara, le prompt est compilé avec le profil actif. Avec la grammaire **Désactivé**, il assemble les sources sans nettoyage. Avec les autres modes de grammaire, le compilateur :

- supprime les tags quasi identiques, par exemple un tag de qualité répété ;
- déplace les formulations négatives simples comme "avoid text" ou "no watermark" vers le prompt négatif ;
- conserve ta formulation pour les images d'arrière-plan, d'illustration et de selfie, mais distille tes mots en courts tags visuels qu'il reconnaît pour les portraits, avatars et sprites ; et
- ajoute les tags par type d'image du profil, selon le type d'image en cours de génération.

## Exemple avant/après

Imagine que tu choisisses le profil **Danbooru / Illustrious**, que tu règles **Image kind** sur portrait et que tu saisisses ceci dans **Sample input** :

```
masterpiece, masterpiece, red-haired knight, no watermark
```

Le **Test bench** affiche alors ce **Final positive prompt** :

```
detailed eyes, solo, upper body, portrait, looking at viewer, anime screencap, masterpiece, best quality, absurdres
```

Trois choses se sont produites :

- "no watermark" a quitté le prompt positif pour rejoindre le **Final negative prompt**. La note de nettoyage comptabilise ce changement.
- Le profil a ajouté ses propres tags de style, ses tags de portrait et ses tags de qualité. Le "masterpiece" du résultat vient des tags du profil, pas des mots que tu as tapés.
- Tes mots ont été distillés. Pour les portraits, le compilateur ne garde que les fragments qu'il reconnaît comme des indices visuels clairs. "red-haired knight" n'en fait pas partie, il a donc été écarté.

Si les mots décrivant le sujet disparaissent pour un portrait, un avatar ou un sprite, essaie plutôt le type d'image **illustration**. Ce type conserve ta formulation.

## Ordre de priorité : chat, connexion, puis global

Marinara peut prendre un profil de style à trois endroits. Le choix le plus spécifique l'emporte.

1. Un profil choisi pour le chat ou la partie en cours.
2. Le profil de style défini sur le modèle d'image, dans la section **Local image defaults** (valeurs par défaut des images locales) de son éditeur.
3. Le style par défaut, celui marqué **Par défaut** dans **Réglages des images → Styles**.

La section **Local image defaults** n'apparaît que pour les services listés dans [Fournisseurs de génération d'images et configuration](image-providers.md#local-image-defaults-per-connection) : **SD Web UI (AUTOMATIC1111 / Forge)**, **ComfyUI**, **NovelAI**, **Draw Things**, **Arli AI**, **SwarmUI** et **RunPod Serverless (ComfyUI)**. Pour tous les autres services, le choix retombe sur le style par défaut. Pour définir un profil par modèle, ouvre le modèle d'image, déplie **Local image defaults** et choisis un profil dans la liste des profils de style. Laisse-la sur **Use global default** (utiliser la valeur globale par défaut) pour suivre le choix global. Quand Marinara devine un bon profil à partir du nom du modèle, il affiche un bouton "Use ..." qui l'applique en un clic.

<a id="style-for-one-picture"></a>

## Style pour une seule image

Les générateurs d'images que tu ouvres toi-même affichent une ligne sous le modèle d'image : **Style : <name> · Changer**. Cela concerne le générateur d'avatar des éditeurs de personnage et de persona, **Créer avec l'IA** (fiches de personnage, arrière-plans, autocollants, emoji et couvertures de lorebook) et le générateur de sprites. La ligne reprend au départ le style du chat ouvert, ou celui choisi par sa configuration de chat ou de jeu. Sans chat ouvert, ou si le chat n'a pas de style, elle affiche le style propre au modèle d'image, puis le style par défaut, dans l'ordre indiqué plus haut.

Sélectionne **Changer** pour choisir un autre profil dans la même liste que **Style d'image** du chat. Ce choix s'applique aux images que tu crées tant que cette fenêtre reste ouverte. Il ne modifie ni le chat, ni le modèle d'image, ni le réglage global par défaut. **Utiliser le style par défaut** revient au style de départ. Les expressions animées sont des vidéos : le générateur de sprites masque donc cette ligne pour elles.

## Les images créées par Professor Mari

Professor Mari rédige elle-même ses prompts d'image. Sa commande `mari images` les transmet à ton modèle d'image tels qu'elle les a écrits. Aucun profil de style, tag par type d'image ou préfixe de prompt de la connexion n'est ajouté. Demande-lui d'utiliser ton style et elle ajoute `--style`, qui applique le profil du modèle d'image, ou le **Default style** global si le modèle n'en a pas. Elle peut aussi utiliser `--style <name>` pour appliquer un profil précis. Elle peut lister tes profils et en lire un intégralement avant de choisir.

Chaque image qu'elle crée enregistre son prompt d'origine, le profil utilisé (s'il y en a un) et le prompt exact envoyé, pour qu'elle puisse te montrer ce qu'un style a changé.

Avec un modèle NovelAI V4 ou plus récent, elle donne à chaque personnage de l'image son propre prompt, selon les mêmes règles que l'Illustrator, pour que leurs apparences ne se mélangent pas. La taille qu'elle demande est conservée même quand le réglage **Choisir la résolution selon le nombre de personnages** du modèle est activé ; ce réglage ne choisit une taille que lorsqu'elle n'en demande pas.

## Guides associés

- [Fournisseurs de génération d'images et configuration](image-providers.md)
- [Agent Illustrator](illustrator-agent.md)
- [Selfies](../conversation/selfies.md)
