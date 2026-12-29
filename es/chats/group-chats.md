# Chats grupales y conversaciones grupales

Un chat grupal es cualquier chat de Conversation o Roleplay con dos o más personajes. Game Mode tiene su propio sistema de grupo en su lugar.

No hay un botón separado de "chat grupal". Un chat se convierte en chat grupal cuando agregas un segundo personaje. Un chat grupal no es una **Folder** (Carpeta: una lista guardada de personajes que puedes reutilizar) ni una **Chat Branch** (Rama de chat: una versión alternativa de un chat).

## Crear un chat grupal

1. Inicia un chat nuevo en el modo que quieras: **Conversation** o **Roleplay** en la pantalla de inicio, o **Nuevo** en la lista de **Chats**.
2. Se abre la página de configuración. En **Quién**, abre el campo de personajes (**Mensajería** en Conversation, **Personajes** en Roleplay), busca y haz clic en un personaje para agregarlo.
3. Agrega un segundo personaje de la misma forma y luego haz clic en **Listo**.
4. Haz clic en **Iniciar** para abrir el chat.

En Conversation, la etiqueta encima del campo dice **Who do you want to message?** (¿A quién quieres escribir?), y **Group Chat · N members** (Chat grupal · N miembros) cuando eliges un segundo personaje. Si no cambias el nombre del chat, Marinara lo nombra según los personajes, como "Alice, Bob, Carol".

No hay un límite fijo de personajes. Más personajes significan un prompt (las instrucciones enviadas a la IA) más largo y un costo más alto por respuesta, así que agrega solo los personajes que la escena necesite.

Para agregar una Folder entera de una vez, haz clic en **Add all** (Añadir todos) en la fila de la carpeta en el selector. Los personajes que ya están en el chat se omiten. Consulta [Organizar tu biblioteca de personajes](../characters/library-organization.md). La fila **Añadir un personaje aleatorio** agrega un personaje al azar que no esté ya en el chat.

## Administrar miembros

Abre **Ajustes del chat** y busca la sección **Characters** (Personajes). No está en Game Mode. Cada fila de miembro tiene un avatar, un nombre, un tirador para arrastrar, un icono de ojo y un icono de papelera.

| Para hacer esto | Haz esto |
| --- | --- |
| Agregar un personaje | Haz clic en **Añadir personaje** y búscalo. |
| Agregar una Folder | Haz clic en **Añadir personaje** y luego en **Add all** (Añadir todos) en la fila de la carpeta. |
| Cambiar varios a la vez | Haz clic en **Añadir personaje**. Los miembros que ya están en el chat aparecen marcados. Haz clic en un nombre para agregarlo o quitarlo. |
| Abrir la tarjeta completa de un miembro | Haz clic en el nombre del miembro (**Open character card**, Abrir la tarjeta de personaje). **Ajustes del chat** se cierra y se abre la tarjeta. |
| Quitar un personaje | Haz clic en el icono de papelera (**Remove from chat**, Quitar del chat). |
| Reordenar | Arrastra el tirador (**Drag to reorder**, Arrastrar para reordenar). En el orden **Sequential**, los personajes responden en este orden. |
| Desactivar un rato | Haz clic en el ojo (**Disable in chat**, Desactivar en el chat). Vuelve a hacer clic para activarlo (**Enable in chat**, Activar en el chat). |

