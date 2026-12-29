# Si vienes de SillyTavern

La mayoría de lo que usabas en SillyTavern está en Marinara Engine (Marinara de aquí en adelante), a veces con otro nombre. Busca la palabra que conoces en la tabla y luego haz clic en **Show me** (Muéstrame) para abrir ese lugar en la app, o en el nombre para leer su guía.

También puedes escribir la palabra de SillyTavern en la búsqueda (**Ctrl+K**, o toca el título en un teléfono). "chat completion preset", "world info", "regex" y "author's note" llevan a la función de Marinara.

Para traer tus personajes, chats, presets y World Info, consulta [Importar desde SillyTavern](importing-from-sillytavern.md). Los chats conservan las fechas de sus mensajes, la nota del autor, la persona, las variables del chat y el razonamiento, los presets conservan sus ajustes de muestreo, y los lorebooks siguen vinculados a los personajes y las personas a los que pertenecían.

## Lo mismo, con el nombre de Marinara

| En SillyTavern | En Marinara | Dónde | |
| --- | --- | --- | --- |
| Presets de Chat Completion, AI Response Configuration (muestreadores) | [Presets](../prompts/presets.md) | Biblioteca → **Presets**. Temperatura, Top P/K, Min P y las penalizaciones son los **Parameters** (Parámetros) del preset | [Muéstrame](#show-presets) |
| Prompt Manager | [Secciones del preset](../prompts/presets.md) | Biblioteca → **Presets**, abre un preset → **Orden del prompt** | [Muéstrame](#show-presets) |
| Configuraciones de chat guardadas, valores predeterminados del chat | [Configuraciones de chat](../chats/settings-profiles.md) | Biblioteca → **Configuraciones de chat**, o Nuevo Roleplay → **Usar una configuración de chat** | [Muéstrame](#show-settingsProfiles) |
| World Info, World Book | [Lorebooks](../lorebooks/overview.md) | Biblioteca → **Lorebooks** | [Muéstrame](#show-lorebooks) |
| Nota del autor | [Notas del autor](../roleplay/getting-started.md#authors-notes) | Ajustes del chat → **Notas del autor** | [Muéstrame](#show-authorsNotes) |
| Regex | [Scripts regex](../extending/regex-scripts.md) | Biblioteca → **Regex scripts** (Scripts regex) | [Muéstrame](#show-regexScripts) |
| Chats grupales | [Chats grupales](../chats/group-chats.md) | Agrega dos o más personajes a un chat | [Muéstrame](#show-groupChats) |
| Tarjetas de personaje, saludos alternativos | [Tarjetas de personaje](../characters/import-export.md) | Biblioteca → **Characters** (Personajes) → **Import** (Importar). Los saludos alternativos se convierten en swipes del primer mensaje | |
| Respuestas rápidas | [Respuestas rápidas y comandos de barra](../chats/guided-and-impersonate.md) | Configuración → **Chateando** → **Cuadro de mensaje** → **Respuestas rápidas** (activadas al principio), o escribe `/` | [Muéstrame](#show-quickReplies) |
| Extensiones (Resumir, Generación de imágenes…) | [Agentes](../agents/agents-overview.md) | Biblioteca → **Agents** (Agentes), y luego se activan por chat | [Muéstrame](#show-agents) |
| Resumir, Almacenamiento vectorial | [Recuperación de recuerdos y resúmenes](../agents/memory.md) | Ajustes del chat → **Memory Recall** (Recuperación de recuerdos) | [Muéstrame](#show-memory) |
| Banco de datos | [Fuentes de conocimiento](../agents/knowledge-sources.md) | Biblioteca → **Agentes** → **Knowledge Retrieval** o **Knowledge Router**, y luego se activan por chat (Roleplay) | [Muéstrame](#show-knowledgeSources) |
| Conexiones de API, Perfiles de conexión | [Conexiones](../connections/connecting-to-a-provider.md) | Biblioteca → **Connections** (Conexiones) | [Muéstrame](#show-connections) |
| Desglose del prompt | [Ver el prompt](../chats/peek-prompt.md) | La respuesta más reciente de la IA → **⋯** → **Peek prompt** (Ver el prompt) | [Muéstrame](#show-peekPrompt) |
| Extensión AIO Prompt Viewer | [AIO](../prompts/prompt-viewer.md) | El botón **AIO** (🥞) de la barra superior, o busca `aio` | |
| Puntos de control, ramas | [Ramas](../chats/branches.md) | Un mensaje → **Branch from here** (Crear rama desde aquí) | [Muéstrame](#show-branches) |
| Swipes, volver a generar | [Swipes](../chats/messages.md) | Las flechas bajo una respuesta, o desliza en una pantalla táctil | [Muéstrame](#show-swipes) |
| Gestión de personas | [Personas](../characters/personas.md) | Biblioteca → **Personas** | [Muéstrame](#show-personas) |
| Temas de interfaz, CSS personalizado | [Temas y temas CSS](../appearance/custom-css-themes.md) | Configuración → **Appearance** (Apariencia) | [Muéstrame](#show-themes) |

**Show me** abre la página o inicia el paso cuando puede. Para las funciones que están dentro de un chat (Peek prompt, Memory), abre primero un chat; de lo contrario, abre la guía. Para la nota del autor, abre la guía, que indica dónde encontrarla en Ajustes del chat.

Para ver todo el prompt antes de enviar nada y editar cualquier parte en el mismo lugar, abre **AIO** (el botón 🥞 de la barra superior). Consulta [AIO: visor de prompts todo en uno](../prompts/prompt-viewer.md).

## Cosas que funcionan de otra manera

- **Presets.** Un preset se abre como una página. A la izquierda, **Resumen**, **Prompts de modo**, **Variables**, **Parámetros** y **Regex** contienen sus ajustes, y **Orden del prompt**, debajo, enumera sus secciones, como Prompt Manager de SillyTavern.
- **Sin plantillas de instrucciones ni de contexto.** Marinara envía mensajes de chat y el servidor del modelo aplica la plantilla del propio modelo, así que no hay nada que elegir en **Advanced Formatting** (Formato avanzado) de SillyTavern. Las secciones de un preset reemplazan la cadena de historia.
- **Muestreadores.** Los ajustes de un preset son los valores iniciales de los chats que lo usan. Los valores configurados en la conexión o en un chat tienen prioridad. La longitud máxima de respuesta y el tamaño del contexto pertenecen a la conexión. Top A y la penalización por repetición no tienen un ajuste aquí.
- **Nota del autor.** Se introduce en el chat a su profundidad, cada N mensajes según el recuento de SillyTavern. Con el rol **Sistema** y **Posprocesamiento de mensajes** en **Merge same-role messages** (Aplicar), el valor predeterminado, se envía dentro del mensaje tras el que se coloca, ya sea tuyo o de la IA. Con el rol **Usuario** o **Asistente**, se agrega a tu mensaje o al del personaje a esa profundidad en lugar de ir en un mensaje separado. **Ver el prompt** marca dónde se colocó.
- **Chats grupales.** En Roleplay, un narrador da voz a todos los personajes de forma predeterminada, lo que usa menos tokens. Para que cada personaje responda por turnos, como en SillyTavern, abre Ajustes del chat → **Chat grupal** y cambia el modo. Los grupos importados desde SillyTavern ya usan el modo **Individual**.
- **Teclas.** En Roleplay, Enter agrega una línea nueva y **Ctrl+Enter** envía. En Conversation y Game, Enter envía. Para cambiarlo por modo, usa **Enviar con Enter** en Configuración → **Chateando** → **Cuadro de mensaje**. Las flechas solo cambian entre swipes después de activar **Las flechas izquierda y derecha cambian entre swipes** en la misma pestaña, en **Edición y swipes**. Para obtener las teclas de SillyTavern con un clic, activa **Usar las teclas de SillyTavern** en Configuración → **Chateando** → **Cuadro de mensaje** (o busca "teclas de SillyTavern" en Configuración o con **Ctrl+K**). Activa ambos ajustes; al desactivarlo, ambos vuelven a sus valores predeterminados. La importación de carpetas ofrece la misma opción (consulta [Importar una carpeta de SillyTavern](importing-from-sillytavern.md#import-a-sillytavern-folder)).
- **Respuestas rápidas.** Aquí son acciones de un clic junto a **Enviar**: **Solo publicar**, **Guiar la respuesta** y **Suplantar**, y en Roleplay una cuarta, **Suplantar como borrador** (o **Suplantar y publicar**, lo que **Suplantar** no haga). Están activadas al principio, en el botón de tres puntos junto a **Enviar**. Para ocultarlas o elegir cuáles se muestran, usa **Respuestas rápidas** en Configuración → **Chateando** → **Cuadro de mensaje**. En **Respuestas rápidas personalizadas**, **Añadir** crea tus propios botones que envían un mensaje fijo, un macro o un comando de barra. Los conjuntos de Quick Reply de SillyTavern no se importan.
- **Ajustes de World Info.** SillyTavern guarda la profundidad de escaneo, la recursión y el presupuesto en sus ajustes globales de World Info. Aquí cada lorebook tiene los suyos. Una importación de carpeta copia los ajustes de SillyTavern en los lorebooks que trae. Un archivo individual de World Info recibe una profundidad de escaneo de 2 con el escaneo recursivo desactivado, salvo que sus entradas usen los interruptores de recursión; la importación indica cuáles.
- **Regex del personaje.** Los scripts regex de una tarjeta siguen limitados a ese personaje. Los chats con ese personaje empiezan con **Scripts regex limitados** en **Exclusivo**, salvo que tu preset o diseño de chat guardado elija otro modo, de modo que los scripts cambian los mensajes de ese personaje, como en SillyTavern. Consulta [Scripts regex](../extending/regex-scripts.md#the-per-chat-scoped-regex-scripts-setting).
- **Regex predeterminado.** Cada instalación tiene un script global, **Clean HTML (Outgoing Prompt)**, que quita el HTML de lo que se envía a la IA. Los mensajes siguen mostrando su HTML. Una tarjeta cuyo formato depende del HTML, algo común en Chub, envía el texto sin él. Desactiva el script en Biblioteca → **Scripts regex** si una tarjeta necesita que la IA vea el HTML.
- **Tres modos de chat.** Marinara divide los chats en **Conversation** (mensajes de texto, como mensajes directos), **Roleplay** (escenas largas con narración) y **Game** (un director del juego dirige un mundo con reglas). Cada chat nuevo pregunta cuál quieres, y su configuración solo muestra lo que usa ese modo.
- **Empezar un chat.** Un chat nuevo abre una configuración breve. Guarda una configuración que uses a menudo como configuración de chat, y el siguiente será un solo paso: **Usar una configuración de chat** y luego **Apply & Start** (Aplicar e iniciar). Marca una configuración de chat con una estrella para convertirla en la predeterminada de los chats nuevos de ese modo.
- **La búsqueda lo encuentra todo.** **Ctrl+K** encuentra chats, personajes, ajustes y guías, ejecuta comandos y responde preguntas con ayuda de Professor Mari.
- **Professor Mari.** El asistente integrado de Marinara responde preguntas sobre la app y puede crear personajes, lorebooks y agentes para ti. Ábrelo desde Inicio.

<a id="not-available-or-different"></a>

## Funciones no disponibles o diferentes

| En SillyTavern | En Marinara |
| --- | --- |
| STscript (tuberías, variables, cierres, `/run`) | Un conjunto fijo de [comandos de barra](../chats/slash-commands.md). No se encadenan ni ejecutan scripts. Para texto repetido, usa una respuesta rápida personalizada o un macro. |
| Sesgo de logits | No disponible. |
| CFG (guía sin clasificador) | No disponible. |
| API de completado de texto, plantillas de instrucciones y de contexto | Solo completado de chat. Los servidores locales funcionan a través de su endpoint de chat, que aplica la plantilla del propio modelo. |
| Posición de la nota del autor | La nota siempre se introduce en el chat a su profundidad. Las notas importadas conservan su profundidad, frecuencia y rol, y la importación indica los chats cuya nota SillyTavern colocaba antes o después de la cadena de historia. |
| Macros | Los comunes funcionan igual, como `{{char}}`, `{{user}}`, `{{random:a,b,c}}`, `{{random::a::b}}`, `{{pick}}`, `{{roll}}`, `{{setvar}}` y `{{getvar}}`, y las variables del chat se incluyen en los chats importados. Los macros de funciones que Marinara no tiene, como STscript, no tienen equivalente. Consulta [Macros para prompts](../prompts/macros.md) para ver la lista completa. |

## Guías relacionadas

- [Importar desde SillyTavern](importing-from-sillytavern.md)
- [Configuraciones de chat](../chats/settings-profiles.md)
- [Ajustes del chat](../chats/chat-settings.md)
