# Interruptores de funciones

Algunos comportamientos del servidor son opcionales. Todos los interruptores empiezan desactivados excepto **Recuperar mensajes de chat eliminados**, que empieza activado para que puedas recuperar un mensaje eliminado con **Deshacer**. Están en distintos lugares de **Configuración**:

- **Selecciones estables del lorebook**, **Estadísticas de lorebooks y herramientas** y **Vectores activado para los lorebooks nuevos**: **Configuración → Avanzado → Lorebooks**.
- **Reintentar llamadas fallidas al proveedor** y **Shuffle ponderado**: **Configuración → Avanzado → Tiempos de espera y reintentos**.
- **Recuperar mensajes de chat eliminados**: **Configuración → Datos → Eliminados recientemente**.

O busca el nombre del interruptor en Settings: cada interruptor tiene su propio resultado.

Los cambios se aplican de inmediato. No hace falta reiniciar el servidor ni recargar la página.

<a id="overview"></a>

<a id="switches-at-a-glance"></a>

## Los interruptores de un vistazo

Esta es la lista única de interruptores. Las demás guías enlazan aquí.

| Interruptor | Valor predeterminado | Dónde está en Configuración | Variable de entorno | Requiere reinicio |
| --- | --- | --- | --- | --- |
| **Selecciones estables del lorebook** | Desactivado | **Configuración → Avanzado → Lorebooks** | `LOREBOOK_STABLE_GROUP_WINNERS` | No |
| **Reintentar llamadas fallidas al proveedor** | Desactivado | **Configuración → Avanzado → Tiempos de espera y reintentos** | `PROVIDER_RETRY_TRANSIENT_ERRORS` | No |
| **Estadísticas de lorebooks y herramientas** | Desactivado | **Configuración → Avanzado → Lorebooks** | ninguna | No |
| **Recuperar mensajes de chat eliminados** | Activado | **Configuración → Datos → Eliminados recientemente** | ninguna | No |
| **Vectores activado para los lorebooks nuevos** | Desactivado | **Configuración → Avanzado → Lorebooks** | `LOREBOOK_NEW_BOOK_VECTORS` | No |
| **Shuffle ponderado** | Desactivado | **Configuración → Avanzado → Tiempos de espera y reintentos** | ninguna | No |

