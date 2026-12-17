# Gruppenchats und Gruppen-Conversations

Ein Gruppenchat ist jeder Conversation- oder Roleplay-Chat mit zwei oder mehr Charakteren. In dieser Anleitung erfährst du, wie du einen anlegst, seine Mitglieder verwaltest und festlegst, wer spricht. Der Game Mode hat ein eigenes Party-System und wird hier nicht behandelt.

Eine eigene Schaltfläche „Gruppenchat“ gibt es nicht. Ein Chat wird zum Gruppenchat, sobald du einen zweiten Charakter hinzufügst. Ein Gruppenchat ist weder ein **Folder** (Ordner, eine gespeicherte Charakterliste, die du wiederverwenden kannst) noch eine **Chat Branch** (Chat-Verzweigung, eine alternative Fassung eines Chats).

## Einen Gruppenchat anlegen

1. Starte einen neuen Chat im gewünschten Modus: über **Conversation** oder **Roleplay** auf der Startseite oder über **Neu** in der Liste **Chats**.
2. Die Einrichtungsseite öffnet sich. Öffne unter **Wer** das Charakterfeld (**Chatpartner** in Conversation, **Charaktere** in Roleplay), such einen Charakter und klick ihn an, um ihn hinzuzufügen.
3. Füg einen zweiten Charakter auf dieselbe Weise hinzu und klick dann auf **Fertig**.
4. Klick auf **Start**, um den Chat zu öffnen.

Die Beschriftung über der Auswahl ändert sich. In Conversation steht dort **Group Chat** mit der Mitgliederzahl. In Roleplay steht dort **Characters** mit der Anzahl. Benennst du den Chat nicht um, benennt Marinara ihn nach den Charakteren, zum Beispiel „Alice, Bob, Carol“.

Eine feste Obergrenze für Charaktere gibt es nicht. Mehr Charaktere bedeuten einen längeren Prompt und höhere Kosten pro Antwort. Nimm deshalb nur die Charaktere auf, die die Szene braucht.

Um einen ganzen Ordner auf einmal hinzuzufügen, öffne im selben Schritt **Add from Folder** (aus Ordner hinzufügen), wähl einen Ordner und klick auf **Add** (Hinzufügen). Charaktere, die schon im Chat sind, werden übersprungen. Das Bedienelement erscheint nur, wenn du mindestens einen Ordner hast. Siehe [Die Charakter-Bibliothek organisieren](../characters/library-organization.md). Die Zeile **Zufälligen Charakter hinzufügen** fügt einen zufälligen Charakter hinzu, der noch nicht im Chat ist.

## Mitglieder verwalten

Öffne **Chat-Einstellungen** und such den Abschnitt **Characters**. Im Game Mode gibt es ihn nicht. Jede Mitgliederzeile hat einen Avatar, einen Namen, einen Ziehpunkt, ein Augensymbol und ein Papierkorbsymbol.

| Vorhaben | So geht's |
| --- | --- |
| Einen Charakter hinzufügen | Klick auf **Charakter hinzufügen** und such ihn. |
| Einen Ordner hinzufügen | Klick auf **Charakter hinzufügen** und dann in der Ordnerzeile auf **Add all** (alle hinzufügen). |
| Mehrere auf einmal ändern | Klick auf **Charakter hinzufügen**. Die Mitglieder des Chats sind schon angehakt. Klick auf einen Namen, um ihn hinzuzufügen oder zu entfernen. |
| Die vollständige Karte eines Mitglieds öffnen | Klick auf den Namen des Mitglieds (**Open character card**). **Chat-Einstellungen** schließen sich, und die Karte öffnet sich. |
| Einen Charakter entfernen | Klick auf das Papierkorbsymbol (**Remove from chat**). |
| Umsortieren | Zieh den Ziehpunkt (**Drag to reorder**). Bei der Reihenfolge **Sequential** antworten die Charaktere in dieser Reihenfolge. |
| Vorübergehend ausschalten | Klick auf das Auge (**Disable in chat**). Ein erneuter Klick schaltet ihn wieder ein (**Enable in chat**). |

