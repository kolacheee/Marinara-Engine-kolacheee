# Audio- und Videoanrufe in Conversation

Ein Anruf ist ein Live-Bildschirm, wie in einer Voice-Chat-App, in dem du per Mikrofon oder Tippen mit einem oder mehreren Charakteren sprichst. Der Anrufbildschirm liegt über dem normalen Conversation-Chat, solange der Anruf läuft. Anrufe gibt es nur in Conversation Mode.

Anrufe sind ein optionales Paket. Installiere **Calls** über **Library → Agents** (Bibliothek → Agenten). Fordert der Katalog dich zu einem Neustart auf, stoppe Marinara und starte es so wieder, wie du es normalerweise startest (siehe [Installation](../INSTALLATION.md)).

Während eines Anrufs sprechen Charaktere mit einer funktionierenden Text-to-Speech-Stimme (TTS, Text wird in gesprochenes Audio umgewandelt) laut. Charaktere ohne Stimme antworten als getippte Nachrichten im Anruf-Chat. Du kannst auch wiederholte KI-Videoclips eines Charakters statt eines Standbilds zeigen.

Marinara nimmt dein Mikrofon oder deine Kamera in deinem Browser auf. Je nach Eingabemodus (unten) wird deine Sprache auf deinem eigenen Rechner in Text umgewandelt oder an das Modell gesendet, das du gewählt hast. Antworten werden über deinen TTS-Dienst gesprochen. Endet der Anruf, geht eine kurze Zusammenfassung zurück in die Conversation. Das vollständige Transkript bleibt in einem eigenen Anrufspeicher.

## Was du brauchst

