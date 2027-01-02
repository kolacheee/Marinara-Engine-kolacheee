# Häufige Fragen

Kurze Antworten auf häufige Fragen zu Marinara Engine. Jede verlinkt auf die Anleitung mit den vollständigen Schritten.

## Wie erreiche ich Marinara Engine vom Handy oder von einem anderen Gerät aus?

Marinara läuft als Server auf einem Computer, und du öffnest die App auf dem anderen Gerät im Browser. Andere Geräte bleiben blockiert, bis der Server erreichbar und eine Anmeldung (ein Benutzername und ein Passwort) eingerichtet ist. Bis dahin sieht ein entferntes Gerät die Seite **Access blocked** mit einem Formular für den einmaligen Einrichtungscode aus dem Server-Log. Ein Gerät, das sich direkt über seine IP-Adresse per Tailscale verbindet, braucht keine Anmeldung: siehe [Mit Tailscale von überall aus verbinden](REMOTE_ACCESS.md#connect-from-anywhere-with-tailscale).

Öffne danach auf dem Server-Rechner **Einstellungen → Erweitert → Zugriff**. Scanne unter **Open on a phone or tablet** den QR-Code mit dem anderen Gerät oder gib die angezeigte Adresse ein. Bei der Desktop-App und Docker ist vorher ein zusätzlicher Schritt nötig. Alle Schritte stehen unter [Zugriff vom Handy oder Tablet](REMOTE_ACCESS.md#access-from-a-phone-or-tablet). Für Geräte in verschiedenen Netzwerken nutze [Tailscale](REMOTE_ACCESS.md#connect-from-anywhere-with-tailscale). Klappt die Verbindung nicht, siehe [Die App lädt auf dem Handy oder einem anderen Gerät nicht](TROUBLESHOOTING.md#app-not-loading-on-mobile--another-device).

## Gibt es eine Handy-App für Marinara?

Ja. Mit der [Android-App](installation/android-app.md) und der [App für iPhone und iPad](installation/iphone-app.md) läuft Marinara eigenständig auf dem Handy oder Tablet, und sie können auch ein Marinara auf einem anderen Gerät öffnen. Die App für iPhone und iPad wird noch getestet und kommt in den App Store, sobald Apple sie freigegeben hat.

Auf jedem Handy und Tablet kannst du Marinara von einem anderen Gerät auch im Browser öffnen. Die meisten Browser bieten **Add to Home Screen** (Zum Startbildschirm hinzufügen) oder **Install App** (App installieren) an. Damit speicherst du sie als PWA, also als Website, die sich wie eine App öffnet, ohne Browserleiste. Für iPhone und iPad siehe die [iOS-PWA-Anleitung](installation/ios-pwa.md).

## Gibt es eine Desktop-App für Marinara?

Ja, für Windows, macOS und Linux. Mit ihr läuft Marinara in einem eigenen Fenster, ohne Browser, Node.js oder Git. Siehe die [Installationsanleitung für die Desktop-App](installation/desktop-app.md).

## Welche Android-Datei brauche ich?

Ein Release kann zwei Android-Dateien haben, und das sind zwei getrennte Apps.

- `marinara-engine-android-app.apk` ist die Android-App. Mit ihr läuft Marinara eigenständig auf dem Handy. Nimm diese.
- `marinara-engine-android.apk` ist die Termux-APK, der frühere Weg. Sie öffnet ein Marinara, das in Termux läuft, und kann Termux für dich einrichten. Siehe [Android-Installation mit Termux](installation/android-termux.md).

In der Termux-APK bietet der Launcher **Open in browser** (im Browser öffnen), **Retry connection** (Verbindung erneut versuchen) und **Install / Start Marinara** an. Um deine Auswahl später zu ändern, nutze **Settings → Appearance → Layout → Open Android launcher (app or browser)**. Ältere APKs melden sich manuell unter `/android-login` an.

## Kann ich den Windows-Installer, die Startskripte oder Termux weiter nutzen?

Ja, vorerst. Ein späteres Release entfernt sie. Die Desktop-App ersetzt den Windows-Installer und die Startskripte, und die Android-App ersetzt Termux. Wie du deine Chats und Charaktere mitnimmst, steht unter [Eine vorhandene Installation in eine App umziehen](UPGRADING.md#move-an-existing-install-into-an-app). Docker, Podman und der Start aus dem Quellcode mit `pnpm start` bleiben.

## Kann ich mit anderen Menschen spielen?

Ja. Mit dem optionalen Mehrspielermodus teilen sich mehrere Menschen einen Conversation-, Roleplay- oder Game-Chat. Alle schalten die Einstellung ein und hosten dann oder treten bei. Gäste brauchen keinen KI-Key. Ein Passwort macht einen unbekannten Host nicht sicher. Lies vor dem Einschalten die Hinweise zur Einrichtung, die Warnungen und die Grenzen unter [Mehrspielermodus](settings/multiplayer.md).

## Was sind die drei Chat-Modi?

- **Conversation**: ein Chat im Stil einer Messenger-App mit einem Charakter.
- **Roleplay**: eine dichte Story-Szene mit Erzählung und Charakter-Avataren.
- **Game**: ein Textabenteuer, das ein KI-Game-Master leitet.

Wie du einen auswählst, steht in [Erste Schritte mit Marinara Engine](home/welcome.md#choose-a-chat-mode).

## Wie ändere ich die Zeitzone für Conversation-Zeitpläne?

Öffne einen Conversation-Chat und wähl in den Chat-Einstellungen **Schedule timezone** (Zeitzone für Zeitpläne). **Zeitzone des Geräts verwenden** am Ende des Hinweises setzt sie auf die Zeitzone deines Geräts zurück. Es ist eine einzige globale Einstellung für alle Conversation-Chats, und sie synchronisiert sich auf andere Geräte am selben Server. Siehe [Conversation Mode: Erste Schritte](conversation/getting-started.md).

## Hat jeder Conversation-Chat einen eigenen Zeitplan?

Nein. Ein Zeitplan gehört zum Charakter, deshalb nutzt ihn jeder Conversation-Chat mit diesem Charakter. Du bearbeitest ihn im Editor des Charakters unter **Conversation-Profil → Wochenplan**.

Für sofortige Antworten in einem einzelnen Chat schaltest du unter **Chat-Einstellungen → Autonome Nachrichten** dieses Chats **Zeitpläne** aus. Eine manuelle Statusüberschreibung wie `/status dnd` (**Beschäftigt**) gilt trotzdem, und sie gehört in jedem Chat zum Charakter. Mit `/status clear` entfernst du sie.

## Brauche ich einen API-Key für Marinara?

Ja, für die meisten Online-KI-Dienste. Ein **API-Key** ist ein geheimer Code eines KI-Dienstes, mit dem Marinara dein Konto dort nutzen kann. Bevor du einen Chat starten kannst, brauchst du mindestens eine Verbindung. Öffne **Bibliothek → Verbindungen**, klick auf **Neue Verbindung**, wähl einen Dienst, füg deinen Key ein und klick auf **Verbinden**. Siehe [Verbindung zu einem KI-Anbieter herstellen](connections/connecting-to-a-provider.md).

Manche Optionen brauchen keinen eigenen Key. **AI Horde** ist kostenlos und funktioniert ohne eigenes Konto dort. **AI Horde** funktioniert ohne Konto: Marinara trägt den anonymen Key ein. Die Abo-Optionen (Claude, ChatGPT und Grok) melden sich über ein Kommandozeilenwerkzeug an. **Sidecar**, das eingebaute Modell, läuft auf dem Computer, auf dem Marinara läuft, ist aber für Hilfsaufgaben gedacht, nicht für deine Chats. Siehe [Sidecar einrichten](connections/local-model.md).

## Welche KI-Anbieter werden unterstützt?

Marinara unterstützt OpenAI, Anthropic, Google Gemini, OpenRouter und viele weitere Dienste für Text-, Bild- und Videogenerierung, dazu Server, die **OpenAI-compatible** (OpenAI-kompatibel) sind, etwa Ollama, LM Studio und KoboldCpp. Die vollständige Liste steht in [Unterstützte KI-Anbieter](connections/providers-reference.md). Wie du einen hinzufügst, steht in [Verbindung zu einem KI-Anbieter herstellen](connections/connecting-to-a-provider.md).

## Kostet die Nutzung von Marinara etwas?

Marinara ist kostenlos. Der KI-Dienst ist es meist nicht: Du zahlst, was er verlangt, und bei vielen Diensten musst du Guthaben aufladen, bevor ein Key funktioniert. So startest du kostenlos:

- **AI Horde** betreibt Chat-Modelle kostenlos und ohne Anmeldung. Freiwillige betreiben die Modelle, daher können Antworten in einer Warteschlange warten. **BeaverNet** ist ein weiteres kostenloses Netzwerk von Freiwilligen. Siehe [AI Horde](connections/providers-reference.md#ai-horde).
- **OpenRouter** bietet kostenlose Modelle. Du brauchst ein kostenloses Konto, und für kostenlose Modelle gelten Anfragelimits pro Minute und pro Tag.
- Für Bilder braucht **Pollinations** keinen Key, und **Stable Horde** ist kostenlos.

**Sidecar**, das eingebaute Modell, kostet nichts, ist aber für Hilfsaufgaben wie Tracker gedacht, nicht für deine Chats. Die Abo-Optionen nutzen ein bezahltes Abo, das du vielleicht schon hast. Siehe [Verbindung zu einem KI-Anbieter herstellen](connections/connecting-to-a-provider.md).

## Sind meine API-Keys sicher?

Ja. Jeder API-Key wird vor dem Speichern mit AES-256 verschlüsselt. Exporte von Verbindungen und Profilen lassen geheime Werte weg. Trag deine Keys also neu ein, nachdem du **Profil importieren** genutzt hast, auch bei einem vollständigen Backup-ZIP. Ein vollständiges Backup-ZIP enthält die verschlüsselten Datensätze und die Schlüsseldatei, die sie entsperrt, behandle es also vertraulich. Siehe [Marinara sichern und wiederherstellen](data/backup-and-restore.md).

## Was ist eine Charakterkarte?

Eine Charakterkarte ist das gespeicherte Profil eines KI-Charakters: Name, Avatar, Persönlichkeit, Vorgeschichte und Begrüßung. Karten legst du im **Charakter-Editor** an oder importierst sie aus anderen Apps. Siehe [Charaktere anlegen und bearbeiten](characters/creating-and-editing-characters.md).

## Was ist ein Lorebook, und wie nutze ich eines für mehrere Charaktere?

Ein Lorebook ist eine Sammlung von Weltwissen. Jeder Eintrag kommt nur dann in den Prompt, wenn seine Auslösewörter im Chat auftauchen. Du kannst:

1. Im Lorebook-Editor **Verknüpfte Charaktere** oder **Verknüpfte Personas** ausfüllen. Dann wirkt es in jedem Chat mit ihnen.
2. **Chat-Einstellungen → Lorebooks → Lorebook hinzufügen** öffnen, um es an einen einzelnen Chat zu hängen.
3. Einzelne Einträge auf bestimmte Charaktere beschränken.

Siehe [Lorebooks](lorebooks/overview.md).

## Was ist ein Agent?

Ein Agent ist ein optionaler KI-Helfer, der während eines Chats eine eng umrissene Aufgabe übernimmt, etwa die Szene mitführen oder Karten ergänzen. Neue Installationen haben keine. Öffne **Library → Agents**, wähl einen aus und installiere ihn. Schalte ihn dann pro Chat in den **Chat-Einstellungen** ein. Siehe [Agenten](agents/agents-overview.md).

## Wie richte ich Noodle ein?

Noodle ist ein lokales, fiktives soziales Netzwerk für deine Charaktere. Installiere **Noodle** über **Library → Agents**, starte Marinara neu, wenn du dazu aufgefordert wirst, und öffne dann **Home → Noodle**. Siehe [Noodle: die Social-Timeline in der App](agents/noodle.md).

## Warum antwortet mein Charakter nicht?

Meist hat der Chat keine Verbindung oder kein Modell, der API-Key ist falsch, oder das Guthaben der Verbindung ist aufgebraucht. Siehe [Mein Charakter antwortet nicht](TROUBLESHOOTING.md#my-character-does-not-reply).

## Warum erinnert sich mein Charakter nicht an frühere Nachrichten?

Modelle können nur eine begrenzte Textmenge auf einmal lesen, deshalb fallen in langen Chats alte Nachrichten heraus. Zwei Funktionen helfen. **Memory Recall** holt passende ältere Nachrichten zurück, und Zusammenfassungen verdichten alte Nachrichten zu Rückblicken. Beides findest du in den **Chat-Einstellungen**. Für lange Roleplay-Chats stell **Erinnerungen** unter **Chat-Einstellungen → Memory Recall** auf **Erweitert**. Siehe [Gedächtnis und Zusammenfassungen](agents/memory.md).

## Wie sichere ich meine Daten?

Öffne **Einstellungen → Daten → Backup & Wiederherstellung** und klick auf **Backup herunterladen**. Dabei wird eine `.zip` mit deinen Daten und hochgeladenen Dateien gespeichert. Zum Wiederherstellen nutzt du **Profil importieren (JSON/ZIP)** im selben Abschnitt. Im selben Abschnitt lässt sich ein tägliches, wöchentliches oder monatliches Backup einrichten. Siehe [Marinara sichern und wiederherstellen](data/backup-and-restore.md).

## Wie funktionieren Erweiterungen, und kann ich fremden Code importieren?

Standardmäßig legt nur Professor Mari Entwürfe für Personal Extensions (persönliche Erweiterungen) an. Ein Entwurf ist zunächst ausgeschaltet, und du gibst seinen exakten Code frei, bevor er läuft. Importe von Drittanbietern sind ausgeblendet, bis der Host `ENABLE_EXTERNAL_EXTENSIONS=true` in der `.env` setzt und du die Warnung unter **Einstellungen → Erweitert → Sicherheit** bestätigst. Läuft Marinara auf deinem Handy oder Tablet in der Android-App oder der App für iPhone und iPad, laufen Erweiterungen von anderen Leuten nicht. Um sie zu nutzen, verbinde die App mit einem Marinara auf einem Computer. Siehe [Personal Extensions](extending/personal-extensions.md).

## Wo werden meine Daten gespeichert?

Auf dem Gerät, auf dem Marinara läuft. Die Desktop-App und die Handy-Apps haben einen eigenen Datenordner. Andere Installationen nutzen den Ordner `data` der Installation. Marinara speichert nichts in der Cloud. Das Backup, das ein iPhone oder iPad von sich selbst macht, auch in iCloud, enthält die Daten der App. Siehe [Wo Marinara deine Daten speichert](data/where-data-is-stored.md).

## Verliere ich beim Update meine Daten?

Nein. Ein Update behält deine Charaktere, Chats und Einstellungen. Mach trotzdem vorher ein Backup. Kehrst du zu einer älteren Version zurück, können Daten verloren gehen, die nur die neuere Version speichert. Siehe [Aktualisieren](UPGRADING.md) und [Downgrade auf eine ältere Version](UPGRADING.md#downgrading-to-an-older-version).

## Was kann Professor Mari?

Professor Mari ist die eingebaute Assistentin auf dem Home-Bildschirm. Sie erklärt die App und legt auf Wunsch Charaktere, Personas, Lorebooks und Presets an oder bearbeitet sie. Jede Änderung zeigt eine Karte mit **Undo** (rückgängig). Siehe [Professor Mari](home/professor-mari.md).

## Was ist der Storyboard-Agent, und wie nutze ich ihn im Game Mode?

Er macht aus fertigem Erzähltext Bilder. Installiere **Storyboard** über **Library → Agents** und schalte ihn dann im Chat ein. Siehe die [Anleitung zum Storyboard-Agenten](game/storyboard.md).

## Können Charaktere in einem Anruf laut sprechen?

Ja, im Conversation Mode. Installiere **Calls** über **Agenten → Agent Organizer**. Außerdem brauchst du unter **Verbindungen** ein Modell für die Aufgabe **Stimme**. Die Schritte, auch zur Spracherkennung für dein Mikrofon, stehen unter [Anrufe](conversation/calls.md).

## Kann Marinara Bilder generieren?

Ja. Leg eine Verbindung für Bildgenerierung an, etwa **Pollinations** (braucht keinen Key) oder einen kostenpflichtigen Dienst. Siehe [Verbindung zu einem KI-Anbieter herstellen](connections/connecting-to-a-provider.md).

## Wie lese ich die Dokumentation innerhalb der App?

Klick in der oberen Leiste auf **Dokumentation** (Doku). Auf dem Handy findest du die Dokumentation unten auf der Seite der Bibliothek, der Stapel-Schaltfläche oben rechts. Im klassischen Layout klickst du in den Lesezeichen von Home auf **Dokumentation**. In der FAQ auf dem Home-Bildschirm kannst du auch auf **Öffne Dokumentation** klicken.

- **Search all guides** (Alle Anleitungen durchsuchen) oben auf der Doku-Seite durchsucht alle Anleitungen und zeigt jeweils die passende Zeile. In der geöffneten Anleitung wird jeder Treffer markiert: Mit <kbd>Enter</kbd> oder den Pfeilen springst du von Treffer zu Treffer.
- **On this page** (Auf dieser Seite) listet die Abschnitte der geöffneten Anleitung. Ein Klick springt dorthin.
- Auf einem sehr breiten Bildschirm (ab etwa 2.560 Pixeln) zeigt eine geöffnete Anleitung links die Anleitungsliste mit **Alle Anleitungen durchsuchen** und rechts **Auf dieser Seite**, beide neben der Anleitung geöffnet. **Auf dieser Seite** markiert den Abschnitt, den du gerade liest. **Panel ausblenden** unter einer der Listen blendet beide aus; **Panel anzeigen** neben dem Suchfeld holt sie zurück.
- **All guides** (Alle Anleitungen) listet alle Anleitungen nach Thema. **Previous** (Zurück) und **Next** (Weiter) am Ende einer Anleitung führen zu den benachbarten Anleitungen.
- Um die Anleitungen in einer anderen Sprache zu lesen, wähl sie unter **Einstellungen → Allgemein → Sprache → Dokumentationssprache**.

## Kann ich zum alten Layout zurück?

Ja. Schalte **Neues Layout** unter **Settings → Appearance → Theme** (Einstellungen → Aussehen → Theme) aus. Die Einstellung gilt pro Browser, also kann jedes Gerät das Layout nutzen, das dort am besten passt. Deine Chats, Charaktere und Einstellungen bleiben in beiden Fällen gleich.

## Warum zeigt meine Chatliste einen Chat nicht, den ich auf einem anderen Gerät begonnen habe?

Die Chatliste übernimmt Änderungen auf diesem Gerät sofort. Änderungen von einem anderen Gerät erscheinen, wenn du aus einer anderen App oder einem anderen Browser-Tab zur App zurückkehrst. Siehe [Wann die Liste aktualisiert wird](chats/managing-chats.md#when-the-list-updates).

## Wie kopiere ich auf dem Handy oder Tablet einen Teil einer Nachricht?

Wenn du eine Nachricht gedrückt hältst, öffnet sich ihr Menü, deshalb wird dabei kein Text markiert. Nimm **Copy** (Kopieren) in diesem Menü für die ganze Nachricht, oder **Edit** (Bearbeiten), um einen Teil zu markieren und zu kopieren, und danach **Cancel** (Abbrechen).

## Wo bekomme ich Hilfe oder melde einen Fehler?

Fang mit [Fehlerbehebung](TROUBLESHOOTING.md) an. Auf Home öffnet **Discord** den Community-Chat und **Hilfe** die Support-Seite des Projekts. Fehler und Funktionswünsche meldest du auf der GitHub-Seite des Projekts. Du kannst auch ohne GitHub-Konto [ein Problem in der App melden](TROUBLESHOOTING.md#report-a-problem-in-the-app), aber auf diese Meldung kann dir niemand antworten.

## Verwandte Anleitungen

- [Fehlerbehebung](TROUBLESHOOTING.md)
- [Installation](INSTALLATION.md)
- [Fernzugriff](REMOTE_ACCESS.md)
- [Verbindung zu einem KI-Anbieter herstellen](connections/connecting-to-a-provider.md)
