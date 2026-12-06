# Descripción general de Chat Settings

**Ajustes del chat** es el panel de opciones del chat que tienes abierto: su modelo, sus personajes, sus agentes, la búsqueda, los resúmenes, las ramas y la galería. La mayoría de los ajustes pertenecen solo a ese chat.

## Abrir Ajustes del chat

Abre un chat y haz clic en **Ajustes del chat** arriba a la derecha. En un teléfono o una tableta en posición vertical, toca el icono de controles deslizantes arriba a la derecha. La forma de abrir las secciones depende de la pantalla:

- **Computadora o tableta en posición horizontal**: Ajustes del chat se abre como un panel a la derecha, en lugar de la barra lateral. Haz clic en el título de una sección para abrirla y otra vez para contraerla. **Editar**, arriba, permite reordenar, ocultar o separar secciones, elegir **Acoplado** o **Flotante** para el panel y elegir una configuración de chat. Haz clic en **Listo** al terminar. **X** cierra el panel.
- **Teléfono o tableta en posición vertical**: se abre un panel (desde abajo en un teléfono; en una tableta, a la derecha y de toda la altura, que conserva su tamaño al pasar de una página a otra) con las filas más usadas (**Conexión**, **Preset de prompt**, **Persona**, **Lorebooks**), interruptores para **Agentes**, **Trackers** y **Traducir**, y **Todos los ajustes**. **Todos los ajustes** enumera todas las secciones por grupos: **Modelo**, **Personas**, **Memoria**, **Agentes y herramientas**, **Apariencia**, **Escritura** y **Este chat**. Toca una fila para abrir esa sección como página propia y toca la flecha de atrás para volver.

Ajustes del chat no se abre por sí solo al crear un chat. Después de la primera respuesta en tu primer chat, cuando llevas unos segundos sin escribir ni tocar la pantalla, un pequeño consejo señala **Ajustes del chat**; haz clic en **Entendido**. Si abres Ajustes del chat antes, el consejo no aparece. El botón **?** de ayuda del chat abre una capa de ayuda que numera las partes del chat y explica los iconos debajo de los mensajes. Haz clic o toca en cualquier sitio para cerrarla. **Ocultar el botón Ayuda permanentemente**, al final de la capa, quita el botón de ayuda de tus chats.