- **Calls** installiert.
- Ein Conversation-Chat mit mindestens einem Charakter und eine Verbindung für das Modell, das Antworten schreibt.
- **Audio/Video Calls** und **Call Audio Pipeline** in den Einstellungen des Chats eingeschaltet.
- Optional: eine Text-to-Speech-Verbindung, damit Charaktere sprechen. Ohne sie antworten sie als Text.
- Optional: Das Standard-Mikrofon braucht einen einmaligen Download von Local Whisper (siehe [Local Whisper herunterladen](#download-local-whisper)). Du kannst stattdessen im Anruf-Chat tippen.

## Deinen ersten Anruf einrichten

Bevor du anfängst: Du brauchst einen Conversation-Chat mit mindestens einem Charakter und eine Verbindung für das Modell, das die Antworten schreibt (siehe [Verbindung zu einem KI-Anbieter herstellen](../connections/connecting-to-a-provider.md)).

Bevor du anfängst: Installiere **Calls** und öffne einen Conversation-Chat mit mindestens einem Charakter und einem Konto für das Modell, das die Antworten schreibt (siehe [Verbindung zu einem KI-Anbieter herstellen](../connections/connecting-to-a-provider.md)). Text to Speech ist optional: Ohne es antworten Charaktere als Text. Der Standard-Mikrofonmodus braucht einen einmaligen Download von Local Whisper (siehe [Local Whisper herunterladen](#download-local-whisper)); du kannst stattdessen auch im Anruf-Chat tippen.

1. Optional: Richte Text to Speech ein (siehe [Text to Speech einrichten](#set-up-text-to-speech)).
2. Öffne den Chat und dann **Chat-Einstellungen → Agenten → Calls**.
3. Schalte **Audio/Video Calls** an. Neben dem Namen der Conversation erscheint eine Anruf-Schaltfläche.
4. Schalte **Call Audio Pipeline** an. Ohne sie startet kein Anruf, auch wenn du nur tippst oder zuhörst. Sie schaltet außerdem das Mikrofon frei.
5. Wähle einen **Audio input mode** (unten).
6. Klicke auf **Start call**.

Wenn es nicht funktioniert hat: Siehst du „Conversation call audio is not enabled in Chat settings“, ist **Call Audio Pipeline** aus. Das ist eine globale Einstellung: Schaltest du sie in einem Chat ein, gilt das für alle Conversation-Anrufe.

Schließe bei einem neuen Chat zuerst die Einrichtungsseite ab und öffne dann die **Chat-Einstellungen** dieses Chats. Die Einstellungen für Calls erscheinen nur, wenn Calls installiert ist.

Zwei Schalter sehen ähnlich aus, tun aber Verschiedenes:

- **Audio/Video Calls** zeigt die Anruf-Schaltfläche, damit du einen Charakter anrufen kannst.
- Der Befehl **Calls** lässt Charaktere dich zuerst anklingeln. Ist er aus, kannst du weiterhin selbst Anrufe starten.

Der Hauptschalter **Commands** im selben Bereich muss für Befehle im Anruf an sein. Der Anruf selbst kann damit auch aus starten.

<a id="set-up-text-to-speech"></a>

### Text to Speech einrichten

Text to Speech legt fest, welche Charaktere mit welcher Stimme sprechen können. Lies [Text to Speech (TTS) einrichten](../media/tts-setup.md) für die vollständige Anleitung. Kurz gefasst:

1. Öffne **Verbindungen** und klick im Tab **Aufgaben** auf die Zeile **Stimme (Text to Speech)**.
2. Wähl ein Sprachmodell oder einen Sprachdienst. Damit wird Text to Speech eingeschaltet. Der Key und die Adresse kommen aus der Verbindung dieses Modells.
3. Klick auf das Zahnrad in der Zeile **Stimme (Text to Speech)**, um **Voice settings** zu öffnen.
4. Wähl unter **Who speaks** eine **Shared voice**, oder gib Charakteren und Personas unter **Character and persona voices** eigene Stimmen. Stimmen pro Charakter machen Gruppenanrufe leichter zu verfolgen.
5. Klick auf **Vorschau**, um zu prüfen, ob du Audio hörst.

Findet Marinara für einen Charakter keine Stimme, antwortet dieser Charakter während des Anrufs nur per Text.

### Einen Audio input mode wählen

Ist **Call Audio Pipeline** an, listet **Audio input mode** vier Optionen. Bist du unsicher, behalte den Standard.

| Modus | Wirkung |
| --- | --- |
| **Mic recording + Local Whisper** (Standard) | Nimmt auf, solange du nicht stummgeschaltet bist, ignoriert Stille und wandelt deine Sprache auf deinem Rechner in Text um. Am besten für Firefox. |
| **Browser speech recognition** | Nutzt das Sprachwerkzeug deines Browsers. Die Unterstützung variiert. Marinara fällt auf Local Whisper zurück, wenn es fehlt. |
| **Manual system dictation** | Setzt nur den Cursor in das Anruf-Textfeld, damit die Diktierfunktion deines Betriebssystems dort tippen kann. Marinara nimmt nicht auf. |
| **Provider-native audio/video** | Sendet dein aufgenommenes Audio oder Video direkt an das Modell, wenn das Modell Medien akzeptiert. |

Die Kamera- und Bildschirm-Schaltflächen brauchen **Camera and screen input** an und funktionieren nur im Modus **Provider-native audio/video**. In anderen Modi sind sie sichtbar, bleiben aber deaktiviert.

## Einen Anruf starten, annehmen und beenden

**Einen Anruf starten.** Mit eingeschalteten Anrufen sitzt neben dem Namen der Conversation eine Telefon-Schaltfläche. Ihr Tooltip lautet **Start call**, oder **Open call**, wenn ein Anruf läuft. Klicke darauf oder auf die Anrufbildschirm-Schaltflächen. Pro Chat kann nur ein Anruf aktiv oder klingelnd sein. Einen weiteren zu starten öffnet den aktuellen erneut.

**Einen Anruf annehmen.** Ein Charakter kann dich anklingeln, wenn der Befehl **Calls** an ist. In diesem Chat erscheint über dem Nachrichtenfeld ein Banner **Incoming call** mit **Decline call** und **Answer call**. Anderswo in Marinara bekommst du eine Benachrichtigung über einen eingehenden Anruf und einen kurzen Klingelton. Marinara nimmt nie für dich ab. Nur verfügbare Charaktere treten bei: Ein Charakter, dessen Zeitplan oder Status offline ist, tut es nicht.

**Einen Anruf beenden.** Klicke auf die rote Schaltfläche **End call** auf dem Anrufbildschirm oder im minimierten Popout. Ein Charakter kann den Anruf auch mit einem Befehl im Anruf verlassen oder beenden. Marinara stoppt dann die Aufnahme und fügt der Conversation eine Karte hinzu.

## Der Anrufbildschirm

Die Bühne zeigt pro Teilnehmer eine Kachel, deine Persona und jeden verfügbaren Charakter, und hebt hervor, wer spricht. Der Anruf-Chat enthält getippte Nachrichten und Antworten nur als Text. Gesprochene Zeilen werden nicht wiederholt. Auf dem Desktop ist er ein Seitenpanel. Auf einem Handy öffnet er sich als Schublade mit **Open call chat** und schließt sich mit **Close call chat**.

Das Eingabefeld im Anruf hat ein Feld **Message in call**, **Send**, eine Auswahl für Emojis, GIFs und Sticker und einen schnellen Modellwechsler. Dateianhänge werden im Anruf-Chat nicht unterstützt.

| Bedienelement | Funktion |
| --- | --- |
| Mikrofon | Schaltet stumm oder hebt die Stummschaltung auf. Der Tooltip wechselt je nach Modus, zum Beispiel **Unmute microphone with Local Whisper**. |
| **Turn camera on** / **Turn camera off** | Nur im Modus Provider-native audio/video mit **Camera and screen input** an. |
| **Share screen** / **Stop sharing screen** | Dieselbe Regel wie bei der Kamera. |
| **Character volume** | Eine Stummschalt-Schaltfläche und ein Regler von 0 bis 100. Standard 100, im Browser gespeichert. |
| **Soundboard** | Eine Liste von Tönen mit einer Steuerung **Upload**. |
| **End call** | Die rote Auflegen-Schaltfläche. |

Bleibst du eine Weile stummgeschaltet, siehst du „You are muted! Remember to unmute yourself first if you want to talk.“

Verlässt du die Conversation während eines Anrufs, schrumpft der Anruf zu einem schwebenden Popout mit dem Chat-Namen, der verstrichenen Zeit und **End call**. Klick auf das Popout, um zurückzukehren. Der Anruf läuft weiter, während du stöberst.

Marinara versucht, gesprochene Antworten auch dann abzuspielen, wenn du in einem anderen Tab bist. Pausiert dein Browser die Wiedergabe, kehre zum Anruf-Tab zurück und klick oder tippe, um sie fortzusetzen.

### Mikrofoneinstellungen

Wähle die Lautsprecher-Schaltfläche (**Character volume**). Unter **Microphone** findest du diese Einstellungen.

- Schalte **Push to talk** ein und halte beim Sprechen die Mikrofon-Schaltfläche oder die Tastenkombination gedrückt. Die Standardtaste ist **V**. Du kannst einen anderen Buchstaben wählen.
- Schalte **Pause mic during replies** ein, damit das Mikrofon die Stimme eines Charakters nicht aufnimmt. **Resume after** legt fest, wie lange es bis zum erneuten Zuhören wartet: 0 bis 2 Sekunden. Der Standard ist 0,5 Sekunden.
- Schalte bei Local Whisper oder anbietereigener Eingabe **Noise suppression** ein, um Hintergrundgeräusche zu verringern. **End turn after silence** legt fest, wie lange auf deine Fortsetzung gewartet wird: 1 bis 10 Sekunden. Der Standard ist 3 Sekunden.

Die Spracherkennung des Browsers steuert ihre Wartezeiten selbst. Bei der System-Diktierfunktion nutzt du die Mikrofoneinstellungen deines Geräts.

### Soundboard

Das Soundboard hat vier eingebaute Töne, die du nicht löschen kannst: **Soft Chime**, **Tap**, **Sparkle** und **Pop**. Klicke auf **Upload**, um eigene hinzuzufügen (mp3, wav, ogg, webm oder m4a, jeweils bis zu 8 MB). Du kannst deine eigenen Uploads löschen. Charaktere können mit dem Soundboard-Befehl einen Ton abspielen.

## Character Video Presence

Dieser Teil ist optional und für Fortgeschrittene. **Character video presence** ersetzt eine statische Avatar-Kachel durch einen KI-generierten Clip des Charakters in Endlosschleife. Standardmäßig ist sie aus. Der Schalter liegt unter **Chat-Einstellungen → Agenten → Calls**.

Bevor du loslegst: Füg unter **Verbindungen** eine Verbindung für die Videogenerierung hinzu und leg sie im Tab **Aufgaben** für die Aufgabe **Video** fest, oder wähl jedes Mal eine aus.

1. Öffne den Editor eines Charakters oder einer Persona.
2. Öffne den Bereich **Bilder**, geh zu **Sprites** und öffne dann **Clips**. **Clips** erscheint nur, wenn Calls installiert ist.
3. Klicke auf **Generate clips**, oder auf **Upload extra**, um einen eigenen hinzuzufügen.
4. Wähle im Fenster **Anruf-Clips generieren** ein **Video generation model** und dann **Avatar als Referenz verwenden**.
5. Wähle die Standard-Clips, die entstehen sollen: **Idle**, **Talking**, **Laughing**, **Angry**, **Crying**, **Sighing**. Du kannst auch einen eigenen Clip mit einem **Clip name** und einer Aktionsbeschreibung festlegen.

Während eines gesprochenen Zugs liest Marinara Sprachhinweise in einer Zeile, etwa `[sighs]`, wählt einen passenden Reaktionsclip und kehrt dann zu Idle zurück. Ein fehlender Clip blockiert nie einen Anruf: Der Charakter zeigt stattdessen einen statischen Avatar. Ein zugeschnittener Clip wiederholt nur den zugeschnittenen Teil. Siehe [Charakter-Sprites (Ausdrücke und Ganzkörper)](../characters/sprites.md).

Zwei weitere Schalter erscheinen unter **Character video presence**, wenn sie an ist:

- **Automatic video clips generation** (standardmäßig aus) erzeugt nur **Idle** und **Talking** für einen Teilnehmer, der sie braucht. Reaktions- und eigene Clips entstehen nie automatisch.
- **Custom clips** (standardmäßig aus) lässt einen Charakter selten einen einmaligen Clip in einem Live-Anruf anfordern und einen fertigen eigenen Clip wiedergeben. Er ist für besondere Anfragen, nicht für jede Stimmung.

Schaltest du **Character video presence** aus, schaltet das auch beide aus. Diese Clips sind wiederverwendbare Videos des Charakters, die in Schleife laufen. Sie sind von den **Videos** in der Gallery getrennt, die Szenenvideos enthalten.

## Speech-to-Text einrichten (fortgeschritten)

Nur nötig für den Modus **Mic recording + Local Whisper**, oder wenn du einen eigenen Speech-to-Text-Server willst.

<a id="download-local-whisper"></a>

### Local Whisper herunterladen

Local Whisper wandelt deine Sprache auf dem Rechner, auf dem Marinara läuft, in Text um. Dein Mikrofon-Audio verlässt diesen Rechner dafür nicht. Der Text geht trotzdem als Teil des Anrufs an dein Modell. Es ist der zuverlässigste Mikrofonweg für Browser mit schwacher Spracherkennung, etwa Firefox.

Bevor du anfängst: Installiere Calls. Der Bereich ist ohne es verborgen.

1. Öffne **Verbindungen** und suche in der Karte **Auf diesem Gerät** nach **Lokales Sprachmodell**.
2. Klick in dieser Karte auf **Lokales Sprachmodell**.
3. Wähle ein Modell:
   - **Whisper Tiny (Multilingual)**: etwa 180 MB Download und 350 MB Arbeitsspeicher. Am besten für Handys und ältere Rechner.
   - **Whisper Base (Multilingual)**: etwa 320 MB Download und 650 MB Arbeitsspeicher. Besser bei unsauberer Sprache.
4. Klicke auf **Download Whisper** und warte auf den Fortschrittsbalken.
5. Starte Marinara vollständig neu, bevor du Calls nutzt.

Ein Papierkorbsymbol, **Delete Local Whisper**, entfernt das Modell. Calls zu deinstallieren löscht auch heruntergeladene Whisper-Modelle. Eine Neuinstallation lädt ein Modell erst wieder herunter, wenn du es wählst.

Wenn es nicht funktioniert hat: „This device can't run the local model for this.“ (Dieses Gerät kann das lokale Modell dafür nicht ausführen.) bedeutet, dass es für dein Gerät keine Sprach-Engine gibt, etwa für Android oder einen Mac mit Intel-Prozessor. [Nutze dort einen eigenen Speech-to-Text-Server](#use-your-own-speech-to-text-server). Ein Lite-Build enthält die Sprach-Engine nicht, also sagt seine Meldung, dass du eine vollständige Installation brauchst. Sagt die Meldung, dass deiner Installation ein Teil fehlt, installiere die Abhängigkeiten mit demselben Node-Build neu, mit dem du Marinara ausführst, und starte dann neu.

<a id="use-your-own-speech-to-text-server"></a>

### Einen eigenen Speech-to-Text-Server nutzen

Kommt Local Whisper mit deiner Sprache oder deinem Akzent schlecht zurecht, sende deine Stimme stattdessen an einen anderen Speech-to-Text-Server. Jeder Server, der das OpenAI-Speech-to-Text-Format akzeptiert (die Adresse `/audio/transcriptions`), funktioniert, ob du ihn selbst betreibst oder einen Dienst wie OpenAI oder Groq nutzt.

1. Öffne **Verbindungen** und klick im Tab **Aufgaben** auf das Zahnrad der Zeile **Diktat (Speech to Text)**. Dort liegen die Servereinstellungen für **Spracherkennung**. Solange Calls nicht installiert ist, sind sie ausgeblendet.
2. Gib die **Server URL** ein, zum Beispiel `http://localhost:8000/v1`.
3. Gib einen **API key** ein, wenn der Server einen braucht. Er wird verschlüsselt gespeichert und maskiert angezeigt.
4. Gib den **Model**-Namen ein, den dein Server nutzt. Lass es leer, um `whisper-1` zu senden.
5. Optional: Gib einen **Language**-Code wie `pl` oder `de` ein. Lass es leer, damit der Server die Sprache selbst erkennt.
6. Klicke auf **Test**. Marinara sendet einen einsekündigen stillen Clip. Du siehst „The server answered.“ oder „The test failed.“
7. Schalte **Use your own speech-to-text server** an.

Solange er an ist, sendet **Mic recording + Local Whisper** deine Sprache an diesen Server, und du musst Local Whisper nicht herunterladen. Dein Audio geht an diesen Server, also nutze einen, dem du vertraust.

Ein Server auf demselben Rechner funktioniert ohne Weiteres. Ein Server auf einem anderen Rechner in deinem Netzwerk wird abgelehnt, es sei denn, du setzt `STT_LOCAL_URLS_ENABLED=true` in `.env` (siehe [Referenz zur Server-Konfiguration](../CONFIGURATION.md)).

Wenn es nicht funktioniert hat: Lies die Meldung unter **Test**. „Could not reach the speech-to-text server“ heißt, dass die Adresse falsch ist oder der Server aus ist. Eine Meldung, die `STT_LOCAL_URLS_ENABLED` nennt, heißt, dass der Server auf einem anderen Rechner liegt. Eine Zahl kommt von deinem Server: 401 heißt meist ein falscher API-Key, 404 eine falsche Adresse oder ein falscher Modellname. Verwenden Anrufe noch Local Whisper, aktualisiere Calls über **Library → Agents**.

## Einstellungen und Standardwerte

Einstellungen **Per chat** gelten für einen Chat. Einstellungen **Global** gelten für jeden Conversation-Anruf.

| Einstellung | Geltungsbereich | Standard |
| --- | --- | --- |
| **Audio/Video Calls** | Pro Chat | Aus |
| **Calls** (Befehl) | Pro Chat | An |
| **Generate voice cues in [tags]** | Pro Chat | An |
| **Call Audio Pipeline** | Global | Aus |
| **Audio input mode** | Global | Mic recording + Local Whisper |
| **Camera and screen input** | Global | Aus |
| **Character video presence** | Global | Aus |
| **Automatic video clips generation** | Global | Aus |
| **Custom clips** | Global | Aus |

Eine globale Einstellung, die du in einem Chat änderst, ändert sich für jeden Conversation-Anruf. **Generate voice cues in [tags]** bittet das Modell, kurze Hinweise wie `[whispering]`, `[laughing]` oder `[sighs]` in gesprochene Zeilen einzubauen. Sie prägen, wie TTS die Zeile liest, und helfen bei der Wahl von Reaktionsclips. Schalte sie aus, um gesprochene Zeilen schlicht zu halten.

## Befehle in einem Anruf

Charaktere verwenden in einem Anruf dieselben versteckten Befehle wie in normalen Nachrichten. Dafür müssen jeweils ihr Schalter unter **Chat-Einstellungen → Agenten → Befehle** und der Hauptschalter **Befehle** an sein. Siehe [Wählen, welche Commands ein Charakter nutzen darf](getting-started.md#choose-which-commands-a-character-can-use). Sie laufen im Hintergrund und werden nie vorgelesen.

Zwei Extras funktionieren in einem Anruf: **Soundboard** (ein Charakter spielt einen Soundboard-Ton ab) und Verlassen oder Beenden (ein Charakter verlässt den Anruf oder beendet ihn für alle). **Notes** und **Influence** erscheinen nur, wenn der Chat einen verbundenen Chat hat (siehe [Eine Conversation mit einem Roleplay oder Game verknüpfen](../chats/connected-chats.md)). Ein Selfie braucht ein **Selfie model** (siehe [Selfies](selfies.md)). Manche Befehle fügen dem Anruf-Chat einen kleinen Eintrag hinzu, etwa „sent a selfie“ mit dem Bild.

## Die Zusammenfassung nach dem Anruf

Endet ein Anruf, erscheint in der Conversation eine Karte. Ihr Titel lautet **Call Started**, **Incoming Call**, **Call Ended** (mit der Länge), **Call Declined** oder **Missed Call**. Ist während des Anrufs etwas Bedeutsames passiert, schreibt Marinara im Hintergrund eine kurze Zusammenfassung und fügt sie als verborgenen Kontext hinzu, den das Modell lesen kann. So bleibt das Modell über den Anruf im Bild, ohne ihn in den sichtbaren Chat zu kopieren.

## Fehlerbehebung

| Symptom | Lösung |
| --- | --- |
| Charaktere hören mich nicht | Prüfe, dass **Call Audio Pipeline** an ist und dein Browser das Mikrofon für die Marinara-Seite erlaubt. Lade in Firefox oder wenn die Browser-Spracherkennung nicht funktioniert Local Whisper herunter und nutze **Mic recording + Local Whisper**. |
| Die Browser-Spracheingabe bewirkt nichts | Firefox hat die Web Speech Recognition nicht, die Chromium- und Safari-Browser haben. Nutze **Mic recording + Local Whisper** oder **Manual system dictation**. |
| Ein Charakter tippt, statt zu sprechen | Prüfe deine Text-to-Speech-Einstellungen und Stimmzuweisungen. Siehe [Text to Speech (TTS) einrichten](../media/tts-setup.md). |
| Das Modell versteht meine Sprache falsch | Probiere **Whisper Base (Multilingual)**, verringere Rauschen oder nutze **Provider-native audio/video**, wenn dein Modell es unterstützt. Bei einer Sprache, die Whisper schlecht beherrscht, [nutze einen eigenen Speech-to-Text-Server](#use-your-own-speech-to-text-server) und setze **Language**. |
| Die Kamera- oder Bildschirm-Schaltfläche ist deaktiviert | Nutze den Modus **Provider-native audio/video** und schalte **Camera and screen input** an. Dein Modell muss außerdem Kamera- oder Bildschirmeingabe akzeptieren. |
| Ein Charakter hört mitten im Anruf auf zu antworten | Prüfe die Modell-Verbindung für den Chat und sende dann erneut eine Nachricht im Anruf-Chat. |
| Der Anruf funktioniert auf meinem Handy nicht | Der Anruf-Chat öffnet sich mit **Open call chat**. Für Sprache bestätige, dass TTS eingerichtet ist. Für das Mikrofon gelten dieselben Schritte zu Local Whisper und Berechtigungen. |

## Verwandte Anleitungen

- [Text to Speech (TTS) einrichten](../media/tts-setup.md)
- [Sidecar einrichten](../connections/local-model.md)
- [Charakter-Sprites (Ausdrücke und Ganzkörper)](../characters/sprites.md)
- [Conversation Mode: Erste Schritte](getting-started.md)
