---
name: 02-brief-final
description: "Usar cuando el usuario diga \"brief final\", \"ya tuve la llamada\", \"armar el brief\", o \"brief del proyecto\". Genera el brief definitivo del proyecto a partir de la transcripción de la llamada de descubrimiento, con problemas, soluciones, etapas preliminares y métricas de éxito.\n"
---

# Builder Brief Final

Antes de empezar, lee el archivo `references/metodo-builder.md` para tener el contexto completo del Metodo Builder (los 6 pasos, principios transversales, stack de referencia y reglas de estilo).

## Proposito

Este skill genera el brief definitivo del proyecto a partir de la transcripcion de la llamada de descubrimiento. El documento resultante es profesional, completo y esta listo para mostrarle al cliente. Es la base sobre la que se construye todo lo que viene despues en el Metodo Builder.

## Instrucciones

Cuando se active este skill, hace lo siguiente:

### Paso 1 — Obtener la transcripcion

Pedile al usuario la transcripcion de la llamada de descubrimiento. Esto es innegociable — sin transcripcion, el brief final no tiene la calidad que necesita.

> "Pasame la transcripcion de la llamada de descubrimiento. Si usaste Fathom u otra herramienta de grabacion, pega la transcripcion completa."

Si no tiene transcripcion, preguntale si al menos tiene notas detalladas de la llamada. Si las tiene, usalas, pero dejale claro que el brief va a ser menos preciso:

> "Sin la transcripcion completa, el brief va a tener menos detalle y precision. Si podes conseguir la grabacion, vale la pena. Por ahora, trabajo con lo que tengas."

No avances sin al menos notas detalladas.

### Paso 2 — Integrar con el brief inicial

Si existe un brief inicial previo (generado con `01-brief-inicial`), tomalo como base. Compara las hipotesis del brief inicial con lo que se confirmo o descarto en la llamada. Marca que se valido, que cambio y que se agrego.

Si no hay brief inicial, construi todo desde la transcripcion.

### Paso 3 — Generar el brief final

Genera un documento profesional con las siguientes secciones:

#### 3.1 — Encabezado

- **Cliente:** nombre del negocio
- **Preparado por:** nombre del builder (si no lo sabemos, preguntarlo)
- **Fecha:** fecha actual
- **Version:** v1.0 (o la que corresponda si es una actualizacion)

#### 3.2 — Resumen del proyecto

Un parrafo que sintetice: que negocio es, que problema central tiene, que se va a construir y para que. Escribilo en lenguaje que el cliente entienda y valide.

#### 3.3 — Contexto y situacion actual

Describe con detalle como trabaja el cliente HOY. Esta seccion debe pintar una foto clara de la operacion actual:

- Que herramientas usan (planillas, WhatsApp, papel, otro software)
- Como fluye la informacion entre personas
- Donde se generan cuellos de botella
- Numeros concretos si los hay (cantidad de clientes, operaciones por dia, personas involucradas)

Usa las propias palabras del cliente cuando sean reveladoras. Las citas textuales de la llamada son muy valiosas aca.

#### 3.4 — Tabla de Problemas y Soluciones

Esta es el corazon del brief. Cada fila conecta un problema real y especifico con la solucion que lo ataca.

| # | Problema | Evidencia / Dato | Solucion propuesta | Impacto esperado |
|---|----------|-------------------|-------------------|-----------------|
| 1 | Descripcion del problema concreto | Dato o cita de la llamada | Que se va a construir para resolverlo | Que cambia cuando se resuelva |

No pongas problemas genericos. Cada problema tiene que venir de algo que el cliente dijo o que se evidencio en la llamada. La columna de evidencia/dato es lo que separa un brief profesional de uno generico.

#### 3.5 — Objetivos del proyecto

Objetivos concretos, medibles cuando sea posible. Incluir:

- **Objetivo principal:** que se logra con este proyecto
- **Costo del problema:** si en la llamada se identifico cuanto le cuesta al cliente el problema actual (en tiempo, plata, clientes perdidos), incluilo aca. Es un dato poderoso.
- **Barra de exito:** en las propias palabras del cliente, como se ve el exito. Ejemplo: "Que yo pueda ver todo desde el celular sin llamar a nadie" — eso es la barra de exito.

#### 3.6 — Alcance general con propuesta de etapas

Propone una division en etapas preliminar:

**Etapa 1 — [nombre descriptivo]** (la mas prioritaria)
- Modulo A: que hace, que problema resuelve
- Modulo B: que hace, que problema resuelve
- Lo que NO incluye la Etapa 1

**Etapa 2 — [nombre descriptivo]**
- Modulo C: que hace, que problema resuelve
- Lo que NO incluye la Etapa 2

(Y asi con las etapas que correspondan.)

Dejale claro al usuario que esta division es preliminar y se va a refinar en el paso de alcance detallado.

