# Selfies

Una selfie es una imagen que un personaje genera de sí mismo y envía en un chat de Conversation, como una foto compartida en una app de mensajería. También puedes pedir una a mano, de un personaje o de tu persona. Esta guía cubre cómo activar las selfies, elegir su aspecto, pedir una a mano y los mensajes de video.

Las selfies provienen del paquete opcional **Illustrator** y usan la generación de imágenes. Cada selfie es una solicitud de imagen al servicio que elijas, así que se mantienen desactivadas hasta que las actives. Son distintas de las imágenes de escena de Roleplay y Game Mode.

## Activar las selfies

Antes de empezar: instala **Illustrator** desde **Library → Agents** (Biblioteca → Agentes) y añade una conexión de imágenes, que es una clave o dirección guardada de un servicio que hace imágenes (consulta [Proveedores de imágenes y configuración](../media/image-providers.md)).

1. Abre un chat de Conversation y luego abre **Chat settings** (Ajustes del chat).
2. Busca la sección **Agents** y abre **Ajustes de Illustrator**.
3. Activa **Selfies generados**. Los ajustes de selfies aparecen debajo.
4. En **Selfie model**, elige una conexión de imágenes o déjalo vacío para usar tu modelo predeterminado de Imágenes (**Conexiones → Tareas**).

Activar **Selfies generados** también activa el interruptor general **Commands** del chat.

Los personajes envían selfies solo cuando hay un modelo de imágenes: **Selfie model** o tu modelo predeterminado de Imágenes. Sin ninguno de los dos, los ajustes muestran "Choose a Selfie Provider to let characters generate selfie images."

