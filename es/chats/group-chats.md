# Chats grupales y conversaciones grupales

Un chat grupal es cualquier chat de Conversation o Roleplay con dos o más personajes. Esta guía muestra cómo crear uno, administrar sus miembros y elegir quién habla. Game Mode tiene su propio sistema de grupo y no se cubre aquí.

No hay un botón separado de "chat grupal". Un chat se convierte en chat grupal cuando agregas un segundo personaje. Un chat grupal no es una **Folder** (Carpeta: una lista guardada de personajes que puedes reutilizar) ni una **Chat Branch** (Rama de chat: una versión alternativa de un chat).

## Crear un chat grupal

1. Inicia un chat nuevo en el modo que quieras: **Conversation** o **Roleplay** en la pantalla de inicio, o **Nuevo** en la lista de **Chats**.
2. Se abre la página de configuración. En **Quién**, abre el campo de personajes (**Mensajería** en Conversation, **Personajes** en Roleplay), busca y haz clic en un personaje para agregarlo.
3. Agrega un segundo personaje de la misma forma y luego haz clic en **Listo**.
4. Haz clic en **Iniciar** para abrir el chat.

La etiqueta sobre el selector cambia. En Conversation dice **Group Chat** y el número de miembros. En Roleplay dice **Characters** y el número. Si no renombras el chat, Marinara lo nombra según los personajes, por ejemplo "Alice, Bob, Carol".

No hay un límite fijo de personajes. Más personajes significan un prompt (las instrucciones enviadas a la IA) más largo y un costo más alto por respuesta, así que agrega solo los personajes que la escena necesite.

Para agregar una Folder entera de una vez, abre **Add from Folder** (Añadir desde una carpeta) en el mismo paso, elige una Folder y haz clic en **Add** (Añadir). Los personajes que ya están en el chat se omiten. El control solo aparece si tienes al menos una Folder. Consulta [Organizar tu biblioteca de personajes](../characters/library-organization.md). La fila **Añadir un personaje aleatorio** agrega un personaje al azar que no esté ya en el chat.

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

