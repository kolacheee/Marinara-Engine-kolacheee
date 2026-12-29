# Agents : des aides IA pour tes chats

Les agents sont de petites aides IA qui s'exécutent avant, pendant ou après la réponse principale de ton chat. L'un suit l'heure et la météo, un autre choisit l'expression d'un personnage, un autre encore dessine une image pour un moment important. Ce guide explique comment installer des agents, les activer dans un chat et vérifier qu'ils se sont exécutés.

## Ce que sont les agents

Les agents s'activent chat par chat, pas personnage par personnage. Deux chats avec le même personnage peuvent faire tourner des agents différents.

Une installation neuve ne contient aucun agent optionnel. Installe-les depuis **Library → Agents** (Bibliothèque → Agents), la boutique des packages officiels installables en un clic. Dans Réglages du chat et la disposition classique, le bouton **Parcourir les agents** l'ouvre sous le titre **Agents**. Leur code source et le catalogue sont publics sur [Pasta-Devs/Marinara-Agents](https://github.com/Pasta-Devs/Marinara-Agents). Installe-les depuis cette page, pour que Marinara puisse vérifier la compatibilité, les permissions et les empreintes des fichiers. Pour savoir ce que fait chaque agent, voir la [Référence des agents téléchargeables](built-in-agents.md). Pour créer les tiens, voir [Créer des agents personnalisés](custom-agents.md).

## Ajouter un agent à un chat

Avant de commencer : installe d'abord l'agent. Ouvre **Library → Agents**, trouve l'agent dans l'onglet **Tous** et clique sur **Get** (obtenir). Voir [Installer et mettre à jour des agents](#install-and-update-agents).

1. Ouvre le chat.
2. Ouvre **Réglages du chat** et repère la section **Agents**.
3. Active **Activer les agents**. C'est l'interrupteur principal : quand il est désactivé, aucun agent ne s'exécute dans ce chat.
4. Clique sur **Ajouter un agent**, ouvre le groupe de l'agent (comme **Aide à l'écriture** ou **Images et son**, les mêmes sections que sur la page Agents) et choisis-le.

Les agents ajoutés apparaissent comme actifs, chacun avec un petit bouton de suppression. Tu peux ajouter ou retirer des agents à tout moment.

> **Remarque :** chaque mode de chat n'affiche que les agents qui fonctionnent dans ce mode. En mode Conversation, les jeux installés apparaissent dans le sélecteur de jeux et **Calls** ajoute des commandes à la barre d'outils. En Game Mode, choisis les agents à la création de la partie, ou ajoute-les plus tard.

Si un agent ne s'est pas exécuté, vérifie que **Activer les agents** est activé, que l'agent est actif dans ce chat et que son mode correspond à ton chat.

### Autres commandes de la section Agents

Ces contrôles sont dans la même section **Agents**. La carte de réglages d'un agent, comme **Contrôle des trackers** ou **Illustrator**, est d'abord repliée sur une ligne : son nom et son rôle. Clique dessus pour l'ouvrir. Une seule carte reste ouverte à la fois : en ouvrir une autre replie la première, et les groupes pour ajouter des agents restent visibles. Chaque chat mémorise la carte que tu as laissée ouverte.

