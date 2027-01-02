# Conversation Mode: Erste Schritte

Conversation Mode ist der Chat-Modus im Messenger-Stil: ein oder mehrere Charaktere, eine Eingabeleiste und ein scrollender Verlauf, wie beim Schreiben mit einer Freundin. Er hat keinen Game Master und keine Szenenbilder. Charaktere können dir auch zuerst schreiben, wöchentlichen Zeitplänen folgen, Selfies senden und Tischspiele spielen. Diese Funktionen gibt es nur in diesem Modus.

## Einen Conversation-Chat starten

Bevor du anfängst: Füge unter **Connections** eine Verbindung hinzu (siehe [Verbindung zu einem KI-Anbieter herstellen](../connections/connecting-to-a-provider.md)) und lege mindestens einen Charakter an. Eine Persona, die Charakterkarte, die dich vertritt, ist optional (siehe [Nutzer-Personas](../characters/personas.md)).

1. Klick auf der Startseite auf **Conversation**. Oder öffne deine Chats (**Bibliothek** oben rechts, dann **Chats** oben in der Seitenleiste), wähle den Tab **Conversation** und klick auf **Neu**.
2. Die Seite **Neue Unterhaltung** öffnet sich in einem eigenen Tab. Klick oben auf den Titel, um dem Chat einen Namen zu geben (optional).
3. Wähle unter **Wer** einen oder mehrere Charaktere in **Chatpartner** und deine Persona in **Deine Persona**. **Zufälligen Charakter hinzufügen** würfelt einen Charakter aus denen aus, die noch nicht im Chat sind. Eine Karte mit Fragen an dich kann unter **Deine Persona** die Option **Persona erstellen** anbieten und stellt ihre Fragen, wenn du auf **Start** klickst. Siehe [Spielereinrichtung](../characters/interactive-onboarding.md).
4. Prüfe unter **Sprechweise** das **Modell** und das **Preset**. Die Standardwerte passen für die meisten Chats.
5. Optional: Klick auf **Weitere Optionen** für **Nachrichten und Befehle**, **Eigener Prompt** und **Parameter** (siehe Tabelle unten).
6. Klick unten auf **Start**.

Ein Charakter ergibt einen privaten Chat. Zwei oder mehr ergeben einen Gruppenchat, dafür ist nichts Zusätzliches nötig. Siehe [Gruppenchats](../chats/group-chats.md) für das Abwechseln beim Sprechen.

Wenn es nicht funktioniert hat: Die untere Leiste zeigt, was fehlt: **Wähle ein Modell, um zu starten** oder **Füge einen Chatpartner hinzu, um zu starten**. Alles auf dieser Seite lässt sich später in den **Chat-Einstellungen** ändern. **Als Standard speichern** übernimmt die Seite als Ausgangspunkt für neue Conversation-Chats.

Ein Conversation-Chat beginnt nicht mit der Begrüßung des Charakters (dem Feld **Erste Nachricht**). Du schreibst zuerst; <kbd>Enter</kbd> sendet.

## Automation-Optionen wählen

Diese Optionen findest du unter **Weitere Optionen → Nachrichten und Befehle**.

| Option | Standard | Was sie bewirkt |
| --- | --- | --- |
| **Autonome Nachrichten** | An | Charaktere schreiben dir zuerst, wenn du eine Weile still warst. |
| **Zeitpläne** | Aus | Erstellt für jeden Charakter einen Wochenablauf, der seine Verfügbarkeit und verzögerte Antworten bestimmt. |
| **Commands** | Aus | Hauptschalter für Aktionen, die ein Charakter von sich aus ausführt. |

Schalte **Zeitpläne** ein und wähle deine Zeitzone im Feld, das erscheint. Die **Chat-Einstellungen** haben denselben Schalter. Zeitpläne und Grenzen für Kontaktaufnahmen erklärt [Charakter-Zeitpläne und autonome Nachrichten](schedules.md).

