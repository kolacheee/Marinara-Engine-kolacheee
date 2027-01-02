# Regex-Skripte

Ein Regex-Skript ist eine Suchen-und-Ersetzen-Regel, die Text im Chat automatisch umschreibt. Damit kannst du eine KI-Antwort säubern, deine eigene Nachricht umformen oder den Text ändern, den das Modell erhält. Programmierkenntnisse brauchst du dafür nicht.

Regex steht für „regular expression“, also regulärer Ausdruck: ein Suchmuster, das Text findet, der einer Regel entspricht. Du legst das Muster einmal fest, danach greift es in jeder passenden Nachricht.

Beispiel: Manche Modelle setzen Handlungen in Sternchen.

```text
*She smiles* Hello there.
```

Übernimm dieses Muster genau so: `\*([^*]+)\*`. Ersetze es durch `$1`, dann fallen die Sternchen weg und der Text dazwischen bleibt stehen:

```text
She smiles Hello there.
```

`$1` bedeutet „der Text, den das erste Klammerpaar erfasst hat“. Weitere typische Einsätze: Anmerkungen außerhalb der Rolle in Klammern löschen, ein Wort zensieren oder die Formatierungsmacken eines bestimmten Charakters geradeziehen.

## Ein Regex-Skript anlegen

Deine globalen Skripte stehen auf der Seite **Regex-Skripte**: Öffne **Bibliothek → Regex-Skripte**. Links sind die Skripte **in Ausführungsreihenfolge** aufgelistet, rechts bearbeitest du das ausgewählte Skript. (Im klassischen Layout stehen sie im Abschnitt **Regex-Skripte** des Panels **Presets**.)

<a id="creating-a-regex-script"></a>

