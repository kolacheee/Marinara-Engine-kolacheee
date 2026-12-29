# Editor de presets y gestor de prompts

Un preset (ajuste guardado) es un plano guardado del prompt, el texto que Marinara envía al modelo en cada respuesta. Decide qué entra y en qué orden: tus instrucciones, la tarjeta de personaje, tu persona, el historial del chat, las entradas de lorebook (libro de trasfondo) y más. Usa el **Preset Editor** (Editor de presets) para construir uno y después asígnalo a un chat.

Los presets construyen todo el prompt a partir de Sections en los chats de **Roleplay**. Los chats de **Conversation** y **Game** también usan un preset, pero solo para un texto de prompt: su prompt de Conversation o Game (los cuadros **Conversation Mode** y **Game Mode** del editor), además de sus **Parámetros**. Ese es el **Preset** que eliges al iniciar una Conversation. Consulta [Chats de Conversation y Game](#conversation-and-game-chats). Los presets no necesitan una API key (clave de API), pero aún necesitas una conexión que funcione para enviar el prompt. Consulta [Conectar con un proveedor de IA](../connections/connecting-to-a-provider.md).

## Asignar un preset a un chat

Un preset no hace nada hasta que un chat lo usa. En un chat de **Roleplay**, puedes asignar un preset en cualquiera de estos dos lugares. Para crear tu propio preset, consulta [Crear un preset](#create-a-preset).

Desde el panel **Presets**:

1. Abre el chat.
2. En el panel **Presets**, busca la fila de un preset. En una computadora, pasa el cursor sobre la fila para mostrar sus botones.
3. Haz clic en el botón de marca **Assign to chat** (Asignar al chat). Una marca indica que el preset está en uso. Vuelve a hacer clic para quitar la asignación.

Desde **Ajustes del chat**:

1. Abre el chat y luego **Ajustes del chat**.
2. Busca **Preset de prompt** y elige un preset en el menú desplegable.

Si el preset tiene variables, se abre la ventana **Configurar variables de preset**. Consulta [Variables de preset](preset-variables.md). Cambiar de preset borra las opciones de variables anteriores.

<a id="create-a-preset"></a>

## Crear un preset

1. Abre **Library → Presets** (Biblioteca → Presets). La biblioteca está a la derecha.
2. Haz clic en **Nuevo preset**. Se abre un preset nuevo sin guardar como una página.
3. Escribe un **Name** (Nombre). Es obligatorio. Agrega una **Description** (Descripción) si quieres.
4. Haz clic en **Guardar** arriba. No se guarda nada antes de esto. El preset se abre en el **Preset Editor** con el orden de prompt predeterminado.
5. Arma el prompt en **Orden del prompt**, a la izquierda.
6. Haz clic en **Save** (Guardar) en la esquina superior derecha.

El editor no guarda por su cuenta. Haz clic en **Save** después de cada cambio. Si sales con ediciones sin guardar, un aviso ofrece **Keep editing** (Seguir editando), **Discard** (Descartar) y **Save & close** (Guardar y cerrar).

Para exportar un preset, abre el menú **⋯** de la parte superior y elige **Exportar**. Marinara te pide guardar primero si tienes ediciones sin guardar. Para obtener un archivo que SillyTavern pueda importar, elige **Exportar para SillyTavern** en el mismo menú. Consulta [Exportar para SillyTavern](#export-for-sillytavern). Para borrarlo, abre el menú **⋯** de la parte superior y elige **Eliminar preset**. En el diseño clásico, exportar es el icono de flecha hacia arriba (su tooltip dice **Exportar el preset**) y eliminar es el icono de papelera.

<a id="export-for-sillytavern"></a>

### Exportar para SillyTavern

**Exportar para SillyTavern** guarda el preset como un preset de completado de chat de SillyTavern. Impórtalo en el panel **AI Response Configuration** (Configuración de respuestas de IA) de SillyTavern. El archivo conserva:

- el orden de los prompts, el rol de cada uno, su estado activado o desactivado y las inyecciones a profundidad,
- la envoltura XML o Markdown, escrita en el texto del prompt. Un grupo se convierte en un prompt de apertura y otro de cierre alrededor de sus prompts,
- los marcadores de personaje, persona, World Info, ejemplos de chat e historial del chat, como marcadores propios de SillyTavern,
- las variables del preset, como `{{POV}}`, rellenadas con la opción predeterminada del preset,
- la temperatura, Top P, Top K, Min P, las penalizaciones y el texto de inicio del asistente,
- los scripts de regex vinculados al preset.

Los marcadores que no tienen cabida en SillyTavern, como el resumen del chat, Memory Recall y los datos de agentes, se omiten. **Exportar** (el archivo propio de Marinara) lo conserva todo.

## La página Presets

**Library → Presets** enumera tus presets en una tabla con las columnas **Description**, **Sections**, **Author** (Autor), **Default** (Predeterminado) y **Updated** (Actualizado). En la parte superior están **Import** (Importar; carga un archivo `.json`) y **New preset**. **All** (Todos) / **Defaults** (Valores predeterminados) limita la lista, **Tags** (Etiquetas), junto a la búsqueda, muestra solo los presets con las etiquetas que elijas (los presets importados llevan **Imported** (Importado) y el lugar de donde vienen, como **ST**), **List** (Lista) / **Gallery** (Galería) cambia la vista, y el menú de orden ofrece **Recently edited** (Editados recientemente), **A to Z** (De A a Z), **Z to A** (De Z a A) y **My order** (Mi orden). Haz clic en un preset para abrirlo.

Para organizar los presets:

- **⋯** al final de una fila (o haz clic derecho en ella) tiene **Duplicate** (Duplicar), **Move to folder** (Mover a una carpeta), **Export** (Exportar), **Exportar para SillyTavern**, **Select** (Seleccionar) y **Delete** (Eliminar). **Duplicate** crea una copia editable y la abre; así es como personalizas un preset integrado. El preset predeterminado no se puede eliminar.
- Arrastra una fila por encima o por debajo de otra para establecer tu propio orden. El menú de orden cambia a **My order**.
- **New folder** (Nueva carpeta; el icono de carpeta junto al título) agrupa presets. Arrastra un preset sobre una carpeta o usa **Move to folder**.
- **Eliminar** mueve un preset que creaste a **Eliminados recientemente**, con **Deshacer** en el mensaje de confirmación. Restáuralo allí en un plazo de 30 días. Eliminar un preset integrado restaura sus valores predeterminados. Consulta [Eliminados recientemente](../chats/managing-chats.md#recently-deleted).
- **Select** (el icono de marca junto al título) te permite elegir varios presets y luego **Move to folder**, **Export** (un solo `marinara-presets.zip`) o **Delete** desde la barra inferior.

Los scripts regex tienen su propia página, [Library → Scripts regex](../extending/regex-scripts.md), y también las herramientas personalizadas, [Library → Herramientas personalizadas](../extending/custom-tools.md).

## En la distribución clásica: el panel Presets

El panel tiene cuatro pestañas: **Prompts**, **Regexes**, **Tools** (Herramientas) y **Configuraciones de chat**. Cada pestaña tiene la misma fila de botones en la parte superior y un cuadro de búsqueda. En la pestaña **Prompts**, usa **Create preset** (Crear preset) para crear uno, **Import preset** (Importar preset) para cargar un archivo `.json` o **Select presets** (Seleccionar presets) para exportar o borrar varios a la vez; **Select all presets** (Seleccionar todos los presets) marca todos los presets que muestra la búsqueda. La pestaña **Regexes** contiene tus scripts de regex; consulta [Scripts de regex](../extending/regex-scripts.md#manage-your-scripts). La pestaña **Tools** contiene tus herramientas personalizadas; consulta [Herramientas personalizadas](../extending/custom-tools.md). La pestaña **Configuraciones de chat** contiene tus configuraciones de chat; consulta [Configuraciones de chat](../chats/settings-profiles.md#the-chat-setups-tab).

- **Search presets** (Buscar presets) filtra la lista.
- El menú de orden ofrece **Manual order** (Orden manual), **A-Z**, **Z-A**, **Newest** , **Oldest**, **Most tokens** (Más tokens) y **Fewest tokens** (Menos tokens). El tamaño corresponde al texto propio de las secciones activadas, es decir, las instrucciones que el preset envía siempre. Las secciones de marcador, como el personaje, el lorebook y el historial del chat, se rellenan por chat y no cuentan. Cada fila muestra la estimación. Con **Manual order**, arrastra una fila, o pulsa <kbd>Alt</kbd>+<kbd>Up</kbd> o <kbd>Alt</kbd>+<kbd>Down</kbd> en una fila con el foco. En una pantalla táctil, mantén pulsada una fila para tomarla.
- **New folder** (Nueva carpeta) agrupa presets. Arrastra un preset sobre una carpeta, y haz doble clic o doble toque en una carpeta para cambiarle el nombre. Las carpetas pueden contener otras carpetas: consulta [Carpetas dentro de carpetas](../characters/library-organization.md#folders-inside-folders).

Cada fila muestra el nombre, el formato de envoltura, el número de secciones y el autor. Una insignia **DEFAULT** marca el predeterminado. Haz clic en una fila para abrirla.

## Las páginas del Preset Editor

La columna izquierda del editor enumera las páginas del preset en **Preset** y, debajo, **Orden del prompt**, la lista de sus secciones. Haz clic en una página o sección para abrirla a la derecha. En un teléfono, el editor se abre con una lista de las mismas páginas; allí **Resumen** se llama **Detalles**. En el diseño clásico, las páginas son pestañas en la parte superior y **Orden del prompt** es la pestaña **Secciones**.

| Página | Qué contiene |
| --- | --- |
| **Overview** (Resumen) | Nombre, descripción, formato de envoltura y autor. |
| **Prompts de modo** | Los prompts de modo de los chats de Conversation y Game, y **Ajustes de historia de Game**. La pestaña **Prompts** del diseño clásico. |
| **Variables** | Las variables del preset. Consulta [Variables de preset](preset-variables.md). |
| **Prompts** | Los prompts de modo de los chats de Conversation y Game. |
| **Regex** | Los scripts de regex vinculados a este preset y el **Scoped regex default** (Valor predeterminado de los regex limitados). Consulta [Scripts de regex](../extending/regex-scripts.md). |
| **Orden del prompt** | La estructura del prompt, construida a partir de bloques y marcadores. Consulta [Secciones y marcadores](#sections-and-markers). |

### Resumen

- **Name** es el título en el panel **Presets**.
- **Description** es un resumen corto.
- **Formato de envoltura** controla cómo se formatean las secciones (consulta [Formatos de envoltura](#wrap-formats)).
- **Author** (Autor) es un nombre de creador opcional, útil cuando compartes un preset.
- **Tags** ordena los presets para el filtro **Tags** de la página Presets. Escribe una etiqueta y pulsa Enter, o haz clic en la **×** de una etiqueta para quitarla.

Dos tarjetas de solo lectura muestran los recuentos de **Sections** y **Groups** (Grupos).

### Prompts de modo

- **Conversation Mode** (Modo Conversation) es un cuadro de texto para el prompt de Conversation de este preset. Déjalo vacío para usar el prompt integrado.
- **Roleplay Mode** (Modo Roleplay) no se edita aquí. Roleplay usa el prompt ensamblado a partir de tus **Sections**.
- **Game Mode** (Modo Game) es un cuadro de texto para el prompt de Game de este preset. Déjalo vacío para usar el prompt integrado.
- **Game story settings** (Ajustes de historia de Game) lleva un estilo de historia, la violencia y los límites de contenido a Game Mode. Consulta [Ajustes de historia de Game](#game-story-settings).

<a id="game-story-settings"></a>

#### Ajustes de historia de Game

Un preset puede incluir un estilo de historia, un nivel de violencia y límites de contenido para Game Mode, para que no tengas que configurarlos en cada partida. Consulta [Estilo de historia, violencia y límites de contenido](../game/story-settings.md#story-style-violence-and-content-boundaries).

1. En **Prompts de modo**, bajo **Ajustes de historia de Game**, activa **Llevar los ajustes de historia a los juegos que usen este preset**.
2. Elige un **Story style** (Estilo de la historia) y un nivel de **Violence** (Violencia). **Follow rating** (Seguir clasificación) mantiene la violencia de cada partida en el valor predeterminado de su clasificación.
3. Opcional: escribe **Content boundaries** (Límites de contenido), uno por línea.
4. Haz clic en **Save** (Guardar).

Cuando eliges el preset para una partida, en la página de configuración o en **Ajustes del chat → Preset de prompt**, la partida toma el estilo de historia y la violencia del preset. Los límites del preset se agregan a los que ya tiene la partida, así que no se elimina ninguno de sus propios límites. Los cambios posteriores al preset no modifican las partidas que ya lo eligieron. El ajuste se conserva al duplicar, exportar o importar el preset.

## Editar Marinara's Universal Preset

**Marinara's Universal Preset** es el preset integrado, marcado como **Integrado** en el panel **Presets**. Ábrelo y edítalo como cualquier otro preset. Tus cambios se conservan cuando actualizas Marinara.

Para deshacer tus cambios, restaura la versión integrada:

1. Abre el preset. Cuando difiera de la versión integrada, aparecerá un icono de flecha circular (con el texto de ayuda **Restaurar valores predeterminados**) en la barra superior.
2. Haz clic en él y luego en **Restaurar valores predeterminados** para confirmar. Se reemplazan tus cambios guardados y sin guardar en el preset.

Eliminar el preset del panel **Presets** también restaura sus valores predeterminados en lugar de quitarlo, así que los chats que lo usan lo conservan.

Cuando una actualización trae una versión nueva del preset, Marinara la aplica solo si no has editado el preset. Si lo has editado, tus ediciones se conservan, y **Restore defaults** sustituye tu preset por la versión nueva.

El preset aporta texto de prompt, pero ningún parámetro de generación, así que su página **Parámetros** no tiene ajustes. Sus ajustes antiguos guardados de muestreo, razonamiento, formato y tokens se ignoran, y en su lugar se aplican los ajustes de tu conexión, las sustituciones del chat y los valores predeterminados de la app.

<a id="sections-and-markers"></a>

## Secciones y marcadores

**Orden del prompt** es donde construyes el prompt. Las secciones se ensamblan de arriba hacia abajo.

1. Haz clic en **Agregar sección**.
2. Elige **Prompt block** (Bloque de prompt), un marcador o una sección de agente. La lista se agrupa por lo que inserta cada sección, y el cuadro de búsqueda permite encontrar una por su nombre o descripción. **In preset** (En el preset) muestra lo que ya tiene el preset.

Un **Prompt block** es texto que escribes tú: instrucciones de sistema, reglas de tono, cualquier cosa que quieras en cada prompt. Un marcador no tiene texto propio. Marinara lo rellena con contenido en vivo del chat cuando envía el prompt.

| Marcador | Qué inserta |
| --- | --- |
| **Character Info** | Los detalles de la tarjeta de personaje activa. |
| **Persona** | Los detalles de tu persona activa. |
| **Chat History** | Los mensajes del chat. |
| **Historial reciente** | Mensajes nuevos de **Historial del chat**. Consulta [Dividir el historial con Recent History](#split-the-history-with-recent-history). |
| **Chat Summary** | El resumen compilado del chat. |
| **Older Summaries** (Resúmenes anteriores) | Los resúmenes anteriores que **Semantic retrieval** (Recuperación semántica) recupera para una respuesta, tomados de **Chat Summary**. Consulta [Mover los resúmenes recuperados con Older Summaries](#move-recalled-summaries-with-older-summaries). |
| **Dialogue Examples** | El diálogo de ejemplo del personaje. |
| **Lorebook Marker (All)** | Todas las entradas de lorebook activas. |
| **Lorebook Marker (Before)** | Las entradas de lorebook configuradas para ir antes. |
| **Lorebook Marker (After)** | Las entradas de lorebook configuradas para ir después. |
| **Memory Recall** | Los recuerdos que [Memory Recall](../agents/memory.md) encuentra para cada respuesta. Sin este marcador, van justo antes del historial del chat. |

La fila de un marcador muestra una insignia **MARKER**. No puedes escribir en la mayoría de los marcadores. Usa **Lorebook Marker (All)** salvo que quieras separar las entradas de lorebook en antes y después.

Cinco marcadores menos comunes:

- **Current scene summary** y **Recalled scenes** colocan los resúmenes que crea Advanced Memory Recall. Sin un marcador **Recalled scenes**, aparecen antes del historial del chat. Consulta [Advanced Memory Recall](../agents/advanced-memory.md#preset-placement).
- **Resúmenes públicos de los demás** coloca los resúmenes públicos de los demás personajes en un chat grupal de Roleplay en modo Individual con **Resúmenes públicos de los demás** activado. Ponlo junto a **Character Info** o **Persona** para mantener juntas las descripciones de los personajes. Sin este marcador, o si está oculto, van justo después del primer mensaje del sistema. Consulta [Chats grupales](../chats/group-chats.md).
- **Current Wardrobe** (Vestuario actual) coloca la nota que indica lo que lleva puesto cada personaje en este chat. Sin este marcador, va justo después del historial del chat. Oculta el marcador para omitir la nota. Consulta [Crear y editar personajes](../characters/creating-and-editing-characters.md).
- **Tarjetas por macro de ID** coloca las tarjetas de personaje que traes a un prompt escribiendo el ID de la tarjeta de un personaje entre llaves dobles. Sin este marcador, van en el lugar predeterminado. Consulta [Macros de prompt](macros.md).

Sin un marcador **Dialogue Examples** activado, el diálogo de ejemplo no vacío se agrega a **Character Info** después del escenario, en el formato de envoltura del preset. Agrega el marcador para elegir la ubicación. Marinara nunca lo incluye dos veces.

Si tu chat tiene lorebooks activos pero el preset no tiene ningún marcador de lorebook, un aviso dice: "Add a lorebook marker when this preset should receive active lorebook entries." Agrega uno para que las entradas lleguen al modelo. Consulta [Introducción a los lorebooks](../lorebooks/overview.md).

Si tienes agentes personalizados con "inject as section" activado, el menú de agregar muestra **Secciones de agente**. Cada una inserta la última salida de ese agente, y puedes agregar tus propias instrucciones alrededor.

### Editar una sección

1. Haz clic en el nombre o en la flecha de una sección para expandirla.
2. Cambia su **Name** o su rol (**System**, **User** o **Assistant**).
3. En un **Prompt block**, edita **Content** (Contenido). Admite [macros](macros.md).
4. Haz clic en **Save** en la esquina superior derecha.

Los controles de la fila:

- **Duplicate** (Duplicar) copia la sección.
- El icono de ojo la activa o la desactiva.
- **Delete** (Borrar) la elimina.
- Para reordenar, arrastra el tirador, usa las flechas hacia arriba y hacia abajo, o mantén pulsado en una pantalla táctil.

### Grupos

Un grupo envuelve varias secciones en un contenedor.

1. En **Orden del prompt**, haz clic en **Grupos** y luego en **Nuevo grupo**.
2. Haz clic en el nombre del grupo para cambiarlo.
3. Expande una sección y elige el grupo en su menú desplegable **Group**.

Con **XML**, un grupo se convierte en una etiqueta padre. Con **Markdown**, se convierte en un encabezado. Las secciones de un mismo grupo que no están juntas reciben cada una su propia etiqueta o encabezado. Borrar un grupo no borra sus secciones. Las secciones se quedan, pero ya no pertenecen a ningún grupo.

### Posición y profundidad

Cada sección tiene un ajuste **Position** (Posición) en su editor.

- **Ordered (in sequence)** (Ordenado: en secuencia) coloca la sección donde está en la lista. Esta es la opción normal.
- **Depth (from end of chat)** (Profundidad: desde el final del chat) la coloca un número fijo de mensajes hacia arriba desde el final del chat, según el número **Depth** (Profundidad). Una profundidad de 0 va después del último mensaje. Úsalo para recordatorios que el modelo debe ver cerca de los mensajes más nuevos. Con **Posprocesamiento de mensajes** en **Combinar mensajes del mismo rol** (el valor predeterminado), una sección de Sistema colocada así, o después de **Historial del chat**, se envía dentro del mensaje tras el que queda, ya sea tuyo o de la IA.

<a id="wrap-formats"></a>

## Formatos de envoltura

**Formato de envoltura**, en la página **Resumen**, fija cómo se envuelve cada sección.

| Formato | Resultado |
| --- | --- |
| **XML** | Cada sección va dentro de etiquetas. Los grupos se convierten en etiquetas padre. Este es el predeterminado. |
| **Markdown** | Cada sección recibe un encabezado. Los grupos se convierten en encabezados de nivel superior. |
| **NONE** | No se agrega ninguna envoltura. El contenido se envía tal como está escrito. |

XML sirve para la mayoría de los modelos. Prueba los demás solo si un modelo responde mejor sin etiquetas.

Para enviar un solo **Prompt block** sin su etiqueta ni su encabezado, expándelo y activa **Send without wrapper** (Enviar sin envoltura). La etiqueta de un grupo todavía puede rodearlo, así que quita el bloque de su grupo para enviarlo completamente sin envoltura. Los marcadores siempre conservan su envoltura, y el interruptor se oculta cuando el formato es **NONE**.

<a id="conversation-and-game-chats"></a>

## Chats de Conversation y Game

Estos chats no construyen un prompt a partir de Sections. Usan un solo prompt de modo, tomado del cuadro **Conversation Mode** o **Game Mode** del preset, o el prompt integrado si ese cuadro está vacío. El selector **Preset** de la pantalla Nueva Conversation lo elige, y puedes cambiarlo después en Ajustes del chat. En **Ajustes del chat**, la sección **Preset de prompt** tiene un menú desplegable **Prompt source** (Fuente del prompt) con tus presets. Empieza en **Default conversation prompt** o **Default game prompt**, o dice **No presets available** (No hay presets disponibles) cuando no tienes ninguno. En el panel **Presets**, el botón de asignar muestra "Prompt presets are not available in conversation mode."

Debajo del menú desplegable, una insignia muestra de dónde viene el prompt.

| Insignia | Significado |
| --- | --- |
| **Default** | El prompt integrado. |
| **Preset** | El prompt del preset elegido. |
| **Style** | El prompt del estilo de prompt del GM seleccionado. Solo en los chats de Game. |
| **Custom** | Una edición local solo para este chat. Tiene prioridad sobre todas las demás. |

El cuadro de texto muestra el prompt en uso. Edítalo para crear una copia local del chat. Si tu texto coincide exactamente con el del preset o el predeterminado, Marinara lo trata como no personalizado. Mientras exista una edición personalizada, aparece un icono de restablecer (su tooltip dice **Reset to default prompt**).

Los chats de Game agregan más controles. **Story style**, **Violence**, **Content boundaries** y **Rating guidelines** (Directrices de clasificación) definen qué puede contener la historia de la partida. Consulta [Cambiarlos durante una partida](../game/story-settings.md#change-them-during-a-game). Otros dos dan forma al prompt. **GM prompt style** (Estilo de prompt del GM) solo sustituye el prompt de Game, y una edición local del chat sigue teniendo prioridad. **Extra instructions** (Instrucciones adicionales) agrega texto al prompt de Game, hasta 2000 caracteres, como "Write in the style of Terry Pratchett."

<a id="order-sections-for-prompt-caching"></a>

## Ordenar las secciones para la caché de prompts

La caché de prompts permite que un servicio reutilice el principio de un prompt que ya leyó, para que los chats largos cuesten menos y respondan antes. El servicio solo reutiliza el prompt hasta el primer texto que cambió desde el último mensaje. Por eso, mantén el texto que no cambia cerca del principio y coloca el que cambia a menudo hacia el final del prompt. La facturación y la longitud mínima para usar la caché dependen del proveedor y del modelo.

Texto que suele cambiar de un mensaje al siguiente:

- **Memorias recuperadas.** De forma predeterminada van antes del historial del chat, así que, cuando cambian, el servicio no puede reutilizar el historial guardado en caché. Para colocarlas tú, agrega un marcador **Memory Recall** al preset. Arrástralo debajo de **Chat History**, o establece su **Position** en **Depth (from end of chat)** (Profundidad: desde el final del chat) para ponerlo dentro del historial. Las memorias leídas antes de la historia hacen que las respuestas se ajusten más a ellas, así que la posición predeterminada sigue siendo antes del historial.
- **Resúmenes recuperados.** Los resúmenes que recupera **Semantic retrieval** cambian de la misma manera. Un marcador **Older Summaries** los mueve debajo del historial. Consulta [Mover los resúmenes recuperados con Older Summaries](#move-recalled-summaries-with-older-summaries).
- **Detalles que cambian durante la historia**, como entradas de lorebook o secciones de agentes. Colócalos entre **Chat History** y **Recent History**. Consulta [Dividir el historial con Recent History](#split-the-history-with-recent-history).
- **Bloques de decisión y variables de preset.** Un cambio de rama de decisión, o de un valor de variable que modifica una decisión, detiene la reutilización a partir de ese punto. Una parte anterior sin cambios se puede seguir reutilizando. Consulta [Bloques de decisión y caché de prompts](#decision-blocks-and-prompt-caching).
- **Historial del chat recortado.** Cuando **Limit context messages** (Limitar mensajes de contexto) elimina el mensaje más antiguo en cada turno, el principio del historial cambia en cada turno. Consulta [Descartar mensajes antiguos por etapas](generation-parameters.md#drop-old-messages-in-steps).

En una cuenta directa de Anthropic con **Activar caché de prompts** (activar caché de prompts) activado, Marinara marca el final del prompt de sistema y un mensaje del chat situado **Profundidad de caché** (profundidad de caché) mensajes antes del más reciente (5 de forma predeterminada). Un cambio antes del historial puede invalidar el límite del sistema y el historial posterior. Un cambio después del límite marcado del historial puede conservar la parte en caché. Cuando el chat tiene un resumen, se añade una tercera marca justo antes de **Past Events**: el turno que guarda un nuevo resumen reenvía Past Events y el historial, mientras que el prompt de sistema anterior se sigue leyendo de la caché. Los modelos Claude de OpenRouter reciben la misma marca. Consulta la [guía de caché de prompts de Anthropic](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) o la [guía de caché de prompts de OpenAI](https://developers.openai.com/api/docs/guides/prompt-caching) vigentes del proveedor.

<a id="decision-blocks-and-prompt-caching"></a>

### Bloques de decisión y caché de prompts

Una sección puede contener un bloque de decisión, `{{#if decision:"..."}}`, para que esa parte solo se envíe cuando una declaración sobre el chat sea verdadera. Consulta [Consultar al Decision model](conditional-prompts.md#asking-the-decision-model).

Coloca los bloques de decisión que cambian a menudo hacia el final del prompt, como en las instrucciones posteriores al historial o en una nota del autor a poca profundidad. Mantén una decisión cerca del principio solo cuando su respuesta cambie rara vez. Las opciones de las variables de preset funcionan igual, porque su texto se coloca donde aparece `{{name}}`. La caché de respuestas propia de Marinara, que reutiliza las respuestas de decisión al regenerar, es independiente de la caché de prompts del proveedor. Consulta [Reutilización de respuestas](conditional-prompts.md#answer-reuse).

Las declaraciones en secciones y grupos desactivados nunca se preguntan y no cuentan para **Decision statements per turn** (Declaraciones de decisión por turno).

## Comprobar qué recibió la IA

**Peek prompt** muestra el prompt completamente ensamblado de un mensaje. Es la manera más rápida de depurar una respuesta rara. Consulta [Peek Prompt: ver qué recibió la IA](../chats/peek-prompt.md).

<a id="split-the-history-with-recent-history"></a>

## Dividir el historial con Recent History

**Recent History** inserta los mensajes más nuevos del chat en su posición de la lista, y **Chat History** inserta los más antiguos. Las secciones que coloques entre los dos marcadores van entre los mensajes antiguos y los nuevos. Úsalo para detalles que cambian durante la historia, como dónde ocurre la escena o quién está presente. Los detalles que nunca cambian se quedan encima de **Chat History**.

1. En **Orden del prompt**, haz clic en **Agregar sección** y luego en **Historial reciente**. Aparece después de **Historial del chat**.
2. Expándelo y fija **Mensajes recientes** (por defecto 4).
3. Arrastra secciones cambiantes, como **Lorebook Marker** o agentes, entre ambos marcadores.
4. Haz clic en **Save** (Guardar).

El modelo lee detalles cambiantes cerca de los mensajes nuevos y los recuerda mejor. El historial antiguo permanece igual y la caché puede reutilizarlo. Con Claude y caché, la marca queda al final de los mensajes antiguos.

- **Máximo de mensajes** de **Historial del chat** cuenta ambas partes; vacío envía todo.
- Si hay menos que **Mensajes recientes**, todos van a **Historial reciente**.
- Una sección con **Depth (from end of chat)** cuenta solo los mensajes del chat. Una profundidad mayor que **Recent messages** coloca la sección entre los mensajes antiguos e impide que la caché los reutilice.
- Sin **Historial del chat**, **Historial reciente** envía todo. Si está antes, o es un segundo marcador, no envía nada. La fila avisa en cada caso.
- Con **XML**, los antiguos usan `<chat_history>`, los nuevos `<recent_history>` y el último `<last_message>`.
- Versiones antiguas de Marinara no conocen **Historial reciente** y pueden rechazar el preset al importarlo.

<a id="move-recalled-summaries-with-older-summaries"></a>

## Mover los resúmenes recuperados con Older Summaries

En un chat de Roleplay largo con **Semantic retrieval** activado, una respuesta recibe los resúmenes más recientes y, además, los más antiguos que encajan con lo que está pasando ahora. Sin este marcador, **Chat Summary** contiene ambos. Con él, **Chat Summary** conserva los resúmenes recientes y **Older Summaries** inserta los recuperados en su posición. Consulta [Semantic retrieval](../agents/memory.md#semantic-retrieval).

Este orden funciona bien:

1. **Chat Summary**: los resúmenes recientes, justo antes de los mensajes que les siguen.
2. **Chat History**: los mensajes anteriores.
3. **Older Summaries**: resúmenes antiguos que coinciden con lo que ocurre ahora.
4. Los marcadores de lorebook y otras secciones que cambian.
5. **Recent History**: los mensajes más recientes.

Los resúmenes recuperados pueden cambiar con cada mensaje. Debajo de **Chat History**, ya no impiden que el historial entre en la caché de prompts.

Para agregarlo, haz clic en **Add section** (Agregar sección) y luego en **Older Summaries**. Se coloca justo antes de **Recent History**. Sin **Recent History**, va justo después de **Chat Summary**, y puedes arrastrarlo más abajo.

- La cantidad de resúmenes recientes y recuperados depende de los controles deslizantes de **Semantic retrieval** en el panel **Chat Summary** del chat.
- Con **Semantic retrieval** desactivado, o cuando no tiene una fuente de embeddings, todos los resúmenes permanecen en **Chat Summary** y el marcador no envía nada.
- Con el marcador oculto, los resúmenes recuperados vuelven a **Chat Summary**.
- Con Advanced Memory activado, el marcador no envía nada, porque Advanced Memory coloca los resúmenes por su cuenta.
- Solo se usa el primer **Older Summaries** de un preset.
- **Peek prompt** muestra dónde quedó cada resumen bajo la etiqueta **Exact Text Model Request**. Su **Live preview** no recupera nada, así que todos los resúmenes aparecen allí en **Chat Summary**.
- Las versiones anteriores de Marinara no conocen **Older Summaries** y pueden rechazar un preset que lo contenga al importarlo.

## Guías relacionadas

- [Variables de preset](preset-variables.md)
- [Macros de prompt](macros.md)
- [Parámetros de generación](generation-parameters.md)
- [Configuraciones de chat](../chats/settings-profiles.md)
- [Descripción general de Chat Settings](../chats/chat-settings.md)
- [Peek Prompt: mira lo que recibió la IA](../chats/peek-prompt.md)
