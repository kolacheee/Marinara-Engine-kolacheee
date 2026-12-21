# Selfies

Ein Selfie ist ein Bild, das ein Charakter von sich selbst erzeugt und in einen Conversation-Chat sendet, wie ein Foto in einer Messenger-App. Du kannst auch von Hand eines anfordern, von einem Charakter oder deiner Persona. Diese Anleitung zeigt, wie du Selfies aktivierst, ihr Aussehen festlegst, von Hand eines anforderst und wie Videonachrichten funktionieren.

Selfies kommen aus dem optionalen Paket **Illustrator** und nutzen die Bildgenerierung. Jedes Selfie ist eine Bildanfrage an den Dienst, den du wählst, deshalb bleiben sie aus, bis du sie einschaltest. Sie unterscheiden sich von den Szenenbildern in Roleplay und Game Mode.

## Selfies aktivieren

Bevor du anfängst: Installiere **Illustrator** unter **Library → Agents** (Bibliothek → Agenten) und füge eine Bildverbindung hinzu, also einen gespeicherten Key oder eine Adresse für einen Dienst, der Bilder erzeugt (siehe [Anbieter für Bildgenerierung und deren Einrichtung](../media/image-providers.md)).

1. Öffne einen Conversation-Chat und dann die **Chat-Einstellungen**.
2. Suche den Bereich **Agents** und öffne **Illustrator-Einstellungen**.
3. Schalte **Generierte Selfies** an. Darunter erscheinen die Selfie-Einstellungen.
4. Wähle unter **Selfie model** eine Bildverbindung oder lass das Feld leer, um dein Standardmodell für Bilder zu nutzen (**Verbindungen → Aufgaben**).

Wenn du **Generierte Selfies** einschaltest, schaltest du auch den Hauptschalter **Commands** für den Chat ein.

Charaktere senden Selfies erst, wenn es ein Bildmodell gibt: **Selfie model** oder dein Standardmodell für Bilder. Ohne beide zeigen die Einstellungen „Choose a Selfie Provider to let characters generate selfie images.“

