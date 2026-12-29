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

Deine globalen Skripte liegen auf der Seite **Regex scripts** (Regex-Skripte): Öffne **Library → Regex scripts** (Bibliothek → Regex-Skripte). Die Seite listet deine Skripte links **in Ausführungsreihenfolge** auf und bearbeitet das ausgewählte rechts. (Im klassischen Layout liegen sie im Panel **Presets**, im Abschnitt **Regexes**.)

<a id="creating-a-regex-script"></a>

1. Öffne **Library → Regex scripts**.
2. Klick auf **New script** (neues Skript). Der Editor öffnet das neue Skript.
3. Trag oben einen Namen ein. Ein neues Skript heißt zunächst „New Regex Script“.
4. Gib unter **Find Pattern (Regex)** `\*([^*]+)\*` ein (siehe [Felder im Editor](#editor-fields)).
5. Gib unter **Replace With** (Ersetzen durch) `$1` ein.
6. Lass unter **Apply To** (Anwenden auf) **AI Output** (KI-Ausgabe) ausgewählt. Der standardmäßig gewählte Modus **Only Display** (nur Anzeige) ist die sichere Wahl (siehe [Festlegen, wo ein Skript läuft](#choose-where-a-script-runs)).
7. Füg `*She smiles* Hello there.` in **Live Test** (Live-Test) ein. Unter **Result:** sollte `She smiles Hello there.` stehen.
8. Klick auf **Save** (Speichern). Kurz erscheint ein grüner Hinweis **Saved**.
9. Prüf es in einem Chat: Enthält eine KI-Antwort Text zwischen Sternchen, sind die Sternchen nicht mehr zu sehen.

Wenn es nicht funktioniert hat: Ein roter Fehler unter **Find Pattern (Regex)** blockiert das Speichern. Das Muster ist ungültig oder unsicher; siehe [Sicherheit und Geschwindigkeit](#safety-and-performance).

<a id="manage-your-scripts"></a>

### Deine Skripte verwalten

Auf der Seite **Regex scripts** zeigt jedes Skript in der Liste seine Ausführungsnummer, seinen Namen, sein Muster und einen Ein-/Aus-Schalter. **Import** oben lädt Skripte aus einer Datei, und **Exportieren** im Menü **⋯** des Editors speichert das ausgewählte Skript.

- Zieh ein Skript in der Liste nach oben oder unten, um seine Ausführungsreihenfolge zu ändern.
- **⋯** an einem Skript (oder ein Rechtsklick darauf) bietet **Duplicate** (duplizieren), **Export**, **Für SillyTavern exportieren**, **Select** (auswählen) und **Delete** (löschen). Halte das Skript auf einem Touchscreen gedrückt. **Für SillyTavern exportieren** speichert das Skript in dem Format, das die Regex-Erweiterung von SillyTavern importiert. Die Option gibt es auch im **⋯**-Menü des Skript-Editors. Die Charakter- und Preset-Beschränkungen eines Skripts bleiben in Marinara.
- **Select** über der Liste blendet bei jedem Skript ein Kontrollkästchen ein. Wähle mehrere aus und schalte sie dann über die Leiste unter der Liste **On or off** (an oder aus), **Export** sie in eine Datei oder **Delete** sie.

Im klassischen Layout zeigt jede Zeile der Liste **Regexes** den Namen des Skripts, ein Tag **AI** oder **User**, das Muster als `/pattern/flags`, einen Ein-/Aus-Schalter (wirkt sofort), **Edit regex** (Regex bearbeiten, Stift-Symbol) und **Delete regex** (Regex löschen, Papierkorb-Symbol). Gibt es noch keine Skripte, steht in der Liste „No regexes yet“. Zieh eine Zeile an ihrem Griff, um die Reihenfolge der Ausführung zu ändern.

Such im Feld **Search regexes** (Regex-Skripte suchen) nach Skriptnamen oder Mustern. Die Suche öffnet jeden Ordner mit einem Treffer. Während der Suche kannst du Skripte nicht verschieben.

<a id="organize-scripts-in-folders"></a>

### Skripte in Ordnern organisieren

1. Klick auf **Neuer Ordner** und benenne den Ordner.
2. Klick auf das Ordnersymbol in einer Skriptzeile, um **In Ordner verschieben** zu öffnen.
3. Wähle den Ordner. Um ein Skript herauszunehmen, wähle **Kein Ordner (oberste Ebene)**.

Klick auf seinen Namen, um ihn auf- oder zuzuklappen. Schalte ihn aus, um seine Skripte in allen Chats zu pausieren. In der Kopfzeile steht **Pausiert**. Jedes Skript behält seine gespeicherte Schalterstellung. Ein eingeschaltetes Skript in einem pausierten Ordner zeigt einen grauen Schalter und **Durch Ordner pausiert**. Ein Ordner in einem pausierten Ordner ist ebenfalls pausiert. Löschst du den Ordner, wandern seine Skripte in den Ordner darüber oder auf die oberste Ebene und folgen ihren eigenen Schaltern. Ordner können weitere Ordner enthalten: Siehe [Ordner in Ordnern](../characters/library-organization.md#folders-inside-folders).

Ordner gruppieren Skripte, ohne ihre Ausführungsreihenfolge zu ändern. Klick auf **Ausführungsreihenfolge**, um die vollständige Liste in dieser Reihenfolge zu sehen. Zieh ein Skript an seinem Griff, um die Reihenfolge zu ändern. Ohne Ordner zeigt die Liste bereits die Ausführungsreihenfolge.

### Mehrere Skripte auf einmal ändern

1. Klick auf **Regex-Skripte auswählen**.
2. Markiere die Skripte, die du ändern möchtest.
3. Klick auf **Auswahl aktivieren**, **Auswahl deaktivieren** oder **In Ordner verschieben**. Du kannst die Auswahl auch exportieren oder löschen.

**Auswahl aktivieren** ändert die einzelnen Schalter. Setze einen pausierten Ordner fort, damit seine aktivierten Skripte wieder laufen können.

<a id="editor-fields"></a>

## Felder im Editor

### Find Pattern (Regex)

Das Suchmuster. Schreib nur das Muster, ohne Schrägstrich am Anfang oder Ende. Der Platzhalter zeigt ein Beispiel: `\*([^*]+)\*`.

### Replace With

Der Text, der jeden Treffer ersetzt. Lass das Feld leer, um den Treffer zu löschen. Erfassten Text verwendest du mit `$1`, `$2` und so weiter wieder. `$0`, `$&` und `{{match}}` fügen wie in SillyTavern den gesamten Treffer wieder ein. Diese Umwandlungen der Groß- und Kleinschreibung wirken vor einer Erfassung:

| Eingabe | Ergebnis |
| --- | --- |
| `\u$1` | Schreibt den ersten Buchstaben der Erfassung groß |
| `\U$1\E` | Schreibt die ganze Erfassung in Großbuchstaben |
| `\l$1` | Schreibt den ersten Buchstaben der Erfassung klein |
| `\L$1\E` | Schreibt die ganze Erfassung in Kleinbuchstaben |

Wörtlicher Text mit Backslash, etwa ein Windows-Pfad wie `C:\Users`, bleibt so stehen, wie du ihn schreibst.

### Regex Flags

Umschalter, die steuern, wie das Muster Treffer findet. Bei einem neuen Skript sind `g` und `i` eingeschaltet.

| Flag | Bedeutung |
| --- | --- |
| `g` | Global: ersetzt jeden Treffer, nicht nur den ersten |
| `i` | Case-insensitive: ignoriert Groß- und Kleinschreibung |
| `m` | Multiline: `^` und `$` passen auch an Zeilenumbrüchen |
| `s` | dotAll: `.` passt auch auf Zeilenumbruchzeichen |
| `u`, `y`, `d` | Unicode, sticky und match indices, für Spezialfälle |

### Trim Strings

Eine optionale Liste einfacher Zeichenfolgen, die entfernt werden sollen. Mit **Add trim string** (Zeichenfolge hinzufügen) fügst du eine Zeile hinzu, mit der Schaltfläche **X** entfernst du eine. Das eignet sich für ein festes Textstück, das sich leichter eintippen als mit einem Muster treffen lässt.

Sobald ein Skript eine zu entfernende Zeichenfolge hat, legt **Entfernen aus** fest, wo sie entfernt werden:

- **Gesamtem Ergebnis**: aus der gesamten Nachricht nach der Ersetzung, auch dort, wo das Muster nicht passt. Neue Skripte beginnen mit dieser Einstellung.
- **Gefundenem Text (wie in SillyTavern)**: nur aus dem gefundenen Text, den `$0`, `{{match}}` oder `$1` wieder einfügen. Text, den du unter **Ersetzen durch** eingegeben hast, und der Rest der Nachricht bleiben unverändert. Wo das Muster nicht passt, ändert sich nichts.

Aus SillyTavern importierte Skripte verwenden **Gefundenem Text**. Entfernt ein älteres importiertes Skript zu viel, siehe [Ältere Skripte und Nachrichten](#older-scripts-and-messages).

### Live Test

Füg Beispieltext ein, und das Ergebnis erscheint unter **Ergebnis:**. **Live-Test** prüft nur die Logik aus Suchen, Ersetzen und Entfernen. Um Platzierung, Ordnerpause, Skriptschalter, Charakterbindung oder Tiefe zu prüfen, probiere das Skript in einem Chat aus. Im Muster, in der Ersetzung und in den Trim Strings kannst du Makros wie `{{user}}` und `{{char}}` verwenden. Im **Live-Test** verwenden sie Beispielwerte. Siehe [Makros](../prompts/macros.md).

<a id="choose-where-a-script-runs"></a>

## Festlegen, wo ein Skript läuft

### Apply To

**Anwenden auf** legt fest, auf welcher Seite des Chats ein Skript ausgeführt wird. Mindestens eine Option muss ausgewählt bleiben. Du kannst auch beide wählen.

- **AI Output**: läuft auf KI-Antworten.
- **User Input** (Nutzereingabe): läuft auf deinen eigenen Nachrichten.

### Apply Mode

**Apply Mode** (Wirkungsbereich) sitzt in den **Advanced Options** (erweiterte Optionen). Er bestimmt, was die Umschreibung ändert. Ein neues Skript startet mit **Only Display**.

- **Only Display**: ändert, was du im Chat siehst. Die gespeicherte Nachricht und der spätere Kontext des Modells bleiben gleich. Die sicherste Wahl, um aufzuräumen, wie eine Antwort aussieht.
- **Only Prompt** (nur Prompt): ändert, was das Modell erhält, und das zeigt auch die Prompt-Vorschau. Anzeige und gespeicherte Nachricht bleiben gleich. Nutze es, um etwas zu entfernen, das das Modell ständig kopiert.
- **Both** (beides): ändert die Anzeige und den Prompt-Text.

**Gespeicherte Nachricht ändern** (der Schalter **Gespeicherte Nachricht**) lässt das Skript die Nachricht selbst umschreiben und den neuen Text speichern: eine KI-Antwort beim Eintreffen, deine eigene Nachricht beim Senden und jede Nachricht beim Bearbeiten. Chat und Modell sehen beide den gespeicherten Text, daher spielt der Wirkungsbereich dann keine Rolle mehr. Nutze das für eine Korrektur, die bleiben soll, etwa einen Tippfehler, den das Modell immer wieder macht.

**User Input**-Skripte funktionieren genauso wie bei KI-Antworten, wie in SillyTavern. Ein **Only Display**-Skript ändert, wie deine Nachricht im Chat aussieht; gespeichert wird sie so, wie du sie eingegeben hast. **Both** ändert auch, was das Modell erhält. Nur **Gespeicherte Nachricht ändern** schreibt den gespeicherten Text um.

Bei Nachrichten, die du vor dieser Änderung gesendet hast, sind die Änderungen durch **Only Display**- und **Both**-Skripte bereits im gespeicherten Text enthalten. Diese älteren Nachrichten werden so angezeigt, wie sie gespeichert wurden, damit ein Skript nicht zweimal angewendet wird. Aus SillyTavern importierte Nachrichten werden so gespeichert, wie sie eingegeben wurden; auf sie werden die Skripte daher angewendet.

### Execution Order und Depth Range

Beide sitzen in den **Advanced Options**.

- **Execution Order** (Ausführungsreihenfolge) ist eine Zahl. Kleinere Zahlen laufen zuerst. Das zählt, wenn mehrere Skripte denselben Text treffen können. Ein neues Skript startet bei 0, und beim Speichern vergibt die App die nächste freie Zahl. Wie du die Reihenfolge im Panel änderst, steht unter [Skripte in Ordnern organisieren](#organize-scripts-in-folders).
- **Depth Range** (Tiefenbereich) begrenzt mit **Min** und **Max**, wie weit zurück ein Skript läuft. Die neueste Nachricht hat Tiefe 0, die davor Tiefe 1 und so weiter. Lass beide Felder leer, damit das Skript in jeder Tiefe läuft. Ist **Min** größer als **Max**, wird das Speichern blockiert.

### Gruppenchats

Das gilt für **Only Prompt** und **Both** in einem **Roleplay**-Chat mit dem Gruppenmodus **Individual** (einzelne Antworten).

- Die Platzierung richtet sich nach dem Charakter, der den Prompt erhält.
- Deine Nachrichten und die Nachrichten anderer Charaktere zählen als **User Input**.
- Die eigenen Antworten des antwortenden Charakters zählen als **AI Output**, auch frühere Antworten im selben Gruppenzug.
- Die Charakterbeschränkungen bestimmen weiterhin, wer den umgeschriebenen Prompt erhält. Ein Erzähler, der von einem Skript zum Ausblenden von Gedanken ausgenommen ist, behält die ursprünglichen Gedanken.

## Ein Skript auf einen Charakter begrenzen

Ein Skript kann zu bestimmten Charakteren gehören, statt überall zu laufen. Dafür gibt es zwei Wege.

- Im Editor: Schalte in der Karte **Apply To** den Schalter **Specific Characters** (bestimmte Charaktere) ein und wähl einen oder mehrere Charaktere aus. Ist der Schalter aus, gilt für das Skript „Applies to all characters“. Ist er an, wähl mindestens einen Charakter aus.
- Am Charakter: Öffne den Charakter, geh zum Abschnitt **Prompts & scripts** und such **Regex-Skripte**. Sie listet nur die Skripte dieses Charakters und hat eigene Schaltflächen für **Create regex**, Import und Export. Speichere zuerst den Charakter, sonst steht dort, dass noch keine Skripte hinzugefügt werden können.

Öffnest du von dieser Karte aus den vollständigen Editor, verlässt du den Character Editor. Hat der Charakter ungespeicherte Änderungen, warnt dich die App vorher.

Wenn du einen Charakter löschst, werden auch die Skripte gelöscht, die nur an ihn gebunden sind. Ein Skript, das mehreren Charakteren zugeordnet ist, bleibt an die übrigen gebunden.

<a id="the-per-chat-scoped-regex-scripts-setting"></a>

### Die Chat-Einstellung Zugeordnete Regex-Skripte

Gebundene Skripte laufen nicht von selbst in jedem Chat. Eine Einstellung pro Chat steuert sie. Öffne **Chat-Einstellungen**. Der Abschnitt **Zugeordnete Regex-Skripte** erscheint nur, wenn mindestens ein Charakter in diesem Chat gebundene Skripte hat.

| Modus | Was passiert |
| --- | --- |
| **Disabled** (Standard) | Gebundene Skripte sind aus. Nur globale Skripte laufen. |
| **Exclusive** | Jedes gebundene Skript ändert nur Nachrichten seines eigenen Charakters. |
| **Chat** | Jedes gebundene Skript ändert jede Nachricht im Chat. |

**Use preset default** (Preset-Standard verwenden) folgt dem **Scoped regex default** (Standard für bereichsbezogene Regex-Skripte) des Prompt-Presets. Wählst du einen Modus, gilt stattdessen dieser für den Chat. Ein Chat mit einem aus SillyTavern importierten Charakter, dessen Skripte an ihn gebunden geblieben sind (siehe unten), startet mit **Exklusiv**, wenn der Preset-Standard **Deaktiviert** ist. Damit neue Chats mit einem Modus starten, hast du diese Möglichkeiten:

- Leg ihn als Standard des Presets fest.
- Speichere ihn in deinem [Standard-Chat-Setup](../chats/settings-profiles.md#choosing-the-default-chat-setup).
- Wähl ihn und klick dann auf den Stern für die Lieblingsanordnung neben **Reset view** (Ansicht zurücksetzen). Die Schritte stehen unter [Eine Anordnung für neue Chats wählen](../chats/windows-and-layouts.md#choose-a-layout-for-new-chats).

Unter den Modi listet das Panel die gebundenen Skripte jedes Charakters, jedes mit einem eigenen Schalter. Dieser Schalter gehört zum Skript selbst und ändert es deshalb in jedem Chat. Der Modus steuert die Skripte auf der Anzeigeseite. Prompt-Skripte richten sich immer nach dem Charakter, der die Antwort generiert.

<a id="limit-a-script-to-prompt-presets"></a>

## Ein Skript auf Prompt-Presets begrenzen

Ein Skript kann auch nur dann laufen, wenn bestimmte Prompt-Presets verwendet werden. Dafür gibt es zwei Wege.

- Im Editor: Schalte **Bestimmte Prompt-Presets** in der Karte **Anwenden auf** ein und wähle mit **Prompt-Preset hinzufügen…** ein oder mehrere Presets. Das Skript läuft dann nur, solange eines dieser Presets aktiv ist. Ist der Schalter aus, steht dort „Gilt für alle Prompt-Presets“. Wähle mindestens ein Preset, wenn er an ist.
- Am Preset: Öffne das Preset und geh zu seinem Abschnitt **Regex**. Die Karte **Regex-Skripte** listet die mit diesem Preset verknüpften Skripte auf. Klick auf **Regex erstellen**, um ein Skript anzulegen, das von Anfang an mit diesem Preset verknüpft ist, oder verknüpfe mit **Vorhandenes Skript hinzufügen** eines, das du schon hast.

Verknüpfst du ein globales Skript mit einem Preset, läuft es nicht mehr mit anderen Presets. Im selben Abschnitt steht der **Scoped regex default** des Presets; siehe [Presets](../prompts/presets.md).

<a id="import-and-replace-scripts"></a>

## Skripte importieren und ersetzen

### Aus SillyTavern importieren

Marinara liest Regex-Skripte, die in einer SillyTavern-Charakterkarte mitgeliefert werden. Beim Import einer Karte bietet die Option **Regex-Skripte** zwei Möglichkeiten:

- **Dieser Charakter** (beim Ordnerimport **Jeder Charakter**, die Standardeinstellung): Die Skripte bleiben an diesen Charakter gebunden. Chats mit diesem Charakter starten mit **Zugeordnete Regex-Skripte** auf **Exklusiv**, sodass die Skripte wie die Charakterskripte von SillyTavern die Nachrichten dieses Charakters ändern.
- **Global**: Die Skripte landen unter **Bibliothek → Regex-Skripte** (im klassischen Layout **Voreinstellungen → Regex-Skripte**) und laufen in jedem Chat.

Die Auswahl erscheint im Importfenster für einzelne Charaktere und im Ablauf **Aus SillyTavern-Ordner importieren**. Skripte mit leerem Muster oder mit einem Muster, das die Sicherheitsprüfung nicht besteht, werden übersprungen, ebenso Skripte, die nur für Slash-Befehle, World Info oder Reasoning laufen. Der Importbericht zählt sie auf. Ein Ordnerimport übernimmt auch die globalen Skripte von SillyTavern aus `settings.json`.

Um eine aus SillyTavern exportierte Regex-Datei im Format `.json` zu importieren, öffne **Bibliothek → Regex-Skripte** und klick oben auf **Importieren**. Im Tab **Erweitert** eines Charakters importierst du über **Regex-Skripte aus JSON importieren** in der Karte **Regex-Skripte** Skripte für diesen Charakter. Siehe [Aus SillyTavern importieren](../data/importing-from-sillytavern.md).

Jede Installation enthält außerdem ein globales Skript, **Clean HTML (Outgoing Prompt)**. Es entfernt HTML aus dem Text, der an die KI gesendet wird, und lässt die angezeigten Nachrichten unverändert. Schalte es aus, wenn das HTML einer Karte die KI erreichen muss.

**Regex-Skripte als JSON exportieren** speichert alle globalen Skripte in einer Datei. Mit **Exportieren** während der Skriptauswahl speicherst du nur diese Skripte. Ein Regex-JSON-Export behält die einzelnen Skripteinstellungen. Nutze **Profil exportieren** mit **Marinara Native**, um auch Ordnerzugehörigkeit und Pauseneinstellungen zu behalten. Siehe [Ein Profil exportieren](../data/backup-and-restore.md#export-a-profile). Aus Regex-JSON importierte Skripte erscheinen auf der obersten Ebene. Verschiebe sie nach dem Import in einen Ordner.

### Ein Regex-Paket ersetzen

1. Wähle unter **Bibliothek → Regex-Skripte** (im klassischen Layout **Voreinstellungen → Regex-Skripte**) die Option **Regex-Skripte auswählen**.
2. Markiere die Einträge des alten Pakets. **Alle Regex-Skripte auswählen** wählt die gesamte Bibliothek aus, auch Skripte in zugeklappten Ordnern.
3. Klick in der Aktionsleiste auf **Löschen**. Marinara bittet dich um Bestätigung. Möchtest du vorher eine Kopie behalten, klick vor dem Löschen auf **Exportieren**.
4. Importiere das aktualisierte Paket.
5. Wenn du einen Ordner für das Paket nutzt, verschiebe die neuen Skripte dorthin.

Fehlgeschlagene Löschungen bleiben ausgewählt, damit du es erneut versuchen kannst. Nicht ausgewählte Skripte bleiben, wo sie sind. Sollen die neuen Skripte nur mit bestimmten Prompt-Presets laufen, siehe [Ein Skript auf Prompt-Presets begrenzen](#limit-a-script-to-prompt-presets).

<a id="safety-and-performance"></a>

## Sicherheit und Geschwindigkeit

Jedes Muster wird geprüft, bevor es gespeichert oder ausgeführt werden kann. Ein Muster, das wahrscheinlich langsam läuft und die App aufhängt, wird mit dieser Meldung blockiert, und das Speichern bleibt gesperrt, bis du es korrigierst:

```text
Regex pattern is unsafe: avoid nested quantifiers, ambiguous quantified alternatives, and oversized patterns.
```

Siehst du diese Meldung, mach das Muster kürzer und einfacher. Vermeide diese Formen:

- Muster mit mehr als 1.000 Zeichen.
- Eine wiederholte Gruppe innerhalb einer weiteren wiederholten Gruppe, etwa `(a+)+`.
- Zwei breite Platzhalter direkt hintereinander, etwa `.*.*` oder `\s*\w*`. Ein breiter Platzhalter ist ein Token wie `.*`, `\s*` oder `\w+`, das beliebig viel Text erfassen kann.
- Drei oder mehr breite Platzhalter irgendwo in einem Muster, auch mit anderem Text dazwischen.

Eine einzelne Wiederholung wie `a+` oder `(a+)` oder ein einzelner breiter Platzhalter, etwa ein alleinstehendes `.*`, ist unproblematisch.

Selbst ein sicheres Muster hat auf einer langen Nachricht ein Zeitlimit pro Ersetzung. Braucht ein Skript bei einer Nachricht zu lange, überspringt die App das Skript nur für diese Nachricht. Das Skript bleibt eingeschaltet und versucht es bei der nächsten Nachricht erneut. Teste ein neues Muster zuerst im **Live Test** an kurzem Beispieltext.

<a id="older-scripts-and-messages"></a>

## Ältere Skripte und Nachrichten

- **Entfernen aus** bei älteren Importen: Skripte, die vor Einführung von **Entfernen aus** importiert wurden, verwenden **Gesamtem Ergebnis**. Entfernt eines davon zu viel, importiere es erneut oder stell es auf **Gefundenem Text** um.
- Ältere Nachrichten von dir: Bei manchen älteren Nachrichten sind die Änderungen durch Skripte mit **Nur Anzeige** und **Beides** bereits im gespeicherten Text enthalten. Diese Nachrichten werden so angezeigt, wie sie gespeichert wurden, damit ein Skript nicht zweimal angewendet wird.

## Verwandte Anleitungen

- [Makros](../prompts/macros.md)
- [Charaktere anlegen und bearbeiten](../characters/creating-and-editing-characters.md)
- [Aus SillyTavern importieren](../data/importing-from-sillytavern.md)
