/* ==========================================================================
   DETEX — Lógica de Catálogo Mayorista, Modal y Carrito WhatsApp
   ========================================================================== */

const WHATSAPP_NUMBER = "5493517066838";

// Generador de respaldo SVG editorial si una imagen externa no carga
function createFallbackSVG(title, viewLabel = "Frente") {
  const safeTitle = String(title).replace(/[&<>]/g, "");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
      <rect width="600" height="800" fill="#EAE6DF"/>
      <rect x="28" y="28" width="544" height="744" fill="none" stroke="#CFC8BC" stroke-width="1"/>
      <text x="300" y="370" text-anchor="middle" font-family="Georgia, serif" font-size="28" fill="#141414">DETEX</text>
      <text x="300" y="410" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#68645E">${safeTitle}</text>
      <text x="300" y="445" text-anchor="middle" font-family="sans-serif" font-size="12" letter-spacing="3" fill="#8E8980">${viewLabel.toUpperCase()}</text>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

window.handleImgError = function (img, title, viewLabel) {
  img.onerror = null;
  img.src = createFallbackSVG(title, viewLabel);
};

// Catálogo completo de 21 productos con precios mayoristas en ARS
const PRODUCTS = [
  // HOMBRE (7)
  {
    id: 1,
    sku: "DTX-H01",
    name: "Remera Worren",
    category: "Hombre",
    price: 12800,
    featured: true,
    promo: null,
    description: "Algodón peinado 24/1 de tacto suave y cuello rib reforzado. Calce regular atemporal ideal para curva básica de local.",
    colors: [
      { name: "Negro", hex: "#181818" },
      { name: "Crudo", hex: "#EAE6DF" },
      { name: "Gris Topo", hex: "#6E6A63" }
    ],
    sizes: ["S", "M", "L", "XL"],
    imgFront: "https://images.unsplash.com/photo-1764698072685-f01c10bd2dca?auto=format&fit=crop&w=800&q=80",
    imgBack: "https://images.unsplash.com/photo-1580982333389-cca46f167381?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    sku: "DTX-H02",
    name: "Chomba Worren",
    category: "Hombre",
    price: 17500,
    featured: true,
    promo: "2 × $30.000",
    description: "Piqué de algodón peinado de alto gramaje con cartera de dos botones y puños tejidos. Incluida en promo mayorista 2 × $30.000.",
    colors: [
      { name: "Negro", hex: "#141414" },
      { name: "Arena", hex: "#D6CBB8" },
      { name: "Azul Marino", hex: "#1F2A3C" }
    ],
    sizes: ["S", "M", "L", "XL"],
    imgFront: "https://images.unsplash.com/photo-1589514721620-87cad05b04e6?auto=format&fit=crop&w=800&q=80",
    imgBack: "https://images.unsplash.com/photo-1788500304741-9feb49fb6237?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    sku: "DTX-H03",
    name: "Jogger Cargo",
    category: "Hombre",
    price: 28900,
    featured: true,
    promo: null,
    description: "Gabardina esmerilada con spandex, bolsillos cargo laterales con fuelle y cintura elastizada con cordón.",
    colors: [
      { name: "Manteca", hex: "#E5DFD3" },
      { name: "Verde Oliva", hex: "#4A5240" },
      { name: "Negro", hex: "#1C1C1C" }
    ],
    sizes: ["38", "40", "42", "44", "46"],
    imgFront: "https://images.unsplash.com/photo-1789110853502-c92e0bde13d4?auto=format&fit=crop&w=800&q=80",
    imgBack: "https://images.unsplash.com/photo-1785611519682-2fd33e82eb43?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    sku: "DTX-H04",
    name: "Jeans Selvedge Recto",
    category: "Hombre",
    price: 34500,
    featured: false,
    promo: null,
    description: "Denim 13 oz con lavado enzimático limpio y costuras al tono. Tiro medio y pierna recta clásica.",
    colors: [
      { name: "Azul Índigo", hex: "#2A3F59" },
      { name: "Celeste Stone", hex: "#7690AD" }
    ],
    sizes: ["38", "40", "42", "44", "46"],
    imgFront: "https://images.unsplash.com/photo-1768696082603-5b7a9f0a10ab?auto=format&fit=crop&w=800&q=80",
    imgBack: "https://images.unsplash.com/photo-1789110853382-0e9179793312?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    sku: "DTX-H05",
    name: "Buzo Canguro Minimal",
    category: "Hombre",
    price: 31200,
    featured: false,
    promo: null,
    description: "Frisa invisible peinada 320 g/m², capucha doble forrada y terminación limpia sin estampas.",
    colors: [
      { name: "Negro", hex: "#171717" },
      { name: "Gris Melange", hex: "#A3A3A3" },
      { name: "Bordeaux", hex: "#5C262C" }
    ],
    sizes: ["S", "M", "L", "XL"],
    imgFront: "https://images.unsplash.com/photo-1794978316068-db5ddf107e73?auto=format&fit=crop&w=800&q=80",
    imgBack: "https://images.unsplash.com/photo-1781696855350-b8c1eadb7bec?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    sku: "DTX-H06",
    name: "Camisa Lino Urbana",
    category: "Hombre",
    price: 26400,
    featured: false,
    promo: null,
    description: "Mezcla de lino y algodón respirable con caída relajada y botones nacarados.",
    colors: [
      { name: "Blanco Hueso", hex: "#F4F1EA" },
      { name: "Tostado", hex: "#A98F75" }
    ],
    sizes: ["S", "M", "L", "XL"],
    imgFront: "https://images.unsplash.com/photo-1764698072926-8d3bd4908cdc?auto=format&fit=crop&w=800&q=80",
    imgBack: "https://images.unsplash.com/photo-1790065665675-6af27f102618?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 7,
    sku: "DTX-H07",
    name: "Bermuda Chino Gabardina",
    category: "Hombre",
    price: 21900,
    featured: false,
    promo: null,
    description: "Gabardina liviana con bolsillos ojal traseros, pasacintos y largo sobre rodilla.",
    colors: [
      { name: "Arena", hex: "#D9CEBC" },
      { name: "Negro", hex: "#181818" }
    ],
    sizes: ["38", "40", "42", "44"],
    imgFront: "https://images.unsplash.com/photo-1790065665675-6af27f102618?auto=format&fit=crop&w=800&q=80",
    imgBack: "https://images.unsplash.com/photo-1784064812436-9860f1e32d1f?auto=format&fit=crop&w=800&q=80"
  },

  // DAMA (6)
  {
    id: 8,
    sku: "DTX-D01",
    name: "Blazer Sastrero Oversize",
    category: "Dama",
    price: 42000,
    featured: false,
    promo: null,
    description: "Crepe sastrero con forrería completa, solapa muesca y caída recta de inspiración editorial.",
    colors: [
      { name: "Negro", hex: "#141414" },
      { name: "Marfil", hex: "#EFECE6" }
    ],
    sizes: ["S", "M", "L"],
    imgFront: "https://images.unsplash.com/photo-1779400203247-932ffe3e6593?auto=format&fit=crop&w=800&q=80",
    imgBack: "https://images.unsplash.com/photo-1779153249461-394cea9782ba?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 9,
    sku: "DTX-D02",
    name: "Jeans Mom Fit Dama",
    category: "Dama",
    price: 32800,
    featured: false,
    promo: null,
    description: "Denim 100% algodón tiro alto, cintura anatómica y lavado vintage de alta demanda.",
    colors: [
      { name: "Azul Clásico", hex: "#436082" },
      { name: "Celeste Claro", hex: "#8FA9C4" }
    ],
    sizes: ["36", "38", "40", "42", "44"],
    imgFront: "https://images.unsplash.com/photo-1788579451624-9ae908ce3f22?auto=format&fit=crop&w=800&q=80",
    imgBack: "https://images.unsplash.com/photo-1789110853762-1be6a5417d06?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 10,
    sku: "DTX-D03",
    name: "Remera Boxy Algodón",
    category: "Dama",
    price: 13400,
    featured: false,
    promo: null,
    description: "Corte cuadrado con hombro caído en jersey peinado de cuerpo firme y terminación limpia.",
    colors: [
      { name: "Blanco", hex: "#F7F6F2" },
      { name: "Negro", hex: "#191919" },
      { name: "Visón", hex: "#A89B8C" }
    ],
    sizes: ["S", "M", "L"],
    imgFront: "https://images.unsplash.com/photo-1599065286470-75e573b4fd1a?auto=format&fit=crop&w=800&q=80",
    imgBack: "https://images.unsplash.com/photo-1789110853762-1be6a5417d06?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 11,
    sku: "DTX-D04",
    name: "Pantalón Cargo Wide",
    category: "Dama",
    price: 29900,
    featured: false,
    promo: null,
    description: "Twill liviano de pierna ancha, tiro alto y bolsillos laterales minimalistas.",
    colors: [
      { name: "Blanco Tiza", hex: "#F0EDE6" },
      { name: "Arena", hex: "#CBBBA6" }
    ],
    sizes: ["36", "38", "40", "42"],
    imgFront: "https://images.unsplash.com/photo-1789110853303-b90571472139?auto=format&fit=crop&w=800&q=80",
    imgBack: "https://images.unsplash.com/photo-1789110853502-c92e0bde13d4?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 12,
    sku: "DTX-D05",
    name: "Trench Gabardina Clásico",
    category: "Dama",
    price: 54000,
    featured: false,
    promo: null,
    description: "Gabardina repelente al agua con lazo en cintura, charreteras en puños y forro interno.",
    colors: [
      { name: "Crudo", hex: "#EAE5DC" },
      { name: "Negro", hex: "#161616" }
    ],
    sizes: ["S", "M", "L"],
    imgFront: "https://images.unsplash.com/photo-1776273920142-f30bceff0cf3?auto=format&fit=crop&w=800&q=80",
    imgBack: "https://images.unsplash.com/photo-1702026672242-c79a52996dd4?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 13,
    sku: "DTX-D06",
    name: "Sweater Tejido Acanalado",
    category: "Dama",
    price: 27500,
    featured: false,
    promo: null,
    description: "Hilado de algodón suave de punto fino, cuello redondo y puños elásticos.",
    colors: [
      { name: "Negro", hex: "#1C1C1C" },
      { name: "Avena", hex: "#DDD5C7" }
    ],
    sizes: ["S", "M", "L"],
    imgFront: "https://images.unsplash.com/photo-1779153249461-394cea9782ba?auto=format&fit=crop&w=800&q=80",
    imgBack: "https://images.unsplash.com/photo-1599065286470-75e573b4fd1a?auto=format&fit=crop&w=800&q=80"
  },

  // NIÑOS (4)
  {
    id: 14,
    sku: "DTX-N01",
    name: "Remera Kids Esencial",
    category: "Niños",
    price: 9800,
    featured: false,
    promo: null,
    description: "Algodón hipoalergénico 100% con costuras suaves reforzadas para uso diario.",
    colors: [
      { name: "Blanco", hex: "#F5F4F0" },
      { name: "Gris", hex: "#9E9E9E" },
      { name: "Azul", hex: "#2E4765" }
    ],
    sizes: ["4", "6", "8", "10", "12", "14"],
    imgFront: "https://images.unsplash.com/photo-1795537706669-8770f2f10a80?auto=format&fit=crop&w=800&q=80",
    imgBack: "https://images.unsplash.com/photo-1580982333389-cca46f167381?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 15,
    sku: "DTX-N02",
    name: "Jogger Rústico Kids",
    category: "Niños",
    price: 16500,
    featured: false,
    promo: null,
    description: "Rústico de algodón respirable con cintura elástica cómoda y puños en rib.",
    colors: [
      { name: "Gris Topo", hex: "#76726B" },
      { name: "Negro", hex: "#1B1B1B" }
    ],
    sizes: ["4", "6", "8", "10", "12", "14"],
    imgFront: "https://images.unsplash.com/photo-1789110853382-0e9179793312?auto=format&fit=crop&w=800&q=80",
    imgBack: "https://images.unsplash.com/photo-1789110853502-c92e0bde13d4?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 16,
    sku: "DTX-N03",
    name: "Campera Denim Junior",
    category: "Niños",
    price: 28400,
    featured: false,
    promo: null,
    description: "Denim suavizado con botones metálicos remachados y bolsillos frontales funcionales.",
    colors: [
      { name: "Azul Denim", hex: "#385375" }
    ],
    sizes: ["6", "8", "10", "12", "14"],
    imgFront: "https://images.unsplash.com/photo-1785611519682-2fd33e82eb43?auto=format&fit=crop&w=800&q=80",
    imgBack: "https://images.unsplash.com/photo-1702026672242-c79a52996dd4?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 17,
    sku: "DTX-N04",
    name: "Buzo Hoodie Junior",
    category: "Niños",
    price: 22900,
    featured: false,
    promo: null,
    description: "Frisa peinada liviana con capucha y bolsillo canguro reforzado.",
    colors: [
      { name: "Rojo Terracota", hex: "#9E3B33" },
      { name: "Negro", hex: "#181818" }
    ],
    sizes: ["4", "6", "8", "10", "12", "14"],
    imgFront: "https://images.unsplash.com/photo-1548047303-63a0e6c43de0?auto=format&fit=crop&w=800&q=80",
    imgBack: "https://images.unsplash.com/photo-1794978316068-db5ddf107e73?auto=format&fit=crop&w=800&q=80"
  },

  // ACCESORIOS (4)
  {
    id: 18,
    sku: "DTX-A01",
    name: "Gorra Gabardina Twill",
    category: "Accesorios",
    price: 8500,
    featured: false,
    promo: null,
    description: "6 gajos en gabardina prelavada, visera curva y hebilla trasera metálica regulable.",
    colors: [
      { name: "Negro", hex: "#161616" },
      { name: "Beige", hex: "#D1C3AE" },
      { name: "Verde Musgo", hex: "#434E3D" }
    ],
    sizes: ["Único"],
    imgFront: "https://images.unsplash.com/photo-1770310528800-ab22925d9956?auto=format&fit=crop&w=800&q=80",
    imgBack: "https://images.unsplash.com/photo-1758328522081-3322352200df?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 19,
    sku: "DTX-A02",
    name: "Tote Bag Canvas 12oz",
    category: "Accesorios",
    price: 9200,
    featured: false,
    promo: null,
    description: "Lona de algodón pesada de 12 oz con manijas reforzadas y fuelle inferior.",
    colors: [
      { name: "Crudo", hex: "#EAE4D8" },
      { name: "Negro", hex: "#1B1B1B" }
    ],
    sizes: ["Único"],
    imgFront: "https://images.unsplash.com/photo-1785103182029-3dd0a4e60368?auto=format&fit=crop&w=800&q=80",
    imgBack: "https://images.unsplash.com/photo-1759150307882-329480e1384f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 20,
    sku: "DTX-A03",
    name: "Bandolera Minimal Cuero Eco",
    category: "Accesorios",
    price: 15800,
    featured: false,
    promo: null,
    description: "Diseño compacto urbano con correa regulable, cierre metálico y bolsillo interno.",
    colors: [
      { name: "Negro", hex: "#141414" },
      { name: "Suela", hex: "#8F5F3D" }
    ],
    sizes: ["Único"],
    imgFront: "https://images.unsplash.com/photo-1795296080526-0bcf68d38f7e?auto=format&fit=crop&w=800&q=80",
    imgBack: "https://images.unsplash.com/photo-1758328522081-3322352200df?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 21,
    sku: "DTX-A04",
    name: "Pack Medias Rib ×3",
    category: "Accesorios",
    price: 6900,
    featured: false,
    promo: null,
    description: "Set de 3 pares caña media en algodón peinado acanalado con talón y puntera reforzados.",
    colors: [
      { name: "Surtido Neutros", hex: "#CFCAC0" }
    ],
    sizes: ["36-40", "41-45"],
    imgFront: "https://images.unsplash.com/photo-1759150307882-329480e1384f?auto=format&fit=crop&w=800&q=80",
    imgBack: "https://images.unsplash.com/photo-1785103182029-3dd0a4e60368?auto=format&fit=crop&w=800&q=80"
  }
];

// Estado global
const state = {
  category: "Todos",
  search: "",
  cart: loadCart(),
  activeProduct: null,
  modalColor: null,
  modalSize: null,
  modalView: "front"
};

function loadCart() {
  try {
    const saved = localStorage.getItem("detex_cart_v1");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem("detex_cart_v1", JSON.stringify(state.cart));
}

function formatARS(amount) {
  return "$" + Number(amount).toLocaleString("es-AR");
}

// Referencias DOM
const heroFeaturedGrid = document.getElementById("heroFeaturedGrid");
const filterTabs = document.getElementById("filterTabs");
const catalogSearch = document.getElementById("catalogSearch");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const productGrid = document.getElementById("productGrid");
const catalogResultsMeta = document.getElementById("catalogResultsMeta");
const emptyState = document.getElementById("emptyState");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

// Modal DOM
const productModalBackdrop = document.getElementById("productModalBackdrop");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalProductImg = document.getElementById("modalProductImg");
const modalViewPill = document.getElementById("modalViewPill");
const modalProductCategory = document.getElementById("modalProductCategory");
const modalProductSku = document.getElementById("modalProductSku");
const modalProductTitle = document.getElementById("modalProductTitle");
const modalProductPrice = document.getElementById("modalProductPrice");
const modalPromoBadge = document.getElementById("modalPromoBadge");
const modalProductDesc = document.getElementById("modalProductDesc");
const modalSelectedColorLabel = document.getElementById("modalSelectedColorLabel");
const modalColorSwatches = document.getElementById("modalColorSwatches");
const modalSelectedSizeLabel = document.getElementById("modalSelectedSizeLabel");
const modalSizeButtons = document.getElementById("modalSizeButtons");
const modalQtyMinus = document.getElementById("modalQtyMinus");
const modalQtyInput = document.getElementById("modalQtyInput");
const modalQtyPlus = document.getElementById("modalQtyPlus");
const modalAddToCartBtn = document.getElementById("modalAddToCartBtn");

// Carrito DOM
const cartTrigger = document.getElementById("cartTrigger");
const cartCount = document.getElementById("cartCount");
const cartDrawerBackdrop = document.getElementById("cartDrawerBackdrop");
const cartDrawer = document.getElementById("cartDrawer");
const cartCloseBtn = document.getElementById("cartCloseBtn");
const drawerItemCount = document.getElementById("drawerItemCount");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartSubtotalEl = document.getElementById("cartSubtotal");
const promoDiscountRow = document.getElementById("promoDiscountRow");
const cartPromoDiscountEl = document.getElementById("cartPromoDiscount");
const cartTotalEl = document.getElementById("cartTotal");
const whatsappCheckoutBtn = document.getElementById("whatsappCheckoutBtn");
const clearCartBtn = document.getElementById("clearCartBtn");
const toastEl = document.getElementById("toast");

/* ==========================================================================
   RENDER DE PRENDAS DESTACADAS EN HERO (3)
   ========================================================================== */
function renderHeroFeatured() {
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 3);
  heroFeaturedGrid.innerHTML = featured.map((product) => `
    <article class="featured-card" data-open-product="${product.id}">
      <div class="featured-card-img">
        <img src="${product.imgFront}" alt="${product.name}" loading="eager" onerror="handleImgError(this, '${product.name}', 'Frente')">
        <span class="featured-card-badge">${product.promo ? product.promo : "Destacado"}</span>
      </div>
      <div class="featured-card-info">
        <h3>${product.name}</h3>
        <span>${formatARS(product.price)}</span>
      </div>
    </article>
  `).join("");
}

/* ==========================================================================
   FILTROS CON CONTADORES Y TARJETAS DE COLECCIÓN
   ========================================================================== */
function renderFilterTabs() {
  const categories = ["Todos", "Hombre", "Dama", "Niños", "Accesorios"];

  filterTabs.innerHTML = categories.map((cat) => {
    const count = cat === "Todos"
      ? PRODUCTS.length
      : PRODUCTS.filter((p) => p.category === cat).length;
    const isActive = state.category === cat ? "active" : "";
    return `
      <button type="button"
              class="filter-tab ${isActive}"
              data-category="${cat}"
              role="tab"
              aria-selected="${state.category === cat}">
        ${cat} (${count})
      </button>
    `;
  }).join("");

  // Sincronizar contadores en tarjetas rápidas
  document.querySelectorAll("[data-count-cat]").forEach((el) => {
    const cat = el.dataset.countCat;
    const count = PRODUCTS.filter((p) => p.category === cat).length;
    const unit = cat === "Accesorios" ? "artículos" : "prendas";
    el.textContent = `${String(count).padStart(2, "0")} ${unit}`;
  });
}

/* ==========================================================================
   RENDER DEL CATÁLOGO INTERACTIVO
   ========================================================================== */
function getFilteredProducts() {
  const term = state.search.trim().toLowerCase();
  return PRODUCTS.filter((product) => {
    const matchesCat = state.category === "Todos" || product.category === state.category;
    const matchesSearch =
      !term ||
      product.name.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term) ||
      product.description.toLowerCase().includes(term) ||
      product.sku.toLowerCase().includes(term);
    return matchesCat && matchesSearch;
  });
}

