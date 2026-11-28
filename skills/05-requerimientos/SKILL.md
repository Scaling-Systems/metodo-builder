---
name: 05-requerimientos
description: "Usar cuando el usuario diga \"requerimientos\", \"documento de requerimientos\", \"el plano\", o \"requerimientos fase\". Genera el documento de requerimientos de UNA fase: alcance ultra-específico, modelo de datos, pantallas detalladas, flujos y criterios de aceptación.\n"
---

# Builder — Documento de Requerimientos de Fase

Antes de empezar, leé el archivo `references/metodo-builder.md` para tener el contexto completo del Método Builder (los 6 pasos, principios transversales, constantes y reglas de estilo).

También tenés disponible el esqueleto de referencia en `references/esqueleto-requerimientos.md` para la estructura del documento final.

---

## Qué hace este skill

Genera el documento de requerimientos de **una sola fase** del proyecto. Este documento es "el plano": la especificación completa que se le entrega a la IA constructora (Lovable, Claude Code, etc.) para que construya exactamente lo que se necesita, sin ambigüedades.

El documento se estructura por **bloques de ejecución** — cada bloque es una unidad autocontenida que se puede ejecutar como un solo prompt a Claude Code o una serie de prompts a Lovable. Esto permite construir una fase entera en días en vez de semanas.

**Dos situaciones distintas — detectá cuál es antes de empezar:**

- **Fase nueva desde cero (greenfield):** todavía no hay código de esta parte del sistema. Seguí el flujo completo de este skill tal cual (secciones 1 a 5e).
- **Cambio o agregado sobre un proyecto ya avanzado (brownfield):** el proyecto ya tiene código y fases/bloques implementados y funcionando, y lo que se pide es agregar funcionalidades nuevas sobre lo existente, o modificar/arreglar algo que ya está construido. Este es el caso más común una vez que el proyecto arrancó. En esta situación seguís usando la estructura del skill, pero **con la sección 5f como parte obligatoria del documento** y con foco en el estado actual real, el impacto sobre lo que ya existe, y que no se rompa nada. No es lo mismo que un fork (5d): el fork es heredar una base ajena al arrancar; esto es iterar sobre tu propio sistema en marcha.

Para decidir: si el usuario dice "agregar X a", "cambiar", "modificar", "arreglar", "mejorar", "ya tengo implementado", "sobre lo que existe", o nombra una fase/bloque ya construido, es **brownfield** → activá la sección 5f.

---

## Cuando se active este skill, hacé lo siguiente:

### 1. Identificar la fase y sus bloques

Preguntale al usuario:
- **Para qué fase es este documento** (ej: "Etapa 1 — Fase 1: Foundation").
- Si no tiene claro qué fases hay, ofrecele revisar el documento de alcance juntos.
- Revisá en el alcance los bloques definidos para esta fase. Si no hay bloques definidos, definirlos ahora agrupando funcionalidades por contexto compartido (mismas tablas, mismas pantallas, misma lógica).

### 2. Recopilar los insumos base

Necesitás estos documentos como base (pedíselos si no los tenés):
- **Documento de alcance** (generado con `04-alcance`) — tenelo a mano como referencia de lo planificado.
- **Brief final** (generado con `02-brief-final`)
- **Documento de investigación** (generado con `03-investigacion`)

Leelos completos antes de empezar a redactar.

**Cómo usar el alcance: como referencia, no como ley.** El alcance muestra qué se había planificado al inicio para esta fase/etapa. Basate en él por defecto y usalo como punto de partida — pero no es intocable. Lo que **prima** por encima del alcance es:
- **Lo que el usuario pide ahora:** si está pidiendo algo distinto de lo que decía el alcance, seguí el pedido actual.
- **La realidad del código y las decisiones ya tomadas:** si el proyecto ya tiene código y al trabajar sobre él se detecta algo que cambia lo definido al inicio, o hubo decisiones sobre la marcha que cambian el alcance, eso gana sobre lo que estaba escrito en el papel.

O sea: el alcance orienta, pero el pedido actual y la realidad construida mandan cuando hay conflicto. Cuando eso pase, no lo ignores en silencio: dejalo explícito, y ofrecé actualizar el alcance para que refleje la realidad (ver el chequeo de sincronía en el paso 6b). Si el alcance tiene varias versiones (v1, v2, v3…), usá la última y confirmá cuál es la vigente.

### 3. Auditoría de huecos (antes de escribir nada)

El documento tiene que poder construirse **sin que la persona intervenga**: todo lo que no está definido se cierra ahora, no durante la construcción.

**3a. Leer todo.** Alcance, brief, el prototipo o los diseños (`08-prototipo`) si existen y, si es un cambio sobre algo ya construido, el código que se va a tocar. Lo que se puede averiguar leyendo no se pregunta.

**3b. Buscar huecos** en estas categorías:
- Casos borde: vacío, muchos datos, dos personas a la vez, falla de un servicio externo, permisos, celular, datos que ya existen, fechas y zonas horarias, repetir la acción, deshacer, datos sensibles.
- Estados de cada pantalla: cargando, error, sin permiso, vacío.
- Textos que nadie escribió (mensajes de error, vacíos, confirmaciones).
- Datos: de dónde sale cada campo y quién lo escribe.
- Dependencias: qué tiene que existir antes de qué.
- Contradicciones entre el alcance, el brief y el diseño.
- **Matriz de cobertura** (si hay diseño): cada pantalla ↔ funcionalidad ↔ estados. Marcá las pantallas sin requerimiento y los requerimientos sin pantalla.

