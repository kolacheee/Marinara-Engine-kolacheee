# Configuración de Text to Speech (TTS)

Text to Speech (TTS, texto a voz) lee en voz alta los mensajes del chat y la narración del juego. Esta guía muestra cómo activarlo, elegir un servicio de voz y las voces, configurar la reproducción automática y usar los controles por mensaje.

## Inicio rápido

1. Abre **Library → Connections** y haz clic en **Nueva conexión**.
2. Haz clic en la pestaña **Voz**, elige un servicio y pega tu clave en **API key**. Haz clic en **Conectar**.
3. En **Found in … — use it for:**, marca **Voice** y haz clic en **Done** (Listo). Elegir un modelo de Voice activa el texto a voz.
4. Haz clic en **Tareas ›** debajo de **Modelo principal**. Haz clic en el icono de controles deslizantes al final de la fila **Voz** para abrir **Ajustes de voz** y luego en **Probar** para oír una muestra. En un chat, haz clic en **Hablar** debajo de un mensaje. En un teléfono o una tableta, mantén pulsado el mensaje y toca **Hablar**.

## Activar Text to Speech

Elegir un modelo para la tarea **Voice** activa el texto a voz. Activarlo no hace que Marinara lea nada en voz alta por su cuenta. Muestra el botón **Speak** en cada mensaje y las opciones de **Auto-play**. Tú sigues eligiendo qué se lee y cuándo.

1. Abre **Biblioteca → Conexiones** y haz clic en **Tareas ›** debajo de **Modelo principal**. En la página **Tareas**, haz clic en **Voz**. Se abre la ventana **Modelo para Voz**.
2. Elige un modelo de voz de una de tus conexiones, o un motor de voz en este dispositivo, como **Local PocketTTS** (PocketTTS local). La tarea **Voz** muestra tu elección.
3. ¿Aún no tienes una conexión de voz? Haz clic en **Nueva conexión** al pie de la ventana, o en **Nueva conexión** en la página Connections y abre la pestaña **Voice**.
4. Para desactivar Text to Speech, vuelve a hacer clic en **Voice** y elige **Turn voice off** (Desactivar la voz). Mientras está desactivado, no se lee nada en voz alta.

Para abrir **Ajustes de voz**, haz clic en el icono de controles deslizantes al final de la fila **Voz** en la página **Tareas**. Para un motor de voz en este dispositivo, como **PocketTTS local**, también puedes abrir **Biblioteca → Conexiones**, hacer clic en él en **En este dispositivo** y luego en **Abrir sus ajustes**.

Un servicio de voz es el servicio que produce el audio. Marinara admite estos:

- **OpenAI-compatible**: OpenAI, o cualquier servidor que copie el formato de TTS de OpenAI. Es el valor predeterminado.
- **ElevenLabs**: el servicio de voz de ElevenLabs.
- **PocketTTS**: un servidor de voz gratuito que ejecutas en tu propia computadora.
- **xAI Voice**: el servicio de voz de xAI.

Marinara mantiene un perfil guardado por separado para cada servicio de voz: su clave, su dirección, su modelo, sus voces y sus parámetros. Al cambiar de servicio se restaura la configuración anterior de ese servicio. Un servicio que aún no hayas configurado empieza con los valores predeterminados.

Las solicitudes pasan por el propio servidor de Marinara. Tu API key se guarda cifrada en el servidor. Después de guardarla, el campo muestra puntos enmascarados y la clave real nunca vuelve a tu navegador.

<a id="use-a-voice-model-from-a-connection"></a>

### Usar un modelo de voz de una conexión

