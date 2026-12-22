import { Color } from "three";
import { readCssColor, subscribeThemeAppearance } from "@/lib/sceneCapability";

export type GlassCubeTheme = {
  appearance: "light" | "dark";
  glass: Color;
  edge: Color;
  edgeSecondary: Color;
  symbol: string;
  shadow: Color;
  ambient: number;
  keyLight: Color;
  fillLight: Color;
  rimLight: Color;
};

export function readGlassCubeTheme(): GlassCubeTheme {
  const appearance =
    document.documentElement.getAttribute("data-appearance") === "light"
      ? "light"
      : "dark";
  const accent = new Color(readCssColor("--theme-accent", "#8b7cff"));
  const electric = new Color(readCssColor("--theme-electric", "#4f8cff"));
  const electricBright = new Color(
    readCssColor("--theme-electric-bright", "#67d4ff"),
  );

  if (appearance === "light") {
    return {
      appearance,
      glass: new Color("#f4fbff"),
      edge: electricBright.clone().lerp(new Color("#0891b2"), 0.35),
      edgeSecondary: accent.clone(),
      symbol: "#0e7490",
      shadow: new Color("#7aa0b8"),
      ambient: 0.86,
      keyLight: new Color("#ffffff"),
      fillLight: electric.clone(),
      rimLight: accent.clone(),
    };
  }

  return {
    appearance,
    glass: new Color("#122033"),
    edge: electricBright.clone(),
    edgeSecondary: accent.clone(),
    symbol: "#9ae6ff",
    shadow: new Color("#050814"),
    ambient: 0.32,
    keyLight: new Color("#d7e6ff"),
    fillLight: electric.clone(),
    rimLight: accent.clone(),
  };
}

export function subscribeGlassCubeTheme(onChange: () => void) {
  return subscribeThemeAppearance(onChange);
}
