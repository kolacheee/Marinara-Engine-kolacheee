# Acciones de mensaje: editar, borrar, hacer swipe y regenerar

Cada mensaje, tuyo o de la IA, tiene una barra de herramientas. Úsala para editar, borrar, regenerar, ocultar o crear una rama desde un mensaje.

En una computadora, apunta a un mensaje y aparece su barra de herramientas. En Roleplay muestra **Editar**, **Copiar**, **Ramificar desde aquí** y **⋯** (**Más acciones**), con **Regenerar** y las flechas de swipe debajo de la respuesta. En Conversation muestra reacciones rápidas, **Responder** y **⋯**, y **Editar** está dentro de **⋯**. En la respuesta más reciente, **Regenerar** y las flechas de swipe permanecen visibles sin apuntar a ella. En un teléfono o una tableta, mantén pulsado un mensaje: las mismas acciones se abren en un panel. La respuesta más reciente también muestra **Regenerar**, las flechas de swipe y **⋯** debajo, y **⋯** abre ese panel con un toque (útil con VoiceOver o TalkBack, donde un doble toque equivale a un toque).

Mientras lees el mensaje más reciente, el chat se mantiene en él cuando cambia el tamaño de la ventana, giras una tableta o una respuesta crece después de una edición. Desplázate hacia arriba y aparecerá una flecha redonda **Saltar al mensaje más reciente** sobre el cuadro de mensaje; te lleva de nuevo abajo.

## La barra de herramientas del mensaje

Los más usados:

- **Edit** (Editar) cambia el texto del mensaje.
- **Regenerate** (Regenerar) le pide al modelo una nueva versión de una respuesta de la IA. Cada versión se llama swipe (respuesta alternativa).
- **Delete** (Borrar) quita el mensaje.

Los botones son iconos. Sus etiquetas están abajo. Algunos solo aparecen en ciertas situaciones.