**3c. Clasificar cada hueco** en tres grupos:
- **Lo resuelve Claude y lo anota**: reversible, de bajo impacto, o ya hay una convención en el código. Va a la sección «Decisiones y supuestos» del documento.
- **Lo decide la persona**: cambia lo que ve o paga quien usa el sistema, no se deshace fácil, o hay dos caminos igual de razonables.
- **Falta un dato de afuera**: claves, textos legales, precios, cuentas. Se listan con instrucciones simples de dónde conseguirlos; **nunca** se le pide una clave por chat.

**3d. Una sola ronda de preguntas**, solo con los del segundo grupo, como **tarjetas de decisión** (`AskUserQuestion`; la recomendación va primera). Cada tarjeta, en lenguaje simple: **qué es** la decisión · **por qué importa** · **opciones** con lo que pasa en cada una · **mi recomendación** y por qué · **¿se puede deshacer?** · **un ejemplo concreto**. Si la persona responde «no sé», se adopta la recomendación y se anota como supuesto.

**3e. Dejar escrito.** La sección «Decisiones y supuestos» del documento: cada decisión con su motivo, los supuestos tomados por Claude (para que la persona pueda corregirlos) y los datos de afuera pendientes. Si dos documentos se contradicen, se muestran los dos textos y se decide con la persona: nunca se elige uno en silencio.

Si surge algo nuevo mientras escribís que cambia el resultado, volvé a preguntar **antes de entregar**, no después.

### 4. Generar el documento de requerimientos

Seguí la estructura del esqueleto en `references/esqueleto-requerimientos.md`. El documento debe cubrir estas secciones:

#### 4.1. Mapa de ruta de fases
- En qué fase estamos, qué viene después.
- Qué NO se construye ahora pero SÍ está contemplado en el diseño.
- Esto le da contexto a la IA constructora para que no rompa lo que viene después.

#### 4.1b. Cambios en la base de datos y riesgos (OBLIGATORIA — va al principio del documento, justo despues del mapa de ruta)

Esta seccion existe para una sola cosa: que el usuario pueda **aprobar los cambios de base de datos ANTES** de que se construya nada. Es el unico punto del metodo donde un humano decide sobre el esquema, asi que tiene que estar adelante y ser legible de un vistazo. No alcanza con que las migraciones aparezcan desparramadas entre los criterios de aceptacion y el modelo de datos: ahi nadie las aprueba, solo se las encuentra despues.

Incluila **siempre que la fase toque la base de datos**, aunque sea para agregar una columna.

**Tabla de migraciones**, una fila por migracion:

| N° | Que hace, en una linea | Tipo | Riesgo | Reversible | Quien la aplica y cuando |
|----|------------------------|------|--------|------------|--------------------------|
| 00102 | Tabla nueva `audio_assets` + RLS | Aditiva | Bajo | Si (drop) | La persona, antes de la corrida, con ensayo |
| 00104 | Reescribe `find_or_link_contact` para refrescar el avatar | **Modifica una funcion existente** | **Alto** | Si, con la definicion vieja copiada en el comentario | La persona, antes de la corrida, con ensayo |

**Quien aplica las migraciones.** Por defecto las aplica una persona (o Claude Code con su OK) en una **Fase 0 previa a la construccion** (`09-construccion-claude-code`, modo autonomo): se ensayan en una transaccion que se deshace sola, se muestra el resultado, se aplican y se corre su verificacion. El modo automatico de Claude Code bloquea migraciones y deploys a produccion, asi que la corrida de construccion **no** las aplica ni las modifica.

El **tipo** es una de estas cuatro, y se nombra tal cual:
- **Aditiva** — crea tablas, columnas con default, indices o buckets. No toca nada que ya exista.
- **Modifica estructura existente** — `ALTER` sobre columnas que ya estan, cambios de CHECK, renombres.
- **Modifica datos existentes** — backfill, normalizacion, borrado de filas.
- **Modifica logica existente** — reescribe una funcion, un trigger o una policy que ya esta en uso.

El **riesgo es alto** cuando se cumple cualquiera de estas: toca una funcion o policy de la que depende una regla de negocio central; cambia o borra datos que ya existen; no es reversible; o deja la app rota si se despliega el codigo sin haberla aplicado.

**Y debajo de la tabla, en prosa y en lenguaje simple:**

- **Que se aprueba.** Una frase por migracion de riesgo alto explicando que cambia y por que hace falta, sin jerga.
- **El orden contra el deploy.** Si el codigo nuevo no funciona contra la base vieja, decilo con todas las letras: "estas migraciones se aplican ANTES de desplegar". Si son aditivas y el codigo viejo sigue andando, decilo tambien, porque eso permite aplicarlas tranquilo y por adelantado.
- **Que pasa con los datos que ya existen.** Fila por fila: que valor toman las que estan, si hace falta backfill, si algo se pierde.
- **Como se verifica despues de aplicar.** El comando concreto, con los scripts que el proyecto ya tiene (`node scripts/verify-*.mjs`, una consulta de control). Si una migracion de riesgo alto no tiene con que verificarse, pedila como parte del trabajo del bloque.
- **Como se vuelve atras.** Para cada migracion de riesgo alto. Si alguna no se puede revertir, marcala en negrita: **IRREVERSIBLE**.

