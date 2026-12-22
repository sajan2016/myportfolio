import { Color } from "three";
import { readCssColor, subscribeThemeAppearance } from "@/lib/sceneCapability";

export type SkillsConstellationTheme = {
  appearance: "light" | "dark";
  core: Color;
  coreGlow: Color;
  line: Color;
  tile: Color;
  label: string;
  ambient: number;
};

export function readSkillsConstellationTheme(): SkillsConstellationTheme {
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
      core: electric.clone().lerp(new Color("#ffffff"), 0.35),
      coreGlow: electricBright.clone(),
      line: electric.clone(),
      tile: new Color("#f7fcff"),
      label: "#0f2744",
      ambient: 0.84,
    };
  }

  return {
    appearance,
    core: accent.clone().lerp(electric, 0.4),
    coreGlow: electricBright.clone(),
    line: electricBright.clone(),
    tile: new Color("#122033"),
    label: "#e8f4ff",
    ambient: 0.3,
  };
}

export function subscribeSkillsConstellationTheme(onChange: () => void) {
  return subscribeThemeAppearance(onChange);
}
