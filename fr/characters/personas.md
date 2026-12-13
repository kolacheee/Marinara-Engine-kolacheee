# Personas

Un persona est la fiche de personnage qui te représente dans un chat : ton nom, ta description et d'autres détails facultatifs. Marinara les insère dans chaque prompt – le texte que Marinara envoie à l'IA – pour que l'IA sache à qui elle parle. Tu peux garder plusieurs personas et en choisir un par chat. Pour en utiliser un, voir [Choisir ton persona dans un chat](choosing-your-persona.md).

## Créer un persona

1. Ouvre **Bibliothèque**, puis **Personas**.
2. Clique sur **Nouveau persona** en haut. Un nouveau persona non enregistré s'ouvre sous forme de page. (La tuile **Nouveau persona** de la grille propose aussi un modèle.)
3. Si tu le souhaites, clique sur **Choisir un avatar** pour ajouter une image, comme lorsque tu crées un personnage.
4. Saisis un **Nom**. C'est le seul champ obligatoire.
5. Écris ta **Description** : ton nom, ton apparence et ta façon d'agir.
6. Clique sur **Enregistrer** en haut. Rien n'est enregistré avant cette étape.

Le persona est enregistré et s'ouvre dans le Persona Editor (éditeur de persona), où tu peux remplir le reste. Dans la disposition classique, **Nouveau persona** ouvre plutôt la fenêtre **Créer un persona**.

Sélectionne-le ensuite dans le chat où tu veux l'utiliser. Voir [Choisir ton persona dans un chat](choosing-your-persona.md).

## Ce que fait un persona

Marinara envoie ton persona à l'IA dans chaque prompt. Choisis **None** (aucun) dans un chat pour n'envoyer aucun persona. Sans persona, l'IA t'appelle "User".

La macro `{{user}}` est un espace réservé. Marinara la remplace par le nom du persona avant d'envoyer le prompt. Si ton persona s'appelle Alex, `{{user}}` devient Alex. Voir [Macros](../prompts/macros.md).

## La page Personas

