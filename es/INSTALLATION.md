# Instalación de Marinara Engine

Marinara se ejecuta en tu propio dispositivo. Elige abajo la guía para tu dispositivo.

## Elige tu plataforma

| Tu dispositivo | Guía |
| --- | --- |
| Windows | [Instalación en Windows](installation/windows.md) |
| macOS o Linux | [Instalación en macOS y Linux](installation/macos-linux.md) |
| Docker o Podman | [Instalación en contenedor](installation/containers.md) |
| Teléfono o tableta Android | [Guía de instalación en Android](installation/android-termux.md) |
| iPhone o iPad | [iOS e iPadOS](installation/ios-pwa.md) |

## ¿Cuál debería elegir?

- **Windows:** usa el instalador de Windows. Configura todo y añade un acceso directo en el escritorio.
- **Android:** [descarga el APK](https://github.com/Pasta-Devs/Marinara-Engine/releases/latest/download/marinara-engine-android.apk). Abre el archivo descargado y luego toca **Install / Start Marinara** en la app.
- **macOS, Linux o un servidor doméstico:** elige una de las dos. La guía nativa ejecuta Marinara directamente en tu computadora con un script lanzador. Docker no necesita Node.js ni compila nada, pero primero instalas Docker.
- **iPhone o iPad:** Marinara no puede ejecutar el servidor en estos dispositivos. Ejecútalo en una computadora, un servidor doméstico o un dispositivo Android y luego ábrelo en Safari. La guía de iOS explica cómo.
- **Quieres editar el código:** ejecuta desde el código fuente. Esto significa que descargas el código y compilas la app en tu dispositivo. Las guías de Windows, de macOS y Linux, y de Android cubren todas este camino.

En Android, Marinara se ejecuta dentro de **Termux**, una app gratuita de Android que le da a tu teléfono un pequeño sistema Linux. El APK configura Termux por ti.

## Qué necesitas

- Un servicio de IA que escriba las respuestas, que agregarás después de instalar. Marinara es gratis, pero la mayoría de los servicios de IA cobran por el uso. AI Horde y los modelos gratuitos de OpenRouter son formas de empezar gratis. Consulta [Conectarse a un proveedor de IA](connections/connecting-to-a-provider.md).
- Para ejecutar desde el código fuente: **Node.js** 24, 25 o 26, y **Git**. Node.js ejecuta la app. Git descarga el código y lo actualiza. Las guías de cada plataforma enlazan a ambas descargas.
- Para Docker o Podman: no hace falta Node.js. La configuración recomendada de Compose usa Git una vez, para descargar los archivos del proyecto.

## Abrir Marinara

Cuando Marinara esté en ejecución, abre esta dirección en un navegador del mismo dispositivo. No la uses desde otro dispositivo.

```text
http://127.0.0.1:7860
```

`127.0.0.1` significa este dispositivo. `7860` es el puerto predeterminado, el número en el que escucha la app. Los lanzadores (los scripts que inician Marinara) también permiten que otros dispositivos de tu red lleguen a Marinara, pero esos dispositivos siguen bloqueados hasta que definas un inicio de sesión. Una instalación con Docker o Podman solo responde en este dispositivo hasta que cambies su línea de puerto; consulta [Contenedores](installation/containers.md#open-marinara-from-another-device).

## Abrir Marinara en tu teléfono (misma red Wi-Fi)

Este es el caso habitual: Marinara se ejecuta en una computadora en casa y quieres usarlo en un teléfono o tableta en la misma red Wi-Fi.

1. Inicia Marinara en la computadora con su lanzador: `start.bat`, `start.sh`, `start-termux.sh` o el instalador de Windows. Los lanzadores permiten conectar otros dispositivos. Si ejecutas `pnpm start` en su lugar, agrega primero `HOST=0.0.0.0` al archivo `.env`. Con Docker o Podman, sigue primero [Abrir Marinara desde otro dispositivo](installation/containers.md#open-marinara-from-another-device).
2. Define un inicio de sesión. En la computadora, abre `http://localhost:7860`, ve a **Configuración → Avanzado → Acceso** y define un nombre de usuario y una contraseña en **Inicio de sesión remoto**. (O abre Marinara en el teléfono: la página que bloquea el acceso acepta el código de configuración de un solo uso del registro del servidor).
3. Busca la dirección IP local de la computadora. En Windows, ejecuta `ipconfig` y lee **IPv4 Address** (Dirección IPv4). En macOS o Linux, ejecuta `hostname -I`. Se parece a `192.168.1.50`.
4. En el teléfono, conectado a la misma red Wi-Fi, abre `http://192.168.1.50:7860` en un navegador. Usa tu propia dirección y tu `PORT` si lo cambiaste.
5. Inicia sesión con tu nombre de usuario y contraseña. El navegador mantiene la sesión iniciada.

¿Estás fuera de casa o en otra red? Usa Tailscale: consulta [Conectarte desde cualquier lugar con Tailscale](REMOTE_ACCESS.md#connect-from-anywhere-with-tailscale). Para un iPhone, consulta [iOS e iPadOS](installation/ios-pwa.md). Si la página no carga, consulta [Solución de problemas](TROUBLESHOOTING.md).

## Después de instalar

Lee [Primeros pasos con Marinara Engine](home/welcome.md) para añadir una conexión, crear o importar un personaje y empezar un chat. Para actualizar más adelante, consulta [Actualizar Marinara Engine](UPGRADING.md).

## Guías relacionadas

- [Instalación en Windows](installation/windows.md)
- [Instalación en macOS y Linux](installation/macos-linux.md)
- [Instalación en contenedor](installation/containers.md)
- [Instalación en Android (Termux)](installation/android-termux.md)
- [iOS e iPadOS](installation/ios-pwa.md)
- [Actualizar Marinara Engine](UPGRADING.md)
- [Primeros pasos con Marinara Engine](home/welcome.md)
