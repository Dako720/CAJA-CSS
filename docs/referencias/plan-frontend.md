# Plan de Trabajo – Frontend
## Plataforma Web José Fernando Elorza

---

## 1. Objetivo
Desarrollar la interfaz de usuario de la plataforma: pública, responsiva, multizona horaria e internacionalizable, que permita a los usuarios descubrir servicios, agendar citas, realizar pagos y acceder a los canales de redes sociales del negocio, y al administrador gestionar toda la operación desde un panel dedicado.

---

## 2. Stack Técnico

| Componente            | Tecnología                              |
|-----------------------|-----------------------------------------|
| Framework             | React 18 + Vite                         |
| Lenguaje              | TypeScript                              |
| Estilos               | Tailwind CSS                            |
| Componentes UI        | shadcn/ui (sobre Radix UI)              |
| Estado global         | Zustand                                 |
| Peticiones HTTP       | Axios + React Query (TanStack Query)    |
| Formularios           | React Hook Form + Zod (validación)      |
| Calendario            | react-big-calendar o FullCalendar       |
| Zonas horarias        | Day.js + plugin timezone                |
| Router                | React Router v6                         |
| Testing               | Vitest + React Testing Library          |
| Linting               | ESLint + Prettier                       |

---

## 3. Arquitectura General

```
src/
├── api/            # Clientes Axios por módulo (auth, appointments, payments…)
├── assets/         # Imágenes, fuentes, íconos
├── components/     # Componentes reutilizables (Button, Modal, Card…)
├── features/       # Módulos de negocio (auth, booking, content, admin…)
│   └── [feature]/
│       ├── components/
│       ├── hooks/
│       └── pages/
├── hooks/          # Hooks globales (useAuth, useTimezone…)
├── layouts/        # PublicLayout, DashboardLayout, AdminLayout
├── router/         # Definición de rutas y guards (ProtectedRoute)
├── store/          # Zustand stores
├── types/          # Tipos TypeScript compartidos
└── utils/          # Helpers (formatters, timezone, currency…)
```

**Estrategia de routing:**
- `/` → Landing pública
- `/login`, `/register`, `/forgot-password` → Autenticación
- `/servicios` → Catálogo de servicios
- `/agendar/:serviceId` → Flujo de agendamiento + pago
- `/redes-sociales` → Canales y redes sociales del negocio
- `/mi-cuenta` → Perfil, mis citas, historial de pagos
- `/admin/*` → Panel administrativo (solo ADMIN)

---

## 4. Módulos y Vistas

### 4.1 Público / Landing
- Hero section con propuesta de valor
- Sección de servicios (resumen, CTA hacia catálogo)
- Sección de redes sociales (enlaces a los canales del negocio; visibles públicamente)
- Footer con información de contacto / políticas

### 4.2 Autenticación
- Formulario de registro (nombre, email, contraseña, zona horaria)
- Checkbox obligatorio de aceptación de términos de uso y política de privacidad (Ley 1581 / GDPR)
- Formulario de login
- Flujo de recuperación de contraseña (solicitar → email → nueva contraseña)
- Guard de rutas protegidas (`ProtectedRoute`)

### 4.3 Catálogo de Servicios
- Listado de servicios activos con filtro por modalidad y tipo (individual/grupal)
- Tarjeta de servicio: nombre, descripción, precio en COP y USD, duración, modalidad
- Botón de agendamiento → redirige al flujo de booking (requiere login)

### 4.4 Flujo de Agendamiento y Pago
> **Flujo crítico:** El pago es obligatorio antes de confirmar la cita.

**Paso 1 – Selección de fecha/hora**
- Calendario con disponibilidad en tiempo real (consume API backend)
- Visualización en zona horaria del usuario con equivalencia UTC visible
- Bloqueo visual de slots ocupados o no disponibles

**Paso 2 – Resumen de cita**
- Detalle: servicio, fecha/hora local + UTC, precio (COP / USD), IVA 19% desglosado, total, duración

**Paso 3 – Pago**
- Selección de pasarela (Wompi / Global66)
- Redirección al checkout externo de la pasarela
- Página de retorno: éxito / fallo / pendiente
- Confirmación automática de cita tras pago exitoso (polling o webhook → notificación en UI)

**Paso 4 – Confirmación**
- Pantalla de éxito con resumen de cita
- Confirmación enviada por **Email** según preferencia del usuario
- Enlace de videoconferencia visible si el admin ya lo asignó al momento de la confirmación

### 4.5 Mi Cuenta (Usuario)
- **Mis citas:** listado con estado, opción de reagendar o cancelar
  - Aviso explícito del **10% de penalización** si se cancela/reagenda con < 7 días de anticipación
  - Las citas no asistidas sin cancelar quedan como **NO_SHOW**; sin reembolso
  - Enlace de videoconferencia visible tan pronto como el administrador lo asigne (se actualiza sin requerir flujo de confirmación)
