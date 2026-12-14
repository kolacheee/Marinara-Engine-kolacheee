# Marinara Engine installieren

Marinara läuft auf deinem eigenen Gerät. Wähle unten die Anleitung für dein Gerät.

## Plattform wählen

| Dein Gerät | Anleitung |
| --- | --- |
| Windows | [Installation unter Windows](installation/windows.md) |
| macOS oder Linux | [Installation unter macOS und Linux](installation/macos-linux.md) |
| Docker oder Podman | [Installation im Container](installation/containers.md) |
| Android-Handy oder -Tablet | [Android-Installationsanleitung](installation/android-termux.md) |
| iPhone oder iPad | [iOS und iPadOS](installation/ios-pwa.md) |

## Welche Anleitung passt zu mir?

- **Windows:** Nimm den Windows-Installer. Er richtet alles ein und legt eine Verknüpfung auf dem Desktop an.
- **Android:** [Lade die APK herunter](https://github.com/Pasta-Devs/Marinara-Engine/releases/latest/download/marinara-engine-android.apk). Öffne die heruntergeladene Datei und tipp dann in der App auf **Install / Start Marinara** (Marinara installieren/starten).
- **macOS, Linux oder ein Heimserver:** Du hast die Wahl. Mit der nativen Anleitung läuft Marinara direkt auf deinem Computer, gestartet über ein Launcher-Skript. Docker braucht kein Node.js und baut nichts, dafür installierst du zuerst Docker.
- **iPhone oder iPad:** Auf diesen Geräten kann Marinara den Server nicht ausführen. Lass Marinara auf einem Computer, einem Heimserver oder einem Android-Gerät laufen und öffne es dann in Safari. Wie das geht, erklärt die iOS-Anleitung.
- **Du willst am Code arbeiten:** Starte aus dem Quellcode. Das heißt, du lädst den Code herunter und baust die App auf deinem Gerät. Die Anleitungen für Windows, für macOS und Linux sowie für Android beschreiben alle diesen Weg.

Unter Android läuft Marinara in **Termux**, einer kostenlosen Android-App, die deinem Handy ein kleines Linux-System gibt. Die APK richtet Termux für dich ein.

## Was du brauchst

- Einen KI-Dienst, der die Antworten schreibt. Du fügst ihn nach der Installation hinzu. Marinara ist kostenlos, aber die meisten KI-Dienste rechnen nach Nutzung ab. Mit AI Horde oder den kostenlosen Modellen von OpenRouter kannst du kostenlos anfangen. Siehe [Verbindung zu einem KI-Anbieter herstellen](connections/connecting-to-a-provider.md).
- Für den Start aus dem Quellcode: **Node.js** 24, 25 oder 26 und **Git**. Node.js führt die App aus. Git lädt den Code herunter und aktualisiert ihn. Die Plattform-Anleitungen verlinken beide Downloads.
- Für Docker oder Podman: kein Node.js. Das empfohlene Compose-Setup nutzt Git einmalig, um die Projektdateien herunterzuladen.

## Marinara öffnen

Läuft Marinara, öffne diese Adresse in einem Browser auf demselben Gerät. Nutze sie nicht von einem anderen Gerät aus.

```text
http://127.0.0.1:7860
```

`127.0.0.1` steht für dieses Gerät. `7860` ist der Standard-Port, also die Nummer, auf der die App lauscht. Die Launcher (die Skripte, die Marinara starten) machen es auch für andere Geräte in deinem Netzwerk erreichbar, doch diese bleiben blockiert, bis du eine Anmeldung einrichtest. Eine Docker- oder Podman-Installation antwortet nur auf diesem Gerät, bis du ihre Port-Zeile änderst; siehe die [Container-Anleitung](installation/containers.md#open-marinara-from-another-device).

## Marinara auf dem Handy öffnen (im selben WLAN)

Das ist der häufigste Fall: Marinara läuft zu Hause auf einem Computer, und du möchtest es auf einem Handy oder Tablet im selben WLAN nutzen.

1. Starte Marinara auf dem Computer mit seinem Launcher: `start.bat`, `start.sh`, `start-termux.sh` oder dem Windows-Installer. Die Launcher lassen Verbindungen von anderen Geräten zu. Wenn du stattdessen `pnpm start` nutzt, füge zuerst `HOST=0.0.0.0` in die Datei `.env` ein. Folge bei Docker oder Podman zuerst [Marinara von einem anderen Gerät öffnen](installation/containers.md#open-marinara-from-another-device).
2. Richte eine Anmeldung ein. Öffne auf dem Computer `http://localhost:7860`, geh zu **Einstellungen → Erweitert → Zugriff** und leg unter **Fernanmeldung** einen Benutzernamen und ein Passwort fest. (Oder öffne Marinara auf dem Handy: Die Seite, die den Zugriff blockiert, nimmt den einmaligen Einrichtungscode aus dem Server-Log an.)
3. Finde die lokale IP-Adresse des Computers heraus. Führe unter Windows `ipconfig` aus und lies **IPv4-Adresse** ab. Führe unter macOS oder Linux `hostname -I` aus. Die Adresse sieht etwa so aus: `192.168.1.50`.
4. Öffne auf dem Handy, das mit demselben WLAN verbunden ist, `http://192.168.1.50:7860` in einem Browser. Verwende deine eigene Adresse und deinen `PORT`, falls du ihn geändert hast.
5. Melde dich mit deinem Benutzernamen und Passwort an. Der Browser bleibt angemeldet.

Unterwegs oder in einem anderen Netzwerk? Nutze Tailscale: siehe [Mit Tailscale von überall verbinden](REMOTE_ACCESS.md#connect-from-anywhere-with-tailscale). Für ein iPhone siehe [iOS und iPadOS](installation/ios-pwa.md). Wenn die Seite nicht lädt, siehe [Fehlerbehebung](TROUBLESHOOTING.md).

## Nach der Installation

Lies [Erste Schritte mit Marinara Engine](home/welcome.md), um eine Verbindung hinzuzufügen, einen Charakter zu erstellen oder zu importieren und einen Chat zu starten. Wie du später aktualisierst, steht unter [Marinara Engine aktualisieren](UPGRADING.md).

## Verwandte Anleitungen

- [Installation unter Windows](installation/windows.md)
- [Installation unter macOS und Linux](installation/macos-linux.md)
- [Installation im Container](installation/containers.md)
- [Installation unter Android (Termux)](installation/android-termux.md)
- [iOS und iPadOS](installation/ios-pwa.md)
- [Marinara Engine aktualisieren](UPGRADING.md)
- [Erste Schritte mit Marinara Engine](home/welcome.md)
