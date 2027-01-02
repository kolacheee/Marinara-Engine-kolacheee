# Personas

Eine Persona ist die Charakterkarte, die dich in einem Chat vertritt: dein Name, deine Beschreibung und weitere optionale Angaben. Marinara schickt diese Angaben in jedem Prompt mit, damit die KI weiß, mit wem sie spricht. Du kannst viele Personas anlegen und pro Chat eine auswählen. Wie du eine verwendest, steht unter [Die Persona für einen Chat auswählen](choosing-your-persona.md).

## Eine Persona erstellen

1. Öffne **Bibliothek** und dann **Personas**.
2. Klick oben auf **Neue Persona**. Eine neue, ungespeicherte Persona öffnet sich als Seite. (Die Kachel **Neue Persona** im Raster bietet auch eine Vorlage an.)
3. Klick optional auf **Avatar auswählen**, um ein Bild hinzuzufügen, wie beim Erstellen eines Charakters.
4. Trag einen **Name** ein. Das ist das einzige Pflichtfeld.
5. Schreib deine **Beschreibung**: deinen Namen, dein Aussehen und wie du dich verhältst.
6. Klick oben auf **Speichern**. Vorher wird nichts gespeichert.

Die Persona wird gespeichert und öffnet sich im Persona-Editor, wo du den Rest ausfüllen kannst. Im klassischen Layout öffnet **Neue Persona** stattdessen das Fenster **Persona erstellen**.

Wähle die Persona danach in dem Chat aus, in dem du sie verwenden möchtest. Siehe [Die Persona für einen Chat auswählen](choosing-your-persona.md).

## Was eine Persona bewirkt

Marinara schickt deine Persona in jedem Prompt an die KI. Wähle in einem Chat **None** (keine), um keine Persona zu senden. Ohne Persona nennt dich die KI „User“.

Das Makro `{{user}}` ist ein Platzhalter. Marinara ersetzt es durch den Namen der Persona, bevor es den Prompt sendet. Heißt deine Persona Alex, wird aus `{{user}}` Alex. Siehe [Makros](../prompts/macros.md).

## Die Seite „Personas“

