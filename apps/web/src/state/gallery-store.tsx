import { useRouter, useRouterState } from "@tanstack/react-router";
import {
  deriveToneOklchTheme,
  type DerivedToneTheme,
  type Locale,
  type SystemSceneId,
  type ToneThemeConfig,
} from "@tonenote/core";
import * as React from "react";
import { flushSync } from "react-dom";
import { buildLocalizedHref, resolveLocaleFromLocation } from "@/lib/locale-url";

export type SiteColorMode = "light" | "dark";

const MODE_STORAGE_KEY = "tone-ui-color-mode";
const LEGACY_MODE_STORAGE_KEY = "tonenote-color-mode";
const THEME_STORAGE_KEY = "tone-ui-theme-config";

export const DEFAULT_TONE_THEME_CONFIG: Required<ToneThemeConfig> = {
  accent: "terracotta",
};

function readStoredMode(): SiteColorMode | null {
  if (typeof window === "undefined") return null;
  try {
    const stored =
      window.localStorage.getItem(MODE_STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_MODE_STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
  } catch {
    // Ignore storage read failures in restricted environments.
  }
  return null;
}

function readInitialMode(): SiteColorMode {
  if (typeof window === "undefined") return "light";
  const stored = readStoredMode();
  if (stored) return stored;
  try {
    if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
  } catch {
    // Ignore matchMedia read failures.
  }
  return "light";
}

function readInitialThemeConfig(): Required<ToneThemeConfig> {
  if (typeof window === "undefined") return DEFAULT_TONE_THEME_CONFIG;
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ToneThemeConfig>;
      return {
        accent: parsed.accent || DEFAULT_TONE_THEME_CONFIG.accent,
      };
    }
  } catch {
    // Ignore malformed stored theme.
  }
  return DEFAULT_TONE_THEME_CONFIG;
}

const THEME_MANAGED_VARS = [
  "--tone-accent",
  "--tone-accent-solid",
  "--tone-accent-solid-hover",
  "--tone-accent-active",
  "--tone-ink-on-accent",
  "--tone-accent-hover",
  "--tone-accent-ink",
  "--tone-accent-soft",
  "--tone-accent-border",
  "--tone-control-accent",
  "--tone-bg-selected",
  "--tone-ring",
  "--tone-selection-bg",
  "--tone-chart-4",
  "--site-brand",
  "--site-ring",
] as const;

function applyThemeToDocument(
  derived: DerivedToneTheme,
  mode: SiteColorMode,
  isCustomized: boolean
) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (!isCustomized) {
    for (const key of THEME_MANAGED_VARS) {
      root.style.removeProperty(key);
    }
    return;
  }

  const activeVars =
    mode === "dark" ? { ...derived.lightVars, ...derived.darkVars } : derived.lightVars;
  for (const key of THEME_MANAGED_VARS) {
    if (key in activeVars) {
      root.style.setProperty(key, activeVars[key]);
    }
  }
  root.style.setProperty("--site-brand", activeVars["--tone-accent"]);
  root.style.setProperty("--site-ring", activeVars["--tone-accent"]);
}

function applyModeToDocument(mode: SiteColorMode, persist: boolean) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (mode === "dark") {
    root.setAttribute("data-tone-mode", "dark");
    root.setAttribute("data-theme", "dark");
    root.classList.add("dark");
    root.style.colorScheme = "dark";
  } else {
    root.removeAttribute("data-tone-mode");
    root.setAttribute("data-theme", "light");
    root.classList.remove("dark");
    root.style.colorScheme = "light";
  }
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", mode === "dark" ? "#111110" : "#fdfdfc");
  }
  if (persist) {
    try {
      window.localStorage.setItem(MODE_STORAGE_KEY, mode);
    } catch {
      // Ignore storage write failures.
    }
  }
}

function runWithoutColorTear(apply: () => void) {
  if (typeof document === "undefined") {
    apply();
    return;
  }
  const root = document.documentElement;
  root.classList.add("tone-theme-switching");
  apply();
  // Force synchronous style recalculation so every node updates in a single frame
  void root.offsetHeight;
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => {
      root.classList.remove("tone-theme-switching");
    });
  });
}

function transitionModeCleanly(commit: () => void) {
  if (typeof document === "undefined") {
    commit();
    return;
  }
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => {
      ready?: Promise<void>;
      finished?: Promise<void>;
    };
  };
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  if (!reduced && typeof doc.startViewTransition === "function") {
    const root = document.documentElement;
    root.classList.add("tone-theme-switching");
    let cleared = false;
    const clear = () => {
      if (cleared) return;
      cleared = true;
      root.classList.remove("tone-theme-switching");
    };
    const safetyTimer = window.setTimeout(clear, 260);
    const clearAll = () => {
      window.clearTimeout(safetyTimer);
      clear();
    };
    try {
      const vt = doc.startViewTransition(() => {
        flushSync(commit);
      });
      // Once the new-state snapshot is captured (`ready`), re-enable element transitions immediately.
      if (vt?.ready && typeof vt.ready.finally === "function") {
        void vt.ready.finally(clearAll);
      } else if (vt?.finished && typeof vt.finished.finally === "function") {
        void vt.finished.finally(clearAll);
      } else {
        window.requestAnimationFrame(() => window.requestAnimationFrame(clearAll));
      }
    } catch {
      commit();
      window.requestAnimationFrame(() => window.requestAnimationFrame(clearAll));
    }
  } else {
    runWithoutColorTear(commit);
  }
}

