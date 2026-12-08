import {
  TONE_SWEEP_PALETTES,
  flushToneCssTransitions,
  toneSweepFrom,
  toneUpstreamSweepPage,
} from "@registry/systems/brands/tone/modules/glass-liquid";
import { useRouter, useRouterState } from "@tanstack/react-router";
import type { Locale, SystemSceneId } from "@tonenote/core";
import * as React from "react";
import { buildLocalizedHref, resolveLocaleFromLocation } from "@/lib/locale-url";

export type SiteColorMode = "light" | "dark";

const MODE_STORAGE_KEY = "tonenote-color-mode";

function readStoredMode(): SiteColorMode | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(MODE_STORAGE_KEY);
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

/** Exact glimm theme-turn parameters matching bilalgursen/liquid-glass site/theme.ts. */
const THEME_TURN_TUNE = {
  look: "band" as const,
  gather: 620,
  hold: 1,
  strike: 1,
  snap: 440,
  release: 220,
  run: 2700,
  tight: 28,
  curve: 0.12,
  alpha: 1.1,
  brightness: 1.15,
  dim: 1.15,
  swell: 0.15,
  tones: 0,
  soft: 1.2,
  dusk: 0.09,
};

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
    themeColorMeta.setAttribute("content", mode === "dark" ? "#08090a" : "#fbfbfc");
  }
  if (persist) {
    try {
      window.localStorage.setItem(MODE_STORAGE_KEY, mode);
    } catch {
      // Ignore storage write failures.
    }
  }
  if (typeof ResizeObserver !== "undefined") {
    const swap = new ResizeObserver(() => {
      swap.disconnect();
      flushToneCssTransitions();
    });
    swap.observe(root);
  }
}

interface GalleryContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  mode: SiteColorMode;
  setMode: (mode: SiteColorMode) => void;
  toggleMode: (anchor?: HTMLElement | null) => void;
  cjkEnabled: boolean;
  setCjkEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  deliverySystemSlug: string | null;
  deliveryInitialScene: SystemSceneId | null;
  openDeliveryFor: (slug: string, sceneId?: SystemSceneId) => void;
  closeDelivery: () => void;
  galleryToolbarHost: HTMLElement | null;
  setGalleryToolbarHost: React.Dispatch<React.SetStateAction<HTMLElement | null>>;
  pinnedCompareSlugs: readonly string[];
  togglePinCompare: (slug: string) => void;
  unpinCompare: (slug: string) => void;
  swapPinnedCompare: () => void;
  clearPinnedCompare: () => void;
  compareDrawerOpen: boolean;
  openCompareDrawer: () => void;
  closeCompareDrawer: () => void;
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
  const [cjkEnabled, setCjkEnabled] = React.useState<boolean>(true);
  const [deliverySystemSlug, setDeliverySystemSlug] = React.useState<string | null>(null);
  const [deliveryInitialScene, setDeliveryInitialScene] = React.useState<SystemSceneId | null>(
    null
  );
  const [galleryToolbarHost, setGalleryToolbarHost] = React.useState<HTMLElement | null>(null);
  const [pinnedCompareSlugs, setPinnedCompareSlugs] = React.useState<string[]>([]);
  const [compareDrawerOpen, setCompareDrawerOpen] = React.useState<boolean>(false);

  React.useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }, [locale]);

  React.useEffect(() => {
    applyModeToDocument(mode, hasExplicitMode);
  }, [hasExplicitMode, mode]);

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

  const setMode = React.useCallback((nextMode: SiteColorMode) => {
    setHasExplicitMode(true);
    setModeState(nextMode);
  }, []);

  const toggleMode = React.useCallback((anchor?: HTMLElement | null) => {
    const nextMode: SiteColorMode = modeRef.current === "dark" ? "light" : "dark";
    const commit = () => {
      applyModeToDocument(nextMode, true);
      setHasExplicitMode(true);
      setModeState(nextMode);
    };
    if (anchor && typeof document !== "undefined") {
      const { at, keep, above } = toneSweepFrom(anchor, "center");
      const played = toneUpstreamSweepPage({
        at,
        keep,
        above,
        from: "top",
        colors: null,
        tune: {
          ...THEME_TURN_TUNE,
          palette: nextMode === "dark" ? TONE_SWEEP_PALETTES.toDark : TONE_SWEEP_PALETTES.toLight,
        },
        work: Promise.resolve(),
        change: commit,
      });
      if (!played) commit();
      return;
    }
    commit();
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

  const togglePinCompare = React.useCallback((slug: string) => {
    setPinnedCompareSlugs((prev) => {
      if (prev.includes(slug)) {
        const next = prev.filter((item) => item !== slug);
        if (next.length < 2) setCompareDrawerOpen(false);
        return next;
      }
      if (prev.length >= 2) {
        return [prev[1], slug];
      }
      return [...prev, slug];
    });
  }, []);

  const unpinCompare = React.useCallback((slug: string) => {
    setPinnedCompareSlugs((prev) => {
      const next = prev.filter((item) => item !== slug);
      if (next.length < 2) setCompareDrawerOpen(false);
      return next;
    });
  }, []);

  const swapPinnedCompare = React.useCallback(() => {
    setPinnedCompareSlugs((prev) => (prev.length === 2 ? [prev[1], prev[0]] : prev));
  }, []);

  const clearPinnedCompare = React.useCallback(() => {
    setPinnedCompareSlugs([]);
    setCompareDrawerOpen(false);
  }, []);

  const openCompareDrawer = React.useCallback(() => {
    setCompareDrawerOpen(true);
  }, []);

  const closeCompareDrawer = React.useCallback(() => {
    setCompareDrawerOpen(false);
  }, []);

  const value = React.useMemo<GalleryContextValue>(
    () => ({
      locale,
      setLocale,
      mode,
      setMode,
      toggleMode,
      cjkEnabled,
      setCjkEnabled,
      deliverySystemSlug,
      deliveryInitialScene,
      openDeliveryFor,
      closeDelivery,
      galleryToolbarHost,
      setGalleryToolbarHost,
      pinnedCompareSlugs,
      togglePinCompare,
      unpinCompare,
      swapPinnedCompare,
      clearPinnedCompare,
      compareDrawerOpen,
      openCompareDrawer,
      closeCompareDrawer,
    }),
    [
      cjkEnabled,
      clearPinnedCompare,
      closeCompareDrawer,
      closeDelivery,
      compareDrawerOpen,
      deliveryInitialScene,
      deliverySystemSlug,
      galleryToolbarHost,
      locale,
      mode,
      openCompareDrawer,
      openDeliveryFor,
      pinnedCompareSlugs,
      setLocale,
      setMode,
      swapPinnedCompare,
      toggleMode,
      togglePinCompare,
      unpinCompare,
    ]
  );

  return <GalleryContext.Provider value={value}>{children}</GalleryContext.Provider>;
}

export function useGallery(): GalleryContextValue {
  const ctx = React.useContext(GalleryContext);
  if (!ctx) throw new Error("useGallery must be used within GalleryProvider");
  return ctx;
}
