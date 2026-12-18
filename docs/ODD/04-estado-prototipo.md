# 04 · Estado del prototipo

**Versión:** v0.1.0 · **Fecha de corte:** 2026-12-17 · **Estado:** prototipo interactivo completo para revisión y cotización; no apto para publicación como tienda real.

## 1. Resumen

El prototipo reproduce la experiencia completa de compra en un navegador moderno sin backend ni dependencias de producción: descubrimiento, catálogo, búsqueda, ficha de producto, favoritos, carrito persistente, checkout con validaciones y confirmación con enlace a WhatsApp. La identidad visual está aplicada en todos los estados, incluidos modales, drawers, errores, carga vacía y móvil.

## 2. Arquitectura técnica

| Capa | Implementación |
| --- | --- |
| Marcado | `index.html` semántico con sprite SVG inline y siete `<dialog>` nativos |
| Estilos | `assets/css/styles.css` con tokens CSS, mobile-first, componentes y 7 breakpoints |
| Tipografías | `assets/css/fonts.css` + 8 archivos `.woff2` locales |
| Lógica | `assets/js/app.js` en IIFE, JavaScript vanilla, sin librerías |
| Persistencia | `localStorage` con `try/catch`, validación y límites de stock |
| Construcción | Ninguna; no hay `package.json`, bundler ni paso de compilación |
| Recursos | 14 imágenes JPG, favicon SVG, iconos SVG inline |

### Archivos principales

| Archivo | Tamaño | Líneas aprox. | Responsabilidad |
| --- | --- | --- | --- |
| `index.html` | 40.6 KB | 596 | Estructura, contenido estático, diálogos, SVG y hooks |
| `assets/css/styles.css` | 85.8 KB | 4,963 | Tokens, secciones, componentes, estados, responsive y accesibilidad |
| `assets/css/fonts.css` | 1.5 KB | 63 | Declaraciones `@font-face` |
| `assets/js/app.js` | 92.5 KB | 2,267 | Datos demo, estado, renderizado, eventos, validaciones y persistencia |
| `assets/fonts/` | 8 archivos | — | Cormorant Garamond (4) y Manrope (4) |
| `assets/img/` | 14 archivos | — | Productos, categorías, hero y nosotros |
| `assets/favicon.svg` | — | — | Favicon de marca |

La documentación está en `docs/ODD/` y el punto de entrada en `README.md`.

## 3. Implementado en el prototipo

### 3.1 Experiencia visual

- Barra de anuncio, header sticky, logo SVG de marca, navegación de escritorio y menú móvil.
- Hero editorial con imagen en arco, chips y tarjeta de beneficios.
- Sección de categorías con 6 tarjetas fotográficas, numeración y conteos.
- Catálogo con 8 piezas, filtros, badges, selección de talla, favoritos y estados de stock/agotado.
- Banda oscura de métodos de entrega con 4 opciones.
- Ficha destacada de Vestido Lirio con galería de 4 vistas, tallas, stock, CTA, métodos de pago y acordeones.
- Sección de historia de marca con valores y CTA a la boutique.
- Footer con contacto, horarios, redes (marcadores), ayuda, pagos y enlace de privacidad.
- Botón flotante de WhatsApp y toast global.

### 3.2 Funcionalidad JavaScript

- Catálogo filtrable con conteos y estado activo sincronizado entre chips, categorías y enlaces de navegación.
- Búsqueda normalizada por nombre, categoría, descripción y detalles; sugerencias, búsquedas populares y estado sin resultados.
- Ficha modal dinámica con galería, tallas, stock, guía de tallas superpuesta, agregar y comprar ahora.
- Ficha destacada sincronizada con el mismo modelo de producto y stock.
- Favoritos persistentes con validación de IDs.
- Carrito persistente: agregar, máximo por stock, incrementar, decrementar, eliminar, subtotal, progreso de envío local gratis, estado vacío y contador.
- Toast con estilos de éxito/error, acción opcional “Ver carrito”, cierre manual y tiempo de vida; se reubica dentro del diálogo abierto superior.
- Checkout en modal de 3 pasos:
  - Entrega: local, nacional, boutique y app; dirección condicional; notas y resumen dinámico.
  - Pago: tarjeta con formato y validación; pago en sucursal condicionado a entrega local/boutique.
  - Confirmación: folio demo, instantánea del pedido, vaciado de carrito, WhatsApp y “Seguir comprando”.
