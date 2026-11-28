---
name: tapar-huecos
description: Usar cuando ya hay requerimientos, alcance o diseños y falta cerrar lo que no está definido antes de construir. Audita los documentos, separa lo que Claude resuelve solo de lo que decide la persona, hace una sola ronda de preguntas con tarjetas de decisión y deja el resultado escrito.
model: opus
effort: high
---

# Tapar huecos antes de construir

Seguí `.claude/rules/00-protocolo-de-trabajo.md` y `.claude/rules/01-hablar-con-la-persona.md`. Esto no construye nada: deja el trabajo listo para que se construya sin interrupciones.

## 1. Leer todo

Requerimientos, alcance, brief, diseños o prototipos y, si el proyecto ya existe, el código que se va a tocar. Lo que se puede averiguar leyendo no se pregunta.

## 2. Buscar huecos en estas categorías

- Casos borde: vacío, muchos datos, dos personas a la vez, falla de un servicio externo, permisos, celular, datos que ya existen, fechas y zonas horarias, repetir la acción, deshacer, datos sensibles.
- Estados de cada pantalla: cargando, error, sin permiso, vacío.
- Textos: mensajes de error, vacíos y confirmaciones que nadie escribió.
- Datos: de dónde sale cada campo y quién lo escribe.
- Dependencias: qué tiene que existir antes de qué.
- Contradicciones entre documentos (alcance vs requerimiento vs diseño).
- Lo que el diseño muestra y el requerimiento no define, y al revés.

## 3. Clasificar cada hueco

- **Lo resuelve Claude y lo anota**: reversible, de bajo impacto, o ya hay una convención en el código.
- **Lo decide la persona**: cambia lo que ve o paga quien usa el sistema, no se deshace fácil, o hay dos caminos igual de razonables.
- **Falta un dato de afuera**: claves, textos legales, precios, cuentas.

## 4. Una sola ronda de preguntas

Solo los del segundo grupo, como tarjetas de decisión (`AskUserQuestion`, seis datos cada una: qué es, por qué importa, opciones, recomendación, si se puede deshacer, ejemplo). Los datos de afuera se listan aparte con instrucciones simples de dónde conseguirlos.

## 5. Dejar el resultado escrito

En el documento de requerimientos (o en `docs/trabajos/<trabajo>/decisiones.md` si no hay uno): cada decisión con su motivo y fecha; la lista de **supuestos** que tomó Claude solo, para que la persona pueda corregirlos; y la lista de **datos de afuera** pendientes.

Contradicciones: se muestran los dos textos y se decide con la persona; nunca se elige uno en silencio.
