# Conectar una Conversation a un Roleplay o un Game

Enlaza un chat de Conversation con un chat de Roleplay o de Game para que ambos compartan el contexto. Un uso común: llevas una historia en un chat y hablas de ella fuera de personaje (OOC) en una Conversation que se mantiene al tanto de la historia.

La sección **Chats conectados** de **Ajustes del chat** contiene dos funciones distintas. Un enlace de **Chats conectados** es de uno a uno y lo configuras a mano. **Conciencia entre chats** es un interruptor que funciona por sí solo y permite que un personaje recuerde sus otros chats de Conversation.

## Cómo funciona un enlace

Un enlace une una Conversation con un chat de Roleplay o de Game. Cada chat puede tener un solo enlace a la vez.

- La Conversation lee automáticamente los mensajes recientes del chat de historia enlazado, en cada turno, junto con su escena actual del tracker World State (lugar, hora, fecha, clima).
- El chat de historia no lee la Conversation de vuelta. Los personajes pasan información en el otro sentido con etiquetas, que se describen más abajo.

## Enlazar una Conversation con un chat de Roleplay o de Game

Antes de empezar: ten listos los dos chats. Consulta [Gestionar tu lista de chats](managing-chats.md).

1. Abre el chat de Conversation y abre **Ajustes del chat**. Consulta [Descripción general de Ajustes del chat](chat-settings.md).
2. Abre la sección **Chats conectados**.
3. Haz clic en **Link to Roleplay or Game**.
4. Busca el chat en el selector y haz clic en él.

La sección ahora muestra el nombre y el modo del chat enlazado, con un pequeño botón para desenlazar.

Si no funcionó: en el selector solo aparecen los chats que aún no están enlazados. Desenlaza primero el otro chat.

Para empezar desde un chat de Game, abre **Ajustes del chat → Chats conectados** en ese chat, haz clic en **Link to Conversation** y elige la Conversation. Un chat de Roleplay no tiene botón de enlace. Muestra el enlace una vez que existe, así que créalo desde el lado de Conversation.

### Quitar un enlace

Abre **Ajustes del chat → Chats conectados** y haz clic en el botón de desenlazar (su etiqueta es **Disconnect**). Esto también borra las influencias pendientes y las notas guardadas ligadas al enlace. Eliminar un chat también lo desconecta.

## Seguir el tiempo del roleplay

**Follow roleplay time** (Seguir el tiempo del roleplay) es un interruptor de la sección **Chats conectados** de una Conversation enlazada con un chat de Roleplay o de Game. Una Conversation que un personaje de Roleplay abrió con un mensaje directo también lo muestra y sigue ese Roleplay. Está desactivado de forma predeterminada, así que un enlace usado para hablar fuera de personaje sigue funcionando como antes.

Cuando está activado, el tiempo que pasas con los personajes del chat enlazado cuenta como tiempo con ellos en la Conversation:

- Los mensajes autónomos esperan mientras juegas en el chat enlazado. Un turno nuevo allí termina una serie de mensajes de seguimiento en curso, como lo haría una respuesta en la Conversation. Los tiempos, los períodos de espera y el límite diario no cambian.
- Los mensajes autónomos dejan de decirles a los personajes que has estado en silencio o ausente.
- **Last contact** (Último contacto) en la tarjeta de presencia cuenta los mensajes de los personajes en el chat enlazado.
- El enlace pasa a formar parte de la historia. Consulta [Cuando el enlace forma parte de la historia](#when-the-link-is-part-of-the-story).

## Cuando el enlace forma parte de la historia

Un enlace entre una Conversation y un Roleplay cuenta como parte de la historia cuando **Follow roleplay time** está activado en la Conversation, o **Allow character DMs** está activado en el Roleplay. La Conversation pasa a ser mensajes de texto entre tú y los personajes de la historia, no un chat sobre la historia desde fuera de ella:

- El Roleplay recibe lo que transmite la Conversation como mensajes de texto que los personajes conocen, no como notas fuera de personaje.
- El Roleplay deja de ofrecer a sus personajes la etiqueta `<ooc>`.
- Se les indica a los personajes de la Conversation que sus mensajes de texto forman parte de la historia cuando transmiten algo con `<influence>`.

## Conciencia entre chats

**Conciencia entre chats** es un interruptor de la sección **Chats conectados** de una Conversation. Su descripción dice "Characters know what happens in their other chats". Cuando un personaje está en más de un chat de Conversation, puede recordar y mencionar lo que ocurrió en los otros. Marinara empareja esos chats por personaje compartido, no por usuario compartido. Está activado de forma predeterminada y no necesita ningún enlace.

## Pasar información a través del enlace

Los personajes escriben estas etiquetas dentro de sus mensajes. No necesitas hacer nada. Así es como los dos chats se comunican entre sí.

| Etiqueta | Qué hace |
| --- | --- |
| `<influence>` | Un empujón único desde la Conversation hacia el chat de historia enlazado. La siguiente respuesta de la historia lo usa. Un Roleplay lo conserva en el historial de esa respuesta, para que los turnos posteriores lo sigan conociendo; regenerar esa respuesta lo usa de nuevo y, si la respuesta falla, lo recibe la siguiente. Un Game lo usa una vez, cuando empieza la siguiente respuesta. |
| `<note>` | Guarda un dato duradero de la Conversation en el chat de historia. Permanece en el prompt (las instrucciones enviadas a la IA) del chat de historia en cada turno hasta que lo borras. |
| `<ooc>` | Permite que un personaje de Roleplay salga de la historia y responda a la Conversation enlazada. Marinara publica el texto allí. |

### Ver qué pasó por el enlace

Las tarjetas muestran lo que pasó de un chat al otro. Cada una tiene un botón **Open chat** (Abrir chat) que lleva al otro chat, y el texto largo tiene **Mostrar todo**. Cuando se elimina el otro chat, la tarjeta permanece como registro sin el botón.

- **Text from Raven** (Mensaje de Raven), en una respuesta de Roleplay: un mensaje directo que envió el narrador, con la imagen de Raven, que se muestra donde se escribió en la historia.
- **From** (Desde) y el nombre del Roleplay, encima de un mensaje directo en la Conversation: el mensaje de Roleplay al que responde el mensaje directo.
- **Passed to** (Transmitido a) y el nombre del Roleplay, debajo de una respuesta de Conversation: lo que esa respuesta transmitió con `<influence>`.
- **You texted Raven** (Le escribiste a Raven), en el Roleplay desde donde lo enviaste: un mensaje de texto que enviaste desde la historia con **Text a character** (Escribir a un personaje) o `/dm`. Dice **privately** (en privado) para un chat privado, o indica el nombre del chat al que fue.
- **Texted from** (Enviado desde) y el nombre del Roleplay, encima de ese mensaje en la Conversation: desde dónde lo enviaste, con **Open chat** para volver.
- **From your texts with Raven** (De tus mensajes con Raven), en el Roleplay justo después de la última respuesta del narrador: lo que transmitió la Conversation. Aparece en cuanto se envía. Tu siguiente respuesta de Roleplay lo usa y ve los últimos mensajes de texto que lo originaron, hasta el mensaje directo de Raven cuando responde a uno.

### Escribir a un personaje desde la historia

Para escribir a un personaje sin salir del Roleplay, abre el menú del signo más junto al cuadro de mensaje y elige **Text a character**, o escribe `/dm`. Elige a quién escribes y escribe el texto. Con una Conversation enlazada, la lista también empieza con **Everyone in the linked chat** (Todos en el chat enlazado): el texto llega como un mensaje normal y el grupo responde como siempre. Cuando eliges un personaje y el chat enlazado tiene varios, el texto empieza con `@Name`, para que ese personaje responda. Con una Conversation enlazada, **Send to** (Enviar a) te permite elegir **Linked chat** (Chat enlazado) o **Private chat** (Chat privado); sin una, o cuando ese personaje no está en el chat enlazado, el texto va a un chat privado con él, que Marinara crea la primera vez.

- El texto llega como tu mensaje a ese chat, debajo de una tarjeta **From** con el nombre del Roleplay y la situación de la historia.
- El personaje responde de inmediato, aunque su horario diga que está ocupado. En una Conversation grupal, responde el personaje que elegiste: `@Name` dirige al grupo hacia él. Un mensaje a **Everyone in the linked chat** recibe respuestas de los participantes habituales.
- El Roleplay no responde. Muestra una tarjeta **You texted** (Escribiste), y el narrador lee el texto en su siguiente turno.
- Un chat privado lee los mensajes recientes y la escena del Roleplay como lo hace una Conversation enlazada, pero nada de lo dicho allí se transmite de vuelta a la historia.
- Eliminar la tarjeta **You texted** elimina el texto del chat, y eliminar el texto elimina la tarjeta. La respuesta del personaje y la tarjeta **From** permanecen.

```text
/dm Raven "Running late, save me the window seat."
/dm private Raven Just between us.
/dm group Who wants to come hang out?
```

Con `group`, el texto va a todos en el chat enlazado, sin elegir ningún personaje.

### Notas de la conversación

Los datos `<note>` guardados aparecen en una sección **Notas de la conversación** en **Ajustes del chat** del chat de historia. Cada nota tiene un botón de eliminar. **Clear all notes** (Borrar todas las notas) las quita todas después de que confirmes, y esto no se puede deshacer. Si no hay notas, la sección dice que las notas envueltas en una etiqueta `<note>` aparecerán allí.

## Cambiar entre chats conectados

Cuando hay un enlace, aparece un botón **Connected chat** (un icono de doble flecha) en los dos chats. En una computadora empieza arriba a la derecha, y puedes arrastrarlo. En el diseño clásico en un teléfono, abre el menú de tres puntos **Chat tools** (Herramientas del chat), abre **Connected chat** y elige **Switch to** y el nombre del otro chat.

Para mantener el control dentro de Ajustes del chat, elige **Devolver a Ajustes del chat**. Entonces aparece como su propia sección **Connected chat**. Usa el botón para sacar esa sección y volver a convertirla en una ventana aparte.

## Otros controles en esta sección

- **Discord webhook URL**: un cuadro sin etiqueta, solo con un marcador de posición que empieza por `https://discord.com/api/webhooks/`. Pega una URL de webhook para reflejar los mensajes del chat en un canal de Discord. Tiene su propia guía.
- **Allow Noodle references** (Permitir referencias de Noodle): permite que la línea de tiempo de Noodle extraiga mensajes recientes de este chat. Está desactivado de forma predeterminada y solo aparece cuando Noodle está instalado.
- **Allow character DMs** (Permitir mensajes directos de personajes), en Roleplay: permite que un personaje de Roleplay abra un nuevo mensaje directo de Conversation contigo desde dentro de la historia. Está desactivado de forma predeterminada y funciona incluso sin enlace. Si el Roleplay está enlazado con una Conversation, el mensaje llega allí. Encima del mensaje, una tarjeta **From** con el nombre del Roleplay muestra el mensaje de Roleplay al que responde. El personaje lee esa tarjeta como contexto de la historia, no como algo que escribiste en el mensaje directo. La respuesta de Roleplay muestra una tarjeta **Text from** (Mensaje de) donde se envió el mensaje directo, y el narrador lo recuerda en turnos posteriores. El narrador también puede enviar un mensaje directo a un chat privado con ese personaje en lugar del enlazado.

Mientras respondes al mensaje directo de un personaje, se le indica a la Conversation que se trata de mensajes de texto y que encontrarte con ese personaje en persona continúa en el Roleplay. Lo transmite con `<influence>` cuando esa etiqueta está activada, en lugar de iniciar una escena con `[scene]`. Los planes con otros personajes del mismo chat aún pueden iniciar una escena.