Ouvre **Bibliothèque → Personas**. Elle fonctionne comme la [page Personnages](library-organization.md#the-characters-page) : fiches avec portrait, **Importer**, **Nouveau persona** (vide ou à partir d'un modèle), un champ de recherche, le menu de tri (**De A à Z**, **De Z à A**, **Récents**, **Plus récents**, **Plus anciens**, **Le plus de tokens**, **Le moins de tokens**, **Mon ordre**) et les tailles de fiche. Contrairement à la page Personnages, elle n'a pas de bouton **Tags**. Clique sur une fiche pour ouvrir le persona dans le Persona Editor.

Les mêmes outils que sur la page Characters fonctionnent ici : **⋯** sur une fiche (**Duplicate**, **Move to folder**, **Export**, **Select**, **Delete**), le glissement des fiches dans **My order**, **Nouveau dossier** (les dossiers peuvent contenir des dossiers : voir [Dossiers imbriqués](library-organization.md#folders-inside-folders)), et **Select** pour exporter ou supprimer plusieurs personas à la fois dans `marinara-personas.zip`. Voir [Actions d'une fiche](library-organization.md#a-cards-actions).

## Dans la disposition classique : le panneau Personas

Le panneau classique **Personas** affiche les mêmes dossiers et le même ordre sous forme de liste. Clique sur une ligne pour ouvrir ce persona dans le Persona Editor.

| Contrôle | Ce qu'il fait |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Download** (télécharger) | Ouvre le [Card Browser](bot-browser.md), où tu trouves aussi des personas sur PlotLight. |
| **Open Library** (ouvrir la bibliothèque) | Ouvre la Persona Library en pleine page, avec la même grille et le même aperçu que la Character Library. |
| **New** | Crée un persona. |
| **Import** (importer) | Ouvre la fenêtre **Import Persona** (importer un persona). |
| **Select** (sélectionner) | Active le mode sélection, pour supprimer et exporter en bloc. |
| Champ de recherche | Texte indicatif **Search personas/tags** (rechercher des personas/tags). Il cherche dans le nom, la description, le commentaire et les tags. Pour les recherches par tag, voir [Recherche](library-organization.md#search). |
| Menu déroulant de tri | **Manual order** (ordre manuel), **A-Z**, **Z-A**, **Newest**, **Oldest**, **Le plus de tokens** ou **Le moins de tokens** (taille estimée, également affichée sur chaque ligne). |
| **New Folder** (nouveau dossier) | Crée un dossier. |
| **Tags** | Déploie la liste des tags pour filtrer. |

En **Manual order**, fais glisser une ligne, ou appuie sur <kbd>Alt</kbd>+<kbd>Up</kbd> ou <kbd>Alt</kbd>+<kbd>Down</kbd> sur une ligne qui a le focus. Sur écran tactile, appuie longuement sur une ligne pour la saisir. Passe le pointeur sur une ligne pour voir **Duplicate** (dupliquer) et **Delete** (supprimer). Un bouton **Load more** (charger plus) apparaît quand tes personas ne tiennent pas sur une seule page. Sans aucun persona, le panneau affiche **No personas yet**.

## Le Persona Editor

Le Persona Editor s'ouvre sous forme de page dans son propre onglet. Le chemin en haut affiche **Bibliothèque › Personas ›** suivi du nom du persona ; clique sur **Personas** pour revenir à la liste. En haut de la page, tu trouves :

- **Enregistrer**. Il affiche **Enregistré** quand il n'y a rien à enregistrer, et **Modifications non enregistrées** avec un bouton **Enregistrer** après une modification. <kbd>Ctrl</kbd>+<kbd>S</kbd> (<kbd>Cmd</kbd>+<kbd>S</kbd> sur Mac) enregistre aussi. **Enregistrer** conserve le numéro de version du persona.
- **Enregistrer la version**. La flèche à côté de **Enregistrer** ouvre **Enregistrer** et **Enregistrer la version**, qui augmente le numéro de version d'un cran (1.0 → 1.1), comme dans l'[éditeur de personnage](creating-and-editing-characters.md). <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> (<kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>S</kbd> sur Mac) fait la même chose.
- Le menu **⋯** (**Plus d'actions**), avec **Demander à Professor Mari**, **Exporter le persona**, **Déplacer vers Personnages**, **Ajouter le persona comme personnage**, **Dupliquer le persona** et **Supprimer le persona**.

À gauche se trouvent l'avatar (**Ajouter une image** et **Téléverser** ; si une connexion de génération d'images est configurée, un bouton baguette en génère aussi un), un champ de titre ou de commentaire pour une courte étiquette comme `Modern AU version`, les tags, **Demander à Professor Mari** et **Aide-moi à remplir ceci**.

Rien ne s'enregistre automatiquement. Si tu quittes l'éditeur avec des modifications non enregistrées, Marinara te demande d'abord de choisir : **Enregistrer**, **Ne pas enregistrer** ou **Continuer à modifier**.

**Sur ce persona** liste les parties du persona : **Fiche** (avec **Description**), **Lorebook du persona** et **Détails**. Clique sur l'une d'elles pour y accéder. Les autres parties ont un **+** : **Images**, **Couleurs**, **Profil Conversation**, **Caractéristiques de Roleplay** et **Game Mode**. Clique sur l'une d'elles pour l'ajouter à la page.

Dans une fenêtre très large, l'éditeur de persona affiche le même **Inspecteur** à côté des champs que le Character Editor (voir [L'inspecteur dans une fenêtre très large](creating-and-editing-characters.md#the-inspector-on-a-very-wide-window)). Son **Aperçu** montre les champs **Description**, **Personnalité**, **Apparence** et **Passé** du persona, avec `{{user}}` remplacé par le nom du persona, ainsi que **Chats avec ce persona**.

L'éditeur de persona fonctionne comme le [Character Editor](creating-and-editing-characters.md). Les notes ci-dessous couvrent ce qui diffère.

| Partie | Notes propres aux personas |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Détails** | Les informations d'identité et de bibliothèque. Voir la liste sous ce tableau. |
| **Fiche** | Voir [Fiche](#card) plus bas. |
| **Profil Conversation** | Des champs utilisés uniquement en mode Conversation. Voir [Profils du mode Conversation](../conversation/profiles.md). |
| **Lorebook** | Rattache des entrées de lorebook qui s'activent quand ce persona est dans le chat. Voir [Vue d'ensemble des lorebooks](../lorebooks/overview.md). |
| **Images** | **Fiche de personnage**, **Sprites** (illustrations en pied pour le Game Mode et le Roleplay, avec **Facial Expressions** (expressions du visage), **En pied**, **Clips** et **Téléverser un dossier**) et **Galerie** (images et vidéos de référence, avec **Téléverser des images de persona** et **Téléverser des vidéos de persona**). Voir [Sprites de personnage](sprites.md) et [Galeries de personnages et de personas](galleries.md). |
| **Colors** | Les couleurs du nom, des dialogues et de la bulle de message. Voir [Couleurs des personnages et Caractéristiques de Roleplay](colors-and-stats.md). |
| **Caractéristiques de Roleplay** et **Game Mode** | Les barres d'état, les attributs RPG et les blocs de Game Mode. Voir [Caractéristiques de Roleplay et Game Mode](#roleplay-stats-and-game-mode) plus bas. |

**Détails** (dont la section s'intitule **Métadonnées**) affiche :

- **Persona ID**, avec **Copy** (copier).
- Le recadrage de l'avatar.
- **Name** et **Creator** (créateur).
- **Other names** (autres noms), les surnoms, noms complets ou titres que le persona porte aussi. Les chats Roleplay peuvent les afficher dans la couleur du nom ; voir [Colorer ton nom dans les messages](choosing-your-persona.md#color-your-name-in-messages).
- **Phonetic name** (nom phonétique), utilisé uniquement quand la synthèse vocale (text-to-speech) lit ton nom.
- **Title / Comment** (titre / commentaire), une courte étiquette.
- **Version**, `1.0` par défaut, avec un interrupteur **Historique des versions**.
- **Tags**.
- **Creator Notes** (notes du créateur), jamais envoyées à l'IA.

### Fiche

**Fiche** contient les champs qui te décrivent à l'IA. **Description** est toujours affiché ; les autres champs apparaissent d'abord comme des boutons **+** en dessous. Chacun affiche une estimation du nombre de tokens.

| Champ | Quoi écrire | Envoyé à l'IA |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| **Summary** (résumé) | Une présentation pour la bibliothèque et les aperçus. | Non |
| **Description** | Ton identité générale et ton rôle. | Dans chaque prompt |
| **Personality** (personnalité) | Tempérament, comportement, façons de parler. | Oui |
| **Backstory** (passé) | Histoire, origines, relations. | Oui |
| **Appearance** (apparence) | Physique, vêtements, détails visuels. | Oui |
| **Scenario** (scénario) | Ta situation par défaut dans les roleplays. | Oui |
| **Résumé public** | La fiche sans ses parties privées. | Seulement via `{{personaPublicFace}}`, ou avec la source **Persona** d'un agent réglée sur **Résumé public** |
| **Exemple de dialogue** | Des exemples d'échanges. Sépare-les avec `<START>`. Utilise `{{user}}` pour ton persona et `{{char}}` pour l'autre personnage. | Oui |

L'onglet **Tags d'image** de **Apparence**, avec ses **Tags négatifs**, et **Résumé public** fonctionnent comme pour les personnages. Voir [Fiche](creating-and-editing-characters.md#card). Un chat Roleplay peut aussi envoyer ton **Résumé public** à la place du reste de ta fiche. Voir [Envoyer uniquement ton résumé public](choosing-your-persona.md#send-only-your-public-summary). Les zones de texte prennent en charge les macros.

Ces fonctions marchent comme sur les personnages, avec le persona pour sujet :

- Le bouton baguette au-dessus de chaque champ l'écrit pour toi. Voir [Écrire un champ de la fiche avec la baguette](creating-and-editing-characters.md#write-a-card-field-with-the-wand).
- La **Garde-robe** sous **Apparence** contient les tenues et transformations qu'un chat peut choisir dans **Réglages du chat → Garde-robe**. Voir [Habiller un personnage avec la garde-robe](creating-and-editing-characters.md#dress-a-character-with-the-wardrobe).
- **Ajouter un champ alternatif**, sous chaque champ, donne une autre version du champ à certains chats. La liste **Actif dans** ne montre que les chats qui utilisent ce persona, et les affectations sont suspendues quand un chat choisit un autre persona. Tu peux nommer chaque alternative et passer de l'une à l'autre depuis **Réglages du chat → Alternatives des champs de la fiche**. Voir [Utiliser un champ alternatif dans certains chats](creating-and-editing-characters.md#use-an-alternate-field-in-selected-chats).
- **Historique des versions** se trouve sous **Détails**. Avant ta première modification, il affiche `Previous persona states will appear here after the next edit.` **Réinitialiser** supprime tous les instantanés et remet la version à 1.0. Voir [Historique des versions](creating-and-editing-characters.md#version-history).

### Caractéristiques de Roleplay et Game Mode

**Caractéristiques de Roleplay** comporte deux blocs distincts. Tous deux alimentent le HUD, le panneau de caractéristiques affiché à l'écran pendant un chat.

- **Enable Persona Stats** (activer les caractéristiques du persona) active les barres d'état, des jauges pour des besoins comme la faim et l'humeur. Au départ, il y a Satiety, Energy, Hygiene et Mood, chacune à 100 sur 100. L'agent **Persona Stats** les ajuste au fil de l'histoire.
- **Enable Roleplay Stats** (Activer les Caractéristiques de Roleplay) active les Pools (des barres comme HP et MP) et les Attributes (des nombres comme la force). Les deux sont expliqués dans [Couleurs des personnages et Caractéristiques de Roleplay](colors-and-stats.md). Au départ, HP et MP sont à 100 sur 100, et STR, DEX, CON, INT, WIS et CHA à 10. Ces valeurs sont envoyées avec le persona pour le combat et le Game Mode, ainsi que pour les jets facultatifs. Les agents ne les mettent pas à jour.

Sous **Game Mode**, un bloc **Icône de Game Mode** définit l'image de ton pion dans un combat en Game Mode. Voir [Icône de Game Mode](colors-and-stats.md#game-mode-icon). Quand un ensemble de règles de Game Mode (des règles pour des jeux façon jeu de table) est installé, un bloc **Fiches d'ensemble de règles** (fiches d'ensembles de règles) contient ta configuration de départ pour cet ensemble. Voir [Fiches d'ensembles de règles](colors-and-stats.md#ruleset-sheets). Les valeurs que tu définis servent de valeurs de départ par défaut pour les nouveaux chats.

## Importer et exporter des personas

Pour importer, clique sur **Importer** sur la page **Personas**. La fenêtre **Import Persona** accepte les fichiers `.marinara` et `.json`, y compris plusieurs à la fois. Un fichier Marinara restaure l'intégralité des détails, les sprites et la structure de la galerie. Un fichier JSON générique venu d'un autre outil est transposé champ par champ dans un nouveau persona. Le nom est obligatoire. Chaque fichier affiche une marque de réussite ou d'échec.

Pour exporter, clique sur **⋯**, puis sur **Exporter le persona** dans l'éditeur, ou utilise **Exporter** en mode sélection. La fenêtre **Exporter le persona** propose deux formats :

| Format | Ce que tu obtiens |
| ------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Marinara Native** | Tous les détails du persona propres à Marinara, les sprites et les lorebooks attachés. Sers-t'en pour déplacer un persona d'une installation de Marinara à une autre. |
| **Compatible JSON** | Uniquement les champs de persona simples, pour les autres outils. |

Un export groupé télécharge un seul zip, avec un fichier par persona.

## Dupliquer ou supprimer un persona

Pour dupliquer, clique sur **Dupliquer** dans une ligne ou sur **Dupliquer le persona** dans le menu **⋯** de l'éditeur. La copie s'appelle "{original name} (Copy)" et garde tous les champs de fiche, les couleurs, les caractéristiques et les champs Convo. Aucun chat ne change de persona.

Pour supprimer, clique sur **Supprimer** dans une ligne ou dans le menu **⋯** de l'éditeur, puis confirme. Le persona passe dans **Recently deleted** (éléments récemment supprimés), et le message de confirmation propose **Annuler**. Tu peux le restaurer depuis [Recently deleted](../chats/managing-chats.md#recently-deleted) pendant 30 jours. Le bouton **Recently deleted** à côté du titre Personas ouvre cette page en affichant les personas. Pour en supprimer plusieurs, clique sur **Sélectionner**, coche les personas et utilise **Supprimer** dans la barre de sélection. Si une suppression échoue, ces personas restent sélectionnés pour que tu puisses réessayer.

## Déplacer une fiche entre Personnages et Personas

**Déplacer vers Personnages**, dans le menu **…** du Persona Editor, et **Déplacer vers Personas**, dans celui du Character Editor, rangent la même fiche dans l'autre bibliothèque. Rien n'est copié : la fiche conserve ses chats, sa galerie, ses versions, ses lorebooks et sa voix, et l'éditeur reste ouvert sur elle.

- Les modifications non enregistrées sont d'abord enregistrées. Si l'enregistrement échoue, la fiche reste à sa place.
- Les dossiers appartiennent à une seule bibliothèque : la fiche quitte donc ses dossiers.
- Un message propose **Annuler** pendant quelques secondes. Il remet la fiche dans sa bibliothèque et ses dossiers d'origine.
- Professor Mari reste un personnage.
- Dans un chat où tu incarnes la fiche, tu continues à l'incarner, désormais depuis sa nouvelle bibliothèque. Ses lorebooks, sa tenue
  et son historique de messages dans ce chat restent associés à la fiche.
- Un Game conserve son joueur après un déplacement. Le joueur d'un nouveau Game doit toujours provenir de tes personas.

Pour garder la fiche et créer plutôt une copie indépendante dans l'autre bibliothèque, utilise **Ajouter le persona comme personnage** ou **Importer le personnage comme persona**.

## Ajouter un persona comme personnage

**Ajouter le persona comme personnage**, dans le menu **⋯** de l'éditeur, crée une nouvelle fiche parmi tes personnages. Elle reprend le nom, la description, la personnalité, le scénario, le passé, l'apparence, les tags, le créateur, la version et l'avatar. Le persona reste tel quel. Pour modifier la nouvelle fiche, voir [Créer et modifier des personnages](creating-and-editing-characters.md).

## Guides associés

- [Choisir ton persona dans un chat](choosing-your-persona.md)
- [Couleurs des personnages et Caractéristiques de Roleplay](colors-and-stats.md)
- [Créer et modifier des personnages](creating-and-editing-characters.md)
- [Profils du mode Conversation](../conversation/profiles.md)
- [Macros](../prompts/macros.md)
