# Descripción general de los lorebooks

Un lorebook (libro de trasfondo) es un conjunto de datos del mundo que la IA lee cuando sus palabras clave aparecen en el chat. Úsalo para lugares, facciones, trasfondos y reglas, para no tener que repetirlos en cada mensaje.

Cada lorebook contiene entradas. Una entrada tiene palabras clave disparadoras y un bloque de texto. Cuando una palabra clave aparece en el chat reciente, Marinara agrega el texto de la entrada al prompt, el texto que se envía al modelo para una respuesta. En otras herramientas, los lorebooks también se llaman World Info.

Por ejemplo, una entrada con la palabra clave `Eldoria` y el texto de abajo hace que la IA conozca la ciudad cada vez que alguien la menciona.

```text
Eldoria is a rainy port city ruled by a council of nine merchants.
```

La coincidencia por palabra clave funciona con cualquier modelo y no necesita configuración. Para hacer coincidir por significado en lugar de por palabras exactas, consulta [Búsqueda semántica para lorebooks](semantic-search.md).

## Crear un lorebook y agregar una entrada

1. Abre **Biblioteca** y luego **Lorebooks**. En una computadora, Biblioteca es la barra lateral de la derecha; en un teléfono o una tableta en vertical, es una página completa que se abre desde **Biblioteca** en la parte superior derecha.
2. Haz clic en **Nuevo lorebook** en la parte superior. Se abre un lorebook nuevo, sin guardar, como una página.
3. Escribe un **Name** (Nombre). Este campo es obligatorio.
4. Agrega una **Description** (Descripción) si quieres.
5. Elige una **Category** (Categoría). La predeterminada es **Other**. Si vas a vincular este lorebook a un personaje, elige **Character**, porque el selector del personaje solo muestra esa categoría.
6. Haz clic en **Guardar** en la parte superior. Antes de esto no se guarda nada. El lorebook se guarda y se abre como una página, con sus entradas a la izquierda. No hay pestañas: **Ajustes del libro**, arriba, contiene los ajustes de todo el lorebook.
8. Haz clic en **Nueva entrada** encima de la lista de entradas. La entrada nueva, llamada **Entrada nueva**, se abre en el editor de entradas. En una computadora ocupa el lado derecho de la página; en un teléfono o una tableta en vertical, se abre como una página completa.
9. Escribe un nombre en **Nombre**, como `Eldoria`.
10. En **Palabras clave principales**, escribe `Eldoria` y pulsa <kbd>Enter</kbd>.
11. En **Content** (Contenido), escribe el texto para la IA.
12. Haz clic en **Guardar** en la parte superior. Arriba dice **Cambios sin guardar** hasta que lo hagas y **Guardado** después.

Ahora la entrada se une al prompt cada vez que su palabra clave coincide. Para las palabras clave, la posición y el momento de activación, consulta [Entradas de lorebook: claves, posición y momento de activación](entries.md).

Si no funcionó: comprueba que el lorebook esté activo en el chat (consulta abajo), que su interruptor **Enabled** (Activado) esté activado y que la palabra clave aparezca en los últimos mensajes. Marinara solo revisa tantos mensajes como indica el ajuste **Scan depth** (Profundidad de análisis).

## Activar un lorebook en un chat

La IA recibe las entradas de un lorebook solo cuando el lorebook está activo en el chat abierto. Hay tres maneras.

| Manera | Dónde se configura | Activo en |
| --- | --- | --- |
| Global | El interruptor **Activo en todos los chats (global)** de **Ajustes del libro**, activado | Todos los chats |
| Vinculado | **Personajes vinculados** y **Personas vinculadas** en **Ajustes del libro**, o el editor de personajes o personas | Chats con ese personaje o persona |
| Agregado a un chat | **Ajustes del chat → Lorebooks**, o el botón de chat de una fila del panel **Lorebooks** | Solo ese chat |

Un lorebook no puede ser global y estar vinculado a la vez. Con el interruptor desactivado (**Desactivado: solo donde esté vinculado abajo**), el texto junto al interruptor indica dónde está activo, por ejemplo, **Not active anywhere yet** (Todavía no está activo en ningún lugar). Al activarlo, se borran sus vínculos con personajes y personas cuando guardas.