Si no funcionó: **Ajustes de Illustrator** solo se muestra cuando Illustrator está instalado. Una selfie también necesita el comando **Selfies** (consulta [Elegir qué Commands puede usar un personaje](getting-started.md#choose-which-commands-a-character-can-use)).

## Ajustes de selfies

Todos estos están en **Ajustes de Illustrator** y se aplican solo a este chat.

- **Selfie model**: la conexión de imágenes que dibuja la imagen. El valor predeterminado es **Predeterminado de Imágenes**: tu modelo predeterminado de Imágenes de **Conexiones → Tareas**. Sin un modelo predeterminado de Imágenes, muestra **None (no default Images model)**.
- **Modelo de prompts**: el modelo de texto que escribe la descripción de la imagen. El valor predeterminado es **Agent default**: el modelo propio de Illustrator o, en su defecto, tu modelo de Agents o el modelo del chat.
- **Image style**: un conjunto guardado de palabras de estilo artístico, como "anime". El valor predeterminado es el estilo predeterminado de Style Profiles en los ajustes avanzados. Consulta [Perfiles de estilo de imagen](../media/style-profiles.md).
- **Images per generation**: cuántas variantes hacer para cada ilustración o selfie.
- **Resolution**: el tamaño de la imagen. Se muestra cuando las selfies tienen un modelo de imágenes. El valor predeterminado es 896x1152.
- **Enviar referencias de avatar**: envía el avatar o el sprite de quien aparece en la selfie como imagen de referencia, también el de tu persona. Desactivado de forma predeterminada. Funciona solo si el servicio de imágenes acepta imágenes de referencia. Una [hoja del personaje](../characters/sprites.md#character-sheet) con **Usar como referencia para las ilustraciones** activado va en lugar del avatar, también cuando este ajuste está desactivado.
- **Adjuntar la apariencia de la tarjeta**: añade al prompt el texto de **Appearance** de cada personaje o persona que aparece en la selfie. Desactivado de forma predeterminada.

Opciones de **Resolution**: 512x512, 512x768, 768x768, 768x1024, 896x1152 y 1024x1024. 896x1152 es un retrato alto que sirve para la mayoría de las selfies.

**Enviar referencias de avatar** y **Adjuntar la apariencia de la tarjeta** ofrecen cada uno **Off**, **Images only**, **Videos only** e **Images and videos**.

Si la tarjeta o la persona tiene **Image tags** (Etiquetas de imagen) en uso (la pestaña **Image tags** de **Appearance** en el editor, con **Use for image prompts** (Usar para los prompts de imagen) marcado), Marinara envía esas etiquetas en lugar de la prosa de **Appearance**. Una alternativa de Appearance activa en el chat usa sus propias etiquetas o su prosa. Úsalo cuando **Appearance** esté escrito para la historia y no para las imágenes. Con **Adjuntar la apariencia de la tarjeta** activado y un solo personaje o persona en la selfie, sus **Etiquetas negativas** se agregan al prompt negativo. Una selfie grupal las omite.

Una selfie que un personaje envía en una respuesta también lleva las imágenes de las **Reference images** (Imágenes de referencia) de las entradas de lorebook (libro de trasfondo) activas en esa respuesta, cuando el servicio de imágenes acepta imágenes de referencia. No hace falta activar ningún ajuste. Stability AI, Arli AI, SD Web UI y Draw Things no reciben ninguna, porque usarían la imagen de la entrada como imagen inicial para la selfie. Una selfie que pides a mano no envía ninguna.

<a id="ask-for-a-selfie-by-hand"></a>

## Pedir una selfie a mano

Escribe `/selfie` en el cuadro de mensaje o haz clic en **Selfie** en la **Gallery** del chat. Cada selfie usa **Selfie model** y cuesta una solicitud de imagen.

1. Escribe `/selfie`, luego quién aparece y después lo que debe mostrar la imagen:
   - `/selfie at the beach`: el primer personaje del chat, en la playa.
   - `/selfie Emma at the beach`: el personaje Emma. Un nombre de pila funciona cuando solo un personaje lo tiene. Si no, escribe el nombre completo.
   - `/selfie me in the rain`: tu persona. `myself` y el nombre de tu persona también funcionan.
   - `/selfie Emma with="James, me" at the beach`: una selfie grupal. Emma la toma, y James y tú aparecen. `with=` va después del nombre y admite hasta 6 personas. Escríbelas con el nombre completo, un nombre de pila que solo tenga un personaje o `me`.
2. Haz clic en **Enviar** o pulsa <kbd>Enter</kbd> si **Enviar con Enter** está activado para tu modo de chat.
3. Si **Revisar los prompts antes de enviarlos** está activado (**Configuración → Medios → Valores predeterminados de generación**), revisa o edita el prompt y haz clic en **Generar**. Si cancelas, no se envía ninguna solicitud de imagen.

La selfie llega como un mensaje nuevo de quien aparece en ella y se guarda en la Gallery. Tu propia selfie se publica como un mensaje tuyo y no pide una respuesta. Envía un mensaje cuando quieras que los personajes respondan. Las respuestas posteriores reciben una nota breve de lo que muestra la imagen, como cuando un personaje envía una selfie.

El modelo que escribe el prompt de la imagen también añade una frase sencilla sobre lo que muestra. Haz clic en la imagen para leerla encima del prompt. Las respuestas posteriores leen esa frase en lugar del prompt. Si **Descripción de imágenes** está activado, leen la descripción del modelo de descripción de imágenes. Si el modelo omite la frase, la imagen queda sin ella y las respuestas posteriores leen el principio del prompt.

El modelo que escribe la descripción lee los mensajes recientes del chat, tantos como Illustrator lee al crear una imagen (su **Agent Budget**). El texto que escribes después del nombre va al final para orientar la imagen. Pide una selfie grupal, como `/selfie me group selfie with everyone`, para incluir a todos los personajes. Si tú la tomas, también apareces.

La fila **Selfie** del menú más abre un formulario para hacer lo mismo. En **Quién aparece en la imagen**, elige cualquier cantidad de personajes y **Me**. Quien elijas primero envía la selfie y los demás aparecen en ella. El formulario muestra el comando que ejecuta, por ejemplo `/selfie "Emma" with="James, me"`. Un personaje con una coma o comillas en el nombre puede enviarla si lo eliges primero. No puede ser uno de los acompañantes porque la lista `with="..."` no puede incluir ese nombre. El formulario te lo explica. Si vuelves a nombrar a quien envía la selfie en `with=`, no tiene ningún efecto.

Una selfie grupal la publica quien la tomó. Al modelo que escribe la imagen se le indica quién más aparece, y se dibuja a cada participante a partir de su propia apariencia e imagen de referencia, según los ajustes **Enviar referencias de avatar** y **Adjuntar la apariencia de la tarjeta**. Sus **Etiquetas negativas** se omiten. Las respuestas posteriores ven una nota como `[Emma sent a selfie with James and Fel: …]`.

Un nombre nunca coincide con una parte de una palabra. En `/selfie a cozy morning`, todo el texto describe la imagen. Para asegurarte de que un nombre se lea como nombre, ponlo entre comillas: `/selfie "Emma Frost" waving`.

Para usar la Gallery en su lugar:

1. Abre **Chat settings** y expande la sección **Gallery**.
2. Haz clic en **Selfie**. Con más de un personaje, elige quién la toma en la lista junto al botón.
3. Espera mientras el botón dice **Generating...**.

Verás "Selfie generated." y la imagen aparece en el chat.

Si no funcionó: si la imagen se genera pero no se puede publicar, se queda en la Gallery y ves "The selfie was saved to the Gallery." `/selfie me` necesita una persona elegida para el chat.

## Cómo envían selfies los personajes

Un personaje decide por su cuenta cuándo enviar una selfie. Tú no escribes nada. Marinara genera la imagen y la publica, y las respuestas posteriores reciben una nota breve que la describe.

Si el chat tiene [agentes personalizados](../agents/custom-agents.md) que se ejecutan antes de la respuesta y le añaden texto (**Pre-Generation**, es decir, pre-generación, con **Context Injection**), el modelo que escribe la descripción de la imagen lee lo que escribieron para esa respuesta. Así, un agente que lleva la cuenta de dónde está el personaje y qué lleva puesto o en la mano también influye en la imagen. Si no coinciden, tiene prioridad la descripción de la propia selfie. Una selfie que pides a mano no lee estas notas.

En un chat grupal con **Intercambios entre personajes** activado (**Ajustes del chat → Mensajes autónomos**), un personaje también puede tomarse una selfie junto con otros personajes del chat. Sus nombres aparecen en la etiqueta y la imagen los muestra a todos. Si **Character exchanges** está desactivado o el nombre no corresponde a ningún personaje del chat, solo aparece el personaje que la envía. Con **Character Exchanges** desactivado, esto también se aplica cuando un personaje pide una "selfie grupal con todos" en su propia respuesta. Esa frase sigue incluyendo a todo el chat si la pides a mano.

Si no funcionó: cuando veas el texto literal `[selfie...]` en un mensaje, comprueba que el chat está en Conversation Mode, que **Commands** y **Selfies** están activados, que **Selfies generados** está activado y que **Selfie model** o tu modelo predeterminado de Imágenes está definido. Si la generación empieza pero falla, lee el error sobre la conexión de imágenes.

## Hacer una selfie de nuevo

1. Haz clic en una selfie del chat para abrirla.
2. Haz clic en **Regenerate image** (la flecha circular junto al botón del pin).
3. Edita los prompts si quieres, incluidos los **Character prompts**. Elige un **Image model**, o conserva el **Chat's image provider**.
4. Haz clic en **Generate image**.

La imagen nueva reemplaza a la anterior en el mensaje. La anterior se queda en la Gallery. Si dejas el prompt sin cambios, la imagen nueva conserva la frase sobre lo que muestra. Después de editar el prompt o los **Prompts de personajes**, o de usar **Aplicar inpainting a la imagen**, se queda sin ella. Cada intento es una solicitud de imagen. Las imágenes hechas antes de que existiera esta opción usan la conexión de selfies del chat, y sus prompts negativos y de personajes no se guardaron.

<a id="video-messages"></a>

## Mensajes de video

Un personaje puede enviar un mensaje de video corto. Instala primero Illustrator. Las selfies pueden quedar desactivadas.

Para pedir uno tú, escribe `/video`, o `/video Aster` para elegir un personaje. O haz clic en **Video** en la **Gallery** del chat, que usa el personaje elegido allí. El clip llega como un mensaje nuevo y se reproduce en el chat. Muestra lo más reciente de la conversación: el modelo que lo escribe lee tantos mensajes recientes como Illustrator lee para una imagen (su **Presupuesto del agente**). También puedes animar una imagen de la Gallery. El clip continúa esa imagen y se une a la respuesta más reciente.

Si un clip no se puede añadir al chat, igualmente se guarda en la pestaña **Videos** de la Gallery. La galería propia de un personaje solo enumera un video cuando el clip muestra a ese personaje (consulta [Galerías de personajes y personas](../characters/galleries.md)).

### Ajustes de video

Abre **Ajustes del chat → Agentes → Ajustes de Illustrator**, **Video messages**.

- **Videos generados**: deja que los personajes envíen mensajes de video por su cuenta. Desactivado de forma predeterminada en los chats nuevos, porque cada clip es una solicitud de video. También necesita **Videos** en la lista de **Commands**.
- **Video Run Interval**: se muestra una vez que **Videos generados** está activado. Cuántos mensajes deben pasar entre clips. Establécelo en **0** para detener los clips automáticos.
- **Video model**: la conexión de video. **Default video provider** usa tu valor predeterminado.
- **First frame**: la imagen desde la que empieza el clip (abajo).

`/video` y el botón **Video** de la Gallery funcionan de ambas formas e ignoran el intervalo. Hacer swipe en una respuesta que envió un clip permite que el nuevo swipe envíe el suyo. En un chat grupal cada personaje puede enviar un clip por respuesta, hasta **Videos per reply** (3 de forma predeterminada) en **Configuración → Medios → Generación de video**.

Opciones de **First frame**:

- **New selfie, or the avatar if no selfie provider** (predeterminada): una selfie nueva cuando las selfies están activadas y tienen un modelo de imágenes, y si no, el avatar.
- **New selfie, then animate it**: siempre una selfie nueva, que también se guarda en la Gallery. Necesita las selfies activadas y un modelo de imágenes.
- **Avatar or sprite**: el avatar, o un sprite de cuerpo completo si no hay avatar.
- **Prompt only (no picture)**: sin imagen. Algunos flujos de trabajo de ComfyUI fallan sin una. Si **Enviar referencias de avatar** incluye videos, esto lee **Solo prompt (avatar de Enviar referencias de avatar)** y empieza desde el avatar.

Con **Revisar los prompts antes de enviarlos** activado, revisas el prompt de la selfie junto con el prompt del clip.

Las imágenes en otros formatos, como WebP, se convierten para el servicio de video. Un mensaje de video es una solicitud de video, más una solicitud de imagen cuando empieza desde una selfie nueva. Tu **Modelo de prompts** escribe el prompt del video, y **Configuración → Medios → Anulaciones de prompts → Mensaje de video de Conversation** contiene sus instrucciones.

## Referencia: la etiqueta de selfie

Los personajes piden una selfie con una etiqueta en su respuesta. Tú nunca la escribes. Tiene este aspecto: `[selfie]`, opcionalmente con contexto:

```text
[selfie: context="standing beside the river at sunset"]
```

`[selfie: "standing beside the river"]` y `[selfie: standing beside the river]` también funcionan, en cualquier combinación de mayúsculas y minúsculas. Marinara quita la etiqueta y publica la imagen.

Con **Intercambios entre personajes** activado, una etiqueta puede nombrar a los demás participantes, con `context` antes o después:

```text
[selfie: with="Starfire, Raven" context="the three of us on the rooftop"]
```

## Guías relacionadas

- [Conversation Mode: primeros pasos](getting-started.md)
- [Proveedores y configuración de generación de imágenes](../media/image-providers.md)
- [Perfiles de estilo de imagen](../media/style-profiles.md)
