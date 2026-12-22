"use client";

import { useLayoutEffect } from "react";
import {
  applyThemePreference,
  readThemePreference,
  THEME_CHANGE_EVENT,
} from "@/lib/theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useLayoutEffect(() => {
    const syncTheme = () => {
      applyThemePreference(readThemePreference());
    };

    syncTheme();

    const media = window.matchMedia("(prefers-color-scheme: light)");
    media.addEventListener("change", syncTheme);
    window.addEventListener("storage", syncTheme);
    window.addEventListener(THEME_CHANGE_EVENT, syncTheme);

    return () => {
      media.removeEventListener("change", syncTheme);
      window.removeEventListener("storage", syncTheme);
      window.removeEventListener(THEME_CHANGE_EVENT, syncTheme);
    };
  }, []);

  return children;
}
