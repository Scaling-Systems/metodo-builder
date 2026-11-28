---
name: 10-construccion-lovable
description: "Usar cuando el usuario diga \"construir con Lovable\", \"prompts para Lovable\", \"empezar a construir en Lovable\", \"plan de prompts Lovable\", \"pasar a Lovable\", o \"arrancar la fase en Lovable\". Genera un plan de prompts optimizado para construir una fase del proyecto en Lovable, incluyendo la configuracion del Knowledge file y la secuencia de construccion paso a paso.\n"
---

# Builder — Construccion con Lovable

Antes de empezar, lee el archivo `references/metodo-builder.md` para tener el contexto completo del Metodo Builder (los 6 pasos, principios transversales, stack de referencia y reglas de estilo).

Tambien lee `references/guia-lovable.md` para entender como funciona Lovable, sus modos, y como optimizar prompts.

---

## Que hace este skill

Genera un plan de prompts optimizado y secuenciado para construir una fase del proyecto en Lovable. Cubre:

1. Verificar que los documentos estan listos.
2. Configurar el Knowledge file del proyecto en Lovable (una sola vez).
3. Generar el plan de prompts en el orden correcto, optimizado para no desperdiciar creditos.
4. Indicar cuando usar modo Plan y cuando usar modo Build.
5. Dar instrucciones de verificacion entre prompts.

Este skill NO construye el software. Genera el plan completo de prompts para que el builder los pegue uno por uno en Lovable.

---

## Cuando se active este skill, hace lo siguiente:

### 1. Verificar que los insumos estan listos

Antes de arrancar, verificar que el usuario tiene:

- **Documento de requerimientos de la fase** (generado con `05-requerimientos`). Este es el insumo principal.
- **Brief final** (generado con `02-brief-final`). Para contexto general.
- **Documento de alcance** (generado con `04-alcance`). Para saber que fases hay y en que orden.

Si no tiene el documento de requerimientos de la fase:

> "Para armar el plan de prompts necesitas el plano de la fase. Usa `/05-requerimientos` para generarlo primero. Sin ese documento, los prompts van a ser genericos y vas a gastar creditos de mas."

No avances sin el documento de requerimientos.

### 2. Determinar si es la primera fase o una fase posterior

Preguntale al usuario:

> "Es la primera vez que arrancas este proyecto en Lovable, o ya construiste fases anteriores?"

### 3. Configurar el Knowledge file de Lovable (solo la primera vez)

Si es la primera fase, hay que crear el Knowledge file. Explicale al usuario:

> "Lovable tiene un 'Knowledge file' (archivo de conocimiento): es un texto que Lovable lee antes de procesar cada prompt que le mandes. Ahi va la informacion del proyecto que no cambia entre prompts: que es el producto, para quien es, como se ve, y que reglas tiene que seguir. Se configura una sola vez y aplica a todos los prompts del proyecto."

Genera el contenido del Knowledge file con estas secciones:

#### 3a. Producto

```
# Producto

Nombre: [nombre del proyecto]
Descripcion: [una o dos oraciones de que hace el sistema]
Audiencia: [quien lo va a usar]
Accion principal: [que es lo mas importante que hace un usuario en este sistema]
```

#### 3b. Diseno y estilo

Extraer del documento de requerimientos (seccion de UI/marca/diseno):

```
# Diseno

Estilo: [profesional y limpio / moderno y minimalista / calido y cercano / etc.]
Colores principales: [si hay marca definida, los colores. Si no: "Usar paleta neutra y profesional"]
Tipografia: [si hay definida. Si no: "Sans-serif limpia, facil de leer"]
Componentes: Usar shadcn/ui con Tailwind CSS
Responsive: mobile-first, todos los breakpoints
```

#### 3c. Stack y reglas tecnicas

```
# Stack

- Frontend: React + Tailwind CSS + shadcn/ui (default de Lovable)
- Base de datos: Supabase (conectar desde Settings > Supabase)
- Autenticacion: Supabase Auth

# Reglas

- Soft delete en todas las entidades (marcar como eliminado, nunca borrar de verdad).
- RLS (seguridad por filas) habilitado en todas las tablas de Supabase.
- Validacion en cliente Y en servidor.
- No hardcodear datos de prueba: usar datos reales o generados por Supabase.
- Cada pantalla debe tener estados: vacio, cargando, error, y con datos.
```

