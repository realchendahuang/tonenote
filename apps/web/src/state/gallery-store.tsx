import { ToneLocaleProvider } from "@registry/systems/brands/tone/modules/portal";
import { useRouter, useRouterState } from "@tanstack/react-router";
import {
  clampToneGlass,
  DEFAULT_TONE_GLASS,
  deriveToneOklchTheme,
  getToneLocaleMeta,
  resolveToneFontPreset,
  TONE_FONT_PRESETS,
  TONE_SPECIMEN_LATIN_CSS_HREF,
  type DerivedToneTheme,
  type Locale,
  type ToneCanvasId,
  type ToneDensityId,
  type ToneFontPresetId,
  type ToneFontSizeId,
  type ToneFontWeightId,
  type ToneLocaleDescriptor,
  type ToneRadiusId,
  type ToneThemeConfig,
} from "@tonenote/core";
import * as React from "react";
import { flushSync } from "react-dom";
import {
  ContentLocaleProvider,
  ensureSiteMessages,
  isChineseLocale,
  subscribeContentDictionaries,
  subscribeSiteMessages,
} from "@/lib/i18n";
import { buildLocalizedHref, resolveLocaleFromLocation } from "@/lib/locale-url";
import { useIsomorphicLayoutEffect } from "@/lib/use-isomorphic-layout-effect";
import { ensureRouteContentLocales } from "@/routes/route-loaders";

export type SiteColorMode = "light" | "dark";

const MODE_STORAGE_KEY = "tone-ui-color-mode";
const LEGACY_MODE_STORAGE_KEY = "tonenote-color-mode";
const THEME_STORAGE_KEY = "tone-ui-theme-config";
const LOCALE_STORAGE_KEY = "tonenote-locale";

export const DEFAULT_TONE_THEME_CONFIG: Required<ToneThemeConfig> = {
  accent: "obsidian",
  canvas: "neutral",
  font: "misans",
  fontSize: "15",
  density: "default",
  fontWeight: "normal",
  radius: "md",
  glass: DEFAULT_TONE_GLASS,
};

function isCanvasId(v: string | null | undefined): v is ToneCanvasId {
  return v === "sand" || v === "neutral" || v === "slate" || v === "paper";
}

function isFontPresetId(v: string | null | undefined): v is ToneFontPresetId {
  return v === "misans" || v === "harmony" || v === "oppo" || v === "system";
}

function isFontSizeId(v: string | null | undefined): v is ToneFontSizeId {
  return (
    v === "12" ||
    v === "13" ||
    v === "14" ||
    v === "15" ||
    v === "16" ||
    v === "17" ||
    v === "18" ||
    v === "19" ||
    v === "20"
  );
}

function isDensityId(v: string | null | undefined): v is ToneDensityId {
  return v === "compact" || v === "default" || v === "spacious";
}

function isFontWeightId(v: string | null | undefined): v is ToneFontWeightId {
  return v === "light" || v === "normal" || v === "bold";
}

function isRadiusId(v: string | null | undefined): v is ToneRadiusId {
  return v === "none" || v === "sm" || v === "md" || v === "lg" || v === "full";
}

function parseGlassLevel(v: unknown): number | null {
  if (typeof v === "number" && Number.isFinite(v)) {
    return clampToneGlass(v);
  }
  if (typeof v === "string" && v.trim() !== "") {
    const n = Number(v);
    if (Number.isFinite(n)) return clampToneGlass(n);
  }
  return null;
}

function isThemeConfigCustomized(config: Required<ToneThemeConfig>): boolean {
  return (
    config.accent !== DEFAULT_TONE_THEME_CONFIG.accent ||
    config.canvas !== DEFAULT_TONE_THEME_CONFIG.canvas ||
    config.font !== DEFAULT_TONE_THEME_CONFIG.font ||
    config.fontSize !== DEFAULT_TONE_THEME_CONFIG.fontSize ||
    config.density !== DEFAULT_TONE_THEME_CONFIG.density ||
    config.fontWeight !== DEFAULT_TONE_THEME_CONFIG.fontWeight ||
    config.radius !== DEFAULT_TONE_THEME_CONFIG.radius ||
    config.glass !== DEFAULT_TONE_THEME_CONFIG.glass
  );
}

function ensureStylesheetLink(linkId: string, href: string) {
  if (typeof document === "undefined") return;
  const existing = document.getElementById(linkId) as HTMLLinkElement | null;
  if (existing) {
    if (existing.rel !== "stylesheet") {
      existing.rel = "stylesheet";
    }
    if (existing.media && existing.media !== "all") {
      existing.media = "all";
    }
    return;
  }
  const link = document.createElement("link");
  link.id = linkId;
  link.rel = "stylesheet";
  link.href = href;
  document.head.appendChild(link);
}

