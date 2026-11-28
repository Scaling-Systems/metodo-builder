---
name: 07-flujogramas
description: "Usar cuando el usuario diga \"flujogramas\", \"flujos del sistema\", \"diagramar flujos\", o \"to-be\". Genera los flujogramas del sistema como un artefacto HTML interactivo con diagramas Mermaid, mostrando cómo funciona cada proceso del sistema nuevo.\n"
---

# Builder — Flujogramas del Sistema

Antes de empezar, leé el archivo `references/metodo-builder.md` para tener el contexto completo del Método Builder (los 6 pasos, principios transversales, stack de referencia y reglas de estilo).

---

## Qué hace este skill

Genera los flujogramas de los procesos principales del sistema nuevo (el "to-be": cómo va a funcionar). Los entrega como un artefacto HTML interactivo con diagramas Mermaid, listo para compartir con el cliente como validación visual de "así va a funcionar tu sistema".

---

## Cuando se active este skill, hacé lo siguiente:

### 1. Recopilar el insumo base

Necesitás este documento como base (pedilo si no lo tenés):
- **Documento de requerimientos** (generado con `05-requerimientos`)

Leelo completo antes de empezar. Los flujos salen de las funcionalidades, los criterios de aceptación y la sección de flujos principales del documento de requerimientos.

### 2. Identificar los flujos clave

Extraé del documento de requerimientos los flujos principales de la fase. Típicamente incluyen:

- **Flujo del cliente/usuario final**: cómo el cliente del negocio interactúa con el sistema (agenda un turno, hace una compra, se registra, etc.).
- **Identificación del contacto**: cómo el sistema identifica si un contacto ya existe (por teléfono/email, nunca solo por nombre).
- **Ciclo de vida de la entidad principal**: estados y transiciones de la entidad central (ej: turno → agendado → confirmado → completado → cancelado).
- **Operación desde el panel**: cómo el operador/admin carga datos, gestiona el día a día.
- **Onboarding**: primer uso del sistema, configuración inicial.
- **Flujos de validación/bloqueo**: puntos donde el sistema valida algo y puede bloquear o redirigir (ej: "no hay horarios disponibles", "el contacto ya existe").
- **Flujos de conexión/desconexión de canal** (cuando hay integraciones externas como WhatsApp, Instagram): cómo se conecta el canal (ej: escanear QR), qué pasa si se desconecta, cómo se reconecta. Estos flujos son críticos y siempre se olvidan.
- **Flujo de onboarding técnico** (cuando hay BYOK, integraciones o configuración inicial): el usuario entra por primera vez, configura su workspace, conecta sus canales, guarda sus API keys, todo listo. Este flujo no es de negocio pero es crítico para la adopción.

No incluyas TODOS los flujos posibles. Enfocate en los que ayudan al cliente a entender cómo funciona el sistema y a la IA constructora a saber qué construir.

### 3. Generar el artefacto HTML

Generá un **único archivo HTML autocontenido** con todos los flujogramas. El archivo debe cumplir estas reglas:

#### Estructura del HTML:
- **Tabla de contenidos** al inicio, con links internos a cada flujo.
- **Una sección por flujo**, cada una con:
  - Título del flujo (ej: "Flujo de agendamiento de turno").
  - Descripción en una línea de qué cubre este flujo.
  - El diagrama Mermaid dentro de un bloque `<pre class="mermaid">`.

#### Reglas para los diagramas Mermaid:
- Usá `flowchart TD` (top-down) para flujos secuenciales lineales.
- Usá `flowchart LR` (left-right) para flujos con muchas ramas paralelas.
- Elegí la dirección que se lea mejor para cada flujo; no uses la misma para todos si no tiene sentido.

#### Tipos de nodos (usá consistentemente):
- **Rectángulos** `[texto]`: acciones del usuario.
- **Rectángulos redondeados** `(texto)`: acciones del sistema.
- **Rombos** `{texto}`: decisiones / bifurcaciones.
- **Estadios** `([texto])`: inicio y fin del flujo.
- **Hexágonos** `{{texto}}`: integraciones externas (WhatsApp, email, etc.).

#### Estilo visual:
- Fondo limpio (blanco en light mode, oscuro en dark mode).
- Tipografía legible (sans-serif).
- Colores consistentes para cada tipo de nodo. Definí los estilos con `classDef` en Mermaid:
  - Acciones del usuario: un color (ej: azul suave).
  - Acciones del sistema: otro color (ej: verde suave).
  - Decisiones: otro color (ej: amarillo/naranja suave).
  - Integraciones: otro color (ej: violeta suave).
  - Inicio/fin: gris neutro.

#### Contenido de cada diagrama:
- Mostrá el camino ideal (happy path) como flujo principal.
- Incluí las bifurcaciones importantes (qué pasa si el contacto ya existe, si no hay horarios, si falla una validación).
- Marcá los puntos donde el sistema valida o bloquea.
- Respetá las reglas del documento de requerimientos (ej: si dice que se identifica por teléfono, el flujo muestra eso).
- Usá textos cortos y claros en cada nodo. No metas párrafos: una acción por nodo.

#### El archivo HTML debe:
- Ser autocontenido (CSS inline, sin dependencias externas).
- Usar `<pre class="mermaid">` para los diagramas (los artefactos renderizan Mermaid nativamente).
- Ser responsive (que se vea bien en desktop y mobile).
- Ser theme-aware (funcionar en light y dark mode).
- Tener navegación interna fluida (la tabla de contenidos lleva a cada sección con scroll suave).

### 4. Publicar como artefacto

Publicá el HTML como artefacto para que el usuario tenga un link compartible. El cliente puede abrir el link y ver los flujos sin necesidad de instalar nada.

### 5. Validación con el usuario

Después de generar, preguntale al usuario:
- Falta algún flujo que sea importante para validar con el cliente?
- Hay algún flujo que esté mal o incompleto?
- Querés que agregue más detalle a alguno?

Ajustá según el feedback.

### 6. Cierre y siguiente paso

Al terminar, decile al usuario:

> "Los flujos están listos. Ahora armá el prototipo navegable con `08-prototipo`."

---

## Reglas de estilo

- Escribí en español rioplatense, profesional pero cercano.
- Los textos de los nodos van en español, claros y cortos.
- Los diagramas son para que el CLIENTE entienda cómo funciona su sistema. No uses jerga técnica en los nodos.
- "El sistema envía confirmación por WhatsApp" en lugar de "Trigger webhook WA API send template".
- Siempre recomendá, nunca impongas.
