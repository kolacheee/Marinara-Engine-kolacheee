# Roleplay Mode: Erste Schritte

Roleplay ist der Chat-Modus für Geschichten. Er stellt eine Bühne hinter deine Nachrichten (einen Hintergrund und Charakter-Sprites) und zeigt ein Heads-up-Display (HUD) mit Details zur Geschichte. Ein Agent ist ein Helfer, der neben den Antworten mitläuft, zum Beispiel einer, der das Wetter mitführt oder ein Sprite auswählt.

Nimm Roleplay für eine Szene aus einer Geschichte. Nimm [Conversation](../conversation/getting-started.md) für schlichtes Chatten oder [Game Mode](../game/getting-started.md) für ein strukturiertes Spiel mit Party, Kampf und Würfeln. Ohne Bildgenerierung funktioniert Roleplay als reiner Text-Chat: Die Sprite-Plätze bleiben leer, der Hintergrund ist einfarbig, und das HUD führt die Geschichte trotzdem mit.

## Eine Rollenspielrunde starten

Bevor du anfängst: Füg unter **Verbindungen** eine Verbindung hinzu. Siehe [Mit einem KI-Anbieter verbinden](../connections/connecting-to-a-provider.md).

1. Klick auf der Startseite auf **Roleplay**. Oder öffne deine Chats (**Bibliothek** oben rechts, dann **Chats** oben in der Seitenleiste), wähle den Tab **Roleplay** und klick auf **Neu**.
2. Die Seite **Neues Roleplay** öffnet sich in einem eigenen Tab. Klick oben auf den Titel, um dem Roleplay einen Namen zu geben (optional).
3. Wähle unter **Wer** deine **Charaktere** und **Deine Persona**. **Zufälligen Charakter hinzufügen** fügt einen per Würfelwurf ausgewählten Charakter hinzu, der noch nicht im Roleplay ist. Charaktere sind optional: Ist keiner ausgewählt, zeigt die Seite `No characters: the AI narrates.` an, und du kannst trotzdem starten.
4. Prüfe unter **Erzählweise** das **Modell** und das **Preset**. Das Standard-Preset passt für die meisten Chats.
5. Triff unter **Preset** die Entscheidungen zur Geschichte, die das Preset anbietet. Beim ersten Mal gibt es für **Inhaltseinstufung** keinen Standardwert. Du musst also **NSFW** oder **SFW** wählen, bevor du starten kannst. Danach beginnt ein neues Roleplay auf diesem Gerät mit der Einstufung, die du zuletzt für dieses Preset gewählt hast; du kannst sie weiterhin ändern.
6. Klick unten auf **Start**.

Die untere Leiste zeigt, was noch fehlt: **Wähle ein Modell, um zu starten** oder **Noch 1 Entscheidung zur Geschichte offen** (klick darauf, um zur Auswahl zu springen). Alles auf der Seite lässt sich später unter **Chat-Einstellungen** bearbeiten.

### Die Entscheidungen zur Geschichte
   Agenten sind bei einer neuen Installation nicht enthalten. Installier die gewünschten Agenten, etwa **Background**, **Expression Engine**, **World State** oder **Combat**, zuerst über **Bibliothek → Agenten**. Siehe [Agenten: KI-Helfer für deine Chats](../agents/agents-overview.md).

Sie kommen aus dem Preset. Beim Standard-Preset **Marinara's Universal Preset** sind es diese:

| Auswahl | Was sie festlegt |
| --- | --- |
| **Die KI spielt** | Wer die KI in der Geschichte ist. Siehe unten. |
| **Inhaltseinstufung** | **NSFW**: explizite Inhalte, nur für Erwachsene. **SFW**: Romantik ist in Ordnung, Sex wird ausgeblendet und Gewalt nicht blutig dargestellt. Erforderlich. |
| **Erzählweise** | **Dritte Person**, **Du-Perspektive** oder **Ich-Perspektive**. |
| **Perspektive** | **Deine**: nur, was du siehst und weißt. **Character's**: nur, was der Charakter weiß. **Allwissend**: die Gedanken aller Charaktere. |
| **Zeitform** | **Past**, **Present** oder **Future**. |
| **Antwortlänge** | Von **One Sentence** bis **Kapitel**. Mit **Flexible** entscheidet die KI. |
| **Antwortsprache** | Die Sprache, in der die KI schreibt. |

**Die KI spielt** bietet drei Möglichkeiten:

