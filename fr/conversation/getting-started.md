# Mode Conversation : premiers pas

Le mode Conversation est le chat de style messagerie : un ou plusieurs personnages, une barre de saisie et un historique qui défile, comme quand tu écris à un ami. Il n'a ni maître du jeu ni art de scène. Les personnages peuvent aussi t'écrire en premier, suivre des emplois du temps hebdomadaires, envoyer des selfies et jouer à des jeux de table, et ces fonctions existent seulement dans ce mode.

## Démarrer un chat Conversation

**Avant de commencer :** ajoute une connexion dans **Connections** (connexions) (voir [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md)) et aie au moins un personnage. Une persona, la fiche de personnage qui te représente, est facultative (voir [Personas utilisateur](../characters/personas.md)).

1. Clique sur **Conversation** sur l'écran d'accueil. Ou ouvre tes chats (**Bibliothèque** en haut à droite, puis **Chats** en haut de la barre latérale), choisis l'onglet **Conversation** et clique sur **Nouveau**.
2. La page **Nouvelle conversation** s'ouvre dans son propre onglet. Clique sur le titre en haut pour nommer le chat (facultatif).
3. Sous **Qui**, choisis un ou plusieurs personnages dans **Messagerie**, et ton persona dans **Ton persona**. **Ajouter un personnage aléatoire** ajoute un personnage tiré au dé parmi ceux qui ne sont pas encore dans le chat. Une fiche avec des questions pour toi peut proposer **Créer ton persona** sous **Ton persona**, et pose ses questions quand tu cliques sur **Démarrer**. Voir [Préparation du joueur](../characters/interactive-onboarding.md).
4. Sous **Façon de parler**, vérifie le **Modèle** et le **Preset**. Les valeurs par défaut conviennent à la plupart des chats.
5. Facultatif : clique sur **Plus d'options** pour accéder à **Messages et commandes**, **Prompt personnalisé** et **Paramètres** (voir le tableau ci-dessous).
6. Clique sur **Démarrer** en bas.

Un personnage crée un chat privé. Deux personnages ou plus créent un chat de groupe, sans rien de plus à configurer. Voir [Chats de groupe](../chats/group-chats.md) pour les tours de parole.

Si ça n'a pas marché : la barre du bas indique ce qui manque, **Choisis un modèle pour commencer** ou **Ajoute un destinataire pour commencer**. Tout sur cette page reste modifiable plus tard dans **Réglages du chat**. **Enregistrer par défaut** conserve cette page comme point de départ des nouvelles conversations.

Un chat Conversation ne commence pas par la salutation du personnage (son **Premier message**). Tu écris en premier, et <kbd>Enter</kbd> envoie.

## Choisir les options d'automatisation

Ces options se trouvent sous **Plus d'options → Messages et commandes**.

| Option | Par défaut | Ce qu'elle fait |
| --- | --- | --- |
| **Messages autonomes** | Activé | Les personnages t'écrivent en premier quand tu es resté silencieux un moment. |
| **Emplois du temps** | Désactivé | Crée une routine hebdomadaire pour chaque personnage, pour sa disponibilité et les réponses différées. |
| **Commands** | Désactivé | Interrupteur principal des actions qu'un personnage fait de lui-même. |

Active **Emplois du temps**, puis choisis ton fuseau horaire dans le champ qui apparaît. **Réglages du chat** propose le même interrupteur. Les emplois du temps et les limites de check-in sont dans [Emplois du temps des personnages et messages autonomes](schedules.md).

Change-les plus tard dans **Réglages du chat → Messagerie autonome**. Si les personnages écrivent trop souvent, désactive **Messages autonomes** là, ou règle ta présence sur **Ne pas déranger**.

<a id="choose-which-commands-a-character-can-use"></a>

## Choisir quelles Commands un personnage peut utiliser

Les Commands sont des actions que le personnage décide de faire seul. Tu ne les tapes pas. Après la configuration, ouvre **Réglages du chat → Agents → Commandes**. L'interrupteur principal **Commandes** contrôle toutes les familles de commandes : quand il est désactivé, aucune ne fonctionne.

Chaque famille a son propre interrupteur. Tous sont activés, sauf **Vidéos** et **Images de la galerie** que tu dois activer toi-même. Les familles qui dépendent d'un agent facultatif apparaissent seulement quand tu installes cet agent depuis **Bibliothèque → Agents**.

