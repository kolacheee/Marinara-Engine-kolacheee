# Organiser les connexions

Ce guide explique comment garder tes connexions et tes modèles bien rangés sur la page **Connections** (Connexions), accessible par **Library → Connections** (Bibliothèque → Connexions) : étoiles, tri, modification, retrait, Shuffle (le mélange de modèles), dossiers et export. Pour ajouter un compte, consulte [Se connecter à un fournisseur d'IA](connecting-to-a-provider.md).

## La liste des connexions

Sous **Modèle principal**, la page affiche une carte par connexion. Une carte liste les modèles que tu as étoilés, avec **Parcourir les … modèles** et **Clé, adresse, solde ›** en bas. **Sur cet appareil** contient [Sidecar](local-model.md), le modèle intégré, et les autres composants que Marinara fait tourner sur son propre ordinateur. Une ligne de modèle affiche son nom et des badges, comme la tâche dont il s'occupe (**Principal**, **Agents**, **Images**), **ajusté** pour un modèle avec ses propres réglages, son prix, ou **Forfait** pour les modèles inclus dans un abonnement. Une connexion locale ou auto-hébergée peut aussi afficher **Par défaut**, qui porte la mention "Quel que soit le modèle chargé sur le serveur" et n'a pas d'étoile. Voir [Utiliser le modèle chargé sur le serveur](local-self-hosted.md#use-whatever-model-the-server-has-loaded).

Au-dessus des cartes, d'autres outils apparaissent à mesure que ta liste s'allonge :

- **Rechercher des connexions et des modèles** filtre la liste au fil de la saisie. Ce champ apparaît à partir d'environ huit modèles ou trois connexions.
- **Tous les types** limite la liste aux connexions **Chat**, **Images**, **Vidéo** ou **Voix**. Ce filtre apparaît dès que tu as plus d'un type.
- **Par connexion** / **Par dossier** apparaît dès que tu crées un dossier (voir [Dossiers](#folders)).

Certaines connexions donnent accès aux modèles de plusieurs créateurs, comme NanoGPT ou un proxy. Leurs modèles sont regroupés sous des intitulés comme **via NanoGPT**.

### Actions sur une connexion

Clique sur **⋯** sur la ligne d'une connexion :

| Action | Ce qu'elle fait |
| --- | --- |
| **Modifier la connexion** | Ouvre ses réglages : **Nom**, **Adresse**, **Clé API**, **Utiliser cette connexion** (désactive la connexion sans la supprimer), **Utilisation et solde**, ainsi que **Plus d'options** avec **Requêtes par minute** et **Requêtes parallèles**. La clé et l'adresse sont vérifiées pendant la saisie. Les connexions qui ne peuvent pas être vérifiées ainsi, comme les services avec identification et les services de médias, ont plutôt un bouton **Tester la connexion**. **Supprimer la connexion** se trouve dans le menu **⋯** de l'éditeur. |
| **Replace key** (remplacer la clé) | Colle une nouvelle clé. Si l'ancienne clé se trouve sur d'autres connexions, Marinara te demande s'il faut aussi les mettre à jour. |
| **Add model** (ajouter un modèle) | Ouvre la liste des modèles de la connexion. |

Pour supprimer une connexion, ouvre **Modifier la connexion**, clique sur **⋯** en haut et choisis **Supprimer la connexion**. Dans la disposition classique, **Supprimer la connexion** se trouve en bas de la fenêtre. Marinara te demande de confirmer et liste ce qui utilise ses modèles, sous **Utilisé par** : chats, agents, modèles et tâches. Clique sur **Supprimer avec ses N modèles** pour retirer la connexion et ses modèles. Ces chats et ces tâches ont ensuite besoin d'un autre modèle. Si un modèle ne peut pas être retiré, l'éditeur le liste sous **Ce compte contient encore des modèles. Supprime-les d'abord :**. Ouvre chacun d'eux et retire-le.

### Icônes des fournisseurs

Chaque connexion affiche l'icône de son service. Les icônes sont livrées avec Marinara et ne sont jamais chargées depuis internet. Une adresse personnalisée affiche l'icône d'un serveur ou d'une passerelle connus quand son adresse ou son nom en contient un, par exemple Ollama, LM Studio, KoboldCpp, Bifrost ou LiteLLM. Sinon, elle affiche la première lettre de son nom. Dans la disposition classique, tu peux choisir la tienne : clique sur l'image d'un compte, puis choisis le logo d'un service, téléverse une image ou utilise des lettres.

## Modèles favoris

Une étoile marque les modèles que tu veux retrouver vite. Les modèles étoilés sont listés sous **Favoris**, près du haut de chaque sélecteur de modèle : les fenêtres **Modèle pour** de la page **Tâches**, **Modèle pour ce chat**, et les champs de modèle dans **Réglages du chat** et dans l'éditeur d'agent.

Pour étoiler un modèle, clique sur l'étoile de sa ligne ou dans la liste **Add model** de la connexion. Confier une tâche à un modèle l'enregistre aussi.

Pour retirer l'étoile d'un modèle, clique de nouveau dessus. Marinara retire le modèle et affiche **Annuler** pendant quelques secondes. Le modèle reste, sans son étoile, quand un chat l'utilise, qu'il a une tâche sur la page **Tâches**, qu'il a ses propres réglages ou qu'il est le dernier modèle de sa connexion. Le message en indique la raison.

## Modifier et retirer un modèle

Clique sur la ligne d'un modèle pour ouvrir **Modifier le modèle**, avec tous ses réglages. **Exporter la connexion** l'enregistre dans un fichier (voir [Exporter et importer](#export-and-import)). Pour confier une tâche à un modèle, clique sur cette tâche sur la page **Tâches** (**Tâches ›** sous **Modèle principal**) et choisis-le à cet endroit.

Sur un ordinateur, tu peux faire glisser une ligne de modèle sur un chat pour utiliser ce modèle dans le chat.

### Actions sur un modèle

Clique sur **⋯** à la fin de la ligne d'un modèle, ou fais un clic droit sur la ligne :

| Action | Ce qu'elle fait |
| --- | --- |
| **Ouvrir** | Ouvre les réglages du modèle. |
| **Dupliquer** | Fait une copie complète avec les mêmes réglages. Tu restes dans la liste ; le message de confirmation propose **Ouvrir**. |
| **Déplacer vers un dossier** | Range le modèle dans un dossier (voir [Dossiers](#folders)). Quand il est dans un dossier, le nom du dossier suit entre parenthèses. |
| **Déplacer vers la connexion…** | Déplace le modèle vers une autre connexion. Il utilise alors la clé de cette connexion. Son nom, son image, ses tâches et ses chats le suivent, et les options propres au service sont réinitialisées. |
| **Définir par défaut pour…** | Confie une tâche au modèle, comme si tu le choisissais sur la page **Tâches**. Une coche indique les tâches qu'il a déjà. |
| **Move to account…** (déplacer vers un compte…) | Déplace le modèle vers un autre compte. Il utilise alors la clé de ce compte. Son nom, son image, ses tâches et ses chats le suivent, et les options propres au service sont réinitialisées. |
| **Move to folder** (déplacer vers un dossier) | Range le modèle dans un dossier (voir [Dossiers](#folders)). |
| **Duplicate** | Fait une copie complète avec les mêmes réglages et l'ouvre. |
| **Add to Shuffle** (ajouter à Shuffle) / **Remove from Shuffle** (retirer de Shuffle) | Voir [Shuffle](#shuffle). Un modèle du groupe affiche un tag **Shuffle** sur sa ligne. |
| **Export** (exporter) | Enregistre le modèle dans un fichier. |
| **Remove** (retirer) | Supprime le modèle après confirmation. La confirmation liste ce qui l'utilise. |

<a id="folders"></a>

## Dossiers

Les dossiers regroupent tes modèles, par exemple **RP** et **Work**. Un modèle se trouve dans un seul dossier.

1. Clique sur **⋯** sur un modèle et choisis **Move to folder**.
2. Choisis un dossier, ou clique sur **New folder…** (nouveau dossier…), tape un nom et clique sur **Create** (créer).
3. Pour voir tes dossiers, remplace **Par connexion** par **By folder** (par dossier) dans le menu situé à côté du menu de tri.

Dans **By folder**, chaque dossier liste ses modèles avec le nom de leur connexion, et les modèles sans dossier se trouvent sous **Not in a folder** (hors dossier). Clique sur **⋯** sur un dossier, ou fais un clic droit dessus, pour le renommer ou le supprimer. Le même menu propose **Nouveau sous-dossier** et **Déplacer le dossier** : les dossiers peuvent contenir des dossiers, voir [Des dossiers dans les dossiers](../characters/library-organization.md#folders-inside-folders). Un dossier placé dans un autre s'affiche à l'intérieur de celui-ci. Supprimer un dossier conserve ses modèles : ils sont déplacés avec ses sous-dossiers vers le dossier parent, ou sous **Aucun dossier**. Le panneau classique affiche les mêmes dossiers et te permet aussi de leur donner une icône et une couleur.

## Shuffle

Shuffle permet à un chat de choisir un modèle différent chaque fois qu'il écrit une réponse. Sers-t'en pour répartir les requêtes entre plusieurs services ou modèles.

1. Clique sur **⋯** sur chaque modèle que tu veux inclure dans Shuffle et choisis **Add to Shuffle**.
2. Dans un chat, ouvre **Modèle pour ce chat** depuis la zone de saisie du chat, ou **Réglages du chat → Connexion → Modèle**, et choisis **Shuffle**.

Chaque réponse pioche alors un modèle au hasard parmi ceux que tu as ajoutés à Shuffle.

<a id="pick-some-models-more-often"></a>

### Choisir certains modèles plus souvent

Tous les modèles de la réserve ont la même chance, sauf si tu leur attribues des poids. Utilise des poids quand un modèle doit écrire la plupart des réponses et que les autres doivent apporter de la variété.

1. Ouvre **Paramètres → Avancé → Délais et nouvelles tentatives** et active **Shuffle pondéré**. Tu peux aussi rechercher `weighted` dans les réglages.
2. Dans un chat, ouvre **Modèle pour ce chat** et choisis **Shuffle**.
3. Saisis un poids dans le champ à côté de chaque modèle de la réserve, puis appuie sur <kbd>Enter</kbd> ou clique en dehors du champ.

La probabilité de sélection d'un modèle est son poids divisé par la somme de tous les poids. Avec les poids 1, 4 et 2, les trois modèles écrivent en moyenne 1, 4 et 2 réponses sur 7. Le pourcentage à côté de chaque champ indique cette part. Un modèle en attente de vérification, ou dont la connexion est désactivée ou a besoin d'une clé, affiche **Ignoré** au lieu d'un pourcentage, car Shuffle ne le choisit pas. Pointe sur **Ignoré** pour savoir pourquoi.

Un nouveau modèle commence à 1. Un poids peut être n'importe quel nombre de 0,001 à 1 000. Un nombre en dehors de cette plage est ramené à la limite la plus proche : 0 devient donc 0,001. Une part inférieure à 0,1 % s'affiche sous la forme `<0.1%`. Pour retirer un modèle de la réserve, décoche-le. Quand tu désactives **Shuffle pondéré**, les poids sont conservés mais ne sont pas utilisés, et chaque modèle a de nouveau la même chance.

Si le modèle choisi pour une réponse échoue et que **Principal** a un modèle **En cas d'échec**, c'est ce modèle qui écrit la réponse. Un avis nomme le modèle qui a échoué et une courte raison, comme "clé refusée", "limite de requêtes atteinte" ou "introuvable", avec le code d'erreur si le service en a envoyé un. La réponse garde une petite étiquette **Secours**. Touche-la, ou pointe dessus, pour revoir la même ligne.

Un choix dans **Modèle pour ce chat** ne change que ce chat. Pour changer le modèle des nouveaux chats, clique sur **Modèle principal** en haut de la page Connexions.

## Dans la disposition classique

Le panneau Connections classique propose quelques outils supplémentaires. Passe à cette disposition avec **New layout** (nouvelle disposition) dans **Settings → Appearance → Theme** (Paramètres → Apparence → Thème), et reviens à l'autre de la même manière. Les deux dispositions utilisent les mêmes connexions.

- Le menu **⋯** d'un modèle propose aussi **Change picture** (changer l'image).
- Le menu **⋯** d'une connexion propose aussi **Test** (tester), **Select models** (sélectionner des modèles, pour en déplacer ou supprimer plusieurs à la fois), **Duplicate** (dupliquer) et **Turn off** (désactiver) / **Turn on** (activer).
- **More actions** (plus d'actions, trois points), en haut du panneau, propose **Replier toutes les connexions**, **Ouvrir toutes les connexions**, **Show only Off or Needs key** (afficher seulement les connexions Off ou Needs key) et **Show cost badges** (afficher les badges de coût).

<a id="export-and-import"></a>

## Exporter et importer

Tu peux exporter des connexions dans un fichier pour les sauvegarder ou les transférer vers une autre installation, puis les importer plus tard.

> **Avertissement :** les exports n'incluent jamais les clés API. Après l'import, ouvre chaque connexion et saisis de nouveau sa clé. Ne partage jamais une clé avec qui que ce soit.

- **Exporter un seul modèle :** ouvre-le avec **Edit model** et clique sur **Export model** (exporter le modèle).
- **Tout exporter :** clique sur **Exporter toutes les connexions** (l'icône de téléversement à côté de **Import**) en haut de la page Connections. Marinara te rappelle que le fichier ne contient aucune clé. Clique sur **Export** (exporter).
- **Importer :** clique sur **Import** (importer) en haut de la page Connections. Dépose un ou plusieurs fichiers (`.json`, `.jsonl` ou `.zip`) sur la fenêtre, ou clique pour aller les chercher. Cela inclut le fichier `marinara-connections.zip` que tu as exporté. Chaque connexion importée a une clé vide tant que tu ne l'as pas renseignée.

Un modèle seul est téléchargé sous la forme d'un fichier `.connection.json`. Plusieurs sont téléchargés ensemble dans `marinara-connections.zip`. Les étoiles sont incluses. Le catalogue de modèles du service n'est pas inclus : il se recharge donc la première fois que tu ouvres les modèles de la connexion.

## Guides associés

- [Se connecter à un fournisseur d'IA](connecting-to-a-provider.md)
- [Vue d'ensemble des Chat Settings](../chats/chat-settings.md)
