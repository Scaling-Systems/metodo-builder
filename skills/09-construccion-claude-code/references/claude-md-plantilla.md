# Plantilla de CLAUDE.md y reglas del proyecto

> Este archivo lo lee el skill `09-construccion-claude-code` en el paso de setup (primera vez). Reemplaza al bloque largo de `CLAUDE.md` que el skill generaba antes.

## Principios (por qué es corto)

- `CLAUDE.md` se carga **entero en cada sesión** y cada línea le gasta atención a Claude en cada tarea. Claude Code recomienda menos de **200 líneas**: más largo se obedece peor.
- Solo se escribe lo que Claude **no puede deducir leyendo el código**: decisiones de negocio, cosas que no se ven (un proceso de deploy, una variable que hace falta), convenciones que difieren de lo habitual y trampas conocidas. **No** se escribe la estructura de carpetas, la lista de dependencias ni descripciones de qué hace cada módulo.
- Lo que solo importa en una parte del proyecto va en **reglas por carpeta**: archivos `.claude/rules/<tema>.md` con `paths:` en el encabezado. Cargan solo cuando Claude lee o edita un archivo de esa carpeta. Un archivo de reglas no pasa de ~40.000 caracteres (idealmente <200 líneas).
- Una regla que no admite excepciones no va solo en texto: va como bloqueo (`permissions.deny` o un hook en `.claude/settings.json`; ver `kit-de-trabajo/`).
- `CLAUDE.md` es **general al proyecto**, nunca de una fase: nada de migraciones puntuales ni de funcionalidades de un bloque (eso va en el documento de requerimientos de la fase).
- Claude Code carga `CLAUDE.md` solo: **no se adjunta** en los prompts.

## Qué instalar en el proyecto (setup, primera vez)

El skill le pide a Claude Code que cree estos archivos a partir de `references/kit-de-trabajo/`:

| En el proyecto | Viene de |
|---|---|
| `.claude/rules/00-protocolo-de-trabajo.md`, `01-hablar-con-la-persona.md`, `02-git-y-sesiones.md` | kit (sin `paths:`: cargan siempre; son cortos) |
| `.claude/skills/planificar/SKILL.md`, `tapar-huecos/SKILL.md`, `construir/SKILL.md` | `kit-de-trabajo/comandos/` |
| `.claude/settings.json` | `kit-de-trabajo/settings.json` (modo plan por defecto, bloqueos de Git) |
| `.claude/hooks/plan-reminder.mjs`, `guard-git.mjs` | `kit-de-trabajo/hooks/` |
| `.github/pull_request_template.md` | `kit-de-trabajo/github/` |
| `.worktreeinclude` | un archivo con `.env` y otros archivos ignorados que cada copia de trabajo necesita |
| `.gitignore` | sumar `.claude/worktrees/` y `.claude/settings.local.json` |

## CLAUDE.md (núcleo)

Completá cada `[campo]` con datos reales del brief, el alcance y los requerimientos. Si una sección queda vacía, se borra. Meta: **menos de 200 líneas**.

