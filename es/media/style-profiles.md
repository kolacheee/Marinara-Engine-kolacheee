# Perfiles de estilo de imagen

Un perfil de estilo es un "estilo de la casa" reutilizable que da forma a cada prompt (instrucciones enviadas a la IA) de imagen antes de que Marinara lo envíe a tu servicio de imágenes. Úsalo para que avatares, retratos, selfies, fondos, ilustraciones y sprites (imágenes del personaje) tengan un aspecto consistente. Esta guía muestra cómo elegir, editar y probar uno.

## Qué es un perfil de estilo

Cada imagen generada empieza como un prompt de texto: avatares, retratos, selfies de Conversation, fondos de escena, ilustraciones y sprites. Un perfil de estilo es un conjunto guardado de reglas que Marinara añade a ese prompt. Puede añadir palabras positivas (lo que quieres), palabras negativas (lo que quieres evitar) y un estilo de prompt preferido. Eliges un perfil como predeterminado para toda la app. Puedes anularlo para un solo chat o un solo modelo de imagen.

Para encontrar el editor, abre **Biblioteca → Configuraciones de chat → Ajustes de imagen** y elige la pestaña **Estilos**. (**Configuración → Medios → Generación de imágenes** también tiene un botón **Abrir Ajustes de imagen** que lleva allí.)

## Los perfiles integrados

Marinara tiene 10 perfiles de estilo integrados. **Auto** es el predeterminado. Puedes editar cualquiera de ellos y restablecer un perfil integrado a sus valores originales en cualquier momento.

Términos usados abajo:

- SDXL es Stable Diffusion XL, un modelo de imagen abierto y popular que puedes ejecutar en tu computadora o a través de un servicio en la nube.
- Un checkpoint es un archivo de modelo de imagen ya entrenado. Illustrious, Pony y NovelAI son ejemplos que se nombran aquí.
- Danbooru es un gran sitio web de imágenes de anime. Sus etiquetas cortas separadas por comas, como "1girl, long hair, smile", se convirtieron en una forma común de escribir prompts para modelos de imagen de anime.

Los perfiles integrados son:

- **Off** (Desactivado): no agrega un estilo propio y usa de forma predeterminada la gramática **Off**, que conserva el texto del prompt ensamblado sin limpiarlo. Si tienes una versión guardada de este perfil, selecciona **Off** en **Prompt grammar** (Gramática del prompt) o usa **Reset** (Restablecer) para obtener el nuevo valor predeterminado.
- **Auto**: deduce un aspecto consistente a partir del personaje, el juego, la escena y el modelo de imagen seleccionado. Este es el perfil predeterminado.
- **Anime**: etiquetas generales de estilo anime para arte de personaje limpio.
- **Danbooru / Illustrious**: etiquetas al estilo Danbooru pensadas para checkpoints de anime SDXL como Illustrious, Pony y NovelAI.
- **Realistic SDXL**: realismo en lenguaje natural para modelos SDXL.
- **Photorealistic**: prompts de estilo fotográfico con piel, iluminación y materiales creíbles.
- **Cinematic**: iluminación dramática y composición fuerte para arte principal.
- **Digital Painting**: pinceladas de arte conceptual e iluminación diseñada.
- **Painterly Fantasy**: ilustración de fantasía pictórica y suave.
- **Z-Image Turbo Narrative**: prosa compacta para modelos Z-Image Turbo, que leen bien las frases sencillas.

El **Texto del estilo** de cada perfil integrado describe un aspecto, como "Ilustración de anime pulida con líneas limpias, colores vivos, ojos detallados y sombreado cel suave". Puede acabar en el prompt de imagen, así que nunca describe el perfil en sí. Las versiones anteriores incluían algunos que sí lo hacían, como "Generación de anime con etiquetas Danbooru para SDXL, Illustrious, Pony, NovelAI y checkpoints similares". Un perfil o copia que aún tenga uno de esos textos antiguos, palabra por palabra, ahora usa el nuevo. El texto del estilo que hayas cambiado se conserva tal como lo escribiste.

## Cambiar el estilo global

El perfil predeterminado se aplica a cada imagen, a menos que un chat o un modelo de imagen lo anulen.

1. Abre **Biblioteca → Configuraciones de chat → Ajustes de imagen → Estilos**.
2. Elige un perfil en la lista **Perfiles**. Elegir un perfil solo lo abre para editarlo; el predeterminado sigue siendo el mismo. En un teléfono, elígelo en el menú desplegable **Perfiles**.
3. Haz clic en **Establecer como predeterminado**. El perfil muestra **Predeterminado** en la lista, y el botón dice **El estilo predeterminado**.

Tu elección se guarda de inmediato, y las imágenes nuevas la usan.

## Clonar y personalizar un perfil

Puedes editar un perfil integrado en el sitio, o usar **Clone** para conservar el original y crear el tuyo.

