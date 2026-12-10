/*
 * DETEX — scroll-driven WebGL motion layer
 * Enhances the existing Three.js renderer in-place: one canvas, one render loop,
 * no extra RAF, and no second WebGL context.
 */
(() => {
  if (typeof THREE === "undefined" || !THREE.WebGLRenderer) return;

  const originalRender = THREE.WebGLRenderer.prototype.render;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  let rig = null;
  let progress = 0;
  let trigger = null;

  function findSculpture(scene) {
    let found = null;
    scene.traverse((object) => {
      if (!found && object.isMesh && object.geometry && object.geometry.type === "TorusKnotGeometry") {
        found = object;
      }
    });
    return found;
  }

  function setupRig(scene, camera, renderer) {
    const mesh = findSculpture(scene);
    if (!mesh) return null;

    const group = mesh.parent;
    const keyLight = scene.children.find((node) => node.isDirectionalLight);
    const fillLight = scene.children.filter((node) => node.isDirectionalLight)[1];
    const rimLight = scene.children.filter((node) => node.isDirectionalLight)[2];

    const state = {
      scene,
      camera,
      renderer,
      mesh,
      group,
      keyLight,
      fillLight,
      rimLight,
      current: { x: 0, y: 0, z: 7.6, lookX: 0, lookY: 0, fov: camera.fov, tiltX: 0, tiltY: 0 },
      target: { x: 0, y: 0, z: 7.6, lookX: 0, lookY: 0, fov: camera.fov, tiltX: 0, tiltY: 0 }
    };

    // Keep the existing renderer and cap resolution on dense displays for steadier frame times.
    const pixelRatio = Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.5 : 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight, false);

    if (keyLight) keyLight.intensity = 1.55;
    if (fillLight) fillLight.intensity = 0.62;
    if (rimLight) rimLight.intensity = 0.72;

    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined" && !reducedMotion.matches) {
      gsap.registerPlugin(ScrollTrigger);
      trigger = ScrollTrigger.create({
        trigger: "#acto-hero",
        start: "top top",
        endTrigger: "#acto-tienda",
        end: "top center",
        scrub: 0.8,
        onUpdate(self) {
          progress = self.progress;
          const mobile = window.innerWidth < 700;
          const p = progress;
          // Three camera beats: reveal, orbit, then a soft hand-off to the catalog.
          if (p < 0.52) {
            const t = p / 0.52;
            state.target.x = (mobile ? 0.12 : 0.42) + t * (mobile ? -0.12 : 0.55);
            state.target.y = 0.06 + Math.sin(t * Math.PI) * 0.18;
            state.target.z = 7.6 - t * 0.65;
            state.target.lookX = mobile ? 0 : 0.12;
            state.target.lookY = 0;
            state.target.fov = 34 - t * 2.5;
            state.target.tiltX = t * 0.24;
            state.target.tiltY = t * Math.PI * 0.72;
          } else {
            const t = (p - 0.52) / 0.48;
            state.target.x = mobile ? 0 : 0.97 - t * 0.82;
            state.target.y = 0.24 - t * 0.72;
            state.target.z = 6.95 + t * 1.05;
            state.target.lookX = mobile ? 0 : 0.14 - t * 0.14;
            state.target.lookY = -0.08 - t * 0.25;
            state.target.fov = 31.5 + t * 2.5;
            state.target.tiltX = 0.24 + t * 0.12;
            state.target.tiltY = Math.PI * 0.72 + t * Math.PI * 0.58;
          }
        }
      });
    }

    return state;
  }

  THREE.WebGLRenderer.prototype.render = function (scene, camera) {
    if (!rig) rig = setupRig(scene, camera, this);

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

      camera.position.set(s.x + pointer.x * 0.12, s.y + pointer.y * 0.09, s.z);
      camera.fov = s.fov;
      camera.updateProjectionMatrix();
      camera.lookAt(s.lookX, s.lookY, 0);

      // Add a small, damped scroll orbit on the model without fighting the legacy idle float.
      rig.mesh.rotation.x += (s.tiltX + pointer.y * 0.08 - rig.mesh.rotation.x) * 0.045;
      rig.mesh.rotation.y += (s.tiltY + pointer.x * 0.1 - rig.mesh.rotation.y) * 0.045;
      if (rig.keyLight) rig.keyLight.position.x = 4 + Math.sin(progress * Math.PI * 2) * 1.15;
      if (rig.rimLight) rig.rimLight.position.y = -3 + Math.cos(progress * Math.PI * 2) * 0.65;
    }

    return originalRender.call(this, scene, camera);
  };

  window.addEventListener("pointermove", (event) => {
    if (reducedMotion.matches || window.innerWidth < 700) return;
    pointer.targetX = (event.clientX / window.innerWidth - 0.5) * 2;
    pointer.targetY = (event.clientY / window.innerHeight - 0.5) * 2;
    pointer.x += (pointer.targetX - pointer.x) * 0.08;
    pointer.y += (pointer.targetY - pointer.y) * 0.08;
  }, { passive: true });

  window.addEventListener("resize", () => {
    if (!rig) return;
    const { camera, renderer } = rig;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 700 ? 1.5 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    if (trigger) ScrollTrigger.refresh();
  }, { passive: true });

  reducedMotion.addEventListener?.("change", () => {
    if (reducedMotion.matches && trigger) {
      trigger.kill();
      trigger = null;
      progress = 0;
      if (rig) Object.assign(rig.target, { x: 0, y: 0, z: 7.6, lookX: 0, lookY: 0, fov: 34, tiltX: 0, tiltY: 0 });
    }
  });
})();
