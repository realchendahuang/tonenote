import { useRouter, useRouterState } from "@tanstack/react-router";
import {
  deriveToneOklchTheme,
  type DerivedToneTheme,
  type Locale,
  type SystemSceneId,
  type ToneThemeConfig,
} from "@tonenote/core";
import * as React from "react";
import { buildLocalizedHref, resolveLocaleFromLocation } from "@/lib/locale-url";

export type SiteColorMode = "light" | "dark";

const MODE_STORAGE_KEY = "tone-ui-color-mode";
const LEGACY_MODE_STORAGE_KEY = "tonenote-color-mode";
const THEME_STORAGE_KEY = "tone-ui-theme-config";

export const DEFAULT_TONE_THEME_CONFIG: Required<ToneThemeConfig> = {
  accent: "terracotta",
  tint: "pure",
  radius: "balanced",
  surface: "glass",
  fontSize: "15",
  density: "default",
  motion: "fluid",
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
        tint:
          parsed.tint === "subtle" || parsed.tint === "warm"
            ? parsed.tint
            : DEFAULT_TONE_THEME_CONFIG.tint,
        radius:
          parsed.radius === "sharp" || parsed.radius === "soft"
            ? parsed.radius
            : DEFAULT_TONE_THEME_CONFIG.radius,
        surface: parsed.surface === "solid" ? "solid" : "glass",
        fontSize:
          parsed.fontSize === "13" || parsed.fontSize === "14" || parsed.fontSize === "16"
            ? parsed.fontSize
            : "15",
        density:
          parsed.density === "compact" || parsed.density === "spacious"
            ? parsed.density
            : "default",
        motion: parsed.motion === "crisp" || parsed.motion === "instant" ? parsed.motion : "fluid",
      };
    }
  } catch {
    // Ignore malformed stored theme.
  }
  return DEFAULT_TONE_THEME_CONFIG;
}

const THEME_MANAGED_VARS = [
  "--tone-bg",
  "--tone-canvas-base",
  "--tone-bg-stage",
  "--tone-bg-recessed",
  "--tone-bg-sidebar",
  "--tone-bg-subtle",
  "--tone-bg-surface",
  "--tone-bg-card",
  "--tone-bg-elevated",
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
  "--tone-ui-font-size",
  "--tone-radius-xs",
  "--tone-radius-sm",
  "--tone-radius-md",
  "--tone-radius-lg",
  "--tone-radius-xl",
  "--tone-radius-2xl",
  "--tone-radius-3xl",
  "--tone-corner-shape",
  "--tone-corner-smoothing",
  "--tone-row-py",
  "--tone-card-p",
  "--tone-control-h",
  "--tone-control-h-sm",
  "--tone-control-h-md",
  "--tone-control-h-lg",
  "--tone-dur-instant",
  "--tone-dur-micro",
  "--tone-dur-control",
  "--tone-dur-surface",
  "--tone-dur-sheet",
  "--tone-dur-spring",
  "--site-bg",
  "--site-stage",
  "--site-muted",
  "--site-surface",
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
    root.removeAttribute("data-tone-font-size");
    root.removeAttribute("data-tone-density");
    root.removeAttribute("data-tone-surface");
    root.removeAttribute("data-tone-motion");
    root.removeAttribute("data-tone-tint");
    root.removeAttribute("data-tone-radius");
    return;
  }

  const activeVars =
    mode === "dark" ? { ...derived.lightVars, ...derived.darkVars } : derived.lightVars;
  for (const [k, v] of Object.entries(activeVars)) {
    root.style.setProperty(k, v);
  }
  // Keep site shell tokens synchronized with the chosen Tone UI OKLCH theme
  root.style.setProperty("--site-bg", activeVars["--tone-bg"]);
  root.style.setProperty("--site-stage", activeVars["--tone-bg-stage"]);
  root.style.setProperty("--site-muted", activeVars["--tone-bg-subtle"]);
  root.style.setProperty("--site-surface", activeVars["--tone-bg-surface"]);
  root.style.setProperty("--site-brand", activeVars["--tone-accent"]);
  root.style.setProperty("--site-ring", activeVars["--tone-accent"]);

  const attrs = [
    "data-tone-font-size",
    "data-tone-density",
    "data-tone-surface",
    "data-tone-motion",
    "data-tone-tint",
    "data-tone-radius",
  ];
  for (const attr of attrs) {
    const val = derived.htmlAttributes[attr];
    if (val) root.setAttribute(attr, val);
    else root.removeAttribute(attr);
  }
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
    () =>
      themeConfig.accent !== DEFAULT_TONE_THEME_CONFIG.accent ||
      themeConfig.tint !== DEFAULT_TONE_THEME_CONFIG.tint ||
      themeConfig.radius !== DEFAULT_TONE_THEME_CONFIG.radius ||
      themeConfig.surface !== DEFAULT_TONE_THEME_CONFIG.surface ||
      themeConfig.fontSize !== DEFAULT_TONE_THEME_CONFIG.fontSize ||
      themeConfig.density !== DEFAULT_TONE_THEME_CONFIG.density ||
      themeConfig.motion !== DEFAULT_TONE_THEME_CONFIG.motion,
    [themeConfig]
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
        ...prev,
        ...patch,
        surface:
          patch.surface !== undefined
            ? patch.surface === "solid"
              ? "solid"
              : "glass"
            : prev.surface,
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
    setHasExplicitMode(true);
    setModeState(nextMode);
  }, []);

  const toggleMode = React.useCallback((_anchor?: HTMLElement | null) => {
    const nextMode: SiteColorMode = modeRef.current === "dark" ? "light" : "dark";
    const commit = () => {
      applyModeToDocument(nextMode, true);
      setHasExplicitMode(true);
      setModeState(nextMode);
    };
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && typeof doc.startViewTransition === "function") {
      doc.startViewTransition(commit);
    } else {
      commit();
    }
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
