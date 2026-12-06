/* ==========================================================================
   DETEX — Sistema estilo Tussy con Catálogo Real Mayorista (21 prendas)
   ========================================================================== */

const WA_NUMBER = "5493517066838";

// Respaldo limpio si alguna imagen externa no carga
function fallbackSVG(name, side = "Frente") {
  const safe = String(name).replace(/[&<>]/g, "");
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="900"><rect width="100%" height="100%" fill="#f4f4f4"/><text x="50%" y="47%" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="24" fill="#452b1a">DETEX</text><text x="50%" y="52%" text-anchor="middle" font-family="sans-serif" font-size="16" fill="#434242">${safe}</text><text x="50%" y="56%" text-anchor="middle" font-family="sans-serif" font-size="12" fill="#888">${side.toUpperCase()}</text></svg>`
  )}`;
}

window.onImgErr = function (el, name, side) {
  el.onerror = null;
  el.src = fallbackSVG(name, side);
};

// Catálogo real completo de 21 productos DETEX
const PRODUCTS = [
  { id: "x001", n: "Remera Worren", p: 10200, c: "hombre", nuevo: true, f: "https://detex.grindcapital.me/media/remera-worren.webp", e: "https://detex.grindcapital.me/media/remera-worren-espalda.webp", t: ["1", "2"], d: "Remera de algodón con estampa frontal. Colores surtidos.", guide: "REMERA" },
  { id: "x002", n: "Chomba Worren", p: 15900, c: "hombre", nuevo: true, promo: "2 × $30.000", f: "https://detex.grindcapital.me/media/chomba-worren.webp", e: "https://detex.grindcapital.me/media/chomba-worren-espalda.webp", t: ["1", "2", "3"], d: "Chomba de piqué con cuello y puños en contraste. Promo: 2 × $30.000.", guide: "REMERA" },
  { id: "x003", n: "Jogger Cargo", p: 27900, c: "hombre", nuevo: true, f: "https://detex.grindcapital.me/media/jogger-cargo.webp", e: "https://detex.grindcapital.me/media/jogger-cargo-espalda.webp", t: ["40", "42", "44"], d: "Jogger cargo de corte relajado, con bolsillos laterales y puño al tobillo.", guide: "PANTALON_NUM" },
  { id: "x008", n: "Jean Wide Leg", p: 23800, c: "dama", nuevo: true, f: "https://detex.grindcapital.me/media/wide-leg.webp", e: "https://detex.grindcapital.me/media/wide-leg-espalda.webp", t: ["36", "38", "40", "42", "44", "46"], d: "Jean tiro alto de pierna ancha, largo completo.", guide: "DAMA_DENIM" },
  { id: "x009", n: "Blazer", p: 17900, c: "dama", nuevo: true, f: "https://detex.grindcapital.me/media/blazer.webp", e: "https://detex.grindcapital.me/media/blazer-espalda.webp", t: ["2", "3", "4", "5"], d: "Blazer de solapa clásica, liviano. Varios colores.", guide: "SUPERIOR_NUM" },
  { id: "x011", n: "Jean Wide Leg Talle Especial", p: 28800, c: "dama", nuevo: true, f: "https://detex.grindcapital.me/media/wide-leg-especial.webp", e: "https://detex.grindcapital.me/media/wide-leg-especial-espalda.webp", t: ["48", "50", "52", "54"], d: "El wide leg en talles especiales, tiro alto.", guide: "ESPECIAL_DENIM" },
  { id: "x015", n: "Jean Baggy Niño", p: 21200, c: "ninos", nuevo: true, f: "https://detex.grindcapital.me/media/baggy-nino.webp", e: "https://detex.grindcapital.me/media/baggy-nino-espalda.webp", t: ["10", "12", "14"], d: "Jean baggy para chicos, corte amplio.", guide: "NINOS" },
  { id: "x004", n: "Jean Clásico", p: 23000, c: "hombre", nuevo: false, f: "https://detex.grindcapital.me/media/jean-clasico.webp", e: "https://detex.grindcapital.me/media/jean-clasico-espalda.webp", t: ["38", "40", "42", "44", "46"], d: "Jean de corte recto, lavado azul. Básico de todos los días.", guide: "PANTALON_NUM" },
  { id: "x005", n: "Babucha Algodón Rústica", p: 18500, c: "hombre", nuevo: false, f: "https://detex.grindcapital.me/media/babucha-rustica.webp", e: "https://detex.grindcapital.me/media/babucha-rustica-espalda.webp", t: ["2", "3", "4", "5"], d: "Babucha de algodón rústico, cintura con cordón y puño.", guide: "SUPERIOR_NUM" },
  { id: "x006", n: "Remera Talle Especial", p: 13600, c: "hombre", nuevo: false, f: "https://detex.grindcapital.me/media/remera-talle-especial.webp", e: "https://detex.grindcapital.me/media/remera-talle-especial-espalda.webp", t: ["7", "8", "9", "10"], d: "Remera estampada en talles especiales.", guide: "REMERA" },
  { id: "x007", n: "Bermuda Baggy", p: 13600, c: "hombre", nuevo: false, f: "https://detex.grindcapital.me/media/bermuda-baggy.webp", e: "https://detex.grindcapital.me/media/bermuda-baggy-espalda.webp", t: ["1", "2", "3", "4", "5"], d: "Bermuda de corte amplio, varios colores.", guide: "SUPERIOR_NUM" },
  { id: "x010", n: "Palazo Lino Dama", p: 13300, c: "dama", nuevo: false, f: "https://detex.grindcapital.me/media/palazo-lino.webp", e: "https://detex.grindcapital.me/media/palazo-lino-espalda.webp", t: ["M", "L"], d: "Palazo de lino, fresco y de caída suelta.", guide: "DAMA_DENIM" },
  { id: "x012", n: "Jean Dama Importado Elastizado", p: 26700, c: "dama", nuevo: false, f: "https://detex.grindcapital.me/media/jean-importado.webp", e: "https://detex.grindcapital.me/media/jean-importado-espalda.webp", t: ["48", "50", "52", "54"], d: "Jean importado elastizado que acompaña el cuerpo.", guide: "ESPECIAL_DENIM" },
  { id: "x013", n: "Calza Lycra", p: 7700, c: "dama", nuevo: false, f: "https://detex.grindcapital.me/media/calza-lycra.webp", e: "https://detex.grindcapital.me/media/calza-lycra-espalda.webp", t: ["1", "2", "3", "4", "5", "6"], d: "Calza de lycra de tiro alto.", guide: "SUPERIOR_NUM" },
  { id: "x014", n: "Top Bretel Fino", p: 6300, c: "dama", nuevo: false, f: "https://detex.grindcapital.me/media/top-breteles.webp", e: "https://detex.grindcapital.me/media/top-breteles-espalda.webp", t: ["85", "90", "95", "100"], d: "Top deportivo de bretel fino.", guide: "REMERA" },
  { id: "x016", n: "Jogger Cargo Jeans", p: 21200, c: "ninos", nuevo: false, f: "https://detex.grindcapital.me/media/jogger-cargo-jeans.webp", e: "https://detex.grindcapital.me/media/jogger-cargo-jeans-espalda.webp", t: ["6", "8", "10", "12", "14"], d: "Jogger de jean con bolsillos cargo y puño.", guide: "NINOS" },
  { id: "x017", n: "Cortechino", p: 18000, c: "ninos", nuevo: false, f: "https://detex.grindcapital.me/media/cortechino.webp", e: "https://detex.grindcapital.me/media/cortechino-espalda.webp", t: ["10", "12", "14"], d: "Pantalón corte chino. Solo en azul.", guide: "NINOS" },
  { id: "x018", n: "Remera Over", p: 5800, c: "ninos", nuevo: false, f: "https://detex.grindcapital.me/media/remera-over.webp", e: "", t: ["4", "6", "8", "10", "12", "14"], d: "Remera oversize de algodón.", guide: "NINOS" },
  { id: "x019", n: "Conjunto de Lycra Niña", p: 9400, c: "ninos", nuevo: false, f: "https://detex.grindcapital.me/media/conjunto-lycra-nina.webp", e: "", t: ["4", "6", "8", "10", "12", "14"], d: "Conjunto de remera y short de lycra.", guide: "NINOS" },
  { id: "x020", n: "Palazo Morley Niña", p: 8900, c: "ninos", nuevo: false, f: "https://detex.grindcapital.me/media/palazo-morley-nina.webp", e: "", t: ["6", "8", "10", "12", "14", "16"], d: "Palazo de morley, cómodo y de caída suelta.", guide: "NINOS" },
  { id: "x021", n: "Gorra New York Yankees", p: 9000, c: "accesorios", nuevo: false, f: "https://detex.grindcapital.me/media/gorra-ny.webp", e: "https://detex.grindcapital.me/media/gorra-ny-espalda.webp", t: ["Único"], d: "Gorra con visera curva y bordado frontal.", guide: "REMERA" }
];

