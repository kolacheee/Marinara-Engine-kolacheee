# Darstellungseinstellungen

Der Tab **Appearance** (Darstellung) bestimmt, wie Marinara aussieht: Farben, Textgröße, Abstände, Hintergründe sowie die Schaltflächen und Fenster des Chats. Mit den danebenliegenden Tabs **Conversation**, **Roleplay** und **Game** gestaltest du den jeweiligen Chat-Modus.

Vier Auswahllisten bestimmen das Aussehen. Die Zeile unter **Theme** erklärt ihre Aufgaben: **Visueller Stil** legt das grundlegende Aussehen fest, ein **CSS-Theme** gestaltet darauf aufbauend die ganze App um, **Chat-Widget-Stil** (**Chat-Schaltflächen & Fenster**) ändert nur die Schaltflächen und Fenster im Chat, und das eigene **Theme** eines Chats in den **Chat-Einstellungen** hat für diesen Chat Vorrang. Tippe auf dem Handy auf **?** neben **Erscheinungsbild**, um die Erklärung zu lesen.

Suchst du etwas anderes?

- Ein fertiges Aussehen oder ein eigenes Theme: [Eigene CSS-Themes](custom-css-themes.md).
- Eine andere Schrift: [Eigene Schriftarten und Google Fonts](fonts.md).
- Ein Hintergrundbild für den Chat: [Hintergrundbibliothek](chat-backgrounds.md).
- Das eigene Aussehen eines Charakters im Chat: [Anleitung zum Card-CSS-Theming](card-css-theming.md).

## Die Darstellungseinstellungen öffnen

1. Öffne **Library → Settings** (Bibliothek → Einstellungen).
2. Klick auf den Tab **Appearance**.
3. Klick in der Zeile unterhalb der Tabs auf einen Abschnittsnamen, um dorthin zu springen, oder scrolle.

Auf dem Handy zeigt **Einstellungen → Erscheinungsbild** eine Liste der Abschnitte. Tippe auf einen, um ihn zu öffnen. **Layout** erscheint auf einem Handy oder Tablet nur in der Android-App.

| Tab | Abschnitte |
| --- | --- |
| **Appearance** | **Theme** (Theme), **CSS-Themes**, **Schriftarten & Textgröße**, **Accessibility** (Barrierefreiheit), **Textfarben**, **Layout**, **Effects** (Effekte), **Backgrounds** (Hintergründe), **Chat-Schaltflächen & Fenster** |
| **Conversation** | **Conversation-Layout**, **Zeitpläne & Zeitzone**, **Conversation-Hintergrund** |
| **Roleplay** | **Tracker-Panel**, **Roleplay-Nachrichten**, **Avatare**, **Visual Novel** |
| **Game** | **Game-Text**, **Game-Grafiken**, **Spielressourcen** |

Um neu anzufangen, klick unten in **Theme** auf **Erscheinungsbild zurücksetzen**. Das setzt das Aussehen auf die Marinara-Standardwerte zurück, entfernt den Hintergrund des aktuellen Chats und deaktiviert jedes eigene Theme.

Im klassischen Layout liegen diese Abschnitte im Tab **Appearance** hinter vier Schaltflächen: **App**, **Conversation**, **Roleplay** und **Game**.

## Theme

