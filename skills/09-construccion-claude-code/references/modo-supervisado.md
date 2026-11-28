# Modo supervisado

> Este archivo lo lee el skill `09-construccion-claude-code` cuando se trabaja en modo supervisado: la persona aprueba el plan de cada bloque, prueba y avanza bloque por bloque. Es el camino para cuando **no** se cumplen las condiciones del modo autónomo (ver `modo-autonomo.md`, sección 1) o la persona lo prefiere.
>
> Voces: los bloques entre comillas (`>`) dirigidos al usuario son lenguaje simple; los prompts dentro de ``` son los que Claude Code recibe. Con el protocolo de trabajo instalado (ver `claude-md-plantilla.md`), Claude Code ya arranca en modo plan y presenta el plan en dos partes: los prompts de abajo no tienen que repetirlo.

### 4. Guia paso a paso para abrir Claude Code

Guiar al usuario fisicamente:

> "Ahora vamos a abrir Claude Code y empezar. Segui estos pasos:
>
> **Desde la app de Claude Desktop:**
> 1. Abri la app de Claude en tu computadora.
> 2. Abajo a la izquierda vas a ver un selector que dice 'Cowork' o 'Claude Code'. Hace clic ahi y selecciona **Claude Code**.
> 3. Te va a pedir que selecciones una carpeta. Busca y selecciona la carpeta del proyecto que creaste en el paso anterior.
> 4. Se va a abrir una ventana de chat parecida a Cowork pero con herramientas de desarrollo.
> 5. Ahi es donde vas a pegar los prompts y adjuntar los archivos.
>
> **Desde la web (claude.ai):**
> 1. Anda a claude.ai
> 2. En el menu de la izquierda, busca la opcion de Claude Code.
> 3. Crea un nuevo proyecto y conecta tu repositorio de GitHub.
>
> **Desde VS Code (si lo usas):**
> 1. Abri VS Code con la carpeta del proyecto.
> 2. Instala la extension de Claude Code desde el marketplace de extensiones.
> 3. Abri el panel de Claude Code desde la barra lateral."



### 5. Armar los prompts para los bloques de la fase

> "Ahora vamos a armar los prompts para cada bloque de la fase. Los prompts se organizan en un archivo que te voy a generar, asi los tenes guardados y los podes usar uno por uno."

Identificar los bloques de la fase a partir del documento de requerimientos (seccion "Mapa de bloques"). Generar los prompts para cada bloque.

**IMPORTANTE:** La estructura de prompts del Bloque 1 depende de si el proyecto es un fork o greenfield:

- **Proyecto fork (parte de un repo existente):** El Bloque 1 usa **dos prompts separados en la misma sesion**. El primero para setup y exploracion, el segundo para planificar e implementar.
- **Proyecto greenfield (desde cero):** El Bloque 1 usa **un solo prompt** que incluye todo.

#### 5a. Prompts para el Bloque 1 — Proyecto FORK (dos prompts separados)

Cuando el proyecto parte de un fork o repositorio existente, el Bloque 1 se divide en dos prompts. Esto es porque Claude Code necesita primero conocer el proyecto existente (explorar el codigo, entender la arquitectura, conectar la base de datos y correr las migraciones previas) antes de poder planificar las funcionalidades nuevas.

Los dos prompts van en la **misma sesion** de Claude Code (no hacer `/clear` entre ellos).

**PROMPT 1: Setup y exploracion del proyecto fork**

Este prompt se envia solo (el `CLAUDE.md` del proyecto Claude Code lo carga automaticamente; no se adjunta).

```
Este es un proyecto basado en un fork de [nombre del fork] ([framework principal]). El fork ya esta clonado en esta carpeta.

El CLAUDE.md del proyecto ya esta cargado en tu contexto: respeta sus reglas (y las de `.claude/rules/`).

Necesito que hagas estas cosas en orden:

### 1. Explorar el proyecto

