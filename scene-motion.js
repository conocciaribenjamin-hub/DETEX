/* DETEX — real trouser silhouettes, hero-only WebGL and lightweight cloth motion. */
(() => {
  if (typeof THREE === "undefined" || !THREE.WebGLRenderer) return;
  const originalRender = THREE.WebGLRenderer.prototype.render;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const stage = document.querySelector(".webgl-stage");
  const hero = document.getElementById("acto-hero");
  const pointer = { x: 0, targetX: 0, dragging: false, lastX: 0 };
  const models = [];
  let rig = null;

  const garments = [
    { name: "JOGGER CARGO", price: "$27.900 ARS", color: 0x242424, width: 0.63, flare: 0.04, cargo: true, denim: false },
    { name: "JEAN WIDE LEG", price: "$23.800 ARS", color: 0x273c59, width: 0.78, flare: 0.12, cargo: false, denim: true },
    { name: "PALAZO LINO", price: "$13.300 ARS", color: 0xe7dfcf, width: 0.91, flare: 0.2, cargo: false, denim: false }
  ];

  function trouserLeg(width, flare, side) {
    const positions = [], uvs = [], indices = [];
    const radial = window.innerWidth < 700 ? 16 : 24;
    const vertical = 18;
    for (let row = 0; row <= vertical; row++) {
      const v = row / vertical;
      const y = -1.45 + v * 1.83;
      const base = width * (0.72 + v * 0.28 + flare * (1 - v));
      for (let col = 0; col <= radial; col++) {
        const u = col / radial;
        const angle = u * Math.PI * 2;
        const folds = 0.025 * Math.sin(angle * 5 + v * 11) + 0.012 * Math.sin(angle * 9 - v * 8);
        const drape = 1 + 0.025 * Math.sin(angle * 6 + v * 7) * Math.sin(v * Math.PI);
        positions.push(side * (0.34 + width * 0.48) + Math.cos(angle) * base * drape, y, Math.sin(angle) * base * 0.39 + folds);
        uvs.push(u, v);
      }
    }
    for (let row = 0; row < vertical; row++) for (let col = 0; col < radial; col++) {
      const a = row * (radial + 1) + col, b = a + radial + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return geometry;
  }

  function makeModel(scene, preset, index, sharedMap) {
    const group = new THREE.Group();
    group.name = `DETEX_TROUSER_${index + 1}`;
    const cloth = new THREE.MeshStandardMaterial({ color: preset.color, map: sharedMap || null, roughness: preset.denim ? 0.78 : 0.91, metalness: 0, side: THREE.DoubleSide });
    [-1, 1].forEach((side) => {
      const leg = new THREE.Mesh(trouserLeg(preset.width, preset.flare, side), cloth);
      leg.name = "DETEX_CLOTH_LEG";
      leg.userData.side = side;
      group.add(leg);
      if (preset.denim) {
        const seam = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.55, 6), new THREE.MeshStandardMaterial({ color: 0x9ca8b5, roughness: 0.8 }));
        seam.position.set(side * (0.34 + preset.width * 0.48) + preset.width * 0.46, -0.5, 0.01);
        group.add(seam);
      }
      if (preset.cargo) {
        const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.34, 0.12), cloth);
        pocket.position.set(side * (0.34 + preset.width * 0.48) + side * 0.11, -0.16, 0.15);
        group.add(pocket);
        const flap = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.055, 0.13), cloth);
        flap.position.set(pocket.position.x, -0.005, 0.17);
        group.add(flap);
      }
    });
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.61, 0.58, 0.23, 32, 1, false), cloth);
    belt.position.y = 0.33;
    belt.scale.z = 0.48;
    group.add(belt);
    const waistband = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.61, 0.1, 32, 1, false), new THREE.MeshStandardMaterial({ color: preset.color, roughness: 0.88, map: sharedMap || null }));
    waistband.position.y = 0.49;
    waistband.scale.z = 0.48;
    group.add(waistband);
    if (index === 0) {
      const cuffMat = new THREE.MeshStandardMaterial({ color: 0x171717, roughness: 0.94 });
      [-1, 1].forEach((side) => {
        const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.34, 0.14, 20), cuffMat);
        cuff.position.set(side * (0.34 + preset.width * 0.48), -1.37, 0);
        cuff.scale.z = 0.42;
        group.add(cuff);
      });
    }
    group.scale.set(1.03, 1.04, 1.06);
    group.visible = false;
    scene.add(group);
    models.push(group);
    return group;
  }

  function selectModel(index) {
    models.forEach((model, i) => { model.visible = i === index; });
    const buttons = document.querySelectorAll(".material-pills .pill");
    buttons.forEach((button, i) => { button.classList.toggle("active", i === index); button.setAttribute("aria-pressed", String(i === index)); });
    const name = document.getElementById("hudGarmentName"), price = document.getElementById("hudGarmentPrice");
    if (name) name.textContent = garments[index].name;
    if (price) price.textContent = garments[index].price;
    const target = models[index];
    if (target && !reducedMotion.matches) {
      target.scale.set(0.92, 0.92, 0.92);
      target.traverse((part) => { if (part.material && part.material.transparent) part.material.opacity = 0.55; });
      requestAnimationFrame(() => target.scale.set(1.03, 1.04, 1.06));
    }
  }

  function initialize(scene, camera, renderer) {
    const old = [];
    scene.traverse((object) => { if (object.isMesh && object.geometry?.type === "TorusKnotGeometry") old.push(object); });
    old.forEach((mesh) => { mesh.visible = false; mesh.geometry.dispose(); });
    const originalMat = old[0]?.material;
    garments.forEach((preset, index) => makeModel(scene, preset, index, originalMat?.map || null));
    const mobile = window.innerWidth < 700;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2));
    const lights = scene.children.filter((node) => node.isDirectionalLight);
    if (lights[0]) lights[0].intensity = 1.45;
    if (lights[1]) lights[1].intensity = 0.7;
    if (lights[2]) lights[2].intensity = 0.5;
    selectModel(0);
    document.querySelectorAll(".material-pills .pill").forEach((button) => button.addEventListener("click", () => selectModel(Number(button.dataset.preset) || 0)));
    return { scene, camera, renderer };
  }

  THREE.WebGLRenderer.prototype.render = function (scene, camera) {
    if (!rig) rig = initialize(scene, camera, this);
    const inHero = !hero || hero.getBoundingClientRect().bottom > 0;
    if (stage && hero) {
      const progress = Math.max(0, Math.min(1, (window.innerHeight - hero.getBoundingClientRect().bottom) / Math.max(1, hero.offsetHeight * 0.72)));
      stage.style.opacity = String(Math.max(0, 1 - progress * 1.65));
      stage.style.transform = `translate3d(0, ${Math.round(progress * 110)}px, 0)`;
      stage.style.visibility = inHero ? "visible" : "hidden";
    }
    if (!inHero || document.hidden) return;
    const time = performance.now() * 0.001;
    pointer.x += (pointer.targetX - pointer.x) * (reducedMotion.matches ? 1 : 0.075);
    models.forEach((model, index) => {
      if (!model.visible) return;
      model.rotation.y += pointer.dragging ? 0 : (pointer.x * 0.018);
      model.rotation.z = Math.sin(time * 0.7 + index) * 0.012;
      model.position.y = reducedMotion.matches ? 0 : Math.sin(time * 1.4) * 0.025;
      model.children.forEach((part) => {
        if (part.name !== "DETEX_CLOTH_LEG" || !part.geometry.attributes.position) return;
        const attribute = part.geometry.attributes.position;
        const side = part.userData.side;
        for (let i = 0; i < attribute.count; i++) {
          const y = attribute.getY(i);
          const x = attribute.getX(i);
          const phase = i * 0.017 + time * 1.3 + side;
          attribute.setZ(i, attribute.getZ(i) + Math.sin(phase) * 0.00022 * Math.max(0, 1 - Math.abs(y) / 2));
          if (i % 31 === 0) attribute.setX(i, x + Math.sin(phase) * 0.00015);
        }
        attribute.needsUpdate = true;
        part.geometry.computeVertexNormals();
      });
    });
    return originalRender.call(this, scene, camera);
  };

  // Rotate by moving the pointer across the hero or dragging on touch/trackpad.
  hero?.addEventListener("pointerdown", (event) => { pointer.dragging = true; pointer.lastX = event.clientX; }, { passive: true });
  window.addEventListener("pointerup", () => { pointer.dragging = false; }, { passive: true });
  hero?.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch" && !pointer.dragging) return;
    if (pointer.dragging) {
      const delta = event.clientX - pointer.lastX;
      pointer.lastX = event.clientX;
      models.forEach((model) => { if (model.visible) model.rotation.y += delta * 0.012; });
      return;
    }
    const rect = hero.getBoundingClientRect();
    pointer.targetX = ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
  }, { passive: true });
  window.addEventListener("scroll", () => {
    if (!stage || !hero) return;
    const progress = Math.max(0, Math.min(1, (window.innerHeight - hero.getBoundingClientRect().bottom) / Math.max(1, hero.offsetHeight * 0.72)));
    stage.style.opacity = String(Math.max(0, 1 - progress * 1.65));
    stage.style.transform = `translate3d(0, ${Math.round(progress * 110)}px, 0)`;
    stage.style.visibility = hero.getBoundingClientRect().bottom > 0 ? "visible" : "hidden";
  }, { passive: true });
  document.addEventListener("visibilitychange", () => { if (!document.hidden && rig && hero?.getBoundingClientRect().bottom > 0) originalRender.call(rig.renderer, rig.scene, rig.camera); }, { passive: true });
})();