**Regla de oro:** si al terminar el documento el usuario no puede responder "¿que le va a pasar a mi base de datos?" leyendo solo esta seccion, la seccion esta mal escrita.

#### 4.2. Objetivo y mapa de bloques
- Una oración clara del objetivo de esta fase.
- Por qué esta fase se hace primero (o en este orden).
- Tabla de bloques de la fase:

| Bloque | Dia | Que se construye | Contexto compartido |
|--------|-----|------------------|---------------------|
| Bloque 1 | 1 | [funcionalidades] | [tablas, pantallas] |
| Bloque 2 | 2 | [funcionalidades] | [tablas, pantallas] |
| Testing | 3-4 | Testing de fase | — |

Esta tabla le da a la IA constructora (y al builder) un mapa claro del orden de ejecución.

#### 4.3. Usuarios y roles
- Tabla con: rol, qué puede hacer, qué NO puede hacer.
- Definir el rol por defecto del primer usuario.

#### 4.4. Alcance específico de esta fase
Esta es la sección más importante. Para cada funcionalidad:
- **Qué hace**: describí con precisión qué incluye.
- **Hasta dónde llega**: los límites exactos.
- **Qué NO hace**: qué queda afuera de esta fase.
- **Dónde va lo que queda afuera**: si va a otra fase, otra etapa, o está fuera del proyecto completo.

Ejemplo: "El módulo de agenda permite agendar turnos con horario y profesional. NO incluye: turnos recurrentes, lista de espera, ni integración con Google Calendar (eso es Etapa 2)."

Sé extremadamente específico. La ambigüedad genera pedidos fuera de alcance.

#### 4.5. Funcionalidades con criterios de aceptación (organizadas por bloque)

Organizá las funcionalidades por bloque de ejecución. Dentro de cada bloque, listá como F1, F2, F3...

**Bloque 1: [nombre]**
- F1: [funcionalidad] — descripción + criterios de aceptación
- F2: [funcionalidad] — descripción + criterios de aceptación

**Bloque 2: [nombre]**
- F3: [funcionalidad] — descripción + criterios de aceptación
- F4: [funcionalidad] — descripción + criterios de aceptación

Cada funcionalidad con: descripción y **criterios de aceptación verificables por máquina**.
Al final, incluí la lista de funcionalidades de fases siguientes (anotadas como "no se construye ahora").

Esta organización es clave: cuando el builder va a ejecutar el Bloque 1 en Claude Code, le pasa las funcionalidades del Bloque 1 con todo su contexto (modelo de datos, pantallas, flujos) como un solo prompt. Todo lo que necesita para ese bloque está junto.

**IMPORTANTE — Criterios verificables por máquina.** Cada funcionalidad debe terminar con un criterio que el propio Claude Code pueda comprobar corriendo algo, sin que un humano tenga que mirar y opinar. Esto es lo que habilita construir el bloque one-shot (que Claude Code trabaje solo y sepa cuándo terminó). Un criterio como "el login funciona bien" no sirve: el agente no puede confirmarlo solo. Escribí cada criterio en una de estas dos formas:

- **EARS** (comportamiento): `CUANDO [condición], EL SISTEMA DEBE [comportamiento observable]`.
  - Ej: `CUANDO se hace POST a /clients con name y email válidos, EL SISTEMA DEBE crear el registro y responder 201 con el id.`
  - Ej: `CUANDO el email ya existe, EL SISTEMA DEBE responder 409 sin crear duplicado.`
- **Given-When-Then** (flujo con contexto): `DADO [estado inicial], CUANDO [acción], ENTONCES [resultado esperado]`.

Y cada funcionalidad incluye, como parte de su criterio, **el test que debe pasar**:
- Ej: `El test tests/clients.test.ts cubre los 4 casos anteriores y pasa. npm run build compila sin errores.`

Regla práctica — la prueba de fuego: antes de dar por bueno un criterio, preguntate *¿Claude Code puede demostrar que se cumple, solo, con la salida de un comando (un test, un build, un status HTTP)?* Si la respuesta es no, reescribilo hasta que sí. Si el proyecto (o el fork) no tiene tests para lo que se va a construir, pedí explícitamente en el criterio que Claude Code **escriba los tests como parte del trabajo del bloque** — sin tests, el criterio "funciona" no es verificable y una corrida autónoma se descarrila.

**IMPORTANTE — Verificar con las herramientas que el proyecto YA tiene.** Un criterio que depende de una herramienta que el repo no tiene no es verificable: la corrida se traba o suma dependencias sin que nadie lo haya decidido. Antes de escribir los criterios:

- **Revisá cómo se testea hoy el proyecto** (package.json, config del runner de tests, carpeta de tests, scripts de verificación existentes). Si no tenés acceso al código, preguntale al usuario o dejalo como punto a confirmar en la exploración de Claude Code.
- **No prescribas herramientas de testing que el repo no tiene** (Playwright, Cypress, Testing Library, jsdom, etc.). Sumar una dependencia de testing es una decisión que se toma con el usuario, no algo que se da por hecho en un criterio.
- **Pantallas y UI:** pedí que la lógica de cada pantalla (qué se muestra según el estado, cálculos, formatos, umbrales, estado de la URL, qué ve cada rol) viva en funciones puras que el runner de tests existente pueda probar. Los componentes solo componen esas funciones. Así la UI queda cubierta por tests sin herramientas nuevas.
- **Revisión visual con el navegador de Claude Code:** Claude Code tiene su propia herramienta para navegar la app (navegador integrado o Claude in Chrome). No hace falta Playwright para mirar pantallas. Pedí, al cerrar cada bloque con pantallas, que levante la app y recorra las pantallas nuevas en escritorio y en mobile (390 px): que se vean, que no haya scroll horizontal, que aparezcan los estados vacíos y de error.
- **Login y credenciales:** si la app pide login, Claude Code no ingresa credenciales. La revisión visual se hace si ya hay una sesión iniciada; si no, se anota en `docs/trabajos/<fase>/pendiente.md` para hacerla con el usuario. Por eso la revisión visual **no** va en la "Definición de listo" (depende de una sesión y trabaría una corrida desatendida), pero lo que encuentre sí se corrige o se anota.
- **Lo que necesita cuentas reales o una persona** (probar con un canal real, un pago real, un mensaje desde el celular) va en una sección aparte de "Verificación en vivo", que se hace después de la construcción. Nunca en los criterios verificables por máquina.

#### 4.5b. Definición de "listo" de cada bloque

Cerrá cada bloque con una sola condición verificable que resuma cuándo el bloque entero está terminado. Esta frase es la que después se usa casi textual en el comando `/goal` de Claude Code para las corridas autónomas (ver `09-construccion-claude-code`, modo autónomo). Formato:

> **Bloque [N] listo cuando:** todas las funcionalidades del bloque (F[x] a F[y]) cumplen sus criterios de aceptación, sus tests pasan (`[comando de test]` sale 0), `npm run build` compila, y ningún test previo se rompió.

Y una **Definición de "listo" global de la fase** al final de la sección: todos los bloques listos, la suite completa de tests de la fase en verde, el build compila, y los bloqueos (si los hubo) anotados en `docs/trabajos/<fase>/pendiente.md`.

**`tareas.json` (entregable junto al `.md`).** Además del documento, generá un archivo `tareas.json` con **una tarea por funcionalidad F#**, derivado de sus criterios de aceptación. Es lo que la corrida autónoma lee para saber qué hacer, en qué orden y cuándo terminó (se usa JSON y no Markdown porque se corrompe menos al editarlo; durante la construcción **solo cambia `passes`**). Esquema fijo:

```json
{
  "fase": "fase-1",
  "tareas": [
    {
      "id": "B1-F1",
      "titulo": "Alta de clientes",
      "bloque": 1,
      "criterio_de_aceptacion": "CUANDO se hace POST /clients con name y email válidos, EL SISTEMA DEBE crear el registro y responder 201 con el id.",
      "verificacion": "npx vitest run tests/clients.test.ts",
      "depende_de": [],
      "archivos": ["app/api/clients/route.ts", "tests/clients.test.ts"],
      "passes": false
    }
  ]
}
```

Reglas: el `id` es estable (`B<bloque>-F<n>`); la `verificacion` es un comando que el proyecto **ya tiene** (o que el propio bloque crea) y que sale 0 solo si el criterio se cumple (la «prueba de fuego» de arriba, aplicada a cada tarea); `depende_de` lista ids que deben estar en `passes: true` antes; todas arrancan en `passes: false`. Lo que necesita una persona o una cuenta real **no** es una tarea: va a «Verificación en vivo».

#### 4.6. Flujos principales
- Los caminos ideales (happy paths) de los procesos clave.
- Describí paso a paso: qué hace el usuario, qué responde el sistema.
- Incluí los puntos de decisión y qué pasa en cada rama.

#### 4.7. Modelo de datos
- Tabla de entidades: nombre, campos, tipo de dato, relaciones.
- Notas de optimización: qué tablas se evitaron y por qué.
- **IMPORTANTE**: El modelo contempla etapas futuras aunque no se construyan ahora. Si la Etapa 2 tiene un módulo de comisiones, la tabla de ventas ya tiene el campo que va a necesitar. Esto evita migraciones dolorosas después.

#### 4.8. Arquitectura del sistema
- Partes y conexiones: frontend, backend, base de datos, integraciones externas.
- Diagrama conceptual (describilo en texto si no podés graficarlo).

#### 4.8b. Storage de archivos y media (cuando el sistema maneja uploads o genera archivos)
- Dónde se almacenan: Supabase Storage (buckets públicos vs privados), S3, R2, o filesystem del servidor.
- Qué plan se necesita: Supabase Free (1GB) vs Pro (100GB, 250GB bandwidth). Documentar cuándo se espera superar el límite.
- Buckets y estructura: definir los buckets y su política de acceso (ej: `avatars` público, `documents` privado con signed URLs).
- Límites: tamaño máximo por archivo, tipos MIME permitidos, validación server-side.
- Archivos temporales: si el sistema procesa archivos (ej: extracción de datos, generación de imágenes), definir dónde se guardan temporalmente y cuándo se borran.
- CDN y optimización: si hay archivos públicos (imágenes de contenido, avatars), ¿se sirven directamente desde Supabase o a través de un CDN/Image Optimizer?
- Migración futura: si el volumen puede crecer significativamente, documentar la ruta de migración (ej: Supabase Storage → Cloudflare R2 con Workers).

