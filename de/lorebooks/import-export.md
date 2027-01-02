# Lorebooks importieren und exportieren

Importiere Lorebooks, um Fakten über deine Welt aus Dateien zu übernehmen, und exportiere sie, um sie weiterzugeben oder zu sichern. Diese Anleitung behandelt einzelne Dateien, viele Dateien auf einmal und die vier Exportformate. Ein Lorebook ist eine Sammlung von Notizen mit Schlüsselwörtern, die Marinara in den Prompt einfügt, sobald ein passendes Wort fällt. Andere Tools nennen diese Funktion World Info.

## Was sich importieren lässt

Marinara erkennt den Dateityp selbst, und du brauchst weder ein Konto noch einen API-Key.

| Datei | Inhalt |
| --- | --- |
| `.json` | Ein aus Marinara exportiertes Lorebook, das alle Felder und Ordner bewahrt, oder eine World-Info-Datei aus einem anderen Tool, etwa World Info aus SillyTavern oder das „character-book“-Format der V2-Charakterkarten. Marinara ordnet die Felder den eigenen zu. |
| `.md` oder `.csv` | Eine Markdown- oder CSV-Datei im Exportformat von Marinara. Jede Datei wird zu einem neuen Lorebook, das nach der Datei benannt ist. Zum Format siehe [Einträge aus Markdown oder CSV importieren](#import-entries-from-markdown-or-csv). |
| `.zip` | Mehrere der oben genannten Dateien in einem ZIP, etwa aus einem Massenexport. Marinara entpackt es und importiert jede Datei. |

## Ein Lorebook importieren

1. Öffne **Bibliothek → Lorebooks**.
2. Klick oben auf **Importieren**, zwischen **Online suchen** und **Neues Lorebook**.
3. Die Leiste **Lorebook importieren** oben auf der Seite zeigt die Importoptionen und Ergebnisse. Stell bei Bedarf die Optionen ein, klick dann auf **Durchsuchen…** und wähle deine `.json`-Dateien. Am Computer kannst du Dateien auch auf das Feld **Dateien hier ablegen** ziehen. (Im klassischen Layout steht dort **Lege eine oder mehrere Lorebook-Dateien hier ab oder klick zum Durchsuchen**.) Du kannst mehrere auf einmal wählen und dabei Marinara- und World-Info-Dateien mischen.
4. Warte, bis sich das Fenster von selbst schließt. Eine Meldung nennt das Lorebook oder sagt, wie viele importiert wurden. Die neuen Lorebooks findest du im Panel **Lorebooks**.
5. Klick auf **Schließen**. Die neuen Lorebooks stehen auf der Seite **Lorebooks**.

Als Erstellungsdatum übernimmt Marinara das Datum aus der Datei.

Wenn es nicht funktioniert hat: Lies den Fehler neben der Datei. Eine Datei, die kein Lorebook oder beschädigt ist, schlägt für sich allein fehl, während die anderen Dateien importiert werden.

<a id="download-a-lorebook-from-chub"></a>

## Ein Lorebook von Chub herunterladen

Lorebooks auf [Chub](https://chub.ai/lorebooks) kannst du importieren, ohne vorher eine Datei zu speichern. Wenn die Handy-App Marinara auf dem Handy selbst ausführt, ist **Download** ausgegraut, und du importierst stattdessen eine Lorebook-Datei.

1. Öffne **Bibliothek → Lorebooks** und klick oben auf **Online suchen**. (Im klassischen Layout öffnest du das Panel **Lorebooks** und klickst auf **Herunterladen**.) Der Card Browser öffnet sich mit dem Titel **Lorebooks online durchsuchen**.
2. Suche, sortiere oder filtere nach Tags und klick dann auf ein Lorebook. Seine Seite zeigt die Beschreibung und die ersten 30 Einträge. Klick auf einen Eintrag, um ihn zu lesen.
3. Wähle unter **Importierte Tags** zwischen **Alle Tags**, **Keine Tags** und **Nur vorhandene** (nur Tags, die deine Lorebooks schon verwenden).
4. Klick auf **Importieren**. Das Lorebook, alle seine Einträge, sein Bild und die ausgewählten Tags erscheinen auf der Seite **Lorebooks**.

Chub kann Lorebooks mit Inhalten für Erwachsene nicht filtern, deshalb werden sie nie ausgeblendet. Ein Lorebook, dessen Tags NSFW enthalten, bekommt ein **NSFW**-Abzeichen. Sein Bild bleibt unscharf, solange das Kästchen **NSFW** nicht angehakt ist. Hak es an, um diese Bilder zu sehen. Lorebooks ohne ein solches Tag werden unabhängig von ihrem Inhalt nicht unscharf dargestellt.

## Nach dem Import

Ein importiertes Lorebook funktioniert sofort mit Schlüsselwörtern. Nutzt du die semantische Suche, bau seine Vektoren neu auf. Siehe [Semantische Suche für Lorebooks](semantic-search.md).

## Ein Lorebook exportieren

1. Klick unter **Bibliothek → Lorebooks** auf ein Lorebook, um es zu öffnen.
2. Klick oben auf der Lorebook-Seite auf **⋯** und dann auf **Exportieren**.
3. Wähle im Fenster **Lorebook exportieren** ein Format. Dein Browser lädt die Datei herunter.

| Format | Was du bekommst | Wofür |
| --- | --- | --- |
| **Marinara-Format** | Jedes Feld der Einträge und jeden Ordner. Die Datei endet auf `.marinara.json`. | Ein Lorebook in eine andere Marinara-Installation bringen. |
| **Compatible JSON** | Eine ordnerlose World-Info-Datei, die auf `.json` endet. Einige Marinara-eigene Details gehen verloren. | Andere Roleplay-Tools. |
| **Markdown** | Eine Überschrift `## Name` pro Eintrag mit einer Zeile `Keys:`. | Lesen und Bearbeiten in einem Texteditor. |
| **CSV** | Eine Tabelle mit den Spalten name, keys, content, folder, enabled, constant und probability. | Viele Einträge in einer Tabellenkalkulation bearbeiten. |

## Viele Lorebooks auf einmal exportieren

1. Klick auf der Seite **Lorebooks** auf **Auswählen** (das Häkchen neben dem Titel). Im klassischen Panel **Lorebooks** klickst du auf das Häkchen-Symbol.
2. Hak jedes Lorebook an, das du exportieren willst.
3. Klick auf **Exportieren**. Die Schaltfläche zeigt, wie viele du ausgewählt hast. Das Fenster **Lorebook exportieren** öffnet sich.
4. Wähle ein Format. Dein Browser lädt ein ZIP mit einer Datei pro Lorebook in diesem Format herunter, etwa `marinara-lorebooks.zip`.

Ist nur ein Lorebook ausgewählt, erhältst du dessen Datei ohne ZIP. Um ein ZIP wieder einzulesen, importiere es im Fenster **Lorebook importieren**. Nimm **Marinara-Format**, damit alle Felder und Ordner zurückkommen.

<a id="import-entries-from-markdown-or-csv"></a>

## Einträge aus Markdown oder CSV importieren

Du kannst einem Lorebook Einträge aus einer Markdown- oder CSV-Textdatei hinzufügen, etwa aus einer Datei, die du nach dem Export bearbeitet hast.

1. Öffne das Lorebook, klick in der Kopfzeile des Editors auf **…** (**Weitere Aktionen**) und dann auf **Einträge aus Markdown oder CSV importieren**.
2. Klick im Fenster **Import entries** (Einträge importieren) auf **Choose file** (Datei auswählen) oder füge Text in das Feld ein.
3. Prüf **Format**. Marinara errät es aus dem Text.
4. Lies die Vorschau. Für Markdown nimmst du pro Eintrag eine Überschrift `## Name`, optional eine Zeile `Keys: a, b` und dann den Text. Für CSV nimmst du eine Kopfzeile mit name, keys und content sowie optional den Spalten folder, enabled, constant und probability. Die Vorschau zeigt, wie viele Einträge bereit sind, und listet Fehler und Warnungen nach Zeile auf.
5. Wähle unter **Import into** (importieren in) **This lorebook** (dieses Lorebook) oder **New lorebook** (neues Lorebook). Für ein neues Lorebook gib unter **New lorebook name** einen Namen ein.
6. Wähle unter **When an entry name already exists** (wenn ein Eintragsname schon existiert) **Skip the imported entry** (importierten Eintrag überspringen), **Import as a renamed copy** (als umbenannte Kopie importieren) oder **Overwrite the existing entry** (vorhandenen Eintrag überschreiben).
7. Klick auf die Schaltfläche **Import**, die die Zahl der Einträge zeigt.

Eine Toast-Meldung sagt dir, wie viele Einträge hinzugefügt, überschrieben und übersprungen wurden.

Wenn es nicht funktioniert hat: Die Schaltfläche bleibt gesperrt, wenn die Datei einen Fehler hat, der die ganze Datei betrifft, etwa fehlende Pflichtspalten, oder wenn kein Eintrag gültig ist. Korrigiere die Zeilen, die die Vorschau auflistet.

## Einen kompletten SillyTavern-Ordner importieren

Wie du aus einem vollständigen SillyTavern-Ordner importierst, mit Charakteren, Chats und Presets, steht unter [Aus SillyTavern importieren](../data/importing-from-sillytavern.md).

## Verwandte Anleitungen

- [Lorebooks – Überblick](overview.md)
- [Lorebooks mit Charakteren und Personas verknüpfen](linking-to-characters.md)
- [Semantische Suche für Lorebooks](semantic-search.md)
- [Aus SillyTavern importieren](../data/importing-from-sillytavern.md)
