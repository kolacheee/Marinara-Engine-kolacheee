# Configuraciones de chat

Una configuración de chat es un paquete con nombre de ajustes de chat reutilizables: la conexión, el preset de prompt, los agentes, las herramientas, la traducción, Memory Recall, Parámetros avanzados y más. Aplícala a otro chat en lugar de volver a configurar esas opciones.

Las configuraciones de chat están en la parte superior de **Ajustes del chat**: haz clic en **Editar** en la parte superior de Ajustes del chat para mostrar la fila **Configuración de chat**. Funcionan en Conversation y Roleplay. Los chats de Game no muestran los controles de configuración de chat.

Un **preset de prompt** es algo distinto. Controla la estructura del system prompt y los valores de generación, y se edita en la página **Library → Presets** (Biblioteca → Presets). Consulta [Editor de presets y gestor de prompts](../prompts/presets.md). Una configuración de chat es el paquete más amplio, y puede incluir un preset de prompt como uno de sus elementos.

## Aplicar una configuración de chat

1. Abre el chat que quieres cambiar y luego abre **Ajustes del chat**. Consulta [Ajustes del chat](chat-settings.md).
2. Haz clic en **Editar** en la parte superior de Ajustes del chat (en un teléfono o una tableta, el lápiz).
3. Abre el menú desplegable **Configuración de chat** en la parte superior (con la etiqueta **Aplicar una configuración de chat a este chat**) y elige una configuración de chat por su nombre. Escribir `chat setup` en **Buscar un ajuste** también te lleva allí.
4. Haz clic en **Listo**.

El chat se actualiza de inmediato. Si la configuración de chat activa o desactiva **Hide summarised messages** (Ocultar los mensajes resumidos), los mensajes resumidos del chat se ocultan al modelo, o vuelven a mostrársele, en ese mismo momento.