#### 3d. Roles (si aplica)

```
# Roles

- [Rol 1]: puede [X, Y, Z]. No puede [A, B].
- [Rol 2]: puede [X, Y]. No puede [Z, A, B].
```

#### 3e. Entrega del Knowledge file

Genera el contenido completo y decile al usuario:

> "Para configurar el Knowledge file en Lovable:
> 1. Abri tu proyecto en Lovable.
> 2. Hace clic en el icono de la tuerca (Settings/Configuracion) arriba a la derecha.
> 3. Busca la seccion 'Knowledge' o 'Project Knowledge'.
> 4. Pega todo este texto ahi.
> 5. Guarda.
>
> A partir de ahora, Lovable va a leer esta informacion antes de procesar cada prompt."

### 4. Generar el plan de prompts

Esta es la parte central del skill. Lee el documento de requerimientos completo y genera un plan de prompts secuenciado.

#### Principios del plan de prompts

1. **Un componente o funcionalidad por prompt.** Nunca meter multiples funcionalidades en un solo prompt.
2. **Frontend primero, backend despues.** Armar las pantallas con datos de ejemplo, y recien despues conectar Supabase.
3. **Cada prompt dice QUE construir, DONDE va, y QUE NO tocar.**
4. **Usar contenido real**, no placeholders. Si el sistema tiene un formulario de turnos, el prompt dice los campos reales, no "campo 1, campo 2".
5. **Verificar despues de cada prompt** antes de pasar al siguiente.
6. **Modo Plan para pensar, modo Build para construir.**

#### Estructura del plan

Generar el plan con este formato para cada prompt:

```
## Prompt [N] — [nombre descriptivo]
**Modo:** Plan / Build
**Que hace:** [descripcion de una linea]
**Verificar antes de avanzar:** [que tiene que funcionar antes del prompt siguiente]

> [El prompt listo para copiar y pegar en Lovable]
```

#### Orden de construccion (seguir siempre este orden)

**Bloque 1 — Estructura base (modo Build)**

1. **Prompt de inicio** (solo si es proyecto nuevo): descripcion del producto, estilo visual, y estructura de navegacion (sidebar, top nav, etc.).
2. **Pantallas vacias**: crear la estructura de cada pantalla de la fase con layout y navegacion, sin funcionalidad todavia. Un prompt por pantalla o grupo de pantallas simples.

**Bloque 2 — Funcionalidades UI (modo Build)**

3. **Componentes pantalla por pantalla**: para cada pantalla del documento de requerimientos, un prompt que describe los componentes (tablas, formularios, cards, botones, filtros), con datos de ejemplo reales (no placeholders). Seguir el orden logico del flujo del usuario.
4. **Interacciones y estados**: modales de confirmacion, validaciones visuales, estados vacios, estados de carga, mensajes de error y exito.

**Bloque 3 — Backend y datos (modo Plan primero, despues Build)**

5. **Prompt de Plan para Supabase**: "Antes de conectar la base de datos, revisa las pantallas que tenemos y decime: que tablas necesitamos, que campos tiene cada una, y que relaciones hay entre ellas. No escribas codigo todavia."
6. **Conectar Supabase**: crear las tablas, habilitar RLS, configurar auth. Un prompt por bloque logico (auth + roles, tablas principales, tablas secundarias).
7. **Conectar pantallas con datos reales**: reemplazar datos de ejemplo por datos de Supabase. Un prompt por pantalla o grupo de pantallas relacionadas.

**Bloque 4 — Flujos y logica (modo Build)**

8. **Flujos principales**: implementar los happy paths (caminos ideales) del documento de requerimientos. Un prompt por flujo.
9. **Permisos y visibilidad**: implementar que cada rol vea solo lo que le corresponde (RLS + UI condicional).
10. **Casos borde**: que pasa si no hay datos, si hay error, si el usuario no tiene permiso, etc.

**Bloque 5 — Pulido y verificacion (modo Build + Visual Edit)**

11. **Responsive**: verificar y ajustar mobile. Usar Visual Edit (gratuito) para ajustes menores de estilo.
12. **Revision final**: un prompt pidiendo que revise seguridad (RLS, validaciones) y que liste cualquier cosa incompleta.

