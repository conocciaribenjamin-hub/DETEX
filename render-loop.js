/* DETEX — only suspend WebGL RAF while the document is backgrounded; keep scene alive while scrolling. */
(() => {
  const nativeRequest = window.requestAnimationFrame.bind(window);
  const nativeCancel = window.cancelAnimationFrame.bind(window);
  let renderCallback = null;
  let frameId = 0;
  let suspended = document.hidden;

  function schedule() {
    if (suspended || !renderCallback || frameId) return;
    frameId = nativeRequest((timestamp) => {
      frameId = 0;
      if (!suspended && renderCallback) {
        renderCallback(timestamp);
        schedule();
      }
    });
  }

  function syncVisibility() {
    suspended = document.hidden;
    if (suspended) {
      if (frameId) nativeCancel(frameId);
      frameId = 0;
      return;
    }
    schedule();
  }

  window.requestAnimationFrame = function (callback) {
    if (callback && callback.name === "renderLoop") {
      renderCallback = callback;
      schedule();
      return frameId;
    }
    return nativeRequest(callback);
  };

  window.cancelAnimationFrame = function (id) {
    if (id && id === frameId) {
      nativeCancel(id);
      frameId = 0;
      return;
    }
    nativeCancel(id);
  };

  document.addEventListener("visibilitychange", syncVisibility, { passive: true });
  window.addEventListener("pagehide", () => {
    if (frameId) nativeCancel(frameId);
    frameId = 0;
    suspended = true;
  }, { once: true });
  window.addEventListener("pageshow", syncVisibility, { passive: true });
})();
