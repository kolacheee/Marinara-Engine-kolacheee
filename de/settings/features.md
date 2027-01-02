# Funktionsschalter

Manche Serververhaltensweisen sind optional. Jeder Schalter ist anfangs aus, außer **Gelöschte Chat-Nachrichten wiederherstellen**. Diese Option ist an, damit du eine gelöschte Nachricht mit **Rückgängig** zurückholen kannst. Du findest sie an verschiedenen Stellen in **Einstellungen**:

- **Stabile Lorebook-Auswahl**, **Lorebook- und Tool-Statistik** und **Vektoren für neue Lorebooks einschalten**: **Einstellungen → Erweitert → Lorebooks**.
- **Fehlgeschlagene Anbieteraufrufe wiederholen** und **Gewichtetes Shuffle**: **Einstellungen → Erweitert → Zeitlimits & Wiederholungen**.
- **Recover deleted chat messages** (gelöschte Chat-Nachrichten wiederherstellen): **Einstellungen → Daten → Kürzlich gelöscht**.

Oder such in den Einstellungen nach dem Namen des Schalters: Jeder Schalter hat einen eigenen Treffer.

Änderungen gelten sofort. Weder Serverneustart noch Neuladen der Seite ist nötig.

<a id="overview"></a>

<a id="switches-at-a-glance"></a>

## Schalter im Überblick

Hier findest du die vollständige Liste der Schalter. Andere Anleitungen verlinken hierher.

| Schalter | Standard | Wo in den Einstellungen | Umgebungsvariable | Neustart nötig |
| --- | --- | --- | --- | --- |
| **Stabile Lorebook-Auswahl** | Aus | **Einstellungen → Erweitert → Lorebooks** | `LOREBOOK_STABLE_GROUP_WINNERS` | Nein |
| **Fehlgeschlagene Anbieteraufrufe wiederholen** | Aus | **Einstellungen → Erweitert → Zeitlimits & Wiederholungen** | `PROVIDER_RETRY_TRANSIENT_ERRORS` | Nein |
| **Lorebook- und Tool-Statistik** | Aus | **Einstellungen → Erweitert → Lorebooks** | keine | Nein |
| **Gelöschte Chat-Nachrichten wiederherstellen** | An | **Einstellungen → Daten → Kürzlich gelöscht** | keine | Nein |
| **Vektoren für neue Lorebooks einschalten** | Aus | **Einstellungen → Erweitert → Lorebooks** | `LOREBOOK_NEW_BOOK_VECTORS` | Nein |
| **Gewichtetes Shuffle** | Aus | **Einstellungen → Erweitert → Zeitlimits & Wiederholungen** | keine | Nein |

