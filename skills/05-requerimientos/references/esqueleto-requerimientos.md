# Esqueleto — Documento de Requerimientos de Fase

Usá esta estructura como guía para generar el documento de requerimientos. Cada sección debe completarse con el contenido específico del proyecto y la fase.

---

## 1. Encabezado del documento

```
# Requerimientos — [Nombre del proyecto]
## [Etapa X] — Fase [Y]: [Nombre descriptivo de la fase]
Versión: [1.0]
Fecha: [fecha]
Cliente: [nombre]
```

---

## 2. Mapa de ruta de fases

Tabla o lista que muestre:
- Todas las etapas y fases del proyecto.
- Cuál es la fase actual (marcada).
- Qué fases vienen después.
- Nota: qué cosas NO se construyen ahora pero SÍ están contempladas en el diseño del modelo de datos y la arquitectura.

---

## 2b. Cambios en la base de datos y riesgos

> Sección OBLIGATORIA cuando la fase toca la base de datos. Va acá, al principio, porque es lo que el usuario tiene que aprobar antes de que se construya nada.

| N° | Qué hace | Tipo | Riesgo | Reversible |
|----|----------|------|--------|------------|
| 000NN | ... | Aditiva / Modifica estructura / Modifica datos / Modifica lógica | Bajo / Medio / Alto | Sí / **IRREVERSIBLE** |

**Qué se aprueba**: una frase por migración de riesgo alto, en lenguaje simple.

**Orden contra el deploy**: ¿el código nuevo funciona contra la base vieja? Si no, decir explícitamente "se aplican ANTES de desplegar".

**Qué pasa con los datos existentes**: qué valor toman las filas que ya están, si hace falta backfill, si algo se pierde.

**Cómo se verifica después de aplicar**: el comando concreto, con los scripts que el proyecto ya tiene.

**Cómo se vuelve atrás**: por cada migración de riesgo alto.

---

## 3. Objetivo de esta fase y mapa de bloques

- Una oración con el objetivo principal.
- Por qué esta fase va primero (o en este orden).
- Qué problema resuelve para el negocio.

### Bloques de ejecución de esta fase

| Bloque | Día | Qué se construye | Contexto compartido |
|--------|-----|------------------|---------------------|
| Bloque 1: [nombre] | 1 | [funcionalidades] | [tablas, pantallas que toca] |
| Bloque 2: [nombre] | 2 | [funcionalidades] | [tablas, pantallas que toca] |
| Bloque 3: [nombre] | 3 | [funcionalidades] | [tablas, pantallas que toca] |
| Testing de fase | 4-5 | Testing + correcciones + colchón | — |

Cada bloque es una unidad autocontenida que se ejecuta como un solo prompt a Claude Code o una serie de prompts a Lovable.

---

## 4. Usuarios y roles

| Rol | Descripción | Puede hacer | No puede hacer |
|-----|------------|-------------|----------------|
| ... | ...        | ...         | ...            |

- Rol por defecto del primer usuario que se registra.
- Cómo se crean/invitan nuevos usuarios.

---

## 5. Alcance específico de esta fase

Para cada funcionalidad incluida en esta fase:

### [Nombre de la funcionalidad]
- **Qué hace**: descripción precisa.
- **Hasta dónde llega**: límites exactos de lo que incluye.
- **Qué NO hace en esta fase**: qué queda afuera.
- **Dónde va lo que queda afuera**: fase X, etapa Y, o fuera del proyecto.

Repetir para cada funcionalidad.

---

## 6. Funcionalidades y criterios de aceptación (por bloque)

### Bloque 1: [Nombre del bloque]

#### F1: [Nombre de la funcionalidad]
**Descripción**: qué hace y para quién.

**Criterios de aceptación**:
- [ ] Criterio verificable 1
- [ ] Criterio verificable 2
- [ ] ...

#### F2: [Siguiente funcionalidad]
...

### Bloque 2: [Nombre del bloque]

#### F3: [Nombre de la funcionalidad]
...

Repetir para cada bloque de la fase.

### Funcionalidades de fases siguientes (no se construyen ahora)
- F-futura-1: [Nombre] — Fase [X]
- F-futura-2: [Nombre] — Etapa [Y]

---

## 7. Flujos principales

### Flujo: [Nombre del flujo]
**Descripción**: qué proceso cubre.

1. El usuario [acción].
2. El sistema [respuesta].
3. Si [condición], entonces [camino A]. Si no, [camino B].
4. ...

**Resultado exitoso**: qué pasa cuando el flujo termina bien.
**Casos de error**: qué pasa si algo falla.

Repetir para cada flujo principal.

---

## 8. Modelo de datos

### Tabla de entidades

