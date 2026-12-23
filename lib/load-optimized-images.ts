export function loadOptimizedImages(root: ParentNode) {
  root.querySelectorAll("img").forEach((image) => {
    if (image.loading === "lazy") {
      image.loading = "eager";
    }
  });
}

export function scheduleOptimizedImageLoad(root: ParentNode) {
  const load = () => loadOptimizedImages(root);

  if (typeof window.requestIdleCallback === "function") {
    const idleId = window.requestIdleCallback(load, { timeout: 1800 });
    return () => window.cancelIdleCallback(idleId);
  }

  const timeoutId = setTimeout(load, 900);
  return () => clearTimeout(timeoutId);
}
