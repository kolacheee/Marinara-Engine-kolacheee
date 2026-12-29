# Die Persona für einen Chat auswählen

Jeder Chat hat seine eigene Persona: die Charakterkarte, die dich vertritt. Du kannst sie in den Chat-Einstellungen auswählen, beim Anlegen des Chats oder mit einem Schnellwechsler neben dem Nachrichtenfeld.

Bevor du anfängst: Erstelle eine Persona. Siehe [Personas](personas.md).

Die Auswahl gilt nur für diesen Chat, verschiedene Chats können also verschiedene Personas verwenden. Wähle **None** (keine), um keine Persona zu verwenden. Die KI nennt dich dann „User“ und erhält keine Persona-Angaben. Das gilt in Conversation, Roleplay und Game Mode.

## Im geöffneten Chat schnell wechseln

Das ist der schnellste Weg. Am Computer ist die Persona-Schaltfläche die kleine runde Avatar-Schaltfläche neben dem Nachrichtenfeld. Ihr Tooltip zeigt den Namen der Persona oder **Persona wählen**, wenn keine gesetzt ist (die Schaltfläche zeigt dann ein Personensymbol). Im geöffneten Menü steht in der Zeile **Keine** der Text **Keine Persona ausgewählt**.

1. Klick auf die Avatar-Schaltfläche. Es öffnet sich ein Menü mit dem Titel **Personas**.
2. Klick auf eine Persona, um sofort zu wechseln, oder auf **None**, um keine Persona zu verwenden.

Personas sind nach Ordnern gruppiert. Personas ohne Ordner stehen unter **Ohne Gruppe**. Mit **Neue Persona** am Ende der Liste erstellst du eine, ohne den Chat zu verlassen: Gib einen Namen ein und wähle **Persona erstellen**. Die neue Persona wird für diesen Chat gesetzt, und du bleibst im Chat. Wähle in der eingeblendeten Meldung **Details bearbeiten**, um ihre Seite zu öffnen und auszufüllen.

Auf dem Handy teilt sich der Persona-Wechsel ein Menü mit dem Modellwechsel. Tipp neben dem Nachrichtenfeld auf **Modell und Persona** (die Schaltfläche zeigt den Anfangsbuchstaben deiner Persona oder ein Personensymbol, wenn keine gesetzt ist) und öffne dann den Tab **Personas**. Der Tab **Modelle** liegt im selben Menü.

Wechselst du mitten im Chat die Persona, ändert das frühere Nachrichten nicht. Jede bereits gesendete Nachricht behält die Persona, unter der sie gesendet wurde.

## Über die Chat-Einstellungen

1. Öffne **Chat-Einstellungen** über die Schaltfläche oben rechts im Chat, sofern du sie nicht verschoben hast.
2. Such den Abschnitt **Persona**. Sein Hilfetext beginnt mit „Your persona defines who you are in this chat.“
3. Klick auf **Persona wählen**. Sobald eine Persona gesetzt ist, heißt die Schaltfläche **Persona ändern**. Bis dahin steht im Abschnitt „No persona selected.“
4. Such im Auswahlfenster (Platzhalter **Search personas**) und klick auf eine Persona.

Zum Entfernen der Persona klick auf das X daneben oder wähle im Auswahlfenster **None**.

Wenn es nicht funktioniert hat: Du kannst nur Personas wählen, die du schon erstellt hast. Erstelle zuerst eine oder nutze im Auswahlfenster **Deine Persona erstellen**. Siehe [Spielervorbereitung](interactive-onboarding.md).

Im Game Mode beschreibt dieser Abschnitt deine Gruppe im Spiel, trägt aber weiterhin die Beschriftung **Persona**.

<a id="color-your-name-in-messages"></a>

### Deinen Namen in Nachrichten einfärben

In einem Roleplay-Chat enthält der Abschnitt **Persona** die Option **Persona-Namen im Text einfärben**. Sie färbt in Nachrichten den Namen deiner Persona, ihren Conversation-Anzeigenamen und ihre **Other names** (Weitere Namen) in der Namensfarbe der Persona ein. Bis du die Einstellung änderst, folgt sie **Charakternamen im Text einfärben** im Abschnitt **Charaktere**. Hat ein Charakter im Chat denselben Namen, behält er seine eigene Farbe. Damit die Farbe sichtbar wird, braucht die Persona eine Namensfarbe im Abschnitt **Farben** des Persona-Editors.

<a id="send-only-your-public-summary"></a>

### Nur deine öffentliche Zusammenfassung senden

In einem Roleplay-Chat gibt es im Abschnitt **Persona** auch **Öffentliche Zusammenfassung senden**. Schalte dies ein, um die Geheimnisse deiner Persona vor den Charakteren zu bewahren: Für jede Antwort werden dann der Name und die **Öffentliche Zusammenfassung** deiner Persona anstelle von **Beschreibung**, **Persönlichkeit**, **Hintergrundgeschichte**, **Aussehen**, **Szenario** und **Beispieldialog** gesendet. Deine RPG-Attribute werden weiterhin gesendet. Der Schalter ist standardmäßig aus und wird für jeden Chat einzeln eingestellt.

- Eine Persona mit leerem Feld **Öffentliche Zusammenfassung** wird vollständig gesendet.
- Verkörpern liest weiterhin deine vollständige Persona, weil das Modell dort als du schreibt.
- Agenten folgen ihrer eigenen **Persona**-Quelle. Siehe [Weitere Einstellungen](../agents/custom-agents.md#other-settings).
- Makros wie `{{persona}}` oder `{{personaBackstory}}` in einem Preset senden weiterhin die Inhalte, für die sie stehen. Der Schalter ändert den **Persona**-Marker des Presets. Siehe [Presets](../prompts/presets.md).

Was du unter **Öffentliche Zusammenfassung** schreiben kannst, steht unter [Karte](personas.md#card).

## Beim Anlegen eines Chats

Die Einrichtungsseite eines neuen Chats hat ein Feld **Deine Persona**. Es nutzt dasselbe durchsuchbare Auswahlfenster samt Option **Keine**. Auf der Seite **Neues Spiel** steht es unter **Gruppe**, und der Chat behält diese Auswahl.

In einem Roleplay- oder Conversation-Chat kann das Auswahlfenster auch **Deine Persona erstellen** anbieten. Damit stellt die Charakterkarte ihre Fragen und baut daraus eine Persona. Siehe [Spielervorbereitung](interactive-onboarding.md).

## Als Charakter spielen

Um eine Charakterkarte als deine Identität zu verwenden, schalte unter **Einstellungen → Chatten → Nachrichtenbox** die Option **Show characters in Persona pickers** (Charaktere in Persona-Auswahlen anzeigen) ein. Die Auswahlfenster zeigen dann eine Gruppe **Play as a character** (als Charakter spielen), in der deine Charaktere stehen.

## Verwandte Anleitungen

- [Personas](personas.md)
- [Spielervorbereitung](interactive-onboarding.md)
- [Chat Settings im Überblick](../chats/chat-settings.md)
