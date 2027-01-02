# Ein lokales oder selbst gehostetes Modell verbinden

In dieser Anleitung erfährst du, wie du Marinara Engine mit einem KI-Modell verbindest, das auf deinem eigenen Rechner oder Server läuft, über ein Programm wie Ollama, LM Studio, KoboldCpp, llama.cpp, TabbyAPI, vLLM oder text-generation-webui (oobabooga). Zu Sidecar, dem kleinen eingebauten Modell, das Marinara ohne separaten Server selbst ausführt, siehe [Sidecar einrichten](local-model.md).

## Eine OpenAI-kompatible Verbindung einrichten

In der App heißt diese Art von Verbindung **OpenAI-kompatibel**. Das bedeutet, dass der Server dasselbe Anfrageformat akzeptiert wie die Chat-API von OpenAI. Ollama, LM Studio, KoboldCpp, llama.cpp, TabbyAPI, vLLM und text-generation-webui tun das alle.

Bevor du anfängst, installiere einen Modellserver, starte ihn und lade ein Modell darin. Lade zum Beispiel Ollama von `ollama.com` herunter und folge seinen Schritten, um ein Modell zu holen. Marinara verbindet sich mit dem Server, startet ihn aber nicht für dich. Der Server beantwortet Anfragen unter einer Webadresse auf deinem Rechner, dem sogenannten Endpunkt.

