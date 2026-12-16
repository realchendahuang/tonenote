import { ToneGlassSurfaceProvider } from "@registry/systems/brands/tone/modules/glass";
import {
  TONE_ENTER_TRANSITION,
  TONE_EXIT_TRANSITION,
  TONE_SPRING_SNAPPY,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useModalStack,
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import {
  deriveToneOklchTheme,
  findPaletteFamilyForPreset,
  TONE_ALL_ACCENT_PRESETS,
  TONE_BRAND_HOUSE,
  TONE_CANVAS_PRESETS,
  TONE_FONT_PRESETS,
  TONE_PALETTE_FAMILIES,
  type ToneAccentPreset,
  type TonePaletteFamilyId,
} from "@tonenote/core";
import {
  AlertTriangle,
  Check,
  Copy,
  Dices,
  Link2,
  Pipette,
  RotateCcw,
  Terminal,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { CLOSE_STUDIO_PANELS_EVENT } from "@/components/language-switcher";
import { getSiteMessages, isChineseLocale } from "@/lib/i18n";
import { OPEN_FONT_STUDIO_EVENT, OPEN_THEME_STUDIO_EVENT } from "@/lib/studio-events";
import {
  DEFAULT_TONE_THEME_CONFIG,
  preloadFontPresetStylesheets,
  useGallery,
} from "@/state/gallery-store";

export type StudioPanelKind = "color" | "font";
export { OPEN_FONT_STUDIO_EVENT, OPEN_THEME_STUDIO_EVENT };

export function dispatchOpenThemeStudio() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_THEME_STUDIO_EVENT));
  }
}

export function dispatchOpenFontStudio() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_FONT_STUDIO_EVENT));
  }
}

const FAMILY_SHORT_LABELS: Record<TonePaletteFamilyId, string> = {
  radix: "Radix",
  apple: "Apple",
  tailwind: "TW",
  "open-color": "Open",
  geist: "Geist",
  primer: "Primer",
};

/** Static `/r/tone/themes/<preset>.json` files shipped in pure-static builds (sand canvas + default font). */
const STATIC_THEME_PRESET_IDS = new Set([
  "obsidian",
  "terracotta",
  "cobalt",
  "forest",
  "indigo",
  "crimson",
]);

interface EyeDropperCtor {
  new (): { open: () => Promise<{ sRGBHex: string }> };
}

function getEyeDropperCtor(): EyeDropperCtor | null {
  if (typeof window === "undefined") return null;
  const ctor = (window as unknown as { EyeDropper?: EyeDropperCtor }).EyeDropper;
  return typeof ctor === "function" ? ctor : null;
}

function computeAnchoredRight(panel: StudioPanelKind): number | null {
  if (typeof window === "undefined" || window.innerWidth < 640) return null;
  const selector = panel === "font" ? "[data-font-studio-trigger]" : "[data-theme-studio-trigger]";
  const trigger = document.querySelector<HTMLElement>(selector);
  if (!trigger) return null;
  const rect = trigger.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return null;
  const panelMaxWidth = panel === "font" ? 316 : 368;
  const triggerCenter = rect.left + rect.width / 2;
  const idealRight = Math.round(window.innerWidth - (triggerCenter + panelMaxWidth / 2));
  const maxRight = Math.max(16, window.innerWidth - panelMaxWidth - 16);
  return Math.max(16, Math.min(idealRight, maxRight));
}

