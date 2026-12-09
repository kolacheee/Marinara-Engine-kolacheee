# Funktionsschalter

Manche Serververhaltensweisen sind optional. Jeder Schalter ist anfangs aus, außer **Gelöschte Chat-Nachrichten wiederherstellen**. Diese Option ist an, damit du eine gelöschte Nachricht mit **Rückgängig** zurückholen kannst. Du findest sie an verschiedenen Stellen in **Einstellungen**:

- **Stabile Lorebook-Auswahl**, **Lorebook-Aktivierungsstatistik** und **Vektoren für neue Lorebooks einschalten**: **Einstellungen → Erweitert → Lorebooks**.
- **Retry failed provider calls** (fehlgeschlagene Anbieteraufrufe wiederholen): **Einstellungen → Erweitert → Zeitlimits & Wiederholungen**.
- **Recover deleted chat messages** (gelöschte Chat-Nachrichten wiederherstellen): **Einstellungen → Daten → Backup & Wiederherstellung**.

Im klassischen Layout suchst du in Settings nach dem Namen des Schalters.

Änderungen gelten sofort. Weder Serverneustart noch Neuladen der Seite ist nötig.

## Überblick

| Schalter | Einstellungsschlüssel | Standard | Umgebungsvariable |
| --- | --- | --- | --- |
| **Stable lorebook picks** | `stableLorebookGroupPicks` | Aus | `LOREBOOK_STABLE_GROUP_WINNERS` |
| **Retry failed provider calls** | `providerRetry` | Aus | `PROVIDER_RETRY_TRANSIENT_ERRORS` |
| **Lorebook activation stats** | `usageAndActivationStats` | Aus | keine |
| **Gelöschte Chat-Nachrichten wiederherstellen** | `messageTrash` | An | keine |
| **Vektoren für neue Lorebooks einschalten** | `newLorebookVectors` | Aus | `LOREBOOK_NEW_BOOK_VECTORS` |
| **Gewichtetes Shuffle** | `weightedShuffle` | Aus | keine |

Die Einstellungssuche nach dem Namen eines Schalters führt zu ihm.

## Speicherort der Einstellungen

Alle Schalter werden zusammen in der App-Einstellung `features` gespeichert, einem JSON-Objekt mit booleschen Werten. Gespeichert werden nur Werte, die vom Standard abweichen. Ein fehlender Schlüssel, ein leeres Objekt oder ein unlesbarer Wert bedeuten immer den Standard: alle Schalter aus, außer **Gelöschte Chat-Nachrichten wiederherstellen**.

Der Server hält eine Kopie im Arbeitsspeicher, damit häufige Prüfungen bei Anbieteraufrufen und Lorebook-Scans nichts zusätzlich laden müssen. Speichern in Settings oder jede andere Änderung der `features`-Zeile aktualisiert diese Kopie sofort.

Die API ist `GET` und `PUT /api/app-settings/features`. `PUT` ersetzt das gesamte Objekt und lehnt unbekannte Schlüssel und nicht-boolesche Werte ab.

## Schalter

### Stabile Lorebook-Auswahl

Einstellungsschlüssel: `stableLorebookGroupPicks`. Umgebungsvariable: `LOREBOOK_STABLE_GROUP_WINNERS`.

An: Eine Lorebook-Einschlussgruppe behält im Chat denselben Gewinner, solange die passenden Kandidaten gleich bleiben. Andere Chats und Kandidatenmengen können anders auswählen.

Aus: Der Gewinner wird bei jeder Generierung neu ausgelost.

### Fehlgeschlagene Anbieteraufrufe wiederholen

Einstellungsschlüssel: `providerRetry`. Umgebungsvariable: `PROVIDER_RETRY_TRANSIENT_ERRORS`.

An: Abgelehnte oder nicht erreichbare Verbindungen sowie Gateway-Fehler 502/503 werden höchstens zweimal nach einer kurzen zufällig variierten Wartezeit wiederholt, und nur bevor Text bei dir angekommen ist. 504 und abgebrochene Verbindungen werden nie wiederholt. Hat die Verbindung einen Fallback, wird stattdessen sofort dieser versucht.

Aus: Wie bisher werden nur Anfragen mit Ratenbegrenzung wiederholt.

### Lorebook-Aktivierungsstatistik

Einstellungsschlüssel: `usageAndActivationStats`. Keine Umgebungsvariable.

An: Sobald eine Antwort erfolgreich gespeichert ist, hält Marinara fest, welche Lorebook-Einträge aktiviert wurden, sodass du Einträge im Lorebook-Editor nach ihrer Nutzung sortieren und filtern kannst. Textstücke, die über Continue angehängt werden, legen keine Aktivierungseinträge an.

Aus: Es wird nichts festgehalten, und der Lorebook-Editor blendet seine Aktivierungsstatistik aus.