Ein deaktivierter Charakter bleibt in der Liste, wird aber bei jeder Antwort ausgelassen. Seine Karte wird nicht an das Modell gesendet, und er kann nicht als Sprecher gewählt werden. Deaktivierst du alle Charaktere, behandelt Marinara alle als aktiv, damit eine Antwort nie leer bleibt. Das wird pro Chat gespeichert und ändert an keiner anderen Stelle etwas. In einer Roleplay-Gruppe im Modus Merged kann [Automate active characters](#automate-active-characters-merged-only) (aktive Charaktere automatisieren) das für dich übernehmen.

## Festlegen, wer spricht

Öffne **Chat-Einstellungen → Gruppenchat**. Der Abschnitt erscheint nur, wenn der Chat zwei oder mehr Charaktere hat. Beide Modi nutzen denselben Schalter **Mode** (Modus).

- Eine Antwort spricht für alle Charaktere. In Roleplay heißt das **Merged (Narrator)**, in Conversation **Grouped**. Das ist der Standard. In Roleplay ist der Erzähler eine Erzählstimme, die die Szene beschreibt, und er ist Teil derselben Antwort.
- **Individual** gibt jedem Charakter eine eigene Antwort.

Ein Wechsel des Modus betrifft nur die danach geschriebenen Antworten. Eine als **Erzähler** geschriebene Antwort behält diese Beschriftung und ihre Avatare, und die Antwort eines einzelnen Charakters behält dessen Namen. Dasselbe gilt, wenn du einem Einzelchat einen Charakter hinzufügst: Die bisherigen Antworten behalten den Namen ihres Charakters, und eine mit **Begrüßung wählen** hinzugefügte Begrüßung wird diesem Charakter zugeordnet.

In Conversation zeigt der Wechsel zu **Individual** eine Warnung: **Individual replies can use many tokens**. Jeder antwortende Charakter nutzt eine eigene Modellanfrage, und große Gruppen mit autonomen Nachrichten verbrauchen schnell Tokens.

### Automate active characters (Roleplay, nur bei Merged)

Diese Einstellung schaltet in einer großen Besetzung Charaktere für dich ein und aus. Siehe [Automate active characters](#automate-active-characters-merged-only) am Ende dieser Anleitung.

### Dialoge einfärben (Roleplay, nur bei Merged)

**Dialoge einfärben** ist standardmäßig aus. Ist die Option an, erscheinen die Zeilen jedes Charakters in dessen eigenen Farben aus dem Tab **Colors** (Farben) im Charakter-Editor. In einer Conversation-Gruppe werden die Zeilen automatisch nach Sprecher eingefärbt, und es gibt keinen Schalter.

### Antwortreihenfolge (nur bei Individual)

Steht **Mode** auf **Individual**, erscheint **Antwortreihenfolge**. **Sequential** ist der Standard.

| Reihenfolge | Was passiert |
| --- | --- |
| **Sequential** | Die Charaktere antworten nacheinander, in der Reihenfolge der Liste **Characters**. In Conversation werden Charaktere übersprungen, die offline sind. |
| **Smart** | Ein kurzer, verborgener Modellaufruf wählt, wer als Nächstes antwortet, meist ein einzelner Charakter. Eine Erwähnung wie `@Alice` in deiner Nachricht hat Vorrang. In Conversation berücksichtigt er das Gespräch, den Zeitplanstatus und die Gesprächigkeit. |
| **Manual** | Niemand antwortet von selbst. In Roleplay nutzt du die Auswahl **Trigger Response** (Antwort auslösen). In Conversation erwähnst du einen oder mehrere Charaktere per `@mention` oder nutzt die Auswahl. |

Bei der Reihenfolge **Smart** kann das Modell mehrere Charaktere in eine Warteschlange stellen. Nur der erste antwortet sofort. Nutze die Auswahl **Trigger Response** oder schick eine leere Nachricht, um den nächsten Charakter aus der Warteschlange antworten zu lassen.

Hast du ein [Decision-Modell](../connections/decision-models.md) gewählt, kannst du darunter **Also use it to pick who speaks in Smart response order** (auch die Sprecherwahl bei Smart-Reihenfolge übernehmen) einschalten. Die Smart-Reihenfolge fragt dann für jeden Kandidaten eine Ja-oder-Nein-Bewertung ab.

- Die Fragen teilen sich die letzten fünf Nachrichten und eine Liste mit Name, Status, Aktivität, Gesprächigkeit und einem kurzen Auszug aus der Persönlichkeit jedes Kandidaten. Ein gehosteter Dienst erhält diese Liste ebenfalls. Siehe [Was das Modell sieht](../connections/decision-models.md#what-the-model-sees).
- Geschwindigkeit und Kosten hängen vom Modell und der Zahl der Kandidaten ab.
- In Roleplay wählt Marinara den wahrscheinlichsten Sprecher. In Conversation antworten alle mit einem Anlass, die wahrscheinlichsten zuerst. Wer gerade gesprochen hat, wartet, wenn jemand anderes einen Grund zum Antworten hat.
- Liefert das Decision-Modell keine Antwort, macht die Smart-Reihenfolge ihren gewöhnlichen Modellaufruf.

In Roleplay im Modus **Individual** mit der Reihenfolge **Smart** oder **Manual** ist die erste Option der Auswahl **Smart**, markiert mit einem Personengruppen-Symbol. Damit wählt das Modell den nächsten Sprecher für diese eine Antwort. Deine gespeicherte Reihenfolge bleibt unverändert.

### Eine Antwort von Hand auslösen

Mit der Auswahl **Antwort auslösen** wählst du einen Sprecher. Am Computer und am Telefon ist das eine Schaltfläche neben **Senden** mit der Beschriftung **Antwort eines Charakters auslösen**. Um einen Sprecher im Text zu nennen, tipp `@` und den Namen des Charakters. Eine Vorschlagsliste erscheint.

### Weitere Einstellungen für Individual

- **Zug zum Prompt hinzufügen** ist standardmäßig an. Der Schalter ergänzt eine kurze Anweisung, die nennt, welcher Charakter antworten soll.
- **Namenspräfix im Verlauf** (nur Roleplay) ist standardmäßig aus. Der Schalter ändert, wie vergangene Nachrichten mit Sprechernamen versehen werden. Lass ihn aus, solange kein Charakter immer wieder durcheinanderbringt, wer was gesagt hat.
- **Öffentliche Zusammenfassungen der anderen** (nur Roleplay) ist standardmäßig aus. Jeder Charakter erhält nur seine eigene Charakterkarte und kennt die anderen deshalb nur aus dem Chat. Schalte dies ein, um bei jedem Charakterzug den Text aus **Öffentliche Zusammenfassung** der anderen aktiven Charaktere hinzuzufügen: das, was jeder in der Szene über sie wissen könnte, ohne ihre Geheimnisse. Charaktere mit leerer öffentlicher Zusammenfassung und inaktive Charaktere werden ausgelassen. Die Zusammenfassungen stehen direkt nach der ersten Systemnachricht, außer dein Preset hat einen Marker **Öffentliche Zusammenfassungen der anderen**. Dann stehen sie an dessen Position. Wie du das Feld ausfüllst, steht unter [Tab „Card“](../characters/creating-and-editing-characters.md#card). Mehr zum Marker steht unter [Prompt-Presets](../prompts/presets.md).

In Roleplay im Modus Individual sendet jeder Charakterzug nur die eigene Charakterkarte, einschließlich Beispieldialog, Tiefen-Prompt und Anweisungen nach dem Verlauf. Die für diesen Charakter geltenden Lorebook-Einträge, die Autorennotiz und die Preset-Abschnitte bleiben vollständig erhalten, auch wenn sie einen anderen Charakter beschreiben. Nutze sie also für das, was jeder Charakter wissen soll. Damit die Charaktere die Karte eines anderen Mitglieds erhalten, füge dessen Karten-ID-Makro in einen Preset-Abschnitt ein. Dafür braucht der Chat ein Prompt-Preset. Siehe [Eine andere Karte über ihre ID referenzieren](../prompts/macros.md#reference-another-card-by-its-id).

In Conversation im Modus Individual lässt jeder Zug außerdem Text weg, der als Text eines anderen Charakters gekennzeichnet ist, etwa einen Lorebook-Eintrag in `<Bob>`-Tags, sowie Kopien des Kartentextes eines anderen Charakters.

### Szenario überschreiben (Roleplay)

**Szenario überschreiben** gibt der ganzen Gruppe ein gemeinsames Szenario. Text im Feld ersetzt im Prompt das eigene Szenario jedes Charakters. Ein leeres Feld lässt jedes Szenario, wie es ist. Einen Schalter gibt es nicht. Um in einem größeren Fenster zu bearbeiten, klick auf das Symbol zum Aufklappen (**Expand editor**, mit dem Titel **Gruppen-Szenario überschreiben**). Dieser Text bleibt bei einem einzelnen Chat und wird nicht in Chat-Setups übernommen.

### Austausch zwischen Charakteren (Conversation)

Schalte **Austausch zwischen Charakteren** unter **Chat-Einstellungen → Autonome Nachrichten** ein, damit die Charaktere miteinander reden und nicht nur mit dir. Die Option ist standardmäßig aus und erscheint nur in einem Gruppenchat. Sie funktioniert mit und ohne Charakter-Zeitpläne.

- **Nach deiner Nachricht.** In einem Chat im Modus **Einzeln** antwortet ein weiterer Charakter nach einer kurzen Pause auf den letzten, sobald die Charaktere dir geantwortet haben. Je gesprächiger ein Charakter ist, desto wahrscheinlicher antwortet er. Bis zu zwei weitere Antworten können folgen, jeweils abhängig von der Gesprächigkeit des antwortenden Charakters. Eine neue Nachricht von dir oder **Stopp** beendet den Austausch. Das funktioniert mit ein- oder ausgeschalteten **Autonomen Nachrichten**, läuft nur im geöffneten Chat und zählt nicht zum täglichen Nachrichtenlimit. In einem Chat im Modus **Gruppiert** reden die Charaktere bereits innerhalb einer gemeinsamen Antwort miteinander.
- **Von selbst.** Nur wenn auch **Autonome Nachrichten** eingeschaltet ist. War der Chat so lange ruhig, wie ein Charakter bis zu seiner nächsten Meldung wartet, kann dieser ein Gespräch mit den anderen beginnen. Gesprächigere Charaktere beginnen häufiger. Wer offline, beschäftigt, in der Gruppe pausiert oder in einer Szene ist, nimmt nicht teil. Die Charaktere beginnen erst, nachdem du einmal im Chat geschrieben hast.
- **Wie es klingt.** In einem Chat im Modus **Gruppiert** sprechen der beginnende Charakter und die anderen in einer Antwort. Im Modus **Einzeln** antworten die anderen nacheinander, bis zu drei Antworten pro Austausch. Nach einer Meldung können die anderen auf dieselbe Weise darauf antworten.
- **Wann es pausiert.** Nach zwei Wortwechseln, die du nicht gesehen hast, warten die Charaktere, bis du den Chat öffnest. Nach sechs Wortwechseln seit deiner letzten Nachricht warten sie, bis du etwas schreibst, unabhängig davon, ob du sie gelesen hast. Jeder Austausch ohne Antwort von dir verlängert außerdem die Wartezeit bis zum nächsten etwas.
- **Grenzen.** Von selbst beginnende Wortwechsel und Antworten auf eine Meldung teilen sich das tägliche Nachrichtenlimit der autonomen Nachrichten. In einer Gruppe im Modus **Einzeln** verbrauchen Wortwechsel und Antworten auf eine `@mention` nie die letzte Meldung, die der Gruppe an einem Tag zusteht.
- **Wo es läuft.** Von selbst beginnende Wortwechsel laufen, solange Marinara geöffnet ist, in diesem Chat oder im Hintergrund, und auf dem Server, wenn kein Browser Marinara geöffnet hat.
- **Mit verknüpftem Roleplay.** Folgt der Chat der Zeit seines Roleplays, beginnen die Charaktere keinen Austausch, während du dieses Roleplay spielst.

## Einstellungen und Standardwerte

| Einstellung | Wo | Standard |
| --- | --- | --- |
| **Mode** | Abschnitt Gruppenchat | **Merged (Narrator)** in Roleplay, **Grouped** in Conversation |
| **Dialoge einfärben** | Roleplay, Merged | Aus |
| **Automate active characters** | Roleplay, Merged | Aus |
| **Antwortreihenfolge** | Individual | Sequential |
| **Zug zum Prompt hinzufügen** | Individual | An |
| **Namenspräfix im Verlauf** | Roleplay, Individual | Aus |
| **Öffentliche Zusammenfassungen der anderen** | Roleplay, Individual | Aus |
| **Szenario überschreiben** | Roleplay | Leer |
| **Austausch zwischen Charakteren** | Conversation, Autonome Nachrichten | Aus |

Chat-Setups speichern diese Einstellungen, außer **Szenario überschreiben** und den Anheftungen der Automatik. Siehe [Chat-Setups](settings-profiles.md).

## Referenz

### Automate active characters (nur bei Merged)

Im Modus Merged steckt die Karte jedes aktiven Charakters bei jeder Antwort im Prompt. In Roleplay kann **Automate active characters** Karten für dich ein- und ausschalten, damit eine große Besetzung den Kontext nicht füllt. Die Einstellung hat drei Optionen und ist standardmäßig **Off**.

| Option | Was sie macht |
| --- | --- |
| **Off** | Du wählst mit den Augen-Schaltern, wer aktiv ist. |
| **Decision model** (Entscheidungsmodell) | Vor jeder Antwort beantwortet dein [Decision-Modell](../connections/decision-models.md) pro Charakter eine Ja-oder-Nein-Frage: Ist dieser Charakter in der Szene, die die Antwort fortsetzt, oder betritt er sie? Ein Charakter, der nur erwähnt wird oder an den nur jemand zurückdenkt, bleibt aus. |
| **Character Tracker** | Die anwesenden Charaktere aus der letzten Antwort laut [Character Tracker](../agents/built-in-agents.md#character-tracker) bestimmen, wer aktiv ist. Das braucht keinen zusätzlichen Modellaufruf, läuft aber eine Runde hinterher: Ein Charakter, der jetzt hereinkommt, wird erst für die nächste Antwort eingeschaltet. |

Ein Hinweis unter der Einstellung sagt dir, wenn etwas fehlt: kein Decision-Modell gewählt, der Character Tracker in diesem Chat aus oder ein Tracker, der manuell läuft und die Liste erst ändert, nachdem du ihn ausgeführt hast.

- **Anheftungen.** Solange die Automatik an ist, zeigt jede Charakterzeile links neben dem Auge eine Stecknadel. Klick darauf, um den Charakter so anzuheften, wie er gerade ist, an oder aus; die Automatik lässt ihn dann in Ruhe. Schaltest du ein Auge von Hand um, wird dieser Charakter ebenfalls angeheftet. Klick erneut auf eine Stecknadel, um die Anheftung zu lösen. Schaltest du die Automatik auf **Off**, werden alle Anheftungen gelöscht.
- **Der Erzähler bleibt aktiv.** Der ernannte Narrator (Erzähler) wird nie ausgeschaltet.
- **Ohne Antwort bleibt die Liste.** Liefert das Modell im Modus **Decision model** keine Antwort, wird die letzte Szene des Character Trackers verwendet, sofern es eine gibt. Das gilt auch für ein Modell, das zuerst nachdenkt, außer **Also gate agents that run before the reply** (auch Agenten vor der Antwort prüfen) ist eingeschaltet, und für eine Besetzung, die zu groß für die Eingabe des Decision-Modells ist. Kommt von keinem der beiden eine Antwort, bleibt die Liste, wie sie ist.
- **Niemand aktiv wird ignoriert.** Ein Ergebnis, das alle ausschalten würde, wird nicht übernommen.
- **Ein Character-Activity-Agent hat Vorrang.** Hat ein Chat einen eigenen Agenten mit dem Ergebnistyp **Charakteraktivität**, bleibt dieser Agent zuständig.

Der Character Tracker schreibt für jeden Charakter einen eigenen Namen. Marinara ordnet ihn einer Karte zu, zuerst über die ID der Karte, dann über den Namen und dann über die **Other names** (Weitere Namen) im Abschnitt **Details** der Karte. Eine Tracker-Liste, die keinen der Charaktere des Chats nennt, lässt die aktuelle Liste unverändert. Die Automatik läuft vor jeder Antwort, jedem Swipe und jedem Neugenerieren und überspringt **Continue** und Impersonation. Die Einstellung wird in Chat-Setups gespeichert. Anheftungen bleiben bei dem einen Chat.
