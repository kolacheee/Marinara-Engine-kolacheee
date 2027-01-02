# Eigene Tools und Function Calling

Ein eigenes Tool (auch Function genannt) lässt die KI mitten im Chat eine kleine Aktion ausführen. Die Aktion kann einen festen Text zurückgeben, eine Webadresse aufrufen oder ein kurzes Skript auf dem Server ausführen. Nutze eines, wenn die KI etwas nachschlagen oder berechnen soll, statt zu raten.

Function Calling bedeutet, dass die KI die App bittet, eine Aktion auszuführen, und das Ergebnis dann in ihrer Antwort verwendet. Marinara bringt bereits eingebaute Tools mit, etwa Würfelwürfe, die Lorebook-Suche und Änderungen am Spielzustand. Deine eigenen Tools arbeiten daneben. Ein eigenes Tool hängt nicht an einer Charakterkarte. Du schaltest es für einen Chat ein oder hängst es an einen Agenten (einen Helfer, der neben deinem Chat mitläuft).

> **Hinweis:** Tools brauchen eine Verbindung, die sie unterstützt. Abonnement-Verbindungen von Claude und Grok ignorieren Tool-Definitionen, deshalb zeigt **Chat-Einstellungen** bei ihnen einen Hinweis und deaktiviert die Tool-Bedienelemente. Textbefehle und Würfel-Tags funktionieren weiterhin.

## Ein Tool erstellen

Bevor du anfängst: Deine Tools liegen auf der Seite **Custom tools** (eigene Tools). Öffne **Library → Custom tools** (Bibliothek → eigene Tools). Links werden deine Tools aufgelistet, rechts bearbeitest du das ausgewählte. Du kannst ein Tool auch aus einem Chat heraus über **Chat-Einstellungen → Funktionsaufrufe → Funktionen hinzufügen → Neue eigene Funktion** anlegen. Im klassischen Layout liegen Tools im Panel **Presets**, im Bereich **Functions** (Funktionen) mit dem Schraubenschlüssel-Symbol. Öffnest du Marinara von einem anderen Gerät aus, speichere zuerst das Admin-Secret unter **Settings → Advanced → Security** (Einstellungen → Erweitert → Sicherheit). Es muss mit `ADMIN_SECRET` auf dem Server übereinstimmen; siehe [Referenz zur Server-Konfiguration](../CONFIGURATION.md).

Für einen ersten Versuch wähle **Statisches Ergebnis**: Dieser Typ braucht sonst nichts.

<a id="creating-a-tool"></a>

