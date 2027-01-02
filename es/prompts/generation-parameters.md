# Parámetros de generación

Los parámetros de generación son los ajustes que controlan cómo escribe el modelo cada respuesta, como **Temperatura** y **Máximo de tokens de salida**. Los presets (ajustes guardados) y las conexiones aportan valores predeterminados, y la sección **Parámetros avanzados** de **Ajustes del chat** los sustituye para un chat. Los valores predeterminados funcionan bien para el chat normal y el roleplay, así que cambia estos ajustes solo para arreglar un problema concreto.

## Dónde encontrarlos

| Qué | Dónde |
| --- | --- |
| Valores iniciales de un preset | **Presets**, abre un preset, pestaña **Parameters** (Parámetros) |
| Valores guardados en un modelo | **Biblioteca → Conexiones**, abre el modelo, **Parámetros de chat predeterminados** en **Parámetros**, y activa **Use custom defaults for this model** (Usar valores predeterminados personalizados para este modelo) |
| Sustituciones para un chat | **Ajustes del chat**, sección **Parámetros avanzados** |

Los presets no fijan límites de tokens de contexto ni de salida. Configura la ventana de contexto en **Connections**, y los límites de salida en **Connections** o en **Parámetros avanzados**. Los archivos de preset antiguos siguen cargándose, pero se ignoran sus límites de tokens guardados. El **Marinara's Universal Preset** integrado no aporta ningún parámetro de generación.

Para sustituir los parámetros de un chat:

1. Abre el chat.
2. Abre **Chat settings** (Ajustes del chat).
3. Busca **Parámetros avanzados** y haz clic para desplegarlo. En un teléfono o una tableta, toca **Todos los ajustes** y luego **Parámetros avanzados**, que se abre como página propia.
4. Busca el parámetro, por ejemplo **Temperature**, y escribe un valor nuevo.
5. Revisa el pequeño interruptor junto a su nombre. Si está desactivado, actívalo. Un parámetro con el interruptor desactivado no se envía, así que tu cambio no hace nada (consulta [El interruptor de envío](#the-send-switch)).

El **?** junto al título de la sección lo explica: los cambios se aplican solo a este chat, la línea **En uso** bajo cada parámetro muestra el valor que tiene prioridad (consulta [Cómo se superponen y se sustituyen los valores predeterminados](#how-defaults-layer-and-override)), y los parámetros numéricos adicionales como Top A se añaden en **Settings**, luego **Advanced** y después **Parámetros de solicitud personalizados** (consulta [Parámetros de solicitud personalizados](#custom-request-parameters)). Los ajustes que el modelo del chat no usa están ocultos (consulta [Algunos modelos ignoran algunos parámetros](#some-models-ignore-some-parameters)). **Parámetros avanzados** está disponible en los chats de Conversation, Roleplay y Game.

## Cada parámetro en lenguaje claro

Cada parámetro numérico tiene una casilla de entrada y, salvo **Min P**, un interruptor de envío (consulta más abajo).

| Parámetro | Qué hace | Rango |
| --- | --- | --- |
| **Temperature** | Aleatoriedad. Más bajo es más enfocado y predecible. Más alto es más creativo. Cerca de 1 es un punto medio común. | De 0 a 2 |
| **Máximo de tokens de salida** | La respuesta más larga que se pide al modelo en un turno. Los tokens son fragmentos pequeños de texto. Súbelo si las respuestas se cortan. El **Máximo de tokens de salida (límite)** del propio modelo, en la sección Modelo de su página, lo limita. | Sin límite superior fijo |
| **Top P** | El modelo solo elige entre las palabras más probables cuya probabilidad combinada alcanza este valor. 1 lo considera todo. | De 0 a 1 |
| **Top K** | Limita el modelo a las pocas palabras más probables en cada paso. 0 lo desactiva. Muchos proveedores lo ignoran. | De 0 a 500 |
| **Min P** | Excluye las palabras cuya probabilidad sea menor que esta proporción de la probabilidad de la palabra más probable. 0 lo desactiva. Solo se envía al modelo integrado y a endpoints personalizados como llama.cpp o KoboldCpp. | De 0 a 1 |
| **Penalización por frecuencia** | Penaliza las palabras cuanto más veces aparecieron ya. Los valores positivos reducen las palabras repetidas. | De -2 a 2 |
| **Penalización por presencia** | Penaliza las palabras que aparecieron aunque sea una vez. Los valores positivos empujan hacia temas nuevos. | De -2 a 2 |

**Penalización por frecuencia** y **Penalización por presencia** son las penalizaciones por repetición.

**Esfuerzo de razonamiento** le dice a un modelo con capacidad de razonamiento, uno que primero resuelve un problema en pasos ocultos, cuánto razonar antes de responder. Las opciones son **Desactivado**, **Bajo**, **Medio**, **Alto**, **Extra alto** y **Máximo**. Gemini Helium también tiene **Mínimo**. Si el modelo no admite tu nivel, Marinara envía el nivel más cercano que admite. Después de elegir un modelo, los botones llevan el nombre del nivel que recibe ese modelo, así que **Máximo** puede aparecer como **Máx.**, **Extra alto** o **Alto**. OpenRouter, NanoGPT y Mistral indican los niveles de cada modelo en su lista de modelos, y los botones siguen esa lista.

- Con el interruptor de envío activado, **Off** le pide al proveedor que desactive el razonamiento, cuando se sabe que el modelo lo admite. Algunos modelos no pueden desactivar el razonamiento y pueden seguir devolviéndolo. Elige un modelo sin razonamiento cuando sea imprescindible que no lo haya.
- Con el interruptor de envío desactivado, no se envía ninguna preferencia de razonamiento, y el proveedor usa su propio valor predeterminado.

Algunos modelos siempre razonan, como Mistral 5, Kimi K3 y MiniMax M4. No tienen botón **Desactivado**, y Marinara envía **Bajo** para un **Desactivado** que guardaras antes. Su **Temperatura** y **Top P** son fijos, así que el panel omite ambos. MiniMax M4 razona en **Máx.** cuando no recibe ningún nivel.

**Verbosity** (Verbosidad) fija cuán largas y detalladas deben ser las respuestas: **None**, **Low**, **Medium** o **High**. Solo algunos modelos lo usan.

## Consejos de ajuste

Cambia un ajuste a la vez para que puedas saber qué ayudó. Son reglas generales, y los modelos difieren.

| Problema | Prueba |
| --- | --- |
| Las respuestas se sienten rígidas o repetitivas | Sube **Temperature** un poco, a un valor entre 1.1 y 1.3. |
| Las respuestas se sienten caóticas o se salen del tema | Baja **Temperature**, a un valor entre 0.7 y 0.9. |
| Las respuestas se cortan | Sube **Máximo de tokens de salida**. |
| Un personaje repite la misma forma de expresarse | Sube **Penalización por frecuencia** o **Penalización por presencia** un poco, a un valor entre 0.3 y 0.6. |

Para ver qué parámetros se enviaron en un mensaje, usa **Ver el prompt**. Para una respuesta de un servicio de completado de chat (servidores compatibles con OpenAI, OpenAI, OpenRouter y similares), su encabezado enumera cada ajuste que llevó la solicitud con su clave de solicitud, y **Copiar JSON de la solicitud** copia el cuerpo completo de la solicitud tal como se envió. Para otros servicios, muestra el modelo, la temperatura, el máximo de tokens, el esfuerzo de razonamiento y más.

<a id="the-send-switch"></a>

## El interruptor de envío

Cada parámetro numérico excepto **Min P**, más **Reasoning effort** y **Verbosity**, tiene un pequeño interruptor junto a su nombre. No tiene etiqueta de texto. Pasa el cursor por encima para ver «Este parámetro se envía al modelo» o «Este parámetro no se envía al modelo».

- Activado: Marinara incluye el parámetro en la solicitud.
- Desactivado: Marinara lo deja fuera, y el proveedor usa su propio valor predeterminado. Esto es distinto de un valor como 0 o 1, que sigue diciéndole al proveedor qué usar. **Min P** no tiene interruptor: 0 no envía nada, y cualquier valor mayor se envía a los servicios que lo admiten (consulta la tabla de arriba).

Úsalo cuando un proveedor diga que dos ajustes no se pueden usar juntos (desactiva uno), o cuando un error diga que un parámetro no se acepta (desactívalo) o es obligatorio (actívalo).

Hasta que se cambia un interruptor, el chat sigue los interruptores de su conexión y su preset. Un número que establezcas en los **Parámetros avanzados** del propio chat (Temperatura, Máximo de tokens de salida, Top P, Top K, Min P, Penalización por frecuencia, Penalización por presencia) se envía aunque su interruptor en el modelo esté desactivado, y se sigue enviando cuando cambias el chat a otro modelo. Para dejar de enviarlo, desactiva su interruptor en el chat. Una cuenta sin valores predeterminados guardados envía todos los ajustes que admite su modelo: **Temperatura**, **Top P**, **Máximo de tokens de salida** y **Esfuerzo de razonamiento**, además de **Top K**, **Min P**, **Penalización de frecuencia** y **Penalización de presencia** cuando no son 0. Activar **Usar valores predeterminados personalizados para esta conexión** en un modelo sin valores predeterminados guardados inicializa cada ajuste tal como se envía ahora: con su interruptor de envío activado y el valor en uso, o desactivado. Así que activarlo no cambia nada de lo que se envía hasta que cambies un ajuste.

La línea **En uso** ("En uso: 0,95 · del preset") refleja lo que realmente se envía e indica de dónde viene el valor: del preset, de la conexión, de este chat o del valor predeterminado integrado. Se muestra en todos los dispositivos, incluidas las páginas de Ajustes del chat en un teléfono o una tablet. Por ejemplo, un endpoint personalizado en tu propio servidor solo recibe un nivel de Esfuerzo de razonamiento para unas pocas familias de modelos, así que para otros modelos muestra **no se envía** (**Desactivado** sí se envía, consulta [Conectar un modelo local o autoalojado](../connections/local-self-hosted.md#thinking-models)).

## Valores predeterminados

Estos son los valores que muestra el editor, no siempre lo que se envía. Sin preset, la generación empieza con 4096 tokens de salida antes de aplicar las sustituciones del modelo y del chat. La línea **En uso** muestra el valor resultante. "Enviado" en la tabla de abajo corresponde a una cuenta sin valores predeterminados guardados (consulta [El interruptor de envío](#the-send-switch)).

| Parámetro | Valor inicial | Enviado |
| --- | --- | --- |
| Temperatura | 1 | Sí |
| Máximo de tokens de salida | 4096, también en la página de configuración de Roleplay y en los **Parámetros de chat predeterminados** de un modelo | Sí: 4096, salvo que un modelo o chat guarde otro valor |
| Top P | 1 | Sí |
| Top K | 0 (desactivado) | Solo cuando no es 0 |
| Min P | 0 (desactivado) | Solo cuando no es 0, y solo al modelo integrado y a endpoints personalizados |
| Min P | 0 (desactivado) | No; un valor superior a 0 se envía donde se admite Min P |
| Frecuencia | 0 | Solo cuando no es 0 |
| Presencia | 0 | Solo cuando no es 0 |
| Esfuerzo de razonamiento | Máximo, mostrado como el nivel más alto que admite el modelo (a menudo **Alto**) | Cuando el modelo lo admite |
| Verbosidad | Alta | Cuando el modelo la admite. Un endpoint personalizado o autoalojado solo la recibe para un ID de modelo GPT-5 o GPT-6 |

Un valor sigue mostrándose en la casilla cuando su interruptor de envío está desactivado. No se envía hasta que actives el interruptor.

## Prefills y etiquetas de pensamiento

**Assistant prefill** es un texto opcional que se agrega al comienzo de la respuesta de la IA. Déjalo vacío salvo que un modelo lo admita.

- Es lo último que se envía, después de tu mensaje y de todas las instrucciones que lo siguen.
- Si el chat termina en una respuesta de la IA y **Posprocesamiento de mensajes** está en **Combinar mensajes del mismo rol**, el prefill se agrega al final de esa respuesta.
- Algunos modelos rechazan un prompt que termina con las propias palabras de la IA, incluido **Claude (Subscription)** con cualquier modelo. Para ellos, Marinara agrega el prefill al comienzo de la última respuesta de la IA, así que la respuesta nueva no empieza con él.
- En un chat que todavía no tiene ninguna respuesta de la IA, el prefill se envía como tu mensaje al final.

**Prellenado del razonamiento del asistente** es un texto oculto opcional que se agrega al comienzo del razonamiento de la IA, antes de la respuesta visible. Úsalo solo con modelos que admitan un prefill de razonamiento independiente, como Kimi K3. Se puede usar junto con **Prellenado del asistente**.

**Etiquetas de pensamiento** le dicen a Marinara cómo marca un modelo su razonamiento oculto en el texto plano, para que pueda ocultar ese razonamiento tras **View model thoughts** (Ver los pensamientos del modelo). Escribe una envoltura por línea, con un hueco en el medio para el texto oculto. Las envolturas comunes como think, thinking, thought, pipe, channel y los pares de corchetes ya se reconocen. Solo necesitas esto para una envoltura poco habitual.

## Parámetros personalizados

**Custom parameters** (Parámetros personalizados) te permite agregar ajustes en bruto para los que Marinara no tiene un campo. Escribe un objeto JSON, y Marinara lo fusiona en la solicitud.

- Guardados como valores predeterminados de la conexión, se envían en cada generación de texto que usa la conexión: Conversation, Roleplay, Game, Noodle, resúmenes, agentes y paquetes de agentes instalados. Esto incluye los endpoints personalizados de tu propia máquina.
- Los Parámetros personalizados por chat se agregan para ese chat y sustituyen las claves coincidentes de la conexión.
- Una clave incorrecta puede hacer que el proveedor rechace la solicitud. Usa `true`, `false` y `null` en minúsculas. Deja esto vacío salvo que la guía de un proveedor te diga que agregues una clave.

<a id="custom-request-parameters"></a>

## Parámetros de solicitud personalizados

**Configuración → Avanzado → Parámetros de solicitud personalizados** añade ajustes numéricos para los que Marinara no tiene un campo, como Top A o una semilla. Cada uno tiene un **Nombre**, una **Clave de solicitud** (la clave exacta que espera el servicio, como `top_a`), un **Valor mínimo** y un **Valor máximo**, y un texto de ayuda opcional. Una vez agregado, aparece en los **Parámetros avanzados** de todos los chats y en los **Parámetros de chat predeterminados** de cada modelo, con un interruptor de envío que empieza desactivado. No se pueden agregar claves que Marinara ya envía, como `temperature` o `stop`.

Un endpoint personalizado y un servidor en tu computadora o red también muestran **Muestreadores para tu propio servidor**: penalización por repetición y su rango, DRY, XTC, Typical P, Mirostat y factor de suavizado, todos desactivados hasta que los actives. Consulta [Qué muestreadores llegan a cada servidor](../connections/local-self-hosted.md#which-samplers-reach-which-server) para ver sus claves de solicitud.

## Secuencias de parada

**Secuencias de parada** en **Parámetros avanzados** termina la respuesta en cuanto el modelo escribe una de ellas. Escribe una por línea, y `\n` para un salto de línea: `\nUser:` detiene la respuesta antes de una línea nueva que empiece con "User:". Se aplican las secuencias de parada de un preset hasta que un chat o una conexión establezca las suyas. Los agentes no las usan.

## Nivel de servicio

**Nivel de servicio** solo aparece cuando la conexión del chat usa OpenRouter o NanoGPT. Elige cómo enruta el proveedor tu solicitud. **Default** no envía ningún nivel. **Flex** puede ser más barato y más lento. **Priority** puede ser más rápido y costar más.

## Guardar como predeterminado de la conexión

En la parte inferior de **Parámetros avanzados**, **Guardar como predeterminado de la conexión** guarda tus valores actuales en la conexión. Los chats nuevos que usan esa conexión parten entonces de ellos. Solo aparece cuando el chat tiene su propio modelo en una conexión normal y guardada. Está oculto cuando el chat usa **Igual que el principal** (establece el valor predeterminado en el modelo principal en **Conexiones**), para el grupo aleatorio y para el modelo integrado.

**Restablecer valores predeterminados** borra todos los cambios por chat y devuelve el chat a sus ajustes heredados. Los interruptores de envío heredados siguen la conexión seleccionada. Un interruptor de envío que cambiaste tú sigue siendo una sustitución del chat hasta que lo restablezcas.

<a id="how-defaults-layer-and-override"></a>

## Cómo se superponen y sustituyen los valores predeterminados

Marinara resuelve cada parámetro recorriendo esta lista. Los elementos posteriores sustituyen a los anteriores.

1. Los **Parameters** del preset, o los valores predeterminados integrados si no se usa ningún preset. La salida empieza en 4096 tokens, porque los presets no pueden fijar límites de salida. En Roleplay, el preset asignado en la conexión tiene prioridad sobre el preset seleccionado en el chat.
2. Los **Parámetros de chat predeterminados** del modelo.
3. Los **Parámetros avanzados** de este chat.
4. Límites de salida. Game aplica el límite de salida conocido del modelo, y el **Máximo de tokens de salida (límite)** de la conexión limita las solicitudes en todos los modos. El contexto disponible puede reducir aún más el presupuesto.

La línea **En uso** junto a un parámetro muestra el valor que se usa y de qué capa viene, por ejemplo **En uso: 16384 · este chat**, o **En uso: 4096 · límite de tokens de salida** cuando se aplica un límite del modelo. Un interruptor de envío desactivado muestra **no se envía**. Cuando la conexión fija un máximo de tokens de salida inferior al del campo, la línea muestra **Limitado por la conexión (400)**, con el valor de la conexión. Top K, Min P y las dos penalizaciones en 0 se omiten de la solicitud, así que su línea muestra **Enviado: desactivado (0)**. Los servicios todavía pueden exigir parámetros o ajustar valores no compatibles. Parámetros personalizados y el ajuste al contexto pueden cambiar la solicitud final. Restablecer los parámetros del chat solo quita la sustitución de este chat (elemento 3). El valor viene entonces de los **Parámetros de chat predeterminados** del modelo, si están configurados, o si no, del preset. Los límites de salida (elemento 4) se siguen aplicando después.

Ningún modo agrega valores propios por encima. Una [escena](../roleplay/scenes.md) sigue estas capas como cualquier chat de Roleplay. Game usa los parámetros guardados de la conexión y del chat sin forzar el muestreo, el razonamiento ni un tamaño mínimo de salida.

<a id="some-models-ignore-some-parameters"></a>

## Algunos modelos ignoran algunos parámetros

No todos los modelos aceptan todos los parámetros. Cuando Marinara sabe que un modelo ignora o rechaza un ajuste, lo deja fuera de la solicitud y oculta su control, de modo que **Parámetros avanzados** y **Parámetros de chat predeterminados** de un modelo solo muestran lo que el modelo realmente recibe. Esto es común con los modelos de razonamiento, que rechazan ajustes de muestreo como la temperatura. Por ejemplo, los modelos Gemini 3 y Gemini 4 no aceptan **Temperatura**, **Top P**, **Top K**, **Penalización de frecuencia** ni **Penalización de presencia**. Un modelo que Marinara no conoce, en un proveedor con una lista de modelos integrada, solo recibe **Máximo de tokens de salida** y Parámetros personalizados.

Algunos servicios también bloquean un ajuste aunque el propio modelo lo acepte. OpenRouter indica qué acepta cada modelo, y Marinara oculta el resto. Otros servicios solo lo comunican al rechazar una solicitud. Si el rechazo menciona uno de estos ajustes, Marinara vuelve a enviar el mensaje sin él para que la respuesta llegue de todos modos, y a partir de entonces omite ese ajuste para ese servicio y modelo. Su control se oculta como los demás. Marinara lo recuerda durante 30 días. Un ajuste que añadas tú en Parámetros personalizados siempre se envía tal como lo escribiste.

Haz clic en **Mostrar parámetros no compatibles** para ver los controles ocultos de todos modos. Cada uno indica **No se envía a este modelo**, y cambiarlo no tiene efecto mientras responda este modelo.

La lista depende del modelo que responderá al chat:

- Un chat con su propio modelo usa ese modelo, incluido uno elegido de la lista de modelos de la conexión solo para ese chat.
- Un chat sin modelo propio responde con tu modelo Principal, así que muestra los ajustes de Principal, y Parámetros avanzados lo indica («Este chat no tiene un modelo propio, así que usa tu modelo Principal…»).
- Un chat configurado en **Aleatorio** muestra todos los ajustes, porque cada respuesta puede venir de un modelo distinto. Cada modelo ignora los ajustes que no usa.

Con un modelo de enrutamiento automático que cambia qué modelo responde cada vez, los parámetros pueden comportarse de forma distinta de un turno a otro. Fija un solo modelo para mantener un comportamiento estable.

<a id="parameters-for-agents"></a>

## Parámetros para agentes

Las llamadas de los agentes usan los **Parámetros de chat predeterminados** guardados en el modelo con el que se ejecutan: el modelo propio del agente, luego el modelo de la tarea **Agentes** y luego el modelo del chat. Los interruptores de envío y los límites del modelo se aplican como en una respuesta del chat. Las reglas de abajo explican cuándo usan los agentes los **Parámetros avanzados** de un chat.

En Roleplay, el **Reasoning effort** de un chat y su interruptor de envío también se aplican al **Modelo de prompts** de Illustrator. Las ilustraciones automáticas, los comandos del narrador y las ilustraciones manuales usan ese ajuste del chat cuando lo configuras. El modelo de respaldo usa su propio esfuerzo guardado cuando tiene uno.

- **Se envían a los agentes:** Temperatura, Top P, Top K, Penalización de frecuencia, Penalización de presencia, Esfuerzo de razonamiento, Verbosidad, Nivel de servicio, Parámetros personalizados, los encabezados personalizados y los parámetros adicionales que agregas en **Configuración**, luego **Avanzado** y luego **Parámetros de solicitud personalizados**, como Top A o una semilla. Un parámetro con el interruptor de envío desactivado no se envía.
- **No se envían a los agentes:** Máximo de tokens de salida, secuencias de parada, prefills, Etiquetas de razonamiento y otros ajustes de formato del prompt. Cada agente conserva su propio **Máximo de tokens de salida**.
- **Temperature:** un agente usa la temperatura de la conexión, o 0.7 si no hay ninguna guardada. Beholder siempre usa 0, y el escritor de prompts de Illustrator usa su propio valor. Durante una respuesta del chat, los agentes que usan la conexión del chat toman la temperatura y los interruptores de envío que resolvió el chat. Los reintentos usan los valores guardados de la conexión.
- **Esfuerzo de razonamiento:** el nivel que eliges, o **Desactivado**, se aplica a todos los agentes de esa conexión cuyo modelo lo admite, una vez activado su interruptor de envío. **Usar valores predeterminados personalizados para esta conexión** inicializa ese interruptor tal como se envía ahora. Un nivel alto vuelve a los agentes más lentos y costosos, así que elige un nivel inferior, o deja el interruptor desactivado, para que razonen menos. Si no hay ningún nivel guardado, los agentes que responden en JSON piden desactivar el razonamiento, y los demás agentes dejan el valor predeterminado del modelo. Gemini 4 Argon y Carbon no pueden desactivar el razonamiento, así que en Google AI Studio y Vertex sus agentes envían **Medio** en su lugar, y los de Gemini 4 Hydrogen, Gemini 4 Neon y Gemini Helium envían **Alto**.
- **Espacio extra para razonar:** cuando la conexión guarda un esfuerzo de razonamiento, o el modelo es Gemini 4 Argon, Carbon, Hydrogen o Neon, o Gemini Helium, Marinara agrega espacio para razonar además del **Máximo de tokens de salida** del agente, dentro del límite de salida de la conexión, el límite del modelo y el contexto libre. Un endpoint personalizado lo recibe incluso cuando no envía el nivel.

Los paquetes de agentes instalados siguen los mismos valores de la conexión. Un valor que la conexión guarda y envía sustituye lo que pide el paquete, y cualquier ajuste sin configurar conserva el valor propio del paquete. Si **Esfuerzo de razonamiento** o **Máximo de tokens de salida** están desactivados en la conexión, no se envían, aunque el paquete los pida. Temperatura y Verbosidad empiezan desactivados, así que se conserva el valor propio del paquete.

La planificación de una escena y el resumen que escribe **Terminar escena** siguen los valores guardados del modelo del mismo modo. La planificación conserva su propio límite de 16384 tokens de salida salvo que el modelo guarde uno mayor, para que un **Máximo de tokens de salida** guardado bajo no corte el plan.

## Límites del historial del chat

Estos ajustes de **Advanced parameters** deciden cuánto historial del chat lleva cada prompt. No se envían al modelo como parámetros.

### Límite de mensajes de contexto

**Limitar los mensajes de contexto** (también llamado **Límite de mensajes de contexto**) envía solo los últimos N mensajes en lugar de todo el chat. Está desactivado de forma predeterminada. Cuando lo activas, el conteo empieza en 50, y puedes fijar de 1 a 9999. Un número menor baja el costo y acelera las cosas, y la IA recuerda menos. Activarlo también activa **Descartar mensajes antiguos por bloques** en 10, salvo que ya fijaras un paso: quitar un mensaje por respuesta impide reutilizar el historial en caché.

En un chat de Roleplay con **Recuperación avanzada de recuerdos** activado, este límite no se usa. La recuperación avanzada de memoria fija cuánto historial se envía con **Contexto máximo permitido antes de la compresión (tokens)**. Para enviar menos, baja ese ajuste en **Ajustes del chat → Memory Recall**. Consulta [Recuperación de memoria avanzada](../agents/advanced-memory.md).

<a id="drop-old-messages-in-steps"></a>

### Descartar mensajes antiguos por bloques

**Descartar mensajes antiguos por bloques** está desactivado de forma predeterminada. Al activarlo, Marinara elimina los mensajes antiguos del prompt en grupos de este tamaño en lugar de uno por respuesta. El conteo empieza en 10, y puedes fijar de 2 a 100.

Sin este ajuste, un chat largo descarta su mensaje más antiguo en cada respuesta una vez que alcanza un límite. El inicio del historial cambia entonces en cada turno, así que la caché de prompts no puede reutilizarlo. Con un bloque de 10, el historial mantiene el mismo inicio durante unos diez mensajes nuevos y luego descarta diez a la vez. La mayoría de las respuestas reutilizan el historial en caché, y aproximadamente una de cada diez escribe una caché nueva. Para el resto del prompt, consulta [Ordenar las secciones para la caché de prompts](presets.md#order-sections-for-prompt-caching).

Se aplica donde se recortan mensajes:

- **Limitar los mensajes de contexto**.
- El tamaño de contexto de la conexión si el prompt no cabe.
- **Máximo de mensajes** de Historial del chat del preset.
- Los mensajes resumidos, cuando **Ocultar los mensajes resumidos** está activado. Aquí el bloque es el propio resumen: los mensajes resumidos se eliminan del Historial del chat solo en el turno en que se guarda un resumen nuevo, que es un turno en el que Past Events cambia de todos modos. Entre resúmenes, el historial mantiene el mismo punto de inicio.

El costo: justo tras un paso la IA ve hasta esa cantidad menos de mensajes antiguos de los que cabrían. Un paso mayor que la mitad de **Limitar los mensajes de contexto** cuenta como la mitad del límite, para que nunca queden solo unos pocos mensajes. La recuperación avanzada de memoria dimensiona el historial por escenas, así que este ajuste se oculta mientras está activada.

Si los resúmenes automáticos ocultan mensajes resumidos, mantén **Limitar los mensajes de contexto** al menos en esta suma: la **Cola de mensajes recientes**, el recuento **Cada** del resumen, dos mensajes por cada respuesta de **Lectura posterior**, uno por el mensaje al que se responde y el paso. Con una cola de 10, Cada 5, Lectura posterior 1 y un paso de 10, son 28. Un límite menor quita mensajes entre resúmenes y reescribe la caché cada vez. Parámetros avanzados muestra el número si el límite es inferior.

Con **Memory Recall** activado, los mensajes se guardan para recuperarlos cuando salen del límite. Con los pasos activados, esto empieza un paso antes, para poder recuperar un mensaje que un paso quite antes de tiempo.

### Excluir el razonamiento anterior

**Excluir el razonamiento anterior** está activado de forma predeterminada. Mantiene el razonamiento guardado de turnos anteriores fuera de los prompts nuevos. Déjalo activado salvo que tengas una razón clara para volver a enviar el razonamiento antiguo.

Al desactivarlo aparece **Past reasoning blocks** (Bloques de razonamiento anteriores). El valor predeterminado es 1, que conserva el bloque de razonamiento disponible más reciente. Un valor de 0 incluye todos los bloques disponibles. Esto no borra los pensamientos guardados, y solo se puede reenviar el razonamiento que admite la conexión actual.

## Image captioning

**Image captioning** (Descripción de imágenes) hace que Marinara describa con palabras cada imagen adjunta, usando otro modelo, en lugar de enviar la imagen. Úsalo con modelos que no pueden ver imágenes. Está desactivado de forma predeterminada.

1. En **Parámetros avanzados**, activa **Image captioning**.
2. Elige un modelo en el menú desplegable **Captioning model** (Modelo de descripción).
3. Si quieres, edita el **Prompt de descripción**, las instrucciones que se envían con cada imagen. El botón de restablecer, o vaciar el cuadro, vuelve al prompt de Image reading de todo el motor. El prompt se guarda solo para este chat, y **Guardar como predeterminado de la conexión** no lo copia.

El cuadro también se muestra cuando el interruptor está desactivado pero hay un modelo de **Image reading** (Lectura de imágenes) configurado en **Library › Connections** (Biblioteca › Conexiones): ese modelo describe las imágenes de este chat cuando el modelo del propio chat no puede verlas.

### Qué se le pide al modelo de lectura

En **Library › Connections**, abre **Image reading** en **Defaults** (Valores predeterminados) y elige **Image reading settings** (Ajustes de lectura de imágenes) debajo de la lista de modelos. Estos ajustes se aplican a todos los chats:

- **Instructions** (Instrucciones): el prompt del sistema que se envía con cada imagen. El **Prompt de descripción** propio de un chat lo reemplaza.
- **Request** (Solicitud): el mensaje que se envía con cada imagen. `{{filename}}` se convierte en el nombre de archivo de la imagen.
- **Answer length (tokens)** (Longitud de respuesta: tokens): 700 de forma predeterminada. Un modelo de razonamiento dedica parte de esa longitud a pensar, así que dale más espacio (o desactiva su razonamiento) si las descripciones llegan vacías o cortadas. El límite de **Max output tokens** (Máximo de tokens de salida) del modelo sigue aplicándose.
- **Temperature**: 0,2 de forma predeterminada.

**Instructions** y **Request** tienen un botón de restablecer que recupera el texto integrado. Vacía **Answer length** (Longitud de respuesta) o **Temperature** para volver a usar su valor integrado. Si un modelo local describe bien una imagen cuando se lo pides directamente pero no a través de Marinara, copia el prompt del sistema y la pregunta que usas directamente en **Instructions** y **Request**. El razonamiento incluido en la respuesta de un modelo (`<think>…</think>`) se elimina de la descripción.

Si no funcionó: cuando la descripción falla, porque la conexión que genera las descripciones está rota, se eliminó o no devuelve nada, la respuesta se detiene con el error **Image captioning failed**. Marinara no envía la imagen en su lugar. Repara o cambia el modelo de descripción, o desactiva **Image captioning**.

## Guías relacionadas

- [Editor de presets y Prompt Manager](presets.md)
- [Peek Prompt: mira lo que recibió la IA](../chats/peek-prompt.md)
- [Conectarse a un proveedor de IA](../connections/connecting-to-a-provider.md)