export function GlobalThemeStudio({
  defaultOpen = false,
  initialPanel = "color",
  panelRequest,
}: {
  defaultOpen?: boolean;
  initialPanel?: StudioPanelKind;
  panelRequest?: { kind: StudioPanelKind; seq: number };
}) {
  const { locale, mode, themeConfig, derivedTheme, updateThemeConfig, previewThemeConfig } =
    useGallery();
  const isZh = isChineseLocale(locale);
  const messages = getSiteMessages(locale);
  const isDark = mode === "dark";

  const [activePanel, setActivePanel] = React.useState<StudioPanelKind | null>(() =>
    defaultOpen ? (panelRequest?.kind ?? initialPanel) : null
  );
  const [anchoredRight, setAnchoredRight] = React.useState<number | null>(() =>
    defaultOpen ? computeAnchoredRight(panelRequest?.kind ?? initialPanel) : null
  );
  const [activeFamilyId, setActiveFamilyId] = React.useState<TonePaletteFamilyId>(() =>
    findPaletteFamilyForPreset(derivedTheme.presetId)
  );
  const [hoveredPreset, setHoveredPreset] = React.useState<ToneAccentPreset | null>(null);
  const [customHex, setCustomHex] = React.useState(derivedTheme.accentHex);
  const [copiedType, setCopiedType] = React.useState<"css" | "cli" | "link" | "font-cli" | null>(
    null
  );
  const [hasEyeDropper, setHasEyeDropper] = React.useState(false);
  const fontPanelRef = React.useRef<HTMLDivElement | null>(null);
  const colorPanelRef = React.useRef<HTMLDivElement | null>(null);
  const hoverTimerRef = React.useRef<number | null>(null);
  const copyTimerRef = React.useRef<number | null>(null);
  const colorPickerRafRef = React.useRef<number | null>(null);
  const colorCommitTimerRef = React.useRef<number | null>(null);
  const pendingColorHexRef = React.useRef<string | null>(null);
  const lastHandledSeqRef = React.useRef<number>(panelRequest?.seq ?? 0);

  const isColorCustomized =
    themeConfig.accent !== DEFAULT_TONE_THEME_CONFIG.accent ||
    themeConfig.canvas !== DEFAULT_TONE_THEME_CONFIG.canvas;
  const isFontCustomized = themeConfig.font !== DEFAULT_TONE_THEME_CONFIG.font;

  React.useEffect(() => {
    setHasEyeDropper(Boolean(getEyeDropperCtor()));
  }, []);

  React.useEffect(() => {
    setCustomHex(derivedTheme.accentHex);
  }, [derivedTheme.accentHex]);

  React.useEffect(() => {
    if (derivedTheme.presetId) {
      setActiveFamilyId(findPaletteFamilyForPreset(derivedTheme.presetId));
    }
  }, [derivedTheme.presetId]);

  // Preload all font stylesheets + native Latin specimen sheet whenever Font Studio opens.
  React.useEffect(() => {
    if (activePanel === "font") {
      preloadFontPresetStylesheets();
    }
  }, [activePanel]);

  // Keep panel right edge optically anchored under whichever header button opened it.
  React.useLayoutEffect(() => {
    if (!activePanel) return;
    const syncPosition = () => setAnchoredRight(computeAnchoredRight(activePanel));
    syncPosition();
    window.addEventListener("resize", syncPosition, { passive: true });
    return () => window.removeEventListener("resize", syncPosition);
  }, [activePanel]);

  // Sync open state onto each dedicated header trigger button for crisp active feedback.
  React.useEffect(() => {
    const colorTriggers = document.querySelectorAll<HTMLElement>("[data-theme-studio-trigger]");
    const fontTriggers = document.querySelectorAll<HTMLElement>("[data-font-studio-trigger]");
    const colorOpen = activePanel === "color";
    const fontOpen = activePanel === "font";

    for (const el of colorTriggers) {
      el.dataset.open = colorOpen ? "true" : "false";
      el.setAttribute("aria-expanded", colorOpen ? "true" : "false");
    }
    for (const el of fontTriggers) {
      el.dataset.open = fontOpen ? "true" : "false";
      el.setAttribute("aria-expanded", fontOpen ? "true" : "false");
    }
    return () => {
      for (const el of colorTriggers) {
        el.dataset.open = "false";
        el.setAttribute("aria-expanded", "false");
      }
      for (const el of fontTriggers) {
        el.dataset.open = "false";
        el.setAttribute("aria-expanded", "false");
      }
    };
  }, [activePanel]);

  React.useEffect(() => {
    return () => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
    };
  }, []);

  const clearHoverPreview = React.useCallback(() => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setHoveredPreset(null);
    previewThemeConfig(null);
  }, [previewThemeConfig]);

  const scheduleAccentPreview = React.useCallback((preset: ToneAccentPreset) => {
    setHoveredPreset(preset);
  }, []);

  React.useEffect(
    () => () => {
      if (hoverTimerRef.current !== null) window.clearTimeout(hoverTimerRef.current);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      if (colorPickerRafRef.current !== null)
        window.cancelAnimationFrame(colorPickerRafRef.current);
      if (colorCommitTimerRef.current !== null) window.clearTimeout(colorCommitTimerRef.current);
    },
    []
  );

  const handleRandomize = React.useCallback(() => {
    clearHoverPreview();
    const pool = TONE_ALL_ACCENT_PRESETS;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    if (picked) {
      updateThemeConfig({ accent: picked.id });
    }
  }, [clearHoverPreview, updateThemeConfig]);

  const closeStudio = React.useCallback(() => {
    const closingPanel = activePanel;
    const closingEl = closingPanel === "font" ? fontPanelRef.current : colorPanelRef.current;
    const shouldRestoreFocus =
      typeof document !== "undefined" && Boolean(closingEl?.contains(document.activeElement));
    clearHoverPreview();
    setActivePanel(null);
    if (shouldRestoreFocus && closingPanel) {
      window.requestAnimationFrame(() => {
        const selector =
          closingPanel === "font" ? "[data-font-studio-trigger]" : "[data-theme-studio-trigger]";
        const trigger = document.querySelector<HTMLElement>(selector);
        trigger?.focus();
      });
    }
  }, [activePanel, clearHoverPreview]);

  const { zIndex: studioZIndex } = useModalStack(activePanel !== null, closeStudio, "floating");

  const activePanelRef = React.useRef(activePanel);
  activePanelRef.current = activePanel;
  const clearHoverPreviewRef = React.useRef(clearHoverPreview);
  clearHoverPreviewRef.current = clearHoverPreview;
  const handleRandomizeRef = React.useRef(handleRandomize);
  handleRandomizeRef.current = handleRandomize;

  React.useEffect(() => {
    if (!panelRequest || panelRequest.seq === lastHandledSeqRef.current) return;
    lastHandledSeqRef.current = panelRequest.seq;
    if (panelRequest.kind === "font") {
      preloadFontPresetStylesheets();
    }
    clearHoverPreviewRef.current();
    setActivePanel((prev) => (prev === panelRequest.kind ? null : panelRequest.kind));
  }, [panelRequest]);

  React.useEffect(() => {
    const togglePanel = (kind: StudioPanelKind) => {
      if (kind === "font") {
        preloadFontPresetStylesheets();
      }
      clearHoverPreviewRef.current();
      setActivePanel((prev) => (prev === kind ? null : kind));
    };
    const handleToggleColor = () => togglePanel("color");
    const handleToggleFont = () => togglePanel("font");
    const handleCloseAll = () => {
      clearHoverPreviewRef.current();
      setActivePanel(null);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing) return;
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "t") {
        e.preventDefault();
        togglePanel("color");
        return;
      }
      if (activePanelRef.current !== "color") return;
      if (
        e.key.toLowerCase() === "r" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        handleRandomizeRef.current();
      }
    };
    window.addEventListener(OPEN_THEME_STUDIO_EVENT, handleToggleColor);
    window.addEventListener(OPEN_FONT_STUDIO_EVENT, handleToggleFont);
    window.addEventListener(CLOSE_STUDIO_PANELS_EVENT, handleCloseAll);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener(OPEN_THEME_STUDIO_EVENT, handleToggleColor);
      window.removeEventListener(OPEN_FONT_STUDIO_EVENT, handleToggleFont);
      window.removeEventListener(CLOSE_STUDIO_PANELS_EVENT, handleCloseAll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Close when clicking outside the floating popover (no full-screen dim overlay)
  React.useEffect(() => {
    if (!activePanel) return;
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        fontPanelRef.current?.contains(target) ||
        colorPanelRef.current?.contains(target) ||
        target.closest("[data-tone-studio-panel]")
      ) {
        return;
      }
      if (target.closest("[data-theme-studio-trigger], [data-font-studio-trigger]")) return;
      clearHoverPreview();
      setActivePanel(null);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [activePanel, clearHoverPreview]);

  const activeFamily = React.useMemo(
    () => TONE_PALETTE_FAMILIES.find((f) => f.id === activeFamilyId) ?? TONE_PALETTE_FAMILIES[0],
    [activeFamilyId]
  );

  const activePreset = React.useMemo(
    () =>
      derivedTheme.presetId
        ? (TONE_ALL_ACCENT_PRESETS.find((p) => p.id === derivedTheme.presetId) ?? null)
        : null,
    [derivedTheme.presetId]
  );

  const displayPreset = hoveredPreset ?? activePreset;
  const displayDerived = React.useMemo(
    () =>
      hoveredPreset
        ? deriveToneOklchTheme({
            accent: hoveredPreset.id,
            canvas: themeConfig.canvas,
            font: themeConfig.font,
          })
        : derivedTheme,
    [derivedTheme, hoveredPreset, themeConfig.canvas, themeConfig.font]
  );
  React.useEffect(() => {
    if (!hoveredPreset) return;
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
    }
    const timer = window.setTimeout(() => {
      hoverTimerRef.current = null;
      previewThemeConfig({ accent: hoveredPreset.id }, displayDerived);
    }, 45);
    hoverTimerRef.current = timer;
    return () => {
      window.clearTimeout(timer);
      if (hoverTimerRef.current === timer) {
        hoverTimerRef.current = null;
      }
    };
  }, [displayDerived, hoveredPreset, previewThemeConfig]);
  const displayInkWcag = isDark ? displayDerived.wcag.darkInk : displayDerived.wcag.lightInk;
  const displayInkLc = isDark ? displayDerived.apca.darkInkLc : displayDerived.apca.lightInkLc;
  const displayVars = isDark ? displayDerived.darkVars : displayDerived.lightVars;
  const collisionRole = displayDerived.semanticCollision;
  const collisionHint =
    collisionRole === "danger"
      ? isZh
        ? "品牌色和报错红太接近，错误提示建议同时加图标"
        : "Near danger red — pair error states with icons"
      : collisionRole === "success"
        ? isZh
          ? "品牌色和成功绿太接近，状态提示建议加图标区分"
          : "Near success green — distinguish states with icons"
        : collisionRole === "warning"
          ? isZh
            ? "品牌色和警示黄太接近，告警框建议加深边框"
            : "Near warning amber — reinforce warning contrast"
          : null;

  const commitPendingColor = React.useCallback(() => {
    if (colorCommitTimerRef.current !== null) {
      window.clearTimeout(colorCommitTimerRef.current);
      colorCommitTimerRef.current = null;
    }
    const pending = pendingColorHexRef.current;
    if (pending && /^#[0-9a-f]{6}$/.test(pending)) {
      pendingColorHexRef.current = null;
      updateThemeConfig({ accent: pending });
    }
  }, [updateThemeConfig]);

  const handleColorPickerInput = React.useCallback(
    (raw: string) => {
      const normalized = raw.trim().toLowerCase();
      setCustomHex(raw);
      if (!/^#[0-9a-f]{6}$/.test(normalized)) return;
      pendingColorHexRef.current = normalized;
      if (colorPickerRafRef.current === null) {
        colorPickerRafRef.current = window.requestAnimationFrame(() => {
          colorPickerRafRef.current = null;
          if (pendingColorHexRef.current) {
            previewThemeConfig({ accent: pendingColorHexRef.current });
          }
        });
      }
      if (colorCommitTimerRef.current !== null) {
        window.clearTimeout(colorCommitTimerRef.current);
      }
      colorCommitTimerRef.current = window.setTimeout(commitPendingColor, 180);
    },
    [commitPendingColor, previewThemeConfig]
  );

  const handleHexChange = (raw: string) => {
    setCustomHex(raw);
    const trimmed = raw.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) {
      updateThemeConfig({ accent: trimmed.toLowerCase() });
    }
  };

  const handlePickEyeDropper = async () => {
    const Ctor = getEyeDropperCtor();
    if (!Ctor) return;
    try {
      const picker = new Ctor();
      const result = await picker.open();
      if (result?.sRGBHex && /^#[0-9a-fA-F]{6}$/.test(result.sRGBHex)) {
        updateThemeConfig({ accent: result.sRGBHex.toLowerCase() });
      }
    } catch {
      // User cancelled EyeDropper.
    }
  };

  const handleCopy = async (kind: "css" | "cli" | "link" | "font-cli") => {
    let text = "";
    if (kind === "css") {
      text = derivedTheme.css;
    } else if (kind === "cli") {
      const normalizedAccent = themeConfig.accent.trim().toLowerCase();
      if (
        STATIC_THEME_PRESET_IDS.has(normalizedAccent) &&
        themeConfig.canvas === "sand" &&
        themeConfig.font === "misans"
      ) {
        text = `npx shadcn@latest add "${TONE_BRAND_HOUSE.siteUrl}/r/tone/themes/${normalizedAccent}.json"`;
      } else {
        text = `node ~/.agents/skills/tone-ui/scripts/tone.mjs theme --accent "${derivedTheme.accentHex}" --canvas ${themeConfig.canvas} --font ${themeConfig.font} --out src/styles/tone-theme-override.css`;
      }
    } else if (kind === "font-cli") {
      text = `npx shadcn@latest add "${TONE_BRAND_HOUSE.siteUrl}/r/tone/fonts-${themeConfig.font}.json"`;
    } else if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("accent", themeConfig.accent);
      if (themeConfig.canvas !== "sand") {
        url.searchParams.set("canvas", themeConfig.canvas);
      } else {
        url.searchParams.delete("canvas");
      }
      if (themeConfig.font !== "misans") {
        url.searchParams.set("font", themeConfig.font);
      } else {
        url.searchParams.delete("font");
      }
      url.searchParams.set("mode", mode);
      text = url.toString();
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(kind);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        copyTimerRef.current = null;
        setCopiedType(null);
      }, 1500);
    } catch {
      // Ignore clipboard failures.
    }
  };

  const motionMode = useToneMotionMode();
  const panelTransition = useToneMotionTransition({
    ...TONE_SPRING_SNAPPY,
    opacity: TONE_ENTER_TRANSITION,
  });
  const panelExitTransition = useToneMotionTransition(TONE_EXIT_TRANSITION);
  const resetEnterTransition = useToneMotionTransition(TONE_ENTER_TRANSITION);
  const resetExitTransition = useToneMotionTransition(TONE_EXIT_TRANSITION);

  const iconBtnCls =
    "tone-focus tone-pressable tone-press-icon inline-flex size-6.5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] pointer-coarse:size-11 pointer-coarse:rounded-[var(--tone-radius-md)]";

  const anchoredStyle: React.CSSProperties =
    anchoredRight !== null
      ? { zIndex: studioZIndex, right: anchoredRight }
      : { zIndex: studioZIndex };

  return (
    <AnimatePresence>
      {activePanel === "font" ? (
        <motion.div
          key="font-studio"
          ref={fontPanelRef}
          data-tone-studio-panel="font"
          role="dialog"
          aria-modal="false"
          aria-label={messages.themeStudio.fontPanelAria}
          data-tone-glass-host=""
          data-tone-glass-surface="true"
          initial={motionMode === "normal" ? { opacity: 0, y: -6, scale: 0.98 } : { opacity: 0 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            motionMode === "normal"
              ? { opacity: 0, y: -6, scale: 0.98, transition: panelExitTransition }
              : { opacity: 0, transition: panelExitTransition }
          }
          transition={panelTransition}
          style={anchoredStyle}
          className="tone-no-print tone-glass-floating fixed top-[calc(70px+var(--tone-safe-top))] right-[max(1rem,var(--tone-safe-right))] flex max-h-[calc(100dvh-86px-var(--tone-safe-top)-var(--tone-safe-bottom))] w-[calc(100vw-32px)] max-w-[316px] origin-top flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border text-[var(--tone-ink)] sm:right-[max(1.5rem,var(--tone-safe-right))] pointer-coarse:right-[max(0.75rem,var(--tone-safe-right))] pointer-coarse:w-[calc(100vw-24px)] pointer-coarse:max-w-[316px]"
        >
          <ToneGlassSurfaceProvider tier="floating">
            <div className="tone-scrollbar relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
              {/* Header · Clean Typography Title + Quiet Reset / Close */}
              <div className="flex items-center justify-between gap-2 px-3.5 pt-3 pb-2 pointer-coarse:gap-1.5 pointer-coarse:px-2.5 pointer-coarse:pt-2 pointer-coarse:pb-1.5">
                <span className="truncate text-[14px] leading-tight font-medium tracking-[-0.01em] text-[var(--tone-ink)]">
                  {messages.themeStudio.fontPanelTitle}
                </span>

                <div className="flex shrink-0 items-center gap-0.5 pointer-coarse:gap-0">
                  <AnimatePresence initial={false}>
                    {isFontCustomized ? (
                      <motion.button
                        key="font-studio-reset"
                        type="button"
                        initial={
                          motionMode === "normal" ? { opacity: 0, scale: 0.82 } : { opacity: 0 }
                        }
                        animate={{ opacity: 1, scale: 1, transition: resetEnterTransition }}
                        exit={
                          motionMode === "normal"
                            ? { opacity: 0, scale: 0.82, transition: resetExitTransition }
                            : { opacity: 0, transition: resetExitTransition }
                        }
                        onClick={() => {
                          clearHoverPreview();
                          updateThemeConfig({ font: DEFAULT_TONE_THEME_CONFIG.font });
                        }}
                        aria-label={messages.themeStudio.resetFont}
                        title={messages.themeStudio.resetFont}
                        className={iconBtnCls}
                      >
                        <RotateCcw className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                      </motion.button>
                    ) : null}
                  </AnimatePresence>
                  <button
                    type="button"
                    onClick={closeStudio}
                    aria-label={messages.actions.close}
                    className={iconBtnCls}
                  >
                    <X className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                  </button>
                </div>
              </div>

              {/* Single-Column Authentic Typeface Rows — One Font Per Row, Zero Redundant Subtitles */}
              <div
                onMouseLeave={() => previewThemeConfig(null)}
                className="flex flex-col gap-1 px-2.5 pb-2.5"
              >
                {TONE_FONT_PRESETS.map((preset) => {
                  const selected = themeConfig.font === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      data-font-preset={preset.id}
                      onClick={() => updateThemeConfig({ font: preset.id })}
                      onMouseEnter={() => previewThemeConfig({ font: preset.id })}
                      onFocus={() => previewThemeConfig({ font: preset.id })}
                      onBlur={() => previewThemeConfig(null)}
                      aria-pressed={selected}
                      style={{
                        fontFamily: preset.previewStack,
                        fontFeatureSettings: "normal",
                        letterSpacing: "0em",
                      }}
                      className={`tone-focus tone-pressable flex min-h-[46px] w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--tone-radius-md)] px-3 py-2.5 text-left transition-colors duration-[var(--tone-dur-micro)] pointer-coarse:min-h-12 ${
                        selected
                          ? "tone-nav-item-active"
                          : "bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                      }`}
                    >
                      <span className="min-w-0 truncate text-[15px] leading-snug font-medium text-[var(--tone-ink)]">
                        {isZh ? preset.labelZh : preset.labelEn}
                      </span>
                      <span className="flex shrink-0 items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          className={`text-[15px] leading-snug font-normal whitespace-nowrap ${
                            selected
                              ? "text-[var(--tone-ink-secondary)]"
                              : "text-[var(--tone-ink-muted)]"
                          }`}
                        >
                          {messages.themeStudio.fontSpecimenSample}
                        </span>
                        <span
                          aria-hidden="true"
                          className="inline-flex size-4 shrink-0 items-center justify-center"
                        >
                          {selected ? (
                            <Check
                              className="size-4 text-[var(--tone-ink)]"
                              strokeWidth={1.75}
                              absoluteStrokeWidth
                            />
                          ) : null}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Footer · Direct Static Font Registry CLI Export */}
              <div className="border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/35 px-2.5 py-2.5">
                <ToneButton
                  variant="secondary"
                  size="sm"
                  onClick={() => void handleCopy("font-cli")}
                  title={messages.themeStudio.copyFontCliTitle(themeConfig.font)}
                  className="w-full"
                >
                  <span aria-hidden="true" className="icon-swap">
                    <Terminal
                      className="size-3.5 text-[var(--tone-ink-muted)]"
                      strokeWidth={1.5}
                      absoluteStrokeWidth
                      data-shown={copiedType !== "font-cli"}
                    />
                    <Check
                      className="size-3.5 text-[var(--tone-success)]"
                      strokeWidth={1.5}
                      absoluteStrokeWidth
                      data-shown={copiedType === "font-cli"}
                    />
                  </span>
                  <span>
                    {copiedType === "font-cli"
                      ? messages.actions.copied
                      : messages.themeStudio.copyFontCli}
                  </span>
                </ToneButton>
              </div>
            </div>
          </ToneGlassSurfaceProvider>
        </motion.div>
      ) : activePanel === "color" ? (
        <motion.div
          key="color-studio"
          ref={colorPanelRef}
          data-tone-studio-panel="color"
          role="dialog"
          aria-modal="false"
          aria-label={messages.themeStudio.colorPanelAria}
          data-tone-glass-host=""
          data-tone-glass-surface="true"
          initial={motionMode === "normal" ? { opacity: 0, y: -6, scale: 0.98 } : { opacity: 0 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            motionMode === "normal"
              ? { opacity: 0, y: -6, scale: 0.98, transition: panelExitTransition }
              : { opacity: 0, transition: panelExitTransition }
          }
          transition={panelTransition}
          style={anchoredStyle}
          className="tone-no-print tone-glass-floating fixed top-[calc(70px+var(--tone-safe-top))] right-[max(1rem,var(--tone-safe-right))] flex max-h-[calc(100dvh-86px-var(--tone-safe-top)-var(--tone-safe-bottom))] w-[calc(100vw-32px)] max-w-[368px] origin-top flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border text-[var(--tone-ink)] sm:right-[max(1.5rem,var(--tone-safe-right))] pointer-coarse:right-[max(0.75rem,var(--tone-safe-right))] pointer-coarse:w-[calc(100vw-24px)] pointer-coarse:max-w-[368px]"
        >
          <ToneGlassSurfaceProvider tier="floating">
            <div className="tone-scrollbar relative z-10 flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
              {/* Header · Live Color Readout + Quiet Utility Icons */}
              <div className="flex items-center justify-between gap-2 px-3.5 pt-3.5 pb-2.5 pointer-coarse:gap-1.5 pointer-coarse:px-2.5 pointer-coarse:pt-2 pointer-coarse:pb-1.5">
                <div className="flex min-w-0 flex-1 items-center gap-2 pointer-coarse:gap-1.5">
                  <span
                    className="size-3 shrink-0 rounded-[4px] ring-1 ring-[var(--tone-border-strong)] transition-colors duration-[var(--tone-dur-micro)] ring-inset"
                    style={{ backgroundColor: displayVars["--tone-accent"] }}
                  />
                  <div className="flex max-w-full min-w-0 items-center gap-1">
                    <span className="truncate text-[14px] leading-tight font-medium tracking-[-0.01em] text-[var(--tone-ink)]">
                      {displayPreset
                        ? isZh
                          ? displayPreset.labelZh
                          : displayPreset.labelEn
                        : messages.themeStudio.customColor}
                    </span>
                    {collisionHint ? (
                      <span
                        title={collisionHint}
                        aria-label={collisionHint}
                        className="inline-flex shrink-0 items-center text-[var(--tone-warning-ink)]"
                      >
                        <AlertTriangle className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-0.5 pointer-coarse:gap-0">
                  <button
                    type="button"
                    onClick={handleRandomize}
                    aria-label={messages.themeStudio.randomizeAria}
                    title={messages.themeStudio.randomizeTitle}
                    className={iconBtnCls}
                  >
                    <Dices className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleCopy("link")}
                    aria-label={messages.themeStudio.copyLinkAria}
                    title={messages.themeStudio.copyLinkTitle}
                    className={iconBtnCls}
                  >
                    <span aria-hidden="true" className="icon-swap">
                      <Link2
                        className="size-3.5"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                        data-shown={copiedType !== "link"}
                      />
                      <Check
                        className="size-3.5 text-[var(--tone-success)]"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                        data-shown={copiedType === "link"}
                      />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isColorCustomized ? (
                      <motion.button
                        key="theme-studio-reset"
                        type="button"
                        initial={
                          motionMode === "normal" ? { opacity: 0, scale: 0.82 } : { opacity: 0 }
                        }
                        animate={{ opacity: 1, scale: 1, transition: resetEnterTransition }}
                        exit={
                          motionMode === "normal"
                            ? { opacity: 0, scale: 0.82, transition: resetExitTransition }
                            : { opacity: 0, transition: resetExitTransition }
                        }
                        onClick={() => {
                          clearHoverPreview();
                          updateThemeConfig({
                            accent: DEFAULT_TONE_THEME_CONFIG.accent,
                            canvas: DEFAULT_TONE_THEME_CONFIG.canvas,
                          });
                        }}
                        aria-label={messages.themeStudio.resetColor}
                        title={messages.themeStudio.resetColor}
                        className={iconBtnCls}
                      >
                        <RotateCcw className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                      </motion.button>
                    ) : null}
                  </AnimatePresence>
                  <button
                    type="button"
                    onClick={closeStudio}
                    aria-label={messages.actions.close}
                    className={iconBtnCls}
                  >
                    <X className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                  </button>
                </div>
              </div>

              {/* Section 1 · 90% Neutral Canvas (4 Paper Swatch Chips) */}
              <div className="border-t border-[var(--tone-border-subtle)] px-3.5 pt-2.5 pb-3">
                <div className="mb-2 flex items-center justify-between text-[13px] font-medium text-[var(--tone-ink-muted)]">
                  <span>{messages.themeStudio.canvasHeading}</span>
                  <span className="tone-tabular font-mono text-[13px] text-[var(--tone-ink-faint)]">
                    90%
                  </span>
                </div>
                <div
                  onMouseLeave={() => previewThemeConfig(null)}
                  className="grid grid-cols-4 gap-1.5"
                >
                  {TONE_CANVAS_PRESETS.map((canvas) => {
                    const selected = themeConfig.canvas === canvas.id;
                    return (
                      <button
                        key={canvas.id}
                        type="button"
                        onClick={() => updateThemeConfig({ canvas: canvas.id })}
                        onMouseEnter={() => previewThemeConfig({ canvas: canvas.id })}
                        aria-pressed={selected}
                        className={`tone-focus tone-pressable inline-flex h-8.5 cursor-pointer items-center justify-center gap-1.5 rounded-[var(--tone-radius-md)] px-1.5 text-[13px] font-medium pointer-coarse:h-11 ${
                          selected
                            ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)] ring-1 ring-[var(--tone-border-control)]"
                            : "bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                        }`}
                      >
                        <span
                          style={{
                            backgroundColor: isDark ? canvas.swatchDark : canvas.swatchLight,
                          }}
                          className="size-3 shrink-0 rounded-[4px] ring-1 ring-[var(--tone-border-strong)]"
                        />
                        <span>{isZh ? canvas.labelZh : canvas.labelEn}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Section 2 · 1% Accent (Liquid Droplet Family Switcher + Fixed 3-Row G² Squircle Swatch Matrix) */}
              <div className="border-t border-[var(--tone-border-subtle)] px-3.5 pt-2.5 pb-3">
                <ToneSegmentedControl<TonePaletteFamilyId>
                  ariaLabel={messages.themeStudio.colorSystemsAria}
                  size="sm"
                  fullWidth
                  value={activeFamily.id}
                  onChange={setActiveFamilyId}
                  className="mb-2.5 [&_button]:px-1.5"
                  options={TONE_PALETTE_FAMILIES.map((family) => ({
                    value: family.id,
                    label: FAMILY_SHORT_LABELS[family.id],
                  }))}
                />

                <div
                  onMouseLeave={clearHoverPreview}
                  className="grid min-h-[104px] grid-cols-7 place-items-center content-start gap-y-2 py-0.5 pointer-coarse:min-h-[128px]"
                >
                  {activeFamily.presets.map((preset) => {
                    const tokens = isDark ? preset.calibrated.dark : preset.calibrated.light;
                    const active = derivedTheme.presetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          if (hoverTimerRef.current !== null) {
                            window.clearTimeout(hoverTimerRef.current);
                            hoverTimerRef.current = null;
                          }
                          setHoveredPreset(null);
                          updateThemeConfig({ accent: preset.id });
                        }}
                        onMouseEnter={() => scheduleAccentPreview(preset)}
                        onFocus={() => scheduleAccentPreview(preset)}
                        onBlur={clearHoverPreview}
                        aria-label={`${isZh ? preset.labelZh : preset.labelEn} ${tokens.accent}`}
                        aria-pressed={active}
                        title={`${isZh ? preset.labelZh : preset.labelEn} · ${tokens.accent.toUpperCase()}`}
                        style={{ backgroundColor: tokens.accent }}
                        className={`tone-focus relative flex size-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] transition-transform duration-[var(--tone-dur-micro)] hover:scale-105 pointer-coarse:size-9 ${
                          active
                            ? "ring-[1.5px] ring-[var(--tone-ink)] ring-offset-2 ring-offset-[var(--tone-bg-surface)]"
                            : "ring-1 ring-[var(--tone-border-strong)] ring-inset"
                        }`}
                      >
                        {active ? (
                          <Check
                            className="size-3.5"
                            strokeWidth={2}
                            absoluteStrokeWidth
                            style={{ color: tokens.onAccent }}
                          />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Section 3 · Unified Custom HEX + Contrast + Export Footer */}
              <div className="space-y-2.5 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/35 px-3.5 py-3">
                {/* Integrated HEX + EyeDropper + Quiet Contrast Readout */}
                <div className="flex h-9 items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-control-soft)] bg-[var(--tone-bg-input)] px-2.5 shadow-[var(--tone-input-trough)] transition-[border-color,box-shadow] duration-[var(--tone-dur-micro)] focus-within:border-[var(--tone-control-accent)] focus-within:shadow-[var(--tone-shadow-input-focus)] hover:border-[var(--tone-border-control)] pointer-coarse:h-11">
                  <label
                    title={messages.themeStudio.customHex}
                    className="relative size-4 shrink-0 cursor-pointer overflow-hidden rounded-[4px] ring-1 ring-[var(--tone-border-strong)] pointer-coarse:size-5"
                  >
                    <input
                      type="color"
                      value={
                        /^#[0-9a-fA-F]{6}$/.test(customHex) ? customHex : derivedTheme.accentHex
                      }
                      onChange={(e) => handleColorPickerInput(e.target.value)}
                      onBlur={commitPendingColor}
                      aria-label={messages.themeStudio.colorPicker}
                      className="absolute -inset-2 size-8 cursor-pointer border-0 bg-transparent p-0"
                    />
                  </label>
                  <input
                    type="text"
                    value={customHex}
                    onChange={(e) => handleHexChange(e.target.value)}
                    spellCheck={false}
                    aria-label="HEX"
                    className="tone-input-focus w-full min-w-0 bg-transparent font-mono text-[16px] text-[var(--tone-ink)] uppercase outline-none sm:text-[13px]"
                  />
                  {hasEyeDropper ? (
                    <button
                      type="button"
                      onClick={() => void handlePickEyeDropper()}
                      aria-label={messages.themeStudio.screenEyedropper}
                      title={messages.themeStudio.screenEyedropperTitle}
                      className="tone-focus inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)] pointer-coarse:size-9"
                    >
                      <Pipette className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                    </button>
                  ) : null}
                  <span
                    title={`WCAG 2.1 ${displayInkWcag.grade} ${displayInkWcag.formatted} · APCA-W3 Lc ${displayInkLc}`}
                    className="tone-tabular shrink-0 border-l border-[var(--tone-border)] pl-2 font-mono text-[13px] text-[var(--tone-ink-muted)]"
                  >
                    {displayInkWcag.grade} {displayInkWcag.ratio.toFixed(1)}
                  </span>
                </div>

                {/* Clean 2-Column Export Actions */}
                <div className="grid grid-cols-2 gap-1.5">
                  <ToneButton
                    variant="secondary"
                    size="sm"
                    onClick={() => void handleCopy("css")}
                    title={messages.themeStudio.copyCssTitle}
                    className="w-full"
                  >
                    <span aria-hidden="true" className="icon-swap">
                      <Copy
                        className="size-3.5 text-[var(--tone-ink-muted)]"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                        data-shown={copiedType !== "css"}
                      />
                      <Check
                        className="size-3.5 text-[var(--tone-success)]"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                        data-shown={copiedType === "css"}
                      />
                    </span>
                    <span>
                      {copiedType === "css"
                        ? messages.actions.copied
                        : messages.themeStudio.copyCss}
                    </span>
                  </ToneButton>

                  <ToneButton
                    variant="primary"
                    size="sm"
                    onClick={() => void handleCopy("cli")}
                    title={messages.themeStudio.copyCliTitle}
                    className="w-full"
                  >
                    <span aria-hidden="true" className="icon-swap">
                      <Terminal
                        className="size-3.5"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                        data-shown={copiedType !== "cli"}
                      />
                      <Check
                        className="size-3.5"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                        data-shown={copiedType === "cli"}
                      />
                    </span>
                    <span>
                      {copiedType === "cli"
                        ? messages.actions.copied
                        : messages.themeStudio.copyCli}
                    </span>
                  </ToneButton>
                </div>
              </div>
            </div>
          </ToneGlassSurfaceProvider>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