```markdown
# Cómo se trabaja acá (obligatorio)

Antes de modificar archivos, la base de datos o la configuración hace falta un plan aprobado. Las preguntas y explicaciones se contestan directo. Protocolo completo en `.claude/rules/00-protocolo-de-trabajo.md`; cómo hablarle a la persona en `.claude/rules/01-hablar-con-la-persona.md`; Git y sesiones en paralelo en `.claude/rules/02-git-y-sesiones.md`.

# Comunicación

- Explicá todo en lenguaje simple; un término técnico lleva una explicación breve entre paréntesis.
- Cuando propongas algo, da tu recomendación y explicá por qué. No listes opciones sin recomendar.
- Si algo sale mal, explicá qué pasó, por qué y cómo lo vas a resolver.
- Antes de cambios grandes (migraciones, borrar archivos, tocar auth), explicá qué vas a hacer y esperá confirmación.
- Español rioplatense (vos/tenés).

# Proyecto

Nombre: [nombre]
Descripción: [una oración sobre qué hace el sistema]
Etapas: [Etapa 1: nombre (fases) · Etapa 2: ...] (una línea por etapa)

# Base del proyecto  (solo si parte de un fork)

Fork de: [nombre] ([URL], licencia [tipo]).
Patrones a seguir (mantener consistencia con el fork): [auth, estado, capa de API, acceso a datos, estilos: solo lo que difiere de lo habitual].
NO reescribir (ya existe): [lista exhaustiva de lo heredado: evita que Claude rehaga lo que ya anda].

# Stack (solo lo que no se ve en package.json)

[Servicios externos y para qué se usan: base de datos, hosting, canales, IA, secretos, email.]

# Comandos

- Desarrollo: [instalar / correr / build / tests / lint: los comandos reales del proyecto]
- Git: ver `.claude/rules/02-git-y-sesiones.md`. Commits `tipo: descripción` (`feat`, `fix`, `refactor`, `chore`, `docs`, `style`, `test`), uno por funcionalidad completa, que compile.

# Reglas de negocio

[Las reglas que Claude no puede deducir del código: modelo de asignación, deduplicación, soft delete, snapshot de precios, etc. Una línea cada una.]

# Calidad

- Cada cambio de base de datos va en una migración SQL separada, numerada a continuación de la última e idempotente (`IF NOT EXISTS`, checks previos).
- `.env.example` siempre al día: cada variable nueva con un comentario de qué es y dónde se obtiene. Nunca se commitea `.env`.
- El sistema funciona con la base vacía (estados vacíos claros en todas las pantallas).
- Datos de demo en seeds aparte de las migraciones.

# Seguridad (lo que no se negocia; el detalle está en `.claude/rules/seguridad.md`)

- RLS en todas las tablas; validación en el servidor (no solo en el cliente); secretos en Vault o variables de entorno, nunca en el código; logs sin datos sensibles; webhooks con firma validada e idempotencia.

# Índice de módulos

Una línea por módulo: qué es, **su riesgo principal** y su regla (`.claude/rules/<modulo>.md`). Antes de planear un cambio en un módulo, leé su regla aunque todavía no hayas abierto un archivo.
- [Módulo]: [qué es en 6 palabras] · riesgo: [lo que no se puede romper] · regla: `.claude/rules/[modulo].md`
```

## `.claude/rules/seguridad.md` (con `paths:`)

```markdown
---
paths:
  - "app/api/**"
  - "lib/auth/**"
  - "supabase/migrations/**"
  - "middleware.ts"
---
# Seguridad

## Autenticación y sesiones
- [Método de auth y manejo de sesiones reales del proyecto. No afirmes "httpOnly" si el cliente puede leer la cookie.]
- Rate limiting en login y endpoints públicos; recuperación de contraseña con token de tiempo limitado.

## Datos y acceso
- RLS habilitado con políticas explícitas para SELECT, INSERT, UPDATE y DELETE; aislamiento por [workspace u organización]; las políticas se **testean**, no solo se escriben.
- Validación y sanitización en el servidor: tipos, rangos y formatos en cada acción o endpoint; archivos subidos validados por su contenido real (no por la extensión) y con tamaño máximo.
- Secretos en Vault o variables de entorno del hosting. `.env` nunca se commitea. Logs sin tokens, contraseñas, claves ni datos personales.
- CORS con orígenes concretos (nunca comodín en producción); cabeceras de seguridad configuradas.

## Webhooks entrantes
- Validar la firma (HMAC) antes de procesar; responder 200 enseguida y procesar después; idempotencia con una tabla de eventos.

## Checklist por bloque
- [ ] RLS en toda tabla nueva y políticas testeadas
- [ ] Autenticación verificada en toda ruta de API nueva
- [ ] Validación de entradas en el servidor
- [ ] Secretos fuera del código; logs sin datos sensibles
```

## Otras reglas por carpeta (ejemplos; creá solo las que el proyecto necesita)

- `.claude/rules/base-de-datos.md` con `paths: ["supabase/**"]`: numeración de migraciones (mirar el registro completo y las ramas locales), idempotencia, grants explícitos en tablas nuevas, qué migraciones se aplican antes o después del deploy.
- `.claude/rules/<modulo>.md` con `paths:` de las carpetas del módulo: **«lo que no se puede romper»** de ese módulo (invariantes, reglas de seguridad, trampas conocidas), sin descripciones de qué hace ni historia.

Buenas prácticas generales de código (estructura, errores, performance, accesibilidad) van en una sola regla corta `.claude/rules/practicas.md` **solo si difieren de lo habitual**: lo que cualquier desarrollador ya espera no hace falta escribirlo.

Cuando se termina una fase: las notas de los módulos nuevos van a su regla por carpeta, **nunca** al núcleo; el núcleo se mantiene por debajo de 200 líneas.
