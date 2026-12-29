# Escenas: ramificar un roleplay

Una escena es un roleplay breve que se ramifica a partir de otro chat, normalmente un chat de Conversation. Úsala para un flashback, una cita o una pelea, sin perder el hilo principal.

Cada escena es su propio chat de Roleplay, con su propio fondo, sus propios personajes y su propio mensaje de apertura. Mientras está abierta, el chat de Conversation original muestra una tarjeta que dice **A scene is in progress** (Hay una escena en curso), con un botón **Go to Scene** (Ir a la escena).

Mientras una escena está en curso, sus personajes no responden en el chat de Conversation, y un aviso indica que están en una escena activa. Para que te respondan allí de todos modos, activa **Allow replies here** (Permitir respuestas aquí) en la tarjeta. El ajuste está desactivado de forma predeterminada. Con él activado, los personajes de la escena responden cuando les escribes, pero siguen sin enviar mensajes por su cuenta.

## Iniciar una escena

Antes de empezar: abre un chat de Conversation que ya tenga algunos mensajes. Consulta [Conversation Mode: primeros pasos](../conversation/getting-started.md).

1. En el cuadro de mensaje, escribe `/scene` y una descripción breve. `/rp` hace lo mismo. Por ejemplo: `/scene we sneak into the old library at midnight`
2. pulsa <kbd>Enter</kbd>. se abre **Scene Prompt Setup** (Preparación del prompt de escena).
3. Si ves **Scene persona** (Persona de la escena), elige qué persona te representa. **Use the Conversation persona** (Usar la persona de Conversation) conserva la persona de la Conversation.
4. Si ves **Scene characters** (Personajes de la escena), deja activado **Let the scene planner choose characters** (Dejar que el planificador de escenas elija los personajes) para que Marinara elija. O desactívalo y elige al menos un personaje.
5. Elige un **Prompt preset** (Preset de prompt). Déjalo en **None** (Ninguno) para usar el preset de tu [configuración de chat](../chats/settings-profiles.md#choosing-the-default-chat-setup) predeterminada de Roleplay. Marinara recuerda tu elección para la siguiente escena.
6. En **POV**, elige **First Person**, **Second Person** o **Third Person**.
7. En **Tense**, elige **Past**, **Present** o **Future**.
8. Opcional: escribe notas en **Extra instructions** para dirigir la escena.
9. Haz clic en **Plan scene**.

La escena se abre como un nuevo chat de Roleplay en tu lista de chats, con un mensaje de apertura que plantea la situación. Haz clic en **Cancel** (Cancelar) en la ventana de preparación para detenerte sin crear una escena.

`/scene` solo también funciona cuando la conversación tiene suficiente historial. Si la conversación aún no tiene mensajes, Marinara te pide que añadas una descripción o que chatees primero.

Un personaje también puede pedir iniciar una escena. Junto a su respuesta aparece una invitación **set up scene** (Configurar escena). Haz clic en ella para abrir **Scene prompt Setup** y luego continúa desde el paso 3. **Cancel** cierra la preparación, y la invitación sigue disponible, incluso después de recargar.

Cómo se abre la escena:

- Parte de tu configuración de chat predeterminada de Roleplay, como cualquier chat nuevo de Roleplay. Una [configuración de chat](../chats/settings-profiles.md) es un conjunto guardado de ajustes del chat.
- Marinara publica primero hasta dos mensajes del narrador: una nota breve sobre cómo jugar la escena y luego la descripción de la escena. Si el plan de la escena no tiene nota o descripción, se omite el mensaje correspondiente.
- Con un solo personaje, la apertura está escrita con la voz de ese personaje, con las palabras habladas entre comillas dobles salvo que tus instrucciones de escritura fijen otro estilo.
- En una escena de grupo, la apertura sigue el modo de grupo de la configuración de chat. **Merged (Narrator)** (Fusionado: narrador) es el predeterminado: una sola respuesta da voz a todos los personajes. En el modo **Individual**, la escribe el personaje que abre la escena. Consulta [Chats grupales](../chats/group-chats.md#choose-who-speaks).

## Usar la barra de escena

Dentro de una escena, los botones de una barra encima del cuadro de mensaje controlan lo que pasa con la escena. Los botones que aparecen dependen de si la escena empezó desde un chat de Conversation.

| Botón | Qué hace |
| --- | --- |
| **Back to conversation** (Volver a la conversación) | Vuelve al chat de Conversation que inició la escena. La escena sigue abierta. Solo aparece cuando la escena empezó desde un chat de Conversation. |
| **End Scene** (Terminar escena) | Guarda un resumen y termina la escena. Haz clic en **Yes** en **End and save summary?** (¿Terminar y guardar el resumen?). |
| **Discard** (Descartar) | Borra la escena y no guarda nada. Haz clic en **Yes** en **Discard scene?** (¿Descartar la escena?). |
| **Convert** (Convertir) | Convierte la escena en un Roleplay independiente propio. Consulta más abajo. |

Para terminar la escena, haz clic en **End Scene** y luego en **Yes** en **End and save summary?**. El botón muestra **Saving...** mientras Marinara escribe un resumen corto en la conversación como una memoria y luego te devuelve allí. **No** mantiene abierta la escena. **Discard** no conserva nada. Terminar y descartar quitan la escena de tu conversación.

## Cambiar cómo se escribe el resumen de la escena

El resumen sigue el **Scene Summary Prompt** (Prompt de resumen de escena): las instrucciones enviadas al modelo después de los mensajes de la escena. De forma predeterminada pide un resumen vívido pero conciso de hasta 200 palabras. Estos ajustes se aplican a todas las escenas y son independientes de los prompts de **Chat Summary** de Roleplay. Consulta [Memoria](../agents/memory.md#summaries-in-roleplay).

1. Abre **Chat settings** en la escena y ve a la sección **Scene Summary Prompt**. El engranaje junto a **Yes** y **No** en **End and save summary?** también la abre.
2. Haz clic en **Save as template** (Guardar como plantilla), escribe un nombre y haz clic en **Save as template** en el cuadro que se abre. El valor predeterminado integrado no se puede cambiar, así que editas tu propia copia.
3. Edita el texto de **Scene Summary Prompt**. Los cambios se guardan cuando haces clic fuera del campo.
4. Escribe un número en **Maximum words** (Máximo de palabras). `{{maxWords}}` en las instrucciones se convierte en este número.

Para cambiar de prompt, elige una plantilla guardada o **Predeterminado integrado** en la lista junto a **Scene Summary Prompt**. **Eliminar la plantilla** quita la plantilla seleccionada. **Restaurar valores predeterminados** vuelve al valor predeterminado integrado y a 200 palabras, y conserva tus plantillas.

## Clonar una escena a partir de un mensaje

Para copiar una escena hasta un mensaje y continuarla por separado, mientras la original sigue abierta:

1. Pasa el cursor sobre el mensaje desde el que quieres ramificar.
2. Haz clic en su acción **Clone from here** (Clonar desde aquí).

Marinara crea un nuevo Roleplay independiente con los mensajes hasta ese mensaje inclusive, muestra una confirmación y lo abre.

## Convertir una escena en un Roleplay

Usa **Convert** cuando una escena ha crecido hasta convertirse en una historia que quieres conservar como un Roleplay normal.

1. Haz clic en **Convert** en la barra de escena.
2. Lee **Convert this scene into a standalone roleplay?** (¿Convertir esta escena en un roleplay independiente?). Crea un nuevo chat de Roleplay a partir de la escena y separa la escena original de su conversación. No se escribe de vuelta ningún resumen de escena ni ninguna memoria del personaje.
3. Haz clic en **Convert**, o en **Cancel** para no cambiar nada.

Clonar mantiene abierta la escena original. Convertir no.

## La clasificación de contenido de una escena

Cuando Marinara planifica una escena, la clasifica como **SFW** o **NSFW** según de qué trate, y las reglas de contenido de la escena siguen esa clasificación. Una escena iniciada desde un chat de Game Mode sigue en cambio los ajustes de esa partida: su clasificación del contenido, directrices de clasificación, nivel de violencia, estilo de historia y límites de contenido. Consulta [Estilo de historia, violencia y límites de contenido](../game/story-settings.md#story-style-violence-and-content-boundaries).

## Escenas y chats conectados

Una escena es autónoma. No toma contexto de una Conversation conectada, aunque el chat padre sí lo haga, e ignora las notas cortas de dirección que una conversación conectada puede enviar a un Roleplay vinculado. Para un vínculo bidireccional continuo entre una conversación y un roleplay, usa un chat conectado. Consulta [Conectar una Conversation a un Roleplay o Game](../chats/connected-chats.md).

## Guías relacionadas

- [Roleplay Mode: primeros pasos](getting-started.md)
- [Ramas de chat](../chats/branches.md)
- [Conectar una Conversation a un Roleplay o un Game](../chats/connected-chats.md)
