# Organizar las conexiones

Esta guía explica cómo mantener ordenadas tus conexiones y tus modelos en la página **Connections** (Conexiones) (**Library → Connections**, Biblioteca → Conexiones): marcar con estrella, ordenar, editar, quitar, Shuffle, las carpetas y la exportación. Para añadir una cuenta, consulta [Conectarse a un proveedor de IA](connecting-to-a-provider.md).

## La lista de conexiones

Debajo de **Modelo principal**, la página muestra una tarjeta por conexión. Cada tarjeta enumera los modelos que marcaste con estrella, con **Explorar los … modelos** y **Clave, dirección, saldo ›** en la parte inferior. **En este dispositivo** contiene [Sidecar](local-model.md), el modelo integrado, y los demás componentes que Marinara ejecuta en su propia computadora. Una fila de modelo muestra su nombre e insignias como la tarea que hace —**Main** (Principal), **Agents** (Agentes), **Images** (Imágenes)—, **ajustado** para un modelo con ajustes propios, su precio o **Plan** para los modelos incluidos en una suscripción. Una conexión local o autoalojada también puede mostrar **Default** (Predeterminado), que dice "Whatever model the server has loaded" (El modelo que tenga cargado el servidor) y no tiene estrella. Consulta [Usar el modelo que tenga cargado el servidor](local-self-hosted.md#use-whatever-model-the-server-has-loaded).

Encima de las tarjetas aparecen más herramientas a medida que crece tu lista:

- **Search connections and models** (Buscar conexiones y modelos) filtra la lista a medida que escribes. Aparece cuando tienes unos ocho modelos o tres conexiones.
- **All kinds** (Todos los tipos) limita la lista a conexiones de **Chat**, **Images** (Imágenes), **Video** o **Voice** (Voz). Aparece cuando tienes más de un tipo.
- **Por conexión** / **Por carpeta** aparece cuando creas una carpeta (consulta [Carpetas](#folders)).

Algunas conexiones llegan a modelos de varios creadores, como NanoGPT o un proxy. Sus modelos se agrupan bajo encabezados como **via NanoGPT**.

### Acciones de la conexión

Haz clic en **⋯** en la fila de una conexión:

| Acción | Qué hace |
| --- | --- |
| **Edit connection** (Editar cuenta) | Abre sus ajustes: **Name** (Nombre), **Address** (Dirección), **API key** (clave de API), **Use this connection** (Usar esta cuenta), que permite desactivarla sin borrarla, **Usage and balance** (Uso y saldo) y **More options** (Más opciones), que contiene **Requests per minute** (Solicitudes por minuto) y **Parallel requests** (Solicitudes en paralelo). La clave y la dirección se comprueban mientras escribes. Las conexiones que no se pueden comprobar así, como los servicios con inicio de sesión y los de medios, tienen un botón **Test connection** (Probar cuenta) en su lugar. **Delete connection** (Borrar cuenta) está en el menú **⋯** del editor. |
| **Replace key** (Reemplazar clave) | Pega una clave nueva. Si la clave antigua está en otras conexiones, Marinara pregunta si también quieres actualizarlas. |
| **Add model** (Añadir modelo) | Abre la lista de modelos de la conexión. |

Para borrar una conexión, abre **Edit connection**, haz clic en **⋯** en la parte superior y elige **Delete connection**. En el diseño clásico, **Delete connection** está en la parte inferior de la ventana. Marinara te pide que confirmes y enumera lo que usa sus modelos en **Used by** (Lo usa): chats, agentes, modelos y tareas. Haz clic en **Delete with its N models** (Borrar con sus N modelos) para quitar la conexión y sus modelos. Después, esos chats y esas tareas necesitan otro modelo. Si un modelo no se puede quitar, el editor lo enumera en **This connection still has models. Remove these first:** (Esta conexión todavía tiene modelos. Quita estos primero:). Abre cada uno y quítalo.

### Iconos de proveedor

Cada conexión muestra el icono de su servicio. Los iconos vienen con Marinara y nunca se cargan desde internet. Una dirección personalizada muestra el icono de un servidor o una pasarela conocidos cuando su dirección o su nombre contiene uno, por ejemplo Ollama, LM Studio, KoboldCpp, Bifrost o LiteLLM. Si no, muestra la primera letra de su nombre. En el diseño clásico puedes elegir el tuyo: haz clic en la imagen de una cuenta y luego elige el logotipo de un servicio, sube una imagen o usa letras.

## Modelos con estrella

Una estrella marca los modelos que quieres encontrar rápido. Los modelos con estrella aparecen en **Starred** (Con estrella), cerca de la parte superior de cada selector de modelos: las ventanas **Model for** (Modelo para) de la página **Tareas**, **Model for this chat** (Modelo para este chat) y los campos de modelo de **Chat settings** (Ajustes del chat) y del editor de agentes.

Para marcar un modelo con estrella, haz clic en la estrella de su fila o en la lista **Add model** de la conexión. Darle una tarea a un modelo también lo guarda.

Para quitarle la estrella a un modelo, haz clic de nuevo en su estrella. Marinara quita el modelo y muestra **Undo** (Deshacer) durante unos segundos. El modelo se queda, sin su estrella, cuando un chat lo usa, tiene una tarea en la página **Tareas**, tiene sus propios ajustes o es el último modelo de su conexión. El mensaje indica el motivo.

## Editar y quitar un modelo

Haz clic en una fila de modelo para abrir **Edit model** (Editar modelo), con todos sus ajustes. **Export model** (Exportar modelo) lo guarda en un archivo (consulta [Exportar e importar](#export-and-import)). Para darle una tarea a un modelo, haz clic en esa tarea en la página **Tareas** (**Tareas ›** debajo de **Modelo principal**) y elígelo allí.

En una computadora, puedes arrastrar una fila de modelo sobre un chat para usar ese modelo en el chat.

### Acciones del modelo

Haz clic en **⋯** al final de una fila de modelo, o haz clic derecho en la fila:

| Acción | Qué hace |
| --- | --- |
| **Abrir** | Abre los ajustes del modelo. |
| **Duplicar** | Hace una copia completa con los mismos ajustes. Permaneces en la lista; el mensaje de confirmación tiene **Abrir**. |
| **Mover a una carpeta** | Pone el modelo en una carpeta (consulta [Carpetas](#folders)). Cuando está en una, el nombre de la carpeta aparece después entre paréntesis. |
| **Move to connection…** (Mover a la cuenta…) | Mueve el modelo a otra conexión. Después usa la clave de esa conexión. Su nombre, su imagen, sus tareas y sus chats se mueven con él, y las opciones del servicio se restablecen. |
| **Make default for…** (Hacer predeterminado para…) | Le da una tarea al modelo, igual que elegirlo en la página **Tareas**. Una marca de verificación muestra las tareas que ya tiene. |
| **Move to account…** (Mover a la cuenta…) | Mueve el modelo a otra cuenta. Después usa la clave de esa cuenta. Su nombre, su imagen, sus tareas y sus chats se mueven con él, y las opciones del servicio se restablecen. |
| **Move to folder** (Mover a una carpeta) | Pone el modelo en una carpeta (consulta [Carpetas](#folders)). |
| **Duplicate** (Duplicar) | Hace una copia completa con los mismos ajustes y la abre. |
| **Add to Shuffle** (Añadir a Shuffle) / **Remove from Shuffle** (Quitar de Shuffle) | Consulta [Shuffle](#shuffle). Un modelo del grupo muestra una etiqueta **Shuffle** en su fila. |
| **Export** (Exportar) | Guarda el modelo en un archivo. |
| **Remove** (Quitar) | Borra el modelo después de que confirmes. La confirmación enumera lo que lo usa. |

<a id="folders"></a>

## Carpetas

Las carpetas agrupan tus modelos, por ejemplo **RP** y **Work**. Un modelo está en una sola carpeta.

1. Haz clic en **⋯** en un modelo y elige **Move to folder**.
2. Elige una carpeta, o haz clic en **New folder…** (Nueva carpeta…), escribe un nombre y haz clic en **Create** (Crear).
3. Para ver tus carpetas, cambia **By connection** (Por conexión) a **By folder** (Por carpeta) en el menú junto al de orden.

En **By folder**, cada carpeta enumera sus modelos con el nombre de su conexión, y los modelos que no están en ninguna carpeta aparecen en **Not in a folder** (Sin carpeta). Haz clic en **⋯** en una carpeta, o haz clic derecho en ella, para cambiarle el nombre o borrarla. El mismo menú tiene **Nueva subcarpeta** y **Mover carpeta**: las carpetas pueden contener otras carpetas; consulta [Carpetas dentro de carpetas](../characters/library-organization.md#folders-inside-folders). Una carpeta dentro de otra se muestra en su interior. Borrar una carpeta conserva sus modelos: estos y sus subcarpetas se mueven a la carpeta superior o a **Not in a folder**. El panel clásico muestra las mismas carpetas y también te permite darles un icono y un color.

## Shuffle

Shuffle permite que un chat elija un modelo distinto cada vez que escribe una respuesta. Úsalo para repartir las solicitudes entre varios servicios o modelos.

1. Haz clic en **⋯** en cada modelo que quieras en el grupo y elige **Add to Shuffle**.
2. En un chat, abre **Model for this chat** desde la entrada del chat, o **Chat settings → Connection → Model** (Ajustes del chat → Conexión → Modelo), y elige **Shuffle** (Aleatorio).

Entonces cada respuesta elige un modelo al azar de tu grupo de Shuffle.

<a id="pick-some-models-more-often"></a>

### Elegir algunos modelos con más frecuencia

Todos los modelos del grupo tienen la misma probabilidad, salvo que les asignes pesos. Usa pesos cuando quieras que un modelo escriba la mayoría de las respuestas y los demás aporten variedad.

1. Abre **Configuración → Avanzado → Tiempos de espera y reintentos** y activa **Shuffle ponderado**. También puedes buscar `weighted` en Configuración.
2. En un chat, abre **Modelo para este chat** y elige **Aleatorio**.
3. Escribe un peso en el cuadro junto a cada modelo del grupo y luego pulsa <kbd>Enter</kbd> o haz clic fuera del cuadro.

La probabilidad de un modelo es su peso dividido entre la suma de todos los pesos. Con pesos de 1, 4 y 2, los tres modelos escriben en promedio 1, 4 y 2 de cada 7 respuestas. El porcentaje junto a cada cuadro muestra esa proporción. Un modelo pendiente de revisión, o cuya conexión está desactivada o necesita una clave, muestra **Omitido** en lugar de un porcentaje, porque Shuffle no lo elige. Pasa el puntero sobre **Omitido** para ver el motivo.

Un modelo nuevo empieza en 1. El peso puede ser cualquier número entre 0,001 y 1.000. Un número fuera de ese intervalo se ajusta al límite más cercano, así que 0 pasa a ser 0,001. Una proporción inferior al 0,1% se muestra como `<0.1%`. Para sacar un modelo del grupo, desmárcalo. Al desactivar **Shuffle ponderado**, los pesos se conservan pero no se usan, y todos los modelos vuelven a tener la misma probabilidad.

Si el modelo que eligió una respuesta falla y **Main** tiene un modelo **If it fails** (Si falla), ese modelo escribe la respuesta en su lugar. Un aviso nombra el modelo que falló y un motivo breve, como "key rejected", "rate limited" o "not found", con el código de error cuando el servicio lo envía. La respuesta conserva una pequeña etiqueta **Fallback** (Respaldo). Tócala, o pasa el puntero sobre ella, para volver a ver esa misma línea.

Una elección en **Model for this chat** cambia solo ese chat. Para cambiar el modelo de los chats nuevos, haz clic en **Modelo principal** en la parte superior de la página Connections.

## En el diseño clásico

El panel Connections clásico tiene algunas herramientas más. Cámbialo con **New layout** (Nueva distribución) en **Settings → Appearance → Theme** (Configuración → Apariencia → Tema), y vuelve al diseño nuevo de la misma forma. Ambos diseños usan las mismas conexiones.

- **⋯** en un modelo también tiene **Change picture** (Cambiar imagen).
- **⋯** en una conexión también tiene **Test** (Probar), **Select models** (Seleccionar modelos; mueve o borra varios a la vez), **Duplicate** y **Turn off** (Desactivar) / **Turn on** (Activar).
- **More actions** (Más acciones; tres puntos), en la parte superior del panel, tiene **Fold all connections** (Plegar todas las conexiones), **Open all connections** (Abrir todas las conexiones), **Show only Off or Needs key** (Mostrar solo las conexiones desactivadas o sin clave) y **Show cost badges** (Mostrar insignias de costo).

<a id="export-and-import"></a>

## Exportar e importar

Puedes exportar conexiones a un archivo para hacer una copia de seguridad o pasarlas a otra instalación, y luego importarlas más tarde.

> **Advertencia:** Las exportaciones nunca incluyen las API keys. Después de importar, abre cada conexión y vuelve a escribir su clave. Nunca compartas una clave con nadie.

- **Exportar un modelo:** ábrelo con **Edit model** y haz clic en **Export model** (Exportar modelo).
- **Exportarlo todo:** haz clic en **Export all connections** (Exportar todas las conexiones), el icono de subida junto a **Import** (Importar), en la parte superior de la página Connections. Marinara te recuerda que el archivo no contiene claves. Haz clic en **Export**.
- **Importar:** haz clic en **Import** en la parte superior de la página Connections. Suelta uno o más archivos (`.json`, `.jsonl` o `.zip`) sobre la ventana, o haz clic para buscarlos. Esto incluye el `marinara-connections.zip` que exportaste. Cada conexión importada tiene una clave vacía hasta que la rellenas.

Un solo modelo se descarga como un archivo `.connection.json`. Varios se descargan juntos como `marinara-connections.zip`. Las estrellas se incluyen. El catálogo de modelos del servicio no se incluye, así que se vuelve a cargar la primera vez que abres los modelos de la conexión.

## Guías relacionadas

- [Conectarse a un proveedor de IA](connecting-to-a-provider.md)
- [Descripción general de Chat Settings](../chats/chat-settings.md)
