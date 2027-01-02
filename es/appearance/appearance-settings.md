# Configuración de apariencia

La pestaña **Appearance** (Apariencia) cambia el aspecto de Marinara: colores, tamaño del texto, espaciado, fondos y los botones y ventanas del chat. Las pestañas **Conversation**, **Roleplay** y **Game** que están a su lado dan estilo a cada modo de chat.

Cuatro selectores cambian el aspecto. La línea debajo de **Tema** explica qué hace cada uno: **Estilo visual** es el aspecto base, un **tema CSS** cambia el estilo de toda la app sobre esa base, **Estilo de widgets del chat** (**Botones y ventanas del chat**) cambia solo los botones y las ventanas del chat, y el **Tema** propio de un chat en **Ajustes del chat** tiene prioridad para ese chat. En un teléfono, toca **?** junto a **Apariencia** para leerla.

¿Buscas otra cosa?

- Un aspecto ya preparado o tu propio tema: [Temas de CSS personalizado](custom-css-themes.md).
- Otra fuente: [Fuentes personalizadas y Google Fonts](fonts.md).
- Una imagen de fondo para el chat: [Biblioteca de fondos](chat-backgrounds.md).
- El aspecto propio de un personaje en el chat: [Guía de temas con CSS de tarjeta](card-css-theming.md).

## Abrir la configuración de apariencia

1. Abre **Library → Settings** (Biblioteca → Configuración).
2. Haz clic en la pestaña **Appearance** (Apariencia).
3. Haz clic en el nombre de una sección en la fila situada debajo de las pestañas para ir a ella, o desplázate.

En un teléfono, **Configuración → Apariencia** es una lista de las secciones. Toca una para abrirla. **Distribución** solo aparece en un teléfono o una tableta en la app de Android.

| Pestaña | Secciones |
| --- | --- |
| **Appearance** | **Theme** (Tema), **Temas CSS**, **Fuentes y tamaño del texto**, **Accessibility** (Accesibilidad), **Colores del texto**, **Layout** (Distribución), **Effects** (Efectos), **Backgrounds** (Fondos), **Botones y ventanas del chat** |
| **Conversation** | **Distribución de Conversation**, **Horarios y zona horaria**, **Fondo de Conversation** |
| **Roleplay** | **Panel de trackers**, **Mensajes de Roleplay**, **Avatares**, **Novela visual** |
| **Game** | **Texto del juego**, **Arte del juego**, **Recursos del juego** |

Para empezar de cero, haz clic en **Restablecer apariencia** en la parte inferior de **Theme**. Restablece el aspecto a los valores predeterminados de Marinara, borra el fondo del chat actual y desactiva cualquier tema personalizado.

En la distribución clásica, estas secciones están en la pestaña **Appearance**, detrás de cuatro botones: **App**, **Conversation**, **Roleplay** y **Game**.

## Tema

| Ajuste | Qué hace |
| --- | --- |
| **Estilo visual** | Un menú desplegable, con la descripción del estilo elegido debajo. **Default (Marinara)** usa tonos ciruela y rosa, con un fondo estrellado. **SillyTavern** es limpio y minimalista, como el SillyTavern original. Solo cambia el aspecto y no tiene nada que ver con importar desde SillyTavern. **Stage** usa los tonos ciruela, latón y carmesí de la nueva distribución. Un estilo cambia el acento, las superficies y los efectos; los colores de los modos de chat (cian para Conversation, naranja para Roleplay y rosa para Game) son los mismos en todos los estilos, al igual que los widgets y las insignias de Inicio que usan esos colores. |
| **Nueva distribución** | Está activada de forma predeterminada. Desactívala para volver a la distribución clásica. Estas guías describen primero la nueva distribución. |
| **Look on this device** (Aspecto en este dispositivo) | **Same as my other devices** (Igual que en mis otros dispositivos), la opción predeterminada, comparte tu estilo visual, colores, fuente y tema personalizado con todos los dispositivos. **Only this device** (Solo este dispositivo) da a este dispositivo un aspecto propio, por ejemplo, claro en el teléfono y oscuro en la computadora. |
| **Esquema de color** | **Dark** (el predeterminado), **Light**, **Follow system** (Seguir el sistema) o **Follow time of day** (Seguir la hora del día), que cambia según el reloj de este dispositivo a las horas que elijas. |
| **Puntero del ratón personalizado** | Está activado de forma predeterminada. Usa el cursor de Marinara con el color de acento. Desactívalo para usar el cursor de tu sistema o para dejar que un tema personalizado lo configure. |
| **Color de acento** | Botones, iconos activos, anillos de foco, resaltes y contornos. El predeterminado es **Degradado de Marinara**, una mezcla de rosa, naranja y cian. |
| **Pulso del acento** | Hace que el acento se aclare y oscurezca suavemente, o recorra los colores de un degradado. Está activado de forma predeterminada en el escritorio y desactivado en los teléfonos. |
| **Modo RGB** | Hace que el acento recorra un arcoíris. Tu **Color de acento** guardado se mantiene como está. Está desactivado de forma predeterminada. |
| **Tint menus with the accent color** (Teñir los menús con el color de acento) | Desactivado de forma predeterminada. Aplica una capa translúcida de tu acento sobre cada menú, lista y ventana emergente, también en teléfonos. Sigue **Pulso del acento** y **Modo RGB**; si ninguno está activado y el acento es un degradado, usa el color principal del degradado. |

