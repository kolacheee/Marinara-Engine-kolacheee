# Text to Speech (TTS) einrichten

Text to Speech (TTS) liest Chat-Nachrichten und Spielerzählungen laut vor. In dieser Anleitung erfährst du, wie du es einschaltest, einen Sprachdienst und Stimmen wählst, die automatische Wiedergabe einrichtest und die Steuerung an einzelnen Nachrichten nutzt.

## Schnellstart

1. Öffne **Bibliothek → Verbindungen** und klick auf **Neue Verbindung**.
2. Klick auf den Tab **Stimme**, wähle einen Dienst und füge deinen Key in **API-Schlüssel** ein. Klick auf **Verbinden**.
3. Hake unter **Found in … — use it for:** die Option **Voice** an und klick auf **Done** (Fertig). Ein Voice-Modell zu wählen, schaltet die Sprachausgabe ein.
4. Klick unter **Hauptmodell** auf **Aufgaben ›**. Klick auf das Schieberegler-Symbol am Ende der Zeile **Stimme**, um **Voice settings** zu öffnen, und dann auf **Vorschau**, um eine Hörprobe abzuspielen. Klick in einem Chat unter einer Nachricht auf **Sprechen**. Halte auf einem Handy oder Tablet die Nachricht gedrückt und tippe auf **Sprechen**.

## Text to Speech einschalten

Ein Modell für die Aufgabe **Voice** zu wählen, schaltet die Sprachausgabe ein. Dadurch wird noch nichts von selbst vorgelesen. Auf jeder Nachricht erscheint die Schaltfläche **Speak**, und die Optionen für **Auto-play** werden sichtbar. Du wählst weiterhin, was wann vorgelesen wird.

1. Öffne **Bibliothek → Verbindungen** und klick unter **Hauptmodell** auf **Aufgaben ›**. Klick auf der Seite **Aufgaben** auf **Stimme (Text to Speech)**. Das Fenster **Modell für Stimme (Text to Speech)** öffnet sich.
2. Wähle ein Sprachmodell aus einer deiner Verbindungen oder eine Sprach-Engine auf diesem Gerät wie **Lokales PocketTTS**. Die Aufgabe **Stimme (Text to Speech)** zeigt deine Auswahl.
3. Noch keine Sprachverbindung? Klick unten im Fenster auf **Neue Verbindung** oder auf der Seite Verbindungen auf **Neue Verbindung** und öffne den Tab **Stimme**.
4. Um Text to Speech auszuschalten, klick erneut auf **Stimme (Text to Speech)** und wähle **Turn voice off**. Solange es aus ist, wird nichts vorgelesen.

Um **Voice settings** zu öffnen, klick auf der Seite **Aufgaben** auf das Schieberegler-Symbol am Ende der Zeile **Stimme**. Für eine Sprach-Engine auf diesem Gerät wie **Lokales PocketTTS** kannst du auch **Bibliothek → Verbindungen** öffnen, unter **Auf diesem Gerät** darauf klicken und dann auf **Einstellungen öffnen**.

Ein Sprachdienst ist der Dienst, der das Audio erzeugt. Marinara unterstützt diese:

- **OpenAI-compatible**: OpenAI oder jeder Server, der das TTS-Format von OpenAI nachbildet. Das ist der Standard.
- **ElevenLabs**: der Sprachdienst von ElevenLabs.
- **PocketTTS**: ein kostenloser Sprachserver, den du auf deinem eigenen Rechner betreibst.
- **xAI Voice**: der Sprachdienst von xAI.

Marinara speichert für jeden Sprachdienst ein eigenes Profil: Key, Adresse, Modell, Stimmen und Parameter. Wechselst du den Dienst, kehrt dessen frühere Einrichtung zurück. Ein Dienst, den du noch nicht eingerichtet hast, startet mit Standardwerten.

Anfragen laufen über Marinaras eigenen Server. Dein API-Key wird verschlüsselt auf dem Server gespeichert. Nach dem Speichern zeigt das Feld nur maskierte Punkte, und der echte Key geht nie an deinen Browser zurück.

<a id="use-a-voice-model-from-a-connection"></a>

### Ein Sprachmodell aus einer Verbindung verwenden

