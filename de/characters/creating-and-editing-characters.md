# Charaktere anlegen und bearbeiten

Eine Charakterkarte ist die Datei, die einen KI-Charakter definiert: wer er ist, wie er spricht, wie er aussieht und wie ein Chat mit ihm beginnt. Du schreibst sie im Character Editor. Die KI liest die Kartenfelder bei jeder Antwort mit, deshalb ergeben klare, konkrete Formulierungen einen stimmigeren Charakter.

<a id="create-a-character"></a>

## Einen Charakter anlegen

1. Öffne **Bibliothek**, dann **Charaktere**.
2. Klick oben auf **Neuer Charakter**. Ein neuer, ungespeicherter Charakter öffnet sich als Seite, mit **New · not saved yet** unter seinem Namen. (Die Kachel **Neuer Charakter** im Raster bietet auch eine Vorlage an.)
3. Gib unter **Name** einen Namen ein. Ein Name ist Pflicht.
4. Klick auf **Avatar auswählen**, um ein Bild hinzuzufügen. Dieser Schritt ist optional.
5. Schreib eine **Beschreibung** (wer der Charakter ist) und eine **Erste Nachricht** (wie ein Roleplay-Chat beginnt). Beides ist hier optional.
6. Klick oben auf **Speichern**. Vorher wird nichts gespeichert.

Der Charakter wird gespeichert, und an seiner Stelle öffnet sich der vollständige Character Editor für alles Weitere: Begrüßungen, das Lorebook, Bilder und den Rest. Klick nach Änderungen dort erneut auf **Speichern**.

Verlässt du den neuen Charakter vor dem **Speichern**, fragt die App, ob du ihn speichern möchtest. Im klassischen Layout öffnet **Neuer Charakter** stattdessen das Fenster **Charakter erstellen**.

Wenn du schon eine Kartendatei hast, klick stattdessen auf **Import / Export**. Siehe [Charakterkarten importieren und exportieren](import-export.md). Um Charaktere anderer Leute zu finden, klick auf **Online suchen**. Siehe [Card Browser](bot-browser.md).

<a id="start-a-chat-with-your-character"></a>

### Einen Chat mit deinem Charakter starten

Klick oben im Editor auf **Chat**. Gibt es noch keine Chats, wirst du nach dem Chat-Modus gefragt: **Conversation**, **Roleplay** oder **Game**. Sobald der Charakter Chats hat, listet **Chat** die letzten auf und bietet darunter einen neuen Chat an.

Steht oben **Ungespeicherte Änderungen**, speichert **Chat** zuerst die Karte, damit der Chat deine Änderungen verwendet. Schlägt das Speichern fehl, bleibst du mit der Fehlermeldung auf der Karte, und es öffnet sich kein Chat.

Du kannst den Charakter auch beim Starten eines Chats auswählen. Siehe [Roleplay-Modus: Erste Schritte](../roleplay/getting-started.md) oder [Conversation-Modus: Erste Schritte](../conversation/getting-started.md).

## Der Character Editor im Überblick

Der Character Editor öffnet sich als Seite in einem eigenen Tab. Der Pfad oben zeigt **Bibliothek › Charaktere ›** und den Namen des Charakters. Klick auf **Charaktere**, um zu deiner Bibliothek zurückzukehren.

Oben auf der Seite findest du die Bedienelemente, die du am meisten brauchst:

- **Chat**. Siehe [Einen Chat mit deinem Charakter starten](#start-a-chat-with-your-character).
- **Speichern**. Wenn nichts zu speichern ist, steht dort **Gespeichert**. Nach einer Änderung erscheint **Ungespeicherte Änderungen** mit einer Schaltfläche **Speichern**. Während des Speicherns steht dort **Wird hochgeladen…** (ein Avatar wird hochgeladen), **Embedding läuft…** (ein Lorebook wird der Karte hinzugefügt) oder **Wird gespeichert…**. Auch <kbd>Ctrl</kbd>+<kbd>S</kbd> (<kbd>Cmd</kbd>+<kbd>S</kbd> auf dem Mac) speichert. **Speichern** behält die Versionsnummer der Karte bei.
- **Version speichern**. Der Pfeil neben **Speichern** öffnet ein kurzes Menü mit **Speichern** und **Version speichern**. **Version speichern** zeigt die nächste Nummer an, etwa `Save version (v1.0 → v1.1)`. Es speichert deine Änderungen und erhöht die Versionsnummer um einen Schritt, auch wenn sich sonst nichts geändert hat. <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> (<kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>S</kbd> auf dem Mac) tut dasselbe. Der Pfeil ist sichtbar, solange der Schalter **Versionsverlauf** an ist.
- Das Menü **⋯** (**Weitere Aktionen**) mit:
  - **Zu Favoriten hinzufügen** (oder **Aus Favoriten entfernen**). Das funktioniert wie der Stern auf einer Karte in der Bibliothek: Die Änderung wird sofort gespeichert, zählt nicht als ungespeicherte Änderung und ändert die Kartenversion nicht.
  - **Professor Mari fragen**, das Professor Mari zu dieser Karte befragt.
  - **Exportieren**. Siehe [Charakterkarten importieren und exportieren](import-export.md).
  - **Aus Kartendatei aktualisieren…**. Siehe [Einen vorhandenen Charakter aktualisieren](import-export.md#update-a-character-you-already-have).
  - **Zu Personas verschieben** verschiebt diese Karte zu deinen Personas. Siehe [Eine Karte zwischen Characters und Personas verschieben](personas.md#move-a-card-between-characters-and-personas).
  - **Charakter als Persona importieren**, das diese Karte in eine neue Persona kopiert. Siehe [Personas](personas.md).
  - **Duplizieren** erstellt eine Kopie samt Sprites des Charakters und öffnet sie.
  - **Charakter löschen**.

Links stehen der Avatar (**Bild hinzufügen** und **Hochladen**), ein Feld für Titel oder Kommentar mit einer kurzen Kennzeichnung wie `Modern AU version`, eine Zeile mit Ersteller und Version, Tags und **Professor Mari fragen**. Daneben steht ein Vorschlag für das Feld, an dem du gerade arbeitest. Er ändert sich mit dem Feld: etwa **Hilf mir, das auszufüllen**, wenn es leer ist, oder **Das straffen**, wenn es lang ist.

Darunter listet **Auf dieser Karte** die Teile auf, die die Karte verwendet: immer **Karte** (mit **Beschreibung** und **Dialog & Begrüßungen**), **Charakter-Lorebook** und **Details**, dazu alle weiteren Teile mit Inhalt, etwa **Bilder**. Klick auf einen Eintrag, um dorthin zu springen. Die leeren Teile haben ein **+**, in dieser Reihenfolge: **Spieler-Einrichtung**, **Bilder**, **Farben**, **Stimme**, **Conversation-Profil**, **Roleplay-Werte**, **Game Mode** und **Erweitert**. Klick auf einen, um ihn zur Seite hinzuzufügen.

Während du unter **+ tag** ein Tag eingibst, erscheinen darunter passende Tags, die deine Bibliothek bereits verwendet. Klick auf eines (oder drück <kbd>↓</kbd> und <kbd>Enter</kbd>), um es in seiner vorhandenen Schreibweise hinzuzufügen. Unterscheidet sich dein eingegebenes Tag nur in der Groß- und Kleinschreibung von einem vorhandenen, übernimmt es dessen Schreibweise.

Auf einem Tablet oder in einem schmalen Fenster ist das Bild klein und steht neben Kommentar, Erstellerzeile und Tags. Darunter stehen **Zuschneiden**, **Generieren** und **Ersetzen**. Auf einem Handy sind **Zuschneiden**, **Generieren** und **Ersetzen** kleine Symbol-Schaltflächen unter dem Bild (zeig darauf oder halte sie gedrückt, um den Namen zu sehen). Im Menü **⋯** oben rechts findest du sie auch als **Bild zuschneiden**, **Bild generieren** und **Bild ersetzen**. Die Teile der Karte bilden eine seitlich scrollbare Schaltflächenreihe, die **+**-Teile eine zweite. So steht das erste Feld weit oben auf dem Bildschirm.

<a id="the-inspector-on-a-very-wide-window"></a>

### Der Inspektor in einem sehr breiten Fenster

In einem sehr breiten Fenster (ab etwa 2.560 Pixeln, bei geöffneter rechter Seitenleiste) behalten die Kartenfelder eine angenehm lesbare Breite. Daneben steht ein **Inspektor** mit vier Tabs:

- **Vorschau** zeigt, wie sich die Karte liest: die erste Nachricht als Chat-Nachricht, wobei `{{char}}` und `{{user}}` für deine aktive Persona ausgefüllt werden (mit den Pfeilen wechselst du durch die alternativen Begrüßungen), dann **Beschreibung**, **Persönlichkeit**, **Szenario** und **Aussehen**. **Chats mit diesem Charakter** listet deine letzten Chats mit ihm auf. **Daneben öffnen** öffnet einen davon in der [geteilten Ansicht](../home/tabs-and-drafts.md#split-view-two-pages-at-once) neben dem Editor.
- **Tokens** listet für jedes Prompt-Feld die geschätzte Token-Anzahl auf – dieselbe Schätzung wie unter dem jeweiligen Feld – sowie eine Gesamtsumme. Ein Chat beginnt mit einer Begrüßung, daher zählt für die Summe nur die längste.
- **Versionen** zeigt den Versionsverlauf der Karte, dieselbe Liste wie unter **Details**.
- **Lorebooks** listet die mit der Karte verknüpften Lorebooks mit **Öffnen** und **Daneben öffnen** sowie die Anzahl der Einträge im eingebetteten Lorebook auf. **Lorebooks verwalten** springt zum Abschnitt **Lorebook** der Karte.

Der Inspektor zeigt deine Eingaben, ob gespeichert oder nicht. **Panel ausblenden** schließt ihn, und der Editor wird in der Breite der anderen Editoren mittig ausgerichtet; **Panel anzeigen** holt ihn zurück. Marinara merkt sich die Auswahl für den Charakter- und den Persona-Editor. In kleineren Fenstern und auf beiden Seiten einer geteilten Ansicht gibt es keinen Inspektor; dort sieht der Editor aus wie bisher.

Nichts wird von selbst gespeichert. Verlässt du den Editor mit ungespeicherten Änderungen, fragt Marinara zuerst: **Speichern**, **Nicht speichern** oder **Weiter bearbeiten**. Wird die Seite vor dem Speichern neu geladen, bietet der Editor deine ungespeicherten Änderungen mit **Wiederherstellen** oder **Verwerfen** wieder an.

Teile mit eigener Anleitung:

| Teil | Anleitung |
| --- | --- |
| **Spielervorbereitung** | [Spielervorbereitung](interactive-onboarding.md) |
| **Conversation-Profil** | [Conversation-Mode-Profile](../conversation/profiles.md) |
| **Charakter-Lorebook** | [Lorebooks mit Charakteren und Personas verknüpfen](../lorebooks/linking-to-characters.md) |
| **Bilder** | [Charakter-Sprites](sprites.md) und [Galerien für Charaktere und Personas](galleries.md). Siehe unten [Bilder](#images). |
| **Farben** und **Roleplay-Werte** | [Charakterfarben und Roleplay-Werte](colors-and-stats.md) |

Die Abschnitte unten behandeln **Details**, **Karte**, **Bilder**, **Stimme** und **Erweitert**, dazu Avatare und den Versionsverlauf.

<a id="images"></a>

## Bilder

**Bilder** bündelt alles rund um das Aussehen eines Charakters auf Bildern. Über die Schaltflächen oben springst du zum jeweiligen Bereich:

- **Charakterbogen**: ein Referenzbild des Charakters. Klick auf **Verwalten**, um eines zu erstellen, hochzuladen oder auszuwählen, und aktiviere **Als Referenz für Illustrationen verwenden**, damit es bei der Bildgenerierung dem Avatar vorgezogen wird. Siehe [Charakterbogen](sprites.md#character-sheet).
- **Selfie instructions**: optionale Vorgaben für die Conversation-Selfies dieses Charakters, etwa zum Kamerastil oder zu Gesichtsausdrücken. Auch Noodle und Slurp können sie verwenden, wenn du das in ihren Einstellungen einschaltest. Siehe [Selfies](../conversation/selfies.md).
- **Sprites**: Gesichtsausdrücke, Ganzkörper-Sprites und Anruf-Clips. Siehe [Charakter-Sprites](sprites.md).
- **Galerie**: Bilder und Videos, die beim Charakter gespeichert sind. Siehe [Galerien für Charaktere und Personas](galleries.md).

**Bilder** einer Persona hat dieselben Bereiche, außer **Selfie-Anweisungen**.


<a id="metadata-tab"></a>
<a id="basics"></a>

## Details

**Details** enthält Angaben zu Identität und Organisation. Sie helfen dir, eine Karte zu sortieren, zu teilen und nachzuverfolgen. Die meisten gehen nicht an die KI.

- **Character ID**. Schreibgeschützt. Sie erscheint, sobald die Karte gespeichert ist. Mit **Copy** kopierst du sie.
- **Name**. Der angezeigte Name. In Prompts steht er als `{{char}}`, ein Platzhalter, den Marinara durch den Namen des Charakters ersetzt.
- **Andere Namen**. Spitznamen, vollständige Namen oder Titel, unter denen der Charakter auch bekannt ist, etwa `Clark Kent, Kal-El, Mr. Kent`. Trenn mehrere Namen mit Kommas und drück <kbd>Enter</kbd> oder klick auf **Hinzufügen**. In Roleplay-Chats können sie in der Namensfarbe erscheinen, und der Character Tracker verknüpft einen Charakter, den er unter einem dieser Namen verfolgt, mit der Karte. Siehe [Charakterfarben](colors-and-stats.md#the-three-colors).
- **Creator**. Wer die Karte erstellt hat – für die Namensnennung, wenn du sie teilst.
- **Version**. Die Versionsnummer der Karte, etwa `1.0`, die auch in exportierten Karten steht (Chub zeigt sie an). Eine neue Karte beginnt bei `1.0`. Du kannst jederzeit selbst eine Nummer eingeben. Ist **Versionsverlauf** an, steigt die Nummer nur dann um einen Schritt (1.0 → 1.1), wenn du oben im Editor **Version speichern** verwendest. **Speichern** behält die Nummer bei. Nichts anderes ändert sie: weder das Anlegen der Karte oder das Festlegen ihres ersten Bildes noch Änderungen aus dem Karteneditor eines Chats, Agenten, Professor Mari, Importe oder Exporte. Der Versionsverlauf behält frühere Versionen nur, solange dieser Schalter an ist. Ist der Schalter aus, bleibt die Nummer unverändert und **Version speichern** ist ausgeblendet.
- **Talkativeness**. Ein Schieberegler von 0 bis 100 Prozent. Er legt fest, wie oft dieser Charakter in Gruppenchats spricht. Der Standard sind 50 Prozent.
- **Tags**. Gib Tags (Schlagwörter) in das Feld zum Hinzufügen ein und drück <kbd>Enter</kbd> oder klick auf **Add**. Mehrere Tags trennst du mit Kommas. Das Feld schlägt Tags vor, die deine Bibliothek bereits nutzt, die meistgenutzten zuerst. Ein einzelnes Tag entfernst du über sein X, alle zusammen über **Alle entfernen**.
- **Notizen des Erstellers**. Private Notizen, die nie an die KI gehen.

**Beschreibung auf Felder aufteilen** ist eine Schaltfläche unter **Version**. Sie verschiebt gekennzeichneten Text (Persönlichkeit, Aussehen, Vorgeschichte, Szenario, Regeln, Beispieldialog) aus **Beschreibung** in eigene Felder. Zuerst siehst du eine kurze Zusammenfassung. Übernimmst du sie, wird die Karte gespeichert, und die unaufgeteilte Karte bleibt im Versionsverlauf erhalten. Die Schaltfläche ist inaktiv, solange **Beschreibung** leer ist.

Das Panel **Versionsverlauf** liegt ebenfalls hier. Siehe [Versionsverlauf](#version-history).


<a id="card-tab"></a>
<a id="personality--story"></a>
<a id="appearance"></a>
<a id="card"></a>

## Karte

**Karte** ist der zentrale Schreibbereich. **Beschreibung** und **Dialog & Begrüßungen** werden immer angezeigt. Die anderen Felder erscheinen zunächst als **+**-Schaltflächen in einer Reihe am Ende des Abschnitts **Karte**, unter dem letzten Feld: **+ Zusammenfassung**, **+ Persönlichkeit**, **+ Hintergrundgeschichte**, **+ Aussehen**, **+ Garderobe**, **+ Szenario**, **+ Öffentliche Zusammenfassung** und **+ Beispieldialog**. Enthält ein Feld bereits Text, wird es stattdessen als Feld angezeigt. Klick auf eine Schaltfläche, um das Feld hinzuzufügen. Jedes Feld zeigt eine geschätzte Token-Anzahl.

| Feld | Was du schreibst | Geht an die KI |
| --- | --- | --- |
| **Summary** | Ein kurzer Überblick für deine Bibliothek und die Kartenvorschau. | Nein |
| **Description** | Identität und Rolle des Charakters im Allgemeinen. | In jedem Prompt |
| **Personality** | Temperament, Sprechgewohnheiten, Verhaltensmuster. | Ja |
| **Backstory** | Vorgeschichte, Herkunft, wichtige Beziehungen. | Ja |
| **Appearance** | Aussehen, Kleidung, optische Details. Dient außerdem als Grundlage für einen KI-Avatar-Prompt. | Ja |
| **Scenario** | Der Standardrahmen für neue Chats mit diesem Charakter. | Ja |
| **Öffentliche Zusammenfassung** | Die Karte ohne ihre privaten Teile. | Nur dort, wo ein Makro oder eine Einstellung sie anfordert |

**Öffentliche Zusammenfassung** enthält das, was die anderen Charaktere über den Charakter sehen oder wissen könnten: Aussehen, Auftreten, Rolle, Ruf und Beziehungen, die kein Geheimnis sind. Lass Geheimnisse, innere Gedanken, private Vorgeschichte und Anweisungen zum Spielen des Charakters weg. Das Feld wird nie als Teil der Karte dieses Charakters gesendet. Ein Prompt liest es nur dort, wo du das Makro `{{publicFace}}` platzierst, oder `{{personaPublicFace}}` für deine Persona. Siehe [Prompt-Makros](../prompts/macros.md#identity-character-and-persona-macros). In einem Roleplay-Gruppenchat im Modus Individual sendet **Öffentliche Zusammenfassungen der anderen** es bei den Zügen der anderen Charaktere mit. Siehe [Weitere Einstellungen für Individual](../chats/group-chats.md#more-individual-settings). Ein Agent, dessen Quelle **Charaktere** oder **Persona** auf **Öffentliche Zusammenfassung** steht, liest es anstelle der Karte. Siehe [Weitere Einstellungen](../agents/custom-agents.md#other-settings). Ist **Öffentliche Zusammenfassungen senden** eingeschaltet, liest Impersonate in Roleplay es anstelle der Karte. Siehe [Die Impersonate-Einstellungen](../chats/guided-and-impersonate.md#the-impersonate-settings).

**Aussehen** hat zwei Tabs: **Prosa** und **Bild-Tags**. **Prosa** ist der eigentliche Aussehenstext. **Bild-Tags** enthält kurze Tags für Bild-Prompts, etwa ein LoRA-Triggerwort (ein Schlüsselwort, das einen eigenen Bildstil aktiviert). Wenn du Tags eingibst, wird **Für Bild-Prompts verwenden** angehakt. Ein Punkt auf dem Tab zeigt, dass sie verwendet werden. Solange das Kästchen angehakt ist und Tags eingetragen sind, nutzen Bild-Prompts diese genau wie geschrieben; die Prosa bleibt als Hintergrundinformation erhalten. Entferne das Häkchen, um die Tags zu behalten, ohne sie zu verwenden: Bild-Prompts greifen dann auf **Prosa** zurück. Auch der KI-Avatar-Prompt wird anhand der Tags ausgefüllt. Der Erzähler sieht immer den Text aus **Prosa**. **Bilder** verlinkt mit **Zu „Aussehen“** hierher. Der Tab hat einen eigenen Zauberstab. Siehe [Bild-Tags mit dem Zauberstab erstellen](#image-tags-from-the-wand).

Unter den Tags steht **Negative Tags** für Merkmale, mit denen der Charakter nie gezeichnet werden soll, etwa `bangs` für einen Charakter, dessen langes Haar immer wieder mit Pony dargestellt wird. Auch sie nutzen **Für Bild-Prompts verwenden**: Wenn du sie eingibst, wird die Option ebenfalls angehakt. Bleiben die Tags darüber leer, verwenden Bild-Prompts weiterhin **Prosa**, ergänzt um die negativen Tags. Wohin diese gelangen, hängt vom Bild ab:

- **NovelAI mit seinen Prompts pro Charakter**: in den eigenen Negativ-Prompt dieses Charakters, damit die anderen Charaktere ihren Pony behalten.
- **Nur dieser Charakter im Bild** (eine Illustration, ein Selfie, ein Avatar, ein Tracker-Porträt): in den Negativ-Prompt des Bildes.
- **Mehrere Charaktere bei einem anderen Bildmodell**: nicht in den gemeinsamen Negativ-Prompt, der alle betreffen würde. Der Illustrator hält diese Merkmale trotzdem aus dem Bild heraus.

Beim Illustrator richten sie sich nach **Aussehen aus der Karte anhängen**. Siehe [Illustrator](../media/illustrator-agent.md).

Der Abschnitt **Dialog & Begrüßungen** legt fest, wie ein Chat beginnt und wie der Charakter klingt:

- **Erste Nachricht**. Die Eröffnungsnachricht eines neuen Roleplay-Chats. Conversation- und Game-Chats beginnen ohne Begrüßung.
- **Alternative Begrüßungen**. Zusätzliche Eröffnungsnachrichten. In einem neuen Roleplay-Chat werden sie zu anderen Versionen (Swipes) der ersten Nachricht, sodass du zur gewünschten wechseln kannst. Mit den Steuerelementen nach oben und unten sortierst du sie um, mit dem X entfernst du eine. Die erste Nachricht ist Begrüßung #1, die erste Alternative also Begrüßung #2. Eine leere alternative Begrüßung wird beim Speichern entfernt.
- **Gruppenbegrüßungen**. Werden nur angezeigt, wenn eine Karte sie enthält (V3-Karten können das). Der Autor der Karte hat sie für Gruppenchats geschrieben. Du kannst sie bearbeiten oder entfernen. Sie bleiben auf der Karte und in ihren Exporten erhalten, aber neue Chats in Marinara beginnen mit der ersten Nachricht oder einer alternativen Begrüßung.
- **Beispieldialog**. Beispielwechsel, die die Stimme des Charakters vermitteln. Trenn die Wechsel mit `<START>` und verwende `{{user}}` und `{{char}}` als Platzhalter.

```text
<START>
{{user}}: Hello!
{{char}}: *waves excitedly* Hey there!
```

Begrüßungen und Beispielnachrichten können Bilder aus der Galerie des Charakters anzeigen. Siehe [Ein Galeriebild in Nachrichten und Begrüßungen wiederverwenden](galleries.md#reuse-a-gallery-image-in-messages-and-greetings). Zeigen Begrüßungen Bilder von anderen Websites, legt **Save images locally** (Bilder lokal speichern) eine Kopie in der Galerie ab. Siehe [Webbilder aus Begrüßungen speichern](galleries.md#save-web-images-from-greetings).

<a id="write-a-card-field-with-the-wand"></a>

### Ein Kartenfeld mit dem Zauberstab schreiben

Über **Zusammenfassung**, **Beschreibung**, **Persönlichkeit**, **Hintergrundgeschichte**, **Aussehen** (beide Tabs), **Szenario**, **Öffentliche Zusammenfassung**, **Beispieldialog**, **Erste Nachricht** und jeder **Alternative Begrüßung** sitzt eine Zauberstab-Schaltfläche, die nur ein Symbol zeigt. Ihr Tooltip nennt das Feld, das sie schreibt.

Bevor du anfängst: Richte eine funktionierende Textverbindung ein. Siehe [Verbindung zu einem KI-Anbieter herstellen](../connections/connecting-to-a-provider.md).

1. Schreib Ideen, die erhalten bleiben sollen, in das Feld, etwa `smart, scientist, handsome`, oder lass es leer.
2. Füll andere Kartenfelder aus, die die KI als Referenz nutzen soll. Du musst vorher nicht speichern.
3. Klick auf den Zauberstab des Felds. Marinara schreibt dieses Feld und nimmt deinen Text als Ausgangsdetails. Die Länge richtet sich danach, wie viel dein Text und die Karte hergeben. Hat das Feld ein Format, etwa Stichpunkte oder beschriftete Zeilen, oder fordert sein Text eines an, hält sich der Zauberstab daran.
4. Bearbeite das Ergebnis und klick dann auf **Speichern**. Um den früheren Text zurückzuholen, klick auf **Rückgängig** in der Meldung, die erscheint, wenn der Zauberstab fertig ist.

Einige Zauberstäbe schreiben etwas anderes:

| Feld | Was der Zauberstab schreibt |
| --- | --- |
| **Zusammenfassung** | Ein oder zwei Sätze aus dem Namen der Karte, **Beschreibung**, **Persönlichkeit**, **Hintergrundgeschichte** und **Szenario**. Sie ersetzen den Text im Feld. |
| **Beispieldialog** | Zwei oder drei kurze Beispieldialoge. |
| **Erste Nachricht** und **Alternative Begrüßung** | Eine Eröffnungsnachricht von ein bis drei Absätzen, die deine Antwort offenlässt. In einer leeren **Alternative Begrüßung** beginnt sie mit einer anderen Situation als deine übrigen Begrüßungen. |
| **Öffentliche Zusammenfassung** | Der Rest der Karte ohne die privaten Teile. |
| **Bild-Tags** unter **Aussehen** | Eine Zeile Bild-Tags. Siehe [Bild-Tags mit dem Zauberstab](#image-tags-from-the-wand). |

Der Zauberstab nutzt das Modell mit der Aufgabe **Agenten** unter **Verbindungen** oder, falls es keines gibt, das Modell für **Main**. Schlägt dieses Modell fehl, übernimmt das unter **Falls es fehlschlägt** festgelegte Modell.

Der Zauberstab ersetzt nur das gewählte Feld in deinem ungespeicherten Entwurf. Schlägt die Generierung fehl, bleibt dein Text erhalten. Bearbeitest du das Feld während des Wartens oder wechselst zu einer anderen Karte, überschreibt ein verspätetes Ergebnis deine Arbeit nicht. Auch **Rückgängig** lässt ein Feld in Ruhe, wenn du es nach dem Zauberstab geändert hast. Für den Zauberstab brauchst du Professor Mari nicht.

<a id="image-tags-from-the-wand"></a>

#### Bild-Tags mit dem Zauberstab

Der Zauberstab im Tab **Bild-Tags** unter **Aussehen** schreibt Tags aus der Aussehensbeschreibung der Karte, vor allem **Aussehen** selbst. Er aktiviert **Für Bild-Prompts verwenden**.

- Vorhandene Tags, die der Aussehenstext nicht erklärt, etwa LoRA-Triggerwörter, bleiben unverändert am Zeilenanfang.
- Danach folgen neue Tags: `1girl`, `1boy` oder `1other`, dann dauerhafte Merkmale von Körper, Haaren, Augen, Haut, Gesicht und Zeichnung. Ohne beibehaltene Tags beginnt die Zeile mit `1girl`, `1boy` oder `1other`.
- Neue Tags sind englisch, kleingeschrieben und kommagetrennt im Stil von Danbooru (einer Anime-Bildseite, deren Tags viele Modelle gelernt haben).
- Sie nutzen nur Merkmale der Karte. Kleidung, Mimik, Posen und Orte bleiben weg, da sie je nach Szene wechseln.

Die Tags stammen vom Modell, nicht aus einer Liste echter Danbooru-Tags. Daher kennt dein Bildmodell möglicherweise die Formulierung eines Tags nicht. Prüfe und bearbeite die Zeile vor dem Speichern.

## Einen Avatar hinzufügen

Ein Avatar ist das Bild, das im Chat und in deiner Bibliothek für den Charakter erscheint.

### Ein Bild hochladen

1. Klick auf **Hochladen** auf der Bildkachel oben links im Editor.
2. Wähl eine Bilddatei aus. Das neue Bild erscheint sofort.

Sobald ein Charakter einen Avatar hat, erscheint unter **Details** ein Werkzeug zum Zuschneiden. Damit kannst du das Bild innerhalb seines Kreises verschieben oder vergrößern oder den Avatar entfernen.

### Einen Avatar per KI generieren

Bevor du anfängst: Füg eine Verbindung zur Bildgenerierung hinzu. Die Schaltfläche für den KI-Avatar erscheint nur, wenn du eine hast. Siehe [Verbindung zu einem KI-Anbieter herstellen](../connections/connecting-to-a-provider.md).

1. Zeig mit der Maus auf die Avatar-Kachel und klick auf die Zauberstab-Schaltfläche. Das Fenster **Charakter-Avatar generieren** öffnet sich.
2. Wähl eine **Verbindung für Bildgenerierung**.
3. Prüfe oder bearbeite den **Avatar-Prompt**. Er startet mit den **Bild-Tags** unter **Aussehen**, wenn **Für Bild-Prompts verwenden** angehakt ist und sie ausgefüllt sind. Andernfalls nutzt er **Aussehen**, dann **Beschreibung**, dann **Persönlichkeit** – das erste Feld, das Text enthält.
4. Hat die Karte bereits einen Avatar, kannst du **Aktuellen Avatar als Referenz verwenden** ankreuzen. Hat die Karte einen [Charakterbogen](sprites.md#character-sheet), kannst du **Charakterbogen als Referenz verwenden** ankreuzen und den Prompt leer lassen.
5. Klick auf **Generate**. Für einen weiteren Versuch klick auf **Regenerate**.
6. Gefällt dir das Ergebnis, klick auf **Avatar verwenden**.

Die Bildgröße stammt aus der Leinwand **Porträts** unter **Bibliothek → Chat-Setups → Bildeinstellungen → Leinwände**. Standardmäßig sind das 1024 mal 1024. Ist **Prompts vor dem Senden prüfen** an, erscheint vor jeder Anfrage ein Prüfschritt für den Prompt.

## Stimme

**Stimme** legt fest, wie der Charakter klingt, wenn Text to Speech (Sprachausgabe) die Nachrichten des Charakters vorliest.

- **Stimme**. Die Stimme für diesen Charakter. Eine Änderung wird sofort gespeichert, ohne **Speichern**. Es ist dieselbe Einstellung wie in der Zeile dieses Charakters in den Einstellungen der Aufgabe **Stimme** unter **Verbindungen**. Lass das Feld leer, um die Standardstimme zu verwenden. Hat eine Karte mit passendem Namen eine Stimme – zum Beispiel, wenn diese Karte eine Kopie davon in einem alternativen Universum (AU) ist –, nennt das leere Feld diese Stimme, denn diese Karte verwendet sie ebenfalls.
- **Preview** (Vorschau). Spielt eine kurze Zeile mit dieser Stimme ab. Die Zeile nennt den Namen des Charakters oder, falls einer eingetragen ist, den **Phonetic name**.
- **Phonetic name**. Eine optionale Schreibweise, die nur die Aussprache korrigiert. Sie gehört zur Karte, klick also auf **Save**, um sie zu behalten.

Ist Text to Speech aus oder teilen sich alle Charaktere eine Stimme, ersetzt ein kurzer Hinweis das Feld **Stimme**. Bei einer gemeinsamen Stimme bietet der Hinweis **Eigene Stimme pro Charakter verwenden** an. **Einstellungen für Sprachausgabe öffnen** öffnet die Einstellungen der Aufgabe **Stimme** unter **Verbindungen**. Siehe [Text to Speech (TTS) einrichten](../media/tts-setup.md).

## Erweitert

**Erweitert** enthält Prompt-Einstellungen. Lass sie bei einem normalen Charakter leer. Sie gelten in Conversation, Roleplay und Game Mode. In Conversation und Game liefert das Preset nur den Modus-Prompt (seinen Conversation- oder Game-Prompt). Es schaltet die Anweisungen nach dem Verlauf oder den Tiefen-Prompt des Charakters nicht aus.

- **System-Prompt**. Charakterspezifische Anweisungen, die über den Charakterblock des aktiven Presets, den Conversation-Charakterkontext oder die Game-Charakterkarte hinzugefügt werden. Er ersetzt den Haupt-System-Prompt des Chats nicht, außer wie in SillyTavern: In einem Roleplay-Chat mit einem Charakter ersetzt ein System-Prompt mit `{{original}}` den **Main Prompt** des Presets. Dabei steht `{{original}}` für dessen Text.
- **Anweisungen nach dem Verlauf**. Text, der nach dem Chatverlauf steht, direkt bevor die KI schreibt, etwa „Stay in character“.
- **Tiefen-Prompt**. Text, der in den Chatverlauf eingefügt wird. **Tiefe** gibt an, wie viele Nachrichten zurück: 0 ist direkt nach der neuesten Nachricht. Der Standard ist 4. **Rolle** ist **System**, **Nutzer** oder **Assistent**, standardmäßig System. Steht **Nachbearbeitung der Nachrichten** auf **Nachrichten derselben Rolle zusammenführen** (Standard), wird ein System-Tiefen-Prompt innerhalb der Nachricht gesendet, nach der er landet – deiner oder der KI-Nachricht. Siehe [Blick in den Prompt](../chats/peek-prompt.md).

Der Abschnitt **Regex-Skripte** enthält Suchen-und-Ersetzen-Skripte für genau diesen einen Charakter. Siehe [Regex-Skripte](../extending/regex-scripts.md).

<a id="use-an-alternate-field-in-selected-chats"></a>

## Ein alternatives Feld in ausgewählten Chats verwenden

Ein alternatives Feld gibt demselben Charakter in ausgewählten Chats eine andere Beschreibung, ein anderes Aussehen, eine andere Vorgeschichte oder ein anderes Detail. Alle anderen Chats behalten das Original. Unter **Beschreibung**, **Persönlichkeit**, **Hintergrundgeschichte**, **Szenario**, **Öffentliche Zusammenfassung**, **Aussehen** und **Beispieldialog** steht jeweils **Alternatives Feld hinzufügen**. Bei einem noch nicht hinzugefügten Feld fehlt diese Schaltfläche: Klick zuerst auf seine **+**-Schaltfläche am Ende des Abschnitts **Karte** (zum Beispiel **+ Hintergrundgeschichte**).

1. Klick unter dem Feld, das du variieren möchtest, auf **Alternatives Feld hinzufügen**. Marinara kopiert den Text des Felds in eine neue Alternative.
2. Optional: Klick auf ihren Titel, etwa **Hintergrundgeschichte – Alternative 1**, und gib einen Namen wie `Young` ein. Namen dürfen bis zu 60 Zeichen lang sein. Lässt du den Namen leer, bleibt der nummerierte Titel.
3. Bearbeite die Alternative. Sie hat einen eigenen Zauberstab, der den Text und Namen der Alternative als Ausgangsdetails nimmt und das Originalfeld nicht ändert. Ohne Text und Namen schreibt er eine Version, die sich vom Original und deinen anderen Alternativen unterscheidet.
4. Öffne **Active in 0 chats** (in 0 Chats aktiv) und kreuz die Chats an, die sie verwenden sollen. Aufgelistet werden nur Chats, in denen dieser Charakter vorkommt.
5. Klick auf **Save**.

Du kannst auch direkt im Chat wählen. Öffne **Chat-Einstellungen** und klapp **Alternativen für Kartenfelder** auf. Dort stehen die Persona des Chats und jeder Charakter im Chat, der Alternativen hat, mit einem Menü pro Feld. Wähl **Original** oder eine Alternative über ihren Namen. Die Karte wird sofort gespeichert, und die Auswahl gilt ab der nächsten Antwort. Gibt es im Chat keine Alternativen, ist der Abschnitt ausgeblendet.

Regeln:

- Ein Chat kann pro Feld nur eine Alternative verwenden. Kreuzt du einen Chat in einer anderen Alternative an oder wählst du in den Chat-Einstellungen eine andere, wandert er dorthin.
- Ohne angekreuzte Chats bleibt die Alternative für später inaktiv.
- Eine leere Alternative leert das Feld in ihren Chats.
- Eine Alternative für **Aussehen** hat eigene Tabs für **Prosa** und **Bild-Tags** mit einem eigenen Feld **Negative Tags**. In ihren Chats ersetzen ihre Tags und negativen Tags die der Karte. Sind ihre Tags leer oder nicht angehakt, verwenden Bild-Prompts die Prosa der Alternative, nie die Tags der Karte. Eine neue Alternative kopiert auch die Tags der Karte. Ihr Tab **Bild-Tags** hat einen eigenen Zauberstab, der Prosa und Tags der Alternative liest.
- Chatspezifische Überschreibungen für Szenario und Bildaussehen haben weiterhin Vorrang.
- **Zusammenfassung** hat keine Alternativen. In früheren Versionen erstellte bleiben in der Karte und ihren Exporten erhalten, werden aber nicht verwendet.
- Verlässt der Charakter einen Chat, pausiert die Zuordnung und wird wieder aktiv, wenn du den Charakter erneut hinzufügst.
- Kartenexport, Import, Duplizieren und die Umwandlung zwischen Charakteren und Personas behalten den alternativen Text, entfernen aber die Häkchen bei den Chats. Backups des gesamten Profils behalten die Häkchen.

Zum Entfernen einer Alternative klick auf ihren Papierkorb, bestätige mit **Delete** (Löschen) und klick dann auf **Save**. Ihre Chats verwenden danach wieder das Originalfeld. Das Originalfeld wird mit einer Alternative nie gelöscht.

<a id="dress-a-character-with-the-wardrobe"></a>

## Einen Charakter mit der Garderobe einkleiden

Die **Garderobe** steht direkt unter **Aussehen** im Bereich **Karte**. Sie enthält Outfits, die das Aussehen ergänzen, und Verwandlungen, die es ersetzen. So kann ein Chat das Aussehen eines Charakters ändern, ohne die ganze Karte zu kopieren. Unter **Chat-Einstellungen → Garderobe** wählst du, was ein Charakter trägt. Siehe [Garderobe: Outfits und Verwandlungen](wardrobe.md).

<a id="version-history"></a>

## Versionsverlauf

Solange der Schalter **Versionsverlauf** an ist, fügt jedes Speichern, bei dem sich die Karte ändert, eine Momentaufnahme zu **Versionsverlauf** unter **Details** hinzu – sowohl mit **Speichern** als auch mit **Version speichern**. Bis dahin steht dort `Previous card states will appear here after the next edit.` Ein Zähler zeigt, wie viele Momentaufnahmen gespeichert sind. Beim Aktualisieren des Charakters aus einer neueren Karte wird immer zuerst eine Momentaufnahme gespeichert, auch wenn der Schalter aus ist. Siehe [Einen vorhandenen Charakter aktualisieren](import-export.md#update-a-character-you-already-have).

So vergleichst du eine gespeicherte Version mit deiner aktuellen Karte:

1. Öffne **Details**.
2. Klick unter **Version history** auf eine gespeicherte Version. Ein Vergleichsfenster stellt die Kartenfelder nebeneinander und markiert jedes geänderte Feld.

So kehrst du zu einer älteren Version zurück:

1. Öffne das Vergleichsfenster für diese Version oder klick in der Liste auf ihr Wiederherstellen-Symbol.
2. Klick auf **Restore this version** (diese Version wiederherstellen) und bestätige.

Marinara speichert zuerst deine aktuelle Karte im Versionsverlauf (außer sie entspricht dieser Version bereits), damit du später zurückwechseln kannst.

Weitere Steuerelemente im Panel:

- Das Stift-Symbol ändert die Kartenversionsnummer einer Momentaufnahme, ohne sie wiederherzustellen.
- Das Papierkorb-Symbol löscht eine Momentaufnahme. Deine aktuelle Karte ändert sich dabei nicht.
- **Reset** (Zurücksetzen) löscht alle gespeicherten Momentaufnahmen und setzt die Kartenversion auf 1.0. Marinara bittet dich um Bestätigung, und du kannst es nicht rückgängig machen. **Reset** ist inaktiv, solange du ungespeicherte Änderungen hast.

## Von Agenten vorgeschlagene Kartenänderungen prüfen

In einem Roleplay-Chat kann ein optionaler Agent anhand der Szene kleine Änderungen an Kartenfeldern vorschlagen. Dann öffnet sich das Fenster **Änderungen an der Charakterkarte prüfen** (Kartenänderungen prüfen), und du entscheidest, was du behältst. Für jede vorgeschlagene Änderung gilt:

- **Freigeben** übernimmt sie und fügt einen Eintrag im Versionsverlauf hinzu. Die Versionsnummer bleibt unverändert.
- **Regenerate** lässt den Agenten einen neuen Versuch machen.
- **Reject** verwirft sie.

Hat sich der Text seit dem Vorschlag geändert, warnt dich die App, bevor sie dich die Änderung erzwingen lässt. Wie du diese Agenten ein- oder ausschaltest, steht unter [Agenten: KI-Helfer für deine Chats](../agents/agents-overview.md).

## Wenn es nicht funktioniert hat

- **Der Zauberstab tut nichts oder schlägt fehl.** Prüf, ob du eine funktionierende Textverbindung hast. Dein Entwurf wird bei einem Fehler nie überschrieben.
- **Keine Schaltfläche für den KI-Avatar.** Füg zuerst eine Verbindung zur Bildgenerierung hinzu.
- **Professor Mari lässt sich nicht löschen.** Sie ist ein eingebauter Charakter, den Marinara bei jedem Start zurücksetzt. Siehe [Professor Mari, deine Assistentin in der App](../home/professor-mari.md).

## Verwandte Anleitungen

- [Garderobe: Outfits und Verwandlungen](wardrobe.md)
- [Personas](personas.md)
- [Charakterkarten importieren und exportieren](import-export.md)
- [Die Charakter-Bibliothek organisieren](library-organization.md)
