# Biblioteca de fondos

La biblioteca de fondos contiene todas las imágenes que pueden aparecer detrás de un chat: las que subes, las que Illustrator pinta para ti y el arte que viene con Marinara. Esta guía explica cómo elegir una imagen para un chat, importar, etiquetar, usar carpetas, establecer el fondo de Roleplay predeterminado y usar **Desenfoque del fondo**.

Para los fondos que cambian con la historia (el agente Background, los lugares fijados y las imágenes que siguen a un personaje), consulta [Fondos que siguen la historia](../roleplay/backgrounds.md). Para las imágenes que pinta Illustrator, incluidas las versiones con lluvia y nieve, consulta [Fondos creados por Illustrator](../media/scene-backgrounds.md).

Un fondo de chat se muestra en todos los modos de chat. En los chats de Conversation, el degradado de **Fondo de Conversation** se mantiene sobre la imagen, y **Conversation background image opacity** (Opacidad de la imagen de fondo de Conversation) fija con qué intensidad se ve. Consulta [Configuración de apariencia](appearance-settings.md).

## Dónde encontrarla

En un chat de Roleplay o de Game, abre **Ajustes del chat → Fondo**. Su selector fija el fondo de ese chat, también en un teléfono.

También puedes abrir **Configuración → Apariencia** y buscar la sección **Fondos**. Empieza con **Fondo del chat abierto** y termina con ese selector. Entre ambos están **Desenfoque del fondo**, **Superposiciones del tema**, **Opacidad de la imagen de fondo de Conversation**, **Fondo del chat detrás de los paneles laterales** y **Fondos en la lista de chats**.

El selector muestra una vista previa del fondo del chat abierto, o **Fondo predeterminado** cuando no hay ninguno elegido. Debajo, hasta tres fondos **Recientes** están a un toque. **Explorar la biblioteca** abre la ventana **Biblioteca de fondos**. Su botón muestra cuántos fondos tienes. En un teléfono no hay un botón aparte: toca la imagen, que muestra **Explorar la biblioteca** y el recuento, para abrir la biblioteca.

## Elegir un fondo para un chat

Antes de empezar: abre el chat que quieres cambiar. La imagen que elijas se aplica solo a ese chat.

1. Abre **Ajustes del chat → Fondo**, o haz clic en **Explorar la biblioteca** en **Configuración → Apariencia → Fondos**.
2. Haz clic en una imagen. Aparece una marca de verificación, se convierte en el fondo de este chat y la ventana se cierra.
3. Para volver al predeterminado, haz clic de nuevo en la imagen seleccionada, o haz clic en la X (**Clear selection**, Borrar la selección) de la vista previa.