1. Öffne **Bibliothek → Verbindungen**, klick auf **Neue Verbindung** und dann oben auf **Auf diesem Rechner**. (Auf einem Handy oder einem anderen Rechner, der Marinara über das Netzwerk erreicht, ist damit der Rechner gemeint, auf dem Marinara läuft.) Die Liste öffnet sich im Tab **Text**.
2. Server, die Marinara auf seinem Rechner als laufend erkannt hat, stehen zuerst, jeweils mit der Anzahl ihrer Modelle. Klick unter **Selbst gehostet** auf deinen Server: **Ollama**, **LM Studio**, **KoboldCpp**, **llama.cpp**, **TabbyAPI**, **vLLM** oder **text-generation-webui**. Du kannst seinen Namen auch in **Dienste suchen** eingeben: `tabby`, `vllm`, `ooba` und `oobabooga` finden sie ebenfalls. Für jeden anderen Server klick oben auf **Proxy** und gib seine Adresse ein.
3. Prüf **Serveradresse**. Bei den genannten Servern ist die übliche Adresse schon eingetragen. Bei einem anderen Server tippst du seine Adresse ein. Siehe die Tabelle unten. Eine vollständige Chat-Adresse mit `/chat/completions` am Ende funktioniert ebenfalls. Marinara nutzt den Teil davor. Marinara prüft die Adresse während der Eingabe und zeigt unter dem Feld, ob der Server antwortet.
4. Die meisten lokalen Server brauchen keinen Key, also lass **API-Schlüssel (optional)** leer. Bei TabbyAPI ist das anders: Es erstellt beim ersten Start einen Key und lehnt Anfragen ohne ihn ab. Deshalb steht sein Feld **API-Schlüssel** direkt unter der Adresse. Füge den `api_key` aus `api_tokens.yml` im TabbyAPI-Ordner ein (oder schalte die Key-Prüfung mit `disable_auth` aus). Unter **Weitere Optionen** findest du **Anfragen pro Minute** und **Parallele Anfragen** (siehe [Anfragen kommen in Aufgabenreihenfolge dran](#requests-go-in-task-order)).
5. Klick auf **Verbinden**. Ist die Prüfung fehlgeschlagen, heißt die Schaltfläche **Trotzdem fortfahren** und speichert die Verbindung ohne bestandene Prüfung.
6. Im Fenster steht jetzt „_Deine Verbindung_ ist verbunden“, dann „N Modelle in _deiner Verbindung_ gefunden. Verwenden für:“ (oder „In _deiner Verbindung_ gefunden – verwenden für:“). Hak **Main** an, damit dieser Server deine Chats beantwortet. Listet der Server mehrere Modelle auf, wähl das Modell im Auswahlmenü unter **Main**; andernfalls nennt die Zeile darunter das verwendete Modell. Klick auf **Fertig**. **Vorerst überspringen** (oder das Schließen des Fensters) fügt die Verbindung ohne Aufgabe hinzu. Weise ihr später im Bereich **Hauptmodell** oben unter **Verbindungen** eine zu.

Die Verbindung erscheint jetzt mit ihren Modellen unter **Verbindungen**. Ein benannter Server (Ollama, LM Studio …) behält seinen Namen; einer, den du unter **Proxy** per Adresse hinzugefügt hast, bekommt diese Adresse als Namen, etwa `192.168.1.20:5001`. Zum Umbenennen klick auf ihren Titel.

Wenn es nicht funktioniert hat:

- **Marinara konnte** die Adresse **nicht erreichen**. Prüf, ob der Server läuft und ob Adresse und Port stimmen.
- Die Adresse liegt auf einem anderen Rechner. Siehe [Einen Server auf einem anderen Rechner erreichen](#reach-a-server-on-another-computer).

Für einen selbst betriebenen Sprachserver wie Kokoro oder AllTalk siehe [Dein eigener Sprachserver](../media/tts-setup.md#your-own-speech-server).

<a id="use-whatever-model-the-server-has-loaded"></a>

## Das jeweils geladene Servermodell nutzen

Ein lokaler oder selbst gehosteter Server kann mit dem Modell antworten, das er gerade geladen hat. Deshalb kann seine Verbindung ein Modell **Standard** enthalten. In der Verbindungstabelle steht dazu „Das Modell, das der Server gerade geladen hat“, und es hat keinen Stern.

- llama.cpp und KoboldCpp führen ein Modell aus und antworten damit unabhängig vom Modellnamen in der Anfrage. Deshalb sendet Standard keinen Modellnamen.
- Ollama und LM Studio brauchen einen Namen. Bei ihnen fragt Standard den Server, welches Modell läuft (über Ollamas `/api/ps` bzw. das geladene Modell von LM Studio), und sendet diesen Namen. Läuft in Ollama kein Modell, stoppt die Antwort mit „Ollama has no model running“: Starte eines mit `ollama run <model>` oder füge ein benanntes Modell hinzu. Antwortet Ollama unter seiner üblichen Adresse (Port 11434) nicht auf diese Frage, stoppt die Antwort mit „Ollama did not say which model is running“, statt keinen Namen zu senden.
- Eine neue Verbindung für einen Server auf deinem Rechner oder in deinem Netzwerk kann je nach Server mit einem Modell **Standard** beginnen. Falls deine keines hat oder du später eines hinzufügen möchtest, klick an der Verbindung auf **⋯** und wähl **Modell hinzufügen**. **Standard** steht in der ersten Zeile.
- Nutze **Standard** wie jedes andere Modell: Mach es im Bereich **Hauptmodell** zu **Main** oder wähl es unter **Modell für diesen Chat**.
- Klick auf **Standard**, um ihm eigene Einstellungen zu geben, etwa Parameter und Prompt-Preset, genau wie einem benannten Modell.

**Standard** ist verfügbar bei einem Server auf deinem Rechner oder in deinem Netzwerk sowie für die Grok CLI, die einen eigenen Standard hat (siehe [Abonnement-CLIs](subscription-clis.md)). Ein gehosteter API-Dienst braucht einen Modellnamen.

<a id="addresses-of-common-local-servers"></a>

## Adressen verbreiteter lokaler Server

Ein Port ist der nummerierte Kanal, den ein Server auf deinem Rechner belegt. `localhost` bedeutet „genau dieser Rechner“. Laufen Marinara und der Server auf demselben Rechner, funktionieren diese Adressen deshalb unverändert (nicht in Docker, siehe [Marinara in Docker](#marinara-in-docker)).

| Server | Adresse | Hinweise |
| --- | --- | --- |
| Ollama | `http://localhost:11434/v1` | |
| LM Studio | `http://localhost:1234/v1` | |
| KoboldCpp | `http://localhost:5001/v1` | |
| llama.cpp | `http://localhost:8080/v1` | |
| TabbyAPI | `http://localhost:5000/v1` | Braucht seinen Key aus `api_tokens.yml`, sofern du die Prüfung nicht ausgeschaltet hast. |
| vLLM | `http://localhost:8000/v1` | Ein Key ist nur nötig, wenn du es mit `--api-key` gestartet hast. |
| text-generation-webui | `http://localhost:5000/v1` | Auch als oobabooga bekannt. Starte es mit `--api`. |

Jeder genannte Server hat unter **Selbst gehostet** eine eigene Kachel, die diese Adresse einträgt. TabbyAPI und text-generation-webui teilen sich Port 5000. Lass deshalb nur einen davon auf diesem Port laufen oder ändere bei einem den Port und passe **Serveradresse** an.

Namen, die auf `.local` enden (etwa `http://gpu-box.local:11434/v1`), funktionieren wie `localhost` ohne weitere Einstellung.

Gib nur eine Adresse ein, die du selbst eingerichtet hast oder der du vollständig vertraust. Ein bösartiger Server könnte deine Nachrichten und API-Keys abfangen.

Unter Windows kann ein laufender Server trotzdem blockiert sein. Erkennt Marinara ihn nicht, blockiert ihn womöglich die Windows Defender Firewall. Öffne **Windows Security → Firewall & network protection → Allow an app through firewall** (Windows-Sicherheit → Firewall- und Netzwerkschutz → Zugriff von App durch Firewall zulassen) und füge Node.js oder dein Serverprogramm hinzu.

<a id="test-the-connection"></a>

## Die Verbindung testen

**Verbinden** hat die Adresse bereits geprüft. So prüfst du, ob das Modell antwortet:

1. Klick im Panel **Verbindungen** beim Konto auf **⋯** und wähle **Testen**. Dabei wird geprüft, ob die Adresse erreichbar ist, und angezeigt, wie lange es gedauert hat.
2. Klick unter **Verbindungstests** auf **Testnachricht senden**. Das schickt eine kurze Nachricht und zeigt die Antwort, die Anzahl der verwendeten Tokens und den Grund für ihr Ende. **Am Ausgabelimit abgeschnitten** bedeutet, dass **Maximale Ausgabe-Tokens** sie gestoppt hat.

Besteht der Test, öffne einen Chat und wähl das Modell in **Modell für diesen Chat**. Siehe [Ein Modell für einen einzelnen Chat wählen](connecting-to-a-provider.md#choosing-a-model-for-one-chat).

Schlägt der Test fehl, prüf, ob der Server läuft und ein Modell geladen hat und ob Adresse und Port genau stimmen. Bei einem Server auf einem anderen Rechner prüf die Schritte unten.

<a id="reach-a-server-on-another-computer"></a>

## Einen Server auf einem anderen Rechner erreichen

Adressen wie `localhost`, `127.0.0.1` und Namen mit `.local` funktionieren immer. Liegt dein Modellserver auf einem anderen Rechner in deinem Netzwerk, blockiert Marinara diese private Adresse standardmäßig, und die Adressprüfung weist darauf hin. Die Person, die den Marinara-Server betreibt, kann sie mit einer Umgebungsvariable freigeben, einer Einstellung, die der Server beim Start ausliest.

1. Öffne die `.env`-Datei des Servers. Bei einer normalen Installation liegt sie im Marinara-Projektordner. Für Docker und Podman siehe [Referenz zur Server-Konfiguration](../CONFIGURATION.md#edit-the-env-file).
2. Ergänze diese Zeile:

```
PROVIDER_LOCAL_URLS_ENABLED=true
```

3. Speichere die Datei und starte den Marinara-Server neu.
4. Nutze die Adresse des anderen Rechners, etwa `http://192.168.1.50:11434/v1`.

Unter Android ist diese Einstellung standardmäßig an, solange du sie nicht setzt.

## Das Modell für Entscheidungen nutzen

Dasselbe Modell kann auch Entscheidungsfragen beantworten, etwa Aktivierungsprüfungen für Agenten, ohne dass eine zweite Kopie geladen wird. Öffne **Bibliothek → Verbindungen**, klick auf **Neue Verbindung**, öffne den Tab **Entscheidung**, wähle **Eigener Entscheidungsserver** und gib dieselbe Adresse ein. (Im klassischen Layout findest du am Modell unter **⋯** die Option **Dieses Modell für Entscheidungen verwenden**, die sie für dich einträgt.) Siehe [Decision-Modelle](decision-models.md#on-a-server-you-already-run).

<a id="requests-go-in-task-order"></a>

## Anfragen kommen in Aufgabenreihenfolge dran

Über eine OpenAI-kompatible Verbindung zu einem Server auf deinem eigenen Rechner oder in deinem Heimnetzwerk schickt Marinara zwei Anfragen gleichzeitig, in dieser Aufgabenreihenfolge: zuerst Agenten, die vor der Antwort laufen, dann die Antwort, dann Agenten, die parallel dazu oder danach laufen, und schließlich alles andere. Einer der beiden Plätze bleibt für die Antwort frei. So muss die Antwort nie auf einen Tracker oder einen Helfer für Erinnerungen warten.

Verarbeitet dein Server eine andere Anzahl von Anfragen gleichzeitig (zum Beispiel über `OLLAMA_NUM_PARALLEL` in Ollama oder die Einstellung für parallele Anfragen in LM Studio oder KoboldCpp), klick auf der Verbindungskarte auf **Schlüssel, Adresse, Guthaben**, um **Verbindung bearbeiten** zu öffnen. Öffne **Weitere Optionen** und setze **Parallele Anfragen** auf dieselbe Zahl (bei leerem Feld wird 2 angezeigt). Bei zwei oder mehr lassen Tracker und Aufgaben im Hintergrund einen Platz für die Antwort frei. Bei 1 sendet Marinara eine Anfrage nach der anderen, sodass eine Antwort möglicherweise warten muss, bis ein laufender Tracker fertig ist. Ein Konto für einen benannten Dienst wie OpenAI, das über einen Proxy auf deinem Rechner läuft, hat keine Begrenzung, bis du hier eine festlegst.

## Der Schalter Treat as local/custom endpoint

In **Edit model** sitzt unter **Local / custom endpoint** ein Schalter namens **Treat as local/custom endpoint** (als lokalen/eigenen Endpunkt behandeln). Standardmäßig ist es aus. Der Schalter erscheint nur bei älteren Modellen, die an keine Verbindung gebunden sind. Bei Modellen, die du jetzt hinzufügst, erscheint er nie.

Schalte ihn für einen Proxy oder einen selbst gehosteten Server ein, der kein bekannter Dienst ist. Dann versucht Marinara Tool-Aufrufe immer, und Professor Mari darf statt ausschließlich nativer Tool-Aufrufe ein Ersatzverfahren für Tools nutzen (ein JSON-Tool-Protokoll). Schalte ihn ein, wenn Professor Mari nach einem Tool-Einsatz stehen bleibt oder wenn dein Server zwar OpenAI-Kompatibilität verspricht, Tool-Aufrufe aber nicht gut beherrscht. Funktioniert dein Modell ohne ihn, lass ihn aus.

## Für fortgeschrittene Nutzer lokaler Modelle

### Nur Chat-Completion

Marinara sendet jede Anfrage als Nachrichtenliste an den Chat-Completions-Endpunkt des Servers (`/v1/chat/completions`). Es hat keinen Text-Completion-Modus und keine eigenen Instruct-Vorlagen: Der Server wandelt die Nachrichten mit seiner Chat-Vorlage in das Prompt-Format des Modells um. Kommen Antworten im falschen Format an, korrigiere die Vorlage auf dem Server, etwa mit `--jinja` oder `--chat-template <name>` bei llama.cpp oder mit der Einstellung für die Chat-Vorlage in LM Studio, KoboldCpp oder TabbyAPI.

<a id="which-samplers-reach-which-server"></a>

### Welche Sampler welchen Server erreichen

| Einstellung in Marinara | Schlüssel in der Anfrage | Hinweise |
| --- | --- | --- |
| **Temperatur**, **Top P**, **Maximale Ausgabe-Tokens** | `temperature`, `top_p`, `max_tokens` | Jeder Server. |
| **Häufigkeitsstrafe**, **Präsenzstrafe** | `frequency_penalty`, `presence_penalty` | Werden gesendet, wenn sie nicht 0 sind. |
| **Top K**, **Min P** | `top_k`, `min_p` | Werden an eigene Endpunkte gesendet, wenn sie nicht 0 sind. |
| **Ausführlichkeit** | `verbosity` | Nur wenn die Modell-ID ein GPT-5- oder GPT-6-Modell bezeichnet. Andere Modelle erhalten diesen Wert nie. |
| **Stoppsequenzen** | `stop` | Eine pro Zeile unter **Erweiterte Parameter**; schreib `\n` für einen Zeilenumbruch. |
| **Sampler für deinen eigenen Server** | siehe unten | Jeweils aus, bis du den zugehörigen Schalter einschaltest. |
| **Eigene Parameter** | beliebig | Reines JSON für alles Weitere. |

**Sampler für deinen eigenen Server** findest du unter **Erweiterte Parameter** (eines Chats oder unter **Standard-Chatparameter** des Modells) bei einem eigenen Server auf deinem Rechner, in deinem Netzwerk oder im Internet (einer gemieteten GPU oder einem Tunnel). Bei bekannten Online-Diensten wie OpenRouter, DeepSeek oder Chutes wird der Bereich nicht angezeigt. Dort stehen **Wiederholungsstrafe** (`repetition_penalty`), **Bereich für Wiederholungsstrafe** (`repetition_penalty_range`), **DRY-Multiplikator**, **DRY-Basis**, **DRY: erlaubte Länge** (`dry_multiplier`, `dry_base`, `dry_allowed_length`), **XTC-Schwellenwert** und **XTC-Wahrscheinlichkeit** (`xtc_threshold`, `xtc_probability`), **Typical P** (`typical_p`), **Mirostat-Modus**, **Mirostat-Tau** und **Mirostat-Eta** (`mirostat`, `mirostat_tau`, `mirostat_eta`) sowie **Glättungsfaktor** (`smoothing_factor`). Ein Server ignoriert Schlüssel, die er nicht kennt. Einige Sampler heißen je nach Server anders: llama.cpp verwendet `repeat_penalty` und `repeat_last_n`, KoboldCpp `rep_pen` und `rep_pen_range`, TabbyAPI und text-generation-webui `mirostat_mode`. Trag diese Namen unter **Eigene Parameter** ein:

```json
{ "repeat_penalty": 1.1, "repeat_last_n": 256 }
```

Die Sequenztrenner von DRY sind eine Liste und gehören deshalb ebenfalls unter **Eigene Parameter**:

```json
{ "dry_multiplier": 0.8, "dry_base": 1.75, "dry_allowed_length": 2, "dry_sequence_breakers": ["\n", ":", "\"", "*"] }
```

```json
{ "xtc_threshold": 0.1, "xtc_probability": 0.5 }
```

Ollamas OpenAI-Endpunkt nimmt nur die OpenAI-Einstellungen an (Temperatur, Top P, die Strafwerte, Stop, Seed). Lege die anderen Sampler und die Kontextgröße in einer Modelfile (`PARAMETER num_ctx 16384`) oder über `OLLAMA_CONTEXT_LENGTH` fest.

Um zu sehen, was gesendet wurde, öffne bei einer Antwort **Prompt ansehen**: Der Kopfbereich listet jede Einstellung der Anfrage unter ihrem Anfrageschlüssel auf. **Anfrage-JSON kopieren** kopiert den Anfrageinhalt genau so, wie er gesendet wurde.

### Was der Prompt enthält

Prompt ansehen zeigt die Nachrichten so, wie sie gesendet wurden. Zwei Dinge darin kommen vom Chat-Modus, nicht von deinem Preset:

- In einem **Conversation**-Chat beginnt jede Nachricht mit Uhrzeit und Sprecher, etwa `[14:05] Mari: hi`, und bei früheren Tagen mit einer Datumszeile. Ein `<context>`-Block nennt dem Modell die aktuelle Uhrzeit, das Datum, wer online ist und die Zeitpläne. Das Modell braucht diese Angaben, um die Zeit zu berücksichtigen. Deshalb gibt es keine Einstellung, um sie auszuschalten. Ein Roleplay-Chat fügt beides nicht hinzu.
- In Roleplay und Game stehen Tracker-Werte von Agenten in einem `<context>`-Block, wenn das Preset Abschnitte mit XML umschließt.

### Kontextgröße

Marinara passt den Prompt an die Einstellung **Maximales Kontextfenster** des Modells an und entfernt dafür die ältesten Nachrichten. Bei jedem Öffnen der App fragt Marinara einen Server auf deinem Rechner oder in deinem Netzwerk nach der verwendeten Kontextgröße und trägt sie ein:

| Server | Wo Marinara den Wert ausliest |
| --- | --- |
| llama.cpp | `/props` (der beim Start verwendete Wert für `-c`) |
| KoboldCpp | `/api/extra/true_max_context_length` |
| TabbyAPI | `/v1/model` (`max_seq_len`) |
| text-generation-webui | `/v1/internal/model/info` (`truncation_length`) |
| Ollama | `/api/ps` bei einem laufenden Modell, andernfalls ein in der Modelfile des Modells gesetztes `num_ctx` |
| LM Studio | `/api/v0/models`, bei einem geladenen Modell |
| vLLM oder ein anderer Server | `/v1/models` (`max_model_len` oder `context_length`), wenn keiner der obigen Endpunkte geantwortet hat |

Ein Wert, den du unter **Maximales Kontextfenster** eingibst, gehört dir: Die App ändert ihn nie, und unter dem Feld steht „Von dir festgelegt“. Bei einem vom Server gemeldeten Wert steht dort „Beim Öffnen der App von deinem Server gemeldet“. Auch ein aus der Modellliste übernommener Wert ist entsprechend gekennzeichnet.

Meldet der Server nichts, bekommt das Modell einen angenommenen Wert von 32K (32.768 Tokens). Die Verbindungsseite zeigt ihn als „32K Kontext (angenommen)“, und der Modell-Editor weist unter **Maximales Kontextfenster** darauf hin. Vor dieser Änderung gespeicherte Modelle behalten ihre bisherigen 128K (ebenfalls als angenommen angezeigt, weil Marinara sie nicht von einer eigenen Eingabe unterscheiden kann). Stell den Wert ein, mit dem der Server tatsächlich läuft. Ein Server mit kleinerem Kontext kürzt den Prompt selbst, oft am Anfang. So können Charakterkarte und Anweisungen verloren gehen, ohne dass ein Fehler erscheint.

Professor Mari sendet vor deiner Frage etwa 15.000 Tokens (ihre Anweisungen und Tools). Deshalb braucht sie ein Modell mit mindestens 16K Kontext; 32K lassen Platz für ihre Antworten.

<a id="thinking-models"></a>

### Modelle, die nachdenken

Marinara verbirgt die Gedankengänge eines Modells hinter **Gedanken des Modells ansehen**, wenn sie als `reasoning_content`, in `<think>`-, `<thinking>`- oder `<thought>`-Tags oder mit Gemmas Kanalmarkierungen ankommen. Ergänze andere Umschließungen unter **Thinking-Tags** in **Erweiterte Parameter**. **Reasoning-Aufwand: Aus** sendet `reasoning_effort: "none"` und `chat_template_kwargs: {"enable_thinking": false}`. Das schaltet das Nachdenken in Qwen 3 und ähnlichen Chat-Vorlagen aus. Andere Stufen werden nicht an ein Modell auf deinem eigenen Server gesendet, außer bei einigen Modellfamilien, die sie unabhängig vom Ausführungsort annehmen (etwa Kimi K3 sowie OpenAIs GPT-5 und neuere Modelle). Deshalb zeigt **Erweiterte Parameter** den Reasoning-Aufwand als nicht gesendet an.

### Marinara in Docker

In einem Docker-Container bezeichnet `localhost` den Container selbst, nicht deinen Rechner. So erreichst du einen Modellserver auf dem Rechner, auf dem Docker läuft:

1. Nutze `http://host.docker.internal:11434/v1` (mit dem Port deines Servers). Unter Linux füge zuerst `extra_hosts: ["host.docker.internal:host-gateway"]` beim Dienst in `docker-compose.yml` hinzu.
2. `host.docker.internal` ist eine private Adresse. Setze daher `PROVIDER_LOCAL_URLS_ENABLED=true` wie unter [Einen Server auf einem anderen Rechner erreichen](#reach-a-server-on-another-computer) beschrieben.
3. Lass den Modellserver auch außerhalb von Loopback auf Anfragen warten (zum Beispiel mit `OLLAMA_HOST=0.0.0.0` oder bei llama.cpp mit `--host 0.0.0.0`).

## Verwandte Anleitungen

- [Verbindung zu einem KI-Anbieter herstellen](connecting-to-a-provider.md)
- [Sidecar einrichten](local-model.md)
- [Decision-Modelle](decision-models.md)
- [Referenz zur Server-Konfiguration](../CONFIGURATION.md)
