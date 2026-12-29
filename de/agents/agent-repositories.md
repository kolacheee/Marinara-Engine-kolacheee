# Agenten-Repositorys und External Extensions

Marinara installiert seine offiziellen Agenten aus einem Katalog, dem es vertraut. In dieser Anleitung erfährst du, wie du andere Quellen nutzt: Agentendateien von anderen Personen, GitHub-Repositorys mit Agenten und Game-Mode-Regelsätzen sowie Erweiterungen von Drittanbietern. Alle diese Quellen sind ausgeschaltet, bis du sie erlaubst, denn sie führen Prompts oder Code aus, die niemand geprüft hat.

<a id="how-installed-agent-packages-are-kept"></a>

## Wie installierte Agentenpakete aufbewahrt werden

Optionale offizielle Agenten installierst du in der App: **Library → Agents** (Bibliothek → Agenten). Marinara wählt den Katalog von [Pasta-Devs/Marinara-Agents](https://github.com/Pasta-Devs/Marinara-Agents), der zu seiner Hauptversion passt.

- **Updates:** Marinara fragt nach, bevor es eine neue Version eines installierten Pakets herunterlädt. **Not now** (jetzt nicht) behält die aktuelle Version, und **Update** bleibt auf der Agents-Seite verfügbar. Eine frische Installation hat keine Pakete.
- **Speicherort der Pakete:** `DATA_DIR/capability-packages`. Docker-Volumes, eigene Datenordner, Backups und normale Updates behalten sie bei. Das gilt für Desktop, Docker und Termux. Ein Browser auf einem anderen Gerät, etwa Safari auf einem iPhone, nutzt die Pakete des Marinara, das er öffnet. Wenn Marinara in der [App für iPhone und iPad](../installation/iphone-app.md) selbst läuft, führt es nur Pakete aus, die es auf diesem Gerät aus dem offiziellen Katalog heruntergeladen hat.
- **Speicherplatz:** Marinara behält von jedem Paket die aktuelle und die vorherige Version und löscht ältere Versionen sowie die temporären Kopien in `DATA_DIR/capability-runtime-snapshots`. Paketdaten werden nie gelöscht.
- **Offline:** Installierte Pakete laufen in ihrer Version weiter, wenn GitHub nicht erreichbar ist, ein Update abgelehnt wird oder die Prüfung fehlschlägt.

<a id="allow-custom-agent-imports"></a>

## Importe eigener Agenten erlauben

Externe Agent-Dateien, -Ordner und -Repositorys sind gesperrt. Um sie zu erlauben, schalte **Allow custom Agent imports** (Import eigener Agenten erlauben) unter **Settings → Advanced → Security** (Einstellungen → Erweitert → Sicherheit) ein. Dafür brauchst du keine Umgebungsvariable. Bis dahin bleiben die Import-Bedienelemente ausgegraut.

Jeder Import zeigt zuerst die vom Agenten angeforderten Fähigkeiten, und jede Berechtigung braucht deine Zustimmung. Schaltest du den Schalter aus, werden importierte Agenten angehalten. In Marinara erstellte Agenten und offizielle Pakete sind davon nicht betroffen. Die Importschritte und was Marinara aus einem importierten Agenten entfernt, findest du unter [Agenten importieren und exportieren](custom-agents.md#import-and-export-agents).

<a id="add-a-custom-agent-repository"></a>

## Ein eigenes Agenten-Repository hinzufügen

Repositorys sind standardmäßig aus, weil ihre Prompts und Tools nicht geprüft wurden.

1. Setze auf dem Computer, auf dem Marinara läuft, `ENABLE_CUSTOM_AGENT_REPOS=true` in `.env`. Siehe [Die .env-Datei bearbeiten](../CONFIGURATION.md#edit-the-env-file).
2. Schalte **Import eigener Agenten erlauben** unter **Einstellungen → Erweitert → Sicherheit** ein.
3. Öffne **Bibliothek → Agenten**, wähl im Menü **⋯** neben dem Titel **Eigene Quellen** und gib die Adresse eines öffentlichen GitHub-Repositorys ein. Akzeptiert werden nur GitHub-URLs zum Stammverzeichnis eines Repositorys.
4. Prüfe die Vorschau und bestätige, um die Quelle hinzuzufügen.

Die Synchronisierung erfolgt manuell. Marinara klont Repositorys nie im Hintergrund und fragt dort auch keine Änderungen ab. Auch das Übernehmen späterer Änderungen aus einer Quelle braucht deine Bestätigung.

### Was ein Repository enthalten kann

Ein Repository kann Agenten, Game-Mode-Regelsätze oder beides enthalten. Im Stammverzeichnis:

- `agents.json` ist ein Array im Format herunterladbarer Agenten:

  ```json
  [
    {
      "id": "continuity-helper",
      "name": "Continuity Helper",
      "description": "Checks recent turns for contradictions.",
      "phase": "post_processing",
      "enabledByDefault": false,
      "category": "writer",
      "defaultPromptTemplate": "Check {{messages}} for continuity errors."
    }
  ]
  ```

- `rulesets` enthält einen Regelsatz pro `.json`-Datei, höchstens 32 Dateien mit je bis zu 512 KB. Gelesen werden nur Dateien direkt darin. Die Vorschau listet für jeden Regelsatz Name, Version und Abdeckung auf. Der Game-Master-Text eines Regelsatzes geht in jedem Spiel, das ihn nutzt, an das Modell; installiere deshalb nur von Leuten, denen du vertraust.

Importierte Regelsätze werden nach dem Eigentümer des Repositorys benannt, etwa `alice/my-5e`, und erhalten so nie einen offiziellen Namen. Jede Version bleibt erhalten, und ein Spiel nutzt genau die Version, mit der es begonnen hat. Kommt dieselbe Version mit anderem Inhalt an, behält Marinara die installierte und fordert dich auf, den Autor um eine höhere Versionsnummer zu bitten. Eine Datei, die Marinara nicht lesen kann, wird mit dem Grund aufgelistet und übersprungen.

### Was eine Synchronisierung ändert

Bei der Synchronisierung ersetzen die Prompt-, Einstellungs- und Tool-Werte aus dem Repository die in der Vorschau gezeigten, vom Repository verwalteten Werte. Deine Auswahl für Konten und Bilder bleibt lokal. Wird ein Agent aus dem Repository entfernt, bleibt deine Kopie als normaler lokaler Agent erhalten und verliert nur ihre Verknüpfung zum Repository. Entfernst du eine Quelle, gilt dasselbe für ihre Agenten; ihre Regelsätze bleiben installiert.

## Einen Agenten seine eigene letzte Ausgabe lesen lassen

Eigene Agenten können unter **Kontextquellen** die **Vorherige Ausgabe** einschalten, um ihre eigene letzte erfolgreiche Ausgabe zu lesen, einschließlich eines privaten JSON-Kontextfelds. Siehe [Weitere Einstellungen](custom-agents.md#other-settings).

<a id="allow-external-extensions"></a>

## External Extensions erlauben

Importe von Drittanbieter-Erweiterungen brauchen zwei Freigaben: `ENABLE_EXTERNAL_EXTENSIONS=true` in `.env` (die Erlaubnis des Host-Betreibers) und **Import von Erweiterungen Dritter erlauben** unter **Einstellungen → Erweitert → Sicherheit** (deine Zustimmung). Danach erscheint der Bereich **External Extensions** unter **Library → Extensions**. Die Schritte, Dateiformate und Risiken von **Vollzugriff auf die Seite** findest du unter [Drittanbieter-Importe erlauben](../extending/personal-extensions.md#allow-third-party-imports).

## Verwandte Anleitungen

- [Agenten: KI-Helfer für deine Chats](agents-overview.md)
- [Eigene Agenten erstellen](custom-agents.md)
- [Personal Extensions](../extending/personal-extensions.md)
- [Server-Konfiguration – Referenz](../CONFIGURATION.md#privileged-apis-admin_secret)
