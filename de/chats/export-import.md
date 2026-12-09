# Chats exportieren und importieren

Speichere einen Chat als Datei, gib ihn als lesbare Geschichte weiter oder lade eine Chat-Datei aus Marinara oder SillyTavern (eine andere Roleplay-Chat-App) wieder ein. Exportieren kannst du einen einzelnen Chat, einen Teil eines Chats oder viele Chats auf einmal.

## Diese Dateiformate begegnen dir

| Format | Was es ist | Wieder importierbar? |
| --- | --- | --- |
| **JSONL** | JSON Lines, eine reine Textdatei mit einer Nachricht pro Zeile. Das Standardformat. | Ja |
| **Text** | Ein lesbares Transkript als `.txt`. | Nein |
| **Markdown** | Eine lesbare `.md`-Datei. Sie beginnt mit dem Namen des Chats und dem Zeitraum, den er abdeckt, und führt dann jede Nachricht unter dem Namen ihres Absenders auf. | Nein |
| **Story** | Eine gestaltete Webseite als `.html` mit Namen und Avatar jedes Absenders. Öffne sie im Browser, um sie zu lesen, weiterzugeben oder zu drucken. | Nein |

**Markdown**- und **Story**-Dateien lassen Systemnachrichten und vor dir verborgene Nachrichten weg. Der Chat-Import akzeptiert nur `.jsonl`. Exportiere also als **JSONL**, wenn du den Chat später wieder importieren willst.

Eine **JSONL**-Datei lässt ein paar Adressen weg, die mit dem Chat gespeichert sind: den Webhook des Discord-Mirrors, die DeepLX-Adresse, den DeepL-Key und die Intiface-Adresse. Auch ein Import bringt sie nie mit. Trag sie in den **Chat-Einstellungen** des importierten Chats neu ein, wenn du sie nutzt.

Eine **JSONL**-Datei des gesamten Chats bewahrt auch dessen Gedächtnis: die Erinnerungen von Memory Recall in jedem Chat sowie in einem Roleplay-Chat die Szenenzusammenfassungen, Erinnerungen und Einstellungen von Advanced Memory. Ein importierter Chat behält sie in dieser oder einer anderen Installation. Seine Charaktere werden zuerst anhand der ID, dann anhand des Namens zugeordnet. Die Datei enthält keine Suchvektoren, deshalb baut deine Embedding-Quelle sie nach dem Import im Hintergrund neu auf. Advanced Memory ruft seine Szenen ab der ersten Antwort ab; Erinnerungen von Memory Recall werden abgerufen, sobald ihre Vektoren erstellt sind. Ein Bereichsexport lässt das Gedächtnis weg.

## Einen einzelnen Chat exportieren

1. Öffne den Chat.
2. Öffne **Chat-Einstellungen** und klapp **Chat-Verzweigungen** unter **Chatname** auf. Die Export-Schaltflächen liegen in diesem Abschnitt, auch wenn der Chat nur eine Verzweigung hat.
3. Wähle **Exportieren** und dann **JSONL**, **Klartext**, **Markdown** oder **Geschichte**.

Du kannst auch das **⋯**-Menü eines Chats in der Chatliste öffnen und **Exportieren…** wählen.

Der Browser lädt die Datei herunter. Sie enthält die Verzweigung, die du gerade ansiehst, samt ihrer Nachrichten.

## Einen Teil eines Chats exportieren

Mit **Export a range** (Bereich exportieren) speicherst du nur einige Nachrichten. In Game-Chats gibt es diese Funktion nicht.

1. Klick in **Chat-Verzweigungen** auf **Export a range**.
2. Klick zuerst die erste und dann die letzte Nachricht an. Ein Hinweis lautet „Select the first and last message to export.“
3. Klick auf **Export selected** (Auswahl exportieren).
4. Prüf im Dialog **Export messages** (Nachrichten exportieren) die Anzahl der Nachrichten sowie die erste und die letzte Nachricht und wähle dann **Text**, **Markdown**, **JSONL** oder **Story**.

Marinara exportiert alle Nachrichten von der ersten bis zur letzten, die du ausgewählt hast. Mit **Cancel** (Abbrechen) beendest du den Vorgang, ohne zu exportieren.

## Mehrere Chats auf einmal exportieren

