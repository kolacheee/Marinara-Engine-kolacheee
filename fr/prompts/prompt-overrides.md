# Prompt Overrides pour l'image et la vidéo

Les Prompt Overrides (remplacements de prompt) sont des éditeurs pour les gabarits dont Marinara se sert pour rédiger les prompts destinés aux modèles d'image et de vidéo. Un prompt, c'est le texte envoyé au modèle. Sers-toi de l'un de ces éditeurs pour changer la façon dont les portraits, les selfies, les sprites, les illustrations de scène, les storyboards ou les clips vidéo sont décrits au modèle.

Ils ne changent pas le prompt envoyé à ton modèle de chat. Pour cela, utilise un preset. Voir [Éditeur de presets et gestionnaire de prompts](presets.md) et [Paramètres de génération](generation-parameters.md).

Un sprite est un élément d'illustration d'un personnage, par exemple une expression ou une pose. Un storyboard est une série d'images illustrées tirées d'un tour de Game Mode ou d'un épisode de Roleplay terminé.

Avant de commencer : les Prompt Overrides ne comptent que pour les fonctionnalités qui génèrent des images ou des vidéos, et celles-ci demandent d'abord une connexion de génération d'images ou de vidéos. Sans cette connexion, le gabarit ne sert jamais. Voir [Fournisseurs de génération d'images et configuration](../media/image-providers.md) et [Génération de vidéos de scène](../media/scene-video.md).

## Trouver les éditeurs

Les gabarits d'image et de vidéo se trouvent à deux endroits :

| Où | Gabarits concernés |
| --- | --- |
| **Bibliothèque → Configurations de chat → Réglages des images → Prompts** | Selfies en mode Conversation, portraits de PNJ (personnages non-joueurs) de Game Mode, illustrations de scène, prompts de storyboard, illustrations des lieux de Maps, le gabarit **Noodle Post Image**, les images **Générer avec l'IA** des éditeurs et d'autres générateurs d'images. |
| **Paramètres → Médias → Remplacements de prompt** (**Remplacements de prompt pour la génération de vidéos**) | Vidéos de scène de Game Mode et de la galerie, messages vidéo en mode Conversation, clips de personnage des appels en mode Conversation, portraits d'expression animés. Tant que l'agent Illustrator n'est pas installé, l'onglet **Médias** propose seulement de le télécharger. |

## Modifier un gabarit

1. Ouvre un éditeur.
2. Choisis un gabarit dans le menu déroulant **Registered prompt** (prompt enregistré). La liste dépend de l'éditeur.
3. Regarde la pastille d'état à côté, et lis la courte description sous le menu déroulant.
4. Sous **Available variables** (variables disponibles), clique sur une pastille de variable pour l'insérer. Les variables ressemblent à `${charName}`.
5. Modifie le texte dans le champ **Template** (gabarit).
6. Vérifie **Rendered preview** (aperçu du rendu). L'aperçu remplit ton gabarit avec des valeurs d'exemple.
7. Corrige tout avertissement **Unknown variables**. Un nom absent de la liste **Available variables** n'est pas remplacé.
8. Clique sur **Save** (enregistrer).

Le message "Prompt override saved" s'affiche, et la pastille passe à **Custom active**.

| Pastille d'état | Signification |
| --- | --- |
| **Default** | Aucun gabarit personnalisé n'est enregistré. |
| **Custom active** | Ton gabarit enregistré est utilisé. |
| **Custom paused** | Ton gabarit est enregistré mais désactivé. |

## Conserver un gabarit sans l'utiliser

Désactive **Apply this override** (appliquer ce remplacement), sous l'aperçu. Son texte d'aide indique "Turn this off to keep the template saved without using it." Marinara continue d'utiliser le gabarit intégré, et la pastille affiche **Custom paused**.

## Revenir au gabarit intégré

Clique sur **Reset to Default** (rétablir la valeur par défaut). Si un remplacement est enregistré, Marinara te demande de confirmer. La pastille revient à **Default**.

## Modèles des boutons Générer avec l'IA des éditeurs

Les boutons **Générer avec l'IA** des éditeurs de personnage, de persona, de garde-robe, de sprite et de lorebook utilisent chacun un modèle dans **Modèles de prompts d'image** :

| Bouton | Modèle |
| --- | --- |
| Avatar → **Générer avec l'IA** | **Character Avatar Portrait** |
| **Garde-robe** → **Images** d'un élément → **Générer avec l'IA** | **Wardrobe Outfit Picture** |
| **Fiche de personnage** → **Générer avec l'IA**, ou **Galerie** → **Générer avec l'IA** → **Fiche de personnage** | **Character Reference Sheet** |
| **Galerie** → **Générer avec l'IA** → **Arrière-plan** | **Character Gallery Background** |
| **Galerie** → **Générer avec l'IA** → **Planche de stickers** | **Character Sticker Sheet** |
| **Galerie** → **Générer avec l'IA** → **Planche d'emojis** | **Character Emoji Sheet** |
| Éditeur de lorebook → couverture → **Générer avec l'IA** | **Lorebook Cover** |
| **Sprites** → **Corps entier** → **Générer les sprites** | **Full-Body Sprite Framing**, ajouté après le modèle de sprite en pied |

**Character Avatar Portrait** et **Wardrobe Outfit Picture** sont le prompt d'image auquel sont ajoutés les tags de ton profil de style. `${appearance}` est l'apparence dans la fenêtre **Générer avec l'IA**. Pour un élément de garde-robe, c'est le personnage portant cet élément. Elle n'est envoyée que là où ton modèle contient `${appearance}`. Le texte intégré dépend de la **Grammaire du prompt** de ton profil de style d'image. Avec **Langage naturel** ou **Hybride**, et avec le profil de style **Désactivé**, c'est une phrase. Avec **Tags** ou **Tags Danbooru**, ce sont des tags. Quand le profil a déjà ses propres tags d'avatar, le texte d'avatar intégré se limite à `${appearance}`. Un modèle enregistré est envoyé tel que tu l'as écrit, quelle que soit la grammaire. Les tags déjà ajoutés par ton profil de style, comme `upper body`, ne sont pas envoyés deux fois. Voir [Profils de style d'image](../media/style-profiles.md).

**Full-Body Sprite Framing** peut être enregistré vide. Un cadrage vide n'ajoute rien après le prompt de sprite. Les tags négatifs du corps entier, comme `cropped legs`, restent.

## Guides associés

- [Fournisseurs de génération d'images et configuration](../media/image-providers.md)
- [Génération de vidéos de scène](../media/scene-video.md)
- [Profils de style d'image](../media/style-profiles.md)
- [Réglages de Noodle et reprise vers les chats](../agents/noodle-settings.md)
- [Éditeur de presets et gestionnaire de prompts](presets.md)
- [Paramètres de génération](generation-parameters.md)
