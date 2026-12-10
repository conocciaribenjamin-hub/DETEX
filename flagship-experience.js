/* DETEX flagship layer: real promotions, search, fit guide, locations and social links. */
(() => {
  const mediaRoot = "https://detex.grindcapital.me/media/";
  const grid = document.getElementById("catalogGrid");
  const filters = document.getElementById("filterBar");
  const imageURL = (path) => `${mediaRoot}${String(path).split("/").pop()}`;
  const wa = "https://wa.me/5493517066838";
  const instagram = "https://www.instagram.com/detexmayorista_cba/";

  if (typeof CATALOG !== "undefined") {
    CATALOG.forEach((item) => { item.img = imageURL(item.img); });
    if (typeof renderCatalog === "function") renderCatalog();
  }

  // Search sits in the same control row as category filters and reapplies after rerenders.
  if (filters && grid && !document.getElementById("catalogSearch")) {
    const search = document.createElement("label");
    search.className = "catalog-search";
    search.innerHTML = '<span class="sr-only">Buscar prendas por nombre o modelo</span><input type="search" id="catalogSearch" placeholder="BUSCAR PRENDA O MODELO ↗" autocomplete="off">';
    filters.append(search);
    const applySearch = () => {
      const query = search.querySelector("input").value.trim().toLocaleLowerCase("es-AR");
      grid.querySelectorAll(".item-card").forEach((card) => {
        card.hidden = !card.textContent.toLocaleLowerCase("es-AR").includes(query);
      });
    };
    search.querySelector("input").addEventListener("input", applySearch, { passive: true });
    new MutationObserver(applySearch).observe(grid, { childList: true });
  }

  if (grid) {
    const addQuickView = () => grid.querySelectorAll(".item-card:not([data-quick-view])").forEach((card) => {
      const box = card.querySelector(".item-box");
      if (!box) return;
      const image = box.querySelector(".item-photo");
      if (image) image.src = imageURL(image.getAttribute("src"));
      const button = document.createElement("button");
      button.type = "button";
      button.className = "quick-view";
      button.textContent = "VISTA RÁPIDA +";
      button.setAttribute("aria-label", `Vista rápida: ${card.querySelector("h3")?.textContent || "producto"}`);
      box.append(button);
      card.dataset.quickView = "true";
    });
    grid.addEventListener("click", (event) => {
      const button = event.target.closest(".quick-view");
      if (!button) return;
      event.preventDefault();
      event.stopPropagation();
      const card = button.closest(".item-card");
      const item = CATALOG.find((product) => product.id === Number(card?.dataset.id));
      if (item && typeof openModal === "function") openModal(item);
    });
    addQuickView();
    new MutationObserver(addQuickView).observe(grid, { childList: true });
  }

  // Promotions and institutional content are rendered as semantic sections, without external assets.
  const store = document.getElementById("acto-tienda");
  if (store && !document.getElementById("detex-promos")) {
    const promos = document.createElement("section");
    promos.id = "detex-promos";
    promos.className = "detex-promos reveal-section";
    promos.setAttribute("aria-labelledby", "detex-promos-title");
    promos.innerHTML = `<div class="detex-section-top"><span class="chapter-kicker">DETEX · BENEFICIOS ACTIVOS</span><span class="detex-index">CÓRDOBA / ARGENTINA</span></div>
      <h2 id="detex-promos-title">Más prendas.<br><em>Mejor precio.</em></h2>
      <div class="promo-grid">
        <article class="promo-card promo-primary"><span class="promo-mark">01 / SIEMPRE</span><h3>Sin mínimo de compra</h3><p>Venta mayorista y minorista para toda la familia. Elegí la cantidad que necesitás.</p></article>
        <article class="promo-card"><span class="promo-mark">02 / EFECTIVO</span><h3>10% OFF</h3><p>Abonando en efectivo a partir de 3 prendas.</p></article>
        <article class="promo-card"><span class="promo-mark">03 / COMBOS</span><h3>Chomba Worren</h3><p class="promo-price">2 × $30.000 <small>ARS</small></p></article>
        <article class="promo-card"><span class="promo-mark">04 / COMBOS</span><h3>Remeras Hombre</h3><p class="promo-price">2 × $25.000 <small>ARS</small></p></article>
        <article class="promo-card"><span class="promo-mark">05 / COMBOS</span><h3>Remeras Dama</h3><p class="promo-price">2 × $16.000 <small>ARS</small></p></article>
        <article class="promo-card promo-shipping"><span class="promo-mark">06 / A TODO EL PAÍS</span><h3>Cuotas sin interés + envíos</h3><p>Consultá medios de pago, disponibilidad y costo de envío por WhatsApp.</p><a href="${wa}" target="_blank" rel="noopener noreferrer">CONSULTAR BENEFICIOS ↗</a></article>
      </div>`;
    store.parentNode.insertBefore(promos, store);
  }

  const info = document.getElementById("guia-info");
  if (info && !document.getElementById("detex-size-guide")) {
    const guide = document.createElement("section");
    guide.id = "detex-size-guide";
    guide.className = "size-guide reveal-section";
    guide.setAttribute("aria-labelledby", "size-guide-title");
    guide.innerHTML = `<div class="detex-section-top"><span class="chapter-kicker">FIT GUIDE · MEDIDAS EN CM</span><span class="detex-index">REFERENCIA DE CALCE</span></div>
      <div class="size-guide-heading"><div><h2 id="size-guide-title">Encontrá tu<br><em>medida ideal.</em></h2><p>Seleccioná un talle para recorrer los puntos de medición. Las medidas son orientativas: confirmá el calce y la disponibilidad de cada modelo con DETEX antes de comprar.</p></div>
      <div class="size-controls" role="group" aria-label="Seleccionar talle"><button class="size-select active" type="button" data-fit-size="S" aria-pressed="true">S</button><button class="size-select" type="button" data-fit-size="M" aria-pressed="false">M</button><button class="size-select" type="button" data-fit-size="L" aria-pressed="false">L</button><button class="size-select" type="button" data-fit-size="XL" aria-pressed="false">XL</button></div></div>
      <div class="fit-layout"><div class="fit-figure-wrap"><svg class="fit-figure" viewBox="0 0 300 560" role="img" aria-labelledby="fit-figure-title fit-figure-desc"><title id="fit-figure-title">Silueta técnica y puntos de medición</title><desc id="fit-figure-desc">Esquema de pecho, cintura, cadera y largo de prenda.</desc>
      <g class="figure-lines" fill="none" stroke="currentColor" stroke-width="2"><circle cx="150" cy="55" r="29"/><path d="M129 88 Q105 99 90 116 L57 155 79 174 104 144 108 250 94 322 82 474 112 474 133 330 150 280 167 330 188 474 218 474 206 322 192 250 196 144 221 174 243 155 210 116 Q195 99 171 88Z"/><path d="M108 144 Q150 160 192 144M108 211 Q150 225 192 211M104 250 Q150 267 196 250M108 144L108 250M192 144L192 250M150 91L150 474" stroke-dasharray="4 5"/></g>
      <g class="fit-markers" fill="none" stroke="#a63b32" stroke-width="2"><ellipse data-mark="chest" cx="150" cy="157" rx="48" ry="13"/><ellipse data-mark="waist" cx="150" cy="218" rx="43" ry="11"/><ellipse data-mark="hip" cx="150" cy="258" rx="49" ry="13"/><path data-mark="length" d="M255 146V466M248 146h14M248 466h14"/></g>
      <g class="fit-labels" fill="currentColor" font-family="monospace" font-size="9"><text x="8" y="160">PECHO</text><text x="8" y="221">CINTURA</text><text x="8" y="261">CADERA</text><text x="263" y="310" transform="rotate(90 263 310)">LARGO</text></g></svg><p class="fit-active-label" id="fitActiveLabel">TALLE S · CONTORNO</p></div>
      <div class="fit-table-wrap"><div class="fit-table-note"><span id="fitTableTitle">REFERENCIA · TALLE S</span><label for="fitGarmentType">TIPO DE PRENDA</label><select id="fitGarmentType"><option value="superior">Remera / chomba</option><option value="inferior">Pantalón</option></select></div><table class="size-table fit-table"><thead><tr><th>MEDIDA</th><th>CM</th><th>REFERENCIA</th></tr></thead><tbody><tr data-point="chest"><th scope="row">Pecho / contorno</th><td data-measure="chest">88</td><td>Contorno de cuerpo</td></tr><tr data-point="waist"><th scope="row">Cintura</th><td data-measure="waist">72</td><td>Contorno natural</td></tr><tr data-point="hip"><th scope="row">Cadera</th><td data-measure="hip">94</td><td>Contorno más amplio</td></tr><tr data-point="length"><th scope="row">Largo</th><td data-measure="length">64</td><td id="fitLengthLabel">Hombro a ruedo</td></tr></tbody></table><p class="fit-disclaimer">Valores de referencia orientativos, no constituyen una tabla oficial de producto. Las medidas cambian según moldería y modelo; consultar por WhatsApp.</p><a class="text-link" href="${wa}" target="_blank" rel="noopener noreferrer">CONFIRMAR MI TALLE ↗</a></div></div>`;
    info.append(guide);

    const sizeData = { S: [88, 72, 94, 64], M: [96, 80, 102, 66], L: [104, 88, 110, 68], XL: [112, 96, 118, 70] };
    let selectedSize = "S";
    let selectedType = "superior";
    const refreshFit = () => {
      const vals = sizeData[selectedSize];
      const adjusted = selectedType === "inferior" ? ["—", vals[1], vals[2], [98, 100, 102, 104][["S", "M", "L", "XL"].indexOf(selectedSize)]] : vals;
      ["chest", "waist", "hip", "length"].forEach((key, index) => {
        const cell = guide.querySelector(`[data-measure="${key}"]`);
        cell.textContent = adjusted[index];
        cell.closest("tr").classList.toggle("is-current", key !== "chest" || selectedType === "superior");
      });
      guide.querySelector("#fitTableTitle").textContent = `REFERENCIA · TALLE ${selectedSize}`;
      guide.querySelector("#fitActiveLabel").textContent = `TALLE ${selectedSize} · ${selectedType === "superior" ? "CONTORNO" : "CALCE INFERIOR"}`;
      guide.querySelector("#fitLengthLabel").textContent = selectedType === "superior" ? "Hombro a ruedo" : "Cintura a ruedo";
      guide.querySelectorAll(".fit-select-active").forEach((node) => node.classList.remove("fit-select-active"));
      const activeMark = guide.querySelector(`[data-mark="${selectedType === "superior" ? "chest" : "hip"}"]`);
      activeMark?.classList.add("fit-select-active");
      guide.querySelector(`[data-mark="length"]`)?.classList.add("fit-select-active");
    };
    guide.querySelectorAll("[data-fit-size]").forEach((button) => button.addEventListener("click", () => {
      selectedSize = button.dataset.fitSize;
      guide.querySelectorAll("[data-fit-size]").forEach((item) => { const active = item === button; item.classList.toggle("active", active); item.setAttribute("aria-pressed", String(active)); });
      refreshFit();
    }));
    guide.querySelector("#fitGarmentType").addEventListener("change", (event) => { selectedType = event.target.value; refreshFit(); });
    refreshFit();
  }

  const footer = document.getElementById("footer");
  if (footer && !document.getElementById("detex-about")) {
    const about = document.createElement("section");
    about.id = "detex-about";
    about.className = "detex-about reveal-section";
    about.setAttribute("aria-labelledby", "detex-about-title");
    about.innerHTML = `<div class="detex-about-copy"><span class="chapter-kicker">DETEX · CÓRDOBA CAPITAL</span><h2 id="detex-about-title">Del taller<br>al <em>mundo.</em></h2><p>Somos DETEX, referente en indumentaria mayorista y minorista de calidad para toda la familia en Córdoba. Directo de taller a tu local o placard, sin mínimo de compra y con despachos a todo el país.</p><a class="social-link" href="${instagram}" target="_blank" rel="noopener noreferrer"><span>INSTAGRAM OFICIAL</span><strong>@detexmayorista_cba ↗</strong></a><a class="social-link" href="${instagram}reels/" target="_blank" rel="noopener noreferrer"><span>INGRESOS EN VIVO</span><strong>VER REELS ↗</strong></a><a class="social-link" href="${wa}" target="_blank" rel="noopener noreferrer"><span>ATENCIÓN DIRECTA</span><strong>+54 9 351 706-6838 ↗</strong></a></div>
      <div class="branch-directory"><div class="detex-section-top"><span class="chapter-kicker">VISITANOS</span><span class="detex-index">4 SUCURSALES · CENTRO</span></div><h3>Sucursales en Córdoba</h3><div class="branch-list">${[
        ["01", "Buenos Aires 114"], ["02", "Ituzaingó 157"], ["03", "San Martín 126"], ["04", "Av. Colón 75"]
      ].map(([num, address]) => `<article class="branch-card"><span>${num}</span><div><h4>${address}</h4><p>Centro · Córdoba Capital</p></div><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${address}, Centro, Córdoba Capital, Argentina`)}" target="_blank" rel="noopener noreferrer" aria-label="Cómo llegar a ${address}">MAPA ↗</a><a href="${wa}?text=${encodeURIComponent(`Hola DETEX, quisiera consultar por la sucursal de ${address}.`)}" target="_blank" rel="noopener noreferrer" aria-label="Consultar por WhatsApp sobre ${address}">WHATSAPP ↗</a></article>`).join("")}</div></div>`;
    footer.parentNode.insertBefore(about, footer);
  }

  document.querySelectorAll('a[href*="catalogo.html"]').forEach((link) => link.remove());
  const newsletter = document.getElementById("footerNewsletter");
  newsletter?.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("footerName")?.value.trim();
    if (!name) return;
    const message = encodeURIComponent(`Hola DETEX! Soy ${name} y quiero recibir novedades mayoristas.`);
    window.open(`${wa}?text=${message}`, "_blank", "noopener,noreferrer");
  });

  // Reveal sections only when they enter the viewport; native scrolling is untouched.
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }), { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    document.querySelectorAll(".reveal-section, .store-top, .lookbook-card, .feature-drop-copy, .atelier-card").forEach((element) => {
      element.classList.add("will-reveal");
      revealObserver.observe(element);
    });
  }

  const revealHero = () => document.body.classList.add("site-ready");
  if (document.readyState === "complete") window.setTimeout(revealHero, 80);
  else window.addEventListener("load", () => window.setTimeout(revealHero, 80), { once: true });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      document.getElementById("bagPanel")?.classList.remove("open");
      document.getElementById("scrim")?.classList.remove("open");
    }
  });
})();