// Tablas de medidas (DETEX Fit estilo Tussy Fit)
const SIZE_GUIDES = {
  REMERA: { cols: ["Talle", "Ancho (cm)", "Largo (cm)"], rows: [["1 / S", "52", "68"], ["2 / M", "55", "71"], ["3 / L", "58", "74"], ["XL", "61", "77"]] },
  PANTALON_NUM: { cols: ["Talle", "Cintura (cm)", "Largo (cm)"], rows: [["38", "39", "101"], ["40", "41", "103"], ["42", "43", "105"], ["44", "45", "106"], ["46", "47", "108"]] },
  DAMA_DENIM: { cols: ["Talle", "Cintura (cm)", "Cadera (cm)", "Largo (cm)"], rows: [["36", "34", "45", "102"], ["38", "36", "47", "103"], ["40", "38", "49", "104"], ["42", "40", "51", "105"], ["44", "42", "53", "106"], ["46", "44", "55", "107"]] },
  ESPECIAL_DENIM: { cols: ["Talle", "Cintura (cm)", "Cadera (cm)", "Largo (cm)"], rows: [["48", "46", "57", "107"], ["50", "48", "59", "108"], ["52", "50", "61", "109"], ["54", "52", "63", "110"]] },
  SUPERIOR_NUM: { cols: ["Talle", "Ancho (cm)", "Largo (cm)"], rows: [["1", "50", "66"], ["2", "53", "68"], ["3", "56", "71"], ["4", "59", "73"], ["5", "62", "75"]] },
  NINOS: { cols: ["Talle", "Edad aprox.", "Largo (cm)"], rows: [["4", "3-4 años", "44"], ["6", "5-6 años", "48"], ["8", "7-8 años", "52"], ["10", "9-10 años", "56"], ["12", "11-12 años", "60"], ["14", "13-14 años", "64"], ["16", "15+ años", "68"]] }
};