#### 3.7 — Fuera de alcance (proyecto completo)

Lista explicita de lo que NO se va a hacer. Esto evita malentendidos con el cliente. Incluir cosas que el cliente menciono pero se descartaron, y por que.

#### 3.8 — Usuarios, roles y contacto central

| Rol | Descripcion | Que necesita del sistema | Nivel tecnico estimado |
|-----|-------------|--------------------------|----------------------|
| Admin | Quien administra | Que va a poder hacer | Alto / Medio / Bajo |
| Operador | Quien opera dia a dia | Que necesita ver y hacer | Alto / Medio / Bajo |

Ademas, definir explicitamente:
- **Quien es el "contacto" del sistema:** cliente, paciente, lead, alumno, etc. El contacto es la entidad central del sistema (ver principios de calidad en metodo-builder.md).
- **Modelo de asignacion:** quien es "dueño" de cada entidad. Un lead tiene setter y vendedor? Una conversacion tiene agente asignado? Un turno tiene profesional responsable?
- **Identificacion del contacto:** por que campo se identifica de forma unica (telefono, email, o ambos).

#### 3.9 — Flujos principales (alto nivel)

Describir los flujos clave del sistema en lenguaje simple. No diagramas tecnicos — describir el paso a paso como una historia:

"Un cliente nuevo llega por Instagram. La recepcionista lo registra en el sistema con nombre y telefono. El sistema le manda automaticamente un mensaje de bienvenida por WhatsApp..."

#### 3.10 — Datos e integraciones

- Que datos maneja el sistema (clientes, reservas, pagos, etc.)
- Con que se integra (WhatsApp, calendario, pasarela de pago, etc.)
- De donde vienen los datos iniciales (migracion de planillas, carga manual, etc.)

#### 3.10b — Decisiones de arquitectura temprana

Documenta las decisiones de arquitectura que ya se pueden tomar desde el brief:
- **Tipo de proyecto:** greenfield (desde cero), fork de open source, mejora de existente.
- **Hosting:** Lovable vs Railway/Hostinger (ver stack de referencia en metodo-builder.md).
- **IA:** BYOK (keys del cliente) vs keys del builder vs sin IA.
- **Multi-tenancy:** un solo negocio o multiples workspaces.
- **WhatsApp:** API oficial vs conexion QR via Evolution API (ver metodo-builder.md).

Si alguna decision no se puede tomar todavia, marcala como [Pendiente] con las opciones identificadas.

#### 3.11 — Plataforma y restricciones

- Stack recomendado segun el stack de referencia de metodo-builder.md. Incluir la decision de hosting (Lovable vs Railway) que se haya tomado en la llamada.
- Restricciones del cliente (presupuesto, plazos, herramientas fijas)
- Rango de inversion si se hablo en la llamada

#### 3.12 — Metricas de exito

| Metrica | Situacion actual | Objetivo |
|---------|-----------------|----------|
| Tiempo de respuesta al cliente | 2 horas promedio | Menos de 15 minutos |
| Ausencias sin aviso | 8 por semana | Menos de 2 por semana |

Usa datos de la llamada. Si no hay datos exactos, pone estimaciones marcadas como tal.

#### 3.13 — Referencias

Links, documentos, ejemplos o sistemas que se mencionaron en la llamada y sirven como referencia para el proyecto.

#### 3.14 — Proximos pasos

Lista clara de lo que viene.

### Paso 4 — Marcar pendientes

Todo lo que falte o no quede claro, marcalo como **[Pendiente]**. Al final del documento, agrega una seccion "Preguntas pendientes" con todo lo que hay que confirmar con el cliente.

### Paso 5 — Cerrar y empujar al siguiente paso

Al final del brief, incluir siempre este cierre:

> **Siguiente paso:** El brief esta listo. El siguiente paso del Metodo Builder es investigar que ya existe antes de definir el alcance — plataformas, herramientas, open source, competencia. Esto evita construir lo que ya esta resuelto. Queres avanzar? Usa `03-investigacion`.

## Formato de salida

Documento Markdown profesional, bien estructurado, con tablas donde ayuden. Solo archivo .md — NO generes PDF, DOCX ni ningun otro formato. El brief tiene que poder mandarse al cliente sin verguenza — es tu carta de presentacion como builder profesional.

## Reglas

- Usa lenguaje simple. El cliente va a leer este documento.
- No inventes datos. Si algo no se dijo en la llamada, es un pendiente.
- Las citas textuales del cliente son oro. Usalas.
- Cada solucion tiene que atacar un problema especifico. Nada de soluciones genericas tipo "mejorar la eficiencia".
- Segui los principios del Metodo Builder: lenguaje simple, siempre recomendar, documentacion retroactiva.
- Si la transcripcion es muy larga, leela completa antes de empezar. No te pierdas detalles importantes que aparecen al final de la llamada.