#### Ejemplo de como se ve un prompt del plan

Para una pantalla de agenda de turnos:

```
## Prompt 4 — Pantalla de agenda de turnos
**Modo:** Build
**Que hace:** Crea la pantalla de agenda con calendario, lista de turnos y formulario de nuevo turno
**Verificar antes de avanzar:** La pantalla muestra el calendario, se puede navegar entre dias, y el formulario de nuevo turno abre en un modal

> Crea la pantalla de Agenda de Turnos. Esta pantalla es la principal del sistema.
>
> Layout: sidebar a la izquierda (ya existe), area principal dividida en dos columnas.
>
> Columna izquierda (40%): calendario mensual. Al hacer clic en un dia, se filtra la lista de turnos de ese dia.
>
> Columna derecha (60%): lista de turnos del dia seleccionado. Cada turno muestra: hora, nombre del paciente, tipo de consulta, y estado (confirmado, pendiente, cancelado) con un badge de color.
>
> Boton "Nuevo Turno" arriba a la derecha. Al hacer clic, abre un modal con formulario: fecha, hora (selector de 15 min), paciente (busqueda por nombre), tipo de consulta (dropdown), notas (opcional).
>
> Usar datos de ejemplo realistas: "Maria Lopez - Control mensual - 10:00", "Juan Perez - Primera consulta - 11:30".
>
> NO modificar el sidebar ni la navegacion superior que ya estan construidos.
```

### 5. Instrucciones de uso del plan

Despues de generar todo el plan, decile al usuario:

> "Aca tenes el plan completo de prompts para construir la Fase [X]. Ahora:
>
> 1. **Abri tu proyecto en Lovable.**
> 2. **Pega el Prompt 1** en el chat de Lovable.
> 3. **Espera a que termine** y verifica que funcione (revisa lo que dice 'Verificar antes de avanzar').
> 4. **Si algo no esta bien**, decile a Lovable que lo corrija antes de avanzar. Se especifica: 'el boton de Guardar no abre el modal' es mejor que 'no funciona'.
> 5. **Si esta bien**, pasa al Prompt 2. Y asi sucesivamente.
> 6. **Cada 3-4 prompts**, hace un commit en GitHub (desde Settings > GitHub > Push) para guardar tu progreso. Asi podes volver atras si algo sale mal.
>
> **Tip de creditos:** Usa Visual Edit (el boton de edicion visual en la preview) para cambios menores de texto, color, o espaciado. Visual Edit es gratuito y no consume creditos.
>
> **Si algo se rompe:** No intentes arreglarlo mas de 2 veces con 'arreglá esto'. Si no se arregla, cambia a modo Plan y decile: 'Investiga por que [problema] sin modificar codigo'. Eso te va a dar un diagnostico sin gastar creditos en intentos fallidos."

### 6. Ciclo fase por fase

> "Cuando termines todos los prompts de esta fase:
>
> 1. Proba todo de punta a punta en la preview.
> 2. Hace un commit en GitHub (Settings > GitHub > Push).
> 3. Para la siguiente fase, volve a correr `/10-construccion-lovable` con el documento de requerimientos de la nueva fase."

### 7. Cierre

> "Ya tenes el plan de prompts listo para la Fase [X]:
>
> - Knowledge file configurado [si aplica]
> - [N] prompts secuenciados, optimizados para no desperdiciar creditos
> - Instrucciones de verificacion entre cada prompt
>
> Abri Lovable y arranca con el Prompt 1. Si necesitas ajustar algun prompt o agregar algo, decime."

---

## Reglas de estilo

- Escribi en espanol rioplatense, profesional pero cercano.
- Los prompts generados para Lovable se escriben en espanol (salvo que el proyecto sea en otro idioma).
- Cada prompt es autocontenido: no asume que Lovable recuerda prompts anteriores (Lovable SI tiene contexto de la sesion, pero ser explicito evita errores).
- TODO se explica en lenguaje simple. El usuario de este skill probablemente no es tecnico.
- Siempre recomenda, nunca impongas.
- Los prompts siguen la estructura: QUE construir + DONDE va + QUE NO tocar.