**Color de acento** acepta un color plano o un degradado, una mezcla suave de dos o más colores. Haz clic en **Reset to default** (Restablecer al predeterminado) para volver al predeterminado. El fondo de la app sigue el modo Dark o Light, y un tema personalizado puede definir el suyo. Solo uno de **Pulso del acento** y **Modo RGB** puede estar activado a la vez.

### App icon

La app de escritorio y las apps para el teléfono pueden mostrar otro icono. Los navegadores no tienen este ajuste, y el APK de Termux tampoco.

1. Abre **Configuración → Apariencia → Tema**.
2. En **App icon** (Icono de la app), elige uno de los siete iconos.

Para volver al icono habitual, elige **Default** (Predeterminado).

| App | Qué muestra tu icono |
| --- | --- |
| Android | La pantalla de inicio y la lista de apps, unos segundos después de que salgas de la app. |
| iPhone y iPad | La pantalla de inicio, al instante. El sistema muestra un mensaje sobre el cambio. |
| Windows | La ventana, la barra de tareas y el área de notificación. Los accesos directos conservan el icono predeterminado. |
| macOS | El Dock, mientras la app está abierta. |
| Linux | La ventana y la bandeja del sistema. El dock y el menú de aplicaciones pueden conservar el icono predeterminado. |

La app guarda esta elección en el dispositivo donde la hiciste. No está en tus copias de seguridad ni en tu perfil, y tus otros dispositivos conservan su propio icono. Una actualización de la app no la cambia.

## Fuentes y tamaño del texto

- **Font** (Fuente) elige la fuente de la app. Consulta [Fuentes personalizadas y Google Fonts](fonts.md).
- **Tamaño de visualización** fija el tamaño base del texto para toda la app en este dispositivo. Se aplica al instante.

| Opción | Tamaño |
| --- | --- |
| **Tiny** | 12 px |
| **Small** | 14 px |
| **Medium** | 16 px |
| **Default** | 17 px |
| **Large** | 19 px |
| **Más grande** | 22 px |
| **Extra large** | 26 px |
| **Extra extra large** | 30 px |
| **Maximum** | 34 px |

En un teléfono con los tamaños más grandes, las pantallas dejan espacio para el texto más grande. Los botones de la barra superior dejan de crecer y el título del chat muestra el símbolo del modo sin su código corto (**CO**, **RP** o **GM**). Los botones **Conversation**, **Roleplay** y **Game** de Inicio se distribuyen en más filas en lugar de recortar sus nombres. **Chats recientes** muestra el modo de cada chat con su símbolo, lo que deja espacio para el nombre del chat en hasta dos líneas.