- Cuenta demo con validación de correo y aviso de que no se crea cuenta real.
- Centro de información con cinco contenidos: tallas, devoluciones, envíos, FAQ y privacidad.
- Gestión de diálogos: `showModal`, bloqueo de scroll, cierre por botón/backdrop/Esc y sincronización del host de toasts.
- Enlace “Seguir comprando” desde confirmación: cierra checkout y desplaza al catálogo.

### 3.3 Accesibilidad y movimiento

- Skip link, landmarks semánticos, `aria-labelledby`, `aria-label`, `aria-pressed`, `aria-invalid`, `aria-live` y `role="status"`.
- Foco al título del paso de checkout y al primer campo con error; foco inicial en búsqueda y cuenta.
- Cierre nativo con Escape; retorno de foco del navegador al cerrar diálogos.
- `@media (prefers-reduced-motion: reduce)` para desactivar animaciones y desplazamientos suaves.
- Estados de foco visibles con color de alto contraste.

### 3.4 Responsive

- Base mobile-first. Breakpoints máximos: 1240, 1080, 980, 900, 760, 620 y 420 px.
- Verificado en viewport móvil 390 × 844 sin scroll horizontal.
- Menú como drawer izquierdo; carrito como drawer derecho; ficha y checkout a pantalla completa en móvil.
- Catálogo en 2 columnas en móvil.

## 4. Simulado o no implementado

| Elemento | Estado real |
| --- | --- |
| Pagos | Simulados; no hay pasarela ni cargo; los datos de tarjeta son demo |
| Pedidos | Solo en memoria durante la confirmación; no se guardan en servidor |
| Folio | Generado con los últimos 6 dígitos de `Date.now()`; puede repetirse y no es consecutivo |
| Envíos | Costos y tiempos fijos de demostración; sin cálculo por zona, peso o transportista |
| Envío por app | Tarifa base $95; la diferencia se coordina manualmente por WhatsApp |
| WhatsApp | Enlace `wa.me` con mensaje prellenado; no envía mensajes automáticamente |
| Inventario | Stock estático por talla; no se descuenta ni reserva |
| Cuenta | Sin autenticación real, contraseña, historial ni direcciones guardadas |
| Favoritos | Solo en el navegador local |
| Correos / SMS | No existen |
| Impuestos / facturación | No implementados; precios sin desglose fiscal |
| Analítica | No instalada |
| Legal | Textos de ejemplo, no revisados legalmente |
| Redes sociales | Enlaces genéricos a los sitios principales, no a cuentas reales |

## 5. Evidencia de validación

### 5.1 Sintaxis

- `node --check assets/js/app.js` → sin errores (Node.js v24.19.0).

### 5.2 Pruebas E2E

Herramienta temporal: Microsoft Edge headless + `playwright-core` sobre un servidor estático local. Se ejecutaron 4 suites con **117 aserciones aprobadas y 0 fallos**, sin errores de consola ni `pageerror`.

| Suite | Entorno | Qué cubrió |
| --- | --- | --- |
| A · Catálogo y carrito | Escritorio 1440 × 1000 | Carga de 8 piezas e imágenes, sin overflow, filtros y categorías, búsqueda y sin resultados, ficha modal, galería, guía de tallas superpuesta, doble agregado y stock máximo, toast de error dentro de la ficha, acción “Ver carrito”, cantidades, eliminar, subtotal, envío gratis, ficha destacada, “Comprar ahora” y persistencia tras recarga |
| B1 · Checkout con sucursal | Escritorio 1440 × 1000 | Apertura desde carrito, resumen local $950, validación de entrega y foco, pago con tarjeta demo, pago en sucursal, cambio a nacional y deshabilitado de sucursal, cambio a boutique sin dirección, confirmación con folio y WhatsApp, total $890, carrito vaciado, estado vacío |
| B2 · Cuenta, tarjeta y app | Escritorio 1440 × 1000 | Validación de cuenta demo, informativos de tallas y privacidad, envío por app $95 y total $1,075, regreso a local, validación de tarjeta (4 errores), formato automático, confirmación con tarjeta y total $1,040, “Seguir comprando” |
| C · Móvil | 390 × 844, táctil | Sin overflow horizontal, nav de escritorio oculta, todas las imágenes cargan, menú móvil, catálogo en 2 columnas, ficha a pantalla completa, carrito y checkout a pantalla completa, checkout sin overflow |

