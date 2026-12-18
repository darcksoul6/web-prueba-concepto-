/*
 * Casa Ámbar Boutique — Prototipo visual interactivo
 * Lógica de tienda demo: catálogo, ficha, búsqueda, carrito y checkout.
 * No hay backend ni cobros reales; el estado del carrito vive en localStorage.
 */
(() => {
  'use strict';

  const STORAGE_KEYS = {
    cart: 'casa-ambar-cart-v1',
    wishlist: 'casa-ambar-wishlist-v1'
  };
  const WHATSAPP_NUMBER = '525548219036';
  const FREE_LOCAL_SHIPPING = 1500;
  const SIZES = ['CH', 'M', 'G', 'XG'];
  const FILTERS = ['todos', 'vestidos', 'blusas', 'pantalones', 'abrigos', 'accesorios', 'nuevo'];
  const GALLERY_VIEWS = [
    { label: 'Frontal', pos: '50% 24%', scale: 1.02 },
    { label: 'Detalle', pos: '50% 36%', scale: 1.55 },
    { label: 'Textura', pos: '62% 62%', scale: 2.05 },
    { label: 'Caída', pos: '42% 78%', scale: 1.35 }
  ];

  const PRODUCTS = [
    {
      id: 'lirio',
      name: 'Vestido Lirio',
      category: 'vestidos',
      categoryLabel: 'Vestidos',
      price: 1890,
      badge: 'Nuevo',
      image: 'assets/img/vestido-lirio.jpg',
      alt: 'Vestido Lirio rojo con estampado floral, escote en V y cinturón tejido',
      desc: 'Un vestido midi de silueta fluida y escote cruzado, con estampado floral inspirado en los jardines de provincia. Su cinturón tejido marca la cintura sin quitar comodidad: ideal para comidas al aire libre, eventos de día y planes que se alargan.',
      sizes: { CH: 4, M: 3, G: 5, XG: 2 },
      details: [
        'Tela: viscosa-lino con forro interior suave.',
        'Cierre: cremallera oculta al costado.',
        'Cinturón tejido incluido; lavado a mano en agua fría o tintorería.',
        'Hecho en México, en tallas CH a XG.'
      ]
    },
    {
      id: 'neruda',
      name: 'Vestido Neruda',
      category: 'vestidos',
      categoryLabel: 'Vestidos',
      price: 2150,
      badge: 'Nuevo',
      image: 'assets/img/vestido-neruda.jpg',
      alt: 'Vestido Neruda en tono ciruela con escote off-shoulder y silueta ceñida',
      desc: 'Vestido largo de punto en tono ciruela con escote off-shoulder y silueta ceñida. Una pieza de líneas limpias para una noche especial, una boda o una cena que merece un poco más de intención.',
      sizes: { CH: 2, M: 4, G: 3, XG: 1 },
      details: [
        'Tela: punto acanalado con elasticidad y caída suave.',
        'Escote off-shoulder con banda ancha para mayor sujeción.',
        'Silueta ceñida; largo hasta el tobillo.',
        'Lavar a mano en agua fría y secar en horizontal.'
      ]
    },
    {
      id: 'camisa-indigo',
      name: 'Camisa Índigo',
      category: 'blusas',
      categoryLabel: 'Blusas',
      price: 890,
      badge: null,
      image: 'assets/img/camisa-indigo.jpg',
      alt: 'Camisa Índigo azul de manga larga con pequeños corazones blancos y bolsillo al pecho',
      desc: 'Camisa de mezclilla ligera en azul índigo con pequeños corazones blancos bordados. Corte relajado, mangas largas y bolsillo al pecho: fácil de llevar con jeans, falda o debajo de un saco.',
      sizes: { CH: 2, M: 4, G: 0, XG: 0 },
      details: [
        'Tela: mezclilla ligera de algodón con suavizado al lavado.',
        'Corte relajado, botonadura frontal y bolsillo al pecho.',
        'Pequeños corazones bordados en hilo blanco.',
        'Lavar a máquina en frío y colgar a la sombra.'
      ]
    },
    {
      id: 'marea',
      name: 'Vestido Marea',
      category: 'vestidos',
      categoryLabel: 'Vestidos',
      price: 2490,
      badge: 'Nuevo',
      image: 'assets/img/hero.jpg',
      alt: 'Vestido Marea rosa de tul con lunares negros, escote off-shoulder y mangas voluminosas',
      desc: 'Vestido de tul rosa con lunares negros y mangas voluminosas que se mueven con el viento. Escote off-shoulder y falda amplia para celebrar al aire libre, en una sesión de fotos o en un evento de día.',
      sizes: { CH: 2, M: 2, G: 1, XG: 0 },
      details: [
        'Tela: tul de poliéster con forro suave y opaco.',
        'Escote off-shoulder con elástico interno.',
        'Mangas globo y falda amplia con vuelo.',
        'Lavar a mano en agua fría; no usar secadora.'
      ]
    },
    {
      id: 'yute',
      name: 'Chamarra Yute',
      category: 'abrigos',
      categoryLabel: 'Abrigos',
      price: 1850,
      badge: 'Nuevo',
      image: 'assets/img/chamarra-yute.jpg',
      alt: 'Chamarra Yute estilo bomber en tono terracota con cierre metálico y puños acanalados',
      desc: 'Bomber en tono terracota con cuello redondo, cierre frontal y puños acanalados. Ligera, resistente al viento y perfecta para las tardes frescas: el abrigo que resuelve cualquier look en segundos.',
      sizes: { CH: 3, M: 4, G: 2, XG: 1 },
      details: [
        'Tela: gabardina técnica de poliéster con acabado mate.',
        'Cuello, puños y cintura en tejido acanalado.',
        'Bolsillos laterales y bolsillo con cierre en la manga.',
        'Lavar a mano o en ciclo delicado; no planchar el cierre.'
      ]
    },
    {
      id: 'sedal',
      name: 'Pantalón Sedal',
      category: 'pantalones',
      categoryLabel: 'Pantalones',
      price: 980,
      badge: null,
      image: 'assets/img/pantalon-sedal.jpg',
      alt: 'Pantalón Sedal rosa palo de tiro alto con cintura elastizada, bolsillos con solapa y puños fruncidos',
      desc: 'Pantalón de tiro alto en rosa palo con cintura elastizada, bolsillos con solapa y puños fruncidos. Cómodo como un jogger, pulido como un pantalón de vestir: úsalo con sandalias, tenis o tacones.',
      sizes: { CH: 5, M: 6, G: 4, XG: 3 },
      details: [
        'Tela: crepé ligero con caída y elasticidad.',
        'Cintura elastizada y bolsillos laterales con solapa.',
        'Pierna relajada con puño fruncido en el tobillo.',
        'Lavar a máquina en frío; planchar a temperatura baja.'
      ]
    },
    {
      id: 'cobre',
      name: 'Bolsa Cobre',
      category: 'accesorios',
      categoryLabel: 'Accesorios',
      price: 1590,
      badge: 'Nuevo',
      image: 'assets/img/bolsa-cobre.jpg',
      alt: 'Bolsa Cobre color naranja quemado con solapa de piel, asa corta y cuerpo tejido',
      desc: 'Bolsa artesanal en tono cobre con solapa de piel, cierre metálico y cuerpo tejido a mano. Suficientemente compacta para lo esencial y suficientemente especial para convertirse en el acento de todo tu look.',
      sizes: { Única: 3 },
      single: true,
      details: [
        'Materiales: piel vacuna y fibra vegetal tejida a mano.',
        'Cierre de pestillo metálico y asa corta; incluye correa ajustable.',
        'Interior forrado con bolsillo abierto.',
        'Limpiar con paño suave y seco; evitar la humedad prolongada.'
      ]
    },
    {
      id: 'ambar',
      name: 'Vestido Ámbar',
      category: 'vestidos',
      categoryLabel: 'Vestidos',
      price: 1790,
      badge: null,
      soldOut: true,
      image: 'assets/img/vestido-ambar.jpg',
      alt: 'Vestido Ámbar color vino tipo pinafore con botones al frente, cuello mandarín y falda fruncida',
      desc: 'Vestido midi en tono vino con cuello mandarín, botones forrados al frente y falda fruncida. Un básico de temporada que combina con botas, tenis o sandalias; esta edición se agotó por ahora.',
      sizes: { CH: 0, M: 0, G: 0, XG: 0 },
      details: [
        'Tela: pana fina de algodón con caída suave.',
        'Cuello mandarín, manga tres cuartos y botones al frente.',
        'Falda fruncida en la cintura, largo midi.',
        'Lavar a mano en agua fría o en ciclo delicado.'
      ]
    }
  ];

  const DELIVERY_OPTIONS = [
    {
      id: 'local',
      title: 'Entrega local a domicilio',
      tag: '24–48 h',
      desc: 'Dentro de la ciudad, con atención personal y coordinación por WhatsApp.',
      icon: 'home',
      base: 60
    },
    {
      id: 'nacional',
      title: 'Paquetería nacional',
      tag: '3–6 días hábiles',
      desc: 'DHL, FedEx, Estafeta o Correos, con número de guía para seguir tu pedido.',
      icon: 'truck',
      base: 180
    },
    {
      id: 'boutique',
      title: 'Recolección en boutique',
      tag: 'Listo en 2 h',
      desc: 'Av. Madero 245, Col. Centro, CDMX. Lun–Vie 11:00–20:00 · Sáb 11:00–18:00.',
      icon: 'store',
      base: 0
    },
    {
      id: 'app',
      title: 'Envío por aplicación',
      tag: '1–3 h',
      desc: 'Uber Flash o DiDi Entrega para pedidos urgentes dentro de la ciudad.',
      icon: 'zap',
      base: 95
    }
  ];

  const PAYMENT_OPTIONS = [
    {
      id: 'tarjeta',
      title: 'Tarjeta de crédito o débito',
      tag: 'Pago seguro',
      desc: 'Visa, Mastercard y American Express. En este prototipo no se realiza ningún cargo.',
      icon: 'card'
    },
    {
      id: 'sucursal',
      title: 'Pago en sucursal',
      tag: 'Al recibir',
      desc: 'Efectivo o tarjeta al recoger tu pedido. Disponible solo con entrega local o recolección en boutique.',
      icon: 'store'
    }
  ];

  const INFO_CONTENT = {
    sizes: `
      <p class="eyebrow">Referencias</p>
      <h2 id="infoTitle">Guía de tallas</h2>
      <p>Nuestras prendas están pensadas para caer bien sin apretar. Estas medidas son de referencia; si estás entre dos tallas, elige la mayor o escríbenos para orientarte.</p>
      <table class="info-table">
        <thead><tr><th>Talla</th><th>Busto</th><th>Cintura</th><th>Cadera</th></tr></thead>
        <tbody>
          <tr><td>CH</td><td>84–88 cm</td><td>66–70 cm</td><td>92–96 cm</td></tr>
          <tr><td>M</td><td>89–93 cm</td><td>71–75 cm</td><td>97–101 cm</td></tr>
          <tr><td>G</td><td>94–98 cm</td><td>76–80 cm</td><td>102–106 cm</td></tr>
          <tr><td>XG</td><td>99–104 cm</td><td>81–86 cm</td><td>107–112 cm</td></tr>
        </tbody>
      </table>
      <h3>Cómo tomar tus medidas</h3>
      <ul>
        <li><strong>Busto:</strong> rodea la parte más prominente con la cinta horizontal.</li>
        <li><strong>Cintura:</strong> mide la parte más angosta del torso, sin apretar.</li>
        <li><strong>Cadera:</strong> mide la parte más ancha, con los pies juntos.</li>
      </ul>
      <p class="info-note">La Bolsa Cobre es de talla única. Las medidas pueden variar ±2 cm según la tela y el corte de cada pieza.</p>
    `,
    returns: `
      <p class="eyebrow">Políticas de compra</p>
      <h2 id="infoTitle">Cambios y devoluciones</h2>
      <p>Queremos que tus piezas te acompañen de verdad. Si algo no te queda o no era lo que esperabas, tienes hasta 30 días naturales para solicitar un cambio o devolución.</p>
      <h3>Condiciones</h3>
      <ul>
        <li>La prenda debe estar sin uso, lavado, perfume ni alteraciones, con sus etiquetas y empaque originales.</li>
        <li>Conserva tu comprobante o número de pedido; con él agilizamos el trámite.</li>
        <li>Los accesorios y las piezas de edición limitada se revisan caso por caso.</li>
      </ul>
      <h3>Cómo solicitarlo</h3>
      <ol>
        <li>Escríbenos por WhatsApp con tu número de pedido y una foto de la pieza.</li>
        <li>Te confirmamos si aplica cambio o devolución y coordinamos la entrega o recolección.</li>
        <li>Revisamos la pieza al recibirla y te avisamos por WhatsApp para concretar el cambio o reembolso.</li>
      </ol>
      <p class="info-note">Prototipo de vista previa: estos pedidos son de demostración y no generan cargos, envíos ni devoluciones reales.</p>
    `,
    shipping: `
      <p class="eyebrow">Cobertura y tiempos</p>
      <h2 id="infoTitle">Envíos y entregas</h2>
      <p>Elige la forma que mejor te acomode al finalizar tu compra. Los costos y tiempos son de referencia y se confirman antes de cerrar tu pedido.</p>
      <table class="info-table">
        <thead><tr><th>Método</th><th>Tiempo</th><th>Costo</th></tr></thead>
        <tbody>
          <tr><td>Entrega local a domicilio</td><td>24–48 h</td><td>$60 · Gratis desde $1,500</td></tr>
          <tr><td>Paquetería nacional</td><td>3–6 días hábiles</td><td>$180</td></tr>
          <tr><td>Recolección en boutique</td><td>Listo en 2 h</td><td>Sin costo</td></tr>
          <tr><td>Envío por aplicación</td><td>1–3 h</td><td>Desde $95 (tarifa base)</td></tr>
        </tbody>
      </table>
      <h3>Entrega local y aplicación</h3>
      <p>Cubrimos la ciudad y zonas cercanas. En el envío por aplicación (Uber Flash o DiDi Entrega) cubres la tarifa del mensajero; en el checkout apartamos una base de $95 y la diferencia se coordina por WhatsApp.</p>
      <h3>Paquetería nacional</h3>
      <p>Enviamos a todo México con DHL, FedEx, Estafeta o Correos. Te compartimos el número de guía en cuanto tu pedido sale de la boutique.</p>
      <h3>Recolección en boutique</h3>
      <p>Te avisamos por WhatsApp cuando tus piezas estén listas. Dirección: Av. Madero 245, Col. Centro, Ciudad de México, C.P. 06000. Lun–Vie 11:00–20:00 · Sáb 11:00–18:00.</p>
      <p class="info-note">Costos y tiempos de referencia del prototipo. La disponibilidad de paqueterías y zonas se confirma al finalizar la compra.</p>
    `,
    faq: `
      <p class="eyebrow">Antes de comprar</p>
      <h2 id="infoTitle">Preguntas frecuentes</h2>
      <h3>¿Cómo sé qué talla pedir?</h3>
      <p>Consulta la guía de tallas o escríbenos por WhatsApp con tus medidas. Si estás entre dos tallas, te recomendamos elegir la mayor.</p>
      <h3>¿Puedo pagar al recibir?</h3>
      <p>El pago en sucursal está disponible para entrega local y recolección en boutique. Para paquetería nacional y envío por aplicación, el pago se realiza con tarjeta.</p>
      <h3>¿Cuánto tarda mi pedido?</h3>
      <p>La entrega local tarda 24–48 h; la recolección en boutique está lista en 2 h; el envío por aplicación llega en 1–3 h; y la paquetería nacional tarda de 3 a 6 días hábiles.</p>
      <h3>¿Puedo cambiar una prenda?</h3>
      <p>Sí. Tienes hasta 30 días naturales para solicitar cambio o devolución siempre que la pieza esté sin uso y con sus etiquetas y empaque originales.</p>
      <h3>¿Los pagos de este prototipo son reales?</h3>
      <p>No. Casa Ámbar es una vista previa: no se realizan cargos, no se envían correos ni mensajes reales y no se guardan datos en un servidor.</p>
    `,
    privacy: `
      <p class="eyebrow">Aviso de demostración</p>
      <h2 id="infoTitle">Aviso de privacidad</h2>
      <p>Este prototipo es una vista previa visual. Los datos que escribas en los formularios se usan solo dentro de tu navegador para mostrar cómo funcionaría la compra y no se envían a ningún servidor.</p>
      <h3>Datos que usas en la demo</h3>
      <ul>
        <li>Datos de contacto y entrega que capturas en el checkout de ejemplo.</li>
        <li>Datos de tarjeta de demostración precargados; no son datos reales.</li>
        <li>El contenido del carrito y tus favoritos, guardados en el almacenamiento local de tu navegador.</li>
      </ul>
      <h3>Uso y conservación</h3>
      <p>La información se utiliza únicamente para simular el flujo de compra. Puedes borrarla eliminando los datos del sitio en tu navegador o vaciando el carrito y tus favoritos.</p>
      <p class="info-note">Texto de ejemplo para el prototipo. Antes de publicar una tienda real, este aviso debe revisarse y adaptarse a la normativa aplicable y a los procesos de la boutique.</p>
    `
  };

  const state = {
    filter: 'todos',
    wishlist: [],
    cardSize: {},
    cart: [],
    spotSize: 'M',
    modal: null,
    checkout: null,
    toastAction: null
  };
  let toastTimer = null;

  const refs = {
    html: document.documentElement,
    grid: document.getElementById('productGrid'),
    catalogCount: document.getElementById('catalogCount'),
    searchInput: document.getElementById('searchInput'),
    searchPopular: document.getElementById('searchPopular'),
    searchResults: document.getElementById('searchResults'),
    searchSuggestions: document.getElementById('searchSuggestions'),
    productDialog: document.getElementById('productDialog'),
    productModalContent: document.getElementById('productModalContent'),
    mobileMenu: document.getElementById('mobileMenu'),
    searchDialog: document.getElementById('searchDialog'),
    cartDrawer: document.getElementById('cartDrawer'),
    cartItems: document.getElementById('cartItems'),
    cartEmpty: document.getElementById('cartEmpty'),
    cartFoot: document.getElementById('cartFoot'),
    cartShip: document.getElementById('cartShip'),
    cartShipText: document.getElementById('cartShipText'),
    cartShipBar: document.getElementById('cartShipBar'),
    cartSubtotal: document.getElementById('cartSubtotal'),
    cartCount: document.getElementById('cartCount'),
    cartOpen: document.getElementById('cartOpen'),
    cartTitleCount: document.getElementById('cartTitleCount'),
    checkoutDialog: document.getElementById('checkoutDialog'),
    checkoutProgress: document.getElementById('checkoutProgress'),
    checkoutMain: document.getElementById('checkoutMain'),
    checkoutSummary: document.getElementById('checkoutSummary'),
    accountDialog: document.getElementById('accountDialog'),
    accountForm: document.getElementById('accountForm'),
    accountEmail: document.getElementById('accountEmail'),
    accountEmailError: document.getElementById('accountEmailError'),
    accountNote: document.getElementById('accountNote'),
    infoDialog: document.getElementById('infoDialog'),
    infoContent: document.getElementById('infoContent'),
    toast: document.getElementById('toast'),
    toastText: document.getElementById('toastText'),
    toastAction: document.getElementById('toastAction'),
    toastClose: document.getElementById('toastClose')
  };

  /* ------------------------------------------------------------------------
   * Utilidades
   * ---------------------------------------------------------------------- */

  function escapeHTML(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function money(amount) {
    return '$' + Number(amount).toLocaleString('es-MX');
  }

  function normalizeText(value) {
    return String(value)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  function icon(name) {
    return `<svg class="icon" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
  }

  function productById(id) {
    return PRODUCTS.find((product) => product.id === id) || null;
  }

  function quantityLabel(count, singular, plural) {
    return `${count} ${count === 1 ? singular : plural}`;
  }

  function itemKey(id, size) {
    return `${id}|${size}`;
  }

  function parseKey(key) {
    const [id, ...rest] = String(key).split('|');
    return { id, size: rest.join('|') };
  }

  function stockAt(product, size) {
    if (!product || !size) return 0;
    return Number(product.sizes[size]) || 0;
  }

  function availableSizes(product) {
    if (!product) return [];
    return Object.keys(product.sizes).filter((size) => stockAt(product, size) > 0);
  }

  function firstAvailableSize(product) {
    return availableSizes(product)[0] || null;
  }

  function badgeHTML(product) {
    if (product.soldOut) return '<span class="badge badge--agotado">Agotado</span>';
    if (product.badge === 'Nuevo') return '<span class="badge badge--nuevo">Nuevo</span>';
    return '';
  }

  function sizeName(product, size) {
    return product.single ? 'talla única' : `talla ${size}`;
  }

  function stockInfo(product, size) {
    if (product.soldOut) {
      return {
        out: true,
        line: 'Agotado por el momento',
        detail: 'Escríbenos por WhatsApp y te avisamos en cuanto vuelva a estar disponible.'
      };
    }
    const stock = stockAt(product, size);
    const label = sizeName(product, size);
    if (!stock) {
      return {
        out: true,
        line: 'Sin existencias en esta talla',
        detail: 'Elige otra talla disponible o escríbenos por WhatsApp para ayudarte a encontrarla.'
      };
    }
    const detail = stock === 1
      ? `Queda 1 pieza en ${label}`
      : `Quedan ${stock} piezas en ${label}`;
    return { out: false, line: 'Disponible en línea y en boutique', detail };
  }

  function readStore(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      /* El prototipo sigue funcionando en memoria si el navegador bloquea el almacenamiento. */
    }
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function scrollToElement(element) {
    if (!element) return;
    element.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  }

  function saveCart() {
    writeStore(STORAGE_KEYS.cart, state.cart);
  }

  function createCheckoutState() {
    return {
      step: 1,
      delivery: 'local',
      payment: 'tarjeta',
      customer: {
        nombre: 'Mariana López',
        telefono: '55 4821 9036',
        email: 'mariana@correo.com',
        calle: 'Av. Madero 245',
        colonia: 'Col. Centro',
        ciudad: 'Ciudad de México',
        estado: 'CDMX',
        cp: '06000',
        notas: ''
      },
      card: {
        number: '4242 4242 4242 4242',
        name: 'Mariana López',
        exp: '12/29',
        cvc: '123'
      },
      errors: {},
      order: null
    };
  }

  function sanitizeWishlist(raw) {
    if (!Array.isArray(raw)) return [];
    return [...new Set(raw)].filter((id) => Boolean(productById(id)));
  }

  function cartQuantity(productId, size) {
    const item = state.cart.find((entry) => entry.id === productId && entry.size === size);
    return item ? item.qty : 0;
  }

  function sanitizeCart(raw) {
    if (!Array.isArray(raw)) return [];
    const clean = [];
    const merged = new Map();
    raw.forEach((entry) => {
      if (!entry || typeof entry !== 'object') return;
      const product = productById(entry.id);
      if (!product) return;
      const size = typeof entry.size === 'string' ? entry.size : '';
      const stock = stockAt(product, size);
      if (!stock) return;
      const qty = Math.floor(Number(entry.qty));
      if (!Number.isFinite(qty) || qty < 1) return;
      const key = itemKey(product.id, size);
      if (merged.has(key)) {
        const existing = merged.get(key);
        existing.qty = Math.min(stock, existing.qty + qty);
        return;
      }
      const item = { id: product.id, size, qty: Math.min(stock, qty) };
      merged.set(key, item);
      clean.push(item);
    });
    return clean;
  }

  function cartSubtotal() {
    return state.cart.reduce((sum, item) => {
      const product = productById(item.id);
      return sum + (product ? product.price * item.qty : 0);
    }, 0);
  }

  function cartItemCount() {
    return state.cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function deliveryFee(deliveryId, subtotal) {
    const option = DELIVERY_OPTIONS.find((entry) => entry.id === deliveryId);
    if (!option) return null;
    if (option.id === 'local') {
      return subtotal >= FREE_LOCAL_SHIPPING ? 0 : option.base;
    }
    return option.base;
  }

  /* ------------------------------------------------------------------------
   * Diálogos y avisos
   * ---------------------------------------------------------------------- */

  function syncToastHost(dialogs = [...document.querySelectorAll('dialog[open]')]) {
    if (!refs.toast) return;
    const host = dialogs.length ? dialogs[dialogs.length - 1] : document.body;
    if (refs.toast.parentElement !== host) host.appendChild(refs.toast);
  }

  function syncScrollLock() {
    const openDialogs = [...document.querySelectorAll('dialog[open]')];
    refs.html.classList.toggle('no-scroll', openDialogs.length > 0);
    syncToastHost(openDialogs);
  }

  function openDialog(dialog) {
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    syncScrollLock();
  }

  function closeDialog(dialog) {
    if (!dialog || !dialog.open) return;
    dialog.close();
    syncScrollLock();
  }

  function closeAllDialogs(except = null) {
    document.querySelectorAll('dialog[open]').forEach((dialog) => {
      if (dialog !== except) dialog.close();
    });
    syncScrollLock();
  }

  function hideToast() {
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = null;
    state.toastAction = null;
    refs.toast.classList.remove('is-visible');
    if (refs.toast.parentElement !== document.body) document.body.appendChild(refs.toast);
  }

  function showToast(message, options = {}) {
    const { error = false, actionLabel = '', onAction = null, duration = 0 } = options;
    if (toastTimer) window.clearTimeout(toastTimer);
    syncToastHost();
    refs.toastText.textContent = message;
    refs.toast.classList.toggle('is-error', Boolean(error));
    const use = refs.toast.querySelector('.toast-icon use');
    if (use) use.setAttribute('href', error ? '#i-info' : '#i-check');
    if (actionLabel && typeof onAction === 'function') {
      refs.toastAction.textContent = actionLabel;
      refs.toastAction.hidden = false;
      state.toastAction = onAction;
    } else {
      refs.toastAction.hidden = true;
      state.toastAction = null;
    }
    refs.toast.classList.add('is-visible');
    toastTimer = window.setTimeout(hideToast, duration || (actionLabel ? 5500 : 3800));
  }

  /* ------------------------------------------------------------------------
   * Catálogo, filtros y favoritos
   * ---------------------------------------------------------------------- */

  function matchesFilter(product, filter) {
    if (filter === 'todos') return true;
    if (filter === 'nuevo') return product.badge === 'Nuevo';
    return product.category === filter;
  }

  function filteredProducts() {
    return PRODUCTS.filter((product) => matchesFilter(product, state.filter));
  }

  function filterCount(filter) {
    return PRODUCTS.filter((product) => matchesFilter(product, filter)).length;
  }

  function selectedCardSize(product) {
    if (product.soldOut) {
      state.cardSize[product.id] = null;
      return null;
    }
    if (product.single) {
      state.cardSize[product.id] = 'Única';
      return 'Única';
    }
    let size = state.cardSize[product.id];
    if (!size || stockAt(product, size) <= 0) size = firstAvailableSize(product);
    state.cardSize[product.id] = size;
    return size;
  }

  function addButtonState(product, size) {
    if (product.soldOut || !size) {
      return { disabled: true, label: 'Agotado', title: 'Esta pieza está agotada por el momento.', aria: `${product.name} agotado` };
    }
    const remaining = stockAt(product, size) - cartQuantity(product.id, size);
    if (remaining <= 0) {
      return {
        disabled: true,
        label: 'Máximo en carrito',
        title: `Ya tienes en el carrito todas las piezas disponibles en ${sizeName(product, size)}.`,
        aria: `${product.name}: máximo disponible en carrito`
      };
    }
    return {
      disabled: false,
      label: 'Agregar',
      title: `Agregar ${product.name} en ${sizeName(product, size)}`,
      aria: `Agregar ${product.name} en ${sizeName(product, size)} al carrito`
    };
  }

  function productCardHTML(product) {
    const selected = selectedCardSize(product);
    const button = addButtonState(product, selected);
    const wished = state.wishlist.includes(product.id);
    const sizesHTML = product.single
      ? '<p class="size-single">Talla única</p>'
      : `<div class="size-picker" role="group" aria-label="Talla de ${escapeHTML(product.name)}">
          ${SIZES.map((size) => {
            const stock = stockAt(product, size);
            const isSelected = size === selected;
            return `<button class="size-btn${isSelected ? ' is-selected' : ''}" type="button"
              data-card-size="${size}" data-product-id="${product.id}"
              aria-pressed="${isSelected}" ${stock <= 0 ? 'disabled' : ''}
              aria-label="Talla ${size}, ${stock > 0 ? `${stock} disponibles` : 'agotada'}">${size}</button>`;
          }).join('')}
        </div>`;

    return `<article class="product-card${product.soldOut ? ' is-soldout' : ''}" data-product="${product.id}">
      <div class="product-media">
        ${badgeHTML(product)}
        <button class="product-open" type="button" data-open-product="${product.id}" aria-label="Ver detalle de ${escapeHTML(product.name)}">
          <img src="${product.image}" alt="${escapeHTML(product.alt)}" loading="lazy" decoding="async">
          <span class="product-quick">${icon('eye')} Vista rápida</span>
        </button>
        <button class="wish-btn" type="button" data-wish="${product.id}" aria-pressed="${wished}"
          aria-label="${wished ? `Quitar ${escapeHTML(product.name)} de favoritos` : `Agregar ${escapeHTML(product.name)} a favoritos`}">
          ${icon('heart')}
        </button>
      </div>
      <p class="product-cat">${escapeHTML(product.categoryLabel)}</p>
      <h3 class="product-name"><button type="button" data-open-product="${product.id}">${escapeHTML(product.name)}</button></h3>
      <p class="product-price">${money(product.price)} <small>MXN</small></p>
      ${sizesHTML}
      <button class="btn btn--add" type="button" data-add-product="${product.id}" ${button.disabled ? 'disabled' : ''}
        title="${escapeHTML(button.title)}" aria-label="${escapeHTML(button.aria)}">
        ${icon('bag')}${button.label}
      </button>
    </article>`;
  }

  function updateFilterCounts() {
    FILTERS.forEach((filter) => {
      const count = filterCount(filter);
      document.querySelectorAll(`[data-count="${filter}"]`).forEach((node) => {
        node.textContent = String(count);
      });
      document.querySelectorAll(`[data-cat-count="${filter}"]`).forEach((node) => {
        node.textContent = quantityLabel(count, 'pieza', 'piezas');
      });
    });
  }

  function updateFilterUI() {
    document.querySelectorAll('.filter-chip[data-filter]').forEach((chip) => {
      const active = chip.dataset.filter === state.filter;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('.category-card[data-category]').forEach((card) => {
      const active = card.dataset.category === state.filter;
      card.classList.toggle('is-active', active);
      card.setAttribute('aria-pressed', String(active));
    });
  }

  function renderCatalog() {
    const items = filteredProducts();
    refs.grid.innerHTML = items.length
      ? items.map(productCardHTML).join('')
      : '<p class="catalog-empty">No hay piezas disponibles con este filtro por ahora.</p>';
    refs.catalogCount.textContent = `Mostrando ${quantityLabel(items.length, 'pieza', 'piezas')}`;
    updateFilterCounts();
  }

  function setFilter(filter) {
    if (!FILTERS.includes(filter)) return;
    state.filter = filter;
    updateFilterUI();
    renderCatalog();
  }

  function syncCard(product) {
    const card = refs.grid.querySelector(`.product-card[data-product="${product.id}"]`);
    if (!card) return;
    const selected = selectedCardSize(product);
    card.querySelectorAll('[data-card-size]').forEach((button) => {
      const active = button.dataset.cardSize === selected;
      button.classList.toggle('is-selected', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const addButton = card.querySelector('[data-add-product]');
    if (!addButton) return;
    const info = addButtonState(product, selected);
    addButton.disabled = info.disabled;
    addButton.title = info.title;
    addButton.setAttribute('aria-label', info.aria);
    addButton.innerHTML = `${icon('bag')}${info.label}`;
  }

  function syncWishlistButtons(productId) {
    const wished = state.wishlist.includes(productId);
    const product = productById(productId);
    if (!product) return;
    document.querySelectorAll(`[data-wish="${productId}"]`).forEach((button) => {
      button.setAttribute('aria-pressed', String(wished));
      button.setAttribute('aria-label', wished
        ? `Quitar ${product.name} de favoritos`
        : `Agregar ${product.name} a favoritos`);
    });
  }

  function toggleWishlist(productId) {
    const product = productById(productId);
    if (!product) return;
    const index = state.wishlist.indexOf(productId);
    let added;
    if (index >= 0) {
      state.wishlist.splice(index, 1);
      added = false;
    } else {
      state.wishlist.push(productId);
      added = true;
    }
    writeStore(STORAGE_KEYS.wishlist, state.wishlist);
    syncWishlistButtons(productId);
    showToast(added
      ? `${product.name} se agregó a tus favoritos.`
      : `${product.name} se quitó de tus favoritos.`);
  }

  /* ------------------------------------------------------------------------
   * Ficha destacada y galerías
   * ---------------------------------------------------------------------- */

  function syncSpotlight() {
    const product = productById('lirio');
    if (!product) return;
    if (stockAt(product, state.spotSize) <= 0) {
      state.spotSize = firstAvailableSize(product) || 'M';
    }
    document.querySelectorAll('[data-spot-size]').forEach((button) => {
      const active = button.dataset.spotSize === state.spotSize;
      button.classList.toggle('is-selected', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const info = stockInfo(product, state.spotSize);
    const line = document.querySelector('#ficha .stock-line');
    const detail = document.getElementById('spotlightStockDetail');
    if (line) {
      line.classList.toggle('is-out', info.out);
      const textNode = line.querySelector('[data-spot-stock-text]');
      if (textNode) {
        textNode.textContent = info.line;
      } else {
        line.lastChild.textContent = info.line;
      }
    }
    if (detail) detail.textContent = info.detail;
  }

  function setSpotlightGallery(button) {
    const gallery = button.closest('[data-gallery]');
    if (!gallery) return;
    const position = button.dataset.pos || '50% 24%';
    const scale = button.dataset.scale || '1.02';
    gallery.querySelectorAll('[data-gallery-thumb]').forEach((thumb) => {
      const active = thumb === button;
      thumb.classList.toggle('is-active', active);
      thumb.setAttribute('aria-selected', String(active));
    });
    const image = gallery.querySelector('[data-gallery-image]');
    if (image) {
      image.style.setProperty('--pos', position);
      image.style.setProperty('--scale', scale);
    }
    const caption = gallery.querySelector('[data-gallery-caption]');
    if (caption) caption.textContent = button.dataset.label || 'Frontal';
  }

  /* ------------------------------------------------------------------------
   * Búsqueda
   * ---------------------------------------------------------------------- */

  function searchProducts(query) {
    const tokens = normalizeText(query).trim().split(/\s+/).filter(Boolean);
    if (!tokens.length) return [];
    return PRODUCTS.filter((product) => {
      const haystack = normalizeText([
        product.name,
        product.categoryLabel,
        product.badge || '',
        product.desc,
        product.soldOut ? 'agotado' : ''
      ].join(' '));
      return tokens.every((token) => haystack.includes(token));
    });
  }

  function searchResultHTML(product) {
    const meta = `${product.categoryLabel} · ${product.soldOut ? 'Agotado' : product.badge === 'Nuevo' ? 'Nuevo' : 'Selección'}`;
    return `<button class="search-result${product.soldOut ? ' is-soldout' : ''}" type="button" data-open-product="${product.id}">
      <img src="${product.image}" alt="" loading="lazy">
      <span class="search-result-info">
        <span class="search-result-name">${escapeHTML(product.name)}</span>
        <span class="search-result-meta">${escapeHTML(meta)}</span>
      </span>
      <span class="search-result-price">${money(product.price)}</span>
    </button>`;
  }

  function renderSearchSuggestions() {
    const suggestions = ['lirio', 'marea', 'cobre'].map(productById).filter(Boolean);
    refs.searchSuggestions.innerHTML = suggestions.map(searchResultHTML).join('');
  }

  function handleSearchInput() {
    const query = refs.searchInput.value.trim();
    if (!query) {
      refs.searchPopular.hidden = false;
      refs.searchResults.hidden = true;
      refs.searchResults.innerHTML = '';
      return;
    }
    refs.searchPopular.hidden = true;
    refs.searchResults.hidden = false;
    const matches = searchProducts(query);
    refs.searchResults.innerHTML = matches.length
      ? matches.map(searchResultHTML).join('')
      : `<p class="search-empty">No encontramos piezas para «${escapeHTML(query)}». Prueba con “vestido”, “bolsa” o “nuevo”.</p>`;
  }

  function openSearch() {
    closeAllDialogs();
    refs.searchInput.value = '';
    renderSearchSuggestions();
    handleSearchInput();
    openDialog(refs.searchDialog);
    window.requestAnimationFrame(() => refs.searchInput.focus());
  }

  /* ------------------------------------------------------------------------
   * Ficha de producto en modal
   * ---------------------------------------------------------------------- */

  function openProduct(productId) {
    const product = productById(productId);
    if (!product) return;
    closeAllDialogs();
    let size = selectedCardSize(product);
    if (size && stockAt(product, size) <= 0) size = firstAvailableSize(product);
    if (product.soldOut) size = null;
    state.modal = { id: product.id, size, view: 0 };
    renderProductModal();
    openDialog(refs.productDialog);
    refs.productDialog.scrollTop = 0;
  }

  function modalSizeButtonsHTML(product, selectedSize) {
    const sizes = product.single ? ['Única'] : SIZES;
    return sizes.map((size) => {
      const stock = stockAt(product, size);
      const selected = size === selectedSize;
      return `<button class="size-btn${selected ? ' is-selected' : ''}" type="button"
        data-modal-size="${size}" aria-pressed="${selected}" ${stock <= 0 ? 'disabled' : ''}
        aria-label="Talla ${size}, ${stock > 0 ? `${stock} disponibles` : 'agotada'}">${size}</button>`;
    }).join('');
  }

  function renderProductModal() {
    if (!state.modal) return;
    const product = productById(state.modal.id);
    if (!product) return;
    const view = GALLERY_VIEWS[state.modal.view] || GALLERY_VIEWS[0];
    const info = stockInfo(product, state.modal.size);
    const sizeButtons = modalSizeButtonsHTML(product, state.modal.size);
    const thumbnails = GALLERY_VIEWS.map((entry, index) => {
      const active = index === 0;
      return `<button class="gallery-thumb${active ? ' is-active' : ''}" type="button" role="tab"
        aria-selected="${active}" aria-label="${entry.label} de ${escapeHTML(product.name)}"
        data-modal-thumb="${index}" style="--pos:${entry.pos}; --scale:${entry.scale}">
        <img src="${product.image}" alt="" loading="lazy" style="--pos:${entry.pos}; --scale:${entry.scale}">
      </button>`;
    }).join('');
    const detailItems = product.details.map((item) => `<li>${escapeHTML(item)}</li>`).join('');
    const disabled = info.out ? 'disabled' : '';

    refs.productModalContent.innerHTML = `<div class="product-modal-grid">
      <div class="product-gallery" data-gallery="modal">
        <div class="gallery-thumbs" role="tablist" aria-label="Vistas de ${escapeHTML(product.name)}">
          ${thumbnails}
        </div>
        <div class="gallery-main">
          <img src="${product.image}" alt="${escapeHTML(product.alt)}" data-modal-image
            style="--pos:${view.pos}; --scale:${view.scale}">
          ${badgeHTML(product)}
          <span class="gallery-caption" data-modal-caption>${view.label}</span>
        </div>
      </div>
      <div class="product-modal-info">
        <p class="eyebrow">${escapeHTML(product.categoryLabel)} · ${product.soldOut ? 'Sin existencias' : 'Selección Casa Ámbar'}</p>
        <h2 id="productModalTitle">${escapeHTML(product.name)}</h2>
        <p class="spotlight-price">${money(product.price)} <small>MXN</small></p>
        <p class="spotlight-desc">${escapeHTML(product.desc)}</p>
        <div class="option-block">
          <div class="option-label-row">
            <span class="option-label">Talla</span>
            <button class="link-small" type="button" data-open-info="sizes">Guía de tallas</button>
          </div>
          <div class="size-picker size-picker--lg" role="group" aria-label="Talla de ${escapeHTML(product.name)}">
            ${sizeButtons}
          </div>
          <p class="stock-line${info.out ? ' is-out' : ''}" data-modal-stock-line>
            <span class="stock-dot" aria-hidden="true"></span><span data-modal-stock-text>${info.line}</span>
          </p>
          <p class="stock-detail" data-modal-stock-detail>${info.detail}</p>
        </div>
        <div class="spotlight-cta modal-cta">
          <button class="btn btn--primary" type="button" data-modal-add ${disabled}>${icon('bag')} Agregar al carrito</button>
          <button class="btn btn--outline" type="button" data-modal-buy ${disabled}>Comprar ahora</button>
        </div>
        <div class="payment-note">
          ${icon('lock')}
          <div>
            <p><strong>Pago seguro.</strong> Tarjeta de crédito o débito, o pago en sucursal al recoger tu pedido.</p>
            <div class="pay-badges" aria-label="Métodos de pago aceptados">
              <span class="pay-badge pay-badge--visa">VISA</span>
              <span class="pay-badge">Mastercard</span>
              <span class="pay-badge">AMEX</span>
              <span class="pay-badge">Pago en sucursal</span>
            </div>
          </div>
        </div>
        <details class="info-accordion" open>
          <summary>Características y tela ${icon('chevron')}</summary>
          <div class="accordion-body"><ul>${detailItems}</ul></div>
        </details>
        <details class="info-accordion">
          <summary>Envíos y devoluciones ${icon('chevron')}</summary>
          <div class="accordion-body">
            <p>Entrega local en 24–48 h, paquetería nacional en 3–6 días hábiles, recolección en boutique el mismo día o envío por aplicación en 1–3 h. Cambios y devoluciones sin costo dentro de los primeros 30 días, con etiqueta y empaque originales.</p>
          </div>
        </details>
      </div>
    </div>`;
  }

  function setModalGallery(index) {
    if (!state.modal) return;
    const product = productById(state.modal.id);
    const view = GALLERY_VIEWS[index];
    if (!product || !view) return;
    state.modal.view = index;
    const modal = refs.productModalContent;
    modal.querySelectorAll('[data-modal-thumb]').forEach((thumb) => {
      const active = Number(thumb.dataset.modalThumb) === index;
      thumb.classList.toggle('is-active', active);
      thumb.setAttribute('aria-selected', String(active));
    });
    const image = modal.querySelector('[data-modal-image]');
    if (image) {
      image.style.setProperty('--pos', view.pos);
      image.style.setProperty('--scale', view.scale);
    }
    const caption = modal.querySelector('[data-modal-caption]');
    if (caption) caption.textContent = view.label;
  }

  function selectModalSize(size) {
    if (!state.modal) return;
    const product = productById(state.modal.id);
    if (!product || stockAt(product, size) <= 0) return;
    state.modal.size = size;
    const modal = refs.productModalContent;
    modal.querySelectorAll('[data-modal-size]').forEach((button) => {
      const active = button.dataset.modalSize === size;
      button.classList.toggle('is-selected', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const info = stockInfo(product, size);
    const line = modal.querySelector('[data-modal-stock-line]');
    const text = modal.querySelector('[data-modal-stock-text]');
    const detail = modal.querySelector('[data-modal-stock-detail]');
    if (line) line.classList.toggle('is-out', info.out);
    if (text) text.textContent = info.line;
    if (detail) detail.textContent = info.detail;
    const disabled = info.out;
    modal.querySelectorAll('[data-modal-add], [data-modal-buy]').forEach((button) => {
      button.disabled = disabled;
    });
  }

  /* ------------------------------------------------------------------------
   * Carrito
   * ---------------------------------------------------------------------- */

  function addToCart(productId, size, options = {}) {
    const product = productById(productId);
    if (!product) return false;
    const selectedSize = size || selectedCardSize(product);
    const stock = stockAt(product, selectedSize);
    const label = selectedSize ? sizeName(product, selectedSize) : 'esta talla';

    if (!stock) {
      if (!options.silent) showToast(`Lo sentimos, ${product.name} está agotado en ${label}.`, { error: true });
      return false;
    }

    const existing = state.cart.find((item) => item.id === product.id && item.size === selectedSize);
    const inCart = existing ? existing.qty : 0;
    if (inCart >= stock) {
      if (!options.silent) {
        showToast(`Ya tienes en el carrito todas las piezas disponibles de ${product.name} (${label}).`, { error: true });
      }
      return false;
    }

    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ id: product.id, size: selectedSize, qty: 1 });
    }
    saveCart();
    renderCart();
    renderCatalog();

    if (options.openCheckoutAfter) {
      closeAllDialogs();
      openCheckout();
    } else if (!options.silent) {
      showToast(`${product.name} (${label}) se agregó al carrito.`, {
        actionLabel: 'Ver carrito',
        onAction: openCart
      });
    }
    return true;
  }

  function openCart() {
    closeAllDialogs();
    hideToast();
    renderCart();
    openDialog(refs.cartDrawer);
  }

  function cartItemHTML(item) {
    const product = productById(item.id);
    if (!product) return '';
    const key = itemKey(item.id, item.size);
    const stock = stockAt(product, item.size);
    return `<div class="cart-item" data-cart-item="${escapeHTML(key)}">
      <button class="cart-thumb" type="button" data-cart-open="${product.id}" aria-label="Ver ${escapeHTML(product.name)}">
        <img src="${product.image}" alt="${escapeHTML(product.alt)}" loading="lazy">
      </button>
      <div class="cart-item-info">
        <p class="cart-item-cat">${escapeHTML(product.categoryLabel)}</p>
        <h3 class="cart-item-name">${escapeHTML(product.name)}</h3>
        <p class="cart-item-meta">${product.single ? 'Talla única' : `Talla ${escapeHTML(item.size)}`} · ${money(product.price)} c/u</p>
        <div class="cart-item-bottom">
          <div class="qty" role="group" aria-label="Cantidad de ${escapeHTML(product.name)}, talla ${escapeHTML(item.size)}">
            <button type="button" data-qty-dec data-key="${escapeHTML(key)}" aria-label="Quitar una pieza" ${item.qty <= 1 ? 'disabled' : ''}>
              ${icon('minus')}
            </button>
            <span aria-live="polite">${item.qty}</span>
            <button type="button" data-qty-inc data-key="${escapeHTML(key)}" aria-label="Agregar una pieza" ${item.qty >= stock ? 'disabled' : ''}>
              ${icon('plus')}
            </button>
          </div>
          <span class="cart-item-price">${money(product.price * item.qty)}</span>
        </div>
      </div>
      <button class="cart-remove" type="button" data-cart-remove data-key="${escapeHTML(key)}" aria-label="Eliminar ${escapeHTML(product.name)} del carrito">
        ${icon('trash')}
      </button>
    </div>`;
  }

  function renderCart() {
    const subtotal = cartSubtotal();
    const count = cartItemCount();
    refs.cartCount.textContent = String(count);
    refs.cartCount.closest('.cart-btn').classList.toggle('has-items', count > 0);
    refs.cartOpen.setAttribute('aria-label', `Abrir carrito, ${quantityLabel(count, 'producto', 'productos')}`);
    refs.cartTitleCount.textContent = `(${count})`;

    if (!count) {
      refs.cartItems.innerHTML = '';
      refs.cartEmpty.hidden = false;
      refs.cartFoot.hidden = true;
      refs.cartShip.hidden = true;
      return;
    }

    refs.cartEmpty.hidden = true;
    refs.cartFoot.hidden = false;
    refs.cartShip.hidden = false;
    const remaining = Math.max(0, FREE_LOCAL_SHIPPING - subtotal);
    const progress = Math.min(100, Math.round((subtotal / FREE_LOCAL_SHIPPING) * 100));
    refs.cartShipText.innerHTML = remaining > 0
      ? `Te faltan <strong>${money(remaining)}</strong> para tener envío local gratis.`
      : '¡Listo! Tu pedido tiene <strong>envío local gratis</strong>.';
    refs.cartShipBar.style.width = `${progress}%`;
    refs.cartItems.innerHTML = state.cart.map(cartItemHTML).join('');
    refs.cartSubtotal.textContent = money(subtotal);
  }

  function changeCartQuantity(key, delta) {
    const { id, size } = parseKey(key);
    const item = state.cart.find((entry) => entry.id === id && entry.size === size);
    const product = productById(id);
    if (!item || !product) return;
    if (delta > 0) {
      if (item.qty >= stockAt(product, size)) {
        showToast(`Ya no hay más piezas disponibles de ${product.name} en ${sizeName(product, size)}.`, { error: true });
        return;
      }
      item.qty += 1;
    } else {
      if (item.qty <= 1) return;
      item.qty -= 1;
    }
    saveCart();
    renderCart();
    renderCatalog();
  }

  function removeCartItem(key) {
    const { id, size } = parseKey(key);
    const index = state.cart.findIndex((entry) => entry.id === id && entry.size === size);
    if (index < 0) return;
    const product = productById(id);
    state.cart.splice(index, 1);
    saveCart();
    renderCart();
    renderCatalog();
    if (product) {
      showToast(`${product.name} (${sizeName(product, size)}) se eliminó del carrito.`);
    }
  }

  /* ------------------------------------------------------------------------
   * Checkout
   * ---------------------------------------------------------------------- */

  function syncPaymentWithDelivery() {
    const checkout = state.checkout;
    if (!checkout) return;
    const allowsStorePayment = checkout.delivery === 'local' || checkout.delivery === 'boutique';
    if (checkout.payment === 'sucursal' && !allowsStorePayment) {
      checkout.payment = 'tarjeta';
    }
  }

  function allowsStorePayment() {
    return state.checkout && (state.checkout.delivery === 'local' || state.checkout.delivery === 'boutique');
  }

  function openCheckout() {
    if (!state.cart.length) {
      showToast('Tu carrito está vacío. Agrega una pieza para continuar.', { error: true });
      return;
    }
    closeAllDialogs();
    hideToast();
    if (!state.checkout || state.checkout.order) state.checkout = createCheckoutState();
    state.checkout.step = 1;
    state.checkout.order = null;
    state.checkout.errors = {};
    if (!DELIVERY_OPTIONS.some((option) => option.id === state.checkout.delivery)) {
      state.checkout.delivery = 'local';
    }
    syncPaymentWithDelivery();
    renderCheckout();
    openDialog(refs.checkoutDialog);
    focusCheckoutHeading();
  }

  function deliveryOption(deliveryId) {
    return DELIVERY_OPTIONS.find((option) => option.id === deliveryId) || null;
  }

  function paymentOption(paymentId) {
    return PAYMENT_OPTIONS.find((option) => option.id === paymentId) || null;
  }

  function deliveryEstimate(deliveryId) {
    switch (deliveryId) {
      case 'local': return '24–48 h';
      case 'nacional': return '3–6 días hábiles';
      case 'boutique': return 'Listo en 2 h';
      case 'app': return '1–3 h';
      default: return '';
    }
  }

  function shippingLineLabel(deliveryId) {
    switch (deliveryId) {
      case 'local': return 'Envío local';
      case 'nacional': return 'Paquetería nacional';
      case 'boutique': return 'Recolección';
      case 'app': return 'Envío por app';
      default: return 'Envío';
    }
  }

  function renderCheckout(options = {}) {
    const checkout = state.checkout;
    if (!checkout) return;
    const previousScroll = refs.checkoutDialog.scrollTop;
    renderCheckoutProgress();
    refs.checkoutMain.innerHTML = checkout.step === 1
      ? deliveryStepHTML()
      : checkout.step === 2
        ? paymentStepHTML()
        : confirmationHTML(checkout.order);
    renderCheckoutSummary();
    if (options.preserveScroll) {
      refs.checkoutDialog.scrollTop = previousScroll;
    } else {
      refs.checkoutDialog.scrollTop = 0;
    }
  }

  function renderCheckoutProgress() {
    const step = state.checkout.step;
    const labels = ['Entrega', 'Pago', 'Confirmación'];
    refs.checkoutProgress.innerHTML = labels.map((label, index) => {
      const number = index + 1;
      const done = number < step;
      const active = number === step;
      const classes = `step${done ? ' is-done' : ''}${active ? ' is-active' : ''}`;
      const dot = done ? icon('check') : String(number);
      const inner = `<span class="step-dot">${dot}</span>${label}`;
      if (done && step < 3) {
        return `<button class="${classes}" type="button" data-step-back="${number}" aria-label="Volver al paso ${number}: ${label}">${inner}</button>`;
      }
      return `<span class="${classes}"${active ? ' aria-current="step"' : ''}>${inner}</span>`;
    }).join('<span class="step-sep" aria-hidden="true"></span>');
  }

  function focusCheckoutHeading() {
    const heading = refs.checkoutMain.querySelector('h2');
    if (!heading) return;
    heading.setAttribute('tabindex', '-1');
    heading.focus({ preventScroll: true });
  }

  function focusFirstCheckoutError() {
    const invalidInput = refs.checkoutMain.querySelector('.field.has-error input');
    if (invalidInput) {
      invalidInput.focus();
      return;
    }
    const deliveryError = refs.checkoutMain.querySelector('[data-delivery-error]');
    if (deliveryError) {
      refs.checkoutMain.querySelector('input[name="delivery"]')?.focus();
      return;
    }
    const paymentError = refs.checkoutMain.querySelector('[data-payment-error]');
    if (paymentError) {
      refs.checkoutMain.querySelector('input[name="payment"]:not(:disabled)')?.focus();
    }
  }

  function customerField(config) {
    const { name, label, type = 'text', full = false, placeholder = '', autocomplete = 'off', inputmode = '', maxlength = '' } = config;
    const checkout = state.checkout;
    const value = checkout.customer[name] || '';
    const error = checkout.errors[name] || '';
    const id = `checkout-${name}`;
    const errorId = `err-${name}`;
    return `<div class="field${full ? ' field--full' : ''}${error ? ' has-error' : ''}" data-field-wrap="${name}">
      <label for="${id}">${label}</label>
      <input id="${id}" name="${name}" type="${type}" value="${escapeHTML(value)}"
        data-customer-field="${name}" placeholder="${escapeHTML(placeholder)}"
        autocomplete="${autocomplete}"${inputmode ? ` inputmode="${inputmode}"` : ''}${maxlength ? ` maxlength="${maxlength}"` : ''}
        ${error ? 'aria-invalid="true" aria-describedby="' + errorId + '"' : `aria-describedby="${errorId}"`}>
      <span class="field-error" id="${errorId}" ${error ? '' : 'hidden'}>${error ? escapeHTML(error) : ''}</span>
    </div>`;
  }

  function cardField(config) {
    const { name, label, full = false, placeholder = '', maxlength = '' } = config;
    const checkout = state.checkout;
    const value = checkout.card[name] || '';
    const errorKey = `card-${name}`;
    const error = checkout.errors[errorKey] || '';
    const id = `card-${name}`;
    const errorId = `err-card-${name}`;
    return `<div class="field${full ? ' field--full' : ''}${error ? ' has-error' : ''}" data-card-wrap="${name}">
      <label for="${id}">${label}</label>
      <input id="${id}" name="${id}" type="text" value="${escapeHTML(value)}"
        data-card-field="${name}" placeholder="${escapeHTML(placeholder)}" inputmode="numeric"
        autocomplete="off"${maxlength ? ` maxlength="${maxlength}"` : ''}
        ${error ? 'aria-invalid="true" aria-describedby="' + errorId + '"' : `aria-describedby="${errorId}"`}>
      <span class="field-error" id="${errorId}" ${error ? '' : 'hidden'}>${error ? escapeHTML(error) : ''}</span>
    </div>`;
  }

  function deliveryChoiceCardsHTML() {
    const subtotal = cartSubtotal();
    const checkout = state.checkout;
    return DELIVERY_OPTIONS.map((option) => {
      const checked = checkout.delivery === option.id;
      let side;
      if (option.id === 'local') {
        const free = subtotal >= FREE_LOCAL_SHIPPING;
        side = free
          ? `<strong class="is-free">Gratis</strong><small><s>$60</s></small>`
          : `<strong>$60</strong><small>24–48 h</small>`;
      } else if (option.id === 'nacional') {
        side = `<strong>$180</strong><small>3–6 días</small>`;
      } else if (option.id === 'boutique') {
        side = `<strong class="is-free">Gratis</strong><small>Sin envío</small>`;
      } else {
        side = `<strong>Desde $95</strong><small>Tarifa base</small>`;
      }
      return `<label class="choice-card">
        <input type="radio" name="delivery" value="${option.id}" data-delivery-option ${checked ? 'checked' : ''}>
        <span class="choice-icon">${icon(option.icon)}</span>
        <span class="choice-main">
          <span class="choice-title">${option.title}<span class="choice-tag">${option.tag}</span></span>
          <span class="choice-desc">${option.desc}</span>
        </span>
        <span class="choice-side">${side}</span>
        <span class="choice-radio" aria-hidden="true"></span>
      </label>`;
    }).join('');
  }

  function deliveryNoticeHTML(deliveryId) {
    const notices = {
      local: 'Entrega local: el mensajero coordina contigo por WhatsApp. El envío es gratis en compras desde $1,500.',
      nacional: 'Paquetería nacional: te compartimos el número de guía por WhatsApp en cuanto tu pedido salga de la boutique.',
      boutique: 'Recogerás tu pedido en Av. Madero 245, Col. Centro, Ciudad de México, C.P. 06000. Te avisamos por WhatsApp cuando esté listo (aprox. 2 h).',
      app: 'Envío por aplicación: el mensajero se coordina contigo por WhatsApp. La tarifa final depende de tu zona y se paga a la app.'
    };
    if (!notices[deliveryId]) return '';
    return `<p class="delivery-detail-note">${icon('info')}<span>${notices[deliveryId]}</span></p>`;
  }

  function deliveryStepHTML() {
    const checkout = state.checkout;
    const isBoutique = checkout.delivery === 'boutique';
    const deliveryError = checkout.errors.delivery || '';
    const addressFields = isBoutique ? '' : `
      <p class="checkout-section-label">Dirección de entrega</p>
      <div class="form-grid">
        ${customerField({ name: 'calle', label: 'Calle y número', full: true, placeholder: 'Ej. Av. Madero 245', autocomplete: 'street-address' })}
        ${customerField({ name: 'colonia', label: 'Colonia', placeholder: 'Ej. Col. Centro', autocomplete: 'address-level3' })}
        ${customerField({ name: 'cp', label: 'Código postal', placeholder: '06000', autocomplete: 'postal-code', inputmode: 'numeric', maxlength: 5 })}
        ${customerField({ name: 'ciudad', label: 'Ciudad o alcaldía', placeholder: 'Ej. Ciudad de México', autocomplete: 'address-level2' })}
        ${customerField({ name: 'estado', label: 'Estado', placeholder: 'Ej. CDMX', autocomplete: 'address-level1' })}
        ${customerField({ name: 'notas', label: 'Notas para la entrega (opcional)', full: true, placeholder: 'Referencias, horario preferido o indicaciones especiales' })}
      </div>`;

    return `<section class="checkout-step" data-step="entrega" aria-labelledby="checkoutStepTitle">
      <h2 id="checkoutStepTitle">Entrega</h2>
      <p class="step-sub">Elige cómo quieres recibir tus piezas y cuéntanos a dónde las llevamos.</p>
      <p class="checkout-section-label">Método de entrega</p>
      <div class="choice-list" role="radiogroup" aria-label="Método de entrega">
        ${deliveryChoiceCardsHTML()}
      </div>
      <p class="field-error" id="deliveryError" data-delivery-error role="alert" ${deliveryError ? '' : 'hidden'}>${escapeHTML(deliveryError)}</p>
      ${deliveryNoticeHTML(checkout.delivery)}
      <p class="checkout-section-label">Datos de contacto</p>
      <div class="form-grid">
        ${customerField({ name: 'nombre', label: 'Nombre completo', full: true, placeholder: 'Tu nombre', autocomplete: 'name' })}
        ${customerField({ name: 'telefono', label: 'Teléfono / WhatsApp', type: 'tel', placeholder: '10 dígitos', autocomplete: 'tel', inputmode: 'tel' })}
        ${customerField({ name: 'email', label: 'Correo electrónico', type: 'email', placeholder: 'tu@correo.com', autocomplete: 'email' })}
      </div>
      ${isBoutique ? '<p class="field-hint">No necesitas dirección: recoges tu pedido directamente en la boutique.</p>' : ''}
      ${addressFields}
      <div class="checkout-actions">
        <button class="btn btn--text btn--back" type="button" data-checkout-cart>← Volver al carrito</button>
        <button class="btn btn--primary" type="button" data-checkout-next>Continuar con el pago ${icon('arrow-right')}</button>
      </div>
      <p class="checkout-demo-note">Vista previa: no se realizará ningún cargo real.</p>
    </section>`;
  }

  function paymentChoiceCardsHTML() {
    const checkout = state.checkout;
    const storeAllowed = allowsStorePayment();
    return PAYMENT_OPTIONS.map((option) => {
      const disabled = option.id === 'sucursal' && !storeAllowed;
      const checked = checkout.payment === option.id && !disabled;
      const side = option.id === 'tarjeta'
        ? `<strong>Seguro</strong><small>Sin cargos demo</small>`
        : `<strong class="is-free">Al recibir</strong><small>Sin cargo hoy</small>`;
      return `<label class="choice-card${disabled ? ' is-disabled' : ''}">
        <input type="radio" name="payment" value="${option.id}" data-payment-option ${checked ? 'checked' : ''} ${disabled ? 'disabled' : ''}>
        <span class="choice-icon">${icon(option.icon)}</span>
        <span class="choice-main">
          <span class="choice-title">${option.title}<span class="choice-tag">${option.tag}</span></span>
          <span class="choice-desc">${option.desc}</span>
        </span>
        <span class="choice-side">${side}</span>
        <span class="choice-radio" aria-hidden="true"></span>
      </label>`;
    }).join('');
  }

  function paymentStepHTML() {
    const checkout = state.checkout;
    const option = deliveryOption(checkout.delivery);
    const subtotal = cartSubtotal();
    const fee = deliveryFee(checkout.delivery, subtotal);
    const feeText = fee === 0 ? 'Gratis' : money(fee);
    const paymentError = checkout.errors.payment || '';
    const cardFields = checkout.payment === 'tarjeta' ? `
      <p class="checkout-section-label">Datos de la tarjeta</p>
      <div class="form-grid">
        ${cardField({ name: 'number', label: 'Número de tarjeta', full: true, placeholder: '4242 4242 4242 4242', maxlength: 19 })}
        ${cardField({ name: 'name', label: 'Nombre en la tarjeta', full: true, placeholder: 'Como aparece en la tarjeta', maxlength: 60 })}
        ${cardField({ name: 'exp', label: 'Vencimiento', placeholder: 'MM/AA', maxlength: 5 })}
        ${cardField({ name: 'cvc', label: 'CVC', placeholder: '123', maxlength: 4 })}
      </div>` : '';
    const storeNote = checkout.payment === 'sucursal' ? `
      <p class="delivery-detail-note">${icon('store')}<span>Pagarás al recibir tu pedido en efectivo o con tarjeta. Te avisamos por WhatsApp para coordinar la entrega o recolección.</span></p>` : '';

    const actionLabel = checkout.payment === 'sucursal' ? 'Confirmar pedido' : 'Confirmar pedido';
    return `<section class="checkout-step" data-step="pago" aria-labelledby="checkoutStepTitle">
      <h2 id="checkoutStepTitle">Pago</h2>
      <p class="step-sub">Elige cómo quieres pagar. Recuerda que esta es una vista previa y no se hará ningún cargo.</p>
      <div class="selected-summary">
        <div class="selected-summary-info">
          <span class="selected-summary-label">Entrega seleccionada</span>
          <span class="selected-summary-title">${option ? option.title : 'Sin método de entrega'}</span>
          <span class="selected-summary-meta">${option ? `${feeText} · ${deliveryEstimate(option.id)}` : ''}</span>
        </div>
        <button class="link-small" type="button" data-step-back="1">Cambiar</button>
      </div>
      <p class="checkout-section-label">Método de pago</p>
      <div class="choice-list" role="radiogroup" aria-label="Método de pago">
        ${paymentChoiceCardsHTML()}
      </div>
      <p class="field-error" id="paymentError" data-payment-error role="alert" ${paymentError ? '' : 'hidden'}>${escapeHTML(paymentError)}</p>
      ${cardFields}
      ${storeNote}
      <div class="demo-alert">${icon('info')}<span><strong>Vista previa.</strong> No se realizará ningún cargo real ni se enviarán datos a un servidor. La tarjeta precargada es de demostración.</span></div>
      <div class="checkout-actions">
        <button class="btn btn--text btn--back" type="button" data-step-back="1">← Volver a entrega</button>
        <button class="btn btn--primary" type="button" data-checkout-place>${actionLabel} ${icon('lock')}</button>
      </div>
      <p class="checkout-demo-note">Al confirmar verás un resumen de tu pedido de demostración.</p>
    </section>`;
  }

  function renderCheckoutSummary() {
    const checkout = state.checkout;
    if (!checkout) return;
    const order = checkout.step === 3 ? checkout.order : null;
    const items = order
      ? order.items
      : state.cart.map((item) => {
          const product = productById(item.id);
          if (!product) return null;
          return {
            id: product.id,
            name: product.name,
            size: item.size,
            sizeText: product.single ? 'Talla única' : `Talla ${item.size}`,
            qty: item.qty,
            price: product.price,
            image: product.image,
            lineTotal: product.price * item.qty
          };
        }).filter(Boolean);
    const subtotal = order ? order.subtotal : cartSubtotal();
    const count = items.reduce((sum, item) => sum + item.qty, 0);

    if (!items.length) {
      refs.checkoutSummary.innerHTML = `<h3 class="summary-title">Tu pedido <span>0 piezas</span></h3>
        <p class="summary-note">Tu carrito está vacío. Agrega una pieza para ver el resumen aquí.</p>`;
      return;
    }

    let shippingCost = null;
    let deliveryLabel = 'Envío';
    if (order) {
      shippingCost = order.shipping;
      deliveryLabel = shippingLineLabel(order.delivery);
    } else if (checkout.delivery) {
      shippingCost = deliveryFee(checkout.delivery, subtotal);
      deliveryLabel = shippingLineLabel(checkout.delivery);
    }
    const shippingValue = shippingCost === null
      ? '<span class="summary-pending">Elige un método</span>'
      : shippingCost === 0
        ? '<span class="is-free">Gratis</span>'
        : `<span>${money(shippingCost)}</span>`;
    const total = order ? order.total : subtotal + (shippingCost || 0);
    let note = 'Los costos de envío son de referencia y se confirman antes de cerrar tu pedido.';
    if (order) {
      note = `Pedido de demostración #${order.folio}. No se realizó ningún cargo.`;
    } else if (checkout.delivery === 'local' && shippingCost === 0) {
      note = 'Tu envío local es gratis por superar $1,500.';
    } else if (checkout.delivery === 'local' && shippingCost !== null) {
      note = `Te faltan ${money(Math.max(0, FREE_LOCAL_SHIPPING - subtotal))} para el envío local gratis.`;
    } else if (checkout.delivery === 'boutique') {
      note = 'Recogerás tu pedido en Av. Madero 245, Col. Centro, CDMX.';
    } else if (checkout.delivery === 'app') {
      note = 'La tarifa final de la app se confirma al coordinar la entrega.';
    }

    const itemsHTML = items.map((item) => `<div class="summary-item">
      <span class="summary-thumb">
        <img src="${item.image}" alt="" loading="lazy">
        <span class="summary-qty">${item.qty}</span>
      </span>
      <span class="summary-item-info">
        <span class="summary-item-name">${escapeHTML(item.name)}</span>
        <span class="summary-item-meta">${escapeHTML(item.sizeText)} · ${money(item.price)} c/u</span>
      </span>
      <span class="summary-item-price">${money(item.lineTotal)}</span>
    </div>`).join('');

    refs.checkoutSummary.innerHTML = `<h3 class="summary-title">Tu pedido <span>${quantityLabel(count, 'pieza', 'piezas')}</span></h3>
      <div class="summary-items">${itemsHTML}</div>
      <div class="summary-lines">
        <div class="summary-line"><span>Subtotal</span><span>${money(subtotal)}</span></div>
        <div class="summary-line"><span>${escapeHTML(deliveryLabel)}</span>${shippingValue}</div>
      </div>
      <p class="summary-note">${escapeHTML(note)}</p>
      <div class="summary-total"><span>Total</span><strong>${money(total)} <small>MXN</small></strong></div>
      <p class="summary-secure">${icon('lock')} Pago seguro · Vista previa sin cargos</p>`;
  }

  function validateDeliveryStep() {
    const checkout = state.checkout;
    const errors = {};
    if (!deliveryOption(checkout.delivery)) {
      errors.delivery = 'Elige un método de entrega para continuar.';
    }
    const customer = checkout.customer;
    if (customer.nombre.trim().length < 3) {
      errors.nombre = 'Escribe el nombre completo de quien recibe.';
    }
    if (customer.telefono.replace(/\D/g, '').length < 10) {
      errors.telefono = 'Escribe un teléfono de al menos 10 dígitos.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(customer.email.trim())) {
      errors.email = 'Escribe un correo válido (ej. nombre@correo.com).';
    }
    if (checkout.delivery && checkout.delivery !== 'boutique') {
      if (customer.calle.trim().length < 4) errors.calle = 'Escribe tu calle y número.';
      if (customer.colonia.trim().length < 2) errors.colonia = 'Escribe tu colonia.';
      if (customer.ciudad.trim().length < 2) errors.ciudad = 'Escribe tu ciudad o alcaldía.';
      if (customer.estado.trim().length < 2) errors.estado = 'Escribe tu estado.';
      if (!/^\d{5}$/.test(customer.cp.trim())) errors.cp = 'El código postal debe tener 5 dígitos.';
    }
    checkout.errors = errors;
    return Object.keys(errors).length === 0;
  }

  function validatePaymentStep() {
    const checkout = state.checkout;
    const errors = {};
    if (!paymentOption(checkout.payment)) {
      errors.payment = 'Elige un método de pago para continuar.';
    }
    if (checkout.payment === 'sucursal' && !allowsStorePayment()) {
      errors.payment = 'El pago en sucursal solo está disponible con entrega local o recolección en boutique.';
      checkout.payment = 'tarjeta';
    }
    if (checkout.payment === 'tarjeta') {
      const number = checkout.card.number.replace(/\D/g, '');
      if (number.length < 15 || number.length > 16) {
        errors['card-number'] = 'Escribe un número de tarjeta de 15 o 16 dígitos.';
      }
      if (checkout.card.name.trim().length < 3) {
        errors['card-name'] = 'Escribe el nombre como aparece en la tarjeta.';
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(checkout.card.exp.trim())) {
        errors['card-exp'] = 'Usa el formato MM/AA.';
      }
      if (!/^\d{3,4}$/.test(checkout.card.cvc.trim())) {
        errors['card-cvc'] = 'Escribe los 3 o 4 dígitos del CVC.';
      }
    }
    checkout.errors = errors;
    return Object.keys(errors).length === 0;
  }

  function goToPaymentStep() {
    if (!state.cart.length) {
      showToast('Tu carrito está vacío. Agrega una pieza para continuar.', { error: true });
      return;
    }
    if (!validateDeliveryStep()) {
      state.checkout.step = 1;
      renderCheckout();
      focusFirstCheckoutError();
      return;
    }
    state.checkout.errors = {};
    state.checkout.step = 2;
    syncPaymentWithDelivery();
    renderCheckout();
    focusCheckoutHeading();
  }

  function goToCheckoutStep(step) {
    if (!state.checkout || state.checkout.order) return;
    state.checkout.step = step === 2 ? 2 : 1;
    state.checkout.errors = {};
    syncPaymentWithDelivery();
    renderCheckout();
    focusCheckoutHeading();
  }

  function goBackToCart() {
    closeDialog(refs.checkoutDialog);
    openCart();
  }

  /* ------------------------------------------------------------------------
   * Confirmación de pedido
   * ---------------------------------------------------------------------- */

  function orderAddress(order) {
    const customer = order.customer;
    return `${customer.calle}, ${customer.colonia}, ${customer.ciudad}, ${customer.estado}, C.P. ${customer.cp}`;
  }

  function orderDeliveryDetail(order) {
    const customer = order.customer;
    const notes = customer.notas.trim() ? ` Notas: ${customer.notas.trim()}` : '';
    switch (order.delivery) {
      case 'local':
        return `${orderAddress(order)}. Entrega estimada: 24–48 h.${notes}`;
      case 'nacional':
        return `${orderAddress(order)}. Paquetería nacional: 3–6 días hábiles.${notes}`;
      case 'boutique':
        return 'Av. Madero 245, Col. Centro, Ciudad de México, C.P. 06000. Listo en aproximadamente 2 h.';
      case 'app':
        return `${orderAddress(order)}. Llegada estimada: 1–3 h por Uber Flash o DiDi Entrega.${notes}`;
      default:
        return orderAddress(order);
    }
  }

  function orderPaymentLabel(order) {
    return order.payment === 'tarjeta'
      ? `Tarjeta terminada en ${order.cardLast4 || '••••'}`
      : 'Pago en sucursal al recibir';
  }

  function orderWhatsAppMessage(order) {
    const customer = order.customer;
    const delivery = deliveryOption(order.delivery);
    const lines = [
      `Hola Casa Ámbar, quiero confirmar mi pedido de demostración #${order.folio}.`,
      ''
    ];
    order.items.forEach((item) => {
      lines.push(`• ${item.qty} × ${item.name} (${item.sizeText}) — ${money(item.lineTotal)}`);
    });
    lines.push(
      '',
      `Subtotal: ${money(order.subtotal)}`,
      `${shippingLineLabel(order.delivery)}: ${order.shipping === 0 ? 'Gratis' : money(order.shipping)}`,
      `Total: ${money(order.total)} MXN`,
      '',
      `Entrega: ${delivery ? delivery.title : order.delivery}`,
      `Pago: ${orderPaymentLabel(order)}`,
      `A nombre de: ${customer.nombre}`,
      `Teléfono: ${customer.telefono}`,
      `Correo: ${customer.email}`
    );
    if (order.delivery !== 'boutique') lines.push(`Dirección: ${orderAddress(order)}`);
    if (customer.notas.trim()) lines.push(`Notas: ${customer.notas.trim()}`);
    lines.push('', 'Este pedido es una vista previa de demostración.');
    return lines.join('\n');
  }

  function confirmationHTML(order) {
    if (!order) {
      return `<section class="checkout-step"><h2 id="checkoutStepTitle">Pedido</h2><p class="step-sub">No encontramos los datos de este pedido.</p></section>`;
    }
    const delivery = deliveryOption(order.delivery) || { title: 'Entrega', icon: 'truck' };
    const customer = order.customer;
    const firstName = customer.nombre.trim().split(/\s+/)[0] || 'gracias';
    const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderWhatsAppMessage(order))}`;
    const paymentDetail = order.payment === 'tarjeta'
      ? 'Cargo de demostración · no se realizó ningún cobro real.'
      : 'Pagarás en efectivo o con tarjeta al recibir tu pedido. No se hizo ningún cargo ahora.';
    const nextSteps = order.payment === 'tarjeta'
      ? [
          'Revisamos la disponibilidad de tus piezas y preparamos tu pedido.',
          'Te compartimos la confirmación por WhatsApp y, si elegiste paquetería, tu guía de rastreo.',
          'Recibes tu pedido en el tiempo estimado para el método que elegiste.'
        ]
      : [
          'Revisamos la disponibilidad de tus piezas y preparamos tu pedido.',
          'Te escribimos por WhatsApp para coordinar la entrega o recolección y el pago.',
          'Pagas en efectivo o con tarjeta cuando recibas tus piezas.'
        ];

    return `<div class="confirmation">
      <span class="confirm-mark" aria-hidden="true">${icon('check')}</span>
      <p class="eyebrow">Pedido de demostración</p>
      <h2 id="checkoutStepTitle">¡Gracias, ${escapeHTML(firstName)}!</h2>
      <p class="step-sub">Recibimos tu pedido de vista previa <strong>#${escapeHTML(order.folio)}</strong>. No se realizó ningún cargo ni se envió un mensaje real.</p>
      <div class="confirm-card">
        <div class="confirm-row">
          <span class="confirm-row-icon" aria-hidden="true">${icon(delivery.icon)}</span>
          <div class="confirm-row-body">
            <span class="confirm-row-label">Entrega</span>
            <strong>${escapeHTML(delivery.title)}</strong>
            <p>${escapeHTML(orderDeliveryDetail(order))}</p>
          </div>
        </div>
        <div class="confirm-row">
          <span class="confirm-row-icon" aria-hidden="true">${icon(order.payment === 'tarjeta' ? 'card' : 'store')}</span>
          <div class="confirm-row-body">
            <span class="confirm-row-label">Pago</span>
            <strong>${escapeHTML(orderPaymentLabel(order))}</strong>
            <p>${escapeHTML(paymentDetail)}</p>
          </div>
        </div>
        <div class="confirm-row">
          <span class="confirm-row-icon" aria-hidden="true">${icon('user')}</span>
          <div class="confirm-row-body">
            <span class="confirm-row-label">A nombre de</span>
            <strong>${escapeHTML(customer.nombre)}</strong>
            <p>${escapeHTML(customer.telefono)} · ${escapeHTML(customer.email)}</p>
          </div>
        </div>
      </div>
      <div class="confirm-next">
        <h3>¿Qué sigue?</h3>
        <ol>
          ${nextSteps.map((step) => `<li>${step}</li>`).join('')}
        </ol>
      </div>
      <div class="checkout-actions">
        <button class="btn btn--outline" type="button" data-checkout-done>Seguir comprando</button>
        <a class="btn btn--whatsapp-ink" href="${whatsappHref}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')} Enviar pedido por WhatsApp</a>
      </div>
      <p class="checkout-demo-note">Total de demostración: ${money(order.total)} MXN · Este pedido no genera cargos ni envíos reales.</p>
    </div>`;
  }

  function placeOrder() {
    if (!state.cart.length) {
      showToast('Tu carrito está vacío. Agrega una pieza para continuar.', { error: true });
      return;
    }
    if (!validatePaymentStep()) {
      renderCheckout();
      focusFirstCheckoutError();
      return;
    }
    const checkout = state.checkout;
    const subtotal = cartSubtotal();
    const shipping = deliveryFee(checkout.delivery, subtotal);
    const items = state.cart.map((item) => {
      const product = productById(item.id);
      return {
        id: product.id,
        name: product.name,
        size: item.size,
        sizeText: product.single ? 'Talla única' : `Talla ${item.size}`,
        qty: item.qty,
        price: product.price,
        image: product.image,
        lineTotal: product.price * item.qty
      };
    });
    const order = {
      folio: `CA-${String(Date.now()).slice(-6)}`,
      createdAt: new Date().toISOString(),
      items,
      subtotal,
      shipping: shipping || 0,
      total: subtotal + (shipping || 0),
      delivery: checkout.delivery,
      payment: checkout.payment,
      customer: { ...checkout.customer },
      cardLast4: checkout.payment === 'tarjeta' ? checkout.card.number.replace(/\D/g, '').slice(-4) : ''
    };
    checkout.order = order;
    checkout.errors = {};
    checkout.step = 3;
    state.cart = [];
    saveCart();
    renderCheckout();
    renderCatalog();
    renderCart();
    focusCheckoutHeading();
  }

  /* ------------------------------------------------------------------------
   * Formularios del checkout
   * ---------------------------------------------------------------------- */

  function clearCheckoutError(key) {
    const checkout = state.checkout;
    if (!checkout || !checkout.errors || !checkout.errors[key]) return;
    delete checkout.errors[key];
    const isCard = key.startsWith('card-');
    const wrap = isCard
      ? refs.checkoutMain.querySelector(`[data-card-wrap="${key.slice(5)}"]`)
      : refs.checkoutMain.querySelector(`[data-field-wrap="${key}"]`);
    if (!wrap) return;
    wrap.classList.remove('has-error');
    const input = wrap.querySelector('input');
    if (input) input.removeAttribute('aria-invalid');
    const error = wrap.querySelector('.field-error');
    if (error) {
      error.textContent = '';
      error.hidden = true;
    }
  }

  function formatCardValue(name, raw) {
    if (name === 'number') {
      return raw.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
    }
    if (name === 'exp') {
      const digits = raw.replace(/\D/g, '').slice(0, 4);
      return digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
    }
    if (name === 'cvc') {
      return raw.replace(/\D/g, '').slice(0, 4);
    }
    return raw;
  }

  function handleCheckoutInput(event) {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || !state.checkout) return;

    if (target.matches('[data-customer-field]')) {
      const name = target.dataset.customerField;
      if (!(name in state.checkout.customer)) return;
      state.checkout.customer[name] = target.value;
      clearCheckoutError(name);
      return;
    }

    if (target.matches('[data-card-field]')) {
      const name = target.dataset.cardField;
      if (!(name in state.checkout.card)) return;
      const formatted = formatCardValue(name, target.value);
      if (target.value !== formatted) target.value = formatted;
      state.checkout.card[name] = formatted;
      clearCheckoutError(`card-${name}`);
    }
  }

  function focusCheckedChoice(name) {
    const checked = refs.checkoutMain.querySelector(`input[name="${name}"]:checked`);
    if (checked) checked.focus({ preventScroll: true });
  }

  function handleCheckoutChange(event) {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || !state.checkout) return;

    if (target.matches('[data-delivery-option]')) {
      if (target.disabled) return;
      state.checkout.delivery = target.value;
      state.checkout.errors = {};
      syncPaymentWithDelivery();
      renderCheckout({ preserveScroll: true });
      focusCheckedChoice('delivery');
      return;
    }

    if (target.matches('[data-payment-option]')) {
      if (target.disabled) return;
      state.checkout.payment = target.value;
      state.checkout.errors = {};
      renderCheckout({ preserveScroll: true });
      focusCheckedChoice('payment');
    }
  }

  /* ------------------------------------------------------------------------
   * Cuenta e información
   * ---------------------------------------------------------------------- */

  function openInfo(key) {
    const content = INFO_CONTENT[key] || `
      <p class="eyebrow">Casa Ámbar</p>
      <h2 id="infoTitle">Información</h2>
      <p>Encuentra más detalles sobre envíos, tallas, cambios y devoluciones en las opciones de ayuda del pie de página.</p>`;
    refs.infoContent.innerHTML = content;
    openDialog(refs.infoDialog);
    refs.infoDialog.scrollTop = 0;
  }

  function clearAccountError() {
    const field = refs.accountEmail.closest('.field');
    if (field) field.classList.remove('has-error');
    refs.accountEmail.removeAttribute('aria-invalid');
    refs.accountEmailError.hidden = true;
  }

  function resetAccountFeedback() {
    clearAccountError();
    refs.accountNote.hidden = true;
    refs.accountNote.textContent = '';
  }

  function openAccount() {
    closeAllDialogs();
    hideToast();
    refs.accountForm.reset();
    resetAccountFeedback();
    openDialog(refs.accountDialog);
    window.setTimeout(() => refs.accountEmail.focus(), 40);
  }

  function handleAccountSubmit(event) {
    event.preventDefault();
    const email = refs.accountEmail.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(email)) {
      const field = refs.accountEmail.closest('.field');
      if (field) field.classList.add('has-error');
      refs.accountEmail.setAttribute('aria-invalid', 'true');
      refs.accountEmailError.hidden = false;
      refs.accountNote.hidden = true;
      refs.accountNote.textContent = '';
      refs.accountEmail.focus();
      return;
    }
    clearAccountError();
    refs.accountNote.textContent = `Sesión de demostración iniciada como ${email}. No se creó una cuenta real ni se enviaron datos a ningún servidor.`;
    refs.accountNote.hidden = false;
  }

  /* ------------------------------------------------------------------------
   * Eventos
   * ---------------------------------------------------------------------- */

  function handleDocumentClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    if (target.closest('#menuOpen')) {
      openDialog(refs.mobileMenu);
      return;
    }
    if (target.closest('#searchOpen')) {
      openSearch();
      return;
    }
    if (target.closest('#accountOpen, #mobileAccountOpen')) {
      openAccount();
      return;
    }
    if (target.closest('#cartOpen')) {
      openCart();
      return;
    }
    if (target.closest('#checkoutOpen')) {
      openCheckout();
      return;
    }

    const closeTrigger = target.closest('[data-close-dialog]');
    if (closeTrigger) {
      const dialog = closeTrigger.closest('dialog');
      if (dialog) closeDialog(dialog);
    }

    const infoTrigger = target.closest('[data-open-info]');
    if (infoTrigger) {
      event.preventDefault();
      openInfo(infoTrigger.dataset.openInfo);
      return;
    }

    const openProductTrigger = target.closest('[data-open-product]');
    if (openProductTrigger) {
      openProduct(openProductTrigger.dataset.openProduct);
      return;
    }

    const cartThumb = target.closest('[data-cart-open]');
    if (cartThumb) {
      openProduct(cartThumb.dataset.cartOpen);
      return;
    }

    const filterChip = target.closest('[data-filter]');
    if (filterChip) {
      setFilter(filterChip.dataset.filter);
      return;
    }

    const categoryCard = target.closest('[data-category]');
    if (categoryCard) {
      setFilter(categoryCard.dataset.category);
      scrollToElement(document.getElementById('catalogo'));
      return;
    }

    const filterLink = target.closest('[data-filter-link]');
    if (filterLink) {
      setFilter(filterLink.dataset.filterLink);
      if (!(filterLink instanceof HTMLAnchorElement)) {
        scrollToElement(document.getElementById('catalogo'));
      }
      return;
    }

    const cardSize = target.closest('[data-card-size]');
    if (cardSize) {
      const product = productById(cardSize.dataset.productId);
      const size = cardSize.dataset.cardSize;
      if (product && stockAt(product, size) > 0) {
        state.cardSize[product.id] = size;
        syncCard(product);
      }
      return;
    }

    const addButton = target.closest('[data-add-product]');
    if (addButton) {
      const product = productById(addButton.dataset.addProduct);
      if (product) addToCart(product.id, selectedCardSize(product));
      return;
    }

    const wishButton = target.closest('[data-wish]');
    if (wishButton) {
      toggleWishlist(wishButton.dataset.wish);
      return;
    }

    const spotSize = target.closest('[data-spot-size]');
    if (spotSize) {
      const size = spotSize.dataset.spotSize;
      const product = productById('lirio');
      if (product && stockAt(product, size) > 0) {
        state.spotSize = size;
        syncSpotlight();
      }
      return;
    }

    if (target.closest('[data-spot-add]')) {
      addToCart('lirio', state.spotSize);
      return;
    }

    if (target.closest('[data-spot-buy]')) {
      addToCart('lirio', state.spotSize, { openCheckoutAfter: true });
      return;
    }

    const spotlightThumb = target.closest('[data-gallery-thumb]');
    if (spotlightThumb) {
      setSpotlightGallery(spotlightThumb);
      return;
    }

    const modalThumb = target.closest('[data-modal-thumb]');
    if (modalThumb) {
      setModalGallery(Number(modalThumb.dataset.modalThumb));
      return;
    }

    const modalSize = target.closest('[data-modal-size]');
    if (modalSize) {
      selectModalSize(modalSize.dataset.modalSize);
      return;
    }

    if (target.closest('[data-modal-add]')) {
      if (state.modal) addToCart(state.modal.id, state.modal.size);
      return;
    }

    if (target.closest('[data-modal-buy]')) {
      if (state.modal) addToCart(state.modal.id, state.modal.size, { openCheckoutAfter: true });
      return;
    }

    const searchTerm = target.closest('[data-search-term]');
    if (searchTerm) {
      refs.searchInput.value = searchTerm.dataset.searchTerm || '';
      handleSearchInput();
      refs.searchInput.focus();
      return;
    }

    const qtyDec = target.closest('[data-qty-dec]');
    if (qtyDec) {
      changeCartQuantity(qtyDec.dataset.key, -1);
      return;
    }

    const qtyInc = target.closest('[data-qty-inc]');
    if (qtyInc) {
      changeCartQuantity(qtyInc.dataset.key, 1);
      return;
    }

    const removeTrigger = target.closest('[data-cart-remove]');
    if (removeTrigger) {
      removeCartItem(removeTrigger.dataset.key);
      return;
    }

    if (target.closest('[data-checkout-cart]')) {
      goBackToCart();
      return;
    }

    if (target.closest('[data-checkout-next]')) {
      goToPaymentStep();
      return;
    }

    const stepBack = target.closest('[data-step-back]');
    if (stepBack) {
      goToCheckoutStep(Number(stepBack.dataset.stepBack));
      return;
    }

    if (target.closest('[data-checkout-place]')) {
      placeOrder();
      return;
    }

    if (target.closest('[data-checkout-done]')) {
      closeDialog(refs.checkoutDialog);
      scrollToElement(document.getElementById('catalogo'));
    }
  }

  function bindEvents() {
    document.querySelectorAll('dialog').forEach((dialog) => {
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog) closeDialog(dialog);
      });
      dialog.addEventListener('close', syncScrollLock);
    });

    document.addEventListener('click', handleDocumentClick);
    refs.searchInput.addEventListener('input', handleSearchInput);
    refs.checkoutMain.addEventListener('input', handleCheckoutInput);
    refs.checkoutMain.addEventListener('change', handleCheckoutChange);
    refs.accountForm.addEventListener('submit', handleAccountSubmit);
    refs.accountEmail.addEventListener('input', clearAccountError);

    refs.toastClose.addEventListener('click', hideToast);
    refs.toastAction.addEventListener('click', () => {
      const action = state.toastAction;
      hideToast();
      if (typeof action === 'function') action();
    });
  }

  function init() {
    state.wishlist = sanitizeWishlist(readStore(STORAGE_KEYS.wishlist, []));
    state.cart = sanitizeCart(readStore(STORAGE_KEYS.cart, []));
    state.checkout = createCheckoutState();
    PRODUCTS.forEach(selectedCardSize);

    updateFilterUI();
    renderCatalog();
    syncSpotlight();
    renderSearchSuggestions();
    handleSearchInput();
    renderCart();
    bindEvents();
    syncScrollLock();
  }

  init();
})();
