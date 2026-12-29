# Szenen: Ein Roleplay verzweigen

Eine Szene ist ein kurzes Roleplay, das von einem anderen Chat, meist einem Conversation-Chat, abzweigt. Nutze eine für eine Rückblende, ein Date oder einen Kampf, ohne den Hauptstrang zu verlieren.

Jede Szene ist ein eigener Roleplay-Chat mit eigenem Hintergrund, eigenen Charakteren und eigener Eröffnungsnachricht. Solange sie offen ist, zeigt der ursprüngliche Conversation-Chat eine Karte mit dem Text **A scene is in progress** und der Schaltfläche **Go to Scene** (zur Szene springen).

Solange eine Szene läuft, antworten ihre Charaktere im Conversation-Chat nicht, und ein Hinweis sagt, dass sie in einer aktiven Szene sind. Damit sie dir dort trotzdem antworten, schalte auf der Karte **Antworten hier erlauben** ein. Die Einstellung ist standardmäßig aus. Ist es an, antworten Szenen-Charaktere, wenn du ihnen schreibst, schicken aber weiterhin nicht von sich aus Nachrichten.

## Eine Szene starten

Bevor du anfängst: Öffne einen Conversation-Chat, in dem schon ein paar Nachrichten stehen. Siehe [Conversation Mode: Erste Schritte](../conversation/getting-started.md).

