# 🧭 Plan de Implementación

## Plataforma Web – José Fernando Elorza

---

## 1. Objetivo del Proyecto

Desarrollar una plataforma web propia, desde cero, que permita a la marca personal de José Fernando Elorza:

- Presentar y ofrecer sus servicios al público nacional e internacional
- Gestionar el agendamiento de sesiones con pago obligatorio previo a la reserva
- Promover los canales de redes sociales del negocio (YouTube, Instagram, otras) desde dentro de la plataforma
- Enviar confirmaciones y recordatorios automáticos por correo electrónico
- Administrar toda la operación (usuarios, agenda, pagos, redes sociales) desde un panel dedicado

---

## 2. Alcance

- Sitio web propio y personalizado (no WordPress ni plantillas genéricas)
- Promoción de los canales de redes sociales del negocio (YouTube, Instagram, otras) desde la plataforma para usuarios registrados
- Público nacional (Colombia – pesos COP) e internacional (dólares USD); ambos precios se administran de forma independiente
- Precios con **IVA del 19%** incluido y desglosado en el comprobante de pago
- Notificaciones automáticas por correo electrónico para confirmaciones, cancelaciones, reagendamientos y recordatorios
- Sincronización de citas con **Google Calendar** del administrador (para gestión de disponibilidad)

---

## 3. Reglas de Negocio

### 3.1 Agendamiento y Pagos

- El pago es **obligatorio antes de confirmar la cita**
- Pasarelas de pago disponibles: **Wompi** (Bancolombia) y **Global66**
- La confirmación de la cita es automática al recibir el pago exitoso
- El sistema envía un correo de confirmación al usuario con el detalle de la cita
- Si el administrador asigna un enlace de videoconferencia (Meet, Teams u otro), este aparece visible para el usuario de inmediato y se incluye en los correos
- Precios en COP y USD registrados de forma independiente por el administrador

### 3.2 Cancelaciones y Reagendamientos

- Las cancelaciones están permitidas y conllevan reembolso
- **Penalización del 10%** sobre el monto pagado si la cancelación o reagendamiento ocurre con **menos de 7 días de anticipación**
- Sin límite de reagendamientos por parte del usuario
- Los reagendamientos también pueden ser realizados manualmente por el administrador
- Si el usuario no se presenta y no canceló ni reagendó previamente, la cita queda marcada como **No asistida** y no genera reembolso
- Los reembolsos se gestionan **fuera de la plataforma** (Wompi y Global66 no disponen de un proceso de reembolso automático); el administrador los marca manualmente desde el panel

### 3.3 Redes Sociales

- La plataforma muestra a los usuarios registrados los canales de redes sociales del negocio (YouTube, Instagram, otras redes)
- Los enlaces son externos: al hacer clic, el usuario es llevado directamente al canal del negocio fuera de la plataforma
- El administrador gestiona los enlaces (agregar, editar, activar/desactivar, reordenar) desde el panel
- El objetivo es fidelización y visibilidad de los canales del negocio

### 3.4 Notificaciones

- Las notificaciones automáticas se envían por **correo electrónico** desde la dirección del dominio `joseelorza.com`
- Eventos que generan notificación: confirmación de cita, cancelación, reagendamiento y recordatorio 24 horas antes
- El usuario puede activar o desactivar las notificaciones por email desde su perfil

---

## 4. Roles del Sistema

### Administrador

- Gestión completa de usuarios (activar, desactivar, consultar)
- Creación y edición de servicios con precios en COP y USD
- Gestión de agenda: ver, reagendar y cancelar cualquier cita; asignar enlace de videoconferencia
- Configuración de enlaces a redes sociales del negocio
- Visualización de pagos y marcado manual de reembolsos
- Reportes exportables (citas y pagos)
- Configuración de disponibilidad y excepciones (vacaciones, festivos)

### Usuario (cliente final)

- Registro e inicio de sesión
- Explorar y agendar servicios con pago en línea
- Reagendar y cancelar citas desde su cuenta
- Acceder a los canales de redes sociales del negocio desde la plataforma
- Descargar comprobantes de pago en PDF
- Gestionar su perfil (datos, zona horaria, preferencias de notificación)

---

## 5. Fases del Proyecto

> El desarrollo del proyecto se ejecuta en dos frentes en paralelo (diseño visual y lógica del servidor), lo que optimiza los tiempos totales. Las fases descritas a continuación representan el avance combinado de ambos frentes.

---

### Fase 0 – Preparación Técnica

**Lo que se obtiene:** La infraestructura lista para comenzar a construir. El servidor está configurado, el dominio conectado y el sistema base funcionando en un entorno de desarrollo.

**Duración estimada: 1.5 a 2.5 semanas**

---

### Fase 1 – Sitio Web Base ✅ _Primera versión publicable_

**Lo que se obtiene:** La plataforma publicada y accesible en internet, con la página de inicio completa, registro e inicio de sesión funcionales, y las páginas legales requeridas (términos de uso y política de privacidad).

