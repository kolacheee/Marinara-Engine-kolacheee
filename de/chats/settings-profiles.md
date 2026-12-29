# Chat-Setups

Ein Chat-Setup ist ein benanntes Bündel wiederverwendbarer Chat-Einstellungen: Verbindung, Prompt-Preset, Agenten, Tools, Übersetzung, Memory Recall, erweiterte Parameter und mehr. Wende es auf einen anderen Chat an, statt diese Optionen noch einmal einzustellen.

Chat-Setups sitzen ganz oben in **Chat-Einstellungen**: Klick oben in den Chat-Einstellungen auf **Bearbeiten**, um die Zeile **Chat-Setup** einzublenden. Sie funktionieren in Conversation und Roleplay. Game-Chats zeigen die Chat-Setup-Bedienelemente nicht.

Ein **Prompt-Preset** ist etwas anderes. Es steuert den Aufbau des System-Prompts und die Generierungswerte, und du bearbeitest es auf der Seite **Library → Presets**. Siehe [Preset-Editor und Prompt-Manager](../prompts/presets.md). Ein Chat-Setup ist das umfassendere Bündel und kann ein Prompt-Preset als einen Bestandteil enthalten.

## Ein Chat-Setup anwenden

1. Öffne den Chat, den du ändern willst, und dann **Chat-Einstellungen**. Siehe [Chat-Einstellungen im Überblick](chat-settings.md).
2. Klick oben in den Chat-Einstellungen auf **Bearbeiten** (auf einem Handy oder Tablet auf den Stift).
3. Öffne oben das Dropdown-Menü **Chat-Setup** mit der Beschriftung **Ein Chat-Setup auf diesen Chat anwenden** und wähl ein Chat-Setup über seinen Namen aus. Auch die Eingabe `chat setup` in **Einstellung suchen** führt dich dorthin.
4. Klick auf **Fertig**.

Der Chat übernimmt die Werte sofort. Schaltet das Chat-Setup **Hide summarised messages** (zusammengefasste Nachrichten ausblenden) ein oder aus, werden die zusammengefassten Nachrichten des Chats im selben Moment vor dem Modell verborgen oder ihm wieder gezeigt.

