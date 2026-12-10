/*
 * DETEX — adaptive WebGL scene controls.
 * Works with the existing classic Three.js build and its single RAF/render loop.
 */
(() => {
  if (typeof THREE === "undefined" || !THREE.WebGLRenderer) return;

  const originalRender = THREE.WebGLRenderer.prototype.render;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const observedPanels = new Map();
  let rig = null;
  let progress = 0;
  let trigger = null;
  let panelObserver = null;
  let renderActive = !document.hidden;

  function setScrollTargets(state, value) {
    progress = value;
    const mobile = window.innerWidth < 700;
    const p = progress;

    if (mobile) {
      // Keep the sculpture in the hero's spacer instead of behind the editorial copy.
      if (p < 0.52) {
        const t = p / 0.52;
        state.target.x = 0;
        state.target.y = -0.22 + Math.sin(t * Math.PI) * 0.1;
        state.target.z = 8.7 - t * 0.25;
        state.target.lookX = 0;
        state.target.lookY = -0.18;
        state.target.fov = 37;
        state.target.tiltX = t * 0.12;
        state.target.tiltY = t * Math.PI * 0.58;
      } else {
        const t = (p - 0.52) / 0.48;
        state.target.x = 0;
        state.target.y = -0.12 - t * 0.2;
        state.target.z = 8.45 + t * 0.35;
        state.target.lookX = 0;
        state.target.lookY = -0.2;
        state.target.fov = 37;
        state.target.tiltX = 0.12 + t * 0.08;
        state.target.tiltY = Math.PI * 0.58 + t * Math.PI * 0.42;
      }
      return;
    }

    if (p < 0.52) {
      const t = p / 0.52;
      state.target.x = 0.42 + t * 0.55;
      state.target.y = 0.06 + Math.sin(t * Math.PI) * 0.18;
      state.target.z = 7.6 - t * 0.65;
      state.target.lookX = 0.12;
      state.target.lookY = 0;
      state.target.fov = 34 - t * 2.5;
      state.target.tiltX = t * 0.24;
      state.target.tiltY = t * Math.PI * 0.72;
    } else {
      const t = (p - 0.52) / 0.48;
      state.target.x = 0.97 - t * 0.82;
      state.target.y = 0.24 - t * 0.72;
      state.target.z = 6.95 + t * 1.05;
      state.target.lookX = 0.14 - t * 0.14;
      state.target.lookY = -0.08 - t * 0.25;
      state.target.fov = 31.5 + t * 2.5;
      state.target.tiltX = 0.24 + t * 0.12;
      state.target.tiltY = Math.PI * 0.72 + t * Math.PI * 0.58;
    }
  }

  function updateActivity() {
    const storyVisible = Array.from(observedPanels.values()).some(Boolean);
    renderActive = !document.hidden && (observedPanels.size === 0 || storyVisible);
  }

  function findSculpture(scene) {
    let found = null;
    scene.traverse((object) => {
      if (!found && object.isMesh && object.geometry && object.geometry.type === "TorusKnotGeometry") found = object;
    });
    return found;
  }

  function useAdaptiveGeometry(mesh) {
    const mobile = window.innerWidth < 700 || window.matchMedia("(pointer: coarse)").matches;
    const lowMemory = (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    const tubularSegments = lowMemory ? 72 : mobile ? 104 : 180;
    const radialSegments = lowMemory ? 12 : mobile ? 16 : 28;

    if (mesh.geometry.parameters && mesh.geometry.parameters.tubularSegments <= tubularSegments) return;
    const previous = mesh.geometry;
    mesh.geometry = new THREE.TorusKnotGeometry(1.12, 0.34, tubularSegments, radialSegments, 2, 3);
    previous.dispose();
  }

  function setupRig(scene, camera, renderer) {
    const canvas = renderer.domElement;
    const mesh = findSculpture(scene);
    if (!mesh) return null;

    const directionalLights = scene.children.filter((node) => node.isDirectionalLight);
    const state = {
      scene, camera, renderer, canvas, mesh,
      keyLight: directionalLights[0],
      fillLight: directionalLights[1],
      rimLight: directionalLights[2],
      current: { x: 0, y: 0, z: 7.6, lookX: 0, lookY: 0, fov: camera.fov, tiltX: 0, tiltY: 0 },
      target: { x: 0, y: 0, z: 7.6, lookX: 0, lookY: 0, fov: camera.fov, tiltX: 0, tiltY: 0 }
    };

    const mobile = window.innerWidth < 700;
    const lowMemory = (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    const maxDpr = mobile && lowMemory ? 1.25 : mobile ? 1.5 : 2;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr, 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    canvas.style.touchAction = "pan-y";

    useAdaptiveGeometry(mesh);
    if (state.keyLight) state.keyLight.intensity = 1.55;
    if (state.fillLight) state.fillLight.intensity = 0.62;
    if (state.rimLight) state.rimLight.intensity = 0.72;

    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined" && !reducedMotion.matches) {
      gsap.registerPlugin(ScrollTrigger);
      trigger = ScrollTrigger.create({
        trigger: "#acto-hero",
        start: "top top",
        endTrigger: "#acto-tienda",
        end: "top center",
        scrub: 0.8,
        onUpdate(self) { setScrollTargets(state, self.progress); }
      });
      setScrollTargets(state, trigger.progress);
    }

    if (typeof IntersectionObserver !== "undefined") {
      panelObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => observedPanels.set(entry.target, entry.isIntersecting));
        updateActivity();
      }, { threshold: 0.01 });
      ["#acto-hero", "#acto-manifiesto"].forEach((selector) => {
        const panel = document.querySelector(selector);
        if (panel) {
          observedPanels.set(panel, false);
          panelObserver.observe(panel);
        }
      });
    }

    return state;
  }

  THREE.WebGLRenderer.prototype.render = function (scene, camera) {
    if (!rig) rig = setupRig(scene, camera, this);
    if (!renderActive) return;

    if (rig && rig.scene === scene) {
      const s = rig.current;
      const target = rig.target;
      const ease = reducedMotion.matches ? 1 : 0.075;
      s.x += (target.x - s.x) * ease;
      s.y += (target.y - s.y) * ease;
      s.z += (target.z - s.z) * ease;
      s.lookX += (target.lookX - s.lookX) * ease;
      s.lookY += (target.lookY - s.lookY) * ease;
      s.fov += (target.fov - s.fov) * ease;
      s.tiltX += (target.tiltX - s.tiltX) * ease;
      s.tiltY += (target.tiltY - s.tiltY) * ease;

      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;
      camera.position.set(s.x + pointer.x * 0.12, s.y + pointer.y * 0.09, s.z);
      camera.fov = s.fov;
      camera.updateProjectionMatrix();
      camera.lookAt(s.lookX, s.lookY, 0);

      rig.mesh.rotation.x += (s.tiltX + pointer.y * 0.08 - rig.mesh.rotation.x) * 0.045;
      rig.mesh.rotation.y += (s.tiltY + pointer.x * 0.1 - rig.mesh.rotation.y) * 0.045;
      if (rig.keyLight) rig.keyLight.position.x = 4 + Math.sin(progress * Math.PI * 2) * 1.15;
      if (rig.rimLight) rig.rimLight.position.y = -3 + Math.cos(progress * Math.PI * 2) * 0.65;
    }

    return originalRender.call(this, scene, camera);
  };

  window.addEventListener("pointermove", (event) => {
    if (reducedMotion.matches || window.innerWidth < 700 || event.pointerType === "touch") return;
    pointer.targetX = (event.clientX / window.innerWidth - 0.5) * 2;
    pointer.targetY = (event.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  document.addEventListener("visibilitychange", updateActivity, { passive: true });

  window.addEventListener("resize", () => {
    if (!rig) return;
    const { camera, renderer, mesh } = rig;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    const mobile = window.innerWidth < 700;
    const lowMemory = (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile && lowMemory ? 1.25 : mobile ? 1.5 : 2, 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    useAdaptiveGeometry(mesh);
    if (trigger) {
      ScrollTrigger.refresh();
      setScrollTargets(rig, trigger.progress);
    }
  }, { passive: true });

  reducedMotion.addEventListener?.("change", () => {
    if (reducedMotion.matches && trigger) {
      trigger.kill();
      trigger = null;
      progress = 0;
      if (rig) Object.assign(rig.target, { x: 0, y: 0, z: window.innerWidth < 700 ? 8.7 : 7.6, lookX: 0, lookY: window.innerWidth < 700 ? -0.18 : 0, fov: window.innerWidth < 700 ? 37 : 34, tiltX: 0, tiltY: 0 });
    }
  });

  window.addEventListener("pagehide", (event) => {
    if (event.persisted || !rig) return;
    panelObserver?.disconnect();
    trigger?.kill();
    const disposed = new Set();
    rig.scene.traverse((object) => {
      if (object.geometry && !disposed.has(object.geometry)) {
        object.geometry.dispose();
        disposed.add(object.geometry);
      }
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.filter(Boolean).forEach((material) => {
        Object.values(material).forEach((value) => {
          if (value && value.isTexture && !disposed.has(value)) {
            value.dispose();
            disposed.add(value);
          }
        });
        if (!disposed.has(material)) {
          material.dispose();
          disposed.add(material);
        }
      });
    });
    rig.renderer.dispose();
  }, { once: true });
})();