| Einstellung | Was sie tut |
| --- | --- |
| **Visueller Stil** | Ein Dropdown-Menü mit der Beschreibung des gewählten Stils darunter. **Default (Marinara)** nutzt Pflaumen- und Pinktöne mit einem Sternenhintergrund. **SillyTavern** ist aufgeräumt und minimalistisch wie das ursprüngliche SillyTavern. Die Wahl ändert nur das Aussehen und hat nichts mit dem Import aus SillyTavern zu tun. **Stage** nutzt die Pflaumen-, Messing- und Karmesintöne des neuen Layouts. Ein Stil ändert Akzent, Flächen und Effekte; die Farben der Chat-Modi (Cyan für Conversation, Orange für Roleplay, Pink für Game) bleiben in jedem Stil gleich, ebenso die Home-Widgets und Abzeichen, die sich danach richten. |
| **Neues Layout** | Standardmäßig an. Schalte die Option aus, um zum klassischen Layout zurückzukehren. Diese Anleitungen beschreiben zuerst das neue Layout. |
| **Look on this device** (Aussehen auf diesem Gerät) | **Same as my other devices** (wie auf meinen anderen Geräten, der Standard) teilt deinen visuellen Stil, deine Farben, deine Schriftart und dein eigenes Theme mit allen Geräten. **Only this device** (nur dieses Gerät) gibt diesem Gerät ein eigenes Aussehen, zum Beispiel Light auf dem Handy und Dark am Computer. |
| **Farbschema** | **Dark** (der Standard), **Light**, **Follow system** (Systemeinstellung folgen) oder **Follow time of day** (Tageszeit folgen); die letzte Option wechselt nach der Uhr dieses Geräts zu den von dir gewählten Zeiten. |
| **Eigener Mauszeiger** | Standardmäßig an. Nutzt den Marinara-Zeiger in der Akzentfarbe. Schalte die Option aus, um deinen Systemzeiger zu nutzen oder den Zeiger von einem eigenen Theme festlegen zu lassen. |
| **Akzentfarbe** | Schaltflächen, aktive Symbole, Fokusrahmen, Hervorhebungen und Umrandungen. Standard ist **Marinara-Verlauf**, ein Verlauf aus Pink, Orange und Cyan. |
| **Akzentpuls** | Lässt den Akzent sanft heller und dunkler werden oder durch die Farben eines Verlaufs wandern. Am Desktop standardmäßig an, auf dem Handy aus. |
| **RGB-Modus** | Schickt den Akzent durch einen Regenbogen. Deine gespeicherte **Akzentfarbe** bleibt unverändert. Standardmäßig aus. |
| **Tint menus with the accent color** | Standardmäßig aus. Legt einen durchscheinenden Akzentfarbton über alle Menüs, Listen und Pop-ups, auch auf dem Handy. Folgt **Akzentpuls** und **RGB-Modus**; ist beides aus und der Akzent ein Farbverlauf, wird dessen Hauptfarbe verwendet. |

**Akzentfarbe** akzeptiert eine einfarbige Angabe oder einen Farbverlauf, also einen weichen Übergang zwischen zwei oder mehr Farben. Klick auf **Auf Standard zurücksetzen**, um zum Standard zurückzukehren. Der App-Hintergrund richtet sich nach dem dunklen oder hellen Modus; ein eigenes Theme kann ihn selbst festlegen. Es kann immer nur eine der Optionen **Akzentpuls** und **RGB-Modus** an sein.

### App icon

Die Desktop-App und die Handy-Apps können ein anderes Symbol zeigen. Im Browser gibt es diese Einstellung nicht, in der Termux-APK auch nicht.

1. Öffne **Einstellungen → Erscheinungsbild → Theme**.
2. Wähl unter **App icon** (App-Symbol) eines der sieben Symbole.

Um zum üblichen Symbol zurückzukehren, wähl **Default** (Standard).

| App | Wo dein Symbol erscheint |
| --- | --- |
| Android | Auf dem Startbildschirm und in der App-Liste, ein paar Sekunden nachdem du die App verlassen hast. |
| iPhone und iPad | Auf dem Home-Bildschirm, sofort. Das System zeigt dazu eine Meldung. |
| Windows | Im Fenster, in der Taskleiste und im Infobereich. Verknüpfungen behalten das Standardsymbol. |
| macOS | Im Dock, solange die App geöffnet ist. |
| Linux | Im Fenster und im Infobereich. Dock und Anwendungsmenü behalten eventuell das Standardsymbol. |

Die App merkt sich diese Auswahl auf dem Gerät, auf dem du sie getroffen hast. Sie steckt weder in deinen Backups noch in deinem Profil, und deine anderen Geräte behalten ihr eigenes Symbol. Ein Update der App ändert daran nichts.

## Schriftarten & Textgröße

