import { ToneGlass } from "@registry/systems/brands/tone/primitives";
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
  Moon,
  Pipette,
  RotateCcw,
  Sun,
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

const STUDIO_SPRING = {
  type: "spring" as const,
  stiffness: 520,
  damping: 36,
  mass: 0.7,
};

interface EyeDropperCtor {
  new (): { open: () => Promise<{ sRGBHex: string }> };
}

function getEyeDropperCtor(): EyeDropperCtor | null {
  if (typeof window === "undefined") return null;
  const ctor = (window as unknown as { EyeDropper?: EyeDropperCtor }).EyeDropper;
  return typeof ctor === "function" ? ctor : null;
}

export function GlobalThemeStudio() {
  const {
    locale,
    mode,
    setMode,
    themeConfig,
    derivedTheme,
    isThemeCustomized,
    updateThemeConfig,
    previewThemeConfig,
    resetThemeConfig,
  } = useGallery();
  const isZh = locale === "zh";
  const isDark = mode === "dark";

  const [open, setOpen] = React.useState(false);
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

  React.useEffect(() => {
    const handleToggle = () => {
      setOpen((prev) => {
        if (prev) clearHoverPreview();
        return !prev;
      });
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === "t") {
        e.preventDefault();
        handleToggle();
        return;
      }
      if (!open) return;
      if (e.key === "Escape") {
        clearHoverPreview();
        setOpen(false);
      } else if (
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

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          ref={panelRef}
          role="dialog"
          aria-label={isZh ? "调色台" : "Theme Studio"}
          initial={{ opacity: 0, y: -6, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.97 }}
          transition={STUDIO_SPRING}
          className="fixed top-[calc(72px+var(--tone-safe-top))] right-[max(1rem,var(--tone-safe-right))] z-50 max-h-[calc(100dvh-88px-var(--tone-safe-top)-var(--tone-safe-bottom))] w-[calc(100vw-32px)] max-w-[348px] origin-top-right sm:right-[max(1.5rem,var(--tone-safe-right))]"
        >
          <ToneGlass
            tier="floating"
            rounded="xl"
            frost={86}
            className="tone-scrollbar flex max-h-[calc(100dvh-88px-var(--tone-safe-top)-var(--tone-safe-bottom))] flex-col gap-3 overflow-y-auto overscroll-contain p-4 text-[var(--tone-ink)]"
          >
            {/* Row 1 · Quiet Header */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="size-2.5 rounded-full ring-1 ring-black/10 transition-colors duration-150 dark:ring-white/20"
                  style={{ backgroundColor: displayVars["--tone-accent"] }}
                />
                <span className="text-[13.5px] font-medium tracking-[-0.01em] text-[var(--tone-ink)]">
                  {isZh ? "调色台" : "Theme"}
                </span>
              </div>

              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={handleRandomize}
                  aria-label={isZh ? "随机配色 (R)" : "Randomize (R)"}
                  title={isZh ? "随机灵感 (快捷键 R)" : "Randomize (Press R)"}
                  className="tone-focus inline-flex size-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)]"
                >
                  <Dices className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy("link")}
                  aria-label={isZh ? "复制分享链接" : "Copy shareable link"}
                  title={isZh ? "复制当前配色分享链接" : "Copy shareable theme URL"}
                  className="tone-focus inline-flex size-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)]"
                >
                  {copiedType === "link" ? (
                    <Check className="size-3.5 text-[var(--tone-success)]" />
                  ) : (
                    <Link2 className="size-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setMode(isDark ? "light" : "dark")}
                  aria-label={isDark ? (isZh ? "浅色模式" : "Light") : isZh ? "深色模式" : "Dark"}
                  title={isDark ? (isZh ? "浅色模式" : "Light") : isZh ? "深色模式" : "Dark"}
                  className="tone-focus inline-flex size-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)]"
                >
                  {isDark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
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
                    className="tone-focus inline-flex size-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)]"
                  >
                    <RotateCcw className="size-3.5" />
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => {
                    clearHoverPreview();
                    setOpen(false);
                  }}
                  aria-label={isZh ? "关闭" : "Close"}
                  className="tone-focus inline-flex size-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-subtle)] hover:text-[var(--tone-ink)]"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            </div>

            {/* Row 2 · 90% Neutral Ground Temperature (4 Curated Canvases) */}
            <div
              onMouseLeave={() => previewThemeConfig(null)}
              className="grid grid-cols-4 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)]/90 p-0.5 ring-1 ring-[var(--site-border)]"
            >
              {TONE_CANVAS_PRESETS.map((canvas) => {
                const selected = themeConfig.canvas === canvas.id;
                return (
                  <button
                    key={canvas.id}
                    type="button"
                    onClick={() => updateThemeConfig({ canvas: canvas.id })}
                    onMouseEnter={() => previewThemeConfig({ canvas: canvas.id })}
                    className="tone-focus relative inline-flex h-7 cursor-pointer items-center justify-center gap-1.5 rounded-[var(--tone-radius-sm)] text-[11.5px] font-medium"
                  >
                    {selected ? (
                      <motion.span
                        layoutId="tone-studio-canvas"
                        transition={STUDIO_SPRING}
                        className="absolute inset-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
                      />
                    ) : null}
                    <span
                      style={{
                        backgroundColor: isDark ? canvas.swatchDark : canvas.swatchLight,
                      }}
                      className="relative z-10 size-2.5 rounded-full ring-1 ring-black/15 dark:ring-white/25"
                    />
                    <span
                      className={`relative z-10 transition-colors ${
                        selected ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-muted)]"
                      }`}
                    >
                      {isZh ? canvas.labelZh : canvas.labelEn}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Row 3 · Single-Row 6 Open-Source Color Systems with Spring Pill */}
            <div
              role="tablist"
              aria-label={isZh ? "开源色系" : "Color systems"}
              className="grid grid-cols-6 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)]/90 p-0.5 ring-1 ring-[var(--site-border)]"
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
                    className="tone-focus relative h-7 cursor-pointer rounded-[var(--tone-radius-sm)] text-[11px] font-medium"
                  >
                    {selected ? (
                      <motion.span
                        layoutId="tone-studio-family"
                        transition={STUDIO_SPRING}
                        className="absolute inset-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
                      />
                    ) : null}
                    <span
                      className={`relative z-10 transition-colors ${
                        selected
                          ? "text-[var(--tone-ink)]"
                          : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                      }`}
                    >
                      {FAMILY_SHORT_LABELS[family.id]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Row 4 · Spectral Tactile Swatch Dot Matrix (Live Hover Preview + Spring Ring) */}
            <div
              onMouseLeave={clearHoverPreview}
              className="grid grid-cols-7 place-items-center gap-y-2.5 py-1"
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
                    className="tone-focus relative flex size-7 cursor-pointer items-center justify-center rounded-full ring-1 ring-black/12 transition-transform duration-150 ring-inset hover:scale-110 dark:ring-white/18"
                  >
                    {active ? (
                      <>
                        <motion.span
                          layoutId="tone-studio-ring"
                          transition={STUDIO_SPRING}
                          className="pointer-events-none absolute -inset-[3px] rounded-full ring-2 ring-[var(--tone-ink)]"
                        />
                        <Check
                          className="relative z-10 size-3.5"
                          strokeWidth={2.75}
                          style={{ color: tokens.onAccent }}
                        />
                      </>
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* Row 5 · 90 / 9 / 1 Restraint Micro-Bar + Single-Line Readout */}
            <div className="space-y-2 border-t border-[var(--site-border)]/80 pt-3">
              <div
                title={
                  isZh
                    ? "90% 中性画布 · 9% 墨迹层级 · 1% 点睛色"
                    : "90% Canvas · 9% Ink · 1% Accent"
                }
                className="flex h-1.5 w-full overflow-hidden rounded-full ring-1 ring-[var(--site-border)]"
              >
                <span
                  style={{ width: "86%", backgroundColor: displayVars["--tone-bg-stage"] }}
                  className="h-full transition-colors duration-150"
                />
                <span
                  style={{ width: "11%", backgroundColor: "var(--tone-ink)" }}
                  className="h-full transition-colors duration-150"
                />
                <span
                  style={{ width: "3%", backgroundColor: displayVars["--tone-accent"] }}
                  className="h-full transition-colors duration-150"
                />
              </div>

              <div className="flex items-center justify-between gap-2 text-[12px]">
                <div className="flex min-w-0 items-center gap-1.5">
                  <span className="truncate font-medium text-[var(--tone-ink)]">
                    {displayPreset
                      ? isZh
                        ? displayPreset.labelZh
                        : displayPreset.labelEn
                      : isZh
                        ? "自定义"
                        : "Custom"}
                  </span>
                  <span className="truncate text-[11px] text-[var(--tone-ink-faint)]">
                    {displayPreset ? displayPreset.source : "OKLCH"}
                  </span>
                  {collisionHint ? (
                    <span
                      title={collisionHint}
                      aria-label={collisionHint}
                      className="inline-flex shrink-0 items-center text-[var(--tone-warning-ink)]"
                    >
                      <AlertTriangle className="size-3" />
                    </span>
                  ) : null}
                </div>
                <span
                  title={`WCAG 2.1 ${displayInkWcag.grade} ${displayInkWcag.formatted} · APCA-W3 Lc ${displayInkLc}`}
                  className="tone-tabular shrink-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-accent-soft)] px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-[var(--tone-accent-ink)]"
                >
                  {displayInkWcag.grade} {displayInkWcag.ratio.toFixed(1)} · Lc {displayInkLc}
                </span>
              </div>
            </div>

            {/* Row 6 · Custom HEX + Native EyeDropper + Copy Actions */}
            <div className="flex items-center gap-1.5">
              <label
                title={isZh ? "自定义 HEX" : "Custom HEX"}
                className="inline-flex h-8 flex-1 cursor-pointer items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--tone-bg-surface)]/80 px-2.5 hover:border-[var(--tone-border-hover)]"
              >
                <span className="relative size-3.5 shrink-0 overflow-hidden rounded-full ring-1 ring-black/15 dark:ring-white/20">
                  <input
                    type="color"
                    value={derivedTheme.accentHex}
                    onChange={(e) => handleHexChange(e.target.value)}
                    aria-label={isZh ? "取色器" : "Color picker"}
                    className="absolute -inset-2 size-7 cursor-pointer border-0 bg-transparent p-0"
                  />
                </span>
                <input
                  type="text"
                  value={customHex}
                  onChange={(e) => handleHexChange(e.target.value)}
                  spellCheck={false}
                  aria-label="HEX"
                  className="w-full min-w-0 bg-transparent font-mono text-[16px] text-[var(--tone-ink)] uppercase focus:outline-none sm:text-[12px]"
                />
              </label>

              {hasEyeDropper ? (
                <button
                  type="button"
                  onClick={() => void handlePickEyeDropper()}
                  aria-label={isZh ? "屏幕吸管取色" : "Screen eyedropper"}
                  title={isZh ? "吸取屏幕任意品牌色" : "Pick any color from screen"}
                  className="tone-focus tone-pressable inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--tone-bg-surface)]/80 text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
                >
                  <Pipette className="size-3.5" />
                </button>
              ) : null}

              <button
                type="button"
                onClick={() => void handleCopy("css")}
                title={isZh ? "复制 CSS 变量" : "Copy CSS variables"}
                className="tone-focus tone-pressable inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--tone-bg-surface)]/80 px-2.5 text-[12px] font-medium text-[var(--tone-ink)] hover:border-[var(--tone-border-hover)]"
              >
                {copiedType === "css" ? (
                  <Check className="size-3.5 text-[var(--tone-success)]" />
                ) : (
                  <Copy className="size-3.5 text-[var(--tone-ink-muted)]" />
                )}
                <span>CSS</span>
              </button>

              <button
                type="button"
                onClick={() => void handleCopy("cli")}
                title={isZh ? "复制 shadcn CLI 命令" : "Copy shadcn CLI command"}
                className="tone-focus tone-pressable inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-2.5 text-[12px] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
              >
                {copiedType === "cli" ? (
                  <Check className="size-3.5" />
                ) : (
                  <Terminal className="size-3.5" />
                )}
                <span>CLI</span>
              </button>
            </div>
          </ToneGlass>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
