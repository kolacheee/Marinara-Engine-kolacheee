# Choisir ton persona dans un chat

Chaque chat a son propre persona, la fiche de personnage qui te représente. Tu peux le choisir dans Réglages du chat, à la création du chat, ou avec un sélecteur rapide près de la zone de saisie.

Avant de commencer : crée un persona. Voir [Personas](personas.md).

Le choix ne s'applique qu'à ce chat : des chats différents peuvent donc utiliser des personas différents. Choisis **None** (aucun) pour n'utiliser aucun persona. L'IA t'appelle alors "User" et ne reçoit aucun détail de persona. Cela vaut en Conversation, en Roleplay et en Game Mode.

## Changer rapidement dans un chat ouvert

C'est la méthode la plus rapide. Sur ordinateur, le bouton de persona est le petit bouton rond en forme d'avatar près de la zone de saisie. Son infobulle affiche le nom du persona, ou **Choisir un persona** quand aucun n'est défini (le bouton affiche alors une icône de personne). Dans le menu ouvert, la ligne **Aucun** indique **Aucun persona sélectionné**.

1. Clique sur le bouton d'avatar. Un menu intitulé **Personas** s'ouvre.
2. Clique sur un persona pour changer aussitôt, ou sur **None** pour n'en utiliser aucun.

Les personas sont regroupés par dossier. Ceux qui n'ont pas de dossier apparaissent sous **Sans groupe**. **Nouveau persona**, en fin de liste, permet d'en créer un sans quitter le chat : saisis un nom et sélectionne **Créer un persona**. Le nouveau persona devient celui de ce chat et tu restes dans le chat. Sélectionne **Modifier les détails** dans le message qui apparaît pour ouvrir sa page et la remplir.

Sur téléphone, le changement de persona partage un menu avec le changement de modèle. Touche le bouton **Modèle et persona** près de la zone de saisie (il affiche l'initiale de ton persona, ou une icône de personne quand aucun n'est défini), puis ouvre l'onglet **Personas**. L'onglet **Modèles** se trouve dans le même menu.

Changer de persona en cours de chat ne réécrit pas les messages précédents. Chaque message déjà envoyé garde le persona sous lequel il est parti.

## Depuis Réglages du chat

1. Ouvre **Réglages du chat** avec le bouton en haut à droite du chat, sauf si tu l'as déplacé.
2. Repère la section **Persona**. Son texte d'aide commence par "Your persona defines who you are in this chat."
3. Clique sur **Choose Persona** (choisir un persona). Le bouton devient **Change Persona** (changer de persona) une fois un persona défini. Avant cela, la section indique "No persona selected."
4. Cherche dans le sélecteur (texte indicatif **Search personas**) puis clique sur un persona.

Pour retirer le persona, clique sur le X à côté, ou choisis **None** dans le sélecteur.

Si ça n'a pas marché : tu ne peux choisir que des personas que tu as déjà créés. Crées-en un d'abord, ou utilise **Créer ton persona** depuis le sélecteur (voir [Préparation du joueur](interactive-onboarding.md)).

En Game Mode, cette section est présentée comme ton équipe en jeu, mais elle garde l'étiquette **Persona**.

### Colorer ton nom dans les messages

Dans un chat Roleplay, la section **Persona** contient **Colorer le nom du persona dans le texte**. Ce réglage colore le nom de ton persona, son nom d'affichage en Conversation et ses **Autres noms** avec la couleur du nom du persona dans les messages. Tant que tu ne le modifies pas, il suit **Colorer les noms des personnages dans le texte** dans la section **Personnages**. Un personnage du chat qui porte le même nom garde sa propre couleur. Le persona doit avoir une couleur de nom, dans l'onglet **Couleurs**, pour que cela apparaisse.

### Envoyer uniquement ton résumé public

Dans un chat Roleplay, la section **Persona** contient aussi **Envoyer le résumé public**. Active ce réglage pour cacher les secrets de ton persona aux personnages : chaque réponse reçoit alors le nom de ton persona et son **Résumé public** à la place de ses champs **Description**, **Personnalité**, **Passé**, **Apparence**, **Scénario** et **Exemple de dialogue**. Tes attributs RPG sont toujours envoyés. Ce réglage est désactivé par défaut et se définit pour chaque chat.

- Un persona dont le **Résumé public** est vide est envoyé en entier.
- Incarner lit toujours ton persona complet, car le modèle écrit à ta place dans ce cas.
- Les agents suivent leur propre source **Persona**. Voir [Autres réglages](../agents/custom-agents.md#other-settings).
- Les macros comme `{{persona}}` ou `{{personaBackstory}}` dans un preset envoient toujours ce qu'elles désignent. L'interrupteur modifie le marqueur **Persona** du preset. Voir [Presets](../prompts/presets.md).

Voir [Fiche](personas.md#card) pour savoir quoi écrire dans **Résumé public**.

## À la création d'un chat

La page de configuration d'un nouveau chat propose un champ **Ton persona**. Il reprend le même sélecteur avec recherche et une option **Aucun**. Sur la page **Nouvelle partie**, il se trouve sous **Équipe**, et le chat conserve ce choix.

Dans un chat Roleplay ou Conversation, le sélecteur peut aussi proposer **Créer ton persona**, qui pose les questions de la fiche de personnage et crée un persona. Voir [Préparation du joueur](interactive-onboarding.md).

## Incarner un personnage

Pour utiliser une fiche de personnage comme identité, active **Show characters in Persona pickers** (afficher les personnages dans les sélecteurs de persona) dans **Settings → Chatting → Message Box** (Paramètres → Chat → Zone de saisie). Les sélecteurs affichent alors un groupe **Play as a character** (incarner un personnage) qui liste tes personnages.

## Guides associés

- [Personas](personas.md)
- [Préparation du joueur](interactive-onboarding.md)
- [Vue d'ensemble des Chat Settings](../chats/chat-settings.md)