En el diseño clásico, Ajustes del chat se abre desde un botón de controles deslizantes dentro del chat. Puedes arrastrarlo a un lugar mejor, y cada chat recuerda su posición. Un punto pequeño indica que los agentes están trabajando. En un chat de Roleplay con Advanced Memory Recall, un punto fijo en la otra esquina indica que algunas memorias de escenas necesitan atención. Consulta [Reparar problemas de memoria](../agents/memory.md#fixing-memory-problems).

## Buscar un ajuste

Escribe en **Buscar un ajuste** en la parte superior de Ajustes del chat. La lista de secciones da paso a los resultados: primero las secciones y luego los ajustes que contienen. Cada resultado indica dónde está y, en una computadora, su valor actual (Activado, Desactivado, el modelo elegido).

- Usa las teclas de flecha y <kbd>Enter</kbd>, o haz clic en un resultado. Ajustes del chat abre esa sección, se desplaza hasta el ajuste y lo enmarca.
- Un ajuste que solo aparece cuando otro interruptor está activado indica **Oculto**. Elegirlo enmarca ese interruptor, con una nota que nombra el ajuste que permite mostrar.
- Una sección que ocultaste en **Editar** sigue apareciendo en la búsqueda. Indica **Oculto en Editar**, y elegirla muestra la sección hasta que cierres Ajustes del chat.
- <kbd>Esc</kbd> borra la búsqueda y devuelve las secciones a donde las dejaste. En una computadora, <kbd>/</kbd> lleva al campo mientras Ajustes del chat tiene el foco del teclado.
- Buscar nunca cambia un ajuste.

Mientras hay un chat abierto, <kbd>Ctrl</kbd>+<kbd>K</kbd> enumera las coincidencias en **Ajustes de este chat**. Elige una para abrir Ajustes del chat en ella.

En un teléfono o una tableta, el campo está arriba en la página Acceso rápido y en **Todos los ajustes**. Un resultado abre la página de esa sección.

## Acceso rápido: tus secciones fijadas

Fija las secciones que más usas para tenerlas a un toque de distancia.

- **Fijar una sección:** En una computadora, apunta al título de una sección y haz clic en la chincheta que hay al lado. En un teléfono o una tableta, abre la página de la sección y toca la chincheta de su encabezado, junto al botón de cerrar. En **Editar**, cada fila tiene una chincheta junto al ojo.
- **Teléfono y tableta:** la página Acceso rápido muestra tus secciones fijadas, luego los interruptores Agentes, Trackers y Traducir, y **Todos los ajustes**. Empieza con Conexión, Preset de prompt, Persona y Lorebooks.
- **Computadora:** cambia entre **Acceso rápido** y **Todo** junto al campo de búsqueda. Acceso rápido muestra solo tus secciones fijadas, con **Todos los ajustes** al final. Todo es el valor predeterminado.
- **Orden:** arrastra las secciones en **Editar**. Acceso rápido sigue el mismo orden.

Las secciones fijadas se guardan por modo de chat, como el orden y las secciones ocultas de Editar. **Restablecer vista** también restaura las secciones fijadas iniciales.

## Las secciones de un vistazo

Las secciones que ves dependen del modo del chat. La sección **Impersonate** se explica en [Generación guiada e Impersonate](guided-and-impersonate.md).

- Configuración de chat: aplica o guarda un paquete de ajustes del chat. En una computadora, está en **Editar**. Consulta [Configuraciones de chat](settings-profiles.md). (Conversation, Roleplay.)
- **Search messages** (Buscar mensajes): encuentra mensajes por palabras, o por `#` y un número de mensaje. Sus pestañas **Bookmarks** (Marcadores) y **Trash** (Papelera) muestran los mensajes marcados y los eliminados. (No en Game.)
- **Nombre del chat**: el nombre que aparece en tu lista de chats. Haz clic en él para cambiarlo. Nunca se envía al modelo.
- **Chat Branches** (Ramas de chat): cambia, renombra, exporta e importa ramas. Consulta [Ramas de chat](branches.md).
- **Connection** (Conexión): qué modelo responde en este chat. Consulta más abajo.
- **Prompt Preset** (Preset de prompt): la estructura guardada del prompt (las instrucciones enviadas a la IA) de este chat. En una partida, también contiene el estilo de la historia, la violencia, los límites de contenido y las directrices de clasificación. Consulta [Cambiarlos durante una partida](../game/getting-started.md#change-them-during-a-game).
- **Advanced Parameters** (Parámetros avanzados): anula ajustes de generación, como la temperatura, para este chat. Consulta [Parámetros de generación](../prompts/generation-parameters.md).
- **Persona**: a quién interpretas tú. Consulta [Elegir tu persona en un chat](../characters/choosing-your-persona.md). (Conversation, Roleplay.)
- **Characters** (Personajes): los personajes del chat. (Conversation, Roleplay.)
- **Vestuario**: el atuendo y la Forma que llevan cada personaje y tu persona en este chat. El menú de cada elemento muestra su descripción. Sin un atuendo elegido, se lleva el atuendo predeterminado de la tarjeta y el menú indica **Predeterminado (nombre)**; **Ninguno** lo quita. Una Forma con texto propio también quita el predeterminado. El predeterminado también aparece en la lista con su nombre: al elegirlo ahí, se lleva como un atuendo completo, con su recordatorio después del historial del chat, encima de cualquier Forma. El botón de expandir junto a un elemento que se lleva puesto lo muestra completo, y **Editar en la tarjeta** abre la tarjeta en ese elemento. Consulta [Vestir a un personaje con el vestuario](../characters/creating-and-editing-characters.md#dress-a-character-with-the-wardrobe). (Solo se muestra cuando una tarjeta del chat tiene vestuario.)
- **Ruleset** (Conjunto de reglas): juega el chat con un conjunto de reglas de mesa, con pruebas de dados y fichas de personaje. Consulta [Roleplay: jugar con un conjunto de reglas](../roleplay/rulesets.md). (Roleplay.)
- **Party** (Grupo): reemplaza a **Persona** y **Characters** en un solo lugar. (Game.)
- **Group Chat** (Chat grupal): quién habla en un grupo. Consulta [Chats grupales y conversaciones grupales](group-chats.md). (Chats con más de un personaje.)
- **Scoped Regex Scripts**: control por chat de los scripts de regex que pertenecen a un personaje. Consulta [Scripts de regex](../extending/regex-scripts.md#the-per-chat-scoped-regex-scripts-setting). (Solo aparece cuando un personaje del chat tiene scripts limitados.)
- **Chat Variables** (Variables del chat): texto con nombre que reutilizas con `{{name}}`. Consulta más abajo.
- **Connected Chats** (Chats conectados): vincula un chat con otro. Consulta [Chats conectados](connected-chats.md).
- **Lorebooks** (Libros de trasfondo): adjunta datos del mundo. Consulta [Descripción general de los lorebooks](../lorebooks/overview.md).
- **Chat Summary** (Resumen del chat): revisa y crea resúmenes. Consulta [Memory Recall y resúmenes del chat](../agents/memory.md#chat-summary-roleplay). (Donde se usan resúmenes.)
- **Active Context** (Contexto activo): muestra los lorebooks y el contexto activos en este chat. Consulta [Presupuestos de tokens y recursión](../lorebooks/token-budgets.md#seeing-skipped-entries-in-active-context).
- **Agents** (Agentes): activa ayudantes. Consulta [Agentes: ayudantes de IA para tus chats](../agents/agents-overview.md).
- **Agent activity** (Actividad de los agentes): muestra lo que hicieron los agentes. Vuelve a ejecutar trackers, reintenta o detén agentes y borra trackers. Consulta [Agent activity](../roleplay/getting-started.md#agent-activity). (Roleplay, con agentes o Advanced Memory activados.)
- **Author's Notes** (Notas del autor): una nota que el modelo lee en cada turno. Consulta [Author's Notes](../roleplay/getting-started.md#authors-notes). (Roleplay.)
- **Background** (Fondo): la imagen de fondo del chat. (Roleplay, Game.)
- **Gallery** (Galería): las imágenes y los videos del chat. Consulta [La galería del chat](chat-gallery.md).
- **Widgets**: qué widgets del HUD se muestran en el juego. (Game.)
- **Impersonate**: ajustes del comando `/impersonate`. (Roleplay.)
- **Memory Recall**: recuerda partes anteriores del chat. Consulta [Memory Recall y resúmenes del chat](../agents/memory.md). (No está en la versión Lite.)
- **Function Calling** (Llamada a funciones): permite que el modelo use herramientas (funciones) en este chat.
- **Translation** (Traducción): traducción automática de mensajes. Consulta [Traducción de mensajes](../integrations/message-translation.md).

Los chats de Conversation también tienen las secciones Autonomous Messaging (los personajes te escriben primero), Commands (acciones que los personajes realizan por su cuenta) y de notas. Se explican en [Conversation Mode: primeros pasos](../conversation/getting-started.md).

## Elegir el modelo de un chat

La sección **Connection** elige el modelo que responde en este chat. Una elección cambia solo este chat.

1. Abre **Ajustes del chat** y la sección **Connection**.
2. Toca el campo **Model** (Modelo). Muestra el modelo actual.
3. Comprueba si indica que el chat sigue a **Main** (Principal). Main es el modelo predeterminado que estableces en **Connections** (Conexiones).
4. Elige un modelo. El selector es el mismo que el del botón de modelo del área de entrada del chat. El modelo actual se queda arriba, con los modelos recientes y los modelos con estrella debajo, agrupados por cuenta. Busca entre modelos y cuentas, o usa **Browse** (Explorar) para abrir el catálogo de una cuenta.

**Igual que el principal** quita la elección propia del chat, así que el chat cambia cuando cambias Main. **Shuffle** (Aleatorio) elige un modelo distinto de tu grupo para cada respuesta. Consulta [Shuffle](../connections/organizing-connections.md#shuffle). Si una cuenta necesita una clave o está desactivada, su modelo lleva a la acción para repararla. Para añadir una cuenta, consulta [Conectarse a un proveedor de IA](../connections/connecting-to-a-provider.md).

## Usar variables del chat

Una variable del chat es un nombre para un fragmento de texto. Por ejemplo, añade `char1` con el valor `Mary` y luego escribe `{{char1}} walks in.` en un mensaje. El modelo lee "Mary walks in."

1. Abre **Ajustes del chat** y la sección **Chat Variables**.
2. Toca **Add variable** (Añadir variable) y luego rellena el **name** (nombre) y el **value** (valor) de la fila.
3. Pulsa <kbd>Enter</kbd> o haz clic fuera del campo para guardar. El botón de la papelera elimina una variable.

Los nombres usan letras, números y guiones bajos, empiezan con una letra o un guion bajo y tienen como máximo 64 caracteres. Un nombre de exactamente 21 caracteres está reservado para referencias a personajes. Se rechaza un nombre que pertenezca a una macro integrada, como `char` o `user`.

- Tu mensaje sigue mostrando la etiqueta que escribiste. Solo el modelo ve el valor. Cambiar un valor más adelante cambia todos los turnos anteriores que usaron la etiqueta.
- Las variables pertenecen solo a este chat y se conservan tras un reinicio.
- Es el mismo almacenamiento que usa `{{setvar}}`. Una sección del prompt o una entrada de lorebook que establezca el mismo nombre sobrescribe tu valor.

Si tienes muchas variables, haz clic en **Search and edit all in the State Editor** (Buscar y editar todo en el State Editor). Muestra todas las variables para que puedas buscar, editar, pegar muchas a la vez como JSON y revisar los cambios antes de guardar. Consulta [El State Editor](../roleplay/hud-and-trackers.md#the-state-editor). Para otras macros con llaves dobles, consulta [Macros de prompt](../prompts/macros.md).

## Configuraciones de chat

Una configuración de chat es un paquete guardado de ajustes del chat que puedes aplicar a otros chats. En una computadora, la barra de configuraciones de chat está en **Editar**, en la parte superior del panel. No aparece en Game. Cómo guardar, aplicar, importar, exportar y elegir una predeterminada se explica en [Configuraciones de chat](settings-profiles.md).

## Mover, fijar y bloquear la ventana

En una computadora, Ajustes del chat empieza **Acoplado** a la derecha. Para convertirlo en una ventana que flota sobre el chat, haz clic en **Editar** y elige **Flotante**. Un panel acoplado se ensancha o se estrecha al arrastrar su borde izquierdo; **Ancho predeterminado** lo restablece. El contenido de una ventana flotante se reorganiza para ajustarse a su tamaño, y la ventana se abre en su posición guardada.

- Moverla: arrastra su barra de título. O coloca el foco en la barra de título y usa las teclas de flecha, con <kbd>Shift</kbd> para dar pasos más grandes.
- Cambiar su tamaño: arrastra un borde o una esquina. O coloca el foco en el tirador de la esquina inferior derecha y usa las teclas de flecha.
- Fijarla: haz clic en **Pin** (Fijar). Una ventana fijada sigue abierta cuando haces clic en otro sitio y se vuelve a abrir tras actualizar la página. Una ventana sin fijar se cierra cuando haces clic fuera de ella o pulsas <kbd>Esc</kbd>, salvo que estés escribiendo o usando un menú abierto.
- Bloquearla: haz clic en **Lock** (Bloquear). La ventana no se puede mover ni cambiar de tamaño, y su botón se queda en su sitio. Aún puedes abrirla.
- Cerrarla: haz clic en **X**.

Las ventanas permanecen dentro del área del chat. Una ventana o un botón pueden colocarse junto al cuadro de mensaje, pero nunca lo cubren. En un teléfono, Ajustes del chat se abre como un panel de ancho completo que se ajusta por encima del teclado.

## Ayuda, trackers y Restablecer vista

Estos botones están en la barra de título.

- **Help** (el **?**) muestra etiquetas que explican los controles del chat. En un teléfono, primero cierra Ajustes del chat. Para ocultarlo, activa **Settings → General → Confirmations & Help → Hide chat Help button** (Configuración → General → Confirmaciones y ayuda → Ocultar el botón de ayuda del chat).
- **Restablecer vista** (la flecha circular) pide confirmación y luego restaura el diseño inicial de este chat: las secciones separadas vuelven a su sitio y se restablecen los tamaños, las posiciones, las fijaciones y los bloqueos de las ventanas.
- **Favorite layout** (la estrella) guarda esta disposición para los chats nuevos. Consulta [Elegir un diseño para chats nuevos](#choosing-a-layout-for-new-chats).
- **Tracker Panel** (el dado) activa o desactiva el panel en un chat de Roleplay que use agentes o Advanced Memory. En una computadora se abre junto al chat. En un teléfono o una tableta, lo abre un botón móvil. También cambia la preferencia de Tracker Panel en **Settings → Roleplay → Tracker Panel** (Configuración → Roleplay → Panel de trackers).

Cuando el Tracker Panel no se muestra, los trackers de computadora usan la [ventana Trackers](../roleplay/hud-and-trackers.md#the-trackers-window). Si hay poco espacio junto a tus mensajes, empieza como un botón pequeño **Trackers**. Usa el dado para volver a mostrar el Tracker Panel.

## Sacar una sección a su propia ventana

Saca una sección para darle su propia ventana.

1. Haz clic en el botón **Pop out** (Separar) de la sección (el cuadro con una flecha, junto a su **?**). En una computadora también puedes arrastrar el título de la sección fuera de Ajustes del chat.
2. Mueve, cambia el tamaño, fija o bloquea la nueva ventana igual que Ajustes del chat. Empieza sin fijar, así que al hacer clic en otro sitio se reduce a un botón.
3. Para devolverla, haz clic en **Devolver a Ajustes del chat** (la flecha curva junto a **X**), o arrastra la ventana sobre Ajustes del chat.

**X** reduce la sección a un botón pequeño con su icono. Arrastra el botón donde quieras y haz clic en él para volver a abrir la ventana. Los trackers salen de la ventana Trackers del mismo modo, y su botón de retorno es **Put back in Trackers**.

En un teléfono, sacar una sección cierra Ajustes del chat y la añade al menú de tres puntos **Chat tools** (Herramientas del chat). Toca los puntos y luego el icono redondo de la sección. Toca **Devolver a Ajustes del chat** para devolverla.

## El menú Chat tools del teléfono

El botón móvil de tres puntos reúne las herramientas que sacaste de Ajustes del chat. Tócalo para desplegar botones redondos con iconos y luego toca una herramienta. Vuelve a tocar los puntos para plegarlos. Los botones de los trackers, el botón del mapa de Game y Character Profiles siguen separados.

Arrastra el botón de tres puntos para mover el menú. Ábrelo y usa el candado de arriba para dejarlo fijo en su sitio. Mientras está desbloqueado, arrastra una herramienta hacia arriba o hacia abajo para cambiar su orden, o coloca el foco en ella y usa las teclas de flecha. Bloquearlo impide tanto moverlo como cambiar el orden. El menú sigue tu estilo de widgets del chat.

## Ventanas de controles y sus botones

Algunas herramientas abren sus propias ventanas pequeñas: **Game controls**, **Session**, **Volume** y **Game Assets** de un juego; **Connected chat**; y los controles de los paquetes instalados.

En una computadora, estos botones empiezan cerca de la esquina superior derecha del chat. Haz clic en uno para abrir su ventana. Al cerrar la ventana, vuelve el botón. En un teléfono, están en el menú **Chat tools** y se abren como paneles de ancho completo.

Para guardar una dentro de Ajustes del chat, abre su ventana y elige **Devolver a Ajustes del chat**. Usa el botón de separar de la sección para volver a separarla. **Restablecer vista** restaura la disposición inicial.

Arrastra un botón para moverlo. Los botones cercanos se alinean mientras lo arrastras. Mantén pulsada la tecla <kbd>Alt</kbd> para colocarlo libremente, o usa las teclas de flecha mientras tiene el foco. **Calls** de Conversation sigue siendo un botón normal. En Game, **Character Profiles** (Perfiles de personajes) y el botón **Map** (Mapa) del teléfono se pueden mover, y su candado conserva las posiciones de cada juego.

## Cada chat guarda su propio diseño de ventanas

Cada chat recuerda los tamaños y las posiciones de las ventanas, las fijaciones y los bloqueos, las secciones separadas y las posiciones de los botones. Las posiciones del teléfono y el orden y el bloqueo de Chat tools se guardan por separado de las posiciones de computadora. Una [configuración de chat](settings-profiles.md) puede guardar un diseño para otros chats.

## Elegir un diseño para chats nuevos

La estrella junto a **Restablecer vista** convierte tu disposición actual en el diseño inicial de los chats nuevos del mismo modo. Conversation, Roleplay y Game tienen cada uno su propio favorito.

1. Organiza las ventanas y los botones. Guarda las herramientas dentro de Ajustes del chat o sácalas.
2. Oculta los consejos de diseño si los chats nuevos también deben ocultarlos.
3. Haz clic en la estrella. Se rellena cuando el diseño actual, los consejos y el modo de Scoped Regex Scripts coinciden con tu favorito guardado.

El favorito guarda las posiciones, los tamaños, las fijaciones, los bloqueos, las herramientas separadas o acopladas, la elección de los consejos de diseño y el modo de [Scoped Regex Scripts](../extending/regex-scripts.md#the-per-chat-scoped-regex-scripts-setting) del chat. Un chat en **Use preset default** (Usar el valor predeterminado del preset) no guarda ningún modo, así que los chats nuevos siguen su preset de prompt. Los personajes, el modelo, los ajustes de IA y los mensajes se quedan con el chat.

Para reemplazar el favorito, cambia la disposición y vuelve a hacer clic en la estrella. Para dejar de usarlo, haz clic en la estrella rellena. Esto solo afecta a los chats que crees después.

Una configuración de chat con su propio diseño guardado tiene prioridad sobre el favorito al aplicarla. Una configuración de chat sin diseño guardado deja la disposición favorita en su sitio. Las configuraciones de chat siguen aplicando su propio ajuste de consejos de diseño y su propio modo de Scoped Regex Scripts. Consulta [Configuraciones de chat](settings-profiles.md#favorite-window-layouts).

Después de actualizar desde una versión anterior, tu antigua disposición de botones de herramientas ya está marcada con estrella en los tres modos, hasta que la reemplaces o la borres. Una instalación nueva tiene las herramientas dentro de Ajustes del chat y ningún favorito.

## Cambiar el aspecto de las ventanas del chat

Abre **Settings → Appearance → Chat Buttons & Windows** (Configuración → Apariencia → Botones y ventanas del chat) y busca **Chat widget style** (Estilo de widgets del chat). **Default** conserva el aspecto de Marinara. **Dottore** usa azules de hielo, metal claro y esquinas recortadas. **Prof. Mari** usa azules de piedras preciosas, dorado cálido y marcos arqueados. Ambos se adaptan al modo claro y oscuro y dan estilo a los botones móviles, las ventanas y las secciones de los tres modos de chat.

- **Font** (Fuente), **Shape** (Forma) y tres selectores de color debajo de los presets combinan el aspecto. Las fuentes instaladas en Marinara aparecen en la lista de fuentes. Elegir de nuevo un preset restablece la fuente, la forma y los colores personalizados.
- **Button size (px)** (Tamaño del botón en píxeles) define el tamaño de los botones móviles del chat, de 32 a 96. Un campo vacío conserva el valor predeterminado.
- **Apply preset font** (Aplicar fuente del preset), **Apply preset shape** (Aplicar forma del preset) y **Apply preset colors** (Aplicar colores del preset) extienden el estilo a los mensajes, los campos de entrada y los controles del chat. Cada uno funciona por su cuenta, y todos empiezan desactivados. Los mensajes de Conversation usan la fuente y los colores, pero conservan su propia forma. Con **Apply preset colors** activado, el diálogo entrecomillado conserva el Dialogue Highlight Color propio de cada personaje o persona.

Estas elecciones no mueven tus ventanas. Se guardan con tus preferencias de la app y se sincronizan con los navegadores conectados al mismo servidor. Consulta [Temas de CSS personalizado](../appearance/custom-css-themes.md#ready-made-chat-window-styles).
