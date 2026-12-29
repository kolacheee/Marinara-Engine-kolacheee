# Importar y exportar lorebooks

Importa lorebooks (libros de trasfondo) para traer datos del mundo desde archivos, y expórtalos para compartirlos o hacer una copia de seguridad. Esta guía cubre archivos individuales, muchos archivos a la vez y los cuatro formatos de exportación. Un lorebook es un conjunto de notas activadas por palabras clave que Marinara añade al prompt (las instrucciones enviadas a la IA) cuando aparece una palabra que coincide. Otras herramientas llaman a esta función World Info.

## Qué puedes importar

Marinara detecta el tipo de archivo por ti, y no necesitas una cuenta ni una API key (clave de API).

| Archivo | Qué es |
| --- | --- |
| `.json` | Un lorebook exportado desde Marinara, que conserva todos los campos y todas las carpetas, o un archivo de World Info de otra herramienta, como el World Info de SillyTavern o el formato "character-book" de las tarjetas de personaje V2. Marinara asigna sus campos a los suyos propios. |
| `.md` o `.csv` | Un archivo Markdown o CSV en el formato que exporta Marinara. Cada archivo se convierte en un lorebook nuevo con el nombre del archivo. Consulta [Importar entradas desde Markdown o CSV](#import-entries-from-markdown-or-csv) para ver el formato. |
| `.zip` | Varios de los archivos anteriores en un zip, como una exportación masiva. Marinara lo descomprime e importa cada archivo. |

## Importar un lorebook

1. Abre **Biblioteca → Lorebooks**.
2. Haz clic en **Importar** en la parte superior, entre **Explorar en línea** y **Nuevo lorebook**.
3. La franja **Importar lorebook** en la parte superior de la página muestra las opciones y los resultados de la importación. Configura las opciones si quieres, luego haz clic en **Examinar…** y elige tus archivos `.json`. En una computadora también puedes soltar archivos en el cuadro que dice **Suelta los archivos aquí**. (En el diseño clásico, el cuadro dice **Suelta uno o más archivos de lorebook aquí o haz clic para explorar**.) Puedes elegir varios a la vez y mezclar archivos de Marinara y World Info.
4. Espera hasta que la ventana se cierre sola. Un mensaje indica el nombre del lorebook o cuántos se importaron. Los nuevos lorebooks están en el panel **Lorebooks**.
5. Haz clic en **Close** (Cerrar). Los nuevos lorebooks están en la página **Lorebooks**.

Marinara conserva la fecha propia del archivo como fecha de creación.

Si no funcionó: lee el error junto al archivo. Un archivo que no es un lorebook, o que está dañado, falla por sí solo mientras los demás archivos se importan.

<a id="download-a-lorebook-from-chub"></a>

## Descargar un lorebook de Chub

Puedes importar lorebooks compartidos en [Chub](https://chub.ai/lorebooks) sin guardar antes un archivo. Si la app del teléfono ejecuta Marinara en el propio teléfono, **Download** aparece en gris y debes importar un archivo de lorebook en su lugar.

1. Abre **Library → Lorebooks** (Biblioteca → Lorebooks) y haz clic en **Browse online** (Explorar en línea) en la parte superior. (En el diseño clásico, abre el panel **Lorebooks** y haz clic en **Download** (Descargar).) El Card Browser se abre con el título **Browse lorebooks online** (Explorar lorebooks en línea).
2. Busca, ordena o filtra por etiquetas y luego haz clic en un lorebook. Su página muestra la descripción y sus primeras 30 entradas. Haz clic en una entrada para leerla.
3. En **Imported tags** (Etiquetas importadas), elige **All tags** (Todas las etiquetas), **No tags** (Sin etiquetas) o **Existing only** (Solo las existentes: solo las etiquetas que ya usan tus lorebooks).
4. Haz clic en **Import**. El lorebook, todas sus entradas, su imagen y las etiquetas que elegiste aparecen en la página **Lorebooks**.

Chub no puede filtrar los lorebooks para adultos, así que nunca se ocultan. Un lorebook cuyas etiquetas mencionan NSFW muestra una insignia **NSFW**, y su imagen permanece desenfocada mientras la casilla **NSFW** está desmarcada. Márcala para ver esas imágenes. Los lorebooks sin esa etiqueta no se desenfocan, sea cual sea su contenido.

## Después de importar

Un lorebook importado funciona con palabras clave de inmediato. Si usas la búsqueda semántica, vuelve a construir sus vectores. Consulta [Búsqueda semántica para lorebooks](semantic-search.md).

## Exportar un lorebook

1. En **Biblioteca → Lorebooks**, haz clic en un lorebook para abrirlo.
2. Haz clic en **⋯** en la parte superior de la página del lorebook y luego en **Exportar**.
3. En la ventana **Exportar lorebook**, elige un formato. Tu navegador descarga el archivo.

| Formato | Qué obtienes | Úsalo para |
| --- | --- | --- |
| **Marinara Native** | Todos los campos y carpetas de las entradas. El archivo termina en `.marinara.json`. | Mover un lorebook a otra instalación de Marinara. |
| **Compatible JSON** | Un archivo de World Info sin carpetas que termina en `.json`. Se descartan algunos detalles exclusivos de Marinara. | Otras herramientas de roleplay. |
| **Markdown** | Un encabezado `## Name` por entrada, con una línea `Keys:`. | Leer y editar en un editor de texto. |
| **CSV** | Una hoja de cálculo con las columnas name, keys, content, folder, enabled, constant y probability. | Editar muchas entradas en una hoja de cálculo. |

## Exportar muchos lorebooks a la vez

1. En la página **Lorebooks**, haz clic en **Seleccionar** (el icono de marca junto al título). En el panel clásico **Lorebooks**, haz clic en el icono de marca.
2. Marca cada lorebook que quieras.
3. Haz clic en **Export** (Exportar) en la barra de abajo. Se abre la ventana **Export lorebook** (Exportar lorebook).
4. Elige un formato. Tu navegador descarga un zip con un archivo por lorebook en ese formato, como `marinara-lorebooks.zip`.

Con un solo lorebook seleccionado, obtienes su archivo sin un zip. Para volver a traer un zip, impórtalo en la ventana **Import lorebook**. Usa **Marinara Native** para que vuelvan todos los campos y carpetas.

<a id="import-entries-from-markdown-or-csv"></a>

## Importar entradas desde Markdown o CSV

Puedes añadir entradas a un lorebook desde un archivo de texto Markdown o CSV, por ejemplo uno que editaste después de exportarlo.

1. Abre el lorebook, haz clic en **…** (**More actions**) en el encabezado del editor y luego en **Import entries from Markdown or CSV** (Importar entradas desde Markdown o CSV).
2. En la ventana **Import entries** (Importar entradas), haz clic en **Choose file** (Elegir archivo), o pega texto en el cuadro.
3. Comprueba **Format** (Formato). Marinara lo deduce a partir del texto.
4. Lee la vista previa. En Markdown, usa un encabezado `## Name` por entrada, una línea opcional `Keys: a, b` y luego el texto. En CSV, usa una fila de encabezado con name, keys y content, y las columnas opcionales folder, enabled, constant y probability. La vista previa muestra cuántas entradas están listas y enumera los errores y las advertencias por línea.
5. En **Import into** (Importar en), elige **This lorebook** (Este lorebook) o **New lorebook** (Nuevo lorebook). Para uno nuevo, escribe un nombre en **New lorebook name** (Nombre del nuevo lorebook).
6. En **When an entry name already exists** (Cuando ya existe el nombre de una entrada), elige **Skip the imported entry** (Omitir la entrada importada), **Import as a renamed copy** (Importar como copia renombrada) u **Overwrite the existing entry** (Sobrescribir la entrada existente).
7. Haz clic en el botón **Import**, que muestra el número de entradas.

Un aviso te indica cuántas entradas se añadieron, se sobrescribieron y se omitieron.

Si no funcionó: el botón permanece desactivado cuando el archivo tiene un error que afecta a todo el archivo, como que falten columnas obligatorias, o cuando ninguna entrada es válida. Corrige las líneas que enumera la vista previa.

## Importar una carpeta completa de SillyTavern

Para importar desde una carpeta completa de SillyTavern, con personajes, chats y presets (ajustes guardados), consulta [Importar desde SillyTavern](../data/importing-from-sillytavern.md).

## Guías relacionadas

- [Visión general de los lorebooks](overview.md)
- [Vincular lorebooks a personajes y personas](linking-to-characters.md)
- [Búsqueda semántica para lorebooks](semantic-search.md)
- [Importar desde SillyTavern](../data/importing-from-sillytavern.md)
