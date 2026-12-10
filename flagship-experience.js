/* DETEX flagship base restored, retaining the original catalog, lookbook, textile lab and bag. */
(() => {
  const mediaRoot = "https://detex.grindcapital.me/media/";
  const grid = document.getElementById("catalogGrid");
  const filters = document.getElementById("filterBar");
  const imageURL = (path) => `${mediaRoot}${String(path).split("/").pop()}`;

  if (typeof CATALOG !== "undefined") {
    CATALOG.forEach((item) => { item.img = imageURL(item.img); });
    if (typeof renderCatalog === "function") renderCatalog();
  }
  if (filters && grid) {
    const search = document.createElement("label");
    search.className = "catalog-search";
    search.innerHTML = '<span class="sr-only">Buscar prendas</span><input type="search" id="catalogSearch" placeholder="BUSCAR MODELO ↗" autocomplete="off">';
    filters.insertAdjacentElement("beforebegin", search);
    const applySearch = () => {
      const query = search.querySelector("input").value.trim().toLocaleLowerCase("es-AR");
      grid.querySelectorAll(".item-card").forEach((card) => { card.hidden = !card.textContent.toLocaleLowerCase("es-AR").includes(query); });
    };
    search.querySelector("input").addEventListener("input", applySearch, { passive: true });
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
    new MutationObserver(() => { addQuickView(); applySearch(); }).observe(grid, { childList: true });
  }

  // Add a small, isolated 3D fit viewer inside the existing size information section.
  const info = document.getElementById("guia-info");
  if (info && !document.getElementById("fit3DPanel")) {
    const panel = document.createElement("section");
    panel.id = "fit3DPanel";
    panel.className = "fit3d-panel";
    panel.setAttribute("aria-labelledby", "fit3DTitle");
    panel.innerHTML = `<div class="fit3d-intro"><span class="chapter-kicker">GUÍA VISUAL · MANIQUÍ 3D</span><h3 id="fit3DTitle">Tu calce, en perspectiva.</h3><p>Arrastrá para girar el maniquí. Elegí un talle para actualizar los aros y la tabla. Medidas orientativas: verificar con DETEX el modelo elegido antes de comprar.</p><div class="fit3d-sizes" role="group" aria-label="Seleccionar talle"><button type="button" class="fit3d-size is-active" data-fit-size="S" aria-pressed="true">S</button><button type="button" class="fit3d-size" data-fit-size="M" aria-pressed="false">M</button><button type="button" class="fit3d-size" data-fit-size="L" aria-pressed="false">L</button><button type="button" class="fit3d-size" data-fit-size="XL" aria-pressed="false">XL</button></div><span class="fit3d-live" id="fit3dLive" aria-live="polite">TALLE S · CONTORNOS EN CM</span></div><div class="fit3d-viewer"><canvas id="fit3DCanvas" aria-label="Maniquí masculino 3D interactivo con guías de medidas"></canvas><span class="fit3d-hint">ARRASTRÁ PARA ROTAR · 360°</span></div><div class="fit3d-measures"><table><thead><tr><th>MEDIDA</th><th>CM</th></tr></thead><tbody><tr><th scope="row">Pecho / contorno</th><td data-fit-measure="chest">88</td></tr><tr><th scope="row">Cintura</th><td data-fit-measure="waist">72</td></tr><tr><th scope="row">Cadera</th><td data-fit-measure="hip">94</td></tr><tr><th scope="row">Largo total</th><td data-fit-measure="length">100</td></tr></tbody></table><small>Tabla de referencia para orientación; no reemplaza la ficha de medidas específica de cada prenda.</small></div>`;
    info.append(panel);

    const sizes = { S: [88, 72, 94, 100], M: [96, 80, 102, 102], L: [104, 88, 110, 104], XL: [112, 96, 118, 106] };
    const sizeButtons = panel.querySelectorAll("[data-fit-size]");
    let selectedSize = "S";
    const updateSize = (size) => {
      selectedSize = size;
      sizeButtons.forEach((button) => {
        const active = button.dataset.fitSize === size;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      ["chest", "waist", "hip", "length"].forEach((key, index) => {
        panel.querySelector(`[data-fit-measure="${key}"]`).textContent = sizes[size][index];
      });
      const scale = { S: 0.94, M: 1, L: 1.07, XL: 1.14 }[size];
      panel.dispatchEvent(new CustomEvent("fit-size-change", { detail: { size, scale } }));
      panel.querySelector("#fit3dLive").textContent = `TALLE ${size} · CONTORNOS EN CM`;
    };
    sizeButtons.forEach((button) => button.addEventListener("click", () => updateSize(button.dataset.fitSize)));

    const canvas = panel.querySelector("#fit3DCanvas");
    if (typeof THREE !== "undefined" && canvas) {
      try {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 40);
        camera.position.set(0, 0.15, 6.7);
        scene.add(new THREE.HemisphereLight(0xffffff, 0xb9b5b0, 2));
        const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 5, 6); scene.add(key);
        const rim = new THREE.DirectionalLight(0xc9d8ed, 1.2); rim.position.set(-4, 2, -3); scene.add(rim);
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setClearColor(0xffffff, 0);
        const mannequin = new THREE.Group(); scene.add(mannequin);
        const matte = new THREE.MeshStandardMaterial({ color: 0xcac7c0, roughness: 0.9, metalness: 0.02 });
        const addShape = (geometry, x, y, z, sx = 1, sy = 1, sz = 1) => {
          const mesh = new THREE.Mesh(geometry, matte);
          mesh.position.set(x, y, z); mesh.scale.set(sx, sy, sz); mannequin.add(mesh); return mesh;
        };
        addShape(new THREE.SphereGeometry(0.25, 20, 16), 0, 1.68, 0, 0.84, 1.08, 0.84);
        addShape(new THREE.CylinderGeometry(0.13, 0.15, 0.26, 18), 0, 1.36, 0, 0.8, 1, 0.8);
        addShape(new THREE.CylinderGeometry(0.42, 0.29, 0.79, 24, 8), 0, 0.86, 0, 1, 1, 0.57);
        addShape(new THREE.SphereGeometry(0.38, 24, 16), 0, 0.37, 0, 1.08, 0.52, 0.58);
        [-1, 1].forEach((side) => {
          const shoulder = addShape(new THREE.SphereGeometry(0.2, 16, 12), side * 0.48, 1.13, 0, 1, 1.12, 0.78);
          shoulder.rotation.z = side * -0.24;
          addShape(new THREE.CylinderGeometry(0.105, 0.075, 0.81, 14), side * 0.58, 0.58, 0, 1, 1, 1);
          addShape(new THREE.CylinderGeometry(0.19, 0.125, 1.06, 18, 8), side * 0.205, -0.52, 0, 1, 1, 0.88);
          addShape(new THREE.SphereGeometry(0.15, 16, 12), side * 0.205, -1.12, 0.015, 0.9, 0.65, 1.25);
        });
        const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xa63b32, transparent: true, opacity: 0.84 });
        const rings = [
          new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.012, 8, 48), ringMaterial),
          new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.012, 8, 48), ringMaterial),
          new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.012, 8, 48), ringMaterial)
        ];
        rings[0].position.set(0, 1.03, 0); rings[0].scale.z = 0.58;
        rings[1].position.set(0, 0.46, 0); rings[1].scale.z = 0.58;
        rings[2].position.set(0, -0.48, 0); rings[2].rotation.x = Math.PI / 2;
        rings.forEach((ring) => { mannequin.add(ring); });
        let widthScale = 1;
        panel.addEventListener("fit-size-change", (event) => { widthScale = event.detail.scale; });
        let dragging = false, previousX = 0, rotation = 0;
        canvas.addEventListener("pointerdown", (event) => { dragging = true; previousX = event.clientX; canvas.setPointerCapture?.(event.pointerId); });
        canvas.addEventListener("pointerup", () => { dragging = false; });
        canvas.addEventListener("pointercancel", () => { dragging = false; });
        canvas.addEventListener("pointermove", (event) => {
          if (!dragging) return;
          rotation += (event.clientX - previousX) * 0.012; previousX = event.clientX;
        }, { passive: true });
        const resize = () => {
          const rect = canvas.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          renderer.setSize(Math.round(rect.width), Math.round(rect.height), false);
          camera.aspect = rect.width / rect.height; camera.updateProjectionMatrix();
        };
        const resizeObserver = new ResizeObserver(resize); resizeObserver.observe(canvas); resize();
        let frame = 0, visible = false;
        const draw = (time) => {
          frame = 0;
          if (!visible || document.hidden) return;
          mannequin.rotation.y = rotation + (dragging ? 0 : time * 0.00016);
          mannequin.scale.x += (widthScale - mannequin.scale.x) * 0.09;
          mannequin.scale.z += (widthScale - mannequin.scale.z) * 0.09;
          renderer.render(scene, camera);
          frame = requestAnimationFrame(draw);
        };
        const visibility = new IntersectionObserver((entries) => {
          visible = entries.some((entry) => entry.isIntersecting);
          if (visible && !frame && !document.hidden) frame = requestAnimationFrame(draw);
          if (!visible && frame) { cancelAnimationFrame(frame); frame = 0; }
        }, { threshold: 0.05 });
        visibility.observe(panel);
        document.addEventListener("visibilitychange", () => {
          if (document.hidden && frame) { cancelAnimationFrame(frame); frame = 0; }
          else if (visible && !frame) frame = requestAnimationFrame(draw);
        });
        panel.addEventListener("fit-size-change", (event) => {
          const scale = event.detail.scale;
          rings[0].scale.set(scale, scale * 0.58, 1);
          rings[1].scale.set(scale, scale * 0.58, 1);
          rings[2].scale.set(scale, scale, 1);
        });
      } catch (error) {
        canvas.hidden = true;
        const fallback = document.createElement("p");
        fallback.className = "fit3d-fallback";
        fallback.textContent = "El visor 3D no está disponible en este dispositivo. Consultá las medidas con DETEX por WhatsApp.";
        canvas.parentElement.append(fallback);
        console.warn("DETEX: no se pudo iniciar el visor de talles 3D.", error);
      }
    }
  }

  document.querySelectorAll('a[href*="catalogo.html"]').forEach((link) => link.remove());
  const newsletter = document.getElementById("footerNewsletter");
  newsletter?.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("footerName")?.value.trim();
    if (!name) return;
    const message = encodeURIComponent(`Hola DETEX! Soy ${name} y quiero recibir novedades mayoristas.`);
    window.open(`https://wa.me/5493517066838?text=${message}`, "_blank", "noopener");
  });
  const reveal = () => document.body.classList.add("site-ready");
  if (document.readyState === "complete") window.setTimeout(reveal, 80);
  else window.addEventListener("load", () => window.setTimeout(reveal, 80), { once: true });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      document.getElementById("bagPanel")?.classList.remove("open");
      document.getElementById("scrim")?.classList.remove("open");
    }
  });
})();
