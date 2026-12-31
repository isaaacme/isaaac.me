Cuando decimos que trabajamos con ChatGPT, Claude o Codex, normalmente no estamos hablando solo de un modelo de inteligencia artificial. Estamos utilizando todo un entorno: conversación, contexto, archivos, permisos, herramientas y una manera de ejecutar acciones.

Me interesa qué ocurre cuando separamos esa infraestructura del modelo que utiliza. Pi Coding Agent ofrece una manera directa de experimentar con esa separación. No es otro modelo de IA, sino un entorno de agente que permite elegir el modelo apropiado para cada trabajo.

En esta serie quiero empezar por la configuración más sencilla y barata posible, comprobar dónde están sus límites y añadir capacidad solo cuando la tarea lo necesita.

## ¿Qué es un AI Agent Harness?

Un modelo de lenguaje recibe información y genera una salida. Por sí solo, no necesariamente sabe dónde está nuestro proyecto, qué archivos puede abrir, cómo ejecutar una prueba o qué servicio externo debe consultar.

Un **AI Agent Harness** es la capa de software que conecta el modelo con el contexto, las instrucciones, los archivos, las herramientas y el entorno de ejecución. Define cómo se realizan las acciones, cómo se incorporan sus resultados y cómo participa una persona en el control del proceso.

Esa diferencia es esencial: explicar cómo crear un archivo no equivale a crearlo. Un agente necesita una manera de actuar y una forma de comprobar el resultado.

<!--logos:pi-harness-->

## Pi frente a ChatGPT, Claude y Codex

ChatGPT, Claude y Codex proporcionan entornos completos, preparados para numerosas tareas. Claude Code, por ejemplo, ofrece un flujo de trabajo de programación desde el terminal, integrado con el ecosistema Anthropic.

[Pi](https://pi.dev/) sigue otro enfoque. Se ocupa de conectar el modelo con las herramientas y permite configurar el proveedor por separado. Podemos probar un modelo comercial, un servicio con acceso gratuito, OpenRouter o un modelo que funcione en nuestro ordenador mediante un endpoint compatible.

| Aspecto | Pi | Claude Code |
|---|---|---|
| Modelo | Seleccionable por separado | Integrado en el ecosistema Anthropic |
| Enfoque | Entorno minimalista, ampliable | Entorno de trabajo preparado |
| Coste | Depende de la configuración y el modelo | Depende de la suscripción o uso de API |
| Útil para | Experimentación, control y modelos locales | Productividad con una herramienta integrada |

No es una competición por encontrar el ganador. En mi trabajo utilizo diferentes herramientas. Lo interesante es disponer del mismo entorno y poder comparar diferentes modelos ante una misma tarea.

<!--spot:launch-->

## Empezar con un modelo gratuito

En el primer experimento no buscamos demostrar hasta dónde llega el mejor modelo del mercado. La pregunta es cuánto trabajo podemos hacer antes de necesitarlo.

La instalación que muestra el artículo original es la siguiente. Antes de ejecutarla, consulta el [Quickstart oficial de Pi](https://pi.dev/docs/latest/quickstart), porque los paquetes y las instrucciones pueden cambiar:

```bash
npm install -g --ignore-scripts @earendil-works/pi-coding-agent
pi
```

Trabaja en una carpeta de prueba. Define las reglas del proyecto y los archivos que no deben modificarse. Pi puede utilizar instrucciones de proyecto como AGENTS.md.

Existe una extensión de terceros, [pi-free](https://pi.dev/packages/pi-free), para experimentar con proveedores y modelos gratuitos o freemium:

```bash
pi install npm:pi-free
```

Antes de instalar extensiones que tendrán acceso al ordenador, revisa sus permisos, la documentación y [el código fuente de pi-free](https://github.com/apmantza/pi-free). Las cuotas de servicios gratuitos pueden cambiar y algunos modelos dejan de estar disponibles.

## Primera tarea: leer y escribir archivos

Crea un archivo que contenga un borrador de correo electrónico. Pide al agente que lo lea, escriba una versión breve y profesional y guarde el nuevo texto en otro archivo sin cambiar el original.

No es una demostración espectacular. Precisamente por eso es útil. Permite verificar que el entorno funciona de principio a fin: el modelo entiende la petición, utiliza las herramientas y produce un resultado comprobable.

Con tareas pequeñas podemos distinguir entre una explicación convincente y una acción que realmente se ha completado.

## Segunda tarea: crear una landing page

Ahora probemos algo más exigente con el mismo agente: crear una página para un pequeño negocio. Hace falta comprender la oferta, plantear la estructura, escribir textos, elegir una jerarquía visual, crear llamadas a la acción y adaptar el diseño a móvil.

Es posible que un modelo gratuito se comporte sorprendentemente bien con tareas acotadas y tenga dificultades al integrar todos esos requisitos. Puede olvidar detalles, generar un diseño genérico, detenerse o escribir código que necesita correcciones.

El objetivo no es provocar un fallo. Es descubrir qué tareas puede resolver bien antes de pagar por un modelo más potente.

<!--spot:results-->

## Modelos locales y OpenRouter

El paso siguiente de la serie consiste en ejecutar modelos localmente mediante [Ollama](https://ollama.com/) o un servidor compatible. Pi documenta la conexión de [modelos personalizados](https://pi.dev/docs/latest/models). La ventaja potencial es tener más control sobre la infraestructura; las limitaciones dependen del hardware y de la capacidad del modelo.

Cuando convenga usar la nube, [OpenRouter](https://openrouter.ai/docs/quickstart) proporciona una API para acceder a diferentes modelos. Así podemos experimentar con un sistema de selección: utilizar una opción económica para operaciones simples y otra más capaz para tareas complejas, considerando también el tiempo de trabajo, la calidad y la privacidad.

La meta no es construir un agente con un solo cerebro, sino entender cómo elegir el modelo adecuado para cada parte de un proceso.

## Preguntas frecuentes

**¿Pi Coding Agent es un modelo de IA?** No. Es un entorno que conecta un modelo con archivos, instrucciones y herramientas.

**¿Se puede utilizar gratis?** Depende del modelo y los servicios elegidos. Hay opciones locales y gratuitas, pero sus límites y condiciones cambian.

**¿Puede funcionar con un modelo local?** Sí, con un servidor y una configuración compatibles. Que una conexión funcione no garantiza que el modelo sepa ejecutar acciones de forma fiable.

**¿Tengo que dejar de usar Claude Code o Codex?** No. Pi es una alternativa de trabajo para explorar y comparar modelos; puedes utilizar varios entornos.

**¿Sirve solo para programar?** No, las herramientas pueden ayudar a procesar archivos y realizar otras tareas. Es importante limitar permisos, definir instrucciones y comprobar el resultado.

**¿Qué pasa al aumentar la complejidad?** Conviene evaluar calidad y esfuerzo de supervisión. Una configuración barata puede costar más en tiempo que un modelo más capaz.

Lecturas relacionadas: [Design MD: guía práctica para diseñar con IA](/es/resources/ai-design-field-guide) y [editores visuales para Vibe Coding](/es/resources/vibe-coding-visual-website-builders). El siguiente experimento está disponible en [hebreo](https://isaaac.me/posts/pi-ollama-local-llm-m1-pro-real-test) y, tras la publicación de la recuperación, en [ruso](/ru/resources/pi-ollama-local-llm-m1-pro-real-test).