| Famille | Ce qu'un personnage peut faire | Besoin d'un agent |
| --- | --- | --- |
| **Changements d'emploi du temps** | Changer son statut actuel. | Non |
| **Publication croisée** | Envoyer un message dans un autre chat. | Non |
| **Memories** | Créer des souvenirs pour d'autres personnages. | Non |
| **Scenes** | Lancer une scène immersive. | Non |
| **Influence** | Influencer un chat connecté. | Non |
| **Notes** | Enregistrer des notes durables pour un chat connecté. | Non |
| **Reactions** | Réagir aux messages avec des badges emoji. | Non |
| **Images de la galerie** | Envoyer une image de sa propre galerie. | Non |
| **Selfies** | Demander un selfie généré. | Illustrator |
| **Videos** | Envoyer de courts messages vidéo. | Illustrator |
| **Musique** | Jouer des chansons avec le lecteur de musique actif. | Music DJ |
| **Haptics** | Contrôler des appareils haptiques connectés. | Haptic Feedback |
| **Calls** | T'appeler. | Calls |
| **Last Card** | Lancer ou accepter une partie de Last Card. | Last Card |
| **Chess** | Accepter un défi d'échecs. | Chess |
| **Poker** | S'asseoir pour du Texas Hold'em. | Poker |
| **8-Ball Pool** | Lancer une partie de billard. | 8-Ball Pool |
| **Morpion** | Accepter un défi de morpion. | Tic-Tac-Toe |
| **Pierre-feuille-ciseaux** | Accepter une partie. | Rock-Paper-Scissors |
| Autres jeux, nommés selon le jeu | Lance ou accepte ce jeu. | Le jeu correspondant, comme Blackjack ou Five Letters |

Pour **Influence** et **Notes**, voir [Chats connectés](../chats/connected-chats.md). La dernière colonne nomme l'agent à installer depuis **Bibliothèque → Agents**.

**Images de la galerie** présente à chaque personnage jusqu'à 20 des images les plus récentes de sa propre galerie, à partir de leurs descriptions, et le personnage en choisit une quand elle convient. Les images sans description et celles marquées comme emojis ou stickers ne sont pas proposées. Pour ajouter des descriptions, voir [Décrire les images](../characters/galleries.md#describe-pictures).

<a id="your-presence-status"></a>

## Ton statut de présence

Ta présence est une pastille colorée en bas de la liste des chats. Elle est la même dans tous les chats. Clique dessus pour choisir :

| Statut | Signification |
| --- | --- |
| **Active** | Tu es en ligne. |
| **Idle** | Tu es absent. |
| **Ne pas déranger** | Arrête les messages autonomes. |
| **Invisible** | Te cache aux modèles. |

Si tu restes **Active** et ne fais rien pendant 10 minutes, Marinara passe à **Idle** et repasse à **Active** quand tu reviens. Si tu choisis toi-même un statut, ce changement automatique s'arrête jusqu'à ce que tu choisisses à nouveau **Active**. **Idle** n'arrête pas les check-ins.

À côté de la pastille, le champ de statut affiche "Ton statut" quand il est vide. Saisis ton activité actuelle (jusqu'à 120 caractères) pour que les personnages la connaissent. Les entrées récentes apparaissent sous **Statut récent** pour que tu puisses les réutiliser. Le **×** à côté d'une entrée récente la retire de la liste ; ton statut actuel reste en place.

<a id="react-and-get-notified"></a>

## Réagir et être notifié

Utilise **Add reaction** sur un message pour réagir avec un emoji. Les réponses suivantes peuvent voir ta réaction. Avec la commande **Reactions**, les personnages peuvent réagir à tes messages et à ceux des autres.

Quand un personnage écrit dans un chat que tu ne regardes pas, une bulle d'avatar apparaît au bord de l'écran. Clique dessus pour ouvrir ce chat, ou clique sur son X pour la fermer. Sur un téléphone, plusieurs bulles se regroupent en un seul groupe sur lequel tu peux toucher.

## Bon à savoir

Un chat Conversation n'utilise pas le **Premier message** ni le **Couleur de surbrillance des dialogues** et le **Couleur de la bulle de message** de la fiche du personnage. Le **Couleur d'affichage du nom** colore toujours le nom au-dessus de chaque message. Voir [Où tes couleurs s'affichent](../characters/colors-and-stats.md#where-your-colors-show).

## Dépannage

| Symptôme | Solution |
| --- | --- |
| Les personnages écrivent trop souvent | Désactive **Messages autonomes**, règle **Ne pas déranger**, ou marque plus d'heures comme absent dans [Emplois du temps](schedules.md). |
| Un personnage répond à tout dans un groupe | Définis qui parle dans [Chats de groupe](../chats/group-chats.md). |
| Un personnage oublie le chat précédent | Utilise un modèle avec une fenêtre de contexte plus grande (la quantité de texte qu'il lit d'un coup), ou ajoute des faits clés dans une entrée de lorebook. |
| Un selfie ne ressemble pas au personnage | Voir [Selfies](selfies.md). |

Plus d'aide : [Résoudre les problèmes de Marinara Engine](../TROUBLESHOOTING.md).

<a id="related-features"></a>

## Guides associés

- [Selfies](selfies.md) : les personnages envoient des photos d'eux-mêmes générées.
- [Audio et appels vidéo en Conversation](calls.md)
- [Jeux de table](table-games.md) : lance une partie avec `/lastcard`, `/chess`, `/poker`, `/8ball`, `/tictactoe` ou `/rps`.
- [Emplois du temps des personnages et messages autonomes](schedules.md)
- [Profils du mode Conversation](profiles.md)
- [Emojis, stickers et GIF personnalisés](emoji-stickers-gifs.md)
- [Scènes : créer une branche Roleplay](../roleplay/scenes.md) : lancer une courte scène Roleplay depuis un chat.
- [Chats connectés](../chats/connected-chats.md)