function ensureCjkFontStylesheet(fontId: ToneFontPresetId) {
  const preset = resolveToneFontPreset(fontId);
  if (!preset.cssHref) return;
  const linkId = preset.id === "misans" ? "tone-cjk-webfont" : `tone-cjk-webfont-${preset.id}`;
  ensureStylesheetLink(linkId, preset.cssHref);
}

/**
 * Loads every curated CJK stylesheet plus the isolated native-Latin specimen sheet on demand so
 * each row in the Font Studio renders authentically in its own typeface (browsers only download
 * the small unicode-range woff2 slices actually used by the preview glyphs).
 */
export function preloadFontPresetStylesheets() {
  if (typeof document === "undefined") return;
  for (const preset of TONE_FONT_PRESETS) {
    if (preset.cssHref) {
      ensureCjkFontStylesheet(preset.id);
    }
  }
  ensureStylesheetLink("tone-specimen-latin-webfont", TONE_SPECIMEN_LATIN_CSS_HREF);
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
  let font: ToneFontPresetId = DEFAULT_TONE_THEME_CONFIG.font;
  let fontSize: ToneFontSizeId = DEFAULT_TONE_THEME_CONFIG.fontSize;
  let density: ToneDensityId = DEFAULT_TONE_THEME_CONFIG.density;
  let fontWeight: ToneFontWeightId = DEFAULT_TONE_THEME_CONFIG.fontWeight;
  let radius: ToneRadiusId = DEFAULT_TONE_THEME_CONFIG.radius;
  let glass: number = DEFAULT_TONE_THEME_CONFIG.glass;
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ToneThemeConfig>;
      if (parsed.accent) accent = parsed.accent;
      if (isCanvasId(parsed.canvas)) canvas = parsed.canvas;
      if (isFontPresetId(parsed.font)) font = parsed.font;
      if (isFontSizeId(parsed.fontSize)) fontSize = parsed.fontSize;
      if (isDensityId(parsed.density)) density = parsed.density;
      if (isFontWeightId(parsed.fontWeight)) fontWeight = parsed.fontWeight;
      if (isRadiusId(parsed.radius)) radius = parsed.radius;
      const parsedGlass = parseGlassLevel(parsed.glass);
      if (parsedGlass !== null) glass = parsedGlass;
    }
  } catch {
    // Ignore malformed stored theme.
  }
  try {
    const params = new URLSearchParams(window.location.search);
    const urlAccent = params.get("accent");
    const urlCanvas = params.get("canvas");
    const urlFont = params.get("font");
    const urlSize = params.get("size");
    const urlDensity = params.get("density");
    const urlWeight = params.get("weight");
    const urlRadius = params.get("radius");
    const urlGlass = parseGlassLevel(params.get("glass"));
    if (urlAccent) accent = urlAccent;
    if (isCanvasId(urlCanvas)) canvas = urlCanvas;
    if (isFontPresetId(urlFont)) font = urlFont;
    if (isFontSizeId(urlSize)) fontSize = urlSize;
    if (isDensityId(urlDensity)) density = urlDensity;
    if (isFontWeightId(urlWeight)) fontWeight = urlWeight;
    if (isRadiusId(urlRadius)) radius = urlRadius;
    if (urlGlass !== null) glass = urlGlass;
  } catch {
    // Ignore malformed query string.
  }
  return { accent, canvas, font, fontSize, density, fontWeight, radius, glass };
}

function clearThemeUrlParams(keys: readonly string[]) {
  if (typeof window === "undefined" || keys.length === 0) return;
  try {
    const url = new URL(window.location.href);
    let changed = false;
    for (const key of keys) {
      if (url.searchParams.has(key)) {
        url.searchParams.delete(key);
        changed = true;
      }
    }
    if (changed) {
      window.history.replaceState(
        window.history.state,
        "",
        `${url.pathname}${url.search}${url.hash}`
      );
    }
  } catch {
    // Ignore history API failures in restricted environments.
  }
}

const ALL_THEME_URL_KEYS = [
  "accent",
  "canvas",
  "font",
  "size",
  "density",
  "weight",
  "radius",
  "glass",
] as const;

