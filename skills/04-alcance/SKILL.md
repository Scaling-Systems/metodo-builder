---
name: 04-alcance
description: "Usar cuando el usuario diga \"definir alcance\", \"funcionalidades\", \"etapas del proyecto\", \"fases\", \"alcance\", \"revisar alcance\", \"actualizar alcance\", \"alcance de la etapa X\", o \"avanzar con la etapa X\". Define el alcance detallado del proyecto: funcionalidades, flujos, pantallas, reglas de negocio, edge cases. Divide en etapas y fases. También tiene un modo revisión para revisar o actualizar el alcance de una etapa/fase específica cuando el proyecto ya está avanzado.\n"
---

# Builder Alcance

Antes de empezar, lee el archivo `references/metodo-builder.md` para tener el contexto completo del Metodo Builder (los 6 pasos, principios transversales, stack de referencia y reglas de estilo).

## Proposito

Este skill define el alcance detallado del proyecto: que se construye, como funciona cada cosa, que pantallas tiene, que reglas de negocio aplican, que pasa en los casos raros, y como se divide el trabajo en etapas y fases. Es un proceso colaborativo — se trabaja CON el usuario, haciendole muchas preguntas para tomar decisiones concretas.

## Instrucciones

Cuando se active este skill, hace lo siguiente:

### Paso 0 — Detectar el modo: definición inicial vs revisión de una etapa

Antes de nada, fijate en qué situación estás:

- **Definición inicial (proyecto nuevo):** todavía no hay alcance; se define de cero a partir del brief e investigación. Seguí el flujo completo desde el Paso 1.
- **Revisión / redefinición de una etapa o fase (proyecto avanzado):** ya existe un documento de alcance y el proyecto tiene etapas/fases construidas, y el usuario quiere revisar o poner al día el alcance de una etapa/fase puntual antes de avanzarla (ej: "revisá el alcance de la Etapa 2", "quiero avanzar con la Etapa 2, actualicemos su alcance"). Señales: nombra una etapa/fase específica, dice "revisar alcance", "actualizar alcance", "avanzar con la etapa X". En este caso NO regeneres todo el proyecto — usá el **Modo revisión** (más abajo, antes de "Formato de salida").

### Paso 1 — Obtener documentos base

Pedile al usuario el brief final y el documento de investigacion:

> "Para definir el alcance necesito dos documentos:
> 1. El brief final del proyecto (de `02-brief-final`)
> 2. El documento de investigacion (de `03-investigacion`)
>
> Pasame los dos o decime si ya los tenemos en la conversacion."

Si falta alguno, sugerile que lo genere primero. Si el usuario quiere avanzar igual, dejalo, pero aclara que el alcance puede quedar incompleto.

Lee ambos documentos completos antes de empezar a hacer preguntas.

### Paso 2 — Definir funcionalidades y flujos (proceso interactivo)

Este paso es una conversacion, no un monologo. Hace preguntas, espera respuestas, y profundiza. No generes todo el alcance de una — trabajalo con el usuario seccion por seccion.

Para cada modulo del proyecto, define:

#### Preguntas obligatorias al inicio del alcance

Antes de entrar modulo por modulo, hace estas preguntas si no se respondieron en el brief:

> "Necesito confirmar algunas cosas antes de definir el alcance:
>
> 1. **Roles:** Los roles van a ser fijos (admin/member/viewer) o el admin va a poder crear roles custom con permisos granulares? Esta decision impacta profundamente la arquitectura.
>
> 2. **Multi-tenancy:** Este sistema va a ser usado por un solo negocio, o por multiples negocios/workspaces separados?
>
> 3. **Hosting:** Ya se decidio entre Lovable y Railway/Hostinger? (si no, explicar diferencias segun metodo-builder.md)
>
> 4. **Inteligencia Artificial:** ¿El sistema va a usar IA? Si sí:
>    - ¿BYOK (Bring Your Own Key — el dueño del negocio pone sus propias API keys) o keys centralizadas del builder?
>    - ¿Multi-provider (que el usuario elija entre OpenAI, Anthropic, Google) o un solo proveedor fijo?
>    - ¿Para qué se va a usar la IA? (asistente, generación de contenido, análisis, automatización)
>    - Si el proyecto incluye IA, esto impacta el modelo de datos (tabla de API keys, configuración por provider), la arquitectura (capa de abstracción de providers), y los costos (BYOK = costo para el usuario final, no para el hosting).
>
> 5. **Almacenamiento de archivos:** ¿El sistema va a manejar archivos subidos por usuarios o generados por el sistema (fotos, documentos, media)?
>    - Si sí: ¿cuánto volumen se espera? (algunos MB vs varios GB)
>    - ¿Los archivos son temporales (se procesan y se borran) o permanentes (se guardan para siempre)?
>    - Esto define si alcanza con el tier gratuito de Supabase Storage (1GB) o se necesita plan Pro (100GB)."

