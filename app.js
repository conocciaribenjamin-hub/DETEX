const CATALOG = [
  { id: 1, code: "DTX-H01", name: "Remera Worren", category: "Hombre", price: 10200, img: "img/remera-worren.webp", base: "Algodón peinado 24/1", corte: "Regular limpio" },
  { id: 2, code: "DTX-H02", name: "Chomba Worren", category: "Hombre", price: 15900, promo: "Promo: 2 por $30.000", img: "img/chomba-worren.webp", base: "Piqué de algodón", corte: "Clásico cuello tejido" },
  { id: 3, code: "DTX-H03", name: "Jogger Cargo", category: "Hombre", price: 27900, img: "img/jogger-cargo.webp", base: "Gabardina / Rústico", corte: "Cargo con puño" },
  { id: 4, code: "DTX-H04", name: "Jean Clásico", category: "Hombre", price: 23000, img: "img/jean-clasico.webp", base: "Denim 12 oz", corte: "Recto tradicional" },
  { id: 5, code: "DTX-H05", name: "Babucha Algodón Rústica", category: "Hombre", price: 18500, img: "img/babucha-rustica.webp", base: "Algodón rústico", corte: "Relaxed fit" },
  { id: 6, code: "DTX-H06", name: "Remera Talle Especial", category: "Hombre", price: 13600, img: "img/remera-talle-especial.webp", base: "Jersey algodón 24/1", corte: "Amplitud especial" },
  { id: 7, code: "DTX-H07", name: "Bermuda Baggy", category: "Hombre", price: 13600, img: "img/bermuda-baggy.webp", base: "Denim / Gabardina", corte: "Baggy ancho" },
  { id: 8, code: "DTX-D01", name: "Jean Wide Leg", category: "Dama", price: 23800, img: "img/wide-leg.webp", base: "Denim rígido lavado", corte: "Pierna ancha tiro alto" },
  { id: 9, code: "DTX-D02", name: "Blazer", category: "Dama", price: 17900, img: "img/blazer.webp", base: "Sastrero liviano", corte: "Estructurado moderno" },
  { id: 10, code: "DTX-D03", name: "Palazo Lino Dama", category: "Dama", price: 13300, img: "img/palazo-lino.webp", base: "Mezcla lino fresco", corte: "Caída fluida amplia" },
  { id: 11, code: "DTX-D04", name: "Jean Wide Leg Talle Especial", category: "Dama", price: 28800, img: "img/wide-leg-especial.webp", base: "Denim premium", corte: "Curvatura especial" },
  { id: 12, code: "DTX-D05", name: "Jean Dama Importado Elastizado", category: "Dama", price: 26700, img: "img/jean-importado.webp", base: "Denim elastizado", corte: "Calce anatómico" },
  { id: 13, code: "DTX-D06", name: "Calza Lycra", category: "Dama", price: 7700, img: "img/calza-lycra.webp", base: "Lycra compresión", corte: "Tiro alto" },
  { id: 14, code: "DTX-D07", name: "Top Bretel Fino", category: "Dama", price: 6300, img: "img/top-breteles.webp", base: "Algodón con lycra", corte: "Minimalista al cuerpo" },
  { id: 15, code: "DTX-N01", name: "Jean Baggy Niño", category: "Niños", price: 21200, img: "img/baggy-nino.webp", base: "Denim resistente", corte: "Baggy juvenil" },
  { id: 16, code: "DTX-N02", name: "Jogger Cargo Jeans", category: "Niños", price: 21200, img: "img/jogger-cargo-jeans.webp", base: "Denim lavado", corte: "Cargo bolsillos laterales" },
  { id: 17, code: "DTX-N03", name: "Cortechino", category: "Niños", price: 18000, img: "img/cortechino.webp", base: "Gabardina suave", corte: "Chino semi-ajustado" },
  { id: 18, code: "DTX-N04", name: "Remera Over", category: "Niños", price: 5800, img: "img/remera-over.webp", base: "Algodón suave", corte: "Oversize cómodo" },
  { id: 19, code: "DTX-N05", name: "Conjunto de Lycra Niña", category: "Niños", price: 9400, img: "img/conjunto-lycra-nina.webp", base: "Lycra flexible", corte: "2 piezas coordinadas" },
  { id: 20, code: "DTX-N06", name: "Palazo Morley Niña", category: "Niños", price: 8900, img: "img/palazo-morley-nina.webp", base: "Morley acanalado", corte: "Pierna ancha liviana" },
  { id: 21, code: "DTX-A01", name: "Gorra New York Yankees", category: "Accesorios", price: 9000, img: "img/gorra-ny.webp", base: "Gabardina estructurada", corte: "Visera curva regulable" }
];

