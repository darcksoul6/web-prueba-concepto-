# 03 · Flujos de usuario

Este documento describe los recorridos implementados en el prototipo, sus reglas, estados de error y comportamiento accesible. Sirve como guía de prueba y como base para replicar la experiencia en WordPress + WooCommerce.

## 1. Mapa general de flujos

```text
Home
 ├─ Categoría ──────────────┐
 ├─ Menú “Nuevas Colecciones”┤
 ├─ Buscar ──────────────────┼─→ Catálogo filtrado ─→ Ficha de producto ─→ Carrito ─→ Checkout ─→ Confirmación
 └─ Catálogo ────────────────┘         │                    │
                                       │                    ├─→ Favoritos
                                       └─→ Ficha destacada ─┴─→ “Comprar ahora” ─→ Checkout
```

## 2. Descubrimiento y navegación

### 2.1 Portada

1. La visitante entra y ve barra de anuncio, header, hero con colección, beneficios y categorías.
2. Puede ir a “Ver catálogo”, “Descubrir novedades” (aplica filtro `nuevo` y lleva al catálogo), una categoría o usar búsqueda/carrito/cuenta.
3. El header sticky mantiene las acciones accesibles al hacer scroll.

### 2.2 Menú móvil

1. Tocar el botón de menú abre `#mobileMenu` desde la izquierda y bloquea el scroll.
2. Los enlaces cierran el menú; “Nuevas Colecciones” además aplica el filtro de novedades al llegar al catálogo.
3. “Mi cuenta” abre la cuenta demo; el botón de WhatsApp abre `wa.me` en una pestaña nueva.

### 2.3 Categorías

1. Cada tarjeta muestra nombre, número y conteo de piezas.
2. Al tocar una categoría se aplica el filtro correspondiente, se actualizan chips y conteos y se desplaza la vista al catálogo.
3. La tarjeta de la categoría activa se marca con estado visual y `aria-pressed="true"`.

## 3. Catálogo y filtros

1. Al cargar se muestran las 8 piezas y “Mostrando 8 piezas”.
2. Los chips (`Todo`, `Vestidos`, `Blusas`, `Pantalones`, `Abrigos`, `Accesorios`, `Novedades`) muestran su conteo y alternan `aria-pressed`.
3. Al filtrar se vuelve a renderizar la grilla y se conserva la talla seleccionada por producto cuando sigue disponible.
4. Estados especiales:
   - Producto agotado: tarjeta marcada, botón deshabilitado con texto “Agotado”.
   - Talla sin stock: botón de talla deshabilitado y no seleccionable.
   - Stock máximo en carrito: el botón de agregar se deshabilita y muestra “Máximo en carrito”.
5. Cada tarjeta permite: abrir ficha, seleccionar talla, agregar al carrito y alternar favorito.

## 4. Búsqueda

1. Abrir búsqueda enfoca el campo (`#searchInput`).
2. Sin texto se muestran chips populares y sugerencias.
3. Al escribir se normalizan mayúsculas y acentos y se listan resultados que coinciden en nombre, categoría, descripción o detalles.
4. Si no hay resultados se muestra un estado vacío con opción de limpiar/probar otra búsqueda.
5. Elegir un chip popular rellena el campo, ejecuta la búsqueda y devuelve el foco al input.
6. Elegir un resultado cierra el buscador y abre la ficha del producto.
7. Esc, el botón de cierre o el backdrop cierran el buscador.

## 5. Ficha de producto

### 5.1 Apertura

Se abre desde la tarjeta (botón o imagen), desde un resultado de búsqueda o desde la miniatura de una línea del carrito. El diálogo se rellena dinámicamente y se abre con `showModal()`.

### 5.2 Contenido y acciones

