(() => {
  const datosEl = document.getElementById("datos");
  const DATOS = datosEl ? JSON.parse(datosEl.textContent) : { wa: "5493517066838", prods: [], faq: [] };
  const PRODS = DATOS.prods || [];
  const pesos = (n) => "$" + Number(n).toLocaleString("es-AR");

  // Intro
  window.addEventListener("load", () => {
    setTimeout(() => document.querySelector(".intro")?.classList.add("lista"), 650);
  });

  // Fallback si alguna imagen no carga
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", function () {
      if (this.dataset.err) return;
      this.dataset.err = "1";
      const txt = encodeURIComponent(this.alt || "DETEX");
      this.src = `data:image/svg+xml;charset=UTF-8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='800'><rect width='100%' height='100%' fill='%23ece8df'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='20' fill='%230a0a0a'>${txt}</text></svg>`;
    });
  });

  // Reveal al scrollear
  const io = new IntersectionObserver((ents) => {
    ents.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("en");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll(".rv").forEach((el) => io.observe(el));

  // Parallax suave en hero fotos
  const hfs = document.querySelectorAll(".hf[data-vel]");
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (y > window.innerHeight * 1.2) return;
    hfs.forEach((el) => {
      const v = parseFloat(el.dataset.vel) || 0;
      el.style.transform = `translateY(${y * v}px)`;
    });
  }, { passive: true });

  // Cursor custom
  const cursor = document.querySelector(".cursor");
  if (cursor && window.matchMedia("(hover: hover)").matches) {
    window.addEventListener("mousemove", (e) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
      const over = e.target.closest(".giro, .hf, .look-item");
      cursor.classList.toggle("activo", Boolean(over));
    });
  }

  // Filtros & Buscador
  const chips = document.querySelectorAll(".chip[data-filtro]");
  const prendas = document.querySelectorAll(".prenda");
  const buscar = document.getElementById("buscar");
  const vacio = document.getElementById("vacio");
  let catActiva = "";

  function aplicarFiltros() {
    const q = (buscar?.value || "").trim().toLowerCase();
    let visibles = 0;
    prendas.forEach((el) => {
      const cat = el.dataset.cat || "";
      const busca = el.dataset.busca || "";
      const ok = (!catActiva || cat === catActiva) && (!q || busca.includes(q));
      el.hidden = !ok;
      if (ok) visibles++;
    });
    if (vacio) vacio.hidden = visibles > 0;
  }

  function seleccionarFiltro(cat) {
    catActiva = cat || "";
    chips.forEach((c) => c.classList.toggle("activo", (c.dataset.filtro || "") === catActiva));
    aplicarFiltros();
  }

  document.addEventListener("click", (e) => {
    const f = e.target.closest("[data-filtro]");
    if (f) {
      seleccionarFiltro(f.dataset.filtro);
    }
  });
  buscar?.addEventListener("input", aplicarFiltros);

  // Giro táctil en celular (mantener presionado)
  document.querySelectorAll(".giro").forEach((g) => {
    let timer = null;
    g.addEventListener("touchstart", () => {
      timer = setTimeout(() => g.classList.toggle("volteada"), 350);
    }, { passive: true });
    g.addEventListener("touchend", () => clearTimeout(timer));
  });

  // Preguntas frecuentes buscador inteligente
  const preguntar = document.getElementById("preguntar");
  const respuesta = document.getElementById("respuesta");
  preguntar?.addEventListener("input", () => {
    const q = preguntar.value.trim().toLowerCase();
    if (!q) { respuesta.textContent = ""; return; }
    const hit = (DATOS.faq || []).find((f) =>
      f.p.toLowerCase().includes(q) || f.claves.includes(q) || q.split(" ").some((w) => w.length > 2 && f.claves.includes(w))
    );
    respuesta.innerHTML = hit ? `<strong>${hit.p}</strong><br>${hit.r}` : "No encontramos esa consulta. Escribinos directo por WhatsApp y te respondemos al instante.";
  });

  // Bolsa / Carrito
  let bolsa = [];
  try { bolsa = JSON.parse(localStorage.getItem("detex_bolsa_v1") || "[]"); } catch { bolsa = []; }
  const guardarBolsa = () => localStorage.setItem("detex_bolsa_v1", JSON.stringify(bolsa));

  const bolsaEl = document.getElementById("bolsa");
  const veloEl = document.querySelector(".velo");
  const listaEl = document.getElementById("bolsa-lista");
  const totalEl = document.getElementById("bolsa-total");
  const badgeN = document.querySelector(".bolsa-n");
  const toastEl = document.querySelector(".toast");
  let toastT = null;

  function mostrarToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("on");
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove("on"), 2400);
  }

  function calcularTotal() {
    let total = 0;
    let chombas = 0;
    bolsa.forEach((it) => {
      if (it.id === "x002") chombas += it.qty;
      else total += it.p * it.qty;
    });
    if (chombas > 0) {
      total += Math.floor(chombas / 2) * 30000 + (chombas % 2) * 15900;
    }
    return total;
  }

  function renderBolsa() {
    const count = bolsa.reduce((acc, i) => acc + i.qty, 0);
    if (badgeN) badgeN.textContent = count;
    if (!listaEl) return;

    if (bolsa.length === 0) {
      listaEl.innerHTML = `<li class="bolsa-vacia">Tu bolsa está vacía. Elegí una prenda del catálogo para armar tu pedido.</li>`;
      totalEl.textContent = "$0";
      return;
    }

    listaEl.innerHTML = bolsa.map((it, i) => `
      <li class="bolsa-item">
        <img src="${it.f}" alt="${it.n}">
        <div class="bolsa-item-info">
          <h3>${it.n}</h3>
          <small>Talle: ${it.talle}${it.color ? " · " + it.color : ""}</small>
          <div class="bolsa-item-ctrl">
            <div class="bolsa-qty">
              <button type="button" data-dec="${i}" aria-label="Restar">−</button>
              <span>${it.qty}</span>
              <button type="button" data-inc="${i}" aria-label="Sumar">+</button>
            </div>
            <strong>${pesos(it.p * it.qty)}</strong>
          </div>
        </div>
      </li>
    `).join("");

    totalEl.textContent = pesos(calcularTotal());
  }

  function abrirBolsa() {
    veloEl.hidden = false;
    bolsaEl.classList.add("abierta");
    bolsaEl.setAttribute("aria-hidden", "false");
  }
  function cerrarBolsa() {
    bolsaEl.classList.remove("abierta");
    bolsaEl.setAttribute("aria-hidden", "true");
    veloEl.hidden = true;
  }

  document.querySelector(".btn-bolsa")?.addEventListener("click", abrirBolsa);
  bolsaEl?.querySelector(".cerrar")?.addEventListener("click", cerrarBolsa);
  veloEl?.addEventListener("click", cerrarBolsa);

  listaEl?.addEventListener("click", (e) => {
    const dec = e.target.closest("[data-dec]");
    const inc = e.target.closest("[data-inc]");
    if (dec) {
      const idx = Number(dec.dataset.dec);
      bolsa[idx].qty--;
      if (bolsa[idx].qty <= 0) bolsa.splice(idx, 1);
      guardarBolsa(); renderBolsa();
    }
    if (inc) {
      const idx = Number(inc.dataset.inc);
      bolsa[idx].qty++;
      guardarBolsa(); renderBolsa();
    }
  });

  document.getElementById("enviar")?.addEventListener("click", () => {
    if (bolsa.length === 0) { mostrarToast("Agregá al menos una prenda primero."); return; }
    const lineas = ["Hola Detex! Quiero confirmar este pedido:", ""];
    bolsa.forEach((it) => {
      lineas.push(`• ${it.n} — Talle ${it.talle}${it.color ? " (" + it.color + ")" : ""} × ${it.qty} = ${pesos(it.p * it.qty)}`);
    });
    lineas.push("", `Total estimado: ${pesos(calcularTotal())}`, DATOS.nota || "");
    window.open(`https://wa.me/${DATOS.wa}?text=${encodeURIComponent(lineas.join("\n"))}`, "_blank", "noopener");
  });

  // Dialog Modal Vista Prenda
  const vista = document.getElementById("vista");
  const vGiro = vista?.querySelector(".vista-giro");
  const vFrente = vista?.querySelector(".v-frente");
  const vDorso = vista?.querySelector(".v-dorso");
  const vTabs = vista?.querySelectorAll(".vista-tabs button");
  const vT = vista?.querySelector(".v-t");
  const vK = vista?.querySelector(".v-k");
  const vColoresWrap = vista?.querySelector(".v-colores");
  const vAviso = vista?.querySelector(".v-aviso");
  let prodActual = null;
  let talleSel = null;
  let colorSel = null;

  function abrirVista(id) {
    const p = PRODS.find((x) => x.id === id);
    if (!p || !vista) return;
    prodActual = p;
    talleSel = p.t.length === 1 ? p.t[0] : null;
    colorSel = p.k && p.k.length ? p.k[0] : null;

    vista.querySelector(".v-cat").textContent = p.c;
    vista.querySelector(".v-nom").textContent = p.n;
    vista.querySelector(".v-precio").textContent = pesos(p.p);
    vista.querySelector(".v-desc").textContent = p.d;
    vAviso.textContent = "";

    vFrente.src = p.f;
    vFrente.alt = p.n;
    if (p.e) {
      vDorso.innerHTML = `<img src="${p.e}" alt="${p.n}, espalda">`;
    } else {
      vDorso.innerHTML = `<div class="dorso-ficha" style="height:100%"><span class="df-marca">DETEX</span><strong>${p.n}</strong><p>${p.d}</p></div>`;
    }

    vGiro.classList.remove("dorso");
    vTabs.forEach((b) => b.classList.toggle("activo", b.dataset.lado === "frente"));

    vT.innerHTML = p.t.map((t) => `<button type="button" class="${t === talleSel ? "activo" : ""}" data-t="${t}">${t}</button>`).join("");
    if (p.k && p.k.length) {
      vColoresWrap.hidden = false;
      vK.innerHTML = p.k.map((k) => `<button type="button" class="${k === colorSel ? "activo" : ""}" data-k="${k}">${k}</button>`).join("");
    } else {
      vColoresWrap.hidden = true;
      vK.innerHTML = "";
    }

    vista.showModal();
  }

  vTabs?.forEach((b) => b.addEventListener("click", () => {
    const esDorso = b.dataset.lado === "dorso";
    vGiro.classList.toggle("dorso", esDorso);
    vTabs.forEach((x) => x.classList.toggle("activo", x === b));
  }));

  vT?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-t]");
    if (!btn) return;
    talleSel = btn.dataset.t;
    vT.querySelectorAll("button").forEach((b) => b.classList.toggle("activo", b === btn));
    vAviso.textContent = "";
  });

  vK?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-k]");
    if (!btn) return;
    colorSel = btn.dataset.k;
    vK.querySelectorAll("button").forEach((b) => b.classList.toggle("activo", b === btn));
  });

  vista?.querySelector(".v-sumar")?.addEventListener("click", () => {
    if (!prodActual) return;
    if (!talleSel) {
      vAviso.textContent = "Elegí un talle antes de agregar.";
      return;
    }
    const ex = bolsa.find((i) => i.id === prodActual.id && i.talle === talleSel && i.color === colorSel);
    if (ex) ex.qty++;
    else bolsa.push({ id: prodActual.id, n: prodActual.n, p: prodActual.p, f: prodActual.f, talle: talleSel, color: colorSel, qty: 1 });
    guardarBolsa();
    renderBolsa();
    vista.close();
    mostrarToast(`Agregado: ${prodActual.n} (Talle ${talleSel})`);
  });

  vista?.querySelector(".cerrar")?.addEventListener("click", () => vista.close());
  vista?.addEventListener("click", (e) => { if (e.target === vista) vista.close(); });

  // Eventos abrir modal desde prenda, botón + Agregar, hero o promo
  document.addEventListener("click", (e) => {
    const verBtn = e.target.closest("[data-ver]");
    if (verBtn) { abrirVista(verBtn.dataset.ver); return; }

    const sumarBtn = e.target.closest(".prenda .sumar");
    if (sumarBtn) {
      const id = sumarBtn.closest(".prenda").dataset.id;
      const p = PRODS.find((x) => x.id === id);
      if (p && p.t.length === 1) {
        const ex = bolsa.find((i) => i.id === p.id && i.talle === p.t[0]);
        if (ex) ex.qty++;
        else bolsa.push({ id: p.id, n: p.n, p: p.p, f: p.f, talle: p.t[0], color: null, qty: 1 });
        guardarBolsa(); renderBolsa();
        mostrarToast(`Agregado: ${p.n}`);
      } else {
        abrirVista(id);
      }
      return;
    }

    const giro = e.target.closest(".prenda .giro");
    if (giro) {
      abrirVista(giro.closest(".prenda").dataset.id);
    }
  });

  renderBolsa();
})();
