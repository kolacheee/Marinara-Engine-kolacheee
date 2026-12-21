# Modo Roleplay: primeros pasos

Roleplay es el modo de chat para historias. Añade un escenario detrás de tus mensajes (un fondo y sprites de personajes) y un HUD (heads-up display) con detalles de la historia. Un agente es un ayudante que se ejecuta junto a las respuestas, por ejemplo uno que hace seguimiento del clima o elige un sprite.

Elige Roleplay para una escena de historia. Elige [Conversation](../conversation/getting-started.md) para mensajería sencilla, o [Game Mode](../game/getting-started.md) para un juego estructurado con grupo de aventura, combate y dados. Roleplay funciona como chat solo de texto sin generación de imágenes: las ranuras de sprites quedan vacías, el fondo es un color sólido y el HUD sigue haciendo seguimiento de la historia.

## Iniciar un roleplay

Antes de empezar: añade una conexión en **Conexiones**. Consulta [Conectarse a un proveedor de IA](../connections/connecting-to-a-provider.md).

1. Haz clic en **Roleplay** en la pantalla de inicio. O abre tus chats (**Biblioteca** arriba a la derecha y luego **Chats** en la parte superior de la barra lateral), elige la pestaña **Roleplay** y haz clic en **Nuevo**.
2. La página **Nuevo roleplay** se abre en su propia pestaña. Haz clic en el título de arriba para ponerle nombre al roleplay (opcional).
3. En **Quién**, elige tus **Personajes** y **Tu persona**. **Añadir un personaje aleatorio** agrega uno elegido por una tirada de dados entre los personajes que aún no están en el roleplay. Los personajes son opcionales: si no eliges ninguno, la página dice `No characters: the AI narrates.` y puedes empezar de todos modos.
4. En **Cómo se cuenta**, revisa el **Modelo** y el **Preset**. El preset predeterminado funciona para la mayoría de los chats.
5. Responde a las elecciones de la historia del preset debajo de **Preset**. La primera vez, **Clasificación del contenido** no tiene valor predeterminado, así que debes elegir **NSFW** o **SFW** antes de empezar. Después, un roleplay nuevo en este dispositivo empieza con la clasificación que elegiste la última vez con ese preset; puedes cambiarla.
6. Haz clic en **Iniciar** en la parte inferior.

La barra inferior indica lo que falta: **Elige un modelo para empezar** o **Queda 1 elección de la historia por hacer** (haz clic para ir a esa elección). Todo lo que hay en la página se puede seguir editando después en **Ajustes del chat**.

### Las elecciones de la historia

Estas vienen del preset. Con el preset predeterminado, **Marinara's Universal Preset**, son:

| Elección | Qué establece |
| --- | --- |
| **La IA interpreta** | Quién es la IA en la historia. Mira más abajo. |
| **Clasificación del contenido** | **NSFW**: contenido explícito, solo para adultos. **SFW**: se permite el romance, el sexo queda fuera de escena y la violencia no es sangrienta. Obligatoria. |
| **Narración** | **Tercera persona**, **Segunda persona** o **Primera persona**. |
| **Punto de vista** | **El tuyo**: solo lo que ves y sabes. **Character's** (Del personaje): solo lo que sabe el personaje. **Omniscient** (Omnisciente): los pensamientos de cualquier personaje. |
| **Tiempo verbal** | **Past** (Pasado), **Present** (Presente) o **Future** (Futuro). |
| **Longitud de respuesta** | Desde **One Sentence** (Una oración) hasta **Chapter** (Capítulo). **Flexible** deja que la IA elija. |
| **Idioma de respuesta** | El idioma en el que escribe la IA. |

**La IA interpreta** tiene tres opciones:

Un roleplay nuevo empieza con **Roleplayer** (Intérprete de rol), o con **Game Master** (Director de juego) cuando agregas un segundo personaje, salvo que hayas guardado otro rol como predeterminado del preset.

- **Game Master**: dirige el mundo y a todos los demás personajes. Útil para aventuras con mucha gente y muchos lugares.
- **Roleplayer**: interpreta al personaje, como coautor. Útil para una escena entre tú y un solo personaje.
- **Writer** (Escritor): escribe la historia como su autor, como un novelista. Útil cuando quieres más prosa que intercambio de mensajes.

