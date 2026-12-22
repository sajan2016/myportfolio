"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { Check, Monitor, Moon, Palette, Sun } from "lucide-react";
import {
  APPEARANCE_MODES,
  DEFAULT_THEME,
  persistThemePreference,
  readThemePreference,
  TAILWIND_PALETTES,
  THEME_CHANGE_EVENT,
  THEME_PALETTES,
  type AppearanceMode,
  type ThemePalette,
  type ThemePreference,
} from "@/lib/theme";
import { cn } from "@/lib/utils";

const appearanceIcons = {
  light: Sun,
  dark: Moon,
  system: Monitor,
} as const;

function subscribe(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: light)");
  media.addEventListener("change", onStoreChange);
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(THEME_CHANGE_EVENT, onStoreChange);

  return () => {
    media.removeEventListener("change", onStoreChange);
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(THEME_CHANGE_EVENT, onStoreChange);
  };
}

function getSnapshot() {
  return JSON.stringify(readThemePreference());
}

function getServerSnapshot() {
  return JSON.stringify(DEFAULT_THEME);
}

function paletteSwatch(palette: ThemePalette) {
  if (palette === "default") {
    return "#8b7cff";
  }

  return `var(--color-${palette}-500)`;
}

function formatPaletteLabel(palette: ThemePalette) {
  return palette.charAt(0).toUpperCase() + palette.slice(1);
}

export function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const theme = JSON.parse(snapshot) as ThemePreference;

  useEffect(() => {
    if (!open) {
      return;
    }

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const setPalette = (palette: ThemePalette) => {
    persistThemePreference(palette, theme.mode);
  };

  const setMode = (mode: AppearanceMode) => {
    persistThemePreference(theme.palette, mode);
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        className="inline-flex size-10 items-center justify-center rounded-lg border border-hairline text-ink transition-colors hover:border-accent/50 hover:bg-overlay"
        aria-expanded={open}
        aria-controls={panelId}
        aria-haspopup="dialog"
        onClick={() => setOpen((value) => !value)}
      >
        <Palette className="size-4" aria-hidden="true" />
        <span className="sr-only">Change theme</span>
      </button>

      {open ? (
        <div
          id={panelId}
          role="dialog"
          aria-label="Theme options"
          className="absolute right-0 z-[60] mt-2 w-[min(20.5rem,calc(100vw-2rem))] rounded-2xl border border-line bg-navy-900 p-3 shadow-glow"
        >
          <p className="px-1 text-xs font-medium uppercase tracking-[0.16em] text-muted">
            Appearance
          </p>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {APPEARANCE_MODES.map((mode) => {
              const Icon = appearanceIcons[mode];
              const selected = theme.mode === mode;

              return (
                <button
                  key={mode}
                  type="button"
                  className={cn(
                    "inline-flex items-center justify-center gap-1.5 rounded-lg border px-2 py-2 text-xs capitalize transition-colors",
                    selected
                      ? "border-accent/60 bg-accent/10 text-ink"
                      : "border-hairline text-muted hover:border-accent/40 hover:text-ink",
                  )}
                  aria-pressed={selected}
                  onClick={() => setMode(mode)}
                >
                  <Icon className="size-3.5" aria-hidden="true" />
                  {mode}
                </button>
              );
            })}
          </div>

          <p className="mt-3 px-1 text-xs font-medium uppercase tracking-[0.16em] text-muted">
            Tailwind themes
          </p>
          <div className="mt-2 grid max-h-64 grid-cols-2 gap-1.5 overflow-y-auto pr-1">
            {THEME_PALETTES.map((palette) => {
              const selected = theme.palette === palette;

              return (
                <button
                  key={palette}
                  type="button"
                  className={cn(
                    "flex items-center gap-2 rounded-lg border px-2 py-1.5 text-left text-xs transition-colors",
                    selected
                      ? "border-accent/60 bg-accent/10 text-ink"
                      : "border-hairline text-muted hover:border-accent/40 hover:text-ink",
                  )}
                  aria-pressed={selected}
                  onClick={() => setPalette(palette)}
                >
                  <span
                    className="size-3.5 shrink-0 rounded-full border border-hairline"
                    style={{ backgroundColor: paletteSwatch(palette) }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{formatPaletteLabel(palette)}</span>
                  {selected ? (
                    <Check className="ml-auto size-3.5 text-accent" aria-hidden="true" />
                  ) : null}
                </button>
              );
            })}
          </div>
          <p className="sr-only">
            {TAILWIND_PALETTES.length} Tailwind color themes are available.
          </p>
        </div>
      ) : null}
    </div>
  );
}
