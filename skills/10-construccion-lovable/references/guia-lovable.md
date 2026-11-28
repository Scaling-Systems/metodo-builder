# Guia de Lovable para Builders

> Esta referencia complementa el skill 10-construccion-lovable. Contiene los conceptos clave de Lovable que el builder necesita para armar prompts efectivos.

---

## Que es Lovable

Lovable es una plataforma web donde podes construir aplicaciones escribiendo prompts en lenguaje natural. Vos le describis lo que queres, y Lovable genera el codigo y te muestra el resultado en una preview en vivo. Funciona todo desde el navegador, no necesitas instalar nada.

## Conceptos clave

### Modos de trabajo

Lovable tiene dos modos principales. Se cambian con Option+P (Mac) o Alt+P (Windows):

**Modo Build (construir):** Es el modo por defecto. Lovable lee tu prompt, escribe codigo, y te muestra el resultado. Usalo para construir funcionalidades, crear pantallas, y hacer cambios. Los creditos son por uso: muchos pedidos simples cuestan menos de un credito.

**Modo Plan (planificar):** Lovable piensa y te responde, pero NO modifica el codigo. Usalo para:
- Pensar una funcionalidad antes de construirla.
- Diagnosticar problemas sin arriesgarte a romper algo.
- Comparar enfoques antes de elegir uno.
- Pedirle que revise lo que ya hay y te diga que falta.

Cada mensaje en modo Plan cuesta un credito.

**Visual Edit (edicion visual):** Es un boton en la preview que te permite editar texto, colores, y espaciado directamente sobre la pantalla, sin escribir prompts. Es gratuito, no consume creditos. Usalo para ajustes menores de estilo.

### Knowledge file (archivo de conocimiento)

Es un texto que se configura en Settings del proyecto. Lovable lo lee antes de procesar cada prompt. Ahi va la informacion permanente del proyecto: que es, para quien es, como se ve, que reglas sigue. Se configura una vez.

A diferencia de un prompt (que se usa una vez), el Knowledge file persiste y aplica a todos los prompts del proyecto.

Tiene que ser breve y claro, como un brief de una pagina. No es un manual ni una wiki.

### GitHub (control de versiones)

Lovable se conecta con GitHub para guardar el codigo del proyecto. Desde Settings > GitHub podes:
- Conectar tu proyecto a un repositorio.
- Hacer "Push" para guardar el estado actual (como un checkpoint).
- Volver a versiones anteriores si algo sale mal.

Recomendacion: hace un push despues de cada 3-4 prompts que funcionen bien.

### Supabase (base de datos)

Lovable se conecta con Supabase para manejar datos, autenticacion, y seguridad. Se conecta desde Settings > Supabase. Lovable puede crear las tablas y configurar la seguridad (RLS) directamente.

Orden recomendado: construi las pantallas con datos de ejemplo PRIMERO, y conecta Supabase DESPUES. Esto permite iterar mas rapido sobre el diseno sin preocuparte por la base de datos.

## Prompting efectivo en Lovable

### Estructura de un buen prompt

Cada prompt tiene tres partes:

1. **QUE construir**: describir la funcionalidad o componente con detalle.
2. **DONDE va**: ubicacion en la app (que pantalla, que seccion).
3. **QUE NO tocar**: explicitar que partes ya construidas NO se deben modificar.

### Lo que SI funciona

- **Un componente por prompt**: "Crea el formulario de nuevo turno con campos X, Y, Z" es mejor que "crea todo el sistema de turnos".
- **Contenido real**: en vez de "agrega un formulario", decir "agrega un formulario con: Nombre del paciente (texto), Fecha (selector de fecha), Hora (selector cada 15 min), Tipo de consulta (dropdown: Primera consulta, Control, Urgencia)".
- **Vocabulario de componentes**: usar palabras como tabla, card, modal, dropdown, badge, toggle, sidebar, header, formulario. Lovable las entiende perfectamente.
- **Describir el resultado, no el metodo**: "cuando el usuario selecciona un filtro, mostrar solo los items que coincidan" es mejor que "crea una funcion que filtre el array".
- **Guardrails**: "NO modifiques el sidebar ni la navegacion que ya estan construidos" evita que Lovable rompa lo que ya funciona.

### Lo que NO funciona

- **Prompts vagos**: "hace que se vea mejor" no dice nada concreto.
- **Muchas cosas juntas**: "hace el login, el dashboard, el chat y las notificaciones" genera codigo incompleto y gasta creditos de mas.
- **Placeholder text**: "Lorem ipsum" o "Campo 1, Campo 2" no le da a Lovable la informacion que necesita para construir bien.
- **Reintentar mas de 2 veces**: si "arreglá esto" no funciona a la segunda, cambia a modo Plan y pedi un diagnostico.
- **Instrucciones tecnicas incorrectas**: si no sos tecnico, describí lo que queres que PASE, no como programarlo.

### Optimizacion de creditos

- Usa **Visual Edit** para cambios de texto, color, y espaciado. Es gratis.
- Usa **modo Plan** para pensar antes de construir. Un credito por diagnostico es mejor que cinco creditos en intentos fallidos.
- **Un cambio por prompt** y verificar antes de avanzar. Volver atras cuesta mas que hacerlo bien a la primera.
- **Hacer push a GitHub** seguido. Si algo se rompe, podes volver a la version anterior en vez de gastar creditos arreglando.

## Errores comunes y como resolverlos

### "Lovable modifico algo que ya funcionaba"
Agrega guardrails al prompt: "NO modifiques [componente que ya funciona]". Para la proxima, siempre incluir que NO tocar.

### "No se ve bien en celular"
Agrega un prompt: "Revisa y ajusta el responsive de la pantalla [nombre] para mobile. Asegurate de que todos los elementos sean usables en pantalla chica."

### "Los datos no se guardan"
Probablemente todavia no conectaste Supabase, o las tablas no estan creadas. Primero usa modo Plan: "Decime que tablas necesito y que campos tienen para guardar los datos de [funcionalidad]". Despues en modo Build: "Crea las tablas en Supabase y conecta la pantalla de [nombre] con datos reales."

### "Se rompio todo"
Anda a Settings > GitHub y volve a una version anterior (un push que hayas hecho antes). Por eso es tan importante hacer push seguido.

### "Lovable no entiende lo que le pido"
Reescribi el prompt con mas detalle. En vez de "agrega un filtro", decir "en la tabla de contactos, agrega un filtro por estado (dropdown con opciones: Activo, Inactivo, Todos) arriba de la tabla. Al seleccionar un estado, la tabla se filtra automaticamente."
