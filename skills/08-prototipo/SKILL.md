---
name: 08-prototipo
description: "Usar cuando el usuario diga \"prototipo\", \"mockup\", \"pantallas del sistema\", \"prototipo navegable\", o \"armar el prototipo\". Genera un prototipo navegable como artefacto HTML y/o como diseño visual con Claude Design: sin lógica ni base de datos, sin branding, pero con toda la funcionalidad visible pantalla por pantalla.\n"
---

# Builder — Prototipo Navegable

Antes de empezar, leé el archivo `references/metodo-builder.md` para tener el contexto completo del Método Builder (los 6 pasos, principios transversales, stack de referencia y reglas de estilo).

---

## Qué hace este skill

Genera un prototipo del sistema en uno o dos formatos: un artefacto HTML navegable y/o un diseño visual con Claude Design. No tiene lógica, no tiene base de datos, no tiene branding. Pero muestra TODA la funcionalidad visible pantalla por pantalla, con datos de ejemplo realistas. Sirve para que el cliente valide: "sí, esto es lo que quiero" antes de construir.

---

## Cuando se active este skill, hacé lo siguiente:

### 1. Recopilar los insumos base

Necesitás estos documentos como base (pedíselos si no los tenés):
- **Documento de requerimientos** (generado con `05-requerimientos`) — especialmente la sección de pantallas detalladas y el alcance específico.
- **Flujogramas** (generados con `07-flujogramas`) — para entender la navegación entre pantallas.

Leelos completos. Las pantallas, los componentes, los estados y las interacciones ya están definidos en el documento de requerimientos. No necesitás que el usuario te explique qué pantallas hacer ni cómo: todo sale de ahí.

### 2. Preguntar formato y preferencias

Hacele estas preguntas al usuario:

1. **Qué formato de prototipo preferís?**

> "Para el prototipo tenés dos opciones:
>
> **Opción A — Artefacto HTML navegable (recomendado para velocidad):**
> Un archivo HTML completo con todas las pantallas, navegación funcional, datos de ejemplo realistas. Se publica como artefacto con link compartible. El cliente puede navegarlo desde el celular o la computadora.
> Ventaja: rápido de generar, funcional, interactivo.
> Limitación: el diseño visual es funcional pero no de diseñador.
>
> **Opción B — Claude Design (recomendado para diseño visual):**
> Se genera un canvas de diseño con todas las pantallas como artboards individuales. El resultado es visualmente más pulido, como un mockup de Figma. Se puede editar visualmente y exportar a PNG/PDF.
> Ventaja: diseño visual superior, editable, exportable.
> Limitación: no es navegable/interactivo como el HTML.
>
> También puedo generar ambos: primero Claude Design para validar el diseño con el cliente, y después el HTML navegable para la experiencia interactiva.
>
> Cuál preferís?"

2. **Tenés capturas de pantalla o referencias visuales que te gusten?**
   - Solo como inspiración de layout, no de branding.
   - Si comparte referencias, tomá la disposición general pero no copies colores, logos ni estilos de marca.

3. **El público principal usa más celular o computadora?**
   - Esto define qué versión priorizar en el diseño (mobile-first o desktop-first).
   - El prototipo es responsive de todas formas, pero la versión prioritaria se diseña primero.

### 3. Generar el prototipo HTML (Opción A)

**Si eligió Opción A o ambos:**

Generá un **único archivo HTML autocontenido** con el prototipo completo. El archivo debe cumplir estas reglas:

#### Principios de diseño:
- **Sin branding**: estética limpia y neutra. Grises neutros, un color de acento (azul o similar), tipografía simple y moderna.
- **Sin lógica ni base de datos**: es pura UI. Todos los datos son hardcodeados (datos de ejemplo realistas, no lorem ipsum).
- **Toda la funcionalidad representada**: cada pantalla muestra todos los componentes, campos, botones, estados y flujos que están en el documento de requerimientos. Pantalla por pantalla, funcionalidad por funcionalidad.
- **Navegable**: hacer clic en botones y links navega entre pantallas, siguiendo los flujos reales del sistema. Usá JavaScript para mostrar/ocultar pantallas o cambiar vistas.
- **Responsive**: funciona en mobile y desktop.

#### Estructura del HTML:

**Navegación global:**
- Sidebar o top nav con todas las secciones principales del sistema.
- Indicador de sección activa.
- En mobile: hamburger menu o bottom nav.
- Breadcrumbs si la jerarquía lo requiere.

**Pantallas:**
Para cada pantalla definida en el documento de requerimientos, implementá:

- **Layout**: la estructura visual (columnas, secciones, jerarquía) tal como la describe el documento.
- **Componentes**: todos los elementos (tablas, formularios, cards, botones, filtros, búsqueda, paginación).
- **Datos de ejemplo realistas del negocio del cliente**: si en el brief se mencionó el tipo de negocio (peluquería, agencia, clínica), los datos deben reflejar ese negocio. Nombres de servicios reales, precios coherentes con la industria, horarios típicos. Que el cliente reconozca "así se vería MI negocio ahí".
  - Mezclá estados: algunos confirmados, algunos pendientes, alguno cancelado.
  - Usá cantidades realistas: no 2 registros ni 500, sino una cantidad creíble para el negocio.

