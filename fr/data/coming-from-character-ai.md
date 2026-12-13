# Passer de Character.AI ou JanitorAI à Marinara

Marinara Engine (Marinara dans la suite de ce guide) remplit le même rôle que Character.AI et JanitorAI : tu discutes avec des personnages. La grande différence, c'est qui le fait tourner. Character.AI et JanitorAI sont des sites web qui s'occupent de tout pour toi. Marinara est une application que tu fais tourner toi-même, et tu choisis le modèle d'IA qui écrit les réponses.

## Ce qui est différent

- **Tu l'héberges.** Marinara tourne sur ton propre ordinateur (ou un téléphone, un serveur ou une machine à domicile que tu configures). Tes personnages et tes chats y sont stockés, pas sur le site d'une entreprise. Voir [Où sont stockées tes données](where-data-is-stored.md).
- **Tu apportes le modèle.** À part Sidecar (voir ci-dessous), Marinara n'a pas de modèle d'IA propre. Tu le connectes à un service d'IA, généralement avec une clé API (un code secret fourni par le service qui permet à Marinara d'utiliser ton compte). Les utilisateurs de JanitorAI connaissent peut-être cela sous les noms "utiliser un proxy" ou "réglages API". Voir [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md).
- **Cela peut coûter de l'argent, mais ce n'est pas obligatoire.** Marinara est gratuit. La plupart des services d'IA facturent à l'usage, et le prix dépend du modèle. Pour commencer gratuitement :
  - **OpenRouter** propose des modèles gratuits. Crée un compte sur `openrouter.ai`, puis ajoute sa clé dans **Connexions**.
  - **AI Horde** fait tourner gratuitement des modèles de chat partagés par des bénévoles, les réponses peuvent donc être lentes. Voir [AI Horde](../connections/providers-reference.md#ai-horde).
  - **Sidecar**, le modèle intégré qui tourne sur l'ordinateur où Marinara est installé. Il ne demande aucun compte, mais il est petit et plus lent que les grands services. Voir [Configurer Sidecar](../connections/local-model.md).
- **Tu fixes les règles de contenu.** Quand tu démarres un roleplay, tu choisis **Contenu** : **Contenu explicite** ou **Sans contenu explicite**. Ce qu'un modèle accepte d'écrire dépend aussi du service d'IA et du modèle que tu choisis.
- **Plus de choses à configurer et à modifier.** Tu peux modifier les prompts, les presets, les lorebooks et les agents. Tu peux les ignorer au début : les réglages par défaut fonctionnent.

Tu découvres les chats avec l'IA ? [Les bases de l'IA](../home/ai-basics.md) explique les modèles, les tokens et le contexte avec des mots simples.

## Où trouver des personnages

- **Parcourir en ligne.** Ouvre **Bibliothèque**, puis **Personnages**, et clique sur **Parcourir en ligne**. Cette fonction recherche sur des sites publics de personnages depuis Marinara. **ChubAI** est la première source. **JannyAI** liste les personnages de JanitorAI : tu peux donc y trouver et importer la plupart des personnages de JanitorAI. Clique sur un personnage, puis sur **Importer**. Tu peux aussi coller un lien de personnage Chub ou JannyAI dans le champ de recherche pour ouvrir sa fiche. Si tu n'as pas encore de personnage, **Parcourir les personnages en ligne** sur l'écran d'accueil ouvre la même page. Voir [Navigateur de fiches](../characters/bot-browser.md).
- **Importer un fichier de fiche.** Si tu as un fichier de fiche de personnage (`.png`, `.json` ou `.charx`), clique sur **Importer** sur la page **Personnages**. Les fiches de Chub, JannyAI, SillyTavern et d'applications similaires fonctionnent. Voir [Importer et exporter des fiches de personnage](../characters/import-export.md).
- **Créer ton propre personnage.** Clique sur **Nouveau personnage**, ou demande à Professor Mari, l'assistante intégrée, d'en écrire un avec toi. Character.AI ne permet pas de télécharger ses personnages sous forme de fichiers de fiche : pour en transférer un, copie donc sa salutation et sa description dans un nouveau personnage. Voir [Créer et modifier des personnages](../characters/creating-and-editing-characters.md).

## Ton persona

Un persona est la fiche qui te représente : ton nom et une description, comme le persona sur Character.AI ou JanitorAI. Crée-en un dans **Bibliothèque → Personas → Nouveau persona**, puis choisis-le au démarrage d'un chat. Voir [Personas](../characters/personas.md).

## Deux façons de discuter : Conversation et Roleplay

Marinara propose deux modes de chat courants (et un troisième, Game Mode, pour les parties animées par un GM, un maître du jeu IA) :

- **Conversation** ressemble à un échange de textos. Les messages sont courts, <kbd>Enter</kbd> envoie, et les personnages peuvent même t'écrire en premier. Ce mode n'utilise pas la salutation du personnage. Voir [Mode Conversation : premiers pas](../conversation/getting-started.md).
- **Roleplay** est le plus proche d'un chat Character.AI ou JanitorAI : les réponses sont plus longues, avec de la narration, et le chat s'ouvre sur la salutation du personnage. <kbd>Enter</kbd> ajoute une nouvelle ligne, et <kbd>Ctrl</kbd>+<kbd>Enter</kbd> envoie. Voir [Mode Roleplay : premiers pas](../roleplay/getting-started.md).

Démarre l'un ou l'autre depuis l'écran d'accueil.

## Relances, swipes et modifications

- **Swipes.** Chaque réponse de l'IA peut avoir plusieurs versions, appelées swipes, des réponses alternatives. Utilise les flèches sous la réponse la plus récente pour passer de l'une à l'autre ; aller au-delà de la dernière en crée une nouvelle. Sur téléphone, fais glisser la réponse sur le côté. C'est la relance que tu connais.
- **Régénérer** crée une nouvelle version d'une réponse et garde les anciennes.
- **Modifier** permet de modifier n'importe quel message, le tien ou celui de l'IA. En Roleplay, le crayon se trouve sur le message. En Conversation, il est dans le menu **⋯** du message. Sur téléphone, fais un appui long sur le message. <kbd>Ctrl</kbd>+<kbd>Enter</kbd> enregistre la modification.
- **Supprimer** et **Créer une branche ici** (démarrer un nouveau chat à partir de cet endroit) s'y trouvent aussi.

Voir [Actions sur les messages : modifier, supprimer, changer de swipe, régénérer](../chats/messages.md).

## Mémoire

Chaque modèle ne peut lire qu'une quantité limitée de texte à la fois. Dans un long chat, les messages les plus anciens sortent du contexte, et le personnage les "oublie". Marinara propose plusieurs façons d'y remédier :

- **Memory Recall** retrouve les anciens messages en rapport avec ce que tu viens de dire et les réintroduit. Commence par là.
- **Résumés** (dans Réglages du chat en Roleplay) remplace les anciens messages par de courts résumés.
- Les **Lorebooks** conservent les faits que l'IA doit connaître sur ton univers ; ils sont ajoutés quand leurs mots-clés apparaissent.
- **Notes de l'auteur** (Roleplay) contient une note que l'IA lit à chaque réponse.

Un modèle avec une fenêtre de contexte plus grande se souvient aussi de plus de choses. Voir [Memory Recall et résumés de chat](../agents/memory.md) et [Présentation des lorebooks](../lorebooks/overview.md).

## Guides associés

- [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md)
- [Navigateur de fiches](../characters/bot-browser.md)
- [Passer de SillyTavern à Marinara](coming-from-sillytavern.md)
- [Les bases de l'IA](../home/ai-basics.md)
