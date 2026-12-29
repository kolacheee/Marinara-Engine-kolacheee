# Erste Schritte mit Marinara Engine

Marinara Engine ist eine App zum Chatten und Rollenspielen mit KI-Charakteren. Sie läuft auf deinem eigenen Computer. In dieser Anleitung erfährst du, was auf dem Home-Bildschirm zu sehen ist und wie du zu deinem ersten Chat kommst.

## Deinen ersten Chat starten

Bevor du anfängst: Du brauchst einen KI-Dienst, der die Antworten schreibt. Die meisten Dienste geben dir einen API-Key (einen geheimen Code, ähnlich einem Passwort), den du in Marinara einfügst.

> **Ist das kostenlos?** Marinara ist kostenlos. Der KI-Dienst ist es meist nicht: Die meisten rechnen nach Nutzung ab. Für einen kostenlosen Einstieg wähl **AI Horde** (ohne Anmeldung, aber Antworten können in einer Warteschlange warten) oder ein kostenloses Modell bei **OpenRouter** (kostenloses Konto, begrenzte Anfragen pro Tag). Siehe [Verbindung zu einem KI-Anbieter herstellen](../connections/connecting-to-a-provider.md).

1. Installiere Marinara Engine und öffne die App im Browser. Deine Plattform wählst du unter [Marinara Engine installieren](../INSTALLATION.md).
2. Füge eine Verbindung hinzu: einen API-Key für einen KI-Dienst. Siehe [Verbindung zu einem KI-Anbieter herstellen](../connections/connecting-to-a-provider.md).
3. Wähl die Modelle, die die Verbindung nutzen soll. Wie das geht, zeigt dieselbe Anleitung.
4. Erstelle oder importiere einen Charakter. Öffne **Library → Characters** (Bibliothek → Charaktere), indem du oben rechts auf **Library** klickst, und klick dann auf **New character** (neuer Charakter). Oder klick auf **Import** (Importieren), um eine Karte aus einer Datei hereinzuholen. Siehe [Charaktere anlegen und bearbeiten](../characters/creating-and-editing-characters.md).
5. Klick auf der Startseite auf **Conversation**, **Roleplay** oder **Game**. Oder öffne deine Chats: Klick oben rechts auf **Bibliothek**, wähle oben in der Seitenleiste **Chats**, dann den Tab **Conversation**, **Roleplay** oder **Game** und klick auf **Neu**.
6. Die Einrichtungsseite öffnet sich im neuen Tab. Wähl einen Charakter und klick dann auf **Start**. In Roleplay kannst du auch eine **Inhaltseinstufung** wählen; sie ist optional.

Was du siehst: Der neue Chat öffnet sich, und du kannst deine erste Nachricht schreiben.

Hast du noch keine Verbindung, öffnet Marinara zuerst das Fenster zum Hinzufügen einer Verbindung.

Eine Online-KI bringt Marinara nicht mit. Die meisten verbinden sich mit einem Online-Dienst. Du kannst auch **Sidecar** herunterladen, das eingebaute Modell, das ohne API-Key auf dem Computer läuft, auf dem Marinara läuft. Es eignet sich für kleine Hilfsaufgaben wie Tracker, nicht für deine Chats. Siehe [Sidecar einrichten](../connections/local-model.md).

