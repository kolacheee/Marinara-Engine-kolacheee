# Herramientas personalizadas y llamada a funciones

Una herramienta personalizada (también llamada función) permite que la IA ejecute una pequeña acción durante un chat. La acción puede devolver un texto fijo, llamar a una dirección web o ejecutar un script corto en el servidor. Úsala cuando quieras que la IA consulte o calcule algo en lugar de adivinarlo.

La llamada a funciones significa que la IA le pide a la app que ejecute una acción y luego usa el resultado en su respuesta. Marinara ya trae herramientas integradas, como las tiradas de dados, la búsqueda en el lorebook (libro de trasfondo) y las actualizaciones del estado del juego. Tus herramientas personalizadas funcionan junto a ellas. Una herramienta personalizada no se adjunta a una tarjeta de personaje. La activas para un chat, o la adjuntas a un agente (un ayudante que se ejecuta junto a tu chat).

> **Nota:** Las herramientas necesitan una conexión compatible con ellas. Las conexiones de suscripción de Claude y Grok ignoran las definiciones de herramientas, por lo que **Ajustes del chat** muestra un aviso y desactiva los controles de herramientas para ellas. Los comandos de texto y las etiquetas de dados siguen funcionando.

## Crear una herramienta

Antes de empezar: tus herramientas están en la página **Custom tools** (Herramientas personalizadas). Abre **Library → Custom tools** (Biblioteca → Herramientas personalizadas). La página enumera tus herramientas a la izquierda y permite editar la seleccionada a la derecha. También puedes iniciar una herramienta desde un chat con **Ajustes del chat → Llamada a funciones → Añadir funciones → Nueva función personalizada**. En el diseño clásico, las herramientas están en la sección **Functions** (icono de llave inglesa) del panel **Presets**. Si abres Marinara desde otro dispositivo, guarda primero el secreto de administrador en **Settings → Advanced → Security** (Configuración → Avanzado → Seguridad). Debe coincidir con el `ADMIN_SECRET` del servidor; consulta la [Referencia de configuración del servidor](../CONFIGURATION.md).

Para una primera prueba, elige **Resultado estático**: no necesita nada más.


<a id="creating-a-tool"></a>

