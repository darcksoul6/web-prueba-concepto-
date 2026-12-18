# 01 · Brief de marca y decisiones

## 1. Resumen ejecutivo

**Casa Ámbar Boutique** es una boutique de moda femenina de edición pequeña. La promoción central es la colección **Otoño / Invierno 2026**, con piezas seleccionadas para acompañar el día a día y momentos especiales. La tienda debe transmitir calidez, buen gusto y cercanía, y facilitar la compra desde el teléfono con un proceso corto y transparente.

El prototipo valida cuatro promesas:

- **Selección curada:** pocas piezas por modelo, telas cómodas y detalles especiales.
- **Compra sencilla:** catálogo filtrable, ficha clara, carrito persistente y checkout guiado.
- **Entrega flexible:** local, paquetería nacional, recolección en boutique y envío por aplicación.
- **Acompañamiento cercano:** WhatsApp como canal de asesoría y coordinación, sin sustituir la compra.

## 2. Público objetivo

- Mujeres de aproximadamente 25 a 45 años en México, urbanas, que compran moda por internet desde el celular y valoran verse bien sin sacrificar comodidad.
- Buscan prendas versátiles para trabajo, comidas, eventos de día y salidas; aprecian la atención personalizada y la claridad en tallas, envíos y devoluciones.
- Compran por inspiración (Instagram, recomendación, temporada) y necesitan confianza rápida: fotos reales, stock visible, costos claros y una forma sencilla de preguntar.

## 3. Posicionamiento y personalidad

- **Idea de marca:** moda cercana y cuidada que se siente como casa.
- **Tagline de trabajo:** “Moda que se siente como casa”.
- **Atributos:** cálida, editorial, femenina, serena, honesta, práctica.
- **Promesa:** piezas elegidas una a una, con atención real antes y después de la compra.
- **Tono de voz:** español de México, cercano y claro; habla de “tú”, evita tecnicismos y superlativos vacíos. La elegancia está en la sencillez, no en la solemnidad.
- **Microcopy:** frases breves, verbos concretos, beneficios claros. Ejemplos: “Toca una categoría para filtrar el catálogo”, “Te faltan $520 para tener envío local gratis”, “No se realizó ningún cargo”.

### Hacer / evitar

| Hacer | Evitar |
| --- | --- |
| Explicar tallas, costos y tiempos con claridad | Promesas absolutas (“la mejor”, “perfecta para todas”) |
| Mostrar stock y disponibilidad reales | Urgencia falsa o cuentas regresivas inventadas |
| Acompañar con WhatsApp sin presionar | Mensajes invasivos o ventanas emergentes al entrar |
| Usar lenguaje cálido y cotidiano | Anglicismos innecesarios o tono distante |
| Reconocer que es una vista previa en el prototipo | Simular pagos o pedidos reales sin aviso |

## 4. Identidad visual

### Paleta

| Token | Hex | Uso principal |
| --- | --- | --- |
| `--ink` | `#1d1916` | Texto principal, header, fondos oscuros |
| `--ink-2` | `#2b2520` | Superficies oscuras secundarias |
| `--ink-soft` | `#514941` | Texto secundario sobre claro |
| `--muted` | `#6e645b` | Texto de apoyo |
| `--ivory` | `#f5efe6` | Fondo general cálido |
| `--ivory-deep` | `#ede4d7` | Bloques y contraste suave |
| `--paper` | `#fffdf9` | Tarjetas, modales y superficies limpias |
| `--sand` | `#e8decf` | Fondos de imagen y acentos neutros |
| `--line` | `#ded3c4` | Bordes y separadores |
| `--line-strong` | `#c7b9a6` | Bordes enfatizados |
| `--amber` | `#b26a3c` | Acento de marca, botones primarios |
| `--amber-deep` | `#8a4a24` | Hover, foco y énfasis |
| `--amber-soft` | `#f2e2d4` | Fondos de acento y selección |
| `--gold` | `#c9a66f` | Detalles finos |
| `--green` | `#3d7455` | Disponibilidad, éxito y WhatsApp |
| `--green-soft` | `#e5efe7` | Fondos de estado positivo |
| `--danger` | `#a2402f` | Errores de formulario |
| `--white` | `#ffffff` | Texto sobre oscuro |

### Tipografía