const FAQS = [
  { p: "¿Cómo hago un pedido?", r: "Elegí la prenda, el talle y sumala a la bolsa. Al finalizar hacés clic en 'Enviar pedido por WhatsApp', se abre el chat con todo detallado y te confirmamos stock.", k: "pedido pedir comprar compra como hago bolsa carrito" },
  { p: "¿Cómo se paga?", r: "No cobramos en la web. Cuando confirmamos el pedido por WhatsApp te pasamos los datos para transferir por transferencia bancaria y nos enviás el comprobante.", k: "pago pagar transferencia comprobante efectivo" },
  { p: "¿Qué significa «2 × $30.000»?", r: "En Chomba Worren llevando de a pares pagás $30.000 cada dos unidades (el descuento se aplica automáticamente en tu bolsa).", k: "promo 2x oferta descuento chomba worren" },
  { p: "¿Qué talles hay?", r: "Cada prenda muestra sus talles disponibles y podés abrir la Guía de talles en centímetros desde cada ficha.", k: "talle talles medida medidas guia" },
  { p: "¿En qué horario atienden?", r: "De lunes a sábado de 09:00 a 18:00 hs. Fuera de horario podés enviar tu pedido igual y te respondemos apenas abrimos.", k: "horario hora abierto abren cierran atienden" }
];

const formatARS = (n) => "$" + Number(n).toLocaleString("es-AR");

const state = {
  cat: "",
  search: "",
  sort: "featured",
  cart: JSON.parse(localStorage.getItem("detex_tussy_cart") || "[]"),
  modalProd: null,
  modalSide: "front",
  modalSize: null
};