function mapThemePatchToUrlKeys(patch: Partial<ToneThemeConfig>): string[] {
  const keys: string[] = [];
  if (patch.accent !== undefined) keys.push("accent");
  if (patch.canvas !== undefined) keys.push("canvas");
  if (patch.font !== undefined) keys.push("font");
  if (patch.fontSize !== undefined) keys.push("size");
  if (patch.density !== undefined) keys.push("density");
  if (patch.fontWeight !== undefined) keys.push("weight");
  if (patch.radius !== undefined) keys.push("radius");
  if (patch.glass !== undefined) keys.push("glass");
  return keys;
}

const DYNAMIC_THEME_STYLE_ID = "tone-dynamic-theme";

function buildDynamicThemeCss(derived: DerivedToneTheme): string {
  // Single source of truth: reuse `deriveToneOklchTheme().css` verbatim inside `@layer components`
  // so live site rendering matches Theme Studio "Copy CSS" and `/r/tone/theme.json` 1:1
  // while preserving `tokens.css` `@media print` and `@media (prefers-contrast: more)` cascades.
  return `@layer components {\n${derived.css}\n}`;
}

function resolveThemeColor(
  derived: DerivedToneTheme,
  mode: SiteColorMode,
  isCustomized: boolean
): string {
  if (!isCustomized) {
    return mode === "dark" ? "#0a0a0b" : "#ffffff";
  }
  const activeVars = mode === "dark" ? derived.darkVars : derived.lightVars;
  return activeVars["--tone-bg"] ?? (mode === "dark" ? "#0a0a0b" : "#ffffff");
}

function syncThemeColorMeta(derived: DerivedToneTheme, mode: SiteColorMode, isCustomized: boolean) {
  if (typeof document === "undefined") return;
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", resolveThemeColor(derived, mode, isCustomized));
  }
}

function syncDisplayAttrsToRoot(derived: DerivedToneTheme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (derived.fontSize === "15") {
    root.removeAttribute("data-tone-font-size");
  } else {
    root.setAttribute("data-tone-font-size", derived.fontSize);
  }
  if (derived.density === "default") {
    root.removeAttribute("data-tone-density");
  } else {
    root.setAttribute("data-tone-density", derived.density);
  }
  if (derived.fontWeight === "normal") {
    root.removeAttribute("data-tone-font-weight");
  } else {
    root.setAttribute("data-tone-font-weight", derived.fontWeight);
  }
  if (derived.radius === "md") {
    root.removeAttribute("data-tone-radius");
  } else {
    root.setAttribute("data-tone-radius", derived.radius);
  }
  if (derived.glass === DEFAULT_TONE_GLASS) {
    root.removeAttribute("data-tone-glass-level");
  } else {
    root.setAttribute("data-tone-glass-level", String(derived.glass));
  }
}

function applyThemeToDocument(
  derived: DerivedToneTheme,
  mode: SiteColorMode,
  isCustomized: boolean
) {
  if (typeof document === "undefined") return;
  syncDisplayAttrsToRoot(derived);
  const existing = document.getElementById(DYNAMIC_THEME_STYLE_ID);
  if (!isCustomized) {
    existing?.remove();
    syncThemeColorMeta(derived, mode, false);
    return;
  }

  const cssText = buildDynamicThemeCss(derived);
  let styleEl = existing as HTMLStyleElement | null;
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = DYNAMIC_THEME_STYLE_ID;
    styleEl.setAttribute("data-tone-dynamic-theme", "true");
    document.head.appendChild(styleEl);
  } else if (document.head.lastElementChild !== styleEl) {
    // Keep dynamic theme overrides positioned after globals.css so same-layer @layer tone.tokens/tone.base rules win in source order.
    document.head.appendChild(styleEl);
  }
  if (styleEl.textContent !== cssText) {
    styleEl.textContent = cssText;
  }
  syncThemeColorMeta(derived, mode, true);
}

function applyModeToDocument(mode: SiteColorMode, persist: boolean, themeColor?: string) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (mode === "dark") {
    root.setAttribute("data-tone-mode", "dark");
    root.setAttribute("data-theme", "dark");
    root.classList.add("dark");
  } else {
    root.removeAttribute("data-tone-mode");
    root.setAttribute("data-theme", "light");
    root.classList.remove("dark");
  }
  root.style.removeProperty("color-scheme");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", themeColor ?? (mode === "dark" ? "#0a0a0b" : "#ffffff"));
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
  const instant = document.documentElement.getAttribute("data-tone-motion") === "instant";
  if (!reduced && !instant && typeof doc.startViewTransition === "function") {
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
  localeMeta: ToneLocaleDescriptor;
  messagesVersion: number;
  setLocale: (locale: Locale) => void;
  mode: SiteColorMode;
  setMode: (mode: SiteColorMode) => void;
  toggleMode: (anchor?: HTMLElement | null) => void;
  themeConfig: Required<ToneThemeConfig>;
  derivedTheme: DerivedToneTheme;
  isThemeCustomized: boolean;
  updateThemeConfig: (patch: Partial<ToneThemeConfig>) => void;
  previewThemeConfig: (
    patch: Partial<ToneThemeConfig> | null,
    precomputed?: DerivedToneTheme
  ) => void;
  resetThemeConfig: () => void;
  cjkEnabled: boolean;
  setCjkEnabled: React.Dispatch<React.SetStateAction<boolean>>;
}

