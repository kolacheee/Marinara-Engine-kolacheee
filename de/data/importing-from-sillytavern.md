# Aus SillyTavern importieren

Hol deine SillyTavern-Daten in Marinara Engine. Importiere jeweils eine Datei oder lass einen ganzen SillyTavern-Ordner durchsuchen und importiere alles auf einmal.

Kommst du stattdessen von Character.AI oder JanitorAI? Siehe [Umstieg von Character.AI oder JanitorAI](coming-from-character-ai.md).

## Was du übernehmen kannst

| SillyTavern-Daten | In Marinara |
| --- | --- |
| Charaktere | Charaktere |
| Chats und Gruppenchats | Chats |
| Presets | Presets (die Abschnitte des Prompts und die Sampler-Einstellungen des Presets) |
| World Info | Lorebooks (Notizen, die die KI liest, wenn bestimmte Wörter vorkommen) |
| Hintergründe | Chat-Hintergründe |
| Personas | Personas (das Profil, das dich vertritt) |
| Regex-Skripte | Regex-Skripte (Suchen-und-Ersetzen-Regeln für Text): die jeder Karte, die eines Presets und die globalen aus `settings.json` (Ordnerimport) |
| Lorebook-Verknüpfungen | Das World-Info-Buch einer Karte, das Lorebook einer Persona, zusätzliche Bücher eines Charakters und die in jedem Chat eingeschalteten Bücher (Ordnerimport) |
| Chat-Variablen, Reasoning | Die Variablen des Chats und das Reasoning jeder Antwort |

## Schneller Import einzelner Dateien

1. Öffne **Einstellungen → Daten → SillyTavern-Import**.
2. Klick auf die Schaltfläche für deinen Dateityp.
3. Wähle die Datei. **Charakter importieren (JSON/PNG)**, **Preset importieren (JSON)** und **Lorebook importieren (JSON)** öffnen dasselbe Fenster wie **Importieren** in der Bibliothek, mit denselben Optionen und demselben Bericht darüber, was übernommen wurde und was nicht.

| Schaltfläche | Datei |
| --- | --- |
| **Charakter importieren (JSON/PNG)** | Eine `.json`- oder `.png`-Charakterkarte. |
| **Chat importieren (JSONL)** | Ein `.jsonl`-Chatprotokoll (ein JSON-Eintrag pro Zeile, das Format, in dem SillyTavern Chats speichert). |
| **Preset importieren (JSON)** | Ein `.json`-Preset. |
| **Lorebook importieren (JSON)** | Eine `.json`-World-Info-Datei. |

Über den Schaltflächen fügen **Tag imported** (als importiert markieren) und **Tag source** (Quelle markieren), die beide standardmäßig eingeschaltet sind, den importierten Elementen die Tags **Imported** und **ST** hinzu. Entferne bei einer der Optionen den Haken, wenn der entsprechende Tag nicht hinzugefügt werden soll. Das Fenster, das sich öffnet, übernimmt diese Auswahl. Namen und Beschreibungen der Importe bleiben erhalten. Ein Regex-Skript ist eine Suchen-und-Ersetzen-Regel für Text. Siehe [Charakterkarten importieren und exportieren](../characters/import-export.md).

Enthält eine Charakterkarte ein Lorebook, fragt die Leiste „Charakter importieren“, was damit geschehen soll: **Lorebook importieren** behält es als wiederverwendbares Lorebook, **Ausgeblendet importieren** behält es mit dem Charakter verknüpft, zeigt es aber nicht in der Lorebook-Liste an, und **Skip lorebook** importiert nur den Charakter.

Nach dem Import einer Karte zeigt ihre Zeile, was mitgekommen ist: ihre Regex-Skripte, ihre Character’s Note (als **Tiefen-Prompt** beibehalten), an die nächstgelegene Position verschobene Lorebook-Einträge und ihr World-Info-Lorebook. Eine Karte nennt ihr World-Info-Buch; ist hier ein Lorebook mit diesem Namen vorhanden, wird es verknüpft. Andernfalls nennt die Zeile das Buch. Importiere es mit **Lorebook importieren (JSON)**, dann wird es mit der Karte verknüpft.