1. Elige el perfil más parecido a lo que quieres en la lista **Perfiles**. Elegir un perfil solo lo abre para editarlo; el predeterminado sigue siendo el mismo.
2. Haz clic en **Clonar**. Marinara hace una copia con el nombre del original y "Custom" añadido, la selecciona para editar. Tu estilo predeterminado sigue siendo el mismo.
3. Cambia el campo **Name** por algo que reconozcas.
4. Elige una **Prompt grammar** (se explica en la siguiente sección).
5. Rellena **Style text** con una descripción simple del aspecto que quieres. Cuando una IA escribe el prompt de imagen, como hacen el Illustrator, los selfies y Noodle, sigue tu Style text en lugar de copiarlo. Para otras imágenes, como los avatares, Marinara puede añadir tu Style text al prompt exactamente como lo escribiste.
6. Añade **Positive tags** (palabras que incluir) y **Negative tags** (palabras que evitar).
7. Abre la pestaña **Etiquetas por imagen** para añadir etiquetas extra para cada tipo de imagen (avatar, retrato, selfie, fondo, ilustración, sprite).
8. Para convertir tu clon en el predeterminado de toda la app, haz clic en **Establecer como predeterminado**. Un chat o modelo de imagen con su propio perfil de estilo sigue usando ese.

Dos botones te ayudan a gestionar los perfiles:

- **Reset** funciona solo en perfiles integrados. Restaura ese perfil integrado a sus valores originales.
- **Delete** funciona solo en perfiles que creaste tú, y solo mientras exista más de un perfil.

<a id="prompt-grammar-modes"></a>

## Modos de gramática de prompt

**Prompt grammar** le dice a Marinara cómo prefiere el modelo de imagen leer un prompt. Elige el modo que coincida con tu modelo.

- **Hybrid**: una mezcla de frases y etiquetas. Una opción general segura.
- **Danbooru tags**: etiquetas cortas separadas por comas al estilo Danbooru. Lo mejor para checkpoints de anime SDXL como Illustrious, Pony y NovelAI.
- **Tags**: palabras clave cortas separadas por comas, sin la convención de Danbooru.
- **Natural language**: frases simples. Lo mejor para modelos que leen prosa, como DALL-E y los modelos Z-Image Turbo.
- **Off**: conserva el texto del prompt ensamblado en su orden original, incluidas las etiquetas repetidas. Elígelo cuando tu modelo de imagen necesite secuencias exactas de etiquetas.

### Gramática del prompt: Off

Elige **Off** para desactivar el procesamiento de gramática y la limpieza del prompt en cualquier perfil de estilo. Marinara no divide ni reescribe el texto proporcionado, elimina duplicados, concilia etiquetas de género ni mueve frases como `no watermark` al prompt negativo. Marinara no cambia los espacios, los saltos de línea ni los signos de puntuación dentro de cada fragmento del texto de origen.

Por ejemplo, esta secuencia conserva cada marcador de participante junto a su descripción:

```text
2boys, 3girls, 1boy, black hair, 1boy, brown hair, 1girl, long hair, 1girl, short hair, 1girl, red hair
```

Marinara sigue ensamblando las fuentes configuradas, como los prefijos de conexión, las etiquetas del perfil, el texto generado y tus apariencias alternativas. Agrega una coma y un espacio entre fuentes. **Off** también desactiva la eliminación de las instrucciones de estilo copiadas por quienes escriben los prompts de imagen. No controla lo que genera el modelo que escribe el prompt.

Con **Off**, Illustrator conserva tus etiquetas de **Illustration** configuradas incluso cuando su plantilla de prompt menciona paneles o diseños de cómic. También deja intacto el prompt negativo ensamblado en lugar de eliminar negativos repetidos o agregar prohibiciones de texto predeterminadas.

Puedes seleccionar la gramática **Off** en un perfil que agregue etiquetas de estilo. El perfil integrado **Off** también deja vacíos sus campos de estilo. Tus perfiles guardados conservan su gramática actual hasta que la cambies.

## El Test bench

El **Test bench** (banco de pruebas), dentro del editor de Style Profiles, previsualiza exactamente lo que Marinara enviaría, sin crear una imagen real.

1. Elige un **Image kind** (por ejemplo, retrato o fondo).
2. Escribe un prompt aproximado en **Sample input**.
3. Lee los cuadros **Final positive prompt** y **Final negative prompt**.

El Test bench también muestra una nota corta sobre la limpieza. Si la limpieza no cambia nada, la nota dice "No cleanup needed for this sample." (No se necesita limpieza para esta muestra). Si la limpieza modifica tu prompt, la nota indica cuántos fragmentos duplicados o mal colocados limpió.

## Cómo limpia Marinara el prompt

Antes de que cualquier solicitud de imagen salga de Marinara, la app compila tu prompt con el perfil activo. Con la gramática **Off**, ensambla las fuentes sin limpiarlas. Con los demás modos de gramática, el compilador:

- elimina etiquetas casi duplicadas, como una etiqueta de calidad repetida;
- mueve frases negativas simples como "avoid text" o "no watermark" al prompt negativo;
- mantiene tus propias palabras en las imágenes de fondo, ilustración y selfie, pero destila tus palabras hasta dejar etiquetas visuales cortas que reconoce en las imágenes de retrato, avatar y sprite; y
- añade las etiquetas por imagen del perfil para el tipo de imagen que se está creando.

