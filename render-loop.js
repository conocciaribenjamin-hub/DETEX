/*
 * DETEX — pause only the application's named WebGL RAF loop.
 * Loaded after app.js; leaves GSAP, Lenis and browser RAF consumers untouched.
 */
(() => {
  const request = window.requestAnimationFrame.bind(window);
  const cancel = window.cancelAnimationFrame.bind(window);
  const originalGetElapsedTime = typeof THREE !== "undefined" && THREE.Clock.prototype.getElapsedTime;
  let loopCallback = null;
  let loopFrame = 0;
  let visibleSections = new Map();
  let hasVisibilitySnapshot = false;
  let paused = document.hidden;
  let pauseStartedAt = paused ? performance.now() : 0;
  let pausedDuration = 0;

  function loopIsNeeded() {
    const inStory = !hasVisibilitySnapshot || Array.from(visibleSections.values()).some(Boolean);
    return !document.hidden && inStory;
  }

  function scheduleLoop() {
    if (paused || !loopCallback || loopFrame) return;
    loopFrame = request((timestamp) => {
      loopFrame = 0;
      if (!paused && loopCallback) loopCallback(timestamp);
    });
  }

  function syncLoopState() {
    const shouldRun = loopIsNeeded();
    if (!shouldRun && !paused) {
      paused = true;
      pauseStartedAt = performance.now();
      if (loopFrame) cancel(loopFrame);
      loopFrame = 0;
      return;
    }
    if (shouldRun && paused) {
      pausedDuration += performance.now() - pauseStartedAt;
      pauseStartedAt = 0;
      paused = false;
      scheduleLoop();
    }
  }

  // Clock values are adjusted by the time the scene was intentionally suspended,
  // preventing the existing idle float/rotation from jumping on resume.
  if (originalGetElapsedTime) {
    THREE.Clock.prototype.getElapsedTime = function () {
      const elapsed = originalGetElapsedTime.call(this);
      const ongoingPause = paused ? performance.now() - pauseStartedAt : 0;
      return Math.max(0, elapsed - (pausedDuration + ongoingPause) / 1000);
    };
  }

  window.requestAnimationFrame = function (callback) {
    if (callback && callback.name === "renderLoop") {
      loopCallback = callback;
      if (paused) return 0;
      return scheduleLoop(), loopFrame;
    }
    return request(callback);
  };

  window.cancelAnimationFrame = function (id) {
    if (id && id === loopFrame) {
      loopFrame = 0;
      return cancel(id);
    }
    return cancel(id);
  };

  document.addEventListener("visibilitychange", syncLoopState, { passive: true });
  window.addEventListener("resize", syncLoopState, { passive: true });

  if (typeof IntersectionObserver !== "undefined") {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => visibleSections.set(entry.target, entry.isIntersecting));
      hasVisibilitySnapshot = true;
      syncLoopState();
    }, { threshold: 0.01 });

    ["#acto-hero", "#acto-manifiesto"].forEach((selector) => {
      const section = document.querySelector(selector);
      if (section) observer.observe(section);
    });
  }

  window.addEventListener("pagehide", () => {
    if (loopFrame) cancel(loopFrame);
    loopFrame = 0;
  }, { once: true });
})();
