# Verbindungen organisieren

In dieser Anleitung erfährst du, wie du Verbindungen und Modelle auf der Seite **Connections** (Verbindungen) unter **Library → Connections** (Bibliothek → Verbindungen) aufgeräumt hältst: mit Stern markieren, sortieren, bearbeiten, entfernen, Shuffle, Ordner und Export. Wie du ein Konto hinzufügst, steht unter [Verbindung zu einem KI-Anbieter herstellen](connecting-to-a-provider.md).

## Die Verbindungsliste

Unter **Hauptmodell** zeigt die Seite eine Karte pro Verbindung. Jede Karte listet die Modelle auf, die du mit einem Stern markiert hast; darunter stehen **Alle … Modelle durchsuchen** und **Schlüssel, Adresse, Guthaben ›**. Unter **Auf diesem Gerät** findest du [Sidecar](local-model.md), das eingebaute Modell, und die anderen Komponenten, die Marinara auf seinem eigenen Rechner ausführt. Eine Modellzeile zeigt den Namen des Modells und Badges, etwa die Aufgabe, die es übernimmt (**Main**, **Agenten**, **Bilder**), **angepasst** für ein Modell mit eigenen Einstellungen, seinen Preis oder **Abo** für Modelle, die in einem Abo enthalten sind. Eine lokale oder selbst gehostete Verbindung kann auch **Standard** auflisten. Dabei steht „Das Modell, das der Server gerade geladen hat“, und es hat keinen Stern. Siehe [Das jeweils geladene Servermodell nutzen](local-self-hosted.md#use-whatever-model-the-server-has-loaded).

Oberhalb der Karten erscheinen weitere Werkzeuge, sobald deine Liste wächst:

- **Modelle und Verbindungen durchsuchen** filtert die Liste beim Tippen. Das Feld erscheint ab etwa acht Modellen oder drei Verbindungen.
- **Alle Arten** grenzt die Liste auf Verbindungen für **Chat**, **Bilder**, **Video** oder **Stimme** ein. Die Auswahl erscheint, sobald du mehr als eine Art hast.
- **Nach Verbindung gruppieren** / **Nach Ordner** erscheint, sobald du einen Ordner anlegst (siehe [Ordner](#folders)).

Manche Verbindungen erreichen Modelle mehrerer Hersteller, etwa NanoGPT oder ein Proxy. Ihre Modelle sind unter Überschriften wie **via NanoGPT** gruppiert.

### Verbindungsaktionen

Klick in der Zeile einer Verbindung auf **⋯**:

| Aktion | Funktion |
| --- | --- |
| **Verbindung bearbeiten** | Öffnet ihre Einstellungen: **Name**, **Adresse**, **API-Schlüssel**, **Diese Verbindung verwenden** (schaltet sie aus, ohne sie zu löschen), **Nutzung und Guthaben** sowie **Weitere Optionen** mit **Anfragen pro Minute** und **Parallele Anfragen**. Schlüssel und Adresse werden beim Tippen geprüft. Verbindungen, die sich so nicht prüfen lassen, etwa Anmeldedienste und Mediendienste, haben stattdessen eine Schaltfläche **Verbindung testen**. **Verbindung löschen** findest du im Menü **⋯** des Editors. |
| **Replace key** | Fügt einen neuen Key ein. Steht der alte Key auch bei anderen Verbindungen, fragt Marinara, ob es diese ebenfalls aktualisieren soll. |
| **Add model** | Öffnet die Modellliste der Verbindung. |

Um eine Verbindung zu löschen, öffne **Verbindung bearbeiten**, klick oben auf **⋯** und wähle **Verbindung löschen**. Im klassischen Layout steht **Verbindung löschen** unten im Fenster. Marinara bittet dich um Bestätigung und listet unter **Verwendet von** auf, was ihre Modelle nutzt: Chats, Agenten, Modelle und Aufgaben. Klick auf **Mit seinen N Modellen löschen**, um die Verbindung samt ihren Modellen zu entfernen. Diese Chats und Aufgaben brauchen danach ein anderes Modell. Lässt sich ein Modell nicht entfernen, listet der Editor es unter **Diese Verbindung enthält noch Modelle. Entferne zuerst diese:** auf. Öffne jedes davon und entferne es.

### Anbietersymbole

Jede Verbindung zeigt das Symbol ihres Dienstes. Die Symbole werden mit Marinara ausgeliefert und nie aus dem Internet geladen. Eine Verbindung mit eigener Adresse zeigt das Symbol eines bekannten Servers oder Gateways, wenn ihre Adresse oder ihr Name einen solchen enthält, etwa Ollama, LM Studio, KoboldCpp, Bifrost oder LiteLLM. Andernfalls zeigt sie den ersten Buchstaben ihres Namens. Im klassischen Layout kannst du ein eigenes wählen: Klick auf das Bild eines Kontos und wähl dann ein Dienst-Logo, lade ein Bild hoch oder nutze Buchstaben.

## Mit Stern markierte Modelle

Ein Stern markiert die Modelle, die du schnell finden willst. Mit Stern markierte Modelle stehen unter **Mit Stern markiert** weit oben in jeder Modellauswahl: in den Fenstern **Modell für** der Seite **Aufgaben**, in **Modell für diesen Chat** und in den Modellfeldern der **Chat-Einstellungen** und des Agenten-Editors.

Um ein Modell mit einem Stern zu markieren, klick auf den Stern in seiner Zeile oder in der Liste **Add model** (Modell hinzufügen) der Verbindung. Auch wenn du einem Modell eine Aufgabe gibst, wird es gespeichert.

Um den Stern zu entfernen, klick erneut darauf. Marinara entfernt das Modell und zeigt einige Sekunden lang **Rückgängig**. Ohne Stern bleibt das Modell erhalten, wenn ein Chat es nutzt, es auf der Seite **Aufgaben** eine Aufgabe hat, eigene Einstellungen besitzt oder das letzte Modell seiner Verbindung ist. Die Meldung nennt den Grund.

## Ein Modell bearbeiten und entfernen

Klick auf eine Modellzeile, um **Modell bearbeiten** mit allen Einstellungen zu öffnen. **Verbindung exportieren** speichert es in einer Datei (siehe [Exportieren und importieren](#export-and-import)). Um einem Modell eine Aufgabe zu geben, klick auf der Seite **Aufgaben** (**Aufgaben ›** unter **Hauptmodell**) auf diese Aufgabe und wähl das Modell dort aus.

Am Computer kannst du eine Modellzeile auf einen Chat ziehen, um das Modell in diesem Chat zu verwenden.

### Modellaktionen

Klick am Ende einer Modellzeile auf **⋯**, oder klick mit der rechten Maustaste auf die Zeile:

| Aktion | Funktion |
| --- | --- |
| **Öffnen** | Öffnet die Einstellungen des Modells. |
| **Duplizieren** | Legt eine vollständige Kopie mit denselben Einstellungen an. Du bleibst in der Liste; die Bestätigung bietet **Öffnen** an. |
| **In Ordner verschieben** | Legt das Modell in einen Ordner (siehe [Ordner](#folders)). Liegt es in einem Ordner, folgt dessen Name in Klammern. |
| **In Verbindung verschieben…** | Verschiebt das Modell in eine andere Verbindung. Danach nutzt es deren Schlüssel. Sein Name, sein Bild, seine Aufgaben und seine Chats ziehen mit, und die Dienstoptionen werden zurückgesetzt. |
| **Als Standard festlegen für …** | Gibt dem Modell eine Aufgabe, genau wie die Auswahl auf der Seite **Aufgaben**. Ein Häkchen zeigt seine bestehenden Aufgaben. |
| **Move to account…** | Verschiebt das Modell in ein anderes Konto. Danach nutzt es den Key dieses Kontos. Sein Name, sein Bild, seine Aufgaben und seine Chats ziehen mit, und die Dienstoptionen werden zurückgesetzt. |
| **Move to folder** | Legt das Modell in einen Ordner (siehe [Ordner](#folders)). |
| **Duplicate** | Legt eine vollständige Kopie mit denselben Einstellungen an und öffnet sie. |
| **Add to Shuffle** / **Remove from Shuffle** | Siehe [Shuffle](#shuffle). Ein Modell im Pool trägt in seiner Zeile die Markierung **Shuffle**. |
| **Export** | Speichert das Modell in einer Datei. |
| **Remove** | Löscht das Modell nach einer Bestätigung. Die Bestätigung listet auf, was es nutzt. |

<a id="folders"></a>

## Ordner

Ordner gruppieren deine Modelle, zum Beispiel **RP** und **Work**. Ein Modell liegt jeweils in nur einem Ordner.

1. Klick an einem Modell auf **⋯** und wähl **Move to folder** (In Ordner verschieben).
2. Wähl einen Ordner, oder klick auf **New folder…** (neuer Ordner), tipp einen Namen ein und klick auf **Create** (Erstellen).
3. Um deine Ordner zu sehen, ändere im Menü neben dem Sortiermenü **Nach Verbindung gruppieren** in **By folder** (nach Ordner).

Unter **By folder** listet jeder Ordner seine Modelle mit dem Namen ihrer Verbindung auf; Modelle ohne Ordner stehen unter **Not in a folder**. Klick an einem Ordner auf **⋯**, oder klick mit der rechten Maustaste darauf, um ihn umzubenennen oder zu löschen. Im selben Menü findest du **Neuer Unterordner** und **Ordner verschieben**: Ordner können weitere Ordner enthalten, siehe [Ordner in Ordnern](../characters/library-organization.md#folders-inside-folders). Ein untergeordneter Ordner wird im übergeordneten angezeigt. Löschst du einen Ordner, bleiben seine Modelle erhalten: Sie und seine Unterordner wandern in den übergeordneten Ordner oder unter **Kein Ordner**. Das klassische Panel zeigt dieselben Ordner und lässt dich einem Ordner außerdem ein Symbol und eine Farbe geben.

## Shuffle

Mit Shuffle wählt ein Chat jedes Mal ein anderes Modell, wenn er eine Antwort schreibt. Nutze es, um Anfragen über mehrere Dienste oder Modelle zu verteilen.

1. Klick an jedem Modell, das in den Pool soll, auf **⋯** und wähl **Add to Shuffle** (zu Shuffle hinzufügen).
2. Öffne in einem Chat **Modell für diesen Chat** im Eingabebereich des Chats oder **Chat-Einstellungen → Verbindung → Modell** und wähl **Shuffle**.

Jede Antwort greift dann auf ein zufälliges Modell aus deinem Shuffle-Pool zurück.

<a id="pick-some-models-more-often"></a>

### Manche Modelle häufiger auswählen

Jedes Modell im Pool hat dieselbe Chance, solange du den Modellen keine Gewichtungen gibst. Nutze Gewichtungen, wenn ein Modell die meisten Antworten schreiben soll und die anderen für Abwechslung sorgen sollen.

1. Öffne **Einstellungen → Erweitert → Zeitlimits & Wiederholungen** und schalte **Gewichtetes Shuffle** ein. Du kannst in den Einstellungen auch nach `weighted` suchen.
2. Öffne in einem Chat **Modell für diesen Chat** und wähl **Shuffle**.
3. Gib in das Feld neben jedem Modell im Pool eine Gewichtung ein. Drück dann <kbd>Enter</kbd> oder klick außerhalb des Felds.

Die Chance eines Modells ergibt sich aus seiner Gewichtung geteilt durch die Summe aller Gewichtungen. Bei den Gewichtungen 1, 4 und 2 schreiben die drei Modelle im Durchschnitt 1, 4 und 2 von jeweils 7 Antworten. Die Prozentangabe neben jedem Feld zeigt diesen Anteil. Ein Modell, das auf Prüfung wartet oder dessen Verbindung ausgeschaltet ist oder einen Schlüssel braucht, zeigt statt einer Prozentangabe **Übersprungen**, weil Shuffle es nicht auswählt. Zeig auf **Übersprungen**, um den Grund zu sehen.

Ein neues Modell beginnt mit 1. Eine Gewichtung kann eine beliebige Zahl von 0,001 bis 1.000 sein. Eine Zahl außerhalb dieses Bereichs wird auf die nächste Grenze gesetzt; aus 0 wird also 0,001. Ein Anteil unter 0,1 % wird als `<0.1%` angezeigt. Um ein Modell aus dem Pool zu nehmen, entferne sein Häkchen. Schaltest du **Gewichtetes Shuffle** aus, bleiben die Gewichtungen gespeichert, werden aber nicht verwendet. Jedes Modell hat dann wieder dieselbe Chance.

Scheitert das Modell, das für eine Antwort gezogen wurde, und hat **Main** ein Modell unter **Falls es fehlschlägt**, schreibt stattdessen dieses Modell die Antwort. Ein Hinweis nennt das gescheiterte Modell und einen kurzen Grund wie „Schlüssel abgelehnt“, „Anfragelimit erreicht“ oder „nicht gefunden“, dazu den Fehlercode, falls der Dienst einen gesendet hat. Die Antwort behält eine kleine Markierung **Fallback**. Tipp darauf oder zeig darauf, um dieselbe Zeile erneut zu sehen.

Eine Auswahl in **Modell für diesen Chat** ändert nur diesen Chat. Um das Modell für neue Chats zu ändern, klick oben auf der Verbindungen-Seite auf **Hauptmodell**.

## Im klassischen Layout

Das klassische Connections-Panel hat einige zusätzliche Funktionen. Wechsle mit **New layout** (Neues Layout (Vorschau der UI-Überarbeitung)) unter **Settings → Appearance → Theme** (Einstellungen → Darstellung → Theme) dorthin und auf demselben Weg wieder zurück. Beide Layouts verwenden dieselben Verbindungen.

- **⋯** an einem Modell enthält außerdem **Change picture** (Bild ändern).
- **⋯** an einer Verbindung enthält außerdem **Test**, **Select models** (mehrere Modelle verschieben oder löschen), **Duplicate** sowie **Turn off** / **Turn on**.
- **More actions** (Weitere Aktionen, drei Punkte) oben im Panel enthält **Alle Verbindungen einklappen**, **Alle Verbindungen ausklappen**, **Show only Off or Needs key** und **Show cost badges**.

<a id="export-and-import"></a>

## Exportieren und importieren

Verbindungen lassen sich in eine Datei exportieren – als Backup oder für den Umzug auf eine andere Installation. Später importierst du sie wieder.

> **Warnung:** Exporte enthalten nie API-Keys. Öffne nach dem Import jede Verbindung und trag ihren Key erneut ein. Gib einen Key niemals an andere weiter.

- **Ein Modell exportieren:** Öffne es mit **Edit model** (Modell bearbeiten) und klick auf **Export model** (Modell exportieren).
- **Alles exportieren:** Klick oben auf der Connections-Seite auf **Alle Verbindungen exportieren**, das Upload-Symbol neben **Import**. Marinara erinnert dich daran, dass die Datei keine Keys enthält. Klick auf **Export** (Exportieren).
- **Importieren:** Klick oben auf der Connections-Seite auf **Import** (Importieren). Zieh eine oder mehrere Dateien (`.json`, `.jsonl` oder `.zip`) in das Fenster, oder klick, um sie auszuwählen. Das gilt auch für die exportierte `marinara-connections.zip`. Jede importierte Verbindung hat einen leeren Key, bis du ihn ausfüllst.

Ein einzelnes Modell wird als `.connection.json`-Datei heruntergeladen. Mehrere kommen gemeinsam als `marinara-connections.zip`. Sterne sind enthalten. Der Modellkatalog des Dienstes ist nicht enthalten; er wird neu geladen, wenn du die Modelle der Verbindung zum ersten Mal öffnest.

## Verwandte Anleitungen

- [Verbindung zu einem KI-Anbieter herstellen](connecting-to-a-provider.md)
- [Chat Settings im Überblick](../chats/chat-settings.md)