- **Historial de pagos:** listado con estado por pago; descarga de **comprobante PDF**
- **Perfil:** edición de datos personales, zona horaria y preferencia de notificación por **Email**

### 4.6 Redes Sociales y Canales del Negocio
- Sección para usuarios registrados con los enlaces a las redes sociales del negocio (YouTube, Instagram, otras)
- Visualización de tarjetas por canal (ícono, nombre, descripción, enlace externo)
- *(Opcional — pendiente decisión REVISION punto 3)* Indicador de si el usuario sigue el canal YouTube (requiere autorización OAuth2 del usuario con scope `youtube.readonly`)

### 4.7 Panel Administrativo
- **Layout dedicado** con sidebar de navegación (solo accesible con rol ADMIN)
- **Dashboard:** métricas del día/mes (citas, ingresos) con gráficas simples
- **Gestión de usuarios:** tabla paginada, búsqueda, activar/desactivar
- **Gestión de servicios:** CRUD completo con formulario (precios independientes en COP y USD)
- **Gestión de agenda:** vista de calendario + listado de citas con filtros, reagendar / cancelar cualquier cita
- **Google Calendar:** configuración de la integración del sistema (flujo OAuth2 del administrador, estado activo/inactivo del token)
- **Redes sociales:** gestión de enlaces a canales externos (YouTube, Instagram, otras) — agregar, editar, activar/desactivar, reordenar
- **Pagos:** listado con filtros (fecha, pasarela, estado); marcado manual de reembolso (sin devolución automática); descarga de comprobante PDF
- **Reportes:** selector de rango de fechas + exportación CSV (citas y pagos)

---

## 5. Fases del Proyecto

### Fase 0 – Setup y Sistema de Diseño
**Objetivo:** Base técnica y tokens de diseño definidos.

- Scaffold del proyecto (Vite + React + TypeScript)
- Configuración de ESLint, Prettier, Tailwind, shadcn/ui
- Definición de paleta de colores, tipografía y espaciado (brand de José Fernando Elorza)
- Componentes base: Button, Input, Modal, Card, Badge, Spinner, Toast
- Layout público y autenticado
- Configuración de React Router y estructura de carpetas
- Setup de Axios con interceptores (adjuntar JWT, manejo global de 401)
- Variables de entorno (.env)

**Tiempo estimado: mín 1.5 semanas — máx 2.5 semanas**

---

### Fase 1 – Landing e Inicio de Sesión
**Objetivo:** Primera versión publicable de la plataforma (MVP Fase 1 del negocio).

- Landing page completa y responsiva
  - Hero, servicios destacados, sección de redes sociales, footer
- Páginas de autenticación: registro (con aceptación de términos), login, recuperación de contraseña
- Páginas estáticas: términos de uso y política de privacidad (vinculadas desde el registro y el footer)
- Banner de consentimiento de cookies (cumplimiento Ley 1581 / GDPR)
- Guard de rutas (`ProtectedRoute` por rol)
- Integración con endpoints de auth del backend
- Persistencia de sesión (token en memory + refresh token en httpOnly cookie)
- Página 404 y pantalla de carga

**Tiempo estimado: mín 2.5 semanas — máx 4 semanas**

---

### Fase 2 – Catálogo de Servicios y Flujo de Agendamiento
**Objetivo:** Usuario puede explorar servicios y seleccionar una fecha de cita.

- Catálogo de servicios con filtros
- Vista de detalle de servicio
- Integración de componente de calendario con disponibilidad real (API)
- Conversión y display de zonas horarias (Day.js + timezone)
- Flujo de selección de fecha/hora → resumen de cita
- Manejo de errores de disponibilidad en tiempo real
- Flujo de autorización Google Calendar (OAuth2) desde el **panel del administrador**: redirección a Google, recepción de callback y almacenamiento del token persistente del sistema

**Tiempo estimado: mín 2.5 semanas — máx 4 semanas**

---

### Fase 3 – Flujo de Pago
**Objetivo:** Pago obligatorio antes de confirmar cita; integración con pasarelas.

- Paso de selección de pasarela (Wompi / Global66)
- Redirección al checkout externo
- Páginas de retorno: éxito, fallo, pendiente
- Polling de estado de pago tras retorno (confirmar cita automáticamente en UI)
- Toast / notificación de confirmación de cita

**Tiempo estimado: mín 2.5 semanas — máx 4 semanas**

---

### Fase 4 – Redes Sociales y Canales del Negocio
**Objetivo:** Mostrar los canales externos del negocio a usuarios registrados; permitir al admin gestionarlos.

- Página `/redes-sociales`: tarjetas de canales del negocio (YouTube, Instagram, otras) con enlace externo
- Sección de redes sociales en la landing (pública)
- Panel Admin: formulario de gestión de enlaces (`social_links`)
- *(Opcional — REVISION punto 3)* Indicador de seguimiento al canal YouTube por usuario autenticado

