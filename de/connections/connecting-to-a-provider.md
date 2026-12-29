# Verbindung zu einem KI-Anbieter herstellen

Zum Chatten braucht Marinara Engine ein KI-Modell. Du kannst eine Verbindung für einen KI-Dienst hinzufügen, seinen API-Key einfügen und ein Modell wählen. Ein API-Key ist ein geheimer Code des Dienstes, mit dem Marinara dein Konto dort nutzen kann. Behandle ihn wie ein Passwort. Marinara bietet außerdem **Sidecar**, das eingebaute Modell, das auf dem Rechner läuft, auf dem Marinara läuft. Es braucht keinen Key, ist aber für Hilfsaufgaben gedacht, nicht für deine Chats. Siehe [Sidecar einrichten](local-model.md).

> **Ist das kostenlos?** Marinara ist kostenlos. Der KI-Dienst ist es meist nicht: Die meisten Dienste rechnen nach Nutzung ab oder verlangen Guthaben, bevor ein Key funktioniert. So startest du kostenlos:
>
> - **AI Horde** braucht keine Registrierung. Marinara trägt den anonymen Key für dich ein. Freiwillige betreiben die Modelle, daher können Antworten in einer Warteschlange warten. Mit einem kostenlosen AI-Horde-Konto wartest du weniger.
> - **OpenRouter** hat kostenlose Modelle (in der Liste mit **Kostenlose Modelle** markiert). Du brauchst ein kostenloses Konto und einen Key. OpenRouter begrenzt, wie viele Anfragen kostenlose Modelle pro Minute und pro Tag annehmen. Siehe [Die Limits von OpenRouter](https://openrouter.ai/docs/api-reference/limits).
> - **Sidecar** kostet nichts, ist aber für gute Chats oder Roleplay zu klein. Es ist für Hilfsaufgaben wie Tracker und Szeneneffekte gedacht.

## Eine Verbindung hinzufügen

Bevor du anfängst, hol dir einen API-Key von dem Dienst, den du nutzen willst. Nachdem du einen Dienst gewählt hast, hat der Schritt für den Key einen Link **Where do I find my key?** (Wo finde ich meinen Key?). Für die gängigen Dienste öffnet er diese Seiten.

- AI Horde (kostenlos, funktioniert ohne Konto): [aihorde.net/register](https://aihorde.net/register)
- OpenRouter (hat kostenlose Modelle): [openrouter.ai/keys](https://openrouter.ai/keys)
- LinkAPI: [linkapi.ai](https://linkapi.ai/)
- NanoGPT: [nano-gpt.com/api](https://nano-gpt.com/api)
- OpenAI: [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
- Anthropic: [console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys)
- Google Gemini: [aistudio.google.com/apikey](https://aistudio.google.com/apikey)

Bei den meisten Diensten musst du dich erst registrieren, bei manchen auch Guthaben aufladen, bevor ein Key funktioniert. Andere Dienste findest du unter [Unterstützte KI-Anbieter](providers-reference.md). Wie du ein Modell auf deinem eigenen Rechner nutzt, steht unter [Ein lokales oder selbst gehostetes Modell verbinden](local-self-hosted.md).

1. Öffne **Bibliothek → Verbindungen**. (Klick oben rechts auf **Bibliothek** und dann auf **Verbindungen**. Oder drück <kbd>Ctrl</kbd>+<kbd>K</kbd> und tipp `connections` ein. Auf einem Handy oder Tablet tippst du zum Suchen auf den Titel in der oberen Leiste.)
2. Klick auf **Neue Verbindung**. Wähl oben, wo das Modell läuft:
   - **Onlinedienst**: ein gehosteter Dienst wie OpenAI, Anthropic, Google oder OpenRouter mit seinem Schlüssel. Diese Anleitung folgt dieser Auswahl.
   - **Proxy**: jede OpenAI-kompatible Adresse (eine eigene URL), etwa ein Proxy, den jemand mit dir geteilt hat, oder ein Dienst, der nicht in der Liste steht. Deine eigene OpenAI-kompatible Adresse gehört hierher, auch wenn sie eigentlich kein Proxy ist. Siehe [Einen Proxy hinzufügen](#adding-a-proxy).
   - **Auf diesem Rechner**: ein Server, den du selbst betreibst, etwa Ollama oder LM Studio. Siehe [Ein lokales oder selbst gehostetes Modell verbinden](local-self-hosted.md).

   Marinara merkt sich deine Auswahl auf diesem Gerät. Beim ersten Mal öffnet sich **Proxy**, oder **Onlinedienst**, wenn du noch keine Chat-Verbindung hast.
3. Unter **Onlinedienst** zeigt die Liste **Empfohlen**, dann **Abonnements** und **Dienste A–Z**. Die Tabs unter dem Suchfeld (**Text**, **Bild**, **Video**, **Stimme**, **Entscheidung** und **Musik**) grenzen die Liste ein. Unter **Text** findest du die Chat-Dienste. Klick auf den gewünschten Dienst oder tipp in **Dienste suchen oder Schlüssel einfügen**. Du kannst deinen Schlüssel auch dort einfügen: Beginnt er mit `sk-ant-` (Anthropic), `sk-or-` (OpenRouter), `sk-proj-` (OpenAI), `AIza` (Google) oder `pst-` (NovelAI), öffnet sich der zugehörige Dienst mit dem eingetragenen Schlüssel. Marinara liest nur den Anfang des Schlüssels und sendet ihn zur Erkennung nirgendwohin. Bei anderen Schlüsseln, darunter die einfachen `sk-`-Schlüssel vieler Dienste, musst du den Dienst selbst auswählen. Solange du noch keine Chat-Verbindung hast, zeigt der Tab **Text** nur die Dienste unter **Empfohlen**. Klick auf **Alle Dienste anzeigen**, um die übrigen zu sehen.
4. Füge deinen Key unter **API-Schlüssel** ein, falls er noch nicht dort steht. Klick auf die Schaltfläche mit dem Auge, um zu prüfen, ob du den Key vollständig eingefügt hast. Bei **AI Horde** ist der anonyme Key bereits eingetragen.
5. Klick auf **Verbinden**. Marinara testet den Key und liest die Modelle des Dienstes ein.
6. Eine Karte meldet **… ist verbunden**. Unter **In … gefunden – verwenden für:** steht jede Zeile für eine Aufgabe, etwa **Main** oder **Bilder**. Main ist die Aufgabe, deine Chat-Antworten zu schreiben. Hak die Aufgaben an, die das von Marinara gefundene Modell nutzen sollen. Hat der Dienst keine Modellliste, gib die Modell-ID in der Zeile ein.
7. Klick auf **Fertig**. Eine Meldung zeigt, welche Aufgaben die Verbindung jetzt übernimmt, und bietet **Rückgängig** an. Oder klick auf **Vorerst überspringen**, um die Verbindung ohne Aufgabenzuweisung zu behalten.

Das siehst du jetzt: Die Verbindungsseite zeigt die Karte der Verbindung, und oben unter **Hauptmodell** steht das Modell, das deine Antworten schreibt. Starte einen Chat und schick eine Nachricht: Kommt eine Antwort, funktioniert alles.

An zwei anderen Stellen öffnet sich dasselbe Fenster, aber der Abschluss ist anders:

- **Aus einem neuen Chat heraus** zeigt das Fenster nach **Verbinden** die Modelle des Dienstes. Modelle mit **Empfohlen** stehen oben. Klick auf eines oder tipp einen Namen in **Suchen oder Modell-ID eingeben…** und klick dann auf **Chat starten**. Der Chat nutzt dieses Modell. **… zu meinem Hauptmodell machen** (oder **… als Hauptmodell festlegen**) macht es außerdem zu deinem Main-Modell.
- **Aus der Modellliste einer Aufgabe heraus** kehrt das Fenster zu dieser Aufgabe zurück. Das neue Modell steht in ihrer Liste.

Wenn es nicht funktioniert hat:

- **The key was not accepted. Check that you copied all of it.** Füge den Key erneut ein und klick auf **Try again** (erneut versuchen). Der Key muss von dem Dienst stammen, den du gewählt hast.
- **The service is busy, or your credit is used up.** Lade auf der Website des Dienstes Guthaben auf, oder warte und versuch es erneut.
- **Marinara could not reach** den Dienst. Prüf deine Internetverbindung und klick dann auf **Try again**.

<a id="adding-a-proxy"></a>

### Einen Proxy hinzufügen

Ein Proxy ist ein Server, der deine Anfragen an ein Modell weiterleitet, etwa ein Reverse-Proxy einer Community. Die meisten Proxys akzeptieren das Anfrageformat von OpenAI. Nutze den Tab **Proxy** auch für jede andere OpenAI-kompatible Adresse: ein Gateway, einen gehosteten Dienst, der nicht in der Liste steht, oder eine eigene URL, die dir jemand gegeben hat.

1. Klick unter **Bibliothek → Verbindungen** auf **Neue Verbindung** und dann auf **Proxy**.
2. Gib unter **Serveradresse** die Adresse des Proxys ein, etwa `https://proxy.example.com/v1`.
3. Hast du für den Proxy ein Passwort oder einen Schlüssel erhalten, füge ihn unter **API-Schlüssel (optional)** ein.
4. Klick auf **Verbinden**. Marinara liest die Modellliste des Proxys. Wähl dann wie in Schritt 6 oben die Aufgaben aus, die er übernehmen soll.

Einen Proxy, der nur das Format von Claude oder Gemini versteht, richtest du unter **Onlinedienst** ein: Wähl **Anthropic** oder **Google Gemini** und gib dann unter **Weitere Optionen → Adresse** die Adresse des Proxys ein.

**Verbindung bearbeiten** nennt vor dem Dienstnamen, wo das Modell der Verbindung läuft (**Onlinedienst**, **Proxy** oder **Auf diesem Rechner**). Das richtet sich nach der Adresse, nicht nach dem Tab, den du verwendet hast: Eine Adresse auf diesem Rechner wie `http://127.0.0.1:5001/v1` zeigt **Auf diesem Rechner**, auch wenn du sie unter **Proxy** hinzugefügt hast.

<a id="optional-connection-fields"></a>

### Optionale Verbindungsfelder

Lass diese Felder leer, solange du sie nicht brauchst. Beim Schritt für den Key ist der Name der Fenstertitel: Klick darauf, um ihn zu ändern. Die übrigen Felder findest du in diesem Schritt unter **Weitere Optionen**.

- **Name (optional)**: der Name, den die Connections-Seite anzeigt. Er steht oben als Fenstertitel; überschreib ihn dort. Leer bedeutet: der Name des Dienstes oder bei einer OpenAI-kompatiblen Adresse unter **Proxy** die Adresse selbst (etwa `127.0.0.1:5001`). Eine zweite Verbindung für denselben Dienst bekommt die letzten 4 Zeichen ihres Keys, etwa `OpenAI · …a1b2`.
- **Adresse**: wohin Marinara die Anfragen schickt. Nur bei einem unter **Online-Dienst** gewählten Dienst steht es unter **Weitere Optionen**; unter **Proxy** und **Auf diesem Computer** ist es das Feld **Serveradresse** oben. Ist das Feld leer, nutzt Marinara die eigene Adresse des Dienstes. Füll es nur für einen Proxy, ein Gateway oder einen Server aus, den du selbst betreibst. Dienste mit Anmeldung auf deinem Rechner zeigen es nicht an. Bei einem Dienst, der das OpenAI-Chat-Format nutzt, funktioniert auch eine vollständige Adresse mit `/chat/completions` am Ende. Marinara nutzt für jede Anfrage den Teil davor.
- **Requests per minute** (Anfragen pro Minute): bremst Marinara bei dieser Verbindung. Leer bedeutet kein Limit. Erlaubt sind Werte von 1 bis 600.
- **Parallele Anfragen**: wie viele Anfragen gleichzeitig laufen. Leer bedeutet kein Limit – außer bei einer OpenAI-kompatiblen Verbindung auf deinem eigenen Rechner oder in deinem Heimnetzwerk (oder einer als selbst gehostet markierten Verbindung). Dort bedeutet leer: zwei Anfragen gleichzeitig. Erlaubt sind Werte von 1 bis 16. Warten Anfragen auf einen freien Platz, kommen sie in dieser Aufgabenreihenfolge dran: zuerst Agenten, die vor der Antwort laufen, dann die Antwort, dann Agenten, die parallel dazu oder danach laufen, und schließlich alles andere. Bei zwei oder mehr parallelen Anfragen bleibt immer ein Platz für die Antwort frei.

Manche Dienste nutzen statt eines Keys eine Anmeldung auf deinem Rechner. Sie tragen die Markierung **Sign in** und haben kein Key-Feld. Siehe [Abo-Verbindungen für Claude, ChatGPT und Grok](subscription-clis.md). Für einen Server auf deinem eigenen Rechner siehe [Ein lokales oder selbst gehostetes Modell verbinden](local-self-hosted.md). Nach einem fehlgeschlagenen Test erscheint **Continue anyway** (trotzdem fortfahren). Damit speicherst du die Verbindung ohne bestandenen Test.

<a id="adding-a-music--sound-effects-connection"></a>

### Eine Verbindung für Musik & Soundeffekte hinzufügen

Eine Verbindung für **Musik & Soundeffekte** komponiert Musik und Soundeffekte für Game Mode, die **Sound-Cues** in Roleplay und Agenten wie Gacha Forge. Sie ist unabhängig von den Sprachverbindungen, die Nachrichten vorlesen.

1. Klick unter **Bibliothek → Verbindungen** auf **Neue Verbindung** und dann auf den Tab **Musik**. Die Liste zeigt **ElevenLabs**, **SunoAPI** und **Eigener Musikserver**.
2. Klick auf deinen Dienst.
3. Füge seinen API-Key ein. Bei **Eigener Musikserver** gib zuerst die **Serveradresse** ein. Der Key ist optional.
4. Klick auf **Verbinden**. Marinara speichert die Verbindung, ohne den Key zu testen. Soundeffekte sind an. Musik ist bei **ElevenLabs** und **Eigener Musikserver** an. Bei SunoAPI bleibt Musik aus, bis du im nächsten Schritt die Callback-URL ergänzt. Bei **ElevenLabs** schließt sich das Fenster, und die Verbindung ist bereit.
5. Bei **SunoAPI** oder **Eigener Musikserver** öffnet sich der Modell-Editor der Verbindung. Gib für SunoAPI die **Callback-URL für SunoAPI-Musik** ein und schalte **Musikgenerierung** ein. Für deinen eigenen Server wählst du das **API-Format der Generierung** und gibst die Endpunktpfade ein. Speichere anschließend.

Deine erste Verbindung für Musik & Soundeffekte wird zum Standard. Die Game-Einrichtung nutzt sie über **Standardverbindung für Musik & Soundeffekte verwenden**. Um den Key zu prüfen, öffne das Modell der Verbindung mit **Modell bearbeiten** und klick auf **Testmusik generieren**. Jeder Testtitel kann bei deinem Dienst Geld kosten. Einzelheiten zu den Diensten stehen unter [Musik & Soundeffekte](providers-reference.md#music--sound-effects).

### Einen Chat ohne Verbindung starten

Startest du einen Chat, bevor du ein Modell hast, öffnet Marinara zuerst das Fenster **Neue Verbindung**. Klick nach **Connect** auf ein Modell und dann auf **Start chatting**.

## Die Connections-Seite

Verbindungen verwaltest du auf der Seite **Verbindungen** (**Bibliothek → Verbindungen**). Der Eintrag **Verbindungen** in der Bibliotheksliste zeigt, wie viele Verbindungen du hast. Von oben nach unten zeigt sie:

- **Importieren** (eine Verbindungsdatei laden), die Export-Schaltfläche und **Neue Verbindung**.
- **Hauptmodell**: das Modell, das deine Antworten schreibt. Klick darauf, um ein anderes zu wählen. Darunter steht, welche Aufgaben Main nutzen und welche ein eigenes Modell haben, mit **Aufgaben ›**. **Aufgaben ›** öffnet die Seite **Aufgaben** (siehe [Das Modell für jede Aufgabe wählen](#choosing-the-model-for-each-job)). Braucht eine Aufgabe ein Modell, zeigt die Zeile, wie viele Aufgaben den Hinweis **erfordern Aufmerksamkeit** tragen.
- Eine Karte pro Verbindung. Sie listet die Modelle auf, die du mit einem Stern markiert hast, und deren Aufgaben (etwa **Main** oder **Agenten**). **Alle … Modelle durchsuchen** unten auf der Karte öffnet die vollständige Liste der Verbindung. **Schlüssel, Adresse, Guthaben ›** (oder **Schlüssel korrigieren**, wenn der Key fehlt) öffnet die Verbindungsseite. **Schlüssel erforderlich** oder **Aus** zeigt eine Karte nur, wenn etwas nicht stimmt.
- **Auf diesem Gerät**: [Sidecar](local-model.md) und die anderen Komponenten, die Marinara auf seinem eigenen Rechner ausführen kann, etwa ein Sprachmodell. Noch nicht eingerichtete Komponenten findest du unter **… weitere auf diesem Gerät**.

Mit wachsender Liste erscheinen weitere Werkzeuge. **Verbindungen und Modelle suchen** erscheint ab etwa acht Modellen oder drei Verbindungen. **Alle Arten** (**Chat**, **Bilder**, **Video** oder **Stimme**) erscheint, sobald du mehr als eine Verbindungsart hast. **Nach Verbindung** / **Nach Ordner** erscheint, sobald du einen Ordner anlegst.

Jede Verbindung hat eine Schaltfläche **⋯** mit **Verbindung bearbeiten**, **Schlüssel ersetzen** und **Modell hinzufügen**. Unter **Verbindung bearbeiten** findest du außerdem **Diese Verbindung verwenden** (ausschalten, ohne sie zu löschen), die [optionalen Felder](#optional-connection-fields) und im Menü **⋯** den Eintrag **Verbindung löschen**. Wie du Modelle in Ordner gruppierst, steht unter [Verbindungen organisieren](organizing-connections.md).

Eine **Verbindung** ist ein gespeicherter Key, eine gespeicherte Anmeldung oder eine gespeicherte Adresse für einen Dienst. Nutzt du zwei Keys für denselben Dienst, hast du zwei Verbindungen. Ein **Modell** ist ein einzelnes KI-Modell, das du aus einer Verbindung gespeichert hast. Jedes gespeicherte Modell behält seine eigenen Einstellungen.

<a id="choosing-the-model-for-each-job"></a>

## Das Modell für jede Aufgabe wählen

Eine Aufgabe ist etwas, das ein Modell für dich erledigt. Um alle zu sehen, klick auf der Verbindungsseite unter **Hauptmodell** auf **Aufgaben ›**. Die Seite **Aufgaben** listet jede Aufgabe mit ihrer Funktion auf:

| Aufgabe | Funktion |
| --- | --- |
| **Main** | Schreibt die Antworten in deinen Chats |
| **Agenten** | Führt die Hintergrundarbeit der Agenten aus |
| **Verkörpern** | Schreibt auf deinen Wunsch eine Nachricht in deinem Namen |
| **Professor Mari** | Antwortet dir im Chat von Professor Mari |
| **Schnelle Antworten** | Beantwortet kurze Fragen in der Suche |
| **Bilder**, **Video**, **Stimme** | Zeichnet Bilder, erstellt Videoclips, liest Antworten vor |
| **Diktat** | Wandelt Gesprochenes in Text um |
| **Entscheidung** | Kleine Ja/Nein-Prüfungen für Agenten und Illustrator |
| **Embeddings** | Findet alte Nachrichten und Lore nach Bedeutung |
| **Bilder lesen** | Beschreibt Bilder, die du sendest |

Die Seite sortiert sie in **Hauptmodell**, **Eigenes Modell** (Aufgaben mit eigenem Modell), **Folgt einer anderen Aufgabe** (die meisten Aufgaben nutzen das Hauptmodell) und **Aus oder nicht eingerichtet**. Eine Aufgabe braucht nur dann ein eigenes Modell, wenn sie etwas anderes als das Hauptmodell nutzen soll.

Neben Main, Agents und den Medienaufgaben enthält die Seite **Bilder lesen** und **Zeitpläne**. **Zeitpläne** ist das Modell, das Charakterzeitpläne schreibt (siehe [Zeitpläne](../conversation/schedules.md)); solange es kein Modell hat, folgt es dem Chat-Modell und dann Main.

Um das Modell für eine Aufgabe zu ändern, klick sie auf der Seite **Aufgaben** an. Dann öffnet sich **Modell für** diese Aufgabe. Zu **Decision** und **Embeddings** siehe auch [Entscheidungsmodelle](decision-models.md) und [Unterstützte KI-Anbieter](providers-reference.md#embeddings). **Diktat (Speech to Text)** öffnet die Spracheinrichtung.

In **Model for**:

1. Sieh dir die Liste an.
2. Klick auf ein Modell. Die Liste zeigt es unter **Now** (jetzt), danach deine Modelle unter **Starred** (mit Stern markiert) und dann deine gespeicherten Modelle nach Verbindung. **All models** (alle Modelle) unter einer Verbindung öffnet deren vollständige Liste. Tipp in **Search all models or paste a model ID** (alle Modelle durchsuchen oder Modell-ID einfügen), um alle Konten auf einmal zu durchsuchen. Speichern musst du ein Modell vorher nicht.

**Falls es fehlschlägt** oben im Fenster wählt ein zweites Modell, das antwortet, wenn das erste fehlschlägt. **Neue Verbindung** unten öffnet das Fenster **Neue Verbindung**.

### Wenn eine Funktion ein Modell braucht

Eine Funktion, die ohne eine bestimmte Art von Modell nicht arbeiten kann, zeigt den Hinweis **Needs an image model** (oder entsprechend für Video, Audio, Decision oder Chat). Du siehst ihn auf der Karte des Agenten auf der Seite **Agents**, in den **Chat Settings** (Chat-Einstellungen), im Agenten-Editor sowie in den Fenstern für Bilder und Videos. Klick daneben auf **Set up** (Einrichten) und wähl dann ein Modell oder klick auf **Neue Verbindung**. Der Hinweis verschwindet, sobald die Aufgabe ein Modell hat.

## Eine Verbindung testen

**Connect** testet den Key bereits. Um später erneut zu testen, klick an der Verbindung auf **⋯** und wähl **Verbindung bearbeiten**. Key und Adresse werden beim Tippen erneut geprüft, noch vor dem Speichern. Verbindungen, die sich so nicht prüfen lassen, etwa Anmelde- und Mediendienste, haben dort stattdessen eine Schaltfläche **Verbindung testen**.

<a id="choosing-a-model-for-one-chat"></a>

## Ein Modell für einen einzelnen Chat wählen

Ein neuer Chat nutzt dein **Main**-Modell. Um einem einzelnen Chat ein anderes Modell zu geben, klick im Eingabebereich des Chats auf die Modell-Schaltfläche (das Chip-Symbol; zeig darauf, um das aktuelle Modell zu sehen) oder nutze das Feld **Model** (Modell) unter **Chat Settings → Connection** (Chat-Einstellungen → Verbindung). Beide öffnen **Model for this chat** (Modell für diesen Chat):

- **Jetzt** zeigt das Modell, das der Chat nutzt. **Jetzt · nur dieser Chat** bedeutet, dass der Chat eine eigene Auswahl hat. **Jetzt · wie Main** bedeutet, dass er Main nutzt.
- **Recent** (zuletzt genutzt) und **Starred** listen deine Modelle nach Verbindung.
- **Alle Verbindungen durchsuchen oder Modell-ID einfügen …** durchsucht alle Verbindungen. **Browse** (Durchsuchen) öffnet die vollständige Liste einer Verbindung.
- **Wie Main** hebt die eigene Auswahl des Chats auf. **Shuffle** wählt jedes Mal ein anderes Modell.

Eine Auswahl ändert nur diesen Chat. Ein Modell, das du aus der vollständigen Liste einer Verbindung (**Alle Modelle**) auswählst, wird nicht zu deinen Modellen hinzugefügt: Der Chat probiert es nur aus. Auf dem Gerät, auf dem du es gewählt hast, erscheint über dem Nachrichtenfeld ein Hinweis mit **wird ausprobiert** und dem Modell sowie **Mit Stern markieren** (zu deinen Modellen hinzufügen), **Anpassen** (hinzufügen und seine Einstellungen öffnen) und **Rückgängig**. Der Hinweis verschwindet nach der nächsten Antwort im Chat oder wenn du ihn schließt. Nach der Auswahl eines deiner eigenen Modelle bietet eine Meldung **Make it my Main model** (zu meinem Main-Modell machen) und **Undo** (rückgängig) an. Um sie abzuschalten, schalte **Einstellungen → Chatten → Nachrichteninfos → Show model switch notice** aus. Im Game Mode heißt das Feld **Game Master model**.

## Häufige Fehler

Schlägt ein Test oder eine Nachricht fehl, prüf zuerst diese Punkte:

- Ein falscher oder abgelaufener Key. Klick an der Verbindung auf **⋯**, wähl **Schlüssel ersetzen** und füge den Key erneut ein. Eine Verbindung ohne Key zeigt **Schlüssel erforderlich**.
- Eine ausgeschaltete Verbindung. Sie zeigt **Off**. Klick auf **⋯**, wähl **Verbindung bearbeiten** und schalte **Diese Verbindung verwenden** ein.
- Ein Key von einem anderen Dienst. Jeder Dienst braucht seinen eigenen Key.
- Eine blockierte **Adresse**. Lass das Feld leer, um die eigene Adresse des Dienstes zu verwenden.

Weitere Lösungen stehen unter [Fehlerbehebung in Marinara Engine](../TROUBLESHOOTING.md).

## Verwandte Anleitungen

- [Verbindungen organisieren](organizing-connections.md)
- [Unterstützte KI-Anbieter](providers-reference.md)
- [Abo-Verbindungen für Claude, ChatGPT und Grok](subscription-clis.md)
- [Ein lokales oder selbst gehostetes Modell verbinden](local-self-hosted.md)
