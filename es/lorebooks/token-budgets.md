# Presupuestos de tokens y recursión en lorebooks

Los presupuestos limitan cuánto texto de los lorebooks (libros de trasfondo) se envía a la IA, para que los lorebooks no ocupen el espacio que necesita el chat. Esta guía cubre el **Token Budget** (Presupuesto de tokens) y el **Límite de entradas** de cada lorebook, el **Lorebook token budget** (Presupuesto de tokens del lorebook) del chat, cómo Marinara recorta las entradas y el escaneo **Recursive** (Recursivo).

Los tokens son fragmentos pequeños de texto que los modelos cuentan. La ventana de contexto de un modelo es cuánto texto puede leer de una vez, contado en tokens. El texto de los lorebooks comparte esa ventana con el resto del prompt (las instrucciones enviadas a la IA).

## Dos presupuestos de tokens

Marinara aplica dos presupuestos cada vez que arma un prompt. Una entrada se omite si haría que cualquiera de los dos superara su límite.

- Cada lorebook tiene su propio **Token Budget**: la mayor cantidad de tokens que ese lorebook puede añadir a una respuesta.
- Cada chat tiene un único **Lorebook token budget**: la mayor cantidad de tokens que todos los lorebooks activos pueden añadir juntos.

## Configurar el Token Budget y el Entry Limit de un lorebook

1. Abre un lorebook desde **Biblioteca → Lorebooks**.
2. Haz clic en **Ajustes del libro** (la pestaña **Overview** en el diseño clásico).
3. En **Escaneo**, establece **Presupuesto de tokens** y **Límite de entradas**, y luego haz clic en **Guardar**.

| Ajuste | Valor predeterminado | Qué hace |
| --- | --- | --- |
| **Token Budget** | 2048 | La mayor cantidad de tokens que este lorebook añade en una respuesta. 0 significa ilimitado. |
| **Límite de entradas** | 100 | La mayor cantidad de entradas que este lorebook añade en una respuesta. Rango de 1 a 1000. |

**Límite de entradas** cuenta entradas, no tokens. Un lorebook deja de añadir entradas cuando alcanza cualquiera de los dos límites.

Por ejemplo, con un **Token Budget** de 2048, una sola entrada de 3000 tokens nunca se puede añadir. Baja un presupuesto si un lorebook ocupa demasiado espacio. Súbelo si entradas importantes se siguen omitiendo.

## Configurar el Lorebook Token Budget del chat

1. Abre un chat.
2. Abre **Chat settings** (Ajustes del chat).
3. Busca la sección **Lorebooks** y establece **Lorebook token budget**.

El valor predeterminado es 8192, y 0 significa ilimitado. Es el total de todos los lorebooks activos en este chat, además del **Token Budget** propio de cada lorebook.

## Cómo se recortan las entradas

Cuando coinciden más entradas de las que permite un presupuesto, Marinara añade las entradas en este orden.

1. Las entradas **Constant** (Constantes).
2. Las entradas que coincidieron con los mensajes más recientes.
3. El resto, en su orden de inyección (el campo **Order** de la entrada).

Marinara añade cada entrada que todavía cabe. Cuando una no cabe, omite esa entrada y sigue revisando el resto, así que una entrada más pequeña todavía puede entrar después de que se omitiera una más grande.

<a id="seeing-skipped-entries-in-active-context"></a>

## Ver las entradas omitidas en Contexto activo

1. Abre **Chat settings**.
2. Despliega **Contexto activo**. Muestra el escaneo de lorebook más reciente.

Si se omitieron entradas coincidentes, un aviso en la parte superior dice "N matching lore entries were skipped by token budget" (Se omitieron N entradas de trasfondo coincidentes por el presupuesto de tokens). Nombra cada presupuesto que omitió entradas y dónde cambiarlo. Despliégalo para ver cada entrada omitida, su lorebook, sus palabras clave coincidentes, su tamaño estimado y cuánto del presupuesto se usó. La razón es una de estas.

| Razón | Significado |
| --- | --- |
| **lorebook budget** | La entrada no cupo en el **Token Budget** de ese lorebook. |
| **chat budget** | La entrada no cupo en el **Lorebook token budget** del chat. |
| **lorebook and chat budgets** | Ambos límites ya estaban llenos. |
| **current-location context cap** | La entrada está adjunta a la ubicación actual del mapa, que tiene su propio límite fijo de 2.048 tokens. |

Una entrada con el texto en blanco, o con un texto que las macros convierten en nada, no aparece en la lista. Sus macros se siguen ejecutando, así que un `{{setvar}}` dentro de ella sigue estableciendo la variable. Con ambos presupuestos en 0, solo el límite de la ubicación puede listar entradas omitidas.

Si lorebooks grandes se siguen omitiendo, **Contexto activo** sugiere los agentes **Knowledge Retrieval** o **Knowledge Router**. Consulta [Fuentes de conocimiento](../agents/knowledge-sources.md). Estos agentes suelen funcionar mejor con lorebooks grandes que un presupuesto más alto.

<a id="recursive-scanning"></a>

## Escaneo recursivo

Normalmente Marinara escanea solo tus mensajes recientes en busca de palabras clave. Con **Recursive** activado, también escanea el texto de las entradas que acaban de activarse, así que una entrada puede atraer entradas relacionadas.

1. Abre el lorebook y haz clic en **Ajustes del libro** (en un teléfono, el botón de controles deslizantes de la parte superior). En el diseño clásico, abre la pestaña **Resumen**.
2. En **Escaneo**, activa **Recursivo**. Está desactivado de forma predeterminada.
3. Establece **Profundidad máxima** si quieres cambiar hasta dónde llega el encadenamiento. Aparece al activar **Recursivo**.
4. Haz clic en **Save** (Guardar).

**Profundidad máxima** es el número de pasadas de escaneo adicionales. El valor predeterminado es 3 y el rango es de 1 a 10. Los valores más altos encuentran más entradas relacionadas y usan más tiempo de procesamiento.

Cada entrada también tiene tres interruptores en **Comportamiento**, en su panel, que deciden cómo participa:

| Interruptor | Predeterminado | Cuando está activado |
| --- | --- | --- |
| **Impedir recursión** | Activado en una entrada nueva | El contenido de esta entrada no puede disparar otras entradas. Desactívalo en las entradas que deban encadenarse. |
| **Excluir recursión** | Desactivado | El contenido de otras entradas no puede activar esta entrada; solo puede hacerlo el chat. |
| **Retrasar hasta la recursión** | Desactivado | Esta entrada se activa solo a partir del contenido de otras entradas, nunca solo a partir del chat. |

Así que, con **Recursivo** activado, nada se encadena hasta que desactives **Impedir recursión** en al menos una entrada. Las entradas importadas de SillyTavern conservan los ajustes de recursión que tenían allí. En el diseño clásico, cada entrada tiene en su lugar un solo interruptor **Recursión**, desactivado de forma predeterminada, que es lo contrario de **Impedir recursión**. Consulta [Entradas de lorebook: claves, posición y tiempo](entries.md#groups-filters-and-other-options).

La recursión no se salta los presupuestos. Las entradas encontradas por una pasada recursiva cuentan contra el **Token Budget**, el **Límite de entradas** y el **Lorebook token budget** del chat.

## Guías relacionadas

- [Entradas de lorebook: claves, posición y momento de activación](entries.md)
- [Visión general de los lorebooks](overview.md)
- [Fuentes de conocimiento: agentes de recuperación y de enrutamiento](../agents/knowledge-sources.md)
