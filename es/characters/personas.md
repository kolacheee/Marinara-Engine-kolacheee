# Personas

Una persona es la tarjeta de personaje que te representa en un chat: tu nombre, tu descripción y otros datos opcionales. Marinara los envía en cada prompt (las instrucciones enviadas a la IA) para que la IA sepa con quién está hablando. Puedes tener muchas personas y elegir una por chat. Para usar una, consulta [Elegir tu persona en un chat](choosing-your-persona.md).

## Crear una persona

1. Abre **Biblioteca** y luego **Personas**.
2. Haz clic en **Nueva persona** arriba. Se abre una persona nueva sin guardar como una página. (La tarjeta **Nueva persona** de la cuadrícula también ofrece una plantilla.)
3. Opcionalmente, haz clic en **Elegir avatar** para añadir una imagen, como al crear un personaje.
4. Escribe un **Nombre**. Es el único campo obligatorio.
5. Escribe tu **Descripción**: tu nombre, tu aspecto y cómo actúas.
6. Haz clic en **Guardar** en la parte superior. No se guarda nada antes de esto.

La persona se guarda y se abre en el Persona Editor, donde puedes completar el resto. En la distribución clásica, **Nueva persona** abre la ventana **Crear persona**.

Después, elígela en el chat donde quieras usarla. Consulta [Elegir tu persona en un chat](choosing-your-persona.md).

## Qué hace una persona

Marinara envía tu persona a la IA en cada prompt. Elige **None** (Ninguna) en un chat para no enviar ninguna persona. Sin persona, la IA te llama "User" (Usuario).

El macro `{{user}}` es un marcador de posición. Marinara lo reemplaza por el nombre de la persona antes de enviar el prompt. Si tu persona se llama Alex, `{{user}}` se convierte en Alex. Consulta [Macros](../prompts/macros.md).

## La página Personas

