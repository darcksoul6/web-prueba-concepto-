# Documentación ODD — Casa Ámbar Boutique

Esta carpeta contiene la documentación viva del prototipo visual de Casa Ámbar Boutique, organizada con el método ODD (versión de trabajo **v0.1**). Su objetivo es que cualquier persona que diseñe, desarrolle, revise o cotice la tienda pueda entender **qué se decidió, por qué, cómo funciona y qué falta** sin depender del contexto de una conversación.

## Mapa de documentos

| Documento | Qué responde | Cuándo consultarlo |
| --- | --- | --- |
| [00 · Manifiesto ODD](00-manifiesto-odd.md) | Principios de trabajo, límites y definición de terminado | Al iniciar o retomar el proyecto |
| [01 · Brief de marca y decisiones](01-brief-marca-y-decisiones.md) | Identidad, tono, sistema visual, reglas de negocio y decisiones registradas | Antes de diseñar o cambiar contenido/reglas |
| [02 · Arquitectura de información](02-arquitectura-informacion.md) | Secciones, navegación, componentes, taxonomías, estado y mapeo a WordPress | Al planear plantillas, bloques o modelos de datos |
| [03 · Flujos de usuario](03-flujos-usuario.md) | Recorridos paso a paso, validaciones, errores y accesibilidad | Al implementar o probar interacciones |
| [04 · Estado del prototipo](04-estado-prototipo.md) | Qué está implementado, qué es simulado, evidencia de pruebas y límites conocidos | Antes de cotizar, presentar o continuar |
| [05 · Backlog WordPress + WooCommerce](05-backlog-wordpress-woocommerce.md) | Epics, prioridades, criterios de aceptación, riesgos y datos por confirmar | Al convertir el prototipo en tienda real |
| [06 · Registro de cambios](06-registro-de-cambios.md) | Bitácora de versiones, ajustes y correcciones | Al retomar el trabajo o auditar cambios |

El punto de entrada general del repositorio es el [README principal](../../README.md).

## Convenciones

- **Prototipo:** comportamiento implementado y verificado en `index.html`, `assets/css/styles.css` y `assets/js/app.js`.
- **Simulado:** experiencia recreada en el navegador sin servicio real (pagos, cuenta, envíos, pedidos).
- **Pendiente:** definición o tarea que requiere negocio, contenido real o implementación en WordPress.
- Las decisiones relevantes usan identificadores `D-XXX` en el brief; las tareas de migración usan `WP-XX` en el backlog.
- Los importes se expresan en pesos mexicanos (MXN) y los textos en español de México.
- Los documentos describen la versión **v0.1.0** del prototipo; cualquier cambio de alcance debe reflejarse aquí y en el registro de cambios.

## Resumen del estado

- Prototipo estático completo y navegable, sin dependencias de producción.
- Portada, catálogo de 8 piezas, búsqueda, ficha modal, favoritos, carrito persistente, checkout de 3 pasos, confirmación con WhatsApp, cuenta demo e informativos implementados.
- Validación técnica: sintaxis JavaScript correcta, 117 comprobaciones E2E aprobadas en Edge headless (escritorio y móvil), cero errores de consola y revisión visual de capturas.
- Listo para revisión de negocio y cotización; **no listo para publicar** como tienda real hasta completar el backlog y sustituir datos demo.

## Cómo mantener esta documentación

1. Si cambia una regla de negocio, actualiza el brief y los flujos afectados antes de tocar el código.
2. Si cambia la interfaz o el estado, actualiza `04-estado-prototipo.md` y agrega una entrada en `06-registro-de-cambios.md`.
3. Si una decisión reemplaza a otra, no borres la anterior sin registro: márcala como sustituida y explica el motivo.
4. Mantén los datos demo separados de los datos reales; cuando se confirmen, registra la fuente y la fecha de validación.