1. Öffne **Bibliothek → Regex-Skripte**.
2. Klick auf **Neues Skript**. Das neue Skript öffnet sich im Editor.
3. Trag oben einen Namen ein. Ein neues Skript heißt zunächst „New regex script“.
4. Gib unter **Find pattern (regex)** `\*([^*]+)\*` ein (siehe [Felder im Editor](#editor-fields)).
5. Gib unter **Replace with** (Ersetzen durch) `$1` ein.
6. Lass unter **Apply to** (Anwenden auf) **AI output** (KI-Ausgabe) ausgewählt. Der standardmäßig gewählte Modus **Only display** (nur Anzeige) ist die sichere Wahl (siehe [Festlegen, wo ein Skript läuft](#choose-where-a-script-runs)).
7. Füg `*She smiles* Hello there.` in **Live test** (Live-Test) ein. Unter **Result:** sollte `She smiles Hello there.` stehen.
8. Klick auf **Save** (Speichern). Kurz erscheint ein grüner Hinweis **Saved**.
9. Prüf es in einem Chat: Enthält eine KI-Antwort Text zwischen Sternchen, sind die Sternchen nicht mehr zu sehen.

Falls es nicht klappt: Ein roter Fehler unter **Suchmuster (Regex)** verhindert das Speichern. Das Muster ist ungültig oder unsicher; siehe [Sicherheit und Leistung](#safety-and-performance).

<a id="manage-your-scripts"></a>

### Deine Skripte verwalten

Auf der Seite **Regex-Skripte** zeigt jeder Listeneintrag seine Ausführungsnummer, seinen Namen, sein Muster und einen Ein-/Ausschalter. **Importieren** oben lädt Skripte aus einer Datei; **Exportieren** im Menü **⋯** des Editors speichert das ausgewählte Skript.

- Zieh ein Skript in der Liste nach oben oder unten, um seine Ausführungsreihenfolge zu ändern.
- **⋯** bei einem Skript (oder ein Rechtsklick darauf) bietet **Duplizieren**, **Exportieren**, **Für SillyTavern exportieren**, **Auswählen** und **Löschen**. Auf einem Touchscreen hältst du das Skript gedrückt. **Für SillyTavern exportieren** speichert es im Format für die Regex-Erweiterung von SillyTavern. Diese Option gibt es auch im Menü **⋯** des Skript-Editors. Die Beschränkungen auf Charaktere und Presets bleiben in Marinara.
- **Auswählen** über der Liste zeigt bei jedem Skript ein Kontrollkästchen. Wähle mehrere aus und nutze die Leiste unter der Liste, um sie auf **Ein oder aus** zu stellen, in eine Datei zu **Exportieren** oder zu **Löschen**.

Im klassischen Layout zeigt jede Zeile in der Liste **Regex-Skripte** den Skriptnamen, ein Tag **KI** oder **Nutzer**, das Muster als `/pattern/flags`, einen sofort wirksamen Ein-/Ausschalter, **Regex bearbeiten** (Stift) und **Regex löschen** (Papierkorb). Ohne Skripte steht dort „Noch keine Regex-Skripte“. Zieh eine Zeile an ihrem Griff, um die Ausführungsreihenfolge zu ändern.

Such im Feld **Search regexes** (Regex-Skripte suchen) nach Skriptnamen oder Mustern. Die Suche öffnet jeden Ordner mit einem Treffer. Während der Suche kannst du Skripte nicht verschieben.

<a id="organize-scripts-in-folders"></a>

### Skripte in Ordnern organisieren

1. Lege mit **New folder** (Neuer Ordner) einen Ordner an.
2. Klick in der Skriptzeile auf das Ordnersymbol, um **Move to folder** (In Ordner verschieben) zu öffnen.
3. Wähle den Zielordner. Um das Skript aus einem Ordner zu nehmen, wähle **No folder (top level)** (Kein Ordner, oberste Ebene).

Klick auf seinen Namen, um ihn auf- oder zuzuklappen. Schalte ihn aus, um seine Skripte in allen Chats zu pausieren. In der Kopfzeile steht **Pausiert**. Jedes Skript behält seine gespeicherte Schalterstellung. Ein eingeschaltetes Skript in einem pausierten Ordner zeigt einen grauen Schalter und **Durch Ordner pausiert**. Ein Ordner in einem pausierten Ordner ist ebenfalls pausiert. Löschst du den Ordner, wandern seine Skripte in den Ordner darüber oder auf die oberste Ebene und folgen ihren eigenen Schaltern. Ordner können weitere Ordner enthalten: Siehe [Ordner in Ordnern](../characters/library-organization.md#folders-inside-folders).

Ordner gruppieren Skripte, ohne ihre Ausführungsreihenfolge zu ändern. Klick auf **Execution order** (Ausführungsreihenfolge), um die vollständige Liste in dieser Reihenfolge zu sehen. Zieh ein Skript an seinem Griff, um die Reihenfolge zu ändern. Ohne Ordner steht die Liste bereits in Ausführungsreihenfolge.

### Mehrere Skripte auf einmal ändern

1. Öffne neben dem Suchfeld **More actions** (weitere Aktionen, **…**) und wähl **Select regex scripts** (Regex-Skripte auswählen).
2. Markiere die Skripte, die du ändern willst.
3. Klick auf **Enable** (aktivieren), **Disable** (deaktivieren) oder **Move** (verschieben). Du kannst die Auswahl auch exportieren oder löschen.

**Enable** ändert die einzelnen Skriptschalter. Heb die Pause des Ordners auf, damit seine eingeschalteten Skripte wieder laufen.

<a id="editor-fields"></a>

## Felder im Editor

### Find pattern (regex)

Das Suchmuster. Schreib nur das Muster, ohne Schrägstrich am Anfang oder Ende. Der Platzhalter zeigt ein Beispiel: `\*([^*]+)\*`.

### Replace with

Der Text, der jeden Treffer ersetzt. Lass das Feld leer, um den Treffer zu löschen. Erfassten Text verwendest du mit `$1`, `$2` und so weiter wieder. `$0`, `$&` und `{{match}}` setzen wie in SillyTavern den gesamten Treffer wieder ein. Diese Umwandlungen der Groß- und Kleinschreibung wirken vor einer Erfassung:

| Eingabe | Ergebnis |
| --- | --- |
| `\u$1` | Schreibt den ersten Buchstaben der Erfassung groß |
| `\U$1\E` | Schreibt die ganze Erfassung in Großbuchstaben |
| `\l$1` | Schreibt den ersten Buchstaben der Erfassung klein |
| `\L$1\E` | Schreibt die ganze Erfassung in Kleinbuchstaben |

Wörtlicher Text mit Backslash, etwa ein Windows-Pfad wie `C:\Users`, bleibt so stehen, wie du ihn schreibst.

### Regex flags

Umschalter, die steuern, wie das Muster Treffer findet. Bei einem neuen Skript sind `g` und `i` eingeschaltet.

| Flag | Bedeutung |
| --- | --- |
| `g` | Global: ersetzt jeden Treffer, nicht nur den ersten |
| `i` | Case-insensitive: ignoriert Groß- und Kleinschreibung |
| `m` | Multiline: `^` und `$` passen auch an Zeilenumbrüchen |
| `s` | dotAll: `.` passt auch auf Zeilenumbruchzeichen |
| `u`, `y`, `d` | Unicode, sticky und match indices, für Spezialfälle |

### Trim strings

Eine optionale Liste einfacher Zeichenfolgen, die entfernt werden sollen. Mit **Zu entfernende Zeichenfolge hinzufügen** fügst du eine Zeile hinzu, mit der Schaltfläche **X** entfernst du eine. Das eignet sich für ein festes Textstück, das sich leichter eintippen als mit einem Muster treffen lässt.

Sobald ein Skript eine zu entfernende Zeichenfolge hat, legt **Entfernen aus** fest, wo sie entfernt wird:

- **Gesamtem Ergebnis**: aus der gesamten Nachricht nach dem Ersetzen, auch dort, wo das Muster nicht passt. Neue Skripte starten mit dieser Einstellung.
- **Gefundenem Text (wie in SillyTavern)**: nur aus dem gefundenen Text, den `$0`, `{{match}}` oder `$1` wieder einsetzen. Text, den du in **Ersetzen durch** eingegeben hast, und der Rest der Nachricht bleiben unverändert. Wo das Muster nicht passt, ändert sich nichts.

Aus SillyTavern importierte Skripte verwenden **Gefundenem Text**. Entfernt ein älteres importiertes Skript zu viel, siehe [Ältere Skripte und Nachrichten](#older-scripts-and-messages).

### Live test

Füg Beispieltext ein, und das Ergebnis erscheint unter **Result:**. **Live test** prüft nur die Logik aus Suchen, Ersetzen und Entfernen. Platzierung, Ordnerpause, Skriptschalter, Charakterbindung und Tiefe prüfst du in einem echten Chat. Im Muster, in der Ersetzung und in den Trim strings kannst du Makros wie `{{user}}` und `{{char}}` verwenden. Im **Live test** verwenden sie Beispielwerte. Siehe [Makros](../prompts/macros.md).

<a id="choose-where-a-script-runs"></a>

## Festlegen, wo ein Skript läuft

### Apply to

**Anwenden auf** legt fest, auf welcher Seite des Chats ein Skript ausgeführt wird. Mindestens eine Option muss ausgewählt bleiben. Du kannst auch beide wählen.

- **AI output**: läuft auf KI-Antworten.
- **User input** (Nutzereingabe): läuft auf deinen eigenen Nachrichten.

### Apply mode

**Apply mode** (Wirkungsbereich) sitzt in den **Advanced options** (erweiterte Optionen). Er bestimmt, was die Umschreibung ändert. Ein neues Skript startet mit **Only display**.

- **Only display**: ändert, was du im Chat siehst. Die gespeicherte Nachricht und der spätere Kontext des Modells bleiben gleich. Die sicherste Wahl, um aufzuräumen, wie eine Antwort aussieht.
- **Only prompt** (nur Prompt): ändert, was das Modell erhält, und das zeigt auch die Prompt-Vorschau. Anzeige und gespeicherte Nachricht bleiben gleich. Nutze es, um etwas zu entfernen, das das Modell ständig kopiert.
- **Both** (beides): ändert die Anzeige und den Prompt-Text.

**Gespeicherte Nachricht ändern** (der Schalter **Gespeicherte Nachricht**) lässt das Skript die Nachricht selbst umschreiben und den neuen Text speichern: eine KI-Antwort beim Eintreffen, deine eigene Nachricht beim Senden und jede Nachricht beim Bearbeiten. Chat und Modell sehen beide den gespeicherten Text, sodass der Anwendungsmodus keine Rolle mehr spielt. Nutze das für eine Korrektur, die bleiben soll, etwa einen Tippfehler, den das Modell immer macht.

Skripte für **Nutzereingabe** funktionieren wie bei KI-Antworten, so wie in SillyTavern. Ein Skript mit **Nur Anzeige** ändert, wie deine Nachricht im Chat aussieht; gespeichert wird sie so, wie du sie eingegeben hast. **Beides** ändert auch, was das Modell erhält. Nur **Gespeicherte Nachricht ändern** schreibt den gespeicherten Text um.

Bei Nachrichten, die du gesendet hast, bevor es so funktionierte, sind die Skripte für **Nur Anzeige** und **Beides** bereits in den gespeicherten Text eingearbeitet. Diese älteren Nachrichten erscheinen so, wie sie gespeichert wurden, damit ein Skript nicht zweimal angewendet wird. Aus SillyTavern importierte Nachrichten werden wie eingegeben gespeichert, also werden die Skripte darauf angewendet.

### Execution order und Depth range

Beide sitzen in den **Advanced options**.

- **Execution order** (Ausführungsreihenfolge) ist eine Zahl. Kleinere Zahlen laufen zuerst. Das zählt, wenn mehrere Skripte denselben Text treffen können. Ein neues Skript startet bei 0, und beim Speichern vergibt die App die nächste freie Zahl. Wie du die Reihenfolge im Panel änderst, steht unter [Skripte in Ordnern organisieren](#organize-scripts-in-folders).
- **Depth range** (Tiefenbereich) begrenzt mit **Min** und **Max**, wie weit zurück ein Skript läuft. Die neueste Nachricht hat Tiefe 0, die davor Tiefe 1 und so weiter. Lass beide Felder leer, damit das Skript in jeder Tiefe läuft. Ist **Min** größer als **Max**, wird das Speichern blockiert.

### Gruppenchats

Das gilt für **Only prompt** und **Both** in einem **Roleplay**-Chat mit dem Gruppenmodus **Individual** (einzelne Antworten).

- Die Platzierung richtet sich nach dem Charakter, der den Prompt erhält.
- Deine Nachrichten und die Nachrichten anderer Charaktere zählen als **User input**.
- Die eigenen Antworten des antwortenden Charakters zählen als **AI output**, auch frühere Antworten im selben Gruppenzug.
- Die Charakterbeschränkungen bestimmen weiterhin, wer den umgeschriebenen Prompt erhält. Ein Erzähler, der von einem Skript zum Ausblenden von Gedanken ausgenommen ist, behält die ursprünglichen Gedanken.

## HTML in einer Nachricht anzeigen

Ein Skript kann einen Teil einer Nachricht in HTML verwandeln, etwa in ein Statuspanel mit Tabs. In Roleplay wird dieses HTML in den Nachrichten dargestellt. Ein neues Skript ändert nur die Antworten. Wähl deshalb für deine eigenen Nachrichten unter **Apply to** zusätzlich **User input** aus. Lass **Apply mode** auf **Only display** stehen, damit das Modell das HTML nicht liest.

Dieser Text für **Replace with** setzt den erfassten Text in einen Kasten mit einem Dropdown-Menü, das die Farben ändert:

```html
<style>
.scene:has(option[value="night"]:checked) { background: #1b2340; color: #dfe6ff; }
</style>
<div class="scene"><select><option value="day">Day</option><option value="night">Night</option></select> $1</div>
```

| Teil der Nachricht | Passendes HTML |
| --- | --- |
| Text, Listen, Tabellen, Bilder | Die üblichen Tags, etwa `<div>`, `<ul>`, `<table>` und `<img>` |
| Text zum Aufklappen | `<details>` mit einem `<summary>` |
| Kontrollkästchen und Tabs | `<input type="checkbox">` oder `<input type="radio">`, jeweils mit einem `<label>` |
| Dropdown-Menüs | `<select>` mit `<option>`-Zeilen |
| Pop-ups und die Schaltflächen dafür | Ein Element mit `popover` und einer `id`, dazu `<button popovertarget="the-id">` |
| Farben und Layout | Ein `<style>`-Block oder ein `style`-Attribut |

Was ein Kontrollkästchen, ein Tab oder ein Dropdown-Menü ändert, bestimmt das CSS mit `:checked` und `:has()`, wie im Beispiel. Card CSS kann `:has()` nicht verwenden, eine Nachricht dagegen schon.

Diese Teile werden aus einer Nachricht entfernt:

- JavaScript und alles andere, was Code ausführt, etwa `onclick`.
- Formulare, Textfelder, Schieberegler und alle anderen Arten von `<input>`.
- `!important`, `position: fixed` und anderes CSS, das die App verdecken könnte.

Jede Nachricht funktioniert für sich. Ein Label oder eine Schaltfläche wirkt nur in der eigenen Nachricht, auch wenn mehrere Nachrichten dieselben Namen verwenden. Ein Pop-up öffnet sich nur, wenn du auf seine Schaltfläche klickst. Klick daneben oder drück <kbd>Esc</kbd>, um es zu schließen.

Was du anhakst oder auswählst, wird nicht gespeichert. Nach einem Neuladen oder bei einem anderen Swipe (alternative Antwort) erscheint die Nachricht wieder so, wie sie geschrieben wurde.

<a id="limit-a-script-to-one-character"></a>

## Ein Skript auf einen Charakter begrenzen

Ein Skript kann zu bestimmten Charakteren gehören, statt überall zu laufen. Dafür gibt es zwei Wege.

- Im Editor: Schalte in der Karte **Apply to** den Schalter **Specific characters** (bestimmte Charaktere) ein und wähl einen oder mehrere Charaktere aus. Ist der Schalter aus, gilt für das Skript „Applies to all characters“. Ist er an, wähl mindestens einen Charakter aus.
- Am Charakter: Öffne den Charakter, geh zum Abschnitt **Prompts & scripts** und such **Regex-Skripte**. Dort stehen nur die Skripte dieses Charakters, mit eigenen Schaltflächen für **Regex erstellen**, Import und Export. Speichere zuerst den Charakter, sonst steht dort, dass noch keine Skripte hinzugefügt werden können.

Öffnest du von dieser Karte aus den vollständigen Editor, verlässt du den Character editor. Hat der Charakter ungespeicherte Änderungen, warnt dich die App vorher.

Wenn du einen Charakter löschst, werden auch die Skripte gelöscht, die nur für ihn gelten. Ein Skript für mehrere Charaktere bleibt erhalten und gilt weiter für die anderen.

<a id="the-per-chat-scoped-regex-scripts-setting"></a>

### Die Chat-Einstellung Scoped regex scripts

Gebundene Skripte laufen nicht von selbst in jedem Chat. Eine Einstellung pro Chat steuert sie. Öffne **Chat settings** (Chat-Einstellungen). Der Abschnitt **Scoped regex scripts** (gebundene Regex-Skripte) erscheint nur, wenn mindestens ein Charakter in diesem Chat gebundene Skripte hat.

| Modus | Was passiert |
| --- | --- |
| **Disabled** (Standard) | Gebundene Skripte sind aus. Nur globale Skripte laufen. |
| **Exclusive** | Jedes gebundene Skript ändert nur Nachrichten seines eigenen Charakters. |
| **Chat** | Jedes gebundene Skript ändert jede Nachricht im Chat. |

**Preset-Standard verwenden** folgt dem **Standard für zugeordnete Regex** (Standard für bereichsbezogene Regex-Skripte) des Prompt-Presets. Wählst du einen Modus, gilt stattdessen dieser für den Chat. Ein Chat mit einem aus SillyTavern importierten Charakter, dessen Skripte auf ihn beschränkt bleiben (siehe unten), beginnt mit **Exklusiv**, wenn der Preset-Standard **Deaktiviert** ist. Damit neue Chats mit einem Modus starten, hast du diese Möglichkeiten:

- Leg ihn als Standard des Presets fest.
- Speichere ihn in deinem [Standard-Chat-Setup](../chats/settings-profiles.md#choosing-the-default-chat-setup).
- Wähl ihn und klick dann auf den Stern für die Lieblingsanordnung neben **Reset view** (Ansicht zurücksetzen). Die Schritte stehen unter [Eine Anordnung für neue Chats wählen](../chats/windows-and-layouts.md#choose-a-layout-for-new-chats).

Unter den Modi listet das Panel die gebundenen Skripte jedes Charakters, jedes mit einem eigenen Schalter. Dieser Schalter gehört zum Skript selbst und ändert es deshalb in jedem Chat. Der Modus steuert die Skripte auf der Anzeigeseite. Prompt-Skripte richten sich immer nach dem Charakter, der die Antwort generiert.

<a id="limit-a-script-to-prompt-presets"></a>

## Ein Skript auf Prompt-Presets begrenzen

Ein Skript kann auch nur dann laufen, wenn bestimmte Prompt-Presets verwendet werden. Dafür gibt es zwei Wege.

- Im Editor: Schalte **Bestimmte Prompt-Presets** in der Karte **Anwenden auf** ein und wähle mit **Prompt-Preset hinzufügen…** ein oder mehrere Presets. Das Skript läuft dann nur, solange eines dieser Presets aktiv ist. Ist der Schalter aus, steht dort „Gilt für alle Prompt-Presets“. Wähle mindestens ein Preset, wenn er an ist.
- Am Preset: Öffne das Preset und geh zu seinem Abschnitt **Regex**. Die Karte **Regex-Skripte** listet die mit diesem Preset verknüpften Skripte auf. Klick auf **Regex erstellen**, um ein Skript anzulegen, das von Anfang an mit diesem Preset verknüpft ist, oder nutze **Vorhandenes Skript hinzufügen**, um eines zu verknüpfen, das du schon hast.

Verknüpfst du ein globales Skript mit einem Preset, läuft es nicht mehr mit anderen Presets. Im selben Abschnitt steht der **Scoped regex default** des Presets; siehe [Presets](../prompts/presets.md).

<a id="import-and-replace-scripts"></a>

## Skripte importieren und ersetzen

<a id="import-from-sillytavern"></a>

### Aus SillyTavern importieren

Marinara liest Regex-Skripte, die in einer SillyTavern-Charakterkarte enthalten sind. Beim Import einer Karte bietet **Regex-Skripte** zwei Möglichkeiten:

- **Dieser Charakter** (**Jeder Charakter** beim Ordnerimport, der Standard): Die Skripte bleiben auf diesen Charakter beschränkt. Chats mit diesem Charakter beginnen mit **Zugeordnete Regex-Skripte** auf **Exklusiv**, sodass die Skripte dessen Nachrichten ändern, wie die Charakterskripte von SillyTavern.
- **Global**: Die Skripte kommen nach **Bibliothek → Regex-Skripte** (im klassischen Layout **Presets → Regex-Skripte**) und laufen in jedem Chat.

Die Auswahl erscheint im Importfenster für einzelne Charaktere und beim **Aus SillyTavern-Ordner importieren**. Skripte mit leerem Muster oder einem Muster, das die Sicherheitsprüfung nicht besteht, werden übersprungen, ebenso Skripte, die nur auf Slash-Befehle, World Info oder Reasoning wirken. Der Importbericht zählt sie. Ein Ordnerimport übernimmt auch die globalen Skripte von SillyTavern aus `settings.json`.

Um eine aus SillyTavern exportierte Regex-Datei im Format `.json` zu importieren, öffne **Bibliothek → Regex-Skripte** und klick oben auf **Importieren**. Auf dem Tab **Erweitert** eines Charakters importiert **Regex-Skripte aus JSON importieren** in der Karte **Regex-Skripte** die Skripte für diesen Charakter. Siehe [Aus SillyTavern importieren](../data/importing-from-sillytavern.md).

Jede Installation enthält außerdem das globale Skript **Clean HTML (Outgoing Prompt)**. Es entfernt HTML aus dem Text für die KI und lässt die angezeigten Nachrichten unverändert. Schalte es aus, wenn das HTML einer Karte bei der KI ankommen muss.

**Regex-Skripte als JSON exportieren** unter **Weitere Aktionen** (**…**) speichert alle globalen Skripte in einer Datei. Um nur einige zu speichern, klick auf **Import / Export**, dann auf **Exportieren**, oder nutze **Exportieren** in der Auswahl. Ein Regex-JSON-Export behält die Einstellungen der einzelnen Skripte. Verwende **Profil exportieren** mit **Marinara-Format**, um zusätzlich Ordnerzuordnung und Pause-Einstellungen zu speichern. Siehe [Ein Profil exportieren](../data/backup-and-restore.md#export-a-profile). Aus Regex-JSON importierte Skripte erscheinen auf der obersten Ebene. Verschieb sie nach dem Import in einen Ordner.

### Ein Regex-Paket ersetzen

1. Öffne unter **Bibliothek → Regex-Skripte** (im klassischen Layout **Presets → Regex-Skripte**) **Weitere Aktionen** (**…**) und wähl **Regex-Skripte auswählen**.
2. Markiere die Einträge des alten Pakets. **Select all** (alle auswählen) wählt die ganze Bibliothek aus, auch Skripte in zugeklappten Ordnern.
3. Klick in der Aktionsleiste auf **Delete** (Löschen). Marinara fragt zur Bestätigung nach. Willst du eine Kopie behalten, klick vor dem Löschen auf **Export** (Exportieren).
4. Importiere das aktualisierte Paket.
5. Wenn du einen Ordner für das Paket nutzt, verschieb die neuen Skripte dorthin.

Fehlgeschlagene Löschungen bleiben ausgewählt, damit du es erneut versuchen kannst. Nicht ausgewählte Skripte bleiben, wo sie sind. Sollen die neuen Skripte nur mit bestimmten Prompt-Presets laufen, siehe [Ein Skript auf Prompt-Presets begrenzen](#limit-a-script-to-prompt-presets).

<a id="safety-and-performance"></a>

## Sicherheit und Geschwindigkeit

Jedes Muster wird geprüft, bevor es gespeichert oder ausgeführt werden kann. Ein Muster, das voraussichtlich langsam läuft und die App aufhängen könnte, wird mit dieser Meldung blockiert. Speichern ist erst möglich, wenn du es korrigiert hast:

```text
Regex pattern is unsafe: avoid nested quantifiers, ambiguous quantified alternatives, and oversized patterns.
```

Wenn du diese Meldung siehst, mach das Muster kürzer und einfacher. Vermeide diese Formen:

- Muster mit mehr als 1.000 Zeichen.
- Eine wiederholte Gruppe innerhalb einer weiteren wiederholten Gruppe, etwa `(a+)+`.
- Zwei weit gefasste Platzhalter hintereinander, etwa `.*.*` oder `\s*\w*`. Ein weit gefasster Platzhalter ist ein Ausdruck wie `.*`, `\s*` oder `\w+`, der beliebig viel Text erfassen kann.
- Drei oder mehr weit gefasste Platzhalter irgendwo in einem Muster, auch mit anderem Text dazwischen.

Eine einzelne Wiederholung wie `a+` oder `(a+)` oder ein einzelner weit gefasster Platzhalter wie `.*` ist in Ordnung.

Wenn ein Skript den Text für das Modell ändert, gilt bei langen Nachrichten auch für sichere Muster ein Zeitlimit. Dauert ein Skript bei einer Nachricht zu lange, überspringt die App es nur für diese Nachricht. Es bleibt eingeschaltet und versucht es bei der nächsten Nachricht erneut. Teste ein neues Muster zuerst unter **Live-Test** an einem kurzen Beispieltext.

<a id="older-scripts-and-messages"></a>

## Ältere Skripte und Nachrichten

- **Entfernen aus** bei älteren Importen: Skripte, die vor Einführung von **Entfernen aus** importiert wurden, verwenden **Gesamtem Ergebnis**. Entfernt eines davon zu viel, importiere es erneut oder stell es auf **Gefundenem Text** um.
- Ältere Nachrichten von dir: Bei manchen älteren Nachrichten sind die Änderungen durch Skripte mit **Nur Anzeige** und **Beides** bereits im gespeicherten Text enthalten. Diese Nachrichten werden so angezeigt, wie sie gespeichert wurden, damit ein Skript nicht zweimal angewendet wird.

## Verwandte Anleitungen

- [Makros](../prompts/macros.md)
- [Charaktere anlegen und bearbeiten](../characters/creating-and-editing-characters.md)
- [Aus SillyTavern importieren](../data/importing-from-sillytavern.md)