#### 4.9. Stack y decisiones técnicas
- Stack segun el stack de referencia del Metodo Builder (ver metodo-builder.md). Cuando el proyecto es un fork, el stack viene del proyecto base + las decisiones tomadas en investigacion y alcance.
- Hosting: Lovable, Railway, Hostinger, u otro segun lo decidido en el alcance.
- Justificacion de cada decision tecnica relevante.

#### 4.10. Pantallas principales DETALLADAS (organizadas por bloque)

Organizá las pantallas por bloque — así cuando se ejecute un bloque, la IA constructora sabe exactamente qué pantallas crear en esa sesión.

Primero, definí las **convenciones globales** (estas aplican a todos los bloques):
- Sistema de navegación (sidebar, top nav, breadcrumbs).
- Sistema visual (tipografía, espaciado, componentes reutilizables).
- Estados estándar: vacío, cargando, error, éxito.
- Comportamiento responsive.

Después, para **cada pantalla**:
- **Propósito**: para qué existe esta pantalla.
- **Layout**: estructura visual (columnas, secciones, jerarquía).
- **Componentes**: qué elementos tiene (tablas, formularios, cards, botones, filtros).
- **Estados**: qué se ve cuando hay datos, cuando no hay, cuando carga, cuando hay error.
- **Interacciones**: qué pasa al hacer clic en cada elemento, hover states, formularios.
- **Reglas**: validaciones, permisos, lógica condicional.
- **Responsive**: cómo se adapta a mobile.

#### 4.11. Guías de UI / marca / diseño
- Si el cliente tiene marca, incluí colores, tipografía, tono.
- Si no tiene, indicá que se usa un diseño neutro y profesional.
- Lineamientos generales de experiencia de usuario.

#### 4.12. Fuera del alcance de esta fase (MUY detallado)
- Funcionalidad por funcionalidad, qué queda afuera.
- Si algo se mueve a otra fase/etapa, indicá cuál.
- Si algo queda fuera del proyecto completo, decilo explícitamente.
- Esta sección es el escudo contra scope creep.

### 5. Decisiones transversales que SIEMPRE se contemplan

En cada documento de requerimientos, revisá y definí posición sobre:

- **Historial y auditoría**: qué entidades registran quién hizo qué y cuándo. Soft delete (borrado lógico) en lugar de eliminación real.
- **Deduplicación de contactos**: por teléfono y/o email, nunca solo por nombre.
- **Snapshot de precios**: los precios se guardan al momento de la transacción, no se referencian a la tabla de precios actual.
- **Estados y ciclo de vida de entidades**: qué estados tiene cada entidad principal (ej: turno → agendado, confirmado, completado, cancelado) y qué transiciones son válidas.
- **Casos borde con su regla**: qué pasa si el usuario cierra la ventana a mitad de un flujo, si se cae internet, si dos personas editan lo mismo.
- **Zona horaria e idioma**: definir si el sistema maneja múltiples zonas horarias, qué idioma es el principal.
- **Motor de automatización**: si aplica, cómo se definen y ejecutan automatizaciones (ej: recordatorios automáticos, seguimientos).
- **Precios variables**: si la industria los tiene (ej: precios por horario, por profesional, por temporada), contemplar la estructura.
- **Modelo de asignación**: quién es dueño de cada entidad principal. Setter/vendedor para leads, agente para conversaciones, responsable para tareas. Definir si la asignación es manual, automática (round-robin), o mixta.
- **Contacto cross-canal**: cómo se unifica un contacto que escribe por WhatsApp y por Instagram. Qué identificador es el principal (teléfono > email > handle de red social). Qué pasa con el historial cuando se unifican dos contactos.
- **BYOK y arquitectura multi-provider de IA**: si el sistema usa IA con BYOK:
  - **Almacenamiento de secrets**: Supabase Vault con AES-256. Rotación manual por el usuario desde la UI. Qué pasa si una key expira o es inválida (notificar al usuario, degradar gracefully, no romper el sistema).
  - **Capa de abstracción de providers**: Definir una interfaz genérica (ej: `generateText(prompt, options)`) que abstraiga el proveedor. El usuario elige proveedor y modelo desde la UI. Cada provider implementa la misma interfaz. Agregar un nuevo provider es implementar la interfaz, no cambiar código del sistema.
  - **Configuración por provider**: Cada proveedor puede tener parámetros diferentes (temperatura, max tokens, etc.). Definir cuáles se exponen al usuario y cuáles se hardcodean por el sistema.
  - **Fallback y manejo de errores**: Qué pasa si la API del provider elegido falla (¿se reintenta? ¿se avisa al usuario? ¿se usa un provider alternativo?).
  - **Tracking de uso**: Si se quiere mostrar al usuario cuánto gastó en tokens/IA, registrar cada llamada con provider, modelo, tokens usados.
- **Patrón de webhooks**: si el sistema recibe webhooks (de WhatsApp, Instagram, pagos), definir: idempotencia (no procesar el mismo evento dos veces), ack inmediato (responder 200 antes de procesar), procesamiento async, retry policy, validación HMAC.
- **Patrón de broadcasts y rate limiting**: si el sistema envía mensajes masivos, definir: batching (cuántos por lote), spacing (tiempo entre lotes), cola de envío, manejo de bounces y errores, límites de la plataforma destino.