| Botón | Qué hace |
| --- | --- |
| **Copy** (Copiar) | Copia el texto del mensaje. |
| **Edit** | Abre el mensaje para editarlo. |
| **Regenerate** | Crea un nuevo swipe (otra versión de la respuesta). Solo en los mensajes de la IA. También en tus mensajes en Roleplay, y en tus mensajes hechos con Impersonate en Conversation. |
| **Delete** | Borra el mensaje. |
| **Translate** (Traducir) / **Hide translation** (Ocultar traducción) | Traduce el mensaje a tu idioma y luego oculta la traducción. |
| **Add reaction** (Añadir reacción) | Abre un selector de emojis. Solo en Conversation. |
| **Cambiar hablante** | Solo en chats grupales. Asigna un mensaje de la IA a otro personaje o, en Roleplay, al narrador. Consulta [Cambiar quién dijo un mensaje](#change-who-said-a-message). |
| **Hide from AI** (Ocultar a la IA) / **Unhide from AI** (Mostrar a la IA) | Deja de enviar o vuelve a enviar este mensaje al modelo. En un chat grupal de Roleplay, dice **Elige a quién ocultarle esto** y abre un selector de personajes. |
| **Bookmark, pin or note** (Marcar, fijar o añadir una nota) | Añade el mensaje a los marcadores, lo fija para que se quede en el prompt (las instrucciones enviadas a la IA) más allá del límite del historial (hasta 10 por chat) o añade una **Private note** (Nota privada). El modelo nunca ve una nota a menos que actives **El narrador ve la nota**, que funciona en los chats de un solo personaje y en los chats grupales con respuestas individuales. |
| **Máscaras** | Solo en Roleplay, mientras el comando **Máscaras** está activado. Muestra la verdad detrás de las frases enmascaradas del mensaje, para que puedas leerla, cambiarla o quitarla. Consulta [Ocultar una verdad detrás de una frase](../roleplay/commands.md#hide-a-truth-behind-a-phrase). |
| **Branch from here** (Ramificar desde aquí) | Copia el chat hasta este mensaje en una nueva rama. No está en los chats de escena. |
| **Clone from here** (Clonar desde aquí) | Copia un chat de escena hasta este mensaje en un nuevo Roleplay. Solo en los chats de escena. |
| **Peek prompt** (Ver el prompt) | Muestra el prompt exacto de esta respuesta. Solo en el mensaje más reciente de la IA. |
| **Stored guidance** (Guía guardada) | Muestra la dirección que orientó esta respuesta. Solo en las respuestas hechas con una dirección guiada o con Impersonate. |
| **View model thoughts** (Ver los pensamientos del modelo) | Abre el razonamiento oculto del modelo. Solo si el modelo devolvió razonamiento. |
| **Show original before rewrite** (Mostrar original antes de la reescritura) / **Show rewritten version** (Mostrar versión reescrita) | Alterna entre el texto original y el reescrito cuando un agente (un ayudante que se ejecuta junto a las respuestas) reescribió el mensaje. |
| **Marcar como nuevo inicio** | Solo en Roleplay. Hace que la memoria que el modelo tiene del chat empiece en este mensaje, cuando Advanced Memory (la función de memoria a largo plazo de Marinara) está activado. Consulta [Advanced Memory](../agents/memory.md). |
| **Pausar la voz** / **Reanudar la voz** / **Reiniciar la voz** | Controla el audio hablado cuando Text to Speech (una voz lee los mensajes en voz alta) está activado y hablando. |

Más: [Peek Prompt](peek-prompt.md), [Ramas de chat](branches.md), [Escenas](../roleplay/scenes.md) (un chat de escena es un Roleplay corto que se ramifica de un chat), [Traducción de mensajes](../integrations/message-translation.md), [Configuración de Text to Speech (TTS)](../media/tts-setup.md), [Generación guiada e Impersonate](guided-and-impersonate.md), [notas privadas](../roleplay/commands.md#your-private-notes).

## Editar un mensaje

1. Abre el mensaje para editarlo:
   - En Roleplay, haz clic en **Editar** (el lápiz) en el mensaje.
   - En Conversation, haz clic en **⋯** (**Más acciones**) en el mensaje y luego en **Editar**.
   - En un teléfono o una tableta, mantén pulsado el mensaje y toca **Editar**.
2. Cambia el texto.
3. Haz clic en **Guardar** (**guardar** en Conversation) o pulsa <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> en una Mac). <kbd>Enter</kbd> por sí solo inicia una línea nueva. En una computadora, los botones muestran las teclas: **Esc cancelar** y **Ctrl+Enter guardar**.
4. Para salir sin guardar, haz clic en **Cancelar** (**cancelar** en Conversation) o pulsa <kbd>Esc</kbd>.

Dos ajustes de **Configuración → Chateando → Edición y swipes** te permiten empezar a editar más rápido. Ambos están activados de forma predeterminada.

- **La flecha arriba edita el último mensaje**: pulsa <kbd>Up</kbd> mientras el cuadro de entrada está vacío para editar el mensaje más reciente, tuyo o de la IA. <kbd>Ctrl</kbd>+<kbd>Up</kbd> edita tu propio mensaje más reciente. El cursor empieza al final del texto, y guardar o cancelar te devuelve al cuadro de entrada.
- **Double-click edits messages in Roleplay** (Doble clic para editar mensajes): haz doble clic o doble toque en un mensaje de Roleplay.

<a id="delete-a-message"></a>

## Borrar un mensaje

1. Haz clic en **Delete** en el mensaje. Se abre el cuadro de diálogo **Delete message?** (Eliminar mensaje).
2. Elige una opción.

| Opción | Qué hace |
| --- | --- |
| **Delete only this swipe (1/3)** | Quita el swipe que estás viendo. Solo aparece cuando hay más de un swipe. |
| **Delete all other swipes** | Conserva el swipe que estás viendo y quita los demás. Solo aparece cuando hay más de un swipe. |
| **Delete this message** | Quita el mensaje y todos sus swipes. |
| **Delete more** | Selecciona este mensaje y todos los mensajes de abajo, y abre la barra de selección. |
| **Cancel** | Cierra el cuadro de diálogo. |

En la barra de selección, haz clic en los mensajes para añadirlos. **Seleccionar todos los mensajes de arriba** y **Seleccionar todos los mensajes de abajo** amplían la selección, **Deseleccionar todo** la vacía y **Eliminar seleccionados** elimina los mensajes seleccionados. La barra muestra cuántos hay seleccionados.

Los mensajes eliminados van a la Papelera del chat. Para recuperar uno, haz clic en **Deshacer** en el aviso o usa **Restaurar** en la pestaña **Papelera** de la búsqueda de mensajes del chat dentro de un plazo de 30 días.

## Swipes: respuestas alternativas

Un swipe es una versión de una respuesta de la IA. Un mensaje puede contener varios, así que puedes comparar respuestas y quedarte con la que te guste. En Conversation y Roleplay, las respuestas de la IA tienen un control de swipe que muestra el swipe activo y el total, por ejemplo "2/4". Para mostrarlo solo cuando un mensaje tenga dos o más swipes, desactiva **Mostrar siempre el menú de swipes** en **Configuración → Apariencia**.

- **Previous swipe** (Swipe anterior) y **Next swipe** (Swipe siguiente) recorren los swipes.
- La caja de número salta a un swipe. Escribe un número y pulsa <kbd>Enter</kbd>. Su etiqueta es **Jump to swipe 1-N**.
- En el swipe más nuevo, el botón de avance se convierte en **Generate next swipe** (Generar swipe siguiente) y crea un nuevo swipe.

No puedes borrar el último swipe. La app dice "Cannot delete the last remaining swipe" (No se puede borrar el único swipe restante). Usa **Delete message** en su lugar.

<a id="touch-gestures"></a>

## Gestos táctiles

En la nueva distribución de un teléfono o una tableta, los swipes y las pulsaciones largas reemplazan los botones que aparecen al pasar el cursor en una computadora.

- **Desliza la respuesta más reciente** hacia la izquierda o la derecha para moverte entre sus swipes. Si deslizas hacia la izquierda más allá del último, pregunta "Generate a new reply?" (¿Generar una respuesta nueva?) antes de crearla, porque una respuesta nueva cuesta una solicitud.
- **Desliza el título** de la barra superior hacia la izquierda o la derecha para moverte entre las pestañas abiertas. Inicio cuenta como la pestaña anterior a la primera. Esto funciona en la distribución para teléfonos, que usa una tableta cuando se sostiene en vertical; cuando se gira de lado, la tableta muestra la barra de pestañas en su lugar.
- **Desliza un chat** de la lista de chats hacia la izquierda para mostrar **Pin** (Fijar), **Rename** (Renombrar), **Tags** (Etiquetas) y **Delete**.
- **Mantén pulsado un mensaje** para ver sus acciones: Regenerate, Edit, Copy, Branch y las demás. Mantener pulsado un mensaje no selecciona su texto. Para copiar parte de un mensaje, abre **Edit** y selecciona allí las palabras. En la respuesta más reciente, **⋯** debajo de ella abre las mismas acciones con un toque.
- **Mantén pulsado un chat** de la lista de chats para ver las mismas acciones.

Desactiva los swipes con **Gestos de swipe en pantallas táctiles** en **Configuración › Gestos táctiles** en un teléfono, o al final de **Configuración › General** en una tableta. La pulsación larga sigue funcionando en cualquier caso. Consulta [Atajos y gestos](../home/shortcuts-and-gestures.md#turning-swipes-off).

La primera vez que Marinara se abre en un teléfono, una tableta o una computadora, un breve recorrido muestra dónde están las cosas en ese tipo de dispositivo, incluidos estos gestos en las pantallas táctiles. Después de la primera respuesta de un chat, puede aparecer un pequeño consejo; un chat muestra como máximo uno por visita. La ayuda de cada modo de chat se abre desde **What's on this screen?** (¿Qué hay en esta pantalla?) en Ajustes del chat (consulta [Ayuda para cada modo de chat](../home/tutorial.md#help-for-each-chat-mode)). Repite el recorrido o restablece los consejos desde **Configuración › General › Confirmaciones y ayuda › Recorridos**.

## Leer mensajes antiguos

Un chat se abre en sus mensajes más recientes. En Conversation y Roleplay, desplázate hasta arriba y los siguientes mensajes antiguos se cargan solos, dos veces. Después, sigue desplazándote hacia arriba más allá del borde superior, o tira hacia abajo con un dedo. Se llena un anillo junto a **Sigue tirando** y, cuando dice **Suelta para cargar**, suelta. También puedes hacer clic en **Cargar más** arriba. Tu posición se mantiene.

En un chat largo, Marinara solo dibuja una parte a la vez. Cuando hayas retrocedido mucho, **Mostrar más recientes** y **Más reciente**, abajo, te llevan de nuevo hacia adelante. Cambia cuántos mensajes se cargan a la vez con **Mensajes por página** en **Configuración → Chateando**.

<a id="regenerate-continue-and-retry"></a>

## Regenerar, continuar y reintentar

Estas tres acciones se parecen y hacen cosas distintas.

| Acción | Resultado |
| --- | --- |
| **Regenerate** | Un swipe nuevo. El original se conserva. En una pantalla táctil, la app pregunta «¿Generar una respuesta nueva?» solo la primera vez, ya que una computadora nunca pregunta; después de elegir **Generar** no vuelve a preguntar (reactiva la pregunta con **Preguntar antes de que un deslizamiento genere una respuesta nueva en pantallas táctiles** en **Configuración › Chateando › Edición y swipes**). Cuando **Usar borradores para guiar las respuestas** está activado y el cuadro de mensaje tiene texto, el botón dice **Regenerar (guiado)**. |
| **Seguir escribiendo** (o `/continue`) | Más texto en el mismo mensaje, sin un nuevo swipe. |
| **Send** (Enviar) vacío | Una respuesta nueva. |

### Continuar una respuesta

Abre **⋯** en la última respuesta de la IA y elige **Seguir escribiendo** (en un teléfono o tablet, mantén pulsado el mensaje). El modelo retoma donde se detuvo su última respuesta y el texto nuevo aparece poco a poco en el mismo mensaje, en el swipe que estás viendo. Seguir escribiendo solo aparece en el último mensaje del chat, cuando es una respuesta de la IA.

Para dejar Seguir escribiendo en el mensaje, selecciónalo en **Configuración → Chateando → Botones de mensajes**. Queda debajo del mensaje, junto a **Regenerar**.

También puedes escribir `/continue` (o `/cont`) en la caja de entrada y enviarlo:

```text
/continue
```

Marinara añade una línea en blanco antes del texto nuevo. Para adjuntarlo directamente al último carácter, desactiva **Configuración → Chateando → Respuestas → Añadir una línea nueva antes del texto de Seguir escribiendo**.

### Reintentar con un Send vacío

Si el último mensaje es tuyo y la caja de entrada está vacía, **Send** reintenta en lugar de enviar. En Roleplay, un **Send** vacío también empieza un turno nuevo después de que la IA ya respondió. Nunca se suma a la respuesta anterior. Consulta [Enviar mensajes y streaming](sending-and-streaming.md#retry-without-retyping).

## Ocultar un mensaje a la IA

Haz clic en **Hide from AI** para mantener un mensaje fuera del prompt en los turnos siguientes. El mensaje sigue visible para ti con una etiqueta **Hidden from AI** (Oculto a la IA). Haz clic en **Unhide from AI** para volver a enviarlo.

En un chat grupal de Roleplay, la opción dice **Elige a quién ocultarle esto** (o **Cambiar a quién se le oculta esto** cuando ya está oculto) y abre un selector de avatares. Elige el avatar del grupo para ocultar el mensaje a todos, o elige uno o más personajes para ocultarlo solo a ellos. Una marca de ojo tachado en el mensaje muestra quién no puede verlo. En un chat de un solo personaje, el botón oculta o muestra el mensaje directamente.

Si ocultas un mensaje a un personaje y el mensaje contiene un susurro dirigido a él, ese personaje sigue recibiendo el susurro, pero no el resto del mensaje. Ocultarlo a todos también quita los susurros. Consulta [Susurros y secretos](../roleplay/commands.md#whispers-and-secrets).

Para ocultar un rango, usa `/hide` y `/unhide`. Consulta [Referencia de comandos slash](slash-commands.md). Los números de mensaje empiezan en 1 en el primer mensaje.

Cuando **Decidir quién ve los mensajes nuevos** de Advanced Memory está activado, los mensajes nuevos de un chat grupal en el que los personajes responden de uno en uno se ocultan automáticamente a los personajes ausentes. Tu propia elección siempre tiene prioridad. Consulta [Decidir quién ve los mensajes nuevos](../agents/advanced-memory.md#deciding-who-sees-new-messages).

<a id="change-who-said-a-message"></a>

## Cambiar quién dijo un mensaje

En un chat grupal, puedes asignar un mensaje de la IA a otro hablante sin borrarlo.

1. Abre **⋯** (**Más acciones**) en el mensaje y haz clic en **Cambiar hablante**. En una computadora, también puedes hacer clic derecho en el mensaje.
2. Elige un personaje. En Roleplay, también puedes elegir **Narrator** (Narrador).

El mensaje muestra al nuevo hablante, y los turnos posteriores lo leen como suyo. El texto, los swipes, el razonamiento y la hora no cambian.

- Todos los swipes que el mensaje tiene ahora cambian con él, aunque los hayan escrito hablantes distintos. Un swipe que generes después pertenece a quien lo escriba.
- Si el mensaje estaba oculto al personaje que eliges, ese personaje puede volver a leerlo.
- Un mensaje **Grouped** (Agrupado) de Conversation que nombra a sus hablantes en el texto no tiene el botón **Change speaker**. En ese caso, edita los nombres en el texto.

## Abrir la tarjeta de un personaje desde un mensaje

Haz clic o toca la imagen de un personaje junto a su mensaje para verla a tamaño completo. El botón **Abrir la tarjeta de personaje de {name}** del visor (el icono de persona) lo cierra y abre la tarjeta de ese personaje, para que puedas editarlo sin pasar por Ajustes del chat. En una respuesta grupal con imágenes que se alternan, abre el personaje que se mostraba cuando tocaste.

<a id="message-display-toggles"></a>

## Interruptores de visualización de mensajes

Están en **Configuración → Chateando → Información del mensaje**.

| Interruptor | Predeterminado | Qué muestra |
| --- | --- | --- |
| **Show message numbers** | Desactivado | Un número en cada mensaje, los mismos números que usan `/goto`, `/hide` y `/unhide`. |
| **Show token usage on messages** | Desactivado | Los tokens del prompt y los de la respuesta en cada respuesta de la IA (los tokens son pequeños fragmentos de texto que cuenta el modelo), más los aciertos de caché y el tiempo de respuesta cuando están disponibles. |
| **Show model name on messages** | Desactivado | El modelo que escribió cada respuesta. |
| **Show when older messages were left out** (Mostrar cuándo se omitieron mensajes antiguos) | Activado | Una nota debajo de una respuesta, por ejemplo "1109 older messages not sent", cuando los mensajes antiguos no cupieron en el prompt. Las notas sobre una respuesta cortada o vacía siempre se muestran. |

## Guías relacionadas

- [Enviar y recibir mensajes en streaming](sending-and-streaming.md): enviar, detener y reintentar respuestas.
- [Ramas de chat](branches.md): **Branch from here** (Crear una rama desde aquí) y la lista de ramas.
- [Generación guiada e Impersonate](guided-and-impersonate.md): regeneraciones guiadas y dirección guardada.
- [Referencia de comandos slash](slash-commands.md): `/continue`, `/hide`, `/unhide` y `/goto`.
