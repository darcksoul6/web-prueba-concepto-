# 05 · Backlog WordPress + WooCommerce

Este backlog traduce el prototipo aprobado en tareas Priorizadas para construir una tienda real. Las prioridades son:

- **P0:** imprescindible para abrir la tienda.
- **P1:** importante para la primera versión; puede lanzarse con una alternativa manual temporal.
- **P2:** mejora posterior o crecimiento.

Antes de ejecutar, validar el alcance, presupuesto, proveedores y responsables con negocio.

## 0. Decisiones previas y descubrimiento (P0)

| ID | Tarea | Criterio de aceptación |
| --- | --- | --- |
| WP-01 | Confirmar alcance de la primera versión y fecha objetivo | Alcance firmado por negocio; lista de exclusiones explícita |
| WP-02 | Definir infraestructura: dominio, hosting, certificado SSL, correo transaccional, staging y respaldos | Staging y producción separados, con accesos y respaldos automáticos |
| WP-03 | Confirmar stack: WordPress + WooCommerce, tema hijo o tema de bloques (FSE), plugins permitidos | Decisión registrada; mínimo de plugins y licencias identificadas |
| WP-04 | Confirmar datos reales de marca y operación | Dirección, horarios, WhatsApp, correo, redes, responsables y datos fiscales validados |
| WP-05 | Confirmar catálogo real, precios, stock y fotografías | Lista de productos con variaciones, precios, inventario y derechos de imagen |
| WP-06 | Confirmar reglas de envío | Zonas, costos, umbral de envío gratis, tiempos, paqueterías y proceso de envío por app documentados |
| WP-07 | Confirmar métodos de pago y proveedor | Pasarelas contratadas; método de pago en sucursal definido operativamente |
| WP-08 | Definir política fiscal | Precios con/sin IVA, facturación, moneda y país configurados correctamente |
| WP-09 | Evaluar aviso de privacidad, términos, cookies y derechos ARCO con asesoría legal | Textos definitivos aprobados antes de publicar |
| WP-10 | Definir medición y consentimiento | Herramienta de analítica y banner de cookies/consentimiento configurados |

## 1. Fundaciones del tema (P0)

| ID | Tarea | Criterio de aceptación |
| --- | --- | --- |
| WP-11 | Crear tema hijo de bloques o tema propio con `theme.json` | Tokens de color, tipografía, spacing y estilos globales equivalentes al prototipo |
| WP-12 | Instalar fuentes locales y declarar `@font-face` | Sin peticiones a Google Fonts; licencias de fuentes verificadas |
| WP-13 | Montar template parts de header, footer y menús | Header sticky con logo, navegación, búsqueda, cuenta y carrito; menú móvil funcional |
| WP-14 | Crear patrones/bloques para secciones de portada | Hero, categorías, catálogo, banda de entregas, ficha destacada e historia reutilizables y editables |
| WP-15 | Configurar estilos de botones, tarjetas, badges, formularios y modales | Estados hover, focus, error, disabled y success coherentes con el prototipo |
| WP-16 | Configurar navegación y anclas | Menú principal y footer equivalentes; enlaces de categorías y novedades funcionan |
| WP-17 | Configurar tamaños de imagen y carga diferida | Imágenes responsivas, sin layout shift; hero prioritario |
| WP-18 | Configurar entorno de desarrollo y control de versiones | Repositorio, ramas, despliegue a staging y proceso de rollback |

## 2. Contenido e identidad (P0)

| ID | Tarea | Criterio de aceptación |
| --- | --- | --- |
| WP-19 | Redactar y validar copy definitivo de marca, hero, historia y valores | Textos aprobados por negocio, sin referencias de demostración |
| WP-20 | Producir/optimizar fotografía real de productos, hero, categorías y boutique | Formatos ligeros (WebP/AVIF cuando aplique), recortes consistentes y derechos claros |
| WP-21 | Escribir textos alternativos y metadatos de imágenes | Alt descriptivo en imágenes informativas; decorativas con alt vacío |
| WP-22 | Cargar políticas, FAQ, guía de tallas, envíos y devoluciones en páginas | Contenido legal revisado, fechado y enlazado desde footer/checkout |
| WP-23 | Configurar datos de contacto, horarios, redes y mapa si aplica | Datos reales en header/footer/página de contacto |
| WP-24 | Retirar todo distintivo o texto de “demostración” | Búsqueda de “demo”, “vista previa” y “prototipo” sin resultados visibles |

## 3. Catálogo WooCommerce (P0)

