import { formatToneNumber } from "@registry/systems/brands/tone/modules/format";
import { TONE_ICON_STROKE } from "@registry/systems/brands/tone/modules/icons";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import {
  ToneCard,
  ToneCardContent,
  ToneCardHeader,
  ToneCardTitle,
} from "@registry/systems/brands/tone/modules/ui/card";
import { ToneCheckbox } from "@registry/systems/brands/tone/modules/ui/checkbox";
import { ToneColorPicker } from "@registry/systems/brands/tone/modules/ui/color-picker";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneKbd } from "@registry/systems/brands/tone/modules/ui/kbd";
import { ToneProgress } from "@registry/systems/brands/tone/modules/ui/progress";
import { ToneProse } from "@registry/systems/brands/tone/modules/ui/prose";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import {
  TONE_DEFAULT_CANVAS_SCHEMA,
  TONE_ELEVATION_SCHEMA,
  TONE_NEUTRAL_LADDER,
  TONE_STATUS_SCHEMA,
} from "@tone-ui/tokens";
import {
  deriveToneOklchTheme,
  findPaletteFamilyForPreset,
  TONE_ACCENT_PRESETS,
  TONE_PALETTE_FAMILIES,
  type Locale,
  type TonePaletteFamilyId,
} from "@tonenote/core";
import {
  clampRgb,
  converter as culoriConverter,
  formatHex as culoriFormatHex,
  parse as culoriParse,
} from "culori";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Copy,
  Moon,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Sun,
} from "lucide-react";
import * as React from "react";
import { SiteInstallCommand } from "@/components/site/code";
import {
  copyTextWithFallback,
  SystemControlBar,
  SystemSpecFooter,
  SystemStageFrame,
  useCopyToken,
  type SystemTokenItem,
} from "@/components/system/system-stage-primitives";
import { isChineseLocale } from "@/lib/i18n";
import { useLocaleCopy } from "@/lib/i18n/content-engine";
import { useGallery } from "@/state/gallery-store";

/* ==========================================================================
 * Shared Color Helpers (Clean sRGB HEX Readback — Zero Raw oklch() Leakage)
 * ========================================================================== */