Para aplicar una configuración de chat a muchos chats a la vez, o restablecerlos con **Predeterminado**, selecciónalos en la lista de chats. Consulta [Aplicar una configuración de chat a varios chats](managing-chats.md#applying-a-chat-setup-to-several-chats).

Si no funcionó: cuando los valores del chat no coinciden con ninguna configuración de chat guardada, el menú muestra **Configuración de chat personalizada**. Si la configuración de chat aplicada se eliminó, muestra **Falta la configuración de chat: elige una configuración de chat**. Elige otra configuración de chat.

## Crear o editar una configuración de chat

1. Junto al menú desplegable, toca **Nuevo** ("Configuración de chat nueva a partir de los ajustes de este chat"). El creador de configuraciones de chat se abre con los ajustes de este chat en sus espacios. Para cambiar una configuración de chat guardada, selecciónala y haz clic en **Editar**. La configuración de chat Default no se puede editar.
2. Escribe un **Nombre de la configuración de chat**.
3. Rellena los espacios (consulta la tabla de abajo).
4. Toca **Save and choose chats…** (Guardar y elegir chats…).
5. Para usar la configuración de chat en los chats nuevos, marca **Make this the default** (Convertirlo en el predeterminado). La lista empieza con **New conversation chats** (Chats de conversación nuevos) o **New roleplay chats** (Chats de roleplay nuevos).
6. Marca los chats existentes que deben recibir la configuración de chat ahora.
7. Toca **Apply to N chats** (Aplicar a N chats), o **Save** (Guardar) si no marcaste ninguno.

El creador agrupa los espacios así:

| Grupo | Espacios |
| --- | --- |
| **Chat** | **Connection** (Conexión), **Prompt preset** (Preset de prompt), **Agents** (Agentes), **Tools** (Herramientas) |
| **Story** (Historia) | **Persona**, **Background** (Fondo), **Lorebooks** |
| **Pictures** (Imágenes) | **Image style** (Estilo de imagen) |
| **Behind the scenes** (Entre bastidores) | **Parameters** (Parámetros), **Memory & summary** (Memoria y resumen), **Translation** (Traducción) |

Cómo rellenar los espacios:

- Toca el campo de un espacio para abrir una ventana de selección con búsqueda y las carpetas de tu biblioteca, como los selectores de presets y lorebooks. En un espacio de un solo elemento, elige **None** (Ninguno) para vaciarlo.
- **Agents** y **Lorebooks** admiten varias selecciones: márcalas en la ventana o usa **Add all** (Añadir todos) en una carpeta. Cada selección aparece debajo del campo con un botón para quitarla, y **Clear selection** (Borrar la selección) vacía el espacio. **Tools** es una lista de casillas: marca cada herramienta para activarla.
- En una computadora puedes abrir una barra lateral de biblioteca mientras el creador sigue abierto y arrastrar un elemento a su campo.
- **Parameters**, **Memory & summary** y **Translation** solo indican si la configuración de chat los incluye. Cámbialos en Ajustes del chat y luego guarda en la configuración de chat.

En la página de configuración de **Nuevo roleplay**, **Usar una configuración de chat**, en la parte inferior, abre una página para elegir una configuración de chat, con **Nuevo** junto al campo de configuración de chat y **Editar** junto a una configuración de chat guardada. Después de guardar, se selecciona esa configuración de chat. **Aplicar e iniciar** la aplica e inicia el roleplay, y **Atrás** vuelve a la página de configuración.

<a id="the-chat-setups-tab"></a>

## La pestaña Configuraciones de chat

Para gestionar configuraciones de chat fuera de un chat, abre el panel **Presets** y elige la pestaña **Configuraciones de chat**. Incluye todas las configuraciones de chat de Conversation y Roleplay, con la **Default** (Predeterminado) de cada modo primero. Los botones sobre la lista (**All** (Todos), **Conversation**, **Roleplay**) la filtran por modo, y **Buscar configuraciones de chat** la filtra por nombre. Una chincheta marca la configuración de chat predeterminada de cada modo para los chats nuevos.

- Haz clic en una configuración de chat para abrirla en el editor de configuraciones de chat en el centro de la pantalla. **Back** (Atrás) guarda los cambios; **Cancel** (Cancelar) los descarta. Las configuraciones de chat **Default** no se pueden editar, así que no se abren.
- **Crear configuración de chat** abre una configuración de chat vacía. Elige su modo con los botones **Conversation** y **Roleplay**; una configuración de chat guardada conserva su modo.
- Pasa el cursor por una fila para fijarla como predeterminada, duplicarla, exportarla o eliminarla. En un teléfono, estos botones siempre aparecen en el extremo derecho de la fila.
- **Seleccionar configuraciones de chat** exporta o elimina varias a la vez. **Seleccionar todas las configuraciones de chat** omite las configuraciones de chat Default, que no se pueden eliminar. Cada configuración de chat se exporta como un archivo independiente.
- **Importar configuración de chat (.json)** carga un archivo `.marinara-settings-profile.json`.

**Edit** en Ajustes del chat sigue abriendo el creador como una ventana sobre el chat.

## Guardar los ajustes del chat en una configuración de chat

Para actualizar una configuración de chat desde un chat, aplícala, cambia el chat y luego usa la fila de iconos bajo el menú desplegable.

| Botón | Etiqueta | Resultado |
| --- | --- | --- |
| Save | **Guardar los ajustes actuales del chat en esta configuración de chat** | Reemplaza los valores guardados de la configuración de chat. |
| Rename | **Renombrar configuración de chat** | Cambia el nombre. |
| Import | **Importar configuración de chat (.json)** | Carga un archivo de configuración de chat. |
| Export | **Exportar configuración de chat (.json)** | Descarga la configuración de chat. |
| Delete | **Eliminar configuración de chat** | Elimina la configuración de chat para siempre. |

### Actualizar otros chats que usan la configuración de chat

Cada chat conserva su propia copia de los ajustes de una configuración de chat, así que guardar una configuración de chat no cambia otros chats por sí solo. Cuando otros chats del mismo modo la usan, el cuadro de diálogo **Otros chats usan esta configuración de chat** pregunta:

- **Guardar solo en esta configuración de chat** guarda la configuración de chat y deja los otros chats como están.
- **Save and update N other chats** (Guardar y actualizar otros N chats) también copia los ajustes de Ajustes del chat de la configuración de chat en esos chats. Reemplaza sus propios cambios en esos ajustes, y un ajuste que dejaste en su valor predeterminado en el chat desde el que guardas vuelve a su valor predeterminado en ellos.

Cuando ningún otro chat usa la configuración de chat, **Save** funciona sin preguntar. Las salas multijugador nunca se actualizan de esta forma.

<a id="choosing-the-default-chat-setup"></a>

## Elegir la configuración de chat predeterminada

La chincheta junto al menú desplegable marca la configuración de chat que se usa automáticamente en los chats nuevos de ese modo. Solo una configuración de chat por modo puede ser la predeterminada. Las etiquetas son **Marcar esta configuración de chat como predeterminada para los chats nuevos de este modo**, **Esta configuración de chat es la predeterminada para los chats nuevos de este modo** y **Selecciona una configuración de chat para marcarla como predeterminada**. También puedes marcar **Make this the default** en el creador.

## Importar y exportar una configuración de chat

**Exportar configuración de chat (.json)** descarga un archivo `.marinara-settings-profile.json` que puedes guardar como copia de seguridad o compartir. **Importar configuración de chat (.json)** crea una configuración de chat nueva a partir de un archivo compatible y nunca sobrescribe una existente. Las exportaciones anteriores también se pueden importar. Una importación fallida muestra **Import failed** (No se pudo importar).

Las configuraciones de chat guardan ajustes, no secretos del proveedor. Una configuración de chat exportada o importada también deja fuera el webhook de Discord Mirror, la dirección de DeepLX, la clave de DeepL, la dirección de Intiface y la carpeta de Music DJ. Las configuraciones de chat que guardas en esta instalación los conservan. Los archivos exportados omiten la persona, los lorebooks y las opciones de variables del preset, porque pertenecen a esta instalación.

## La configuración de chat Default

Conversation y Roleplay tienen cada uno una configuración de chat integrada **Default** (Predeterminado). Aplicarla restaura los ajustes que controla a los valores predeterminados de Marinara para ese modo. No se puede renombrar, sobrescribir ni eliminar. Los controles desactivados dicen **No se puede guardar en la configuración de chat Default**, **No se puede renombrar la configuración de chat Default** y **No se puede eliminar la configuración de chat Default**.

## Diseños de ventanas favoritos

La chincheta junto a **Restablecer vista** en la barra de título de Ajustes del chat guarda un diseño de ventanas favorito para los chats nuevos. La chincheta junto al menú desplegable **Configuración de chat**, en cambio, elige la configuración de chat predeterminada. Consulta los pasos en [Elegir un diseño para chats nuevos](chat-settings.md#choosing-a-layout-for-new-chats).

Cuando un chat nuevo usa una configuración de chat predeterminada que tiene un diseño guardado, ese diseño tiene prioridad sobre el diseño favorito. Una configuración de chat sin diseño guardado conserva la disposición del chat, incluida la que procede de un favorito. Una configuración de chat sigue aplicando su propio ajuste de consejos de diseño (las configuraciones de chat antiguas sin ese ajuste muestran los consejos) y su propio modo de Scripts regex limitados, o el valor predeterminado del preset de prompt cuando no tiene uno.

## Qué incluye una configuración de chat

Una configuración de chat guarda cómo se comunica el chat con el modelo:

- La conexión.
- El preset de prompt (llamado prompt source en Conversation), con las opciones que elegiste para sus [variables del preset](../prompts/preset-variables.md). Al aplicar la configuración de chat, el chat recibe esas opciones. Si una configuración de chat se guardó antes de que los perfiles almacenaran estas selecciones, el chat conserva las actuales.
- Los agentes y las herramientas.
- La traducción, Memory Recall y Parámetros avanzados.
- El diseño de ventanas y botones: posiciones, tamaños, fijaciones, bloqueos, qué herramientas están dentro de Ajustes del chat o separadas, las ventanas de controles abiertas y las posiciones de los botones en computadoras y teléfonos. Las configuraciones de chat sin diseño guardado, como **Default**, dejan el diseño del chat tal como está.
- Si los consejos de diseño están ocultos. Aplicar **Default**, o una configuración de chat antigua sin esta elección, vuelve a mostrar los consejos.
- Otras opciones de chat reutilizables.

Una configuración de chat también puede guardar **selecciones iniciales**: una persona, lorebooks que activar y un fondo.

- Aplicar la configuración de chat copia las selecciones al chat. Si la configuración de chat no tiene una selección para alguna de ellas, el chat conserva lo que ya tiene.
- Los demás ajustes de la configuración de chat sí reemplazan los del chat.
- Las selecciones no quedan vinculadas al perfil. Los cambios posteriores en el chat no cambian el perfil.
- **Guardar los ajustes actuales del chat en esta configuración de chat** reemplaza los lorebooks de la configuración de chat por los que se agregaron al chat, con **Agregar lorebook** o al aplicar una configuración de chat. No se guarda un lorebook que Lorebook Keeper haya creado para el chat. Si no se agregó ningún lorebook, la configuración de chat no tendrá ninguno después de guardar. La configuración de chat conserva su propia persona y su fondo. Una configuración de chat sin fondo toma el fondo del chat cuando guardas en ella.
- Actualizar otros chats nunca cambia su persona, sus lorebooks ni su fondo.

Una configuración de chat no reemplaza el contenido que pertenece al chat: los personajes, los sprites, el resumen, las etiquetas, el prompt de escena y **Author's Notes** (Notas del autor). Tampoco guarda el historial de conversación ni ningún estado de ejecución, como las variables de macro, los personajes que desactivaste o una sala multijugador. Una configuración de chat guardada en una versión anterior puede incluir todavía **Notas del autor**, pero al aplicarla se conservan las notas existentes del chat.

### Qué copia Save and update

**Save and update** (Guardar y actualizar) copia esto en los otros chats:

- Opciones de generación y de contexto.
- Opciones de chat grupal.
- Interruptores de funciones y de comandos.
- Agentes y sus opciones.
- Ajustes de memoria y de resumen.
- Traducción.
- El diseño de ventanas.
- Las opciones de las variables del preset, solo en los chats que usan el mismo preset de prompt que la configuración de chat.

Cada chat conserva:

- Su conexión, su preset de prompt y su prompt personalizado.
- Su historia y sus personajes.
- Sus lorebooks y su fondo.
- Sus **Author's Notes** y su progreso.
- Su elección de qué comandos de Roleplay solo puede usar su narrador.
- Su elección de si Noodle puede usar sus mensajes.

Parámetros avanzados y la descripción de imágenes (activada o desactivada, y qué conexión describe las imágenes) solo cambian en los chats que usan la conexión de la configuración de chat, porque se configuran para esa conexión. Los horarios de los personajes solo cambian si se activaron o desactivaron en el chat desde el que guardas. Knowledge Retrieval, Knowledge Router, Lorebook Keeper y Expression Engine siguen activados o desactivados en cada chat como antes, con las mismas plantillas de prompt. Cada chat conserva su propia elección de fuentes, lorebook o sprites para ellos.

## Guías relacionadas

- [Descripción general de Chat Settings](chat-settings.md): los ajustes que guarda un perfil.
- [Editor de presets y administrador de prompts](../prompts/presets.md): presets de prompt que puede incluir un perfil.
- [Ventanas, paneles y diseños](windows-and-layouts.md): el diseño de ventanas que puede guardar un perfil.
- [Administrar tu lista de chats](managing-chats.md#applying-a-chat-setup-to-several-chats): aplicar un perfil a varios chats.