- **Display:** `Cormorant Garamond` (serif editorial) para titulares y precios; cursivas para énfasis poético (“de temporada”, “como casa”).
- **Texto e interfaz:** `Manrope` para cuerpo, botones, etiquetas y formularios.
- **Hospedaje:** 8 archivos `.woff2` locales en `assets/fonts/`: Cormorant Garamond itálica 400 y normal 400/500/600; Manrope normal 400/500/600/700. Sin peticiones a Google Fonts.
- **Escala:** titulares fluidos con `clamp()`; cuerpo base de 15 px con line-height 1.65; etiquetas en mayúsculas con tracking amplio.

### Dirección de arte

- Fotografía de moda con luz cálida, tonos tierra, rojo y rosa; recortes en arco para el hero y esquinas redondeadas en tarjetas.
- Layout con mucho aire, líneas finas, numeración editorial (`01`, `02`…) y etiquetas pequeñas en mayúsculas.
- Iconografía lineal propia en sprite SVG dentro de `index.html` (sin librería externa).
- Bordes: radios de 8, 16 y 24 px; sombras suaves y difusas; animaciones breves con `cubic-bezier(0.22, 0.61, 0.36, 1)`.
- Evitar: colores neón, sombras duras, exceso de badges, animaciones llamativas o stock genérico sin dirección de arte.

## 5. Reglas de negocio del prototipo

### Entrega

| Método | id | Tiempo | Costo | Notas |
| --- | --- | --- | --- | --- |
| Entrega local a domicilio | `local` | 24–48 h | $60; gratis desde $1,500 | Ciudad y zonas cercanas; coordinación por WhatsApp |
| Paquetería nacional | `nacional` | 3–6 días hábiles | $180 | DHL, FedEx, Estafeta o Correos; guía de rastreo |
| Recolección en boutique | `boutique` | Listo en 2 h | Sin costo | Av. Madero 245, Col. Centro, CDMX; no pide dirección |
| Envío por aplicación | `app` | 1–3 h | Base $95 | Uber Flash o DiDi Entrega; tarifa final se coordina por WhatsApp |

Los costos y tiempos son de referencia. El envío local gratuito se evalúa sobre el subtotal de productos antes de envío.

### Pago

- **Tarjeta de crédito o débito (`tarjeta`):** Visa, Mastercard, American Express. En el prototipo los datos están precargados y no se realiza ningún cargo.
- **Pago en sucursal (`sucursal`):** efectivo o tarjeta al recibir. Disponible **solo** con entrega local o recolección en boutique. Si se elige paquetería nacional o envío por aplicación, la opción queda deshabilitada y el pago se mantiene en tarjeta.
- Al cambiar la entrega a un método incompatible, el sistema fuerza `payment = 'tarjeta'`.

### Devoluciones y tallas

- Cambios y devoluciones hasta 30 días naturales, con prenda sin uso, etiquetas y empaque originales; accesorios y edición limitada se revisan caso por caso.
- Tallas de ropa: CH, M, G, XG. La Bolsa Cobre es de talla única.
- Guía de tallas de referencia: CH (busto 84–88, cintura 66–70, cadera 92–96 cm), M (89–93, 71–75, 97–101), G (94–98, 76–80, 102–106), XG (99–104, 81–86, 107–112).
- Si se está entre dos tallas, se recomienda elegir la mayor.

### Inventario

- Cada talla tiene stock propio; el máximo en carrito por producto + talla es el stock disponible.
- `Vestido Ámbar` está agotado por completo (todas las tallas en 0).
- `Camisa Índigo` no tiene stock en G ni XG.
- Las existencias no se descuentan al agregar al carrito (no hay backend) y se validan al leer el almacenamiento local.

## 6. Decisiones registradas

