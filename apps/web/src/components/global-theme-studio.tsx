import { ToneGlassSurfaceProvider } from "@registry/systems/brands/tone/modules/glass";
import {
  TONE_ENTER_TRANSITION,
  TONE_EXIT_TRANSITION,
  TONE_SPRING_SNAPPY,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  TonePortal,
  useDialogA11y,
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import {
  ToneDropdownMenu,
  type ToneDropdownMenuItem,
} from "@registry/systems/brands/tone/modules/ui/dropdown-menu";
import {
  deriveToneOklchTheme,
  findPaletteFamilyForPreset,
  TONE_ALL_ACCENT_PRESETS,
  TONE_PALETTE_FAMILIES,
  TONE_THEME_ARCHETYPES,
  type ToneAccentPreset,
  type TonePaletteFamilyId,
} from "@tonenote/core";
import { Check, ChevronDown, Copy, Cpu, Link2, RotateCcw, Terminal, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { CLOSE_STUDIO_PANELS_EVENT } from "@/components/language-switcher";
import { getAccentPresetLabel, ThemeStudioColorTab } from "@/components/theme-studio/color-tab";
import {
  buildThemeExportText,
  copyTextWithFallback,
} from "@/components/theme-studio/export-helpers";
import { parseColorToHexLazy, parseHexFast } from "@/components/theme-studio/parse-color";
import { ThemeStudioShapeTab } from "@/components/theme-studio/shape-tab";
import { ThemeStudioTypographyTab } from "@/components/theme-studio/typography-tab";
import { getSiteMessages } from "@/lib/i18n";
import { useThemeStudioLabels } from "@/lib/i18n/theme-studio";
import { OPEN_FONT_STUDIO_EVENT, OPEN_THEME_STUDIO_EVENT } from "@/lib/studio-events";
import {
  DEFAULT_TONE_THEME_CONFIG,
  preloadFontPresetStylesheets,
  useGallery,
} from "@/state/gallery-store";

export type StudioPanelKind = "color" | "font" | "shape";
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

const STUDIO_TAB_ORDER: readonly StudioPanelKind[] = ["color", "font", "shape"];

function findVisibleStudioTrigger(): HTMLElement | null {
  if (typeof document === "undefined") return null;
  const candidates = document.querySelectorAll<HTMLElement>("[data-theme-studio-trigger]");
  for (const el of candidates) {
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) return el;
  }
  return null;
}

export function GlobalThemeStudio({
  defaultOpen = false,
  initialPanel = "color",
  panelRequest,
  onActivePanelChange,
}: {
  defaultOpen?: boolean;
  initialPanel?: StudioPanelKind;
  panelRequest?: { kind: StudioPanelKind; seq: number };
  onActivePanelChange?: (panel: StudioPanelKind | null) => void;
}) {
  const {
    locale,
    localeMeta,
    mode,
    themeConfig,
    derivedTheme,
    updateThemeConfig,
    previewThemeConfig,
    resetThemeConfig,
  } = useGallery();
  const messages = getSiteMessages(locale);
  const studioLabels = useThemeStudioLabels(locale);
  const isDark = mode === "dark";
  const isRtl = localeMeta.dir === "rtl";

  const [activePanel, setActivePanel] = React.useState<StudioPanelKind | null>(() =>
    defaultOpen ? (panelRequest?.kind ?? initialPanel) : null
  );
  const [activeFamilyId, setActiveFamilyId] = React.useState<TonePaletteFamilyId>(() =>
    findPaletteFamilyForPreset(derivedTheme.presetId)
  );
  const [hoveredPreset, setHoveredPreset] = React.useState<ToneAccentPreset | null>(null);
  const [copiedType, setCopiedType] = React.useState<"css" | "cli" | "ai" | "link" | null>(null);
  const [copyFailed, setCopyFailed] = React.useState(false);
  const [statusMessage, setStatusMessage] = React.useState("");
  const [showContrastDetail, setShowContrastDetail] = React.useState(false);
  const [familyOverflow, setFamilyOverflow] = React.useState({ start: false, end: false });
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const familyBarRef = React.useRef<HTMLDivElement | null>(null);
  const tabRefs = React.useRef<Record<StudioPanelKind, HTMLButtonElement | null>>({
    color: null,
    font: null,
    shape: null,
  });
  const hoverTimerRef = React.useRef<number | null>(null);
  const copyTimerRef = React.useRef<number | null>(null);
  const statusTimerRef = React.useRef<number | null>(null);
  const colorPickerRafRef = React.useRef<number | null>(null);
  const colorCommitTimerRef = React.useRef<number | null>(null);
  const pendingColorHexRef = React.useRef<string | null>(null);
  const lastHandledSeqRef = React.useRef<number>(panelRequest?.seq ?? 0);

  const isColorCustomized =
    themeConfig.accent !== DEFAULT_TONE_THEME_CONFIG.accent ||
    themeConfig.canvas !== DEFAULT_TONE_THEME_CONFIG.canvas;
  const isTypographyCustomized =
    themeConfig.font !== DEFAULT_TONE_THEME_CONFIG.font ||
    themeConfig.fontSize !== DEFAULT_TONE_THEME_CONFIG.fontSize ||
    themeConfig.fontWeight !== DEFAULT_TONE_THEME_CONFIG.fontWeight;
  const isShapeCustomized =
    themeConfig.radius !== DEFAULT_TONE_THEME_CONFIG.radius ||
    themeConfig.density !== DEFAULT_TONE_THEME_CONFIG.density ||
    themeConfig.glass !== DEFAULT_TONE_THEME_CONFIG.glass;
  const isAnyCustomized = isColorCustomized || isTypographyCustomized || isShapeCustomized;

  const activeArchetype = React.useMemo(
    () =>
      TONE_THEME_ARCHETYPES.find((archetype) => {
        const cfg = archetype.config;
        return (
          themeConfig.accent === cfg.accent &&
          themeConfig.canvas === cfg.canvas &&
          themeConfig.font === cfg.font &&
          themeConfig.fontSize === cfg.fontSize &&
          themeConfig.density === cfg.density &&
          themeConfig.fontWeight === cfg.fontWeight &&
          themeConfig.radius === cfg.radius &&
          themeConfig.glass === (cfg.glass ?? DEFAULT_TONE_THEME_CONFIG.glass)
        );
      }) ?? null,
    [themeConfig]
  );

  React.useEffect(() => {
    if (derivedTheme.presetId) {
      setActiveFamilyId(findPaletteFamilyForPreset(derivedTheme.presetId));
    }
  }, [derivedTheme.presetId]);

  // Preload all font stylesheets + native Latin specimen sheet whenever Typography tab opens.
  React.useEffect(() => {
    if (activePanel === "font") {
      preloadFontPresetStylesheets();
    }
  }, [activePanel]);

  // Notify AppShell so header trigger maintains declarative aria-expanded / data-open state.
  React.useEffect(() => {
    onActivePanelChange?.(activePanel);
    return () => {
      onActivePanelChange?.(null);
    };
  }, [activePanel, onActivePanelChange]);

  const announceStatus = React.useCallback((message: string) => {
    setStatusMessage(message);
    if (statusTimerRef.current !== null) {
      window.clearTimeout(statusTimerRef.current);
    }
    statusTimerRef.current = window.setTimeout(() => {
      statusTimerRef.current = null;
      setStatusMessage("");
    }, 2000);
  }, []);

  const commitPendingColor = React.useCallback(() => {
    if (colorCommitTimerRef.current !== null) {
      window.clearTimeout(colorCommitTimerRef.current);
      colorCommitTimerRef.current = null;
    }
    if (colorPickerRafRef.current !== null) {
      window.cancelAnimationFrame(colorPickerRafRef.current);
      colorPickerRafRef.current = null;
    }
    const pending = pendingColorHexRef.current;
    if (pending && /^#[0-9a-f]{6}$/.test(pending)) {
      pendingColorHexRef.current = null;
      updateThemeConfig({ accent: pending });
      return true;
    }
    return false;
  }, [updateThemeConfig]);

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

  React.useEffect(() => {
    const bar = familyBarRef.current;
    if (!bar || activePanel !== "color") return;
    const update = () => {
      const max = bar.scrollWidth - bar.clientWidth;
      if (max <= 2) {
        setFamilyOverflow((prev) => (prev.start || prev.end ? { start: false, end: false } : prev));
        return;
      }
      const dist = Math.abs(bar.scrollLeft);
      const start = dist > 2;
      const end = dist < max - 2;
      setFamilyOverflow((prev) =>
        prev.start === start && prev.end === end ? prev : { start, end }
      );
    };
    update();
    bar.addEventListener("scroll", update, { passive: true });
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(update) : null;
    ro?.observe(bar);
    return () => {
      bar.removeEventListener("scroll", update);
      ro?.disconnect();
    };
  }, [activePanel, locale]);

  React.useEffect(
    () => () => {
      if (hoverTimerRef.current !== null) window.clearTimeout(hoverTimerRef.current);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      if (statusTimerRef.current !== null) window.clearTimeout(statusTimerRef.current);
      if (colorPickerRafRef.current !== null)
        window.cancelAnimationFrame(colorPickerRafRef.current);
      if (colorCommitTimerRef.current !== null) window.clearTimeout(colorCommitTimerRef.current);
    },
    []
  );

  const handleRandomize = React.useCallback(() => {
    commitPendingColor();
    clearHoverPreview();
    const pool = TONE_ALL_ACCENT_PRESETS;
    const picked = pool[Math.floor(Math.random() * pool.length)];
    if (picked) {
      updateThemeConfig({ accent: picked.id });
      announceStatus(getAccentPresetLabel(locale, picked, studioLabels));
    }
  }, [
    announceStatus,
    clearHoverPreview,
    commitPendingColor,
    locale,
    studioLabels,
    updateThemeConfig,
  ]);

  const handleSelectPreset = React.useCallback(
    (preset: ToneAccentPreset) => {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
        hoverTimerRef.current = null;
      }
      setHoveredPreset(null);
      updateThemeConfig({ accent: preset.id });
    },
    [updateThemeConfig]
  );

  const closeStudio = React.useCallback(() => {
    const closingEl = panelRef.current;
    const shouldRestoreFocus =
      typeof document !== "undefined" && Boolean(closingEl?.contains(document.activeElement));
    const committed = commitPendingColor();
    if (!committed) {
      clearHoverPreview();
    } else {
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
        hoverTimerRef.current = null;
      }
      setHoveredPreset(null);
    }
    setActivePanel(null);
    if (shouldRestoreFocus) {
      window.requestAnimationFrame(() => {
        const visibleTrigger = findVisibleStudioTrigger();
        if (visibleTrigger) {
          visibleTrigger.focus();
          return;
        }
        const mobileMenuBtn = document.querySelector<HTMLElement>(
          'button[aria-controls="mobile-nav-drawer"]'
        );
        if (mobileMenuBtn) {
          const rect = mobileMenuBtn.getBoundingClientRect();
          if (rect.width > 0 && rect.height > 0) {
            mobileMenuBtn.focus();
          }
        }
      });
    }
  }, [clearHoverPreview, commitPendingColor]);

  const { zIndex: studioZIndex } = useDialogA11y(activePanel !== null, panelRef, closeStudio, {
    lockScroll: true,
    inertBackground: true,
    restoreFocus: false,
    closeOnEscape: true,
  });

  const clearHoverPreviewRef = React.useRef(clearHoverPreview);
  clearHoverPreviewRef.current = clearHoverPreview;
  const commitPendingColorRef = React.useRef(commitPendingColor);
  commitPendingColorRef.current = commitPendingColor;

  React.useEffect(() => {
    if (!panelRequest || panelRequest.seq === lastHandledSeqRef.current) return;
    lastHandledSeqRef.current = panelRequest.seq;
    if (panelRequest.kind === "font") {
      preloadFontPresetStylesheets();
    }
    if (!commitPendingColorRef.current()) {
      clearHoverPreviewRef.current();
    }
    setActivePanel((prev) => {
      if (panelRequest.kind === "font") {
        return prev === "font" ? null : "font";
      }
      return prev !== null ? null : panelRequest.kind;
    });
  }, [panelRequest]);

  React.useEffect(() => {
    const flushBeforeToggle = () => {
      if (!commitPendingColorRef.current()) {
        clearHoverPreviewRef.current();
      }
    };
    const handleToggleStudio = () => {
      flushBeforeToggle();
      setActivePanel((prev) => (prev !== null ? null : "color"));
    };
    const handleToggleFont = () => {
      preloadFontPresetStylesheets();
      flushBeforeToggle();
      setActivePanel((prev) => (prev === "font" ? null : "font"));
    };
    const handleCloseAll = () => {
      flushBeforeToggle();
      setActivePanel(null);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing) return;
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === "," || e.code === "Comma")) {
        e.preventDefault();
        handleToggleStudio();
      }
    };
    window.addEventListener(OPEN_THEME_STUDIO_EVENT, handleToggleStudio);
    window.addEventListener(OPEN_FONT_STUDIO_EVENT, handleToggleFont);
    window.addEventListener(CLOSE_STUDIO_PANELS_EVENT, handleCloseAll);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener(OPEN_THEME_STUDIO_EVENT, handleToggleStudio);
      window.removeEventListener(OPEN_FONT_STUDIO_EVENT, handleToggleFont);
      window.removeEventListener(CLOSE_STUDIO_PANELS_EVENT, handleCloseAll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Close when clicking outside the modal panel
  React.useEffect(() => {
    if (!activePanel) return;
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        panelRef.current?.contains(target) ||
        target.closest("[data-tone-studio-panel]") ||
        target.closest("[data-tone-portal-layer]")
      ) {
        return;
      }
      if (target.closest("[data-theme-studio-trigger]")) return;
      if (!commitPendingColor()) {
        clearHoverPreview();
      }
      setActivePanel(null);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [activePanel, clearHoverPreview, commitPendingColor]);

  const activeFamily = React.useMemo(
    () => TONE_PALETTE_FAMILIES.find((f) => f.id === activeFamilyId) ?? TONE_PALETTE_FAMILIES[0]!,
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
            fontSize: themeConfig.fontSize,
            density: themeConfig.density,
            fontWeight: themeConfig.fontWeight,
            radius: themeConfig.radius,
          })
        : derivedTheme,
    [
      derivedTheme,
      hoveredPreset,
      themeConfig.canvas,
      themeConfig.density,
      themeConfig.font,
      themeConfig.fontSize,
      themeConfig.fontWeight,
      themeConfig.radius,
    ]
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

  const collisionRole = displayDerived.semanticCollision;
  const collisionHint =
    collisionRole === "danger"
      ? studioLabels.collisionHints.danger
      : collisionRole === "success"
        ? studioLabels.collisionHints.success
        : collisionRole === "warning"
          ? studioLabels.collisionHints.warning
          : null;

  const scheduleNormalizedHex = React.useCallback(
    (normalized: string) => {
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

  const handleColorPickerInput = React.useCallback(
    (raw: string) => {
      const fastHex = parseHexFast(raw);
      if (fastHex) {
        scheduleNormalizedHex(fastHex);
        return;
      }
      void parseColorToHexLazy(raw).then((normalized) => {
        if (normalized) {
          scheduleNormalizedHex(normalized);
        }
      });
    },
    [scheduleNormalizedHex]
  );

  const handleCopy = async (kind: "css" | "cli" | "ai" | "link") => {
    const text = buildThemeExportText(kind, themeConfig, derivedTheme, mode);
    const ok = await copyTextWithFallback(text);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    if (ok) {
      setCopyFailed(false);
      setCopiedType(kind);
      announceStatus(messages.actions.copied);
    } else {
      setCopiedType(null);
      setCopyFailed(true);
      announceStatus(studioLabels.copyFailedToast);
    }
    copyTimerRef.current = window.setTimeout(
      () => {
        copyTimerRef.current = null;
        setCopiedType(null);
        setCopyFailed(false);
      },
      ok ? 1500 : 2200
    );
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
    "tone-focus tone-pressable tone-press-icon inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] pointer-coarse:size-11 pointer-coarse:rounded-[var(--tone-radius-md)]";

  const showReset = isAnyCustomized;
  const resetLabel = messages.themeStudio.resetAll;

  const handleResetAll = () => {
    pendingColorHexRef.current = null;
    if (colorCommitTimerRef.current !== null) {
      window.clearTimeout(colorCommitTimerRef.current);
      colorCommitTimerRef.current = null;
    }
    if (colorPickerRafRef.current !== null) {
      window.cancelAnimationFrame(colorPickerRafRef.current);
      colorPickerRafRef.current = null;
    }
    clearHoverPreview();
    resetThemeConfig();
    announceStatus(messages.themeStudio.resetAll);
  };

  const handleSwitchTab = React.useCallback(
    (next: StudioPanelKind) => {
      if (!commitPendingColor()) {
        clearHoverPreview();
      } else {
        if (hoverTimerRef.current !== null) {
          window.clearTimeout(hoverTimerRef.current);
          hoverTimerRef.current = null;
        }
        setHoveredPreset(null);
      }
      if (next === "font") {
        preloadFontPresetStylesheets();
      }
      setActivePanel(next);
    },
    [clearHoverPreview, commitPendingColor]
  );

  const handleTabKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLButtonElement>, current: StudioPanelKind) => {
      const idx = STUDIO_TAB_ORDER.indexOf(current);
      let nextIdx: number | null = null;
      const forwardKey = isRtl ? "ArrowLeft" : "ArrowRight";
      const backKey = isRtl ? "ArrowRight" : "ArrowLeft";
      if (e.key === forwardKey) nextIdx = (idx + 1) % STUDIO_TAB_ORDER.length;
      else if (e.key === backKey)
        nextIdx = (idx - 1 + STUDIO_TAB_ORDER.length) % STUDIO_TAB_ORDER.length;
      else if (e.key === "Home") nextIdx = 0;
      else if (e.key === "End") nextIdx = STUDIO_TAB_ORDER.length - 1;
      if (nextIdx === null) return;
      e.preventDefault();
      const nextTab = STUDIO_TAB_ORDER[nextIdx]!;
      handleSwitchTab(nextTab);
      tabRefs.current[nextTab]?.focus();
    },
    [handleSwitchTab, isRtl]
  );

  const tabItems: ReadonlyArray<{ value: StudioPanelKind; label: string }> = [
    { value: "color", label: messages.themeStudio.tabColor },
    { value: "font", label: messages.themeStudio.tabTypography },
    { value: "shape", label: messages.themeStudio.tabShape },
  ];

  const presetMenuItems: ToneDropdownMenuItem[] = TONE_THEME_ARCHETYPES.map((archetype) => {
    const label = studioLabels.archetypes[archetype.id] ?? archetype.labelEn;
    const isActive = activeArchetype?.id === archetype.id;
    return {
      id: `archetype-${archetype.id}`,
      label,
      icon: isActive ? (
        <Check className="size-3.5 text-[var(--tone-ink)]" strokeWidth={1.75} absoluteStrokeWidth />
      ) : (
        <span className="inline-block size-3.5" />
      ),
      onSelect: () => {
        if (!commitPendingColor()) {
          clearHoverPreview();
        }
        updateThemeConfig({ ...archetype.config });
      },
    };
  });

  const copyMenuItems: ToneDropdownMenuItem[] = [
    {
      id: "copy-css",
      label: copiedType === "css" ? messages.actions.copied : messages.themeStudio.copyCssTitle,
      icon:
        copiedType === "css" ? (
          <Check
            className="size-3.5 text-[var(--tone-success)]"
            strokeWidth={1.75}
            absoluteStrokeWidth
          />
        ) : (
          <Copy
            className="size-3.5 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        ),
      onSelect: () => void handleCopy("css"),
    },
    {
      id: "copy-cli",
      label: copiedType === "cli" ? messages.actions.copied : messages.themeStudio.copyCliTitle,
      icon:
        copiedType === "cli" ? (
          <Check
            className="size-3.5 text-[var(--tone-success)]"
            strokeWidth={1.75}
            absoluteStrokeWidth
          />
        ) : (
          <Terminal
            className="size-3.5 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        ),
      onSelect: () => void handleCopy("cli"),
    },
    {
      id: "copy-ai",
      label: copiedType === "ai" ? messages.actions.copied : messages.themeStudio.copyAiTitle,
      icon:
        copiedType === "ai" ? (
          <Check
            className="size-3.5 text-[var(--tone-success)]"
            strokeWidth={1.75}
            absoluteStrokeWidth
          />
        ) : (
          <Cpu
            className="size-3.5 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        ),
      onSelect: () => void handleCopy("ai"),
    },
    { type: "separator" },
    {
      id: "copy-link",
      label: copiedType === "link" ? messages.actions.copied : messages.themeStudio.copyLinkTitle,
      icon:
        copiedType === "link" ? (
          <Check
            className="size-3.5 text-[var(--tone-success)]"
            strokeWidth={1.75}
            absoluteStrokeWidth
          />
        ) : (
          <Link2
            className="size-3.5 text-[var(--tone-ink-muted)]"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        ),
      onSelect: () => void handleCopy("link"),
    },
  ];

  const activePresetLabel = activeArchetype
    ? (studioLabels.archetypes[activeArchetype.id] ?? activeArchetype.labelEn)
    : messages.themeStudio.archetypesAria;

  const activeColorName = displayPreset
    ? getAccentPresetLabel(locale, displayPreset, studioLabels)
    : messages.themeStudio.customColor;

  const familyFadeMask =
    familyOverflow.start || familyOverflow.end
      ? `linear-gradient(to ${isRtl ? "left" : "right"}, ${
          familyOverflow.start ? "transparent 0%, #000 18px" : "#000 0%"
        }, ${familyOverflow.end ? "#000 calc(100% - 18px), transparent 100%" : "#000 100%"})`
      : undefined;

  return (
    <TonePortal>
      <AnimatePresence>
        {activePanel !== null ? (
          <React.Fragment key="theme-studio-overlay">
            <motion.div
              key="theme-studio-scrim"
              aria-hidden="true"
              data-tone-studio-scrim=""
              onClick={closeStudio}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: panelExitTransition }}
              transition={panelTransition}
              style={{ zIndex: studioZIndex, backgroundColor: "var(--tone-scrim)" }}
              className="tone-no-print fixed inset-0"
            />
            <div
              style={{ zIndex: studioZIndex }}
              className="tone-no-print pointer-events-none fixed inset-0 flex items-center justify-center p-3 pt-[max(1rem,var(--tone-safe-top))] pb-[max(1rem,var(--tone-safe-bottom))] sm:p-6"
            >
              <motion.div
                key="theme-studio"
                ref={panelRef}
                tabIndex={-1}
                data-tone-studio-panel="theme"
                data-tone-studio-tab={activePanel}
                data-tone-studio-isolated="true"
                role="dialog"
                aria-modal="true"
                aria-label={messages.themeStudio.colorPanelAria}
                data-tone-glass-host=""
                data-tone-glass-surface="true"
                initial={
                  motionMode === "normal" ? { opacity: 0, y: 8, scale: 0.975 } : { opacity: 0 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  motionMode === "normal"
                    ? { opacity: 0, y: 6, scale: 0.98, transition: panelExitTransition }
                    : { opacity: 0, transition: panelExitTransition }
                }
                transition={panelTransition}
                style={{ zIndex: studioZIndex }}
                className="tone-no-print tone-glass-floating pointer-events-auto relative flex max-h-[calc(100dvh-24px-var(--tone-safe-top)-var(--tone-safe-bottom))] w-full max-w-[540px] origin-center flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border text-[var(--tone-ink)] sm:max-h-[calc(100dvh-48px-var(--tone-safe-top)-var(--tone-safe-bottom))]"
              >
                <ToneGlassSurfaceProvider tier="floating">
                  <div className="relative z-10 flex min-h-0 flex-1 flex-col">
                    <span role="status" aria-live="polite" className="sr-only">
                      {statusMessage}
                    </span>
                    {/* Header · Static Calm Title + Reset All (when modified) + Close */}
                    <div className="flex items-center justify-between gap-2 px-3.5 pt-3 pb-2 sm:px-5 sm:pt-4 sm:pb-2.5 pointer-coarse:gap-1.5 pointer-coarse:px-3 pointer-coarse:pt-2.5 pointer-coarse:pb-1.5">
                      <h2 className="text-[15px] leading-tight font-medium tracking-[-0.015em] text-[var(--tone-ink)]">
                        {messages.themeStudio.colorPanelAria}
                      </h2>

                      <div className="flex shrink-0 items-center gap-1 pointer-coarse:gap-0.5">
                        <AnimatePresence initial={false}>
                          {showReset ? (
                            <motion.button
                              key="theme-studio-reset-all"
                              type="button"
                              initial={
                                motionMode === "normal"
                                  ? { opacity: 0, scale: 0.82 }
                                  : { opacity: 0 }
                              }
                              animate={{ opacity: 1, scale: 1, transition: resetEnterTransition }}
                              exit={
                                motionMode === "normal"
                                  ? { opacity: 0, scale: 0.82, transition: resetExitTransition }
                                  : { opacity: 0, transition: resetExitTransition }
                              }
                              onClick={handleResetAll}
                              aria-label={resetLabel}
                              title={resetLabel}
                              className={iconBtnCls}
                            >
                              <RotateCcw
                                className="size-3.5"
                                strokeWidth={1.5}
                                absoluteStrokeWidth
                              />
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

                    {/* Single-Row Underline Tabs + Quiet Presets Dropdown (Zero Stacked Rows) */}
                    <div className="flex items-center justify-between gap-3 border-b border-[var(--tone-border-subtle)] px-3.5 sm:px-5">
                      <div
                        role="tablist"
                        aria-label={messages.themeStudio.tabsAria}
                        className="flex shrink-0 items-center gap-4 sm:gap-5"
                      >
                        {tabItems.map((tab) => {
                          const selected = activePanel === tab.value;
                          return (
                            <button
                              key={tab.value}
                              id={`tone-studio-tab-${tab.value}`}
                              ref={(el) => {
                                tabRefs.current[tab.value] = el;
                              }}
                              type="button"
                              role="tab"
                              aria-selected={selected}
                              aria-controls={`tone-studio-tabpanel-${tab.value}`}
                              tabIndex={selected ? 0 : -1}
                              onClick={() => handleSwitchTab(tab.value)}
                              onKeyDown={(e) => handleTabKeyDown(e, tab.value)}
                              className={`tone-touch-target tone-focus relative inline-flex cursor-pointer items-center pt-1 pb-2.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)] sm:pb-3 pointer-coarse:min-h-11 ${
                                selected
                                  ? "text-[var(--tone-ink)]"
                                  : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                              }`}
                            >
                              <span>{tab.label}</span>
                              {selected ? (
                                <motion.span
                                  layoutId="tone-studio-tab-underline"
                                  transition={
                                    motionMode === "normal" ? TONE_SPRING_SNAPPY : { duration: 0 }
                                  }
                                  className="absolute right-0 -bottom-px left-0 h-[1.5px] rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink)]"
                                />
                              ) : null}
                            </button>
                          );
                        })}
                      </div>

                      <div className="pb-1.5 sm:pb-2">
                        <ToneDropdownMenu
                          align="end"
                          locale={locale}
                          mobileTitle={messages.themeStudio.archetypesAria}
                          items={presetMenuItems}
                          trigger={
                            <button
                              type="button"
                              data-theme-presets-trigger=""
                              aria-label={messages.themeStudio.archetypesAria}
                              className="tone-touch-target tone-focus tone-pressable inline-flex h-7 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-2 text-[12.5px] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] pointer-coarse:h-11"
                            >
                              <span className="max-w-[96px] truncate">{activePresetLabel}</span>
                              <ChevronDown
                                className="size-3.5 text-[var(--tone-ink-muted)]"
                                strokeWidth={1.5}
                                absoluteStrokeWidth
                              />
                            </button>
                          }
                        />
                      </div>
                    </div>

                    {/* Fixed-Height Content Stage — 0px Height Jump Across All 3 Tabs */}
                    <div
                      role="tabpanel"
                      id={`tone-studio-tabpanel-${activePanel}`}
                      aria-labelledby={`tone-studio-tab-${activePanel}`}
                      className="tone-scrollbar h-[min(396px,60dvh)] overflow-y-auto overscroll-contain sm:h-[348px]"
                    >
                      {activePanel === "color" ? (
                        <ThemeStudioColorTab
                          locale={locale}
                          isDark={isDark}
                          messages={messages}
                          studioLabels={studioLabels}
                          themeConfig={themeConfig}
                          derivedTheme={derivedTheme}
                          displayDerived={displayDerived}
                          activeFamily={activeFamily}
                          activeColorName={activeColorName}
                          collisionHint={collisionHint}
                          showContrastDetail={showContrastDetail}
                          setShowContrastDetail={setShowContrastDetail}
                          familyBarRef={familyBarRef}
                          familyFadeMask={familyFadeMask}
                          iconBtnCls={iconBtnCls}
                          setActiveFamilyId={setActiveFamilyId}
                          updateThemeConfig={updateThemeConfig}
                          previewThemeConfig={previewThemeConfig}
                          scheduleAccentPreview={scheduleAccentPreview}
                          clearHoverPreview={clearHoverPreview}
                          onSelectPreset={handleSelectPreset}
                          onRandomize={handleRandomize}
                          onColorPickerInput={handleColorPickerInput}
                        />
                      ) : activePanel === "font" ? (
                        <ThemeStudioTypographyTab
                          locale={locale}
                          messages={messages}
                          studioLabels={studioLabels}
                          themeConfig={themeConfig}
                          updateThemeConfig={updateThemeConfig}
                          previewThemeConfig={previewThemeConfig}
                        />
                      ) : (
                        <ThemeStudioShapeTab
                          locale={locale}
                          messages={messages}
                          themeConfig={themeConfig}
                          updateThemeConfig={updateThemeConfig}
                          previewThemeConfig={previewThemeConfig}
                        />
                      )}
                    </div>

                    {/* Footer · Single Progressive-Disclosure Copy Menu (CSS | CLI | AI | Link) */}
                    <div className="flex items-center justify-end border-t border-[var(--tone-border-subtle)] px-3.5 py-2.5 sm:px-5 sm:py-3">
                      <ToneDropdownMenu
                        side="top"
                        align="end"
                        locale={locale}
                        mobileTitle={messages.actions.copy}
                        items={copyMenuItems}
                        trigger={
                          <ToneButton
                            variant="secondary"
                            size="sm"
                            data-theme-copy-trigger=""
                            aria-label={messages.actions.copy}
                            className="gap-1.5 px-3"
                          >
                            <span aria-hidden="true" className="icon-swap">
                              <Copy
                                className="size-3.5 text-[var(--tone-ink-muted)]"
                                strokeWidth={1.5}
                                absoluteStrokeWidth
                                data-shown={copiedType === null && !copyFailed}
                              />
                              <Check
                                className="size-3.5 text-[var(--tone-success)]"
                                strokeWidth={1.5}
                                absoluteStrokeWidth
                                data-shown={copiedType !== null}
                              />
                              <X
                                className="size-3.5 text-[var(--tone-danger-ink)]"
                                strokeWidth={1.5}
                                absoluteStrokeWidth
                                data-shown={copyFailed}
                              />
                            </span>
                            <span>
                              {copyFailed
                                ? studioLabels.copyFailedShort
                                : copiedType !== null
                                  ? messages.actions.copied
                                  : messages.actions.copy}
                            </span>
                            <ChevronDown
                              className="size-3.5 text-[var(--tone-ink-muted)]"
                              strokeWidth={1.5}
                              absoluteStrokeWidth
                            />
                          </ToneButton>
                        }
                      />
                    </div>
                  </div>
                </ToneGlassSurfaceProvider>
              </motion.div>
            </div>
          </React.Fragment>
        ) : null}
      </AnimatePresence>
    </TonePortal>
  );
}