### 5c. Seguridad y ciberseguridad

En CADA documento de requerimientos, incluí una sección de seguridad que cubra como mínimo:

#### Autenticación y sesiones:
- Método de autenticación (email/password, magic link, OAuth, etc.).
- Política de contraseñas (largo mínimo, complejidad, expiración si aplica).
- Manejo de sesiones: duración, refresh tokens, cierre de sesión en todos los dispositivos.
- Protección contra fuerza bruta: rate limiting en login, lockout temporal después de N intentos fallidos.
- Recuperación de contraseña: flujo seguro con token de tiempo limitado.

#### Row Level Security (RLS) — obligatorio con Supabase:
- Definir políticas RLS para CADA tabla: quién puede SELECT, INSERT, UPDATE, DELETE.
- Regla general: ninguna tabla sin RLS habilitado. Si una tabla es pública de lectura, documentar por qué.
- Separación por tenant/workspace (si aplica multi-tenancy): cada usuario solo ve los datos de su organización.
- Roles y permisos: qué puede hacer cada rol a nivel de fila, no solo a nivel de UI.
- Ejemplo para cada tabla principal: "La tabla `appointments` permite SELECT solo a usuarios del mismo `workspace_id`. INSERT solo a roles admin y operator. DELETE solo a admin."

#### Validación y sanitización:
- Validación en cliente Y en servidor (nunca solo en cliente).
- Sanitización de inputs para prevenir XSS y SQL injection.
- Validación de tipos, rangos y formatos en cada endpoint/función.
- Manejo de archivos subidos: validar tipo MIME real (no solo extensión), tamaño máximo, escaneo si aplica.

#### Protección de API y endpoints:
- Todas las API routes/Edge Functions protegidas con autenticación (verificar JWT).
- Rate limiting por usuario/IP en endpoints públicos y sensibles.
- CORS configurado correctamente: solo orígenes permitidos, no wildcard en producción.
- Headers de seguridad: Content-Security-Policy, X-Frame-Options, X-Content-Type-Options, Strict-Transport-Security.

#### Datos sensibles:
- API keys de terceros: Supabase Vault con AES-256 (ver BYOK en decisiones transversales).
- Datos personales (PII): definir qué campos son sensibles y cómo se protegen.
- Logs: no loguear tokens, contraseñas, API keys ni datos sensibles del usuario.
- Variables de entorno: secrets nunca hardcodeados en código, siempre en env vars del hosting.

#### Protección contra ataques comunes:
- CSRF: tokens en formularios o uso de SameSite cookies.
- XSS: sanitización de output, Content-Security-Policy.
- Clickjacking: X-Frame-Options DENY o SAMEORIGIN.
- Open redirects: validar URLs de redirección contra whitelist.

#### Comunicaciones seguras:
- HTTPS obligatorio en producción (todos los hostings del stack lo incluyen).
- Webhooks entrantes: validar firma HMAC antes de procesar (ver patrón de webhooks).
- Comunicación entre servicios (ej: app ↔ Evolution API): red privada interna cuando es posible.

#### Checklist de seguridad para la IA constructora:
Incluir siempre esta checklist al final de la sección de seguridad para que la IA constructora la use como referencia:

- [ ] RLS habilitado en todas las tablas de Supabase
- [ ] Políticas RLS escritas y testeadas para cada tabla
- [ ] JWT verificado en todas las API routes/Edge Functions
- [ ] Rate limiting en endpoints de login y endpoints públicos
- [ ] Validación de inputs en servidor (no solo cliente)
- [ ] CORS configurado con orígenes específicos
- [ ] Headers de seguridad configurados
- [ ] Secrets en variables de entorno, no en código
- [ ] Datos sensibles en Supabase Vault
- [ ] HTTPS en producción
- [ ] Logs sin datos sensibles

### 5d. Base técnica heredada (cuando el proyecto es un fork)

Cuando el proyecto se construye sobre un fork o template existente, agregar una sección que documente explícitamente:

- Qué framework y versiones trae el fork (ej: Next.js 16, React 19, Tailwind v3).
- Qué tablas y migraciones ya existen (listarlas).
- Qué funcionalidades ya están implementadas y NO hay que reconstruir.
- Qué patterns usa el fork (auth, state management, API layer) que hay que seguir para mantener consistencia.
- Qué dependencias críticas tiene y en qué versiones.

Esto evita que la IA constructora intente reescribir lo que ya existe o use patterns incompatibles con el fork.

**Si el proyecto ya tiene fases construidas, verificá los supuestos contra el repo real antes de cerrar el documento.** Leé la bitácora (decisiones, bloques diferidos, deuda anotada) y confirmá en el código los supuestos de los que depende el diseño: qué eventos de un webhook llegan de verdad, qué mecanismos ya existen y se pueden extender en vez de duplicarse, qué bloques previos se partieron o difirieron, cuál es la última migración y cómo se testea. Un supuesto falso (por ejemplo, "este dato llega en tiempo real" cuando solo entra por sincronización) invalida funcionalidades enteras. Si no tenés acceso al código, listalos como supuestos a confirmar en la primera exploración de Claude Code.

### 5e. Proyecto como template clonable (cuando aplica)