## Ejemplo de antes y después

Digamos que eliges el perfil **Danbooru / Illustrious**, pones **Image kind** en retrato y escribes esto en **Sample input**:

```
masterpiece, masterpiece, red-haired knight, no watermark
```

El Test bench muestra entonces este **Final positive prompt**:

```
detailed eyes, solo, upper body, portrait, looking at viewer, anime screencap, masterpiece, best quality, absurdres
```

Pasaron tres cosas:

- "no watermark" salió del prompt positivo y pasó al **Final negative prompt**. La nota de limpieza cuenta este cambio.
- El perfil añadió sus propias etiquetas de estilo, sus etiquetas por imagen de retrato y sus etiquetas de calidad. El "masterpiece" del resultado viene de las etiquetas del propio perfil, no de las palabras que escribiste.
- Tus palabras escritas fueron destiladas. Para las imágenes de retrato, el compilador mantiene solo los fragmentos que reconoce como señales visuales claras. "red-haired knight" no es una de ellas, así que se descartó.

Si tus palabras del sujeto desaparecen en un retrato, avatar o sprite, prueba el tipo de imagen **illustration** en su lugar. Ese tipo mantiene tus propias palabras.

## Orden de prioridad: chat, conexión y luego global

Marinara puede tomar un perfil de estilo de tres lugares. Gana la elección más específica.

1. Un perfil elegido para el chat o el juego actual.
2. El perfil de estilo definido en el modelo de imagen, bajo **Local image defaults** (Valores predeterminados de imagen local) en su editor.
3. El estilo predeterminado, el que está marcado como **Predeterminado** en **Ajustes de imagen → Estilos**.

La sección **Local image defaults** aparece solo para los servicios enumerados en [Proveedores de generación de imágenes y configuración](image-providers.md#local-image-defaults-per-connection): **SD Web UI (AUTOMATIC1111 / Forge)**, **ComfyUI**, **NovelAI**, **Draw Things**, **Arli AI**, **SwarmUI** y **RunPod Serverless (ComfyUI)**. Para cualquier otro servicio, la elección pasa al estilo predeterminado. Para definir un perfil por modelo, abre el modelo de imagen, despliega **Local image defaults** y elige un perfil en la lista de perfiles de estilo. Déjalo en **Use global default** (Usar el predeterminado global) para seguir la elección global. Cuando Marinara puede adivinar un buen perfil a partir del nombre del modelo, muestra un botón "Use ..." que lo aplica con un solo clic.

<a id="style-for-one-picture"></a>

## Estilo para una imagen

Los generadores de imágenes que abres tú muestran una línea debajo del modelo de imagen, **Estilo: <name> · Cambiar**. Son el generador de avatares de los editores de personajes y personas, **Crear con IA** (hojas de personaje, fondos, stickers, emojis y portadas de lorebooks) y el generador de sprites. La línea empieza con el estilo del chat que tienes abierto, o el estilo que eligió su configuración de chat o de partida. Si no hay un chat abierto, o el chat no tiene estilo, muestra el estilo propio del modelo de imagen y luego el estilo predeterminado, en el orden indicado arriba.

Selecciona **Cambiar** para elegir otro perfil de la misma lista que **Estilo de imagen** del chat. La elección se aplica a las imágenes que crees mientras esa ventana siga abierta. No cambia el chat, el modelo de imagen ni el valor predeterminado global. **Usar predeterminado** vuelve al estilo inicial. Las expresiones animadas son videos, así que el generador de sprites oculta esa línea para ellas.

## Imágenes que crea Professor Mari

Professor Mari escribe sus propios prompts de imagen. Su comando `mari images` los envía a tu modelo de imagen tal como los escribió. No agrega ningún perfil de estilo, etiquetas por tipo de imagen ni prefijo de prompt de la conexión. Si le pides que use tu estilo, agrega `--style`, que aplica el perfil propio del modelo de imagen o el **Default style** global si el modelo no tiene uno. También puede usar `--style <name>` para aplicar un perfil concreto. Puede enumerar tus perfiles y leer uno completo antes de elegir.

Cada imagen que crea registra su prompt original, el perfil usado (si lo hay) y el prompt exacto enviado, para que pueda mostrarte qué cambió un estilo.

Con un modelo NovelAI V4 o más reciente, da a cada personaje de la imagen su propio prompt, siguiendo las mismas reglas que el Illustrator, para que sus apariencias no se mezclen. Marinara conserva el tamaño que ella pide incluso cuando está activado el ajuste **Choose resolution from character count** (Elegir la resolución según el número de personajes) del modelo. Ese ajuste solo elige un tamaño cuando ella no pide uno.

## Guías relacionadas

- [Proveedores de generación de imágenes y configuración](image-providers.md)
- [Agente Illustrator](illustrator-agent.md)
- [Selfies](../conversation/selfies.md)