Para dar los mismos vínculos a otro lorebook, haz clic en **Copy links** (Copiar vínculos) en la pestaña **Overview** (Descripción general), abre el otro lorebook, haz clic en **Paste links** (Pegar vínculos) y guarda. Al pegar, se añaden a los vínculos que ya tiene ese lorebook.

Un lorebook activo también necesita tener activado su interruptor **Enabled**. Para los vínculos, consulta [Vincular lorebooks a personajes y personas](linking-to-characters.md).

## Los ajustes del libro

Abre un lorebook y haz clic en **Ajustes del libro** en la parte superior para configurar cómo se comporta todo el lorebook. Haz clic en **Guardar** después de cambiarlos.

| Ajuste | Qué hace | Predeterminado |
| --- | --- | --- |
| **Scan depth** | Cuántos mensajes recientes revisa Marinara en busca de palabras clave. 0 revisa el chat completo. | 2 |
| **Token budget** (Presupuesto de tokens) | La mayor cantidad de tokens que este lorebook puede agregar a una respuesta. 0 significa sin límite. | 2048 |
| **Entry limit** (Límite de entradas) | La mayor cantidad de entradas que este lorebook puede agregar a una respuesta. Rango de 1 a 1000. | 100 |
| **Profundidad máxima** | Pasadas extra para la recursión. Solo se muestra cuando **Recursive** (Recursivo) está activado. Rango de 1 a 10. | 3 |

Los tokens son pequeños fragmentos de texto que cuentan los modelos; en inglés, más o menos tres cuartos de una palabra. Para saber qué hace cada límite y qué significa la recursión, consulta [Presupuestos de tokens y recursión en lorebooks](token-budgets.md).

**Ajustes del libro** también tiene estos interruptores. **Activado** y **Activo en todos los chats (global)** son filas de ancho completo debajo de **Etiquetas**, con el interruptor a la derecha, como en Settings.

- **Activado** (**Entries can activate** (Las entradas pueden activarse)) activa o desactiva el lorebook completo. Está activado de forma predeterminada.
- **Activo en todos los chats (global)** activa el lorebook en todos los chats.
- **Recursive** permite que el texto de una entrada activada dispare más entradas. Está desactivado de forma predeterminada.
- **Vectors** permite que las entradas también coincidan por significado. Un lorebook nuevo empieza con el valor de **Vectors on for new lorebooks** (Vectores activado para los lorebooks nuevos) en **Settings → Advanced → Features** (Configuración → Avanzado → Funciones), desactivado de forma predeterminada, o con la opción que elegiste en la ventana **Create lorebook**. Las palabras clave funcionan de todos modos.

El panel **Semantic search (embeddings)** (Búsqueda semántica: embeddings), debajo de los interruptores, se explica en [Búsqueda semántica para lorebooks](semantic-search.md).

## Dar una imagen a un lorebook

La imagen aparece en la página **Lorebooks** (en la tabla y en las fichas de la galería) y en los selectores de lorebooks.

1. Abre el lorebook y haz clic en **Book settings** (Ajustes del libro). **Imagen** está junto a **Nombre** y **Categoría** (debajo en una ventana estrecha).
2. Haz clic en **Upload** (Subir) o **Replace** (Reemplazar) y elige un archivo, o haz clic en **Generate with AI** (Generar con IA) para crear una portada con tu conexión de generación de imágenes. **Generate with AI** aparece cuando configuras una.
3. Haz clic en **Adjust crop** (Ajustar recorte) o en la imagen pequeña. Arrastra el cuadrado sobre la imagen para elegir la parte que se muestra y arrastra sus esquinas para cambiar su tamaño.
4. Haz clic en **Save** (Guardar).

Una imagen nueva empieza sin recortar. Para quitar la imagen, abre **Ajustar recorte** y haz clic en **Eliminar**.

En el diseño clásico, la imagen está en la sección **Image** (Imagen), en la parte superior de la pestaña **Overview** del lorebook, con los mismos botones.

## La página Lorebooks

