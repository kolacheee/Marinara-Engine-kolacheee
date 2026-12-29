# Conectar un modelo local o autoalojado

Esta guía conecta Marinara Engine a un modelo de IA que se ejecuta en tu propia computadora o en tu propio servidor, a través de un programa como Ollama, LM Studio, KoboldCpp, llama.cpp, TabbyAPI, vLLM o text-generation-webui (oobabooga). Para Sidecar, el pequeño modelo integrado que Marinara ejecuta por su cuenta sin un servidor aparte, consulta [Configuración de Sidecar](local-model.md).

## Configurar una conexión compatible con OpenAI

En la app, este tipo de conexión se llama **OpenAI-compatible** (compatible con OpenAI). Significa que el servidor acepta el mismo formato de solicitud que la API de chat de OpenAI. Ollama, LM Studio, KoboldCpp, llama.cpp, TabbyAPI, vLLM y text-generation-webui lo aceptan.

Antes de empezar, instala un servidor de modelos, inícialo y carga un modelo en él. Por ejemplo, descarga Ollama desde `ollama.com` y sigue sus pasos para descargar un modelo. Marinara se conecta al servidor y no lo inicia por ti. El servidor responde las solicitudes en una dirección web de tu computadora, llamada endpoint.

1. Abre **Biblioteca → Conexiones**, haz clic en **Nueva conexión** y luego en **En esta computadora**, arriba. (En un teléfono u otra computadora que acceda a Marinara por la red, esto se refiere a la computadora donde se ejecuta Marinara). La lista se abre en la pestaña **Texto**.
2. Los servidores que Marinara encontró en ejecución en su computadora aparecen primero, con la cantidad de modelos de cada uno. Bajo **Autoalojado**, haz clic en tu servidor: **Ollama**, **LM Studio**, **KoboldCpp**, **llama.cpp**, **TabbyAPI**, **vLLM** o **text-generation-webui**. También puedes escribir su nombre en **Buscar un trabajo, modelo o servicio**: `tabby`, `vllm`, `ooba` y `oobabooga` también los encuentran. Para cualquier otro servidor, haz clic en **Proxy**, arriba, y escribe su dirección.
3. Revisa **Dirección del servidor**. Para los servidores nombrados ya está rellenada con la dirección habitual. Para otro servidor, escribe su dirección. Consulta la tabla de abajo. También funciona una dirección de chat completa que termine en `/chat/completions`. Marinara usa la parte anterior. Marinara comprueba la dirección mientras escribes e indica debajo del campo si el servidor responde.
4. La mayoría de los servidores locales no necesitan una clave, así que deja vacío **API key (opcional)**. TabbyAPI es diferente: crea una clave la primera vez que se inicia y rechaza las solicitudes sin ella, así que su campo **API key** está justo debajo de la dirección. Pega la `api_key` de `api_tokens.yml`, en la carpeta de TabbyAPI (o desactiva su comprobación de clave con `disable_auth`). **Más opciones** contiene **Solicitudes por minuto** y **Solicitudes en paralelo** (consulta [Las solicitudes se procesan por orden de tarea](#requests-go-in-task-order)).
5. Haz clic en **Conectar**. Si la comprobación falló, el botón dice **Continuar de todos modos** y guarda la conexión sin que la comprobación haya pasado.
6. La ventana ahora dice "_Tu conexión_ está conectada" y luego "Se encontraron N modelos en _tu conexión_. Úsalos para:" (o "Encontrado en _tu conexión_ — úsalo para:"). Marca **Principal** para responder tus chats con este servidor. Cuando el servidor muestra más de un modelo, elige el modelo en el menú desplegable bajo **Principal**; si no, la línea de abajo indica el modelo que usará. Haz clic en **Listo**. **Omitir por ahora** (o cerrar el panel) agrega la conexión sin asignarle una tarea; asígnale una más tarde en el cuadro **Modelo principal** de la parte superior de **Conexiones**.

Ahora la conexión aparece en **Conexiones** con sus modelos. Un servidor con nombre (Ollama, LM Studio...) conserva su nombre; uno que añadas por dirección en **Proxy** recibe el nombre de esa dirección, como `192.168.1.20:5001`. Para cambiarle el nombre, haz clic en su título.

Si no funcionó:

- **Marinara no pudo comunicarse con** la dirección. Comprueba que el servidor esté en ejecución y que la dirección y el puerto coincidan.
- La dirección está en otra computadora. Consulta [Alcanzar un servidor en otra computadora](#reach-a-server-on-another-computer).

Para un servidor de voz que ejecutes tú, como Kokoro o AllTalk, consulta [Tu propio servidor de voz](../media/tts-setup.md#your-own-speech-server).

<a id="use-whatever-model-the-server-has-loaded"></a>

## Usar el modelo que tenga cargado el servidor

Un servidor local o autoalojado puede responder con el modelo que tiene cargado, así que su conexión puede tener un modelo **Predeterminado**. En la tabla de Conexiones dice "El modelo que tenga cargado el servidor" y no tiene estrella.

- llama.cpp y KoboldCpp ejecutan un solo modelo y responden con él sin importar el nombre que indique la solicitud, así que Predeterminado no envía ningún nombre de modelo.
- Ollama y LM Studio necesitan un nombre. Para ellos, Predeterminado pregunta al servidor qué modelo está en ejecución (`/api/ps` de Ollama, el modelo cargado de LM Studio) y envía ese nombre. Si Ollama no ejecuta ningún modelo, la respuesta se detiene con "Ollama no tiene ningún modelo en ejecución": inicia uno con `ollama run <model>` o agrega un modelo con nombre. Si Ollama en su dirección habitual (puerto 11434) no responde esa pregunta, la respuesta se detiene con "Ollama no indicó qué modelo está en ejecución" en lugar de enviar la solicitud sin nombre.
- Una conexión nueva para un servidor en tu computadora o red puede empezar con un modelo **Predeterminado**, según el servidor. Si la tuya no tiene ninguno, o para agregar uno más tarde, haz clic en **⋯** en la conexión y elige **Añadir modelo**. **Predeterminado** es la primera fila.
- Usa **Predeterminado** como cualquier otro modelo: conviértelo en **Principal** en el cuadro **Modelo principal** o elígelo en **Modelo para este chat**.
- Haz clic en **Default** para darle sus propios ajustes, como sus parámetros y su preset de prompt, igual que harías con un modelo con nombre.

**Predeterminado** está disponible para un servidor en tu computadora o tu red, y para Grok CLI, que tiene su propio valor predeterminado (consulta [CLI de suscripción](subscription-clis.md)). Un servicio de API alojado necesita un nombre de modelo.

<a id="addresses-of-common-local-servers"></a>

## Direcciones de los servidores locales comunes

Un puerto es el canal numerado que usa un servidor en tu computadora. `localhost` significa esta misma computadora, así que estas direcciones funcionan tal como están escritas cuando Marinara y el servidor se ejecutan en la misma computadora (no en Docker; consulta [Marinara en Docker](#marinara-in-docker)).

| Servidor                | Dirección                     | Notas                                                         |
| --- | --- | --- |
| Ollama                | `http://localhost:11434/v1` |                                                               |
| LM Studio             | `http://localhost:1234/v1`  |                                                               |
| KoboldCpp             | `http://localhost:5001/v1`  |                                                               |
| llama.cpp             | `http://localhost:8080/v1`  |                                                               |
| TabbyAPI              | `http://localhost:5000/v1`  | Necesita su clave de `api_tokens.yml`, salvo que hayas desactivado esa comprobación. |
| vLLM                  | `http://localhost:8000/v1`  | Solo necesita una clave si lo iniciaste con `--api-key`.                |
| text-generation-webui | `http://localhost:5000/v1`  | También se llama oobabooga. Inícialo con `--api`.                 |

Cada servidor nombrado tiene su propia ficha bajo **Autoalojado**, que rellena esta dirección. TabbyAPI y text-generation-webui comparten el puerto 5000, así que ejecuta solo uno de ellos en ese puerto, o cambia el puerto en uno de ellos y en **Dirección del servidor**.

Los nombres que terminan en `.local` (como `http://gpu-box.local:11434/v1`) funcionan sin ningún ajuste, igual que `localhost`.

En **Edit model** (Editar modelo), el campo de dirección advierte: "Only use URLs from providers you trust. A malicious endpoint could intercept your messages and API keys." (Usa solo URLs de proveedores en los que confíes. Un endpoint malicioso podría interceptar tus mensajes y API keys). Introduce solo una dirección que hayas configurado tú o en la que confíes plenamente.

En Windows, un servidor en ejecución puede quedar bloqueado de todos modos. Si Marinara no lo detecta, puede que Windows Defender Firewall lo esté bloqueando. Abre **Windows Security → Firewall & network protection → Allow an app through firewall** (Seguridad de Windows → Firewall y protección de red → Permitir una aplicación a través del firewall) y añade Node.js o tu programa de servidor.

<a id="test-the-connection"></a>

## Probar la conexión

**Connect** ya comprobó la dirección. Para comprobar que el modelo responde:

1. Haz clic en tu modelo en el panel **Connections**. Se abre el editor del modelo.
2. En **Pruebas del proveedor**, haz clic en **Enviar mensaje de prueba**. Envía un mensaje breve y muestra la respuesta, cuántos tokens usó y por qué terminó. **Recortada al alcanzar el límite de salida** significa que **Máximo de tokens de salida** la detuvo.

Si pasa, abre un chat y elige el modelo en **Model for this chat** (Modelo para este chat). Consulta [Elegir un modelo para un chat](connecting-to-a-provider.md#choosing-a-model-for-one-chat).

Si la prueba falla, comprueba que el servidor esté en ejecución con un modelo cargado y que la dirección y el puerto coincidan exactamente. Para un servidor en otra computadora, revisa los pasos de abajo.

<a id="reach-a-server-on-another-computer"></a>

## Alcanzar un servidor en otra computadora

Las direcciones como `localhost`, `127.0.0.1` y los nombres `.local` siempre funcionan. Si tu servidor de modelos está en otra computadora de tu red, Marinara bloquea esa dirección privada de forma predeterminada, y la comprobación de la dirección lo indica. Quien ejecuta el servidor de Marinara puede permitirla con una variable de entorno, un ajuste que el servidor lee cuando arranca.

1. Abre el archivo `.env` del servidor. En una instalación normal está en la carpeta del proyecto de Marinara. Para Docker y Podman, consulta [Referencia de configuración del servidor](../CONFIGURATION.md#edit-the-env-file).
2. Añade esta línea:

```
PROVIDER_LOCAL_URLS_ENABLED=true
```

3. Guarda el archivo y reinicia el servidor de Marinara.
4. Usa la dirección de la otra computadora, como `http://192.168.1.50:11434/v1`.

En Android, este ajuste está activado de forma predeterminada cuando no lo configuras.

## Usar el modelo para decisiones

El mismo modelo puede responder preguntas de decisión, como las comprobaciones de activación de agentes, sin cargar una segunda copia. Abre **Library → Connections**, haz clic en **Nueva conexión**, abre la pestaña **Decision** (Decisión), elige **Own decision server** (Servidor de decisiones propio) y escribe la misma dirección. (En la distribución clásica, el menú **⋯** del modelo tiene el acceso directo **Use this model for decisions**, Usar este modelo para decisiones; este rellena los campos por ti.) Consulta [Modelos de decisión](decision-models.md#on-a-server-you-already-run).

<a id="requests-go-in-task-order"></a>

## Las solicitudes se procesan por orden de tarea

Una conexión compatible con OpenAI a un servidor en tu propia computadora o red doméstica recibe dos solicitudes a la vez de Marinara, por orden de tarea: primero los agentes que se ejecutan antes de la respuesta, luego la respuesta, después los agentes que se ejecutan junto a ella o después de ella y, por último, todo lo demás. Uno de los dos espacios se reserva para la respuesta, así que un rastreador o un auxiliar de memoria nunca hace que la respuesta tenga que esperar detrás de él.

Si tu servidor ejecuta un número distinto de solicitudes a la vez (por ejemplo, `OLLAMA_NUM_PARALLEL` en Ollama o el ajuste de solicitudes en paralelo en LM Studio o KoboldCpp), haz clic en **Clave, dirección, saldo** en la tarjeta de la conexión para abrir **Editar conexión**, abre **Más opciones** y establece **Solicitudes en paralelo** en el mismo número (muestra 2 cuando está vacío). Con dos o más, los rastreadores y las tareas en segundo plano dejan un espacio libre para la respuesta. Con 1, Marinara envía una solicitud a la vez, por lo que una respuesta puede tener que esperar a que termine un rastreador en ejecución.

## El interruptor Treat as local/custom endpoint

En **Edit model**, un interruptor llamado **Treat as local/custom endpoint** (Tratar como endpoint local/personalizado) está en **Local / custom endpoint** (Endpoint local / personalizado). Está desactivado de forma predeterminada. El interruptor solo aparece con modelos antiguos que no están vinculados a una conexión. Los modelos que añades ahora nunca lo muestran.

Actívalo para un proxy o un servidor autoalojado que no sea un servicio conocido. Hace que Marinara siempre intente las llamadas a herramientas, y permite que Professor Mari use un método de herramientas de respaldo (un protocolo de herramientas JSON) en lugar de solo las llamadas nativas a herramientas. Actívalo si Professor Mari se detiene después de usar una herramienta, o si tu servidor afirma ser compatible con OpenAI pero no maneja bien las llamadas a herramientas. Si tu modelo funciona sin él, déjalo desactivado.

## Para usuarios avanzados de modelos locales

### Solo chat completions

Marinara envía cada solicitud al endpoint de chat completions del servidor (`/v1/chat/completions`) como una lista de mensajes. No tiene un modo de text completion ni plantillas instruct propias: el servidor convierte los mensajes al formato de prompt del modelo con su plantilla de chat. Si las respuestas salen en un formato incorrecto, corrige la plantilla en el servidor, por ejemplo con `--jinja` o `--chat-template <name>` de llama.cpp, o con el ajuste de plantilla de chat en LM Studio, KoboldCpp o TabbyAPI.

<a id="which-samplers-reach-which-server"></a>

### Qué muestreadores recibe cada servidor

| Ajuste en Marinara | Clave de la solicitud | Notas |
| --- | --- | --- |
| **Temperatura**, **Top P**, **Máximo de tokens de salida** | `temperature`, `top_p`, `max_tokens` | Todos los servidores. |
| **Penalización por frecuencia**, **Penalización por presencia** | `frequency_penalty`, `presence_penalty` | Se envían cuando no son 0. |
| **Top K**, **Min P** | `top_k`, `min_p` | Se envían a endpoints personalizados cuando no son 0. |
| **Verbosidad** | `verbosity` | Solo cuando el ID del modelo corresponde a un modelo GPT-5 o GPT-6. Los demás modelos nunca lo reciben. |
| **Secuencias de parada** | `stop` | Una por línea en **Parámetros avanzados**; escribe `\n` para un salto de línea. |
| **Muestreadores para tu propio servidor** | consulta abajo | Cada uno está desactivado hasta que actives su interruptor. |
| **Parámetros personalizados** | cualquiera | JSON sin procesar, para todo lo demás. |

**Muestreadores para tu propio servidor** está en **Parámetros avanzados** (los de un chat o los **Parámetros de chat predeterminados** del modelo) para un servidor propio, en tu computadora, tu red o internet (una GPU alquilada o un túnel). Los servicios en línea conocidos, como OpenRouter, DeepSeek o Chutes, no lo muestran. Contiene **Penalización por repetición** (`repetition_penalty`), **Rango de penalización por repetición** (`repetition_penalty_range`), **Multiplicador de DRY**, **Base de DRY**, **Longitud permitida de DRY** (`dry_multiplier`, `dry_base`, `dry_allowed_length`), **Umbral de XTC** y **Probabilidad de XTC** (`xtc_threshold`, `xtc_probability`), **Typical P** (`typical_p`), **Modo Mirostat**, **Tau de Mirostat** y **Eta de Mirostat** (`mirostat`, `mirostat_tau`, `mirostat_eta`) y **Factor de suavizado** (`smoothing_factor`). El servidor ignora las claves que no conoce, y algunos servidores usan otros nombres para ciertos muestreadores: llama.cpp acepta `repeat_penalty` y `repeat_last_n`, KoboldCpp `rep_pen` y `rep_pen_range`, y TabbyAPI y text-generation-webui `mirostat_mode`. Pon esos nombres en **Parámetros personalizados**:

```json
{ "repeat_penalty": 1.1, "repeat_last_n": 256 }
```

Los separadores de secuencias de DRY son una lista, así que también van en **Parámetros personalizados**:

```json
{ "dry_multiplier": 0.8, "dry_base": 1.75, "dry_allowed_length": 2, "dry_sequence_breakers": ["\n", ":", "\"", "*"] }
```

```json
{ "xtc_threshold": 0.1, "xtc_probability": 0.5 }
```

El endpoint de OpenAI de Ollama solo acepta los ajustes de OpenAI (temperatura, top P, penalizaciones, stop, seed). Configura los demás muestreadores y el tamaño de contexto en un Modelfile (`PARAMETER num_ctx 16384`) o con `OLLAMA_CONTEXT_LENGTH`.

Para ver qué se envió, abre **Ver el prompt** en una respuesta: su encabezado enumera cada ajuste de la solicitud bajo su clave, y **Copiar JSON de la solicitud** copia el cuerpo de la solicitud exactamente como se envió.

### Qué contiene el prompt

Ver el prompt muestra los mensajes tal como se enviaron. Dos elementos provienen del modo de chat, no de tu preset:

- En un chat de **Conversation**, cada mensaje empieza con su hora y hablante, como `[14:05] Mari: hi`, con una línea de fecha para los días anteriores, y un bloque `<context>` informa al modelo de la hora y la fecha actuales, quién está en línea y sus horarios. El modelo los necesita para tener noción del tiempo, así que no hay ningún ajuste para desactivarlos. Un chat de Roleplay no agrega ninguno de los dos.
- En Roleplay y Game, los valores de los rastreadores de los agentes van en un bloque `<context>` cuando el preset envuelve las secciones en XML.

### Tamaño del contexto

Marinara ajusta el tamaño del prompt a la **Ventana de contexto máxima** del modelo y descarta los mensajes más antiguos para que quepa. Cada vez que se abre la app, pregunta al servidor en tu computadora o red con qué contexto se ejecuta y rellena ese valor:

| Servidor | Dónde lo lee Marinara |
| --- | --- |
| llama.cpp | `/props` (el `-c` con el que se inició) |
| KoboldCpp | `/api/extra/true_max_context_length` |
| TabbyAPI | `/v1/model` (`max_seq_len`) |
| text-generation-webui | `/v1/internal/model/info` (`truncation_length`) |
| Ollama | `/api/ps` para un modelo en ejecución; si no, un `num_ctx` configurado en el Modelfile del modelo |
| LM Studio | `/api/v0/models`, para un modelo cargado |
| vLLM u otro servidor | `/v1/models` (`max_model_len` o `context_length`), cuando ninguno de los anteriores respondió |

Un valor que escribes en **Ventana de contexto máxima** es tuyo: la app nunca lo cambia, y la línea bajo el cuadro dice "Establecido por ti". Un valor informado por el servidor dice "Informado por tu servidor al abrir la app", y uno tomado de la lista de modelos también lo indica.

Cuando el servidor no informa de nada, se asume un contexto de 32K (32.768 tokens) para el modelo. La página Conexiones lo muestra como "Contexto de 32K (asumido)", y el editor del modelo lo indica debajo de **Ventana de contexto máxima**. Los modelos guardados antes de este cambio conservan los 128K que tenían (también se muestran como asumidos, ya que Marinara no puede distinguirlos de un valor que escribiste tú). Ajústalo al contexto que realmente usa el servidor. Un servidor con un contexto menor recorta el prompt por su cuenta, a menudo por el principio, así que la tarjeta de personaje y las instrucciones pueden perderse sin ningún error.

Professor Mari envía unos 15.000 tokens (sus instrucciones y herramientas) antes de tu pregunta, así que necesita un modelo con al menos 16K de contexto, y 32K deja espacio para sus respuestas.

<a id="thinking-models"></a>

### Modelos que razonan

Marinara oculta el razonamiento de un modelo detrás de **Ver los pensamientos del modelo** cuando llega como `reasoning_content` o dentro de etiquetas `<think>`, `<thinking>` o `<thought>`, o de los marcadores de canal de Gemma. Agrega otras envolturas en **Etiquetas de pensamiento** dentro de **Parámetros avanzados**. **Esfuerzo de razonamiento: Desactivado** envía `reasoning_effort: "none"` y `chat_template_kwargs: {"enable_thinking": false}`, lo que desactiva el razonamiento en Qwen 3 y plantillas de chat similares. Los demás niveles no se envían a un modelo en tu propio servidor, salvo en unas pocas familias que los aceptan dondequiera que se ejecuten (como Kimi K3 y GPT-5 de OpenAI y posteriores), así que **Parámetros avanzados** muestra Esfuerzo de razonamiento como no enviado.

<a id="marinara-in-docker"></a>

### Marinara en Docker

Dentro de un contenedor Docker, `localhost` es el propio contenedor, no tu computadora. Para llegar a un servidor de modelos en la computadora que ejecuta Docker:

1. Usa `http://host.docker.internal:11434/v1` (con el puerto de tu servidor). En Linux, agrega primero `extra_hosts: ["host.docker.internal:host-gateway"]` al servicio en `docker-compose.yml`.
2. `host.docker.internal` es una dirección privada, así que establece `PROVIDER_LOCAL_URLS_ENABLED=true` como en [Alcanzar un servidor en otra computadora](#reach-a-server-on-another-computer).
3. Haz que el servidor de modelos escuche más allá de la interfaz de loopback (por ejemplo, `OLLAMA_HOST=0.0.0.0`, o `--host 0.0.0.0` en llama.cpp).

## Guías relacionadas

- [Conectarse a un proveedor de IA](connecting-to-a-provider.md)
- [Configuración de Sidecar](local-model.md)
- [Modelos de decisión](decision-models.md)
- [Server Configuration Reference](../CONFIGURATION.md)
