# Prompt Overrides für Bild und Video

Prompt Overrides sind Editoren für die Vorlagen, mit denen Marinara die Prompts für Bild- und Videomodelle schreibt. Mit ihnen änderst du, wie Porträts, Selfies, Sprites, Szenenkunst, Storyboards oder Videoclips dem Modell beschrieben werden.

Den Prompt an dein Chat-Modell ändern sie nicht. Dafür nimmst du ein Preset. Siehe [Preset-Editor und Prompt-Manager](presets.md) und [Generierungsparameter](generation-parameters.md).

Ein Sprite ist ein Stück Charakterkunst, etwa ein Gesichtsausdruck oder eine Pose. Ein Storyboard ist eine Folge illustrierter Einzelbilder aus einem Zug im Game Mode oder aus einer abgeschlossenen Roleplay-Episode.

Bevor du anfängst: Prompt Overrides spielen nur für Funktionen eine Rolle, die Bilder oder Videos generieren, und die brauchen zuerst eine Verbindung für die Bild- oder Videogenerierung. Ohne eine solche Verbindung kommt die Vorlage nie zum Einsatz. Siehe [Anbieter für Bildgenerierung und Einrichtung](../media/image-providers.md) und [Szenenvideos generieren](../media/scene-video.md).

## Die Editoren finden

Bild- und Videovorlagen findest du an zwei Stellen:

| Wo | Welche Vorlagen |
| --- | --- |
| **Bibliothek → Chat-Setups → Bildeinstellungen → Prompts** | Selfies in Conversation, NPC-Porträts im Game Mode, Szenenkunst, Storyboard-Prompts, Ortsbilder für Maps, die Vorlage **Noodle Post Image**, die mit **Mit KI generieren** erstellten Bilder der Editoren und weitere Bild-Builder. |
| **Einstellungen → Medien → Prompt-Überschreibungen** (**Video generation prompt overrides**) | Szenenvideos in Game und Galerie, Videonachrichten in Conversation, Charakter-Clips in Conversation-Anrufen, animierte Ausdrucksporträts. Solange der Agent Illustrator nicht installiert ist, bietet der Tab **Medien** nur an, ihn herunterzuladen. |

## Eine Vorlage bearbeiten

1. Öffne einen Editor.
2. Wähle unter **Registered prompt** (registrierter Prompt) eine Vorlage aus. Die Liste hängt vom Editor ab.
3. Sieh dir die Status-Plakette daneben an und lies die kurze Beschreibung unter dem Dropdown-Menü.
4. Klick unter **Available variables** (verfügbare Variablen) auf eine Variablen-Plakette, um die Variable einzufügen. Variablen sehen so aus: `${charName}`.
5. Bearbeite den Text im Feld **Template** (Vorlage).
6. Prüf **Rendered preview** (gerenderte Vorschau). Die Vorschau füllt deine Vorlage mit Beispielwerten.
7. Behebe jede Warnung **Unknown variables** (unbekannte Variablen). Ein Name, der nicht in der Liste **Available variables** steht, wird nicht gefüllt.
8. Klick auf **Save** (Speichern).

Es erscheint „Prompt override saved“, und die Plakette wechselt zu **Custom active**.

| Status-Plakette | Bedeutung |
| --- | --- |
| **Default** | Es ist keine eigene Vorlage gespeichert. |
| **Custom active** | Deine gespeicherte Vorlage ist im Einsatz. |
| **Custom paused** | Deine Vorlage ist gespeichert, aber abgeschaltet. |

## Eine Vorlage aufheben, ohne sie zu nutzen

Schalte **Apply this override** (diese Überschreibung anwenden) unter der Vorschau aus. Sein Hilfetext lautet „Turn this off to keep the template saved without using it.“ Marinara verwendet weiter die eingebaute Vorlage, und die Plakette zeigt **Custom paused**.

## Zurück zur eingebauten Vorlage

Klick auf **Reset to Default** (auf Standard zurücksetzen). Ist eine Überschreibung gespeichert, bittet Marinara dich um Bestätigung. Die Plakette steht danach wieder auf **Default**.

## Vorlagen für „Mit KI generieren“ in den Editoren

Die Schaltflächen **Mit KI generieren** in den Editoren für Charaktere, Personas, Garderobe, Sprites und Lorebooks nutzen jeweils eine Vorlage unter **Image prompt templates**:

| Schaltfläche | Vorlage |
| --- | --- |
| Avatar → **Mit KI generieren** | **Character Avatar Portrait** |
| **Garderobe** → **Bilder** eines Eintrags → **Mit KI generieren** | **Wardrobe Outfit Picture** |
| **Charakterbogen** → **Mit KI generieren**, oder **Galerie** → **Mit KI generieren** → **Charakterbogen** | **Character Reference Sheet** |
| **Galerie** → **Mit KI generieren** → **Hintergrund** | **Character Gallery Background** |
| **Galerie** → **Mit KI generieren** → **Sticker-Bogen** | **Character Sticker Sheet** |
| **Galerie** → **Mit KI generieren** → **Emoji-Bogen** | **Character Emoji Sheet** |
| Lorebook-Editor → Cover → **Mit KI generieren** | **Lorebook Cover** |
| **Sprites** → **Ganzkörper** → **Sprites generieren** | **Full-Body Sprite Framing**, wird nach der Vorlage für Ganzkörper-Sprites angefügt |

**Character Avatar Portrait** und **Wardrobe Outfit Picture** sind der Bild-Prompt, dem die Tags deines Stilprofils hinzugefügt werden. `${appearance}` ist das Aussehen im Dialog **Mit KI generieren**. Bei einem Garderobeneintrag ist das der Charakter, der den Eintrag trägt. Es wird nur dort gesendet, wo deine Vorlage `${appearance}` enthält. Der eingebaute Text hängt von der **Prompt-Grammatik** deines Bildstilprofils ab. Bei **Natürliche Sprache** oder **Hybrid** und beim Stilprofil **Aus** ist es ein Satz. Bei **Tags** oder **Danbooru-Tags** sind es Tags. Hat das Profil schon eigene Avatar-Tags, besteht der eingebaute Avatar-Text dort nur aus `${appearance}`. Eine gespeicherte Vorlage wird unabhängig von der Grammatik so gesendet, wie du sie geschrieben hast. Tags, die dein Stilprofil schon ergänzt, etwa `upper body`, werden nicht doppelt gesendet. Siehe [Stilprofile für Bilder](../media/style-profiles.md).

**Full-Body Sprite Framing** kann leer gespeichert werden. Dann wird nach dem Sprite-Prompt nichts ergänzt. Die negativen Ganzkörper-Tags wie `cropped legs` bleiben.

## Verwandte Anleitungen

- [Anbieter für Bildgenerierung und Einrichtung](../media/image-providers.md)
- [Szenenvideos generieren](../media/scene-video.md)
- [Bild-Stilprofile](../media/style-profiles.md)
- [Noodle-Einstellungen und Chat-Carryover](../agents/noodle-settings.md)
- [Preset-Editor und Prompt-Manager](presets.md)
- [Generierungsparameter](generation-parameters.md)