Explora el codigo existente del fork completo. Necesito que entiendas:
- La estructura de carpetas (que hay en app/, lib/, components/, etc.)
- Como funciona la autenticacion ([descripcion breve del auth del fork])
- Como estan implementados los webhooks (que rutas existen en app/api/)
- [listar otros modulos principales del fork que hay que explorar, ej: inbox, CRM, flow builder]
- Que migraciones SQL existen (carpeta de migraciones) y que tablas crean

Cuando termines de explorar, dame un resumen de lo que encontraste — estructura, patterns principales, y cualquier cosa que te llame la atencion.

### 2. Crear el archivo .env

El proyecto tiene un `.env.example`. Ayudame a crear el `.env`:
- Mostrame que variables necesito completar
- Yo te voy a dar los valores de [servicio principal, ej: Supabase] (URL, keys, etc.)
- Para las demas variables, decime cuales son obligatorias para arrancar y cuales se pueden dejar vacias por ahora

### 3. Setup de base de datos

[Nombre del fork] trae [N] migraciones SQL ([rango]) que crean [N] tablas. Necesito que:
- Las corras todas en orden contra la base de datos de [servicio de DB, ej: Supabase]
- Verifiques que las [N] tablas se crearon correctamente
- Me digas si hubo algun error o warning

No construyas nada nuevo todavia — solo setup y exploracion. En el siguiente prompt vamos a planificar las funcionalidades nuevas.
```

**PROMPT 2: Plan de implementacion del Bloque 1**

Este prompt se envia en la MISMA sesion de Claude Code (sin hacer `/clear`), adjuntando el archivo del documento de requerimientos de la fase.

```
Ahora vamos a planificar la construccion. Te adjunto el documento de requerimientos completo de la Fase [N].

Estamos en la Fase [N] de la Etapa [N]: [nombre de la fase].
Vamos a trabajar el Bloque 1 de [total]: [nombre del bloque].

Lee el documento de requerimientos entero — necesitas el contexto general (modelo de datos, arquitectura, seguridad). Pero para ESTE BLOQUE solo vas a construir las funcionalidades [rango, ej: F1 a F6]:

- **F1: [nombre]** — [descripcion de una linea].
- **F2: [nombre]** — [descripcion de una linea].
- [listar todas las funcionalidades del bloque]

Haceme un plan de implementacion para este bloque:
1. Que vas a construir, en que orden, y por que ese orden.
2. Que migraciones SQL nuevas vas a crear (numeradas desde [siguiente numero] en adelante).
3. Que archivos nuevos vas a crear y que archivos existentes vas a modificar.
4. Que variables de entorno nuevas se necesitan.

**Espera mi confirmacion antes de escribir codigo.** No arranques a construir hasta que yo te diga "dale".

Reglas de calidad:
- Migraciones SQL numeradas secuencialmente, idempotentes (IF NOT EXISTS, checks previos).
- Secrets y API keys NUNCA hardcodeados — siempre variables de entorno o Supabase Vault.
- Mantene actualizado el .env.example con cada variable nueva.
- RLS habilitado en todas las tablas nuevas, con politicas por workspace_id.
- Validacion en servidor, no solo en cliente.
- Segui los patterns existentes del fork — no reinventes lo que ya funciona.
- Commits despues de cada funcionalidad completa: `tipo: descripcion breve`.
```

#### 5a-alt. Prompt para el Bloque 1 — Proyecto GREENFIELD (un solo prompt)

Cuando el proyecto se construye desde cero, el Bloque 1 usa un solo prompt porque no hay codigo previo que explorar. Se adjunta el archivo del documento de requerimientos.

```
Voy a construir [nombre del proyecto]: [descripcion de una linea].

Esta es la Fase [N] de la Etapa [N]: [nombre de la fase].
Estamos en el Bloque 1 de [total]: [nombre del bloque].

