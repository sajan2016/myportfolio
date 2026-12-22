import { Color } from "three";
import { THEME_CHANGE_EVENT } from "@/lib/theme";

export type NetworkSphereTheme = {
  appearance: "light" | "dark";
  node: Color;
  nodeGlow: Color;
  lineStart: Color;
  lineEnd: Color;
  shellA: Color;
  shellB: Color;
  shellC: Color;
  particle: Color;
  ring: Color;
  ringSecondary: Color;
  lightPrimary: Color;
  lightSecondary: Color;
  ambient: number;
  shellOpacity: number;
  lineOpacity: number;
  bloomIntensity: number;
  bloomThreshold: number;
};

function readCssColor(variable: string, fallback: string) {
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(variable)
    .trim();
  return value || fallback;
}

function mixColors(left: Color, right: Color, amount: number) {
  return left.clone().lerp(right, amount);
}

export function readNetworkSphereTheme(): NetworkSphereTheme {
  const root = document.documentElement;
  const appearance = root.getAttribute("data-appearance") === "light" ? "light" : "dark";
  const palette = root.getAttribute("data-palette") ?? "default";
  const accent = new Color(readCssColor("--theme-accent", "#8b7cff"));
  const electric = new Color(readCssColor("--theme-electric", "#4f8cff"));
  const electricBright = new Color(
    readCssColor("--theme-electric-bright", "#67d4ff"),
  );

  if (appearance === "light") {
    const cyan = palette === "default" ? new Color("#0891b2") : electricBright;
    const blue = palette === "default" ? new Color("#2563eb") : electric;
    const violet = palette === "default" ? new Color("#7c3aed") : accent;

    return {
      appearance,
      node: mixColors(blue, violet, 0.32),
      nodeGlow: mixColors(cyan, violet, 0.28),
      lineStart: new Color("#0284c7"),
      lineEnd: new Color("#6d28d9"),
      shellA: mixColors(cyan, blue, 0.4),
      shellB: violet,
      shellC: mixColors(blue, violet, 0.45),
      particle: new Color("#0ea5e9"),
      ring: cyan.clone().lerp(new Color("#ffffff"), 0.18),
      ringSecondary: violet.clone().lerp(cyan, 0.35),
      lightPrimary: cyan,
      lightSecondary: violet,
      ambient: 0.78,
      shellOpacity: 0.46,
      lineOpacity: 0.92,
      bloomIntensity: 0,
      bloomThreshold: 1,
    };
  }

  const deepBlue = palette === "default" ? new Color("#1d4ed8") : electric;
  const purple = palette === "default" ? new Color("#8b7cff") : accent;
  const neon = palette === "default" ? new Color("#67d4ff") : electricBright;

  return {
    appearance,
    node: mixColors(purple, neon, 0.28),
    nodeGlow: mixColors(purple, neon, 0.55),
    lineStart: deepBlue,
    lineEnd: purple,
    shellA: deepBlue,
    shellB: purple,
    shellC: neon,
    particle: mixColors(neon, new Color("#ffffff"), 0.35),
    ring: mixColors(neon, purple, 0.25),
    ringSecondary: mixColors(purple, neon, 0.45),
    lightPrimary: purple,
    lightSecondary: neon,
    ambient: 0.28,
    shellOpacity: 0.4,
    lineOpacity: 0.9,
    bloomIntensity: 0,
    bloomThreshold: 1,
  };
}

export function subscribeNetworkSphereTheme(onChange: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: light)");
  const observer = new MutationObserver(onChange);

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-appearance", "data-palette"],
  });
  media.addEventListener("change", onChange);
  window.addEventListener("storage", onChange);
  window.addEventListener(THEME_CHANGE_EVENT, onChange);

  return () => {
    observer.disconnect();
    media.removeEventListener("change", onChange);
    window.removeEventListener("storage", onChange);
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
  };
}