1. Öffne **Library → Custom tools** und klick auf **New tool** (neues Tool). Ein leerer Tool-Editor öffnet sich.
2. Gib einen Namen in Kleinbuchstaben und snake_case ein, etwa `check_weather`. Genau unter diesem Namen ruft die KI das Tool auf. Er beginnt mit einem Kleinbuchstaben und besteht danach aus Kleinbuchstaben, Ziffern und Unterstrichen.
3. Fülle **Description** (Beschreibung) aus. Formuliere sie als Anweisung an die KI, denn die KI entscheidet anhand dieses Textes, wann sie das Tool aufruft. Beispiel: `Get the current weather for a city the user names.`
4. Ergänze die Parameter, die das Tool braucht (siehe [Parameter hinzufügen](#add-parameters)).
5. Wähle im Dropdown-Menü **Ausführungsart** einen Typ: **Statisches Ergebnis**, **Webhook** oder **Skript**. Die Beschreibung des Typs erscheint unter dem Dropdown-Menü.
6. Fülle das Feld für diesen Typ aus (siehe [Einen Ausführungstyp wählen](#choose-an-execution-type)).
7. Klick auf **Save** (Speichern). Neben der Schaltfläche blitzt kurz ein grünes **Saved** auf.

Regeln für Namen und Beschreibungen:

- Der Name ist 1 bis 100 Zeichen lang, die Beschreibung 1 bis 500 Zeichen.
- Zwei Tools dürfen nicht denselben Namen tragen, und ein Tool darf keinen eingebauten Namen wie `roll_dice`, `update_game_state`, `set_expression`, `trigger_event`, `search_lorebook`, `web_search`, `web_fetch` oder `update_about_me` verwenden. Bei einer Kollision erscheint eine Meldung wie `"your_name" is a reserved built-in tool name.`
- Verlässt du den Editor mit ungespeicherten Änderungen, bietet ein Banner **Keep editing**, **Discard** oder **Save & close** an.

## Deine Tools verwalten

Auf der Seite **Custom tools** zeigt jedes Tool in der Liste seinen Namen, seinen Typ und die Anzahl seiner Parameter sowie einen Ein-/Aus-Schalter. Klick auf ein Tool, um es zu bearbeiten.

- **Import** über der Liste lädt Tools aus einer `.zip`- oder `.json`-Datei. Webhook- und Script-Tools werden ausgeschaltet importiert, damit du sie prüfen kannst, bevor du sie einschaltest.
- **Export all** (alle exportieren) speichert alle Tools in `marinara-functions.zip`. Ist eine Webhook-Adresse enthalten, warnt Marinara dich zuerst, weil die Adresse einen Key enthalten kann.
- **⋯** an einem Tool (oder ein Rechtsklick darauf) bietet **Export**, **Select** (auswählen) und **Delete** (löschen).
- Mit **Select** über der Liste kannst du mehrere Tools auswählen und sie dann über die Leiste unter der Liste **Export** oder **Delete**.

Im klassischen Layout hat die Überschrift des Bereichs **Funktionen** die Schaltflächen **Funktion erstellen**, **Funktionen aus ZIP oder JSON importieren** und **Funktionen als ZIP exportieren**, und jede Zeile enthält **Funktion bearbeiten** und **Funktion löschen**.

<a id="add-parameters"></a>

## Parameter hinzufügen

Parameter sind die Eingaben, die die KI beim Aufruf an dein Tool schickt. Jeder Parameter hat einen Namen, einen Typ, eine Pflicht-Markierung und eine Beschreibung.

1. Klick in der Gruppe **Parameter** auf **Parameter hinzufügen**.
2. Gib einen Namen ein, etwa `city`.
3. Wähle einen Typ: `string`, `number`, `boolean`, `array` oder `object`.
4. Aktiviere **Required** (Pflichtfeld), wenn die KI diesen Wert immer mitschicken muss.
5. Schreib eine Beschreibung, die der KI erklärt, was der Wert bedeutet, etwa `The city name to look up, such as Tokyo.`
6. Optional: Liste bei einem Parameter vom Typ `string` oder `number` unter **Erlaubte Werte** auf, welche Werte die KI senden darf. Gib sie durch Kommas getrennt ein, etwa `celsius, fahrenheit`, und drück Enter. Lass das Feld leer, um jeden Wert zuzulassen.

Die KI sieht die Liste beim Aufruf des Tools. Sendet sie einen anderen Wert, lehnt Marinara den Aufruf ab und nennt ihr die erlaubten Werte, damit sie es erneut versuchen kann. Groß- und Kleinschreibung zählen: `Celsius` ist nicht `celsius`. Um einen Wert zu entfernen, klick auf das **×** daneben. Ein Wechsel des Typs leert die Liste.

> **Hinweis:** Gemini-Modelle können keine Zahlenliste lesen. Schreib die Zahlen auch in die Beschreibung, damit die KI sie vor ihrem ersten Aufruf kennt.

Mit **Parameter hinzufügen** fügst du weitere Zeilen hinzu, mit der Minus-Schaltfläche einer Zeile entfernst du sie. Eine Zeile ohne Namen fällt beim Speichern weg.

Scheint die KI ein importiertes Tool nie aufzurufen, sind seine Parameter womöglich ungültig. Die App überspringt das Tool dann, ohne dir Bescheid zu geben. Lösche die Parameter und leg sie von Hand neu an.

<a id="choose-an-execution-type"></a>

## Einen Ausführungstyp wählen

### Statisches Ergebnis

Ein **Statisches Ergebnis**-Tool gibt bei jedem Aufruf denselben Text zurück. Es braucht keinen externen Dienst. Seine Beschreibung lautet **Gibt beim Aufruf einen festen Text zurück.**

Das einzige Feld ist **Statisches Ergebnis**, ein mehrzeiliges Textfeld. Lässt du es leer, gibt das Tool `OK` zurück.

Beispiel: ein Tool namens `store_hours` ohne Parameter mit diesem Wert für **Statisches Ergebnis**:

```text
We are open Monday to Friday, 9am to 5pm. We are closed on weekends.
```

Ruft die KI `store_hours` auf, bekommt sie diesen Text zusammen mit dem Tool-Namen und allen gesendeten Argumenten und kann dem Nutzer deine Öffnungszeiten nennen.

### Webhook

Ein **Webhook**-Tool schickt den Aufruf an eine Webadresse und gibt die Antwort dieses Dienstes an die KI zurück. Ein Webhook ist eine Adresse, die Daten annimmt und Daten zurückschickt. Seine Beschreibung lautet **Sends a POST request to an external URL.**

Das einzige Feld ist **Webhook URL**. Die App schickt eine POST-Anfrage, eine Art, Daten an einen Webdienst zu senden. Der Anfragerumpf ist JSON, ein reines Textformat für strukturierte Daten, und sieht so aus:

```json
{ "tool": "your_tool_name", "arguments": { ... } }
```

Schaltest du **Include hidden chat context** (verborgenen Chat-Kontext mitgeben) ein, enthält der Rumpf zusätzlich einen Wert `context`. Der Dienst antwortet mit JSON oder reinem Text, und diese Antwort geht an die KI zurück.

Eine Webhook-Adresse enthält oft ein geheimes Token, deshalb zeigt **Webhook-URL** nach dem Speichern Punkte statt der Adresse. Lass die Punkte stehen, um die gespeicherte Adresse zu behalten, oder ersetze sie durch eine neue.

Beispiel: ein Tool namens `check_weather` mit einem erforderlichen String-Parameter `city` und dieser **Webhook URL**:

```text
https://api.example.com/weather
```

Ruft die KI es mit `city` = Tokyo auf, schlägt dein Dienst das Wetter nach und antwortet, und die KI verwendet die Antwort in ihrer Nachricht.

Grenzen:

- Die Antwort ist auf 512 KB begrenzt.
- Für jeden Aufruf gilt ein Zeitlimit. Der Standard sind 60 Sekunden (`CUSTOM_TOOL_TIMEOUT_MS`).
- Standardmäßig sind nur `https://`-Adressen erlaubt. Private und lokale Adressen wie `localhost` oder eine Adresse im Heimnetzwerk sind blockiert, bis ein Admin des Servers sie freigibt. Siehe [Referenz zur Server-Konfiguration](../CONFIGURATION.md).
- Schlägt der Aufruf fehl oder läuft er ins Zeitlimit, bekommt die KI ein Fehlerergebnis, und der Chat läuft weiter.

Wenn es nicht funktioniert hat: Prüfe, ob die Adresse mit `https://` beginnt und erreichbar ist. Eine lokale Adresse bleibt blockiert, solange der Admin sie nicht freigibt. Ein langsamer Dienst kann das Limit von 60 Sekunden erreichen.

### Script

Ein **Script**-Tool führt ein kurzes Stück JavaScript auf dem Server aus und gibt das Ergebnis zurück. JavaScript ist eine weit verbreitete Programmiersprache. Seine Beschreibung lautet **Runs a JavaScript expression server-side.**

Script-Tools sind standardmäßig aus. Hat dein Server sie nicht eingeschaltet, ist **Skript** im Dropdown-Menü **Ausführungsart** ausgegraut, und ein bernsteinfarbenes Banner zeigt **Script-Tools sind auf diesem Server deaktiviert.** Zum Einschalten trägt der Admin des Servers diese Zeile in die `.env`-Datei des Servers ein. Marinara übernimmt die Änderung von selbst, ein Neustart ist also nicht nötig (siehe [Funktionsschalter](../settings/features.md#server-switches-in-env)). Lade danach die Seite neu.

```text
CUSTOM_TOOL_SCRIPT_ENABLED=true
```

Wenn die Handy-App Marinara auf dem Handy selbst ausführt, schalte stattdessen **Run custom script tools** (eigene Skript-Tools ausführen) unter **Settings → Advanced → Custom script tools** (Einstellungen → Erweitert → Eigene Skript-Tools) ein. Die Änderung gilt sofort.

Das einzige Feld ist **Skriptinhalt**. Das Skript liest `args` (die Werte, die die KI gesendet hat) und muss mit `return` ein Ergebnis zurückgeben. `JSON`, `Math` und `Date` stehen zur Verfügung.

Beispiel: ein Tool namens `add_numbers` mit zwei erforderlichen Number-Parametern `x` und `y` und diesem **Skriptinhalt**:

```js
const result = args.x + args.y;
return { sum: result };
```

Ruft die KI es mit `x` = 2 und `y` = 3 auf, gibt das Tool die Summe 5 zurück. Wirft das Skript einen Fehler, bekommt die KI ein Fehlerergebnis.

Um nachzuvollziehen, was ein Skript tut, schreib mit `console.log`, `console.info`, `console.debug`, `console.warn` oder `console.error` in seine Konsole:

```js
console.log("Adding", args);
```

Die KI sieht diese Ausgabe nie. Du findest sie an zwei Stellen:

- Im Server-Log, mit dem Namen des Tools. `console.warn` und `console.error` erzeugen eine Warnung, die das Log standardmäßig zeigt. Die anderen drei erscheinen nur auf der Stufe `debug`. Siehe [Log-Stufen](../CONFIGURATION.md#logging-levels).
- Zusammen mit dem Fehler unter **Letzte Fehler** des Tools, wenn der Aufruf fehlgeschlagen ist. Siehe [Prüfen, wie ein Tool in deinen Chats funktioniert](#see-how-a-tool-does-in-your-chats).

Marinara behält die ersten 20 Einträge jedes Aufrufs und bis zu 512 Zeichen pro Eintrag, auch wenn das Skript einen Fehler auslöst oder sein Zeitlimit erreicht. `args` und `context` können Text aus deinem Chat enthalten, also prüfe das Log, bevor du es teilst.

Ein Skript führt echten Code auf deinem Server aus, und zwar in einer Sandbox (einem abgeschotteten Bereich, der begrenzt, was Code darf):

- Kein Netzwerkzugriff und kein Dateizugriff.
- Kein Zugriff auf Umgebungsvariablen oder Server-Geheimnisse.
- Ein Zeitlimit. Der Standard sind 60 Sekunden.

Die Sandbox ist keine vollständige Abschottung auf Betriebssystemebene. Wer Tools anlegen darf, kann trotzdem ein Skript schreiben, das CPU oder Arbeitsspeicher verschwendet. Schalte Script-Tools nur auf Servern ein, denen du vertraust, und sei vorsichtig mit Skripten, die andere geschrieben haben.

Wenn es nicht funktioniert hat: Ist **Skript** ausgegraut, bitte den Admin, `CUSTOM_TOOL_SCRIPT_ENABLED=true` zu setzen, und lade dann die Seite neu. Wenn Marinara auf deinem Handy läuft, schalte stattdessen **Run custom script tools** ein.

### Verborgenen Chat-Kontext mitgeben

**Webhook**- und **Script**-Tools können zusätzliche Chat-Daten empfangen, die die KI nicht als Tool-Eingaben sieht. Schalte im Tool-Editor **Include hidden chat context** ein (standardmäßig aus). Dein Tool bekommt dann einen Wert `context`, der Folgendes enthalten kann:

- den Chat-Modus
- den Namen der aktiven Persona und die Charakternamen
- gespeicherte Chat-Variablen
- im Game Mode den Spielzustand

So kann ein Tool sein Ergebnis anpassen, ohne dass die KI all diese Daten übergeben muss.

## Tools für einen Chat einschalten

Ein Tool zu erstellen bringt die KI noch nicht dazu, es zu nutzen. Du schaltest die Tool-Nutzung außerdem für den Chat ein.

1. Öffne einen Chat und dann **Chat-Einstellungen**.
2. Öffne den Bereich **Funktionsaufrufe** mit dem Schraubenschlüssel-Symbol.
3. Schalte **Modell darf Tools nutzen** ein. Die Beschreibung dazu lautet **Allow AI to call functions (dice rolls, game state, etc.)**. In einem neuen Chat ist die Option aus.
4. Prüfe, ob es funktioniert: Frag die KI etwas, das dein Tool beantwortet, beim Beispiel `store_hours` etwa „Wie sind eure Öffnungszeiten?“. Die Antwort sollte den Text des Tools verwenden.

Ist **Modell darf Tools nutzen** eingeschaltet und darunter nichts hinzugefügt, kann der Chat jedes global aktivierte Tool verwenden, das er unterstützt: die eingebauten Tools und jedes eigene Tool, dessen Schalter unter **Library → Custom tools** eingeschaltet ist. Game-Chats brauchen für `search_lorebook` zusätzlich **Let the GM search lore** (GM im Weltwissen suchen lassen).

> **Hinweis:** Einige eingebaute Tools bleiben aus, bis du sie anhakst, auch wenn **Modell darf Tools nutzen** eingeschaltet ist. Dazu gehört `web_fetch`, weil die KI damit selbst wählen kann, welche Webadresse sie liest. Bei den Spotify-Tools ist es genauso.

So begrenzt du einen Chat auf eine Auswahl:

1. Klick auf **Funktionen hinzufügen**. Eine Auswahl öffnet sich, mit einem Suchfeld, das nur Tool-Namen durchsucht.
2. Hake die gewünschten Tools an. Die Liste mischt eingebaute und eigene Tools.
3. Klick auf **Auswahl hinzufügen**.

Sobald du Tools hinzugefügt hast, funktionieren in diesem Chat nur noch diese. **Neue eigene Funktion**, die Schaltfläche unter **Funktionen hinzufügen**, öffnet den Tool-Editor für ein neues Tool.

Game-Chats können eine separate Verbindung für die Tool-Planung verwenden. Kosten und Verhalten erklärt [Optionale Tool-Planung und Lorebook-Suche](../game/getting-started.md#optional-tool-planning-and-lore-searches).

Wenn es nicht funktioniert hat: Prüfe, ob **Modell darf Tools nutzen** eingeschaltet ist, ob das Tool in der Liste des Chats steht, falls du bestimmte Tools hinzugefügt hast, und ob der Schalter des Tools unter **Library → Custom tools** eingeschaltet ist. Eine klarere **Description** und klarere Parameterbeschreibungen helfen der KI zu entscheiden, wann sie das Tool aufruft.

## Tools an einen Agenten hängen

Du kannst ein Tool auch einem Agenten statt einem Chat geben.

1. Öffne **Library → Agents** (Bibliothek → Agenten) und darin einen Agenten.
2. Öffne seine Gruppe **Tools / Funktionsaufrufe**.
3. Schalte die Tools ein, die dieser Agent nutzen darf.

**Modell darf Tools nutzen** im Bereich **Funktionsaufrufe** des Chats musst du trotzdem einschalten. Die Fußzeile des Agenten-Editors erinnert dich daran. Mehr zu Agenten allgemein findest du unter [Eigene Agenten erstellen](../agents/custom-agents.md).

<a id="see-how-a-tool-does-in-your-chats"></a>

## Prüfen, wie ein Tool in deinen Chats funktioniert

Marinara kann zählen, wie oft die KI jedes eigene Tool aufruft und wie oft ein Aufruf fehlschlägt. So findest du heraus, ob die KI falsche Werte sendet oder das Tool selbst scheitert.

1. Öffne **Einstellungen → Erweitert → Lorebooks** und schalte **Lorebook- und Tool-Statistik** ein. Die Option ist standardmäßig aus. Gezählt werden nur Aufrufe, während sie eingeschaltet ist.
2. Nutze das Tool in einem Chat oder über einen Agenten.
3. Öffne **Bibliothek → Eigene Tools** und klick auf das Tool. Die Gruppe **Nutzung** unten im Editor zeigt **Aufrufe**, **Fehlgeschlagene Aufrufe** und **Letzter Aufruf**.

**Letzte Fehler** listet die letzten fünf Fehler auf, den neuesten zuerst. Jeder zeigt die Zeit und die Argumente, also die von der KI gesendeten Werte. Lange Argumente werden gekürzt. Hat ein Skript vor dem Fehler in seine Konsole geschrieben, klick auf **Konsolenausgabe**, um sie zu lesen. In der Tool-Liste steht bei jedem Tool mit fehlgeschlagenen Aufrufen ein roter Hinweis, etwa **2 von 9 Aufrufen fehlgeschlagen**.

Beginnt ein Fehler mit `Invalid arguments`, hat die KI falsche Werte gesendet und das Tool wurde nicht ausgeführt. Beschreibe die Parameter genauer oder schalte **Erforderlich** für einen Wert aus, ohne den das Tool auskommt. Klick dann auf **Statistik löschen**, um die Zählung neu zu beginnen.

Wenn du ein Tool löschst, werden auch seine Statistiken gelöscht. Beim Export werden sie nicht mitgenommen.

Das Server-Log erhält ebenfalls für jeden fehlgeschlagenen Aufruf eine Warnung, auch bei ausgeschalteter Option. Sie nennt das Tool, seinen Typ und den Fehler, aber nie die Adresse eines Webhooks. Die Argumente erscheinen nur auf der Stufe `debug` im Log. Siehe [Log-Stufen](../CONFIGURATION.md#logging-levels).

## Tools exportieren und importieren

- Um ein einzelnes Tool zu exportieren, öffne es und wähle **Exportieren** im Menü **⋯** oben im Editor oder **Exportieren** im Menü **⋯** des Tools in der Liste. Das speichert eine `.json`-Datei.
- Um alle Tools zu exportieren, klick über der Liste auf **Alle exportieren**.
- Zum Importieren klick über der Liste auf **Importieren** und wähle eine `.json`- oder `.zip`-Datei. Eine Meldung nennt die Anzahl der importierten Tools.

Im klassischen Layout heißen diese **Funktion exportieren**, **Funktionen als ZIP exportieren** und **Funktionen aus ZIP oder JSON importieren**.

Ein Export lässt jede gespeicherte **Webhook-URL** weg. Trag die Adresse nach dem Import eines Webhook-Tools erneut ein.

Importierte Webhook- und Script-Tools werden immer ausgeschaltet gespeichert, mit ausgeschaltetem **Include hidden chat context**, selbst wenn die Datei eines davon verlangt. Marinara zeigt dann den Typ, die Webhook-Adresse und die Berechtigungen, die die Datei angefordert hat. Öffne jedes importierte Tool, prüfe es und schalte es nur ein, wenn du ihm vertraust. Static-Tools behalten ihren importierten Ein-/Aus-Zustand.

Ein Import überspringt jedes Tool, dessen Name mit einem vorhandenen oder eingebauten Tool kollidiert. Agenten-Pakete enthalten keine eigenen Tools: Exportiere und prüfe sie separat und hänge sie an, nachdem du den Agenten importiert hast.

## Verwandte Anleitungen

- [Eigene Agenten erstellen](../agents/custom-agents.md)
- [Home-Assistant-Integration](../integrations/home-assistant.md)
- [Referenz zur Server-Konfiguration](../CONFIGURATION.md)