"Requiere reinicio" se refiere tanto al interruptor como a su variable: un cambio en Settings se aplica al instante, y un cambio en la variable en `.env` se aplica en cuanto Marinara lee el archivo (consulta [Reinicio o recarga en caliente](../CONFIGURATION.md#restart-or-hot-reload)). Las claves de los ajustes se enumeran en [Interruptores](#switches).

<a id="server-switches-in-env"></a>

## Interruptores del servidor en .env

No son interruptores de funciones, pero activan código de otras personas o una función del servidor, así que suelen generar preguntas junto con ellos. Todos están desactivados de forma predeterminada y solo se configuran en `.env`.

| Variable | Qué habilita | Requiere reinicio |
| --- | --- | --- |
| `CUSTOM_TOOL_SCRIPT_ENABLED` | El tipo **Script** en el editor de herramientas personalizadas. Consulta [Herramientas personalizadas](../extending/custom-tools.md#script). | No |
| `ENABLE_EXTERNAL_EXTENSIONS` | El interruptor **Permitir importaciones de extensiones de terceros** en **Configuración → Avanzado → Seguridad**. Consulta [Extensiones personales](../extending/personal-extensions.md#allow-third-party-imports). | No |
| `ENABLE_CUSTOM_AGENT_REPOS` | Repositorios de agentes de GitHub en **Biblioteca → Agentes → Fuentes personalizadas**, con **Permitir importaciones de agentes personalizados** activado. | No |
| `MULTIPLAYER_ENABLED` | Salas multijugador. Consulta [Multijugador opcional](../CONFIGURATION.md#optional-multiplayer). | Sí |

"No" significa que Marinara detecta el cambio en `.env` por sí solo. Recarga la página después para que la app lo vea. Si el observador de `.env` está desactivado (`MARINARA_ENV_WATCH=0`), reinicia en su lugar.

<a id="switches"></a>

## Interruptores

<a id="stable-lorebook-picks"></a>

### Reutilizar las selecciones de grupos de lorebooks

Clave: `stableLorebookGroupPicks`. Variable de entorno: `LOREBOOK_STABLE_GROUP_WINNERS`.

Activado: un grupo de inclusión del lorebook conserva el mismo ganador en un chat mientras no cambien los candidatos coincidentes. Otros chats y otros conjuntos de candidatos pueden elegir de otra forma.

Desactivado: se vuelve a sortear el ganador en cada generación.

<a id="retry-failed-provider-calls"></a>

### Reintentar los errores de conexión del proveedor

Clave: `providerRetry`. Variable de entorno: `PROVIDER_RETRY_TRANSIENT_ERRORS`.

Activado: se reintenta una conexión rechazada o inaccesible, o un error de puerta de enlace 502/503, como máximo dos veces tras una breve espera aleatoria, y solo antes de recibir texto. Nunca se reintenta un 504 ni una conexión interrumpida. Si la conexión tiene fallback, Marinara no reintenta la conexión y usa el fallback de inmediato.

Desactivado: solo se reintentan los límites de frecuencia.

### Estadísticas de lorebooks y herramientas

Clave: `usageAndActivationStats`. Sin variable de entorno.

Activado: después de que una respuesta se guarda correctamente, Marinara registra qué entradas del lorebook se activaron, para que puedas ordenar y filtrar las entradas por uso en el editor del lorebook. El texto añadido con **Continuar** no añade registros de activación.

Marinara también cuenta cuántas veces se llama a cada herramienta personalizada y cuántas veces falla una llamada. El editor de herramientas muestra los recuentos y los últimos cinco errores. Consulta [Ver cómo funciona una herramienta en tus chats](../extending/custom-tools.md#see-how-a-tool-does-in-your-chats).

Desactivado: no se registra nada, y los editores de lorebooks y de herramientas ocultan sus estadísticas.

<a id="keep-deleted-conversation-messages"></a>

### Recuperar mensajes de chat eliminados

Clave: `messageTrash`. Sin variable de entorno.

Activado (el valor predeterminado): los mensajes de chat eliminados van a la pestaña **Papelera** de la búsqueda del chat, y el aviso **Mensaje movido a la papelera** ofrece **Deshacer**. Usa **Restaurar** en la pestaña Papelera dentro de un plazo de 30 días; después se eliminan para siempre. Los mensajes de Game y las eliminaciones por reversión siguen siendo permanentes.

Desactivado: los mensajes eliminados se borran de inmediato.

### Vectores activado para los lorebooks nuevos

Clave: `newLorebookVectors`. Variable de entorno: `LOREBOOK_NEW_BOOK_VECTORS`.

Activado: un lorebook nuevo empieza con **Vectores** activado, para que sus entradas puedan vectorizarse y encontrarse por su significado de inmediato.

Desactivado: un lorebook nuevo empieza con **Vectors** desactivado. Las palabras clave siguen funcionando, y puedes activar **Vectors** en el lorebook más adelante.

Este interruptor solo establece el valor inicial de los lorebooks creados sin un valor propio de **Vectores**: **Crear lorebook**, que muestra el interruptor para que puedas cambiarlo para ese libro, las importaciones cuyo archivo no tiene un ajuste propio y los libros creados por Game Mode o Lorebook Keeper. Los lorebooks existentes conservan su propio ajuste. Los lorebooks que crea Professor Mari ya empiezan con **Vectores** activado.

### Shuffle ponderado

Clave: `weightedShuffle`. Sin variable de entorno.

Activado: cada modelo del grupo de Shuffle tiene un peso, y los modelos con más peso se eligen con mayor frecuencia. Los campos de peso aparecen junto a los modelos en la lista de Shuffle del selector de modelos de un chat. Consulta [Elegir algunos modelos con mayor frecuencia](../connections/organizing-connections.md#pick-some-models-more-often).

Desactivado: todos los modelos del grupo tienen la misma probabilidad. Los pesos guardados se conservan.

## Prioridad

1. **Variable de entorno.** Cuando la variable del interruptor está definida, tiene prioridad sobre el interruptor guardado, tanto si activa la función como si la desactiva. Settings muestra el interruptor bloqueado con el nombre de la variable. Un valor vacío cuenta como no definido.
2. **Interruptor guardado.** El valor guardado en Settings, en el lugar indicado en la tabla de [Descripción general](#overview).
3. **Valor predeterminado.** Desactivado, excepto **Recuperar mensajes de chat eliminados**, que está activado.

| Variable | Controla | Valores |
| --- | --- | --- |
| `LOREBOOK_STABLE_GROUP_WINNERS`   | Reutilizar las selecciones de grupos de lorebooks   | `true`, `1`, `yes` u `on` lo activan. Cualquier otro valor lo desactiva. |
| `PROVIDER_RETRY_TRANSIENT_ERRORS` | Reintentar los errores de conexión del proveedor | `true`, `1`, `yes` u `on` lo activan. Cualquier otro valor lo desactiva. |
| `LOREBOOK_NEW_BOOK_VECTORS` | Vectores activado para los lorebooks nuevos | `true`, `1`, `yes` u `on` activan. Cualquier otro valor desactiva. |

Las variables se leen en cada comprobación, por lo que los cambios de `.env` no requieren reinicio.

## Para desarrolladores

<a id="where-the-settings-are-stored"></a>

Todos los interruptores se guardan juntos en el ajuste de la app `features`, un objeto JSON de booleanos. Solo se guardan valores distintos del predeterminado. Una clave ausente, un objeto vacío o un valor ilegible significan el valor inicial: todos desactivados excepto **Recuperar mensajes de chat eliminados**. El servidor mantiene una copia en memoria, y cualquier escritura en la fila `features` la actualiza de inmediato. La API es `GET` y `PUT /api/app-settings/features`. `PUT` reemplaza el objeto completo y rechaza claves desconocidas y valores que no sean booleanos.

El registro es `packages/shared/src/schemas/feature-settings.schema.ts`: nombres y valores predeterminados. Añade allí el interruptor en `FEATURE_SWITCH_NAMES`, `FEATURE_SWITCH_DEFAULTS` y `featureSettingsSchema`, dale etiqueta y ayuda bajo `settings.features.<key>` en el catálogo inglés (o bajo otro nombre de los enumerados en `TEXT_KEYS` en `FeatureSwitchesSettings.tsx`) y añádelo a `SERVER_SWITCHES` en `packages/client/src/components/panels/settings/FeatureSwitchesSettings.tsx` para mostrarlo en Settings. En el servidor, compruébalo con `isFeatureEnabled("<key>")` de `packages/server/src/services/features/feature-settings.ts`. En el cliente, usa `useFeatureEnabled("<key>")` de `packages/client/src/hooks/use-feature-settings.ts`.

## Guías relacionadas

- [Descripción general de la configuración](settings-overview.md)
- [Referencia de configuración del servidor](../CONFIGURATION.md#feature-switches)
- [Acciones de mensaje](../chats/messages.md)