- Galería con cuatro vistas: **Frontal**, **Detalle**, **Textura**, **Caída**. Las miniaturas cambian la vista principal y la leyenda.
- Nombre, categoría, badge, precio, descripción y línea de stock.
- Selector de tallas: solo las tallas con stock > 0 son seleccionables; las agotadas están deshabilitadas.
- Al cambiar de talla se actualiza el detalle de stock (“Quedan N piezas en talla X”) y el estado del botón de agregar.
- “Guía de tallas” abre `#infoDialog` encima de la ficha sin cerrarla.
- **Agregar al carrito:** suma una unidad si hay stock; si se alcanzó el máximo, muestra toast de error dentro del diálogo.
- **Comprar ahora:** agrega la unidad (si es posible) y abre el checkout; la ficha se cierra.
- Acordeones de características y envíos/devoluciones.

### 5.3 Reglas de stock

- El máximo por línea es el stock de esa talla.
- `Vestido Ámbar` no permite agregar (agotado).
- Tallas con stock 0 se muestran deshabilitadas.

## 6. Ficha destacada (sección `#ficha`)

1. Muestra Vestido Lirio con galería de cuatro vistas y tallas CH/M/G/XG (M preseleccionada).
2. Cambiar talla actualiza `spotlightStockDetail` y la disponibilidad.
3. “Agregar al carrito” usa la talla activa; “Comprar ahora” agrega y abre el checkout.
4. Las acciones comparten reglas de stock y carrito con la ficha modal.

## 7. Favoritos

- El corazón de cada tarjeta alterna el estado de favorito y se sincroniza con el almacenamiento `casa-ambar-wishlist-v1`.
- Los favoritos persisten al recargar; si el almacenamiento contiene IDs inválidos se descartan.
- En el prototipo no existe una vista dedicada de favoritos.

## 8. Carrito

### 8.1 Agregar

- Desde tarjeta, ficha modal, ficha destacada, “Comprar ahora” o toast.
- Cada alta exitosa actualiza el contador del header, el carrito y el almacenamiento; muestra un toast con la pieza agregada.
- Si se intenta superar el stock, se muestra un error y no se modifica el carrito.
- El toast de éxito puede ofrecer la acción “Ver carrito”, que abre el drawer.

### 8.2 Drawer

- Lista de líneas con imagen, nombre, categoría, talla, precio unitario, cantidad y subtotal de línea.
- Controles `−` / `+` con límites de stock; eliminar línea con ícono de basura.
- Barra de progreso hacia envío local gratis ($1,500):
  - Si falta: “Te faltan $X para tener envío local gratis.”
  - Si se alcanza: “Tu envío local es gratis.”
- Pie con subtotal, nota de que el envío se calcula al elegir entrega, “Finalizar compra” y “Seguir comprando”.
- Estado vacío con ilustración/ícono, mensaje y CTA “Explorar catálogo” que cierra el carrito y lleva al catálogo.
- Persistencia: al recargar se restauran las líneas válidas y se recalcula el contador.

## 9. Checkout

Se abre desde “Finalizar compra” (con carrito no vacío) o desde “Comprar ahora”. Es un modal de 3 pasos con resumen lateral; en móvil ocupa toda la pantalla. El encabezado muestra “Vista previa” y el botón de cierre. Si se cierra, el carrito permanece.

### Paso 1 · Entrega

1. Se elige uno de los cuatro métodos. El valor inicial es **Entrega local a domicilio**.
2. El formulario cliente viene precargado con datos demo:
   - Mariana López · 55 4821 9036 · mariana@correo.com.
   - Dirección: Av. Madero 245, Col. Centro, CDMX, 06000.
3. Métodos:
   - **Local:** pide dirección completa; $60 o gratis desde $1,500.
   - **Nacional:** pide dirección completa; $180; aviso de guía.
   - **Boutique:** oculta campos de dirección; muestra dirección y horario; envío sin costo.
   - **App:** pide dirección completa; base $95; aviso de que la tarifa final se coordina.
4. El resumen lateral se actualiza en tiempo real con subtotal, etiqueta de envío, total y nota.
5. “Continuar a pago” valida:
   - Nombre ≥ 3 caracteres.
   - Teléfono con al menos 10 dígitos.
   - Correo con formato válido.
   - Si la entrega no es boutique: calle ≥ 4, colonia/ciudad/estado ≥ 2 y CP de 5 dígitos.
