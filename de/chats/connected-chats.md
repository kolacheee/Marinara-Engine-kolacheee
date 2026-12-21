# Eine Conversation mit einem Roleplay oder Game verknüpfen

Verknüpfe einen Conversation-Chat mit einem Roleplay- oder Game-Chat, damit beide denselben Kontext teilen. Bei einem Roleplay wählst du, was die Conversation ist: ein Ort, um außerhalb der Rolle (Out of Character, OOC) über die Geschichte zu sprechen, oder deine Textnachrichten mit den Charakteren darin.

Der Abschnitt **Verknüpfte Chats** in den **Chat-Einstellungen** enthält zwei verschiedene Funktionen. Eine **Verknüpfte Chats**-Verknüpfung gilt eins zu eins, und du richtest sie von Hand ein. **Chat-übergreifendes Wissen** ist ein Schalter, der für sich allein funktioniert und einen Charakter sich an seine anderen Conversation-Chats erinnern lässt.

## So funktioniert eine Verknüpfung

Eine Verknüpfung koppelt eine Conversation an einen Roleplay- oder Game-Chat. Jeder Chat kann immer nur eine Verknüpfung haben.

- Die Conversation liest in jedem Zug automatisch die letzten Nachrichten des verknüpften Story-Chats sowie dessen aktuelle Szene aus dem World State-Tracker (Ort, Uhrzeit, Datum, Wetter). Bei einem Roleplay ergänzt [Story-Details](#story-details) die Charaktere und kann beides ausschalten.
- In die andere Richtung reichen Charaktere Informationen mit Befehlen weiter, die weiter unten beschrieben sind. Ist die Verknüpfung Teil einer Roleplay-Geschichte, gehören auch deine neuen Texte zu dieser Geschichte. Andernfalls liest der Story-Chat die Conversation nicht zurück.

## Eine Conversation mit einem Roleplay- oder Game-Chat verknüpfen

Bevor du anfängst: Beide Chats sollten schon angelegt sein. Siehe [Die Chatliste verwalten](managing-chats.md).

1. Öffne den Conversation-Chat und öffne die **Chat-Einstellungen**. Siehe [Chat-Einstellungen im Überblick](chat-settings.md).
2. Öffne den Abschnitt **Verknüpfte Chats**.
3. Klick auf **Link to Roleplay or Game** (mit einem Roleplay oder Game verknüpfen).
4. Such den Chat in der Auswahl und klick ihn an.

Der Abschnitt zeigt jetzt Namen und Modus des verknüpften Chats, dazu eine kleine Schaltfläche zum Lösen der Verknüpfung. Klick auf den Namen, um den Chat zu öffnen. Bei einem Roleplay fragt der Abschnitt auch, [was die Conversation ist](#out-of-character-or-part-of-the-story).

Wenn es nicht funktioniert hat: In der Auswahl erscheinen nur Chats, die noch nicht verknüpft sind. Löse zuerst die Verknüpfung des anderen Chats.

Willst du stattdessen im Roleplay- oder Game-Chat starten, öffne dort **Chat-Einstellungen → Verknüpfte Chats**, klick auf **Link to Conversation** und wähle die Conversation aus.

### Eine Verknüpfung lösen

Öffne **Chat-Einstellungen → Verknüpfte Chats** und klick auf die Schaltfläche zum Lösen der Verknüpfung, beschriftet mit **Disconnect** (Trennen). Dabei verwirft Marinara auch offene Einflüsse und gespeicherte Notizen dieser Verknüpfung. Auch das Löschen eines Chats trennt seine Verknüpfung.

## Außerhalb der Rolle oder Teil der Geschichte

Unter dem verknüpften Chat fragt **Verknüpfte Chats**, was **The Conversation is**. Die Auswahl ist in den Einstellungen beider Chats dieselbe, du kannst sie also von beiden aus ändern:

- **Out of character**: Du sprichst von außen über das Roleplay. Geschichte und Conversation bleiben getrennt: Was du dort schreibst, ist kein Teil der Geschichte, und Texte zwischen dir und einem Charakter gehen an private Chats. Neue Verknüpfungen beginnen so.
- **Part of the story**: Du und die Charaktere schreibt euch in der Conversation innerhalb des Roleplays Textnachrichten. Siehe [Wenn die Verknüpfung Teil der Geschichte ist](#when-the-link-is-part-of-the-story).

Du kannst jederzeit wechseln. Was gesagt wurde, während die Conversation außerhalb der Rolle war, bleibt auch nach dem Wechsel außerhalb der Geschichte.

Manche Verknüpfungen starten anders oder bieten keine Auswahl:

- Verknüpfst du einen privaten Chat mit dem Roleplay, das ihn eröffnet hat, bleibt er Teil der Geschichte, weil er es bereits war.
- Verknüpfungen aus der Zeit vor dieser Auswahl funktionieren weiter wie bisher: als Teil der Geschichte, wenn **Roleplay-Zeit berücksichtigen** oder **Allow character DMs** an war, andernfalls außerhalb der Rolle. Ist eine solche Verknüpfung jetzt außerhalb der Rolle, landen Texte aus der Geschichte nicht mehr darin.
- Eine Verknüpfung mit einem Game bietet keine Auswahl, ebenso wenig eine laufende Szene.

## Gemeinsame Zeit

**Time together** ist ein Schalter im Abschnitt **Verknüpfte Chats** einer Conversation, die mit einem Roleplay oder Game verknüpft ist. Auch ein privater Chat, den ein Roleplay eröffnet hat, zeigt ihn und berücksichtigt dann dieses Roleplay. Standardmäßig ist er aus; früher hieß er **Roleplay-Zeit berücksichtigen**.

Ist er an, zählt deine Zeit mit den Charakteren im verknüpften Chat als Zeit mit ihnen in der Conversation:

- Autonome Nachrichten warten, während du den verknüpften Chat spielst. Ein neuer Zug dort beendet eine laufende Folge von Nachfassnachrichten, wie eine Antwort in der Conversation. Timing, Wartezeiten und Tageslimit bleiben unverändert.
- Autonome Nachrichten sagen den Charakteren nicht mehr, dass du still oder abwesend warst.
- **Letzter Kontakt** auf der Anwesenheitskarte berücksichtigt die Nachrichten der Charaktere im verknüpften Chat.

Das funktioniert gleich, ob die Conversation außerhalb der Rolle oder Teil der Geschichte ist.

## Wenn die Verknüpfung Teil der Geschichte ist

Die Conversation besteht dann aus Textnachrichten zwischen dir und den Charakteren der Geschichte, statt aus einem Gespräch von außen über die Geschichte:

- Das Roleplay erhält die weitergereichten Informationen als Textnachrichten, die die Charaktere kennen, statt als Notizen außerhalb der Rolle.
- Das Roleplay bietet seinen Charakteren das Tag `<ooc>` nicht mehr an.
- Eine Direktnachricht aus dem Roleplay, vom Erzähler oder über dein eigenes `/dm`, verbindet die beiden Chats für eine Weile. Das dauert bis zu 8 Runden, wobei eine Runde deine Nachricht und die Antworten darauf umfasst. Sobald der Chat etwas mit `[influence]` weiterreicht oder du wieder im Roleplay schreibst, endet es nach 2 weiteren Runden. Jedes weitere `[influence]` gibt wieder 2 Runden, aber nie mehr als die 8. Die nächste Direktnachricht beginnt es von Neuem.
- Währenddessen richten sich die Charaktere in der Conversation nach der Zeit der Geschichte: Uhrzeit und Datum im World State-Tracker des Roleplays oder den Angaben seiner letzten Nachrichten. Die echte Uhr und die heutigen Zeitpläne der Charaktere bleiben aus dem Prompt. Ein Charakter, dessen Zeitplan ihn als beschäftigt oder offline ausweist, antwortet ohne Wartezeit. Ein von dir selbst gesetzter Status zählt weiterhin. Danach gelten wieder Uhr und Zeitpläne. Nachrichtenzeiten im Chat, Anwesenheit und autonome Nachrichten bleiben immer bei der echten Zeit.
- Eine Uhr neben dem Charakternamen oben in der Conversation zeigt, dass deine nächste Nachricht zur Zeit der Geschichte gehört. Wähle den Namen, um zu sehen, wie spät es dort ist und für wie viele Runden das noch gilt.
- Die Texte, die ihr währenddessen austauscht, kommen bei deinem nächsten Zug dort als **Texts with**-Karte in den Roleplay-Verlauf. Was ihr danach besprecht, bleibt in der Conversation. Siehe [Texte werden Teil der Geschichte](#texts-join-the-story).
- Den Charakteren der Conversation wird gesagt, dass ihre Texte zur Geschichte gehören. Sie werden ermutigt, dort Wichtiges mit `[influence]` weiterzureichen.

Ein privater Chat, den ein Roleplay eröffnet hat (siehe [Einem Charakter aus der Geschichte schreiben](#text-a-character-from-the-story)), zählt immer zur Geschichte.

## Was der andere Chat weiß

Eine verknüpfte Conversation oder ein privater Chat aus einem Roleplay liest vor jeder Antwort dessen letzte 20 Nachrichten. Sie liest sie als Ereignisse: den Erzählertext samt eingebetteten Textnachrichten des Erzählers und Zeilen wie „Ylli hat Raven privat geschrieben“ für die Karten. Die Erzählung erreicht jeden solchen Chat. Ein Text, eine Antwort oder etwas Weitergereichtes erreicht nur einen Chat, in dem einer seiner Charaktere Absender oder Empfänger war. Ein privater Text an Raven erscheint also nie in einem Gruppenchat ohne Raven. **Prompt ansehen** zeigt denselben Text, den die Antwort erhält.

### Story-Details

**Story details** ist ein Schalter im Abschnitt **Verknüpfte Chats** beider verknüpfter Chats und eines privaten Chats, den ein Roleplay eröffnet hat. Er ist standardmäßig an. Solange er an ist, kennt die Conversation immer:

- **Die Szene**: Ort, Uhrzeit, Datum und Wetter im World State-Tracker des Roleplays.
- **Ihre Charaktere**, wie sie der [Character Tracker](../agents/built-in-agents.md#character-tracker) des Roleplays zuletzt gespeichert hat: Stimmung, Outfit sowie ob und wo sie gerade in der Szene sind. Bei abwesenden Charakteren steht dort, wo und wann die Geschichte sie zuletzt gezeigt hat.
- **Ihre Gedanken und Ziele.** In einem Chat mit einem Charakter und in einer Gruppe, in der jeder einzeln antwortet (**Einzeln**), erhält ein Charakter nur seine eigenen. In einer **Zusammengeführt (Erzähler)**-Gruppe wird eine Antwort für alle geschrieben, sie erhält daher die Angaben aller samt Namen. Wenn du eine deiner eigenen Nachrichten neu generierst, enthält der Prompt die Angaben von niemandem.

In einer Conversation außerhalb der Rolle ist all das als Teil der Geschichte gekennzeichnet: Die Charaktere wissen, was die Person, die sie spielen, dort trägt, fühlt und denkt.

Schaltest du es aus, erhält die Conversation nichts davon, auch wenn du sie später mit einem anderen Roleplay verknüpfst. Was im Roleplay passiert ist, erreicht sie weiterhin, ebenso die Zeit der Geschichte, während sie eine Direktnachricht beantwortet.

Das Ziel stammt aus einem eigenen Feld namens **Goal** oder **Goals** auf der Tracker-Karte des Charakters. Ort und Zeit benötigen den World State-Tracker.

In der Conversation läuft kein Tracker und es kostet keine zusätzliche Anfrage. Ein auf einer Tracker-Karte verborgenes oder in den Character Tracker-Einstellungen ausgeschaltetes Feld bleibt draußen. Ist Character Tracker im Roleplay aus, erhält die Conversation nur die Szene. Eine Verknüpfung mit einem Game hat keinen solchen Schalter.

## Chat-übergreifendes Wissen

**Chat-übergreifendes Wissen** ist ein Schalter im Abschnitt **Verknüpfte Chats** einer Conversation. Seine Beschreibung lautet „Characters know what happens in their other chats“. Ist ein Charakter in mehr als einem Conversation-Chat, kann er sich an das Geschehen in den anderen erinnern und es erwähnen. Marinara ordnet diese Chats über den gemeinsamen Charakter zu, nicht über den gemeinsamen Nutzer. Der Schalter ist standardmäßig an und braucht keine Verknüpfung.

Jede Zeile nennt den Sprecher. Eine Antwort in einem Merged-Gruppenchat wird in eine Zeile pro Charakter aufgeteilt, eine **From**-Karte aus einem Roleplay erscheint als Aussage der Geschichte, und mit `[influence]` Weitergereichtes als Weitergereichtes. Vor einem Charakter verborgene Nachrichten bleiben auch in seinen anderen Chats vor ihm verborgen.

## Informationen über die Verknüpfung weiterreichen

Charaktere schreiben diese Befehle in ihre Nachrichten, und Marinara entfernt sie aus dem sichtbaren Text. Du musst nichts tun. So sprechen die beiden Chats miteinander. Die älteren Tags `<influence>` und `<note>` funktionieren weiterhin.

| Befehl | Was es bewirkt |
| --- | --- |
| `[influence]` | Ein einmaliger Impuls aus der Conversation in den verknüpften Story-Chat oder aus einem privaten Chat in das Roleplay, das ihn eröffnet hat. Die nächste Story-Antwort nutzt ihn. Ein Roleplay behält ihn im Verlauf dieser Antwort, sodass spätere Züge ihn noch kennen und bei einer Verknüpfung als Teil der Geschichte auch wissen, ob er aus privaten Texten oder einem Gruppenchat stammt; beim Neugenerieren dieser Antwort wird er erneut genutzt, und schlägt die Antwort fehl, erhält ihn die nächste. Ein Game verwendet ihn einmal, wenn die nächste Antwort beginnt. |
| `[note]` | Speichert einen dauerhaften Fakt aus der Conversation oder einem privaten Chat im Story-Chat. Er bleibt in jedem Zug im Prompt des Story-Chats, bis du ihn löschst. |
| `<ooc>` | Lässt einen Roleplay-Charakter aus der Story heraustreten und der verknüpften Conversation antworten. Marinara schreibt den Text dorthin. |

### Texte werden Teil der Geschichte

Wenn die Verknüpfung Teil der Geschichte ist, und in jedem privaten Chat, den ein Roleplay eröffnet hat, gehören die Texte nach einer Direktnachricht zu dieser Geschichte, [solange die beiden Chats verbunden bleiben](#when-the-link-is-part-of-the-story). Dein nächster Zug im Roleplay fügt die neuen zuerst seinem Verlauf hinzu:

- Jeder Chat bekommt eine Karte über deiner Nachricht: **Texts with Raven**, **Private texts with Raven** bei einem privaten Chat oder **Texts in** samt Chatnamen bei einer Gruppe. Texte, die in mehreren Chats warten, kommen alle auf einmal an. Der Erzähler liest sie Wort für Wort, und Zusammenfassungen und Erinnerungen enthalten sie wie den Rest der Geschichte. Das braucht keine zusätzliche Modellanfrage.
- Eine Karte enthält die neuesten 20 Nachrichten seit dem letzten Zug und sagt, wie viele frühere sie ausgelassen hat. Lange Nachrichten werden gekürzt.
- Andere Gespräche bleiben in ihrem Chat. Reicht ein Charakter daraus etwas mit `[influence]` weiter, kommen deine Nachricht und die Antworten darauf mit, sonst nichts. Das funktioniert auch, wenn du zwischen deiner Nachricht und dieser Antwort einen Roleplay-Zug gespielt hast.
- Beim ersten Mal werden nur Texte hinzugefügt, die neuer als die letzte Roleplay-Antwort sind, damit ein alter Chat die Geschichte nicht füllt.
- Texte, die die Geschichte schon zeigt, werden nicht erneut hinzugefügt: eine Direktnachricht des Erzählers, ein Text von dir über `/dm` und seine **Text from**-Antwort. Nachrichten, die vor der KI oder einem der Roleplay-Charaktere verborgen sind, bleiben draußen.
- Die Karte bewahrt die Texte so, wie sie waren. Späteres Bearbeiten oder Löschen einer Nachricht im Chat ändert sie nicht. Du kannst die Karte löschen; diese Texte kommen dann nicht zurück.
- Neugenerieren oder Fortsetzen einer Antwort fügt nichts hinzu; neue Texte warten auf deinen nächsten Zug. Szenen und gehostete Räume erhalten keine Karte.

Eine Verknüpfung außerhalb der Rolle fügt der Geschichte keine Texte hinzu.

### Sehen, was über die Verknüpfung kam

Karten zeigen, was von einem Chat zum anderen ging. Jede hat eine Schaltfläche **Chat öffnen** zum anderen Chat, lange Texte haben **Alle anzeigen**. Wird der andere Chat gelöscht, bleibt die Karte ohne Schaltfläche als Aufzeichnung erhalten.

- **Text from Raven** in einer Roleplay-Antwort: eine Direktnachricht des Erzählers mit Ravens Bild, dort angezeigt, wo sie in der Geschichte geschrieben wurde. Bei einer Gruppe nennt sie den Chat (**Text from Raven in GalChat**), bei einem privaten Chat steht dort **Private text from Raven**.
- **From** und der Name des Roleplays über einer Direktnachricht in der Conversation: die Roleplay-Nachricht, auf die die Direktnachricht antwortet.
- **Passed to** und der Name des Roleplays unter einer Conversation-Antwort: was diese Antwort mit `[influence]` weitergereicht hat.
- **You texted Raven** im Roleplay an der Sendestelle: ein Text, den du mit **Text a character** oder `/dm` aus der Geschichte gesendet hast. Bei einem privaten Chat steht dort **privately**, sonst der Name des Zielchats.
- **Text from Raven** im Roleplay nach deinem Text: Ravens erste Antwort darauf, mit derselben Titelgestaltung. Wird diese Antwort neu generiert, aktualisiert sich die Karte.
- **Texted from** und der Name des Roleplays über diesem Text in der Conversation: woher du ihn gesendet hast, mit **Chat öffnen** zum Zurückkehren.
- **From your texts with Raven** im Roleplay direkt nach der letzten Erzählerantwort: was die Conversation weitergereicht hat. Bei einem Merged-Gruppenchat wird dieser statt des antwortenden Charakters genannt. Es erscheint sofort nach dem Senden. Deine nächste Roleplay-Antwort nutzt es.
- **Texts with Raven** im Roleplay über deiner Nachricht: die neuen Texte aus diesem Chat. Siehe [Texte werden Teil der Geschichte](#texts-join-the-story).

### Einem Charakter aus der Geschichte schreiben

Um einem Charakter zu schreiben, ohne das Roleplay zu verlassen, öffne das Plusmenü neben dem Nachrichtenfeld und wähle **Text a character**, oder tipp `/dm`. Wähle den Empfänger und schreibe den Text. Bei einer verknüpften Conversation beginnt die Liste außerdem mit **Everyone in the linked chat**: Der Text geht wie eine normale Nachricht ein, und die Gruppe antwortet wie üblich. Wählst du einen Charakter und der verknüpfte Chat hat mehrere, beginnt der Text mit `@Name`, damit dieser Charakter antwortet. Unter **Send to** kannst du zwischen **Linked chat** und **Private chat** wählen. Ohne verknüpfte Conversation oder wenn der Charakter nicht darin ist, geht der Text an einen privaten Chat mit ihm, den Marinara beim ersten Mal erstellt.

Ist die verknüpfte Conversation [außerhalb der Rolle](#out-of-character-or-part-of-the-story), gehen Texte an einen Charakter immer an den privaten Chat, und **Send to** fehlt. Ein Text an **Everyone in the linked chat** ist dann eine gewöhnliche Nachricht außerhalb der Rolle: Die Gruppe antwortet dort wie üblich, das Roleplay zeigt keine Karte und der Erzähler liest sie nicht.

Für jeden anderen Text gilt:

- Der Text kommt als deine Nachricht in diesem Chat an, unter einer **From**-Karte mit dem Namen des Roleplays und dem Stand der Geschichte.
- Der Charakter antwortet sofort, auch wenn er laut Zeitplan beschäftigt oder offline ist. Die Geschichte hat ihre eigene Zeit, daher lässt die Antwort den Echtzeit-Zeitplan des Charakters und dessen Status aus. Hast du ihn mit `/status` auf **Offline** gesetzt, antwortet er ebenfalls, als hätte er auf sein Handy geschaut. In einer Gruppen-Conversation antwortet der gewählte Charakter: `@Name` weist die Gruppe auf ihn hin. Auf einen Text an **Everyone in the linked chat** antworten die üblichen Sprecher.
- Das Roleplay antwortet nicht. Es zeigt eine **You texted**-Karte, und der Erzähler liest den Text in seinem nächsten Zug.
- Die erste Antwort des Charakters kommt als **Text from**-Karte ins Roleplay zurück. Bis dahin erfährt der Erzähler für seine nächsten zwei Antworten, dass der Charakter noch nicht geantwortet hat, damit er die Antwort nicht selbst schreibt.
- Ein privater Chat liest die letzten Nachrichten und die Szene des Roleplays wie eine verknüpfte Conversation. Seine Charaktere können mit `[influence]` und `[note]` Dinge an dieses Roleplay zurückreichen, nur an dieses, mit denselben Karten wie bei einem verknüpften Chat. Spätere Texte dort werden bei deinem nächsten Zug Teil der Geschichte.
- Löschst du die **You texted**-Karte, wird der Text im Chat gelöscht; löschst du den Text, wird die Karte gelöscht. Die Antwort des Charakters und die **From**-Karte bleiben, aber die **Text from**-Karte der Antwort verschwindet ebenfalls. Löschst du die Antwort, verschwindet ihre **Text from**-Karte; löschst du diese Karte, bleibt die Antwort.

```text
/dm Raven "Running late, save me the window seat."
/dm private Raven Just between us.
/dm group Who wants to come hang out?
```

Mit `group` geht der Text an alle im verknüpften Chat, ohne einen Charakter auszuwählen. Ist dieser Chat außerhalb der Rolle, ist es dort eine gewöhnliche Nachricht und kein Teil der Geschichte.

### Notizen aus der Unterhaltung

Gespeicherte `[note]`-Fakten erscheinen im Abschnitt **Notizen aus der Unterhaltung** in den **Chat-Einstellungen** des Story-Chats. Jede Notiz hat eine Schaltfläche zum Löschen. **Clear all notes** (alle Notizen löschen) entfernt nach deiner Bestätigung alle Notizen, und das lässt sich nicht rückgängig machen. Ohne Notizen steht im Abschnitt, dass hier Notizen erscheinen, die mit `[note]` gespeichert wurden.

## Zwischen verknüpften Chats wechseln

Steht eine Verknüpfung, erscheint in beiden Chats eine Schaltfläche **Connected chat** (verknüpfter Chat) mit einem Doppelpfeil-Symbol. Am Computer sitzt sie anfangs oben rechts, und du kannst sie an eine andere Stelle ziehen. Im klassischen Layout auf dem Handy öffnest du das Drei-Punkte-Menü **Chat tools** (Chat-Tools), dann **Connected chat**, und wählst **Switch to** und den Namen des anderen Chats.

Um die Steuerung in den Chat-Einstellungen zu behalten, wähle **Zurück in die Chat-Einstellungen**. Sie erscheint dann als eigener Abschnitt **Connected chat**. Mit der Schaltfläche zum Herauslösen in diesem Abschnitt machst du sie wieder zu einem eigenen Fenster.

## Weitere Bedienelemente in diesem Abschnitt

- **Discord webhook URL**: ein Feld ohne Beschriftung, nur mit einem Platzhalter, der mit `https://discord.com/api/webhooks/` beginnt. Füg eine Webhook-URL ein, um die Nachrichten des Chats in einen Discord-Kanal zu spiegeln. Dafür gibt es eine eigene Anleitung.
- **Allow Noodle references** (Noodle-Bezüge erlauben): erlaubt der Noodle-Timeline, die letzten Nachrichten aus diesem Chat zu holen. Der Schalter ist standardmäßig aus und erscheint nur, wenn Noodle installiert ist.
- **Allow character DMs** (Direktnachrichten von Charakteren erlauben) im Roleplay: lässt einen Roleplay-Charakter aus der Story heraus eine neue Conversation als Direktnachricht mit dir eröffnen. Der Schalter ist standardmäßig aus und funktioniert auch ohne Verknüpfung. Ist das Roleplay mit einer Conversation verknüpft, die Teil der Geschichte ist und den Charakter enthält, kommt die Nachricht stattdessen dort an. Alle anderen schreiben dir in einem privaten Chat. Darüber zeigt eine **From**-Karte mit dem Namen des Roleplays die Roleplay-Nachricht, auf die sie antwortet. Der Charakter liest diese Karte als Kontext aus der Geschichte, nicht als etwas, das du in der Direktnachricht geschrieben hast. Die Roleplay-Antwort zeigt eine **Text from**-Karte an der Sendestelle, und der Erzähler erinnert sich in späteren Zügen daran. Er kann die Direktnachricht auch an einen privaten Chat mit diesem Charakter statt an den verknüpften Chat senden.

Während du auf die Direktnachricht eines Charakters antwortest, erfährt die Conversation, dass ihr euch Textnachrichten schreibt und persönliche Treffen mit diesem Charakter im Roleplay weitergehen. Sie reicht die Ergebnisse der Texte mit `[influence]` weiter, wenn dieser Befehl an ist, statt mit `[scene]` eine Szene zu beginnen. Pläne mit anderen Charakteren im selben Chat können weiterhin eine Szene starten.