- **Font** (Schrift) legt die App-Schriftart fest. Siehe [Eigene Schriftarten und Google Fonts](fonts.md).
- **Anzeigegröße** legt die Basis-Textgröße der gesamten App auf diesem Gerät fest. Die Änderung gilt sofort.

| Auswahl | Größe |
| --- | --- |
| **Tiny** | 12 px |
| **Small** | 14 px |
| **Medium** | 16 px |
| **Default** | 17 px |
| **Large** | 19 px |
| **Größer** | 22 px |
| **Extra large** | 26 px |
| **Extra extra large** | 30 px |
| **Maximum** | 34 px |

Auf einem Handy schaffen die Ansichten bei größeren Anzeigegrößen Platz für den größeren Text. Die Schaltflächen der oberen Leiste wachsen nicht weiter, und der Chat-Titel zeigt das Symbol des Modus ohne dessen Kürzel (**CO**, **RP** oder **GM**). Die Home-Schaltflächen **Conversation**, **Roleplay** und **Game** verteilen sich auf mehr Zeilen, statt ihre Namen zu kürzen. **Letzte Chats** zeigt den Modus jedes Chats als Symbol an. Dadurch bleibt für den Chatnamen Platz auf bis zu zwei Zeilen.

- **Chat-Schriftgröße** ist ein Schieberegler für den Text der Chat-Nachrichten, von 12 px bis 72 px. Der Standard ist 16 px. Die angezeigte Größe gilt bei der Standard-Anzeigegröße; eine größere oder kleinere **Anzeigegröße** skaliert den Chat-Text mit dem Rest der App.
- **Bildgröße im Chat** legt fest, wie groß Bilder in Conversation- und Roleplay-Nachrichten erscheinen: **Klein**, **Mittel**, **Groß** (der Standard) oder **Volle Größe**, ohne Höhenbegrenzung. Bei **Volle Größe** füllen Bilder im Nachrichtentext außerdem die Nachrichtenbreite aus. Um die Größe für einen einzelnen Chat einzustellen, zeig auf ein Bild (auf dem Smartphone tippst du auf die Nachricht), wähle die Schaltfläche **Bildgröße** in seiner Ecke und dann eine Größe. Dieser Chat behält anschließend seine eigene Größe. Ein Bild, dessen Gestaltung die Karte selbst vorgibt, bleibt so, wie die Karte es festlegt.

## Barrierefreiheit

| Einstellung | Was sie tut |
| --- | --- |
| **Line spacing** (Zeilenabstand) | Abstand zwischen Zeilen in Nachrichten und längeren Texten: **Default**, **Relaxed (1.6)**, **Loose (1.8)** oder **Double (2.0)**. Menüs und Schaltflächen behalten ihre Größe. |
| **Letter spacing** (Zeichenabstand) | Abstand zwischen Buchstaben überall: **Default**, **A little wider**, **Wider** oder **Widest**. |
| **High contrast** (hoher Kontrast) | Kräftigere Farben für Text, Rahmen und Fokus. **Follow system** aktiviert die Option, wenn dein Gerät mehr Kontrast anfordert. |
| **Strong focus rings** (starke Fokusrahmen) | Eine dicke Umrandung für das Element, auf dem sich die Tastatur gerade befindet. <kbd>Tab</kbd> bietet außerdem Links zum **Skip to content** (zum Inhalt springen) an. |
| **Reduce motion** (Bewegung reduzieren) | Stoppt Animationen, Übergänge, **Akzentpuls** und Theme-Effekte. Die Option schaltet sich von selbst ein, wenn dein Gerät weniger Bewegung anfordert. |
| **Theme art strength** (Stärke der Theme-Grafik) | Bestimmt, wie deutlich das Hintergrundbild und die Overlays eines eigenen Themes (Regen, Blätter, Scanlines) zu sehen sind. Senke den Wert, wenn die Grafik eines Themes Text schwer lesbar macht. |
| **Farben für Farbsehschwäche** | Nutzt Blau und Orange statt Grün und Rot für Statuspunkte, Anzeigen und Delete-Schaltflächen. |

## Textfarben

Jede Farbe hat einen eigenen Wert für Dunkel und Hell. Ihr Name endet je nach verwendetem Farbschema mit **(Dunkel)** oder **(Hell)**.

