import { ToneGlass, type ToneGlassClarity } from "@registry/systems/brands/tone/modules/glass";
import {
  resolveToneTransition,
  TONE_INSTANT_TRANSITION,
  TONE_SPRING_FLUID,
  TONE_SPRING_GENTLE,
  TONE_SPRING_SNAPPY,
  TONE_SPRING_TACTILE,
  type ToneTransition,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { ToneColorPicker } from "@registry/systems/brands/tone/modules/ui/color-picker";
import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { ToneRollingNumber } from "@registry/systems/brands/tone/modules/ui/rolling-number";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import { ToneTabs } from "@registry/systems/brands/tone/modules/ui/tabs";
import {
  deriveToneOklchTheme,
  resolveToneFontPreset,
  TONE_ACCENT_PRESETS,
  TONE_CANVAS_PRESETS,
  TONE_FONT_PRESETS,
  type ToneCanvasId,
  type ToneFontPresetId,
  type ToneThemeConfig,
} from "@tonenote/core";
import {
  clampRgb,
  converter as culoriConverter,
  formatHex as culoriFormatHex,
  parse as culoriParse,
} from "culori";
import { Aperture, Command, GripVertical, Moon, Search, Sun } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import {
  type HomeSceneProps,
  SILKY_EASE,
  useIsCompactViewport,
  useKineticNumber,
} from "@/components/home/scene-kit";
import { isChineseLocale, useLocaleCopy } from "@/lib/i18n";
import { preloadFontPresetStylesheets, useGallery } from "@/state/gallery-store";

export { GeometryScene } from "@/components/home/scene-geometry";

/* ==========================================================================
 * Scene 02 — Live OKLCH Chromatic Engine (Silky Color Morphing 90 / 9 / 1)
 * ========================================================================== */

const toCuloriRgb = culoriConverter("rgb");

const COLOR_BEAT_PRESETS: ReadonlyArray<{ accent: string; canvas: ToneCanvasId }> = [
  { accent: "terracotta", canvas: "neutral" },
  { accent: "cobalt", canvas: "slate" },
  { accent: "forest", canvas: "sand" },
];

export function ColorScene({ locale, beat = 0 }: HomeSceneProps) {
  const t = useLocaleCopy("home", locale);
  const { mode, themeConfig, derivedTheme, updateThemeConfig, previewThemeConfig } = useGallery();
  const isDark = mode === "dark";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";

  const [previewPatch, setPreviewPatch] = React.useState<Partial<ToneThemeConfig> | null>(null);
  const [hoveredAccent, setHoveredAccent] = React.useState<string | null>(null);
  const previewTimerRef = React.useRef<number | null>(null);
  const entryTimerRef = React.useRef<number | null>(null);
  const didMountRef = React.useRef(false);

  const cancelEntry = React.useCallback(() => {
    if (entryTimerRef.current !== null) {
      window.clearTimeout(entryTimerRef.current);
      entryTimerRef.current = null;
    }
  }, []);

  React.useEffect(() => {
    return () => {
      cancelEntry();
      if (previewTimerRef.current !== null) window.clearTimeout(previewTimerRef.current);
      previewThemeConfig(null);
    };
  }, [cancelEntry, previewThemeConfig]);

  React.useEffect(() => {
    cancelEntry();
    const targetPreset = COLOR_BEAT_PRESETS[beat] ?? COLOR_BEAT_PRESETS[0]!;

    if (!didMountRef.current) {
      didMountRef.current = true;
      if (reduced) {
        setPreviewPatch(targetPreset);
        return;
      }
      entryTimerRef.current = window.setTimeout(() => {
        entryTimerRef.current = null;
        setPreviewPatch(targetPreset);
      }, 170);
      return;
    }

    setPreviewPatch(targetPreset);
  }, [beat, reduced, cancelEntry]);

  const effectivePatch = React.useMemo<Partial<ToneThemeConfig> | null>(() => {
    if (hoveredAccent) return { ...previewPatch, accent: hoveredAccent };
    return previewPatch;
  }, [hoveredAccent, previewPatch]);

  // Only preview onto the global site shell when the user actively hovers a swatch;
  // local card presets (beats) stay scoped to this specimen card so scrolling never hijacks global theme.
  React.useEffect(() => {
    previewThemeConfig(hoveredAccent ? { accent: hoveredAccent } : null);
  }, [hoveredAccent, previewThemeConfig]);

  const activeDerived = React.useMemo(() => {
    if (!effectivePatch) return derivedTheme;
    return deriveToneOklchTheme({
      accent: effectivePatch.accent ?? themeConfig.accent,
      canvas: effectivePatch.canvas ?? themeConfig.canvas,
      font: effectivePatch.font ?? themeConfig.font,
    });
  }, [derivedTheme, effectivePatch, themeConfig.accent, themeConfig.canvas, themeConfig.font]);

  const scheduleHover = React.useCallback((accentId: string) => {
    if (previewTimerRef.current !== null) window.clearTimeout(previewTimerRef.current);
    previewTimerRef.current = window.setTimeout(() => {
      setHoveredAccent(accentId);
      previewTimerRef.current = null;
    }, 35);
  }, []);

  const clearHover = React.useCallback(() => {
    if (previewTimerRef.current !== null) {
      window.clearTimeout(previewTimerRef.current);
      previewTimerRef.current = null;
    }
    setHoveredAccent(null);
  }, []);

  const activeVars = isDark ? activeDerived.darkVars : activeDerived.lightVars;
  const surfaceBg = activeVars["--tone-bg-surface"] ?? "var(--tone-bg-surface)";
  const primaryBg = activeVars["--tone-primary"] ?? "var(--tone-primary)";
  const accentBg = activeVars["--tone-accent"] ?? activeDerived.accentHex;
  const accentOnInk = activeVars["--tone-ink-on-accent"] ?? "var(--tone-ink-on-accent)";
  const accentSoftBg = activeVars["--tone-accent-soft"] ?? "var(--tone-accent-soft)";
  const accentInk = activeVars["--tone-accent-ink"] ?? "var(--tone-accent-ink)";
  const activeCanvas = (effectivePatch?.canvas ?? themeConfig.canvas) as ToneCanvasId;

  const contrast = isDark ? activeDerived.wcag.darkInk : activeDerived.wcag.lightInk;
  const contrastLevel = contrast.passesAAA ? "AAA" : "AA";
  const accentHex = accentBg.toUpperCase();

  const colorTx = reduced ? TONE_INSTANT_TRANSITION : { duration: 0.72, ease: SILKY_EASE };

  return (
    <div className="flex w-full flex-col gap-4 sm:gap-6">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[90fr_9fr_minmax(56px,4fr)] sm:gap-3">
        <motion.div
          initial={false}
          animate={{ backgroundColor: surfaceBg }}
          transition={colorTx}
          className="flex min-h-[168px] flex-col justify-between rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-card)] sm:min-h-[340px] sm:p-10 lg:min-h-[380px] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]"
        >
          <span
            dir="ltr"
            className="tone-display-heading tone-tabular inline-block self-start text-[length:calc(52px*var(--tone-font-scale,1))] leading-none text-[var(--tone-ink)] sm:text-[length:calc(84px*var(--tone-font-scale,1))]"
          >
            90%
          </span>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-4 sm:mt-8 sm:pt-6">
            <div className="flex items-baseline gap-3">
              <span
                dir="ltr"
                className="tone-display-heading tone-tabular text-[length:calc(36px*var(--tone-font-scale,1))] leading-none text-[var(--tone-ink)] sm:text-[length:calc(56px*var(--tone-font-scale,1))]"
              >
                <ToneRollingNumber
                  value={Number(contrast.ratio.toFixed(2))}
                  decimals={2}
                  suffix=":1"
                  suffixClassName="text-[length:calc(20px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)] sm:text-[length:calc(28px*var(--tone-font-scale,1))]"
                  locale={locale}
                />
              </span>
              <motion.span
                initial={false}
                animate={{ backgroundColor: accentSoftBg, color: accentInk }}
                transition={colorTx}
                className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-accent-soft)] px-2.5 py-1 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-accent-ink)]"
              >
                {contrastLevel}
              </motion.span>
            </div>
            <span
              dir="ltr"
              className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]"
            >
              {accentHex}
            </span>
          </div>
        </motion.div>

        <motion.div
          data-tone-swatch="true"
          initial={false}
          animate={{ backgroundColor: primaryBg }}
          transition={colorTx}
          className="flex min-h-[58px] flex-row items-center justify-between rounded-[var(--tone-radius-xl)] bg-[var(--tone-primary)] px-5 py-3 text-[var(--tone-ink-on-primary)] sm:min-h-[340px] sm:flex-col sm:items-start sm:justify-between sm:p-6 lg:min-h-[380px]"
        >
          <span
            dir="ltr"
            className="tone-tabular font-display text-[length:calc(22px*var(--tone-font-scale,1))] leading-none font-semibold sm:text-[length:calc(30px*var(--tone-font-scale,1))]"
          >
            9%
          </span>
        </motion.div>

        <motion.div
          initial={false}
          animate={{ backgroundColor: accentBg, color: accentOnInk }}
          transition={colorTx}
          className="flex min-h-[54px] flex-row items-center justify-between rounded-[var(--tone-radius-xl)] bg-[var(--tone-accent)] px-5 py-3 text-[var(--tone-ink-on-accent)] sm:min-h-[340px] sm:flex-col sm:items-center sm:justify-between sm:px-2 sm:py-6 lg:min-h-[380px]"
        >
          <span
            dir="ltr"
            className="tone-tabular font-display text-[length:calc(18px*var(--tone-font-scale,1))] leading-none font-semibold"
          >
            1%
          </span>
          <span className="size-2.5 rounded-full bg-current" />
        </motion.div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3.5 sm:gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label={t("强调色", "Accent")}
            className="flex flex-wrap items-center gap-1.5 sm:gap-2"
            onPointerLeave={clearHover}
          >
            {TONE_ACCENT_PRESETS.map((preset) => {
              const active = activeDerived.presetId === preset.id;
              const swatchColor =
                isDark && preset.calibrated?.dark.accent
                  ? preset.calibrated.dark.accent
                  : preset.hex;
              const label = t(preset.labelZh, preset.labelEn);

              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-label={label}
                  aria-pressed={active}
                  title={label}
                  onPointerEnter={() => scheduleHover(preset.id)}
                  onFocus={() => setHoveredAccent(preset.id)}
                  onBlur={clearHover}
                  onClick={() => {
                    cancelEntry();
                    clearHover();
                    setPreviewPatch(null);
                    updateThemeConfig({ accent: preset.id });
                  }}
                  className="tone-touch-target tone-focus inline-flex size-10 cursor-pointer items-center justify-center rounded-full transition-transform duration-[var(--tone-dur-micro)] hover:scale-105 active:scale-95"
                >
                  <span
                    className={`size-6.5 rounded-full transition-shadow duration-[var(--tone-dur-control)] ${
                      active
                        ? "ring-2 ring-[var(--tone-ink)] ring-offset-2 ring-offset-[var(--tone-bg-subtle)]"
                        : "ring-1 ring-[var(--tone-border-strong)]"
                    }`}
                    style={{ backgroundColor: swatchColor }}
                  />
                </button>
              );
            })}
          </div>

          <div data-no-scene-wheel="">
            <ToneColorPicker
              value={accentHex}
              onChange={(nextColor) => {
                const parsed = culoriParse(nextColor.trim());
                const rgb = parsed ? clampRgb(toCuloriRgb(parsed)) : undefined;
                const nextHex = rgb ? culoriFormatHex(rgb) : undefined;
                if (nextHex && /^#[0-9a-f]{6}$/i.test(nextHex)) {
                  cancelEntry();
                  setPreviewPatch(null);
                  updateThemeConfig({ accent: nextHex.toLowerCase() });
                }
              }}
              defaultFormat="hex"
              showAlpha={false}
              showCopy={false}
              swatches={[]}
              locale={locale}
              aria-label={t("自定义 OKLCH 色彩", "Custom OKLCH color")}
              className="w-[144px]"
            />
          </div>
        </div>

        <div className="tone-no-scrollbar max-w-full overflow-x-auto">
          <ToneSegmentedControl<ToneCanvasId>
            ariaLabel={t("画布", "Canvas")}
            size="sm"
            value={activeCanvas}
            onChange={(canvas) => {
              cancelEntry();
              setPreviewPatch(null);
              updateThemeConfig({ canvas });
            }}
            options={TONE_CANVAS_PRESETS.map((c) => ({
              value: c.id,
              label: t(c.labelZh, c.labelEn),
            }))}
          />
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * Scene 03 — Bilingual Variable Typography (Living Weight Axis Sweep)
 * ========================================================================== */

