# Solar Servicios Sociales — Web App Móvil Guiada

Web app mobile-first y minimalista para **Solar Servicios Sociales** (Córdoba, Argentina), pensada especialmente para **personas mayores**, optimizada para SEO local y preparada para editarse desde `gestor-web-app` vía GitHub API.

## Vistas incluidas

- **`index.html`** — Web app móvil guiada (bienvenida fotográfica, navegación paso a paso, dock fijo de Siniestros 24 hs `0800-888-2400` y WhatsApp, afiliación, sepelios, salud, seguros, pagos y contacto).
- **`clasica.html`** — Copia de la versión web clásica (`noindex, follow`) conservada para comparación.

## Cómo probar en local

Requiere Node.js 18+:

```bash
node server.mjs
```

Luego abrir en el navegador:

- Web móvil guiada: `http://127.0.0.1:4173/`
- Versión web clásica: `http://127.0.0.1:4173/clasica.html`

## Auditoría de seguridad local

Ejecutá este chequeo antes de cada `git push` (valida CSP, `Referrer-Policy`, `target="_blank"`, `<iframe>` sandbox, `http://` inseguros, secretos filtrados, `postMessage`, límites de formularios, `content.schema.json` y referencias rotas):

```bash
node scripts/security-audit.mjs
```

## Contenido editable (`data/content.json`) y reutilización

Todo el contenido editable de `index.html` se hidrata dinámicamente desde `data/content.json`, manteniendo intactos el HTML estático y los datos estructurados para SEO (y como fallback si falla la carga de JSON).

- **`data/content.json`** — Fuente única de verdad para textos, teléfonos, línea 0800, WhatsApp, dirección, horarios, promociones, tarjetas, avisos, enlaces y metadatos SEO. Al actualizar `contact.emergency` o `contact.whatsapp`, se propagan en cascada al dock flotante, los canales de contacto, los pasos de urgencia y los botones de acción.
- **`data/content.schema.json`** — Esquema JSON Schema (Draft 2020-12, `v1.1.0`) estándar y reutilizable para validar y generar formularios en una app editora (vía GitHub API) compartida entre **Solar**, **Punilla**, **CAP** y **Boulevard**.

## Modo vista previa en vivo (`?preview=1`)

Para previsualizar cambios en tiempo real dentro de un `<iframe>` desde la app editora externa antes de hacer commit en GitHub, abrir la web con `?preview=1`:

```text
https://salvatronico.github.io/solar-servicios-propuesta/?preview=1
```

Mensajes soportados vía `postMessage`:

- **Web → Editora:**
  - `{ type: "cms:ready", schemaVersion, siteId, currentView }` — Al cargar o responder `cms:ping`.
  - `{ type: "cms:view-changed", viewId }` — Al navegar a otra pantalla dentro del iframe.
  - `{ type: "cms:ack", ok, currentView?, error? }` — Confirmación o error al procesar `cms:update`, `cms:navigate`, `cms:open-promotions` o `cms:close-promotions`.
- **Editora → Web:**
  - `{ type: "cms:ping" }` — Solicita `cms:ready`.
  - `{ type: "cms:update", payload }` — Re-renderiza en vivo el JSON completo (máx. 150 KB, 50 vistas, 30 ítems en portada/promociones, 30 bloques y 12 acciones por vista) sin recargar la página ni perder la vista actual. Si llega un payload legado sin `promotions` o `dockMode`, se conservan los de la web.
  - `{ type: "cms:navigate", viewId }` — Abre directamente la pantalla indicada sin modificar el historial.
  - `{ type: "cms:open-promotions", promoId? }` — Abre la ventana flotante de Promociones (opcionalmente destacando un `promoId`).
  - `{ type: "cms:close-promotions" }` — Cierra la ventana flotante de Promociones.

> En producción (sin `?preview=1`), el listener de `postMessage` no se registra. Con `?preview=1`, **solo** se aceptan mensajes de `event.source === window.parent` y orígenes explícitamente declarados en `site.preview.allowedOrigins` de `data/content.json` (y `http://localhost` / `http://127.0.0.1` en desarrollo); `origin === "null"` y orígenes `https://` arbitrarios se rechazan siempre.