const saveCart = () => localStorage.setItem("detex_tussy_cart", JSON.stringify(state.cart));

/* ==========================================================================
   RENDER DE TARJETA DE PRODUCTO ESTILO TUSSY
   ========================================================================== */
function productCardHTML(p) {
  const transferNote = p.promo
    ? `Promo ${p.promo} llevando de a pares`
    : `Precio mayorista por transferencia`;

  const backHTML = p.e
    ? `<img class="img-back" src="${p.e}" alt="${p.n} espalda" loading="lazy" onerror="onImgErr(this, '${p.n}', 'Espalda')">`
    : `<div class="back-spec-card"><small>DETEX</small><strong>${p.n}</strong><p>${p.d}</p><span>Talles: ${p.t.join(" · ")}</span></div>`;

  return `
    <article class="product-card" data-id="${p.id}">
      <div class="item-image" data-open-product="${p.id}">
        <img class="img-front" src="${p.f}" alt="${p.n} frente" loading="lazy" onerror="onImgErr(this, '${p.n}', 'Frente')">
        ${backHTML}
        <div class="labels-abs">
          ${p.promo ? `<span class="label-pill label-promo">${p.promo}</span>` : (p.nuevo ? `<span class="label-pill">Nuevo</span>` : `<span></span>`)}
          <span class="label-pill label-view"></span>
        </div>
      </div>
      <div class="item-description">
        <h3 class="item-name" data-open-product="${p.id}">${p.n}</h3>
        <div class="item-price-row">
          <span class="item-price">${formatARS(p.p)}</span>
        </div>
        <div class="item-transfer-highlight">${transferNote}</div>
        <div class="item-sizes-note">Talles: ${p.t.join(" · ")}</div>
        <button type="button" class="item-add-btn" data-quick-open="${p.id}">+ Agregar</button>
      </div>
    </article>
  `;
}

function renderNewIn() {
  const newProducts = PRODUCTS.slice(0, 8);
  document.getElementById("newInGrid").innerHTML = newProducts.map(productCardHTML).join("");
}

function renderChips() {
  const cats = [
    { key: "", label: "Todo" },
    { key: "hombre", label: "Hombre" },
    { key: "dama", label: "Dama" },
    { key: "ninos", label: "Niños" },
    { key: "accesorios", label: "Accesorios" }
  ];
  document.getElementById("categoryChips").innerHTML = cats.map((c) => {
    const count = c.key ? PRODUCTS.filter((p) => p.c === c.key).length : PRODUCTS.length;
    const active = state.cat === c.key ? "activo" : "";
    return `<button type="button" class="chip ${active}" data-filtro="${c.key}">${c.label} <sup>${count}</sup></button>`;
  }).join("");
}

function renderCatalog() {
  const term = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((p) => {
    const okCat = !state.cat || p.c === state.cat;
    const okTerm = !term || p.n.toLowerCase().includes(term) || p.d.toLowerCase().includes(term) || p.c.toLowerCase().includes(term);
    return okCat && okTerm;
  });

  if (state.sort === "price-asc") list = [...list].sort((a, b) => a.p - b.p);
  if (state.sort === "price-desc") list = [...list].sort((a, b) => b.p - a.p);
  if (state.sort === "name-asc") list = [...list].sort((a, b) => a.n.localeCompare(b.n));

  document.getElementById("resultsCounter").textContent = `Mostrando ${list.length} de ${PRODUCTS.length}`;
  const grid = document.getElementById("catalogGrid");
  const empty = document.getElementById("emptyCatalog");

  if (list.length === 0) {
    grid.innerHTML = "";
    empty.hidden = false;
  } else {
    empty.hidden = true;
    grid.innerHTML = list.map(productCardHTML).join("");
  }
}

function renderLookbook() {
  const items = PRODUCTS.slice(0, 7);
  document.getElementById("lookbookCarousel").innerHTML = items.map((p, i) => `
    <figure class="look-card" data-open-product="${p.id}">
      <img src="${p.f}" alt="${p.n}" loading="lazy" onerror="onImgErr(this, '${p.n}', 'Look')">
      <div>
        <strong>0${i + 1} · ${p.n}</strong>
        <span>${formatARS(p.p)}</span>
      </div>
    </figure>
  `).join("");
}

