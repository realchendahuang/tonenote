import { ToneLocaleProvider } from "@registry/systems/brands/tone/modules/portal";
import { useRouter, useRouterState } from "@tanstack/react-router";
import {
  deriveToneOklchTheme,
  type DerivedToneTheme,
  type Locale,
  type SystemSceneId,
  type ToneCanvasId,
  type ToneThemeConfig,
} from "@tonenote/core";
import * as React from "react";
import { flushSync } from "react-dom";
import {
  buildLocalizedHref,
  getLocalizedAiRoute,
  resolveLocaleFromLocation,
} from "@/lib/locale-url";

export type SiteColorMode = "light" | "dark";

const MODE_STORAGE_KEY = "tone-ui-color-mode";
const LEGACY_MODE_STORAGE_KEY = "tonenote-color-mode";
const THEME_STORAGE_KEY = "tone-ui-theme-config";

export const DEFAULT_TONE_THEME_CONFIG: Required<ToneThemeConfig> = {
  accent: "terracotta",
  canvas: "sand",
};

function isCanvasId(v: string | null | undefined): v is ToneCanvasId {
  return v === "sand" || v === "neutral" || v === "slate" || v === "paper";
}

function readModeFromUrl(): SiteColorMode | null {
  if (typeof window === "undefined") return null;
  try {
    const m = new URLSearchParams(window.location.search).get("mode");
    if (m === "dark" || m === "light") return m;
  } catch {
    // Ignore URL parsing errors.
  }
  return null;
}

function readStoredMode(): SiteColorMode | null {
  if (typeof window === "undefined") return null;
  const fromUrl = readModeFromUrl();
  if (fromUrl) return fromUrl;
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
  let accent = DEFAULT_TONE_THEME_CONFIG.accent;
  let canvas: ToneCanvasId = DEFAULT_TONE_THEME_CONFIG.canvas;
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ToneThemeConfig>;
      if (parsed.accent) accent = parsed.accent;
      if (isCanvasId(parsed.canvas)) canvas = parsed.canvas;
    }
  } catch {
    // Ignore malformed stored theme.
  }
  try {
    const params = new URLSearchParams(window.location.search);
    const urlAccent = params.get("accent");
    const urlCanvas = params.get("canvas");
    if (urlAccent) accent = urlAccent;
    if (isCanvasId(urlCanvas)) canvas = urlCanvas;
  } catch {
    // Ignore malformed query string.
  }
  return { accent, canvas };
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
  "--tone-border",
  "--tone-border-strong",
  "--tone-ink",
  "--tone-ink-secondary",
  "--tone-ink-muted",
  "--tone-ink-faint",
  "--tone-primary",
  "--tone-primary-hover",
  "--tone-ink-on-primary",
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
  "--tone-success",
  "--tone-success-solid",
  "--tone-warning",
  "--tone-warning-solid",
  "--tone-danger",
  "--tone-danger-solid",
  "--tone-info",
  "--tone-info-solid",
  "--tone-ai",
  "--tone-ai-solid",
  "--tone-chart-4",
  "--site-bg",
  "--site-fg",
  "--site-muted-fg",
  "--site-faint",
  "--site-stage",
  "--site-muted",
  "--site-surface",
  "--site-border",
  "--site-border-strong",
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
  root.style.setProperty("--site-bg", activeVars["--tone-bg"]);
  root.style.setProperty("--site-fg", activeVars["--tone-ink"]);
  root.style.setProperty("--site-muted-fg", activeVars["--tone-ink-muted"]);
  root.style.setProperty("--site-faint", activeVars["--tone-ink-faint"]);
  root.style.setProperty("--site-stage", activeVars["--tone-bg-stage"]);
  root.style.setProperty("--site-muted", activeVars["--tone-bg-stage"]);
  root.style.setProperty("--site-surface", activeVars["--tone-bg-surface"]);
  root.style.setProperty("--site-border", activeVars["--tone-border"]);
  root.style.setProperty("--site-border-strong", activeVars["--tone-border-strong"]);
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
    delete root.dataset.toneNavDir;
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
  previewThemeConfig: (patch: Partial<ToneThemeConfig> | null) => void;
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
  const [cjkEnabled, setCjkEnabled] = React.useState<boolean>(() => locale === "zh");
  const [deliverySystemSlug, setDeliverySystemSlug] = React.useState<string | null>(null);
  const [deliveryInitialScene, setDeliveryInitialScene] = React.useState<SystemSceneId | null>(
    null
  );
  const [galleryToolbarHost, setGalleryToolbarHost] = React.useState<HTMLElement | null>(null);

  const derivedTheme = React.useMemo(() => deriveToneOklchTheme(themeConfig), [themeConfig]);
  const isThemeCustomized = React.useMemo(
    () =>
      themeConfig.accent !== DEFAULT_TONE_THEME_CONFIG.accent ||
      themeConfig.canvas !== DEFAULT_TONE_THEME_CONFIG.canvas,
    [themeConfig.accent, themeConfig.canvas]
  );

  React.useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
    setCjkEnabled(locale === "zh");

    // On non-Apple desktops (Windows/Linux lacking native PingFang SC), lazily load unicode-range
    // sliced Noto Sans SC (400/500/600) only when viewing Chinese so English & macOS pay 0 KB / 0 ms.
    if (locale === "zh" && typeof document !== "undefined" && typeof navigator !== "undefined") {
      const ua = navigator.userAgent || "";
      const isApple = /Mac OS X|Macintosh|iPhone|iPad|iPod/i.test(ua);
      const linkId = "tone-cjk-webfont";
      if (!isApple && !document.getElementById(linkId)) {
        const link = document.createElement("link");
        link.id = linkId;
        link.rel = "stylesheet";
        link.href =
          "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600&display=swap";
        document.head.appendChild(link);
      }
    }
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
        canvas: patch.canvas ?? prev.canvas,
      };
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage write failures.
      }
      return next;
    });
  }, []);

  const previewThemeConfig = React.useCallback(
    (patch: Partial<ToneThemeConfig> | null) => {
      if (!patch) {
        applyThemeToDocument(derivedTheme, modeRef.current, isThemeCustomized);
        return;
      }
      const next: Required<ToneThemeConfig> = {
        accent: patch.accent ?? themeConfig.accent,
        canvas: patch.canvas ?? themeConfig.canvas,
      };
      const previewDerived = deriveToneOklchTheme(next);
      const previewCustomized =
        next.accent !== DEFAULT_TONE_THEME_CONFIG.accent ||
        next.canvas !== DEFAULT_TONE_THEME_CONFIG.canvas;
      applyThemeToDocument(previewDerived, modeRef.current, previewCustomized);
    },
    [derivedTheme, isThemeCustomized, themeConfig.accent, themeConfig.canvas]
  );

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

  const openDeliveryFor = React.useCallback(
    (_slug: string, _sceneId?: SystemSceneId) => {
      void router.navigate({ to: getLocalizedAiRoute(locale) });
    },
    [locale, router]
  );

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
      previewThemeConfig,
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
      previewThemeConfig,
      resetThemeConfig,
      setLocale,
      setMode,
      themeConfig,
      toggleMode,
      updateThemeConfig,
    ]
  );

  return (
    <GalleryContext.Provider value={value}>
      <ToneLocaleProvider locale={locale}>{children}</ToneLocaleProvider>
    </GalleryContext.Provider>
  );
}

export function useGallery(): GalleryContextValue {
  const ctx = React.useContext(GalleryContext);
  if (!ctx) throw new Error("useGallery must be used within GalleryProvider");
  return ctx;
}
