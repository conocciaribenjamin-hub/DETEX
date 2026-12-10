// Catálogo completo DETEX Mayorista (22 artículos con precios en ARS)
const CATALOG = [
  // HOMBRE
  { id: 1, code: "DTX-H01", name: "Remera Worren", category: "Hombre", price: 10200, img: "img/remera-worren.webp", base: "Algodón peinado 24/1", corte: "Regular limpio", envio: "Despacho 24/48 hs" },
  { id: 2, code: "DTX-H02", name: "Chomba Worren", category: "Hombre", price: 15900, promo: "Promo: 2 por $30.000", img: "img/chomba-worren.webp", base: "Piqué de algodón", corte: "Clásico con cuello tejido", envio: "Despacho 24/48 hs" },
  { id: 3, code: "DTX-H03", name: "Jogger Cargo", category: "Hombre", price: 27900, img: "img/jogger-cargo.webp", base: "Gabardina / Rústico pesado", corte: "Cargo con puño elástico", envio: "Despacho 24/48 hs" },
  { id: 4, code: "DTX-H04", name: "Jean Clásico", category: "Hombre", price: 23000, img: "img/jean-clasico.webp", base: "Denim 12 oz", corte: "Recto tradicional", envio: "Despacho 24/48 hs" },
  { id: 5, code: "DTX-H05", name: "Babucha Algodón Rústica", category: "Hombre", price: 18500, img: "img/babucha-rustica.webp", base: "Algodón rústico premium", corte: "Relaxed fit", envio: "Despacho 24/48 hs" },
  { id: 6, code: "DTX-H06", name: "Remera Talle Especial", category: "Hombre", price: 13600, img: "img/remera-talle-especial.webp", base: "Jersey algodón 24/1", corte: "Amplitud especial", envio: "Despacho 24/48 hs" },
  { id: 7, code: "DTX-H07", name: "Bermuda Baggy", category: "Hombre", price: 13600, img: "img/bermuda-baggy.webp", base: "Denim / Gabardina", corte: "Baggy ancho", envio: "Despacho 24/48 hs" },

  // DAMA
  { id: 8, code: "DTX-D01", name: "Jean Wide Leg", category: "Dama", price: 23800, img: "img/wide-leg.webp", base: "Denim rígido lavado", corte: "Pierna ancha tiro alto", envio: "Despacho 24/48 hs" },
  { id: 9, code: "DTX-D02", name: "Blazer", category: "Dama", price: 17900, img: "img/blazer.webp", base: "Sastrero liviano", corte: "Estructurado moderno", envio: "Despacho 24/48 hs" },
  { id: 10, code: "DTX-D03", name: "Palazo Lino Dama", category: "Dama", price: 13300, img: "img/palazo-lino.webp", base: "Mezcla lino fresco", corte: "Caída fluida amplia", envio: "Despacho 24/48 hs" },
  { id: 11, code: "DTX-D04", name: "Jean Wide Leg Talle Especial", category: "Dama", price: 28800, img: "img/wide-leg-especial.webp", base: "Denim premium", corte: "Wide leg curvatura especial", envio: "Despacho 24/48 hs" },
  { id: 12, code: "DTX-D05", name: "Jean Dama Importado Elastizado", category: "Dama", price: 26700, img: "img/jean-importado.webp", base: "Denim importado con spandex", corte: "Calce anatómico", envio: "Despacho 24/48 hs" },
  { id: 13, code: "DTX-D06", name: "Calza Lycra", category: "Dama", price: 7700, img: "img/calza-lycra.webp", base: "Lycra de alta compresión", corte: "Tiro alto deportivo/urbano", envio: "Despacho 24/48 hs" },
  { id: 14, code: "DTX-D07", name: "Top Bretel Fino", category: "Dama", price: 6300, img: "img/top-breteles.webp", base: "Algodón con lycra", corte: "Minimalista al cuerpo", envio: "Despacho 24/48 hs" },

  // NIÑOS
  { id: 15, code: "DTX-N01", name: "Jean Baggy Niño", category: "Niños", price: 21200, img: "img/baggy-nino.webp", base: "Denim resistente", corte: "Baggy juvenil", envio: "Despacho 24/48 hs" },
  { id: 16, code: "DTX-N02", name: "Jogger Cargo Jeans", category: "Niños", price: 21200, img: "img/jogger-cargo-jeans.webp", base: "Denim lavado", corte: "Cargo con bolsillos laterales", envio: "Despacho 24/48 hs" },
  { id: 17, code: "DTX-N03", name: "Cortechino", category: "Niños", price: 18000, img: "img/cortechino.webp", base: "Gabardina suave", corte: "Chino semi-ajustado", envio: "Despacho 24/48 hs" },
  { id: 18, code: "DTX-N04", name: "Remera Over", category: "Niños", price: 5800, img: "img/remera-over.webp", base: "Algodón suave", corte: "Oversize cómodo", envio: "Despacho 24/48 hs" },
  { id: 19, code: "DTX-N05", name: "Conjunto de Lycra Niña", category: "Niños", price: 9400, img: "img/conjunto-lycra-nina.webp", base: "Lycra flexible", corte: "2 piezas coordinadas", envio: "Despacho 24/48 hs" },
  { id: 20, code: "DTX-N06", name: "Palazo Morley Niña", category: "Niños", price: 8900, img: "img/palazo-morley-nina.webp", base: "Morley acanalado", corte: "Pierna ancha liviana", envio: "Despacho 24/48 hs" },

  // ACCESORIOS
  { id: 21, code: "DTX-A01", name: "Gorra New York Yankees", category: "Accesorios", price: 9000, img: "img/gorra-ny.webp", base: "Gabardina estructurada", corte: "Visera curva regulable", envio: "Despacho 24/48 hs" }
];

