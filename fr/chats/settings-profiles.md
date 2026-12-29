# Configurations de chat

Une configuration de chat est un lot nommé de réglages de chat réutilisables : connexion, preset de prompt, agents, outils, traduction, rappel de mémoire, paramètres avancés et plus encore. Applique-la à un autre chat au lieu de régler à nouveau ces options.

Les configurations de chat se trouvent en haut de **Réglages du chat** : clique sur **Modifier** en haut de Réglages du chat pour afficher la ligne **Configuration de chat**. Elles fonctionnent en Conversation et en Roleplay. Les chats Game n'affichent pas les contrôles de configuration de chat.

Un **Prompt preset** (preset de prompt) est autre chose. Il règle la structure du prompt système (le texte que Marinara envoie à l'IA) et les valeurs de génération, et tu le modifies sur la page **Bibliothèque → Presets**. Voir [Éditeur de presets et gestionnaire de prompts](../prompts/presets.md). Une configuration de chat est le lot plus large, et elle peut inclure un preset de prompt parmi ses éléments.

## Appliquer une configuration de chat

1. Ouvre le chat que tu veux modifier, puis ouvre **Réglages du chat**. Voir [Réglages du chat](chat-settings.md).
2. Clique sur **Modifier** en haut de Réglages du chat (sur téléphone ou tablette, le crayon).
3. Ouvre le menu déroulant **Configuration de chat** en haut (dont l'étiquette indique **Appliquer une configuration de chat à ce chat**) et choisis une configuration par son nom. Saisir `chat setup` dans **Trouver un réglage** t'y conduit aussi.
4. Clique sur **Terminé**.

Le chat se met à jour aussitôt. Si la configuration de chat active ou désactive **Masquer les messages résumés**, les messages résumés du chat sont masqués au modèle, ou lui sont de nouveau montrés, au même moment.

Pour appliquer une configuration de chat à plusieurs chats à la fois, ou les réinitialiser avec **Par défaut**, sélectionne-les dans la liste des chats. Voir [Appliquer une configuration de chat à plusieurs chats](managing-chats.md#applying-a-chat-setup-to-several-chats).

Si ça n'a pas marché : quand les valeurs du chat ne correspondent à aucune configuration de chat enregistrée, le menu déroulant affiche **Configuration de chat personnalisée**. Si la configuration de chat appliquée a été supprimée, il affiche **Configuration de chat manquante - choisis une configuration de chat**. Choisis une autre configuration de chat.

## Créer ou modifier une configuration de chat

1. À côté du menu déroulant, appuie sur **Nouveau** ("Nouvelle configuration de chat à partir des réglages de ce chat"). L'éditeur de configurations de chat s'ouvre avec les réglages de ce chat dans ses emplacements. Pour modifier une configuration de chat enregistrée, sélectionne-la et clique sur **Modifier**. La configuration de chat Par défaut ne peut pas être modifiée.
2. Saisis un nom dans **Nom de la configuration de chat**.
3. Remplis les emplacements (voir le tableau ci-dessous).
4. Appuie sur **Save and choose chats…** (enregistrer et choisir les chats).
5. Pour utiliser la configuration de chat dans les nouveaux chats, coche **Définir par défaut**. La liste commence par **Nouveaux chats Conversation** ou **Nouveaux chats Roleplay**.
6. Coche les chats existants qui doivent recevoir la configuration de chat maintenant.
7. Appuie sur **Apply to N chats** (appliquer à N chats), ou sur **Save** (enregistrer) si aucun n'est coché.

L'assistant regroupe les emplacements ainsi :

| Groupe | Emplacements |
| --- | --- |
| **Chat** | **Connexion**, **Preset de prompt**, **Agents**, **Outils** |
| **Histoire** | **Persona**, **Arrière-plan**, **Lorebooks** |
| **Images** | **Style d'image** |
| **Dans les coulisses** | **Paramètres**, **Mémoire et résumé**, **Traduction** |

Pour remplir les emplacements :

- Appuie sur le champ d'un emplacement pour ouvrir une fenêtre de sélection avec une recherche et les dossiers de ta bibliothèque, comme les sélecteurs de presets et de lorebooks. Pour un emplacement qui n'accepte qu'un élément, choisis **Aucun** pour le vider.
- **Agents** et **Lorebooks** acceptent plusieurs choix : coche-les dans la fenêtre, ou utilise **Tout ajouter** sur un dossier. Chaque choix s'affiche sous le champ avec un bouton pour le retirer, et **Effacer la sélection** vide l'emplacement. **Outils** est une liste de cases à cocher : coche chaque outil pour l'activer.
- Sur ordinateur, tu peux ouvrir une barre latérale de bibliothèque pendant que l'éditeur reste ouvert et faire glisser un élément vers son champ.
- **Paramètres**, **Mémoire et résumé** et **Traduction** indiquent seulement si la configuration de chat les contient. Modifie-les dans Réglages du chat, puis enregistre-les dans la configuration de chat.

Sur la page de configuration **Nouveau roleplay**, **Utiliser une configuration de chat** en bas ouvre une page pour choisir une configuration de chat, avec **Nouveau** à côté du champ de configuration de chat et **Modifier** à côté d'une configuration de chat enregistrée. Après l'enregistrement, la page sélectionne cette configuration de chat. **Appliquer et démarrer** l'applique et démarre le roleplay, et **Retour** revient à la page de configuration.

<a id="the-chat-setups-tab"></a>

## L'onglet Configurations de chat

Pour gérer les configurations de chat en dehors d'un chat, ouvre le panneau **Presets** et choisis l'onglet **Configurations de chat**. Il répertorie toutes les configurations de chat Conversation et Roleplay, avec celle **Par défaut** de chaque mode en premier. Les pastilles au-dessus de la liste (**Tous**, **Conversation**, **Roleplay**) les filtrent par mode, et **Rechercher des configurations de chat** les filtre par nom. Une épingle indique la configuration de chat par défaut de chaque mode pour les nouveaux chats.

- Clique sur une configuration de chat pour l'ouvrir dans l'éditeur de configurations de chat au milieu de l'écran. **Retour** enregistre tes modifications ; **Annuler** les abandonne. Les configurations de chat **Par défaut** ne peuvent pas être modifiées et ne s'ouvrent donc pas.
- **Créer une configuration de chat** ouvre une configuration de chat vide. Choisis son mode avec les pastilles **Conversation** et **Roleplay** ; une configuration de chat enregistrée conserve son mode.
- Passe le pointeur sur une ligne pour définir la configuration de chat par défaut avec l'épingle, la dupliquer, l'exporter ou la supprimer. Sur téléphone, ces boutons restent visibles sur le bord droit de la ligne.
- **Sélectionner des configurations de chat** permet d'en exporter ou d'en supprimer plusieurs à la fois. **Sélectionner toutes les configurations de chat** ignore les configurations de chat Par défaut, qui ne peuvent pas être supprimées. Chaque configuration de chat est exportée dans son propre fichier.
- **Importer une configuration de chat (.json)** charge un fichier `.marinara-settings-profile.json`.

**Modifier** dans les réglages du chat ouvre toujours le constructeur dans une fenêtre par-dessus le chat.

## Enregistrer les réglages du chat dans une configuration de chat

Pour mettre à jour une configuration de chat depuis un chat, applique-la, modifie le chat, puis utilise la rangée d'icônes sous le menu déroulant.

| Bouton | Étiquette | Résultat |
| --- | --- | --- |
| Enregistrer | **Enregistrer les réglages actuels du chat dans cette configuration de chat** | Remplace les valeurs enregistrées de la configuration de chat. |
| Renommer | **Renommer la configuration de chat** | Change le nom. |
| Importer | **Importer une configuration de chat (.json)** | Charge un fichier de configuration de chat. |
| Exporter | **Exporter la configuration de chat (.json)** | Télécharge la configuration de chat. |
| Supprimer | **Supprimer la configuration de chat** | Supprime définitivement la configuration de chat. |

### Mettre à jour les autres chats qui utilisent la configuration de chat

Chaque chat garde sa propre copie des réglages d'une configuration de chat : enregistrer une configuration de chat ne modifie donc pas les autres chats à lui seul. Quand d'autres chats du même mode l'utilisent, la boîte de dialogue **D'autres chats utilisent cette configuration de chat** te demande de choisir :

- **Enregistrer uniquement dans cette configuration de chat** enregistre la configuration de chat et laisse les autres chats tels quels.
- **Enregistrer et mettre à jour N autres chats** copie aussi les Réglages du chat de la configuration de chat dans ces chats. Leurs propres modifications de ces réglages sont remplacées, et un réglage que tu as laissé à sa valeur par défaut dans le chat depuis lequel tu enregistres revient aussi à sa valeur par défaut dans ces chats.

Quand aucun autre chat n'utilise la configuration de chat, **Enregistrer** fonctionne sans rien demander. Les salons multijoueurs ne sont jamais mis à jour de cette façon.

<a id="choosing-the-default-chat-setup"></a>

## Choisir la configuration de chat par défaut

L'épingle à côté du menu déroulant marque la configuration de chat utilisée automatiquement pour les nouveaux chats de ce mode. Une seule configuration de chat par mode peut être celle par défaut. Ses étiquettes sont **Définir cette configuration de chat par défaut pour les nouveaux chats de ce mode**, **Cette configuration de chat est celle par défaut pour les nouveaux chats de ce mode** et **Sélectionne une configuration de chat pour la définir par défaut**. Tu peux aussi cocher **Définir par défaut** dans l'éditeur.

## Importer et exporter une configuration de chat

**Exporter la configuration de chat (.json)** télécharge un fichier `.marinara-settings-profile.json` que tu peux garder en sauvegarde ou partager. **Importer une configuration de chat (.json)** crée une nouvelle configuration de chat à partir d'un fichier compatible et n'écrase jamais une configuration de chat existante. Les exports plus anciens restent importables. Un import qui échoue affiche **Échec de l'importation**.

Les configurations de chat enregistrent des réglages, pas les secrets des fournisseurs. Une configuration de chat exportée ou importée laisse aussi de côté le webhook du miroir Discord, l'adresse DeepLX, la clé DeepL, l'adresse Intiface et le dossier Music DJ. Les configurations de chat que tu enregistres sur cette installation les conservent. Les fichiers exportés laissent de côté le persona, les lorebooks et les choix de variables de preset, car ils appartiennent à cette installation.

## La configuration de chat Par défaut

Conversation et Roleplay ont chacun une configuration de chat **Par défaut** intégrée. L'appliquer remet les réglages qu'elle contrôle aux valeurs par défaut de Marinara pour ce mode. Elle ne peut être ni renommée, ni écrasée, ni supprimée. Les contrôles désactivés indiquent **Impossible d'enregistrer dans la configuration de chat par défaut**, **Impossible de renommer la configuration de chat par défaut** et **Impossible de supprimer la configuration de chat par défaut**.

## Dispositions de fenêtres favorites

L'épingle à côté de **Réinitialiser la vue**, dans la barre de titre de Réglages du chat, enregistre une disposition de fenêtres favorite pour les nouveaux chats. L'épingle à côté du menu déroulant **Configuration de chat** choisit plutôt la configuration de chat par défaut. Les étapes sont décrites dans [Choisir une disposition pour les nouveaux chats](chat-settings.md#choosing-a-layout-for-new-chats).

Quand un nouveau chat utilise une configuration de chat par défaut qui a une disposition enregistrée, cette disposition prend le pas sur la disposition favorite. Une configuration de chat sans disposition enregistrée conserve celle du chat, y compris celle qui vient d'une favorite. Une configuration de chat applique quand même son propre réglage des conseils de disposition (les anciennes configurations de chat qui n'en ont pas affichent les conseils) et son propre mode Scripts regex ciblés, ou la valeur par défaut du preset de prompt si elle n'en a pas.

## Ce que contient une configuration de chat

Une configuration de chat enregistre la façon dont le chat dialogue avec le modèle :

- La connexion.
- Le preset de prompt (appelé source du prompt en Conversation), avec les choix que tu as faits pour ses [variables de preset](../prompts/preset-variables.md). Appliquer la configuration de chat donne ces choix au chat. Si une configuration de chat a été enregistrée avant que les profils ne conservent ces choix, le chat garde ses choix actuels.
- Les agents et les outils.
- La traduction, Memory Recall et Paramètres avancés.
- La disposition des fenêtres et des boutons : positions, tailles, épinglages, verrouillages, outils rangés dans Réglages du chat ou détachés, fenêtres de contrôles ouvertes, et positions des boutons sur ordinateur et téléphone. Les configurations de chat sans disposition enregistrée, comme **Par défaut**, laissent la disposition du chat telle quelle.
- Le masquage ou non des conseils de disposition. Appliquer **Par défaut**, ou une ancienne configuration de chat sans ce choix, affiche à nouveau les conseils.
- Les autres options de chat réutilisables.

Une configuration de chat peut aussi contenir des **choix de départ** : un persona, des lorebooks à activer et un arrière-plan.

- Appliquer la configuration de chat copie ces choix dans le chat. Si la configuration de chat ne contient pas de choix pour l'un d'eux, le chat garde ce qu'il a déjà.
- Les autres réglages de la configuration de chat remplacent toujours ceux du chat.
- Ces choix ne sont pas liés au profil. Les modifications faites ensuite dans le chat ne modifient pas le profil.
- **Enregistrer les réglages actuels du chat dans cette configuration de chat** remplace les lorebooks de la configuration de chat par ceux ajoutés au chat avec **Ajouter un lorebook** ou en appliquant une configuration de chat. Un lorebook créé par Lorebook Keeper pour le chat n'est pas enregistré. Si aucun lorebook n'a été ajouté, la configuration de chat n'en a plus après l'enregistrement. La configuration de chat conserve son propre persona et son propre arrière-plan. Une configuration de chat sans arrière-plan prend celui du chat quand tu enregistres dans cette configuration de chat.
- La mise à jour des autres chats ne change jamais leur persona, leurs lorebooks ni leur arrière-plan.

Une configuration de chat ne remplace pas le contenu qui appartient au chat : personnages, sprites, résumé, tags, prompt de scène et **Notes de l'auteur**. Il ne contient pas non plus d'historique de conversation ni d'état en cours, comme les variables de macro, les personnages que tu as désactivés ou un salon multijoueur. Une configuration de chat enregistrée dans une version antérieure peut encore contenir des **Notes de l'auteur**, mais l'appliquer conserve celles du chat.

### Ce que copie Save and update

**Save and update** copie ces éléments dans les autres chats :

- Les options de génération et de contexte.
- Les options de chat de groupe.
- Les interrupteurs des fonctionnalités et des commandes.
- Les agents et leurs options.
- Les réglages de mémoire et de résumé.
- La traduction.
- La disposition des fenêtres.
- Les choix de variables de preset, uniquement dans les chats qui utilisent le même preset de prompt que la configuration de chat.

Chaque chat conserve ses propres éléments :

- Sa connexion, son preset de prompt et son prompt personnalisé.
- Son histoire et ses personnages.
- Ses lorebooks et son arrière-plan.
- Ses **Notes de l'auteur** et sa progression.
- Le choix des commandes Roleplay que seul son narrateur peut utiliser.
- Le choix d'autoriser ou non Noodle à utiliser ses messages.

Paramètres avancés et la description automatique des images (activée ou non, et la connexion qui décrit les images) ne changent que dans les chats qui utilisent la connexion de la configuration de chat, car ils sont définis pour cette connexion. Les emplois du temps des personnages ne changent que s'ils ont été activés ou désactivés dans le chat depuis lequel tu enregistres. Knowledge Retrieval, Knowledge Router, Lorebook Keeper et Expression Engine restent activés ou désactivés comme avant dans chaque chat, avec les mêmes modèles de prompt. Chaque chat conserve ses propres choix de sources, de lorebook ou de sprites pour ces agents.

## Guides associés

- [Vue d'ensemble des réglages du chat](chat-settings.md) : les réglages qu'un profil enregistre.
- [Éditeur de presets et gestionnaire de prompts](../prompts/presets.md) : les presets de prompt qu'un profil peut inclure.
- [Fenêtres, panneaux et dispositions](windows-and-layouts.md) : la disposition des fenêtres qu'un profil peut enregistrer.
- [Gérer ta liste de chats](managing-chats.md#applying-a-chat-setup-to-several-chats) : appliquer un profil à plusieurs chats.
