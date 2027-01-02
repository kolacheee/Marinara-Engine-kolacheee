# Generierungsparameter

Generierungsparameter sind die Einstellungen, die steuern, wie das Modell jede Antwort schreibt, etwa **Temperatur** und **Maximale Ausgabe-Tokens**. Presets und Verbindungen liefern Standardwerte, und der Bereich **Erweiterte Parameter** in **Chat-Einstellungen** überschreibt sie für einen einzelnen Chat. Die Standardwerte funktionieren für normales Chatten und Roleplay gut; ändere diese Einstellungen also nur, um ein konkretes Problem zu beheben.

## Wo du sie findest

| Was | Wo |
| --- | --- |
| Startwerte für ein Preset | **Presets**, ein Preset öffnen, Tab **Parameters** (Parameter) |
| Werte, die in einem Modell gespeichert sind | **Bibliothek → Verbindungen**, das Modell öffnen, Bereich **Standard-Chatparameter** unter **Parameter**, dann **Eigene Standardwerte für diese Verbindung verwenden** einschalten |
| Überschreibungen für einen Chat | **Chat-Einstellungen**, Bereich **Erweiterte Parameter** |

Presets legen keine Kontext- oder Ausgabe-Token-Limits fest. Das Kontextfenster stellst du unter **Connections** ein, Ausgabelimits unter **Connections** oder **Erweiterte Parameter**. Ältere Preset-Dateien werden weiterhin geladen, ihre gespeicherten Token-Limits aber ignoriert. Das integrierte **Marinara's Universal Preset** steuert keine Generierungsparameter bei.

So überschreibst du Parameter für einen einzelnen Chat:

1. Öffne den Chat.
2. Öffne **Chat-Einstellungen**.
3. Such **Erweiterte Parameter** und klick darauf, um den Bereich aufzuklappen. Tippe auf einem Handy oder Tablet auf **Alle Einstellungen** und dann auf **Erweiterte Parameter**; der Bereich öffnet sich als eigene Seite.
4. Such den Parameter, zum Beispiel **Temperature**, und gib einen neuen Wert ein.
5. Prüf den kleinen Schalter neben seinem Namen. Ist er aus, schalte ihn ein. Ein Parameter, dessen Schalter aus ist, wird nicht gesendet, deine Änderung bewirkt also nichts (siehe [Der Senden-Schalter](#the-send-switch)).

Das **?** neben der Abschnittsüberschrift erklärt es: Änderungen gelten nur für diesen Chat. Die Zeile **Verwendet** unter jedem Parameter zeigt den Wert, der sich durchsetzt (siehe [Wie Standardwerte aufeinander aufbauen und sich überschreiben](#how-defaults-layer-and-override)). Zusätzliche Parameter wie Top A fügst du unter **Einstellungen**, dann **Erweitert**, dann **Eigene Anfrageparameter** hinzu (siehe [Eigene Anfrageparameter](#custom-request-parameters)). Einstellungen, die das Modell des Chats nicht verwendet, werden ausgeblendet (siehe [Manche Modelle ignorieren manche Parameter](#some-models-ignore-some-parameters)). **Erweiterte Parameter** gibt es in Conversation-, Roleplay- und Game-Chats.

## Jeder Parameter in einfachen Worten

Jeder numerische Parameter hat ein Eingabefeld und, außer **Min P**, einen Send-Schalter (siehe unten).

| Parameter | Was er bewirkt | Bereich |
| --- | --- | --- |
| **Temperature** | Zufälligkeit. Niedrigere Werte sind fokussierter und vorhersehbarer. Höhere Werte sind kreativer. Ein Wert um 1 ist ein üblicher Mittelweg. | 0 bis 2 |
| **Maximale Ausgabe-Tokens** | Die längste Antwort, die du vom Modell in einem Zug anforderst. Tokens sind kleine Textstücke. Erhöhe den Wert, wenn Antworten abbrechen. Die Einstellung **Maximale Ausgabe-Tokens (Obergrenze)** im Abschnitt Modell auf der Seite des Modells begrenzt den Wert. | Keine feste Obergrenze |
| **Top P** | Das Modell wählt nur aus den wahrscheinlichsten Wörtern, deren Wahrscheinlichkeiten zusammen diesen Wert erreichen. Bei 1 zieht es alles in Betracht. | 0 bis 1 |
| **Top K** | Beschränkt das Modell bei jedem Schritt auf die wenigen wahrscheinlichsten Wörter. 0 schaltet die Grenze ab. Viele Dienste ignorieren diese Einstellung. | 0 bis 500 |
| **Min P** | Lässt Wörter weg, deren Wahrscheinlichkeit unter diesem Anteil der Wahrscheinlichkeit des wahrscheinlichsten Wortes liegt. 0 schaltet es aus. Wird nur an das integrierte Modell und eigene Endpunkte wie llama.cpp oder KoboldCpp gesendet. | 0 bis 1 |
| **Häufigkeitsstrafe** | Bestraft Wörter umso stärker, je öfter sie schon vorkamen. Positive Werte reduzieren Wortwiederholungen. | -2 bis 2 |
| **Präsenzstrafe** | Bestraft Wörter, die überhaupt schon vorkamen. Positive Werte schieben das Modell zu neuen Themen. | -2 bis 2 |

**Häufigkeitsstrafe** und **Präsenzstrafe** sind die Wiederholungsstrafen.

**Reasoning-Aufwand** sagt einem Modell mit Denkmodus – einem Modell, das ein Problem zuerst in verborgenen Schritten durcharbeitet –, wie viel es vor der Antwort nachdenken soll. Zur Wahl stehen **Aus**, **Niedrig**, **Mittel**, **Hoch**, **Sehr hoch** und **Maximum**. Gemini Helium bietet außerdem **Minimal**. Unterstützt das Modell deine Stufe nicht, sendet Marinara die nächstgelegene unterstützte Stufe. Sobald du ein Modell gewählt hast, tragen die Schaltflächen den Namen der Stufe, die dieses Modell bekommt; **Maximum** kann also als **Max.**, **Sehr hoch** oder **Hoch** erscheinen. OpenRouter, NanoGPT und Mistral geben die Stufen jedes Modells in ihrer Modellliste an; die Schaltflächen folgen dieser Liste.

- Ist der Send-Schalter an, fordert **Off** den Dienst auf, das Nachdenken abzuschalten, sofern das Modell das bekanntermaßen unterstützt. Manche Modelle können das Nachdenken nicht abschalten und liefern womöglich trotzdem Reasoning zurück. Soll gar nicht nachgedacht werden, nimm ein Modell ohne Denkmodus.
- Ist der Send-Schalter aus, geht keine Reasoning-Vorgabe raus, und der Dienst nutzt seinen eigenen Standard.

Manche Modelle denken immer nach, etwa Mistral 5, Kimi K3 und MiniMax M4. Sie haben keine Schaltfläche **Aus**, und Marinara sendet **Niedrig** für ein früher gespeichertes **Aus**. Ihre **Temperatur** und ihr **Top P** sind fest, deshalb lässt das Panel beide weg. MiniMax M4 denkt mit **Max.**, wenn es keine Stufe erhält.

**Verbosity** legt fest, wie lang und detailliert Antworten ausfallen sollen: **None**, **Low**, **Medium** oder **High**. Nur manche Modelle werten die Einstellung aus.

## Tuning-Tipps

Ändere immer nur eine Einstellung auf einmal, damit du erkennst, was geholfen hat. Das sind Faustregeln, und Modelle verhalten sich unterschiedlich.

| Problem | Versuch |
| --- | --- |
| Antworten wirken steif oder wiederholen sich | **Temperature** leicht anheben, auf einen Wert zwischen 1,1 und 1,3. |
| Antworten wirken chaotisch oder gehen am Thema vorbei | **Temperature** senken, auf einen Wert zwischen 0,7 und 0,9. |
| Antworten brechen ab | **Maximale Ausgabe-Tokens** anheben. |
| Ein Charakter wiederholt dieselben Formulierungen | **Häufigkeitsstrafe** oder **Präsenzstrafe** leicht anheben, auf einen Wert zwischen 0,3 und 0,6. |

Welche Parameter für eine Nachricht gesendet wurden, zeigt **Peek prompt**. Bei einer Antwort von einem Chat-Completions-Dienst (OpenAI-kompatible Server, OpenAI, OpenRouter und ähnliche) listet der Kopfbereich jede mitgesendete Einstellung unter ihrem Anfrageschlüssel auf. **Anfrage-JSON kopieren** kopiert den vollständigen Anfrageinhalt genau so, wie er gesendet wurde. Bei anderen Diensten siehst du Modell, Temperatur, maximale Tokens, Reasoning-Aufwand und mehr.

<a id="the-send-switch"></a>

## Der Send-Schalter

Jeder numerische Parameter außer **Min P** hat neben seinem Namen einen kleinen Schalter, ebenso **Reasoning effort** und **Verbosity**. Er hat keine Textbeschriftung. Zeig mit der Maus darauf, dann erscheint „This parameter is sent to the model“ oder „This parameter is not sent to the model.“

- An: Marinara nimmt den Parameter in die Anfrage auf.
- Aus: Marinara lässt ihn weg, und der Dienst nutzt seinen eigenen Standard. Das ist etwas anderes als ein Wert wie 0 oder 1, der dem Dienst immer noch vorgibt, was er nutzen soll. **Min P** hat keinen Schalter: Bei 0 wird nichts gesendet, jeder höhere Wert geht an die Dienste, die ihn unterstützen (siehe Tabelle oben).

Nutz ihn, wenn ein Dienst meldet, dass sich zwei Einstellungen nicht zusammen verwenden lassen (schalte eine ab), oder wenn eine Fehlermeldung sagt, dass ein Parameter nicht akzeptiert wird (schalte ihn ab) oder zwingend nötig ist (schalte ihn ein).

Solange du einen Schalter nicht änderst, folgt der Chat den Schaltern seiner Verbindung und seines Presets. Eine Zahl, die du im Bereich **Erweiterte Parameter** des Chats setzt (Temperatur, maximale Ausgabe-Tokens, Top P, Top K, Min P, Häufigkeitsstrafe, Präsenzstrafe), wird auch dann gesendet, wenn der entsprechende Schalter des Modells aus ist. Sie wird weiterhin gesendet, wenn du den Chat auf ein anderes Modell umstellst. Um das zu beenden, schalte den Schalter im Chat aus. Ein Konto ohne gespeicherte Standardwerte sendet jede Einstellung, die sein Modell annimmt: **Temperatur**, **Top P**, **Maximale Ausgabe-Tokens** und **Reasoning-Aufwand**, außerdem **Top K**, **Min P**, **Häufigkeitsstrafe** und **Präsenzstrafe**, sofern sie nicht 0 sind. Schaltest du **Eigene Standardwerte für diese Verbindung verwenden** bei einem Modell ohne gespeicherte Standardwerte ein, übernimmt jede Einstellung ihren aktuellen Sendezustand: Der Send-Schalter ist mit dem verwendeten Wert an oder bleibt aus. Dadurch ändert sich an den gesendeten Werten erst etwas, wenn du eine Einstellung änderst.

Die Zeile **Verwendet** („Verwendet: 0,95 · aus Preset“) richtet sich danach, was tatsächlich gesendet wird, und nennt die Quelle des Wertes: das Preset, die Verbindung, diesen Chat oder den integrierten Standardwert. Sie erscheint auf jedem Gerät, auch auf den Seiten der Chat-Einstellungen auf Handy oder Tablet. Ein eigener Endpunkt auf deinem Server erhält beispielsweise nur für wenige Modellfamilien eine Reasoning-Stufe. Bei anderen Modellen steht deshalb **nicht gesendet** (**Aus** wird weiterhin gesendet, siehe [Ein lokales oder selbst gehostetes Modell verbinden](../connections/local-self-hosted.md#thinking-models)).

## Standardwerte

Das sind die Werte, die der Editor anzeigt, nicht immer die, die gesendet werden. Ohne Preset beginnt die Generierung mit 4.096 Ausgabe-Tokens, bevor Modell- und Chat-Überschreibungen greifen. Die Zeile **Verwendet** zeigt den aufgelösten Wert. „Gesendet“ bezieht sich unten auf ein Konto ohne gespeicherte Standardwerte (siehe [Der Send-Schalter](#the-send-switch)).

| Parameter | Startwert | Gesendet |
| --- | --- | --- |
| Temperatur | 1 | Ja |
| Maximale Ausgabe-Tokens | 4.096, auch auf der Roleplay-Einrichtungsseite und unter **Standard-Chatparameter** eines Modells | Ja: 4.096, sofern ein Modell oder Chat keinen anderen Wert speichert |
| Top P | 1 | Ja |
| Top K | 0 (aus) | Nur wenn nicht 0 |
| Min P | 0 (aus) | Nur wenn nicht 0, und nur an das integrierte Modell und eigene Endpunkte |
| Min P | 0 (aus) | Nein; ein Wert über 0 wird gesendet, wo Min P unterstützt wird |
| Häufigkeit | 0 | Nur wenn nicht 0 |
| Anwesenheit | 0 | Nur wenn nicht 0 |
| Reasoning-Aufwand | Maximum, angezeigt als höchste vom Modell unterstützte Stufe (oft **Hoch**) | Wenn das Modell die Einstellung annimmt |
| Ausführlichkeit | Hoch | Wenn das Modell die Einstellung annimmt. Ein eigener oder selbst gehosteter Endpunkt erhält sie nur bei einer GPT-5- oder GPT-6-Modell-ID |

Ein Wert bleibt im Feld sichtbar, auch wenn sein Send-Schalter aus ist. Gesendet wird er erst, wenn du den Schalter einschaltest.

## Prefills und Thinking Tags

**Assistant prefill** (vorgegebener Antwortanfang) ist optionaler Text, der an den Anfang der KI-Antwort gesetzt wird. Lass das Feld leer, solange ein Modell es nicht unterstützt.

- Es ist das Letzte, was gesendet wird – nach deiner Nachricht und nach jeder Anweisung, die darauf folgt.
- Endet der Chat mit einer KI-Antwort und steht **Nachbearbeitung der Nachrichten** auf **Merge same-role messages**, wird das Prefill ans Ende dieser Antwort angehängt.
- Manche Modelle lehnen einen Prompt ab, der mit den eigenen Worten der KI endet, darunter **Claude (Subscription)** mit jedem Modell. Bei ihnen setzt Marinara das Prefill stattdessen an den Anfang der letzten KI-Antwort, sodass die neue Antwort nicht damit beginnt.
- In einem Chat ohne bisherige KI-Antwort wird das Prefill am Ende als deine Nachricht gesendet.

**Reasoning-Prefill des Assistenten** (vorgegebener Anfang des Denkprozesses) ist optionaler verborgener Text, der an den Anfang des Reasonings der KI gesetzt wird, vor der sichtbaren Antwort. Nutz es nur bei Modellen, die ein separates Reasoning-Prefill unterstützen, etwa Kimi K3. Du kannst es zusammen mit **Assistenten-Prefill** verwenden.

**Thinking-Tags** sagen Marinara, wie ein Modell sein verborgenes Reasoning im normalen Text markiert, damit Marinara dieses Reasoning hinter **View model thoughts** verstecken kann. Trag pro Zeile eine Klammerung ein, mit einer Lücke in der Mitte für den verborgenen Text. Gängige Klammerungen wie think, thinking, thought, Pipe, Channel und Klammerpaare erkennt Marinara bereits. Das Feld brauchst du nur für eine ungewöhnliche Klammerung.

## Eigene Parameter

Über **Custom parameters** (eigene Parameter) fügst du rohe Einstellungen hinzu, für die Marinara kein eigenes Feld hat. Tipp ein JSON-Objekt ein, und Marinara mischt es in die Anfrage.

- Als Verbindungsstandardwerte gespeichert, gehen sie bei jeder Textgenerierung über diese Verbindung mit: Conversation, Roleplay, Game, Noodle, Zusammenfassungen, Agenten und installierte Agentenpakete. Das gilt auch für eigene Endpunkte auf deinem eigenen Rechner.
- eigene Parameter pro Chat kommen für diesen Chat hinzu und überschreiben gleichnamige Schlüssel aus der Verbindung.
- Ein falscher Schlüssel kann dazu führen, dass der Dienst die Anfrage ablehnt. Schreib `true`, `false` und `null` klein. Lass das Feld leer, solange dich nicht die Anleitung eines Dienstes auffordert, einen Schlüssel hinzuzufügen.

<a id="custom-request-parameters"></a>

## Eigene Anfrageparameter

Unter **Einstellungen → Erweitert → Eigene Anfrageparameter** fügst du numerische Einstellungen hinzu, für die Marinara kein Feld hat, etwa Top A oder einen Seed. Jede hat ein Feld **Name**, einen **Anfrageschlüssel** (den genauen Schlüssel, den der Dienst erwartet, etwa `top_a`), einen **Minimalwert** und einen **Maximalwert** sowie eine optionale Kurzinfo. Nach dem Hinzufügen erscheint sie im Bereich **Erweiterte Parameter** jedes Chats und im Abschnitt **Standard-Chatparameter** jedes Modells, mit einem anfangs ausgeschalteten Send-Schalter. Schlüssel, die Marinara bereits selbst sendet, etwa `temperature` oder `stop`, lassen sich nicht hinzufügen.

Bei einem eigenen Endpunkt und einem Server auf deinem Rechner oder in deinem Netzwerk erscheint außerdem **Sampler für deinen eigenen Server**: Wiederholungsstrafe und ihr Bereich, DRY, XTC, Typical P, Mirostat und Glättungsfaktor. Jeder ist aus, bis du ihn einschaltest. Die Anfrageschlüssel findest du unter [Welche Sampler welchen Server erreichen](../connections/local-self-hosted.md#which-samplers-reach-which-server).

## Stoppsequenzen

**Stoppsequenzen** im Bereich **Erweiterte Parameter** beenden die Antwort, sobald das Modell eine davon schreibt. Schreib eine pro Zeile und `\n` für einen Zeilenumbruch: `\nUser:` stoppt vor einer neuen Zeile, die mit „User:“ beginnt. Die Stoppsequenzen eines Presets gelten, bis ein Chat oder eine Verbindung eigene festlegt. Agenten verwenden sie nicht.

## Service-Stufe

**Service-Stufe** erscheint nur, wenn die Verbindung des Chats OpenRouter oder NanoGPT nutzt. Damit legst du fest, wie der Dienst deine Anfrage weiterleitet. **Default** schickt keine Stufe mit. **Flex** kann günstiger und langsamer sein. **Priority** kann schneller sein und mehr kosten.

## Als Verbindungsstandard speichern

Ganz unten in **Erweiterte Parameter** speichert **Als Verbindungsstandard speichern** deine aktuellen Werte in der Verbindung. Neue Chats mit dieser Verbindung starten danach mit diesen Werten. Die Schaltfläche erscheint nur, wenn der Chat ein eigenes Modell über eine gespeicherte, normale Verbindung nutzt. Nutzt der Chat **Wie Main**, bleibt sie ausgeblendet (leg den Standard stattdessen unter **Verbindungen** am Main-Modell fest), ebenso beim Zufallspool und beim eingebauten Modell.

**Auf Standard zurücksetzen** verwirft jede Änderung dieses Chats und stellt seine geerbten Einstellungen wieder her. Geerbte Send-Schalter folgen der gewählten Verbindung. Ein Send-Schalter, den du selbst geändert hast, bleibt bis zum Zurücksetzen eine Chat-Überschreibung.

<a id="how-defaults-layer-and-override"></a>

## Wie Standards sich schichten und überschreiben

Marinara löst jeden Parameter über diese Liste auf. Spätere Punkte überschreiben frühere.

1. Die **Parameters** des Presets oder die eingebauten Standardwerte, wenn kein Preset genutzt wird. Die Ausgabe beginnt bei 4.096 Tokens, weil Presets keine Ausgabelimits setzen können. In Roleplay hat die Preset-Überschreibung einer Verbindung Vorrang vor dem im Chat gewählten Preset.
2. Die **Standard-Chatparameter** des Modells.
3. Der Bereich **Erweiterte Parameter** dieses Chats.
4. Ausgabelimits. Game wendet das bekannte Ausgabelimit des Modells an, und **Maximale Ausgabe-Tokens (Obergrenze)** der Verbindung begrenzt Anfragen in jedem Modus. Der verfügbare Kontext kann das Budget weiter verringern.

Die Zeile **Verwendet** neben einem Parameter zeigt den verwendeten Wert und aus welcher Schicht er stammt, zum Beispiel **Verwendet: 16384 · dieser Chat** oder **Verwendet: 4096 · Obergrenze für Ausgabe-Tokens**, wenn ein Limit des Modells greift. Ein ausgeschalteter Send-Schalter erscheint als **nicht gesendet**. Legt die Verbindung einen niedrigeren Wert für maximale Ausgabe-Tokens fest als das Feld, steht in der Zeile **Durch Verbindung begrenzt (400)** mit dem Wert der Verbindung. Top K, Min P und die beiden Penalties werden bei 0 nicht mitgeschickt, deshalb steht dort **Gesendet: aus (0)**. Dienste können trotzdem Parameter verlangen oder nicht unterstützte Werte anpassen. eigene Parameter und die Anpassung an den Kontext können die endgültige Anfrage verändern. Das Zurücksetzen der Chat-Parameter entfernt nur die Überschreibung dieses Chats (Punkt 3). Der Wert kommt dann aus dem Abschnitt **Standard-Chatparameter** des Modells, falls gesetzt, sonst aus dem Preset. Ausgabelimits (Punkt 4) gelten danach weiterhin.

Kein Modus ergänzt eigene Werte. Eine [Szene](../roleplay/scenes.md) folgt diesen Ebenen wie jeder Roleplay-Chat. Game nutzt gespeicherte Verbindungs- und Chat-Parameter, ohne Sampling, Reasoning oder eine Mindestausgabe zu erzwingen.

<a id="some-models-ignore-some-parameters"></a>

## Manche Modelle ignorieren manche Parameter

Nicht jedes Modell akzeptiert jeden Parameter. Weiß Marinara, dass ein Modell eine Einstellung ignoriert oder ablehnt, lässt es sie aus der Anfrage heraus und blendet ihr Bedienelement aus. So zeigen **Erweiterte Parameter** und **Standard-Chatparameter** eines Modells nur, was das Modell tatsächlich erhält. Häufig ist das bei Reasoning-Modellen, die Sampling-Einstellungen wie Temperatur verweigern. Beispielsweise akzeptieren Modelle von Gemini 3 und Gemini 4 weder **Temperatur** noch **Top P**, **Top K**, **Häufigkeitsstrafe** oder **Präsenzstrafe**. Ein Modell, das Marinara nicht kennt, erhält bei einem Anbieter mit eingebauter Modellliste nur **Maximale Ausgabe-Tokens** und eigene Parameter.

Manche Dienste blockieren eine Einstellung auch dann, wenn das Modell selbst sie akzeptiert. OpenRouter listet auf, was jedes Modell annimmt, und Marinara blendet den Rest aus. Andere Dienste teilen das erst mit, indem sie eine Anfrage ablehnen. Nennt die Ablehnung eine dieser Einstellungen, sendet Marinara die Nachricht noch einmal ohne sie, damit die Antwort trotzdem ankommt. Für diesen Dienst und dieses Modell lässt Marinara die Einstellung ab dann weg. Ihr Bedienelement wird wie die anderen ausgeblendet. Marinara merkt sich das 30 Tage lang. Eine Einstellung, die du selbst unter eigene Parameter hinzufügst, wird immer so gesendet, wie du sie eingetragen hast.

Klick auf **Nicht unterstützte Parameter anzeigen**, um die ausgeblendeten Bedienelemente trotzdem zu sehen. Bei jedem steht **Wird nicht an dieses Modell gesendet**. Solange dieses Modell antwortet, bewirken Änderungen daran nichts.

Die Liste richtet sich nach dem Modell, das im Chat antworten wird:

- Ein Chat mit eigenem Modell verwendet dieses Modell. Das gilt auch für ein Modell, das du nur für diesen Chat aus der Modellliste der Verbindung auswählst.
- Ein Chat ohne eigenes Modell antwortet mit deinem Main-Modell. Er zeigt deshalb dessen Einstellungen an, und der Bereich Erweiterte Parameter weist darauf hin („Dieser Chat hat kein eigenes Modell und verwendet deshalb dein Main-Modell…“).
- Ein Chat mit **Shuffle** zeigt alle Einstellungen, weil jede Antwort von einem anderen Modell kommen kann. Jedes Modell ignoriert die Einstellungen, die es nicht verwendet.

Bei einem Auto-Routing-Modell, bei dem jedes Mal ein anderes Modell antworten kann, verhalten sich Parameter womöglich von Zug zu Zug unterschiedlich. Leg dich auf ein Modell fest, damit das Verhalten stabil bleibt.

<a id="parameters-for-agents"></a>

## Parameter für Agenten

Agentenaufrufe nutzen die **Standard-Chatparameter**, die in dem Modell gespeichert sind, über das sie laufen: zuerst im eigenen Modell des Agenten, dann im Modell für die Aufgabe **Agenten**, dann im Modell des Chats. Send-Schalter und Modellgrenzen gelten wie bei einer Chat-Antwort. Die folgenden Regeln erklären, wann Agenten den Bereich **Erweiterte Parameter** eines Chats nutzen.

In Roleplay gelten der **Reasoning-Aufwand** eines Chats und sein Send-Schalter auch für das **Prompt-Modell** von Illustrator. Automatische Illustrationen, Erzählerbefehle und manuelle Illustrationen verwenden diese Chat-Einstellung, wenn du sie festlegst. Das Ausweichmodell nutzt seinen eigenen gespeicherten Denkaufwand, falls es einen hat.

- **An Agenten gesendet:** Temperatur, Top P, Top K, Häufigkeitsstrafe, Präsenzstrafe, Reasoning-Aufwand, Ausführlichkeit, Service-Stufe, eigene Parameter, eigene Header und die zusätzlichen Parameter, die du unter **Einstellungen**, dann **Erweitert**, dann **Eigene Anfrageparameter** hinzufügst, etwa Top A oder einen Seed. Ein Parameter mit ausgeschaltetem Send-Schalter wird nicht gesendet.
- **Nicht an Agenten gesendet:** maximale Ausgabe-Tokens, Stoppsequenzen, Prefills, Thinking-Tags und andere Einstellungen für das Promptformat. Jeder Agent behält seinen eigenen Wert für **Maximale Ausgabe-Tokens**.
- **Temperature:** Ein Agent nutzt die Temperatur der Verbindung oder 0,7, wenn keine gespeichert ist. Beholder nutzt immer 0, und der Prompt-Autor von Illustrator nutzt seinen eigenen Wert. Während einer Chat-Antwort übernehmen Agenten über die Verbindung des Chats die Temperatur und die Send-Schalter, die der Chat ermittelt hat. Wiederholungen nutzen die gespeicherten Werte der Verbindung.
- **Reasoning-Aufwand:** Eine gewählte Stufe oder **Aus** gilt für jeden Agenten über diese Verbindung, dessen Modell sie annimmt, sobald der Send-Schalter an ist. **Eigene Standardwerte für diese Verbindung verwenden** übernimmt für diesen Schalter den Zustand, mit dem die Einstellung gerade gesendet wird. Eine hohe Stufe macht Agenten langsamer und teurer. Wähl deshalb eine niedrigere Stufe oder lass den Schalter aus, damit sie weniger nachdenken. Ist keine Stufe gespeichert, fordern Agenten, die in JSON antworten, ausgeschaltetes Denken an, und andere Agenten belassen den Standard des Modells. Bei Gemini 4 Argon und Carbon lässt sich das Denken nicht abschalten, deshalb senden ihre Agenten bei Google AI Studio und Vertex stattdessen **Mittel**, und die Agenten von Gemini 4 Hydrogen, Gemini 4 Neon und Gemini Helium senden **Hoch**.
- **Platz zum Nachdenken:** Speichert die Verbindung einen Wert für den Reasoning-Aufwand oder ist das Modell Gemini 4 Argon, Carbon, Hydrogen oder Neon oder Gemini Helium, gibt Marinara zusätzlich zum Wert für **Maximale Ausgabe-Tokens** des Agenten Platz zum Nachdenken, innerhalb der Ausgabegrenze der Verbindung, des Modelllimits und des freien Kontexts. Ein eigener Endpunkt bekommt diesen Platz auch dann, wenn er die Stufe nicht sendet.

Installierte Agentenpakete folgen denselben Verbindungswerten. Ein Wert, den die Verbindung speichert und sendet, ersetzt die Vorgabe des Pakets; alles, was nicht gesetzt ist, behält die eigene Einstellung des Pakets. Sind **Reasoning-Aufwand** oder **Maximale Ausgabe-Tokens** in der Verbindung ausgeschaltet, werden sie nicht gesendet, auch wenn das Paket sie anfordert. Temperatur und Ausführlichkeit sind anfangs ausgeschaltet, daher bleibt bei ihnen der eigene Wert des Pakets.

Die Szenenplanung und die Zusammenfassung, die **Szene beenden** schreibt, folgen ebenso den gespeicherten Werten des Modells. Die Planung behält ihr eigenes Limit von 16.384 Ausgabe-Tokens, sofern das Modell kein größeres speichert. Ein kleiner gespeicherter Wert für **Maximale Ausgabe-Tokens** kürzt den Plan also nicht.

## Grenzen für den Chatverlauf

Diese Einstellungen unter **Advanced parameters** legen fest, wie viel Chatverlauf jeder Prompt enthält. Sie werden nicht als Parameter an das Modell gesendet.

### Grenze für Kontextnachrichten

**Kontextnachrichten begrenzen**, auch als **Limit für Kontextnachrichten** beschriftet, schickt statt des ganzen Chats nur die letzten N Nachrichten. Standardmäßig ist die Option aus. Schaltest du sie ein, steht die Anzahl auf 50; möglich sind 1 bis 9.999. Eine kleinere Zahl senkt die Kosten und beschleunigt alles, dafür erinnert sich die KI an weniger. Beim Einschalten wird außerdem **Alte Nachrichten schrittweise entfernen** mit 10 aktiviert, sofern du noch keine Schrittgröße gesetzt hast: Ein Limit, das pro Antwort eine Nachricht entfernt, verhindert die Wiederverwendung des Verlaufs im Prompt-Cache.

In einem Roleplay-Chat mit eingeschaltetem **Erweiterter Erinnerungsabruf** gilt diese Grenze nicht. Wie viel Verlauf mitgeht, legt Advanced Memory Recall über **Maximal erlaubter Kontext vor der Komprimierung (Tokens)** fest. Willst du weniger senden, senk diesen Wert unter **Chat-Einstellungen → Memory Recall**. Siehe [Advanced Memory Recall](../agents/advanced-memory.md).

<a id="drop-old-messages-in-steps"></a>

### Alte Nachrichten schrittweise entfernen

**Alte Nachrichten schrittweise entfernen** ist standardmäßig aus. Ist die Option an, entfernt Marinara alte Nachrichten in Gruppen dieser Größe aus dem Prompt statt einer Nachricht pro Antwort. Anfangswert 10, Bereich 2–100.

Ohne diese Option fällt in einem langen Chat bei jeder Antwort die älteste Nachricht weg, sobald eine Grenze erreicht ist. Der Anfang des Verlaufs ändert sich dann in jedem Zug, sodass das Prompt-Caching ihn nicht wiederverwenden kann. Bei einer Schrittgröße von 10 bleibt der Anfang etwa zehn neue Nachrichten lang gleich, dann fallen zehn auf einmal weg. Die meisten Antworten verwenden den zwischengespeicherten Verlauf erneut; etwa jede zehnte Antwort schreibt einen neuen Cache. Für den übrigen Prompt siehe [Abschnitte für Prompt-Caching anordnen](presets.md#order-sections-for-prompt-caching).

Das gilt überall, wo alte Nachrichten gekürzt werden:

- **Kontextnachrichten begrenzen**.
- Kontextgröße der Verbindung, wenn der Prompt nicht hineinpasst.
- **Max. Nachrichten** beim Chatverlauf des Presets.
- Zusammengefasste Nachrichten, wenn **Zusammengefasste Nachrichten ausblenden** an ist. Hier bildet die Zusammenfassung selbst den Schritt: Zusammengefasste Nachrichten werden nur in dem Zug aus dem Chatverlauf entfernt, in dem eine neue Zusammenfassung gespeichert wird. In diesem Zug ändern sich die vergangenen Ereignisse ohnehin. Zwischen den Zusammenfassungen bleibt der Anfang des Verlaufs gleich.

Nachteil: Direkt nach einem Schritt sieht die KI um bis zu diese Anzahl weniger alte Nachrichten, als hineinpassen würden. Eine Schrittgröße über der Hälfte von **Kontextnachrichten begrenzen** zählt als halbes Limit, damit nie nur wenige Nachrichten übrig bleiben. Advanced Memory Recall bemisst den Verlauf nach Szenen; dabei ist diese Einstellung verborgen.

Wenn automatische Zusammenfassungen zusammengefasste Nachrichten ausblenden, setze **Kontextnachrichten begrenzen** mindestens auf diese Summe: **Ende der letzten Nachrichten**, den Wert **Alle** der Zusammenfassung, zwei Nachrichten pro Antwort unter **Rückblickend lesen**, eine für die beantwortete Nachricht und die Schrittgröße. Bei 10 behaltenen Nachrichten, Alle 5, Read behind 1 und Schrittgröße 10 sind das 28. Ein kleineres Limit entfernt zwischen Zusammenfassungen Nachrichten und schreibt jedes Mal den Cache neu. Der Bereich Erweiterte Parameter zeigt die Zahl, wenn das Limit zu klein ist.

Ist **Memory Recall** an, werden Nachrichten für den Abruf gespeichert, sobald sie das Limit verlassen. Mit Schritten beginnt das einen Schritt früher, damit eine vorzeitig entfernte Nachricht weiterhin abgerufen werden kann.

### Frühere Reasoning-Blöcke ausschließen

**Frühere Reasoning-Blöcke ausschließen** ist standardmäßig an. Gespeichertes Reasoning aus früheren Zügen bleibt damit aus neuen Prompts heraus. Lass die Option an, solange du keinen klaren Grund hast, altes Reasoning erneut einzuspeisen.

Schaltest du sie aus, erscheint **Past reasoning blocks** (frühere Reasoning-Blöcke). Der Standard ist 1 und behält den neuesten verfügbaren Reasoning-Block. Der Wert 0 nimmt alle verfügbaren Blöcke auf. Gespeicherte Gedanken werden dadurch nicht gelöscht, und erneut gesendet werden kann nur Reasoning, das die aktuelle Verbindung unterstützt.

## Image captioning

Mit **Image captioning** (Bildbeschreibung) beschreibt Marinara jedes angehängte Bild mithilfe eines anderen Modells in Worten, statt das Bild selbst zu senden. Nutz das bei Modellen, die keine Bilder sehen können. Standardmäßig ist die Option aus.

1. Schalte in **Erweiterte Parameter** die Option **Image captioning** ein.
2. Wähl im Dropdown-Menü **Captioning model** (Modell für die Bildbeschreibung) ein Modell.
3. Optional kannst du den **Prompt für Bildbeschreibungen** bearbeiten, also die Anweisungen, die mit jedem Bild gesendet werden. Der Zurücksetzen-Button oder das Leeren des Feldes stellt den engineweiten Prompt für „Bilder lesen“ wieder her. Der Prompt wird nur für diesen Chat gespeichert, und **Als Verbindungsstandard speichern** kopiert ihn nicht.

Das Feld erscheint auch bei ausgeschaltetem Schalter, wenn unter **Bibliothek › Verbindungen** ein Modell für **Bilder lesen** eingestellt ist: Dieses Modell beschreibt dann die Bilder des Chats, wenn dessen eigenes Modell sie nicht sehen kann.

### Was das lesende Modell gefragt wird

Öffne unter **Bibliothek › Verbindungen** bei **Standardwerte** den Eintrag **Bilder lesen** und wähle unter der Modellliste **Einstellungen für „Bilder lesen“**. Diese gelten für jeden Chat:

- **Anweisungen**: der System-Prompt, der mit jedem Bild gesendet wird. Ein eigener **Prompt für Bildbeschreibungen** des Chats ersetzt ihn.
- **Anfrage**: die Nachricht, die mit jedem Bild gesendet wird. `{{filename}}` wird zum Dateinamen des Bildes.
- **Antwortlänge (Tokens)**: standardmäßig 700. Ein nachdenkendes Modell verbraucht einen Teil davon fürs Nachdenken. Gib ihm also mehr Platz (oder schalte sein Nachdenken aus), wenn Beschreibungen leer oder abgeschnitten zurückkommen. Ein beim Modell gesetztes Limit für **Maximale Ausgabe-Tokens** gilt weiterhin.
- **Temperatur**: standardmäßig 0,2.

**Anweisungen** und **Anfrage** haben einen Zurücksetzen-Button, der den eingebauten Text wiederherstellt. Leere **Antwortlänge** oder **Temperatur**, um wieder den eingebauten Wert zu verwenden. Beschreibt ein lokales Modell ein Bild bei einer direkten Anfrage gut, aber nicht über Marinara, kopiere den dabei verwendeten System-Prompt und die Frage in **Anweisungen** und **Anfrage**. Inline-Nachdenken eines Modells (`<think>…</think>`) wird aus der Beschreibung entfernt.

Wenn es nicht funktioniert hat: Schlägt die Bildbeschreibung fehl, weil die Verbindung dafür defekt oder gelöscht ist oder nichts zurückliefert, bricht die Antwort mit dem Fehler **Image captioning failed** ab. Marinara sendet dann nicht ersatzweise das Bild. Repariere oder wechsle das Modell für die Bildbeschreibung, oder schalte **Image captioning** aus.

## Verwandte Anleitungen

- [Preset-Editor und Prompt-Manager](presets.md)
- [Peek Prompt: Sieh nach, was die KI bekommen hat](../chats/peek-prompt.md)
- [Verbindung zu einem KI-Anbieter herstellen](../connections/connecting-to-a-provider.md)
