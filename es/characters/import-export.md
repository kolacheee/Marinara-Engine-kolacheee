# Importar y exportar tarjetas de personaje

Una tarjeta de personaje es un archivo que contiene un personaje: nombre, descripción, personalidad, saludos y a menudo una imagen de avatar. Importa tarjetas para añadir personajes de otras apps y sitios. Exporta tus propios personajes para hacer una copia de seguridad o compartirlos.

<a id="importing-a-character"></a>

## Importar un personaje

Antes de empezar: ten un archivo de tarjeta de personaje en tu dispositivo. Si prefieres buscar tarjetas en internet, consulta [Explorador de tarjetas](bot-browser.md).

1. Abre **Biblioteca** y luego **Personajes**.
2. Haz clic en **Importar** en la parte superior. La franja **Importar personaje** aparece en la parte superior de la página, encima de tus tarjetas, con las opciones de importación.
3. Configura las opciones de importación en la franja si quieres, luego haz clic en **Examinar…** y elige tus archivos. Puedes elegir varios y mezclar los tipos. Las opciones se aplican a cada archivo de este lote. También puedes soltar archivos sobre la franja. Para importar desde una página de Chub o JannyAI, pega su enlace en **Enlace** y haz clic en **Abrir**: la tarjeta se abre en [Explorar en línea](bot-browser.md#open-a-card-from-a-link), donde **Importar** la descarga.
4. Espera la lista de resultados en la franja. Cada archivo muestra una marca verde, o una marca roja con un error. El texto es `Imported "Name"`, `Imported "Name" with its embedded lorebook` o `Imported "Name" without creating the embedded lorebook`.
5. Cada personaje importado tiene **Abrir** (su editor) e **Iniciar un chat** debajo de su línea, y también aparece un mensaje con **Abrir** cuando se importa una sola tarjeta. O busca el nuevo personaje en **Personajes**. Haz clic en **Cerrar** o en **×** para ocultar la franja.

La ventana sigue abierta con una lista de resultados cuando algo necesita tu atención: un archivo falló (una marca roja con un error), omitiste una tarjeta, no se pudo crear un lorebook integrado o **Split description into fields** movió texto.

Marinara acepta cuatro tipos de archivo:

| Tipo de archivo | Qué es |
| --- | --- |
| **.json** | Una tarjeta guardada como texto. Las exportaciones de Marinara (`.marinara.json`) también son archivos .json. |
| **.png** | Una imagen de tarjeta con los datos de la tarjeta ocultos dentro de la imagen. |
| **.charx** | Un paquete de tarjeta guardado como archivo zip. |
| **.marinara** | Un archivo de exportación de Marinara. |

Una exportación de Marinara conserva el mayor detalle. Los otros tipos vienen de SillyTavern, Chub, Risu y herramientas similares.

Si no funcionó: lee el mensaje rojo junto al archivo. Los demás archivos del lote se importan igualmente.

<a id="import-options"></a>

### Opciones de importación

| Opción | Valores |
| --- | --- |
| **Etiquetas de la tarjeta** | **Todas** (predeterminado): conserva todas las etiquetas. |
| | **Ninguna**: las omite. |
| | **Existing only** (Solo las existentes): conserva las etiquetas que ya están en tu biblioteca. |
| **Scripts regex** | **Este personaje** (predeterminado): las reglas se ejecutan para este personaje. |
| | **Global**: las reglas van a **Library → Regex scripts** (Biblioteca → Scripts regex), **Presets → Regexes** en el diseño clásico, y pueden ejecutarse en varios chats. |
| **Lorebooks** | **Preguntar** (predeterminado): pregunta cuando una tarjeta tiene un lorebook integrado. Consulta más abajo. |
| | **Todos**: importa también el lorebook de cada tarjeta a tus Lorebooks. |
| | **Ocultos**: importa el lorebook de cada tarjeta, pero lo oculta de tu lista de Lorebooks. Sigue funcionando para su personaje. |
| | **Ninguno**: conserva los lorebooks solo dentro de las tarjetas. |
| **Descripción** | **Dividir la descripción en campos**, desactivado de forma predeterminada. Márcalo para mover el texto etiquetado de personalidad, apariencia y similares de **Descripción** a sus propios campos. |
| **Import tags** (Importar etiquetas) | **Tag imported** (Etiquetar como importado; activado de forma predeterminada): añade la etiqueta **Imported** (Importado). |
| | **Tag source** (Etiquetar el origen; activado de forma predeterminada): añade de dónde procede el archivo: **ST** para una tarjeta de SillyTavern, **CharX** para un `.charx` y **Marinara** para una exportación de Marinara. |

Una tarjeta exportada por el propio Marinara (cualquier archivo **Compatible** o **Nativo de Marinara**) no recibe ninguna de las dos etiquetas cuando vuelves a importarla, porque es tu propia tarjeta que regresa. La indicación debajo de las casillas lo aclara. Las tarjetas del [Explorador de bots](bot-browser.md) siguen recibiendo la etiqueta de su sitio.

Los elementos importados conservan su propio nombre y descripción. Para encontrar todo lo que importaste, elige **Imported** en el filtro **Tags** (Etiquetas) junto a la búsqueda. Todas las franjas de importación de la Library (Characters, Personas, Lorebooks y Presets) y la importación de chats tienen las mismas dos casillas **Import tags**. El [Card Browser](bot-browser.md) usa el nombre del sitio como origen, por ejemplo **Chub**.

La fecha **Created** (Creado) de un personaje importado indica cuándo se creó la tarjeta: la fecha guardada en ella, si tiene una; de lo contrario, la fecha del archivo en tu computadora. **Updated** (Actualizado) indica cuándo la importaste. Actualizar un personaje desde una tarjeta más reciente conserva su fecha **Created**. Ordenar por **Newest** (Más recientes) u **Oldest** (Más antiguos) usa **Created**.

Los scripts de regex son pequeñas reglas de reemplazo de texto. Mantén **Character only** a menos que quieras las reglas en todas partes. La división deja tal cual las tarjetas de narrador, de mundo y de varios personajes.

<a id="cards-with-a-built-in-lorebook"></a>

### Tarjetas con un lorebook integrado

Un lorebook es un conjunto de datos de trasfondo que la IA consulta durante un chat. Si una tarjeta tiene uno integrado y **Lorebooks** está en **Preguntar**, la importación se pausa y muestra **Lorebook integrado encontrado**. Enumera cada archivo y cuántas entradas tiene. Elige una opción para todo el lote:

- **Importar lorebook** también crea un lorebook independiente de Marinara vinculado al personaje.
- **Importar oculto** también lo crea, pero lo oculta de tu lista de Lorebooks. Sigue funcionando para su personaje. Elige esta opción cuando el lorebook solo sea relevante para este personaje y no quieras verlo entre tus propios lorebooks.
- **No importar** conserva el lorebook solo dentro de la tarjeta.

Mientras la importación espera una respuesta aquí o en **Ya está en tu biblioteca**, los archivos que sueltas o eliges no se pierden: la franja indica cuántos están en espera y se importan en cuanto respondes. El resumen cuenta entonces todos los archivos, con las tarjetas que omitiste (o cancelaste) como **omitidos**, aparte de las importadas.

### Importar una carpeta completa de SillyTavern

Para mover una instalación entera de SillyTavern, usa el importador masivo de **Settings** (Configuración), en la pestaña **Imports** (Importaciones). Trae juntos los personajes, chats, presets y lorebooks. Consulta [Importar desde SillyTavern](../data/importing-from-sillytavern.md).

<a id="update-a-character-you-already-have"></a>

## Actualizar un personaje que ya tienes

Cuando quien creó una tarjeta publica una versión más reciente, puedes actualizar tu copia en lugar de agregar una segunda. El personaje conserva su **Title / comment** (Título / comentario), sus chats, memorias, galería, sprites, carpeta, estrella de favorito, colores y tus propias etiquetas. Primero se guarda su tarjeta actual en **Historial de versiones**, incluso con el control de versiones automático desactivado, para que puedas volver atrás.

### Desde la franja de importación

1. Importa el archivo de la tarjeta más reciente como siempre (pasos de arriba).
2. Si parece un personaje que ya tienes, la importación se detiene en **Ya está en tu biblioteca**, y la ventana se desplaza hacia arriba hasta ese punto. Marinara encuentra coincidencias con una tarjeta descargada de la misma página del explorador de tarjetas, o con una que tenga el mismo nombre y creador. El motivo aparece debajo de cada opción.
3. Para cada tarjeta, elige una opción:
   - **Actualizar "Nombre"**: actualiza ese personaje en su lugar. Esta es la opción predeterminada solo para una tarjeta de la misma página del explorador de tarjetas.
   - **Update another character…** (Actualizar otro personaje…): elige cualquier personaje de una lista. Úsalo para una tarjeta que llegó por otra vía, por ejemplo de un sitio web a SillyTavern y luego a Marinara, de modo que su nombre o creador ya no coincide.
   - **Agregar como personaje nuevo**: conserva ambos. Esta es la opción predeterminada cuando solo coinciden el nombre y el creador, por ejemplo una tarjeta que exportaste tú, para que nada se sobrescriba a menos que lo elijas.
   - **Skip this card** (Omitir esta tarjeta): la deja fuera.
4. Elige si quieres **Use the new card's picture** (Usar la imagen de la nueva tarjeta) y qué ocurre con **Notas del creador** (consulta abajo).
5. Haz clic en el botón debajo de las opciones. Para una tarjeta indica lo que hará (**Update "Name"**, **Add as a new character** o **Skip this card**); para varias dice **Continuar**. **Cancelar** deja fuera las tarjetas, y el resultado indica cuántas se omitieron. Si la tarjeta tiene un lorebook integrado, el siguiente paso pregunta por él como siempre. El lorebook vinculado de un personaje actualizado se renueva con las entradas nuevas, en lugar de copiarse por segunda vez.
6. La ventana se cierra y un mensaje dice `Updated "Name". Its old card is in Version history.` Si omitiste una tarjeta, la ventana sigue abierta y muestra los resultados.

### Desde el editor de personajes

1. Abre el personaje y guarda primero cualquier cambio.
2. Haz clic en **⋯** en la parte superior y elige **Actualizar desde un archivo de tarjeta…**.
3. Elige la tarjeta más reciente (.png, .json o .charx), revisa las opciones y haz clic en **Update** (Actualizar).

Para un personaje descargado del [Explorador de tarjetas](bot-browser.md), el mismo menú tiene **Buscar actualización**. Abre la página de esa tarjeta en el explorador de tarjetas, donde puedes comparar e importar la versión más reciente.

### Notas del creador

Las notas del creador son las notas de quien creó la tarjeta sobre ella, y algunas personas guardan ahí CSS personalizado. Elige una opción:

| Opción | Qué ocurre |
| --- | --- |
| **Combinar las mías y las suyas** (predeterminado) | Tu texto y tu CSS se conservan. Las líneas que agregó quien creó la tarjeta van antes de tu primer bloque de estilos, y las que eliminó se quitan si no las habías cambiado. Si nunca editaste las notas, simplemente pasan a ser las de la tarjeta nueva. |
| **Use the card's notes** (Usar las notas de la tarjeta) | Las notas de la tarjeta reemplazan las tuyas. |
| **Keep mine** (Conservar las mías) | Tus notas se quedan exactamente como están. |

Las tarjetas importadas antes de esta función no recuerdan sus notas originales, así que la primera combinación solo agrega las líneas que aún no tienes.

### Deshacer una actualización

Abre el personaje, busca **Historial de versiones** en **Detalles** y restaura la versión anterior a la actualización. Consulta [Historial de versiones](creating-and-editing-characters.md#version-history).

## Exportar un personaje

1. Abre el personaje en el editor.
2. Haz clic en **⋯** en la parte superior y luego en **Exportar personaje**. Se abre la ventana **Exportar personaje**.
3. Elige un formato. Marinara descarga el archivo.

| Formato | Qué obtienes | Ideal para |
| --- | --- | --- |
| **Nativo de Marinara** | Un archivo `.marinara.json` con los metadatos de Marinara, los sprites, las imágenes de la galería y los lorebooks adjuntos. | Mover un personaje entre instalaciones de Marinara con todo el detalle. |
| **Compatible JSON** | Un archivo de tarjeta sencillo que otras apps pueden leer. Descarta los extras exclusivos de Marinara, como los sprites y las imágenes de la galería. | Otras apps que leen tarjetas JSON. |
| **Tarjeta PNG compatible** | Una imagen de tarjeta con los datos dentro de la imagen. Deja fuera los sprites y las imágenes de la galería a menos que marques **Incluir sprites en las tarjetas PNG compatibles** (consulta abajo). | Apps y sitios que esperan una tarjeta PNG, como SillyTavern, Chub y Risu. |

Cuando el personaje tiene sprites, la ventana muestra una casilla **Incluir sprites en las tarjetas PNG compatibles** debajo de los formatos, con lo que añaden al tamaño del archivo (por ejemplo, "unos 7,5 MB más"). Empieza desmarcada: otras apps ignoran los sprites de Marinara, y pueden multiplicar el tamaño de una tarjeta PNG. Márcala cuando el PNG vaya a otra persona que use Marinara, que entonces recibirá los sprites al importarlo. **Nativo de Marinara** siempre los conserva.

**Tarjeta PNG compatible** usa el avatar tal como lo recortaste en el editor, así que el encuadre es el mismo en otras apps. Si no hay recorte, se usa la imagen completa.

Todos los formatos se crean a partir de la tarjeta guardada. Si el editor tiene cambios sin guardar, como un recorte que acabas de ajustar, la ventana **Exportar personaje** lo indica y ofrece **Guardar cambios**; guarda antes de elegir un formato para incluirlos.

Ambos formatos **Compatible** omiten lo que solo importa en tu propia biblioteca: cómo y desde dónde se importó la tarjeta, y el interruptor del historial de versiones. El **Resumen** breve de Marinara pasa a la extensión de Marinara de la tarjeta y vuelve cuando importas el archivo a Marinara.

Si el personaje tiene un lorebook vinculado desde **Lorebooks** que no está incrustado en la tarjeta, el archivo no lo incluirá. La ventana **Exportar personaje** lo indica antes de que elijas un formato:

- Un lorebook de **personaje** puede viajar dentro de la tarjeta: usa primero **Incrustar en la tarjeta** en la sección **Lorebook** del personaje.
- Un lorebook de **mundo** (o cualquier lorebook que no sea de personaje) solo se vincula, nunca se incrusta, así que ningún formato lo incluye. La ventana ofrece un botón **Exportar** para cada uno, que lo descarga como un archivo JSON compatible independiente para enviarlo junto con la tarjeta.

Los dos formatos **Compatible** añaden los campos **Backstory** (Trasfondo) y **Appearance** (Apariencia) que no estén vacíos a la **Description** estándar, para que otras apps conserven esa información. Tu tarjeta guardada no cambia.

Los tres formatos conservan el **Title / comment** del personaje, la nota breve bajo su nombre. Cuando tú o alguien con quien compartas la tarjeta importa el archivo en Marinara como personaje nuevo, ese personaje tiene la misma nota. Las demás apps la ignoran.

La [Configuración del jugador](interactive-onboarding.md) de una tarjeta se conserva en **Nativo de Marinara** y **Tarjeta PNG compatible**, así que la tarjeta sigue haciendo sus preguntas cuando alguien la importa a Marinara. **JSON compatible** la omite.

## Exportar muchos personajes a la vez

1. Abre **Library → Characters** (Biblioteca → Personajes).
2. Haz clic en **Select** (Seleccionar), junto al título de la página (el icono de marca de verificación), y haz clic en los personajes que quieras.
3. Haz clic en **Export** (Exportar) en la barra de abajo. Marinara descarga `marinara-characters.zip`.

El zip contiene un archivo **Nativo de Marinara** por personaje. La exportación masiva no tiene opción de PNG ni de JSON. Para esos formatos, usa la exportación de un solo personaje. Para más formas de seleccionar personajes, consulta [Organizar tu biblioteca de personajes](library-organization.md#export-or-delete-many-characters).

## Guías relacionadas

- [Crear y editar personajes](creating-and-editing-characters.md)
- [Card Browser: buscar e importar personajes](bot-browser.md)
- [Importar desde SillyTavern](../data/importing-from-sillytavern.md)
