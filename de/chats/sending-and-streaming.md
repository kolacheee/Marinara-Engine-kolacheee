# Nachrichten senden und streamen

Tipp eine Nachricht, schick sie ab und sieh zu, wie die Antwort erscheint. In dieser Anleitung erfährst du, wie du sendest, Dateien anhängst, Antworten streamst, eine Antwort stoppst, es erneut versuchst und eine Fehlermeldung liest.

## Eine Nachricht senden

Bevor du anfängst: Dein Chat braucht ein Modell. Siehe [Verbindung zu einem KI-Anbieter herstellen](../connections/connecting-to-a-provider.md).

1. Tipp in die Eingabeleiste unten im Chat.
2. Klick auf **Senden**. In Roleplay drückst du <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>⌘</kbd>+<kbd>Enter</kbd> auf einem Mac). In Conversation und Game drückst du <kbd>Enter</kbd>. Darauf weisen auch der Platzhalter im Nachrichtenfeld und ein einmaliger Tipp hin.

Deine Nachricht erscheint, dann erscheint die Antwort während des Schreibens im Tempo, das unter **Streaming-Geschwindigkeit** eingestellt ist. Pro Chat kann immer nur eine Antwort gleichzeitig entstehen. Während eine Antwort streamt, wird **Send** zur Stopp-Schaltfläche.

Wenn es nicht funktioniert hat: Ist für den Chat kein Modell eingestellt, schlägt die Antwort sofort fehl, mit dem Hinweis, dass keine Verbindung eingerichtet ist. Wähl eine in den [Chat-Einstellungen](chat-settings.md).

### Send on Enter

Du findest die Einstellung unter **Einstellungen → Chatten → Nachrichtenbox**. Pro Chat-Modus gibt es einen Schalter, dessen Einstellung auf dem jeweiligen Gerät gespeichert wird. So können Handy und Computer unterschiedliche Einstellungen haben.

| Chat-Modus | Standard | Wenn aus |
| --- | --- | --- |
| Roleplay | Aus | <kbd>Enter</kbd> fügt einen Zeilenumbruch ein; <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> auf dem Mac) sendet, ebenso wie **Senden**. |
| Conversations | An | <kbd>Strg</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> auf dem Mac) sendet. |
| Game | An | <kbd>Strg</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> auf dem Mac) sendet. |

Bei Roleplay ist die Einstellung standardmäßig aus, weil Roleplay-Nachrichten oft lang sind und Zeilenumbrüche brauchen. Professor Mari hat einen eigenen Schalter, **Enter sends to Professor Mari** (Enter sendet an Professor Mari), unter **Settings → General → Professor Mari**.

## Bilder und Dateien anhängen

1. Tippe auf die Plus-Schaltfläche in der Eingabeleiste. Ihr Menü öffnet sich: am Computer über der Schaltfläche, auf einem Handy als Panel vom unteren Bildschirmrand. Auf dem Telefon werden die Plus-Schaltfläche und die Schaltfläche **Modell und Persona** beim Tippen zu einer Pfeilschaltfläche zusammengefasst, damit mehr Platz für deinen Text bleibt. Tippe auf den Pfeil, um sie wieder einzublenden.
2. Wähl **Dateien oder Fotos anhängen** und such eine Datei aus. Sie erscheint als kleiner Chip über dem Eingabefeld.
3. Sende wie gewohnt.

Du kannst ein Bild oder eine Datei auch in das Nachrichtenfeld einfügen oder darauf ziehen, ohne das Menü zu öffnen.

Marinara akzeptiert Bilder, PDF-Dateien und reine Textdateien (`.txt`, `.md`, `.markdown`, `.json`, `.jsonl`, `.csv`, `.log`, `.xml`, `.yaml`, `.yml`). Jede Datei darf höchstens 20 MB groß sein. Eine größere Datei oder einen nicht unterstützten Typ lehnt Marinara mit einem Hinweis ab.