| ID | Tarea | Criterio de aceptación |
| --- | --- | --- |
| WP-25 | Configurar WooCommerce: país México, moneda MXN, impuestos y envío | Ajustes generales correctos; pruebas con pedidos de prueba |
| WP-26 | Crear categorías reales y menú de catálogo | Categorías equivalentes o aprobadas; conteos y navegación funcionales |
| WP-27 | Cargar productos variables con atributo Talla (CH, M, G, XG) y talla única | Variaciones con precio, SKU, inventario y peso cuando aplique |
| WP-28 | Configurar inventario por variación y política de agotados | Stock visible; tallas sin stock deshabilitadas; producto agotado con estado claro |
| WP-29 | Configurar etiquetas/badges de novedad y destacados | “Nuevo” y “Agotado” equivalentes al prototipo |
| WP-30 | Configurar galería de producto y ficha (descripción, características, medidas) | Ficha clara en móvil y escritorio; acordeones o pestañas funcionando |
| WP-31 | Implementar filtros de catálogo y novedades | Filtros por categoría/atributo con estado accesible y conteos correctos |
| WP-32 | Implementar búsqueda de productos | Buscador visible, resultados relevantes y estado sin resultados |
| WP-33 | Configurar productos relacionados/ventas cruzadas si aplica | Relacionados relevantes sin degradar rendimiento |

## 4. Portada y plantillas de contenido (P1)

| ID | Tarea | Criterio de aceptación |
| --- | --- | --- |
| WP-34 | Montar la portada con patrones y productos reales | Todas las secciones del prototipo representadas; sin maquetación rígida |
| WP-35 | Implementar ficha destacada (producto real o patrón destacado) | Galería, tallas, stock y CTA sincronizados con WooCommerce |
| WP-36 | Configurar página “Nosotros” y valores de marca | Contenido editable desde WordPress |
| WP-37 | Configurar categorías con imagen, descripción y SEO | Páginas de categoría útiles e indexables |
| WP-38 | Configurar menú móvil y navegación accesible | Submenús y cierre correctos; foco visible; sin scroll horizontal |
| WP-39 | Configurar 404, resultados de búsqueda y estado sin productos | Páginas con diseño de marca y rutas de recuperación |

## 5. Carrito y checkout (P0/P1)

| ID | Tarea | Criterio de aceptación |
| --- | --- | --- |
| WP-40 | Implementar carrito lateral o página de carrito equivalente | Agregar, cambiar cantidad, eliminar, subtotal y persistencia real de WooCommerce |
| WP-41 | Implementar aviso de envío local gratis | Progreso/mensaje correcto según subtotal; regla reflejada en envío |
| WP-42 | Configurar checkout en 3 pasos o layout equivalente | Entrega/datos → pago → confirmación; móvil usable y accesible |
| WP-43 | Configurar campos y validaciones de contacto y dirección | Campos obligatorios por método; mensajes claros y foco en errores |
| WP-44 | Configurar zonas y métodos de envío | Local, nacional, recolección en boutique y envío por app según reglas reales |
| WP-45 | Configurar regla de envío local gratis desde $1,500 | Se aplica solo a entrega local; verificada con y sin otros productos/cupones |
| WP-46 | Configurar recolección en boutique | Dirección y horario visibles en checkout y correo; sin costo de envío |
| WP-47 | Configurar pago con tarjeta | Pasarela probada en sandbox; 3D Secure si aplica; mensajes de error claros |
| WP-48 | Configurar “Pago en sucursal” | Disponible solo con entrega local/recolección; instrucciones para la clienta y para operación |
| WP-49 | Resolver envío por aplicación | Tarifa base y coordinación por WhatsApp documentadas; evitar cobros erróneos |
| WP-50 | Configurar correos transaccionales | Confirmación, pedido recibido, envío y cancelación con diseño de marca y remitente verificado |
| WP-51 | Implementar página de gracias con enlace a WhatsApp | Mensaje prellenado con folio y resumen; enlace funcional en móvil/escritorio |
| WP-52 | Implementar analítica de ecommerce y consentimiento | Eventos de add_to_cart, begin_checkout, purchase sin datos personales indebidos |
| WP-53 | Probar pedidos reales controlados antes de abrir | Pagos, reembolsos, correos, inventario y envíos validados con pedidos de prueba |

## 6. Cuenta, favoritos y comunicación (P1/P2)

| ID | Tarea | Criterio de aceptación |
| --- | --- | --- |
| WP-54 | Configurar cuenta real de clienta | Registro, acceso, recuperación de contraseña, pedidos y direcciones |
| WP-55 | Definir e implementar favoritos | Lista persistente por cuenta o cookie; opción de compartir/comprar; aviso de privacidad actualizado |
| WP-56 | Configurar WhatsApp Business | Número verificado, mensajes prellenados, horario de atención y respuesta rápida |
| WP-57 | Evaluar automatización de WhatsApp | Si se requiere, definir API/plantillas y proveedor; no bloquear el lanzamiento por ello |
| WP-58 | Configurar suscripción o aviso de nuevas colecciones (si aplica) | Consentimiento explícito, doble opt-in y baja fácil |
| WP-59 | Configurar redes sociales reales | Enlaces verificados a Instagram, Facebook y TikTok |
| WP-60 | Configurar reseñas de productos | Moderación, aviso de privacidad y datos estructurados si se habilitan |

## 7. Legal, seguridad y operación (P0)

