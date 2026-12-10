/*
 * DETEX — adaptive garment WebGL motion.
 * Uses the existing canvas, renderer and RAF; replaces the abstract knot with a
 * low-poly, textured shirt silhouette and pauses when the story leaves view.
 */
(() => {
  if (typeof THREE === "undefined" || !THREE.WebGLRenderer) return;
  const originalRender = THREE.WebGLRenderer.prototype.render;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const visibleSections = new Map();
  let rig = null;
  let progress = 0;
  let trigger = null;
  let renderActive = !document.hidden;

  function createGarmentBody(radialSegments = 36, verticalSegments = 24) {
    const positions = [], uvs = [], indices = [];
    const height = 2.55;
    for (let yIndex = 0; yIndex <= verticalSegments; yIndex++) {
      const v = yIndex / verticalSegments;
      const y = -1.32 + v * height;
      const profile = v < 0.24 ? 0.72 + v * 0.16 : v < 0.48 ? 0.76 - (v - 0.24) * 0.54 : v < 0.78 ? 0.63 + (v - 0.48) * 0.46 : 0.77 - (v - 0.78) * 1.9;
      for (let xIndex = 0; xIndex <= radialSegments; xIndex++) {
        const u = xIndex / radialSegments;
        const angle = u * Math.PI * 2;
        const shoulder = 1 + 0.12 * Math.exp(-Math.pow((v - 0.88) * 8, 2));
        const drape = 1 + 0.022 * Math.sin(angle * 7 + v * 10) * Math.sin(v * Math.PI);
        const radiusX = profile * shoulder * drape;
        const radiusZ = radiusX * 0.34;
        const fold = 0.018 * Math.sin(angle * 5 + v * 13) + 0.012 * Math.sin(angle * 9 - v * 8);
        positions.push(Math.cos(angle) * radiusX, y, Math.sin(angle) * radiusZ + fold);
        uvs.push(u, v);
      }
    }
    for (let yIndex = 0; yIndex < verticalSegments; yIndex++) {
      for (let xIndex = 0; xIndex < radialSegments; xIndex++) {
        const a = yIndex * (radialSegments + 1) + xIndex;
        const b = a + radialSegments + 1;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    geometry.computeBoundingSphere();
    return geometry;
  }

  function findSculpture(scene) {
    let found = null;
    scene.traverse((object) => {
      if (!found && object.isMesh && object.geometry && (object.geometry.type === "TorusKnotGeometry" || object.name === "DETEX_GARMENT")) found = object;
    });
    return found;
  }

  function createGarmentSilhouette(mesh) {
    if (mesh.name === "DETEX_GARMENT") return;
    const oldGeometry = mesh.geometry;
    const fabric = mesh.material;
    mesh.name = "DETEX_GARMENT";
    mesh.geometry = createGarmentBody(window.innerWidth < 700 ? 24 : 36, window.innerWidth < 700 ? 18 : 24);
    oldGeometry.dispose();
    fabric.roughness = 0.82;
    fabric.metalness = 0;
    fabric.color.set(0xffffff);

    const details = new THREE.Group();
    details.name = "DETEX_GARMENT_DETAILS";
    const sleeveGeometry = new THREE.CylinderGeometry(0.17, 0.29, 0.82, 20, 6, false);
    [-1, 1].forEach((side) => {
      const sleeve = new THREE.Mesh(sleeveGeometry, fabric);
      sleeve.position.set(side * 0.79, 0.62, 0);
      sleeve.rotation.z = side * -0.64;
      details.add(sleeve);
    });
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.205, 0.055, 8, 28), new THREE.MeshStandardMaterial({ color: 0x25231f, roughness: 0.95 }));
    collar.position.y = 1.22;
    collar.rotation.x = Math.PI / 2;
    details.add(collar);
    mesh.add(details);
  }

  function setScrollTargets(state, p) {
    progress = p;
    const mobile = window.innerWidth < 700;
    if (mobile) {
      if (p < 0.52) {
        const t = p / 0.52;
        Object.assign(state.target, { x: 0, y: -0.22 + Math.sin(t * Math.PI) * 0.1, z: 8.7 - t * 0.25, lookX: 0, lookY: -0.18, fov: 37, tiltX: t * 0.12, tiltY: t * Math.PI * 0.58 });
      } else {
        const t = (p - 0.52) / 0.48;
        Object.assign(state.target, { x: 0, y: -0.12 - t * 0.2, z: 8.45 + t * 0.35, lookX: 0, lookY: -0.2, fov: 37, tiltX: 0.12 + t * 0.08, tiltY: Math.PI * 0.58 + t * Math.PI * 0.42 });
      }
      return;
    }
    if (p < 0.52) {
      const t = p / 0.52;
      Object.assign(state.target, { x: 0.42 + t * 0.55, y: 0.06 + Math.sin(t * Math.PI) * 0.18, z: 7.6 - t * 0.65, lookX: 0.12, lookY: 0, fov: 34 - t * 2.5, tiltX: t * 0.24, tiltY: t * Math.PI * 0.72 });
    } else {
      const t = (p - 0.52) / 0.48;
      Object.assign(state.target, { x: 0.97 - t * 0.82, y: 0.24 - t * 0.72, z: 6.95 + t * 1.05, lookX: 0.14 - t * 0.14, lookY: -0.08 - t * 0.25, fov: 31.5 + t * 2.5, tiltX: 0.24 + t * 0.12, tiltY: Math.PI * 0.72 + t * Math.PI * 0.58 });
    }
  }

  function syncRenderActivity() {
    const visible = visibleSections.size === 0 || Array.from(visibleSections.values()).some(Boolean);
    renderActive = !document.hidden && visible;
  }

  function setupRig(scene, camera, renderer) {
    const mesh = findSculpture(scene);
    if (!mesh) return null;
    createGarmentSilhouette(mesh);
    const lights = scene.children.filter((node) => node.isDirectionalLight);
    const mobile = window.innerWidth < 700;
    const lowMemory = (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile && lowMemory ? 1.25 : mobile ? 1.5 : 2, 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    if (lights[0]) lights[0].intensity = 1.6;
    if (lights[1]) lights[1].intensity = 0.68;
    if (lights[2]) lights[2].intensity = 0.78;
    const state = {
      scene, camera, renderer, mesh, keyLight: lights[0], fillLight: lights[1], rimLight: lights[2],
      current: { x: 0, y: mobile ? -0.22 : 0, z: mobile ? 8.7 : 7.6, lookX: 0, lookY: mobile ? -0.18 : 0, fov: mobile ? 37 : camera.fov, tiltX: 0, tiltY: 0 },
      target: { x: 0, y: mobile ? -0.22 : 0, z: mobile ? 8.7 : 7.6, lookX: 0, lookY: mobile ? -0.18 : 0, fov: mobile ? 37 : camera.fov, tiltX: 0, tiltY: 0 }
    };
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined" && !reducedMotion.matches) {
      gsap.registerPlugin(ScrollTrigger);
      trigger = ScrollTrigger.create({ trigger: "#acto-hero", start: "top top", endTrigger: "#acto-tienda", end: "top center", scrub: 0.8, onUpdate: (self) => setScrollTargets(state, self.progress) });
      setScrollTargets(state, trigger.progress);
    }
    if (typeof IntersectionObserver !== "undefined") {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => visibleSections.set(entry.target, entry.isIntersecting));
        syncRenderActivity();
      }, { threshold: 0.01 });
      ["#acto-hero", "#acto-manifiesto", "#drop-destacado"].forEach((selector) => {
        const section = document.querySelector(selector);
        if (section) { visibleSections.set(section, false); observer.observe(section); }
      });
    }
    return state;
  }

  THREE.WebGLRenderer.prototype.render = function (scene, camera) {
    if (!rig) rig = setupRig(scene, camera, this);
    if (!renderActive) return;
    if (rig && rig.scene === scene) {
      const s = rig.current, target = rig.target, ease = reducedMotion.matches ? 1 : 0.075;
      Object.keys(s).forEach((key) => { s[key] += (target[key] - s[key]) * ease; });
      pointer.x += (pointer.targetX - pointer.x) * 0.09;
      pointer.y += (pointer.targetY - pointer.y) * 0.09;
      camera.position.set(s.x + pointer.x * 0.22, s.y + pointer.y * 0.16, s.z);
      camera.fov = s.fov;
      camera.updateProjectionMatrix();
      camera.lookAt(s.lookX, s.lookY, 0);
      rig.mesh.rotation.x += (s.tiltX + pointer.y * 0.16 - rig.mesh.rotation.x) * 0.06;
      rig.mesh.rotation.y += (s.tiltY + pointer.x * 0.24 - rig.mesh.rotation.y) * 0.055;
      rig.mesh.rotation.z = Math.sin(progress * Math.PI * 2) * 0.045 + pointer.x * 0.035;
      rig.mesh.position.y = Math.sin(performance.now() * 0.0007) * 0.045;
      if (rig.keyLight) rig.keyLight.position.x = 4 + Math.sin(progress * Math.PI * 2) * 1.25;
      if (rig.rimLight) rig.rimLight.position.y = -3 + Math.cos(progress * Math.PI * 2) * 0.75;
    }
    return originalRender.call(this, scene, camera);
  };

  window.addEventListener("pointermove", (event) => {
    if (reducedMotion.matches || window.innerWidth < 700 || event.pointerType === "touch") return;
    pointer.targetX = (event.clientX / window.innerWidth - 0.5) * 2;
    pointer.targetY = (event.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });
  document.addEventListener("visibilitychange", syncRenderActivity, { passive: true });
  window.addEventListener("resize", () => {
    if (!rig) return;
    rig.camera.aspect = window.innerWidth / window.innerHeight;
    rig.camera.updateProjectionMatrix();
    const mobile = window.innerWidth < 700;
    const lowMemory = (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    rig.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile && lowMemory ? 1.25 : mobile ? 1.5 : 2, 2));
    rig.renderer.setSize(window.innerWidth, window.innerHeight, false);
    if (trigger) { ScrollTrigger.refresh(); setScrollTargets(rig, trigger.progress); }
  }, { passive: true });
  reducedMotion.addEventListener?.("change", () => {
    if (reducedMotion.matches && trigger) {
      trigger.kill(); trigger = null; progress = 0;
      if (rig) Object.assign(rig.target, { x: 0, y: window.innerWidth < 700 ? -0.22 : 0, z: window.innerWidth < 700 ? 8.7 : 7.6, lookX: 0, lookY: window.innerWidth < 700 ? -0.18 : 0, fov: window.innerWidth < 700 ? 37 : 34, tiltX: 0, tiltY: 0 });
    }
  });
})();
