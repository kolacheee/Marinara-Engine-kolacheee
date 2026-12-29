# Roleplay-Befehle

In dieser Anleitung erfährst du, wie Charaktere in einem Roleplay-Chat selbstständig Aktionen ausführen können. Dazu schreiben sie kurze Befehle in eckigen Klammern in ihre Antwort, etwa `[illustrate: ...]`. Marinara liest den Befehl, führt die Aktion aus und blendet den Klammertext aus der Nachricht aus. So können Charaktere von sich aus ein Bild zeigen, einen Ton abspielen, ein Geheimnis bewahren, verbergen, wer jemand ist, oder einen Kampf beginnen. Alle Befehle sind optional und anfangs ausgeschaltet.

<a id="turn-on-a-command"></a>

## Einen Befehl einschalten

1. Öffne **Chat-Einstellungen → Agenten** und klapp **Commands** (Befehle) auf.
2. Schalte oben den Schalter **Commands** ein. Jeder Befehl darin ist anfangs aus.
3. Schalte die Befehle ein, die du willst. Ein ausgegrauter Befehl zeigt an, was ihm noch fehlt.

- **Illustrations** (Illustrationen), **Video clips** (Videoclips): Füg diesem Chat den Agenten Illustrator hinzu.
- **Combat** (Kampf): Füg diesem Chat den Agenten Combat hinzu.
- **Soundtrack**: Füg den Agenten Music DJ hinzu und schalte Agenten ein.
- **Flüstern**: Nutze einen Einzelchat oder einen Gruppenchat mit der Generierung **Individual** (einzeln).
- **Sound-Cues**: Zum Abspielen von Sounds aus den Spielressourcen brauchst du nichts weiter. Um neue Sounds zu generieren, wähle eine Verbindung für Musik & Soundeffekte, bei der Soundeffekte an sind.
- **Gallery Pictures**: Bilder mit einer Beschreibung in der Galerie jedes Charakters. Bis zu 20 der neuesten werden angeboten, ohne Emojis und Sticker. Siehe [Bilder beschreiben](../characters/galleries.md#describe-pictures).
- **Dokumente**, **HTML-Artefakte**, **Masks** (Masken), **Persönliche Notizen**, **Merkzettel**, **Würfe**, **Direktnachrichten**, **Unterbrechungen**: Du brauchst nichts weiter.

Bei **Würfe**, **Kampf**, **Dokumente**, **Flüstern** und **Masks** wählst du außerdem, wer sie nutzen darf: **Alle** Charaktere oder nur der **Erzähler**. Der Erzähler ist der Charakter, den du unter **Erzähler-Charakter** auswählst. Der Erzähler kann reine Erzählerbefehle nutzen und die Notizen, Merkzettel, das Geflüster und die Masken aller lesen.

Wenn es nicht funktioniert hat: Einem ausgegrauten Befehl fehlt sein Agent oder die passende Chat-Art. Lies die Zeile unter seinem Schalter.

<a id="illustrations"></a>

## Illustrationen

Bevor du anfängst: Füg dem Chat den Agenten Illustrator hinzu und schalte **Illustrations** ein.

Ein Charakter kann mit `[illustrate: subject="..." characters="..."]` ein Bild anfordern. Das Bild verwendet die Illustrator-Einstellungen des Chats und erscheint unter der Nachricht.

Schalte **Render in-line** (in der Nachricht anzeigen) ein, damit jedes Bild innerhalb der Nachricht erscheint, an der Stelle, an der der Charakter den Befehl geschrieben hat. Wähl ein Bild aus, um seinen Prompt zu sehen, oder entferne es mit **X**. Die Einstellung gilt nur für neue Bilder. Bilder, die der Agent Illustrator von sich aus erstellt, und das Visual-Novel-Layout ändern sich nicht.

Du kannst eine Illustration auch selbst mit `/illustrate` erstellen. In Roleplay braucht das den Agenten Illustrator.

## Sound-Cues

Schalte **Sound-Cues** ein, damit ein Charakter mit `[sound: description="..."]` einen kurzen Ton abspielen kann. Marinara sucht zuerst in den [Spielressourcen](../game/game-assets.md) nach einem passenden Soundeffekt: unter den mitgelieferten Tönen, deinen Uploads und früher generierten Tönen. Die Suche funktioniert wie in Game Mode anhand der Wörter in Ordner- und Dateinamen sowie nach Bedeutung, wenn [Ressourcen nach Bedeutung finden](../game/game-assets.md#match-assets-by-meaning) eingeschaltet ist.

**Soundquelle** legt fest, was passiert, wenn kein Ton passt:

| Option | Wenn kein Soundeffekt passt |
| --- | --- |
| **Bibliothek, dann generieren** (Standard) | Marinara generiert mit der **Verbindung für Soundeffekte** einen neuen Sound und speichert ihn in den Spielressourcen, wo spätere Sound-Cues ihn finden können. |
| **Nur Bibliothek** | Es wird kein Sound abgespielt. Marinara generiert nichts, du brauchst also keine Verbindung. |

Wenn es nicht funktioniert hat: Lade bei **Nur Bibliothek** einen Sound hoch, dessen Dateiname beschreibt, was er ist, oder schalte **Ressourcen nach Bedeutung finden** ein.

<a id="artifacts-on-demand"></a>

## Artefakte auf Wunsch

Schalte **HTML Artifacts** ein, damit der Erzähler ein einzelnes Objekt aus der Spielwelt erstellen kann, etwa eine Seite aus einem Zauberbuch, ein Schild, eine Skizze auf einem Brief oder eine Terminalausgabe. Der Befehl lautet `[html: prompt="..."]`. Er braucht keinen Agenten. Du kannst auch selbst ein Artefakt mit `/html <what you want>` anfordern.

Das Artefakt erscheint, sobald die Antwort fertig ist, an der Stelle, an der der Erzähler den Befehl platziert hat. Im Visual-Novel-Layout siehst du nur eine Markierung. Eine Antwort kann höchstens 3 Artefakte erstellen, und jedes ist eine eigene Anfrage an das Modell. Die Anfrage nutzt die Verbindung des Agenten **Immersive HTML**, falls er eine hat, sonst deine Standardverbindung für Agenten, sonst die Verbindung des Chats. Wie viele gleichzeitig laufen, legt die Einstellung **Parallel requests** (parallele Anfragen) dieser Verbindung im Verbindungseditor fest. Für eine schlicht gestaltete Seite sind die eingebauten Arten unter **Documents** kostenlos und sofort verfügbar.

Der Erzähler sieht das HTML des Artefakts nicht. In späteren Runden sieht der Erzähler eine kurze Textfassung: den lesbaren Text des Artefakts und eine Zeile zu seinem Aussehen. Öffne den Marker „hat den Befehl html verwendet“ unter der Nachricht, um diesen Text zu lesen oder zu bearbeiten oder das Artefakt zu löschen. Das entfernt es auch aus dem Gedächtnis des Erzählers. Schlägt das Erstellen des Artefakts fehl, nennt der Marker den Grund.

<a id="let-characters-start-a-fight"></a>

## Charaktere einen Kampf beginnen lassen

Bevor du loslegst: Installier **Combat** über **Bibliothek → Agenten**, füg diesem Chat den Agenten **Combat** hinzu und schalte den Befehl **Kampf** ein.

Ein Charakter kann dann mit `[combat]` einen Kampf beginnen, wenn die Szene in einen Kampf übergeht. Der Agent Combat beginnt dann, eine Begegnung anhand der aktuellen Szene zu verfolgen. Bei eingeschaltetem Befehl läuft der Agent Combat nicht nach jeder Antwort. Er läuft nur nach einem `[combat]`-Befehl oder während einer bereits laufenden Begegnung.

Wähle unter **Wer einen Kampf beginnen kann**: **Alle** Charaktere oder nur der **Erzähler**. Mit **Begegnung** kannst du weiterhin selbst einen Kampf beginnen. Siehe [Kampfbegegnungen (Roleplay)](combat-encounters.md).

<a id="whispers-and-secrets"></a>

## Geflüster und Geheimnisse

Schalte **Flüstern** für private Bemerkungen, Geheimnisse und Visionen innerhalb einer Antwort ein. Der Befehl lautet `[whisper: character="name" text="the secret"]`. Nenne genau einen Charakter im Chat oder deine Persona. Nur dieser Charakter, der Erzähler und der Absender bekommen den Text in ihren Prompts. Der Absender ist der flüsternde Charakter oder deine Persona, wenn du die Funktion zum Schreiben als Persona nutzt. Marinara ignoriert Geflüster mit einem unbekannten oder mehrdeutigen Namen, damit das Geheimnis nicht nach außen dringt.

- **Reveal a secret** (Geheimnis aufdecken) zeigt eine Flüsternachricht auf deinem Bildschirm. Das ändert nur, was du siehst, nicht, was Charaktere wissen. Flüsternachrichten an deine Persona sind sofort sichtbar.
- Liest eine Stimme die Antwort vor, flüstert sie das, was deiner Persona zugeflüstert wurde. Geflüster an einen Charakter wird nie vorgelesen. Siehe [Geflüster an deine Persona](../media/tts-setup.md#whispers-to-your-persona).
- Mit **Edit whisper** (Flüsternachricht bearbeiten) änderst du den Text; danach wählst du **Save** (Speichern). Um eine Flüsternachricht zu entfernen, leere ihren Text und wähle **Save**. **Cancel** (Abbrechen) lässt sie, wie sie war.
- Du kannst eine Flüsternachricht in deine eigene Nachricht schreiben, um einem Charakter etwas zuzuflüstern. Derselbe Klammerbefehl funktioniert auch beim Bearbeiten einer Charakter- oder Erzählernachricht. Der Text darf sich über mehrere Zeilen ziehen, etwa `text="I love you."`.
- Eine Nachricht, die nur Geflüster enthält, wird vor den Charakteren verborgen, die es nicht erhalten sollen.
- Verbirgst du eine Nachricht mit **Hide from AI** (vor der KI verbergen) vor einigen Charakteren, erhält der Empfänger der Flüsternachricht sie trotzdem, aber nichts vom Rest der Nachricht.

Auch Agenten können Flüsternachrichten lesen:

- Diese Agenten lesen sie: Echo Chamber, Tracker, Lorebook Keeper und Long-Term Memory. In Gruppenchats liest sie auch die Antwortreihenfolge **Smart**, sodass eine Flüsternachricht dazu führen kann, dass gerade dieser Charakter als Nächster antwortet.
- Jedes Geflüster ist als privat gekennzeichnet und nennt seinen Empfänger. Ein Agent kann Geflüster in seinen Texten verwenden, etwa in einem Lorebook-Eintrag oder einer Tracker-Notiz. Diesen Text können dann auch andere Charaktere sehen.
- In einem gehosteten Raum im Mehrspielermodus erhalten Agenten und die Antwortreihenfolge **Smart** keine Flüsternachrichten.
- Relationship Tracker und Memory Nag lesen den Chat selbst und sehen kein Geflüster.

## Eine Wahrheit hinter einer Formulierung verbergen

Schalte **Masks** ein, damit ein Charakter oder der Erzähler etwas vor dir verbergen kann, etwa wer ein Fremder ist oder was in einer Kiste liegt, und die Wahrheit trotzdem vorab feststeht. Der Befehl lautet `[mask: show="a man in a green sweater" truth="Joe Smith"]`. Du liest nur die Formulierung als Teil des Satzes. Spätere Antworten bekommen die Formulierung und die Wahrheit, damit die Geschichte stimmig bleibt. Masken funktionieren in Einzelchats und in beiden Arten von Gruppenchats.

Wer die Wahrheit in seinem Prompt bekommt:

- In einem Einzelchat oder mit der Generierung **Zusammengeführt (Erzähler)**: der Charakter oder Erzähler, der antwortet.
- Mit der Generierung **Einzeln**: der Charakter, der die Maske geschrieben hat, der Erzähler und die Charaktere, die die Maske mit `known="name, name"` nennt. Marinara ignoriert einen Namen, der unbekannt ist oder auf zwei Charaktere passt. Alle anderen bekommen nur die Formulierung.
- Deine Persona bekommt nur die Formulierung, wenn du **Impersonate** (als Persona schreiben) nutzt.

**Masked phrases** (maskierte Formulierungen) unter dem Schalter legt fest, was du siehst:

| Option | Was du siehst |
| --- | --- |
| **Hidden** (verborgen, Standard) | Nichts kennzeichnet die Formulierung, und kein Hinweis verrät, dass ein Charakter eine Maske verwendet hat. |
| **Spoiler** | Die Formulierung ist gepunktet unterstrichen. Wähle sie aus, um ihre Wahrheit zu lesen oder um **Bearbeiten** zu wählen. |

So liest, änderst oder entfernst du eine Maske, auch bei **Hidden**:

1. Öffne unter der Nachricht **More actions** (weitere Aktionen) und wähle **Masks**. Solange der Befehl eingeschaltet ist, hat jede Nachricht diesen Eintrag. Er verrät also keine Maske.
2. Ändere den Text unter **Truth** (Wahrheit) und wähle dann **Speichern**. Mit der Generierung **Einzeln** kannst du unter **Who else knows the truth** (wer die Wahrheit noch kennt) auch Charaktere einschalten.
3. Um eine Maske aufzuheben, wähle **Remove** (entfernen). Die Formulierung bleibt in der Nachricht. Spätere Antworten bekommen die Wahrheit nicht mehr.

Du kannst eine Maske in deine eigene Nachricht schreiben oder beim Bearbeiten einer beliebigen Nachricht einfügen. Wenn du eine Nachricht mit einer Maske bearbeitest, lass die Formulierung im Text stehen. Löschst oder änderst du sie, verschwindet auch die Maske.

> **Hinweis:** Die Wahrheit kann dich trotzdem auf anderen Wegen erreichen. Ein Charakter kann sich in einer Antwort verplappern. Agenten, die Geflüster lesen, etwa Tracker und Lorebook Keeper, lesen auch Masken, und ihre Texte können die Wahrheit verraten. [Peek Prompt](../chats/peek-prompt.md) zeigt den ganzen Prompt mit jeder Wahrheit darin.

Chat-Zusammenfassungen und [Advanced Memory Recall](../agents/advanced-memory.md) lesen nur die Formulierung. In einem gehosteten Mehrspielerraum bekommen auch Gäste und Agenten nur die Formulierung.

## Notizen in einer zusammengeführten Gruppe

Bei der Generierung **Zusammengeführt (Erzähler)** spricht eine Antwort für alle Charaktere, deshalb verwaltet der Erzähler alle Notizen und Erinnerungen:

- Eine Notiz ohne genannten Charakter gehört dem Erzähler selbst, für Handlungsstränge, die er sich merken möchte. Hast du einen **Erzählercharakter** gewählt, gehört die Notiz diesem Charakter.
- Der Erzähler kann auch eine Notiz für einen einzelnen Charakter führen, etwa zu dessen Geheimnissen oder Plänen. Im Prompt ist die Notiz als Wissen gekennzeichnet, das nur dieser Charakter hat.
- Stellst du die Gruppe auf die Generierung **Einzeln** um, gehört jede Notiz wieder ihrem Besitzer. Jeder Charakter erhält wieder nur seine eigenen Notizen, und der Erzähler-Charakter liest weiterhin alle.

<a id="your-private-notes"></a>

## Deine privaten Notizen

Schalte **Personal Notes** ein und schreib dann `[notes: content="your private note"]` in deine eigene Nachricht. Nur der Erzähler erhält diese Notizen, nicht andere Charaktere oder gemeinsame Agenten. Über die Befehlsdetails der Nachricht bearbeitest oder löschst du eine. Wird ein Charakter deaktiviert oder aus der Gruppe entfernt, erhält der Erzähler die Notizen dieses Charakters nicht mehr. Schaltest du den Charakter wieder ein, stehen sie wieder zur Verfügung.

Du kannst auch eine Notiz zu einer einzelnen Nachricht speichern:

1. Klick an der Nachricht auf **⋯** (**Weitere Aktionen**) und wähl **Lesezeichen, Anheften oder Notiz**. Halte auf einem Handy oder Tablet stattdessen die Nachricht gedrückt.
2. Schreib eine **Private note** (private Notiz). Standardmäßig bleibt sie privat und wird nicht an das Modell gesendet.
3. Um sie mit dem Modell zu teilen, schalte **Erzähler sieht die Notiz** ein. Wähl in einer Gruppe den Charakter in der Liste darunter. Nur dieser Charakter erhält die Notiz, und zwar direkt bei dieser Nachricht. Zum Teilen brauchst du einen Einzelchat oder die Gruppengenerierung **Individual**.

**Remove note** (Notiz entfernen) beendet auch das Teilen.

<a id="video-clips"></a>

## Videoclips

Bevor du anfängst: Füg dem Chat den Agenten Illustrator hinzu und wähle unter **Szenenvideos** des Illustrators eine Videoverbindung.

Schalte **Videoclips** ein, damit Charaktere einen kurzen Clip eines Schlüsselmoments anfordern können, mit `[video: subject="the moment" motion="what moves and how the camera moves" characters="names"]` einen kurzen Clip eines wichtigen Moments anfordern können. Das Modell wird angewiesen, das gegenüber `[illustrate]` zu bevorzugen, wenn es in dem Moment um Bewegung geht. Der Clip beginnt mit dem Bild, das in Illustrators Einstellung **Erster Frame** ausgewählt ist (ein neues Illustrator-Bild, der Avatar oder ein Sprite des Charakters oder keines). Sobald er fertig ist, wird er in der Antwort abgespielt. Charaktere können einen Clip nur anfordern, wenn das **Video-Ausführungsintervall** es zulässt, und jeder Clip zählt für **Videos pro Antwort** (**Einstellungen → Medien → Videogenerierung**).

<a id="character-interruptions"></a>

## Unterbrechungen durch Charaktere

Schalte **Unterbrechungen** ein, damit ein Charakter die letzte Nachricht abschneiden kann, wenn eine Unterbrechung passt. Der Befehl lautet `[interrupt: part="a verbatim phrase of at least three words"]`. Marinara sucht diese Formulierung in der Nachricht direkt vor der Antwort, schneidet die Nachricht nach dieser Formulierung ab und fügt einen Gedankenstrich hinzu. Eine abgeschnittene Dialogzeile behält ihr schließendes Anführungszeichen. Fehlt die Formulierung oder kommt sie zweimal vor, bleibt die Nachricht unverändert.

Um das Original zurückzuholen, öffne die Befehlsinformationen der Antwort und wähle **Restore original message** (Originalnachricht wiederherstellen). Eine Neugenerierung stellt zuerst das vollständige Original wieder her, damit die neue Antwort neu entscheiden kann. Wählst du einen vorhandenen Swipe (eine alternative Antwort), wird dessen Unterbrechung angewendet, sofern du sie nicht wiederhergestellt hast. Deine späteren manuellen Änderungen bleiben erhalten.

## Verwandte Anleitungen

- [Roleplay Mode: Erste Schritte](getting-started.md)
- [Kampfbegegnungen (Roleplay)](combat-encounters.md)
- [Agent Illustrator](../media/illustrator-agent.md)
- [Referenz der Slash-Befehle](../chats/slash-commands.md)
- [Festlegen, welche Befehle ein Charakter nutzen darf](../conversation/getting-started.md#choose-which-commands-a-character-can-use) (Conversation)
