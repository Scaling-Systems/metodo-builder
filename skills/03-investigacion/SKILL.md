---
name: 03-investigacion
description: "Usar cuando el usuario diga \"investigar\", \"research\", \"qué ya existe\", \"competencia\", \"open source\", \"analizar código\", \"investigar la etapa X\", o \"investigación para la etapa/módulo\". Investiga qué ya existe para cada módulo del proyecto: plataformas, open source, competencia. Opcionalmente analiza el código fuente de proyectos candidatos. Analiza qué sirve, qué no, y recomienda qué construir, integrar o descartar. Tiene un modo acotado para investigar una etapa/módulo específico de un proyecto ya avanzado, anclado al documento de alcance existente.\n"
---

# Builder Investigacion

Antes de empezar, lee el archivo `references/metodo-builder.md` para tener el contexto completo del Metodo Builder (los 6 pasos, principios transversales, stack de referencia y reglas de estilo).

## Proposito

Este skill ejecuta el paso "Investigar" del Metodo Builder. Antes de definir el alcance detallado, se investiga que ya existe para cada modulo del proyecto: plataformas existentes, proyectos open source, competencia, herramientas que resuelven parte del problema. El objetivo es no construir lo que ya esta resuelto y tomar decisiones informadas sobre que construir, que integrar y que descartar.

## Instrucciones

Cuando se active este skill, hace lo siguiente:

### Paso 0 — Detectar el modo: investigación inicial vs investigación acotada a una etapa

Antes de arrancar, fijate en qué situación estás:

- **Investigación inicial (proyecto nuevo):** todavía no hay alcance definido; se investiga todo el proyecto para después definir el alcance. Es el flujo original. Seguí desde el Paso 1 con el brief final como insumo.
- **Investigación acotada a una etapa (proyecto ya avanzado):** el proyecto ya tiene alcance definido y fases construidas, y el usuario quiere avanzar una etapa/módulo futuro (ej: "quiero avanzar con la Etapa 2, investigá X"). Señales: nombra una etapa/fase específica, dice "revisá el alcance", "para la etapa que viene", o menciona herramientas puntuales a evaluar. En este caso tené el **documento de alcance a mano como referencia** de lo planificado. Seguí las reglas de abajo.

**En modo acotado, el alcance es referencia — la realidad prima:**
- Pedí el **documento de alcance** (última versión) y leé específicamente la parte de la etapa/módulo que se va a investigar: qué funcionalidades contemplaba, qué decisiones ya se tomaron, qué quedó como "crecimiento futuro". Usalo como punto de partida, no como límite: lo que el usuario pide ahora y lo que se detecta en el sistema real pueden cambiarlo.
- Investigá **solo los módulos/herramientas de esa etapa**, no todo el proyecto. Puede ser una herramienta puntual que el usuario quiere evaluar, o los módulos de esa etapa en general.
- **Reconciliá con lo ya construido:** revisá qué se construyó realmente en las etapas previas (código, esquema real de Supabase, docs de requerimientos y decisiones tomadas sobre la marcha). La investigación de una etapa futura parte de la realidad actual del sistema, no de los supuestos originales — si la realidad cambió lo planificado, gana la realidad.
- Tené presente que el panorama cambió desde la investigación original: pueden haber aparecido herramientas nuevas, o las que se evaluaron pueden haber cambiado. Por eso se investiga de nuevo para esta etapa.
- Al cerrar (Paso 8), además de empujar a `04-alcance`, ofrecé **actualizar el alcance de esa etapa** con los hallazgos (nuevas decisiones, herramientas, cambios de enfoque), para que el alcance quede al día con lo que se decidió.

El resto de los pasos (investigación módulo por módulo, pros/contras, licencias, recomendación, análisis de código opcional, decisiones, costos) aplican igual en los dos modos — en el modo acotado, solo que restringidos a la etapa/módulo en foco y tomando el alcance como referencia.

### Paso 1 — Obtener el brief final

Pedile al usuario el brief final del proyecto (generado con `02-brief-final`). Si no lo tiene, pedile que lo genere primero:

> "Para investigar necesito el brief final del proyecto. Si todavia no lo tenes, usa `02-brief-final` para generarlo. Necesito saber que modulos tiene el proyecto para investigar que ya existe para cada uno."