Marca **Recordar estas elecciones para este preset** para empezar con las mismas respuestas la próxima vez. **Guardar como predeterminado** conserva toda la página como punto de partida para nuevos roleplays. **Usar una configuración de chat** abre una página donde eliges una configuración de chat guardada y haces clic en **Aplicar e iniciar** (consulta [Configuraciones de chat](../chats/settings-profiles.md)).

**Fondo** establece la imagen de fondo del chat. Haz clic en **Más opciones** para ver el resto: **Lorebooks** (conjuntos de datos del mundo que la IA lee cuando aparecen sus palabras clave), **Agentes**, **Parámetros** y **Estilo de visualización** (**Clásica** o **Novela visual**). Los agentes aparecen aquí solo después de descargarlos de **Biblioteca → Agentes**.

Cuando empieza el roleplay, **Ajustes del chat → ⋯ → What's on this screen?** (Ajustes del chat → ⋯ → ¿Qué hay en esta pantalla?) abre una breve capa de ayuda que numera las partes del chat (en un teléfono o tableta, está al final de **Ajustes del chat → Todos los ajustes**); haz clic en cualquier lugar para cerrarla. Escribe tu primer mensaje en el cuadro de mensaje y pulsa <kbd>Ctrl</kbd>+<kbd>Enter</kbd> (<kbd>Cmd</kbd>+<kbd>Enter</kbd> en una Mac) o el botón de enviar. En Roleplay, <kbd>Enter</kbd> inicia una línea nueva.

## El escenario: fondo, sprites y HUD

- **Background** (Fondo): una imagen de escena completa detrás de tus mensajes que hace una transición suave cuando cambia. El agente **Background** puede elegir uno en cada turno, o puedes fijar uno por chat. Consulta [Fondos que siguen la historia](backgrounds.md).
- **Sprites**: las imágenes de los personajes en el escenario. Puede aparecer cualquier personaje con sprites activados. Un personaje necesita una biblioteca de sprites en su tarjeta, o su ranura queda vacía. Consulta [Sprites de personaje](../characters/sprites.md).
- **HUD**: tus trackers (fecha, hora, clima, ubicación, quién está presente, inventario, misiones, estadísticas). Actívalos en **Ajustes del chat → Agentes**. Consulta [HUD y trackers de Roleplay](hud-and-trackers.md).

### Controles de visualización de sprites

Abre **Ajustes del chat** (arriba a la derecha), ve a **Agentes** y busca la tarjeta **Expression Engine**. Este es el agente que elige las expresiones de los sprites. Estos controles aparecen cuando al menos un personaje tiene los sprites activados.

| Control | Qué hace |
| --- | --- |
| **Fuente de los sprites** | Elige **Expressions**, **Full-body** o ambos. Uno debe quedar activado. |
| **Tamaño de la expresión**, **Tamaño de cuerpo entero** | Fijan el tamaño de cada tipo de sprite. |
| **Opacidad de la expresión**, **Opacidad de cuerpo entero** | Fijan la transparencia de cada tipo. |
| **Lado predeterminado** | **Left** o **Right**: el lado en el que empiezan los sprites nuevos. |
| **Avatares de expresión** | Cuando está activado, los avatares de los mensajes usan el sprite de expresión actual del personaje. |

Los cuatro controles deslizantes de tamaño y opacidad se guardan solo en este navegador. No se sincronizan con otros dispositivos.

Para mover los sprites a mano:

1. Haz clic en **Arrange** (Organizar), el botón de la escena. Se convierte en **Done** (Listo).
2. Arrastra un sprite y luego haz clic en la pequeña marca de verificación sobre él para confirmar.
3. Haz clic en **Done** para terminar. **Reset** (Restablecer) borra todas las colocaciones personalizadas.

Para fijar una expresión escribiendo, envía `/emote happy` para la escena, o `/emote "Aria" angry` para un personaje. Envía `/emote` solo para ver la lista de expresiones de cada personaje.

