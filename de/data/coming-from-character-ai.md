# Von Character.AI oder JanitorAI umsteigen

Marinara Engine (ab hier Marinara) erfüllt denselben Zweck wie Character.AI und JanitorAI: Du chattest mit Charakteren. Der große Unterschied ist, wer es betreibt. Character.AI und JanitorAI sind Websites, die alles für dich betreiben. Marinara ist eine App, die du selbst ausführst. Du wählst das KI-Modell, das die Antworten schreibt.

## Was anders ist

- **Du betreibst es selbst.** Marinara läuft auf deinem eigenen Rechner (oder einem Handy, Server oder Heimrechner, den du einrichtest). Deine Charaktere und Chats liegen dort, nicht auf der Website eines Unternehmens. Siehe [Wo deine Daten gespeichert werden](where-data-is-stored.md).
- **Du bringst das Modell mit.** Abgesehen von Sidecar (siehe unten) hat Marinara kein eigenes KI-Modell. Du verbindest es mit einem KI-Dienst, meist über einen API-Key (einen geheimen Code des Dienstes, mit dem Marinara dein Konto nutzen kann). Von JanitorAI kennst du das vielleicht als „einen Proxy nutzen“ oder „API-Einstellungen“. Siehe [Verbindung zu einem KI-Anbieter herstellen](../connections/connecting-to-a-provider.md).
- **Es kann Geld kosten, muss aber nicht.** Marinara selbst ist kostenlos. Die meisten KI-Dienste rechnen nach Nutzung ab; der Preis hängt vom Modell ab. Kostenlos starten kannst du so:
  - **OpenRouter** bietet kostenlose Modelle. Erstelle ein Konto bei `openrouter.ai` und füge seinen Key unter **Verbindungen** hinzu.
  - **AI Horde** stellt Chat-Modelle kostenlos bereit, die Freiwillige betreiben. Antworten können deshalb langsam sein. Siehe [AI Horde](../connections/providers-reference.md#ai-horde).
  - **Sidecar**, das eingebaute Modell, läuft auf demselben Rechner wie Marinara. Es braucht kein Konto, ist aber klein und langsamer als die großen Dienste. Siehe [Sidecar einrichten](../connections/local-model.md).
- **Du legst die Inhaltsregeln fest.** Wenn du ein Roleplay startest, wählst du unter **Inhaltseinstufung** zwischen **NSFW** und **SFW**. Was ein Modell zu schreiben bereit ist, hängt auch vom gewählten KI-Dienst und Modell ab.
- **Mehr einzurichten, mehr anzupassen.** Prompts, Presets, Lorebooks und Agenten kannst du selbst bearbeiten. Anfangs kannst du sie ignorieren: Die Standardwerte funktionieren.

Sind KI-Chats insgesamt neu für dich? [KI-Grundlagen](../home/ai-basics.md) erklärt Modelle, Tokens und Kontext in einfachen Worten.

## Woher die Charaktere kommen

- **Online suchen.** Öffne **Bibliothek**, dann **Charaktere**, und klick auf **Online suchen**. Damit durchsuchst du öffentliche Charakter-Websites direkt in Marinara. **ChubAI** ist die erste Quelle. **JannyAI** listet Charaktere von JanitorAI; die meisten JanitorAI-Bots findest du dort und kannst sie importieren. Klick auf einen Charakter und dann auf **Importieren**. Du kannst auch einen Chub- oder JannyAI-Charakterlink in das Suchfeld einfügen, um die Karte zu öffnen. Hast du noch keine Charaktere, öffnet **Browse online characters** auf der Startseite dieselbe Seite. Siehe [Karten-Browser](../characters/bot-browser.md).
- **Eine Kartendatei importieren.** Hast du eine Charakterkartendatei (`.png`, `.json` oder `.charx`), klick auf der Seite **Charaktere** auf **Importieren**. Karten von Chub, JannyAI, SillyTavern und ähnlichen Apps funktionieren. Siehe [Charakterkarten importieren und exportieren](../characters/import-export.md).
- **Einen eigenen Charakter erstellen.** Klick auf **Neuer Charakter** oder bitte Professor Mari, die eingebaute Assistentin, einen mit dir zu schreiben. Character.AI lässt dich seine Charaktere nicht als Kartendateien herunterladen. Um einen zu übernehmen, kopiere seine Begrüßung und Beschreibung in einen neuen Charakter. Siehe [Charaktere anlegen und bearbeiten](../characters/creating-and-editing-characters.md).

## Deine Persona

Eine Persona ist die Karte, die für dich steht: dein Name und eine Beschreibung, wie die Persona auf Character.AI oder JanitorAI. Erstelle eine unter **Bibliothek → Personas → Neue Persona** und wähle sie beim Start eines Chats aus. Siehe [Personas](../characters/personas.md).

## Zwei Arten zu chatten: Conversation und Roleplay

Marinara hat zwei Chat-Modi für den Alltag (und einen dritten, Game Mode, für Spiele, die ein KI-Game-Master leitet):

- **Conversation** ist wie ein Messenger. Kurze Nachrichten, <kbd>Enter</kbd> sendet, und Charaktere können sogar von sich aus schreiben. Die Begrüßung des Charakters wird nicht verwendet. Siehe [Conversation-Modus: Erste Schritte](../conversation/getting-started.md).
- **Roleplay** kommt einem Chat in Character.AI oder JanitorAI am nächsten: längere Antworten mit Erzähltext, und der Chat beginnt mit der Begrüßung des Charakters. <kbd>Enter</kbd> beginnt eine neue Zeile, <kbd>Ctrl</kbd>+<kbd>Enter</kbd> sendet. Siehe [Roleplay-Modus: Erste Schritte](../roleplay/getting-started.md).

Beide kannst du von der Startseite aus starten.

## Neu generieren, Swipes und Bearbeiten

- **Swipes.** Jede KI-Antwort kann mehrere Versionen haben, die Swipes heißen. Mit den Pfeilen unter der neuesten Antwort wechselst du zwischen ihnen; gehst du über die letzte hinaus, entsteht eine neue. Auf dem Handy wischst du die Antwort seitwärts. Das entspricht dem erneuten Generieren, das du kennst.
- **Neu generieren** erstellt eine neue Version einer Antwort und behält die alten.
- **Bearbeiten** kannst du jede Nachricht, deine oder die der KI. In Roleplay sitzt der Stift an der Nachricht. In Conversation findest du ihn im **⋯**-Menü der Nachricht. Auf dem Handy hältst du die Nachricht gedrückt. <kbd>Ctrl</kbd>+<kbd>Enter</kbd> speichert die Änderung.
- **Löschen** und **Ab hier verzweigen** (einen neuen Chat ab dieser Stelle starten) findest du dort ebenfalls.

Siehe [Nachrichtenaktionen: Bearbeiten, Löschen, Swipes, Neu generieren](../chats/messages.md).

## Erinnerungen

Jedes Modell kann nur eine begrenzte Menge Text auf einmal lesen. In einem langen Chat fallen die ältesten Nachrichten heraus, und der Charakter „vergisst“ sie. Marinara bietet mehrere Hilfen:

- **Memory Recall** findet ältere Nachrichten, die zu dem passen, was du gerade gesagt hast, und fügt sie wieder hinzu. Fang damit an.
- **Zusammenfassungen** (in den Chat-Einstellungen von Roleplay) ersetzen alte Nachrichten durch kurze Zusammenfassungen.
- **Lorebooks** enthalten Fakten über deine Welt, die die KI immer kennen soll. Sie werden eingefügt, wenn ihre Schlüsselwörter auftauchen.
- **Autorennotizen** (Roleplay) sind eine Notiz, die die KI bei jeder Antwort liest.

Ein Modell mit einem größeren Kontextfenster erinnert sich ebenfalls an mehr. Siehe [Erinnerungsabruf und Chat-Zusammenfassungen](../agents/memory.md) und [Lorebooks im Überblick](../lorebooks/overview.md).

## Verwandte Anleitungen

- [Verbindung zu einem KI-Anbieter herstellen](../connections/connecting-to-a-provider.md)
- [Karten-Browser](../characters/bot-browser.md)
- [Von SillyTavern umsteigen](coming-from-sillytavern.md)
- [KI-Grundlagen](../home/ai-basics.md)