function renderCatalog() {
  const filtered = getFilteredProducts();
  catalogResultsMeta.textContent = `Mostrando ${filtered.length} de ${PRODUCTS.length} prendas`;

  if (filtered.length === 0) {
    productGrid.innerHTML = "";
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  productGrid.innerHTML = filtered.map((product) => `
    <article class="product-card">
      <div class="product-media" data-open-product="${product.id}">
        <img class="img-front" src="${product.imgFront}" alt="${product.name} frente" loading="lazy" onerror="handleImgError(this, '${product.name}', 'Frente')">
        <img class="img-back" src="${product.imgBack}" alt="${product.name} espalda" loading="lazy" onerror="handleImgError(this, '${product.name}', 'Espalda')">

        <div class="product-badges">
          ${product.promo ? `<span class="badge-promo">${product.promo}</span>` : ""}
          <span class="badge-view" aria-hidden="true"></span>
        </div>

        <div class="product-quick-actions">
          <button type="button" class="card-action-btn card-action-detail" data-open-product="${product.id}">
            Ver detalle
          </button>
          <button type="button" class="card-action-btn card-action-add" data-quick-add="${product.id}">
            + Bolsa
          </button>
        </div>
      </div>

      <div class="product-body">
        <span class="product-cat">${product.category} · ${product.sku}</span>
        <div class="product-title-row">
          <h3 class="product-title" data-open-product="${product.id}">${product.name}</h3>
          <span class="product-price">${formatARS(product.price)}</span>
        </div>
        <div class="product-meta-bottom">
          <span>Talles: ${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}</span>
          <div class="color-dots" title="Colores disponibles">
            ${product.colors.map((c) => `<span class="color-dot" style="background-color:${c.hex}" title="${c.name}"></span>`).join("")}
          </div>
        </div>
      </div>
    </article>
  `).join("");
}

/* ==========================================================================
   MODAL DE DETALLE (TALLE, COLOR Y VISTA FRENTE/ESPALDA)
   ========================================================================== */
function openProductModal(productId) {
  const product = PRODUCTS.find((p) => p.id === Number(productId));
  if (!product) return;

  state.activeProduct = product;
  state.modalColor = product.colors[0].name;
  state.modalSize = product.sizes[0];
  state.modalView = "front";

  modalProductCategory.textContent = product.category;
  modalProductSku.textContent = product.sku;
  modalProductTitle.textContent = product.name;
  modalProductPrice.textContent = formatARS(product.price);
  modalProductDesc.textContent = product.description;
  modalQtyInput.value = 1;

  if (product.promo) {
    modalPromoBadge.textContent = `Promo ${product.promo}`;
    modalPromoBadge.hidden = false;
  } else {
    modalPromoBadge.hidden = true;
  }

  updateModalImage();
  renderModalOptions();

  productModalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProductModal() {
  productModalBackdrop.hidden = true;
  if (!cartDrawer.classList.contains("open")) {
    document.body.style.overflow = "";
  }
}

function updateModalImage() {
  const p = state.activeProduct;
  if (!p) return;

  const isFront = state.modalView === "front";
  modalProductImg.src = isFront ? p.imgFront : p.imgBack;
  modalProductImg.alt = `${p.name} - Vista ${isFront ? "Frente" : "Espalda"}`;
  modalProductImg.onerror = () => handleImgError(modalProductImg, p.name, isFront ? "Frente" : "Espalda");
  modalViewPill.textContent = isFront ? "Vista Frente" : "Vista Espalda";

  document.querySelectorAll(".view-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === state.modalView);
  });
}

function renderModalOptions() {
  const p = state.activeProduct;
  if (!p) return;

  modalSelectedColorLabel.textContent = state.modalColor;
  modalColorSwatches.innerHTML = p.colors.map((c) => `
    <button type="button"
            class="swatch-btn ${c.name === state.modalColor ? "active" : ""}"
            style="background-color: ${c.hex};"
            data-select-color="${c.name}"
            aria-label="Color ${c.name}"
            title="${c.name}"></button>
  `).join("");

  modalSelectedSizeLabel.textContent = state.modalSize;
  modalSizeButtons.innerHTML = p.sizes.map((s) => `
    <button type="button"
            class="size-btn ${s === state.modalSize ? "active" : ""}"
            data-select-size="${s}">
      ${s}
    </button>
  `).join("");
}

/* ==========================================================================
   CARRITO LATERAL (DRAWER) & PROMOCIÓN 2 × $30.000
   ========================================================================== */
function addToCart(product, color, size, qty = 1) {
  const existing = state.cart.find(
    (item) => item.id === product.id && item.color === color && item.size === size
  );

  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      id: product.id,
      sku: product.sku,
      name: product.name,
      price: product.price,
      img: product.imgFront,
      color,
      size,
      qty
    });
  }

  saveCart();
  renderCart();
  showToast(`Agregado: ${qty} × ${product.name} (${color}, Talle ${size})`);
}