| Entidad | Campo | Tipo | Requerido | Descripción | Relación |
|---------|-------|------|-----------|-------------|----------|
| ...     | ...   | ...  | ...       | ...         | ...      |

### Notas de optimización
- Qué tablas se evitaron y por qué (ej: "No se crea tabla de horarios separada porque los turnos ya contienen la información necesaria").
- Qué campos se agregan para etapas futuras (ej: "El campo `commission_rate` en `professionals` se agrega ahora aunque el módulo de comisiones es Etapa 2").

### Políticas de datos
- Soft delete: qué entidades usan borrado lógico.
- Auditoría: qué entidades registran created_by, updated_by, created_at, updated_at.
- Snapshots: qué datos se copian al momento de la transacción (ej: precio al momento de la venta).

---

## 9. Arquitectura del sistema

- Frontend: tecnología, estructura general.
- Backend / API: cómo se comunica el frontend con la base de datos.
- Base de datos: motor, políticas de seguridad (RLS).
- Integraciones externas: qué servicios terceros se conectan y para qué.
- Autenticación: método, proveedores.
- Almacenamiento de archivos: si aplica, dónde se guardan.

---

## 10. Stack y decisiones técnicas

| Componente | Tecnología | Justificación |
|-----------|-----------|---------------|
| Frontend  | ...       | ...           |
| Backend   | ...       | ...           |
| Base de datos | ...   | ...           |
| Deploy    | ...       | ...           |
| ...       | ...       | ...           |

---

## 11. Pantallas principales

### 11.1 Convenciones globales

- **Navegación**: tipo (sidebar/top nav), secciones, comportamiento en mobile.
- **Sistema visual**: tipografía, espaciado, paleta base, componentes reutilizables (botones, inputs, cards, tablas, modales).
- **Estados estándar**:
  - Vacío: qué se muestra cuando no hay datos. Incluir call-to-action.
  - Cargando: spinner, skeleton, o indicador.
  - Error: mensaje claro con acción sugerida.
  - Éxito: confirmación visual (toast, banner, redirección).
- **Responsive**: breakpoints, qué cambia en mobile vs desktop.

### 11.2 Detalle por pantalla (organizado por bloque)

#### Bloque 1: [Nombre del bloque]

##### Pantalla: [Nombre]
- **Propósito**: para qué existe.
- **URL sugerida**: /ruta/sugerida
- **Layout**: descripción de la estructura (columnas, secciones, jerarquía visual).
- **Componentes**:
  - [Componente 1]: descripción, datos que muestra, acciones disponibles.
  - [Componente 2]: ...
- **Estados**:
  - Con datos: qué se ve.
  - Sin datos: qué se muestra (empty state con CTA).
  - Cargando: indicador.
  - Error: mensaje y acción.
- **Interacciones**:
  - Clic en [elemento]: qué pasa.
  - Hover en [elemento]: qué se muestra.
  - Formulario: campos, validaciones, comportamiento al enviar.
- **Reglas**:
  - Permisos: qué roles ven esta pantalla.
  - Validaciones: qué se valida y cuándo.
  - Lógica condicional: qué cambia según el estado/rol/dato.
- **Responsive**: cómo se adapta en mobile.

Repetir para cada pantalla.

---

## 12. Guías de UI / marca / diseño

- Colores de marca (si los tiene) o indicación de diseño neutro.
- Tipografía.
- Tono de los textos en la interfaz.
- Lineamientos de UX (ej: "priorizar acciones en un clic", "no usar modales para formularios largos").

---

## 13. Fuera del alcance de esta fase

### Lo que queda para fases siguientes de esta etapa
| Funcionalidad | Fase destino | Nota |
|--------------|-------------|------|
| ...          | ...         | ...  |

### Lo que queda para etapas futuras
| Funcionalidad | Etapa destino | Nota |
|--------------|--------------|------|
| ...          | ...          | ...  |

### Lo que queda fuera del proyecto completo
| Funcionalidad | Motivo |
|--------------|--------|
| ...          | ...    |

---

## 14. Decisiones transversales

| Decisión | Definición para este proyecto |
|----------|------------------------------|
| Historial y auditoría | ... |
| Soft delete | ... |
| Deduplicación de contactos | ... |
| Snapshot de precios | ... |
| Estados y ciclo de vida | ... |
| Casos borde | ... |
| Zona horaria e idioma | ... |
| Motor de automatización | ... |
| Precios variables | ... |
| Modelo de asignación | Quién es dueño de cada entidad (setter/vendedor, agente, responsable). Manual, automático (round-robin), o mixto. |
| Contacto cross-canal | Cómo se unifica un contacto que escribe por múltiples canales. Identificador principal (teléfono > email > handle). Qué pasa al unificar historial. |
| BYOK y almacenamiento de secrets | Dónde y cómo se guardan API keys de terceros (Supabase Vault con AES-256 recomendado). Rotación. Qué pasa si una key expira o es inválida. |
| Patrón de webhooks | Idempotencia, ack inmediato (200 antes de procesar), procesamiento async, retry policy, validación HMAC. |
| Patrón de broadcasts y rate limiting | Batching, spacing, cola de envío, manejo de bounces, límites de la plataforma destino. |