Eine einzelne World-Info-Datei hat keine eigene Einstellung für Suchtiefe oder Rekursion, da SillyTavern sie in den globalen Einstellungen speichert. Sie erhält Suchtiefe 2 mit ausgeschalteter rekursiver Suche, sofern ihre Einträge nicht die Rekursionsschalter nutzen (dann ist die Rekursion an). Der Import nennt die verwendeten Einstellungen. Du kannst sie in den Einstellungen des Lorebooks ändern.

**Chat importieren (JSONL)** erstellt einen Roleplay-Chat, sofern die Datei keinen anderen Modus festhält, und öffnet ihn. Ein Bericht zeigt, was übernommen wurde: die Autorennotizen, die Persona, die Chat-Variablen und Nachrichten, die für die KI ausgeblendet bleiben. Er bleibt sichtbar, bis du auf **Schließen** klickst. Hat keine Persona den Namen des Nutzers im Chat, bietet er **Persona „name“ erstellen** an. Das erstellt die Persona und weist sie dem Chat zu.

### Regex-Skripte aus einer JSON-Datei importieren

SillyTavern exportiert Regex-Skripte als `.json`-Dateien. Öffne Bibliothek → **Regex-Skripte** und klick oben auf **Importieren**. Die Skripte einer Karte werden mit der Karte importiert, die globalen aus `settings.json` mit einem Ordnerimport.

### Einen Chat in einen Modus deiner Wahl importieren