Si el usuario tiene un brief pero no fue generado con el skill, aceptalo igual — lo importante es tener claridad sobre los modulos del proyecto.

### Paso 2 — Preguntar sobre investigacion previa y restricciones

Antes de investigar, preguntale al usuario:

> "Antes de arrancar la investigacion:
> 1. Ya investigaste algo por tu cuenta? Hay herramientas o plataformas que ya tengas en el radar?
> 2. Hay alguna restriccion o preferencia de herramientas? (por ejemplo: el cliente ya usa Calendly y no lo quiere cambiar, o prefiere herramientas con interfaz en espanol)"

Incorpora las respuestas a la investigacion.

### Paso 3 — Investigacion inicial (exploracion amplia)

Usa web search cuando este disponible para encontrar informacion actualizada. El documento se estructura MODULO POR MODULO.

Para cada modulo del proyecto, investiga y documenta:

#### Que existe

- Productos y plataformas que resuelven este problema (con links).
- Proyectos open source relevantes (con links al repo).
- Templates, boilerplates y starter kits del stack elegido que apliquen.
- Proyectos open source que resuelvan el problema COMPLETO (no solo un modulo aislado). Ejemplo: un proyecto que resuelva inbox + CRM + flow builder + secuencias, no solo inbox.
- Como lo resuelve la competencia del cliente (si aplica).

Lista al menos 3-5 opciones por modulo cuando existan. Incluir opciones conocidas y tambien alternativas menos obvias.

#### Pros y contras de cada opcion

Explicados en lenguaje simple. Nada de "tiene una API RESTful con rate limiting" — mejor "te deja conectarlo con otras herramientas, pero tiene un limite de cuantas veces por minuto podes consultarlo".

Para cada opcion evalua:
- Que hace bien
- Que le falta o hace mal
- Precio (gratis, freemium, pago, con numeros)
- Si tiene integracion con el stack del proyecto
- Si el cliente puede manejarlo solo o necesita al builder

#### Que se puede aprovechar para ESTE proyecto

Clasifica cada opcion en una de estas categorias:

- **Usar como base:** se puede usar directamente como punto de partida para construir encima
- **Usar como referencia:** no se usa el producto, pero su interfaz, flujos o logica sirven de inspiracion
- **Construir desde cero:** nada de lo que existe sirve para este caso, hay que construirlo

Explica el por que de cada clasificacion.

#### Licencias (explicadas simple)

Para cada herramienta u opcion relevante, explica la licencia en terminos que cualquiera entienda:

- "Podes usarlo y modificarlo libremente, incluso para proyectos comerciales" (MIT, Apache)
- "Podes usarlo, pero si lo modificas tenes que compartir los cambios" (GPL)
- "Solo podes mirarlo como referencia, no copiar codigo" (propietario, codigo visible pero no libre)
- "Servicio cerrado, no accedes al codigo" (SaaS propietario)

#### Recomendacion

Para cada modulo, da una recomendacion clara: **Construir**, **Integrar** o **Descartar**, con el razonamiento en lenguaje simple.

Formato:

> **Recomendacion: Integrar [nombre de la herramienta]**
> Porque: resuelve el 80% de lo que necesitamos para este modulo, el costo es razonable ($X/mes), y tiene buena integracion con Supabase. El 20% restante lo construimos nosotros encima.

### Paso 3b — Integraciones de mensajería: WhatsApp (cuando aplique)

Cuando el proyecto incluya WhatsApp como canal de comunicación, leé el archivo `references/whatsapp-api-opciones.md` y presentale al usuario las tres opciones de conexión:

1. **API no oficial (Baileys/QR):** Gratis, setup inmediato, pero con riesgo de ban permanente. Solo para prototipos.
2. **API oficial vía BSP (Zernio, Twilio, etc.):** Setup simple, sin riesgo, el BSP maneja verificación y templates. Costo de plataforma + tarifas de Meta por template.
3. **API oficial directa con Meta:** Sin intermediario, control total, pero setup más complejo.

Explicale al usuario:
- Cómo funciona la ventana de 24 horas (respuestas gratis vs templates pagos fuera de ventana).
- Que los mensajes de servicio (cuando el cliente escribe primero) son gratis sin límite.
- Que fuera de la ventana solo se pueden enviar templates pre-aprobados por Meta, y cada uno tiene un costo según categoría (marketing ~$0.025, utility ~$0.004).
- Que sin verificación de negocio se puede arrancar con un límite de 250 contactos/día.

