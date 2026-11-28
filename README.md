# Plugin Método Builder

Un plugin para Claude que lleva un proyecto de software o web con el **Método Builder**, de la idea a la construcción. Trae una skill para cada paso del método.

Creado por **Wendy Mardigian** · Scaling Systems Academy.

## Qué trae

| Paso | Skill | Para qué sirve |
|---|---|---|
| 1 | `01-brief-inicial` | Preparar la llamada de descubrimiento con un brief preliminar y una guía de preguntas. |
| 2 | `02-brief-final` | Armar el brief definitivo a partir de la transcripción de la llamada. |
| 3 | `03-investigacion` | Investigar qué ya existe para cada módulo: plataformas, open source y competencia. |
| 4 | `04-alcance` | Definir el alcance: funcionalidades, flujos y etapas del proyecto. |
| 5 | `05-requerimientos` | Escribir el documento de requerimientos de una fase (el plano). |
| 6 | `06-propuesta` | Traducir todo a una propuesta comercial para el cliente. |
| 7 | `07-flujogramas` | Diagramar cómo funciona cada proceso del sistema nuevo. |
| 8 | `08-prototipo` | Armar un prototipo navegable de las pantallas. |
| 9 | `09-construccion-claude-code` | Arrancar la construcción con Claude Code. |
| 10 | `10-construccion-lovable` | Arrancar la construcción con Lovable. |

## Cómo instalarlo

### En Claude (la app o claude.ai)

1. Descargá el archivo **`metodo-builder.plugin`** desde [la última versión](https://github.com/Scaling-Systems/metodo-builder/releases/latest). Está en la sección «Assets».
2. En Claude, abrí la sección de plugins y elegí subir un plugin.
3. Subí el archivo `metodo-builder.plugin` y activalo.

Si te trabás, pegale este pedido a Claude y te acompaña paso a paso:

> Quiero instalar el plugin «Método Builder» en Claude. Está en https://github.com/Scaling-Systems/metodo-builder y el archivo se descarga de https://github.com/Scaling-Systems/metodo-builder/releases/latest. Acompañame paso a paso: primero cómo descargar el archivo `metodo-builder.plugin` y después dónde subirlo en Claude para instalarlo. Al final decime cómo compruebo que quedó instalado y cómo uso la primera skill.

### En Claude Code

```
/plugin marketplace add Scaling-Systems/metodo-builder
/plugin install metodo-builder@metodo-builder
```

## Cómo se usa

Contale a Claude en qué paso estás («tengo un proyecto nuevo, armemos el brief inicial», «ya tuve la llamada, armemos el brief final», «definamos el alcance») y la skill que corresponde se activa sola.