const WHATSAPP_NUMBER = "5493517066838";
const CATEGORIES = ["Todo", "Hombre", "Dama", "Niños", "Accesorios"];

let activeCategory = "Todo";
let bag = [];
let currentProduct = null;
let selectedSize = "S";
let selectedQty = 1;

const formatARS = (num) => "$" + num.toLocaleString("es-AR");

// 1. Ocultar loader inicial suavemente
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");
  }, 550);
});

// 2. ESCENA 3D REAL EN THREE.JS (HERO)
function initHero3D() {
  const canvas = document.getElementById("heroCanvas");
  if (!canvas || typeof THREE === "undefined") return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0.2, 6.2);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;

  // Iluminación de estudio fotográfico
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.72);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
  keyLight.position.set(3.5, 5, 4.5);
  keyLight.castShadow = true;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xff3b1f, 0.35);
  rimLight.position.set(-4, 2, -3);
  scene.add(rimLight);

  // Grupo central 3D (Prenda esculpida proceduralmente)
  const garmentGroup = new THREE.Group();
  scene.add(garmentGroup);

  const fabricPresets = [
    { name: "JOGGER CARGO", price: "$27.900 ARS", color: 0x191919, accent: 0x333333, scaleY: 1.05 },
    { name: "JEAN WIDE LEG", price: "$23.800 ARS", color: 0x243447, accent: 0x3a506b, scaleY: 1.12 },
    { name: "BLAZER DAMA", price: "$17.900 ARS", color: 0x2b211c, accent: 0x452b1a, scaleY: 0.96 }
  ];

  // Torso / Prenda principal con relieve orgánico
  const bodyGeo = new THREE.CylinderGeometry(0.95, 1.18, 2.35, 48, 32, false);
  const posAttr = bodyGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const y = posAttr.getY(i);
    const z = posAttr.getZ(i);
    // Aplanar profundidad para darle silueta de prenda real y pliegues suaves
    const fold = Math.sin(y * 4.5 + x * 3.0) * 0.045;
    posAttr.setZ(i, z * 0.42 + fold);
  }
  bodyGeo.computeVertexNormals();

  const fabricMat = new THREE.MeshStandardMaterial({
    color: fabricPresets[0].color,
    roughness: 0.68,
    metalness: 0.08
  });

  const torsoMesh = new THREE.Mesh(bodyGeo, fabricMat);
  torsoMesh.castShadow = true;
  garmentGroup.add(torsoMesh);

  // Mangas / Bolsillos laterales en 3D
  const sleeveGeo = new THREE.CylinderGeometry(0.28, 0.24, 1.35, 24);
  const leftSleeve = new THREE.Mesh(sleeveGeo, fabricMat);
  leftSleeve.position.set(-1.12, 0.35, 0);
  leftSleeve.rotation.z = 0.38;
  garmentGroup.add(leftSleeve);

  const rightSleeve = new THREE.Mesh(sleeveGeo, fabricMat);
  rightSleeve.position.set(1.12, 0.35, 0);
  rightSleeve.rotation.z = -0.38;
  garmentGroup.add(rightSleeve);

  // Etiqueta roja DETEX flotante en relieve
  const tagGeo = new THREE.BoxGeometry(0.42, 0.14, 0.06);
  const tagMat = new THREE.MeshStandardMaterial({ color: 0xff3b1f, roughness: 0.3 });
  const tagMesh = new THREE.Mesh(tagGeo, tagMat);
  tagMesh.position.set(-0.38, 0.62, 0.48);
  garmentGroup.add(tagMesh);

  // Sombra elíptica suave en el piso (como en el video)
  const floorGeo = new THREE.CircleGeometry(1.55, 48);
  const floorMat = new THREE.MeshBasicMaterial({
    color: 0x000000,
    transparent: true,
    opacity: 0.11
  });
  const floorShadow = new THREE.Mesh(floorGeo, floorMat);
  floorShadow.rotation.x = -Math.PI / 2;
  floorShadow.position.y = -1.65;
  floorShadow.scale.set(1.15, 0.55, 1);
  scene.add(floorShadow);

  // Interacción con mouse / arrastre 360°
  let isDragging = false;
  let prevX = 0;
  let targetRotY = 0.25;
  let targetRotX = 0.05;

  canvas.addEventListener("pointerdown", (e) => {
    isDragging = true;
    prevX = e.clientX;
  });

  window.addEventListener("pointerup", () => {
    isDragging = false;
  });

  window.addEventListener("pointermove", (e) => {
    if (isDragging) {
      const delta = e.clientX - prevX;
      targetRotY += delta * 0.012;
      prevX = e.clientX;
    } else {
      const nx = (e.clientX / window.innerWidth) - 0.5;
      const ny = (e.clientY / window.innerHeight) - 0.5;
      targetRotX = ny * 0.28;
      if (!isDragging) targetRotY += nx * 0.008;
    }
  });

  // Cambio de prenda 3D en el Hero
  document.querySelectorAll(".switch-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".switch-chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const preset = fabricPresets[Number(btn.dataset.garment)];
      fabricMat.color.setHex(preset.color);
      garmentGroup.scale.y = preset.scaleY;
      targetRotY += Math.PI * 2;
      document.getElementById("heroActiveName").textContent = preset.name;
      document.getElementById("heroActivePrice").textContent = preset.price;
    });
  });

  // Loop fluido a 60fps
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    const scrollY = window.scrollY;

    // Flotación suave + respuesta al scroll
    garmentGroup.position.y = Math.sin(t * 1.6) * 0.08 - Math.min(scrollY * 0.0015, 0.8);
    garmentGroup.rotation.y += (targetRotY - garmentGroup.rotation.y) * 0.08;
    garmentGroup.rotation.x += (targetRotX - garmentGroup.rotation.x) * 0.08;

    const pulse = 1 - Math.sin(t * 1.6) * 0.06;
    floorShadow.scale.set(1.15 * pulse, 0.55 * pulse, 1);

    renderer.render(scene, camera);
  }
  animate();

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// 3. CANVAS 3D SECUNDARIO (ONDA TEXTIL EN TALLER)
function initAtelierCanvas() {
  const canvas = document.getElementById("atelierCanvas");
  if (!canvas || typeof THREE === "undefined") return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, canvas.clientWidth / canvas.clientHeight, 0.1, 50);
  camera.position.set(0, 1.6, 3.4);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const light = new THREE.DirectionalLight(0xffffff, 1.3);
  light.position.set(2, 4, 3);
  scene.add(light);
  scene.add(new THREE.AmbientLight(0xffffff, 0.35));

  const planeGeo = new THREE.PlaneGeometry(4.2, 3.2, 42, 42);
  const planeMat = new THREE.MeshStandardMaterial({
    color: 0x262626,
    wireframe: true
  });
  const mesh = new THREE.Mesh(planeGeo, planeMat);
  mesh.rotation.x = -Math.PI / 2.6;
  scene.add(mesh);

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    const pos = planeGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      pos.setZ(i, Math.sin(x * 2.1 + t * 1.8) * 0.16 + Math.cos(y * 2.4 + t * 1.4) * 0.14);
    }
    pos.needsUpdate = true;
    renderer.render(scene, camera);
  }
  animate();
}