interface GalleryContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  mode: SiteColorMode;
  setMode: (mode: SiteColorMode) => void;
  toggleMode: (anchor?: HTMLElement | null) => void;
  themeConfig: Required<ToneThemeConfig>;
  derivedTheme: DerivedToneTheme;
  isThemeCustomized: boolean;
  updateThemeConfig: (patch: Partial<ToneThemeConfig>) => void;
  resetThemeConfig: () => void;
  cjkEnabled: boolean;
  setCjkEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  deliverySystemSlug: string | null;
  deliveryInitialScene: SystemSceneId | null;
  openDeliveryFor: (slug: string, sceneId?: SystemSceneId) => void;
  closeDelivery: () => void;
  galleryToolbarHost: HTMLElement | null;
  setGalleryToolbarHost: React.Dispatch<React.SetStateAction<HTMLElement | null>>;
}

const GalleryContext = React.createContext<GalleryContextValue | null>(null);

export function GalleryProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const location = useRouterState({
    select: (state) => ({
      pathname: state.location.pathname,
      searchStr: state.location.searchStr,
    }),
  });

  const locale = React.useMemo<Locale>(
    () => resolveLocaleFromLocation(location.pathname, location.searchStr),
    [location.pathname, location.searchStr]
  );

  const [mode, setModeState] = React.useState<SiteColorMode>(readInitialMode);
  const modeRef = React.useRef<SiteColorMode>(mode);
  modeRef.current = mode;
  const [hasExplicitMode, setHasExplicitMode] = React.useState<boolean>(
    () => readStoredMode() !== null
  );
  const [themeConfig, setThemeConfig] =
    React.useState<Required<ToneThemeConfig>>(readInitialThemeConfig);
  const [cjkEnabled, setCjkEnabled] = React.useState<boolean>(true);
  const [deliverySystemSlug, setDeliverySystemSlug] = React.useState<string | null>(null);
  const [deliveryInitialScene, setDeliveryInitialScene] = React.useState<SystemSceneId | null>(
    null
  );
  const [galleryToolbarHost, setGalleryToolbarHost] = React.useState<HTMLElement | null>(null);

  const derivedTheme = React.useMemo(() => deriveToneOklchTheme(themeConfig), [themeConfig]);
  const isThemeCustomized = React.useMemo(
    () => themeConfig.accent !== DEFAULT_TONE_THEME_CONFIG.accent,
    [themeConfig.accent]
  );

  React.useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }, [locale]);

  React.useEffect(() => {
    applyModeToDocument(mode, hasExplicitMode);
    applyThemeToDocument(derivedTheme, mode, isThemeCustomized);
  }, [derivedTheme, hasExplicitMode, isThemeCustomized, mode]);

  React.useEffect(() => {
    if (hasExplicitMode || typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event: MediaQueryListEvent) => {
      setModeState(event.matches ? "dark" : "light");
    };
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    }
    return undefined;
  }, [hasExplicitMode]);

  const updateThemeConfig = React.useCallback((patch: Partial<ToneThemeConfig>) => {
    setThemeConfig((prev) => {
      const next: Required<ToneThemeConfig> = {
        accent: patch.accent ?? prev.accent,
      };
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write failures.
      }
      return next;
    });
  }, []);

  const resetThemeConfig = React.useCallback(() => {
    setThemeConfig(DEFAULT_TONE_THEME_CONFIG);
    try {
      window.localStorage.removeItem(THEME_STORAGE_KEY);
    } catch {
      // Ignore storage failures.
    }
  }, []);

  const setMode = React.useCallback((nextMode: SiteColorMode) => {
    if (nextMode === modeRef.current) return;
    transitionModeCleanly(() => {
      applyModeToDocument(nextMode, true);
      setHasExplicitMode(true);
      setModeState(nextMode);
    });
  }, []);

  const toggleMode = React.useCallback((_anchor?: HTMLElement | null) => {
    const nextMode: SiteColorMode = modeRef.current === "dark" ? "light" : "dark";
    transitionModeCleanly(() => {
      applyModeToDocument(nextMode, true);
      setHasExplicitMode(true);
      setModeState(nextMode);
    });
  }, []);

  const setLocale = React.useCallback(
    (nextLocale: Locale) => {
      const targetHref = buildLocalizedHref(location.pathname, nextLocale, location.searchStr);
      void router.navigate({ href: targetHref });
    },
    [location.pathname, location.searchStr, router]
  );

  const openDeliveryFor = React.useCallback((slug: string, sceneId?: SystemSceneId) => {
    setDeliverySystemSlug(slug);
    setDeliveryInitialScene(sceneId ?? null);
  }, []);

  const closeDelivery = React.useCallback(() => {
    setDeliverySystemSlug(null);
    setDeliveryInitialScene(null);
  }, []);

  const value = React.useMemo<GalleryContextValue>(
    () => ({
      locale,
      setLocale,
      mode,
      setMode,
      toggleMode,
      themeConfig,
      derivedTheme,
      isThemeCustomized,
      updateThemeConfig,
      resetThemeConfig,
      cjkEnabled,
      setCjkEnabled,
      deliverySystemSlug,
      deliveryInitialScene,
      openDeliveryFor,
      closeDelivery,
      galleryToolbarHost,
      setGalleryToolbarHost,
    }),
    [
      cjkEnabled,
      closeDelivery,
      deliveryInitialScene,
      deliverySystemSlug,
      derivedTheme,
      galleryToolbarHost,
      isThemeCustomized,
      locale,
      mode,
      openDeliveryFor,
      resetThemeConfig,
      setLocale,
      setMode,
      themeConfig,
      toggleMode,
      updateThemeConfig,
    ]
  );

  return <GalleryContext.Provider value={value}>{children}</GalleryContext.Provider>;
}

export function useGallery(): GalleryContextValue {
  const ctx = React.useContext(GalleryContext);
  if (!ctx) throw new Error("useGallery must be used within GalleryProvider");
  return ctx;
}