---

## 14b. Seguridad y ciberseguridad

| Área | Definición para este proyecto |
|------|------------------------------|
| Autenticación | Método, política de contraseñas, manejo de sesiones |
| RLS (Row Level Security) | Políticas por tabla: quién puede SELECT/INSERT/UPDATE/DELETE |
| Validación de inputs | Reglas de validación en cliente y servidor |
| Protección de API | JWT, rate limiting, CORS, headers de seguridad |
| Datos sensibles | Dónde se guardan API keys, PII, qué no se loguea |
| Protección contra ataques | CSRF, XSS, clickjacking, open redirects |
| Comunicaciones | HTTPS, validación de webhooks, red privada entre servicios |

### Checklist de seguridad para la IA constructora

- [ ] RLS habilitado en todas las tablas de Supabase
- [ ] Políticas RLS escritas y testeadas para cada tabla
- [ ] JWT verificado en todas las API routes/Edge Functions
- [ ] Rate limiting en endpoints de login y endpoints públicos
- [ ] Validación de inputs en servidor (no solo cliente)
- [ ] CORS configurado con orígenes específicos
- [ ] Headers de seguridad configurados
- [ ] Secrets en variables de entorno, no en código
- [ ] Datos sensibles en Supabase Vault
- [ ] HTTPS en producción
- [ ] Logs sin datos sensibles

---

## 14c. Base técnica heredada (solo para proyectos fork)

Completar solo cuando el proyecto se construye sobre un fork o template existente:

- **Proyecto base**: nombre, URL, licencia.
- **Framework y versiones**: qué trae el fork (ej: Next.js 16, React 19, Tailwind v3).
- **Tablas y migraciones existentes**: listar las que ya existen.
- **Funcionalidades ya implementadas**: qué NO hay que reconstruir.
- **Patterns del fork**: auth, state management, API layer — qué patterns seguir para mantener consistencia.
- **Dependencias críticas**: qué paquetes y en qué versiones.

---

## 14d. Proyecto como template clonable (solo si aplica)

Completar solo cuando el proyecto va a ser usado como plantilla base para que otros lo clonen y personalicen:

### Migraciones

- Formato de nombrado: `001_nombre_descriptivo.sql`, `002_...`, etc.
- Cada migración es idempotente (usar `IF NOT EXISTS`, checks previos).
- Documentar qué tablas/funciones crea cada migración.
- Orden de ejecución claro.

### Variables de entorno

Incluir `.env.example` con todas las variables, agrupadas por servicio:

```
# Supabase
NEXT_PUBLIC_SUPABASE_URL=          # URL del proyecto de Supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=     # Anon key (pública)
SUPABASE_SERVICE_ROLE_KEY=         # Service role key (privada, solo servidor)

# Canales
ZERNIO_API_KEY=                    # API key de Zernio (Instagram, Facebook, Twitter)
EVOLUTION_API_URL=                 # URL interna de Evolution API (WhatsApp)
RESEND_API_KEY=                    # API key de Resend (email)

# IA (BYOK — el usuario final configura desde la UI)
# No se necesitan variables de entorno para IA — las keys se guardan en Supabase Vault

# Hosting
NEXT_PUBLIC_APP_URL=               # URL pública de la app
```

### README de setup

Estructura sugerida:

1. Fork del repositorio
2. Crear proyecto en Supabase (tier gratis funciona para desarrollo)
3. Correr migraciones: `supabase db push` o ejecutar SQLs en orden
4. Copiar `.env.example` → `.env` y completar valores
5. `npm install`
6. `npm run dev` (desarrollo local)
7. Deploy a Railway / Vercel / hosting elegido

### Personalización

| Qué se personaliza | Desde dónde | Requiere código |
|---------------------|-------------|-----------------|
| Nombre, logo, colores del negocio | UI (configuración) | No |
| Canales conectados | UI (pantalla de canales) | No |
| Flows y automatizaciones | UI (flow builder) | No |
| Base de conocimiento del agente | UI (subida de docs) | No |
| Agregar funcionalidades nuevas | Código | Sí |
| Modificar flujos existentes | Código | Sí |
| Cambiar/agregar integraciones | Código | Sí |

---

## 15. Notas y pendientes

- Decisiones que quedaron abiertas.
- Cosas que se necesitan del cliente antes de construir.
- Cambios que deberían reflejarse en documentos anteriores (brief, alcance).