// 4. RENDER DE FILTROS Y GRILLA CON TILT 3D EN CADA TARJETA
function renderFilters() {
  const container = document.getElementById("categoryFilters");
  container.innerHTML = CATEGORIES.map((cat) => `
    <button class="filter-btn ${cat === activeCategory ? "active" : ""}" data-cat="${cat}">
      ${cat}
    </button>
  `).join("");

  container.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderFilters();
      renderProducts();
    });
  });
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const filtered = activeCategory === "Todo"
    ? CATALOG
    : CATALOG.filter((item) => item.category === activeCategory);

  grid.innerHTML = filtered.map((item, idx) => `
    <article class="product-card" data-id="${item.id}">
      <div class="card-3d-wrap">
        <div class="card-stage">
          <span class="card-index">${String(idx + 1).padStart(2, "0")}</span>
          ${item.promo ? `<span class="card-badge-promo">PROMO</span>` : ""}
          <img
            class="card-img"
            src="${item.img}"
            alt="${item.name}"
            loading="lazy"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
          />
          <div class="procedural-garment" style="display:none;">
            <span>${item.code} · ${item.category}</span>
            <strong>${item.name}</strong>
            <span>${formatARS(item.price)}</span>
          </div>
          <div class="card-floor-shadow"></div>
        </div>
        <div class="card-meta">
          <h3>${item.name}</h3>
          <span class="card-price">${formatARS(item.price)}</span>
        </div>
        <div class="card-cat">${item.category} ${item.promo ? "· " + item.promo : ""}</div>
      </div>
    </article>
  `).join("");

  // Tilt 3D interactivo al pasar el mouse sobre cada tarjeta
  grid.querySelectorAll(".product-card").forEach((card) => {
    const wrap = card.querySelector(".card-3d-wrap");
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      wrap.style.transform = `rotateX(${-y * 12}deg) rotateY(${x * 14}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      wrap.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0px)";
    });
    card.addEventListener("click", () => {
      const product = CATALOG.find((p) => p.id === Number(card.dataset.id));
      openProductModal(product);
    });
  });
}

// 5. MODAL FICHA TÉCNICA DE PRENDA
const modal = document.getElementById("garmentModal");

function openProductModal(product) {
  currentProduct = product;
  selectedSize = "S";
  selectedQty = 1;

  document.getElementById("modalCode").textContent = `${product.code} · ${product.category.toUpperCase()}`;
  document.getElementById("modalTitle").textContent = product.name;
  document.getElementById("modalPrice").textContent = `${formatARS(product.price)} ARS`;
  document.getElementById("modalPromo").textContent = product.promo || "";
  document.getElementById("qtyValue").textContent = "1";

  const preview = document.getElementById("modalPreview");
  preview.classList.remove("flipped");
  preview.innerHTML = `
    <img src="${product.img}" alt="${product.name}"
      onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
    <div class="procedural-garment" style="display:none; width:100%; height:100%;">
      <span>${product.code}</span>
      <strong>${product.name}</strong>
      <span>${formatARS(product.price)}</span>
    </div>
  `;

  document.getElementById("modalSpecs").innerHTML = `
    <div class="spec-row"><dt>BASE TEXTIL</dt><dd>${product.base}</dd></div>
    <div class="spec-row"><dt>MOLDERÍA / CORTE</dt><dd>${product.corte}</dd></div>
    <div class="spec-row"><dt>MODALIDAD</dt><dd>Venta Mayorista</dd></div>
    <div class="spec-row"><dt>LOGÍSTICA</dt><dd>${product.envio}</dd></div>
    <div class="spec-row"><dt>DISPONIBILIDAD</dt><dd>Sujeto a confirmación</dd></div>
  `;

  document.querySelectorAll(".size-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.size === "S");
  });

  modal.showModal();
}

document.querySelectorAll(".view-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".view-tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const preview = document.getElementById("modalPreview");
    preview.classList.toggle("flipped", tab.dataset.view === "back");
  });
});

document.querySelectorAll(".size-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".size-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedSize = btn.dataset.size;
  });
});

document.getElementById("qtyMinus").addEventListener("click", () => {
  if (selectedQty > 1) {
    selectedQty -= 1;
    document.getElementById("qtyValue").textContent = selectedQty;
  }
});

document.getElementById("qtyPlus").addEventListener("click", () => {
  selectedQty += 1;
  document.getElementById("qtyValue").textContent = selectedQty;
});

document.getElementById("closeModalBtn").addEventListener("click", () => modal.close());

document.getElementById("confirmAddBtn").addEventListener("click", () => {
  if (!currentProduct) return;
  const existing = bag.find((item) => item.id === currentProduct.id && item.size === selectedSize);
  if (existing) {
    existing.qty += selectedQty;
  } else {
    bag.push({ ...currentProduct, size: selectedSize, qty: selectedQty });
  }
  updateBagUI();
  modal.close();
  toggleDrawer(true);
});

// 6. CARRITO MAYORISTA Y ENVÍO A WHATSAPP
const bagDrawer = document.getElementById("bagDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");

function toggleDrawer(open) {
  bagDrawer.classList.toggle("open", open);
  drawerBackdrop.classList.toggle("open", open);
}

document.getElementById("openBagBtn").addEventListener("click", () => toggleDrawer(true));
document.getElementById("closeBagBtn").addEventListener("click", () => toggleDrawer(false));
drawerBackdrop.addEventListener("click", () => toggleDrawer(false));

function calculateItemSubtotal(item) {
  // Promo especial Chomba Worren: 2 por $30.000
  if (item.id === 2 && item.qty >= 2) {
    const pairs = Math.floor(item.qty / 2);
    const remainder = item.qty % 2;
    return pairs * 30000 + remainder * item.price;
  }
  return item.qty * item.price;
}

function updateBagUI() {
  const totalCount = bag.reduce((acc, item) => acc + item.qty, 0);
  document.getElementById("bagCount").textContent = totalCount;

  const bagItemsEl = document.getElementById("bagItems");
  if (bag.length === 0) {
    bagItemsEl.innerHTML = `<p style="color: var(--muted);">Tu pedido mayorista está vacío. Elegí prendas del catálogo.</p>`;
    document.getElementById("bagTotal").textContent = "$0";
    return;
  }

  let grandTotal = 0;
  bagItemsEl.innerHTML = bag.map((item, idx) => {
    const sub = calculateItemSubtotal(item);
    grandTotal += sub;
    return `
      <div class="bag-item">
        <div>
          <strong>${item.name}</strong>
          <div style="font-size: 10px; color: var(--muted);">Talle: ${item.size} · Cant: ${item.qty}</div>
          <div style="font-size: 11px; margin-top: 2px;">${formatARS(sub)}</div>
        </div>
        <button class="bag-remove" data-idx="${idx}">QUITAR</button>
      </div>
    `;
  }).join("");

  document.getElementById("bagTotal").textContent = `${formatARS(grandTotal)} ARS`;

  bagItemsEl.querySelectorAll(".bag-remove").forEach((btn) => {
    btn.addEventListener("click", () => {
      bag.splice(Number(btn.dataset.idx), 1);
      updateBagUI();
    });
  });
}

document.getElementById("sendWhatsappBtn").addEventListener("click", () => {
  if (bag.length === 0) return;
  let total = 0;
  const lines = bag.map((item) => {
    const sub = calculateItemSubtotal(item);
    total += sub;
    return `• ${item.qty}x ${item.name} (${item.size}) — ${formatARS(sub)}`;
  });

  const text = encodeURIComponent(
    `Hola DETEX! Quiero consultar stock y realizar este pedido mayorista:\n\n` +
    lines.join("\n") +
    `\n\nTotal estimado: ${formatARS(total)} ARS`
  );
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
});

// Formulario Banner Rojo -> WhatsApp
document.getElementById("dropForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("clientContact").value.trim();
  const text = encodeURIComponent(
    `Hola DETEX! Soy ${name} y quiero sumarme a la lista prioritaria mayorista para recibir los próximos ingresos.`
  );
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
});

// 7. SCROLL REVEAL CON BLUR + CONTADOR DEL TALLER
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

const counterEl = document.getElementById("atelierCounter");
let counted = false;
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !counted) {
      counted = true;
      let h = 0;
      const timer = setInterval(() => {
        h += 1;
        counterEl.textContent = `${String(h).padStart(2, "0")}:00`;
        if (h >= 14) clearInterval(timer);
      }, 75);
    }
  });
}, { threshold: 0.4 });
counterObserver.observe(counterEl);

// Inicializar todo
initHero3D();
initAtelierCanvas();
renderFilters();
renderProducts();
updateBagUI();