Si no funcionó: los sprites necesitan una biblioteca de sprites subida en el personaje. Sin ella, el agente de expresiones se ejecuta pero no tiene nada que mostrar.

## Las herramientas del chat

Las herramientas del chat (búsqueda, ramas, resumen, contexto activo, actividad de los agentes, notas del autor, galería) son secciones de **Ajustes del chat**. Ábrelo con el botón **Ajustes del chat** de arriba a la derecha (en un teléfono, el icono de controles deslizantes). Consulta [Ajustes del chat](../chats/chat-settings.md) para saber qué hace cada una, y [Abrir una sección en su propia ventana](../chats/chat-settings.md#popping-a-section-out-into-its-own-window).

### Author's Notes

**Author's Notes** (Notas del autor) es una nota que la IA lee en cada respuesta o cada pocas respuestas. Úsala para un recordatorio permanente, como una regla de tono o un dato oculto.

1. Abre **Ajustes del chat** y abre **Notas del autor**. En un teléfono o una tableta en posición vertical, está en **Escritura**, dentro de **Todos los ajustes**. En una computadora, está después de **Galería**.
2. Escribe tu nota, por ejemplo: "Mantén el tono oscuro y lleno de suspenso."
3. Deja **Profundidad de inyección** como está si tienes dudas. Fija dónde se coloca la nota en el chat: 0 es después del mensaje más reciente, y 4 es cuatro mensajes antes del final.

Hay otros dos ajustes junto a **Profundidad de inyección**:

| Ajuste | Qué hace |
| --- | --- |
| **Cada N mensajes** | Con qué frecuencia se envía la nota. 1 (el valor predeterminado) la envía con cada respuesta y 0 la desactiva. Con 3, se envía cuando el número de tus mensajes en el chat es múltiplo de 3, como en SillyTavern. |
| **Rol** | En nombre de quién habla la nota. **Sistema** (el valor predeterminado) la envía como una instrucción a su profundidad. Con **Posprocesamiento de mensajes** en **Merge same-role messages** (Aplicar, el valor predeterminado en los ajustes de generación del modelo y del preset), esa instrucción se introduce dentro del mensaje tras el que se coloca, tuyo o del personaje, así que Ver el prompt la muestra dentro de un mensaje de **Tú** o del personaje. Es intencional; **Mantener mensajes separados** la envía como un mensaje propio en su lugar. **Usuario** o **Asistente** la añade al final de tu mensaje o del mensaje del personaje a esa profundidad, en lugar de enviar un mensaje aparte, porque la mayoría de los modelos esperan un único mensaje de sistema al principio y que tus turnos se alternen con los de la IA. Si el mensaje a esa profundidad tiene el otro rol, la nota se añade al mensaje anterior más cercano con el rol elegido. |

**Ver el prompt** muestra en qué mensaje se insertó la nota. Consulta [Ver el prompt](../chats/peek-prompt.md).

También puedes establecer la nota desde el cuadro de mensaje: escribe `/note` y el texto. Consulta [Comandos slash](../chats/slash-commands.md).

Para una nota más larga, arrastra la esquina inferior del cuadro en una computadora. Author's Notes funciona igual en Game Mode y en el modo Conversation.

## Agent activity

**Agent activity** muestra qué hicieron los agentes del chat. Aparece cuando el chat usa agentes o Advanced Memory. La encuentras como sección propia justo debajo de **Agents** en **Ajustes del chat**, al final del Tracker Panel y, en una computadora, al final de la ventana Trackers.

- Pestaña **Activity**: las salidas que guardaron los agentes, llamadas globos de pensamiento. Descarta una o usa **Clear all** (Borrar todo). Las salidas de agentes personalizados también aparecen aquí.
- Mientras los agentes trabajan, su icono se convierte en un indicador de carga. Si un agente falla, aparece un punto en el icono hasta que lo abras.
- Los agentes fallidos aparecen en una lista con un botón para reintentar. También puedes detener agentes en ejecución, volver a ejecutar los trackers y usar **Clear Trackers**.
- Pestaña **Injections**: solo aparece cuando **Debug mode** (Modo de depuración) está activado (**Settings → Advanced → Troubleshooting**, Configuración → Avanzado → Solución de problemas). Lista los fragmentos de prompt que los agentes tipo escritor guardaron antes de la última respuesta. Estos agentes incluyen **Prose Guardian**, que reescribe las respuestas para que coincidan con tus reglas de estilo, y el **Narrative Director**, que dirige la trama. Puedes ver, editar y volver a ejecutar un fragmento. Una edición cambia solo lo que se usa cuando regeneras esa misma respuesta, así la regeneración sigue siendo repetible. No cambia la respuesta que está en pantalla.

Para todos los agentes, consulta [Agentes: ayudantes de IA para tus chats](../agents/agents-overview.md). Para el agente que dirige la historia, consulta [Narrative Director y Secret Plot](narrative-director.md).

## Combate y escenas

- Roleplay tiene una capa de combate ligera. Añade el agente Combat y luego haz clic en **Encounter** (Encuentro) encima del cuadro de chat. Consulta [Encuentros de combate (Roleplay)](combat-encounters.md).
- Una escena es una rama lateral para un flashback o una ubicación secundaria. Consulta [Escenas: ramificar un roleplay](scenes.md).
- Para dirigir la trama, consulta [Narrative Director y Secret Plot](narrative-director.md).
- Para jugar con reglas de mesa, con pruebas de dados y fichas de personaje, consulta [Roleplay: jugar con un conjunto de reglas](rulesets.md).

## Elegir modelos

Tu conexión de chat escribe la prosa del personaje. Un modelo más potente mantiene estable la voz de un personaje en escenas largas. Tus conexiones de agentes ejecutan pequeñas tareas estructuradas, como leer el estado o elegir una expresión, y los modelos pequeños pueden equivocarse en ellas. Mucha gente ejecuta el chat en un modelo potente y los agentes en uno rápido y barato. Si los valores del HUD o los sprites siguen saliendo mal, mueve los agentes a un modelo más potente. Para los ajustes del muestreador, consulta [Parámetros de generación](../prompts/generation-parameters.md).

## Comandos

Estas son funciones opcionales. Los comandos son acciones que un personaje puede hacer por su cuenta, escritas dentro de su respuesta como un texto corto entre corchetes, como `[illustrate: ...]`. Marinara lee el texto entre corchetes, hace la acción y lo oculta del mensaje.

### Activar un comando

1. Abre **Ajustes del chat → Agentes** y despliega **Commands** (Comandos).
2. Activa el interruptor **Commands** de la parte superior. Todos los comandos de dentro empiezan desactivados.
3. Activa los comandos que quieras. Un comando atenuado muestra lo que todavía necesita.

- **Illustrations** (Ilustraciones), **Video clips** (Clips de video): añade el agente Illustrator a este chat.
- **Combat** (Combate): añade el agente Combat a este chat.
- **Soundtrack** (Banda sonora): añade el agente Music DJ y activa los agentes.
- **Whisper** (Susurro): usa un chat con un solo personaje, o un chat grupal con generación **Individual**.
- **Señales de sonido**: no necesitas nada más para reproducir sonidos de Game Assets. Para generar sonidos nuevos, elige una conexión de Music & Sound Effects con los efectos de sonido activados.
- **Gallery Pictures** (Imágenes de la galería): imágenes con una descripción en la Gallery de cada personaje. Se ofrecen hasta 20 de las más recientes, sin emojis ni stickers. Consulta [Describir imágenes](../characters/galleries.md#describe-pictures).
- **Documents** (Documentos), **HTML Artifacts** (Artefactos HTML), **Personal Notes** (Notas personales), **Reminders** (Recordatorios), **Rolls** (Tiradas), **Direct Messages** (Mensajes directos), **Interruptions** (Interrupciones): no necesitan nada más.

**Rolls**, **Combat**, **Documents** y **Whisper** también preguntan quién puede usarlos: **All** (Todos) los personajes, o solo el **Narrator** (Narrador). El narrador es el personaje que eliges en **Narrator character** (Personaje narrador). Puede usar los comandos solo para el narrador y leer las notas, los recordatorios y los susurros de todos.

Si no funcionó: a un comando atenuado le falta su agente o su tipo de chat. Lee la línea que hay debajo de su interruptor.

### Ilustraciones

Antes de empezar: añade el agente Illustrator al chat y activa **Illustrations**.

Ahora un personaje puede pedir una imagen con `[illustrate: subject="..." characters="..."]`. La imagen usa los ajustes de Illustrator del chat y aparece debajo del mensaje.

Activa **Render in-line** (Mostrar en línea) para mostrar cada imagen dentro del mensaje, donde el personaje escribió el comando. Selecciona una imagen para ver su prompt, o usa la **X** para quitarla. El ajuste se aplica solo a las imágenes nuevas. Las imágenes que el agente Illustrator crea por su cuenta y el diseño de novela visual no cambian.

También puedes crear una ilustración tú con `/illustrate`. En Roleplay necesita el agente Illustrator.

### Señales de sonido

Activa **Señales de sonido** para permitir que un personaje reproduzca un sonido corto con `[sound: description="..."]`. Marinara busca primero un efecto de sonido que coincida en [Game Assets](../game/game-assets.md): los sonidos iniciales, los que has subido y los generados antes. Lo encuentra igual que Game Mode, por las palabras de los nombres de carpetas y archivos, y por significado cuando está activado [Buscar recursos por significado](../game/game-assets.md#match-assets-by-meaning).

**Fuente de sonido** establece qué ocurre cuando nada coincide:

| Opción | Cuando ningún efecto de sonido coincide |
| --- | --- |
| **Biblioteca, luego generar** (predeterminada) | Marinara genera un sonido nuevo con la **Conexión de efectos de sonido** y lo guarda en Game Assets, donde las siguientes indicaciones pueden encontrarlo. |
| **Solo biblioteca** | No se reproduce ningún sonido. Marinara no genera nada, así que no necesitas ninguna conexión. |

Si no funcionó: con **Solo biblioteca**, sube un sonido cuyo nombre de archivo indique qué es, o activa **Buscar recursos por significado**.

### Artefactos bajo demanda

Activa **HTML Artifacts** para que el narrador pueda crear un objeto dentro del mundo, como una página de un libro de hechizos, un letrero, un boceto en una carta o la lectura de una terminal. El comando es `[html: prompt="..."]`. No necesita ningún agente. También puedes pedir uno tú con `/html <what you want>`.

El artefacto aparece donde el narrador colocó el comando, después de que termine la respuesta. En el diseño de novela visual solo ves un marcador. Una respuesta puede crear como máximo 3 artefactos, y cada uno es una solicitud aparte al modelo. La solicitud usa la conexión del agente **Immersive HTML** si tiene una; si no, tu conexión predeterminada de agentes, y si no, la conexión del chat. El ajuste **Parallel requests** (Solicitudes en paralelo) de esa conexión (en el editor de la conexión) fija cuántas se ejecutan a la vez. Para una página sencilla con estilo, los tipos integrados de **Documents** son gratuitos e instantáneos.

El narrador no ve el HTML del artefacto. En los turnos posteriores ve una versión breve en texto plano: el texto legible del artefacto y una línea sobre su aspecto. Abre el marcador "used html command" debajo del mensaje para leer o editar ese texto, o para borrar el artefacto, lo que también lo quita de la memoria del narrador. Si una ejecución falla, el marcador indica el motivo.

### Susurros y secretos

Activa **Whisper** para apartes privados, secretos y visiones dentro de una respuesta. El comando es `[whisper: character="name" text="the secret"]`. Nombra exactamente un personaje del chat, o tu persona. Solo ese personaje, el narrador y quien lo envía reciben el texto en sus prompts. Quien lo envía es el personaje que susurró, o tu persona cuando usas Impersonate. Un nombre desconocido o ambiguo se ignora, así que el secreto no se filtra.

- **Reveal a secret** (Revelar un secreto) muestra un susurro en tu pantalla. Solo cambia lo que ves tú, no lo que saben los personajes. Los susurros dirigidos a tu persona son visibles de inmediato.
- **Edit whisper** (Editar susurro) te permite cambiar el texto y luego elegir **Save** (Guardar). Para quitar un susurro, borra su texto y elige **Save**. **Cancel** (Cancelar) lo deja como estaba.
- Puedes escribir un susurro en tu propio mensaje para susurrarle a un personaje. El mismo texto entre corchetes funciona cuando editas el mensaje de un personaje o del narrador. El texto puede ocupar varias líneas, como `text="I love you."`.
- Un mensaje que solo contiene un susurro queda oculto para los personajes a los que no llega.
- Si usas **Hide from AI** (Ocultar a la IA) en un mensaje para algunos personajes, el destinatario del susurro sigue recibiendo el susurro, pero nada del resto del mensaje.

Los agentes también pueden leer los susurros:

- Estos agentes los leen: Echo Chamber, los trackers, Lorebook Keeper y Long-Term Memory. En los chats grupales, el orden de respuesta **Smart** también los lee, así que un susurro puede hacer que ese personaje responda a continuación.
- Cada susurro se marca como privado e indica su destinatario. Lo que un agente escribe a partir de él, como una entrada de lorebook o una nota de un tracker, aun así puede llegar a otros personajes.
- En una sala multijugador alojada, los agentes y el orden de respuesta **Smart** no reciben susurros.
- Relationship Tracker y Memory Nag leen el chat por su cuenta y todavía no ven los susurros.

### Notas en un grupo Merged

Con la generación **Merged (Narrator)**, una sola respuesta da voz a todos los personajes, así que el narrador conserva todas las notas y los recordatorios:

- Una nota que no nombra a ningún personaje pertenece al narrador, para los hilos de la historia que quiere recordar. Si elegiste un **Narrator character**, la nota pertenece a ese personaje.
- El narrador también puede conservar una nota para un personaje, como sus secretos o planes. El modelo la ve marcada como conocida solo por ese personaje.
- Cambia el grupo a generación **Individual** y cada nota permanece con su dueño. Cada personaje vuelve a recibir solo sus propias notas, y el personaje narrador sigue leyéndolas todas.

### Tus notas privadas

Activa **Personal Notes** y luego escribe `[notes: content="your private note"]` en tu propio mensaje. Solo el narrador recibe estas notas, no los demás personajes ni los agentes compartidos. Usa los detalles de comandos del mensaje para editar o eliminar una. Si un personaje se desactiva o se elimina del grupo, el narrador deja de recibir las notas de ese personaje. Volver a activar el personaje las restaura.

También puedes guardar una nota en un solo mensaje:

1. Haz clic en **⋯** (**Más acciones**) en el mensaje y elige **Marcar, fijar o añadir una nota**. En un teléfono o tableta, mantén pulsado el mensaje.
2. Escribe una **Private note** (Nota privada). De forma predeterminada sigue siendo privada y no se envía al modelo.
3. Para compartirla con el modelo, activa **El narrador ve la nota**. En un grupo, elige el personaje en la lista de debajo. Solo ese personaje recibe la nota, junto a ese mensaje. Para compartirla necesitas un chat con un solo personaje o la generación grupal **Individual**.

**Remove note** (Eliminar nota) también deja de compartirla.

### Clips de video

Antes de empezar: añade el agente Illustrator al chat y elige una conexión de video en **Videos de escena** de Illustrator.

Activa **Video clips** para que los personajes puedan pedir un clip corto de un momento clave con `[video: subject="the moment" motion="what moves and how the camera moves" characters="names"]`. Al modelo se le indica que lo prefiera a `[illustrate]` cuando el momento trata sobre movimiento. El clip empieza desde la imagen que fija **First frame** (Primer fotograma) de Illustrator (una imagen nueva de Illustrator, el avatar o el sprite del personaje, o ninguna). Se reproduce en la respuesta cuando está listo. Solo se ofrece un clip mientras **Video Run Interval** (Intervalo de generación de videos) lo permite, y cuenta para **Videos per reply** (Videos por respuesta).

### Interrupciones de personajes

Activa **Interruptions** para que un personaje pueda cortar el último mensaje cuando encaje una interrupción. El comando es `[interrupt: part="a verbatim phrase of at least three words"]`. Marinara busca esa frase en el mensaje inmediatamente anterior a la respuesta, conserva el texto hasta esa frase y lo termina con una raya. El diálogo conserva su comilla de cierre. Si la frase no aparece o coincide dos veces, el mensaje queda como está.

Para recuperar el original, abre la información de comandos de la respuesta y elige **Restore original message** (Restaurar el mensaje original). Regenerar primero restaura el original completo, para que la nueva respuesta pueda elegir de nuevo. Elegir un swipe (respuesta alternativa) existente aplica la interrupción de ese swipe, salvo que la hayas restaurado. Se conservan tus ediciones manuales posteriores.

## Echo Chamber

**Echo Chamber** es un agente opcional que añade un público en vivo que reacciona a tu escena, como un chat de streaming que publica una nueva reacción según un temporizador. Actívalo en **Ajustes del chat → Agentes**, en la tarjeta **Echo Chamber**.

- En una computadora, arrastra su barra de título para moverlo y un borde para cambiar su tamaño. Fíjalo para mantenerlo abierto. **X** lo cierra y lo reduce a un botón que puedes mover.
- En un teléfono, empieza como una ventana compacta sobre los mensajes. Arrastra su barra de título para moverlo, o un borde o una esquina para cambiar su tamaño. Fijarlo lo mantiene abierto cuando tocas en otro lugar, y bloquearlo evita movimientos accidentales.
- Sigue tu **Chat widget style** (Estilo de widgets del chat) de **Configuración → Apariencia → Chat Buttons & Windows**. Cada chat recuerda su distribución.

## Opciones CYOA

CYOA significa Choose Your Own Adventure (Elige tu propia aventura). El agente CYOA Choices está desactivado de forma predeterminada y solo funciona en Roleplay. Cuando está activado, añade botones de opción en los que puedes hacer clic después de una respuesta, y al hacer clic en uno se envía como tu siguiente mensaje. Haz clic en **Volver a generar** para obtener un nuevo conjunto de opciones, o en **Guiado** para escribir qué debe hacer el nuevo conjunto. Para combinar opciones o editar una antes, activa **Add CYOA choices to the message box instead of sending them** (Añadir las opciones CYOA al cuadro de mensaje en lugar de enviarlas) en **Configuración → Chateando → Cuadro de mensaje**. Entonces, al hacer clic en una opción, su texto se añade a tu cuadro de mensaje.

## Solución de problemas

| Síntoma | Solución |
| --- | --- |
| Un valor del HUD es incorrecto. | Edítalo a mano y bloquéalo para que la siguiente ejecución no lo toque. Consulta [HUD y trackers de Roleplay](hud-and-trackers.md). Si los valores siguen desviándose, usa un modelo de agentes más potente. |
| Los sprites no cambian. | Comprueba que el personaje tiene una biblioteca de sprites. También puedes usar `/emote`. |
| El fondo nunca cambia. | El agente **Background** elige de tu biblioteca, así que añade más fondos. Consulta [Fondos que siguen la historia](backgrounds.md). |
| Una respuesta regenerada mantiene la dirección incorrecta. | Activa **Debug mode**, abre **Agent activity → Injections** y luego edita o vuelve a ejecutar el fragmento guardado antes de regenerar. |

Para más ayuda, consulta [Solución de problemas de Marinara Engine](../TROUBLESHOOTING.md).

## Guías relacionadas

- [Fondos que siguen la historia](backgrounds.md)
- [HUD y trackers de Roleplay](hud-and-trackers.md)
- [Encuentros de combate (Roleplay)](combat-encounters.md)
- [Narrative Director y Secret Plot](narrative-director.md)
- [Roleplay: jugar con un conjunto de reglas](rulesets.md)
- [Escenas: ramificar un roleplay](scenes.md)
- [Sprites de personaje](../characters/sprites.md)
- [Conectar una Conversation a un Roleplay o Game](../chats/connected-chats.md)
- [Macros](../prompts/macros.md)
