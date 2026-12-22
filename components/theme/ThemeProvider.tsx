"use client";

import { useLayoutEffect } from "react";
import {
  applyThemePreference,
  hasStoredAppearancePreference,
  msUntilNextScheduledAppearance,
  readThemePreference,
  THEME_CHANGE_EVENT,
} from "@/lib/theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useLayoutEffect(() => {
    let timeoutId = 0;

    const syncTheme = () => {
      applyThemePreference(readThemePreference());
    };

    const scheduleNextAppearance = () => {
      window.clearTimeout(timeoutId);

      if (hasStoredAppearancePreference()) {
        return;
      }

      timeoutId = window.setTimeout(() => {
        syncTheme();
        window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
        scheduleNextAppearance();
      }, msUntilNextScheduledAppearance());
    };

    const syncAndSchedule = () => {
      syncTheme();
      scheduleNextAppearance();
    };

    syncAndSchedule();

    const media = window.matchMedia("(prefers-color-scheme: light)");
    media.addEventListener("change", syncTheme);
    window.addEventListener("storage", syncAndSchedule);
    window.addEventListener(THEME_CHANGE_EVENT, syncAndSchedule);
    document.addEventListener("visibilitychange", syncAndSchedule);

    return () => {
      window.clearTimeout(timeoutId);
      media.removeEventListener("change", syncTheme);
      window.removeEventListener("storage", syncAndSchedule);
      window.removeEventListener(THEME_CHANGE_EVENT, syncAndSchedule);
      document.removeEventListener("visibilitychange", syncAndSchedule);
    };
  }, []);

  return children;
}