Un personaje desactivado se queda en la lista, pero queda fuera de cada respuesta. Su tarjeta no se envía al modelo y no se le puede elegir para hablar. Si desactivas a todos los personajes, Marinara los trata a todos como activos para que una respuesta nunca quede vacía. Esto se guarda por chat y no cambia nada en otros lugares. En un grupo de Roleplay en modo Merged, [Automatizar personajes activos](#automate-active-characters-merged-only) puede establecerlo por ti.

## Elegir quién habla

Abre **Ajustes del chat → Chat grupal**. La sección solo aparece cuando el chat tiene dos o más personajes. Ambos modos usan el mismo interruptor **Mode** (Modo).

- Una respuesta da voz a todos los personajes. Es **Merged (Narrator)** (Fusionado: narrador) en Roleplay y **Grouped** (Agrupado) en Conversation. Es el valor predeterminado. En Roleplay, el narrador es una voz que describe la escena y forma parte de la misma respuesta.
- **Individual** da a cada personaje su propia respuesta.

Cambiar el modo solo afecta a las respuestas escritas después del cambio. Una respuesta escrita como **Narrador** conserva esa etiqueta y sus avatares, y una respuesta escrita por un personaje conserva el nombre de ese personaje. Añadir un personaje a un chat de uno a uno funciona igual: las respuestas anteriores conservan el nombre de su personaje, y un saludo que añadas con **Elegir un saludo** se muestra como de ese personaje.

En Conversation, cambiar a **Individual** muestra una advertencia, **Individual replies can use many tokens** (Las respuestas individuales pueden usar muchos tokens). Cada personaje que responde usa una solicitud aparte al modelo, y los grupos grandes con Mensajería autónoma gastan tokens (fragmentos de texto) rápidamente.

### Automate active characters (Roleplay, solo en Merged)

Este ajuste activa y desactiva personajes por ti en un reparto grande. Consulta [Automatizar personajes activos](#automate-active-characters-merged-only) al final de esta guía.

### Colorear diálogo (Roleplay, solo en Merged)

**Colorear diálogo** está desactivado de forma predeterminada. Cuando está activado, las líneas de cada personaje usan los colores propios de ese personaje, de la pestaña **Colors** (Colores) del Character Editor. En un grupo de Conversation, las líneas se colorean por hablante automáticamente y no hay interruptor.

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

Usa el selector **Trigger Response** para elegir a un hablante. Es un botón junto a **Enviar**, con la etiqueta **Pedir la respuesta de un personaje**, tanto en una computadora como en un teléfono. Para nombrar a un hablante por escrito, escribe `@` y el nombre del personaje. Aparece una lista de autocompletado.

### Más ajustes de Individual

- **Añadir turno al prompt** está activado de forma predeterminada. Agrega una breve instrucción que nombra qué personaje debe responder.
- **Prefijo de nombre en el historial** (solo en Roleplay) está desactivado de forma predeterminada. Cambia cómo se etiquetan los mensajes anteriores con los nombres de los hablantes. Déjalo desactivado a menos que un personaje siga confundiendo quién dijo qué.
- **Resúmenes públicos de los demás** (solo en Roleplay) está desactivado de forma predeterminada. Cada personaje recibe solo su propia tarjeta de personaje, así que conoce a los demás únicamente por el chat. Actívalo para agregar el texto de **Resumen público** de los demás personajes activos al turno de cada personaje: lo que cualquiera en la escena podría saber de ellos, sin sus secretos. Se omiten los personajes con el resumen público vacío y los personajes inactivos. Los resúmenes van justo después del primer mensaje del sistema, a menos que tu preset tenga un marcador **Resúmenes públicos de los demás**, que los coloca donde esté. Para escribir uno, consulta [Pestaña de tarjeta](../characters/creating-and-editing-characters.md#card). Para el marcador, consulta [Presets de prompt](../prompts/presets.md).

En el modo Individual de Roleplay, el turno de cada personaje envía solo su propia tarjeta de personaje, con sus diálogos de ejemplo, prompt de profundidad e instrucciones posteriores al historial. Las entradas de lorebook que se aplican a ese personaje, la nota del autor y las secciones del preset se mantienen completas, incluso cuando describen a otro personaje, así que úsalas para lo que todos los personajes deban saber. Para darles a los personajes la tarjeta de otro miembro, coloca la macro de ID de la tarjeta de ese miembro en una sección del preset. Esto requiere un chat con un preset de prompt. Consulta [Hacer referencia a otra tarjeta por su ID](../prompts/macros.md#reference-another-card-by-its-id).

En el modo Individual de Conversation, cada turno también omite el texto marcado como propio de otro personaje, como una entrada de lorebook envuelta en etiquetas `<Bob>`, y las copias del texto de la tarjeta de otro personaje.

### Escenario alternativo (Roleplay)

**Escenario alternativo** da a todo el grupo un mismo escenario compartido. El texto del cuadro reemplaza el escenario propio de cada personaje en el prompt. Un cuadro vacío deja cada escenario como está. No hay interruptor. Para editar en una ventana más grande, haz clic en el icono de expandir (**Expand editor**, Ampliar editor; la ventana se titula **Escenario de grupo alternativo**). Este texto se queda con un solo chat y queda fuera de las configuraciones de chat.

### Intercambios entre personajes (Conversation)

Activa **Intercambios entre personajes** en **Ajustes del chat → Mensajería autónoma** para que los personajes hablen entre sí, no solo contigo. Está desactivado de forma predeterminada y solo aparece en un chat grupal. Funciona con o sin horarios de personajes.

- **Después de tu mensaje.** En un chat **Individual**, una vez que los personajes te responden, otro personaje responde al último tras una breve pausa. Cuanto más hablador sea un personaje, más probable es que sea quien responda. Pueden seguir hasta dos respuestas más, cada una según lo hablador que sea el personaje que responde. Enviar un mensaje nuevo o pulsar **Detener** lo termina. Funciona con **Mensajes autónomos** activado o desactivado, solo se ejecuta en el chat que tienes abierto y no cuenta para el límite diario de mensajes. En un chat **Grouped**, los personajes ya hablan entre sí dentro de una única respuesta.
- **Por su cuenta.** Solo mientras **Mensajes autónomos** también está activado. Cuando el chat lleva sin actividad el tiempo de espera del mensaje de contacto de un personaje, ese personaje puede iniciar una conversación con los demás. Los personajes más habladores la inician con más frecuencia. Un personaje desconectado, ocupado, pausado en el grupo o en una escena no participa. Los personajes solo empiezan después de que hayas escrito una vez en el chat.
- **Cómo suena.** En un chat **Grouped**, el personaje que empieza y los demás hablan en una única respuesta. En un chat **Individual**, los demás responden uno a uno, hasta tres respuestas por intercambio. Después de un mensaje de contacto, los demás también pueden responder del mismo modo.
- **Cuándo se pausa.** Tras dos intercambios que no has visto, los personajes esperan hasta que abras el chat. Tras seis intercambios desde tu último mensaje, esperan hasta que escribas algo, los hayas leído o no. Cada intercambio sin respuesta tuya también alarga un poco la espera del siguiente.
- **Límites.** Los intercambios que empiezan por su cuenta y las respuestas a un mensaje de contacto comparten el límite diario de mensajes de los mensajes autónomos. En un grupo **Individual**, los intercambios y las respuestas por `@mention` nunca usan el último mensaje de contacto del día del grupo.
- **Dónde se ejecuta.** Los intercambios que empiezan por su cuenta se ejecutan mientras Marinara está abierto, en este chat o en segundo plano, y en el servidor cuando ningún navegador tiene Marinara abierto.
- **Con un Roleplay vinculado.** Cuando el chat sigue la hora de su Roleplay, los personajes no empiezan un intercambio mientras juegas ese Roleplay.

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

### Automate active characters (solo en Merged)

En el modo Merged, la tarjeta de cada personaje activo está en el prompt en cada respuesta. En Roleplay, **Automate active characters** (Automatizar personajes activos) puede activar y desactivar tarjetas por ti, para que un reparto grande no llene el contexto. Tiene tres opciones y está en **Off** de forma predeterminada.

| Opción | Qué hace |
| --- | --- |
| **Off** | Tú eliges quién está activo con los interruptores del ojo. |
| **Decision model** | Antes de cada respuesta, tu [modelo de decisión](../connections/decision-models.md) responde una pregunta de sí o no por personaje: ¿está este personaje en la escena que continúa la respuesta, o entra en ella? Un personaje al que solo se menciona o se recuerda se queda desactivado. |
| **Character Tracker** | Los personajes presentes en la última respuesta según el [Character Tracker](../agents/built-in-agents.md#character-tracker) definen quién está activo. No necesita ninguna llamada extra al modelo, pero va un turno por detrás: un personaje que entra ahora se activa para la siguiente respuesta. |

Una indicación bajo el ajuste te dice cuándo falta algo: no hay un modelo de decisión elegido, el Character Tracker está desactivado en este chat, o el tracker se ejecuta manualmente, lo que cambia la lista solo después de que lo ejecutes.

- **Fijaciones.** Mientras la automatización está activada, cada fila de personaje muestra una chincheta a la izquierda de su ojo. Haz clic en ella para fijar al personaje tal como está ahora, activado o desactivado, y así la automatización lo deja en paz. Cambiar un ojo a mano también fija a ese personaje. Vuelve a hacer clic en una chincheta para soltarla. Poner la automatización en **Off** quita todas las fijaciones.
- **El narrador sigue activo.** El Narrator designado nunca se desactiva.
- **Sin respuesta, se conserva la lista.** En el modo **Decision model**, si el modelo no da respuesta, se usa la última escena del Character Tracker cuando la hay. Esto también cubre un modelo que piensa primero, salvo que **Also gate agents that run before the reply** (Evaluar también los agentes que se ejecutan antes de la respuesta) esté activado, y un reparto demasiado grande para la entrada del modelo de decisión. Si ninguno de los dos responde, la lista se queda como está.
- **Se ignora que nadie esté activo.** No se aplica un resultado que desactivaría a todos.
- **Un agente Character Activity tiene prioridad.** Un chat con un agente personalizado que use el tipo de resultado **Actividad del personaje** mantiene a ese agente al mando.

El Character Tracker escribe su propio nombre para cada personaje. Marinara lo asocia con una tarjeta por el id de la tarjeta, luego por el nombre y luego por los **Other names** (Otros nombres) de la sección **Detalles** de la tarjeta. Una lista del tracker que no nombra a ninguno de los personajes del chat conserva la lista actual. La automatización se ejecuta antes de cada respuesta, swipe (respuesta alternativa) y regeneración, y omite **Continue** (Continuar) e Impersonate. El ajuste se guarda en las configuraciones de chat. Las fijaciones se quedan con ese único chat.