Um ein Chat-Setup auf viele Chats zugleich anzuwenden oder sie mit **Standard** zurückzusetzen, wähl sie in der Chatliste aus. Siehe [Ein Chat-Setup auf mehrere Chats anwenden](managing-chats.md#applying-a-chat-setup-to-several-chats).

Wenn es nicht funktioniert hat: Passen die Werte des Chats zu keinem gespeicherten Chat-Setup, zeigt das Dropdown-Menü **Eigenes Chat-Setup**. Wurde das angewendete Chat-Setup gelöscht, zeigt es **Chat-Setup fehlt – wähle ein Chat-Setup**. Wähl ein anderes Chat-Setup.

## Ein Chat-Setup anlegen oder bearbeiten

1. Tippe neben dem Dropdown-Menü auf **Neu** („Neues Chat-Setup aus den Einstellungen dieses Chats“). Der Chat-Setup-Editor öffnet sich mit den Einstellungen dieses Chats in seinen Steckplätzen. Um ein gespeichertes Chat-Setup zu ändern, wähl es aus und klick auf **Bearbeiten**. Das Standard-Chat-Setup lässt sich nicht bearbeiten.
2. Gib unter **Name des Chat-Setups** einen Namen ein.
3. Füll die Steckplätze (siehe die Tabelle unten).
4. Tippe auf **Save and choose chats…** (speichern und Chats wählen).
5. Um das Chat-Setup für neue Chats zu verwenden, hak **Make this the default** (als Standard festlegen) an. Die Liste beginnt mit **New conversation chats** oder **New roleplay chats**.
6. Hak die bestehenden Chats an, die das Chat-Setup jetzt bekommen sollen.
7. Tippe auf **Apply to N chats** oder, wenn nichts angehakt ist, auf **Save** (Speichern).

Der Assistent gruppiert die Felder so:

| Gruppe | Felder |
| --- | --- |
| **Chat** | **Verbindung**, **Prompt-Preset**, **Agenten**, **Tools** |
| **Geschichte** | **Persona**, **Hintergrund**, **Lorebooks** |
| **Bilder** | **Bildstil** |
| **Hinter den Kulissen** | **Parameter**, **Erinnerungen & Zusammenfassung**, **Übersetzung** |

So füllst du die Steckplätze:

- Tipp auf das Feld eines Steckplatzes, um ein Auswahlfenster mit Suche und den Ordnern deiner Bibliothek zu öffnen, wie bei der Preset- und Lorebook-Auswahl. Bei einem Steckplatz für nur einen Eintrag wählst du **Keine**, um ihn zu leeren.
- Bei **Agenten** und **Lorebooks** kannst du mehrere Einträge wählen: Hak sie im Fenster ab oder nutze **Alle hinzufügen** bei einem Ordner. Jeder gewählte Eintrag erscheint unter dem Feld mit einer Schaltfläche zum Entfernen. **Auswahl aufheben** leert den Steckplatz. **Tools** ist eine Liste mit Kontrollkästchen: Hak ein Tool ab, um es einzuschalten.
- Am Computer kannst du die Seitenleiste einer Bibliothek öffnen, während der Editor offen bleibt, und einen Eintrag auf sein Feld ziehen.
- **Parameters**, **Memory & summary** und **Translation** zeigen nur an, ob das Chat-Setup sie enthält. Ändere sie in Chat-Einstellungen und speichere sie dann im Chat-Setup.

Auf der Einrichtungsseite **Neues Roleplay** öffnet **Chat-Setup verwenden** unten eine Seite zur Auswahl eines Chat-Setups, mit **Neu** neben dem Chat-Setup-Feld und **Bearbeiten** neben einem gespeicherten Chat-Setup. Nach dem Speichern wählt die Einrichtung dieses Chat-Setup aus. **Übernehmen und starten** wendet es an und startet das Roleplay; **Zurück** führt zur Einrichtungsseite zurück.

<a id="the-chat-setups-tab"></a>

## Der Tab „Chat-Setups“

Um Chat-Setups außerhalb eines Chats zu verwalten, öffne das Panel **Voreinstellungen** und wähle den Tab **Chat-Setups**. Er listet alle Conversation- und Roleplay-Chat-Setups auf, jeweils mit dem **Standard-Chat-Setup** des Modus an erster Stelle. Die Schaltflächen darüber (**Alle**, **Conversation**, **Roleplay**) filtern nach Modus, **Chat-Setups suchen** nach Namen. Eine Stecknadel kennzeichnet das Standard-Chat-Setup jedes Modus für neue Chats.

- Klick auf ein Chat-Setup, um es im Chat-Setup-Editor in der Bildschirmmitte zu öffnen. **Zurück** speichert deine Änderungen; **Abbrechen** verwirft sie. Die **Standard-Chat-Setup**-Einträge können nicht bearbeitet werden und lassen sich deshalb nicht öffnen.
- **Chat-Setup erstellen** öffnet ein leeres Chat-Setup. Wähl seinen Modus über die Schaltflächen **Conversation** und **Roleplay**; ein gespeichertes Chat-Setup behält seinen Modus.
- Zeig auf eine Zeile, um das Profil als Standard anzuheften, zu duplizieren, zu exportieren oder zu löschen. Auf dem Telefon sind diese Schaltflächen am rechten Rand der Zeile immer sichtbar.
- Mit **Chat-Setups auswählen** exportierst oder löschst du mehrere auf einmal. **Alle Chat-Setups auswählen** überspringt die Standard-Chat-Setups, die nicht gelöscht werden können. Jedes Chat-Setup wird als eigene Datei exportiert.
- **Chat-Setup importieren (.json)** lädt eine `.marinara-settings-profile.json`-Datei.

**Bearbeiten** in den Chat-Einstellungen öffnet den Chat-Setup-Editor weiterhin als Fenster über dem Chat.

## Chat-Einstellungen in einem Chat-Setup speichern

Um ein Chat-Setup über einen Chat zu aktualisieren, wende es an, ändere den Chat und nutze dann die Symbolleiste unter dem Dropdown-Menü.

| Schaltfläche | Beschriftung | Ergebnis |
| --- | --- | --- |
| Speichern | **Aktuelle Chat-Einstellungen in diesem Chat-Setup speichern** | Ersetzt die gespeicherten Werte des Chat-Setups. |
| Umbenennen | **Chat-Setup umbenennen** | Ändert den Namen. |
| Importieren | **Chat-Setup importieren (.json)** | Lädt eine Chat-Setup-Datei. |
| Exportieren | **Chat-Setup exportieren (.json)** | Lädt das Chat-Setup herunter. |
| Löschen | **Chat-Setup löschen** | Entfernt das Chat-Setup endgültig. |

### Andere Chats aktualisieren, die das Chat-Setup nutzen

Jeder Chat behält seine eigene Kopie der Einstellungen eines Chat-Setups. Speicherst du ein Chat-Setup, ändern sich andere Chats deshalb nicht von selbst. Nutzen andere Chats desselben Modus das Chat-Setup, fragt der Dialog **Andere Chats verwenden dieses Chat-Setup**:

- **Nur in diesem Chat-Setup speichern** speichert das Chat-Setup und lässt andere Chats in Ruhe.
- **Speichern und N weitere Chats aktualisieren** kopiert zusätzlich die Chat-Einstellungen des Chat-Setups in diese Chats. Ihre eigenen Änderungen an diesen Einstellungen werden ersetzt, und eine Einstellung, die du im Chat, aus dem du speicherst, auf ihrem Standardwert gelassen hast, kehrt auch dort zu ihrem Standardwert zurück.

Nutzt kein anderer Chat das Chat-Setup, funktioniert **Save** ohne Rückfrage. Räume im Mehrspielermodus werden auf diesem Weg nie aktualisiert.

<a id="choosing-the-default-chat-setup"></a>

## Das Standard-Chat-Setup festlegen

Die Stecknadel neben dem Dropdown-Menü markiert das Chat-Setup, das neue Chats in diesem Modus automatisch bekommen. Pro Modus kann nur ein Chat-Setup der Standard sein. Die Beschriftungen lauten **Dieses Chat-Setup als Standard für neue Chats in diesem Modus markieren**, **Dieses Chat-Setup ist der Standard für neue Chats in diesem Modus** und **Wähle ein Chat-Setup, um es als Standard zu markieren**. Du kannst auch im Builder **Als Standard festlegen** anhaken.

## Ein Chat-Setup importieren und exportieren

**Chat-Setup exportieren (.json)** lädt eine Datei `.marinara-settings-profile.json` herunter, die du als Backup aufheben oder weitergeben kannst. **Chat-Setup importieren (.json)** legt aus einer passenden Datei ein neues Chat-Setup an und überschreibt nie ein vorhandenes. Auch ältere Exporte lassen sich weiterhin importieren. Schlägt ein Import fehl, erscheint **Import failed**.

Chat-Setups speichern Einstellungen, keine Zugangsdaten von Anbietern. Ein exportiertes oder importiertes Chat-Setup lässt außerdem den Webhook des Discord-Mirrors, die DeepLX-Adresse, den DeepL-Key, die Intiface-Adresse und den Music-DJ-Ordner weg. Chat-Setups, die du in dieser Installation speicherst, behalten sie. Exportierte Dateien enthalten weder Persona noch Lorebooks noch die Auswahl der Preset-Variablen, da diese nur in dieser Installation vorhanden sind.

## Das Standard-Chat-Setup

Conversation und Roleplay haben jeweils ein eingebautes **Standard-Chat-Setup**. Wendest du es an, kehren die vom Chat-Setup gesteuerten Einstellungen auf Marinaras Standardwerte für diesen Modus zurück. Es lässt sich weder umbenennen noch überschreiben oder löschen. Die deaktivierten Bedienelemente zeigen dazu **In das Standard-Chat-Setup kann nicht gespeichert werden**, **Das Standard-Chat-Setup kann nicht umbenannt werden** und **Das Standard-Chat-Setup kann nicht gelöscht werden**.

## Bevorzugte Fensteranordnungen

Die Stecknadel neben **Ansicht zurücksetzen** in der Titelleiste von Chat-Einstellungen speichert eine Lieblingsanordnung für neue Chats. Die Stecknadel neben dem Dropdown-Menü **Chat-Setup** legt dagegen das Standard-Chat-Setup fest. Die Schritte stehen unter [Eine Anordnung für neue Chats wählen](chat-settings.md#choosing-a-layout-for-new-chats).

Nutzt ein neuer Chat ein Standard-Chat-Setup mit gespeicherter Anordnung, hat diese Anordnung Vorrang vor der Lieblingsanordnung. Ein Chat-Setup ohne gespeicherte Anordnung behält die Anordnung des Chats bei, auch wenn sie von einem Favoriten stammt. Ein Chat-Setup übernimmt weiterhin seine eigene Einstellung für die Hinweise zur Anordnung (ältere Chat-Setups ohne diese Einstellung zeigen die Hinweise an) und seinen eigenen Modus für Zugeordnete Regex-Skripte oder, wenn es keinen hat, den Standard des Prompt-Presets.

## Was in einem Chat-Setup steckt

Ein Chat-Setup hält fest, wie der Chat mit dem Modell spricht:

- Verbindung.
- Prompt-Preset (in Conversation heißt es Prompt-Quelle), mit deiner Auswahl für seine [Preset-Variablen](../prompts/preset-variables.md). Beim Anwenden des Chat-Setups erhält der Chat diese Auswahl. Wurde ein Chat-Setup gespeichert, bevor Profile diese Auswahl speichern konnten, behält der Chat seine aktuelle Auswahl.
- Agenten und Tools.
- Übersetzung, Memory Recall und Erweiterte Parameter.
- Fenster- und Schaltflächenanordnung: Positionen, Größen, Anheftungen, Sperren, welche Tools in Chat-Einstellungen liegen oder herausgelöst sind, offene Steuerungsfenster und Schaltflächenpositionen am Computer und Telefon. Chat-Setups ohne gespeicherte Anordnung, etwa **Default**, lassen die Anordnung des Chats unverändert.
- Ob die Hinweise zur Anordnung verborgen sind. Wendest du **Default** oder ein älteres Chat-Setup ohne diese Auswahl an, erscheinen die Hinweise wieder.
- Weitere wiederverwendbare Chat-Optionen.

Ein Chat-Setup kann auch **Startauswahlen** enthalten: eine Persona, zu aktivierende Lorebooks und einen Hintergrund.

- Wendest du das Chat-Setup an, werden die Auswahlen in den Chat kopiert. Enthält das Chat-Setup für einen dieser Punkte keine Auswahl, behält der Chat, was er schon hat.
- Die übrigen Einstellungen im Chat-Setup ersetzen weiterhin die Einstellungen des Chats.
- Die Auswahlen sind nicht mit dem Profil verknüpft. Spätere Änderungen im Chat ändern das Profil nicht.
- **Aktuelle Chat-Einstellungen in diesem Chat-Setup speichern** ersetzt die Lorebooks des Chat-Setups durch diejenigen, die dem Chat über **Lorebook hinzufügen** oder durch Anwenden eines Chat-Setups hinzugefügt wurden. Ein Lorebook, das Lorebook Keeper für den Chat angelegt hat, wird nicht gespeichert. Wurden keine Lorebooks hinzugefügt, enthält das Chat-Setup nach dem Speichern keine. Persona und Hintergrund des Chat-Setups bleiben erhalten. Ein Chat-Setup ohne Hintergrund übernimmt beim Speichern den Hintergrund des Chats.
- Das Aktualisieren anderer Chats ändert nie deren Persona, Lorebooks oder Hintergrund.

Ein Chat-Setup ersetzt keine Inhalte, die zum Chat gehören: Charaktere, Sprites, Zusammenfassung, Tags, Szenen-Prompt und **Autorennotizen**. Es speichert auch keinen Chatverlauf und keinen Laufzeitzustand wie Makrovariablen, ausgeschaltete Charaktere oder einen Raum im Mehrspielermodus. Ein in einer früheren Version gespeichertes Chat-Setup kann noch **Autorennotizen** enthalten, beim Anwenden bleiben aber die vorhandenen Notizen des Chats erhalten.

### Was Save and update kopiert

**Save and update** kopiert Folgendes in die anderen Chats:

- Generierungs- und Kontextoptionen.
- Optionen für Gruppenchats.
- Funktions- und Befehlsschalter.
- Agenten und ihre Optionen.
- Gedächtnis- und Zusammenfassungseinstellungen.
- Übersetzung.
- Die Fensteranordnung.
- Auswahl der Preset-Variablen, nur in Chats, die dasselbe Prompt-Preset wie das Chat-Setup verwenden.

Jeder Chat behält seine eigenen Einstellungen und Inhalte:

- Verbindung, Prompt-Preset und eigener Prompt.
- Geschichte und Charaktere.
- Lorebooks und Hintergrund.
- **Autorennotizen** und Fortschritt.
- Die Auswahl, welche Roleplay-Befehle nur sein Erzähler verwenden darf.
- Die Einstellung, ob Noodle seine Nachrichten verwenden darf.

Erweiterte Parameter und die Bildbeschreibung (an oder aus und welche Verbindung Bilder beschreibt) ändern sich nur in Chats, die die Verbindung des Chat-Setups nutzen, weil sie für diese Verbindung festgelegt werden. Charakter-Zeitpläne ändern sich nur, wenn sie im Chat, aus dem du speicherst, ein- oder ausgeschaltet wurden. Knowledge Retrieval, Knowledge Router, Lorebook Keeper und Expression Engine bleiben samt ihren Prompt-Vorlagen so an oder aus, wie jeder Chat sie eingestellt hat. Jeder Chat behält für sie seine eigene Auswahl an Quellen, Lorebook oder Sprites.

## Verwandte Anleitungen

- [Chat-Einstellungen – Überblick](chat-settings.md): die Einstellungen, die ein Profil speichert.
- [Preset-Editor und Prompt-Manager](../prompts/presets.md): Prompt-Presets, die ein Profil enthalten kann.
- [Fenster, Panels und Layouts](windows-and-layouts.md): das Fensterlayout, das ein Profil speichern kann.
- [Deine Chat-Liste verwalten](managing-chats.md#applying-a-chat-setup-to-several-chats): ein Profil auf mehrere Chats anwenden.