- **Menus des agents** (Roleplay uniquement) : clique sur le nom d'un agent pour ouvrir sa carte de réglages et y accéder.
- **Contrôle des trackers** (Roleplay uniquement) : une carte repliée contenant les options des trackers ci-dessous.
- **Agent Suite** : ouvre une visionneuse où tu lis et modifies ce que les agents ont enregistré pour ce chat.
- **Examiner les sorties des agents** : les modifications de lorebook, de résumé et de fiche de personnage attendent alors ton accord. En Roleplay, cet interrupteur se trouve dans **Contrôle des trackers**. Voir [Approbations d'agents et Agent Suite](approvals-and-agent-suite.md).

Options de **Contrôle des trackers** :

- **Attach chat summaries** (joindre les résumés du chat) : désactivé par défaut. Joint les résumés de chat enregistrés aux requêtes des agents, y compris lors des relances. Il ne retire pas les résumés de la réponse principale et n'arrête pas leur génération. Les agents qui ont un accès complet au prompt principal peuvent toujours y lire les résumés.
- **Joindre les lorebooks aux trackers** : les trackers reçoivent aussi les entrées de lorebook utilisées pour la réponse principale. Ce réglage s'affiche dès que le chat compte un tracker.
- **Individual tracker schedule** (planification individuelle des trackers) : empêche un tracker de s'exécuter après chaque réponse. Tu le lances alors à la main depuis le HUD (le bandeau d'état affiché par-dessus l'écran en Roleplay).

### Donner un lorebook de référence à un agent

1. Dans **Réglages du chat**, ouvre **Agents**, puis les réglages de l'agent.
2. Active **Attach lorebook for the specific agent** (joindre un lorebook à cet agent). Il est désactivé au départ.
3. Choisis un livre dans **Reference lorebook** (lorebook de référence).

Le choix appartient à cet agent dans ce chat. Les entrées correspondantes suivent les règles habituelles de déclenchement des lorebooks et vont à cet agent, y compris lors des relances manuelles. Ce réglage n'ajoute pas le livre à la réponse principale ni aux autres agents, mais les agents qui s'exécutent ensemble peuvent aussi voir les mêmes entrées. Un livre supprimé ou indisponible ne fournit rien.

<a id="when-agents-run"></a>

## Quand les agents s'exécutent

Chaque agent s'exécute à un moment précis autour de la réponse, appelé sa **phase du pipeline**. Chaque agent intégré a une valeur par défaut. Tu peux la changer dans l'éditeur d'agent.

| Phase | Quand elle a lieu | Exemples |
| --- | --- | --- |
| **Pre-generation** | Avant la réponse. L'agent peut ajouter du contexte au prompt. | Recherche de connaissances |
| **Parallel** | En même temps que la réponse. L'agent ne peut pas modifier la réponse. | Réactions du public en direct |
| **Post-Processing** | Après la réponse. L'agent peut lire la réponse, et les agents de réécriture peuvent la modifier. | La plupart des trackers, nettoyage du style, images |

Quand tu relances un agent sur une réponse antérieure, le moteur remonte depuis les [variables du chat](../prompts/macros.md#chat-variables) enregistrées, en utilisant les changements consignés avec chaque réponse. Une modification manuelle dans les paramètres du chat ne correspond à aucune réponse et peut donc rester visible lors du nouvel essai.

<a id="tell-whether-an-agent-ran"></a>

## Savoir si un agent s'est exécuté

- Les trackers écrivent dans le HUD et dans les panneaux de tracker. Si l'heure, le lieu, l'humeur ou les caractéristiques ont changé, un tracker s'est exécuté.
- **Agent activity** (activité des agents), dans **Réglages du chat**, liste de courtes notes des agents. L'icône **Activité des agents** tourne pendant que les agents travaillent et affiche un point quand un agent échoue. Voir [Agent activity](../roleplay/getting-started.md#agent-activity).
- **Prose Guardian** et **Continuity Checker** modifient le texte de la réponse. Une réponse nettoyée ou corrigée montre qu'ils se sont exécutés.
- Pour une trace complète, active **Debug mode** (mode débogage) dans **Settings → Advanced → Troubleshooting** (Paramètres → Avancé → Résolution des problèmes). Le prompt et la réponse de chaque agent sont alors écrits dans la console du serveur, et les entrées de débogage des agents apparaissent aussi dans la console du navigateur. Les injections de prompt mises en cache s'affichent dans l'onglet **Injections** de la section **Agent activity**.

### Lire ce qu'un agent a pensé

Certains modèles réfléchissent avant de répondre. Leurs pensées montrent pourquoi un agent a pris sa décision, ce qui aide quand tu ajustes son prompt ou que tu lui choisis un modèle.

1. Active **Mode débogage** dans **Paramètres → Avancé → Résolution des problèmes**.
2. Envoie un message ou relance l'agent.
3. Ouvre l'onglet **Injections** de la section **Agent activity**.
4. Sous **Agent thoughts** (pensées des agents), clique sur un agent. S'il a fait plusieurs appels, chaque appel a son propre libellé.

Si la liste indique qu'un agent n'a pas envoyé de pensées, son modèle n'a pas réfléchi ou n'a pas transmis ses pensées. La plupart des agents ne réfléchissent que si le compte qu'ils utilisent a un niveau de **Reasoning Effort** (effort de raisonnement). Voir [Paramètres des agents](../prompts/generation-parameters.md#parameters-for-agents).

Marinara affiche les 20 000 derniers caractères des pensées de chaque appel et ne les enregistre pas avec le chat. Elles disparaissent quand la réponse suivante commence, quand tu utilises **Clear all** (tout effacer), quand tu ouvres un autre chat et quand tu recharges la page. La console du serveur les affiche aussi.

## Voir quel modèle chaque agent utilise

Dans la nouvelle disposition, ouvre un agent depuis **Bibliothèque → Agents**. Le champ **Modèle de remplacement** dans son éditeur affiche le modèle propre à l'agent. Si tu le laisses vide, l'agent utilise le modèle chargé de la tâche **Agents** (**Bibliothèque → Connexions → Tâches ›**), ou celui du chat. La liste **Agents** elle-même n'affiche pas les modèles.

Le panneau **Agents** de la disposition classique affiche le modèle sur la ligne de chaque agent : tu peux donc les vérifier sans ouvrir leur éditeur. Quand un chat est ouvert, son groupe **Dans ce chat** affiche les agents de ce chat. Chaque ligne contient :

- Le tag avant le modèle indique d'où vient le modèle. **Remplacement** correspond à la **Connexion de remplacement** propre à l'agent. **Hérité** correspond au modèle chargé de la tâche **Agents** dans **Connexions**, ou au modèle du chat. **Remplacement du chat** correspond à un modèle choisi pour cet agent dans les réglages de ce chat.
- **En cas d'échec** indique le modèle configuré pour prendre le relais si le modèle de l'agent échoue, ou **aucun**. Il affiche ta configuration, qui peut différer du modèle ayant répondu la dernière fois.
- **Sortie maximale** indique le nombre maximal de tokens (de petits morceaux de texte) que l'agent peut écrire dans une réponse. Si le modèle en autorise moins, la ligne affiche cette limite inférieure à côté de la valeur que tu as définie. **Contexte** indique combien de messages récents du chat l'agent lit.
- **Modèle : sans objet** signale un agent dont le workflow ou le package choisit lui-même le modèle, comme **Gacha Forge**, ou un agent qui ne fait aucun appel de modèle, comme **3D Avatars**.
- Un avertissement **Ignoré** signifie que l'agent ne s'exécute pas tant que tu n'as pas corrigé son modèle.

Quand le modèle d'un agent échoue et que son modèle **En cas d'échec** prend le relais, une notification indique les agents, le modèle en échec avec son code d'erreur, et le modèle qui a pris le relais. **Corriger** ouvre **Connexions**. **Réglages de l'agent** ouvre l'agent. Si plusieurs agents partageaient la requête, **Panneau des agents** ouvre plutôt la liste.

## Surveiller le coût

Chaque agent ajoute ses propres instructions, et souvent son propre appel au modèle. Quand c'est possible, Marinara regroupe en un seul appel les agents qui partagent une connexion.

Au-dessus de la liste des agents, un indicateur estime les tokens (de petits morceaux de texte) et les appels supplémentaires par tour. Touche l'icône d'aide à côté pour plus de détails. Il passe à l'orange, avec une icône d'avertissement, quand la charge est lourde. Le coût réel est plus élevé que l'estimation, car chaque appel envoie aussi l'historique du chat et les détails des personnages.

Si l'avertissement s'affiche, retire les agents dont tu n'as pas besoin ou bascule certains d'entre eux sur une connexion moins chère ou locale. Un **Reasoning effort** (effort de raisonnement) enregistré sur une connexion s'applique aussi aux agents qui l'utilisent. Voir [Paramètres des agents](../prompts/generation-parameters.md#parameters-for-agents).

<a id="install-and-update-agents"></a>

## Installer et mettre à jour des agents

Ouvre **Library → Agents**. Cette page fonctionne sur ordinateur comme sur mobile.

- **Installed** (installés) liste tout ce que tu as, **Tous** tous les agents du catalogue, installés ou non, et **Updates** (mises à jour) les agents installés dont une version plus récente existe.
- **All sections** (toutes les sections) limite la liste à une section, comme **Apps** (applications), **Chat games** (jeux de chat), **Writing help** (aide à l'écriture) ou **Trackers**, tandis que **All modes** (tous les modes) la limite à un mode de chat. **Search agents** (rechercher des agents), le menu de tri et **List** (liste) / **Gallery** (galerie) fonctionnent sur toutes les listes.
- **Starter kits** (kits de démarrage) installe un ensemble prêt à l'emploi d'agents en une fois. **New agent** (nouvel agent) démarre un [agent personnalisé](custom-agents.md).
- Sélectionne un agent pour voir sa description, la taille du téléchargement, ses permissions, sa compatibilité et **Version history** (historique des versions). Clique sur **Get** pour l'installer. Le menu **⋯** propose **Uninstall** (désinstaller).
- Un agent conçu pour une version plus récente de Marinara affiche **Mise à jour de l'application nécessaire** au lieu de **Obtenir**. Mets l'application à jour, puis récupère-le. **Tout installer** l'ignore.
- Le menu **⋯** à côté du titre propose **Tout mettre à jour** (quand des mises à jour sont disponibles), **Tout installer**, **Sources personnalisées** (quand ton serveur les autorise, voir [Dépôts d'agents et extensions externes](agent-repositories.md)), **Actualiser le catalogue** et **Tout désinstaller**.

Le formulaire de nouveau chat et **Réglages du chat → Agents** regroupent les agents installés dans ces mêmes sections, avec en plus **Agents personnalisés** pour ceux que tu crées. Les **Applications** sont des packages avec leur propre onglet d'accueil, comme Noodle et Slurp. Tu les utilises seuls plutôt que de les ajouter à un chat.

Un package marqué **Rules** (règles) n'est pas un agent. Il ajoute un ensemble de règles de Game Mode, comme 5e (SRD 5.1), que tu choisis sous **Rules** à la création d'une partie. Voir [Jouer avec un ensemble de règles](../game/rulesets.md). Le package 5e est en aperçu : seul un Engine sur la branche `staging` le liste.

Désinstaller un package retire son code et ses réglages, mais garde les messages et l'historique de tes chats. Supprimer un agent personnalisé le supprime définitivement.

### Lire les guides d’un agent

Ouvre la page de l’agent dans **Bibliothèque → Agents** et clique sur **Lire le fonctionnement de cet agent**. Sa présentation s’ouvre dans la fenêtre de documentation. Tu peux aussi ouvrir la même fenêtre avec le bouton en forme de livre dans l'en-tête de la page d'un agent téléchargé. Choisis un sujet dans la liste pour en savoir plus. Sur téléphone, la flèche de retour ramène à la liste. Ferme la fenêtre pour revenir à la page de l’agent.

**Voir la source** ouvre le guide original. Certains agents n’ont encore qu’un bref résumé ou un lien externe pendant que leurs auteurs ajoutent des guides thématiques. Si un guide ne se charge pas, réessaie une fois en ligne. Les guides déjà ouverts peuvent rester disponibles jusqu’à sept jours ; une copie enregistrée peut être dépassée.

**Historique des versions** affiche les trois entrées les plus récentes. Clique sur **Afficher les anciennes versions** pour développer la liste ou **Afficher moins de versions** pour la raccourcir. La dernière version apparaît aussi sous **Nouveautés**.

### Mettre à jour des agents

Quand une version compatible plus récente d'un package installé existe, une fenêtre **Agent updates available** (mises à jour d'agents disponibles) s'ouvre. Elle liste chaque mise à jour avec sa version et indique si elle demande un redémarrage.

1. Décoche la case de chaque mise à jour que tu veux ignorer. Toutes les mises à jour sont sélectionnées au départ.
2. Lis **What's new** (nouveautés) si le package a publié des notes. **More** (plus) affiche une note longue en entier. Un point signale un changement que tu remarqueras.
3. Clique sur **Update all** (ou **Update 2 of 3** si tu en as décoché certaines). Chaque ligne affiche **Updated** ou **Failed**. Une ligne en échec affiche la raison et **Retry** (réessayer).
4. Si une mise à jour demande un redémarrage, clique sur **Restart now** (redémarrer maintenant), ou redémarre Marinara plus tard.

Clique sur **Not now** (pas maintenant) pour garder tes versions. Marinara ne te redemande rien pour une version que tu as ignorée. Tu peux mettre à jour depuis l'onglet **Updates** de **Library → Agents** à tout moment. Les packages installés continuent de fonctionner dans leur version actuelle, même quand le catalogue est inaccessible. **Voir sur la page Agents** ouvre la page de l'agent.

Les mises à jour ne concernent que les packages que tu as installés. Les packages sont stockés sur le serveur Marinara : les clients navigateur utilisent donc ce que le serveur a installé.

Quand tu passes à une nouvelle version depuis une version d'Engine qui intégrait ces fonctionnalités, Marinara télécharge une seule fois les packages correspondants et conserve les sélections de tes chats, tes réglages et ton historique. S'il n'arrive pas à joindre le catalogue, il réessaie au démarrage suivant.

## Guides associés

- [Référence des agents téléchargeables](built-in-agents.md)
- [Avatars 2D et 3D](avatars.md)
- [Créer des agents personnalisés](custom-agents.md)
- [Dépôts d'agents et extensions externes](agent-repositories.md)
- [Approbations d'agents et Agent Suite](approvals-and-agent-suite.md)
- [HUD et trackers en Roleplay](../roleplay/hud-and-trackers.md)
