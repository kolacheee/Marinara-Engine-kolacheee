# Proveedores de IA compatibles

Esta página es una referencia de los principales servicios a los que Marinara Engine puede conectarse: dónde conseguir la API key (clave de API) de cada uno, su dirección predeterminada y sus particularidades. Para añadir una conexión paso a paso, lee primero [Conectarse a un proveedor de IA](connecting-to-a-provider.md).

Eliges un servicio después de **Nueva conexión**, en la pestaña de lo que produce: **Text** (Texto), **Image** (Imagen), **Video**, **Voice** (Voz) o **Decision** (Decisión). Al escribir en el cuadro de búsqueda, se busca en todas las pestañas. La lista usa el nombre que se muestra abajo. La dirección es la dirección web a la que Marinara envía las solicitudes. Pertenece a la conexión: haz clic en **Clave, dirección, saldo** en la tarjeta de la conexión para abrir **Edit connection** (Editar cuenta), donde se llama **Dirección**. Marinara la rellena para los servicios conocidos. Cámbiala solo para un proxy o un servidor que ejecutes tú. Un modelo usa la dirección de su conexión; para un proxy con una ruta por proveedor, haz clic en **+ Dirección propia** en el editor del modelo para asignarle otra ruta en el mismo servidor.

Los modelos cambian a menudo, así que esta página no los enumera. Después de conectarte, la lista de modelos se carga en el selector. Haz clic en **Refresh model list** (Actualizar la lista de modelos) en el selector para volver a cargarla.

## Servicios de chat

Estos servicios usan una API key, salvo los tres servicios de suscripción, que usan un inicio de sesión en tu computadora.