Um den Modus zu wählen, importier die Chat-Datei über die Liste **Chats**: Klick auf den Tab des gewünschten Modus und dann auf die Schaltfläche **Importieren** (der Download-Pfeil) neben **Neu**. Ein SillyTavern-Chat öffnet sich im Modus dieses Tabs. Siehe [Einen Chat als neuen Chat importieren](../chats/export-import.md#import-a-chat-as-a-new-chat).

<a id="import-a-sillytavern-folder"></a>

## Einen SillyTavern-Ordner importieren

Bevor du loslegst: Läuft Marinara in der Handy-App auf dem Handy selbst, gibt es keinen Ordnerimport. Importiere stattdessen einzelne Dateien. Der Assistent liest Dateien auf dem Server-Rechner. Liegt SillyTavern auf einem anderen Rechner, kopiere zuerst seinen Ordner (den, in dem du SillyTavern installiert hast) auf den Marinara-Rechner. Auf dem Rechner mit Marinara funktioniert der Assistent sofort. Von einem anderen Gerät aus musst du das Admin-Secret auf dem Server festlegen und unter **Einstellungen → Erweitert → Sicherheit** eingeben. Siehe [Marinara sichern und wiederherstellen](backup-and-restore.md) und den Abschnitt „Privileged APIs (ADMIN_SECRET)“ der [Referenz zur Server-Konfiguration](../CONFIGURATION.md).

1. Öffne **Einstellungen → Daten → SillyTavern-Import**.
2. Klicke auf **Aus SillyTavern-Ordner importieren**.
3. Wähle deinen SillyTavern-Ordner. Nimm den Hauptordner, meist den, der `data/` oder `public/` enthält. Nutze einen dieser Wege:
   - Klicke auf **Browse** und wähle den Ordner.
   - Gibt es keine Ordnerauswahl (ein entfernter Server), öffnet sich ein Ordner-Browser in der App. Er listet nur Ordner im Home-Ordner des Benutzers, der den Server betreibt. Klick auf **Diesen Ordner wählen**.
   - Gib den Pfad in **Ordner** ein, zum Beispiel `/home/you/SillyTavern`. Ein eingegebener Pfad funktioniert, wenn er innerhalb des Home-Ordners des Benutzers liegt, der den Server ausführt. Ist die Server-Einstellung `IMPORT_ALLOWED_ROOTS` gesetzt, muss er stattdessen in einem der dort angegebenen Ordner liegen.
4. Klick auf **Ordner scannen**. Marinara zeigt, wie viele Elemente es in jeder Kategorie gefunden hat.
5. Wähle unter **Wähle genau aus, was importiert wird** die gewünschten Elemente aus. Jede Kategorie hat die Schaltflächen **Alle** und **Keine** sowie einen Pfeil, der ihre einzelnen Elemente ein- oder ausblendet.
6. Klick auf **Auswahl importieren**. Ein Fortschrittsbalken zeigt das aktuelle Element und eine Zahl pro Kategorie.
7. Wenn alles importiert wurde, schließt sich das Fenster, und die Meldung **Import abgeschlossen!** zeigt die Zahl für jede Kategorie. Ist etwas fehlgeschlagen, übersprungen worden oder zu prüfen, bleibt das Fenster offen: Lies die Ergebnisse und klick auf **Fertig**. Jede Zeile zeigt, wie viele Elemente importiert und wie viele übersprungen wurden, weil du sie schon hattest. Unter den Zahlen nennt **Nicht übernommen** die Inhalte des Ordners, für die es hier keine passende Funktion gibt. Eine kurze Liste zeigt, wie viele Chats ihre Autorennotizen, Persona und Chat-Variablen behalten haben, für welche SillyTavern-Benutzernamen hier keine Persona existierte, wo Presets World Info einfügen, welche Preset-Einstellungen ausgelassen wurden und welche Lorebooks verknüpft oder global gemacht wurden. Das eigene Lorebook eines Chats (die Chat-Lore von SillyTavern) wird in diesem Chat eingeschaltet, wenn der Ordner das Lorebook enthält. Ein Einzelimport eines Chats schaltet es ein, wenn hier bereits ein Lorebook mit diesem Namen vorhanden ist. Andernfalls nennt das Ergebnis seinen Namen, und du kannst es nach dem Import unter **Chat-Einstellungen > Lorebooks** hinzufügen.

**Bereits Vorhandenes überspringen** (standardmäßig an) lässt Charaktere, Chats, Personas, Presets und Lorebooks aus, die du schon hast – ob aus einem früheren Ordnerimport oder einzeln importiert. Ein Preset oder Lorebook gilt als vorhanden, wenn eines mit demselben Namen das Datum der Datei hat. Eine in SillyTavern geänderte Datei wird deshalb erneut als neue Kopie importiert. Eine SillyTavern-Persona mit demselben Namen wie eine deiner Personas wird nicht kopiert: Ihre Chats werden mit deiner verknüpft. Ein Chat, der mit einer älteren Version einzeln importiert wurde, wird nicht erkannt und noch einmal importiert.

Unter **Tastatur** ist **SillyTavern-Tasten verwenden (Enter sendet in Roleplay, ←/→ wechseln Swipes, → beim neuesten Swipe erstellt einen neuen)** standardmäßig aus. Setze den Haken, damit Marinara nach Abschluss des Imports **Sende auf Enter** für Roleplay und **Mit Pfeil links/rechts zwischen Swipes wechseln** einschaltet. So funktionieren die Tasten wie in SillyTavern. Beides sind gewöhnliche Einstellungen. Um dieselbe Tastenbelegung ohne Import zu nutzen oder sie wieder auszuschalten, nutze **SillyTavern-Tasten verwenden** unter **Einstellungen → Chatten → Nachrichtenbox**: ein Schalter für beide Optionen (Ausschalten setzt beide auf die Standardwerte zurück). Du kannst sie dort unter **Nachrichtenbox** und **Bearbeiten & Swipes** auch einzeln ändern.

Die meisten Elemente sind vorausgewählt. Die Standard-Presets von SillyTavern, etwa `deterministic`, `neutral` und die `universal-*`-Presets, lässt Marinara unmarkiert, und ein Banner weist darauf hin. Lass sie unmarkiert, solange du keine Kopien willst.

Findet die Suche Charaktere, erscheinen drei weitere Optionen:

**Karten-Tags** (Standard **Alle**):

- **Alle** behält die Tags der Quelle.
- **Keine** überspringt sie.
- **Existing only** behält nur Tags, die du schon hast.

**Regex-Skripte** (Standard **Jeder Charakter**):

- **Jeder Charakter** lässt die Skripte jeder Karte an diesen Charakter gebunden. Chats mit diesem Charakter starten mit **Zugeordnete Regex-Skripte** auf **Exklusiv**, sodass die Skripte wie in SillyTavern die Nachrichten dieses Charakters ändern. Siehe [Regex-Skripte](../extending/regex-scripts.md#the-per-chat-scoped-regex-scripts-setting).
- **Global** fügt sie unter **Bibliothek → Regex-Skripte** hinzu, wo sie in jedem Chat laufen. Siehe [Regex-Skripte](../extending/regex-scripts.md#manage-your-scripts).

**Lorebooks** (Standard **Alle**), für Lorebooks innerhalb von Charakterkarten:

- **Alle** importiert das Lorebook jeder Karte in die Lorebook-Bibliothek.
- **Ausgeblendet** importiert es, ohne es in der Lorebook-Bibliothek anzuzeigen. Es wirkt weiterhin für seinen Charakter.
- **Keine** behält Lorebooks nur innerhalb der Karten.

Wenn es nicht funktioniert hat:

- „Could not find SillyTavern data directory.“ heißt, dass Marinara diesen Ordner nicht lesen kann. Wähle den SillyTavern-Hauptordner.
- „Marinara can only read folders inside your home folder“ bedeutet, dass der Ordner außerhalb des Home-Ordners des Benutzers liegt, der den Server ausführt. Verschiebe den SillyTavern-Ordner dorthin oder bitte den Serverbetreiber, seinen Speicherort mit `IMPORT_ALLOWED_ROOTS` zu erlauben. Ist diese Einstellung gesetzt, muss auch ein ausgewählter Ordner innerhalb eines ihrer Ordner liegen. Siehe die [Server-Konfiguration – Referenz](../CONFIGURATION.md).
- Erhält **Durchsuchen** einen eingegebenen Pfad außerhalb des Home-Ordners, öffnet sich der Ordnerbrowser stattdessen im Home-Ordner.
- Schlägt ein Element fehl, überspringt Marinara es, macht weiter und listet es im letzten Schritt unter den Warnungen auf, zum Beispiel `Character "Foo": error message`.

## Was mit deinen Daten passiert

- Chatdateien, die zu einem Charakter gehören, werden als Verzweigungen eines Chats importiert. Eine Verzweigung ist eine Kopie eines Chats, die du getrennt fortsetzt. Jeder Chat wird nach seiner SillyTavern-Datei benannt, wie beim Einzelimport. Heißt eine Datei noch „New Chat“, bekommt der Chat den Namen des Charakters.
- Gruppenchats werden als Roleplay-Chats im Modus **Einzeln** importiert, sodass jeder Charakter der Reihe nach antwortet, in SillyTaverns Sprechreihenfolge. Eine einzelne Gruppenchat-Datei verknüpft jede Antwort mit dem gleichnamigen Charakter in deiner Bibliothek, importiere die Charaktere also zuerst. Gibt es keinen passenden Charakter zu einem Sprecher, bleiben dessen Zeilen ohne Charakterzuordnung erhalten.
- Nachrichten, die in SillyTavern für die KI ausgeblendet waren, bleiben ausgeblendet.
- Importierte Einträge behalten das Datum der letzten Änderung der Quelldatei, nicht das Importdatum. Jede Chat-Nachricht behält das Datum, mit dem SillyTavern sie gespeichert hat.
- Die **Autorennotiz** eines Chats wird samt Tiefe, Häufigkeit und Rolle importiert. Hat SillyTavern sie vor oder nach dem Story-String platziert, fügt Marinara sie in der eingestellten Tiefe in den Chat ein und weist beim Import darauf hin. Eine in SillyTavern ausgeschaltete Notiz (Häufigkeit 0) bleibt aus. Ein JSONL-Export schreibt die Notiz mit SillyTaverns eigenen Schlüsseln zurück.
- Eine Chatdatei erhält dein Standard-Prompt-Preset, wie ein hier gestarteter Chat; ein Einzelimport nennt es. Ohne Standard-Preset hat der Chat keines, und der Import weist darauf hin. Wähl unter **Chat-Einstellungen > Prompt-Preset** ein anderes. Ein als Verzweigung importierter Chat behält das Preset des geöffneten Chats.
- Der **System-Prompt** einer Karte, der `{{original}}` enthält, ersetzt in Roleplay-Chats mit einem Charakter den **Haupt-Prompt** des Presets, wie in SillyTavern: `{{original}}` wird zum Text des Main Prompt, sodass dieser einmal gesendet wird und die Karte ihren System-Prompt auslässt. Ein Main Prompt, für den in SillyTavern **Überschreibungen verbieten** eingeschaltet war, bleibt erhalten, ebenso der Main Prompt des Presets in Gruppenchats. Ein System-Prompt ohne `{{original}}` wird wie bisher innerhalb der Karte gesendet.
- Ein Chat wird mit der Persona verknüpft, die SillyTavern verwendet hat: mit der fest zugewiesenen Persona, sonst mit der Persona, die genauso heißt wie der Benutzer des Chats. Importiere Personas im selben Durchlauf oder lege vorher eine mit diesem Namen an. Gibt es keine passende, bleibt der Chat ohne Persona, und der Import nennt die fehlende Persona.
- Ein Preset behält SillyTaverns zwei Positionen für World Info. **Weltinfo (davor)** und **Weltinfo (danach)** werden zu eigenen Abschnitten, sodass Einträge, die nach dem Charakter stehen sollen, weiterhin danach kommen. Schaltet ein Preset eine der beiden Positionen aus, lässt es diese Einträge aus, wie SillyTavern. Ein Preset mit nur einer World-Info-Position erhält einen **Weltinfo**-Abschnitt, der beide sendet. Ein mit einer älteren Version importiertes Preset kann einen einzigen Abschnitt **Weltinfo** haben. Um ihn aufzuteilen, importier es erneut oder füg unter **Prompt-Reihenfolge** die Marker **Lorebook-Marker (Davor)** und **Lorebook-Marker (Danach)** an den gewünschten Stellen ein und entfern den alten Abschnitt **Weltinfo**.
- World-Info-Einträge, die in SillyTavern vor oder nach den Autorennotizen stehen, werden als Systemnachrichten in Tiefe 4 eingefügt, wo die Autorennotizen stehen (Einträge nach der Notiz folgen direkt auf die Einträge davor: Ihr Reihenfolgewert wird um 1 erhöht, und der Import weist darauf hin). Einträge, die vor oder nach den Beispielnachrichten stehen, werden nach den Charakterdefinitionen eingefügt. Der Import zeigt, wie viele verschoben wurden.
- Ein Preset bringt seine Sampler-Einstellungen mit: Temperatur, Top P, Top K, Min P, Frequency und Presence Penalty, Reasoning Effort, den Assistenten-Prefill und **Systemnachrichten zusammenfassen**. Sie sind die Anfangswerte für Chats, die dieses Preset verwenden; eigene Werte der Verbindung oder des Chats haben weiterhin Vorrang. Maximale Antwortlänge und Kontextgröße bleiben bei deiner Verbindung; der Import nennt die Werte aus der Datei, damit du sie dort einstellen kannst. Repetition Penalty wird nicht in Presets gespeichert: Der Import nennt den Wert, und du kannst ihn unter **Erweiterte Parameter** im Bereich **Sampler für deinen eigenen Server** an der Verbindung oder am Chat einstellen. Für Top A gibt es hier keine Einstellung; es wird ausgelassen.
- SillyTavern füllt seine Marker-Prompts (Chat History, Char Description, World Info und ähnliche) selbst aus, daher nennen manche Dateien sie nur in der Prompt-Reihenfolge. Sie erhalten trotzdem ihre Abschnitte, und der Import listet sie auf. Einträge der Prompt-Reihenfolge ohne Prompt in der Datei werden als ausgelassen genannt. Ein Preset ohne Abschnitt **Chatverlauf** sendet keine Nachrichten des Chats: Der Import warnt davor, ebenso **Chat-Einstellungen > Prompt-Preset**, solange ein Chat es nutzt.
- Lorebooks werden wie in SillyTavern verknüpft. Das World-Info-Buch einer Karte wird mit dem Charakter verknüpft, ebenso die zusätzlichen Bücher, die `settings.json` einem Charakter zuweist. Das Lorebook einer Persona wird mit der Persona verknüpft. Bücher, die in SillyTavern für jeden Chat eingeschaltet waren, werden global. Ein genanntes Buch, das weder im Ordner noch hier vorhanden ist, wird aufgelistet, damit du es importieren und in seinen Einstellungen verknüpfen kannst. Hat das eigene Lorebook einer Karte denselben Namen wie ihr World-Info-Buch, wird nur die Kopie der Karte verknüpft.
- Lorebooks aus dem Ordner nutzen SillyTaverns World-Info-Einstellungen aus `settings.json`: Suchtiefe, rekursive Suche, das Limit für Rekursionsschritte (unbegrenzt wird zu 10, dem hiesigen Höchstwert) und die Obergrenze des Token-Budgets. SillyTaverns Hauptbudget ist ein Anteil des Kontexts, für den es hier keine Entsprechung gibt. Bücher behalten deshalb 2.048 Tokens, sofern keine Obergrenze gesetzt war.
- Die Variablen eines Chats (`{{setvar}}` und `{{getvar}}`) werden zu seinen Chat-Variablen, und das Reasoning jeder Antwort wird als Denkprozess übernommen.
- Ein Checkpoint wird zur Verzweigung seines ursprünglichen Chats, nach der letzten gemeinsamen Nachricht, wenn beide im selben Durchlauf importiert werden.
- Die Character’s Note einer Karte wird zu ihrem **Tiefen-Prompt** (Tab „Erweitert“), der mit derselben Tiefe und Rolle gesendet wird.
- Charaktere, Personas, Lorebooks, Presets und Chats erhalten die Tags **Importiert** und **ST**, sofern du nicht bei **Als importiert taggen** oder **Quelle taggen** oberhalb von **Auswahl importieren** den Haken entfernst. Ihre Namen und Beschreibungen bleiben unverändert.

## Was sich nicht übernehmen lässt

Der Assistent liest nur die Kategorien aus der ersten Tabelle. Andere SillyTavern-Daten wie globale App-Einstellungen und Verbindungsprofile werden nicht importiert. Die Liste **Nicht übernommen** im Ergebnis des Ordnerimports zählt die gefundenen Inhalte ohne passende Funktion hier auf: Schnellantwort-Sets, Instruct-Vorlagen, Kontextvorlagen und System-Prompts.

Außerdem nicht übernommen werden:

- Regex-Skripte, die nur für Slash-Befehle, World Info oder Reasoning laufen, da die hiesigen Regex-Skripte diese Bereiche nicht abdecken. Der Import zählt sie auf.
- Die Position der Autorennotizen. Die Notiz wird immer in ihrer Tiefe in den Chat eingefügt.
- STscript, Logit Bias und CFG, für die es hier keine Entsprechung gibt. Siehe [Von SillyTavern umsteigen](coming-from-sillytavern.md#not-available-or-different).

Chats, die importiert wurden, bevor Nachrichtendaten ausgelesen wurden, erhielten den Importzeitpunkt als Nachrichtendatum. Um das bei einem Chat zu korrigieren, lösche ihn und importiere seine Datei erneut (entferne bei einem Ordnerimport das Häkchen bei **Bereits Vorhandenes überspringen**).

## Verwandte Anleitungen

- [Charakterkarten importieren und exportieren](../characters/import-export.md)
- [Lorebooks importieren und exportieren](../lorebooks/import-export.md)
- [Chats exportieren und importieren](../chats/export-import.md)
- [Regex-Skripte](../extending/regex-scripts.md)
