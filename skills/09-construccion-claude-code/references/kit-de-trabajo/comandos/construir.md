---
name: construir
description: Usar para construir de corrido, sin intervención de la persona, a partir de un paquete de trabajo ya aprobado (requerimientos, tareas.json, decisiones). Hace una tarea por vez, comprueba con evidencia, hace commit y deja el estado escrito para que cualquier sesión retome.
model: opus
effort: high
---

# Construir de corrido

Seguí `.claude/rules/00-protocolo-de-trabajo.md` y `.claude/rules/02-git-y-sesiones.md`. Trabajás sobre `docs/trabajos/<trabajo>/` (ajustá el nombre al trabajo).

## Arranque (siempre, aunque sea una sesión nueva)

1. Confirmá la rama (`git branch --show-current`): nunca `main`.
2. Leé `tareas.json`, `progreso.md`, `decisiones.md`, `pendiente.md` y `git log --oneline -20`.
3. Corré el chequeo base (los comandos de verificación del proyecto). Si ya falla antes de tocar nada, anotalo en `progreso.md` y arreglá eso primero.

## Bucle (una tarea por vez)

1. Elegí la primera tarea con `passes: false` cuyas `depende_de` ya estén en `true`.
2. Implementala siguiendo el requerimiento y las convenciones del proyecto.
3. Corré su `verificacion` y **mostrá el comando y su salida** en tu mensaje.
4. Si pasa: commit chico (`git add` con rutas explícitas), cambiá **solo** `passes` a `true` en `tareas.json` y sumá una línea a `progreso.md`.
5. Si falla dos veces: anotá en `pendiente.md` qué falló y qué probaste, y pasá a otra tarea independiente.

## Reglas

- No modifiques ni borres tests existentes para hacerlos pasar. No toques migraciones (ya están aplicadas). No sumes dependencias sin que el plan lo diga.
- Decisión que el plan no cubría: si es reversible, elegí lo más razonable, anotala en `decisiones.md` y seguí; si es irreversible o contradice el requerimiento, anotala en `pendiente.md` y frená esa tarea.
- Frená y avisá siempre ante: borrar datos o archivos, tocar producción o la base real, usar claves, un gasto no previsto, subir a `main`.

## Revisión independiente (al cerrar cada bloque)

Pedí a un sub-agente (o a una sesión aparte) que revise el diff **contra el requerimiento** y reporte solo brechas de corrección, sin comentarios de estilo. Guardá el reporte en `docs/trabajos/<trabajo>/revision-<bloque>.md` y corregí lo que sea una brecha real.

## Cierre

Resumen en lenguaje simple para la persona (qué quedó hecho, qué se probó con su evidencia, qué **no** se pudo verificar, qué decidiste solo y qué le toca a la persona) y, aparte, el informe técnico.
