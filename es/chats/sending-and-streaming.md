# Enviar mensajes y streaming

Escribe un mensaje, envíalo y mira cómo aparece la respuesta. Esta guía cubre el envío, los adjuntos, el streaming, cómo detener una respuesta, cómo reintentar y cómo leer un error.

## Enviar un mensaje

Antes de empezar: tu chat necesita un modelo. Consulta [Conectarte a un proveedor de IA](../connections/connecting-to-a-provider.md).

1. Escribe en la barra de entrada de la parte inferior del chat.
2. Haz clic en **Send** (Enviar). En Roleplay, pulsa <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>⌘</kbd>+<kbd>Enter</kbd> en una Mac). En Conversation y Game, pulsa <kbd>Enter</kbd>. El marcador de posición del cuadro de mensaje y un consejo que se muestra una sola vez también lo indican.

Tu mensaje aparece y luego la respuesta aparece a medida que se escribe, al ritmo configurado en **Streaming speed** (Velocidad del streaming). Solo puede generarse una respuesta por chat a la vez. Mientras una respuesta está en streaming, **Send** se convierte en un botón de detener.

Si no funcionó: si el chat no tiene ningún modelo configurado, la respuesta falla de inmediato con un mensaje que dice que no hay ninguna conexión configurada. Elige una en [Ajustes del chat](chat-settings.md).

### Send on Enter

Está en **Configuración → Chateando → Cuadro de mensaje**. Hay un interruptor por cada modo de chat, guardado en el dispositivo donde lo configuras, así que un teléfono y una computadora pueden tener valores distintos.

| Modo de chat | Predeterminado | Cuando está desactivado |
| --- | --- | --- |
| Roleplay | Desactivado | <kbd>Enter</kbd> añade una línea nueva; <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> en Mac) envía, al igual que **Send**. |
| Conversations | Activado | <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> en Mac) envía. |
| Game | Activado | <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> en Mac) envía. |

Roleplay está desactivado de forma predeterminada porque los mensajes de roleplay suelen ser largos y necesitan saltos de línea. Professor Mari tiene su propio interruptor, **Enter sends to Professor Mari** (Enter envía a Professor Mari), en **Settings → General → Professor Mari** (Configuración → General → Professor Mari).

## Adjuntar imágenes y archivos

1. Toca el botón del signo más en la barra de entrada. Se abre su menú: encima del botón en una computadora, como un panel desde la parte inferior de la pantalla en un teléfono. En un teléfono, mientras escribes, el botón del signo más y el botón **Modelo y persona** se pliegan en un solo botón de flecha para dejar espacio al texto; toca la flecha para volver a mostrarlos.
2. Elige **Adjuntar archivos o fotos** y selecciona un archivo. Aparece como una pequeña ficha encima del área de entrada.
3. Envía como siempre.

También puedes pegar una imagen o un archivo en el cuadro de mensaje, o soltarlo encima, sin abrir el menú.

Marinara acepta imágenes, archivos PDF y archivos de texto plano (`.txt`, `.md`, `.markdown`, `.json`, `.jsonl`, `.csv`, `.log`, `.xml`, `.yaml`, `.yml`). Cada archivo debe pesar 20 MB o menos. Marinara rechaza un archivo más grande o un tipo no admitido con un aviso.