function renderFAQs() {
  document.getElementById("faqList").innerHTML = FAQS.map((f, idx) => `
    <details class="faq-item" ${idx === 0 ? "open" : ""}>
      <summary>${f.p}</summary>
      <p>${f.r}</p>
    </details>
  `).join("");
}

/* ==========================================================================
   MODAL PRODUCTO & GUÍA DE TALLES DETEX FIT
   ========================================================================== */
const productDialog = document.getElementById("productDialog");
const fitDialog = document.getElementById("fitDialog");

function openProductModal(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;

  state.modalProd = p;
  state.modalSide = "front";
  state.modalSize = p.t.length === 1 ? p.t[0] : null;

  document.getElementById("dialogCat").textContent = p.c.toUpperCase();
  document.getElementById("dialogTitle").textContent = p.n;
  document.getElementById("dialogPrice").textContent = formatARS(p.p);
  document.getElementById("dialogTransferNote").textContent = p.promo
    ? `Promoción activa: ${p.promo} llevando de a pares`
    : "Precio mayorista por transferencia bancaria";
  document.getElementById("dialogDesc").textContent = p.d;
  document.getElementById("dialogQtyInput").value = 1;
  document.getElementById("dialogError").textContent = "";

  updateModalMedia();
  renderModalSizes();
  productDialog.showModal();
}

function updateModalMedia() {
  const p = state.modalProd;
  if (!p) return;
  const img = document.getElementById("dialogImg");
  const badge = document.getElementById("dialogViewBadge");
  const isFront = state.modalSide === "front";

  img.src = isFront || !p.e ? p.f : p.e;
  img.alt = p.n;
  img.onerror = () => onImgErr(img, p.n, isFront ? "Frente" : "Espalda");
  badge.textContent = isFront ? "FRENTE" : (p.e ? "ESPALDA" : "FRENTE");

  document.querySelectorAll(".view-tab").forEach((b) => {
    b.classList.toggle("active", b.dataset.side === state.modalSide);
  });
}

function renderModalSizes() {
  const p = state.modalProd;
  document.getElementById("dialogSizeLabel").textContent = state.modalSize || "Elegí un talle";
  document.getElementById("dialogSizeChips").innerHTML = p.t.map((t) => `
    <button type="button" class="size-chip ${t === state.modalSize ? "active" : ""}" data-size="${t}">${t}</button>
  `).join("");
}

