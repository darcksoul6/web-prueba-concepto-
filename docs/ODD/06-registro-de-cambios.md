# 06 · Registro de cambios

Formato: fecha en ISO 8601 · versión · tipo · descripción. Tipos: `Nuevo`, `Cambio`, `Corrección`, `QA`, `Docs`, `Limpieza`.

## v0.1.0 — 2026-12-17

### Nuevo

- **2026-12-17 · Nuevo · Prototipo visual completo:** creado `index.html` con barra de anuncio, header sticky, hero, categorías, catálogo, banda de entregas, ficha destacada, historia, footer, WhatsApp flotante, toast y siete diálogos nativos.
- **2026-12-17 · Nuevo · Sistema visual:** creado `assets/css/styles.css` con tokens de color y tipografía, componentes editoriales, estados interactivos, responsive mobile-first, breakpoints y `prefers-reduced-motion`.
- **2026-12-17 · Nuevo · Lógica de tienda demo:** creado `assets/js/app.js` con catálogo de 8 piezas, filtros, búsqueda normalizada, ficha modal, galería, stock por talla, favoritos persistentes, carrito persistente y checkout de 3 pasos.
- **2026-12-17 · Nuevo · Checkout y confirmación demo:** métodos de entrega local, nacional, boutique y app; pagos con tarjeta y en sucursal con compatibilidad condicional; validaciones; folio `CA-`; confirmación con resumen y enlace de WhatsApp.
- **2026-12-17 · Nuevo · Cuenta e informativos:** cuenta demo con validación de correo; guía de tallas, cambios y devoluciones, envíos, FAQ y aviso de privacidad de ejemplo.
- **2026-12-17 · Nuevo · Recursos locales:** 8 fuentes `.woff2`, `fonts.css`, 14 imágenes en `assets/img/`, favicon SVG y sprite de iconos inline.
- **2026-12-17 · Nuevo · Documentación ODD:** creados `README.md`, índice ODD, manifiesto, brief y decisiones, arquitectura de información, flujos de usuario, estado del prototipo, backlog WordPress + WooCommerce y este registro.

### Correcciones y ajustes de implementación

- **2026-12-17 · Corrección · Menú móvil visible al cargar:** `.drawer { display: flex }` anulaba el ocultamiento nativo de `<dialog>`; se añadió `dialog:not([open]) { display: none !important; }`.
- **2026-12-17 · Corrección · Atributo `hidden` anulable:** se añadió `[hidden] { display: none !important; }` para estados vacíos, notas y errores.
- **2026-12-17 · Corrección · Toast detrás de diálogos modales:** se implementó `syncToastHost()` para montar el toast dentro del diálogo abierto de nivel superior y devolverlo a `body` al cerrarse.
- **2026-12-17 · Cambio · Hook de stock del spotlight:** el texto de disponibilidad de la ficha destacada se envolvió en `<span data-spot-stock-text>` para permitir su actualización dinámica.
- **2026-12-17 · Cambio · Foco de títulos de checkout:** se añadieron reglas de foco para `.checkout-step h2` y `.confirmation h2`.
- **2026-12-17 · Cambio · Línea pendiente del resumen:** se añadió estilo `.summary-line .summary-pending`.

### QA

- **2026-12-17 · QA · Sintaxis:** `node --check assets/js/app.js` aprobado sin errores.
- **2026-12-17 · QA · Pruebas E2E:** 4 suites con 117 aserciones aprobadas en Edge headless + `playwright-core`, en 1440 × 1000 y 390 × 844; cero errores de consola o `pageerror`.
- **2026-12-17 · QA · Cobertura:** carga e imágenes, sin overflow horizontal, filtros y conteos, búsqueda y sin resultados, ficha y galería, guía de tallas superpuesta, stock máximo, toasts dentro de modal, acción “Ver carrito”, cantidades, subtotal, envío gratis, ficha destacada, persistencia, checkout con las 4 entregas, pago en sucursal/tarjeta, validaciones, confirmación, WhatsApp, cuenta, informativos, responsive móvil y diálogos a pantalla completa.
- **2026-12-17 · QA · Revisión visual:** capturas de escritorio y móvil revisadas; se confirmó la carga de todas las imágenes y la corrección del menú móvil. Las imágenes en blanco de la primera captura se debieron al `loading="lazy"` durante la captura, no a recursos faltantes.
- **2026-12-17 · QA · Ajustes de prueba:** se corrigieron expectativas del script temporal para mayúsculas de “TOTAL”, coordenada `y` del toast y lectura del resumen en confirmación; no fueron defectos del producto.

### Limpieza

- **2026-12-17 · Limpieza · Archivos temporales:** eliminados `.tmp-test/` (scripts, `node_modules` y capturas), `assets/_cand/` (imágenes candidatas) y `assets/css/fonts-google.css`.

## Plantilla para próximas entradas

```markdown
## vX.Y.Z — AAAA-MM-DD

### Nuevo
- **AAAA-MM-DD · Nuevo · Título:** descripción breve del cambio y su motivo.

### Cambio
- **AAAA-MM-DD · Cambio · Título:** qué cambió y qué documento/flujo se actualizó.

### Corrección
- **AAAA-MM-DD · Corrección · Título:** síntoma, causa y solución.

### QA
- **AAAA-MM-DD · QA · Prueba:** entorno, alcance y resultado.
```
