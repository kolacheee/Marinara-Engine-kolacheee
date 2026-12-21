# Preset-Editor und Prompt-Manager

Ein Preset ist eine gespeicherte Blaupause für den Prompt – den Text, den Marinara für jede Antwort an das Modell schickt. Es legt fest, was hineinkommt und in welcher Reihenfolge: deine Anweisungen, die Charakterkarte, deine Persona, der Chatverlauf, Lorebook-Einträge und mehr. Im **Preset Editor** (Preset-Editor) baust du eines, danach weist du es einem Chat zu.

Presets bauen in **Roleplay**-Chats den gesamten Prompt aus Abschnitten auf. **Conversation**- und **Game**-Chats nutzen ebenfalls ein Preset, aber nur für einen Prompt-Text: seinen Conversation- oder Game-Prompt (die Felder **Conversation Mode** und **Game Mode** im Editor) sowie seine **Parameter**. Das ist das **Preset**, das du beim Start einer Conversation auswählst. Siehe [Conversation- und Game-Chats](#conversation-and-game-chats). Presets brauchen keinen API-Key, zum Senden des Prompts brauchst du aber trotzdem eine funktionierende Verbindung. Siehe [Verbindung zu einem KI-Anbieter herstellen](../connections/connecting-to-a-provider.md).

## Ein Preset einem Chat zuweisen

Ein Preset bewirkt nichts, bis ein Chat es nutzt. In einem **Roleplay**-Chat geht das auf zwei Wegen. Willst du ein vorhandenes nehmen, weist du es zu. Wie du ein eigenes erstellst, steht unter [Ein Preset anlegen](#create-a-preset).

Über das Panel **Presets**:

1. Öffne den Chat.
2. Such im Panel **Presets** eine Preset-Zeile. Am Computer zeigst du auf die Zeile, damit ihre Schaltflächen erscheinen.
3. Klick auf die Häkchen-Schaltfläche **Assign to chat** (dem Chat zuweisen). Ein Häkchen zeigt, dass das Preset in Gebrauch ist. Ein erneuter Klick hebt die Zuweisung auf.

Über **Chat-Einstellungen**:

1. Öffne den Chat und dann **Chat-Einstellungen**.
2. Such **Prompt-Preset** und wähl im Dropdown-Menü ein Preset.

Hat das Preset Variablen, öffnet sich das Fenster **Preset-Variablen einrichten**. Siehe [Preset-Variablen](preset-variables.md). Wechselst du das Preset, gehen frühere Variablen-Auswahlen verloren.

## Ein Preset anlegen

1. Öffne **Library → Presets** (Bibliothek → Presets). Die Bibliothek ist rechts.
2. Klick auf **Neues Preset**. Ein neues, ungespeichertes Preset öffnet sich als Seite.
3. Gib einen **Name** ein. Das Feld ist Pflicht. Ergänze bei Bedarf eine **Description** (Beschreibung).
4. Klick oben auf **Speichern**. Vorher wird nichts gespeichert. Das Preset öffnet sich im **Preset Editor** mit der Standardreihenfolge des Prompts.
5. Bau den Prompt links unter **Prompt-Reihenfolge** zusammen.
6. Klick oben rechts auf **Save** (Speichern).

Der Editor speichert nicht von selbst. Klick nach jeder Änderung auf **Save**. Verlässt du ihn mit ungespeicherten Änderungen, bietet eine Warnung **Keep editing**, **Discard** und **Save & close** an.

Zum Exportieren öffnest du oben das Menü **⋯** und wählst **Exportieren**. Bei ungespeicherten Änderungen bittet Marinara dich, zuerst zu speichern. Für eine Datei, die SillyTavern importieren kann, wähl im selben Menü **Für SillyTavern exportieren**. Siehe [Für SillyTavern exportieren](#export-for-sillytavern). Zum Löschen öffnest du oben das Menü **⋯** und wählst **Preset löschen**. Im klassischen Layout exportierst du über das Symbol mit dem Pfeil nach oben (Tooltip **Preset exportieren**) und löschst über das Papierkorb-Symbol.

### Für SillyTavern exportieren

**Für SillyTavern exportieren** speichert das Preset als Chat-Completion-Preset für SillyTavern. Importiere es dort im Panel **AI Response Configuration**. Die Datei behält:

- die Prompt-Reihenfolge, die Rolle jedes Prompts, seinen An-/Aus-Zustand und Einfügungen in festgelegter Tiefe,
- die XML- oder Markdown-Umschließung, die in den Prompt-Text geschrieben wird. Aus einer Gruppe werden ein öffnender und ein schließender Prompt um ihre Prompts herum,
- die Marker für Charakter, Persona, Weltwissen, Chat-Beispiele und Chatverlauf als SillyTaverns eigene Marker,
- Preset-Variablen wie `{{POV}}`, ausgefüllt mit der Standardauswahl des Presets,
- Temperatur, Top P, Top K, Min P, die Penalties und den vorgegebenen Antwortanfang,
- die mit dem Preset verknüpften Regex-Skripte.

Marker, für die SillyTavern keinen Platz hat, etwa Chat-Zusammenfassung, Memory Recall und Agentendaten, werden weggelassen. **Exportieren** (Marinaras eigenes Dateiformat) behält alles.

## Die Presets-Seite

Unter **Library → Presets** stehen deine Presets in einer Tabelle mit den Spalten **Description**, **Sections**, **Author** (Autor), **Default** (Standard) und **Updated** (Aktualisiert). Oben findest du **Import** (Importieren; lädt eine `.json`-Datei) und **New preset**. Mit **All** (Alle) / **Defaults** (Standardwerte) grenzt du die Liste ein. **Tags** neben der Suche zeigt nur Presets mit den gewählten Tags (importierte Presets tragen **Imported** (Importiert) und ihre Herkunft, etwa **ST**). **List** (Liste) / **Gallery** (Galerie) wechselt die Ansicht, und das Sortiermenü bietet **Recently edited** (Kürzlich bearbeitet), **A to Z** (A bis Z), **Z to A** (Z bis A) und **My order** (Meine Reihenfolge). Klick auf ein Preset, um es zu öffnen.

So organisierst du Presets:

- **⋯** am Ende einer Zeile (oder ein Rechtsklick auf die Zeile) bietet **Duplicate** (Duplizieren), **Move to folder** (In Ordner verschieben), **Export** (Exportieren), **Für SillyTavern exportieren**, **Select** (Auswählen) und **Delete** (Löschen). **Duplicate** erstellt eine bearbeitbare Kopie und öffnet sie. So passt du ein mitgeliefertes Preset an. Das Standard-Preset lässt sich nicht löschen.
- Zieh eine Zeile über oder unter eine andere, um deine eigene Reihenfolge festzulegen. Das Sortiermenü wechselt zu **My order**.
- **New folder** (Neuer Ordner; das Ordnersymbol neben dem Titel) gruppiert Presets. Zieh ein Preset auf einen Ordner oder nutze **Move to folder**.
- **Löschen** verschiebt ein selbst erstelltes Preset nach **Recently deleted**; die Bestätigungsmeldung bietet **Rückgängig** an. Stell es dort innerhalb von 30 Tagen wieder her. Beim Löschen eines eingebauten Presets werden stattdessen seine Standardwerte wiederhergestellt. Siehe [Kürzlich gelöscht](../chats/managing-chats.md#recently-deleted).
- Mit **Select** (dem Häkchen-Symbol neben dem Titel) wählst du mehrere Presets aus. Anschließend kannst du sie über die Leiste unten mit **Move to folder** verschieben, mit **Export** (als ein `marinara-presets.zip`) exportieren oder mit **Delete** löschen.

Regex-Skripte haben ihre eigene Seite unter [Library → Regex scripts](../extending/regex-scripts.md), eigene Tools ebenso unter [Library → Custom tools](../extending/custom-tools.md).

## Im klassischen Layout: das Presets-Panel

Das Panel hat vier Tabs: **Prompts**, **Regex-Skripte**, **Tools** und **Chat-Setups**. Jeder Tab hat oben dieselbe Schaltflächenreihe und ein Suchfeld. Im Tab **Prompts** legst du mit **Preset erstellen** ein Preset an, lädst mit **Preset importieren** eine `.json`-Datei oder exportierst oder löschst mit **Presets auswählen** mehrere auf einmal; **Alle Presets auswählen** hakt jedes Preset ab, das die Suche anzeigt. Der Tab **Regex-Skripte** enthält deine Regex-Skripte; siehe [Regex-Skripte](../extending/regex-scripts.md#manage-your-scripts). Der Tab **Tools** enthält deine eigenen Tools; siehe [Eigene Tools](../extending/custom-tools.md). Der Tab **Chat-Setups** enthält deine Chat-Setups; siehe [Chat-Setups](../chats/settings-profiles.md#the-chat-setups-tab).

- **Search presets** (Presets durchsuchen) filtert die Liste.
- Das Sortiermenü bietet **Manual order** (manuelle Reihenfolge), **A-Z**, **Z-A**, **Newest**, **Oldest**, **Meiste Tokens** und **Wenigste Tokens**. Die Größe zählt den eigenen Text der aktivierten Abschnitte, also die Anweisungen, die ein Preset immer sendet. Marker-Abschnitte wie Charakter, Lorebook und Chatverlauf werden pro Chat gefüllt und nicht mitgezählt. Jede Zeile zeigt die Schätzung. Bei **Manual order** ziehst du eine Zeile oder drückst auf einer fokussierten Zeile <kbd>Alt</kbd>+<kbd>Up</kbd> oder <kbd>Alt</kbd>+<kbd>Down</kbd>. Auf einem Touchscreen hältst du eine Zeile gedrückt, um sie aufzunehmen.
- **New Folder** (Neuer Ordner) gruppiert Presets. Zieh ein Preset auf einen Ordner; ein Doppelklick oder Doppeltipp auf einen Ordner benennt ihn um. Ordner können Ordner enthalten: siehe [Ordner in Ordnern](../characters/library-organization.md#folders-inside-folders).

Jede Zeile zeigt Name, Wrap-Format, Anzahl der Abschnitte und Autor. Das Abzeichen **DEFAULT** kennzeichnet den Standard. Ein Klick auf eine Zeile öffnet das Preset.

## Die Seiten im Preset-Editor

In der linken Spalte des Editors stehen unter **Preset** die Seiten des Presets und darunter unter **Prompt-Reihenfolge** seine Abschnitte. Klick auf eine Seite oder einen Abschnitt, um den Inhalt rechts anzuzeigen. Auf dem Handy öffnet sich der Editor mit einer Liste derselben Seiten; **Übersicht** heißt dort **Details**. Im klassischen Layout sind die Seiten Tabs am oberen Rand, und **Prompt-Reihenfolge** ist der Tab **Abschnitte**.

| Seite | Was sie enthält |
| --- | --- |
| **Overview** | Name, Beschreibung, Wrap-Format und Autor. |
| **Modus-Prompts** | Die Modus-Prompts für Conversation- und Game-Chats sowie **Game-Story-Einstellungen**. Im klassischen Layout der Tab **Prompts**. |
| **Variablen** | Die Variablen des Presets. Siehe [Preset-Variablen](preset-variables.md). |
| **Parameters** | Die anfänglichen Generierungseinstellungen. Siehe [Generierungsparameter](generation-parameters.md). |
| **Regex** | Mit diesem Preset verknüpfte Regex-Skripte und der **Scoped regex default** (Standard für bereichsbezogene Regex-Skripte). Siehe [Regex-Skripte](../extending/regex-scripts.md). |
| **Prompt-Reihenfolge** | Der Prompt-Aufbau aus Blöcken und Markern. Siehe [Abschnitte und Marker](#sections-and-markers). |

### Übersicht

- **Name** ist der Titel im Panel **Presets**.
- **Description** ist eine kurze Zusammenfassung.
- **Umschließungsformat** steuert, wie Abschnitte formatiert werden (siehe [Wrap-Formate](#wrap-formats)).
- **Author** ist ein optionaler Name der erstellenden Person, praktisch, wenn du ein Preset weitergibst.
- **Tags** ordnen Presets für den Filter **Tags** auf der Presets-Seite. Gib einen Tag ein und drück Enter oder klick auf das **×** eines Tags, um ihn zu entfernen.

Zwei schreibgeschützte Karten zeigen die Anzahl der **Sections** und **Groups**.

### Modus-Prompts

- **Conversation Mode** ist ein Textfeld für den Conversation-Prompt dieses Presets. Lass es leer, um den eingebauten Prompt zu nutzen.
- **Roleplay Mode** lässt sich hier nicht bearbeiten. Roleplay nutzt den Prompt, der aus deinen **Sections** zusammengesetzt wird.
- **Game Mode** ist ein Textfeld für den Game-Prompt dieses Presets. Lass es leer, um den eingebauten Prompt zu nutzen.
- **Game-Story-Einstellungen** übernimmt Erzählstil, Gewalt und inhaltliche Grenzen in Game Mode. Siehe [Game-Story-Einstellungen](#game-story-settings).

#### Game-Story-Einstellungen

Ein Preset kann Erzählstil, Gewaltstufe und inhaltliche Grenzen in Game Mode übernehmen, damit du sie nicht für jedes Spiel neu festlegen musst. Siehe [Erzählstil, Gewalt und inhaltliche Grenzen](../game/getting-started.md#story-style-violence-and-content-boundaries).

1. Schalte auf **Modus-Prompts** unter **Game-Story-Einstellungen** die Option **Story-Einstellungen in Spiele übernehmen, die dieses Preset verwenden** ein.
2. Wähl einen **Erzählstil** und eine **Gewalt**-Stufe. **Altersfreigabe folgen** belässt die Gewalt jedes Spiels beim Standard seiner Freigabe.
3. Optional: Schreib **Inhaltliche Grenzen**, eine pro Zeile.
4. Klick auf **Speichern**.

Wenn du das Preset auf der Einrichtungsseite oder unter **Chat-Einstellungen → Prompt-Preset** für ein Spiel auswählst, übernimmt das Spiel dessen Erzählstil und Gewalt. Die Grenzen des Presets kommen zu den vorhandenen Grenzen des Spiels hinzu, sodass keine eigenen Grenzen des Spiels entfernt werden. Spätere Änderungen am Preset ändern keine Spiele, die es bereits ausgewählt haben. Beim Duplizieren, Exportieren oder Importieren des Presets bleibt die Einstellung erhalten.

## Marinara's Universal Preset bearbeiten

**Marinara's Universal Preset** ist das integrierte Preset, im Panel **Presets** mit **Integriert** markiert. Öffne und bearbeite es wie jedes andere Preset. Deine Änderungen bleiben bei einem Marinara-Update erhalten.

Um deine Änderungen rückgängig zu machen, stelle die integrierte Version wieder her:

1. Öffne das Preset. Sobald es von der integrierten Version abweicht, erscheint oben in der Leiste ein kreisförmiger Pfeil (Kurzinfo **Standardwerte wiederherstellen**).
2. Klick darauf und dann zur Bestätigung auf **Standardwerte wiederherstellen**. Deine gespeicherten und ungespeicherten Änderungen am Preset werden ersetzt.

Auch das Löschen des Presets im Panel **Presets** stellt seine Standardwerte wieder her, statt es zu entfernen. Chats, die es verwenden, behalten es dadurch.

Bringt ein Update eine neue Version des Presets mit, übernimmt Marinara sie nur, wenn du das Preset nicht bearbeitet hast. Andernfalls bleiben deine Änderungen erhalten, und **Standardwerte wiederherstellen** übernimmt die neue Version.

Das Preset liefert Prompt-Text, aber keine Generierungsparameter; seine Seite **Parameter** enthält daher keine Einstellungen. Seine älteren gespeicherten Einstellungen für Sampling, Reasoning, Formatierung und Tokens werden ignoriert; stattdessen gelten deine Verbindungseinstellungen, Chat-Überschreibungen und die Standardwerte der App.

## Abschnitte und Marker

Unter **Prompt-Reihenfolge** baust du den Prompt. Die Abschnitte werden von oben nach unten zusammengesetzt.

1. Klick auf **Abschnitt hinzufügen**.
2. Wähl **Prompt Block**, einen Marker oder einen Agentenabschnitt. Die Liste ist danach gruppiert, was ein Abschnitt einfügt, und das Suchfeld findet ihn anhand seines Namens oder seiner Beschreibung. **In preset** zeigt, was das Preset bereits enthält.

Ein **Prompt Block** ist Text, den du selbst schreibst: System-Anweisungen, Vorgaben zum Ton, alles, was in jedem Prompt stehen soll. Ein Marker hat keinen eigenen Text. Marinara füllt ihn beim Senden des Prompts mit aktuellen Inhalten aus dem Chat.

| Marker | Was er einfügt |
| --- | --- |
| **Character Info** | Die Details der aktiven Charakterkarte. |
| **Persona** | Die Details deiner aktiven Persona. |
| **Chat History** | Die Chat-Nachrichten. |
| **Neuester Verlauf** | Neueste Chat-Nachrichten aus **Chatverlauf**. Siehe [Verlauf mit Recent History aufteilen](#split-the-history-with-recent-history). |
| **Chat Summary** | Die zusammengestellte Chat-Zusammenfassung. |
| **Older Summaries** | Die älteren Zusammenfassungen, die **Semantischer Abruf** für eine Antwort abruft, aus **Chat Summary** entnommen. Siehe [Abgerufene Zusammenfassungen mit Older Summaries verschieben](#move-recalled-summaries-with-older-summaries). |
| **Dialogue Examples** | Die Beispieldialoge des Charakters. |
| **Lorebook Marker (All)** | Alle aktiven Lorebook-Einträge. |
| **Lorebook Marker (Before)** | Lorebook-Einträge, die davor eingefügt werden sollen. |
| **Lorebook Marker (After)** | Lorebook-Einträge, die danach eingefügt werden sollen. |
| **Memory Recall** | Die Erinnerungen, die [Memory Recall](../agents/memory.md) für jede Antwort findet. Ohne diesen Marker stehen sie direkt vor dem Chatverlauf. |

Die Zeile eines Markers trägt das Abzeichen **MARKER**. In die meisten Marker kannst du nichts tippen. Nimm **Lorebook Marker (All)**, außer du willst Lorebook-Einträge in davor und danach aufteilen.

Fünf seltenere Marker:

- **Current Scene Summary** und **Recalled Scenes** platzieren die Zusammenfassungen, die Advanced Memory Recall erstellt. Ohne einen Marker **Recalled Scenes** erscheinen sie vor dem Chatverlauf. Siehe [Memory Recall und Chat-Zusammenfassungen](../agents/memory.md).
- **Öffentliche Zusammenfassungen der anderen** platziert die öffentlichen Zusammenfassungen der anderen Charaktere in einem Roleplay-Gruppenchat im Modus „Einzeln“, wenn **Öffentliche Zusammenfassungen der anderen** eingeschaltet ist. Setze den Marker neben **Character Info** oder **Persona**, damit die Angaben zu allen Beteiligten zusammenstehen. Ohne diesen Marker oder wenn er ausgeblendet ist, stehen die Zusammenfassungen direkt nach der ersten Systemnachricht. Siehe [Gruppenchats](../chats/group-chats.md).
- **Aktuelle Garderobe** platziert den Hinweis darauf, was alle Beteiligten in diesem Chat tragen. Ohne diesen Marker steht der Hinweis direkt nach dem Chatverlauf. Blende den Marker aus, um den Hinweis wegzulassen. Siehe [Charaktere erstellen und bearbeiten](../characters/creating-and-editing-characters.md).
- **ID-Makro-Karten** platziert Charakterkarten, die du in einen Prompt holst, indem du die Karten-ID eines Charakters in doppelte geschweifte Klammern schreibst. Ohne diesen Marker landen sie an der Standardstelle. Siehe [Prompt-Makros](macros.md).

Ohne aktivierten Marker **Dialogue Examples** hängt Marinara vorhandene Beispieldialoge hinter dem Szenario an **Character Info** an, im Wrap-Format des Presets. Füg den Marker hinzu, um die Platzierung selbst zu wählen. Doppelt fügt Marinara die Beispiele nie ein.

Hat dein Chat aktive Lorebooks, das Preset aber keinen Lorebook-Marker, erscheint die Warnung: „Add a lorebook marker when this preset should receive active lorebook entries.“ Füg einen hinzu, damit die Einträge beim Modell ankommen. Siehe [Lorebooks – Überblick](../lorebooks/overview.md).

Hast du eigene Agenten mit eingeschaltetem „inject as section“, zeigt das Menü zum Hinzufügen **Agenten-Abschnitte**. Jeder davon fügt die jüngste Ausgabe des jeweiligen Agenten ein, und du kannst eigene Anweisungen darum herum ergänzen.

### Einen Abschnitt bearbeiten

1. Klick auf den Namen oder den Pfeil eines Abschnitts, um ihn aufzuklappen.
2. Ändere seinen **Name** oder seine Rolle (**System**, **User** oder **Assistant**).
3. Bei einem **Prompt Block** bearbeitest du **Content** (Inhalt). Dort funktionieren [Makros](macros.md).
4. Klick oben rechts auf **Save**.

Die Bedienelemente der Zeile:

- **Duplicate** (Duplizieren) kopiert den Abschnitt.
- Das Augensymbol schaltet ihn ein oder aus.
- **Delete** (Löschen) entfernt ihn.
- Zum Umsortieren ziehst du am Griff, nutzt die Pfeile nach oben und unten oder drückst auf dem Touchscreen lange.

### Gruppen

Eine Gruppe fasst mehrere Abschnitte in einem Container zusammen.

1. Klick unter **Prompt-Reihenfolge** auf **Gruppen** und dann auf **Neue Gruppe**.
2. Klick auf den Namen der Gruppe, um sie umzubenennen.
3. Klapp einen Abschnitt auf und wähl die Gruppe in seinem Dropdown-Menü **Group**.

Bei **XML** wird eine Gruppe zu einem übergeordneten Tag. Bei **Markdown** wird sie zu einer Überschrift. Löschst du eine Gruppe, bleiben ihre Abschnitte erhalten. Sie verlieren nur die Gruppenzuordnung. Nicht nebeneinanderliegende Abschnitte derselben Gruppe bekommen jeweils ein eigenes Tag oder eine eigene Überschrift.

### Position und Tiefe

Jeder Abschnitt hat in seinem Editor die Einstellung **Position**.

- **Ordered (in sequence)** setzt den Abschnitt dorthin, wo er in der Liste steht. Das ist der Normalfall.
- **Tiefe (ab dem Ende des Chats)** setzt ihn eine feste Anzahl Nachrichten vor das Ende des Chats; die Anzahl legt das Zahlenfeld **Tiefe** fest. Die Tiefe 0 setzt ihn hinter die letzte Nachricht. Nimm das für Hinweise, die das Modell nahe an den neuesten Nachrichten sehen soll. Steht **Nachbearbeitung der Nachrichten** auf **Merge same-role messages** (Standard), wird ein so oder hinter **Chatverlauf** platzierter System-Abschnitt innerhalb der Nachricht gesendet, hinter der er landet – ob von dir oder der KI.

## Wrap-Formate

**Umschließungsformat** auf der Seite **Übersicht** legt fest, wie jeder Abschnitt umschlossen wird.

| Format | Ergebnis |
| --- | --- |
| **XML** | Jeder Abschnitt steckt in Tags. Gruppen werden zu übergeordneten Tags. Das ist der Standard. |
| **MARKDOWN** | Jeder Abschnitt bekommt eine Überschrift. Gruppen werden zu Überschriften höherer Ebene. |
| **NONE** | Keine Umschließung. Der Inhalt geht so raus, wie du ihn geschrieben hast. |

XML passt für die meisten Modelle. Probier die anderen nur, wenn ein Modell ohne Tags besser antwortet.

Soll ein einzelner **Prompt Block** ohne sein Tag oder seine Überschrift gesendet werden, klapp ihn auf und schalte **Send without wrapper** (ohne Umschließung senden) ein. Das Tag einer Gruppe kann ihn trotzdem umschließen; nimm den Block also aus seiner Gruppe, wenn er völlig ohne Umschließung gesendet werden soll. Marker behalten ihre Umschließung immer, und beim Format **NONE** ist der Schalter ausgeblendet.

## Conversation- und Game-Chats

Diese Chats bauen den Prompt nicht aus Sections, sondern nutzen einen einzelnen Modus-Prompt aus dem Feld **Conversation Mode** oder **Game Mode** des Presets. Ist das Feld leer, nutzen sie den integrierten Prompt. Du wählst ihn über **Preset** beim Start einer neuen Conversation und kannst ihn später in den Chat-Einstellungen ändern. In **Chat-Einstellungen** hat der Bereich **Prompt-Preset** ein Dropdown-Menü **Prompt-Quelle** mit deinen Presets. Es steht anfangs auf **Standard-Prompt für Conversation** oder **Standard-Prompt für Game** oder zeigt **Keine Presets verfügbar**, wenn du keine hast. Im Panel **Presets** zeigt die Schaltfläche zum Zuweisen „Prompt presets are not available in conversation mode.“

Unter dem Dropdown-Menü zeigt ein Abzeichen, woher der Prompt stammt.

| Abzeichen | Bedeutung |
| --- | --- |
| **Default** | Der eingebaute Prompt. |
| **Preset** | Der Prompt des gewählten Presets. |
| **Style** | Der Prompt des gewählten GM-Prompt-Stils. Nur in Game-Chats. |
| **Custom** | Eine chatlokale Bearbeitung, die nur für diesen Chat gilt. Sie hat Vorrang vor allen anderen. |

Das Textfeld zeigt den Prompt, der gerade gilt. Bearbeite ihn, um eine chatlokale Kopie anzulegen. Stimmt dein Text exakt mit dem Preset oder dem Standard überein, wertet Marinara ihn nicht als Anpassung. Solange eine eigene Bearbeitung existiert, erscheint ein Symbol zum Zurücksetzen (Tooltip **Reset to default prompt**).

Game-Chats haben weitere Bedienelemente. **Erzählstil**, **Gewalt**, **Inhaltliche Grenzen** und **Altersfreigabe-Richtlinien** legen fest, was die Geschichte des Spiels enthalten darf. Siehe [Während eines Spiels ändern](../game/getting-started.md#change-them-during-a-game). Zwei weitere prägen den Prompt. **GM prompt style** (GM-Prompt-Stil) ersetzt nur den Game-Prompt, und eine chatlokale Bearbeitung hat weiterhin Vorrang. **Extra instructions** (zusätzliche Anweisungen) ergänzt den Game-Prompt um Text, bis zu 2.000 Zeichen, etwa „Write in the style of Terry Pratchett.“

## Abschnitte für den Prompt-Cache anordnen

Mit Prompt-Caching kann ein Dienst den Anfang eines Prompts wiederverwenden, den er schon gelesen hat. So kosten lange Chats weniger und antworten schneller. Der Dienst verwendet den Prompt nur bis zur ersten Textstelle wieder, die sich seit der letzten Nachricht geändert hat. Abgerufene Erinnerungen ändern sich mit fast jeder Nachricht. Stehen sie vor dem Chatverlauf, verhindern sie deshalb, dass der gesamte Verlauf aus dem Cache wiederverwendet wird.

Um ihre Position selbst festzulegen, füge dem Preset einen **Memory Recall**-Marker hinzu. Zieh ihn unter **Chatverlauf** oder stell seine **Position** auf **Tiefe (ab dem Ende des Chats)**, um ihn innerhalb des Verlaufs einzufügen. Liest das Modell die Erinnerungen vor der Geschichte, orientieren sich die Antworten stärker daran. Deshalb bleiben sie standardmäßig vor dem Verlauf.

Zusammenfassungen, die **Semantischer Abruf** abruft, ändern sich genauso. Ein Marker **Older Summaries** verschiebt sie unter den Verlauf. Siehe [Abgerufene Zusammenfassungen mit Older Summaries verschieben](#move-recalled-summaries-with-older-summaries).

## Verlauf mit Recent History aufteilen

**Neuester Verlauf** sendet die neuesten Nachrichten an seiner Position, **Chatverlauf** die älteren. Abschnitte dazwischen landen zwischen alten und neuen Nachrichten. Nutze das für wechselnde Details wie Schauplatz oder Anwesende. Unveränderliche Details bleiben über **Chatverlauf**.

1. Klick unter **Prompt-Reihenfolge** auf **Abschnitt hinzufügen**, dann **Neuester Verlauf**. Es erscheint direkt nach **Chatverlauf**.
2. Klappe es auf und setze **Neueste Nachrichten** (Standard 4).
3. Ziehe wechselnde Abschnitte, etwa **Lorebook Marker** oder Agentenabschnitte, zwischen **Chatverlauf** und **Neuester Verlauf**.
4. Klick auf **Speichern**.

Das Modell liest Änderungen nah an den neuesten Nachrichten und behält sie eher im Blick. Die ältere Historie bleibt gleich und kann im Prompt-Cache wiederverwendet werden. Bei Claude mit Caching liegt die Verlaufs-Cachemarkierung am Ende der älteren Nachrichten.

- **Max. Nachrichten** unter **Chatverlauf** zählt beide Teile zusammen. Leer sendet alle Nachrichten.
- Bei weniger Nachrichten als **Neueste Nachrichten** landen alle in **Neuester Verlauf**.
- **Tiefe (ab dem Ende des Chats)** zählt nur Chat-Nachrichten. Größere Tiefe als **Neueste Nachrichten** landet im älteren Teil und verhindert dessen Wiederverwendung.
- Ohne **Chatverlauf** sendet **Neuester Verlauf** alles. Oberhalb von **Chatverlauf** oder als zweiter Marker sendet es nichts. Die Zeile warnt jeweils.
- Mit **XML** stehen ältere Nachrichten in `<chat_history>`, neuere in `<recent_history>`, die neueste in `<last_message>`.
- Ältere Marinara-Versionen kennen **Neuester Verlauf** nicht und können solche Presets beim Import ablehnen.

## Abgerufene Zusammenfassungen mit Older Summaries verschieben

In einem langen Roleplay-Chat mit eingeschaltetem **Semantischer Abruf** erhält eine Antwort die neuesten Zusammenfassungen und die älteren, die zum aktuellen Geschehen passen. Ohne diesen Marker enthält **Chat Summary** beide. Mit ihm behält **Chat Summary** die neueren Zusammenfassungen, und **Older Summaries** sendet die abgerufenen an seiner Position. Siehe [Semantischer Abruf](../agents/memory.md#semantic-retrieval).

Diese Reihenfolge gibt jedem Teil seinen eigenen Platz:

1. **Chat Summary**: die neueren Zusammenfassungen, direkt vor den Nachrichten, zu denen sie hinführen.
2. **Chat History**: die älteren Nachrichten.
3. **Older Summaries**: worauf die Geschichte jetzt zurückgreift.
4. Lorebook-Marker und andere veränderliche Abschnitte.
5. **Recent History**: die neuesten Nachrichten.

Die abgerufenen Zusammenfassungen können sich mit jeder Nachricht ändern. Unter **Chat History** verhindern sie nicht mehr, dass der Verlauf im Prompt-Cache landet.

Klick zum Hinzufügen auf **Abschnitt hinzufügen**, dann auf **Older Summaries**. Der Marker wird direkt vor **Recent History** platziert. Ohne **Recent History** landet er direkt hinter **Chat Summary**, und du kannst ihn weiter nach unten ziehen.

- Die Anzahl neuerer und abgerufener Zusammenfassungen kommt von den Schiebereglern unter **Semantischer Abruf** im Panel **Chat Summary** des Chats.
- Ist **Semantischer Abruf** aus oder hat keine Embedding-Quelle, bleiben alle Zusammenfassungen in **Chat Summary** und der Marker sendet nichts.
- Ist der Marker ausgeblendet, landen die abgerufenen Zusammenfassungen wieder in **Chat Summary**.
- Mit eingeschaltetem Advanced Memory sendet der Marker nichts, weil Advanced Memory die Zusammenfassungen selbst platziert.
- Nur der erste Marker **Older Summaries** in einem Preset wird verwendet.
- **Prompt ansehen** zeigt unter der Markierung **Exact Text Model Request**, wo jede Zusammenfassung gelandet ist. Seine **Live Preview** ruft nichts ab, deshalb stehen dort alle Zusammenfassungen in **Chat Summary**.
- Ältere Marinara-Versionen kennen **Older Summaries** nicht und verweigern beim Import möglicherweise ein Preset, das diesen Marker enthält.

## Decision-Blöcke und Prompt-Caching

Ein Abschnitt kann einen Decision-Block `{{#if decision:"..."}}` enthalten. Dieser Teil wird dann nur gesendet, wenn eine Aussage über den Chat wahr ist. Siehe [Das Decision-Modell fragen](conditional-prompts.md#asking-the-decision-model).

Setz Decision-Blöcke, die sich oft ändern, spät im Prompt ein, etwa in Anweisungen nach dem Verlauf. Ein veränderter Zweig kann verhindern, dass ein Anbieter den Prompt ab dieser Stelle wiederverwendet; eine frühe Änderung kostet daher den Großteil der Cache-Ersparnis. Ein unveränderter früherer Teil kann weiterhin wiederverwendet werden. Lass eine Decision nur dann weit oben, wenn ihre Antwort selten wechselt. Siehe [Prompt-Caching](conditional-prompts.md#prompt-caching).

Aussagen in deaktivierten Abschnitten und Gruppen werden nie gefragt und zählen nicht zu **Decision statements per turn** (Decision-Aussagen pro Zug).

## Prüfen, was bei der KI angekommen ist

**Peek Prompt** zeigt den vollständig zusammengesetzten Prompt einer Nachricht. Das ist der schnellste Weg, eine merkwürdige Antwort aufzuklären. Siehe [Peek Prompt: Sieh nach, was die KI bekommen hat](../chats/peek-prompt.md).

## Verwandte Anleitungen

- [Preset-Variablen](preset-variables.md)
- [Prompt-Makros](macros.md)
- [Generierungsparameter](generation-parameters.md)
- [Chat-Setups](../chats/settings-profiles.md)
- [Chat Settings im Überblick](../chats/chat-settings.md)
- [Peek Prompt: Sieh nach, was die KI bekommen hat](../chats/peek-prompt.md)
