# WhatsApp API — Guía de Opciones de Conexión

Esta referencia se usa cuando un proyecto necesita integrar WhatsApp. Presenta las tres opciones de conexión, sus costos, riesgos y recomendaciones para que el builder y el usuario tomen una decisión informada.

---

## Las 3 opciones de conexión

### Opción 1: API no oficial (Baileys / QR)

**Qué es:** Baileys es un protocolo open source que simula ser WhatsApp Web. Se escanea un QR con el celular y se expone la sesión como API REST. Herramientas como Evolution API usan Baileys por debajo.

**Setup:** Minutos. Escanear QR y listo.

**Costo de mensajes:** $0. No se paga por mensaje.

**Costo de infraestructura:** Solo el hosting (ej: Evolution API en Railway, ~$5-10/mes).

**Riesgos:**
- Meta detecta y banea estas conexiones. El ban es **permanente**, sin apelación ni recuperación del número.
- No hay un umbral "seguro" de volumen — puede pasar con poco o mucho uso.
- Si Meta cambia el protocolo, Baileys se rompe sin garantía de fix.
- No hay SLA, ni soporte, ni garantías de uptime.

**Cuándo usarlo:**
- Prototipos y MVPs donde perder el número no es crítico.
- Testing interno con números descartables.
- Proyectos personales de bajo volumen.

**Cuándo NO usarlo:**
- Producción con clientes reales.
- Cualquier caso donde perder el número de WhatsApp sea un problema.

---

### Opción 2: API oficial a través de un BSP (Business Solution Provider)

**Qué es:** Un BSP es una empresa certificada por Meta para revender acceso a la API oficial de WhatsApp. Ejemplos: Zernio, Twilio, MessageBird, 360dialog, WATI.

**Setup:** Varía por BSP. Con Zernio: OAuth flow, sin necesidad de crear app en Meta for Developers. Con otros BSPs: puede requerir verificación de negocio (2 días a 2 semanas).

**Costo de mensajes:** Los mismos de Meta (ver tabla de precios abajo). Algunos BSPs cobran markup, otros no.

**Costo de plataforma:** Depende del BSP:
- **Zernio:** Primeras 2 cuentas gratis, luego $6/mes por cuenta (3-10), $3/mes (11-100). **Zero markup** sobre tarifas de Meta.
- **Twilio:** $0.005/mensaje adicional sobre la tarifa de Meta.
- **WATI:** Desde $49/mes + markup variable.
- **ManyChat:** Desde $39/mes (plan Pro), sin markup sobre Meta.

**Ventajas:**
- Sin riesgo de ban.
- Setup más simple que directo con Meta.
- El BSP maneja provisioning, verificación, templates.
- Si ya usás el BSP para otros canales (ej: Zernio para Instagram), todo queda en una sola API.

**Cuándo usarlo:**
- Producción con clientes reales.
- Cuando ya usás el BSP para otros canales.
- Cuando querés el setup más rápido posible con API oficial.

---

### Opción 3: API oficial directa con Meta (Cloud API)

**Qué es:** Conectarse directamente a la API de Meta sin intermediarios. Se crea una app en Meta for Developers y se configura todo manualmente.

**Setup:**
1. Crear cuenta en Meta Business Manager (business.facebook.com).
2. Verificación de negocio (opcional pero recomendada): Meta pide documentación (registro fiscal, factura de servicios, dominio web). Tarda 2 días a 2 semanas.
3. Crear app en Meta for Developers → activar producto "WhatsApp".
4. Registrar número de teléfono (debe poder recibir SMS o llamada).
5. Sin verificación: límite de 250 contactos únicos/día. Con verificación: hasta 100,000+.

**Costo de mensajes:** Tarifas de Meta directas (ver tabla abajo). Sin markup.

**Costo de plataforma:** $0. No hay intermediario.

**Ventajas:**
- Sin markup de BSP.
- Control total sobre la integración.
- Acceso directo a todas las features nuevas de Meta.

**Desventajas:**
- Setup más complejo y manual.
- Hay que manejar tokens, webhooks, templates directamente con Meta.
- La verificación de negocio puede ser lenta.

**Cuándo usarlo:**
- Cuando el volumen es alto y el markup del BSP pesa.
- Cuando se necesita control total.
- Cuando el equipo técnico puede manejar la complejidad.

---

## Modelo de precios de la API oficial (desde julio 2025)

Meta cobra **por mensaje template enviado**, no por conversación. Los mensajes de servicio (respuestas dentro de la ventana) son gratis.

### Ventana de 24 horas

