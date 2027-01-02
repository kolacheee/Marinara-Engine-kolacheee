# Charakterkarten importieren und exportieren

Eine Charakterkarte ist eine Datei mit genau einem Charakter darin: Name, Beschreibung, Persönlichkeit, Begrüßungen und oft ein Avatar-Bild. Importiere Karten, um Charaktere aus anderen Apps und von anderen Seiten hinzuzufügen. Exportiere deine eigenen Charaktere, um sie zu sichern oder weiterzugeben.

<a id="importing-a-character"></a>

## Einen Charakter importieren

Bevor du anfängst: Du brauchst eine Charakterkarten-Datei auf deinem Gerät. Willst du stattdessen online nach Karten suchen, siehe [Card Browser](bot-browser.md).

1. Öffne **Bibliothek**, dann **Charaktere**.
2. Klick oben auf **Importieren**. Die Leiste **Charakter importieren** öffnet sich oben auf der Seite, über deinen Karten, mit den Importoptionen.
3. Stell bei Bedarf die Importoptionen in der Leiste ein, klick dann auf **Durchsuchen…** und wähle deine Dateien. Du kannst mehrere Dateien auswählen, auch gemischte Typen. Die Optionen gelten für jede Datei dieses Durchgangs. Du kannst Dateien auch auf der Leiste ablegen. Um stattdessen von einer Chub- oder JannyAI-Seite zu importieren, füge ihren Link unter **Link** ein und klick auf **Öffnen**: Die Karte öffnet sich unter [Online suchen](bot-browser.md#open-a-card-from-a-link), wo **Importieren** sie herunterlädt.
4. Warte die Ergebnisliste in der Leiste ab. Jede Datei zeigt einen grünen Haken oder eine rote Markierung mit einer Fehlermeldung. Der Text lautet `Imported "Name"`, `Imported "Name" with its embedded lorebook` oder `Imported "Name" without creating the embedded lorebook`.
5. Unter der Zeile jedes importierten Charakters stehen **Öffnen** (sein Editor) und **Chat starten**. Wurde eine einzelne Karte importiert, erscheint außerdem eine Meldung mit **Öffnen**. Oder such den neuen Charakter unter **Charaktere**. Klick auf **Schließen** oder **×**, um die Leiste auszublenden.

Das Fenster bleibt mit einer Ergebnisliste offen, wenn etwas deine Aufmerksamkeit braucht: Eine Datei ist fehlgeschlagen (eine rote Markierung mit einer Fehlermeldung), du hast eine Karte übersprungen, ein eingebautes Lorebook konnte nicht angelegt werden oder **Split description into fields** hat Text verschoben.

Marinara nimmt vier Dateitypen an:

| Dateityp | Was es ist |
| --- | --- |
| **.json** | Eine als Text gespeicherte Karte. Marinara-Exporte (`.marinara.json`) sind ebenfalls .json-Dateien. |
| **.png** | Ein Kartenbild, dessen Kartendaten im Bild versteckt liegen. |
| **.charx** | Ein Kartenpaket, gespeichert als ZIP-Datei. |
| **.marinara** | Eine Marinara-Exportdatei. |

Ein Marinara-Export behält die meisten Details. Die anderen Typen stammen aus SillyTavern, Chub, Risu und ähnlichen Werkzeugen.

Wenn es nicht funktioniert hat: Lies die rote Meldung neben der Datei. Die übrigen Dateien des Durchgangs werden trotzdem importiert.

<a id="import-options"></a>

### Importoptionen

| Option | Möglichkeiten |
| --- | --- |
| **Karten-Tags** | **Alle** (Standard): jedes Tag behalten. |
| | **Keine**: die Tags überspringen. |
| | **Existing only**: nur Tags behalten, die es in deiner Bibliothek schon gibt. |
| **Regex-Skripte** | **Dieser Charakter** (Standard): Die Regeln laufen für diesen Charakter. |
| | **Global**: Die Regeln landen unter **Bibliothek → Regex-Skripte** (im klassischen Layout **Voreinstellungen → Regex-Skripte**) und können chatübergreifend laufen. |
| **Lorebooks** | **Nachfragen** (Standard): nachfragen, wenn eine Karte ein eingebautes Lorebook hat. Siehe unten. |
| | **Alle**: das Lorebook jeder Karte auch in deine Lorebooks importieren. |
| | **Ausgeblendet**: das Lorebook jeder Karte importieren, aber nicht in deiner Lorebook-Liste anzeigen. Es funktioniert weiterhin für seinen Charakter. |
| | **Keine**: Lorebooks nur innerhalb der Karten behalten. |
| **Beschreibung** | **Beschreibung auf Felder aufteilen**, standardmäßig aus. Hake es an, um gekennzeichneten Text zu Persönlichkeit, Aussehen und Ähnlichem aus **Beschreibung** in eigene Felder zu verschieben. |
| **Import tags** (Tags importieren) | **Tag imported** (standardmäßig an): fügt das Tag **Imported** hinzu. |
| | **Tag source** (standardmäßig an): fügt ein Tag für die Herkunft der Datei hinzu: **ST** bei einer SillyTavern-Karte, **CharX** bei einer `.charx` und **Marinara** bei einem Marinara-Export. |

Eine Karte, die Marinara selbst exportiert hat (jede Datei im Format **Compatible** oder **Marinara-Format**), bekommt beim erneuten Import keines der beiden Tags, da deine eigene Karte zurückkehrt. Der Hinweis unter den Kästchen erklärt das. Karten aus dem [Bot Browser](bot-browser.md) erhalten weiterhin das Tag ihrer Website.

Importierte Objekte behalten ihren eigenen Namen und ihre eigene Beschreibung. Um alles zu finden, was du importiert hast, wähl im Filter **Tags** neben der Suche **Imported**. Jede Importleiste der Bibliothek (Characters, Personas, Lorebooks, Presets) und der Chat-Import haben dieselben beiden Kästchen unter **Import tags**. Der [Bot Browser](bot-browser.md) verwendet den Namen der Website als Quelle, zum Beispiel **Chub**.

Das Datum **Erstellt** eines importierten Charakters gibt an, wann die Karte erstellt wurde: Es stammt aus der Karte, falls dort eines gespeichert ist, andernfalls aus dem Datum der Datei auf deinem Rechner. **Aktualisiert** gibt an, wann du sie importiert hast. Aktualisierst du einen Charakter aus einer neueren Karte, bleibt sein Datum **Erstellt** erhalten. Die Sortierung nach **Neueste** oder **Älteste** richtet sich nach **Erstellt**.

Regex-Skripte sind kleine Regeln, die Text ersetzen. Bleib bei **Character only**, solange du die Regeln nicht überall haben willst. Karten für Erzähler, Welten oder mehrere Charaktere bleiben beim Aufteilen unverändert.

<a id="cards-with-a-built-in-lorebook"></a>

### Karten mit eingebautem Lorebook

Ein Lorebook ist eine Sammlung von Hintergrundwissen, das die KI während eines Chats nachschlägt. Hat eine Karte ein eingebautes Lorebook und steht **Lorebooks** auf **Nachfragen**, hält der Import an und zeigt **Eingebettetes Lorebook gefunden**. Dort steht jede Datei mit der Anzahl ihrer Einträge. Wähle eine Option für den gesamten Durchgang:

- **Lorebook importieren** legt zusätzlich ein eigenständiges Marinara-Lorebook an, das mit dem Charakter verknüpft ist.
- **Ausgeblendet importieren** legt es ebenfalls an, zeigt es aber nicht in deiner Lorebook-Liste. Es funktioniert weiterhin für seinen Charakter. Wähle das, wenn das Lorebook nur für diesen einen Charakter wichtig ist und nicht zwischen deinen eigenen Lorebooks stehen soll.
- **Kein Import** belässt das Lorebook nur innerhalb der Karte.

Solange der Import hier oder bei **Bereits in deiner Bibliothek** auf eine Antwort wartet, gehen Dateien, die du ablegst oder auswählst, nicht verloren: Die Leiste zeigt, wie viele warten, und importiert sie direkt nach deiner Antwort. Die Zusammenfassung zählt dann alle Dateien. Karten, die du übersprungen hast (oder deren Import du abgebrochen hast), stehen getrennt von den importierten als **Übersprungen** darin.

### Einen kompletten SillyTavern-Ordner importieren

Um eine komplette SillyTavern-Installation zu übernehmen, nimm den Massenimport in **Einstellungen** im Tab **Importe**. Er bringt Charaktere, Chats, Presets und Lorebooks gemeinsam mit. Siehe [Aus SillyTavern importieren](../data/importing-from-sillytavern.md).

<a id="update-a-character-you-already-have"></a>

## Einen vorhandenen Charakter aktualisieren

Wenn der Autor einer Karte eine neuere Version veröffentlicht, kannst du deine Kopie aktualisieren, statt eine zweite hinzuzufügen. Der Charakter behält sein Feld **Title / comment** (Titel / Kommentar), seine Chats, Erinnerungen, Galerie, Sprites, seinen Ordner, Favoritenstern, seine Farben und deine eigenen Tags. Seine aktuelle Karte wird zuerst im **Versionsverlauf** gespeichert (auch bei ausgeschalteter automatischer Versionierung), damit du zurückwechseln kannst.

### Über die Importleiste

1. Importiere die neuere Kartendatei wie gewohnt (Schritte oben).
2. Passt sie zu einem vorhandenen Charakter, hält der Import bei **Bereits in deiner Bibliothek** an, und das Fenster scrollt dorthin nach oben. Marinara erkennt Karten, die von derselben Seite im Card Browser heruntergeladen wurden oder denselben Namen und Ersteller haben. Unter jeder Auswahl steht der Grund.
3. Wähl für jede Karte eine Möglichkeit:
   - **„Name“ aktualisieren**: diesen Charakter direkt aktualisieren. Das ist nur bei einer Karte von derselben Card-Browser-Seite der Standard.
   - **Anderen Charakter aktualisieren…**: einen beliebigen Charakter aus einer Liste wählen. Nutze das für eine Karte, die auf einem anderen Weg kam, etwa von einer Website über SillyTavern nach Marinara, sodass Name oder Ersteller nicht mehr übereinstimmen.
   - **Als neuen Charakter hinzufügen**: beide behalten. Das ist der Standard, wenn nur Name und Ersteller übereinstimmen, etwa bei einer selbst exportierten Karte. So wird nichts ohne deine Entscheidung überschrieben.
   - **Diese Karte überspringen**: die Karte auslassen.
4. Wähle, ob du **Bild der neuen Karte verwenden** möchtest und was mit den **Notizen des Erstellers** geschieht (siehe unten).
5. Klick auf die Schaltfläche unter den Auswahlmöglichkeiten. Bei einer Karte benennt sie die Aktion (**„Name“ aktualisieren**, **Als neuen Charakter hinzufügen** oder **Diese Karte überspringen**); bei mehreren heißt sie **Weiter**. **Abbrechen** lässt die Karten aus, und das Ergebnis zeigt, wie viele übersprungen wurden. Hat die Karte ein eingebautes Lorebook, fragt der nächste Schritt wie gewohnt danach. Das verknüpfte Lorebook eines aktualisierten Charakters bekommt die neuen Einträge, statt ein zweites Mal kopiert zu werden.
6. Das Fenster schließt sich, und eine Meldung sagt `Updated "Name". Its old card is in Version history.` Hast du eine Karte übersprungen, bleibt das Fenster offen und zeigt die Ergebnisse.

### Über den Charakter-Editor

1. Öffne den Charakter und speichere zuerst alle Änderungen.
2. Klick oben auf **⋯** und wähle **Aus Kartendatei aktualisieren…**.
3. Wähl die neuere Karte (.png, .json oder .charx), prüfe die Auswahl und klick auf **Aktualisieren**.

Bei einem Charakter aus dem [Card Browser](bot-browser.md) bietet dasselbe Menü **Nach Update suchen**. Es öffnet die Seite dieser Karte im Card Browser, wo du die neuere Version vergleichen und importieren kannst.

### Notizen des Erstellers

Die Notizen des Erstellers sind Anmerkungen des Autors zur Karte; manche hinterlegen dort eigenes CSS. Wähl eine Möglichkeit:

| Auswahl | Was passiert |
| --- | --- |
| **Meine und fremde Notizen zusammenführen** (Standard) | Dein Text und CSS bleiben erhalten. Vom Autor hinzugefügte Zeilen werden vor deinem ersten Style-Block eingefügt. Vom Autor entfernte Zeilen fallen weg, sofern du sie nicht geändert hast. Hast du die Notizen nie bearbeitet, werden sie einfach durch die der neuen Karte ersetzt. |
| **Anmerkungen der Karte verwenden** | Deine Notizen werden durch die der Karte ersetzt. |
| **Meine behalten** | Deine Notizen bleiben genau so, wie sie sind. |

Bei Karten, die vor dieser Funktion importiert wurden, sind die ursprünglichen Notizen nicht gespeichert. Beim ersten Zusammenführen werden deshalb nur Zeilen ergänzt, die du noch nicht hast.

### Ein Update rückgängig machen

Öffne den Charakter, such unter **Details** den **Versionsverlauf** und stelle die Version vor dem Update wieder her. Siehe [Versionsverlauf](creating-and-editing-characters.md#version-history).

## Einen Charakter exportieren

1. Öffne den Charakter im Editor.
2. Klick oben auf **⋯** und dann auf **Charakter exportieren**. Das Fenster **Charakter exportieren** öffnet sich.
3. Wähl ein Format. Marinara lädt die Datei herunter.

| Format | Was du bekommst | Am besten für |
| --- | --- | --- |
| **Marinara-Format** | Eine `.marinara.json`-Datei mit Marinara-Metadaten, Sprites, Galeriebildern und angehängten Lorebooks. | Einen Charakter mit allen Details zwischen Marinara-Installationen umziehen. |
| **Compatible JSON** | Eine einfache Kartendatei, die andere Apps lesen können. Marinara-eigene Extras wie Sprites und Galeriebilder fehlen darin. | Andere Apps, die JSON-Karten lesen. |
| **Kompatible PNG-Karte** | Ein Kartenbild mit den Daten im Bild. Sprites und Galeriebilder bleiben außen vor, außer du hakst **Sprites in kompatible PNG-Karten einschließen** an (siehe unten). | Apps und Seiten, die eine PNG-Karte erwarten, etwa SillyTavern, Chub und Risu. |

Hat der Charakter Sprites, zeigt das Fenster unter den Formaten ein Kontrollkästchen **Sprites in kompatible PNG-Karten einschließen** mit deren zusätzlicher Dateigröße (zum Beispiel „etwa 7,5 MB mehr“). Es ist anfangs nicht angehakt: Andere Apps ignorieren Marinara-Sprites, und sie können eine PNG-Karte um ein Vielfaches vergrößern. Hak es an, wenn die PNG-Datei an einen anderen Marinara-Nutzer geht, der die Sprites dann beim Import erhält. **Marinara-Format** behält sie immer.

**Kompatible PNG-Karte** verwendet den Avatar so, wie du ihn im Editor zugeschnitten hast. Der Bildausschnitt ist dadurch in anderen Apps derselbe. Ohne Zuschnitt wird das ganze Bild verwendet.

Jedes Format wird aus der gespeicherten Karte erstellt. Bei ungespeicherten Änderungen im Editor, etwa einem gerade festgelegten Bildausschnitt, weist das Fenster **Charakter exportieren** darauf hin und bietet **Änderungen speichern** an. Speichere vor der Formatwahl, damit die Änderungen enthalten sind.

Beide **Compatible**-Formate lassen weg, was nur für deine eigene Bibliothek wichtig ist: wie und woher die Karte importiert wurde und den Schalter für den Versionsverlauf. Marinaras kurze **Zusammenfassung** wandert in die Marinara-Erweiterung der Karte und kehrt zurück, wenn du die Datei in Marinara importierst.

Hat der Charakter ein verknüpftes Lorebook aus **Lorebooks**, das nicht in die Karte eingebettet ist, enthält die Datei es nicht. Das Fenster **Charakter exportieren** weist vor der Formatwahl darauf hin:

- Ein **Charakter**-Lorebook kann innerhalb der Karte mitreisen: Nutze zuerst **In die Karte einbetten** im Abschnitt **Lorebook** des Charakters.
- Ein **Welt**-Lorebook (oder jedes andere Lorebook, das kein Charakter-Lorebook ist) wird immer nur verknüpft, nie eingebettet. Daher enthält es keines der Formate. Das Fenster bietet für jedes eine Schaltfläche **Exportieren**, die es als eigene Datei im Format Compatible JSON herunterlädt, damit du es zusammen mit der Karte verschicken kannst.

Beide **Compatible**-Formate hängen nicht leere Felder **Backstory** (Vorgeschichte) und **Appearance** (Aussehen) an die normale **Description** an, damit andere Apps diese Angaben behalten. Deine gespeicherte Karte ändert sich nicht.

Alle drei Formate behalten das Feld **Title / comment** des Charakters, die kurze Notiz unter seinem Namen. Wenn du oder jemand, mit dem du die Karte teilst, die Datei als neuen Charakter in Marinara importiert, hat der neue Charakter dieselbe Notiz. Andere Apps ignorieren sie.

Die [Spielervorbereitung](interactive-onboarding.md) einer Karte bleibt bei **Marinara-Format** und **Kompatible PNG-Karte** erhalten. So stellt die Karte ihre Fragen weiterhin, wenn jemand sie in Marinara importiert. **Kompatibles JSON** lässt sie weg.

## Viele Charaktere auf einmal exportieren

1. Öffne **Library → Characters** (Bibliothek → Charaktere).
2. Klick neben dem Seitentitel auf **Select** (Auswählen, das Häkchen-Symbol) und dann auf die gewünschten Charaktere.
3. Klick in der Leiste unten auf **Export** (Exportieren). Marinara lädt `marinara-characters.zip` herunter.

Das ZIP enthält pro Charakter eine **Marinara-Format**-Datei. Der Massenexport bietet weder PNG noch JSON an. Dafür exportierst du die Charaktere einzeln. Weitere Wege, Charaktere auszuwählen, stehen unter [Die Charakter-Bibliothek organisieren](library-organization.md#export-or-delete-many-characters).

## Verwandte Anleitungen

- [Charaktere anlegen und bearbeiten](creating-and-editing-characters.md)
- [Card Browser: Charaktere finden und importieren](bot-browser.md)
- [Aus SillyTavern importieren](../data/importing-from-sillytavern.md)