Öffne **Bibliothek → Personas**. Die Seite funktioniert wie die [Characters-Seite](library-organization.md#the-characters-page): Porträtkarten, **Importieren**, **Neue Persona** (leer oder mit einer Vorlage), ein Suchfeld, das Sortiermenü (**A bis Z**, **Z bis A**, **Kürzlich**, **Neueste**, **Älteste**, **Meiste Tokens**, **Wenigste Tokens**, **Meine Reihenfolge**) und die Kartengrößen. Anders als die Characters-Seite hat sie keine Schaltfläche **Tags**. Klick in der **Listenansicht** auf eine Karte, um die Persona im Persona-Editor zu öffnen. Klick in der **Rasteransicht** auf ein Bild, um die Persona größer zu sehen, und dann auf **Persona bearbeiten**, um den Editor zu öffnen.

Hier funktionieren dieselben Tools wie auf der Characters-Seite: **⋯** auf einer Karte mit **Duplicate** (Duplizieren), **Move to folder** (In Ordner verschieben), **Export** (Exportieren), **Select** (Auswählen) und **Delete** (Löschen), Karten durch Ziehen in **My order** anordnen, **Neuer Ordner** (Ordner können weitere Ordner enthalten: siehe [Ordner in Ordnern](library-organization.md#folders-inside-folders)) und mit **Select** mehrere Personas auf einmal als `marinara-personas.zip` exportieren oder löschen. Siehe [Aktionen einer Karte](library-organization.md#a-cards-actions).

## Im klassischen Layout: das Personas-Panel

Das klassische Panel **Personas** zeigt dieselben Ordner und dieselbe Reihenfolge als Liste. Klick auf eine Zeile, um diese Persona im Persona-Editor zu öffnen.

| Bedienelement | Funktion |
| --- | --- |
| **Herunterladen** | Öffnet den [Card Browser](bot-browser.md), in dem du auf PlotLight auch Personas findest. |
| **Bibliothek öffnen** | Öffnet die ganzseitige Persona-Bibliothek mit demselben Raster und derselben Vorschau wie die Charakter-Bibliothek. |
| **New** | Erstellt eine Persona. |
| **Import** | Öffnet das Fenster **Persona importieren**. |
| **Select** | Schaltet den Auswahlmodus ein, um mehrere Personas auf einmal zu löschen oder zu exportieren. |
| Suchfeld | Platzhaltertext **Search personas/tags** (Personas/Tags durchsuchen). Es durchsucht Name, Beschreibung, Kommentar und Tags. Zur Suche nach Tags siehe [Suche](library-organization.md#search). |
| Sortier-Dropdown | **Manual order** (manuelle Reihenfolge), **A-Z**, **Z-A**, **Newest**, **Oldest**, **Meiste Tokens** oder **Wenigste Tokens** (geschätzte Größe, die auch in jeder Zeile steht). |
| **Neuer Ordner** | Legt einen Ordner an. |
| **Tags** | Klappt die Tag-Liste zum Filtern auf. |

In **Manuelle Reihenfolge** ziehst du eine Zeile oder drückst auf einer fokussierten Zeile <kbd>Alt</kbd>+<kbd>Up</kbd> oder <kbd>Alt</kbd>+<kbd>Down</kbd>. Auf einem Touchscreen hältst du eine Zeile gedrückt, um sie aufzunehmen. Zeigst du auf eine Zeile, erscheinen **Duplizieren** und **Löschen**. Bei vielen Personas lädt das Panel beim Scrollen weitere nach. Ohne Personas zeigt das Panel **Noch keine Personas.**.

## Der Persona-Editor

Der Persona-Editor öffnet sich als Seite in einem eigenen Tab. Der Pfad oben zeigt **Bibliothek › Personas ›** und den Namen der Persona; klick auf **Personas**, um zur Liste zurückzukehren. Oben auf der Seite findest du:

- **Speichern**. Wenn nichts zu speichern ist, steht dort **Gespeichert**. Nach einer Änderung siehst du **Ungespeicherte Änderungen** mit einer Schaltfläche **Speichern**. <kbd>Ctrl</kbd>+<kbd>S</kbd> (<kbd>Cmd</kbd>+<kbd>S</kbd> auf einem Mac) speichert ebenfalls. **Speichern** behält die Versionsnummer der Persona bei.
- **Version speichern**. Der Pfeil neben **Speichern** öffnet **Speichern** und **Version speichern**. Letzteres erhöht die Versionsnummer um einen Schritt (1.0 → 1.1), wie im [Charakter-Editor](creating-and-editing-characters.md). <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> (<kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>S</kbd> auf einem Mac) tut dasselbe.
- Das Menü **⋯** (**Weitere Aktionen**) mit **Professor Mari fragen**, **Persona exportieren**, **Zu Charakteren verschieben**, **Persona als Charakter hinzufügen**, **Duplizieren** und **Persona löschen**.

Links findest du den Avatar (**Bild hinzufügen** und **Hochladen**; ist eine Verbindung für die Bildgenerierung eingerichtet, erzeugt eine Zauberstab-Schaltfläche auch einen), ein Titel- oder Kommentarfeld für eine kurze Bezeichnung wie `Modern AU version`, Tags, **Professor Mari fragen** und **Hilf mir, das auszufüllen**.

Nichts wird von selbst gespeichert. Verlässt du den Editor mit ungespeicherten Änderungen, fragt Marinara zuerst: **Speichern**, **Nicht speichern** oder **Weiter bearbeiten**.

**Bei dieser Persona** listet die Teile der Persona auf: **Karte** (mit **Beschreibung**), **Persona-Lorebook** und **Details**. Klick auf einen, um dorthin zu springen. Die übrigen Teile haben ein **+**: **Bilder**, **Farben**, **Conversation-Profil**, **Roleplay-Werte** und **Game Mode**. Klick auf einen, um ihn zur Seite hinzuzufügen.

In einem sehr breiten Fenster hat der Persona-Editor denselben **Inspektor** neben den Feldern wie der Charakter-Editor (siehe [Der Inspektor in einem sehr breiten Fenster](creating-and-editing-characters.md#the-inspector-on-a-very-wide-window)). Seine **Vorschau** zeigt **Beschreibung**, **Persönlichkeit**, **Aussehen** und **Hintergrundgeschichte** der Persona, mit `{{user}}` als Persona-Namen, sowie **Chats mit dieser Persona**.

Der Persona-Editor funktioniert wie der [Charakter-Editor](creating-and-editing-characters.md). Die Hinweise unten beschreiben, was anders ist.

| Teil | Hinweise für Personas |
| --- | --- |
| **Details** | Identität und Bibliotheksangaben. Siehe die Liste unter dieser Tabelle. |
| **Karte** | Siehe [Karte](#card) unten. |
| **Conversation-Profil** | Felder, die nur im Conversation Mode gelten. Siehe [Conversation-Mode-Profile](../conversation/profiles.md). |
| **Lorebook** | Hänge Lorebook-Einträge an, die auslösen, wenn diese Persona im Chat ist. Siehe [Lorebooks – Überblick](../lorebooks/overview.md). |
| **Bilder** | **Charakterbogen**, **Sprites** (stehende Bilder für Game Mode und Roleplay, mit **Gesichtsausdrücke**, **Ganzkörper**, **Clips** und **Ordner hochladen**) und **Galerie** (Referenzbilder und Videos, mit **Persona-Bilder hochladen** und **Persona-Videos hochladen**). Siehe [Charakter-Sprites](sprites.md) und [Galerien für Charaktere und Personas](galleries.md). |
| **Colors** | Farben für Name, Dialog und Nachrichtenbox. Siehe [Charakterfarben und Roleplay-Werte](colors-and-stats.md). |
| **Roleplay-Werte** und **Game Mode** | Statusbalken, RPG-Attribute und Game-Mode-Blöcke. Siehe [Roleplay-Werte und Game Mode](#roleplay-stats-and-game-mode) unten. |

**Details** zeigt:

- **Persona ID** mit **Copy** (Kopieren).
- Den Zuschnitt des Avatars.
- **Name** und **Creator**.
- **Other names** (weitere Namen), Spitznamen, vollständige Namen oder Titel, unter denen die Persona ebenfalls bekannt ist. Roleplay-Chats können sie in der Namensfarbe darstellen, siehe [Deinen Namen in Nachrichten einfärben](choosing-your-persona.md#color-your-name-in-messages).
- **Phonetic name**, das nur verwendet wird, wenn Text to Speech deinen Namen vorliest.
- **Titel / Kommentar**, eine kurze Bezeichnung.
- **Version**, standardmäßig `1.0`, mit dem Schalter **Versionsverlauf**.
- **Tags**.
- **Notizen des Erstellers**, die nie an die KI gehen.

<a id="card"></a>

### Karte

**Karte** enthält die Felder, die dich der KI beschreiben. **Beschreibung** wird immer angezeigt; die anderen Felder erscheinen zunächst als **+**-Schaltflächen darunter. Jedes Feld zeigt eine geschätzte Token-Anzahl.

| Feld | Was du schreibst | An die KI gesendet |
| --- | --- | --- |
| **Summary** (Zusammenfassung) | Ein Überblick für die Bibliothek und Vorschauen. | Nein |
| **Description** | Deine allgemeine Identität und Rolle. | In jedem Prompt |
| **Personality** | Temperament, Verhalten, Sprechgewohnheiten. | Ja |
| **Backstory** | Vorgeschichte, Herkunft, Beziehungen. | Ja |
| **Appearance** | Aussehen, Kleidung, visuelle Details. | Ja |
| **Scenario** | Deine Standardsituation in Roleplays. | Ja |
| **Öffentliche Zusammenfassung** | Die Karte ohne ihre privaten Teile. | Nur über `{{personaPublicFace}}` oder die auf **Öffentliche Zusammenfassung** gesetzte Quelle **Persona** eines Agenten |
| **Beispieldialog** | Beispielgespräche. Trenne sie mit `<START>`. Verwende `{{user}}` für deine Persona und `{{char}}` für den anderen Charakter. | Ja |

Der Tab **Bild-Tags** unter **Aussehen** mit **Negative Tags** und **Öffentliche Zusammenfassung** funktionieren wie bei Charakteren. Siehe [Karte](creating-and-editing-characters.md#card). Ein Roleplay-Chat kann auch deine **Öffentliche Zusammenfassung** anstelle des Rests deiner Karte senden. Siehe [Nur deine öffentliche Zusammenfassung senden](choosing-your-persona.md#send-only-your-public-summary). Die Textfelder unterstützen Makros.

Diese Funktionen arbeiten wie bei Charakteren, nur mit der Persona als Gegenstand:

- Die Zauberstab-Schaltfläche über jedem Feld schreibt es für dich. Siehe [Ein Kartenfeld mit dem Zauberstab schreiben](creating-and-editing-characters.md#write-a-card-field-with-the-wand).
- Die **Garderobe** unter **Aussehen** enthält Outfits und Verwandlungen, die ein Chat unter **Chat-Einstellungen → Garderobe** auswählen kann. Siehe [Einen Charakter mit der Garderobe einkleiden](creating-and-editing-characters.md#dress-a-character-with-the-wardrobe).
- **Alternatives Feld hinzufügen** unter jedem Feld gibt ausgewählten Chats eine andere Fassung. Die Liste **Active in** zeigt nur Chats, die diese Persona verwenden, und Zuordnungen pausieren, wenn ein Chat eine andere Persona wählt. Du kannst jede Alternative benennen und unter **Chat-Einstellungen → Alternativen für Kartenfelder** zwischen ihnen wechseln. Siehe [Ein alternatives Feld in ausgewählten Chats verwenden](creating-and-editing-characters.md#use-an-alternate-field-in-selected-chats).
- **Versionsverlauf** liegt unter **Details**. Vor deiner ersten Bearbeitung steht dort `Previous persona states will appear here after the next edit.` **Reset** (Zurücksetzen) löscht jede Momentaufnahme und setzt die Version auf 1.0. Siehe [Versionsverlauf](creating-and-editing-characters.md#version-history).

<a id="roleplay-stats-and-game-mode"></a>

### Roleplay-Werte und Game Mode

**Roleplay-Werte** hat zwei getrennte Blöcke. Beide speisen das HUD, die Werteanzeige, die während eines Chats auf dem Bildschirm erscheint.

- **Persona-Werte aktivieren** schaltet Statusbalken ein, also Anzeigen für Bedürfnisse wie Hunger und Stimmung. Neu eingeschaltet beginnt der Block mit Satiety, Energy, Hygiene und Mood, jeweils bei 100 von 100. Der Agent **Persona Stats** passt sie im Lauf der Geschichte an.
- **Roleplay-Werte aktivieren** schaltet Pools (Balken wie HP und MP) und Attribute (Zahlen wie Stärke) ein. Beides erklärt [Charakterfarben und Roleplay-Werte](colors-and-stats.md). Neu eingeschaltet beginnt der Block mit HP und MP bei 100 von 100 sowie STR, DEX, CON, INT, WIS und CHA bei 10. Diese Werte werden für Kampf und Game Mode sowie für optionale Würfe mit der Persona gesendet. Agenten aktualisieren sie nicht.

**Eigene Tracker-Felder** sind Textfelder, die die Tracker aktuell halten, zum Beispiel Verletzungen. Siehe [Eigene Tracker-Felder](colors-and-stats.md#tracker-custom-fields).

Unter **Game Mode** legt der Block **Game-Mode-Symbol** das Bild auf deinem Token bei einem Kampf in Game Mode fest. Siehe [Symbol für Game Mode](colors-and-stats.md#game-mode-icon). Ist ein Game-Mode-Regelsatz (ein Regelwerk für Spiele im Tabletop-Stil) installiert, enthält der Block **Regelsatz-Bögen** deine Startkonfiguration dafür. Siehe [Regelsatz-Bögen](colors-and-stats.md#ruleset-sheets). Die Werte, die du hier setzt, sind die Startvorgaben für neue Chats.

## Personas importieren und exportieren

Zum Importieren klick auf der Seite **Personas** auf **Importieren**. Das Fenster **Persona importieren** nimmt `.marinara`- und `.json`-Dateien an, auch mehrere auf einmal. Eine Marinara-Datei stellt alle Details, Sprites und die Struktur der Galerie wieder her. Eine allgemeine JSON-Datei aus einem anderen Werkzeug wird Feld für Feld einer neuen Persona zugeordnet. Ein Name ist Pflicht. Jede Datei zeigt ein Zeichen für Erfolg oder Fehlschlag.

Zum Exportieren klick im Editor auf **⋯** und dann auf **Persona exportieren** oder nutze im Auswahlmodus **Exportieren**. Das Fenster **Persona exportieren** bietet zwei Formate:

| Format | Was du bekommst |
| --- | --- |
| **Marinara-Format** | Alle Marinara-Persona-Details, Sprites und angehängten Lorebooks. Nimm dieses Format, um eine Persona zwischen Marinara-Installationen umzuziehen. |
| **Compatible JSON** | Nur die einfachen Persona-Felder, für andere Werkzeuge. |

Ein Sammelexport lädt eine ZIP-Datei mit je einer Datei pro Persona herunter.

## Eine Persona duplizieren oder löschen

Zum Duplizieren klick in einer Zeile auf **Duplizieren** oder im Menü **⋯** des Editors auf **Duplizieren**. Die Kopie heißt „{original name} (copy)“ und behält alle Kartenfelder, Farben, Werte und Convo-Felder. Kein Chat wechselt dadurch seine Persona.

Zum Löschen klick in einer Zeile oder im **⋯**-Menü des Editors auf **Löschen** und bestätige. Die Persona wandert nach **Kürzlich gelöscht**, und die Bestätigungsmeldung bietet **Rückgängig**. Unter [Kürzlich gelöscht](../chats/managing-chats.md#recently-deleted) kannst du sie 30 Tage lang wiederherstellen. Öffne es mit **Kürzlich gelöscht** (dem Papierkorb mit Wiederherstellungspfeil) oben in der Chat-Liste oder unter **Einstellungen → Daten → Kürzlich gelöscht** und wähle im Menü **Anzeigen** die Option **Personas**. Um mehrere zu löschen, klick auf **Weitere Aktionen** (**⋯**), dann auf **Personas auswählen**, hake die Personas an und nutze **Löschen** in der Auswahlleiste. Schlägt eine Löschung fehl, bleiben diese Personas ausgewählt, damit du es erneut versuchen kannst.

<a id="move-a-card-between-characters-and-personas"></a>

## Eine Karte zwischen Characters und Personas verschieben

**Zu Charakteren verschieben** im Menü **…** des Persona-Editors und **Zu Personas verschieben** im Charakter-Editor verschieben dieselbe Karte in die andere Bibliothek. Nichts wird kopiert. Die Karte behält ihre Chats, Galerie, Versionen, Lorebooks und Stimme, und der Editor bleibt mit ihr geöffnet.

- Ungespeicherte Änderungen werden zuerst gespeichert. Schlägt das Speichern fehl, bleibt die Karte, wo sie ist.
- Jede Bibliothek hat eigene Ordner, deshalb wird die Karte aus ihren bisherigen Ordnern entfernt.
- Eine Meldung bietet für ein paar Sekunden **Rückgängig** an. Damit verschiebst du die Karte zurück in die Ordner, in denen sie vorher war.
- Professor Mari bleibt ein Charakter.
- Wenn du in einem Chat die Karte spielst, spielst du sie auch nach dem Verschieben weiter. Ihre Lorebooks, ihr Outfit und der Nachrichtenverlauf in diesem Chat bleiben erhalten.
- Ein bestehendes Spiel behält nach dem Verschieben seinen Spieler. Für ein neues Spiel kannst du nur einen Spieler aus deinen Personas wählen.

Um die Karte zu behalten und stattdessen eine unabhängige Kopie in der anderen Bibliothek anzulegen, nutze **Persona als Charakter hinzufügen** oder **Charakter als Persona importieren**.

## Eine Persona als Charakter hinzufügen

**Persona als Charakter hinzufügen** im Menü **⋯** des Editors legt eine neue Karte bei deinen Charakteren an. Sie übernimmt die Kartenfelder und den Avatar, aber nicht die Galerie oder den Charakterbogen. Stell auf der neuen Karte drei Dinge erneut ein: den Zuschnitt des Avatars, ein aus der Galerie gewähltes **Game-Mode-Symbol** und die Chats, die ein alternatives Feld verwenden. Die Persona bleibt, wie sie war. Wie du die neue Karte bearbeitest, steht unter [Charaktere anlegen und bearbeiten](creating-and-editing-characters.md).

## Verwandte Anleitungen

- [Die Persona für einen Chat auswählen](choosing-your-persona.md)
- [Charakterfarben und Roleplay-Werte](colors-and-stats.md)
- [Charaktere anlegen und bearbeiten](creating-and-editing-characters.md)
- [Conversation-Mode-Profile](../conversation/profiles.md)
- [Makros](../prompts/macros.md)