| ID | Tarea | Criterio de aceptación |
| --- | --- | --- |
| WP-61 | Publicar aviso de privacidad definitivo | Identidad del responsable, datos tratados, finalidades, transferencias, derechos y contacto |
| WP-62 | Publicar términos, condiciones, cambios y devoluciones | Aprobados por negocio/legal; coherentes con checkout |
| WP-63 | Implementar banner de cookies/consentimiento | Bloqueo previo de scripts no esenciales; preferencias modificables |
| WP-64 | Endurecer seguridad | Actualizaciones, contraseñas robustas, 2FA, WAF si aplica, limitación de intentos de acceso, backups y monitoreo |
| WP-65 | Configurar correo con autenticación | SPF, DKIM y DMARC; entregabilidad verificada |
| WP-66 | Definir proceso de atención y pedidos | Responsable de contestar WhatsApp, preparar pedidos, generar guías y gestionar incidencias |
| WP-67 | Definir proceso de devoluciones y cancelaciones | Flujo operativo y plantillas de comunicación listos |

## 8. QA, accesibilidad, rendimiento y lanzamiento (P0/P1)

| ID | Tarea | Criterio de aceptación |
| --- | --- | --- |
| WP-68 | Pruebas funcionales en navegadores y dispositivos | Chrome, Safari/iOS y Firefox actuales; compra completa en móvil real |
| WP-69 | Auditoría de accesibilidad | Navegación por teclado, lector de pantalla, foco, contraste y formularios; corregir hallazgos críticos |
| WP-70 | Optimización de rendimiento | LCP y CLS saludables; imágenes optimizadas, CSS/JS mínimos, caché configurado |
| WP-71 | SEO técnico y de contenido | Sitemap, robots, títulos, metadescripciones, Open Graph, datos estructurados de producto |
| WP-72 | Integrar pruebas automatizadas al repositorio | Suite E2E de compra y smoke tests de staging versionados |
| WP-73 | Checklist pre-lanzamiento | Pagos sandbox/producción, envíos, correos, legal, backups, analítica y contenido demo eliminados |
| WP-74 | Capacitación al equipo | Manual breve para productos, pedidos, cupones, contenido, devoluciones y pedidos |
| WP-75 | Lanzamiento y seguimiento | DNS/SSL, monitoreo, Search Console, revisión de pedidos reales y plan de mejora continua |

## 9. Fuera de alcance inicial sugerido

- Programa de puntos, membresías o suscripciones complejas.
- Marketplace multi-vendedor.
- Personalización de prendas a medida.
- Internacionalización ni multi-moneda.
- App móvil nativa.
- Automatizaciones avanzadas de marketing o CRM.

## 10. Riesgos y decisiones abiertas

| Riesgo / decisión | Impacto | Acción recomendada |
| --- | --- | --- |
| Tarifas y cobertura de envío no confirmadas | Cobros incorrectos o clientas inconformes | Definir zonas, pesos/dimensiones y transportistas antes de configurar WooCommerce |
| Envío por aplicación con tarifa variable | Fricción en checkout | Mantener base $95 y coordinación por WhatsApp, o integrar cotizador si existe |
| Pago en sucursal sin pasarela nativa | Pedidos falsos o sin pago | Usar método offline de WooCommerce con reglas por zona y confirmación manual; evaluar riesgo |
| Pasarela de pago y comisiones | Impacto en margen y conversión | Cotizar proveedores para México, evaluar meses sin intereses y contracargo |
| Volumen de plugins | Lentitud, conflictos y seguridad | Elegir stack mínimo; justificar cada plugin y mantener actualizaciones |
| Inventario real | Sobreventa | Definir política de descuento de stock, respaldo de inventario y procesos de surtido |
| Contenido legal y protección de datos | Riesgo regulatorio | Revisión con especialista en México antes de abrir |
| WhatsApp Business API | Costo y complejidad | Lanzar con enlace `wa.me`; automatizar solo si el volumen lo justifica |
| Fotografías y fuentes demo | Derechos de uso | Confirmar licencias o producir material propio |
| Alcance creciente | Retrasos | Congelar alcance de la primera versión; registrar nuevas ideas en el backlog |

## 11. Criterios de aceptación globales para producción

- La clienta puede descubrir, filtrar, buscar, elegir talla, comprar, pagar y recibir confirmación en móvil y escritorio sin errores.
- Los costos, impuestos y métodos de envío se calculan correctamente según reglas reales.
- “Pago en sucursal” solo aparece cuando la entrega lo permite, tanto en interfaz como en validación de servidor.
- Los correos transaccionales llegan y el enlace de WhatsApp contiene el pedido correcto.
- El inventario se descuenta y no se puede sobrevender.
- No queda ningún texto, dato, imagen o enlace de demostración.
- Los textos legales están aprobados y publicados.
- La tienda es accesible por teclado, rápida en móvil, segura, respaldada y monitoreada.
- El equipo sabe operar pedidos, envíos, devoluciones y contenido sin depender de desarrollo.
