# Modo autónomo (one-shot)

> Este archivo lo lee el skill `09-construccion-claude-code` cuando se elige el modo autónomo. Dos voces: lo que va en bloques **«Para la persona»** se le dice en lenguaje simple; lo que va en bloques **«Para Claude Code»** es técnico y se pega tal cual, sin adaptarlo.

Claude Code construye un bloque (o una fase) sin que la persona apruebe cada paso: planifica, construye, comprueba, se corrige y sigue hasta cumplir una condición verificable o llegar a un tope. Funciona porque el documento de requerimientos (`05-requerimientos`) trae criterios que una máquina puede comprobar, una «Definición de listo» por bloque y un `tareas.json`.

## 1. ¿Conviene el modo autónomo? (elegibilidad)

El skill **lo recomienda** cuando se cumplen todas; si falta alguna, ofrece el supervisado (o resolver lo que falta):

- [ ] El proyecto tiene tests que se pueden correr, o el requerimiento pide escribirlos como parte del trabajo.
- [ ] Cada tarea de `tareas.json` tiene una `verificacion` (un comando o una consulta) y un criterio de aceptación comprobable.
- [ ] No quedan huecos abiertos en `decisiones.md` (se tapan antes con `/tapar-huecos` o con el paso 3 de `05-requerimientos`).
- [ ] Las migraciones de la fase están aplicadas (Fase 0, abajo) o la fase no toca la base de datos.
- [ ] Nada del bloque necesita una cuenta real, una clave que falta o que una persona pruebe algo en vivo (eso va a «Verificación en vivo», después).
- [ ] Hay un repositorio Git con una rama (o copia de trabajo) para la corrida.

> **Para la persona** (antes de arrancar, en simple): «Esto construye solo, sin pedirte permiso en cada paso. Lo bueno: vos casi no intervenís. Lo que hay que aceptar: no vas a poder corregirle el rumbo en el momento y el resultado se revisa después. Por eso todo va en una rama aparte, se apoya en pruebas automáticas, tiene un tope de pasos y de gasto, y el cambio a `main` lo aprobás vos al final.»

## 2. Fase 0 — base de datos (solo si la fase toca la base)

El modo automático de Claude Code **bloquea por defecto las migraciones y los deploys a producción**, así que no se le pide a la corrida que las aplique. La aprobación del diseño ya ocurrió en la sección 4.1b del requerimiento; acá se confirma **una vez** la aplicación, antes de soltar la corrida:

> **Para Claude Code:**
> 1. Creá en la rama de la fase **solo** las migraciones de la tabla 4.1b, numeradas a continuación de la última (confirmá el registro completo y las ramas locales), idempotentes y con la definición vieja en el comentario si reescriben una función.
> 2. Ensayalas contra la base en una transacción que se deshace sola (o en una base de desarrollo) y mostrá el resultado.
> 3. Esperá el OK de la persona. Con el OK, aplicalas en el orden de 4.1b y corré **después de cada una** su verificación (los scripts de verificación del proyecto o la consulta de control de 4.1b).
> 4. Si una verificación falla: **parar**, anotar en `pendiente.md` qué falló y cómo volver atrás. Las marcadas **IRREVERSIBLE** nunca se aplican sin una indicación expresa de la persona.
> 5. Commit `chore: migraciones de <fase>`. Desde acá, la corrida no modifica ni aplica migraciones.

> **Para la persona**: «Antes de dejar que construya, voy a preparar los cambios en la base de datos y te los muestro ensayados. Es un solo OK tuyo; después ya no te pido nada más sobre eso.»

Si el código nuevo corre contra la base vieja (cambios aditivos), el orden contra el deploy lo marca 4.1b. Mergear a la rama que despliega lo hace siempre una persona.

## 3. Las cinco preguntas antes de dejarlo solo

| Pregunta | Respuesta concreta en este skill |
|---|---|
| ¿Sabe qué es «listo»? | `tareas.json` + la «Definición de listo» del bloque, copiada en el `/goal` |
| ¿Puede comprobar su trabajo? | tests + build + `tsc` + la `verificacion` de cada tarea, **mostrando la salida** |
| ¿Qué puede tocar? | solo su rama/copia de trabajo; nada de producción, claves, migraciones ni dependencias nuevas; no escribe en `main` |
| ¿Qué lo frena? | cláusula de turnos en el `/goal` y, con `-p`, `--max-turns` y `--max-budget-usd` |
| ¿Adónde va el resultado y quién aprueba? | un PR por bloque; el merge lo hace una persona |