### 5.3 Revisión visual

Se revisaron capturas de página completa de escritorio y móvil, menú móvil, búsqueda, ficha de producto, toast dentro de la ficha, carrito con líneas y vacío, checkout en pasos de entrega, pago, errores, confirmación y vistas móviles. Se confirmó:

- La composición editorial se mantiene en escritorio y móvil.
- Todas las imágenes del catálogo cargan; las que aparecían en blanco en una captura inicial eran un efecto de la carga diferida durante la captura, no un recurso roto.
- El menú móvil cerrado ya no aparece al cargar (corrección `dialog:not([open])`).
- Los toasts son visibles por encima de la ficha modal.
- Los diálogos de checkout y confirmación caben y hacen scroll correctamente en 390 × 844.

Las capturas y scripts de prueba fueron temporales y se retiraron del entregable.

### 5.4 Defectos encontrados y corregidos durante QA

| Hallazgo | Corrección |
| --- | --- |
| `#mobileMenu` se mostraba cerrado por `.drawer { display:flex }` | Regla `dialog:not([open]) { display: none !important; }` |
| Utilidades de layout podían anular `hidden` | Regla `[hidden] { display: none !important; }` |
| Un toast en `body` quedaba detrás de un `<dialog>` modal | `syncToastHost()` reubica el toast en el diálogo superior |
| El texto de stock del spotlight no tenía hook de actualización | Se añadió `<span data-spot-stock-text>` en `index.html` |
| Foco de títulos de checkout sin estilo consistente | Reglas de foco para `.checkout-step h2` y `.confirmation h2` |
| Estilo pendiente de línea de resumen | Regla `.summary-line .summary-pending` |
| Ajustes en aserciones de prueba (mayúsculas de “TOTAL”, coordenada `y` y resumen de confirmación) | Corregidas en el script temporal; no eran defectos del producto |

## 6. Limitaciones conocidas

- **Navegadores:** validado solo en Chromium (Edge). No se probó en Safari/iOS, Firefox ni dispositivos físicos; depende de `<dialog>` y `showModal()`, disponibles en navegadores modernos.
- **Persistencia:** carrito y favoritos son locales al navegador/perfil; no se sincronizan entre dispositivos. En modo privado o con almacenamiento bloqueado se degrada a memoria.
- **Inventario:** no se descuenta stock al comprar; dos pestañas pueden ver estados distintos hasta recargar.
- **Datos de pago:** se capturan y validan en cliente; no deben usarse datos reales en el prototipo.
- **Seguridad:** no hay backend, CSP, rate limiting, sanitización de servidor ni protección CSRF porque no hay envío de datos; todo eso es obligatorio en producción.
- **Contenido:** precios, textos, fotografías, redes, horarios y políticas son demo; confirmar derechos, exactitud y revisión legal.
- **Pruebas automatizadas:** no se incluyen en el entregable; si el proyecto continúa, conviene versionar una suite Playwright y pruebas de accesibilidad.
- **Accesibilidad:** quedan pendientes auditoría formal (axe/WAVE), prueba con lector de pantalla y revisión de contraste medida.
- **Rendimiento:** imágenes JPG sin formatos modernos ni `srcset`; el CSS es extenso y no está minificado. Medir y optimizar al implementar el tema.
- **SEO:** el prototipo es una sola página; faltan metadatos sociales, datos estructurados de producto, sitemap y contenido indexable real.

## 7. Cómo continuar

1. Revisar y validar con negocio los datos demo y el backlog priorizado.
2. Confirmar alcance de la primera versión de WordPress + WooCommerce (catálogo, pagos, envíos, cuenta, contenido).
3. Montar un entorno de staging, implementar el tema y migrar contenido real.
4. Versionar pruebas E2E y de accesibilidad dentro del proyecto.
5. Sustituir todos los textos legales y datos de contacto antes de publicar.

Ver [05 · Backlog WordPress + WooCommerce](05-backlog-wordpress-woocommerce.md) y [06 · Registro de cambios](06-registro-de-cambios.md).