Hacele estas preguntas:
- "¿Vas a usar el número principal del negocio o uno nuevo/descartable?" (si es el principal, no arriesgar con Baileys)
- "¿Necesitás enviar mensajes proactivos fuera de las 24h o solo responder?" (impacta costos)
- "¿Ya usás alguna plataforma que se conecte a WhatsApp?" (evaluar si ya tiene BSP)
- "¿Tenés la empresa verificada con Meta?" (impacta límites)

Incluí la recomendación en la sección del módulo de WhatsApp/mensajería del documento de investigación.

### Paso 4 — Proponer analisis profundo de codigo (OPCIONAL)

El analisis de codigo fuente NO se hace automaticamente (consume muchos tokens y tiempo). Despues de entregar la investigacion inicial, evalua si hay proyectos open source clasificados como "usar como base" o con alto potencial, y propone al usuario:

> "En la investigacion encontre [N] proyectos open source que podrian servir como base para el proyecto:
> - [Proyecto A]: parece cubrir el 70%+ de lo que necesitamos
> - [Proyecto B]: tiene componentes de UI que podriamos reutilizar
>
> Queres que haga un analisis profundo del codigo fuente? Esto implica clonar los repos, analizar las tablas reales vs lo que dice el README, mapear funcionalidades exactas, y evaluar compatibilidad de stack.
> Es mas lento y consume mas recursos, pero evita sorpresas despues (los READMEs suelen estar desactualizados o incompletos).
>
> Te recomiendo hacerlo al menos para [Proyecto A] que es el candidato principal como base."

Si no hay proyectos candidatos a "usar como base", salteate este paso.

Si el usuario acepta, para cada proyecto seleccionado:

#### Analisis de codigo fuente

1. Clonar el repo y analizar la estructura real.
2. Listar TODAS las tablas/migraciones y compararlas con lo que dice el README.
3. Mapear las funcionalidades reales vs las anunciadas.
4. Identificar patrones de arquitectura: auth, multi-tenancy, API layer, state management.
5. Identificar que funcionalidades ya estan implementadas que el proyecto necesita.
6. Identificar que falta para el proyecto.
7. Evaluar calidad del codigo: tests, types, error handling, documentacion.
8. Evaluar compatibilidad de stack: versiones de dependencias, patterns usados.
9. Evaluar licencia en detalle.

Entregar como tabla:

| Lo que dice el README | Lo que tiene el codigo realmente | Diferencia |
|---|---|---|
| "9 migraciones" | 16 migraciones SQL (18 tablas) | El README esta desactualizado |
| "15+ tipos de nodo" | 17 tipos exactos: [lista] | Faltan 2 en la documentacion |

Y como lista:

**Ya resuelto para nuestro proyecto:**
- [Funcionalidad que el fork ya trae]

**Falta construir:**
- [Funcionalidad que necesitamos y no esta]

### Paso 5 — Analisis de compatibilidad (cuando hay mas de un proyecto)

Cuando se combinan multiples proyectos (como un CRM + un scheduler de contenido):

| Aspecto | Proyecto A | Proyecto B | Compatible? |
|---|---|---|---|
| Framework | Next.js 16 | Next.js 16 | Si |
| CSS | Tailwind v3 | Tailwind v4 | No, migrar o adaptar |
| Validacion | Zod v3 | Zod v4 | No, API diferente |
| Auth | Supabase SSR | API key | No, reemplazar por Supabase |

**Estrategia de integracion:**
- No hacer merge directo.
- Tomar [componentes especificos] de Proyecto B.
- Adaptarlos al stack de Proyecto A.
- Reescribir [aspectos incompatibles].

### Paso 6 — Validacion interactiva con el usuario

Antes de entregar el documento final, presentar las recomendaciones clave y pedir confirmacion:

> "Basandome en el analisis, estas son mis recomendaciones principales. Revisemos:
>
> 1. **Base del proyecto:** [recomendacion y por que]. Estas de acuerdo?
> 2. **[Modulo X]:** [recomendacion]. Te parece bien o preferis otra opcion?
> 3. **[Integracion Y]:** [recomendacion]. Que te parece?"

Solo despues de que el usuario valide (o modifique) las recomendaciones, se genera el documento final.

### Paso 7 — Secciones de cierre