#### Funcionalidades

Pregunta al usuario y define cada funcionalidad con:
- **Nombre claro** (sin jerga tecnica)
- **Descripcion:** que hace, en una o dos oraciones
- **Prioridad:** Must-have (sin esto no funciona) vs Nice-to-have (mejora la experiencia pero se puede vivir sin ello)
- **Origen** (cuando el proyecto es un fork o usa herramientas existentes): "Ya existe en [nombre del fork]", "Extender de [nombre]", o "Construir nuevo"

Para definir prioridades, guia al usuario con esta pregunta:

> "Si el sistema se lanzara manana con SOLO esta funcionalidad y nada mas, el cliente podria operar? Si la respuesta es si, las demas son nice-to-have para esta etapa."

#### Flujos principales

Describe cada flujo como una historia, paso a paso:

"El cliente entra a la app. Ve el calendario con los turnos disponibles. Elige un horario. El sistema le pide nombre, telefono y email. Confirma. El sistema le manda un WhatsApp con la confirmacion y un recordatorio 24 horas antes."

Para cada flujo, pregunta:
- "Que pasa si [caso raro]?" (cancelacion, error, duplicado, usuario sin datos)
- "Quien puede hacer esto? Todos o solo algunos roles?"
- "Hay algun paso que hoy hacen manual y quieren automatizar?"

#### Pantallas

Lista las pantallas que el sistema necesita. Para cada una:
- Nombre de la pantalla
- Que ve el usuario ahi
- Que acciones puede tomar
- Desde donde llega y hacia donde va

No hace falta disenar las pantallas — solo listar que necesita existir.

#### Conexiones e integraciones

Define que se conecta con que:
- Integraciones externas (WhatsApp, calendario, pasarela de pago, etc.)
- Flujo de datos entre modulos internos
- Que NO se conecta (y por que, si es relevante)

##### Nota sobre integraciones del mismo proveedor

Cuando el proyecto necesita múltiples APIs del mismo proveedor (ej: Google Calendar + Gmail + Drive, o Microsoft Calendar + Teams + OneDrive), preguntar:

> "¿Hacemos un solo flujo de conexión (un botón 'Conectar Google') que pida todos los permisos juntos, o conexiones separadas por servicio?"

| Opción | Ventaja | Desventaja |
|--------|---------|------------|
| OAuth unificado | El usuario conecta una sola vez. UX simple | Pide más permisos de los que tal vez necesite ahora |
| Conexiones separadas | Permisos granulares, el usuario entiende qué da acceso a qué | Múltiples flujos de autenticación, más fricción |

**Recomendación:** OAuth unificado cuando los servicios se van a usar todos en la misma etapa. Separados cuando algunos servicios son de etapas futuras (no pedirle permisos que no se van a usar todavía).

##### Scheduler vs Motor de automatización

Cuando el proyecto tiene tanto automatizaciones basadas en eventos como tareas programadas, hacer la distinción:

- **Motor de automatización / Flow builder:** Se dispara cuando ALGO PASA (un contacto envía un mensaje, se crea una venta, se cancela un turno). Tiene un trigger (evento) y una secuencia de acciones. Es para lógica de negocio reactiva.
- **Scheduler / Cron:** Se ejecuta PERIÓDICAMENTE sin que nadie lo dispare (todos los lunes generar reporte, cada 1ro del mes cobrar suscripciones, cada hora verificar recordatorios). Es para operaciones internas programadas.

Pregunta clave: "¿Esta automatización se dispara porque alguien hizo algo, o se ejecuta sola en un horario fijo?"
- Si alguien hizo algo → Flow builder
- Si es periódica → Scheduler

Ambos pueden coexistir. Los eventos del scheduler PUEDEN alimentar el flow builder (ej: "cada lunes el scheduler revisa leads inactivos → dispara un flow de reactivación para cada uno").

##### Estrategia de canales y plataformas

Cuando el proyecto integra múltiples canales (redes sociales, mensajería, email, etc.), evaluar cada canal por separado:

> "Para cada canal, necesitamos decidir:"

| Canal | Vía BSP/intermediario | API directa | Costo | Recomendación |
|-------|----------------------|-------------|-------|---------------|
| [Canal 1] | [Nombre BSP] — tier gratuito disponible | Requiere app verificada | $0 vs $X/mes | BSP si tiene tier gratuito |
| [Canal 2] | No hay BSP razonable | API simple, buena documentación | $0 (tier gratuito) | API directa |
| [Canal 3] | [Nombre BSP] — $X/mes | Compleja, requiere revisión | $X vs $0 | BSP si simplifica |