Ein neues Roleplay beginnt mit **Roleplayer** oder, sobald du einen zweiten Charakter hinzufügst, mit **Game Master**, sofern du keine andere Rolle als Standard des Presets gespeichert hast.

- **Game Master**: steuert die Welt und alle anderen Charaktere. Gut für Abenteuer mit vielen Personen und Orten.
- **Roleplayer**: spielt den Charakter und schreibt gemeinsam mit dir. Gut für eine Szene zu zweit mit einem Charakter.
- **Writer**: schreibt die Geschichte als Autor, wie ein Romanautor. Gut, wenn du mehr Prosa als ein Hin und Her möchtest.

Hake **Auswahl für dieses Preset merken** an, um das nächste Mal mit denselben Antworten zu beginnen. **Als Standard speichern** speichert die ganze Seite als Ausgangspunkt für neue Roleplays. **Chat-Setup verwenden** öffnet eine Seite, auf der du ein gespeichertes Chat-Setup auswählst und auf **Übernehmen und starten** klickst (siehe [Chat-Setups](../chats/settings-profiles.md)).

**Hintergrund** legt das Hintergrundbild des Chats fest. Klick für den Rest auf **Weitere Optionen**: **Lorebooks** (Sammlungen von Weltwissen, die die KI liest, wenn ihre Schlüsselwörter auftauchen), **Agenten**, **Parameter** und **Anzeigestil** (**Klassisch** oder **Visual Novel**). Agenten erscheinen hier erst, nachdem du sie unter **Bibliothek → Agenten** heruntergeladen hast.

Sobald das Roleplay startet, öffnet **Chat-Einstellungen → ⋯ → What's on this screen?** eine kurze Hilfeansicht, die die Teile des Chats nummeriert (auf einem Handy oder Tablet steht sie am Ende von **Chat-Einstellungen → Alle Einstellungen**); klick irgendwo, um sie zu schließen. Schreib deine erste Nachricht ins Nachrichtenfeld und drück <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> auf einem Mac) oder die Senden-Schaltfläche. In Roleplay beginnt <kbd>Enter</kbd> eine neue Zeile.

## Die Bühne: Hintergrund, Sprites und HUD

- **Hintergrund**: ein Bild über die ganze Szene hinter deinen Nachrichten, das bei einem Wechsel weich überblendet. Der Agent **Background** kann in jedem Zug eines auswählen, oder du legst pro Chat einen festen Hintergrund fest. Siehe [Hintergründe, die der Geschichte folgen](backgrounds.md).
- **Sprites**: Charakterbilder auf der Bühne. Jeder Charakter mit aktivierten Sprites kann erscheinen. Auf die Karte eines Charakters müssen Sprites hochgeladen sein. Ohne sie bleibt sein Platz leer. Siehe [Charakter-Sprites](../characters/sprites.md).
- **HUD**: deine Tracker (Datum, Uhrzeit, Wetter, Ort, wer anwesend ist, Inventar, Quests, Werte). Schalte sie unter **Chat-Einstellungen → Agenten** ein. Siehe [Roleplay-HUD und Tracker](hud-and-trackers.md).

### Steuerung der Sprite-Darstellung

Öffne **Chat-Einstellungen** (oben rechts), geh zu **Agenten** und such die Karte **Expression Engine**. Dieser Agent wählt die Sprite-Ausdrücke aus. Die Bedienelemente erscheinen, sobald mindestens ein Charakter Sprites aktiviert hat.

| Bedienelement | Funktion |
| --- | --- |
| **Sprite-Quelle** | Wähle **Expressions**, **Full-body** oder beides. Eins muss aktiv bleiben. |
| **Größe der Ausdrücke**, **Größe Ganzkörper** | Legt fest, wie groß jede Art von Sprite ist. |
| **Deckkraft der Ausdrücke**, **Deckkraft Ganzkörper** | Legt fest, wie durchsichtig jede Art ist. |
| **Standardseite** | **Left** oder **Right**: die Seite, auf der neue Sprites starten. |
| **Ausdrucks-Avatare** | Ist es an, zeigen die Avatare an den Nachrichten das aktuelle Gesichtsausdruck-Sprite des Charakters. |

Größe, Durchsichtigkeit, Seite und Position der Sprites werden nur in diesem Browser gespeichert. Sie werden nicht mit anderen Geräten synchronisiert.

So verschiebst du Sprites von Hand:

