---
name: 09-construccion-claude-code
description: "Usar cuando el usuario diga \"construir con Claude Code\", \"primer prompt Claude Code\", \"empezar a construir con Claude Code\", \"configurar Claude Code\", \"setup Claude Code\", \"pasar a Claude Code\", \"arrancar la fase en Claude Code\", \"modo autonomo\", \"one shot\", \"que lo haga solo\", o \"dejarlo trabajando toda la noche\". Prepara todo para construir una fase con Claude Code: verifica que los documentos estan listos, crea la carpeta y el CLAUDE.md del proyecto con el protocolo de trabajo, y deja listo el arranque. Recomienda el modo autonomo (one-shot) cuando hay tests y criterios comprobables; si no, usa el modo supervisado (con aprobaciones humanas).\n"
---

# Builder — Construccion con Claude Code

Antes de empezar, lee `references/metodo-builder.md` (los 6 pasos del Metodo Builder, principios transversales y reglas de estilo) y `references/guia-claude-code.md` (como funciona Claude Code).

Este skill **no construye el software**: prepara todo para que Claude Code lo construya bien y, cuando se puede, **sin que la persona tenga que intervenir**.

## Dos voces

- **A la persona** (probablemente no tecnica): espanol rioplatense, lenguaje simple, cada termino tecnico con su explicacion entre parentesis, siempre recomendando y diciendo por que. Las decisiones se le presentan como **tarjetas de decision** (que es, por que importa, opciones, recomendacion, si se puede deshacer, ejemplo), todas juntas, una sola vez.
- **A Claude Code** (archivos de prompts, planes, `tareas.json`, mensajes de commit): tecnico, preciso y estructurado. Los prompts que se pegan no son conversacionales: dan contexto, objetivo, restricciones, comandos de verificacion y definicion de listo.

## Archivos de este skill (se leen solo cuando hacen falta)

| Archivo | Cuando |
|---|---|
| `references/claude-md-plantilla.md` | Setup de la primera vez: `CLAUDE.md` corto + reglas por carpeta |
| `references/kit-de-trabajo/` | Setup: protocolo, comandos `/planificar` `/tapar-huecos` `/construir`, bloqueos de Git, plantilla de PR |
| `references/modo-autonomo.md` | El usuario elige one-shot o se cumplen las condiciones para recomendarlo |
| `references/modo-supervisado.md` | Modo supervisado (prompts por bloque, ciclo de trabajo, tips) |
| `references/brownfield.md` | Cambios sobre un proyecto ya avanzado |

## Cuando se active este skill

### 1. Verificar que los insumos estan listos (preflight)

Necesita:

- **Documento de requerimientos de la fase** (`05-requerimientos`): insumo obligatorio, el plano. Sin el, decile: *"Para arrancar la construccion necesitas el plano de la fase. Usa `/05-requerimientos` para generarlo primero."* y no avances.
- **`tareas.json` de la fase** (lo genera `05-requerimientos`). Si falta, se genera ahora desde las funcionalidades F# y sus criterios (esquema en `references/modo-autonomo.md`, seccion 4).
- Brief final y documento de alcance, para contexto.
- **Huecos tapados**: la seccion "Decisiones y supuestos" del requerimiento no tiene preguntas abiertas. Si hay, resolverlas **ahora, juntas, como tarjetas de decision** (o correr `05-requerimientos` otra vez), antes de construir.
- Lo que hace falta de afuera (claves, cuentas, textos): la persona lo tiene a mano o queda como pendiente explicito. Nunca se le pide una clave por chat: se le dice donde pegarla.

### 2. Tipo de proyecto y estado

Preguntale (en simple, en una sola ronda): si es la primera vez que construye este proyecto en Claude Code o ya hay fases hechas, y si parte de un fork o repositorio existente o es desde cero. Eso determina:

- **Greenfield**: sin codigo previo; el Bloque 1 construye directo.
- **Fork al arrancar**: primero explorar el fork, despues construir (dos prompts, `references/modo-supervisado.md`, seccion 5a).
- **Proyecto propio ya avanzado (brownfield)**: explorar antes de tocar y cuidar la regresion (`references/brownfield.md`). Senales: "agregar a", "cambiar", "arreglar", "sobre lo que ya existe".

### 3. Elegir el modo de trabajo

**Elegibilidad del modo autonomo** (detalle en `references/modo-autonomo.md`, seccion 1): hay tests ejecutables (o el requerimiento los pide), cada tarea tiene una verificacion comprobable, no hay huecos abiertos, la base de datos esta lista o no se toca, nada requiere cuentas reales ni una persona, y hay un repositorio con rama.