function updateCartItemQty(index, delta) {
  const item = state.cart[index];
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    state.cart.splice(index, 1);
  }
  saveCart();
  renderCart();
}

function removeCartItem(index) {
  state.cart.splice(index, 1);
  saveCart();
  renderCart();
}

function calculateTotals() {
  let subtotal = 0;
  let totalUnits = 0;
  let chombaWorrenUnits = 0;

  state.cart.forEach((item) => {
    subtotal += item.price * item.qty;
    totalUnits += item.qty;
    if (item.id === 2) {
      chombaWorrenUnits += item.qty;
    }
  });

  // Promo Chomba Worren: 2 × $30.000 (precio regular $17.500 c/u => ahorro $5.000 por par)
  const promoPairs = Math.floor(chombaWorrenUnits / 2);
  const promoDiscount = promoPairs * 5000;
  const finalTotal = subtotal - promoDiscount;

  return { subtotal, totalUnits, promoDiscount, promoPairs, finalTotal };
}

function buildWhatsAppLink({ subtotal, promoDiscount, finalTotal }) {
  if (state.cart.length === 0) return "#";

  const lines = [
    "Hola *DETEX*! Quiero realizar el siguiente pedido mayorista:",
    ""
  ];

  state.cart.forEach((item, idx) => {
    lines.push(
      `${idx + 1}. *${item.name}* (${item.sku}) — Color: ${item.color} | Talle: ${item.size} × ${item.qty} u. = ${formatARS(item.price * item.qty)}`
    );
  });

  lines.push("");
  lines.push(`Subtotal: ${formatARS(subtotal)}`);
  if (promoDiscount > 0) {
    lines.push(`Promo 2 × $30.000 Chomba Worren: -${formatARS(promoDiscount)}`);
  }
  lines.push(`*Total estimado (Transferencia): ${formatARS(finalTotal)}*`);
  lines.push("");
  lines.push("Quedo atento/a para confirmar stock y datos de transferencia.");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

function renderCart() {
  const totals = calculateTotals();
  cartCount.textContent = totals.totalUnits;
  drawerItemCount.textContent = totals.totalUnits;

  if (state.cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="cart-empty">
        <p>Tu bolsa mayorista está vacía.</p>
        <p style="font-size:0.82rem;margin-top:8px;">Explorá el catálogo para sumar prendas y armar tu pedido.</p>
      </div>
    `;
    cartSubtotalEl.textContent = "$0";
    promoDiscountRow.hidden = true;
    cartTotalEl.textContent = "$0";
    whatsappCheckoutBtn.classList.add("disabled");
    whatsappCheckoutBtn.href = "#";
    return;
  }

  cartItemsContainer.innerHTML = state.cart.map((item, idx) => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.img}" alt="${item.name}" onerror="handleImgError(this, '${item.name}', 'Frente')">
      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <div class="cart-item-variant">Color: ${item.color} · Talle: ${item.size}</div>
        <div class="cart-item-bottom">
          <div class="mini-stepper">
            <button type="button" data-cart-dec="${idx}" aria-label="Restar">−</button>
            <span>${item.qty}</span>
            <button type="button" data-cart-inc="${idx}" aria-label="Sumar">+</button>
          </div>
          <span class="cart-item-price">${formatARS(item.price * item.qty)}</span>
        </div>
        <button type="button" class="remove-item-btn" data-cart-remove="${idx}">Eliminar</button>
      </div>
    </div>
  `).join("");

  cartSubtotalEl.textContent = formatARS(totals.subtotal);
  if (totals.promoDiscount > 0) {
    promoDiscountRow.hidden = false;
    cartPromoDiscountEl.textContent = `-${formatARS(totals.promoDiscount)}`;
  } else {
    promoDiscountRow.hidden = true;
  }
  cartTotalEl.textContent = formatARS(totals.finalTotal);

  whatsappCheckoutBtn.classList.remove("disabled");
  whatsappCheckoutBtn.href = buildWhatsAppLink(totals);
}

function openCartDrawer() {
  cartDrawerBackdrop.hidden = false;
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartDrawerBackdrop.hidden = true;
  if (productModalBackdrop.hidden) {
    document.body.style.overflow = "";
  }
}

let toastTimer = null;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2600);
}