Wenn es nicht funktioniert hat: **Illustrator-Einstellungen** erscheinen nur, wenn Illustrator installiert ist. Außerdem muss der Befehl **Selfies** an sein (siehe [Wählen, welche Commands ein Charakter nutzen darf](getting-started.md#choose-which-commands-a-character-can-use)).

## Selfie-Einstellungen

Alle liegen in den **Illustrator-Einstellungen** und gelten nur für den aktuellen Chat.

- **Selfie model**: die Bildverbindung, die das Bild zeichnet. Standard ist **Standard für „Bilder“**: dein Standardmodell für Bilder unter **Verbindungen → Aufgaben**. Ohne Standardmodell für Bilder steht dort **None (no default Images model)**.
- **Prompt-Modell**: das Textmodell, das die Bildbeschreibung schreibt. Standard ist **Agent default**: Illustrators eigenes Modell, sonst dein Agentenmodell, sonst das Chat-Modell.
- **Bildstil**: ein gespeicherter Satz von Wörtern zum Zeichenstil, etwa „Anime“. Standardmäßig gilt der Standardstil aus den Stilprofilen in den erweiterten Einstellungen. Siehe [Bildstil-Profile](../media/style-profiles.md).
- **Bilder pro Generierung**: wie viele Varianten pro Illustration oder Selfie erstellt werden.
- **Resolution**: die Bildgröße. Sie erscheint, sobald Selfies ein Bildmodell haben. Standard ist 896x1152.
- **Avatar-Referenzen senden**: sendet den Avatar oder das Sprite aller Personen im Selfie als Referenzbild, auch die deiner Persona. Standardmäßig aus. Es funktioniert nur, wenn der Bilddienst Referenzbilder akzeptiert.
- **Aussehen aus der Karte anhängen**: fügt dem Prompt den Text **Aussehen** jedes Charakters oder jeder Persona im Selfie hinzu. Standardmäßig aus.

Die Optionen für **Resolution** sind 512x512, 512x768, 768x768, 768x1024, 896x1152 und 1024x1024. 896x1152 ist ein hohes Porträtformat, das zu den meisten Selfies passt.

**Avatar-Referenzen senden** und **Aussehen aus der Karte anhängen** bieten jeweils **Off**, **Images only**, **Videos only** und **Images and videos**.

Nutzt die Karte oder Persona **Bild-Tags** (im Tab **Bild-Tags** unter **Aussehen** im Editor, mit aktiviertem **Für Bild-Prompts verwenden**), sendet Marinara diese statt des Fließtexts unter **Aussehen**. Eine im Chat aktive Aussehen-Alternative verwendet ihre eigenen Tags oder ihren eigenen Text. Nutze das, wenn **Aussehen** für die Geschichte geschrieben ist, nicht für Bilder. Ist **Aussehen aus der Karte anhängen** eingeschaltet und zeigt das Selfie nur einen Charakter oder eine Persona, werden deren **Negative Tags** dem negativen Prompt hinzugefügt. Bei einem Gruppen-Selfie bleiben sie weg.

Ein Selfie, das ein Charakter in einer Antwort sendet, enthält außerdem die Bilder aus **Referenzbilder** der für diese Antwort aktiven Lorebook-Einträge, sofern der Bilddienst Referenzbilder annimmt. Dafür muss keine Einstellung aktiviert werden. Stability AI, Arli AI, SD Web UI und Draw Things erhalten keine, weil sie das Selfie sonst vom Eintragsbild ausgehend erzeugen würden. Ein von Hand angefordertes Selfie sendet keine.

## Ein Selfie von Hand anfordern

Tipp `/selfie` ins Nachrichtenfeld oder klick in der **Galerie** des Chats auf **Selfie**. Jedes Selfie nutzt **Selfie model** und kostet eine Bildanfrage.

1. Tipp `/selfie`, dann wer darauf zu sehen ist und dann, was das Bild zeigen soll:
   - `/selfie at the beach`: der erste Charakter im Chat, am Strand.
   - `/selfie Emma at the beach`: der Charakter Emma. Ein Vorname reicht, wenn nur ein Charakter ihn trägt. Andernfalls schreib den vollständigen Namen.
   - `/selfie me in the rain`: deine Persona. `myself` und der Name deiner Persona funktionieren auch.
   - `/selfie Emma with="James, me" at the beach`: ein Gruppen-Selfie. Emma macht es, und James und du seid darauf. `with=` steht nach dem Namen und nimmt bis zu 6 Personen an, geschrieben wie ein Name: ein vollständiger Name, ein eindeutiger Vorname oder `me`.
2. Klick auf **Senden** oder drück <kbd>Enter</kbd>, wenn **Mit Enter senden** für deinen Chat-Modus an ist.
3. Ist **Prompts vor dem Senden prüfen** an (**Einstellungen → Medien → Generierungsstandards**), prüfe oder bearbeite den Prompt und klick auf **Generieren**. Beim Abbrechen wird keine Anfrage gesendet.

Das Selfie erscheint als neue Nachricht der Person darauf und wird in der Galerie gespeichert. Dein eigenes Selfie wird als deine Nachricht gepostet und fordert keine Antwort an. Sende eine Nachricht, wenn die Charaktere antworten sollen. Spätere Antworten sehen eine kurze Notiz dazu, was das Bild zeigt, wie bei einem Selfie, das ein Charakter sendet.

Das Modell, das den Bild-Prompt schreibt, fügt außerdem einen einfachen Satz darüber hinzu, was das Bild zeigt. Klick auf das Bild, um ihn über dem Prompt zu lesen. Spätere Antworten lesen diesen Satz statt des Prompts. Ist **Bildbeschreibung** an, lesen sie stattdessen die Beschreibung des Modells für Bildbeschreibungen. Überspringt ein Modell den Satz, bleibt das Bild ohne ihn, und spätere Antworten lesen den Anfang des Prompts.

Das Modell, das die Bildbeschreibung schreibt, liest die neuesten Nachrichten des Chats, genauso viele wie Illustrator für ein Bild (sein **Agent Budget**). Was du nach dem Namen schreibst, steht zuletzt und gibt dem Bild die Richtung vor. Fordere ein Gruppen-Selfie an, etwa `/selfie me group selfie with everyone`, damit jeder Charakter darauf ist. Auf deinem bist auch du zu sehen.

Die Zeile **Selfie** im Plus-Menü öffnet ein Formular für dasselbe. Wähle unter **Who's in it** beliebig viele Charaktere und **Me**. Der zuerst gewählte sendet das Selfie, und die anderen sind darauf. Das Formular zeigt die ausgeführte Zeile als `/selfie "Emma" with="James, me"`. Ein Charakter mit einem Komma oder Anführungszeichen im Namen kann das Selfie senden, wenn du ihn zuerst wählst. Er kann aber nicht zu den anderen gehören, weil die Liste `with="..."` seinen Namen nicht darstellen könnte; das Formular weist darauf hin. Den Absender unter `with=` erneut zu nennen fügt niemanden hinzu.

Ein Gruppen-Selfie wird von der Person gepostet, die es aufgenommen hat. Das Modell, das das Bild schreibt, erfährt, wer noch darauf ist. Jede Person wird anhand ihres eigenen Aussehens und Referenzbilds gezeichnet, entsprechend den Einstellungen **Avatar-Referenzen senden** und **Aussehen aus der Karte anhängen**. Ihre **Negative Tags** bleiben außen vor. Spätere Antworten sehen eine Notiz wie `[Emma sent a selfie with James and Fel: …]`.

Ein Name wird nie anhand eines Wortteils erkannt. In `/selfie a cozy morning` beschreibt der gesamte Text das Bild. Setz einen Namen in Anführungszeichen, damit er sicher als Name gelesen wird: `/selfie "Emma Frost" waving`.

So nutzt du stattdessen die Galerie:

1. Öffne die **Chat-Einstellungen** und klappe den Bereich **Galerie** aus.
2. Klicke auf **Selfie**. Sind mehrere Charaktere im Chat, wähle in der Liste neben der Schaltfläche den aus, der das Selfie machen soll.
3. Warte, solange die Schaltfläche **Generating...** zeigt.

Du siehst „Selfie generated.“ und das Bild erscheint im Chat.

Wenn es nicht funktioniert hat: Wurde das Bild erzeugt, lässt sich aber nicht posten, bleibt es in der Galerie, und du siehst „The selfie was saved to the Gallery.“ `/selfie me` braucht eine für den Chat ausgewählte Persona.

## Wie Charaktere Selfies senden

Ein Charakter entscheidet selbst, wann er ein Selfie sendet. Du musst nichts tippen. Marinara erzeugt das Bild und stellt es ein, und spätere Antworten sehen eine kurze Notiz darüber, was es zeigte.

Wenn der Chat [eigene Agenten](../agents/custom-agents.md) hat, die vor der Antwort laufen und ihr Text hinzufügen (**Pre-Generation** mit **Context Injection**), liest das Modell für die Bildbeschreibung, was sie für diese Antwort geschrieben haben. Ein Agent, der den Aufenthaltsort, die Kleidung oder mitgeführte Gegenstände des Charakters festhält, beeinflusst damit auch das Bild. Bei Widersprüchen hat die eigene Beschreibung des Selfies Vorrang. Ein von dir manuell angefordertes Selfie liest diese Notizen nicht.

In einem Gruppenchat mit eingeschaltetem **Austausch zwischen Charakteren** (**Chat-Einstellungen → Autonome Nachrichten**) kann ein Charakter auch ein Selfie mit anderen Charakteren des Chats machen. Sie werden im Tag genannt, und das Bild zeigt sie alle. Ist **Austausch zwischen Charakteren** aus oder gehört ein Name zu keinem Charakter dieses Chats, zeigt das Selfie nur den Absender. Das gilt auch, wenn ein Charakter selbst ein „group selfie with everyone“ anfordert; wenn du es von Hand anforderst, meint diese Formulierung weiterhin den ganzen Chat.

Wenn es nicht funktioniert hat: Siehst du den Text `[selfie...]` wörtlich in einer Nachricht, prüfe, ob der Chat in Conversation Mode ist, **Commands** und **Selfies** an sind, **Generierte Selfies** an ist und **Selfie model** oder dein Standardmodell für Bilder gesetzt ist. Beginnt die Generierung und schlägt dann fehl, lies die Fehlermeldung zum Bildverbindung.

## Ein Selfie erneut erstellen

1. Klicke im Chat auf ein Selfie, um es zu öffnen.
2. Klicke auf **Regenerate image** (der Kreispfeil neben der Schaltfläche zum Anheften).
3. Bearbeite die Prompts, wenn du willst, auch die **Character prompts**. Wähle ein **Image model**, oder behalte den **Chat's image provider**.
4. Klicke auf **Generate image**.

Das neue Bild ersetzt das alte in der Nachricht. Das alte bleibt in der Gallery. Lässt du den Prompt unverändert, behält das neue Bild den Satz dazu, was es zeigt. Nach einer Änderung des Prompts oder der **Charakter-Prompts** oder nach **Bild mit Inpainting bearbeiten** hat es keinen mehr. Jeder Versuch ist eine Bildanfrage. Bilder, die vor dieser Option entstanden, nutzten die Selfie-Verbindung des Chats, und ihre negativen und Charakter-Prompts wurden nicht gespeichert.

## Videonachrichten

Ein Charakter kann einen kurzen Videoclip senden. Installiere zuerst Illustrator. Selfies können aus bleiben.

Um selbst einen anzufordern, tippe `/video` oder `/video Aster`, um einen Charakter auszuwählen. Oder klicke in der **Gallery** des Chats auf **Video**, das den dort gewählten Charakter nutzt. Der Clip kommt als neue Nachricht und läuft im Chat. Er zeigt den neuesten Moment des Gesprächs: Das Modell, das ihn schreibt, liest so viele aktuelle Nachrichten, wie Illustrator es für ein Bild tut (sein **Agent Budget**). Du kannst auch ein Bild aus der Gallery animieren. Der Clip führt dieses Bild fort und gesellt sich zur neuesten Antwort.

Lässt sich ein Clip nicht zum Chat hinzufügen, ist er trotzdem unter dem Tab **Videos** der Gallery gespeichert. Die eigene Gallery eines Charakters listet ein Video nur, wenn der Clip diesen Charakter zeigt (siehe [Galerien von Charakteren und Personas](../characters/galleries.md)).

### Video-Einstellungen

Öffne **Chat-Einstellungen → Agenten → Illustrator-Einstellungen**, **Videonachrichten**.

- **Generierte Videos**: lässt Charaktere von sich aus Videonachrichten senden. In neuen Chats standardmäßig aus, weil jeder Clip eine Videoanfrage ist. Sie zeigt auch **Videos** in der Liste **Commands**.
- **Video Run Interval**: erscheint, sobald **Generierte Videos** an ist. Wie viele Nachrichten zwischen Clips liegen müssen. **0** stoppt es.
- **Video model**: die Video-Verbindung. **Default video provider** nutzt deinen Standard.
- **First frame**: das Bild, mit dem der Clip beginnt (siehe unten).

`/video` und die Gallery-Schaltfläche **Video** funktionieren in beiden Fällen und ignorieren das Intervall. Wischst du über eine Antwort, die einen Clip gesendet hat, lässt der neue Swipe seinen eigenen Clip senden. In einem Gruppenchat kann jeder Charakter pro Antwort einen Clip senden, bis zu **Videos per reply** (standardmäßig 3) unter **Einstellungen → Medien → Videogenerierung**.

Optionen für **First frame**:

- **New selfie, or the avatar if no selfie provider** (Standard): ein neues Selfie, wenn Selfies an sind und ein Bildmodell haben, sonst der Avatar.
- **New selfie, then animate it**: immer ein neues Selfie, auch in der Gallery gespeichert. Es braucht eingeschaltete Selfies und ein Bildmodell.
- **Avatar or sprite**: der Avatar, oder ein Ganzkörper-Sprite, wenn es keinen Avatar gibt.
- **Nur Prompt (kein Bild)**: kein Bild. Manche ComfyUI-Workflows schlagen ohne eines fehl. Schließt **Avatar-Referenzen senden** Videos ein, heißt diese Option **Nur Prompt (Avatar aus „Avatar-Referenzen senden“)** und beginnt vom Avatar aus.

Ist **Prompts vor dem Senden prüfen** an, prüfst du den Selfie-Prompt zusammen mit dem Clip-Prompt.

Bilder in anderen Formaten, etwa WebP, werden für den Videodienst umgewandelt. Eine Videonachricht ist eine Videoanfrage, plus eine Bildanfrage, wenn sie mit einem neuen Selfie beginnt. Dein **Prompt-Modell** schreibt den Videoprompt, und **Einstellungen → Medien → Prompt-Überschreibungen → Conversation Video Message** enthält seine Anweisungen.

## Referenz: das Selfie-Tag

Charaktere fordern ein Selfie mit einem Tag in ihrer Antwort an. Du tippst es nie selbst. Es sieht aus wie `[selfie]`, optional mit Kontext:

```text
[selfie: context="standing beside the river at sunset"]
```

`[selfie: "standing beside the river"]` und `[selfie: standing beside the river]` funktionieren ebenfalls, in beliebiger Groß- und Kleinschreibung. Marinara entfernt das Tag und stellt das Bild ein.

Ist **Austausch zwischen Charakteren** an, kann ein Tag die anderen Personen im Bild nennen, mit `context` davor oder danach:

```text
[selfie: with="Starfire, Raven" context="the three of us on the rooftop"]
```

## Verwandte Anleitungen

- [Conversation Mode: Erste Schritte](getting-started.md)
- [Anbieter für Bildgenerierung und deren Einrichtung](../media/image-providers.md)
- [Stilprofile für Bilder](../media/style-profiles.md)