### Gelöschte Chat-Nachrichten wiederherstellen

Einstellungsschlüssel: `messageTrash`. Keine Umgebungsvariable.

An (Standard): Gelöschte Chat-Nachrichten landen im Tab **Papierkorb** der Chatsuche, und der Hinweis **Nachricht in den Papierkorb verschoben** bietet **Rückgängig** an. Nutze innerhalb von 30 Tagen **Wiederherstellen** im Tab Papierkorb; danach werden sie endgültig entfernt. Game-Nachrichten und beim Zurücksetzen gelöschte Nachrichten werden weiterhin endgültig gelöscht.

Aus: Gelöschte Nachrichten werden sofort entfernt.

### Vektoren für neue Lorebooks einschalten

Einstellungsschlüssel: `newLorebookVectors`. Umgebungsvariable: `LOREBOOK_NEW_BOOK_VECTORS`.

An: Ein neues Lorebook startet mit eingeschalteten **Vektoren**, damit seine Einträge sofort vektorisiert und anhand ihrer Bedeutung gefunden werden können.

Aus: Ein neues Lorebook startet mit ausgeschalteten **Vektoren**. Schlüsselwörter funktionieren weiterhin, und du kannst **Vektoren** später im Lorebook einschalten.

Dies bestimmt nur den Anfangswert für Lorebooks, die ohne einen solchen erstellt werden: **Lorebook erstellen** (zeigt den Schalter, damit du ihn für dieses Buch ändern kannst), Importe ohne eigene Einstellung in der Datei und Bücher, die Game Mode oder der Lorebook Keeper anlegt. Bestehende Lorebooks behalten ihre eigene Einstellung. Von Professor Mari erstellte Lorebooks starten bereits mit eingeschalteten **Vektoren**.

### Gewichtetes Shuffle

Einstellungsschlüssel: `weightedShuffle`. Keine Umgebungsvariable.

An: Jedes Modell im Shuffle-Pool hat eine Gewichtung, und Modelle mit höherer Gewichtung werden häufiger gewählt. Die Gewichtungsfelder stehen neben den Modellen in der Shuffle-Liste der Modellauswahl eines Chats. Siehe [Bestimmte Modelle häufiger auswählen](../connections/organizing-connections.md#pick-some-models-more-often).

Aus: Jedes Modell im Pool hat wie bisher dieselbe Chance. Gespeicherte Gewichtungen bleiben erhalten.

## Vorrang

1. **Umgebungsvariable.** Ist sie gesetzt, überschreibt sie den gespeicherten Schalter sowohl beim Ein- als auch beim Ausschalten. Settings zeigt den Schalter mit dem Variablennamen gesperrt. Ein leerer Wert gilt als nicht gesetzt.
2. **Gespeicherter Schalter.** Der Wert unter Settings > Advanced > Lorebooks.
3. **Standard.** Aus, außer **Gelöschte Chat-Nachrichten wiederherstellen** – diese Option ist an.

| Variable | Steuert | Werte |
| --------------------------------- | ---------------------------- | -------------------------------------------------------------------- |
| `LOREBOOK_STABLE_GROUP_WINNERS` | Stabile Lorebook-Auswahl | `true`, `1`, `yes` oder `on` schalten ein. Jeder andere Wert schaltet aus. |
| `PROVIDER_RETRY_TRANSIENT_ERRORS` | Wiederholung fehlgeschlagener Anbieteraufrufe | `true`, `1`, `yes` oder `on` schalten ein. Jeder andere Wert schaltet aus. |
| `LOREBOOK_NEW_BOOK_VECTORS` | Vektoren für neue Lorebooks einschalten | `true`, `1`, `yes` oder `on` schalten es ein. Jeder andere Wert schaltet es aus. |

Umgebungsvariablen werden bei jeder Prüfung gelesen. Änderungen an `.env` gelten daher ohne Neustart.

## Für Entwickler

Die Registry ist `packages/shared/src/schemas/feature-settings.schema.ts`: Namen und Standardwerte der Schalter. Ergänze einen Schalter dort in `FEATURE_SWITCH_NAMES`, `FEATURE_SWITCH_DEFAULTS` und `featureSettingsSchema`, füge Beschriftung und Hilfetext unter `settings.features.<key>` im englischen Sprachkatalog hinzu und trage ihn in `SERVER_SWITCHES` in `packages/client/src/components/panels/settings/FeatureSwitchesSettings.tsx` ein, damit er in Settings erscheint. Serverseitig prüfst du ihn mit `isFeatureEnabled("<key>")` aus `packages/server/src/services/features/feature-settings.ts`. Im Client nutzt du `useFeatureEnabled("<key>")` aus `packages/client/src/hooks/use-feature-settings.ts`.
