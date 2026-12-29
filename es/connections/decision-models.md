# Modelos de decisión

Un modelo de decisión es un modelo pequeño que responde preguntas breves sobre tu chat para Marinara, como "Does the latest message move the scene to a new place?" o "What is Kaelen's mood: angry, sad or calm?". Algunos también pueden examinar las imágenes y los clips del chat. Lo usan los lorebooks (libros de trasfondo), los agentes personalizados, los prompts (las instrucciones enviadas a la IA), los chats grupales e Illustrator. Es opcional. Sin uno, los chats siguen funcionando y cada función usa el respaldo descrito en [Dónde lo usa Marinara](#where-marinara-uses-it).

Marinara usa las respuestas del modelo de decisión para decidir qué hacer y nunca las publica en el chat. Consulta [Qué puede responder un modelo de decisión](#what-a-decision-model-can-answer) para conocer los tipos de preguntas y ver ejemplos.

Nuestro consejo: déjalo en **None** (ninguno) si tienes dudas. Si quieres decisiones, usa Sidecar (el modelo integrado) si ya lo descargaste o un modelo de chat en un servidor que ya ejecutas. Ninguna de las dos opciones cuesta nada adicional.

<a id="what-a-decision-model-can-answer"></a>

## Qué puede responder un modelo de decisión

Cada respuesta llega como un número de 0 a 1: indica cuánta confianza tiene el modelo. Marinara convierte ese número en la respuesta que necesita una función.

### Sí o no

El modelo lee una declaración y dice qué tan probable es que sea verdadera. Marinara compara ese valor con un [umbral](#thresholds): si lo alcanza o lo supera, cuenta como sí. Es el tipo más común, usado por las preguntas de activación, los campos **Decision** de los lorebooks, `{{#if decision:"..."}}` y las comprobaciones de Illustrator.

| Declaración | Qué podría activar |
| --- | --- |
| `In the latest message, the characters move to a different location` | Un rastreador actualiza la ubicación solo en los turnos en que cambió. |
| `In the latest message, a dragon is physically present` | Una entrada de lorebook sobre dragones se incorpora al prompt. |
| `{{user}} asked a question that {{char}} has not answered yet` | Una línea del prompt recuerda al modelo que debe responderla. |
| `The latest message describes a fight` | Un agente de combate se ejecuta solo en este turno. |

### Una de varias respuestas

El modelo elige la opción que mejor encaja de una lista corta que escribes. Marinara pregunta por cada opción y conserva la de mayor puntuación, así que obtienes una respuesta, no varias. Usa `{{#if decision_choice:"..." == "..."}}`:

```text
{{#if decision_choice:"Kaelen's mood in the latest message" == "angry"}}
Kaelen speaks in short, clipped sentences.
{{else if decision_choice:"Kaelen's mood in the latest message" == "sad"}}
Kaelen speaks quietly and avoids eye contact.
{{else if decision_choice:"Kaelen's mood in the latest message" == "calm"}}
Kaelen speaks normally.
{{/if}}
```

Otras listas que funcionan bien: el tipo de escena (`combat`, `dialogue`, `exploration`, `rest`), el momento del día (`morning`, `afternoon`, `evening`, `night`) o en qué habitación de una casa ocurre la escena. Mantén las opciones diferenciadas y agrega una como `none of these` cuando pueda no encajar ninguna. Los agentes usan lo mismo para elegir uno de varios conjuntos de instrucciones, e Illustrator lo usa para elegir el tipo de clima.

### Una puntuación

Algunas funciones usan el número mismo en lugar de un sí o un no. El [orden de respuesta Smart](../chats/group-chats.md#response-order-individual-only) puntúa qué tan probable es que cada personaje hable a continuación y elige la puntuación más alta. [Advanced Memory](../agents/memory.md#optional-decision-model) puntúa la relevancia de cada escena pasada. **Test decisions** (Probar decisiones), en Peek Prompt, muestra la puntuación de cada declaración, lo que te ayuda a elegir un umbral. Consulta [Probar declaraciones de decisión](../chats/peek-prompt.md#testing-decision-statements).

<a id="pictures-and-clips"></a>

### Imágenes y clips

Un modelo de decisión integrado que lee imágenes puede responder los mismos tipos de preguntas sobre las imágenes del chat, como `The picture shows the character at the beach`. Liquid d1, Valen y Winnow leen imágenes, y la versión completa de Valen también lee clips cortos. Los demás modelos y todas las conexiones alojadas o de servidor solo leen texto y nunca reciben imágenes.

Nunca se envían imágenes a menos que las pidas, porque cada una hace que la respuesta tarde más:

- En una declaración, agrega `pictures:1` (hasta 3) o `clips:1`. Agrega `media_within:2` para preguntar solo cuando uno de los 2 mensajes más recientes tenga una imagen. Consulta [Imágenes y clips](../prompts/conditional-prompts.md#pictures-and-clips).
- En una entrada de lorebook, configura **Show the decision model** (Mostrar al modelo de decisión) debajo de su campo **Decision**. Consulta [Activación por decisión](../lorebooks/entries.md#decision-activation).
- En la pregunta de activación de un agente personalizado, configura **Show the decision model**. Consulta [Preguntas de activación](../agents/custom-agents.md#activation-questions).
- Funciones de imágenes propias de Marinara: consulta [Funciones que examinan imágenes](#features-that-look-at-pictures).

<a id="what-a-model-page-lists"></a>

### Qué enumera la página de un modelo

La página de cada modelo de decisión integrado muestra dos líneas:

- **Answers** (Respuestas) enumera para qué se creó el modelo: **Yes/no** (Sí/no), **Weighted choice** (Elección ponderada), **Score on a scale** (Puntuación en una escala) y, en algunos casos, **Boxes on a picture** (Recuadros en una imagen: dónde está algo en una imagen). Marinara hace preguntas de sí o no y de elección, y lee sus puntuaciones. Todavía no pide recuadros, así que esa línea solo describe el modelo.
- **Reads** (Lee) enumera **Text** (Texto), **Pictures** (Imágenes) y **Video**. Un tipo que solo lee otra versión del modelo se menciona después de los demás, por ejemplo "Video in its full release" (Video en su versión completa).

## Elegir un modelo de decisión

Antes de empezar, consulta [Cuál elegir](#which-one-to-pick).

1. Abre **Library → Connections** (Biblioteca → Conexiones) y haz clic en **Tareas ›** bajo **Modelo principal**.
2. Haz clic en **Decisión**. Se abre **Modelo para Decisión**.
3. Elige un modelo. La lista tiene tres grupos:
   - **None (decisions off)** (ninguno: decisiones desactivadas) es el predeterminado. No se pregunta nada y los campos de preguntas de activación del editor de agentes permanecen desactivados.
   - **Built-in model** (modelo integrado) enumera los modelos que Marinara ejecuta en tu computadora: **Built-in model**, **Built-in model (utility)** (modelo integrado: auxiliar) y **Built-in model (decisions)** (modelo integrado: decisiones). Nada sale de tu computadora.
   - **Connections** enumera tus conexiones que pueden responder decisiones: alojadas, o un modelo de chat en un servidor que ya ejecutas.

   Haz clic en una conexión a la izquierda para explorar sus modelos. Una conexión de NanoGPT, OpenRouter o Google Gemini enumera primero sus propios modelos de decisión, en **Decision models** (Modelos de decisión), y debajo sus modelos de chat, en **Chat models** (Modelos de chat). Una cuenta de Google Gemini solo enumera sus modelos de decisión, ya que sus modelos de chat no pueden responder decisiones. Un modelo de decisión que elegiste antes aparece encima de **Starred** (Favoritos), con el nombre de su conexión debajo.
4. Para probarlo, haz clic en el engranaje **Decision settings** (ajustes de decisión) de la fila y luego en **Test** (probar). Ese botón aparece para las entradas del modelo integrado. Para un modelo de decisión de TypeSafe, OpenRouter, NanoGPT o Google Gemini, abre **Edit model** (editar modelo) en él y haz clic en **Test provider** (probar proveedor). Para una conexión **Own decision server** (servidor de decisiones propio), usa **Test** en el menú **⋯** de la conexión.

Una prueba correcta muestra la probabilidad de sí y cuánto tardó la respuesta. Para un modelo en tu computadora también indica si había log-probabilidades disponibles y si el modelo responde directamente. Las log-probabilidades son los números de confianza del modelo para cada palabra que podría escribir. La prueba envía una muestra fija, no tu chat.

Si no funcionó, el mensaje explica por qué. Causas habituales: la clave fue rechazada, el servicio está limitando las solicitudes, el modelo integrado no está en ejecución o la respuesta superó el límite de tiempo. Consulta [Solución de problemas](#troubleshooting).

Las entradas que no pueden responder ahora permanecen en la lista, en gris y con el motivo. Elegir **None** desactiva las decisiones sin borrar ninguna pregunta de activación ni declaración de decisión.

<a id="which-one-to-pick"></a>

### Cuál elegir

- **Un modelo que ya ejecutas en Sidecar.** No cuesta nada adicional. Lo mejor para la mayoría de quienes usan Sidecar.
- **Un modelo de chat en tu propio servidor** (Ollama, LM Studio, llama.cpp u otro servidor compatible con OpenAI). No cuesta nada adicional. Útil cuando tu modelo se ejecuta fuera de Marinara, para no cargarlo dos veces.
- **Un modelo de decisión alojado** (TypeSafe, OpenRouter, NanoGPT o Google Gemini). Se factura por solicitud, y un turno puede hacer varias. Una suscripción de NanoGPT incluye algunos modelos de decisión, y OpenRouter enumera algunos gratuitos. Útil para teléfonos y computadoras que no ejecutan ningún modelo local.
- **El modelo de decisión integrado.** Un modelo creado específicamente para decisiones que Marinara descarga y ejecuta junto a tu modelo de chat, con su propio espacio en disco y memoria. La mayoría se ejecuta en casi cualquier computadora, algunos solo con el procesador. Es la única opción que puede examinar imágenes y clips. Consulta [Dejar que Marinara instale un modelo de decisión](#let-marinara-install-a-decision-model).

Si ya ejecutas un modelo local, pruébalo primero y prueba turnos de tus propios chats. La redacción importa mucho. Consulta [Redactar declaraciones](../prompts/conditional-prompts.md#writing-statements).

Jev y Open-Jev son modelos distintos. Jev es el modelo alojado de TypeSafe, disponible directamente o mediante OpenRouter. [Open-Jev](https://huggingface.co/ZefanCai/Open-Jev-2B) es un modelo publicado por separado y basado en Qwen, que Marinara puede ejecutar localmente. Las pruebas de Open-Jev no miden Jev alojado.

En Android (Termux), solo se ofrecen JevK5 y Liquid d1 como **Built-in decision model** (modelo de decisión integrado), y el procesador de un teléfono puede ser demasiado lento para ellos. Una conexión alojada es la opción práctica, por ejemplo Jev mediante OpenRouter. Consulta [Configurar una conexión Decision](#set-up-a-decision-connection).

Escribe los presets (ajustes guardados), las tarjetas y los agentes para "un modelo de decisión", nunca como "requiere Jev". Una declaración que pide imágenes sigue funcionando con un modelo que solo lee texto: recibe únicamente el texto. Usan la misma sintaxis de declaraciones con cualquier modelo, pero los modelos pueden dar respuestas distintas. Cuando importas contenido que usa decisiones, incluidos agentes personalizados e instalaciones desde la página Agentes, Marinara muestra un aviso con un enlace a esta guía. Restaurar un ZIP de perfil completo no lo muestra.

## Usar Sidecar

Si tienes descargado Sidecar, puedes usarlo para decisiones sin cuenta y sin costo. En la lista de decisiones, sus entradas se llaman **Modelo integrado**. Consulta [Configuración de Sidecar](local-model.md).

1. Haz clic en **Decisión** en la página **Tareas** (**Tareas ›** en la página Connections).
2. Elige **Built-in model** (o **Built-in model (utility)** si tienes uno).
3. Haz clic en el engranaje **Decision settings** y luego en **Test**.

Marinara hace una sola pregunta de sí o no al modelo, le permite escribir un token (un fragmento de texto) y lee la respuesta a partir de las probabilidades de ese token. No se escribe ninguna respuesta, así que la solicitud es corta. Una elección entre varias respuestas se formula como una pregunta de sí o no por respuesta.

El ajuste **Thinking** (razonamiento) controla qué pasa cuando un modelo no puede responder con una palabra. Algunos modelos siempre razonan primero.

| Thinking | Qué hace |
| --- | --- |
| **Auto (try one word, allow thinking if the model cannot)** (automático: intentar una palabra y permitir el razonamiento si el modelo no puede) | Predeterminado. Tras dos respuestas fallidas de una palabra seguidas, se permite que el modelo razone primero, y Marinara te lo indica. |
| **Off (always answer in one word)** (desactivado: responder siempre con una palabra) | Un modelo que no puede responder con una palabra no da respuesta. |
| **Allowed (let the model think first)** (permitido: dejar que el modelo razone primero) | Nunca pide al modelo que omita el razonamiento. |

Un modelo que razona primero tarda segundos, así que de forma predeterminada solo responde para comprobaciones que se ejecutan después de que la respuesta aparece en pantalla, como los agentes de posprocesamiento. Para que el modelo también decida si deben ejecutarse los agentes que actúan antes de la respuesta, activa **Also gate agents that run before the reply** (evaluar también los agentes que se ejecutan antes de la respuesta). Entonces cada respuesta espera a que conteste el modelo.

Puedes usar un umbral con las probabilidades de sí o no de un modelo de chat general, pero el modelo no se entrenó para que fueran tan precisas como las de un modelo creado específicamente para decisiones. Si el entorno de ejecución no devuelve log-probabilidades, cada respuesta es exactamente 1 o 0. Ajusta los umbrales con tus propios chats.

<a id="on-a-server-you-already-run"></a>

### En un servidor que ya ejecutas

Si tu modelo de chat se ejecuta en Ollama, LM Studio, llama.cpp u otro servidor compatible con OpenAI, puede responder decisiones sin que Marinara cargue una segunda copia.

1. Abre **Library → Connections**, haz clic en **Nueva conexión**, abre la pestaña **Decision** y elige **Own decision server** (servidor de decisiones propio). Escribe la misma dirección y clave que usa tu modelo de chat. (En la distribución clásica, el menú **⋯** del modelo tiene el acceso directo **Use this model for decisions**, usar este modelo para decisiones; este rellena los campos.)
2. Elige el modelo y haz clic en **Test decision** (probar decisión). Una prueba correcta indica si el servidor devolvió log-probabilidades y si el modelo tuvo que razonar primero. Haz clic en **Done** (listo).
3. Haz clic en **Decisión** en la página **Tareas** y elige el modelo nuevo.

También puedes crearla tú. Usa una conexión Decision con la fuente **OpenAI-compatible chat model (Ollama, LM Studio, llama.cpp)** (modelo de chat compatible con OpenAI: Ollama, LM Studio, llama.cpp), la misma dirección que tu conexión de chat (por ejemplo `http://localhost:11434/v1` para Ollama) y el nombre de modelo que usa el servidor.

Se consulta igual que Sidecar: una palabra de sí o no por declaración. Las declaraciones se envían de una en una, porque Marinara no puede saber cuántas solicitudes procesa tu servidor a la vez. **Thinking** siempre es **Auto** para una cuenta. Un servidor en otra computadora necesita `PROVIDER_LOCAL_URLS_ENABLED`. Consulta [Conectar un modelo local o autoalojado](local-self-hosted.md).

<a id="set-up-a-decision-connection"></a>

## Configurar una conexión Decision

Una conexión Decision alojada envía al servicio los mensajes recientes seleccionados y las declaraciones, y puede costar dinero. El orden de respuesta Smart también envía una [lista de personajes](#what-the-model-sees).

1. Abre **Library → Connections** y haz clic en **Nueva conexión**.
2. En la pestaña **Decision**, haz clic en **TypeSafe** u **Own decision server**. Para NanoGPT, consulta [Mediante NanoGPT](#through-nanogpt). Para OpenRouter o Google Gemini, consulta [Mediante OpenRouter o Google Gemini](#through-openrouter-or-google-gemini).
3. Introduce la **API key** (clave de API) o, para **Own decision server**, la **Server address** (dirección del servidor). Haz clic en **Connect** (conectar). La ventana se cierra y la página Connections muestra la nueva conexión.
4. Haz clic en **Decisión** en la página **Tareas** y elige el modelo nuevo.
5. Para probarlo, haz clic en el modelo en la página Connections para abrir **Edit model** y luego haz clic en **Test provider** en la tarjeta **Provider tests** (pruebas del proveedor). Un modelo de **Own decision server** no tiene ahí el botón **Test provider**. Haz clic en el botón **⋯** de la conexión, elige **Editar conexión** y haz clic en **Probar conexión** en su lugar.

Un **Test provider** correcto muestra la probabilidad, cuánto tardó la respuesta y el límite de tiempo de la conexión. **Probar conexión** solo indica si funcionó y cuánto tardó. La prueba espera al menos 10 segundos, o 5 segundos más que un límite mayor. Si la respuesta tardó más que el límite, el resultado lo indica: en los chats, esa respuesta contaría como ausencia de respuesta.

Si no funcionó, consulta [Solución de problemas](#troubleshooting).

Un modelo de decisión tiene estos campos. Haz clic en el modelo del panel para abrir **Edit model**, o haz clic en el engranaje **Ajustes de decisión** del modelo de decisión actual:

| Campo | Qué hace |
| --- | --- |
| **Decision source** (fuente de decisión) | **TypeSafe**, **OpenRouter**, **NanoGPT**, **Google Gemini**, **Custom System One endpoint** (endpoint System One personalizado) u **OpenAI-compatible chat model (Ollama, LM Studio, llama.cpp)**. Queda fija al crear el modelo. |
| **API key source** (origen de la clave de API) | **Enter a separate key (optional for local servers)** (introducir una clave aparte: opcional para servidores locales) o **Use key from …** (usar la clave de …) otra conexión. Las claves vinculadas siguen los cambios posteriores de la clave. Un modelo System One personalizado o compatible con OpenAI puede tomar prestada la clave de una conexión de chat personalizada solo cuando ambas direcciones tienen el mismo esquema, host y puerto. |
| **Recent-message token budget** (presupuesto de tokens de mensajes recientes) | Cuántos tokens estimados del chat se envían. De 1 a 30.000. 30.000 de forma predeterminada para TypeSafe, OpenRouter, NanoGPT y Google Gemini, y 3.500 para servidores personalizados. Un modelo de decisión de una cuenta de NanoGPT, OpenRouter o Google Gemini con un límite de entrada menor recibe, en cambio, tres cuartas partes de ese límite. Marinara descarta primero los mensajes más antiguos y después recorta la parte más antigua del mensaje más reciente. Una solicitud rechazada o que supera el presupuesto no da respuesta. |
| **Time limit (seconds)** (límite de tiempo en segundos) | Cuánto se espera cada declaración durante los chats. De 0,5 a 30. 1,5 de forma predeterminada, o 4 para NanoGPT y para un modelo de chat compatible con OpenAI. Consulta [Límites de tiempo](#time-limits). |
| **Encabezados de solicitud personalizados** | Encabezados adicionales que se envían con cada solicitud de decisión, como un objeto JSON, por ejemplo `{"x-billing-mode": "paygo"}`. No es para claves: se rechazan los encabezados de autenticación. |

TypeSafe envía las solicitudes a `https://api.typesafe.ai`. Puedes reemplazar su **Base URL** (URL base) por otro servidor que ejecute la API de TypeSafe, sin `/v1/systemone`. Sigue necesitando tu clave de TypeSafe, que se envía a ese servidor. **Custom System One endpoint** acepta un servidor System One que ejecutes tú, como Open-Jev o [Strands decider](#run-strands-decider-yourself). Introduce su dirección sin `/v1/systemone`. Un servidor de modelos de chat como Ollama no habla System One. Usa **OpenAI-compatible chat model** para él.

<a id="through-nanogpt"></a>

### Mediante NanoGPT

NanoGPT ofrece sus propios modelos de decisión, como Jev Latest, y responde a las solicitudes en su API de decisiones con tu clave de NanoGPT. Algunos están incluidos en la suscripción a NanoGPT y el resto se cobra de tu saldo.

1. Conecta NanoGPT como siempre. En **Nueva conexión**, la pestaña **Decisión** también lo enumera.
2. En **Found in NanoGPT — use it for:** (Encontrado en NanoGPT — úsalo para:), marca **Decision**. Marinara elige un modelo de decisión incluido en tu plan, primero Jev Latest.
3. Para elegir otro, haz clic en **⋯** en la conexión de NanoGPT, en **Add model** (Añadir modelo) y luego en la pestaña **Decision**. Solo enumera modelos de decisión. Una insignia **Plan** marca los incluidos en tu suscripción. Selecciona uno y haz clic en **Test decision**.

Los modelos de decisión se omiten de todas las listas de modelos de chat, ya que no pueden chatear.

De forma predeterminada, NanoGPT decide si una solicitud usa tu suscripción o tu saldo. Para usar siempre el saldo, abre **Edit model** en el modelo de decisión e introduce `{"x-billing-mode": "paygo"}` en **Encabezados de solicitud personalizados**.

<a id="through-openrouter-or-google-gemini"></a>

### Mediante OpenRouter o Google Gemini

Las conexiones de OpenRouter y Google Gemini también enumeran sus propios modelos de decisión, y Marinara los consulta en la API de decisiones del servicio con la clave de esa conexión. OpenRouter enumera muchos, algunos gratuitos (sus nombres terminan en `:free`). Google Gemini enumera uno, **Gemini Decision 1**.

1. Conecta OpenRouter o Google Gemini como siempre.
2. Haz clic en la fila **Decision**, bajo **Behind the scenes** (Entre bastidores) en el cuadro **Jobs** (Tareas), y luego en la conexión a la izquierda. Elige un modelo en **Decision models**.
3. Para probarlo, abre **Edit model** en él y haz clic en **Test provider**.

En una conexión de OpenRouter, los modelos de chat que devuelven log-probabilidades aparecen después, en **Chat models**, y también funcionan. Una conexión de Google Gemini ofrece solo su modelo de decisión.

Una conexión agregada antes de esta versión puede no mostrar **Decision models** al principio, porque su lista de modelos guardada es anterior a ellos. Haz clic en el botón de actualizar del selector, o espera: Marinara actualiza las listas de modelos guardadas una vez al día.

Una conexión de decisión **OpenRouter** independiente creada en **Nueva conexión** sigue funcionando. Consulta la misma API con su propia clave.

Algunos servicios alojados a veces tardan más de 1,5 segundos, lo que hace que las decisiones parezcan fallar al azar. Prueba varias veces y fija el límite por encima de la respuesta más lenta. Las declaraciones que se preguntan antes de la respuesta, como las decisiones de un preset o una pregunta de activación de un agente que se ejecuta antes de la respuesta, pueden retrasarla hasta ese tiempo cada una.

Al borrar una conexión cuya clave se usa para decisiones se muestra una advertencia. Después hay que volver a vincular la conexión Decision, y hasta entonces las decisiones no dan respuesta. Los archivos de conexión importados nunca contienen API keys ni vínculos a conexiones prestadas, así que restáuralos a mano.

<a id="where-marinara-uses-it"></a>

## Dónde lo usa Marinara

- Las [preguntas de activación](../agents/custom-agents.md#activation-questions) deciden si se ejecuta un agente personalizado. Sin respuesta: la pregunta no impide que se ejecute el agente. Siguen aplicándose las palabras clave y **Trigger Cadence** (frecuencia de activación).
- Las [declaraciones en prompts](../prompts/conditional-prompts.md#asking-the-decision-model) eligen texto al preparar el prompt de un chat o de un agente. Sin respuesta: la decisión se interpreta como no, así que un bloque de decisión usa su rama `{{else}}`, si existe.
- Los [campos Decision de lorebooks](../lorebooks/entries.md#decision-activation) comprueban Require o Trigger durante el análisis de lorebooks. Sin respuesta: una entrada Require no puede pasar a estar activa y la declaración Trigger no activa ninguna entrada. Una entrada que **Persistente** ya mantiene activa sigue activa, y una entrada Trigger puede seguir activándose por sus palabras clave.
- El [orden de respuesta Smart](../chats/group-chats.md#response-order-individual-only) puntúa quién habla después en un chat grupal, si está activado. Sin respuesta: el orden Smart hace su llamada habitual a la IA.
- [Automatizar personajes activos](../chats/group-chats.md#automate-active-characters-merged-only) pregunta quién está en la escena antes de cada respuesta en un grupo de Roleplay en modo Merged, si está en **Decision model** (modelo de decisión). Sin respuesta: si ningún personaje recibe respuesta, Marinara usa la última escena del Character Tracker o conserva la lista actual.
- [Comprobaciones del modelo de decisión de Illustrator](../media/scene-backgrounds.md#check-every-reply-with-a-decision-model) revisan cada respuesta de Roleplay en busca de un lugar nuevo o un cambio de clima, si están activadas en los ajustes de Illustrator del chat. Sin respuesta: los fondos cambian solo cuando lo pide Illustrator o World State, como antes.
- [Advanced Memory Recall](../agents/memory.md#optional-decision-model) puede usar su propio modelo de decisión para los límites de escena y la selección de recuerdos en Roleplay. Activa **Use Decision model** (usar modelo de decisión) en los ajustes de Advanced Memory de ese chat. Sin respuesta: las decisiones fallidas recurren a la recuperación o a las comprobaciones de escena habituales. Los resúmenes siguen usando el Helper model.

- Las [funciones que examinan imágenes](#features-that-look-at-pictures) comprueban las imágenes nuevas, omiten repeticiones, reutilizan fondos y marcan rostros de sprites, si están activadas. Necesitan un modelo de decisión que lea imágenes.

Una pregunta de activación decide si un agente se ejecuta. Una declaración de decisión dentro de su prompt decide qué se le dice a ese agente al ejecutarse. Usa `{{#if decision:"..."}}` para condiciones de sí o no y `{{#if decision_choice:"..." == "..."}}` para elegir entre respuestas.

<a id="features-that-look-at-pictures"></a>

### Funciones que examinan imágenes

Estas necesitan un modelo de decisión integrado que lea imágenes (Liquid d1, Valen o Winnow). Todas están desactivadas hasta que las actives. Sin un modelo así, aparecen en gris, con un ⓘ que explica el motivo. Puedes desactivar una que hayas activado antes.

| Función | Dónde | Qué hace |
| --- | --- | --- |
| **Picture check** (Comprobación de imágenes) | **Chat settings → Agents → Illustrator** (Ajustes del chat → Agentes → Illustrator) | Examina cada imagen nueva de Illustrator, versión del clima y selfie, y comprueba que muestre lo que se pidió. Una selfie también se compara con el avatar del personaje. **Make another if it doesn't match** (Crear otra si no coincide) dibuja una vez más si no coincide. **Always make two, keep the better** (Crear siempre dos y conservar la mejor) dibuja dos y conserva la que mejor coincida. Cada imagen adicional cuesta otra generación de imágenes. |
| **Also check** (Comprobar también) | Debajo de **Picture check** | Tus propias comprobaciones, una por línea, hasta 6, como `Kaelen has short red hair`. Empieza una línea con `not:` para algo que la imagen no deba mostrar, como `not: The picture has writing or a watermark`. |
| **Skip a picture the newest one already shows** (Omitir una imagen si la más reciente ya la muestra) | Tarjeta de Illustrator | Antes de dibujar, compara la imagen más reciente del chat con lo que se va a dibujar y la omite si volvería a mostrar la misma escena. Las imágenes que pides siempre se crean. |
| **Reuse a library background that looks like the place** (Reutilizar un fondo de la biblioteca que se parezca al lugar) | Tarjeta de Illustrator | Cuando ningún fondo de tu biblioteca lleva el nombre de un lugar nuevo, examina hasta 4 que compartan palabras con él y muestra uno que coincida en vez de dibujar uno nuevo. Consulta [Reutilizar imágenes que ya tienes](../media/scene-backgrounds.md#reusing-pictures-you-already-have). |
| **Flag faces that don't match their expression** (Marcar los rostros que no coincidan con su expresión) | Ventana **Generate Sprites** (Generar sprites), solo expresiones | Examina cada rostro después de dibujarlo y marca los que quizá no muestren su expresión, para que puedas desmarcarlos o volver a dibujarlos. Consulta [Generar sprites con IA](../characters/sprites.md#generate-sprites-with-ai). |

Una comprobación que no puede ejecutarse porque el modelo está desactivado, es lento o falla cuenta como aprobada: se conserva la imagen tal como se creó.

<a id="what-the-model-sees"></a>

## Qué ve el modelo

Para las preguntas de activación y las declaraciones de prompts y lorebooks, el modelo recibe la declaración y los mensajes recientes tal como se guardaron en el chat. No recibe tu preset, tu tarjeta de personaje, tu persona, las entradas de lorebook (tampoco las Constant), los resúmenes ni la salida de agentes. También se omite el texto colocado entre mensajes, como una entrada configurada en **@ Depth** (a una profundidad). Una declaración que dependa de uno de esos datos debe incluir el dato mismo.

- Las declaraciones de prompts y lorebooks, el orden de respuesta Smart y Automatizar personajes activos leen los últimos 5 mensajes. Este número es fijo.
- Las preguntas de activación leen la **Scan Depth** (profundidad de análisis) del agente, 5 de forma predeterminada.
- Cada mensaje lleva el nombre de quien habla. Se omiten los mensajes ocultos a la IA.
- Una comprobación que se ejecuta después de la respuesta, como la pregunta de un agente de posprocesamiento, también ve la respuesta que se escribió.
- Las macros de la declaración se completan primero, así que `{{char}}` llega como el nombre del personaje.
- Cuando los mensajes no caben en el presupuesto del modelo, se descartan primero los más antiguos.

**El orden de respuesta Smart** también envía una lista de personajes: el nombre, el estado, la actividad y la locuacidad de cada candidato cuando se conocen, además de hasta 300 caracteres de su personalidad o, si está vacía, de su descripción.

**Automatizar personajes activos** también envía una lista de personajes: el nombre de cada personaje y hasta 300 caracteres de su descripción o, si está vacía, de su personalidad, recortados a 100 caracteres o a solo los nombres cuando un reparto grande no cabe, además de los nombres que el Character Tracker vio por última vez. Si incluso solo con los nombres queda muy poco espacio para los mensajes, no se le pregunta al modelo y el Character Tracker lo sustituye. Las respuestas de un grupo Merged se etiquetan como "the narrator", porque una sola respuesta da voz a todos.

Un servicio de decisión alojado recibe estas listas además de los mensajes.

**Advanced Memory** usa su propio modelo de decisión por chat y no la regla de los últimos 5. Las comprobaciones de escena leen la ventana pertinente del historial. La recuperación envía texto reciente de la conversación y hasta 24 resúmenes archivados preseleccionados —más si **Maximum recalled scenes** (máximo de escenas recuperadas) es mayor—, y luego mensajes originales de las escenas que eligió el modelo, tras comprobar el acceso de los personajes. Los servicios alojados reciben estos textos, a veces en varios lotes. Cada pasada de recuperación recibe normalmente entre 10 y 25 segundos, según la velocidad del modelo. Las dos pasadas comparten 40 segundos por respuesta, así que una pasada puede recibir menos de 10 segundos. Las memorias sin respuesta a tiempo recurren a la recuperación habitual. Consulta [Modelo de decisión opcional](../agents/memory.md#optional-decision-model).

<a id="thresholds"></a>

## Umbrales

Las probabilidades no son comparables entre modelos. El mismo ejemplo puede puntuar 0,99 en uno y 0,2 en otro. El umbral predeterminado de sí o no depende del modelo:

- **Modelo integrado o conexión de modelo de chat compatible con OpenAI:** 0,5
- **Conexión de TypeSafe, OpenRouter, NanoGPT, Google Gemini o Custom System One:** 0,5
- **Modelo de decisión integrado:** la recomendación del propio modelo, medida en turnos de roleplay donde fue posible: 0,3 para JevK5, Liquid d1 y Valen-Decision 1.5 4B; 0,5 para la versión completa de Valen y Winnow (aún no medidos); 0,1 para Open-Jev 2B y 9B

**Run when probability is at least** (ejecutar cuando la probabilidad sea al menos) de un agente reemplaza este valor. El editor ofrece restaurar la recomendación del modelo cuando el valor guardado difiere. Compruébalo siempre que cambies de modelo. Las declaraciones en prompts y los campos Decision de lorebooks usan el valor predeterminado del modelo, y el umbral de un agente no cambia el suyo.

Un Open-Jev autoalojado detrás de una conexión Custom System One sigue usando 0,5, porque Marinara no puede calibrar endpoints personalizados arbitrarios. Sus resultados pueden diferir de los del Open-Jev integrado, incluida la interpretación de un resultado positivo inferior a 0,5 como no.

<a id="time-limits"></a>

## Límites de tiempo

Una decisión que no llega a tiempo no da respuesta, y la generación continúa con el respaldo de la función (consulta [Dónde lo usa Marinara](#where-marinara-uses-it)). Cada límite es por declaración. Una solicitud con varias declaraciones recibe el límite para cada una, y cada respuesta Choice cuenta como una declaración. Un modelo local solo procesa unas pocas solicitudes a la vez, así que las declaraciones esperan su turno, y el tiempo de una declaración empieza cuando el modelo comienza con ella.

- **Conexión de TypeSafe, OpenRouter, Google Gemini o Custom System One:** 1,5 segundos, o tu **Time limit**. OpenRouter y Google Gemini respondieron entre 0,2 y 0,5 segundos en las mediciones.
- **Modelo de decisión de NanoGPT:** 4 segundos, o tu **Time limit**. Respondió entre 0,4 y 2,5 segundos en las mediciones.
- **Conexión de modelo de chat compatible con OpenAI:** 4 segundos, o tu **Time limit**. Un modelo que debe razonar primero recibe al menos 20 segundos.
- **Modelo integrado:** 4 segundos. Un modelo que debe razonar primero recibe 20 segundos.
- **Modelo de decisión integrado:** Open-Jev recibe 4 segundos para la primera declaración, y cada una de las siguientes recibe su tiempo medido: 0,35 segundos para 2B y 0,8 segundos para 9B. Los demás modelos miden su velocidad de lectura cada vez que se inician y sus límites se ajustan a ella, así que un procesador lento recibe más tiempo. Cada imagen o clip que pide una declaración añade tiempo adicional. Hasta que el modelo se haya iniciado una vez, recibe 4 segundos por declaración, 30 segundos por imagen y 60 por clip.

Las solicitudes de decisión se detienen cuando cancelas una generación.

## Otros ajustes

Están en el engranaje **Decision settings**:

- **Also use it to pick who speaks in Smart response order** (usarlo también para elegir quién habla en el orden de respuesta Smart) está desactivado de forma predeterminada. Consulta [Chats grupales](../chats/group-chats.md#response-order-individual-only).
- **Decision statements per turn** (declaraciones de decisión por turno) limita la planificación de declaraciones de prompts y lorebooks. 32 de forma predeterminada, hasta 255. El margen se aplica en varias etapas y no es un límite único para todas las solicitudes ni para el gasto de un turno. Las preguntas de activación de agentes y el orden de respuesta Smart son independientes. Consulta [Límites y costo](../prompts/conditional-prompts.md#limits-and-cost).
- **Also gate agents that run before the reply** y **Thinking** aparecen para las entradas del modelo integrado que pueden razonar. El **Built-in decision model** nunca razona, así que no tiene ninguno de los dos.

<a id="plan-for-wrong-answers"></a>

## Prevé respuestas incorrectas

Cualquier modelo puede responder incorrectamente, y las respuestas "sí" correctas pueden quedar cerca del umbral.

- Usa una decisión para afinar una respuesta, nunca para algo indispensable para el chat. Si una decisión es incorrecta o falta, la respuesta debería quedar menos adaptada, sin dejar de funcionar.
- No supedites el consentimiento, las advertencias de contenido ni las instrucciones de seguridad a una decisión.
- Para un agente que solo se ejecuta con una pregunta de activación, configura **Bypass the question after this many messages** (omitir la pregunta después de esta cantidad de mensajes), para que un modelo que siga respondiendo que no no pueda impedir que el agente se ejecute alguna vez.

<a id="troubleshooting"></a>

## Solución de problemas

- **La prueba falla.** El mensaje explica por qué: la clave fue rechazada, el servicio está limitando las solicitudes, el modelo integrado no está en ejecución, el modelo de decisión no está instalado, el modelo no respondió sí o no, o se agotó el tiempo.
- **Una conexión no muestra Decision models en el selector.** Su lista de modelos guardada es anterior a sus modelos de decisión. Haz clic en el botón de actualizar junto al nombre de la conexión en el selector.
- **El servidor no tiene ese endpoint.** La fuente Decision no corresponde al servidor. Ollama, LM Studio y otros servidores de modelos de chat necesitan **OpenAI-compatible chat model**. **Custom System One endpoint** es solo para servidores System One como Open-Jev.
- **La respuesta superó el límite de tiempo, o las decisiones solo funcionan a veces.** El servicio es a veces más lento que el **Time limit**. Prueba varias veces y sube el límite por encima de la respuesta más lenta.
- **Un agente con pregunta de activación se ejecuta cada turno.** No hay ningún modelo de decisión configurado o no responde, así que el agente se ejecuta como si no tuviera pregunta. Haz una prueba.
- **Una rama de decisión en un prompt nunca aparece.** Consulta [Cuando una rama de decisión nunca aparece](../prompts/conditional-prompts.md#when-a-decision-branch-never-appears).
- **El orden de respuesta Smart sigue haciendo su llamada habitual a la IA.** El interruptor está desactivado o el modelo de decisión no respondió en ese turno.
- **Los ajustes de imágenes aparecen en gris con un ⓘ.** El modelo de decisión seleccionado solo lee texto o no hay ningún modelo de decisión configurado. Elige Liquid d1, Valen o Winnow como **Built-in decision model**. Consulta [Qué modelo de decisión integrado elegir](#which-built-in-decision-model).
- **Una declaración con `pictures:` se interpreta como no.** Con `media_within:`, ninguno de los mensajes más recientes tenía una imagen. De lo contrario, la imagen hizo que la respuesta tardara más que su límite de tiempo. La línea **On this computer** (En esta computadora) de la página del modelo muestra cuánto tarda una imagen.
- **Un modelo dice que no puede ejecutarse aquí.** El motivo debajo de la lista indica qué falta, como una función del procesador, una generación de tarjeta gráfica o una biblioteca. Elige otro modelo; Liquid d1 y JevK5 se ejecutan en casi cualquier computadora.
- **Automatizar personajes activos sigue al Character Tracker.** El modelo no respondió para todos los personajes, razona primero y **Also gate agents that run before the reply** está desactivado, o el reparto es demasiado grande para la entrada del modelo incluso solo con los nombres.

Para ver las puntuaciones y salidas de las decisiones durante la generación, activa Debug Mode o establece el nivel de registro en debug. Consulta [Niveles de registro](../CONFIGURATION.md#logging-levels). Para probar tus propias declaraciones sin generar una respuesta, abre **Peek Prompt → Decision diagnostics → Test decisions** (Peek Prompt → diagnóstico de decisiones → probar decisiones). Las pruebas explícitas llaman al modelo seleccionado y pueden costar dinero en un servicio alojado. Consulta [Probar declaraciones de decisión](../chats/peek-prompt.md#testing-decision-statements).

<a id="let-marinara-install-a-decision-model"></a>

## Dejar que Marinara instale un modelo de decisión

El **Built-in decision model** es un modelo creado específicamente para decisiones que Marinara descarga y ejecuta en tu computadora, junto a tu modelo de chat. Nada sale de tu computadora. Su uso de memoria se suma al de tu modelo de chat. Si ya ejecutas un modelo local, prueba primero sus decisiones.

<a id="which-built-in-decision-model"></a>

### Qué modelo de decisión integrado elegir

| Modelo | Descarga | Lee | Idiomas | Se ejecuta en |
| --- | --- | --- | --- | --- |
| **JevK5 4B** | Aproximadamente 2,7 GB | Texto | Inglés | Casi cualquier computadora: gráficos NVIDIA, AMD, Intel o Apple, o solo el procesador. Usa el mismo entorno de ejecución que Sidecar. |
| **JevK5 2B** | Aproximadamente 2 GB | Texto | Inglés | Igual que 4B. Más rápido en un procesador o una tarjeta gráfica pequeña, un poco menos preciso. |
| **Liquid d1 3B** | Aproximadamente 2,3 GB | Texto, imágenes | 16, incluidos japonés, chino, coreano, alemán, español y ruso | Casi cualquier computadora. La opción para chats que no están en inglés. Gratuito para particulares y para empresas con ingresos anuales inferiores a 10 millones de dólares. |
| **Valen-Decision 1.5 4B** | Aproximadamente 5,8 GB | Texto, imágenes | 8 comprobados | Linux en un procesador Intel o AMD de 64 bits, solo con el procesador. |
| **Valen-Decision 1.5 2B (full release)** | Aproximadamente 6,4 GB | Texto, imágenes, clips | No se indica | Windows, macOS en Apple silicon y Linux, con el procesador. Necesita unos 6 GB de memoria. |
| **Valen-Decision 1.5 4B (full release)** | Aproximadamente 11,8 GB | Texto, imágenes, clips | 8 comprobados | Igual que 2B. Necesita unos 12 GB de memoria y es más lento, pero más preciso. |
| **Winnow E4B** | Aproximadamente 9 GB | Texto, imágenes | No se indica | Solo Linux con una tarjeta NVIDIA de la serie RTX 50, las bibliotecas CUDA 13 y un procesador con AVX-512 (como AMD Ryzen 7000 o 9000; los chips Intel actuales para portátiles y computadoras de escritorio no lo tienen). Necesita unos 11 GB de memoria gráfica. |
| **Open-Jev 2B** | Aproximadamente 4,6 GB | Texto | Inglés | Linux con una tarjeta NVIDIA de la serie RTX 20 o posterior y el controlador 580 o posterior. Usa unos 4,8 GB de memoria gráfica y 10 GB de disco. |
| **Open-Jev 9B** | Aproximadamente 19,4 GB | Texto | Inglés | Igual que 2B. Usa unos 23,6 GB de memoria gráfica, así que en una tarjeta de 24 GB no cabe nada más junto a él. |

En 20 turnos de roleplay en 8 idiomas, JevK5 4B, Liquid d1 y Valen-Decision 1.5 4B respondieron correctamente los 20. Elige Liquid d1 si tienes dudas, o la versión completa de Valen si quieres que lea clips.

Antes de descargar nada, Marinara comprueba que tu computadora pueda ejecutar el modelo: el sistema, las funciones del procesador, la tarjeta gráfica y sus bibliotecas, y la memoria libre. Un modelo que no puede ejecutarse permanece en la lista, marcado como **(cannot run here)** (no puede ejecutarse aquí), e indica el motivo.

### Instalar uno

1. Abre **Library → Connections**. En **En este dispositivo**, haz clic en **Decisiones**. Si no lo ves, haz clic primero en **… más en este dispositivo**.
2. Elige un modelo en la lista **Model** (Modelo). Debajo verás su descripción, luego **Answers** y **Reads** (consulta [Qué enumera la página de un modelo](#what-a-model-page-lists)), sus idiomas y licencias.
3. Haz clic en **Download** (Descargar) junto al nombre y el tamaño del modelo. Confirma el tamaño, el dictamen de hardware y las licencias. No se descarga nada antes de eso.
4. Haz clic en **Use for Decision** (Usar para Decisión), o elige **Built-in model (decisions)** para **Decisión** en la página **Tareas**.

Una vez que un modelo se ha ejecutado, su página también muestra **On this computer** con lo que tardó ahí: unos pocos turnos de chat, una imagen y un clip para los modelos que los leen. Estos tiempos provienen de tu propia computadora, así que indican cuánto más tarda una declaración cuando pide una imagen.

Para cambiar, elige otro modelo de la lista. Un modelo que ya descargaste aparece marcado como **(downloaded)** (descargado), y **Use this model** (Usar este modelo) cambia a él sin volver a descargarlo.

Otros controles de la página:

- **Turn off** (Desactivar) detiene el modelo y conserva sus archivos. **Turn on** (Activar) lo inicia de nuevo.
- **Runs on** (Se ejecuta en) elige la tarjeta en una computadora con varias tarjetas NVIDIA. Cambiarla detiene el modelo, que vuelve a iniciarse en la nueva tarjeta.
- **Starts** (Se inicia) está en **When an agent first needs it** (Cuando un agente lo necesite por primera vez) de forma predeterminada, o en **With Marinara** (Con Marinara).
- **Install from a repository** (Instalar desde un repositorio) acepta un modelo de decisión en Hugging Face como `owner/model-name`: un checkpoint de Open-Jev, un GGUF que se declara modelo de decisión o un paquete GGUF de Valen. Agrega `:Q8_0` después del nombre para elegir un tamaño de GGUF. Haz clic en **Check** (Comprobar). Marinara lee lo que los archivos dicen de sí mismos y muestra el tamaño y las licencias. Rechaza con el motivo un repositorio que no pueda verificar. Después haz clic en **Download and install this one** (Descargar e instalar este).
- **Remove files** (Eliminar archivos) borra el modelo y su entorno de ejecución.
- **Reinstall** (Reinstalar) aparece cuando el modelo instalado no puede iniciarse porque sus archivos o su entorno de ejecución faltan o están desactualizados, normalmente después de una actualización. El modelo queda marcado como **Needs reinstall**. Reinstalar conserva los archivos que ya están descargados y completos, así que normalmente solo vuelve a descargarse el entorno de ejecución.

La primera respuesta de un modelo tras iniciarse es más lenta, así que Marinara hace una pregunta de calentamiento mientras lo carga. Si falla, el modelo se inicia de todos modos y la primera pregunta real asume esa demora. Si el modelo se detiene justo después de iniciarse, la página indica el motivo, por ejemplo que al procesador le falta una función que necesita.

<a id="run-strands-decider-yourself"></a>

### Ejecutar Strands decider por tu cuenta

[Strands decider 2B](https://huggingface.co/StrandsAgents/strands-decider-2B-hobson-v19) es otro modelo de decisión abierto (Apache-2.0) que habla System One. Marinara no puede instalarlo, pero funciona como **Custom System One endpoint** mientras lo mantengas en ejecución.

1. En un entorno con Python 3.10 o posterior, instálalo e inicia su servidor:

   ```bash
   pip install strands-decider
   strands-decider serve StrandsAgents/strands-decider-2B-hobson-v19 --port 8000
   ```

   Usa una GPU NVIDIA o Apple silicon cuando encuentra uno de ellos y, si no, el procesador, con menor velocidad. El primer inicio descarga el modelo y unos 4,6 GB de pesos base, y sus paquetes de Python ocupan unos 5,5 GB. El servidor no tiene contraseña, así que mantenlo en `127.0.0.1`.

2. Añade una conexión **Own decision server** con la **Server address** `http://127.0.0.1:8000`. Cualquier nombre de modelo funciona.
3. Elígelo en la fila **Decision** y pruébalo con **Test** en el menú **⋯** de la conexión. Su primera respuesta tras iniciarse tarda unos 2 segundos, más que el límite de tiempo predeterminado, así que pruébalo una vez antes de chatear.

Sus probabilidades están calibradas, así que el umbral predeterminado de 0,5 le resulta adecuado, a diferencia de un Open-Jev autoalojado (consulta [Umbrales](#thresholds)). Sus respuestas dependen de la redacción, así que sigue [Redactar declaraciones](../prompts/conditional-prompts.md#writing-statements).

## Guías relacionadas

- [Crear agentes personalizados](../agents/custom-agents.md)
- [Prompts condicionales](../prompts/conditional-prompts.md)
- [Chats grupales](../chats/group-chats.md)
- [Configuración de Sidecar](local-model.md)
- [Conectarse a un proveedor de IA](connecting-to-a-provider.md)