Incluye:

- Página de inicio con propuesta de valor, servicios destacados y enlaces a redes sociales del negocio
- Registro de usuarios con aceptación de términos (obligatorio por ley)
- Inicio de sesión y recuperación de contraseña
- Acceso protegido según el tipo de usuario (cliente o administrador)

**Duración estimada: 2.5 a 4 semanas**

---

### Fase 2 – Catálogo de Servicios y Agendamiento

**Lo que se obtiene:** Los usuarios pueden explorar los servicios disponibles, consultar la disponibilidad en tiempo real y seleccionar una fecha y hora para su cita, respetando la zona horaria de cada usuario.

Incluye:

- Catálogo de servicios con filtros
- Calendario de disponibilidad en tiempo real
- Visualización en la zona horaria del usuario
- Sincronización automática de las citas con el **Google Calendar del administrador**

**Duración estimada: 2.5 a 4 semanas**

---

### Fase 3 – Pagos y Comprobantes

**Lo que se obtiene:** Flujo completo de pago antes de confirmar la cita, con generación automática de comprobante PDF descargable por el usuario.

Incluye:

- Selección de pasarela de pago (Wompi o Global66)
- Pago en COP o USD según el precio del servicio
- IVA del 19% desglosado en el resumen y en el comprobante
- Confirmación automática de la cita al recibir el pago
- Historial de pagos en la cuenta del usuario

**Duración estimada: 2.5 a 4 semanas**

---

### Fase 4 – Redes Sociales y Canales del Negocio

**Lo que se obtiene:** Los usuarios registrados pueden ver desde la plataforma los canales de redes sociales del negocio (YouTube, Instagram, otras) y acceder a ellos con un solo clic. El administrador puede gestionar los enlaces desde el panel.

Incluye:

- Sección de redes sociales para usuarios registrados
- Tarjetas por canal con ícono, nombre y enlace externo
- Gestión de enlaces desde el panel del administrador

## **Duración estimada: 0.5 a 1 semana**

### Fase 5 – Panel Administrativo

**Lo que se obtiene:** Panel completo para gestionar toda la operación del negocio desde un solo lugar.

Incluye:

- Indicadores del día/mes (citas e ingresos)
- Gestión de usuarios, servicios, citas, redes sociales y pagos
- Marcado de reembolsos y seguimiento de estados de pago
- Exportación de reportes en formato CSV (citas y pagos)
- Configuración de la conexión con Google Calendar

**Duración estimada: 3 a 4 semanas**

---

### Fase 6 – Pruebas, Ajustes y Lanzamiento en Producción

**Lo que se obtiene:** La plataforma revisada, probada y publicada en el servidor definitivo bajo el dominio `joseelorza.com`, lista para operar.

Incluye:

- Pruebas del flujo de pago y agendamiento
- Revisión de visualización en celular, tableta y computador
- Optimización de velocidad de carga
- Publicación en servidor VPS con certificado de seguridad (HTTPS)

**Duración estimada: 2 a 4 semanas**

---

### ⏱ Tiempo Total del Proyecto (MVP)

| Fase                          | Mínimo                       | Máximo                     |
| ----------------------------- | ---------------------------- | -------------------------- |
| Fase 0 – Preparación          | 1.5 semanas                  | 2.5 semanas                |
| Fase 1 – Sitio web base       | 2.5 semanas                  | 4 semanas                  |
| Fase 2 – Agendamiento         | 2.5 semanas                  | 4 semanas                  |
| Fase 3 – Pagos                | 2.5 semanas                  | 4 semanas                  |
| Fase 4 – Redes sociales       | 0.5 semanas                  | 1 semana                   |
| Fase 5 – Panel administrativo | 3 semanas                    | 4 semanas                  |
| Fase 6 – Lanzamiento          | 2 semanas                    | 4 semanas                  |
| **TOTAL ESTIMADO**            | **~14 semanas (~3.5 meses)** | **~23 semanas (~6 meses)** |

> Los tiempos son estimaciones. El desarrollo visual y el del servidor se ejecutan en paralelo para optimizar el tiempo total.

---

### Fase 7 – Notificaciones por WhatsApp _(Mejora futura, posterior al lanzamiento)_

Una vez la plataforma esté en producción, se recomienda incorporar **WhatsApp como canal adicional de notificaciones** (confirmaciones, cancelaciones, recordatorios). Esta integración usa la API oficial de WhatsApp de Meta, lo que elimina intermediarios y reduce costos.

Esta fase **no está incluida en el proyecto inicial** y se puede planificar una vez el negocio esté operando. Requiere algunos trámites previos ante Meta que el cliente debe gestionar con anticipación (se detallan en la sección de información pendiente).

**Duración estimada cuando se implemente: 1.5 a 4 semanas adicionales**

---

## 6. Tecnología y Hospedaje

