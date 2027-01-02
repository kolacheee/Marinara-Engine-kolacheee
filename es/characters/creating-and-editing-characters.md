# Crear y editar personajes

Una tarjeta de personaje es el archivo que define un personaje de IA: quién es, cómo habla, qué aspecto tiene y cómo empieza un chat con él. La escribes en el Character Editor (editor de personajes). La IA lee los campos de la tarjeta cada vez que responde, así que una escritura clara y específica te da un personaje más consistente.

<a id="create-a-character"></a>

## Crear un personaje

1. Abre **Biblioteca** y luego **Personajes**.
2. Haz clic en **Nuevo personaje** en la parte superior. Se abre una página con un personaje nuevo sin guardar, con **New · not saved yet** (Nuevo · aún sin guardar) debajo del nombre. (La tarjeta **Nuevo personaje** de la cuadrícula también ofrece una plantilla.)
3. Escribe un **Nombre**. El nombre es obligatorio.
4. Haz clic en **Elegir avatar** para añadir una imagen. Este paso es opcional.
5. Escribe una **Descripción** (quién es el personaje) y un **Primer mensaje** (cómo empieza un chat de Roleplay). Ambos son opcionales aquí.
6. Haz clic en **Guardar** en la parte superior. No se guarda nada antes de esto.

El personaje se guarda y el Character Editor completo se abre en su lugar para todo lo demás: saludos, el lorebook, imágenes y el resto. Haz clic de nuevo en **Guardar** después de cambiar algo allí.

Si sales del personaje nuevo antes de **Guardar**, la app pregunta si quieres guardarlo. En el diseño clásico, **Nuevo personaje** abre la ventana **Crear personaje** en su lugar.

Si ya tienes un archivo de tarjeta, haz clic en **Importar / Exportar** en su lugar. Consulta [Importar y exportar tarjetas de personaje](import-export.md). Para encontrar personajes que hicieron otras personas, haz clic en **Explorar en línea**. Consulta [Explorador de tarjetas](bot-browser.md).

<a id="start-a-chat-with-your-character"></a>

### Empezar un chat con tu personaje

Haz clic en **Chat** en la parte superior del editor. Si aún no hay chats, te pregunta qué modo de chat quieres iniciar: **Conversation**, **Roleplay** o **Game**. Una vez que el personaje tiene chats, **Chat** muestra los recientes, con un chat nuevo debajo.

Si la parte superior dice **Cambios sin guardar**, **Chat** guarda primero la tarjeta para que el chat use tus cambios. Si el guardado falla, permaneces en la tarjeta con el error y no se abre ningún chat.

También puedes elegir el personaje cuando empieces un chat. Consulta [Modo Roleplay: primeros pasos](../roleplay/getting-started.md) o [Conversation Mode: primeros pasos](../conversation/getting-started.md).

## El Character Editor de un vistazo

El Character Editor se abre como una página en su propia pestaña. La ruta de la parte superior dice **Biblioteca › Personajes ›** y el nombre del personaje; haz clic en **Personajes** para volver a tu biblioteca.

La parte superior de la página contiene los controles que más usas:

- **Chat**. Consulta [Empezar un chat con tu personaje](#start-a-chat-with-your-character).
- **Guardar**. Muestra **Guardado** cuando no hay nada que guardar, y **Cambios sin guardar** con un botón **Guardar** después de que cambias algo. Mientras trabaja, muestra **Subiendo…** (se está subiendo un avatar), **Generando embeddings…** (se está añadiendo un lorebook a la tarjeta) o **Guardando…**. <kbd>Ctrl</kbd>+<kbd>S</kbd> (<kbd>Cmd</kbd>+<kbd>S</kbd> en una Mac) también guarda. **Guardar** conserva el número de versión de la tarjeta.
- **Guardar versión**. La flecha junto a **Guardar** abre un menú breve con **Guardar** y **Guardar versión**. **Guardar versión** muestra el siguiente número, como `Save version (v1.0 → v1.1)`. Guarda tus cambios y sube el número de versión un paso, incluso cuando no ha cambiado nada más. <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> (<kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>S</kbd> en una Mac) hace lo mismo. La flecha aparece mientras el interruptor **Historial de versiones** está activado.
- El menú **⋯** (**Más acciones**), que contiene:
  - **Añadir a favoritos** (o **Quitar de favoritos**). Funciona como la estrella de una tarjeta de la Biblioteca: se guarda de inmediato, no cuenta como un cambio sin guardar y no cambia la versión de la tarjeta.
  - **Ask Professor Mari** (Pregúntale a Professor Mari), para preguntarle a Professor Mari sobre esta tarjeta.
  - **Export character** (Exportar personaje). Consulta [Importar y exportar tarjetas de personaje](import-export.md).
  - **Actualizar desde un archivo de tarjeta…**. Consulta [Actualizar un personaje que ya tienes](import-export.md#update-a-character-you-already-have).
  - **Move to Personas** (Mover a Personas), que mueve esta tarjeta a tus personas. Consulta [Mover una tarjeta entre Characters y Personas](personas.md#move-a-card-between-characters-and-personas).
  - **Import character as persona** (Importar personaje como persona), que copia esta tarjeta en una nueva persona de usuario. Consulta [Personas](personas.md).
  - **Duplicar**, que crea una copia con los sprites del personaje y la abre.
  - **Delete character** (Eliminar personaje).

A la izquierda están el avatar (**Agregar una imagen** y **Subir**), un campo de título o comentario para una etiqueta corta como `Modern AU version`, una línea con el creador y la versión, las etiquetas y **Pregúntale a Professor Mari**. A su lado aparece una sugerencia para el campo en el que trabajas, que cambia según el campo: por ejemplo, **Ayúdame a rellenar esto** cuando está vacío, o **Ajustar esto** cuando es largo.

Debajo, **En esta tarjeta** enumera las partes que usa la tarjeta: siempre **Tarjeta** (con **Descripción** y **Diálogo y saludos iniciales**), **Lorebook del personaje** y **Detalles**, además de cualquier otra parte que contenga algo, como **Imágenes**. Haz clic en una para saltar a ella. Las partes que la tarjeta deja vacías tienen un **+**, en este orden: **Configuración del jugador**, **Imágenes**, **Colores**, **Voz**, **Perfil de Conversation**, **Estadísticas de Roleplay**, **Game Mode** y **Avanzado**. Haz clic en una para añadirla a la página.

Mientras escribes una etiqueta en **+ etiqueta**, debajo aparecen las etiquetas coincidentes que tu biblioteca ya usa: haz clic en una (o pulsa <kbd>↓</kbd> y <kbd>Enter</kbd>) para añadirla con esa misma escritura. Una etiqueta escrita con mayúsculas o minúsculas distintas de una existente adopta la escritura de la existente.

En una tableta o una ventana estrecha, la imagen es pequeña y está junto al comentario, la línea del creador y las etiquetas, con **Recortar**, **Generar** y **Reemplazar** debajo. En un teléfono, **Recortar**, **Generar** y **Reemplazar** son pequeños botones con iconos debajo de la imagen (pasa el cursor o mantén pulsado uno para ver su nombre); también están en el menú **⋯** de la esquina superior derecha como **Recortar imagen**, **Generar imagen** y **Reemplazar imagen**. Las partes de la tarjeta forman una fila de botones por la que puedes desplazarte horizontalmente, y las partes **+** forman otra, de modo que el primer campo queda cerca de la parte superior de la pantalla.

<a id="the-inspector-on-a-very-wide-window"></a>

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
| --- | --- |
| **Configuración del jugador**                  | [Configuración del jugador](interactive-onboarding.md)                                                                         |
| **Perfil de Conversation**          | [Perfiles de Conversation Mode](../conversation/profiles.md)                                                         |
| **Lorebook del personaje** | [Vincular lorebooks a personajes](../lorebooks/linking-to-characters.md) |
| **Imágenes**                        | [Sprites de personaje](sprites.md) y [Galerías de personajes y personas](galleries.md). Consulta [Imágenes](#images) más abajo. |
| **Colores** y **Estadísticas de Roleplay** | [Colores del personaje y Estadísticas de Roleplay](colors-and-stats.md)                                                        |

Las secciones de abajo cubren **Detalles**, **Tarjeta**, **Imágenes**, **Voz** y **Avanzado**, además de los avatares y el historial de versiones.

<a id="images"></a>

## Imágenes

**Imágenes** reúne los ajustes del aspecto del personaje en las imágenes. Los botones de la parte superior saltan a cada sección:

- **Hoja de personaje**: una imagen de referencia del personaje. Haz clic en **Gestionar** para crear, subir o elegir una, y activa **Usar como referencia para las ilustraciones** para darle prioridad sobre el avatar al generar imágenes. Consulta [Hoja de personaje](sprites.md#character-sheet).
- **Selfie instructions** (Instrucciones para selfies): indicaciones opcionales para las selfies de Conversation de este personaje, como el estilo de cámara o las expresiones. Noodle y Slurp también pueden usarlas si lo activas en sus ajustes. Consulta [Selfies](../conversation/selfies.md).
- **Sprites**: expresiones, sprites de cuerpo completo y clips para llamadas. Consulta [Sprites de personaje](sprites.md).
- **Gallery** (Galería): imágenes y videos guardados con el personaje. Consulta [Galerías de personajes y personas](galleries.md).

**Imágenes** de una persona tiene las mismas secciones, excepto **Instrucciones para selfies**.

<a id="metadata-tab"></a>
<a id="basics"></a>

<a id="details"></a>

## Detalles

**Detalles** contiene los detalles de identidad y organización. Te ayudan a ordenar, compartir y hacer seguimiento de una tarjeta. La mayoría no se envían a la IA.

- **Character ID**. Solo lectura. Aparece después de guardar la tarjeta. Haz clic en **Copy** (Copiar) para copiarlo.
- **Name**. El nombre mostrado. Es `{{char}}` en los prompts (las instrucciones enviadas a la IA), un marcador de posición que Marinara reemplaza por el nombre del personaje.
- **Other names** (Otros nombres). Apodos, nombres completos o títulos por los que también se conoce al personaje, como `Clark Kent, Kal-El, Mr. Kent`. Escribe varios separados por comas y pulsa <kbd>Enter</kbd> o haz clic en **Add** (Añadir). Los chats de Roleplay pueden mostrarlos con el color del nombre. El Character Tracker vincula con la tarjeta al personaje que sigue bajo uno de esos nombres. Consulta [Colores del personaje](colors-and-stats.md#the-three-colors).
- **Creator**. Quién creó la tarjeta, para dar crédito cuando la compartes.
- **Versión**. El número de versión de la tarjeta, como `1.0`, que se incluye en las tarjetas exportadas (Chub lo muestra). Una tarjeta nueva empieza en `1.0`. Puedes escribir un número en cualquier momento. Con el interruptor **Historial de versiones** activado, el número sube un paso (1.0 → 1.1) solo cuando usas **Guardar versión** en la parte superior del editor. **Guardar** conserva el número. Nada más lo cambia: ni crear la tarjeta o poner su primera imagen, ni los cambios guardados desde el editor de tarjetas de un chat, ni los agentes, Professor Mari, las importaciones o las exportaciones. El historial de versiones conserva las versiones anteriores solo mientras este interruptor está activado. Con el interruptor desactivado, el número se queda como está y **Guardar versión** se oculta.
- **Talkativeness**. Un control deslizante del 0 al 100 por ciento. Define con qué frecuencia habla este personaje en los chats grupales. El valor predeterminado es 50 por ciento.
- **Tags**. Escribe etiquetas en el campo de añadir etiqueta y pulsa <kbd>Enter</kbd> o haz clic en **Add** (Añadir). Separa varias etiquetas con comas. El campo sugiere etiquetas que tu biblioteca ya usa, primero las más usadas. Quita una etiqueta con su X, o quítalas todas con **Quitar todas**.
- **Notas del creador**. Notas privadas que nunca se envían a la IA.

**Dividir la descripción en campos** es un botón debajo de **Versión**. Mueve el texto etiquetado (personalidad, apariencia, historia, escenario, reglas, diálogo de ejemplo) de **Descripción** a sus propios campos. Primero ves un resumen breve, y al aplicarlo la tarjeta se guarda, con la tarjeta sin dividir conservada en el historial de versiones. El botón está desactivado mientras **Descripción** está vacío.

El panel **Historial de versiones** también está aquí. Consulta [Historial de versiones](#version-history).

<a id="card-tab"></a>
<a id="personality--story"></a>
<a id="appearance"></a>

<a id="card"></a>

## Tarjeta

**Tarjeta** es el espacio principal de escritura. **Descripción** y **Diálogo y saludos iniciales** se muestran siempre. Los demás campos empiezan como botones **+** en una fila al final de la sección **Tarjeta**, debajo del último campo: **+ Resumen**, **+ Personalidad**, **+ Trasfondo**, **+ Apariencia**, **+ Vestuario**, **+ Escenario**, **+ Resumen público** y **+ Diálogo de ejemplo**. Un campo que ya contiene texto se muestra como campo. Haz clic en uno para añadir el campo. Cada campo muestra una estimación del número de tokens.

| Campo | Qué escribir | Se envía a la IA |
| --- | --- | --- |
| **Summary** | Una descripción general breve para tu biblioteca y la vista previa de la tarjeta. | No |
| **Description** | La identidad y el rol generales del personaje. | En cada prompt |
| **Personality** | Temperamento, hábitos de habla, patrones de comportamiento. | Sí |
| **Backstory** | Historia, origen, relaciones importantes. | Sí |
| **Appearance** | Aspecto, ropa, detalles visuales. También sirve de base para un prompt de avatar de IA. | Sí |
| **Scenario** | El entorno predeterminado para los nuevos chats con este personaje. | Sí |
| **Resumen público** | La tarjeta sin sus partes privadas.                                | Solo donde lo pide una macro o un ajuste |

**Resumen público** es lo que el resto del elenco podría ver o saber del personaje: apariencia, maneras, papel, reputación y relaciones que no sean secretas. Deja fuera los secretos, los pensamientos íntimos, la historia privada y las instrucciones sobre cómo interpretar al personaje. Nunca se envía como parte de la tarjeta de este personaje. Un prompt lo lee solo donde colocas la macro `{{publicFace}}`, o `{{personaPublicFace}}` para tu persona. Consulta [Macros de prompt](../prompts/macros.md#identity-character-and-persona-macros). En un chat grupal de Roleplay en modo Individual, **Resúmenes públicos de los demás** lo envía a los turnos de los otros personajes. Consulta [Más ajustes de Individual](../chats/group-chats.md#more-individual-settings). Un agente cuya fuente **Personajes** o **Persona** esté en **Resumen público** lo lee en lugar de la tarjeta. Consulta [Otros ajustes](../agents/custom-agents.md#other-settings). Con **Enviar resúmenes públicos** activado, Impersonate en Roleplay lo lee en lugar de la tarjeta. Consulta [Los ajustes de Impersonate](../chats/guided-and-impersonate.md#the-impersonate-settings).

**Apariencia** tiene dos pestañas, **Prosa** (Prosa) e **Etiquetas de imagen** (Etiquetas de imagen). **Prosa** es el texto de apariencia en sí. **Etiquetas de imagen** contiene etiquetas breves para los prompts de imagen, como la palabra de activación de una LoRA (una palabra clave que activa un estilo de imagen personalizado). Al escribir etiquetas se marca **Usar para los prompts de imagen** (Usar para los prompts de imagen), y un punto en la pestaña indica que están en uso. Mientras está marcado y hay etiquetas, los prompts de imagen las usan tal como están escritas, y la prosa se incluye solo como información de contexto. Desmárcalo para conservar las etiquetas sin usarlas: los prompts de imagen vuelven a usar **Prosa**. El prompt de avatar de IA también se completa a partir de las etiquetas. El narrador siempre ve el texto de **Prosa**. **Imágenes** enlaza aquí con **Ir a Apariencia** (Ir a Apariencia). La pestaña tiene su propia varita. Consulta [Etiquetas de imagen con la varita](#image-tags-from-the-wand).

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

<a id="write-a-card-field-with-the-wand"></a>

### Escribir un campo de la tarjeta con la varita

**Resumen**, **Descripción**, **Personalidad**, **Trasfondo**, **Apariencia** (ambas pestañas), **Escenario**, **Resumen público**, **Diálogo de ejemplo**, **Primer mensaje** y cada **Saludo alternativo** tienen encima del campo un botón de varita que solo muestra el icono. Su descripción emergente indica el campo que escribe.

Antes de empezar: configura una conexión de texto que funcione. Consulta [Conectarse a un proveedor de IA](../connections/connecting-to-a-provider.md).

1. Escribe en el campo las ideas que quieras conservar, como `smart, scientist, handsome`, o déjalo vacío.
2. Completa los demás campos de la tarjeta que quieras que la IA use como referencia. No necesitas guardar primero.
3. Haz clic en la varita del campo. Marinara escribe ese campo usando tu texto como detalles de partida. La longitud depende de cuánto digan tu texto y la tarjeta. Si el campo tiene un formato, como viñetas o líneas con etiquetas, o su texto pide uno, la varita lo respeta.
4. Edita el resultado y luego haz clic en **Guardar**. Para recuperar el texto anterior, haz clic en **Deshacer** en el mensaje que aparece cuando termina la varita.

Algunas varitas escriben otra cosa:

| Campo | Qué escribe la varita |
| --- | --- |
| **Resumen** | Una o dos frases a partir del nombre, la **Descripción**, la **Personalidad**, el **Trasfondo** y el **Escenario** de la tarjeta. Reemplazan el texto del campo. |
| **Diálogo de ejemplo** | Dos o tres intercambios breves de ejemplo. |
| **Primer mensaje** y **Saludo alternativo** | Un mensaje de apertura de uno a tres párrafos que deja tu respuesta abierta. En un **Saludo alternativo** vacío, empieza con una situación distinta de tus otros saludos. |
| **Resumen público** | El resto de la tarjeta sin las partes privadas. |
| **Etiquetas de imagen** en **Apariencia** | Una línea de etiquetas de imagen. Consulta [Etiquetas de imagen con la varita](#image-tags-from-the-wand). |

La varita usa el modelo con la tarea **Agentes** en **Conexiones**, o el modelo **Principal** si no hay ninguno. Si ese modelo falla, toma el relevo el que establezcas en **Si falla**.

La varita solo reemplaza el campo elegido en tu borrador sin guardar. Si la generación falla, tu texto se queda. Si editas ese campo mientras esperas, o cambias a otra tarjeta, un resultado tardío no sobrescribe tu trabajo. **Deshacer** tampoco modifica un campo si lo cambiaste después de usar la varita. No necesitas Professor Mari para usar la varita.

<a id="image-tags-from-the-wand"></a>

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

1. Pasa el cursor sobre la casilla del avatar y haz clic en el botón de varita. Se abre la ventana **Generar avatar de personaje**.
2. Elige una **Conexión de generación de imágenes**.
3. Revisa o edita el **Prompt del avatar**. Parte de las **Etiquetas de imagen** de **Apariencia** cuando **Usar para los prompts de imagen** está marcado y hay etiquetas. Si no, usa **Apariencia**, luego **Descripción** y luego **Personalidad**, el primero que tenga texto.
4. Si la tarjeta ya tiene un avatar, puedes marcar **Usar el avatar actual como referencia**. Si tiene una [hoja del personaje](sprites.md#character-sheet), puedes marcar **Usar la hoja del personaje como referencia** y dejar el prompt vacío.
5. Haz clic en **Generate** (Generar). Para volver a intentarlo, haz clic en **Regenerate** (Regenerar).
6. Haz clic en **Usar avatar** cuando te guste el resultado.

El tamaño de la imagen viene del lienzo **Retratos** en **Biblioteca → Configuraciones de chat → Ajustes de imagen → Lienzos**. De forma predeterminada es 1024 por 1024. Si **Revisar los prompts antes de enviarlos** está activado, aparece un paso de revisión del prompt antes de cada solicitud.

## Voz

**Voz** define cómo suena el personaje cuando Text to Speech (texto a voz) lee en voz alta sus mensajes.

- **Voice**. La voz de este personaje. Un cambio se guarda de inmediato, sin **Save**. Es el mismo ajuste que la fila del personaje en los ajustes de la tarea **Voice** de **Connections**. Deja el campo vacío para usar la voz predeterminada. Si otra tarjeta con el mismo nombre tiene una voz (por ejemplo, esta tarjeta es una copia de aquella en un universo alternativo o AU), el campo vacío muestra el nombre de esa voz, porque esta tarjeta también la usa.
- **Preview** (Probar). Reproduce una frase corta con esa voz. La frase dice el nombre del personaje, o el **Phonetic name** cuando hay uno definido.
- **Phonetic name**. Una escritura opcional que se usa solo para corregir la pronunciación. Forma parte de la tarjeta, así que haz clic en **Save** para conservarlo.

Si Text to Speech está desactivado, o todos los personajes comparten una sola voz, una nota breve reemplaza el campo **Voz**. Con una sola voz compartida, la nota ofrece **Usar una voz por personaje**. **Abrir los ajustes de texto a voz** abre los ajustes de la tarea **Voz** de **Conexiones**. Consulta [Configuración de Text to Speech (TTS)](../media/tts-setup.md).

## Avanzado

**Avanzado** contiene controles de prompt. Déjalos vacíos para un personaje normal. Se aplican en los modos Conversation, Roleplay y Game. En Conversation y Game, el preset (ajuste guardado) solo aporta el prompt del modo (su prompt de Conversation o Game). No desactiva las Post-History Instructions ni el Depth Prompt del personaje.

- **Prompt del sistema**. Instrucciones específicas del personaje que se añaden a través del bloque de personaje del preset activo, el contexto de personaje de Conversation o la tarjeta de personaje de Game. No reemplaza el prompt de sistema principal del chat, salvo como en SillyTavern: en un chat de Roleplay con un personaje, un Prompt del sistema que contiene `{{original}}` reemplaza el **Prompt principal** del preset, y `{{original}}` representa el texto del Prompt principal.
- **Instrucciones posteriores al historial**. Texto colocado después del historial del chat, justo antes de que la IA escriba, como "Stay in character".
- **Prompt de profundidad**. Texto inyectado en el historial del chat. **Profundidad** es cuántos mensajes hacia atrás: 0 es justo después del último mensaje. El valor predeterminado es 4. **Rol** es **Sistema**, **Usuario** o **Asistente**. El valor predeterminado es Sistema. Con **Posprocesamiento de mensajes** en **Combinar mensajes del mismo rol** (el valor predeterminado), un prompt de profundidad de Sistema se envía dentro del mensaje tras el que se ubica, tuyo o de la IA; consulta [Ver el prompt](../chats/peek-prompt.md).

La sección **Regex scripts** contiene scripts de buscar y reemplazar para este único personaje. Consulta [Scripts de regex](../extending/regex-scripts.md).

<a id="use-an-alternate-field-in-selected-chats"></a>

## Usar un campo alternativo en chats seleccionados

Un campo alternativo da al mismo personaje otra descripción, apariencia, historia u otro detalle en los chats que elijas, mientras todos los demás conservan el original. **Descripción**, **Personalidad**, **Trasfondo**, **Escenario**, **Resumen público**, **Apariencia** y **Diálogo de ejemplo** tienen **Añadir campo alternativo** debajo. Un campo que aún no hayas añadido no tiene esa opción: primero haz clic en su botón **+** al final de la sección **Tarjeta** (por ejemplo, **+ Trasfondo**).

1. Haz clic en **Añadir campo alternativo** debajo del campo que quieras variar. Marinara copia el texto del campo en una nueva alternativa.
2. Opcional: haz clic en su título, como **Alternativa 1 de Trasfondo**, y escribe un nombre como `Young`. Los nombres admiten hasta 60 caracteres. Deja el nombre vacío para conservar el título numerado.
3. Edita la alternativa. Tiene su propia varita, que usa el texto y el nombre de la alternativa como detalles de partida y no cambia el campo original. Sin texto ni nombre, escribe una versión distinta del original y de tus otras alternativas.
4. Abre **Active in 0 chats** (Activo en 0 chats) y marca los chats que deben usarla. Solo aparecen los chats que incluyen a este personaje.
5. Haz clic en **Save**.

También puedes elegir desde dentro de un chat. Abre **Ajustes del chat** y despliega **Alternativas de campos de la tarjeta**. Muestra la persona del chat y cada personaje del chat que tenga alternativas, con un menú por campo. Elige **Original** o una alternativa por su nombre. La tarjeta se guarda de inmediato, y la elección se aplica desde la siguiente respuesta. La sección está oculta cuando nada en el chat tiene alternativas.

Reglas:

- Un chat solo puede usar una alternativa por campo. Marcar un chat en otra alternativa, o elegir otra en Ajustes del chat, lo traslada allí.
- Sin chats marcados, la alternativa queda inactiva para más adelante.
- Una alternativa vacía borra ese campo en sus chats.
- Una alternativa de **Apariencia** tiene sus propias pestañas **Prosa** e **Etiquetas de imagen**, con sus propias **Etiquetas negativas**. En sus chats, sus etiquetas y etiquetas negativas reemplazan las de la tarjeta. Con las etiquetas vacías o desmarcadas, los prompts de imagen usan la prosa de la alternativa, nunca las etiquetas de la tarjeta. Una alternativa nueva también copia las etiquetas de la tarjeta. Su pestaña **Etiquetas de imagen** tiene una varita que lee la prosa y las etiquetas de la alternativa.
- Las sustituciones de escenario y de apariencia para imágenes específicas del chat siguen teniendo prioridad.
- **Resumen** no tiene alternativas. Las que creaste en una versión anterior se conservan en la tarjeta y en sus exportaciones, pero nada las usa.
- Si el personaje sale de un chat, su asignación se pausa y se reanuda cuando vuelves a añadir al personaje.
- La exportación, la importación y la duplicación de tarjetas, y la conversión entre personajes y personas, conservan el texto alternativo, pero borran las marcas de chats. Las copias de seguridad del perfil completo conservan las marcas.

Para quitar una alternativa, haz clic en su botón de papelera, confirma con **Delete** (Eliminar) y luego haz clic en **Save**. Sus chats vuelven al campo original. Eliminar una alternativa nunca elimina el campo original.

<a id="dress-a-character-with-the-wardrobe"></a>

## Vestir a un personaje con el vestuario

El **Vestuario** está justo debajo de **Apariencia**, en la parte **Tarjeta**. Contiene atuendos, que se añaden a la apariencia, y transformaciones, que la reemplazan, para que un chat pueda cambiar el aspecto de un personaje sin copiar toda la tarjeta. Elige qué lleva puesto un personaje en **Chat settings → Wardrobe** (Ajustes del chat → Vestuario). Consulta [Vestuario: atuendos y transformaciones](wardrobe.md).

<a id="version-history"></a>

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

En un chat de Roleplay, un agente opcional puede sugerir pequeñas ediciones a los campos de la tarjeta según la escena. Se abre una ventana **Revisar actualizaciones de la tarjeta de personaje** para que decidas qué conservar. Para cada edición propuesta:

- **Aprobar** la aplica y añade una entrada al historial de versiones. El número de versión se mantiene.
- **Regenerate** pide al agente que lo intente de nuevo.
- **Reject** (Rechazar) la desestima.

Si el texto cambió desde que se hizo la propuesta, la app te avisa antes de dejarte forzar la edición. Para activar o desactivar estos agentes, consulta [Agentes: ayudantes de IA para tus chats](../agents/agents-overview.md).

## Si no funcionó

- **La varita no hace nada o falla.** Comprueba que tienes una conexión de texto que funcione. Tu borrador nunca se sobrescribe si falla.
- **No hay botón de avatar con IA.** Primero añade una conexión de generación de imágenes.
- **Professor Mari no se puede eliminar.** Es un personaje integrado que Marinara restablece en cada inicio. Consulta [Professor Mari, tu asistente dentro de la app](../home/professor-mari.md).

## Guías relacionadas

- [Vestuario: atuendos y transformaciones](wardrobe.md)
- [Personas](personas.md)
- [Importar y exportar tarjetas de personaje](import-export.md)
- [Organizar tu biblioteca de personajes](library-organization.md)
