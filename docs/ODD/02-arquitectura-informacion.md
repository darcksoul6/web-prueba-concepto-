# 02 · Arquitectura de información

## 1. Principios

- **Una sola página ancla** en el prototipo (`index.html`) con secciones apiladas; los flujos transaccionales se abren en diálogos nativos (`<dialog>`) para no perder el contexto.
- **La navegación principal es corta:** Inicio, Catálogo, Nuevas Colecciones, Nosotros, Contacto. Las funciones de búsqueda, cuenta y carrito viven como acciones de header.
- **El catálogo es el centro:** categorías, filtros, búsqueda, ficha y ficha destacada convergen en el mismo modelo de producto.
- **Contenido reutilizable:** los textos clave (envíos, tallas, devoluciones, FAQ, privacidad) viven en un objeto de contenido y se abren desde varios puntos sin duplicar vistas.
- **Mobile-first:** el menú se convierte en drawer lateral; las fichas y el checkout ocupan toda la pantalla en móvil y se centran con ancho máximo en escritorio.

## 2. Secciones de la página

| # | Sección / ancla | Componente | Propósito | CTA principal | Equivalente WordPress |
| --- | --- | --- | --- | --- | --- |
| — | Barra de anuncio | `.announcement` | Comunicar envíos y recolección | — | Bloque de texto / plantilla de header |
| — | Header sticky | `.site-header` | Navegación, búsqueda, cuenta y carrito | Menú / carrito | Template part de header + bloque de navegación |
| 1 | `#inicio` · Hero | `.hero` | Presentar colección y promesa | Ver catálogo / Descubrir novedades | Patrón de portada |
| 2 | `#categorias` · Categorías | `.category-grid` | Acceso visual por estilo | Tocar categoría → filtra catálogo | Patrón con enlaces a categorías |
| 3 | `#catalogo` · Catálogo | `.catalog` | Explorar, filtrar y buscar piezas | Abrir ficha / agregar | Bloque de productos + filtros |
| 4 | `#envios` · Formas de entrega | `.delivery-band` | Explicar opciones y costos | Consultar cobertura | Patrón informativo |
| 5 | `#ficha` · Ficha destacada | `.spotlight` | Mostrar anatomía de una ficha real | Agregar / comprar ahora | Patrón de producto destacado |
| 6 | `#nosotros` · Historia | `.story` | Construir confianza de marca | Visítanos en la boutique | Patrón de contenido |
| 7 | `#contacto` · Footer | `.site-footer` | Contacto, ayuda, redes y legal | WhatsApp / enlaces de ayuda | Template part de footer + menús |

La sección `#categorias` también es alcanzable desde el menú como parte del flujo de catálogo; `#contacto` corresponde al pie de página.

## 3. Navegación

### Escritorio

- Logo a `#inicio`.
- Navegación principal: Inicio (`#inicio`), Catálogo (`#catalogo`), Nuevas Colecciones (`#catalogo` + filtro `nuevo`), Nosotros (`#nosotros`), Contacto (`#contacto`).
- Acciones: buscar (`#searchOpen`), cuenta (`#accountOpen`, oculta en móvil), carrito (`#cartOpen` con contador visible).
- Enlaces con `data-filter-link="nuevo"` aplican el filtro de novedades al llegar al catálogo.

### Móvil

- Botón de menú (`#menuOpen`) abre `#mobileMenu` como drawer izquierdo.
- Enlaces: Inicio, Catálogo, Nuevas Colecciones (aplica filtro), Nosotros, Contacto; todos cierran el menú.
- Bloque inferior: “Mi cuenta” (abre cuenta demo), “Escríbenos por WhatsApp”, dirección corta.
- Búsqueda y carrito permanecen visibles en el header.

### Anclas y scroll

