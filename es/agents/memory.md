# Memory Recall y resúmenes del chat

Cada modelo de IA solo puede leer una cantidad limitada de texto a la vez, llamada ventana de contexto. En un chat largo, los mensajes más antiguos salen de ella y la IA los olvida. Marinara Engine (Marinara de aquí en adelante) tiene varias formas de recuperar ese historial. Esta guía muestra cómo activar cada una y cómo arreglarla cuando no funciona.

## ¿Qué función de memoria quiero?

Empieza con **Memory Recall**. Funciona sin configuración adicional, porque la **búsqueda propia de Marinara** se ejecuta en tu computadora (excepto en las compilaciones Lite y en Android). Añade resúmenes cuando los chats se hagan muy largos.

| Función | Qué hace | Funciona en |
| --- | --- | --- |
| **Memory Recall** | Busca en los mensajes antiguos que ya no caben en el prompt (las instrucciones enviadas a la IA) las partes relacionadas con lo que acabas de decir y las agrega. | Todos los modos |
| **Resúmenes** (Roleplay) | Reemplaza los mensajes antiguos con recapitulaciones cortas. | Roleplay |
| **Resúmenes** (Conversation) | Resume cada día y luego cada semana. Siempre activado. | Conversation |
| [**Advanced Memory Recall**](advanced-memory.md) | Gestiona conjuntamente el historial actual, los resúmenes de escenas y los fragmentos recuperados. Opcional; se usa en lugar de Memory Recall. | Roleplay y Game Mode |

Memory Recall y los resúmenes hacen tareas distintas y pueden funcionar juntos. Memory Recall y Advanced Memory Recall no pueden hacerlo, así que forman una sola opción en **Ajustes del chat → Memory Recall**: **Memoria** puede estar **Desactivada**, en **Simple** o en **Avanzada**.

- **Simple** es Memory Recall: recupera mensajes antiguos relacionados y los agrega al prompt.
- **Avanzada** es Advanced Memory Recall: crea y actualiza memorias para roleplay largo. Solo aparece en Roleplay y Game Mode. Los chats de Conversation ofrecen **Desactivada** y **Simple**.
- **Desactivada** no recupera nada.

