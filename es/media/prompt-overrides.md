# Prompt Overrides para imagen y video

Cuando Marinara crea una imagen o un clip de video, escribe un prompt (las instrucciones enviadas a la IA) para el modelo de imagen o video a partir de una plantilla. Los Prompt Overrides (plantillas de prompt personalizadas) te permiten editar esas plantillas para cambiar cómo se describen al modelo los retratos, los selfies, los sprites, el arte de escena, los storyboards o los clips de video.

Estas plantillas solo afectan a las imágenes y los videos. Para cambiar lo que se envía a tu modelo de chat, edita un preset (ajuste guardado): consulta [Editor de presets y gestor de prompts](../prompts/presets.md).

Un sprite es una pieza de arte del personaje, como una expresión o una pose. Un storyboard es un conjunto de fotogramas ilustrados de un turno de Game Mode o de un episodio de Roleplay terminado.

Antes de empezar: los Prompt Overrides solo importan para las funciones que generan imágenes o video, y esas funciones necesitan primero una conexión de generación de imágenes o de video. Sin una, la plantilla nunca se usa. Consulta [Proveedores de generación de imágenes y configuración](image-providers.md) y [Generación de video de escena](scene-video.md).

## Encontrar los editores

Las plantillas de imagen y video están en dos lugares:

| Dónde | Plantillas que cubre |
| --- | --- |
| **Biblioteca → Configuraciones de chat → Ajustes de imagen → Prompts** | Selfies de Conversation, retratos de NPC (personaje no jugador) de Game, arte de escena, prompts de storyboard, ilustraciones de ubicaciones de Maps, la plantilla **Noodle Post Image**, las imágenes de **Generar con IA** de los editores y otros constructores de imágenes. |
| **Configuración → Medios → Anulaciones de prompts** (**Anulaciones de prompts de generación de video**) | Videos de escena de Game y de la galería, mensajes de video de Conversation, clips de personaje de Conversation Call, retratos animados de expresiones. Hasta que se instale el agente Illustrator, la pestaña **Medios** solo ofrece descargarlo. |

## Editar una plantilla

1. Abre un editor.
2. Elige una plantilla en **Registered prompt** (Prompt registrado). La lista depende del editor.
3. Revisa la etiqueta de estado que está a su lado y lee la descripción breve bajo el menú desplegable.
4. En **Available variables** (Variables disponibles), haz clic en un chip de variable para insertarla. Las variables se ven así: `${charName}`.
5. Edita el texto en el cuadro **Template** (Plantilla).
6. Revisa **Rendered preview** (Vista previa procesada). Rellena tu plantilla con valores de ejemplo.
7. Corrige cualquier aviso de **Unknown variables** (Variables desconocidas). Un nombre que no está en la lista **Available variables** no se rellena.
8. Haz clic en **Save** (Guardar).

Ves "Prompt override saved" (Anulación del prompt guardada), y la etiqueta cambia a **Custom active**.

| Etiqueta de estado | Significado |
| --- | --- |
| **Default** | No hay ninguna plantilla personalizada guardada. |
| **Custom active** | Tu plantilla guardada está en uso. |
| **Custom paused** | Tu plantilla está guardada pero desactivada. |

## Conservar una plantilla sin usarla

Desactiva **Apply this override** (Aplicar esta anulación), debajo de la vista previa. Su ayuda dice "Turn this off to keep the template saved without using it" (Desactívalo para mantener la plantilla guardada sin usarla). Marinara sigue usando la plantilla integrada, y la etiqueta muestra **Custom paused**.

## Volver a la plantilla integrada

Haz clic en **Reset to default** (Restablecer al predeterminado). Si hay un override guardado, Marinara te pide que confirmes. La etiqueta vuelve a **Default**.

## Plantillas para los botones Generar con IA de los editores

Los botones **Generar con IA** de los editores de personajes, Persona, vestuario, sprites y lorebooks usan cada uno una plantilla de **Plantillas de prompts de imagen**:

| Botón | Plantilla |
| --- | --- |
| Avatar → **Generar con IA** | **Character Avatar Portrait** |
| **Vestuario** → **Imágenes** de un atuendo → **Generar con IA** | **Wardrobe Outfit Picture** |
| **Character Sheet** → **Generar con IA**, o **Gallery** → **Generar con IA** → **Character sheet** | **Character Reference Sheet** |
| **Gallery** → **Generar con IA** → **Background** | **Character Gallery Background** |
| **Gallery** → **Generar con IA** → **Hoja de stickers** | **Character Sticker Sheet** |
| **Gallery** → **Generar con IA** → **Hoja de emojis** | **Character Emoji Sheet** |
| Editor de lorebooks → portada → **Generar con IA** | **Lorebook Cover** |
| **Sprites** → **Full-body** → **Generate Sprites** | **Full-Body Sprite Framing**, agregada después de la plantilla del sprite de cuerpo completo |

**Character Avatar Portrait** y **Wardrobe Outfit Picture** son el prompt de imagen al que se añaden las etiquetas de tu perfil de estilo. `${appearance}` es el aspecto que aparece en el cuadro de diálogo **Generate with AI**. En un elemento del vestuario, es el personaje con ese elemento puesto. Marinara solo envía el aspecto si tu plantilla contiene `${appearance}`. El texto integrado depende de la **Prompt grammar** (Gramática del prompt) de tu perfil de estilo de imagen. Con **Natural language** o **Hybrid**, y con el perfil de estilo **Off** (Desactivado), es una frase. Con **Tags** o **Danbooru tags**, son etiquetas. Cuando el perfil ya tiene sus propias etiquetas de avatar, la plantilla de avatar integrada para una gramática de etiquetas solo contiene `${appearance}`. Una plantilla que guardas se envía tal como la escribiste, sea cual sea la gramática. Las etiquetas que tu perfil de estilo ya añade, como `upper body`, no se envían dos veces. Consulta [Perfiles de estilo de imagen](style-profiles.md).

**Full-Body Sprite Framing** se puede guardar en blanco. Si el encuadre está en blanco, Marinara no añade texto de encuadre después del prompt del sprite. Las etiquetas negativas de cuerpo completo, como `cropped legs`, se mantienen.

## Guías relacionadas

- [Proveedores de generación de imágenes y configuración](image-providers.md)
- [Generación de video de escena](scene-video.md)
- [Perfiles de estilo de imagen](style-profiles.md)
- [Ajustes de Noodle y traspaso del chat](../agents/noodle-settings.md)
- [Editor de presets y gestor de prompts](../prompts/presets.md)
- [Parámetros de generación](../prompts/generation-parameters.md)
