# Borrar o restablecer tus datos

Borra de forma permanente una parte o la totalidad de tus datos con **Eliminar datos**, en **Configuración → Datos → Eliminar datos**. No se puede deshacer.

Para borrar un chat o un personaje, usa su propio botón de borrar. Consulta [Administrar chats](../chats/managing-chats.md) y [Crear y editar personajes](../characters/creating-and-editing-characters.md).

**Antes de empezar:** conserva una copia de seguridad. **Eliminar datos** no usa [Eliminados recientemente](../chats/managing-chats.md#recently-deleted): lo que borra desaparece para siempre. Eliminados recientemente solo conserva durante 30 días los elementos que borras de uno en uno. El paso de advertencia tiene una casilla **Guardar primero una copia de seguridad** que copia todo a la carpeta `backups` antes de borrar. El paso de confirmación puede guardar una por ti, o puedes descargar una antes. Consulta [Copia de seguridad y restauración de Marinara](backup-and-restore.md). Si usas Marinara desde otro dispositivo, también necesitas el secreto de administrador. Consulta [Acceso remoto](../REMOTE_ACCESS.md).

## Borrar algunas categorías

1. Abre **Settings → Data** y ve a **Eliminar datos**.
2. Marca cada categoría que quieras borrar. **Seleccionar todo** marca todas las casillas. Cuando todas están marcadas, el mismo botón dice **Borrar selección** y las desmarca.
3. Haz clic en **Borrar datos seleccionados**. Sigue desactivado hasta que marques una categoría.
4. Lee la advertencia. Muestra cuántas categorías elegiste.
5. Opcional: marca **Guardar primero una copia de seguridad**. Tarda más y necesita un espacio libre similar al tamaño de tus datos. Si la copia de seguridad falla, no se borra nada.
6. Haz clic en **Confirmar eliminación**, o en **Cancelar** para detenerte. No se borra nada hasta que confirmes.

El borrado continúa aunque cierres Settings. Las bibliotecas grandes pueden tardar unos minutos. Cuando funciona, un mensaje indica que se borraron los datos seleccionados. Si la solicitud falla, aparece un mensaje de error ("Failed to clear selected data."). Puede que ya se hayan borrado algunos datos, así que revisa qué queda. Comprueba que tienes acceso de administrador.

## Borrar todo

1. En **Eliminar datos**, haz clic en **Borrar todos los datos**. No necesitas marcar ninguna casilla.
2. La advertencia pregunta: "Delete all supported data except Professor Mari? This cannot be undone."
3. Opcional: marca **Guardar primero una copia de seguridad**.
4. Haz clic en **Confirmar eliminación**, o en **Cancelar** para detenerte.

Esto equivale a marcar las ocho casillas.

## Si el borrado se detuvo a mitad de camino

Todo lo que ya se borró sigue borrado. **Eliminar datos** indica que un borrado no terminó y enumera las categorías. Haz clic en **Finish clearing** (Terminar la limpieza) y luego en **Confirm delete** para borrar el resto. El mensaje "Clearing stopped partway" significa lo mismo: ejecútalo de nuevo para terminar.

## Las ocho categorías de datos

Cada categoría borra solo lo que indica la lista de su fila, salvo la carpeta de la galería que se señala debajo de la tabla.

| Categoría | Qué borra |
| --- | --- |
| **Chats y mensajes** | Todos los chats y su contenido, y toda la carpeta `gallery` y los videos de escenas de Game. |
| **Characters** | Todos los personajes y grupos, salvo Professor Mari, con sus avatares. |
| **Personas** | Todas las personas y grupos, con sus avatares. |
| **Lorebooks** | Todos los lorebooks, entradas y carpetas. |
| **Presets** | Todos los presets de prompts y carpetas de presets, salvo el **Marinara's Universal Preset**, que se restablece a su versión integrada. |
| **Connections** | Todas las conexiones guardadas, y las elecciones de modelo y los ajustes de voz vinculados a ellas. |
| **Automatización y complementos** | Todos los ajustes de agentes, herramientas personalizadas, scripts de regex y sus carpetas, y temas sincronizados. No las Personal Extensions ni las External Extensions. |
| **Multimedia y recursos** | Fondos, avatares, sprites, galería, videos de escenas, fuentes y archivos de fuentes de conocimiento. |

Más detalles:

- **Chats y mensajes** también borra los swipes (varias respuestas guardadas en un mismo mensaje), las memorias, los resultados de agentes, el estado del juego y las imágenes de los chats.
- **Characters** y **Personas** también borran los modelos de avatar 2D y 3D.
- **Presets** también borra sus grupos, secciones y variables. **Marinara's Universal Preset** se conserva y pasa a ser el predeterminado si lo era otro preset. Tus cambios en él se reemplazan por su versión integrada.
- **Conexiones** también borra los ajustes de texto a voz y de voz a texto y los modelos que elegiste para funciones.
- **Automatización y complementos** también borra los resultados de agentes, la memoria de agentes, las carpetas de agentes y los widgets de agentes de Home.
- **Multimedia y recursos** también borra la lista de recursos y las imágenes de los chats.
- Las fuentes de conocimiento son archivos que subiste para los agentes de conocimiento. Los temas sincronizados son tus temas personalizados guardados en Marinara, incluidos los temas iniciales que descargaste. Puedes volver a descargar los temas iniciales desde la galería de temas.

Algunas categorías borran archivos que sus nombres no sugieren. **Chats y mensajes** borra toda la carpeta `gallery`, incluidas las imágenes de galería de personajes y personas, aunque no hayas marcado **Characters** ni **Personas**.

Borrar no toca tus otros ajustes, la carpeta `backups/` ni el archivo `.encryption-key`. También deja intactos las Personal Extensions, los recursos de Game Mode, los emoji y stickers personalizados, tu sonido de notificación, las imágenes de lorebooks, presets, agentes y conexiones, y los archivos que conservan los agentes instalados, como la memoria a largo plazo y los clips de llamadas. Consulta [Dónde guarda Marinara tus datos](where-data-is-stored.md).

## Professor Mari se queda

Professor Mari es el asistente integrado de la pantalla Home. **Eliminar datos** nunca la borra, ni siquiera con **Borrar todos los datos**.

## Guías relacionadas

- [Copia de seguridad y restauración de Marinara](backup-and-restore.md)
- [Dónde guarda Marinara tus datos](where-data-is-stored.md)
- [Remote Access](../REMOTE_ACCESS.md)