Te adjunto el documento de requerimientos completo de esta fase. Vos vas a construir las funcionalidades del Bloque 1:

- **F1: [nombre]** — [descripcion de una linea].
- **F2: [nombre]** — [descripcion de una linea].
- [listar todas las funcionalidades del bloque]

Instrucciones:
1. Lee todo el documento de requerimientos completo (necesitas el contexto general).
2. Enfocate en las funcionalidades del Bloque 1.
3. Haceme un plan de implementacion para ESTE BLOQUE: que vas a construir, en que orden, y por que.
4. Espera mi confirmacion antes de empezar a escribir codigo.
5. Cuando termines el bloque, haceme un resumen de lo que construiste.

Reglas de calidad para el codigo:
- Cada cambio de base de datos va en una migracion SQL separada, numerada secuencialmente, idempotente (IF NOT EXISTS, checks previos).
- Secrets y API keys NUNCA hardcodeados — siempre variables de entorno o Supabase Vault.
- Mantene actualizado el .env.example con cada variable nueva que agregues (con comentario de que es y donde obtenerla).
- El sistema tiene que funcionar con la base de datos vacia (empty states en todas las pantallas).
```

#### 5b. Prompts para bloques posteriores (Bloque 2 en adelante)

Los bloques posteriores al primero son mas cortos porque Claude Code ya conoce el proyecto. Hay dos variantes segun si se sigue en la misma sesion o se abrio una nueva.

**Si se sigue en la misma sesion (no se hizo `/clear`):**

```
Ya terminamos el Bloque [N-1]. Ahora vamos con el Bloque [N] de la Fase [N]: [nombre del bloque].

Las funcionalidades de este bloque son:
[listar funcionalidades del bloque con sus criterios de aceptacion]

El documento de requerimientos completo de la fase ya lo leiste en el prompt anterior. Si necesitas refrescarlo, pedimelo.

Antes de escribir codigo:
1. Explora lo que ya esta construido para entender como integrarte.
2. Haceme un plan de implementacion para este bloque.
3. Espera mi confirmacion antes de empezar.
```

**Si es una sesion nueva (se hizo `/clear` entre bloques):**

En este caso, adjuntar el documento de requerimientos otra vez como archivo.

```
Estoy trabajando en [nombre del proyecto]. Ya estan construidos los bloques anteriores de esta fase.

Ahora vamos con el Bloque [N] de la Fase [N], Etapa [N]: [nombre del bloque].

Te adjunto el documento de requerimientos de la fase. Enfocate en el Bloque [N], funcionalidades [rango]:

- **F[X]: [nombre]** — [descripcion de una linea].
- **F[X+1]: [nombre]** — [descripcion de una linea].
- [listar todas las funcionalidades del bloque]

Antes de escribir codigo:
1. Lee el documento de requerimientos y enfocate en las funcionalidades del Bloque [N].
2. Explora el proyecto actual para entender que ya esta construido y como esta organizado.
3. Haceme un plan de implementacion que se integre con lo que ya existe.
4. Espera mi confirmacion antes de empezar.

Recordatorio: migraciones SQL idempotentes y numeradas, secrets en env vars o Vault (nunca hardcodeados), .env.example actualizado, empty states en pantallas nuevas.
```

#### 5c. Generar el archivo de prompts

En lugar de solo mostrar los prompts en el chat, genera un archivo Markdown con TODOS los prompts del bloque organizados. El archivo se llama `Prompt_Bloque[N]_Fase[N].md` (por ejemplo: `Prompt_Bloque1_Fase1.md`).

El archivo tiene esta estructura:

```markdown
# Prompts para Claude Code — Bloque [N] de Fase [N]

Este archivo tiene **[N] prompts**. Se usan en orden, en la misma sesion de Claude Code.

---

## PROMPT 1: [titulo descriptivo]

