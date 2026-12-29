# Eine Conversation mit einem Roleplay oder Game verknüpfen

Verknüpfe einen Conversation-Chat mit einem Roleplay- oder Game-Chat, damit beide denselben Kontext teilen. Bei einem Roleplay wählst du, was die Conversation ist: ein Ort, um außerhalb der Rolle (Out of Character, OOC) über die Geschichte zu sprechen, oder deine Textnachrichten mit den Charakteren darin.

Der Abschnitt **Verknüpfte Chats** in den **Chat-Einstellungen** enthält zwei verschiedene Funktionen. Eine **Verknüpfte Chats**-Verknüpfung gilt eins zu eins, und du richtest sie von Hand ein. **Cross-chat awareness** (chatübergreifendes Erinnern) braucht keine Verknüpfung: Es lässt einen Charakter sich an seine anderen Conversation-Chats erinnern. Siehe [Cross-Chat Awareness](#cross-chat-awareness).

## So funktioniert eine Verknüpfung

Eine Verknüpfung koppelt eine Conversation an einen Roleplay- oder Game-Chat. Jeder Chat kann immer nur eine Verknüpfung haben.

- Die Conversation liest in jedem Zug automatisch die letzten Nachrichten des verknüpften Story-Chats, dazu seine aktuelle Szene aus dem World-State-Tracker (Ort, Uhrzeit, Datum, Wetter). Bei einem Roleplay teilt [Details zur Story](#story-details) auch Angaben über die Charaktere. Dort kannst du sowohl die Szene als auch die Charakterangaben ausschalten.
- Charaktere reichen Informationen in die andere Richtung mit Befehlen weiter. Siehe [Informationen über die Verknüpfung weitergeben](#passing-information-across-the-link). Ist die Verknüpfung Teil der Story eines Roleplays, gehören auch deine neuen Textnachrichten zu dieser Story. Sonst liest der Story-Chat die Conversation nicht zurück.

## Eine Conversation mit einem Roleplay- oder Game-Chat verknüpfen

Bevor du anfängst: Beide Chats sollten schon angelegt sein. Siehe [Die Chatliste verwalten](managing-chats.md).

1. Öffne den Conversation-Chat und öffne die **Chat-Einstellungen**. Siehe [Chat-Einstellungen im Überblick](chat-settings.md).
2. Öffne den Abschnitt **Verknüpfte Chats**.
3. Klick auf **Link to Roleplay or Game** (mit einem Roleplay oder Game verknüpfen).
4. Such den Chat in der Auswahl und klick ihn an.

Der Abschnitt zeigt dann Namen und Modus des verknüpften Chats, dazu eine kleine Schaltfläche zum Lösen der Verknüpfung. Klick auf den Namen, um den Chat zu öffnen. Bei einem Roleplay fragt der Abschnitt außerdem, [was die Conversation ist](#out-of-character-or-part-of-the-story).

Wenn es nicht funktioniert hat: In der Auswahl erscheinen nur Chats, die noch nicht verknüpft sind. Löse zuerst die Verknüpfung des anderen Chats.

Willst du stattdessen im Roleplay- oder Game-Chat starten, öffne dort **Chat-Einstellungen → Verknüpfte Chats**, klick auf **Link to Conversation** und wähle die Conversation aus.

### Eine Verknüpfung lösen

Öffne **Chat-Einstellungen → Verknüpfte Chats** und klick auf die Schaltfläche zum Lösen der Verknüpfung, beschriftet mit **Disconnect** (Trennen). Dabei verwirft Marinara auch offene Einflüsse und gespeicherte Notizen dieser Verknüpfung. Auch das Löschen eines Chats trennt seine Verknüpfung.

<a id="out-of-character-or-part-of-the-story"></a>

## Außerhalb der Rolle oder Teil der Geschichte

Unter dem verknüpften Chat fragt **Verknüpfte Chats**, was **The Conversation is**. Die Auswahl ist in den Einstellungen beider Chats dieselbe, du kannst sie also von beiden aus ändern:

- **Out of character** (außerhalb der Rolle): Du sprichst von außen über das Roleplay. Story und Conversation bleiben getrennt: Was du dort schreibst, ist nicht Teil der Story, und Textnachrichten zwischen dir und einem Charakter gehen in private Chats. Eine neue Verknüpfung beginnt so.
- **Part of the story**: Du und die Charaktere schreibt euch in der Conversation innerhalb des Roleplays Textnachrichten. Siehe [Wenn die Verknüpfung Teil der Geschichte ist](#when-the-link-is-part-of-the-story).

Du kannst jederzeit wechseln. Was gesagt wurde, während die Conversation außerhalb der Rolle war, bleibt auch nach dem Wechsel außerhalb der Geschichte.

Manche Verknüpfungen starten anders oder bieten keine Auswahl:

- Verknüpfst du einen privaten Chat mit dem Roleplay, das ihn eröffnet hat, bleibt er Teil der Story, weil er es schon war.
- Eine Verknüpfung mit einem Game bietet keine Wahl, ebenso wenig eine laufende Szene.

## Gemeinsame Zeit

**Time together** ist ein Schalter im Abschnitt **Verknüpfte Chats** einer Conversation, die mit einem Roleplay oder Game verknüpft ist. Auch ein privater Chat, den ein Roleplay eröffnet hat, zeigt ihn und berücksichtigt dann dieses Roleplay. Standardmäßig ist es aus.

Ist er an, zählt deine Zeit mit den Charakteren im verknüpften Chat als Zeit mit ihnen in der Conversation:

- Autonome Nachrichten warten, während du den verknüpften Chat spielst. Ein neuer Zug dort beendet eine laufende Folge von Nachfassnachrichten, wie eine Antwort in der Conversation. Timing, Wartezeiten und Tageslimit bleiben unverändert.
- Autonome Nachrichten sagen den Charakteren nicht, dass du still oder abwesend warst.
- **Letzter Kontakt** auf der Anwesenheitskarte berücksichtigt die Nachrichten der Charaktere im verknüpften Chat.

Das funktioniert gleich, ob die Conversation außerhalb der Rolle oder Teil der Geschichte ist.

<a id="when-the-link-is-part-of-the-story"></a>

## Wenn die Verknüpfung Teil der Geschichte ist

Die Conversation besteht dann aus Textnachrichten zwischen dir und den Charakteren der Geschichte, statt aus einem Gespräch von außen über die Geschichte:

- Das Roleplay erhält die weitergereichten Informationen als Textnachrichten, die die Charaktere kennen, statt als Notizen außerhalb der Rolle.
- Das Roleplay bietet seinen Charakteren das Tag `<ooc>` nicht an.
- Eine Direktnachricht aus dem Roleplay, die des Erzählers oder deine eigene mit `/dm`, bindet die beiden Chats für eine Weile aneinander. Das dauert bis zu 8 Runden, wobei eine Runde deine Nachricht und die Antworten darauf ist. Sobald der Chat mit `[influence]` etwas weiterreicht oder du wieder im Roleplay schreibst, endet die Bindung nach 2 weiteren Runden. Jedes weitere `[influence]` setzt die verbleibenden Runden auf 2 zurück, aber insgesamt sind es nie mehr als 8. Mit der nächsten Direktnachricht beginnt eine neue Bindung.
- In dieser Zeit richten sich die Charaktere der Conversation nach der Zeit der Story: der Uhrzeit und dem Datum im World-State-Tracker des Roleplays oder dem, was seine letzten Nachrichten zeigen. Die echte Uhr und die Zeitpläne der Charaktere für heute kommen nicht in den Prompt. Ein Charakter, der laut Zeitplan beschäftigt oder offline ist, beantwortet deine Nachricht ohne Wartezeit. Ein Status, den du selbst setzt, zählt weiterhin. Wenn die Bindung endet, verwendet der Prompt wieder die echte Uhrzeit und die Zeitpläne. Nachrichtenzeiten im Chat, Anwesenheit und autonome Nachrichten richten sich immer nach der echten Zeit.
- Eine Uhr neben dem Charakternamen oben in der Conversation zeigt, dass deine nächste Nachricht zur Zeit der Geschichte gehört. Wähle den Namen, um zu sehen, wie spät es dort ist und für wie viele Runden das noch gilt.
- Die Texte, die ihr währenddessen austauscht, kommen bei deinem nächsten Zug dort als **Texts with**-Karte in den Roleplay-Verlauf. Was ihr danach besprecht, bleibt in der Conversation. Siehe [Texte werden Teil der Geschichte](#texts-join-the-story).
- Den Charakteren der Conversation wird gesagt, dass ihre Textnachrichten Teil der Story sind, und sie werden ermuntert, mit `[influence]` weiterzureichen, was dort wichtig ist.

Ein privater Chat, den ein Roleplay eröffnet hat (siehe [Einem Charakter aus der Geschichte schreiben](#text-a-character-from-the-story)), zählt immer zur Geschichte.

## Was der andere Chat weiß

Eine verknüpfte Conversation oder ein privater Chat aus einem Roleplay liest vor jeder Antwort dessen letzte 20 Nachrichten. Marinara stellt sie als Ereignisse dar: den Erzählertext samt eingebetteten Textnachrichten des Erzählers und Zeilen wie „Ylli hat Raven privat geschrieben“ für die Karten. Die Erzählung der Story erreicht jeden solchen Chat. Eine Textnachricht, eine Antwort oder etwas Weitergereichtes erreicht nur einen Chat, in dem einer seiner Charaktere es gesendet oder bekommen hat. Eine private Nachricht an Raven taucht also nie in einem Gruppenchat auf, in dem Raven nicht ist. **Prompt ansehen** zeigt denselben Text, den die Antwort erhält.

### Story-Details

**Story details** ist ein Schalter im Abschnitt **Verknüpfte Chats** beider verknüpfter Chats und eines privaten Chats, den ein Roleplay eröffnet hat. Die Option ist standardmäßig an. Solange er an ist, kennt die Conversation immer:

- **Die Szene**: Ort, Uhrzeit, Datum und Wetter im World State-Tracker des Roleplays.
- **Ihre Charaktere**, wie sie der [Character Tracker](../agents/built-in-agents.md#character-tracker) des Roleplays zuletzt gespeichert hat: Stimmung, Outfit sowie ob und wo sie gerade in der Szene sind. Bei abwesenden Charakteren steht dort, wo und wann die Geschichte sie zuletzt gezeigt hat.
- **Gedanken und Ziele** kennt jeder Charakter nur von sich selbst, wenn du mit ihm allein chattest oder in einer Gruppe jeder einzeln antwortet (**Einzeln**). In einer Gruppe im Modus **Merged** entsteht eine gemeinsame Antwort. Dafür enthält der Prompt die Gedanken und Ziele aller Charaktere mit ihren Namen. Wenn du eine deiner eigenen Nachrichten neu generierst, enthält der Prompt keine Gedanken oder Ziele der Charaktere.

In einer Conversation außerhalb der Rolle kennzeichnet Marinara alle diese Angaben als Teil der Story. Die Charaktere wissen also, was die Figur, die sie spielen, dort trägt, fühlt und denkt.

Schaltest du **Story details** aus, bekommt die Conversation diese Angaben auch dann nicht mehr, wenn du sie später mit einem anderen Roleplay verknüpfst. Sie erfährt weiterhin, was im Roleplay passiert ist. Beim Beantworten einer Direktnachricht richtet sie sich weiterhin nach der Zeit der Story.

Das Ziel stammt aus einem eigenen Feld namens **Goal** oder **Goals** auf der Tracker-Karte des Charakters. Ort und Zeit benötigen den World State-Tracker.

In der Conversation läuft kein Tracker. Es fällt keine zusätzliche Anfrage an. Felder, die du auf einer Tracker-Karte ausgeblendet oder in den Einstellungen des Character Trackers deaktiviert hast, bleiben außen vor. Ist der Character Tracker im Roleplay aus, bekommt die Conversation nur die Szene. Bei einer Verknüpfung mit einem Game gibt es diesen Schalter nicht.

<a id="cross-chat-awareness"></a>

### Chat-übergreifendes Wissen

**Chat-übergreifendes Wissen** ist ein Schalter im Abschnitt **Verknüpfte Chats** einer Conversation. Seine Beschreibung lautet „Characters know what happens in their other chats“. Ist ein Charakter in mehr als einem Conversation-Chat, kann er sich an das Geschehen in den anderen erinnern und es erwähnen. Marinara ordnet diese Chats über den gemeinsamen Charakter zu, nicht über den gemeinsamen Nutzer. Die Option ist standardmäßig an.

Im Prompt nennt jede Zeile aus einem anderen Chat, wer gesprochen hat. Eine Antwort in einem Gruppenchat im Modus Merged wird in eine Zeile pro Charakter aufgeteilt, eine **From**-Karte aus einem Roleplay liest sich als das, was die Story gesagt hat, und Informationen, die eine Antwort mit `[influence]` weitergereicht hat, sind als weitergereicht markiert. Nachrichten, die vor einem Charakter verborgen sind, bleiben auch in seinen anderen Chats vor ihm verborgen.

<a id="passing-information-across-the-link"></a>

## Informationen über die Verknüpfung weiterreichen

Charaktere schreiben diese Befehle in ihre Nachrichten, und Marinara entfernt sie aus dem Text, den du siehst. Du musst nichts tun. Die Tags `<influence>` und `<note>` funktionieren ebenfalls.

| Befehl | Was es bewirkt |
| --- | --- |
| `[influence]` | Ein einmaliger Impuls aus der Conversation in den verknüpften Story-Chat oder aus einem privaten Chat in das Roleplay, das ihn eröffnet hat. Die nächste Story-Antwort nutzt ihn. Ein Roleplay behält ihn im Verlauf dieser Antwort, spätere Züge kennen ihn also noch und wissen, wenn die Verknüpfung Teil der Story ist, auch, ob er aus privaten Textnachrichten oder einem Gruppenchat kam. Generierst du diese Antwort neu, nutzt sie ihn erneut, und schlägt die Antwort fehl, bekommt ihn die nächste. Ein Game nutzt ihn einmal, wenn die nächste Antwort beginnt. |
| `[note]` | Speichert einen dauerhaften Fakt aus der Conversation oder aus einem privaten Chat im Story-Chat. Er bleibt in jedem Zug im Prompt des Story-Chats, bis du ihn löschst. |
| `<ooc>` | Lässt einen Roleplay-Charakter aus der Story heraustreten und der verknüpften Conversation antworten. Marinara schreibt den Text dorthin. |

### Notizen aus der Unterhaltung

Gespeicherte `[note]`-Fakten erscheinen im Abschnitt **Notizen aus der Unterhaltung** in den **Chat-Einstellungen** des Story-Chats. Jede Notiz hat eine Schaltfläche zum Löschen. **Clear all notes** (alle Notizen löschen) entfernt nach deiner Bestätigung alle Notizen, und das lässt sich nicht rückgängig machen. Ohne Notizen steht im Abschnitt, dass hier Notizen erscheinen, die mit `[note]` gespeichert wurden.

<a id="texts-join-the-story"></a>

### Texte werden Teil der Geschichte

Wenn die Verknüpfung Teil der Story ist, und in jedem privaten Chat, den ein Roleplay eröffnet hat, gelten die Textnachrichten nach einer Direktnachricht als in dieser Story geschehen, [solange die beiden Chats aneinander gebunden sind](#when-the-link-is-part-of-the-story). Dein nächster Zug im Roleplay fügt die neuen zuerst in dessen Verlauf ein:

- Jeder Chat bekommt eine Karte über deiner Nachricht: **Texts with Raven**, bei einem privaten Chat **Private texts with Raven**, bei einer Gruppe **Texts in** und der Name des Chats. Warten Textnachrichten in mehreren Chats, kommen alle zusammen an. Der Erzähler liest die Textnachrichten Wort für Wort, und Zusammenfassungen und Erinnerungen beziehen sie wie den Rest der Story ein. Dafür ist keine zusätzliche Modellanfrage nötig.
- Eine Karte enthält die neuesten 20 Nachrichten seit dem letzten Zug und nennt, wie viele frühere sie weggelassen hat. Lange Nachrichten werden gekürzt.
- Andere Nachrichten werden nicht zur Story hinzugefügt. Reicht ein Charakter daraus etwas mit `[influence]` weiter, kommen deine Nachricht und die Antworten darauf mit, sonst nichts. Das klappt auch, wenn du zwischen deiner Nachricht und dieser Antwort einen Zug im Roleplay gemacht hast.
- Beim ersten Mal werden nur Textnachrichten hinzugefügt, die neuer sind als die letzte Antwort des Roleplays, damit ein alter Chat die Story nicht mit Nachrichten überfüllt.
- Textnachrichten, die die Story schon zeigt, werden nicht erneut hinzugefügt: eine Direktnachricht des Erzählers, ein mit `/dm` gesendeter Text und seine **Text from**-Antwort. Nachrichten, die vor der KI oder vor einem der Charaktere des Roleplays verborgen sind, bleiben draußen.
- Die Karte behält die Textnachrichten, wie sie waren. Eine Nachricht im Chat später zu bearbeiten oder zu löschen ändert sie nicht. Du kannst die Karte löschen, und die Textnachrichten kommen nicht zurück.
- Eine Antwort neu zu generieren oder fortzusetzen fügt nichts hinzu; neue Textnachrichten werden bei deinem nächsten Zug hinzugefügt. Szenen und gehostete Räume bekommen keine Karte.

Eine Verknüpfung außerhalb der Rolle fügt der Geschichte keine Texte hinzu.

### Sehen, was über die Verknüpfung kam

Karten zeigen, was von einem Chat in den anderen gegangen ist. Jede hat eine Schaltfläche **Open chat** (Chat öffnen), die zum anderen Chat führt, und langer Text hat **Show all** (alles anzeigen). Wird der andere Chat gelöscht, bleibt die Karte als Aufzeichnung ohne die Schaltfläche stehen.

- **Text from Raven** in einer Roleplay-Antwort: eine Direktnachricht des Erzählers mit Ravens Bild, dort angezeigt, wo sie in der Geschichte geschrieben wurde. Bei einer Gruppe nennt sie den Chat (**Text from Raven in GalChat**), bei einem privaten Chat steht dort **Private text from Raven**.
- **From** und der Name des Roleplays über einer Direktnachricht in der Conversation: die Roleplay-Nachricht, auf die die Direktnachricht antwortet.
- **Passed to** und der Name des Roleplays unter einer Conversation-Antwort: was diese Antwort mit `[influence]` weitergereicht hat.
- **You texted Raven** im Roleplay an der Sendestelle: ein Text, den du mit **Text a character** oder `/dm` aus der Geschichte gesendet hast. Bei einem privaten Chat steht dort **privately**, sonst der Name des Zielchats.
- **Text from Raven** im Roleplay nach deinem Text: Ravens erste Antwort darauf, mit derselben Titelgestaltung. Wird diese Antwort neu generiert, aktualisiert sich die Karte.
- **Texted from** und der Name des Roleplays über diesem Text in der Conversation: woher du ihn gesendet hast, mit **Chat öffnen** zum Zurückkehren.
- **From your texts with Raven** im Roleplay direkt nach der letzten Antwort des Erzählers: was die Conversation weitergereicht hat. Bei einem Gruppenchat im Modus Merged steht sein Name statt des Charakters, der geantwortet hat. Die Karte erscheint, sobald die Conversation die Informationen weiterreicht. Deine nächste Roleplay-Antwort nutzt es.
- **Texts with Raven** im Roleplay über deiner Nachricht: die neuen Texte aus diesem Chat. Siehe [Texte werden Teil der Geschichte](#texts-join-the-story).

<a id="text-a-character-from-the-story"></a>

## Einen Charakter aus der Story anschreiben

Um einem Charakter zu schreiben, ohne das Roleplay zu verlassen, öffne das Plus-Menü neben dem Nachrichtenfeld und wähle **Text a character** (Charakter anschreiben), oder tippe `/dm`. Such aus, wen du anschreibst, und schreib den Text. Bei einer verknüpften Conversation beginnt die Liste außerdem mit **Everyone in the linked chat** (alle im verknüpften Chat): Der Text geht wie eine normale Nachricht hinein, und die Gruppe antwortet wie gewohnt. Wählst du einen Charakter und der verknüpfte Chat hat mehrere, beginnt der Text mit `@Name`, damit dieser Charakter antwortet. **Send to** (senden an) lässt dich **Linked chat** (verknüpfter Chat) oder **Private chat** (privater Chat) wählen. Ohne verknüpfte Conversation, oder wenn der Charakter nicht in ihr ist, geht der Text in einen privaten Chat mit ihm, den Marinara beim ersten Mal anlegt.

Ist die verknüpfte Conversation [außerhalb der Rolle](#out-of-character-or-part-of-the-story), gehen Texte an einen Charakter immer an den privaten Chat, und **Send to** fehlt. Ein Text an **Everyone in the linked chat** ist dann eine gewöhnliche Nachricht außerhalb der Rolle: Die Gruppe antwortet dort wie üblich, das Roleplay zeigt keine Karte und der Erzähler liest sie nicht.

Für jeden anderen Text gilt:

- Der Text kommt als deine Nachricht in diesem Chat an, unter einer **From**-Karte mit dem Namen des Roleplays und dem Stand der Geschichte.
- Der Charakter antwortet sofort, auch wenn sein Zeitplan sagt, dass er beschäftigt oder offline ist. Die Story hat ihre eigene Zeit, deshalb lässt die Antwort den Echtzeit-Zeitplan des Charakters und den Status, den er setzt, weg. Setzt du ihn mit `/status` auf **Offline**, antwortet er ebenfalls, als hätte er auf sein Handy geschaut. In einer Gruppen-Conversation antwortet der Charakter, den du gewählt hast: Das `@Name` richtet die Gruppe auf ihn aus. Auf einen Text an **Everyone in the linked chat** antworten die üblichen Sprecher.
- Das Roleplay antwortet nicht. Es zeigt eine **You texted**-Karte, und der Erzähler liest den Text in seinem nächsten Zug.
- Die erste Antwort des Charakters kommt als **Text from**-Karte ins Roleplay zurück. Bis dahin wird dem Erzähler für seine nächsten beiden Antworten gesagt, dass der Charakter noch nicht geantwortet hat, damit er die Antwort nicht selbst schreibt.
- Ein privater Chat liest die letzten Nachrichten und die Szene des Roleplays so wie eine verknüpfte Conversation. Seine Charaktere können Dinge mit `[influence]` und `[note]` an dieses Roleplay zurückgeben, und nur an dieses, mit denselben Karten wie bei einem verknüpften Chat. Spätere Textnachrichten dort werden bei deinem nächsten Zug Teil der Story.
- Löschst du die **You texted**-Karte, wird der Text im Chat gelöscht; löschst du den Text, wird die Karte gelöscht. Die Antwort des Charakters und die **From**-Karte bleiben, aber die **Text from**-Karte der Antwort verschwindet ebenfalls. Löschst du die Antwort, verschwindet ihre **Text from**-Karte; löschst du diese Karte, bleibt die Antwort.

```text
/dm Raven "Running late, save me the window seat."
/dm private Raven Just between us.
/dm group Who wants to come hang out?
```

Mit `group` geht der Text an alle im verknüpften Chat, ohne einen Charakter auszuwählen. Ist dieser Chat außerhalb der Rolle, ist es dort eine gewöhnliche Nachricht und kein Teil der Geschichte.

<a id="switching-between-connected-chats"></a>

## Zwischen verknüpften Chats wechseln

Steht eine Verknüpfung, erscheint in beiden Chats eine Schaltfläche **Connected chat** (verknüpfter Chat) mit einem Doppelpfeil-Symbol. Am Computer sitzt sie anfangs oben rechts, und du kannst sie an eine andere Stelle ziehen. Im klassischen Layout auf dem Handy öffnest du das Drei-Punkte-Menü **Chat tools** (Chat-Tools), dann **Connected chat**, und wählst **Switch to** und den Namen des anderen Chats.

Um die Steuerung in den Chat-Einstellungen zu behalten, wähle **Zurück in die Chat-Einstellungen**. Sie erscheint dann als eigener Abschnitt **Connected chat**. Mit der Schaltfläche zum Herauslösen in diesem Abschnitt machst du sie wieder zu einem eigenen Fenster.

## Weitere Bedienelemente in diesem Abschnitt

- **Discord-Spiegelung**: ein Feld mit einem Platzhalter, der mit `https://discord.com/api/webhooks/` beginnt. Füg eine Webhook-URL ein, um die Nachrichten des Chats in einen Discord-Kanal zu spiegeln. Siehe [Discord-Nachrichtenspiegel](../integrations/discord-mirror.md).
- **Allow Noodle references** (Noodle-Bezüge erlauben): erlaubt der Noodle-Timeline, die letzten Nachrichten aus diesem Chat zu holen. Der Schalter ist standardmäßig aus und erscheint nur, wenn Noodle installiert ist.
- **Allow character DMs** (Direktnachrichten von Charakteren erlauben) im Roleplay: lässt einen Roleplay-Charakter aus der Story heraus eine neue Conversation als Direktnachricht mit dir eröffnen. Der Schalter ist standardmäßig aus und funktioniert auch ohne Verknüpfung. Ist das Roleplay mit einer Conversation verknüpft, die Teil der Geschichte ist und den Charakter enthält, kommt die Nachricht stattdessen dort an. Alle anderen schreiben dir in einem privaten Chat. Darüber zeigt eine **From**-Karte mit dem Namen des Roleplays die Roleplay-Nachricht, auf die sie antwortet. Der Charakter liest diese Karte als Kontext aus der Geschichte, nicht als etwas, das du in der Direktnachricht geschrieben hast. Die Roleplay-Antwort zeigt eine **Text from**-Karte an der Sendestelle, und der Erzähler erinnert sich in späteren Zügen daran. Er kann die Direktnachricht auch an einen privaten Chat mit diesem Charakter statt an den verknüpften Chat senden.

Während du die Direktnachricht eines Charakters beantwortest, wird der Conversation gesagt, dass es hier um Textnachrichten geht und dass ein persönliches Treffen mit diesem Charakter im Roleplay weitergeht. Was sich aus den Textnachrichten ergibt, reicht sie mit `[influence]` weiter, wenn dieser Befehl an ist, statt mit `[scene]` eine Szene zu beginnen. Pläne mit anderen Charakteren im selben Chat können weiterhin eine Szene beginnen.

## Verwandte Anleitungen

- [Conversation Mode: Erste Schritte](../conversation/getting-started.md): autonome Nachrichten und Zeitpläne.
- [Roleplay Mode: Erste Schritte](../roleplay/getting-started.md): die Story-Seite einer Verknüpfung.
- [Peek Prompt: Was die KI erhalten hat](peek-prompt.md): nachsehen, was ein Chat aus dem anderen gelesen hat.
- [Slash-Befehle: Referenz](slash-commands.md): `/dm` und die anderen Befehle.
