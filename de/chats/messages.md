# Aktionen für Nachrichten: bearbeiten, löschen, Swipes, neu generieren

Jede Nachricht, deine wie die der KI, hat eine Werkzeugleiste. Darüber bearbeitest du eine einzelne Nachricht, löschst sie, generierst sie neu, verbirgst sie oder legst ab ihr eine Verzweigung an.

Am Computer erscheint die Werkzeugleiste, wenn du auf eine Nachricht zeigst. In Roleplay zeigt sie **Bearbeiten**, **Kopieren**, **Ab hier verzweigen** und **⋯** (**Weitere Aktionen**); **Neu generieren** und die Swipe-Pfeile stehen unter der Antwort. In Conversation zeigt sie schnelle Reaktionen, **Antworten** und **⋯**; **Bearbeiten** liegt im Menü **⋯**. Bei der neuesten Antwort bleiben **Neu generieren** und die Swipe-Pfeile sichtbar, ohne dass du darauf zeigst. Auf dem Telefon oder Tablet hältst du eine Nachricht gedrückt: Dieselben Aktionen öffnen sich in einem Menü. Unter der neuesten Antwort stehen außerdem **Neu generieren**, die Swipe-Pfeile und **⋯**. Ein Tippen auf **⋯** öffnet dieses Menü (praktisch mit VoiceOver oder TalkBack, wo ein Doppeltippen als Tippen zählt).

Während du die neueste Nachricht liest, bleibt der Chat an dieser Stelle, auch wenn sich die Fenstergröße ändert, du ein Tablet drehst oder eine Antwort nach einer Bearbeitung länger wird. Scrollst du nach oben, erscheint über dem Nachrichtenfeld ein runder Pfeil **Zur neuesten Nachricht springen**, der dich wieder nach unten bringt.

## Die Nachrichten-Werkzeugleiste

Am häufigsten gebraucht:

- **Edit** (bearbeiten) ändert den Nachrichtentext.
- **Regenerate** (neu generieren) bittet das Modell um eine neue Fassung einer KI-Antwort. Jede Fassung heißt Swipe.
- **Delete** (löschen) entfernt die Nachricht.

Die Schaltflächen sind Symbole. Ihre Beschriftungen stehen unten. Manche erscheinen nur in bestimmten Situationen.

