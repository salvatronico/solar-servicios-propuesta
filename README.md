# Solar Servicios Sociales — Propuesta de Renovación Web (UX/UI)

Prototipo funcional, presentación visual (Antes y Después) e informe de diagnóstico para **Solar Servicios Sociales** (Córdoba, Argentina), diseñado con foco en legibilidad, accesibilidad y simplicidad para **personas mayores** y atención de urgencias las 24 horas.

## Vistas incluidas

- **`index.html`** — Prototipo de la nueva web de Solar Servicios Sociales (barra fija 0800-888-2400, botón *Pagar mi cuota*, guía de urgencias 1-2-3, tarjetas de servicios, pestañas de prestadores y formulario simplificado).
- **`presentacion.html`** — Presentación visual panorámica 16:9 con comparativa real *Antes y Después* (PC y celular), pensada para compartir y navegar con flechas, botones o deslizando desde el celular.
- **`propuesta-ux-ui.html`** — Informe escrito con comparativa detallada, plan de trabajo en 4 etapas y botón para guardar como PDF.

## Cómo probar en local

Requiere Node.js 18+:

```bash
node server.mjs
```

Luego abrir en el navegador:

- Prototipo web: `http://127.0.0.1:4173/`
- Presentación 16:9: `http://127.0.0.1:4173/presentacion.html`
- Informe imprimible: `http://127.0.0.1:4173/propuesta-ux-ui.html`

## Contenido editable (`data/content.json`) y reutilización

Todo el contenido editable de `index.html` se hidrata dinámicamente desde `data/content.json`, manteniendo intactos el HTML estático y los datos estructurados para SEO (y como fallback si falla la carga de JSON).

- **`data/content.json`** — Fuente única de verdad para textos, teléfonos, línea 0800, WhatsApp, dirección, horarios, tarjetas, avisos, enlaces y metadatos SEO. Al actualizar `contact.emergency` o `contact.whatsapp`, se propagan en cascada al dock flotante, los canales de contacto, los pasos de urgencia y los botones de acción.
- **`data/content.schema.json`** — Esquema JSON Schema (Draft 2020-12) estándar y reutilizable para validar y generar formularios en una app editora (vía GitHub API) compartida entre **Solar**, **Punilla**, **CAP** y **Boulevard**.

## Modo vista previa en vivo (`?preview=1`)

Para previsualizar cambios en tiempo real dentro de un `<iframe>` desde la app editora externa antes de hacer commit en GitHub, abrir la web con `?preview=1`:

```text
https://salvatronico.github.io/solar-servicios-propuesta/?preview=1
```

Mensajes soportados vía `postMessage`:

- **Web → Editora:**
  - `{ type: "cms:ready", schemaVersion, siteId, currentView }` — Al cargar o responder `cms:ping`.
  - `{ type: "cms:view-changed", viewId }` — Al navegar a otra pantalla dentro del iframe.
  - `{ type: "cms:ack", ok, currentView?, error? }` — Confirmación o error al procesar `cms:update` / `cms:navigate`.
- **Editora → Web:**
  - `{ type: "cms:ping" }` — Solicita `cms:ready`.
  - `{ type: "cms:update", payload }` — Re-renderiza en vivo el JSON completo sin recargar la página ni perder la vista actual.
  - `{ type: "cms:navigate", viewId }` — Abre directamente la pantalla indicada sin modificar el historial.

> En producción (sin `?preview=1`), el listener de `postMessage` no se registra. Para restringir orígenes en producción, definir `site.preview.allowedOrigins` en `data/content.json`.
