# Casa Ámbar Boutique — Prototipo visual interactivo

Prototipo de tienda en línea de alta fidelidad para **Casa Ámbar Boutique**, una boutique de moda con identidad editorial cálida, enfoque mobile-first y flujo completo de descubrimiento, carrito y checkout de demostración.

> **Vista previa, no tienda en producción.** No hay backend, pagos reales, envíos, correos ni cuentas reales. Los datos de contacto, precios, existencias y políticas son de ejemplo y deben validarse antes de publicar.

## Cómo verlo

No requiere instalación, compilación ni dependencias. Sirve la carpeta con cualquier servidor estático:

```bash
python -m http.server 8080
```

Abre `http://localhost:8080/`. También puede abrirse `index.html` directamente en un navegador moderno con soporte de `<dialog>`.

## Qué incluye

- **Portada completa:** barra de anuncio, header sticky, hero editorial, categorías, catálogo filtrable, banner de formas de entrega, ficha destacada, historia de marca y footer.
- **Catálogo demo de 8 piezas:** filtros por categoría y novedades, selección de talla por tarjeta, favoritos persistentes, estados de stock y producto agotado.
- **Buscador:** búsqueda sin distinción de acentos ni mayúsculas, sugerencias populares, estado sin resultados y apertura directa de la ficha.
- **Ficha de producto en modal:** galería de cuatro vistas, selección de talla con stock, guía de tallas superpuesta, agregar al carrito y comprar ahora.
- **Carrito lateral:** cantidades con límite de stock, eliminar líneas, subtotal, progreso de envío local gratis, estado vacío y persistencia en `localStorage`.
- **Checkout demo de 3 pasos:** entrega, pago y confirmación; 4 métodos de entrega, 2 métodos de pago, validación de formularios y tarjeta, resumen dinámico y mensaje de pedido para WhatsApp.
- **Cuenta demo:** validación de correo e inicio de sesión simulado, sin autenticación real.
- **Centro de información:** guía de tallas, cambios y devoluciones, envíos y entregas, preguntas frecuentes y aviso de privacidad de ejemplo.
- **Diseño responsive y accesible:** mobile-first, diálogos nativos, foco gestionado en checkout, `aria-live`, navegación por teclado, `prefers-reduced-motion` y fuentes auto-hospedadas.

## Datos demo clave

| Dato | Valor de demostración |
| --- | --- |
| Marca | Casa Ámbar Boutique |
| Colección | Otoño / Invierno 2026 |
| Dirección | Av. Madero 245, Col. Centro, Ciudad de México, C.P. 06000 |
| Horario | Lun–Vie 11:00–20:00 · Sáb 11:00–18:00 |
| WhatsApp | `525548219036` (`https://wa.me/525548219036`) |
| Moneda | MXN |
| Envío local | $60; gratis desde $1,500 |
| Paquetería nacional | $180 |
| Recolección en boutique | Sin costo |
| Envío por aplicación | Desde $95 (tarifa base) |
| Pago en sucursal | Solo entrega local o recolección en boutique |
| Devoluciones | Hasta 30 días naturales, con condiciones |
| Almacenamiento | `casa-ambar-cart-v1`, `casa-ambar-wishlist-v1` |

Los datos completos de productos, stock y reglas están en [docs/ODD/04-estado-prototipo.md](docs/ODD/04-estado-prototipo.md) y [docs/ODD/01-brief-marca-y-decisiones.md](docs/ODD/01-brief-marca-y-decisiones.md).

## Estructura del proyecto

```text
.
├── index.html                  # Prototipo completo y plantilla de diálogos
├── README.md
├── assets/
│   ├── favicon.svg
│   ├── css/
│   │   ├── fonts.css           # Declaraciones @font-face locales
│   │   └── styles.css          # Sistema visual, componentes y responsive
│   ├── fonts/                  # 8 archivos .woff2 (Cormorant Garamond y Manrope)
│   ├── img/                    # 14 imágenes del prototipo
│   └── js/
│       └── app.js              # Lógica vanilla: catálogo, carrito y checkout
└── docs/
    └── ODD/                    # Documentación viva del prototipo
```

## Flujos principales

1. **Descubrir:** hero → categorías → catálogo → filtros o buscador.
2. **Elegir:** tarjeta de producto o ficha modal → talla → favorito o agregar al carrito.
3. **Revisar:** carrito lateral → cantidades y subtotal → finalizar compra.
4. **Comprar:** entrega → datos de contacto y dirección → pago → confirmación.
5. **Confirmar:** folio demo `CA-XXXXXX`, resumen del pedido y enlace a WhatsApp con el mensaje prellenado.

El detalle de cada flujo está en [docs/ODD/03-flujos-usuario.md](docs/ODD/03-flujos-usuario.md).

## Documentación ODD

La carpeta `docs/ODD/` concentra el brief, las decisiones, la arquitectura de información, el estado real del prototipo y el backlog para WordPress + WooCommerce:

- [Índice de documentación ODD](docs/ODD/README.md)
- [00 · Manifiesto ODD](docs/ODD/00-manifiesto-odd.md)
- [01 · Brief de marca y decisiones](docs/ODD/01-brief-marca-y-decisiones.md)
- [02 · Arquitectura de información](docs/ODD/02-arquitectura-informacion.md)
- [03 · Flujos de usuario](docs/ODD/03-flujos-usuario.md)
- [04 · Estado del prototipo](docs/ODD/04-estado-prototipo.md)
- [05 · Backlog WordPress + WooCommerce](docs/ODD/05-backlog-wordpress-woocommerce.md)
- [06 · Registro de cambios](docs/ODD/06-registro-de-cambios.md)

## Validación realizada

- `node --check assets/js/app.js` sin errores de sintaxis.
- Pruebas E2E en Microsoft Edge headless (Chromium) con `playwright-core` en viewports de 1440 × 1000 y 390 × 844.
- 4 suites y 117 comprobaciones aprobadas: catálogo, filtros, búsqueda, ficha, carrito, persistencia, checkout con los 4 métodos de entrega, pagos, confirmación, WhatsApp, cuenta, informativos, responsive sin overflow horizontal y carga de imágenes.
- Cero errores de consola o `pageerror` durante las pruebas.
- Revisión visual de capturas de escritorio y móvil.

Las pruebas y capturas fueron herramientas temporales de QA y no forman parte del entregable final.

## Alcance y siguientes pasos

Este prototipo sirve para validar dirección visual, contenidos, flujos y reglas comerciales antes de implementar la tienda real. El siguiente paso es la migración a **WordPress + WooCommerce** siguiendo el [backlog](docs/ODD/05-backlog-wordpress-woocommerce.md): productos variables con inventario real, pasarelas de pago, zonas de envío, correos transaccionales, cuenta de clienta, avisos legales definitivos y pruebas en staging.

## Notas de uso

- Los enlaces de Instagram, Facebook y TikTok son marcadores de ejemplo y deben sustituirse por las cuentas reales.
- Las fotografías, textos y políticas son material de demostración; confirma derechos de uso y contenido legal antes de publicar.
- El botón de WhatsApp abre `wa.me` con un mensaje prellenado; no envía mensajes automáticamente ni requiere API de WhatsApp Business.