- **Tamaño de letra del chat** es un control deslizante para el texto de los mensajes del chat, de 12 px a 72 px. El predeterminado es 16 px. El tamaño mostrado corresponde al tamaño de visualización Predeterminado; un **Tamaño de visualización** mayor o menor escala el texto del chat junto con el resto de la app.
- **Tamaño de las imágenes del chat** determina el tamaño de las imágenes en los mensajes de Conversation y Roleplay: **Pequeño**, **Mediano**, **Grande** (el predeterminado) o **Completo**, que no tiene límite de altura. Con **Completo**, las imágenes en el texto del mensaje también ocupan todo su ancho. Para ajustar un chat por separado, coloca el cursor sobre una imagen (en un teléfono, toca el mensaje), selecciona el botón **Tamaño de las imágenes** en su esquina y elige un tamaño. Ese chat conserva entonces su propio tamaño. Si una tarjeta define el estilo de una imagen, se conserva tal como lo escribió la tarjeta.

## Accesibilidad

| Ajuste | Qué hace |
| --- | --- |
| **Line spacing** (Interlineado) | Espacio entre las líneas de los mensajes y el texto largo: **Default**, **Relaxed (1.6)**, **Loose (1.8)** o **Double (2.0)**. Los menús y botones conservan su tamaño. |
| **Letter spacing** (Espaciado entre letras) | Espacio entre las letras en todas partes: **Default**, **A little wider** (Un poco más ancho), **Wider** (Más ancho) o **Widest** (El más ancho). |
| **High contrast** (Contraste alto) | Colores más fuertes para el texto, los bordes y el foco. **Follow system** lo activa cuando tu dispositivo pide más contraste. |
| **Strong focus rings** (Anillos de foco marcados) | Un contorno grueso alrededor del elemento que tiene el foco del teclado. <kbd>Tab</kbd> también ofrece enlaces **Skip to content** (Saltar al contenido). |
| **Reduce motion** (Reducir movimiento) | Detiene las animaciones, las transiciones, **Pulso del acento** y los efectos del tema. Se activa por sí solo cuando tu dispositivo pide menos movimiento. |
| **Theme art strength** (Intensidad del arte del tema) | La intensidad con la que se muestran la imagen de fondo y la capa superpuesta de un tema personalizado (lluvia, hojas, líneas de escaneo). Bájala cuando el arte de un tema dificulte la lectura del texto. |
| **Colores aptos para daltonismo** | Azul y naranja en vez de verde y rojo para los puntos de estado, indicadores y botones Eliminar. |

## Colores del texto

Cada color tiene su propio valor para Dark y Light, y su nombre termina en **(Oscuro)** o **(Claro)** según el esquema que estés usando.

- **Color del texto del chat** es el color principal del texto de los mensajes. El predeterminado es `#d4d4d4` en Dark y `#1a1025` en Light.
- **Color de diálogo predeterminado** da color al diálogo entrecomillado cuando un personaje o una persona no tiene su propio color de resaltado del diálogo. Los colores de la tarjeta tienen prioridad. Mientras **Aplicar colores del preset** está activado en **Botones y ventanas del chat**, el diálogo usa el color del texto de ese estilo.
- **Color del texto de la interfaz del chat** fija el texto de los controles alrededor del chat: los widgets del tracker, las etiquetas de las carpetas, las descripciones de la configuración y las ventanas abiertas desde los botones del chat. Tiene los mismos valores predeterminados que **Color del texto del chat**.
- **Contorno del texto** añade un contorno para que el texto siga siendo legible sobre fondos recargados. Fija el color y un **Width** (ancho) de 0 a 5 px. El predeterminado es 0,5 px, y 0 lo desactiva. En **Claro**, no se dibuja el contorno negro predeterminado (hacía que el texto oscuro pareciera en negrita); elige un color de contorno para Claro si quieres usar uno.

## Distribución

- **Desktop sidebar width** (ancho de las barras laterales en el escritorio) fija el ancho de las dos barras laterales en una computadora. También puedes arrastrar el borde interior de una barra lateral, o darle el foco y pulsar las teclas de flecha. Haz doble clic en el borde, o haz clic en **Restablecer el ancho**, para recuperar el ancho predeterminado. Este ajuste solo se aplica a este dispositivo. Los teléfonos conservan su distribución.
- **Lado de la Biblioteca** acopla la barra lateral con **Chats** y **Biblioteca** a la **Derecha** (la opción predeterminada) o a la **Izquierda** de la ventana. A la izquierda, el botón **Biblioteca** se mueve a la izquierda de la barra superior, junto al logo, y el borde de la barra lateral y su control para cambiar el tamaño se mueven con ella. En un teléfono o una tableta en vertical, el botón **Biblioteca** se sitúa junto al logo y la barra lateral se desliza desde la izquierda. **Ajustes del chat** permanece a la derecha.
- **Mostrar cuándo se usaron los chats por última vez** muestra la hora al final de cada fila de la lista de chats. Está activado de forma predeterminada.
- **Mostrar recuentos de mensajes** muestra cuántos mensajes tiene cada chat al final de su fila en la lista de chats. Está activado de forma predeterminada.
- **Show Android status bar** (Mostrar la barra de estado de Android) muestra la barra de estado del teléfono en la app de Android.