1. Abre **Library → Custom tools** y haz clic en **New tool** (Nueva herramienta). Se abre un editor de herramientas en blanco.
2. Escribe un nombre en snake_case en minúsculas, como `check_weather`. Es el nombre exacto que usa la IA para llamarla. Empieza con una letra minúscula y luego usa letras minúsculas, números y guiones bajos.
3. Rellena **Description** (Descripción). Escríbela como una instrucción para la IA, porque la IA la lee para decidir cuándo llamar a la herramienta. Ejemplo: `Get the current weather for a city the user names.`
4. Añade los parámetros que necesite la herramienta (consulta [Añadir parámetros](#add-parameters)).
5. Elige un tipo en el menú desplegable **Tipo de ejecución**: **Resultado estático**, **Webhook** o **Script**. La descripción del tipo aparece debajo del menú desplegable.
6. Rellena el campo de ese tipo (consulta [Elegir un tipo de ejecución](#choose-an-execution-type)).
7. Haz clic en **Save** (Guardar). Aparece un destello verde **Saved** cerca del botón.

Reglas para nombres y descripciones:

- El nombre tiene de 1 a 100 caracteres. La descripción tiene de 1 a 500 caracteres.
- Dos herramientas no pueden compartir un nombre, y una herramienta no puede usar un nombre integrado como `roll_dice`, `update_game_state`, `set_expression`, `trigger_event`, `search_lorebook`, `web_search`, `web_fetch` o `update_about_me`. Un choque muestra un mensaje como `"your_name" is a reserved built-in tool name.`
- Si sales del editor con cambios sin guardar, un aviso ofrece **Keep editing** (Seguir editando), **Discard** (Descartar) o **Save & close** (Guardar y cerrar).

## Administrar tus herramientas

En la página **Custom tools**, cada herramienta de la lista muestra su nombre, su tipo y cuántos parámetros tiene, además de un interruptor de activar/desactivar. Haz clic en una herramienta para editarla.

- **Import** (Importar), encima de la lista, carga herramientas desde un archivo `.zip` o `.json`. Las herramientas Webhook y Script llegan desactivadas para que puedas revisarlas antes de activarlas.
- **Export all** (Exportar todo) guarda todas las herramientas en `marinara-functions.zip`. Si se incluye una dirección de webhook, Marinara te avisa primero, porque la dirección puede contener una clave.
- **⋯** en una herramienta (o haz clic en ella con el botón derecho) contiene **Export** (Exportar), **Select** (Seleccionar) y **Delete** (Eliminar).
- **Select**, encima de la lista, te permite elegir varias herramientas y luego **Export** o **Delete** desde la barra que hay debajo de la lista.

En el diseño clásico, el encabezado **Herramientas** tiene **Crear función**, **Importar funciones desde ZIP o JSON** y **Exportar funciones a ZIP**, y cada fila tiene **Editar la función** y **Eliminar herramienta**.

<a id="add-parameters"></a>

## Añadir parámetros

Los parámetros son las entradas que la IA envía cuando llama a tu herramienta. Cada uno tiene un nombre, un tipo, una marca de obligatorio y una descripción.

1. En el grupo **Parámetros**, haz clic en **Añadir parámetro**.
2. Escribe un nombre, como `city`.
3. Elige un tipo: `string`, `number`, `boolean`, `array` u `object`.
4. Activa **Required** (Obligatorio) si la IA siempre debe enviar este valor.
5. Escribe una descripción que le diga a la IA qué significa el valor, como `The city name to look up, such as Tokyo.`
6. Opcional: para un parámetro `string` o `number`, enumera los valores que puede enviar la IA en **Valores permitidos**. Escríbelos separados por comas, como `celsius, fahrenheit`, y pulsa Enter. Déjalo vacío para aceptar cualquier valor.

La IA ve la lista cuando llama a la herramienta. Si envía otro valor, Marinara rechaza la llamada e indica a la IA qué valores se permiten para que pueda volver a intentarlo. Las mayúsculas importan: `Celsius` no es `celsius`. Para quitar un valor, haz clic en la **×** junto a él. Al cambiar el tipo, se borra la lista.

> **Nota:** Los modelos Gemini no pueden leer una lista de números. Escribe también los números en la descripción para que la IA los conozca antes de su primera llamada.

Añade más filas con **Añadir parámetro**, o quita una fila con su botón de menos. Una fila con el nombre vacío se descarta al guardar.

Si parece que la IA nunca llama a una herramienta importada, puede que sus parámetros no sean válidos, y entonces la app omite la herramienta sin avisarte. Borra los parámetros y vuelve a añadirlos a mano.

<a id="choose-an-execution-type"></a>

## Elegir un tipo de ejecución

### Resultado estático

Una herramienta **Resultado estático** devuelve el mismo texto cada vez. No necesita ningún servicio externo. Su descripción dice **Devuelve una cadena fija cuando se llama.**

El único campo es **Resultado estático**, un cuadro de varias líneas. Si lo dejas vacío, la herramienta devuelve `OK`.

Ejemplo: una herramienta llamada `store_hours` sin parámetros y con este **Resultado estático**:

```text
We are open Monday to Friday, 9am to 5pm. We are closed on weekends.
```

Cuando la IA llama a `store_hours`, recibe ese texto junto con el nombre de la herramienta y cualquier argumento que haya enviado, y puede decirle al usuario tu horario.

### Webhook

Una herramienta **Webhook** envía la llamada a una dirección web y devuelve a la IA la respuesta de ese servicio. Un webhook es una dirección que acepta datos y devuelve datos. Su descripción dice **Sends a POST request to an external URL.**

El único campo es **Webhook URL**. La app envía una solicitud POST, que es una forma de enviar datos a un servicio web. El cuerpo es JSON, un formato de texto plano para datos estructurados, con esta forma:

```json
{ "tool": "your_tool_name", "arguments": { ... } }
```

Si activas **Include hidden chat context**, el cuerpo también incluye un valor `context`. El servicio responde con JSON o texto plano, y esa respuesta vuelve a la IA.

La dirección de un webhook suele contener un token secreto, así que después de guardar, **Webhook URL** muestra puntos en lugar de la dirección. Deja los puntos para conservar la dirección guardada, o reemplázalos por una nueva.

Ejemplo: una herramienta llamada `check_weather` con un parámetro obligatorio de tipo string llamado `city`, y esta **Webhook URL**:

```text
https://api.example.com/weather
```

Cuando la IA la llama con `city` ajustado a Tokyo, tu servicio consulta el clima y responde, y la IA usa la respuesta en su mensaje.

Límites:

- La respuesta tiene un límite de 512 KB.
- Cada llamada tiene un tiempo límite. El valor predeterminado es 60 segundos (`CUSTOM_TOOL_TIMEOUT_MS`).
- De forma predeterminada, solo se permiten direcciones `https://`. Las direcciones privadas y locales, como `localhost` o una dirección de red doméstica, están bloqueadas hasta que un administrador del servidor las permita. Consulta la [Referencia de configuración del servidor](../CONFIGURATION.md).
- Si la llamada falla o se agota el tiempo de espera, la IA recibe un resultado de error y el chat sigue adelante.

Si no funcionó: comprueba que la dirección empieza con `https://` y es accesible. Una dirección local sigue bloqueada a menos que el administrador la permita. Un servicio lento puede alcanzar el límite de 60 segundos.

### Script

Una herramienta **Script** ejecuta un fragmento corto de JavaScript en el servidor y devuelve el resultado. JavaScript es un lenguaje de programación común. Su descripción dice **Runs a JavaScript expression server-side.**

Las herramientas de tipo script están desactivadas de forma predeterminada. Si tu servidor no las ha activado, **Script** aparece atenuado en el menú desplegable **Tipo de ejecución**, y un aviso ámbar dice **Las herramientas Script están desactivadas en este servidor.** Para activarlas, el administrador del servidor añade esta línea al archivo `.env` del servidor. Marinara detecta el cambio por sí solo, así que no hace falta reiniciar (consulta [Interruptores de funciones](../settings/features.md#server-switches-in-env)); después, recarga la página.

```text
CUSTOM_TOOL_SCRIPT_ENABLED=true
```

Si la app del teléfono ejecuta Marinara en el propio teléfono, activa en su lugar **Run custom script tools** (Ejecutar herramientas de script personalizadas) en **Settings → Advanced → Custom script tools** (Configuración → Avanzado → Herramientas de script personalizadas). Se aplica al instante.

El único campo es **Cuerpo del script**. El script lee `args` (los valores que envió la IA) y debe hacer `return` de un resultado. Están disponibles `JSON`, `Math` y `Date`.

Ejemplo: una herramienta llamada `add_numbers` con dos parámetros obligatorios de tipo number llamados `x` e `y`, y este **Cuerpo del script**:

```js
const result = args.x + args.y;
return { sum: result };
```

Cuando la IA la llama con `x` ajustado a 2 e `y` ajustado a 3, la herramienta devuelve una suma de 5. Si el script lanza un error, la IA recibe un resultado de error.

Para seguir lo que hace un script, escribe en su consola con `console.log`, `console.info`, `console.debug`, `console.warn` o `console.error`:

```js
console.log("Adding", args);
```

La IA nunca ve esta salida. Puedes encontrarla en dos lugares:

- En el registro del servidor, con el nombre de la herramienta. `console.warn` y `console.error` generan una advertencia, que el registro muestra de forma predeterminada. Los otros tres solo aparecen en el nivel `debug`. Consulta [Niveles de registro](../CONFIGURATION.md#logging-levels).
- Junto al error en los **Fallos recientes** de la herramienta, si la llamada falló. Consulta [Ver cómo funciona una herramienta en tus chats](#see-how-a-tool-does-in-your-chats).

Marinara conserva las primeras 20 entradas de cada llamada y hasta 512 caracteres de cada entrada, incluso cuando el script lanza un error o alcanza su límite de tiempo. `args` y `context` pueden contener texto de tu chat, así que revisa el registro antes de compartirlo.

Un script ejecuta código real en tu servidor, dentro de un sandbox (un área aislada que limita lo que el código puede hacer):

- Sin acceso a la red ni a archivos.
- Sin acceso a las variables de entorno ni a los secretos del servidor.
- Un tiempo límite. El valor predeterminado es 60 segundos.

El sandbox no es un aislamiento completo del sistema operativo. Alguien que pueda crear herramientas todavía podría escribir un script que desperdicie CPU o memoria. Activa las herramientas de tipo script solo en servidores en los que confíes, y ten cuidado con los scripts escritos por otras personas.

Si no funcionó: cuando **Script** esté atenuado, pide al administrador que ponga `CUSTOM_TOOL_SCRIPT_ENABLED=true` y luego recarga la página. Si Marinara se ejecuta en tu teléfono, activa **Run custom script tools** en su lugar.

### Incluir contexto oculto del chat

Las herramientas **Webhook** y **Script** pueden recibir datos adicionales del chat que la IA no ve como entradas de la herramienta. Activa **Include hidden chat context** en el editor de herramientas (desactivado de forma predeterminada). Tu herramienta recibe entonces un valor `context` que puede incluir:

- el modo del chat
- el nombre de la persona activa y los nombres de los personajes
- las variables guardadas del chat
- en el modo Game, el estado del juego

Esto permite que una herramienta personalice su resultado sin que la IA tenga que pasar todos esos datos.

## Activar herramientas en un chat

Crear una herramienta no hace que la IA la use. También tienes que activar el uso de herramientas en el chat.

1. Abre un chat y luego abre **Ajustes del chat**.
2. Abre la sección **Llamada a funciones** (icono de llave inglesa).
3. Activa **Permitir que el modelo use herramientas**. Su descripción dice **Allow AI to call functions (dice rolls, game state, etc.)**. Está desactivado de forma predeterminada en un chat nuevo.
4. Comprueba que funciona: pregúntale a la IA algo que responda tu herramienta, como "What are your store hours?" para el ejemplo `store_hours`. La respuesta debería usar el texto de la herramienta.

Con **Permitir que el modelo use herramientas** activado y nada añadido debajo, el chat puede usar todas las herramientas habilitadas globalmente que admita: las herramientas integradas más cada herramienta personalizada cuyo interruptor esté activado en **Library → Custom tools**. Los chats de Game también necesitan **Let the GM search lore** (Permitir que el GM busque trasfondo) para `search_lorebook`.

> **Nota:** Algunas herramientas integradas siguen desactivadas hasta que las marcas, incluso con **Permitir que el modelo use herramientas** activado. Una de ellas es `web_fetch`, porque permite que la IA elija qué dirección web leer. Las herramientas de Spotify funcionan igual.

Para limitar un chat a un conjunto elegido:

1. Haz clic en **Añadir funciones**. Se abre un selector con un cuadro de búsqueda que solo coincide con los nombres de las herramientas.
2. Marca las herramientas que quieras. La lista mezcla herramientas integradas y personalizadas.
3. Haz clic en **Añadir seleccionadas**.

Una vez que añades herramientas, solo esas herramientas funcionan en ese chat. **Nueva función personalizada**, el botón debajo de **Añadir funciones**, abre el editor para una herramienta nueva.

Los chats de Game pueden usar una conexión independiente para planificar herramientas. Consulta [Planificación opcional de herramientas y búsquedas de trasfondo](../game/getting-started.md#optional-tool-planning-and-lore-searches) para conocer su coste y funcionamiento.

Si no funcionó: confirma que **Permitir que el modelo use herramientas** está activado, que la herramienta está en la lista del chat si añadiste herramientas específicas y que el interruptor de la herramienta en **Library → Custom tools** está activado. Una **Description** más clara y descripciones de parámetros más claras ayudan a la IA a decidir cuándo llamarla.

## Adjuntar herramientas a un agente

También puedes darle una herramienta a un agente en lugar de a un chat.

1. Abre **Library → Agents** (Biblioteca → Agentes) y abre un agente.
2. Abre su grupo **Herramientas / llamadas a funciones**.
3. Activa las herramientas que puede usar ese agente.

Sigues teniendo que activar **Permitir que el modelo use herramientas** en la sección **Llamada a funciones** del chat. El pie del editor del agente te lo recuerda. Para los agentes en general, consulta [Crear agentes personalizados](../agents/custom-agents.md).

<a id="see-how-a-tool-does-in-your-chats"></a>

## Ver cómo funciona una herramienta en tus chats

Marinara puede contar cuántas veces la IA llama a cada herramienta personalizada y cuántas llamadas fallan. Úsalo para averiguar si la IA envía valores incorrectos o si falla la herramienta.

1. Ve a **Configuración → Avanzado → Lorebooks** y activa **Estadísticas de lorebooks y herramientas**. Está desactivado de forma predeterminada y solo se cuentan las llamadas que se hacen mientras está activado.
2. Usa la herramienta en un chat o mediante un agente.
3. Abre **Biblioteca → Herramientas personalizadas** y haz clic en la herramienta. El grupo **Uso** al final del editor muestra **Llamadas**, **Llamadas fallidas** y **Última llamada**.

**Fallos recientes** enumera los últimos cinco errores, del más reciente al más antiguo. Cada uno muestra la hora y los argumentos, que son los valores que envió la IA. Los argumentos largos se recortan. Si un script escribió en su consola antes de fallar, haz clic en **Salida de la consola** para leerla. En la lista de herramientas, las que tienen llamadas fallidas lo indican en rojo, como **Llamadas fallidas: 2 de 9**.

Un error que empieza con `Invalid arguments` significa que la IA envió valores incorrectos, así que la herramienta no se ejecutó. Describe los parámetros con más claridad o desactiva **Obligatorio** para un valor del que la herramienta pueda prescindir. Luego haz clic en **Borrar estadísticas** para reiniciar los recuentos.

Al eliminar una herramienta, se eliminan sus estadísticas. Una herramienta exportada no las incluye.

El registro del servidor también recibe una advertencia por cada llamada fallida, incluso con el interruptor desactivado. La advertencia indica el nombre de la herramienta, su tipo y el error, pero nunca la dirección de un webhook. Los argumentos solo aparecen en el registro en el nivel `debug`. Consulta [Niveles de registro](../CONFIGURATION.md#logging-levels).

## Exportar e importar herramientas

- Para exportar una herramienta, ábrela y elige **Exportar** en el menú **⋯** de la parte superior del editor, o elige **Exportar** en el menú **⋯** de la herramienta en la lista. Esto guarda un archivo `.json`.
- Para exportar todas las herramientas, haz clic en **Exportar todo** encima de la lista.
- Para importar, haz clic en **Importar** encima de la lista y elige un archivo `.json` o `.zip`. Un mensaje informa cuántas herramientas se importaron.

En el diseño clásico son **Exportar herramienta**, **Exportar funciones a ZIP** e **Importar funciones desde ZIP o JSON**.

Una exportación omite cada **Webhook URL** guardada. Después de importar una herramienta webhook, introduce su dirección de nuevo.

Las herramientas webhook y script importadas siempre se guardan desactivadas, con **Include hidden chat context** desactivado, aunque el archivo pida cualquiera de las dos cosas. Después, Marinara muestra el tipo, la dirección del webhook y los permisos que pedía el archivo. Abre cada herramienta importada, revísala y actívala solo si confías en ella. Las herramientas estáticas conservan el estado de activación importado.

Una importación omite cualquier herramienta cuyo nombre choque con una herramienta existente o integrada. Los paquetes de agentes no incluyen herramientas personalizadas: expórtalas y revísalas por separado, y luego adjúntalas después de importar el agente.

## Guías relacionadas

- [Crear agentes personalizados](../agents/custom-agents.md)
- [Integración con Home Assistant](../integrations/home-assistant.md)
- [Server Configuration Reference](../CONFIGURATION.md)