- **Chat-Textfarbe** ist die Hauptfarbe des Nachrichtentexts. Der Standard ist `#d4d4d4` in Dark und `#1a1025` in Light.
- **Standard-Dialogfarbe** färbt wörtliche Rede, wenn ein Charakter oder eine Persona keine eigene Farbe zur Hervorhebung wörtlicher Rede hat. Die Farben der Karte haben Vorrang. Solange **Preset-Farben anwenden** unter **Chat-Schaltflächen & Fenster** an ist, nutzt wörtliche Rede die Textfarbe dieses Stils.
- **Textfarbe der Chat-Oberfläche** legt den Text der Bedienelemente rund um den Chat fest: Tracker-Widgets, Ordnerbeschriftungen, Beschreibungen in den Einstellungen und Fenster, die über Chat-Schaltflächen geöffnet wurden. Es gelten dieselben Standardwerte wie bei **Chat-Textfarbe**.
- **Text-Umriss / Kontur** legt eine Kontur um den Text, damit er vor unruhigen Hintergründen lesbar bleibt. Stell die Farbe und eine **Width** (Breite) von 0 bis 5 px ein. Der Standard ist 0,5 px, und 0 schaltet die Kontur aus. In **Hell** wird die schwarze Standardkontur nicht gezeichnet (sie ließ dunklen Text fett wirken); wähl eine Konturfarbe für den hellen Modus, um dort eine Kontur zu nutzen.

## Layout

- **Breite der Desktop-Seitenleiste** legt am Computer die Breite beider Seitenleisten fest. Du kannst auch den inneren Rand einer Seitenleiste ziehen oder ihn fokussieren und die Pfeiltasten drücken. Ein Doppelklick auf den Rand oder ein Klick auf **Breite zurücksetzen** stellt die Standardbreite wieder her. Diese Einstellung gilt nur auf diesem Gerät. Auf dem Handy bleibt das Layout unverändert.
- **Seite der Bibliothek** dockt die Seitenleiste mit **Chats** und **Bibliothek** auf der Seite **Rechts** (Standard) oder **Links** im Fenster an. Auf der linken Seite wandert die Schaltfläche **Bibliothek** nach links in der oberen Leiste, neben das Logo. Der Rand der Seitenleiste und der Griff zum Ändern ihrer Breite wandern mit. Auf einem Handy oder Tablet im Hochformat sitzt die Schaltfläche **Bibliothek** neben dem Logo, und die Seitenleiste gleitet von links herein. **Chat-Einstellungen** bleibt rechts.
- **Letzte Nutzung der Chats anzeigen** zeigt den Zeitpunkt am Ende jeder Zeile in der Chatliste an. Die Option ist standardmäßig an.
- **Nachrichtenanzahl anzeigen** zeigt am Ende jeder Zeile in der Chatliste an, wie viele Nachrichten der jeweilige Chat hat. Die Option ist standardmäßig an.
- **Show Android status bar** (Android-Statusleiste anzeigen) zeigt die Statusleiste des Handys in der Android-App.

<a id="effects"></a>

## Effekte

