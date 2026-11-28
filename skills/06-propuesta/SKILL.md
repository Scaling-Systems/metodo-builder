---
name: 06-propuesta
description: "Usar cuando el usuario diga \"propuesta\", \"propuesta para el cliente\", \"armar la propuesta\", \"cotización\", o \"presupuesto del proyecto\". Genera la propuesta comercial para presentar al cliente, traduciendo todo a lenguaje de negocio: qué problema resuelve, qué incluye, cuánto cuesta.\n"
---

# Builder — Propuesta Comercial

Antes de empezar, leé el archivo `references/metodo-builder.md` para tener el contexto completo del Método Builder (los 6 pasos, principios transversales, stack de referencia y reglas de estilo).

---

## Qué hace este skill

Genera la propuesta comercial que el builder le presenta al cliente. Traduce todo lo técnico a lenguaje de negocio: qué problema resuelve, qué incluye, cuánto cuesta, qué sigue. El cliente que lea esta propuesta no tiene que saber nada de tecnología para entenderla.

---

## Cuando se active este skill, hacé lo siguiente:

### 1. Recopilar los insumos base

Necesitás estos documentos como base (pedíselos si no los tenés):
- **Brief final** (generado con `02-brief-final`)
- **Documento de alcance** (generado con `04-alcance`)
- **Documento de requerimientos** (generado con `05-requerimientos`)

Leelos completos antes de empezar.

### 2. Hacerle estas preguntas al usuario

Antes de generar la propuesta, preguntá:

1. **Tenés un playbook de ventas o una guía con tu estructura de propuesta?**
   - Si sí, pedí que lo comparta y adaptá la propuesta a esa estructura.
   - Si no, usá la estructura estándar que se define más abajo.

2. **Cuánto cobrás por etapa o cómo estructurás los precios?**
   - NUNCA inventes montos. Si el usuario no da números, dejá la sección de inversión con placeholders claros: `[COMPLETAR: monto Etapa 1]`.
   - Si da un rango o criterio (ej: "cobro entre $X y $Y por etapa"), usá eso.

3. **Incluimos todas las etapas en la propuesta o solo la primera?**
   - Si solo la primera, las siguientes se mencionan como posibilidades de crecimiento.
   - Si todas, detallá cada una con su alcance e inversión.

4. **Hay condiciones comerciales específicas?**
   - Forma de pago (anticipo + cuotas, contra entrega, etc.).
   - Garantías post-entrega.
   - Soporte o mantenimiento incluido.
   - Vigencia de la propuesta.

### 3. Generar la propuesta comercial

La propuesta debe tener esta estructura (o adaptarse al playbook del usuario si tiene uno):

#### 3.1. Contexto del proyecto
- Resumen del brief, escrito en el lenguaje del CLIENTE.
- Nada de términos técnicos. No "API REST con webhooks" sino "conexión automática entre tu sistema y WhatsApp".
- Mostrá que entendés su negocio, su problema, su situación actual.

#### 3.2. Problema y solución
- **El problema**: describí lo que le está costando al cliente no tener esta solución. Usá números si los tenés del brief (ej: "Estás perdiendo ~15 turnos por semana porque la gente llama fuera de horario y nadie atiende").
- **La solución**: describí qué va a cambiar cuando tenga el sistema. Enfocate en resultados, no en tecnología.
- Conectá problema con solución de forma directa.

#### 3.3. Alcance detallado por etapa
Para cada etapa incluida en la propuesta:

**Etapa [N]: [Nombre orientado al resultado]**
- Qué se construye, descrito en términos de RESULTADOS para el negocio.
- No "WhatsApp Business API integration via webhook" sino "Un agente de IA que responde WhatsApp las 24hs, maneja las preguntas frecuentes y agenda turnos automáticamente".
- Qué incluye y qué NO incluye (tomado directo del alcance/requerimientos).
- Duración estimada.

Para cada funcionalidad, usá el formato:
- **Lo que vas a poder hacer**: [descripción en lenguaje de negocio]
- **Lo que NO está incluido en esta etapa**: [límites claros]

