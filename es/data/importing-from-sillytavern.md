# Importar desde SillyTavern

Trae tus datos de SillyTavern a Marinara Engine. Importa un archivo a la vez, o escanea una carpeta completa de SillyTavern e importa todo de una vez.

¿Vienes de Character.AI o JanitorAI? Consulta [Venir de Character.AI o JanitorAI](coming-from-character-ai.md).

## Qué puedes traer

| Datos de SillyTavern | En Marinara |
| --- | --- |
| Personajes | Personajes |
| Chats y chats grupales | Chats |
| Presets | Presets (las secciones del prompt y los ajustes de muestreo del preset) |
| World Info | Lorebooks (libros de trasfondo: notas que la IA lee cuando aparecen ciertas palabras) |
| Fondos | Fondos del chat |
| Personas | Personas (el perfil que te representa a ti) |
| Scripts de regex | Scripts de regex (reglas de buscar y reemplazar para texto): los propios de cada tarjeta, los propios de un preset y los globales de `settings.json` (importación de carpeta) |
| Vínculos de lorebooks | El libro World Info de una tarjeta, el lorebook de una persona, los libros adicionales de un personaje y los libros activados para todos los chats (importación de carpeta) |
| Variables del chat, razonamiento | Las variables del chat y el razonamiento de cada respuesta |

## Importaciones rápidas de un solo archivo

1. Abre **Configuración → Datos → Importación de SillyTavern**.
2. Haz clic en el botón de tu tipo de archivo.
3. Elige el archivo. **Importar personaje (JSON/PNG)**, **Importar preset (JSON)** e **Importar lorebook (JSON)** abren la misma ventana que **Import** (Importar) en la Biblioteca, con las mismas opciones y el mismo informe de lo que se importó y lo que no.

| Botón | Archivo |
| --- | --- |
| **Importar personaje (JSON/PNG)** | Una tarjeta de personaje `.json` o `.png`. |
| **Importar chat (JSONL)** | Un registro de chat `.jsonl` (un registro JSON por línea, el formato en que SillyTavern guarda los chats). |
| **Importar preset (JSON)** | Un preset `.json`. |
| **Importar lorebook (JSON)** | Un archivo World Info `.json`. |

Encima de los botones, **Tag imported** (Etiquetar como importado) y **Tag source** (Etiquetar origen), ambos activados de forma predeterminada, añaden las etiquetas **Imported** y **ST** a lo que importes. Desmarca cualquiera de ellos para omitir esa etiqueta. La ventana que se abre empieza con la misma elección. Las importaciones conservan su nombre y descripción. Un script de regex es una regla de buscar y reemplazar para texto. Consulta [Importar y exportar tarjetas de personaje](../characters/import-export.md).

Si una tarjeta de personaje tiene un lorebook incrustado, la franja Importar personaje pregunta qué hacer con él: **Import lorebook** (Importar lorebook) lo conserva como un lorebook que puedes reutilizar, **Import hidden** (Importar oculto) lo mantiene vinculado al personaje pero fuera de la lista de lorebooks, y **Skip lorebook** (Omitir lorebook) importa solo el personaje.

Después de importar una tarjeta, su fila indica qué se incluyó: sus scripts de regex, su nota del personaje (conservada como **Prompt de profundidad**), las entradas de lorebook trasladadas al lugar más cercano y su lorebook World Info. Una tarjeta indica el nombre de su libro World Info, y este se vincula cuando hay aquí un lorebook con ese nombre. De lo contrario, la fila indica el nombre del libro. Impórtalo con **Importar lorebook (JSON)** y entonces se vinculará a la tarjeta.

Un archivo World Info individual no tiene ajustes propios de profundidad de escaneo ni de recursión, ya que SillyTavern los guarda en sus ajustes globales. Recibe una profundidad de escaneo de 2 con el escaneo recursivo desactivado, salvo que sus entradas usen los interruptores de recursión (en ese caso se activa), y la importación indica cuál se aplica. Cámbialos en los ajustes del lorebook.