function resolveCssColorToHex(raw: string, ctx: CanvasRenderingContext2D | null): string {
  const val = raw.trim();
  if (!val) return "";
  if (/^#[0-9a-f]{6}$/i.test(val)) return val.toUpperCase();
  if (/^#[0-9a-f]{3}$/i.test(val)) {
    const [, r, g, b] = val;
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  if (ctx) {
    try {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = "rgba(0,0,0,0)";
      ctx.fillStyle = val;
      ctx.fillRect(0, 0, 1, 1);
      const data = ctx.getImageData(0, 0, 1, 1).data;
      const hex = `#${[data[0], data[1], data[2]]
        .map((c) => c.toString(16).padStart(2, "0"))
        .join("")
        .toUpperCase()}`;
      if (data[3] < 252) {
        return `${hex} · ${Math.max(1, Math.round((data[3] / 255) * 100))}%`;
      }
      return hex;
    } catch {
      // Fallback below
    }
  }
  return val;
}

function useResolvedTokenColors(tokens: readonly string[], depKey: string): Record<string, string> {
  const [map, setMap] = React.useState<Record<string, string>>({});

  React.useEffect(() => {
    if (typeof document === "undefined") return;
    const raf = window.requestAnimationFrame(() => {
      const canvas = document.createElement("canvas");
      canvas.width = 1;
      canvas.height = 1;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      const rootStyle = window.getComputedStyle(document.documentElement);
      const next: Record<string, string> = {};
      for (const token of tokens) {
        const raw = rootStyle.getPropertyValue(token).trim();
        if (raw) {
          next[token] = resolveCssColorToHex(raw, ctx);
        }
      }
      setMap(next);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [tokens, depKey]);

  return map;
}

/* ==========================================================================
 * Explicit Isolated Polarity Scopes (Guarantees Light/Dark Side-by-Side
 * Accuracy Regardless of Host Page Mode)
 * ========================================================================== */

const BASE_NEUTRAL_THEME = deriveToneOklchTheme({ accent: "obsidian", canvas: "neutral" });

function buildStatusScopeVars(polarity: "light" | "dark"): Record<string, string> {
  const s = TONE_STATUS_SCHEMA[polarity];
  return {
    "--tone-success": s.success.base,
    "--tone-success-solid": s.success.solid,
    "--tone-success-ink": s.success.ink,
    "--tone-success-soft": s.success.soft,
    "--tone-success-border": s.success.border,
    "--tone-ink-on-success": s.success.onSolid,
    "--tone-warning": s.warning.base,
    "--tone-warning-solid": s.warning.solid,
    "--tone-warning-ink": s.warning.ink,
    "--tone-warning-soft": s.warning.soft,
    "--tone-warning-border": s.warning.border,
    "--tone-ink-on-warning": s.warning.onSolid,
    "--tone-danger": s.danger.base,
    "--tone-danger-solid": s.danger.solid,
    "--tone-danger-ink": s.danger.ink,
    "--tone-danger-soft": s.danger.soft,
    "--tone-danger-border": s.danger.border,
    "--tone-ink-on-danger": s.danger.onSolid,
    "--tone-info": s.info.base,
    "--tone-info-solid": s.info.solid,
    "--tone-info-ink": s.info.ink,
    "--tone-info-soft": s.info.soft,
    "--tone-info-border": s.info.border,
    "--tone-ink-on-info": s.info.onSolid,
    "--tone-ai": s.ai.base,
    "--tone-ai-solid": s.ai.solid,
    "--tone-ai-ink": s.ai.ink,
    "--tone-ai-soft": s.ai.soft,
    "--tone-ai-border": s.ai.border,
    "--tone-ink-on-ai": s.ai.onSolid,
  };
}

function buildElevationScopeVars(polarity: "light" | "dark"): Record<string, string> {
  const e = TONE_ELEVATION_SCHEMA[polarity];
  return {
    "--tone-specular-top": e.specularTop,
    "--tone-shadow-border": e.shadowBorder,
    "--tone-shadow-xs": e.shadowXs,
    "--tone-shadow-sm": e.shadowSm,
    "--tone-shadow-card": e.shadowCard,
    "--tone-input-trough": e.inputTrough,
  };
}

const LIGHT_SCOPE_VARS: Record<string, string> = {
  ...BASE_NEUTRAL_THEME.lightVars,
  "--tone-bg-muted": "rgba(9, 9, 11, 0.045)",
  "--tone-bg-hover": "rgba(9, 9, 11, 0.04)",
  "--tone-bg-active": "rgba(9, 9, 11, 0.08)",
  "--tone-switch-track": TONE_DEFAULT_CANVAS_SCHEMA.light.borderStrong,
  "--tone-rail": "rgba(9, 9, 11, 0.065)",
  "--tone-ink-disabled": TONE_NEUTRAL_LADDER[400],
  "--tone-primary-active": "#000000",
  "--tone-secondary": TONE_DEFAULT_CANVAS_SCHEMA.light.stage,
  "--tone-secondary-hover": TONE_DEFAULT_CANVAS_SCHEMA.light.border,
  "--tone-ink-on-secondary": TONE_DEFAULT_CANVAS_SCHEMA.light.ink,
  "--tone-border-subtle": "rgba(9, 9, 11, 0.055)",
  "--tone-border-control-soft": `color-mix(in srgb, ${TONE_DEFAULT_CANVAS_SCHEMA.light.borderControl} 48%, ${TONE_DEFAULT_CANVAS_SCHEMA.light.borderStrong})`,
  "--tone-ring-neutral": "rgba(9, 9, 11, 0.14)",
  ...buildElevationScopeVars("light"),
  ...buildStatusScopeVars("light"),
};

const DARK_SCOPE_VARS: Record<string, string> = {
  ...BASE_NEUTRAL_THEME.darkVars,
  "--tone-bg-muted": "rgba(255, 255, 255, 0.075)",
  "--tone-bg-hover": "rgba(255, 255, 255, 0.065)",
  "--tone-bg-active": "rgba(255, 255, 255, 0.11)",
  "--tone-switch-track": TONE_DEFAULT_CANVAS_SCHEMA.dark.borderStrong,
  "--tone-rail": "rgba(255, 255, 255, 0.08)",
  "--tone-ink-disabled": TONE_NEUTRAL_LADDER[600],
  "--tone-primary-active": TONE_NEUTRAL_LADDER[0],
  "--tone-secondary": TONE_DEFAULT_CANVAS_SCHEMA.dark.stage,
  "--tone-secondary-hover": TONE_NEUTRAL_LADDER[800],
  "--tone-ink-on-secondary": TONE_DEFAULT_CANVAS_SCHEMA.dark.ink,
  "--tone-border-subtle": "rgba(255, 255, 255, 0.06)",
  "--tone-ring-neutral": "rgba(255, 255, 255, 0.18)",
  ...buildElevationScopeVars("dark"),
  ...buildStatusScopeVars("dark"),
};

/* ==========================================================================
 * 05 · Tokens & Theming (Token 与换肤)
 * ========================================================================== */

const toCuloriRgb = culoriConverter("rgb");

type TokenTier = "primitive" | "semantic" | "component";

function TokensTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-foundations", locale);
  const { mode, themeConfig, updateThemeConfig, resetThemeConfig, isThemeCustomized } =
    useGallery();
  const isDark = mode === "dark";
  const { copiedKey, copy } = useCopyToken();

  const [activeTier, setActiveTier] = React.useState<TokenTier>("semantic");
  const [projectName, setProjectName] = React.useState("Tone Workspace");
  const [rollout, setRollout] = React.useState(68);
  const [autoSync, setAutoSync] = React.useState(true);
  const [cjkGuard, setCjkGuard] = React.useState(true);
  const [cssCopyState, setCssCopyState] = React.useState<"idle" | "copied" | "error">("idle");
  const cssCopyTimerRef = React.useRef<number | null>(null);
  const [stageNotice, setStageNotice] = React.useState<string | null>(null);

  React.useEffect(
    () => () => {
      if (cssCopyTimerRef.current !== null) window.clearTimeout(cssCopyTimerRef.current);
    },
    []
  );

  const derived = React.useMemo(() => deriveToneOklchTheme(themeConfig), [themeConfig]);
  const [activeFamilyId, setActiveFamilyId] = React.useState<TonePaletteFamilyId>(() =>
    findPaletteFamilyForPreset(derived.presetId)
  );

  React.useEffect(() => {
    if (derived.presetId) {
      setActiveFamilyId(findPaletteFamilyForPreset(derived.presetId));
    }
  }, [derived.presetId]);

  const activeFamily = React.useMemo(
    () => TONE_PALETTE_FAMILIES.find((f) => f.id === activeFamilyId) ?? TONE_PALETTE_FAMILIES[0],
    [activeFamilyId]
  );

  const handleSelectFamily = (familyId: TonePaletteFamilyId) => {
    setActiveFamilyId(familyId);
    const fam = TONE_PALETTE_FAMILIES.find((f) => f.id === familyId);
    if (fam && fam.presets[0]) {
      updateThemeConfig({ accent: fam.presets[0].id });
    }
  };

  const activeVars = React.useMemo(
    () => (isDark ? { ...derived.lightVars, ...derived.darkVars } : derived.lightVars),
    [derived, isDark]
  );

  const activeWcag = isDark ? derived.wcag.darkSolid : derived.wcag.lightSolid;
  const activeInkWcag = isDark ? derived.wcag.darkInk : derived.wcag.lightInk;

  const { themeUrl, customThemeCommand } = React.useMemo(() => {
    const staticPresets = new Set([
      "obsidian",
      "terracotta",
      "cobalt",
      "forest",
      "indigo",
      "crimson",
    ]);
    if (themeConfig.canvas === "sand" && staticPresets.has(themeConfig.accent)) {
      const url =
        themeConfig.accent === "obsidian"
          ? "https://tonenote.chendahuang.com/r/tone/theme.json"
          : `https://tonenote.chendahuang.com/r/tone/themes/${themeConfig.accent}.json`;
      return { themeUrl: url, customThemeCommand: undefined };
    }
    const accentArg = themeConfig.accent.startsWith("#")
      ? `"${themeConfig.accent}"`
      : themeConfig.accent;
    const canvasFlag = themeConfig.canvas !== "sand" ? ` --canvas ${themeConfig.canvas}` : "";
    return {
      themeUrl: "https://tonenote.chendahuang.com/r/tone/theme.json",
      customThemeCommand: `node ~/.agents/skills/tone-ui/scripts/tone.mjs theme --accent ${accentArg}${canvasFlag} --out src/styles/tone-theme.css`,
    };
  }, [themeConfig.accent, themeConfig.canvas]);

  const handleColorPickerChange = (nextColor: string) => {
    const parsed = culoriParse(nextColor.trim());
    const rgb = parsed ? clampRgb(toCuloriRgb(parsed)) : undefined;
    const nextHex = rgb ? culoriFormatHex(rgb) : undefined;
    if (nextHex && /^#[0-9a-f]{6}$/i.test(nextHex)) {
      updateThemeConfig({ accent: nextHex.toLowerCase() });
    }
  };

  const handleCopyCss = React.useCallback(async () => {
    const ok = await copyTextWithFallback(derived.css);
    setCssCopyState(ok ? "copied" : "error");
    if (cssCopyTimerRef.current !== null) window.clearTimeout(cssCopyTimerRef.current);
    cssCopyTimerRef.current = window.setTimeout(() => {
      cssCopyTimerRef.current = null;
      setCssCopyState("idle");
    }, 1600);
  }, [derived.css]);

  const chainTiers = [
    {
      id: "primitive" as const,
      titleZh: "原始色阶",
      titleEn: "Raw scale",
      rows: [
        {
          k: "--tone-neutral-50",
          v: TONE_NEUTRAL_LADDER[50].toUpperCase(),
          sw: TONE_NEUTRAL_LADDER[50],
        },
        {
          k: "--tone-neutral-900",
          v: TONE_NEUTRAL_LADDER[900].toUpperCase(),
          sw: TONE_NEUTRAL_LADDER[900],
        },
        {
          k: "seed (OKLCH)",
          v: `L${derived.oklch.l.toFixed(2)} C${derived.oklch.c.toFixed(2)} H${Math.round(derived.oklch.h)}°`,
          sw: derived.accentHex,
        },
      ],
    },
    {
      id: "semantic" as const,
      titleZh: "语义变量",
      titleEn: "Semantic",
      rows: [
        {
          k: "--tone-accent-solid",
          v: activeVars["--tone-accent-solid"].toUpperCase(),
          sw: activeVars["--tone-accent-solid"],
        },
        {
          k: "--tone-accent-ink",
          v: activeVars["--tone-accent-ink"].toUpperCase(),
          sw: activeVars["--tone-accent-ink"],
        },
        {
          k: "--tone-accent-soft",
          v: isDark ? "15% alpha" : activeVars["--tone-accent-soft"].toUpperCase(),
          sw: activeVars["--tone-accent-soft"],
        },
      ],
    },
    {
      id: "component" as const,
      titleZh: "组件覆盖",
      titleEn: "Component",
      rows: [
        {
          k: "--tone-control-accent",
          v: "var(--tone-accent)",
          sw: activeVars["--tone-accent"],
        },
        {
          k: "--tone-ring",
          v: isDark ? "36% halo" : "28% halo",
          sw: activeVars["--tone-accent"],
        },
        {
          k: "--accent (shadcn)",
          v: "var(--tone-secondary)",
          sw: "var(--tone-secondary)",
        },
      ],
    },
  ];

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-accent-solid",
      value: activeVars["--tone-accent-solid"].toUpperCase(),
      note: t("实心填充 · WCAG {grade} {formatted}", "Solid fill · WCAG {grade} {formatted}", {
        grade: activeWcag.grade,
        formatted: activeWcag.formatted,
      }),
      swatch: activeVars["--tone-accent-solid"],
    },
    {
      token: "--tone-accent-ink",
      value: activeVars["--tone-accent-ink"].toUpperCase(),
      note: t("文本对比度 {formatted}", "Ink contrast {formatted}", {
        formatted: activeInkWcag.formatted,
      }),
      swatch: activeVars["--tone-accent-ink"],
    },
    {
      token: "--tone-accent-soft",
      value: isDark ? "rgba(..., 0.15)" : activeVars["--tone-accent-soft"].toUpperCase(),
      note: t("柔和选中底色与浅徽章", "Soft selection & badge tint"),
      swatch: activeVars["--tone-accent-soft"],
    },
    {
      token: "--accent (shadcn bridge)",
      value: "var(--tone-secondary)",
      note: t("映射到中性悬浮底", "Maps to neutral hover, never accent"),
      swatch: "var(--tone-secondary)",
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="flex w-full flex-col gap-2 border-b border-[var(--tone-border)]/70 pb-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="tone-no-scrollbar tone-scroll-fade-r -mx-3 -my-3 max-w-[calc(100%+1.5rem)] min-w-0 overflow-x-auto px-3 py-3 pe-6 md:mx-0 md:my-0 md:max-w-full md:overflow-x-auto md:[mask-image:none] md:p-0 md:pe-0">
            <ToneSegmentedControl
              ariaLabel={t("配色来源", "Palette family")}
              size="sm"
              value={activeFamily.id}
              onChange={handleSelectFamily}
              className="flex-nowrap"
              options={TONE_PALETTE_FAMILIES.map((family) => ({
                value: family.id,
                label: t(family.nameZh, family.nameEn),
              }))}
            />
          </div>
          <span className="shrink-0 font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] whitespace-nowrap text-[var(--tone-ink-muted)]">
            {activeFamily.repo}
          </span>
        </div>

        <div
          className="flex w-full flex-wrap items-center gap-1.5"
          role="group"
          aria-label={t("选择预设主题色", "Select accent preset")}
        >
          {activeFamily.presets.map((preset) => {
            const selected = (derived.presetId ?? "") === preset.id;
            const swatchHex = isDark
              ? preset.calibrated.dark.accent
              : preset.calibrated.light.accent;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={selected}
                onClick={() => updateThemeConfig({ accent: preset.id })}
                className={[
                  "tone-focus tone-touch-target inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] border px-2.5 py-1 text-[length:calc(12.5px*var(--tone-font-scale,1))] transition-colors duration-[var(--tone-dur-micro)]",
                  selected
                    ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                    : "border-transparent bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                {preset.isMono ? (
                  <span
                    aria-hidden="true"
                    className="inline-flex size-2.5 shrink-0 overflow-hidden rounded-full ring-1 ring-[var(--tone-border-strong)]"
                  >
                    <span
                      style={{ backgroundColor: preset.calibrated.light.accent }}
                      className="h-full w-1/2"
                    />
                    <span
                      style={{ backgroundColor: preset.calibrated.dark.accent }}
                      className="h-full w-1/2"
                    />
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: swatchHex }}
                    className="size-2.5 shrink-0 rounded-full ring-1 ring-[var(--tone-border)]"
                  />
                )}
                <span>{t(preset.labelZh, preset.labelEn)}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Custom OKLCH Live Deriver powered by ToneColorPicker */}
          <div
            className="inline-flex"
            title={
              isDark && derived.presetId === "obsidian"
                ? t(
                    "种子色 #09090B（深色模式下纯墨自动反转为 #FAFAFA）",
                    "Seed #09090B (Pure Ink auto-inverts to #FAFAFA in dark mode)"
                  )
                : undefined
            }
          >
            <ToneColorPicker
              size="sm"
              value={derived.accentHex.toUpperCase()}
              onChange={handleColorPickerChange}
              defaultFormat="hex"
              showAlpha={false}
              showCopy={false}
              swatches={[]}
              locale={locale}
              aria-label={t("自定义品牌色彩（种子色）", "Custom brand color (seed)")}
              className="w-full max-w-[168px] min-w-[140px]"
            />
          </div>

          <ToneBadge tone={activeInkWcag.passesAA ? "success" : "warning"}>
            WCAG {activeInkWcag.grade} {activeInkWcag.formatted}
          </ToneBadge>

          <ToneButton
            variant="secondary"
            size="xs"
            onClick={handleCopyCss}
            className="tone-touch-target min-w-[92px]"
          >
            {cssCopyState === "copied" ? (
              <>
                <Check className="size-3.5 text-[var(--tone-success-ink)]" />
                <span>{t("已复制", "Copied")}</span>
              </>
            ) : cssCopyState === "error" ? (
              <>
                <AlertCircle className="size-3.5 text-[var(--tone-danger-ink)]" />
                <span>{t("复制失败", "Copy failed")}</span>
              </>
            ) : (
              <>
                <Copy className="size-3.5" />
                <span>{t("复制 CSS", "Copy CSS")}</span>
              </>
            )}
          </ToneButton>

          {isThemeCustomized ? (
            <ToneButton
              variant="ghost"
              size="xs"
              onClick={resetThemeConfig}
              title={t("恢复纯墨默认", "Reset to graphite")}
              className="tone-touch-target"
            >
              <RotateCcw className="size-3" />
              <span>{t("重置", "Reset")}</span>
            </ToneButton>
          ) : null}
        </div>
      </SystemControlBar>

      <SystemStageFrame
        id="token-chain"
        label={t("三层变量与实时预览", "Token chain & live stage")}
      >
        <div className="space-y-5" style={activeVars as React.CSSProperties}>
          {/* 3-Tier Interactive Reference Chain */}
          <div className="grid min-w-0 grid-cols-1 gap-3 md:grid-cols-3">
            {chainTiers.map((tier, idx) => {
              const selected = activeTier === tier.id;
              return (
                <div
                  key={tier.id}
                  className={[
                    "relative flex min-w-0 flex-col justify-between gap-2.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-3 transition-shadow",
                    selected
                      ? "shadow-[var(--tone-shadow-sm)] ring-1 ring-[var(--tone-accent)]"
                      : "shadow-[var(--tone-shadow-xs)] hover:shadow-[var(--tone-shadow-sm)]",
                  ].join(" ")}
                >
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveTier(tier.id)}
                    className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] text-left"
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                        {t(tier.titleZh, tier.titleEn)}
                      </span>
                    </span>
                    {idx < 2 ? (
                      <ArrowRight
                        size={14}
                        strokeWidth={TONE_ICON_STROKE}
                        className="hidden shrink-0 text-[var(--tone-ink-faint)] md:block"
                      />
                    ) : null}
                  </button>

                  <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)] pt-1">
                    {tier.rows.map((row) => {
                      const key = `${tier.id}-${row.k}`;
                      const copied = copiedKey === key;
                      return (
                        <button
                          key={row.k}
                          type="button"
                          onClick={() => {
                            setActiveTier(tier.id);
                            copy(key, row.k.startsWith("--") ? `var(${row.k})` : row.v);
                          }}
                          className="tone-focus flex min-h-[44px] w-full min-w-0 cursor-pointer items-center gap-2 rounded-[var(--tone-radius-sm)] px-1.5 py-2 text-left transition-colors hover:bg-[var(--tone-bg-hover)]"
                        >
                          <span
                            style={{ backgroundColor: row.sw }}
                            className="size-3 shrink-0 rounded-[min(var(--tone-radius-sm),4px)] ring-1 ring-[var(--tone-border-strong)] ring-inset"
                          />
                          <span className="min-w-0 flex-1">
                            <code className="block truncate font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                              {row.k}
                            </code>
                            <span className="tone-tabular block truncate font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                              {copied ? t("已复制", "Copied") : row.v}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Wired Real Tone Primitives Stage */}
          <div className="min-w-0">
            <ToneCard className="p-4">
              <ToneCardHeader className="pb-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <ToneCardTitle className="text-[length:calc(15px*var(--tone-font-scale,1))]">
                    {projectName || "Tone Workspace"}
                  </ToneCardTitle>
                  <ToneBadge tone="accent">
                    {derived.presetId ?? derived.accentHex.toUpperCase()}
                  </ToneBadge>
                </div>
              </ToneCardHeader>

              <ToneCardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <ToneInput
                    locale={locale}
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder={t("输入工作区名称...", "Workspace name...")}
                  />
                  <div className="flex flex-wrap items-center gap-3">
                    <ToneSwitch
                      checked={autoSync}
                      onCheckedChange={setAutoSync}
                      label={t("同步到原生端", "Sync to native apps")}
                    />
                    <ToneCheckbox
                      checked={cjkGuard}
                      onCheckedChange={setCjkGuard}
                      label={t("中英混排", "CJK spacing")}
                    />
                  </div>
                </div>

                <ToneSlider
                  label={t("发布进度", "Rollout progress")}
                  value={rollout}
                  onValueChange={setRollout}
                  formatValue={(v) => `${v}%`}
                />
                <ToneProgress value={rollout} tone="accent" />

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-3">
                  <span
                    aria-live="polite"
                    className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]"
                  >
                    {stageNotice ?? ""}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <ToneButton
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        void copyTextWithFallback(themeUrl).then((ok) => {
                          setStageNotice(
                            ok
                              ? t("已复制主题链接", "Theme URL copied")
                              : t("复制失败", "Copy failed")
                          );
                        });
                      }}
                    >
                      {t("复制链接", "Copy link")}
                    </ToneButton>
                    <ToneButton
                      variant="primary"
                      size="sm"
                      onClick={() =>
                        setStageNotice(t("已保存工作区配置", "Workspace settings saved"))
                      }
                    >
                      {t("保存更改", "Save changes")}
                    </ToneButton>
                  </div>
                </div>
              </ToneCardContent>
            </ToneCard>
          </div>

          {/* Static Preset or Offline OKLCH Theme CLI Install Command */}
          <SiteInstallCommand
            registryUrl={themeUrl}
            customCommand={customThemeCommand}
            locale={locale}
          />
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 06 · Color (色彩)
 * ========================================================================== */

const SURFACE_LAYERS = [
  { token: "--tone-bg", roleZh: "画布底色", roleEn: "Canvas" },
  { token: "--tone-bg-sidebar", roleZh: "侧栏底色", roleEn: "Sidebar" },
  { token: "--tone-bg-recessed", roleZh: "内凹底色", roleEn: "Recessed" },
  { token: "--tone-bg-surface", roleZh: "卡片底色", roleEn: "Surface" },
  { token: "--tone-bg-elevated", roleZh: "浮起层", roleEn: "Elevated" },
] as const;

const INK_TOKENS = [
  { token: "--tone-ink", roleZh: "主文字 · 标题与激活态", roleEn: "Primary · Titles & Active" },
  {
    token: "--tone-ink-secondary",
    roleZh: "次级文字 · 导航与交互",
    roleEn: "Secondary · Nav & Controls",
  },
  {
    token: "--tone-ink-muted",
    roleZh: "弱化文字 · 分组与副标",
    roleEn: "Muted · Groups & Meta",
  },
  {
    token: "--tone-ink-faint",
    roleZh: "最弱文字 · 占位与图标",
    roleEn: "Faint · Placeholders & Icons",
  },
] as const;

const BORDER_TOKENS = [
  { token: "--tone-border-subtle", roleZh: "极细分隔", roleEn: "Subtle" },
  { token: "--tone-border", roleZh: "默认描边", roleEn: "Default" },
  { token: "--tone-border-strong", roleZh: "控件描边", roleEn: "Strong" },
  { token: "--tone-border-hover", roleZh: "悬停描边", roleEn: "Hover" },
] as const;

const NEUTRAL_SCALE = (
  [
    "0",
    "50",
    "100",
    "150",
    "200",
    "300",
    "400",
    "500",
    "600",
    "700",
    "800",
    "850",
    "900",
    "950",
  ] as const
).map((step) => ({
  step,
  hex: TONE_NEUTRAL_LADDER[Number(step) as keyof typeof TONE_NEUTRAL_LADDER].toUpperCase(),
}));

const SEMANTIC_STATUS_GROUPS = [
  {
    id: "success" as const,
    zh: "成功",
    en: "Success",
    msgZh: "已保存全部更改",
    msgEn: "All changes saved",
    solid: "--tone-success-solid",
    soft: "--tone-success-soft",
    border: "--tone-success-border",
    ink: "--tone-success-ink",
  },
  {
    id: "warning" as const,
    zh: "警告",
    en: "Warning",
    msgZh: "本月额度即将用完",
    msgEn: "Almost out of credits",
    solid: "--tone-warning-solid",
    soft: "--tone-warning-soft",
    border: "--tone-warning-border",
    ink: "--tone-warning-ink",
  },
  {
    id: "danger" as const,
    zh: "危险",
    en: "Danger",
    msgZh: "删除后无法恢复",
    msgEn: "This can't be undone",
    solid: "--tone-danger-solid",
    soft: "--tone-danger-soft",
    border: "--tone-danger-border",
    ink: "--tone-danger-ink",
  },
  {
    id: "info" as const,
    zh: "信息",
    en: "Info",
    msgZh: "已同步到 3 台设备",
    msgEn: "Synced to 3 devices",
    solid: "--tone-info-solid",
    soft: "--tone-info-soft",
    border: "--tone-info-border",
    ink: "--tone-info-ink",
  },
  {
    id: "ai" as const,
    zh: "AI 语义",
    en: "AI",
    msgZh: "AI 已起草，待你确认",
    msgEn: "Drafted by AI, ready for review",
    solid: "--tone-ai-solid",
    soft: "--tone-ai-soft",
    border: "--tone-ai-border",
    ink: "--tone-ai-ink",
  },
] as const;

const COLOR_SWATCH_TOKENS = [
  "--tone-bg",
  "--tone-bg-sidebar",
  "--tone-bg-recessed",
  "--tone-bg-surface",
  "--tone-bg-elevated",
  "--tone-ink",
  "--tone-ink-secondary",
  "--tone-ink-muted",
  "--tone-ink-faint",
  "--tone-border-subtle",
  "--tone-border",
  "--tone-border-strong",
  "--tone-border-hover",
  "--tone-accent-solid",
  "--tone-success-solid",
  "--tone-warning-solid",
  "--tone-danger-solid",
  "--tone-info-solid",
  "--tone-ai-solid",
] as const;

function ColorTopic({ locale, children }: { locale: Locale; children?: React.ReactNode }) {
  const t = useLocaleCopy("system-foundations", locale);
  const { mode, themeConfig, derivedTheme, updateThemeConfig } = useGallery();
  const isDark = mode === "dark";
  const { copiedKey, copy } = useCopyToken();
  const [activeSurfaceLayer, setActiveSurfaceLayer] = React.useState<string>("--tone-bg-surface");
  const [selectedNav, setSelectedNav] = React.useState<"tokens" | "audit" | "exports">("tokens");

  const resolvedColors = useResolvedTokenColors(
    COLOR_SWATCH_TOKENS,
    `${mode}-${themeConfig.accent}`
  );

  const flagshipSwatches = React.useMemo(
    () => [
      {
        id: "canvas",
        name: t("画布", "Canvas"),
        bg: "var(--tone-bg)",
        hex:
          resolvedColors["--tone-bg"] ||
          (isDark
            ? TONE_DEFAULT_CANVAS_SCHEMA.dark.bg.toUpperCase()
            : TONE_DEFAULT_CANVAS_SCHEMA.light.bg.toUpperCase()),
        fg: "var(--tone-ink)",
        sub: "var(--tone-ink-muted)",
        ring: "var(--tone-border)",
      },
      {
        id: "ink",
        name: t("文字", "Ink"),
        bg: "var(--tone-ink)",
        hex:
          resolvedColors["--tone-ink"] ||
          (isDark
            ? TONE_DEFAULT_CANVAS_SCHEMA.dark.ink.toUpperCase()
            : TONE_DEFAULT_CANVAS_SCHEMA.light.ink.toUpperCase()),
        fg: "var(--tone-bg)",
        sub: "color-mix(in srgb, var(--tone-bg) 70%, transparent)",
        ring: isDark ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.12)",
      },
      {
        id: "border",
        name: t("边框", "Border"),
        bg: "var(--tone-border)",
        hex:
          resolvedColors["--tone-border"] ||
          (isDark
            ? TONE_DEFAULT_CANVAS_SCHEMA.dark.border.toUpperCase()
            : TONE_DEFAULT_CANVAS_SCHEMA.light.border.toUpperCase()),
        fg: "var(--tone-ink)",
        sub: "var(--tone-ink-secondary)",
        ring: isDark ? "rgba(255,255,255,0.12)" : "rgba(9,9,11,0.06)",
      },
      {
        id: "accent",
        name: t("强调色", "Accent"),
        bg: "var(--tone-accent-solid)",
        hex:
          resolvedColors["--tone-accent-solid"] ||
          (isDark
            ? derivedTheme.darkVars["--tone-accent-solid"].toUpperCase()
            : derivedTheme.lightVars["--tone-accent-solid"].toUpperCase()),
        fg: "var(--tone-ink-on-accent)",
        sub: "color-mix(in srgb, var(--tone-ink-on-accent) 78%, transparent)",
        ring: "rgba(0,0,0,0.08)",
      },
      {
        id: "success",
        name: t("成功", "Success"),
        bg: "var(--tone-success-solid)",
        hex:
          resolvedColors["--tone-success-solid"] ||
          TONE_STATUS_SCHEMA[isDark ? "dark" : "light"].success.solid.toUpperCase(),
        fg: "var(--tone-ink-on-success)",
        sub: "color-mix(in srgb, var(--tone-ink-on-success) 78%, transparent)",
        ring: "rgba(0,0,0,0.08)",
      },
      {
        id: "danger",
        name: t("危险", "Danger"),
        bg: "var(--tone-danger-solid)",
        hex:
          resolvedColors["--tone-danger-solid"] ||
          TONE_STATUS_SCHEMA[isDark ? "dark" : "light"].danger.solid.toUpperCase(),
        fg: "var(--tone-ink-on-danger)",
        sub: "color-mix(in srgb, var(--tone-ink-on-danger) 80%, transparent)",
        ring: "rgba(0,0,0,0.08)",
      },
    ],
    [derivedTheme, isDark, t, resolvedColors]
  );

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-bg",
      value:
        resolvedColors["--tone-bg"] ||
        (isDark
          ? TONE_DEFAULT_CANVAS_SCHEMA.dark.bg.toUpperCase()
          : TONE_DEFAULT_CANVAS_SCHEMA.light.bg.toUpperCase()),
      note: t("纯净中性画布底色", "Pure architectural neutral canvas"),
      swatch: "var(--tone-bg)",
    },
    {
      token: "--tone-bg-surface",
      value:
        resolvedColors["--tone-bg-surface"] ||
        (isDark
          ? TONE_DEFAULT_CANVAS_SCHEMA.dark.surface.toUpperCase()
          : TONE_DEFAULT_CANVAS_SCHEMA.light.surface.toUpperCase()),
      note: t("实色卡片底色", "Opaque layout card surface"),
      swatch: "var(--tone-bg-surface)",
    },
    {
      token: "--tone-ink",
      value:
        resolvedColors["--tone-ink"] ||
        (isDark
          ? TONE_DEFAULT_CANVAS_SCHEMA.dark.ink.toUpperCase()
          : TONE_DEFAULT_CANVAS_SCHEMA.light.ink.toUpperCase()),
      note: t("主文字色（≥15:1 AAA）", "Primary ink (≥15:1 AAA)"),
      swatch: "var(--tone-ink)",
    },
    {
      token: "--tone-accent-solid",
      value:
        resolvedColors["--tone-accent-solid"] ||
        (isDark
          ? derivedTheme.darkVars["--tone-accent-solid"].toUpperCase()
          : derivedTheme.lightVars["--tone-accent-solid"].toUpperCase()),
      note: t("关键操作强调色（占比 1%）", "1% single functional accent"),
      swatch: "var(--tone-accent-solid)",
    },
    {
      token: "--tone-ai-solid",
      value:
        resolvedColors["--tone-ai-solid"] ||
        TONE_STATUS_SCHEMA[isDark ? "dark" : "light"].ai.solid.toUpperCase(),
      note: t("AI 专用靛紫色（Radix Iris）", "Dedicated Radix Iris AI semantic"),
      swatch: "var(--tone-ai-solid)",
    },
  ];

  const activeSolidWcag = isDark ? derivedTheme.wcag.darkSolid : derivedTheme.wcag.lightSolid;
  const activeInkWcag = isDark ? derivedTheme.wcag.darkInk : derivedTheme.wcag.lightInk;

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <ToneSegmentedControl
          ariaLabel={t("切换品牌强调色", "Switch brand accent")}
          size="sm"
          value={derivedTheme.presetId ?? "obsidian"}
          onChange={(id) => updateThemeConfig({ accent: id })}
          className="flex-wrap"
          options={TONE_ACCENT_PRESETS.map((preset) => {
            const swatchHex = isDark
              ? preset.calibrated.dark.accent
              : preset.calibrated.light.accent;
            return {
              value: preset.id,
              icon: (
                <span
                  style={{ backgroundColor: swatchHex }}
                  className="size-2.5 shrink-0 rounded-full ring-1 ring-[var(--tone-border)]"
                />
              ),
              label: t(preset.labelZh, preset.labelEn),
            };
          })}
        />
      </SystemControlBar>

      <SystemStageFrame
        id="color-workspace"
        label={t("色彩层级与 14 阶色板", "Color layers & 14-step scale")}
      >
        <div className="space-y-6">
          {/* Composed 90/9/1 Workspace: Flush Split Window (Zero Nested Card Matryoshka) */}
          <div className="grid min-w-0 grid-cols-1 overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] md:grid-cols-12 md:divide-x md:divide-[var(--tone-border-subtle)]">
            {/* Sidebar (90% neutral ground + 1% selected state) */}
            <aside className="flex flex-col justify-between gap-4 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-sidebar)] p-3.5 md:col-span-4 md:border-b-0">
              <div className="space-y-1">
                {(
                  [
                    { id: "tokens", zh: "颜色", en: "Colors" },
                    { id: "audit", zh: "对比度", en: "Contrast" },
                    { id: "exports", zh: "导出", en: "Export" },
                  ] as const
                ).map((item) => {
                  const active = selectedNav === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedNav(item.id)}
                      className={[
                        "tone-focus flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-2.5 py-2 text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium transition-colors sm:min-h-0",
                        active
                          ? "tone-nav-item-active"
                          : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      <span className="truncate">{t(item.zh, item.en)}</span>
                    </button>
                  );
                })}
              </div>
              <div className="tone-tabular border-t border-[var(--tone-border-subtle)] pt-2.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {t("90% 中性底 · 9% 墨色 · 1% 强调", "90% Neutral · 9% Ink · 1% Accent")}
              </div>
            </aside>

            {/* Main Surface Panel (Single Primary CTA + Hairline Rows) */}
            <div className="space-y-3 bg-[var(--tone-bg-surface)] p-4 md:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {selectedNav === "tokens"
                    ? t("状态提示与按钮", "Status messages & buttons")
                    : selectedNav === "audit"
                      ? t("WCAG 2.1 AA 对比度校准", "WCAG 2.1 AA contrast check")
                      : t("多端色板同步导出", "Cross-platform palette export")}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <ToneButton
                    variant="secondary"
                    size="xs"
                    onClick={() => setSelectedNav(selectedNav === "exports" ? "tokens" : "exports")}
                  >
                    {selectedNav === "exports" ? t("颜色", "Colors") : t("导出", "Export")}
                  </ToneButton>
                  <ToneButton
                    variant={derivedTheme.presetId !== "obsidian" ? "accent" : "primary"}
                    size="xs"
                    onClick={() => copy("workspace-css", derivedTheme.css)}
                    className="min-w-[82px]"
                  >
                    {copiedKey === "workspace-css"
                      ? t("已复制", "Copied")
                      : t("复制 CSS", "Copy CSS")}
                  </ToneButton>
                </div>
              </div>

              {selectedNav === "tokens" ? (
                /* 5 Semantic Status Rows — Hairline Separated on Solid Surface */
                <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)]">
                  {SEMANTIC_STATUS_GROUPS.map((st) => {
                    const hex = resolvedColors[st.solid] || "";
                    const copied = copiedKey === `strip-${st.id}`;
                    const isDestructive = st.id === "danger";
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => copy(`strip-${st.id}`, hex || `var(${st.solid})`)}
                        className="tone-focus flex min-h-[44px] w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-2 text-left transition-colors hover:bg-[var(--tone-bg-hover)]"
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <ToneBadge tone={isDestructive ? "destructive" : st.id}>
                            {t(st.zh, st.en)}
                          </ToneBadge>
                          <span className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                            {t(st.msgZh, st.msgEn)}
                          </span>
                        </span>
                        <span className="tone-tabular inline-flex shrink-0 items-center gap-1.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          <span
                            aria-hidden="true"
                            style={{ backgroundColor: `var(${st.solid})` }}
                            className="size-3 shrink-0 rounded-[min(var(--tone-radius-sm),4px)] ring-1 ring-[var(--tone-border-strong)] ring-inset"
                          />
                          <span>{copied ? "✓" : hex || st.id}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : selectedNav === "audit" ? (
                <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)]">
                  {[
                    {
                      pair: "--tone-ink / --tone-bg",
                      ratio: "≥15:1",
                      grade: "AAA",
                      swatchBg: "var(--tone-bg)",
                      swatchFg: "var(--tone-ink)",
                    },
                    {
                      pair: "--tone-accent-ink / --tone-bg",
                      ratio: activeInkWcag.formatted,
                      grade: activeInkWcag.grade,
                      swatchBg: "var(--tone-bg)",
                      swatchFg: "var(--tone-accent-ink)",
                    },
                    {
                      pair: "--tone-ink-on-accent / --tone-accent-solid",
                      ratio: activeSolidWcag.formatted,
                      grade: activeSolidWcag.grade,
                      swatchBg: "var(--tone-accent-solid)",
                      swatchFg: "var(--tone-ink-on-accent)",
                    },
                  ].map((item) => (
                    <div
                      key={item.pair}
                      className="flex min-h-[44px] items-center justify-between gap-3 py-2"
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: item.swatchBg, color: item.swatchFg }}
                          className="inline-flex size-6 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] text-[length:calc(12px*var(--tone-font-scale,1))] font-semibold ring-1 ring-[var(--tone-border-strong)] ring-inset"
                        >
                          Aa
                        </span>
                        <code className="truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                          {item.pair}
                        </code>
                      </span>
                      <span className="tone-tabular shrink-0 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {item.grade} · {item.ratio}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3 border-t border-[var(--tone-border-subtle)] pt-3">
                  <div className="flex h-3 w-full overflow-hidden rounded-[var(--tone-radius-pill)] ring-1 ring-[var(--tone-border)]">
                    <div className="h-full w-[90%] bg-[var(--tone-bg-subtle)]" />
                    <div className="h-full w-[9%] bg-[var(--tone-ink-muted)]" />
                    <div className="h-full w-[1%] min-w-[6px] bg-[var(--tone-accent-solid)]" />
                  </div>
                  <div className="divide-y divide-[var(--tone-border-subtle)]">
                    {[
                      {
                        token: "--tone-bg",
                        val:
                          resolvedColors["--tone-bg"] ||
                          (isDark
                            ? TONE_DEFAULT_CANVAS_SCHEMA.dark.bg.toUpperCase()
                            : TONE_DEFAULT_CANVAS_SCHEMA.light.bg.toUpperCase()),
                      },
                      {
                        token: "--tone-ink",
                        val:
                          resolvedColors["--tone-ink"] ||
                          (isDark
                            ? TONE_DEFAULT_CANVAS_SCHEMA.dark.ink.toUpperCase()
                            : TONE_DEFAULT_CANVAS_SCHEMA.light.ink.toUpperCase()),
                      },
                      {
                        token: "--tone-accent-solid",
                        val:
                          resolvedColors["--tone-accent-solid"] ||
                          (isDark
                            ? derivedTheme.darkVars["--tone-accent-solid"].toUpperCase()
                            : derivedTheme.lightVars["--tone-accent-solid"].toUpperCase()),
                      },
                    ].map((row) => {
                      const copied = copiedKey === `exp-${row.token}`;
                      return (
                        <button
                          key={row.token}
                          type="button"
                          onClick={() => copy(`exp-${row.token}`, `${row.token}: ${row.val};`)}
                          className="tone-focus flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-2 text-left transition-colors hover:bg-[var(--tone-bg-hover)]"
                        >
                          <code className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                            {row.token}
                          </code>
                          <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                            {copied ? t("已复制", "Copied") : row.val}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 6 Flagship Full-Bleed Swatches */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {flagshipSwatches.map((s) => {
              const copied = copiedKey === `flag-${s.id}`;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => copy(`flag-${s.id}`, s.hex)}
                  style={{
                    backgroundColor: s.bg,
                    color: s.fg,
                    boxShadow: `inset 0 0 0 1px ${s.ring}`,
                  }}
                  className="tone-focus tone-pressable tone-press-card group flex h-[86px] w-full cursor-pointer flex-col justify-between rounded-[var(--tone-radius-lg)] p-3 text-left hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold">
                      {s.name}
                    </span>
                    <span
                      aria-hidden="true"
                      style={{ color: s.sub }}
                      className={[
                        "inline-flex transition-opacity",
                        copied ? "opacity-100" : "tone-hover-reveal",
                      ].join(" ")}
                    >
                      {copied ? (
                        <Check size={12} strokeWidth={2} absoluteStrokeWidth />
                      ) : (
                        <Copy size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      )}
                    </span>
                  </div>
                  <span
                    style={{ color: s.sub }}
                    className="tone-tabular truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))]"
                  >
                    {copied ? t("已复制", "Copied") : s.hex}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive Surface Elevation Hierarchy + Ink & Border Matrix */}
          <div className="space-y-5 border-t border-[var(--tone-border-subtle)] pt-5">
            {/* Nested Surface Diagram */}
            <div className="flex min-w-0 flex-col justify-between gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("层级关系", "Surface layers")}
                </span>
                <code className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-accent-ink)]">
                  {activeSurfaceLayer}
                </code>
              </div>

              <div
                onMouseEnter={() => setActiveSurfaceLayer("--tone-bg")}
                className={[
                  "grid grid-cols-12 gap-2.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg)] p-3 ring-1 transition-[box-shadow]",
                  activeSurfaceLayer === "--tone-bg"
                    ? "ring-[var(--tone-accent)]"
                    : "ring-transparent",
                ].join(" ")}
              >
                <div
                  onMouseEnter={(e) => {
                    e.stopPropagation();
                    setActiveSurfaceLayer("--tone-bg-sidebar");
                  }}
                  className={[
                    "col-span-4 flex flex-col justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-sidebar)] p-2.5 ring-1 transition-[box-shadow]",
                    activeSurfaceLayer === "--tone-bg-sidebar"
                      ? "ring-[var(--tone-accent)]"
                      : "ring-transparent",
                  ].join(" ")}
                >
                  <span className="text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
                    {t("侧栏", "Sidebar")}
                  </span>
                  <div
                    onMouseEnter={(e) => {
                      e.stopPropagation();
                      setActiveSurfaceLayer("--tone-bg-recessed");
                    }}
                    className={[
                      "mt-3 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-recessed)] px-2 py-1 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)] ring-1 transition-[box-shadow]",
                      activeSurfaceLayer === "--tone-bg-recessed"
                        ? "ring-[var(--tone-accent)]"
                        : "ring-transparent",
                    ].join(" ")}
                  >
                    {t("凹槽", "Recessed")}
                  </div>
                </div>

                <div
                  onMouseEnter={(e) => {
                    e.stopPropagation();
                    setActiveSurfaceLayer("--tone-bg-surface");
                  }}
                  className={[
                    "col-span-8 space-y-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] p-2.5 shadow-[var(--tone-shadow-xs)] ring-1 transition-[box-shadow]",
                    activeSurfaceLayer === "--tone-bg-surface"
                      ? "ring-[var(--tone-accent)]"
                      : "ring-transparent",
                  ].join(" ")}
                >
                  <div className="flex items-center justify-between gap-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)]">
                    <span className="font-medium">{t("卡片表面", "Surface")}</span>
                    <span className="tone-tabular font-mono text-[var(--tone-ink-muted)]">
                      {resolvedColors["--tone-bg-surface"] ||
                        (isDark
                          ? TONE_DEFAULT_CANVAS_SCHEMA.dark.surface.toUpperCase()
                          : TONE_DEFAULT_CANVAS_SCHEMA.light.surface.toUpperCase())}
                    </span>
                  </div>
                  <div
                    onMouseEnter={(e) => {
                      e.stopPropagation();
                      setActiveSurfaceLayer("--tone-bg-elevated");
                    }}
                    className={[
                      "flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-elevated)] px-2.5 py-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink)] shadow-[var(--tone-shadow-sm)] ring-1 transition-[box-shadow]",
                      activeSurfaceLayer === "--tone-bg-elevated"
                        ? "ring-[var(--tone-accent)]"
                        : "ring-transparent",
                    ].join(" ")}
                  >
                    <span className="font-medium">{t("浮起层", "Elevated")}</span>
                    <span className="text-[var(--tone-ink-muted)]">{t("轻阴影", "Shadow")}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
                {SURFACE_LAYERS.map((layer) => {
                  const copied = copiedKey === layer.token;
                  const active = activeSurfaceLayer === layer.token;
                  return (
                    <button
                      key={layer.token}
                      type="button"
                      onMouseEnter={() => setActiveSurfaceLayer(layer.token)}
                      onFocus={() => setActiveSurfaceLayer(layer.token)}
                      onClick={() => copy(layer.token, resolvedColors[layer.token] || layer.token)}
                      className={[
                        "tone-focus min-h-[44px] cursor-pointer rounded-[var(--tone-radius-md)] px-2.5 py-2 text-left ring-1 transition-colors",
                        active
                          ? "bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] ring-[var(--tone-accent)]"
                          : "bg-[var(--tone-bg)] ring-transparent hover:bg-[var(--tone-bg-surface)]",
                      ].join(" ")}
                    >
                      <div className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                        {copied ? t("已复制", "Copied") : t(layer.roleZh, layer.roleEn)}
                      </div>
                      <div className="tone-tabular truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {resolvedColors[layer.token] || "—"}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Ink & Border 4-Step Compact Matrix — Hairline Grouped */}
            <div className="grid min-w-0 grid-cols-1 gap-6 border-t border-[var(--tone-border-subtle)] pt-5 sm:grid-cols-2">
              <div className="space-y-1.5">
                <span className="block text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("文字层级", "Text layers")}
                </span>
                <div className="divide-y divide-[var(--tone-border-subtle)]">
                  {INK_TOKENS.map((sw) => {
                    const copied = copiedKey === sw.token;
                    const val = resolvedColors[sw.token] || "—";
                    return (
                      <button
                        key={sw.token}
                        type="button"
                        onClick={() => copy(sw.token, val)}
                        className="tone-focus -mx-1.5 flex min-h-[44px] w-[calc(100%+12px)] cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-1.5 py-2 text-left transition-colors hover:bg-[var(--tone-bg-hover)]"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span
                            style={{ backgroundColor: `var(${sw.token})` }}
                            className="size-3.5 shrink-0 rounded-[min(var(--tone-radius-sm),4px)] ring-1 ring-[var(--tone-border-strong)] ring-inset"
                          />
                          <span className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                            {copied ? t("已复制", "Copied") : t(sw.roleZh, sw.roleEn)}
                          </span>
                        </span>
                        <span className="tone-tabular shrink-0 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          {val}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="block text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("描边层级", "Border layers")}
                </span>
                <div className="divide-y divide-[var(--tone-border-subtle)]">
                  {BORDER_TOKENS.map((sw) => {
                    const copied = copiedKey === sw.token;
                    const val = resolvedColors[sw.token] || "—";
                    return (
                      <button
                        key={sw.token}
                        type="button"
                        onClick={() => copy(sw.token, val)}
                        className="tone-focus -mx-1.5 flex min-h-[44px] w-[calc(100%+12px)] cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-1.5 py-2 text-left transition-colors hover:bg-[var(--tone-bg-hover)]"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span
                            style={{ border: `2px solid var(${sw.token})` }}
                            className="size-3.5 shrink-0 rounded-[min(var(--tone-radius-sm),4px)] bg-[var(--tone-bg)]"
                          />
                          <span className="truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                            {copied ? t("已复制", "Copied") : t(sw.roleZh, sw.roleEn)}
                          </span>
                        </span>
                        <span className="tone-tabular shrink-0 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          {val}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* 14-Step Radix Sand Neutral Scale */}
          <div className="space-y-2 border-t border-[var(--tone-border-subtle)] pt-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("14 阶中性色", "14-step neutral scale")}
              </span>
              <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                --tone-neutral-0 .. 950
              </span>
            </div>
            <div className="grid grid-cols-7 gap-1.5 sm:grid-cols-[repeat(14,minmax(0,1fr))]">
              {NEUTRAL_SCALE.map((n) => {
                const key = `sand-${n.step}`;
                const copied = copiedKey === key;
                return (
                  <button
                    key={n.step}
                    type="button"
                    onClick={() => copy(key, n.hex)}
                    title={`--tone-neutral-${n.step} · ${n.hex}`}
                    className="tone-focus group min-w-0 cursor-pointer space-y-1 text-center"
                  >
                    <div
                      style={{ backgroundColor: n.hex }}
                      className="h-9 w-full rounded-[var(--tone-radius-sm)] ring-1 ring-[var(--tone-border-strong)] transition-transform duration-[var(--tone-dur-micro)] ring-inset group-hover:-translate-y-0.5"
                    />
                    <div className="tone-tabular truncate text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {copied ? "✓" : n.step}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </SystemStageFrame>

      {children ? <div className="min-w-0 space-y-5 pt-5">{children}</div> : null}

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 07 · Dark Mode (深色模式 · 同步左右双极实时对照)
 * ========================================================================== */

interface DualPaneDemoProps {
  polarity: "light" | "dark";
  locale: Locale;
  scopedStyle: React.CSSProperties;
  accentId: string;
  accentHex: string;
  wcagText: string;
  titleInput: string;
  onTitleChange: (val: string) => void;
  autoDeploy: boolean;
  onAutoDeployChange: (val: boolean) => void;
  deployCount: number;
  onDeployClick: () => void;
  onResetClick: () => void;
}

function DualPolarityPane({
  polarity,
  locale,
  scopedStyle,
  accentId,
  accentHex,
  wcagText,
  titleInput,
  onTitleChange,
  autoDeploy,
  onAutoDeployChange,
  deployCount,
  onDeployClick,
  onResetClick,
}: DualPaneDemoProps) {
  const t = useLocaleCopy("system-foundations", locale);
  const isDark = polarity === "dark";

  return (
    <div
      className={[
        isDark ? "dark" : "",
        "flex min-w-0 flex-col justify-between gap-3.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg)] p-4 text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]",
      ].join(" ")}
      data-tone-mode={polarity}
      data-theme={polarity}
      style={{ ...scopedStyle, colorScheme: polarity }}
    >
      {/* Polarity Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] pb-2.5">
        <div className="flex items-center gap-1.5 text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
          {isDark ? <Moon className="size-3.5" /> : <Sun className="size-3.5" />}
          <span>{isDark ? t("深色", "Dark") : t("浅色", "Light")}</span>
        </div>
        <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {accentHex} · {wcagText}
        </span>
      </div>

      {/* Composed Card (Surface + Specular Top Highlight in Dark — Zero Nested Box Matryoshka) */}
      <div
        style={{
          boxShadow: isDark
            ? "var(--tone-specular-top), var(--tone-shadow-xs)"
            : "var(--tone-shadow-xs)",
        }}
        className="space-y-3.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-3.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            {t("版本发布", "Release")}
          </span>
          <ToneBadge tone="success">{t("正常", "Healthy")}</ToneBadge>
        </div>

        {/* Synced Input */}
        <ToneInput
          locale={locale}
          size="sm"
          value={titleInput}
          onChange={(e) => onTitleChange(e.target.value)}
          aria-label={t("版本名称", "Release name")}
        />

        {/* Synced Switch (no redundant ON/OFF repeat badge) */}
        <ToneSwitch
          checked={autoDeploy}
          onCheckedChange={onAutoDeployChange}
          label={t("检查通过后自动发布", "Auto-publish when checks pass")}
        />

        {/* Synced Compact Surface Ladder (Hairline Divided) */}
        <div className="border-y border-[var(--tone-border-subtle)]">
          <div className="grid grid-cols-12 border-b border-[var(--tone-border-subtle)] py-1.5 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
            <span className="col-span-5">{t("面板层级", "Surface")}</span>
            <span className="col-span-4">{t("色值", "HEX")}</span>
            <span className="col-span-3 text-right">{t("层级", "Level")}</span>
          </div>
          {[
            {
              roleZh: "画布",
              roleEn: "Canvas",
              hex: isDark
                ? TONE_DEFAULT_CANVAS_SCHEMA.dark.bg.toUpperCase()
                : TONE_DEFAULT_CANVAS_SCHEMA.light.bg.toUpperCase(),
              tag: "L0",
            },
            {
              roleZh: "卡片",
              roleEn: "Surface",
              hex: isDark
                ? TONE_DEFAULT_CANVAS_SCHEMA.dark.surface.toUpperCase()
                : TONE_DEFAULT_CANVAS_SCHEMA.light.surface.toUpperCase(),
              tag: "L1",
            },
            {
              roleZh: "浮起",
              roleEn: "Elevated",
              hex: isDark
                ? TONE_DEFAULT_CANVAS_SCHEMA.dark.stage.toUpperCase()
                : TONE_DEFAULT_CANVAS_SCHEMA.light.surface.toUpperCase(),
              tag: "L2",
            },
          ].map((row) => (
            <div
              key={row.roleEn}
              className="grid grid-cols-12 items-center border-b border-[var(--tone-border-subtle)] py-1.5 text-[length:calc(13.5px*var(--tone-font-scale,1))] last:border-b-0"
            >
              <span className="col-span-5 font-medium text-[var(--tone-ink)]">
                {t(row.roleZh, row.roleEn)}
              </span>
              <span className="tone-tabular col-span-4 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {row.hex}
              </span>
              <span className="col-span-3 text-right">
                <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {row.tag}
                </span>
              </span>
            </div>
          ))}
        </div>

        {/* Synced Actions: Secondary Left, Single Focal CTA Right */}
        <div className="flex flex-wrap items-center justify-end gap-1.5 pt-0.5">
          <ToneButton variant="secondary" size="xs" onClick={onResetClick}>
            {t("重置", "Reset")}
          </ToneButton>
          <ToneButton
            variant={accentId === "obsidian" ? "primary" : "accent"}
            size="xs"
            onClick={onDeployClick}
            className="tone-tabular"
          >
            {t("发布", "Publish")} #{deployCount}
          </ToneButton>
        </div>
      </div>
    </div>
  );
}

function DarkModeTopic({ locale, embedded = false }: { locale: Locale; embedded?: boolean }) {
  const t = useLocaleCopy("system-foundations", locale);
  const { mode, themeConfig, updateThemeConfig } = useGallery();
  const isDark = mode === "dark";
  const accentId = themeConfig.accent ?? "obsidian";
  const setAccentId = React.useCallback(
    (next: string) => updateThemeConfig({ accent: next }),
    [updateThemeConfig]
  );
  const defaultReleaseTitle = t("2025 春季版本 2.4", "Spring Release 2.4");
  const [titleInput, setTitleInput] = React.useState(defaultReleaseTitle);
  const [autoDeploy, setAutoDeploy] = React.useState(true);
  const [deployCount, setDeployCount] = React.useState(4);

  React.useEffect(() => {
    setTitleInput((prev) =>
      prev === "2025 春季版本 2.4" || prev === "Spring Release 2.4" ? defaultReleaseTitle : prev
    );
  }, [defaultReleaseTitle]);

  const derived = React.useMemo(() => deriveToneOklchTheme({ accent: accentId }), [accentId]);

  const lightScope = React.useMemo(
    () => ({ ...LIGHT_SCOPE_VARS, ...derived.lightVars }) as React.CSSProperties,
    [derived]
  );

  const darkScope = React.useMemo(
    () => ({ ...DARK_SCOPE_VARS, ...derived.darkVars }) as React.CSSProperties,
    [derived]
  );

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-bg (dark)",
      value: TONE_DEFAULT_CANVAS_SCHEMA.dark.bg,
      note: t("纯净深黑画布底色", "Pure obsidian canvas ground"),
      swatch: TONE_DEFAULT_CANVAS_SCHEMA.dark.bg,
    },
    {
      token: "--tone-bg-surface (dark)",
      value: TONE_DEFAULT_CANVAS_SCHEMA.dark.surface,
      note: t("卡片底色，比画布稍亮一层", "Elevated card surface layer"),
      swatch: TONE_DEFAULT_CANVAS_SCHEMA.dark.surface,
    },
    {
      token: "--tone-bg-elevated (dark)",
      value: TONE_DEFAULT_CANVAS_SCHEMA.dark.stage,
      note: t("浮层与抽屉：层级越高，底色越亮", "Higher elevation becomes lighter"),
      swatch: TONE_DEFAULT_CANVAS_SCHEMA.dark.stage,
    },
    {
      token: "--tone-specular-top",
      value: TONE_ELEVATION_SCHEMA.dark.specularTop,
      note: t("暗色模式 1px 顶部高光", "1px top catchlight for dark depth"),
    },
    {
      token: "--tone-accent (dark)",
      value: derived.darkVars["--tone-accent"].toUpperCase(),
      note: t("暗色模式 OKLCH 亮度与 AA 对比校准", "Dark-mode OKLCH luminance & AA lift"),
      swatch: derived.darkVars["--tone-accent"],
    },
  ];

  const handleResetDemo = () => {
    setTitleInput(defaultReleaseTitle);
    setAutoDeploy(true);
    setDeployCount(4);
  };

  const controlBar = (
    <SystemControlBar>
      <ToneSegmentedControl
        ariaLabel={t("对比模式主题色", "Comparison accent preset")}
        size="sm"
        value={accentId}
        onChange={setAccentId}
        className="flex-wrap"
        options={TONE_ACCENT_PRESETS.map((preset) => {
          const swatchHex = isDark ? preset.calibrated.dark.accent : preset.calibrated.light.accent;
          return {
            value: preset.id,
            icon: (
              <span
                style={{ backgroundColor: swatchHex }}
                className="size-2.5 shrink-0 rounded-full ring-1 ring-[var(--tone-border)]"
              />
            ),
            label: t(preset.labelZh, preset.labelEn),
          };
        })}
      />
    </SystemControlBar>
  );

  const stageContent = (
    <div className="space-y-4">
      <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
        <DualPolarityPane
          polarity="light"
          locale={locale}
          scopedStyle={lightScope}
          accentId={accentId}
          accentHex={derived.lightVars["--tone-accent"].toUpperCase()}
          wcagText={`${derived.wcag.lightInk.grade} ${derived.wcag.lightInk.formatted}`}
          titleInput={titleInput}
          onTitleChange={setTitleInput}
          autoDeploy={autoDeploy}
          onAutoDeployChange={setAutoDeploy}
          deployCount={deployCount}
          onDeployClick={() => setDeployCount((n) => n + 1)}
          onResetClick={handleResetDemo}
        />

        <DualPolarityPane
          polarity="dark"
          locale={locale}
          scopedStyle={darkScope}
          accentId={accentId}
          accentHex={derived.darkVars["--tone-accent"].toUpperCase()}
          wcagText={`${derived.wcag.darkInk.grade} ${derived.wcag.darkInk.formatted}`}
          titleInput={titleInput}
          onTitleChange={setTitleInput}
          autoDeploy={autoDeploy}
          onAutoDeployChange={setAutoDeploy}
          deployCount={deployCount}
          onDeployClick={() => setDeployCount((n) => n + 1)}
          onResetClick={handleResetDemo}
        />
      </div>

      {/* Calibration Comparison Strip */}
      <div className="grid grid-cols-2 gap-3 border-t border-[var(--tone-border-subtle)] pt-4 sm:grid-cols-4">
        {[
          {
            labelZh: "画布底色",
            labelEn: "Canvas",
            pair: `${TONE_DEFAULT_CANVAS_SCHEMA.light.bg.toUpperCase()} ↔ ${TONE_DEFAULT_CANVAS_SCHEMA.dark.bg.toUpperCase()}`,
            mono: true,
          },
          {
            labelZh: "卡片底色",
            labelEn: "Surface",
            pair: `${TONE_DEFAULT_CANVAS_SCHEMA.light.surface.toUpperCase()} ↔ ${TONE_DEFAULT_CANVAS_SCHEMA.dark.surface.toUpperCase()}`,
            mono: true,
          },
          {
            labelZh: "浮起层",
            labelEn: "Elevated",
            pair: `${TONE_DEFAULT_CANVAS_SCHEMA.light.surface.toUpperCase()} ↔ ${TONE_DEFAULT_CANVAS_SCHEMA.dark.stage.toUpperCase()}`,
            mono: true,
          },
          {
            labelZh: "边缘高光",
            labelEn: "Edge Cue",
            pair: t("阴影 ↔ 1px 高光", "Shadow ↔ 1px Rim"),
            mono: false,
          },
        ].map((item) => (
          <div key={item.labelEn} className="min-w-0 space-y-0.5">
            <div className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {t(item.labelZh, item.labelEn)}
            </div>
            <div
              className={[
                "tone-tabular truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]",
                item.mono ? "font-mono" : "",
              ].join(" ")}
            >
              {item.pair}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  if (embedded) {
    return (
      <section
        id="dual-polarity"
        data-system-toc={t("深色模式", "Dark Mode")}
        className="min-w-0 scroll-mt-24 space-y-5 border-t border-[var(--tone-border-subtle)] pt-10"
      >
        <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
          {t("深色模式", "Dark Mode")}
        </h2>
        <SystemStageFrame id="dual-polarity-stage">{stageContent}</SystemStageFrame>
      </section>
    );
  }

  return (
    <div className="min-w-0 space-y-5">
      {controlBar}
      <SystemStageFrame
        id="dual-polarity"
        tocLabel={t("浅色与深色实时对照", "Live light & dark comparison")}
      >
        {stageContent}
      </SystemStageFrame>
      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 08 · Typography (字体与排印)
 * ========================================================================== */

type FontSizePreset = "13" | "14" | "15" | "16";

const FINANCIAL_SCENARIOS = [
  [
    { metricZh: "核心营收", metricEn: "Net Revenue", val: 1111.1, delta: "+11.1%" },
    { metricZh: "云端开销", metricEn: "Compute Spend", val: -8888.8, delta: "−8.4%" },
    { metricZh: "季度毛利", metricEn: "Quarter Margin", val: 12040.11, delta: "+24.0%" },
    { metricZh: "待结算金额", metricEn: "Pending Clear", val: 101.05, delta: "+0.8%" },
  ],
  [
    { metricZh: "核心营收", metricEn: "Net Revenue", val: 8888.88, delta: "+18.8%" },
    { metricZh: "云端开销", metricEn: "Compute Spend", val: -1111.11, delta: "−1.1%" },
    { metricZh: "季度毛利", metricEn: "Quarter Margin", val: 48190.0, delta: "+31.2%" },
    { metricZh: "待结算金额", metricEn: "Pending Clear", val: 889.8, delta: "+4.5%" },
  ],
] as const;

function TypographyTopic({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("system-foundations", locale);
  const [fontScale, setFontScale] = React.useState<FontSizePreset>("15");
  const [currency, setCurrency] = React.useState<"CNY" | "USD">(() =>
    isChineseLocale(locale) ? "CNY" : "USD"
  );
  const [scenarioIdx, setScenarioIdx] = React.useState(0);

  React.useEffect(() => {
    setCurrency(isChineseLocale(locale) ? "CNY" : "USD");
  }, [locale]);

  const rows = FINANCIAL_SCENARIOS[scenarioIdx];
  const basePx = Number(fontScale);
  const scaleLadder = [
    {
      token: "--tone-text-base",
      px: basePx,
      roleZh: "默认正文",
      roleEn: "Default body",
      sampleZh: "清晰舒展的正文与段落阅读体验",
      sampleEn: "Comfortable default body copy",
    },
    {
      token: "--tone-text-caption",
      px: Math.max(basePx - 1, 13),
      roleZh: "常规控件 · 卡片",
      roleEn: "Controls & cards",
      sampleZh: "按钮、表单项、侧边栏与卡片正文",
      sampleEn: "Buttons, forms, sidebar & cards",
    },
    {
      token: "--tone-text-sm",
      px: Math.max(basePx - 2, 12),
      roleZh: "次级 · 表格",
      roleEn: "Secondary & tables",
      sampleZh: "表格单元格、时间戳与代码读数",
      sampleEn: "Table cells, timestamps & readouts",
    },
    {
      token: "--tone-text-xs",
      px: Math.max(basePx - 3, 12),
      roleZh: "最小字号（仅徽章 / kbd / 刻度）",
      roleEn: "Floor (badges, kbd, ticks only)",
      sampleZh: "状态徽章 · 快捷键 ⌘K · 图表刻度",
      sampleEn: "Badges, ⌘K keycaps, chart axis ticks",
      badge: t("12px 最小字号", "12px Floor"),
      badgeTone: "warning" as const,
    },
  ];

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-ui-font-size",
      value: `${fontScale}px (default 15px)`,
      note: t("默认正文基准字号", "Default UI body size"),
    },
    {
      token: "--tone-text-caption",
      value: `${Math.max(basePx - 1, 13)}px (floor 13px)`,
      note: t("常规控件、表单与卡片文字", "Standard controls, forms & cards"),
    },
    {
      token: "--tone-text-sm",
      value: `${Math.max(basePx - 2, 12)}px (floor 12px)`,
      note: t("表格、次级标签与代码读数", "Tables, secondary metadata & code"),
    },
    {
      token: "--tone-text-xs",
      value: `${Math.max(basePx - 3, 12)}px (floor 12px)`,
      note: t("最小字号，仅限徽章、kbd 与刻度", "Hard floor: badges, kbd & ticks"),
    },
    {
      token: "--tone-font-display",
      value: "Instrument Sans + MiSans VF",
      note: t("展示标题与大号 KPI 字族", "Architectural display & KPI face"),
    },
    {
      token: "--tone-font-sans",
      value: "Inter v4.1 (opsz) + MiSans VF / 鸿蒙 / OPPO",
      note: t(
        "光学字号正文、4 套可切换大厂可变中文字库（100% 舒展比例）与清晰抗锯齿",
        "Optical UI sans, 4 switchable flagship CJK presets (100% scale) & crisp antialiasing"
      ),
    },
    {
      token: "--tone-font-mono",
      value: "IBM Plex Mono (zero / ss03)",
      note: t(
        "仅用于代码、色值、版本号与按键；常规数字一律 font-sans tone-tabular",
        "Strictly code, hex, versions & kbd; ordinary numbers use font-sans tone-tabular"
      ),
    },
    {
      token: "--tone-tracking-heading",
      value: "en -0.015em / zh 0em",
      note: t(
        "语言感知标题字距：英文光学收紧、中文 0em 舒展不挤字",
        "Language-aware heading tracking: tight Latin optics, neutral 0em for CJK"
      ),
    },
    {
      token: ".tone-tabular",
      value: "tabular-nums lining-nums",
      note: t("表格、KPI 与时间等宽数字", "Tabular numerals for metrics & tables"),
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="tone-no-scrollbar -mx-3 -my-3 max-w-[calc(100%+1.5rem)] overflow-x-auto px-3 py-3">
          <ToneSegmentedControl
            ariaLabel={t("基准字号缩放", "Base UI font scale")}
            size="sm"
            value={fontScale}
            onChange={setFontScale}
            options={[
              { value: "13", label: "13px" },
              { value: "14", label: "14px" },
              { value: "15", label: t("15px 默认", "15px Default") },
              { value: "16", label: "16px" },
            ]}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <ToneSegmentedControl
            ariaLabel={t("金额币种", "Currency format")}
            size="sm"
            value={currency}
            onChange={setCurrency}
            options={[
              { value: "CNY", label: "¥ CNY" },
              { value: "USD", label: "$ USD" },
            ]}
          />
          <ToneButton
            variant="secondary"
            size="xs"
            onClick={() => setScenarioIdx((n) => (n + 1) % FINANCIAL_SCENARIOS.length)}
            className="tone-touch-target"
          >
            <RefreshCw className="size-3" />
            <span>{t("换一组数字", "New numbers")}</span>
          </ToneButton>
        </div>
      </SystemControlBar>

      <SystemStageFrame
        id="type-specimen"
        label={t("字号阶梯、等宽与字重", "Type floor, tabular & weights")}
      >
        <div data-tone-font-size={fontScale} className="space-y-4">
          {/* Built-in 4-Role SIL OFL 1.1 Typeface Architecture */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              {
                roleZh: "展示标题",
                roleEn: "Display",
                family: "Instrument Sans",
                token: "--tone-font-display",
                sampleZh: "简约不简单 · 39 ms",
                sampleEn: "Simple, not simplistic.",
                style: {
                  fontFamily: "var(--tone-font-display)",
                  fontWeight: 600,
                  fontSize: "calc(20px * var(--tone-font-scale, 1))",
                  letterSpacing: isChineseLocale(locale) ? "-0.004em" : "-0.024em",
                } as React.CSSProperties,
              },
              {
                roleZh: "拉丁正文 · opsz",
                roleEn: "UI Sans · opsz",
                family: "Inter Variable v4.1",
                token: "--tone-font-sans",
                sampleZh: "Optical Size 14–32 · Aa 0469",
                sampleEn: "Optical Size 14–32 · Aa 0469",
                style: {
                  fontFamily: "var(--tone-font-sans)",
                  fontWeight: 400,
                  fontSize: "calc(17px * var(--tone-font-scale, 1))",
                } as React.CSSProperties,
              },
              {
                roleZh: "精选可变中文（可切换）",
                roleEn: "Curated Variable CJK",
                family: "MiSans VF / HarmonyOS / OPPO",
                token: "size-adjust: 100%",
                sampleZh: "克制清晰、挺拔耐读",
                sampleEn: "简体中文 · 4 套大厂预设",
                style: {
                  fontFamily: "var(--tone-font-sans)",
                  fontWeight: 500,
                  fontSize: "calc(17px * var(--tone-font-scale, 1))",
                } as React.CSSProperties,
              },
              {
                roleZh: "等宽代码 · 斜杠零",
                roleEn: "Code · Slashed Zero",
                family: "IBM Plex Mono",
                token: "--tone-font-mono",
                sampleZh: "0123456789 · fn()",
                sampleEn: "0123456789 · fn()",
                style: {
                  fontFamily: "var(--tone-font-mono)",
                  fontWeight: 400,
                  fontSize: "calc(16px * var(--tone-font-scale, 1))",
                } as React.CSSProperties,
              },
            ].map((card) => (
              <div
                key={card.family}
                className="flex min-w-0 flex-col justify-between gap-2.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] px-4 py-3.5 shadow-[var(--tone-shadow-xs)]"
              >
                <div className="flex items-center justify-between gap-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  <span className="shrink-0">{t(card.roleZh, card.roleEn)}</span>
                  <span className="truncate font-mono text-[length:calc(12px*var(--tone-font-scale,1))]">
                    {card.token}
                  </span>
                </div>
                <div style={card.style} className="truncate text-[var(--tone-ink)]">
                  {t(card.sampleZh, card.sampleEn)}
                </div>
                <div className="truncate text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]">
                  {card.family}
                </div>
              </div>
            ))}
          </div>

          {/* Type Scale Floor Ladder (15px Body / 14px Controls / 13px Tables / 12px Hard Floor) */}
          <div className="overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-2.5">
              <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("字号阶梯与最小字号", "Type scale & floor")}
              </span>
            </div>
            <div className="divide-y divide-[var(--tone-border-subtle)]">
              {scaleLadder.map((step) => (
                <div
                  key={step.token}
                  className="grid grid-cols-1 items-center gap-2 px-4 py-3 sm:grid-cols-12"
                >
                  <div className="flex items-center gap-2 sm:col-span-5">
                    <span className="tone-tabular w-11 shrink-0 text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                      {step.px}px
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                        {t(step.roleZh, step.roleEn)}
                      </span>
                      <code className="block truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {step.token}
                      </code>
                    </span>
                  </div>
                  <div className="flex min-w-0 items-center justify-between gap-2 sm:col-span-7">
                    <span
                      style={{ fontSize: `var(${step.token})` }}
                      className="truncate text-[var(--tone-ink-secondary)]"
                    >
                      {t(step.sampleZh, step.sampleEn)}
                    </span>
                    {step.badge ? (
                      <ToneBadge tone={step.badgeTone} className="shrink-0">
                        {step.badge}
                      </ToneBadge>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Left: ToneProse Editorial Card + CLI Code Line + Shortcuts */}
            <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-6">
              <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] sm:p-5">
                <ToneProse size="sm" lang={locale}>
                  <h3>{t("中英混排", "Latin and CJK")}</h3>
                  <p>
                    {t(
                      "正文基准为 {fontScale}px，英文采用 Inter v4.1（含光学字号与 1.62 行高），展示标题采用 Instrument Sans；中文默认内置小米 MiSans VF 可变字库，可在顶部外观调色台切换华为 HarmonyOS Sans、OPPO Sans 4.0 或系统原生字体。统一遵循 400 / 500 / 600 三档字重、1.72 中文行高与全局抗锯齿，纯 HTML 或离线项目亦可直接获取",
                      "Body copy sits at {fontScale}px. Latin pairs Instrument Sans for display headings with Inter v4.1 (optical sizing 14–32, 1.62 leading) for UI copy, while CJK defaults to self-hosted Xiaomi MiSans VF at 100% natural scale — switchable live in Theme Studio to HarmonyOS Sans, OPPO Sans 4.0, or system native fonts, with",
                      { fontScale }
                    )}{" "}
                    <a
                      href="https://github.com/realchendahuang/tonenote/releases/tag/fonts-v1"
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-[var(--tone-border-strong)] underline-offset-4 hover:text-[var(--tone-ink)]"
                    >
                      {t("GitHub Releases 离线字体包", "GitHub Releases offline bundles")}
                    </a>
                    {t(
                      "，确保跨 macOS、Windows 与 Linux 观感一致。",
                      " for static HTML and non-npm projects."
                    )}
                  </p>
                </ToneProse>
              </div>

              {/* CLI Mono Line & Kbd Strip */}
              <div className="space-y-2.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
                <div className="flex items-center justify-between gap-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  <span className="font-mono">--tone-font-mono</span>
                  <span className="font-mono">0123456789</span>
                </div>
                <div className="tone-no-scrollbar overflow-x-auto rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3 py-2">
                  <code
                    style={{ fontSize: "var(--tone-text-sm)", fontFamily: "var(--tone-font-mono)" }}
                    className="whitespace-nowrap text-[var(--tone-ink)]"
                  >
                    npx shadcn add @tone/button
                  </code>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                  <span>{t("快捷键", "Shortcuts")}</span>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1">
                      <ToneKbd>⌘</ToneKbd>
                      <ToneKbd>K</ToneKbd>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <ToneKbd>⇧</ToneKbd>
                      <ToneKbd>⌘</ToneKbd>
                      <ToneKbd>P</ToneKbd>
                    </span>
                    <ToneKbd>Esc</ToneKbd>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Financial Metrics Table (tabular-nums) + 400/500/600 Weight Ladder */}
            <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-6">
              {/* Financial Metrics Table */}
              <div className="overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-2.5">
                  <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                    {t("等宽金额对齐", "Tabular number alignment")}
                  </span>
                  <span className="font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    tabular-nums · U+2212
                  </span>
                </div>

                <div className="divide-y divide-[var(--tone-border-subtle)]">
                  {rows.map((row) => (
                    <div
                      key={row.metricEn}
                      style={{ fontSize: "var(--tone-text-sm)" }}
                      className="flex items-center justify-between gap-3 px-4 py-2.5"
                    >
                      <span className="truncate font-medium text-[var(--tone-ink-secondary)]">
                        {t(row.metricZh, row.metricEn)}
                      </span>
                      <div className="flex shrink-0 items-center gap-3">
                        <span className="tone-tabular border-r border-dashed border-[var(--tone-border-strong)] pr-2.5 text-right font-medium text-[var(--tone-ink)]">
                          {formatToneNumber(row.val, {
                            locale,
                            currency,
                          })}
                        </span>
                        <span
                          className={[
                            "tone-tabular min-w-[4.25rem] text-right text-[length:var(--tone-text-sm)] font-medium",
                            row.val < 0
                              ? "text-[var(--tone-danger-ink)]"
                              : "text-[var(--tone-success-ink)]",
                          ].join(" ")}
                        >
                          {row.delta}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 400 / 500 / 600 Weight Ladder */}
              <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
                {[
                  {
                    weight: 400,
                    name: "400 · Regular",
                    roleZh: "正文段落 · 说明文本",
                    roleEn: "Body copy · Descriptions",
                    sampleZh: "简洁克制的中英文混排正文 0123",
                    sampleEn: "Clean neutral body copy 0123",
                    sizeVar: "--tone-text-base",
                  },
                  {
                    weight: 500,
                    name: "500 · Medium",
                    roleZh: "按钮 · 导航 · 表单标签",
                    roleEn: "Buttons · Nav · Labels",
                    sampleZh: "保存这次发布的更改",
                    sampleEn: "Save the release changes",
                    sizeVar: "--tone-text-caption",
                  },
                  {
                    weight: 600,
                    name: "600 · Semibold",
                    roleZh: "页面标题 · 卡片标题",
                    roleEn: "Headings · Card titles",
                    sampleZh: "视觉基础与排版",
                    sampleEn: "Visual foundations & type",
                    sizeVar: "--tone-text-xl",
                  },
                ].map((w) => (
                  <div key={w.weight} className="space-y-1 px-4 py-3">
                    <div className="flex items-center justify-between gap-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      <span className="tone-tabular font-medium">{w.name}</span>
                      <span>{t(w.roleZh, w.roleEn)}</span>
                    </div>
                    <div
                      style={{
                        fontFamily:
                          w.weight === 600 ? "var(--tone-font-display)" : "var(--tone-font-sans)",
                        fontWeight: w.weight,
                        fontSize: `var(${w.sizeVar})`,
                        letterSpacing:
                          w.weight === 600
                            ? "var(--tone-tracking-heading)"
                            : "var(--tone-tracking-body)",
                      }}
                      className="truncate text-[var(--tone-ink)]"
                    >
                      {t(w.sampleZh, w.sampleEn)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 09 · Layout & Spacing (布局与间距)
 * ========================================================================== */

type BreakpointKey = "xs" | "sm" | "md" | "lg" | "xl";

const BREAKPOINT_META: Record<
  BreakpointKey,
  {
    widthLabel: string;
    cols: number;
    cardCols: 1 | 2 | 3;
    gutter: number;
    margin: number;
    sceneZh: string;
    sceneEn: string;
  }
> = {
  xs: {
    widthLabel: "< 640px",
    cols: 4,
    cardCols: 1,
    gutter: 12,
    margin: 16,
    sceneZh: "手机竖屏",
    sceneEn: "Mobile",
  },
  sm: {
    widthLabel: "≥ 640px",
    cols: 8,
    cardCols: 2,
    gutter: 16,
    margin: 20,
    sceneZh: "大屏手机",
    sceneEn: "Large Mobile",
  },
  md: {
    widthLabel: "≥ 768px",
    cols: 8,
    cardCols: 2,
    gutter: 20,
    margin: 24,
    sceneZh: "平板双栏",
    sceneEn: "Tablet",
  },
  lg: {
    widthLabel: "≥ 1024px",
    cols: 12,
    cardCols: 3,
    gutter: 24,
    margin: 32,
    sceneZh: "笔记本",
    sceneEn: "Laptop",
  },
  xl: {
    widthLabel: "≥ 1280px",
    cols: 12,
    cardCols: 3,
    gutter: 24,
    margin: 40,
    sceneZh: "桌面宽屏",
    sceneEn: "Desktop",
  },
};

const SPACING_RULER = [
  { name: "1", token: "--tone-space-1", px: 4 },
  { name: "1.5", token: "--tone-space-1-5", px: 6 },
  { name: "2", token: "--tone-space-2", px: 8 },
  { name: "3", token: "--tone-space-3", px: 12 },
  { name: "4", token: "--tone-space-4", px: 16 },
  { name: "5", token: "--tone-space-5", px: 20 },
  { name: "6", token: "--tone-space-6", px: 24 },
  { name: "8", token: "--tone-space-8", px: 32 },
  { name: "12", token: "--tone-space-12", px: 48 },
  { name: "16", token: "--tone-space-16", px: 64 },
] as const;

function SpacingGuideBadge({ px, label }: { px: number; label?: string }) {
  return (
    <span className="tone-tabular inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)] px-1.5 py-0.5 text-[length:calc(12px*var(--tone-font-scale,1))] font-medium text-[var(--tone-accent-ink)]">
      <span>{px}px</span>
      {label ? <span className="text-[var(--tone-ink-muted)]">{label}</span> : null}
    </span>
  );
}

function LayoutTopic({ locale, children }: { locale: Locale; children?: React.ReactNode }) {
  const t = useLocaleCopy("system-foundations", locale);
  const { copiedKey, copy } = useCopyToken();
  const [bp, setBp] = React.useState<BreakpointKey>("lg");
  const [showGuides, setShowGuides] = React.useState(true);
  const [domainValue, setDomainValue] = React.useState("tonenote.chendahuang.com");
  const [domainSaved, setDomainSaved] = React.useState(false);
  const meta = BREAKPOINT_META[bp];

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-gap-inline",
      value: "6px",
      note: t("图标与文字、紧凑徽章间距", "Icon-label & compact chip gap"),
    },
    {
      token: "--tone-gap-field",
      value: "12px (8 / 12 / 16)",
      note: t("表单字段与控件组间距（默认档）", "Form field & control rhythm (default tier)"),
    },
    {
      token: "--tone-card-p",
      value: "20px (14 / 20 / 24)",
      note: t("标准卡片内边距（默认档）", "Standard card internal padding (default tier)"),
    },
    {
      token: "--tone-gap-section",
      value: "24px",
      note: t("页面主要区块纵向间隔", "Major vertical section separation"),
    },
    {
      token: "--tone-measure-prose",
      value: "65ch",
      note: t("长文最佳行宽（中文约 34 字/行）", "Optimal reading line length"),
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="tone-no-scrollbar -mx-3 -my-3 max-w-[calc(100%+1.5rem)] overflow-x-auto px-3 py-3">
          <ToneSegmentedControl
            ariaLabel={t("切换响应式断点", "Switch responsive breakpoint")}
            size="sm"
            value={bp}
            onChange={setBp}
            options={[
              { value: "xs", label: "xs · 4" },
              { value: "sm", label: "sm · 8" },
              { value: "md", label: "md · 8" },
              { value: "lg", label: "lg · 12" },
              { value: "xl", label: "xl · 12" },
            ]}
          />
        </div>
        <ToneSwitch
          checked={showGuides}
          onCheckedChange={setShowGuides}
          label={t("显示间距标尺", "Show spacing guides")}
        />
      </SystemControlBar>

      <SystemStageFrame
        id="layout-blueprint"
        tocLabel={t("断点栅格与间距刻度", "Breakpoints & spacing scale")}
      >
        <div className="space-y-5">
          {/* Interactive Page Wireframe Skeleton with Blueprint Columns & Live Spacing Guides */}
          <div className="relative overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg)] p-4 shadow-[var(--tone-shadow-xs)] sm:p-5">
            {/* Translucent Column Grid Overlay */}
            {showGuides ? (
              <div
                aria-hidden="true"
                style={{
                  gridTemplateColumns: `repeat(${meta.cols}, minmax(0, 1fr))`,
                  gap: `${Math.min(meta.gutter, 16)}px`,
                }}
                className="pointer-events-none absolute inset-4 grid sm:inset-5"
              >
                {Array.from({ length: meta.cols }).map((_, idx) => (
                  <div
                    key={idx}
                    className="h-full rounded-[var(--tone-radius-sm)] bg-[var(--tone-accent)]/[0.06] ring-1 ring-[var(--tone-accent)]/12"
                  />
                ))}
              </div>
            ) : null}

            <div className="relative z-10 flex flex-col">
              {/* 1. Page Header Skeleton */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] px-4 py-3 shadow-[var(--tone-shadow-xs)]">
                <div className="flex items-center gap-2">
                  <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                    {t(meta.sceneZh, meta.sceneEn)}
                  </span>
                  <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {meta.widthLabel}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {showGuides ? <SpacingGuideBadge px={6} label={t("行内", "inline")} /> : null}
                </div>
              </div>

              {/* Section Gap Ruler (24px) */}
              <div
                className={[
                  "flex items-center justify-center transition-[height,margin,background-color,border-color]",
                  showGuides
                    ? "my-1.5 h-7 rounded-[var(--tone-radius-sm)] border border-dashed border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)]/60"
                    : "h-6",
                ].join(" ")}
              >
                {showGuides ? <SpacingGuideBadge px={24} label={t("区块", "section")} /> : null}
              </div>

              {/* 2. Responsive Grid Cards */}
              <div
                style={{
                  gap: `${meta.gutter}px`,
                }}
                className={[
                  "grid min-w-0",
                  meta.cardCols === 1
                    ? "grid-cols-1"
                    : meta.cardCols === 2
                      ? "grid-cols-1 sm:grid-cols-2"
                      : "grid-cols-1 sm:grid-cols-3",
                ].join(" ")}
              >
                {[
                  {
                    id: "01",
                    titleZh: "卡片内边距",
                    titleEn: "Card Padding",
                    metric: "20px",
                    guidePx: 20,
                  },
                  {
                    id: "02",
                    titleZh: "栅格栏距",
                    titleEn: "Grid Gutter",
                    metric: `${meta.gutter}px`,
                    guidePx: meta.gutter,
                  },
                  {
                    id: "03",
                    titleZh: "页边距",
                    titleEn: "Page Margin",
                    metric: `${meta.margin}px`,
                    guidePx: meta.margin,
                  },
                ].map((card) => (
                  <div
                    key={card.id}
                    className="relative rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                        {t(card.titleZh, card.titleEn)}
                      </span>
                      {showGuides ? <SpacingGuideBadge px={card.guidePx} /> : null}
                    </div>
                    <div className="tone-tabular mt-2 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      {card.metric}
                    </div>
                  </div>
                ))}
              </div>

              {/* Gutter / Field Gap Ruler (16px) */}
              <div
                className={[
                  "flex items-center justify-center transition-[height,margin,background-color,border-color]",
                  showGuides
                    ? "my-1.5 h-7 rounded-[var(--tone-radius-sm)] border border-dashed border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)]/50"
                    : "h-4",
                ].join(" ")}
              >
                {showGuides ? <SpacingGuideBadge px={16} label={t("栏距", "gutter")} /> : null}
              </div>

              {/* 3. Form Field Group + 65ch Prose Block */}
              <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="space-y-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                      {t("表单字段", "Form fields")}
                    </span>
                    {showGuides ? <SpacingGuideBadge px={12} label={t("字段", "field")} /> : null}
                  </div>
                  <div className="space-y-3">
                    <ToneInput
                      locale={locale}
                      size="sm"
                      value={domainValue}
                      onChange={(e) => {
                        setDomainValue(e.target.value);
                        setDomainSaved(false);
                      }}
                      aria-label={t("域名示例", "Domain sample")}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div>{showGuides ? <SpacingGuideBadge px={6} /> : null}</div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <ToneButton
                          variant="secondary"
                          size="xs"
                          onClick={() => {
                            setDomainValue("tonenote.chendahuang.com");
                            setDomainSaved(false);
                          }}
                        >
                          {t("重置", "Reset")}
                        </ToneButton>
                        <ToneButton
                          variant="primary"
                          size="xs"
                          onClick={() => setDomainSaved(true)}
                          className="min-w-[68px]"
                        >
                          {domainSaved ? t("已保存", "Saved") : t("保存", "Save")}
                        </ToneButton>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 65ch Prose Measure Block */}
                <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-7">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                      {t("正文行宽", "Reading measure")}
                    </span>
                    <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-accent-ink)]">
                      max-width: 65ch
                    </span>
                  </div>
                  <p
                    className={[
                      "max-w-[65ch] text-[length:calc(14.5px*var(--tone-font-scale,1))] leading-[1.7] text-[var(--tone-ink-secondary)]",
                      showGuides ? "border-r-2 border-dashed border-[var(--tone-accent)] pr-3" : "",
                    ].join(" ")}
                  >
                    {t(
                      "控制每行阅读长度在 65ch 以内（中文约 32–36 个汉字）。",
                      "Running prose is capped at 65ch."
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4px Spacing Scale Ruler */}
          <div className="border-t border-[var(--tone-border-subtle)] pt-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("间距刻度", "Spacing scale")}
              </span>
              <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                --tone-space-1 .. 16
              </span>
            </div>
            <div className="grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
              {SPACING_RULER.map((sp) => {
                const copied = copiedKey === sp.token;
                return (
                  <button
                    key={sp.token}
                    type="button"
                    onClick={() => copy(sp.token, `var(${sp.token})`)}
                    className="tone-focus flex min-h-[44px] w-full cursor-pointer items-center gap-3 rounded-[var(--tone-radius-sm)] px-1.5 py-1.5 text-left transition-colors hover:bg-[var(--tone-bg-hover)] sm:min-h-[36px]"
                  >
                    <span className="tone-tabular w-12 shrink-0 text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {copied ? "✓" : `${sp.px}px`}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div
                        style={{ width: `${Math.max(6, Math.min(100, (sp.px / 64) * 100))}%` }}
                        className="h-2 rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)]/80"
                      />
                    </div>
                    <code className="shrink-0 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                      space-{sp.name}
                    </code>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </SystemStageFrame>

      {children ? <div className="min-w-0 space-y-5 pt-5">{children}</div> : null}

      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * 10 · Density (信息密度)
 * ========================================================================== */

type DensityMode = "compact" | "default" | "spacious";

const DENSITY_SPECS: Record<
  DensityMode,
  {
    controlH: string;
    rowPy: string;
    cardP: string;
    gapField: string;
  }
> = {
  compact: {
    controlH: "30px",
    rowPy: "6px",
    cardP: "14px",
    gapField: "8px",
  },
  default: {
    controlH: "36px",
    rowPy: "10px",
    cardP: "20px",
    gapField: "12px",
  },
  spacious: {
    controlH: "44px",
    rowPy: "14px",
    cardP: "24px",
    gapField: "16px",
  },
};

const DENSITY_ROWS = [
  {
    id: "TN-201",
    zh: "首页改版评审",
    en: "Homepage redesign review",
    tone: "success" as const,
    tagZh: "已完成",
    tagEn: "Done",
    ms: "09:24",
  },
  {
    id: "TN-202",
    zh: "移动端导航调整",
    en: "Mobile navigation update",
    tone: "info" as const,
    tagZh: "进行中",
    tagEn: "In progress",
    ms: "11:05",
  },
  {
    id: "TN-203",
    zh: "定价页文案校对",
    en: "Pricing copy review",
    tone: "warning" as const,
    tagZh: "待确认",
    tagEn: "Needs review",
    ms: "14:32",
  },
  {
    id: "TN-204",
    zh: "空状态插画补充",
    en: "Empty state illustrations",
    tone: "ai" as const,
    tagZh: "AI 起草",
    tagEn: "AI draft",
    ms: "16:48",
  },
] as const;

function DensityTopic({ locale, embedded = false }: { locale: Locale; embedded?: boolean }) {
  const t = useLocaleCopy("system-foundations", locale);
  const { copiedKey, copy } = useCopyToken();
  const [density, setDensity] = React.useState<DensityMode>("default");
  const [filterText, setFilterText] = React.useState("");
  const [rows, setRows] = React.useState<
    Array<{
      id: string;
      zh: string;
      en: string;
      tone: "success" | "info" | "warning" | "ai";
      tagZh: string;
      tagEn: string;
      ms: string;
    }>
  >(() => [...DENSITY_ROWS]);
  const [selectedId, setSelectedId] = React.useState<string>("TN-201");
  const [emailNotify, setEmailNotify] = React.useState(true);
  const [webhookUrl, setWebhookUrl] = React.useState("https://api.tonenote.dev/hooks");
  const [densitySaved, setDensitySaved] = React.useState(false);

  const spec = DENSITY_SPECS[density];

  const handleAddRow = () => {
    const nextNum = 201 + rows.length;
    const nextId = `TN-${nextNum}`;
    setRows((prev) => [
      {
        id: nextId,
        zh: "新建设计评审",
        en: "New design review",
        tone: "info",
        tagZh: "进行中",
        tagEn: "In progress",
        ms: "17:10",
      },
      ...prev,
    ]);
    setSelectedId(nextId);
  };

  const visibleRows = rows.filter((r) => {
    if (!filterText.trim()) return true;
    const q = filterText.trim().toLowerCase();
    return (
      r.id.toLowerCase().includes(q) ||
      r.zh.toLowerCase().includes(q) ||
      r.en.toLowerCase().includes(q)
    );
  });

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-control-h",
      value: `${spec.controlH} (30 / 36 / 44)`,
      note: t("按钮、输入框、下拉统一高度", "Unified button, input & select height"),
    },
    {
      token: "--tone-row-py",
      value: `${spec.rowPy} (6 / 10 / 14)`,
      note: t("表格与列表项上下内边距", "Table & list row vertical padding"),
    },
    {
      token: "--tone-card-p",
      value: `${spec.cardP} (14 / 20 / 24)`,
      note: t("卡片与面板内边距", "Card & panel container padding"),
    },
    {
      token: "--tone-gap-field",
      value: `${spec.gapField} (8 / 12 / 16)`,
      note: t("表单与工具栏字段间距", "Form field & toolbar spacing"),
    },
  ];

  const controlBar = (
    <SystemControlBar>
      <div className="tone-no-scrollbar -mx-3 -my-3 max-w-[calc(100%+1.5rem)] overflow-x-auto px-3 py-3">
        <ToneSegmentedControl
          ariaLabel={t("切换信息密度档位", "Switch density tier")}
          size="sm"
          value={density}
          onChange={setDensity}
          options={[
            { value: "compact", label: t("紧凑 · 30px", "Compact · 30px") },
            { value: "default", label: t("默认 · 36px", "Default · 36px") },
            { value: "spacious", label: t("宽松 · 44px", "Spacious · 44px") },
          ]}
        />
      </div>
    </SystemControlBar>
  );

  const stageContent = (
    <div className="space-y-4">
      {/* Live Readout Strip */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {[
          { k: "--tone-control-h", v: spec.controlH },
          { k: "--tone-row-py", v: spec.rowPy },
          { k: "--tone-card-p", v: spec.cardP },
          { k: "--tone-gap-field", v: spec.gapField },
        ].map((item) => (
          <button
            key={item.k}
            type="button"
            onClick={() => copy(item.k, `var(${item.k})`)}
            className="tone-focus min-h-[44px] cursor-pointer rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-3 py-2 text-left shadow-[var(--tone-shadow-xs)] transition-colors hover:bg-[var(--tone-bg-hover)]"
          >
            <div className="truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {copiedKey === item.k ? t("已复制", "Copied") : item.k}
            </div>
            <div className="tone-tabular text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {item.v}
            </div>
          </button>
        ))}
      </div>

      {/* Live Composed Workspace inside [data-tone-density] */}
      <div
        data-tone-density={density}
        style={{ padding: "var(--tone-card-p)", gap: "var(--tone-gap-field)" }}
        className="flex flex-col rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-stage)] transition-[padding,gap] duration-[var(--tone-dur-control)]"
      >
        {/* 1. Filter Toolbar */}
        <div
          style={{ gap: "var(--tone-gap-field)" }}
          className="flex flex-wrap items-center transition-[gap] duration-[var(--tone-dur-control)]"
        >
          <ToneInput
            locale={locale}
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            leadingIcon={<Search className="size-3.5" />}
            placeholder={t("搜索任务...", "Search tasks...")}
            clearable
            onClear={() => setFilterText("")}
            wrapperClassName="min-w-[160px] flex-1"
          />
          <ToneButton variant="secondary" onClick={handleAddRow}>
            <Plus className="size-3.5" />
            <span>{t("新建", "New")}</span>
          </ToneButton>
        </div>

        {/* 2. Data List + 3. Settings Form */}
        <div
          style={{ gap: "var(--tone-gap-field)" }}
          className="grid min-w-0 grid-cols-1 lg:grid-cols-12"
        >
          {/* Data List */}
          <div className="min-w-0 overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] lg:col-span-7">
            <div className="divide-y divide-[var(--tone-border-subtle)]">
              {visibleRows.length === 0 ? (
                <div className="flex flex-col items-center gap-2.5 px-4 py-8 text-center">
                  <span className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {t("无匹配记录", "No matching entries")}
                  </span>
                  <ToneButton size="xs" variant="secondary" onClick={() => setFilterText("")}>
                    {t("清除筛选", "Clear filter")}
                  </ToneButton>
                </div>
              ) : (
                visibleRows.map((row) => {
                  const active = selectedId === row.id;
                  return (
                    <button
                      key={row.id}
                      type="button"
                      onClick={() => setSelectedId(row.id)}
                      style={{
                        paddingTop: "var(--tone-row-py)",
                        paddingBottom: "var(--tone-row-py)",
                      }}
                      className={[
                        "tone-focus flex w-full min-w-0 cursor-pointer items-center justify-between gap-2.5 px-3.5 text-left text-[length:calc(14px*var(--tone-font-scale,1))] transition-[padding,background-color] duration-[var(--tone-dur-control)]",
                        active ? "bg-[var(--tone-bg-selected)]" : "hover:bg-[var(--tone-bg-hover)]",
                      ].join(" ")}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="tone-tabular shrink-0 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          {row.id}
                        </span>
                        <span className="truncate font-medium text-[var(--tone-ink)]">
                          {t(row.zh, row.en)}
                        </span>
                      </span>
                      <span className="flex shrink-0 items-center gap-2">
                        <ToneBadge tone={row.tone}>{t(row.tagZh, row.tagEn)}</ToneBadge>
                        <span className="tone-tabular hidden text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)] sm:inline">
                          {row.ms}
                        </span>
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Settings Form + Action Buttons */}
          <div
            style={{ padding: "var(--tone-card-p)", gap: "var(--tone-gap-field)" }}
            className="flex min-w-0 flex-col justify-between rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] transition-[padding,gap] duration-[var(--tone-dur-control)] lg:col-span-5"
          >
            <div
              style={{ gap: "var(--tone-gap-field)" }}
              className="flex flex-col transition-[gap] duration-[var(--tone-dur-control)]"
            >
              <div className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("通知设置", "Notifications")}
              </div>
              <ToneInput
                locale={locale}
                value={webhookUrl}
                onChange={(e) => setWebhookUrl(e.target.value)}
                aria-label={t("通知地址", "Notification URL")}
              />
              <ToneSwitch
                checked={emailNotify}
                onCheckedChange={setEmailNotify}
                label={t("发布失败时邮件提醒我", "Email me when a release fails")}
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[var(--tone-border-subtle)] pt-3">
              <ToneButton
                variant="secondary"
                onClick={() => {
                  setRows([...DENSITY_ROWS]);
                  setSelectedId("TN-201");
                  setWebhookUrl("https://api.tonenote.dev/hooks");
                  setEmailNotify(true);
                  setDensitySaved(false);
                }}
              >
                {t("重置", "Reset")}
              </ToneButton>
              <ToneButton
                variant="primary"
                onClick={() => setDensitySaved(true)}
                className="min-w-[88px]"
              >
                {densitySaved ? t("已保存", "Saved") : t("保存变更", "Save Changes")}
              </ToneButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <section
        id="density-workspace"
        data-system-toc={t("信息密度", "Density")}
        className="min-w-0 scroll-mt-24 space-y-5 border-t border-[var(--tone-border-subtle)] pt-10"
      >
        <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
          {t("信息密度", "Density")}
        </h2>
        {controlBar}
        <SystemStageFrame id="density-workspace-stage">{stageContent}</SystemStageFrame>
        <SystemSpecFooter
          id="reference-tokens-density"
          tokensTitle={t("信息密度变量", "Density Tokens")}
          tokens={tokens}
        />
      </section>
    );
  }

  return (
    <div className="min-w-0 space-y-5">
      {controlBar}
      <SystemStageFrame
        id="density-workspace"
        tocLabel={t("信息密度实时预览", "Live density workspace")}
      >
        {stageContent}
      </SystemStageFrame>
      <SystemSpecFooter tokensTitle={t("参考变量", "Reference Tokens")} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * Exported Group Router
 * ========================================================================== */

export function FoundationsCoreGroupTopic({
  slug,
  locale,
  embedded: _embedded,
}: {
  slug: string;
  locale: Locale;
  embedded?: boolean;
}): React.ReactElement | null {
  switch (slug) {
    case "tokens":
      return <TokensTopic locale={locale} />;
    case "color":
      return (
        <ColorTopic locale={locale}>
          <DarkModeTopic locale={locale} embedded />
        </ColorTopic>
      );
    case "typography":
      return <TypographyTopic locale={locale} />;
    case "layout":
      return (
        <LayoutTopic locale={locale}>
          <DensityTopic locale={locale} embedded />
        </LayoutTopic>
      );
    default:
      return null;
  }
}