const WHATSAPP = "5493517066838";
const CATEGORIES = ["Todo", "Hombre", "Dama", "Niños", "Accesorios"];

let activeCat = "Todo";
let bag = [];
let activeItem = null;
let activeSize = "S";
let activeQty = 1;

const money = (n) => "$" + n.toLocaleString("es-AR");

// 1. Preloader suave
window.addEventListener("load", () => {
  const fill = document.getElementById("preloaderFill");
  if (fill) fill.style.transform = "scaleX(1)";
  setTimeout(() => {
    document.getElementById("preloader").classList.add("done");
  }, 550);
});

// 2. Lenis Smooth Scroll + GSAP ScrollTrigger
if (typeof Lenis !== "undefined" && typeof gsap !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

// 3. Escena 3D de Estudio con Textura Procedural de Alta Definición + Scrollytelling
function createFabricTexture(mainHex, gridHex, labelText) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext("2d");

  ctx.fillStyle = mainHex;
  ctx.fillRect(0, 0, 1024, 1024);

  // Trama sutil de tejido textil (sarga / algodón pesado)
  ctx.strokeStyle = gridHex;
  ctx.lineWidth = 1;
  for (let i = 0; i < 1024; i += 6) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 1024);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(1024, i);
    ctx.stroke();
  }

  // Etiqueta bordada editorial en la textura
  ctx.fillStyle = "#ff3b1f";
  ctx.fillRect(420, 290, 184, 46);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 22px monospace";
  ctx.textAlign = "center";
  ctx.fillText(labelText, 512, 320);

  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 8;
  return tex;
}

function initScrollytelling3D() {
  const canvas = document.getElementById("webglCanvas");
  if (!canvas || typeof THREE === "undefined") return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 7.6);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  // Iluminación Cinematográfica de 3 Puntos
  scene.add(new THREE.AmbientLight(0xffffff, 0.65));

  const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.35);
  keyLight.position.set(4, 5, 5);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xdce6f2, 0.55);
  fillLight.position.set(-5, 1, 3);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0xff3b1f, 0.45);
  rimLight.position.set(0, -3, -4);
  scene.add(rimLight);

  // Escultura Textil 3D (TorusKnot / Pliegue orgánico de alta resolución, elegante y limpio)
  const sculptureGroup = new THREE.Group();
  scene.add(sculptureGroup);

  const presets = [
    { name: "JOGGER CARGO", price: "$27.900 ARS", tex: createFabricTexture("#171717", "rgba(255,255,255,0.04)", "DETEX · 01") },
    { name: "JEAN WIDE LEG", price: "$23.800 ARS", tex: createFabricTexture("#233345", "rgba(255,255,255,0.06)", "DETEX · 02") },
    { name: "PALAZO LINO", price: "$13.300 ARS", tex: createFabricTexture("#ded9ce", "rgba(0,0,0,0.05)", "DETEX · 03") }
  ];

  const geo = new THREE.TorusKnotGeometry(1.12, 0.34, 220, 36, 2, 3);
  const mat = new THREE.MeshStandardMaterial({
    map: presets[0].tex,
    roughness: 0.52,
    metalness: 0.08
  });

  const sculptureMesh = new THREE.Mesh(geo, mat);
  sculptureGroup.add(sculptureMesh);

  // Sombra elíptica flotante debajo
  const shadowGeo = new THREE.CircleGeometry(1.4, 48);
  const shadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.09 });
  const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
  shadowMesh.rotation.x = -Math.PI / 2;
  shadowMesh.position.y = -1.95;
  shadowMesh.scale.set(1.25, 0.5, 1);
  scene.add(shadowMesh);

  // Coreografía GSAP ScrollTrigger sincronizada con el scroll
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#acto-hero",
        start: "top top",
        endTrigger: "#acto-tienda",
        end: "top center",
        scrub: 1.2
      }
    });

    tl.to(sculptureGroup.position, { x: 1.65, y: 0.1, z: 0.6 }, 0)
      .to(sculptureGroup.rotation, { y: Math.PI * 1.35, x: 0.45 }, 0)
      .to(shadowMesh.position, { x: 1.65 }, 0)
      .to(sculptureGroup.position, { x: 0, y: -2.4, z: -1.5 }, 0.65)
      .to(mat, { opacity: 0.15, transparent: true }, 0.75);
  }

  // Interacción con el cursor
  let mouseX = 0;
  let mouseY = 0;
  window.addEventListener("pointermove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 0.65;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 0.45;
  });

  // Switcher de materiales en Hero
  document.querySelectorAll(".pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const p = presets[Number(btn.dataset.preset)];
      mat.map = p.tex;
      mat.needsUpdate = true;
      document.getElementById("hudGarmentName").textContent = p.name;
      document.getElementById("hudGarmentPrice").textContent = p.price;
      if (typeof gsap !== "undefined") {
        gsap.to(sculptureMesh.rotation, { y: sculptureMesh.rotation.y + Math.PI, duration: 0.9, ease: "power3.out" });
      }
    });
  });

  const clock = new THREE.Clock();
  function renderLoop() {
    requestAnimationFrame(renderLoop);
    const t = clock.getElapsedTime();

    sculptureMesh.position.y = Math.sin(t * 1.4) * 0.08;
    sculptureMesh.rotation.z = t * 0.12;
    sculptureMesh.rotation.x += (mouseY - sculptureMesh.rotation.x) * 0.05;
    sculptureMesh.rotation.y += 0.003 + mouseX * 0.02;

    renderer.render(scene, camera);
  }
  renderLoop();

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// 4. Grilla Editorial & Filtros
function renderFilters() {
  const bar = document.getElementById("filterBar");
  bar.innerHTML = CATEGORIES.map((c) => `
    <button type="button" class="f-btn ${c === activeCat ? "active" : ""}" data-cat="${c}">${c}</button>
  `).join("");

  bar.querySelectorAll(".f-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.cat;
      renderFilters();
      renderCatalog();
    });
  });
}

