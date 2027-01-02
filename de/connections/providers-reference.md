# Unterstützte KI-Anbieter

Diese Seite ist ein Nachschlagewerk zu den wichtigsten Diensten, mit denen sich Marinara Engine verbinden kann: wo du den API-Key bekommst, welche Adresse standardmäßig gilt und welche Besonderheiten es gibt. Wie du eine Verbindung Schritt für Schritt hinzufügst, erklärt [Verbindung zu einem KI-Anbieter herstellen](connecting-to-a-provider.md) – lies das zuerst.

Den Dienst wählst du nach **Neue Verbindung** im Tab für das, was er erzeugt: **Text**, **Bild**, **Video**, **Stimme** oder **Entscheidung**. Eine Eingabe ins Suchfeld durchsucht alle Tabs. Der Name in der Liste entspricht dem unten aufgeführten. Die Adresse ist die Webadresse, an die Marinara die Anfragen schickt. Sie gehört zur Verbindung: Klick auf der Verbindungskarte auf **Schlüssel, Adresse, Guthaben**, um **Verbindung bearbeiten** zu öffnen. Dort heißt sie **Adresse**. Bei bekannten Diensten trägt Marinara sie selbst ein. Ändere sie nur für einen Proxy oder einen Server, den du betreibst. Ein Modell nutzt die Adresse seiner Verbindung. Hat ein Proxy einen eigenen Pfad pro Anbieter, klick im Modell-Editor auf **+ Eigene Adresse**, um einem Modell einen anderen Pfad auf demselben Server zu geben.

Modelle ändern sich oft, deshalb listet diese Seite keine auf. Nach dem Verbinden lädt die Modellliste in der Auswahl. Klick in der Auswahl auf **Refresh model list** (Modellliste aktualisieren), um sie neu zu laden.

## Chat-Dienste

Diese Dienste nutzen einen API-Key, außer den drei Abo-Diensten, die eine Anmeldung auf deinem Rechner nutzen.