Al cambiar, se conservan las memorias que haya preparado cualquiera de las dos opciones. Game Mode tiene Memory Recall y, de forma opcional, Advanced Memory Recall (consulta [En Game Mode](advanced-memory.md#in-game-mode)). No tiene ninguna función de resumen propia.

Los agentes descargables [Long-Term Memory](built-in-agents.md#long-term-memory) y [Memory Nag](built-in-agents.md#memory-nag) son paquetes independientes con sus propios almacenes de memoria.

## Memory Recall

Memory Recall usa embeddings. Un embedding es una huella numérica de lo que significa un mensaje. Marinara guarda los mensajes pasados en pequeños grupos llamados fragmentos. Compara la huella de tu mensaje nuevo con las huellas guardadas y agrega al prompt los fragmentos más cercanos.

### Activar Memory Recall

1. Abre un chat y haz clic en **Ajustes del chat**.
2. Busca la sección **Memory Recall**.
3. Establece **Memoria** en **Simple**.

El ajuste es por chat. Empieza en **Simple** en los chats de Conversation y en los chats de Roleplay o Game que tienen una Scene (escena) activa. Empieza en **Desactivada** en los demás chats.

Mientras **Memoria** no esté en **Simple**, Marinara no crea fragmentos nuevos para el chat, salvo que uno de sus agentes personalizados los lea. Los que ya tiene se conservan. Cuando eliges **Simple**, Marinara se pone al día en segundo plano y crea fragmentos con los mensajes escritos entretanto. Puedes seguir chateando. En un chat largo tarda un momento. Si usas una conexión para los embeddings, esos mensajes antiguos se envían entonces a ese servicio.

Si no funcionó: Memory Recall necesita una fuente de embeddings (siguiente sección). Si no configuras ninguna, Marinara usa la **búsqueda propia de Marinara**, así que la mayoría de las personas puede saltarse esa sección. Comprueba, para empezar, que la sección **Memory Recall** aparezca. Algunas compilaciones en contenedor, conocidas como Marinara Lite, desactivan Memory Recall por completo.

<a id="set-the-embedding-source-optional"></a>

### Configurar la fuente de embeddings (opcional)

Memory Recall necesita un modelo que cree las huellas. Si no configuras nada, Marinara usa la **búsqueda propia de Marinara** (consulta más abajo), que es la opción sencilla para la mayoría de las personas. Para usar un servicio en su lugar, configúralo en una cuenta, no en los ajustes del chat.

Antes de empezar: necesitas una conexión que ofrezca embeddings. Consulta [Conectarse a un proveedor de IA](../connections/connecting-to-a-provider.md).

1. Abre **Connections** (Conexiones) y edita la cuenta.
2. Busca la sección **Semantic search (embeddings)** (Búsqueda semántica: embeddings).
3. Escribe el nombre de un modelo de embeddings, por ejemplo `text-embedding-3-small`.
4. Opcional: define **Embedding endpoint URL** (URL del endpoint de embeddings) para cambiar la dirección.
5. Opcional: usa **Embedding provider** (Proveedor de embeddings) para tomar prestadas la clave y la dirección de otra conexión. **Same as this provider** (Igual que este proveedor) conserva las de esta conexión.

Algunos servicios no ofrecen embeddings. En ese caso, Marinara te pide elegir una conexión de embeddings dedicada, como una compatible con OpenAI, Google o el modelo integrado.

Para usar una sola fuente en todas partes, elígela para la tarea **Embeddings** en la pestaña **Tareas** de **Conexiones** (**Tareas ›** debajo de **Modelo principal**). Las conexiones sin un modelo de embeddings propio la usan. El ajuste propio de una conexión sigue teniendo prioridad.

Sin una conexión de embeddings ni un valor predeterminado de **Embeddings**, Marinara recurre a la **búsqueda propia de Marinara**: un modelo pequeño que descarga una sola vez, la primera vez que se necesita, y ejecuta en tu computadora sin ninguna API key (clave de API). No se ejecuta en las compilaciones Lite ni en Android. Para obtener mejores resultados, sobre todo en idiomas distintos del inglés, descarga el modelo de embeddings integrado en **Biblioteca → Conexiones → En este dispositivo → Embeddings**. Se ejecuta con el programa que instala la descarga de [Sidecar](../connections/local-model.md).

El mismo ajuste impulsa la búsqueda semántica de los lorebooks (libros de trasfondo), así que lo configuras una sola vez para ambas funciones.

### Ver y gestionar las memorias guardadas

1. Abre **Ajustes del chat → Memory Recall**.
2. Haz clic en **Access memories for this chat** (Acceder a las memorias de este chat). Se abre la ventana **Memories for This Chat**. Con Advanced Memory activado, el visor permanece dentro del panel lateral de Roleplay.

La ventana muestra el número de fragmentos guardados y un recuento aproximado de tokens (fragmentos de texto). Cada tarjeta de fragmento muestra su rango de fechas, el recuento de mensajes, cuándo se creó y un estado.

| Estado | Significado |
| --- | --- |
| **Vectorized** | La huella está construida y lista para buscar. |
| **Waiting for vector** | La huella todavía se está creando. |
| **Embedding unavailable** | Ninguna fuente de embeddings pudo construirla. |

La barra de herramientas tiene iconos para exportar, importar, reconstruir y borrar memorias.

- El icono de papelera de un fragmento abre **Forget Memory**. Confirma con **Forget**.
- El icono de borrar todo abre **Clear Memories**. Confirma con **Clear**. Esto elimina las memorias de recuperación, no los mensajes de tu chat.
- El icono de actualizar reconstruye cada fragmento a partir de los mensajes actuales. Úsalo después de cambiar el modelo de embeddings.
- Exportar guarda un archivo `.marinara.json`. Importar acepta archivos `.json` o `.marinara` y los fusiona con las memorias existentes.

<a id="what-memory-recall-adds"></a>

### Qué agrega Memory Recall

Memory Recall solo recupera mensajes que el prompt ya no contiene. Mientras todo el chat quepa en la ventana de contexto, no agrega nada, porque la IA ya lee todos los mensajes. Cuando se dejan fuera mensajes antiguos para que el prompt quepa, busca entre ellos.

- Un fragmento solo se recupera cuando ninguno de sus mensajes está en el prompt.
- Los recuerdos recuperados también ocupan espacio. Al agregarlos, pueden dejarse fuera los mensajes más antiguos que aún cabrían para hacerles espacio. Memory Recall también puede recuperarlos.
- Los mensajes excluidos por **Context message limit** (Límite de mensajes de contexto) cuentan como fuera del prompt.
- Los recuerdos importados de otro chat pueden recuperarse en cualquier momento.

Para permitir que se elija cualquier mensaje anterior, activa **Recuperar mensajes de todo el chat**, que aparece debajo de **Memoria** cuando está en **Simple**. En ese caso, los recuerdos suelen repetir mensajes que el prompt ya contiene. Las repeticiones cuestan tokens y, como los recuerdos se sitúan antes del historial del chat y cambian en cada turno, la caché de prompts del servicio no puede reutilizar el historial.

Los recuerdos recuperados van justo antes del historial del chat. Para colocarlos tú, agrega un marcador **Memory Recall** al preset del chat. Consulta [Ordenar las secciones para la caché de prompts](../prompts/presets.md#order-sections-for-prompt-caching). En un prompt de Conversation, la macro `{{memories}}` los coloca.

La vista previa en vivo de [Ver el prompt](../chats/peek-prompt.md) no ejecuta Memory Recall. Con la recuperación activada, puede mostrar más historial del que recibe una respuesta.

### Cómo se comporta Memory Recall

- Marinara crea fragmentos en segundo plano después de cada respuesta mientras **Memoria** esté en **Simple**. En los demás casos solo los crea cuando el chat usa un [agente personalizado](custom-agents.md) que tiene **Vectors/embeddings** y la fuente **Recuerdos recuperados**.
- Un fragmento necesita al menos 5 mensajes nuevos antes de crearse.
- Las coincidencias débiles se omiten, así que la recuperación puede no devolver nada aunque existan memorias. Solo se usa una pequeña parte del prompt para las memorias recuperadas.
- Después de cambiar el modelo de embeddings, los fragmentos antiguos dejan de coincidir. Reconstrúyelos.
- Borrar los mensajes de un chat también borra sus fragmentos.

<a id="summaries-in-roleplay"></a>

## Resúmenes en Roleplay

En Roleplay, la sección **Resúmenes** comprime los mensajes antiguos en recapitulaciones cortas llamadas entradas de resumen. Cada entrada puede escribirla la IA o tú, y cada una se puede activar o desactivar.

Abre **Chat Settings** y despliega **Resúmenes**, debajo de **Lorebooks**. En una computadora puedes sacarla a una ventana propia. Consulta [Abrir una sección en su propia ventana](../chats/windows-and-layouts.md#pop-a-section-out-into-its-own-window).

### Crear una entrada de resumen

1. En **Summary scope**, elige **Last** para los mensajes más recientes, o **Range** para un rango de mensajes.
2. Haz clic en **Generate** para que la IA escriba una entrada, o haz clic en **Write** para escribirla tú.

Cada entrada muestra un título, su rango de origen o su recuento de mensajes, su período si lo tiene, y una estimación de tokens. El período indica cuándo sucede la entrada en la historia, por ejemplo "Día 3, por la tarde". La IA lo completa cuando su prompt de resumen se lo pide, como hace el prompt integrado. También puedes definirlo en **Editar**. Puedes activarla o desactivarla, expandirla, cambiarla con **Edit** o borrarla con **Delete**. **Show Inactive** y **Hide Inactive** cambian lo que muestra la lista. **Activate All** y **Deactivate All** cambian todas las entradas a la vez.

Para cambiar varias entradas, márcalas (en una computadora, mantén Shift y haz clic para seleccionar un rango) y luego usa **Enable selected** (Activar seleccionadas) o **Disable selected** (Desactivar seleccionadas).

Si **Revisar salidas de los agentes** está activado, los resúmenes de IA esperan tu aprobación. Consulta [Aprobaciones de agentes y el Agent Suite](approvals-and-agent-suite.md).

### Automatic Summaries

El panel **Automatic Summaries** mantiene los resúmenes al día mientras chateas.

1. Activa **Enabled**.
2. Define en **Every** cuántos mensajes, tuyos y de la IA, pasan entre un resumen y otro. El valor predeterminado es 5. El rango va de 1 a 200.
3. Define en **Read behind** (Lectura posterior) cuántas de las respuestas más recientes de la IA espera un resumen. El valor predeterminado es 1: la respuesta más reciente se resume cuando llega la siguiente, para que hacer swipe nunca cambie una respuesta que ya cubre un resumen. 0 incluye la respuesta más reciente. El rango va de 0 a 20.
4. Opcional: haz clic en **Resumir mensajes anteriores** para resumir un chat antiguo que nunca tuvo resúmenes. Aparece una barra de progreso. Haz clic en **Stop** para terminarlo antes.

Cada resumen automático cubre solo mensajes que todavía no cubre ningún resumen. El recuento empieza después del mensaje más reciente que cubre cualquier resumen, así que, después de **Resumir mensajes anteriores** o de un resumen que hayas creado tú, el siguiente resumen automático espera **Cada** mensajes nuevos. En un chat sin resúmenes, el primero automático cubre solo los mensajes más recientes. Usa **Resumir mensajes anteriores** para el resto.

**Combinar resúmenes antiguos automáticamente** está desactivado por defecto. Actívalo y fija **Cuando haya más de** (inicia en 10, rango 2–100). Cuando un nuevo resumen automático supera esa cantidad de resúmenes activados fuera de capítulos, todos menos el más nuevo forman un **Capítulo** con tu **Prompt de combinación**. El capítulo conserva los mensajes cubiertos en orden y lleva la etiqueta **Capítulo** en la lista. Los capítulos se conservan tal como se escribieron: las combinaciones posteriores no los tocan, para que los primeros acontecimientos no se resuman una y otra vez y pierdan detalle. Solo cuando los capítulos superan esa misma cantidad se combinan todos menos el más nuevo, algo que requiere un chat largo. Ocurre justo al guardar el resumen nuevo, cuando el bloque ya cambia, sin romper otra vez la caché del prompt. Si falla, las entradas quedan intactas.

### Prompt de resumen, proveedor y tamaño de salida

- **Summary Prompt**: haz clic en **Edit** para cambiar las instrucciones que usa la IA. Haz clic en **Templates** para gestionar los prompts guardados con **New template**, **Duplicate**, **Edit** y **Delete**. Las plantillas son globales: elegir una en un chat de Roleplay cambia el prompt de todos los chats de Roleplay.
- **Summary Provider** (Proveedor de resúmenes): la conexión que escribe los resúmenes. Usa primero tu conexión de agentes predeterminada y, en segundo lugar, la del propio chat.
- **Maximum output size**: qué longitud puede tener un resumen. El valor predeterminado es 4096 tokens. El rango va de 1 a 32768.

### Fuentes de contexto

Lo que recibe el modelo de resúmenes además del prompt y los mensajes que resume, elegido como las fuentes de contexto de un agente. Cada solicitud de resumen también enumera por nombre a todos los personajes del chat, incluidos los que no están en la escena actual, para que el resumen use los nombres correctos. Esto se aplica a **Generate**, **Intervalo**, **Backfill** y Resúmenes automáticos; **Combine** no recibe nada de esto.

- **Characters** (Personajes): las tarjetas de todos los personajes del chat. **Public Face** (Imagen pública) envía solo el nombre y el Public Face de cada uno. Activado de forma predeterminada, con **Public Face** seleccionado.
- **Persona**: la tarjeta de tu persona, en **Public Face** o **Full card** (Tarjeta completa). Activado de forma predeterminada, con **Public Face** seleccionado.
- **Tracker data** (Datos del tracker): el tracker en el momento del último mensaje que se resume, o solo las secciones que elijas, más la fecha, la hora y el lugar cada vez que cambiaron dentro de esos mensajes. Desactivado de forma predeterminada.
- **Lorebook entries** (Entradas de lorebook): las entradas siempre activas y aquellas cuyas palabras clave aparecen en cualquier parte de los mensajes que se resumen, sin importar la profundidad de búsqueda del lorebook. Desactivado de forma predeterminada.
- **Author notes** (Notas del autor): las notas actuales del autor del chat. Desactivado de forma predeterminada.

Como las opciones de visualización siguientes, estas se aplican a todos los chats de Roleplay hasta que las cambies en un chat. Entonces **Save as default** (Guardar como predeterminado) convierte la elección de ese chat en la predeterminada, y **Reset** (Restablecer) vuelve a ella.

### Opciones de visualización

- **Summary headers & present range** (Encabezados de resumen e intervalo presente): etiqueta cada entrada del prompt de respuesta con sus mensajes, período y título, por ejemplo `Messages #40–#55 · Day 3 — The harbor`, e indica qué mensajes envía completos el prompt. Esa línea va en el bloque `<context>` justo antes del mensaje más reciente, junto con los datos del tracker, porque cambia con cada mensaje. Desactivado de forma predeterminada. Se aplica a todos los chats de Roleplay salvo que lo cambies en uno. Entonces **Save as default** convierte la elección de ese chat en la predeterminada, y **Reset** vuelve a ella.
- **Private notes** (Notas privadas): permite que los resúmenes conserven datos que solo conocen algunos personajes. Desactivado de forma predeterminada, con **Save as default** y **Reset** como arriba. Consulta [Notas privadas](#private-notes).
- **Hide summarised messages**: oculta los mensajes originales una vez que un resumen los cubre. Desactivado de forma predeterminada.
- **Recent message tail**: mantiene visible esta cantidad de los mensajes más nuevos incluso cuando la ocultación está activada. El valor predeterminado es 10. Sirve cualquier número entero desde 0. Poner 0 oculta todo el lote resumido. Los valores más altos hacen los prompts más grandes y más costosos.
- **Collapse hidden messages**: cambia cómo se ven los mensajes ocultos en la transcripción.

La cola de mensajes recientes limita los mensajes resumidos. Un mensaje resumido anterior a la cola queda fuera del prompt de inmediato, incluso antes de que el siguiente resumen lo oculte. Un mensaje anterior que todavía no cubre ningún resumen se sigue enviando, porque dejarlo fuera haría que se perdiera. Cuando hay mensajes así, Resúmenes muestra cuántos hay debajo de **Recent message tail**. Haz clic en **Resumir mensajes anteriores** para resumirlos.

Con **Drop old messages in steps** activado (Ajustes del chat → Parámetros avanzados), la cola cuenta hacia atrás desde el mensaje más reciente que cubre un resumen, en lugar del mensaje más reciente. Los mensajes resumidos salen entonces del prompt solo en el turno en que se guarda un resumen nuevo, de modo que el principio del historial del chat permanece igual entre resúmenes y la caché del prompt sigue reutilizándolo. Consulta [Descartar mensajes antiguos por pasos](../prompts/generation-parameters.md#drop-old-messages-in-steps).

<a id="private-notes"></a>

### Notas privadas

Algunos datos pertenecen solo a ciertos personajes: un secreto, una mentira que solo conoce quien la cuenta, una escena que otro personaje se perdió. Con **Private notes** activado, el modelo de resúmenes puede agregar esos datos a una entrada como notas privadas, cada una con los personajes que la conocen. Una nota identifica a los personajes por su nombre; se descarta cualquier nombre que no coincida con un personaje del chat, y también toda nota sin ningún nombre conocido.

En el prompt de respuesta, cada personaje ve solo las notas que lo nombran, después del texto compartido del resumen, como un bloque por grupo de personajes, por ejemplo `[Known only to Kaito: Kaito took the key from the desk.]`. En un chat grupal combinado, los personajes que responden juntos comparten un prompt: cada bloque aparece una vez, marcado con los personajes que nombra, y al modelo se le dice quién lo conoce en lugar de mostrárselo solo a ellos. Las notas se asignan según el nombre del personaje, así que dos personajes con el mismo nombre las comparten. Los agentes a los que se envía el resumen del chat, Advanced Memory y los embeddings del resumen nunca ven las notas privadas. Un agente que edita el prompt de respuesta lee ese prompt tal como está, notas incluidas.

Mientras **Private notes** está activado, la tarjeta **Summary Prompt** incorpora una pestaña **Private notes**. Su prompt indica al modelo de resúmenes qué se considera privado y cómo escribir cada nota. El prompt integrado pide datos en tercera persona, con una frase breve que el personaje haya dicho cuando ilustre su forma de hablar, para poder reproducir su voz después. Selecciona **Editar** para cambiar el prompt directamente, por ejemplo para que cada personaje conserve un recuerdo en primera persona; también funciona en un chat con un solo personaje. **Reset to default** restaura el prompt integrado. La app agrega el formato de respuesta después de tu prompt, así que editarlo no puede romper la lectura de las notas. El prompt se aplica a todos los chats y nunca se agrega al prompt de importación de memoria a largo plazo.

Expande una entrada para leer sus notas. En **Edit**, cambia el texto de una nota, elige quién la conoce, añade una nota con **Add private note** o borra una. Una entrada puede contener notas y ningún texto de resumen.

Cuando se combinan entradas, solo se acorta el texto del resumen. Sus notas pasan sin cambios, cada una etiquetada con la entrada de la que viene, como `Messages #12–#20 — The harbor`. Las entradas con más de 50 notas en total no se pueden combinar. Borra algunas notas primero.

Al desactivar **Private notes** dejan de crearse notas nuevas. Las notas ya guardadas siguen en sus entradas y siguen llegando a sus personajes; bórralas en **Edit** para quitarlas. Con Advanced Memory activado, las respuestas reciben los resúmenes a través de Advanced Memory, que usa solo su texto compartido, así que ningún personaje recibe las notas privadas.

<a id="semantic-retrieval"></a>

### Recuperación semántica

Los chats largos acumulan muchos resúmenes. Con **Recuperación semántica** activado, una respuesta conserva los resúmenes más recientes y recupera solo los antiguos que coinciden con lo que sucede ahora, en lugar de enviarlos todos. Necesita una fuente de embeddings, la misma que usa Memory Recall (consulta [Configurar la fuente de embeddings](#set-the-embedding-source-optional)). Con Advanced Memory activado, Advanced Memory gestiona la recuperación de resúmenes y no se usa este ajuste.

- **Recent summaries** (Resúmenes recientes) se conservan siempre.
- **Older summaries** (Resúmenes antiguos) define cuántos de los antiguos puede recuperar una respuesta.
- **Relevance threshold** (Umbral de relevancia) descarta los resúmenes recuperados cuya coincidencia es demasiado débil.

Una respuesta recibe ambos tipos en la sección **Chat Summary** del preset, primero los recuperados. Para enviar los recuperados a otra parte, por ejemplo después del historial del chat, agrega un marcador **Older Summaries** al preset. Consulta [Mover los resúmenes recuperados con Older Summaries](../prompts/presets.md#move-recalled-summaries-with-older-summaries).

Para comparar los resúmenes con la conversación, Marinara convierte cada uno en un vector (un embedding) y lo guarda con el chat. Mientras Recuperación semántica está activado, cada resumen recibe su vector poco después de guardarse o editarse, tanto si lo escribiste tú como si se creó automáticamente, al resumir mensajes anteriores o al combinar resúmenes. Debajo de los controles deslizantes, Resumen del chat muestra cuántos resúmenes tienen uno, por ejemplo `12/15 summaries vectorized`, y qué modelo de embeddings los crea:

- **Vectorize N missing** (Vectorizar los N que faltan) crea los vectores que faltan ahora. Úsalo después de activar Recuperación semántica en un chat que ya tiene resúmenes.
- **Revectorizar todo** crea de nuevo todos los vectores. Úsalo después de cambiar el modelo de embeddings.

<a id="see-which-summaries-a-reply-used"></a>

### Ver qué resúmenes usó una respuesta

En **Chat Summary**, **Contexto activo** de **Ajustes del chat** enumera los resúmenes que se usaron en la última respuesta, igual que las entradas de lorebook. La línea de recuento indica cuántos hay y aproximadamente cuántos tokens ocupan. **Chat Summary** en la lista superior abre el panel de resumen del chat.

- **RECALLED** (Recuperado): un resumen antiguo que recuperó Recuperación semántica, con su puntuación de coincidencia, por ejemplo `Vector 0.312`.
- **RECENT** (Reciente): uno de los resúmenes más nuevos, que Recuperación semántica siempre conserva.
- **ALWAYS** (Siempre): se envía porque Recuperación semántica está desactivado, o está activado pero no pudo elegir (por ejemplo, sin una fuente de embeddings).

Los resúmenes recuperados aparecen primero y después los recientes. Cada fila muestra los mensajes que cubre, como `#12–#40`, y una línea `Known only to …` por cada grupo de personajes nombrado en sus notas privadas. Selecciona una fila para leer su texto y sus notas. **Abrir** lleva a esa entrada en el panel de resumen del chat.

Una respuesta escrita por una versión anterior de Marinara no tiene ese registro. Hasta la siguiente respuesta, Contexto activo muestra los resúmenes que reciben todas las respuestas y marca la lista como estimación; los recuperados aparecen después de esa respuesta. Con Advanced Memory activado, Contexto activo muestra una línea en lugar de filas, porque Advanced Memory decide qué recibe cada respuesta.

<a id="when-messages-change"></a>

### Cuando cambian los mensajes

Cada entrada de resumen recuerda el texto de los mensajes que cubre. Cuando editas uno de esos mensajes, haces swipe a otra versión o lo eliminas, la entrada muestra **Messages changed** (Mensajes modificados). Ocultar o mostrar un mensaje no cuenta. Las entradas escritas antes de que se agregara esta función empiezan a seguirse la primera vez que Resumen del chat las comprueba, así que no se muestran las ediciones anteriores.

Una entrada marcada ofrece dos botones, y nada cambia hasta que eliges uno:

- **Re-summarize** (Volver a resumir) vuelve a escribir la entrada a partir de sus mensajes, incluidos los que ocultó, con el **Summary Prompt** y las fuentes de contexto actuales. Un mensaje que tú ocultaste a la IA queda fuera, y la entrada deja de cubrirlo. La entrada conserva su lugar en la lista, su estado activado o desactivado y los mensajes que ocultó. Si editaste la entrada manualmente, Resumen del chat pregunta primero, porque se reemplazan tus ediciones. También pregunta por las entradas escritas antes del inicio del seguimiento, ya que no puede saber si se editaron. Con **Private notes** activado, las notas nuevas reemplazan a las antiguas; si está desactivado, la entrada conserva sus notas. No se puede volver a resumir una entrada que cubra más de 500 mensajes.
- **Keep as is** (Conservar tal cual) deja el texto como está y borra la marca hasta que vuelvan a cambiar los mensajes.

Combinar una entrada marcada produce una entrada combinada también marcada. Con Advanced Memory activado, nunca se marcan las entradas: Advanced Memory mantiene sus propios resúmenes al día.

### Eliminar mensajes

Eliminar mensajes también actualiza las entradas de resumen, tanto si los mensajes van a la pestaña **Papelera** como si no:

- Una entrada cuyos mensajes se eliminan por completo se elimina junto con ellos.
- Eliminar los últimos mensajes del chat también elimina cada entrada que cubre alguno de ellos, igual que **Ramificar desde aquí** deja fuera esas entradas. Una entrada que escribiste con **Escribir** en **Últimos** no cubre ningún mensaje, así que se conserva.
- Una entrada que pierde algunos de sus mensajes mientras otros permanecen se conserva tal como está y muestra **Messages changed**. Consulta [Cuando cambian los mensajes](#when-messages-change).

Los mensajes restantes que ocultaba una entrada eliminada vuelven a mostrarse, igual que cuando eliminas la entrada tú mismo. Restaurar mensajes desde la pestaña **Papelera** no recupera sus entradas.

### Chats grupales combinados

En un chat grupal combinado, una sola respuesta habla por todos los personajes. Una parte de una entrada escrita para ciertos personajes, como `{{#if char == "Kaito"}}…{{/if}}`, se conserva para todos los personajes a los que se aplica y se marca con quiénes la conocen, por ejemplo "known only to Kaito". Las partes que solo recibe el **Narrator** (Narrador) de Advanced Memory quedan fuera. En los chats grupales en los que los personajes responden de uno en uno y en los chats de un solo personaje, cada personaje lee las entradas como antes, y el Narrator lee todas las partes.

## Resúmenes en Conversation

Los chats de Conversation resumen cada día del calendario y luego combinan las semanas terminadas en un resumen de semana. El prompt entonces incluye solo los resúmenes de semana, los resúmenes de día de la semana actual y los mensajes de hoy. Esto se ejecuta por su cuenta y no se puede desactivar.

### Editar los resúmenes

1. Abre un chat de Conversation y haz clic en **Ajustes del chat**.
2. Busca **Resúmenes**.
3. Haz clic en **Editar resúmenes**.

La ventana lista primero las semanas y luego los días que aún no se han combinado en un resumen de semana. Expande una entrada para editar su texto de **Summary** y sus filas de **Key Details**.

### Definir cuándo termina un día

- **Hora de cambio de día**: la hora en que empieza un nuevo día para los resúmenes. El valor predeterminado es 4 AM. Puedes elegir cualquier hora desde las 12 AM hasta las 11 AM. Los mensajes anteriores a esta hora cuentan como del día anterior. Elige una hora en la que no estés chateando. Si la cambias cuando ya existen resúmenes, Marinara te advierte que los resúmenes antiguos usaron la hora anterior.
- **Cola de mensajes recientes**: cuántos de los mensajes más nuevos de hoy se mantienen palabra por palabra después de resumirse. El valor predeterminado es 10. Los valores más altos hacen los prompts más grandes y más costosos.

### Rellenar los días que faltan

A un día le puede faltar su resumen, por ejemplo después de importar un chat antiguo. En la ventana, el panel **Missing Summaries** tiene un botón **Backfill**. Reintenta hasta 14 días recientes a la vez. Cambiar el modelo de resumen no reescribe las entradas de día o de semana que ya existen.

## Advanced Memory Recall (Roleplay y Game Mode)

<a id="fixing-memory-problems"></a>
<a id="optional-decision-model"></a>
<a id="deciding-who-sees-new-messages"></a>
<a id="turn-it-on"></a>
<a id="settings"></a>
<a id="prepare-existing-history"></a>
<a id="re-scan-scenes"></a>
<a id="character-recollections"></a>
<a id="in-game-mode"></a>
<a id="advanced-memory-reference"></a>
<a id="how-scenes-are-detected-and-summarized"></a>
<a id="the-live-window-and-the-budget"></a>
<a id="what-recall-returns"></a>
<a id="access-memories-for-this-chat"></a>
<a id="who-can-read-a-scene"></a>
<a id="how-decision-recall-works"></a>
<a id="preset-placement"></a>
<a id="limits"></a>

Advanced Memory Recall es un modo opcional que gestiona conjuntamente la ventana del historial actual, los resúmenes de continuidad y los fragmentos antiguos. Divide el chat en escenas, resume cada escena terminada y recupera las escenas y los mensajes exactos que importan para cada respuesta. Funciona sin el interruptor Agents y no necesita ningún agente descargable. Su configuración, sus ajustes y su referencia tienen una guía propia: consulta [Advanced Memory Recall](advanced-memory.md). Ve directamente a [Reparar problemas de memoria](advanced-memory.md#fixing-memory-problems), [Modelo de decisión opcional](advanced-memory.md#optional-decision-model) o [Decidir quién ve los mensajes nuevos](advanced-memory.md#deciding-who-sees-new-messages). Para saber cómo funciona, consulta la [Referencia de Advanced Memory](advanced-memory.md#advanced-memory-reference).

<a id="troubleshooting"></a>

## Solución de problemas

| Problema | Solución |
| --- | --- |
| Memory Recall no recupera nada | Comprueba que haya una fuente de embeddings configurada. Si los fragmentos muestran **Embedding unavailable**, configura un modelo en **Semantic search (embeddings)** o usa el modelo integrado. Consulta [Configuración de Sidecar](../connections/local-model.md). |
| Los fragmentos muestran **Waiting for vector** | Dales tiempo. Las huellas se crean después de las respuestas mientras **Memoria** esté en **Simple**. |
| Nada parece relacionado | La recuperación solo agrega memorias muy relacionadas. No agregar nada es normal. |
| Memory Recall no agrega nada mientras el chat es corto | Es lo esperado. Solo agrega mensajes que ya no caben en la ventana de contexto. Consulta [Qué agrega Memory Recall](#what-memory-recall-adds). |
| La recuperación empeoró después de cambiar de modelo de embeddings | Usa el icono de reconstruir en **Memories for This Chat**. |
| Los resúmenes no se generan | El chat necesita una conexión de texto que funcione. Los **Resúmenes** de Roleplay usan **Summary Provider**. Si ninguna funciona, se omite la generación. |
| Los resúmenes de IA nunca aparecen | Puede que **Revisar salidas de los agentes** esté esperando tu aprobación. |
| Un resumen está atascado | Los resúmenes fallidos se reintentan tras un retardo. Ejecuta **Resumir mensajes anteriores** (Roleplay) o **Backfill** (Conversation). |

Para otros problemas, consulta [Solución de problemas de Marinara Engine](../TROUBLESHOOTING.md).

## Guías relacionadas

- [Configuración de Sidecar](../connections/local-model.md)
- [Conectarse a un proveedor de IA](../connections/connecting-to-a-provider.md)
- [Conversation Mode: primeros pasos](../conversation/getting-started.md)
- [Modo Roleplay: primeros pasos](../roleplay/getting-started.md)
- [Solución de problemas de Marinara Engine](../TROUBLESHOOTING.md)