const COMPACT_FONT_LABELS: Record<ToneFontPresetId, { zh: string; en: string }> = {
  misans: { zh: "MiSans", en: "MiSans" },
  harmony: { zh: "鸿蒙", en: "Harmony" },
  oppo: { zh: "OPPO", en: "OPPO" },
  system: { zh: "系统", en: "System" },
};

const SPECIMEN_CJK_PUNCT_FAMILY: Record<Exclude<ToneFontPresetId, "system">, string> = {
  misans: '"Tone CJK Punct Web", "Tone CJK Punct"',
  harmony: '"Tone CJK Punct Harmony", "Tone CJK Punct"',
  oppo: '"Tone CJK Punct OPPO", "Tone CJK Punct"',
};

function resolveTypographySpecimenStack(fontId: ToneFontPresetId, isZh: boolean): string {
  const preset = resolveToneFontPreset(fontId);
  if (preset.id === "system") {
    return preset.previewStack;
  }
  if (isZh) {
    return `${SPECIMEN_CJK_PUNCT_FAMILY[preset.id]}, ${preset.previewStack}`;
  }
  return preset.previewStack.replace(/,\s*sans-serif$/, ', "Tone Display", sans-serif');
}

export function TypographyScene({ locale, beat = 0, direction = 1 }: HomeSceneProps) {
  const isZh = isChineseLocale(locale);
  const t = useLocaleCopy("home", locale);
  const { themeConfig, updateThemeConfig } = useGallery();
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const isCompact = useIsCompactViewport();
  const indicatorTx = useToneMotionTransition(TONE_SPRING_SNAPPY);
  const weightGroupId = React.useId();

  const startWght = reduced ? (beat === 1 ? 400 : 600) : direction > 0 ? 400 : 600;
  const wght = useKineticNumber(startWght, reduced, {
    stiffness: 105,
    damping: 20,
    mass: 1.0,
  });

  const entryTimerRef = React.useRef<number | null>(null);
  const didMountRef = React.useRef(false);

  const cancelEntry = React.useCallback(() => {
    if (entryTimerRef.current !== null) {
      window.clearTimeout(entryTimerRef.current);
      entryTimerRef.current = null;
    }
  }, []);

  React.useEffect(() => cancelEntry, [cancelEntry]);

  const { setImmediate: setWghtImmediate, setSmooth: setWghtSmooth } = wght;

  React.useEffect(() => {
    cancelEntry();
    const targetWght = beat === 1 ? 400 : 600;

    if (!didMountRef.current) {
      didMountRef.current = true;
      if (reduced) {
        setWghtImmediate(targetWght);
        return;
      }
      entryTimerRef.current = window.setTimeout(() => {
        entryTimerRef.current = null;
        setWghtSmooth(targetWght);
      }, 160);
      return;
    }

    setWghtSmooth(targetWght);
  }, [beat, reduced, cancelEntry, setWghtImmediate, setWghtSmooth]);

  React.useEffect(() => {
    preloadFontPresetStylesheets();
  }, []);

  const animWght = Math.round(wght.animated);
  const closestTier = animWght <= 450 ? 400 : animWght < 550 ? 500 : 600;
  const trackingEm = -0.025 - ((animWght - 400) / 200) * 0.015;
  const activeFontPreset = resolveToneFontPreset(themeConfig.font);
  const specimenFontFamily = React.useMemo(
    () => resolveTypographySpecimenStack(activeFontPreset.id, isZh),
    [activeFontPreset.id, isZh]
  );

  const handleFontChange = (font: ToneFontPresetId) => {
    preloadFontPresetStylesheets();
    updateThemeConfig({ font });
  };

  return (
    <div
      className="flex w-full flex-col gap-5 sm:gap-9"
      onPointerEnter={() => preloadFontPresetStylesheets()}
    >
      <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-card)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
        <div className="px-5 py-12 sm:px-14 sm:py-22 lg:py-26">
          <div className="relative py-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-[0.22em] border-t border-dashed border-[var(--tone-border-strong)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-[0.18em] border-t border-dashed border-[var(--tone-accent-border)]"
            />

            <div
              data-typography-specimen-headline=""
              data-font-preset={activeFontPreset.id}
              style={{
                fontFamily: specimenFontFamily,
                fontFeatureSettings: "normal",
                fontWeight: animWght,
                fontVariationSettings: `"wght" ${animWght}`,
                letterSpacing: `${trackingEm.toFixed(4)}em`,
              }}
              className={`tone-display-heading relative leading-[1.08] whitespace-nowrap text-[var(--tone-ink)] ${
                isZh ? "text-[clamp(22px,3.8vw,64px)]" : "text-[clamp(20px,3.5vw,60px)]"
              }`}
            >
              {isZh ? (
                <>
                  <span>永和九年</span>
                  <span className="mx-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-accent-soft)] px-1.5 text-[var(--tone-accent-ink)] sm:mx-2.5 sm:px-2">
                    ——
                  </span>
                  <span>Tone 1.0</span>
                </>
              ) : (
                <>
                  <span>Tone Type</span>
                  <span className="mx-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-accent-soft)] px-1.5 text-[var(--tone-accent-ink)] sm:mx-2.5 sm:px-2">
                    —
                  </span>
                  <span>永和 1.0</span>
                </>
              )}
            </div>
          </div>
        </div>

        <LayoutGroup id={weightGroupId}>
          <div className="grid grid-cols-3 divide-x divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border)]">
            {[
              { weight: 400, cls: "font-normal" },
              { weight: 500, cls: "font-medium" },
              { weight: 600, cls: "font-semibold" },
            ].map((tier) => {
              const isSelected = closestTier === tier.weight;
              return (
                <button
                  key={tier.weight}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    cancelEntry();
                    wght.setSmooth(tier.weight);
                  }}
                  className="tone-focus relative flex cursor-pointer flex-col items-start justify-between gap-2 px-5 py-6 text-left transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] sm:flex-row sm:items-baseline sm:px-8 sm:py-7"
                >
                  {isSelected && (
                    <motion.span
                      layoutId={`${weightGroupId}-bar`}
                      transition={indicatorTx}
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[var(--tone-accent)]"
                    />
                  )}
                  <span
                    data-typography-specimen-tier={tier.weight}
                    style={{
                      fontFamily: specimenFontFamily,
                      fontFeatureSettings: "normal",
                      fontVariationSettings: `"wght" ${tier.weight}`,
                    }}
                    className={`tone-tabular text-[length:calc(24px*var(--tone-font-scale,1))] tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[length:calc(34px*var(--tone-font-scale,1))] ${tier.cls}`}
                  >
                    {t("永 Aa", "Aa 永")}
                  </span>
                  <span
                    className={`font-mono text-[length:calc(13px*var(--tone-font-scale,1))] transition-colors duration-[var(--tone-dur-micro)] ${
                      isSelected ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-muted)]"
                    }`}
                  >
                    {tier.weight}
                  </span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </div>

      <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-[auto_1fr] sm:gap-10">
        <div className="tone-no-scrollbar max-w-full overflow-x-auto">
          <ToneSegmentedControl<ToneFontPresetId>
            ariaLabel={t("字体", "Typeface")}
            size="sm"
            value={themeConfig.font}
            onChange={handleFontChange}
            options={TONE_FONT_PRESETS.map((preset) => {
              const compact = COMPACT_FONT_LABELS[preset.id];
              return {
                value: preset.id,
                label: isCompact ? t(compact.zh, compact.en) : t(preset.labelZh, preset.labelEn),
              };
            })}
          />
        </div>

        <div className="sm:ml-auto sm:w-64">
          <ToneSlider
            aria-label={t("可变字重", "Variable weight")}
            min={400}
            max={600}
            step={1}
            value={animWght}
            onValueChange={(v) => {
              cancelEntry();
              wght.setImmediate(Math.round(v));
            }}
            formatValue={(v) => `${Math.round(v)}`}
          />
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * Scene 04 — True Apple-Grade Liquid Glass Refraction & Crystal Droplet Stage
 * ========================================================================== */

type LensAnchor = "01" | "02" | "03";
type GlassStageClarity = Extract<ToneGlassClarity, "clear" | "regular" | "frosted">;

const REFRACTION_STRIPS = [0, 1, 2, 3, 4, 5, 6, 7] as const;

export function MaterialScene({ locale, beat = 0, direction = 1 }: HomeSceneProps) {
  const t = useLocaleCopy("home", locale);
  const { mode, toggleMode } = useGallery();
  const isDark = mode === "dark";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const lensGlideTx = useToneMotionTransition({ stiffness: 135, damping: 22, mass: 0.96 });
  const orbGlideTx = useToneMotionTransition({ stiffness: 115, damping: 20, mass: 1.02 });
  const morphTransition = useToneMotionTransition(TONE_SPRING_GENTLE);

  const modeToggleRef = React.useRef<HTMLButtonElement | null>(null);
  const stageRef = React.useRef<HTMLDivElement | null>(null);

  const [clarity, setClarity] = React.useState<GlassStageClarity>("clear");
  const [isCompactStage, setIsCompactStage] = React.useState(false);

  React.useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const sync = () => setIsCompactStage(el.getBoundingClientRect().width < 480);
    sync();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const [anchor, setAnchor] = React.useState<LensAnchor>(
    beat === 2 ? "01" : beat === 1 ? "03" : "02"
  );
  const [lensExpanded, setLensExpanded] = React.useState(beat === 1);
  const [isGliding, setIsGliding] = React.useState(false);
  const [dragOffset, setDragOffset] = React.useState<{ x: number; y: number }>(() => {
    if (reduced) {
      return { x: 0, y: 0 };
    }
    return direction > 0 ? { x: -36, y: -6 } : { x: 36, y: 6 };
  });

  const entryTimerRef = React.useRef<number | null>(null);
  const glideTimerRef = React.useRef<number | null>(null);
  const didMountRef = React.useRef(false);

  const dragStateRef = React.useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    baseX: number;
    baseY: number;
    moved: boolean;
  } | null>(null);

  const cancelEntry = React.useCallback(() => {
    if (entryTimerRef.current !== null) {
      window.clearTimeout(entryTimerRef.current);
      entryTimerRef.current = null;
    }
  }, []);

  const pulseCrystalGlide = React.useCallback(
    (ms = 420) => {
      if (reduced) return;
      setIsGliding(true);
      if (glideTimerRef.current !== null) window.clearTimeout(glideTimerRef.current);
      glideTimerRef.current = window.setTimeout(() => {
        glideTimerRef.current = null;
        setIsGliding(false);
      }, ms);
    },
    [reduced]
  );

  React.useEffect(() => {
    return () => {
      cancelEntry();
      if (glideTimerRef.current !== null) window.clearTimeout(glideTimerRef.current);
    };
  }, [cancelEntry]);

  const computeAnchorX = React.useCallback((next: LensAnchor): number => {
    const stageWidth = stageRef.current?.getBoundingClientRect().width ?? 920;
    const step =
      stageWidth < 460
        ? Math.min(26, Math.round(stageWidth * 0.075))
        : Math.min(230, Math.max(52, Math.round(stageWidth * 0.2)));
    return next === "01" ? -step : next === "03" ? step : 0;
  }, []);

  React.useEffect(() => {
    cancelEntry();

    const applyBeat = () => {
      pulseCrystalGlide(460);
      if (beat === 0) {
        setClarity("clear");
        setAnchor("02");
        setLensExpanded(false);
        setDragOffset({ x: 0, y: 0 });
      } else if (beat === 1) {
        setClarity("clear");
        setAnchor("03");
        setLensExpanded(true);
        setDragOffset({ x: computeAnchorX("03") * 0.72, y: 4 });
      } else {
        setClarity("frosted");
        setAnchor("01");
        setLensExpanded(false);
        setDragOffset({ x: computeAnchorX("01") * 0.78, y: -8 });
      }
    };

    if (!didMountRef.current) {
      didMountRef.current = true;
      if (reduced) {
        applyBeat();
        return;
      }
      entryTimerRef.current = window.setTimeout(() => {
        entryTimerRef.current = null;
        applyBeat();
      }, 150);
      return;
    }

    applyBeat();
  }, [beat, reduced, cancelEntry, computeAnchorX, pulseCrystalGlide]);

  const handleSelectAnchor = (next: LensAnchor) => {
    cancelEntry();
    pulseCrystalGlide(340);
    setAnchor(next);
    setDragOffset({ x: computeAnchorX(next), y: 0 });
  };

  const onLensPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if (e.target instanceof HTMLElement && e.target.closest("[data-lens-row]")) return;
    cancelEntry();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsGliding(true);
    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      baseX: dragOffset.x,
      baseY: dragOffset.y,
      moved: false,
    };
  };

  const onLensPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state || state.pointerId !== e.pointerId) return;
    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    if (!state.moved && Math.hypot(dx, dy) > 6) {
      state.moved = true;
    }
    if (!state.moved) return;
    const stageRect = stageRef.current?.getBoundingClientRect();
    const lensRect = e.currentTarget.getBoundingClientRect();
    const maxX = stageRect ? Math.max(12, (stageRect.width - lensRect.width) / 2 - 8) : 180;
    const maxY = stageRect ? Math.max(16, (stageRect.height - lensRect.height) / 2 - 8) : 84;
    const nextX = Math.max(-maxX, Math.min(maxX, state.baseX + dx));
    const nextY = Math.max(-maxY, Math.min(maxY, state.baseY + dy));
    setDragOffset({ x: nextX, y: nextY });
  };

  const onLensPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state || state.pointerId !== e.pointerId) return;
    const wasTap = !state.moved;
    dragStateRef.current = null;
    setIsGliding(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (wasTap) {
      setLensExpanded((v) => !v);
    }
  };

  const orbTarget = isCompactStage
    ? beat === 1
      ? { x: -58, y: -116 }
      : beat === 2
        ? { x: 64, y: 102 }
        : { x: 56, y: -102 }
    : beat === 1
      ? { x: -180, y: -88 }
      : beat === 2
        ? { x: 170, y: 84 }
        : { x: -dragOffset.x * 0.55 + 150, y: -96 };

  return (
    <div className="flex w-full flex-col gap-5 sm:gap-8">
      <div
        ref={stageRef}
        className="relative flex min-h-[340px] items-center justify-center overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] shadow-[var(--tone-shadow-card)] sm:min-h-[480px] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]"
      >
        <motion.div
          aria-hidden="true"
          animate={reduced ? undefined : { x: -dragOffset.x * 0.14, y: -dragOffset.y * 0.1 }}
          transition={orbGlideTx}
          className="pointer-events-none absolute inset-0 grid grid-cols-[0.62fr_1fr_0.62fr] sm:-inset-x-10 sm:-inset-y-6 sm:grid-cols-[1.05fr_0.9fr_1.05fr]"
        >
          <div className="relative flex flex-col justify-between bg-[var(--tone-primary)] p-4 text-[var(--tone-ink-on-primary)] sm:p-14">
            <span className="tone-display-heading tone-tabular text-[length:calc(30px*var(--tone-font-scale,1))] leading-none sm:text-[length:calc(136px*var(--tone-font-scale,1))]">
              01
            </span>
            <div className="flex items-end justify-between gap-2 sm:gap-4">
              <div className="flex flex-col gap-1.5 sm:gap-2">
                <div className="h-2 w-10 rounded-full bg-[var(--tone-accent)] sm:h-3 sm:w-36" />
                <div className="h-2 w-7 rounded-full bg-[var(--tone-ink-on-primary)] opacity-45 sm:h-3 sm:w-24" />
              </div>
              <div className="hidden size-24 rounded-full border-2 border-[var(--tone-accent)] sm:block sm:size-32" />
            </div>
          </div>

          <div className="relative flex items-center justify-center overflow-hidden bg-[var(--tone-bg-surface)]">
            <div className="absolute inset-0 grid grid-cols-8">
              {REFRACTION_STRIPS.map((idx) => (
                <div
                  key={idx}
                  className={
                    idx === 1 || idx === 5
                      ? "bg-[var(--tone-primary)]"
                      : idx === 3 || idx === 7
                        ? "bg-[var(--tone-accent)]"
                        : idx % 2 === 0
                          ? "bg-[var(--tone-bg-surface)]"
                          : "bg-[var(--tone-bg-subtle)]"
                  }
                />
              ))}
            </div>
            <div className="relative z-10 flex size-28 items-center justify-center rounded-full border border-[var(--tone-border-strong)] bg-[var(--tone-accent)] shadow-[var(--tone-shadow-lg)] sm:size-64">
              <span className="tone-display-heading tone-tabular text-[length:calc(40px*var(--tone-font-scale,1))] leading-none text-[var(--tone-ink-on-accent)] sm:text-[length:calc(108px*var(--tone-font-scale,1))]">
                135°
              </span>
            </div>
          </div>

          <div className="tone-precision-grid relative flex flex-col justify-between bg-[var(--tone-bg-surface)] p-4 sm:p-14">
            <div className="ml-auto flex items-center gap-1.5 sm:gap-3">
              <span className="size-4 rounded-full bg-[var(--tone-accent)] sm:size-16" />
              <span className="size-4 rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] sm:size-16 sm:rounded-[var(--tone-radius-xl)]" />
            </div>
            <div className="flex items-end justify-between gap-2 sm:gap-4">
              <div className="hidden grid-cols-3 gap-2 sm:grid">
                <span className="h-24 w-4 rounded-full bg-[var(--tone-primary)]" />
                <span className="h-24 w-4 rounded-full bg-[var(--tone-accent)]" />
                <span className="h-24 w-4 rounded-full bg-[var(--tone-border-strong)]" />
              </div>
              <span className="tone-display-heading tone-tabular ml-auto text-[length:calc(30px*var(--tone-font-scale,1))] leading-none text-[var(--tone-ink)] sm:text-[length:calc(136px*var(--tone-font-scale,1))]">
                03
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          aria-hidden="true"
          animate={
            reduced
              ? undefined
              : {
                  x: orbTarget.x,
                  y: orbTarget.y,
                  scaleX: isGliding ? 1.12 : 1,
                  scaleY: isGliding ? 1.06 : 1,
                }
          }
          transition={orbGlideTx}
          data-tone-glass-clarity="clear"
          data-gliding="true"
          className="tone-glass-pill-active pointer-events-none absolute z-10 flex h-12 w-24 items-center justify-between px-3 sm:h-18 sm:w-36 sm:px-4"
        >
          <span className="size-2 rounded-full bg-[var(--tone-accent)] sm:size-2.5" />
          <Aperture
            className="size-3.5 text-[var(--tone-ink)] sm:size-4"
            strokeWidth={1.5}
            absoluteStrokeWidth
          />
        </motion.div>

        <motion.div
          data-no-scene-swipe=""
          animate={{
            x: dragOffset.x,
            y: dragOffset.y,
            scale: !reduced && isGliding ? 1.025 : 1,
          }}
          transition={
            motionMode === "instant"
              ? TONE_INSTANT_TRANSITION
              : dragStateRef.current?.moved
                ? TONE_INSTANT_TRANSITION
                : lensGlideTx
          }
          onPointerDown={onLensPointerDown}
          onPointerMove={onLensPointerMove}
          onPointerUp={onLensPointerUp}
          onPointerCancel={onLensPointerUp}
          className="absolute z-10 max-w-[calc(100%-1.5rem)] cursor-grab touch-none active:cursor-grabbing"
        >
          <motion.div
            initial={false}
            animate={{
              width: lensExpanded ? (isCompactStage ? 296 : 364) : isCompactStage ? 276 : 316,
              borderRadius: lensExpanded ? 24 : 999,
            }}
            transition={morphTransition}
            className="max-w-full"
          >
            <ToneGlass
              tier="floating"
              interactive
              glintMode="both"
              data-tone-glass-clarity={clarity}
              className="overflow-hidden rounded-[inherit]"
            >
              <div className="flex items-center gap-3 px-4 py-3 sm:px-5">
                <GripVertical
                  className="size-4 shrink-0 text-[var(--tone-ink)] opacity-60"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--tone-accent)] text-[var(--tone-ink-on-accent)] shadow-[var(--tone-shadow-xs)]">
                  <Search className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
                </span>
                <span className="inline-flex h-7 flex-1 items-center justify-center rounded-full bg-[var(--tone-bg-surface)] px-3 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] font-medium whitespace-nowrap text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]">
                  {clarity} · 135°
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                  <Command className="size-3" strokeWidth={1.5} absoluteStrokeWidth />K
                </span>
              </div>

              <ToneCollapse open={lensExpanded} unmountOnExit>
                <div className="flex flex-col gap-1.5 border-t border-[var(--tone-border)] p-2.5">
                  {(
                    [
                      { id: "01" as const, key: "⌘1", swatch: "bg-[var(--tone-primary)]" },
                      { id: "02" as const, key: "⌘2", swatch: "bg-[var(--tone-accent)]" },
                      { id: "03" as const, key: "⌘3", swatch: "bg-[var(--tone-bg-surface)]" },
                    ] as const
                  ).map((row) => {
                    const active = anchor === row.id;
                    return (
                      <button
                        key={row.id}
                        type="button"
                        data-lens-row=""
                        onClick={() => {
                          handleSelectAnchor(row.id);
                          setLensExpanded(false);
                        }}
                        className={`tone-focus flex w-full cursor-pointer items-center justify-between rounded-[var(--tone-radius-md)] px-3 py-2 text-left transition-colors duration-[var(--tone-dur-micro)] ${
                          active
                            ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                            : "bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-surface)] hover:text-[var(--tone-ink)]"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <span
                            className={`size-2.5 rounded-full border border-[var(--tone-border-strong)] ${row.swatch}`}
                          />
                          <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium">
                            {row.id}
                          </span>
                        </span>
                        <span className="font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          {row.key}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </ToneCollapse>
            </ToneGlass>
          </motion.div>
        </motion.div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <ToneTabs<LensAnchor>
          ariaLabel={t("浮层位置", "Glass position")}
          value={anchor}
          onChange={handleSelectAnchor}
          items={[
            { value: "01", label: "01" },
            { value: "02", label: "02" },
            { value: "03", label: "03" },
          ]}
        />

        <div className="flex items-center gap-3">
          <ToneSegmentedControl<GlassStageClarity>
            ariaLabel={t("玻璃通透度", "Glass clarity")}
            size="sm"
            value={clarity}
            onChange={(next) => {
              cancelEntry();
              setClarity(next);
            }}
            options={[
              { value: "clear", label: t("澄透", "Clear") },
              { value: "regular", label: t("标准", "Regular") },
              { value: "frosted", label: t("雾面", "Frosted") },
            ]}
          />

          <button
            ref={modeToggleRef}
            type="button"
            onClick={() => toggleMode(modeToggleRef.current)}
            aria-label={isDark ? t("浅色", "Light") : t("深色", "Dark")}
            className="tone-touch-target tone-focus tone-pressable inline-flex size-10 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
          >
            {isDark ? (
              <Sun className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
            ) : (
              <Moon className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * Scene 05 — 4-Tier Monotonic Elevation & Calibrated Spring Physics
 * ========================================================================== */

type SpringPresetKey = "snappy" | "tactile" | "fluid" | "gentle";
type ElevationStackPose = "nested" | "terrace" | "fanned";

interface ElevationTierSpec {
  readonly id: string;
  readonly shadowTag: string;
  readonly surfaceClass: string;
}

const ELEVATION_TIERS: ReadonlyArray<ElevationTierSpec> = [
  {
    id: "L0",
    shadowTag: "xs",
    surfaceClass: "bg-[var(--tone-bg)] border-[var(--tone-border)] shadow-[var(--tone-shadow-xs)]",
  },
  {
    id: "L1",
    shadowTag: "card",
    surfaceClass:
      "bg-[var(--tone-bg-surface)] border-[var(--tone-border)] shadow-[var(--tone-shadow-card)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]",
  },
  {
    id: "L2",
    shadowTag: "md",
    surfaceClass:
      "bg-[var(--tone-bg-popover)] border-[var(--tone-border-strong)] shadow-[var(--tone-shadow-md)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-md)]",
  },
  {
    id: "L3",
    shadowTag: "popover",
    surfaceClass:
      "bg-[var(--tone-bg-elevated)] border-[var(--tone-border-strong)] shadow-[var(--tone-shadow-popover)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-popover)]",
  },
];

interface SpringTrackSpec {
  readonly id: SpringPresetKey;
  readonly labelZh: string;
  readonly labelEn: string;
  readonly spec: string;
  readonly spring: ToneTransition;
}

const SPRING_TRACKS: ReadonlyArray<SpringTrackSpec> = [
  { id: "snappy", labelZh: "利落", labelEn: "Snappy", spec: "520·38", spring: TONE_SPRING_SNAPPY },
  {
    id: "tactile",
    labelZh: "触感",
    labelEn: "Tactile",
    spec: "500·30",
    spring: TONE_SPRING_TACTILE,
  },
  { id: "fluid", labelZh: "流体", labelEn: "Fluid", spec: "420·34", spring: TONE_SPRING_FLUID },
  { id: "gentle", labelZh: "柔和", labelEn: "Gentle", spec: "320·34", spring: TONE_SPRING_GENTLE },
];

const SPRING_BY_KEY: Record<SpringPresetKey, ToneTransition> = {
  snappy: TONE_SPRING_SNAPPY,
  tactile: TONE_SPRING_TACTILE,
  fluid: TONE_SPRING_FLUID,
  gentle: TONE_SPRING_GENTLE,
};

export function ElevationScene({ locale, beat = 0, direction = 1 }: HomeSceneProps) {
  const t = useLocaleCopy("home", locale);
  const { mode, toggleMode } = useGallery();
  const isDark = mode === "dark";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const isCompact = useIsCompactViewport();

  const modeToggleRef = React.useRef<HTMLButtonElement | null>(null);
  const railMeasureRef = React.useRef<HTMLDivElement | null>(null);
  const entryTimerRef = React.useRef<number | null>(null);
  const didMountRef = React.useRef(false);

  const [railWidth, setRailWidth] = React.useState(220);
  const [stackPose, setStackPose] = React.useState<ElevationStackPose>(() => {
    if (reduced) return beat === 1 ? "fanned" : "terrace";
    return direction > 0 ? "nested" : "fanned";
  });
  const [selectedTier, setSelectedTier] = React.useState<number>(() => (beat === 1 ? 3 : 1));
  const [activeSpring, setActiveSpring] = React.useState<SpringPresetKey>(() =>
    beat === 1 ? "tactile" : "fluid"
  );
  const [raceSide, setRaceSide] = React.useState<0 | 1>(() => {
    if (reduced) return beat === 1 ? 1 : 0;
    return direction > 0 ? 0 : 1;
  });

  const cancelEntry = React.useCallback(() => {
    if (entryTimerRef.current !== null) {
      window.clearTimeout(entryTimerRef.current);
      entryTimerRef.current = null;
    }
  }, []);

  React.useEffect(() => cancelEntry, [cancelEntry]);

  React.useEffect(() => {
    const el = railMeasureRef.current;
    if (!el) return;
    const sync = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setRailWidth(w);
    };
    sync();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  React.useEffect(() => {
    cancelEntry();

    const applyBeat = () => {
      if (beat === 1) {
        setStackPose("fanned");
        setSelectedTier(3);
        setActiveSpring("tactile");
        setRaceSide(0);
      } else {
        setStackPose("terrace");
        setSelectedTier(1);
        setActiveSpring("fluid");
        setRaceSide(1);
      }
    };

    if (!didMountRef.current) {
      didMountRef.current = true;
      if (reduced) {
        applyBeat();
        return;
      }
      entryTimerRef.current = window.setTimeout(() => {
        entryTimerRef.current = null;
        applyBeat();
      }, 150);
      return;
    }

    applyBeat();
  }, [beat, reduced, cancelEntry]);

  const activePlateTransition = resolveToneTransition(SPRING_BY_KEY[activeSpring], motionMode);
  const puckSize = isCompact ? 14 : 16;
  const travelPx = Math.max(48, Math.round(railWidth - puckSize - 8));

  const handleSelectPlate = (idx: number) => {
    cancelEntry();
    setSelectedTier(idx);
    setStackPose((prev) => (prev === "fanned" && selectedTier === idx ? "terrace" : "fanned"));
    setRaceSide((prev) => (prev === 1 ? 0 : 1));
  };

  const handleSelectSpring = (next: SpringPresetKey) => {
    cancelEntry();
    setActiveSpring(next);
    setRaceSide((prev) => (prev === 1 ? 0 : 1));
  };

  return (
    <div className="flex w-full flex-col gap-5 sm:gap-8">
      <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] shadow-[var(--tone-shadow-card)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
        {/* Top Sculptural Stage: 4-Tier Monotonic Elevation Plates */}
        <div
          style={{ perspective: 1100 }}
          className="tone-precision-grid relative flex h-[252px] w-full items-center justify-center overflow-hidden sm:h-[324px] lg:h-[352px]"
        >
          {ELEVATION_TIERS.map((tier, idx) => {
            const offset = idx - 1.5;
            const isSelected = selectedTier === idx;
            const stepX =
              stackPose === "nested"
                ? isCompact
                  ? 4
                  : 8
                : stackPose === "fanned"
                  ? isCompact
                    ? 24
                    : 68
                  : isCompact
                    ? 16
                    : 42;
            const stepY =
              stackPose === "nested"
                ? isCompact
                  ? 6
                  : 8
                : stackPose === "fanned"
                  ? isCompact
                    ? 44
                    : 54
                  : isCompact
                    ? 38
                    : 46;
            const baseScale = 0.92 + idx * 0.03 + (stackPose === "fanned" ? 0.01 : 0);
            const partStep =
              stackPose === "nested"
                ? 0
                : stackPose === "fanned"
                  ? isCompact
                    ? 6
                    : 8
                  : isCompact
                    ? 5
                    : 7;
            const partOffset = idx < selectedTier ? -partStep : idx > selectedTier ? partStep : 0;
            const plateRotateX = reduced
              ? 0
              : isSelected
                ? 0
                : stackPose === "fanned"
                  ? 12
                  : stackPose === "terrace"
                    ? 6
                    : 2;

            return (
              <motion.button
                key={tier.id}
                type="button"
                aria-pressed={isSelected}
                aria-label={`${tier.id} · ${tier.shadowTag}`}
                onClick={() => handleSelectPlate(idx)}
                initial={false}
                animate={{
                  x: offset * stepX,
                  y: offset * stepY + partOffset,
                  scale: isSelected && stackPose !== "nested" ? baseScale + 0.015 : baseScale,
                  rotateX: plateRotateX,
                }}
                transition={activePlateTransition}
                className={`tone-focus absolute flex h-[76px] w-[232px] cursor-pointer flex-col justify-between rounded-[var(--tone-radius-lg)] border px-4 py-2.5 text-left transition-colors duration-[var(--tone-dur-micro)] sm:h-[94px] sm:w-[376px] sm:px-5 sm:py-3 lg:h-[100px] lg:w-[436px] ${
                  tier.surfaceClass
                } ${isSelected ? "border-[var(--tone-accent)]" : ""}`}
              >
                <div className="flex w-full items-center justify-between gap-3">
                  <span
                    className={`tone-tabular inline-flex items-center rounded-[var(--tone-radius-sm)] px-2 py-0.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] font-medium transition-colors duration-[var(--tone-dur-micro)] sm:text-[length:calc(13px*var(--tone-font-scale,1))] ${
                      isSelected
                        ? "bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]"
                        : "text-[var(--tone-ink)]"
                    }`}
                  >
                    {tier.id}
                  </span>

                  <span className="tone-tabular font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {tier.shadowTag}
                  </span>
                </div>

                {idx === ELEVATION_TIERS.length - 1 ? (
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-2"
                  >
                    <span className="h-2 w-20 rounded-full bg-[var(--tone-bg-muted)] sm:w-28" />
                    <span className="h-2 w-8 rounded-full bg-[var(--tone-accent-soft)] sm:w-12" />
                  </div>
                ) : null}
              </motion.button>
            );
          })}
        </div>

        {/* Integrated Bottom Stage: Live 4-Spring Physics Race Track */}
        <div className="flex flex-col gap-1.5 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-3 py-3 sm:gap-2 sm:px-6 sm:py-4">
          {SPRING_TRACKS.map((track, idx) => {
            const isActive = activeSpring === track.id;
            const puckTx = resolveToneTransition(track.spring, motionMode);

            return (
              <button
                key={track.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelectSpring(track.id)}
                className="tone-focus flex w-full cursor-pointer items-center gap-3 rounded-[var(--tone-radius-md)] px-2 py-1.5 text-left transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] sm:gap-5 sm:px-3"
              >
                <span
                  className={`w-[54px] shrink-0 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium transition-colors duration-[var(--tone-dur-micro)] sm:w-[68px] ${
                    isActive ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-muted)]"
                  }`}
                >
                  {t(track.labelZh, track.labelEn)}
                </span>

                <div
                  ref={idx === 0 ? railMeasureRef : undefined}
                  aria-hidden="true"
                  className="relative flex h-5 flex-1 items-center"
                >
                  <span className="h-[2px] w-full rounded-full bg-[var(--tone-border)]" />
                  <span className="absolute left-0 h-2.5 w-px bg-[var(--tone-border-strong)]" />
                  <span className="absolute right-0 h-2.5 w-px bg-[var(--tone-border-strong)]" />
                  <motion.span
                    initial={false}
                    animate={{
                      x: raceSide === 1 ? travelPx : 0,
                      scale: isActive ? 1.12 : 0.86,
                    }}
                    transition={puckTx}
                    className={`absolute left-[4px] size-3.5 rounded-full sm:size-4 ${
                      isActive
                        ? "bg-[var(--tone-accent)] shadow-[var(--tone-shadow-xs)]"
                        : "bg-[var(--tone-primary)]"
                    }`}
                  />
                </div>

                <span
                  className={`tone-tabular w-[48px] shrink-0 text-right font-mono text-[length:calc(12px*var(--tone-font-scale,1))] transition-colors duration-[var(--tone-dur-micro)] sm:w-[56px] ${
                    isActive ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-muted)]"
                  }`}
                >
                  {track.spec}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quiet Control Bar: Spring Physics Selector + Light / Dark Polarity Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
        <div className="tone-no-scrollbar max-w-full overflow-x-auto">
          <ToneSegmentedControl<SpringPresetKey>
            ariaLabel={t("弹簧物理", "Spring physics")}
            size="sm"
            value={activeSpring}
            onChange={handleSelectSpring}
            options={SPRING_TRACKS.map((track) => ({
              value: track.id,
              label: t(track.labelZh, track.labelEn),
            }))}
          />
        </div>

        <button
          ref={modeToggleRef}
          type="button"
          onClick={() => toggleMode(modeToggleRef.current)}
          aria-label={isDark ? t("浅色", "Light") : t("深色", "Dark")}
          className="tone-touch-target tone-focus tone-pressable inline-flex size-10 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
        >
          {isDark ? (
            <Sun className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
          ) : (
            <Moon className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
          )}
        </button>
      </div>
    </div>
  );
}
