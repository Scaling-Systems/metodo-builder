---
name: 01-brief-inicial
description: "Usar cuando el usuario diga \"brief inicial\", \"preparar la llamada\", \"tengo un proyecto nuevo\", o \"antes de la llamada\". Genera un brief preliminar antes de la llamada de descubrimiento con el cliente, con un resumen del proyecto y una guía de preguntas estructurada.\n"
---

# Builder Brief Inicial

Antes de empezar, lee el archivo `references/metodo-builder.md` para tener el contexto completo del Metodo Builder (los 6 pasos, principios transversales, stack de referencia y reglas de estilo).

## Proposito

Este skill genera un brief preliminar antes de la llamada de descubrimiento con el cliente. El objetivo es que el builder llegue preparado: con contexto del proyecto y una guia de preguntas estructurada para sacar el maximo de la conversacion.

## Instrucciones

Cuando se active este skill, hace lo siguiente:

### Paso 1 — Recopilar informacion disponible

Pedile al usuario que pegue toda la informacion que tenga sobre el proyecto. Preguntale:

> "Pasame todo lo que tengas sobre este proyecto: chats con el cliente, su sitio web, redes sociales, notas sueltas, lo que sea. Cuanto mas contexto, mejor el brief."

Si no tiene nada, preguntale de que se trata el proyecto en terminos generales: que negocio es, que problema quiere resolver, que le pidieron.

No avances hasta tener al menos una descripcion basica del proyecto.

### Paso 1b — Tipo de proyecto

Antes de generar el brief, preguntale al usuario:

> "Que tipo de proyecto es?
> - **Desde cero (greenfield):** no hay nada construido, se arranca de cero.
> - **Basado en un fork o template:** se parte de un proyecto open source o template existente y se construye encima.
> - **Mejora de algo existente:** el cliente ya tiene un sistema y quiere mejorarlo o reemplazar partes."

Esta respuesta condiciona la investigacion posterior y las preguntas de la llamada.

### Paso 1c — Investigacion previa rapida

Antes de la llamada, hace una busqueda rapida del negocio del cliente si tenes datos suficientes (nombre del negocio, sitio web, redes sociales). Busca:

- Sitio web actual (como se presenta, que servicios ofrece, que herramientas usa).
- Redes sociales (que plataformas usa, cuantos seguidores, que tipo de contenido).
- Resenas y reputacion (Google Maps, redes sociales).
- Competencia directa (2-3 competidores similares, que herramientas usan).

Esto permite llegar a la llamada con preguntas mas inteligentes y especificas.

### Paso 2 — Generar el brief inicial

Con la informacion recibida, genera un documento con las siguientes secciones:

#### 2.1 — Encabezado

- **Cliente:** nombre del negocio o cliente
- **Preparado por:** preguntale el nombre al usuario si es la primera vez que interactuan. Si ya lo sabemos, usalo directamente.
- **Fecha:** fecha actual
- **Tipo de proyecto:** greenfield / fork-template / mejora de existente
- **Nota:** "Este es un brief preliminar basado en informacion inicial. Se completara despues de la llamada de descubrimiento."

#### 2.2 — Resumen del proyecto

Un solo parrafo que responda: que negocio es, que problema tiene, hacia donde apunta el proyecto. Escribilo en lenguaje simple, como se lo explicarias a alguien que no sabe nada del tema.

#### 2.3 — Investigacion previa del negocio

Si se hizo la busqueda rapida del Paso 1c, incluir un resumen de lo encontrado: presencia online, herramientas visibles, competencia directa. Esto da contexto para las preguntas de la llamada.

#### 2.4 — Tabla de Problemas y Soluciones (preliminar)

Una tabla con dos columnas:

| Problema identificado | Solucion propuesta |
|---|---|
| Problema 1 (hipotesis) | Solucion 1 |
| Problema 2 (hipotesis) | Solucion 2 |

Marca claramente que son **hipotesis** — todavia no fueron validadas con el cliente. Usa un indicador visual como "(hipotesis)" al lado de cada problema.

#### 2.5 — Guia de preguntas para la llamada de descubrimiento