La plataforma se desarrolla sobre tecnología moderna y robusta, adecuada para el volumen y las necesidades del negocio:

- **Servidor:** VPS (servidor privado virtual) con dominio `joseelorza.com`
- **Seguridad:** Certificado HTTPS, acceso protegido por roles y contraseñas cifradas
- **Pagos:** Integración directa con Wompi (Bancolombia) y Global66
- **Correos:** Enviados desde el dominio propio `joseelorza.com`
- **Agenda:** Sincronización con Google Calendar del administrador
- **Redes sociales:** acceso a los canales externos del negocio desde la plataforma

---

## 7. Información Pendiente – Decisiones que el Cliente debe Tomar

Los siguientes puntos deben definirse o entregarse antes de las fases indicadas para no bloquear el desarrollo.

---

### 🔴 Urgentes – necesarias antes de iniciar

**A. Archivos de identidad visual** _(necesario antes de iniciar la Fase 0)_
Para construir el diseño del sitio se necesitan:

- Logotipo (en alta resolución)
- Paleta de colores oficial
- Tipografías utilizadas en la marca
- Guía de estilo o diseño de referencia (Figma, PDF u otro)

---

**B. Conexión con Google Calendar** _(necesario antes de la Fase 2)_
Para sincronizar las citas del negocio con su Google Calendar, se requiere realizar una configuración técnica en Google Cloud (la hace el equipo de desarrollo, pero necesita la cuenta del negocio). Se coordinará con el cliente el momento de realizarla.

---

### 🟡 Importantes – resolver durante el desarrollo

**C. Canales de redes sociales del negocio para usuarios registrados** _(Fase 4 – decisión de negocio)_
La plataforma mostrará los canales de redes sociales del negocio a los usuarios registrados. Los enlaces siempre serán visibles. La pregunta es si además se desea saber cuáles usuarios siguen el canal de YouTube:

- **Opción A:** La plataforma verifica si el usuario sigue el canal de YouTube del negocio y personaliza la experiencia (ej: indicador visual). _(Requiere vinculación adicional con la cuenta de Google del usuario — mayor esfuerzo de desarrollo)_
- **Opción B:** Los enlaces a todos los canales se muestran igual a todos los usuarios registrados, sin verificación. _(Implementación simple, recomendada)_

¿Prefiere la Opción A o la Opción B?

---

**D. Diseño del comprobante de pago PDF** _(Fase 3)_
El sistema genera automáticamente un comprobante de pago descargable con IVA del 19% desglosado. Para personalizar su diseño se necesita:

- ¿Hay una plantilla o diseño con el logo y colores de la marca?
- Si no hay plantilla, ¿se puede usar un diseño estándar con el logo del negocio?

---

**E. Textos legales – términos de uso y política de privacidad** _(Fase 1)_
El registro de usuarios requiere que acepten los términos de uso y la política de privacidad (obligatorio por la Ley 1581 de Colombia y normativas internacionales).

- ¿El cliente cuenta con estos textos redactados?
- De no tenerlos, se pueden usar plantillas del sector que el cliente revisa y aprueba _(se recomienda revisión con un abogado para garantizar cumplimiento legal)_

---

### 🟢 Recomendación para el futuro – WhatsApp Cloud API _(posterior al lanzamiento)_

Una vez la plataforma esté en producción, se recomienda activar las notificaciones por **WhatsApp** como complemento al correo electrónico. Para hacerlo, el cliente deberá gestionar con anticipación ante Meta (empresa dueña de WhatsApp):

- Cuenta de **Meta Business Manager** verificada con el negocio
- Número de teléfono registrado en la plataforma empresarial de WhatsApp
- Aprobación de mensajes de plantilla (confirmación, cancelación, recordatorio) — _proceso de aprobación de Meta: 7 a 10 días hábiles_

Este proceso no es urgente; puede iniciarse cuando el negocio esté estable y se quiera ampliar los canales de comunicación con los clientes.

---

## 8. Riesgos Identificados y Cómo se Manejan

| Riesgo                                                    | Cómo se maneja                                                                                          |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Reembolsos: las pasarelas no los procesan automáticamente | El administrador los marca manualmente desde el panel; el dinero se devuelve por fuera de la plataforma |
| Usuarios que no se presentan a la cita                    | El sistema los marca automáticamente como "No asistido" sin reembolso                                   |
| Información legal incompleta                              | Se coordina con el cliente antes de la Fase 1 para no retrasar el lanzamiento                           |

---

## 9. Próximos Pasos para Iniciar

1. ✅ Revisión y aprobación de este plan por parte del cliente
2. 📎 Entrega de archivos de identidad visual (logo, colores, tipografías)
3. 📝 Definición de textos legales (términos de uso y política de privacidad)
4. 🗓 Inicio de la Fase 0 – Preparación técnica
5. 💬 Decisión sobre la opción de visualización de redes sociales (Opción A o B) _(puede definirse durante la Fase 0)_
