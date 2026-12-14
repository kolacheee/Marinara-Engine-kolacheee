# Crear y editar personajes

Una tarjeta de personaje es el archivo que define un personaje de IA: quién es, cómo habla, qué aspecto tiene y cómo empieza un chat con él. La escribes en el Character Editor (editor de personajes). La IA lee los campos de la tarjeta cada vez que responde, así que una escritura clara y específica te da un personaje más consistente.

## Crear un personaje

1. Abre **Biblioteca** y luego **Personajes**.
2. Haz clic en **Nuevo personaje** en la parte superior. Se abre una página con un personaje nuevo sin guardar, con **New · not saved yet** (Nuevo · aún sin guardar) debajo del nombre. (La tarjeta **Nuevo personaje** de la cuadrícula también ofrece una plantilla.)
3. Escribe un **Nombre**. El nombre es obligatorio.
4. Haz clic en **Elegir avatar** para añadir una imagen. Este paso es opcional.
5. Escribe una **Descripción** (quién es el personaje) y un **Primer mensaje** (cómo empieza un chat de Roleplay). Ambos son opcionales aquí.
6. Haz clic en **Guardar** en la parte superior. No se guarda nada antes de esto.

El personaje se guarda y el Character Editor completo se abre en su lugar para todo lo demás: saludos, el lorebook, imágenes y el resto. Haz clic de nuevo en **Guardar** después de cambiar algo allí.

Si sales del personaje nuevo antes de **Guardar**, la app pregunta si quieres guardarlo. En el diseño clásico, **Nuevo personaje** abre la ventana **Crear personaje** en su lugar.

Si ya tienes un archivo de tarjeta, haz clic en **Importar** en su lugar. Consulta [Importar y exportar tarjetas de personaje](import-export.md). Para encontrar personajes que hicieron otras personas, haz clic en **Explorar en línea**. Consulta [Explorador de tarjetas](bot-browser.md).

### Empezar un chat con tu personaje

Haz clic en **Chat** en la parte superior del editor. Si aún no hay chats, te pregunta qué modo de chat quieres iniciar: **Conversation**, **Roleplay** o **Game**. Una vez que el personaje tiene chats, **Chat** muestra los recientes, con un chat nuevo debajo.

Si la parte superior dice **Cambios sin guardar**, **Chat** guarda primero la tarjeta para que el chat use tus cambios. Si el guardado falla, permaneces en la tarjeta con el error y no se abre ningún chat.

También puedes elegir el personaje cuando empieces un chat. Consulta [Modo Roleplay: primeros pasos](../roleplay/getting-started.md) o [Conversation Mode: primeros pasos](../conversation/getting-started.md).

## El Character Editor de un vistazo

El Character Editor se abre como una página en su propia pestaña. La ruta de la parte superior dice **Biblioteca › Personajes ›** y el nombre del personaje; haz clic en **Personajes** para volver a tu biblioteca.

La parte superior de la página contiene las partes que más usas:

- **Chat**. Consulta [Empezar un chat con tu personaje](#start-a-chat-with-your-character).
- **Guardar**. Muestra **Guardado** cuando no hay nada que guardar, y **Cambios sin guardar** con un botón **Guardar** después de que cambias algo. Mientras trabaja, muestra **Subiendo…** (se está subiendo un avatar), **Generando embeddings…** (se está añadiendo un lorebook a la tarjeta) o **Guardando…**. <kbd>Ctrl</kbd>+<kbd>S</kbd> (<kbd>Cmd</kbd>+<kbd>S</kbd> en una Mac) también guarda. **Guardar** conserva el número de versión de la tarjeta.
- **Guardar versión**. La flecha junto a **Guardar** abre un menú breve con **Guardar** y **Guardar versión**. **Guardar versión** muestra el siguiente número, como `Save version (v1.0 → v1.1)`. Guarda tus cambios y sube el número de versión un paso, incluso cuando no ha cambiado nada más. <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> (<kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>S</kbd> en una Mac) hace lo mismo. La flecha aparece mientras el interruptor **Historial de versiones** está activado.
- El menú **⋯** (**Más acciones**), que contiene:
  - **Añadir a favoritos** (o **Quitar de favoritos**). Funciona como la estrella de una tarjeta de la Biblioteca: se guarda de inmediato, no cuenta como un cambio sin guardar y no cambia la versión de la tarjeta.
  - **Ask Professor Mari** (Pregúntale a Professor Mari), para preguntarle a Professor Mari sobre esta tarjeta.
  - **Export character** (Exportar personaje). Consulta [Importar y exportar tarjetas de personaje](import-export.md).
  - **Actualizar desde un archivo de tarjeta…**. Consulta [Actualizar un personaje que ya tienes](import-export.md#update-a-character-you-already-have).
  - **Mover a Personas**, que guarda esta misma tarjeta entre tus personas. Consulta [Mover una tarjeta entre Personajes y Personas](personas.md#move-a-card-between-characters-and-personas).
  - **Import character as persona** (Importar personaje como persona), que copia esta tarjeta en una nueva persona de usuario. Consulta [Personas](personas.md).
  - **Duplicar**, que crea una copia con los sprites del personaje y la abre.
  - **Delete character** (Eliminar personaje).

A la izquierda están el avatar (**Agregar una imagen** y **Subir**), un campo de título o comentario para una etiqueta corta como `Modern AU version`, una línea con el creador y la versión, las etiquetas y **Pregúntale a Professor Mari**. A su lado aparece una sugerencia para el campo en el que trabajas, que cambia según el campo: por ejemplo, **Ayúdame a rellenar esto** cuando está vacío, o **Ajustar esto** cuando es largo.

Debajo, **En esta tarjeta** enumera las partes que usa la tarjeta: siempre **Tarjeta** (con **Descripción** y **Diálogo y saludos iniciales**), **Lorebook del personaje** y **Detalles**, además de cualquier otra parte que contenga algo, como **Imágenes**. Haz clic en una para saltar a ella. Las partes que la tarjeta deja vacías tienen un **+**, en este orden: **Configuración del jugador**, **Imágenes**, **Colores**, **Voz**, **Perfil de Conversation**, **Estadísticas de Roleplay**, **Game Mode** y **Avanzado**. Haz clic en una para añadirla a la página.

Mientras escribes una etiqueta en **+ etiqueta**, debajo aparecen las etiquetas coincidentes que tu biblioteca ya usa: haz clic en una (o pulsa <kbd>↓</kbd> y <kbd>Enter</kbd>) para añadirla con esa misma escritura. Una etiqueta escrita con mayúsculas o minúsculas distintas de una existente adopta la escritura de la existente.

En una tableta o una ventana estrecha, la imagen es pequeña y está junto al comentario, la línea del creador y las etiquetas, con **Recortar**, **Generar** y **Reemplazar** debajo. En un teléfono, **Recortar**, **Generar** y **Reemplazar** son pequeños botones con iconos debajo de la imagen (pasa el cursor o mantén pulsado uno para ver su nombre); también están en el menú **⋯** de la esquina superior derecha como **Recortar imagen**, **Generar imagen** y **Reemplazar imagen**. Las partes de la tarjeta forman una fila de botones por la que puedes desplazarte horizontalmente, y las partes **+** forman otra, de modo que el primer campo queda cerca de la parte superior de la pantalla.

### El Inspector en una ventana muy ancha

En una ventana muy ancha (a partir de unos 2560 píxeles, con la barra lateral derecha abierta), los campos de la tarjeta mantienen un ancho cómodo para leer y aparece un **Inspector** a su lado. Tiene cuatro pestañas:

- **Vista previa** muestra cómo se lee la tarjeta: el primer mensaje como mensaje de chat, con `{{char}}` y `{{user}}` sustituidos para tu persona activa (las flechas recorren los saludos alternativos), seguido de **Descripción**, **Personalidad**, **Escenario** y **Apariencia**. **Chats con este personaje** enumera tus últimos chats con él; **Abrir al lado** abre uno en [vista dividida](../home/tabs-and-drafts.md#split-view-two-pages-at-once) junto al editor.
- **Tokens** enumera cada campo de prompt con sus tokens estimados, la misma estimación que aparece debajo de cada campo, y un total. Un chat empieza con un saludo, así que el total cuenta solo el más largo.
- **Versiones** es el historial de versiones de la tarjeta, la misma lista que aparece en **Detalles**.
- **Lorebooks** enumera los lorebooks vinculados a la tarjeta, con **Abrir** y **Abrir al lado**, y cuántas entradas tiene el lorebook incrustado. **Gestionar lorebooks** salta a la parte **Lorebook** de la tarjeta.

El Inspector muestra lo que has escrito, esté guardado o no. **Ocultar panel** lo cierra y el editor queda centrado con el ancho que usan los demás editores; **Mostrar panel** lo vuelve a abrir. Marinara recuerda la elección tanto para el editor de personajes como para el de personas. En ventanas más pequeñas y en cada lado de una vista dividida, no hay Inspector y el editor se ve como siempre.

Nada se guarda por sí solo. Si sales del editor con cambios sin guardar, Marinara pregunta primero: **Guardar**, **No guardar** o **Seguir editando**. Si la página se recarga antes de que guardes, el editor te ofrece recuperar los cambios sin guardar con **Restaurar** o **Descartar**.

Partes que tienen su propia guía:

| Parte                              | Guía                                                                                                             |
| --------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| **Configuración del jugador**                  | [Configuración del jugador](interactive-onboarding.md)                                                                         |
| **Perfil de Conversation**          | [Perfiles de Conversation Mode](../conversation/profiles.md)                                                         |
| **Lorebook del personaje** | [Vincular lorebooks a personajes](../lorebooks/linking-to-characters.md) |
| **Imágenes**                        | [Sprites de personaje](sprites.md) y [Galerías de personajes y personas](galleries.md). Consulta [Imágenes](#images) más abajo. |
| **Colores** y **Estadísticas de Roleplay** | [Colores del personaje y Estadísticas de Roleplay](colors-and-stats.md)                                                        |

Las secciones de abajo cubren **Detalles**, **Tarjeta**, **Imágenes**, **Voz** y **Avanzado**, además de los avatares y el historial de versiones.

## Imágenes

**Imágenes** reúne los ajustes del aspecto del personaje en las imágenes. Los botones de la parte superior saltan a cada sección:

- **Hoja de personaje**: una imagen de referencia del personaje. Haz clic en **Gestionar** para crear, subir o elegir una, y activa **Usar como imagen de referencia** para darle prioridad sobre el avatar al generar imágenes. Consulta [Hoja de personaje](sprites.md#character-sheet).
- **Selfie instructions** (Instrucciones para selfies): indicaciones opcionales para las selfies de Conversation de este personaje, como el estilo de cámara o las expresiones. Noodle y Slurp también pueden usarlas si lo activas en sus ajustes. Consulta [Selfies](../conversation/selfies.md).
- **Sprites**: expresiones, sprites de cuerpo completo y clips para llamadas. Consulta [Sprites de personaje](sprites.md).
- **Gallery** (Galería): imágenes y videos guardados con el personaje. Consulta [Galerías de personajes y personas](galleries.md).

**Imágenes** de una persona tiene las mismas secciones, excepto **Instrucciones para selfies**.

## Detalles

**Detalles** contiene los detalles de identidad y organización. Te ayudan a ordenar, compartir y hacer seguimiento de una tarjeta. La mayoría no se envían a la IA.

- **Character ID**. Solo lectura. Aparece después de guardar la tarjeta. Haz clic en **Copy** (Copiar) para copiarlo.
- **Name**. El nombre mostrado. Es `{{char}}` en los prompts (las instrucciones enviadas a la IA), un marcador de posición que Marinara reemplaza por el nombre del personaje.
- **Other names** (Otros nombres). Apodos, nombres completos o títulos por los que también se conoce al personaje, como `Clark Kent, Kal-El, Mr. Kent`. Escribe varios separados por comas y pulsa <kbd>Enter</kbd> o haz clic en **Add** (Añadir). Los chats de Roleplay pueden mostrarlos con el color del nombre, y Character Tracker vincula a la tarjeta un personaje al que sigue bajo uno de estos nombres. Consulta [Colores del personaje](colors-and-stats.md#the-three-colors).
- **Creator**. Quién creó la tarjeta, para dar crédito cuando la compartes.
- **Versión**. El número de versión de la tarjeta, como `1.0`, que se incluye en las tarjetas exportadas (Chub lo muestra). Una tarjeta nueva empieza en `1.0`. Puedes escribir un número en cualquier momento. Con el interruptor **Historial de versiones** activado, el número sube un paso (1.0 → 1.1) solo cuando usas **Guardar versión** en la parte superior del editor. **Guardar** conserva el número. Nada más lo cambia: ni crear la tarjeta o poner su primera imagen, ni los cambios guardados desde el editor de tarjetas de un chat, ni los agentes, Professor Mari, las importaciones o las exportaciones. El historial de versiones conserva las versiones anteriores solo mientras este interruptor está activado. Con el interruptor desactivado, el número se queda como está y **Guardar versión** se oculta.
- **Talkativeness**. Un control deslizante del 0 al 100 por ciento. Define con qué frecuencia habla este personaje en los chats grupales. El valor predeterminado es 50 por ciento.
- **Tags**. Escribe etiquetas en el campo de añadir etiqueta y pulsa <kbd>Enter</kbd> o haz clic en **Add** (Añadir). Separa varias etiquetas con comas. El campo sugiere etiquetas que tu biblioteca ya usa, primero las más usadas. Quita una etiqueta con su X, o quítalas todas con **Quitar todas**.
- **Notas del creador**. Notas privadas que nunca se envían a la IA.

**Dividir la descripción en campos** es un botón debajo de **Versión**. Mueve el texto etiquetado (personalidad, apariencia, historia, escenario, reglas, diálogo de ejemplo) de **Descripción** a sus propios campos. Primero ves un resumen breve, y al aplicarlo la tarjeta se guarda, con la tarjeta sin dividir conservada en el historial de versiones. El botón está desactivado mientras **Descripción** está vacío.

El panel **Historial de versiones** también está aquí. Consulta [Historial de versiones](#version-history).

## Tarjeta

**Tarjeta** es el espacio principal de escritura. **Descripción** y **Diálogo y saludos iniciales** se muestran siempre. Los demás campos empiezan como botones **+** en una fila al final de la sección **Tarjeta**, debajo del último campo: **+ Resumen**, **+ Personalidad**, **+ Trasfondo**, **+ Apariencia**, **+ Vestuario**, **+ Escenario**, **+ Resumen público** y **+ Diálogo de ejemplo**. Un campo que ya contiene texto se muestra como campo. Haz clic en uno para añadir el campo. Cada campo muestra una estimación del número de tokens.

| Campo | Qué escribir | Se envía a la IA |
| ------------------ | ---------------------------------------------------------------- | ----------------------------------------- |
| **Summary** | Una descripción general breve para tu biblioteca y la vista previa de la tarjeta. | No |
| **Description** | La identidad y el rol generales del personaje. | En cada prompt |
| **Personality** | Temperamento, hábitos de habla, patrones de comportamiento. | Sí |
| **Backstory** | Historia, origen, relaciones importantes. | Sí |
| **Appearance** | Aspecto, ropa, detalles visuales. También sirve de base para un prompt de avatar de IA. | Sí |
| **Scenario** | El entorno predeterminado para los nuevos chats con este personaje. | Sí |
| **Resumen público** | La tarjeta sin sus partes privadas.                                | Solo donde lo pide una macro o un ajuste |

**Resumen público** es lo que el resto del elenco podría ver o saber del personaje: apariencia, maneras, papel, reputación y relaciones que no sean secretas. Deja fuera los secretos, los pensamientos íntimos, la historia privada y las instrucciones sobre cómo interpretar al personaje. Nunca se envía como parte de la tarjeta de este personaje. Un prompt lo lee solo donde colocas la macro `{{publicFace}}`, o `{{personaPublicFace}}` para tu persona. Consulta [Macros de prompt](../prompts/macros.md#identity-character-and-persona-macros). En un chat grupal de Roleplay en modo Individual, **Resúmenes públicos de los demás** lo envía a los turnos de los otros personajes. Consulta [Más ajustes de Individual](../chats/group-chats.md#more-individual-settings). Un agente cuya fuente **Personajes** o **Persona** esté en **Resumen público** lo lee en lugar de la tarjeta. Consulta [Otros ajustes](../agents/custom-agents.md#other-settings). Con **Enviar resúmenes públicos** activado, Impersonate en Roleplay lo lee en lugar de la tarjeta. Consulta [Los ajustes de Impersonate](../chats/guided-and-impersonate.md#the-impersonate-settings).

**Apariencia** tiene dos pestañas, **Prosa** (Prosa) e **Etiquetas de imagen** (Etiquetas de imagen). **Prosa** es el texto de apariencia en sí. **Etiquetas de imagen** contiene etiquetas breves para los prompts de imagen, como una palabra de activación de LoRA (una palabra clave que activa un estilo de imagen personalizado). Al escribir etiquetas se marca **Usar para los prompts de imagen** (Usar para los prompts de imagen), y un punto en la pestaña indica que están en uso. Mientras esté marcado y haya etiquetas, los prompts de imagen usan esas etiquetas tal como están escritas, con la prosa como contexto. Desmárcalo para conservar las etiquetas sin usarlas: los prompts de imagen vuelven a usar **Prosa**. El prompt de avatar con IA también parte de las etiquetas. El narrador siempre ve el texto de **Prosa**. **Imágenes** enlaza aquí con **Ir a Apariencia** (Ir a Apariencia). La pestaña tiene su propia varita. Consulta [Etiquetas de imagen con la varita](#image-tags-from-the-wand).

Debajo de las etiquetas, **Etiquetas negativas** enumera lo que nunca debe aparecer al dibujar al personaje, como `bangs` para un personaje de cabello largo al que siempre le añaden flequillo. Comparten **Usar para los prompts de imagen**: escribirlas también lo marca. Si las etiquetas de arriba están vacías, los prompts de imagen siguen usando **Prosa**, más las etiquetas negativas. Su destino depende de la imagen:

- **NovelAI con sus prompts por personaje**: al prompt negativo de este personaje, para que los demás conserven su flequillo.
- **Solo este personaje en la imagen** (una ilustración, una selfie, un avatar, un retrato del tracker): al prompt negativo de la imagen.
- **Varios personajes en otro modelo de imágenes**: se omiten del prompt negativo compartido, que afectaría a todos. Illustrator sigue excluyendo esos rasgos de la imagen.

Para Illustrator, siguen **Adjuntar la apariencia de la tarjeta**. Consulta [Illustrator](../media/illustrator-agent.md).

La sección **Diálogo y saludos iniciales** define cómo se abre un chat y cómo suena el personaje:

- **Primer mensaje**. El mensaje de apertura de un nuevo chat de Roleplay. Los chats de Conversation y de Game no empiezan con un saludo.
- **Saludos alternativos**. Mensajes de apertura adicionales. En un chat nuevo de Roleplay se convierten en otras versiones (swipes) del primer mensaje, para que puedas cambiar a la que quieras. Usa los controles de subir y bajar para reordenarlos y la X para quitar uno. El primer mensaje es el saludo #1, así que el primer alternativo es el saludo #2. Un saludo alternativo vacío se descarta al guardar.
- **Saludos solo para grupos**. Solo se muestran cuando una tarjeta los tiene (las tarjetas V3 pueden tenerlos). Quien creó la tarjeta los escribió para chats grupales. Puedes editarlos o quitarlos, y se conservan en la tarjeta y sus exportaciones, pero los chats nuevos de Marinara empiezan con el primer mensaje o un saludo alternativo.
- **Diálogo de ejemplo**. Intercambios de muestra que enseñan la voz del personaje. Usa `<START>` para separar intercambios y `{{user}}` y `{{char}}` como marcadores de posición.

```text
<START>
{{user}}: Hello!
{{char}}: *waves excitedly* Hey there!
```

Los saludos y los mensajes de ejemplo pueden mostrar imágenes de la Gallery del personaje. Consulta [Reutilizar una imagen de galería en mensajes y saludos](galleries.md#reuse-a-gallery-image-in-messages-and-greetings). Cuando los saludos muestran imágenes de otros sitios web, **Save images locally** (Guardar imágenes localmente) conserva una copia en la Gallery. Consulta [Guardar imágenes web de los saludos](galleries.md#save-web-images-from-greetings).

### Escribir un campo de la tarjeta con la varita

**Resumen**, **Descripción**, **Personalidad**, **Trasfondo**, **Apariencia** (ambas pestañas), **Escenario**, **Resumen público**, **Diálogo de ejemplo**, **Primer mensaje** y cada **Saludo alternativo** tienen encima del campo un botón de varita que solo muestra el icono. Su descripción emergente indica el campo que escribe.

Antes de empezar: configura una conexión de texto que funcione. Consulta [Conectarse a un proveedor de IA](../connections/connecting-to-a-provider.md).

1. Escribe en el campo las ideas que quieras conservar, como `smart, scientist, handsome`, o déjalo vacío.
2. Completa los demás campos de la tarjeta que quieras que la IA use como referencia. No necesitas guardar primero.
3. Haz clic en la varita del campo. Marinara pide entre 100 y 300 palabras para ese campo (entre 40 y 150 para **Personalidad**, que es un resumen conciso), usando tu texto como detalles de partida. La descripción emergente de la varita muestra el rango. Diálogo de ejemplo pide intercambios de ejemplo. **Primer mensaje** y cada **Saludo alternativo** piden un mensaje de apertura que deja tu respuesta en tus manos. **Resumen público** no tiene un rango de palabras: su varita reescribe el resto de la tarjeta sin las partes privadas, así que la longitud depende de tu tarjeta. En **Etiquetas de imagen** de **Apariencia**, la varita convierte la apariencia en una línea de etiquetas. Consulta [Etiquetas de imagen con la varita](#image-tags-from-the-wand).
4. Edita el resultado y luego haz clic en **Save**.

La varita usa tu conexión de texto predeterminada para agentes o, si no hay ninguna, tu conexión de texto predeterminada. Una conexión de respaldo de agentes configurada sigue aplicándose.

La varita solo reemplaza el campo elegido en tu borrador sin guardar. Si la generación falla, tu texto se queda. Si editas ese campo mientras esperas, o cambias a otra tarjeta, un resultado tardío no sobrescribe tu trabajo. No necesitas Professor Mari para usar la varita.

#### Etiquetas de imagen con la varita

La varita de **Etiquetas de imagen** en **Apariencia** escribe etiquetas a partir de la apariencia de la tarjeta, sobre todo **Apariencia**. Activa **Usar para los prompts de imagen**.

- Las etiquetas existentes que la apariencia no explica, como activadores LoRA, quedan intactas al principio.
- Siguen las nuevas: `1girl`, `1boy` o `1other`, luego rasgos permanentes de cuerpo, pelo, ojos, piel, cara y marcas. Sin etiquetas conservadas, empieza por `1girl`, `1boy` o `1other`.
- Las nuevas están en inglés, minúsculas y separadas por comas, al estilo de Danbooru (sitio de imágenes anime cuyas etiquetas aprendieron muchos modelos).
- Usan solo rasgos de la tarjeta. Omiten ropa, expresiones, poses y lugares porque cambian entre escenas.

Las genera el modelo, no una lista real de etiquetas de Danbooru; alguna puede usar una forma desconocida para tu modelo de imágenes. Revísalas y edítalas antes de guardar.

## Añadir un avatar

Un avatar es la imagen que se muestra para el personaje en el chat y en tu biblioteca.

### Subir una imagen

1. Haz clic en **Subir** en la casilla de la imagen de la parte superior izquierda del editor.
2. Elige un archivo de imagen. La nueva imagen aparece de inmediato.

Una vez que un personaje tiene un avatar, aparece una herramienta de recorte de avatar en **Detalles**. Úsala para mover o ampliar la imagen dentro de su círculo, o para quitar el avatar.

### Generar un avatar con IA

Antes de empezar: añade una conexión de generación de imágenes. El botón de avatar con IA solo aparece cuando tienes una. Consulta [Conectarse a un proveedor de IA](../connections/connecting-to-a-provider.md).

1. Pasa el cursor sobre la casilla del avatar y haz clic en el botón de varita. Se abre la ventana **Generate Character Avatar** (Generar avatar de personaje).
2. Elige una **Image Generation Connection** (Conexión de generación de imágenes).
3. Revisa o edita el **Avatar Prompt** (Prompt del avatar). Parte de las **Image tags** de **Appearance** cuando **Use for image prompts** está marcado y hay etiquetas. Si no, usa **Appearance**, luego **Description** y luego **Personality**, el primero que tenga texto.
4. Si la tarjeta ya tiene un avatar, puedes marcar **Use current avatar as a reference** (Usar el avatar actual como referencia).
5. Haz clic en **Generate** (Generar). Para volver a intentarlo, haz clic en **Regenerate** (Regenerar).
6. Haz clic en **Use Avatar** (Usar avatar) cuando te guste el resultado.

El tamaño de la imagen viene del lienzo **Retratos** en **Biblioteca → Configuraciones de chat → Ajustes de imagen → Lienzos**. De forma predeterminada es 1024 por 1024. Si **Revisar los prompts antes de enviarlos** está activado, aparece un paso de revisión del prompt antes de cada solicitud.

## Voz

**Voz** define cómo suena el personaje cuando Text to Speech (texto a voz) lo lee en voz alta.

- **Voice**. La voz de este personaje. Un cambio se guarda de inmediato, sin **Save**. Es el mismo ajuste que la fila de este personaje en los ajustes de la tarea **Voice** de **Connections** (Conexiones). Deja el campo vacío para usar la voz predeterminada. Si una tarjeta con un nombre coincidente tiene una voz, como el original de una copia AU, el campo vacío muestra el nombre de esa voz, porque esta tarjeta también la usa.
- **Preview** (Probar). Reproduce una frase corta con esa voz. La frase dice el nombre del personaje, o el **Phonetic name** cuando hay uno definido.
- **Phonetic name**. Una escritura opcional que se usa solo para corregir la pronunciación. Forma parte de la tarjeta, así que haz clic en **Save** para conservarlo.

Si Text to Speech está desactivado, o todos los personajes comparten una sola voz, una nota breve reemplaza el campo **Voice**. Con una sola voz compartida, la nota ofrece **Use a voice per character** (Usar una voz por personaje). **Open Text to Speech settings** (Abrir los ajustes de Text to Speech) abre los ajustes de la tarea **Voice** de **Connections**. Consulta [Configuración de Text to Speech (TTS)](../media/tts-setup.md).

## Avanzado

**Avanzado** contiene controles de prompt. Déjalos vacíos para un personaje normal. Se aplican en los modos Conversation, Roleplay y Game. En Conversation y Game, el preset (ajuste guardado) solo aporta el prompt del modo (su prompt de Conversation o Game). No desactiva las Post-History Instructions ni el Depth Prompt del personaje.

- **Prompt del sistema**. Instrucciones específicas del personaje que se añaden a través del bloque de personaje del preset activo, el contexto de personaje de Conversation o la tarjeta de personaje de Game. No reemplaza el prompt de sistema principal del chat, salvo como en SillyTavern: en un chat de Roleplay con un personaje, un Prompt del sistema que contiene `{{original}}` reemplaza el **Main Prompt** del preset, y `{{original}}` representa el texto del Prompt principal.
- **Post-History Instructions**. Texto colocado después del historial del chat, justo antes de que la IA escriba, como "Stay in character".
- **Prompt de profundidad**. Texto inyectado en el historial del chat. **Profundidad** es cuántos mensajes hacia atrás: 0 es justo después del último mensaje. El valor predeterminado es 4. **Rol** es **Sistema**, **Usuario** o **Asistente**. El valor predeterminado es Sistema. Con **Posprocesamiento de mensajes** en **Merge same-role messages** (Aplicar, el valor predeterminado), un prompt de profundidad de Sistema se envía dentro del mensaje tras el que se ubica, tuyo o de la IA; consulta [Ver el prompt](../chats/peek-prompt.md).

La sección **Scripts regex** contiene scripts de buscar y reemplazar para este único personaje. Consulta [Scripts de regex](../extending/regex-scripts.md).

## Usar un campo alternativo en chats seleccionados

Un campo alternativo da al mismo personaje otra descripción, apariencia, historia u otro detalle en los chats que elijas, mientras todos los demás conservan el original. Cada uno de los ocho campos de la tarjeta tiene **Añadir campo alternativo** debajo. Un campo que aún no hayas añadido no tiene esa opción: primero haz clic en su botón **+** al final de la sección **Tarjeta** (por ejemplo, **+ Trasfondo**).

1. Haz clic en **Añadir campo alternativo** debajo del campo que quieras variar. Marinara copia el texto del campo en una nueva alternativa.
2. Opcional: haz clic en su título, como **Alternativa 1 de Trasfondo**, y escribe un nombre como `Young`. Los nombres admiten hasta 60 caracteres. Deja el nombre vacío para conservar el título numerado.
3. Edita la alternativa. Tiene su propia varita, que usa el texto de la alternativa como detalles de partida y no cambia el campo original.
4. Abre **Active in 0 chats** (Activo en 0 chats) y marca los chats que deben usarla. Solo aparecen los chats que incluyen a este personaje.
5. Haz clic en **Save**.

También puedes elegir desde dentro de un chat. Abre **Ajustes del chat** y despliega **Alternativas de campos de la tarjeta**. Muestra la persona del chat y cada personaje del chat que tenga alternativas, con un menú por campo. Elige **Original** o una alternativa por su nombre. La tarjeta se guarda de inmediato, y la elección se aplica desde la siguiente respuesta. La sección está oculta cuando nada en el chat tiene alternativas.

Reglas:

- Un chat solo puede usar una alternativa por campo. Marcar un chat en otra alternativa, o elegir otra en Ajustes del chat, lo traslada allí.
- Sin chats marcados, la alternativa queda inactiva para más adelante.
- Una alternativa vacía borra ese campo en sus chats.
- Una alternativa de **Apariencia** tiene sus propias pestañas **Prosa** e **Etiquetas de imagen**, con sus propias **Etiquetas negativas**. En sus chats, sus etiquetas y etiquetas negativas reemplazan las de la tarjeta. Con las etiquetas vacías o desmarcadas, los prompts de imagen usan la prosa de la alternativa, nunca las etiquetas de la tarjeta. Una alternativa nueva también copia las etiquetas de la tarjeta. Su pestaña **Etiquetas de imagen** tiene una varita que lee la prosa y las etiquetas de la alternativa.
- Las sustituciones de escenario y de apariencia para imágenes específicas del chat siguen teniendo prioridad.
- Las alternativas de **Summary** siguen siendo metadatos y no se envían a la IA.
- Si el personaje sale de un chat, su asignación se pausa y se reanuda cuando vuelves a añadir al personaje.
- La exportación, la importación y la duplicación de tarjetas, y la conversión entre personajes y personas, conservan el texto alternativo, pero borran las marcas de chats. Las copias de seguridad del perfil completo conservan las marcas.

Para quitar una alternativa, haz clic en su botón de papelera, confirma con **Delete** (Eliminar) y luego haz clic en **Save**. Sus chats vuelven al campo original. Eliminar una alternativa nunca elimina el campo original.

## Vestir a un personaje con el vestuario

El **Vestuario** está justo debajo de **Apariencia**, en la pestaña **Tarjeta**. Guarda aspectos que un chat puede usar sin copiar toda la Apariencia:

- Un **atuendo** se añade a Apariencia. En los chats que lo usan, la IA lee Apariencia seguida de `Outfit (name): …`.
- Una **transformación** reemplaza Apariencia, como una forma de hombre lobo, un aumento de poder o un disfraz. La IA lee `Form (name): …` en lugar de Apariencia, y también se quita el atuendo predeterminado. Aun así, se puede llevar encima un atuendo elegido en el chat.

Un elemento sin prosa también cuenta. La IA lee su descripción en su lugar o, si no tiene, sus etiquetas de imagen marcadas, como `Outfit (Pyjamas): striped flannel pyjamas`, o `Current outfit: name` si no tiene nada de eso. Una transformación sin prosa no reemplaza Apariencia: se conservan la Apariencia de la tarjeta y el atuendo predeterminado, con la línea de la transformación después. Un aspecto que solo tiene un nombre y una carpeta de sprites no se pierde.

Nada cambia hasta que un chat elige uno, así que el juego normal sigue igual. La única excepción es un **atuendo predeterminado**, que se explica más abajo.

1. Haz clic en **Añadir atuendo** o **Añadir transformación**.
2. Opcional: haz clic en su título, como **Atuendo 1**, y escribe un nombre como `Pyjamas`. Los nombres admiten hasta 60 caracteres.
3. Opcional: escribe una **Descripción** de una línea, como `white terry bathrobe`, de hasta 120 caracteres. Se muestra debajo del menú del elemento en **Ajustes del chat › Vestuario**, y Character Tracker la lee para elegir el elemento. La historia la ve en el breve recordatorio `<current_wardrobe>` mientras se lleva puesto el elemento, o cuando una etiqueta de palabra clave lo menciona (consulta **Etiquetas de palabras clave** más abajo).
4. Escribe su aspecto en la pestaña **Prosa**, o esboza unas palabras y deja que la varita lo termine (consulta **Completar un elemento con la varita** más abajo). Puedes cambiar entre **Atuendo** y **Transformación** en cualquier momento; el **?** junto al interruptor explica ambas opciones.
5. Opcional: abre **Etiquetas de imagen** y añade etiquetas y **Etiquetas negativas** para los prompts de imagen, como en Apariencia.
6. Opcional: elige una carpeta de sprites en **Sprites**, como una carpeta `Pyjamas`. El menú enumera carpetas de expresiones y de cuerpo completo; una carpeta de caras y otra de cuerpo completo con el mismo nombre aparecen como una sola opción, y una carpeta con un solo tipo lo indica, como `Beach (full-body only)`. Crea carpetas en la pestaña **Imágenes**, en **Sprites**.
7. Opcional: abre **Imágenes** y haz clic en **Añadir imagen** para añadir hasta cuatro imágenes del aspecto, cada una con una leyenda, o en **Generar con IA** para dibujar una (consulta **Generar una imagen de un elemento** más abajo).
8. Opcional: en **Etiquetas**, escribe etiquetas como `date, sportswear` y pulsa Enter o haz clic en **Añadir**. La lista debajo del campo sugiere etiquetas de otros elementos de la tarjeta. Haz clic en una etiqueta para convertirla en **palabra clave**: se ilumina y muestra una llave. Consulta **Etiquetas de palabras clave** más abajo.
9. Opcional, solo para atuendos: haz clic en la estrella junto al botón de eliminar para convertirlo en el **atuendo predeterminado** de la tarjeta. Solo un atuendo puede ser el predeterminado; marcar otro con la estrella lo cambia.
10. Haz clic en **Guardar**.

Para copiar un vestuario a otra tarjeta, abre el menú **⋯** junto al encabezado **Vestuario**. **Exportar JSON** guarda los atuendos y transformaciones de esta tarjeta como un archivo JSON (**Exportar JSON con N imágenes** también incluye sus imágenes). **Importar archivo JSON…** lee un archivo de vestuario de Marinara o Slurp, y **Pegar JSON…** acepta el JSON que pegues. En ambos casos, se abre una lista en la propia sección Vestuario para que elijas qué elementos agregar. Después, haz clic en **Guardar**.

**Completar un elemento con la varita**: la varita al final de la fila de **Prosa** y **Etiquetas de imagen** de un elemento abierto reescribe ese elemento; nunca crea uno nuevo. Crea un elemento, esboza algunos detalles, como el nombre `outfit a for beach` y una línea de prosa, y haz clic en la varita. En **Prosa**, escribe el nombre, la **Descripción** y la prosa a partir de lo que ya tiene el elemento, con la **Descripción** y la **Apariencia** de la tarjeta como referencia. Un atuendo recibe solo lo que se lleva puesto y encima; una transformación recibe todo el aspecto cambiado. Un nombre que ya parece definitivo, como `Beach bikini set`, se conserva; uno provisional se reemplaza. En **Etiquetas de imagen**, escribe las etiquetas del elemento: etiquetas de ropa para un atuendo, ya que las de la tarjeta ya cubren el cuerpo, y todo el aspecto para una transformación, cuyas etiquetas reemplazan las de la tarjeta. Las etiquetas existentes que el texto del elemento no explica, como un activador de LoRA, se conservan al principio, y las **Etiquetas negativas** no se tocan. Usa la misma conexión que la varita de la tarjeta (consulta [Escribir un campo de la tarjeta con la varita](#write-a-card-field-with-the-wand)) y cambia solo tu borrador sin guardar. Si editas esos campos mientras se ejecuta o cambias de tarjeta, el resultado tardío no sobrescribe tu trabajo.

**Generar una imagen de un elemento**: en **Imágenes** de un elemento, haz clic en **Generar con IA**. Se abre el generador del avatar, con un encuadre de pies a cabeza para mostrar todo el atuendo. Su prompt se rellena como lo enviaría un chat que usara solo ese elemento: **Apariencia** seguida del atuendo, o solo la transformación, como etiquetas de imagen cuando la tarjeta las usa, con sus etiquetas negativas. Se ofrece el avatar de la tarjeta como referencia del parecido. Haz clic en **Add to Pictures** (Añadir a Imágenes) para añadir el resultado a las imágenes del elemento, donde puedes ponerle una leyenda o marcar **Avatar mientras se usa**.

**El atuendo predeterminado** es lo que lleva el personaje en un chat que no elige ningún atuendo, como su ropa habitual. Funciona como un atuendo elegido: la IA lo lee después de Apariencia, y se aplican sus etiquetas de imagen, carpeta de sprites e imágenes de referencia. Sin embargo, no recibe un recordatorio: un atuendo elegido también se repite a la IA después del historial del chat para que el narrador no lo pierda de vista, pero el predeterminado no, de modo que la historia puede cambiar la ropa libremente. Elegir otro atuendo en un chat lo reemplaza; volver a elegir **Predeterminado (nombre)** lo recupera. **Ninguno** quita el atuendo por completo, incluido el predeterminado, así que el chat lee la Apariencia de la tarjeta tal como está escrita. Una transformación con prosa también quita el predeterminado mientras se usa, ya que aporta su propio aspecto, con ropa o sin ella. El menú también muestra el atuendo predeterminado por su propio nombre: elegirlo ahí lo pone como un atuendo completo, con recordatorio incluido, y se mantiene puesto bajo cualquier transformación.

Las **Etiquetas de palabras clave** hacen que se mencionen atuendos y transformaciones que el personaje tiene pero no lleva puestos cuando la historia se orienta hacia ellos. Cuando uno de los dos últimos mensajes menciona una palabra clave (como palabra completa, sin distinguir mayúsculas y minúsculas), la nota `<current_wardrobe>` enumera ese elemento con su descripción, como `Saved outfits Miyu owns that fit the scene, to use only if the story calls for a change` o `Forms Miyu can take that fit the scene, to use only if the story calls for one`. Enumera como máximo tres elementos por personaje en cada turno; si coinciden más, como varios atuendos `casual`, se van alternando. Los elementos que ya lleva puestos nunca se enumeran, y las etiquetas en sí nunca llegan a la IA.

Para elegir lo que lleva un personaje en un chat, abre **Ajustes del chat** y despliega **Vestuario**. Cada personaje y la persona que tengan elementos de vestuario reciben un menú **Atuendo**, y un menú **Forma** cuando la tarjeta tiene una transformación. Elige **Ninguno** para quitar el atuendo, u **Original** para quitar la transformación. Cuando la tarjeta tiene un atuendo predeterminado, el menú también incluye **Predeterminado (nombre)**, que es lo que se lleva en un chat hasta que eliges otra cosa, y muestra el mismo atuendo por su nombre como una elección completa. Mientras hay elegida una transformación con prosa, el menú empieza en **Ninguno**, ya que la transformación quita el predeterminado que se usa sin recordatorio. Cada menú borra solo su propia elección, de modo que la tarjeta vuelve a usarse tal como está escrita cuando se borran ambas. La elección se guarda en el chat, no en la tarjeta, y se aplica desde la siguiente respuesta.

Character Tracker puede cambiar el atuendo y la forma por ti. Activa **Cambiar atuendos y formas según la historia** en sus ajustes de **Vestuario**. Cuando una respuesta hace que un personaje se cambie de ropa o se transforme, el tracker elige el atuendo o la forma coincidente del vestuario de ese personaje, y una nota breve te indica qué cambió. También puede quitar un atuendo para usar ropa que ninguno describe (una bata después de una ducha): el personaje lleva entonces lo que el tracker escribe en su campo **Atuendo**, sin el atuendo predeterminado encima. Nombrar el atuendo predeterminado lo vuelve a poner sin recordatorio o, sobre una transformación con prosa, lo pone como una elección. Terminar una transformación devuelve la forma original. Nunca cambia la persona: para eso, activa el mismo ajuste en **Estadísticas de persona**, que cambia el atuendo y la forma de la persona de la misma manera. Una persona que también sea uno de los personajes del chat queda a cargo de Character Tracker. Un nombre que no coincide con ningún elemento mantiene la elección actual. Bloquea el campo **Atuendo** de un personaje en el tracker para conservar su atuendo, o su campo **Apariencia** para conservar su forma. El narrador ve el nuevo atuendo desde la siguiente respuesta. Un swipe o una respuesta regenerada no deshace el cambio; elige de nuevo el atuendo en **Vestuario** si quieres recuperarlo.

Cómo lo usan los prompts de imagen:

- Cuando la tarjeta usa **Etiquetas de imagen**, las etiquetas marcadas de un atuendo van después. Si no tiene etiquetas marcadas, se añade su prosa en su lugar. Sus **Etiquetas negativas** se añaden a las de la tarjeta.
- Las etiquetas marcadas y las etiquetas negativas de una transformación reemplazan las de la tarjeta. Sin ellas, los prompts de imagen usan la prosa de la transformación, nunca las etiquetas de la tarjeta. Una transformación sin prosa ni etiquetas marcadas conserva las etiquetas de la tarjeta.
- Lo que describe la escena, incluida la línea de atuendo de Character Tracker, sigue teniendo prioridad sobre el vestuario.

Cómo lo usan los sprites: mientras un chat usa un elemento con una carpeta de sprites, el chat muestra los sprites de esa carpeta y los de la carpeta del otro tipo (expresiones o cuerpo completo) con el mismo nombre desde que se pone el elemento. **Expression Engine** también elige entre ellos. Para un atuendo, una expresión que falta en la carpeta se toma de tus sprites sin carpeta o, si no, de otra carpeta. Una transformación muestra solo los sprites de su propia carpeta; solo cuando no tiene caras o sprites de cuerpo completo se toman del resto. Si se usan a la vez una transformación y un atuendo, la carpeta de la transformación tiene prioridad. Una carpeta eliminada cuenta como si no hubiera ninguna. Un avatar 2D creado a partir de sprites sigue la misma carpeta, y una configuración guardada de PNGTuber muestra la versión de cada cara de esa carpeta cuando existe.

Cómo lo usa el narrador: en un chat donde se lleva algo puesto, el prompt termina con una breve nota `<current_wardrobe>` después del historial del chat. Presenta cada transformación y atuendo en uso en una línea corta, con su descripción o, si no tiene, el principio de su prosa (como `Raven has taken the "Possessed" form: white hair, red glowing eyes, horns, dark aura.`), para los personajes y la persona, e indica que una forma cambia la apariencia del personaje y un atuendo reemplaza la ropa que se describe en ella. El aspecto completo sigue en Apariencia. Después van los elementos mencionados por las **Etiquetas de palabras clave**. Los chats que no usan nada y no coinciden con ninguna palabra clave no la reciben. Para colocar la nota en otro lugar en Roleplay, añade un marcador **Vestuario actual** a tu [preset](../prompts/presets.md) y arrástralo hasta allí; oculta el marcador para omitir la nota.

Mientras no se lleva puesto un elemento, su carpeta queda fuera de las selecciones simples de Expression Engine: un `neutral` simple muestra tu `neutral` sin carpeta, no el `neutral_white` del atuendo. El motor sigue viendo esos sprites y puede elegir uno por su nombre completo, y una expresión que solo existe en esa carpeta sigue usándose. Las carpetas que no están vinculadas a ningún elemento funcionan como antes. En **Imágenes › Sprites**, una carpeta vinculada muestra una insignia como **Atuendo · White Raven**; haz clic en ella para abrir ese elemento en el Vestuario. De vuelta en el elemento, **Mostrar White Raven en Sprites**, debajo del selector de carpetas, abre la carpeta.

Cómo lo usan las imágenes de referencia: con **Enviar referencias de avatar** activado, Illustrator, las selfies y los clips (excepto un clip que empieza desde el avatar) envían las imágenes de referencia del atuendo que se lleva puesto después del avatar o la Hoja de personaje, y la primera imagen de referencia de una transformación en uso en lugar de ellos. Una imagen con **Referencia para generar imágenes** desactivado nunca se envía (consulta más abajo). Para Illustrator, siguen **Enviar imágenes de referencia a**, de modo que su escritor de prompts también puede verlas (consulta [Illustrator](../media/illustrator-agent.md)); las selfies siempre las envían al modelo de imágenes, como el avatar. La imagen propia de cada personaje va primero; las imágenes de atuendos ocupan los espacios restantes. Un servicio de imágenes que inicia la imagen a partir de su primera referencia, como Stability AI, recibe solo la primera imagen de referencia de una transformación. Un clip cuyo primer fotograma es el avatar no envía imágenes de vestuario: empieza desde el avatar, o desde un sprite si no hay avatar. Regenerar una imagen vuelve a enviar las mismas imágenes, hasta donde las acepte la conexión con la que regeneras: una que empieza desde su primera referencia recibe solo las imágenes de transformación. Las tarjetas exportadas incluyen las imágenes. En NovelAI V5, marca **Solo el atuendo** debajo de una imagen de atuendo cuando otra persona lleva la ropa en ella: NovelAI toma entonces la ropa, no la cara de esa persona (consulta [Proveedores de imágenes](../media/image-providers.md)).

**Una imagen como avatar**: abre **Imágenes** de un atuendo o una transformación. También puedes hacer clic en la imagen redonda de la fila del elemento para abrirlas. Debajo de una imagen, marca **Avatar mientras se usa**. Para encuadrarla como un avatar, haz clic en **Ajustar recorte**. En un chat que usa el elemento, esa imagen reemplaza al avatar del personaje o de la persona. Aparece junto a los mensajes (también los anteriores), en el encabezado del chat y en los retratos del tracker. La tarjeta conserva su propio avatar: la biblioteca muestra el normal, y cada uno de los demás chats sigue sus propias elecciones de vestuario. Una transformación en uso tiene prioridad. Muestra su propia imagen marcada, o el avatar normal si no tiene ninguna, incluso cuando el atuendo que lleva debajo sí tiene una. Algunas cosas siguen teniendo prioridad. Los sprites de expresión la tienen donde reemplazan a los avatares (**Avatares de expresión**, **Usar sprites de expresión en los retratos de los trackers**). También un retrato de escena establecido en el tracker. La lista de chats y las notificaciones conservan el avatar normal.

**Avatar o referencia, por imagen**: cada imagen también tiene **Referencia para generar imágenes**, activado de forma predeterminada. Desmárcalo en una imagen que solo deba ser el avatar: así nunca se enviará para generar imágenes. Las dos opciones son independientes, de modo que un retrato limpio puede ser el avatar mientras una hoja de personaje con varias vistas sirve de referencia. Para una transformación, su primera imagen marcada como referencia es la que reemplaza al avatar o a la Hoja de personaje en la generación de imágenes.

Cómo se usan las etiquetas: identifican elementos para ti y para los agentes (no cambian el orden), y nunca se envían a la IA ni a los prompts de imagen. Un elemento contraído muestra sus etiquetas debajo del nombre. Un elemento admite hasta 20 etiquetas de hasta 40 caracteres; una etiqueta que solo difiere de una existente en mayúsculas o minúsculas se descarta. Los paquetes de agentes pueden enumerar elementos con sus etiquetas y elegir uno por etiqueta, como un atuendo etiquetado `date`, y pueden cambiar las etiquetas de un elemento sin tocar el resto de la tarjeta. **Professor Mari** también puede leerlas y escribirlas.

Los presets pueden colocar el atuendo por separado con `{{outfit}}` y `{{personaOutfit}}`. Están vacías cuando no se lleva nada puesto. Apariencia ya incluye el atuendo, así que la mayoría de los presets no necesita ninguna.

Para quitar un elemento, haz clic en su botón de papelera, confirma con **Eliminar** y luego haz clic en **Guardar**. Los chats que lo eligieron dejan de usarlo; su otra elección se conserva.

## Historial de versiones

Mientras el interruptor **Historial de versiones** está activado, cada guardado que cambia la tarjeta añade una instantánea a **Historial de versiones** en **Detalles**, tanto con **Guardar** como con **Guardar versión**. Hasta entonces, el panel dice `Previous card states will appear here after the next edit.` Un contador muestra cuántas instantáneas hay guardadas. Actualizar el personaje desde una tarjeta más reciente siempre guarda primero una instantánea, incluso con el interruptor desactivado. Consulta [Actualizar un personaje que ya tienes](import-export.md#update-a-character-you-already-have).

Para comparar una versión guardada con tu tarjeta actual:

1. Abre **Detalles**.
2. En **Version history**, haz clic en una versión guardada. Una ventana de comparación enumera los campos de la tarjeta uno al lado del otro y marca cada uno que cambió.

Para volver a una versión anterior:

1. Abre la ventana de comparación de esa versión, o haz clic en su icono de restaurar en la lista.
2. Haz clic en **Restore this version** (Restaurar esta versión) y luego confirma.

Marinara primero guarda tu tarjeta actual en el historial de versiones (a menos que ya coincida con esa versión), para que puedas volver a ella más tarde.

Otros controles del panel:

- El icono de lápiz cambia el número de versión de la tarjeta de una instantánea sin restaurarla.
- El icono de papelera elimina una instantánea. Tu tarjeta actual no cambia.
- **Reset** (Restablecer) elimina todas las instantáneas guardadas y establece la versión de la tarjeta en 1.0. Marinara te pide que lo confirmes, y no se puede deshacer. **Reset** está desactivado mientras tienes ediciones sin guardar.

## Revisar las actualizaciones de tarjeta propuestas por un agente

En un chat de Roleplay, un agente opcional puede sugerir pequeñas ediciones a los campos de la tarjeta según la escena. Se abre una ventana **Review Character Card Updates** (Revisar actualizaciones de la tarjeta de personaje) para que decidas qué conservar. Para cada edición propuesta:

- **Aprobar** la aplica y añade una entrada al historial de versiones. El número de versión se mantiene.
- **Regenerate** pide al agente que lo intente de nuevo.
- **Reject** (Rechazar) la desestima.

Si el texto cambió desde que se hizo la propuesta, la app te avisa antes de dejarte forzar la edición. Para activar o desactivar estos agentes, consulta [Agentes: ayudantes de IA para tus chats](../agents/agents-overview.md).

## Si no funcionó

- **La varita no hace nada o falla.** Comprueba que tienes una conexión de texto que funcione. Tu borrador nunca se sobrescribe si falla.
- **No hay botón de avatar con IA.** Primero añade una conexión de generación de imágenes.
- **Professor Mari no se puede eliminar.** Es un personaje integrado que Marinara restablece en cada inicio. Consulta [Professor Mari, tu asistente dentro de la app](../home/professor-mari.md).

## Guías relacionadas

- [Personas](personas.md)
- [Importar y exportar tarjetas de personaje](import-export.md)
- [Organizar tu biblioteca de personajes](library-organization.md)