1. Klick auf der Karte **Expression Engine** auf **Anordnen**. Die Schaltfläche wird zu **Fertig**.
2. Zieh die Sprites dorthin, wo du sie haben möchtest. Ihre Position wird jeweils beim Loslassen gespeichert.
3. Klick zum Abschluss auf **Fertig** oder auf den kleinen Haken über einem Sprite. **Zurücksetzen** verwirft alle eigenen Platzierungen.

Um einen Gesichtsausdruck per Eingabe zu setzen, schick `/emote happy` für die Szene oder `/emote "Aria" angry` für einen einzelnen Charakter. Schick `/emote` allein, um die Gesichtsausdrücke jedes Charakters aufzulisten.

Wenn es nicht funktioniert hat: Sprites brauchen eine hochgeladene Sprite-Bibliothek am Charakter. Ohne sie läuft der Agent für Gesichtsausdrücke zwar, hat aber nichts zum Anzeigen.

## Die Chat-Tools

Die Chat-Tools (Suche, Verzweigungen, Zusammenfassung, aktiver Kontext, Agentenaktivität, Autorennotizen, Galerie) sind Abschnitte der **Chat-Einstellungen**. Öffne sie mit der Schaltfläche **Chat-Einstellungen** oben rechts (auf dem Handy das Schieberegler-Symbol). Was jedes Tool tut, steht unter [Chat-Einstellungen](../chats/chat-settings.md); siehe auch [Einen Abschnitt in einem eigenen Fenster öffnen](../chats/windows-and-layouts.md#pop-a-section-out-into-its-own-window).

<a id="authors-notes"></a>

### Autorennotizen

Unter **Autorennotizen** legst du eine Notiz fest, die die KI bei jeder Antwort oder alle paar Antworten mitliest. Nutze sie für einen dauerhaften Hinweis, etwa eine Regel zum Tonfall oder eine verborgene Tatsache.

1. Öffne **Chat-Einstellungen** und dann **Autorennotizen**. Auf dem Handy oder einem hochkant gehaltenen Tablet findest du sie unter **Schreiben** in **Alle Einstellungen**. Am Computer stehen sie hinter **Galerie**.
2. Schreib deine Notiz, zum Beispiel: „Halte den Ton düster und spannungsgeladen.“
3. Lass **Einfügetiefe** unverändert, wenn du unsicher bist. Der Wert legt fest, wo die Notiz im Chat sitzt: 0 steht hinter der neuesten Nachricht, 4 liegt vier Nachrichten vor dem Ende.

Neben **Einfügetiefe** findest du zwei weitere Einstellungen:

| Einstellung | Funktion |
| --- | --- |
| **Alle N Nachrichten** | Wie oft die Notiz gesendet wird. 1 (der Standard) sendet sie bei jeder Antwort mit, 0 schaltet sie aus. Bei 3 wird sie gesendet, wenn die Anzahl deiner Nachrichten im Chat ein Vielfaches von 3 ist, wie in SillyTavern. |
| **Rolle** | In wessen Rolle die Notiz spricht. **System** (der Standard) sendet sie als Anweisung an der eingestellten Tiefe. Steht **Nachbearbeitung der Nachrichten** auf **Nachrichten derselben Rolle zusammenführen** (Standard in den Generierungseinstellungen des Modells und des Presets), landet die Anweisung innerhalb der Nachricht, hinter der sie eingefügt wird – deiner oder der des Charakters. Deshalb zeigt die Prompt-Vorschau sie innerhalb einer Nachricht von **Du** oder dem Charakter. Das ist beabsichtigt; **Nachrichten getrennt lassen** sendet sie stattdessen als eigene Nachricht. **Benutzer** oder **Assistent** hängt sie an deine Nachricht oder die Nachricht des Charakters an dieser Tiefe an, statt eine separate Nachricht zu senden. Die meisten Modelle erwarten nämlich eine Systemnachricht am Anfang und danach abwechselnd deine Nachrichten und die der KI. Hat die Nachricht an dieser Tiefe die andere Rolle, wird die Notiz an die nächstältere Nachricht mit der gewählten Rolle angehängt. |

**Prompt ansehen** zeigt, in welche Nachricht die Notiz eingefügt wurde. Siehe [Prompt ansehen](../chats/peek-prompt.md).

Du kannst die Notiz auch über das Nachrichtenfeld festlegen: Gib `/note` und den Text ein. Siehe [Slash-Befehle](../chats/slash-commands.md).

Für eine längere Notiz ziehst du am Computer an der unteren Ecke des Felds. Autorennotizen funktionieren in Game Mode und Conversation genauso.

## Agent activity

**Agentenaktivität** zeigt, was die Agenten des Chats getan haben. Der Abschnitt erscheint, sobald der Chat Agenten oder Advanced Memory nutzt. Du findest ihn als eigenen Abschnitt direkt unter **Agenten** in **Chat-Einstellungen**, unten im Tracker-Panel und am Computer unten im Trackers-Fenster.

- Tab **Activity** (Aktivität): die Ausgaben, die Agenten gespeichert haben, die sogenannten Gedankenblasen. Blende eine aus oder nutze **Clear all** (alle löschen). Auch die Ausgaben eigener Agenten erscheinen hier.
- Während Agenten arbeiten, wird das Symbol des Abschnitts zu einem drehenden Ladesymbol. Scheitert ein Agent, erscheint ein Punkt auf dem Symbol, bis du den Abschnitt öffnest.
- Gescheiterte Agenten stehen in einer Liste mit einer Schaltfläche zum erneuten Versuch. Du kannst auch laufende Agenten stoppen, die Tracker neu ausführen und **Tracker leeren** nutzen.
- Tab **Einfügungen**: erscheint nur, wenn unter **Einstellungen → Erweitert → Fehlerbehebung** der **Debug-Modus** an ist. Er listet den Text, den Agenten wie **Knowledge Retrieval**, **Knowledge Router** oder ein eigener Agent zum Prompt der letzten Antwort hinzugefügt haben. Du kannst einen Schnipsel ansehen und bearbeiten sowie erneut ausführen, sofern er nicht von einem dieser beiden Knowledge-Agenten stammt. Eine Bearbeitung ändert nur, was beim erneuten Generieren derselben Antwort verwendet wird, damit das Neugenerieren wiederholbar bleibt. Die Antwort auf dem Bildschirm ändert sie nicht.

Alle Agenten stellt [Agenten: KI-Helfer für deine Chats](../agents/agents-overview.md) vor. Zum Agenten, der die Geschichte lenkt, siehe [Narrative Director und Secret Plot](narrative-director.md).

## Kampf und Szenen

- Roleplay bringt eine schlanke Kampfebene mit. Installiere den Agenten Combat und füg ihn hinzu und klick dann über dem Nachrichtenfeld auf **Encounter** (Begegnung). Siehe [Kampfbegegnungen (Roleplay)](combat-encounters.md).
- Eine Szene ist eine Nebenverzweigung für eine Rückblende oder einen Nebenschauplatz. Siehe [Szenen: Ein Roleplay verzweigen](scenes.md).
- Wie du die Handlung lenkst, steht unter [Narrative Director und Secret Plot](narrative-director.md).
- Wie du nach Tischregeln spielst, mit Würfelproben und Charakterbögen, steht unter [Roleplay: Mit einem Regelsatz spielen](rulesets.md).

## Modelle auswählen

Deine Chat-Verbindung schreibt die Prosa der Charaktere. Ein stärkeres Modell hält den Tonfall eines Charakters über lange Szenen hinweg stabil. Deine Agent-Verbindungen erledigen kleine, strukturierte Aufgaben, etwa den Zustand auslesen oder einen Gesichtsausdruck wählen, und kleine Modelle machen dabei leicht Fehler. Viele lassen den Chat auf einem starken Modell laufen und die Agenten auf einem schnellen, günstigen. Liegen HUD-Werte oder Sprites immer wieder daneben, stell die Agenten auf ein stärkeres Modell um. Zu den Sampler-Einstellungen siehe [Generierungsparameter](../prompts/generation-parameters.md).

## Befehle

<a id="turn-on-a-command"></a>
<a id="illustrations"></a>
<a id="sound-cues"></a>
<a id="artifacts-on-demand"></a>
<a id="whispers-and-secrets"></a>
<a id="notes-in-a-merged-group"></a>
<a id="your-private-notes"></a>
<a id="video-clips"></a>
<a id="character-interruptions"></a>

Befehle sind optionale Aktionen, die ein Charakter selbst ausführen kann. Er schreibt sie als kurzen Text in eckigen Klammern in seine Antwort, etwa `[illustrate: ...]`. Charaktere können [Illustrationen](commands.md#illustrations) und [Videoclips](commands.md#video-clips) zeigen, [kurze Geräusche](commands.md#sound-cues) abspielen, [Objekte aus der Spielwelt als Artefakte](commands.md#artifacts-on-demand) erstellen, [Geheimnisse flüstern](commands.md#whispers-and-secrets), [private Notizen](commands.md#your-private-notes) führen, würfeln, einen Kampf beginnen und [dich unterbrechen](commands.md#character-interruptions). [Schalte sie](commands.md#turn-on-a-command) unter **Chat-Einstellungen → Agenten → Befehle** ein. Unter [Roleplay-Befehle](commands.md) findest du jeden Befehl und seine Voraussetzungen.

## Echo Chamber

**Echo Chamber** ist ein optionaler Agent, der ein simuliertes Live-Publikum hinzufügt, das auf deine Szene reagiert. Er funktioniert wie ein Livestream-Chat und postet in festen Zeitabständen eine neue Reaktion. Schalte ihn unter **Chat-Einstellungen → Agenten** auf der Karte **Echo Chamber** ein.

- Am Computer verschiebst du das Fenster an seiner Titelleiste und änderst seine Größe an einem Rand. Hefte es an, damit es offen bleibt. **X** verkleinert es zu einer verschiebbaren Schaltfläche.
- Am Telefon startet Echo Chamber als kompaktes Fenster über den Nachrichten. Zieh seine Titelleiste, um es zu verschieben, oder eine Kante oder Ecke, um seine Größe zu ändern. **Fenster anheften** hält das Fenster offen, wenn du woanders tippst. **Fenster sperren** verhindert, dass du es versehentlich verschiebst.
- Echo Chamber folgt deinem **Chat widget style** (Chat-Widget-Stil) unter **Einstellungen → Darstellung → Chat-Schaltflächen & Fenster**. Jeder Chat merkt sich sein Layout.

## CYOA-Auswahlmöglichkeiten

CYOA steht für Choose Your Own Adventure, also „Wähle dein eigenes Abenteuer“. Der Agent CYOA Choices ist standardmäßig aus und funktioniert nur in Roleplay. Ist er an, ergänzt er nach einer Antwort anklickbare Auswahl-Schaltflächen, und ein Klick auf eine davon schickt sie als deine nächste Nachricht ab. Klick auf **Neu würfeln**, um neue Auswahlmöglichkeiten zu erhalten, oder auf **Geführt**, um einzugeben, was die neue Auswahl bewirken soll. Willst du Auswahlmöglichkeiten kombinieren oder eine vorher bearbeiten, schalte unter **Einstellungen → Chatten → Nachrichtenbox** die Einstellung **Add CYOA choices to the message box instead of sending them** (CYOA-Auswahlmöglichkeiten ins Nachrichtenfeld einfügen, statt sie abzuschicken) ein. Ein Klick auf eine Auswahl fügt ihren Text dann in dein Nachrichtenfeld ein.

## Fehlerbehebung

| Symptom | Lösung |
| --- | --- |
| Ein HUD-Wert ist falsch. | Bearbeite ihn von Hand und sperre ihn, damit der nächste Durchlauf ihn nicht ändert. Siehe [Roleplay-HUD und Tracker](hud-and-trackers.md). Sind die Werte häufig falsch, nimm ein stärkeres Modell für die Agenten. |
| Sprites ändern sich nicht. | Prüf, ob der Charakter eine Sprite-Bibliothek hat. Du kannst auch `/emote` nutzen. |
| Der Hintergrund wechselt nie. | Der Agent **Background** wählt aus deiner Bibliothek aus, also füg weitere Hintergründe hinzu. Siehe [Hintergründe, die der Geschichte folgen](backgrounds.md). |
| Eine neu generierte Antwort schlägt weiter die falsche Richtung ein. | Schalte **Debug mode** ein, öffne **Agent activity → Injections** und bearbeite oder wiederhole den gespeicherten Schnipsel, bevor du neu generierst. |

Weitere Hilfe findest du unter [Fehlerbehebung in Marinara Engine](../TROUBLESHOOTING.md).

## Verwandte Anleitungen

- [Hintergründe, die der Geschichte folgen](backgrounds.md)
- [Roleplay-HUD und Tracker](hud-and-trackers.md)
- [Kampfbegegnungen (Roleplay)](combat-encounters.md)
- [Narrative Director und Secret Plot](narrative-director.md)
- [Roleplay: Mit einem Regelsatz spielen](rulesets.md)
- [Szenen: Ein Roleplay verzweigen](scenes.md)
- [Charakter-Sprites](../characters/sprites.md)
- [Eine Conversation mit einem Roleplay oder Game verknüpfen](../chats/connected-chats.md)
- [Makros](../prompts/macros.md)
