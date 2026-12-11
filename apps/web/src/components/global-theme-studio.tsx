import { ToneGlass } from "@registry/systems/brands/tone/modules/glass";
import { TONE_SPRING_SNAPPY } from "@registry/systems/brands/tone/modules/motion-tokens";
import { useModalStack } from "@registry/systems/brands/tone/modules/portal";
import {
  deriveToneOklchTheme,
  findPaletteFamilyForPreset,
  TONE_ALL_ACCENT_PRESETS,
  TONE_BRAND_HOUSE,
  TONE_CANVAS_PRESETS,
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
import { useGallery } from "@/state/gallery-store";

export const OPEN_THEME_STUDIO_EVENT = "tonenote:open-theme-studio";

export function dispatchOpenThemeStudio() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_THEME_STUDIO_EVENT));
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

interface EyeDropperCtor {
  new (): { open: () => Promise<{ sRGBHex: string }> };
}

function getEyeDropperCtor(): EyeDropperCtor | null {
  if (typeof window === "undefined") return null;
  const ctor = (window as unknown as { EyeDropper?: EyeDropperCtor }).EyeDropper;
  return typeof ctor === "function" ? ctor : null;
}

export function GlobalThemeStudio({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const {
    locale,
    mode,
    themeConfig,
    derivedTheme,
    isThemeCustomized,
    updateThemeConfig,
    previewThemeConfig,
    resetThemeConfig,
  } = useGallery();
  const isZh = locale === "zh";
  const isDark = mode === "dark";

  const [open, setOpen] = React.useState(defaultOpen);
  const [activeFamilyId, setActiveFamilyId] = React.useState<TonePaletteFamilyId>(() =>
    findPaletteFamilyForPreset(derivedTheme.presetId)
  );
  const [hoveredPreset, setHoveredPreset] = React.useState<ToneAccentPreset | null>(null);
  const [customHex, setCustomHex] = React.useState(derivedTheme.accentHex);
  const [copiedType, setCopiedType] = React.useState<"css" | "cli" | "link" | null>(null);
  const [hasEyeDropper, setHasEyeDropper] = React.useState(false);
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const hoverTimerRef = React.useRef<number | null>(null);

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

  // Sync open state onto header trigger button for crisp active feedback.
  React.useEffect(() => {
    const triggers = document.querySelectorAll<HTMLElement>("[data-theme-studio-trigger]");
    for (const el of triggers) {
      el.dataset.open = open ? "true" : "false";
      el.setAttribute("aria-expanded", open ? "true" : "false");
    }
    return () => {
      for (const el of triggers) {
        el.dataset.open = "false";
        el.setAttribute("aria-expanded", "false");
      }
    };
  }, [open]);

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

  const scheduleAccentPreview = React.useCallback(
    (preset: ToneAccentPreset) => {
      setHoveredPreset(preset);
      if (hoverTimerRef.current !== null) {
        window.clearTimeout(hoverTimerRef.current);
      }
      hoverTimerRef.current = window.setTimeout(() => {
        previewThemeConfig({ accent: preset.id });
      }, 45);
    },
    [previewThemeConfig]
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
    const shouldRestoreFocus =
      typeof document !== "undefined" &&
      Boolean(panelRef.current?.contains(document.activeElement));
    clearHoverPreview();
    setOpen(false);
    if (shouldRestoreFocus) {
      window.requestAnimationFrame(() => {
        const trigger = document.querySelector<HTMLElement>("[data-theme-studio-trigger]");
        trigger?.focus();
      });
    }
  }, [clearHoverPreview]);

  const { zIndex: studioZIndex } = useModalStack(open, closeStudio, "floating");

  React.useEffect(() => {
    const handleToggle = () => {
      setOpen((prev) => {
        if (prev) clearHoverPreview();
        return !prev;
      });
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing) return;
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "t") {
        e.preventDefault();
        handleToggle();
        return;
      }
      if (!open) return;
      if (
        e.key.toLowerCase() === "r" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
      ) {
        e.preventDefault();
        handleRandomize();
      }
    };
    window.addEventListener(OPEN_THEME_STUDIO_EVENT, handleToggle);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener(OPEN_THEME_STUDIO_EVENT, handleToggle);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [clearHoverPreview, handleRandomize, open]);

  // Close when clicking outside the floating popover (no full-screen dim overlay)
  React.useEffect(() => {
    if (!open) return;
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (panelRef.current?.contains(target)) return;
      if (target.closest("[data-theme-studio-trigger]")) return;
      clearHoverPreview();
      setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [clearHoverPreview, open]);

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
        ? deriveToneOklchTheme({ accent: hoveredPreset.id, canvas: themeConfig.canvas })
        : derivedTheme,
    [derivedTheme, hoveredPreset, themeConfig.canvas]
  );
  const displayInkWcag = isDark ? displayDerived.wcag.darkInk : displayDerived.wcag.lightInk;
  const displayInkLc = isDark ? displayDerived.apca.darkInkLc : displayDerived.apca.lightInkLc;
  const displayVars = isDark ? displayDerived.darkVars : displayDerived.lightVars;
  const collisionRole = displayDerived.semanticCollision;
  const collisionHint =
    collisionRole === "danger"
      ? isZh
        ? "品牌色与报错红相近，表单校验建议配合图标双编码"
        : "Near danger red — pair error states with icons"
      : collisionRole === "success"
        ? isZh
          ? "品牌色与成功绿相近，状态提示建议配合图标区分"
          : "Near success green — distinguish states with icons"
        : collisionRole === "warning"
          ? isZh
            ? "品牌色与警示黄相近，高风险提示建议增强边框对比"
            : "Near warning amber — reinforce warning contrast"
          : null;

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

  const handleCopy = async (kind: "css" | "cli" | "link") => {
    let text = "";
    if (kind === "css") {
      text = derivedTheme.css;
    } else if (kind === "cli") {
      const params = new URLSearchParams();
      if (themeConfig.accent !== "terracotta") params.set("accent", themeConfig.accent);
      if (themeConfig.canvas !== "sand") params.set("canvas", themeConfig.canvas);
      const qs = params.toString();
      text = `npx shadcn@latest add "${TONE_BRAND_HOUSE.siteUrl}/r/tone/theme.json${qs ? `?${qs}` : ""}"`;
    } else if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.set("accent", themeConfig.accent);
      if (themeConfig.canvas !== "sand") {
        url.searchParams.set("canvas", themeConfig.canvas);
      } else {
        url.searchParams.delete("canvas");
      }
      url.searchParams.set("mode", mode);
      text = url.toString();
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopiedType(kind);
      window.setTimeout(() => setCopiedType(null), 1500);
    } catch {
      // Ignore clipboard failures.
    }
  };

  const iconBtnCls =
    "tone-focus tone-pressable inline-flex size-6.5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] pointer-coarse:size-11 pointer-coarse:rounded-[var(--tone-radius-md)]";

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-label={isZh ? "调色台" : "Theme Studio"}
          initial={{ opacity: 0, y: -6, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.98 }}
          transition={TONE_SPRING_SNAPPY}
          style={{ zIndex: studioZIndex }}
          className="tone-no-print fixed top-[calc(70px+var(--tone-safe-top))] right-[max(1rem,var(--tone-safe-right))] max-h-[calc(100dvh-86px-var(--tone-safe-top)-var(--tone-safe-bottom))] w-[calc(100vw-32px)] max-w-[348px] origin-top-right sm:right-[max(1.5rem,var(--tone-safe-right))] pointer-coarse:right-[max(0.75rem,var(--tone-safe-right))] pointer-coarse:w-[calc(100vw-24px)] pointer-coarse:max-w-[360px]"
        >
          <ToneGlass
            tier="floating"
            rounded="xl"
            frost={90}
            className="tone-scrollbar flex max-h-[calc(100dvh-86px-var(--tone-safe-top)-var(--tone-safe-bottom))] flex-col overflow-y-auto overscroll-contain text-[var(--tone-ink)]"
          >
            {/* Header · Live Color Readout + Quiet Utility Icons */}
            <div className="flex items-center justify-between gap-2 px-3.5 pt-3.5 pb-2.5 pointer-coarse:gap-1.5 pointer-coarse:px-2.5 pointer-coarse:pt-2 pointer-coarse:pb-1.5">
              <div className="flex min-w-0 flex-1 items-center gap-2 pointer-coarse:gap-1.5">
                <span
                  className="size-3 shrink-0 rounded-[4px] ring-1 ring-[var(--tone-border-strong)] transition-colors duration-[var(--tone-dur-micro)] ring-inset"
                  style={{ backgroundColor: displayVars["--tone-accent"] }}
                />
                <div className="flex min-w-0 flex-1 items-baseline gap-1.5 pointer-coarse:flex-col pointer-coarse:items-start pointer-coarse:gap-0.5">
                  <div className="flex max-w-full min-w-0 shrink-0 items-center gap-1">
                    <span className="truncate text-[14px] leading-tight font-medium tracking-[-0.01em] text-[var(--tone-ink)]">
                      {displayPreset
                        ? isZh
                          ? displayPreset.labelZh
                          : displayPreset.labelEn
                        : isZh
                          ? "自定义色"
                          : "Custom"}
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
                  <span className="w-full min-w-0 truncate text-[13px] leading-tight text-[var(--tone-ink-faint)]">
                    {displayPreset ? displayPreset.source : "OKLCH"}
                  </span>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-0.5 pointer-coarse:gap-0">
                <button
                  type="button"
                  onClick={handleRandomize}
                  aria-label={isZh ? "随机配色 (R)" : "Randomize (R)"}
                  title={isZh ? "随机灵感 (快捷键 R)" : "Randomize (Press R)"}
                  className={iconBtnCls}
                >
                  <Dices className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                </button>
                <button
                  type="button"
                  onClick={() => void handleCopy("link")}
                  aria-label={isZh ? "复制分享链接" : "Copy shareable link"}
                  title={isZh ? "复制当前配色分享链接" : "Copy shareable theme URL"}
                  className={iconBtnCls}
                >
                  {copiedType === "link" ? (
                    <Check
                      className="size-3.5 text-[var(--tone-success)]"
                      strokeWidth={1.5}
                      absoluteStrokeWidth
                    />
                  ) : (
                    <Link2 className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                  )}
                </button>
                {isThemeCustomized ? (
                  <button
                    type="button"
                    onClick={() => {
                      clearHoverPreview();
                      resetThemeConfig();
                    }}
                    aria-label={isZh ? "重置默认" : "Reset"}
                    title={isZh ? "重置默认" : "Reset"}
                    className={iconBtnCls}
                  >
                    <RotateCcw className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={closeStudio}
                  aria-label={isZh ? "关闭" : "Close"}
                  className={iconBtnCls}
                >
                  <X className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                </button>
              </div>
            </div>

            {/* Section 1 · 90% Neutral Canvas (4 Paper Swatch Chips) */}
            <div className="px-3.5 pb-3">
              <div className="mb-2 flex items-center justify-between text-[13px] font-medium text-[var(--tone-ink-muted)]">
                <span>{isZh ? "画布底色" : "Canvas"}</span>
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
                      className={`tone-focus inline-flex h-8.5 cursor-pointer items-center justify-center gap-1.5 rounded-[var(--tone-radius-md)] px-1.5 text-[13px] font-medium transition-[background-color,color,box-shadow] duration-[var(--tone-dur-micro)] pointer-coarse:h-11 ${
                        selected
                          ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] ring-1 ring-[var(--tone-ink)]/30"
                          : "bg-[var(--tone-bg-subtle)]/70 text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)]"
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

            {/* Section 2 · 1% Accent (Underline Family Tabs + G² Squircle Swatch Matrix) */}
            <div className="border-t border-[var(--tone-border-subtle)] px-3.5 pt-2.5 pb-3">
              <div
                role="tablist"
                aria-label={isZh ? "开源色系" : "Color systems"}
                className="mb-2.5 flex items-center justify-between gap-1 border-b border-[var(--tone-border-subtle)]"
              >
                {TONE_PALETTE_FAMILIES.map((family) => {
                  const selected = family.id === activeFamily.id;
                  return (
                    <button
                      key={family.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveFamilyId(family.id)}
                      title={`${family.nameEn} · ${family.repo} (${family.presets.length})`}
                      className={`tone-focus relative cursor-pointer px-1 pb-2 text-[13px] font-medium transition-colors duration-[var(--tone-dur-micro)] pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center pointer-coarse:px-1.5 pointer-coarse:pb-0 ${
                        selected
                          ? "text-[var(--tone-ink)]"
                          : "text-[var(--tone-ink-faint)] hover:text-[var(--tone-ink)]"
                      }`}
                    >
                      {FAMILY_SHORT_LABELS[family.id]}
                      {selected ? (
                        <motion.span
                          layoutId="tone-studio-family-line"
                          transition={TONE_SPRING_SNAPPY}
                          className="absolute inset-x-0 -bottom-px h-[1.5px] rounded-full bg-[var(--tone-ink)]"
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>

              <div
                onMouseLeave={clearHoverPreview}
                className="grid grid-cols-7 place-items-center gap-y-2 py-0.5"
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
              <div className="flex h-9 items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)] px-2.5 transition-[border-color,box-shadow] duration-[var(--tone-dur-micro)] focus-within:border-[var(--tone-control-accent)] focus-within:shadow-[var(--tone-shadow-input-focus)] pointer-coarse:h-11">
                <label
                  title={isZh ? "自定义 HEX" : "Custom HEX"}
                  className="relative size-4 shrink-0 cursor-pointer overflow-hidden rounded-[4px] ring-1 ring-[var(--tone-border-strong)] pointer-coarse:size-5"
                >
                  <input
                    type="color"
                    value={derivedTheme.accentHex}
                    onChange={(e) => handleHexChange(e.target.value)}
                    aria-label={isZh ? "取色器" : "Color picker"}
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
                    aria-label={isZh ? "屏幕吸管取色" : "Screen eyedropper"}
                    title={isZh ? "吸取屏幕任意品牌色" : "Pick any color from screen"}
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
                <button
                  type="button"
                  onClick={() => void handleCopy("css")}
                  title={isZh ? "复制 CSS 变量" : "Copy CSS variables"}
                  className="tone-focus tone-pressable inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[13px] font-medium text-[var(--tone-ink)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)] pointer-coarse:h-11"
                >
                  {copiedType === "css" ? (
                    <>
                      <Check
                        className="size-3.5 text-[var(--tone-success)]"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                      />
                      <span>{isZh ? "已复制" : "Copied"}</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="size-3.5 text-[var(--tone-ink-muted)]"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                      />
                      <span>{isZh ? "复制 CSS" : "Copy CSS"}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => void handleCopy("cli")}
                  title={isZh ? "复制 shadcn CLI 命令" : "Copy shadcn CLI command"}
                  className="tone-focus tone-pressable inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] text-[13px] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)] pointer-coarse:h-11"
                >
                  {copiedType === "cli" ? (
                    <>
                      <Check className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                      <span>{isZh ? "已复制" : "Copied"}</span>
                    </>
                  ) : (
                    <>
                      <Terminal className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                      <span>{isZh ? "复制 CLI" : "Copy CLI"}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </ToneGlass>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
