---
title: "Vibe coding para diseñadores: 5 herramientas que recuperan el editor visual"
seoTitle: "Vibe coding para diseñadores: 5 editores visuales"
description: "Cinco herramientas que conectan vibe coding, agentes de código, código real y edición visual: Stacki, Instatic, TeleportHQ, Webstudio y Nordcraft."
kind: "Guía a fondo"
date: "2026-12-10"
---

El vibe coding no cancela el editor visual. En realidad le da un papel nuevo: el lugar donde las personas deciden qué se ve bien, mientras el agente de código hace el trabajo amplio.

## Construí un sitio web completo con una frase. Ahora necesito mover un titular 12 píxeles.

<!--spot:talk-->

## La conversación es una gran forma de pedir un sitio web. Es una forma indirecta de pedir precisión.

El vibe coding cambió algo real: ya no hace falta empezar cada página, componente o interacción desde cero. Puedes darle a un agente de código contexto, un objetivo y una dirección, y recibir una estructura funcional en minutos. Para una tarea como "crea una zona de precios con tres planes, un camino claro hacia un formulario y un estado móvil accesible", es una excelente forma de trabajar.

Pero cuando la estructura llega, empieza un tipo de trabajo completamente distinto. El titular pesa demasiado. La imagen está demasiado baja. El espacio entre dos frases se siente forzado. La página funciona, pero no respira. Ahí la petición se convierte en una cadena de instrucciones: "hazlo un poco más pequeño"; "no, así no"; "solo el titular"; "deshaz lo que cambiaste antes". El problema no es que el agente no sepa escribir CSS. El problema es que el texto no siempre es la interfaz correcta para una decisión espacial.

Durante años, un editor visual resolvió ese momento con una acción casi física: ves un elemento, lo seleccionas, lo mueves, cambias la tipografía y compruebas un ancho de pantalla. El desarrollador y el diseñador podían discutir sobre la herramienta, pero ambos conocían la ventaja: feedback inmediato ante los ojos.

La categoría interesante ahora no es "otro generador de sitios con AI". Tampoco es volver a un website builder cerrado. Son herramientas que intentan permitir una división sensata del trabajo: el agente construye mucho, la persona decide visualmente, y el sitio sigue siendo un proyecto que puedes entender, mantener y publicar. También es la continuación natural de lo que escribí sobre [lo que un agente de código necesita saber sobre un entorno de trabajo real](/en/posts/10-things-every-vibe-coder-should-know) y sobre [contexto compartido para agentes de código](/en/posts/claude-code-multiplier): la capacidad no es solo generar archivos, sino trabajar con confianza sobre un sistema existente.

Si todavía estás eligiendo desde qué base empezar, la [guía de puntos de partida open-source para vibe coding](/en/posts/vibe-coding-open-source-resource-guide) organiza las opciones por tipo de producto.

Un prompt de texto sirve para definir intención. Un canvas visual sirve para decidir entre opciones. El código sirve cuando hay que ajustar finamente el sistema. Un buen flujo de trabajo cambia entre ellos sin drama.

## Qué recordar antes de elegir una herramienta

- **La promesa no es “AI que construye un sitio web”.** Esa ya es una capacidad común. La promesa importante es una edición visual que permanece conectada al proyecto y no borra el trabajo anterior.

- **Stacki** es el caso más directo para un proyecto Astro existente: el editor trabaja sobre los archivos locales mismos.

- **Instatic** es interesante como editor visual y CMS que puedes autoalojar, desde el que puedes publicar HTML simple y conectar agentes mediante el Model Context Protocol (MCP).

- **TeleportHQ** es especialmente fuerte como puente entre HTML, CSS y JavaScript simples y el trabajo visual y la exportación; no es una importación bidireccional de una base de código React o Next.js existente.

- **Webstudio y Nordcraft** ofrecen un entorno de desarrollo visual más amplio. Ambos encajan con personas que construyen interfaces y sistemas, no solo una landing page.

- **Aquí no hay un ganador absoluto.** Hay que comprobar dónde vive el código, qué sale de la herramienta, quién despliega a producción y cómo resuelve un equipo una colisión entre un cambio visual y un cambio del agente.

## No “qué herramienta es mejor”, sino qué interfaz encaja con la siguiente acción

