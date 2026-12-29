# Conectarte a un proveedor de IA

Para chatear, Marinara Engine necesita un modelo de IA. Puedes añadir una conexión de un servicio de IA, pegar su API key (clave de API) y elegir un modelo. Una API key es un código secreto del servicio que permite que Marinara use tu cuenta allí. Trátala como una contraseña. Marinara también ofrece **Sidecar**, el modelo integrado que se ejecuta en la computadora donde se ejecuta Marinara. No necesita clave, pero está pensado para tareas auxiliares, no para tus chats. Consulta [Configuración de Sidecar](local-model.md).

> **¿Es gratis?** Marinara es gratis. El servicio de IA normalmente no: la mayoría cobra por lo que usas o te pide que agregues crédito antes de que una clave funcione. Para empezar gratis:
>
> - **AI Horde** no necesita registro. Marinara rellena su clave anónima por ti. Los modelos los ejecutan voluntarios, así que las respuestas pueden esperar en una cola. Una cuenta gratuita de AI Horde espera menos.
> - **OpenRouter** tiene modelos gratuitos (con la etiqueta **Modelos gratis** en la lista). Necesitas una cuenta y una clave gratuitas, y OpenRouter limita cuántas solicitudes aceptan los modelos gratuitos por minuto y por día. Consulta [Los límites de OpenRouter](https://openrouter.ai/docs/api-reference/limits).
> - **Sidecar** no cuesta nada, pero es demasiado pequeño para buenos chats o roleplay. Es para tareas auxiliares, como rastreadores y efectos de escena.

## Añadir una conexión

Antes de empezar, consigue una API key de un servicio que quieras usar. Después de elegir un servicio, el paso de la clave tiene un enlace **Where do I find my key?** (¿Dónde encuentro mi clave?). Estas son las páginas que abre para los servicios más comunes.

- AI Horde (gratis, funciona sin cuenta): [aihorde.net/register](https://aihorde.net/register)
- OpenRouter (tiene modelos gratuitos): [openrouter.ai/keys](https://openrouter.ai/keys)
- LinkAPI: [linkapi.ai](https://linkapi.ai/)
- NanoGPT: [nano-gpt.com/api](https://nano-gpt.com/api)
- OpenAI: [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
- Anthropic: [console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys)
- Google Gemini: [aistudio.google.com/apikey](https://aistudio.google.com/apikey)

La mayoría de los servicios te piden que te registres, y algunos que añadas crédito, antes de que una clave funcione. Para otros servicios, consulta [Proveedores de IA compatibles](providers-reference.md). Para usar un modelo en tu propia computadora, consulta [Conectar un modelo local o autoalojado](local-self-hosted.md).

1. Abre **Library → Connections** (Biblioteca → Conexiones). (Haz clic en **Library** arriba a la derecha y luego en **Connections**. O pulsa <kbd>Ctrl</kbd>+<kbd>K</kbd> y escribe `connections`. En un teléfono o una tableta, toca el título de la barra superior para buscar.)
2. Haz clic en **Nueva conexión**. Arriba, elige dónde se ejecuta el modelo:
   - **Servicio en línea**: un servicio alojado como OpenAI, Anthropic, Google u OpenRouter, con su clave. Esta guía sigue esta opción.
   - **Proxy**: cualquier dirección compatible con OpenAI (una URL personalizada), como un proxy que alguien compartió contigo o un servicio que no está en la lista. Tu propia dirección compatible con OpenAI va aquí aunque no sea realmente un proxy. Consulta [Añadir un proxy](#adding-a-proxy).
   - **En esta computadora**: un servidor que ejecutas tú, como Ollama o LM Studio. Consulta [Conectar un modelo local o autoalojado](local-self-hosted.md).

   Marinara recuerda tu elección en este dispositivo. La primera vez, se abre en **Proxy**, o en **Servicio en línea** si aún no tienes una conexión de chat.
3. En **Servicio en línea**, la lista muestra **Recomendado**, luego **Suscripciones** y **Servicios A–Z**. Las pestañas debajo del cuadro de búsqueda (**Texto**, **Imagen**, **Video**, **Voz**, **Decisión** y **Música**) limitan la lista. **Texto** contiene los servicios de chat. Haz clic en el servicio que quieras o escribe en **Busca servicios o pega una clave**. También puedes pegar tu clave en ese cuadro: una clave que empiece por `sk-ant-` (Anthropic), `sk-or-` (OpenRouter), `sk-proj-` (OpenAI), `AIza` (Google) o `pst-` (NovelAI) abre su servicio con la clave ya rellenada. Marinara solo lee el comienzo de la clave y no la envía a ningún sitio para identificarla. Con otras claves, incluidas las que empiezan simplemente por `sk-` y que usan muchos servicios, debes elegir el servicio. Hasta que tengas una conexión de chat, la pestaña **Texto** solo enumera los servicios de **Recomendado**. Haz clic en **Mostrar todos los servicios** para ver el resto.
4. Pega tu clave en **API key**, a menos que ya esté ahí. Haz clic en el botón del ojo para comprobar que la pegaste completa. Para **AI Horde**, la clave anónima ya está rellenada.
5. Haz clic en **Conectar**. Marinara prueba la clave y lee los modelos del servicio.
6. Una tarjeta dice **… está conectado**. En **Encontrado en … — úsalo para:**, cada fila es una tarea, como **Principal** o **Imágenes**. Principal es la tarea de escribir las respuestas de tus chats. Marca las tareas que deben usar el modelo que encontró Marinara. Si el servicio no tiene una lista de modelos, escribe el ID del modelo en la fila.
7. Haz clic en **Listo**. Un mensaje indica qué tareas ejecuta ahora la conexión, con **Deshacer**. O haz clic en **Omitir por ahora** para conservar la conexión sin asignarle una tarea.

Qué ves: la página Conexiones muestra la tarjeta de la conexión, y **Modelo principal**, arriba, muestra el modelo que escribe tus respuestas. Empieza un chat y envía un mensaje: una respuesta significa que todo funciona.

Otros dos lugares abren la misma ventana y terminan de forma distinta:

- **Desde un chat nuevo**, la ventana muestra los modelos del servicio después de **Conectar**. Los modelos con la etiqueta **Recomendado** están arriba. Haz clic en uno o escribe un nombre en **Buscar o escribir un ID de modelo…** y luego haz clic en **Empezar a chatear**. El chat usa ese modelo. **Convertir … en mi Principal** (o **Establecer … como Principal**) también lo convierte en tu modelo principal.
- **Desde la lista de modelos de una tarea**, la ventana te devuelve a esa tarea, con el modelo nuevo en su lista.

Si no funcionó:

- **The key was not accepted. Check that you copied all of it.** (No se aceptó la clave. Comprueba que la copiaste completa.) Vuelve a pegar la clave y haz clic en **Try again** (Intentar de nuevo). La clave debe venir del servicio que elegiste.
- **The service is busy, or your credit is used up.** (El servicio está ocupado o se acabó tu crédito.) Añade crédito en el sitio web del servicio, o espera e inténtalo de nuevo.
- **Marinara could not reach** el servicio (Marinara no pudo llegar al servicio). Comprueba tu conexión a internet y luego haz clic en **Try again**.

<a id="adding-a-proxy"></a>

### Añadir un proxy

Un proxy es un servidor que reenvía tus solicitudes a un modelo, como un proxy inverso que administra una comunidad. La mayoría de los proxies aceptan el formato de solicitud de OpenAI. Usa también la pestaña **Proxy** para cualquier dirección compatible con OpenAI: una pasarela, un servicio alojado que no está en la lista o una URL personalizada que alguien te dio.

1. En **Biblioteca → Conexiones**, haz clic en **Nueva conexión** y luego en **Proxy**.
2. Escribe la dirección del proxy en **Dirección del servidor**, por ejemplo `https://proxy.example.com/v1`.
3. Si el proxy te dio una contraseña o clave, pégala en **API key (opcional)**.
4. Haz clic en **Conectar**. Marinara lee la lista de modelos del proxy. Luego elige las tareas que debe realizar, como en el paso 6 de arriba.

Un proxy que solo use el formato de Claude o Gemini se configura en **Servicio en línea**: elige **Anthropic** o **Google Gemini** y luego escribe la dirección del proxy en **Más opciones → Dirección**.

**Editar conexión** indica dónde se ejecuta el modelo de la conexión (**Servicio en línea**, **Proxy** o **En esta computadora**) antes del nombre del servicio. Esto depende de la dirección, no de la pestaña que usaste: una dirección de esta computadora, como `http://127.0.0.1:5001/v1`, muestra **En esta computadora** aunque la hayas agregado en **Proxy**.

<a id="optional-connection-fields"></a>

### Campos opcionales de la conexión

Déjalos vacíos a menos que los necesites. El nombre es el título de la ventana en el paso de la clave: haz clic en él para cambiarlo. El resto está en **Más opciones** en el paso de la clave.

- **Name (optional)** (Nombre: opcional): el nombre que se muestra en la página Connections. Es el título en la parte superior de la ventana; escribe sobre él. Si está vacío, se usa el nombre del servicio o, para una dirección compatible con OpenAI en **Proxy**, la propia dirección (como `127.0.0.1:5001`). Una segunda conexión del mismo servicio recibe los últimos 4 caracteres de su clave, por ejemplo `OpenAI · …a1b2`.
- **Address** (Dirección): adónde envía Marinara las solicitudes. Solo un servicio elegido en **Servicio en línea** lo tiene en **Más opciones**; en **Proxy** y **En esta computadora**, es el campo **Dirección del servidor** en la parte superior. Marinara usa la dirección propia del servicio cuando el campo está vacío. Rellénalo solo para un proxy, una pasarela o un servidor que tú ejecutes. Los servicios que inician sesión en tu computadora no lo muestran. Para un servicio que usa el formato de chat de OpenAI, también funciona una dirección completa que termine en `/chat/completions`. Marinara usa la parte anterior para cada solicitud.
- **Requests per minute** (Solicitudes por minuto): frena a Marinara en esta conexión. Vacío significa sin límite. Los valores permitidos van de 1 a 600.
- **Solicitudes en paralelo**: cuántas solicitudes se ejecutan a la vez. Vacío significa sin límite, excepto para una conexión compatible con OpenAI en tu propia computadora o red doméstica (o una marcada como autoalojada), donde vacío significa dos a la vez. Los valores permitidos van de 1 a 16. Cuando las solicitudes esperan un espacio libre, se procesan por orden de tarea: primero los agentes que se ejecutan antes de la respuesta, luego la respuesta, después los agentes que se ejecutan junto a ella o después de ella y, por último, todo lo demás. Con dos o más, la respuesta siempre encuentra un espacio libre.

Algunos servicios usan un inicio de sesión en tu computadora en lugar de una clave. Muestran una etiqueta **Sign in** (Iniciar sesión) y no tienen campo de clave. Consulta [Conexiones de suscripción de Claude, ChatGPT y Grok](subscription-clis.md). Para un servidor en tu propia computadora, consulta [Conectar un modelo local o autoalojado](local-self-hosted.md). Después de una prueba fallida aparece **Continue anyway** (Continuar de todos modos). Guarda la conexión sin que la prueba haya pasado.

<a id="adding-a-music--sound-effects-connection"></a>

### Añadir una conexión de Música y efectos de sonido

Una conexión de **Música y efectos de sonido** compone música y efectos de sonido para Game Mode, las **Señales de sonido** de Roleplay y agentes como Gacha Forge. Es independiente de las conexiones de voz que leen los mensajes en voz alta.

1. En **Biblioteca → Conexiones**, haz clic en **Nueva conexión** y luego en la pestaña **Música**. La lista muestra **ElevenLabs**, **SunoAPI** y **Servidor de música propio**.
2. Haz clic en tu servicio.
3. Pega su API key. Para **Servidor de música propio**, escribe primero la **Dirección del servidor**. Su clave es opcional.
4. Haz clic en **Conectar**. Marinara guarda la conexión sin probar la clave. Los efectos de sonido están activados. La música está activada para **ElevenLabs** y **Servidor de música propio**. La música de SunoAPI permanece desactivada hasta que agregues su URL de devolución de llamada en el siguiente paso. Con **ElevenLabs**, la ventana se cierra y la conexión está lista.
5. Con **SunoAPI** o **Servidor de música propio**, se abre el editor del modelo de la conexión. Para SunoAPI, introduce la **URL de devolución de llamada para la música de SunoAPI** y activa **Generación de música**. Para tu propio servidor, elige el **Formato de la API de generación** e introduce las rutas de los endpoints. Luego guarda.

Tu primera conexión de Música y efectos de sonido se convierte en la predeterminada, que usa **Usar la conexión predeterminada de música y efectos de sonido** en la configuración de Game. Para comprobar la clave, abre el modelo de la conexión con **Editar modelo** y haz clic en **Generar música de prueba**. Cada pista de prueba puede costar dinero en tu servicio. Para los detalles de cada servicio, consulta [Música y efectos de sonido](providers-reference.md#music--sound-effects).

### Empezar un chat sin conexión

Si empiezas un chat antes de tener un modelo, Marinara abre primero la ventana **Nueva conexión**. Después de **Connect**, haz clic en un modelo y luego en **Start chatting**.

## La página Connections

Gestionas las conexiones en la página **Connections** (**Library → Connections**). La entrada **Conexiones** en la lista de Biblioteca muestra cuántas conexiones tienes. De arriba abajo, muestra:

- **Importar** (carga un archivo de conexión), el botón de exportar y **Nueva conexión**.
- **Modelo principal**: el modelo que escribe tus respuestas. Haz clic en él para elegir otro. Debajo, una frase indica qué tareas usan el principal y cuáles tienen un modelo propio, con **Tareas ›**. **Tareas ›** abre la página **Tareas** (consulta [Elegir el modelo para cada tarea](#choosing-the-model-for-each-job)). Si una tarea necesita un modelo, la línea indica cuántas **requieren atención**.
- Una tarjeta por conexión. La tarjeta enumera los modelos que marcaste con estrella, con las tareas que hace cada uno (como **Principal** o **Agentes**). **Explorar los … modelos**, en la parte inferior de la tarjeta, abre la lista completa de la conexión. **Clave, dirección, saldo ›** (o **Corregir clave** cuando falta la clave) abre la página de la conexión. Una tarjeta muestra **Necesita clave** o **Desactivada** solo cuando hay algún problema.
- **En este dispositivo**: [Sidecar](local-model.md) y los demás componentes que Marinara puede ejecutar en su propia computadora, como un modelo de voz. Los componentes que no has configurado quedan detrás de **… más en este dispositivo**.

Aparecen más herramientas a medida que crece tu lista. **Buscar modelos y conexiones** aparece cuando tienes unos ocho modelos o tres conexiones. **Todos los tipos** (**Chat**, **Imágenes**, **Video** o **Voz**) aparece cuando tienes más de un tipo de conexión. **Agrupar por conexión** / **Agrupar por carpeta** aparece cuando creas una carpeta.

Cada conexión tiene un botón **⋯** con **Editar conexión**, **Replace key** (Reemplazar clave) y **Add model**. **Editar conexión** también contiene **Usar esta conexión** (desactívala sin borrarla), los [campos opcionales](#optional-connection-fields) y, en su menú **⋯**, **Borrar conexión**. Para agrupar modelos en carpetas, consulta [Organizar las conexiones](organizing-connections.md).

Una **conexión** es una clave, un inicio de sesión o una dirección guardados para un servicio. Si usas dos claves para el mismo servicio, tienes dos conexiones. Un **modelo** es un modelo de IA que guardaste desde una conexión. Cada modelo guardado conserva sus propios ajustes.

<a id="choosing-the-model-for-each-job"></a>

## Elegir el modelo para cada tarea

Una tarea es algo que un modelo hace por ti. Para verlas todas, haz clic en **Tareas ›** bajo **Modelo principal** en la página Conexiones. La página **Tareas** enumera cada tarea y lo que hace:

| Tarea | Qué hace |
| --- | --- |
| **Principal** | Escribe las respuestas de tus chats |
| **Agentes** | Ejecuta el trabajo de los agentes en segundo plano |
| **Suplantar** | Escribe un mensaje como tú cuando se lo pides |
| **Professor Mari** | Te responde en el chat de Professor Mari |
| **Respuestas breves** | Responde preguntas breves en la búsqueda |
| **Imágenes**, **Video**, **Voz** | Dibuja imágenes, crea clips de video, lee las respuestas en voz alta |
| **Dictado** | Convierte lo que dices en texto |
| **Decisión** | Pequeñas comprobaciones de sí o no para los agentes y el agente Illustrator |
| **Embeddings** | Busca mensajes antiguos y trasfondo por su significado |
| **Lectura de imágenes** | Describe las imágenes que envías |

La página las organiza en **Modelo principal**, **Modelo propio** (tareas con un modelo propio), **Sigue a otra tarea** (la mayoría usa el principal) y **Desactivado o sin configurar**. Una tarea solo necesita su propio modelo cuando debe usar otro distinto del principal.

Además de Main, Agents y las tareas de medios, la página tiene **Lectura de imágenes** y **Horarios**. **Horarios** es el modelo que escribe los horarios de los personajes (consulta [Horarios](../conversation/schedules.md)); mientras no tenga un modelo, sigue el modelo del chat y luego Main.

Para cambiar el modelo de una tarea, haz clic en ella en la página **Tareas**. Se abre **Modelo para** esa tarea. Para **Decisión** y **Embeddings**, consulta también [Modelos de decisión](decision-models.md) y [Proveedores de IA compatibles](providers-reference.md#embeddings). **Dictado** abre la configuración de voz.

En **Model for**:

1. Mira la lista.
2. Haz clic en un modelo. La lista lo muestra en **Now** (Ahora), luego tus modelos **Starred** (Con estrella) y después tus modelos guardados por conexión. **All models** (Todos los modelos), debajo de una conexión, abre su lista completa. Escribe en **Search all models or paste a model ID** (Buscar en todos los modelos o pegar un ID de modelo) para buscar en todas las cuentas a la vez. No tienes que guardar un modelo antes.

**If it fails** (Si falla), en la parte superior de la ventana, elige un segundo modelo que responde cuando el primero falla. **Nueva conexión**, en la parte inferior, abre la ventana **Nueva conexión**.

### Cuando una función necesita un modelo

Una función que no puede funcionar sin cierto tipo de modelo muestra una etiqueta **Needs an image model** (Necesita un modelo de imagen), o su equivalente para video, audio, decisión o chat. La ves en la tarjeta del agente en la página **Agents**, en **Chat settings** (Ajustes del chat), en el editor de agentes y en las ventanas de imagen y video. Haz clic en **Set up** (Configurar), junto a ella, y luego elige un modelo o haz clic en **Nueva conexión**. La etiqueta desaparece en cuanto la tarea tiene un modelo.

## Probar una conexión

**Connect** ya prueba la clave. Para volver a probarla más tarde, haz clic en **⋯** en la conexión y elige **Editar conexión**. La clave y la dirección se vuelven a comprobar mientras escribes, antes de guardar. Las conexiones que no pueden comprobarse así, como los servicios con inicio de sesión y los de medios, tienen allí un botón **Probar conexión**.

<a id="choosing-a-model-for-one-chat"></a>

## Elegir un modelo para un chat

Un chat nuevo usa tu modelo **Main**. Para darle a un chat un modelo distinto, haz clic en el botón de modelo de la entrada del chat (el icono de chip; apunta a él para ver el modelo actual), o usa el campo **Model** (Modelo) en **Chat settings → Connection** (Ajustes del chat → Conexión). Ambos abren **Model for this chat** (Modelo para este chat):

- **Now** muestra el modelo que usa el chat. **Ahora · solo este chat** significa que el chat tiene su propia elección. **Ahora · igual que el principal** significa que usa Main.
- **Recent** (Recientes) y **Starred** enumeran tus modelos por conexión.
- **Buscar en todas las conexiones o pegar un ID de modelo…** busca en todas las conexiones. **Browse** (Explorar) abre la lista completa de una conexión.
- **Igual que el principal** quita la elección propia del chat. **Shuffle** (Aleatorio) elige un modelo distinto cada vez.

Una elección cambia solo ese chat. Un modelo que eliges de la lista completa de una conexión (**Todos los modelos**) no se agrega a tus modelos: el chat simplemente lo prueba. Una nota sobre el cuadro de mensaje, en el dispositivo donde lo elegiste, muestra **Probando** y el modelo, con **Marcar con estrella** (agregarlo a tus modelos), **Ajustar** (agregarlo y abrir sus ajustes) y **Deshacer**. La nota desaparece después de la siguiente respuesta del chat o cuando la cierras. Después de elegir uno de tus propios modelos, un mensaje ofrece **Make it my Main model** (Convertirlo en mi modelo principal) y **Undo** (Deshacer). Para dejar de mostrarlo, desactiva **Configuración → Chateando → Información del mensaje → Mostrar aviso de cambio de modelo**. En Game Mode el campo se llama **Game Master model** (Modelo del Game Master).

## Errores comunes

Si una prueba o un mensaje falla, comprueba esto primero:

- Una clave incorrecta o vencida. Haz clic en **⋯** en la conexión, elige **Replace key** (Reemplazar clave) y vuelve a pegar la clave. Una conexión sin clave muestra **Necesita clave**.
- Una conexión desactivada. Muestra **Off**. Haz clic en **⋯**, elige **Editar conexión** y activa **Usar esta conexión**.
- Una clave de otro servicio. Cada servicio necesita su propia clave.
- Una dirección bloqueada en **Address**. Deja el campo vacío para usar la dirección propia del servicio.

Para más soluciones, consulta [Solución de problemas de Marinara Engine](../TROUBLESHOOTING.md).

## Guías relacionadas

- [Organizar las conexiones](organizing-connections.md)
- [Proveedores de IA compatibles](providers-reference.md)
- [Conexiones de suscripción de Claude, ChatGPT y Grok](subscription-clis.md)
- [Conectar un modelo local o autoalojado](local-self-hosted.md)
