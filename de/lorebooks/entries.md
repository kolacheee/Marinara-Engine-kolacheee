# Lorebook-Einträge: Schlüsselwörter, Position und Timing

Ein Eintrag ist eine einzelne Tatsache in einem Lorebook, zusammen mit den Regeln, die entscheiden, wann Marinara sie in den Prompt einfügt. In dieser Anleitung erfährst du, wie du Einträge anlegst, Schlüsselwörter und Eintragstypen wählst, festlegst, wo ein Eintrag im Prompt eingefügt wird, und das Timing steuerst.

Bevor du anfängst: Leg ein Lorebook an und öffne es. Siehe [Lorebooks – Überblick](overview.md).

## Die Eintragsliste

Öffne ein Lorebook über **Bibliothek → Lorebooks**. Das Lorebook öffnet sich als Seite: Links stehen die Einträge unter **Einträge**, und der gewählte Eintrag öffnet sich rechts (auf einem Handy oder Tablet im Hochformat als eigene Seite). Es gibt keine Tabs.

Über der Liste:

- **Search entries…** (Einträge durchsuchen) filtert nach Name, Schlüsselwörtern oder Inhalt.
- **Prompt-Reihenfolge** öffnet das Sortiermenü: **Prompt-Reihenfolge**, **Einträge**, **Name A→Z**, **Name Z→A**, **Tokens ↓**, **Schlüssel ↓**, **Ausgelöst ↓**, **Neueste** und **Älteste**. Die ↓-Optionen sortieren vom höchsten zum niedrigsten Wert.
- **Neuer Ordner** (das Ordnersymbol) legt einen Ordner an (siehe [Eintrags-Ordner](#entry-folders)).
- **Auswählen** (das Häkchen) schaltet die Mehrfachauswahl ein, damit du mehrere Einträge kopieren, verschieben oder löschen kannst.
- **Neuer Eintrag** fügt einen leeren Eintrag hinzu und öffnet ihn. Öffnest du einen anderen Eintrag oder verlässt das Lorebook, ohne etwas einzugeben, wird der leere Eintrag wieder entfernt.

Oben auf der Seite stehen die Anzahl der Einträge und die geschätzte Token-Summe aller Eintragsinhalte.

## Einträge anlegen und bearbeiten

1. Klick auf **Neuer Eintrag**. Ein neuer Eintrag namens **Neuer Eintrag** öffnet sich im Eintragseditor.
2. Trag unter **Name** einen Namen ein. Jeder Eintrag braucht einen. Der Name ist für dich und für die Suche da, nicht für die KI.
3. Tipp ein Schlüsselwort direkt unter **Name** in **Primäre Schlüssel** ein und drück <kbd>Enter</kbd>. Schreib dann den Text für die KI unter den Schlüsselwörtern in **Inhalt**. Siehe [Inhalt und Schlüsselwörter](#content-and-keys).
4. Klick oben auf **Speichern**. Bis dahin steht oben **Ungespeicherte Änderungen**. Verlässt du die Seite mit ungespeicherten Änderungen, fragt Marinara zuerst nach: **Speichern**, **Nicht speichern** oder **Weiter bearbeiten**.

Zum Kopieren klickst du unten im Eintragseditor auf **Eintrag duplizieren**. Zum Entfernen klickst du dort auf **Löschen** und bestätigst.

Im klassischen Layout stehen Einträge als Zeilen im Tab **Einträge**. Klick auf **Neuer Eintrag**, gib in der Zeile einen Namen ein und klick dann auf die Zeile, um ihre Felder zu öffnen. Diese Änderungen speichern sich von selbst: Die Zeile zeigt **Wird automatisch gespeichert…**, dann **Wird gespeichert…** und dann **Automatisch gespeichert**. Schlägt das Speichern fehl, bleibt dein Text erhalten, und Marinara versucht es bei deiner nächsten Änderung erneut.

<a id="content-and-keys"></a>

### Inhalt und Schlüsselwörter

| Feld | Bedeutung |
| --- | --- |
| **Primäre Schlüssel** | Wörter, die den Eintrag auslösen. Tipp ein Schlüsselwort ein und drück <kbd>Enter</kbd>, um es hinzuzufügen. Schon ein einziger Treffer aktiviert einen **Normal**-Eintrag. |
| **Content** | Der Text, der an die KI geht. Schreib eine schlichte Tatsache. Er kann [Makros](../prompts/macros.md) verwenden, und unter dem Feld steht eine Token-Schätzung. |
| **Secondary keys** | Zusätzliche Schlüsselwörter, die nur **Selective**-Einträge nutzen. |
| **Beschreibung** | Eine kurze Zusammenfassung, die nur der Agent **Knowledge Router** liest. Sie geht nie an das Hauptmodell. Siehe [Wissensquellen](../agents/knowledge-sources.md). |

Eine Liste mit mehr als 10 Schlüsselwörtern zeigt die ersten 10. Klick auf **Show N more** (N weitere anzeigen), um den Rest zu sehen, und auf **Collapse** (Einklappen), um ihn wieder auszublenden. Ausgeblendete Schlüsselwörter treffen weiterhin.

Ein Eintrag namens `Silverhaven` mit den Schlüsselwörtern `Silverhaven` und `the capital` und dem Inhalt `Silverhaven is the mountain capital. Its people mine blue crystal and distrust outsiders.` erreicht die KI zum Beispiel immer dann, wenn eines der beiden Schlüsselwörter im jüngsten Chatverlauf auftaucht.

### Den Inhalt mit dem Zauberstab schreiben

Die Zauberstab-Schaltfläche über **Inhalt** schreibt den Text für dich. Gib dem Eintrag zuerst einen Namen und ergänze Hinweise, die die KI verwenden soll, etwa ein paar Wörter unter **Inhalt** oder **Beschreibung**. Marinara fordert 50–200 Wörter an oder ungefähr so viele, wie **Inhalt** bereits hat, falls es mehr sind. Hat der Eintrag keine primären Schlüsselwörter und ist er nicht **Konstant** (siehe [Einen Eintragstyp wählen](#choose-an-entry-type)), schlägt der Zauberstab auch Schlüsselwörter vor.

Die KI liest außerdem den Namen und die Beschreibung des Lorebooks sowie seine anderen Einträge. Einträge, die der Text deines Entwurfs aktivieren würde, und **Konstant**-Einträge werden mit ihrem Inhalt gesendet, soweit sie hineinpassen und ihre eigenen Filter es zulassen. Die übrigen werden nur mit ihrem Namen gesendet; ausgeschaltete Einträge werden nicht gesendet.

Das Ergebnis wird von selbst gespeichert, wie deine eigenen Eingaben. Wenn du **Inhalt** bearbeitest, während der Zauberstab arbeitet, bleibt dein Text erhalten. Der Zauberstab verwendet dasselbe Modell wie der Zauberstab der Karte. Siehe [Ein Kartenfeld mit dem Zauberstab schreiben](../characters/creating-and-editing-characters.md#write-a-card-field-with-the-wand).

### Regeln für Schlüsselwort-Treffer

Standardmäßig trifft ein Schlüsselwort, sobald es irgendwo im jüngsten Chatverlauf vorkommt; Groß- und Kleinschreibung spielt dabei keine Rolle. Drei Schalter unter den Schlüsselwörtern im Eintrags-Panel ändern das. Alle drei sind standardmäßig aus. Auf einem Handy oder hochkant gehaltenen Tablet sind sie eingeklappt: Tipp unter **Abgleich** auf **Abgleichoptionen**, um sie zu sehen.

- **Regex-Schlüssel**: Jedes Schlüsselwort gilt als regulärer Ausdruck, also als Muster, das Text abgleicht.
- **Ganze Wörter**: Das Schlüsselwort muss ein ganzes Wort sein. `Ash` trifft „Ash“, aber nicht „cash“.
- **Groß-/Kleinschreibung beachten**: Groß- und Kleinschreibung müssen übereinstimmen. `IT` trifft „IT“, aber nicht „it“.

Im klassischen Layout stehen **Ganze Wörter** und **Groß-/Kleinschreibung beachten** im aufgeklappten Eintrag. Regex ist dort ein Symbol in der Zeile (Tooltip **Regex-Abgleich der Schlüssel aktivieren**), das sich orange färbt, wenn es an ist.

Nutz **Regex-Schlüssel** nur, wenn du dich mit regulären Ausdrücken auskennst. Jedes Muster läuft mit einem kurzen Zeitlimit, und ein Muster, das zu lange läuft, trifft nicht – halte Muster deshalb einfach. `\bVlad(?:'s)?\b` trifft zum Beispiel „Vlad“ und „Vlad's“.

<a id="choose-an-entry-type"></a>

## Einen Eintragstyp wählen

Öffne den Eintrag und wähl unter **Eintragstyp** neben **Name** die Option **Normal**, **Konstant** oder **Selektiv**. In der Eintragsliste zeigt der Punkt vor jedem Namen den Typ an. Im klassischen Layout klickst du auf diesen Punkt in der Zeile, um das Typmenü zu öffnen.

- **Normal** (grüner Punkt, der Standard): wird aktiv, wenn ein Primary Key trifft. Nimm ihn für die meisten Einträge: Personen, Orte, Gegenstände. Gib jedem drei bis acht konkrete Schlüsselwörter.
- **Konstant** (gelber Punkt): wird jedes Mal aktiv, solange das Lorebook aktiv ist – ganz ohne Schlüsselwort. Nimm ihn für die wenigen Tatsachen, die immer präsent sein müssen, etwa das Jahr oder den Ton. Timing, Wahrscheinlichkeit und Filter gelten trotzdem.
- **Selective** (roter Punkt): wird aktiv, wenn ein Primary Key trifft und die Logik der Secondary Keys aufgeht. Nimm ihn, wenn ein Allerweltswort sonst in der falschen Szene auslösen würde.

Jeder **Constant**-Eintrag kostet bei jeder Nachricht Tokens, also halte ihre Zahl klein.

Für einen **Selektiv**-Eintrag ergänzt du **Sekundäre Schlüssel** und wählst die **Sekundärlogik** unter den Schlüsselwörtern (auf dem Handy unter **Abgleichoptionen**, im klassischen Layout über eine **Logik**-Schaltfläche).

| Logic | Wann der Eintrag auslöst |
| --- | --- |
| **UND Beliebig** | Mindestens ein Secondary Key kommt ebenfalls vor. |
| **UND Alle** | Jeder Secondary Key kommt ebenfalls vor. |
| **NICHT Beliebig** | Kein Secondary Key kommt vor. |
| **NICHT Alle** | Nicht alle Secondary Keys kommen gemeinsam vor. |

Ein Eintrag mit dem Primary Key `king`, dem Secondary Key `Silverhaven` und **UND Beliebig** löst zum Beispiel nur aus, wenn der Chat beide erwähnt.

Wenn es nicht funktioniert hat: Ein **Normal**-Eintrag ohne Schlüsselwörter bietet nichts, was treffen könnte. Ergänze Schlüsselwörter oder stell ihn auf **Constant**. Ein Eintrag ohne Schlüsselwörter lässt sich zwar trotzdem nach Bedeutung finden, aber nur bei vollständig eingerichteter [semantischer Suche](semantic-search.md).

## Position, Depth und Order

Diese Bedienelemente legen fest, wo ein aktivierter Eintrag im Prompt eingefügt wird. Sie stehen nahe am oberen Rand des Eintrags-Panels, bei ausreichend breitem Fenster in seiner Seitenspalte (auf einem Handy oder hochkant gehaltenen Tablet unter **Platzierung**). In der Eintragsliste zeigt jede Zeile, wo ihr Eintrag landet, etwa **Vorher**, **Nachher** oder **Tiefe 4**, gefolgt von seiner **Reihenfolge**. Bei Sortierung nach **Prompt-Reihenfolge** bekommt jede Position in einer Liste mit verschiedenen Positionen eine eigene Überschrift, etwa **Vor den Charakterdefinitionen** oder **Im Chat, tiefste zuerst**. Im klassischen Layout sitzen die Bedienelemente in der kompakten Zeile (auf einem schmalen Bildschirm hinter **Schnellsteuerung des Eintrags**) und heißen **↑Char.**, **↓Char.** und **@Tiefe**.

| Bedienelement | Funktion |
| --- | --- |
| **Position** | Wohin der Eintrag kommt. Der Standard ist **Before character definitions**. |
| **Vor den Charakterdefinitionen** | Vor der Charakterkarte im Prompt. Kurzbeschriftung in der Zeile: **Vorher**. |
| **Nach den Charakterdefinitionen** | Hinter der Charakterkarte. Kurzbeschriftung in der Zeile: **Nachher**. |
| **@ Tiefe** | Mitten im Chatverlauf. Kurzbeschriftung in der Zeile: **Tiefe** mit der Tiefe, etwa **Tiefe 4**. |
| **Outlet** | Nirgendwo automatisch (siehe unten). |
| **Depth** | Erscheint nur bei **@ Depth**. Wie viele Nachrichten vor der neuesten der Eintrag sitzt. Standard 4. |
| **Reihenfolge** | Die Reihenfolge, wenn mehrere Einträge aktiv werden. Ein niedrigerer Wert kommt zuerst und bleibt erhalten, wenn das Budget nicht für alle Einträge reicht. Standard 100. |

**Vor den Charakterdefinitionen** und **Nach den Charakterdefinitionen** werden dort eingefügt, wo das Preset seine Lorebook-Marker platziert. Ein **Lorebook-Marker (Alle)** fügt die Positionen ein, die kein früherer Marker bereits eingefügt hat. Ist er der einzige Marker, fügt er beide zusammen ein. Das mitgelieferte **Marinara's Universal Preset** hat einen solchen Marker vor dem Chatverlauf. Siehe [Abschnitte und Marker](../prompts/presets.md#sections-and-markers).

Die Einstellung **Rolle** sitzt unter **Position**. Sie kennzeichnet den eingefügten Text als **System**, **Nutzer** oder **Assistent**, wirkt sich nur bei **@ Tiefe** aus und steht standardmäßig auf **System**.

Lass diese Einstellungen auf ihren Standardwerten, solange ein Eintrag nicht mehr braucht. Setz **@ Tiefe** sparsam ein. Der Text wird zwischen den jüngsten Nachrichten eingefügt und unterbricht das Gespräch. Verwende das deshalb nur für eine Regel, die das Modell immer wieder vergisst, oder für eine Tatsache, die sich gerade geändert hat. Zum Beispiel „Die Taverne brennt jetzt.“ bei **@ Tiefe** 1.

### Outlet

Ein **Outlet**-Eintrag erscheint nur dort, wo du ein Makro platzierst.

1. Stell **Position** auf **Outlet**. Ein Feld **Outlet name** (Outlet-Name) erscheint.
2. Gib einen exakten Namen ein, etwa `character_rules`; Groß- und Kleinschreibung zählt.
3. Setz `{{outlet::character_rules}}` in einen Prompt-Abschnitt deines [Presets](../prompts/presets.md), oder in den Prompt eines [Conversation-Chats](../prompts/presets.md#conversation-and-game-chats).

Einträge mit demselben Namen hängt Marinara in der Reihenfolge von **Order** aneinander, getrennt durch Zeilenumbrüche. Outlet-Makros funktionieren in Prompt-Abschnitten von Conversation-, Roleplay- und Game-Chats sowie im Conversation-Prompt. In einem Conversation-Chat kommt ein Outlet-Eintrag, dessen Namen der Prompt nie verwendet, mit den anderen Einträgen in den Lorebook-Block und erreicht das Modell so trotzdem. Es erscheinen nur Einträge, die für diese Antwort aktiviert wurden. Sie unterliegen weiterhin den Regeln für Schlüsselwörter, Wahrscheinlichkeit, Filter, Timing, **Eintragslimit** und **Token budget**. Ohne aktive Einträge fügt das Makro nichts ein. Ein Outlet-Eintrag kann kein weiteres Outlet-Makro aufrufen. Zum Makro selbst siehe [Makros](../prompts/macros.md).

## Wahrscheinlichkeit und Timing

**Wahrscheinlichkeit** ist die Chance, dass ein Eintrag auslöst, wenn seine Schlüsselwörter passen. Der Standard ist 100 %. Mit 25 % liegt die Chance bei jedem Mal bei eins zu vier. Hat ein Eintrag bei der letzten Antwort gepasst, aber seinen Zufallswurf verloren, listet ihn **Aktiver Kontext** in den **Chat-Einstellungen** unter „haben bei der letzten Antwort ihren Zufallswurf nicht bestanden“ auf, zusammen mit seiner Chance und den passenden Schlüsselwörtern. Der **Schlüsselworttest** und der Scanner würfeln nicht und zeigen ihn daher als auslösend an.

Die **Timing**-Felder steuern das Verhalten über mehrere Nachrichten hinweg. Alle vier sind anfangs nicht gesetzt, also aus.

| Feld | Was es tut | Beispiel |
| --- | --- | --- |
| **Sticky** | Nach dem Auslösen bleibt der Eintrag noch so viele Nachrichten lang aktiv, auch ohne Schlüsselwort-Treffer. | Ein enthülltes Geheimnis bei 3 bleibt drei Nachrichten lang drin. |
| **Cooldown** | Nach dem Auslösen wartet er so viele Nachrichten, bevor er erneut auslösen kann. | Ein Omen bei 5 löst höchstens alle fünf Nachrichten einmal aus. |
| **Delay** | Er kann erst auslösen, wenn der Chat so viele Nachrichten erreicht hat. | Eine Wendung bei 20 bleibt anfangs verborgen. |
| **Ephemeral** | Nach so vielen Aktivierungen schaltet er sich selbst ab. 0 bedeutet unbegrenzt. | Ein Intro-Hinweis bei 1 löst einmal aus. |

**Haftend**, **Abklingzeit** und **Verzögerung** zählen Nachrichten. **Vergänglich** zählt Aktivierungen. Eine Antwort neu zu generieren (ein neuer Swipe) zählt bei keinem davon mit. Wenn du die neueste Antwort neu generierst, beginnt ihr neuer Swipe mit dem Timing vor dieser Antwort, sofern die Antwort ihr Timing gespeichert hat. Der Chat behält das Timing des Swipes, den du gerade ansiehst. Jede andere Neugenerierung behält das aktuelle Timing des Chats: bei einer früheren Antwort oder einer Antwort ohne gespeichertes Timing (einer Antwort, die gespeichert wurde, bevor das Timing mitgespeichert wurde, oder einer Antwort nach der ersten in einem Zug mit mehreren Antworten, etwa den später antwortenden Charakteren eines Gruppenchats). Löschst du eine Antwort, werden auch ihre Änderungen am Timing zurückgenommen.

<a id="decision-activation"></a>

## Aktivierung mit Decisions

Über das Feld **Decision** entscheidet dein Decision-Modell – ein kleines Modell, das Ja-Nein-Fragen beantwortet –, ob ein Eintrag passt. Schreib eine Aussage über den jüngsten Chat, etwa `In the latest message, a dragon is physically present`, und wähl einen Modus.

| Modus | Wirkung |
| --- | --- |
| **Off** | Der Eintrag wird wie gewohnt aktiviert. Das ist der Standard. |
| **Voraussetzen** | Der Eintrag wird wie gewohnt aktiviert, aber nur, wenn die Aussage außerdem wahr ist. Das filtert beiläufige Erwähnungen heraus. |
| **Auslösen** | Die Aussage ist ein weiterer Weg, den Eintrag zu aktivieren, auch wenn kein Schlüsselwort vorkommt. Sie kann den Eintrag bei Umschreibungen und in Situationen aktivieren, die Schlüsselwörter nicht erfassen. |

In der Aussage kannst du Makros wie `{{user}}` und `{{char}}` verwenden.

Bevor du anfängst: Klick im Panel **Verbindungen** auf dem Tab **Aufgaben** auf **Decision** und wähle ein Modell. Ohne Decision-Modell oder ohne Antwort gilt die Aussage als nein. Der Editor warnt dich, wenn keines gewählt ist.

- Ein Eintrag mit **Voraussetzen** wird dann nicht neu aktiviert. Ein Eintrag, der noch **Haftend** ist, bleibt aber aktiv.
- Eine Aussage mit **Auslösen** aktiviert den Eintrag dann nicht, seine Schlüsselwörter können das aber weiterhin.

Gib wichtigen Einträgen Schlüsselwörter oder einen anderen gewöhnlichen Aktivierungsweg, und nutz **Voraussetzen** nur, um optionales Weltwissen zu filtern.

**Voraussetzen** prüft nur einen Eintrag, der sich bereits über Schlüsselwörter, einen semantischen Treffer, **Konstant** oder einen Kartenort qualifiziert, und lässt ihn dann nur zu, wenn die Aussage außerdem wahr ist. Bei einem **Konstant**-Eintrag beschränkt es den Eintrag auf bestimmte Situationen, etwa Kampfregeln mit `A fight is happening in the latest message`. Einträge, die sich noch nicht qualifiziert haben, werden nicht geprüft.

Decision-Aussagen verursachen zusätzliche Modellanfragen und teilen sich das Limit **Decision statements per turn** (Decision-Aussagen pro Zug). Tipps zur Formulierung, Grenzen, Kosten und zur Wiederverwendung von Antworten findest du unter [Aussagen formulieren](../prompts/conditional-prompts.md#writing-statements), [Grenzen und Kosten](../prompts/conditional-prompts.md#limits-and-cost) und [Antworten wiederverwenden](../prompts/conditional-prompts.md#answer-reuse). Zur Einrichtung des Modells siehe [Decision-Modelle](../connections/decision-models.md).

Weitere Einzelheiten:

- Solange ein Eintrag **Haftend** ist, wird die Aussage nicht erneut abgefragt. Während der Abklingzeit wird sie ebenfalls nicht abgefragt.
- Die Liste aktiver Lorebooks zeigt **decision** bei einem Eintrag, den eine **Trigger**-Aussage aktiviert hat.
- **Peek prompt** fragt nie selbst an. Es zeigt die Antworten, die für den Zug schon vorliegen.
- Decision-Aktivierung gilt nur für Chat-Züge. Bei der Spieleinrichtung und wenn Agenten Lorebooks selbstständig durchsuchen, zählt jede Entscheidungsaussage als Nein.
- Ein `{{#if decision:"..."}}` im Inhalt des Eintrags ist etwas anderes. Es steuert, welche Textteile in einem bereits aktivierten Eintrag enthalten sind.

### Das Decision-Modell Bilder ansehen lassen

Mit einem eingebauten Decision-Modell, das Bilder lesen kann (Liquid d1, Valen oder Winnow), kann sich die Aussage auf die Bilder im Chat beziehen, etwa `The newest picture shows a dragon`. Unter dem Feld **Entscheidung** bietet **Show the decision model** zwei Listen:

- **Pictures**: **No pictures** (Standard) oder die neuesten 1 bis 3 Bilder im Chat. Jedes Bild verlangsamt die Aussage.
- **Ask only when a picture is in**: **Any message (ask every time)** oder die neuesten 1 bis 20 Nachrichten. Ist dort kein Bild, gilt die Aussage als nein und wird nicht gestellt.

Ohne ein Modell, das Bilder lesen kann, sind diese Optionen ausgegraut; ein ⓘ erklärt den Grund. Die Aussage bekommt dann nur den Text. Nutzen mehrere Einträge dieselbe Aussage, wird sie einmal mit der höchsten von einem der Einträge gewünschten Bilderzahl gestellt. Siehe [Was ein Decision-Modell beantworten kann](../connections/decision-models.md#pictures-and-clips).

<a id="groups-filters-and-other-options"></a>

## Gruppen, Filter und weitere Optionen

Das Eintrags-Panel enthält weitere Felder. **Gruppe**, **Gewichtung** und **Tag** stehen unter **Gruppe & Tag**. Die Schalter stehen unter **Verhalten**.

| Feld | Was es bewirkt |
| --- | --- |
| **Group** | Einträge in derselben Gruppe schließen sich gegenseitig aus. Pro Antwort wird nur einer aktiv. Nimm es für Alternativen, etwa drei Einträge „weather today“. Kombinier es mit einer niedrigen **Probability**, damit Gerüchte nur gelegentlich auftauchen. Standardmäßig wird der Gewinner bei jeder Antwort neu ausgelost; damit in einem Chat derselbe Gewinner bleibt, solange dieselben Einträge passen, schalte **Stabile Lorebook-Auswahl** unter **Einstellungen → Erweitert → Lorebooks** ein (siehe [Stabile Lorebook-Auswahl](../settings/features.md#stable-lorebook-picks)). |
| **Gewichtung** | Wie oft dieser Eintrag im Vergleich zu den anderen in seiner Gruppe gewinnt. Leer bedeutet 100. Ein Eintrag mit Gewichtung 200 gewinnt etwa doppelt so oft wie einer mit 100. |
| **Tag** | Ein frei wählbares Schlagwort für deine eigene Sortierung. Auf die Aktivierung wirkt es sich nicht aus. |
| **Locked** | Verhindert, dass der Agent **Lorebook Keeper** diesen Eintrag ändert. Siehe [Referenz der herunterladbaren Agenten](../agents/built-in-agents.md). |
| **Rekursion verhindern** | Der Inhalt dieses Eintrags kann keine anderen Einträge auslösen. Bei neuen Einträgen an. |
| **Von Rekursion ausschließen** | Inhalte anderer Einträge können diesen Eintrag nicht aktivieren; das kann nur der Chat. Standardmäßig aus. |
| **Bis zur Rekursion verzögern** | Dieser Eintrag wird nur durch Inhalte anderer Einträge aktiviert, nie allein durch den Chat. Standardmäßig aus. |
| **Kein Vektor** | Nimmt den Eintrag von der semantischen Suche aus. Siehe [Semantische Suche für Lorebooks](semantic-search.md). |

Die drei Rekursionsschalter wirken sich nur aus, wenn die Lorebook-Einstellung **Rekursiv** an ist. Siehe [Rekursive Suche](token-budgets.md#recursive-scanning). Im klassischen Layout gibt es stattdessen einen Schalter **Rekursion**, standardmäßig aus, der das Gegenteil von **Rekursion verhindern** bewirkt.

Der Abschnitt **Kontextfilter & Quellen für Treffer** beschränkt einen Eintrag auf bestimmte Charaktere, Charakter-Tags oder Generierungsarten. Außerdem kannst du dort weitere Kartenfelder, etwa die Charakterbeschreibung, nach den Schlüsselwörtern des Eintrags durchsuchen lassen. In einem Gruppenchat im Modus **Einzeln** zählt bei jeder Antwort nur der Charakter, der sie schreibt; ein Charakterfilter hält den Eintrag also aus den Antworten anderer Charaktere heraus. Bei einer Antwort im Modus **Zusammengeführt (Erzähler)** zählt jeder Charakter im Chat; der Eintrag bleibt also enthalten, wenn irgendein gefilterter Charakter im Chat ist. Nutz diesen Filter für Geheimnisse, die nur ein Charakter kennt.

## Einstellungen für eine Tatsache wählen

Frag dich, wann die KI die Tatsache sehen soll, und nimm dann diese Tabelle zu Hilfe.

| Die Tatsache | Einrichtung |
| --- | --- |
| Gilt immer | **Constant**. Davon nur wenige. |
| Zählt nur, wenn sie genannt wird | **Normal** mit konkreten Schlüsselwörtern wie `Castle Dracul`, `the castle`, `the fortress`. |
| Ihr Schlüsselwort ist ein Allerweltswort wie `king` oder `home` | **Ganze Wörter** oder **Selective** mit Secondary Keys. |
| Wichtig, aber selten beim Namen genannt | **Normal** mit [semantischer Suche](semantic-search.md) oder breitere Schlüsselwörter. |
| Mehrere Fassungen, die nicht zusammen auftauchen dürfen | Dieselbe **Group**. |
| Eine Regel, die das Modell mitten in der Szene vergisst | **@ Depth** bei etwa 1 bis 4. |

Gewohnheiten, die ein Lorebook schlank halten:

- Nimm konkrete Schlüsselwörter. Ein Schlüsselwort wie `he` oder `the city` trifft fast jede Nachricht und verschwendet Budget.
- Füll **Description** bei jedem Eintrag aus, den der **Knowledge Router** auswählen soll. Er liest die Beschreibung, nicht den Inhalt.
- Bau große Welten als Baum auf. Leg neben einem Eintrag für jedes Mitglied einen Hub-Eintrag für die Gruppe an, etwa einen für das Imperium, der seine Mitglieder aufzählt.
- Lass **Rekursion verhindern** bei Hubs an. Sonst zieht schon der Name der Gruppe den vollständigen Eintrag jedes Mitglieds auf einmal in den Prompt.

Nimm zum Beispiel die Regel, wie sich der Schurke töten lässt – eine Tatsache, die die KI gern vergisst. Stell sie auf **Normal** mit **UND Beliebig**, schalt **Ganze Wörter** ein und setz **Reihenfolge** auf 10. Nimm die Primary Keys `weakness`, `kill`, `destroy`, `stake` und die Secondary Keys `Vlad`, `the count`. Die Secondary Keys halten den Eintrag still, wenn die Party einen Wolf erlegt. **Ganze Wörter** verhindert, dass `stake` in „mistake“ trifft. Der niedrige Wert unter **Reihenfolge** verhindert, dass der Eintrag weggelassen wird, wenn viele Einträge aktiv werden.

Wie ein Lorebook eingerichtet ist (global, verknüpft oder eingebettet), entscheidet darüber, welche Chats es verwenden. Mehr dazu unter [Lorebooks – Überblick](overview.md) und [Lorebooks mit Charakteren und Personas verknüpfen](linking-to-characters.md).

## Makros im Eintragsinhalt

**Content** wird vor dem Senden wie jeder andere Prompt-Text ausgewertet. Nützliche Makros:

- `{{char}}` und `{{user}}` liefern die Namen, damit ein geteilter Eintrag in jedem Chat gut klingt.
- `{{roll:1d6}}` wirft einen Würfel. `{{setvar::mood::angry}}` speichert einen Wert für diesen Chat, und `{{getvar::mood}}` liest ihn wieder aus.
- `{{random::a::b::c}}` wählt eine Option aus. Ergänze Gewichte, wie in `{{random::common@3::rare@1}}`. Zusammen mit einer niedrigen **Wahrscheinlichkeit** kannst du so eine ganze Zufallsbegegnungstabelle in einem einzigen Eintrag unterbringen.
- `{{include::Entry name}}` fügt den Text eines anderen Eintrags aus demselben Lorebook ein, selbst eines ausgeschalteten. Siehe [Makro zum Einbinden von Lorebook-Einträgen](../prompts/macros.md#lorebook-include-macro).
- `{{// note}}` ist ein Kommentar. Er wird entfernt, bevor die KI ihn sieht und bevor die Rekursion den Text durchsucht; er kann also nie etwas auslösen.

Die vollständige Liste steht unter [Prompt-Makros](../prompts/macros.md).

Ist **Rekursiv** in den **Lorebook-Einstellungen** an, durchsucht Marinara den ausgewerteten Inhalt aktivierter Einträge erneut, bei denen **Rekursion verhindern** aus ist. Text, den ein Makro erzeugt, kann weitere Einträge auslösen.

## Viele Einträge auf einmal bearbeiten

1. Klick auf dem Tab **Einträge** auf **Auswählen**. Ein Hinweis zeigt, dass du im Stapelbearbeitungsmodus bist.
2. Markiere die gewünschten Einträge oder klick auf **Alle auswählen**, um jeden Eintrag auszuwählen, der zur aktuellen Suche passt. Halte <kbd>Shift</kbd> gedrückt und klick auf einen Eintrag, um einen Bereich auszuwählen.
3. Nimm eine Änderung vor. Änderst du einen ausgewählten Eintrag, gilt die Änderung für alle ausgewählten Einträge. Namen, Beschreibungen, Schlüssel und Inhalte bleiben für jeden Eintrag eigen.
4. Oder nutze das Panel **N Einträge gesammelt bearbeiten**:
   - **Status**: **Aktivieren**, **Deaktivieren**, **Konstant an** oder **Konstant aus**.
   - **Ordner**: Wähle einen Ordner oder **Kein Ordner (oberste Ebene)** und klick dann auf **Verschieben**.
   - **Schlüssel**: Wähle **Primäre Schlüssel** oder **Sekundäre Schlüssel**, gib durch Kommas getrennte Schlüssel ein und klick dann auf **Hinzufügen** oder **Entfernen**.
   - **Reihenfolge, Tiefe**: **Reihenfolge festlegen** und **Tiefe festlegen**.
   - **Wahrscheinlichkeit**: ein neuer Wert oder leer für immer.
5. Um die ausgewählten Einträge in ein anderes Lorebook zu kopieren oder zu verschieben, klick auf **Kopieren** oder **Verschieben** und wähle das **Ziel-Lorebook**. **Löschen** entfernt sie nach deiner Bestätigung.
6. Klick auf **Fertig**, um die Stapelbearbeitung zu verlassen.

## Einem Eintrag Referenzbilder hinzufügen

Ein Eintrag kann bis zu vier **Referenzbilder** enthalten, etwa eine Karte oder ein Porträt. Wenn der Eintrag aktiviert wird, kann Marinara sie mit dem Prompt senden, sofern das Modell Bilder annimmt und in der Anfrage Platz ist. Werden die Bilder weggelassen, bleibt der Eintragstext trotzdem erhalten.

1. Öffne das Panel des Eintrags.
2. Klick unter **Referenzbilder** auf **Bild hinzufügen** und wähle eine PNG-, JPEG- oder WebP-Datei mit höchstens 5 MB.

Nimmt das Modell keine Bilder an oder enthält die Anfrage schon zu viele, überspringt Marinara die Bilder und zeigt einen Hinweis. Der Eintragstext und die Bildunterschriften werden trotzdem gesendet.

## Ein Lorebook auf Probleme prüfen

Das Panel **Lorebook prüfen** oben auf dem Tab **Einträge** listet Einträge auf, die möglicherweise nicht wie erwartet funktionieren, zum Beispiel:

- ein Eintrag ohne Schlüssel, der nicht **Konstant** ist, oder ein Eintrag mit leerem Inhalt
- ein sehr kurzer Schlüssel oder ein häufiges Wort, das zu oft auslösen könnte
- ein Schlüssel, den auch ein anderer Eintrag verwendet, oder Inhalt, den ein anderer Eintrag wiederholt
- ein ungültiger oder sehr langsamer **Regex**-Schlüssel, der als einfacher Text abgeglichen wird
- ein Eintrag über dem Token-Limit oder ein ausgeschalteter Eintrag

Filtere die Liste nach **Fehler**, **Warnungen** oder **Hinweise** und klick auf **Zum Eintrag**, um einen Eintrag zu öffnen. Wenn alles in Ordnung ist, zeigt das Panel das an.

## Das Werkzeug Keyword test

Das Panel **Schlüsselworttest** prüft deine Schlüsselwörter ohne einen Chat. Klick am Computer oben in der linken Spalte unter **Lorebook** auf **Schlüsselworttest**; das Panel öffnet sich rechts. Öffne auf einem Handy oder hochkant gehaltenen Tablet oben im Lorebook **⋯** und wähl **Schlüsselworttest**; er öffnet sich als eigene Seite. Im klassischen Layout steht er oben im Tab **Einträge**.

1. Klapp **Keyword test** auf.
2. Füg einen Beispielabsatz oder ein paar Nachrichten in das Feld ein.
3. Um so zu testen wie bei einer echten Antwort, wähl **Eingefügter Text** oder **Aktueller Chat** und klick auf **Scanner starten**. Er listet auf, welche Einträge aktiviert würden und warum, sowie welche zwar passten, aber zurückgehalten wurden.

Einträge, die treffen würden, bekommen einen grünen Akzent und den Chip **Would activate**. **Constant**-Einträge bekommen den Chip **Always active**. Eine Zählzeile zeigt, wie viele eingeschaltete Einträge aktiv würden. Der Schalter **Include other lorebooks** (andere Lorebooks einbeziehen) prüft zusätzlich die eingeschalteten Einträge in deinen anderen Lorebooks.

Der Test ignoriert Timing, Wahrscheinlichkeit, Charakter- und Persona-Filter sowie den Abgleich nach Bedeutung; ein echter Chat kann also trotzdem abweichen.

<a id="entry-folders"></a>

## Eintrags-Ordner

Ordner gruppieren Einträge innerhalb eines Lorebooks. Mit den Bibliotheks-Ordnern im Panel **Lorebooks** haben sie nichts zu tun.

- Klick über der Eintragsliste auf **Neuer Ordner** (das Ordnersymbol) und benenn den Ordner direkt an Ort und Stelle um.
- Zieh einen Eintrag auf einen Ordner, oder nutz die Auswahl **Folder** (Ordner) im Eintrag – das klappt auch per Tippen.
- Zieh einen Ordner auf einen anderen, um ihn zu verschachteln, oder auf den oberen Streifen, um die Verschachtelung aufzuheben.
- Jeder Ordner hat einen Schalter zum Aktivieren (Tooltip „Folder enabled“). Ist er aus, wird kein Eintrag darin mehr aktiv.
- **Clone folder** (Ordner klonen) kopiert den Ordner samt allen Einträgen und Unterordnern.
- **Ordner löschen** entfernt nur den Ordner. Sein Inhalt wird auf die oberste Ebene verschoben.

Als Gruppen erscheinen Ordner nur, wenn die Liste nach **Prompt-Reihenfolge** (dem Standard) sortiert ist und keine Suche aktiv ist. Sonst siehst du eine flache Liste und den Hinweis **Ordneransicht pausiert (Suche leeren und nach Reihenfolge sortieren)**.

## Fehlerbehebung

| Symptom | Lösung |
| --- | --- |
| Ein Eintrag löst nie aus. | Gib ihm Schlüsselwörter oder stell ihn auf **Constant**. Prüf, ob das Lorebook eingeschaltet und im Chat aktiv ist. |
| Ein Schlüsselwort hat funktioniert und dann nicht mehr. | Marinara durchsucht nur die letzten paar Nachrichten (**Scan-Tiefe**, Standard 2). Erhöh **Scan-Tiefe**, ergänze **Haftend** oder stell den Eintrag auf **Konstant**. |
| Ein Eintrag löst in den falschen Szenen aus. | Nutz **Ganze Wörter**, Secondary Keys mit **Selective** oder einen Charakterfilter. |
| Wichtiges Weltwissen fällt weg. | Gib ihm einen niedrigeren **Order**-Wert oder erhöh das **Token-Budget**. **Aktiver Kontext** in **Chat-Einstellungen** zeigt, was übersprungen wurde und warum. Siehe [Token-Budgets und Rekursion bei Lorebooks](token-budgets.md). |
| Die KI ignoriert einen Eintrag. | Prüf in **Aktiver Kontext**, ob er aktiviert wurde. Eine Tatsache weit weg von der neuesten Nachricht hat weniger Einfluss als eine, die mit **@ Tiefe** nahe an ihr steht. |

## Verwandte Anleitungen

- [Lorebooks – Überblick](overview.md)
- [Decision-Modelle](../connections/decision-models.md)
- [Token-Budgets und Rekursion bei Lorebooks](token-budgets.md)
- [Semantische Suche für Lorebooks](semantic-search.md)
- [Wissensquellen: die Agenten Knowledge Retrieval und Knowledge Router](../agents/knowledge-sources.md)
