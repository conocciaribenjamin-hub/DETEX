/* DETEX flagship layer: bridges the printable archive into the main storefront. */
(() => {
  const mediaRoot = "https://detex.grindcapital.me/media/";
  const grid = document.getElementById("catalogGrid");
  const filters = document.getElementById("filterBar");

  // catalogo.html is the source of truth for hosted product photography; app.js owns
  // the product data, category filters, technical modal and WhatsApp order bag.
  if (typeof CATALOG !== "undefined") {
    CATALOG.forEach((item) => {
      item.img = `${mediaRoot}${item.img.split("/").pop()}`;
    });
    if (typeof renderCatalog === "function") renderCatalog();
  }

  if (filters && grid) {
    const search = document.createElement("label");
    search.className = "catalog-search";
    search.innerHTML = '<span class="sr-only">Buscar prendas</span><input type="search" id="catalogSearch" placeholder="BUSCAR MODELO ↗" autocomplete="off">';
    filters.insertAdjacentElement("beforebegin", search);

    search.querySelector("input").addEventListener("input", (event) => {
      const query = event.currentTarget.value.trim().toLocaleLowerCase("es-AR");
      grid.querySelectorAll(".item-card").forEach((card) => {
        card.hidden = !card.textContent.toLocaleLowerCase("es-AR").includes(query);
      });
    }, { passive: true });

    grid.addEventListener("click", (event) => {
      const quickView = event.target.closest(".quick-view");
      if (!quickView) return;
      event.preventDefault();
      event.stopPropagation();
      const card = quickView.closest(".item-card");
      const item = CATALOG.find((product) => product.id === Number(card?.dataset.id));
      if (item && typeof openModal === "function") openModal(item);
    });

    // Cards are rendered by app.js; inject an accessible quick-view affordance after each render.
    const addQuickView = () => grid.querySelectorAll(".item-card:not([data-quick-view])").forEach((card) => {
      const box = card.querySelector(".item-box");
      if (!box) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "quick-view";
      button.textContent = "VISTA RÁPIDA +";
      button.setAttribute("aria-label", `Vista rápida: ${card.querySelector("h3")?.textContent || "producto"}`);
      box.append(button);
      card.dataset.quickView = "true";
    });
    addQuickView();
    new MutationObserver(addQuickView).observe(grid, { childList: true });
  }

  const reveal = () => document.body.classList.add("site-ready");
  if (document.readyState === "complete") window.setTimeout(reveal, 80);
  else window.addEventListener("load", () => window.setTimeout(reveal, 80), { once: true });

  // Close the menu-like bag with Escape; native dialog retains its own keyboard behavior.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      document.getElementById("bagPanel")?.classList.remove("open");
      document.getElementById("scrim")?.classList.remove("open");
    }
  });
})();
