# Charakter-Zeitpläne und autonome Nachrichten

Autonome Nachrichten sind Nachrichten, die ein Charakter dir zuerst schickt, nachdem du eine Weile still warst. Ein Zeitplan ist der Wochenplan eines Charakters, durch den er je nach Uhrzeit wach, beschäftigt oder schlafend wirkt. Beides funktioniert nur in Conversation Mode.

Zeitpläne sind optional. Ohne Zeitpläne melden sich Charaktere trotzdem, je nach ihrer Gesprächigkeit (wie oft ein Charakter ein Gespräch beginnt) und deinem Status.

Wie lange „eine Weile“ dauert:

- **Mit Zeitplan:** die im Zeitplan des Charakters festgelegte Wartezeit, sonst 2 Stunden (dreimal so lange, während der Charakter beschäftigt ist).
- **Ohne Zeitplan:** von etwa 30 Minuten bei einem sehr gesprächigen Charakter bis zu 6 Stunden bei einem ruhigen (bei Gesprächigkeit 50 etwa 3 Stunden). Steht dein Anwesenheitsstatus auf **Abwesend**, ist die Wartezeit kürzer: 10 Minuten bis 3 Stunden.

Springe zu: [Zeitpläne aktivieren](#turn-on-schedules), wenn du nur einen Zeitplan willst.

## Autonome Nachrichten aktivieren

Bevor du anfängst: Öffne einen Conversation-Chat. Neue Chats starten mit dieser Option an (siehe [Conversation Mode: Erste Schritte](getting-started.md)).

1. Öffne im Chat die **Chat-Einstellungen**.
2. Suche den Bereich **Autonome Nachrichten**.
3. Schalte **Autonome Nachrichten** an.

Wenn es nicht funktioniert hat: Charaktere bleiben still, solange dein Status **Do Not Disturb** ist (siehe [Dein Anwesenheitsstatus](getting-started.md#your-presence-status)).

### Das Check-in-Limit festlegen

Unter **Chat-Einstellungen → Autonome Nachrichten** begrenzt **Obergrenze für Kontaktaufnahmen im Chat**, wie oft die Charaktere in diesem Chat pro Tag von sich aus schreiben dürfen.

- **Default chat ceiling (talkativeness-based)** übernimmt das Limit aus der Gesprächigkeit jedes Charakters (Tabelle unten).
- **Numeric value** zeigt ein Zahlenfeld. Gib eine beliebige ganze Zahl ab 1 ein. Hohe Zahlen können viele Modellanfragen und Benachrichtigungen bedeuten.

Ein Charakter kann auch ein eigenes **Daily safety limit** haben (in seinem Zeitplan festgelegt). Das Limit für einen Charakter funktioniert so:

- Chat-Limit auf **Numeric value** und **Daily safety limit** gesetzt: Die niedrigere Zahl gilt.
- Nur eines von beiden gesetzt: Diese Zahl gilt, auch wenn sie höher ist als die Zahl der Gesprächigkeit unten.
- Keines von beiden gesetzt: Die Zahl stammt aus der Gesprächigkeit des Charakters.

| Gesprächigkeit des Charakters | Check-ins pro Tag |
| --- | --- |
| 80 oder höher | 8 |
| 60 bis 79 | 6 |
| 40 bis 59 | 5 |
| 20 bis 39 | 3 |
| unter 20 | 2 |

## Zeitpläne aktivieren

Bevor du anfängst: Schalte **Autonome Nachrichten** an.

1. Schalte unter **Chat-Einstellungen → Autonome Nachrichten** die **Zeitpläne** ein. Bereits vorhandene Zeitpläne erscheinen sofort.
2. Wähle im Feld darunter deine Zeitzone.
3. Klicke auf **Generate**, um Zeitpläne für Charaktere ohne Zeitplan zu erstellen. Die Schaltfläche heißt **Regenerate**, sobald Zeitpläne vorliegen.
4. Warte, bis es fertig ist. Dann erscheint die Liste **Edit schedules** mit einer Zeile pro Charakter. Eine Zeile nennt, wie viele Tage gefüllt sind (zum Beispiel **3 days scheduled**), oder **Create schedule**. Die Liste erscheint nur, sobald Zeitpläne vorliegen.
5. Klicke auf die Zeile eines Charakters, um seinen Zeitplan-Editor zu öffnen (nächster Abschnitt).

Ein Zeitplan gehört dem Charakter und wird in jedem Conversation-Chat wiederverwendet. Schaltest du **Schedules** in einem Chat aus, bleibt er dort erhalten, und der Zeitplan bleibt gespeichert.

Jede Zeitplananfrage nutzt das Modell der Aufgabe **Zeitpläne** unter **Verbindungen → Aufgaben**. Solange dort kein Modell festgelegt ist, nutzt sie das Chat-Modell oder Main, wenn kein Chat geöffnet ist. Gibt das erste Modell einen Fehler zurück, antwortet einmal das Modell unter **Falls es fehlschlägt**. Der **Zeitplan-Manager für Charaktere** und der Zeitplan-Editor haben jeweils eine Liste **Generation model**, die die Aufgabe nur für dieses Fenster überschreibt; die Auswahl wird nicht gespeichert. Erneuerungen und andere Stellen, die Zeitpläne erzeugen, verwenden die Aufgabe.

Die automatische wöchentliche Erneuerung ist aus, solange du nicht **Renew weekly** für diesen Charakter im **Character Schedule Manager** einschaltest. Öffne ihn über die Kalenderschaltfläche unten in der Chatliste, neben dem Statusfeld.

Marinara versucht bei jedem Laden der App einmal pro Chat eine Erneuerung. Schlägt sie fehl, versucht es Marinara erst nach einem Neuladen der Seite wieder. Klicke auf **Generate**, um es erneut zu versuchen.

**Vorgaben für die Zeitplan-Generierung** unter der Zeitzone in **Chat-Einstellungen → Autonome Nachrichten** enthält frei formulierte Anweisungen dafür, wie Zeitpläne geschrieben werden. Sie gelten für jeden Conversation-Chat, wenn das nächste Mal Zeitpläne generiert werden. Beispiel:

```text
Make everyone go to sleep before midnight. I work 9-5 on weekdays.
```

## Der Zeitplan-Editor

Der Titel des Editors lautet **Edit** plus Charaktername und **Schedule**.

Oben zeigt **Routine profile** eine Zusammenfassung der Woche in einfacher Sprache. Klicke auf **Generate summary**, um sie zu erstellen, oder auf **Refresh summary**, um sie zu aktualisieren. Nach einer Änderung des Zeitplans erscheint **Summary may be stale**. **Generation model** wählt das Modell, das Zeitpläne schreibt. Anfangs ist **Schedules job (→ model)** gewählt, das Modell der Aufgabe **Zeitpläne** unter **Verbindungen → Aufgaben**; wähle dort ein anderes Modell, um es nur für diesen Editor zu verwenden.

### Tuning

Öffne **Tuning** für die Hauptregler.

- **Chat talkativeness**: ein Regler mit **Rare**, **Quiet**, **Balanced**, **Social** und **Very frequent**. Standard ist **Balanced**. Er legt fest, wie oft der Charakter Nachrichten beginnt und in Gruppengesprächen mitredet, sowie sein Standard-Tageslimit.
- **Wait before checking in**: Ruheminuten, bevor sich der Charakter melden darf. Standard ist 120. Du kannst 15 bis 360 nutzen.
- **Check-in moments**: Chips für **Morning**, **Goodnight**, **Meal breaks**, **After busy** und **Long absence**. Alle sind an. Klicke auf einen, um ihn auszuschalten.

Öffne **Advanced timing** in **Tuning** für drei weitere Regler.

- **Daily safety limit**: die meisten Check-ins pro Tag für diesen Charakter. Lass es auf **Default**, oder gib eine ganze Zahl ab 1 ein. Hat auch der Chat ein Zahlenlimit, gilt die niedrigere Zahl. Sonst ersetzt dieses Limit die Zahl der Gesprächigkeit.
- **Delay while you're away**: zusätzliche Minuten, bevor der Charakter antwortet, während sein Status **Away** ist. Lass es leer für zufällige 1 bis 3 Minuten. Du kannst 0 bis 120 nutzen.
- **Delay while you're busy**: dasselbe, während sein Status **Busy** ist. Lass es leer für zufällige 2 bis 5 Minuten. Du kannst 0 bis 120 nutzen.

Auch eine Antwort auf eine `@mention` wartet diese Verzögerungen ab; mit 0 antwortet der Charakter also sofort. Bei einem leeren Feld kommt eine Antwort auf eine `@mention` früher: nach 5 bis 15 Sekunden bei **Abwesend**, nach 30 bis 90 Sekunden bei **Beschäftigt**.

### Gemeinsame Zeit: Zeitpläne von Charakteren verknüpfen

Verknüpfe Charaktere, die ihren Alltag teilen, etwa Mitbewohner, ein Team oder ein Paar. **Zeitplan-KI** plant die Woche dieses Charakters dann um ihre Zeitpläne herum. Eine Verknüpfung ändert nie den Zeitplan des anderen Charakters.

1. Öffne **Shared time** im Zeitplan-Editor.
2. Klick auf **Link characters** und wähle einen oder mehrere Charaktere. Jeder bekommt eine Zeile. Die Charaktere des geöffneten Chats stehen unter **In this chat** zuerst.
3. Wähle für jede Zeile einen **Link type** (siehe Tabelle).
4. Optional: Beschreibe unter **What they share**, was sie gemeinsam haben, etwa `roommates; breakfast together at 7`.
5. Klick auf **Zeitplan speichern**. Die Verknüpfungen werden mit dem Zeitplan gespeichert.

| Verknüpfungstyp | Ergebnis |
| --- | --- |
| **Together** | Beide Charaktere richten ihre Planung aneinander aus. |
| **Follows** | Dieser Charakter richtet sich nach dem Zeitplan des anderen. |
| **Leads** | Der andere Charakter richtet sich nach dem Zeitplan dieses Charakters. |

Jedes Charakterpaar hat eine Verknüpfung. Beide Charakter-Editoren zeigen sie aus ihrer jeweiligen Sicht (**Follows** auf der einen Seite ist **Leads** auf der anderen). Du kannst sie von beiden Seiten ändern oder entfernen. Bilden **Follows**-Verknüpfungen einen Kreis aus mindestens drei Charakteren (A folgt B, B folgt C und C folgt A), richtet jedes direkt verknüpfte Paar seine Planung aneinander aus, wie bei **Together**.

Wenn du über **Generieren** in den **Chat-Einstellungen** oder im **Zeitplan-Manager für Charaktere** Zeitpläne für mehrere Charaktere zugleich generierst, werden verknüpfte Charaktere als Gruppe geplant:

1. **Zeitplan-KI** legt zunächst fest, was jede verknüpfte Gruppe gemeinsam macht, etwa Mannschaftstraining oder Abendessen, mit einer Uhrzeit für alle Beteiligten. Der **Zeitplan-Manager für Charaktere** zeigt währenddessen in den Zeilen **Planning shared time**.
2. Danach wird die Woche jedes Charakters um diese Pläne herum entworfen. Charaktere, nach denen sich andere richten, kommen zuerst; die folgenden Charaktere planen um die neuen Zeitpläne herum.

Die Pläne, an denen ein Zeitplan beteiligt ist, stehen in seinem Editor unter **Shared time** nach **Planned with the group**. Sie lassen sich nur lesen; generiere die Gruppe erneut, um sie zu ändern.

Die Karte **Wochenplan** im **Charakter-Editor** (Abschnitt **Conversation**) nennt die verknüpften Charaktere unter der Zusammenfassung nach **Shared time with**. Die Zeilen unter **Zeitpläne bearbeiten** in den **Chat-Einstellungen** und im **Zeitplan-Manager für Charaktere** nennen sie ebenfalls.

#### Veraltete Zeitpläne

Ein Zeitplan merkt sich die verknüpften Zeitpläne, an denen er ausgerichtet wurde. Ändert sich einer davon später, wird er mit **Out of date** markiert, zusammen mit dem Namen des Charakters, dessen Zeitplan sich geändert hat:

- als Badge in seiner Zeile im **Zeitplan-Manager für Charaktere**, wo **Select out of date** sie zur gemeinsamen Neugenerierung auswählt,
- als Zeile beim betreffenden Charakter unter **Shared time** im Editor,
- als Zeile auf der Karte **Wochenplan** im **Charakter-Editor**.

Eine erst nach dem Entwurf hinzugefügte Verknüpfung oder ein verknüpfter Charakter ohne Zeitplan markiert nichts als veraltet.

#### Verknüpfte Zeitpläne neu entwerfen

Speicherst du einen geänderten Zeitplan, an dem sich andere Charaktere orientieren, bietet der Editor vor dem Schließen **Redraft N linked schedules** an. Damit werden die Wochen dieser Charaktere um den gespeicherten Zeitplan herum neu entworfen und wie bei **Generieren** direkt gespeichert, mit einer Fortschrittsanzeige pro Charakter. Klick auf **Fertig**, um das zu überspringen. Ein verknüpfter Charakter, dessen Zeitplan wegen dieses Zeitplans veraltet ist, kann auch einzeln neu geplant werden: mit **Redraft** in seiner Zeile unter **Shared time**.

> **Hinweis:** Jede Verknüpfung vom Typ **Together** oder **Follows** ergänzt den Zeitplan des anderen Charakters in der Anfrage an die Zeitplan-KI. Mehr Verknüpfungen verbrauchen also mehr Tokens. **Leads** ergänzt nichts in der Anfrage dieses Charakters, außer die Verknüpfungen bilden einen Kreis: Ein Kreis zählt als **Together**. Ein verknüpfter Charakter ohne Zeitplan wird durch **What they share** und die Zusammenfassung seiner Karte (oder den Anfang seiner Beschreibung) beschrieben. Beim gemeinsamen Generieren mehrerer verknüpfter Charaktere kommt pro Gruppe eine weitere Anfrage an die Zeitplan-KI für ihre gemeinsamen Pläne hinzu.

### Schedule AI: die Woche neu entwerfen

Öffne **Schedule AI**, damit das Modell den Zeitplan neu schreibt. Wähle eine **Week action**:

| Aktion | Ergebnis |
| --- | --- |
| **Rewrite** | Ein frischer Entwurf für die ganze Woche. |
| **Adjust** | Behält das meiste des Zeitplans bei und wendet deine Vorgaben an. |
| **Vary** | Eine deutlich andere Woche, die trotzdem glaubwürdig ist. |
| **Repair** | Behebt Lücken und offensichtliche Probleme mit kleinen Änderungen. |

1. Wähle eine **Week action**.
2. Wähle unter **Weekly generation** **Entire week in one request** oder **One request per day**. Eine Anfrage pro Tag macht kleinere Anfragen und kann mehr Tokens verbrauchen (die kleinen Textstücke, die Modelle zählen).
3. Tippe optionale Hinweise in **Week guidance**, zum Beispiel `make weekdays more nocturnal, keep weekends social`.
4. Klicke auf die Schaltfläche mit dem Namen deiner Aktion, etwa **Rewrite week**.
5. Klicke auf **Save schedule**, um das Ergebnis zu behalten. Bis dahin ist es nur ein Entwurf (**Unsaved draft**).

Wenn es nicht funktioniert hat: Dein Entwurf bleibt erhalten. Schlägt der Aufruf auch mit dem Modell unter **Falls es fehlschlägt** fehl, klick erneut auf die Schaltfläche. Eine Antwort im falschen Format wird nicht an das Modell unter **Falls es fehlschlägt** gesendet. Klicke auf **Stop** oder schließe den Editor, um eine laufende Anfrage abzubrechen. Wenn der Editor unter **Edit generated schedule JSON** Text zeigt, den das Modell zurückgab und den er nicht lesen konnte, korrigiere den Text und klicke auf **Apply to draft**.

### Tägliche Aktivitäten

Jeder Tag von Montag bis Sonntag hat eine eigene Zeile. Ein leerer Tag zeigt **Für diesen Tag sind keine Aktivitäten geplant.** Jede Aktivität hat einen Status, einen Zeitraum wie `09:00-11:30` und eine kurze Tätigkeitsbeschreibung wie `at work`.

1. Wähle den Tag (auf dem Handy über seine Schaltfläche oberhalb der Tagesansicht) und klick dann über den Aktivitäten dieses Tages auf **Aktivität hinzufügen**. Die Zeitplanseite öffnet sich beim heutigen Tag, damit du seine Aktivitäten direkt bearbeiten kannst. Die neue Aktivität wird am Ende der Tagesliste angefügt und hervorgehoben. Sie beginnt mit `09:00-10:00`, **Online**, `free`. Auf dem Handy steht **Aktivität hinzufügen** außerdem neben dem Tagesnamen über der Tagesansicht. Du kannst auch auf eine freie Stunde in der Tagesansicht tippen: Auf dieselbe Weise wird eine einstündige Aktivität `free` ab dieser Stunde hinzugefügt. Die Zeile mit **Zeitplan speichern** bleibt beim Scrollen oben am Bildschirm.
2. Wähle einen Status: **Online**, **Away**, **Busy** oder **Offline**.
3. Tippe die Zeitspanne und die Tätigkeit ein.
4. Klicke auf **Save schedule**. **Cancel** schließt den Editor ohne Speichern.

Mit dem Papierkorbsymbol entfernst du eine Aktivität. Um einen einzelnen Tag neu zu entwerfen, gib unter **Guide Monday** (oder dem gewünschten Tag) einen Hinweis ein und klick auf **Regenerate Monday**.

Während einer **Offline**-Aktivität schreibt der Charakter nie von sich aus und lässt deine Nachrichten unbeantwortet. Während einer **Beschäftigt**-Aktivität wartet er dreimal so lange wie üblich.

Deckt keine Aktivität die aktuelle Uhrzeit ab, ist der Charakter **Online** mit der Tätigkeit `free`, und der **Zeitplan-Manager für Charaktere** zeigt **Frei**.

### Einen Zeitplan zwischen Charakteren verschieben

Klick auf **Zeitplan exportieren**, um den Entwurf als JSON-Datei herunterzuladen (wöchentliche Aktivitäten, Zusammenfassung, Gesprächigkeit, Momente für Kontaktaufnahmen und Timing). Klick im Editor eines anderen Charakters auf **Zeitplan importieren**, um ihn zu laden. Marinara prüft die Datei und verschiebt den Zeitplan auf die aktuelle Woche. Gespeichert wird erst, wenn du auf **Zeitplan speichern** klickst.

## Eine Antwort bekommen, wenn ein Charakter offline ist

Ist ein Charakter **Offline**, bleibt deine Nachricht unbeantwortet. Eine Karte darunter zeigt, wer offline ist, was der Charakter gerade tut und wann er laut Zeitplan zurück ist, etwa „Mira ist offline“ mit „schläft · zurück gegen 7:00 Uhr“ darunter. Sie bleibt bis zur Antwort sichtbar, auch wenn du den Chat neu lädst.

Klick auf **Get reply now**, damit der Charakter trotzdem antwortet. Er antwortet so, als hätte er auf sein Handy geschaut.

Sind autonome Nachrichten an, ergänzt die Karte, dass der Charakter antwortet, sobald er zurück ist: Er antwortet dann von selbst, sobald sein Zeitplan ihn wieder verfügbar macht. Sind autonome Nachrichten aus, antwortet niemand, bis du auf **Get reply now** klickst oder nach seiner Rückkehr eine weitere Nachricht schickst.

Bei **Beschäftigt** oder **Abwesend** zeigt dieselbe Karte an, dass der Charakter nach seiner Rückkehr antwortet; **Get reply now** beendet die Wartezeit. Die Auswahl eines Charakters unter **Antwort auslösen** funktioniert genauso: Er antwortet sofort, auch wenn er **Offline** ist.

Ein Charakter in einer laufenden Szene kann nicht antworten, auch nicht mit **Get reply now**.

## Einen Status mit /status setzen

`/status` setzt oder löscht einen vorübergehenden Status für einen Charakter, ohne seinen gespeicherten Zeitplan zu ändern. Es funktioniert nur in Conversation Mode. Der Status gehört dem Charakter, gilt also in jedem Chat, in dem dieser Charakter ist.

Tippe eines davon in das Nachrichtenfeld:

```text
/status dnd Mira
/status clear Mira
```

Das erste setzt Mira auf beschäftigt. Das zweite gibt sie an ihren Zeitplan zurück. Bei nur einem Charakter im Chat kannst du den Namen weglassen. `/status` allein listet die Charaktere und die Verwendung.

Die volle Form steht unten. `idle` bedeutet **Away** und `dnd` bedeutet **Busy**. Eckige Klammern bedeuten, dass der Name optional ist.

```text
/status online|idle|dnd|offline|clear [character name]
```

Ein Status, den du setzt, bleibt, bis du ihn löschst, und ein Charakter kann ihn nicht ersetzen.

## Charaktere ihren eigenen Status ändern lassen

Ist **Schedule Updates** unter **Chat-Einstellungen → Agenten → Befehle** eingeschaltet, kann ein Charakter seinen Status und seine Tätigkeit vorübergehend selbst festlegen. Bittest du ihn zum Beispiel, sich eine Stunde zu konzentrieren, kann er auf **Beschäftigt** mit der Tätigkeit „Lernen“ wechseln.

- Die Änderung gilt so lange, wie der Charakter sagt, oder eine Stunde, wenn er nichts sagt. Das Maximum sind sieben Tage.
- Ist die Zeit um, kehrt der Charakter zu seinem Zeitplan zurück, oder zu **Online**, wenn er keinen hat.
- Er ändert nie den gespeicherten Zeitplan.

## Wie Check-ins getaktet werden

| Regel | Detail |
| --- | --- |
| Erster Check-in | Der Charakter wartet, bis du so lange still warst, wie unter **Wait before checking in** steht (standardmäßig 120 Minuten). |
| Reaktion | Eine Reaktion von dir ohne neue Nachricht löst eine kürzere Wartezeit aus. |
| Status **Offline** | Kein Check-in. |
| Status **Busy** | Die Wartezeit ist dreimal so lang. |
| Folge-Check-ins | Bis zu zwei weitere, solange du still bleibst, insgesamt drei. Der erste Folge-Check-in kommt nach der doppelten Wartezeit, der zweite nach der vierfachen. |
| Deine Antwort | Die Zählung beginnt von vorn. |
| Mehrere Charaktere bereit | Der mit der höchsten Gesprächigkeit und dem besten Timing kommt zuerst. Ein Charakter mit Status **Online** hat Vorrang. |

In einem Gruppenchat, in dem jeder Charakter in einer eigenen Antwort antwortet (siehe [Gruppenchats](../chats/group-chats.md)), teilen sich die Charaktere ein Tageslimit und ein Tempo. Nachdem sich irgendein Charakter gemeldet hat, wartet der nächste Check-in von jedem wie ein Folge-Check-in. Jeder Charakter, dessen eigene Wartezeit abgelaufen ist, darf sich melden, und der mit den wenigsten Check-ins an diesem Tag kommt zuerst. Nach einer langen Abwesenheit meldet sich nur ein Charakter.

## Verwandte Anleitungen

- [Conversation Mode: Erste Schritte](getting-started.md)
- [Conversation-Mode-Profile (Display Name, About Me, Behavior)](profiles.md)
- [Chat Settings im Überblick](../chats/chat-settings.md)