Du kannst das später unter **Chat-Einstellungen → Autonome Nachrichten** ändern. Schreiben die Charaktere zu oft, schalte dort **Autonome Nachrichten** aus oder setz deinen Anwesenheitsstatus auf **Bitte nicht stören**.

<a id="choose-which-commands-a-character-can-use"></a>

## Wählen, welche Commands ein Charakter nutzen darf

Commands sind Aktionen, die der Charakter von sich aus ausführt. Du tippst sie nicht ein. Öffne nach der Einrichtung **Chat-Einstellungen → Agenten → Befehle**. Der Hauptschalter **Befehle** steuert alle Befehlsgruppen: Ist er aus, funktioniert keine davon.

Jede Familie hat einen eigenen Schalter. Alle sind zunächst an, außer **Videos** und **Galeriebilder**, die du selbst einschalten musst. Familien, die zu einem optionalen Agenten gehören, erscheinen nur, wenn du diesen Agenten unter **Bibliothek → Agenten** installierst.

| Familie | Was ein Charakter tun kann | Braucht einen Agenten |
| --- | --- | --- |
| **Zeitplan-Änderungen** | Seinen aktuellen Status ändern. | Nein |
| **Weiterleiten** | Eine Nachricht in einen anderen Chat senden. | Nein |
| **Memories** | Erinnerungen für andere Charaktere erstellen. | Nein |
| **Scenes** | Eine immersive Szene starten. | Nein |
| **Influence** | Einen verbundenen Chat beeinflussen. | Nein |
| **Notes** | Dauerhafte Notizen für einen verbundenen Chat speichern. | Nein |
| **Reactions** | Auf Nachrichten mit Emoji-Badges reagieren. | Nein |
| **Galeriebilder** | Ein Bild aus seiner eigenen Galerie senden. | Nein |
| **Selfies** | Ein generiertes Selfie anfordern. | Illustrator |
| **Videos** | Kurze Videonachrichten senden. | Illustrator |
| **Musik** | Songs über den aktiven Musikplayer abspielen. | Music DJ |
| **Haptics** | Verbundene Haptik-Geräte steuern. | Haptic Feedback |
| **Calls** | Dich für einen Anruf anklingeln. | Calls |
| **Last Card** | Eine Partie Last Card starten oder annehmen. | Last Card |
| **Chess** | Eine Schachpartie annehmen. | Chess |
| **Poker** | Sich zu Texas Hold'em setzen. | Poker |
| **8-Ball Pool** | Eine Partie Pool aufbauen. | 8-Ball Pool |
| **Tic-Tac-Toe** | Eine Tic-Tac-Toe-Partie annehmen. | Tic-Tac-Toe |
| **Schere, Stein, Papier** | Eine Partie annehmen. | Rock-Paper-Scissors |
| Weitere Spiele, nach dem jeweiligen Spiel benannt | Starte das Spiel oder nimm eine Einladung dazu an. | Das jeweilige Spiel, etwa Blackjack oder Five Letters |

Zu **Einfluss** und **Notizen** siehe [Eine Conversation mit einem Roleplay oder Game verknüpfen](../chats/connected-chats.md). Die letzte Spalte nennt den Agenten, den du unter **Bibliothek → Agenten** installierst.