6. Si hay errores: se marcan campos con `.has-error`, se muestra el mensaje, se asigna `aria-invalid` y el foco va al primer campo con error. Al escribir se limpia el error del campo.
7. “Volver al carrito” cierra el checkout y abre el carrito.

### Paso 2 · Pago

1. Se eligen opciones:
   - **Tarjeta de crédito o débito:** formulario con número, nombre, vencimiento y CVC.
   - **Pago en sucursal:** solo habilitado si la entrega es local o boutique.
2. Si la entrega cambia a nacional o app, “Pago en sucursal” queda deshabilitado y el pago activo vuelve a tarjeta.
3. Campos de tarjeta:
   - Número: solo dígitos, agrupado en bloques de 4; se valida longitud de 15 o 16 dígitos.
   - Nombre: mínimo 3 caracteres.
   - Vencimiento: formato `MM/AA`, mes 01–12.
   - CVC: 3 o 4 dígitos.
4. Los datos demo de tarjeta son `4242 4242 4242 4242`, `12/29`, `123`; no se realiza ningún cargo.
5. “Volver a entrega” conserva los datos capturados.
6. “Confirmar pedido” valida el pago; si hay errores, los marca y enfoca el primero. Si “Pago en sucursal” no es compatible, muestra error y regresa a tarjeta.

### Paso 3 · Confirmación

1. Se genera un folio demo `CA-` + últimos 6 dígitos de la marca de tiempo.
2. Se guarda una instantánea del pedido (líneas, subtotal, envío, total, entrega, pago, datos del cliente y últimos 4 dígitos si es tarjeta) para mostrar la confirmación.
3. El carrito se vacía y se persiste vacío; el contador vuelve a 0.
4. La confirmación muestra:
   - Saludo con el primer nombre (“¡Gracias, Mariana!”).
   - Folio y aviso de que no hubo cargo ni mensaje real.
   - Tarjeta con entrega, pago y datos de contacto.
   - Lista “¿Qué sigue?” adaptada al pago (tarjeta o sucursal).
   - Total de demostración.
   - Botones “Seguir comprando” (cierra y lleva al catálogo) y “Enviar pedido por WhatsApp”.
5. El enlace de WhatsApp apunta a `https://wa.me/525548219036?text=...` con mensaje codificado que incluye folio, piezas, subtotal, envío, total, entrega, pago, cliente, dirección (si no es boutique) y notas.
6. El resumen lateral conserva la instantánea del pedido; no se puede volver a pasos anteriores después de confirmar.
7. Cerrar el checkout después de confirmar deja el carrito vacío y el catálogo disponible.

### Resumen lateral

- Muestra piezas del pedido, subtotal, línea de envío o recolección, total, nota de pedido de demostración y sello de pago seguro.
- En la confirmación cambia la nota a “Pedido de demostración #CA-… No se realizó ningún cargo”.

## 10. Cuenta demo

1. Se abre desde el ícono de cuenta (escritorio) o “Mi cuenta” (menú móvil).
2. El formulario solo pide correo electrónico.
3. Correo vacío o inválido: borde/estado de error, mensaje visible, `aria-invalid` y foco en el campo.
4. Correo válido: muestra nota “Sesión de demostración iniciada como … No se creó una cuenta real ni se enviaron datos a ningún servidor.”
5. “Continuar como invitada” o el cierre cierran el modal. Al reabrirlo se limpia el formulario y la nota.

## 11. Centro de información

Se abre desde `[data-open-info]` en la ficha destacada, la ficha modal y el footer. Claves disponibles:

| Clave | Título | Contenido |
| --- | --- | --- |
| `sizes` | Guía de tallas | Tabla de medidas, cómo tomarlas, nota de talla única |
| `returns` | Cambios y devoluciones | Condiciones, proceso y nota de demo |
| `shipping` | Envíos y entregas | Tabla de métodos, cobertura y notas |
| `faq` | Preguntas frecuentes | Tallas, pago al recibir, tiempos, cambios, pagos demo |
| `privacy` | Aviso de privacidad | Datos usados en la demo, almacenamiento local y nota de revisión legal |

