# Roleplay-HUD und Tracker

Das HUD (Heads-up-Display) zeigt in einem Roleplay-Chat aktuelle Details zur Geschichte: die Uhrzeit, das Wetter, wer anwesend ist, deine Werte, deine Gegenstände und deine Quests. Du kannst jeden Wert von Hand korrigieren, einen Wert sperren, damit die KI ihn nicht mehr ändert, und einen Tracker bei Bedarf erneut laufen lassen.

Die Werte stammen von Tracker-Agenten. Ein Agent ist ein Helfer, der neben den Antworten mitläuft. Ein Tracker-Agent verfolgt die Geschichte und aktualisiert nach jeder Nachricht einen Teil des HUD. Ein Widget erscheint nur, wenn sein Agent für den Chat eingeschaltet ist oder ein [eigener Agent](../agents/custom-agents.md), der denselben Tracker aktualisiert.

## Das HUD einschalten

Tracker-Agenten kannst du herunterladen; eine neue Installation enthält deshalb noch keine.

Am schnellsten geht es mit **Ein einfaches HUD hinzufügen**. Du findest die Schaltfläche im leeren Tracker-Panel und unter **Chat-Einstellungen → Agenten**, unter **Agenten aktivieren**. Sie schaltet **World State** und **Character Tracker** für den Chat ein: Ort, Uhrzeit, Wetter und wer da ist. Sind sie noch nicht installiert, fragt Marinara vor dem Herunterladen nach. Nach der nächsten Antwort wird das HUD ausgefüllt.

So wählst du die Agenten selbst aus:

1. Hol dir die Agenten einmalig: Öffne **Bibliothek → Agenten**, suche **World State** (und bei Bedarf **Persona Stats**, **Character Tracker** oder **Quest Tracker**) und installiere ihn. In den Chat-Einstellungen öffnet die Schaltfläche **Agenten durchsuchen** unter **Agenten** denselben Bereich.
2. Öffne **Chat-Einstellungen** (oben rechts).
3. Geh zu **Agenten** und schalte **Agenten aktivieren** ein. In der Ansicht **Schnellzugriff** bewirkt der Schalter **Agenten** dasselbe.
4. Füge Agenten aus den Listen unter dem Schalter hinzu. Für ein einfaches HUD füge zuerst **World State** hinzu.
5. Sende eine Nachricht.

Nach der Antwort erscheint der Tracker: im **Tracker-Panel** oder im Fenster **Tracker** (siehe unten). Die Widget-Tabelle zeigt, welcher Agent welches Widget versorgt.

Um die Schalter später wiederzufinden, gib oben in den Chat-Einstellungen unter **Einstellung suchen** „tracker“ ein oder drück an beliebiger Stelle **Ctrl+K** (**⌘K** auf einem Mac).

Wenn es nicht funktioniert hat: Sind keine Tracker-Agenten an, zeigt das Tracker-Panel die Meldung „Noch keine Tracker in diesem Chat.“ Seine Schaltfläche **Tracker einrichten** öffnet **Chat-Einstellungen** bei **Agenten**. Prüf, ob **Agenten aktivieren** eingeschaltet und mindestens ein Tracker-Agent hinzugefügt ist.

## Wo das HUD erscheint

Der Schalter **Tracker-Panel** legt fest, wo die Tracker erscheinen. Du findest ihn an drei Stellen in den **Chat-Einstellungen**; alle drei bedienen denselben Schalter:

- die Würfel-Schaltfläche in der Titelleiste der Chat-Einstellungen (angedockt oder schwebend),
- den Schalter **Tracker-Panel** in der Ansicht **Schnellzugriff**, neben **Agenten** und **Übersetzen**,
- die Zeile **Tracker-Panel** oben unter **Agenten → Tracker-Steuerung**.

Am Telefon oder auf einem Tablet im Hochformat zeigt ein schmaler Szenenstreifen unter der oberen Leiste, wo und wann die Szene spielt und wer da ist – unabhängig davon, ob das Tracker-Panel eingeschaltet ist. Tippe darauf, um die ausziehbare Tracker-Ansicht zu öffnen. Sie legt sich wie ein Dialog über den Chat: Zieh ihren Griff nach oben, um den ganzen Bildschirm zu nutzen. Tippe außerhalb, drück **Esc** oder tippe auf **X**, um sie zu schließen.

Am Computer (und auf einem iPad im Querformat):