**Galeriebilder** zeigt jedem Charakter bis zu 20 der neuesten Bilder seiner eigenen Galerie anhand ihrer Beschreibungen, und er wählt bei passender Gelegenheit eines aus. Bilder ohne Beschreibung und als Emojis oder Sticker markierte Bilder werden nicht angeboten. Wie du Beschreibungen ergänzt, steht unter [Bilder beschreiben](../characters/galleries.md#describe-pictures).

<a id="your-presence-status"></a>

## Dein Anwesenheitsstatus

Dein Anwesenheitsstatus ist eine farbige Statusanzeige unten in der Chatliste. Er ist in jedem Chat gleich. Klicke darauf, um zu wählen:

| Status | Bedeutung |
| --- | --- |
| **Active** | Du bist online. |
| **Idle** | Du bist abwesend. |
| **Bitte nicht stören** | Unterdrückt autonome Nachrichten. |
| **Invisible** | Verbirgt deinen Status vor den Modellen. |

Bleibst du auf **Active** und tust 10 Minuten lang nichts, setzt Marinara dich auf **Idle** und wieder auf **Active**, wenn du zurückkehrst. Wählst du selbst einen Status, endet diese automatische Änderung, bis du wieder **Active** wählst. **Idle** stoppt keine Check-ins.

Neben der Statusanzeige steht das Statusfeld. Solange es leer ist, zeigt es „Your status“. Trag dort deine aktuelle Tätigkeit ein (bis zu 120 Zeichen), damit die Charaktere Bescheid wissen. Letzte Einträge stehen unter **Letzter Status**, damit du sie wiederverwenden kannst. Das **×** neben einem solchen Eintrag entfernt ihn aus der Liste; dein aktueller Status bleibt erhalten.

<a id="react-and-get-notified"></a>

## Reagieren und benachrichtigt werden

Nutze **Add reaction** an einer Nachricht, um mit einem Emoji zu reagieren. Spätere Antworten sehen deine Reaktion. Ist der Befehl **Reactions** an, können Charaktere auf deine Nachrichten und auf die der anderen reagieren.

Schreibt ein Charakter in einem Chat, den du gerade nicht ansiehst, erscheint am Bildschirmrand eine Avatar-Blase. Klicke darauf, um diesen Chat zu öffnen, oder auf ihr X, um sie auszublenden. Auf dem Handy fassen sich mehrere Blasen zu einer Gruppe zusammen, die du antippen kannst.

## Gut zu wissen

Ein Conversation-Chat nutzt weder die **Erste Nachricht** der Charakterkarte noch ihre **Hervorhebungsfarbe für Dialoge** und **Farbe der Nachrichtenbox**. Die **Anzeigefarbe des Namens** färbt weiterhin den Namen über jeder Nachricht. Siehe [Wo deine Farben auftauchen](../characters/colors-and-stats.md#where-your-colors-show).

## Fehlerbehebung

| Symptom | Lösung |
| --- | --- |
| Charaktere schreiben zu oft | Schalte **Autonome Nachrichten** aus, setze **Bitte nicht stören** oder markiere mehr Stunden als abwesend in [Zeitpläne](schedules.md). |
| Ein Charakter antwortet in einer Gruppe auf alles | Lege unter [Gruppenchats](../chats/group-chats.md) fest, wer spricht. |
| Ein Charakter vergisst frühere Chats | Nutze ein Modell mit einem größeren Kontextfenster (wie viel Text es auf einmal lesen kann) oder lege wichtige Fakten in einem Lorebook-Eintrag ab. |
| Ein Selfie sieht dem Charakter nicht ähnlich | Siehe [Selfies](selfies.md). |

Mehr Hilfe: [Fehlerbehebung bei Marinara Engine](../TROUBLESHOOTING.md).

<a id="related-features"></a>

## Verwandte Anleitungen

- [Selfies](selfies.md): Charaktere senden generierte Fotos von sich selbst.
- [Audio- und Videoanrufe in Conversation](calls.md)
- [Tischspiele](table-games.md): Starte eine Partie mit `/lastcard`, `/chess`, `/poker`, `/8ball`, `/tictactoe` oder `/rps`.
- [Zeitpläne der Charaktere und autonome Nachrichten](schedules.md)
- [Profile in Conversation Mode](profiles.md)
- [Eigene Emojis, Sticker und GIFs](emoji-stickers-gifs.md)
- [Szenen: Ein Roleplay verzweigen](../roleplay/scenes.md): eine kurze Roleplay-Szene aus einem Chat starten.
- [Eine Conversation mit einem Roleplay oder Game verknüpfen](../chats/connected-chats.md)
