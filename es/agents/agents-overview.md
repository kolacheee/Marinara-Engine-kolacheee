# Agentes: ayudantes de IA para tus chats

Los agentes son pequeños ayudantes de IA que se ejecutan antes, durante o después de la respuesta principal de tu chat. Uno lleva el control de la hora y el clima, otro elige una expresión del personaje y otro dibuja una imagen para un momento importante. Esta guía muestra cómo instalar agentes, activarlos para un chat y comprobar que se ejecutaron.

## Qué son los agentes

Los agentes se activan por chat, no por personaje. Dos chats con el mismo personaje pueden ejecutar agentes distintos.

Una instalación nueva no tiene agentes opcionales. Instálalos desde **Library → Agents** (Biblioteca → Agentes), la tienda de paquetes oficiales de un clic. En Ajustes del chat y en el diseño clásico, el botón **Explorar agentes** lo abre con el título **Agentes**. El código fuente y el catálogo son públicos en [Pasta-Devs/Marinara-Agents](https://github.com/Pasta-Devs/Marinara-Agents). Instala a través de esa página, para que Marinara pueda comprobar la compatibilidad, los permisos y los hashes de los archivos. Para saber qué hace cada agente, consulta [Referencia de agentes descargables](built-in-agents.md). Para crear los tuyos, consulta [Crear agentes personalizados](custom-agents.md).

## Añadir un agente a un chat

Antes de empezar: instala primero el agente. Abre **Library → Agents**, busca el agente en la pestaña **Todos** y haz clic en **Get** (Obtener). Consulta [Instalar y actualizar agentes](#install-and-update-agents).

1. Abre el chat.
2. Abre **Ajustes del chat** y busca la sección **Agents** (Agentes).
3. Activa **Activar agentes**. Este es el interruptor maestro: cuando está desactivado, no se ejecuta ningún agente en este chat.
4. Haz clic en **Add agent** (Añadir agente), abre el grupo al que pertenece el agente (como **Ayuda para escribir** o **Imágenes y sonido**, las mismas secciones que en la página Agentes) y elígelo.

Los agentes que añadiste aparecen como activos, cada uno con un pequeño botón para quitarlo. Puedes añadir o quitar agentes en cualquier momento.

> **Nota:** Cada modo de chat muestra solo los agentes que funcionan en ese modo. En Conversation, los juegos instalados aparecen en el selector de juegos y **Calls** añade controles a la barra de herramientas. En Game Mode, elige los agentes al crear la partida o añádelos más tarde.

Si un agente no se ejecutó, comprueba que **Activar agentes** esté activado, que el agente esté activo en este chat y que su modo coincida con tu chat.

### Más controles en la sección Agents

Estos controles están en la misma sección **Agents**. La tarjeta de ajustes de un agente, como **Control de trackers** o **Illustrator**, empieza contraída en una sola línea: su nombre y lo que hace. Haz clic en ella para abrirla. Solo hay una tarjeta abierta a la vez, así que abrir otra contrae la primera, y los grupos para añadir agentes siguen a la vista. Cada chat recuerda qué tarjeta dejaste abierta.

- **Menús de agentes** (solo en Roleplay): haz clic en el nombre de un agente para abrir su tarjeta de ajustes e ir directamente a ella.
- **Control de trackers** (solo en Roleplay): una tarjeta contraída con las opciones de los trackers (agentes de seguimiento) que se indican abajo.
- **Agent Suite**: abre un visor donde lees y editas lo que los agentes guardaron para este chat.
- **Revisar salidas de los agentes**: hace que los cambios en el lorebook (libro de trasfondo), el resumen y la tarjeta de personaje esperen tu aprobación. En Roleplay está dentro de **Control de trackers**. Consulta [Aprobaciones de agentes y el Agent Suite](approvals-and-agent-suite.md).

Opciones dentro de **Control de trackers**:

- **Attach chat summaries** (Adjuntar resúmenes del chat): desactivado de forma predeterminada. Añade los resúmenes guardados del chat a las solicitudes de los agentes, incluidos los reintentos. No elimina los resúmenes de la respuesta principal ni detiene la generación de resúmenes. Los agentes con acceso completo al prompt principal (las instrucciones enviadas a la IA) pueden seguir leyendo los resúmenes ahí.
- **Adjuntar lorebooks a los trackers**: los trackers también reciben las entradas de lorebook usadas para la respuesta principal. Esta opción aparece en cuanto el chat tiene un agente tracker.
- **Individual tracker schedule** (Programación individual de trackers): impide que un tracker se ejecute después de cada respuesta. Lo ejecutas a mano desde el HUD (la superposición de estado en pantalla en Roleplay).

### Dar a un agente un lorebook de referencia

1. En **Ajustes del chat**, abre **Agents** y luego los ajustes del agente.
2. Activa **Attach lorebook for the specific agent** (Adjuntar un lorebook para este agente). Empieza desactivado.
3. Elige un libro en **Reference lorebook** (Lorebook de referencia).

La elección pertenece a este agente en este chat. Las entradas coincidentes siguen las reglas de activación habituales de los lorebooks y van a este agente, también en los reintentos manuales. Este ajuste no añade el libro a la respuesta principal ni a agentes no relacionados, pero los agentes que se ejecutan juntos también pueden ver las mismas entradas. Los libros eliminados o no disponibles no aportan nada.

<a id="when-agents-run"></a>

## Cuándo se ejecutan los agentes

Cada agente se ejecuta en un punto alrededor de tu respuesta, llamado su **Pipeline Phase** (fase de la tubería). Cada agente integrado tiene un valor predeterminado. Puedes cambiarlo en el editor del agente.

| Fase | Cuándo se ejecuta | Ejemplos |
| --- | --- | --- |
| **Pre-generation** | Antes de la respuesta. Puede añadir contexto al prompt. | Búsqueda de conocimiento |
| **Parallel** | Al mismo tiempo que la respuesta. No puede cambiar la respuesta. | Reacciones del público en vivo |
| **Post-Processing** | Después de la respuesta. Puede leer la respuesta, y los agentes de reescritura pueden editarla. | La mayoría de los trackers, limpieza de prosa, imágenes |

Cuando reintentas un agente en una respuesta anterior, el motor retrocede desde las [variables del chat](../prompts/macros.md#chat-variables) guardadas usando los cambios registrados con cada respuesta. Los cambios manuales en los ajustes del chat no se vinculan a ninguna respuesta y pueden seguir apareciendo al reintentar.

<a id="tell-whether-an-agent-ran"></a>

## Saber si un agente se ejecutó

- Los trackers escriben en el HUD y en los paneles de tracker. Si la hora, la ubicación, el estado de ánimo o las estadísticas cambiaron, un tracker se ejecutó.
- **Agent activity** (Actividad de los agentes) en **Ajustes del chat** enumera notas breves de los agentes. El icono de **Actividad de los agentes** gira mientras los agentes trabajan y muestra un punto cuando un agente falla. Consulta [Agent activity](../roleplay/getting-started.md#agent-activity).
- **Prose Guardian** y **Continuity Checker** cambian el texto de la respuesta. Si la respuesta se limpió o corrigió, se ejecutaron.
- Para un rastro completo, activa **Debug mode** (Modo de depuración) en **Settings → Advanced → Troubleshooting** (Configuración → Avanzado → Solución de problemas). Registra el prompt y la respuesta de cada agente en la consola del servidor, y las entradas de depuración de los agentes también aparecen en la consola del navegador. Las inyecciones de prompt guardadas en caché se muestran en la pestaña **Injections** (Inyecciones) de **Agent activity**.

### Leer lo que pensó un agente

Algunos modelos piensan antes de responder. Sus pensamientos muestran por qué un agente decidió lo que hizo, y eso ayuda cuando ajustas su prompt o eliges un modelo para él.

1. Activa **Modo de depuración** en **Configuración → Avanzado → Solución de problemas**.
2. Envía un mensaje o vuelve a ejecutar el agente.
3. Abre la pestaña **Injections** de **Agent activity**.
4. En **Agent thoughts** (Pensamientos de los agentes), haz clic en un agente. Si hizo varias llamadas, cada una tiene su propia etiqueta.

Si la lista dice que un agente no envió pensamientos, su modelo no pensó o no compartió lo que pensó. La mayoría de los agentes solo piensan cuando la cuenta que usan tiene un nivel de **Reasoning Effort** (Esfuerzo de razonamiento). Consulta [Parámetros para agentes](../prompts/generation-parameters.md#parameters-for-agents).

Marinara muestra los últimos 20.000 caracteres de los pensamientos de cada llamada y no los guarda con el chat. Los pensamientos se borran cuando empieza la siguiente respuesta, cuando usas **Clear all** (Borrar todo), cuando abres otro chat y cuando recargas la página. La consola del servidor también los muestra.

## Ver qué modelo usa cada agente

En el nuevo diseño, abre un agente desde **Biblioteca → Agentes**. **Model override** (Modelo específico) en su editor muestra el modelo propio del agente. Si lo dejas vacío, el agente usa el modelo de la tarea **Agentes** (**Biblioteca → Conexiones → Tareas ›**), o el modelo del chat. La propia lista **Agentes** no muestra los modelos.

El panel **Agents** del diseño clásico muestra el modelo en la fila de cada agente, para que puedas revisar todos los agentes sin abrir sus editores. Con un chat abierto, su grupo **In this chat** muestra los agentes de ese chat. Cada fila tiene:

- La etiqueta anterior al modelo indica de dónde viene. **Valor propio** es el **Model override** (Modelo alternativo) del propio agente. **Heredado** es el modelo con la tarea **Agentes** en **Conexiones**, o el modelo del chat. **Valor propio del chat** es un modelo elegido para este agente en los ajustes de este chat.
- **Si falla** indica el modelo configurado para tomar el relevo cuando falla el modelo del agente, o **ninguno**. Muestra lo que configuraste, que puede ser distinto del modelo que respondió la última vez.
- **Salida máxima** es la mayor cantidad de tokens (pequeños fragmentos de texto) que el agente puede escribir en una respuesta. Cuando el modelo permite menos, la fila muestra ese número menor junto al que configuraste. **Contexto** indica cuántos mensajes recientes del chat lee el agente.
- **Modelo: N/A** identifica a un agente cuyo propio flujo de trabajo o paquete elige el modelo, como **Gacha Forge**, o a uno que no hace llamadas a modelos, como **3D Avatars**.
- Un aviso de **Omitido** significa que el agente no se ejecuta hasta que corrijas su modelo.

Cuando falla el modelo de un agente y el modelo de **Si falla** toma el relevo, un aviso indica los agentes, el modelo que falló con su código de error y el modelo que tomó el relevo. **Corregir** abre **Conexiones**. **Ajustes del agente** abre el agente. Cuando varios agentes compartían la solicitud, **Panel de agentes** abre la lista en su lugar.

## Vigilar el costo

Cada agente añade sus propias instrucciones y a menudo su propia llamada al modelo. Marinara agrupa en una sola llamada los agentes que comparten una conexión cuando puede.

Un indicador encima de la lista de agentes estima los tokens (fragmentos de texto) y las llamadas adicionales por turno. Toca el icono de ayuda junto a él para ver los detalles. Se pone ámbar con un icono de advertencia cuando la carga es pesada. El costo real es más alto que la estimación, porque cada llamada también envía el historial del chat, y muchas envían además los detalles de los personajes.

Si ves la advertencia, quita los agentes que no necesites o mueve algunos a una conexión más barata o local. Un **Reasoning effort** (Esfuerzo de razonamiento) guardado en una conexión también se aplica a los agentes que la usan. Consulta [Parámetros para agentes](../prompts/generation-parameters.md#parameters-for-agents).

<a id="install-and-update-agents"></a>

## Instalar y actualizar agentes

Abre **Library → Agents**. Funciona en computadora y en el teléfono.

- **Installed** (Instalados) enumera todo lo que tienes, **Todos** enumera todos los agentes del catálogo, instalados o no y **Updates** (Actualizaciones) enumera los agentes instalados que tienen una versión más reciente.
- **All sections** (Todas las secciones) acota la lista a una sección, como **Apps**, **Chat games** (Juegos de chat), **Writing help** (Ayuda para escribir) o **Trackers** (Agentes de seguimiento), y **All modes** (Todos) a un modo de chat. **Search agents** (Buscar agentes), el menú de orden y **List** (Lista) / **Gallery** (Galería) funcionan en todas las listas.
- **Starter kits** (Kits de inicio) instala de una vez un conjunto de agentes listo para usar. **New agent** (Nuevo agente) inicia un [agente personalizado](custom-agents.md).
- Selecciona un agente para ver su descripción, tamaño de descarga, permisos, compatibilidad y **Version history** (Historial de versiones). Haz clic en **Get** para instalarlo. El menú **⋯** ofrece **Uninstall** (Desinstalar).
- Un agente creado para una versión más reciente de Marinara muestra **Needs app update** (Necesita una actualización de la app) en lugar de **Obtener**. Actualiza la app y luego obtén el agente. **Instalar todo** lo omite.
- El menú **⋯** junto al título tiene **Update all** (Actualizar todo) (cuando hay actualizaciones), **Install All** (Instalar todo), **Custom Sources** (Fuentes personalizadas) (cuando tu servidor las permite, consulta [Repositorios de agentes y extensiones externas](agent-repositories.md)), **Refresh catalog** (Refrescar catálogo) y **Uninstall all** (Desinstalar todos).

El formulario de chat nuevo y **Ajustes del chat → Agentes** agrupan los agentes instalados en estas mismas secciones, además de **Agentes personalizados** para los que tú crees. Las **Apps** son paquetes con su propia pestaña Home, como Noodle y Slurp. Las usas de forma independiente en lugar de añadirlas a un chat.

Un paquete marcado **Rules** no es un agente. Añade un conjunto de reglas de Game Mode, como 5e (SRD 5.1), que eliges en **Rules** al crear una partida. Consulta [Jugar con un conjunto de reglas](../game/rulesets.md). El paquete 5e está en vista previa, así que solo lo muestra un Engine en la rama `staging`.

Desinstalar un paquete elimina su código y sus ajustes, pero conserva los mensajes y el historial de tu chat. Borrar un agente personalizado lo elimina para siempre.

### Leer las guías de un agente

Abre la página del agente en **Biblioteca → Agentes** y haz clic en **Leer cómo funciona este agente**. Su descripción general se abre en la ventana de documentación. También puedes abrir la misma ventana desde el botón del libro en el encabezado de la página de un agente descargado. Elige un tema de la lista para leer más. En el teléfono, usa la flecha de volver para regresar a la lista. Cierra la ventana para volver a la página del agente.

**Ver fuente** abre la guía original. Algunos agentes solo tienen un resumen breve o un enlace externo mientras sus autores añaden guías temáticas. Si una guía no carga, inténtalo cuando tengas conexión. Las guías abiertas antes pueden estar disponibles hasta siete días; una guía guardada puede estar desactualizada.

**Historial de versiones** muestra las tres entradas más recientes. Haz clic en **Mostrar versiones anteriores** para ampliar la lista o en **Mostrar menos versiones** para acortarla. La última versión también aparece en **Novedades**.

### Actualizar agentes

Cuando existe una versión compatible más reciente de un paquete instalado, se abre una ventana **Agent updates available** (Actualizaciones de agentes disponibles). Enumera cada actualización con su versión e indica si necesita un reinicio.

1. Desmarca la casilla de cualquier actualización que quieras omitir. Todas las actualizaciones empiezan seleccionadas.
2. Lee **What's new** (Novedades) si el paquete publicó notas. **More** (Más) muestra completa una nota larga. Un punto marca un cambio que vas a notar.
3. Haz clic en **Update all** (o en **Update 2 of 3**, Actualizar 2 de 3, cuando hayas desmarcado algunas). Cada fila muestra **Updated** (Actualizado) o **Failed** (Falló). Una fila fallida muestra el motivo y **Retry** (Reintentar).
4. Si una actualización necesita un reinicio, haz clic en **Restart now** (Reiniciar ahora), o reinicia Marinara más tarde.

Haz clic en **Not now** (Ahora no) para conservar tus versiones. Marinara no vuelve a preguntar por una versión que omitiste. Puedes actualizar desde la pestaña **Updates** de **Library → Agents** en cualquier momento. Los paquetes instalados siguen funcionando en su versión actual, incluso cuando no se puede llegar al catálogo. **See on the Agents page** (Ver en Agent Organizer) abre la página del agente.

Las actualizaciones solo se aplican a los paquetes que instalaste. Los paquetes viven en el servidor de Marinara, así que los clientes de navegador usan lo que el servidor tiene instalado.

Cuando actualizas desde una versión del Engine que incluía estas funciones, Marinara descarga los paquetes correspondientes una sola vez y conserva las selecciones de tus chats, los ajustes y el historial. Si no puede llegar al catálogo, lo reintenta en el siguiente arranque.

## Guías relacionadas

- [Referencia de agentes descargables](built-in-agents.md)
- [Avatares 2D y 3D](avatars.md)
- [Crear agentes personalizados](custom-agents.md)
- [Repositorios de agentes y extensiones externas](agent-repositories.md)
- [Aprobaciones de agentes y el Agent Suite](approvals-and-agent-suite.md)
- [HUD y trackers de Roleplay](../roleplay/hud-and-trackers.md)