Criterios para decidir:
- **¿Hay BSP con tier gratuito que cubra el volumen inicial?** → Usarlo (menos código, más rápido)
- **¿La API directa es simple y bien documentada?** → API directa (más control, sin dependencia)
- **¿El volumen es bajo y puede esperar?** → Dejarlo para una etapa futura
- **¿El canal es crítico para el negocio?** → Implementar ahora, con la opción más robusta

#### Edge cases y reglas de negocio

Esta es la seccion que separa un alcance amateur de uno profesional. Para cada modulo, preguntale al usuario sobre los casos raros:

> "Pensemos en los casos raros. Que pasa si..."
> - "...un cliente cancela 5 minutos antes del turno?"
> - "...alguien llega sin reserva y hay lugar?"
> - "...se cargan dos reservas para el mismo horario?"
> - "...el cliente no tiene WhatsApp?"
> - "...el pago falla a mitad del proceso?"

Define las reglas de negocio que surjan:
- Estados y ciclo de vida (una reserva puede estar: pendiente, confirmada, cancelada, completada, no-show)
- Permisos por rol (que puede hacer cada quien)
- Limites y validaciones (maximo de reservas por dia, horarios disponibles, etc.)
- Politicas del negocio que afectan al sistema (politica de cancelacion, penalizaciones, etc.)

##### Patrón: Preview → Approve → Render

Cuando el sistema genera contenido visual (imágenes para redes, PDFs, reportes, documentos), aplicar este patrón:

1. **Generar preview liviano** — HTML/CSS interactivo, editable, sin costo de render
2. **El usuario revisa y aprueba** — puede pedir cambios sin desperdiciar renders
3. **Renderizar solo lo aprobado** — conversión a PNG/PDF/formato final solo cuando el usuario confirma

Esto aplica a: contenido para redes sociales, generación de documentos, materiales de marketing, cualquier cosa que se "exporta" a un formato final.

Pregunta al usuario: "¿El sistema va a generar contenido visual que el usuario tenga que aprobar antes de publicar/enviar?" Si la respuesta es sí, contemplar este patrón en el alcance.

##### Patrón: Motor de reglas con prioridades

Cuando una regla de negocio tiene excepciones (comisiones diferentes por producto, descuentos por cliente, precios especiales por horario), definir el patrón:

1. **Reglas globales:** Aplican a todos (ej: "comisión del 10% para todo vendedor")
2. **Excepciones:** Reglas que sobreescriben la global para casos específicos (ej: "vendedor Juan tiene 15% en el producto Premium")
3. **Orden de evaluación:** Las excepciones se evalúan de más específica a más general. La primera que matchea gana (como un firewall).

Pregunta al usuario:
> "¿Hay casos donde la regla cambia dependiendo del [producto/cliente/vendedor/horario]? Si sí, ¿cuántas excepciones esperás tener?"

- Pocas excepciones (< 5): Se pueden manejar con configuración simple
- Muchas excepciones o reglas complejas: Motor de reglas con tabla de prioridades

Este patrón aplica a: comisiones, descuentos, pricing variable, asignación de leads, niveles de servicio, y cualquier lógica donde "generalmente es X, pero a veces es Y".

### Paso 3 — Hacer preguntas de decision

A lo largo del proceso, van a surgir decisiones. Cada decision se presenta asi:

**Decision: [pregunta]**

Opciones con explicacion en lenguaje simple:

| Opcion | Que implica | Esfuerzo |
|--------|------------|----------|
| Opcion A | Descripcion clara | Bajo / Medio / Alto |
| Opcion B | Descripcion clara | Bajo / Medio / Alto |

**Recomendacion:** "Mi recomendacion es [Opcion X] porque [razon]. Si mas adelante necesitas [la otra opcion], se puede agregar en una etapa futura."

Tipos de decisiones tipicas:
- Must-have vs nice-to-have para cada funcionalidad
- Como funcionan los procesos del negocio (si no quedo claro del brief)
- Roles y permisos: quien puede ver y hacer que
- Integraciones: cuales son necesarias ahora y cuales pueden esperar
- Decisiones de negocio que impactan el sistema (politica de cancelacion, precios, reglas de uso)
- Edge cases: que hacer en cada caso raro
- Extensibilidad: cuando un módulo va a crecer en etapas futuras, ¿se diseña con un registro extensible o se hardcodea?