| Dienst | Wo du einen Key bekommst |
| --- | --- |
| LinkAPI | `linkapi.ai` |
| OpenAI | `platform.openai.com/api-keys` |
| Anthropic | `console.anthropic.com/settings/keys` |
| Google Gemini | `aistudio.google.com/apikey` |
| Google Vertex AI | `cloud.google.com/vertex-ai/docs/authentication` (Anleitung zu den Zugangsdaten) |
| Mistral | `console.mistral.ai/api-keys` |
| Cohere | `dashboard.cohere.com/api-keys` |
| OpenRouter | `openrouter.ai/keys` |
| NanoGPT | `nano-gpt.com/api` |
| xAI / Grok | `console.x.ai` |
| Arli AI | `www.arliai.com/connection` |
| Z.AI | `z.ai/manage-apikey/apikey-list` |
| DeepSeek | `platform.deepseek.com/api_keys` |
| AI Horde | `aihorde.net/register` (optional, siehe [AI Horde](#ai-horde)) |
| BeaverNet | `net.beaverai.org/connection` |
| OpenAI-compatible, Claude (Subscription), OpenAI (ChatGPT), Grok CLI (Subscription) | Keine Key-Seite. Siehe die Hinweise unten. |

Standardadressen, die Marinara für dich einträgt:

- LinkAPI: `https://linkapi.ai/v1` (ein OpenAI-kompatibles Gateway mit eigenem Key)
- OpenAI: `https://api.openai.com/v1`
- Anthropic: `https://api.anthropic.com/v1`
- Google Gemini: `https://generativelanguage.googleapis.com/v1beta`
- Google Vertex AI: `https://us-central1-aiplatform.googleapis.com/v1/projects/YOUR_PROJECT_ID/locations/us-central1`
- Mistral: `https://api.mistral.ai/v1`
- Cohere: `https://api.cohere.ai/compatibility/v1`
- OpenRouter: `https://openrouter.ai/api/v1`
- NanoGPT: `https://nano-gpt.com/api/v1`
- xAI / Grok: `https://api.x.ai/v1`
- Arli AI: `https://api.arliai.com/v1`
- Z.AI: `https://api.z.ai/api/paas/v4`
- DeepSeek: `https://api.deepseek.com/v1`
- AI Horde: `https://oai.aihorde.net/v1`
- BeaverNet: `https://net.beaverai.org/v1`
- OpenAI-compatible und die Abo-Dienste: keine. Du trägst eine Adresse ein, oder es wird keine gebraucht.

Alle Key-Seiten beginnen mit `https://`.

Die drei Abo-Dienste blenden die Felder **API key** und Adresse aus. Embeddings bieten sie nicht. Installation und Anmeldung beschreibt [Abo-Verbindungen für Claude, ChatGPT und Grok](subscription-clis.md); dort steht auch der Planverbrauch.

Ein Aggregator ist ein Dienst, bei dem ein einziger Key Modelle vieler Firmen erreicht. OpenRouter und NanoGPT sind Aggregatoren. Ein Gateway ist ein Proxy, den du betreibst oder mietest und der genauso funktioniert.

## Hinweise zu den Diensten

### OpenAI

**OpenAI** betreibt die GPT-Modelle. Für GPT-Image-Bilder fügst du **OpenAI** hinzu und wählst in derselben Verbindung Modelle vom Typ **Bild**. Das gilt auch für die anderen Dienste, die mit demselben Key Bilder erzeugen.

### Anthropic

**Anthropic** betreibt die Claude-Modelle. Mit Prompt-Caching kann der Dienst den Anfang deines Prompts wiederverwenden, was lange Chats günstiger machen kann. Schalte es im Modell-Editor mit **Enable prompt caching** (Prompt-Caching aktivieren) ein. **Anthropic** bietet keine Embeddings (siehe [Embeddings](#embeddings)).

### Google Gemini und Google Vertex AI

**Google Gemini** betreibt die Gemini-Modelle über Google AI Studio. Es ist die einfachere der beiden Google-Optionen. Bei beiden Google-Optionen schaltet Marinara die einstellbaren Sicherheitsfilter von Google aus, außer für Kategorien, die du selbst unter **Eigene Parameter** festlegst. Die grundlegenden Schutzmaßnahmen von Google, etwa zum Schutz von Kindern, gelten weiterhin.

**Google Vertex AI** betreibt Gemini über ein Google-Cloud-Projekt und braucht mehr Einrichtung. Bearbeite die Adresse und ersetze `YOUR_PROJECT_ID` durch deine Projekt-ID. Ändere die Region, falls sie nicht `us-central1` lautet. Das Feld **API key** akzeptiert jede der folgenden Arten von Zugangsdaten, und Marinara erkennt, welche du eingefügt hast:

1. Einen Service-Account-JSON-Key (eine Datei von Google Cloud, die einen Service-Account benennt).
2. Ein OAuth-Zugriffstoken, zum Beispiel aus `gcloud auth print-access-token`.
3. Einen Vertex-API-Key. Google listet für diese Keys seine Modelle nicht auf, deshalb zeigt die Modellauswahl die eigene Liste von Marinara.

**Gemini 4 Argon**, **Gemini 4 Carbon** und **Gemini 4 Neon** laufen laut einem Hinweis im Code von Marinara, der der Dokumentation von Google folgt, nur an den Standorten `global`, `us` und `eu`, nicht in einer einzelnen Region wie `us-central1`. Um eines davon zu nutzen, setz die Adresse auf `https://aiplatform.googleapis.com/v1/projects/YOUR_PROJECT_ID/locations/global`. Bei einem anderen Standort gibt Google einen Fehler zurück, und Marinara zeigt ihn an.

### Cohere

**Cohere** nutzt seinen OpenAI-kompatiblen Endpunkt. Fügst du eine ältere Cohere-v2-Adresse ein, stellt Marinara sie für dich auf den Kompatibilitäts-Endpunkt um.

### OpenRouter

**OpenRouter** ist ein Aggregator mit zwei zusätzlichen Optionen im Modell-Editor:

- **Preferred provider** (bevorzugter Anbieter) zwingt die Weiterleitung zu genau einem benannten Backend. Der Name muss dem auf der OpenRouter-Modellseite entsprechen. Lass das Feld für automatische Weiterleitung leer.
- **Prompt-Caching aktivieren** markiert die Teile des Prompts, die das Modell für deine nächste Nachricht wiederverwenden kann, damit lange Chats weniger kosten. Für jedes Modell, das du einer OpenRouter-Verbindung hinzufügst, ist die Option anfangs eingeschaltet. Was markiert wird, hängt vom Modell ab:

| Modell | Was zwischengespeichert wird | Wie lange |
| --- | --- | --- |
| Claude | System-Prompt (bei einer Zusammenfassung in zwei Teilen, damit eine neue Zusammenfassung den Teil vor **Past Events** im Cache lässt), Chatverlauf bis **Cache-Tiefe** und neueste Nachricht | 5 Minuten, mit **Erweitertes Token-Caching (1 Stunde)** 1 Stunde |
| Qwen | Der System-Prompt und der Chatverlauf bis zur **Cache-Tiefe** | 5 Minuten |
| Gemini | Der System-Prompt | 5 Minuten |
| GPT-5.6 und neuer | Der System-Prompt, der Chatverlauf bis zu festen Punkten alle 10 Nachrichten, die mindestens **Cache-Tiefe** Nachrichten zurückliegen, und die neueste Nachricht | 30 Minuten |
| Ältere GPT-Modelle, DeepSeek, Grok, Kimi und andere | Der Dienst speichert von sich aus zwischen, mit oder ohne den Schalter | Vom Dienst festgelegt |

Marinara bittet OpenRouter außerdem, jeden Chat beim selben Backend zu belassen, damit der Cache deiner letzten Nachricht noch da ist. Das funktioniert auch bei ausgeschaltetem Schalter. **Bevorzugter Anbieter** legt stattdessen das Backend fest.

Wenn OpenAI selbst GPT-5.6 oder neuer ausführt, bleibt der Chatverlauf im Cache. Wenn Google Vertex das Modell ausführt, liest eine neue Nachricht nur den System-Prompt aus dem Cache. Der vollständige Prompt wird nur dann aus dem Cache gelesen, wenn du denselben Prompt unverändert erneut sendest. Andere Dienste, an die OpenRouter GPT weiterleitet, etwa Azure und Amazon Bedrock, wurden nicht getestet. Damit OpenRouter zuerst OpenAI versucht, setze das Feld **Bevorzugter Anbieter** des Modells auf `openai`. Wenn OpenAI eine Anfrage nicht annehmen kann, schickt OpenRouter sie unter Umständen trotzdem an einen anderen Dienst, und diese Nachricht liest den Chatverlauf erneut ohne Cache ein.

Caching spart am meisten, wenn der Anfang des Prompts zwischen Nachrichten gleich bleibt. Siehe [Prompt-Caching](../prompts/conditional-prompts.md#prompt-caching).

> **Hinweis:** In den Cache zu schreiben kostet mehr als eine normale Eingabe, etwa das 1,25-Fache für Claudes 5-Minuten-Cache und das 2-Fache für seinen 1-Stunden-Cache. Daraus zu lesen kostet deutlich weniger. Siehe OpenRouters [Anleitung zum Prompt-Caching](https://openrouter.ai/docs/guides/best-practices/prompt-caching).

### NanoGPT

**NanoGPT** ist ein Aggregator ohne eingebaute Modellliste. Nach dem Verbinden lädt die Auswahl die Modelle, die dein Konto nutzen kann. Sie liest den detaillierten Katalog von NanoGPT und kennzeichnet, welche Modelle dein Abonnement abdeckt:

| Kennzeichen | Bedeutung |
| --- | --- |
| **Tarif** | Im Abonnement enthalten, zum normalen Satz. |
| Ein höherer Satz wie **Tarif ×2** | Enthalten, aber jedes Token verbraucht entsprechend viel von deinem Kontingent. |
| **Kostenpflichtig** oder ein Preis | Nicht enthalten. Die Nutzung wird über dein bezahltes Guthaben abgerechnet. |
| Kein Kennzeichen | NanoGPT hatte keine Abonnementdaten dazu. |

#### Abonnementverbrauch

Mit einem NanoGPT-Abonnement kann die Verbindung dein aktuelles Kontingent anzeigen.

1. Klick in der Zeile der Verbindung auf **⋯**, wähl **Verbindung bearbeiten** und öffne **Usage and balance** (Nutzung und Guthaben).
2. Sind Abfragen von außen ausgeschaltet, klick auf **Turn on** (einschalten). Um einen Verwaltungs-Key hinzuzufügen, klick auf **Add a usage-only key** (Key nur für die Nutzung hinzufügen), füge ihn ein und klick auf **Show usage** (Nutzung anzeigen).
3. Schalte **Show the usage meter on the card** (Nutzungsanzeige auf der Karte zeigen) ein und speichere.

Die Anzeige zeigt deine wöchentlichen und täglichen Eingabetoken-Kontingente, jeweils mit dem Rest und dem Zeitpunkt der Zurücksetzung, zum Beispiel `42M remaining · resets in 4d`. Ein Kontingent, das NanoGPT nicht melden kann, erscheint als unbekannt, nicht als ungenutzt. Ein inaktives Abonnement wird ausdrücklich gekennzeichnet, statt als voll dargestellt zu werden. Die Aktualisierungsschaltfläche liest es erneut.

Zwei Zugangsdaten können die Nutzung lesen:

- **Management key** (empfohlen). Erstelle unter `https://nano-gpt.com/settings#management-api-tokens` einen Key nur für Nutzungsabfragen. Er liest Kontingente, kann aber keine Modelle ausführen und kein Guthaben ausgeben. Marinara speichert ihn verschlüsselt und sendet ihn nur an den Verwaltungsendpunkt von NanoGPT.
- **Dein API-Key**, der verwendet wird, wenn kein Management key gespeichert ist. Das funktioniert, aber die Kontingentabfrage nutzt dann einen Key, mit dem sich dein Guthaben ausgeben lässt.

Dieselbe Anzeige erscheint unter dem Kontextbalken in der Verbindungsauswahl eines Chats und in dessen Einstellungen unter **Connection** (Verbindung). Sie erscheint nur, wenn das Modell des Chats ein NanoGPT-Modell mit eingeschalteter Anzeige ist, und nicht bei **Shuffle** (Zufallsauswahl).

### xAI / Grok

**xAI / Grok** betreibt die Grok-Modelle. Grok 4.6 und 4.7 haben ein Kontextfenster von 500.000 Tokens und Reasoning bis **Extra high**. Sie unterstützen die Chat-Tools einschließlich **Web Search** (Websuche), sodass Suchergebnisse in die fertige Antwort einfließen können.

### Arli AI

**Arli AI** ist ein gehosteter Chat-Dienst ohne eingebaute Modellliste. Nach dem Verbinden lädt die Auswahl seine Modelle. Für Bilder von Arli AI fügst du **Arli AI** hinzu und wählst in derselben Verbindung Modelle vom Typ **Image**.

### Z.AI

**Z.AI** stellt GLM-Modelle (GLM 5.4, GLM 5.3, GLM 5.3 Flash und frühere) über seine API bereit. GLM 5.2, 5.3 und 5.4 akzeptieren **Max.** als Reasoning-Stufe. Die Standardadresse ist nutzungsabhängig abgerechnet. Der Coding Plan verwendet einen anderen Endpunkt; sein Schlüssel funktioniert hier möglicherweise nicht.

Um einen Key des GLM Coding Plan zu nutzen, setze in der Verbindung **Adresse** auf `https://api.z.ai/api/coding/paas/v4`. GLM 5.4 denkt immer; **Reasoning-Aufwand** bietet **Niedrig**, **Hoch** und **Max.**, kein **Aus**.

### DeepSeek

**DeepSeek** stellt `deepseek-flash` und `deepseek-v4-pro` bereit. DeepSeek denkt standardmäßig nach. **Reasoning-Aufwand** nutzt hier die eigenen Stufen von DeepSeek, und **Aus** schaltet das Nachdenken für diese Anfrage ab. Eine Anfrage mit **Mittel** behandelt DeepSeek wie **Hoch**. Die Gedanken des Modells erscheinen in der Antwort in der üblichen Gedankenanzeige.

Manche Parameter gelten nicht, deshalb lässt das Panel sie weg: **Ausführlichkeit**, **Top K** und die Wiederholungsstrafen sind abgeschafft und werden ignoriert. **Temperatur** siehst du nur, wenn das Nachdenken aus ist. **Top P** siehst du bei `deepseek-v4-pro`, wenn das Nachdenken aus ist, und bei `deepseek-flash`, wenn es an ist.

Verbinde DeepSeek über seine eigene Kachel, statt **OpenAI** auf die Adresse von DeepSeek zu richten. Der OpenAI-Dienst erwartet die Modelle von OpenAI. Bei einem DeepSeek-Modell blendet er deshalb die Regler für die Generierung aus und sendet fast keine deiner Einstellungen mit.

Außerhalb seiner Spitzenzeiten berechnet DeepSeek den halben Preis. Um den aktuellen Preis und den Zeitpunkt des Wechsels zu sehen, klick in der Zeile des Kontos auf **⋯**, wähle **Konto bearbeiten** und sieh unter **Nutzung und Guthaben** nach. Zeigt Marinara neben einem DeepSeek-Modell einen Preis an, ist es der aktuell geltende.

### AI Horde

**AI Horde** ist ein kostenloses Netzwerk, in dem Freiwillige Modelle auf ihren Computern betreiben. Die Kachel richtet eine **OpenAI-kompatibel**-Verbindung mit der AI-Horde-Adresse ein.

**API-Schlüssel** enthält anfangs den anonymen Schlüssel `0000000000`, der ohne Konto funktioniert. Anonyme Anfragen warten am längsten. Ein kostenloser Schlüssel von `aihorde.net/register` verkürzt die Wartezeit. Wenn du deinen Computer bereitstellst, verdienst du Kudos (Horde-Punkte für höhere Priorität).

Ohne Kudos begrenzt AI Horde auch, wie lang eine Antwort und ein Prompt (alles, was Marinara mit deiner Nachricht mitschickt) sein dürfen. Die Grenzen werden kleiner, wenn im Netzwerk viel los ist. Marinara fragt dann von selbst noch einmal an: mit einer kürzeren Antwort und, falls der Prompt zu lang ist, ohne die ältesten Nachrichten.

Die Modellliste zeigt die gerade betriebenen Modelle und ändert sich oft. Antworten dauern je nach Warteschlange Sekunden bis Minuten. Bei Zeitüberschreitung versuch ein anderes Modell oder erhöhe die Serverlimits (siehe [Zeitlimits](#timeouts)).

### BeaverNet

**BeaverNet** ist ein kostenloses Gemeinschaftsnetzwerk: Menschen mit freien Grafikkarten betreiben Modelle für alle. Die Kachel erstellt eine **OpenAI-kompatibel**-Verbindung mit der BeaverNet-Adresse. Erstelle einen kostenlosen Schlüssel unter `net.beaverai.org/connection`.

### OpenAI-compatible

**OpenAI-kompatibel** verbindet einen Server oder Proxy, der das OpenAI-Anfrageformat annimmt, etwa Ollama, LM Studio oder KoboldCpp. In der Liste **Neue Verbindung** heißt die Kachel **OpenAI-kompatible Adresse**. Bei den meisten lokalen Servern kann der Key leer bleiben. Die Adresse trägst du selbst ein: die `/v1`-Adresse des Servers oder seine vollständige Chat-Adresse mit der Endung `/chat/completions`. Unterstützt werden nur Chat Completions; der Server wendet seine eigene Chat-Vorlage an. Siehe [Ein lokales oder selbst gehostetes Modell verbinden](local-self-hosted.md). Das kleine Modell, das Marinara selbst betreibt, beschreibt [Sidecar einrichten](local-model.md).

## Bilder und Video

NovelAI ist vorerst nur ein Bilddienst: Es gibt dafür keine Chat-Kachel.

Unter **Bilder und Videos** hat jede Kachel ihre eigene Adresse und ihre eigene Regel dazu, ob ein Key nötig ist. Die Kacheln sind NovelAI, Venice.ai, Atlas Cloud, fal.ai, SpicyAPI, Pollinations, Stable Horde, Seedance 2.0, Kling und lokale Server: ComfyUI, SD Web UI (AUTOMATIC1111 / Forge), SwarmUI, RunPod Serverless (ComfyUI), Draw Things und Block Entropy. Draw Things, ComfyUI, SwarmUI, SD Web UI und RunPod tragen das Kennzeichen **Selbst gehostet**.

Bild- und Videomodelle von OpenAI, OpenRouter, xAI, NanoGPT, Arli AI, Z.AI und Google kommen aus deiner Chat-Verbindung für diesen Dienst. Füge die Chat-Verbindung hinzu und wähle darin Modelle vom Typ **Image** oder **Video**.

**Kling** braucht einen API-Key von [kling.ai/dev/api-key](https://kling.ai/dev/api-key) und im Voraus bezahlte Einheiten. Ein Abonnement der Kling-App enthält sie nicht. Siehe [Kling-Modelle](../media/scene-video.md#kling-models).

Siehe [Anbieter für Bildgenerierung und Einrichtung](../media/image-providers.md) und [Szenenvideos generieren](../media/scene-video.md).

## Decision

Im Tab **Entscheidung** stehen die Kacheln **TypeSafe** (Standardadresse `https://api.typesafe.ai`), **Own decision server** (eigener Decision-Server) und **Built-in model (decisions)**. Der Tab listet außerdem **NanoGPT**, **OpenRouter** und **Google Gemini** auf, die eigene Decision-Modelle anbieten (siehe [Über NanoGPT](decision-models.md#through-nanogpt) und [Über OpenRouter oder Google Gemini](decision-models.md#through-openrouter-or-google-gemini)). Andere Chat-Dienste, die das Chatformat von OpenAI nutzen, können ebenfalls Decisions beantworten, aber nur mit einem Modell, das Log-Wahrscheinlichkeiten liefert (Werte für jede mögliche Antwort). Ein Decision-Modell beantwortet Ja/Nein-Fragen zu deinem Chat. Siehe [Decision-Modelle](decision-models.md).

## Audio

Unter **Voice** spricht ein Audiodienst Charakterstimmen und Erzähltext. Wähle eine **Audio source** (Audioquelle):

| Quelle | Was sie ist |
| --- | --- |
| ElevenLabs | Charakterstimmen und Erzähltext. |
| OpenAI-kompatibel | Jeder Server, der das Sprachformat von OpenAI nachbildet, sowie OpenRouter, Mistral und NanoGPT. Seine Adresse kann die vollständige Sprach-URL mit der Endung `/audio/speech` sein. |
| PocketTTS | Ein kostenloser Sprachserver, den du auf deinem eigenen Rechner betreibst. |
| xAI Voice | Der Sprachdienst von xAI. |

Der Typfilter **Stimme** unter **Hinzufügen** listet **ElevenLabs**, **PocketTTS**, **Eigener Sprachserver**, **Eingebautes Modell (TTS)**, sofern dein Rechner es ausführen kann, und die Chat-Dienste, deren Key auch Sprachausgabe bezahlt: OpenRouter, Mistral, xAI und NanoGPT. OpenAI gehört nicht dazu, weil es seine Sprachmodelle am 6. Januar 2027 [abschaltet](../media/tts-setup.md#set-the-address-key-and-model). **Eigener Sprachserver** ist ein OpenAI-kompatibler Sprachserver, den du selbst betreibst, etwa Kokoro oder AllTalk, mit einer **Serveradresse** und einem optionalen Key. Siehe [Dein eigener Sprachserver](../media/tts-setup.md#your-own-speech-server).

Jede Quelle trägt eine Standardadresse und ein Standardmodell ein. **Default voice** (Standardstimme) ist die Stimme, die gilt, solange nichts Spezifischeres festgelegt ist, etwa eine eigene Stimme pro Charakter. **Request timeout (seconds)** legt fest, wie lange Marinara auf eine gesprochene Zeile wartet. Erhöhe den Wert bei einem langsamen Sprachserver.

Um die Sprachverbindung zu wählen, die Marinara standardmäßig nutzt, klick auf der Verbindungen-Seite unter dem Hauptmodell auf **Aufgaben ›** und dann auf **Stimme (Text to Speech)**. Damit Nachrichten vorgelesen werden, wähl sie als **Quelle** in der Karte **Sprachausgabe**. Siehe [Text to Speech (TTS) einrichten](../media/tts-setup.md) und [Eine Audioverbindung nutzen](../media/tts-setup.md#use-a-voice-model-from-a-connection).

<a id="music--sound-effects"></a>

## Musik und Soundeffekte

Dieser Verbindungstyp erzeugt Instrumentalmusik und Soundeffekte, getrennt von Sprache. Um eine Verbindung hinzuzufügen, klick unter **Bibliothek → Verbindungen → Neue Verbindung** auf **Musik** und dann auf **ElevenLabs**, **SunoAPI** oder **Eigener Musikserver**. Siehe [Eine Verbindung für Musik & Soundeffekte hinzufügen](connecting-to-a-provider.md#adding-a-music--sound-effects-connection). Auch ein Upgrade (siehe unten) oder ein Import kann eine solche Verbindung anlegen. Du bearbeitest sie mit **Modell bearbeiten**, wählst dort ihren Dienst und schaltest **Musikgenerierung**, **Soundeffektgenerierung** oder beides ein. Die Game-Einrichtung fragt unter **Verbindung für Musik & Soundeffekte** danach; standardmäßig ist **Standardverbindung für Musik & Soundeffekte verwenden** ausgewählt.

Die Dienste:

- **ElevenLabs**: Standardadresse `https://api.elevenlabs.io`. Braucht einen ElevenLabs-Key. Musik und Soundeffekte haben getrennte Modellfelder. ElevenLabs stellt `music_v1` am 31. Januar 2027 und `eleven_text_to_sound_v2` am 1. März 2027 ein. Nennt dein Konto noch eines davon, fragt Marinara stattdessen `music_v2_5` oder `eleven_text_to_sound_v3` an und behält deine vorhandenen Titel.
- **SunoAPI**: Standardadresse `https://apibox.erweima.ai`. Braucht einen Key von [sunoapi.org](https://sunoapi.org/) und, wenn Musik eingeschaltet ist, eine öffentliche HTTPS-Adresse unter **SunoAPI music callback URL** (Callback-URL für SunoAPI-Musik). Das ist der eigene Dienst von SunoAPI, nicht die Anmeldung mit einem Suno-Abo.
- **Eigener kompatibler Server** (**Eigener Musikserver** unter **Neue Verbindung**): die Adresse deines Servers. Braucht einen ausdrücklich angegebenen Endpunktpfad für Musik oder Soundeffekte und ein unterstütztes Anfrageformat. Siehe [kompatible Audio-Schnittstellen](../media/tts-setup.md#game-music-and-sound-effects-on-a-compatible-audio-server).

Hinweise:

- SunoAPI braucht die Callback-Adresse, obwohl Marinara selbst prüft, wann der Titel fertig ist. Die Adresse stellst du bereit. Marinara erstellt keine.
- Musikstil-Prompts dürfen bis zu 1.000 Zeichen lang sein, Soundeffekt-Prompts bis zu 500.
- Jede Anfrage kann bei deinem Anbieter Geld kosten. Siehe die [Musik-API](https://docs.sunoapi.org/suno-api/generate-music) und die [Soundeffekt-API](https://docs.sunoapi.org/suno-api/generate-sounds). SunoAPI-Soundeffekte wurden noch nicht mit einem kostenpflichtigen Konto geprüft.

Beim Upgrade bekommt jede Audio-Verbindung mit eingeschalteter Generierung eine separate Verbindung für Musik & Soundeffekte. Ältere eigenständige ElevenLabs-Einstellungen für Game können eine eigene erzeugen, sodass du mehr als eine sehen kannst. Sprachverbindungen und Stimmenzuweisungen bleiben unverändert, und gespeicherte Game-Konto-IDs ändern sich nicht. Die Generierung funktioniert nur, wenn die passende migrierte Verbindung verfügbar ist und darin die Option für Musik oder Soundeffekte eingeschaltet ist. Wähle andernfalls eine andere geeignete Verbindung. Entfernst du eine migrierte Verbindung, wird sie beim Neustart nicht neu angelegt. Aus einem Profil wiederhergestellte Endpunkte bleiben unverfügbar, bis du sie lokal geprüft und gespeichert hast.

Schalte generiertes Audio für jedes Game einzeln ein, oder schalte **Sound-Cues** in den Befehlseinstellungen von Roleplay ein, um `[sound: description="..."]` zu verwenden. Gacha Forge hat eine eigene Einstellung für generatives Audio. Die mitgelieferten Game-Sounds bleiben verfügbar, wenn die Generierung aus ist.

## Embeddings

Embeddings verwandeln Text in Zahlenlisten, damit Marinara verwandten Text finden kann. Sie treiben die semantische Suche in Lorebooks und Memory Recall an. Bei den meisten Chat-Diensten kannst du im Fenster **Modell bearbeiten** des Modells unter **Mehr** → **Semantische Suche (Embeddings)** ein Embedding-Modell und optional eine **URL des Embedding-Endpunkts** angeben.

**Anthropic**, **Claude (Subscription)**, **OpenAI (ChatGPT)** und **Grok CLI (Subscription)** können keine Embeddings erzeugen. Nutze dort das Dropdown-Menü **Embedding provider** (Embedding-Anbieter), um eine andere Verbindung mitzuverwenden, etwa eine OpenAI-kompatible, **Google Gemini** oder das **Built-in model** (eingebautes Modell).

Um eine Embedding-Quelle für alle Verbindungen ohne eigene Embedding-Einstellungen zu verwenden, klick auf der Verbindungen-Seite unter dem Hauptmodell auf **Aufgaben ›** und dann auf **Embeddings**. **Keine (eingebautes lokales Modell)** behält das eingebaute Embedding-Modell. Das eigene Embedding-Modell oder die **Embedding-Verbindung** eines Kontos hat weiterhin Vorrang. Vektorisiere nach einer Änderung deine Lorebooks und Erinnerungen erneut. Siehe [Semantische Suche für Lorebooks](../lorebooks/semantic-search.md).

<a id="built-in-embedding-model"></a>

### Integriertes Embedding-Modell

Marinara kann ein Embedding-Modell ohne Konto auf deinem eigenen Computer ausführen. Öffne **Bibliothek → Verbindungen**, dann **Auf diesem Gerät → Embeddings**, wähle unter **Modell** ein Modell und lade es herunter. **Für Embeddings verwenden** weist es der Aufgabe **Embeddings** zu.

| Modell | Download | Gut geeignet für |
| --- | --- | --- |
| Qwen3-Embedding-0.6B (**Empfohlen**) | 0,64 GB | Beste Ergebnisse bei Text, lange Texte |
| EmbeddingGemma-300M | 0,33 GB | Kleinere Computer, kürzere Texte |
| Nemotron-3.5-Embed-1B | 2,06 GB | Text und Bilder |

Nemotron-3.5-Embed-1B liest auch Bilder. Wenn du es als Modell für **Embeddings** nutzt, findet [Knowledge Retrieval](../agents/knowledge-sources.md#search-files-by-page) PDF-Seiten anhand ihres Bildinhalts, [Ressourcen nach Bedeutung finden](../game/game-assets.md#match-assets-by-meaning) berücksichtigt Hintergrundbilder, die [Wiederverwendung von Hintergründen](../media/scene-backgrounds.md) berücksichtigt deine Bibliotheksbilder, der [Background-Agent](../roleplay/backgrounds.md) kann Bibliotheksbilder mit unlesbaren Namen auswählen, die [Hintergründe-Seite](../appearance/chat-backgrounds.md#find-pictures-by-what-they-show) der Bibliothek findet Bilder anhand ihres Inhalts, und [Emojis und Sticker](../conversation/emoji-stickers-gifs.md) werden anhand ihrer Bilder angeboten. Es braucht mehr Arbeitsspeicher (etwa 3,6 GB während der Arbeit) und liest ein Bild auf einem Prozessor in etwa 10 bis 15 Sekunden, auf einer Grafikkarte schneller. Beim Herunterladen wird auch das neuere llama.cpp-Programm mitgeladen, das die Decision-Modelle nutzen, falls es auf deinem Computer noch nicht vorhanden ist. Polnisch wird nicht unterstützt.

Der Modellwechsel ist sicher: Marinara mischt nie Vektoren zweier Modelle. Vektorisiere deine Lorebooks und Erinnerungen nach dem Wechsel erneut. Dateiseiten, der Asset-Abgleich und Hintergrundbilder werden von selbst neu aufbereitet.

### Integriertes Embedding-Modell

Marinara kann ein Embedding-Modell ohne Konto auf deinem eigenen Computer ausführen. Öffne **Verbindungen**, geh zum Tab **Integriert** und öffne **Built-in model**. Scrolle zu **Built-in model (embeddings)**, wähle unter **Modell** ein Modell und lade es herunter. **Für Embeddings verwenden** weist es der Aufgabe **Embeddings** zu.

| Modell | Download | Gut geeignet für |
| --- | --- | --- |
| Qwen3-Embedding-0.6B (**Empfohlen**) | 0,64 GB | Beste Ergebnisse bei Text, lange Texte |
| EmbeddingGemma-300M | 0,33 GB | Kleinere Computer, kürzere Texte |
| Nemotron-3.5-Embed-1B | 2,06 GB | Text und Bilder |

Nemotron-3.5-Embed-1B liest auch Bilder. Wenn du es als Modell für **Embeddings** nutzt, findet [Knowledge Retrieval](../agents/knowledge-sources.md#search-files-by-page) PDF-Seiten anhand ihres Bildinhalts, [Ressourcen nach Bedeutung finden](../game/game-assets.md#match-assets-by-meaning) berücksichtigt Hintergrundbilder, die [Wiederverwendung von Hintergründen](../media/illustrator-agent.md#check-pictures-with-a-decision-model) berücksichtigt deine Bibliotheksbilder, der [Background-Agent](../roleplay/backgrounds.md) kann Bibliotheksbilder mit unlesbaren Namen auswählen, die [Hintergründe-Seite](../appearance/chat-backgrounds.md#find-pictures-by-what-they-show) der Bibliothek findet Bilder anhand ihres Inhalts, und [Emojis und Sticker](../conversation/emoji-stickers-gifs.md) werden anhand ihrer Bilder angeboten. Es braucht mehr Arbeitsspeicher (etwa 3,6 GB während der Arbeit) und liest ein Bild auf einem Prozessor in etwa 10 bis 15 Sekunden, auf einer Grafikkarte schneller. Beim Herunterladen wird auch das neuere llama.cpp-Programm mitgeladen, das die Decision-Modelle nutzen, falls es auf deinem Computer noch nicht vorhanden ist. Polnisch wird nicht unterstützt.

Der Modellwechsel ist sicher: Marinara mischt nie Vektoren zweier Modelle. Vektorisiere deine Lorebooks und Erinnerungen nach dem Wechsel erneut. Dateiseiten, der Asset-Abgleich und Hintergrundbilder werden von selbst neu aufbereitet.

<a id="timeouts"></a>

## Zeitlimits

Langsame Modelle können an die Zeitlimits des Servers für Chat-Antworten und Agentenaufrufe stoßen. Um sie zu erhöhen, öffne **Einstellungen → Erweitert → Zeitlimits für Anfragen**. Siehe [Server-Konfiguration](../CONFIGURATION.md#timeouts).

## Verwandte Anleitungen

- [Verbindung zu einem KI-Anbieter herstellen](connecting-to-a-provider.md)
- [Abo-Verbindungen für Claude, ChatGPT und Grok](subscription-clis.md)
- [Ein lokales oder selbst gehostetes Modell verbinden](local-self-hosted.md)
- [Anbieter für Bildgenerierung und Einrichtung](../media/image-providers.md)
- [Szenenvideos generieren](../media/scene-video.md)
- [Decision-Modelle](decision-models.md)
- [Text to Speech (TTS) einrichten](../media/tts-setup.md)