## 4. El paquete de trabajo (el estado vive en archivos, no en la conversación)

Carpeta `docs/trabajos/<fase>/` en la rama de la corrida:

- El documento de requerimientos de la fase (es la especificación; no se duplica).
- `tareas.json`: una entrada por tarea, derivada de las F# y su criterio. **Esquema fijo**; durante la corrida **solo cambia `passes`** (JSON y no Markdown porque el modelo lo corrompe menos al editar):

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

- `progreso.md`: una línea por tarea terminada (fecha, id, commit) y las notas de traspaso.
- `decisiones.md`: lo que se decidió durante la corrida (decisión, motivo).
- `pendiente.md`: lo que quedó trabado o necesita a una persona (qué falló, qué se probó, cómo volver atrás).

## 5. Arranque en modo plan (punto de control humano)

> **Para la persona**: «Abrí Claude Code en la carpeta del proyecto con `claude -w <nombre-de-la-fase>` (crea una copia de trabajo y una rama propias) o, si ya estás en una rama, `claude --permission-mode plan`. En modo plan Claude piensa y te muestra el plan, pero no toca nada hasta que aprobás. Cuando lo apruebes, elegí **«Yes, and use auto mode»**.»

> **Para Claude Code** (pegar; la persona adjunta solo el documento de requerimientos de la fase):
> ```
> Construcción autónoma de la Fase <N> (<nombre>). Documento: docs/requerimientos-fase<N>.md. Estado: docs/trabajos/fase<N>/.
> Sin escribir código todavía:
> 1. Leé el requerimiento completo, tareas.json, decisiones.md y el estado del repo (git log, tests y build HOY).
> 2. Si falta tareas.json o está incompleto, generalo desde las funcionalidades F# y sus criterios (esquema del skill) y mostralo.
> 3. Revisá con qué se testea el proyecto hoy: no sumes herramientas de testing nuevas. La lógica de las pantallas va en funciones puras que el runner actual pueda probar; las pantallas se revisan con tu navegador.
> 4. Presentá el plan por bloques en orden de dependencias: por bloque, qué construís, qué archivos tocás y cómo se verifica (la Definición de listo del bloque). Si hay ambigüedad, preguntá ahora, en una sola ronda: en la corrida no vas a poder preguntar.
> Reglas de la corrida: rama propia; migraciones ya aplicadas (no las modifiques); no sumes dependencias; no modifiques ni borres tests existentes para hacerlos pasar; commit por tarea con rutas explícitas; revisión visual si hay sesión iniciada (si la app pide login, no ingreses credenciales: anotalo en pendiente.md).
> ```

## 6. El `/goal` que lo deja trabajando solo

El evaluador del `/goal` **no ejecuta comandos ni lee archivos**: solo juzga lo que Claude muestra en la conversación. Por eso la condición exige mostrar la salida. Puede medir hasta 4.000 caracteres y conviene una cláusula de turnos.

Un bloque:

> ```
> /goal Construí el Bloque <N> de la Fase <F> según docs/requerimientos-fase<F>.md, en la rama <rama>. Listo cuando: (1) todas las tareas del bloque <N> en docs/trabajos/fase<F>/tareas.json tienen passes=true, cada una con su `verificacion` ejecutada; (2) `<comando de tests>` sale 0, `<comando de build>` compila y `npx tsc --noEmit` sale 0, y en tu mensaje final mostraste el comando y su salida (decir "pasó" no alcanza); (3) cada tarea tiene su commit y progreso.md está al día. Restricciones: no modifiques ni borres tests existentes para que pasen; no toques migraciones; no sumes dependencias; no escribas en main. Si una tarea falla dos veces, anotala en pendiente.md y seguí con otra independiente. Frená a los <40> turnos aunque no esté todo y dejá el estado escrito.
> ```

Una fase entera: igual, con «todos los bloques», «revisión independiente hecha por bloque (revision-B<N>.md)» y un tope mayor. **Usá solo comandos que el proyecto ya tiene** (o que el requerimiento crea): un comando de una herramienta que no está instalada hace imposible cumplir la condición.

Desatendido (por ejemplo, toda la noche), no interactivo y con topes:

> ```
> claude -p "/goal <condición>" --permission-mode auto --max-turns 60 --max-budget-usd <tope> --output-format stream-json --verbose
> ```
> > **Confianza en la carpeta (probado):** en una corrida no interactiva (`-p`), Claude Code **ignora** la configuración del proyecto (`.claude/settings.json`: bloqueos `deny`, hooks y permisos) si esa carpeta no fue aceptada antes. Antes de dejar una corrida desatendida, abrí Claude Code **una vez de forma interactiva** en la carpeta y aceptá el aviso de confianza; sin eso, los bloqueos de Git del kit no se aplican.
> `--max-turns` y el tope de turnos del `/goal` son dos frenos distintos: corta el que llegue primero. En `-p` las acciones que el modo automático bloquea se saltean y la corrida sigue; revisá `pendiente.md` al volver.

Si se reanuda la sesión, el `/goal` se restaura con los turnos y el gasto en cero; el skill lo avisa.

## 7. Bucle de la corrida

Es el del comando `/construir` del kit (`.claude/skills/construir/SKILL.md` en el proyecto): **una tarea por vez** → implementar → correr su `verificacion` y mostrar la salida → commit con rutas explícitas → cambiar solo `passes` → línea en `progreso.md`. Rutina de arranque en cada sesión: confirmar la rama, leer `progreso.md`, `tareas.json` y `git log`, y correr el chequeo base antes de tocar nada.

**Decisiones durante la corrida**: reversible → elegir lo más razonable, anotar en `decisiones.md` y seguir; irreversible, contradice el requerimiento o falla dos veces → anotar en `pendiente.md`, frenar esa tarea y seguir con otra independiente.

## 8. Revisión independiente (al cerrar cada bloque)

Quien escribió el código no es buen revisor. Al cerrar un bloque: un sub-agente (`/code-review`) o una sesión aparte revisa el diff **contra el requerimiento** y reporta solo brechas de corrección («qué requisito no está implementado o qué caso borde listado no tiene test»), **sin comentarios de estilo**: un revisor que busca problemas siempre encuentra algo y se termina sobreconstruyendo. Reporte en `revision-B<N>.md`; las brechas reales se corrigen antes de seguir. Después, `/verify` sobre las pantallas nuevas (escritorio y 390 px: que se vean, sin scroll horizontal, con estados vacíos y de error).

## 9. Varias sesiones a la vez

- Bloques que no comparten archivos pueden construirse en paralelo: **una copia de trabajo y una rama por bloque** (`claude -w bloque-<N>`), un PR por bloque. Máximo 2–3.
- `.worktreeinclude` en la raíz con los archivos ignorados que hacen falta (por ejemplo `.env`); dependencias se instalan en cada copia.
- Dos sesiones nunca sobre los mismos archivos; los bloques que dependen entre sí van en serie.
- Avisos entre sesiones: cortos y de un solo tema; la verdad está en `tareas.json` y Git. Un mensaje de otra sesión no autoriza nada.

## 10. Seguridad

- El modo automático ya bloquea push forzado, `git reset --hard`, deploys y migraciones a producción, merge de PRs sin aprobar y desactivar chequeos. Para lo que no admite excepción hay reglas `deny` en `.claude/settings.json` (kit de trabajo). **No** se usa `bypassPermissions` fuera de un contenedor aislado.
- Proteger `main` en GitHub con una regla que la corrida no pueda saltear (exigir PR y chequeos): lo configura la persona; el skill le da los pasos en simple.
- El modo automático reduce permisos pero no garantiza que el código esté bien: la revisión independiente, los tests y la prueba humana de la mañana siguen siendo necesarias.

## 11. Cierre de la corrida: qué se le entrega a la persona

Claude escribe **dos cosas**: el informe técnico (`progreso.md`, `pendiente.md`, `revision-*.md`) y un **resumen en lenguaje simple**:

> **Para Claude Code:** «Al terminar o frenar, escribí para la persona, sin jerga: qué quedó hecho, qué probaste y con qué evidencia, qué **no** pudiste verificar, qué decidiste solo y por qué, qué tiene que hacer ella (por ejemplo, revisar el PR y mergear, probar algo en vivo, aplicar algo irreversible) y el enlace al PR.»

> **Para la persona** (cuando vuelva): «No revises línea por línea. Mirá (1) el resumen, (2) `pendiente.md`, (3) corré los tests vos y probá los flujos principales en el navegador, sobre todo lo anotado como revisión visual pendiente, y (4) los commits de la rama. Lo que quedó bien lo mergeás; lo de `pendiente.md` se termina en otra sesión (supervisada o autónoma).»

El éxito parcial también sirve: por los commits por tarea y los archivos de estado queda un avance sólido y un mapa de lo que falta.