#### Decisión específica: Extensibilidad de módulos

Cuando un módulo va a incorporar nuevos tipos, acciones o integraciones en etapas futuras, preguntá:

> "Este módulo ([nombre]) va a crecer con nuevos [tipos/acciones/nodos] en etapas futuras. Hay dos formas de diseñarlo:"

| Opción | Qué implica | Esfuerzo inicial |
|--------|------------|------------------|
| Registro extensible | Se definen los tipos en una tabla/config. Agregar uno nuevo es agregar un registro, no cambiar código | Medio |
| Hardcodeado | Los tipos están en el código. Agregar uno nuevo requiere un deploy | Bajo |

**Recomendación:** "Si el módulo va a tener más de 3-4 tipos diferentes a lo largo del proyecto, hacelo extensible desde el inicio. El esfuerzo extra es mínimo comparado con reconstruirlo después."

Ejemplos comunes donde aplica:
- Flow builder / automatizaciones → registro de nodos/triggers
- Agente IA → registro de herramientas/tools disponibles
- Notificaciones → registro de canales y templates
- Reportes → registro de métricas y widgets

#### Decision especifica: WhatsApp (cuando el proyecto lo incluya)

Cuando el proyecto incluya WhatsApp como canal, lee el archivo `references/whatsapp-api-opciones.md` y presenta esta decision:

**Decision: ¿Como conectar WhatsApp?**

| Opcion | Que implica | Costo | Riesgo |
|--------|------------|-------|--------|
| API no oficial (Baileys/QR) | Setup inmediato, sin verificacion. Evolution API o similar | $0 por mensaje, solo hosting (~$5-10/mes) | Alto: ban permanente del numero, sin apelacion |
| API oficial via BSP (ej: Zernio, Twilio) | El BSP maneja verificacion y templates. Setup en horas/dias | Plataforma del BSP + tarifa Meta por template | Ninguno |
| API oficial directa con Meta | Sin intermediario, control total. Setup en dias/semanas | Solo tarifa Meta por template | Ninguno |

**Recomendacion:** "Para la mayoria de proyectos, recomiendo arrancar con Baileys para el MVP si el numero es descartable, y migrar a API oficial via BSP antes de entrar en produccion con clientes reales. Si el usuario va a usar el numero principal del negocio, ir directo con API oficial."

Preguntale al usuario:
- "¿Vas a usar el numero principal del negocio o uno nuevo?" — si es el principal, API oficial desde el dia 1.
- "¿Necesitas enviar mensajes proactivos fuera de las 24h?" — si solo responde, el costo de la API oficial es $0.
- "¿Ya usas alguna plataforma para otros canales (Zernio, etc.)?" — si ya tiene BSP, sumar WhatsApp ahi.

Documenta la decision en la seccion de "Decisiones y reglas de negocio" del alcance, incluyendo:
- Opcion elegida para el MVP/prototipo.
- Plan de migracion a API oficial (en que fase/etapa).
- Estimacion de costos de mensajes segun el volumen esperado.

### Paso 4 — Dividir en etapas, fases y bloques

Con todas las funcionalidades y decisiones definidas, organiza el trabajo en tres niveles:

#### Etapas

Una **ETAPA** es un bloque grande del proyecto que puede funcionar como una propuesta independiente. Cada etapa entrega valor por si sola.

Ejemplo:
- **Etapa 1:** Sistema operativo del negocio (agenda, clientes, reservas)
- **Etapa 2:** Portal del cliente (acceso propio, historial, pagos online)
- **Etapa 3:** Analitica y reportes (dashboard, metricas, exportacion)

#### Fases

Una **FASE** es un periodo de trabajo de 1-2 semanas DENTRO de una etapa. Cada fase tiene un entregable concreto y testeable, y se compone de varios bloques de ejecucion.

Ejemplo dentro de Etapa 1:
- **Fase 1 (semana 1):** Foundation — auth, config, CRM, integraciones
- **Fase 2 (semana 2):** Comunicacion — inbox, conversaciones, flows, secuencias
- **Fase 3 (semana 3):** Inteligencia — agente IA, analytics, testing integral

Criterios para dividir en fases:
- Cada fase dura 1-2 semanas (dedicacion full time de 8-10 horas/dia)
- Cada fase entrega algo que se puede probar
- Las dependencias van primero (no podes hacer reservas sin clientes)
- La Fase 1 siempre incluye: autenticacion, roles basicos, configuracion del sistema
- Lo nice-to-have va en las ultimas fases de cada etapa

#### Extras independientes

Un **EXTRA** es un módulo opcional e independiente que no forma parte del flujo secuencial de etapas. Los extras:

- Se pueden construir en cualquier momento después de la etapa de la que dependen
- No dependen entre sí (el cliente puede elegir el Extra C sin necesitar el Extra B)
- Funcionan como propuestas independientes que el cliente contrata por separado
- Pueden tener sus propias fases internas si son complejos

Ejemplo:
- **Extra A:** Integración con calendario externo (depende de Etapa 1)
- **Extra B:** Portal público del negocio (depende de Etapa 1)
- **Extra C:** Módulo de comisiones (depende de Etapa 2: Ventas)

Cuándo usar extras vs etapas:
- Si el módulo es **requisito para otros** → Etapa (secuencial)
- Si el módulo es **independiente y opcional** → Extra
- Si el cliente dice "eso estaría bueno pero no sé si lo voy a necesitar" → probablemente es un Extra

En la tabla de mapa (sección 6.1), los extras van después de las etapas.

#### Bloques de ejecucion

Un **BLOQUE** es la unidad minima de ejecucion — un conjunto de funcionalidades relacionadas que se pueden construir juntas en una sola sesion de Claude Code (un prompt grande) o en una serie de prompts a Lovable.

Cada bloque:
- Agrupa funcionalidades que comparten contexto (mismas tablas, mismas pantallas, misma logica)
- Es autocontenido: incluye todo lo que la IA constructora necesita para ejecutar sin ambiguedad
- Se ejecuta en 1 dia de trabajo (8-10 horas)
- Produce algo que se puede probar inmediatamente

Criterios para agrupar funcionalidades en un bloque:
- Tocan las mismas tablas de la base de datos → mismo bloque
- Comparten las mismas pantallas → mismo bloque
- Una depende de la otra dentro de la misma sesion → mismo bloque
- Son independientes y no comparten contexto → bloques separados

Ejemplo de una fase dividida en bloques:

**Fase 1: Foundation (1 semana)**
- **Bloque 1 (dia 1):** Auth + roles + workspaces + configuracion del negocio
- **Bloque 2 (dia 2):** CRM de contactos + tags + segmentos + busqueda
- **Bloque 3 (dia 3):** Setup de integraciones (APIs externas, webhooks, keys)
- **Dia 4:** Testing de la fase + correcciones + colchon
- **Dia 5:** Colchon / inicio de la siguiente fase

Cada fase tipicamente tiene 2-4 bloques de ejecucion + 1-2 dias de testing y colchon.

**Importante para las estimaciones de tiempo:** Con desarrollo asistido por IA (Claude Code o Lovable), un bloque que antes tomaba 1-2 semanas con un desarrollador manual ahora se ejecuta en 1 dia. Las fases se estiman en base a bloques, no a semanas de desarrollo tradicional.

#### Testing

El testing es parte del alcance, no algo que "se hace si sobra tiempo". Incluir siempre:

**Testing por bloque (rapido, obligatorio):**
- Despues de ejecutar cada bloque, dedicar medio dia a testear lo construido.
- Que se testea: funcionalidades del bloque, que no se rompio lo anterior, responsive basico.
- Esto NO es testing exhaustivo — es una verificacion rapida para detectar problemas graves antes de seguir.

**Testing de fase (obligatorio):**
- Al final de cada fase (despues de todos los bloques), dedicar 1 dia a testing mas completo.
- Que se testea: integracion entre bloques, flujos end-to-end de la fase, responsive, estados vacios/error.
- Quien testea: el builder y opcionalmente el cliente (para feedback temprano).

**Testing final de la etapa (obligatorio):**
- Al cierre de cada etapa, agregar 2-3 dias de testing integral.
- Incluye: testing end-to-end de todos los flujos completos, testing de seguridad basico (RLS, permisos, autenticacion), testing de performance (tiempos de carga, queries pesadas), testing en dispositivos reales (mobile + desktop, distintos navegadores).
- El testing final es la ultima fase de cada etapa. No se entrega al cliente sin pasar por aca.

**Como se refleja en los tiempos:**
- Cada fase de 1 semana incluye: 2-4 dias de ejecucion de bloques (con sus tests rapidos) + 1 dia de testing de fase + colchon.
- Fases con setup de APIs externas agregan 0.5-1 dia extra (configuraciones externas pueden tener friccion).
- El testing final de la etapa se suma como fase adicional de 2-3 dias al cierre.

**Importante:** El sistema se disena pensando en el crecimiento. Aunque solo se construya la Etapa 1 ahora, el modelo de datos y la arquitectura contemplan las etapas futuras. Ejemplo: si en Etapa 2 va a haber pagos, el modelo de la Etapa 1 ya tiene un campo para estado de pago aunque no se use todavia.