function renderCatalog() {
  const grid = document.getElementById("catalogGrid");
  const list = activeCat === "Todo" ? CATALOG : CATALOG.filter((i) => i.category === activeCat);

  grid.innerHTML = list.map((item, idx) => `
    <article class="item-card" data-id="${item.id}">
      <div class="item-tilt">
        <div class="item-box">
          <span class="item-num">${String(idx + 1).padStart(2, "0")}</span>
          ${item.promo ? `<span class="item-tag">PROMO</span>` : ""}
          <img
            class="item-photo"
            src="${item.img}"
            alt="${item.name}"
            loading="lazy"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
          />
          <div class="editorial-placeholder" style="display:none;">
            <div class="ep-top">
              <span>${item.code}</span>
              <span>${item.category}</span>
            </div>
            <div class="ep-title">${item.name}</div>
            <div class="ep-bot">
              <span>${item.base}</span>
              <span>VER FICHA →</span>
            </div>
          </div>
        </div>
        <div class="item-row">
          <h3>${item.name}</h3>
          <span>${money(item.price)}</span>
        </div>
        <div class="item-sub">${item.category}${item.promo ? " · " + item.promo : ""}</div>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".item-card").forEach((card) => {
    const tilt = card.querySelector(".item-tilt");
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.transform = `rotateX(${-y * 10}deg) rotateY(${x * 12}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      tilt.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0)";
    });
    card.addEventListener("click", () => {
      const found = CATALOG.find((x) => x.id === Number(card.dataset.id));
      openModal(found);
    });
  });
}

// 5. Modal Ficha Técnica
const modal = document.getElementById("archiveModal");

function openModal(item) {
  activeItem = item;
  activeSize = "S";
  activeQty = 1;

  document.getElementById("mCode").textContent = `${item.code} · ${item.category.toUpperCase()}`;
  document.getElementById("mTitle").textContent = item.name;
  document.getElementById("mPrice").textContent = `${money(item.price)} ARS`;
  document.getElementById("mPromo").textContent = item.promo || "";
  document.getElementById("mQty").textContent = "1";

  const stage = document.getElementById("modalStageBox");
  stage.classList.remove("flipped");
  stage.innerHTML = `
    <img src="${item.img}" alt="${item.name}"
      onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
    <div class="editorial-placeholder" style="display:none; width:100%; height:100%;">
      <div class="ep-top"><span>${item.code}</span><span>${item.category}</span></div>
      <div class="ep-title">${item.name}</div>
      <div class="ep-bot"><span>${item.base}</span><span>DETEX</span></div>
    </div>
  `;

  document.getElementById("mSpecs").innerHTML = `
    <div class="d-row"><dt>BASE TEXTIL</dt><dd>${item.base}</dd></div>
    <div class="d-row"><dt>MOLDERÍA</dt><dd>${item.corte}</dd></div>
    <div class="d-row"><dt>VENTA</dt><dd>Mayorista Directa</dd></div>
    <div class="d-row"><dt>DESPACHO</dt><dd>24 / 48 hs a todo el país</dd></div>
  `;

  document.querySelectorAll(".s-chip").forEach((c) => c.classList.toggle("active", c.dataset.size === "S"));
  modal.showModal();
}