Hay una gran diferencia entre un editor que interpreta una carpeta de código existente, una plataforma que produce una exportación y un editor que construye el proyecto dentro de su propio modelo interno. Por eso examiné las herramientas según el flujo de trabajo real: qué entra, quién puede cambiar, qué se conserva, cómo se integra un agente y qué queda en tus manos el día que dejas de usarlas.

### 01 — Stacki

Un editor visual para un proyecto Astro que ya tienes

- [Sitio oficial](https://stacki.build/)

- [Documentación: introducción](https://stacki.build/docs/introduction/)

- [Documentación: Git y GitHub](https://stacki.build/docs/git-and-github/)

Stacki es el ejemplo más limpio de la tesis de este artículo: no abres un "proyecto Stacki", abres un proyecto Astro normal en tu máquina. La herramienta ejecuta el servidor de desarrollo del proyecto, muestra la página viva y permite editar páginas, plantillas, componentes, estilos, recursos y colecciones de contenido. Los archivos que abre son exactamente los archivos que lee el sistema de build y que subes al repositorio.

En trabajo real puedes pedirle a Codex, Claude Code o Cursor que prepare una página, un componente o una capa de datos; después pasas a Stacki para elegir un titular, cambiar espacios, tratar un estado responsive y mantener el ritmo con la vista. Lo interesante es el límite que el producto establece: el markup que no puede representarse fielmente en el canvas no se reescribe. En su lugar se abre en un editor de código junto a una vista previa viva. Es un detalle de diseño importante, porque prefiere la verdad a la ilusión de control total.

El stack técnico aquí es Astro, los archivos de estilo que ya están en el proyecto y TypeScript para las definiciones de props de los componentes. Las variables CSS se convierten en campos visuales, y Stacki también puede leer tipos de props para ofrecer los campos correctos. Permite elegir breakpoints desde las media queries que ya existen, en lugar de pegar un conjunto imaginario de dispositivos sobre un proyecto distinto.

¿Para quién es? Para un diseñador o desarrollador que trabaja con Astro, quiere que el repositorio y el despliegue existentes sigan siendo la historia principal, y puede aceptar que el editor todavía no entiende cada sintaxis posible. Es menos adecuado para quien necesita un entorno de sistema completo con autenticación, flujos de servidor y datos complejos. Todavía es una herramienta de escritorio relativamente temprana, pero su propia estructura reduce el lock-in de plataforma: sin cuenta, sin nube y sin formato de proyecto propietario. El código es la fuente de verdad, así que tanto un agente como una persona trabajan contra él.

### 02 — Instatic

Un CMS visual, para autoalojamiento y salida HTML portable

- [Sitio oficial](https://instatic.com/)

- [Repositorio de código en GitHub](https://github.com/corebunch/instatic)

- [Documentación oficial](https://github.com/corebunch/instatic/tree/main/docs)

Instatic es la herramienta que más cambió desde el primer borrador de este artículo, así que era importante volver a comprobarla. Es un editor visual y CMS open-source pensado para ejecutarse en tu infraestructura. Su afirmación central no es "quédate con nosotros", sino "el sitio lo tienes tú": diseñas en un canvas, pulsas publicar y archivos HTML simples se escriben en tu servidor. Puedes leerlos en View Source, copiarlos a cualquier host y conservarlos aunque dejes de usar la herramienta.

Eso cambia el flujo de trabajo. En lugar de que cada edición se convierta en una línea manual de código, el editor mantiene una capa de páginas, clases, componentes visuales, medios y contenido. Su importación inteligente puede tomar una carpeta, un archivo ZIP o una exportación estática, convertir CSS en clases editables y variables `:root` en design tokens. Antes de escribir, muestra una colisión de nombres y te permite decidir si renombrar, omitir o sobrescribir; una decisión mucho más importante que "importar y esperar".

La conexión con agentes de código es explícita aquí: Instatic expone un servidor Model Context Protocol (MCP) con herramientas limitadas por capacidad, incluidas creación de contenido, aplicación de CSS, cambio de tokens de color y captura del estado de una página. En otras palabras, un agente puede trabajar sobre el mismo sistema sobre el que trabaja el editor visual, no solo pegar HTML desde fuera. En el lado operativo, el proyecto está documentado como un único servidor Bun con SQLite o Postgres, y la licencia es MIT. Eso ofrece un camino claro de autoalojamiento, pero también deja la responsabilidad de copias de seguridad, actualizaciones y seguridad en el equipo.

Conviene ser precisos: el HTML publicado es portable, pero eso no significa que cualquier carpeta arbitraria de código se convierta en una base viva que pueda editarse de ida y vuelta sin pérdidas. Instatic traduce el sitio a las estructuras de su editor. Encaja especialmente con un estudio o equipo de contenido que quiere control visual, publicación estática y un sitio que le pertenece; menos con quien busca mantener una app React compleja en archivos existentes y editar libremente cada línea.

### 03 — TeleportHQ

Un puente útil entre código estático, editor visual y exportación a frameworks

- [Sitio oficial](https://teleporthq.io/professional-website-builder)

- [Documentación: importación HTML](https://help.teleporthq.io/en/article/how-to-import-html-code-to-teleporthq-67xz31/)

- [Documentación: ver código y exportar](https://help.teleporthq.io/en/article/how-to-download-your-project-1nzcbe6/)

TeleportHQ no promete trabajar sobre cualquier base de código existente como si hubiera sido escrita para ella. Es mucho más interesante cuando entiendes la ruta exacta: importar HTML, CSS y JavaScript simples, editar visualmente el resultado y luego exportar el proyecto en el formato deseado. Puede ser una forma útil de tomar una página estática creada por un agente, dejar que un diseñador siga trabajando sobre ella y finalmente entregar código al equipo de desarrollo.

La limitación aquí no es una nota al pie: la documentación oficial dice explícitamente que no hay que pegar React, Next.js u otros frameworks en la importación. La importación acepta HTML, CSS y JavaScript vanilla. Después puedes hacer cambios finos en el canvas, gestionar componentes, clases CSS y ajustes de página. El código personalizado añadido a nivel de proyecto o como embed puede ejecutarse solo en el sitio publicado, no dentro del canvas; un punto de comprobación importante antes de declarar que todo funciona.

En la otra dirección, TeleportHQ tiene una capa de código basada en un User Interface Definition Language (UIDL). Puede producir versiones para React, Vue, Angular, Next.js, Nuxt o HTML y CSS, con distintas estructuras de CSS. También puedes descargar un ZIP o enviar el proyecto a un repositorio de GitHub. Eso lo hace especialmente útil para un prototipo, páginas de marketing, actualizar un sitio estático o una entrega ordenada entre diseño y desarrollo.

El precio de esa flexibilidad es que no hay garantía de un round-trip completo. Después de exportar el proyecto y desarrollar el código React de forma independiente, no puedes devolverlo al editor de la misma manera. Por eso no presento TeleportHQ como un hogar para un proyecto de largo plazo con un agente externo editando código complejo. Es una excelente herramienta cuando necesitas una transición controlada entre código estático, edición visual y exportación, con documentación clara de exactamente qué entra y qué sale.

<!--spot:signpost-->

### 04 — Webstudio

Un entorno open-source de desarrollo visual con editor, CLI y MCP

- [Sitio oficial](https://webstudio.is/)

- [Explicación oficial de Webstudio MCP](https://webstudio.is/blog/webstudio-mcp-is-more-than-an-api-wrapper)

- [Repositorio de código en GitHub](https://github.com/webstudio-is/webstudio)

- [Documentación de la conexión CLI y MCP](https://www.npmjs.com/package/webstudio)

Webstudio probablemente es la herramienta más cercana a la idea de "una persona y un agente trabajando sobre el mismo sitio mediante interfaces distintas". Es un editor visual open-source que aspira a ser la capa frontal de un sitio: puedes conectar un CMS, una base de datos o una API externa, trabajar con todas las propiedades CSS y publicar en su nube o exportar y autoalojar.

Lo que distingue a Webstudio en 2026 es el Model Context Protocol (MCP). Según su explicación oficial, el sistema fue diseñado para que el editor visual y MCP lean, cambien y construyan el mismo proyecto, y el agente también pueda abrir el resultado en un navegador y comprobarlo visualmente. La conexión CLI está pensada para clientes como Codex, Claude Code, Cursor o un IDE. Es una promesa más significativa que un servidor MCP que solo envuelve una API.

En la práctica, eso significa que puedes dejar que un agente añada una zona de precios, conecte una fuente de contenido u organice tokens; después abres el mismo proyecto en el editor para comprobar jerarquía, breakpoints y accesibilidad. El código aquí no es necesariamente una carpeta arbitraria de JSX como en un proyecto React normal, sino un proyecto Webstudio desde el que puedes construir un sitio estático o una app JavaScript. Es importante entender esa diferencia desde el principio: la fuente de verdad sí se comparte entre persona y agente, pero vive dentro del modelo de proyecto de Webstudio.

En términos de propiedad, el núcleo del builder está bajo licencia AGPL-3.0 y puede autoalojarse. También hay un componente de animación propietario opcional, así que "open source" no te exime de revisar cada componente. Webstudio encaja con diseñadores-desarrolladores y equipos que quieren control serio de CSS, conexiones a fuentes de contenido y un agente capaz de actuar sobre el editor. Es menos adecuado para quien quiere importar una base de código existente sin adaptarse al modelo de la herramienta.

### 05 — Nordcraft

Desarrollo visual para personas que construyen sitios web e interfaces, no solo páginas

- [Sitio oficial](https://nordcraft.com/)

- [Documentación: conceptos básicos](https://docs.nordcraft.com/core-concepts)

- [Documentación: qué es Nordcraft](https://docs.nordcraft.com/about)

- [Documentación: temas y variables CSS](https://docs.nordcraft.com/styling/themes)

Nordcraft viene del mundo del desarrollo visual, así que no es otro page builder con chat. Se describe como un website builder con un agente de AI, basado en HTML, CSS y JavaScript modernos. En el canvas puedes construir componentes, arrastrar y organizar elementos, trabajar con atributos HTML y estilos, y continuar con código personalizado cuando necesitas una capacidad que no tiene interfaz.

El modelo de componentes es central: un sitio puede contener páginas, componentes, variables, fórmulas, eventos y workflows; además puedes crear paquetes de componentes y funciones para compartir entre proyectos. La conexión de datos no es una adición tardía: puedes definir peticiones a APIs, autenticación, transformación de respuestas y un flujo entre server-side rendering (SSR) y client-side rendering (CSR). También hay un editor de animación que produce animaciones CSS sin una dependencia adicional.

Aquí el agente de código y el editor visual no son necesariamente dos extremos de un repositorio Git externo. Participan en el mismo entorno de desarrollo. Nordcraft incluye ramas parecidas a Git, URLs de vista previa viva y un flujo de publicación a la rama principal. Es muy conveniente para un equipo mixto y para un entorno donde quieres ver un cambio antes de que llegue al sitio en vivo, pero no hay que confundirlo con un flujo Git completo con historial, merges y todo el ecosistema de herramientas existente.

La herramienta encaja especialmente con estudios, diseñadores capaces de pensar en HTML y CSS, y personas que desarrollan interfaces ricas conectadas a datos. Ofrece hosting directo y también un camino de autoalojamiento, pero antes de comprometerte con un proyecto largo conviene revisar los límites de exportación, el modelo de precios, los permisos de equipo y la conexión con tu código fuente. La ventaja real no es una etiqueta de "no-code" o "con AI"; es la capacidad de decidir en cada momento si la siguiente acción es diseño, un componente, una fórmula, una API o una conversación con un agente.

## Dónde es fuerte la herramienta y dónde conviene parar y comprobar

| Herramienta | Punto de partida | Qué ocurre con el proyecto | Conexión con agentes | Encaja especialmente con |
| --- | --- | --- | --- | --- |
| **Stacki** | Un proyecto Astro local | Edita los archivos existentes; lo que no puede modelarse queda en código | Cualquier agente que trabaje sobre el mismo repositorio | Un equipo de Astro que quiere edición visual sin nube ni formato nuevo |
| **Instatic** | Un sitio nuevo, exportación estática o carpeta importada | El editor mantiene un modelo; publicar escribe HTML portable en tu servidor | Servidor MCP con herramientas limitadas por capacidad | Un estudio que quiere CMS visual, autoalojamiento y salida estática |
| **TeleportHQ** | HTML, CSS y JavaScript simples | Convierte a un modelo de editor y exporta código en varios formatos | Encaja sobre todo con código estático creado por un agente, no con sincronización React continua | Prototipos, páginas de marketing y una entrega ordenada de diseño a desarrollo |
| **Webstudio** | Un proyecto Webstudio y conexiones de datos | Exportación a sitio estático o app JavaScript; opción de autoalojamiento | MCP y una CLI que operan sobre el mismo proyecto | Personas de diseño y desarrollo que quieren CSS completo, CMS externo y agentes |
| **Nordcraft** | Un proyecto de desarrollo visual | Modelo de componentes, HTML/CSS/JS, hosting o autoalojamiento | Un agente de AI integrado en el editor | Estudios y equipos de producto que construyen interfaces y flujos de datos |

La tabla describe los flujos documentados en el momento de publicación, no una prueba de rendimiento ni una clasificación absoluta. Los precios, límites de producto y capacidad de exportación cambian; para un proyecto real conviene volver a comprobarlos antes de elegir.

## Qué le falta todavía a esta categoría

### Edición verdaderamente bidireccional

Puedes importar código y puedes exportar código. Es mucho más difícil cambiar el mismo componente mediante un agente, un editor visual y ediciones manuales de archivos durante meses, sin que un lado deje de entender al otro. Las buenas herramientas muestran un límite claro en lugar de fingir que el problema está resuelto.

### Una fuente de verdad que no se divide

“El código sigue siendo tuyo” no basta. Hay que preguntar dónde se guarda el sistema de diseño, quién controla el contenido, si Git ve un cambio y cómo restauras una versión. Un proyecto que parece abierto pero depende de la representación privada de la herramienta puede crear un nuevo lock-in.

### Trabajo en equipo y colisiones

Un agente puede cambiar decenas de archivos más rápido que un equipo. Eso también significa que puede romper una convención visual o sobrescribir una decisión tomada en el canvas. Necesitas ramas pequeñas, vistas previas, revisión de cambios y propiedad clara del sistema de diseño.

### Accesibilidad, rendimiento y producción

Un canvas bonito no es una comprobación de accesibilidad. Incluso una exportación “limpia” no garantiza velocidad, semántica, teclado o ajuste móvil. Todavía hay que revisar HTML, encabezados, contraste, peso de recursos, contenido dinámico y despliegue a producción como en cualquier proyecto web real.

Por eso el futuro no es elegir entre código y editor visual. Es un equipo pequeño trabajando sobre el mismo producto: una persona que decide, un agente que expande y un editor que permite ver y dirigir. El código sigue siendo la fuente de verdad, o al menos necesita ser lo bastante transparente para que puedas entenderlo, exportarlo y construir sobre él incluso cuando llegue la próxima herramienta.

## Deja que cada interfaz haga lo que sabe hacer

- **Formula.** Dale al agente de código contexto real: audiencia, contenido, tecnología, accesibilidad, componentes existentes y qué no debe romperse.

- **Construye.** Deja que produzca la estructura amplia, conexiones, variaciones y contenido inicial; después revisa el cambio como revisarías el cambio de un compañero de equipo.

- **Decide visualmente.** Pasa al editor adecuado para ver la página, trabajar ritmo, tipografía, espacios y estados de pantalla sin convertir cada píxel en una discusión textual.

- **Verifica y publica.** Comprueba móvil, teclado, datos reales y despliegue. Un agente puede ayudar con pruebas, pero el resultado se mide en el sitio, no en la promesa de la herramienta.

Si esta distinción suena básica, es buena señal. También es la diferencia entre usar AI para producir más pantallas y construir un flujo de trabajo que puedas repetir. Para una mirada más amplia al papel del diseño cuando AI entra en el proceso, continúa con la [guía de campo para diseñar con AI](/es/resources/ai-design-field-guide). Para quienes construyen agentes como parte del proceso, la [guía del agent harness](/es/resources/pi-coding-agent-ai-agent-harness-local-models) explica cómo conectar un modelo a herramientas y archivos cambia el trabajo en la práctica.

## Cómo crear un sitio web con vibe coding, paso a paso

Si nunca lo has hecho, este es el recorrido completo, de la idea a un sitio publicado:

- **1. Escribe la especificación antes del primer prompt.** Para quién es el sitio, qué acción principal debe hacer el visitante, qué páginas necesita y qué contenido va en cada una. Media página basta. Todo lo que no escribas, el agente lo completará con una suposición genérica.
- **2. Elige dónde vive el código.** Una herramienta en el navegador es la forma más rápida de empezar. Un agente de código sobre una carpeta local te da más control. En ambos casos, asegúrate de que el código se guarde en un repositorio Git desde el primer día.
- **3. Pide la estructura, no el diseño final.** Un primer prompt útil se parece a esto: *"Crea un sitio de cinco páginas para una clínica de fisioterapia. La acción principal es reservar cita. La mayoría de visitantes llega desde Google en el móvil. Cada tipo de tratamiento tiene su propia página con preguntas frecuentes."*
- **4. Revisa cada cambio como el de un compañero.** Mira qué archivos cambió el agente y por qué. Si algo se rompe, vuelve al último punto que funcionaba en lugar de pedirle al agente que se arregle a sí mismo una y otra vez.
- **5. Pasa al editor visual para los detalles.** Espacios, tipografía, ritmo y estados de pantalla: aquí es donde las herramientas de esta guía ahorran más tiempo que cualquier prompt.
- **6. Verifica antes de publicar.** Móvil, teclado, formularios que llegan a su destino, textos alternativos en las imágenes y velocidad de carga.
- **7. Publica con tu propio dominio y conserva el control.** El dominio, el hosting y el repositorio deben estar a tu nombre, aunque otra persona trabaje en ellos.

El paso que más se salta es el primero, y es el que más cambia el resultado: el mismo agente con la misma herramienta construye un sitio muy distinto cuando sabe para quién trabaja.

## Antes de pasar a una herramienta nueva

### ¿Qué es vibe coding?

Es una forma de trabajar en la que formulas intención en lenguaje natural y un agente de código escribe o cambia el código. Es excelente para tareas amplias, pero menos cómodo para ajustes visuales pequeños y precisos.

### ¿Por qué necesitas un editor visual si AI ya puede construir un sitio web?

Una frase es una gran interfaz para definir dirección, estructura o una capacidad nueva. Es una interfaz más torpe para un espacio de 12 píxeles, una jerarquía tipográfica o una decisión de composición que se ve inmediatamente en el canvas.

### ¿Las cinco herramientas son herramientas no-code?

No en el mismo sentido. Algunas exportan código, algunas trabajan sobre una carpeta existente y algunas gestionan su propio proyecto visual. La pregunta importante es dónde se guarda la verdad del proyecto y cómo se mueve entre la persona, el agente y el despliegue a producción.

### ¿Qué herramienta encaja especialmente con un proyecto Astro existente?

Stacki está explícitamente pensado para proyectos Astro locales: ejecuta el servidor de desarrollo del proyecto, edita los archivos mismos y deja el código que no puede modelar en un editor de código con vista previa viva.

### ¿Puedes abandonar estas herramientas en el futuro?

Depende de la herramienta y del tipo de proyecto. Stacki trabaja directamente en archivos Astro; Instatic publica HTML simple en un servidor que controlas; TeleportHQ permite exportar código; y Webstudio ofrece exportación y autoalojamiento. Para Nordcraft, revisa el hosting y la ruta del proyecto antes de comprometerte, porque el trabajo ocurre dentro de su entorno de desarrollo visual.

Si no quieres hacerte cargo de todo este proceso, también puedes construir o actualizar un sitio de negocio mediante el [servicio de construcción de sitios que empieza por las necesidades del negocio](/en/services/websites).

## Profundiza, verifica y luego elige

### Fuentes oficiales

- [Stacki, documentación](https://stacki.build/docs/introduction/)

- [Instatic: sitio, documentación y repositorio](https://instatic.com/)

- [TeleportHQ, importación de código](https://help.teleporthq.io/en/article/how-to-import-html-code-to-teleporthq-67xz31/)

- [Webstudio, capacidades y exportación](https://webstudio.is/features)

- [Nordcraft, conceptos básicos](https://docs.nordcraft.com/core-concepts)