Si ya añadiste una conexión de **Audio** (consulta [Proveedores de IA compatibles](../connections/providers-reference.md#audio)), no necesitas volver a introducir sus datos. Sus modelos de voz aparecen en el selector **Voice**.

1. Haz clic en **Voice** en la pestaña **Jobs** y elige el modelo.
2. Haz clic en el icono de controles deslizantes al final de la fila **Voz** para abrir **Ajustes de voz**. Elige tus voces y los demás ajustes.

Marinara entonces usa la dirección, la clave, el modelo y el **Request timeout (seconds)** (Tiempo de espera de la solicitud: segundos) de esa conexión, así que los ajustes de voz no muestran esos campos. La clave se queda en la conexión y nunca se copia en los ajustes de voz ni se envía a tu navegador. Los cambios en la conexión, como una clave nueva, se aplican de inmediato.

Las voces, la velocidad y los demás ajustes de voz se guardan por conexión. Dos conexiones del mismo tipo nunca los comparten. Tus ajustes de los cuatro servicios de voz normales se quedan como estaban.

Si la conexión elegida se elimina o no se puede usar, la fila muestra **The voice connection is missing** (Falta la cuenta de voz) y no se dice nada hasta que elijas otro modelo de voz. Marinara nunca cambia por su cuenta.

## Configurar la dirección, la clave y el modelo

La ventana **Nueva conexión** solo pide la clave o la dirección. Para cambiarlas después, haz clic en **⋯** en la conexión de **Connections** y luego en **Edit connection** (Editar cuenta). Omite esta sección si elegiste una conexión de Audio. La conexión proporciona estos datos.

1. Revisa **Address** (Dirección). Cada servicio rellena un valor predeterminado (tabla de abajo). Cámbialo solo para un proxy o un servidor que ejecutes tú. Para **Compatible con OpenAI**, la dirección puede ser la dirección `/v1` del servidor o su URL completa de voz terminada en `/audio/speech`.
2. Pega tu clave en **API key**. Para conservar una clave existente, deja los puntos enmascarados. Para eliminarla, borra el campo.
3. Elige el modelo o escribe otro ID de modelo que admita tu servicio.

| Servicio de voz     | Dirección predeterminada             | Modelo predeterminado            | Voz predeterminada           |
| --- | --- | --- | --- |
| OpenAI-compatible | `https://api.openai.com/v1` | `tts-1`                  | `alloy`                 |
| ElevenLabs        | `https://api.elevenlabs.io` | `eleven_multilingual_v2` | ninguna, debes elegir una |
| PocketTTS         | `http://localhost:8000`     | `pocket-tts`             | `alba`                  |
| xAI Voice         | `https://api.x.ai/v1`       | `grok-tts`               | `eve`                   |

Para **ElevenLabs**, la lista de modelos carga los modelos de voz que tu cuenta puede usar. Elige un modelo de voz normal. Los ID de modelo que contienen `ttv` son modelos de diseño de voz que no pueden leer texto. Si eliges uno, la reproducción falla con un error que te indica que uses un modelo de voz.

### PocketTTS

PocketTTS no está integrado en Marinara. Instala [el servidor oficial de PocketTTS](https://github.com/kyutai-labs/pocket-tts) por separado e inícialo con `uvx pocket-tts serve`. Marinara no lo descarga ni lo administra. El servidor oficial usa `http://localhost:8000`. Deja **Address** con ese valor salvo que hayas cambiado el host o el puerto. Marinara detecta la API multipart oficial `/tts`. Las URL personalizadas del [adaptador de PocketTTS compatible con OpenAI](https://github.com/teddybear082/pocket-tts-openai_streaming_server) siguen funcionando.

<a id="your-own-speech-server"></a>

### Tu propio servidor de voz

Usa **Servidor de voz propio** para un servidor de voz que ejecutes tú y que acepte el formato de voz de OpenAI, como Kokoro o AllTalk. Marinara no lo instala ni lo inicia.

1. Abre **Library → Connections** y haz clic en **Nueva conexión**.
2. Haz clic en **Voz** en las fichas de tipo y luego en **Servidor de voz propio**. Tiene la etiqueta **Autoalojado**.
3. Escribe la dirección en **Dirección del servidor**. Puede ser la dirección `/v1` del servidor, como `http://localhost:8880/v1`, o su URL completa de voz terminada en `/audio/speech`.
4. Si el servidor necesita una clave, pégala en **API key (opcional)**. Haz clic en **Conectar**.
5. En **Encontrado en … — úsalo para:**, marca **Voz** y luego haz clic en **Listo**.

Una dirección que termina en `/audio/speech` se usa para la voz tal como la escribiste. A cualquier otra dirección se le añade `/audio/speech` a su ruta. La cadena de consulta, como `?api-version=2`, se conserva en cada solicitud. La lista de voces y la lista de modelos provienen del mismo servidor.

Si no funcionó: un error que dice "TTS provider unreachable" significa que Marinara no pudo llegar al servidor. Comprueba que el servidor esté en ejecución y que **Dirección del servidor** tenga el host y el puerto correctos.

<a id="request-timeout"></a>

### Tiempo de espera de la solicitud

Marinara espera hasta 60 segundos por cada línea hablada. Un servidor de voz en tu propia computadora, sobre todo en una laptop, puede necesitar más tiempo para una línea larga. Sube **Tiempo de espera de la solicitud (segundos)** en **Más**, dentro de **Ajustes de voz** (en la página **Tareas**, haz clic en el icono de controles deslizantes al final de la fila **Voz**). El rango es de 10 a 3.600 segundos.

Una conexión de Audio tiene su propio **Request timeout (seconds)**, debajo de **Default voice** (Voz predeterminada) en la ventana **Edit model** (Editar modelo) de su modelo y en **Voice settings**. Los chats que hablan mediante una conexión de Audio, incluida una elegida para la tarea **Voice**, usan ese límite. El límite de **Voice settings** cubre la voz que usa esos ajustes, incluido **Preview**. Si una línea tarda demasiado, el error indica cuántos segundos esperó Marinara y qué ajuste debes subir.

## Elegir voces

Cada hablante usa **Shared voice** (Voz compartida) hasta que le das a un personaje o una persona (el perfil que te representa) su propia voz. La sección **Who speaks** (Quién habla) de **Voice settings** contiene ambas opciones.

### Una voz para todos

Elige la voz en **Shared voice**. Para cargar la lista real de voces de tu servicio, haz clic en **Refresh voices from provider** (Actualizar voces del proveedor, el icono de flecha circular). Antes de conectarte, aparece una lista integrada corta para que el campo no esté vacío. Si el servicio devuelve un error, Marinara muestra el error y no presenta la lista integrada como si la actualización hubiera funcionado.

El servidor oficial de PocketTTS no tiene un endpoint para listar voces, así que Marinara muestra sus voces integradas y mantiene un campo de texto junto a la lista para otro nombre integrado o una URL de voz compatible. Los servidores adaptadores compatibles pueden devolver su propia lista y aceptar ID o rutas personalizados.

Para **ElevenLabs** debes elegir una voz. Marinara carga toda la biblioteca de la conexión: voces personales, del espacio de trabajo, guardadas y predeterminadas. El selector tiene un cuadro de búsqueda y un recuento de las voces cargadas. Empieza en "Select an ElevenLabs voice", y la reproducción se bloquea hasta que elijas una voz real.

### Seleccionada por personaje o persona

1. En **Character and persona voices** (Voces de personajes y personas), haz clic en **Add voice** (Añadir voz).
2. Elige un personaje o una persona en la lista de la izquierda y una voz en la lista de la derecha.
3. Repite para cada uno.

También puedes elegir la voz de un personaje en la sección **Voice** del **Character Editor** (Editor de personajes). Este ajuste cambia la misma entrada que **Voice settings**. Mientras los personajes comparten una voz, la sección dice **All characters share one voice right now.** Haz clic en **Use a voice per character** para cambiar y elige una voz. Haz clic en **Open Text to Speech settings** para abrir **Voice settings**. **Refresh** (Actualizar) en **Character and persona voices** vuelve a cargar la lista de voces. Crea primero tus personajes. Si no tienes ninguno, la app te indica que añadas un personaje o una persona antes de asignar voces.

Un personaje sin una voz personal usa la voz de una tarjeta con un nombre coincidente, como el original de una copia AU. De lo contrario, usa la voz compartida. Consulta [Crear y editar personajes](../characters/creating-and-editing-characters.md).

Una línea que empieza con el nombre de un personaje del chat o de tu persona y dos puntos, como `Lilya: I was hoping you'd stop by!`, se lee con la voz de ese personaje, sin leer el nombre ni los dos puntos. El **Nombre visible** de un personaje funciona del mismo modo.

### Voz del narrador

La narración es texto que no dice ningún personaje concreto, como la descripción de una escena o las líneas de un game master.

1. En **Narrator voice** (Voz del narrador), activa **Use separate narrator voice** (Usar una voz de narrador aparte).
2. Deja **Fuente del narrador** en **La misma que las voces de los personajes**, o elige otro modelo de voz para la narración.
3. Elige una voz.

Marinara usa la voz de narrador cuando el hablante de una línea es Narrator, GM, Game Master o System, en los mensajes de Roleplay y de Conversation, para la narración que separa del diálogo **Roleplay speaker extractor** (Identificación de hablantes en Roleplay), y para la narración de Game Mode sin un hablante con nombre. Con ElevenLabs, elige aquí una voz de narrador. Si lo dejas vacío, la narración solo puede usar otra voz cuando hay una voz global configurada.

**Fuente del narrador** muestra los modelos de voz de tus conexiones de Audio y los servicios de voz que el selector **Voz** marca como **Este dispositivo**, como **PocketTTS local** y, una vez descargado un modelo de voz integrado, **Voz (en el dispositivo)**. La narración usa entonces esa fuente y la voz que elijas debajo, mientras que los personajes y las personas conservan el modelo de voz principal. Por ejemplo, el modelo integrado puede leer la narración gratis mientras ElevenLabs lee el diálogo. Si dejas la voz vacía, la narración usa la voz predeterminada de esa fuente. ElevenLabs no tiene una propia, así que para ElevenLabs elige una voz aquí o establece **Voz predeterminada** en su modelo. Sin una, la narración vuelve al modelo de las voces de los personajes.

Si se elimina esa conexión o la fuente deja de estar disponible, por ejemplo tras quitar el modelo integrado, la narración vuelve al modelo de las voces de los personajes y a la voz del narrador. **Ajustes de voz** lo indica debajo de **Fuente del narrador** hasta que elijas otra fuente.

<a id="random-npc-voices-game-mode-only"></a>

### Voces aleatorias para NPC (solo en Game Mode)

Este ajuste asigna voces de un conjunto compartido a los personajes menores del juego que Game Mode rastrea. No tiene efecto en Roleplay ni en Conversation.

1. En **Random NPC voices** (Voces aleatorias para NPC), activa **Use default voices for random NPCs** (Usar voces predeterminadas para los NPC aleatorios).
2. Marca voces en **Male NPC defaults** (Valores predeterminados para NPC masculinos) y **Female NPC defaults** (Valores predeterminados para NPC femeninos).

Un NPC (personaje no jugador) rastreado sin una voz personal recibe una elección estable del grupo correspondiente y la conserva durante la sesión. Un NPC con una voz asignada conserva esa voz. Los NPC de género poco claro eligen de ambos grupos. Si la app no encuentra voces etiquetadas como masculinas o femeninas, cada grupo usa la lista completa.

Para elegir por tu cuenta la voz de un NPC concreto, usa la fila del NPC en el Adventure Journal. Consulta [Voces de los NPC](../game/party-and-npcs.md#npc-voices).

## Formato de audio y velocidad

**Audio format** (Formato de audio) es **MP3** (predeterminado) o **WAV**. Usa WAV para servidores locales que no puedan producir MP3. El control está oculto para ElevenLabs, que siempre usa MP3. Aparece para xAI Voice pero no tiene efecto, porque xAI siempre devuelve MP3.

El rango del control deslizante **Speed** (Velocidad) depende del servicio de voz:

| Servicio de voz     | Rango                                                                          |
| --- | --- |
| OpenAI-compatible | De 0,25 a 4,0 veces |
| PocketTTS | De 0,25 a 4,0 en los adaptadores compatibles. El servidor oficial controla la velocidad por sí mismo. |
| ElevenLabs        | De 0,7 a 1,2 veces. Los modelos Eleven v3 y v4 no tienen velocidad, así que el control deslizante está desactivado. |
| xAI Voice | De 0,7 a 1,5 veces |

Una velocidad guardada fuera del rango se ajusta al valor permitido más cercano. Para ElevenLabs hay dos controles más: **Language** (Idioma: fuerza un idioma o déjalo en **Auto detect**) y **Stability** (Estabilidad: de más expresiva a más consistente).

## Reproducción automática

Cada interruptor de **Auto-play** lee un tipo de mensaje nuevo en cuanto termina de generarse. Necesitan un modelo en la tarea **Voice**. Todos empiezan desactivados.

- **Roleplay messages** (Mensajes de Roleplay): las respuestas nuevas de Roleplay.
- **Conversation messages** (Mensajes de Conversation): las respuestas nuevas de Conversation.
- **Game narration** (Narración del juego): la narración nueva y las líneas de combate de Game Mode.
- **Progressive playback** (Reproducción progresiva): empieza de inmediato la primera línea de una respuesta de varias líneas en lugar de esperar a la respuesta completa.
- **Only read dialogues** (Leer solo los diálogos): lee solo las líneas habladas entre comillas o etiquetadas y omite la narración simple.

La reproducción automática se dispara una sola vez, en la respuesta más reciente, cuando termina. No vuelve a leer los mensajes antiguos cuando reabres o desplazas un chat.

En Roleplay, la preparación de voz empieza en cuanto se guarda la respuesta principal. Si un agente activo reescribe la respuesta, como Prose Guardian, Marinara espera al texto definitivo.

### Señales de sonido en Roleplay

Cuando la reproducción automática o **Hablar** lee una respuesta de Roleplay, cada sonido de **Señales de sonido** se reproduce donde lo escribió el personaje, entre dos líneas habladas. Una línea con un sonido en medio se lee en dos partes, con el sonido entre ellas. La siguiente línea no espera a que termine el sonido.

- Si un sonido todavía se está generando, la lectura lo espera hasta 20 segundos. Si la generación del sonido falla, la lectura sigue sin él.
- Con **Leer solo los diálogos** activado, un sonido de la narración que no se lea se reproduce antes de la siguiente línea hablada.
- Las respuestas antiguas no guardaron dónde corresponden sus sonidos, así que **Speak** las lee sin sonidos.

Cuando nada lee la respuesta, cada sonido se reproduce en cuanto está listo.

<a id="whispers-to-your-persona"></a>

### Susurros a tu persona

Cuando Auto-play o **Speak** lee una respuesta de Roleplay, un [susurro](../roleplay/commands.md#whispers-and-secrets) a tu persona se lee donde el personaje lo escribió, con la voz del personaje que envió la respuesta. Una respuesta que es solo un susurro a tu persona también se lee.

- A la voz se le pide que susurre. El resultado depende del modelo de voz, y algunos modelos ignoran la petición.
- Con **Only read dialogues** activado, un susurro sin comillas se lee entero.
- **Roleplay speaker extractor** no recibe el susurro. Aun así, el susurro tiene su propia línea en **Voice script & takes** (Guion de voz y tomas), donde puedes editarlo.
- Un susurro a un personaje nunca se lee en voz alta, ni siquiera después de elegir **Reveal a secret** (Revelar un secreto).

### Filtros de texto e indicaciones de emoción

Estos filtros se aplican a la reproducción manual y a la automática, incluidas la narración de Game y la identificación de hablantes en Roleplay. Los bloques de código, los emojis y los stickers se omiten de forma predeterminada. Los otros dos empiezan desactivados.

- **Skip text inside HTML and custom tags** (Omitir el texto dentro de etiquetas HTML y personalizadas): elimina el texto encerrado, como un bloque oculto `<simulation>...</simulation>`. Se conservan las etiquetas de hablante que se usan para elegir voces.
- **Skip fenced code blocks** (Omitir los bloques de código delimitados).
- **Skip text inside square brackets** (Omitir el texto entre corchetes).
- **Skip emojis and stickers** (Omitir emojis y stickers): omite los emojis, los códigos de emoji como `:wave:` y los stickers. No se lee un mensaje que solo tenga emojis o stickers.

Activa **Roleplay speaker extractor** (Identificación de hablantes en Roleplay) para ver **Enable emotion indicators** (Activar indicadores de emoción). Esta opción añade indicaciones de voz sin cambiar las palabras del diálogo. Con los indicadores de emoción activados, el texto entre corchetes llega al servicio de voz incluso si **Skip text inside square brackets** está activado. Esto puede incluir notas. Para que las notas entre corchetes no se lean, desactiva los indicadores de emoción y deja activada la opción de omitir. Las indicaciones como `[Low, steady voice, restrained urgency]` se mantienen completas cuando una línea larga se divide. Se siguen eliminando las etiquetas conocidas de hablante y de escena. El modelo de voz decide cómo usar cada indicación. Con un modelo en la tarea **Voice**, **Game narration** y los indicadores de emoción activados, los diálogos de escena, del grupo y de combate de Game también pueden incluir indicaciones.

## Hablar un solo mensaje

Una vez que hay un modelo en la tarea **Voice**, aparece un botón **Speak** (un icono de altavoz) en la barra de herramientas debajo de cada mensaje de personaje o de narrador. En un teléfono o una tableta, mantén pulsado el mensaje y toca **Hablar** en las acciones que se abren.

- Haz clic en **Speak** para leerlo. El botón muestra un estado de carga mientras obtiene el audio.
- Con **Identificación de hablantes en Roleplay** activado, **Hablar** en una respuesta de Roleplay primero pregunta al identificador quién dice cada línea, salvo que la reproducción automática ya lo haya hecho. Es una solicitud adicional, y el estado de carga incluye la espera.
- Vuelve a hacer clic mientras se reproduce para detenerlo. El tooltip (texto de ayuda) dice **Stop speaking** (Detener la voz).
- Un mensaje sin texto legible, como uno que solo tiene una imagen, o solo emojis y stickers mientras **Skip emojis and stickers** está activado, muestra **No dialogue to speak** (No hay diálogo que leer) y permanece desactivado. Con **Identificación de hablantes en Roleplay** activado, **Hablar** permanece habilitado en una respuesta de Roleplay que solo tenga emojis o stickers, pero no lee nada.

Mientras un mensaje se reproduce, aparecen los botones **Pause speaking** (Pausar la voz), **Resume speaking** (Reanudar la voz) y **Restart speaking** (Reiniciar la voz). El botón con el icono de altavoz abre un control deslizante **Line volume** (Volumen de línea) de 0 a 100 por ciento (50 de forma predeterminada). Es independiente del mezclador de Game Mode y del volumen de llamada de Conversation.

Si no funcionó, consulta [Solución de problemas](#troubleshooting).

## Clips en caché

Marinara guarda el audio generado en tu navegador para no generar la misma línea dos veces. La sección **Cached clips** (Clips en caché) de **Voice settings** muestra un recuento en vivo y el tamaño total. Haz clic en **Export cached TTS clips** (Exportar los clips de TTS en caché; el icono de descarga) para guardar cada clip en caché como archivos de audio separados. La caché recorta sus clips más antiguos por sí sola. No hay un botón para vaciarla en la app. Borra los datos de tu navegador para vaciarla.

## TTS en cada modo de chat

- **Roleplay** usa el interruptor **Roleplay messages** y los controles **Speak**. Consulta [Modo Roleplay: primeros pasos](../roleplay/getting-started.md).
- **Conversation** usa el interruptor **Conversation messages** y los mismos controles. Las llamadas de audio se cubren en [Llamadas de audio y video de Conversation](../conversation/calls.md).
- **Game Mode** usa el interruptor **Game narration**. Su mezclador tiene un canal **TTS** junto a **Master**, **Music**, **Sound Effects** y **Ambient**. Ajusta el volumen del audio hablado del juego y empieza en 100 por ciento. Consulta [Los controles del juego](../game/getting-started.md#the-games-controls).

### Phonetic name (pronunciación en las llamadas)

Si la voz pronuncia mal el nombre de un personaje o de una persona, añade un **Phonetic name** (Nombre fonético) y escribe cómo debería sonar. En el **Character Editor** está en la sección **Voice**. En el **Persona Editor** (Editor de persona) está con los campos de información básica. El nombre fonético solo se usa en las llamadas de audio y video de Conversation. **Speak**, la reproducción automática y la narración de Game Mode lo ignoran.

<a id="troubleshooting"></a>

## Solución de problemas

- **No habla nada**: comprueba que la tarea **Voz (texto a voz)** de la pestaña **Tareas** no esté en **Desactivado**. Luego revisa el interruptor de **Reproducción automática** correcto, o usa **Hablar** en un mensaje.
- **La fila Voice muestra The voice connection is missing**: la conexión del modelo de voz se eliminó o no se puede usar. Elige otro modelo de voz. Consulta [Usar un modelo de voz de una conexión](#use-a-voice-model-from-a-connection).
- **No hay voces en la lista**: comprueba que la fila **Voice** tenga un modelo y una clave válida, y luego haz clic en **Refresh voices from provider**. El servidor oficial de PocketTTS usa la lista integrada de Marinara. Para un adaptador compatible de PocketTTS, comprueba que `<Base URL>/v1/voices` responda.
- **ElevenLabs no habla**: elige una voz real, no el marcador de posición "Select an ElevenLabs voice". Comprueba que el modelo de voz sea para síntesis de voz, no para diseño de voz con un ID que contenga `ttv`.
- **Una línea se detiene con "No audio after 60 s"**: el servidor de voz necesita más tiempo. Sube **Request timeout (seconds)** en el lugar que indica el mensaje de error. Consulta [Tiempo de espera de la solicitud](#request-timeout).
- **Un servidor autoalojado en una dirección local está bloqueado**: activa `TTS_LOCAL_URLS_ENABLED` en `.env`. Permite que Marinara llegue a una dirección local o privada para servidores de estilo ElevenLabs. PocketTTS y los servidores compatibles con OpenAI, como un **Servidor de voz propio**, no lo necesitan. Consulta [Referencia de configuración del servidor](../CONFIGURATION.md).
- **Prueba rápida**: haz clic en **Preview** en **Voice settings** para oír una breve muestra con tus ajustes actuales.

<a id="reference-music-sound-effects-and-gacha-forge"></a>
<a id="game-music-and-sound-effects-on-a-compatible-audio-server"></a>

## Música y efectos de sonido

La generación de música y efectos de sonido usa una cuenta **Music & Sound Effects** (Música y efectos de sonido) independiente, no la tarea **Voice**. Para configurar una, incluido tu propio servidor de audio compatible, consulta [Generar música y efectos de sonido](music.md#generate-music-and-sound-effects).

### Diálogo y audio de Gacha Forge

Gacha Forge usa la conexión elegida para la tarea **Voz (texto a voz)** y sus asignaciones de voz por personaje.

- Activa **Read character dialogue** (Leer diálogos de personajes) para leer los diálogos de los personajes importados que tienen una voz asignada. El interruptor está en el paso de configuración **Lore** (Trasfondo) de un mundo nuevo, o en los ajustes de mundo propios de Gacha Forge para un mundo existente. La narración, los pensamientos, las unidades generadas sin un ID de personaje del Engine y los personajes sin voz permanecen en silencio. Gacha Forge nunca asigna a una unidad la voz de otro personaje solo porque sus nombres coincidan.
- Una conexión de Audio seleccionada puede usarse cuando la tarea **Voice** no está en **Off**.
- La música y los efectos de sonido incluidos de Game no necesitan una conexión de generación. Para componer pistas nuevas, activa **Generate music and sound effects** (Generar música y efectos de sonido) en Gacha Forge y elige una conexión de Music & Sound Effects en **Audio connection** (Conexión de audio). Ese campo aparece cuando la generación está activada. Las pistas de inicio, de combate, de jefe, de escena de historia y de historia de personaje se generan cuando se necesitan por primera vez y luego se reutilizan. Estas solicitudes usan tu cuenta del servicio. Consulta [Generar música y efectos de sonido](music.md#generate-music-and-sound-effects).
- El botón de silencio de la esquina superior derecha silencia a la vez la música, el diálogo y los efectos de sonido. Los ajustes visuales de Gacha Forge tienen controles de volumen separados para los tres, incluido el cero, además de la pausa de reproducción automática (**3 segundos** de forma predeterminada, después de la aparición del texto y de cualquier diálogo hablado). Las elecciones siguen esperando al jugador. El diálogo hablado se cancela al salir de una escena. Al salir del mundo, su audio se detiene.

## Guías relacionadas

- [Llamadas de audio y video de Conversation](../conversation/calls.md)
- [Sincronización labial con texto a voz](../agents/avatars.md#lip-sync-with-text-to-speech) para avatares 2D y 3D
- [Modo Roleplay: primeros pasos](../roleplay/getting-started.md)
- [Game Mode: primeros pasos](../game/getting-started.md)
- [Proveedores de IA compatibles](../connections/providers-reference.md)
- [Crear y editar personajes](../characters/creating-and-editing-characters.md)
- [Server Configuration Reference](../CONFIGURATION.md)