Beim ersten Öffnen fragt Marinara nach deinem Alter und deiner Sprache. Danach startet eine kurze geführte Tour. Siehe [Das Tutorial beim ersten Start](tutorial.md). Die letzte Karte bietet die [Einführung in KI-Rollenspiele](tutorial.md#play-the-introduction-to-ai-roleplay) an, die dir hilft, deinen ersten Charakter und Chat zu erstellen. Du kannst sie auch später über **Die Engine kennenlernen** auf der Startseite starten. Hängst du bei einem Schritt fest? Frag Professor Mari, die eingebaute Assistentin: [Professor Mari, deine Assistentin in der App](professor-mari.md).

<a id="confirm-your-age-and-accept-the-terms"></a>

### Alter bestätigen und Nutzungsbedingungen annehmen

Marinara Engine ist nur für Erwachsene. Noch vor allem anderen fragt es, ob du 18 oder älter bist, und zeigt die Nutzungsbedingungen. Eine Installation aus der Zeit vor diesem Bildschirm fragt nach ihrem Update.

1. Klick unter **Are you 18 or older?** (Bist du 18 oder älter?) auf **Yes** (Ja). Marinara fragt das einmal und bei dieser Installation nie wieder.
2. Lies die wichtigsten Punkte. Die Links öffnen die vollständigen Nutzungsbedingungen (**Terms of use**) und die Datenschutzerklärung (**Privacy policy**).
3. Klick auf **Accept** (Annehmen). Ändern sich die Bedingungen später, zeigt Marinara sie vielleicht noch einmal.

Der Server behält beide Antworten, deshalb fragen deine anderen Browser auf keinem Gerät noch einmal. Die App auf jedem Handy fragt selbst einmal. Auf einem Server, den mehrere Personen nutzen, gilt eine Antwort für alle.

**No** (Nein) schließt die Desktop-App und die Android-App. Ein Browser und ein iPhone zeigen stattdessen **Marinara Engine is for adults only** (Marinara Engine ist nur für Erwachsene), und du schließt die Seite oder die App selbst. Hast du aus Versehen auf **No** geklickt, schließ den Browser-Tab oder die App und öffne Marinara wieder.

<a id="choose-your-language"></a>

### Deine Sprache wählen

Danach zeigt eine neue Installation die Sprachen, jede mit ihrem eigenen Namen. Gibt es Marinara in der Sprache deines Geräts, ist sie schon ausgewählt.

1. Wähl eine Sprache.
2. Klick auf **Continue** (Weiter). Jede Sprache außer Englisch wird einmal heruntergeladen, dieser Schritt braucht also eine Internetverbindung.

Schlägt der Download fehl, klick auf **Try again** (erneut versuchen) oder auf **Continue in English** (auf Englisch weitermachen). Du kannst die Sprache später unter **Einstellungen → Allgemein → Sprache** ändern.

<a id="finding-your-way-around"></a>

## So findest du dich zurecht

Marinara hat zwei feste Bereiche, die bei jedem Theme an ihrem Platz bleiben:

- **Die obere Leiste.** Links stehen das Marinara-Logo, das dich zur Startseite bringt (es leuchtet auf, wenn du mit dem Mauszeiger darauf zeigst), und je ein Tab für jeden geöffneten Chat, Charakter und jede geöffnete Seite. Rechts findest oder öffnest du über die Schaltfläche **+** (Suche oder <kbd>Ctrl</kbd>+<kbd>K</kbd>, auf dem Mac <kbd>⌘</kbd>+<kbd>K</kbd>) alles: einen Chat, einen Charakter, ein Regex-Skript, einen Hintergrund, eine Einstellung, eine Anleitung oder eine Frage an Professor Mari (siehe [Suche](search.md)). Danach zeigt die Pfannkuchen-Schaltfläche 🥞 (**AIO**, kurz für All-in-one) den Prompt, den ein Chat sendet (siehe [AIO](../prompts/prompt-viewer.md)). Anschließend stehen **Dokumentation** für diese Anleitungen, bei geöffnetem Chat die **Chat-Einstellungen** und **Bibliothek**, die die Bibliotheksansicht der Seitenleiste öffnet. Solange die Seitenleiste sichtbar ist, leuchtet die Schaltfläche (auch in der Chat-Ansicht); erneutes Drücken blendet sie aus. Um die Seitenleiste stattdessen links anzudocken, nutze **Seite der Bibliothek** unter [Darstellungseinstellungen](../appearance/appearance-settings.md); **Bibliothek** wandert dann nach links in der oberen Leiste, neben das Logo.
- **Die Seitenleiste** rechts hat oben einen Umschalter **Chats | Bibliothek**. **Chats** listet deine Chats unter den Tabs **Conversation**, **Roleplay** und **Game** auf (siehe [Deine Chat-Liste verwalten](../chats/managing-chats.md)). **Bibliothek** listet **Charaktere**, **Personas**, **Lorebooks**, **Voreinstellungen**, **Chat-Setups**, **Regex-Skripte**, **Verbindungen**, **Agenten**, **Eigene Tools** und **Assets**, danach **Einstellungen** und **Erweiterungen**. Wähl einen Eintrag, um seine Seite in der Mitte zu öffnen.

Während die Engine an etwas arbeitet, das du gerade nicht ansiehst, erscheint links von **+** in der oberen Leiste die Anzeige **Working** (auf dem Handy eine runde Schaltfläche mit einer Zahl). Klick darauf, um zu sehen, was läuft und mit welchem Modell:

- Bilder und Videos, die gerade erstellt werden, auch ein ganzes Sprite-Set (eine Zeile zeigt, wie viele laufen und wie viele warten)
- Add-ons wie Noodle, die mit einem Modell schreiben, etwa bei einer geplanten Aktualisierung der Timeline
- das integrierte Modell bei Arbeiten neben deiner Antwort, mit **Your reply is waiting for it**, wenn eine Antwort darauf wartet
- ein Charakter, der dir von sich aus schreibt, und Zusammenfassungen vergangener Chat-Tage
- das Lesen von Bildern für die Suche, das Aufbereiten von Dateien für die Seitensuche, das Vektorisieren von Lorebooks und Aktualisierungen der Erinnerungen nach einer Antwort
- Modelldownloads, automatische Backups, Add-on-Installationen und Updates von Marinara Engine

Bilder und Videos haben **Stopp**, das Lesen von Bildern hat **Pause**. Zeilen zu einem Chat bieten **Öffnen**. Arbeiten, die innerhalb von zwei Sekunden enden, erscheinen nie. Wenn nichts läuft, verschwindet die Anzeige.

Am Computer kannst du auch zwei Seiten nebeneinander anzeigen. Siehe [Geteilte Ansicht](tabs-and-drafts.md#split-view-two-pages-at-once).

Auf dem Handy oder Tablet bringt dich das Logo oben links zur Startseite, und **Bibliothek** (die Stapel-Schaltfläche) steht oben rechts. Bibliothek schiebt die Seitenleiste mit geöffneter Bibliotheksansicht über die Seite und schließt sie beim erneuten Antippen, auch aus **Chats** heraus (ist **Seite der Bibliothek** auf **Links** gestellt, sitzt die Schaltfläche neben dem Logo und die Seitenleiste gleitet von links herein), mit demselben Umschalter **Chats | Bibliothek** oben; in ihrer Bibliotheksansicht stehen unten **Einstellungen**, **Dokumentation** und **Alle Tabs**. Tipp zum Suchen auf den Titel in der oberen Leiste. Über die Schaltfläche mit der Zahl siehst du deine offenen Tabs. Siehe [Tabs, geteilte Ansicht und ungespeicherte Änderungen](tabs-and-drafts.md) und [Touch-Gesten](../chats/messages.md#touch-gestures).

## Der Home-Bildschirm im Überblick

Home erscheint, solange kein Chat geöffnet ist. Oben siehst du eine Begrüßung, die Versionsnummer sowie **Conversation**, **Roleplay** und **Game**; jede dieser Schaltflächen startet einen neuen Chat im jeweiligen Modus. Solange noch kein Modell eingerichtet ist, öffnet **Neue Verbindung** das Fenster **Neue Verbindung**. **Professor** öffnet Professor Mari in einem eigenen Tab. Auch eine installierte App (etwa Story Writer) fügt hier eine Schaltfläche hinzu, und mit **Widgets** wählst du, welche Karten darunter erscheinen.

**Panel zum Fortsetzen (sehr breite Bildschirme).** Ab etwa 2.560 Pixeln Breite (gemessen an der Seite selbst, sodass jede Seite einer geteilten Ansicht einzeln zählt) behalten die Widgets die übliche Breite von Home und sind jeweils so hoch wie ihr Inhalt. Direkt daneben steht ein Panel **Fortsetzen**; beide sind gemeinsam mittig auf der Seite ausgerichtet. Das Panel enthält die letzten Nachrichten deines zuletzt genutzten Conversation- oder Roleplay-Chats, ein Antwortfeld, das in diesen Chat sendet (klick auf **Senden** oder drück <kbd>Ctrl</kbd>+<kbd>Enter</kbd>), **Chat öffnen**, **Daneben öffnen** (öffnet den Chat auf der anderen Seite einer [geteilten Ansicht](tabs-and-drafts.md#split-view-two-pages-at-once)) und **Warten auch auf dich**, deine anderen kürzlich genutzten Chats. **Panel ausblenden** blendet es aus; **Panel anzeigen** neben **Widgets** holt es zurück. Unterhalb dieser Breite bleibt Home unverändert.

Im klassischen Layout (unter **Settings → Appearance → Theme → New layout** schaltest du das neue Layout aus) sieht Home stattdessen wie ein Webbrowser aus: mit Tabs, einer Suchleiste und Lesezeichen für **Discord**, **Support**, **Credits**, **Documentation**, **Tutorial**, **FAQ**, **Achievements** und **Widgets**.

<a id="choose-a-chat-mode"></a>

## Einen Chat-Modus wählen

Den Modus wählst du, wenn du einen Chat startest.

- **Conversation**: ein schlichter KI-Chat, aufgemacht wie ein Messenger. Siehe [Conversation Mode: Erste Schritte](../conversation/getting-started.md).
- **Roleplay**: eine Geschichte mit einem oder mehreren Charakteren. Die App behält die Szene im Blick, etwa Ort und Zeit. Siehe [Roleplay Mode: Erste Schritte](../roleplay/getting-started.md).
- **Game**: ein Einzelspieler-Spiel. Die KI übernimmt die Rolle des Game Masters, der die Geschichte erzählt. Du bekommst eine Gruppe von Gefährten (eine Party), Würfelwürfe, Karten und Quests. Siehe [Game Mode: Erste Schritte](../game/getting-started.md).

## Home-Widgets

Widgets sind kleine Karten, die du ein- und ausblenden und verschieben kannst.

1. Klick auf Home auf **Widgets**. **Einstellungen → Allgemein → Startseite** öffnet sich. Dort sind die Widgets unter **Eingebaut**, **Agenten** und **Persönlich** aufgeführt.
2. Schalte den Schalter eines Widgets ein oder aus, um es ein- oder auszublenden. Ein wieder eingeblendetes Widget kommt an den ersten freien Platz auf Home.
3. Um ein Widget zu verschieben, zieh auf Home den Griff in seiner oberen rechten Ecke. Am Computer erscheint der Griff, wenn du auf das Widget zeigst.

Deine Anordnung wird in diesem Browser gespeichert. Persönliche Widgets haben außerdem Schaltflächen zum Bearbeiten und Löschen. Im klassischen Layout hat **Browser-Leiste** unten im Widgets-Fenster einen einzigen Schalter: **Adressleiste anzeigen** blendet am Computer die Suchleiste von Home ein oder aus.

Professor Mari baut dir ein persönliches Widget, wenn du sie darum bittest. Auch installierte Agenten können Widgets hinzufügen.

## Referenz: eingebaute Widgets

Jedes Widget hat einen Namen: den Titel seiner Karte auf der Startseite, der auch an seinem Schalter unter **Einstellungen → Allgemein → Startseite** steht. Die kleine Zeile über dem Kartentitel dient nur der Stimmung.

| Widget | Was es tut | Anfangs sichtbar |
| --- | --- | --- |
| **Professor Mari** | **Professor Mari fragen** öffnet ihren Chat. | Ja |
| **Letzte Chats** | Deine neuesten Chats. Klick auf einen, um ihn wieder zu öffnen. Ohne Chats: **Hier erscheinen deine Chats**. | Ja |
| **Zum Ausprobieren** | Die nächsten drei kleinen Aufgaben, jeweils zu einer Funktion. Wenn du alle ausprobiert oder die Tipps ausgeschaltet hast, stehen hier stattdessen **Dokumentation**, **Willkommenstour erneut abspielen** und **FAQ lesen**. Siehe [Zum Ausprobieren](#things-to-try). | Ja |
| **Neuigkeiten** | Die laufende Version, **Neuigkeiten ansehen** und **Versionshinweise lesen**. | Ja |
| **In geselliger Runde** | Links zu **Discord**, **Hilfe** und **Mitwirkende**. | Ja |
| **Charakterbibliothek** | Jeden Tag eine neue Auswahl deiner Charaktere. | Nein |
| **Agents to try** | Agenten, die du noch nicht installiert hast. **Agenten durchstöbern** öffnet den Katalog. | Nein |
| **Charakter des Tages** | Ein Charakter aus deiner Bibliothek, mit **Chat starten** und **Charakter ansehen**. | Nein |
| **Gerade jetzt** | Das heutige Datum und die Uhrzeit. | Nein |
| **Erfolge** | Deine neuesten und deine fast erreichten Errungenschaften. Die Einstellung für Erfolge muss eingeschaltet sein. | Nein |

<a id="things-to-try"></a>

## Zum Ausprobieren

Das Widget **Zum Ausprobieren** schlägt dir die nächsten drei Funktionen zum Ausprobieren vor. Jede Aufgabe baut auf der vorherigen auf: Aus einem Galeriebild wird ein Sticker, den du anschließend in einem Chat verschickst.

Am Anfang steht die Tour **Grundlagen: Hier geht’s los** mit den ersten Schritten für neue Nutzer: mit **Neue Verbindung** ein KI-Modell hinzufügen, einen Charakter finden (online suchen oder eine Kartendatei importieren), eine Persona erstellen, einen Conversation- und einen Roleplay-Chat starten, zu einer anderen Antwort wischen, eine Nachricht bearbeiten und Dinge über die Suche finden. Wenn du von SillyTavern oder Character.AI kommst, erscheint **Du kommst von SillyTavern? Importiere deine Daten** von Anfang an; die Aufgabe ist optional, du kannst sie also überspringen, wenn sie nicht auf dich zutrifft. Sobald du einen eigenen Charakter erstellt hast, wird **Einen Charakter finden** nicht mehr vorgeschlagen, und sobald du chattest, auch der SillyTavern-Import nicht mehr. Beide bleiben unter **Alle ansehen** verfügbar. Wenn du ein Game startest, öffnet sich die Tour **Game Mode**. Home-Widgets hinzufügen und ein Layout der Chat-Einstellungen speichern findest du unter **Dein Arbeitsbereich**.

- Klick auf eine Aufgabe, um die passende Stelle in der App zu öffnen. Eine Suchaufgabe öffnet die Suche, eine Startaufgabe beginnt die Einrichtung des jeweiligen Chats, und die Widget-Aufgabe hebt die Schaltfläche **Widgets** mit einem Ring hervor. Gibt es keine passende Stelle, öffnet sich die Anleitung am erklärenden Abschnitt; auf einem Handy oder Tablet öffnen die Aufgaben zum Wischen und Bearbeiten die Touch-Gesten.
- Klick auf das Häkchen, um die Aufgabe als erledigt zu markieren, oder auf das Kreuz, um sie zu überspringen. Eine übersprungene Aufgabe erscheint nicht wieder.
- Die meisten Aufgaben haken sich selbst ab, sobald Marinara erkennt, dass du sie erledigt hast, etwa durch einen Chat im jeweiligen Modus einen Swipe oder eine Bearbeitung oder ein Sticker-Label. Die anderen hakst du selbst ab.
- **Alle ansehen** am Fuß der Karte listet alle Aufgaben nach Tour auf, jeweils mit **Zeig es mir**. Bis die Grundlagen-Tour abgeschlossen ist, zählt die Schaltfläche nur deren Aufgaben, zum Beispiel **Alle anzeigen (3/10 für den Einstieg)**. Die Aufgaben einer Tour erscheinen, sobald die Aufgaben erledigt sind, auf denen sie aufbauen. Touren unter **Nur in diesem Layout** behandeln Funktionen des neuen Layouts. Eine Aufgabe nur für Handys, etwa das Wischen auf der oberen Leiste, erscheint nur auf einem Handy oder Tablet. Zum Ausprobieren deckt die wichtigsten Funktionen ab; die Dokumentation den Rest.
- Wenn du eine Tour abschließt, schaltest du ihre Errungenschaft in der Kategorie **Entdecker** frei. Optionale Aufgaben sind dafür nicht nötig.

Das Widget richtet sich nach **Funktionstipps** unter **Einstellungen > Allgemein > Bestätigungen & Hilfe**. Bei ausgeschalteten Tipps zeigt es die Links zu den Anleitungen. Der Fortschritt wird in diesem Browser gespeichert.

### KI-Grundlagen und Vertiefungen

Unter **Alle ansehen** gibt es zwei weitere Tabs:

- **KI-Grundlagen**: eine kurze Tour für alle, die neu beim Chatten mit KI sind. Sie erklärt, was ein Modell ist, welche Arten Marinara nutzt und was Tokens, Kontext, Charaktere, Personas und Lorebooks bedeuten. Wenn du möchtest, hilft sie dir auch, ein Modell einzurichten (diesen Schritt kannst du überspringen). Zum Schluss lernst du Professor Mari kennen. Sie wird auf der letzten Karte der Willkommenstour angeboten. Überspringst du das Tutorial, fragt später einmal ein kleines Fenster nach, sobald du dein erstes Hauptmodell eingerichtet hast. Siehe [KI-Grundlagen](ai-basics.md).
- **Vertiefungen**: Einstellungen, bei denen die Wahl nicht auf der Hand liegt, und Funktionen, die nur wenige entdecken, etwa CSS in den **Notizen des Erstellers** einer Karte. Die Gruppen, die du am häufigsten nutzt, stehen zuerst. Nur **Verstanden** auf der Karte einer Vertiefung hakt sie ab; eine Zeile hat kein eigenes Häkchen.

Jede Station öffnet ihre Anleitung an der passenden Stelle und hebt diese hervor. Darunter erklärt eine Karte den Inhalt in einfachen Worten. Klick auf **Verstanden**, um die Station abzuhaken; in **KI-Grundlagen** öffnet sich damit die nächste Station. Sobald du den **Core**-Pfad abgeschlossen hast, schlägt die letzte Zeile des Widgets eine Vertiefung vor. Schließt du **KI-Grundlagen** oder eine Gruppe von Vertiefungen ab, schaltest du eine Errungenschaft der Kategorie **Explorer** frei. Hast du alle Vertiefungen abgeschlossen, kommt eine weitere hinzu. Auch das Angebotsfenster richtet sich nach **Feature tips**.

## Wo du Hilfe bekommst

- Frag Professor Mari auf dem Home-Bildschirm.
- Öffne im Widget **Zum Ausprobieren** zuerst **Alle ansehen** und dann **FAQ lesen**, um schnelle Antworten zu bekommen.
- Klick in der oberen Leiste auf **Docs**, um die Anleitungen in der App zu öffnen.
- Klick im Widget **In geselliger Runde** auf **Discord**, um zur Community zu kommen, oder auf **Support**, um das Projekt zu unterstützen.

Wenn etwas kaputt ist, siehe [Fehlerbehebung in Marinara Engine](../TROUBLESHOOTING.md).

## Verwandte Anleitungen

- [Marinara Engine installieren](../INSTALLATION.md)
- [Verbindung zu einem KI-Anbieter herstellen](../connections/connecting-to-a-provider.md)
- [Charaktere anlegen und bearbeiten](../characters/creating-and-editing-characters.md)
- [Das Tutorial beim ersten Start](tutorial.md)
- [Tabs, geteilte Ansicht und ungespeicherte Änderungen](tabs-and-drafts.md)
- [Professor Mari, deine Assistentin in der App](professor-mari.md)