| ID | Decisión | Motivo | Consecuencia |
| --- | --- | --- | --- |
| D-001 | Marca de trabajo “Casa Ámbar Boutique” y colección Otoño / Invierno 2026 | Da contexto realista para evaluar tono y dirección de arte | Todos los textos y datos son sustituibles por contenido confirmado |
| D-002 | Prototipo estático sin backend | Permite validar diseño, flujos y reglas antes de invertir en WordPress | Pagos, pedidos, cuentas y envíos son simulados |
| D-003 | Catálogo demo de 8 piezas con stock por talla | Cubre categorías, agotados, tallas sin stock y talla única | Debe migrarse a productos variables de WooCommerce |
| D-004 | Paleta marfil/arena/ámbar con serif Cormorant y sans Manrope | Logra una identidad editorial cálida y legible en móvil | Mantener tokens al implementar el tema |
| D-005 | Fuentes auto-hospedadas en `.woff2` | Evita dependencia de terceros y mejora privacidad/rendimiento | Incluir fuentes y licencias en el tema real |
| D-006 | Imágenes locales y lazy loading salvo hero | Rendimiento y control de dirección de arte | Optimizar formatos y tamaños en producción |
| D-007 | Checkout de 3 pasos dentro de un solo modal | Reduce fricción y mantiene contexto del pedido | En WordPress puede implementarse con bloques o plantilla propia |
| D-008 | Pago en sucursal limitado a entrega local y recolección | Evita prometer pago contra entrega donde no hay logística | Debe replicarse con condicionales de pasarela en WooCommerce |
| D-009 | WhatsApp como canal de asesoría y confirmación, no como pasarela | La marca vende acompañamiento cercano; el prototipo no tiene API | El enlace abre `wa.me` con mensaje prellenado; no automatiza envíos |
| D-010 | Persistencia solo de carrito y favoritos en `localStorage` | Mantiene la demo simple y sin datos personales en servidor | Datos por navegador; se limpian al borrar almacenamiento |
| D-011 | Estado de checkout separado del estado persistente | Evita conservar datos de tarjeta/cliente entre sesiones | Al recargar, el checkout inicia con datos demo y el carrito sí persiste |
| D-012 | Toasts se montan dentro del diálogo abierto de nivel superior | Un toast en `body` queda detrás de `<dialog>` modal | `syncToastHost()` reubica el aviso; debe conservarse al migrar |
| D-013 | `dialog:not([open]) { display: none !important; }` | La regla `.drawer { display:flex }` mostraba el menú cerrado | Refuerza el ocultamiento nativo de diálogos |
| D-014 | `[hidden] { display: none !important; }` | Evita que utilidades de layout anulen el atributo `hidden` | Necesario para estados vacíos, notas y errores |
| D-015 | Cuenta demo solo valida correo y muestra confirmación local | Comunica el futuro rol de cuenta sin simular autenticación | No hay contraseña, sesión ni historial de pedidos |
| D-016 | Copy legal marcado como ejemplo | El prototipo no debe parecer una tienda con avisos definitivos | Revisión legal obligatoria antes de publicar |
| D-017 | El foco se mueve al título del paso y al primer error de checkout | Accesibilidad y orientación en un flujo de varios pasos | Mantener manejo de foco equivalente en WordPress |
| D-018 | Toasts de error de stock se muestran también dentro de la ficha modal | En top-layer el aviso debe quedar visible junto al contenido | Verificado en pruebas E2E |

## 7. Supuestos y datos por confirmar

| Tema | Supuesto actual | Quién valida |
| --- | --- | --- |
| Nombre, logo y tono | “Casa Ámbar Boutique” es el nombre de trabajo | Negocio |
| Dirección, horario y WhatsApp | Datos de ejemplo en CDMX y número `525548219036` | Negocio |
| Catálogo | 8 piezas, precios, fotos, descripciones y stock demo | Negocio / contenido |
| Tamaño de edición | “Edición pequeña” y stock limitado por talla | Negocio |
| Envíos | Tarifas y tiempos de referencia; cobertura local no delimitada | Operaciones |
| Envío por app | Tarifa base $95 y coordinación manual del resto | Negocio |
| Devoluciones | 30 días naturales con condiciones | Negocio / legal |
| Pagos | Tarjeta y pago en sucursal; proveedor por definir | Negocio / finanzas |
| Impuestos y facturación | Los precios se muestran sin desglose fiscal | Contabilidad |
| Redes sociales | Enlaces genéricos a Instagram, Facebook y TikTok | Marketing |
| Legal | Aviso de privacidad, términos y cookies son ejemplos | Asesoría legal |
| Licencias de imágenes y fuentes | Material de demostración; uso por confirmar | Negocio / diseño |
| Cuenta y favoritos | Demostración local sin usuarios reales | Negocio / desarrollo |
