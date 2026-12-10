/* DETEX hero: trouser silhouettes and material study, keeping a stable original pose for 60fps updates. */
(() => {
  if (typeof THREE === "undefined" || !THREE.WebGLRenderer) return;
  const originalRender = THREE.WebGLRenderer.prototype.render;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const stage = document.querySelector(".webgl-stage");
  const hero = document.getElementById("acto-hero");
  const pointer = { targetX: 0, rotation: 0, dragging: false, lastX: 0 };
  const models = [];
  let rig = null;
  const presets = [
    { name: "JOGGER CARGO", price: "$27.900 ARS", color: "#242424", stripe: "rgba(255,255,255,.075)", width: .56, flare: .05, cargo: true, cuff: true },
    { name: "JEAN WIDE LEG", price: "$23.800 ARS", color: "#263b5b", stripe: "rgba(196,213,233,.24)", width: .7, flare: .16, denim: true },
    { name: "PALAZO LINO", price: "$13.300 ARS", color: "#e8e1d3", stripe: "rgba(104,88,63,.09)", width: .82, flare: .25 }
  ];

  function fabricTexture(preset) {
    const canvas = document.createElement("canvas"); canvas.width = 256; canvas.height = 256;
    const ctx = canvas.getContext("2d"); ctx.fillStyle = preset.color; ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = preset.stripe; ctx.lineWidth = preset.denim ? 2 : 1;
    for (let i = 0; i <= 256; i += preset.denim ? 8 : 6) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 256); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(256, i); ctx.stroke();
    }
    const texture = new THREE.CanvasTexture(canvas); texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(2, 2); texture.anisotropy = 4; return texture;
  }

  function legGeometry(preset, side) {
    const radial = window.innerWidth < 700 ? 16 : 22, vertical = 22;
    const positions = [], uvs = [], indices = [];
    for (let row = 0; row <= vertical; row++) {
      const v = row / vertical, y = -.2 - v * 1.9;
      const width = preset.width * (.72 + .28 * v + preset.flare * v);
      for (let col = 0; col <= radial; col++) {
        const u = col / radial, angle = u * Math.PI * 2;
        const fold = .018 * Math.sin(angle * 5 + v * 10) + .008 * Math.sin(angle * 9 - v * 7);
        const drape = 1 + .018 * Math.sin(angle * 6 + v * 8) * Math.sin(v * Math.PI);
        positions.push(side * .32 + Math.cos(angle) * width * drape, y, Math.sin(angle) * width * .38 + fold);
        uvs.push(u, v);
      }
    }
    for (let row = 0; row < vertical; row++) for (let col = 0; col < radial; col++) {
      const a = row * (radial + 1) + col, b = a + radial + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2)); geometry.setIndex(indices); geometry.computeVertexNormals();
    geometry.attributes.position.setUsage(THREE.DynamicDrawUsage);
    geometry.userData.basePositions = new Float32Array(geometry.attributes.position.array);
    return geometry;
  }

  function addMesh(group, geometry, material, position, scale) {
    const mesh = new THREE.Mesh(geometry, material); mesh.position.set(...position); if (scale) mesh.scale.set(...scale); group.add(mesh); return mesh;
  }

  function buildModel(scene, preset, index) {
    const model = new THREE.Group(); model.name = `DETEX_TROUSER_${index + 1}`;
    const map = fabricTexture(preset);
    const cloth = new THREE.MeshStandardMaterial({ color: 0xffffff, map, roughness: preset.denim ? .82 : .9, metalness: 0, side: THREE.DoubleSide });
    const seam = new THREE.MeshStandardMaterial({ color: preset.denim ? 0xc3c9cc : 0x77736b, roughness: .88 });
    // Anatomical hip, separate articulated legs and a curved waistband.
    addMesh(model, new THREE.SphereGeometry(.55, 28, 18), cloth, [0, .35, 0], [1, .48, .48]);
    [-1, 1].forEach((side) => {
      const leg = addMesh(model, legGeometry(preset, side), cloth, [0, 0, 0]); leg.name = "DETEX_CLOTH_LEG"; leg.userData.side = side;
      const seamLine = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, 1.65, 5), seam);
      seamLine.position.set(side * .32 + side * preset.width * .38, -1.08, preset.width * .37); model.add(seamLine);
      if (preset.cargo) {
        addMesh(model, new THREE.BoxGeometry(.24, .33, .11), cloth, [side * .68, -.52, .22]);
        addMesh(model, new THREE.BoxGeometry(.25, .055, .125), seam, [side * .68, -.35, .235]);
      }
      if (preset.cuff) addMesh(model, new THREE.Mesh(new THREE.CylinderGeometry(.36, .34, .12, 20), cloth).geometry, cloth, [side * .32, -2.04, 0], [1, 1, .42]);
    });
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(.53, .54, .18, 36, 2, false), cloth);
    belt.position.y = .64; belt.scale.z = .5; model.add(belt);
    const topstitch = new THREE.Mesh(new THREE.TorusGeometry(.53, .009, 5, 44), seam);
    topstitch.position.y = .55; topstitch.rotation.x = Math.PI / 2; topstitch.scale.z = .5; model.add(topstitch);
    model.scale.set(1, 1, 1); model.visible = index === 0; scene.add(model); models.push(model);
  }

  function setGarment(index) {
    if (!presets[index]) return;
    models.forEach((model, i) => { model.visible = i === index; });
    document.querySelectorAll(".material-pills .pill").forEach((button, i) => {
      button.classList.toggle("active", i === index); button.setAttribute("aria-pressed", String(i === index));
    });
    const name = document.getElementById("hudGarmentName"), price = document.getElementById("hudGarmentPrice");
    if (name) name.textContent = presets[index].name;
    if (price) price.textContent = presets[index].price;
    const model = models[index];
    if (model && !reducedMotion.matches) {
      model.scale.set(.94, .94, .94);
      requestAnimationFrame(() => { model.scale.set(1, 1, 1); });
    }
  }

  function initialize(scene, camera, renderer) {
    const abstract = [];
    scene.traverse((object) => { if (object.isMesh && object.geometry?.type === "TorusKnotGeometry") abstract.push(object); });
    abstract.forEach((mesh) => { mesh.visible = false; mesh.geometry.dispose(); });
    presets.forEach((preset, index) => buildModel(scene, preset, index));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.35 : 1.75));
    const lights = scene.children.filter((node) => node.isDirectionalLight);
    if (lights[0]) lights[0].intensity = 1.55;
    if (lights[1]) lights[1].intensity = .72;
    if (lights[2]) lights[2].intensity = .48;
    document.querySelectorAll(".material-pills .pill").forEach((button) => button.addEventListener("click", () => setGarment(Number(button.dataset.preset) || 0)));
    return { scene, camera, renderer };
  }

  function updateStage() {
    if (!stage || !hero) return;
    const rect = hero.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.bottom) / Math.max(1, hero.offsetHeight * .42)));
    stage.style.opacity = String(1 - progress);
    stage.style.transform = `translate3d(0, ${Math.round(progress * 84)}px, 0)`;
    stage.style.visibility = rect.bottom > 0 ? "visible" : "hidden";
  }

  THREE.WebGLRenderer.prototype.render = function (scene, camera) {
    if (!rig) { rig = initialize(scene, camera, this); setGarment(0); }
    updateStage();
    if (document.hidden || (hero && hero.getBoundingClientRect().bottom <= 0)) return;
    const time = performance.now() * .001;
    models.forEach((model, modelIndex) => {
      if (!model.visible) return;
      model.rotation.y += pointer.dragging ? 0 : (pointer.targetX - model.rotation.y) * .025;
      model.rotation.z = Math.sin(time * .65 + modelIndex) * .009;
      model.position.y = reducedMotion.matches ? 0 : Math.sin(time * 1.2) * .018;
      model.children.forEach((part) => {
        if (part.name !== "DETEX_CLOTH_LEG") return;
        const attr = part.geometry.attributes.position, base = part.geometry.userData.basePositions, side = part.userData.side;
        for (let i = 0; i < attr.count; i++) {
          const offset = i * 3, y = base[offset + 1], phase = time * 1.3 + i * .021 + side;
          attr.array[offset] = base[offset] + Math.sin(phase) * .0015 * Math.max(0, -y / 2.1);
          attr.array[offset + 2] = base[offset + 2] + Math.sin(phase) * .002 * Math.max(0, -y / 2.1);
        }
        attr.needsUpdate = true;
      });
    });
    return originalRender.call(this, scene, camera);
  };

  hero?.addEventListener("pointerdown", (event) => { pointer.dragging = true; pointer.lastX = event.clientX; hero.setPointerCapture?.(event.pointerId); }, { passive: true });
  window.addEventListener("pointerup", () => { pointer.dragging = false; }, { passive: true });
  hero?.addEventListener("pointermove", (event) => {
    if (pointer.dragging) {
      pointer.rotation += (event.clientX - pointer.lastX) * .012; pointer.lastX = event.clientX;
      models.forEach((model) => { if (model.visible) model.rotation.y = pointer.rotation; });
    } else if (event.pointerType !== "touch") {
      const rect = hero.getBoundingClientRect(); pointer.targetX = ((event.clientX - rect.left) / Math.max(1, rect.width) - .5) * 1.6;
    }
  }, { passive: true });
  window.addEventListener("scroll", updateStage, { passive: true });
  window.addEventListener("resize", () => { if (rig) { rig.camera.aspect = window.innerWidth / window.innerHeight; rig.camera.updateProjectionMatrix(); rig.renderer.setSize(window.innerWidth, window.innerHeight, false); } updateStage(); }, { passive: true });
})();