function openFitModal(guideKey = "REMERA", productName = "Guía general de talles") {
  const g = SIZE_GUIDES[guideKey] || SIZE_GUIDES.REMERA;
  document.getElementById("fitTitle").textContent = productName;
  const table = document.getElementById("fitTable");
  table.innerHTML = `
    <thead><tr>${g.cols.map((c) => `<th>${c}</th>`).join("")}</tr></thead>
    <tbody>${g.rows.map((r) => `<tr>${r.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody>
  `;
  fitDialog.showModal();
}

/* ==========================================================================
   CARRITO LATERAL + PROMO 2 × $30.000 + BARRA PROGRESO + WHATSAPP
   ========================================================================== */
function calculateTotals() {
  let subtotal = 0;
  let units = 0;
  let chombas = 0;
  state.cart.forEach((it) => {
    subtotal += it.p * it.qty;
    units += it.qty;
    if (it.id === "x002") chombas += it.qty;
  });

  // Promo 2 × $30.000 en Chomba Worren ($15.900 c/u => ahorro $1.800 por par)
  const pairs = Math.floor(chombas / 2);
  const discount = pairs * 1800;
  return { subtotal, units, discount, total: subtotal - discount };
}

function renderCart() {
  const { subtotal, units, discount, total } = calculateTotals();
  document.getElementById("cartBadge").textContent = units;
  document.getElementById("cartDrawerCount").textContent = units;

  // Barra de progreso mínimo mayorista (6 prendas)
  const minUnits = 6;
  const pct = Math.min(100, Math.round((units / minUnits) * 100));
  document.getElementById("wholesaleProgressFill").style.width = pct + "%";
  document.getElementById("wholesaleProgressMsg").textContent =
    units >= minUnits
      ? "¡Genial! Ya alcanzaste el mínimo mayorista (6+ prendas)."
      : `Estás a ${minUnits - units} ${minUnits - units === 1 ? "prenda" : "prendas"} del mínimo mayorista sugerido (6 u.).`;

  const body = document.getElementById("cartBody");
  if (state.cart.length === 0) {
    body.innerHTML = `<div class="cart-empty-msg"><p>Tu bolsa está vacía.</p><p style="margin-top:6px;font-size:12px;">Elegí tus prendas del catálogo para armar el pedido.</p></div>`;
  } else {
    body.innerHTML = state.cart.map((it, idx) => `
      <div class="cart-row-item">
        <img src="${it.f}" alt="${it.n}" onerror="onImgErr(this, '${it.n}', 'Frente')">
        <div class="cart-row-info">
          <h4>${it.n}</h4>
          <small>Talle: ${it.size}</small>
          <div class="cart-row-bottom">
            <div class="mini-qty">
              <button type="button" data-cart-dec="${idx}">−</button>
              <span>${it.qty}</span>
              <button type="button" data-cart-inc="${idx}">+</button>
            </div>
            <strong>${formatARS(it.p * it.qty)}</strong>
          </div>
          <button type="button" class="remove-cart-btn" data-cart-del="${idx}">Eliminar</button>
        </div>
      </div>
    `).join("");
  }

  document.getElementById("cartSubtotal").textContent = formatARS(subtotal);
  const promoRow = document.getElementById("cartPromoRow");
  if (discount > 0) {
    promoRow.hidden = false;
    document.getElementById("cartPromoDiscount").textContent = "-" + formatARS(discount);
  } else {
    promoRow.hidden = true;
  }
  document.getElementById("cartTotal").textContent = formatARS(total);
}

function addToCart(prod, size, qty) {
  const existing = state.cart.find((i) => i.id === prod.id && i.size === size);
  if (existing) existing.qty += qty;
  else state.cart.push({ id: prod.id, n: prod.n, p: prod.p, f: prod.f, size, qty });
  saveCart();
  renderCart();
  showToast(`Agregado: ${qty} × ${prod.n} (Talle ${size})`);
}

function openCart() {
  document.getElementById("cartOverlay").hidden = false;
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "false");
}

function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartDrawer").setAttribute("aria-hidden", "true");
  document.getElementById("cartOverlay").hidden = true;
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("cartToast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2500);
}

/* ==========================================================================
   SLIDER HERO + BUSCADOR FULLSCREEN + EVENTOS
   ========================================================================== */
function initHeroSlider() {
  const slides = document.querySelectorAll(".hero-slide");
  const dotsWrap = document.getElementById("sliderDots");
  let current = 0;

  dotsWrap.innerHTML = Array.from(slides).map((_, i) =>
    `<button type="button" class="slider-dot ${i === 0 ? "active" : ""}" data-slide="${i}" aria-label="Slide ${i + 1}"></button>`
  ).join("");

  function goTo(idx) {
    current = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === current));
    dotsWrap.querySelectorAll(".slider-dot").forEach((d, i) => d.classList.toggle("active", i === current));
  }

  document.getElementById("sliderPrev").addEventListener("click", () => goTo(current - 1));
  document.getElementById("sliderNext").addEventListener("click", () => goTo(current + 1));
  dotsWrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-slide]");
    if (btn) goTo(Number(btn.dataset.slide));
  });

  setInterval(() => goTo(current + 1), 6500);
}

function setupEvents() {
  // Sticky shadow
  window.addEventListener("scroll", () => {
    document.getElementById("headMain").classList.toggle("scrolled", window.scrollY > 40);
  }, { passive: true });

  // Filtros desde header, dropdown, banners y chips
  document.addEventListener("click", (e) => {
    const f = e.target.closest("[data-filtro]");
    if (f) {
      state.cat = f.dataset.filtro || "";
      renderChips();
      renderCatalog();
      document.getElementById("mobileMenuDrawer").classList.remove("open");
      document.getElementById("mobileMenuOverlay").hidden = true;
    }

    const openProd = e.target.closest("[data-open-product], [data-quick-open]");
    if (openProd) {
      const id = openProd.dataset.openProduct || openProd.dataset.quickOpen;
      document.getElementById("searchModal").hidden = true;
      openProductModal(id);
    }
  });

  // Buscador inline y orden
  const inlineSearch = document.getElementById("inlineSearch");
  const clearInlineSearch = document.getElementById("clearInlineSearch");
  inlineSearch.addEventListener("input", () => {
    state.search = inlineSearch.value;
    clearInlineSearch.hidden = !state.search;
    renderCatalog();
  });
  clearInlineSearch.addEventListener("click", () => {
    inlineSearch.value = "";
    state.search = "";
    clearInlineSearch.hidden = true;
    renderCatalog();
  });
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderCatalog();
  });
  document.getElementById("resetCatalogBtn").addEventListener("click", () => {
    state.cat = "";
    state.search = "";
    inlineSearch.value = "";
    clearInlineSearch.hidden = true;
    renderChips();
    renderCatalog();
  });

  // Lookbook scroll botones
  const lookCarousel = document.getElementById("lookbookCarousel");
  document.getElementById("lookPrev").addEventListener("click", () => lookCarousel.scrollBy({ left: -320, behavior: "smooth" }));
  document.getElementById("lookNext").addEventListener("click", () => lookCarousel.scrollBy({ left: 320, behavior: "smooth" }));

  // FAQ buscador inteligente
  const faqSearch = document.getElementById("faqSearch");
  const faqAnswer = document.getElementById("faqInstantAnswer");
  faqSearch.addEventListener("input", () => {
    const q = faqSearch.value.trim().toLowerCase();
    if (!q) { faqAnswer.textContent = ""; return; }
    const hit = FAQS.find((f) => f.p.toLowerCase().includes(q) || f.k.includes(q) || q.split(" ").some((w) => w.length > 2 && f.k.includes(w)));
    faqAnswer.innerHTML = hit
      ? `<strong>${hit.p}</strong><br>${hit.r}`
      : `¿No encontraste tu respuesta? <a href="https://wa.me/${WA_NUMBER}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:600;">Escribinos por WhatsApp</a>.`;
  });

  // Buscador pantalla completa
  const searchModal = document.getElementById("searchModal");
  const fullInput = document.getElementById("fullscreenSearchInput");
  const suggestionsGrid = document.getElementById("searchSuggestionsGrid");

  function renderFullSearch(q = "") {
    const term = q.trim().toLowerCase();
    const hits = PRODUCTS.filter((p) => !term || p.n.toLowerCase().includes(term) || p.c.includes(term)).slice(0, 8);
    suggestionsGrid.innerHTML = hits.map(productCardHTML).join("");
  }

  document.getElementById("openSearchModal").addEventListener("click", () => {
    searchModal.hidden = false;
    renderFullSearch("");
    setTimeout(() => fullInput.focus(), 50);
  });
  document.getElementById("closeSearchModal").addEventListener("click", () => {
    searchModal.hidden = true;
  });
  fullInput.addEventListener("input", () => renderFullSearch(fullInput.value));

  // Menú móvil
  document.getElementById("mobileMenuOpen").addEventListener("click", () => {
    document.getElementById("mobileMenuOverlay").hidden = false;
    document.getElementById("mobileMenuDrawer").classList.add("open");
  });
  const closeMobile = () => {
    document.getElementById("mobileMenuDrawer").classList.remove("open");
    document.getElementById("mobileMenuOverlay").hidden = true;
  };
  document.getElementById("mobileMenuClose").addEventListener("click", closeMobile);
  document.getElementById("mobileMenuOverlay").addEventListener("click", closeMobile);

  // Modal producto eventos
  document.getElementById("closeProductDialog").addEventListener("click", () => productDialog.close());
  productDialog.addEventListener("click", (e) => { if (e.target === productDialog) productDialog.close(); });

  document.querySelectorAll(".view-tab").forEach((b) => b.addEventListener("click", () => {
    state.modalSide = b.dataset.side;
    updateModalMedia();
  }));
  document.getElementById("dialogSizeChips").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-size]");
    if (!btn) return;
    state.modalSize = btn.dataset.size;
    document.getElementById("dialogError").textContent = "";
    renderModalSizes();
  });
  document.getElementById("dialogQtyMinus").addEventListener("click", () => {
    const inp = document.getElementById("dialogQtyInput");
    inp.value = Math.max(1, (parseInt(inp.value, 10) || 1) - 1);
  });
  document.getElementById("dialogQtyPlus").addEventListener("click", () => {
    const inp = document.getElementById("dialogQtyInput");
    inp.value = Math.min(99, (parseInt(inp.value, 10) || 1) + 1);
  });
  document.getElementById("dialogAddBtn").addEventListener("click", () => {
    if (!state.modalProd) return;
    if (!state.modalSize) {
      document.getElementById("dialogError").textContent = "Por favor elegí un talle antes de agregar.";
      return;
    }
    const qty = Math.max(1, parseInt(document.getElementById("dialogQtyInput").value, 10) || 1);
    addToCart(state.modalProd, state.modalSize, qty);
    productDialog.close();
    openCart();
  });

  // Guía de talles
  document.getElementById("openProductFitBtn").addEventListener("click", () => {
    if (state.modalProd) openFitModal(state.modalProd.guide, state.modalProd.n);
  });
  document.getElementById("openGlobalSizeGuide").addEventListener("click", (e) => {
    e.preventDefault();
    openFitModal("REMERA", "Guía general de talles DETEX");
  });
  document.getElementById("footerSizeGuideBtn").addEventListener("click", () => {
    openFitModal("REMERA", "Guía general de talles DETEX");
  });
  document.getElementById("closeFitDialog").addEventListener("click", () => fitDialog.close());
  fitDialog.addEventListener("click", (e) => { if (e.target === fitDialog) fitDialog.close(); });

  // Carrito Drawer
  document.getElementById("openCartModal").addEventListener("click", openCart);
  document.getElementById("closeCartDrawer").addEventListener("click", closeCart);
  document.getElementById("cartOverlay").addEventListener("click", closeCart);

  document.getElementById("cartBody").addEventListener("click", (e) => {
    const dec = e.target.closest("[data-cart-dec]");
    const inc = e.target.closest("[data-cart-inc]");
    const del = e.target.closest("[data-cart-del]");
    if (dec) {
      const i = Number(dec.dataset.cartDec);
      state.cart[i].qty--;
      if (state.cart[i].qty <= 0) state.cart.splice(i, 1);
      saveCart(); renderCart();
    }
    if (inc) {
      const i = Number(inc.dataset.cartInc);
      state.cart[i].qty++;
      saveCart(); renderCart();
    }
    if (del) {
      state.cart.splice(Number(del.dataset.cartDel), 1);
      saveCart(); renderCart();
    }
  });

  document.getElementById("clearCartBtn").addEventListener("click", () => {
    state.cart = [];
    saveCart();
    renderCart();
  });

  document.getElementById("checkoutWaBtn").addEventListener("click", () => {
    if (state.cart.length === 0) {
      showToast("Tu bolsa está vacía. Agregá prendas primero.");
      return;
    }
    const { subtotal, discount, total } = calculateTotals();
    const lines = ["Hola *DETEX*! Quiero confirmar este pedido mayorista:", ""];
    state.cart.forEach((it, idx) => {
      lines.push(`${idx + 1}. *${it.n}* — Talle ${it.size} × ${it.qty} u. = ${formatARS(it.p * it.qty)}`);
    });
    lines.push("");
    lines.push(`Subtotal: ${formatARS(subtotal)}`);
    if (discount > 0) lines.push(`Promo 2 × $30.000 Chomba Worren: -${formatARS(discount)}`);
    lines.push(`*Total estimado (Transferencia): ${formatARS(total)}*`);
    lines.push("", "Sin pago online: quedo atento/a para confirmar stock y datos de transferencia.");

    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  });

  // Newsletter simulado por WhatsApp/Confirmación
  document.getElementById("newsletterForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const mail = document.getElementById("newsletterEmail").value.trim();
    if (!mail) return;
    document.getElementById("newsletterEmail").value = "";
    showToast(`¡Gracias! Registramos ${mail} para novedades DETEX.`);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initHeroSlider();
  renderNewIn();
  renderChips();
  renderCatalog();
  renderLookbook();
  renderFAQs();
  renderCart();
  setupEvents();
});
