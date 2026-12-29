# Von SillyTavern umsteigen

Das meiste, was du in SillyTavern genutzt hast, gibt es auch in Marinara Engine (ab hier Marinara), manchmal unter einem anderen Namen. Such in der Tabelle den Begriff, den du kennst. Klick dann auf **Zeig es mir**, um die passende Stelle in der App zu öffnen, oder auf den Namen, um die Anleitung zu lesen.

Du kannst auch den SillyTavern-Begriff in die Suche eingeben (**Strg+K**, oder auf dem Handy auf den Titel tippen). „chat completion preset“, „world info“, „regex“ und „author's note“ führen alle zur entsprechenden Marinara-Funktion.

Wie du deine Charaktere, Chats, Presets und World Info übernimmst, steht unter [Aus SillyTavern importieren](importing-from-sillytavern.md). Chats behalten ihre Nachrichtendaten, Author's Note, Persona, Chat-Variablen und Gedankengänge, Presets ihre Sampler-Einstellungen. Lorebooks bleiben mit den Charakteren und Personas verknüpft, zu denen sie gehörten.

## Gleiche Funktion, Marinara-Name

| In SillyTavern | In Marinara | Wo | |
| --- | --- | --- | --- |
| Chat-Completion-Presets, AI Response Configuration (Sampler) | [Presets](../prompts/presets.md) | Bibliothek → **Voreinstellungen**. Temperatur, Top P/K, Min P und die Penalties stehen unter **Parameter** des Presets | [Zeig es mir](#show-presets) |
| Prompt Manager | [Preset-Abschnitte](../prompts/presets.md) | Bibliothek → **Voreinstellungen**, ein Preset öffnen → **Prompt-Reihenfolge** | [Zeig es mir](#show-presets) |
| Gespeicherte Chat-Konfigurationen, Chat-Standardwerte | [Chat-Setups](../chats/settings-profiles.md) | Bibliothek → **Chat-Setups**, oder Neues Roleplay → **Chat-Setup verwenden** | [Zeig es mir](#show-settingsProfiles) |
| World Info, World Book | [Lorebooks](../lorebooks/overview.md) | Bibliothek → **Lorebooks** | [Zeig es mir](#show-lorebooks) |
| Author's Note | [Autorennotizen](../roleplay/getting-started.md#authors-notes) | Chat-Einstellungen → **Autorennotizen** | [Zeig es mir](#show-authorsNotes) |
| Regex | [Regex-Skripte](../extending/regex-scripts.md) | Bibliothek → **Regex-Skripte** | [Zeig es mir](#show-regexScripts) |
| Gruppenchats | [Gruppenchats](../chats/group-chats.md) | Füge einem Chat zwei oder mehr Charaktere hinzu | [Zeig es mir](#show-groupChats) |
| Charakterkarten, alternative Begrüßungen | [Charakterkarten](../characters/import-export.md) | Bibliothek → **Charaktere** → **Importieren**. Alternative Begrüßungen werden zu Swipes der ersten Nachricht | |
| Quick Replies | [Schnellantworten und Slash-Befehle](../chats/guided-and-impersonate.md) | Einstellungen → **Chatten** → **Nachrichtenbox** → **Schnell-Antworten** (anfangs an), oder gib `/` ein | [Zeig es mir](#show-quickReplies) |
| Erweiterungen (Summarize, Image Generation…) | [Agenten](../agents/agents-overview.md) | Bibliothek → **Agenten**, dann pro Chat einschalten | [Zeig es mir](#show-agents) |
| Summarize, Vector Storage | [Erinnerungsabruf und Zusammenfassungen](../agents/memory.md) | Chat-Einstellungen → **Memory Recall** | [Zeig es mir](#show-memory) |
| Data Bank | [Wissensquellen](../agents/knowledge-sources.md) | Bibliothek → **Agenten** → **Knowledge Retrieval** oder **Knowledge Router**, dann pro Chat einschalten (Roleplay) | [Zeig es mir](#show-knowledgeSources) |
| API-Verbindungen, Verbindungsprofile | [Verbindungen](../connections/connecting-to-a-provider.md) | Bibliothek → **Verbindungen** | [Zeig es mir](#show-connections) |
| Prompt Itemization | [Prompt ansehen](../chats/peek-prompt.md) | Die neueste KI-Antwort → **⋯** → **Prompt ansehen** | [Zeig es mir](#show-peekPrompt) |
| AIO Prompt Viewer-Erweiterung | [AIO](../prompts/prompt-viewer.md) | Die Schaltfläche **AIO** (🥞) in der oberen Leiste, oder such nach `aio` | |
| Checkpoints, Verzweigungen | [Verzweigungen](../chats/branches.md) | Eine Nachricht → **Ab hier verzweigen** | [Zeig es mir](#show-branches) |
| Swipes, erneut würfeln | [Swipes](../chats/messages.md) | Die Pfeile unter einer Antwort oder wische auf einem Touchscreen | [Zeig es mir](#show-swipes) |
| Persona-Verwaltung | [Personas](../characters/personas.md) | Bibliothek → **Personas** | [Zeig es mir](#show-personas) |
| UI-Themes, eigenes CSS | [Themes und CSS-Themes](../appearance/custom-css-themes.md) | Einstellungen → **Darstellung** | [Zeig es mir](#show-themes) |

**Zeig es mir** öffnet die Seite oder startet den Schritt, wenn das möglich ist. Für Funktionen innerhalb eines Chats (Prompt ansehen, Erinnerungen) öffne zuerst einen Chat; andernfalls öffnet sich die Anleitung. Bei Author’s Note öffnet sich die Anleitung, die erklärt, wo du die Funktion in den Chat-Einstellungen findest.

Um den gesamten Prompt vor dem Senden zu sehen und jeden Teil direkt zu bearbeiten, öffne **AIO** (die Schaltfläche 🥞 in der oberen Leiste). Siehe [AIO: Alles-in-einem-Prompt-Ansicht](../prompts/prompt-viewer.md).

## Was anders funktioniert

- **Presets.** Ein Preset öffnet sich als Seite. Links liegen seine Einstellungen unter **Übersicht**, **Modus-Prompts**, **Variablen**, **Parameter** und **Regex**. Darunter listet **Prompt-Reihenfolge** seine Abschnitte auf, wie SillyTaverns Prompt Manager.
- **Keine Instruct- oder Kontextvorlagen.** Marinara sendet Chat-Nachrichten, und der Server des Modells wendet dessen eigene Vorlage an. Unter SillyTaverns **Advanced Formatting** gibt es daher nichts auszuwählen. Die Abschnitte eines Presets ersetzen den Story-String.
- **Sampler.** Die Einstellungen eines Presets sind die Anfangswerte für Chats, die es verwenden. Werte an der Verbindung oder im Chat haben Vorrang. Maximale Antwortlänge und Kontextgröße gehören zur Verbindung. Für Top A und Repetition Penalty gibt es hier keine Einstellung.
- **Autorennotizen.** Sie werden in der eingestellten Tiefe in den Chat eingefügt, alle N Nachrichten nach SillyTaverns Zählweise. Mit der Rolle **System** und **Nachbearbeitung der Nachrichten** auf **Merge same-role messages** (Standard) werden sie innerhalb der Nachricht gesendet, hinter der sie landen – deiner oder der KI-Nachricht. Mit der Rolle **Benutzer** oder **Assistent** werden sie deiner Nachricht oder der Charakternachricht in dieser Tiefe hinzugefügt, statt als eigene Nachricht. **Prompt ansehen** kennzeichnet ihre Position.
- **Gruppenchats.** In Roleplay spricht standardmäßig ein Erzähler für alle Charaktere, was weniger Tokens verbraucht. Damit wie in SillyTavern jeder Charakter der Reihe nach antwortet, öffne Chat-Einstellungen → **Gruppenchat** und wechsle den Modus. Aus SillyTavern importierte Gruppen verwenden bereits den Modus **Einzeln**.
- **Tasten.** In Roleplay fügt Enter eine neue Zeile ein, **Ctrl+Enter** sendet. In Conversation und Game sendet Enter. Mit **Sende auf Enter** unter Einstellungen → **Chatten** → **Nachrichtenbox** änderst du das pro Modus. Die Pfeiltasten wechseln erst dann zwischen Swipes, wenn du im selben Tab unter **Bearbeiten & Swipes** die Option **Mit Pfeil links/rechts zwischen Swipes wechseln** einschaltest. Um SillyTaverns Tastenbelegung mit einem Klick zu übernehmen, schalte **SillyTavern-Tasten verwenden** unter Einstellungen → **Chatten** → **Nachrichtenbox** ein (oder suche in den Einstellungen oder mit **Ctrl+K** nach „SillyTavern-Tasten“). Das schaltet beide Optionen ein; beim Ausschalten werden beide auf die Standardwerte zurückgesetzt. Der Ordnerimport bietet dieselbe Option (siehe [Einen SillyTavern-Ordner importieren](importing-from-sillytavern.md#import-a-sillytavern-folder)).
- **Schnellantworten.** Hier sind das Aktionen neben **Senden**, die du mit einem Klick ausführst: **Nur posten**, **Antwort leiten** und **Verkörpern**, in Roleplay außerdem **Impersonate als Entwurf** (oder **Impersonate und senden**, je nachdem, was **Verkörpern** nicht tut). Sie sind anfangs an, in der Schaltfläche mit den drei Punkten neben **Senden**. Unter Einstellungen → **Chatten** → **Nachrichtenbox** kannst du mit **Schnell-Antworten** festlegen, welche erscheinen, oder sie ausblenden. Unter **Eigene Schnellantworten** erstellst du mit **Hinzufügen** eigene Schaltflächen, die eine feste Nachricht, ein Makro oder einen Slash-Befehl senden. SillyTaverns Quick-Reply-Sets werden nicht importiert.
- **World-Info-Einstellungen.** SillyTavern speichert Suchtiefe, Rekursion und Budget in seinen globalen World-Info-Einstellungen. Hier hat jedes Lorebook eigene Werte. Ein Ordnerimport übernimmt SillyTaverns Einstellungen in die importierten Lorebooks. Eine einzelne World-Info-Datei erhält die Suchtiefe 2 bei ausgeschalteter rekursiver Suche, sofern ihre Einträge nicht die Rekursionsschalter verwenden. Der Import zeigt an, welche Einstellung gilt.
- **Charakter-Regex.** Die Regex-Skripte einer Karte bleiben auf diesen Charakter beschränkt. Chats mit diesem Charakter starten mit **Zugeordnete Regex-Skripte** auf **Exklusiv**, sofern dein Preset oder gespeichertes Chat-Layout keinen anderen Modus festlegt. So ändern die Skripte wie in SillyTavern die Nachrichten dieses Charakters. Siehe [Regex-Skripte](../extending/regex-scripts.md#the-per-chat-scoped-regex-scripts-setting).
- **Standard-Regex.** Jede Installation enthält das globale Skript **Clean HTML (Outgoing Prompt)**, das HTML aus den an die KI gesendeten Inhalten entfernt. Die Nachrichten zeigen ihr HTML weiterhin. Bei einer Karte, deren Formatierung in HTML steckt, wie es auf Chub häufig vorkommt, wird der Text ohne dieses HTML gesendet. Schalte das Skript unter Bibliothek → **Regex-Skripte** aus, wenn die KI das HTML einer Karte sehen muss.
- **Drei Chat-Modi.** Marinara unterteilt Chats in **Conversation** (Nachrichten wie in einem Messenger), **Roleplay** (lange Szenen mit Erzähltext) und **Game** (ein Game Master leitet eine Welt mit Regeln). Bei jedem neuen Chat wählst du den Modus, und die Einrichtung zeigt nur, was dieser Modus verwendet.
- **Einen Chat starten.** Ein neuer Chat öffnet eine kurze Einrichtung. Speichere eine häufig verwendete Einrichtung als Chat-Setup. Dann geht es beim nächsten Mal in einem Schritt: **Chat-Setup verwenden**, dann **Übernehmen und starten**. Markiere ein Chat-Setup mit einem Stern, um es zum Standard für neue Chats dieses Modus zu machen.
- **Die Suche findet alles.** **Ctrl+K** findet Chats, Charaktere, Einstellungen und Anleitungen, führt Befehle aus und beantwortet Fragen mit Professor Maris Hilfe.
- **Professor Mari.** Marinaras eingebaute Assistentin beantwortet Fragen zur App und kann Charaktere, Lorebooks und Agenten für dich erstellen. Öffne sie auf der Startseite.

<a id="not-available-or-different"></a>

## Nicht verfügbar oder anders umgesetzt

| In SillyTavern | In Marinara |
| --- | --- |
| STscript (Pipes, Variablen, Closures, `/run`) | Ein fester Satz von [Slash-Befehlen](../chats/slash-commands.md). Sie lassen sich nicht verketten und führen keine Skripte aus. Für wiederkehrende Texte nutze eine eigene Schnellantwort oder ein Makro. |
| Logit Bias | Nicht verfügbar. |
| CFG (Classifier-Free Guidance) | Nicht verfügbar. |
| Text-Completion-APIs, Instruct- und Kontextvorlagen | Nur Chat Completion. Lokale Server nutzen ihren Chat-Endpunkt, der die eigene Vorlage des Modells anwendet. |
| Position der Author's Note | Die Notiz wird immer in ihrer festgelegten Tiefe in den Chat eingefügt. Importierte Notizen behalten ihre Tiefe, Häufigkeit und Rolle, und der Import nennt Chats, deren Notiz SillyTavern vor oder nach dem Story-String platziert hat. |
| Makros | Die gängigen funktionieren genauso, etwa `{{char}}`, `{{user}}`, `{{random:a,b,c}}`, `{{random::a::b}}`, `{{pick}}`, `{{roll}}`, `{{setvar}}` und `{{getvar}}`. Chat-Variablen werden mit importierten Chats übernommen. Makros für Funktionen, die Marinara nicht hat, etwa STscript, haben keine Entsprechung. Die vollständige Liste findest du unter [Prompt-Makros](../prompts/macros.md). |

## Verwandte Anleitungen

- [Aus SillyTavern importieren](importing-from-sillytavern.md)
- [Chat-Setups](../chats/settings-profiles.md)
- [Chat-Einstellungen](../chats/chat-settings.md)