const GalleryContext = React.createContext<GalleryContextValue | null>(null);

export function GalleryProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const locale = useRouterState({
    select: (state) => resolveLocaleFromLocation(state.location.pathname, state.location.searchStr),
  });
  const localeMeta = React.useMemo<ToneLocaleDescriptor>(() => getToneLocaleMeta(locale), [locale]);
  const [messagesVersion, setMessagesVersion] = React.useState(0);

  React.useEffect(() => {
    const bump = () => setMessagesVersion((v) => v + 1);
    const unsubSite = subscribeSiteMessages(bump);
    const unsubContent = subscribeContentDictionaries(bump);
    void ensureSiteMessages(locale);
    return () => {
      unsubSite();
      unsubContent();
    };
  }, [locale]);

  React.useEffect(() => {
    void ensureRouteContentLocales(locale, pathname);
  }, [locale, pathname]);

  const [mode, setModeState] = React.useState<SiteColorMode>(readInitialMode);
  const modeRef = React.useRef<SiteColorMode>(mode);
  modeRef.current = mode;
  const [hasExplicitMode, setHasExplicitMode] = React.useState<boolean>(
    () => readStoredMode() !== null
  );
  const [themeConfig, setThemeConfig] =
    React.useState<Required<ToneThemeConfig>>(readInitialThemeConfig);
  const [cjkEnabled, setCjkEnabled] = React.useState<boolean>(() => isChineseLocale(locale));

  const derivedTheme = React.useMemo(() => deriveToneOklchTheme(themeConfig), [themeConfig]);
  const isThemeCustomized = React.useMemo(
    () => isThemeConfigCustomized(themeConfig),
    [themeConfig]
  );
  const derivedThemeRef = React.useRef(derivedTheme);
  derivedThemeRef.current = derivedTheme;
  const isThemeCustomizedRef = React.useRef(isThemeCustomized);
  isThemeCustomizedRef.current = isThemeCustomized;

  React.useEffect(() => {
    document.documentElement.lang = localeMeta.htmlLang;
    document.documentElement.dir = localeMeta.dir;
    const isSimplifiedChinese = localeMeta.scriptGroup === "cjk-sc";
    setCjkEnabled(isSimplifiedChinese);

    // Load only the active Simplified Chinese CJK font stylesheet on /zh/*
    // (0 KB on English, Japanese, or System Native preset; avoids Han unification drift on /ja/*).
    if (isSimplifiedChinese) {
      ensureCjkFontStylesheet(themeConfig.font);
    }
  }, [localeMeta.dir, localeMeta.htmlLang, localeMeta.scriptGroup, themeConfig.font]);

  useIsomorphicLayoutEffect(() => {
    modeRef.current = mode;
    applyModeToDocument(
      mode,
      hasExplicitMode,
      resolveThemeColor(derivedTheme, mode, isThemeCustomized)
    );
    applyThemeToDocument(derivedTheme, mode, isThemeCustomized);
  }, [derivedTheme, hasExplicitMode, isThemeCustomized, mode]);

  React.useEffect(() => {
    if (typeof document === "undefined" || typeof MutationObserver === "undefined") return;
    const root = document.documentElement;
    const syncFromDom = () => {
      const domMode: SiteColorMode =
        root.classList.contains("dark") ||
        root.getAttribute("data-tone-mode") === "dark" ||
        root.getAttribute("data-theme") === "dark"
          ? "dark"
          : "light";
      if (domMode !== modeRef.current) {
        modeRef.current = domMode;
        setModeState(domMode);
      }
    };
    const observer = new MutationObserver(syncFromDom);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "data-tone-mode"],
    });
    return () => observer.disconnect();
  }, []);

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
    clearThemeUrlParams(mapThemePatchToUrlKeys(patch));
    setThemeConfig((prev) => {
      const next: Required<ToneThemeConfig> = {
        accent: patch.accent ?? prev.accent,
        canvas: patch.canvas ?? prev.canvas,
        font: patch.font ?? prev.font,
        fontSize: patch.fontSize ?? prev.fontSize,
        density: patch.density ?? prev.density,
        fontWeight: patch.fontWeight ?? prev.fontWeight,
        radius: patch.radius ?? prev.radius,
        glass: patch.glass !== undefined ? clampToneGlass(patch.glass) : prev.glass,
      };
      if (next.font !== "system") {
        ensureCjkFontStylesheet(next.font);
      }
      try {
        if (!isThemeConfigCustomized(next)) {
          window.localStorage.removeItem(THEME_STORAGE_KEY);
        } else {
          window.localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(next));
        }
      } catch {
        // Ignore storage write failures.
      }
      return next;
    });
  }, []);

  const previewThemeConfig = React.useCallback(
    (patch: Partial<ToneThemeConfig> | null, precomputed?: DerivedToneTheme) => {
      if (!patch) {
        applyThemeToDocument(derivedTheme, modeRef.current, isThemeCustomized);
        return;
      }
      const next: Required<ToneThemeConfig> = {
        accent: patch.accent ?? themeConfig.accent,
        canvas: patch.canvas ?? themeConfig.canvas,
        font: patch.font ?? themeConfig.font,
        fontSize: patch.fontSize ?? themeConfig.fontSize,
        density: patch.density ?? themeConfig.density,
        fontWeight: patch.fontWeight ?? themeConfig.fontWeight,
        radius: patch.radius ?? themeConfig.radius,
        glass: patch.glass !== undefined ? clampToneGlass(patch.glass) : themeConfig.glass,
      };
      if (patch.font && patch.font !== "system") {
        ensureCjkFontStylesheet(patch.font);
      }
      const previewDerived = precomputed ?? deriveToneOklchTheme(next);
      const previewCustomized = isThemeConfigCustomized(next);
      applyThemeToDocument(previewDerived, modeRef.current, previewCustomized);
    },
    [derivedTheme, isThemeCustomized, themeConfig]
  );

  const resetThemeConfig = React.useCallback(() => {
    clearThemeUrlParams(ALL_THEME_URL_KEYS);
    setThemeConfig(DEFAULT_TONE_THEME_CONFIG);
    try {
      window.localStorage.removeItem(THEME_STORAGE_KEY);
    } catch {
      // Ignore storage failures.
    }
  }, []);

  const setMode = React.useCallback((nextMode: SiteColorMode) => {
    clearThemeUrlParams(["mode"]);
    if (nextMode === modeRef.current) return;
    transitionModeCleanly(() => {
      applyModeToDocument(
        nextMode,
        true,
        resolveThemeColor(derivedThemeRef.current, nextMode, isThemeCustomizedRef.current)
      );
      setHasExplicitMode(true);
      setModeState(nextMode);
    });
  }, []);

  const toggleMode = React.useCallback((_anchor?: HTMLElement | null) => {
    clearThemeUrlParams(["mode"]);
    const nextMode: SiteColorMode = modeRef.current === "dark" ? "light" : "dark";
    transitionModeCleanly(() => {
      applyModeToDocument(
        nextMode,
        true,
        resolveThemeColor(derivedThemeRef.current, nextMode, isThemeCustomizedRef.current)
      );
      setHasExplicitMode(true);
      setModeState(nextMode);
    });
  }, []);

  const setLocale = React.useCallback(
    (nextLocale: Locale) => {
      const { pathname: currentPath, searchStr, hash } = router.state.location;
      const currentLocale = resolveLocaleFromLocation(currentPath, searchStr);
      if (nextLocale === currentLocale) return;
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
      } catch {
        // Ignore storage write failures.
      }
      const targetHref = buildLocalizedHref(currentPath, nextLocale, searchStr, hash);
      void Promise.all([
        ensureSiteMessages(nextLocale),
        ensureRouteContentLocales(nextLocale, currentPath),
      ]).then(() => {
        void router.navigate({ href: targetHref });
      });
    },
    [router]
  );

  const value = React.useMemo<GalleryContextValue>(
    () => ({
      locale,
      localeMeta,
      messagesVersion,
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
    }),
    [
      cjkEnabled,
      derivedTheme,
      isThemeCustomized,
      locale,
      localeMeta,
      messagesVersion,
      mode,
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
      <ContentLocaleProvider locale={locale}>
        <ToneLocaleProvider locale={locale} dir={localeMeta.dir}>
          {children}
        </ToneLocaleProvider>
      </ContentLocaleProvider>
    </GalleryContext.Provider>
  );
}

export function useGallery(): GalleryContextValue {
  const ctx = React.useContext(GalleryContext);
  if (!ctx) throw new Error("useGallery must be used within GalleryProvider");
  return ctx;
}
