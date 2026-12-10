/* DETEX flagship layer: enforce hosted image URLs, quick view and newsletter. */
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

  // Archive is intentionally no longer linked from the flagship storefront.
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