Um stattdessen ein Bild zum Senden zu erstellen, siehe [Ein Bild generieren](#generate-a-picture).

Ein Bild sieht ein Modell nur, wenn es Bilder verarbeiten kann (Vision). Bei einem reinen Textmodell schalte **Image captioning** (Bildbeschreibung) unter **Chat-Einstellungen → Erweiterte Parameter** ein. Standardmäßig ist es aus. Marinara beschreibt dann jedes Bild mit einem Modell deiner Wahl in Textform und schickt diese Beschreibung statt des Bildes.

## Ein Bild generieren

**Bild generieren** im Abschnitt **Anhängen und mehr** des Plus-Menüs erstellt mit deiner Bildverbindung ein Bild und hängt es an deine nächste Nachricht an. Auch `/photo` öffnet es; alles nach dem Befehl wird zur Beschreibung.

1. Beschreibe das Bild unter **What it shows**. Die Beschreibung geht unverändert zusammen mit dem Stilprofil und Kunststil des Chats an das Bildmodell.
2. Optional: Hake unter **Who's in it** die Charaktere im Bild an und **Me** für deine Persona. Ihr Aussehen wird zur Beschreibung hinzugefügt.
3. Optional: Schalte **Write the prompt for me** ein. Das Prompt-Modell des Chats macht dann aus deiner Beschreibung und dem Aussehen der ausgewählten Personen den Bild-Prompt, statt deinen Text unverändert zu senden. Es liest nur diese Angaben, nicht den Chat. Der Schalter wird für alle Chats gespeichert. Hat der Chat kein Prompt-Modell oder schlägt das Modell fehl, zeigt das Formular den Grund und es wird nichts gezeichnet.
4. Wähle eine **Shape**: **Square**, **Wide** oder **Tall**. Sie nutzen die Größen für **Porträts**, **Hintergründe** und **Illustrationen** unter **Bibliothek → Chat-Setups → Bildeinstellungen → Leinwände**, jeweils an die Form angepasst.
5. Wähle **Generieren**. Ein Bild kann eine Minute dauern. Ist **Prompts vor dem Senden prüfen** in den Einstellungen eingeschaltet, siehst du zuerst den Prompt und kannst ihn bearbeiten.
6. Wähle unter **How it's sent**, wie das Modell das Bild liest: **Sent in the chat** (das Modell liest, dass du es geschickt hast) oder **Reference for the narrator** (das Modell liest es als Referenzbild von dir, nicht als Teil der Geschichte). Bei jedem Öffnen des Formulars startet Conversation mit **Sent in the chat** und Roleplay mit **Reference for the narrator**. Deine Beschreibung ist das, was das Modell über das Bild liest.
7. Wähle **Anhängen**. Das Bild erscheint wie eine angehängte Datei als Chip über dem Eingabefeld und wird mit deiner nächsten Nachricht gesendet.

Vor dem Anhängen öffnet **Bearbeiten** das Bild im vollständigen Bildbetrachter. Dort kannst du es mit einem geänderten Prompt neu generieren oder, wenn deine Verbindung es unterstützt, durch Übermalen eines Bereichs bearbeiten. **Anhängen** verwendet das Bild, das der Betrachter zuletzt zeigt. **Change description** führt zum ersten Schritt zurück.

Jedes Bild, das du nicht anhängst, wird beim Schließen des Formulars gelöscht, auch wenn du den Chat wechselst oder die Seite neu lädst. So füllen Versuche nicht die Chat-Galerie. Das angehängte Bild bleibt in der Galerie.

Bei einem NovelAI-Bildmodell bekommt jede ausgewählte Person mit Bild-Tags eine eigene Bildbeschreibung. Ist **Write the prompt for me** eingeschaltet, schreibt das Prompt-Modell auch diese Beschreibungen. Die Prüfung zeigt sie an, und sie werden mit dem bestätigten Prompt zurückgegeben.

Ob die Avatare der Personen als Referenzbilder an das Bildmodell gesendet werden, richtet sich nach der eigenen Einstellung des Chats: in Conversation nach der Selfie-Einstellung, in Roleplay nach der des Illustrator und in Game nach der eigenen Game-Einstellung. Wurden sie gesendet, weist eine Zeile unter dem Bild darauf hin.

Ein angehängtes Bild behält seine Verknüpfung zur Galerie. Klick in der gesendeten Nachricht darauf, um es im Bildbetrachter zu öffnen. Dort wird **Neu generieren** angeboten und der Prompt angezeigt. Eine neue Version ersetzt das Bild in der Nachricht; löschst du es aus der Galerie, verschwindet es auch aus der Nachricht.

Conversation nutzt wie bei Selfies die Bildverbindung des Chats. Roleplay nutzt die Bildverbindung des Illustrator-Agenten. Gibt es keine, nutzt Marinara die Standard-Bildverbindung.

## Das Plus-Menü

Neben **Dateien oder Fotos anhängen** und **Bild generieren** bietet das Plus-Menü die meistgenutzten [Slash-Befehle](slash-commands.md) als Einträge an, damit du sie dir nicht merken musst.

| Abschnitt | Conversation | Roleplay |
| --- | --- | --- |
| **Anhängen und mehr** | **Dateien oder Fotos anhängen**, **Bild generieren** | **Dateien oder Fotos anhängen**, **Bild generieren** |
| **Fun** | **Selfie**, **Videonachricht**, **Spiele**, **Würfeln** | **Illustrieren**, **Video clip**, **Würfeln**, **Random event**, **HTML panel** |
| **Referenz** | **Mit @ verknüpfen** | keine |
| **Chat** | **Status**, **Remind me**, **New scene**, **Nachrichten**, **Prompt ansehen**, **Hilfe** | **Guide the reply**, **Verkörpern**, **Speak as**, **Text a character**, **New scene**, **Nachrichten**, **Prompt ansehen**, **Hilfe** |

- **Spiele**, **Random event**, **Prompt ansehen** und **Hilfe** werden sofort ausgeführt, als hättest du `/games`, `/random`, `/prompt` oder `/help` eingegeben. Dein bisheriger Text bleibt im Feld. **Prompt ansehen** öffnet die [Prompt-Vorschau](peek-prompt.md).
- Die anderen Befehlseinträge öffnen ein Formular: am Computer ein Fenster, auf einem Handy ein Panel vom unteren Bildschirmrand. Das Formular fragt nach den Einzelheiten und zeigt unter **Same as typing** den Befehl, den es ausführt. Seine Hauptschaltfläche führt den Befehl so aus, als hättest du ihn eingegeben, und dein bisheriger Text bleibt im Feld.
  - **Videonachricht** fragt nach dem Charakter. **Selfie** fragt, wer im Bild ist: Wähle beliebig viele Charaktere des Chats und **Me**, deine Persona. Die zuerst ausgewählte Person sendet das Selfie, die anderen sind mit im Bild. Außerdem wirst du gefragt, was das Bild zeigen soll.
  - **Guide the reply** fragt, wer antwortet, oder bietet **Anyone** an, und in welche Richtung die Geschichte gehen soll.
  - **Status** fragt nach dem Status und bei mehreren Charakteren im Chat auch nach dem Charakter.
  - **Würfeln** beginnt bei `1d20`, mit Schaltflächen von d4 bis d100. Du kannst beliebige Würfel eingeben, etwa `2d6+3`.
  - **Remind me** fragt nach der Wartezeit, in Stunden und Minuten oder über eine Schaltfläche wie **15 min**, und woran du erinnert werden möchtest.
  - **Verkörpern** (Roleplay) ist ein Untermenü, siehe [Untermenüs](#submenus-and-more). **Write it as a draft** legt die Antwort zuerst zum Bearbeiten in dein Nachrichtenfeld. **Post it** schreibt sie und sendet sie sofort. Beide nehmen eine optionale Anweisung an. **Impersonate prompt** zeigt die Anweisung, die Impersonate in diesem Chat verwendet. Du kannst sie ändern oder mit **Auf Standard zurücksetzen** wiederherstellen. Siehe [Gezielte Generierung und Impersonate](guided-and-impersonate.md).
  - **Speak as** (Roleplay) fragt, wer spricht, und nach einer Nachricht. Dateien, die im Eingabefeld angehängt sind, werden wie bei `/as` mit der Nachricht dieses Charakters gesendet. Lass die Nachricht leer und hänge nichts an, damit der Charakter seine eigene Antwort schreibt.
  - **Text a character** (Roleplay) fragt nach Empfänger und Text und bei einer verknüpften Conversation danach, ob der Text in den verknüpften oder einen privaten Chat geht. Siehe [Einem Charakter aus der Geschichte schreiben](connected-chats.md#text-a-character-from-the-story).
  - **New scene** fragt, was passiert. Lass es leer, um an das bisherige Gespräch anzuknüpfen. Wie `/scene` zweigt es eine Roleplay-Szene vom Chat ab.
  - **HTML panel** (Roleplay) fragt, was das Panel zeigen soll, mit vier Vorlagen: **Karte**, **Brief**, **Notice board** und **Charakterbogen**. Das Panel wird ohne Skripte gezeichnet. Es ist also ein Bild, kein Brett, auf dem du Figuren bewegen kannst.
  - **Nachrichten** ist ein Untermenü mit **Hide messages**, **Unhide messages** und **Go to message**. Die ersten beiden fragen nach einer Nachricht oder einer ersten und letzten, gezählt ab der ersten Nachricht im Chat. In Roleplay kann **Hide messages** sie nur vor einem einzelnen Charakter verbergen. **Go to message** fragt nach einer Nummer und scrollt dorthin.
  - **Illustrieren** kann einen Nachrichtenbereich als Grundlage nehmen, etwa 4 bis 9, dazu die Personen im Bild (beliebig viele Charaktere des Chats und **Me**, oder niemanden, damit die Szene entscheidet) und das gewünschte Motiv. Lass den Bereich leer, um die neuesten Nachrichten zu verwenden.
  - Bevor es etwas ausführt, zeigt ein Formular am Feld an, was fehlt, etwa bei einer Erinnerung ohne Nachricht.
  - Beim Schließen eines Formulars bleiben deine Eingaben für diesen Chat erhalten, bis du es ausführst.
  - Solange eine Antwort noch eintrifft, wartet die Schaltfläche des Formulars, bis sie fertig ist.
  - Zwei Charaktere mit demselben Namen lassen sich nicht auswählen, weil der Befehl sie nicht unterscheiden kann. Das gilt auch für einen Charakter, dessen Namen der Befehl als jemand anderen lesen würde, etwa einen namens Me bei **Selfie**. **Illustrieren** schreibt die Personen als Liste. Deshalb gilt es dort auch für Namen mit einem Komma oder Anführungszeichen und für **Me**, wenn ein Charakter den Namen deiner Persona trägt. **Selfie** kann ein Selfie als Charakter mit einem Komma oder Anführungszeichen im Namen senden, ihn aber nicht zur Liste der anderen hinzufügen: Das Formular weist darauf hin und bittet dich, ihn zuerst auszuwählen. **Illustrieren** lehnt außerdem Namen mit mehr als 100 Zeichen ab.
- **Mit @ verknüpfen** gibt `@` ein und öffnet die Liste der Charaktere im Chat, genau wie die Eingabe von `@`.

### Untermenüs und Mehr

Ein Eintrag mit einem Pfeil wie **Verkörpern** oder **Nachrichten** öffnet seine Auswahl an Ort und Stelle. Das Menü bleibt offen. Oben steht ein Zurück-Eintrag, der zeigt, wo du bist. Drück <kbd>Right arrow</kbd>, um ein Untermenü zu öffnen, und <kbd>Left arrow</kbd> oder <kbd>Escape</kbd>, um zurückzugehen. Auf der obersten Ebene schließt <kbd>Escape</kbd> das Menü.

Der letzte Eintrag, **Mehr**, öffnet eine Liste aller Befehlseinträge, jeweils mit einer Stecknadel. Anfangs ist jeder Eintrag angeheftet und steht damit auf der obersten Ebene. Drück die Stecknadel eines Eintrags (**Move … to More**), um ihn von dort zu entfernen. Er bleibt unter **Mehr**, und **Keep … in the menu** heftet ihn wieder an. Um angeheftete Einträge umzuordnen, zieh sie am Griff oder fokussiere den Griff und drück <kbd>Alt</kbd> + <kbd>Up</kbd> oder <kbd>Down</kbd>.

Roleplay und Conversation behalten jeweils ihre eigenen angehefteten Einträge. Sie werden mit deinen Einstellungen gespeichert, sodass jedes deiner Geräte dasselbe Menü zeigt.

Ein Eintrag erscheint nur, wenn der Chat seinen Befehl verwenden kann: **Bild generieren**, **Selfie**, **Videonachricht**, **Illustrieren** und **Video clip** brauchen den Illustrator-Agenten.

Mit den Pfeiltasten bewegst du dich durch das Menü, mit <kbd>Enter</kbd> wählst du aus. <kbd>Escape</kbd> schließt es. Auf einem Handy ziehst du das Panel nach unten oder tippst außerhalb, um es zu schließen.

## Ein Galerie-Bild in einer Nachricht anzeigen

Anhänge sind dafür da, dass das Modell sie sieht. Ein Galerie-Link zeigt dir ein Bild direkt im Nachrichtentext. Nachrichten verstehen Markdown-Bildsyntax, und Marinara löst `card://`-Links zu Galerie-Dateien auf:

```text
![a caption](card://characters/<character-id>/gallery/<filename>.png)
```

In Roleplay kann der Asset-Browser des Chats einen solchen Link für dich einfügen. Du kannst ihn auch selbst in Nachrichten, Begrüßungen und Beispieldialoge einfügen.

Für die eigene Galerie eines Charakters nimm die portable Form `card://self/gallery/<filename>`. Sie funktioniert auch nach Export und Import des Charakters weiter. Die Schaltfläche **Copy image reference** (Bildverweis kopieren) der Galerie erzeugt sie. Siehe [Charaktergalerien](../characters/galleries.md#reuse-a-gallery-image-in-messages-and-greetings).

## Die Antwort streamen

Beim Streaming erscheint die Antwort Wort für Wort statt auf einmal. Diese Einstellungen liegen unter **Settings → Chatting → Responses**.

| Einstellung | Standard | Funktion |
| --- | --- | --- |
| **Enable streaming** (Streaming aktivieren) | An | Zeigt die Antwort, während sie geschrieben wird. Ist es aus, erscheint die ganze Antwort, sobald das Modell fertig ist. |
| **Streaming speed** (Streaming-Geschwindigkeit) | 50 | Regler von 1 bis 100. Ein niedrigerer Wert ergibt einen langsameren Schreibmaschinen-Effekt. Wie schnell das Modell schreibt, ändert er nicht. |
| **Trim incomplete sentences from the response** (unvollständige Sätze aus der Antwort entfernen) | Aus | Entfernt einen unvollständigen letzten Satz, bevor die Antwort gespeichert wird. Vollständige Antworten und befehlsartige Schlusszeilen bleiben, wie sie sind. |

## Tipp- und Fortschrittsanzeigen

Bevor das erste Wort eintrifft, siehst du den Namen des Charakters mit drei animierten Punkten. In einem Gruppenchat erscheint der Name jedes antwortenden Charakters. Während der Server den Prompt vorbereitet, läuft eine Fortschrittszeile durch diese Beschriftungen. Manche Schritte laufen nur, wenn der Chat die jeweilige Funktion nutzt – du siehst also womöglich nicht alle.

- **Preparing context...**
- **Building prompt...**
- **Scanning lorebooks...**
- **Recalling memories...**
- **Running agents...**
- **Retrieving knowledge...**
- **Generating...**

Steht der Status eines Charakters auf beschäftigt oder abwesend, erscheint statt der Punkte eine Warteanzeige. Die Antwort startet, sobald der Charakter verfügbar ist.

## Das Thinking des Modells ansehen

Manche Modelle geben eine verborgene Gedankenspur zurück, „Thinking“ genannt. Hat eine Antwort eine, erscheint an der Nachricht ein Gehirn-Symbol, **View model thoughts** (Gedanken des Modells anzeigen). Klick darauf, um die Gedanken zu lesen.

Damit das funktioniert, muss das Modell seine Gedanken auch zurückgeben. Manche Modelle verpacken sie in einfache Text-Tags. Setz für diese Modelle **Thinking-Tags** in den Generierungseinstellungen, damit Marinara die Gedanken von der Antwort trennen kann. Siehe [Generierungsparameter](../prompts/generation-parameters.md).

## Eine Antwort stoppen

Klick auf die Stopp-Schaltfläche – das ist die Schaltfläche **Send**, solange eine Antwort streamt. Bereits hereingestreamter Text bleibt in der Regel erhalten. Ein absichtlicher Stopp zeigt nie einen Fehler.

## Erneut versuchen, ohne neu zu tippen

Ist die letzte Nachricht von dir und hat die KI nie geantwortet, lass das Eingabefeld leer und klick auf **Send** (oder drück <kbd>Enter</kbd>). Marinara startet eine neue Antwort und legt keine doppelte Nachricht an. In Conversation zeigt die Schaltfläche in diesem Zustand einen kreisförmigen Pfeil. Steht ein Entwurf im Feld, schickt **Send** stattdessen den Entwurf ab.

In Roleplay startet ein leeres **Send** auch dann eine komplett neue Antwort, wenn die KI schon geantwortet hat. Es ergänzt die vorherige Antwort nicht. Um die vorherige Antwort zu verlängern, nimm **Weiterschreiben** im **⋯**-Menü der Antwort oder `/continue`. Siehe [Aktionen für Nachrichten](messages.md).

## Wenn ein Fehler bei der Generierung erscheint

Schlägt eine Antwort fehl, erscheint unten am Bildschirm für ein paar Sekunden ein Toast (eine kurze Pop-up-Nachricht), und deine Nachricht bekommt die Zeile **Fehlgeschlagen · Wiederholen**. Klick auf **Fehlgeschlagen**, um den Grund noch einmal zu sehen, oder auf **Wiederholen**, um die Antwort erneut anzufordern. Du kannst den Text des Toasts kopieren.

Liegt das Problem bei der Verbindung des Chats (ihr Server ist nicht erreichbar, hat den Key abgewiesen oder die Verbindung hat kein Guthaben mehr), erklärt der Toast das in einem Satz. Seine Schaltfläche **Verbindung öffnen** öffnet die Seite dieser Verbindung.

Einige andere Fehler formuliert Marinara als nächsten Schritt:

| Ursache | Was der Toast dir sagt |
| --- | --- |
| Das Modell lehnt einen Parameter ab, den es nicht unterstützt | Öffne **Chat-Einstellungen → Erweiterte Parameter** und schalte **Send** für diesen Parameter aus. |
| Das Modell verlangt einen Parameter, der aus ist | Schalte **Send** an derselben Stelle wieder ein. |
| Die Antwort kam leer zurück | Sende deine Nachricht noch einmal. |
| Es entsteht bereits eine Antwort | Warte oder stopp sie mit der Stopp-Schaltfläche. |
| Es ist keine Verbindung eingerichtet | Richte eine für den Chat ein. |

Tritt ein Fehler immer wieder auf, siehe [Fehlerbehebung](../TROUBLESHOOTING.md).

## Langsame Verbindungen und Tabs auf dem Handy

Eine lange Antwort kann eine Weile dauern. Du kannst sie jederzeit stoppen. Auf dem Handy pausiert der Browser einen Chat-Tab womöglich, wenn du zu etwas anderem wechselst. Streamte gerade eine Antwort, zeigt Marinara **Finishing in background...** und prüft dann, ob die Antwort auf dem Server fertig geworden ist. Ist sie nicht aufgetaucht, lade den Chat kurz darauf neu.