- `html { scroll-behavior: smooth; scroll-padding-top: calc(72px + 18px); }` para que los títulos no queden bajo el header sticky.
- El menú móvil y otros diálogos usan `<dialog>`; al abrirse se bloquea el scroll del documento (`html.no-scroll`) y se restaura al cerrar.
- Al elegir categoría o llegar desde “Nuevas Colecciones”, el catálogo se filtra y se desplaza a la vista.
- “Seguir comprando” desde la confirmación cierra el checkout y lleva al catálogo.

## 4. Inventario de diálogos

| ID | Tipo / clase | Se abre desde | Contenido y comportamiento | Cierre | Equivalente futuro |
| --- | --- | --- | --- | --- | --- |
| `#mobileMenu` | Drawer izquierdo | `#menuOpen` | Navegación, cuenta, WhatsApp y dirección | Botón, enlaces, backdrop, Esc | Menú móvil del tema |
| `#searchDialog` | Modal superior | `#searchOpen` | Búsqueda en vivo, chips populares, sugerencias y resultados | Botón o Esc | Búsqueda AJAX / bloque de búsqueda |
| `#productDialog` | Modal de producto | Tarjeta, resultado de búsqueda, miniatura del carrito | Galería, precio, descripción, tallas con stock, guía de tallas superpuesta, agregar/comprar | Botón o Esc; “comprar ahora” lo cierra y abre checkout | Ficha rápida o página de producto |
| `#cartDrawer` | Drawer derecho | `#cartOpen`, toast “Ver carrito”, volver desde checkout | Líneas, cantidades, subtotal, progreso de envío local, vacío | Botón, backdrop, Esc | Cart drawer/bloque de carrito |
| `#checkoutDialog` | Modal grande / pantalla completa en móvil | `#checkoutOpen`, “Comprar ahora” | Progreso, paso de entrega, pago o confirmación; resumen lateral | Botón, backdrop, Esc; tras confirmar, “Seguir comprando” | Checkout de WooCommerce o plantilla propia |
| `#accountDialog` | Modal centrado | `#accountOpen`, `#mobileAccountOpen` | Formulario de correo y sesión demo | Botón, “Continuar como invitada”, backdrop, Esc | Página de mi cuenta |
| `#infoDialog` | Modal centrado | `[data-open-info]` en ficha, spotlight y footer | Guía de tallas, devoluciones, envíos, FAQ, privacidad | Botón, backdrop, Esc | Páginas de contenido o modales de ayuda |

Reglas comunes:

- Apertura con `showModal()`; el foco queda atrapado por el comportamiento nativo.
- Clic en el fondo (cuando el objetivo es el propio `<dialog>`) cierra.
- Esc cierra de forma nativa; el evento `close` sincroniza el bloqueo de scroll y el host de toasts.
- Los diálogos informativos pueden abrirse encima de la ficha de producto sin cerrarla; al cerrarlos se vuelve a la ficha.
- El toast se monta en el diálogo abierto de mayor nivel para permanecer visible; si no hay ninguno, vive en `body`.

## 5. Modelo de catálogo y taxonomías

### Filtros del prototipo (`FILTERS`)

| Filtro | Tipo | Regla | Conteo demo |
| --- | --- | --- | --- |
| `todos` | Todos | Sin condición | 8 |
| `vestidos` | Categoría | `category === 'vestidos'` | 4 |
| `blusas` | Categoría | `category === 'blusas'` | 1 |
| `pantalones` | Categoría | `category === 'pantalones'` | 1 |
| `abrigos` | Categoría | `category === 'abrigos'` | 1 |
| `accesorios` | Categoría | `category === 'accesorios'` | 1 |
| `nuevo` | Novedades | `badge === 'Nuevo'` | 5 |

- Los conteos se muestran en los chips de filtro y en las tarjetas de categoría.
- Los chips usan `aria-pressed`; las categorías también reflejan el filtro activo.
- El filtro es estado de interfaz, no se persiste entre recargas.

### Productos demo