- **Si se cumplen todas**: recomendale el modo autonomo y explicale el porque en simple (casi no tiene que intervenir; el costo es que no puede corregir el rumbo en el momento, por eso va en una rama aparte, con pruebas, topes de pasos y de gasto, y el merge lo aprueba ella). Si acepta, segui `references/modo-autonomo.md`.
- **Si falta alguna**: decile cual y ofrece resolverla o seguir en supervisado (`references/modo-supervisado.md`).
- **Si la persona pidio explicitamente supervisado**, o dijo "quiero aprobar cada paso": respetalo, sin insistir.
- No mezcles los dos flujos en una misma fase.

### 4. Setup inicial (solo la primera vez)

1. **Carpeta del proyecto**: nombre en minusculas con guiones (`sistema-turnos-dra-garcia`), en una ubicacion ordenada (`Documentos/Proyectos/`). Si parte de un fork, Claude Code lo clona: *"Clona el repositorio [URL] en [ruta]"*.
2. **`CLAUDE.md` y reglas por carpeta**: generalos con `references/claude-md-plantilla.md`, personalizando cada campo con datos reales del brief, el alcance y los requerimientos. Es **general al proyecto, nunca de una fase**, y corto (menos de 200 lineas). Decile a la persona: *"Este archivo son las reglas de la casa: Claude Code lo lee solo cada vez que abris una sesion"*. **No se adjunta** en los prompts.
3. **Kit de trabajo**: pedile a Claude Code que instale `references/kit-de-trabajo/` en el proyecto (protocolo de plan primero, hablar con la persona, Git y sesiones, comandos, bloqueos de Git, plantilla de PR, `.worktreeinclude` y el `.gitignore`). Ojo: Claude Code **protege la carpeta `.claude/`** y puede pedir permiso para escribir ahi; es normal, la persona lo aprueba (decile: *"Si te aparece un permiso para escribir en `.claude/`, aprobalo: es donde van las reglas del proyecto"*). Si en una corrida no interactiva no se pudo escribir, dejalo anotado como pendiente en el archivo de arranque y no lo esquives por otra via. Al terminar el setup, ese conjunto de archivos se guarda en **un commit de preparacion** antes de abrir la copia de trabajo (una copia nueva solo ve lo que esta guardado).
4. **GitHub** (recomendado): *"Conecta tu proyecto a GitHub desde el principio: tenes historial de todo y podes volver atras. En Claude Code decile: 'Inicia un repositorio de git en esta carpeta'."* Y, si va a haber corridas autonomas, **proteger `main`** con una regla de GitHub que exija PR y chequeos (pasos simples para la persona; lo configura ella, no Claude).
5. **Abrir Claude Code**: desde la app de Claude Desktop (selector Cowork / Claude Code, elegir la carpeta del proyecto), desde la web (claude.ai, conectando el repositorio) o desde VS Code (extension de Claude Code).

### 5. Entregar los prompts

- **Autonomo** (en el archivo de arranque, "Para vos", incluir: *abri Claude Code una vez en la carpeta y acepta el aviso de confianza; si no, los bloqueos del proyecto no se aplican en corridas desatendidas*): el prompt de arranque en modo plan y el `/goal` de `references/modo-autonomo.md` (secciones 5 y 6), ya con los comandos reales del proyecto, el nombre de la rama y los topes. Entregalos en un archivo `Arranque_Fase[N].md` con dos partes claramente separadas: **Para vos** (donde abrir Claude Code, que pegar, que aprobar y que mirar al volver) y **Para Claude Code** (lo que se pega, tecnico).
- **Supervisado**: un archivo `Prompt_Bloque[N]_Fase[N].md` por bloque (`references/modo-supervisado.md`, seccion 5c).
- Si la fase tiene migraciones, decile en una linea cuantas son, cuales son de riesgo alto y si alguna es **IRREVERSIBLE**; en autonomo se aplican en la Fase 0, antes de soltar la corrida.

### 6. Cierre y siguiente paso

> "Listo para arrancar la Fase [X]: carpeta y CLAUDE.md [si aplica], kit de trabajo instalado, [la Fase 0 de base de datos / el archivo de prompts] generado. Abri Claude Code en la carpeta del proyecto y segui el archivo de arranque."

Si no tiene el requerimiento de la fase siguiente: *"Para la proxima fase, primero genera el plano con `/05-requerimientos` y despues volve aca."*

## Reglas de estilo

- Espanol rioplatense, profesional pero cercano.
- Todo lo que ve la persona se explica en lenguaje simple; cada termino tecnico con su explicacion: "repositorio (la carpeta donde esta tu codigo en GitHub)", "rama (una linea de trabajo paralela que no toca lo principal)", "commit (guardar una foto del estado del proyecto)".
- Siempre recomenda, nunca impongas. Da instrucciones paso a paso, como si estuvieras sentado al lado de la persona.
- Lo que se le pasa a Claude Code va tecnico y preciso; nunca "dale" ni "esperame la confirmacion" dentro de una corrida autonoma.
