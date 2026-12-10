/* DETEX — persistent garment stage with native scrolling and cached scroll choreography. */
(() => {
  if (typeof THREE === "undefined" || !THREE.WebGLRenderer) return;

  const originalRender = THREE.WebGLRenderer.prototype.render;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const stage = document.querySelector(".webgl-stage");
  const hero = document.getElementById("acto-hero");
  const pointer = { targetX: 0, rotation: 0, dragging: false, lastX: 0 };
  const models = [];
  const presets = [
    { name: "JOGGER CARGO", price: "$27.900 ARS", color: "#242424", stripe: "rgba(255,255,255,.075)", width: .56, flare: .05, cargo: true, cuff: true },
    { name: "JEAN WIDE LEG", price: "$23.800 ARS", color: "#263b5b", stripe: "rgba(196,213,233,.24)", width: .7, flare: .16, denim: true },
    { name: "PALAZO LINO", price: "$13.300 ARS", color: "#e8e1d3", stripe: "rgba(104,88,63,.09)", width: .82, flare: .25 }
  ];
  let rig = null;
  let scrollProgress = 0;

  function measureScrollProgress() {
    const range = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollProgress = Math.max(0, Math.min(1, window.scrollY / range));
  }

  function fabricTexture(preset) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 256;
    const context = canvas.getContext("2d");
    context.fillStyle = preset.color;
    context.fillRect(0, 0, 256, 256);
    context.strokeStyle = preset.stripe;
    context.lineWidth = preset.denim ? 2 : 1;
    const step = preset.denim ? 8 : 6;
    for (let i = 0; i <= 256; i += step) {
      context.beginPath(); context.moveTo(i, 0); context.lineTo(i, 256); context.stroke();
      context.beginPath(); context.moveTo(0, i); context.lineTo(256, i); context.stroke();
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(2, 2);
    texture.anisotropy = 2;
    return texture;
  }

  function legGeometry(preset, side) {
    const radial = window.innerWidth < 700 ? 12 : 16;
    const vertical = 16;
    const positions = [], uvs = [], indices = [];
    for (let row = 0; row <= vertical; row++) {
      const v = row / vertical;
      const y = -.2 - v * 1.9;
      const width = preset.width * (.72 + .28 * v + preset.flare * v);
      for (let col = 0; col <= radial; col++) {
        const u = col / radial;
        const angle = u * Math.PI * 2;
        const fold = .018 * Math.sin(angle * 5 + v * 10) + .008 * Math.sin(angle * 9 - v * 7);
        const drape = 1 + .018 * Math.sin(angle * 6 + v * 8) * Math.sin(v * Math.PI);
        positions.push(side * .32 + Math.cos(angle) * width * drape, y, Math.sin(angle) * width * .38 + fold);
        uvs.push(u, v);
      }
    }
    for (let row = 0; row < vertical; row++) {
      for (let col = 0; col < radial; col++) {
        const a = row * (radial + 1) + col;
        const b = a + radial + 1;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    geometry.attributes.position.setUsage(THREE.DynamicDrawUsage);
    geometry.userData.basePositions = new Float32Array(geometry.attributes.position.array);
    return geometry;
  }

  function addMesh(group, geometry, material, position, scale) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(position[0], position[1], position[2]);
    if (scale) mesh.scale.set(scale[0], scale[1], scale[2]);
    group.add(mesh);
    return mesh;
  }

  function buildModel(scene, preset, index) {
    const model = new THREE.Group();
    model.name = `DETEX_TROUSER_${index + 1}`;
    const texture = fabricTexture(preset);
    const cloth = new THREE.MeshStandardMaterial({ color: 0xffffff, map: texture, roughness: preset.denim ? .82 : .9, metalness: 0, side: THREE.DoubleSide });
    const seam = new THREE.MeshStandardMaterial({ color: preset.denim ? 0xc3c9cc : 0x77736b, roughness: .88 });
    addMesh(model, new THREE.SphereGeometry(.55, 20, 14), cloth, [0, .35, 0], [1, .48, .48]);
    [-1, 1].forEach((side) => {
      const leg = addMesh(model, legGeometry(preset, side), cloth, [0, 0, 0]);
      leg.name = "DETEX_CLOTH_LEG";
      leg.userData.side = side;
      const seamLine = new THREE.Mesh(new THREE.CylinderGeometry(.008, .008, 1.65, 5), seam);
      seamLine.position.set(side * .32 + side * preset.width * .38, -1.08, preset.width * .37);
      model.add(seamLine);
      if (preset.cargo) {
        addMesh(model, new THREE.BoxGeometry(.24, .33, .11), cloth, [side * .68, -.52, .22]);
        addMesh(model, new THREE.BoxGeometry(.25, .055, .125), seam, [side * .68, -.35, .235]);
      }
      if (preset.cuff) addMesh(model, new THREE.CylinderGeometry(.36, .34, .12, 16), cloth, [side * .32, -2.04, 0], [1, 1, .42]);
    });
    const waistband = new THREE.Mesh(new THREE.CylinderGeometry(.53, .54, .18, 24, 1, false), cloth);
    waistband.position.y = .64; waistband.scale.z = .5; model.add(waistband);
    const stitch = new THREE.Mesh(new THREE.TorusGeometry(.53, .009, 4, 28), seam);
    stitch.position.y = .55; stitch.rotation.x = Math.PI / 2; stitch.scale.z = .5; model.add(stitch);
    model.visible = index === 0;
    scene.add(model);
    models.push(model);
  }

  function setGarment(index) {
    if (!presets[index]) return;
    models.forEach((model, modelIndex) => { model.visible = modelIndex === index; });
    document.querySelectorAll(".material-pills .pill").forEach((button, buttonIndex) => {
      button.classList.toggle("active", buttonIndex === index);
      button.setAttribute("aria-pressed", String(buttonIndex === index));
    });
    const name = document.getElementById("hudGarmentName");
    const price = document.getElementById("hudGarmentPrice");
    if (name) name.textContent = presets[index].name;
    if (price) price.textContent = presets[index].price;
  }

  function initialize(scene, camera, renderer) {
    const legacyMeshes = [];
    scene.traverse((object) => {
      if (object.isMesh && object.geometry?.type === "TorusKnotGeometry") legacyMeshes.push(object);
    });
    legacyMeshes.forEach((mesh) => { mesh.visible = false; mesh.geometry.dispose(); });
    presets.forEach((preset, index) => buildModel(scene, preset, index));
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    const lights = scene.children.filter((node) => node.isDirectionalLight);
    if (lights[0]) lights[0].intensity = 1.45;
    if (lights[1]) lights[1].intensity = .68;
    if (lights[2]) lights[2].intensity = .45;
    document.querySelectorAll(".material-pills .pill").forEach((button) => {
      button.addEventListener("click", () => setGarment(Number(button.dataset.preset) || 0));
    });
    return { scene, camera, renderer };
  }

  function updateScrollState() {
    measureScrollProgress();
  }
  window.addEventListener("scroll", updateScrollState, { passive: true });
  window.addEventListener("resize", () => {
    measureScrollProgress();
    if (!rig) return;
    rig.camera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
    rig.camera.updateProjectionMatrix();
    rig.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    rig.renderer.setSize(window.innerWidth, window.innerHeight, false);
  }, { passive: true });
  measureScrollProgress();

  THREE.WebGLRenderer.prototype.render = function (scene, camera) {
    if (!rig) { rig = initialize(scene, camera, this); setGarment(0); }
    if (document.hidden) return;

    const time = performance.now() * .001;
    const activeX = (scrollProgress - .5) * 1.55 + pointer.targetX * .16;
    const activeY = .16 - scrollProgress * .34;
    const scrollTurn = scrollProgress * Math.PI * 1.5;
    models.forEach((model, index) => {
      if (!model.visible) return;
      model.position.x += (activeX - model.position.x) * .045;
      model.position.y += (activeY - model.position.y) * .045 + (reducedMotion.matches ? 0 : Math.sin(time * 1.2) * .0008);
      model.rotation.y += ((pointer.rotation + scrollTurn) - model.rotation.y) * .045;
      model.rotation.z = reducedMotion.matches ? 0 : Math.sin(time * .55 + index) * .008;
      model.children.forEach((part) => {
        if (part.name !== "DETEX_CLOTH_LEG") return;
        const attribute = part.geometry.attributes.position;
        const base = part.geometry.userData.basePositions;
        const side = part.userData.side;
        for (let vertex = 0; vertex < attribute.count; vertex++) {
          const offset = vertex * 3;
          const y = base[offset + 1];
          const phase = time * 1.25 + vertex * .021 + side;
          attribute.array[offset] = base[offset] + Math.sin(phase) * .001 * Math.max(0, -y / 2.1);
          attribute.array[offset + 2] = base[offset + 2] + Math.sin(phase) * .0015 * Math.max(0, -y / 2.1);
        }
        attribute.needsUpdate = true;
      });
    });
    return originalRender.call(this, scene, camera);
  };

  hero?.addEventListener("pointerdown", (event) => {
    pointer.dragging = true; pointer.lastX = event.clientX;
    hero.setPointerCapture?.(event.pointerId);
  }, { passive: true });
  window.addEventListener("pointerup", () => { pointer.dragging = false; }, { passive: true });
  hero?.addEventListener("pointermove", (event) => {
    if (pointer.dragging) {
      pointer.rotation += (event.clientX - pointer.lastX) * .012;
      pointer.lastX = event.clientX;
      return;
    }
    if (event.pointerType !== "touch") {
      const bounds = hero.getBoundingClientRect();
      pointer.targetX = ((event.clientX - bounds.left) / Math.max(1, bounds.width) - .5) * 1.6;
    }
  }, { passive: true });
})();
