# Die Charakter-Bibliothek organisieren

Die Seite **Characters** (Charaktere) in der Bibliothek rechts listet jeden Charakter auf, den du erstellt oder importiert hast. Darin suchst und sortierst du, gruppierst Charaktere in Ordner, markierst Favoriten, filterst nach Tags und exportierst oder löschst mehrere Charaktere auf einmal.

<a id="the-characters-page"></a>

## Die Seite „Characters“

Öffne **Library → Characters** (Bibliothek → Charaktere). Die Seite zeigt deine Charaktere als Porträtkarten. Oben findest du:

- **Online suchen** öffnet den [Card Browser](bot-browser.md), in dem du Charaktere auf öffentlichen Seiten findest.
- **Import** (Importieren) lädt eine Charakterdatei. Siehe [Charakterkarten importieren und exportieren](import-export.md).
- **Neuer Charakter** öffnet einen neuen, ungespeicherten Charakter als Seite; er wird gespeichert, wenn du auf **Speichern** klickst (siehe [Einen Charakter erstellen](creating-and-editing-characters.md#create-a-character)). Die Karte **Neuer Charakter** im Raster bewirkt dasselbe, leer oder mit einer Vorlage.
- **Search characters or tag:name** (Charaktere oder tag:name durchsuchen) filtert die Karten (siehe [Suche](#search)).
- **Tags** neben dem Suchfeld grenzt die Karten auf die gewählten Tags ein (siehe [Tags](#tags)).
- **Favoriten** und **Kürzlich bearbeitet** grenzen die Karten ein. Auf einem Handy stehen sie gemeinsam in einer Liste **Filter**.
- Das Sortiermenü bietet **A to Z** (A bis Z), **Z to A** (Z bis A), **Newest** (Neueste), **Oldest** (Älteste) und **My order** (meine Reihenfolge).
- Mit den drei Größenschaltflächen stellst du die Karten klein, mittel oder groß dar.
- **Neuer Ordner** (das Ordnersymbol) und **Auswählen** (das Häkchen-Symbol) stehen neben dem Seitentitel. Gelöschte Charaktere bleiben 30 Tage unter [Kürzlich gelöscht](../chats/managing-chats.md#recently-deleted). Du öffnest es über die Schaltfläche **Kürzlich gelöscht** (ein Papierkorb mit Wiederherstellungspfeil) oben in der Chat-Liste oder unter **Einstellungen → Daten → Kürzlich gelöscht**.

Auf jeder Listenseite der Bibliothek öffnet **Neu** einen neuen, ungespeicherten Eintrag als Seite. Erst wenn du auf **Speichern** klickst, wird etwas gespeichert.

In einem breiten Fenster liegt die Characters-Seite wie die Startseite und die anderen Bibliothekslisten (Personas, Lorebooks, Presets, Verbindungen, Agenten, Assets und weitere) in einer zentrierten Spalte, ungefähr so breit wie die der Startseite. Ein Charakter, Lorebook oder Preset, den du zum Bearbeiten öffnest, nutzt weiterhin die volle Breite.

Klick auf eine Karte, um den Charakter zu öffnen. Mit ihrer Schaltfläche **Chat** (Chatten) startest du einen Chat mit diesem Charakter. Hast du viele Charaktere, klick unten auf **Load more** (Mehr laden). Mit der Tastatur wechselst du über die Pfeiltasten zwischen den Kartennamen (<kbd>Home</kbd> und <kbd>End</kbd> führen zum ersten und letzten), und <kbd>Enter</kbd> öffnet die Karte.

<a id="very-wide-windows-the-side-panel"></a>

### Sehr breite Fenster: das Seitenpanel

Wenn die Seite selbst sehr breit ist (ab etwa 2.560 Pixeln bei geöffneter Seitenleiste, etwa auf einem Ultrawide-Monitor), zeigen Characters, Personas, Lorebooks und Presets ein **Seitenpanel** neben der Liste. Die Liste behält ihre übliche Breite von etwa 1.300 Pixeln, das Panel steht direkt daneben, und beide sind gemeinsam auf der Seite zentriert. Dasselbe gilt für die Dokumentation, die Einstellungen, die Startseite und einen Chat mit daneben angedockten Fenstern. Schmalere Fenster, auch solche mit 1.920 oder 1.440 Pixeln, ändern sich nicht. Seiten ohne Seitenpanel (die Editoren, Verbindungen, Chat-Setups, Regex-Skripte und Conversation-Chats) stehen stattdessen zentriert mit dieser einen Breite, statt sich über den Bildschirm zu erstrecken. Auf Professor Maris Seite bleiben ihre Antworten und dein Eingabefeld auf jedem Bildschirm bei einer zentrierten Lesebreite von etwa 800 Pixeln.

- Ein **Klick** öffnet eine Karte oder Zeile als ganze Seite, wie auf jedem anderen Bildschirm. Das Panel zeigt die Karte oder Zeile, auf der dein Mauszeiger liegt oder zu der du mit <kbd>Tab</kbd> oder den Pfeiltasten wechselst; <kbd>Enter</kbd> öffnet sie.
- Bei einem Charakter zeigt das Panel Bild, Beschreibung, erste Nachricht, deine Chats mit ihm, seine Lorebooks und das Token-Budget pro Feld sowie **Chat**, **Bearbeiten** und **Daneben öffnen**. Bei einer Persona siehst du ähnliche Angaben und die Chats, in denen du sie spielst.
- Bei einem Lorebook zeigt es die Einträge als Tabelle (Schlüsselwörter, Tokens, Auslösebedingungen); klick auf einen Eintrag, um ihn zu lesen. Bei einem Preset zeigt es dessen Details und die Chats, die es verwenden. Beide bieten **Editor öffnen** und **Daneben öffnen**.
- **Daneben öffnen** öffnet den Eintrag auf der zweiten Seite der geteilten Ansicht, während die Liste auf der ersten bleibt. In der geteilten Ansicht ist jede Seite schmaler, deshalb wird das Panel dort ausgeblendet.
- **Panel ausblenden** in der Titelzeile des Panels blendet es auf Seiten dieser Art (Characters, Lorebooks …) auf allen Geräten aus. **Panel anzeigen** neben dem Seitentitel holt es zurück.

<a id="a-cards-actions"></a>

### Aktionen einer Karte

Zeig auf eine Karte und klick oben links auf **⋯**, oder klick mit der rechten Maustaste auf die Karte. Auf einem Touchscreen tippst du oben rechts auf der Karte auf **⋯** oder hältst die Karte gedrückt. Das Menü enthält:

- **Duplicate** (Duplizieren) legt eine Kopie des Charakters an.
- **Move to folder** (In Ordner verschieben) legt den Charakter in einen Ordner oder nimmt ihn mit **No folder** (kein Ordner) heraus.
- **Tags** bearbeitet die Tags dieses Charakters: Jedes Tag in deiner Bibliothek ist angehakt, wenn der Charakter es hat. Wählst du eines aus, wird es hinzugefügt oder entfernt. **Neuer Tag…** fragt nach einem Namen und fügt das Tag hinzu. Um die Seite nach einem Tag zu filtern, nutze die Schaltfläche **Tags** neben dem Suchfeld.
- **Zu Favoriten hinzufügen** (oder **Aus Favoriten entfernen**) markiert den Charakter, ohne ihn zu öffnen.
- **Export** (Exportieren) lädt den Charakter im nativen Format von Marinara herunter.
- **Select** beginnt die Auswahl, wobei diese Karte schon ausgewählt ist.
- **Löschen** verschiebt den Charakter nach deiner Bestätigung nach **Recently deleted**. Für ein paar Sekunden erscheint die Meldung **Moved … to Recently deleted** mit **Rückgängig**. Danach kannst du ihn 30 Tage lang unter [Kürzlich gelöscht](../chats/managing-chats.md#recently-deleted) wiederherstellen, samt Chats, Lorebook-Verknüpfungen, Sprites und Galerie.

### Deine eigene Reihenfolge

Zieh eine Karte vor oder hinter eine andere. Das Sortiermenü wechselt zu **My order** und behält diese Reihenfolge, bis du eine andere Sortierung wählst. Wähl erneut **My order**, um zu ihr zurückzukehren. **Manual order** (manuelle Reihenfolge) im klassischen Panel ist dieselbe Reihenfolge.

### Ordner

1. Klick neben dem Seitentitel auf **Neuer Ordner**. Ein kleines Fenster fragt nach dem Ordnernamen (**Abbrechen** erstellt keinen Ordner). Der Ordner erscheint über den Karten.
2. Um ihn später umzubenennen, klick beim Ordner auf **⋯** und wähl **Rename** (Umbenennen).
3. Zieh eine Karte auf den Ordner oder nutze **Move to folder** im Menü der Karte.

Ein geöffneter Ordner ohne Inhalt zeigt an, dass er leer ist und wie du ihn füllst. Klick auf den Namen eines Ordners, um ihn ein- oder auszuklappen. Die Zahl neben dem Namen gibt an, wie viele Charaktere darin liegen. **Delete folder** (Ordner löschen) im **⋯**-Menü des Ordners entfernt nur den Ordner: Seine Charaktere wandern zurück auf die Seite.

<a id="export-or-delete-many-characters"></a>

### Mehrere Charaktere exportieren oder löschen

1. Klick neben dem Seitentitel auf **Select**. Auf jeder Karte erscheint ein Kontrollkästchen.
2. Klick die gewünschten Karten an. Eine Leiste unten zeigt die Anzahl der ausgewählten Karten und enthält **Alle auswählen**. <kbd>Shift</kbd>+Klick wählt jede Karte von der zuletzt angeklickten bis zu dieser aus, und <kbd>Ctrl</kbd>+<kbd>A</kbd> (<kbd>⌘</kbd>+<kbd>A</kbd> auf einem Mac) wählt alle angezeigten Karten aus.
3. Wähl in der Leiste **In Ordner verschieben**, **Tags**, **Exportieren** oder **Löschen**.

**Tags** in der Leiste listet jedes Tag deiner Bibliothek auf: Wählst du eines, wird es allen ausgewählten Charakteren hinzugefügt oder entfernt, wenn sie es bereits alle haben. **Neuer Tag…** oben fügt allen ein Tag hinzu, dessen Namen du eingibst. Entspricht der Name bis auf die Groß- und Kleinschreibung einem vorhandenen Tag, wird dieses verwendet.

**Export** lädt eine ZIP-Datei namens `marinara-characters.zip` herunter. **Löschen** bittet zuerst um Bestätigung und verschiebt die Charaktere dann nach **Recently deleted**; einmal **Rückgängig** bringt sie alle zurück. Klick in der Leiste auf **X** oder drück <kbd>Esc</kbd>, um die Auswahl zu beenden.

Die Sortierung **Favorites first** (Favoriten zuerst) und das Löschen eines Tags von allen Charakteren gibt es im Characters-Panel des klassischen Layouts, das unten beschrieben wird. Mit **New layout** (Neues Layout) unter **Settings → Appearance → Theme** (Einstellungen → Darstellung → Theme) wechselst du dorthin und auf demselben Weg wieder zurück.

## Im klassischen Layout: das Panel „Characters“

Oben im Panel hast du diese Möglichkeiten:

- Klick auf **Herunterladen**, um den [Card Browser](bot-browser.md) zu öffnen und Charaktere auf öffentlichen Seiten zu finden.
- Klick auf **Hinzufügen**, um das Fenster **Charakter erstellen** zu öffnen.
- Klick auf **Import / Export**, um Charakterdateien zu importieren oder mehrere Charaktere zu exportieren. Siehe [Charakterkarten importieren und exportieren](import-export.md).
- Klick auf **Weitere Aktionen** (die Schaltfläche **⋯** neben dem Sortiermenü) und wähle **Charaktere auswählen**, um den Auswahlmodus für Sammelaktionen einzuschalten.

Jede Zeile zeigt den Avatar, den Namen, optional eine Titelzeile, Ersteller und Version, bis zu 3 Tags und eine grobe Token-Schätzung. Ein kleines Stern-Abzeichen kennzeichnet einen Favoriten. Zeigst du auf eine Zeile, erscheinen **Duplizieren** und **Löschen**.

<a id="search"></a>

## Suche

Tippe in das Suchfeld oben. Der Platzhaltertext lautet **Search characters or tag:name** (**Search characters/tags** im klassischen Layout). Einfacher Text wird ohne Rücksicht auf Groß- und Kleinschreibung mit Name, weiteren Namen, Titel, Beschreibung, Zusammenfassung, Notizen des Erstellers und Tags eines Charakters abgeglichen. Tippst du `knight`, erscheint jeder Charakter, bei dem „knight“ in einem dieser Felder steht. `tag:` gefolgt von einem Teil eines Tags durchsucht nur die Tags. Die Charakterauswahl (etwa beim Hinzufügen eines Charakters zu einem Chat) sucht auf dieselbe Weise.

| Suche | Was sie findet |
| --- | --- |
| `male genshin` oder `male,genshin` | Karten mit beiden exakten Tags. |
| `male "Modern AU"` | Setz ein Tag mit Leerzeichen oder Kommas in Anführungszeichen. |
| `-tag:"slow burn"` | Blendet jede Karte mit diesem Tag aus, auch wenn der Rest deiner Suche passt. |
| `-vampire` | Dasselbe für ein Tag aus einem Wort. Die Anführungszeichen kannst du weglassen. |
| `mage -tag:"villain"` | Karten, die zu „mage“ passen, ohne die mit „villain“ getaggten. |

Gewöhnliche Phrasensuchen funktionieren weiterhin. Dieselbe Suche funktioniert auch für Personas.

## Sortierung (klassisches Layout)

Das Sortier-Dropdown des klassischen Panels bietet:

| Option | Wirkung |
| --- | --- |
| **Manual order** | Die Reihenfolge, die du selbst festlegst. |
| **A-Z** | Namen von A bis Z. |
| **Z-A** | Namen von Z bis A. |
| **Newest** | Zuletzt erstellte zuerst. |
| **Oldest** | Zuerst erstellte zuerst. |
| **Favorites** | Favoriten zuerst, dann der Rest. |
| **Meiste Tokens** | Die größten Karten zuerst, nach der geschätzten Größe, die in jeder Zeile steht. Ordner werden nach der Summe ihrer Karten sortiert. |
| **Wenigste Tokens** | Die kleinsten Karten zuerst. |

Die Sortierung nach Größe hilft dir, Karten zu finden, die du kürzen oder ausbauen möchtest. Die Zahl schätzt den Umfang des Kartentexts selbst und stammt nicht vom Tokenizer deines Modells. Personas, Lorebooks und Prompt-Presets bieten dieselben beiden Sortierungen.

Für eine manuelle Reihenfolge ziehst du eine Zeile nach oben oder unten oder drückst auf einer fokussierten Zeile <kbd>Alt</kbd>+<kbd>Up</kbd> oder <kbd>Alt</kbd>+<kbd>Down</kbd>. Beides stellt die Sortierung auf **Manual order** um.

## Ordner (klassisches Layout)

Ordner gruppieren verwandte Charaktere, etwa nach Geschichte oder Serie, sodass sich eine lange Liste leichter überblicken lässt. Sie sind optional, und im neuen Layout siehst du dieselben Ordner.

1. Klick auf **Neuer Ordner**, gib einen Namen ein und klick auf **Erstellen**.
2. Um ihn später umzubenennen: Doppelklick oder doppeltes Tippen darauf, oder wähl ihn aus und drück <kbd>F2</kbd>. Tipp den neuen Namen ein und drück <kbd>Enter</kbd>.
3. Zieh eine Charakterzeile auf den Ordner, um den Charakter hineinzulegen. Sobald es einen Ordner gibt, erscheint der Hinweis **Drag and drop characters to folders, double-click or double-tap to rename**.

Um einen Charakter wieder herauszunehmen, zeig im Ordner auf seine Zeile und klick auf die Schaltfläche zum Entfernen aus dem Ordner, oder zieh ihn heraus. Ein Klick auf einen Ordner klappt ihn auf oder zu. Die Zahl neben seinem Namen zeigt, wie viele Charaktere darin liegen.

Auf einem Touchscreen hältst du eine Zeile gedrückt, um sie aufzunehmen, und ziehst sie dann. Eine normale Wischbewegung scrollt weiterhin.

Um mehrere auf einmal zu verschieben, hältst du eine Zeile und tippst mit einem zweiten Finger auf weitere Zeilen, um sie zu einem Stapel hinzuzufügen. Zieh den Stapel dann auf einen Ordner.

Um einen Ordner zu löschen, zeig auf ihn und klick auf seine Papierkorb-Schaltfläche. Bei einem Ordner mit Charakteren kommt eine Rückfrage: **Delete "name"? Its N characters will stay in the library and move out of the folder.** Ein leerer Ordner verschwindet sofort. Das Löschen eines Ordners löscht nie die Charaktere darin.

<a id="folders-inside-folders"></a>

## Ordner in Ordnern

Ein Ordner kann weitere Ordner enthalten, bis zu sechs Ebenen tief. Ein Ordner **Fantasy** kann zum Beispiel für jede Serie einen eigenen Ordner enthalten. Ordner lassen sich auf den Seiten für Charaktere, Personas, Lorebooks, Presets, Regex-Skripte und Chat-Setups genauso verschachteln wie unter **Verbindungen**, in der Chatliste und in den klassischen Panels.

- Um einen Ordner in einem anderen anzulegen, öffne dessen **⋯**-Menü (oder klick mit der rechten Maustaste auf den Ordner), wähle **Neuer Unterordner** und gib einen Namen ein. In den klassischen Panels zeigst du auf den Ordner und klickst auf **Neuer Unterordner**.
- Um einen Ordner in einen anderen zu legen, zieh ihn auf diesen Ordner (auf seinen Namen oder auf den Seiten für Charaktere und Personas auf die Mitte seines Bildes). Auf einem Touchscreen hältst du den Ordner zuerst gedrückt. Oder wähle in seinem **⋯**-Menü **Ordner verschieben** und dann das Ziel. **Oberste Ebene** holt ihn aus allen Ordnern heraus.
- Um einen Ordner herauszunehmen, zieh ihn auf die Zurück-Zeile seines übergeordneten Ordners, um ihn eine Ebene nach oben zu verschieben. Ziehst du ihn auf etwas außerhalb eines Ordners, kommt er auf die oberste Ebene. In den klassischen Panels legst du ihn stattdessen oberhalb oder unterhalb eines Ordners ab, um ihn daneben auf derselben Ebene einzuordnen.

Auf den Seiten für Charaktere und Personas zeigt ein geöffneter Ordner seine Unterordner oberhalb der Karten. Die Zurück-Zeile führt jeweils einen Ordner nach oben. Auf Listenseiten stehen Unterordner eingerückt unter ihrem übergeordneten Ordner; klappst du ihn zu, werden auch seine Unterordner ausgeblendet. Die Zahl neben einem Ordner zählt seinen Inhalt samt Unterordnern. Eine Suche zeigt jeden Ordner mit einem Treffer auf seiner jeweiligen Ebene. Auch Auswahlfenster, etwa für Presets und Lorebooks in den **Chat-Einstellungen**, zeigen Unterordner unter ihrem übergeordneten Ordner.

Löschst du einen Ordner, der in einem anderen liegt, wandert sein Inhalt samt Unterordnern in den Ordner darüber. Löschst du einen Ordner auf der obersten Ebene, wandern seine Unterordner auf die oberste Ebene.

Ein Ordner kann nicht in sich selbst oder in einem seiner eigenen Unterordner liegen, und die Verschachtelung darf nicht tiefer als sechs Ebenen sein. Versuchst du es trotzdem, erklärt Marinara den Grund.

## Einen Ordner als Besetzungsliste für Gruppenchats nutzen

Jeder Ordner ist zugleich eine gespeicherte Besetzungsliste für Gruppenchats. Richtest du einen Chat mit mehreren Charakteren ein, fügt **Aus Ordner hinzufügen** alle Charaktere eines Ordners in einem Schritt hinzu. Siehe [Gruppenchats und Gruppen-Conversations](../chats/group-chats.md).

## Favoriten und Tags

### Favoriten

Öffne einen Charakter und klick auf seinen Stern **Favorit** (oder **⋯ › Zu Favoriten hinzufügen**), um ihn ein- oder auszuschalten. Die Änderung wird sofort gespeichert, wie beim Stern auf einer Bibliothekskarte, und ändert die Kartenversion nicht. Auf der Characters-Seite erscheint bei Favoriten ein kleiner Stern hinter dem Namen, sowohl auf Karten als auch in der Liste, und der Chip **Favoriten** zeigt nur Favoriten. Im klassischen Panel tragen Favoriten ein kleines Stern-Abzeichen, und drei Schaltflächen unter dem Suchfeld filtern die Liste:

- **All** zeigt alle Charaktere.
- **Favs** zeigt nur Favoriten.
- **Non-favs** zeigt nur Charaktere, die keine Favoriten sind.

Du kannst auch im Sortier-Dropdown **Favorites** wählen, um Favoriten nach oben zu holen.

### Tags

Tags sind Schlagwörter wie `fantasy` oder `slow burn`. Du legst sie im Charakter-Editor an. Siehe [Charaktere anlegen und bearbeiten](creating-and-editing-characters.md#details). Beim Import werden **Importiert** und ein Tag für die Herkunft der Karte hinzugefügt, etwa **ST** oder **CharX**. Siehe [Importoptionen](import-export.md#import-options).

So filterst du auf der Characters-Seite nach Tags:

1. Klick neben dem Suchfeld auf **Tags**. Eine Liste aller Tags öffnet sich und zeigt, wie viele Charaktere jedes davon haben.
2. Gib unter **Tags durchsuchen** etwas ein, um ein Tag zu finden, und klick dann auf die gewünschten Tags. Wählst du mehrere, erscheinen nur Charaktere, die **alle** davon haben. **Ohne Tags** zeigt Charaktere ohne Tags.

Wenn eine Suche nichts findet, während Tags oder **Favoriten** ausgewählt sind, zeigt die Seite die aktiven Filter an. Mit **Filter zurücksetzen** kannst du sie entfernen.
3. Die Schaltfläche **Tags** zeigt, wie viele du gewählt hast. Klick in der Liste auf **Leeren**, um die Auswahl aufzuheben.

Die Seiten **Personas** und **Lorebooks** haben dieselbe Schaltfläche **Tags**, ebenso **Presets**. Auf allen funktioniert weiterhin die Eingabe von `tag:name` im Suchfeld.

Haben deine Charaktere im klassischen Panel Tags, erscheint eine Schaltfläche **Tags** mit einer Anzahl, etwa **Tags (12)**. Klick darauf, um die vollständige Liste zu öffnen:

- Klick auf ein Tag, um es als Filter aufzunehmen. Klick erneut darauf, um es auszuschließen, und ein drittes Mal, um den Filter aufzuheben.
- Bei mehreren eingeschlossenen Tags zeigt **Alle (UND)** (der Standard) Charaktere, die jedes davon haben. **Beliebig (ODER)** zeigt Charaktere, die mindestens eines haben.
- Klick auf die Papierkorb-Schaltfläche an einem Tag, um dieses Tag bei jedem Charakter zu löschen, der es hat. Vorher kommt eine Rückfrage: **Tag „name“ von allen Charakteren entfernen?**
- **Clear** (Zurücksetzen) erscheint, sobald ein Tag-Filter aktiv ist. Klick darauf, um die Tag-Filter zu leeren.

Du kannst ein Tag auch ausschließen mit `-tag:` im Suchfeld, wie unter [Suche](#search) gezeigt.

## Mehrere Charaktere exportieren oder löschen (klassisches Layout)

1. Klick auf **Weitere Aktionen** (die Schaltfläche **⋯** neben dem Sortiermenü), dann auf **Charaktere auswählen**. In jeder Zeile erscheint ein Kontrollkästchen.
2. Klick die gewünschten Charaktere an. Die Panel-Kopfzeile zeigt, wie viele ausgewählt sind.
3. Nutze die Aktionsleiste am unteren Rand.

Die Aktionsleiste hat diese Schaltflächen:

- **Verschieben** legt die ausgewählten Charaktere in einen Ordner.
- **Tags** fügt Tags bei allen hinzu, entfernt sie oder benennt sie um.
- **Export** lädt die ausgewählten Charaktere als eine ZIP-Datei namens `marinara-characters.zip` herunter, im nativen Format von Marinara.
- **Delete** entfernt die ausgewählten Charaktere. Vorher kommt eine Rückfrage: **Delete N characters?**

Im Auswahlmodus kannst du die ausgewählten Charaktere auch gemeinsam in einen Ordner ziehen. Zu den Dateiformaten siehe [Charakterkarten importieren und exportieren](import-export.md).

## Verwandte Anleitungen

- [Charakterkarten importieren und exportieren](import-export.md)
- [Charaktere anlegen und bearbeiten](creating-and-editing-characters.md)
- [Gruppenchats und Gruppen-Conversations](../chats/group-chats.md)