| Schaltfläche | Funktion |
| --- | --- |
| **Copy** (kopieren) | Kopiert den Nachrichtentext. |
| **Edit** | Öffnet die Nachricht zum Bearbeiten. |
| **Regenerate** | Erzeugt einen neuen Swipe (eine weitere Fassung der Antwort). Nur bei KI-Nachrichten. Außerdem bei deinen Nachrichten in Roleplay und bei deinen Impersonate-Nachrichten in Conversation. |
| **Delete** | Löscht die Nachricht. |
| **Translate** / **Hide translation** (Übersetzen / Übersetzung ausblenden) | Übersetzt die Nachricht in deine Sprache und blendet die Übersetzung danach wieder aus. |
| **Add reaction** (Reaktion hinzufügen) | Öffnet eine Emoji-Auswahl. Nur in Conversation. |
| **Sprecher ändern** | Nur in Gruppenchats. Ordnet eine KI-Nachricht einem anderen Charakter zu, in Roleplay auch dem Erzähler. Siehe [Ändern, wer eine Nachricht gesagt hat](#change-who-said-a-message). |
| **Hide from AI** / **Unhide from AI** (vor der KI verbergen / wieder für die KI sichtbar machen) | Schickt diese Nachricht nicht mehr an das Modell oder wieder mit. In einem Roleplay-Gruppenchat heißt der Eintrag **Wähle, vor wem dies verborgen wird** und öffnet eine Charakterauswahl. |
| **Bookmark, pin or note** (Lesezeichen, anheften oder Notiz) | Setzt ein Lesezeichen auf die Nachricht, heftet sie an, damit sie auch jenseits des Verlaufslimits im Prompt bleibt (bis zu 10 pro Chat), oder fügt eine **Private note** (private Notiz) hinzu. Das Modell sieht eine Notiz nie, es sei denn, du schaltest **Erzähler sieht die Notiz** ein. Das funktioniert in Chats mit einem Charakter und in Gruppenchats mit einzelnen Antworten. |
| **Masken** | Nur in Roleplay, wenn der Befehl **Masken** eingeschaltet ist. Zeigt die Wahrheit hinter den maskierten Formulierungen der Nachricht, damit du sie lesen, ändern oder entfernen kannst. Siehe [Eine Wahrheit hinter einer Formulierung verbergen](../roleplay/commands.md#hide-a-truth-behind-a-phrase). |
| **Branch from here** (ab hier verzweigen) | Kopiert den Chat bis zu dieser Nachricht in eine neue Verzweigung. Nicht in Szenen-Chats. |
| **Clone from here** (ab hier klonen) | Kopiert einen Szenen-Chat bis zu dieser Nachricht in ein neues Roleplay. Nur in Szenen-Chats. |
| **Peek prompt** (Prompt einsehen) | Zeigt genau den Prompt für diese Antwort. Nur bei der neuesten KI-Nachricht. |
| **Stored guidance** (gespeicherte Vorgabe) | Zeigt die Vorgabe, die diese Antwort gelenkt hat. Nur bei Antworten, die mit einer Vorgabe oder per Impersonate entstanden sind. |
| **View model thoughts** (Gedanken des Modells anzeigen) | Öffnet die verborgene Gedankenspur des Modells. Nur wenn das Modell eine zurückgegeben hat. |
| **Show original before rewrite** / **Show rewritten version** (Original vor der Überarbeitung anzeigen / überarbeitete Fassung anzeigen) | Wechselt zwischen ursprünglichem und überarbeitetem Text, wenn ein Agent (ein Helfer, der neben den Antworten mitläuft) die Nachricht umgeschrieben hat. |
| **Als neuen Anfang markieren** | Nur in Roleplay. Lässt das Gedächtnis des Modells für diesen Chat bei dieser Nachricht beginnen, wenn Advanced Memory (die Langzeitgedächtnis-Funktion von Marinara) eingeschaltet ist. Siehe [Advanced Memory](../agents/memory.md). |
| **Sprechen pausieren** / **Sprechen fortsetzen** / **Sprechen neu starten** (Sprachausgabe anhalten / fortsetzen / neu starten) | Steuert die gesprochene Audioausgabe, wenn Text to Speech (eine Stimme liest Nachrichten vor) eingeschaltet ist und gerade spricht. |

Mehr dazu: [Peek Prompt](peek-prompt.md), [Chat-Verzweigungen](branches.md), [Szenen](../roleplay/scenes.md) (ein Szenen-Chat ist ein kurzes Roleplay, das von einem Chat abzweigt), [Nachrichtenübersetzung](../integrations/message-translation.md), [Text to Speech (TTS) einrichten](../media/tts-setup.md), [Geführte Generierung und Impersonate](guided-and-impersonate.md), [private Notizen](../roleplay/commands.md#your-private-notes).

## Eine Nachricht bearbeiten

1. Öffne die Nachricht zum Bearbeiten:
   - Klick in Roleplay an der Nachricht auf **Bearbeiten** (den Stift).
   - Klick in Conversation an der Nachricht auf **⋯** (**Weitere Aktionen**) und dann auf **Bearbeiten**.
   - Halte auf dem Telefon oder Tablet die Nachricht gedrückt und tippe auf **Bearbeiten**.
2. Ändere den Text.
3. Klick auf **Speichern** (**speichern** in Conversation) oder drück <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> auf einem Mac). <kbd>Enter</kbd> allein beginnt eine neue Zeile. Am Computer zeigen die Schaltflächen die Tasten: **Esc abbrechen** und **Ctrl+Enter speichern**.
4. Um ohne Speichern abzubrechen, klick auf **Abbrechen** (**abbrechen** in Conversation) oder drück <kbd>Esc</kbd>.

Mit zwei Einstellungen unter **Einstellungen → Chatten → Bearbeiten & Swipes** startest du eine Bearbeitung schneller. Beide sind standardmäßig an.

- **Pfeiltaste nach oben bearbeitet letzte Nachricht**: Drück bei leerem Eingabefeld <kbd>Up</kbd>, um die neueste Nachricht zu bearbeiten, ob von dir oder der KI. <kbd>Ctrl</kbd>+<kbd>Up</kbd> bearbeitet stattdessen deine eigene neueste Nachricht. Der Cursor steht am Textende. Nach dem Speichern oder Abbrechen bist du wieder im Eingabefeld.
- **Doppelklick bearbeitet Nachrichten**: Doppelklick oder Doppeltipp auf eine Roleplay-Nachricht.

<a id="delete-a-message"></a>

## Eine Nachricht löschen

1. Klick an der Nachricht auf **Delete**. Das Dialogfenster **Nachricht löschen** öffnet sich.
2. Wähl eine Option.

| Option | Funktion |
| --- | --- |
| **Delete only this swipe (1/3)** | Entfernt den Swipe, den du gerade siehst. Erscheint nur bei mehr als einem Swipe. |
| **Delete all other swipes** (alle anderen Swipes löschen) | Behält den Swipe, den du gerade siehst, und entfernt den Rest. Erscheint nur bei mehr als einem Swipe. |
| **Delete this message** (diese Nachricht löschen) | Entfernt die Nachricht samt allen Swipes. |
| **Delete more** (mehr löschen) | Wählt diese Nachricht und alle darunter aus und öffnet die Auswahlleiste. |
| **Cancel** | Schließt das Dialogfenster. |

Klick in der Auswahlleiste auf Nachrichten, um sie hinzuzufügen. **Alle Nachrichten darüber auswählen** und **Alle Nachrichten darunter auswählen** erweitern die Auswahl, **Auswahl aufheben** leert sie, und **Ausgewählte löschen** löscht die ausgewählten Nachrichten. Die Leiste zeigt, wie viele ausgewählt sind.

Gelöschte Nachrichten landen im Papierkorb des Chats. Um eine zurückzuholen, klick im Hinweis auf **Rückgängig** oder nutze innerhalb von 30 Tagen **Wiederherstellen** im Tab **Papierkorb** der Nachrichtensuche des Chats.

## Swipes: alternative Antworten

Ein Swipe ist eine Version einer KI-Antwort. Eine Nachricht kann mehrere enthalten, damit du Antworten vergleichen und die behalten kannst, die dir gefällt. In Conversation und Roleplay haben KI-Antworten eine Swipe-Steuerung, die den aktiven Swipe und die Gesamtzahl anzeigt, etwa „2/4“. Soll sie erst erscheinen, wenn eine Nachricht mindestens zwei Swipes hat, schalte **Swipe-Menü immer anzeigen** unter **Einstellungen → Darstellung** aus.

- **Previous swipe** (voriger Swipe) und **Next swipe** (nächster Swipe) blättern durch die Swipes.
- Das Zahlenfeld springt zu einem Swipe. Tipp eine Nummer ein und drück <kbd>Enter</kbd>. Seine Beschriftung lautet **Jump to swipe 1-N**.
- Beim neuesten Swipe wird die Vorwärts-Schaltfläche zu **Generate next swipe** (nächsten Swipe generieren) und erzeugt einen neuen Swipe.

Den letzten Swipe kannst du nicht löschen. Die App meldet dann „Cannot delete the last remaining swipe“. Nimm stattdessen **Diese Nachricht löschen**.

<a id="touch-gestures"></a>

## Touch-Gesten

Im neuen Layout auf einem Handy oder Tablet ersetzen Swipes und langes Drücken die Schaltflächen, die am Computer beim Darüberzeigen erscheinen.

- **Wisch die neueste Antwort** nach links oder rechts, um zwischen ihren Swipes zu wechseln. Wischst du nach dem letzten weiter nach links, fragt die App „Generate a new reply?“, bevor sie eine neue Antwort erzeugt, denn diese kostet eine Anfrage.
- **Wisch den Titel** in der oberen Leiste nach links oder rechts, um zwischen deinen offenen Tabs zu wechseln. Home zählt als Tab vor dem ersten. Das funktioniert im Handy-Layout, das ein Tablet im Hochformat verwendet; im Querformat zeigt ein Tablet stattdessen die Tab-Leiste.
- **Wisch einen Chat** in der Chat-Liste nach links, um **Pin**, **Rename**, **Tags** und **Delete** anzuzeigen.
- **Drück lange auf eine Nachricht**, um ihre Aktionen aufzurufen: Regenerate, Edit, Copy, Branch und die übrigen. Dabei wird kein Text markiert. Um einen Teil einer Nachricht zu kopieren, öffne **Edit** und markiere die Wörter dort. Bei der neuesten Antwort öffnet **⋯** darunter dieselben Aktionen mit einem Tippen.
- **Drück lange auf einen Chat** in der Chat-Liste, um dieselben Aktionen aufzurufen.

Schalte die Wischgesten mit **Wischgesten auf Touchscreens** auf einem Handy unter **Einstellungen › Touch-Gesten** oder auf einem Tablet am Ende von **Einstellungen › Allgemein** aus. Langes Drücken funktioniert in beiden Fällen weiter. Siehe [Tastenkürzel und Gesten](../home/shortcuts-and-gestures.md#turning-swipes-off).

Beim ersten Öffnen von Marinara auf einem Telefon, Tablet oder Computer zeigt eine kurze Tour, wo du auf diesem Gerät was findest, einschließlich der Gesten auf Touchscreens. Nach der ersten Antwort eines Chats kann ein kleiner Tipp erscheinen; pro Besuch zeigt ein Chat höchstens einen. Die Hilfe des jeweiligen Chat-Modus öffnest du über **What's on this screen?** in den Chat-Einstellungen (siehe [Hilfe für jeden Chat-Modus](../home/tutorial.md#help-for-each-chat-mode)). Unter **Einstellungen › Allgemein › Bestätigungen & Hilfe › Einführungen** kannst du die Tour erneut starten oder die Tipps zurücksetzen.

## Ältere Nachrichten lesen

Ein Chat öffnet sich bei seinen neuesten Nachrichten. Scroll in Conversation und Roleplay ganz nach oben: Die nächsten älteren Nachrichten werden zweimal von selbst geladen. Scroll danach weiter über den oberen Rand hinaus oder zieh mit dem Finger nach unten. Neben **Weiterziehen** füllt sich ein Ring. Sobald dort **Zum Laden loslassen** steht, lass los. Du kannst auch oben auf **Mehr laden** klicken. Deine Leseposition bleibt erhalten.

In einem langen Chat stellt Marinara immer nur einen Teil dar. Wenn du weit zurückgegangen bist, bringen dich **Neuere anzeigen** und **Neueste** unten wieder nach vorn. Wie viele Nachrichten auf einmal geladen werden, stellst du mit **Nachrichten pro Seite** unter **Einstellungen → Chatten** ein.

<a id="regenerate-continue-and-retry"></a>

## Neu generieren, fortsetzen und erneut versuchen

Diese drei sehen ähnlich aus, tun aber Unterschiedliches.

| Aktion | Ergebnis |
| --- | --- |
| **Regenerate** | Ein neuer Swipe. Das Original bleibt erhalten. Auf einem Touchscreen fragt die App nur beim ersten Mal „Neue Antwort generieren?“; am Computer fragt sie nie. Nachdem du **Generieren** gewählt hast, fragt sie nicht erneut (mit **Vor Neugenerierung auf Touchscreens nachfragen** unter **Einstellungen › Chatten › Bearbeiten & Swipes** schaltest du die Rückfrage wieder ein). Ist **Use drafts to guide replies** eingeschaltet und enthält das Nachrichtenfeld Text, heißt die Schaltfläche **Neu generieren (geführt)**. |
| **Weiterschreiben** (oder `/continue`) | Mehr Text in derselben Nachricht, ohne neuen Swipe. |
| Leeres **Send** (Senden) | Eine frische Antwort. |

### Eine Antwort fortsetzen

Öffne **⋯** an der letzten KI-Antwort und wähle **Weiterschreiben** (halte auf einem Handy oder Tablet die Nachricht gedrückt). Das Modell macht dort weiter, wo seine letzte Antwort aufgehört hat. Der neue Text wird in dieselbe Nachricht gestreamt, in den Swipe, den du gerade ansiehst. Weiterschreiben erscheint nur an der letzten Nachricht des Chats, wenn sie eine KI-Antwort ist.

Damit Weiterschreiben direkt an der Nachricht bleibt, wähle es unter **Einstellungen → Chatten → Nachrichtenschaltflächen** aus. Die Schaltfläche sitzt unter der Nachricht neben **Neu generieren**.

Du kannst auch `/continue` (oder `/cont`) ins Eingabefeld tippen und abschicken:

```text
/continue
```

Marinara setzt eine Leerzeile vor den neuen Text. Soll er direkt am letzten Zeichen ansetzen, schalte **Einstellungen → Chatten → Antworten → Vor dem Text von Weiterschreiben eine neue Zeile einfügen** aus.

### Mit leerem Send erneut versuchen

Ist die letzte Nachricht von dir und das Eingabefeld leer, versucht **Send** es erneut, statt etwas zu senden. In Roleplay startet ein leeres **Send** außerdem einen neuen Zug, wenn die KI schon geantwortet hat. Es ergänzt nie die vorherige Antwort. Siehe [Nachrichten senden und streamen](sending-and-streaming.md#retry-without-retyping).

## Eine Nachricht vor der KI verbergen

Klick auf **Hide from AI**, um eine Nachricht in späteren Zügen aus dem Prompt herauszuhalten. Für dich bleibt sie sichtbar, mit der Markierung **Hidden from AI**. Klick auf **Unhide from AI**, um sie wieder mitzuschicken.

In einem Roleplay-Gruppenchat heißt der Eintrag **Wähle, vor wem dies verborgen wird** (oder **Ändern, vor wem dies verborgen ist**, wenn die Nachricht bereits verborgen ist) und öffnet eine Avatar-Auswahl. Wähl den Gruppen-Avatar, um die Nachricht vor allen zu verbergen, oder einen oder mehrere Charaktere, um sie nur vor diesen zu verbergen. Eine durchgestrichene Augenmarkierung an der Nachricht zeigt, wer sie nicht sehen kann. In einem Chat mit nur einem Charakter verbirgt die Schaltfläche die Nachricht direkt oder macht sie wieder sichtbar.

Verbirgst du eine Nachricht vor einem Charakter, und enthält sie eine Flüsternachricht an ihn, erhält er diese trotzdem, aber nicht den Rest der Nachricht. Verbirgst du sie vor allen, entfallen auch die Flüsternachrichten. Siehe [Flüstern und Geheimnisse](../roleplay/commands.md#whispers-and-secrets).

Einen Bereich verbirgst du mit `/hide` und `/unhide`. Siehe [Slash-Befehle](slash-commands.md). Die Nachrichtennummern beginnen bei 1 mit der ersten Nachricht.

Ist in Advanced Memory **Entscheiden, wer neue Nachrichten sieht** eingeschaltet, werden neue Nachrichten in einem Gruppenchat, in dem die Charaktere einzeln nacheinander antworten, automatisch vor abwesenden Charakteren verborgen. Deine eigene Auswahl hat immer Vorrang. Siehe [Entscheiden, wer neue Nachrichten sieht](../agents/advanced-memory.md#deciding-who-sees-new-messages).

<a id="change-who-said-a-message"></a>

## Ändern, wer eine Nachricht gesagt hat

In einem Gruppenchat kannst du eine KI-Nachricht einem anderen Sprecher zuordnen, ohne sie zu löschen.

1. Öffne **⋯** (**Weitere Aktionen**) an der Nachricht und klick auf **Sprecher ändern**. Am Computer kannst du die Nachricht auch mit der rechten Maustaste anklicken.
2. Wähl einen Charakter. In Roleplay kannst du auch **Narrator** (Erzähler) wählen.

Die Nachricht zeigt den neuen Sprecher, und in späteren Zügen gilt sie als seine. Text, Swipes, Gedanken des Modells und Zeitangabe bleiben gleich.

- Alle Swipes, die die Nachricht jetzt hat, wechseln mit, auch wenn verschiedene Sprecher sie geschrieben haben. Ein Swipe, den du später generierst, gehört dem, der ihn schreibt.
- War die Nachricht vor dem gewählten Charakter verborgen, kann er sie wieder lesen.
- Eine **Grouped**-Nachricht in Conversation, die ihre Sprecher im Text nennt, hat keine Schaltfläche **Change speaker**. Bearbeite stattdessen die Namen im Text.

## Die Karte eines Charakters über eine Nachricht öffnen

Klick oder tippe auf das Bild eines Charakters neben seiner Nachricht, um es in voller Größe zu sehen. Die Schaltfläche **Charakterkarte von {name} öffnen** (das Personensymbol) schließt die Bildansicht und öffnet die Karte dieses Charakters. So kannst du ihn bearbeiten, ohne den Umweg über die Chat-Einstellungen zu nehmen. Bei einer Gruppenantwort mit wechselnden Bildern öffnet sie den Charakter, der beim Tippen angezeigt wurde.

<a id="message-display-toggles"></a>

## Anzeigeschalter für Nachrichten

Diese Schalter findest du unter **Einstellungen → Chatten → Nachrichteninfos**.

| Schalter | Standard | Was er zeigt |
| --- | --- | --- |
| **Show message numbers** (Nachrichtennummern anzeigen) | Aus | Eine Nummer an jeder Nachricht – dieselben Nummern, die `/goto`, `/hide` und `/unhide` verwenden. |
| **Show token usage on messages** (Token-Verbrauch an Nachrichten anzeigen) | Aus | Prompt- und Antwort-Tokens jeder KI-Antwort (Tokens sind kleine Textstücke, die das Modell zählt), dazu Cache-Treffer und Antwortzeit, wenn verfügbar. |
| **Show model name on messages** (Modellnamen an Nachrichten anzeigen) | Aus | Das Modell, das die jeweilige Antwort geschrieben hat. |
| **Show when older messages were left out** | An | Einen Hinweis unter einer Antwort, etwa „1109 older messages not sent“, wenn ältere Nachrichten nicht in den Prompt gepasst haben. Hinweise auf eine abgeschnittene oder leere Antwort erscheinen immer. |

## Verwandte Anleitungen

- [Nachrichten senden und streamen](sending-and-streaming.md): Antworten senden, stoppen und erneut versuchen.
- [Chat-Verzweigungen](branches.md): **Branch from here** und die Liste der Verzweigungen.
- [Geführte Generierung und Impersonate](guided-and-impersonate.md): geführtes Neugenerieren und gespeicherte Vorgaben.
- [Slash-Befehle – Referenz](slash-commands.md): `/continue`, `/hide`, `/unhide` und `/goto`.