Si el proyecto va a ser usado como plantilla base para que otros lo clonen y personalicen (ej: un builder que les da el repo a sus estudiantes o clientes), agregar una sección que defina:

#### Migraciones de base de datos:
- Cada migración SQL debe estar numerada secuencialmente y ser idempotente (poder correr sin errores aunque se ejecute dos veces).
- Usar `CREATE TABLE IF NOT EXISTS`, `DO $$ ... END $$` para checks, y convenciones claras de nombrado.
- Las migraciones deben correr en orden y dejar la base de datos lista para usar sin pasos manuales adicionales.
- Documentar qué tablas crea cada migración y en qué orden deben ejecutarse.

#### Variables de entorno:
- Incluir un archivo `.env.example` en la raíz del repo con TODAS las variables de entorno necesarias, sin valores reales.
- Cada variable con un comentario que explique qué es y dónde obtener el valor.
- Agrupar por servicio: Supabase, APIs de canales, hosting, IA, etc.
- NUNCA commitear `.env` con valores reales — solo `.env.example`.

#### README de setup:
- Pasos claros para que alguien que forkea pueda tener el proyecto corriendo:
  1. Fork del repo
  2. Crear proyecto en Supabase
  3. Correr migraciones (en qué orden, con qué comando)
  4. Copiar `.env.example` a `.env` y completar valores
  5. Instalar dependencias
  6. Deploy (instrucciones por plataforma de hosting)
- Incluir troubleshooting de los problemas más comunes.

#### Separación de datos de configuración:
- Los datos de demo/ejemplo deben estar separados de las migraciones de estructura (seeds vs migrations).
- El sistema debe funcionar con la base de datos vacía (sin datos de demo). Las pantallas deben mostrar empty states claros.
- Las configuraciones específicas del negocio (nombre, logo, horarios, etc.) se definen desde la UI, no desde archivos de configuración.

#### Personalización sin tocar código:
- Definir qué cosas se pueden personalizar desde la UI vs qué requiere cambiar código.
- Idealmente: marca, colores, textos, configuración del negocio → todo desde la UI.
- Cambios que requieren código: agregar funcionalidades nuevas, modificar flujos existentes, cambiar integraciones.

Preguntale al usuario si el proyecto va a usarse como template. Si dice que sí, incluí esta sección en el documento de requerimientos. Si no, omitila.

### 5f. Requerimiento de cambio sobre lo ya construido (brownfield)

Incluí esta sección SIEMPRE que el trabajo sea agregar o modificar sobre un proyecto que ya tiene código y fases/bloques implementados (ver "Dos situaciones distintas" arriba). Es lo que evita que un cambio rompa lo que ya funciona. Antes de redactarla, **verificá el estado real** — no describas lo que "debería" existir, sino lo que existe hoy: revisá el código actual, y si tenés el MCP de Supabase conectado, el esquema y los datos reales. Si no podés verificarlo, pedíselo al usuario o dejá anotado el supuesto.

La sección cubre:

#### 5f.1. Estado actual (as-is)
- Qué de esto ya está construido y funcionando hoy: features, pantallas, tablas, endpoints involucrados.
- En qué fase/bloque se construyó (referencia al documento de requerimientos correspondiente si existe).
- Cómo funciona hoy lo que se va a tocar, con el detalle suficiente para entender el punto de partida.

#### 5f.2. Qué cambia y qué NO cambia
- **Cambia:** la lista precisa de lo nuevo o lo que se modifica.
- **NO cambia (intocable):** funcionalidades, tablas, endpoints y módulos existentes que deben seguir exactamente igual. Esta lista es tan importante como la de cambios: es lo que protege el sistema en marcha.

#### 5f.3. Análisis de impacto
- Qué features, tablas, endpoints o pantallas existentes se ven afectados directa o indirectamente por el cambio.
- Qué depende de lo que se va a tocar (quién consume esa tabla, quién llama a ese endpoint).
- Riesgos concretos de romper algo, y cómo se mitigan.

#### 5f.4. Migraciones sobre datos existentes
- A diferencia de una fase nueva, acá las migraciones pueden **alterar** estructuras existentes (`ALTER TABLE`, nuevas columnas con default, renombres, backfill de datos que ya viven en la base), no solo crear tablas.
- Toda migración idempotente y numerada continuando la secuencia existente.
- Definir el plan para los datos actuales: qué pasa con los registros que ya existen, si hace falta backfill, y si el cambio es compatible hacia atrás.
- Si un cambio no es reversible o toca datos productivos, marcarlo explícitamente.

#### 5f.5. Compatibilidad y transición
- Qué pasa con los usuarios y datos actuales durante y después del cambio.
- Si aplica: feature flag, despliegue gradual, o compatibilidad temporal entre lo viejo y lo nuevo.

#### 5f.6. Criterios de aceptación + regresión
Además de los criterios verificables de la funcionalidad nueva (sección 4.5, formato EARS/Given-When-Then + test que pasa), agregá criterios de **no-regresión**:
- Los tests existentes que cubren lo que se toca deben seguir en verde. Si no existen tests para esa zona, pedí en el criterio que Claude Code los escriba ANTES de cambiar (test de caracterización que capture el comportamiento actual), y que sigan pasando después.
- `[comando de tests]` completo sale 0 (no solo los tests nuevos) y `npm run build` compila.
- Ejemplo: `DADO el flujo de agendamiento actual, CUANDO se agrega el campo X, ENTONCES los turnos existentes siguen mostrándose y el test agenda.test.ts (existente) sigue pasando.`