**Estados (todos los que apliquen por pantalla):**
- **Con datos**: la vista principal con datos de ejemplo.
- **Vacío (empty state)**: qué se ve cuando no hay datos. Incluí un mensaje amigable y un call-to-action claro (ej: "Todavía no tenés turnos agendados. Agendá el primero."). Implementá al menos los empty states de las pantallas principales — podés usar un botón o tab para alternar entre el estado con datos y el vacío.
- **Cargando**: representación estática de un estado de carga (skeleton screens o spinner). No necesita funcionar realmente, solo mostrar cómo se ve.
- **Feedback de éxito/error**: toasts, banners o mensajes que aparecen después de una acción (podés simularlos con botones que los muestran).

**Interacciones navegables:**
- Clic en "Nuevo [entidad]" → abre el formulario de creación (puede ser modal o pantalla nueva).
- Clic en un item de la lista → abre el detalle.
- Clic en "Editar" → abre el formulario con datos precargados.
- Clic en "Guardar" → muestra feedback de éxito y vuelve a la lista.
- Clic en secciones del nav → navega a esa sección.
- Tabs, filtros, búsqueda → pueden simular el cambio de vista (mostrar/ocultar contenido).
- No hace falta que TODA interacción funcione, pero sí las de navegación principal entre pantallas y los flujos críticos.

**Pantalla de configuración/settings (obligatoria):**
- Incluir siempre una vista de configuración del sistema que muestre: integraciones conectadas (con indicador de estado), API keys (con máscara, ej: sk-...xxxx), miembros del equipo y sus roles, datos del negocio (nombre, logo, horarios).
- Si el proyecto tiene BYOK, mostrar la sección de API keys con campos para cada proveedor.
- Si tiene integraciones (WhatsApp, email), mostrar el estado de conexión.

#### Reglas técnicas del archivo:
- **Autocontenido**: todo el CSS y JS inline. Sin dependencias externas excepto Google Fonts si se necesita para tipografía.
- **Theme-aware**: funciona en light y dark mode. Definí tokens CSS en `:root` y redefiní en `@media (prefers-color-scheme: dark)` y `[data-theme="dark"]`.
- **Responsive**: usá unidades relativas, flexbox/grid, media queries. El contenido ancho (tablas) va en contenedores con `overflow-x: auto`.
- **Navegación con JS**: usá un sistema simple de `data-screen="nombre"` en secciones y funciones JS para mostrar/ocultar. Mantené el estado de navegación (qué pantalla está activa, qué sección del nav está seleccionada).
- **Tamaño**: el archivo debe ser razonable (menos de 16MB, idealmente mucho menos).

### 3b. Generar prototipo Claude Design (Opción B)

**Si eligió Opción B o ambos:**

Generá un prompt estructurado con TODAS las pantallas detalladas pantalla por pantalla, y luego invocá el skill `design` para crear el canvas. El prompt debe incluir para cada pantalla:

- Nombre y propósito.
- Layout exacto (columnas, secciones, jerarquía).
- Todos los componentes (tablas, formularios, cards, botones, filtros).
- Datos de ejemplo realistas del negocio del cliente.
- Estados (con datos, vacío, cargando).
- Navegación entre pantallas (qué pantalla lleva a cuál).
- Estilo: limpio, profesional, sin branding específico.

Si eligió ambos: primero Claude Design, validar con el usuario, después HTML navegable basado en el diseño aprobado.

### 4. Publicar como artefacto

Publicá el HTML como artefacto para que el usuario tenga un link compartible. El cliente puede abrir el link, navegar el prototipo en su celular o computadora, y validar que es lo que quiere.

### 5. Validación con el usuario

Después de generar, preguntale:
- Navegá el prototipo y decime si falta alguna pantalla o funcionalidad.
- Hay algo que esté en los requerimientos pero no se refleje en el prototipo?
- El layout y la disposición de los elementos te parecen lógicos?
- Querés que ajuste algo antes de compartirlo con el cliente?

Iterá según el feedback. Cada ajuste se republica al mismo artefacto.

### 6. Qué NO hace este prototipo

Dejale claro al usuario:
- No tiene funcionalidad real: no guarda datos, no envía emails, no se conecta a nada.
- No tiene la marca del cliente: es intencionalmente neutro para enfocarse en la funcionalidad.
- No es el diseño final: los colores, la tipografía y los detalles visuales se definen en la construcción.
- SÍ es lo que se va a construir: cada pantalla, cada botón, cada flujo que se ve acá es lo que el sistema final va a tener.

### 7. Cierre y siguiente paso

Al terminar, decile al usuario:

> "El prototipo está listo y tiene su link para compartir. Mandáselo al cliente para que lo navegue y te dé feedback. Cuando lo apruebe, ya podés arrancar la construcción con el documento de requerimientos como plano."

Si el usuario necesita ajustar los requerimientos después del feedback del cliente, sugerí:

> "Si el cliente pide cambios, actualizá primero los requerimientos con `05-requerimientos` y después regeneramos el prototipo."

---

## Reglas de estilo

- Escribí en español rioplatense, profesional pero cercano.
- Los textos de la UI van en español (o en el idioma que defina el documento de requerimientos).
- Datos de ejemplo en español y culturalmente coherentes con el negocio del cliente.
- Diseño limpio: no recargues con efectos, animaciones o decoración innecesaria. La claridad funcional es lo que importa.
- Siempre recomendá, nunca impongas.
