# HUD y trackers de Roleplay

El HUD (heads-up display) muestra detalles de la historia en vivo en un chat de Roleplay: la hora, el clima, quién está presente, tus estadísticas, tus objetos y tus misiones. Puedes corregir cualquier valor a mano, bloquear un valor para que la IA deje de cambiarlo y volver a ejecutar un tracker cuando quieras.

Los valores vienen de los agentes tracker. Un agente es un ayudante que se ejecuta junto a las respuestas. Un agente tracker vigila la historia y actualiza una parte del HUD después de cada mensaje. Un widget aparece solo cuando está activado para el chat su agente, o un [agente personalizado](../agents/custom-agents.md) que actualiza el mismo tracker.

## Activar el HUD

Los agentes tracker se descargan, así que una instalación nueva todavía no tiene ninguno.

La forma más rápida es **Añadir un HUD básico**. Está en el panel de trackers vacío y en **Ajustes del chat → Agentes**, debajo de **Activar agentes**. Activa **World State** y **Character Tracker** para el chat: el lugar, la hora, el clima y quién está presente. Si todavía no están instalados, Marinara pregunta antes de descargarlos. El HUD se completa después de la siguiente respuesta.

Para elegir los agentes tú mismo:

1. Consigue los agentes una sola vez: abre **Biblioteca → Agentes**, busca **World State** (y los que quieras de **Persona Stats**, **Character Tracker** o **Quest Tracker**) e instálalo. En Ajustes del chat, el botón **Explorar agentes** bajo **Agentes** abre el mismo lugar.
2. Abre **Ajustes del chat** (arriba a la derecha).
3. Ve a **Agentes** y activa **Activar agentes**. En la vista **Acceso rápido**, el interruptor **Agentes** hace lo mismo.
4. Añade los agentes desde las listas que hay debajo del interruptor. Para un HUD básico, añade primero **World State**.
5. Envía un mensaje.

Después de la respuesta, aparece el tracker: en el **Panel de trackers** o en la ventana **Trackers** (consulta más abajo). La tabla de widgets indica qué agente alimenta cada widget.

Para encontrar los interruptores más adelante, escribe "tracker" en **Buscar un ajuste** en la parte superior de Ajustes del chat, o pulsa **Ctrl+K** (**⌘K** en una Mac) en cualquier lugar.

Si no funcionó: sin agentes tracker activados, el panel de trackers dice "Aún no hay trackers en este chat." Su botón **Configurar trackers** abre **Ajustes del chat** en **Agentes**. Comprueba que **Activar agentes** está activado y que hay al menos un agente tracker añadido.

## Dónde aparece el HUD

El interruptor **Panel de trackers** decide dónde se muestran los trackers. Está en tres lugares de **Ajustes del chat**, y los tres son el mismo interruptor:

- el botón del dado en la barra de título de Ajustes del chat (acoplada o flotante),
- el interruptor **Panel de trackers** en la vista **Acceso rápido**, junto a **Agentes** y **Traducir**,
- la fila **Panel de trackers** en la parte superior de **Agentes → Control de trackers**.

En un teléfono o una tableta en vertical, una franja de escena delgada bajo la barra superior muestra dónde y cuándo transcurre la escena y quién está presente, esté activado o desactivado el panel de trackers. Tócala para abrir el panel desplegable de trackers. Este cubre el chat como un cuadro de diálogo: arrastra su tirador hacia arriba para ocupar toda la pantalla y toca fuera, pulsa **Esc** o toca **X** para cerrarlo.

En una computadora (y en un iPad en horizontal):

