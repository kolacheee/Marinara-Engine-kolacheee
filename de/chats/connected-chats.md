# Eine Conversation mit einem Roleplay oder Game verknüpfen

Verknüpfe einen Conversation-Chat mit einem Roleplay- oder Game-Chat, damit beide denselben Kontext teilen. Ein typischer Fall: Du spielst eine Story in einem Chat und sprichst in einer Conversation, die über die Story im Bilde bleibt, außerhalb der Rolle (Out of Character, OOC) darüber.

Der Abschnitt **Verknüpfte Chats** in den **Chat-Einstellungen** enthält zwei verschiedene Funktionen. Eine **Verknüpfte Chats**-Verknüpfung gilt eins zu eins, und du richtest sie von Hand ein. **Chat-übergreifendes Wissen** ist ein Schalter, der für sich allein funktioniert und einen Charakter sich an seine anderen Conversation-Chats erinnern lässt.

## So funktioniert eine Verknüpfung

Eine Verknüpfung koppelt eine Conversation an einen Roleplay- oder Game-Chat. Jeder Chat kann immer nur eine Verknüpfung haben.

- Die Conversation liest in jedem Zug automatisch die letzten Nachrichten des verknüpften Story-Chats sowie dessen aktuelle Szene aus dem World State-Tracker (Ort, Uhrzeit, Datum, Wetter).
- Der Story-Chat liest die Conversation nicht zurück. In die andere Richtung reichen Charaktere Informationen mit Tags weiter, die weiter unten beschrieben sind.

## Eine Conversation mit einem Roleplay- oder Game-Chat verknüpfen

Bevor du anfängst: Beide Chats sollten schon angelegt sein. Siehe [Die Chatliste verwalten](managing-chats.md).

1. Öffne den Conversation-Chat und öffne die **Chat-Einstellungen**. Siehe [Chat-Einstellungen im Überblick](chat-settings.md).
2. Öffne den Abschnitt **Verknüpfte Chats**.
3. Klick auf **Link to Roleplay or Game** (mit einem Roleplay oder Game verknüpfen).
4. Such den Chat in der Auswahl und klick ihn an.

Der Abschnitt zeigt jetzt Namen und Modus des verknüpften Chats, dazu eine kleine Schaltfläche zum Lösen der Verknüpfung.

Wenn es nicht funktioniert hat: In der Auswahl erscheinen nur Chats, die noch nicht verknüpft sind. Löse zuerst die Verknüpfung des anderen Chats.

Willst du in einem Game-Chat starten, öffne dort **Chat-Einstellungen → Verknüpfte Chats**, klick auf **Link to Conversation** (mit einer Conversation verknüpfen) und wähle die Conversation aus. Ein Roleplay-Chat hat keine Schaltfläche zum Verknüpfen. Er zeigt eine Verknüpfung an, sobald es eine gibt, also leg sie auf der Conversation-Seite an.

### Eine Verknüpfung lösen

Öffne **Chat-Einstellungen → Verknüpfte Chats** und klick auf die Schaltfläche zum Lösen der Verknüpfung, beschriftet mit **Disconnect** (Trennen). Dabei verwirft Marinara auch offene Einflüsse und gespeicherte Notizen dieser Verknüpfung. Auch das Löschen eines Chats trennt seine Verknüpfung.

## Der Roleplay-Zeit folgen

**Follow roleplay time** ist ein Schalter im Abschnitt **Verknüpfte Chats** einer Conversation, die mit einem Roleplay- oder Game-Chat verknüpft ist. Auch eine Conversation, die ein Roleplay-Charakter mit einer Direktnachricht eröffnet hat, zeigt ihn und folgt dann diesem Roleplay. Standardmäßig ist er aus, damit eine Verknüpfung für Gespräche außerhalb der Rolle wie bisher funktioniert.

Ist er an, zählt deine Zeit mit den Charakteren im verknüpften Chat als Zeit mit ihnen in der Conversation:

- Autonome Nachrichten warten, während du den verknüpften Chat spielst. Ein neuer Zug dort beendet eine laufende Folge von Nachfassnachrichten, wie eine Antwort in der Conversation. Timing, Wartezeiten und Tageslimit bleiben unverändert.
- Autonome Nachrichten sagen den Charakteren nicht mehr, dass du still oder abwesend warst.
- **Letzter Kontakt** auf der Anwesenheitskarte berücksichtigt die Nachrichten der Charaktere im verknüpften Chat.
- Die Verknüpfung wird Teil der Geschichte. Siehe [Wenn die Verknüpfung Teil der Geschichte ist](#when-the-link-is-part-of-the-story).

## Wenn die Verknüpfung Teil der Geschichte ist

Eine Verknüpfung zwischen einer Conversation und einem Roleplay zählt zur Geschichte, wenn in der Conversation **Follow roleplay time** oder im Roleplay **Allow character DMs** an ist. Die Conversation besteht dann aus Textnachrichten zwischen dir und den Charakteren der Geschichte, statt aus einem Gespräch von außen über die Geschichte:

- Das Roleplay erhält die weitergereichten Informationen als Textnachrichten, die die Charaktere kennen, statt als Notizen außerhalb der Rolle.
- Das Roleplay bietet seinen Charakteren das Tag `<ooc>` nicht mehr an.
- Den Charakteren der Conversation wird gesagt, dass ihre Texte zur Geschichte gehören, wenn sie etwas mit `<influence>` weiterreichen.

## Chat-übergreifendes Wissen

**Chat-übergreifendes Wissen** ist ein Schalter im Abschnitt **Verknüpfte Chats** einer Conversation. Seine Beschreibung lautet „Characters know what happens in their other chats“. Ist ein Charakter in mehr als einem Conversation-Chat, kann er sich an das Geschehen in den anderen erinnern und es erwähnen. Marinara ordnet diese Chats über den gemeinsamen Charakter zu, nicht über den gemeinsamen Nutzer. Der Schalter ist standardmäßig an und braucht keine Verknüpfung.

## Informationen über die Verknüpfung weiterreichen

Charaktere schreiben diese Tags in ihre Nachrichten. Du musst nichts tun. So sprechen die beiden Chats miteinander.

| Tag | Was es bewirkt |
| --- | --- |
| `<influence>` | Ein einmaliger Impuls aus der Conversation in den verknüpften Story-Chat. Die nächste Story-Antwort nutzt ihn. Ein Roleplay behält ihn im Verlauf dieser Antwort, sodass spätere Züge ihn noch kennen; beim Neugenerieren dieser Antwort wird er erneut genutzt, und schlägt die Antwort fehl, erhält ihn die nächste. Ein Game verwendet ihn einmal, wenn die nächste Antwort beginnt. |
| `<note>` | Speichert einen dauerhaften Fakt aus der Conversation im Story-Chat. Er bleibt in jedem Zug im Prompt des Story-Chats, bis du ihn löschst. |
| `<ooc>` | Lässt einen Roleplay-Charakter aus der Story heraustreten und der verknüpften Conversation antworten. Marinara schreibt den Text dorthin. |

### Sehen, was über die Verknüpfung kam

Karten zeigen, was von einem Chat zum anderen ging. Jede hat eine Schaltfläche **Chat öffnen** zum anderen Chat, lange Texte haben **Alle anzeigen**. Wird der andere Chat gelöscht, bleibt die Karte ohne Schaltfläche als Aufzeichnung erhalten.

- **Text from Raven** in einer Roleplay-Antwort: eine Direktnachricht des Erzählers mit Ravens Bild, dort angezeigt, wo sie in der Geschichte geschrieben wurde.
- **From** und der Name des Roleplays über einer Direktnachricht in der Conversation: die Roleplay-Nachricht, auf die die Direktnachricht antwortet.
- **Passed to** und der Name des Roleplays unter einer Conversation-Antwort: was diese Antwort mit `<influence>` weitergereicht hat.
- **You texted Raven** im Roleplay an der Sendestelle: ein Text, den du mit **Text a character** oder `/dm` aus der Geschichte gesendet hast. Bei einem privaten Chat steht dort **privately**, sonst der Name des Zielchats.
- **Texted from** und der Name des Roleplays über diesem Text in der Conversation: woher du ihn gesendet hast, mit **Chat öffnen** zum Zurückkehren.
- **From your texts with Raven** im Roleplay direkt nach der letzten Erzählerantwort: was die Conversation weitergereicht hat. Es erscheint sofort nach dem Senden. Deine nächste Roleplay-Antwort nutzt es und sieht die letzten dazu führenden Texte, bei einer Antwort auf Ravens Direktnachricht bis zu dieser zurück.

### Einem Charakter aus der Geschichte schreiben

Um einem Charakter zu schreiben, ohne das Roleplay zu verlassen, öffne das Plusmenü neben dem Nachrichtenfeld und wähle **Text a character**, oder tipp `/dm`. Wähle den Empfänger und schreibe den Text. Bei einer verknüpften Conversation beginnt die Liste außerdem mit **Everyone in the linked chat**: Der Text geht wie eine normale Nachricht ein, und die Gruppe antwortet wie üblich. Wählst du einen Charakter und der verknüpfte Chat hat mehrere, beginnt der Text mit `@Name`, damit dieser Charakter antwortet. Mit einer verknüpften Conversation kannst du unter **Send to** zwischen **Linked chat** und **Private chat** wählen; ohne Verknüpfung oder wenn der Charakter nicht im verknüpften Chat ist, geht der Text an einen privaten Chat mit ihm, den Marinara beim ersten Mal erstellt.

- Der Text kommt als deine Nachricht in diesem Chat an, unter einer **From**-Karte mit dem Namen des Roleplays und dem Stand der Geschichte.
- Der Charakter antwortet sofort, auch wenn er laut Zeitplan beschäftigt ist. In einer Gruppen-Conversation antwortet der gewählte Charakter: `@Name` weist die Gruppe auf ihn hin. Auf einen Text an **Everyone in the linked chat** antworten die üblichen Sprecher.
- Das Roleplay antwortet nicht. Es zeigt eine **You texted**-Karte, und der Erzähler liest den Text in seinem nächsten Zug.
- Ein privater Chat liest die letzten Nachrichten und die Szene des Roleplays wie eine verknüpfte Conversation, reicht aber nichts Gesagtes in die Geschichte zurück.
- Löschst du die **You texted**-Karte, wird der Text im Chat gelöscht; löschst du den Text, wird die Karte gelöscht. Die Antwort des Charakters und die **From**-Karte bleiben.

```text
/dm Raven "Running late, save me the window seat."
/dm private Raven Just between us.
/dm group Who wants to come hang out?
```

Mit `group` geht der Text an alle im verknüpften Chat, ohne einen Charakter auszuwählen.

### Notizen aus der Unterhaltung

Gespeicherte `<note>`-Fakten erscheinen im Abschnitt **Notizen aus der Unterhaltung** in den **Chat-Einstellungen** des Story-Chats. Jede Notiz hat eine Schaltfläche zum Löschen. **Clear all notes** (alle Notizen löschen) entfernt nach deiner Bestätigung alle Notizen, und das lässt sich nicht rückgängig machen. Ohne Notizen steht im Abschnitt, dass hier Notizen erscheinen, die in ein `<note>`-Tag eingefasst sind.

## Zwischen verknüpften Chats wechseln

Steht eine Verknüpfung, erscheint in beiden Chats eine Schaltfläche **Connected chat** (verknüpfter Chat) mit einem Doppelpfeil-Symbol. Am Computer sitzt sie anfangs oben rechts, und du kannst sie an eine andere Stelle ziehen. Im klassischen Layout auf dem Handy öffnest du das Drei-Punkte-Menü **Chat tools** (Chat-Tools), dann **Connected chat**, und wählst **Switch to** und den Namen des anderen Chats.

Um die Steuerung in den Chat-Einstellungen zu behalten, wähle **Zurück in die Chat-Einstellungen**. Sie erscheint dann als eigener Abschnitt **Connected chat**. Mit der Schaltfläche zum Herauslösen in diesem Abschnitt machst du sie wieder zu einem eigenen Fenster.

## Weitere Bedienelemente in diesem Abschnitt

- **Discord webhook URL**: ein Feld ohne Beschriftung, nur mit einem Platzhalter, der mit `https://discord.com/api/webhooks/` beginnt. Füg eine Webhook-URL ein, um die Nachrichten des Chats in einen Discord-Kanal zu spiegeln. Dafür gibt es eine eigene Anleitung.
- **Allow Noodle references** (Noodle-Bezüge erlauben): erlaubt der Noodle-Timeline, die letzten Nachrichten aus diesem Chat zu holen. Der Schalter ist standardmäßig aus und erscheint nur, wenn Noodle installiert ist.
- **Allow character DMs** (Direktnachrichten von Charakteren erlauben) im Roleplay: lässt einen Roleplay-Charakter aus der Story heraus eine neue Conversation als Direktnachricht mit dir eröffnen. Der Schalter ist standardmäßig aus und funktioniert auch ohne Verknüpfung. Ist das Roleplay mit einer Conversation verknüpft, kommt die Nachricht stattdessen dort an. Darüber zeigt eine **From**-Karte mit dem Namen des Roleplays die Roleplay-Nachricht, auf die sie antwortet. Der Charakter liest diese Karte als Kontext aus der Geschichte, nicht als etwas, das du in der Direktnachricht geschrieben hast. Die Roleplay-Antwort zeigt eine **Text from**-Karte an der Sendestelle, und der Erzähler erinnert sich in späteren Zügen daran. Er kann die Direktnachricht auch an einen privaten Chat mit diesem Charakter statt an den verknüpften Chat senden.

Während du auf die Direktnachricht eines Charakters antwortest, erfährt die Conversation, dass ihr euch Textnachrichten schreibt und persönliche Treffen mit diesem Charakter im Roleplay weitergehen. Sie reicht dies mit `<influence>` weiter, wenn das Tag an ist, statt mit `[scene]` eine Szene zu beginnen. Pläne mit anderen Charakteren im selben Chat können weiterhin eine Szene starten.
