# Peek Prompt: mira lo que recibió la IA

Peek Prompt muestra el texto exacto que Marinara Engine envió al modelo para una respuesta, o una vista previa en vivo de la siguiente. Úsalo cuando una respuesta no es lo que esperabas y quieres saber qué vio el modelo.

El prompt (las instrucciones enviadas a la IA) es el bloque completo de instrucciones e historial del chat que Marinara arma y envía. El modelo lo lee y escribe la respuesta.

## Abrir la vista del prompt

Hay dos formas de abrir la ventana **Ver el prompt**.

Desde un mensaje:

1. Debajo de la respuesta más reciente de la IA, haz clic en **Más acciones** (**⋯**).
2. En el menú **Acciones del mensaje**, elige **Ver el prompt**.

Solo aparece en el último mensaje de IA. Los mensajes más antiguos no lo muestran. En el diseño clásico, toca el mensaje de IA más reciente para mostrar su barra de acciones y luego haz clic en **Ver el prompt** (una lupa).

Desde el menú del botón más o el cuadro de entrada, que también funcionan antes de cualquier respuesta de la IA:

- Haz clic en el botón más y luego en **Ver el prompt**. Consulta [El menú del botón más](sending-and-streaming.md#the-plus-menu).
- Escribe `/prompt` en el cuadro de mensaje y envíalo.
- O escribe este texto exacto y envíalo: `{{prompt}}`

Marinara vacía el cuadro y abre la ventana en lugar de enviar un mensaje. `{{prompt_preview}}` y `{{preview_prompt}}` hacen lo mismo que `{{prompt}}`.

## Qué muestra la ventana

La línea debajo del título indica qué versión del prompt estás leyendo, seguida del modelo y el recuento de tokens.

| Etiqueta | Significado |
| --- | --- |
| **Solicitud exacta** | La petición literal que se envió al modelo. |
| **Vista previa en vivo** | Una vista previa armada en este momento. |
| **Mensajes sin procesar** | La lista sin procesar de mensajes. |
| **Vista previa del prompt** | Una vista previa general. |
| **Decision test preview** | Un prompt armado con las respuestas de una prueba de decisiones. No se envió al modelo de chat. |

En el diseño clásico, las mismas etiquetas aparecen en una insignia junto al título: **Solicitud exacta al modelo de texto**, **Vista previa en vivo**, **Mensajes sin procesar** y **Vista previa del prompt**.

Debajo, un panel de información puede mostrar la conexión y el modelo (un servidor propio muestra el nombre que tiene en la página **Conexiones**, como KoboldCpp), un recuento estimado de tokens y el recuento real de tokens del prompt cuando termina una respuesta. Para una respuesta, también muestra cuántos tokens usó y por qué terminó: **Recortada al alcanzar el límite de salida (Máximo de tokens de salida)**, **Finalizada: fin de la respuesta o cadena de parada**, **Se detuvo en una cadena de parada**, y otros motivos similares. La mayoría de los servidores locales informan una cadena de parada como una finalización normal. Un token es un pequeño fragmento de texto que los modelos cuentan en lugar de palabras. También muestra etiquetas con los valores usados, como **Temperatura**, **Máximo de tokens de salida**, **Razonamiento**, **Razonamiento**, **Verbosidad**, **Nivel de servicio** y **Prellenado del asistente**, y valores de muestreo como **Top P**, **Top K** y **Min P**. Las etiquetas como **Nivel de servicio** y **Prellenado del asistente**, y los valores de muestreo, son ajustes avanzados del modelo. Al principio puedes ignorarlos. Si el primer modelo falló y tu respaldo escribió la respuesta, el panel nombra el modelo que falló y un motivo breve, como "key rejected" o "rate limited".

El encabezado **tokens enviados (recuento del proveedor)** muestra el recuento que informó el proveedor para la solicitud. Antes de una respuesta, o en una vista previa, aparece **~tokens (estimación)**. La línea debajo del esquema, **Estimación: Sistema · Respuestas · Tú**, suma las estimaciones propias de las secciones. Cuando el proveedor contó más, **Otros** es el resto: formato de los mensajes, herramientas, imágenes y la forma propia del proveedor de contar tokens.

El resto es el prompt en secciones plegables, cada una con su propia estimación aproximada de tokens. Los mensajes del chat se agrupan bajo **Historial del chat**. En una petición exacta guardada, el servicio puede haber combinado varios turnos del chat en un solo bloque, así que expande cada bloque para ver todo el texto. Haz clic en el encabezado de una sección para abrirla o cerrarla.

Parte del texto se agrega a una profundidad dentro del chat: las **Notas del autor**, las entradas de World Info configuradas en **@ Profundidad** y el **Prompt de profundidad** de un personaje. Con **Posprocesamiento de mensajes** en **Combinar mensajes del mismo rol** (el valor predeterminado), el modelo recibe este texto dentro del mensaje tras el que se coloca, tuyo o de la IA, así que aparece en ese mensaje de **Tú** o de la IA. Peek lo marca allí con su propio encabezado, como **Nota del autor · enviada dentro de este mensaje**, **World Info @depth 4 · enviado dentro de este mensaje** o **Prompt de profundidad del personaje @depth 4 · enviado dentro de este mensaje**. Las **Instrucciones posteriores al historial** se agregan al último mensaje de la misma forma. Cuando ningún mensaje puede recibir el texto (después de una llamada a una herramienta, o justo después de la parte antigua de un historial dividido, que debe mantenerse igual para la caché), el texto se envía como un mensaje tuyo independiente. Con **Mantener mensajes separados**, se envía como un mensaje **Sistema** independiente. Una Nota del autor con el **Rol** establecido en **Usuario** o **Asistente** siempre se envía dentro de un mensaje de ese rol, y Peek la marca allí de la misma forma.

Una **Solicitud exacta** es la petición tal como se envió para esa respuesta. Se guardó antes de todo lo que se ejecutó después de la respuesta, como un resumen automático o la ocultación de mensajes, así que puede contener mensajes que la siguiente respuesta no recibirá. Haz clic en **Show current context** (Mostrar el contexto actual) para armar el prompt a partir del chat tal como está ahora, sin enviarlo. Haz clic en **Show sent request** (Mostrar la petición enviada) para volver.

En un chat grupal de Roleplay en modo Individual con **Resúmenes públicos de los demás** activado y más de un personaje activo, la vista previa en vivo muestra el resumen público de cada personaje activo en el lugar donde lo recibirá la siguiente respuesta, y una nota lo indica. El turno de un personaje omite su propio resumen público, así que abre Peek Prompt en la respuesta más reciente para ver exactamente lo que recibió ese personaje. Con Advanced Memory activado, la vista previa muestra en cambio el turno del primer personaje activo, sin el resumen público de ese personaje. Consulta [Chats grupales y conversaciones grupales](group-chats.md).

### Copiar el prompt

Los botones de la esquina superior derecha, antes del botón de cerrar, son:

- **Copiar JSON de la solicitud** (el botón con llaves): copia el cuerpo completo de la solicitud tal como se envió. Solo aparece para una solicitud exacta de un servicio de completado de chat.
- **Copiar el prompt armado** (el botón de copiar): copia el prompt como texto sin formato, como se describe abajo.
- **Abrir en AIO** (el botón con panqueques): abre el prompt de este chat en [AIO](../prompts/prompt-viewer.md), donde puedes editar las piezas que lo componen.

**Copiar el prompt armado** copia todas las secciones y todos los mensajes como texto sin formato, en el orden en que se enviaron, incluidas las secciones cerradas. Cada mensaje empieza con una línea que nombra su rol, como `[system]`, `[user]` o `[assistant]`. En una petición exacta guardada, copia la petición tal como se envió. Copiar no envía nada.

### Buscar texto en el prompt

Usa el campo **Find** (Buscar) de la parte superior, o pulsa <kbd>Ctrl</kbd>+<kbd>F</kbd> (<kbd>Cmd</kbd>+<kbd>F</kbd> en un Mac) dentro de la ventana. La búsqueda no distingue mayúsculas y minúsculas y abarca todo el prompt, incluidas las secciones cerradas y el historial del chat. El contador muestra la coincidencia actual, por ejemplo "2 of 5". Usa los botones de arriba y abajo, o <kbd>Enter</kbd> y <kbd>Shift</kbd>+<kbd>Enter</kbd>, para moverte entre coincidencias. Desde la última coincidencia vuelve a la primera, y desde la primera salta a la última. Mientras **Find** tiene texto, la ventana muestra el texto completo de los mensajes. Vacía el campo para volver a las secciones.

## Revisar una respuesta con Reply checkup

Cuando Marinara detecta una causa probable de una respuesta deficiente, la ventana muestra un panel **Reply checkup** (Revisión de la respuesta) encima del prompt. Puede decir:

- La tarjeta de personaje es grande y ocupa una parte importante del presupuesto del prompt (**Large character card**).
- La respuesta alcanzó su límite de tokens y se detuvo a mitad de una frase (**Cut off**).
- El modelo no devolvió ningún texto visible (**Empty reply**).
- No se enviaron mensajes antiguos porque el prompt no cabía (**N older messages not sent**). Tu mensaje más reciente siempre se envía. Si ni siquiera ese cabe, la respuesta se detiene con un error que lo indica.
- Se omitieron secciones del preset porque el prompt seguía sin caber después de quitar los mensajes antiguos (**N secciones del preset omitidas**). La revisión las enumera.
- Algunas entradas del lorebook (libro de trasfondo) coincidieron pero no cupieron en el presupuesto (**N lorebook entries left out**).
- El límite de la respuesta se redujo para hacer sitio al prompt (**Reply limit cut**).

Cuando ayuda, un enlace salta al ajuste que hay que cambiar, como **Max output tokens** o **Lorebook token budget**.

## Depurar una respuesta inesperada

Abre **Ver el prompt** y revisa:

- **Información que falta.** Si una entrada de lorebook, una memoria o un detalle de la persona no está en ninguna sección, el modelo nunca lo vio.
- **Etiquetas de parámetros.** Un valor alto de **Temperatura** puede volver aleatorias las respuestas, y un valor bajo de **Máximo de tokens de salida** puede cortarlas.
- **Historial del chat.** Confirma que los mensajes que esperas están ahí, en el orden correcto.
- **Recuento de tokens.** Un prompt grande puede empujar los mensajes más antiguos fuera del límite del modelo.

Luego corrige la causa: edita una tarjeta de personaje, ajusta una entrada de lorebook o cambia un ajuste de generación. Consulta [Parámetros de generación](../prompts/generation-parameters.md).

Para leer la dirección que hay detrás de una respuesta guiada, usa **Stored guidance** (Guía guardada) en el mensaje. Consulta [Generación guiada e Impersonate](guided-and-impersonate.md#read-stored-guidance).

<a id="testing-decision-statements"></a>

## Probar declaraciones de decisión

Un [Decision model](../connections/decision-models.md) (modelo de decisión) responde preguntas de sí o no para funciones como los lorebooks. **Diagnóstico de decisiones**, dentro de Peek Prompt, te permite inspeccionar y probar esas preguntas en el chat actual.

1. Abre Peek Prompt y busca **Diagnóstico de decisiones**.
2. Al abrirlo, o al hacer clic en **Preview inputs** (Vista previa de entradas), se preparan los cuerpos de las solicitudes sin preguntar a ningún modelo. Expande **Prepared request bodies** (Cuerpos de solicitudes preparados) para ver los mensajes recientes, las declaraciones resueltas, las opciones y el formato de la solicitud.
3. Haz clic en **Probar decisiones** para hacerle a tu modelo de decisión las preguntas permitidas.

**Test decisions** hace solicitudes reales, así que un modelo alojado puede cobrarlas. No escribe una respuesta de chat, no ejecuta agentes, no cambia el estado del juego ni guarda sus respuestas o temporizadores en el chat. Puede que algunas declaraciones de lorebook posteriores solo resulten accesibles después de responder una anterior. Una prueba explícita puede esperar a un modelo local de razonamiento aunque las decisiones normales anteriores a la respuesta se aplacen. Esto no cambia tu ajuste para las respuestas en vivo.

Cada resultado muestra su puntuación cuando la hay, el umbral de una declaración de sí o no, y la respuesta. Un modelo que solo devuelve "yes" o "no" se indica como tal, y su respuesta no se muestra como una probabilidad. Los resultados de elección muestran la opción elegida. Las decisiones mantenidas, aplazadas, por encima del límite, no disponibles y fallidas tienen cada una su propia explicación.

Después de una prueba, el prompt de abajo usa las respuestas de la prueba. Haz clic en **Show original prompt** (Mostrar prompt original) para volver a lo que abriste, o en **Show tested prompt** (Mostrar prompt probado) para volver al prompt probado. **Requests sent and results** (Solicitudes enviadas y resultados) muestra los cuerpos reales de las solicitudes y los resultados, sin encabezados de autenticación.

Si no funcionó: **Could not prepare the decision test. Check the chat connection and try again.** Comprueba que el chat tiene un modelo que funcione y vuelve a intentarlo.

Las pruebas usan el chat y los ajustes actuales, incluso cuando abriste Peek Prompt desde una respuesta anterior. No reconstruyen las solicitudes de decisión originales. Cubren las declaraciones del prompt y las decisiones de lorebook, no la activación de agentes ni las decisiones posteriores a la respuesta.

Cuando **Usar modelo de decisión** está activado para Advanced Memory (la función de memoria a largo plazo de Marinara; consulta [Recuperación de Advanced Memory](../agents/advanced-memory.md)), el panel también muestra **Actividad de Advanced Memory**. Estos informes guardados muestran la última recuperación y la última comprobación de fin de escena con su modelo, tiempo, puntuaciones, selecciones y estado del respaldo. Describen llamadas anteriores, no la vista previa actual, y pueden aparecer aunque el prompt no tenga declaraciones de decisión. Los swipes (respuestas alternativas) compatibles pueden reutilizar un informe de recuperación anterior. Cada informe conserva hasta 128 resultados, primero los seleccionados, y cuenta el resto. Los informes nuevos aparecen después de la siguiente llamada permitida al modelo de decisión. Verlos no hace ninguna solicitud al modelo.

## Guías relacionadas

- [Parámetros de generación](../prompts/generation-parameters.md): los valores que se envían con el prompt.
- [Presupuestos de tokens y recursión de lorebooks](../lorebooks/token-budgets.md): por qué se omitió una entrada.
- [Memory Recall y resúmenes del chat](../agents/memory.md): las memorias que puede contener un prompt.
- [Solución de problemas de Marinara Engine](../TROUBLESHOOTING.md): soluciones para problemas comunes.
