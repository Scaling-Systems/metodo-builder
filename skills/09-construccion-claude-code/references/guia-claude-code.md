# Guia de Claude Code para Builders

> Esta referencia complementa el skill 09-construccion-claude-code. Contiene los conceptos clave de Claude Code que el builder necesita entender.

---

## Que es Claude Code

Claude Code es una herramienta de Claude que puede construir software: escribe codigo, crea archivos, instala lo que necesita, corre tests, y maneja git (el sistema de versionado). Usa el mismo modelo de IA que Cowork, pero tiene acceso directo al codigo del proyecto.

Se puede usar desde la app de Claude Desktop, desde la web (claude.ai), desde VS Code, o desde la terminal.

## Conceptos clave

### Ventana de contexto (la memoria de la sesion)

Claude Code tiene un espacio limitado de memoria por sesion. Cada mensaje que le mandas y cada respuesta que te da ocupa espacio. Cuando se llena, empieza a perder precision.

Por eso:
- Se trabaja **bloque por bloque** dentro de cada fase, no la fase completa de una.
- Se usa `/clear` entre bloques para liberar memoria.
- Para que Claude construya **sin que estes encima** (modo autonomo), se le da una lista de tareas con "pasa / no pasa", un archivo de progreso y un tope de pasos y de gasto. Ver `modo-autonomo.md`.
- El primer prompt del primer bloque es largo (incluye el documento de requerimientos completo). Los bloques siguientes son mas cortos si seguis en la misma sesion.
- Un bloque = 1 dia de trabajo = 1 sesion de Claude Code.

### Bloques de ejecucion

Un **bloque** es un conjunto de funcionalidades relacionadas que se construyen juntas en una sesion. Las funcionalidades de un bloque comparten contexto (mismas tablas, mismas pantallas) y por eso tiene sentido construirlas juntas.

Ejemplo de una fase con 3 bloques:
- Bloque 1 (dia 1): Auth + roles + config → comparten tablas users, roles, workspaces.
- Bloque 2 (dia 2): CRM contactos + tags → comparten tablas contacts, tags, segments.
- Bloque 3 (dia 3): Setup integraciones → APIs externas, webhooks, keys.
- Dia 4-5: Testing de la fase + correcciones.

El documento de requerimientos (generado con `/05-requerimientos`) ya viene organizado por bloques.

### CLAUDE.md y reglas por carpeta (las reglas persistentes)

CLAUDE.md es un archivo que Claude Code lee automaticamente al abrir una sesion (no hace falta adjuntarlo). Ahi van las reglas del proyecto que no cambian entre sesiones: como queres que te hable, comandos, reglas de negocio y seguridad. Se crea una vez y aplica siempre.

Tiene que ser **corto (menos de 200 lineas)**: cada linea le gasta atencion a Claude en cada tarea. Lo que solo importa en una parte del proyecto va en archivos `.claude/rules/<tema>.md` que se cargan solos cuando Claude toca esa parte. Lo que Claude puede ver leyendo el codigo (carpetas, dependencias) no se escribe.

A diferencia de los mensajes de chat, CLAUDE.md NO se borra cuando usas `/clear`. Siempre esta ahi.

### El ciclo de 4 pasos (dentro de cada bloque)

Claude Code trabaja mejor cuando sigue este ciclo en cada bloque:

1. **Explorar**: lee el proyecto, entiende que hay (en el primer bloque lee el doc de requerimientos; en los siguientes explora lo ya construido).
2. **Planificar**: propone un plan de lo que va a hacer en este bloque.
3. **Implementar**: escribe el codigo.
4. **Verificar**: prueba que funciona.

El prompt de cada bloque le pide que haga los pasos 1 y 2 antes de tocar nada. Esto evita que arranque a construir sin entender el contexto.

### /clear (limpiar la sesion)

El comando `/clear` borra el historial de la sesion actual pero NO borra el CLAUDE.md ni los archivos del proyecto. Es como "empezar una conversacion nueva" sin cerrar el proyecto.

Usalo:
- Despues de terminar cada bloque de ejecucion (antes de arrancar el siguiente).
- Cuando Claude Code empieza a dar respuestas raras o repetir cosas.
- Entre fases de construccion (obligatorio).

## Prompting en Claude Code

### Lo que SI funciona

- **Ser especifico**: "Crea la pantalla de login con email y password, boton de Ingresar, y link a Olvide mi contrasena" es mejor que "hace el login".
- **Un tema a la vez**: terminar una cosa, verificar, y despues pedir la siguiente.
- **Dar contexto completo de entrada**: el documento de requerimientos va entero en el primer prompt.
- **Pedir plan antes de ejecucion**: "primero dame un plan, despues construi".
- **Describir el problema, no la solucion tecnica**: "cuando el usuario cierra sesion, que vuelva a la pantalla de login" es mejor que "redirigi a /auth/login despues del signOut".

### Lo que NO funciona

- **Prompts vagos**: "hace que se vea lindo" no le dice nada concreto.
- **Muchas cosas juntas**: "hace el login, el dashboard, las notificaciones y el chat" llena la memoria rapido.
- **No dar el documento de requerimientos**: sin el plano, Claude Code improvisa y inventa cosas que nadie pidio.
- **Dar instrucciones tecnicas incorrectas**: si no sos tecnico, no intentes decirle COMO programar. Decile QUE tiene que hacer y dejalo que decida el como.

## Errores comunes y como resolverlos

### "Claude Code me habla muy tecnico"
Decile en el chat: "explicame en lenguaje simple, no soy tecnico/a". Si configuraste CLAUDE.md con la seccion de comunicacion, deberia hablar simple por defecto.

### "Se trabo y no avanza"
Abri una sesion nueva. La memoria se lleno. Pega el documento de requerimientos de nuevo y decile donde habias quedado: "ya esta construido X e Y, ahora necesito Z".

### "Construyo algo que no le pedi"
Esto pasa cuando no le diste el documento de requerimientos completo, o cuando le pediste demasiadas cosas juntas. Volve a empezar con un prompt claro y especifico.

### "El proyecto no corre / hay errores"
Decile exactamente que paso: "cuando hago clic en Guardar, aparece este error: [pegar error]". No intentes diagnosticar vos: dale el error y dejalo que lo resuelva.

### "Quiero cambiar algo que ya construyo"
Decile: "en la pantalla de [nombre], cambia [que cosa] por [que queres]". Se especifico. "Cambia el color del boton Guardar a azul" es mejor que "cambia el estilo".