Para crear una imagen que enviar, consulta [Generar una imagen](#generate-a-picture).

Un modelo solo puede ver una imagen si admite visión. Para un modelo de solo texto, activa **Image captioning** (Descripción de imágenes) en **Ajustes del chat → Parámetros avanzados**. Está desactivado de forma predeterminada. Entonces Marinara describe cada imagen en texto, con un modelo que tú eliges, y envía esa descripción en lugar de la imagen.

## Generar una imagen

**Generar imagen**, en la sección **Adjuntar** del menú del signo más, crea una imagen con tu conexión de imágenes y la adjunta a tu próximo mensaje. Escribir `/photo` también lo abre, con lo que siga al comando como descripción.

1. En **What it shows** (Qué muestra), describe la imagen. Se envía al modelo de imágenes tal como la escribes, con el perfil de estilo y el estilo artístico del chat.
2. Opcional: en **Who's in it** (Quién aparece), marca los personajes de la imagen y **Yo** para tu persona. Sus aspectos se agregan a la descripción.
3. Opcional: activa **Write the prompt for me** (Escribir el prompt por mí). El Prompt Model del chat convierte entonces tu descripción y los aspectos de quienes elegiste en el prompt de imagen, en lugar de enviar tus palabras tal como están. Solo lee esos datos, no el chat. El interruptor se recuerda para todos los chats. Si el chat no tiene Prompt Model, o el modelo falla, el formulario muestra el motivo y no se dibuja nada.
4. Elige una **Forma**: **Cuadrada**, **Horizontal** o **Vertical**. Usan los tamaños de **Retratos**, **Fondos** e **Ilustraciones** de **Biblioteca → Configuraciones de chat → Ajustes de imagen → Lienzos**, manteniendo esa forma.
5. Elige **Generar**. Una imagen puede tardar un minuto. Con **Revisar los prompts antes de enviarlos** activado en Configuración, primero ves el prompt y puedes editarlo.
6. En **How it's sent** (Cómo se envía), elige cómo lee el modelo la imagen: **Sent in the chat** (Enviada en el chat) (el modelo lee que la enviaste) o **Reference for the narrator** (Referencia para el narrador) (el modelo la lee como una imagen de referencia tuya, no como parte de la historia). Cada vez que se abre el formulario, Conversation empieza con **Sent in the chat** y Roleplay con **Reference for the narrator**. Tu descripción es lo que el modelo lee sobre la imagen.
7. Elige **Adjuntar**. La imagen aparece como una ficha encima del área de entrada, igual que un archivo adjunto, y acompaña a tu próximo mensaje.

Antes de adjuntarla, **Editar** abre la imagen en el visor completo, donde puedes regenerarla con un prompt modificado o, si tu conexión lo admite, editarla pintando sobre una zona. La imagen que queda al cerrar el visor es la que usa **Adjuntar**. **Change description** (Cambiar descripción) vuelve al primer paso.

Toda imagen que no adjuntes se elimina cuando se cierra el formulario, también al cambiar de chat o recargar la página, para que las pruebas no llenen la galería del chat. La imagen adjunta permanece en la galería.

Con un modelo de imágenes de NovelAI, cada persona que elijas que tenga etiquetas de imagen recibe su propia descripción de personaje en la imagen. Con **Write the prompt for me** activado, el Prompt Model también escribe esas descripciones. La revisión las muestra y se devuelven junto con el prompt que confirmes.

El envío de los avatares como imágenes de referencia al modelo de imágenes depende del ajuste propio del chat: en Conversation, el ajuste de selfies; en Roleplay, el de Illustrator; y en Game, el propio de Game. Si se enviaron, una línea debajo de la imagen lo indica.

Una imagen adjunta conserva su vínculo con la galería. Haz clic en ella en el mensaje enviado para abrirla en el visor de imágenes, donde se ofrece **Regenerar** y se muestra el prompt. Una versión nueva reemplaza la imagen del mensaje, y eliminarla de la galería la quita del mensaje.

Conversation usa la conexión de imágenes del chat, como las selfies. Roleplay usa la conexión de imágenes del agente Illustrator. Si no hay ninguna, Marinara usa la conexión de imágenes predeterminada.

## El menú del signo más

Además de **Adjuntar archivos o fotos** y **Generar imagen**, el menú del signo más ofrece los [comandos de barra](slash-commands.md) más usados como filas, para que no tengas que recordarlos.

| Sección | Conversation | Roleplay |
| --- | --- | --- |
| **Adjuntar** | **Adjuntar archivos o fotos**, **Generar imagen** | **Adjuntar archivos o fotos**, **Generar imagen** |
| **Diversión** | **Selfie**, **Mensaje de video**, **Juegos**, **Tirar dados** | **Ilustrar**, **Clip de video**, **Tirar dados**, **Evento aleatorio**, **Panel HTML** |
| **Referencia** | **Enlazar con @** | ninguno |
| **Chat** | **Estado**, **Recordarme**, **Nueva escena**, **Mensajes**, **Ver prompt**, **Ayuda** | **Guiar la respuesta**, **Suplantar**, **Hablar como**, **Text a character**, **Nueva escena**, **Mensajes**, **Ver prompt**, **Ayuda** |

- **Juegos**, **Evento aleatorio**, **Ver prompt** y **Ayuda** se ejecutan de inmediato, como si hubieras escrito `/games`, `/random`, `/prompt` o `/help`. Lo que hayas escrito permanece en el cuadro. **Ver prompt** abre la [vista previa del prompt](peek-prompt.md).
- Las demás filas de comandos abren un formulario: una ventana en una computadora, un panel desde la parte inferior de la pantalla en un teléfono. El formulario pide los detalles y muestra, en **Same as typing** (Equivale a escribir), el comando que ejecutará. Su botón principal ejecuta ese comando como si lo hubieras escrito, y lo que hayas escrito permanece en el cuadro.
  - **Mensaje de video** pregunta quién. **Selfie** pregunta quién aparece: elige cualquier cantidad de personajes del chat y **Yo**, tu persona. El primero que eliges envía la selfie y los demás aparecen en ella. También pregunta qué debe mostrar la imagen.
  - **Guiar la respuesta** pregunta quién responde, o **Cualquiera**, y qué rumbo debe tomar la historia.
  - **Estado** pide el estado y, si el chat tiene más de un personaje, el personaje.
  - **Tirar dados** empieza con `1d20`, con botones de d4 a d100. Puedes escribir cualquier dado, como `2d6+3`.
  - **Recordarme** pregunta cuánto esperar, en horas y minutos o con un botón como **15 min**, y qué recordarte.
  - **Suplantar** (Roleplay) es un submenú, consulta [Submenús](#submenus-and-more). **Write it as a draft** (Escribir como borrador) coloca la respuesta en tu cuadro de mensaje para editarla primero. **Publicar** la escribe y la envía de inmediato. Ambas opciones aceptan una dirección opcional. **Prompt de suplantación** muestra la instrucción que usa la suplantación en este chat, para cambiarla o restablecerla con **Restablecer al valor predeterminado**. Consulta [Generación guiada y suplantación](guided-and-impersonate.md).
  - **Hablar como** (Roleplay) pide quién habla y un mensaje. Los archivos adjuntos en el cuadro acompañan al mensaje de ese personaje, como con `/as`. Deja el mensaje vacío, sin adjuntos, para que el personaje escriba su propia respuesta.
  - **Text a character** (Escribir a un personaje), en Roleplay, pregunta a quién escribes, el texto y, con una Conversation enlazada, si va al chat enlazado o a un chat privado. Consulta [Escribir a un personaje desde la historia](connected-chats.md#text-a-character-from-the-story).
  - **Nueva escena** pregunta qué ocurre, o puedes dejarlo vacío para continuar desde la conversación hasta ese momento. Crea una rama de escena de Roleplay desde el chat, como `/scene`.
  - **Panel HTML** (Roleplay) pregunta qué debe mostrar el panel, con cuatro puntos de partida: **Mapa**, **Carta**, **Tablón de anuncios** y **Ficha de personaje**. El panel se dibuja sin scripts, así que es una imagen, no un tablero en el que puedas mover piezas.
  - **Mensajes** es un submenú con **Ocultar mensajes**, **Mostrar mensajes ocultos** e **Ir al mensaje**. Los dos primeros piden un mensaje o el primero y el último, contados desde el primer mensaje del chat. En Roleplay, **Ocultar mensajes** puede ocultarlos solo a un personaje. **Ir al mensaje** pide un número y se desplaza hasta él.
  - **Ilustrar** puede tomar un intervalo de mensajes como base, por ejemplo del 4 al 9, quién aparece (cualquier cantidad de personajes del chat y **Yo**, o nadie para que la escena lo decida) y qué mostrar. Deja el intervalo vacío para usar los mensajes más recientes.
  - Antes de ejecutar nada, el formulario indica junto al campo qué falta, como un recordatorio sin mensaje.
  - Cerrar un formulario conserva lo que ingresaste para ese chat hasta que lo ejecutes.
  - Mientras llega una respuesta, el botón del formulario espera hasta que termine.
  - No se pueden elegir dos personajes con el mismo nombre, porque el comando no puede distinguirlos. Lo mismo ocurre con un personaje cuyo nombre el comando interpretaría como otra persona, como uno llamado Me en **Selfie**. **Ilustrar** escribe a quienes aparecen como una lista, así que también se aplica a nombres con comas o comillas, y a **Yo** cuando un personaje tiene el nombre de tu persona. **Selfie** puede enviar una selfie como un personaje cuyo nombre tenga una coma o comillas, pero no puede agregarlo a la lista de los demás: el formulario lo indica y te pide elegirlo primero. **Ilustrar** también rechaza un nombre de más de 100 caracteres.
- **Enlazar con @** escribe `@` y abre la lista de personajes del chat, igual que al escribir `@`.

### Submenús y Más

Una fila con una flecha, como **Suplantar** o **Mensajes**, abre sus opciones en el mismo lugar. El menú permanece abierto, con una fila para volver arriba que indica dónde estás. Pulsa <kbd>Right arrow</kbd> para abrir un submenú, y <kbd>Left arrow</kbd> o <kbd>Escape</kbd> para volver. <kbd>Escape</kbd> cierra el menú desde el nivel superior.

La última fila, **Más**, abre una lista de todas las filas de comandos, con una chincheta en cada una. Todas empiezan fijadas, lo que significa que están en el nivel superior. Pulsa la chincheta de una fila (**Move … to More** (Mover … a Más)) para quitarla del nivel superior. Permanece en **Más**, y **Keep … in the menu** (Mantener … en el menú) vuelve a fijarla. Para ordenar las filas fijadas, arrastra una fila desde su asa, o enfoca el asa y pulsa <kbd>Alt</kbd> + <kbd>Up</kbd> o <kbd>Down</kbd>.

Roleplay y Conversation conservan sus propias filas fijadas. Se guardan con tus ajustes, así que todos tus dispositivos muestran el mismo menú.

Una fila solo aparece cuando el chat puede usar su comando: **Generar imagen**, **Selfie**, **Mensaje de video**, **Ilustrar** y **Clip de video** necesitan el agente Illustrator.

Usa las teclas de flecha para moverte por el menú y <kbd>Enter</kbd> para elegir. <kbd>Escape</kbd> lo cierra. En un teléfono, desliza el panel hacia abajo o toca fuera de él para cerrarlo.

## Mostrar una imagen de la galería dentro de un mensaje

Los adjuntos sirven para que el modelo los vea. Un enlace de galería te muestra una imagen a ti dentro del texto del mensaje. Los mensajes admiten la sintaxis de imágenes de Markdown, y Marinara resuelve los enlaces `card://` a archivos de la galería:

```text
![a caption](card://characters/<character-id>/gallery/<filename>.png)
```

En Roleplay, el navegador de recursos del chat puede insertar un enlace por ti. También puedes pegar uno en mensajes, saludos y diálogos de ejemplo.

Para la propia galería de un personaje, usa la forma portátil `card://self/gallery/<filename>`. Sigue funcionando después de exportar e importar el personaje. El botón **Copy image reference** (Copiar referencia de imagen) de la galería la genera. Consulta [Galerías de personajes](../characters/galleries.md#reuse-a-gallery-image-in-messages-and-greetings).

## Streaming de la respuesta

El streaming muestra la respuesta palabra por palabra en lugar de toda de una vez. Estos ajustes están en **Settings → Chatting → Responses** (Configuración → Chateando → Respuestas).

| Ajuste | Predeterminado | Qué hace |
| --- | --- | --- |
| **Enable streaming** | Activado | Muestra la respuesta a medida que se escribe. Cuando está desactivado, la respuesta completa aparece cuando el modelo termina. |
| **Streaming speed** | 50 | Control deslizante de 1 a 100. Un valor más bajo da un efecto de máquina de escribir más lento. No cambia lo rápido que escribe el modelo. |
| **Trim incomplete sentences from the response** | Desactivado | Quita una última frase sin terminar antes de guardar la respuesta. Las respuestas completas y los finales con estilo de comando se quedan como están. |

## Indicadores de escritura y progreso

Antes de que llegue la primera palabra, ves el nombre del personaje con tres puntos animados. En un chat grupal, aparece el nombre de cada personaje que responde. Mientras el servidor prepara el prompt (las instrucciones enviadas a la IA), una línea de progreso pasa por estas etiquetas. Algunos pasos solo se ejecutan cuando el chat usa esa función, así que puede que no las veas todas.

- **Preparing context...**
- **Building prompt...**
- **Scanning lorebooks...**
- **Recalling memories...**
- **Running agents...**
- **Retrieving knowledge...**
- **Generating...**

Si el estado de un personaje es ocupado o ausente, aparece un indicador de espera en lugar de los puntos. La respuesta empieza cuando el personaje está disponible.

## Ver el pensamiento del modelo

Algunos modelos devuelven un rastro de razonamiento oculto, llamado "pensamiento". Cuando una respuesta tiene uno, aparece en el mensaje un icono de cerebro (**View model thoughts**, Ver los pensamientos del modelo). Haz clic en él para leer el razonamiento.

Para que esto funcione, el modelo debe devolver su razonamiento. Algunos modelos lo envuelven en etiquetas de texto plano. Para esos, configura **Etiquetas de pensamiento** en los ajustes de generación para que Marinara pueda separar el razonamiento de la respuesta. Consulta [Parámetros de generación](../prompts/generation-parameters.md).

## Detener una respuesta

Haz clic en el botón de detener, que es el botón **Send** mientras una respuesta está en streaming. El texto que ya llegó suele conservarse. Detener a propósito nunca muestra un error.

## Reintentar sin volver a escribir

Si el último mensaje es tuyo y la IA nunca respondió, deja vacío el cuadro de entrada y haz clic en **Send** (o pulsa <kbd>Enter</kbd>). Marinara empieza una respuesta nueva y no añade ningún mensaje duplicado. En Conversation, el botón muestra una flecha circular en este estado. Si el cuadro tiene un borrador, **Send** envía el borrador en su lugar.

En Roleplay, un **Send** vacío también empieza una respuesta completamente nueva después de que la IA ya respondió. No se suma a la respuesta anterior. Para extender la respuesta anterior, usa **Seguir escribiendo** en su menú **⋯**, o `/continue`. Consulta [Acciones de mensaje](messages.md).

## Cuando aparece un error de generación

Una respuesta fallida muestra un aviso (un mensaje emergente breve) en la parte inferior de la pantalla durante unos segundos, y tu mensaje muestra una línea **Falló · Reintentar**. Haz clic en **Falló** para volver a ver el motivo o en **Reintentar** para solicitar la respuesta de nuevo. Puedes copiar el texto del aviso.

Cuando el problema es la conexión del chat (no se puede contactar con su servidor, rechazó la clave o la conexión no tiene crédito), el aviso lo explica en una frase y tiene un botón **Abrir conexión** que abre la página de esa conexión.

Marinara reformula otros errores para indicarte el siguiente paso:

| Causa | Lo que te dice el toast |
| --- | --- |
| El modelo rechaza un parámetro que no admite | Abre **Ajustes del chat → Parámetros avanzados** y desactiva **Send** para ese parámetro. |
| El modelo requiere un parámetro que está desactivado | Vuelve a activar **Send** en el mismo lugar. |
| La respuesta llegó vacía | Envía tu mensaje de nuevo. |
| Ya se está generando una respuesta | Espera, o detenla con el botón de detener. |
| No hay ninguna conexión configurada | Configura una para el chat. |

Si un error sigue ocurriendo, consulta [Solución de problemas](../TROUBLESHOOTING.md).

## Conexiones lentas y pestañas en el teléfono

Una respuesta larga puede tardar un rato. Puedes detenerla en cualquier momento. En un teléfono, el navegador puede pausar una pestaña de chat cuando cambias a otra. Si una respuesta estaba en streaming, Marinara muestra **Finishing in background...** (Terminando en segundo plano) y luego comprueba si la respuesta terminó en el servidor. Si no ha aparecido, actualiza el chat en un momento.
