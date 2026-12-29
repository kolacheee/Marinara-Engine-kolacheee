# Memory Recall und Chat-Zusammenfassungen

Jedes KI-Modell kann immer nur eine begrenzte Textmenge auf einmal lesen. Diese Grenze heißt Kontextfenster. In einem langen Chat fallen die ältesten Nachrichten heraus, und die KI vergisst sie. Marinara Engine (im Folgenden nur Marinara) kann diesen Verlauf auf mehreren Wegen zurückholen. In dieser Anleitung erfährst du, wie du jeden davon einschaltest und Probleme behebst, wenn er nicht funktioniert.

## Welche Gedächtnisfunktion brauche ich?

Fang mit **Memory Recall** an. Es funktioniert ohne zusätzliche Einrichtung, weil **Marinaras eigene Suche** auf deinem Rechner läuft (außer in Lite-Builds und auf Android). Nimm Zusammenfassungen dazu, wenn Chats sehr lang werden.

| Funktion | Was sie tut | Gilt für |
| --- | --- | --- |
| **Memory Recall** | Durchsucht ältere Nachrichten, die nicht mehr in den Prompt passen, nach den Stellen, die zu deiner letzten Eingabe passen, und fügt sie in den Prompt ein. | Alle Modi |
| **Summaries** (Roleplay) | Ersetzt alte Nachrichten durch kurze Rückblicke. | Roleplay |
| **Summaries** (Conversation) | Fasst jeden Tag zusammen, dann jede Woche. Immer an. | Conversation |
| [**Erweiterter Erinnerungsabruf**](advanced-memory.md) | Verwaltet Live-Verlauf, Szenenzusammenfassungen und abgerufene Auszüge gemeinsam. Optional und anstelle von Memory Recall genutzt. | Roleplay und Game Mode |

Memory Recall und Zusammenfassungen erledigen unterschiedliche Aufgaben und können gleichzeitig laufen. Memory Recall und Advanced Memory Recall können das nicht, deshalb wählst du unter **Chat-Einstellungen → Memory Recall** bei **Erinnerungen** zwischen **Aus**, **Einfach** und **Erweitert**.

- **Einfach** ist Memory Recall: Es ruft passende ältere Nachrichten ab und fügt sie dem Prompt hinzu.
- **Erweitert** ist Advanced Memory Recall: Es baut Erinnerungen für lange Roleplay-Chats auf und aktualisiert sie. Die Option erscheint nur in Roleplay und Game Mode. Conversation-Chats bieten **Aus** und **Einfach**.
- **Aus** ruft nichts ab.

