# AIO

AIO pone un preset, lorebooks, personajes y una persona lado a lado y muestra el prompt que forman, en el orden en que Marinara lo envía. Haz clic en cualquier parte para editarla allí mismo. Las ediciones se guardan en el preset, lorebook, tarjeta o persona real, así que los otros editores las muestran enseguida.

Empezó como la extensión AIO Prompt Viewer and Editor de kolache y ahora forma parte del nuevo diseño. Antes se llamaba visor de prompts.

<a id="opening-it"></a>
## Cómo abrirlo

- **Computadora:** el botón de AIO (🥞) en la barra superior, justo después de Search.
- **Teléfono o tableta:** toca el contador de pestañas para abrir All Tabs y luego el botón de AIO (🥞) junto a **+**.
- **Desde cualquier lugar:** abre Search y escribe `aio` (`prompt viewer` e `inspect` también lo encuentran).

Se abre en su propia pestaña. Si lo abres mientras hay un chat abierto, parte de ese chat: su preset, los lorebooks que lee (los agregados en sus ajustes, los de sus personajes y su persona, y los globales), sus personajes y su persona, con las entradas constantes de los lorebooks marcadas. La barra de título muestra el nombre del chat. Las selecciones se conservan hasta que abres AIO desde otro chat. Para ver otro chat sin abrirlo, elígelo en **Sources › Chat** (Fuentes › Chat): se cargan sus fuentes e **Inspeccionar** muestra lo que envía. **No chat** (Sin chat) ofrece una vista previa libre (varios personajes forman un grupo allí), y **Open chat** (Chat abierto) vuelve a seguir el chat abierto en la app. Cambiar de pestaña conserva las selecciones y ediciones pendientes; si cierras con cambios sin guardar, pide confirmación.

<a id="the-three-columns"></a>
## Las tres columnas

| Columna | Para qué sirve |
| --- | --- |
| **Sources** | Elige el chat que quieres seguir y luego un preset, uno o más lorebooks, un personaje (varios para un grupo) y una persona. Marca entradas o carpetas de lorebooks para incluirlas en el prompt. **+** crea un elemento; el lápiz abre sus ajustes. |
| **Prompt** | Tu selección en el orden de ensamblaje: secciones del preset, entradas en sus posiciones y profundidades, personaje y persona en sus marcadores. **Validate** busca etiquetas XML sin cerrar y `{{macros}}` rotas. Arrastra secciones para reordenar el preset. |
| **Editor** | Los campos de la parte elegida. **Guardar** guarda; **Revertir** descarta la edición. |

En un teléfono o tableta vertical, las columnas se eligen con **Sources / Prompt / Editor**. Al tocar un bloque se abre Editor.

<a id="inspect-summaries-and-settings"></a>
## Inspect, Summaries y Settings

Los botones superiores abren estas vistas dentro de la página; **Volver** vuelve a las columnas.

- **Inspeccionar** muestra el prompt como se enviaría al modelo. Con un chat abierto, **Include history** solicita el prompt exacto (macros resueltas e historial recortado); **Omit history** muestra la estructura con un marcador para el chat. Cópialo como texto o lista JSON de mensajes. Cada mensaje indica su rol, y una línea encima desglosa los tokens estimados por rol. La estimación es la misma que usan la columna Prompt y **Ver el prompt**; los "tokens enviados" de una respuesta son el conteo del proveedor, así que puede ser distinto. Con **Include history** (Incluir historial), una línea **Settings sent** (Ajustes enviados) enumera los ajustes de generación que llevaría la solicitud (temperatura, top P, máximo de tokens de salida, razonamiento y demás); un ajuste cuyo interruptor Enviar esté desactivado en **Parámetros avanzados** se omite, igual que en la solicitud real. Para ver el desglose por parte (personaje, entradas de lorebook, historial), abre el menú ⋯ de una respuesta > **Ver el prompt**.
- **Summaries** exporta todos los resúmenes de chats de la biblioteca como Markdown o JSON, incluidas las entradas desactivadas. No necesitas un chat abierto.
- **Settings** configura cómo Inspect trata el historial, cuántos turnos muestra un chat sin conexión, las insignias de la columna Prompt y los colores de Inspect.

<a id="what-it-does-not-show"></a>
## Lo que no muestra

- La columna Prompt excluye agentes; Inspect los incluye porque consulta a la Engine.
- El historial, resúmenes, ejemplos de diálogo y datos de agentes son marcadores en Prompt: su contenido solo existe al ejecutar un chat.
- El comportamiento del grupo por turno (quién responde, «Respond only as…») se describe, pero no se construye hasta abrir un chat.