### Paso 5 — Comparar con el brief final

ANTES de entregar el documento, compara el alcance definido contra el brief final. Busca diferencias significativas:

- Funcionalidades que se agregaron y no estaban en el brief
- Funcionalidades del brief que se descartaron o cambiaron
- Prioridades que se reorganizaron
- Etapas que se rearmaron

Si hay cambios significativos, proponele al usuario actualizar el brief:

> "El alcance que definimos tiene diferencias importantes con el brief original:
> - [Lista de cambios]
>
> Queres que genere una version actualizada del brief con estos cambios? Es importante que el brief y el alcance esten alineados."

Si el usuario acepta, genera una nueva version del brief con los cambios marcados (usar ~~tachado~~ para lo que se saco y **negrita** para lo que se agrego).

### Paso 6 — Generar el documento de alcance

Entrega un documento Markdown con estas secciones:

#### 6.0 — Encabezado y base tecnica

Cuando el proyecto es un fork o usa un proyecto base, incluir una linea de contexto tecnico:

> **Base tecnica:** Fork de [nombre del proyecto], [N] tablas en [N] migraciones, [tecnologias principales]. Licencia [tipo].

Tambien incluir:
- **Hosting decidido:** Lovable / Railway / Hostinger / otro.
- **Multi-tenancy:** Si / No / Pendiente.

#### 6.0b — Arquitectura de hosting

Si la decision de hosting ya se tomo, documentar la arquitectura:

| Servicio | Plataforma | Comunicacion | Costo estimado |
|----------|-----------|-------------|---------------|
| App principal | Railway / Lovable | - | $X/mes |
| Evolution API (si aplica) | Railway | Red privada interna | $0 (mismo proyecto) |
| Base de datos | Supabase | HTTPS | Gratis / $25/mes |

Después de la tabla de arquitectura, incluir una estimación de costos operativos mensuales:

**Costos operativos mensuales estimados:**

| Servicio | Mínimo | Máximo | Notas |
|----------|--------|--------|-------|
| Hosting | $X | $X | Depende del tráfico |
| Base de datos | $0 | $25 | Free tier vs Pro |
| Mensajería (si aplica) | $X | $X | Según volumen |
| IA (si aplica) | $0 | $X | BYOK: el costo lo paga el usuario |
| Storage (si aplica) | $0 | $X | Incluido en plan o separado |
| **Total estimado** | **$X** | **$X** | |

- **Mínimo:** Uso básico, pocos usuarios, tier gratuito donde exista.
- **Máximo:** Uso intensivo, todos los servicios en plan pago, volumen alto de mensajes/IA.
- Aclarar qué cosas escalan con el uso (mensajes, storage, tokens de IA) vs costos fijos (hosting, planes base).

Cuando el sistema maneja archivos/media, documentar la estrategia de storage:

| Tipo de archivo | Almacenamiento | Retención | Límite |
|----------------|----------------|-----------|--------|
| Fotos de perfil | Supabase Storage | Permanente | 5MB por archivo |
| Media de contenido | Supabase Storage | Permanente | 50MB por archivo |
| Archivos temporales | Filesystem del servidor | Se borra después de procesar | — |

Incluir nota sobre escalabilidad: "Si el volumen supera el límite del plan actual, migrar a Cloudflare R2 o AWS S3 como storage externo."

#### 6.1 — Mapa de etapas, fases y bloques

Tabla visual que muestra la estructura completa:

| Etapa | Fase | Bloques | Duracion estimada | Que se entrega |
|-------|------|---------|-------------------|----------------|
| Etapa 1: [nombre] | Fase 1: [nombre] | 3-4 bloques | 1 semana | Auth, config, CRM + testing de fase |
| | Fase 2: [nombre] | 3-4 bloques | 1 semana | Inbox, conversaciones, flows + testing de fase |
| | Fase 3: [nombre] | 2-3 bloques | 1 semana | Agente IA, analytics + testing de fase |
| | **Testing final** | — | 2-3 dias | Testing integral, seguridad, performance, dispositivos |
| Etapa 2: [nombre] | Fase 1: [nombre] | 3-4 bloques | 1 semana | [funcionalidades] + testing de fase |
| | **Testing final** | — | 2-3 dias | Testing integral de la etapa |
| Extra A: [nombre] | Fase única | 2-3 bloques | 1 semana | [funcionalidades] + testing |
| Extra B: [nombre] | Fase 1 | 3 bloques | 1 semana | [parte 1] + testing |
| | Fase 2 | 2 bloques | 1 semana | [parte 2] + testing |