- Con el panel de trackers activado, es un panel lateral junto a tus mensajes. Consulta [El panel de trackers](#the-tracker-panel).
- Con el panel de trackers desactivado, los trackers están en la ventana móvil **Trackers**. Consulta [La ventana Trackers](#the-trackers-window).

En el diseño clásico en un teléfono, los trackers son en cambio los botones **World State** y **Jugador y tracker**, que puedes mover. Toca uno para abrir su panel y **X** para cerrarlo. Cuando World State tiene detalles, su botón muestra un pequeño banner con la ubicación, el día, la hora, el clima y la temperatura. Arrastra los botones a cualquier lugar. Tu chat recuerda dónde los pusiste. Siguen tu **Estilo de widgets del chat** de **Configuración → Apariencia → Botones y ventanas del chat**.

Un valor que ningún tracker ha completado todavía muestra **Aún sin configurar**. Haz clic en él para escribir uno tú mismo.

<a id="the-hud-widgets"></a>

## Los widgets del HUD

| Widget | Necesita este agente | Muestra |
| --- | --- | --- |
| **World State** | World State | Ubicación, fecha, hora, clima, temperatura y tus campos personalizados del mundo |
| **Persona Stats** | Persona Stats | Las barras de estado de tu persona y una línea de estado, además de reservas de RPG, un atuendo y campos personalizados cuando están activados |
| **Personajes presentes** | Character Tracker | Quién está en la escena, con ánimo, aspecto y campos personalizados |
| **Inventory** | Persona Stats | Los objetos que llevas, con cantidades |
| **Inventory Tracker** | Inventory Tracker | Listas separadas para monedas, equipo puesto y objetos que llevas |
| **Misiones activas** | Quest Tracker | Tu objetivo actual |
| **Custom Tracker** | Custom Tracker | Tus propios campos con nombre, como contadores o moneda |

El widget **Inventario** ordena las entradas en tres grupos, **Monedas**, **Equipado** e **Inventario**, y nunca muestra dos veces el equipo puesto.

Cada entrada aparece como una pequeña etiqueta redondeada. Una cantidad, como `×4`, solo se muestra cuando es mayor que uno. Para cambiar la cantidad de una entrada que solo tiene uno, activa el modo de añadir o el modo de bloqueo: ambos muestran el control de cantidad en todas las entradas. El modo de añadir es **Añadir**, dentro de **Editar trackers**, detrás del icono de controles deslizantes de la cabecera del panel de trackers, o **Editar trackers** (el lápiz) en el inventario de la ventana Trackers. El [modo de bloqueo](#lock-mode) se explica más abajo.

Un [agente personalizado](../agents/custom-agents.md#what-a-tracker-agent-may-return) puede mostrar un widget sin el agente de la tabla. Su **Tipo de resultado** decide cuál. **Estado de la partida** muestra **World State**. **Estadísticas de la persona**, **Tracker de personajes**, **Inventory Tracker** y **Tracker personalizado** muestran el widget del agente con ese mismo nombre.

Una sección contraída de la ventana Trackers muestra una pequeña vista previa: **Inventario** muestra el número de entradas y **Personalizado** muestra sus campos de uno en uno.

## Editar un valor de un tracker

Todos los campos son editables, así que puedes corregir un valor en el que la IA se equivocó. Tu edición se guarda al instante. La siguiente respuesta parte de tu valor corregido, también cuando regeneras la respuesta que corregiste o generas un swipe (respuesta alternativa) de ella.

1. Abre el tracker: toca su botón en un teléfono, o abre su sección en el panel de trackers o en la ventana Trackers en una computadora.
2. Haz clic en el valor y escribe el nuevo. En un teléfono, toca dos veces el valor en **Jugador y tracker**.
3. Para un texto largo, haz clic en **Expand editor** (Ampliar editor; las dos flechas sobre el campo) y escribe en un editor grande. En un teléfono ocupa toda la pantalla. Ciérralo para guardar.

**Expand editor** aparece mientras editas un texto como **Look**, **Outfit**, **Thinks**, un valor del mundo, un campo personalizado o una misión. Si el campo tiene una sola línea, un texto con saltos de línea se abre de inmediato en el editor grande. Si una respuesta cambia el campo mientras el editor está abierto, al cerrarlo se conserva el texto que escribiste, o el de la respuesta si no escribiste nada. Cuando una respuesta reformula o quita el objetivo de misión que estás editando, el editor se cierra sin guardar. Un tracker sacado a su propia ventana del navegador no tiene **Expand editor**.

- **World State**: **Ubicación**, **Fecha**, **Hora**, **Clima**, **Temperatura** y los campos personalizados del mundo. Para elegir la fecha en un calendario, haz clic en el icono de calendario que tiene al lado, elige un día y haz clic en **Fijar la fecha**. Marinara la guarda en inglés con el día de la semana, como "Wednesday, October 14, 2026".
- **Persona Stats**. Una línea de **Status** y barras con nombre, valor actual y máximo. Añade o quita barras. Una barra con [rangos en la tarjeta de la persona](../characters/colors-and-stats.md#say-what-a-status-bar-means) también muestra el nombre de su rango actual. Una barra con un mínimo propio muestra los dos extremos, y su valor se queda entre ellos. Si activas los interruptores correspondientes en **Persona fields** (Campos de la persona) del agente, también muestra una línea de **Outfit**, tus campos personalizados y tus reservas de RPG, como HP y MP, debajo de las barras. Edítalos y bloquéalos igual que las barras. Las reservas vienen de la persona y los nombres de los campos, de los ajustes del agente.
- **Personajes presentes**: añade o quita personajes. Edita el emoji, el nombre, el **Estado de ánimo**, el **Aspecto**, el **Atuendo**, el campo **Piensa** (pensamientos privados) y los campos personalizados de cada uno. Puedes subir un avatar para cada uno. En el panel de trackers y la ventana Trackers, el botón de destellos activa o desactiva los avatares automáticos.
- **Inventario**: añade o quita entradas en **Monedas**, **Equipado** e **Inventario**. Edita los nombres y las cantidades. Para mover un objeto a otro grupo, quítalo y añádelo allí.
- **Misiones activas**: añade o quita misiones. Cada misión tiene objetivos con casillas.
- **Personalizado**: añade, quita o edita campos de nombre y valor.

Para corregir muchos valores a la vez, usa el [editor de estado](#the-state-editor).

<a id="lock-mode"></a>

## Modo de bloqueo

Los agentes tracker sobrescriben los valores del HUD después de cada turno. El modo de bloqueo te permite proteger un valor. La siguiente ejecución automática no cambia un campo bloqueado. Usa el modo de bloqueo cuando la IA sigue cambiando un valor por algo incorrecto.

1. Abre el tracker.
2. Haz clic en el interruptor de bloqueo cerca de la parte superior del tracker (tooltip **Entrar en el modo de bloqueo**). En el panel de trackers, está detrás del icono de controles deslizantes del encabezado. Aparece un pequeño botón de bloqueo junto a cada valor editable.
3. Haz clic en el botón de bloqueo junto al valor (tooltip **Lock field**). Los campos bloqueados quedan marcados.

Para desbloquear, haz clic en el mismo botón otra vez (**Unlock field**). Para salir del modo de bloqueo, haz clic otra vez en el interruptor superior (**Exit lock mode**). El modo de bloqueo se comparte en todo el HUD, así que activarlo en un tracker muestra los botones de bloqueo en todas partes.

En un teléfono o una tableta en vertical no hay un interruptor de bloqueo en el tracker. Toca la franja de escena para abrir el panel desplegable de trackers, toca **Editar trackers** (el lápiz) y luego **Bloquear** en la barra de herramientas (**Ocultar**, **Bloquear**, **Añadir**, **Eliminar**). Toca el candado de un valor para bloquearlo y toca **Listo** al terminar. El panel de trackers en una computadora tiene la misma ruta **Editar trackers** → **Bloquear**.

Los bloqueos también se aplican a los [agentes personalizados](../agents/custom-agents.md#what-a-tracker-agent-may-return) que editan trackers.

Es posible que el tracker ya tenga a alguien como personaje secundario. Si después añades al chat una tarjeta de personaje para esa persona, la siguiente ejecución del tracker vincula su entrada con esa tarjeta y conserva los bloqueos y los campos ocultos de la entrada. La tarjeta conserva su propio retrato. Si la tarjeta incluye un nombre abreviado en **Other names** (Otros nombres), el tracker lo vincula con la tarjeta y sigue mostrando el nombre que usa la historia.

## Volver a ejecutar un tracker

Para actualizar un tracker ahora en lugar de esperar al siguiente mensaje, haz clic en el botón de flecha circular que tiene dentro. Vuelve a ejecutar solo ese tracker para el último turno. El tooltip (texto de ayuda) nombra el tracker, por ejemplo **Re-run world state tracker only**. Un tracker que solo actualiza un agente personalizado no tiene ese botón.

Para que un tracker se ejecute solo cuando lo pidas, abre **Ajustes del chat → Agentes → Control de trackers** y activa el tracker en **Individual tracker schedule**. Un tracker manual no se ejecuta después de cada respuesta.

Mientras haya al menos un tracker manual, aparece un botón de refresco: en la parte superior del chat en un teléfono, y junto al título de la ventana Trackers en una computadora. Haz clic en él para ejecutar los trackers manuales en el turno actual.

**Actividad de los agentes** es el lugar para volver a ejecutar todos los trackers, reintentar agentes fallidos y usar **Borrar trackers**. Consulta [Agent activity](getting-started.md#agent-activity).

> **Advertencia:** **Borrar trackers** borra todo el estado del mundo registrado del chat y no se puede deshacer.

## Completar los trackers con mensajes anteriores

Los trackers solo leen los mensajes más recientes. Si activas uno en un chat largo, o si añades una barra o un campo personalizado, usa **Completar trackers** para que lea los mensajes que le faltan.

Antes de empezar: activa los trackers en este chat. Esta función envía muchas solicitudes al modelo, así que mira primero la cantidad que muestra la ventana.

1. Abre [Agent activity](getting-started.md#agent-activity) y haz clic en **Completar trackers**, debajo de **Volver a ejecutar trackers**.
2. En **Trackers**, desmarca la casilla de cada tracker que no deba ejecutarse.
3. En **Messages** (Mensajes), elige **Whole chat** (Todo el chat), o **Last messages** (Últimos mensajes) y una cantidad. Todo el chat empieza en el mensaje que marcaste con **Mark as new start** (Marcar como nuevo inicio), si hay uno. Los mensajes ocultos a la IA quedan fuera.
4. Ajusta **Messages per step** (Mensajes por paso). Los trackers leen esa cantidad de mensajes a la vez, del más antiguo al más reciente.
5. Revisa la línea de abajo, por ejemplo "12 steps, about 12 requests." (12 pasos, unas 12 solicitudes), y haz clic en **Empezar**.

La ventana muestra qué mensajes leen los trackers. Puedes cerrarla y seguir leyendo el chat, pero no puedes enviar un mensaje hasta que termine. Para volver a verla, haz clic en **Mostrar el progreso** en Agent activity. Al terminar, un mensaje lo indica y los trackers muestran los valores nuevos, guardados en la respuesta más reciente.

- **Keep values that are already filled in** (Conservar los valores ya completados; activado de forma predeterminada): completa solo lo que está vacío o sigue en su valor inicial. Desactívalo para reemplazar los valores que tienes ahora. Los [campos bloqueados](#lock-mode) conservan su valor en ambos casos.
- **Messages per step**: de 5 a 100, 20 de forma predeterminada. Con menos mensajes por paso se captan más detalles y caben en modelos con una ventana de contexto pequeña (la cantidad de texto que un modelo puede leer a la vez). Con más mensajes por paso se hacen menos solicitudes.

Nada se guarda antes del final. Si haces clic en **Stop** (Detener), cierras Marinara o un paso falla dos veces, los trackers quedan como estaban.

Si no funcionó: el error indica los mensajes que los trackers no pudieron leer. Empieza de nuevo con menos **Messages per step**, o usa un modelo con una ventana de contexto más grande para los agentes de tracker.

<a id="the-trackers-window"></a>

## La ventana Trackers

En una computadora, los trackers usan la ventana **Trackers** cuando el panel de trackers está desactivado. Cuando tus mensajes conservan al menos 560 píxeles junto a ella, se abre acoplada en una columna a la izquierda de tus mensajes, sin cubrir nada (también en un iPad en horizontal). Consulta [Acoplar ventanas junto al chat](../chats/chat-settings.md#docking-windows-beside-the-chat). Con menos espacio, por ejemplo, con la barra lateral y Ajustes del chat abiertos en una pantalla pequeña, flota: a la izquierda si cabe junto a tus mensajes, o como un pequeño botón **Trackers** arriba a la izquierda del chat. Haz clic en el botón para abrirla. Una vez que la conviertes de nuevo en ventana (**Volver a convertir en ventana**, o arrastrando su pestaña hacia fuera), se abre flotante a partir de entonces, hasta que vuelvas a acoplarla. Un chat con un diseño guardado conserva tu disposición.

Mueve la ventana por su barra de título y cambia su tamaño desde los bordes. Su barra de título tiene **⋯** y **Cerrar**. **⋯** abre un menú con:

- **Fijar la ventana**: la mantiene abierta cuando haces clic en otro lugar. Empieza fijada.
- **Bloquear la ventana**: impide moverla o cambiar su tamaño, y fija su botón en su sitio. El botón sigue abriendo la ventana.
- **Acoplar a la izquierda** y **Acoplar a la derecha**: consulta [Acoplar ventanas junto al chat](../chats/chat-settings.md#docking-windows-beside-the-chat).

**Cerrar** la reduce al botón móvil **Trackers**.

**Reset view** (Restablecer vista) en Chat Settings borra la disposición guardada. Después, Marinara muestra la ventana o el botón, según el espacio disponible.

Cada tracker tiene una sección plegable. Haz clic en su encabezado para contraerla a una vista previa pequeña, y otra vez para abrirla. Marinara recuerda cuáles contrajiste. El encabezado de la sección contiene el nombre del tracker y sus propios botones: volver a ejecutar, bloquear y, para **Personajes presentes** e **Inventory Tracker**, **Editar trackers** (el lápiz). En la ventana propia de un tracker en una computadora o un iPad en horizontal, son filas de su menú **⋯**, cada una con su nombre. **Editar trackers** muestra los botones para añadir y quitar, y en el inventario los campos **Descripción** y **Ubicación** de cada entrada; haz clic en **Listo** para volver a ocultarlos.

Para dar a un tracker su propia ventana, haz clic en el botón para sacarlo junto a su flecha, o arrastra su título fuera de la ventana Trackers. La ventana nueva empieza sin fijar. Fija la ventana para mantenerla abierta. Su menú **⋯** contiene los botones del tracker (incluido el [modo de bloqueo](#lock-mode)), **Abrir en el editor de estado**, **Devolver a Trackers**, las opciones de acoplamiento, **Fijar la ventana** y **Bloquear la ventana**. **X** la reduce a un botón pequeño con el icono del tracker. **World State**, en cambio, se reduce a un banner con la misma ubicación, fecha, hora, clima y temperatura que en un teléfono, para que puedas arrastrarlo a cualquier lugar, como la parte superior central del chat. Pon el puntero sobre un icono del banner para ver su valor. Para devolver el tracker, haz clic en **⋯** y luego en **Devolver a Trackers** o arrástralo sobre la ventana Trackers. La ventana propia de un tracker tiene la misma altura que él y crece o se encoge con él, hasta que cambies el tamaño de la ventana tú mismo. Cuanto más ancha sea la ventana o la columna acoplada de un tracker, más grandes serán su texto y sus iconos. Cada chat recuerda qué trackers sacaste y dónde los pusiste. Cuando todos los trackers están fuera, la ventana Trackers lo indica.

<a id="the-tracker-panel"></a>

## El panel de trackers

El **Panel de trackers** es un panel lateral más grande con los mismos datos. También muestra retratos y pensamientos de los personajes.

1. Abre **Chat settings**.
2. Haz clic en el botón **Panel de trackers** (el dado) de su barra de título, o activa el interruptor **Panel de trackers** en la vista **Acceso rápido**. El dado queda resaltado mientras el panel está activado.
3. Haz clic otra vez para ocultar el panel. En una computadora, los trackers pasan entonces a la ventana Trackers.

En una computadora, el panel se acopla a la izquierda o a la derecha del chat y ocupa el espacio junto a tus mensajes, hasta el ancho que fija **Desktop size**. Su cabecera tiene **Editar trackers** (el lápiz), **Opciones de visualización** (los controles deslizantes) y **Cerrar el panel de trackers** (**X**). Al cerrarlo, el panel se pliega en una pestaña **Panel de trackers** en el mismo borde; haz clic en ella para volver a abrirlo. Cuando la ventana es demasiado estrecha para ambos, por ejemplo con la barra lateral abierta, tus mensajes y el cuadro de mensaje se estrechan un poco. En una ventana muy ancha (a partir de unos 2400 píxeles, como un monitor ultraancho), el panel es una columna de altura completa justo al lado de tus mensajes en lugar de estar en el extremo de la pantalla, y tus mensajes se desplazan para hacerle sitio, de modo que ambos quedan juntos en el centro. En un iPad en horizontal no hay espacio junto a los mensajes, así que el panel se abre sobre el borde del chat con un ancho que permite leerlo. Allí, la franja de escena bajo la barra superior lo abre y cierra en lugar de la pestaña del borde, como en una tableta en vertical, y **X** también lo cierra. En un chat que muestra la ventana Trackers, el primer toque en la franja cambia ese chat al panel. En una computadora, si el panel queda muy estrecho, se convierte en una columna delgada de fichas: el lugar, la hora y el clima de la escena, un retrato de cada personaje con su estado de ánimo y la actividad de los agentes. Haz clic en una ficha para ampliar el panel sobre el chat a la altura de ese tracker; haz clic fuera o pulsa **Esc** para volver a estrecharlo. **Editar trackers** también lo amplía hasta que hagas clic en **Listo**. Mientras editas, aparece un tirador en el borde móvil del panel: arrástralo para ensanchar o estrechar el panel y, al soltarlo, se ajusta a **Compacto**, **Estándar** o **Ampliado** (el mismo **Tamaño en escritorio** de Opciones de visualización). Con el foco en el tirador, las teclas de flecha izquierda y derecha cambian entre los tamaños. Fuera del modo de edición, el borde no tiene tirador, así que no se puede cambiar de tamaño por accidente. En un teléfono o una tableta en vertical, todos los chats de Roleplay con trackers los muestran de la misma forma, independientemente de lo que use la computadora: una franja de escena bajo la barra superior con el lugar, la hora, el clima y las caras de quienes están presentes. Tócala para abrir el panel desplegable de trackers y vuelve a tocarla para cerrarlo. El ajuste Panel de trackers y la elección de panel o ventana del chat solo cambian la vista de la computadora. Mientras el panel u otra pantalla cubre el chat, los botones móviles del chat se ocultan y vuelven a aparecer en los mismos lugares.

### Opciones de visualización

**Opciones de visualización** (los controles deslizantes de la cabecera del panel) incluye:

- **Acoplar**: **Izquierda** o **Derecha** del chat.
- **Tamaño**: **Compacto**, **Estándar** o **Ampliado**.
- **Mostrar estadísticas como**: **Barras** o **Indicadores**.
- **Abrir en su propia ventana** mueve el panel a una ventana del navegador que puedes colocar donde quieras. En esa ventana, la misma fila dice **Volver a acoplar en Marinara**.
- **Editar los datos sin procesar del tracker** abre los trackers del chat en el editor de estado.
- **Ajustes del panel de trackers** abre los ajustes del panel en **Configuración**.
- **Cómo funciona el panel de trackers** muestra una breve explicación.

### Personalizar los campos del tracker

Haz clic en **Editar trackers** (el lápiz) en la cabecera del panel. La cabecera se convierte en una barra de edición con cuatro herramientas y una línea que explica la que elegiste. Haz clic en **Listo** cuando termines.

- **Añadir**: la sección World gana **Add world field**, y cada tarjeta de personaje presente gana **Add custom field**. Los nombres de los campos siguen visibles en el modo normal.
- **Eliminar**: quita campos personalizados del mundo o de los personajes. Quitar un campo también quita sus bloqueos.
- **Bloquear**: los campos personalizados siguen el mismo comportamiento de bloqueo que los integrados.
- **Ocultar**: elige **Estado de ánimo**, **Aspecto**, **Atuendo** o **Pensamientos** en una tarjeta de personaje. Un campo oculto desaparece del panel de trackers y del HUD, se vacía y queda bloqueado para que los agentes no lo rellenen. Elige **Ocultar** otra vez para mostrarlo como un campo vacío. Para que el tracker deje de escribir un campo para todos los personajes en todos los chats, desactívalo en **Campos del personaje** en los ajustes de [Character Tracker](../agents/built-in-agents.md#character-tracker).

Los agentes actualizan los valores de tus campos personalizados. Un agente también puede borrar un campo del mundo o un campo de **Custom Tracker** si lo nombra en `removed` en su respuesta. Para conservar un campo, [bloquéalo](#lock-mode).

<a id="bring-card-changes-into-a-chat"></a>

### Llevar los cambios de una tarjeta a un chat

Un chat guarda sus propias barras y campos personalizados. Si añades uno a una tarjeta, o cambias el máximo o el color de una barra, un chat que ya empezaste se queda como estaba. **Sync from card** (Sincronizar desde la tarjeta) lo pone al día y no envía nada a ningún modelo.

1. Abre **Opciones de visualización** (los controles deslizantes) en el encabezado del panel de trackers o, en un teléfono, en la hoja de trackers.
2. Haz clic en **Sincronizar con la tarjeta**. Un mensaje indica qué se ha añadido o actualizado.

El [editor de estado](#the-state-editor) tiene el mismo botón. Solo aparece cuando el chat tiene activado el agente **Persona Stats** o **Character Tracker**.

- **Barras de la persona**: añade las barras que el chat no tiene y toma de la tarjeta el máximo y el color de las demás. Un valor por encima del nuevo máximo baja hasta él, y uno por debajo del nuevo mínimo sube hasta él. Un valor o un máximo bloqueado se queda como está.
- **Campos personalizados de la persona**: añade los que faltan de la tarjeta y de los ajustes del agente **Persona Stats**.
- **Personajes de la escena**: añade los campos personalizados que tiene su tarjeta y ellos no.

Los valores actuales se conservan, y también las barras y los campos que solo tiene el chat.

### Crear un retrato nuevo

La tarjeta grande de un personaje puede crear un retrato nuevo cuando el Character Tracker tiene una conexión de imágenes. En una tarjeta compacta, haz clic en **Feature character card** (Destacar tarjeta de personaje) para abrir la grande. La ventana Trackers siempre muestra tarjetas grandes. Todos los botones de imagen están en el menú **⋯** de la esquina superior derecha del retrato (pasa el puntero sobre el retrato para verlo; en pantallas táctiles siempre está visible). Elige **Crear un retrato nuevo a partir del aspecto**, o **Crear un retrato nuevo a partir del aspecto y el atuendo** para **Aspecto** y **Atuendo**; esta opción solo aparece si el personaje tiene un atuendo. **Cambiar el arte del tracker** te permite elegir una imagen en su lugar (consulta [Elegir una imagen tú mismo](#choose-a-picture-yourself)). En las tarjetas de personaje, esto guarda un retrato solo para la escena actual y no reemplaza el avatar propio de la tarjeta; **Restaurar retrato de la tarjeta**, en el mismo menú, vuelve al retrato de la tarjeta. El mismo menú permite acercar o alejar el retrato y restablecer su vista; arrastra la imagen para mover su enfoque. El retrato anterior queda hasta que el nuevo esté listo (el ⋯ gira mientras tanto) y se conserva si falla. Los sprites de expresión ocultan estas opciones hasta desactivar **Usar sprites de expresión en los retratos de los trackers** o no haber un sprite adecuado.

Activa **Reescribir prompts de retratos con IA** en Character Tracker para que el modelo de Illustrator combine **Aspecto**, **Estado de ánimo** y **Atuendo** de la parte superior del cuerpo en un prompt de retrato. Puedes ajustar sus instrucciones en el campo editable.

<a id="choose-a-picture-yourself"></a>

### Elegir una imagen tú mismo

Usa esta opción cuando ya tengas una imagen del personaje, como una en su entrada del lorebook.

1. Haz clic en la imagen redonda del personaje en una tarjeta compacta, o abre **⋯** en el retrato de una tarjeta grande y elige **Cambiar el arte del tracker**.
2. Elige de dónde viene la imagen:
   - **Lorebook** muestra las imágenes de las entradas de los lorebooks que usa este chat. Las entradas con el nombre del personaje aparecen primero.
   - **Galería** muestra las imágenes del propio chat, y las galerías y los sprites de sus personajes y persona.
   - **Upload from this device** (Subir desde este dispositivo) abre tus archivos.
3. Haz clic en una imagen. Sustituye la imagen del personaje en el tracker.

Marinara guarda una copia, así que después puedes borrar el original. En las tarjetas de personaje, la imagen se aplica solo a la escena actual, y **Revert to card portrait** restaura el retrato propio de la tarjeta.

Mientras un personaje se muestra con un sprite de expresión, la tarjeta grande no tiene **Cambiar el arte del tracker** ni muestra la imagen que elegiste. Desactiva **Usar sprites de expresión en los retratos de los trackers** para verla allí.

### Ajustes del panel de trackers

Abre **Settings → Roleplay** (Configuración → Roleplay) y busca la sección **Panel de trackers**.

| Ajuste | Qué hace |
| --- | --- |
| **Panel de trackers** | Activa o desactiva el panel, como el botón del dado. Activado de forma predeterminada. Cuando está activado, la etiqueta dice "Shown in the Roleplay HUD". |
| **Acoplar el panel de trackers al borde** | Coloca el panel contra el borde de la pantalla y mantiene los controles cercanos del chat fuera de su espacio. |
| **Usar sprites de expresión en los retratos de los trackers** | Usa el sprite de expresión actual de un personaje en lugar del avatar simple, cuando existe uno. Consulta [Sprites de personaje](../characters/sprites.md). |
| **Panel background** | Un color o un gradiente para el panel. |
| **Desktop size** | Ancho del panel: **Compact**, **Standard** o **Expanded**. |
| **Thought display mode** | **Docked** abre los pensamientos dentro de la tarjeta de personaje. **Floating** los abre como un globo junto al retrato. |
| **Mostrar siempre los pensamientos acoplados** | Con **Acoplado**, mantiene visible el pensamiento de cada personaje destacado en lugar de esconderlo detrás de un botón. |
| **Stat display mode** | Muestra las estadísticas como barras o como indicadores circulares. |
| **Temperature unit** | **°C** (predeterminado) o **°F**. Esto cambia solo la visualización, no el valor guardado. |

<a id="the-state-editor"></a>

## El editor de estado

El **Editor de estado** muestra todos los valores de los trackers del turno actual en una sola ventana, para que puedas encontrar un valor y corregirlo sin abrir cada tracker. También funciona en un teléfono.

Ábrelo desde cualquiera de estos lugares:

- **Opciones de visualización** (los controles deslizantes) en la cabecera del panel de trackers y luego **Editar los datos sin procesar del tracker**.
- El botón **{ }** de la barra de título de la ventana **Trackers**, o de un tracker que sacaste a su propia ventana.
- En un teléfono, **Opciones de visualización** en el panel desplegable de trackers o, en el diseño clásico, el botón **{ }** de los paneles **World State** y **Jugador y tracker**.
- El enlace **Abrir en el editor de estado** debajo de **Datos de tracker** en **Agent Suite**.

Se abre en la sección del tracker desde el que llegaste. World State se abre en **Scene**, por ejemplo.

- **Línea del turno**: la línea debajo del cuadro de búsqueda. Indica el mensaje y el swipe que estás editando, por ejemplo "Editing message #12 · swipe 2 of 3". **Latest** marca el turno más reciente. Cada swipe tiene su propio estado, así que cambia primero de swipe para editar otro.
- **Secciones**: **Escena**, **Personajes presentes**, **Estadísticas de la persona**, **Inventory Tracker**, **Campos personalizados del tracker** y **Misiones activas**. En un teléfono son chips sobre el editor. Un punto marca una sección cambiada. **Estadísticas de la persona** también muestra los campos que están desactivados en los ajustes del agente.
- **Sync from card**: trae a este turno las barras y los campos personalizados nuevos de las tarjetas. Consulta [Llevar los cambios de una tarjeta a un chat](#bring-card-changes-into-a-chat).
- **Búsqueda**: escribe una clave o un valor, como `mood`. Haz clic en un resultado para ir a él.
- **Fields** (Campos): cada sección se abre como **Fields**, con cuadros para texto, números y valores de sí/no.
- **No value** (Sin valor): un campo vacío muestra una opción para elegir entre **Text** (Texto), **Number** (Número) u **On/off** (Sí/no).
- **Add item** (Añadir elemento): añade una entrada, copiando la de arriba.
- **Add** (Añadir): añade un campo con nombre a una sección, a una tarjeta vacía o a los campos personalizados de un personaje.
- **×**: quita una entrada o vacía un valor.
- **JSON**: edita los datos sin procesar. **Format** (Dar formato) los ordena. Una sección con JSON roto no se puede guardar hasta que lo corrijas.
- **Revert** (Revertir): deshace tus cambios en una sección.

Aquí no puedes añadir tarjetas nuevas de personajes ni de misiones, porque las crea la historia. Puedes editar las listas que contienen, como las estadísticas de un personaje.

Para guardar:

1. Haz clic en **Review changes** (Revisar cambios) para ver cada cambio, línea por línea.
2. Haz clic en **Save changes** (Guardar cambios). Esto escribe todas las secciones a la vez en el turno que estabas editando.

Hasta que guardes, tus cambios se quedan en la ventana. Si cierras la ventana, Marinara pregunta antes de descartarlos.

Si no funcionó: si la historia avanzó mientras editabas, el editor no sobrescribe los valores nuevos. Después de una respuesta o un swipe nuevo, o de una actualización de un tracker en una sección que cambiaste, el guardado se rechaza y aparece un botón **Reload** (Recargar). **Reload** muestra el estado más reciente y descarta tus borradores.

## Guías relacionadas

- [Referencia de agentes descargables](../agents/built-in-agents.md)
- [Agentes: ayudantes de IA para tus chats](../agents/agents-overview.md)
- [Colores del personaje y Estadísticas de Roleplay](../characters/colors-and-stats.md): la pestaña **Stats** fija las barras y los atributos con los que empieza una persona o un personaje.
- [Roleplay Mode: primeros pasos](getting-started.md)
- [Game Mode: widgets del HUD](../game/hud-widgets.md)