- **Dynamische Wettereffekte (Regen, Schnee, Nebel usw.)** ist standardmäßig an. Es zeigt Wetter passend zu Wetter und Tageszeit der Geschichte, über die der Agent **World State** Buch führt. In einem Roleplay-Chat kannst du das Wetter auch selbst wählen, ganz ohne Agenten: siehe [Das Wetter selbst einstellen](../roleplay/backgrounds.md#set-the-weather-yourself).
- **Umgebungseffekte reduzieren** stoppt dekorative Animationen, Partikel, rotierende Vorschauen und das schrittweise Einblenden von Text. Die Desktop-App schaltet die Einstellung ein, wenn du **Hardwarebeschleunigung** im [Menü ihres Tray-Symbols](../installation/desktop-app.md#use-the-tray-icon) ausschaltest. Du kannst sie wieder ausschalten.
- **Würfelwürfe als Text anzeigen** (standardmäßig aus) zeigt jeden Wurf als kurze Textzeile mit Würfeln, Ergebnissen und Summe statt als animierte Würfel. Gewürfelt wird weiterhin, und Modell und Spiel erhalten die Ergebnisse. Das gilt in allen Chat-Modi, auch für Würfel in Fertigkeitsproben.
- **Reduced paint effects** (reduzierte Paint-Effekte) vereinfacht aufwendige durchsichtige Panels und Schatten, damit langsamere Geräte flüssig bleiben.

## Hintergründe

Der Abschnitt beginnt mit der Bezeichnung **Hintergrund des geöffneten Chats**; die Bildauswahl steht ganz am Ende. Die Einstellungen dazwischen gelten für alle Chats:

- **Hintergrundunschärfe**: zeichnet den Hintergrund hinter dem Chat weich, von **Aus** bis 24 px.
- **Theme-Überlagerungen**: bestimmt, wie stark die Tönung, das Raster und die Randabschattung eines Themes über dem Hintergrundbild liegen: **Vollständig**, **Sanft** oder **Aus**.
- **Conversation background image opacity** (Deckkraft des Hintergrundbilds in Conversation): bestimmt, wie deutlich der Chat-Hintergrund im Conversation-Modus zu sehen ist.
- **Chat background behind side panels** (Chat-Hintergrund hinter Seitenpanels): verteilt den Hintergrund des offenen Chats weichgezeichnet hinter den Seitenleisten und der oberen Leiste.
- **Hintergründe der Chatliste**: zeigt den Hintergrund jedes Chats als gedämpftes Banner hinter seiner Zeile in der Chat-Liste. Wähle **Active & hovered**, **Every row** oder **Aus**.

Die Auswahl am Ende des Abschnitts zeigt den Hintergrund des geöffneten Chats (oder **Standardhintergrund**) und bis zu drei Bilder unter **Zuletzt verwendet**. Klick auf ein Bild, um es in diesem Chat zu verwenden, oder auf **Bibliothek durchstöbern**, um ein anderes zu wählen. Im Chat hat **Chat-Einstellungen → Hintergrund** dieselbe Funktion.

Siehe [Hintergrundbibliothek](chat-backgrounds.md).

<a id="chat-buttons--windows"></a>

## Chat-Schaltflächen & Fenster

**Chat widget style** (Chat-Widget-Stil) bestimmt das Aussehen der verschiebbaren Schaltflächen, Fenster und Abschnitte des Chats. Wähle **Default**, **Dottore** (Eisblau, blasses Metall und abgeschrägte Ecken) oder **Professor Mari** (goldverzierte Märchenbuchrahmen und edelsteinblaue Töne). Die Auswahl setzt die darunterliegenden Bedienelemente zurück.

| Bedienelement | Was es tut |
| --- | --- |
| **Font** | **Preset font** (Preset-Schrift), **App font** (App-Schrift), **Sans serif** (serifenlos), **Storybook serif** (Buchschrift mit Serifen) oder **Technical monospace** (technische Festbreitenschrift). |
| **Shape** (Form) | **Preset shape** (Preset-Form), **Rounded** (abgerundet), **Square** (eckig), **Cut corners** (abgeschrägte Ecken) oder **Arched** (bogenförmig). |
| **Button size (px)** (Schaltflächengröße in px) | Ändert die Größe verschiebbarer Chat-Schaltflächen und ihrer Symbole. Gib 32 bis 96 ein oder lass das Feld für den Standard leer. |
| **Rahmen- und Schaltflächenfarbe**, **Hintergrundfarbe**, **Textfarbe** | Die drei Hauptfarben. Setze eine zurück, damit sie wieder dem Preset und Dark oder Light folgt. |
| **Apply preset font** (Preset-Schrift anwenden), **Apply preset shape** (Preset-Form anwenden), **Apply preset colors** | Übertragen den Stil auch auf Nachrichten, Eingabefelder und Chat-Bedienelemente. Standardmäßig aus. |

Professor Mari kann einen eigenen Chat-Stil für dich erstellen. Bitte sie im Chat darum.

## CSS-Themes

Fertige Themes sowie Themes, die du selbst erstellst oder importierst. Siehe [Eigene CSS-Themes](custom-css-themes.md).

## Der Tab Conversation

- **Chat-Layout** (in **Conversation-Layout**) ändert mit einer Live-Vorschau, wie Conversation-Nachrichten aussehen. **Linear** (der Standard) zeigt Zeilen im Chat-Stil. **Sprechblasen** zeigt Sprechblasen wie im Messenger.
- **Custom bubble width** (standardmäßig aus) legt fest, wie breit Nachrichtenblasen im Layout **Bubbles** auf breiten Bildschirmen werden können. Ist die Option aus, endet eine Blase bei einer Lesebreite von etwa 65 bis 75 Zeichen pro Zeile. Schalte sie ein, um den Regler **Bubble width** von 40 % bis 100 % des Chatbereichs anzuzeigen, beginnend bei 75 %; bei 100 % füllen Blasen die Zeile neben dem Avatar. **Linear**-Zeilen nutzen bereits die volle Breite und ändern sich nicht.
- **Custom message box width** (standardmäßig aus) macht das Eingabefeld unten im Chat schmaler und zentriert es. Schalte die Option ein, um den Regler **Message box width** von 40 % bis 100 % des Chatbereichs anzuzeigen, beginnend bei 75 %.
- Auf Handys und in Fenstern unter 768 Pixeln Breite bleiben für beide Einstellungen die Standardbreiten erhalten.
- **Avatarform** ist **Circular** oder **Square**. Die Größe der Avatare bleibt gleich.
- **Profilbilder auf Handys** legt für alle Chat-Modi fest, welche Bilder neben Nachrichten auf einem Handy erscheinen. **Mini** (der Standard) zeigt ein kleines Bild neben jedem Namen: vor dem Namen eines Charakters und hinter deinem. So behalten Nachrichten die volle Breite. **Vollständig** behält die Bildspalte bei, und **Aus** blendet die Bilder aus. Auf Tablets und Computern erscheint immer das vollständige Bild.
- **Conversation-Theme** (in **Conversation-Hintergrund**) legt einen zweifarbigen Verlauf hinter jeden Conversation-Chat. Die Tabs **Dunkel** und **Hell** behalten jeweils ihren eigenen Verlauf. Das ist ein Standard für alle Conversation-Chats, keine Einstellung pro Chat.

Die Schalter für das Swipe-Menü findest du unter **Einstellungen → Chatten → Bearbeiten & Swipes**.

## Der Tab Roleplay

**Tracker-Panel** gestaltet das Panel mit Werten, Outfit und Ort neben Roleplay-Chats. Siehe [Roleplay-HUD und Tracker](../roleplay/hud-and-trackers.md).

**Roleplay-Nachrichten**

| Einstellung | Was sie tut | Standard |
| --- | --- | --- |
| **Chat position** | Wo Nachrichten und Eingabefeld auf breiten Bildschirmen sitzen: **Left**, **Center** oder **Right**. Auf dem Handy behält der Chat die volle Breite. | **Center** |
| **Custom chat width** (eigene Chat-Breite) | Legt deine eigene Breite für die Nachrichtenspalte fest. | Aus |
| **Hintergrunddeckkraft der Roleplay-Nachrichten** | Senke den Wert, damit der Hintergrund durch die Sprechblasen scheint. Er überschreibt durchsichtige Farben von Karten und Presets. | 90 % |
| **Nachrichten strecken** | Jede Nachricht füllt die ganze Zeile aus, sodass kurze Nachrichten an langen ausgerichtet sind. | Aus |
| **Linie unter Namen** | Zeigt die dünne Linie unter Namen. Standardmäßig an. | Aus |

**Avatars**

| Einstellung | Was sie tut | Standard |
| --- | --- | --- |
| Avatar-Stil | **Keine**, **Kleine Kreise**, **Kleine Rechtecke**, **Festes Seitenpanel** oder **Verblassendes Seitenpanel**, ein breites Porträt, das in die Nachricht übergeht. Nur auf diesem Gerät. | **Kleine Kreise** |
| **Scrollbare Avatare** | Hält die Avatare sichtbar, während du durch eine lange Nachricht scrollst. | Aus |
| **Wechselnde Avatare des Erzählers**, **Avatar-Rahmen des Erzählers** | Bestimmen das Aussehen des Erzähler-Avatars, wenn ein Erzähler für eine Gruppe spricht: Die Bilder der Mitglieder wechseln sich ab (Wechsel an) oder stehen nebeneinander (Wechsel aus). Auf einem Handy oder einem Tablet im Hochformat steht stattdessen ein kleines **N**-Bild beim Namen des Erzählers. | |
| **Message avatar scale** | 75 % bis 250 %. Nur auf diesem Gerät. | 100 % |
| **Default sprite scale** | 50 % bis 175 %. Eine eigene Sprite-Größe des Chats hat weiterhin Vorrang. | 100 % |

**Visual Novel**

**Visual-Novel-Anzeige** zeigt jeweils einen fertigen Absatz mit Dialogporträt und deinen Sprites. Die Einstellung gilt für neue Roleplays und solche ohne eigene Auswahl. **VN-Absätze automatisch abspielen** mit einer **Absatzverzögerung**, **Skalierung des Dialogporträts** und **Skalierung der Ganzkörper-Sprites** bestimmen, wie die Wiedergabe abläuft.

**Denkprozess in Nachrichten anzeigen** und **Denkprozess nicht einklappen** findest du unter **Einstellungen → Chatten → Nachdenken**.

## Der Tab Game

**Game-Text**

- **Instantly reveal game text** (Spieltext sofort anzeigen) überspringt den Tippeffekt.
- **Mouse-wheel + click navigation** (Mausrad + Klick-Navigation) bewegt dich mit der Maus durch die Geschichte.
- **Game narration speed** (Erzählgeschwindigkeit im Game-Modus) und **Game auto-play segment delay** (Pause zwischen Game-Autoplay-Abschnitten) bestimmen, wie schnell Text abgespielt und weitergeschaltet wird.
- **Game-Dialoganzeige**: **Klassisches Dialogfeld** (der Standard) zeigt ein Segment; ältere Zeilen stehen unter **Protokolle**. **Verlauf über dem Dialogfeld** zeigt frühere Segmente oberhalb des Felds.
- **Game text effects** (standardmäßig an) animiert dramatische Wörter, GROSSBUCHSTABEN, Einschübe und Texteffekt-Tags. Schalte die Option aus, wenn du schlichten Text willst.

Unter **Game-Grafiken** findest du zwei Schieberegler: **Skalierung des Dialogporträts** (75 % bis 175 %, Standard 100 %) und **Skalierung der Ganzkörper-Sprites** (75 % bis 275 %, Standard 135 %).

Der Abschnitt **Spielressourcen** wird unter [Game-Ressourcen](../game/game-assets.md) beschrieben.

## Einstellungen, die nur auf diesem Gerät gelten

Die meisten Appearance-Einstellungen werden mit deinen anderen Geräten synchronisiert. Die mit **Nur auf diesem Gerät** markierten Einstellungen nicht. Sie werden im Browser gespeichert, den du gerade nutzt: **Neues Layout**, **Akzentpuls**, **RGB-Modus**, **Anzeigegröße**, **Chat-Schriftgröße**, **Breite der Desktop-Seitenleiste**, **Reduzierte Paint-Effekte**, der Avatar-Stil und **Skalierung der Nachrichten-Avatare**. Um einem Gerät ein völlig anderes Aussehen zu geben, nutze unter **Theme** die Option **Look on this device**. Was synchronisiert wird, steht unter [Überblick über die Einstellungen](../settings/settings-overview.md).

## Verwandte Anleitungen

- [Eigene CSS-Themes](custom-css-themes.md)
- [Eigene Schriftarten und Google Fonts](fonts.md)
- [Hintergrundbibliothek](chat-backgrounds.md)
- [Anleitung zum Card-CSS-Theming](card-css-theming.md)
- [Überblick über die Einstellungen](../settings/settings-overview.md)
