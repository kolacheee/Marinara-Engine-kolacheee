# Peek Prompt: Sieh nach, was die KI bekommen hat

Peek Prompt zeigt genau den Text, den Marinara Engine für eine Antwort an das Modell geschickt hat, oder eine Live-Vorschau der nächsten. Nutze es, wenn eine Antwort nicht deinen Erwartungen entspricht und du wissen willst, was das Modell gesehen hat.

Der Prompt ist der komplette Block aus Anweisungen und Chatverlauf, den Marinara zusammenstellt und abschickt. Das Modell liest ihn und schreibt die Antwort.

## Peek Prompt öffnen

Das Fenster **Prompt ansehen** öffnest du auf zwei Wegen.

Über eine Nachricht:

1. Klick unter der neuesten KI-Antwort auf **Weitere Aktionen** (**⋯**).
2. Wähle im Menü **Nachrichtenaktionen** die Option **Prompt ansehen**.

Die Aktion erscheint nur bei der letzten KI-Nachricht. Ältere Nachrichten zeigen sie nicht. Im klassischen Layout tippst du auf die neueste KI-Nachricht, um ihre Aktionsleiste einzublenden, und klickst dann auf **Prompt ansehen** (eine Lupe).

Über das Plus-Menü oder das Eingabefeld – beides klappt auch, bevor es überhaupt eine KI-Antwort gibt:

- Klick auf die Plus-Schaltfläche und dann auf **Prompt ansehen**. Siehe [Das Plus-Menü](sending-and-streaming.md#the-plus-menu).
- Tipp `/prompt` ins Nachrichtenfeld und sende es.
- Oder tipp genau diesen Text ein und sende ihn: `{{prompt}}`

Marinara leert das Feld und öffnet das Fenster, statt eine Nachricht zu senden. `{{prompt_preview}}` und `{{preview_prompt}}` bewirken dasselbe wie `{{prompt}}`.

## Was das Fenster zeigt

Die Zeile unter dem Titel sagt dir, welche Version des Prompts du liest, gefolgt vom Modell und der Token-Zahl.

| Beschriftung | Bedeutung |
| --- | --- |
| **Exact request** | Die wörtliche Anfrage, die an das Modell ging. |
| **Live preview** | Eine Vorschau, die gerade eben erstellt wurde. |
| **Raw messages** | Die rohe Liste der Nachrichten. |
| **Prompt preview** | Eine allgemeine Vorschau. |
| **Decision test preview** | Ein Prompt mit den Antworten aus einem Entscheidungstest. Er wurde nicht an das Chat-Modell gesendet. |

Im klassischen Layout stehen dieselben Bezeichnungen als Badge neben dem Titel: **Exact Text Model Request**, **Live preview**, **Raw Messages** und **Prompt preview**.

Darunter kann ein Info-Panel die Verbindung und das Modell zeigen (ein eigener Server erscheint mit seinem Namen auf der Seite **Verbindungen**, etwa KoboldCpp), eine geschätzte Token-Zahl und, sobald eine Antwort fertig ist, die echte Token-Zahl des Prompts. Bei einer Antwort zeigt es außerdem, wie viele Tokens sie verbraucht hat und warum sie endete: **Am Ausgabelimit abgeschnitten (Maximale Ausgabe-Tokens)**, **Abgeschlossen: Ende der Antwort oder Stopp-Zeichenfolge**, **An einer Stopp-Zeichenfolge gestoppt** und Ähnliches. Die meisten lokalen Server melden eine Stopp-Zeichenfolge als normalen Abschluss. Ein Token ist ein kleines Textstück; Modelle zählen in Tokens statt in Wörtern. Außerdem zeigt das Panel Tags für die verwendeten Werte, etwa **Temperature**, **Max Output Tokens**, **Thinking**, **Reasoning**, **Verbosity**, **Service-Stufe** und **Assistant prefill**, sowie Sampling-Werte wie **Top P**, **Top K** und **Min P**. Tags wie **Service-Stufe** und **Assistant prefill** und die Sampling-Werte sind fortgeschrittene Modelleinstellungen. Am Anfang kannst du sie ignorieren. Ist das erste Modell gescheitert und hat dein Fallback-Modell die Antwort geschrieben, nennt das Panel das gescheiterte Modell und einen kurzen Grund, etwa „key rejected“ oder „rate limited“.

**tokens sent (provider count)** in der Kopfzeile ist die vom Anbieter gemeldete Token-Zahl für die Anfrage. Vor einer Antwort oder bei einer Vorschau steht dort stattdessen **~tokens (estimate)**. Die Zeile **Estimate: System · Replies · You** unter der Gliederung addiert die Schätzungen der einzelnen Abschnitte. Hat der Anbieter mehr gezählt, zeigt **Other** den Rest: Nachrichtenformatierung, Tools, Bilder und die eigene Zählweise des Anbieters.

Der Rest ist der Prompt in ausklappbaren Abschnitten, jeder mit seiner eigenen groben Token-Schätzung. Chat-Nachrichten stehen gesammelt unter **Chatverlauf**. Bei einer exakt gespeicherten Anfrage kann der Dienst mehrere Chat-Züge zu einem Block zusammengefasst haben; klapp also jeden Block auf, um den ganzen Text zu sehen. Ein Klick auf eine Abschnittsüberschrift öffnet oder schließt den Abschnitt.

Mancher Text wird in einer bestimmten Tiefe im Chat eingefügt: die **Autorennotizen**, World-Info-Einträge mit der Einstellung **@Tiefe** und der **Tiefen-Prompt** eines Charakters. Steht **Nachbearbeitung der Nachrichten** auf **Merge same-role messages** (Standard), erhält das Modell diesen Text innerhalb der Nachricht, nach der er eingefügt wird – ob von dir oder der KI. Daher erscheint er in dieser **Du**- oder KI-Nachricht. Die Prompt-Ansicht kennzeichnet ihn dort mit einer eigenen Überschrift, etwa **Autorennotiz · wird innerhalb dieser Nachricht gesendet**, **World Info @depth 4 · wird innerhalb dieser Nachricht gesendet** oder **Character depth prompt @depth 4 · sent inside this message**. **Anweisungen nach dem Verlauf** werden auf dieselbe Weise an die letzte Nachricht angefügt. Wo keine Nachricht den Text aufnehmen kann (nach einem Tool-Aufruf oder direkt nach dem älteren Teil eines aufgeteilten Verlaufs, der für das Caching unverändert bleiben muss), wird der Text als eigene Nachricht von dir gesendet. Bei **Nachrichten getrennt lassen** wird er stattdessen als eigene **System**-Nachricht gesendet. Eine Autorennotiz, deren **Rolle** auf **Benutzer** oder **Assistent** steht, wird immer innerhalb einer Nachricht dieser Rolle gesendet und dort in der Prompt-Ansicht genauso gekennzeichnet.

Eine **Exact request** ist die Anfrage, so wie sie für diese Antwort gesendet wurde. Sie wurde gespeichert, bevor irgendetwas lief, was nach der Antwort kam, etwa eine automatische Zusammenfassung oder das Ausblenden von Nachrichten. Deshalb kann sie Nachrichten enthalten, die die nächste Antwort nicht bekommt. Klick auf **Show current context** (aktuellen Kontext anzeigen), um den Prompt aus dem Chat in seinem jetzigen Stand zusammenzustellen, ohne ihn zu senden. Klick auf **Gesendete Anfrage anzeigen**, um zurückzukehren.

In einem Roleplay-Gruppenchat im Modus „Einzeln“ zeigt die Live-Vorschau bei eingeschaltetem **Öffentliche Zusammenfassungen der anderen** und mehr als einem aktiven Charakter die öffentlichen Zusammenfassungen aller aktiven Charaktere dort, wo sie für die nächste Antwort eingefügt werden. Ein Hinweis macht darauf aufmerksam. Im eigenen Zug eines Charakters fehlt seine eigene öffentliche Zusammenfassung. Öffne Peek Prompt also bei der neuesten Antwort, um genau zu sehen, was dieser Charakter bekommen hat. Mit eingeschaltetem Advanced Memory zeigt die Vorschau stattdessen den Zug des ersten aktiven Charakters ohne dessen eigene öffentliche Zusammenfassung. Siehe [Gruppenchats](group-chats.md).

### Den Prompt kopieren

Oben rechts vor der Schaltfläche zum Schließen findest du diese Schaltflächen:

- **Anfrage-JSON kopieren** (die Schaltfläche mit den geschweiften Klammern): kopiert den vollständigen Anfrageinhalt so, wie er gesendet wurde. Sie erscheint nur für eine exakte Anfrage an einen Chat-Completions-Dienst.
- **Zusammengesetzten Prompt kopieren** (die Kopier-Schaltfläche): kopiert den Prompt als reinen Text, wie unten beschrieben.
- **In AIO öffnen** (die Pfannkuchen-Schaltfläche): öffnet den Prompt dieses Chats in [AIO](../prompts/prompt-viewer.md), wo du seine Bestandteile bearbeiten kannst.

**Zusammengesetzten Prompt kopieren** kopiert jeden Abschnitt und jede Nachricht als reinen Text in der gesendeten Reihenfolge, auch zugeklappte Abschnitte. Jede Nachricht beginnt mit einer Zeile, die ihre Rolle nennt, etwa `[system]`, `[user]` oder `[assistant]`. Bei einer exakt gespeicherten Anfrage kopiert sie die Anfrage so, wie sie gesendet wurde. Das Kopieren sendet nichts.

### Text im Prompt suchen

Nutze das Feld **Suchen** oben oder drück im Fenster <kbd>Strg</kbd>+<kbd>F</kbd> (auf dem Mac <kbd>Cmd</kbd>+<kbd>F</kbd>). Die Suche ignoriert Groß- und Kleinschreibung und durchsucht den ganzen Prompt, auch zugeklappte Abschnitte und den Chatverlauf. Der Zähler zeigt den aktuellen Treffer, etwa „2 of 5“. Mit den Schaltflächen nach oben und unten oder mit <kbd>Enter</kbd> und <kbd>Shift</kbd>+<kbd>Enter</kbd> wechselst du zwischen den Treffern. Nach dem letzten Treffer springt die Suche wieder zum ersten und umgekehrt. Solange in **Suchen** Text steht, zeigt das Fenster den vollständigen Nachrichtentext. Leere das Feld, um zu den Abschnitten zurückzukehren.

## Eine Antwort mit Reply checkup prüfen

Erkennt Marinara eine wahrscheinliche Ursache für eine schwache Antwort, zeigt das Fenster über dem Prompt das Panel **Reply checkup** (Antwortprüfung). Es kann melden:

- Die Charakterkarte ist groß und belegt einen großen Teil des Prompt-Budgets (**Large character card**).
- Die Antwort hat ihr Token-Limit erreicht und mitten im Satz aufgehört (**Cut off**).
- Das Modell hat keinen sichtbaren Text zurückgeschickt (**Empty reply**).
- Ältere Nachrichten wurden nicht gesendet, weil der Prompt nicht gepasst hat (**N older messages not sent**). Deine neueste Nachricht wird immer gesendet. Passt selbst sie nicht hinein, bricht die Antwort mit einer entsprechenden Fehlermeldung ab.
- Preset-Abschnitte wurden weggelassen, weil der Prompt auch nach dem Entfernen älterer Nachrichten noch nicht gepasst hat (**N Preset-Abschnitte weggelassen**). Die Antwortprüfung nennt diese Abschnitte.
- Lorebook-Einträge haben gegriffen, passten aber nicht ins Budget (**N lorebook entries left out**).
- Das Antwortlimit wurde gesenkt, um Platz für den Prompt zu schaffen (**Reply limit cut**).

Wo es hilft, springt ein Link zu der Einstellung, die du ändern solltest, etwa **Max output tokens** oder **Lorebook token budget**.

## Eine unerwartete Antwort analysieren

Öffne **Prompt ansehen** und prüf:

- **Fehlende Informationen.** Steht ein Lorebook-Eintrag, eine Erinnerung oder ein Detail der Persona in keinem Abschnitt, hat das Modell es nie gesehen.
- **Parameter-Tags.** Ein hoher Wert bei **Temperature** kann Antworten zufällig machen, ein niedriger bei **Max Output Tokens** kann sie abschneiden.
- **Chat History.** Prüf, ob die erwarteten Nachrichten da sind, in der richtigen Reihenfolge.
- **Token-Zahl.** Ein großer Prompt kann ältere Nachrichten aus dem Limit des Modells drängen.

Behebe dann die Ursache: Überarbeite eine Charakterkarte, pass einen Lorebook-Eintrag an oder ändere eine Generierungseinstellung. Siehe [Generierungsparameter](../prompts/generation-parameters.md).

Die Vorgabe hinter einer gelenkten Antwort liest du über **Stored guidance** (gespeicherte Vorgabe) an der Nachricht. Siehe [Geführte Generierung und Impersonate](guided-and-impersonate.md#read-stored-guidance).

<a id="testing-decision-statements"></a>

## Entscheidungsaussagen testen

Ein [Decision-Modell](../connections/decision-models.md) beantwortet Ja-Nein-Fragen für Funktionen wie Lorebooks. Mit **Decision diagnostics** (Entscheidungsdiagnose) in Peek Prompt prüfst und testest du diese Fragen für den aktuellen Chat.

1. Öffne Peek Prompt und such **Decision diagnostics**.
2. Öffnest du den Bereich oder klickst du auf **Preview inputs** (Eingaben ansehen), werden die Anfrageinhalte vorbereitet, ohne ein Modell zu fragen. Klapp **Prepared request bodies** (vorbereitete Anfrageinhalte) auf, um die jüngsten Nachrichten, die aufgelösten Aussagen, die Optionen und das Anfrageformat zu sehen.
3. Klick auf **Test decisions** (Entscheidungen testen), um deinem Decision-Modell die zulässigen Fragen zu stellen.

**Test decisions** stellt echte Anfragen, für die ein gehostetes Modell Gebühren berechnen kann. Der Test schreibt keine Chat-Antwort, führt keine Agenten aus, ändert keinen Spielzustand und speichert weder seine Antworten noch seine Timer im Chat. Spätere Lorebook-Aussagen werden womöglich erst erreichbar, nachdem eine frühere beantwortet ist. Ein ausdrücklich gestarteter Test kann auf ein lokales Reasoning-Modell warten, selbst wenn gewöhnliche Entscheidungen vor der Antwort aufgeschoben werden. Deine Einstellung für laufende Antworten ändert das nicht.

Jedes Ergebnis zeigt seinen Wert, sofern es einen gibt, den Schwellenwert für eine Ja-Nein-Aussage und die Antwort. Ein Modell, das nur „Ja“ oder „Nein“ zurückgibt, wird entsprechend gekennzeichnet, und seine Antwort erscheint nicht als Wahrscheinlichkeit. Choice-Ergebnisse zeigen die gewählte Option. Gehaltene, aufgeschobene, über dem Limit liegende, nicht verfügbare und fehlgeschlagene Entscheidungen haben jeweils ihre eigene Erklärung.

Nach einem Test verwendet der Prompt darunter die Antworten des Tests. Klick auf **Show original prompt** (ursprünglichen Prompt anzeigen), um zu dem zurückzukehren, was du geöffnet hast, oder auf **Show tested prompt** (getesteten Prompt anzeigen), um wieder zurückzuwechseln. **Requests sent and results** (gesendete Anfragen und Ergebnisse) zeigt die tatsächlichen Anfrageinhalte und Ergebnisse, ohne Authentifizierungsheader.

Wenn es nicht funktioniert hat: **Could not prepare the decision test. Check the chat connection and try again.** Prüf, ob der Chat ein funktionierendes Modell hat, und versuch es dann erneut.

Tests verwenden den aktuellen Chat und die aktuellen Einstellungen, auch wenn du Peek Prompt über eine ältere Antwort geöffnet hast. Sie bauen die ursprünglichen Entscheidungsanfragen nicht nach. Sie decken Prompt-Aussagen und Lorebook-Entscheidungen ab, nicht die Agentenaktivierung oder Entscheidungen nach der Antwort.

Ist **Use Decision model** (Entscheidungsmodell verwenden) für Advanced Memory eingeschaltet (die Langzeitgedächtnis-Funktion von Marinara, siehe [Advanced Memory Recall](../agents/advanced-memory.md)), zeigt das Panel außerdem **Advanced Memory activity** (Advanced-Memory-Aktivität). Diese gespeicherten Berichte zeigen den letzten Abruf und die letzte Prüfung auf ein Szenenende mit Modell, Zeit, Werten, Auswahl und Fallback-Status. Sie beschreiben vergangene Aufrufe, nicht die aktuelle Vorschau, und können auch erscheinen, wenn der Prompt keine Entscheidungsaussagen enthält. Kompatible Swipes können einen früheren Abrufbericht wiederverwenden. Jeder Bericht behält bis zu 128 Ergebnisse, ausgewählte zuerst, und zählt den Rest. Neue Berichte erscheinen nach dem nächsten zulässigen Aufruf des Decision-Modells. Ihre Anzeige stellt keine Modellanfragen.

## Verwandte Anleitungen

- [Generierungsparameter](../prompts/generation-parameters.md): die Werte, die mit dem Prompt gesendet werden.
- [Lorebook-Token-Budgets und Rekursion](../lorebooks/token-budgets.md): warum ein Eintrag ausgelassen wurde.
- [Erinnerungsabruf und Chat-Zusammenfassungen](../agents/memory.md): die Erinnerungen, die ein Prompt enthalten kann.
- [Fehlerbehebung für Marinara Engine](../TROUBLESHOOTING.md): Abhilfe bei häufigen Problemen.
