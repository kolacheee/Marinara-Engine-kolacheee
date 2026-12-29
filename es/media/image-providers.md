# Proveedores de generación de imágenes y configuración

La generación de imágenes da vida a las ilustraciones de escena, las selfies, los fondos de escena y los avatares, retratos y sprites generados. Esta guía muestra cómo añadir un servicio de imágenes y lo que necesita cada servicio. Una vez que funciona un modelo de imagen, todas las funciones de imagen de la app pueden usarlo.

## Añadir un servicio de imágenes

Una API key (clave de API) es un código secreto que te da un servicio para que Marinara pueda usar tu cuenta. Marinara rellena por ti la dirección web de cada servicio, así que rara vez tendrás que escribir una.

1. Abre **Biblioteca → Conexiones** y haz clic en **Nueva conexión**. Se abre la lista de servicios.
2. Abre la pestaña **Image** (Imagen) y busca el servicio. **Search services** (Buscar servicios) te ayuda a encontrar uno.
3. Pega tu clave en el campo **API key**. Los servicios gratuitos y locales no la necesitan. Para un servidor que ejecutas tú, rellena el campo de la dirección.
4. Haz clic en **Connect** (Conectar). Marinara prueba la conexión.
5. En **Found in … — use it for:** (Encontrado en … — usar para:), marca **Images** (Imágenes). Si el servicio no tiene una lista de modelos, escribe el ID del modelo en la fila. Haz clic en **Done** (Listo).
6. Abre el modelo de imagen y haz clic en **Test image** (Probar imagen). Marinara crea una imagen de prueba de 1024 por 1024, que consume crédito como cualquier otra imagen.
7. Marcar **Imágenes** en el paso 5 también establece la tarea **Imágenes**. Para cambiarla después, haz clic en **Tareas ›** debajo de **Modelo principal** en la página **Conexiones** y luego en **Imágenes**.

Para añadir otro modelo de imagen a una conexión, haz clic en **⋯** en la fila de la conexión y elige **Add model** (Añadir modelo). Consulta [Conectarse a un proveedor de IA](../connections/connecting-to-a-provider.md) para ver la ventana completa.

Si no funcionó: **Test image** falla cuando la clave o la dirección son incorrectas. Revisa ambas primero. **Test provider** (Probar proveedor) solo comprueba que Marinara puede llegar al servicio. **Test image** crea una imagen real y puede gastar crédito.

## Obtener una imagen en un chat

Cuando hayas establecido un modelo de imagen como la tarea **Images**, pide una imagen en un chat.

1. Instala el agente Illustrator: abre **Biblioteca → Agentes**, busca **Illustrator** en la pestaña **Todos** y haz clic en **Obtener**. Consulta [Agente Illustrator](illustrator-agent.md).
2. Abre un chat de Roleplay, abre **Ajustes del chat**, expande **Galería** y haz clic en **Ilustrar**. No necesitas añadir Illustrator al chat para hacerlo.
3. Espera a que termine **Generating...** (Generando...). La imagen aparece en la Gallery.

Hasta que instales Illustrator, **Ilustrar** y **Fondo** aparecen deshabilitados en la Galería con el texto "Ilustrar y Fondo necesitan el agente Illustrator." Haz clic en **Obtener Illustrator** ahí para abrirlo en **Agentes**.

En un chat de Roleplay también puedes usar el comando `/illustrate`. Consulta [Comandos slash](../chats/slash-commands.md).

## Cómo elegir un servicio

Marinara rellena por ti la dirección de cada servicio. Los servicios en la nube necesitan una cuenta, y la mayoría necesita una API key. Los servicios gratuitos no necesitan clave. Los servicios locales ejecutan software de imágenes en tu propia computadora.

**El comienzo más fácil:** elige **Pollinations**. Es gratuito y no necesita cuenta ni clave. Más adelante, elige un servicio más potente si quieres mejores imágenes.