Cuando un cliente te escribe, se abre una **ventana de 24 horas**. Dentro de esa ventana:
- Podés responder lo que quieras: texto libre, imágenes, archivos, audio.
- **No se cobra nada.** Cero costo.
- No necesitás usar templates.

### Pasadas las 24 horas

Si la ventana se cierra y querés volver a contactar al cliente:
- **Solo podés enviar message templates** pre-aprobados por Meta.
- Cada template enviado tiene un costo según su categoría.
- Los templates se envían a Meta para revisión (24-48 horas de aprobación).
- Pueden incluir variables (`{{nombre}}`, `{{fecha}}`), botones, listas.

### Categorías y precios por template

| Categoría | Costo aprox. (USA) | Costo aprox. (LATAM) | Ejemplos |
|-----------|-------------------|---------------------|----------|
| **Marketing** | ~$0.025 | ~$0.010-0.015 | Promos, newsletters, re-engagement, campañas |
| **Utility** | ~$0.004 | ~$0.003-0.005 | Confirmaciones, actualizaciones de estado, recordatorios |
| **Authentication** | ~$0.004 | ~$0.003-0.005 | Códigos OTP, verificación de identidad |
| **Service** | **Gratis** | **Gratis** | Respuestas dentro de 24h desde que el cliente escribió |

Los precios varían por país del destinatario. LATAM suele ser más barato que USA/Europa.

### Mensajes gratis

- **Service window (24h):** Todas las respuestas dentro de las 24 horas son gratis, sin límite.
- **Click-to-WhatsApp ads:** Si el cliente llega por un anuncio de WhatsApp, la ventana es de **72 horas gratis** (no 24).
- **Utility en ventana abierta:** Templates de utility enviados dentro de una conversación activa son gratis.

### Límites sin verificación de negocio

Sin verificar el negocio con Meta se puede usar la API, pero con límites:
- 250 contactos únicos por día.
- 250 templates.
- 2 números de teléfono.

Con verificación: 1,000 contactos/día inicial, escalable a 100,000+ según calidad del historial.

---

## Tabla comparativa rápida

| Aspecto | Baileys (no oficial) | BSP (ej: Zernio) | Directo con Meta |
|---------|---------------------|-------------------|-----------------|
| **Costo por mensaje** | $0 | Tarifa Meta (+ markup según BSP) | Tarifa Meta |
| **Riesgo de ban** | Alto (permanente) | Ninguno | Ninguno |
| **Setup** | Minutos (QR) | Horas-días | Días-semanas |
| **Verificación de negocio** | No necesaria | Depende del BSP | Recomendada |
| **Templates pre-aprobados** | No necesarios | Sí, para mensajes fuera de ventana | Sí |
| **SLA / soporte** | Ninguno | Del BSP | De Meta |
| **Para producción** | No recomendado | Sí | Sí |
| **Ideal para** | MVPs, testing | Producción, multi-canal | Alto volumen, control total |

---

## Recomendación general

**Para la mayoría de los proyectos del Método Builder:**

1. **Arrancar con Baileys** (Evolution API) para el MVP/prototipo si se necesita velocidad y el número es descartable.
2. **Migrar a BSP** (idealmente el mismo que ya se use para otros canales, como Zernio) cuando el sistema entre en producción con clientes reales.
3. **Directo con Meta** solo si el volumen justifica evitar cualquier markup o si se necesita control total.

La decisión clave es: **¿cuándo migrar de Baileys a API oficial?** La respuesta es: antes de que el cliente use el sistema con clientes reales. Un número baneado es irrecuperable.

---

## Preguntas que hacerle al usuario

Cuando el proyecto incluya WhatsApp, hacé estas preguntas:

1. "¿Vas a usar un número de WhatsApp nuevo/descartable o el número principal del negocio?"
   - Si es el principal → API oficial desde el día 1, no arriesgar con Baileys.
   - Si es nuevo/descartable → se puede arrancar con Baileys y migrar después.

2. "¿Necesitás enviar mensajes proactivos (fuera de las 24h) o solo responder cuando el cliente escribe?"
   - Solo responder → el costo de la API oficial es $0 (service window gratis).
   - Mensajes proactivos → necesitás templates + presupuesto para mensajes de marketing/utility.

3. "¿Ya usás alguna plataforma que se conecte a WhatsApp (Zernio, Twilio, ManyChat)?"
   - Si ya usa una → evaluar si esa misma sirve como BSP para WhatsApp.

4. "¿Tenés la empresa verificada con Meta o podés hacer el proceso de verificación?"
   - Sí → API oficial sin límites.
   - No / no quiere → empezar sin verificación (250 contactos/día) y verificar después.
