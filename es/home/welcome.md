# Primeros pasos con Marinara Engine

Marinara Engine es una app para chatear y hacer roleplay con personajes de IA. Se ejecuta en tu propia computadora. Esta guía muestra la pantalla de inicio y los pasos hasta tu primer chat.

## Empezar tu primer chat

Antes de empezar: necesitas un servicio de IA que escriba las respuestas. La mayoría de los servicios te dan una API key (clave de API: un código secreto, como una contraseña) para pegarla en Marinara.

> **¿Es gratis?** Marinara es gratis. El servicio de IA generalmente no: la mayoría cobra por el uso. Para empezar gratis, elige **AI Horde** (sin registro, pero las respuestas pueden esperar en una cola) o un modelo gratuito de **OpenRouter** (cuenta gratuita, con un límite de solicitudes por día). Consulta [Conectarse a un proveedor de IA](../connections/connecting-to-a-provider.md).

1. Instala Marinara Engine y ábrelo en tu navegador. Elige tu plataforma en [Instalación de Marinara Engine](../INSTALLATION.md).
2. Agrega una conexión: una API key para un servicio de IA. Consulta [Conectarse a un proveedor de IA](../connections/connecting-to-a-provider.md).
3. Elige los modelos que debe usar la conexión. La misma guía muestra cómo.
4. Crea o importa un personaje. Abre **Library → Characters** (Biblioteca → Personajes; haz clic en **Library** en la parte superior derecha) y luego haz clic en **New character** (Nuevo personaje), o haz clic en **Import** (Importar) para traer una tarjeta desde un archivo. Consulta [Crear y editar personajes](../characters/creating-and-editing-characters.md).
5. Haz clic en **Conversation**, **Roleplay** o **Game** en la pantalla de inicio. O abre tus chats: haz clic en **Library** en la parte superior derecha, elige **Chats** en la parte superior de la barra lateral, elige la pestaña **Conversation**, **Roleplay** o **Game** y haz clic en **New** (Nuevo).
6. La página de configuración se abre en la pestaña nueva. Elige un personaje y luego haz clic en **Iniciar**. En Roleplay también puedes elegir una **Clasificación del contenido**; es opcional.

Lo que ves: se abre el chat nuevo y puedes escribir tu primer mensaje.

Si todavía no tienes ninguna conexión, Marinara abre primero la ventana para agregar una conexión.

Marinara no incluye una IA en línea. La mayoría de la gente se conecta a un servicio en línea. También puedes descargar **Sidecar**, el modelo integrado que se ejecuta en la computadora donde se ejecuta Marinara, sin API key. Sirve para tareas auxiliares pequeñas, como los trackers, no para tus chats. Consulta [Configuración de Sidecar](../connections/local-model.md).