Hast du bereits eine **Audio**-Verbindung hinzugefügt (siehe [Unterstützte KI-Anbieter](../connections/providers-reference.md#audio)), musst du ihre Daten nicht noch einmal eintragen. Ihre Sprachmodelle erscheinen in der Auswahl **Stimme (Text to Speech)**.

1. Klick auf dem Tab **Aufgaben** auf **Voice** und wähl das Modell.
2. Klick auf das Schieberegler-Symbol am Ende der Zeile **Stimme**, um **Voice settings** zu öffnen. Wähle deine Stimmen und die übrigen Einstellungen.

Marinara verwendet dann Adresse, Key, Modell und **Anfrage-Zeitlimit (Sekunden)** dieser Verbindung, deshalb zeigen die Spracheinstellungen diese Felder nicht. Der Key bleibt in der Verbindung. Er wird weder in die Spracheinstellungen kopiert noch an deinen Browser geschickt. Änderungen an der Verbindung, etwa ein neuer Key, gelten sofort.

Stimmen, Tempo und die übrigen Spracheinstellungen werden für jede Verbindung getrennt gespeichert. Zwei Verbindungen derselben Art teilen sie nie. Deine Einstellungen für die vier regulären Sprachdienste bleiben, wie sie waren.

Wird die gewählte Verbindung gelöscht oder lässt sie sich nicht verwenden, zeigt die Zeile **Die Verbindung für die Sprachausgabe fehlt**, und es wird nichts gesprochen, bis du ein anderes Sprachmodell wählst. Marinara wechselt nie von selbst.

## Adresse, Key und Modell festlegen

Das Fenster **Neue Verbindung** fragt nur nach dem Key oder der Adresse. Um sie später zu ändern, klick unter **Verbindungen** bei der Verbindung auf **⋯** und dann auf **Verbindung bearbeiten**. Überspring diesen Abschnitt, wenn du eine Audio-Verbindung gewählt hast. Die Verbindung liefert diese Angaben.

1. Prüf **Adresse**. Jeder Dienst trägt einen Standard ein (Tabelle unten). Ändere ihn nur für einen Proxy oder einen Server, den du selbst betreibst. Bei **OpenAI-kompatibel** kann die Adresse die `/v1`-Adresse des Servers oder seine vollständige Sprach-URL sein, die auf `/audio/speech` endet.
2. Füge deinen Key in **API key** ein. Soll ein vorhandener Key bleiben, lass die maskierten Punkte stehen. Zum Entfernen leerst du das Feld.
3. Wähle das Modell oder tipp eine andere Modell-ID ein, die dein Dienst unterstützt.

| Sprachdienst | Standardadresse | Standardmodell | Standardstimme |
| --- | --- | --- | --- |
| OpenAI-compatible | `https://api.openai.com/v1` | `tts-1` | `alloy` |
| ElevenLabs | `https://api.elevenlabs.io` | `eleven_multilingual_v2` | keine, du musst eine wählen |
| PocketTTS | `http://localhost:8000` | `pocket-tts` | `alba` |
| xAI Voice | `https://api.x.ai/v1` | `grok-tts` | `eve` |

Bei **ElevenLabs** lädt die Modellliste die Sprachmodelle, die dein Konto nutzen kann. Wähle ein normales Sprachmodell. Modell-IDs mit `ttv` sind Voice-Design-Modelle, die keinen Text vorlesen können. Wählst du eines davon, scheitert die Wiedergabe mit einer Fehlermeldung, die dich auffordert, ein Sprachmodell zu verwenden.

### PocketTTS

PocketTTS ist nicht in Marinara eingebaut. Installiere [den offiziellen PocketTTS-Server](https://github.com/kyutai-labs/pocket-tts) separat und starte ihn mit `uvx pocket-tts serve`. Marinara lädt ihn weder herunter, noch verwaltet es ihn. Der offizielle Server verwendet `http://localhost:8000`. Lass **Adresse** auf diesem Wert, sofern du Host oder Port nicht geändert hast. Marinara erkennt die offizielle Multipart-API `/tts`. Eigene URLs für den [OpenAI-kompatiblen PocketTTS-Wrapper](https://github.com/teddybear082/pocket-tts-openai_streaming_server) funktionieren weiterhin.

<a id="your-own-speech-server"></a>

### Dein eigener Sprachserver

Verwende **Eigener Sprachserver** für einen selbst betriebenen Sprachserver, der das Sprachformat von OpenAI akzeptiert, etwa Kokoro oder AllTalk. Marinara installiert oder startet ihn nicht.

1. Öffne **Bibliothek → Verbindungen** und klick auf **Neue Verbindung**.
2. Klick bei den Typfiltern auf **Stimme** und dann auf **Eigener Sprachserver**. Er trägt das Tag **Selbst gehostet**.
3. Gib die Adresse unter **Serveradresse** ein. Das kann die `/v1`-Adresse des Servers sein, etwa `http://localhost:8880/v1`, oder seine vollständige Sprach-URL, die auf `/audio/speech` endet.
4. Braucht der Server einen Schlüssel, füge ihn unter **API-Schlüssel (optional)** ein. Klick auf **Verbinden**.
5. Hake unter **In … gefunden – verwenden für:** die Option **Stimme** an und klick auf **Fertig**.

Eine Adresse, die auf `/audio/speech` endet, wird für die Sprachausgabe genau so verwendet, wie du sie eingegeben hast. Bei allen anderen Adressen wird `/audio/speech` an den Pfad angehängt. Ein Abfragezusatz wie `?api-version=2` bleibt bei jeder Anfrage erhalten. Stimmenliste und Modellliste kommen vom selben Server.

Wenn es nicht funktioniert hat: Die Fehlermeldung „TTS provider unreachable“ bedeutet, dass Marinara den Server nicht erreichen konnte. Prüf, ob der Server läuft und **Serveradresse** den richtigen Host und Port enthält.

<a id="request-timeout"></a>

### Zeitlimit für Anfragen

Marinara wartet bis zu 60 Sekunden auf jede gesprochene Zeile. Ein Sprachserver auf deinem eigenen Rechner, vor allem auf einem Laptop, kann für eine lange Zeile länger brauchen. Erhöhe dann **Anfrage-Zeitlimit (Sekunden)** unter **Mehr** in **Voice settings** (klick auf der Seite **Aufgaben** auf das Schieberegler-Symbol am Ende der Zeile **Stimme**). Möglich sind 10 bis 3.600 Sekunden.

Eine Audio-Verbindung hat ein eigenes Feld **Anfrage-Zeitlimit (Sekunden)** unter **Standardstimme**, sowohl im Fenster **Modell bearbeiten** ihres Modells als auch in **Voice settings**. Chats, die über eine Audio-Verbindung sprechen, auch über eine, die für die Aufgabe **Stimme (Text to Speech)** gewählt ist, nutzen dieses Limit. Das Limit in **Voice settings** gilt für Sprachausgabe mit diesen Einstellungen, einschließlich **Vorschau**. Dauert eine Zeile zu lange, nennt die Fehlermeldung, wie viele Sekunden Marinara gewartet hat und welche Einstellung du erhöhen solltest.

## Stimmen wählen

Alle Sprechenden nutzen **Shared voice**, bis du einem Charakter oder einer Persona eine eigene Stimme gibst. Der Bereich **Who speaks** in **Voice settings** enthält beide Optionen.

### One voice for all

Wähle die Stimme in **Shared voice**. Um die echte Stimmenliste deines Dienstes zu laden, klick auf **Refresh voices from provider** (Stimmen vom Anbieter neu laden, das Symbol mit dem Kreispfeil). Bevor du verbunden bist, zeigt die App eine kurze eingebaute Liste, damit das Feld nicht leer bleibt. Ein Fehler des Dienstes wird angezeigt, statt die Ersatzliste als geglücktes Neuladen auszugeben.

Der offizielle PocketTTS-Server hat keinen Endpunkt für eine Stimmenliste. Marinara zeigt deshalb seine eingebauten Stimmen und daneben ein Textfeld für einen anderen eingebauten Namen oder eine unterstützte Stimmen-URL. Kompatible Wrapper-Server können eine eigene Liste liefern und eigene IDs oder Pfade annehmen.

Bei **ElevenLabs** musst du eine Stimme wählen. Marinara lädt die gesamte Bibliothek der Verbindung: persönliche, Workspace-, gespeicherte und Standardstimmen. Die Auswahl hat ein Suchfeld und zeigt, wie viele Stimmen geladen sind. Sie startet auf „Select an ElevenLabs voice“, und die Wiedergabe bleibt gesperrt, bis du eine echte Stimme wählst.

### Selected per character or persona

1. Klick in **Character and persona voices** auf **Add voice**.
2. Wähle in der linken Liste einen Charakter oder eine Persona und in der rechten Liste eine Stimme.
3. Wiederhol das für jeden weiteren Eintrag.

Die Stimme eines Charakters kannst du auch im **Character Editor** im Abschnitt **Stimme** festlegen. Diese Einstellung ändert denselben Eintrag wie **Voice settings**. Solange die Charaktere eine Stimme teilen, steht im Abschnitt **All characters share one voice right now.** Klick auf **Use a voice per character**, um umzuschalten, und wähl dann eine Stimme. Über **Open Text to Speech settings** öffnest du **Voice settings**. **Refresh** (Aktualisieren) in **Character and persona voices** lädt die Stimmenliste neu. Leg deine Charaktere zuerst an. Gibt es noch keine, weist die App dich darauf hin, vor dem Zuweisen von Stimmen einen Charakter oder eine Persona hinzuzufügen.

Ein Charakter ohne eigene Stimme verwendet die Stimme einer Karte mit passendem Namen, etwa die des Originals einer AU-Kopie. Andernfalls nutzt er die gemeinsame Stimme. Siehe [Charaktere anlegen und bearbeiten](../characters/creating-and-editing-characters.md).

Eine Zeile, die mit dem Namen eines Charakters im Chat oder deiner Persona und einem Doppelpunkt beginnt, etwa `Lilya: I was hoping you'd stop by!`, wird mit der Stimme dieses Charakters vorgelesen; Name und Doppelpunkt werden nicht vorgelesen. Der **Anzeigename** eines Charakters funktioniert genauso.

### Erzählerstimme

Erzählung ist Text, den kein einzelner Charakter spricht, etwa eine Szenenbeschreibung oder die Zeilen eines Game Masters.

1. Schalte in **Narrator voice** (Erzählerstimme) die Option **Use separate narrator voice** (eigene Erzählerstimme verwenden) ein.
2. Lass **Erzählerquelle** auf **Wie Charakterstimmen** oder wähle ein anderes Sprachmodell für den Erzähltext.
3. Wähle eine Stimme.

Marinara verwendet die Erzählerstimme, wenn der Sprecher einer Zeile Narrator, GM, Game Master oder System ist, in Nachrichten in Roleplay und Conversation, für den Erzähltext, den **Roleplay speaker extractor** (Sprechererkennung in Roleplay) vom Dialog trennt, sowie bei Erzählung im Game Mode ohne benannten Sprecher. Bei ElevenLabs wählst du hier eine Erzählerstimme. Lässt du das Feld leer, greift die Erzählung nur dann auf eine Ersatzstimme zurück, wenn eine globale Stimme gesetzt ist.

**Erzählerquelle** listet die Sprachmodelle deiner Audio-Verbindungen und die Sprachdienste auf, die die Auswahl **Stimme (Text to Speech)** als **Dieses Gerät** kennzeichnet, etwa **Lokales PocketTTS** und, sobald ein integriertes Sprachmodell heruntergeladen ist, **Built-in model (TTS)**. Der Erzähltext wird dann über diese Quelle mit der darunter gewählten Stimme vorgelesen, während Charaktere und Personas das Hauptsprachmodell behalten. So kann etwa das integrierte Modell den Erzähltext kostenlos vorlesen, während ElevenLabs die Dialoge liest. Lässt du die Stimme leer, nutzt die Erzählung die Standardstimme dieser Quelle. ElevenLabs hat keine eigene; wähle deshalb für ElevenLabs hier eine Stimme oder setze **Standardstimme** bei seinem Modell. Ohne eine solche Stimme fällt die Erzählung auf das Modell der Charakterstimmen zurück.

Wird die Verbindung gelöscht oder die Quelle nicht mehr angeboten, etwa nach dem Entfernen des integrierten Modells, fällt die Erzählung auf das Modell der Charakterstimmen und die Erzählerstimme zurück. **Voice settings** weist unter **Erzählerquelle** darauf hin, bis du eine andere Quelle wählst.

<a id="random-npc-voices-game-mode-only"></a>

### Zufällige NPC-Stimmen (nur im Game Mode)

Diese Einstellung gibt Nebencharakteren, die der Game Mode mitführt, Stimmen aus einem gemeinsamen Pool. In Roleplay und Conversation hat das keine Wirkung.

1. Schalte in **Random NPC voices** (zufällige NPC-Stimmen) die Option **Use default voices for random NPCs** (Standardstimmen für zufällige NPCs verwenden) ein.
2. Setz Häkchen bei Stimmen in **Male NPC defaults** und **Female NPC defaults**.

Ein mitgeführter NPC (Nicht-Spieler-Charakter) ohne eigene Stimme bekommt eine feste Zuteilung aus dem passenden Pool und behält sie für die Sitzung. Ein NPC mit zugewiesener Stimme behält diese Stimme. NPCs mit unklarem Geschlecht wählen aus beiden Pools. Findet die App keine als männlich oder weiblich gekennzeichneten Stimmen, nutzt jeder Pool die vollständige Liste.

Um die Stimme eines einzelnen NPCs selbst zu wählen, nutze seine Zeile im Adventure Journal. Siehe [NPC-Stimmen](../game/party-and-npcs.md#npc-voices).

## Audioformat und Tempo

**Audio format** (Audioformat) ist **MP3** (Standard) oder **WAV**. Nimm WAV für lokale Server, die kein MP3 erzeugen können. Bei ElevenLabs ist das Steuerelement ausgeblendet, dort läuft immer MP3. Bei xAI Voice erscheint es, bleibt aber wirkungslos, weil xAI immer MP3 liefert.

Der Bereich des Schiebereglers **Speed** (Tempo) hängt vom Sprachdienst ab:

| Sprachdienst | Bereich |
| --- | --- |
| OpenAI-compatible | 0,25- bis 4,0-fach |
| PocketTTS | 0,25 bis 4,0 bei kompatiblen Wrappern. Der offizielle Server steuert das Tempo selbst. |
| ElevenLabs | 0,7- bis 1,2-fach. Modelle von Eleven v3 und v4 haben keine Geschwindigkeitseinstellung, deshalb ist der Regler ausgeschaltet. |
| xAI Voice | 0,7- bis 1,5-fach |

Ein gespeichertes Tempo außerhalb des Bereichs wird auf den nächstliegenden erlaubten Wert begrenzt. Bei ElevenLabs gibt es zwei weitere Steuerelemente: **Language** (Sprache) erzwingt eine Sprache oder bleibt auf **Auto detect**, und **Stability** (Stabilität) reicht von ausdrucksstärker bis gleichmäßiger.

## Auto-play

Jeder Schalter unter **Automatisch abspielen** liest eine bestimmte Art neuer Nachricht vor, sobald ihre Generierung abgeschlossen ist. Alle setzen ein Modell für die Aufgabe **Stimme (Text to Speech)** voraus. Alle starten ausgeschaltet.

- **Roleplay messages**: neue Antworten in Roleplay.
- **Conversation messages**: neue Antworten in Conversation.
- **Game narration**: neue Erzähl- und Kampfzeilen im Game Mode.
- **Progressive playback**: startet bei einer Antwort aus mehreren Zeilen sofort die erste Zeile, statt auf die ganze Antwort zu warten.
- **Only read dialogues**: liest nur zitierte oder markierte Sprechzeilen und überspringt reine Erzählung.

Die automatische Wiedergabe greift genau einmal, bei der neuesten Antwort, sobald sie fertig ist. Alte Nachrichten liest sie nicht erneut vor, wenn du einen Chat wieder öffnest oder scrollst.

In Roleplay beginnt die Vorbereitung der Sprachausgabe, sobald die Hauptantwort gespeichert ist. Schreibt ein aktivierter Agent wie Prose Guardian die Antwort um, wartet Marinara auf den endgültigen Text.

### Sound-Cues in Roleplay

Wenn die automatische Wiedergabe oder **Sprechen** eine Roleplay-Antwort vorliest, wird jeder Effekt aus **Sound-Cues** dort abgespielt, wo der Charakter ihn geschrieben hat, zwischen zwei gesprochenen Zeilen. Eine Zeile mit einem Effekt in der Mitte wird in zwei Teilen vorgelesen, mit dem Effekt dazwischen. Die nächste Zeile wartet nicht, bis der Effekt zu Ende ist.

- Wird ein Sound noch erzeugt, wartet das Vorlesen bis zu 20 Sekunden auf ihn. Schlägt die Generierung des Sounds fehl, geht das Vorlesen ohne ihn weiter.
- Ist **Nur Dialoge vorlesen** an, wird ein Effekt aus nicht vorgelesenem Erzähltext vor der nächsten gesprochenen Zeile abgespielt.
- Bei älteren Antworten wurde nicht gespeichert, an welche Stelle ihre Sounds gehören. Deshalb liest **Speak** diese Antworten ohne Sounds vor.

Wird die Antwort nicht vorgelesen, spielt jeder Effekt ab, sobald er fertig ist.

<a id="whispers-to-your-persona"></a>

### Geflüster an deine Persona

Liest Auto-play oder **Speak** eine Roleplay-Antwort vor, wird [Geflüster](../roleplay/commands.md#whispers-and-secrets) an deine Persona dort vorgelesen, wo der Charakter es geschrieben hat, und zwar mit der Stimme des Charakters, der die Antwort geschickt hat. Auch eine Antwort, die nur aus Geflüster an deine Persona besteht, wird vorgelesen.

- Die Stimme bekommt die Anweisung zu flüstern. Wie das klingt, hängt vom Sprachmodell ab, und manche Modelle ignorieren die Anweisung.
- Ist **Only read dialogues** eingeschaltet, wird Geflüster ohne Anführungszeichen vollständig vorgelesen.
- **Roleplay speaker extractor** bekommt das Geflüster nicht. In **Voice script & takes** (Sprechtext und Aufnahmen) hat es trotzdem eine eigene Zeile, die du dort bearbeiten kannst.
- Geflüster an einen Charakter wird nie vorgelesen, auch nicht, wenn du **Reveal a secret** (ein Geheimnis aufdecken) gewählt hast.

### Textfilter und Emotionsanweisungen

Diese Filter gelten für die manuelle und die automatische Wiedergabe, einschließlich Game-Erzählung und Sprechererkennung in Roleplay. Codeblöcke, Emojis und Sticker werden standardmäßig übersprungen. Die anderen beiden Filter sind anfangs aus.

- **Skip text inside HTML and custom tags** (Text in HTML- und eigenen Tags überspringen): entfernt den eingeschlossenen Text, etwa einen verborgenen Block `<simulation>...</simulation>`. Sprecher-Tags für die Stimmenwahl bleiben erhalten.
- **Skip fenced code blocks** (abgegrenzte Codeblöcke überspringen).
- **Skip text inside square brackets** (Text in eckigen Klammern überspringen).
- **Skip emojis and stickers**: lässt Emojis, Emoji-Codes wie `:wave:` und Sticker aus. Eine Nachricht nur mit Emojis oder Stickern wird nicht vorgelesen.

Schalte **Roleplay speaker extractor** (Sprechererkennung in Roleplay) ein, damit **Enable emotion indicators** (Emotionshinweise aktivieren) erscheint. Damit kommen Sprechanweisungen hinzu, ohne dass sich der Wortlaut der Dialoge ändert. Sind die Emotionshinweise eingeschaltet, geht Text in eckigen Klammern an den Sprachdienst, auch wenn **Skip text inside square brackets** eingeschaltet ist. Das kann auch Notizen einschließen. Sollen Notizen in Klammern nicht vorgelesen werden, schalte die Emotionshinweise aus und lass das Überspringen eingeschaltet. Anweisungen wie `[Low, steady voice, restrained urgency]` bleiben vollständig, wenn eine lange Zeile aufgeteilt wird. Bekannte Sprecher- und Szenenmarkierungen werden weiterhin entfernt. Das Sprachmodell entscheidet, wie es jede Anweisung umsetzt. Ist für die Aufgabe **Stimme (Text to Speech)** ein Modell gewählt und sind **Game narration** und die Emotionshinweise eingeschaltet, können auch Szenen-, Party- und Kampfdialoge im Game Mode Anweisungen enthalten.

## Eine einzelne Nachricht vorlesen

Sobald für die Aufgabe **Stimme** ein Modell gewählt ist, erscheint in der Werkzeugleiste unter jeder Charakter- oder Erzählernachricht eine Schaltfläche **Sprechen** (ein Lautsprechersymbol). Halte auf einem Handy oder Tablet die Nachricht gedrückt und tippe in den eingeblendeten Aktionen auf **Sprechen**.

- Klick auf **Speak**, um die Nachricht vorzulesen. Während das Audio geladen wird, zeigt die Schaltfläche einen Ladezustand.
- Ist **Sprechererkennung in Roleplay** an, fragt **Sprechen** bei einer Roleplay-Antwort zuerst die Sprechererkennung, wer welche Zeile spricht, sofern die automatische Wiedergabe das noch nicht getan hat. Das ist eine zusätzliche Anfrage; während der Wartezeit zeigt die Schaltfläche den Ladezustand.
- Ein erneuter Klick während der Wiedergabe stoppt sie. Der Tooltip lautet dann **Stop speaking**.
- Eine Nachricht ohne lesbaren Text, etwa nur mit einem Bild oder nur mit Emojis und Stickern bei eingeschaltetem **Skip emojis and stickers**, zeigt **No dialogue to speak** und bleibt deaktiviert. Bei eingeschaltetem **Sprechererkennung in Roleplay** bleibt **Speak** für eine Roleplay-Antwort nur mit Emojis oder Stickern aktiviert, liest aber nichts vor.

Während eine Nachricht gesprochen wird, erscheinen die Schaltflächen **Pause speaking**, **Resume speaking** und **Restart speaking**. Die Schaltfläche mit dem Lautsprechersymbol öffnet den Regler **Line volume** (Zeilenlautstärke) von 0 bis 100 Prozent (Standard 50). Er ist unabhängig vom Mischpult im Game Mode und von der Anruflautstärke in Conversation.

Hat es nicht funktioniert, sieh unter [Fehlerbehebung](#troubleshooting) nach.

## Zwischengespeicherte Clips

Marinara legt generiertes Audio in deinem Browser ab, damit dieselbe Zeile nicht zweimal generiert wird. Der Abschnitt **Cached clips** (zwischengespeicherte Clips) in **Voice settings** zeigt Anzahl und Gesamtgröße in Echtzeit. Klick auf **Export cached TTS clips** (zwischengespeicherte TTS-Clips exportieren, das Download-Symbol), um alle zwischengespeicherten Clips als einzelne Audiodateien zu sichern. Der Cache entfernt seine ältesten Clips von selbst. Eine Schaltfläche zum Leeren gibt es in der App nicht. Lösch deine Browserdaten, um ihn zu leeren.

## TTS in den einzelnen Chat-Modi

- **Roleplay** nutzt den Schalter **Roleplay messages** und die **Speak**-Steuerung. Siehe [Roleplay Mode: Erste Schritte](../roleplay/getting-started.md).
- **Conversation** nutzt den Schalter **Conversation messages** und dieselbe Steuerung. Audioanrufe sind in [Audio- und Videoanrufe in Conversation](../conversation/calls.md) beschrieben.
- **Game Mode** nutzt den Schalter **Game narration**. Sein Mischpult hat einen Kanal **TTS** neben **Master**, **Music**, **Sound Effects** und **Ambient**. Er regelt die Lautstärke des gesprochenen Spiel-Audios und startet bei 100 Prozent. Siehe [Die Bedienelemente des Spiels](../game/getting-started.md#the-games-controls).

### Phonetic name (Aussprache in Anrufen)

Spricht die Stimme einen Charakter- oder Persona-Namen falsch aus, füge einen **Phonetic name** (phonetischer Name) hinzu und tipp ein, wie er klingen soll. Im **Character Editor** liegt das Feld im Abschnitt **Stimme**. Im **Persona Editor** steht es bei den Basisangaben. Der phonetische Name wird nur bei Audio- und Videoanrufen in Conversation verwendet. **Speak**, die automatische Wiedergabe und die Erzählung im Game Mode ignorieren es.

<a id="troubleshooting"></a>

## Fehlerbehebung

- **Nichts wird gesprochen**: Prüf, ob die Aufgabe **Stimme (Text to Speech)** im Tab **Aufgaben** nicht auf **Aus** steht. Prüf dann den passenden Schalter unter **Automatisch abspielen** oder nutze **Sprechen** an einer Nachricht.
- **Die Zeile Stimme (Text to Speech) zeigt Die Verbindung für die Sprachausgabe fehlt**: Die Verbindung hinter dem Sprachmodell wurde gelöscht oder lässt sich nicht verwenden. Wähle ein anderes Sprachmodell. Siehe [Ein Sprachmodell aus einer Verbindung verwenden](#use-a-voice-model-from-a-connection).
- **Keine Stimmen in der Liste**: Prüf, ob die Zeile **Stimme (Text to Speech)** ein Modell und einen gültigen Key hat, und klick dann auf **Stimmen vom Anbieter aktualisieren**. Der offizielle PocketTTS-Server verwendet Marinaras eingebaute Liste. Bei einem kompatiblen PocketTTS-Wrapper prüf, ob `<Base URL>/v1/voices` antwortet.
- **ElevenLabs spricht nicht**: Wähle eine echte Stimme, nicht den Platzhalter „ElevenLabs-Stimme auswählen“. Prüf, ob das Sprachmodell ein Modell für Sprachausgabe ist und kein Voice-Design-Modell, dessen ID `ttv` enthält.
- **Eine Zeile bricht mit „No audio after 60 s“ ab**: Der Sprachserver braucht mehr Zeit. Erhöhe **Request timeout (seconds)** an der Stelle, die die Fehlermeldung nennt. Siehe [Zeitlimit für Anfragen](#request-timeout).
- **Ein selbst gehosteter Server auf einer lokalen Adresse wird blockiert**: Schalte `TTS_LOCAL_URLS_ENABLED` in `.env` ein. Damit erreicht Marinara lokale oder private Adressen für ElevenLabs-artige Server. PocketTTS und OpenAI-kompatible Server wie ein **Eigener Sprachserver** brauchen das nicht. Siehe [Referenz zur Server-Konfiguration](../CONFIGURATION.md).
- **Schnell testen**: Klick in **Voice settings** auf **Vorschau**, um mit deinen aktuellen Einstellungen eine kurze Hörprobe abzuspielen.

<a id="reference-music-sound-effects-and-gacha-forge"></a>
<a id="game-music-and-sound-effects-on-a-compatible-audio-server"></a>

## Musik und Soundeffekte

Für die Generierung von Musik und Soundeffekten wird ein separates Konto für **Musik & Soundeffekte** verwendet, nicht die Aufgabe **Stimme**. Wie du eines einrichtest, auch mit einem eigenen kompatiblen Audioserver, steht unter [Musik und Soundeffekte generieren](music.md#generate-music-and-sound-effects).

### Dialoge und Audio in Gacha Forge

Gacha Forge verwendet die für die Aufgabe **Stimme (Text to Speech)** gewählte Verbindung und deren Stimmenzuweisungen pro Charakter.

- Schalte **Read character dialogue** (Charakterdialoge vorlesen) ein, um Dialoge importierter Charaktere mit zugewiesener Stimme vorlesen zu lassen. Die Option steht bei einer neuen Welt im Einrichtungsschritt **Lore** (Hintergrundwissen) und bei einer bestehenden Welt in den eigenen Welteinstellungen von Gacha Forge. Erzähltext, Gedanken, generierte Einheiten ohne Engine-Charakter-ID und Charaktere ohne Stimme bleiben stumm. Gacha Forge gibt einer Einheit nie allein wegen übereinstimmender Namen die Stimme eines anderen Charakters.
- Eine gewählte Audio-Verbindung lässt sich verwenden, wenn die Aufgabe **Stimme (Text to Speech)** nicht auf **Aus** steht.
- Die mitgelieferte Game-Musik und die Soundeffekte brauchen keine Generierungsverbindung. Um neue Titel zu komponieren, schalte in Gacha Forge **Generate music and sound effects** (Musik und Soundeffekte generieren) ein und wähle unter **Audio connection** (Audioverbindung) eine Verbindung für Music & Sound Effects. Dieses Feld erscheint, wenn die Generierung eingeschaltet ist. Titel für Home, Kampf, Boss, Story-Szenen und Charaktergeschichten werden beim ersten Bedarf erzeugt und danach wiederverwendet. Diese Anfragen laufen über dein Konto bei dem jeweiligen Dienst. Siehe [Musik und Soundeffekte generieren](music.md#generate-music-and-sound-effects).
- Die Stummschaltung oben rechts schaltet Musik, Dialoge und Soundeffekte gemeinsam stumm. Die visuellen Einstellungen von Gacha Forge haben getrennte Lautstärkeregler für alle drei, auch bis auf null, und dazu die Pause beim automatischen Weiterblättern (standardmäßig **3 Sekunden**, nach dem Einblenden des Textes und einem möglichen gesprochenen Dialog). Entscheidungen warten weiterhin auf den Spieler. Gesprochene Dialoge werden abgebrochen, wenn du eine Szene verlässt. Beim Verlassen der Welt stoppt ihr Audio.

## Verwandte Anleitungen

- [Audio- und Videoanrufe in Conversation](../conversation/calls.md)
- [Lippensynchronisation mit Sprachausgabe](../agents/avatars.md#lip-sync-with-text-to-speech) für 2D- und 3D-Avatare
- [Roleplay Mode: Erste Schritte](../roleplay/getting-started.md)
- [Game Mode: Erste Schritte](../game/getting-started.md)
- [Unterstützte KI-Anbieter](../connections/providers-reference.md)
- [Charaktere anlegen und bearbeiten](../characters/creating-and-editing-characters.md)
- [Referenz zur Server-Konfiguration](../CONFIGURATION.md)
