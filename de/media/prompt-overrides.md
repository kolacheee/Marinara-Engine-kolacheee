# Prompt overrides für Bild und Video

Wenn Marinara ein Bild oder einen Videoclip erstellt, schreibt es aus einer Vorlage einen Prompt für das Bild- oder Videomodell. Mit Prompt overrides bearbeitest du diese Vorlagen und änderst, wie Porträts, Selfies, Sprites, Szenenbilder, Storyboards oder Videoclips dem Modell beschrieben werden.

Diese Vorlagen wirken nur auf Bilder und Videos, mit Ausnahme der beiden Vorlagen für **Noodle timeline**: Sie ändern, wie Noodle-Beiträge geschrieben werden. Um zu ändern, was dein Chat-Modell erhält, bearbeite stattdessen ein Preset: siehe [Preset-Editor und Prompt-Manager](../prompts/presets.md).

Ein Sprite ist ein Stück Charakterkunst, etwa ein Gesichtsausdruck oder eine Pose. Ein Storyboard ist eine Folge illustrierter Einzelbilder aus einem Zug im Game mode oder aus einer abgeschlossenen Roleplay-Episode.

Bevor du anfängst: Prompt overrides spielen nur für Funktionen eine Rolle, die Bilder oder Videos generieren, und die brauchen zuerst eine Verbindung für die Bild- oder Videogenerierung. Ohne eine solche Verbindung kommt die Vorlage nie zum Einsatz. Siehe [Anbieter für Bildgenerierung und Einrichtung](image-providers.md) und [Szenenvideos generieren](scene-video.md).

## Die Editoren finden

Bild- und Videovorlagen findest du an zwei Stellen:

| Wo | Abgedeckte Vorlagen |
| --- | --- |
| **Bibliothek → Chat-Setups → Bildeinstellungen → Prompts** | Conversation-Selfies, Game-NPC-Porträts, Szenenbilder, Storyboard-Prompts, Ortsbilder für Maps, die Vorlage **Noodle post image**, Bilder über **Mit KI generieren** in den Editoren und andere Bildgeneratoren. |
| **Einstellungen → Medien → Prompt-Überschreibungen** (**Überschreibungen für Videogenerierungs-Prompts**) | Szenenvideos in Game und Galerie, Conversation-Videonachrichten, Charakterclips bei Conversation-Anrufen, animierte Ausdrucksporträts. Solange der Agent Illustrator nicht installiert ist, bietet der Tab **Medien** nur dessen Download an. |

## Eine Vorlage bearbeiten

1. Öffne einen Editor.
2. Wähle unter **Registrierter Prompt** eine Vorlage aus. Die Liste hängt vom Editor ab.
3. Sieh dir die Status-Plakette daneben an und lies die kurze Beschreibung unter dem Dropdown-Menü.
4. Klick unter **Available variables** (verfügbare Variablen) auf eine Variablen-Plakette, um die Variable einzufügen. Variablen sehen so aus: `${charName}`.
5. Bearbeite den Text im Feld **Template** (Vorlage).
6. Prüfe die **Gerenderte Vorschau**. Sie füllt deine Vorlage mit Beispielwerten.
7. Behebe jede Warnung **Unknown variables** (unbekannte Variablen). Ein Name, der nicht in der Liste **Available variables** steht, wird nicht gefüllt.
8. Klick auf **Save** (Speichern).

Es erscheint „Prompt override saved“, und die Plakette wechselt zu **Custom active**.

| Status-Plakette | Bedeutung |
| --- | --- |
| **Default** | Es ist keine eigene Vorlage gespeichert. |
| **Custom active** | Deine gespeicherte Vorlage ist im Einsatz. |
| **Custom paused** | Deine Vorlage ist gespeichert, aber abgeschaltet. |

## Eine Vorlage aufheben, ohne sie zu nutzen

Schalte unter der Vorschau **Diese Überschreibung anwenden** aus. Der Hilfetext lautet „Schalte dies aus, um die Vorlage gespeichert zu lassen, ohne sie zu verwenden.“ Marinara verwendet weiter die eingebaute Vorlage, und das Status-Badge zeigt **Eigene pausiert**.

## Zurück zur eingebauten Vorlage

Klick auf **Reset to default** (auf Standard zurücksetzen). Ist eine Überschreibung gespeichert, bittet Marinara dich um Bestätigung. Die Plakette steht danach wieder auf **Default**.

## Vorlagen für die Schaltflächen „Generate with AI“ der Editoren

Die Schaltflächen **Generate with AI** in den Editoren für Charaktere, Personas, Garderobe, Sprites und Lorebooks nutzen jeweils eine Vorlage unter **Image prompt templates**:

| Schaltfläche | Vorlage |
| --- | --- |
| **Basics** → **Generate** | **Character avatar portrait** |
| **Wardrobe** (Garderobe) → **Images** (Bilder) eines Garderobenteils → **Generate with AI** | **Wardrobe outfit picture** |
| **Character sheet** (Charakterbogen) → **Generate with AI**, oder **Gallery** (Galerie) → **Generate with AI** → **Character sheet** | **Character reference sheet** |
| **Gallery** → **Generate with AI** → **Background** (Hintergrund) | **Character gallery Background** |
| **Gallery** → **Generate with AI** → **Sticker sheet** (Sticker-Bogen) | **Character sticker sheet** |
| **Gallery** → **Generate with AI** → **Emoji sheet** (Emoji-Bogen) | **Character emoji sheet** |
| Lorebook-Editor → Titelbild → **Generate with AI** | **Lorebook cover** |
| **Sprites** → **Full-body** (Ganzkörper) → **Generate sprites** | **Full-body sprite framing**, hinter der Vorlage für Ganzkörper-Sprites eingefügt |

**Character avatar portrait** und **Wardrobe outfit picture** sind der Bild-Prompt, an den die Tags deines Stilprofils angehängt werden. `${appearance}` ist das Erscheinungsbild aus dem Dialog **Generate with AI**. Bei einem Garderobenteil ist das der Charakter, der das Teil trägt. Marinara sendet das Erscheinungsbild nur, wenn deine Vorlage `${appearance}` enthält. Der eingebaute Text hängt von der **Prompt grammar** (Prompt-Grammatik) deines Bild-Stilprofils ab. Bei **Natural language** oder **Hybrid** und beim Stilprofil **Off** (aus) ist es ein Satz. Bei **Tags** oder **Danbooru tags** sind es Tags. Hat das Profil schon eigene Avatar-Tags, enthält die eingebaute Avatar-Vorlage bei einer Tag-Grammatik nur `${appearance}`. Eine Vorlage, die du speicherst, wird so gesendet, wie du sie geschrieben hast, egal bei welcher Grammatik. Tags, die dein Stilprofil ohnehin hinzufügt, etwa `upper body`, werden nicht doppelt gesendet. Siehe [Bild-Stilprofile](style-profiles.md).

**Full-body sprite framing** kann leer gespeichert werden. Ist das Feld für den Bildausschnitt leer, fügt Marinara nach dem Sprite-Prompt keinen Text zum Bildausschnitt hinzu. Die negativen Tags für Ganzkörper, etwa `cropped legs`, bleiben erhalten.

## Verwandte Anleitungen

- [Anbieter für Bildgenerierung und Einrichtung](image-providers.md)
- [Szenenvideos generieren](scene-video.md)
- [Bild-Stilprofile](style-profiles.md)
- [Noodle-Einstellungen und Chat-Carryover](../agents/noodle-settings.md)
- [Preset-Editor und Prompt-Manager](../prompts/presets.md)
- [Generierungsparameter](../prompts/generation-parameters.md)