Abre **Biblioteca → Personas**. Funciona como la [página Personajes](library-organization.md#the-characters-page): tarjetas de retrato, **Importar**, **Nueva persona** (en blanco o a partir de una plantilla), un cuadro de búsqueda, el menú de orden (**De A a Z**, **De Z a A**, **Recientes**, **Más recientes**, **Más antiguos**, **Más tokens**, **Menos tokens**, **Mi orden**) y los tamaños de tarjeta. A diferencia de la página Personajes, no tiene botón **Etiquetas**. En **Vista de lista**, haz clic en una tarjeta para abrir la persona en el editor de personas. En **Vista de cuadrícula**, haz clic en una imagen para ver la persona más grande y luego en **Editar persona** para abrir el editor.

Aquí funcionan las mismas herramientas que en la página Characters: **⋯** en una tarjeta, con **Duplicate** (Duplicar), **Move to folder** (Mover a una carpeta), **Export** (Exportar), **Select** (Seleccionar) y **Delete** (Eliminar); arrastrar tarjetas a **My order**; **New folder** (Nueva carpeta) (las carpetas pueden contener otras carpetas: consulta [Carpetas dentro de carpetas](library-organization.md#folders-inside-folders)); y **Select** para exportar o eliminar muchas personas a la vez como `marinara-personas.zip`. Consulta [Acciones de una tarjeta](library-organization.md#a-cards-actions).

## En el diseño clásico: el panel Personas

El panel clásico **Personas** muestra las mismas carpetas y el mismo orden en forma de lista. Haz clic en una fila para abrir esa persona en el Persona Editor.

| Control | Qué hace |
| --- | --- |
| **Descargar** | Abre el [Card Browser](bot-browser.md), donde también puedes encontrar personas en PlotLight. |
| **Abrir biblioteca** | Abre la Persona Library a página completa, con la misma cuadrícula y vista previa que la Character Library. |
| **New** | Crea una persona. |
| **Import** (Importar) | Abre la ventana **Importar persona**. |
| **Select** (Seleccionar) | Activa el modo de selección para eliminar y exportar en lote. |
| Cuadro de búsqueda | Texto de marcador de posición **Search personas/tags** (Buscar personas/etiquetas). Coincide con el nombre, la descripción, el comentario y las etiquetas. Para las búsquedas por etiquetas, consulta [Búsqueda](library-organization.md#search). |
| Menú desplegable de orden | **Manual order** (Orden manual), **A-Z**, **Z-A**, **Newest** (Más recientes), **Oldest** (Más antiguas), **Most tokens** (Más tokens) o **Fewest tokens** (Menos tokens), por tamaño estimado, que también se muestra en cada fila. |
| **Nueva carpeta** | Crea una carpeta. |
| **Tags** (Etiquetas) | Despliega la lista de etiquetas para filtrar. |

En **Orden manual**, arrastra una fila, o pulsa <kbd>Alt</kbd>+<kbd>Up</kbd> o <kbd>Alt</kbd>+<kbd>Down</kbd> en una fila con el foco. En una pantalla táctil, mantén pulsada una fila para tomarla. Pasa el cursor sobre una fila para ver **Duplicar** y **Eliminar**. Si tienes muchas personas, el panel carga más a medida que te desplazas. Si no tienes ninguna, el panel dice **Todavía no hay personas**.

## El editor de personas

El editor de personas se abre como una página en su propia pestaña. La ruta de arriba muestra **Biblioteca › Personas ›** y el nombre de la persona; haz clic en **Personas** para volver a la lista. La parte superior de la página tiene:

- **Guardar**. Indica **Guardado** cuando no hay nada que guardar, y **Cambios sin guardar** con un botón **Guardar** después de que cambies algo. <kbd>Ctrl</kbd>+<kbd>S</kbd> (<kbd>Cmd</kbd>+<kbd>S</kbd> en una Mac) también guarda. **Guardar** conserva el número de versión de la persona.
- **Guardar versión**. La flecha junto a **Guardar** abre **Guardar** y **Guardar versión**, que aumenta el número de versión un paso (1.0 → 1.1), como en el [Character Editor](creating-and-editing-characters.md). <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>S</kbd> (<kbd>Shift</kbd>+<kbd>Cmd</kbd>+<kbd>S</kbd> en una Mac) hace lo mismo.
- El menú **⋯** (**Más acciones**), con **Pregúntale a Professor Mari**, **Exportar persona**, **Mover a Personajes**, **Añadir persona como personaje**, **Duplicar** y **Eliminar**.

A la izquierda están el avatar (**Añadir una imagen** y **Subir**; si tienes configurada una conexión de generación de imágenes, un botón de varita también genera una), un campo de título o comentario para una etiqueta corta como `Modern AU version`, las etiquetas, **Pregúntale a Professor Mari** y **Ayúdame a rellenar esto**.

Nada se guarda por sí solo. Si sales del editor con cambios sin guardar, Marinara pregunta primero: **Guardar**, **No guardar** o **Seguir editando**.

**En esta persona** enumera las partes de la persona: **Tarjeta** (con **Descripción**), **Lorebook de la persona** y **Detalles**. Haz clic en una para saltar a ella. Las demás partes tienen un **+**: **Imágenes**, **Colores**, **Perfil de Conversation**, **Estadísticas de Roleplay** y **Game Mode**. Haz clic en una para añadirla a la página.

En una ventana muy ancha, el editor de personas tiene el mismo **Inspector** junto a los campos que el Character Editor (consulta [El Inspector en una ventana muy ancha](creating-and-editing-characters.md#the-inspector-on-a-very-wide-window)). Su **Vista previa** muestra la **Descripción**, la **Personalidad**, la **Apariencia** y el **Trasfondo** de la persona, con `{{user}}` como nombre de la persona, y **Chats con esta persona**.

El editor de personas funciona como el [Character Editor](creating-and-editing-characters.md). Las notas de abajo cubren lo que cambia.

| Parte | Notas propias de las personas |
| --- | --- |
| **Detalles** | Datos de identidad y de biblioteca. Consulta la lista debajo de esta tabla. |
| **Tarjeta** | Consulta [Tarjeta](#card) más abajo. |
| **Perfil de Conversation** | Campos que solo se usan en el modo Conversation. Consulta [Perfiles de Conversation Mode](../conversation/profiles.md). |
| **Lorebook** | Adjunta entradas de lorebook (libro de trasfondo) que se activan cuando esta persona está en el chat. Consulta [Descripción general de los lorebooks](../lorebooks/overview.md). |
| **Imágenes** | **Hoja de personaje**, **Sprites** (arte de pie para Game y Roleplay, con **Expresiones faciales**, **Cuerpo entero**, **Clips** y **Subir carpeta**) y **Galería** (imágenes y videos de referencia, con **Subir imágenes de la persona** y **Subir videos de la persona**). Consulta [Sprites de personaje](sprites.md) y [Galerías de personajes y personas](galleries.md). |
| **Colors** (Colores) | Colores del nombre, del diálogo y del cuadro de mensaje. Consulta [Colores del personaje y Estadísticas de Roleplay](colors-and-stats.md). |
| **Estadísticas de Roleplay** y **Game Mode** | Barras de estado, atributos RPG y bloques de Game Mode. Consulta [Estadísticas de Roleplay y Game Mode](#roleplay-stats-and-game-mode) más abajo. |

**Detalles** muestra:

- **Persona ID** (ID de persona), con **Copy** (Copiar).
- El recorte del avatar.
- **Name** y **Creator** (Creador).
- **Other names** (Otros nombres), apodos, nombres completos o títulos que también usa la persona. Los chats de Roleplay pueden colorearlos con el color del nombre; consulta [Colorear tu nombre en los mensajes](choosing-your-persona.md#color-your-name-in-messages).
- **Phonetic name** (Nombre fonético), que solo se usa cuando el texto a voz (text-to-speech) lee tu nombre.
- **Título / comentario**, una etiqueta corta.
- **Version** (Versión), con `1.0` como valor predeterminado y un interruptor **Historial de versiones**.
- **Tags**.
- **Notas del creador**, que nunca se envían a la IA.

<a id="card"></a>

### Tarjeta

**Tarjeta** contiene los campos que te describen ante la IA. **Descripción** siempre se muestra; los demás campos empiezan como botones **+** debajo. Cada campo muestra una estimación del recuento de tokens (fragmentos de texto).

| Campo | Qué escribir | Se envía a la IA |
| --- | --- | --- |
| **Summary** (Resumen) | Una descripción general para la biblioteca y las vistas previas. | No |
| **Description** | Tu identidad y tu rol generales. | En cada prompt |
| **Personality** (Personalidad) | Temperamento, comportamiento, hábitos de habla. | Sí |
| **Backstory** (Trasfondo) | Historia, origen, relaciones. | Sí |
| **Appearance** (Apariencia) | Aspecto, ropa, detalles visuales. | Sí |
| **Scenario** (Escenario) | Tu situación predeterminada en los roleplays. | Sí |
| **Resumen público** | La tarjeta sin sus partes privadas. | Solo mediante `{{personaPublicFace}}`, o con la fuente **Persona** de un agente en **Resumen público** |
| **Diálogo de ejemplo** | Intercambios de muestra. Sepáralos con `<START>`. Usa `{{user}}` para tu persona y `{{char}}` para el otro personaje. | Sí |

La pestaña **Etiquetas de imagen** de **Apariencia**, con sus **Etiquetas negativas**, y **Resumen público** funcionan igual que en los personajes. Consulta [Tarjeta](creating-and-editing-characters.md#card). Un chat de Roleplay también puede enviar tu **Resumen público** en lugar del resto de tu tarjeta. Consulta [Enviar solo tu resumen público](choosing-your-persona.md#send-only-your-public-summary). Los cuadros de texto admiten macros.

Estas funciones son iguales que en los personajes, pero con la persona como sujeto:

- El botón de varita encima de cada campo lo escribe por ti. Consulta [Escribir un campo de la tarjeta con la varita](creating-and-editing-characters.md#write-a-card-field-with-the-wand).
- El **Vestuario**, en **Apariencia**, contiene atuendos y transformaciones que un chat puede elegir en **Ajustes del chat → Vestuario**. Consulta [Vestir a un personaje con el vestuario](creating-and-editing-characters.md#dress-a-character-with-the-wardrobe).
- **Añadir campo alternativo**, debajo de cada campo, da a los chats seleccionados una versión distinta. La lista **Active in** (Activo en) solo muestra los chats que usan esta persona, y las asignaciones se pausan cuando un chat elige otra persona. Puedes poner nombre a cada alternativa y cambiar entre ellas desde **Ajustes del chat → Alternativas de campos de la tarjeta**. Consulta [Usar un campo alternativo en chats seleccionados](creating-and-editing-characters.md#use-an-alternate-field-in-selected-chats).
- **Historial de versiones** está en **Detalles**. Antes de tu primera edición dice `Previous persona states will appear here after the next edit.` **Reset** (Restablecer) elimina todas las instantáneas y establece la versión en 1.0. Consulta [Historial de versiones](creating-and-editing-characters.md#version-history).

<a id="roleplay-stats-and-game-mode"></a>

### Estadísticas de Roleplay y Game Mode

**Estadísticas de Roleplay** tiene dos bloques separados. Ambos alimentan el HUD, el panel de estadísticas que se muestra en pantalla durante un chat.

- **Activar estadísticas de la persona** activa las barras de estado, indicadores de necesidades como el hambre y el ánimo. Un bloque recién activado empieza con Satiety, Energy, Hygiene y Mood, cada una en 100 de 100. El agente **Persona Stats** las ajusta a medida que avanza la historia.
- **Activar estadísticas de Roleplay** activa los Pools (barras como HP y MP) y los Attributes (números como la fuerza). Ambos se explican en [Colores del personaje y Estadísticas de Roleplay](colors-and-stats.md). Un bloque recién activado empieza con HP y MP en 100 de 100 y STR, DEX, CON, INT, WIS y CHA en 10. Se envían con la persona para el combate y Game Mode, y para las tiradas opcionales. Los agentes no los actualizan.

Los **Campos personalizados del tracker** son campos de texto que los trackers mantienen al día, como las heridas. Consulta [Campos personalizados del tracker](colors-and-stats.md#tracker-custom-fields).

En **Game Mode**, un bloque **Icono de Game Mode** define la imagen de tu ficha en un combate de Game Mode. Consulta [Icono de Game Mode](colors-and-stats.md#game-mode-icon). Cuando hay instalado un conjunto de reglas de Game Mode (un conjunto de reglas para juegos de estilo de mesa), un bloque **Fichas de conjuntos de reglas** contiene tu configuración inicial para él. Consulta [Fichas de conjuntos de reglas](colors-and-stats.md#ruleset-sheets). Los valores que estableces son los predeterminados de inicio para los chats nuevos.

## Importar y exportar personas

Para importar, haz clic en **Importar** en la página **Personas**. La ventana **Importar persona** acepta archivos `.marinara` y `.json`, y varios a la vez. Un archivo de Marinara restaura todos los datos, los sprites y la estructura de la galería. Un archivo JSON genérico de otra herramienta se mapea campo por campo en una persona nueva. El nombre es obligatorio. Cada archivo muestra una marca de éxito o de fallo.

Para exportar, haz clic en **⋯** y luego en **Exportar persona** en el editor, o usa **Exportar** en el modo de selección. La ventana **Exportar persona** ofrece dos formatos:

| Formato | Qué obtienes |
| --- | --- |
| **Nativo de Marinara** | Todos los datos de persona de Marinara, los sprites y los lorebooks adjuntos. Úsalo para mover una persona entre instalaciones de Marinara. |
| **Compatible JSON** (JSON compatible) | Solo los campos simples de la persona, para otras herramientas. |

Una exportación en lote descarga un solo zip con un archivo por persona.

## Duplicar o eliminar una persona

Para duplicar, haz clic en **Duplicar** en una fila o en **Duplicar** en el menú **⋯** del editor. La copia se llama "{original name} (copy)" y conserva todos los campos de tarjeta, colores, estadísticas y campos de convo. Ningún chat cambia de persona.

Para eliminar, haz clic en **Eliminar** en una fila o en el menú **⋯** del editor, y luego confirma. La persona se mueve a **Eliminados recientemente**, y el mensaje de confirmación tiene **Deshacer**. Puedes restaurarla desde [Eliminados recientemente](../chats/managing-chats.md#recently-deleted) durante 30 días. Para abrirlo, haz clic en **Eliminados recientemente** (la papelera con una flecha de restauración) en la parte superior de la lista de chats, o ve a **Configuración → Datos → Eliminados recientemente** y elige **Personas** en su menú **Mostrar**. Para eliminar muchas, haz clic en **Más acciones** (**⋯**) y luego en **Seleccionar personas**, marca las personas y usa **Eliminar** en la barra de selección. Si una eliminación falla, esas personas siguen seleccionadas para que puedas volver a intentarlo.

<a id="move-a-card-between-characters-and-personas"></a>

## Mover una tarjeta entre Personajes y Personas

**Mover a Personajes**, en el menú **…** del Persona Editor, y **Mover a Personas**, en el del Character Editor, mueven la misma tarjeta a la otra biblioteca. No se copia nada. La tarjeta conserva sus chats, su galería, sus versiones, sus lorebooks y su voz, y el editor sigue abierto en ella.

- Primero se guardan los cambios sin guardar. Si el guardado falla, la tarjeta se queda donde está.
- Cada biblioteca tiene sus propias carpetas, así que la tarjeta se quita de las carpetas en las que estaba.
- Un mensaje ofrece **Undo** (Deshacer) durante unos segundos. Devuelve la tarjeta a las carpetas en las que estaba antes.
- Professor Mari sigue siendo un personaje.
- Si interpretas la tarjeta en un chat, la sigues interpretando después del traslado. Sus lorebooks, su atuendo
  y su historial de mensajes en ese chat se conservan.
- Una partida existente conserva a su jugador después de un traslado. Para una partida nueva, solo puedes elegir un jugador de entre tus personas.

Para conservar la tarjeta y crear una copia independiente en la otra biblioteca, usa **Añadir persona como personaje** o **Importar personaje como persona**.

## Añadir una persona como personaje

**Añadir persona como personaje**, en el menú **⋯** del editor, crea una tarjeta nueva entre tus personajes. Copia los campos de la tarjeta y el avatar, pero no la galería ni la hoja de personaje. Vuelve a configurar tres cosas en la tarjeta nueva: el recorte del avatar, un **Icono de Game Mode** tomado de la galería y los chats que usan un campo alternativo. La persona queda como estaba. Para editar la tarjeta nueva, consulta [Crear y editar personajes](creating-and-editing-characters.md).

## Guías relacionadas

- [Elegir tu persona en un chat](choosing-your-persona.md)
- [Colores del personaje y Estadísticas de Roleplay](colors-and-stats.md)
- [Crear y editar personajes](creating-and-editing-characters.md)
- [Perfiles de Conversation Mode](../conversation/profiles.md)
- [Macros](../prompts/macros.md)
