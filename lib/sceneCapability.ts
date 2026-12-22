let webglSupport: boolean | null = null;

function hasWebGL() {
  if (webglSupport !== null) {
    return webglSupport;
  }

  try {
    const canvas = document.createElement("canvas");
    webglSupport = Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl"),
    );
  } catch {
    webglSupport = false;
  }

  return webglSupport;
}

export function canUseLiveScene(options?: { allowMobile?: boolean }) {
  if (typeof window === "undefined") {
    return false;
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }

  if (!options?.allowMobile && window.matchMedia("(max-width: 767px)").matches) {
    return false;
  }

  const connection = (
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection;
  if (connection?.saveData) {
    return false;
  }

  const cores = navigator.hardwareConcurrency ?? 8;
  const memory =
    "deviceMemory" in navigator
      ? Number((navigator as Navigator & { deviceMemory?: number }).deviceMemory)
      : 8;

  if (cores <= 4 || memory <= 4) {
    return false;
  }

  return hasWebGL();
}

export function subscribeSceneCapability(onChange: () => void) {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mobile = window.matchMedia("(max-width: 767px)");

  motion.addEventListener("change", onChange);
  mobile.addEventListener("change", onChange);

  return () => {
    motion.removeEventListener("change", onChange);
    mobile.removeEventListener("change", onChange);
  };
}

export function subscribeThemeAppearance(onChange: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: light)");
  const observer = new MutationObserver(onChange);

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-appearance", "data-palette"],
  });
  media.addEventListener("change", onChange);
  window.addEventListener("storage", onChange);
  window.addEventListener("portfolio-theme", onChange);

  return () => {
    observer.disconnect();
    media.removeEventListener("change", onChange);
    window.removeEventListener("storage", onChange);
    window.removeEventListener("portfolio-theme", onChange);
  };
}

export function readCssColor(variable: string, fallback: string) {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(variable)
    .trim();
  return value || fallback;
}
