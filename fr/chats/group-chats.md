# Chats de groupe et conversations de groupe

Un chat de groupe, c'est n'importe quel chat Conversation ou Roleplay avec deux personnages ou plus. Ce guide montre comment en créer un, gérer ses membres et choisir qui parle. Game Mode a son propre système d'équipe, qui n'est pas traité ici.

Il n'y a pas de bouton "chat de groupe" à part. Un chat devient un chat de groupe quand tu ajoutes un deuxième personnage. Un chat de groupe n'est ni un **Folder** (dossier : une liste enregistrée de personnages que tu peux réutiliser) ni une **Chat Branch** (branche de chat : une version alternative d'un même chat).

## Créer un chat de groupe

1. Démarre un nouveau chat dans le mode voulu : **Conversation** ou **Roleplay** sur l'écran d'accueil, ou **Nouveau** dans la liste **Chats**.
2. La page de configuration s'ouvre. Sous **Qui**, ouvre le champ des personnages (**Messagerie** en Conversation, **Personnages** en Roleplay), lance une recherche et clique sur un personnage pour l'ajouter.
3. Ajoute un deuxième personnage de la même façon, puis clique sur **Terminé**.
4. Clique sur **Démarrer** pour ouvrir le chat.

L'intitulé au-dessus du sélecteur change. En Conversation, il affiche **Group Chat** (chat de groupe) et le nombre de membres. En Roleplay, il affiche **Characters** (personnages) et ce nombre. Si tu ne renommes pas le chat, Marinara le nomme d'après les personnages, par exemple "Alice, Bob, Carol".

Le nombre de personnages n'a pas de limite fixe. Plus il y a de personnages, plus le prompt – le texte que Marinara envoie à l'IA – est long et plus chaque réponse coûte cher : n'ajoute donc que les personnages dont la scène a besoin.

Pour ajouter tout un dossier d'un coup, ouvre **Ajouter depuis un dossier** à la même étape, choisis un dossier et clique sur **Ajouter**. Les personnages déjà présents dans le chat sont ignorés. Ce contrôle n'apparaît que si tu as au moins un dossier. Voir [Organiser ta bibliothèque de personnages](../characters/library-organization.md). La ligne **Ajouter un personnage aléatoire** ajoute au hasard un personnage qui n'est pas encore dans le chat.

## Gérer les membres

Ouvre **Réglages du chat** et repère la section **Personnages**. Elle n'existe pas en Game Mode. Chaque ligne de membre comporte un avatar, un nom, une poignée de déplacement, une icône d'œil et une icône de corbeille.

| Pour faire ceci | Fais cela |
| --- | --- |
| Ajouter un personnage | Clique sur **Ajouter un personnage** et lance une recherche. |
| Ajouter un dossier | Clique sur **Ajouter un personnage**, puis sur **Add all** (tout ajouter) sur la ligne du dossier. |
| En modifier plusieurs d'un coup | Clique sur **Ajouter un personnage**. Les membres déjà présents dans le chat sont cochés. Clique sur un nom pour l'ajouter ou le retirer. |
| Ouvrir la fiche complète d'un membre | Clique sur le nom du membre (**Ouvrir la fiche de personnage**, ouvrir la fiche de personnage). Le panneau **Réglages du chat** se ferme et la fiche s'ouvre. |
| Retirer un personnage | Clique sur l'icône de corbeille (**Remove from chat**, retirer du chat). |
| Réordonner | Fais glisser la poignée (**Drag to reorder**, glisser pour réordonner). Avec l'ordre **Sequential** (séquentiel), les personnages répondent dans cet ordre. |
| Mettre en pause un moment | Clique sur l'œil (**Disable in chat**, désactiver dans le chat). Clique à nouveau pour le réactiver (**Enable in chat**, activer dans le chat). |

Un personnage désactivé reste dans la liste, mais il est écarté de toutes les réponses. Sa fiche de personnage n'est pas envoyée au modèle et il ne peut pas être choisi pour parler. Si tu désactives tous les personnages, Marinara les considère tous comme actifs pour qu'une réponse ne soit jamais vide. Ce choix est enregistré chat par chat et ne change rien ailleurs. Dans un groupe Roleplay en mode Merged, [Automate active characters](#automate-active-characters-merged-only) peut le régler à ta place.

## Choisir qui parle

Ouvre **Réglages du chat → Chat de groupe**. La section n'apparaît que si le chat compte deux personnages ou plus. Les deux modes utilisent le même interrupteur **Mode**.

- Une seule réponse fait parler tous les personnages. C'est **Merged (Narrator)** (fusionné, avec narrateur) en Roleplay et **Grouped** (groupé) en Conversation. C'est la valeur par défaut. En Roleplay, le narrateur est une voix qui décrit la scène, et il fait partie de la même réponse.
- **Individual** (individuel) donne à chaque personnage sa propre réponse.

Changer de mode ne modifie que les réponses écrites ensuite. Une réponse écrite par le **Narrateur** conserve cette étiquette et ses avatars, et une réponse écrite par un personnage conserve le nom de ce personnage. Ajouter un personnage à un chat à deux fonctionne de la même façon : les réponses précédentes conservent le nom de leur personnage, et une salutation ajoutée avec **Choisir une salutation** est présentée comme celle de ce personnage.

En Conversation, passer à **Individual** affiche un avertissement, **Individual replies can use many tokens**. Chaque personnage qui répond utilise une requête distincte au modèle, et les grands groupes avec Messages autonomes consomment vite des tokens.

### Automate active characters (Roleplay, Merged uniquement)

Ce réglage active et désactive les personnages à ta place dans un grand casting. Voir [Automate active characters](#automate-active-characters-merged-only) à la fin de ce guide.

### Dialogues colorés (Roleplay, Merged uniquement)

Le réglage **Dialogues colorés** est désactivé par défaut. Une fois activé, les répliques de chaque personnage utilisent ses propres couleurs, définies dans l'onglet **Couleurs** du Character Editor (l'éditeur de personnage). Dans un groupe Conversation, les répliques sont colorées automatiquement selon l'intervenant et il n'y a pas d'interrupteur.

### Ordre des réponses (Individual uniquement)

Quand **Mode** est réglé sur **Individuel**, le réglage **Ordre des réponses** apparaît. **Séquentiel** est la valeur par défaut.

| Ordre | Ce qui se passe |
| --- | --- |
| **Sequential** | Les personnages répondent à tour de rôle, dans l'ordre de la liste **Characters**. En Conversation, les personnages hors ligne sont ignorés. |
| **Smart** | Un court appel caché au modèle choisit qui répond ensuite, en général un seul personnage. Une mention `@Alice` dans ton message prend le pas sur ce choix. En Conversation, il s'appuie sur la conversation, le statut d'emploi du temps et le niveau de bavardage. |
| **Manual** | Personne ne répond de lui-même. En Roleplay, utilise le sélecteur **Trigger Response** (déclencher une réponse). En Conversation, mentionne un ou plusieurs personnages avec `@mention` ou utilise le sélecteur. |

Avec l'ordre **Smart** (intelligent), le modèle peut mettre plusieurs personnages en file d'attente. Seul le premier répond tout de suite. Utilise le sélecteur **Trigger Response**, ou envoie un message vide, pour générer le personnage suivant de la file.

Si tu as choisi un [Decision model](../connections/decision-models.md) (modèle de décision), tu peux activer **Also use it to pick who speaks in Smart response order** (l'utiliser aussi pour choisir qui parle dans l'ordre Smart) juste en dessous. L'ordre Smart demande alors un score oui/non pour chaque candidat.

- Les questions partagent les cinq derniers messages et une liste indiquant, pour chaque candidat, son nom, son statut, son activité, son niveau de bavardage et un court extrait de sa personnalité. Un service hébergé reçoit aussi cette liste. Voir [Ce que voit le modèle](../connections/decision-models.md#what-the-model-sees).
- La vitesse et le coût dépendent du modèle et du nombre de candidats.
- En Roleplay, Marinara choisit l'intervenant le plus probable. En Conversation, tous ceux qui ont une raison de répondre le font, les plus probables d'abord. Le personnage qui vient de parler attend si quelqu'un d'autre a une raison de répondre.
- Si le Decision model ne donne aucune réponse, l'ordre Smart fait son appel habituel au modèle.

En Roleplay, en mode **Individual** avec l'ordre **Smart** ou **Manual** (manuel), la première option du sélecteur est **Smart**, signalée par une icône de personnes. Elle demande au modèle de choisir le prochain intervenant pour cette seule réponse. Ton ordre enregistré reste inchangé.

### Déclencher une réponse à la main

Utilise le sélecteur **Déclencher une réponse** pour choisir un intervenant. C'est un bouton à côté de **Envoyer**, avec l'étiquette **Déclencher la réponse d'un personnage**, sur ordinateur comme sur téléphone. Pour nommer un intervenant par écrit, tape `@` suivi du nom du personnage. Une liste d'autocomplétion apparaît.

### Autres réglages Individual

- **Ajouter le tour au prompt** est activé par défaut. Ce réglage ajoute une courte instruction qui nomme le personnage devant répondre.
- **Préfixer l'historique par les noms** (Roleplay uniquement) est désactivé par défaut. Ce réglage change la façon dont les anciens messages sont étiquetés avec les noms des intervenants. Laisse-le désactivé, sauf si un personnage confond sans cesse qui a dit quoi.
- **Résumés publics des autres** (Roleplay uniquement) est désactivé par défaut. Chaque personnage ne reçoit que sa propre fiche et ne connaît donc les autres qu'à travers le chat. Active ce réglage pour ajouter le texte **Résumé public** des autres personnages actifs au tour de chaque personnage : ce que toute personne présente dans la scène pourrait savoir d'eux, sans leurs secrets. Les personnages dont le résumé public est vide et les personnages inactifs sont exclus. Ils se placent juste après le premier message système, sauf si ton preset contient un marqueur **Résumés publics des autres**, qui les place à son emplacement. Pour en écrire un, voir [Onglet Fiche](../characters/creating-and-editing-characters.md#card). Pour le marqueur, voir [Presets de prompt](../prompts/presets.md).

En mode Roleplay Individual, le tour de chaque personnage envoie uniquement sa propre fiche, avec son exemple de dialogue, son prompt en profondeur et ses consignes après l'historique. Les entrées de lorebook qui s'appliquent à ce personnage, la note de l'auteur et les sections du preset restent entières, même quand elles décrivent un autre personnage : utilise-les donc pour ce que tous les personnages doivent savoir. Pour donner aux personnages la fiche d'un autre membre, place la macro d'identifiant de cette fiche dans une section du preset. Il faut pour cela un chat avec un preset de prompt. Voir [Faire référence à une autre fiche par son identifiant](../prompts/macros.md#reference-another-card-by-its-id).

En mode Conversation Individual, chaque tour laisse aussi de côté le texte marqué comme appartenant à un autre personnage, par exemple une entrée de lorebook entourée de balises `<Bob>`, ainsi que les copies du texte de la fiche d'un autre personnage.

### Remplacement du scénario (Roleplay)

**Remplacement du scénario** donne un scénario commun à tout le groupe. Le texte du champ remplace dans le prompt le scénario propre à chaque personnage. Un champ vide laisse chaque scénario tel quel. Il n'y a pas d'interrupteur. Pour éditer dans une fenêtre plus grande, clique sur l'icône d'agrandissement (**Agrandir l'éditeur**, agrandir l'éditeur) : l'éditeur qui s'ouvre s'intitule **Remplacement du scénario de groupe**. Ce texte reste attaché à un seul chat et n'est pas repris dans les configurations de chat.

### Échanges entre personnages (Conversation)

Active **Échanges entre personnages** dans **Réglages du chat → Messages autonomes** pour laisser les personnages se parler entre eux, pas seulement à toi. L'option est désactivée par défaut et n'apparaît que dans un chat de groupe. Elle fonctionne avec ou sans emplois du temps des personnages.

- **Après ton message.** Dans un chat **Individuel**, une fois que les personnages t'ont répondu, un autre répond au dernier après une courte pause. Plus un personnage est bavard, plus il a de chances de répondre. Jusqu'à deux autres réponses peuvent suivre, chacune selon le degré de bavardage du personnage qui répond. Envoyer un nouveau message ou appuyer sur **Arrêter** y met fin. Cela fonctionne que les **Messages autonomes** soient activés ou non, uniquement dans le chat ouvert, et ne compte pas dans la limite quotidienne de messages. Dans un chat **Groupé**, les personnages se parlent déjà dans une seule réponse.
- **De leur propre initiative.** Seulement si les **Messages autonomes** sont aussi activés. Une fois le chat silencieux pendant le délai de prise de nouvelles d'un personnage, celui-ci peut lancer une conversation avec les autres. Les personnages plus bavards le font plus souvent. Un personnage hors ligne, occupé, en pause dans le groupe ou dans une scène n'y participe pas. Les personnages ne commencent qu'après que tu as écrit une première fois dans le chat.
- **Comment cela se présente.** Dans un chat **Groupé**, le personnage qui commence et les autres parlent dans une seule réponse. Dans un chat **Individuel**, les autres répondent un par un, jusqu'à trois réponses par échange. Après une prise de nouvelles, les autres peuvent encore y répondre de la même façon.
- **Quand les échanges s'arrêtent.** Après deux échanges que tu n'as pas vus, les personnages attendent que tu ouvres le chat. Après six échanges depuis ton dernier message, ils attendent que tu écrives quelque chose, que tu les aies lus ou non. Chaque échange sans réponse de ta part allonge aussi un peu l'attente avant le suivant.
- **Limites.** Les échanges spontanés et les réponses à une prise de nouvelles partagent la limite quotidienne de messages des messages autonomes. Dans un groupe **Individuel**, les échanges et les réponses déclenchées par une `@mention` n'utilisent jamais la dernière prise de nouvelles du groupe pour la journée.
- **Où cela fonctionne.** Les échanges spontanés fonctionnent tant que Marinara est ouvert, dans ce chat ou en arrière-plan, et sur le serveur quand aucun navigateur n'a Marinara ouvert.
- **Avec un Roleplay lié.** Quand le chat suit l'heure de son Roleplay, les personnages ne commencent pas d'échange pendant que tu joues à ce Roleplay.

## Réglages et valeurs par défaut

| Réglage | Emplacement | Par défaut |
| --- | --- | --- |
| **Mode** | Section Chat de groupe | **Merged (Narrator)** en Roleplay, **Grouped** en Conversation |
| **Dialogues colorés** | Roleplay, Merged | Désactivé |
| **Automate active characters** | Roleplay, Merged | Désactivé |
| **Ordre des réponses** | Individual | Sequential |
| **Ajouter le tour au prompt** | Individual | Activé |
| **Préfixer l'historique par les noms** | Roleplay, Individual | Désactivé |
| **Résumés publics des autres** | Roleplay, Individual | Désactivé |
| **Remplacement du scénario** | Roleplay | Vide |
| **Échanges entre personnages** | Conversation, Messages autonomes | Désactivé |

Les configurations de chat enregistrent ces réglages, sauf **Remplacement du scénario** et les épingles d'automatisation. Voir [Configurations de chat](settings-profiles.md).

## Référence

### Automate active characters (Merged uniquement)

En mode Merged, la fiche de chaque personnage actif figure dans le prompt à chaque réponse. En Roleplay, **Automate active characters** (automatiser les personnages actifs) peut activer et désactiver les fiches à ta place, pour qu'un grand casting ne remplisse pas le contexte. Le réglage propose trois options et il est sur **Off** (désactivé) par défaut.

| Option | Ce qu'elle fait |
| --- | --- |
| **Off** | Tu choisis qui est actif avec les icônes d'œil. |
| **Decision model** | Avant chaque réponse, ton [Decision model](../connections/decision-models.md) répond à une question oui/non par personnage : ce personnage est-il dans la scène que la réponse prolonge, ou y entre-t-il ? Un personnage qui est seulement mentionné ou évoqué reste désactivé. |
| **Character Tracker** | Les personnages présents selon [Character Tracker](../agents/built-in-agents.md#character-tracker) dans la dernière réponse déterminent qui est actif. Cela ne demande aucun appel de modèle supplémentaire, mais il a un tour de retard : un personnage qui entre maintenant est activé pour la réponse suivante. |

Une indication sous le réglage te signale ce qui manque : aucun Decision model choisi, Character Tracker désactivé dans ce chat, ou un tracker exécuté manuellement, qui ne change la liste qu'après que tu l'as lancé.

- **Épingles.** Tant que l'automatisation est active, chaque ligne de personnage affiche une épingle à gauche de son œil. Clique dessus pour épingler le personnage tel qu'il est maintenant, activé ou désactivé : l'automatisation le laisse alors tranquille. Basculer un œil à la main épingle aussi ce personnage. Clique de nouveau sur une épingle pour la retirer. Passer l'automatisation sur **Off** retire toutes les épingles.
- **Le narrateur reste actif.** Le Narrator (narrateur) désigné n'est jamais désactivé.
- **Sans réponse, la liste reste.** En mode **Decision model**, si le modèle ne donne aucune réponse, la dernière scène de Character Tracker est utilisée quand il y en a une. Cela couvre aussi un modèle qui raisonne d'abord, sauf si **Also gate agents that run before the reply** (évaluer aussi les agents exécutés avant la réponse) est activé, ainsi qu'un casting trop grand pour l'entrée du Decision model. Si aucun des deux ne répond, la liste reste telle quelle.
- **Aucun personnage actif : résultat ignoré.** Un résultat qui désactiverait tout le monde n'est pas appliqué.
- **Un agent Character Activity prime.** Un chat avec un agent personnalisé qui utilise le type de résultat **Activité des personnages** laisse cet agent aux commandes.

Character Tracker écrit son propre nom pour chaque personnage. Marinara le relie à une fiche d'abord par l'identifiant de la fiche, puis par le nom, puis par les **Autres noms** de la section **Détails** de la fiche. Une liste du tracker qui ne nomme aucun des personnages du chat conserve la liste actuelle. L'automatisation s'exécute avant chaque réponse, chaque swipe et chaque régénération, et ignore **Continue** (continuer) et l'impersonation. Le réglage est enregistré dans les configurations de chat. Les épingles restent attachées à ce seul chat.
