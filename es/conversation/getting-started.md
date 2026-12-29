# Conversation Mode: primeros pasos

Conversation Mode (modo Conversación) es el modo de chat estilo mensajería: uno o más personajes, una barra de entrada y un historial con desplazamiento, como escribirle a un amigo. No tiene Game Master ni arte de escena. Los personajes también pueden escribirte primero, seguir horarios semanales, enviar selfies y jugar juegos de mesa, y estas funciones solo existen en este modo.

## Empezar un chat de Conversation

Antes de empezar: añade una conexión en **Connections** (Conexiones) (consulta [Conectarse a un proveedor de IA](../connections/connecting-to-a-provider.md)) y ten al menos un personaje. Una persona, la tarjeta de personaje que te representa, es opcional (consulta [Personas de usuario](../characters/personas.md)).

1. Haz clic en **Conversation** en la pantalla de inicio. O abre tus chats (**Library**, Biblioteca, arriba a la derecha, y luego **Chats** en la parte superior de la barra lateral), elige la pestaña **Conversation** y haz clic en **New** (Nuevo).
2. La página **Nueva conversación** se abre en su propia pestaña. Haz clic en el título de la parte superior para darle nombre al chat (opcional).
3. En **Quién**, elige uno o más personajes en **Mensajería** y tu persona en **Tu persona**. **Añadir un personaje aleatorio** agrega uno elegido con una tirada de dados entre los personajes que aún no están en el chat. Una tarjeta con preguntas para ti puede ofrecer **Crear tu persona** en **Tu persona**, y te hace sus preguntas cuando haces clic en **Iniciar**. Consulta [Configuración del jugador](../characters/interactive-onboarding.md).
4. En **Cómo hablan**, revisa el **Modelo** y el **Preset**. Los valores predeterminados funcionan para la mayoría de los chats.
5. Opcional: haz clic en **Más opciones** para acceder a **Mensajes y comandos**, **Prompt personalizado** y **Parámetros** (consulta la tabla de abajo).
6. Haz clic en **Iniciar** en la parte inferior.

Un personaje crea un chat privado. Dos o más crean un chat grupal; no hace falta ningún modo extra. Consulta [Chats grupales](../chats/group-chats.md) para saber cómo se turnan.

Si no funcionó: la barra inferior indica qué falta, **Elige un modelo para empezar** o **Agrega a alguien con quien chatear para empezar**. Todo lo que hay en la página se puede seguir editando más tarde en **Ajustes del chat**. **Guardar como predeterminado** conserva la página como punto de partida para las conversaciones nuevas.

Un chat de Conversation no empieza con el saludo del personaje (su **Primer mensaje**). Tú escribes primero, y <kbd>Enter</kbd> envía.

## Elegir las opciones de Automation

Estas opciones están en **Más opciones → Mensajes y comandos**.

| Opción | Predeterminado | Qué hace |
| --- | --- | --- |
| **Mensajes autónomos** | Activado | Los personajes te escriben primero cuando llevas un rato en silencio. |
| **Horarios** | Desactivado | Crea una rutina semanal para cada personaje, que determina su disponibilidad y sus respuestas demoradas. |
| **Commands** | Desactivado | Interruptor general de las acciones que un personaje hace por su cuenta. |

Activa **Horarios** y luego elige tu zona horaria en el campo que aparece. **Ajustes del chat** tiene el mismo interruptor. Los horarios y los límites de mensajes de contacto están en [Horarios de personajes y mensajes autónomos](schedules.md).

Cámbialas más tarde en **Ajustes del chat → Mensajería autónoma**. Si los personajes escriben demasiado, desactiva **Mensajes autónomos** allí, o pon tu presencia en **Do Not Disturb**.

<a id="choose-which-commands-a-character-can-use"></a>

## Elegir qué Commands puede usar un personaje

Los Commands son acciones que el personaje decide hacer por sí mismo. Tú no los escribes. Tras la configuración, abre **Chat settings → Agents → Commands**. El interruptor general **Commands** controla todas las familias de comandos: cuando está desactivado, ninguna familia funciona.

Cada familia tiene su propio interruptor. Todas empiezan activadas excepto **Videos** y **Gallery Pictures** (Imágenes de la galería), que debes activar tú. Las familias que pertenecen a un agente opcional solo se muestran cuando instalas ese agente desde **Library → Agents** (Biblioteca → Agentes).

