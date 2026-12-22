export const PALETTE_STORAGE_KEY = "portfolio-palette";
export const APPEARANCE_STORAGE_KEY = "portfolio-appearance";
export const THEME_CHANGE_EVENT = "portfolio-theme";

export const TAILWIND_PALETTES = [
  "red",
  "orange",
  "amber",
  "yellow",
  "lime",
  "green",
  "emerald",
  "teal",
  "cyan",
  "sky",
  "blue",
  "indigo",
  "violet",
  "purple",
  "fuchsia",
  "pink",
  "rose",
  "slate",
  "gray",
  "zinc",
  "neutral",
  "stone",
  "mauve",
  "olive",
  "mist",
  "taupe",
] as const;

export const THEME_PALETTES = ["default", ...TAILWIND_PALETTES] as const;

export const APPEARANCE_MODES = ["light", "dark", "system"] as const;

export type TailwindPalette = (typeof TAILWIND_PALETTES)[number];
export type ThemePalette = (typeof THEME_PALETTES)[number];
export type AppearanceMode = (typeof APPEARANCE_MODES)[number];
export type ResolvedAppearance = "light" | "dark";

export type ThemePreference = {
  palette: ThemePalette;
  mode: AppearanceMode;
  appearance: ResolvedAppearance;
};

export const DEFAULT_THEME: ThemePreference = {
  palette: "default",
  mode: "dark",
  appearance: "dark",
};

export function isThemePalette(value: string | null): value is ThemePalette {
  return THEME_PALETTES.includes(value as ThemePalette);
}

export function isAppearanceMode(value: string | null): value is AppearanceMode {
  return APPEARANCE_MODES.includes(value as AppearanceMode);
}

export function resolveAppearance(mode: AppearanceMode): ResolvedAppearance {
  if (mode !== "system") {
    return mode;
  }

  if (typeof window === "undefined") {
    return "dark";
  }

  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

export function readThemePreference(): ThemePreference {
  if (typeof window === "undefined") {
    return DEFAULT_THEME;
  }

  try {
    const storedPalette = localStorage.getItem(PALETTE_STORAGE_KEY);
    const storedMode = localStorage.getItem(APPEARANCE_STORAGE_KEY);
    const palette = isThemePalette(storedPalette) ? storedPalette : "default";
    const mode = isAppearanceMode(storedMode) ? storedMode : "dark";

    return {
      palette,
      mode,
      appearance: resolveAppearance(mode),
    };
  } catch {
    return DEFAULT_THEME;
  }
}

export function applyThemePreference(preference: ThemePreference) {
  const root = document.documentElement;
  root.setAttribute("data-palette", preference.palette);
  root.setAttribute("data-appearance", preference.appearance);
  root.setAttribute("data-theme-mode", preference.mode);
  root.style.colorScheme = preference.appearance;
}

export function persistThemePreference(
  palette: ThemePalette,
  mode: AppearanceMode,
) {
  const preference: ThemePreference = {
    palette,
    mode,
    appearance: resolveAppearance(mode),
  };

  try {
    localStorage.setItem(PALETTE_STORAGE_KEY, palette);
    localStorage.setItem(APPEARANCE_STORAGE_KEY, mode);
  } catch {
    // Ignore private-mode storage failures and still apply the theme.
  }

  applyThemePreference(preference);
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  return preference;
}

export const THEME_INIT_SCRIPT = `(function(){try{var palettes=${JSON.stringify(THEME_PALETTES)};var palette=localStorage.getItem(${JSON.stringify(PALETTE_STORAGE_KEY)});if(palettes.indexOf(palette)===-1)palette="default";var mode=localStorage.getItem(${JSON.stringify(APPEARANCE_STORAGE_KEY)})||"dark";if(mode!=="light"&&mode!=="dark"&&mode!=="system")mode="dark";var appearance=mode==="system"?(window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"):mode;var root=document.documentElement;root.setAttribute("data-palette",palette);root.setAttribute("data-appearance",appearance);root.setAttribute("data-theme-mode",mode);root.style.colorScheme=appearance;}catch(e){}})();`;