**Importar chat (JSONL)** crea un chat Roleplay, a menos que el archivo registre otro modo, y lo abre. Un informe indica qué se importó: la nota del autor, la persona, las variables del chat y los mensajes que permanecen ocultos para la IA. Permanece abierto hasta que haces clic en **Cerrar**. Cuando ninguna persona tiene el nombre del usuario del chat, ofrece **Crear persona "nombre"**, que crea esa persona y la asigna al chat.

### Importar scripts de regex desde un archivo JSON

SillyTavern exporta los scripts de regex como archivos `.json`. Abre Biblioteca → **Scripts regex** y haz clic en **Importar** en la parte superior. Los scripts propios de una tarjeta se importan con ella, y los globales de `settings.json` se importan con una carpeta.

### Importar un chat a un modo que elijas

Para elegir el modo, importa el archivo del chat desde la lista **Chats**: haz clic en la pestaña del modo que quieras y luego en el botón **Importar** (la flecha de descarga) junto a **Nuevo**. Un chat de SillyTavern se abre en el modo de esa pestaña. Consulta [Importar un chat como un chat nuevo](../chats/export-import.md#import-a-chat-as-a-new-chat).

<a id="import-a-sillytavern-folder"></a>

## Importar una carpeta de SillyTavern

Antes de empezar: cuando la app del teléfono ejecuta Marinara en el propio teléfono, no se pueden importar carpetas, así que importa archivos individuales. El asistente lee archivos en la computadora del servidor. Si SillyTavern está en otra computadora, copia primero su carpeta (aquella donde instalaste SillyTavern) a la computadora de Marinara. En la computadora de Marinara el asistente funciona sin configuración adicional. Desde otro dispositivo, define el secreto de administrador y escríbelo en **Configuración → Avanzado → Seguridad**. Consulta [Copia de seguridad y restauración de Marinara](backup-and-restore.md) y la sección "Privileged APIs (ADMIN_SECRET)" de la [Referencia de configuración del servidor](../CONFIGURATION.md).

1. Abre **Configuración → Datos → Importación de SillyTavern**.
2. Haz clic en **Importar desde carpeta de SillyTavern**.
3. Elige tu carpeta de SillyTavern. Elige la carpeta principal, normalmente la que contiene una carpeta `data/` o `public/`. Usa una de estas formas:
   - Haz clic en **Browse** y elige la carpeta.
   - Si no hay selector de carpetas (un servidor remoto), se abre un explorador de carpetas dentro de la app. Solo muestra carpetas dentro de la carpeta personal del usuario que ejecuta el servidor. Haz clic en **Seleccionar esta carpeta**.
   - Escribe la ruta en **Carpeta**, por ejemplo `/home/you/SillyTavern`. Una ruta escrita funciona si está dentro de la carpeta de inicio del usuario que ejecuta el servidor. Si el ajuste `IMPORT_ALLOWED_ROOTS` del servidor está configurado, debe estar dentro de una de esas carpetas en su lugar.
4. Haz clic en **Analizar la carpeta**. Marinara muestra cuántos elementos encontró en cada categoría.
5. En **Choose exactly what to import**, marca los elementos que quieras. Cada categoría tiene botones **All** y **None** y una flecha que muestra u oculta sus elementos individuales.
6. Haz clic en **Importar seleccionados**. Una barra de progreso muestra el elemento actual y un conteo por categoría.
7. Cuando todo se ha importado, la ventana se cierra y un mensaje **¡Importación completada!** muestra el conteo de cada categoría. Si algo falló, se omitió o necesita una revisión, la ventana sigue abierta: lee los resultados y haz clic en **Listo**. Cada fila indica cuántos se importaron y cuántos se omitieron porque ya los tenías. Debajo de los recuentos, **Not brought over** (No importados) enumera lo que contiene la carpeta sin una función equivalente aquí, y una lista breve indica cuántos chats conservaron su nota del autor, persona y variables del chat, qué nombres de usuario de SillyTavern no tenían una persona aquí, cómo colocan los presets World Info qué ajustes de los presets se dejaron fuera y qué lorebooks se vincularon o se hicieron globales. El lorebook propio de un chat (el chat lore de SillyTavern) se activa en ese chat cuando la carpeta contiene ese lorebook. Una importación de un solo chat lo activa cuando ya hay aquí un lorebook con ese nombre; de lo contrario, el resultado indica su nombre, y puedes agregarlo en **Ajustes del chat > Lorebooks** después de importarlo.

**Skip what's already here** (Omitir lo que ya existe), activado de forma predeterminada, omite los personajes, chats, personas, presets y lorebooks que ya tienes, ya sea de una importación anterior de carpeta o de archivos importados uno a uno. Un preset o lorebook cuenta como existente cuando uno con el mismo nombre tiene la fecha del archivo, así que un archivo que hayas cambiado en SillyTavern se importa de nuevo como una copia nueva. Una persona de SillyTavern con el mismo nombre que una de las tuyas no se copia: sus chats se vinculan a la tuya. Un chat importado de un archivo individual por una versión anterior no se reconoce y se importa una vez más.

En **Teclado**, **Usar las teclas de SillyTavern (Enter envía en Roleplay, ←/→ cambian de swipe, → en el swipe más reciente crea uno nuevo)** está desactivado de forma predeterminada. Márcalo y, al terminar la importación, Marinara activa **Enviar con Enter** para Roleplay y **Las flechas izquierda y derecha cambian entre swipes**, para que las teclas funcionen como en SillyTavern. Ambos son ajustes normales. Para usar las mismas teclas sin importar, o para desactivarlas de nuevo, usa **Usar las teclas de SillyTavern** en **Configuración → Chateando → Cuadro de mensaje**: un interruptor para ambos (al desactivarlo, ambos vuelven a sus valores predeterminados). También puedes cambiar cada uno por separado allí, en **Cuadro de mensaje** y **Edición y swipes**.

Casi todo empieza seleccionado. Marinara deja sin marcar los presets de fábrica de SillyTavern, como `deterministic`, `neutral` y los presets `universal-*`, y un aviso lo indica. Déjalos sin marcar a menos que quieras copias.

Si el escaneo encuentra personajes, aparecen tres opciones más:

**Etiquetas de la tarjeta** (el valor predeterminado es **Todas**):

- **Todas** conserva las etiquetas de origen.
- **Ninguna** las omite.
- **Existing only** conserva solo las etiquetas que ya tienes.

**Scripts regex** (el valor predeterminado es **Cada personaje**):

- **Cada personaje** mantiene los scripts de cada tarjeta limitados a ese personaje. Los chats con ese personaje empiezan con **Scripts regex limitados** en **Exclusivo**, para que los scripts cambien los mensajes de ese personaje, como en SillyTavern. Consulta [Scripts de regex](../extending/regex-scripts.md#the-per-chat-scoped-regex-scripts-setting).
- **Global** los agrega a **Biblioteca → Scripts regex**, donde se ejecutan en todos los chats. Consulta [Scripts de regex](../extending/regex-scripts.md#manage-your-scripts).

**Lorebooks** (el valor predeterminado es **Todos**), para los lorebooks dentro de tarjetas de personaje:

- **Todos** importa el lorebook de cada tarjeta a la biblioteca de lorebooks.
- **Ocultos** lo importa oculto en la biblioteca de lorebooks. Sigue funcionando para su personaje.
- **Ninguno** conserva los lorebooks solo dentro de las tarjetas.

Si no funcionó:

- "Could not find SillyTavern data directory." significa que Marinara no puede leer esa carpeta. Elige la carpeta principal de SillyTavern.
- "Marinara can only read folders inside your home folder" significa que la carpeta está fuera de la carpeta de inicio del usuario que ejecuta el servidor. Mueve la carpeta de SillyTavern a ella o pide a quien ejecute el servidor que permita su ubicación con el ajuste `IMPORT_ALLOWED_ROOTS`. Si ese ajuste está configurado, incluso una carpeta elegida debe estar dentro de una de sus carpetas. Consulta la [Referencia de configuración del servidor](../CONFIGURATION.md).
- Si **Browse** recibe una ruta escrita fuera de la carpeta de inicio, el explorador de carpetas se abre en la carpeta de inicio en su lugar.
- Si un elemento falla, Marinara lo omite, sigue adelante y lo enumera en las advertencias del último paso, por ejemplo `Character "Foo": error message`.

## Qué pasa con tus datos

- Los archivos de chat que pertenecen a un personaje se importan como ramas de un solo chat. Una rama es una copia de un chat que continúas por separado. Cada chat recibe el nombre de su archivo de SillyTavern, igual que en una importación individual. Un archivo que todavía se llama "New Chat" toma el nombre del personaje.
- Los chats grupales se importan como chats Roleplay en modo **Individual**, para que cada personaje responda por turnos, en el orden de intervención de SillyTavern. Un archivo de chat grupal individual vincula cada respuesta al personaje del mismo nombre que ya está en tu Biblioteca, así que importa primero los personajes; las líneas de un hablante sin coincidencia se conservan sin personaje.
- Los mensajes ocultos para la IA en SillyTavern permanecen ocultos.
- Los elementos importados conservan la fecha del último cambio del archivo de origen, no la fecha de la importación. Cada mensaje del chat conserva la fecha con la que SillyTavern lo guardó.
- La **nota del autor** de un chat se importa con su profundidad, frecuencia y rol. Si SillyTavern la colocaba antes o después de la cadena de historia, Marinara la agrega al chat a su profundidad, y la importación lo indica. Una nota que estaba desactivada en SillyTavern (frecuencia 0) sigue desactivada. Una exportación JSONL vuelve a escribir la nota con las claves propias de SillyTavern.
- Un archivo de chat recibe tu preset de prompt predeterminado, igual que un chat que inicias aquí, y una importación individual indica su nombre. Si no hay preset predeterminado, el chat no tiene ninguno y la importación lo indica. Elige otro en **Ajustes del chat > Preset de prompt**. Un chat importado como rama conserva el preset del chat abierto.
- El **Prompt del sistema** de una tarjeta que contiene `{{original}}` reemplaza el **Prompt principal** del preset en chats Roleplay de un solo personaje, como en SillyTavern: `{{original}}` se convierte en el texto del prompt principal, así que se envía una sola vez, y la tarjeta omite su prompt del sistema. Se conserva un Main Prompt que tenía **Forbid Overrides** activado en SillyTavern, y también se conserva el prompt principal del preset en chats grupales. Un prompt del sistema de tarjeta sin `{{original}}` se envía dentro de la tarjeta, como antes.
- Un chat se vincula a la persona que usaba SillyTavern: la persona fijada para él o, si no había una, la persona con el mismo nombre que el usuario del chat. Importa las personas en la misma operación o crea primero una con ese nombre. Cuando no hay coincidencia, el chat queda sin persona y la importación indica el nombre de la persona que falta.
- Un preset conserva las dos ubicaciones de World Info de SillyTavern. **World Info (before)** (World Info: antes) y **World Info (after)** (World Info: después) se convierten en secciones independientes, para que las entradas configuradas después del personaje sigan yendo después. Un preset que desactiva una de ellas deja fuera esas entradas, igual que SillyTavern. Un preset con una sola ubicación de World Info recibe una sección **World Info** que envía ambas. Un preset importado por una versión anterior puede tener una sección **World Info**. Para dividirlo, impórtalo de nuevo o, en su **Orden del prompt**, agrega **Marcador de lorebook (antes)** y **Marcador de lorebook (después)** donde quieras y elimina la antigua sección **World Info**.
- Las entradas de World Info colocadas alrededor de la nota del autor de SillyTavern se insertan a profundidad 4 como mensajes del sistema, donde está la nota del autor (las entradas posteriores a la nota van justo detrás de las anteriores: su orden aumenta en 1, y la importación lo indica). Las entradas colocadas alrededor de los mensajes de ejemplo van después de las definiciones del personaje. La importación indica cuántas se movieron.
- Un preset trae sus ajustes de muestreo: temperatura, Top P, Top K, Min P, penalización de frecuencia y presencia, esfuerzo de razonamiento, el prellenado del asistente y **Combinar mensajes del sistema**. Son los valores iniciales de los chats que usan el preset; los valores propios de una conexión o chat siguen teniendo prioridad. La longitud máxima de respuesta y el tamaño del contexto permanecen en tu conexión, y la importación indica los valores del archivo para que puedas establecerlos allí. La penalización por repetición no se conserva en los presets: la importación indica su valor, y puedes establecerlo en **Parámetros avanzados**, en **Muestreadores para tu propio servidor**, en la conexión o el chat. Top A no tiene un ajuste aquí y se deja fuera.
- SillyTavern rellena por sí mismo sus prompts marcadores (Chat History, Char Description, World Info y similares), así que algunos archivos solo los nombran en el orden del prompt. Esos también reciben sus secciones, y la importación los enumera. Las entradas del orden del prompt sin un prompt en el archivo se indican como omitidas. Un preset sin sección **Historial del chat** no envía ninguno de los mensajes del chat: la importación lo advierte, al igual que **Ajustes del chat > Preset de prompt** mientras un chat lo usa.
- Los lorebooks se vinculan como los vinculaba SillyTavern. El libro World Info de una tarjeta se vincula al personaje, al igual que los libros adicionales que `settings.json` asigna a un personaje. El lorebook de una persona se vincula a la persona. Los libros que SillyTavern tenía activados para todos los chats se hacen globales. Se enumeran los libros nombrados que no están en la carpeta ni existen aquí, para que puedas importarlos y vincularlos en los ajustes del lorebook. Cuando el lorebook propio de una tarjeta tiene el mismo nombre que su libro World Info, solo se vincula la copia de la tarjeta.
- Los lorebooks de la carpeta usan los ajustes de World Info de SillyTavern de `settings.json`: profundidad de escaneo, escaneo recursivo, límite de pasos de recursión (sin límite se convierte en 10, el máximo aquí) y tope del presupuesto de tokens. El presupuesto principal de SillyTavern es una proporción del contexto, que no tiene equivalente aquí, así que los libros conservan 2048 tokens salvo que se haya establecido un tope.
- Las variables de un chat (`{{setvar}}` y `{{getvar}}`) se convierten en sus variables de chat, y el razonamiento de cada respuesta se convierte en su pensamiento.
- Un punto de control se convierte en una rama del chat del que procede, a partir del último mensaje que comparten, cuando ambos se importan en la misma operación.
- La nota del personaje de una tarjeta se convierte en su **Prompt de profundidad** (pestaña Avanzado), enviado con la misma profundidad y rol.
- Los personajes, las personas, los lorebooks, los presets y los chats reciben las etiquetas **Importado** y **ST**, a menos que desmarques **Etiquetar como importado** o **Etiquetar origen** encima de **Importar seleccionados**. Sus nombres y descripciones se conservan como estaban.

## Qué no se transfiere

El asistente lee solo las categorías de la primera tabla. Otros datos de SillyTavern, como los ajustes globales de la app y los perfiles de conexión, no se importan. La lista **Not brought over** del resultado de la importación de carpeta cuenta lo que encontró sin una función equivalente aquí: conjuntos de Quick Reply, plantillas de instrucciones, plantillas de contexto y prompts del sistema.

También se dejan fuera:

- Los scripts de regex que se ejecutan solo en comandos de barra, World Info o razonamiento, que los scripts de regex de aquí no cubren. La importación los cuenta.
- La posición de la nota del autor. La nota siempre se incluye en el chat a su profundidad.
- STscript, logit bias y CFG, que no tienen equivalente aquí. Consulta [Si vienes de SillyTavern](coming-from-sillytavern.md#not-available-or-different).

Los chats importados antes de que se leyeran las fechas de los mensajes recibieron la hora de importación como fecha de sus mensajes. Para corregir uno, elimínalo e importa su archivo de nuevo (en una importación de carpeta, desmarca **Skip what's already here** (Omitir lo que ya está aquí)).

## Guías relacionadas

- [Importar y exportar tarjetas de personaje](../characters/import-export.md)
- [Importar y exportar lorebooks](../lorebooks/import-export.md)
- [Exportar e importar chats](../chats/export-import.md)
- [Scripts de regex](../extending/regex-scripts.md)