Los textos son de ejemplo; en producción deben validarse y publicarse como páginas legales.

## 12. Matriz de errores y casos límite

| Caso | Comportamiento esperado |
| --- | --- |
| Producto agotado | Tarjeta con estado agotado, botón “Agotado” deshabilitado |
| Talla sin stock | Botón de talla deshabilitado; no se puede seleccionar ni agregar |
| Agregar más que el stock | Toast de error; carrito sin cambios |
| Alcanzar stock máximo | Botón “Máximo en carrito” deshabilitado; `+` del carrito bloqueado |
| Disminuir a cero desde el carrito | Se elimina la línea |
| Carrito vacío | Estado vacío; no se abre checkout desde el botón (no visible) |
| Checkout sin carrito | Toast de error; no avanza |
| Datos de entrega inválidos | Errores por campo, foco en el primero, no avanza |
| Cambio de entrega a nacional/app con pago en sucursal | Pago cambia a tarjeta; sucursal deshabilitado |
| Volver a entrega desde pago | Se conservan cliente, tarjeta y entrega elegida |
| Cambiar a boutique | Se ocultan campos de dirección; no se validan dirección |
| Tarjeta inválida | Errores por campo, foco en el primero, no confirma |
| Correo inválido en cuenta | Error de campo y foco; no inicia sesión |
| Almacenamiento corrupto o no disponible | Se descartan datos inválidos; la experiencia sigue en memoria |
| Clic en backdrop de diálogo | Se cierra el diálogo y se restaura scroll/foco nativo |
| Escape | Cierra el diálogo activo |
| Recarga con carrito | Se restauran líneas válidas y contador |
| Recarga después de confirmar | Carrito vacío persistido |

## 13. Accesibilidad implementada

- Enlace “Saltar al contenido principal” al inicio.
- Estructura semántica: `header`, `nav`, `main`, `section` con `aria-labelledby`, `footer`.
- Botones con `aria-label` cuando son solo icono; estados `aria-pressed` en filtros, tallas y favoritos.
- Diálogos nativos con `showModal()`, cierre con Esc y retorno de foco del navegador.
- Checkout: foco al título del paso al avanzar y al primer campo con error; `aria-invalid` en campos inválidos; errores asociados visualmente.
- Toasts con `role="status"` y `aria-live="polite"`; el toast se reubica dentro del diálogo superior para no quedar oculto.
- Imágenes decorativas con `alt=""`; imágenes de producto con texto alternativo descriptivo.
- Preferencia `prefers-reduced-motion: reduce` desactiva animaciones y scroll suave.
- Contraste y tamaños táctiles revisados visualmente; se recomienda auditoría formal con axe/Lighthouse en la implementación WordPress.

## 14. Trazabilidad para WordPress

| Flujo del prototipo | Punto de atención al migrar |
| --- | --- |
| Filtros y conteos | Usar taxonomías/atributos reales y filtros de WooCommerce; no duplicar lógica de stock en JS |
| Búsqueda instantánea | Elegir búsqueda AJAX nativa o plugin; conservar normalización de acentos si es posible |
| Ficha modal y stock por talla | Productos variables con inventario por variación; mensajes de stock dinámicos |
| Favoritos | Requiere cuenta o cookie; definir política de privacidad |
| Carrito persistente | WooCommerce lo gestiona con sesión/servidor; revisar rendimiento de fragmentos |
| Checkout de 3 pasos | Bloque de checkout o plantilla propia; condicionales de pago y envío por método |
| Pago en sucursal | Método habilitado solo para envío local/recolección; validar también en servidor |
| Cálculo de envío local gratis | Regla de envío en WooCommerce y prueba de subtotal con impuestos/cupones |
| WhatsApp de confirmación | Enlace en thank-you page; valorar automatización con WhatsApp Business API |
| Cuenta demo | Cuenta real con verificación de correo y gestión de pedidos |
| Políticas e informativos | Páginas legales revisadas y enlazadas desde footer y checkout |
