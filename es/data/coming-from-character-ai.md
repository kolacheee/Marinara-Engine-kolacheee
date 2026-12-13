# Si vienes de Character.AI o JanitorAI

Marinara Engine (Marinara de aquí en adelante) cumple la misma función que Character.AI y JanitorAI: chateas con personajes. La gran diferencia es quién lo ejecuta. Character.AI y JanitorAI son sitios web que lo ejecutan todo por ti. Marinara es una app que ejecutas tú, y tú eliges el modelo de IA que escribe las respuestas.

## Qué es diferente

- **Tú lo alojas.** Marinara se ejecuta en tu propia computadora (o en un teléfono, servidor o equipo doméstico que configures). Tus personajes y chats se guardan allí, no en el sitio web de una empresa. Consulta [Dónde se guardan tus datos](where-data-is-stored.md).
- **Tú aportas el modelo.** Aparte de Sidecar (consulta abajo), Marinara no tiene un modelo de IA propio. Lo conectas a un servicio de IA, normalmente con una API key (clave de API: un código secreto del servicio que permite a Marinara usar tu cuenta). Quienes usan JanitorAI pueden conocerlo como "usar un proxy" o "ajustes de API". Consulta [Conectarse a un proveedor de IA](../connections/connecting-to-a-provider.md).
- **Puede costar dinero, pero no es obligatorio.** Marinara es gratis. La mayoría de los servicios de IA cobran por uso, y el precio depende del modelo. Formas gratuitas de empezar:
  - **OpenRouter** tiene modelos gratuitos. Crea una cuenta en `openrouter.ai` y luego agrega su clave en **Conexiones**.
  - **AI Horde** ejecuta gratis modelos de chat compartidos por voluntarios, así que las respuestas pueden ser lentas. Consulta [AI Horde](../connections/providers-reference.md#ai-horde).
  - **Sidecar**, el modelo integrado que se ejecuta en la misma computadora que Marinara. No necesita cuenta, pero es pequeño y más lento que los grandes servicios. Consulta [Configuración de Sidecar](../connections/local-model.md).
- **Tú defines las reglas de contenido.** Al iniciar un roleplay, eliges **Contenido**: **NSFW** o **SFW**. Lo que un modelo está dispuesto a escribir también depende del servicio de IA y del modelo que elijas.
- **Más cosas que configurar y cambiar.** Puedes editar los prompts (las instrucciones enviadas a la IA), presets (ajustes guardados), lorebooks (libros de trasfondo, también llamados World Info) y agentes. Puedes ignorarlos al principio: los valores predeterminados funcionan.

¿Es tu primera experiencia con los chats de IA? [Conceptos básicos de IA](../home/ai-basics.md) explica los modelos, los tokens (fragmentos de texto) y el contexto con palabras sencillas.

## De dónde vienen los personajes

- **Explora en línea.** Abre **Biblioteca**, luego **Personajes**, y haz clic en **Explorar en línea**. Busca en sitios públicos de personajes desde Marinara. **ChubAI** es la primera fuente. **JannyAI** enumera personajes de JanitorAI, así que allí puedes encontrar e importar la mayoría de los bots de JanitorAI. Haz clic en un personaje y luego en **Importar**. También puedes pegar un enlace de personaje de Chub o JannyAI en su cuadro de búsqueda para abrir esa tarjeta. Si aún no tienes personajes, **Explorar personajes en línea** en la pantalla de inicio abre la misma página. Consulta [Explorador de tarjetas](../characters/bot-browser.md).
- **Importa un archivo de tarjeta.** Si tienes un archivo de tarjeta de personaje (`.png`, `.json` o `.charx`), haz clic en **Importar** en la página **Personajes**. Las tarjetas de Chub, JannyAI, SillyTavern y apps similares funcionan. Consulta [Importar y exportar tarjetas de personaje](../characters/import-export.md).
- **Crea los tuyos.** Haz clic en **Nuevo personaje** o pídele a Professor Mari, el asistente integrado, que escriba uno contigo. Character.AI no permite descargar sus personajes como archivos de tarjeta, así que, para traer uno, copia su saludo y descripción en un personaje nuevo. Consulta [Crear y editar personajes](../characters/creating-and-editing-characters.md).

## Tu persona

Una persona es la tarjeta que te representa: tu nombre y una descripción, como la persona de Character.AI o JanitorAI. Crea una en **Biblioteca → Personas → Nueva persona** y luego elígela al iniciar un chat. Consulta [Personas](../characters/personas.md).

## Dos formas de chatear: Conversation y Roleplay

Marinara tiene dos modos de chat para el día a día (y un tercero, Game, para partidas dirigidas por una IA como director del juego):

- **Conversation** es como enviar mensajes de texto. Mensajes cortos, <kbd>Enter</kbd> envía, y los personajes incluso pueden escribirte primero. No usa el saludo del personaje. Consulta [Conversation Mode: primeros pasos](../conversation/getting-started.md).
- **Roleplay** es lo más parecido a un chat de Character.AI o JanitorAI: respuestas más largas con narración, y el chat empieza con el saludo del personaje. <kbd>Enter</kbd> agrega una línea nueva, y <kbd>Ctrl</kbd>+<kbd>Enter</kbd> envía. Consulta [Roleplay Mode: primeros pasos](../roleplay/getting-started.md).

Inicia cualquiera de los dos desde la pantalla de inicio.

## Volver a generar, swipes y edición

- **Swipes.** Cada respuesta de la IA puede tener varias versiones, llamadas swipes (respuestas alternativas). Usa las flechas bajo la respuesta más reciente para cambiar entre ellas; pasar de la última crea una nueva. En un teléfono, desliza la respuesta hacia un lado. Es la función de volver a generar que ya conoces.
- **Regenerar** crea una versión nueva de una respuesta y conserva las anteriores.
- **Editar** permite cambiar cualquier mensaje, tuyo o de la IA. En Roleplay, el lápiz está en el mensaje. En Conversation, está en el menú **⋯** del mensaje. En un teléfono, mantén presionado el mensaje. <kbd>Ctrl</kbd>+<kbd>Enter</kbd> guarda la edición.
- **Eliminar** y **Crear rama desde aquí** (iniciar un chat nuevo desde ese punto) también están ahí.

Consulta [Acciones de mensajes: editar, borrar, swipe y regenerar](../chats/messages.md).

## Memoria

Cada modelo solo puede leer una cantidad limitada de texto a la vez. En un chat largo, los mensajes más antiguos quedan fuera, y el personaje los "olvida". Marinara tiene varias formas de ayudar:

- **Memory Recall** encuentra mensajes antiguos relacionados con lo que acabas de decir y los vuelve a agregar. Empieza por aquí.
- **Resúmenes** (en Ajustes del chat de Roleplay) reemplaza mensajes antiguos con resúmenes breves.
- **Lorebooks** guardan datos de tu mundo que la IA debería conocer siempre; se agregan cuando aparecen sus palabras clave.
- **Notas del autor** (Roleplay) es una nota que la IA lee en cada respuesta.

Un modelo con una ventana de contexto más grande también recuerda más. Consulta [Recuperación de recuerdos y resúmenes del chat](../agents/memory.md) y [Descripción general de los lorebooks](../lorebooks/overview.md).

## Guías relacionadas

- [Conectarse a un proveedor de IA](../connections/connecting-to-a-provider.md)
- [Explorador de tarjetas](../characters/bot-browser.md)
- [Si vienes de SillyTavern](coming-from-sillytavern.md)
- [Conceptos básicos de IA](../home/ai-basics.md)