„Neustart nötig“ gilt für den Schalter und seine Variable: Eine Änderung in den Einstellungen gilt sofort, eine Änderung der Variable in `.env`, sobald Marinara die Datei liest (siehe [Neustart oder Hot Reload](../CONFIGURATION.md#restart-or-hot-reload)). Die Einstellungsschlüssel stehen unter [Schalter](#switches).

<a id="server-switches-in-env"></a>

## Server-Schalter in .env

Das sind keine Funktionsschalter, aber sie schalten Code von anderen oder eine Serverfunktion frei. Deshalb wird oft zusammen mit den Funktionsschaltern nach ihnen gefragt. Alle sind standardmäßig aus und werden nur in `.env` gesetzt.

| Variable | Was sie freischaltet | Neustart nötig |
| --- | --- | --- |
| `CUSTOM_TOOL_SCRIPT_ENABLED` | Den Typ **Skript** im Editor für eigene Tools. Siehe [Eigene Tools](../extending/custom-tools.md#script). | Nein |
| `ENABLE_EXTERNAL_EXTENSIONS` | Den Schalter **Import von Erweiterungen Dritter erlauben** unter **Einstellungen → Erweitert → Sicherheit**. Siehe [Personal Extensions](../extending/personal-extensions.md#allow-third-party-imports). | Nein |
| `ENABLE_CUSTOM_AGENT_REPOS` | GitHub-Agenten-Repositories unter **Bibliothek → Agenten → Eigene Quellen**, wenn **Import eigener Agenten erlauben** eingeschaltet ist. | Nein |
| `MULTIPLAYER_ENABLED` | Räume im Mehrspielermodus. Siehe [Optionaler Mehrspielermodus](../CONFIGURATION.md#optional-multiplayer). | Ja |

„Nein“ bedeutet, dass Marinara die Änderung in `.env` selbst übernimmt. Lade danach die Seite neu, damit die App sie erkennt. Ist die Überwachung von `.env` ausgeschaltet (`MARINARA_ENV_WATCH=0`), starte stattdessen neu.

<a id="switches"></a>

## Schalter

<a id="stable-lorebook-picks"></a>

### Stabile Lorebook-Auswahl

Einstellungsschlüssel: `stableLorebookGroupPicks`. Umgebungsvariable: `LOREBOOK_STABLE_GROUP_WINNERS`.

An: Eine Lorebook-Einschlussgruppe behält im Chat denselben Gewinner, solange die passenden Kandidaten gleich bleiben. Andere Chats und Kandidatenmengen können anders auswählen.

Aus: Der Gewinner wird bei jeder Generierung neu ausgelost.

<a id="retry-failed-provider-calls"></a>

### Fehlgeschlagene Anbieteraufrufe wiederholen

Einstellungsschlüssel: `providerRetry`. Umgebungsvariable: `PROVIDER_RETRY_TRANSIENT_ERRORS`.

An: Abgelehnte oder nicht erreichbare Verbindungen sowie Gateway-Fehler 502/503 werden höchstens zweimal nach einer kurzen zufällig variierten Wartezeit wiederholt, und nur bevor Text bei dir angekommen ist. 504 und abgebrochene Verbindungen werden nie wiederholt. Hat die Verbindung einen Fallback, wiederholt Marinara den Versuch nicht und verwendet sofort den Fallback.

Aus: Es werden nur Anfragen mit Ratenbegrenzung wiederholt.

### Lorebook- und Tool-Statistik

Einstellungsschlüssel: `usageAndActivationStats`. Keine Umgebungsvariable.

An: Sobald eine Antwort erfolgreich gespeichert ist, hält Marinara fest, welche Lorebook-Einträge aktiviert wurden, sodass du Einträge im Lorebook-Editor nach ihrer Nutzung sortieren und filtern kannst. Text, der mit **Fortsetzen** hinzugefügt wird, legt keine Aktivierungseinträge an.

Marinara zählt außerdem, wie oft jedes eigene Tool aufgerufen wird und wie oft ein Aufruf fehlschlägt. Der Tool-Editor zeigt die Zahlen und die letzten fünf Fehler. Siehe [Wie sich ein Tool in deinen Chats bewährt](../extending/custom-tools.md#see-how-a-tool-does-in-your-chats).

Aus: Es wird nichts festgehalten, und der Lorebook-Editor und der Tool-Editor blenden ihre Statistiken aus.

<a id="keep-deleted-conversation-messages"></a>

### Gelöschte Chat-Nachrichten wiederherstellen

Einstellungsschlüssel: `messageTrash`. Keine Umgebungsvariable.

An (Standard): Gelöschte Chat-Nachrichten landen im Tab **Papierkorb** der Chatsuche, und der Hinweis **Nachricht in den Papierkorb verschoben** bietet **Rückgängig** an. Nutze innerhalb von 30 Tagen **Wiederherstellen** im Tab Papierkorb; danach werden sie endgültig entfernt. Game-Nachrichten und beim Zurücksetzen gelöschte Nachrichten werden weiterhin endgültig gelöscht.

Aus: Gelöschte Nachrichten werden sofort entfernt.

### Vektoren für neue Lorebooks einschalten

Einstellungsschlüssel: `newLorebookVectors`. Umgebungsvariable: `LOREBOOK_NEW_BOOK_VECTORS`.

An: Ein neues Lorebook startet mit eingeschalteten **Vektoren**, damit seine Einträge sofort vektorisiert und anhand ihrer Bedeutung gefunden werden können.

Aus: Ein neues Lorebook startet mit ausgeschalteten **Vektoren**. Schlüsselwörter funktionieren weiterhin, und du kannst **Vektoren** später im Lorebook einschalten.

Dieser Schalter legt nur den Anfangswert für Lorebooks fest, die ohne eigenen Wert für **Vektoren** erstellt werden: **Lorebook erstellen** (zeigt den Schalter, damit du ihn für dieses Buch ändern kannst), Importe ohne eigene Einstellung in der Datei und Bücher, die Game Mode oder der Lorebook Keeper anlegt. Bestehende Lorebooks behalten ihre eigene Einstellung. Von Professor Mari erstellte Lorebooks starten bereits mit eingeschalteten **Vektoren**.

### Gewichtetes Shuffle

Einstellungsschlüssel: `weightedShuffle`. Keine Umgebungsvariable.

An: Jedes Modell im Shuffle-Pool hat eine Gewichtung, und Modelle mit höherer Gewichtung werden häufiger gewählt. Die Gewichtungsfelder stehen neben den Modellen in der Shuffle-Liste der Modellauswahl eines Chats. Siehe [Bestimmte Modelle häufiger auswählen](../connections/organizing-connections.md#pick-some-models-more-often).

Aus: Es hat jedes Modell im Pool dieselbe Chance. Gespeicherte Gewichte bleiben erhalten.

## Vorrang

1. **Umgebungsvariable.** Ist sie gesetzt, überschreibt sie den gespeicherten Schalter unabhängig davon, ob sie die Funktion ein- oder ausschaltet. Settings zeigt den Schalter mit dem Variablennamen gesperrt. Ein leerer Wert gilt als nicht gesetzt.
2. **Gespeicherter Schalter.** Der in den Einstellungen gespeicherte Wert an der Stelle, die in der Tabelle unter [Übersicht](#overview) steht.
3. **Standard.** Aus, außer **Gelöschte Chat-Nachrichten wiederherstellen** – diese Option ist an.

| Variable | Steuert | Werte |
| --- | --- | --- |
| `LOREBOOK_STABLE_GROUP_WINNERS` | Stabile Lorebook-Auswahl | `true`, `1`, `yes` oder `on` schalten ein. Jeder andere Wert schaltet aus. |
| `PROVIDER_RETRY_TRANSIENT_ERRORS` | Fehlgeschlagene Anbieteraufrufe wiederholen | `true`, `1`, `yes` oder `on` schalten ein. Jeder andere Wert schaltet aus. |
| `LOREBOOK_NEW_BOOK_VECTORS` | Vektoren für neue Lorebooks einschalten | `true`, `1`, `yes` oder `on` schalten es ein. Jeder andere Wert schaltet es aus. |

Umgebungsvariablen werden bei jeder Prüfung gelesen. Änderungen an `.env` gelten daher ohne Neustart.

## Für Entwickler

<a id="where-the-settings-are-stored"></a>

Alle Schalter werden zusammen in der App-Einstellung `features` gespeichert, einem JSON-Objekt mit booleschen Werten. Gespeichert werden nur Werte, die vom Standard abweichen. Ein fehlender Schlüssel, ein leeres Objekt oder ein unlesbarer Wert bedeuten immer den Standard: alle Schalter aus, außer **Gelöschte Chat-Nachrichten wiederherstellen**. Der Server hält eine Kopie im Arbeitsspeicher, und jeder Schreibzugriff auf die Zeile `features` aktualisiert sie sofort. Die API ist `GET` und `PUT /api/app-settings/features`. `PUT` ersetzt das gesamte Objekt und lehnt unbekannte Schlüssel und nicht-boolesche Werte ab.

Die Registry ist `packages/shared/src/schemas/feature-settings.schema.ts`: Namen und Standardwerte der Schalter. Ergänze einen Schalter dort in `FEATURE_SWITCH_NAMES`, `FEATURE_SWITCH_DEFAULTS` und `featureSettingsSchema`, füge Beschriftung und Hilfetext unter `settings.features.<key>` im englischen Sprachkatalog hinzu (oder unter einem anderen Namen aus `TEXT_KEYS` in `FeatureSwitchesSettings.tsx`) und trage ihn in `SERVER_SWITCHES` in `packages/client/src/components/panels/settings/FeatureSwitchesSettings.tsx` ein, damit er in den Einstellungen erscheint. Serverseitig prüfst du ihn mit `isFeatureEnabled("<key>")` aus `packages/server/src/services/features/feature-settings.ts`. Im Client nutzt du `useFeatureEnabled("<key>")` aus `packages/client/src/hooks/use-feature-settings.ts`.

## Verwandte Anleitungen

- [Einstellungen im Überblick](settings-overview.md)
- [Server-Konfiguration – Referenz](../CONFIGURATION.md#feature-switches)
- [Nachrichtenaktionen](../chats/messages.md)