1. Klick in der Seitenleiste **Chats** auf den Tab des gewünschten Modus: **Conversation**, **Roleplay** oder **Game**. Jeder Tab exportiert nur seine eigenen Chats.
2. Klick oben in der Seitenleiste auf **Select chats** (Chats auswählen, das Häkchen).
3. Klick jeden gewünschten Chat an. Eine Leiste unten zeigt die Anzahl, etwa „3 selected“.
4. Klick in der Leiste auf **Export**.

Der Browser lädt eine `.zip`-Datei mit einem JSONL-Transkript pro Chat herunter. Der Sammelexport nutzt immer **JSONL**. Siehe [Die Chatliste verwalten](managing-chats.md#selecting-multiple-chats).

## Einen Chat als neuen Chat importieren

So entsteht ein neuer Chat aus einer `.jsonl`-Datei, die Marinara gespeichert oder SillyTavern exportiert hat.

1. Klick in der Seitenleiste **Chats** auf den Tab des gewünschten Modus. Der importierte Chat übernimmt den Modus des geöffneten Tabs, nicht den Modus aus der Datei.
2. Klick neben **Neu** auf die Schaltfläche **Import** (Importieren, der Download-Pfeil). Ihre Beschriftung lautet **Import SillyTavern or Marinara chat JSONL**. Die Dateiauswahl öffnet sich, und oben in der Chatliste erscheint die Leiste **Chat importieren** mit den Importoptionen. Sie scrollt mit deinen Chats mit, sodass Suche, Tags und Sortierung oben bleiben. Klick auf ihr **X**, um sie zu schließen.
3. Lass **Tag imported** (als importiert markieren) und **Tag source** (Quelle markieren) angehakt, um den Chat mit **Imported** und **ST** (oder bei einem von Marinara exportierten Chat mit **Marinara**) zu taggen, oder entferne die Haken.
4. Leg deine `.jsonl`-Datei auf der Leiste ab oder klick auf **Browse…** (Durchsuchen…) und wähl sie aus.

Es erscheint „Imported N messages“, und Marinara öffnet den neuen Chat. Ausführlicher zu SillyTavern-Dateien: [Aus SillyTavern importieren](../data/importing-from-sillytavern.md).

Wenn es nicht funktioniert hat: Eine kleine Meldung am unteren Bildschirmrand lautet **Import failed** und nennt den Grund. Prüf, ob die Datei auf `.jsonl` endet. Eine Datei, die kein Chat ist (etwa eine Charakterkarte oder ein Preset), wird mit `That file isn't a chat.` abgewiesen, und nichts wird importiert.

## Einen Chat als neue Verzweigung importieren

So lädst du eine `.jsonl`-Datei als neue Verzweigung in einen Chat, den du schon hast. Siehe [Chat-Verzweigungen](branches.md).

1. Öffne den Chat, der die Verzweigung bekommen soll.
2. Öffne **Chat-Einstellungen**, klapp **Chat-Verzweigungen** auf und klick auf **Import**.
3. Wähl deine `.jsonl`-Datei aus.

Es erscheint „Imported N messages as a new branch“. Die Verzweigung übernimmt Charaktere, Persona, Verbindung und Prompt-Preset des geöffneten Chats.

## Reasoning und private Notizen in Exporte übernehmen

Zwei Einstellungen entscheiden, ob versteckter Text in Export-Dateien landet. Beide sind Schalter unter **Einstellungen → Daten → Chat-Exporte**, und beide sind standardmäßig aus. Sie gelten für Exporte einzelner Chats und für `.zip`-Exporte.

| Einstellung | Wenn an |
| --- | --- |
| **Include reasoning in exports** | Nimmt die gespeicherten Denkschritte des Modells in jedes Format auf. In **Markdown**- und **Story**-Dateien stehen sie in einem aufklappbaren Abschnitt **Thinking** (Nachdenken) unter der Nachricht. |
| **Include private notes in exports** | Nimmt deine privaten Notizen zu Nachrichten in **JSONL**- und **Text**-Exporte auf. |

> **Warnung:** Lass beide aus, bevor du ein Transkript weitergibst. Verstecktes Reasoning und private Notizen können Dinge enthalten, die du gar nicht mitschicken wolltest.