Para usar tu propia imagen, impórtala primero (consulta [Importar un fondo](#import-a-background)).

## La biblioteca de fondos

La biblioteca combina las imágenes que subiste o que pintó Illustrator con el arte integrado que viene con Marinara. Cada imagen tiene una etiqueta.

| Etiqueta | Significado |
| --- | --- |
| **Mi subida** | Una imagen que subiste o que pintó Illustrator. Puedes renombrarla, etiquetarla y eliminarla. |
| **Integrado** | Una de las imágenes que Marinara pone en tu biblioteca al iniciarse por primera vez (Black, ancient_library, city_night y las demás). Puedes renombrarla, etiquetarla y eliminarla como las tuyas. |
| **Recurso del juego** | Arte de los paquetes de recursos del juego. Es de solo lectura: no se puede renombrar, etiquetar ni eliminar. |

Las opciones de **Filtrar por fuente**, **Todas las fuentes**, **Mis subidas**, **Imágenes integradas** y **Recursos del juego**, muestran cuántas imágenes contiene cada una.

En el selector del chat, tocar una imagen o hacer clic en ella la aplica a este chat; no hay un botón aparte para hacerlo.

<a id="import-a-background"></a>

### Importar un fondo

1. En la ventana **Biblioteca de fondos**, busca **Importar fondos** junto al cuadro de búsqueda.
2. Tócalo o haz clic en él y elige archivos de imagen. Puedes elegir varios a la vez. En una computadora también puedes soltar archivos sobre él.
3. Espera. Muestra **Importing…** mientras trabaja.

Las nuevas imágenes aparecen en la cuadrícula con la etiqueta **My upload**.

Cada archivo debe ser JPG, PNG, GIF, WebP o AVIF, de hasta 20 MB. Marinara comprueba lo que contiene el archivo, no su nombre. Un archivo que no es una imagen y que se renombra a `.png` se rechaza.

### Buscar y filtrar

- **Search backgrounds** (Buscar fondos) filtra por nombre, etiqueta u origen. Una línea de recuento muestra cuántos coinciden, por ejemplo "3 of 20 backgrounds". Haz clic en la X del cuadro para borrarlo.
- **Sort backgrounds** (Ordenar fondos) ofrece **Manual order** (Orden manual), **A-Z**, **Z-A**, **Newest** (Más recientes) y **Oldest** (Más antiguos). Con **Manual order**, arrastra para reordenar, o pulsa <kbd>Alt</kbd>+<kbd>Up</kbd> o <kbd>Alt</kbd>+<kbd>Down</kbd> en una imagen que tenga el foco.
- Las fichas de carpeta **All folders** (Todas las carpetas), **Favorites** (Favoritos) y **Unfiled** (Sin archivar), más una ficha por cada carpeta, filtran por carpeta.
- En las etiquetas, **Todas** borra los filtros de etiquetas. Expande **Etiquetas** y elige una o más etiquetas. Con **Todas (AND)**, la opción predeterminada, una imagen debe tener todas las etiquetas elegidas. Con **Cualquiera (OR)**, basta con una.

- **Versiones** (el botón de capas) aparece cuando la biblioteca tiene versiones de una imagen según el clima o la hora del día. Desactivado, esas versiones quedan debajo de su imagen original. Activado, cada una es una imagen propia en la cuadrícula, con su propio menú **⋯**. Consulta [Fondos creados por Illustrator](../media/scene-backgrounds.md).

Haz clic en la estrella de una imagen para añadirla a tus favoritos. No cambia el fondo predeterminado.

<a id="find-pictures-by-what-they-show"></a>

### Buscar imágenes por lo que muestran

Cuando tu modelo de **Embeddings** lee imágenes, como el modelo integrado Nemotron-3.5-Embed-1B (consulta [Modelo de embeddings integrado](../connections/providers-reference.md#built-in-embedding-model)), **Biblioteca → Recursos → Fondos** encuentra imágenes por lo que muestran, no solo por su nombre y etiquetas.

- Escribe unas palabras, como `rainy rooftop`. Después de las imágenes cuyo nombre o etiquetas coinciden, una línea **Pictures that look like "rainy rooftop"** (Imágenes que se parecen a "rainy rooftop") enumera las que lo muestran, aunque se llamen `IMG_2041.png`. Tus filtros de origen, carpeta, etiquetas y favoritos siguen aplicándose.
- Para encontrar copias e imágenes parecidas a una imagen, abre su menú **⋯** y elige **Find similar** (Buscar similares). La imagen aparece primero, seguida de las que más se le parecen. Una imagen que probablemente sea la misma se marca como **Same picture?** (¿La misma imagen?). Haz clic en **Fondos** en la parte superior para volver.

Marinara lee cada imagen una vez, en segundo plano, a partir de que abres la página. Esto tarda unos 10 a 15 segundos por imagen con un procesador, así que una biblioteca grande tarda un rato la primera vez. Con un modelo de Embeddings que no lee imágenes, no aparece nada de esto.

La línea **Find by picture** (Buscar por imagen) debajo de la barra de herramientas muestra cuántas imágenes se han leído y te permite elegir cuándo se leen:

- **Read new pictures automatically** (Leer imágenes nuevas automáticamente), el valor predeterminado, lee cada imagen que aún no se haya leído en cuanto algo las necesita. **Read pictures only when I ask** (Leer imágenes solo cuando lo pida) no lee nada por su cuenta.
- **Read all now** (Leer todas ahora) lee cada imagen que aún no se haya leído. Para leer algunas, abre el menú **⋯** de una carpeta y elige **Read pictures in this folder** (Leer imágenes de esta carpeta), o el menú **⋯** de una imagen y elige **Read this picture now** (Leer esta imagen ahora).
- **Pausar** se detiene después de la imagen que se está leyendo: la línea muestra "se pausará después de esta imagen" hasta que termina y luego "en pausa". **Reanudar** continúa con las demás. Leer una carpeta o una imagen desde su menú **⋯** también reanuda la lectura.

Mientras se leen imágenes, la barra superior muestra **Working** (Trabajando). Haz clic para ver qué se está ejecutando y con qué modelo. La misma lista muestra otros trabajos que el Engine hace por su cuenta; consulta [Orientarte por la app](../home/welcome.md#finding-your-way-around). Desaparece cuando no se ejecuta nada.

### Organizar los fondos en carpetas

Las carpetas organizan la biblioteca sin mover ni ocultar los archivos de imagen.

1. Haz clic en **Nueva carpeta**, escribe un nombre y haz clic en **Añadir**.
2. Toca el botón **Move to folder** (Mover a una carpeta) de una imagen y elige la carpeta. O arrastra la imagen sobre una ficha de carpeta. En un teléfono o una tableta, mantén pulsada la imagen y luego arrástrala.
3. Para devolver una imagen, arrástrala sobre **Unfiled**.
4. Selecciona una ficha de carpeta para mostrar los botones del lápiz (**Rename folder**, Renombrar la carpeta) y de la papelera (**Delete folder**, Eliminar la carpeta).

Eliminar una carpeta devuelve sus imágenes a **Unfiled** y no las elimina. Las carpetas se guardan en el servidor y se incluyen en las copias de seguridad. El agente **Background** sigue viendo todos los fondos, incluidos los que están en carpetas.

### Renombrar un fondo

Solo puedes renombrar las imágenes **My upload**.

1. Haz clic en el lápiz (**Rename background**, Renombrar el fondo) de la imagen.
2. Escribe el nuevo nombre. No necesitas la extensión del archivo.
3. Haz clic en **Save** (Guardar).

<a id="tag-a-background"></a>

### Etiquetar un fondo

Solo puedes etiquetar las imágenes **My upload**.

1. Haz clic en el icono de etiqueta (**Edit tags**, Editar etiquetas) de la imagen.
2. Escribe una etiqueta en **Add tag…** (Añadir etiqueta…). Marinara sugiere etiquetas que usaste antes.
3. Pulsa <kbd>Enter</kbd> o haz clic en **Add**.

Para quitar una etiqueta, haz clic en ella mientras editas las etiquetas.

Las etiquetas están en minúsculas y pueden contener letras, números, espacios, guiones y guiones bajos, hasta 40 caracteres cada una.

Etiqueta las imágenes con los lugares que muestran, como `guest bedroom` o `harbor tavern`. El agente **Background** (Fondo) lee las etiquetas al elegir, e Illustrator reutiliza una imagen cuya etiqueta de dos o más palabras nombre el lugar de la historia en vez de pintar una nueva (las etiquetas de una sola palabra no cuentan para esto). Consulta [Reutilizar imágenes que ya tienes](../media/scene-backgrounds.md#reusing-pictures-you-already-have).

### Descargar un fondo

Haz clic en el icono de descarga (**Download background**, Descargar fondo) de cualquier imagen, incluidas las integradas. En **Biblioteca → Recursos**, es **Exportar** en el menú **⋯** de la imagen. En un iPhone o iPad, se abre la hoja para compartir. Si no se abre, toca **Save file** (Guardar archivo) en el mensaje que aparece.

### Eliminar un fondo

Solo puedes eliminar las imágenes **My upload**.

1. Haz clic en el icono de la papelera (**Delete background**, Eliminar el fondo) de la imagen.
2. Confirma.

Si era el fondo del chat actual o el fondo de Roleplay predeterminado, Marinara vuelve al predeterminado integrado.

## Establecer un fondo de Roleplay predeterminado

El fondo de Roleplay predeterminado es la imagen con la que empieza cada chat de Roleplay nuevo.

1. En la ventana **Biblioteca de fondos**, busca la imagen.
2. Haz clic en su icono del pin (**Set as default for new Roleplay chats**, Establecer como predeterminado para los chats de Roleplay nuevos).

La miniatura muestra una etiqueta **Default** (Predeterminado). Para deshacerlo, haz clic de nuevo en el pin de esa imagen, o haz clic en **Reset Roleplay default** (Restablecer el predeterminado de Roleplay) encima de la cuadrícula. Ese botón solo aparece cuando tu predeterminado difiere del integrado.

## Desenfoque del fondo

**Desenfoque del fondo** suaviza el fondo detrás del chat para que el texto sea más fácil de leer. Se aplica a los fondos de todos los modos de chat.

1. En la sección **Backgrounds**, busca el control deslizante **Desenfoque del fondo**.
2. Arrástralo de 0 a 24. Un valor más alto significa más desenfoque.

En 0 se lee **Off** y los fondos se mantienen nítidos. El predeterminado es 0.

## Dónde se guardan tus elecciones de fondo

| Ajuste | Dónde se guarda |
| --- | --- |
| El fondo de un chat | Con ese chat en el servidor. La ves en cualquier dispositivo donde abras el chat. |
| Las carpetas y sus asignaciones | En el servidor, con la biblioteca. |
| El fondo de Roleplay predeterminado y **Desenfoque del fondo** | Por dispositivo. No se sincronizan entre navegadores ni dispositivos. |

Para el modelo de sincronización completo, consulta [Configuración de apariencia](appearance-settings.md).

## Guías relacionadas

- [Fondos que siguen la historia](../roleplay/backgrounds.md): el agente Background, los lugares fijados y los fondos de galería.
- [Fondos creados por Illustrator](../media/scene-backgrounds.md): fondos pintados y versiones según el clima. También van a parar a esta biblioteca.
- [Configuración de apariencia](appearance-settings.md): la pestaña Appearance completa.