**Tiempo estimado: mín 0.5 semanas — máx 1 semana**
---

### Fase 5 – Panel Administrativo
**Objetivo:** Control total de la operación desde el frontend.

- Layout y sidebar del panel Admin
- Dashboard con métricas y gráficas (Recharts o Chart.js)
- Gestión de usuarios: tabla paginada + buscador + acciones
- Gestión de servicios: formulario CRUD
- Gestión de agenda: calendario + tabla de citas + acciones (reagendar, cancelar)
- Redes sociales: formulario CRUD de enlaces con reordenamiento
- Pagos: tabla con filtros + marcado de reembolso (manual, informativo) + descarga PDF
- Exportación CSV desde el frontend (citas y pagos)

**Tiempo estimado: mín 3 semanas — máx 4 semanas**

---

### Fase 6 – QA, Accesibilidad y Despliegue
**Objetivo:** Plataforma pulida, accesible y en producción.

- Testing de componentes críticos (flujo de pago, calendario, guards de ruta)
- Revisión de accesibilidad (WCAG AA básico: contraste, foco, ARIA labels)
- Optimización de rendimiento: lazy loading de rutas, imágenes, bundle size
- Revisión responsiva en mobile, tablet y desktop
- Configuración de build productivo (Vite) y despliegue en VPS (Nginx)
- Variables de entorno de producción

**Tiempo estimado: mín 1.5 semanas — máx 2.5 semanas**

---

### Fase 7 – Notificaciones WhatsApp *(Fase Futura – Recomendación)*
**Objetivo:** Integrar WhatsApp como canal de notificación en el perfil de usuario, una vez el backend tenga habilitada la integración con **WhatsApp Cloud API (Meta)**.

> Esta fase es independiente del MVP y se ejecuta en paralelo con la Fase 7 del backend.

**Tareas frontend:**
- Toggle para activar/desactivar notificaciones WhatsApp en el perfil del usuario
- Indicador visual del estado de la preferencia (activa / inactiva)
- Mensajes de ayuda sobre los pasos para activar WhatsApp en la cuenta

**Tiempo estimado: mín 1.5 semanas — máx 2.5 semanas**

---

## 6. Resumen de Tiempos

| Fase                                      | Mínimo          | Máximo          |
|-------------------------------------------|-----------------|------------------|
| Fase 0 – Setup y Design System            | 1.5 semanas     | 2.5 semanas      |
| Fase 1 – Landing y Auth                   | 2.5 semanas     | 4 semanas        |
| Fase 2 – Servicios y Agendamiento         | 2.5 semanas     | 4 semanas        |
| Fase 3 – Flujo de Pago                    | 2.5 semanas     | 4 semanas        |
| Fase 4 – Redes Sociales                   | 0.5 semanas     | 1 semana         |
| Fase 5 – Panel Administrativo             | 3 semanas       | 4 semanas        |
| Fase 6 – QA y Despliegue                  | 1.5 semanas     | 2.5 semanas      |
| **TOTAL**                                 | **~14 semanas** | **~22 semanas**  |
| Fase 7 – WhatsApp *(futura, no incluida)* | 1.5 semanas     | 2.5 semanas      |

> Los tiempos incluyen un factor de +25% sobre la estimación base.
> Las fases de Frontend y Backend corren en **paralelo** desde la Fase 1. El Frontend puede avanzar con mocks (MSW) mientras el Backend no esté listo.
> La Fase 7 es opcional y su tiempo no está incluido en el total del proyecto base.

---

## 7. Consideraciones de UX/UI

- **Responsivo:** diseño mobile-first; el agendamiento debe funcionar cómodo en celular.
- **Zonas horarias:** siempre mostrar la hora en la zona del usuario con indicación UTC.
- **Feedback inmediato:** spinners, toasts y mensajes de error en cada acción.
- **Estados vacíos:** pantallas amigables cuando no hay citas o pagos.
- **Penalización visible:** en el flujo de cancelación, advertir claramente si aplica penalización antes de confirmar.
- **Internacionalización:** estructura de textos lista para i18n (aunque el idioma inicial sea solo español).

---

## 8. Criterios de Aceptación por Fase

- **Fase 0:** Proyecto corre localmente, componentes base documentados en Storybook o página de referencia.
- **Fase 1:** Landing visible en producción, registro/login funcional con backend.
- **Fase 2:** Usuario puede ver disponibilidad real y llegar al resumen de cita sin errores.
- **Fase 3:** Pago en sandbox completa el flujo y la cita queda confirmada en UI.
- **Fase 4:** Los canales de redes sociales son visibles para usuarios registrados; el admin puede gestionar los enlaces desde el panel.
- **Fase 5:** Admin puede gestionar usuarios, servicios, agenda, redes sociales, pagos y reportes sin salir del panel.
- **Fase 6:** Lighthouse score ≥ 80 en Performance y Accessibility; sin errores de consola en producción.
