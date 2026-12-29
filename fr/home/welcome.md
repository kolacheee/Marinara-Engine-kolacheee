# Démarrer avec Marinara Engine

Marinara Engine est une application pour discuter et faire du roleplay avec des personnages IA. Elle tourne sur ton propre ordinateur. Ce guide présente l'écran d'accueil et les étapes jusqu'à ton premier chat.

## Lancer ton premier chat

Avant de commencer : il te faut un service d'IA pour rédiger les réponses. La plupart des services te donnent une clé API (un code secret, un peu comme un mot de passe) à coller dans Marinara.

> **Est-ce gratuit ?** Marinara est gratuit. Le service d'IA ne l'est généralement pas : la plupart facturent ce que tu utilises. Pour commencer gratuitement, choisis **AI Horde** (sans inscription, mais les réponses peuvent attendre dans une file) ou un modèle gratuit sur **OpenRouter** (compte gratuit, nombre de requêtes par jour limité). Voir [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md).

1. Installe Marinara Engine et ouvre l'application dans ton navigateur. Choisis ta plateforme dans [Installation de Marinara Engine](../INSTALLATION.md).
2. Ajoute une connexion : une clé API pour un service d'IA. Voir [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md).
3. Choisis les modèles que la connexion doit utiliser. Le même guide explique comment.
4. Crée ou importe un personnage. Ouvre **Library → Characters** (Bibliothèque → Personnages) en cliquant sur **Library** en haut à droite, puis clique sur **New character** (nouveau personnage), ou sur **Import** (importer) pour récupérer une fiche depuis un fichier. Voir [Créer et modifier des personnages](../characters/creating-and-editing-characters.md).
5. Clique sur **Conversation**, **Roleplay** ou **Game Mode** sur l'accueil. Tu peux aussi ouvrir tes chats : clique sur **Bibliothèque** en haut à droite, choisis **Chats** en haut de la barre latérale, puis l'onglet **Conversation**, **Roleplay** ou **Game Mode**, et clique sur **Nouveau**.
6. La page de configuration s'ouvre dans le nouvel onglet. Choisis un personnage, puis clique sur **Démarrer**. En Roleplay, tu peux aussi choisir une **Classification du contenu** ; c'est facultatif.

Ce que tu vois : le nouveau chat s'ouvre, et tu peux écrire ton premier message.

Si tu n'as encore aucune connexion, Marinara ouvre d'abord la fenêtre d'ajout de connexion.

Marinara n'inclut pas d'IA en ligne. La plupart des gens se connectent à un service en ligne. Tu peux aussi télécharger **Sidecar**, le modèle intégré qui tourne sur l'ordinateur où Marinara s'exécute, sans clé API. Il convient aux petites tâches d'appoint comme les trackers, pas à tes chats. Voir [Configuration de Sidecar](../connections/local-model.md).