| Servicio | Dónde conseguir una clave |
| --- | --- |
| LinkAPI | `linkapi.ai` |
| OpenAI | `platform.openai.com/api-keys` |
| Anthropic | `console.anthropic.com/settings/keys` |
| Google Gemini | `aistudio.google.com/apikey` |
| Google Vertex AI | `cloud.google.com/vertex-ai/docs/authentication` (guía de credenciales) |
| Mistral | `console.mistral.ai/api-keys` |
| Cohere | `dashboard.cohere.com/api-keys` |
| OpenRouter | `openrouter.ai/keys` |
| NanoGPT | `nano-gpt.com/api` |
| xAI / Grok | `console.x.ai` |
| Arli AI | `www.arliai.com/connection` |
| Z.AI | `z.ai/manage-apikey/apikey-list` |
| DeepSeek | `platform.deepseek.com/api_keys` |
| AI Horde | `aihorde.net/register` (opcional, consulta [AI Horde](#ai-horde)) |
| BeaverNet | `net.beaverai.org/connection` |
| OpenAI-compatible, Claude (Subscription), OpenAI (ChatGPT), Grok CLI (Subscription) | No hay página de claves. Consulta las notas de abajo. |

Direcciones predeterminadas, que Marinara rellena por ti:

- LinkAPI: `https://linkapi.ai/v1` (una pasarela compatible con OpenAI con su propia clave)
- OpenAI: `https://api.openai.com/v1`
- Anthropic: `https://api.anthropic.com/v1`
- Google Gemini: `https://generativelanguage.googleapis.com/v1beta`
- Google Vertex AI: la dirección `https://us-central1-aiplatform.googleapis.com/v1/projects/YOUR_PROJECT_ID/locations/us-central1`
- Mistral: `https://api.mistral.ai/v1`
- Cohere: `https://api.cohere.ai/compatibility/v1`
- OpenRouter: `https://openrouter.ai/api/v1`
- NanoGPT: `https://nano-gpt.com/api/v1`
- xAI / Grok: `https://api.x.ai/v1`
- Arli AI: `https://api.arliai.com/v1`
- Z.AI: `https://api.z.ai/api/paas/v4`
- DeepSeek: `https://api.deepseek.com/v1`
- AI Horde: `https://oai.aihorde.net/v1`
- BeaverNet: `https://net.beaverai.org/v1`
- OpenAI-compatible y los servicios de suscripción: ninguna. Introduces una dirección, o no hace falta ninguna.

Todas las páginas de claves empiezan por `https://`.

Los tres servicios de suscripción ocultan los campos **API key** y de dirección. No ofrecen embeddings. Los pasos de instalación e inicio de sesión están en [Conexiones de suscripción de Claude, ChatGPT y Grok](subscription-clis.md), que también trata el uso del plan.

Un agregador es un servicio en el que una sola clave da acceso a modelos de muchas empresas. OpenRouter y NanoGPT son agregadores. Una pasarela es un proxy que ejecutas o alquilas y que funciona de la misma manera.

## Notas sobre los servicios

### OpenAI

**OpenAI** ejecuta los modelos GPT. Para imágenes con GPT Image, añade **OpenAI** y elige modelos **Imagen** en la misma conexión. Esto se aplica a los demás servicios que crean imágenes con la misma clave.

### Anthropic

**Anthropic** ejecuta los modelos Claude. El almacenamiento en caché de prompts (las instrucciones enviadas a la IA) permite que el servicio reutilice el inicio de tu prompt, lo que puede reducir el costo de los chats largos. Actívalo con **Enable prompt caching** (Activar caché de prompts) en el editor del modelo. **Anthropic** no ofrece embeddings (consulta [Embeddings](#embeddings)).

### Google Gemini y Google Vertex AI

**Google Gemini** ejecuta los modelos Gemini a través de Google AI Studio. Es la opción de Google más sencilla. En las dos opciones de Google, Marinara desactiva los filtros de seguridad ajustables de Google, salvo en cualquier categoría que configures tú en **Parámetros personalizados**. Las protecciones básicas de Google, como la seguridad infantil, se siguen aplicando.

**Google Vertex AI** ejecuta Gemini a través de un proyecto de Google Cloud y necesita más configuración. Edita la dirección y reemplaza `YOUR_PROJECT_ID` por el ID de tu proyecto. Cambia la región si no es `us-central1`. El campo **API key** acepta cualquiera de estas opciones, y Marinara detecta cuál pegaste:

1. Una clave JSON de cuenta de servicio (un archivo que te da Google Cloud y que nombra una cuenta de servicio).
2. Un token de acceso OAuth, por ejemplo de `gcloud auth print-access-token`.
3. Una API key de Vertex. Google no ofrece la lista de sus modelos con estas API keys, así que el selector de modelos muestra la lista propia de Marinara.

**Gemini 4 Argon**, **Gemini 4 Carbon** y **Gemini 4 Neon** solo se ejecutan en las ubicaciones `global`, `us` y `eu`, no en una sola región como `us-central1`, según una nota en el código de Marinara que sigue la documentación de Google. Para usar cualquiera de ellos, establece la dirección en `https://aiplatform.googleapis.com/v1/projects/YOUR_PROJECT_ID/locations/global`. Con otra ubicación, Google devuelve un error y Marinara lo muestra.

### Cohere

**Cohere** usa su endpoint compatible con OpenAI. Si pegas una dirección más antigua de Cohere v2, Marinara la cambia por ti al endpoint de compatibilidad.

### OpenRouter

**OpenRouter** es un agregador con dos opciones extra en el editor del modelo:

- **Preferred provider** (Proveedor preferido) obliga a enrutar hacia un backend concreto con nombre. El nombre debe coincidir con el de la página de modelos de OpenRouter. Déjalo vacío para el enrutamiento automático.
- **Enable prompt caching** (Activar caché de prompts) marca las partes del prompt que el modelo puede reutilizar para tu siguiente mensaje, para que los chats largos cuesten menos. Empieza activado para cada modelo que agregues a una conexión de OpenRouter. Lo que marca depende del modelo:

| Modelo | Qué se guarda en caché | Durante cuánto tiempo |
| --- | --- | --- |
| Claude | Prompt de sistema (en dos partes si hay resumen, para que uno nuevo mantenga en caché lo anterior a **Past Events**), historial hasta **Profundidad de caché** y último mensaje | 5 minutos, o 1 hora con **Caché de tokens extendida (1 hora)** |
| Qwen | El prompt del sistema y el historial del chat hasta **Cache depth** | 5 minutos |
| Gemini | El prompt del sistema | 5 minutos |
| GPT-5.6 y posteriores | El prompt del sistema, el historial del chat hasta puntos fijos cada 10 mensajes que estén al menos a **Profundidad de caché** mensajes del final, y el mensaje más reciente | 30 minutos |
| GPT anteriores, DeepSeek, Grok, Kimi y otros | El servicio guarda en caché por su cuenta, con el interruptor activado o desactivado | Lo establece el servicio |

Marinara también pide a OpenRouter que mantenga cada chat en un mismo backend, para que la caché de tu último mensaje siga ahí. Esto también funciona con el interruptor desactivado. **Preferred provider** fija el backend en su lugar.

Cuando la propia OpenAI ejecuta GPT-5.6 o posteriores, el historial del chat se mantiene en caché. Cuando lo ejecuta Google Vertex, un mensaje nuevo solo lee de la caché el prompt del sistema. El prompt completo se lee de la caché solo cuando vuelves a enviar el mismo prompt sin cambios. Otros servicios a los que OpenRouter envía GPT, como Azure y Amazon Bedrock, no se han probado. Para que OpenRouter pruebe primero con OpenAI, configura el **Proveedor preferido** del modelo como `openai`. Cuando OpenAI no puede aceptar una solicitud, OpenRouter aún puede enviarla a otro servicio, y ese mensaje vuelve a leer el historial del chat sin la caché.

La caché ahorra más cuando el inicio del prompt se mantiene igual entre mensajes. Consulta [Caché de prompts](../prompts/conditional-prompts.md#prompt-caching).

> **Nota:** Escribir en la caché cuesta más que la entrada normal, por ejemplo 1,25 veces para la caché de 5 minutos de Claude y 2 veces para la de 1 hora. Leer de ella cuesta mucho menos. Consulta la [guía de caché de prompts](https://openrouter.ai/docs/guides/best-practices/prompt-caching) de OpenRouter.

### NanoGPT

**NanoGPT** es un agregador sin lista de modelos integrada. Después de conectarte, el selector carga los modelos que tu cuenta puede usar. Lee el catálogo detallado de NanoGPT y marca qué modelos cubre tu suscripción:

| Etiqueta | Significado |
| --- | --- |
| **Plan** | Incluido en tu suscripción, a la tasa normal. |
| Una tasa mayor, como **Plan ×2** | Incluido, pero cada token consume esa cantidad de veces la cuota. |
| **De pago**, o un precio | No incluido. El uso se cobra de tu saldo de pago. |
| Sin etiqueta | NanoGPT no tenía datos de suscripción para él. |

#### Uso de la suscripción

Con una suscripción a NanoGPT, la conexión puede mostrar tu cuota en tiempo real.

1. Haz clic en **⋯** en la fila de la conexión, elige **Edit connection** (editar cuenta) y abre **Usage and balance** (uso y saldo).
2. Si las lecturas externas están desactivadas, haz clic en **Turn on** (activar). Para añadir una clave de administración, haz clic en **Add a usage-only key** (añadir una clave solo de uso), pégala y haz clic en **Show usage** (mostrar uso).
3. Activa **Show the usage meter on the card** (mostrar el medidor de uso en la tarjeta) y guarda.

El medidor muestra tus cuotas semanales y diarias de tokens de entrada, con lo que queda y cuándo se reinicia cada una, por ejemplo `42M remaining · resets in 4d`. Una cuota que NanoGPT no puede informar aparece como desconocida, no como sin usar. Una suscripción inactiva se indica expresamente en lugar de mostrarse llena. El botón de actualizar la vuelve a leer.

Dos credenciales pueden leer el uso:

- **Management key** (clave de administración; recomendada). Crea una en `https://nano-gpt.com/settings#management-api-tokens` solo para lecturas de uso. Lee las cuotas, pero no puede ejecutar modelos ni gastar tu saldo. Marinara la guarda cifrada y la envía únicamente al endpoint de administración de NanoGPT.
- **Tu API key**, que se usa cuando no hay ninguna clave de administración guardada. Funciona, pero la lectura de la cuota usa entonces una clave que puede gastar tu saldo.

El mismo medidor aparece debajo de la barra de contexto en el selector de conexión de un chat y en los ajustes de **Connection** (conexión) del chat. Solo aparece cuando el modelo del chat es de NanoGPT y tiene el medidor activado, y no con **Shuffle** (aleatorio).

### xAI / Grok

**xAI / Grok** ejecuta los modelos Grok. Grok 4.6 y 4.7 tienen una ventana de contexto de 500.000 tokens y razonamiento hasta **Extra high** (Muy alto). Admiten las herramientas del chat, incluida **Web Search** (Búsqueda web), para que los resultados de búsqueda puedan incorporarse a la respuesta final.

### Arli AI

**Arli AI** es un servicio de chat alojado sin lista de modelos integrada. Después de conectarte, el selector carga sus modelos. Para imágenes de Arli AI, añade **Arli AI** y elige modelos **Image** en la misma conexión.

### Z.AI

**Z.AI** ofrece modelos GLM (GLM 5.4, GLM 5.3, GLM 5.3 Flash y anteriores) en su API. GLM 5.2, 5.3 y 5.4 aceptan razonamiento **Máx.**. La dirección predeterminada cobra por uso. Coding Plan usa otro endpoint; su clave puede no funcionar aquí.

Para usar una clave de GLM Coding Plan, establece la **Dirección** de la conexión en `https://api.z.ai/api/coding/paas/v4`. GLM 5.4 siempre razona, así que **Esfuerzo de razonamiento** ofrece **Bajo**, **Alto** y **Máx.**, sin **Desactivado**.

### DeepSeek

**DeepSeek** ofrece `deepseek-flash` y `deepseek-v4-pro`. DeepSeek razona de forma predeterminada. Su **Esfuerzo de razonamiento** usa los niveles propios de DeepSeek, y **Desactivado** desactiva el razonamiento para esa solicitud. DeepSeek trata una solicitud con nivel **Medio** como **Alto**. El razonamiento aparece en la respuesta con la presentación habitual de los pensamientos.

Algunos parámetros no se aplican, así que el panel los omite: **Verbosidad**, **Top K** y las penalizaciones están retirados y se ignoran. Ves **Temperatura** solo cuando el razonamiento está desactivado. Ves **Top P** para `deepseek-v4-pro` cuando el razonamiento está desactivado y para `deepseek-flash` cuando está activado.

Conecta DeepSeek con su propia ficha, no apuntando **OpenAI** a la dirección de DeepSeek. El servicio OpenAI espera los modelos de OpenAI, así que oculta los controles de generación para un modelo de DeepSeek y no envía casi ninguno de tus ajustes.

DeepSeek cobra la mitad del precio fuera de sus horas pico. Para ver qué precio se aplica ahora y cuándo cambia, haz clic en **⋯** en la fila de la cuenta, elige **Editar cuenta** y mira en **Uso y saldo**. Cuando Marinara muestra un precio junto a un modelo de DeepSeek, es el que se aplica en ese momento.

### AI Horde

**AI Horde** es una red gratuita de voluntarios que ejecutan modelos en sus computadoras. Su ficha configura una conexión **OpenAI-compatible** con su dirección.

**API key** empieza con `0000000000`, clave anónima que funciona sin cuenta. Las solicitudes anónimas esperan más. Una clave gratis de `aihorde.net/register` espera menos. Compartir tu computadora da kudos (puntos Horde que adelantan solicitudes).

Sin kudos, AI Horde también limita lo largos que pueden ser una respuesta y un prompt (todo lo que Marinara envía con tu mensaje). Los límites bajan cuando la red está saturada. En ese caso, Marinara vuelve a pedirla por sí sola: una respuesta más corta y, si el prompt es demasiado largo, sin los mensajes más antiguos.

La lista muestra modelos activos y cambia con frecuencia. La cola puede tardar segundos o minutos. Si expira, prueba otro modelo o aumenta los límites del servidor (consulta [Tiempos de espera](#timeouts)).

### BeaverNet

**BeaverNet** es una red comunitaria gratis: personas con tarjetas gráficas libres ejecutan modelos para todos. Su ficha crea una conexión **OpenAI-compatible** con su dirección. Crea una clave gratis en `net.beaverai.org/connection`.

### OpenAI-compatible

**OpenAI-compatible** (Compatible con OpenAI) conecta un servidor o proxy que acepta el formato de solicitud de OpenAI, como Ollama, LM Studio o KoboldCpp. En la lista **Nueva conexión** aparece como **OpenAI-compatible address** (Dirección compatible con OpenAI). La clave puede quedar vacía en la mayoría de los servidores locales. Tú introduces la dirección: la dirección `/v1` del servidor, o su dirección de chat completa terminada en `/chat/completions`. Solo acepta completado de chat; el servidor aplica su propia plantilla de chat. Consulta [Conectar un modelo local o autoalojado](local-self-hosted.md). Para el modelo pequeño que Marinara ejecuta por su cuenta, consulta [Configuración de Sidecar](local-model.md).

## Imágenes y video

Por ahora NovelAI es solo un servicio de imágenes: no tiene ficha de chat.

En **Imágenes y video**, cada ficha tiene su propia dirección y su propia regla sobre si se necesita una clave. Las fichas son NovelAI, Venice.ai, Atlas Cloud, fal.ai, SpicyAPI, Pollinations, Stable Horde, Seedance 2.0, Kling y servidores locales: ComfyUI, SD Web UI (AUTOMATIC1111 / Forge), SwarmUI, RunPod Serverless (ComfyUI), Draw Things y Block Entropy. Draw Things, ComfyUI, SwarmUI, SD Web UI y RunPod llevan la etiqueta **Autoalojado**.

Los modelos de imagen y video de OpenAI, OpenRouter, xAI, NanoGPT, Arli AI, Z.AI y Google vienen de tu conexión de chat de ese servicio. Añade la conexión de chat y luego elige en ella modelos **Image** o **Video**.

**Kling** necesita una API key de [kling.ai/dev/api-key](https://kling.ai/dev/api-key) y unidades prepagadas. La suscripción a la app de Kling no las incluye. Consulta [Modelos de Kling](../media/scene-video.md#kling-models).

Consulta [Proveedores y configuración de generación de imágenes](../media/image-providers.md) y [Generación de video de escenas](../media/scene-video.md).

## Decisión

En la pestaña **Decision**, las fichas son **TypeSafe** (dirección predeterminada `https://api.typesafe.ai`), **Own decision server** (Servidor de decisiones propio) y **Built-in model (decisions)** (Modelo integrado: decisiones). La pestaña también enumera **NanoGPT**, **OpenRouter** y **Google Gemini**, que tienen modelos de decisión propios (consulta [A través de NanoGPT](decision-models.md#through-nanogpt) y [A través de OpenRouter o Google Gemini](decision-models.md#through-openrouter-or-google-gemini)). Otros servicios de chat que usan el formato de chat de OpenAI también pueden hacer decisiones, pero solo con un modelo que devuelva log-probabilidades (puntuaciones para cada respuesta posible). Un modelo de decisión responde preguntas de sí o no sobre tu chat. Consulta [Modelos de decisión](decision-models.md).

## Audio

En **Voice**, un servicio de audio pronuncia las voces de los personajes y la narración. Elige una **Audio source** (Fuente de audio):

| Fuente | Qué es |
| --- | --- |
| ElevenLabs | Voces de personajes y narración. |
| OpenAI-compatible | Cualquier servidor que copie el formato de voz de OpenAI, y OpenRouter, Mistral y NanoGPT. Su dirección puede ser la URL de voz completa terminada en `/audio/speech`. |
| PocketTTS | Un servidor de voz gratuito que ejecutas en tu propia computadora. |
| xAI Voice | El servicio de voz de xAI. |

La ficha de tipo **Voz** en **Añadir** enumera **ElevenLabs**, **PocketTTS local**, **Servidor de voz propio**, **Texto a voz** cuando tu computadora puede ejecutarlo, y los servicios de chat cuya clave también permite usar voz: OpenRouter, Mistral, xAI y NanoGPT. OpenAI no está entre ellos, porque [desactiva sus modelos de voz](../media/tts-setup.md#set-the-address-key-and-model) el 6 de enero de 2027. **Servidor de voz propio** es un servidor de voz compatible con OpenAI que ejecutas tú, como Kokoro o AllTalk, con una **Dirección del servidor** y una clave opcional. Consulta [Tu propio servidor de voz](../media/tts-setup.md#your-own-speech-server).

Cada fuente rellena una dirección y un modelo predeterminados. **Default voice** (Voz predeterminada) es la voz que se usa cuando no hay nada más específico configurado, como una voz por personaje. **Request timeout (seconds)** (Tiempo de espera de la solicitud, en segundos) es cuánto espera Marinara por una línea hablada. Súbelo para un servidor de voz lento.

Para elegir la conexión de voz que Marinara usa de forma predeterminada, haz clic en **Tareas ›** debajo del modelo principal en la página Connections y luego en **Voz**. Para leer mensajes en voz alta con una de ellas, elígela como **Fuente** en la tarjeta **Texto a voz**. Consulta [Configuración de Text to Speech (TTS)](../media/tts-setup.md) y [Usar una conexión de Audio](../media/tts-setup.md#use-a-voice-model-from-a-connection).

<a id="music--sound-effects"></a>

## Música y efectos de sonido

Este tipo de conexión genera música instrumental y efectos de sonido, por separado de la voz. Para añadir una, haz clic en **Música** en **Biblioteca → Conexiones → Nueva conexión** y luego en **ElevenLabs**, **SunoAPI** o **Servidor de música propio**. Consulta [Añadir una conexión de música y efectos de sonido](connecting-to-a-provider.md#adding-a-music--sound-effects-connection). Una actualización (consulta abajo) o una importación también pueden crear una. Editas una con **Editar modelo**, donde eliges su servicio y activas **Generación de música**, **Generación de efectos de sonido** o ambas. La configuración de Game pide una en **Conexión de música y efectos de sonido**, y su opción predeterminada es **Usar la conexión predeterminada de música y efectos de sonido**.

Los servicios:

- **ElevenLabs**: dirección predeterminada `https://api.elevenlabs.io`. Necesita una clave de ElevenLabs. La música y los efectos de sonido tienen campos de modelo separados. ElevenLabs retira `music_v1` el 31 de enero de 2027 y `eleven_text_to_sound_v2` el 1 de marzo de 2027. Si tu cuenta todavía indica uno de ellos, Marinara solicita `music_v2_5` o `eleven_text_to_sound_v3` en su lugar y conserva las pistas que ya tienes.
- **SunoAPI**: dirección predeterminada `https://apibox.erweima.ai`. Necesita una clave de [sunoapi.org](https://sunoapi.org/) y una **SunoAPI music callback URL** (URL de callback de música de SunoAPI) HTTPS pública cuando la música está activada. Es el servicio propio de SunoAPI, no un inicio de sesión de una suscripción de Suno.
- **Custom compatible server** (Servidor compatible personalizado; **Servidor de música propio** en **Nueva conexión**): la dirección de tu servidor. Necesita una ruta explícita de endpoint de música o de efectos de sonido y un formato de solicitud compatible. Consulta los [contratos de audio compatibles](../media/tts-setup.md#game-music-and-sound-effects-on-a-compatible-audio-server).

Notas:

- SunoAPI necesita la dirección de callback aunque Marinara comprueba por su cuenta si la pista está lista. Tú proporcionas la dirección. Marinara no crea ninguna.
- Los prompts de estilo musical pueden tener hasta 1.000 caracteres. Los prompts de efectos de sonido pueden tener hasta 500.
- Cada solicitud puede costar dinero con tu proveedor. Consulta la [API de música](https://docs.sunoapi.org/suno-api/generate-music) y la [API de efectos de sonido](https://docs.sunoapi.org/suno-api/generate-sounds). Los efectos de sonido de SunoAPI no se han verificado con una cuenta de pago.

Al actualizar, cada conexión de Audio con la generación activada obtiene una conexión de Music & Sound Effects independiente. Los ajustes independientes antiguos de ElevenLabs para Game pueden crear la suya propia, así que puede que veas más de una. Las conexiones de voz y las asignaciones de voces no cambian, y los IDs de cuenta guardados en Game tampoco cambian. La generación solo funciona cuando la conexión migrada correspondiente está disponible y tiene activada la opción de música o de efectos de sonido. De lo contrario, elige otra conexión adecuada. Eliminar una conexión migrada no la vuelve a crear al reiniciar. Los endpoints restaurados desde un perfil siguen sin estar disponibles hasta que los revises y los guardes localmente.

Activa el audio generado en cada juego, o activa **Señales de sonido** en los ajustes de comandos de Roleplay para usar `[sound: description="..."]`. Gacha Forge tiene su propio ajuste de audio generativo. El audio incluido de Game sigue disponible cuando la generación está desactivada.

## Embeddings

Los embeddings convierten el texto en listas de números para que Marinara pueda encontrar texto relacionado. Hacen funcionar la búsqueda semántica de lorebooks (libros de trasfondo) y Memory Recall. La mayoría de los servicios de chat te permiten configurar un modelo de embeddings y una **URL del endpoint de embeddings** opcional en **Más** → **Búsqueda semántica (embeddings)**, en la ventana **Editar modelo** del modelo.

**Anthropic**, **Claude (Subscription)**, **OpenAI (ChatGPT)** y **Grok CLI (Subscription)** no pueden crear embeddings. Para esos, usa el menú desplegable **Embedding provider** (Proveedor de embeddings) para tomar prestada otra conexión, como una compatible con OpenAI, **Google Gemini** o el **Built-in model** (Modelo integrado).

Para usar una sola fuente de embeddings en todas las conexiones que no tienen ajustes de embeddings propios, haz clic en **Tareas ›** debajo del modelo principal en la página Connections y luego en **Embeddings**. **Marinara's own search** (La búsqueda propia de Marinara) conserva el modelo de embeddings integrado. El modelo de embeddings propio de una cuenta o su **Embedding provider** siguen teniendo prioridad. Vuelve a vectorizar tus lorebooks y memorias después de cambiarlo. Consulta [Búsqueda semántica para lorebooks](../lorebooks/semantic-search.md).

<a id="built-in-embedding-model"></a>

### Modelo de embeddings integrado

Marinara puede ejecutar un modelo de embeddings en tu propia computadora, sin una cuenta. Abre **Biblioteca → Conexiones**, luego **En este dispositivo → Embeddings**, elige un modelo en **Modelo** y descárgalo. **Usar para embeddings** lo asigna a la tarea **Embeddings**.

| Modelo | Descarga | Ideal para |
| --- | --- | --- |
| Qwen3-Embedding-0.6B (**Recomendado**) | 0,64 GB | Mejores resultados con texto, textos largos |
| EmbeddingGemma-300M | 0,33 GB | Computadoras más pequeñas, textos más cortos |
| Nemotron-3.5-Embed-1B | 2,06 GB | Texto e imágenes |

Nemotron-3.5-Embed-1B también lee imágenes. Al usarlo como modelo de **Embeddings**, [Knowledge Retrieval](../agents/knowledge-sources.md#search-files-by-page) encuentra páginas de PDF por lo que muestran, [Buscar recursos por significado](../game/game-assets.md#match-assets-by-meaning) examina las imágenes de fondo, la [reutilización de fondos](../media/scene-backgrounds.md) examina las imágenes de tu biblioteca, el [agente Background](../roleplay/backgrounds.md) puede elegir imágenes de biblioteca con nombres ilegibles, la [página Fondos](../appearance/chat-backgrounds.md#find-pictures-by-what-they-show) de la Biblioteca encuentra imágenes por lo que muestran, y los [emojis y stickers](../conversation/emoji-stickers-gifs.md) se ofrecen según sus imágenes. Necesita más memoria (unos 3,6 GB mientras funciona) y lee una imagen en unos 10 a 15 segundos con un procesador, más rápido con una tarjeta gráfica. Su descarga también incluye el programa llama.cpp más reciente que usan los modelos de decisión, si tu computadora aún no lo tiene. No admite polaco.

Cambiar de modelo es seguro: Marinara nunca mezcla vectores de dos modelos. Vuelve a vectorizar tus lorebooks y memorias después de cambiarlo. Las páginas de archivos, la búsqueda de recursos y las imágenes de fondo se vuelven a preparar por su cuenta.

### Modelo de embeddings integrado

Marinara puede ejecutar un modelo de embeddings en tu propia computadora, sin una cuenta. Abre **Conexiones**, ve a la pestaña **Integrado** y abre **Modelo integrado**. Baja hasta **Modelo integrado (embeddings)**, elige un modelo en **Modelo** y descárgalo. **Usar para embeddings** lo asigna a la tarea **Embeddings**.

| Modelo | Descarga | Ideal para |
| --- | --- | --- |
| Qwen3-Embedding-0.6B (**Recomendado**) | 0,64 GB | Mejores resultados con texto, textos largos |
| EmbeddingGemma-300M | 0,33 GB | Computadoras más pequeñas, textos más cortos |
| Nemotron-3.5-Embed-1B | 2,06 GB | Texto e imágenes |

Nemotron-3.5-Embed-1B también lee imágenes. Al usarlo como modelo de **Embeddings**, [Knowledge Retrieval](../agents/knowledge-sources.md#search-files-by-page) encuentra páginas de PDF por lo que muestran, [Buscar recursos por significado](../game/game-assets.md#match-assets-by-meaning) examina las imágenes de fondo, la [reutilización de fondos](../media/illustrator-agent.md#check-pictures-with-a-decision-model) examina las imágenes de tu biblioteca, el [agente Background](../roleplay/backgrounds.md) puede elegir imágenes de biblioteca con nombres ilegibles, la [página Fondos](../appearance/chat-backgrounds.md#find-pictures-by-what-they-show) de la Biblioteca encuentra imágenes por lo que muestran, y los [emojis y stickers](../conversation/emoji-stickers-gifs.md) se ofrecen según sus imágenes. Necesita más memoria (unos 3,6 GB mientras funciona) y lee una imagen en unos 10 a 15 segundos con un procesador, más rápido con una tarjeta gráfica. Su descarga también incluye el programa llama.cpp más reciente que usan los modelos de decisión, si tu computadora aún no lo tiene. No admite polaco.

Cambiar de modelo es seguro: Marinara nunca mezcla vectores de dos modelos. Vuelve a vectorizar tus lorebooks y memorias después de cambiarlo. Las páginas de archivos, la búsqueda de recursos y las imágenes de fondo se vuelven a preparar por su cuenta.

<a id="timeouts"></a>

## Tiempos de espera

Los modelos lentos pueden alcanzar los límites de tiempo del servidor para las respuestas del chat y las llamadas de agentes. Para aumentarlos, abre **Configuración → Avanzado → Tiempos de espera de las solicitudes**. Consulta [Configuración](../CONFIGURATION.md#timeouts).

## Guías relacionadas

- [Conectarse a un proveedor de IA](connecting-to-a-provider.md)
- [Conexiones de suscripción de Claude, ChatGPT y Grok](subscription-clis.md)
- [Conectar un modelo local o autoalojado](local-self-hosted.md)
- [Proveedores y configuración de generación de imágenes](../media/image-providers.md)
- [Generación de video de escenas](../media/scene-video.md)
- [Modelos de decisión](decision-models.md)
- [Configuración de Text to Speech (TTS)](../media/tts-setup.md)
