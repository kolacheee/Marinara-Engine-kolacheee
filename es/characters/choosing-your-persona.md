# Cómo elegir tu persona en un chat

Cada chat tiene su propia persona, la tarjeta de personaje que te representa. Puedes elegirla en Ajustes del chat, al crear el chat o con un selector rápido cerca del cuadro de mensaje.

Antes de empezar: crea una persona. Consulta [Personas](personas.md).

La elección solo se aplica a ese chat, así que distintos chats pueden usar distintas personas. Elige **None** (Ninguna) para no usar persona. La IA entonces te llama "User" y no recibe datos de persona. Esto se aplica en Conversation, Roleplay y Game Mode.

## Cambiar rápidamente en un chat abierto

Esta es la forma más rápida. En una computadora, el botón de persona es el pequeño botón de avatar redondo cerca del cuadro de mensaje. Su tooltip (texto de ayuda) muestra el nombre de la persona actual, o **Elegir persona** cuando no hay ninguna establecida (el botón muestra entonces el icono de una persona). En el menú abierto, la fila **Ninguna** dice **No hay ninguna persona seleccionada**.

1. Haz clic en el botón de avatar. Se abre un menú titulado **Personas**.
2. Haz clic en una persona para cambiar al instante, o haz clic en **None** para no usar persona.

Las personas se agrupan por carpeta. Las que no tienen carpeta aparecen bajo **Sin agrupar**. **Nueva persona**, al final de la lista, crea una sin salir del chat: escribe un nombre y selecciona **Crear persona**. La nueva persona pasa a ser la de este chat y sigues en él. Selecciona **Editar detalles** en el mensaje que aparece para abrir su página y completarla.

En un teléfono, el cambio de persona comparte un menú con el cambio de modelo. Toca el botón **Modelo y persona** cerca del cuadro de mensaje (muestra la inicial de tu persona, o el icono de una persona cuando no hay ninguna establecida) y luego abre la pestaña **Personas**. La pestaña **Modelos** está en el mismo menú.

Cambiar de persona en mitad de un chat no reescribe los mensajes anteriores. Cada mensaje que ya enviaste conserva la persona con la que se envió.

## Desde Ajustes del chat

1. Abre **Ajustes del chat** desde el botón de la parte superior derecha del chat, salvo que lo hayas movido.
2. Busca la sección **Persona**. Su texto de ayuda empieza con "Your persona defines who you are in this chat."
3. Haz clic en **Elegir persona**. El botón muestra **Cambiar persona** una vez que hay una persona establecida. Antes de eso, la sección dice "No persona selected."
4. Busca en el selector (marcador de posición **Search personas**, Buscar personas) y haz clic en una persona.

Para quitar la persona, haz clic en la X que está a su lado, o elige **None** en el selector.

Si no funcionó: solo puedes elegir personas que ya hayas creado. Crea una primero, o usa **Crear tu persona** desde el selector (consulta [Configuración del jugador](interactive-onboarding.md)).

En Game Mode esta sección describe tu grupo dentro del juego, pero aún usa la etiqueta **Persona**.

<a id="color-your-name-in-messages"></a>

### Colorear tu nombre en los mensajes

En un chat de Roleplay, la sección **Persona** tiene **Colorear el nombre de la persona en el texto**. Aplica el color del nombre de tu persona a su nombre, su nombre visible en Conversation y sus **Other names** (Otros nombres) dentro de los mensajes. Hasta que lo cambies, sigue **Colorear los nombres de personajes en el texto** en la sección **Personajes**. Un personaje del chat con el mismo nombre conserva su propio color. Para que se vea, tu persona necesita un color de nombre en la sección **Colors** (Colores) del Persona Editor.

<a id="send-only-your-public-summary"></a>

### Enviar solo tu resumen público

En un chat de Roleplay, la sección **Persona** también tiene **Enviar resumen público**. Actívalo para que los personajes no conozcan los secretos de tu persona: cada respuesta recibe entonces el nombre y el **Resumen público** de tu persona en lugar de su **Descripción**, **Personalidad**, **Trasfondo**, **Apariencia**, **Escenario** y **Diálogo de ejemplo**. Tus atributos RPG se siguen enviando. Está desactivado de forma predeterminada y se configura para cada chat.

- Una persona con el **Resumen público** vacío se envía completa.
- Suplantar sigue leyendo tu persona completa, porque ahí el modelo escribe como tú.
- Los agentes siguen su propia fuente de **Persona**. Consulta [Otros ajustes](../agents/custom-agents.md#other-settings).
- Las macros como `{{persona}}` o `{{personaBackstory}}` en un preset siguen enviando lo que nombran. El interruptor cambia el marcador **Persona** del preset. Consulta [Presets](../prompts/presets.md).

Consulta [Tarjeta](personas.md#card) para saber qué escribir en **Resumen público**.

## Cuando creas un chat

La página de configuración de un chat nuevo tiene un campo **Tu persona**. Usa el mismo selector con búsqueda y una opción **Ninguna**. En la página **Nueva partida**, está bajo **Grupo**, y el chat conserva esa elección.

En un chat de Roleplay o Conversation, el selector también puede ofrecer **Crear tu persona**, que hace las preguntas de la tarjeta de personaje y crea una persona. Consulta [Configuración del jugador](interactive-onboarding.md).

## Jugar como un personaje

Para usar una tarjeta de personaje como tu identidad, activa **Show characters in Persona pickers** (Mostrar personajes en los selectores de persona) en **Configuración → Chateando → Cuadro de mensaje**. Los selectores muestran entonces un grupo **Play as a character** (Jugar como un personaje) que enumera tus personajes.

## Guías relacionadas

- [Personas](personas.md)
- [Configuración del jugador](interactive-onboarding.md)
- [Descripción general de Chat Settings](../chats/chat-settings.md)