> [instrucciones de que adjuntar, si hace falta, ej: "Adjunta el archivo de requerimientos de la fase junto con este prompt."]
> Copia todo lo que esta entre las lineas `---INICIO---` y `---FIN---`.

---INICIO---

[contenido del prompt]

---FIN---

---

## PROMPT 2: [titulo descriptivo]

> [instrucciones de que adjuntar, ej: "Adjunta el archivo de requerimientos de la fase junto con este prompt."]
> Copia todo lo que esta entre las lineas `---INICIO---` y `---FIN---`.

---INICIO---

[contenido del prompt]

---FIN---

---

## Despues de que termine el Bloque [N]

Cuando Claude Code termine de construir todo el Bloque [N]:
1. Proba todo lo que construyo ([listar que probar especificamente]).
2. Pedile que haga commit: `feat: Fase [N] - Bloque [N] completado ([nombre del bloque])`.
3. Usa `/clear` para limpiar la memoria.
4. Volve aca para el prompt del Bloque [N+1].
```

Genera un archivo por bloque. Entrega cada archivo al usuario.

#### 5d. Instrucciones para usar los prompts

> "Te genere un archivo con todos los prompts organizados para el Bloque [N]. Asi es como los vas a usar:
>
> 1. Abri el archivo de prompts que te di (ej: `Prompt_Bloque1_Fase1.md`).
> 2. Empeza por el PROMPT 1.
> 3. Si el prompt dice que adjuntes un archivo (como el documento de requerimientos), adjuntalo en el chat de Claude Code usando el boton de adjuntar archivos (el icono de clip o el de +).
> 4. Copia todo lo que esta entre `---INICIO---` y `---FIN---` y pegalo en el campo de texto.
> 5. Envialo.
> 6. Claude Code va a trabajar. Cuando termine, pasa al PROMPT 2 (si hay).
> 7. **Importante:** Si el bloque tiene dos prompts, los dos van en la MISMA sesion. No hagas `/clear` entre ellos.
> 8. Cuando Claude Code proponga un plan, **no le des OK todavia**. Lee el plan, fijate que tenga sentido, y recien ahi decile 'dale, arranca'."



### 6. Que hacer mientras Claude Code construye un bloque

> "Mientras Claude Code construye, tu trabajo es:
>
> 1. **Observar**: va a ir creando archivos y mostrandote que hace. No necesitas entender el codigo, pero podes leer los mensajes que te va dando.
> 2. **Probar**: cuando te diga que termino algo, abri el proyecto en el navegador y proba. Hace clic en todo, llena formularios, intenta romperlo.
> 3. **Reportar problemas**: si algo no funciona, decile exactamente que paso. 'Cuando hago clic en Guardar, aparece un error en rojo que dice [texto del error]' es perfecto.
> 4. **Pedir ajustes**: 'El boton de Guardar deberia estar a la derecha, no a la izquierda' es un buen pedido. Se especifico.
> 5. **Un pedido a la vez**: termina una cosa, verifica, y despues pedi la siguiente."

### 7. Ciclo de trabajo bloque por bloque

> "El ritmo de trabajo dentro de una fase es asi:
>
> **Dia 1 — Bloque 1:**
>
> *Para proyectos fork (que parten de un repo existente):*
> 1. Abrir Claude Code y seleccionar la carpeta del proyecto.
> 2. Pegar el Prompt 1 (setup y exploracion). El `CLAUDE.md` se carga solo.
> 3. Esperar que Claude Code explore el proyecto, ayudarlo con las credenciales para el `.env`, y verificar que las migraciones existentes corran bien.
> 4. Adjuntar el documento de requerimientos + pegar el Prompt 2 (plan de implementacion) en la MISMA sesion.
> 5. Revisar el plan, decir 'dale', y dejar que construya.
> 6. Probar lo construido — testing rapido, no exhaustivo.
> 7. Corregir bugs obvios.
> 8. Commit: `feat: Fase [N] - Bloque 1 completado: [nombre del bloque]`.
> 9. `/clear` para liberar memoria.
>
> *Para proyectos greenfield (desde cero):*
> 1. Abrir Claude Code y seleccionar la carpeta del proyecto.
> 2. Adjuntar el documento de requerimientos + pegar el unico prompt del Bloque 1.
> 3. Revisar el plan, decir 'dale', y dejar que construya.
> 4. Probar, corregir, commit, `/clear`.
>
> **Dia 2 — Bloque 2 (y siguientes):**
> 1. Pegar el prompt del Bloque 2 (mas corto, solo las funcionalidades del bloque). Si es sesion nueva, adjuntar el doc de requerimientos otra vez.
> 2. Claude Code explora lo que ya existe y construye integrandose.
> 3. Probar — especialmente que lo nuevo funcione CON lo del bloque anterior.
> 4. Commit: `feat: Fase [N] - Bloque 2 completado: [nombre del bloque]`.
> 5. `/clear`.
>
> **Repetir para cada bloque de la fase.**
>
> **Dia final — Testing de fase:**
> 1. Probar todos los flujos end-to-end de la fase completa.
> 2. Probar responsive (mobile + desktop).
> 3. Probar estados vacios, errores, edge cases.
> 4. Reportar y corregir bugs.
> 5. Commit final: `feat: Fase [N] completada — testing OK`.
> 6. Tag de version: `git tag -a v[X.0.0] -m "Fase [N] completada"`.
>
> **Para la siguiente fase:**
> Volve a correr `/09-construccion-claude-code` con el documento de requerimientos de la nueva fase."

### 8. Tips para trabajar con Claude Code

> **Tips para sacarle el maximo provecho:**
>
> - **Un bloque por sesion.** Cada bloque es una sesion de Claude Code. Asi la memoria se mantiene fresca y el codigo sale mas limpio.
> - **El Bloque 1 de un fork tiene dos prompts en la misma sesion.** Primero se explora y configura, despues se planifica y construye. No hacer `/clear` entre los dos prompts.
> - **Adjuntar archivos, no pegar contenido largo.** El documento de requerimientos se adjunta como archivo en el chat (el CLAUDE.md no hace falta: Claude Code lo carga solo). Es mas limpio y Claude Code los lee igual de bien.
> - **Commit despues de cada bloque.** Asi si algo sale mal en el bloque siguiente, podes volver atras sin perder lo anterior.
> - **Se especifico cuando algo falla.** 'El boton de guardar turno no guarda' es mucho mejor que 'no anda'. Si hay un error en pantalla, mandaselo.
> - **Usa `/clear` entre bloques.** Libera memoria y Claude Code vuelve a funcionar rapido. El CLAUDE.md no se borra.
> - **No le expliques como programar.** Tu trabajo es decirle QUE construir (eso ya lo hiciste con los requerimientos). El COMO es su trabajo.
> - **Si te habla muy tecnico**, recordale: 'explicame en simple'. Si configuraste bien el CLAUDE.md, deberia hablar simple por defecto.
> - **Si se traba o da vueltas**, abri una sesion nueva. A veces la memoria se llena y es mejor arrancar de cero con un prompt fresco.
> - **Guarda el archivo de prompts.** Tenerlo como archivo te permite volver a consultarlo y saber exactamente donde estas en el proceso.

### 9. Cierre y siguiente paso

> "Ya tenes todo listo para arrancar la construccion de la Fase [X] en Claude Code:
>
> - Carpeta del proyecto creada [si aplica]
> - CLAUDE.md configurado [si aplica]
> - Archivo de prompts del Bloque 1 generado
>
> El plan es: un bloque por dia, testing rapido despues de cada bloque, testing completo al final de la fase. Abri Claude Code, selecciona la carpeta del proyecto, y segui las instrucciones del archivo de prompts empezando por el Prompt 1."