Abre **Library → Lorebooks** (Biblioteca → Lorebooks). En la parte superior están **Browse online** (Explorar en línea; lorebooks que puedes descargar de Chub, consulta [Importar y exportar lorebooks](import-export.md#download-a-lorebook-from-chub)), **Import** (Importar; consulta [Importar y exportar lorebooks](import-export.md)) y **New lorebook** (Nuevo lorebook). Debajo:

- **All kinds** (Todos los tipos) limita la lista a lorebooks **Global**, **World**, **Character**, **NPC** o **Spellbook**.
- **List** (Lista) y **Gallery** (Galería) alternan entre una tabla y fichas con imágenes.
- El menú de orden ofrece **Recently edited** (Editados recientemente), **A to Z** (De A a Z), **Z to A** (De Z a A) y **My order** (Mi orden).

Haz clic en un lorebook para abrirlo.

En una ventana muy ancha (unos 2560 píxeles o más), un panel lateral junto a la lista muestra el lorebook sobre el que está el puntero del ratón (o al que te desplazas con el teclado): sus entradas en una tabla con sus palabras clave, tokens y cuándo se activa cada una, y el texto de la entrada en la que hagas clic. Un clic en un lorebook, o <kbd>Enter</kbd>, lo abre, como en cualquier otra pantalla. Su editor queda centrado con el mismo ancho que las demás páginas de la Biblioteca. El panel tiene **Abrir editor**, **Abrir al lado** (vista dividida) y **Ocultar panel**. Consulta [el panel lateral](../characters/library-organization.md#very-wide-windows-the-side-panel).

### Organizar tus lorebooks

- **⋯** al final de una fila (o haz clic derecho en la fila) tiene **Etiquetas**, **Duplicate** (Duplicar), **Move to folder** (Mover a carpeta), **Export** (Exportar), **Select** (Seleccionar) y **Delete** (Eliminar). En una pantalla táctil, mantén pulsada la fila. **Duplicate** copia el lorebook con todas sus entradas y abre la copia. **Etiquetas** pone o quita una de las etiquetas de la página en el lorebook, y **Nueva etiqueta…** crea una nueva.
- Arrastra una fila por encima o por debajo de otra para establecer tu propio orden. El menú de orden cambia a **My order**.
- **New folder** (Nueva carpeta; el icono de carpeta junto al título) añade una carpeta de biblioteca. Arrastra un lorebook sobre ella o usa **Move to folder**. Estas carpetas son distintas de las carpetas de entradas que hay dentro de un lorebook. Haz clic en una carpeta para plegarla y usa su **⋯** para cambiarle el nombre o eliminarla. Al eliminar una carpeta, se conservan sus lorebooks.
- **Eliminar** mueve el lorebook a **Eliminados recientemente**, con **Deshacer** en el mensaje de confirmación. Restáuralo allí en un plazo de 30 días y volverá con sus entradas y sus vínculos con personajes y chats. Consulta [Eliminados recientemente](../chats/managing-chats.md#recently-deleted).
- **Select** (Seleccionar; el icono de marca junto al título) pone una casilla en cada fila. Elige lorebooks y luego usa la barra de la parte inferior: **Move to folder**, **On or off** (Activar o desactivar), **Export** (un archivo `marinara-lorebooks.zip`) o **Delete**.

## En el diseño clásico: el panel Lorebooks

El panel clásico muestra las mismas carpetas y el mismo orden en forma de lista. En la parte superior del panel, **Descargar** abre el Card Browser con los lorebooks descargables, y **Abrir biblioteca** abre la Lorebook Library, una vista de página completa de tus lorebooks con sus imágenes, descripciones y recuentos de entradas. Haz clic en un lorebook allí para verlo más grande; **Editar lorebook** abre el editor, y **Activo** activa o desactiva el lorebook para todos los chats.

Debajo hay dos botones.

- **Agregar** abre la ventana **Crear lorebook**.
- **Importar** abre la franja **Importar lorebook** en la parte superior de la página, con las opciones de importación y un botón **Examinar…**. Consulta [Importar y exportar lorebooks](import-export.md).

Debajo de los botones:

- **Search lorebooks** (Buscar lorebooks) filtra por nombre, descripción, nombres de personajes o personas vinculados y etiquetas. `tag:name` también funciona aquí.
- **Tags** (Etiquetas), junto al cuadro de búsqueda, muestra solo los lorebooks con todas las etiquetas que elijas, o **Untagged** (Sin etiquetas). Consulta [Etiquetas](../characters/library-organization.md#tags).
- **Sort order** (Orden) ofrece **Manual order** (Orden manual), **A-Z**, **Z-A**, **Newest**, **Oldest**, **Most tokens** (Más tokens) y **Fewest tokens** (Menos tokens). Los órdenes por tamaño usan el tamaño estimado de todas las entradas de un lorebook, incluidas las desactivadas, que también se muestra en cada fila. Con **Manual order**, arrastra los lorebooks a su lugar, o usa <kbd>Alt</kbd>+<kbd>Up</kbd> y <kbd>Alt</kbd>+<kbd>Down</kbd>.
- **Más acciones** (los tres puntos) tiene **Seleccionar lorebooks**, que activa la selección múltiple, para que puedas **Activar**, **Desactivar**, **Mover**, **Exportar** o **Eliminar** varios lorebooks a la vez.
- **New folder** (Nueva carpeta) crea una carpeta de biblioteca. Arrastra un lorebook sobre ella. En un teléfono, mantén pulsado el lorebook y luego arrástralo. Estas carpetas son distintas de las carpetas de entradas que hay dentro de un lorebook. Las carpetas pueden contener otras carpetas: consulta [Carpetas dentro de carpetas](../characters/library-organization.md#folders-inside-folders).

Cada fila tiene un botón que añade el lorebook al chat abierto, **Copiar** (duplica el lorebook) y **Eliminar**. Aparecen cuando pasas el cursor sobre la fila y en los teléfonos siempre están visibles. Un lorebook desactivado muestra una insignia **DESACT.**. Haz clic en la imagen para subirla o reemplazarla.

### Categorías

Una categoría es una etiqueta para tu biblioteca. No cambia cuándo se activa el lorebook. Las pestañas son **All** (Todos), **Active** (Activos: los lorebooks relevantes para el chat abierto), **World**, **Character**, **NPC**, **Spellbook** y **Other**. Puedes cambiar la categoría de un lorebook en **Ajustes del libro**, donde **Other** se llama **Uncategorized**.

## Guardar un conjunto de lorebooks

Un conjunto de lorebooks es un grupo de lorebooks con nombre que usas juntos, como los lorebooks de una ambientación. Eliges todo el grupo a la vez en lugar de cada lorebook. Un conjunto hace referencia a tus lorebooks y no los copia.

1. En la página **Lorebooks**, haz clic en **Conjuntos** (junto a **Libros**) y luego en **Nuevo conjunto**. En el panel clásico **Lorebooks**, haz clic en **Nuevo conjunto**; el conjunto nuevo se abre bajo **Conjuntos de lorebooks**.
2. Escribe un nombre en **Nombre del conjunto**.
3. Haz clic en **Choose lorebooks** (Elegir lorebooks) y marca los lorebooks del conjunto. Cada cambio se guarda automáticamente.

Para editarlo, haz clic en él en **Conjuntos de lorebooks**. **Eliminar conjunto** borra el conjunto y deja sus lorebooks en tu biblioteca. Al borrar un lorebook, sale de todos los conjuntos.

Elige un conjunto en **Usar un conjunto guardado**, encima de **Elegir lorebooks**. El campo aparece cuando tienes un conjunto, en estos lugares:

- **Más opciones → Lorebooks** en la página de configuración de un roleplay nuevo.
- Los lorebooks de fuentes fijas de un agente, como Knowledge Router. Consulta [Fuentes de conocimiento: agentes de recuperación y enrutamiento](../agents/knowledge-sources.md#choose-the-sources).

Elegir un conjunto sustituye los lorebooks seleccionados. Después puedes añadir o quitar lorebooks para ese chat o agente sin cambiar el conjunto guardado.

## Guías relacionadas

- [Entradas de lorebook: claves, posición y momento de activación](entries.md)
- [Presupuestos de tokens y recursión de los lorebooks](token-budgets.md)
- [Búsqueda semántica para lorebooks](semantic-search.md)
- [Vincular lorebooks a personajes y personas](linking-to-characters.md)
- [Importar y exportar lorebooks](import-export.md)
- [Fuentes de conocimiento: agentes de recuperación y de enrutamiento](../agents/knowledge-sources.md)
