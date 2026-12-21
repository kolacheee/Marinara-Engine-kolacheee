# Game Mode: peleas con un conjunto de reglas

Algunos conjuntos de reglas, como 5e (SRD 5.1), libran una batalla completa con sus propias reglas en lugar de prestar unas cuantas cifras al combate de Marinara. Esta guía muestra cómo es una pelea así y cómo jugar tu turno. Para las partidas con las reglas propias de Marinara, consulta [Game Mode: combate](combat.md). Para elegir un conjunto de reglas, consulta [Jugar con un conjunto de reglas](rulesets.md).

Estas peleas no las inicias tú. El Game Master (GM) inicia una cuando la historia lo requiere, como en cualquier partida. Marinara la construye a partir de las fichas del grupo y las criaturas del conjunto de reglas, o a partir de oponentes que el GM describe en los términos del conjunto de reglas.

## La pantalla de batalla

La pantalla es la propia del conjunto de reglas:

- **El menú** muestra los ataques y las habilidades de tu personaje. Cada uno indica lo que gasta de la economía de acciones del conjunto de reglas (lo que puedes hacer en cada turno) y de sus reservas (recursos acumulados, como los espacios de conjuro).
- **El panel de debajo** muestra el orden de turnos, la ronda, los estados de todos con los nombres del conjunto de reglas y lo que queda de cada presupuesto.
- **El registro** muestra el cálculo real, por ejemplo "Juno attacks Rust jackal with Road axe: 8 (5 + 3) + 3 = 11 against Guard 6, a hit."

Cada acción se escribe en la ficha de personaje en cuanto se produce. Cerrar la pestaña a mitad del combate no hace perder nada, y después se le indica al GM que las cifras ya están resueltas.

Para consultar una acción sin usarla, pasa el cursor sobre ella o pulsa <kbd>Tab</kbd> para enfocarla. En un teléfono, toca **Inspect action** (Inspeccionar acción) a su lado. Los detalles muestran la descripción y los posibles efectos que proporciona el conjunto de reglas. Pulsa <kbd>Esc</kbd> o toca fuera para cerrar los detalles.

## Jugar tu turno

1. Lee el registro y el panel para ver la ronda, el orden y tus presupuestos.
2. Elige un ataque o una habilidad del menú.
3. Si necesita un objetivo, elige uno de la lista. En un campo de batalla también puedes hacer clic en uno del tablero.
4. Lee la línea del registro para ver qué pasó.
5. Cuando no te quede nada por hacer, o quieras saltarte el turno, elige **Pass** (Pasar).

Si no puedes actuar, puede que una acción falte del menú a propósito. Comprueba esto:

- Cuesta más de lo que te queda. Mira los presupuestos (lo que queda de cada reserva y acción) en el panel.
- Supera un límite por turno de un recurso. Se vuelve a ofrecer en tu siguiente turno.
- Es una forma de liberarse, que solo aparece mientras algo te retiene.
- Necesita un objetivo y no hay nadie al alcance. El menú dice **Nobody is in reach. Move closer.** (Nadie está al alcance. Acércate.) Consulta [En un campo de batalla](#on-a-battlefield).

El menú agrupa sus opciones bajo estos encabezados, cuando el conjunto de reglas los tiene:

| Grupo | Qué contiene |
| --- | --- |
| **Attacks** (Ataques), **Abilities** (Habilidades), **Items** (Objetos) | Tus ataques, habilidades y objetos. |
| **Standard actions** (Acciones estándar) | Las acciones comunes del conjunto de reglas. |
| **Stat block actions** (Acciones del bloque de estadísticas) | Las acciones que enumera el bloque de estadísticas de una criatura. |
| **Contests** (Enfrentamientos) | Agarres, empujones y liberarse (consulta [Enfrentamientos](#contests)). |
| **Movement** (Movimiento) | Caminar en un campo de batalla (consulta [En un campo de batalla](#on-a-battlefield)). |
| **Spend symbols** (Gastar símbolos) | Lo que compran los símbolos sobrantes, en un conjunto de reglas con dados de símbolos. |
| **Reload** (Recargar), **Switches** (Interruptores) | Recargar, y los interruptores que define el conjunto de reglas. |
| **End of turn** (Fin del turno) | Terminar tu turno. |

## Qué cabe en un turno

Lo que cabe en un turno lo decide el conjunto de reglas.

- Un golpe puede causar más de un tipo de daño. Cada parte se tira, se resiste y se somete a salvación por separado, mientras que el conjunto sigue siendo un solo golpe.
- Gastar una acción una vez puede comprar varios ataques. Mientras queden, el menú los ofrece gratis e indica cuántos tienes, para que puedas volver a golpear, usar otra cosa o caminar entre ellos.
- Una habilidad puede no costar nada, darte una segunda acción solo para este turno o permitirte correr, retirarte u ocultarte con una parte menor de tu turno.
- Algo que tu personaje hace siempre, como daño adicional en el primer golpe que cumple las condiciones de un turno, se añade solo y aparece en el registro.

## Estados

Un estado es un efecto duradero sobre un combatiente. Según el conjunto de reglas, puede dificultar o facilitar tus salvaciones (tiradas para resistir un efecto), reducir a la mitad todo tipo de daño, impedirte atacar a quien te lo aplicó o acercarte a esa persona, o terminar cuando esa persona cae. También puede cambiar un número: sumar a tu defensa, añadir o quitar dados en tus ataques, salvaciones y enfrentamientos, o hacerte más lento. El registro muestra cada uno junto a la tirada que cambió, y las probabilidades del menú lo tienen en cuenta. Algunos duran hasta el inicio de tu siguiente turno, o solo hasta el siguiente ataque o salvación a los que se aplican. Un conjunto de reglas también puede contar algo, como el agotamiento, en un contador de tu ficha, de modo que cada nivel empeora un poco las cosas mientras dura.

## Cuando un personaje cae

Algunos conjuntos de reglas cuentan la agonía como un número que sube y baja, en lugar de tiradas que acumulan éxitos y fallos. La tarjeta de estado muestra el contador como su etiqueta y una fila de puntos, uno por cada paso hasta la muerte, rellenos hasta el valor actual del personaje. En el orden de turnos, la fila del personaje también lo indica, y los puntos aparecen al abrirla. Un lector de pantalla dice "Agonía 2 de 4", y el registro usa las mismas palabras. Los nombres son los del conjunto de reglas, al igual que las etiquetas de un personaje herido antes (herido) y uno sobre el que pesa una condena (condenado). Cada uno solo se muestra mientras supera 0.

- **Caer.** Con 0 puntos de golpe, el personaje empieza a agonizar en el número que fija el conjunto de reglas, por ejemplo 1, o uno mayor como 2 tras un golpe crítico. Herido se suma a ese valor, así que quien ya agonizó cae más bajo la siguiente vez. La mayoría de los conjuntos también dejan al personaje inconsciente y mueven su turno justo antes del turno en que cayó. La fuerza de un golpe nunca mata por sí sola con esta regla: el personaje muere cuando el contador alcanza su límite.
- **La prueba de recuperación.** Al empezar el turno del personaje agonizante, Marinara hace una prueba sin modificadores contra un número que sube con el contador. Tú no la tiras y no puedes omitirla. Un éxito baja el contador y un éxito crítico lo baja en 2. Un fallo lo sube y un fallo crítico lo sube en 2. Un resultado es crítico cuando se aleja 10 o más del número en cualquier dirección. Sea cual sea el margen, la cara más alta del dado mejora después el resultado un paso y la más baja lo empeora un paso. El registro muestra la tirada, el número que debía alcanzar y el cambio: "Prueba de recuperación de Mira: 15 contra 12, éxito. Agonía de 2 a 1."
- **Recibir daño estando caído.** Cada golpe sube el contador según el conjunto de reglas, y un golpe crítico puede subirlo más.
- **Llegar a 0.** Si el contador baja a 0, el personaje deja de agonizar y herido sube en 1, pero sigue caído con 0 puntos de golpe y no hace más pruebas. Un aliado aún puede curarlo y un golpe vuelve a iniciar la agonía.
- **Recibir curación.** Curar por encima de 0 puntos de golpe despierta al personaje, que actúa en su siguiente turno. Si aún agonizaba, la agonía termina y herido sube en 1, salvo que el conjunto de reglas indique que ese tipo de curación no lo aumenta. Un personaje ya estable conserva el valor de herido que obtuvo al llegar el contador a 0.
- **Morir.** Cuando el contador alcanza el límite del conjunto de reglas, el personaje muere. Condenado reduce ese límite.
- **Burlar la muerte.** Un conjunto de reglas puede permitir que puntos como los puntos de héroe salven a un personaje. Marinara los gasta todos automáticamente cuando el contador lo mataría, sin preguntarte antes. El personaje deja de agonizar y queda estable con 0 puntos de golpe, sin aumentar herido. El registro indica qué se gastó. Sin puntos, el personaje muere. Los puntos no ayudan cuando condenado reduce el límite hasta el valor actual del personaje ni contra un efecto que mata directamente.
- **Primeros auxilios.** Un conjunto de reglas puede ofrecer una acción de primeros auxilios a quien esté junto a un personaje agonizante. El número que debe alcanzar aumenta cuanto más cerca esté de morir. Un éxito lo deja estable y un fallo crítico puede acercarlo un paso a la muerte.
- **Nadie queda en pie.** El combate se pierde cuando nadie de tu grupo sigue en pie, aunque alguien aún agonice. Solo continúa si un personaje agonizante regenera salud y eso puede levantarlo.

La salud, el daño y los contadores se escriben en la ficha al cambiar, como en el resto del combate. Lo que tu conjunto de reglas deja al Game Master, como terminar herido con tratamiento o descanso, sigue en manos del Game Master.

## Conjuntos con reservas de dados

Un conjunto de reglas cuyas pruebas tiran un puñado de dados y cuentan los que alcanzan un objetivo combate de la misma forma.

- **Ataques.** Un ataque tira tu reserva y necesita cierto número de éxitos para acertar, nunca menos de uno. Cada éxito por encima de esos añade un dado al daño. El daño también se tira como dados.
- **Absorción.** El objetivo puede absorber parte del daño según el tipo de daño. La absorción es una defensa que o bien tira dados que restan uno cada uno, o bien quita dados antes de tirar el daño. Lo que queda marca sus heridas.
- **Penalizaciones y estados.** Tu penalización por heridas quita dados de tus reservas igual que de tus pruebas, y un estado añade o quita dados. Las salvaciones y los enfrentamientos también son reservas.
- **El registro** indica cuántos dados se tiraron, qué tenían que alcanzar, cuántos éxitos sacaron y cuánto restó la absorción.
- **Iniciativa y límites.** Un conjunto así puede volver a tirar la iniciativa en cada ronda, y puede limitar cuánto de un recurso gastas en un turno.

Algunos conjuntos de reservas mantienen la iniciativa como un único número para todo el combate que los ataques mueven. Eliges cómo hacer cada ataque: quitarle parte de su número a tu objetivo para ti en vez de herirlo, o gastar tu propio número como dados de daño. Un ataque de gasto que acierta reinicia tu número. Uno que falla te cuesta tanto como indique el conjunto de reglas. Quien cae hasta la línea de derrumbe del conjunto (su propio límite inferior para ese número) se ha derrumbado y no puede gastar hasta recuperarse. El orden sigue los números en cada ronda, y el número de cada uno aparece junto a su salud.

Un conjunto de reglas que tira dados con símbolos narrativos, como un sistema de estilo Genesys, también los usa para pelear. Un ataque tira tus dados contra los dados de dificultad del objetivo, los símbolos se cancelan como en una prueba y lo que queda decide si impacta. El conjunto de reglas indica qué compran los símbolos sobrantes, así que nunca se le pregunta al GM.

## Enfrentamientos

Un conjunto de reglas puede permitir que cualquiera en una pelea inicie un enfrentamiento: una tirada contra un oponente. Puedes agarrar a alguien, derribarlo o apartarlo de un empujón, o liberarte de un agarre. En la mayoría de los enfrentamientos, ambos lados tiran y suman su propio número, y gana el total más alto. En otros, solo tú tiras, contra un número fijo o uno tomado de la salvación o habilidad del oponente. El menú muestra tu probabilidad de ganar antes de elegir.

- Ganar un agarre retiene a tu oponente en su sitio hasta que se libere o caigas. Perder normalmente no hace nada.
- En un conjunto de reglas con éxitos y fallos críticos, un enfrentamiento puede hacer más con un éxito crítico. Un fallo crítico también puede perjudicarte, por ejemplo, derribándote.
- Liberarse solo está en el menú mientras algo te retiene, y solo contra quien te retiene.
- Un empujón solo mueve a alguien en un campo de batalla, y se detiene ante los muros y ante cualquiera que esté en medio.

## Responder a la jugada de otra persona

Algunas habilidades responden a la jugada de otro combatiente en vez de usarse en tu propio turno. La pelea se detiene y el menú ofrece tu respuesta junto a **Pass** cuando:

- un oponente está a punto de usar algo,
- algo te apunta,
- un ataque acaba de alcanzarte, o
- algo acaba de hacerte daño,

y tienes una respuesta para ese momento. Después de un impacto, el registro indica qué sacó el ataque y contra qué se hizo, para que veas si una respuesta como Shield lo convertiría en un fallo. Si la usas, se vuelve a comprobar la misma tirada y el registro indica si sigue acertando.

Los oponentes también pueden responder, con una parada propia. Una reacción que anula puede detener la habilidad de un oponente antes de que ocurra, sea cual sea su objetivo, mientras el oponente esté dentro del alcance de esa reacción. Un conjunto de reglas puede indicar que solo responde a algunos tipos de habilidad, como los conjuros. Lo que costaba la habilidad detenida se gasta igualmente, y nada puede responder a una reacción que anula.

## En un campo de batalla

Un conjunto de reglas puede definir cuánto representa una casilla de un campo de batalla en su propia distancia, en pies, pasos o su propia unidad. Si lo hace y la opción **Combat Preference** (Preferencia de combate) de tu partida está en **Tactical** (Táctico), la pelea se libra en un campo de batalla: los mismos tableros (generados o hechos a mano para el lugar), el mismo terreno y el mismo despliegue que las [batallas Tactical](combat.md#tactical-battles-and-terrain) propias de Marinara. Un conjunto sin distancia, o una partida configurada como **Turn-Based** (Por turnos), combate sin posiciones, y cualquiera puede tomar como objetivo a cualquiera.

En el campo de batalla, las cifras propias del conjunto de reglas lo deciden todo:

- La distancia que se puede recorrer en un turno procede de la regla de movimiento del conjunto o de la velocidad de la criatura.
- El alcance de un arma, cuerpo a cuerpo o a distancia, procede de sus propias filas.
- El área de una habilidad se convierte en una explosión, un cono o una línea reales, y un muro bloquea un disparo.
- Estar detrás de algo añade lo que el conjunto indique que añade la cobertura.
- Salir del alcance de alguien le permite golpearte cuando el conjunto indica que ese golpe cuesta algo.
- El movimiento va en ocho direcciones a una casilla cada una, como en las cuadrículas de mesa. No es el modelo de cuatro direcciones de las batallas Tactical propias de Marinara.

Cómo usar el tablero:

1. Cada casilla es su propio botón. Usa el puntero o las teclas de flecha. Cada casilla indica qué es, quién la ocupa y cuánto cuesta llegar caminando.
2. Elige **Move** (Mover). Las casillas que puedes alcanzar se iluminan con su coste en la unidad del conjunto. La ruta se dibuja al pasar el puntero por una o al enfocarla. El ámbar marca una casilla cuyo camino provocaría el golpe de alguien, y debajo del tablero se nombra a quiénes.
3. Elige algo que necesite un objetivo. Los objetivos válidos se iluminan, y puedes hacer clic en ellos en el tablero o en la lista.
4. Para una habilidad de área, apunta a una casilla. Las casillas a las que puedes apuntar se iluminan, y la que está bajo el puntero indica a quién alcanzaría, incluidos los aliados.
5. Pulsa <kbd>Esc</kbd> para abandonar una elección a medio hacer y devolver el teclado al menú.

Puedes gastar movimiento antes y después de una acción. El menú vuelve con lo que queda, y el panel lo muestra como **Movement** en la unidad del conjunto.

Algunos conjuntos de reglas cobran una acción por caminar. Tu turno empieza entonces sin movimiento y cada casilla indica su coste, como "1 acción". Un **Move** puede comprar tu velocidad completa varias veces, y el registro indica cuántas acciones gastó. La distancia comprada que no uses se pierde cuando haces otra cosa que cuesta una de esas acciones, así que úsala antes de golpear o camina al final.

Un conjunto de reglas puede aprovechar más el campo de batalla: cobertura por grados hasta la de tres cuartos, terreno elevado que cambia los ataques y las caídas, criaturas que vuelan, nadan, trepan o excavan, **Hide** (Ocultarse) y **Search** (Buscar) en el menú, y una pausa que le pregunta a un oponente si quiere golpear cuando alguien se aparta de él. Cuáles de estas cosas usa una pelea depende del conjunto. Un conjunto de reglas también puede permitir que una criatura pase por un espacio más pequeño, monte una montura o arrastre a alguien a quien sujeta. Volar sobre obstáculos todavía no está implementado: una criatura que vuela se mueve como cualquier otra.

## Guías relacionadas

- [Game Mode: jugar con un conjunto de reglas](rulesets.md)
- [Game Mode: combate](combat.md)
- [Game Mode: dados y pruebas de habilidad](dice-and-skill-checks.md)
- [Escribir conjuntos de reglas de Game Mode](../extending/writing-rulesets.md)
