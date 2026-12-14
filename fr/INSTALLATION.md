# Installation de Marinara Engine

Marinara tourne sur ton propre appareil. Choisis ci-dessous le guide qui correspond à ton appareil.

## Choisis ta plateforme

| Ton appareil | Guide |
| --- | --- |
| Windows | [Installation sur Windows](installation/windows.md) |
| macOS ou Linux | [Installation sur macOS et Linux](installation/macos-linux.md) |
| Docker ou Podman | [Installation en conteneur](installation/containers.md) |
| Téléphone ou tablette Android | [Guide d'installation Android](installation/android-termux.md) |
| iPhone ou iPad | [iOS et iPadOS](installation/ios-pwa.md) |

## Lequel choisir ?

- **Windows :** utilise le programme d'installation Windows. Il configure tout et ajoute un raccourci sur le bureau.
- **Android :** [télécharge l'APK](https://github.com/Pasta-Devs/Marinara-Engine/releases/latest/download/marinara-engine-android.apk). Ouvre le fichier téléchargé, puis touche **Install / Start Marinara** (installer / démarrer Marinara) dans l'application.
- **macOS, Linux ou un serveur domestique :** choisis l'une des deux méthodes. Le guide natif fait tourner Marinara directement sur ton ordinateur avec un script de lancement. Docker ne demande pas Node.js et ne compile rien, mais tu dois d'abord installer Docker.
- **iPhone ou iPad :** Marinara ne peut pas faire tourner le serveur sur ces appareils. Fais-le tourner sur un ordinateur, un serveur domestique ou un appareil Android, puis ouvre Marinara dans Safari. Le guide iOS explique comment faire.
- **Tu veux modifier le code :** installe depuis les sources. Cela veut dire que tu télécharges le code et que tu compiles l'application sur ton appareil. Les guides Windows, macOS et Linux, et Android couvrent tous cette méthode.

Sur Android, Marinara tourne dans **Termux**, une application Android gratuite qui apporte à ton téléphone un petit système Linux. L'APK configure Termux à ta place.

## Ce qu'il te faut

- Un service d'IA pour rédiger les réponses, à ajouter après l'installation. Marinara est gratuit, mais la plupart des services d'IA facturent ce que tu utilises. AI Horde et les modèles gratuits d'OpenRouter permettent de commencer gratuitement. Voir [Se connecter à un fournisseur d'IA](connections/connecting-to-a-provider.md).
- Pour installer depuis les sources : **Node.js** 24, 25 ou 26, et **Git**. Node.js exécute l'application. Git télécharge le code et le met à jour. Les guides par plateforme donnent les liens de téléchargement des deux.
- Pour Docker ou Podman : pas besoin de Node.js. La configuration Compose recommandée utilise Git une seule fois, pour télécharger les fichiers du projet.

## Ouvrir Marinara

Quand Marinara tourne, ouvre cette adresse dans un navigateur sur le même appareil. Ne l'utilise pas depuis un autre appareil.

```text
http://127.0.0.1:7860
```

`127.0.0.1` désigne cet appareil. `7860` est le port par défaut, le numéro sur lequel l'application écoute. Les lanceurs (les scripts qui démarrent Marinara) permettent aussi aux autres appareils de ton réseau de l'atteindre, mais ceux-ci restent bloqués tant que tu n'as pas défini de connexion. Une installation Docker ou Podman ne répond que sur cet appareil tant que tu n'as pas modifié sa ligne de port ; voir [Conteneurs](installation/containers.md#open-marinara-from-another-device).

## Ouvrir Marinara sur ton téléphone (même Wi-Fi)

C'est le cas le plus courant : Marinara tourne sur un ordinateur chez toi, et tu veux y accéder depuis un téléphone ou une tablette sur le même Wi-Fi.

1. Démarre Marinara sur l'ordinateur avec son lanceur : `start.bat`, `start.sh`, `start-termux.sh` ou l'installateur Windows. Les lanceurs permettent aux autres appareils de se connecter. Si tu utilises plutôt `pnpm start`, ajoute d'abord `HOST=0.0.0.0` au fichier `.env`. Pour Docker ou Podman, suis d'abord [Ouvrir Marinara depuis un autre appareil](installation/containers.md#open-marinara-from-another-device).
2. Définis des identifiants. Sur l'ordinateur, ouvre `http://localhost:7860`, va dans **Paramètres → Avancé → Accès** et définis un nom d'utilisateur et un mot de passe sous **Connexion à distance**. (Ou ouvre Marinara sur le téléphone : la page qui bloque l'accès accepte le code de configuration à usage unique du log du serveur.)
3. Trouve l'adresse IP locale de l'ordinateur. Sous Windows, exécute `ipconfig` et lis **Adresse IPv4**. Sous macOS ou Linux, exécute `hostname -I`. Elle ressemble à `192.168.1.50`.
4. Sur le téléphone connecté au même Wi-Fi, ouvre `http://192.168.1.50:7860` dans un navigateur. Utilise ta propre adresse, et ton `PORT` si tu l'as changé.
5. Connecte-toi avec ton nom d'utilisateur et ton mot de passe. Le navigateur reste connecté.

Loin de chez toi, ou sur un autre réseau ? Utilise Tailscale : voir [Se connecter de partout avec Tailscale](REMOTE_ACCESS.md#connect-from-anywhere-with-tailscale). Pour un iPhone, voir [iOS et iPadOS](installation/ios-pwa.md). Si la page ne se charge pas, voir [Résoudre les problèmes](TROUBLESHOOTING.md).

## Après l'installation

Lis [Démarrer avec Marinara Engine](home/welcome.md) pour ajouter une connexion, créer ou importer un personnage et démarrer un chat. Pour faire les mises à jour plus tard, voir [Mettre à jour Marinara Engine](UPGRADING.md).

## Guides associés

- [Installation sur Windows](installation/windows.md)
- [Installation sur macOS et Linux](installation/macos-linux.md)
- [Installation en conteneur](installation/containers.md)
- [Installation sur Android (Termux)](installation/android-termux.md)
- [iOS et iPadOS](installation/ios-pwa.md)
- [Mettre à jour Marinara Engine](UPGRADING.md)
- [Démarrer avec Marinara Engine](home/welcome.md)