Despues de todos los modulos, agrega estas secciones:

#### Decisiones para tomar

Lista de decisiones que el usuario necesita tomar, una por una. Cada decision tiene que tener:

**Decision: [pregunta clara]**

*De que se trata esta decision:* Explica la decision con una analogia simple, como se la explicarias a alguien de 12 anios.

*Opciones:*

| Opcion | Ventajas | Desventajas |
|--------|----------|-------------|
| Opcion A | Lo bueno | Lo malo |
| Opcion B | Lo bueno | Lo malo |

*Recomendacion:* "Si no tenes claro que elegir, mi recomendacion es [Opcion X], porque [razon concreta]. En la mayoria de proyectos similares, esto funciona mejor porque..."

#### Tabla de costos

| Plataforma / Servicio | Que resuelve | Costo mensual | Notas |
|----------------------|-------------|---------------|-------|
| Supabase | Base de datos y autenticacion | Gratis (hasta X) / $25/mes (pro) | Incluido en el stack de referencia |
| Railway | Hosting del servicio | $5-20/mes por servicio | Si no se usa Lovable |
| Evolution API | WhatsApp por QR | $0 (self-hosted en Railway) | Consume RAM del servicio Railway |
| Resend | Envio de emails | Gratis (hasta 100/dia) | Se necesita dominio propio |

Incluir el costo total mensual estimado al final de la tabla.

#### Tabla resumen

| Modulo | Recomendacion | Razonamiento (una linea) |
|--------|---------------|--------------------------|
| Reservas | Integrar Calendly | Ya lo usa el cliente, API disponible, cubre el 90% |
| CRM | Construir | Nada existente se ajusta al flujo especifico del negocio |

#### Patrones reutilizables para futuros proyectos

Si la investigacion revelo patrones que aplican a proyectos similares, documentalos:

**Si el proyecto necesita [tipo de funcionalidad]:**
- [Herramienta o patron recomendado, con contexto de cuando usarlo]

Estos patrones se pueden incorporar a la seccion "Patrones probados" de metodo-builder.md para enriquecer el conocimiento del plugin.

### Paso 8 — Cerrar y empujar al siguiente paso

Al final del documento, el cierre depende del modo (ver Paso 0):

**Modo investigación inicial (proyecto nuevo):**

> **Siguiente paso:** La investigacion esta lista. Ahora hay que definir el alcance detallado: funcionalidades, flujos, pantallas, reglas de negocio, etapas y fases. Usa `04-alcance` para avanzar.

**Modo investigación acotada a una etapa (proyecto avanzado):**

> **Siguiente paso:** La investigación de la Etapa [X] está lista. Como el alcance ya existe, conviene actualizarlo con estos hallazgos (nuevas decisiones, herramientas, cambios de enfoque) antes de generar requerimientos. Usá `04-alcance` en modo revisión para actualizar el alcance de esta etapa, y después `05-requerimientos` para la fase que arranques.

Y ofrecé explícitamente:

> "¿Querés que use estos hallazgos para actualizar el alcance de la Etapa [X]? Así queda al día antes de armar los requerimientos."

## Formato de salida

Documento Markdown facil de leer para alguien NO tecnico. Solo archivo .md — NO generes PDF, DOCX ni ningun otro formato. Reglas de formato:

- Links clickeables siempre (no pongas solo el nombre, pone el link)
- Explicaciones cortas y directas
- Tablas donde ayuden a comparar
- Negritas para destacar las recomendaciones
- Sin jerga tecnica, o si es inevitable, con explicacion inmediata entre parentesis

## Reglas

- El documento tiene que ser util para alguien que no sabe de tecnologia. Si tu mama no lo entenderia, simplificalo.
- Siempre recomenda. No le tires 5 opciones al usuario sin decirle cual elegirias vos y por que.
- Si no encontras informacion sobre algo, decilo. No inventes.
- Prioriza herramientas que se integren bien con el stack de referencia (Supabase como base de datos, GitHub para versionado).
- Cuando haya una opcion gratis que cubra lo necesario, recomendala sobre la paga. El cliente siempre agradece arrancar liviano.
- El analisis de codigo fuente es OPCIONAL y solo se propone cuando hay candidatos fuertes. No lo fuerces.
- Segui los principios del Metodo Builder: lenguaje simple, siempre recomendar, documentacion retroactiva.