| Familia | Qué puede hacer un personaje | Necesita un agente |
| --- | --- | --- |
| **Schedule Updates** | Cambiar su estado actual. | No |
| **Cross-Post** | Enviar un mensaje a otro chat. | No |
| **Memories** | Crear memorias para otros personajes. | No |
| **Scenes** | Iniciar una escena inmersiva. | No |
| **Influence** | Influir en un chat conectado. | No |
| **Notes** | Guardar notas duraderas para un chat conectado. | No |
| **Reactions** | Reaccionar a los mensajes con insignias de emoji. | No |
| **Gallery Pictures** | Enviar una imagen de su propia Gallery. | No |
| **Selfies** | Pedir una selfie generada. | Illustrator |
| **Videos** | Enviar mensajes de video cortos. | Illustrator |
| **Music** | Reproducir canciones con el Music Player activo. | Music DJ |
| **Haptics** | Controlar dispositivos hápticos conectados. | Haptic Feedback |
| **Calls** | Llamarte para una llamada. | Calls |
| **Last Card** | Iniciar o aceptar una partida de Last Card. | Last Card |
| **Chess** | Aceptar un desafío de ajedrez. | Chess |
| **Poker** | Sentarse a jugar Texas Hold'em. | Poker |
| **8-Ball Pool** | Armar una partida de billar. | 8-Ball Pool |
| **Tic-Tac-Toe** | Aceptar un desafío de tres en raya. | Tic-Tac-Toe |
| **Rock-Paper-Scissors** | Aceptar una partida. | Rock-Paper-Scissors |
| Otros juegos, con el nombre del juego | Inicia o acepta ese juego. | El juego correspondiente, como Blackjack o Five Letters |

Para **Influence** y **Notes**, consulta [Chats conectados](../chats/connected-chats.md). La última columna indica el agente que debes instalar desde **Library → Agents**.

**Gallery Pictures** muestra a cada personaje hasta 20 de las imágenes más recientes de su propia Gallery, mediante sus descripciones, y el personaje elige una cuando encaja. No se ofrecen las imágenes sin descripción ni las etiquetadas como emojis o stickers. Para agregar descripciones, consulta [Describir imágenes](../characters/galleries.md#describe-pictures).

<a id="your-presence-status"></a>

## Tu estado de presencia

Tu presencia es una píldora de color en la parte inferior de la lista de chats. Es la misma en todos los chats. Haz clic en ella para elegir:

| Estado | Significado |
| --- | --- |
| **Active** | Estás en línea. |
| **Idle** | Estás ausente. |
| **Do Not Disturb** | Detiene los mensajes autónomos. |
| **Invisible** | Oculta tu estado a los modelos. |

Si sigues en **Active** y no haces nada durante 10 minutos, Marinara pone **Idle** y vuelve a poner **Active** cuando regresas. Si eliges tú un estado, este cambio automático se detiene hasta que elijas **Active** de nuevo. **Idle** no detiene los mensajes de contacto.

Junto a la píldora está el cuadro de estado, que muestra "Tu estado" cuando está vacío. Escribe allí tu actividad actual (hasta 120 caracteres) para que los personajes lo sepan. Las entradas recientes aparecen en **Recent status** para que puedas reutilizarlas. La **×** junto a una entrada reciente la quita de la lista; tu estado actual se conserva.

<a id="react-and-get-notified"></a>

## Reaccionar y recibir avisos

Usa **Add reaction** en un mensaje para reaccionar con un emoji. Las respuestas posteriores pueden ver tu reacción. Con el comando **Reactions** activado, los personajes pueden reaccionar a tus mensajes y a los de los demás.

Cuando un personaje escribe en un chat que no estás viendo, aparece una burbuja con su avatar en el borde de la pantalla. Haz clic en ella para abrir ese chat, o en su X para descartarla. En un teléfono, varias burbujas se agrupan en una sola que puedes tocar.

## Conviene saber

Un chat de Conversation no usa el **First Message** (Primer mensaje) de la tarjeta de personaje ni su **Dialogue highlight color** (Color de resalte del diálogo) y **Message box color** (Color del cuadro de mensaje). El **Name display color** (Color del nombre) sigue coloreando el nombre encima de cada mensaje. Consulta [Dónde se muestran tus colores](../characters/colors-and-stats.md#where-your-colors-show).

## Solución de problemas

| Síntoma | Solución |
| --- | --- |
| Los personajes escriben demasiado | Desactiva **Mensajes autónomos**, pon **Do Not Disturb**, o marca más horas como ausente en los [horarios](schedules.md). |
| Un personaje responde todo en un grupo | Define quién habla en [Chats grupales](../chats/group-chats.md). |
| Un personaje olvida el chat anterior | Usa un modelo con una ventana de contexto más grande (cuánto texto lee a la vez), o añade datos clave a una entrada de lorebook. |
| Una selfie no se parece al personaje | Consulta [Selfies](selfies.md). |

Más ayuda: [Solución de problemas de Marinara Engine](../TROUBLESHOOTING.md).

<a id="related-features"></a>

## Guías relacionadas

- [Selfies](selfies.md): los personajes envían fotos generadas de sí mismos.
- [Llamadas de audio y video de Conversation](calls.md)
- [Juegos de mesa](table-games.md): inicia una partida con `/lastcard`, `/chess`, `/poker`, `/8ball`, `/tictactoe` o `/rps`.
- [Horarios de personajes y mensajes autónomos](schedules.md)
- [Perfiles de Conversation Mode](profiles.md)
- [Emojis, stickers y GIF personalizados](emoji-stickers-gifs.md)
- [Escenas: ramificar un Roleplay](../roleplay/scenes.md): iniciar una escena corta de Roleplay desde un chat.
- [Chats conectados](../chats/connected-chats.md)