#### 3.4. Roadmap visual
Tabla que muestre todas las etapas y fases con tiempos estimados:

| Etapa | Fase | Qué incluye | Duración estimada |
|-------|------|-------------|-------------------|
| ...   | ...  | ...         | ...               |

Hacé que se entienda de un vistazo el camino completo.

#### 3.5. Inversión
Solo si el usuario proporcionó montos o criterios de pricing.

- **Costo del proyecto**: por etapa, desglosado si corresponde.
- **Costos de infraestructura mensuales**: lo que el cliente paga directo a las plataformas (hosting, base de datos, etc.). Estos son costos operativos, no parte del fee del builder.
- **Mantenimiento**: si aplica, qué incluye y cuánto cuesta.

Tabla de costos de infraestructura:

| Servicio | Para qué se usa | Mínimo | Máximo | Notas |
|----------|-----------------|--------|--------|-------|
| ...      | ...             | $X     | $X     | ...   |
| **Total** | | **$X** | **$X** | |

- **Mínimo:** Uso básico, pocos usuarios, tier gratuito donde exista.
- **Máximo:** Uso intensivo, todos los servicios en plan pago, volumen alto.
- Aclarar qué escala con el uso (mensajes, storage, tokens de IA) vs costos fijos (hosting, planes base).

Incluí una nota aclarando que estos costos de infraestructura son significativamente menores que las suscripciones genéricas de SaaS (ej: "Mientras un CRM genérico cuesta $50-200/mes por usuario, tu sistema custom corre por ~$X/mes total").

Incluir ejemplos de costos reales comunes:
- Railway: $5-20/mes por servicio
- Evolution API: $0 self-hosted (consume RAM del servicio Railway)
- Supabase: gratis hasta cierto uso, $25/mes pro
- Resend: gratis hasta 100 emails/día
- Dominios: $10-15/año

Nota sobre BYOK: "Los costos de IA (OpenAI, Anthropic) los paga directamente el cliente con sus propias keys, no hay markup del builder."

Si el usuario NO dio montos, escribí:
> *[Sección de inversión pendiente de completar. Definir montos antes de enviar al cliente.]*

#### 3.5b. Análisis de retorno de inversión (ROAS)

Si en el brief o la llamada se identificaron problemas que se pueden cuantificar (leads perdidos, seguimientos que no se hacen, clientes que no vuelven, ausencias sin aviso), incluir un análisis de oportunidades recuperables:

**Oportunidades recuperables identificadas:**

| Problema actual | Pérdida estimada | Con el sistema | Recuperación mensual |
|---|---|---|---|
| [N] leads/mes sin seguimiento | Si [X]% cierran a $[Y] = $[Z]/mes perdidos | Secuencias automáticas de follow-up | ~$[Z]/mes recuperables |
| [N] ausencias/semana sin aviso | [N] x $[precio] = $[total]/mes | Recordatorios automáticos por WhatsApp | ~$[recuperable]/mes (reducción del [X]%) |

**Proyección de retorno:**

| Mes | Inversión acumulada | Ahorro/recuperación acumulada | ROI |
|---|---|---|---|
| Mes 1 | $[inversión builder] + $[infra] | $0 (en construcción) | -100% |
| Mes 2 | $[inversión] + $[infra x2] | ~$[ahorro] | [calcular] |
| Mes 3 | $[inversión] + $[infra x3] | ~$[ahorro x2] | [calcular] |
| Mes 6 | $[inversión] + $[infra x6] | ~$[ahorro x5] | [calcular] |

**Nota:** Estos números son estimaciones basadas en los datos que compartió el cliente. Los resultados reales dependen de la implementación y adopción del sistema.

Si no hay datos suficientes del brief, marcar la sección como pendiente: "Para completar este análisis necesitamos datos concretos del negocio: cantidad de leads mensuales, ticket promedio, tasa de cierre actual, y tasa de no-show."