| Servicio | API key | Dónde se ejecuta |
| --- | --- | --- |
| OpenAI (DALL-E) | Sí | Nube |
| OpenAI (ChatGPT) | No, usa `codex login` | Nube |
| Google Gemini | Sí | Nube |
| Stability AI | Sí | Nube |
| Together AI | Sí | Nube |
| Arli AI | Sí | Nube |
| NovelAI | Sí | Nube |
| OpenRouter Images | Sí | Nube |
| xAI / Grok Imagine | Sí | Nube |
| Venice.ai | Sí | Nube |
| Z.AI | Sí | Nube |
| Atlas Cloud | Sí | Nube |
| fal.ai | Sí | Nube |
| SpicyAPI | Sí | Nube |
| NanoGPT | Sí | Nube |
| LinkAPI | Sí | Nube |
| Block Entropy | Sí | Nube |
| RunPod Serverless (ComfyUI) | Sí | Nube |
| Pollinations | No | Nube gratuita |
| Stable Horde | Opcional | Nube gratuita |
| SD Web UI (AUTOMATIC1111 / Forge) | No | Local |
| ComfyUI | No | Local |
| SwarmUI | Opcional | Local |
| Draw Things | No | Local |

Notas sobre los servicios sencillos:

- **OpenAI (DALL-E)**: ofrece modelos DALL-E y GPT Image. Solo GPT Image 2.6 crea GIFs en bucle. Consulta [GPT Image 2.6](#gpt-image-26).
- **Google Gemini**: la misma cuenta de Google que para el chat de Gemini. Sus modelos de imagen, como `gemini-3.1-flash-image`, crean las imágenes.
- **Stability AI**: modelos Stable Diffusion y Stable Image.
- **Together AI**: FLUX y otros modelos de imagen abiertos.
- **OpenRouter Images**: accede a los modelos de imagen a través de la interfaz de chat de OpenRouter, así que los modelos varían según la conexión.
- **xAI / Grok Imagine**: usa Grok Imagine.
- **NanoGPT**: es un agregador, así que usa su lista de modelos. Marinara usa los tamaños que NanoGPT lista para cada modelo, como `1.5k` con proporción en vez de `1344x768`, y solo las referencias admitidas. Si rechaza un prompt negativo, genera sin él y registra una advertencia.
- **LinkAPI**: una pasarela con su propia clave, que se configura desde la pestaña **Imagen** como las demás. Usa un ID de modelo de la lista de LinkAPI.
- **Pollinations**: la forma más rápida de probar la generación de imágenes. No necesita cuenta.
- **Stable Horde**: una red de colaboración colectiva. Una API key gratuita da mayor prioridad a tus solicitudes en la cola.
- **SD Web UI** y **Draw Things**: inicia el software con su interfaz de aplicación activada. Marinara trata Draw Things como un servidor AUTOMATIC1111 (la app se ejecuta en macOS o iOS).
- **Block Entropy**: Marinara no tiene un manejador dedicado, así que envía solicitudes compatibles con OpenAI. La compatibilidad no está confirmada. Pruébalo con **Test image** antes de depender de él.

Para las conexiones **OpenAI (DALL-E)**, **xAI / Grok Imagine**, **Together AI** y **Compatible con OpenAI**, escribe la dirección que indique la documentación del servicio. Marinara añade `/images/generations` al final, o `/images/edits` cuando envía imágenes de referencia, y conserva consultas como `?api-version=…`. A una dirección sin ruta, como `https://example.com`, se le añade `/v1/images/generations`. Una dirección que ya termina en `/images/generations` o `/images/edits` se usa tal cual, cambiando la última parte entre las dos según sea necesario. Hay dos excepciones: una dirección de NanoGPT como `https://nano-gpt.com/api/v1` usa `/v1/images/generations` de NanoGPT, y un modelo de imagen Gemini en una conexión **Compatible con OpenAI** usa `/chat/completions` en esa dirección.

## Servicios con configuración especial

### GPT Image 2.6

GPT Image 2.6 funciona con una conexión de **OpenAI (DALL-E)**. **GPT Image 2.6 Flare** es el modelo más rápido. **GPT Image 2.6 Sunburst** ofrece mayor calidad y resultados más coherentes entre ediciones. Ambos aceptan los mismos tamaños y fondos transparentes que GPT Image 2.5, y **Image quality** (Calidad de imagen) llega hasta **Max** (Máxima).

El modelo planifica cada imagen antes de dibujarla. Para que planifique menos, añade `{"complexity": "low"}` o `{"complexity": "medium"}` a los **Custom parameters** (Parámetros personalizados) del modelo de imagen. El valor predeterminado es `high`. Una complejidad más alta puede tardar más y, en una edición, puede cambiar más de lo que pediste.

GPT Image 2.6 también puede crear un GIF corto en bucle. Marinara solo pide uno donde una función o un agente descargado ofrezca GIFs:

| Límite | Valor |
| --- | --- |
| Conexión | **OpenAI (DALL-E)** con una API key |
| Modelos | GPT Image 2.6 Flare o Sunburst |
| Fotogramas | De 2 a 12, 9 de forma predeterminada |
| Duración del fotograma | De 20 a 2000 ms, 200 ms de forma predeterminada |
| Tamaño del fotograma | Unos 0,66 MP: 816x816 cuadrado, 608x1088 vertical |
| Imágenes enviadas | Ninguna. Un GIF se dibuja solo a partir del prompt |
| Fondo transparente | No |

OpenAI permite más fotogramas, pero no publica cuántos píxeles puede tener un GIF, así que Marinara se limita a 12 fotogramas pequeños. **OpenAI (ChatGPT)**, **OpenRouter Images**, **NanoGPT** y otros servicios no pueden crear GIF. Marinara rechaza esas solicitudes antes de enviar nada, así que no pagas nada. Marinara envía las solicitudes de GIF a una conexión **OpenAI-compatible** igual que a OpenAI.

Un GIF fallido nunca se sustituye por una imagen fija. Si el servicio responde con una imagen fija, la solicitud falla. Solo se intenta con el modelo **If it fails** (Si falla) de la tarea **Images** si este puede crear GIFs.

> **Advertencia:** OpenAI no publica el precio de un GIF. Cuenta con que un GIF cueste lo mismo que varias imágenes, y también se te cobra si el servicio devuelve una imagen fija en su lugar.

### OpenAI (ChatGPT)

Este servicio usa tu plan de ChatGPT en lugar de una API key, así que las imágenes no necesitan crédito de la API de OpenAI.

1. En la computadora que ejecuta Marinara, instala la Codex CLI y ejecuta `codex login` una sola vez. Es el mismo inicio de sesión que usa la conexión de chat de ChatGPT. Consulta [Conexiones de suscripción de Claude, ChatGPT y Grok](../connections/subscription-clis.md#openai-chatgpt).
2. En **Nueva conexión**, abre la pestaña **Imagen** y elige **OpenAI (ChatGPT)**. No hay clave ni dirección que rellenar. En **Encontrado en … — úsalo para:**, la fila **Imágenes** se rellena con el modelo `gpt-image-2`, el que usa Codex para las imágenes.

**Test provider** solo comprueba que Marinara puede leer tu inicio de sesión de Codex. **Test image** crea una imagen real y cuenta para tus límites de imágenes de ChatGPT. Este servicio no puede crear GIFs, ni siquiera con un ID de modelo de GPT Image 2.6. Con imágenes de referencia, Marinara envía una solicitud de edición con hasta 16 de ellas. ChatGPT puede devolver un tamaño en píxeles distinto, así que Marinara también indica en el prompt la relación de aspecto deseada. Este servicio usa el endpoint de imagen de ChatGPT que usa Codex, no la API pública de OpenAI, así que OpenAI puede cambiarlo sin avisar.

### Arli AI

Ejecuta modelos de Stable Diffusion alojados. Un modelo es obligatorio, así que escribe el nombre del modelo de imagen de Arli AI que quieras. Usa los mismos campos de **Local image defaults** (Valores predeterminados de imagen local) que SD Web UI (consulta [Valores predeterminados de imagen local](#local-image-defaults-per-connection)). La primera imagen de referencia se usa como imagen de partida. Este servicio es solo para imágenes. Para los modelos de chat de Arli AI, consulta [Proveedores de IA compatibles](../connections/providers-reference.md#arli-ai).

### NovelAI

NovelAI se centra en el arte de estilo anime. Con los modelos V4, V4.5 y V5, Marinara envía prompts de personaje nativos para los storyboards, las escenas del Illustrator y las imágenes de Professor Mari, uno por cada personaje visible, incluso cuando solo hay uno visible. Un prompt de personaje incluye una posición solo cuando la escena tiene una disposición clara; si no, NovelAI coloca a los personajes por su cuenta. Las imágenes de referencia precisas funcionan en los modelos V4.5 y V5.

### Venice.ai

Marinara usa el endpoint de imagen nativo de Venice, desactiva el desenfoque opcional del modo seguro de Venice y asigna los tamaños solicitados al formato de tamaño de cada modelo. La propia política de Venice o los límites del modelo aún pueden rechazar una solicitud.

### Z.AI

Usa una API key general de Z.AI. Las claves del GLM Coding Plan y la dirección `/api/coding/paas/v4` no funcionan para imágenes. Elige **GLM-Image** o **CogView 4**. Marinara asigna la relación de aspecto a un tamaño que el modelo admite y descarga el resultado temporal al almacenamiento local. Es solo de texto a imagen y no envía imágenes de referencia.

### Atlas Cloud

Marinara carga el catálogo actual de modelos de texto a imagen y de imagen a imagen de Atlas Cloud. Si no puede, muestra una lista inicial (Nano Banana, Gemini Flash Image, FLUX 1.1 Pro). Siempre puedes escribir un ID de modelo exacto. Los trabajos se ejecutan de forma asíncrona, así que Marinara inicia el trabajo y consulta su estado hasta que la imagen está lista. Las imágenes de referencia se envían a los ID de modelo que indican un comportamiento de imagen a imagen, edición o Kontext. Los esquemas de los modelos de Atlas difieren, así que consulta la documentación de Atlas Cloud del modelo para otros ID.

### fal.ai

Crea una API key en [fal.ai](https://fal.ai/dashboard/keys). La lista inicial tiene `fal-ai/flux/schnell` y `fal-ai/flux/dev`. Puedes escribir otro ID de endpoint de texto a imagen con una entrada y una salida compatibles. **Test provider** solo comprueba la configuración. **Test image** envía una solicitud real y usa crédito de fal.ai.

Marinara envía el prompt y los tamaños, y descarga la primera imagen devuelta. Los prompts negativos se añaden como texto. Usa **Custom parameters** para opciones del modelo como `seed`, `num_inference_steps` o `image_size`. Usa solicitudes síncronas de texto a imagen, no envía imágenes de referencia y no reanuda trabajos interrumpidos. Consulta la [referencia de la API](https://fal.ai/models/fal-ai/flux/schnell/api) del modelo.

### SpicyAPI

Crea una clave en la [consola de SpicyAPI](https://spicyapi.ai/console/keys) y elige **SpicyAPI**. Marinara rellena el modelo `alibaba/z-image-spicy-pro/text-to-image`. Puedes escribir otro ID, como `bytedance/seedream-5.0-pro/text-to-image`. **Test provider** lee la lista de modelos, así que no cuesta nada. **Test image** crea una imagen real y usa tu saldo.

Elige el servicio **SpicyAPI**. No uses **OpenAI (DALL-E)** ni una conexión compatible con OpenAI con una dirección de SpicyAPI. La dirección de estilo OpenAI de SpicyAPI solo maneja texto.

Cada modelo admite sus propios ajustes. Marinara pregunta a SpicyAPI cuáles acepta el modelo y envía solo esos, con la forma más cercana que ofrece (relación de aspecto, ancho y alto, o un tamaño fijo). Si un modelo no tiene un campo de prompt negativo, el prompt negativo se añade al final del prompt. Usa **Custom parameters** para otras opciones como `seed`, `resolution` o `loras`.

Cada imagen es una tarea. Marinara espera, vuelve a consultar después de un minuto aproximadamente y luego descarga el resultado. Si se corta la conexión, retoma la misma tarea en lugar de pagar por una nueva. Los modelos de edición (los ID que terminan en `/edit`) reciben tus imágenes de referencia. SpicyAPI acepta hasta 1 MB por imagen y 2 MB por solicitud, así que Marinara reduce las imágenes más grandes y deja fuera las adicionales que no caben.

### SwarmUI

SwarmUI puede repartir el trabajo de ComfyUI en su propia cola. Un servidor local sin cuentas no necesita clave. Si tu servidor requiere una cuenta, pega un Swarm Auth Token en **API key**. La lista de modelos muestra los modelos de tu servidor de SwarmUI.

El campo **Flujo de trabajo de ComfyUI (opcional)** puede quedar vacío. opcional) puede quedarse vacío. Déjalo vacío para usar los ajustes de imagen propios de SwarmUI, o pega un flujo de trabajo (ver más abajo). Activa **Guardar imágenes en SwarmUI** en **Valores predeterminados de imagen local** para guardar también cada imagen en la carpeta de salida de SwarmUI. Marinara conserva su propia copia en cualquier caso.

### Servicios locales en tu red

`localhost` significa la computadora que ejecuta Marinara. Los servidores de imágenes locales en esa computadora funcionan sin configuración adicional. Si el servidor se ejecuta en otra computadora de tu red, permite las direcciones de red local en la configuración del servidor. Consulta la [Referencia de configuración del servidor](../CONFIGURATION.md).

Cuando un servicio devuelve una URL en lugar de los datos de la imagen, Marinara descarga las URL públicas de CDN pasando por sus comprobaciones habituales de solicitudes salientes. Una URL de resultado privada o de loopback solo se acepta si su esquema, su nombre de host y su puerto coinciden exactamente con los del servicio de imágenes configurado. Las redirecciones desde ese origen no pueden saltar a otro servicio local. Si un proxy local guarda los resultados en un origen privado distinto, haz que sirva esos archivos a través del mismo origen que su API de imágenes.

## Editar una imagen existente

Abre una imagen de galería y elige **Regenerar imagen**, o **Editar avatar** en el editor de personaje o persona. Selecciona modelo y **Editar imagen**. Depende del servicio:

| Servicio | Imagen completa | Máscara pintada |
| --- | --- | --- |
| Native NovelAI | Sí | Sí |
| SD Web UI (AUTOMATIC1111 / Forge) | Sí | Sí |
| Draw Things | Sí | No |

Cambia prompt y **Intensidad**, luego **Aplicar edición**. Con máscaras, pinta la zona y elige **Aplicar inpainting a la imagen**. **Ruido** y **Reutilizar semilla original** solo están en NovelAI nativo. Otros servicios permiten regeneración normal con otro prompt.

La fuente es la imagen mostrada. Cambiar a un servicio sin máscaras borra la pintada. Un avatar editado sigue como vista previa hasta **Usar como avatar**.

## JSON del flujo de trabajo de ComfyUI y RunPod

Para **ComfyUI**, **SwarmUI** y **RunPod Serverless (ComfyUI)** aparece un campo **ComfyUI workflow (optional)** o **(required)** (obligatorio). Pega un JSON de flujo de trabajo que hayas exportado desde ComfyUI con **Save (API format)**, **Export (API)** o **Export to API**, según tu versión de ComfyUI. Es opcional para ComfyUI y SwarmUI, y obligatorio para RunPod, que necesita tu token de API de RunPod como API key, un **RunPod endpoint ID** (ID del endpoint de RunPod) y el flujo de trabajo.

Pon estos marcadores de texto en el flujo de trabajo donde Marinara deba rellenar un valor:

- `%prompt%` y `%negative_prompt%` para los prompts.
- `%width%`, `%height%` y `%seed%` para el tamaño y la semilla.
- `%model%`, `%steps%`, `%cfg%`, `%sampler%`, `%scheduler%` y `%denoise%` para los ajustes de generación.
- `%reference_image%` y de `%reference_image_01%` a `%reference_image_04%` para los datos de imagen de referencia.
- `%reference_image_name%` y de `%reference_image_name_01%` a `%reference_image_name_04%` para subir imágenes de referencia y rellenar sus nombres de archivo para un nodo LoadImage de ComfyUI local.

`%prompt%` es el más importante. El editor te avisa cuando falta. Para ComfyUI, un campo vacío usa un flujo de trabajo predeterminado integrado. Para SwarmUI, usa los ajustes propios de SwarmUI. RunPod no tiene predeterminado, así que el flujo de trabajo es obligatorio. Los tres aceptan hasta 4 imágenes de referencia en base64 sin procesar. Los marcadores de posición de subida por nombre de archivo solo funcionan para ComfyUI local.

Consulta [Configuración del flujo de trabajo de ComfyUI](comfyui.md) para ver los pasos de exportación completos, ejemplos, reglas de comillas, imágenes de referencia, flujos de trabajo específicos por personaje, acceso por red y solución de problemas.

<a id="local-image-defaults-per-connection"></a>

## Valores predeterminados de imagen local por conexión

En un modelo de imagen de **SD Web UI (AUTOMATIC1111 / Forge)**, **ComfyUI**, **NovelAI**, **Draw Things**, **Arli AI**, **SwarmUI** y **RunPod Serverless (ComfyUI)** aparece un panel **Local image defaults** (Valores predeterminados de imagen local). Draw Things y Arli AI muestran los campos de SD Web UI. SwarmUI y RunPod muestran los campos de ComfyUI. Estos valores solo se aplican cuando este modelo crea una imagen. **Reset** (Restablecer) restaura los valores integrados.

Cada servicio tiene un campo **Seed** (Semilla). Un valor de -1 da a cada imagen una semilla aleatoria. Cualquier otro número se usa como semilla cada vez. Los demás campos dependen del servicio.

| Servicio | Campo | Predeterminado |
| --- | --- | --- |
| AUTOMATIC1111 / Forge | Steps | 20 |
| AUTOMATIC1111 / Forge | CFG scale | 7 |
| AUTOMATIC1111 / Forge | Sampler | Euler a |
| AUTOMATIC1111 / Forge | Img2img denoise | 0.6 |
| ComfyUI | Steps | 20 |
| ComfyUI | CFG scale | 7 |
| ComfyUI | Sampler | euler_ancestral |
| ComfyUI | Scheduler | normal |
| ComfyUI | Denoise | 1 |
| NovelAI | Steps | Automático |
| NovelAI | Prompt guidance | Automático |
| NovelAI | Sampler | k_euler_ancestral |
| NovelAI | Noise schedule | karras |

Cada servicio también tiene los campos **Prompt prefix** y **Negative prefix**. El texto que pongas ahí se añade al principio de cada prompt de este modelo. AUTOMATIC1111 / Forge y ComfyUI tienen un campo **Clip skip**. AUTOMATIC1111 / Forge añade un interruptor **Restore faces**. ComfyUI añade un interruptor para subir un marcador de posición de 1x1 cuando no se proporciona ninguna imagen de referencia, que solo importa para flujos de trabajo personalizados con marcadores de posición de referencia. NovelAI añade **Guidance rescale** y **UC preset**.

Los campos **Steps** y **Prompt guidance** de NovelAI están vacíos de forma predeterminada, lo que significa **Automatic** (Automático): Marinara envía el valor predeterminado que NovelAI define para el modelo, que aparece en el campo vacío. Son 23 pasos, con una guía del prompt de 7 en V5, 5 en V4.5 y 5,5 en V4. Escribe un número para usar tu propio valor. Vacía el campo para volver al valor automático.

NovelAI también tiene el ajuste **Background dataset for backgrounds** (Conjunto de datos de fondos para los fondos), desactivado de forma predeterminada. Cuando está activado, las imágenes de fondo (los fondos de la Gallery de personajes y personas, los fondos de escena del chat y del Illustrator, las imágenes de ubicaciones de la galería del chat y los fondos del juego) llevan al principio la etiqueta `background dataset` de NovelAI en los modelos V4.5 y V5. El conjunto de datos de fondos de NovelAI tiende al estilo fotográfico, así que deja el ajuste desactivado si quieres que tus fondos combinen con un chat de estilo anime.

<a id="transparent-backgrounds"></a>

## Fondos transparentes

Los sprites y las hojas de stickers o emojis se ven mejor con un fondo transparente. Cada modelo de imágenes tiene un ajuste **Transparent backgrounds** (Fondos transparentes) que indica si puede dibujarlo:

- **Automatic** (Automático), el valor predeterminado, usa lo que Marinara sabe del modelo. Muestra **Automatic (supported)** (Automático (compatible)) para GPT Image 1, 1.5, 2.5 y 2.6 en OpenAI, OpenRouter o OpenAI (ChatGPT), y para NovelAI V5 (Full o Curated) en el propio servicio de NovelAI. Muestra **Automatic (not supported)** (Automático (no compatible)) para todos los demás, incluido GPT Image 2.
- **Supported** (Compatible): el modelo o flujo de trabajo devuelve imágenes con un fondo realmente transparente, por ejemplo un flujo de ComfyUI que quita el fondo antes de guardar.
- **Not supported** (No compatible): usa siempre el color plano que Marinara elimina, incluso en un modelo que podría hacerlo mejor.

Cuando el modelo dibuja imágenes transparentes, los sprites y las hojas le piden una y conservan el resultado exactamente como se dibujó. De lo contrario, se le pide al modelo un fondo plano verde, magenta o cian, y Marinara lo quita. Sea cual sea el ajuste, una imagen que llega transparente nunca se vuelve a limpiar. Una imagen que un modelo compatible devuelve con fondo sólido se deja tal como se dibujó y se marca en el paso de revisión de sprites, donde **Apply Cleanup** (Aplicar la limpieza) lo quita.

A NovelAI se le pide con sus propias etiquetas, `transparent background, alpha transparency`, y sin el respaldo de color plano, que un modelo basado en etiquetas interpretaría como algo que debe pintar.

Un servidor compatible con OpenAI que necesite su propia opción de transparencia puede recibirla desde **Custom Parameters** (Parámetros personalizados), por ejemplo `"background": "transparent"`.

## La compatibilidad con imágenes de referencia varía según el servicio

Una imagen de referencia es una imagen existente que envías con tu prompt para que la imagen nueva conserve el rostro de un personaje o un estilo artístico.

| Servicio | Imágenes de referencia |
| --- | --- |
| OpenAI (DALL-E) | Hasta 16, solo modelos GPT Image. Ninguna para un GIF |
| OpenAI (ChatGPT) | Hasta 16 |
| NovelAI | Hasta 16, solo V4.5 y V5 |
| xAI / Grok Imagine | Hasta 3 |
| NanoGPT | Hasta 3, dentro del límite del modelo; ninguna en texto a imagen |
| ComfyUI, RunPod Serverless (ComfyUI), SwarmUI | Hasta 4, mediante marcadores de posición del flujo de trabajo |
| Stability AI, Arli AI, SD Web UI, Draw Things | Solo la primera imagen, como imagen a imagen |
| Atlas Cloud | La primera imagen, para ID de modelo compatibles de imagen a imagen, edición o Kontext |
| SpicyAPI | Solo modelos de edición, hasta el límite del modelo, reducidas para que quepan |
| OpenRouter Images | Compatible, sin límite fijo |
| Venice.ai, Z.AI | No compatible con texto a imagen |
| Together AI, Pollinations, Stable Horde, fal.ai | No compatible |

Las referencias precisas de NovelAI funcionan con los modelos V4.5 y V5, como `nai-diffusion-4-5-full` o `nai-diffusion-5-full`. En un modelo anterior, Marinara genera sin las referencias y registra una advertencia en el servidor. V5 no tiene fidelidad de estilo, así que ignora **Style fidelity (V4.5 only)**. NovelAI cobra 5 Anlas por cada imagen de referencia, en cada imagen que generas.

Para limitar ese costo, configura **Reference pictures per image** (Imágenes de referencia por imagen) en los ajustes de NovelAI de la conexión. Si lo dejas vacío, no hay límite. La referencia de estilo cuenta para él. Cuando una imagen de chat (Illustrator, selfies, Regenerate) tiene más referencias que el límite, Marinara descarta primero las imágenes de lorebook, luego las de la ubicación de Maps y después las de atuendos, y conserva las imágenes propias de los personajes hasta el final. Para otras funciones que usan esa conexión, como el modo Game y los paquetes de agentes, Marinara conserva las primeras imágenes de la lista y descarta las demás. Un límite de 0 no envía ninguna referencia.

En V5, las imágenes de chat (Illustrator, selfies, Regenerate) indican a NovelAI para qué sirve cada referencia. Un avatar, una Character Sheet o una imagen de transformación muestra quién es el personaje, así que Marinara la envía con **Prefer same outfit** (Preferir el mismo atuendo) desactivado y se usa la ropa del prompt. Marinara envía la imagen de un atuendo puesto con **Preferir el mismo atuendo** activado, para que el personaje conserve ese atuendo. Marinara envía una imagen marcada como **Only the outfit** (Solo el atuendo) en el vestuario como referencia Outfit de NovelAI, que copia la ropa y no el rostro. Funciona mejor cuando el prompt nombra la ropa, aunque sea con una o dos palabras: si no hay ropa en el prompt, NovelAI sigue copiando el atuendo de las referencias. Las imágenes de ubicación y lorebook conservan sus ajustes habituales.

**Character references without their art style** (Referencias de personaje sin su estilo artístico) envía esas imágenes como referencia Character de NovelAI en lugar de Character & Style, para que NovelAI tome la identidad y la ropa del personaje de las imágenes, y las etiquetas de estilo de tu prompt definan el estilo artístico. También cubre las imágenes de avatar que se envían cuando generas un atuendo en el vestuario de un personaje, y los personajes dibujados por paquetes de agentes como Otome Hearth. Está desactivado de forma predeterminada y solo se aplica a V5.

## Poner en cola las solicitudes de generación de medios

El interruptor **Queue media generation requests** (Poner en cola las solicitudes de generación de medios) está en **Configuración → Medios → Valores predeterminados de generación**. Está activado de forma predeterminada.

Cuando está activado, Marinara envía los trabajos de imagen a cada conexión de imágenes de uno en uno, y los trabajos de video a cada conexión de video de uno en uno, en colas separadas. Una imagen y un video para la misma conexión pueden ejecutarse a la vez. Las colas se aplican a todas las funciones que solicitan imágenes o videos: el Illustrator, los trackers, los comandos, la Gallery, los recursos de Game y los agentes descargados como Slurp. Dos modelos con la misma dirección y la misma API key comparten una cola. Las conexiones distintas siguen ejecutándose al mismo tiempo. NovelAI recibe además una breve pausa entre trabajos y, cuando responde que está ocupado, Marinara espera y lo intenta dos veces más.

Mantenlo activado para los servicios que rechazan dos solicitudes a la vez. Desactívalo solo si tu servicio maneja muchas solicitudes a la vez y quieres velocidad.

## Guías relacionadas

- [Configuración del flujo de trabajo de ComfyUI](comfyui.md)
- [Agente Illustrator](illustrator-agent.md)
- [Perfiles de estilo de imagen](style-profiles.md)
- [Fondos creados por Illustrator](scene-backgrounds.md)
- [Selfies](../conversation/selfies.md)
- [Proveedores de IA compatibles](../connections/providers-reference.md)