Despues de la tabla de fases, detallar los bloques de cada fase:

**Fase 1: [nombre]**
| Bloque | Dia | Que se construye | Contexto compartido |
|--------|-----|------------------|---------------------|
| Bloque 1 | Dia 1 | Auth + roles + workspaces | Tablas: users, roles, workspaces |
| Bloque 2 | Dia 2 | CRM contactos + tags | Tablas: contacts, tags, segments |
| Bloque 3 | Dia 3 | Setup integraciones | APIs: Zernio, Evolution, Resend |
| Testing | Dia 4-5 | Testing de fase + colchon | — |

#### 6.2 — Funcionalidades por bloque

Para cada fase, lista las funcionalidades agrupadas por bloque:

**Etapa 1 > Fase 1: [nombre] > Bloque 1: [nombre]**

| Funcionalidad | Descripcion | Prioridad | Origen |
|---------------|-------------|-----------|--------|
| Login con email | El usuario entra con email y contrasena | Must-have | Construir nuevo |
| Roles (admin/operador) | Dos niveles de acceso | Must-have | Construir nuevo |
| Configuracion del negocio | Nombre, horarios, logo | Must-have | Construir nuevo |
| Recuperar contrasena | Email para resetear acceso | Nice-to-have | Construir nuevo |

**Etapa 1 > Fase 1: [nombre] > Bloque 2: [nombre]**

| Funcionalidad | Descripcion | Prioridad | Origen |
|---------------|-------------|-----------|--------|
| ... | ... | ... | ... |

La columna "Origen" indica si la funcionalidad ya existe en el fork/template base ("Ya existe en [nombre]"), si se extiende de algo existente ("Extender de [nombre]"), o si se construye de cero ("Construir nuevo"). En proyectos greenfield, todas son "Construir nuevo".

Las funcionalidades de un mismo bloque comparten contexto (tablas, pantallas, logica). Esto es lo que permite ejecutar cada bloque como un unico prompt a Claude Code o una serie de prompts a Lovable.

#### 6.3 — Flujos principales

Los flujos definidos en el Paso 2, ya pulidos y completos.

#### 6.4 — Decisiones y reglas de negocio

Todas las decisiones tomadas durante el proceso, documentadas con la opcion elegida y el razonamiento.

Todas las reglas de negocio definidas, organizadas por modulo.

#### 6.5 — Fuera de alcance

Lo que explicitamente NO se incluye, organizado por etapa.

#### 6.6 — Consideraciones para crecimiento futuro

Que hay que tener en cuenta en la Etapa 1 para que las etapas futuras no requieran reconstruir. Ejemplo:

- "El modelo de clientes incluye un campo `tipo` (individual/empresa) aunque en Etapa 1 solo se use individual, para no migrar datos cuando se agreguen empresas en Etapa 2."
- "La tabla de reservas tiene una relacion con `pagos` aunque el modulo de pagos sea de Etapa 2."

Cuando el proyecto incluye IA, documentar el roadmap de evolución:

- **Etapa base:** Agente IA básico con herramientas limitadas (ej: solo responde preguntas sobre los datos del CRM). Arquitectura de tool calling ya preparada con registro extensible.
- **Etapas siguientes:** Cada nuevo módulo agrega herramientas al agente (cuando se construye ventas, el agente puede consultar ventas). La interfaz de chat y el loop de agente no cambian — solo se registran nuevas herramientas.
- **Extras opcionales:** Capacidades avanzadas como auto-mejora, browser automation, sub-agentes paralelos.

**Clave para el diseño:** El agente de la primera etapa debe usar un patrón de herramientas registrables (tool registry) para que agregar capacidades en etapas futuras sea agregar un registro, no reescribir el agente.

#### 6.7 — Brief actualizado (si aplica)

Si se genero una version actualizada del brief, incluirla aca o como documento separado segun prefiera el usuario.

### Paso 7 — Cerrar y empujar al siguiente paso

Al final del documento, incluir siempre este cierre:

> **Siguiente paso:** El alcance esta definido. Ahora arrancamos con el documento de requerimientos de la Fase 1 de la Etapa 1, donde se detallan las especificaciones tecnicas para construir. Usa `05-requerimientos` para avanzar.

## Modo revisión — revisar/redefinir el alcance de una etapa o fase (proyecto avanzado)