| id | Nombre | Categoría | Precio | Badge | Stock por talla | Estado |
| --- | --- | --- | --- | --- | --- | --- |
| `lirio` | Vestido Lirio | vestidos | $1,890 | Nuevo | CH 4 · M 3 · G 5 · XG 2 | Disponible |
| `neruda` | Vestido Neruda | vestidos | $2,150 | Nuevo | CH 2 · M 4 · G 3 · XG 1 | Disponible |
| `camisa-indigo` | Camisa Índigo | blusas | $890 | — | CH 2 · M 4 · G 0 · XG 0 | Disponible en CH/M |
| `marea` | Vestido Marea | vestidos | $2,490 | Nuevo | CH 2 · M 2 · G 1 · XG 0 | Disponible en CH/M/G |
| `yute` | Chamarra Yute | abrigos | $1,850 | Nuevo | CH 3 · M 4 · G 2 · XG 1 | Disponible |
| `sedal` | Pantalón Sedal | pantalones | $980 | — | CH 5 · M 6 · G 4 · XG 3 | Disponible |
| `cobre` | Bolsa Cobre | accesorios | $1,590 | Nuevo | Única 3 | Disponible, talla única |
| `ambar` | Vestido Ámbar | vestidos | $1,790 | — | CH/M/G/XG 0 | Agotado |

### Campos por producto en el prototipo

| Campo | Uso | Mapeo sugerido en WooCommerce |
| --- | --- | --- |
| `id` | Identificador interno y clave de carrito | Slug / SKU / ID de producto |
| `name` | Título | Nombre del producto |
| `category`, `categoryLabel` | Filtro y etiqueta visible | Categoría de producto |
| `price` | Precio unitario MXN | Precio regular |
| `badge` (`Nuevo`) | Etiqueta y filtro de novedades | Etiqueta o atributo “novedad” / producto destacado |
| `image` | Imagen principal (fotos demo) | Imagen destacada + galería |
| `alt` | Texto alternativo | Alt de imagen |
| `desc` | Descripción editorial | Descripción corta / larga |
| `details[]` | Lista de características | Atributos personalizados o pestaña de ficha |
| `sizes{}` | Stock por talla | Variaciones (atributo Talla) + inventario |
| `single` | Talla única | Producto simple o variación única |
| `soldOut` | Agotado total | Producto sin inventario / ocultar compra |

### Flujo de búsqueda

- Normaliza texto: minúsculas y sin diacríticos (`normalize('NFD')` + eliminación de marcas).
- Busca coincidencias en nombre, categoría, descripción y detalles.
- Sin consulta: muestra “Búsquedas populares” y sugerencias.
- Con consulta: lista resultados; si no hay coincidencias, muestra estado vacío.
- Chips populares: Vestidos, Chamarras, Bolsas, Novedades.
- Seleccionar resultado cierra el buscador y abre la ficha.

## 6. Modelo de estado en el prototipo

### Estado en memoria (`state`)

| Clave | Contenido | Persistencia |
| --- | --- | --- |
| `filter` | Filtro activo del catálogo | No |
| `wishlist` | IDs de productos favoritos | `localStorage` |
| `cardSize` | Talla elegida por tarjeta de producto | No |
| `cart` | Líneas `{ id, size, qty }` | `localStorage` |
| `spotSize` | Talla seleccionada en ficha destacada | No |
| `modal` | Producto, talla, imagen y galería de la ficha abierta | No |
| `checkout` | Paso, entrega, pago, cliente, tarjeta, errores y pedido | No |
| `toastAction` | Acción opcional del toast visible | No |

### Estado del checkout

`createCheckoutState()` devuelve:

- `step` (1–3), `delivery` (`local` por defecto), `payment` (`tarjeta` por defecto).
- `customer`: nombre, teléfono, correo, calle, colonia, ciudad, estado, CP, notas (datos demo precargados).
- `card`: número, nombre, vencimiento y CVC demo precargados; nunca se persisten.
- `errors`: errores por clave de campo.
- `order`: instantánea del pedido confirmado, o `null`.