Beim Wechsel bleiben die Erinnerungen erhalten, die einer der beiden Modi vorbereitet hat. Game Mode hat Memory Recall und auf Wunsch Advanced Memory Recall (siehe [In Game Mode](advanced-memory.md#in-game-mode)). Eine eigene Zusammenfassungsfunktion hat er nicht.

Die herunterladbaren Agenten [Long-Term Memory](built-in-agents.md#long-term-memory) und [Memory Nag](built-in-agents.md#memory-nag) sind separate Pakete mit eigenen Erinnerungsspeichern.

## Memory Recall

Memory Recall arbeitet mit Embeddings. Ein Embedding ist ein numerischer Fingerabdruck der Bedeutung einer Nachricht. Marinara speichert frühere Nachrichten in kleinen Gruppen, den sogenannten Chunks. Es vergleicht den Fingerabdruck deiner neuen Nachricht mit den gespeicherten Fingerabdrücken und fügt die ähnlichsten Chunks in den Prompt ein.

### Memory Recall aktivieren

1. Öffne einen Chat und klick auf **Chat-Einstellungen**.
2. Such den Abschnitt **Memory Recall**.
3. Setze **Erinnerungen** auf **Einfach**.

Die Einstellung gilt pro Chat. In Conversation-Chats steht sie anfangs auf **Einfach**, ebenso in Roleplay- oder Game-Chats mit aktiver Szene. In allen anderen Chats steht sie anfangs auf **Aus**.

Solange **Erinnerungen** nicht auf **Einfach** steht, legt Marinara für den Chat keine neuen Abschnitte an, außer einer seiner eigenen Agenten liest sie. Die vorhandenen Chunks bleiben erhalten. Wenn du **Einfach** wählst, holt Marinara das im Hintergrund nach und legt Abschnitte aus den Nachrichten an, die in der Zwischenzeit geschrieben wurden. Du kannst weiterchatten. Bei einem langen Chat dauert das einen Moment. Nutzt du für Embeddings eine Verbindung, werden diese älteren Nachrichten dabei an den Dienst geschickt.

Wenn es nicht funktioniert hat: Memory Recall braucht eine Embedding-Quelle (nächster Abschnitt). Legst du keine fest, nutzt Marinara **Marinaras eigene Suche**, die meisten können diesen Abschnitt also überspringen. Prüf, ob **Memory Recall** überhaupt erscheint. Einige Container-Builds, bekannt als Marinara Lite, schalten es vollständig ab.

<a id="set-the-embedding-source-optional"></a>

### Die Embedding-Quelle festlegen (optional)

Memory Recall braucht ein Modell, das die Fingerabdrücke erzeugt. Legst du nichts fest, nutzt Marinara **Marinaras eigene Suche** (siehe unten). Für die meisten ist das die einfachste Lösung. Willst du stattdessen einen Dienst nutzen, legst du ihn an einem Konto fest, nicht in den Chat-Einstellungen.

Bevor du anfängst: Du brauchst eine Verbindung, die Embeddings anbietet. Siehe [Verbindung zu einem KI-Anbieter herstellen](../connections/connecting-to-a-provider.md).

1. Öffne **Verbindungen** und klick auf das Modell, um **Modell bearbeiten** zu öffnen.
2. Klick auf **Mehr** und such **Semantische Suche (Embeddings)**.
3. Trag den Namen eines Embedding-Modells ein, zum Beispiel `text-embedding-3-small`.
4. Optional: Leg unter **Embedding endpoint URL** eine andere Adresse fest.
5. Optional: Leih dir über **Embedding provider** (Embedding-Anbieter) Key und Adresse einer anderen Verbindung. **Same as this provider** (wie dieser Anbieter) behält die eigenen dieser Verbindung.

Manche Dienste bieten keine Embeddings an. Marinara bittet dich dann, eine eigene Embedding-Verbindung zu wählen, etwa eine OpenAI-kompatible, Google oder das eingebaute Modell.

Willst du überall dieselbe Quelle nutzen, wähl sie für die Aufgabe **Embeddings** im Tab **Aufgaben** unter **Verbindungen** (**Aufgaben ›** unter **Hauptmodell**). Verbindungen ohne eigenes Embedding-Modell verwenden sie dann. Die Einstellung einer Verbindung hat weiterhin Vorrang.

Gibt es weder eine Embedding-Verbindung noch einen **Embeddings**-Standard, greift Marinara auf **Marinaras eigene Suche** zurück: ein kleines Modell, das beim ersten Einsatz einmalig heruntergeladen wird und ohne API-Key auf deinem Rechner läuft. Es läuft nicht in Lite-Builds oder auf Android. Für bessere Ergebnisse, besonders in anderen Sprachen als Englisch, lade das eingebaute Embedding-Modell unter **Bibliothek → Verbindungen → Auf dem Gerät → Embeddings** herunter. Es läuft mit dem Programm, das der [Sidecar](../connections/local-model.md)-Download installiert.

Dieselbe Einstellung treibt auch die semantische Suche in Lorebooks an, du richtest sie also einmal für beides ein.

### Gespeicherte Erinnerungen ansehen und verwalten

1. Öffne **Chat-Einstellungen → Memory Recall**.
2. Klick auf **Access memories for this chat**. Das Fenster **Memories for This Chat** öffnet sich. Ist Advanced Memory an, bleibt die Ansicht in der Roleplay-Seitenleiste.

Das Fenster zeigt die Anzahl gespeicherter Chunks und eine grobe Schätzung in Tokens. Jede Chunk-Karte zeigt ihren Zeitraum, die Anzahl der Nachrichten, den Erstellungszeitpunkt und einen Status.

| Status | Bedeutung |
| --- | --- |
| **Vectorized** | Der Fingerabdruck steht und ist durchsuchbar. |
| **Waiting for vector** | Der Fingerabdruck entsteht gerade noch. |
| **Embedding unavailable** | Keine Embedding-Quelle konnte ihn erzeugen. |

Die Symbolleiste hat Symbole zum Exportieren, Importieren, Neuaufbauen und Leeren der Erinnerungen.

- Das Papierkorb-Symbol eines Chunks öffnet **Forget Memory**. Bestätige mit **Forget**.
- Das Symbol zum Leeren aller Erinnerungen öffnet **Clear Memories**. Bestätige mit **Clear**. Das entfernt die Erinnerungen für den Abruf, nicht deine Chat-Nachrichten.
- Das Aktualisieren-Symbol baut jeden Chunk aus den aktuellen Nachrichten neu auf. Nutze es, nachdem du das Embedding-Modell gewechselt hast.
- Der Export speichert eine `.marinara.json`-Datei. Der Import akzeptiert `.json`- oder `.marinara`-Dateien und führt sie mit den vorhandenen Erinnerungen zusammen.

<a id="what-memory-recall-adds"></a>

### Was Memory Recall hinzufügt

Memory Recall holt nur Nachrichten zurück, die nicht mehr im Prompt stehen. Solange der ganze Chat ins Kontextfenster passt, fügt es nichts hinzu, weil die KI bereits jede Nachricht liest. Sobald ältere Nachrichten weggelassen werden, damit der Prompt hineinpasst, durchsucht der Erinnerungsabruf diese Nachrichten.

- Ein Chunk wird nur abgerufen, wenn keine seiner Nachrichten im Prompt steht.
- Auch abgerufene Erinnerungen brauchen Platz. Werden sie hinzugefügt, können dafür die ältesten Nachrichten wegfallen, die sonst noch hineinpassen würden. Der Erinnerungsabruf kann auch diese zurückholen.
- Nachrichten, die wegen **Limit für Kontextnachrichten** wegfallen, gelten als außerhalb des Prompts.
- Aus einem anderen Chat importierte Erinnerungen können jederzeit abgerufen werden.

Damit der Erinnerungsabruf jede frühere Nachricht auswählen kann, schalte **Erinnerungen aus dem ganzen Chat abrufen** ein. Die Option erscheint unter **Erinnerungen**, solange dort **Einfach** eingestellt ist. Erinnerungen wiederholen dann oft Nachrichten, die bereits im Prompt stehen. Die Wiederholungen kosten Tokens. Weil die Erinnerungen vor dem Chatverlauf stehen und sich bei jedem Zug ändern, kann der Prompt-Cache des Dienstes den Verlauf nicht wiederverwenden.

Abgerufene Erinnerungen stehen direkt vor dem Chatverlauf. Um ihre Position selbst festzulegen, füge dem Preset des Chats einen **Memory Recall**-Marker hinzu. Siehe [Abschnitte für den Prompt-Cache anordnen](../prompts/presets.md#order-sections-for-prompt-caching). In einem Conversation-Prompt legt das Makro `{{memories}}` ihre Position fest.

Die Live-Vorschau in [Prompt ansehen](../chats/peek-prompt.md) führt Memory Recall nicht aus. Bei eingeschaltetem Erinnerungsabruf kann sie mehr Verlauf anzeigen, als eine Antwort erhält.

### Wie sich Memory Recall verhält

- Marinara legt nach jeder Antwort im Hintergrund Abschnitte an, solange **Erinnerungen** auf **Einfach** steht. Andernfalls geschieht das nur, wenn der Chat einen [eigenen Agenten](custom-agents.md) nutzt, der **Vectors/embeddings** und die Quelle **Abgerufene Erinnerungen** hat.
- Ein Chunk entsteht erst, wenn mindestens 5 neue Nachrichten vorliegen.
- Schwache Treffer werden übersprungen, der Abruf kann also leer ausgehen, obwohl Erinnerungen vorhanden sind. Für abgerufene Erinnerungen wird nur ein kleiner Teil des Prompts genutzt.
- Nachdem du das Embedding-Modell gewechselt hast, passen alte Chunks nicht mehr. Bau sie neu auf.
- Löschst du die Nachrichten eines Chats, werden auch dessen Chunks gelöscht.

<a id="summaries-in-roleplay"></a>

## Zusammenfassungen in Roleplay

In Roleplay presst der Abschnitt **Summaries** ältere Nachrichten zu kurzen Rückblicken zusammen, den sogenannten Summary Entries. Jeder Eintrag kann von der KI oder von dir geschrieben werden, und jeder lässt sich an- und abschalten.

Öffne **Chat-Einstellungen** und klapp **Summaries** unter **Lorebooks** auf. Am Computer kannst du den Abschnitt in einem eigenen Fenster öffnen. Siehe [Einen Abschnitt in einem eigenen Fenster öffnen](../chats/windows-and-layouts.md#pop-a-section-out-into-its-own-window).

### Einen Summary Entry anlegen

1. Wähl unter **Summary scope** entweder **Last** für die neuesten Nachrichten oder **Range** für einen Nachrichtenbereich.
2. Klick auf **Generate**, damit die KI einen Eintrag schreibt, oder auf **Write**, um selbst einen zu tippen.

Jeder Eintrag zeigt einen Titel, seinen Quellbereich oder die Anzahl der Nachrichten, seinen Zeitraum, falls vorhanden, und eine Token-Schätzung. Der Zeitraum sagt, wann der Eintrag in der Geschichte spielt, etwa „Tag 3, abends“. Die KI füllt ihn aus, wenn ihr Zusammenfassungs-Prompt danach fragt; der eingebaute Prompt tut das. Du kannst ihn auch unter **Bearbeiten** festlegen. Du kannst ihn an- oder abschalten, ausklappen, mit **Edit** bearbeiten oder mit **Delete** (Löschen) entfernen. **Show Inactive** und **Hide Inactive** ändern, was die Liste zeigt. **Activate All** und **Deactivate All** schalten alle Einträge auf einmal um.

Um mehrere Einträge zu ändern, hak sie an (am Computer wählst du mit Shift-Klick einen Bereich aus) und nutze dann **Enable selected** oder **Disable selected**.

Ist **Agentenausgaben prüfen** an, warten KI-Zusammenfassungen auf deine Freigabe. Siehe [Agent-Freigaben und die Agent Suite](approvals-and-agent-suite.md).

### Automatic Summaries

Das Panel **Automatic Summaries** hält die Zusammenfassungen aktuell, während du chattest.

1. Schalte **Enabled** ein.
2. Leg unter **Every** fest, wie viele Nachrichten von dir und der KI zwischen zwei Zusammenfassungen liegen. Der Standard ist 5, möglich sind 1 bis 200.
3. Leg unter **Rückblickend lesen** fest, wie viele der neuesten KI-Antworten eine Zusammenfassung abwartet. Der Standard ist 1: Die neueste Antwort wird erst zusammengefasst, wenn die nächste eintrifft. Ein Swipe ändert so nie eine Antwort, die eine Zusammenfassung bereits abdeckt. 0 schließt die neueste Antwort ein. Möglich sind 0 bis 20.
4. Optional: Klick auf **Ältere Nachrichten zusammenfassen**, um einen älteren Chat zusammenzufassen, der nie Zusammenfassungen hatte. Ein Fortschrittsbalken erscheint. Mit **Stop** brichst du vorzeitig ab.

Jede automatische Zusammenfassung deckt nur Nachrichten ab, die noch keine Zusammenfassung abdeckt. Die Zählung beginnt nach der neuesten bereits abgedeckten Nachricht. Nach **Ältere Nachrichten zusammenfassen** oder einer selbst erstellten Zusammenfassung wartet die nächste automatische also auf die unter **Every** festgelegte Anzahl neuer Nachrichten. In einem Chat ohne Zusammenfassungen deckt die erste automatische nur die neuesten Nachrichten ab. Nutze für den Rest **Ältere Nachrichten zusammenfassen**.

**Ältere Zusammenfassungen automatisch zusammenführen** ist standardmäßig aus. Schalte es ein und setze **Wenn es mehr gibt als** (anfangs 10, Bereich 2–100). Sobald eine neue automatische Zusammenfassung mehr als diese Anzahl eingeschalteter Zusammenfassungen außerhalb von Kapiteln ergibt, werden alle außer der neuesten mit deinem **Prompt zum Zusammenführen** zu einem **Kapitel**. Es behält die abgedeckten Nachrichten in Reihenfolge und trägt in der Liste das Tag **Kapitel**. Kapitel bleiben so, wie sie geschrieben wurden: Spätere Zusammenführungen lassen sie in Ruhe, damit frühe Ereignisse nicht immer wieder zusammengefasst werden und Details verlieren. Erst wenn auch die Kapitel diese Anzahl überschreiten, werden alle außer dem neuesten Kapitel zusammengeführt; dafür braucht es einen langen Chat. Das läuft direkt nach dem Speichern der neuen Zusammenfassung, wenn sich der Zusammenfassungsblock ohnehin ändert, und unterbricht Prompt-Caching nicht zusätzlich. Schlägt es fehl, bleiben die Einträge erhalten.

### Summary Prompt, Summary Provider und Ausgabegröße

- **Summary Prompt**: Klick auf **Edit**, um die Anweisungen zu ändern, die die KI verwendet. Mit **Templates** verwaltest du gespeicherte Prompts über **New template**, **Duplicate**, **Edit** und **Delete**. Vorlagen gelten global: Wählst du in einem Roleplay-Chat eine aus, ändert sich der Prompt für jeden Roleplay-Chat.
- **Summary Provider**: die Verbindung, die die Zusammenfassungen schreibt. Verwendet wird zuerst deine Standard-Agent-Verbindung und danach die Verbindung des Chats selbst.
- **Maximum output size**: wie lang eine Zusammenfassung sein darf. Der Standard sind 4096 Tokens, möglich sind 1 bis 32768.

### Kontextquellen

Was das Zusammenfassungsmodell neben dem Prompt und den zusammenzufassenden Nachrichten erhält, wählst du wie die Kontextquellen eines Agenten. Jede Zusammenfassungsanfrage nennt außerdem alle Charaktere des Chats, auch diejenigen außerhalb der aktuellen Szene, damit die Zusammenfassung die richtigen Namen verwendet. Das gilt für **Generieren**, **Bereich**, **Backfill** und automatische Zusammenfassungen; **Combine** erhält nichts davon.

- **Charaktere**: die Karten aller Charaktere im Chat. **Public Face** sendet nur den Namen und das Public Face jedes Charakters. Standardmäßig an und auf **Public Face** eingestellt.
- **Persona**: die Karte deiner Persona, als **Public Face** oder **Vollständige Karte**. Standardmäßig an und auf **Public Face** eingestellt.
- **Tracker-Daten**: der Tracker zum Stand der letzten zusammenzufassenden Nachricht oder nur die gewählten Abschnitte, dazu Datum, Uhrzeit und Ort an allen Stellen, an denen sie sich innerhalb dieser Nachrichten geändert haben. Standardmäßig aus.
- **Lorebook-Einträge**: immer aktive Einträge und Einträge, deren Schlüsselwörter irgendwo in den zusammenzufassenden Nachrichten vorkommen, unabhängig von der Suchtiefe des Lorebooks. Standardmäßig aus.
- **Autorennotizen**: die aktuellen Autorennotizen des Chats. Standardmäßig aus.

Wie die Anzeigeoptionen unten gelten diese für jeden Roleplay-Chat, bis du sie in einem Chat änderst. **Als Standard speichern** macht dann dessen Auswahl zum Standard, und **Zurücksetzen** stellt diesen wieder her.

### Anzeigeoptionen

- **Summary headers & present range**: kennzeichnet jeden Eintrag im Antwort-Prompt mit Nachrichten, Zeitraum und Titel, etwa `Messages #40–#55 · Day 3 — The harbor`, und nennt die vollständig gesendeten Nachrichten. Diese Zeile steht zusammen mit den Tracker-Daten im Block `<context>` direkt vor der neuesten Nachricht, weil sie sich mit jeder Nachricht ändert. Standardmäßig aus. Gilt für jeden Roleplay-Chat, bis du es in einem Chat änderst. **Als Standard speichern** macht dann dessen Auswahl zum Standard, und **Zurücksetzen** stellt diesen wieder her.
- **Private notes**: lässt Zusammenfassungen Fakten behalten, die nur bestimmte Charaktere kennen. Standardmäßig aus, mit **Als Standard speichern** und **Zurücksetzen** wie oben. Siehe [Private Notizen](#private-notes).
- **Hide summarised messages**: blendet die Originalnachrichten aus, sobald eine Zusammenfassung sie abdeckt. Standardmäßig aus.
- **Recent message tail**: hält so viele der neuesten Nachrichten sichtbar, auch wenn das Ausblenden an ist. Der Standard ist 10. Jede ganze Zahl ab 0 ist möglich. Bei 0 wird der ganze zusammengefasste Block ausgeblendet. Höhere Werte machen Prompts größer und teurer.
- **Collapse hidden messages**: ändert, wie ausgeblendete Nachrichten im Verlauf aussehen.

**Recent message tail** begrenzt zusammengefasste Nachrichten. Eine zusammengefasste Nachricht, die älter ist als diese neuesten Nachrichten, bleibt sofort aus dem Prompt heraus, noch bevor die nächste Zusammenfassung sie ausblendet. Eine ältere Nachricht, die noch keine Zusammenfassung abdeckt, wird weiterhin gesendet, weil sie sonst verloren ginge. Gibt es solche Nachrichten, zeigt Summaries unter dieser Einstellung an, wie viele es sind. Klick auf **Ältere Nachrichten zusammenfassen**, um sie zusammenzufassen.

Ist **Drop old messages in steps** an (Chat-Einstellungen → Erweiterte Parameter), zählt das Ende der letzten Nachrichten von der neuesten durch eine Zusammenfassung abgedeckten Nachricht zurück statt von der neuesten Nachricht. Zusammengefasste Nachrichten verlassen den Prompt dann nur in dem Zug, in dem eine neue Zusammenfassung gespeichert wird. Der Anfang des Chat-Verlaufs bleibt so zwischen Zusammenfassungen gleich, und das Prompt-Caching verwendet ihn weiter. Siehe [Alte Nachrichten schrittweise entfernen](../prompts/generation-parameters.md#drop-old-messages-in-steps).

<a id="private-notes"></a>

### Private Notizen

Manche Fakten kennen nur bestimmte Charaktere: ein Geheimnis, eine Lüge, von der nur der Lügner weiß, oder eine Szene, die ein anderer Charakter verpasst hat. Mit **Private notes** darf das Zusammenfassungsmodell solche Fakten als private Notizen zu einem Eintrag hinzufügen und jeweils die Charaktere nennen, die davon wissen. Eine Notiz nennt Charaktere beim Namen; Namen, die zu keinem Charakter im Chat passen, werden entfernt, und eine Notiz ohne bekannten Namen wird ebenfalls entfernt.

Im Antwort-Prompt sieht jeder Charakter nur die Notizen, die ihn nennen, nach dem gemeinsamen Zusammenfassungstext, als ein Block pro Charaktergruppe, zum Beispiel `[Known only to Kaito: Kaito took the key from the desk.]`. In einem Gruppenchat mit zusammengeführten Antworten teilen sich die gemeinsam antwortenden Charaktere einen Prompt: Jeder Block erscheint einmal, gekennzeichnet mit den Charakteren, die er nennt, und das Modell erfährt, wer ihn kennt, statt dass der Block nur diesen Charakteren gezeigt wird. Notizen werden anhand des Charakternamens zugeordnet, deshalb teilen sich zwei Charaktere mit demselben Namen ihre Notizen. Agenten, die die Chat-Zusammenfassung erhalten, Advanced Memory und die Embeddings der Zusammenfassung sehen private Notizen nie. Ein Agent, der den Antwort-Prompt bearbeitet, liest diesen Prompt so, wie er ist, Notizen eingeschlossen.

Solange **Private notes** an ist, bekommt die Karte **Summary Prompt** einen Tab **Private notes**. Sein Prompt erklärt dem Zusammenfassungsmodell, was privat ist und wie es jede Notiz schreiben soll. Der eingebaute Prompt verlangt Fakten in der dritten Person, mit einer kurzen tatsächlich gesprochenen Zeile des Charakters, wenn sie dessen Sprechweise zeigt, damit diese später nachgebildet werden kann. Wähl **Bearbeiten**, um den Prompt direkt zu ändern, etwa damit jeder Charakter eine Erinnerung in der Ich-Form führt; das funktioniert auch in einem Chat mit nur einem Charakter. **Auf Standard zurücksetzen** stellt den eingebauten Prompt wieder her. Die App fügt das Antwortformat nach deinem Prompt hinzu, sodass dessen Bearbeitung das Lesen der Notizen nicht beeinträchtigt. Der Prompt gilt für jeden Chat; der Import-Prompt von Long-term memory erhält ihn nie.

Klapp einen Eintrag auf, um seine Notizen zu lesen. Unter **Bearbeiten** änderst du den Text einer Notiz, wählst, wer sie kennt, fügst mit **Add private note** eine Notiz hinzu oder löschst eine. Ein Eintrag kann Notizen enthalten und keinen Zusammenfassungstext.

Werden Einträge zusammengeführt, wird nur der Zusammenfassungstext gekürzt. Ihre Notizen werden unverändert übernommen, jeweils mit dem Eintrag gekennzeichnet, aus dem sie stammen, etwa `Messages #12–#20 — The harbor`. Einträge, die zusammen mehr als 50 Notizen enthalten, lassen sich nicht zusammenführen. Lösch zuerst einige Notizen.

Schaltest du **Private notes** aus, entstehen keine neuen Notizen. Bereits gespeicherte Notizen bleiben in ihren Einträgen und erreichen weiterhin ihre Charaktere; lösch sie unter **Bearbeiten**, um sie zu entfernen. Ist Advanced Memory an, bekommen Antworten die Zusammenfassungen über Advanced Memory, das nur ihren gemeinsamen Text verwendet, deshalb erhält kein Charakter die privaten Notizen.

<a id="semantic-retrieval"></a>

### Semantischer Abruf

Lange Chats sammeln viele Zusammenfassungen. Mit **Semantischer Abruf** behält eine Antwort die neuesten Zusammenfassungen und ruft nur ältere ab, die zum aktuellen Geschehen passen, statt alle zu senden. Dafür braucht sie dieselbe Embedding-Quelle wie Memory Recall (siehe [Embedding-Quelle festlegen](#set-the-embedding-source-optional)). Ist Advanced Memory an, übernimmt es den Abruf von Zusammenfassungen, und diese Einstellung wird nicht verwendet.

- **Recent summaries** bleiben immer erhalten.
- **Older summaries** legt fest, wie viele ältere Zusammenfassungen eine Antwort abrufen darf.
- **Relevance threshold** verwirft abgerufene Zusammenfassungen, die zu schwach passen.

Eine Antwort bekommt beide Arten im Abschnitt **Chat Summary** des Presets, die abgerufenen zuerst. Um die abgerufenen an eine andere Stelle zu senden, etwa nach dem Chat-Verlauf, füge dem Preset einen Marker **Older Summaries** hinzu. Siehe [Abgerufene Zusammenfassungen mit Older Summaries verschieben](../prompts/presets.md#move-recalled-summaries-with-older-summaries).

Zum Vergleich mit der Unterhaltung wandelt Marinara jede Zusammenfassung in einen Vektor (ein Embedding) um und speichert ihn mit dem Chat. Solange der semantische Abruf an ist, bekommt jede Zusammenfassung kurz nach dem Speichern oder Bearbeiten ihren Vektor – ob selbst geschrieben, automatisch erstellt, nachgetragen oder zusammengeführt. Unter den Reglern zeigt Chat Summary, wie viele Zusammenfassungen einen haben, etwa `12/15 summaries vectorized`, und welches Embedding-Modell sie erstellt:

- **N fehlende vektorisieren** erstellt die fehlenden Vektoren jetzt. Nutze es nach dem Einschalten des semantischen Abrufs in einem Chat mit vorhandenen Zusammenfassungen.
- **Alle neu vektorisieren** erstellt alle Vektoren neu. Nutze es nach einem Wechsel des Embedding-Modells.

<a id="see-which-summaries-a-reply-used"></a>

### Welche Zusammenfassungen eine Antwort verwendet hat

Unter **Chat Summary** listet **Aktiver Kontext** in den **Chat-Einstellungen** die Zusammenfassungen auf, die in die letzte Antwort eingeflossen sind, genauso wie Lorebook-Einträge. Die Zählerzeile nennt ihre Anzahl und den ungefähren Token-Verbrauch. **Chat Summary** in der Liste oben öffnet das Chat-Summary-Panel.

- **RECALLED**: eine ältere Zusammenfassung, die der semantische Abruf zurückgeholt hat, mit ihrem Ähnlichkeitswert, etwa `Vector 0.312`.
- **RECENT**: eine der neuesten Zusammenfassungen, die der semantische Abruf immer behält.
- **ALWAYS**: gesendet, weil der semantische Abruf aus ist oder zwar an ist, aber keine Auswahl treffen konnte (etwa ohne Embedding-Quelle).

Abgerufene Zusammenfassungen stehen zuerst, danach die neuesten. Jede Zeile zeigt die abgedeckten Nachrichten, etwa `#12–#40`, und eine Zeile `Known only to …` für jede Charaktergruppe, die ihre privaten Notizen nennen. Wähl eine Zeile, um ihren Text und ihre Notizen zu lesen. **Öffnen** führt zu diesem Eintrag im Chat-Summary-Panel.

Eine Antwort aus einer älteren Marinara-Version hat keine solche Aufzeichnung. Bis zur nächsten Antwort zeigt Aktiver Kontext die Zusammenfassungen, die jede Antwort erhält, und kennzeichnet die Liste als Schätzung; abgerufene Zusammenfassungen erscheinen nach dieser Antwort. Ist Advanced Memory an, zeigt Aktiver Kontext nur eine Zeile statt einzelner Einträge, weil Advanced Memory entscheidet, was jede Antwort erhält.

<a id="when-messages-change"></a>

### Wenn sich Nachrichten ändern

Jeder Zusammenfassungseintrag merkt sich den Text der Nachrichten, die er abdeckt. Wenn du eine davon bearbeitest, zu einer anderen Version swipest oder sie löschst, zeigt der Eintrag **Messages changed**. Das Aus- oder Einblenden einer Nachricht zählt nicht. Bei älteren Einträgen beginnt die Erfassung erst, wenn Chat Summary sie erstmals prüft; frühere Änderungen werden deshalb nicht angezeigt.

Ein markierter Eintrag bietet zwei Schaltflächen. Nichts ändert sich, bis du eine wählst:

- **Re-summarize** schreibt den Eintrag aus seinen Nachrichten neu, einschließlich der von ihm ausgeblendeten, mit dem aktuellen **Summary Prompt** und den Kontextquellen. Eine Nachricht, die du selbst vor der KI verborgen hast, bleibt außen vor, und der Eintrag deckt sie nicht mehr ab. Der Eintrag behält seinen Listenplatz, bleibt an oder aus und behält die Nachrichten, die er ausgeblendet hat. Hast du den Eintrag von Hand bearbeitet, fragt Chat Summary zuerst nach, weil deine Änderungen ersetzt werden. Das gilt auch für Einträge aus der Zeit vor Beginn der Erfassung, da nicht erkennbar ist, ob sie bearbeitet wurden. Mit **Private notes** ersetzen die neuen Notizen die alten; ist es aus, behält der Eintrag seine Notizen. Ein Eintrag mit mehr als 500 Nachrichten lässt sich nicht neu zusammenfassen.
- **Keep as is** lässt den Text unverändert und entfernt die Markierung, bis sich die Nachrichten wieder ändern.

Wird ein markierter Eintrag zusammengeführt, ist auch das Ergebnis markiert. Mit Advanced Memory werden Einträge nie markiert: Advanced Memory hält seine eigenen Zusammenfassungen aktuell.

### Nachrichten löschen

Wenn du Nachrichten löschst, werden auch die Zusammenfassungseinträge aktualisiert – unabhängig davon, ob die Nachrichten in den Tab **Papierkorb** verschoben werden:

- Ein Eintrag, dessen Nachrichten alle gelöscht werden, wird mit ihnen gelöscht.
- Löschst du die letzten Nachrichten des Chats, wird auch jeder Eintrag gelöscht, der eine davon abdeckt, so wie **Ab hier verzweigen** solche Einträge auslässt. Ein Eintrag, den du unter **Letzte** mit **Schreiben** selbst verfasst hast, deckt keine Nachrichten ab und bleibt deshalb erhalten.
- Ein Eintrag, der einige seiner Nachrichten verliert, während andere erhalten bleiben, bleibt unverändert und zeigt **Messages changed**. Siehe [Wenn sich Nachrichten ändern](#when-messages-change).

Verbleibende Nachrichten, die ein gelöschter Eintrag verborgen hat, werden wieder angezeigt – genauso, als hättest du den Eintrag selbst gelöscht. Wenn du Nachrichten aus dem Tab **Papierkorb** wiederherstellst, kommen ihre Einträge nicht zurück.

### Gruppenchats mit zusammengeführten Antworten

In einem Gruppenchat mit zusammengeführten Antworten spricht eine einzige Antwort für alle Charaktere. Ein Teil eines Eintrags, der für bestimmte Charaktere geschrieben ist, etwa `{{#if char == "Kaito"}}…{{/if}}`, bleibt für jeden Charakter erhalten, für den er gilt, und wird mit den Charakteren gekennzeichnet, die ihn kennen, etwa „known only to Kaito“ (nur Kaito bekannt). Teile, die nur der **Narrator** (Erzähler) von Advanced Memory erhält, bleiben außen vor. In Gruppenchats, in denen die Charaktere einzeln nacheinander antworten, und in Chats mit nur einem Charakter liest jeder Charakter die Einträge wie bisher, und der Narrator liest jeden Teil.

## Zusammenfassungen in Conversation

Conversation-Chats fassen jeden Kalendertag zusammen und bündeln abgeschlossene Wochen dann zu einer Wochenzusammenfassung. Der Prompt enthält danach nur noch die Wochenzusammenfassungen, die Tageszusammenfassungen der laufenden Woche und die heutigen Nachrichten. Das läuft von allein und lässt sich nicht abschalten.

### Zusammenfassungen bearbeiten

1. Öffne einen Conversation-Chat und klick auf **Chat-Einstellungen**.
2. Such **Summaries**.
3. Klick auf **Zusammenfassungen bearbeiten**.

Das Fenster listet zuerst die Wochen auf, danach die Tage, die noch nicht zu einer Woche zusammengefasst wurden. Klapp einen Eintrag auf, um den Text unter **Zusammenfassung** und die Zeilen unter **Wichtige Details** zu bearbeiten.

### Festlegen, wann ein Tag endet

- **Stunde des Tageswechsels**: die Stunde, ab der für Zusammenfassungen ein neuer Tag beginnt. Der Standard ist 4 AM. Du kannst jede Stunde von 12 AM (Mitternacht) bis 11 AM wählen. Nachrichten vor dieser Uhrzeit zählen zum Vortag. Wähl eine Zeit, zu der du nicht chattest. Änderst du sie, obwohl schon Zusammenfassungen existieren, warnt dich Marinara, dass ältere Zusammenfassungen die vorherige Stunde verwendet haben.
- **Ende der letzten Nachrichten**: wie viele der neuesten Nachrichten von heute wortgetreu erhalten bleiben, nachdem sie zusammengefasst wurden. Der Standard ist 10. Höhere Werte machen Prompts größer und teurer.

### Fehlende Tage nachtragen

Ein Tag kann ohne Zusammenfassung bleiben, etwa nachdem du einen alten Chat importiert hast. Im Fenster hat das Panel **Fehlende Zusammenfassungen** eine Schaltfläche **Nachholen**. Sie versucht es für bis zu 14 zurückliegende Tage auf einmal erneut. Wechselst du das Modell für die Zusammenfassungen, werden vorhandene Tages- oder Wocheneinträge nicht neu geschrieben.

## Advanced Memory Recall (Roleplay und Game Mode)

<a id="fixing-memory-problems"></a>
<a id="optional-decision-model"></a>
<a id="deciding-who-sees-new-messages"></a>
<a id="turn-it-on"></a>
<a id="settings"></a>
<a id="prepare-existing-history"></a>
<a id="re-scan-scenes"></a>
<a id="character-recollections"></a>
<a id="in-game-mode"></a>
<a id="advanced-memory-reference"></a>
<a id="how-scenes-are-detected-and-summarized"></a>
<a id="the-live-window-and-the-budget"></a>
<a id="what-recall-returns"></a>
<a id="access-memories-for-this-chat"></a>
<a id="who-can-read-a-scene"></a>
<a id="how-decision-recall-works"></a>
<a id="preset-placement"></a>
<a id="limits"></a>

Advanced Memory Recall ist ein optionaler Modus, der das Live-Verlaufsfenster, Kontinuitätszusammenfassungen und alte Auszüge gemeinsam verwaltet. Er teilt den Chat in Szenen auf, fasst jede abgeschlossene Szene zusammen und ruft für jede Antwort die Szenen und genauen Nachrichten ab, auf die es ankommt. Er läuft ohne den Schalter Agents und braucht keinen herunterladbaren Agenten. Einrichtung, Einstellungen und Referenz stehen in einer eigenen Anleitung: siehe [Advanced Memory Recall](advanced-memory.md). Du kannst auch direkt zu [Gedächtnisprobleme beheben](advanced-memory.md#fixing-memory-problems), [Optionales Decision-Modell](advanced-memory.md#optional-decision-model) oder [Entscheiden, wer neue Nachrichten sieht](advanced-memory.md#deciding-who-sees-new-messages) springen. Wie das funktioniert, erfährst du in der [Advanced-Memory-Referenz](advanced-memory.md#advanced-memory-reference).

<a id="troubleshooting"></a>

## Fehlerbehebung

| Problem | Lösung |
| --- | --- |
| Memory Recall ruft nichts ab | Prüf, ob eine Embedding-Quelle eingerichtet ist. Zeigen die Chunks **Embedding unavailable**, leg ein Modell unter **Semantic search (embeddings)** fest oder nutze das eingebaute Modell. Siehe [Sidecar einrichten](../connections/local-model.md). |
| Chunks zeigen **Waiting for vector** | Gib ihnen etwas Zeit. Fingerabdrücke werden nach Antworten erstellt, solange **Erinnerungen** auf **Einfach** steht. |
| Nichts scheint zu passen | Der Abruf ergänzt nur eng passende Erinnerungen. Dass nichts dazukommt, ist normal. |
| Memory Recall fügt nichts hinzu, solange der Chat kurz ist | Das ist zu erwarten. Der Erinnerungsabruf fügt nur Nachrichten hinzu, die nicht mehr ins Kontextfenster passen. Siehe [Was Memory Recall hinzufügt](#what-memory-recall-adds). |
| Der Abruf ist nach einem Wechsel des Embedding-Modells schlechter geworden | Nutze das Symbol zum Neuaufbauen in **Memories for This Chat**. |
| Es entstehen keine Zusammenfassungen | Der Chat braucht eine funktionierende Textverbindung. **Summaries** in Roleplay nutzt den **Summary Provider**. Funktioniert keine, entfällt die Generierung. |
| KI-Zusammenfassungen erscheinen nie | **Agentenausgaben prüfen** wartet vielleicht auf deine Freigabe. |
| Eine Zusammenfassung hängt fest | Fehlgeschlagene Zusammenfassungen werden nach einer Weile erneut versucht. Starte **Ältere Nachrichten zusammenfassen** (Roleplay) oder **Backfill** (Conversation). |

Für andere Probleme siehe [Fehlerbehebung in Marinara Engine](../TROUBLESHOOTING.md).

## Verwandte Anleitungen

- [Sidecar einrichten](../connections/local-model.md)
- [Verbindung zu einem KI-Anbieter herstellen](../connections/connecting-to-a-provider.md)
- [Conversation Mode: Erste Schritte](../conversation/getting-started.md)
- [Roleplay Mode: Erste Schritte](../roleplay/getting-started.md)
- [Fehlerbehebung in Marinara Engine](../TROUBLESHOOTING.md)