1. Tippe ins Nachrichtenfeld `/scene` und eine kurze Beschreibung. `/rp` bewirkt dasselbe. Zum Beispiel: `/scene we sneak into the old library at midnight`
2. Drück <kbd>Enter</kbd>. **Einrichtung des Szenen-Prompts** öffnet sich.
3. Siehst du **Scene persona** (Szenen-Persona), wähle, wer dich spielt. **Use the Conversation persona** (Persona der Conversation verwenden) behält die Persona der Conversation bei.
4. Siehst du **Scene characters** (Szenen-Charaktere), lass **Let the scene planner choose characters** (Charaktere vom Szenenplaner wählen lassen) an, damit Marinara auswählt. Oder schalte es aus und wähle mindestens einen Charakter.
5. Wähle ein **Prompt-Preset**. Lass es auf **Keine**, um das Preset deines Standard-[Chat-Setups](../chats/settings-profiles.md#choosing-the-default-chat-setup) für Roleplay zu verwenden. Marinara merkt sich deine Auswahl für die nächste Szene.
6. Wähl unter **POV** (Erzählperspektive) **First Person**, **Second Person** oder **Third Person**.
7. Wähl unter **Tense** (Zeitform) **Past**, **Present** oder **Future**.
8. Optional: Schreib Notizen in **Extra instructions** (zusätzliche Anweisungen), um die Szene zu lenken.
9. Klick auf **Szene planen**.

Die Szene öffnet sich als neuer Roleplay-Chat in deiner Chatliste, mit einer Eröffnungsnachricht, die die Situation setzt. Klick im Einrichtungsfenster auf **Cancel** (Abbrechen), um abzubrechen, ohne eine Szene anzulegen.

`/scene` allein funktioniert auch, wenn die Conversation genug Vorgeschichte hat. Hat die Conversation noch keine Nachrichten, bittet Marinara dich, erst eine Beschreibung zu ergänzen oder zu chatten.

Ein Charakter kann auch vorschlagen, eine Szene zu starten. Neben seiner Antwort erscheint dann eine Einladung **Set up scene** (Szene einrichten). Klick darauf, um **Einrichtung des Szenen-Prompts** zu öffnen, und mach dann ab Schritt 3 weiter. **Cancel** schließt die Einrichtung, und die Einladung bleibt verfügbar, auch nach einem Neuladen.

So beginnt die Szene:

- Sie beginnt mit deinem Standard-Chat-Setup für Roleplay, wie jeder neue Roleplay-Chat. Ein [Chat-Setup](../chats/settings-profiles.md) ist eine gespeicherte Zusammenstellung von Chat-Einstellungen.
- Marinara postet zuerst bis zu zwei Erzählernachrichten: einen kurzen Hinweis, wie die Szene zu spielen ist, und danach die Beschreibung der Szene. Enthält der Szenenplan keinen Hinweis oder keine Beschreibung, entfällt die jeweilige Nachricht.
- Bei einem einzelnen Charakter ist die Eröffnung im Tonfall dieses Charakters verfasst, mit gesprochenen Worten in doppelten Anführungszeichen, sofern deine Schreibanweisungen keinen anderen Stil vorgeben.
- In einer Gruppenszene richtet sich der Einstieg nach dem Gruppenmodus des Chat-Setups. **Zusammengeführt (Erzähler)** ist der Standard: Eine Antwort spricht für alle Charaktere. Im Modus **Einzeln** schreibt der Charakter, der die Szene eröffnet, den Einstieg. Siehe [Gruppenchats](../chats/group-chats.md#choose-who-speaks).

## Die Szenenleiste nutzen

In einer Szene steuern die Schaltflächen in der Leiste über dem Nachrichtenfeld, was mit der Szene passiert. Welche Schaltflächen erscheinen, hängt davon ab, ob die Szene aus einem Conversation-Chat gestartet wurde.

| Schaltfläche | Funktion |
| --- | --- |
| **Zurück zur Unterhaltung** | Bringt dich zurück in den Conversation-Chat, der die Szene gestartet hat. Die Szene bleibt offen. Erscheint nur, wenn die Szene aus einem Conversation-Chat gestartet wurde. |
| **End Scene** (Szene beenden) | Speichert eine Zusammenfassung und schließt die Szene ab. Klick bei **End and save summary?** auf **Yes**. |
| **Discard** (verwerfen) | Löscht die Szene und speichert nichts. Klick bei **Discard scene?** auf **Yes**. |
| **Convert** (umwandeln) | Macht aus der Szene ein eigenständiges Roleplay. Siehe unten. |

Um die Szene zu beenden, klick auf **Szene beenden** und dann bei **Beenden und Zusammenfassung speichern?** auf **Ja**. Die Schaltfläche zeigt **Wird gespeichert…**, während Marinara eine kurze Zusammenfassung als Erinnerung in die Conversation schreibt, und bringt dich dann dorthin zurück. **Nein** hält die Szene offen. **Verwerfen** behält nichts. Beenden und Verwerfen entfernen die Szene aus deiner Conversation.

## Festlegen, wie die Szenenzusammenfassung geschrieben wird

Die Zusammenfassung folgt dem **Scene Summary Prompt**: den Anweisungen, die nach den Szenennachrichten an das Modell gehen. Standardmäßig verlangt er eine lebendige, knappe Zusammenfassung mit höchstens 200 Wörtern. Diese Einstellungen gelten für jede Szene und sind von den Roleplay-Prompts für **Chat-Zusammenfassung** getrennt. Siehe [Erinnerungen](../agents/memory.md#summaries-in-roleplay).

1. Öffne in der Szene die **Chat-Einstellungen** und gehe zum Abschnitt **Scene Summary Prompt**. Das Zahnrad neben **Ja** und **Nein** bei **Beenden und Zusammenfassung speichern?** öffnet ihn ebenfalls.
2. Klick auf **Save as template**, gib einen Namen ein und klick im geöffneten Fenster auf **Save as template**. Den eingebauten Standard kannst du nicht ändern, deshalb bearbeitest du deine eigene Kopie.
3. Bearbeite den Text unter **Scene Summary Prompt**. Änderungen werden gespeichert, wenn du außerhalb des Felds klickst.
4. Gib unter **Maximum words** eine Zahl ein. `{{maxWords}}` in den Anweisungen wird durch diese Zahl ersetzt.

Um Prompts zu wechseln, wähle neben **Scene Summary Prompt** eine gespeicherte Vorlage oder **Built-in default**. **Vorlage löschen** entfernt die gewählte Vorlage. **Standardwerte wiederherstellen** stellt den eingebauten Standard und 200 Wörter wieder her und behält deine Vorlagen.

## Eine Szene ab einer Nachricht klonen

So kopierst du eine Szene bis zu einer bestimmten Nachricht und spielst sie getrennt weiter, während das Original offen bleibt:

1. Zeig mit der Maus auf die Nachricht, ab der du verzweigen willst.
2. Klick auf ihre Aktion **Clone from here** (ab hier klonen).

Marinara legt ein neues, eigenständiges Roleplay mit den Nachrichten bis einschließlich dieser an, zeigt eine Bestätigung und öffnet es.

## Eine Szene in ein Roleplay umwandeln

Nutze **Convert**, wenn aus einer Szene eine Geschichte geworden ist, die du als normales Roleplay behalten willst.

1. Klick in der Szenenleiste auf **Convert**.
2. Lies die Frage **Convert this scene into a standalone roleplay?** Die Umwandlung macht aus der Szene einen neuen Roleplay-Chat und löst die ursprüngliche Szene von ihrer Conversation. Weder eine Szenen-Zusammenfassung noch eine Erinnerung für einen Charakter wird zurückgeschrieben.
3. Klick auf **Convert** oder auf **Cancel**, um nichts zu ändern.

Beim Klonen bleibt die ursprüngliche Szene offen. Beim Umwandeln nicht.

## Die Altersfreigabe einer Szene

Wenn Marinara eine Szene plant, stuft es sie anhand ihres Inhalts als **SFW** oder **NSFW** ein. Die Inhaltsregeln der Szene folgen dieser Altersfreigabe. Eine Szene, die aus einem Game-Mode-Chat gestartet wird, richtet sich stattdessen nach dem Spiel: nach dessen Altersfreigabe, Richtlinien zur Altersfreigabe, Gewaltstufe, Erzählstil und inhaltlichen Grenzen. Siehe [Erzählstil, Gewalt und inhaltliche Grenzen](../game/story-settings.md#story-style-violence-and-content-boundaries).

## Szenen und verknüpfte Chats

Eine Szene steht für sich. Sie zieht keinen Kontext aus einer verknüpften Conversation, auch dann nicht, wenn der übergeordnete Chat das tut, und sie ignoriert die kurzen Steuerungshinweise, die eine verknüpfte Conversation an ein verknüpftes Roleplay schicken kann. Für eine dauerhafte Verbindung in beide Richtungen zwischen einer Conversation und einem Roleplay nimm einen verknüpften Chat. Siehe [Eine Conversation mit einem Roleplay oder Game verknüpfen](../chats/connected-chats.md).

## Verwandte Anleitungen

- [Roleplay Mode: Erste Schritte](getting-started.md)
- [Chat-Verzweigungen](../chats/branches.md)
- [Eine Conversation mit einem Roleplay oder Game verknüpfen](../chats/connected-chats.md)
