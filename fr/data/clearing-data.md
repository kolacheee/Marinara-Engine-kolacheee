# Effacer ou réinitialiser tes données

Supprime définitivement une partie ou la totalité de tes données avec **Supprimer les données**, dans **Paramètres → Données → Supprimer les données**. Il n'y a pas d'annulation.

Pour supprimer un seul chat ou un seul personnage, utilise plutôt son propre bouton de suppression. Voir [Gérer les chats](../chats/managing-chats.md) et [Créer et modifier des personnages](../characters/creating-and-editing-characters.md).

**Avant de commencer :** garde une sauvegarde. **Supprimer les données** n'utilise pas [Suppressions récentes](../chats/managing-chats.md#recently-deleted) : ce qui est supprimé l'est définitivement. Suppressions récentes conserve uniquement les éléments que tu supprimes un par un, pendant 30 jours. L'étape d'avertissement propose une case **Faire d'abord une sauvegarde** qui copie tout dans le dossier `backups` avant la suppression. L'étape de confirmation peut en enregistrer une pour toi, ou tu peux en télécharger une d'abord. Voir [Sauvegarder et restaurer Marinara](backup-and-restore.md). Si tu utilises Marinara depuis un autre appareil, il te faut aussi le secret d'administration. Voir [Accès à distance](../REMOTE_ACCESS.md).

## Effacer certaines catégories

1. Ouvre **Settings → Data** (Paramètres → Données) et va dans **Supprimer les données**.
2. Coche chaque catégorie que tu veux supprimer. **Tout sélectionner** coche toutes les cases. Quand tout est coché, le même bouton affiche **Effacer la sélection** et décoche tout.
3. Clique sur **Effacer les données sélectionnées**. Il reste désactivé jusqu'à ce que tu coches une catégorie.
4. Lis l'avertissement. Il indique combien de catégories tu as choisies.
5. Facultatif : coche **Faire d'abord une sauvegarde**. Cela prend plus de temps et nécessite un espace libre à peu près équivalent à la taille de tes données. Si la sauvegarde échoue, rien n'est supprimé.
6. Clique sur **Confirmer la suppression**, ou sur **Annuler** pour arrêter. Rien n'est supprimé tant que tu ne confirmes pas.

L'effacement continue si tu fermes les réglages. Les grandes bibliothèques peuvent prendre quelques minutes. Quand ça marche, un message indique que les données choisies ont été effacées. Si la requête échoue, un message d'erreur apparaît ("Failed to clear selected data."). Certaines données peuvent déjà être effacées, alors vérifie ce qui reste. Vérifie aussi que tu as l'accès d'administration.

## Tout effacer

1. Dans **Supprimer les données**, clique sur **Effacer toutes les données**. Tu n'as pas besoin de cocher les cases une par une.
2. L'avertissement demande : "Delete all supported data except Professor Mari? This cannot be undone."
3. Facultatif : coche **Faire d'abord une sauvegarde**.
4. Clique sur **Confirmer la suppression**, ou sur **Annuler** pour arrêter.

Cela revient à cocher les huit cases.

## Si l'effacement s'est interrompu

Tout ce qui a déjà été supprimé le reste. **Supprimer les données** indique qu'un effacement n'est pas terminé et nomme les catégories. Clique sur **Terminer la suppression**, puis sur **Confirm delete**, pour supprimer le reste. Le message "Clearing stopped partway" signifie la même chose : relance l'effacement pour le terminer.

## Les huit catégories de données

Chaque catégorie supprime seulement ce que sa ligne indique, sauf pour le dossier de la galerie noté sous le tableau.

| Catégorie | Ce qu'elle supprime |
| --- | --- |
| **Chats et messages** | Tous les chats et leur contenu, tout le dossier `gallery` et les vidéos de scène du jeu. |
| **Characters** | Tous les personnages et groupes, sauf Professor Mari, avec leurs avatars. |
| **Personas** | Tous les personas et groupes, avec leurs avatars. |
| **Lorebooks** | Tous les lorebooks, entrées et dossiers. |
| **Presets** | Tous les presets de prompt et dossiers de presets, sauf le **Marinara's Universal Preset**, qui est réinitialisé à sa version intégrée. |
| **Connections** | Toutes les connexions enregistrées, et les choix de modèles et de voix qui leur sont liés. |
| **Automatisation et extensions** | Tous les réglages d'agents, outils personnalisés, scripts regex et leurs dossiers, et thèmes synchronisés. Pas les Personal Extensions ni les External Extensions. |
| **Médias et ressources** | Arrière-plans, avatars, sprites, galerie, vidéos de scène, polices et fichiers de sources de connaissances. |

Plus de détails :

- **Chats et messages** supprime aussi les swipes (plusieurs réponses gardées sur un message), les souvenirs, les résultats d'agents, l'état du jeu et les images de chat.
- **Characters** et **Personas** suppriment aussi les modèles d'avatar 2D et 3D.
- **Presets** supprime aussi leurs groupes, sections et variables. **Marinara's Universal Preset** reste et devient celui par défaut si un autre preset l'était. Tes modifications sont remplacées par sa version intégrée.
- **Connexions** efface aussi les réglages de synthèse vocale et de reconnaissance vocale, ainsi que les modèles que tu as choisis pour des fonctions.
- **Automatisation et extensions** supprime aussi les résultats d'agents, la mémoire d'agent, les dossiers d'agents et les widgets Home.
- **Médias et ressources** supprime aussi la liste des ressources et les images de chat.
- Les fichiers de sources de connaissances sont des fichiers que tu as téléversés pour les agents de connaissances. Les thèmes synchronisés sont tes thèmes personnalisés enregistrés dans Marinara, y compris les thèmes de départ que tu as téléchargés. Tu peux télécharger à nouveau les thèmes de départ depuis la galerie de thèmes.

Certaines catégories suppriment des fichiers que leur nom ne laisse pas deviner. **Chats et messages** supprime tout le dossier `gallery`, y compris les images de personnages et de galerie de personas, même si tu n'as pas coché **Characters** ou **Personas**.

L'effacement ne touche pas tes autres réglages, le dossier `backups/` ni le fichier `.encryption-key`. Il laisse aussi les Personal Extensions, les ressources du Game Mode, les emojis et stickers personnalisés, ton son de notification, les images de lorebooks, de presets, d'agents et de connexions, et les fichiers conservés par les agents installés, comme la mémoire à long terme et les clips d'appel. Voir [Où Marinara enregistre tes données](where-data-is-stored.md).

## Professor Mari reste

Professor Mari est l'assistante intégrée de l'écran Home. **Supprimer les données** ne la supprime jamais, pas même avec **Effacer toutes les données**.

## Guides associés

- [Sauvegarder et restaurer Marinara](backup-and-restore.md)
- [Où Marinara enregistre tes données](where-data-is-stored.md)
- [Accès à distance : connexion et liste d'autorisation d'IP](../REMOTE_ACCESS.md)
