# Preguntas frecuentes

Respuestas cortas a preguntas comunes sobre Marinara Engine. Cada una enlaza con la guía que tiene los pasos completos.

## ¿Cómo accedo a Marinara Engine desde mi teléfono u otro dispositivo?

Marinara se ejecuta como un servidor en una computadora, y lo abres en un navegador en el otro dispositivo. Los otros dispositivos permanecen bloqueados hasta que se pueda acceder al servidor y se configure un inicio de sesión (un nombre de usuario y una contraseña). Hasta entonces, un dispositivo remoto ve una página **Access blocked** (Acceso bloqueado) con un formulario para el código de configuración de un solo uso del registro del servidor. Un dispositivo que se conecta directamente por Tailscale mediante su dirección IP no necesita iniciar sesión: consulta [Conectarte desde cualquier lugar con Tailscale](REMOTE_ACCESS.md#connect-from-anywhere-with-tailscale).

Una vez hecho esto, abre **Settings → Advanced → Access** (Configuración → Avanzado → Acceso) en la computadora del servidor. En **Open on a phone or tablet** (Abrir en un teléfono o una tableta), escanea el código QR con el otro dispositivo o escribe la dirección que muestra. La app de escritorio y Docker necesitan un paso adicional antes. Para ver todos los pasos, consulta [Acceso desde un teléfono o una tableta](REMOTE_ACCESS.md#access-from-a-phone-or-tablet). Para dispositivos en redes distintas, usa [Tailscale](REMOTE_ACCESS.md#connect-from-anywhere-with-tailscale). Si no puedes conectarte, consulta [La app no carga en el móvil u otro dispositivo](TROUBLESHOOTING.md#app-not-loading-on-mobile--another-device).

## ¿Hay una app móvil para Marinara?

Sí. La [app de Android](installation/android-app.md) y la [app para iPhone y iPad](installation/iphone-app.md) ejecutan Marinara en el teléfono o la tableta por sí solas, y también pueden abrir un Marinara en otro dispositivo. La app para iPhone y iPad está en pruebas y llegará a la App Store cuando Apple la apruebe.

En cualquier teléfono o tableta, también puedes abrir en un navegador el Marinara de otro dispositivo. La mayoría de los navegadores ofrecen **Add to Home Screen** (Agregar a la pantalla de inicio) o **Install App** (Instalar app), que la guarda como PWA (un sitio web que se abre como una app, sin barra del navegador). En iPhone y iPad, consulta la [Guía de PWA en iOS](installation/ios-pwa.md).

## ¿Hay una app de escritorio para Marinara?

Sí, para Windows, macOS y Linux. Ejecuta Marinara en su propia ventana y no necesita un navegador, Node.js ni Git. Consulta la [Guía de instalación de la app de escritorio](installation/desktop-app.md).

## ¿Qué archivo de Android necesito?

Una versión puede tener dos archivos de Android, y son apps distintas.

- `marinara-engine-android-app.apk` es la app de Android. Ejecuta Marinara en el teléfono por sí sola. Usa este.
- `marinara-engine-android.apk` es el APK para Termux, la forma anterior. Abre un Marinara que se ejecuta en Termux, y puede configurar Termux por ti. Consulta [Instalación en Android con Termux](installation/android-termux.md).

En el APK para Termux, el lanzador ofrece **Open in browser** (Abrir en el navegador), **Retry connection** (Reintentar conexión) e **Install / Start Marinara**. Para cambiar tu elección más tarde, usa **Configuración → Apariencia → Diseño → Abrir el lanzador de Android (app o navegador)**. Los APK anteriores inician sesión de forma manual en `/android-login`.

## ¿Puedo seguir usando el instalador de Windows, los scripts de inicio o Termux?

Sí, por ahora. Una versión posterior los quitará. La app de escritorio reemplaza al instalador de Windows y a los scripts de inicio, y la app de Android reemplaza a Termux. Para llevarte tus chats y personajes, consulta [Pasar una instalación existente a una app](UPGRADING.md#move-an-existing-install-into-an-app). Docker, Podman y la ejecución desde el código fuente con `pnpm start` se mantienen.

## ¿Puedo jugar con otras personas?

Sí. El multijugador opcional permite que varias personas compartan una misma Conversation, Roleplay o Game. Todos activan el ajuste y luego alojan o se unen. Los invitados no necesitan clave de IA. Una contraseña no vuelve seguro a un anfitrión desconocido. Lee [Multijugador](settings/multiplayer.md) para conocer la configuración, las advertencias y los límites antes de activarlo.

## ¿Cuáles son los tres modos de chat?

- **Conversation** (Conversación): un chat estilo app de mensajería con un personaje.
- **Roleplay**: una escena de historia envolvente con narración y avatares de personajes.
- **Game** (Partida): una aventura de texto dirigida por un game master (director del juego) de IA.

Consulta [Primeros pasos con Marinara Engine](home/welcome.md#choose-a-chat-mode) para elegir uno.

## ¿Cómo cambio la zona horaria que usan los horarios de Conversation?

Abre una Conversation y elige **Schedule timezone** (Zona horaria del horario) en Ajustes del chat. **Usar la zona horaria del dispositivo**, al final de su nota, la restablece a la zona horaria de tu dispositivo. Es un único ajuste global para todos los chats de Conversation, y se sincroniza con otros dispositivos en el mismo servidor. Consulta [Conversation Mode: primeros pasos](conversation/getting-started.md).

## ¿Cada chat de Conversation tiene su propio horario?

No. Un horario pertenece al personaje, así que todos los chats de Conversation con ese personaje lo usan. Edítalo en el editor del personaje, en **Perfil de Conversation → Horario semanal**.

Para recibir respuestas instantáneas en un chat, desactiva **Horarios** en **Ajustes del chat → Mensajería autónoma** de ese chat. Una anulación manual de estado, como `/status dnd` (**Ocupado**), se sigue aplicando, y pertenece al personaje en todos los chats. Usa `/status clear` para quitarla.

## ¿Necesito una API key para usar Marinara?

Sí, para los servicios de IA en línea. Una **API key** (clave de API) es un código secreto de un servicio de IA que permite a Marinara usar tu cuenta en ese servicio. Necesitas al menos una conexión antes de poder empezar un chat. Abre **Biblioteca → Conexiones**, haz clic en **Nueva conexión**, elige un servicio, pega tu clave y haz clic en **Connect** (Conectar). Consulta [Conectarse a un proveedor de IA](connections/connecting-to-a-provider.md).

Algunas opciones no necesitan clave. **AI Horde** funciona sin cuenta: Marinara introduce su clave anónima. Las opciones de suscripción (Claude, ChatGPT y Grok) inician sesión mediante una herramienta de línea de comandos. **Sidecar**, el modelo integrado, se ejecuta en la computadora donde se ejecuta Marinara, pero está pensado para tareas auxiliares, no para tus chats. Consulta [Configuración de Sidecar](connections/local-model.md).

## ¿Qué proveedores de IA son compatibles?

Marinara admite OpenAI, Anthropic, Google Gemini, OpenRouter y muchos más servicios para generación de texto, imágenes y video, además de servidores **OpenAI-compatible** (compatibles con OpenAI) como Ollama, LM Studio y KoboldCpp. La lista completa está en [Proveedores de IA compatibles](connections/providers-reference.md). Para añadir uno, consulta [Conectarse a un proveedor de IA](connections/connecting-to-a-provider.md).

## ¿Tengo que pagar para usar Marinara?

Marinara es gratis. El servicio de IA normalmente no lo es: pagas lo que cobre, y muchos servicios te piden añadir crédito antes de que funcione una clave. Para empezar gratis:

- **AI Horde** ofrece modelos de chat gratis y no requiere registrarse. Los modelos los ejecutan voluntarios, así que las respuestas pueden esperar en una cola. **BeaverNet** es otra red gratuita de voluntarios. Consulta [AI Horde](connections/providers-reference.md#ai-horde).
- **OpenRouter** tiene modelos gratuitos. Necesitas una cuenta gratuita, y los modelos gratuitos tienen límites de solicitudes por minuto y por día.
- Para imágenes, **Pollinations** no necesita clave y **Stable Horde** es gratis.

**Sidecar**, el modelo integrado, no cuesta nada, pero sirve para tareas auxiliares como los trackers, no para tus chats. Las opciones de suscripción usan un plan de pago que quizá ya tengas. Consulta [Conectarse a un proveedor de IA](connections/connecting-to-a-provider.md).

## ¿Mis API keys están seguras?

Sí. Cada API key se cifra con AES-256 antes de guardarse. Las exportaciones de conexiones y de perfiles dejan fuera los valores secretos, así que vuelve a ingresar tus claves después de usar **Importar perfil**, incluso con un ZIP de copia de seguridad completa. Un ZIP de copia de seguridad completa contiene los registros cifrados y el archivo de clave que los desbloquea, así que mantenlo privado. Consulta [Copia de seguridad y restauración](data/backup-and-restore.md).

## ¿Qué es una tarjeta de personaje?

Una tarjeta de personaje (character card) es el perfil guardado de un personaje de IA: nombre, avatar, personalidad, trasfondo y saludo. Creas tarjetas en el **Character Editor** (Editor de personajes) o las importas de otras apps. Consulta [Crear y editar personajes](characters/creating-and-editing-characters.md).

## ¿Qué es un lorebook, y cómo uso uno con varios personajes?

Un lorebook (libro de trasfondo) es un conjunto de datos del mundo. Cada entrada se añade al prompt (las instrucciones enviadas a la IA) solo cuando sus palabras disparadoras aparecen en el chat. Puedes:

1. Completar **Linked Characters** (Personajes vinculados) o **Linked Personas** (Personas vinculadas) en el editor de lorebook. Entonces funciona en cualquier chat con ellos.
2. Abrir **Ajustes del chat → Lorebooks → Agregar lorebook** para adjuntarlo a un solo chat.
3. Limitar entradas individuales a ciertos personajes.

Consulta [Lorebooks](lorebooks/overview.md).

## ¿Qué es un agente?

Un agente es un ayudante de IA opcional que se ejecuta durante un chat para hacer una tarea concreta, como seguir la escena o añadir mapas. Las instalaciones nuevas no tienen ninguno. Abre **Library → Agents** (Biblioteca → Agentes), elige uno e instálalo. Luego actívalo por chat en **Ajustes del chat**. Consulta [Agentes](agents/agents-overview.md).

## ¿Cómo configuro Noodle?

Noodle es una red social ficticia y local para tus personajes. Instala **Noodle** desde **Library → Agents**, reinicia Marinara cuando se te pida y luego abre **Home → Noodle** (Inicio → Noodle). Consulta [Noodle: la línea de tiempo social dentro de la app](agents/noodle.md).

## ¿Por qué no responde mi personaje?

Normalmente el chat no tiene conexión ni modelo, la API key es incorrecta o la conexión se quedó sin crédito. Consulta [Mi personaje no responde](TROUBLESHOOTING.md#my-character-does-not-reply).

## ¿Por qué mi personaje no recuerda mensajes anteriores?

Los modelos solo pueden leer una cantidad limitada de texto a la vez, así que los mensajes antiguos quedan fuera en los chats largos. Hay dos herramientas que ayudan. **Memory Recall** vuelve a traer mensajes antiguos relevantes, y los resúmenes comprimen los mensajes antiguos en recapitulaciones. Ambas están en **Ajustes del chat**. Para chats largos de Roleplay, establece **Memoria** en **Avanzada** en **Ajustes del chat → Memory Recall**. Consulta [Memoria y resúmenes](agents/memory.md).

## ¿Cómo hago una copia de seguridad de mis datos?

Abre **Configuración → Datos → Copias de seguridad y restauración** y haz clic en **Descargar copia de seguridad**. Esto guarda un `.zip` con tus datos y tus archivos subidos. Para restaurarlo, usa **Importar perfil (JSON/ZIP)** en la misma sección. La misma sección puede hacer una copia de seguridad diaria, semanal o mensual. Consulta [Copia de seguridad y restauración](data/backup-and-restore.md).

## ¿Cómo funcionan las extensiones, y puedo importar código de terceros?

De forma predeterminada, solo Professor Mari crea borradores de Personal Extension (Extensión personal). Un borrador empieza desactivado, y apruebas su código exacto antes de que se ejecute. Las importaciones de terceros están ocultas hasta que el operador del anfitrión establece `ENABLE_EXTERNAL_EXTENSIONS=true` en `.env` y tú aceptas la advertencia en **Settings → Advanced → Security** (Configuración → Avanzado → Seguridad). Cuando Marinara se ejecuta en tu teléfono o tableta con la app de Android o la app para iPhone y iPad, las extensiones de otras personas no funcionan. Para usarlas, conecta la app a un Marinara en una computadora. Consulta [Extensiones personales](extending/personal-extensions.md).

## ¿Dónde se almacenan mis datos?

En el dispositivo que ejecuta Marinara. La app de escritorio y las apps para teléfonos tienen su propia carpeta de datos. Las demás instalaciones usan la carpeta `data` de la instalación. Marinara no almacena nada en la nube. La copia de seguridad que un iPhone o iPad hace de sí mismo, también en iCloud, incluye los datos de la app. Consulta [Dónde guarda Marinara tus datos](data/where-data-is-stored.md).

## ¿Perderé mis datos cuando actualice?

No. Actualizar conserva tus personajes, chats y ajustes. Aun así, haz antes una copia de seguridad. Volver a una versión anterior puede hacer que pierdas datos que solo guarda la versión más nueva. Consulta [Actualizar](UPGRADING.md) y [Volver a una versión anterior](UPGRADING.md#downgrading-to-an-older-version).

## ¿Qué puede hacer Professor Mari?

Professor Mari es el asistente integrado en la pantalla de inicio. Explica la app y crea o edita personajes, personas, lorebooks y presets (ajustes guardados) cuando se lo pides. Cada cambio muestra una tarjeta con **Undo** (Deshacer). Consulta [Professor Mari](home/professor-mari.md).

## ¿Qué es el agente Storyboard y cómo lo uso en Game Mode?

Convierte texto de historia ya terminado en imágenes. Instala **Storyboard** desde **Library → Agents** y luego actívalo en el chat. Consulta la [Guía del agente Storyboard](game/storyboard.md).

## ¿Los personajes pueden hablar en voz alta en una llamada?

Sí, en el modo Conversation. Necesitas un modelo en la tarea **Voice** (Voz: texto a voz) de **Connections**. Consulta [Llamadas](conversation/calls.md) para ver los pasos, incluido el reconocimiento de voz para tu micrófono.

## ¿Puede Marinara generar imágenes?

Sí. Añade una conexión de generación de imágenes, como **Pollinations** (no necesita clave) o un servicio de pago. Consulta [Conectarse a un proveedor de IA](connections/connecting-to-a-provider.md).

## ¿Cómo leo la documentación dentro de la app?

Haz clic en **Docs** (Documentación) en la barra superior. En un teléfono, la documentación está al final de la página de la Biblioteca (el botón de la pila en la parte superior derecha). En el diseño clásico, haz clic en **Documentation** en los marcadores de Home. En la FAQ de la pantalla de inicio, también puedes hacer clic en **Open Documentation** (Abrir documentación).

- **Search all guides** (Buscar en todas las guías), en la parte superior de la página de documentación, busca en todas las guías y muestra la línea que coincide en cada una. En la guía que abres, cada coincidencia queda resaltada: pulsa <kbd>Enter</kbd> o las flechas para pasar de una a otra.
- **On this page** (En esta página) muestra las secciones de la guía abierta. Haz clic en una para ir allí.
- En una pantalla muy ancha (unos 2.560 píxeles o más), una guía abierta muestra la lista de guías, con **Buscar en todas las guías**, a su izquierda y **En esta página** a su derecha, ambas abiertas junto a la guía; **En esta página** marca la sección que estás leyendo. **Ocultar panel**, debajo de cualquiera de las listas, oculta ambas; **Mostrar panel**, junto al cuadro de búsqueda, las vuelve a mostrar.
- **All guides** (Todas las guías) muestra todas las guías por tema. **Previous** (Anterior) y **Next** (Siguiente), al final de una guía, llevan a las guías vecinas.
- Para leer las guías en otro idioma, elígelo en **Configuración → General → Idioma → Idioma de la documentación**.

## ¿Puedo volver al diseño anterior?

Sí. Desactiva **Nueva distribución** en **Settings → Appearance → Theme** (Configuración → Apariencia → Tema). Se guarda por navegador, así que cada dispositivo puede usar el diseño que mejor le vaya. Tus chats, personajes y ajustes son los mismos en ambos casos.

## ¿Por qué mi lista de chats no muestra un chat que empecé en otro dispositivo?

La lista de chats se actualiza al momento con los cambios hechos en este dispositivo. Los cambios de otro dispositivo aparecen cuando vuelves a la app desde otra app o pestaña del navegador. Consulta [Cuándo se actualiza la lista](chats/managing-chats.md#when-the-list-updates).

## ¿Cómo copio parte de un mensaje en un teléfono o una tableta?

Al mantener pulsado un mensaje se abre su menú, así que no se selecciona texto. Usa **Copy** (Copiar) en ese menú para copiar el mensaje entero, o **Edit** (Editar) para seleccionar y copiar una parte, y después **Cancel** (Cancelar).

## ¿Dónde consigo ayuda o reporto un error?

Empieza con [Solución de problemas](TROUBLESHOOTING.md). En la pantalla de inicio, **Discord** abre el chat de la comunidad y **Support** (Soporte) abre la página de soporte del proyecto. Reporta errores y solicitudes de funciones en la página de GitHub del proyecto. En la [app de Android](installation/android-app.md#report-a-problem) y la [app para iPhone y iPad](installation/iphone-app.md#report-a-problem) también puedes informar de un problema sin una cuenta de GitHub.

## Guías relacionadas

- [Solución de problemas](TROUBLESHOOTING.md)
- [Instalación](INSTALLATION.md)
- [Acceso remoto](REMOTE_ACCESS.md)
- [Conectarse a un proveedor de IA](connections/connecting-to-a-provider.md)