Un personaje desactivado se queda en la lista, pero queda fuera de cada respuesta. Su tarjeta no se envía al modelo y no se le puede elegir para hablar. Si desactivas a todos los personajes, Marinara los trata a todos como activos para que una respuesta nunca quede vacía. Este ajuste se guarda por chat y no afecta a otros chats. En un grupo de Roleplay en modo Merged, [Automatizar personajes activos](#automate-active-characters-merged-only) puede establecerlo por ti.

<a id="choose-who-speaks"></a>

## Elegir quién habla

Abre **Ajustes del chat → Chat grupal**. La sección solo aparece cuando el chat tiene dos o más personajes. Ambos modos usan el mismo interruptor **Mode** (Modo).

- Una respuesta da voz a todos los personajes. Es **Merged (Narrator)** (Fusionado: narrador) en Roleplay y **Grouped** (Agrupado) en Conversation. Es el valor predeterminado. En Roleplay, el narrador es una voz que describe la escena y forma parte de la misma respuesta.
- **Individual** da a cada personaje su propia respuesta.

Cambiar el modo solo afecta a las respuestas escritas después del cambio. Una respuesta escrita como **Narrador** conserva esa etiqueta y sus avatares, y una respuesta escrita por un personaje conserva el nombre de ese personaje. Añadir un personaje a un chat de uno a uno funciona igual: las respuestas anteriores conservan el nombre de su personaje, y un saludo que añadas con **Elegir un saludo** se muestra como de ese personaje. Las respuestas fusionadas anteriores a la versión 2.5.2 no registran que habló el narrador, así que **Individual** las muestra con el nombre del primer personaje. Para corregir una sola respuesta, usa [Change speaker](messages.md#change-who-said-a-message) (Cambiar hablante).

En Conversation, cambiar a **Individual** muestra una advertencia, **Individual replies can use many tokens** (Las respuestas individuales pueden usar muchos tokens). Cada personaje que responde usa una solicitud aparte al modelo, y los grupos grandes con Mensajería autónoma gastan tokens (fragmentos de texto) rápidamente.

### Colorear diálogo (Roleplay, solo en Merged)

**Colorear diálogo** está desactivado de forma predeterminada. Cuando está activado, las líneas de cada personaje usan los colores propios de ese personaje, de la sección **Colors** (Colores) del Character Editor. En un grupo de Conversation, las líneas se colorean por hablante automáticamente y no hay interruptor.

<a id="response-order-individual-only"></a>

### Orden de respuesta (solo en Individual)

Cuando **Mode** es **Individual**, aparece **Orden de respuesta**. **Sequential** (Secuencial) es el valor predeterminado.

| Orden | Qué pasa |
| --- | --- |
| **Sequential** | Los personajes responden por turnos, en el orden de la lista **Characters**. En Conversation, se omite a los personajes que están desconectados. |
| **Smart** | Una breve llamada oculta al modelo elige quién responde a continuación, normalmente un personaje. Una mención `@Alice` en tu mensaje anula su elección. En Conversation usa la conversación, el estado del horario y la locuacidad. |
| **Manual** | Nadie responde por su cuenta. En Roleplay, usa el selector **Trigger Response** (Activar respuesta). En Conversation, menciona a uno o más personajes con `@mention` o usa el selector. |

Con el orden **Smart**, el modelo puede poner en cola a varios personajes. Solo el primero responde de inmediato. Usa el selector **Trigger Response**, o envía un mensaje vacío, para generar al siguiente personaje en cola.

Si elegiste un [modelo de decisión](../connections/decision-models.md), puedes activar debajo de él **Also use it to pick who speaks in Smart response order** (Usarlo también para elegir quién habla en el orden de respuesta Smart). El orden Smart pide entonces una puntuación de sí o no para cada candidato.

- Las preguntas comparten los últimos cinco mensajes y una lista con el nombre, el estado, la actividad, la locuacidad y un fragmento corto de la personalidad de cada candidato. Un servicio alojado también recibe esa lista. Consulta [Qué ve el modelo](../connections/decision-models.md#what-the-model-sees).
- La velocidad y el costo dependen del modelo y del número de candidatos.
- En Roleplay, Marinara elige al hablante más probable. En Conversation, responden todos los que tienen un motivo, primero los más probables. El personaje que acaba de hablar espera si otro tiene un motivo para responder.
- Si el modelo de decisión no da respuesta, el orden Smart hace su llamada habitual al modelo.

En el modo **Individual** de Roleplay con el orden **Smart** o **Manual**, la primera opción del selector es **Smart**, marcada con un icono de siluetas. Pide al modelo que elija al siguiente hablante solo para esa respuesta. Tu orden guardado no cambia.

### Activar una respuesta a mano

Usa el selector **Trigger Response** para elegir a un hablante. Es un botón junto a **Send** (Enviar), con la etiqueta **Trigger character response** (Activar la respuesta del personaje), tanto en una computadora como en un teléfono. Para nombrar a un hablante en tu mensaje, escribe `@` y el nombre del personaje. Aparece una lista de autocompletado.

<a id="more-individual-settings"></a>

### Más ajustes de Individual

- **Añadir turno al prompt** está activado de forma predeterminada. Agrega una breve instrucción que nombra qué personaje debe responder.
- **Prefijo de nombre en el historial** (solo en Roleplay) está desactivado de forma predeterminada. Cambia cómo se etiquetan los mensajes anteriores con los nombres de los hablantes. Déjalo desactivado a menos que un personaje siga confundiendo quién dijo qué.
- **Resúmenes públicos de los demás** (solo en Roleplay) está desactivado de forma predeterminada. Cada personaje recibe solo su propia tarjeta, por lo que solo conoce a los demás por lo que ocurre en el chat. Actívalo para agregar el texto de **Resumen público** de los demás personajes activos al turno de cada personaje: lo que cualquiera en la escena podría saber de ellos, sin sus secretos. Se omiten los personajes con el resumen público vacío y los personajes inactivos. Marinara añade estos textos justo después del primer mensaje de sistema. Si tu preset tiene un marcador **Resúmenes públicos de los demás**, se añaden donde esté el marcador. Para escribir uno, consulta [Pestaña Card](../characters/creating-and-editing-characters.md#card). Para el marcador, consulta [Presets de prompt](../prompts/presets.md).

En el modo Individual de Roleplay, el turno de cada personaje envía solo su propia tarjeta de personaje, con sus diálogos de ejemplo, prompt de profundidad e instrucciones posteriores al historial. Las entradas de lorebook que se aplican a ese personaje, la nota del autor y las secciones del preset se mantienen completas, incluso cuando describen a otro personaje, así que úsalas para lo que todos los personajes deban saber. Para darles a los personajes la tarjeta de otro miembro, coloca la macro de ID de la tarjeta de ese miembro en una sección del preset. Esto requiere un chat con un preset de prompt. Consulta [Hacer referencia a otra tarjeta por su ID](../prompts/macros.md#reference-another-card-by-its-id).

En el modo Individual de Conversation, cada turno también omite el texto marcado como propio de otro personaje, como una entrada de lorebook envuelta en etiquetas `<Bob>`, y las copias del texto de la tarjeta de otro personaje.

### Escenario alternativo (Roleplay)

**Escenario alternativo** da a todo el grupo un mismo escenario compartido. El texto del cuadro reemplaza el escenario propio de cada personaje en el prompt. Un cuadro vacío deja cada escenario como está. No hay interruptor. Para editar en una ventana más grande, haz clic en el icono de expandir (**Expand editor**, Ampliar editor; la ventana se titula **Escenario de grupo alternativo**). Este texto solo se aplica a este chat y no se guarda en las configuraciones de chat.

### Intercambios entre personajes (Conversation)

En un chat grupal de Conversation, **Character exchanges** (Intercambios entre personajes), en **Chat settings → Autonomous messaging** (Ajustes del chat → Mensajes autónomos), permite que los personajes hablen entre sí, no solo contigo. Está desactivado de forma predeterminada. Consulta [Permitir que los personajes del grupo hablen entre sí](../conversation/schedules.md#let-group-characters-talk-to-each-other).

## Ajustes y valores predeterminados

| Ajuste | Dónde | Predeterminado |
| --- | --- | --- |
| **Mode** | Sección Chat grupal | **Merged (Narrator)** en Roleplay, **Grouped** en Conversation |
| **Colorear diálogo** | Roleplay, Merged | Desactivado |
| **Automate active characters** | Roleplay, Merged | Desactivado |
| **Orden de respuesta** | Individual | Sequential |
| **Añadir turno al prompt** | Individual | Activado |
| **Prefijo de nombre en el historial** | Roleplay, Individual | Desactivado |
| **Resúmenes públicos de los demás** | Roleplay, Individual | Desactivado |
| **Escenario alternativo** | Roleplay | Vacío |
| **Intercambios entre personajes** | Conversation, Mensajería autónoma | Desactivado |

Las configuraciones de chat guardan estos ajustes, excepto **Escenario alternativo** y las fijaciones de la automatización. Consulta [Configuraciones de chat](settings-profiles.md).

## Referencia

<a id="automate-active-characters-roleplay-merged-only"></a>

<a id="automate-active-characters-merged-only"></a>

### Automate active characters (solo en Merged)

En el modo Merged, la tarjeta de cada personaje activo está en el prompt en cada respuesta. En Roleplay, **Automate active characters** (Automatizar personajes activos) puede activar y desactivar tarjetas por ti, para que un reparto grande no llene el contexto. Tiene tres opciones y está en **Off** de forma predeterminada.

| Opción | Qué hace |
| --- | --- |
| **Off** | Tú eliges quién está activo con los interruptores del ojo. |
| **Decision model** | Antes de cada respuesta, tu [modelo de decisión](../connections/decision-models.md) responde una pregunta de sí o no por personaje: ¿está este personaje en la escena que continúa la respuesta, o entra en ella? Un personaje al que solo se menciona o se recuerda se queda desactivado. |
| **Character Tracker** | Los personajes presentes en la última respuesta según el [Character Tracker](../agents/built-in-agents.md#character-tracker) definen quién está activo. No necesita ninguna llamada extra al modelo, pero va un turno por detrás: un personaje que entra ahora en la escena se activa para la siguiente respuesta. |

Una indicación bajo el ajuste te dice cuándo falta algo: no hay un modelo de decisión elegido, el Character Tracker está desactivado en este chat, o el tracker se ejecuta manualmente, lo que cambia la lista solo después de que lo ejecutes.

- **Fijaciones.** Mientras la automatización está activada, cada fila de personaje muestra una chincheta a la izquierda de su ojo. Haz clic en ella para fijar al personaje en su estado actual, activado o desactivado, para que la automatización no lo cambie. Cambiar un ojo a mano también fija a ese personaje. Vuelve a hacer clic en una chincheta para soltarla. Poner la automatización en **Off** quita todas las fijaciones.
- **El narrador sigue activo.** El Narrator designado nunca se desactiva.
- **Sin respuesta, se conserva la lista.** En el modo **Decision model**, si el modelo no da respuesta, se usa la última escena del Character Tracker cuando la hay. Esto también cubre un modelo que piensa primero, salvo que **Also gate agents that run before the reply** (Evaluar también los agentes que se ejecutan antes de la respuesta) esté activado, y un reparto demasiado grande para la entrada del modelo de decisión. Si ninguno de los dos responde, la lista se queda como está.
- **Al menos un personaje sigue activo.** Se ignora un resultado que desactivaría a todos.
- **Un agente Character Activity tiene prioridad.** Si el chat tiene un agente personalizado con el tipo de resultado **Character activity**, ese agente controla quién está activo.

El Character Tracker escribe su propio nombre para cada personaje. Marinara lo asocia con una tarjeta por el id de la tarjeta, luego por el nombre y luego por los **Other names** (Otros nombres) de la sección **Detalles** de la tarjeta. Si el tracker no nombra a ninguno de los personajes del chat, se conserva la lista actual. La automatización se ejecuta antes de cada respuesta, swipe (respuesta alternativa) y regeneración, y omite **Continue** (Continuar) e Impersonate. El ajuste se guarda en las configuraciones de chat. Las fijaciones solo se aplican al chat actual.

## Guías relacionadas

- [Modo Conversation: primeros pasos](../conversation/getting-started.md): mensajes autónomos y horarios.
- [Organizar tu biblioteca de personajes](../characters/library-organization.md): crear las Folders desde las que agregas personajes.
- [Descripción general de los ajustes del chat](chat-settings.md): las secciones **Characters** y **Group chat**.
- [Modelos de decisión](../connections/decision-models.md): el modelo detrás de **Automate active characters**.