#### 3.6. Qué necesitamos de vos para arrancar
Lista clara de lo que el cliente necesita proveer:
- Contenido (textos, imágenes, logo si tiene).
- Accesos (cuentas existentes, dominios, etc.).
- Disponibilidad (reuniones de validación, tiempos de respuesta para feedback).
- Decisiones pendientes (si hay algo que el cliente tiene que definir).

#### 3.7. Próximos pasos
Secuencia clara de qué sigue:
1. Revisar la propuesta juntos.
2. Acuerdo formal (contrato, seña, lo que use el builder).
3. Kick-off: primera reunión de arranque.

Incluí un call-to-action claro.

#### 3.8. Etapas futuras (si no se incluyeron en detalle)
Si la propuesta solo cubre la primera etapa, mencioná las siguientes como posibilidades de crecimiento:
- Describilas como oportunidades, no como obligaciones.
- "Una vez que tengas [resultado de Etapa 1] funcionando, podemos agregar [resultado de Etapa 2]..."
- No presiones: el cliente decide si sigue o no.

### 4. Reglas de redacción de la propuesta

- **Lenguaje de negocio, no técnico**: el cliente no sabe (ni necesita saber) qué es Supabase o un webhook. Traducí todo a resultados.
- **Enfoque en valor**: qué problema resuelve, qué gana el cliente, cuánto ahorra o deja de perder.
- **Profesional y clara**: sin jerga innecesaria, sin párrafos largos. Que se pueda escanear rápido.
- **Honesta**: no prometás lo que no está en el alcance. Los límites claros generan confianza.
- **Adaptada al playbook del usuario**: si el builder tiene su propia estructura de propuesta, respetala. La estructura de arriba es el default.

### 5. Formato de entrega

- Generá un archivo MD con la propuesta completa. Solo archivo .md — NO generes PDF, DOCX ni ningun otro formato.
- Publicalo como artefacto para que el usuario pueda compartirlo o editarlo.

### 6. Generar artefacto visual (opcional)

Después de entregar el documento .md, preguntarle al usuario:

> "La propuesta en texto está lista. Querés que la convierta en un artefacto visual? Es una página web profesional con diseño atractivo, gráficos, secciones bien presentadas, ideal para compartirle al cliente como link. Se ve como un landing page de presentación."

Si acepta, generar un artefacto HTML publicable con:

**Diseño:**
- Estética de landing page profesional, limpia y moderna.
- Sin branding del builder (el usuario puede agregar su logo después).
- Colores neutros con un acento de color elegante.
- Tipografía profesional (Google Fonts permitido en artefactos).
- Responsive (mobile y desktop).
- Theme-aware (light y dark mode).

**Contenido visual:**
- Hero section con el nombre del proyecto y resumen ejecutivo.
- Sección de problema/solución con iconografía o ilustraciones inline (SVG).
- Tabla de etapas/fases como timeline visual o cards.
- Gráfico de ROAS/retorno de inversión (si se completó la sección de análisis) renderizado con SVG inline o chart nativo.
- Tabla de costos de infraestructura con comparación vs SaaS.
- Sección de inversión (si hay montos).
- Call-to-action claro al final ("Próximos pasos").
- Footer con datos del builder.

**Gráficos a incluir (cuando los datos existan):**
- Timeline visual de etapas y fases con duración.
- Gráfico de barras: costo mensual del sistema vs alternativas SaaS.
- Gráfico de línea: proyección de ROI mes a mes.
- Tabla visual: funcionalidades incluidas por etapa (checkmarks).

Publicar como artefacto con link compartible.

### 7. Cierre y siguiente paso

Al terminar, decile al usuario:

> "La propuesta está lista. Para avanzar con la construcción, diseñá los flujos del sistema con `07-flujogramas` y el prototipo con `08-prototipo`."

---

## Reglas de estilo

- Escribí en español rioplatense, profesional pero cercano.
- La propuesta es un documento de venta: tiene que generar confianza y claridad.
- Nunca inventes montos. Si no tenés datos de pricing, dejá placeholders explícitos.
- Siempre recomendá, nunca impongas.
- Si durante la redacción encontrás inconsistencias entre los documentos base, mencionalo al usuario antes de avanzar.