#### 5f.7. Definición de "listo" del cambio
Una condición única y verificable (para el `/goal` si se construye autónomo): la funcionalidad nueva/modificada cumple sus criterios, TODA la suite de tests sale 0 (nuevos + existentes), el build compila, y ninguna de las cosas listadas en "NO cambia" se rompió.

### 6. Formato de entrega

- Generá un archivo MD con el documento completo, **más el `tareas.json`** de la fase (ver 4.5b). Del documento, solo archivo .md — NO generes PDF, DOCX ni ningun otro formato.
- Usá headers claros, tablas donde corresponda, listas para criterios de aceptación.
- El documento debe ser autocontenido: alguien que lo lea sin contexto previo debe entender qué construir.
- Publicalo como artefacto para que el usuario pueda compartirlo.
- **Verificá antes de entregar**: la sección «Decisiones y supuestos» existe y no tiene preguntas abiertas; `tareas.json` es JSON válido, cada F# tiene su tarea y cada tarea tiene una `verificacion`; si la fase toca la base de datos, la sección 4.1b existe, está completa, y cada migración de la fase aparece en su tabla. Un documento que manda a crear una migración que no está en 4.1b está incompleto.

### 6b. Chequeo de sincronía con el alcance (condicional)

Antes de cerrar, comparás lo que definiste en este requerimiento contra el documento de alcance. Esto NO es una pregunta de rutina que se hace siempre — solo se activa si hay una divergencia real. Buscá:

- Funcionalidades que agregaste y no estaban en el alcance de esta fase.
- Funcionalidades del alcance que se descartaron, cambiaron de fase, o se redefinieron.
- Prioridades (must/nice) que cambiaron respecto al alcance.
- Cambios de bloques o de orden.
- Decisiones tomadas acá (o durante la construcción de fases previas) que contradicen lo que asumía el alcance.

**Si NO hay divergencias:** no preguntes nada, seguí al cierre.

**Si SÍ hay divergencias:** avisale al usuario de forma concreta y ofrecé actualizar el alcance:

> "Lo que definimos para la Fase [X] tiene diferencias con el documento de alcance:
> - [diferencia 1: el alcance decía A, acá quedó B — porque lo pediste distinto / porque el código ya tiene X / por la decisión Y]
> - [diferencia 2...]
>
> ¿Querés que actualice el documento de alcance para que refleje esto? Así el alcance queda al día con lo que realmente vamos a construir."

Si el usuario acepta, actualizá el documento de alcance en su lugar (nueva versión: v2, v3…, marcando qué cambió con ~~tachado~~ para lo que sale y **negrita** para lo que entra), sin regenerar todo el documento — solo la parte afectada. Si no acepta, seguí igual pero dejá anotada la divergencia en el requerimiento.

### 7. Cierre y siguiente paso

**Al entregar el documento, NO lo entregues en silencio.** El documento es largo y nadie lo lee entero antes de construir. Decile en el mensaje, en pocas lineas y en lenguaje simple, lo que no se puede pasar por alto:

1. **Los cambios de base de datos, siempre.** Cuantas migraciones son, cuales son de riesgo alto y por que, y si hay que aplicarlas antes de desplegar. Si hay algo irreversible, decilo primero y con esa palabra.
2. **Los huecos que cerraste**: cuantas decisiones le preguntaste (y que eligio) y cuales **supuestos** tomaste vos solo, para que pueda corregirlos. Estan en la seccion «Decisiones y supuestos».
3. **Lo que necesitas de el antes de construir**: una clave de API, una confirmacion, un acceso.
4. **Los supuestos que no pudiste verificar**, si quedo alguno.

Ejemplo del tono:

> "El plano esta listo. Tres cosas antes de que arranques: son **dos migraciones**, y una de ellas **reescribe la funcion que unifica contactos entre canales** — esa conviene que la leas, esta en la seccion 4.1b. Hay que aplicarlas **antes** de desplegar, porque el codigo nuevo no corre contra la base vieja. Y vas a necesitar la clave de Groq cargada para poder probarlo en vivo."

Y despues:

> "Para armar la propuesta comercial, usá `06-propuesta`. Si hay más fases pendientes, cuando termines de construir esta fase, volvé a correr `05-requerimientos` para la siguiente."

**Si el usuario aprueba el diseño de los cambios de base de datos acá, esa aprobación vale para toda la construcción.** No se vuelve a pedir el diseño. Lo único que se confirma después es **una vez**, en la Fase 0 de `09-construccion-claude-code`, la aplicación ensayada (porque aplicar es lo que de verdad toca la base). Durante la corrida de construcción no se vuelve a preguntar nada sobre migraciones.

---

## Reglas de estilo

- Escribí en español rioplatense, profesional pero cercano.
- Usá lenguaje simple: si el cliente lo va a leer, tiene que entenderlo. Si es para la IA constructora, tiene que ser preciso.
- Siempre recomendá, nunca impongas. "Te recomiendo X porque Y" en lugar de "Hay que hacer X".
- Si durante la redacción encontrás algo que debería actualizarse en el brief o el alcance, mencionalo al final como nota.
