---
title: "10 preguntas de vibe coding: ¿por dónde empezar de verdad?"
description: "Una lista de puntos de partida open-source para 10 escenarios comunes: usuarios y autenticación, pagos y suscripciones, CRM, chat con IA, subida de archivos, agendas, marketplace, CMS, móvil y despliegue a producción."
kind: "Guía"
---

## 10 preguntas de vibe coding: ¿por dónde empezar de verdad?

En el artículo anterior escribí sobre el error más común del vibe coding: pedirle a la IA que construya un sistema entero desde cero. En la mayoría de los casos ya existe un buen punto de partida. No te ahorrará todo el trabajo, pero sí las partes genéricas, arriesgadas y aburridas, para que puedas concentrarte en lo que hace única a tu idea.

Los enlaces aquí no son una lista de "descárgalo todo". En cada sección, elige el camino que encaje con tu producto, lee el README, revisa la licencia y la actividad reciente, y solo entonces deja que la IA te ayude a entenderlo y adaptarlo.

<!--logos:oss-->

## 1. Necesitas una app con usuarios e inicio de sesión

Si estás construyendo un producto con clientes, un equipo o un área personal, no empieces con un formulario de login. Tienes que resolver registro, contraseñas, verificación de email, permisos y separación entre los datos de distintos usuarios. Para un proyecto SaaS completo, [Next.js SaaS Starter](https://github.com/nextjs/saas-starter) ya incluye usuarios, equipos, permisos básicos y un panel. Si ya tienes un producto y solo necesitas la capa de usuarios y base de datos, [Supabase Next.js User Management](https://github.com/supabase/supabase/tree/master/examples/user-management/nextjs-user-management) es una base más acotada y limpia.

## 2. Necesitas cobrar dinero o gestionar una suscripción

Una suscripción no es solo una pantalla de pago. Tienes que saber qué pasa cuando un cobro falla, cuando se renueva, cuando se cancela y cuando cambia el acceso al producto. [Next.js SaaS Starter](https://github.com/nextjs/saas-starter) te da un camino más completo para un producto SaaS, incluida una página de precios y portal de cliente. Para entender y construir pagos recurrentes de forma enfocada, [Stripe Subscription Use Cases](https://github.com/stripe-samples/subscription-use-cases) es una colección oficial de ejemplos. Si trabajas en Israel u otro mercado, úsalos como base arquitectónica y cambia el proveedor de pagos por el que esté disponible y encaje con el negocio.

## 3. Necesitas gestionar datos, leads, clientes o tareas

Cuando un producto guarda leads, pedidos, tareas o información de clientes, también necesitas reglas claras: quién ve qué, quién puede cambiar qué, y cómo evitar el caos en los datos. [Next.js SaaS Starter](https://github.com/nextjs/saas-starter) encaja para un panel pequeño con usuarios y equipos. Cuando un CRM es de verdad el corazón del producto, puedes aprender de la estructura de [Twenty](https://github.com/twentyhq/twenty), un CRM open-source completo. No recomendaría clonar un sistema enorme solo para construir un formulario de leads, pero sí aprender de él lo que un producto así ya exige.

## 4. Necesitas un chat con IA o un agente que haga trabajo real

Un chat de demostración se monta rápido. Un producto donde la IA guarda conversaciones, usa documentos, ejecuta acciones o restringe acceso a información exige una base mucho más organizada. [Vercel Chatbot](https://github.com/vercel/chatbot) encaja para quien quiere un producto de chat completo que pueda leer, modificar y conectar a distintos modelos. [Open WebUI](https://github.com/open-webui/open-webui) conviene más a una herramienta interna o un espacio de trabajo autocontenido con modelos y permisos, y menos como base ligera para un sitio de marketing. En ambos casos, el trabajo importante es definir qué puede hacer la IA y qué requiere siempre aprobación humana.

## 5. Necesitas subida de archivos, imágenes o documentos

Los archivos parecen una pequeña funcionalidad hasta que necesitas permisos, límites de tamaño, vistas previas, borrado y seguridad. [Backblaze Vibe Coding Starter Kit](https://github.com/backblaze-b2-samples/vibe-coding-starter-kit) es una base útil para un producto con subidas y almacenamiento de objetos, incluido un ejemplo de experiencia de gestión de archivos. Si el archivo es solo una parte pequeña de una app más amplia, [Appwrite](https://github.com/appwrite/appwrite) ofrece capas listas para usuarios, base de datos y almacenamiento. La elección depende de si los archivos son el núcleo del producto o solo una capacidad más dentro de él.

## 6. Necesitas reservas, citas o una agenda

Un sistema de agendas se complica en cuanto añades disponibilidad, cancelaciones, recordatorios, zonas horarias y tipos de servicio. [Cal.com](https://github.com/calcom/cal.diy) encaja cuando la gestión de citas es una parte central del producto y quieres un control más profundo de la lógica. Si solo necesitas integrar una experiencia de reserva dentro de un producto existente, [Cal.com Developer Starter Kit](https://github.com/calcom/developer-starter-kit) es un punto de partida más pequeño. Para un negocio que solo necesita una página de citas, a veces la respuesta correcta es no desarrollar un sistema nuevo en absoluto.

## 7. Necesitas un marketplace o un sistema con dos tipos de usuario

Un marketplace no es una página de producto con un botón de compra. Hay proveedores y clientes, estados, pedidos, a veces comisiones, pagos y un panel de administración para cada lado. [Medusa Restaurant Marketplace](https://github.com/medusajs/examples/tree/main/restaurant-marketplace) demuestra exactamente ese escenario, aunque tu producto no sea de comida a domicilio. [Spree](https://github.com/spree/spree) encaja para quien tiene el comercio como núcleo: catálogo, pedidos, administración y API. Ambos son puntos de partida para proyectos serios, no una plantilla que puedas ejecutar sin entender qué hace.

## 8. Necesitas un sitio o blog que el cliente pueda actualizar solo

No todo sitio necesita un sistema de gestión a medida. Pero si un cliente necesita publicar artículos, cambiar imágenes, actualizar servicios y ver un borrador antes de publicar, conviene partir de una estructura que ya lo resuelve. [Payload Website Template](https://github.com/payloadcms/payload/tree/main/templates/website) te da un sitio, un sistema de administración, medios, borradores, SEO y vista previa en el mismo proyecto. Para un producto basado en contenido estructurado más que en páginas de marketing, [Directus](https://github.com/directus/directus) ofrece un backend abierto para gestionar datos y contenido con interfaz de administración.

## 9. Necesitas una app que funcione bien en teléfonos

Antes de construir una app para iPhone y Android, comprueba si un buen sitio web móvil ya resuelve la necesidad. Si es así, te ahorras dos tiendas de apps, actualizaciones y mucha complejidad. Si de verdad necesitas cámara, notificaciones, trabajo de campo o sensación de app, [Expo Examples](https://github.com/expo/examples) ofrece proyectos listos que conectan capacidades comunes. [Appwrite React Native Starter](https://github.com/appwrite/starter-for-react-native) es útil cuando quieres una app con backend, usuarios y datos desde el principio.

## 10. Necesitas convertir una demo en algo que otras personas puedan usar

Un proyecto que corre en tu ordenador todavía no es un producto. Necesitas un entorno de servidor, variables de entorno, una dirección, una base de datos, logs, copias de seguridad y una forma de actualizar sin tirarlo todo abajo. [Coolify](https://github.com/coollabsio/coolify) es una plataforma de despliegue abierta que puedes autoalojar, adecuada para quien quiere control sobre un VPS y varios proyectos. [Dokploy](https://github.com/Dokploy/dokploy) es un camino similar y relativamente simple para desplegar y gestionar apps en un servidor. No tienes que montar infraestructura compleja el primer día, pero sí saber quién es responsable de los secretos, las copias y las actualizaciones.

<!--spot:notebook-->

## Antes de copiar código

El proyecto correcto no es el que tiene más estrellas, ni tampoco el primer resultado de búsqueda. Revisa cuándo se actualizó por última vez, si tiene documentación de instalación, qué licencia aplica, qué servicios externos requiere, si puedes ejecutarlo en local, y si la arquitectura del producto se parece de verdad a lo que estás construyendo.