### Almacenamiento local

| Clave | Contenido | Validación al leer |
| --- | --- | --- |
| `casa-ambar-cart-v1` | Arreglo de `{ id, size, qty }` | Descarta productos/tallas inexistentes o sin stock, mezcla duplicados y limita `qty` al stock |
| `casa-ambar-wishlist-v1` | Arreglo de IDs | Elimina duplicados e IDs inexistentes |

Las lecturas y escrituras usan `try/catch`; si el almacenamiento no está disponible, la experiencia sigue funcionando en memoria.

### Cálculos

- **Subtotal:** suma de `precio × cantidad` de las líneas.
- **Envío:** `local` es $0 si el subtotal ≥ $1,500; en caso contrario $60. `nacional` $180, `boutique` $0, `app` $95.
- **Total:** subtotal + envío.
- **Conteo del carrito:** suma de cantidades; se muestra en el header y en el título del drawer.
- **Progreso de envío local:** porcentaje del subtotal respecto a $1,500, con mensaje de cuánto falta o de envío gratis.

## 7. Responsive y composición

Enfoque mobile-first. Breakpoints máximos definidos en `styles.css`:

| Breakpoint | Ajustes principales |
| --- | --- |
| 1240 px | Contenedor y grid de escritorio se compactan |
| 1080 px | Ajustes de grillas y tipografía intermedia |
| 980 px | Catálogo y bloques pasan a menos columnas; navegación se simplifica |
| 900 px | Cambios de layout en secciones amplias |
| 760 px | Navegación de escritorio oculta; menú móvil; grids a una/dos columnas |
| 620 px | Ajustes móviles de componentes, tarjetas y checkout |
| 420 px | Ajustes finos para pantallas pequeñas |

En móvil (390 × 844 verificado):

- El catálogo se muestra en 2 columnas.
- La ficha de producto y el checkout ocupan toda la pantalla.
- El carrito es un drawer lateral con ancho relativo al viewport.
- No hay scroll horizontal en la página, el checkout ni los diálogos principales.

## 8. Mapeo a WordPress + WooCommerce

| Prototipo | Implementación sugerida |
| --- | --- |
| Header, footer y estilos globales | Tema hijo de bloques (FSE) con `theme.json`, template parts y patrones |
| Tokens de color/tipografía | `theme.json` + variables CSS equivalentes |
| Hero, categorías, banda de entregas, historia | Patrones reutilizables con bloques nativos |
| Catálogo y filtros | Bloques de WooCommerce (Product Collection, filtros) o vista personalizada |
| Ficha rápida | Ficha de producto WooCommerce o plantilla modal propia |
| Carrito lateral | Bloque de carrito en drawer o plugin de mini-carrito |
| Checkout | Bloques de checkout de WooCommerce con campos y condicionales; valorar plantilla propia si se requiere replicar el diseño exacto |
| Envíos | Zonas y métodos de WooCommerce; reglas para envío local, paquetería, recolección y app |
| Pagos | Pasarela de tarjetas y método “pago en sucursal” condicionado a envío local/recolección |
| Cuenta demo | Cuenta real de WooCommerce (mi cuenta, pedidos, direcciones) |
| Favoritos | Plugin de wishlist o funcionalidad propia con sesión/usuario |
| Informativos | Páginas de WordPress o bloques reutilizables |
| WhatsApp | Enlace `wa.me` y/o integración con WhatsApp Business; definir si se automatiza mensaje de pedido |
| Analítica y consentimiento | Plugin de consentimiento de cookies + analítica configurada |

### Contenido que no debe vivir en el tema

- Precios, stock, descripciones, fotos de producto y categorías: base de datos de WooCommerce.
- Horarios, dirección, teléfono, redes y textos legales: ajustes del sitio o páginas editables, no cadenas incrustadas en el código.
- Apariencia: tokens y estilos del tema; los cambios de contenido no deben requerir tocar CSS.