document.querySelectorAll(".m-tab").forEach((t) => {
  t.addEventListener("click", () => {
    document.querySelectorAll(".m-tab").forEach((x) => x.classList.remove("active"));
    t.classList.add("active");
    document.getElementById("modalStageBox").classList.toggle("flipped", t.dataset.side === "back");
  });
});

document.querySelectorAll(".s-chip").forEach((c) => {
  c.addEventListener("click", () => {
    document.querySelectorAll(".s-chip").forEach((x) => x.classList.remove("active"));
    c.classList.add("active");
    activeSize = c.dataset.size;
  });
});

document.getElementById("mMinus").addEventListener("click", () => {
  if (activeQty > 1) {
    activeQty--;
    document.getElementById("mQty").textContent = activeQty;
  }
});

document.getElementById("mPlus").addEventListener("click", () => {
  activeQty++;
  document.getElementById("mQty").textContent = activeQty;
});

document.getElementById("closeModalBtn").addEventListener("click", () => modal.close());

document.getElementById("mAddBtn").addEventListener("click", () => {
  if (!activeItem) return;
  const ex = bag.find((b) => b.id === activeItem.id && b.size === activeSize);
  if (ex) ex.qty += activeQty;
  else bag.push({ ...activeItem, size: activeSize, qty: activeQty });
  renderBag();
  modal.close();
  setBagOpen(true);
});

// 6. Bolsa de Pedido + WhatsApp
const bagPanel = document.getElementById("bagPanel");
const scrim = document.getElementById("scrim");

function setBagOpen(open) {
  bagPanel.classList.toggle("open", open);
  scrim.classList.toggle("open", open);
}

document.getElementById("openBagBtn").addEventListener("click", () => setBagOpen(true));
document.getElementById("closeBagBtn").addEventListener("click", () => setBagOpen(false));
scrim.addEventListener("click", () => setBagOpen(false));

function subtotal(entry) {
  if (entry.id === 2 && entry.qty >= 2) {
    return Math.floor(entry.qty / 2) * 30000 + (entry.qty % 2) * entry.price;
  }
  return entry.qty * entry.price;
}

function renderBag() {
  document.getElementById("bagCount").textContent = bag.reduce((s, e) => s + e.qty, 0);
  const list = document.getElementById("bagList");

  if (!bag.length) {
    list.innerHTML = `<p style="color: var(--muted);">Tu bolsa mayorista está vacía.</p>`;
    document.getElementById("bagTotal").textContent = "$0 ARS";
    return;
  }

  let total = 0;
  list.innerHTML = bag.map((e, i) => {
    const sub = subtotal(e);
    total += sub;
    return `
      <div class="bag-entry">
        <div>
          <strong>${e.name}</strong>
          <div style="font-size:10px; color:var(--muted);">Talle: ${e.size} · Cant: ${e.qty}</div>
          <div style="font-size:11px; margin-top:2px;">${money(sub)}</div>
        </div>
        <button type="button" class="bag-del" data-i="${i}">QUITAR</button>
      </div>
    `;
  }).join("");

  document.getElementById("bagTotal").textContent = `${money(total)} ARS`;
  list.querySelectorAll(".bag-del").forEach((btn) => {
    btn.addEventListener("click", () => {
      bag.splice(Number(btn.dataset.i), 1);
      renderBag();
    });
  });
}

document.getElementById("waCheckoutBtn").addEventListener("click", () => {
  if (!bag.length) return;
  let total = 0;
  const rows = bag.map((e) => {
    const sub = subtotal(e);
    total += sub;
    return `• ${e.qty}x ${e.name} (${e.size}) — ${money(sub)}`;
  });
  const msg = encodeURIComponent(
    `Hola DETEX! Quiero confirmar stock de este pedido mayorista:\n\n${rows.join("\n")}\n\nTotal estimado: ${money(total)} ARS`
  );
  window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, "_blank");
});

document.getElementById("dropForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("merchantName").value.trim();
  const msg = encodeURIComponent(`Hola DETEX! Soy ${name} y quiero recibir la lista mayorista de nuevos ingresos.`);
  window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, "_blank");
});

// 7. Contador animado en Taller
const timerEl = document.getElementById("atelierTimer");
let timerDone = false;
const timerObs = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !timerDone) {
      timerDone = true;
      let n = 0;
      const iv = setInterval(() => {
        n++;
        timerEl.textContent = `${String(n).padStart(2, "0")}:00`;
        if (n >= 14) clearInterval(iv);
      }, 70);
    }
  });
}, { threshold: 0.4 });
if (timerEl) timerObs.observe(timerEl);

// Boot
initScrollytelling3D();
renderFilters();
renderCatalog();
renderBag();