- Bei eingeschaltetem Tracker-Panel ist es ein Seitenpanel neben deinen Nachrichten. Siehe [Das Tracker-Panel](#the-tracker-panel).
- Bei ausgeschaltetem Tracker-Panel sitzen die Tracker im verschiebbaren Fenster **Tracker**. Siehe [Das Trackers-Fenster](#the-trackers-window).

Im klassischen Layout am Telefon sind die Tracker stattdessen die verschiebbaren Schaltflächen **World State** und **Spieler & Tracker**. Tippe auf eine, um ihr Panel zu öffnen, und auf **X**, um es zu schließen. Sobald World State Details hat, zeigt seine Schaltfläche ein kleines Banner mit Ort, Tag, Uhrzeit, Wetter und Temperatur. Zieh die Schaltflächen an eine beliebige Stelle. Dein Chat merkt sich, wo du sie abgelegt hast. Sie folgen deinem **Chat-Widget-Stil** unter **Einstellungen → Darstellung → Chat-Schaltflächen & Fenster**.

Ein Wert, den noch kein Tracker ausgefüllt hat, zeigt **Noch nicht festgelegt**. Klick darauf, um selbst einen einzugeben.

<a id="the-hud-widgets"></a>

## Die HUD-Widgets

| Widget | Braucht diesen Agenten | Zeigt |
| --- | --- | --- |
| **World State** | World State | Ort, Datum, Uhrzeit, Wetter, Temperatur und deine eigenen Weltfelder |
| **Persona Stats** | Persona Stats | Die Statusbalken deiner Persona und eine Statuszeile, dazu RPG-Ressourcen, ein Outfit und eigene Felder, wenn eingeschaltet |
| **Anwesende Charaktere** | Character Tracker | Wer in der Szene ist, mit Stimmung, Aussehen und eigenen Feldern |
| **Inventory** | Persona Stats | Gegenstände, die du mitführst, mit Stückzahl |
| **Inventory Tracker** | Inventory Tracker | Getrennte Listen für Währungen, angelegte Ausrüstung und mitgeführte Gegenstände |
| **Aktive Quests** | Quest Tracker | Dein aktuelles Ziel |
| **Custom Tracker** | Custom Tracker | Deine eigenen benannten Felder, etwa Zähler oder eine Währung |

Das Widget **Inventar** sortiert Einträge in drei Gruppen, **Währungen**, **Angelegt** und **Inventar**, und listet angelegte Ausrüstung nie doppelt auf.

Jeder Eintrag erscheint als kleines abgerundetes Etikett. Eine Stückzahl wie `×4` erscheint nur, wenn sie größer als eins ist. Um die Stückzahl eines Eintrags zu ändern, der nur einmal vorhanden ist, schalte den Hinzufügen-Modus oder den Sperrmodus ein: Beide blenden bei jedem Eintrag das Feld für die Stückzahl ein. Den Hinzufügen-Modus findest du unter **Tracker bearbeiten → Hinzufügen** hinter dem Schieberegler-Symbol in der Kopfzeile des Tracker-Panels oder unter **Tracker bearbeiten** (dem Stift) beim Inventar im Tracker-Fenster. Der [Sperrmodus](#lock-mode) ist weiter unten erklärt.

Ein [eigener Agent](../agents/custom-agents.md#what-a-tracker-agent-may-return) kann ein Widget auch ohne den Agenten aus der Tabelle einblenden. Welches es ist, bestimmt sein **Ergebnistyp**. **Spielzustand** blendet **World State** ein. **Persona Stats**, **Character Tracker**, **Inventory Tracker** und **Custom Tracker** blenden das Widget des gleichnamigen Agenten ein.

Ein Abschnitt, den du im Tracker-Fenster einklappst, zeigt eine kleine Vorschau: **Inventar** zeigt die Anzahl der Einträge, **Benutzerdefiniert** zeigt seine Felder nacheinander.

## Einen Tracker-Wert bearbeiten

Jedes Feld lässt sich bearbeiten, sodass du einen Wert korrigieren kannst, den die KI falsch erfasst hat. Deine Änderung wird sofort gespeichert. Die nächste Antwort geht von deinem korrigierten Wert aus, auch wenn du die korrigierte Antwort neu generierst oder per Swipe eine alternative Antwort wählst.

1. Öffne den Tracker: Tippe am Telefon auf seine Schaltfläche, oder öffne am Computer seinen Abschnitt im Tracker-Panel oder im Trackers-Fenster.
2. Klick auf den Wert und gib den neuen ein. Am Telefon tippst du in **Spieler & Tracker** zweimal auf den Wert.
3. Klick bei einem langen Text auf **Expand editor** (Editor vergrößern, die beiden Pfeile über dem Feld), um in einem großen Editor zu schreiben. Am Telefon füllt er den ganzen Bildschirm. Schließ ihn, um zu speichern.

**Expand editor** erscheint, während du einen Text bearbeitest, etwa **Look**, **Outfit**, **Thinks**, einen Weltwert, ein eigenes Feld oder eine Quest. Hat das Feld nur eine Zeile, öffnet sich ein Text mit Zeilenumbrüchen sofort im großen Editor. Ändert eine Antwort das Feld, während der Editor offen ist, bleibt beim Schließen dein eingegebener Text erhalten, oder der Text der Antwort, falls du nichts eingegeben hast. Formuliert eine Antwort das Quest-Ziel um, das du gerade bearbeitest, oder entfernt sie es, schließt sich der Editor, ohne zu speichern. Ein Tracker, den du in ein eigenes Browserfenster herausgelöst hast, hat keinen **Expand editor**.

- **World State**: **Ort**, **Datum**, **Zeit**, **Wetter**, **Temperatur** und eigene Weltfelder. Um das Datum aus einem Kalender auszuwählen, klick auf das Kalendersymbol daneben, wähle einen Tag und klick auf **Datum festlegen**. Marinara speichert es auf Englisch mit dem Wochentag, etwa „Wednesday, October 14, 2026“.
- **Persona Stats**: eine Zeile **Status** und benannte Balken mit aktuellem Wert und Maximalwert. Balken lassen sich hinzufügen und entfernen. Ein Balken mit [Bereichen auf der Karte der Persona](../characters/colors-and-stats.md#say-what-a-status-bar-means) zeigt auch den Namen seines aktuellen Bereichs. Ein Balken mit eigenem Minimum zeigt beide Enden, und sein Wert bleibt dazwischen. Sind die passenden **Persona fields** (Persona-Felder) im Agenten eingeschaltet, zeigt er unter den Balken außerdem eine Zeile **Outfit**, deine benutzerdefinierten Felder und deine RPG-Ressourcen wie HP und MP. Bearbeite und sperr sie wie die Balken. Die Ressourcen kommen von der Persona, die Namen der benutzerdefinierten Felder aus den Einstellungen des Agenten.
- **Anwesende Charaktere**: Charaktere hinzufügen oder entfernen. Emoji, Name, **Stimmung**, **Aussehen**, **Outfit**, **Denkt** (private Gedanken) und eigene Felder jedes Charakters bearbeiten. Für jeden lässt sich ein Avatar hochladen. Im Tracker-Panel und im Tracker-Fenster schaltet die Schaltfläche mit den Funkelsternen automatische Avatare ein oder aus.
- **Inventar**: Einträge unter **Währungen**, **Angelegt** und **Inventar** hinzufügen oder entfernen. Namen und Stückzahlen bearbeiten. Um einen Gegenstand in eine andere Gruppe zu verschieben, entferne ihn und füge ihn dort hinzu.
- **Aktive Quests**: Quests hinzufügen oder entfernen. Jede Quest hat Ziele mit Kontrollkästchen.
- **Benutzerdefiniert**: Felder mit Name und Wert hinzufügen, entfernen oder bearbeiten.

Um viele Werte auf einmal zu korrigieren, nutze den [Zustandseditor](#the-state-editor).

<a id="lock-mode"></a>

## Der Sperrmodus

Tracker-Agenten überschreiben die HUD-Werte nach jedem Zug. Mit dem Sperrmodus schützt du einen Wert. Der nächste automatische Durchlauf ändert ein gesperrtes Feld nicht. Nutze den Sperrmodus, wenn die KI einen Wert immer wieder auf etwas Falsches ändert.

1. Öffne den Tracker.
2. Klick auf den Schalter mit dem Schloss oben im Tracker (Tooltip **Sperrmodus aktivieren**). Im Tracker-Panel liegt er hinter dem Schieberegler-Symbol in der Kopfzeile. Neben jedem bearbeitbaren Wert erscheint eine kleine Schloss-Schaltfläche.
3. Klick auf die Schloss-Schaltfläche neben dem Wert (Tooltip **Lock field**). Gesperrte Felder sind markiert.

Zum Entsperren klickst du dieselbe Schaltfläche erneut (**Unlock field**). Um den Sperrmodus zu verlassen, klick erneut auf den Schalter oben (**Exit lock mode**). Der Sperrmodus gilt für das gesamte HUD: Schaltest du ihn in einem Tracker ein, erscheinen die Schloss-Schaltflächen überall.

Auf einem Handy oder Tablet im Hochformat gibt es am Tracker keinen Sperrschalter. Tippe auf den Szenenstreifen, um die ausziehbare Tracker-Ansicht zu öffnen, dann auf **Tracker bearbeiten** (den Stift) und anschließend auf **Sperren** in der Werkzeugleiste (**Ausblenden**, **Sperren**, **Hinzufügen**, **Löschen**). Tippe auf das Schloss eines Werts, um ihn zu sperren, und auf **Fertig**, wenn du fertig bist. Das Tracker-Panel am Computer bietet denselben Weg über **Tracker bearbeiten** → **Sperren**.

Sperren gelten auch für [eigene Agenten](../agents/custom-agents.md#what-a-tracker-agent-may-return), die Tracker bearbeiten.

Vielleicht führt der Tracker jemanden bereits als Nebencharakter. Fügst du dann eine Charakterkarte für diese Person zum Chat hinzu, verknüpft der nächste Tracker-Lauf ihren Eintrag mit dieser Karte und behält die Sperren und ausgeblendeten Felder des Eintrags. Die Karte behält ihr eigenes Porträt. Steht ein kürzerer Name unter **Other names** (Weitere Namen), verknüpft der Tracker ihn mit der Karte und zeigt weiter den Namen aus der Geschichte an.

## Einen Tracker erneut laufen lassen

Um einen Tracker sofort zu aktualisieren, statt auf die nächste Nachricht zu warten, klick auf die Schaltfläche mit dem Pfeil im Kreis darin. Sie lässt nur diesen Tracker für den letzten Zug erneut laufen. Der Tooltip nennt den Tracker, zum Beispiel **Re-run world state tracker only**. Ein Tracker, den nur ein eigener Agent aktualisiert, hat diese Schaltfläche nicht.

Damit ein Tracker nur auf deine Anforderung läuft, öffne **Chat-Einstellungen → Agenten → Tracker-Steuerung** und schalte den Tracker unter **Individual tracker schedule** (Zeitplan pro Tracker) ein. Ein manueller Tracker läuft nicht nach jeder Antwort.

Solange mindestens ein Tracker manuell läuft, erscheint eine Schaltfläche zum Aktualisieren: am Telefon oben im Chat, am Computer neben dem Titel des Trackers-Fensters. Klick darauf, um die manuellen Tracker für den aktuellen Zug laufen zu lassen.

In **Agentenaktivität** lässt du alle Tracker erneut laufen, wiederholst fehlgeschlagene Agenten und nutzt **Tracker leeren**. Siehe [Agentenaktivität](getting-started.md#agent-activity).

> **Warnung:** **Tracker leeren** löscht den gesamten erfassten Weltzustand des Chats und lässt sich nicht rückgängig machen.

## Tracker aus früheren Nachrichten füllen

Tracker lesen nur die neuesten Nachrichten. Wenn du in einem langen Chat einen Tracker einschaltest oder einen Balken oder ein eigenes Feld hinzufügst, lass ihn mit **Tracker nachholen** die Nachrichten lesen, die ihm fehlen.

Bevor du anfängst: Schalte die Tracker für diesen Chat ein. Ein Durchlauf schickt viele Anfragen an das Modell. Sieh dir deshalb zuerst die Zahl an, die das Fenster zeigt.

1. Öffne [Agentenaktivität](getting-started.md#agent-activity) und klick unter **Tracker erneut ausführen** auf **Tracker nachholen**.
2. Entferne unter **Trackers** das Häkchen bei jedem Tracker, der nicht laufen soll.
3. Wähle unter **Messages** (Nachrichten) entweder **Whole chat** (ganzer Chat) oder **Last messages** (letzte Nachrichten) und eine Zahl. Der ganze Chat beginnt bei der Nachricht, die du mit **Mark as new start** (als neuen Anfang markieren) markiert hast, falls es eine gibt. Nachrichten, die vor der KI verborgen sind, bleiben außen vor.
4. Stell **Messages per step** (Nachrichten pro Schritt) ein. So viele Nachrichten lesen die Tracker auf einmal, von alt nach neu.
5. Prüf die Zeile ganz unten, zum Beispiel "12 steps, about 12 requests." (12 Schritte, etwa 12 Anfragen), und klick auf **Nachholen starten**.

Das Fenster zeigt, welche Nachrichten die Tracker gerade lesen. Du kannst es schließen und im Chat weiterlesen, aber bis zum Ende keine Nachricht senden. Um es wieder zu öffnen, klick in Agent activity auf **Fortschritt des Nachholens anzeigen**. Am Ende erscheint eine Meldung, und die Tracker zeigen die neuen Werte. Sie sind an der neuesten Antwort gespeichert.

- **Keep values that are already filled in** (bereits ausgefüllte Werte behalten; standardmäßig an): füllt nur, was leer ist oder noch seinen Startwert hat. Schalte es aus, um die jetzigen Werte zu ersetzen. [Gesperrte Felder](#lock-mode) behalten ihren Wert in beiden Fällen.
- **Messages per step**: 5 bis 100, standardmäßig 20. Mit weniger Nachrichten pro Schritt erfassen die Tracker mehr Einzelheiten, und es passt auch bei Modellen mit kleinem Kontextfenster (der Textmenge, die ein Modell auf einmal lesen kann). Mit mehr Nachrichten pro Schritt sind es weniger Anfragen.

Vor dem Ende wird nichts gespeichert. Wenn du auf **Stop** (Stopp) klickst, Marinara schließt oder ein Schritt zweimal fehlschlägt, bleiben die Tracker, wie sie waren.

Falls es nicht geklappt hat: Die Fehlermeldung nennt die Nachrichten, die die Tracker nicht lesen konnten. Starte noch einmal mit weniger **Messages per step** oder nimm für die Tracker-Agenten ein Modell mit größerem Kontextfenster.

<a id="the-trackers-window"></a>

## Das Trackers-Fenster

Am Computer nutzen die Tracker das Fenster **Tracker**, wenn das Tracker-Panel aus ist. Bleiben daneben mindestens 560 Pixel für deine Nachrichten übrig, öffnet es sich angedockt in einer Spalte links von deinen Nachrichten und verdeckt nichts (auch auf einem iPad im Querformat). Siehe [Fenster neben dem Chat andocken](../chats/chat-settings.md#docking-windows-beside-the-chat). Bei weniger Platz, etwa wenn auf einem kleinen Bildschirm die Seitenleiste und die Chat-Einstellungen offen sind, schwebt es: links, wenn es neben deine Nachrichten passt, sonst zunächst als kleine **Tracker**-Schaltfläche oben links im Chat. Klick auf die Schaltfläche, um es zu öffnen. Sobald du es wieder als Fenster anzeigst (**Wieder als Fenster anzeigen** oder seinen Tab wegziehen), öffnet es sich künftig schwebend, bis du es wieder andockst. Ein Chat mit gespeichertem Layout behält deine Anordnung.

Verschieb das Fenster an seiner Titelleiste und ändere seine Größe an den Kanten. Seine Titelleiste enthält **⋯** und **Fenster schließen**. **⋯** öffnet ein Menü mit:

- **Fenster anheften**: hält es offen, wenn du woanders klickst. Anfangs ist es angeheftet.
- **Fenster sperren**: verhindert Verschieben und Größenänderungen und hält auch seine Schaltfläche fest. Die Schaltfläche öffnet das Fenster weiterhin.
- **Links andocken** und **Rechts andocken**: siehe [Fenster neben dem Chat andocken](../chats/chat-settings.md#docking-windows-beside-the-chat).

**Fenster schließen** verkleinert es zur verschiebbaren **Tracker**-Schaltfläche.

**Reset view** (Ansicht zurücksetzen) in Chat Settings löscht die gespeicherte Anordnung. Marinara zeigt dann je nach verfügbarem Platz das Fenster oder die Schaltfläche.

Jeder Tracker hat einen aufklappbaren Abschnitt. Klick auf seine Überschrift, um ihn zu einer kleinen Vorschau zuzuklappen, und erneut, um ihn zu öffnen. Marinara merkt sich, welche du zugeklappt hast. Die Abschnittsüberschrift enthält den Namen des Trackers und seine eigenen Schaltflächen: erneut ausführen, sperren und bei **Anwesende Charaktere** und dem **Inventory Tracker** auch **Tracker bearbeiten** (den Stift). Im eigenen Fenster eines Trackers am Computer oder auf einem iPad im Querformat stehen sie als benannte Einträge in seinem **⋯**-Menü. **Tracker bearbeiten** zeigt die Schaltflächen zum Hinzufügen und Entfernen sowie im Inventar die Felder **Beschreibung** und **Ort** jedes Eintrags; klick auf **Fertig**, um sie wieder auszublenden.

Um einem Tracker ein eigenes Fenster zu geben, klick auf die Schaltfläche zum Herauslösen neben seinem Pfeil oder zieh seinen Titel aus dem Trackers-Fenster. Das neue Fenster ist zunächst nicht angeheftet. Hefte das Fenster an, damit es offen bleibt. Sein **⋯**-Menü enthält die Schaltflächen des Trackers (einschließlich [Sperrmodus](#lock-mode)), **Im State Editor öffnen**, **Zurück zu Trackern**, die Andockoptionen, **Fenster anheften** und **Fenster sperren**. **X** verkleinert es zu einer kleinen Schaltfläche mit dem Symbol des Trackers. **World State** schrumpft stattdessen zu einem Banner mit denselben Angaben zu Ort, Datum, Uhrzeit, Wetter und Temperatur wie am Telefon, das du an eine beliebige Stelle ziehen kannst, etwa oben in die Mitte des Chats. Fahre mit dem Mauszeiger über ein Symbol im Banner, um seinen Wert zu sehen. Um den Tracker zurückzulegen, klick auf **⋯** und dann auf **Zurück zu Trackern** oder zieh ihn auf das Trackers-Fenster. Das eigene Fenster eines Trackers ist so hoch wie der Tracker und wächst oder schrumpft mit ihm, bis du die Fenstergröße selbst änderst. Je breiter das Fenster oder die angedockte Spalte eines Trackers, desto größer sind seine Texte und Symbole. Jeder Chat merkt sich, welche Tracker du herausgelöst und wo du sie abgelegt hast. Sind alle Tracker herausgelöst, weist das Tracker-Fenster darauf hin.

<a id="the-tracker-panel"></a>

## Das Tracker-Panel

Das **Tracker-Panel** ist ein größeres Seitenpanel mit denselben Daten. Es zeigt außerdem Porträts und Gedanken der Charaktere.

1. Öffne **Chat-Einstellungen**.
2. Klick in der Titelleiste auf die Schaltfläche **Tracker-Panel** (den Würfel) oder schalte **Tracker-Panel** in der Ansicht **Schnellzugriff** ein. Der Würfel bleibt hervorgehoben, solange das Panel an ist.
3. Klick erneut darauf, um das Panel auszublenden. Am Computer erscheinen die Tracker dann im Trackers-Fenster.

Am Computer dockt das Panel links oder rechts am Chat an und fügt sich neben deinen Nachrichten ein, höchstens bis zu der Breite, die **Desktop-Größe** festlegt. In seiner Kopfzeile findest du **Tracker bearbeiten** (den Stift), **Anzeigeoptionen** (die Schieberegler) und **Tracker-Panel schließen** (**X**). Ein geschlossenes Panel wird zum Tab **Tracker-Panel** am selben Rand; klick darauf, um es wieder zu öffnen. Ist das Fenster für beides zu schmal, etwa bei geöffneter Seitenleiste, werden deine Nachrichten und das Nachrichtenfeld etwas schmaler. In einem sehr breiten Fenster (ab etwa 2.400 Pixeln, etwa auf einem Ultrawide-Monitor) ist das Panel eine Spalte über die ganze Höhe direkt neben deinen Nachrichten statt am äußeren Bildschirmrand. Die Nachrichten rücken dafür zur Seite, sodass beide zusammen in der Mitte stehen. Auf einem iPad im Querformat ist neben den Nachrichten kein Platz. Deshalb öffnet sich das Panel in lesbarer Breite über dem Rand des Chats. Dort öffnet und schließt es der Szenenstreifen unter der oberen Leiste statt des Rand-Tabs, wie auf einem Tablet im Hochformat; auch **X** schließt es. In einem Chat mit Tracker-Fenster stellt der erste Tipp auf den Streifen diesen Chat auf das Panel um. Wird das Panel am Computer sehr schmal, zeigt es eine schmale Spalte mit Kacheln: Ort, Uhrzeit und Wetter der Szene, ein Porträt jedes Charakters mit seiner Stimmung und die Agentenaktivität. Klick auf eine Kachel, um das Panel beim zugehörigen Tracker über dem Chat zu verbreitern; klick außerhalb des Panels oder drück **Esc**, um es wieder schmal anzuzeigen. Auch **Tracker bearbeiten** verbreitert es, bis du auf **Fertig** klickst. Während der Bearbeitung erscheint am beweglichen Rand des Panels ein Griff: Zieh daran, um es breiter oder schmaler zu machen. Beim Loslassen rastet es bei **Kompakt**, **Standard** oder **Erweitert** ein (dieselbe **Desktop-Größe** wie in den Anzeigeoptionen). Hat der Griff den Fokus, wechseln die linke und rechte Pfeiltaste zwischen den Größen. Außerhalb des Bearbeitungsmodus gibt es keinen Griff, damit du die Größe nicht versehentlich änderst. Am Telefon oder auf einem Tablet im Hochformat zeigt jeder Roleplay-Chat mit Trackern sie auf dieselbe Weise, unabhängig von der Computeransicht: als Szenenstreifen unter der oberen Leiste mit Ort, Uhrzeit, Wetter und den Gesichtern der Anwesenden. Tippe darauf, um die ausziehbare Tracker-Ansicht zu öffnen, und erneut, um sie zu schließen. Die Tracker-Panel-Einstellung und die Auswahl zwischen Panel und Fenster im Chat ändern nur die Computeransicht. Solange das Panel oder ein anderer Bildschirm den Chat verdeckt, sind die verschiebbaren Schaltflächen des Chats ausgeblendet und kommen danach an denselben Stellen zurück.

### Anzeigeoptionen

**Anzeigeoptionen** (die Schieberegler in der Kopfzeile des Panels) bietet:

- **Andocken**: **links** oder **rechts** vom Chat.
- **Größe**: **Kompakt**, **Standard** oder **Erweitert**.
- **Werte anzeigen als**: **Balken** oder **Rundanzeigen**.
- **In einem eigenen Fenster öffnen** verschiebt das Panel in ein Browserfenster, das du beliebig platzieren kannst. Dort heißt derselbe Eintrag **Wieder in Marinara andocken**.
- **Tracker-Rohdaten bearbeiten** öffnet die Tracker des Chats im State Editor.
- **Einstellungen des Tracker-Panels** öffnet die Einstellungen des Panels unter **Einstellungen**.
- **So funktioniert das Tracker-Panel** zeigt eine kurze Erklärung.

### Tracker-Felder anpassen

Klick auf **Tracker bearbeiten** (den Stift) in der Kopfzeile des Panels. Die Kopfzeile wird zu einer Bearbeitungsleiste mit vier Werkzeugen und einer Zeile, die das gewählte Werkzeug erklärt. Klick auf **Fertig**, wenn du fertig bist.

- **Hinzufügen**: Der Bereich Welt bekommt **Weltfeld hinzufügen**, jede Karte eines anwesenden Charakters **Eigenes Feld hinzufügen**. Die Feldnamen bleiben auch im normalen Modus sichtbar.
- **Löschen**: Entferne eigene Welt- oder Charakterfelder. Mit einem Feld verschwinden auch seine Sperren.
- **Sperren**: Für eigene Felder gelten dieselben Sperrregeln wie für die eingebauten.
- **Ausblenden**: Wähle auf einer Charakterkarte **Stimmung**, **Aussehen**, **Outfit** oder **Gedanken**. Ein ausgeblendetes Feld verschwindet aus dem Tracker-Panel und dem HUD, wird geleert und bleibt gesperrt, damit Agenten es nicht wieder befüllen. Wähle erneut **Ausblenden**, um es als leeres Feld wieder anzuzeigen. Damit der Tracker ein Feld für keinen Charakter in keinem Chat mehr schreibt, schalte es unter **Charakterfelder** in den Einstellungen von [Character Tracker](../agents/built-in-agents.md#character-tracker) aus.

Agenten aktualisieren die Werte deiner eigenen Felder. Ein Agent kann ein Weltfeld oder ein **Custom Tracker**-Feld auch löschen, indem er es in seiner Antwort unter `removed` nennt. Um ein Feld zu behalten, [sperre es](#lock-mode).

<a id="bring-card-changes-into-a-chat"></a>

### Kartenänderungen in einen Chat holen

Ein Chat hat seine eigenen Balken und eigenen Felder. Wenn du auf einer Karte eins hinzufügst oder bei einem Balken das Maximum oder die Farbe änderst, bleibt ein schon begonnener Chat, wie er war. **Sync from card** (Von der Karte übernehmen) bringt ihn auf den neuen Stand und schickt nichts an ein Modell.

1. Öffne **Anzeigeoptionen** (die Schieberegler) in der Kopfzeile des Tracker-Panels oder auf dem Handy im Tracker-Bereich.
2. Klick auf **Mit Karte abgleichen**. Eine Meldung nennt, was hinzugefügt oder geändert wurde.

Der [State Editor](#the-state-editor) hat dieselbe Schaltfläche. Sie erscheint nur, wenn im Chat der Agent **Persona Stats** oder **Character Tracker** eingeschaltet ist.

- **Balken der Persona**: Fehlende Balken kommen dazu. Die anderen übernehmen Maximum und Farbe von der Karte. Ein Wert über dem neuen Maximum sinkt auf das Maximum, einer unter dem neuen Minimum steigt auf das Minimum. Ein gesperrter Wert oder ein gesperrtes Maximum bleibt, wie es ist.
- **Eigene Felder der Persona**: Fehlende Felder von der Karte und aus den Einstellungen des Agenten **Persona Stats** kommen dazu.
- **Charaktere in der Szene**: Eigene Felder, die auf ihrer Karte stehen und ihnen fehlen, kommen dazu.

Aktuelle Werte bleiben erhalten, ebenso Balken und Felder, die nur der Chat hat.

### Ein neues Porträt erstellen

Die große Charakterkarte kann ein neues Porträt erstellen, sobald Character Tracker eine Bildverbindung hat. Auf kompakten Karten öffnet **Charakterkarte hervorheben** die große Karte; das Trackers-Fenster zeigt immer große Karten. Das Tracker-Fenster zeigt immer große Karten. Wähle **Neues Porträt aus dem Aussehen erstellen** oder **Neues Porträt aus Aussehen und Outfit erstellen** für **Aussehen** und **Outfit**; Letzteres erscheint nur bei vorhandenem Outfit. Wähle **Neues Porträt aus dem Aussehen erstellen** oder, für **Aussehen** und **Outfit**, **Neues Porträt aus Aussehen und Outfit erstellen**; das zweite erscheint nur, wenn der Charakter ein Outfit hat. Mit **Change tracker art** kannst du stattdessen ein Bild auswählen (siehe [Selbst ein Bild auswählen](#choose-a-picture-yourself)). Bei Charakterkarten speichert das ein Porträt nur für die aktuelle Szene und ersetzt nicht den eigenen Avatar der Karte. Mit **Kartenporträt wiederherstellen** im selben Menü wechselst du wieder zum Porträt der Karte. Im selben Menü kannst du das Porträt vergrößern, verkleinern und seine Ansicht zurücksetzen; zieh das Bild selbst, um seinen Ausschnitt zu verschieben. Bis das neue Bild fertig ist, bleibt das alte (währenddessen dreht sich ⋯); bei Fehlern behältst du ebenfalls das alte. Bei angezeigten Ausdrucks-Sprites sind diese Optionen verborgen, bis **Expression Sprites für Tracker-Porträts verwenden** aus ist oder kein passender Sprite existiert.

Aktiviere **Porträt-Prompts mit KI umschreiben** in den Einstellungen des Character-Tracker-Agenten, damit das Illustrator-Modell **Aussehen**, **Stimmung** und das Oberkörper-**Outfit** zu einem Porträt-Prompt verbindet. Im bearbeitbaren Prompt-Feld kannst du die Anweisungen anpassen.

<a id="choose-a-picture-yourself"></a>

### Selbst ein Bild auswählen

Nutze das, wenn du schon ein Bild des Charakters hast, etwa in seinem Lorebook-Eintrag.

1. Klick auf das runde Charakterbild einer kompakten Karte oder öffne **⋯** im Porträt einer großen Karte und wähle **Change tracker art**.
2. Wähle, woher das Bild kommt:
   - **Lorebook** zeigt die Bilder aus Einträgen der Lorebooks, die dieser Chat nutzt. Nach dem Charakter benannte Einträge stehen zuerst.
   - **Galerie** zeigt die Bilder des Chats sowie die Galerien und Sprites seiner Charaktere und Persona.
   - **Upload from this device** öffnet deine Dateien.
3. Klick auf ein Bild. Es ersetzt das Bild des Charakters im Tracker.

Marinara speichert eine Kopie, du kannst das Original also später löschen. Bei Charakterkarten gilt das Bild nur für die aktuelle Szene, und **Revert to card portrait** stellt das eigene Porträt der Karte wieder her.

Solange ein Charakter mit einem Ausdrucks-Sprite angezeigt wird, bietet die große Karte kein **Change tracker art** und zeigt dein gewähltes Bild nicht. Schalte **Expression Sprites für Tracker-Porträts verwenden** aus, um es dort zu sehen.

### Einstellungen des Tracker-Panels

Öffne **Einstellungen → Roleplay** und such den Abschnitt **Tracker-Panel**.

| Einstellung | Funktion |
| --- | --- |
| **Tracker-Panel** | Schaltet das Panel ein oder aus, wie die Würfel-Schaltfläche. Standardmäßig an. Ist es an, lautet die Beschriftung „Shown in the Roleplay HUD“. |
| **Tracker-Panel am Rand andocken** | Setzt das Panel an den Bildschirmrand und hält Chat-Steuerelemente in der Nähe davon frei. |
| **Expression Sprites für Tracker-Porträts verwenden** | Verwendet das aktuelle Ausdrucks-Sprite eines Charakters statt des schlichten Avatars, sofern eines vorhanden ist. Siehe [Charakter-Sprites](../characters/sprites.md). |
| **Panel background** | Eine Farbe oder ein Verlauf für das Panel. |
| **Desktop size** | Breite des Panels: **Compact**, **Standard** oder **Expanded**. |
| **Thought display mode** | **Docked** öffnet Gedanken in der Charakterkarte. **Floating** öffnet sie als Blase neben dem Porträt. |
| **Immer angedockte Gedanken anzeigen** | Hält bei **Angedockt** den Gedanken jedes hervorgehobenen Charakters sichtbar, statt ihn hinter einer Schaltfläche zu verstecken. |
| **Stat display mode** | Zeigt Werte als Balken oder als runde Anzeigen. |
| **Temperature unit** | **°C** (Standard) oder **°F**. Das ändert nur die Anzeige, nicht den gespeicherten Wert. |

<a id="the-state-editor"></a>

## Der Zustandseditor

Der **Zustandseditor** zeigt alle Tracker-Werte des aktuellen Zugs in einem einzigen Fenster, sodass du einen Wert finden und korrigieren kannst, ohne jeden Tracker einzeln zu öffnen. Er funktioniert auch am Telefon.

Du öffnest ihn auf jedem dieser Wege:

- Über **Anzeigeoptionen** (die Schieberegler) in der Kopfzeile des Tracker-Panels und dann **Tracker-Rohdaten bearbeiten**.
- Über die Schaltfläche **{ }** in der Titelleiste des Fensters **Trackers** oder eines Trackers, den du herausgelöst hast.
- Am Telefon über **Anzeigeoptionen** in der ausziehbaren Tracker-Ansicht oder im klassischen Layout über die Schaltfläche **{ }** in den Panels **World State** und **Spieler & Tracker**.
- Über den Link **Im State Editor öffnen** unter **Tracker-Daten** in der **Agent Suite**.

Er öffnet sich im Abschnitt des Trackers, von dem du kommst. World State öffnet sich zum Beispiel bei **Scene**.

- **Zeile zum Zug**: die Zeile unter dem Suchfeld. Sie nennt die Nachricht und den Swipe, die du bearbeitest, zum Beispiel „Editing message #12 · swipe 2 of 3“. **Latest** kennzeichnet den neuesten Zug. Jeder Swipe hat seinen eigenen Zustand; wische also zuerst, um einen anderen zu bearbeiten.
- **Abschnitte**: **Szene**, **Anwesende Charaktere**, **Persona-Werte**, **Inventory Tracker**, **Eigene Tracker-Felder** und **Aktive Quests**. Am Telefon stehen sie als Chips über dem Editor. Ein Punkt markiert einen geänderten Abschnitt. **Persona-Werte** zeigt auch Felder, die in den Einstellungen des Agenten ausgeschaltet sind.
- **Sync from card**: holt neue Balken und eigene Felder von den Karten in diesen Zug. Siehe [Kartenänderungen in einen Chat holen](#bring-card-changes-into-a-chat).
- **Suche**: Gib einen Schlüssel oder Wert ein, etwa `mood`. Klick auf ein Ergebnis, um dorthin zu springen.
- **Fields** (Felder): Jeder Abschnitt öffnet sich als **Fields**, mit Eingabefeldern für Text, Zahlen und An/Aus-Werte.
- **No value**: Ein leeres Feld zeigt eine Auswahl aus **Text**, **Number** (Zahl) und **On/off** (an/aus).
- **Add item** (Eintrag hinzufügen): fügt einen Eintrag hinzu und kopiert dabei den darüber.
- **Add** (Hinzufügen): ergänzt einen Abschnitt, eine leere Karte oder die eigenen Felder eines Charakters um ein benanntes Feld.
- **×**: entfernt einen Eintrag oder leert einen Wert.
- **JSON**: Hier bearbeitest du die Rohdaten. **Format** (formatieren) räumt sie auf. Ein Abschnitt mit fehlerhaftem JSON lässt sich erst speichern, wenn du den Fehler behoben hast.
- **Revert** (zurücksetzen): macht deine Änderungen an einem Abschnitt rückgängig.

Neue Charakter- oder Quest-Karten kannst du hier nicht hinzufügen, weil die Geschichte sie erstellt. Listen darin, etwa die Werte eines Charakters, kannst du bearbeiten.

So speicherst du:

1. Klick auf **Review changes** (Änderungen prüfen), um jede Änderung Zeile für Zeile zu sehen.
2. Klick auf **Save changes** (Änderungen speichern). Das schreibt alle Abschnitte auf einmal in den Zug, den du bearbeitet hast.

Bis du speicherst, bleiben deine Änderungen im Fenster. Schließt du das Fenster, fragt Marinara nach, bevor es sie verwirft.

Wenn es nicht funktioniert hat: Ist die Geschichte weitergelaufen, während du bearbeitet hast, überschreibt der Editor die neuen Werte nicht. Nach einer neuen Antwort, einem neuen Swipe oder einer Tracker-Aktualisierung an einem Abschnitt, den du geändert hast, wird das Speichern abgelehnt, und eine Schaltfläche **Reload** (neu laden) erscheint. **Reload** zeigt den neuesten Zustand und verwirft deine Entwürfe.

## Verwandte Anleitungen

- [Referenz der herunterladbaren Agenten](../agents/built-in-agents.md)
- [Agenten: KI-Helfer für deine Chats](../agents/agents-overview.md)
- [Charakterfarben und Roleplay-Werte](../characters/colors-and-stats.md): Der Tab **Stats** legt fest, mit welchen Balken und Attributen eine Persona oder ein Charakter startet.
- [Roleplay Mode: Erste Schritte](getting-started.md)
- [Game Mode: HUD-Widgets](../game/hud-widgets.md)
