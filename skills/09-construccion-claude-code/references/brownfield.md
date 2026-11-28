# Cambios sobre un proyecto ya avanzado (brownfield)

> Este archivo lo lee el skill `09-construccion-claude-code` cuando el trabajo es agregar o cambiar algo sobre un proyecto propio que ya tiene fases construidas. Se apoya en el documento de requerimientos de cambio (skill `05-requerimientos`, sección 5f). Referencias a otros archivos: `modo-supervisado.md`, `modo-autonomo.md`.

#### 5e. Prompts para cambios/agregados sobre un proyecto ya avanzado (brownfield)

Usá estos prompts cuando el trabajo sea agregar o modificar sobre un proyecto propio que ya tiene fases/bloques construidos y funcionando (ver "Tres tipos de trabajo" en el SKILL.md, paso 2). La clave acá es doble: **explorar antes de tocar** (para no romper lo que existe) y **verificar regresión** (que lo que ya andaba siga andando). Se apoya en el documento de requerimientos de cambio (skill `05-requerimientos`, seccion 5f).

Igual que en un fork, esto va en **dos prompts en la misma sesión** (sin `/clear` entre ellos): primero explorar el estado real, después planificar el cambio.

**PROMPT 1: Explorar el estado actual de lo que se va a tocar**

Se envia adjuntando el documento de requerimientos de cambio (el `CLAUDE.md` se carga solo).

```
Voy a hacer un cambio/agregado sobre este proyecto, que ya tiene código y fases construidas y funcionando. Te adjunto el documento de requerimientos del cambio (el CLAUDE.md ya esta cargado).

Antes de planificar nada y SIN escribir código todavía:

### 1. Explorar el estado actual (as-is)
Explorá específicamente la parte del sistema que este cambio va a tocar:
- Qué features, pantallas, tablas y endpoints existentes están involucrados y cómo funcionan hoy.
- Qué otras partes dependen de eso (quién consume esas tablas, quién llama a esos endpoints).
- Qué tests existen que cubran esa zona.

### 2. Revisar el punto de partida
- Corré la suite de tests actual y el build, y decime cómo están HOY (antes de tocar nada). Necesito saber de qué punto partimos.
- Si tengo el MCP de Supabase conectado, revisá el esquema real de las tablas afectadas.

Cuando termines, dame: (a) un resumen de cómo funciona hoy lo que voy a tocar, (b) el análisis de impacto (qué se ve afectado directa o indirectamente), y (c) el estado actual de tests/build. No construyas nada todavía.
```

**PROMPT 2: Plan del cambio (misma sesión)**

```
Ahora planificá el cambio. Basate en el documento de requerimientos que ya leíste (sección 5f: qué cambia, qué NO cambia, impacto, migraciones sobre datos existentes, regresión).

Haceme un plan de implementación que:
1. Diga en qué orden vas a hacer los cambios y por qué.
2. Liste las migraciones sobre datos existentes (ALTER, backfill, defaults) — numeradas continuando la secuencia, idempotentes, y con qué pasa con los registros que ya existen.
3. Respete la lista de "NO cambia (intocable)" del documento: qué módulos/tablas/endpoints NO se tocan.
4. Incluya cómo vas a verificar que no rompiste nada: qué tests existentes cubren esto. Si esa zona no tiene tests, escribí primero un test de caracterización que capture el comportamiento actual, y que siga pasando después del cambio.

Reglas:
- No modifiques nada de la lista "NO cambia" sin avisarme primero.
- Migraciones idempotentes; los datos existentes no se pierden ni quedan inconsistentes.
- Esperá mi confirmación antes de escribir código.

Definición de listo del cambio: la funcionalidad nueva/modificada cumple sus criterios, TODA la suite de tests sale 0 (nuevos + existentes), el build compila, y nada de lo intocable se rompió.
```

Si el trabajo es chico (un ajuste puntual, no un bloque entero), se puede unir todo en un solo prompt, pero manteniendo las dos partes: primero pedile que explore y reporte el estado actual + impacto, y recién después que planifique el cambio y espere confirmación.

> **Nota sobre el modo autónomo con brownfield:** si el usuario quiere hacer el cambio one-shot (`modo-autonomo.md`), el `/goal` debe incluir la no-regresión en la condición de listo. Ejemplo: `/goal Implementá el cambio de docs/requerimientos-cambio en la rama cambio-X. Está listo cuando la funcionalidad nueva cumple sus criterios, la suite COMPLETA de tests sale 0 (nuevos + existentes), el build compila, y nada de la lista "NO cambia" se rompió; mostrá en tu mensaje el comando y la salida de la suite completa después de cada cambio. No modifiques ni borres tests existentes para que pasen. Frená a los 40 turnos y dejá el estado escrito.` En brownfield la red de seguridad de la rama dedicada y la suite completa de tests es aún más importante, porque hay un sistema en marcha que se puede romper.