<a id="effects"></a>

## Efectos

- **Dynamic weather effects (rain, snow, fog, etc.)** (efectos de clima dinámicos: Muestra el clima según el clima y la hora del día de la historia, que lleva el agente **World State**. En un chat de Roleplay también puedes elegir tú el clima, sin ningún agente: consulta [Definir el clima tú mismo](../roleplay/backgrounds.md#set-the-weather-yourself).
- **Reducir efectos ambientales** detiene la animación decorativa, las partículas, las vistas previas giratorias y la aparición gradual del texto. La app de escritorio la activa cuando desactivas **Aceleración por hardware** en [el menú de su icono de la bandeja](../installation/desktop-app.md#use-the-tray-icon). Puedes volver a desactivarlo.
- **Mostrar tiradas como texto** (desactivado por defecto) muestra cada tirada como una línea breve con los dados, sus resultados y el total, en lugar de dados animados. Las tiradas siguen ocurriendo y el modelo y el juego reciben sus resultados. Se aplica en todos los modos de chat, incluidos los dados de las pruebas de habilidad.
- **Reduced paint effects** (efectos de pintura reducidos) aplana las transparencias y las sombras costosas, para que los dispositivos más lentos sigan funcionando con fluidez.

## Fondos

La sección empieza con el nombre **Fondo del chat abierto**; su selector está al final. Los ajustes intermedios se aplican a todos los chats:

- **Desenfoque del fondo**: suaviza el fondo detrás del chat, desde **Desactivado** hasta 24 px.
- **Superposiciones del tema**: cuánto del tinte, la cuadrícula y el sombreado de los bordes de un tema se superpone a la imagen de fondo: **Completa**, **Suave** o **Desactivado**.
- **Conversation background image opacity** (Opacidad de la imagen de fondo de Conversation): con qué intensidad se ve el fondo del chat en el modo Conversation.
- **Chat background behind side panels** (Fondo del chat detrás de los paneles laterales): extiende el fondo suavizado del chat abierto detrás de las barras laterales y la barra superior.
- **Fondos en la lista de chats**: muestra el fondo de cada chat como un banner atenuado detrás de su fila en la lista de chats. Elige **Activo y al pasar el cursor**, **Todas las filas** o **Desactivado**.

El selector al final de la sección muestra el fondo del chat abierto (o **Fondo predeterminado**) y hasta tres elecciones **Recientes**. Haz clic en una imagen para usarla en este chat, o en **Explorar la biblioteca** para elegir otra. En un chat, **Ajustes del chat → Fondo** hace lo mismo.

Consulta [Biblioteca de fondos](chat-backgrounds.md).

<a id="chat-buttons--windows"></a>

## Botones y ventanas del chat

**Chat widget style** (Estilo de widgets del chat) fija el aspecto de los botones, las ventanas y las secciones móviles del chat. Elige **Default**, **Dottore** (azul helado, metal pálido y esquinas cortadas) o **Professor Mari** (marcos de cuento con ribetes dorados y azules de piedras preciosas). Al elegir uno se restablecen los controles que aparecen debajo.

| Control | Qué hace |
| --- | --- |
| **Font** | **Preset font** (Fuente del preset), **App font** (Fuente de la app), **Sans serif** (Sin serifas), **Storybook serif** (Serif de cuento) o **Technical monospace** (Monoespaciada técnica). |
| **Shape** (Forma) | **Preset shape** (Forma del preset), **Rounded** (Redondeada), **Square** (Cuadrada), **Cut corners** (Esquinas cortadas) o **Arched** (En arco). |
| **Button size (px)** (Tamaño del botón en píxeles) | Cambia el tamaño de los botones móviles del chat y de sus iconos. Introduce un valor de 32 a 96, o deja el campo vacío para usar el predeterminado. |
| **Color de bordes y botones**, **Color de fondo**, **Color del texto** | Los tres colores principales. Restablece uno para que siga el preset y Dark o Light. |
| **Apply preset font** (Aplicar fuente del preset), **Apply preset shape** (Aplicar forma del preset), **Apply preset colors** | Llevan el estilo también a los mensajes, los campos de entrada y los controles del chat. Están desactivados de forma predeterminada. |

Professor Mari puede crear un estilo de chat personalizado para ti. Pídelo en su chat.

## Temas CSS

Temas ya preparados y temas que creas o importas. Consulta [Temas de CSS personalizado](custom-css-themes.md).

## Pestaña Conversation

- **Distribución del chat**, en **Distribución de Conversation**, cambia el aspecto de los mensajes de Conversation, con una vista previa en vivo. **Lineal** (el predeterminado) muestra filas al estilo de un chat. **Burbujas** muestra burbujas al estilo de una app de mensajería.
- **Custom bubble width** (Ancho de burbuja personalizado) (desactivado de forma predeterminada) determina cuánto pueden ensancharse las burbujas en la distribución **Bubbles** en pantallas anchas. Desactivado, una burbuja se limita a un ancho de lectura de unos 65 a 75 caracteres por línea. Actívalo para mostrar un control deslizante de **Bubble width** (Ancho de burbuja) del 40% al 100% del área del chat, que empieza en el 75%; al 100%, las burbujas llenan la fila junto al avatar. Las filas de **Linear** ya usan todo el ancho y no cambian.
- **Custom message box width** (Ancho del cuadro de mensaje personalizado) (desactivado de forma predeterminada) estrecha el cuadro de mensaje de la parte inferior del chat y lo centra. Actívalo para mostrar un control deslizante de **Message box width** (Ancho del cuadro de mensaje) del 40% al 100% del área del chat, que empieza en el 75%.
- Los teléfonos y las ventanas de menos de 768 píxeles de ancho conservan los anchos predeterminados en ambos ajustes.
- **Forma del avatar** es **Circular** o **Square**. El tamaño del avatar no cambia.
- **Profile pictures on phones** (Fotos de perfil en teléfonos) define las imágenes junto a los mensajes en un teléfono, en todos los modos de chat. **Mini** (el valor predeterminado) coloca una imagen pequeña junto a cada nombre, antes del nombre de un personaje y después del tuyo, para que los mensajes conserven todo el ancho. **Full** (Completa) mantiene la columna de imágenes, y **Off** (Desactivadas) no muestra imágenes. Las tabletas y las computadoras siempre muestran la imagen completa.
- **Tema de Conversation**, en **Fondo de Conversation**, fija un degradado de dos colores detrás de cada chat de Conversation. Las pestañas **Oscuro** y **Claro** conservan cada una su propio degradado. Es un valor predeterminado para todos los chats de Conversation, no un ajuste por chat.

Los interruptores del menú de swipes están en **Configuración → Chateando → Edición y swipes**.

## Pestaña Roleplay

**Panel de trackers** da estilo al panel de estadísticas, atuendo y ubicación que aparece junto a los chats de Roleplay. Consulta [HUD y trackers de Roleplay](../roleplay/hud-and-trackers.md).

**Mensajes de Roleplay**

| Ajuste | Qué hace | Predeterminado |
| --- | --- | --- |
| **Chat position** | Dónde se ubican los mensajes y el cuadro de entrada en pantallas anchas: **Left**, **Center** o **Right**. Los teléfonos conservan todo el ancho. | **Center** |
| **Custom chat width** (Ancho de chat personalizado) | Fija un ancho propio para la columna de mensajes. | Desactivado |
| **Opacidad del fondo de los mensajes de Roleplay** | Bájalo para dejar que el fondo se vea a través de las burbujas de mensaje. Tiene prioridad sobre los colores transparentes de las tarjetas y los presets. | 90% |
| **Expandir mensajes** | Cada mensaje ocupa toda la fila, para que los mensajes cortos se alineen con los largos. | Desactivado |
| **Línea bajo los nombres** | Muestra la línea fina que hay debajo de los nombres. Activado de forma predeterminada. | Desactivado |

**Avatars**

| Ajuste | Qué hace | Predeterminado |
| --- | --- | --- |
| Estilo del avatar | **Ninguno**, **Círculos pequeños**, **Rectángulos pequeños**, **Panel lateral pegado** o **Panel lateral difuminado**, un retrato ancho que se difumina hacia el mensaje. Solo en este dispositivo. | **Círculos pequeños** |
| **Avatares desplazables** | Mantiene los avatares visibles mientras te desplazas por un mensaje largo. | Desactivado |
| **Avatares rotativos del Narrator**, **Bordes de avatar del Narrator** | El aspecto del avatar del Narrator cuando un narrador habla por un grupo: las imágenes de los miembros se alternan (rotación activada) o aparecen una junto a otra (rotación desactivada). En un teléfono o una tableta en posición vertical, el nombre del Narrator lleva una pequeña imagen con una **N** en su lugar. | |
| **Message avatar scale** | De 75% a 250%. Solo en este dispositivo. | 100% |
| **Default sprite scale** | De 50% a 175%. El tamaño de sprite propio de un chat sigue teniendo prioridad. | 100% |

**Novela visual**

**Visualización de novela visual** muestra un párrafo terminado a la vez, con un retrato de diálogo y tus sprites (imágenes del personaje). Fija la visualización de los Roleplays nuevos y de los que no tienen una elección propia. **Reproducir automáticamente los párrafos de la novela visual**, con **Pausa entre párrafos**, **Escala de los retratos de diálogo** y **Escala de los sprites de cuerpo entero**, determina cómo se reproduce.

**Mostrar el razonamiento en los mensajes** y **Mantener el razonamiento desplegado** están en **Configuración → Chateando → Razonamiento**.

## Pestaña Game

**Texto del juego**

- **Instantly reveal game text** (Mostrar el texto del juego al instante) omite el efecto de escritura.
- **Mouse-wheel + click navigation** (Navegación con rueda del ratón y clic) permite avanzar por la historia con el ratón.
- **Game narration speed** (Velocidad de narración de Game) y **Game auto-play segment delay** (Pausa entre segmentos de la reproducción automática de Game) fijan la velocidad con la que se reproduce y avanza el texto.
- **Visualización del diálogo de Game**: **Cuadro de diálogo clásico** (el predeterminado) muestra un segmento, con las líneas más antiguas en **Registros**. **Historial sobre el cuadro de diálogo** muestra los segmentos anteriores encima del cuadro.
- **Game text effects** (efectos de texto del juego, activado de forma predeterminada) anima las palabras dramáticas, las MAYÚSCULAS, los apartes y las etiquetas de efectos de texto. Desactívalo para ver el texto sin efectos.

**Arte del juego** tiene dos controles deslizantes: **Escala de los retratos de diálogo** (de 75% a 175%, predeterminado 100%) y **Escala de los sprites de cuerpo entero** (de 75% a 275%, predeterminado 135%).

**Recursos del juego** se explica en [Recursos del juego](../game/game-assets.md).

## Configuraciones que se quedan en este dispositivo

La mayoría de las configuraciones de Appearance se sincronizan con tus otros dispositivos. Las que están marcadas como **Solo este dispositivo** no. Se guardan en el navegador que usas: **Nueva distribución**, **Pulso del acento**, **Modo RGB**, **Tamaño de visualización**, **Tamaño de letra del chat**, **Ancho de las barras laterales en el escritorio**, **Efectos de pintura reducidos**, el estilo del avatar y **Escala del avatar de los mensajes**. Para dar un aspecto completamente distinto a un dispositivo, usa **Look on this device** en **Theme**. Consulta [Resumen de configuración](../settings/settings-overview.md) para ver qué se sincroniza.

## Guías relacionadas

- [Temas de CSS personalizado](custom-css-themes.md)
- [Fuentes personalizadas y Google Fonts](fonts.md)
- [Biblioteca de fondos](chat-backgrounds.md)
- [Guía de temas con CSS de tarjeta](card-css-theming.md)
- [Resumen de configuración](../settings/settings-overview.md)