La primera vez que abres Marinara, te pregunta tu edad y tu idioma. Después empieza un breve recorrido guiado. Consulta [El tutorial de primera vez](tutorial.md). Su última tarjeta ofrece la [introducción al roleplay con IA](tutorial.md#play-the-introduction-to-ai-roleplay), que te ayuda a crear tu primer personaje y tu primer chat. También puedes empezarla más tarde desde **Aprende a usar el motor** en el inicio. ¿Te atascaste en un paso? Pregúntale a Professor Mari, el asistente integrado: [Professor Mari, tu asistente dentro de la app](professor-mari.md).

<a id="confirm-your-age-and-accept-the-terms"></a>

### Confirmar tu edad y aceptar los términos

Marinara Engine es solo para adultos. Antes que nada, te pregunta si tienes 18 años o más y muestra los términos de uso. Una instalación anterior a esta pantalla lo pregunta después de actualizarse.

1. Debajo de **Are you 18 or older?** (¿Tienes 18 años o más?), haz clic en **Yes** (Sí). Marinara lo pregunta una sola vez y nunca más en esa instalación.
2. Lee los puntos principales. Los enlaces abren los términos de uso completos (**Terms of use**) y la política de privacidad (**Privacy policy**).
3. Haz clic en **Accept** (Aceptar). Si los términos cambian más adelante, es posible que Marinara te los muestre otra vez.

El servidor guarda las dos respuestas, así que tus otros navegadores no vuelven a preguntar en ningún dispositivo. La app de cada teléfono pregunta una vez por su cuenta. En un servidor que usan varias personas, una respuesta vale para todas.

**No** cierra la app de escritorio y la app de Android. Un navegador y un iPhone muestran en su lugar **Marinara Engine is for adults only** (Marinara Engine es solo para adultos), y cierras la página o la app por tu cuenta. Si hiciste clic en **No** por error, cierra la pestaña del navegador o la app y vuelve a abrir Marinara.

<a id="choose-your-language"></a>

### Elegir tu idioma

Después, una instalación nueva muestra los idiomas, cada uno con su propio nombre. Si Marinara tiene el idioma de tu dispositivo, ya aparece seleccionado.

1. Elige un idioma.
2. Haz clic en **Continue** (Continuar). Todos los idiomas menos el inglés se descargan una vez, así que este paso necesita conexión a internet.

Si falla la descarga, haz clic en **Try again** (Intentar de nuevo) o en **Continue in English** (Continuar en inglés). Puedes cambiar el idioma más tarde en **Configuración → General → Idioma**.

<a id="finding-your-way-around"></a>

## Orientarte por la app

Marinara tiene dos lugares fijos, que permanecen en su sitio sea cual sea el tema que uses:

- **La barra superior.** A la izquierda, el logo de Marinara, que te lleva a Inicio (se ilumina cuando pones el puntero encima), y una pestaña por cada chat, personaje o página que abras. A la derecha, el botón **+** (Search, o <kbd>Ctrl</kbd>+<kbd>K</kbd>, <kbd>⌘</kbd>+<kbd>K</kbd> en un Mac) encuentra o abre cualquier cosa: un chat, un personaje, un script de regex, un fondo, un ajuste, una guía o una pregunta para Professor Mari (consulta [Búsqueda](search.md)). Después, el botón de panqueques 🥞 (**AIO**, abreviatura de All-in-one) muestra el prompt que envía un chat (consulta [AIO](../prompts/prompt-viewer.md)). A continuación están **Docs** (Documentación) para estas guías, **Chat settings** (Ajustes del chat) mientras hay un chat abierto y **Library** (Biblioteca), que abre la barra lateral en su vista Biblioteca. Mientras la barra lateral está visible, el botón se ilumina (también en Chats) y la oculta cuando vuelves a pulsarlo. Para acoplar la barra lateral a la izquierda, consulta **Lado de la Biblioteca** en [Configuración de apariencia](../appearance/appearance-settings.md); el botón **Biblioteca** se mueve entonces a la izquierda de la barra superior, junto al logo.
- **La barra lateral** a la derecha, con un selector **Chats | Library** (Chats | Biblioteca) en la parte superior. **Chats** muestra tus chats en las pestañas **Conversation**, **Roleplay** y **Game** (consulta [Administrar tu lista de chats](../chats/managing-chats.md)). **Library** muestra **Characters** (Personajes), **Personas**, **Lorebooks**, **Presets**, **Configuraciones de chat**, **Regex scripts** (Scripts regex), **Connections** (Conexiones), **Agents** (Agentes), **Custom tools** (Herramientas personalizadas) y **Recursos**, y después **Settings** (Configuración) y **Extensions** (Extensiones). Elige una opción para abrir su página en el centro.

Mientras el Engine trabaja en algo que no estás viendo, aparece una ficha **Working** (Trabajando) en la barra superior, a la izquierda de **+** (en un teléfono, un botón redondo con un número). Haz clic para ver qué se ejecuta y con qué modelo:

- imágenes y videos en generación, incluido un conjunto completo de sprites (una fila que indica cuántos se ejecutan y cuántos esperan su turno)
- complementos como Noodle escribiendo con un modelo, por ejemplo una actualización programada de la línea de tiempo
- el modelo integrado ocupado con trabajo aparte de tu respuesta, con **Your reply is waiting for it** (Tu respuesta está esperando a que termine) cuando una respuesta espera detrás de ese trabajo
- un personaje escribiéndote por su cuenta y resúmenes de los días anteriores de un chat
- lectura de imágenes para la búsqueda, preparación de archivos para buscar por página, vectorización de lorebooks y actualizaciones de memoria después de una respuesta
- descargas de modelos, copias de seguridad automáticas, instalaciones de complementos y actualizaciones de Marinara Engine

Las imágenes y los videos tienen **Detener**, y la lectura de imágenes tiene **Pausar**. Las filas sobre un chat tienen **Abrir**. El trabajo que termina en menos de dos segundos nunca aparece. La ficha desaparece cuando no se ejecuta nada.

En una computadora también puedes mostrar dos páginas lado a lado. Consulta [Vista dividida](tabs-and-drafts.md#split-view-two-pages-at-once).

En un teléfono o una tableta, el logo de la parte superior izquierda te lleva a Inicio y **Library** (el botón de pila) está en la parte superior derecha. Library desliza la barra lateral sobre la página en su vista Biblioteca y la cierra cuando vuelves a tocarlo, también desde **Chats** (con **Lado de la Biblioteca** en **Izquierda**, el botón se sitúa junto al logo y la barra lateral se desliza desde la izquierda), con el mismo selector **Chats | Library** en la parte superior; su vista Library tiene **Settings**, **Docs** y **Todas las pestañas** en la parte inferior. Toca el título de la barra superior para buscar y el botón numérico para ver tus pestañas abiertas. Consulta [Pestañas, vista dividida y cambios sin guardar](tabs-and-drafts.md) y [Gestos táctiles](../chats/messages.md#touch-gestures).

## La pantalla de inicio de un vistazo

La pantalla de inicio aparece cuando no hay ningún chat abierto. En la parte superior hay un saludo, el número de versión y **Conversation**, **Roleplay** y **Game**, que inician un chat nuevo en el modo correspondiente. Si todavía no hay ningún modelo configurado, **Nueva conexión** abre la ventana **Nueva conexión**. **Professor** abre Professor Mari en su propia pestaña; una app instalada (como Story Writer) también añade un botón aquí, y **Widgets** elige qué tarjetas se muestran abajo.

**Panel Continuar (pantallas muy anchas).** En una pantalla de unos 2560 píxeles o más (medidos en la propia página, así que cada lado de una vista dividida cuenta por separado), los widgets mantienen el ancho habitual de Inicio, cada uno con la altura de su contenido, y el panel **Continuar** se sitúa justo al lado, ambos centrados juntos en la página. El panel contiene los últimos turnos de tu último chat de Conversation o Roleplay, un cuadro de respuesta que envía mensajes a ese chat (haz clic en **Enviar** o pulsa <kbd>Ctrl</kbd>+<kbd>Enter</kbd>), **Abrir chat**, **Abrir al lado** (abre el chat al otro lado de una [vista dividida](tabs-and-drafts.md#split-view-two-pages-at-once)) y **También te esperan**, tus otros chats recientes. **Ocultar panel** lo oculta; **Mostrar panel**, junto a **Widgets**, lo recupera. Por debajo de ese ancho, la pantalla de inicio no cambia.

En el diseño clásico, que se desactiva en **Settings → Appearance → Theme → New layout** (Configuración → Apariencia → Tema → Nuevo diseño), la pantalla de inicio se parece a un navegador web, con pestañas, una barra de búsqueda y marcadores para **Discord**, **Support** (Apoyo), **Credits** (Créditos), **Documentation** (Documentación), **Tutorial**, **FAQ**, **Achievements** (Logros) y **Widgets**.

<a id="choose-a-chat-mode"></a>

## Elegir un modo de chat

Eliges un modo cuando empiezas un chat.

- **Conversation** (Conversación): un chat de IA sencillo, con el estilo de una app de mensajería. Consulta [Conversation Mode: primeros pasos](../conversation/getting-started.md).
- **Roleplay**: una historia con uno o más personajes. La app lleva el seguimiento de la escena, como el lugar y la hora. Consulta [Modo Roleplay: primeros pasos](../roleplay/getting-started.md).
- **Game** (Partida): un juego para un jugador. La IA hace de Game Master (director del juego), que narra la historia. Tienes un grupo de compañeros (un grupo de aventura), tiradas de dados, mapas y misiones. Consulta [Game Mode: primeros pasos](../game/getting-started.md).

<a id="home-widgets"></a>

## Widgets de inicio

Los widgets son tarjetas pequeñas que puedes mostrar, ocultar y mover.

1. Haz clic en **Widgets** en la pantalla de inicio. Se abre **Configuración → General → Inicio**. Enumera los widgets en **Integrados**, **Agentes** y **Personales**.
2. Activa o desactiva el interruptor de un widget para mostrarlo u ocultarlo. Un widget que vuelves a mostrar va al primer lugar libre de la pantalla de inicio.
3. Para mover un widget, arrastra el tirador de su esquina superior derecha en la pantalla de inicio. En una computadora, el tirador aparece cuando pasas el puntero sobre el widget.

Tu disposición se guarda en este navegador. Los widgets personales también tienen botones para editarlos o eliminarlos. En el diseño clásico, **Browser chrome** (Apariencia del navegador), en la parte inferior de la ventana Widgets, tiene un interruptor: **Show URL bar** (Mostrar la barra de direcciones) muestra u oculta la barra de búsqueda de la pantalla de inicio en una computadora.

Professor Mari puede crearte un widget personal si se lo pides. Los agentes instalados también pueden añadir widgets.

## Referencia: widgets integrados

Cada widget tiene un nombre: el título de su tarjeta en Inicio, que también es su interruptor en **Configuración → General → Inicio**. La pequeña línea sobre el título de una tarjeta solo le da ambiente.

| Widget | Qué hace | Visible al principio |
| --- | --- | --- |
| **Professor Mari** | **Ask Professor Mari** (Pregúntale a Professor Mari) abre su chat. | Sí |
| **Chats recientes** | Tus últimos chats. Haz clic en uno para reabrirlo. Vacío: **Your chats will show here** (Tus chats aparecerán aquí). | Sí |
| **Cosas para probar** | Las siguientes tres pequeñas tareas para probar, una función por tarea. Cuando las hayas probado todas o desactives los consejos, muestra **Documentation**, **Volver a mostrar el recorrido de bienvenida** y **Read FAQ** (Leer la FAQ) en su lugar. Consulta [Cosas para probar](#things-to-try). | Sí |
| **Novedades** | La versión que estás usando, **See what's new** (Ver las novedades) y **Read release notes** (Leer las notas de la versión). | Sí |
| **Comunidad** | Enlaces a **Discord**, **Support** y **Credits**. | Sí |
| **Biblioteca de personajes** | Una selección nueva de tus personajes cada día. | No |
| **Agents to try** (Mesa de descubrimientos) | Agentes que no has instalado. **Browse agents** (Explorar agentes) abre el catálogo. | No |
| **Personaje del día** | Un personaje de tu biblioteca, con **Start a chat** (Empezar un chat) y **View character** (Ver personaje). | No |
| **Reloj y calendario** | La fecha y la hora de hoy. | No |
| **Logros** | Tus logros más recientes y los más cercanos. Necesita el ajuste de logros activado. | No |

<a id="things-to-try"></a>

## Cosas para probar

El widget **Things to try** sugiere las siguientes tres funciones para probar. Cada tarea se apoya en la anterior: una imagen de la galería se convierte en un sticker y el sticker se envía en un chat.

Empieza con el recorrido **Esenciales: empieza aquí**, lo primero que necesita quien acaba de llegar: agregar un modelo de IA con **Nueva conexión**, encontrar un personaje (explorar en línea o importar un archivo de tarjeta), crear una persona, iniciar un chat de Conversation y uno de Roleplay, hacer un swipe para ver otra respuesta, editar un mensaje y encontrar cosas con la búsqueda. Si vienes de SillyTavern o Character.AI, **¿Vienes de SillyTavern o Character.AI? Trae tus datos** aparece desde el principio; es opcional, así que omítelo si no es tu caso. Cuando creas tu propio personaje, **Encuentra un personaje** deja de sugerirse, y cuando ya estás chateando, también deja de sugerirse la importación de SillyTavern; ambas siguen en **Ver todo**. Iniciar una partida de Game abre el recorrido **Modo Game**, y agregar widgets de inicio y guardar una disposición de Ajustes del chat están en **Tu espacio de trabajo**.

- Haz clic en una tarea para abrir su lugar en la app. Una tarea de búsqueda abre la búsqueda y una tarea de inicio abre la configuración de ese chat, y la tarea de widgets resalta el botón **Widgets**. Si una tarea no tiene lugar en la app, se abre su guía en la sección que la explica; en un teléfono o una tableta, las tareas de swipe y edición abren los gestos táctiles.
- Haz clic en la marca para darla por hecha, o en la cruz para omitirla. Una tarea omitida no vuelve a aparecer.
- La mayoría de las tareas se marcan solas cuando Marinara detecta que las completaste, como un chat en ese modo, un swipe o una edición, o una etiqueta de sticker. Marca las demás tú.
- **Ver todo**, al pie de la tarjeta, enumera todas las tareas por recorrido, con **Muéstrame**. Hasta que termines el recorrido Esenciales, su botón cuenta solo las tareas de Esenciales, por ejemplo, **Ver todo (3/10 para empezar)**. Las tareas de un recorrido aparecen cuando se completan aquellas en las que se apoyan. Los recorridos bajo **Solo en este diseño** abarcan funciones del nuevo diseño. Una tarea exclusiva del teléfono, como deslizar la barra superior, solo aparece en un teléfono o tableta. Cosas para probar cubre las funciones principales; las guías cubren el resto.
- Completar un recorrido desbloquea su logro de **Explorador**. No necesitas completar las tareas opcionales para conseguirlo.

El widget respeta **Consejos de funciones** en **Configuración > General > Confirmaciones y ayuda**. Con los consejos desactivados, muestra los enlaces a las guías. El progreso se guarda en este navegador.

### Conceptos básicos de IA y A fondo

**Ver todos** tiene dos pestañas más:

- **Conceptos básicos de IA**: un recorrido breve para quienes empiezan con la IA. Explica qué es un modelo, los tipos que usa Marinara, los tokens y el contexto, los personajes, las personas y los lorebooks, y te ayuda a configurar un modelo si quieres (puedes omitir ese paso). Termina con Professor Mari. Se ofrece en la última tarjeta del tutorial de bienvenida. Si saltas el tutorial, una ventana pequeña te lo pregunta una vez más adelante, después de configurar tu primer modelo principal. Consulta [Conceptos básicos de IA](ai-basics.md).
- **A fondo**: ajustes en los que no es evidente qué elegir y funciones que poca gente encuentra, como el CSS en las **Notas del creador** de una tarjeta. Los grupos que más usas aparecen primero. Solo **Entendido** en la tarjeta de una guía de A fondo la marca como completada; las filas no tienen su propia casilla.

Cada uno abre su guía en el pasaje relevante, resaltado, con una tarjeta debajo que lo explica en palabras sencillas. Haz clic en **Entendido** para marcarlo como completado; en Conceptos básicos de IA, esto abre la siguiente parada. Cuando terminas el recorrido Esencial, la última fila del widget sugiere una guía de A fondo. Completar Conceptos básicos de IA o un grupo de A fondo desbloquea un logro de **Explorador**, y completar todas las guías de A fondo desbloquea uno más. La ventana que ofrece el recorrido también respeta el ajuste **Consejos de funciones**.

## Dónde conseguir ayuda

- Pregúntale a Professor Mari en la pantalla de inicio.
- Abre **Ver todo** en el widget **Things to try** y luego **Read FAQ** para obtener respuestas breves.
- Haz clic en **Docs** en la barra superior para abrir las guías dentro de la app.
- Haz clic en **Discord** en el widget **Community** (Comunidad) para llegar a la comunidad, o en **Support** para apoyar el proyecto.

Si algo está roto, consulta [Solución de problemas de Marinara Engine](../TROUBLESHOOTING.md).

## Guías relacionadas

- [Instalación de Marinara Engine](../INSTALLATION.md)
- [Conectarse a un proveedor de IA](../connections/connecting-to-a-provider.md)
- [Crear y editar personajes](../characters/creating-and-editing-characters.md)
- [El tutorial inicial](tutorial.md)
- [Pestañas, vista dividida y cambios sin guardar](tabs-and-drafts.md)
- [Professor Mari, tu asistente en la app](professor-mari.md)