Usá este modo cuando el proyecto ya está en marcha y el usuario quiere revisar o poner al día el alcance de una etapa/fase específica antes de avanzarla (ver Paso 0). La idea es que el usuario pueda abrir un chat nuevo y decir "quiero avanzar con la Etapa X, revisá su alcance", sin rehacer el proyecto entero. Es una mini-corrida del pipeline (reconciliar → investigar si hace falta → decidir → actualizar), acotada a esa etapa, que usa el **documento de alcance original como referencia de lo planificado** — no como algo intocable. Lo que prima sobre lo escrito es lo que el usuario pide ahora y lo que se detectó en el código o en decisiones ya tomadas; cuando eso cambia lo planificado, el alcance se actualiza para reflejarlo.

No sigas los Pasos 1 a 7 de punta a punta. En su lugar:

### R1 — Cargar el alcance vigente y enfocar la etapa
- Pedí el **documento de alcance** (última versión, ej: `alcance-etapa1-v3`) y confirmá con el usuario cuál es la vigente si hay varias.
- Leé específicamente la parte de la etapa/fase en foco: qué contempla, qué decisiones se tomaron, qué quedó como "crecimiento futuro" y "fuera de alcance".
- Este documento es la referencia de lo planificado: todo lo que revises se compara contra lo que decía, para ver qué sigue vigente y qué cambió. No es un límite — si la realidad o el pedido actual cambian lo planificado, eso prima y el alcance se actualiza.

### R2 — Reconciliar con lo realmente construido (as-planned vs as-built)
- Revisá qué se construyó de verdad en las etapas/fases previas: el código, el esquema real de Supabase, los documentos de requerimientos ya generados, la bitácora de construcción y las decisiones tomadas sobre la marcha.
- Detectá dónde la realidad se desvió del alcance original: cosas que se hicieron distinto, campos/tablas que ya existen o faltan, decisiones que cambian los supuestos de la etapa que viene.
- Resumíselo al usuario: "El alcance de la Etapa X asumía A, B, C; en la construcción real pasó A', B, C'. Esto afecta el alcance de la etapa que viene así: …".

### R3 — Investigar si la etapa lo requiere (opcional, vía `03`)
- Preguntá si esta etapa necesita investigación fresca: pueden haber aparecido herramientas nuevas, o las evaluadas originalmente cambiaron.
- Si sí, usá `03-investigacion` en su **modo acotado** (investigación de una etapa de proyecto avanzado, anclada al alcance) para investigar los módulos/herramientas de esta etapa. Los hallazgos vuelven acá.

### R4 — Tomar decisiones de la etapa
- Con lo reconciliado y lo investigado, presentá las decisiones de esta etapa igual que en el Paso 3 (opción A/B, esfuerzo, recomendación), pero acotadas a la etapa en foco.

### R5 — Actualizar el alcance en su lugar (versionado)
- Actualizá el documento de alcance existente, NO generes uno nuevo desde cero. Subí la versión (v3 → v4) y marcá los cambios: ~~tachado~~ para lo que sale, **negrita** para lo que entra.
- Tocá solo lo que cambió (la etapa en foco, sus fases/bloques, decisiones, fuera de alcance, crecimiento futuro). El resto del alcance queda igual.
- Dejá una nota corta de qué se revisó y por qué (ej: "Etapa 2 revisada tras construir Etapa 1: se ajustó X por decisión Y, se agregó herramienta Z tras investigación").

### R6 — Cerrar y empujar a requerimientos
- Cerrá con: "El alcance de la Etapa [X] quedó actualizado (v[N]). Cuando quieras arrancar, usá `05-requerimientos` para la Fase 1 de esta etapa — va a anclarse a esta versión del alcance."

## Formato de salida

Documento Markdown estructurado, con tablas donde ayuden a la claridad. Solo archivo .md — NO generes PDF, DOCX ni ningun otro formato. El documento tiene que ser util tanto para el builder como para el cliente — lenguaje simple, sin jerga tecnica innecesaria.

## Reglas

- Este es un proceso INTERACTIVO. No generes todo el alcance solo — hacele preguntas al usuario, espera respuestas, profundiza. Las mejores definiciones de alcance salen de la conversacion.
- Siempre recomenda. Cuando haya una decision, da tu opinion con el por que.
- Los edge cases son obligatorios. Si el usuario dice "eso no va a pasar", insisti con amabilidad: "Probablemente no, pero si pasa y el sistema no lo contempla, se rompe. Mejor definirlo ahora que parcharlo despues."
- Cada funcionalidad nice-to-have que se agregue, pregunta: "Esto es para esta etapa o puede ir en la siguiente?"
- No mezcles el alcance con el diseno de la solucion tecnica. El alcance dice QUE se hace, no COMO se implementa.
- Pensa en crecimiento: lo que se construya ahora no puede bloquear lo que viene despues.
- Segui los principios del Metodo Builder: lenguaje simple, siempre recomendar, documentacion retroactiva.
