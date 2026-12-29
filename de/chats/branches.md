# Chat-Verzweigungen

Eine Verzweigung ist eine Kopie eines Chats bis zu einer bestimmten Nachricht. Damit probierst du einen anderen Weg aus, während das Original sicher bleibt. In dieser Anleitung erfährst du, wie du Verzweigungen anlegst, zwischen ihnen wechselst, sie ansiehst, umbenennst, löschst, exportierst und importierst.

Alle Verzweigungen eines Chats sind gruppiert. In der Chatliste behält der Chat eine Zeile und zeigt die Anzahl seiner Verzweigungen. Ist bei mindestens einer Verzweigung der Gruppe festgehalten, aus welchem Chat sie stammt, öffnet ein Klick auf die Zahl den Baum; eine Verzweigung ohne diese Angabe steht direkt unter dem Chat. Hat keine Verzweigung der Gruppe diese Angabe (ältere oder importierte Verzweigungen), bleibt die Gruppe bei einer Zeile; ihre Verzweigungen öffnest du dann über **Chat-Verzweigungen**. Eine Verzweigung, die aus einer anderen Verzweigung erstellt wurde, erscheint im Baum unter dieser eingerückt. Jede Verzweigung hat einen Anzeigenamen und eine Zeit der letzten Aktivität, sodass du sie etwa „freundliches Ende“ und „düsteres Ende“ nennen kannst. Der Anzeigename ist unabhängig vom Chatnamen. Eine Game-Gruppe behält eine Zeile, weil Game-Sitzungen nummerierte Sitzungen sind und keine Verzweigungen.

## Die Schaltfläche „Branch from here“

1. Zeig am Computer auf die Nachricht, damit ihre Schaltflächen erscheinen. Halte auf einem Handy oder Tablet die Nachricht gedrückt.
2. Klick auf **Ab hier verzweigen**, das kleine Verzweigungssymbol. Wenn es nicht an der Nachricht steht, findest du es unter **⋯** (**Weitere Aktionen**).
3. Klick im Dialog **Neue Verzweigung erstellen?** auf **Verzweigung erstellen**.

Marinara kopiert den Chat bis einschließlich dieser Nachricht in eine neue Verzweigung. Bis du sie umbenennst, trägt sie den Chatnamen mit einer Verzweigungsnummer, etwa **Wren · Verzweigung 3**. Die Nummer bleibt bei dieser Verzweigung: Löschst du eine andere, werden die verbleibenden nicht neu nummeriert, und eine neue Verzweigung verwendet nie die Nummer einer gelöschten erneut.

Die Verzweigung:

- Behält Modus, Charaktere, Persona, Prompt-Preset und Verbindung bei.
- Verwendet dieselben **Alternativen für Kartenfelder** wie der Ausgangschat. Änderst du eine davon in der Verzweigung, bleibt der Ausgangschat unverändert. Siehe [Ein alternatives Feld in ausgewählten Chats verwenden](../characters/creating-and-editing-characters.md#use-an-alternate-field-in-selected-chats).
- Kopiert jede Nachricht samt allen Swipes und der Angabe, welcher Swipe aktiv war. Siehe [Aktionen für Nachrichten](messages.md).
- Kopiert den Tracker- und Spielzustand, der an den kopierten Nachrichten hängt.
- Behält in einem Roleplay-Chat die Daten von Advanced Memory bei. Erinnerungen an frühere, abgeschlossene Szenen bleiben abrufbereit. Die Szene, von der du abzweigst, wird wieder zur laufenden Szene, und ihre alten Erinnerungen werden verworfen. Siehe [Advanced Memory Recall](../agents/advanced-memory.md#prepare-existing-history).
- Bleibt im selben Chat-Ordner wie die Quelle.

Tages- und Wochenzusammenfassungen wandern nicht mit. Laufende Zusammenfassungen, die vollständig innerhalb der kopierten Nachrichten liegen, werden übernommen. Zusammenfassungen, die über den Verzweigungspunkt hinausreichen, und alte Zusammenfassungen ohne Nachrichtendaten werden ausgelassen; die Verzweigung erstellt neue Zusammenfassungen.

Wenn es nicht funktioniert hat: In einem Szenen-Chat erscheint **Branch from here** nicht. Szenen-Chats haben stattdessen **Clone from here** (ab hier klonen). Siehe [Szenen: Ein Roleplay verzweigen](../roleplay/scenes.md).

## Der Abschnitt „Chat-Verzweigungen“

Öffne **Chat-Einstellungen** und klapp **Chat-Verzweigungen** unter **Chatname** auf. Die Überschrift zeigt die Anzahl der Verzweigungen. Am Computer kannst du den Abschnitt in ein eigenes Fenster lösen. Siehe [Chat Settings](chat-settings.md#popping-a-section-out-into-its-own-window).

Der Abschnitt listet alle Verzweigungen des Chats auf, die gerade geöffnete zuerst. Jede Zeile zeigt den Anzeigenamen und den Zeitpunkt der letzten Änderung. Klick auf eine Zeile, um zu dieser Verzweigung zu wechseln.

Schaltflächen über der Liste. Jede hat ein Symbol und einen kurzen Namen. In einem schmalen Panel der Chat-Einstellungen erscheinen nur die Symbole; zeig auf eines, um seinen Namen zu sehen.

| Schaltfläche | Funktion |
| --- | --- |
| **Verzweigungsgraph** (Symbol mit verzweigten Linien) | Öffnet das Fenster mit dem Graphen. Siehe unten. |
| **Import** (Importieren) | Fügt eine `.jsonl`-Datei als neue Verzweigung hinzu. Siehe unten. |
| **Exportieren** | Öffnet ein Menü: **JSONL**, **Klartext**, **Markdown** und **Story** exportieren die Verzweigung, die du gerade siehst. Siehe [Chats exportieren und importieren](export-import.md). **Bereich exportieren** exportiert einen Teil des Chats (nicht in Game Mode). Siehe [Chats exportieren und importieren](export-import.md#export-part-of-a-chat). |
| **Statistik** (Balkendiagramm-Symbol) | Öffnet die Chat-Statistik für die Verzweigung, die du gerade siehst. |

### Den Verzweigungsgraphen ansehen

Der Graph zeigt, wo jede Verzweigung abgezweigt ist – das kann die Liste nicht.

1. Öffne **Chat-Verzweigungen** und klick auf **Verzweigungsgraph** (das Symbol mit verzweigten Linien, „Verzweigungsgraph öffnen“). Ein erneuter Klick schließt den Graphen.

Der Graph öffnet sich in einem eigenen Fenster, das du verschieben und in der Größe ändern kannst. Auf dem Handy öffnet er sich als Panel. Jeder Chat der Gruppe bekommt eine Zeile, in derselben Reihenfolge wie in der Chatliste. Nachrichten laufen von links nach rechts, ein Punkt pro Nachricht.

- Graue Punkte sind deine Nachrichten, Punkte in Akzentfarbe sind Charakterantworten und hohle Ringe sind Erzähler- oder Systemnachrichten.
- Die Zeile einer Verzweigung zeigt nur ihre eigenen Nachrichten. Eine Linie verbindet sie mit der Nachricht, von der sie abgezweigt wurde.
- Eine Verzweigung ohne gespeicherten Verzweigungspunkt wird mit einer gestrichelten Linie vom obersten Chat aus gezeichnet, und in der Legende steht **Fork not recorded**. Das betrifft ältere Verzweigungen und Verzweigungen, deren Quellchat gelöscht wurde.
- Lange Abschnitte ohne Verzweigungspunkt werden zu einer Markierung **··· N ···** zusammengeklappt; N ist die Anzahl der verborgenen Nachrichten. Klick darauf, um sie anzuzeigen. **Alle aufklappen** klappt jeden Abschnitt auf, **Lange Abschnitte zusammenklappen** klappt sie wieder zusammen.
- Verzweigungspunkte und die neueste Nachricht jeder Verzweigung haben einen Ring. Tipp ihn an, zeig darauf oder fokussiere ihn mit der Tastatur, um die Nachrichtennummer, den Verfasser und den Textanfang zu sehen.
- Klick auf den Namen oder die Zeile einer Verzweigung, um zu ihr zu wechseln. Die Verzweigung, die du gerade siehst, ist hervorgehoben.

Der Graph aktualisiert sich, wenn du einen Chat verzweigst, umbenennst oder löschst, und kurz nach dem Eintreffen neuer Nachrichten.

### Eine Verzweigung umbenennen

1. Klick in **Chat-Verzweigungen** in der Zeile der Verzweigung auf die Stift-Schaltfläche.
2. Gib im Dialogfenster **Rename Branch** („Set a display name for this chat branch.“) einen neuen Namen ein.
3. Klick auf **Rename** (Umbenennen).

Ein leerer oder unveränderter Name wird ignoriert.

### Eine Verzweigung löschen

1. Klick in **Chat-Verzweigungen** in der Zeile der Verzweigung auf die Papierkorb-Schaltfläche.
2. Klick im Dialogfenster **Verzweigung löschen** („Diese Verzweigung löschen? Sie landet unter ‚Kürzlich gelöscht‘, wo du sie 30 Tage lang wiederherstellen kannst.“) auf **Löschen**.

Das entfernt nur diese Verzweigung und ihre Nachrichten. Die anderen Verzweigungen bleiben erhalten.

Ab zwei Verzweigungen erscheint unten im Abschnitt **Delete All Branches** (Alle Verzweigungen löschen). Es fragt „Alle N Verzweigungen löschen? Sie landen unter ‚Kürzlich gelöscht‘, wo du sie 30 Tage lang wiederherstellen kannst.“ Bestätige mit **Alle löschen**. Du kannst auch in der Chatliste beginnen: Löschst du dort einen Chat mit Verzweigungen, bietet das Dialogfenster **Delete This Branch Only** (Nur diese Verzweigung löschen) und **Delete All N branches** (Alle N Verzweigungen löschen) an. Siehe [Die Chatliste verwalten](managing-chats.md#delete-a-chat).

### Eine Datei als neue Verzweigung importieren

1. Klick in **Chat-Verzweigungen** auf **Import**.
2. Wähl eine `.jsonl`-Datei, die aus SillyTavern oder Marinara exportiert wurde.

Marinara fügt sie als neue Verzweigung in die Gruppe des aktuellen Chats ein, zeigt „Imported N messages as a new branch“ und wechselt zu ihr.

## So sind Verzweigungen verknüpft

Dieser Abschnitt richtet sich an alle, die auf Verzweigungsdaten aufbauen.

- Jede Verzweigung hält ihren unmittelbaren Quellchat und die Nachricht fest, an der sie abgezweigt wurde. Sowohl die ID der Quellnachricht als auch die ID ihrer Kopie bleiben erhalten, sodass Integrationen die Grenze der Verzweigung finden, obwohl kopierte Nachrichten neue IDs bekommen.
- Wird eine Verzweigung verzweigt, gilt diese Verzweigung als Elternchat, nicht der ursprüngliche Stammchat.
- Sobald mindestens eine Verzweigung einer Gruppe ihre Quelle festhält, öffnet ein Klick auf die Zahl in der Chatliste den Baum. Eine Verzweigung mit unbekannter Quelle steht direkt unter dem Chat. Eine Gruppe ohne bekannte Quelle behält eine Zeile, und ihre Verzweigungen erreichst du über **Chat-Verzweigungen**.
- Das Löschen eines Elternchats ändert die gespeicherte Quelle seiner Kinder nicht. Das Löschen der ganzen Gruppe löscht jeden Chat darin.

## Verwandte Anleitungen

- [Chats exportieren und importieren](export-import.md): eine Verzweigung exportieren oder aus einer Datei importieren.
- [Deine Chat-Liste verwalten](managing-chats.md): Verzweigungsgruppen in der Chat-Liste.
- [Szenen: Ein Roleplay verzweigen](../roleplay/scenes.md): **Clone from here** in Szenen-Chats.
- [Nachrichtenaktionen](messages.md): Swipes, die eine Verzweigung mitkopiert.
