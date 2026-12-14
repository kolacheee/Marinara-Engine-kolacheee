# AIO : visualiseur de prompt tout-en-un

AIO place côte à côte preset, lorebooks, personnages et persona, puis montre le prompt qu'ils composent dans l'ordre d'envoi de Marinara. Clique sur une partie pour la modifier sur place. Les modifications sont enregistrées dans le véritable preset, lorebook, fiche ou persona et apparaissent aussitôt dans les autres éditeurs.

Il vient de l'extension AIO Prompt Viewer and Editor de kolache et fait désormais partie de la nouvelle disposition. Il s'appelait auparavant le visualiseur de prompts.

## L’ouvrir

- **Ordinateur :** le bouton AIO (🥞) dans la barre supérieure, juste après Recherche.
- **Téléphone ou tablette :** touche le compteur d'onglets dans la barre supérieure pour ouvrir Tous les onglets, puis le bouton AIO (🥞) à côté de **+**.
- **Partout :** ouvre Recherche et saisis `aio` (`prompt viewer` et `inspect` le trouvent aussi).

Il s'ouvre dans son propre onglet. Si un chat est ouvert, il part de ce chat : son preset, les lorebooks qu'il lit (ajoutés dans ses réglages, ceux de ses personnages et de son persona, et les lorebooks globaux), ses personnages et son persona, avec les entrées constantes des lorebooks cochées. La barre de titre nomme le chat. Tes choix restent jusqu'à ce que tu ouvres AIO depuis un autre chat. Pour examiner un autre chat sans l'ouvrir, choisis-le sous **Sources › Chat** : ses sources se remplissent et **Inspecter** montre ce qu'il envoie. **Aucun chat** donne un aperçu libre (plusieurs personnages y forment un groupe), et **Ouvrir le chat** suit de nouveau le chat ouvert dans l'application. Changer d'onglet conserve tes choix et modifications non enregistrées ; le fermer demande confirmation s'il reste une modification.

## Les trois colonnes

| Colonne | Utilité |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Sources** | Choisis le chat à suivre, puis un preset, un ou plusieurs lorebooks, un personnage (plusieurs pour un groupe) et un persona. Coche les entrées ou dossiers à inclure dans le prompt. **+** crée un élément ; le crayon ouvre ses réglages. |
| **Prompt** | Ta sélection dans l’ordre d’assemblage : sections du preset, entrées à leurs positions et profondeurs, personnage et persona dans leurs marqueurs. **Validate** cherche les balises XML non fermées et les `{{macros}}` cassées. Glisse les sections pour réordonner le preset. |
| **Editor** | Les champs de la partie sélectionnée. **Enregistrer** enregistre ; **Annuler** abandonne la modification. |

Sur téléphone ou tablette verticale, les colonnes se trouvent derrière **Sources / Prompt / Editor**. Cliquer sur un bloc ouvre Editor.

## Inspect, Summaries et Settings

Les boutons en haut ouvrent ces vues dans la page ; **Retour** revient aux colonnes.

- **Inspecter** montre le prompt tel qu'il serait envoyé au modèle. Avec un chat ouvert, **Inclure l'historique** demande à l'Engine le prompt exact (macros résolues, historique ajusté à la place disponible) ; **Omettre l'historique** montre la structure avec un emplacement pour le chat. Copie-le en texte ou en liste JSON de messages. Chaque message porte une étiquette indiquant son rôle, et une ligne au-dessus répartit les tokens estimés par rôle. L'estimation est la même que dans la colonne Prompt et **Voir le prompt** ; les "tokens envoyés" d'une réponse sont comptés par le fournisseur lui-même et peuvent donc différer. Avec **Inclure l'historique**, une ligne **Réglages envoyés** liste les réglages de génération que la requête enverrait (température, top P, nombre maximal de tokens de sortie, raisonnement, etc.) ; un réglage dont l'interrupteur Envoyer est désactivé dans **Paramètres avancés** est omis, comme dans la vraie requête. Pour voir la répartition par partie (personnage, entrées de lorebook, historique), ouvre le menu ⋯ d'une réponse > **Voir le prompt**.
- **Summaries** exporte tous les résumés de chats de la bibliothèque en Markdown ou JSON, y compris les entrées désactivées. Aucun chat ne doit être ouvert.
- **Settings** règle le traitement de l’historique par Inspect, le nombre de tours d’un chat sans connexion, les badges de Prompt et les couleurs d’Inspect.

## Ce qui n’est pas affiché

- Les agents sont absents de la colonne Prompt ; Inspect les inclut, car il interroge l’Engine.
- Historique, résumés, exemples de dialogue et données des agents sont des emplacements dans Prompt : leur contenu n’existe que lorsqu’un chat s’exécute.
- Le comportement d’un groupe par tour (qui répond, « Respond only as… ») est décrit, pas construit, tant qu’aucun chat n’est ouvert.