/* ==========================================================================
   EVENT LISTENERS & INTERACCIONES
   ========================================================================== */
function setupEventListeners() {
  // Menú móvil
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mainNav = document.getElementById("mainNav");
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Filtros de categoría
  filterTabs.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    state.category = btn.dataset.category;
    renderFilterTabs();
    renderCatalog();
  });

  // Tarjetas de acceso rápido en colecciones
  document.querySelectorAll("[data-category-jump]").forEach((card) => {
    card.addEventListener("click", () => {
      state.category = card.dataset.categoryJump;
      renderFilterTabs();
      renderCatalog();
      document.getElementById("catalogo").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Buscador en tiempo real
  catalogSearch.addEventListener("input", () => {
    state.search = catalogSearch.value;
    clearSearchBtn.hidden = !state.search;
    renderCatalog();
  });

  clearSearchBtn.addEventListener("click", () => {
    catalogSearch.value = "";
    state.search = "";
    clearSearchBtn.hidden = true;
    renderCatalog();
    catalogSearch.focus();
  });

  resetFiltersBtn.addEventListener("click", () => {
    state.category = "Todos";
    state.search = "";
    catalogSearch.value = "";
    clearSearchBtn.hidden = true;
    renderFilterTabs();
    renderCatalog();
  });

  // Delegación global para abrir modal o agregar rápido
  document.addEventListener("click", (e) => {
    const quickAddBtn = e.target.closest("[data-quick-add]");
    if (quickAddBtn) {
      e.stopPropagation();
      const product = PRODUCTS.find((p) => p.id === Number(quickAddBtn.dataset.quickAdd));
      if (product) {
        addToCart(product, product.colors[0].name, product.sizes[0], 1);
      }
      return;
    }

    const openTrigger = e.target.closest("[data-open-product]");
    if (openTrigger) {
      openProductModal(openTrigger.dataset.openProduct);
    }
  });

  // Botón del banner promo Chomba Worren
  document.getElementById("openPromoProductBtn").addEventListener("click", () => {
    openProductModal(2);
  });

  // Modal eventos
  modalCloseBtn.addEventListener("click", closeProductModal);
  productModalBackdrop.addEventListener("click", (e) => {
    if (e.target === productModalBackdrop) closeProductModal();
  });

  document.querySelectorAll(".view-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.modalView = btn.dataset.view;
      updateModalImage();
    });
  });

  modalColorSwatches.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-select-color]");
    if (!btn) return;
    state.modalColor = btn.dataset.selectColor;
    renderModalOptions();
  });

  modalSizeButtons.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-select-size]");
    if (!btn) return;
    state.modalSize = btn.dataset.selectSize;
    renderModalOptions();
  });

  modalQtyMinus.addEventListener("click", () => {
    const current = Math.max(1, parseInt(modalQtyInput.value, 10) || 1);
    modalQtyInput.value = Math.max(1, current - 1);
  });

  modalQtyPlus.addEventListener("click", () => {
    const current = Math.max(1, parseInt(modalQtyInput.value, 10) || 1);
    modalQtyInput.value = Math.min(99, current + 1);
  });

  modalAddToCartBtn.addEventListener("click", () => {
    if (!state.activeProduct) return;
    const qty = Math.max(1, parseInt(modalQtyInput.value, 10) || 1);
    addToCart(state.activeProduct, state.modalColor, state.modalSize, qty);
    closeProductModal();
    openCartDrawer();
  });

  // Carrito Drawer eventos
  cartTrigger.addEventListener("click", openCartDrawer);
  cartCloseBtn.addEventListener("click", closeCartDrawer);
  cartDrawerBackdrop.addEventListener("click", closeCartDrawer);

  cartItemsContainer.addEventListener("click", (e) => {
    const dec = e.target.closest("[data-cart-dec]");
    const inc = e.target.closest("[data-cart-inc]");
    const rem = e.target.closest("[data-cart-remove]");

    if (dec) updateCartItemQty(Number(dec.dataset.cartDec), -1);
    if (inc) updateCartItemQty(Number(inc.dataset.cartInc), 1);
    if (rem) removeCartItem(Number(rem.dataset.cartRemove));
  });

  clearCartBtn.addEventListener("click", () => {
    if (state.cart.length === 0) return;
    state.cart = [];
    saveCart();
    renderCart();
  });

  // Acordeón FAQ
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      document.querySelectorAll(".faq-question").forEach((other) => {
        other.setAttribute("aria-expanded", "false");
        other.nextElementSibling.style.maxHeight = null;
      });
      if (!expanded) {
        btn.setAttribute("aria-expanded", "true");
        const answer = btn.nextElementSibling;
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  // Tecla Escape para cerrar modal o drawer
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!productModalBackdrop.hidden) closeProductModal();
      if (cartDrawer.classList.contains("open")) closeCartDrawer();
    }
  });
}

/* ==========================================================================
   INICIALIZACIÓN
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  renderHeroFeatured();
  renderFilterTabs();
  renderCatalog();
  renderCart();
  setupEventListeners();
});