À la première ouverture, Marinara te demande ton âge et ta langue. Une courte visite guidée démarre ensuite. Voir [Le tutoriel de première ouverture](tutorial.md). Sa dernière carte propose l'[introduction au roleplay avec l'IA](tutorial.md#play-the-introduction-to-ai-roleplay), qui t'aide à créer ton premier personnage et ton premier chat. Tu peux aussi la commencer plus tard depuis **Découvrir l'application** sur l'accueil. Tu bloques sur une étape ? Demande à Professor Mari, l'assistante intégrée : [Professor Mari, ton assistante intégrée](professor-mari.md).

<a id="confirm-your-age-and-accept-the-terms"></a>

### Confirmer ton âge et accepter les conditions

Marinara Engine est réservé aux adultes. Avant toute autre chose, il te demande si tu as 18 ans ou plus et affiche les conditions d'utilisation. Une installation antérieure à cet écran le demande après sa mise à jour.

1. Sous **Are you 18 or older?** (as-tu 18 ans ou plus ?), clique sur **Yes** (oui). Marinara le demande une seule fois et plus jamais sur cette installation.
2. Lis les points principaux. Les liens ouvrent les conditions d'utilisation complètes (**Terms of use**) et la politique de confidentialité (**Privacy policy**).
3. Clique sur **Accept** (accepter). Si les conditions changent plus tard, Marinara peut te les montrer encore une fois.

Le serveur garde les deux réponses : tes autres navigateurs ne redemandent donc rien, sur aucun appareil. L'application de chaque téléphone le demande une fois de son côté. Sur un serveur utilisé par plusieurs personnes, une réponse vaut pour toutes.

**No** (non) ferme l'application de bureau et l'application Android. Un navigateur et un iPhone affichent à la place **Marinara Engine is for adults only** (Marinara Engine est réservé aux adultes), et tu fermes toi-même la page ou l'application. Si tu as cliqué sur **No** par erreur, ferme l'onglet du navigateur ou l'application, puis rouvre Marinara.

<a id="choose-your-language"></a>

### Choisir ta langue

Une nouvelle installation affiche ensuite les langues, chacune sous son propre nom. Si Marinara existe dans la langue de ton appareil, elle est déjà sélectionnée.

1. Choisis une langue.
2. Clique sur **Continue** (continuer). Toutes les langues sauf l'anglais se téléchargent une fois : cette étape demande donc une connexion Internet.

Si le téléchargement échoue, clique sur **Try again** (réessayer) ou sur **Continue in English** (continuer en anglais). Tu peux changer la langue plus tard dans **Paramètres → Général → Langue**.

<a id="finding-your-way-around"></a>

## Trouver ton chemin

Marinara a deux emplacements fixes, qui restent à leur place quel que soit le thème utilisé :

- **La barre supérieure.** À gauche, le logo de Marinara, qui te ramène à l'Accueil (il s'illumine quand tu le survoles), et un onglet pour chaque chat, personnage ou page que tu ouvres. À droite, le bouton **+** (Rechercher, ou <kbd>Ctrl</kbd>+<kbd>K</kbd>, <kbd>⌘</kbd>+<kbd>K</kbd> sur un Mac) trouve ou ouvre n'importe quoi : un chat, un personnage, un script regex, un arrière-plan, un réglage, un guide ou une question pour Professor Mari (voir [Recherche](search.md)). Ensuite, le bouton pancake 🥞 (**AIO**, abréviation de All-in-one) montre le prompt qu'un chat envoie (voir [AIO](../prompts/prompt-viewer.md)). Viennent ensuite **Documentation** pour ces guides, **Réglages du chat** quand un chat est ouvert, et **Bibliothèque**, qui ouvre la barre latérale sur sa vue Bibliothèque. Tant que la barre latérale est affichée, le bouton est allumé (y compris sur Chats) et la masque quand tu appuies de nouveau dessus. Pour ancrer la barre latérale à gauche, consulte **Côté de la bibliothèque** dans [Réglages d'apparence](../appearance/appearance-settings.md) ; **Bibliothèque** se déplace alors à gauche de la barre supérieure, à côté du logo.
- **La barre latérale** à droite, avec un sélecteur **Chats | Bibliothèque** en haut. **Chats** liste tes chats sous les onglets **Conversation**, **Roleplay** et **Game Mode** (voir [Gérer ta liste de chats](../chats/managing-chats.md)). **Bibliothèque** liste **Personnages**, **Personas**, **Lorebooks**, **Presets**, **Configurations de chat**, **Scripts regex**, **Connexions**, **Agents**, **Outils personnalisés** et **Ressources**, puis **Paramètres** et **Extensions**. Choisis-en un pour ouvrir sa page au milieu.

Pendant qu'Engine travaille sur quelque chose que tu ne regardes pas, une pastille **Au travail** apparaît dans la barre supérieure, à gauche de **+** (sur téléphone, un bouton rond avec un nombre). Clique dessus pour voir ce qui s'exécute et avec quel modèle :

- les images et vidéos en cours de création, y compris un ensemble complet de sprites (une ligne indique combien sont en cours et combien attendent leur tour)
- les extensions comme Noodle qui écrivent avec un modèle, par exemple lors d'une actualisation programmée du fil
- le modèle intégré occupé par une autre tâche que ta réponse, avec **Ta réponse attend cette tâche** quand une réponse attend derrière elle
- un personnage qui t'écrit de lui-même, et les jours passés d'un chat en cours de résumé
- la lecture d'images pour la recherche, la préparation des fichiers pour la recherche par page, la vectorisation des lorebooks et les mises à jour de la mémoire après une réponse
- les téléchargements de modèles, les sauvegardes automatiques, les installations d'extensions et les mises à jour de Marinara Engine

Les images et vidéos ont un bouton **Arrêter**, et la lecture d'images a **Pause**. Les lignes qui concernent un chat ont **Ouvrir**. Les tâches terminées en moins de deux secondes ne s'affichent jamais. La pastille disparaît quand plus rien ne s'exécute.

Sur un ordinateur, tu peux aussi afficher deux pages côte à côte. Voir [Vue partagée](tabs-and-drafts.md#split-view-two-pages-at-once).

Sur un téléphone ou une tablette, le logo en haut à gauche te ramène à l'Accueil, et **Bibliothèque** (le bouton en forme de pile) se trouve en haut à droite. Bibliothèque fait glisser la barre latérale par-dessus la page sur sa vue Bibliothèque, et la ferme quand tu touches de nouveau le bouton, y compris depuis **Chats** (avec **Côté de la bibliothèque** réglé sur **Gauche**, le bouton se trouve à côté du logo et la barre latérale glisse depuis la gauche), avec le même sélecteur **Chats | Bibliothèque** en haut ; sa vue Bibliothèque contient **Paramètres**, **Documentation** et **Tous les onglets** en bas. Touche le titre dans la barre supérieure pour effectuer une recherche, et le bouton numéroté pour voir tes onglets ouverts. Voir [Onglets, vue partagée et modifications non enregistrées](tabs-and-drafts.md) et [Gestes tactiles](../chats/messages.md#touch-gestures).

## L'écran d'accueil en un coup d'œil

L'accueil s'affiche quand aucun chat n'est ouvert. En haut se trouvent un message de bienvenue, le numéro de version et les boutons **Conversation**, **Roleplay** et **Game Mode**, qui lancent chacun un nouveau chat dans ce mode. Si aucun modèle n'est encore configuré, **Nouvelle connexion** ouvre la fenêtre **Nouvelle connexion**. **Professeure** ouvre Professor Mari dans son propre onglet, une application installée (comme Story Writer) ajoute aussi un bouton ici, et **Widgets** permet de choisir les cartes affichées en dessous.

**Panneau Continuer (écrans très larges).** Sur un écran d'environ 2560 pixels ou plus (mesurés sur la page elle-même : chaque côté d'une vue fractionnée compte donc séparément), les widgets gardent la largeur habituelle de l'accueil, chacun prenant la hauteur de son contenu, et un panneau **Continuer** se place juste à côté ; l'ensemble est centré sur la page. Le panneau contient les derniers échanges de ton dernier chat Conversation ou Roleplay, un champ de réponse qui envoie dans ce chat (clique sur **Envoyer** ou appuie sur <kbd>Ctrl</kbd>+<kbd>Enter</kbd>), **Ouvrir le chat**, **Ouvrir à côté** (ouvre le chat de l'autre côté d'une [vue fractionnée](tabs-and-drafts.md#split-view-two-pages-at-once)) et **Attend aussi ta réponse**, tes autres chats récents. **Masquer le panneau** le masque ; **Afficher le panneau**, à côté de **Widgets**, le réaffiche. En dessous de cette largeur, l'accueil ne change pas.

Dans la disposition classique (désactivée sous **Settings → Appearance → Theme → New layout** (Paramètres → Apparence → Thème → Nouvelle disposition)), l'accueil ressemble plutôt à un navigateur web, avec des onglets, une barre de recherche et des marque-pages pour **Discord**, **Support**, **Credits**, **Documentation**, **Tutorial**, **FAQ**, **Achievements** et **Widgets**.

<a id="choose-a-chat-mode"></a>

## Choisir un mode de chat

Tu choisis un mode quand tu lances un chat.

- **Conversation** : un simple chat avec l'IA, présenté comme une messagerie. Voir [Mode Conversation : premiers pas](../conversation/getting-started.md).
- **Roleplay** : une histoire avec un ou plusieurs personnages. L'application suit la scène, comme le lieu et l'heure. Voir [Mode Roleplay : premiers pas](../roleplay/getting-started.md).
- **Game** : un jeu solo. L'IA joue le Game Master (le maître du jeu), qui raconte l'histoire. Tu as des compagnons de route (ton équipe), des jets de dés, des cartes et des quêtes. Voir [Game Mode : premiers pas](../game/getting-started.md).

<a id="home-widgets"></a>

## Les widgets de l'accueil

Les widgets sont de petites cartes que tu peux afficher, masquer et déplacer.

1. Clique sur **Widgets** sur l'accueil. **Paramètres → Général → Accueil** s'ouvre. Les widgets y sont classés sous **Intégrés**, **Agents** et **Personnels**.
2. Active ou désactive l'interrupteur d'un widget pour l'afficher ou le masquer. Un widget que tu affiches de nouveau prend la première place libre de l'accueil.
3. Pour déplacer un widget, fais glisser la poignée dans son coin supérieur droit sur l'accueil. Sur ordinateur, la poignée apparaît quand tu pointes sur le widget.

Ta disposition est enregistrée dans ce navigateur. Les widgets personnels ont aussi des boutons pour les modifier ou les supprimer. Dans la disposition classique, **Habillage du navigateur**, en bas de la fenêtre Widgets, a un interrupteur : **Afficher la barre d'URL** affiche ou masque la barre de recherche de l'accueil sur ordinateur.

Professor Mari peut te créer un widget personnel si tu le lui demandes. Les agents installés peuvent aussi ajouter des widgets.

## Référence : les widgets intégrés

Chaque widget a un seul nom : le titre de sa carte sur l'accueil, qui est aussi celui de son interrupteur dans **Paramètres → Général → Accueil**. La petite ligne au-dessus du titre d'une carte sert seulement à donner le ton.

| Widget | Ce qu'il fait | Affiché au départ |
| --- | --- | --- |
| **Professor Mari** | **Demander à Professor Mari** ouvre son chat. | Oui |
| **Chats récents** | Tes derniers chats. Clique sur l'un d'eux pour le rouvrir. Quand il est vide : **Tes chats apparaîtront ici**. | Oui |
| **À essayer ensuite** | Les trois prochaines petites choses à essayer, une fonctionnalité à la fois. Quand tu les as toutes essayées ou que tu désactives les conseils, le widget affiche à la place **Documentation**, **Relancer la visite d'accueil** et **Lire la FAQ**. Voir [À essayer](#things-to-try). | Oui |
| **Nouveautés** | La version que tu utilises, **Voir les nouveautés** et **Lire les notes de version**. | Oui |
| **Autour de la table** | Des liens vers **Discord**, **Soutenir** et **Crédits**. | Oui |
| **Bibliothèque de personnages** | Une nouvelle sélection de tes personnages chaque jour. | Non |
| **Agents à essayer** | Les agents que tu n'as pas installés. **Parcourir les agents** ouvre le catalogue. | Non |
| **Personnage du jour** | Un personnage de ta bibliothèque, avec **Lancer un chat** et **Voir le personnage**. | Non |
| **En ce moment** | La date et l'heure du jour. | Non |
| **Succès** | Tes derniers succès et ceux qui sont les plus proches. Le réglage Succès doit être activé. | Non |

<a id="things-to-try"></a>

## À essayer

Le widget **À essayer ensuite** te propose les trois prochaines fonctionnalités à essayer. Chaque tâche s'appuie sur la précédente : une image de galerie devient un sticker, puis tu envoies ce sticker dans un chat.

Il commence par le parcours **Les bases : commence ici**, les premières choses dont un nouvel utilisateur a besoin : ajouter un modèle d'IA avec **Nouvelle connexion**, trouver un personnage (en ligne ou en important un fichier de fiche), créer un persona, démarrer un chat Conversation et un chat Roleplay, passer à un autre swipe, modifier un message et trouver des éléments avec la recherche. Si tu viens de SillyTavern ou de Character.AI, **Tu viens de SillyTavern ou de Character.AI ? Apporte tes données** apparaît dès le départ ; c'est facultatif, alors passe cette tâche si elle ne te concerne pas. Une fois que tu as créé ton propre personnage, **Trouver un personnage** n'est plus proposé, et une fois que tu discutes, l'import SillyTavern non plus ; les deux restent dans **Tout voir**. Démarrer un Game ouvre le parcours **Game Mode**, et l'ajout de widgets à l'accueil et l'enregistrement d'une disposition de Réglages du chat se trouvent dans **Ton espace de travail**.

- Clique sur une tâche pour ouvrir l'endroit correspondant dans l'application. Une tâche de recherche ouvre la recherche, une tâche de démarrage ouvre la configuration de ce chat, et la tâche des widgets entoure le bouton **Widgets**. Si une tâche n'a pas d'endroit dédié, son guide s'ouvre à la section qui l'explique ; sur téléphone ou tablette, les tâches de balayage et de modification ouvrent les gestes tactiles.
- Clique sur la coche pour la marquer comme terminée, ou sur la croix pour la passer. Une tâche passée ne réapparaît jamais.
- La plupart des tâches se cochent toutes seules quand Marinara voit que tu les as faites, par exemple un chat dans ce mode un swipe ou une modification, ou une étiquette de sticker. Coche les autres toi-même.
- **Tout voir**, au pied de la carte, liste toutes les tâches par parcours, avec **Me montrer**. Tant que le parcours Les bases n'est pas terminé, son bouton ne compte que Les bases, par exemple **Tout voir (3/10 pour commencer)**. Les tâches d'un parcours apparaissent quand celles dont elles dépendent sont terminées. Les parcours sous **Uniquement dans cette disposition** couvrent les fonctionnalités de la nouvelle disposition. Une tâche réservée au téléphone, comme balayer la barre supérieure, n'apparaît que sur téléphone ou tablette. À essayer couvre les fonctions principales ; la documentation couvre le reste.
- Terminer un parcours débloque son succès **Explorateur**. Les tâches facultatives ne sont pas nécessaires pour cela.

Le widget suit le réglage **Conseils sur les fonctionnalités** dans **Paramètres > Général > Confirmations et aide**. Quand les conseils sont désactivés, il affiche les liens vers les guides. La progression est enregistrée dans ce navigateur.

### Les bases de l'IA et Pour aller plus loin

**Tout voir** propose deux onglets supplémentaires :

- **Les bases de l'IA** : une courte visite pour ceux qui découvrent l'IA. Elle explique ce qu'est un modèle, les types utilisés par Marinara, les tokens et le contexte, les personnages, les personas et les lorebooks, et t'aide à configurer un modèle si tu le souhaites (tu peux passer cette étape). Elle se termine avec Professor Mari. Elle est proposée sur la dernière carte du tutoriel d'accueil. Si tu passes le tutoriel, une petite fenêtre te la propose une fois plus tard, après la configuration de ton premier modèle Principal. Voir [Les bases de l'IA](ai-basics.md).
- **Pour aller plus loin** : des réglages dont le choix n'est pas évident et des fonctions peu connues, comme le CSS dans les **Notes du créateur** d'une fiche. Les groupes que tu utilises le plus sont présentés en premier. Seul **Compris** sur la carte d'un guide approfondi le coche ; une ligne n'a pas de case à cocher propre.

Chaque étape ouvre son guide au passage utile, mis en évidence, avec une carte en dessous qui l'explique simplement. Clique sur **Compris** pour la cocher ; dans Les bases de l'IA, cela ouvre l'étape suivante. Une fois le parcours Essentiel terminé, la dernière ligne du widget te propose un guide approfondi. Terminer Les bases de l'IA ou un groupe de guides approfondis débloque un succès **Explorateur** ; terminer tous les guides approfondis en débloque un de plus. La fenêtre qui propose la visite respecte elle aussi le réglage **Conseils sur les fonctionnalités**.

## Où trouver de l'aide

- Pose tes questions à Professor Mari sur l'écran d'accueil.
- Ouvre **Tout voir** dans le widget **À essayer ensuite**, puis **Lire la FAQ**, pour des réponses rapides.
- Clique sur **Docs** dans la barre supérieure pour ouvrir les guides intégrés.
- Clique sur **Discord** dans le widget **Community** pour rejoindre la communauté, ou sur **Support** pour soutenir le projet.

Si quelque chose est cassé, voir [Résoudre les problèmes de Marinara Engine](../TROUBLESHOOTING.md).

## Guides associés

- [Installation de Marinara Engine](../INSTALLATION.md)
- [Se connecter à un fournisseur d'IA](../connections/connecting-to-a-provider.md)
- [Créer et modifier des personnages](../characters/creating-and-editing-characters.md)
- [Le tutoriel de première ouverture](tutorial.md)
- [Onglets, vue partagée et modifications non enregistrées](tabs-and-drafts.md)
- [Professor Mari, ton assistante intégrée](professor-mari.md)