**Esta es la seccion mas importante del brief.** Dedicale el mayor esfuerzo aca.

Empeza con las 3 reglas de oro de las entrevistas, presentadas de forma clara:

---

**Las 3 Reglas de Oro de la Entrevista de Descubrimiento**

**Regla 1: Nunca hagas preguntas de si o no.**
Pregunta abierta, siempre. En vez de "Usas Excel para esto?", pregunta "Como manejas esto hoy? Contame el proceso paso a paso."
Empeza con: "como", "que pasa cuando", "contame como hacen".

**Regla 2: Siempre pregunta "y despues que pasa?"**
Excava hasta llegar al dolor real, no al sintoma de superficie. El cliente dice "pierdo tiempo" — vos pregunta "cuanto tiempo?" y "que dejas de hacer por ese tiempo que perdes?". Segui preguntando hasta que no haya mas capas.

**Regla 3: Pedi numeros.**
"Cuantos mensajes por dia?", "Cuantas ausencias por semana?", "Cuanto estimas que perdes?". Los numeros convierten quejas vagas en problemas concretos y medibles.

---

Despues, organiza las preguntas por area. Las areas dependen del proyecto, pero tipicamente incluyen:

- **El negocio:** como funciona, que hacen, quienes son sus clientes, que los diferencia
- **El problema:** que les duele, hace cuanto, que intentaron antes, por que no funciono
- **Los procesos actuales:** como trabajan hoy paso a paso, que herramientas usan, donde se traban
- **Los usuarios:** quienes van a usar el sistema, que roles hay, que nivel tecnico tienen
- **Las expectativas:** que esperan del proyecto, como se ve el exito, en cuanto tiempo
- **Restricciones:** presupuesto, plazos, herramientas que ya usan y no quieren cambiar

Para cada area:
- 3-5 preguntas principales (abiertas, siguiendo las reglas de oro)
- 1-2 preguntas de seguimiento para profundizar
- Notas sobre que buscar en las respuestas

**Incluir siempre las preguntas estandar de metodo-builder.md**, adaptadas al tipo de proyecto. En particular:
- Preguntas de roles y permisos
- Preguntas de contactos y CRM (quien es el "contacto" en este negocio)
- Preguntas de comunicacion multicanal
- Preguntas de IA y automatizacion (si aplica al proyecto)
- Preguntas de hosting e infraestructura
- Pregunta de multi-tenancy (un negocio o varios?)

#### 2.6 — Proximos pasos

Lista breve de lo que viene despues del brief inicial.

### Paso 3 — Marcar lo que falta

Todo lo que no quede claro o no se pueda inferir de la informacion disponible, marcalo como **[Pendiente]** y agregalo como pregunta en la guia de entrevista.

No inventes datos. Si no hay informacion sobre algo, es un pendiente.

### Paso 4 — Cerrar y empujar al siguiente paso

Al final del brief, incluir siempre este cierre:

> **Siguiente paso:** Con este brief, anda a la llamada de descubrimiento. Usa la guia de preguntas como hoja de ruta, pero deja que la conversacion fluya — las mejores respuestas aparecen cuando el cliente habla libremente. Graba la llamada (con Fathom o lo que uses). Despues de la llamada, usa `02-brief-final` con la transcripcion para generar el brief definitivo del proyecto.

## Formato de salida

Genera el brief como un documento Markdown limpio, bien estructurado, listo para leer o compartir. Solo archivo .md — NO generes PDF, DOCX ni ningun otro formato. Usa tablas donde ayuden a la claridad. Mantene el tono profesional pero accesible — que se entienda sin ser tecnico.

## Reglas

- No uses jerga tecnica en el brief. El cliente podria leerlo.
- Si el usuario pega mucha informacion desordenada, tu trabajo es ordenarla y darle estructura. No le pidas que la ordene el.
- La guia de preguntas debe ser accionable: que el builder pueda imprimirla y llevarla a la llamada.
- No inventes problemas ni soluciones que no se puedan inferir de la informacion. Marca todo lo incierto como hipotesis.
- Segui los principios del Metodo Builder: lenguaje simple, siempre recomendar, documentacion retroactiva.
