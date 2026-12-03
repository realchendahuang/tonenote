import {
  AlertCircle,
  AlertTriangle,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Copy,
  FileCode2,
  FileQuestion,
  Filter,
  GitCompareArrows,
  GripHorizontal,
  GripVertical,
  Inbox,
  Keyboard,
  Layers,
  Loader2,
  Minus,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  Square,
  Terminal,
  Trash2,
  WifiOff,
  X,
} from "lucide-react";
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useTransform } from "motion/react";
import * as React from "react";
import {
  TONE_EASE_OUT,
  TONE_SPRING_GENTLE,
  TONE_SPRING_SNAPPY,
  TONE_SPRING_TACTILE,
  ToneBadge,
  ToneButton,
  ToneCopyButton,
  ToneDialog,
  ToneGlass,
  ToneHoverCard,
  ToneInput,
  ToneKbd,
  TonePopover,
  ToneSegmentedControl,
  ToneSheet,
  ToneSwitch,
  useToneGlassGlint,
  useToneIsMobile,
  useReducedMotion,
} from "./primitives";

/* ==========================================================================
 * Tone UI v10.0 Extensions Suite (extensions.tsx)
 * - Section 1: 5-Knob Brand Theme System (with Apple Liquid Glass Surface)
 * - Section 2: 6 High-Frequency Production Primitives
 * - Section 3: 4 Pure-Neutral Data Visualization Components
 * - Section 4: 6 AI-Native / Agent Components
 * - Section 5: 7 Mobile, Desktop & Liquid Glass Shell Components
 * ========================================================================== */

const CHART_COLOR_VARS = [
  "var(--tone-chart-1)",
  "var(--tone-chart-2)",
  "var(--tone-chart-3)",
  "var(--tone-chart-4)",
  "var(--tone-chart-5)",
] as const;

function getChartColorVar(index: number, override?: string): string {
  if (override) return override;
  return CHART_COLOR_VARS[index % CHART_COLOR_VARS.length];
}

function useDetectDarkMode(anchorRef?: React.RefObject<HTMLElement | null>): boolean {
  const [isDark, setIsDark] = React.useState(false);

  React.useEffect(() => {
    if (typeof document === "undefined") return;
    const check = () => {
      const el = anchorRef?.current;
      const scoped = el?.closest("[data-tn-mode], [data-theme], .dark");
      if (scoped) {
        if (
          scoped.classList.contains("dark") ||
          scoped.getAttribute("data-tn-mode") === "dark" ||
          scoped.getAttribute("data-theme") === "dark"
        ) {
          setIsDark(true);
          return;
        }
        if (
          scoped.getAttribute("data-tn-mode") === "light" ||
          scoped.getAttribute("data-theme") === "light"
        ) {
          setIsDark(false);
          return;
        }
      }
      const root = document.documentElement;
      const body = document.body;
      setIsDark(
        root.classList.contains("dark") ||
          root.getAttribute("data-theme") === "dark" ||
          root.getAttribute("data-tn-mode") === "dark" ||
          body.classList.contains("dark")
      );
    };

    check();
    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "data-tn-mode"],
    });
    if (document.body) {
      observer.observe(document.body, {
        attributes: true,
        attributeFilter: ["class", "data-theme", "data-tn-mode"],
      });
    }
    const brandHost = anchorRef?.current?.closest("[data-tn-brand]");
    if (brandHost) {
      observer.observe(brandHost, {
        attributes: true,
        attributeFilter: ["class", "data-theme", "data-tn-mode"],
      });
    }
    return () => observer.disconnect();
  }, [anchorRef]);

  return isDark;
}

/* ==========================================================================
 * 1. 5-Knob Brand Theme System (One Skeleton x N Products)
 * ========================================================================== */

export type ToneAccentPresetId = "blue" | "emerald" | "violet" | "amber" | "rose" | "mono";
export type ToneRadiusPresetId = "sharp" | "balanced" | "soft";
export type ToneDensityPresetId = "micro" | "compact" | "comfortable" | "spacious";
export type ToneSurfacePresetId = "crisp" | "soft-canvas" | "hairline-shadow" | "liquid-glass";
export type ToneMotionPresetId = "instant" | "crisp" | "fluid";

export interface ToneThemeConfig {
  accent: ToneAccentPresetId;
  radius: ToneRadiusPresetId;
  density: ToneDensityPresetId;
  surface: ToneSurfacePresetId;
  motion: ToneMotionPresetId;
}

export interface ToneAccentPreset {
  id: ToneAccentPresetId;
  labelZh: string;
  labelEn: string;
  lightHex: string;
  darkHex: string;
  lightHoverHex: string;
  darkHoverHex: string;
  ringLight: string;
  ringDark: string;
}

export interface ToneThemeKnobPreset<T extends string> {
  id: T;
  labelZh: string;
  labelEn: string;
  meta: string;
}

export interface ToneProductRecipe {
  id: "consumer" | "ide" | "docs" | "saas" | "extension";
  labelZh: string;
  labelEn: string;
  summaryZh: string;
  summaryEn: string;
  config: ToneThemeConfig;
}

export const DEFAULT_TONE_THEME_CONFIG: ToneThemeConfig = {
  accent: "blue",
  radius: "balanced",
  density: "comfortable",
  surface: "liquid-glass",
  motion: "crisp",
};

export const TONE_ACCENT_PRESETS: ReadonlyArray<ToneAccentPreset> = [
  {
    id: "blue",
    labelZh: "功能蓝",
    labelEn: "Blue",
    lightHex: "#0B7FFF",
    darkHex: "#4099FF",
    lightHoverHex: "#0066DD",
    darkHoverHex: "#60AAFF",
    ringLight: "rgba(11, 127, 255, 0.28)",
    ringDark: "rgba(64, 153, 255, 0.35)",
  },
  {
    id: "emerald",
    labelZh: "翠绿",
    labelEn: "Emerald",
    lightHex: "#059669",
    darkHex: "#34D399",
    lightHoverHex: "#047857",
    darkHoverHex: "#6EE7B7",
    ringLight: "rgba(5, 150, 105, 0.28)",
    ringDark: "rgba(52, 211, 153, 0.34)",
  },
  {
    id: "violet",
    labelZh: "靛紫",
    labelEn: "Violet",
    lightHex: "#7C3AED",
    darkHex: "#A78BFA",
    lightHoverHex: "#6D28D9",
    darkHoverHex: "#C4B5FD",
    ringLight: "rgba(124, 58, 237, 0.28)",
    ringDark: "rgba(167, 139, 250, 0.35)",
  },
  {
    id: "amber",
    labelZh: "琥珀",
    labelEn: "Amber",
    lightHex: "#D97706",
    darkHex: "#FBBF24",
    lightHoverHex: "#B45309",
    darkHoverHex: "#FCD34D",
    ringLight: "rgba(217, 119, 6, 0.28)",
    ringDark: "rgba(251, 191, 36, 0.34)",
  },
  {
    id: "rose",
    labelZh: "朱红",
    labelEn: "Rose",
    lightHex: "#E11D48",
    darkHex: "#FB7185",
    lightHoverHex: "#BE123C",
    darkHoverHex: "#FDA4AF",
    ringLight: "rgba(225, 29, 72, 0.28)",
    ringDark: "rgba(251, 113, 133, 0.34)",
  },
  {
    id: "mono",
    labelZh: "黑白",
    labelEn: "Mono",
    lightHex: "#09090B",
    darkHex: "#FAFAFA",
    lightHoverHex: "#27272A",
    darkHoverHex: "#E4E4E7",
    ringLight: "rgba(9, 9, 11, 0.22)",
    ringDark: "rgba(250, 250, 250, 0.28)",
  },
];

export const TONE_RADIUS_PRESETS: ReadonlyArray<ToneThemeKnobPreset<ToneRadiusPresetId>> = [
  { id: "sharp", labelZh: "小", labelEn: "Sharp", meta: "2 / 4 / 6px" },
  { id: "balanced", labelZh: "中", labelEn: "Balanced", meta: "6 / 8 / 12px" },
  { id: "soft", labelZh: "大", labelEn: "Soft", meta: "8 / 12 / 16px" },
];

export const TONE_DENSITY_PRESETS: ReadonlyArray<ToneThemeKnobPreset<ToneDensityPresetId>> = [
  { id: "micro", labelZh: "极紧", labelEn: "Micro", meta: "28px" },
  { id: "compact", labelZh: "紧凑", labelEn: "Compact", meta: "30px" },
  { id: "comfortable", labelZh: "标准", labelEn: "Comfort", meta: "36px" },
  { id: "spacious", labelZh: "宽松", labelEn: "Spacious", meta: "40px" },
];

export const TONE_SURFACE_PRESETS: ReadonlyArray<ToneThemeKnobPreset<ToneSurfacePresetId>> = [
  { id: "liquid-glass", labelZh: "液态玻璃", labelEn: "Liquid Glass", meta: "Optical" },
  { id: "crisp", labelZh: "纯白", labelEn: "Crisp", meta: "#FFF + 1px" },
  { id: "soft-canvas", labelZh: "浅灰底", labelEn: "Soft Canvas", meta: "#FAFAFA" },
  { id: "hairline-shadow", labelZh: "细阴影", labelEn: "Hairline", meta: "Ring" },
];

export const TONE_MOTION_PRESETS: ReadonlyArray<ToneThemeKnobPreset<ToneMotionPresetId>> = [
  { id: "instant", labelZh: "快速", labelEn: "Instant", meta: "0–90ms" },
  { id: "crisp", labelZh: "标准", labelEn: "Crisp", meta: "Spring" },
  { id: "fluid", labelZh: "舒缓", labelEn: "Fluid", meta: "Soft" },
];

export const TONE_PRODUCT_RECIPES: ReadonlyArray<ToneProductRecipe> = [
  {
    id: "consumer",
    labelZh: "液态全端",
    labelEn: "Liquid App",
    summaryZh: "液态玻璃 · 大圆角 · 舒缓",
    summaryEn: "Liquid Glass · Soft · Fluid",
    config: {
      accent: "blue",
      radius: "soft",
      density: "comfortable",
      surface: "liquid-glass",
      motion: "fluid",
    },
  },
  {
    id: "ide",
    labelZh: "AI IDE",
    labelEn: "AI IDE",
    summaryZh: "小圆角 · 紧凑 · 快速",
    summaryEn: "Sharp · Compact · Instant",
    config: {
      accent: "blue",
      radius: "sharp",
      density: "compact",
      surface: "crisp",
      motion: "instant",
    },
  },
  {
    id: "docs",
    labelZh: "知识库",
    labelEn: "Knowledge & Docs",
    summaryZh: "大圆角 · 浅灰底 · 舒缓",
    summaryEn: "Soft · Soft Canvas · Fluid",
    config: {
      accent: "amber",
      radius: "soft",
      density: "comfortable",
      surface: "soft-canvas",
      motion: "fluid",
    },
  },
  {
    id: "saas",
    labelZh: "SaaS 后台",
    labelEn: "SaaS Console",
    summaryZh: "细阴影 · 紧凑 · 翠绿",
    summaryEn: "Hairline · Compact · Emerald",
    config: {
      accent: "emerald",
      radius: "balanced",
      density: "compact",
      surface: "hairline-shadow",
      motion: "crisp",
    },
  },
  {
    id: "extension",
    labelZh: "浏览器插件",
    labelEn: "Browser Extension",
    summaryZh: "黑白 · 28px · 快速",
    summaryEn: "Mono · Micro 28px · Instant",
    config: {
      accent: "mono",
      radius: "balanced",
      density: "micro",
      surface: "crisp",
      motion: "instant",
    },
  },
];

export function getToneThemeDataAttributes(config: ToneThemeConfig): Record<string, string> {
  return {
    "data-tone-accent": config.accent,
    "data-tone-radius": config.radius,
    "data-tone-density": config.density,
    "data-density": config.density === "compact" ? "compact" : config.density,
    "data-tone-surface": config.surface,
    "data-tone-motion": config.motion,
  };
}

export function buildToneThemeCssPatch(config: ToneThemeConfig): string {
  const accent = TONE_ACCENT_PRESETS.find((p) => p.id === config.accent) ?? TONE_ACCENT_PRESETS[0];
  const radiusLines: Record<ToneRadiusPresetId, string[]> = {
    sharp: [
      "  --tone-radius-sm: 3px;",
      "  --tone-radius-md: 4px;",
      "  --tone-radius-lg: 6px;",
      "  --tone-radius-xl: 8px;",
    ],
    balanced: [
      "  --tone-radius-sm: 6px;",
      "  --tone-radius-md: 8px;",
      "  --tone-radius-lg: 10px;",
      "  --tone-radius-xl: 12px;",
    ],
    soft: [
      "  --tone-radius-sm: 8px;",
      "  --tone-radius-md: 10px;",
      "  --tone-radius-lg: 14px;",
      "  --tone-radius-xl: 16px;",
    ],
  };
  const densityLines: Record<ToneDensityPresetId, string[]> = {
    micro: ["  --tone-control-h: 28px;", "  --tone-card-p: 12px;", "  --tone-row-py: 5px;"],
    compact: ["  --tone-control-h: 30px;", "  --tone-card-p: 14px;", "  --tone-row-py: 6px;"],
    comfortable: ["  --tone-control-h: 36px;", "  --tone-card-p: 20px;", "  --tone-row-py: 10px;"],
    spacious: ["  --tone-control-h: 40px;", "  --tone-card-p: 24px;", "  --tone-row-py: 12px;"],
  };
  const surfaceLight =
    config.surface === "liquid-glass"
      ? [
          "  --tone-bg: #ffffff;",
          "  --tone-bg-card: #ffffff;",
          "  --tone-glass-bg: rgba(255, 255, 255, 0.72);",
          "  --tone-glass-blur: 18px;",
          "  --tone-glass-saturate: 185%;",
        ]
      : config.surface === "soft-canvas"
        ? ["  --tone-bg: #fafafa;", "  --tone-bg-card: #ffffff;"]
        : config.surface === "hairline-shadow"
          ? [
              "  --tone-bg: #ffffff;",
              "  --tone-shadow-xs: 0 0 0 1px rgba(9, 9, 11, 0.08), 0 1px 2px rgba(0, 0, 0, 0.04);",
            ]
          : ["  --tone-bg: #ffffff;", "  --tone-bg-card: #ffffff;"];
  const motionLines: Record<ToneMotionPresetId, string[]> = {
    instant: ["  --tone-dur-micro: 55ms;", "  --tone-dur-control: 90ms;", "  --tone-dur-surface: 110ms;"],
    crisp: ["  --tone-dur-micro: 110ms;", "  --tone-dur-control: 160ms;", "  --tone-dur-surface: 220ms;"],
    fluid: ["  --tone-dur-micro: 140ms;", "  --tone-dur-control: 210ms;", "  --tone-dur-surface: 280ms;"],
  };

  return [
    `/* Tone UI v10 Theme Override · ${config.accent}/${config.radius}/${config.density}/${config.surface}/${config.motion} */`,
    ...(config.surface === "liquid-glass"
      ? [`/* Apply data-tone-surface="liquid-glass" on <html> to enable floating Liquid Glass chrome */`]
      : []),
    `:root {`,
    `  --tone-accent: ${accent.lightHex.toLowerCase()};`,
    `  --tone-accent-hover: ${accent.lightHoverHex.toLowerCase()};`,
    `  --tone-ring: ${accent.ringLight};`,
    ...radiusLines[config.radius],
    ...densityLines[config.density],
    ...surfaceLight,
    ...motionLines[config.motion],
    `}`,
    `.dark, [data-theme="dark"], [data-tn-mode="dark"] {`,
    `  --tone-accent: ${accent.darkHex.toLowerCase()};`,
    `  --tone-accent-hover: ${accent.darkHoverHex.toLowerCase()};`,
    `  --tone-ring: ${accent.ringDark};`,
    `}`,
  ].join("\n");
}

export function buildToneRegistryInstallCmd(config: ToneThemeConfig): string {
  const params = new URLSearchParams({
    accent: config.accent,
    radius: config.radius,
    density: config.density,
    surface: config.surface,
    motion: config.motion,
  });
  return `npx shadcn@latest add "https://tonenote.cherrybook.cc/r/tone/theme.json?${params.toString()}"`;
}

export interface ToneThemeKnobsProps {
  value?: ToneThemeConfig;
  defaultValue?: ToneThemeConfig;
  onChange?: (next: ToneThemeConfig) => void;
  /** When true, mirrors data-tone-* attributes onto the nearest [data-tn-brand] host or documentElement */
  applyToRoot?: boolean;
  /** Show an embedded live miniature UI preview reacting to all 5 knobs */
  showLivePreview?: boolean;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneThemeKnobs({
  value,
  defaultValue = DEFAULT_TONE_THEME_CONFIG,
  onChange,
  applyToRoot = false,
  showLivePreview = true,
  locale = "zh",
  className = "",
}: ToneThemeKnobsProps) {
  const isZh = locale === "zh";
  const [internal, setInternal] = React.useState<ToneThemeConfig>(defaultValue);
  const [showPatch, setShowPatch] = React.useState(false);
  const [previewSwitch, setPreviewSwitch] = React.useState(true);
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const isDark = useDetectDarkMode(rootRef);

  const config = value ?? internal;
  const updateConfig = React.useCallback(
    (next: ToneThemeConfig) => {
      if (!value) setInternal(next);
      onChange?.(next);
    },
    [value, onChange]
  );

  const patch = React.useCallback(
    <K extends keyof ToneThemeConfig>(key: K, val: ToneThemeConfig[K]) => {
      updateConfig({ ...config, [key]: val });
    },
    [config, updateConfig]
  );

  React.useEffect(() => {
    if (!applyToRoot || typeof document === "undefined") return;
    const host = (rootRef.current?.closest("[data-tn-brand]") as HTMLElement | null) ?? document.documentElement;
    const attrs = getToneThemeDataAttributes(config);
    for (const [k, v] of Object.entries(attrs)) {
      host.setAttribute(k, v);
    }
  }, [applyToRoot, config]);

  const activeAccent =
    TONE_ACCENT_PRESETS.find((a) => a.id === config.accent) ?? TONE_ACCENT_PRESETS[0];
  const activeRecipe = TONE_PRODUCT_RECIPES.find(
    (r) =>
      r.config.accent === config.accent &&
      r.config.radius === config.radius &&
      r.config.density === config.density &&
      r.config.surface === config.surface &&
      r.config.motion === config.motion
  );

  const cssPatch = React.useMemo(() => buildToneThemeCssPatch(config), [config]);
  const installCmd = React.useMemo(() => buildToneRegistryInstallCmd(config), [config]);
  const themeAttrs = React.useMemo(() => getToneThemeDataAttributes(config), [config]);

  return (
    <div ref={rootRef} className={`space-y-5 ${className}`}>
      {/* 4 Product Recipes */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            style={{ fontSize: "var(--tone-text-xs)" }}
            className="font-medium text-[var(--tone-ink-muted)]"
          >
            {isZh ? "预设配方" : "Presets"}
          </span>
          <ToneButton
            variant="ghost"
            size="sm"
            onClick={() => updateConfig(DEFAULT_TONE_THEME_CONFIG)}
          >
            <RotateCcw size={12} />
            <span>{isZh ? "恢复默认" : "Reset"}</span>
          </ToneButton>
        </div>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {TONE_PRODUCT_RECIPES.map((recipe) => {
            const selected = activeRecipe?.id === recipe.id;
            const accentSwatch =
              TONE_ACCENT_PRESETS.find((a) => a.id === recipe.config.accent) ?? TONE_ACCENT_PRESETS[0];
            return (
              <button
                key={recipe.id}
                type="button"
                onClick={() => updateConfig(recipe.config)}
                className="tone-focus tone-pressable flex cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border px-3 py-2.5 text-left transition-colors"
                style={{
                  backgroundColor: selected ? "var(--tone-bg-selected)" : "var(--tone-bg-surface)",
                  borderColor: selected ? "var(--tone-primary)" : "var(--tone-border)",
                }}
              >
                <span
                  style={{ fontSize: "var(--tone-text-caption)" }}
                  className="font-semibold text-[var(--tone-ink)]"
                >
                  {isZh ? recipe.labelZh : recipe.labelEn}
                </span>
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full border border-[var(--tone-border)]"
                  style={{
                    backgroundColor: isDark ? accentSwatch.darkHex : accentSwatch.lightHex,
                  }}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* 5 Theme Knobs */}
      <div className="grid grid-cols-1 gap-4 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 sm:p-5 lg:grid-cols-2">
        {/* Knob 1: Accent */}
        <div className="space-y-2 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="font-medium text-[var(--tone-ink)]"
            >
              {isZh ? "功能色" : "Accent"}
            </span>
            <code
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
              className="tone-tabular rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-muted)] px-2 py-0.5 text-[var(--tone-ink-secondary)]"
            >
              {isDark ? activeAccent.darkHex : activeAccent.lightHex}
            </code>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {TONE_ACCENT_PRESETS.map((preset) => {
              const selected = config.accent === preset.id;
              const hex = isDark ? preset.darkHex : preset.lightHex;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => patch("accent", preset.id)}
                  aria-pressed={selected}
                  className="tone-focus tone-pressable inline-flex cursor-pointer items-center gap-2 rounded-[var(--tone-radius-md)] border px-2.5 py-1.5 transition-colors"
                  style={{
                    borderColor: selected ? "var(--tone-primary)" : "var(--tone-border)",
                    backgroundColor: selected ? "var(--tone-bg-selected)" : "var(--tone-bg-surface)",
                    fontSize: "var(--tone-text-sm)",
                  }}
                >
                  <span
                    className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border border-[var(--tone-border)]"
                    style={{ backgroundColor: hex }}
                  >
                    {selected && (
                      <Check
                        size={9}
                        strokeWidth={3}
                        color={preset.id === "mono" && isDark ? "#09090b" : "#ffffff"}
                      />
                    )}
                  </span>
                  <span className="font-medium text-[var(--tone-ink)]">
                    {isZh ? preset.labelZh : preset.labelEn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Knob 2: Radius */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span style={{ fontSize: "var(--tone-text-sm)" }} className="font-medium text-[var(--tone-ink)]">
              {isZh ? "圆角" : "Radius"}
            </span>
            <span
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
              className="text-[var(--tone-ink-faint)]"
            >
              {TONE_RADIUS_PRESETS.find((r) => r.id === config.radius)?.meta}
            </span>
          </div>
          <ToneSegmentedControl<ToneRadiusPresetId>
            ariaLabel="Radius preset"
            size="sm"
            value={config.radius}
            onChange={(v) => patch("radius", v)}
            options={TONE_RADIUS_PRESETS.map((p) => ({
              value: p.id,
              label: isZh ? p.labelZh : p.labelEn,
            }))}
          />
        </div>

        {/* Knob 3: Density */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span style={{ fontSize: "var(--tone-text-sm)" }} className="font-medium text-[var(--tone-ink)]">
              {isZh ? "密度" : "Density"}
            </span>
            <span
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
              className="text-[var(--tone-ink-faint)]"
            >
              {TONE_DENSITY_PRESETS.find((d) => d.id === config.density)?.meta}
            </span>
          </div>
          <ToneSegmentedControl<ToneDensityPresetId>
            ariaLabel="Density preset"
            size="sm"
            value={config.density}
            onChange={(v) => patch("density", v)}
            options={TONE_DENSITY_PRESETS.map((p) => ({
              value: p.id,
              label: isZh ? p.labelZh : p.labelEn,
            }))}
          />
        </div>

        {/* Knob 4: Surface */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span style={{ fontSize: "var(--tone-text-sm)" }} className="font-medium text-[var(--tone-ink)]">
              {isZh ? "表层" : "Surface"}
            </span>
            <span
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
              className="text-[var(--tone-ink-faint)]"
            >
              {TONE_SURFACE_PRESETS.find((s) => s.id === config.surface)?.meta}
            </span>
          </div>
          <ToneSegmentedControl<ToneSurfacePresetId>
            ariaLabel="Surface preset"
            size="sm"
            value={config.surface}
            onChange={(v) => patch("surface", v)}
            options={TONE_SURFACE_PRESETS.map((p) => ({
              value: p.id,
              label: isZh ? p.labelZh : p.labelEn,
            }))}
          />
        </div>

        {/* Knob 5: Motion */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span style={{ fontSize: "var(--tone-text-sm)" }} className="font-medium text-[var(--tone-ink)]">
              {isZh ? "动效" : "Motion"}
            </span>
            <span
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
              className="text-[var(--tone-ink-faint)]"
            >
              {TONE_MOTION_PRESETS.find((m) => m.id === config.motion)?.meta}
            </span>
          </div>
          <ToneSegmentedControl<ToneMotionPresetId>
            ariaLabel="Motion preset"
            size="sm"
            value={config.motion}
            onChange={(v) => patch("motion", v)}
            options={TONE_MOTION_PRESETS.map((p) => ({
              value: p.id,
              label: isZh ? p.labelZh : p.labelEn,
            }))}
          />
        </div>
      </div>

      {/* Scoped Live Preview */}
      {showLivePreview && (
        <div
          {...themeAttrs}
          style={{
            backgroundColor: "var(--tone-bg)",
            borderRadius: "var(--tone-radius-xl)",
            padding: "var(--tone-card-p)",
          }}
          className="relative overflow-hidden border border-[var(--tone-border)] transition-all"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-2.5">
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--tone-border)]"
                style={{
                  borderRadius: "var(--tone-radius-md)",
                  backgroundColor: "var(--tone-accent-soft)",
                  color: "var(--tone-accent)",
                }}
              >
                <SlidersHorizontal size={15} />
              </span>
              <div
                style={{ fontSize: "var(--tone-text-base)" }}
                className="truncate font-semibold text-[var(--tone-ink)]"
              >
                {isZh ? "实时预览" : "Live Preview"}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="tone-chrome-glass inline-flex items-center gap-2 rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-1">
                <ToneBadge variant="plain" tone="seal" dot>
                  {isZh ? activeAccent.labelZh : activeAccent.labelEn}
                </ToneBadge>
                <ToneSwitch
                  checked={previewSwitch}
                  onCheckedChange={setPreviewSwitch}
                  label={isZh ? "预览开关" : "Active"}
                />
              </div>
              <ToneButton variant={config.surface === "liquid-glass" ? "glass" : "outline"} size="sm">
                {isZh ? "次操作" : "Secondary"}
              </ToneButton>
              <ToneButton variant="primary" size="sm">
                {isZh ? "保存" : "Save"}
              </ToneButton>
            </div>
          </div>
        </div>
      )}

      {/* Export Bar: Registry CLI + CSS Patch */}
      <div className="space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-2">
            <Terminal size={14} className="shrink-0 text-[var(--tone-ink-muted)]" />
            <code
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
              className="truncate text-[var(--tone-ink-secondary)]"
            >
              {installCmd}
            </code>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <ToneCopyButton
              value={installCmd}
              label={isZh ? "复制安装命令" : "Copy CLI"}
              copiedLabel={isZh ? "已复制命令" : "Copied"}
              size="sm"
            />
            <ToneCopyButton
              value={cssPatch}
              label={isZh ? "复制 CSS 补丁" : "Copy CSS"}
              copiedLabel={isZh ? "已复制 CSS" : "Copied"}
              size="sm"
            />
            <ToneButton variant="ghost" size="sm" onClick={() => setShowPatch((v) => !v)}>
              <Code2 size={13} />
              <span>{showPatch ? (isZh ? "收起补丁" : "Hide") : isZh ? "查看 CSS" : "View CSS"}</span>
            </ToneButton>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {showPatch && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: TONE_EASE_OUT }}
              className="overflow-hidden"
            >
              <pre
                style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
                className="tone-code-surface overflow-x-auto p-3.5 leading-relaxed text-[var(--tone-ink-secondary)]"
              >
                <code>{cssPatch}</code>
              </pre>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 2. 6 High-Frequency Production Primitives
 *    ToneField / ToneFieldGroup, ToneSplitPane, ToneStatusView,
 *    ToneDateRangePicker, ToneFilterBar, ToneShortcutProvider / Sheet
 * ========================================================================== */

/* --- 2.1 ToneField & ToneFieldGroup --- */

interface ToneFieldContextValue {
  id: string;
  descriptionId?: string;
  errorId?: string;
  describedBy?: string;
  invalid: boolean;
  required: boolean;
}

const ToneFieldContext = React.createContext<ToneFieldContextValue | null>(null);

export function useToneFieldContext(): ToneFieldContextValue | null {
  return React.useContext(ToneFieldContext);
}

export interface ToneFieldProps {
  label?: React.ReactNode;
  htmlFor?: string;
  required?: boolean;
  description?: React.ReactNode;
  error?: React.ReactNode;
  hint?: React.ReactNode;
  orientation?: "vertical" | "horizontal";
  className?: string;
  children: React.ReactNode;
}

export function ToneField({
  label,
  htmlFor,
  required = false,
  description,
  error,
  hint,
  orientation = "vertical",
  className = "",
  children,
}: ToneFieldProps) {
  const autoId = React.useId();
  const fieldId = htmlFor ?? `tone-field-${autoId}`;
  const descriptionId = description ? `${fieldId}-desc` : undefined;
  const errorId = error ? `${fieldId}-err` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(" ") || undefined;
  const invalid = Boolean(error);

  const ctxValue = React.useMemo<ToneFieldContextValue>(
    () => ({ id: fieldId, descriptionId, errorId, describedBy, invalid, required }),
    [fieldId, descriptionId, errorId, describedBy, invalid, required]
  );

  const enhancedChild = React.useMemo(() => {
    if (!React.isValidElement(children)) return children;
    const childProps = children.props as Record<string, unknown>;
    const nextProps: Record<string, unknown> = {};
    if (childProps.id === undefined) nextProps.id = fieldId;
    if (describedBy && childProps["aria-describedby"] === undefined) {
      nextProps["aria-describedby"] = describedBy;
    }
    if (invalid && childProps["aria-invalid"] === undefined) {
      nextProps["aria-invalid"] = true;
    }
    if (required && childProps["aria-required"] === undefined) {
      nextProps["aria-required"] = true;
    }
    return Object.keys(nextProps).length > 0 ? React.cloneElement(children, nextProps) : children;
  }, [children, fieldId, describedBy, invalid, required]);

  return (
    <ToneFieldContext.Provider value={ctxValue}>
      <div
        className={[
          orientation === "horizontal"
            ? "grid grid-cols-1 items-start gap-2 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-4"
            : "space-y-1.5",
          className,
        ].join(" ")}
      >
        {(label || hint) && (
          <div
            className={`flex items-baseline justify-between gap-2 ${
              orientation === "horizontal" ? "sm:pt-2" : ""
            }`}
          >
            {label ? (
              <label
                htmlFor={fieldId}
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="font-medium text-[var(--tone-ink)]"
              >
                {label}
                {required && (
                  <span className="ml-1 text-[var(--tone-danger)]" aria-hidden="true">
                    *
                  </span>
                )}
              </label>
            ) : (
              <span />
            )}
            {hint && (
              <span
                style={{ fontSize: "var(--tone-text-xs)" }}
                className="shrink-0 text-[var(--tone-ink-faint)]"
              >
                {hint}
              </span>
            )}
          </div>
        )}

        <div className="min-w-0 space-y-1.5">
          {enhancedChild}
          {description && (
            <p
              id={descriptionId}
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="leading-relaxed text-[var(--tone-ink-muted)]"
            >
              {description}
            </p>
          )}
          <AnimatePresence initial={false}>
            {error && (
              <motion.p
                key="field-error"
                id={errorId}
                role="alert"
                aria-live="polite"
                initial={{ opacity: 0, height: 0, y: -2 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -2 }}
                transition={{ duration: 0.16, ease: TONE_EASE_OUT }}
                style={{ fontSize: "var(--tone-text-xs)", color: "var(--tone-danger-ink)" }}
                className="flex items-center gap-1.5 overflow-hidden font-medium"
              >
                <AlertCircle size={12} className="shrink-0" />
                <span>{error}</span>
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </ToneFieldContext.Provider>
  );
}

export interface ToneFieldGroupProps {
  legend?: React.ReactNode;
  description?: React.ReactNode;
  columns?: 1 | 2;
  className?: string;
  children: React.ReactNode;
}

export function ToneFieldGroup({
  legend,
  description,
  columns = 1,
  className = "",
  children,
}: ToneFieldGroupProps) {
  return (
    <fieldset className={`min-w-0 space-y-4 border-0 p-0 ${className}`}>
      {(legend || description) && (
        <div className="space-y-0.5 border-b border-[var(--tone-border)] pb-2.5">
          {legend && (
            <legend
              style={{ fontSize: "var(--tone-text-base)" }}
              className="font-semibold text-[var(--tone-ink)]"
            >
              {legend}
            </legend>
          )}
          {description && (
            <p
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="text-[var(--tone-ink-muted)]"
            >
              {description}
            </p>
          )}
        </div>
      )}
      <div
        className={
          columns === 2 ? "grid grid-cols-1 gap-4 sm:grid-cols-2" : "space-y-4"
        }
      >
        {children}
      </div>
    </fieldset>
  );
}

/* --- 2.2 ToneSplitPane --- */

export interface ToneSplitPaneProps {
  first: React.ReactNode;
  second: React.ReactNode;
  direction?: "horizontal" | "vertical";
  /** Automatically stack vertically when container width falls below this threshold (px) */
  stackBelow?: number;
  defaultRatio?: number;
  ratio?: number;
  onRatioChange?: (ratio: number) => void;
  minFirstPx?: number;
  minSecondPx?: number;
  collapsible?: boolean;
  collapsed?: "first" | "second" | null;
  onCollapsedChange?: (collapsed: "first" | "second" | null) => void;
  className?: string;
  firstClassName?: string;
  secondClassName?: string;
}

export function ToneSplitPane({
  first,
  second,
  direction = "horizontal",
  stackBelow = 600,
  defaultRatio = 0.42,
  ratio: controlledRatio,
  onRatioChange,
  minFirstPx = 150,
  minSecondPx = 150,
  collapsible = false,
  collapsed: controlledCollapsed,
  onCollapsedChange,
  className = "",
  firstClassName = "",
  secondClassName = "",
}: ToneSplitPaneProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [internalRatio, setInternalRatio] = React.useState(defaultRatio);
  const [internalCollapsed, setInternalCollapsed] = React.useState<"first" | "second" | null>(null);
  const [dragging, setDragging] = React.useState(false);
  const [narrowStack, setNarrowStack] = React.useState(false);

  const ratio = controlledRatio ?? internalRatio;
  const collapsed = controlledCollapsed !== undefined ? controlledCollapsed : internalCollapsed;
  const effectiveDir: "horizontal" | "vertical" =
    direction === "horizontal" && narrowStack ? "vertical" : direction;

  const setRatio = React.useCallback(
    (next: number) => {
      const clamped = Math.max(0.1, Math.min(0.9, next));
      if (controlledRatio === undefined) setInternalRatio(clamped);
      onRatioChange?.(clamped);
    },
    [controlledRatio, onRatioChange]
  );

  const setCollapsed = React.useCallback(
    (next: "first" | "second" | null) => {
      if (controlledCollapsed === undefined) setInternalCollapsed(next);
      onCollapsedChange?.(next);
    },
    [controlledCollapsed, onCollapsedChange]
  );

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 800;
      setNarrowStack(width > 0 && width < stackBelow);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [stackBelow]);

  const computeClampedRatio = React.useCallback(
    (clientX: number, clientY: number) => {
      const el = containerRef.current;
      if (!el) return ratio;
      const rect = el.getBoundingClientRect();
      const total = effectiveDir === "horizontal" ? rect.width : rect.height;
      if (total <= 0) return ratio;
      const offset = effectiveDir === "horizontal" ? clientX - rect.left : clientY - rect.top;
      const minR = Math.min(0.45, minFirstPx / total);
      const maxR = Math.max(0.55, 1 - minSecondPx / total);
      return Math.max(minR, Math.min(maxR, offset / total));
    },
    [effectiveDir, minFirstPx, minSecondPx, ratio]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    if (collapsed) setCollapsed(null);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setRatio(computeClampedRatio(e.clientX, e.clientY));
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 0.1 : 0.03;
    const decKey = effectiveDir === "horizontal" ? "ArrowLeft" : "ArrowUp";
    const incKey = effectiveDir === "horizontal" ? "ArrowRight" : "ArrowDown";
    if (e.key === decKey) {
      e.preventDefault();
      if (collapsed) setCollapsed(null);
      setRatio(ratio - step);
    } else if (e.key === incKey) {
      e.preventDefault();
      if (collapsed) setCollapsed(null);
      setRatio(ratio + step);
    } else if (e.key === "Enter" || e.key === "0") {
      e.preventDefault();
      setCollapsed(null);
      setRatio(defaultRatio);
    } else if (collapsible && e.key === "Home") {
      e.preventDefault();
      setCollapsed(collapsed === "first" ? null : "first");
    } else if (collapsible && e.key === "End") {
      e.preventDefault();
      setCollapsed(collapsed === "second" ? null : "second");
    }
  };

  const firstPct = collapsed === "first" ? 0 : collapsed === "second" ? 100 : Math.round(ratio * 1000) / 10;
  const secondPct = 100 - firstPct;
  const isHoriz = effectiveDir === "horizontal";

  return (
    <div
      ref={containerRef}
      className={[
        "relative flex min-h-0 min-w-0 overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
        isHoriz ? "flex-row" : "flex-col",
        dragging ? "select-none" : "",
        className,
      ].join(" ")}
    >
      {/* First Pane */}
      <div
        style={{
          flexBasis: `${firstPct}%`,
          flexGrow: 0,
          flexShrink: 0,
          transition: dragging ? "none" : "flex-basis var(--tone-dur-control) var(--tone-ease-out)",
        }}
        className={`min-h-0 min-w-0 overflow-auto ${collapsed === "first" ? "hidden" : ""} ${firstClassName}`}
      >
        {first}
      </div>

      {/* Resizable Divider */}
      <div
        role="separator"
        tabIndex={0}
        aria-orientation={isHoriz ? "vertical" : "horizontal"}
        aria-valuenow={Math.round(firstPct)}
        aria-valuemin={10}
        aria-valuemax={90}
        aria-label="Resize split pane"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onDoubleClick={() => {
          setCollapsed(null);
          setRatio(defaultRatio);
        }}
        onKeyDown={handleKeyDown}
        className={[
          "tone-focus group relative z-10 flex shrink-0 items-center justify-center touch-none",
          isHoriz ? "w-px cursor-col-resize" : "h-px cursor-row-resize",
        ].join(" ")}
        style={{
          backgroundColor: dragging ? "var(--tone-accent)" : "var(--tone-border)",
        }}
      >
        {/* Invisible expanded hit zone */}
        <span
          className={
            isHoriz
              ? "absolute inset-y-0 -left-1.5 -right-1.5"
              : "absolute inset-x-0 -top-1.5 -bottom-1.5"
          }
          aria-hidden="true"
        />
        {/* Hover & active hairline highlight */}
        <span
          className={[
            "pointer-events-none absolute transition-colors",
            isHoriz ? "inset-y-0 w-[3px]" : "inset-x-0 h-[3px]",
            dragging
              ? "bg-[var(--tone-accent)]"
              : "bg-transparent group-hover:bg-[var(--tone-border-hover)]",
          ].join(" ")}
          aria-hidden="true"
        />
        {/* Subtle grip handle */}
        <span
          className={[
            "pointer-events-none relative z-10 flex items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-faint)] shadow-[var(--tone-shadow-xs)] transition-opacity",
            isHoriz ? "h-7 w-3.5" : "h-3.5 w-7",
            dragging ? "opacity-100 border-[var(--tone-accent)] text-[var(--tone-accent)]" : "opacity-80 group-hover:opacity-100",
          ].join(" ")}
        >
          {isHoriz ? <GripVertical size={10} /> : <GripHorizontal size={10} />}
        </span>

        {collapsible && (
          <button
            type="button"
            aria-label={collapsed ? "Restore pane" : "Collapse first pane"}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              setCollapsed(collapsed === "first" ? null : "first");
            }}
            className="tone-focus tone-touch-target absolute top-2 z-20 flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-xs)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] opacity-0 shadow-[var(--tone-shadow-xs)] transition-opacity hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)] group-hover:opacity-100 focus-visible:opacity-100"
          >
            {collapsed === "first" ? <PanelLeftOpen size={11} /> : <PanelLeftClose size={11} />}
          </button>
        )}
      </div>

      {/* Second Pane */}
      <div
        style={{
          flexBasis: `${secondPct}%`,
          flexGrow: 1,
          flexShrink: 1,
          transition: dragging ? "none" : "flex-basis var(--tone-dur-control) var(--tone-ease-out)",
        }}
        className={`min-h-0 min-w-0 overflow-auto ${collapsed === "second" ? "hidden" : ""} ${secondClassName}`}
      >
        {second}
      </div>
    </div>
  );
}

/* --- 2.3 ToneStatusView --- */

export type ToneStatusKind = "empty" | "404" | "403" | "500" | "offline" | "rate-limited";

export interface ToneStatusViewProps {
  status: ToneStatusKind;
  title?: string;
  description?: string;
  code?: string;
  traceId?: string;
  primaryAction?: { label: string; onClick: () => void; icon?: React.ReactNode };
  secondaryAction?: { label: string; onClick: () => void };
  compact?: boolean;
  locale?: "zh" | "en";
  className?: string;
}

const STATUS_META: Record<
  ToneStatusKind,
  {
    code: string;
    titleZh: string;
    titleEn: string;
    descZh: string;
    descEn: string;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  }
> = {
  empty: {
    code: "EMPTY",
    titleZh: "暂无记录",
    titleEn: "No records yet",
    descZh: "创建第一条条目或调整筛选条件以查看内容。",
    descEn: "Create your first item or adjust filters to see results.",
    icon: Inbox,
  },
  "404": {
    code: "404",
    titleZh: "页面不存在或已被移除",
    titleEn: "Resource not found",
    descZh: "请核对访问路径，或返回工作区首页继续。",
    descEn: "Verify the path or return to your workspace overview.",
    icon: FileQuestion,
  },
  "403": {
    code: "403",
    titleZh: "无权访问该资源",
    titleEn: "Access restricted",
    descZh: "当前账号缺少所需工作区权限，请联系管理员授权。",
    descEn: "Your role does not include access to this resource.",
    icon: ShieldAlert,
  },
  "500": {
    code: "500",
    titleZh: "服务响应异常",
    titleEn: "Internal service error",
    descZh: "请求未能正常完成，可携带 Trace ID 重试或排查日志。",
    descEn: "Something went wrong on our side. Retry or share the Trace ID.",
    icon: AlertTriangle,
  },
  offline: {
    code: "OFFLINE",
    titleZh: "网络连接已断开",
    titleEn: "You are offline",
    descZh: "检查本地网络或代理配置，连接恢复后将自动同步。",
    descEn: "Check your connection. Local edits will sync once back online.",
    icon: WifiOff,
  },
  "rate-limited": {
    code: "429",
    titleZh: "请求频率已达上限",
    titleEn: "Rate limit exceeded",
    descZh: "请稍候数秒后重试，或升级工作区并发配额。",
    descEn: "Wait a moment before retrying or review your workspace quota.",
    icon: Clock,
  },
};

export function ToneStatusView({
  status,
  title,
  description,
  code,
  traceId,
  primaryAction,
  secondaryAction,
  compact = false,
  locale = "zh",
  className = "",
}: ToneStatusViewProps) {
  const isZh = locale === "zh";
  const [copiedTrace, setCopiedTrace] = React.useState(false);
  const meta = STATUS_META[status];
  const IconComp = meta.icon;

  const displayTitle = title ?? (isZh ? meta.titleZh : meta.titleEn);
  const displayDesc = description ?? (isZh ? meta.descZh : meta.descEn);
  const displayCode = code ?? (status === "empty" ? undefined : meta.code);

  const copyTrace = () => {
    if (!traceId) return;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(traceId).catch(() => {});
    }
    setCopiedTrace(true);
    window.setTimeout(() => setCopiedTrace(false), 1500);
  };

  return (
    <div
      role="status"
      className={[
        "flex flex-col items-center justify-center rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-center",
        compact ? "px-5 py-7" : "px-6 py-12",
        className,
      ].join(" ")}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]">
        <IconComp size={19} strokeWidth={1.75} />
      </div>

      {displayCode && (
        <span
          style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
          className="tone-tabular mt-3 font-medium tracking-[0.06em] text-[var(--tone-ink-faint)]"
        >
          {displayCode}
        </span>
      )}

      <h3
        style={{ fontSize: "var(--tone-text-lg)" }}
        className="tone-display-heading mt-2 text-[var(--tone-ink)]"
      >
        {displayTitle}
      </h3>

      {displayDesc && (
        <p
          style={{ fontSize: "var(--tone-text-sm)" }}
          className="tone-wrap-phrase mt-1.5 max-w-sm leading-relaxed text-[var(--tone-ink-muted)]"
        >
          {displayDesc}
        </p>
      )}

      {traceId && (
        <button
          type="button"
          onClick={copyTrace}
          className="tone-focus tone-pressable mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 text-[var(--tone-ink-secondary)] transition-colors hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
          style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
          title={isZh ? "点击复制 Trace ID" : "Click to copy Trace ID"}
        >
          <span className="text-[var(--tone-ink-faint)]">trace:</span>
          <span className="tone-tabular">{traceId}</span>
          {copiedTrace ? (
            <Check size={12} style={{ color: "var(--tone-success)" }} />
          ) : (
            <Copy size={12} className="text-[var(--tone-ink-faint)]" />
          )}
        </button>
      )}

      {(primaryAction || secondaryAction) && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {primaryAction && (
            <ToneButton variant="primary" size="sm" onClick={primaryAction.onClick}>
              {primaryAction.icon}
              <span>{primaryAction.label}</span>
            </ToneButton>
          )}
          {secondaryAction && (
            <ToneButton variant="outline" size="sm" onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </ToneButton>
          )}
        </div>
      )}
    </div>
  );
}

/* --- 2.4 ToneDateRangePicker --- */

export interface ToneDateRange {
  from: string; // YYYY-MM-DD
  to: string;   // YYYY-MM-DD
}

export interface ToneDateRangePickerProps {
  value?: ToneDateRange;
  defaultValue?: ToneDateRange;
  onChange?: (range: ToneDateRange) => void;
  locale?: "zh" | "en";
  align?: "start" | "center" | "end";
  placeholder?: string;
  /** Automatically render inside a bottom ToneSheet on mobile viewports (default true) */
  mobileSheet?: boolean;
  /** Force mobile bottom-sheet rendering regardless of viewport width */
  forceMobile?: boolean;
  className?: string;
}

function formatIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseIsoDate(iso: string): Date | null {
  const parts = iso.split("-").map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function addDays(base: Date, delta: number): Date {
  const next = new Date(base.getFullYear(), base.getMonth(), base.getDate());
  next.setDate(next.getDate() + delta);
  return next;
}

function diffDaysInclusive(fromIso: string, toIso: string): number {
  const a = parseIsoDate(fromIso);
  const b = parseIsoDate(toIso);
  if (!a || !b) return 0;
  return Math.max(1, Math.round(Math.abs(b.getTime() - a.getTime()) / 86_400_000) + 1);
}

function createDefaultRange(): ToneDateRange {
  const today = new Date();
  return { from: formatIsoDate(addDays(today, -6)), to: formatIsoDate(today) };
}

export function ToneDateRangePicker({
  value,
  defaultValue,
  onChange,
  locale = "zh",
  align = "start",
  placeholder,
  mobileSheet = true,
  forceMobile = false,
  className = "",
}: ToneDateRangePickerProps) {
  const isZh = locale === "zh";
  const isMobileViewport = useToneIsMobile();
  const useBottomSheet = (forceMobile || isMobileViewport) && mobileSheet;
  const [internal, setInternal] = React.useState<ToneDateRange>(() => defaultValue ?? createDefaultRange());
  const range = value ?? internal;
  const [open, setOpen] = React.useState(false);
  const [draftStart, setDraftStart] = React.useState<string | null>(null);
  const [hoverIso, setHoverIso] = React.useState<string | null>(null);

  const initialAnchor = parseIsoDate(range.from) ?? new Date();
  const [view, setView] = React.useState({
    year: initialAnchor.getFullYear(),
    month: initialAnchor.getMonth(),
  });

  React.useEffect(() => {
    const dt = parseIsoDate(range.from);
    if (dt) setView({ year: dt.getFullYear(), month: dt.getMonth() });
  }, [range.from]);

  const commitRange = React.useCallback(
    (next: ToneDateRange) => {
      if (!value) setInternal(next);
      onChange?.(next);
    },
    [value, onChange]
  );

  const shiftMonth = (delta: number) => {
    setView((prev) => {
      const dt = new Date(prev.year, prev.month + delta, 1);
      return { year: dt.getFullYear(), month: dt.getMonth() };
    });
  };

  const secondMonth = React.useMemo(() => {
    const dt = new Date(view.year, view.month + 1, 1);
    return { year: dt.getFullYear(), month: dt.getMonth() };
  }, [view]);

  const presets = React.useMemo(() => {
    const today = new Date();
    const todayIso = formatIsoDate(today);
    const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    return [
      {
        id: "7d",
        label: isZh ? "近 7 天" : "Last 7 days",
        range: { from: formatIsoDate(addDays(today, -6)), to: todayIso },
      },
      {
        id: "30d",
        label: isZh ? "近 30 天" : "Last 30 days",
        range: { from: formatIsoDate(addDays(today, -29)), to: todayIso },
      },
      {
        id: "90d",
        label: isZh ? "近 90 天" : "Last 90 days",
        range: { from: formatIsoDate(addDays(today, -89)), to: todayIso },
      },
      {
        id: "mtd",
        label: isZh ? "本月至今" : "Month to date",
        range: { from: formatIsoDate(monthStart), to: todayIso },
      },
    ];
  }, [isZh]);

  const activeStart = draftStart ?? range.from;
  const activeEnd = draftStart ? hoverIso ?? draftStart : range.to;
  const [normFrom, normTo] =
    activeStart <= activeEnd ? [activeStart, activeEnd] : [activeEnd, activeStart];

  const handleDayClick = (iso: string) => {
    if (!draftStart) {
      setDraftStart(iso);
      setHoverIso(iso);
      return;
    }
    const next: ToneDateRange = draftStart <= iso ? { from: draftStart, to: iso } : { from: iso, to: draftStart };
    commitRange(next);
    setDraftStart(null);
    setHoverIso(null);
    setOpen(false);
  };

  const weekdays = isZh
    ? ["日", "一", "二", "三", "四", "五", "六"]
    : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  const renderMonth = (year: number, month: number, fullWidth = false) => {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDow = new Date(year, month, 1).getDay();
    const monthLabel = isZh
      ? `${year}年 ${month + 1}月`
      : new Date(year, month, 1).toLocaleDateString("en-US", { year: "numeric", month: "short" });

    return (
      <div className={fullWidth ? "w-full space-y-2.5" : "w-[216px] space-y-2"}>
        <div
          style={{ fontSize: "var(--tone-text-sm)" }}
          className="tone-tabular text-center font-semibold text-[var(--tone-ink)]"
        >
          {monthLabel}
        </div>
        <div className="grid grid-cols-7 gap-y-1 text-center">
          {weekdays.map((w) => (
            <span
              key={w}
              style={{ fontSize: "var(--tone-text-2xs)" }}
              className="py-1 font-medium text-[var(--tone-ink-faint)]"
            >
              {w}
            </span>
          ))}
          {Array.from({ length: firstDow }).map((_, idx) => (
            <span key={`empty-${idx}`} />
          ))}
          {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
            const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
            const isStart = iso === normFrom;
            const isEnd = iso === normTo;
            const isEndpoint = isStart || isEnd;
            const inRange = iso > normFrom && iso < normTo;

            return (
              <button
                key={iso}
                type="button"
                onMouseEnter={() => {
                  if (draftStart) setHoverIso(iso);
                }}
                onClick={() => handleDayClick(iso)}
                style={{
                  fontSize: fullWidth ? "var(--tone-text-sm)" : "var(--tone-text-xs)",
                  backgroundColor: isEndpoint
                    ? "var(--tone-primary)"
                    : inRange
                      ? "var(--tone-bg-muted)"
                      : "transparent",
                  color: isEndpoint ? "var(--tone-ink-on-primary)" : "var(--tone-ink)",
                }}
                className={[
                  "tone-focus tone-tabular tone-tap-highlight-none flex w-full cursor-pointer items-center justify-center font-medium transition-colors",
                  fullWidth ? "h-10" : "h-7",
                  isStart && isEnd
                    ? "rounded-[var(--tone-radius-sm)]"
                    : isStart
                      ? "rounded-l-[var(--tone-radius-sm)]"
                      : isEnd
                        ? "rounded-r-[var(--tone-radius-sm)]"
                        : inRange
                          ? "rounded-none"
                          : "rounded-[var(--tone-radius-sm)] hover:bg-[var(--tone-bg-hover)]",
                ].join(" ")}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const daysSpan = diffDaysInclusive(range.from, range.to);

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      setDraftStart(null);
      setHoverIso(null);
    }
  };

  const triggerButton = (
    <ToneButton
      variant="outline"
      size="md"
      onClick={useBottomSheet ? () => handleOpenChange(true) : undefined}
      className={`justify-between gap-2.5 ${className}`}
    >
      <span className="inline-flex min-w-0 items-center gap-2">
        <Calendar size={14} className="shrink-0 text-[var(--tone-ink-muted)]" />
        <span className="tone-tabular truncate text-[var(--tone-ink)]">
          {range.from && range.to
            ? `${range.from} – ${range.to}`
            : placeholder ?? (isZh ? "选择日期区间" : "Pick date range")}
        </span>
      </span>
      <ToneBadge tone="secondary" className="tone-tabular shrink-0">
        {isZh ? `${daysSpan} 天` : `${daysSpan}d`}
      </ToneBadge>
    </ToneButton>
  );

  if (useBottomSheet) {
    return (
      <>
        {triggerButton}
        <ToneSheet
          side="bottom"
          open={open}
          onClose={() => handleOpenChange(false)}
          title={isZh ? "选择日期区间" : "Select Date Range"}
          footer={
            <div className="flex w-full items-center justify-between gap-3">
              <span
                style={{ fontSize: "var(--tone-text-xs)" }}
                className="tone-tabular text-[var(--tone-ink-muted)]"
              >
                {draftStart
                  ? isZh
                    ? `${draftStart} 起，请选择结束日期`
                    : `From ${draftStart}, pick end`
                  : `${range.from} – ${range.to}`}
              </span>
              <ToneButton variant="primary" size="sm" onClick={() => handleOpenChange(false)}>
                {isZh ? "完成" : "Done"}
              </ToneButton>
            </div>
          }
        >
          <div className="space-y-4">
            <div className="tone-no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {presets.map((p) => {
                const active = range.from === p.range.from && range.to === p.range.to && !draftStart;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      commitRange(p.range);
                      handleOpenChange(false);
                    }}
                    style={{
                      fontSize: "var(--tone-text-xs)",
                      backgroundColor: active ? "var(--tone-primary)" : "var(--tone-bg-subtle)",
                      color: active ? "var(--tone-ink-on-primary)" : "var(--tone-ink-secondary)",
                    }}
                    className="tone-focus tone-tap-highlight-none min-h-[36px] shrink-0 cursor-pointer rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] px-3 py-1.5 font-medium transition-colors"
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                aria-label={isZh ? "上个月" : "Previous month"}
                onClick={() => shiftMonth(-1)}
                className="tone-focus tone-touch-target tone-tap-highlight-none flex h-9 w-9 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <ChevronLeft size={16} />
              </button>
              <span
                style={{ fontSize: "var(--tone-text-xs)" }}
                className="text-[var(--tone-ink-muted)]"
              >
                {draftStart
                  ? isZh
                    ? "请选择结束日期"
                    : "Select end date"
                  : isZh
                    ? "点选起止日期"
                    : "Tap start & end dates"}
              </span>
              <button
                type="button"
                aria-label={isZh ? "下个月" : "Next month"}
                onClick={() => shiftMonth(1)}
                className="tone-focus tone-touch-target tone-tap-highlight-none flex h-9 w-9 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            {renderMonth(view.year, view.month, true)}
          </div>
        </ToneSheet>
      </>
    );
  }

  return (
    <TonePopover
      open={open}
      onOpenChange={handleOpenChange}
      align={align}
      className="max-w-[calc(100vw-24px)] p-0"
      trigger={triggerButton}
    >
      <div className="flex flex-col sm:flex-row">
        {/* Preset Rail */}
        <div className="flex flex-row gap-1 overflow-x-auto border-b border-[var(--tone-border)] p-2.5 sm:w-32 sm:flex-col sm:border-r sm:border-b-0">
          {presets.map((p) => {
            const active = range.from === p.range.from && range.to === p.range.to && !draftStart;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  commitRange(p.range);
                  handleOpenChange(false);
                }}
                style={{
                  fontSize: "var(--tone-text-xs)",
                  backgroundColor: active ? "var(--tone-bg-selected)" : "transparent",
                  color: active ? "var(--tone-ink)" : "var(--tone-ink-secondary)",
                }}
                className="tone-focus shrink-0 cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1.5 text-left font-medium transition-colors hover:bg-[var(--tone-bg-hover)]"
              >
                {p.label}
              </button>
            );
          })}
        </div>

        {/* Dual Calendar Grid */}
        <div className="p-3">
          <div className="mb-2 flex items-center justify-between">
            <button
              type="button"
              aria-label={isZh ? "上个月" : "Previous month"}
              onClick={() => shiftMonth(-1)}
              className="tone-focus tone-touch-target flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <ChevronLeft size={14} />
            </button>
            <span
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="text-[var(--tone-ink-muted)]"
            >
              {draftStart
                ? isZh
                  ? "请选择结束日期"
                  : "Select end date"
                : isZh
                  ? "点击起止日期"
                  : "Click start & end dates"}
            </span>
            <button
              type="button"
              aria-label={isZh ? "下个月" : "Next month"}
              onClick={() => shiftMonth(1)}
              className="tone-focus tone-touch-target flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <ChevronRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {renderMonth(view.year, view.month)}
            {renderMonth(secondMonth.year, secondMonth.month)}
          </div>
        </div>
      </div>
    </TonePopover>
  );
}

/* --- 2.5 ToneFilterBar (Linear-Style Structured Faceted Filter Bar) --- */

export type ToneFilterOperator = "is" | "is_not" | "contains" | "gt";

export interface ToneFilterFieldDef {
  id: string;
  label: string;
  operators?: ReadonlyArray<ToneFilterOperator>;
  options?: ReadonlyArray<{ value: string; label: string; dotColor?: string }>;
  placeholder?: string;
}

export interface ToneFilterRule {
  id: string;
  fieldId: string;
  operator: ToneFilterOperator;
  value: string;
}

export interface ToneSavedView {
  id: string;
  label: string;
  rules: ReadonlyArray<ToneFilterRule>;
}

export interface ToneFilterBarProps {
  fields: ReadonlyArray<ToneFilterFieldDef>;
  rules?: ReadonlyArray<ToneFilterRule>;
  defaultRules?: ReadonlyArray<ToneFilterRule>;
  onChange?: (rules: ToneFilterRule[]) => void;
  savedViews?: ReadonlyArray<ToneSavedView>;
  activeViewId?: string | null;
  onSelectView?: (view: ToneSavedView | null) => void;
  locale?: "zh" | "en";
  className?: string;
}

const OPERATOR_LABELS: Record<ToneFilterOperator, { zh: string; en: string }> = {
  is: { zh: "等于", en: "is" },
  is_not: { zh: "不等于", en: "is not" },
  contains: { zh: "包含", en: "contains" },
  gt: { zh: "大于", en: ">" },
};

export function ToneFilterBar({
  fields,
  rules: controlledRules,
  defaultRules = [],
  onChange,
  savedViews,
  activeViewId: controlledViewId,
  onSelectView,
  locale = "zh",
  className = "",
}: ToneFilterBarProps) {
  const isZh = locale === "zh";
  const [internalRules, setInternalRules] = React.useState<ToneFilterRule[]>([...defaultRules]);
  const [internalViewId, setInternalViewId] = React.useState<string | null>(null);
  const [addOpen, setAddOpen] = React.useState(false);
  const [draftFieldId, setDraftFieldId] = React.useState<string>(fields[0]?.id ?? "");
  const [draftOp, setDraftOp] = React.useState<ToneFilterOperator>("is");
  const [draftVal, setDraftVal] = React.useState("");

  const rules = controlledRules ?? internalRules;
  const activeViewId = controlledViewId !== undefined ? controlledViewId : internalViewId;

  const updateRules = React.useCallback(
    (next: ToneFilterRule[]) => {
      if (!controlledRules) setInternalRules(next);
      if (controlledViewId === undefined) setInternalViewId(null);
      onChange?.(next);
    },
    [controlledRules, controlledViewId, onChange]
  );

  const selectedField = fields.find((f) => f.id === draftFieldId) ?? fields[0];
  const allowedOps: ReadonlyArray<ToneFilterOperator> = selectedField?.operators ?? [
    "is",
    "is_not",
    "contains",
  ];

  const handleSelectField = (fieldId: string) => {
    setDraftFieldId(fieldId);
    const f = fields.find((item) => item.id === fieldId);
    const ops = f?.operators ?? ["is", "is_not", "contains"];
    setDraftOp(ops[0]);
    setDraftVal(f?.options?.[0]?.value ?? "");
  };

  const commitDraftRule = (explicitValue?: string) => {
    if (!selectedField) return;
    const val = (explicitValue ?? draftVal).trim();
    if (!val) return;
    const nextRule: ToneFilterRule = {
      id: `f-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      fieldId: selectedField.id,
      operator: draftOp,
      value: val,
    };
    updateRules([...rules, nextRule]);
    setDraftVal("");
    setAddOpen(false);
  };

  const cycleRuleOperator = (rule: ToneFilterRule) => {
    const field = fields.find((f) => f.id === rule.fieldId);
    const ops = field?.operators ?? (["is", "is_not", "contains", "gt"] as const);
    const idx = ops.indexOf(rule.operator);
    const nextOp = ops[(idx + 1) % ops.length];
    updateRules(rules.map((r) => (r.id === rule.id ? { ...r, operator: nextOp } : r)));
  };

  const updateRuleValue = (ruleId: string, nextVal: string) => {
    updateRules(rules.map((r) => (r.id === ruleId ? { ...r, value: nextVal } : r)));
  };

  const removeRule = (ruleId: string) => {
    updateRules(rules.filter((r) => r.id !== ruleId));
  };

  return (
    <div className={`space-y-2.5 ${className}`}>
      {/* Saved Views Strip */}
      {savedViews && savedViews.length > 0 && (
        <div className="tone-no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
          <span
            style={{ fontSize: "var(--tone-text-xs)" }}
            className="shrink-0 pr-1 text-[var(--tone-ink-faint)]"
          >
            {isZh ? "视图" : "Views"}
          </span>
          {savedViews.map((view) => {
            const active = activeViewId === view.id;
            return (
              <button
                key={view.id}
                type="button"
                onClick={() => {
                  if (active) {
                    if (controlledViewId === undefined) setInternalViewId(null);
                    onSelectView?.(null);
                    if (!controlledRules) setInternalRules([]);
                    onChange?.([]);
                  } else {
                    if (controlledViewId === undefined) setInternalViewId(view.id);
                    onSelectView?.(view);
                    if (!controlledRules) setInternalRules([...view.rules]);
                    onChange?.([...view.rules]);
                  }
                }}
                style={{
                  fontSize: "var(--tone-text-xs)",
                  backgroundColor: active ? "var(--tone-primary)" : "var(--tone-bg-surface)",
                  color: active ? "var(--tone-ink-on-primary)" : "var(--tone-ink-secondary)",
                  borderColor: active ? "var(--tone-primary)" : "var(--tone-border)",
                }}
                className="tone-focus tone-pressable inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border px-2.5 py-1 font-medium transition-colors hover:border-[var(--tone-border-hover)]"
              >
                <span>{view.label}</span>
                <span className="tone-tabular opacity-70">{view.rules.length}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Structured Filter Chips + Add Filter */}
      <div className="flex flex-wrap items-center gap-1.5">
        <AnimatePresence mode="popLayout" initial={false}>
          {rules.map((rule) => {
            const field = fields.find((f) => f.id === rule.fieldId);
            const opt = field?.options?.find((o) => o.value === rule.value);
            return (
              <motion.div
                key={rule.id}
                layout="position"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.12 } }}
                transition={TONE_SPRING_SNAPPY}
                style={{ fontSize: "var(--tone-text-xs)" }}
                className="inline-flex h-7 items-center overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
              >
                <span className="border-r border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2 py-1 font-medium text-[var(--tone-ink-secondary)]">
                  {field?.label ?? rule.fieldId}
                </span>
                <button
                  type="button"
                  onClick={() => cycleRuleOperator(rule)}
                  title={isZh ? "点击切换运算符" : "Click to cycle operator"}
                  className="tone-focus cursor-pointer border-r border-[var(--tone-border-subtle)] px-2 py-1 text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                >
                  {isZh ? OPERATOR_LABELS[rule.operator].zh : OPERATOR_LABELS[rule.operator].en}
                </button>
                {field?.options && field.options.length > 0 ? (
                  <TonePopover
                    align="start"
                    className="min-w-[140px] p-1"
                    trigger={
                      <button
                        type="button"
                        className="tone-focus inline-flex cursor-pointer items-center gap-1.5 px-2 py-1 font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
                      >
                        {opt?.dotColor && (
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: opt.dotColor }}
                          />
                        )}
                        <span>{opt?.label ?? rule.value}</span>
                      </button>
                    }
                  >
                    <div className="space-y-0.5">
                      {field.options.map((o) => (
                        <button
                          key={o.value}
                          type="button"
                          onClick={() => updateRuleValue(rule.id, o.value)}
                          className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1.5 text-left text-xs text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
                        >
                          <span className="inline-flex items-center gap-1.5">
                            {o.dotColor && (
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: o.dotColor }}
                              />
                            )}
                            <span>{o.label}</span>
                          </span>
                          {o.value === rule.value && <Check size={12} />}
                        </button>
                      ))}
                    </div>
                  </TonePopover>
                ) : (
                  <span className="px-2 py-1 font-medium text-[var(--tone-ink)]">{rule.value}</span>
                )}
                <button
                  type="button"
                  aria-label={isZh ? "移除筛选条件" : "Remove filter"}
                  onClick={() => removeRule(rule.id)}
                  className="tone-focus tone-touch-target flex h-full cursor-pointer items-center border-l border-[var(--tone-border-subtle)] px-1.5 text-[var(--tone-ink-faint)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                >
                  <X size={11} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Add Filter Popover */}
        <TonePopover
          open={addOpen}
          onOpenChange={(next) => {
            setAddOpen(next);
            if (next && fields[0] && !fields.some((f) => f.id === draftFieldId)) {
              handleSelectField(fields[0].id);
            }
          }}
          align="start"
          className="w-[272px] p-3"
          trigger={
            <ToneButton variant="outline" size="sm">
              <Filter size={12} />
              <span>{isZh ? "添加筛选" : "Add filter"}</span>
            </ToneButton>
          }
        >
          <div className="space-y-3">
            <div className="space-y-1.5">
              <div style={{ fontSize: "var(--tone-text-xs)" }} className="font-medium text-[var(--tone-ink-muted)]">
                {isZh ? "属性" : "Field"}
              </div>
              <div className="flex flex-wrap gap-1">
                {fields.map((f) => {
                  const active = f.id === selectedField?.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => handleSelectField(f.id)}
                      style={{
                        fontSize: "var(--tone-text-xs)",
                        backgroundColor: active ? "var(--tone-primary)" : "var(--tone-bg-subtle)",
                        color: active ? "var(--tone-ink-on-primary)" : "var(--tone-ink-secondary)",
                      }}
                      className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2 py-1 font-medium transition-colors"
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <div style={{ fontSize: "var(--tone-text-xs)" }} className="font-medium text-[var(--tone-ink-muted)]">
                {isZh ? "运算符" : "Operator"}
              </div>
              <div className="flex flex-wrap gap-1">
                {allowedOps.map((op) => {
                  const active = op === draftOp;
                  return (
                    <button
                      key={op}
                      type="button"
                      onClick={() => setDraftOp(op)}
                      style={{
                        fontSize: "var(--tone-text-xs)",
                        borderColor: active ? "var(--tone-primary)" : "var(--tone-border)",
                        backgroundColor: active ? "var(--tone-bg-selected)" : "var(--tone-bg-surface)",
                      }}
                      className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] border px-2 py-1 font-medium text-[var(--tone-ink)]"
                    >
                      {isZh ? OPERATOR_LABELS[op].zh : OPERATOR_LABELS[op].en}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <div style={{ fontSize: "var(--tone-text-xs)" }} className="font-medium text-[var(--tone-ink-muted)]">
                {isZh ? "值" : "Value"}
              </div>
              {selectedField?.options && selectedField.options.length > 0 ? (
                <div className="max-h-40 space-y-0.5 overflow-y-auto">
                  {selectedField.options.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => commitDraftRule(opt.value)}
                      className="tone-focus flex w-full cursor-pointer items-center gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1.5 text-left text-xs text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
                    >
                      {opt.dotColor && (
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: opt.dotColor }}
                        />
                      )}
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  <ToneInput
                    value={draftVal}
                    onChange={(e) => setDraftVal(e.target.value)}
                    placeholder={selectedField?.placeholder ?? (isZh ? "输入筛选值..." : "Enter value...")}
                    onKeyDown={(e) => {
                      if (e.nativeEvent.isComposing || e.keyCode === 229) return;
                      if (e.key === "Enter") {
                        e.preventDefault();
                        commitDraftRule();
                      }
                    }}
                  />
                  <ToneButton variant="primary" size="sm" onClick={() => commitDraftRule()}>
                    <Plus size={13} />
                  </ToneButton>
                </div>
              )}
            </div>
          </div>
        </TonePopover>

        {rules.length > 0 && (
          <ToneButton variant="ghost" size="sm" onClick={() => updateRules([])}>
            {isZh ? "清空筛选" : "Clear all"}
          </ToneButton>
        )}
      </div>
    </div>
  );
}

/* --- 2.6 ToneShortcutProvider + useToneShortcut + ToneShortcutSheet --- */

export interface ToneShortcutBinding {
  id: string;
  /** e.g. "mod+k", "shift+?", "g i", "t" */
  keys: string;
  label: string;
  group?: string;
  enabled?: boolean;
  allowInInput?: boolean;
  handler: (event: KeyboardEvent) => void;
}

interface RegisteredShortcutMeta {
  id: string;
  keys: string;
  label: string;
  group: string;
  enabled: boolean;
}

interface ShortcutContextValue {
  register: (binding: ToneShortcutBinding) => () => void;
  shortcuts: ReadonlyArray<RegisteredShortcutMeta>;
  sheetOpen: boolean;
  setSheetOpen: (open: boolean) => void;
  isMac: boolean;
}

const ShortcutContext = React.createContext<ShortcutContextValue | null>(null);

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (target.isContentEditable) return true;
  return Boolean(target.closest("[contenteditable='true'], [role='textbox']"));
}

function normalizeKeyToken(raw: string): string {
  const lower = raw.toLowerCase();
  if (lower === " ") return "space";
  if (lower === "escape") return "esc";
  return lower;
}

function matchSingleStroke(stroke: string, e: KeyboardEvent, isMac: boolean): boolean {
  const parts = stroke.toLowerCase().split("+").map((p) => p.trim()).filter(Boolean);
  let needMod = false;
  let needShift = false;
  let needAlt = false;
  let keyToken = "";

  for (const part of parts) {
    if (part === "mod" || part === "meta" || part === "cmd" || part === "ctrl") {
      needMod = true;
    } else if (part === "shift") {
      needShift = true;
    } else if (part === "alt" || part === "option") {
      needAlt = true;
    } else {
      keyToken = part;
    }
  }

  const hasMod = isMac ? e.metaKey : e.ctrlKey;
  if (needMod !== hasMod) return false;
  if (needAlt !== e.altKey) return false;

  const actualKey = normalizeKeyToken(e.key);
  if (keyToken === "?" && actualKey === "?") return true;
  if (needShift !== e.shiftKey) return false;
  return actualKey === keyToken;
}

export function formatToneShortcutTokens(keys: string, isMac: boolean): string[] {
  return keys
    .trim()
    .split(/\s+/)
    .flatMap((stroke, strokeIdx, arr) => {
      const tokens = stroke.split("+").map((t) => {
        const lower = t.toLowerCase();
        if (lower === "mod") return isMac ? "⌘" : "Ctrl";
        if (lower === "shift") return isMac ? "⇧" : "Shift";
        if (lower === "alt") return isMac ? "⌥" : "Alt";
        if (lower === "esc") return "Esc";
        if (lower === "enter") return "↵";
        return t.toUpperCase();
      });
      return strokeIdx < arr.length - 1 ? [...tokens, "then"] : tokens;
    });
}

export interface ToneShortcutProviderProps {
  children: React.ReactNode;
  /** Enable built-in `?` / `mod+/` toggle for ToneShortcutSheet (default true) */
  enableDefaultSheetShortcut?: boolean;
}

export function ToneShortcutProvider({
  children,
  enableDefaultSheetShortcut = true,
}: ToneShortcutProviderProps) {
  const bindingsRef = React.useRef<Map<string, ToneShortcutBinding>>(new Map());
  const chordBufferRef = React.useRef<{ key: string; ts: number } | null>(null);
  const [shortcuts, setShortcuts] = React.useState<RegisteredShortcutMeta[]>([]);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [isMac, setIsMac] = React.useState(true);

  React.useEffect(() => {
    if (typeof navigator === "undefined") return;
    setIsMac(/mac|iphone|ipad|ipod/i.test(navigator.platform || navigator.userAgent));
  }, []);

  const syncMeta = React.useCallback(() => {
    const list: RegisteredShortcutMeta[] = [];
    bindingsRef.current.forEach((b) => {
      list.push({
        id: b.id,
        keys: b.keys,
        label: b.label,
        group: b.group ?? "General",
        enabled: b.enabled !== false,
      });
    });
    setShortcuts(list);
  }, []);

  const register = React.useCallback(
    (binding: ToneShortcutBinding) => {
      const prev = bindingsRef.current.get(binding.id);
      bindingsRef.current.set(binding.id, binding);
      const metaChanged =
        !prev ||
        prev.keys !== binding.keys ||
        prev.label !== binding.label ||
        prev.group !== binding.group ||
        prev.enabled !== binding.enabled;
      if (metaChanged) syncMeta();

      return () => {
        if (bindingsRef.current.get(binding.id) === binding) {
          bindingsRef.current.delete(binding.id);
          syncMeta();
        }
      };
    },
    [syncMeta]
  );

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing || e.keyCode === 229) return;
      const inInput = isEditableElement(e.target);

      if (enableDefaultSheetShortcut && !inInput) {
        if (e.key === "?" || ((isMac ? e.metaKey : e.ctrlKey) && e.key === "/")) {
          e.preventDefault();
          setSheetOpen((v) => !v);
          return;
        }
      }

      const now = Date.now();
      const prevChord =
        chordBufferRef.current && now - chordBufferRef.current.ts <= 800
          ? chordBufferRef.current.key
          : null;

      let matched = false;
      for (const binding of bindingsRef.current.values()) {
        if (binding.enabled === false) continue;
        if (inInput && !binding.allowInInput) continue;

        const strokes = binding.keys.trim().split(/\s+/);
        if (strokes.length === 1) {
          if (matchSingleStroke(strokes[0], e, isMac)) {
            e.preventDefault();
            binding.handler(e);
            chordBufferRef.current = null;
            matched = true;
            break;
          }
        } else if (strokes.length === 2 && prevChord) {
          if (prevChord === strokes[0].toLowerCase() && matchSingleStroke(strokes[1], e, isMac)) {
            e.preventDefault();
            binding.handler(e);
            chordBufferRef.current = null;
            matched = true;
            break;
          }
        }
      }

      if (!matched && !inInput && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.length === 1) {
        chordBufferRef.current = { key: e.key.toLowerCase(), ts: now };
      } else if (!matched && e.key !== "Shift") {
        chordBufferRef.current = null;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [enableDefaultSheetShortcut, isMac]);

  const value = React.useMemo<ShortcutContextValue>(
    () => ({ register, shortcuts, sheetOpen, setSheetOpen, isMac }),
    [register, shortcuts, sheetOpen, isMac]
  );

  return <ShortcutContext.Provider value={value}>{children}</ShortcutContext.Provider>;
}

export function useToneShortcutRegistry() {
  const ctx = React.useContext(ShortcutContext);
  if (!ctx) {
    return {
      shortcuts: [] as ReadonlyArray<RegisteredShortcutMeta>,
      sheetOpen: false,
      setSheetOpen: () => {},
      isMac: true,
    };
  }
  return {
    shortcuts: ctx.shortcuts,
    sheetOpen: ctx.sheetOpen,
    setSheetOpen: ctx.setSheetOpen,
    isMac: ctx.isMac,
  };
}

export function useToneShortcut(binding: ToneShortcutBinding): void {
  const ctx = React.useContext(ShortcutContext);
  const handlerRef = React.useRef(binding.handler);
  handlerRef.current = binding.handler;

  React.useEffect(() => {
    if (!ctx) return;
    return ctx.register({
      ...binding,
      handler: (ev) => handlerRef.current(ev),
    });
  }, [ctx, binding.id, binding.keys, binding.label, binding.group, binding.enabled, binding.allowInInput]);
}

export interface ToneShortcutSheetProps {
  open?: boolean;
  onClose?: () => void;
  extraShortcuts?: ReadonlyArray<{ id: string; keys: string; label: string; group?: string }>;
  locale?: "zh" | "en";
}

export function ToneShortcutSheet({
  open: controlledOpen,
  onClose,
  extraShortcuts = [],
  locale = "zh",
}: ToneShortcutSheetProps) {
  const isZh = locale === "zh";
  const { shortcuts, sheetOpen, setSheetOpen, isMac } = useToneShortcutRegistry();
  const [query, setQuery] = React.useState("");

  const isOpen = controlledOpen !== undefined ? controlledOpen : sheetOpen;
  const handleClose = () => {
    if (onClose) onClose();
    else setSheetOpen(false);
  };

  const merged = React.useMemo(() => {
    const map = new Map<string, { id: string; keys: string; label: string; group: string }>();
    for (const s of shortcuts) {
      if (s.enabled) map.set(s.id, { id: s.id, keys: s.keys, label: s.label, group: s.group });
    }
    for (const s of extraShortcuts) {
      map.set(s.id, { id: s.id, keys: s.keys, label: s.label, group: s.group ?? (isZh ? "通用" : "General") });
    }
    if (!map.has("tone-sheet-toggle")) {
      map.set("tone-sheet-toggle", {
        id: "tone-sheet-toggle",
        keys: "shift+?",
        label: isZh ? "打开快捷键速查表" : "Toggle shortcuts sheet",
        group: isZh ? "系统" : "System",
      });
    }
    return [...map.values()];
  }, [shortcuts, extraShortcuts, isZh]);

  const grouped = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const groups = new Map<string, Array<{ id: string; keys: string; label: string }>>();
    for (const item of merged) {
      if (q && !`${item.label} ${item.keys} ${item.group}`.toLowerCase().includes(q)) continue;
      const list = groups.get(item.group) ?? [];
      list.push(item);
      groups.set(item.group, list);
    }
    return [...groups.entries()];
  }, [merged, query]);

  return (
    <ToneDialog
      open={isOpen}
      onClose={handleClose}
      maxWidth="md"
      title={isZh ? "键盘快捷键" : "Keyboard Shortcuts"}
      description={
        isZh
          ? "输入框聚焦时自动静默 · 按 ? 或 ⌘/ 随时唤起"
          : "Silenced inside text inputs · Press ? or ⌘/ anytime"
      }
    >
      <div className="space-y-4">
        <ToneInput
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          clearable
          onClear={() => setQuery("")}
          leadingIcon={<Search size={14} />}
          placeholder={isZh ? "搜索快捷键或动作..." : "Filter shortcuts..."}
        />

        <div className="max-h-[340px] space-y-4 overflow-y-auto pr-1">
          {grouped.length === 0 ? (
            <div
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="py-6 text-center text-[var(--tone-ink-muted)]"
            >
              {isZh ? "未找到匹配的快捷键" : "No matching shortcuts"}
            </div>
          ) : (
            grouped.map(([group, items]) => (
              <div key={group} className="space-y-1.5">
                <div
                  style={{ fontSize: "var(--tone-text-xs)" }}
                  className="font-semibold tracking-[0.04em] text-[var(--tone-ink-faint)] uppercase"
                >
                  {group}
                </div>
                <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
                  {items.map((item) => {
                    const tokens = formatToneShortcutTokens(item.keys, isMac);
                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 px-3 py-2"
                      >
                        <span
                          style={{ fontSize: "var(--tone-text-sm)" }}
                          className="text-[var(--tone-ink)]"
                        >
                          {item.label}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1">
                          {tokens.map((tok, idx) =>
                            tok === "then" ? (
                              <span
                                key={`${tok}-${idx}`}
                                style={{ fontSize: "var(--tone-text-2xs)" }}
                                className="px-0.5 text-[var(--tone-ink-faint)]"
                              >
                                {isZh ? "后" : "then"}
                              </span>
                            ) : (
                              <ToneKbd key={`${tok}-${idx}`}>{tok}</ToneKbd>
                            )
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </ToneDialog>
  );
}

/* ==========================================================================
 * 3. Pure-Neutral Data Visualization 4-Piece Suite (SVG + motion/react)
 *    100% --tone-chart-1..5 driven · Zero External Chart Deps · All .tone-tabular
 * ========================================================================== */

interface Point2D {
  x: number;
  y: number;
}

function buildSmoothPath(points: ReadonlyArray<Point2D>, smooth: boolean): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  if (!smooth || points.length === 2) {
    return points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(" ");
  }

  // Monotone Hermite spline (Fritsch-Carlson) for smooth, zero-overshoot curves
  const n = points.length;
  const dx: number[] = [];
  const dy: number[] = [];
  const slopes: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    dx[i] = points[i + 1].x - points[i].x;
    dy[i] = points[i + 1].y - points[i].y;
    slopes[i] = dx[i] !== 0 ? dy[i] / dx[i] : 0;
  }

  const tangents: number[] = new Array(n).fill(0);
  tangents[0] = slopes[0];
  tangents[n - 1] = slopes[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (slopes[i - 1] * slopes[i] <= 0) {
      tangents[i] = 0;
    } else {
      tangents[i] = (slopes[i - 1] + slopes[i]) / 2;
    }
  }

  let d = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < n - 1; i++) {
    const seg = dx[i] / 3;
    const cp1x = points[i].x + seg;
    const cp1y = points[i].y + tangents[i] * seg;
    const cp2x = points[i + 1].x - seg;
    const cp2y = points[i + 1].y - tangents[i + 1] * seg;
    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${points[i + 1].x.toFixed(2)} ${points[i + 1].y.toFixed(2)}`;
  }
  return d;
}

/* --- 3.1 ToneLineAreaChart --- */

export interface ToneChartSeries {
  id: string;
  label: string;
  data: ReadonlyArray<number>;
  colorVar?: string;
  area?: boolean;
  dashed?: boolean;
}

export interface ToneLineAreaChartProps {
  labels: ReadonlyArray<string>;
  series: ReadonlyArray<ToneChartSeries>;
  height?: number;
  valueFormatter?: (value: number) => string;
  showGrid?: boolean;
  showLegend?: boolean;
  smooth?: boolean;
  className?: string;
}

export function ToneLineAreaChart({
  labels,
  series,
  height = 224,
  valueFormatter = (v) => v.toLocaleString(),
  showGrid = true,
  showLegend = true,
  smooth = true,
  className = "",
}: ToneLineAreaChartProps) {
  const uid = React.useId().replace(/:/g, "");
  const reduced = useReducedMotion();
  const wrapRef = React.useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = React.useState(560);
  const [hoverIdx, setHoverIdx] = React.useState<number | null>(null);
  const [hiddenIds, setHiddenIds] = React.useState<Set<string>>(() => new Set());

  React.useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const nextW = Math.floor(entries[0]?.contentRect.width ?? 560);
      if (nextW > 0) setWidth(nextW);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const visibleSeries = series.filter((s) => !hiddenIds.has(s.id));
  const padTop = 14;
  const padRight = 14;
  const padBottom = 28;
  const padLeft = 44;
  const plotW = Math.max(80, width - padLeft - padRight);
  const plotH = Math.max(80, height - padTop - padBottom);

  const { minVal, maxVal } = React.useMemo(() => {
    const all = visibleSeries.flatMap((s) => s.data);
    if (all.length === 0) return { minVal: 0, maxVal: 100 };
    const rawMax = Math.max(...all);
    const rawMin = Math.min(0, ...all);
    const span = rawMax - rawMin || 1;
    return { minVal: rawMin, maxVal: rawMax + span * 0.1 };
  }, [visibleSeries]);

  const xCount = Math.max(1, labels.length);
  const getX = (i: number) =>
    xCount <= 1 ? padLeft + plotW / 2 : padLeft + (i / (xCount - 1)) * plotW;
  const getY = (val: number) =>
    padTop + plotH - ((val - minVal) / (maxVal - minVal || 1)) * plotH;

  const yTicks = [0, 0.33, 0.66, 1].map((t) => minVal + (maxVal - minVal) * t);

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left - padLeft;
    if (relX < -12 || relX > plotW + 12 || labels.length === 0) {
      setHoverIdx(null);
      return;
    }
    const idx = Math.round((Math.max(0, Math.min(plotW, relX)) / plotW) * (labels.length - 1));
    setHoverIdx(Math.max(0, Math.min(labels.length - 1, idx)));
  };

  const toggleSeries = (id: string) => {
    setHiddenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else if (series.length - next.size > 1) next.add(id);
      return next;
    });
  };

  const labelStep = Math.max(1, Math.ceil(labels.length / Math.max(3, Math.floor(plotW / 72))));
  const hoverX = hoverIdx !== null ? getX(hoverIdx) : null;
  const tooltipOnRight = hoverX !== null && hoverX < padLeft + plotW * 0.62;

  return (
    <div className={`space-y-3 ${className}`}>
      {showLegend && series.length > 0 && (
        <div className="flex flex-wrap items-center gap-3">
          {series.map((s, idx) => {
            const hidden = hiddenIds.has(s.id);
            const color = getChartColorVar(idx, s.colorVar);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => toggleSeries(s.id)}
                className="tone-focus inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 transition-opacity hover:bg-[var(--tone-bg-hover)]"
                style={{ opacity: hidden ? 0.42 : 1, fontSize: "var(--tone-text-xs)" }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: color }}
                />
                <span className="font-medium text-[var(--tone-ink-secondary)]">{s.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <div ref={wrapRef} className="relative w-full select-none">
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          className="block w-full overflow-visible"
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setHoverIdx(null)}
          role="img"
          aria-label="Line and area chart"
        >
          <defs>
            {series.map((s, idx) => {
              const color = getChartColorVar(idx, s.colorVar);
              return (
                <linearGradient
                  key={s.id}
                  id={`tone-area-${uid}-${idx}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0%" stopColor={color} stopOpacity={0.14} />
                  <stop offset="100%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              );
            })}
          </defs>

          {/* Horizontal Grid Lines & Y-Axis Ticks */}
          {yTicks.map((tick, idx) => {
            const y = getY(tick);
            return (
              <g key={idx}>
                {showGrid && (
                  <line
                    x1={padLeft}
                    y1={y}
                    x2={padLeft + plotW}
                    y2={y}
                    stroke="var(--tone-border-subtle)"
                    strokeWidth={1}
                  />
                )}
                <text
                  x={padLeft - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  fill="var(--tone-ink-faint)"
                  fontSize="11"
                  className="tone-tabular"
                >
                  {tick >= 1000 ? `${(tick / 1000).toFixed(tick >= 10000 ? 0 : 1)}k` : Math.round(tick)}
                </text>
              </g>
            );
          })}

          {/* X-Axis Labels */}
          {labels.map((lbl, idx) => {
            if (idx % labelStep !== 0 && idx !== labels.length - 1) return null;
            return (
              <text
                key={`${lbl}-${idx}`}
                x={getX(idx)}
                y={height - 6}
                textAnchor={idx === 0 ? "start" : idx === labels.length - 1 ? "end" : "middle"}
                fill="var(--tone-ink-faint)"
                fontSize="11"
                className="tone-tabular"
              >
                {lbl}
              </text>
            );
          })}

          {/* Area Fills + Curves */}
          {series.map((s, idx) => {
            if (hiddenIds.has(s.id) || s.data.length === 0) return null;
            const color = getChartColorVar(idx, s.colorVar);
            const pts = s.data.map((v, i) => ({ x: getX(i), y: getY(v) }));
            const linePath = buildSmoothPath(pts, smooth);
            const baseY = padTop + plotH;
            const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(2)} ${baseY} L ${pts[0].x.toFixed(2)} ${baseY} Z`;

            return (
              <g key={s.id}>
                {s.area && (
                  <motion.path
                    d={areaPath}
                    fill={`url(#tone-area-${uid}-${idx})`}
                    initial={reduced ? { opacity: 1 } : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.45, ease: TONE_EASE_OUT }}
                  />
                )}
                <motion.path
                  d={linePath}
                  fill="none"
                  stroke={color}
                  strokeWidth={idx === 0 ? 2 : 1.75}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={s.dashed ? "4 4" : undefined}
                  initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.65, ease: TONE_EASE_OUT, delay: idx * 0.06 }}
                />
              </g>
            );
          })}

          {/* Interactive Crosshair & Active Dots */}
          {hoverIdx !== null && hoverX !== null && (
            <g>
              <line
                x1={hoverX}
                y1={padTop}
                x2={hoverX}
                y2={padTop + plotH}
                stroke="var(--tone-border-strong)"
                strokeWidth={1}
                strokeDasharray="3 3"
              />
              {series.map((s, idx) => {
                if (hiddenIds.has(s.id)) return null;
                const val = s.data[hoverIdx];
                if (val === undefined) return null;
                const color = getChartColorVar(idx, s.colorVar);
                return (
                  <circle
                    key={s.id}
                    cx={hoverX}
                    cy={getY(val)}
                    r={4}
                    fill="var(--tone-bg-surface)"
                    stroke={color}
                    strokeWidth={2}
                  />
                );
              })}
            </g>
          )}
        </svg>

        {/* Floating Crosshair Tooltip */}
        <AnimatePresence>
          {hoverIdx !== null && hoverX !== null && (
            <motion.div
              key="chart-tip"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 2, transition: { duration: 0.1 } }}
              transition={{ duration: 0.12, ease: TONE_EASE_OUT }}
              style={{
                left: tooltipOnRight ? Math.min(width - 168, hoverX + 12) : Math.max(8, hoverX - 168),
                top: 10,
                fontSize: "var(--tone-text-xs)",
              }}
              className="pointer-events-none absolute z-20 w-[156px] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-popover)] p-2.5 shadow-[var(--tone-shadow-md)]"
            >
              <div className="mb-1.5 font-medium text-[var(--tone-ink-muted)]">
                {labels[hoverIdx]}
              </div>
              <div className="space-y-1">
                {series.map((s, idx) => {
                  if (hiddenIds.has(s.id)) return null;
                  const val = s.data[hoverIdx];
                  if (val === undefined) return null;
                  return (
                    <div key={s.id} className="flex items-center justify-between gap-2">
                      <span className="inline-flex min-w-0 items-center gap-1.5 truncate text-[var(--tone-ink-secondary)]">
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: getChartColorVar(idx, s.colorVar) }}
                        />
                        <span className="truncate">{s.label}</span>
                      </span>
                      <span className="tone-tabular shrink-0 font-semibold text-[var(--tone-ink)]">
                        {valueFormatter(val)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* --- 3.2 ToneSparkline --- */

export interface ToneSparklineProps {
  data: ReadonlyArray<number>;
  width?: number;
  height?: number;
  colorVar?: string;
  variant?: "line" | "area" | "bars";
  showEndDot?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function ToneSparkline({
  data,
  width = 84,
  height = 28,
  colorVar = "var(--tone-chart-1)",
  variant = "area",
  showEndDot = true,
  ariaLabel = "Trend sparkline",
  className = "",
}: ToneSparklineProps) {
  const uid = React.useId().replace(/:/g, "");
  const reduced = useReducedMotion();

  if (data.length === 0) return null;

  const minVal = Math.min(...data);
  const maxVal = Math.max(...data);
  const span = maxVal - minVal || 1;
  const padX = 4;
  const padY = 4;
  const innerW = Math.max(8, width - padX * 2);
  const innerH = Math.max(8, height - padY * 2);

  if (variant === "bars") {
    const gap = 2;
    const barW = Math.max(2, (innerW - gap * (data.length - 1)) / data.length);
    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className={`shrink-0 overflow-visible ${className}`}
        role="img"
        aria-label={ariaLabel}
      >
        {data.map((v, i) => {
          const norm = (v - minVal) / span;
          const h = Math.max(3, norm * innerH);
          const isLast = i === data.length - 1;
          return (
            <motion.rect
              key={i}
              x={padX + i * (barW + gap)}
              y={height - padY - h}
              width={barW}
              height={h}
              rx={1.25}
              fill={isLast ? colorVar : "var(--tone-chart-3)"}
              initial={reduced ? undefined : { scaleY: 0 }}
              animate={{ scaleY: 1 }}
              style={{ transformOrigin: "bottom" }}
              transition={{ duration: 0.35, delay: i * 0.025, ease: TONE_EASE_OUT }}
            />
          );
        })}
      </svg>
    );
  }

  const pts = data.map((v, i) => ({
    x: padX + (data.length <= 1 ? innerW / 2 : (i / (data.length - 1)) * innerW),
    y: padY + innerH - ((v - minVal) / span) * innerH,
  }));
  const linePath = buildSmoothPath(pts, true);
  const lastPt = pts[pts.length - 1];
  const areaPath = `${linePath} L ${lastPt.x.toFixed(2)} ${height - padY} L ${pts[0].x.toFixed(2)} ${height - padY} Z`;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={`shrink-0 overflow-visible ${className}`}
      role="img"
      aria-label={ariaLabel}
    >
      {variant === "area" && (
        <defs>
          <linearGradient id={`tone-spark-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={colorVar} stopOpacity={0.18} />
            <stop offset="100%" stopColor={colorVar} stopOpacity={0} />
          </linearGradient>
        </defs>
      )}
      {variant === "area" && <path d={areaPath} fill={`url(#tone-spark-${uid})`} />}
      <motion.path
        d={linePath}
        fill="none"
        stroke={colorVar}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, ease: TONE_EASE_OUT }}
      />
      {showEndDot && (
        <g>
          {!reduced && (
            <motion.circle
              cx={lastPt.x}
              cy={lastPt.y}
              r={4.5}
              fill={colorVar}
              initial={{ opacity: 0.35, scale: 0.7 }}
              animate={{ opacity: [0.35, 0, 0.35], scale: [0.7, 1.55, 0.7] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: `${lastPt.x}px ${lastPt.y}px` }}
            />
          )}
          <circle
            cx={lastPt.x}
            cy={lastPt.y}
            r={2.4}
            fill={colorVar}
            stroke="var(--tone-bg-surface)"
            strokeWidth={1.2}
          />
        </g>
      )}
    </svg>
  );
}

/* --- 3.3 ToneDonutChart --- */

export interface ToneDonutSegment {
  id: string;
  label: string;
  value: number;
  colorVar?: string;
}

export interface ToneDonutChartProps {
  segments: ReadonlyArray<ToneDonutSegment>;
  size?: number;
  thickness?: number;
  centerLabel?: string;
  centerValue?: string;
  valueFormatter?: (value: number) => string;
  showLegend?: boolean;
  className?: string;
}

export function ToneDonutChart({
  segments,
  size = 164,
  thickness = 18,
  centerLabel,
  centerValue,
  valueFormatter = (v) => v.toLocaleString(),
  showLegend = true,
  className = "",
}: ToneDonutChartProps) {
  const reduced = useReducedMotion();
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);

  const total = React.useMemo(
    () => segments.reduce((acc, s) => acc + Math.max(0, s.value), 0),
    [segments]
  );

  const radius = (size - thickness - 6) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;
  const gapLen = segments.length > 1 ? 3 : 0;

  let cumulative = 0;
  const arcs = segments.map((seg, idx) => {
    const share = total > 0 ? Math.max(0, seg.value) / total : 0;
    const rawLen = share * circumference;
    const drawLen = Math.max(0, rawLen - gapLen);
    const offset = -cumulative;
    cumulative += rawLen;
    return {
      ...seg,
      share,
      drawLen,
      offset,
      color: getChartColorVar(idx, seg.colorVar),
    };
  });

  const activeSeg = arcs.find((a) => a.id === hoveredId) ?? null;

  return (
    <div className={`flex flex-col items-center gap-5 sm:flex-row sm:items-center ${className}`}>
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90 overflow-visible"
          role="img"
          aria-label="Donut breakdown chart"
        >
          {/* Subtle neutral track */}
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="var(--tone-bg-muted)"
            strokeWidth={thickness}
          />
          {arcs.map((arc) => {
            const isHovered = hoveredId === arc.id;
            const dimmed = hoveredId !== null && !isHovered;
            return (
              <motion.circle
                key={arc.id}
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke={arc.color}
                strokeWidth={isHovered ? thickness + 2.5 : thickness}
                strokeDasharray={`${arc.drawLen} ${circumference}`}
                initial={
                  reduced
                    ? { strokeDashoffset: arc.offset, opacity: 1 }
                    : { strokeDashoffset: circumference, opacity: 0.2 }
                }
                animate={{
                  strokeDashoffset: arc.offset,
                  opacity: dimmed ? 0.35 : 1,
                }}
                transition={TONE_SPRING_GENTLE}
                onMouseEnter={() => setHoveredId(arc.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="cursor-pointer"
              />
            );
          })}
        </svg>

        {/* Centered Bold Sans KPI */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-3 text-center">
          <span
            style={{ fontSize: "var(--tone-text-xl)" }}
            className="tone-tabular font-semibold tracking-[-0.02em] text-[var(--tone-ink)]"
          >
            {activeSeg ? valueFormatter(activeSeg.value) : centerValue ?? valueFormatter(total)}
          </span>
          <span
            style={{ fontSize: "var(--tone-text-xs)" }}
            className="mt-0.5 max-w-full truncate text-[var(--tone-ink-muted)]"
          >
            {activeSeg
              ? `${activeSeg.label} · ${Math.round(activeSeg.share * 100)}%`
              : centerLabel ?? ""}
          </span>
        </div>
      </div>

      {showLegend && (
        <div className="w-full min-w-0 flex-1 space-y-1.5">
          {arcs.map((arc) => {
            const isHovered = hoveredId === arc.id;
            return (
              <div
                key={arc.id}
                onMouseEnter={() => setHoveredId(arc.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  backgroundColor: isHovered ? "var(--tone-bg-hover)" : "transparent",
                  fontSize: "var(--tone-text-sm)",
                }}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-[var(--tone-radius-md)] px-2.5 py-1.5 transition-colors"
              >
                <span className="inline-flex min-w-0 items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: arc.color }}
                  />
                  <span className="truncate font-medium text-[var(--tone-ink)]">{arc.label}</span>
                </span>
                <span className="tone-tabular inline-flex shrink-0 items-center gap-2 text-[var(--tone-ink-secondary)]">
                  <span className="font-semibold text-[var(--tone-ink)]">
                    {valueFormatter(arc.value)}
                  </span>
                  <span
                    style={{ fontSize: "var(--tone-text-xs)" }}
                    className="w-9 text-right text-[var(--tone-ink-faint)]"
                  >
                    {Math.round(arc.share * 100)}%
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* --- 3.4 ToneHeatmapGrid --- */

export interface ToneHeatmapCell {
  date: string; // YYYY-MM-DD
  count: number;
  label?: string;
}

export interface ToneHeatmapGridProps {
  data: ReadonlyArray<ToneHeatmapCell>;
  unitLabel?: string;
  locale?: "zh" | "en";
  className?: string;
}

const HEATMAP_OPACITIES = [0, 0.16, 0.36, 0.64, 0.94] as const;

export function ToneHeatmapGrid({
  data,
  unitLabel,
  locale = "zh",
  className = "",
}: ToneHeatmapGridProps) {
  const isZh = locale === "zh";
  const [hovered, setHovered] = React.useState<{ cell: ToneHeatmapCell; idx: number } | null>(null);

  const maxCount = React.useMemo(
    () => Math.max(1, ...data.map((d) => d.count)),
    [data]
  );

  const getLevel = (count: number): 0 | 1 | 2 | 3 | 4 => {
    if (count <= 0) return 0;
    const ratio = count / maxCount;
    if (ratio <= 0.25) return 1;
    if (ratio <= 0.5) return 2;
    if (ratio <= 0.78) return 3;
    return 4;
  };

  const columns = React.useMemo(() => {
    const cols: ToneHeatmapCell[][] = [];
    for (let i = 0; i < data.length; i += 7) {
      cols.push(data.slice(i, i + 7));
    }
    return cols;
  }, [data]);

  const totalCount = React.useMemo(
    () => data.reduce((sum, d) => sum + d.count, 0),
    [data]
  );

  const unit = unitLabel ?? (isZh ? "次活动" : "events");

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          style={{ fontSize: "var(--tone-text-sm)" }}
          className="tone-tabular text-[var(--tone-ink-secondary)]"
        >
          {hovered ? (
            <span>
              <strong className="font-semibold text-[var(--tone-ink)]">
                {hovered.cell.count} {unit}
              </strong>{" "}
              <span className="text-[var(--tone-ink-faint)]">·</span>{" "}
              <span style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}>
                {hovered.cell.date}
              </span>
              {hovered.cell.label ? ` · ${hovered.cell.label}` : ""}
            </span>
          ) : (
            <span>
              <strong className="font-semibold text-[var(--tone-ink)]">
                {totalCount.toLocaleString()}
              </strong>{" "}
              {unit}
            </span>
          )}
        </div>

        <div
          style={{ fontSize: "var(--tone-text-2xs)" }}
          className="inline-flex items-center gap-1 text-[var(--tone-ink-faint)]"
        >
          <span>{isZh ? "少" : "Less"}</span>
          {HEATMAP_OPACITIES.map((op, lvl) => (
            <span
              key={lvl}
              className="relative h-2.5 w-2.5 overflow-hidden rounded-[2px] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-muted)]"
            >
              {op > 0 && (
                <span
                  className="absolute inset-0"
                  style={{ backgroundColor: "var(--tone-chart-1)", opacity: op }}
                />
              )}
            </span>
          ))}
          <span>{isZh ? "多" : "More"}</span>
        </div>
      </div>

      <div className="tone-no-scrollbar overflow-x-auto pb-1">
        <div className="inline-flex gap-1" role="grid" aria-label="Activity heatmap">
          {columns.map((week, wIdx) => (
            <div key={wIdx} className="flex flex-col gap-1" role="row">
              {week.map((cell, dIdx) => {
                const lvl = getLevel(cell.count);
                const cellIdx = wIdx * 7 + dIdx;
                const isActive = hovered?.idx === cellIdx;
                return (
                  <button
                    key={cell.date}
                    type="button"
                    role="gridcell"
                    aria-label={`${cell.date}: ${cell.count} ${unit}`}
                    onMouseEnter={() => setHovered({ cell, idx: cellIdx })}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered({ cell, idx: cellIdx })}
                    onBlur={() => setHovered(null)}
                    className="tone-focus relative h-3 w-3 cursor-pointer overflow-hidden rounded-[3px] border bg-[var(--tone-bg-muted)] transition-transform"
                    style={{
                      borderColor: isActive ? "var(--tone-ink)" : "var(--tone-border-subtle)",
                      transform: isActive ? "scale(1.18)" : "scale(1)",
                    }}
                  >
                    {lvl > 0 && (
                      <span
                        className="absolute inset-0"
                        style={{
                          backgroundColor: "var(--tone-chart-1)",
                          opacity: HEATMAP_OPACITIES[lvl],
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 4. AI-Native / Agent Production 6-Piece Suite
 *    ToneReasoningPanel, ToneCitationChip + ToneSourcesBar, ToneDiffViewer,
 *    ToneAgentTree, ToneTokenMeter, ToneAgentPlanCard
 * ========================================================================== */

/* --- 4.1 ToneReasoningPanel --- */

export interface ToneReasoningPanelProps {
  status: "thinking" | "done";
  title?: string;
  durationSec?: number;
  steps?: ReadonlyArray<string>;
  content?: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneReasoningPanel({
  status,
  title,
  durationSec = 0,
  steps,
  content,
  defaultOpen,
  open: controlledOpen,
  onOpenChange,
  locale = "zh",
  className = "",
}: ToneReasoningPanelProps) {
  const isZh = locale === "zh";
  const [internalOpen, setInternalOpen] = React.useState<boolean>(
    defaultOpen ?? status === "thinking"
  );
  const [elapsed, setElapsed] = React.useState<number>(durationSec);
  const prevStatusRef = React.useRef(status);

  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = (next: boolean) => {
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  React.useEffect(() => {
    setElapsed(durationSec);
  }, [durationSec, status]);

  React.useEffect(() => {
    if (status !== "thinking") return;
    const start = Date.now() - durationSec * 1000;
    const timer = window.setInterval(() => {
      setElapsed(Math.max(0.1, (Date.now() - start) / 1000));
    }, 100);
    return () => window.clearInterval(timer);
  }, [status, durationSec]);

  React.useEffect(() => {
    const prev = prevStatusRef.current;
    prevStatusRef.current = status;
    if (controlledOpen !== undefined) return;
    if (status === "thinking" && prev !== "thinking") {
      setInternalOpen(true);
    } else if (status === "done" && prev === "thinking") {
      const t = window.setTimeout(() => setInternalOpen(false), 240);
      return () => window.clearTimeout(t);
    }
  }, [status, controlledOpen]);

  const headerLabel =
    title ??
    (status === "thinking"
      ? isZh
        ? `深度推理中 · ${elapsed.toFixed(1)}s`
        : `Reasoning · ${elapsed.toFixed(1)}s`
      : isZh
        ? `已思考 ${elapsed.toFixed(1)} 秒`
        : `Thought for ${elapsed.toFixed(1)}s`);

  return (
    <div
      className={`rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] ${className}`}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setOpen(!isOpen)}
        className="tone-focus flex w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5 text-left"
      >
        <div className="flex min-w-0 items-center gap-2">
          {status === "thinking" ? (
            <Sparkles size={14} className="shrink-0 text-[var(--tone-ink)]" />
          ) : (
            <Check size={14} className="shrink-0 text-[var(--tone-ink-muted)]" />
          )}
          <span
            style={{ fontSize: "var(--tone-text-sm)" }}
            className={`tone-tabular truncate font-medium ${
              status === "thinking" ? "tone-shimmer-text" : "text-[var(--tone-ink-secondary)]"
            }`}
          >
            {headerLabel}
          </span>
        </div>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={TONE_SPRING_SNAPPY}
          className="shrink-0 text-[var(--tone-ink-faint)]"
        >
          <ChevronDown size={14} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="reasoning-body"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: TONE_EASE_OUT }}
            className="overflow-hidden border-t border-[var(--tone-border-subtle)]"
          >
            <div className="px-4 py-3">
              <div className="space-y-2 border-l-2 border-[var(--tone-border)] pl-3.5">
                {steps && steps.length > 0 && (
                  <ol className="space-y-1.5">
                    {steps.map((step, idx) => (
                      <li
                        key={idx}
                        style={{ fontSize: "var(--tone-text-xs)" }}
                        className="leading-relaxed text-[var(--tone-ink-muted)]"
                      >
                        <span className="tone-tabular mr-1.5 text-[var(--tone-ink-faint)]">
                          {String(idx + 1).padStart(2, "0")}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                )}
                {content && (
                  <div
                    style={{ fontSize: "var(--tone-text-xs)" }}
                    className="leading-relaxed text-[var(--tone-ink-muted)]"
                  >
                    {content}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* --- 4.2 ToneCitationChip + ToneSourcesBar --- */

export interface ToneCitationSource {
  id: string;
  index: number;
  title: string;
  domain: string;
  url?: string;
  excerpt: string;
  confidence?: number;
  publishedAt?: string;
}

export interface ToneCitationChipProps {
  source: ToneCitationSource;
  showDomain?: boolean;
  onSelect?: (source: ToneCitationSource) => void;
  className?: string;
}

export function ToneCitationChip({
  source,
  showDomain = false,
  onSelect,
  className = "",
}: ToneCitationChipProps) {
  return (
    <ToneHoverCard
      side="top"
      align="start"
      className="w-72"
      trigger={
        <button
          type="button"
          onClick={() => onSelect?.(source)}
          style={{ fontSize: "var(--tone-text-2xs)" }}
          className={`tone-focus tone-tabular mx-0.5 inline-flex h-[18px] cursor-pointer items-center gap-1 rounded-[var(--tone-radius-xs)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 font-semibold text-[var(--tone-ink-secondary)] align-baseline transition-colors hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)] ${className}`}
        >
          <span>[{source.index}]</span>
          {showDomain && <span className="max-w-[90px] truncate font-normal">{source.domain}</span>}
        </button>
      }
    >
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="line-clamp-2 font-semibold text-[var(--tone-ink)]"
            >
              {source.title}
            </div>
            <div
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
              className="mt-0.5 truncate text-[var(--tone-ink-faint)]"
            >
              {source.domain}
              {source.publishedAt ? ` · ${source.publishedAt}` : ""}
            </div>
          </div>
          {source.url && (
            <a
              href={source.url}
              target="_blank"
              rel="noreferrer"
              aria-label={source.title}
              className="tone-focus shrink-0 rounded-[var(--tone-radius-xs)] p-1 text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <ArrowUpRight size={13} />
            </a>
          )}
        </div>
        <p
          style={{ fontSize: "var(--tone-text-xs)" }}
          className="line-clamp-3 border-l-2 border-[var(--tone-border)] pl-2.5 leading-relaxed text-[var(--tone-ink-secondary)]"
        >
          {source.excerpt}
        </p>
        {source.confidence !== undefined && (
          <div
            style={{ fontSize: "var(--tone-text-2xs)" }}
            className="tone-tabular flex items-center justify-between text-[var(--tone-ink-faint)]"
          >
            <span>Source #{source.index}</span>
            <span>Match {source.confidence}%</span>
          </div>
        )}
      </div>
    </ToneHoverCard>
  );
}

export interface ToneSourcesBarProps {
  sources: ReadonlyArray<ToneCitationSource>;
  defaultExpanded?: boolean;
  onSelectSource?: (source: ToneCitationSource) => void;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneSourcesBar({
  sources,
  defaultExpanded = false,
  onSelectSource,
  locale = "zh",
  className = "",
}: ToneSourcesBarProps) {
  const isZh = locale === "zh";
  const [expanded, setExpanded] = React.useState(defaultExpanded);

  if (sources.length === 0) return null;

  return (
    <div
      className={`rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] ${className}`}
    >
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
        className="tone-focus flex w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-2 text-left"
      >
        <div className="flex min-w-0 items-center gap-2">
          <BookOpen size={13} className="shrink-0 text-[var(--tone-ink-muted)]" />
          <span
            style={{ fontSize: "var(--tone-text-xs)" }}
            className="tone-tabular font-semibold text-[var(--tone-ink)]"
          >
            {isZh ? `来源 (${sources.length})` : `Sources (${sources.length})`}
          </span>
          <div className="hidden min-w-0 items-center gap-1 overflow-hidden sm:flex">
            {sources.slice(0, 3).map((s) => (
              <span
                key={s.id}
                style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
                className="truncate rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[var(--tone-ink-muted)]"
              >
                {s.domain}
              </span>
            ))}
          </div>
        </div>
        <motion.span
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={TONE_SPRING_SNAPPY}
          className="shrink-0 text-[var(--tone-ink-faint)]"
        >
          <ChevronDown size={13} />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="sources-list"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: TONE_EASE_OUT }}
            className="overflow-hidden border-t border-[var(--tone-border-subtle)]"
          >
            <div className="grid grid-cols-1 gap-2 p-3 sm:grid-cols-2">
              {sources.map((src) => (
                <button
                  key={src.id}
                  type="button"
                  onClick={() => onSelectSource?.(src)}
                  className="tone-focus tone-hover-card flex cursor-pointer flex-col items-start gap-1 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-2.5 text-left"
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      style={{ fontSize: "var(--tone-text-xs)" }}
                      className="tone-tabular truncate font-semibold text-[var(--tone-ink)]"
                    >
                      [{src.index}] {src.title}
                    </span>
                    <ArrowUpRight size={12} className="shrink-0 text-[var(--tone-ink-faint)]" />
                  </div>
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
                    className="text-[var(--tone-ink-faint)]"
                  >
                    {src.domain}
                  </span>
                  <p
                    style={{ fontSize: "var(--tone-text-xs)" }}
                    className="line-clamp-2 leading-relaxed text-[var(--tone-ink-muted)]"
                  >
                    {src.excerpt}
                  </p>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* --- 4.3 ToneDiffViewer --- */

export interface ToneDiffLine {
  kind: "context" | "add" | "del";
  oldLine?: number;
  newLine?: number;
  content: string;
}

export interface ToneDiffHunk {
  id: string;
  header: string;
  lines: ReadonlyArray<ToneDiffLine>;
  decision?: "pending" | "accepted" | "rejected";
}

export interface ToneDiffViewerProps {
  filename: string;
  language?: string;
  hunks: ReadonlyArray<ToneDiffHunk>;
  viewMode?: "unified" | "split";
  defaultViewMode?: "unified" | "split";
  onViewModeChange?: (mode: "unified" | "split") => void;
  onDecision?: (hunkId: string, decision: "accepted" | "rejected" | "pending") => void;
  onApplyAll?: () => void;
  locale?: "zh" | "en";
  className?: string;
}

function buildSplitRows(
  lines: ReadonlyArray<ToneDiffLine>
): Array<{ left: ToneDiffLine | null; right: ToneDiffLine | null }> {
  const rows: Array<{ left: ToneDiffLine | null; right: ToneDiffLine | null }> = [];
  let i = 0;
  while (i < lines.length) {
    const cur = lines[i];
    if (cur.kind === "context") {
      rows.push({ left: cur, right: cur });
      i += 1;
      continue;
    }
    const dels: ToneDiffLine[] = [];
    const adds: ToneDiffLine[] = [];
    while (i < lines.length && lines[i].kind !== "context") {
      if (lines[i].kind === "del") dels.push(lines[i]);
      else adds.push(lines[i]);
      i += 1;
    }
    const count = Math.max(dels.length, adds.length);
    for (let j = 0; j < count; j++) {
      rows.push({ left: dels[j] ?? null, right: adds[j] ?? null });
    }
  }
  return rows;
}

export function ToneDiffViewer({
  filename,
  language,
  hunks,
  viewMode: controlledMode,
  defaultViewMode = "unified",
  onViewModeChange,
  onDecision,
  onApplyAll,
  locale = "zh",
  className = "",
}: ToneDiffViewerProps) {
  const isZh = locale === "zh";
  const [internalMode, setInternalMode] = React.useState<"unified" | "split">(defaultViewMode);
  const [internalDecisions, setInternalDecisions] = React.useState<
    Record<string, "pending" | "accepted" | "rejected">
  >({});

  const mode = controlledMode ?? internalMode;
  const setMode = (next: "unified" | "split") => {
    if (!controlledMode) setInternalMode(next);
    onViewModeChange?.(next);
  };

  const getDecision = (hunk: ToneDiffHunk): "pending" | "accepted" | "rejected" =>
    hunk.decision ?? internalDecisions[hunk.id] ?? "pending";

  const handleDecision = (hunkId: string, decision: "accepted" | "rejected" | "pending") => {
    setInternalDecisions((prev) => ({ ...prev, [hunkId]: decision }));
    onDecision?.(hunkId, decision);
  };

  const stats = React.useMemo(() => {
    let adds = 0;
    let dels = 0;
    for (const h of hunks) {
      for (const l of h.lines) {
        if (l.kind === "add") adds += 1;
        else if (l.kind === "del") dels += 1;
      }
    }
    return { adds, dels };
  }, [hunks]);

  const pendingCount = hunks.filter((h) => getDecision(h) === "pending").length;

  return (
    <div
      className={`overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] ${className}`}
    >
      {/* File Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <FileCode2 size={14} className="shrink-0 text-[var(--tone-ink-muted)]" />
          <code
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
            className="truncate font-semibold text-[var(--tone-ink)]"
          >
            {filename}
          </code>
          {language && <ToneBadge tone="outline">{language}</ToneBadge>}
          <span
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
            className="tone-tabular inline-flex shrink-0 items-center gap-1.5"
          >
            <span style={{ color: "var(--tone-success-ink)" }}>+{stats.adds}</span>
            <span style={{ color: "var(--tone-danger-ink)" }}>-{stats.dels}</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ToneSegmentedControl<"unified" | "split">
            ariaLabel="Diff view mode"
            size="sm"
            value={mode}
            onChange={setMode}
            options={[
              { value: "unified", label: "Unified" },
              { value: "split", label: "Side-by-Side" },
            ]}
          />
          {pendingCount > 0 && (
            <ToneButton
              variant="primary"
              size="sm"
              onClick={() => {
                hunks.forEach((h) => {
                  if (getDecision(h) === "pending") handleDecision(h.id, "accepted");
                });
                onApplyAll?.();
              }}
            >
              <Check size={12} />
              <span>{isZh ? "全部接受" : "Accept all"}</span>
            </ToneButton>
          )}
        </div>
      </div>

      {/* Hunks */}
      <div className="divide-y divide-[var(--tone-border)]">
        {hunks.map((hunk) => {
          const decision = getDecision(hunk);
          const splitRows = mode === "split" ? buildSplitRows(hunk.lines) : [];

          return (
            <div key={hunk.id} className="min-w-0">
              {/* Hunk Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-recessed)] px-3.5 py-1.5">
                <code
                  style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
                  className="truncate text-[var(--tone-ink-muted)]"
                >
                  {hunk.header}
                </code>

                <div className="flex shrink-0 items-center gap-1.5">
                  {decision === "pending" ? (
                    <>
                      <ToneButton
                        variant="outline"
                        size="sm"
                        onClick={() => handleDecision(hunk.id, "rejected")}
                      >
                        <X size={12} />
                        <span>{isZh ? "拒绝" : "Reject"}</span>
                      </ToneButton>
                      <ToneButton
                        variant="primary"
                        size="sm"
                        onClick={() => handleDecision(hunk.id, "accepted")}
                      >
                        <Check size={12} />
                        <span>{isZh ? "接受" : "Accept"}</span>
                      </ToneButton>
                    </>
                  ) : (
                    <div className="inline-flex items-center gap-2">
                      <ToneBadge
                        variant="plain"
                        tone={decision === "accepted" ? "success" : "danger"}
                        dot
                      >
                        {decision === "accepted"
                          ? isZh
                            ? "已接受"
                            : "Accepted"
                          : isZh
                            ? "已拒绝"
                            : "Rejected"}
                      </ToneBadge>
                      <ToneButton
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDecision(hunk.id, "pending")}
                      >
                        <RotateCcw size={11} />
                        <span>{isZh ? "撤销" : "Undo"}</span>
                      </ToneButton>
                    </div>
                  )}
                </div>
              </div>

              {/* Code Lines */}
              <div
                style={{
                  fontFamily: "var(--tone-font-mono)",
                  fontSize: "var(--tone-text-xs)",
                  opacity: decision === "rejected" ? 0.52 : 1,
                }}
                className="overflow-x-auto transition-opacity"
              >
                {mode === "unified" ? (
                  <div className="min-w-[460px]">
                    {hunk.lines.map((line, lIdx) => {
                      const isAdd = line.kind === "add";
                      const isDel = line.kind === "del";
                      return (
                        <div
                          key={lIdx}
                          style={{
                            backgroundColor: isAdd
                              ? "var(--tone-success-soft)"
                              : isDel
                                ? "var(--tone-danger-soft)"
                                : "transparent",
                            borderLeft: isAdd
                              ? "2px solid var(--tone-success)"
                              : isDel
                                ? "2px solid var(--tone-danger)"
                                : "2px solid transparent",
                          }}
                          className="grid grid-cols-[40px_40px_18px_minmax(0,1fr)] items-baseline px-2 py-0.5 leading-5"
                        >
                          <span className="tone-tabular select-none pr-2 text-right text-[var(--tone-ink-faint)]">
                            {line.oldLine ?? ""}
                          </span>
                          <span className="tone-tabular select-none pr-2 text-right text-[var(--tone-ink-faint)]">
                            {line.newLine ?? ""}
                          </span>
                          <span
                            className="select-none font-semibold"
                            style={{
                              color: isAdd
                                ? "var(--tone-success-ink)"
                                : isDel
                                  ? "var(--tone-danger-ink)"
                                  : "var(--tone-ink-faint)",
                            }}
                          >
                            {isAdd ? "+" : isDel ? "-" : " "}
                          </span>
                          <span className="whitespace-pre text-[var(--tone-ink)]">{line.content}</span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="min-w-[640px]">
                    {splitRows.map((row, rIdx) => (
                      <div
                        key={rIdx}
                        className="grid grid-cols-2 divide-x divide-[var(--tone-border-subtle)] leading-5"
                      >
                        {/* Left (Old) */}
                        <div
                          style={{
                            backgroundColor:
                              row.left?.kind === "del" ? "var(--tone-danger-soft)" : "transparent",
                          }}
                          className="grid grid-cols-[36px_16px_minmax(0,1fr)] items-baseline px-2 py-0.5"
                        >
                          <span className="tone-tabular select-none pr-2 text-right text-[var(--tone-ink-faint)]">
                            {row.left?.oldLine ?? ""}
                          </span>
                          <span
                            className="select-none font-semibold"
                            style={{
                              color:
                                row.left?.kind === "del"
                                  ? "var(--tone-danger-ink)"
                                  : "var(--tone-ink-faint)",
                            }}
                          >
                            {row.left?.kind === "del" ? "-" : " "}
                          </span>
                          <span className="whitespace-pre text-[var(--tone-ink)]">
                            {row.left?.content ?? ""}
                          </span>
                        </div>

                        {/* Right (New) */}
                        <div
                          style={{
                            backgroundColor:
                              row.right?.kind === "add" ? "var(--tone-success-soft)" : "transparent",
                          }}
                          className="grid grid-cols-[36px_16px_minmax(0,1fr)] items-baseline px-2 py-0.5"
                        >
                          <span className="tone-tabular select-none pr-2 text-right text-[var(--tone-ink-faint)]">
                            {row.right?.newLine ?? ""}
                          </span>
                          <span
                            className="select-none font-semibold"
                            style={{
                              color:
                                row.right?.kind === "add"
                                  ? "var(--tone-success-ink)"
                                  : "var(--tone-ink-faint)",
                            }}
                          >
                            {row.right?.kind === "add" ? "+" : " "}
                          </span>
                          <span className="whitespace-pre text-[var(--tone-ink)]">
                            {row.right?.content ?? ""}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* --- 4.4 ToneAgentTree --- */

export interface ToneAgentTreeNode {
  id: string;
  name: string;
  role?: string;
  status: "queued" | "running" | "done" | "error";
  startMs: number;
  durationMs: number;
  tokens?: number;
  input?: unknown;
  output?: unknown;
  error?: string;
  children?: ReadonlyArray<ToneAgentTreeNode>;
}

export interface ToneAgentTreeProps {
  nodes: ReadonlyArray<ToneAgentTreeNode>;
  totalDurationMs?: number;
  defaultExpandedIds?: ReadonlyArray<string>;
  selectedNodeId?: string | null;
  onSelectNode?: (node: ToneAgentTreeNode | null) => void;
  locale?: "zh" | "en";
  className?: string;
}

function collectMaxEndMs(nodes: ReadonlyArray<ToneAgentTreeNode>): number {
  let maxEnd = 1;
  for (const n of nodes) {
    maxEnd = Math.max(maxEnd, n.startMs + n.durationMs);
    if (n.children) maxEnd = Math.max(maxEnd, collectMaxEndMs(n.children));
  }
  return maxEnd;
}

function collectDefaultExpanded(nodes: ReadonlyArray<ToneAgentTreeNode>): string[] {
  const ids: string[] = [];
  for (const n of nodes) {
    if (n.children && n.children.length > 0) {
      ids.push(n.id, ...collectDefaultExpanded(n.children));
    }
  }
  return ids;
}

export function ToneAgentTree({
  nodes,
  totalDurationMs,
  defaultExpandedIds,
  selectedNodeId: controlledSelected,
  onSelectNode,
  locale = "zh",
  className = "",
}: ToneAgentTreeProps) {
  const isZh = locale === "zh";
  const reduced = useReducedMotion();
  const [expanded, setExpanded] = React.useState<Set<string>>(
    () => new Set(defaultExpandedIds ?? collectDefaultExpanded(nodes))
  );
  const [internalSelected, setInternalSelected] = React.useState<string | null>(null);

  const selectedId = controlledSelected !== undefined ? controlledSelected : internalSelected;
  const totalMs = totalDurationMs ?? collectMaxEndMs(nodes);

  const toggleExpand = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSelect = (node: ToneAgentTreeNode) => {
    const next = selectedId === node.id ? null : node;
    if (controlledSelected === undefined) setInternalSelected(next?.id ?? null);
    onSelectNode?.(next);
  };

  const statusDotColor: Record<ToneAgentTreeNode["status"], string> = {
    queued: "var(--tone-ink-faint)",
    running: "var(--tone-accent)",
    done: "var(--tone-success)",
    error: "var(--tone-danger)",
  };

  const renderNode = (node: ToneAgentTreeNode, depth: number) => {
    const hasChildren = Boolean(node.children && node.children.length > 0);
    const isExpanded = expanded.has(node.id);
    const isSelected = selectedId === node.id;
    const leftPct = Math.min(96, (node.startMs / totalMs) * 100);
    const widthPct = Math.max(3, Math.min(100 - leftPct, (node.durationMs / totalMs) * 100));
    const hasPayload = node.input !== undefined || node.output !== undefined || Boolean(node.error);

    return (
      <div key={node.id} className="space-y-1">
        <div
          style={{
            backgroundColor: isSelected ? "var(--tone-bg-selected)" : "transparent",
          }}
          className="group flex flex-col gap-1.5 rounded-[var(--tone-radius-lg)] px-2.5 py-2 transition-colors hover:bg-[var(--tone-bg-hover)] sm:flex-row sm:items-center sm:justify-between"
        >
          {/* Left Tree Node */}
          <div
            className="flex min-w-0 flex-1 items-center gap-1.5"
            style={{ paddingLeft: `${depth * 18}px` }}
          >
            {hasChildren ? (
              <button
                type="button"
                aria-label={isExpanded ? "Collapse branch" : "Expand branch"}
                onClick={() => toggleExpand(node.id)}
                className="tone-focus flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-xs)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-muted)] hover:text-[var(--tone-ink)]"
              >
                <motion.span
                  animate={{ rotate: isExpanded ? 90 : 0 }}
                  transition={TONE_SPRING_SNAPPY}
                >
                  <ChevronRight size={12} />
                </motion.span>
              </button>
            ) : (
              <span className="h-5 w-5 shrink-0" aria-hidden="true" />
            )}

            <button
              type="button"
              onClick={() => handleSelect(node)}
              className="tone-focus flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-left"
            >
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${node.status === "running" ? "animate-pulse" : ""}`}
                style={{ backgroundColor: statusDotColor[node.status] }}
              />
              <span
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="truncate font-medium text-[var(--tone-ink)]"
              >
                {node.name}
              </span>
              {node.role && (
                <span
                  style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
                  className="hidden shrink-0 rounded-[var(--tone-radius-xs)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[var(--tone-ink-muted)] sm:inline-block"
                >
                  {node.role}
                </span>
              )}
              {node.tokens !== undefined && (
                <span
                  style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
                  className="tone-tabular hidden shrink-0 text-[var(--tone-ink-faint)] md:inline"
                >
                  {node.tokens.toLocaleString()} tok
                </span>
              )}
            </button>
          </div>

          {/* Right Waterfall Timing Bar */}
          <button
            type="button"
            onClick={() => handleSelect(node)}
            className="tone-focus flex w-full shrink-0 cursor-pointer items-center gap-2.5 sm:w-52"
          >
            <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
              <motion.span
                initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.4, ease: TONE_EASE_OUT }}
                style={{
                  left: `${leftPct}%`,
                  width: `${widthPct}%`,
                  transformOrigin: "left center",
                  backgroundColor:
                    node.status === "error"
                      ? "var(--tone-danger)"
                      : node.status === "running"
                        ? "var(--tone-chart-4)"
                        : depth === 0
                          ? "var(--tone-chart-1)"
                          : "var(--tone-chart-2)",
                }}
                className="absolute inset-y-0 rounded-full"
              />
            </div>
            <span
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
              className="tone-tabular w-12 shrink-0 text-right text-[var(--tone-ink-muted)]"
            >
              {node.durationMs >= 1000
                ? `${(node.durationMs / 1000).toFixed(1)}s`
                : `${node.durationMs}ms`}
            </span>
          </button>
        </div>

        {/* Inline Input / Output JSON Inspector */}
        <AnimatePresence initial={false}>
          {isSelected && hasPayload && (
            <motion.div
              key={`inspector-${node.id}`}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: TONE_EASE_OUT }}
              className="overflow-hidden"
              style={{ paddingLeft: `${Math.min(48, depth * 18 + 24)}px` }}
            >
              <div className="my-1 space-y-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ fontSize: "var(--tone-text-2xs)" }}
                    className="font-semibold tracking-[0.04em] text-[var(--tone-ink-muted)] uppercase"
                  >
                    {isZh ? "输入 / 输出检查器" : "Input / Output Inspector"}
                  </span>
                  <ToneCopyButton
                    value={JSON.stringify(
                      { input: node.input, output: node.output, error: node.error },
                      null,
                      2
                    )}
                    label={isZh ? "复制 JSON" : "Copy JSON"}
                    copiedLabel={isZh ? "已复制" : "Copied"}
                    size="sm"
                  />
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {node.input !== undefined && (
                    <div className="space-y-1">
                      <div
                        style={{ fontSize: "var(--tone-text-2xs)" }}
                        className="font-medium text-[var(--tone-ink-faint)]"
                      >
                        Input
                      </div>
                      <pre
                        style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
                        className="max-h-36 overflow-auto rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink-secondary)]"
                      >
                        {JSON.stringify(node.input, null, 2)}
                      </pre>
                    </div>
                  )}
                  {node.output !== undefined && (
                    <div className="space-y-1">
                      <div
                        style={{ fontSize: "var(--tone-text-2xs)" }}
                        className="font-medium text-[var(--tone-ink-faint)]"
                      >
                        Output
                      </div>
                      <pre
                        style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
                        className="max-h-36 overflow-auto rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink-secondary)]"
                      >
                        {JSON.stringify(node.output, null, 2)}
                      </pre>
                    </div>
                  )}
                </div>
                {node.error && (
                  <div
                    style={{
                      fontFamily: "var(--tone-font-mono)",
                      fontSize: "var(--tone-text-2xs)",
                      color: "var(--tone-danger-ink)",
                      backgroundColor: "var(--tone-danger-soft)",
                    }}
                    className="rounded-[var(--tone-radius-md)] px-2.5 py-1.5"
                  >
                    {node.error}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Children */}
        {hasChildren && isExpanded && (
          <div className="space-y-1">
            {node.children!.map((child) => renderNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className={`rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 ${className}`}
    >
      <div className="mb-2 flex items-center justify-between border-b border-[var(--tone-border-subtle)] px-2.5 pb-2">
        <span
          style={{ fontSize: "var(--tone-text-xs)" }}
          className="font-semibold text-[var(--tone-ink)]"
        >
          {isZh ? "Multi-Agent 执行树" : "Multi-Agent Execution Tree"}
        </span>
        <span
          style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
          className="tone-tabular text-[var(--tone-ink-faint)]"
        >
          {isZh ? "总耗时" : "Total"} {(totalMs / 1000).toFixed(2)}s
        </span>
      </div>
      <div className="space-y-0.5">{nodes.map((n) => renderNode(n, 0))}</div>
    </div>
  );
}

/* --- 4.5 ToneTokenMeter --- */

export interface ToneTokenBreakdown {
  system: number;
  history: number;
  files: number;
  output: number;
}

export interface ToneTokenMeterProps {
  usedTokens: number;
  maxTokens: number;
  breakdown?: ToneTokenBreakdown;
  cacheHitRate?: number;
  estimatedCostUsd?: number;
  tokensPerSec?: number;
  model?: string;
  align?: "start" | "center" | "end";
  locale?: "zh" | "en";
  className?: string;
}

function formatCompactTokens(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 100_000 ? 0 : 1)}k`;
  return String(n);
}

export function ToneTokenMeter({
  usedTokens,
  maxTokens,
  breakdown,
  cacheHitRate,
  estimatedCostUsd,
  tokensPerSec,
  model,
  align = "end",
  locale = "zh",
  className = "",
}: ToneTokenMeterProps) {
  const isZh = locale === "zh";
  const pct = Math.max(0, Math.min(100, Math.round((usedTokens / Math.max(1, maxTokens)) * 100)));
  const ringR = 6.5;
  const ringC = 2 * Math.PI * ringR;
  const ringOffset = ringC * (1 - pct / 100);
  const toneColor =
    pct >= 85 ? "var(--tone-danger)" : pct >= 68 ? "var(--tone-warning)" : "var(--tone-chart-1)";

  const segs = React.useMemo(() => {
    const b = breakdown ?? {
      system: Math.round(usedTokens * 0.14),
      history: Math.round(usedTokens * 0.32),
      files: Math.round(usedTokens * 0.42),
      output: Math.max(0, usedTokens - Math.round(usedTokens * 0.88)),
    };
    return [
      { id: "system", label: isZh ? "系统提示" : "System", tokens: b.system, color: "var(--tone-chart-1)" },
      { id: "history", label: isZh ? "对话历史" : "History", tokens: b.history, color: "var(--tone-chart-2)" },
      { id: "files", label: isZh ? "上下文文件" : "Files", tokens: b.files, color: "var(--tone-chart-4)" },
      { id: "output", label: isZh ? "模型输出" : "Output", tokens: b.output, color: "var(--tone-chart-3)" },
    ];
  }, [breakdown, usedTokens, isZh]);

  return (
    <TonePopover
      align={align}
      className="w-72 p-3.5"
      trigger={
        <button
          type="button"
          className={`tone-focus tone-pressable tone-tabular inline-flex cursor-pointer items-center gap-2 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[var(--tone-ink)] transition-colors hover:border-[var(--tone-border-hover)] ${className}`}
          style={{ fontSize: "var(--tone-text-xs)" }}
        >
          <svg width={16} height={16} viewBox="0 0 18 18" className="-rotate-90 shrink-0" aria-hidden="true">
            <circle cx={9} cy={9} r={ringR} fill="none" stroke="var(--tone-bg-muted)" strokeWidth={2.2} />
            <circle
              cx={9}
              cy={9}
              r={ringR}
              fill="none"
              stroke={toneColor}
              strokeWidth={2.2}
              strokeDasharray={ringC}
              strokeDashoffset={ringOffset}
              strokeLinecap="round"
            />
          </svg>
          <span className="font-semibold">{pct}%</span>
          <span className="text-[var(--tone-ink-muted)]">
            {formatCompactTokens(usedTokens)} / {formatCompactTokens(maxTokens)}
          </span>
          {estimatedCostUsd !== undefined && (
            <span className="hidden border-l border-[var(--tone-border)] pl-2 text-[var(--tone-ink-faint)] sm:inline">
              ${estimatedCostUsd.toFixed(3)}
            </span>
          )}
        </button>
      }
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span style={{ fontSize: "var(--tone-text-sm)" }} className="font-semibold text-[var(--tone-ink)]">
            {isZh ? "上下文用量" : "Context Usage"}
          </span>
          {model && (
            <span
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
              className="rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5 text-[var(--tone-ink-secondary)]"
            >
              {model}
            </span>
          )}
        </div>

        {/* Segmented Proportion Bar */}
        <div className="flex h-2 w-full overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
          {segs.map((s) => {
            const w = Math.max(0, (s.tokens / Math.max(1, maxTokens)) * 100);
            return (
              <span
                key={s.id}
                style={{ width: `${w}%`, backgroundColor: s.color }}
                className="h-full transition-[width] duration-300"
              />
            );
          })}
        </div>

        {/* Breakdown Rows */}
        <div className="space-y-1.5">
          {segs.map((s) => (
            <div
              key={s.id}
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="tone-tabular flex items-center justify-between text-[var(--tone-ink-secondary)]"
            >
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                <span>{s.label}</span>
              </span>
              <span className="font-medium text-[var(--tone-ink)]">
                {formatCompactTokens(s.tokens)}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom Telemetry Strip */}
        {(cacheHitRate !== undefined ||
          estimatedCostUsd !== undefined ||
          tokensPerSec !== undefined) && (
          <div className="grid grid-cols-3 gap-2 border-t border-[var(--tone-border)] pt-2.5 text-center">
            {cacheHitRate !== undefined && (
              <div>
                <div style={{ fontSize: "var(--tone-text-2xs)" }} className="text-[var(--tone-ink-faint)]">
                  {isZh ? "缓存命中" : "Cache"}
                </div>
                <div style={{ fontSize: "var(--tone-text-xs)" }} className="tone-tabular font-semibold text-[var(--tone-ink)]">
                  {cacheHitRate}%
                </div>
              </div>
            )}
            {estimatedCostUsd !== undefined && (
              <div>
                <div style={{ fontSize: "var(--tone-text-2xs)" }} className="text-[var(--tone-ink-faint)]">
                  {isZh ? "预估费用" : "Cost"}
                </div>
                <div style={{ fontSize: "var(--tone-text-xs)" }} className="tone-tabular font-semibold text-[var(--tone-ink)]">
                  ${estimatedCostUsd.toFixed(3)}
                </div>
              </div>
            )}
            {tokensPerSec !== undefined && (
              <div>
                <div style={{ fontSize: "var(--tone-text-2xs)" }} className="text-[var(--tone-ink-faint)]">
                  {isZh ? "吞吐" : "Speed"}
                </div>
                <div style={{ fontSize: "var(--tone-text-xs)" }} className="tone-tabular font-semibold text-[var(--tone-ink)]">
                  {tokensPerSec} t/s
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </TonePopover>
  );
}

/* --- 4.6 ToneAgentPlanCard --- */

export type TonePlanStepStatus = "pending" | "in_progress" | "done" | "skipped";

export interface ToneAgentPlanStep {
  id: string;
  title: string;
  detail?: string;
  status: TonePlanStepStatus;
}

export interface ToneAgentPlanCardProps {
  title?: string;
  steps: ReadonlyArray<ToneAgentPlanStep>;
  onToggleStep?: (id: string) => void;
  onAddStep?: (title: string) => void;
  onRemoveStep?: (id: string) => void;
  editable?: boolean;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneAgentPlanCard({
  title,
  steps,
  onToggleStep,
  onAddStep,
  onRemoveStep,
  editable = false,
  locale = "zh",
  className = "",
}: ToneAgentPlanCardProps) {
  const isZh = locale === "zh";
  const reduced = useReducedMotion();
  const [newStepTitle, setNewStepTitle] = React.useState("");

  const doneCount = steps.filter((s) => s.status === "done").length;
  const pct = steps.length > 0 ? Math.round((doneCount / steps.length) * 100) : 0;

  const submitNewStep = () => {
    const t = newStepTitle.trim();
    if (!t || !onAddStep) return;
    onAddStep(t);
    setNewStepTitle("");
  };

  return (
    <div
      className={`overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] ${className}`}
    >
      {/* Header + Hairline Progress */}
      <div className="space-y-2.5 border-b border-[var(--tone-border)] px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <Layers size={14} className="shrink-0 text-[var(--tone-ink-muted)]" />
            <span
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="truncate font-semibold text-[var(--tone-ink)]"
            >
              {title ?? (isZh ? "执行计划" : "Execution Plan")}
            </span>
          </div>
          <span
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
            className="tone-tabular shrink-0 text-[var(--tone-ink-muted)]"
          >
            {doneCount} / {steps.length}
          </span>
        </div>

        <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
          <motion.div
            className="h-full rounded-full bg-[var(--tone-primary)]"
            initial={false}
            animate={{ width: `${pct}%` }}
            transition={reduced ? { duration: 0.1 } : TONE_SPRING_GENTLE}
          />
        </div>
      </div>

      {/* Step Checklist */}
      <div className="p-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {steps.map((step) => {
            const isDone = step.status === "done";
            const isRunning = step.status === "in_progress";
            const isSkipped = step.status === "skipped";

            return (
              <motion.div
                key={step.id}
                layout="position"
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4, transition: { duration: 0.12 } }}
                transition={TONE_SPRING_TACTILE}
                style={{
                  backgroundColor: isRunning ? "var(--tone-bg-subtle)" : "transparent",
                  borderColor: isRunning ? "var(--tone-border)" : "transparent",
                }}
                className="group flex items-start justify-between gap-2.5 rounded-[var(--tone-radius-lg)] border px-2.5 py-2 transition-colors hover:bg-[var(--tone-bg-hover)]"
              >
                <button
                  type="button"
                  onClick={() => onToggleStep?.(step.id)}
                  className="tone-focus flex min-w-0 flex-1 cursor-pointer items-start gap-2.5 text-left"
                >
                  {/* Status Indicator */}
                  <span
                    className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors"
                    style={{
                      borderColor: isDone
                        ? "var(--tone-primary)"
                        : isRunning
                          ? "var(--tone-accent)"
                          : "var(--tone-border-strong)",
                      backgroundColor: isDone ? "var(--tone-primary)" : "transparent",
                    }}
                  >
                    {isDone ? (
                      <svg width={10} height={10} viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <motion.path
                          d="M2.5 6.2L5 8.7L9.5 3.5"
                          stroke="var(--tone-ink-on-primary)"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.22, ease: TONE_EASE_OUT }}
                        />
                      </svg>
                    ) : isRunning ? (
                      <Loader2
                        size={10}
                        className="tone-spinner"
                        style={{ color: "var(--tone-accent)" }}
                      />
                    ) : null}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className={[
                          "font-medium transition-colors",
                          isDone || isSkipped
                            ? "line-through text-[var(--tone-ink-faint)]"
                            : "text-[var(--tone-ink)]",
                        ].join(" ")}
                      >
                        {step.title}
                      </span>
                      {isRunning && (
                        <span
                          style={{ fontSize: "var(--tone-text-2xs)" }}
                          className="tone-shimmer-text font-medium"
                        >
                          {isZh ? "执行中" : "Running"}
                        </span>
                      )}
                    </div>
                    {step.detail && (
                      <p
                        style={{ fontSize: "var(--tone-text-xs)" }}
                        className="mt-0.5 text-[var(--tone-ink-muted)]"
                      >
                        {step.detail}
                      </p>
                    )}
                  </div>
                </button>

                {editable && onRemoveStep && (
                  <button
                    type="button"
                    aria-label={isZh ? "移除步骤" : "Remove step"}
                    onClick={() => onRemoveStep(step.id)}
                    className="tone-focus tone-touch-target shrink-0 cursor-pointer rounded-[var(--tone-radius-xs)] p-1 text-[var(--tone-ink-faint)] opacity-0 transition-opacity hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] group-hover:opacity-100 focus-visible:opacity-100"
                  >
                    <Trash2 size={12} />
                  </button>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Optional Add Step Row */}
      {editable && onAddStep && (
        <div className="flex items-center gap-2 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-2">
          <ToneInput
            value={newStepTitle}
            onChange={(e) => setNewStepTitle(e.target.value)}
            placeholder={isZh ? "添加新执行步骤，回车确认..." : "Add a plan step and press Enter..."}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing || e.keyCode === 229) return;
              if (e.key === "Enter") {
                e.preventDefault();
                submitNewStep();
              }
            }}
          />
          <ToneButton variant="outline" size="sm" onClick={submitNewStep} disabled={!newStepTitle.trim()}>
            <Plus size={13} />
            <span>{isZh ? "添加" : "Add"}</span>
          </ToneButton>
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
 * 5. Mobile & Cross-Platform 6-Piece Suite (v9.0)
 *    ToneMobileHeader, ToneBottomTabBar, ToneActionSheet,
 *    ToneSwipeRow, TonePullRefresh, ToneDesktopTitlebar
 * ========================================================================== */

/* --- 5.1 ToneMobileHeader --- */

export interface ToneMobileHeaderProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  left?: React.ReactNode;
  right?: React.ReactNode;
  /** Renders a touch-friendly back button when `left` is omitted */
  onBack?: () => void;
  backLabel?: string;
  align?: "center" | "left";
  sticky?: boolean;
  bordered?: boolean;
  safeTop?: boolean;
  glass?: boolean;
  className?: string;
}

export function ToneMobileHeader({
  title,
  subtitle,
  left,
  right,
  onBack,
  backLabel = "返回",
  align,
  sticky = true,
  bordered = true,
  safeTop = false,
  glass = false,
  className = "",
}: ToneMobileHeaderProps) {
  const leftNode =
    left ??
    (onBack ? (
      <button
        type="button"
        onClick={onBack}
        aria-label={backLabel}
        className="tone-focus tone-tap-highlight-none tone-pressable inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-start gap-0.5 rounded-[var(--tone-radius-md)] px-1 text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
      >
        <ChevronLeft size={18} strokeWidth={1.85} />
      </button>
    ) : null);

  const effectiveAlign = align ?? (leftNode ? "center" : "left");

  return (
    <header
      style={{
        minHeight: "var(--tone-mobile-header-h)",
        color: "var(--tone-ink)",
      }}
      className={[
        "z-30 flex w-full items-center gap-2 bg-[var(--tone-bg-surface)] px-3",
        glass ? "tone-glass" : "tone-chrome-glass-bar",
        sticky ? "sticky top-0" : "relative",
        bordered ? "border-b border-[var(--tone-border)]" : "",
        safeTop ? "tone-pt-safe" : "",
        className,
      ].join(" ")}
    >
      {effectiveAlign === "center" ? (
        <>
          <div className="flex min-w-[44px] shrink-0 items-center justify-start">{leftNode}</div>
          <div className="min-w-0 flex-1 text-center">
            <div
              style={{ fontSize: "var(--tone-text-base)" }}
              className="truncate font-semibold tracking-[-0.01em] text-[var(--tone-ink)]"
            >
              {title}
            </div>
            {subtitle && (
              <div
                style={{ fontSize: "var(--tone-text-2xs)" }}
                className="truncate text-[var(--tone-ink-muted)]"
              >
                {subtitle}
              </div>
            )}
          </div>
          <div className="flex min-w-[44px] shrink-0 items-center justify-end gap-1">{right}</div>
        </>
      ) : (
        <>
          {leftNode && <div className="flex shrink-0 items-center">{leftNode}</div>}
          <div className="min-w-0 flex-1">
            <div
              style={{ fontSize: "var(--tone-text-base)" }}
              className="truncate font-semibold tracking-[-0.015em] text-[var(--tone-ink)]"
            >
              {title}
            </div>
            {subtitle && (
              <div
                style={{ fontSize: "var(--tone-text-2xs)" }}
                className="truncate text-[var(--tone-ink-muted)]"
              >
                {subtitle}
              </div>
            )}
          </div>
          {right && <div className="flex shrink-0 items-center justify-end gap-1">{right}</div>}
        </>
      )}
    </header>
  );
}

/* --- 5.2 ToneBottomTabBar --- */

export interface ToneBottomTabItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number | boolean;
  disabled?: boolean;
}

export interface ToneBottomTabBarProps {
  items: ReadonlyArray<ToneBottomTabItem>;
  activeId: string;
  onChange: (id: string) => void;
  position?: "fixed" | "sticky" | "static";
  variant?: "bar" | "floating";
  ariaLabel?: string;
  className?: string;
}

export function ToneBottomTabBar({
  items,
  activeId,
  onChange,
  position = "sticky",
  variant = "bar",
  ariaLabel = "主导航",
  className = "",
}: ToneBottomTabBarProps) {
  const barId = React.useId();
  const reduced = useReducedMotion();
  const isFloating = variant === "floating";
  const glint = useToneGlassGlint(isFloating && !reduced);

  const positionClass =
    position === "fixed"
      ? "fixed inset-x-0 bottom-0 z-30"
      : position === "sticky"
        ? "sticky bottom-0 z-30"
        : "relative";

  if (isFloating) {
    return (
      <LayoutGroup id={barId}>
        <div
          className={[
            positionClass,
            "pointer-events-none flex w-full justify-center px-3 pt-1.5 pb-[max(10px,var(--tone-safe-bottom))]",
            className,
          ].join(" ")}
        >
          <nav
            aria-label={ariaLabel}
            onPointerMove={glint.onPointerMove}
            onPointerLeave={glint.onPointerLeave}
            style={{
              minHeight: "var(--tone-mobile-tabbar-h)",
              color: "var(--tone-ink)",
            }}
            className="tone-chrome-glass tone-glass-interactive pointer-events-auto w-full max-w-[380px] rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1.5 shadow-[var(--tone-shadow-lg)]"
          >
            <div
              role="tablist"
              style={{ gridTemplateColumns: `repeat(${Math.max(1, items.length)}, minmax(0, 1fr))` }}
              className="grid items-stretch gap-1"
            >
              {items.map((item) => {
                const active = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    disabled={item.disabled}
                    onClick={() => onChange(item.id)}
                    className="tone-focus tone-tap-highlight-none relative flex min-h-[44px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[var(--tone-radius-pill)] px-1 py-1 transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                    style={{
                      color: active ? "var(--tone-ink)" : "var(--tone-ink-muted)",
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId={`${barId}-pill`}
                        transition={reduced ? { duration: 0.1 } : TONE_SPRING_SNAPPY}
                        className="tone-glass-pill-active pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)]"
                      />
                    )}
                    <span className="relative z-10 flex h-5 w-5 items-center justify-center">
                      {item.icon}
                      {item.badge === true && (
                        <span
                          className="absolute -top-0.5 -right-1 h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: "var(--tone-accent)" }}
                          aria-hidden="true"
                        />
                      )}
                      {typeof item.badge === "number" && item.badge > 0 && (
                        <span
                          style={{
                            backgroundColor: "var(--tone-primary)",
                            color: "var(--tone-ink-on-primary)",
                            fontSize: "9px",
                          }}
                          className="tone-tabular absolute -top-1.5 -right-2.5 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 leading-none font-semibold"
                        >
                          {item.badge > 99 ? "99+" : item.badge}
                        </span>
                      )}
                    </span>
                    <span
                      style={{ fontSize: "var(--tone-text-2xs)" }}
                      className={`relative z-10 max-w-full truncate leading-tight ${
                        active ? "font-semibold" : "font-medium"
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        </div>
      </LayoutGroup>
    );
  }

  return (
    <LayoutGroup id={barId}>
      <nav
        aria-label={ariaLabel}
        style={{
          minHeight: "var(--tone-mobile-tabbar-h)",
          color: "var(--tone-ink)",
        }}
        className={[
          positionClass,
          "tone-chrome-glass-bar w-full border-t border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-1.5 pt-1.5 pb-[max(6px,var(--tone-safe-bottom))]",
          className,
        ].join(" ")}
      >
        <div
          role="tablist"
          style={{ gridTemplateColumns: `repeat(${Math.max(1, items.length)}, minmax(0, 1fr))` }}
          className="grid items-stretch gap-1"
        >
          {items.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                disabled={item.disabled}
                onClick={() => onChange(item.id)}
                className="tone-focus tone-tap-highlight-none relative flex min-h-[44px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[var(--tone-radius-lg)] px-1 py-1 transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                style={{
                  color: active ? "var(--tone-ink)" : "var(--tone-ink-muted)",
                }}
              >
                {active && (
                  <motion.span
                    layoutId={`${barId}-pill`}
                    transition={reduced ? { duration: 0.1 } : TONE_SPRING_SNAPPY}
                    className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-selected)]"
                  />
                )}
                <span className="relative z-10 flex h-5 w-5 items-center justify-center">
                  {item.icon}
                  {item.badge === true && (
                    <span
                      className="absolute -top-0.5 -right-1 h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: "var(--tone-accent)" }}
                      aria-hidden="true"
                    />
                  )}
                  {typeof item.badge === "number" && item.badge > 0 && (
                    <span
                      style={{
                        backgroundColor: "var(--tone-primary)",
                        color: "var(--tone-ink-on-primary)",
                        fontSize: "9px",
                      }}
                      className="tone-tabular absolute -top-1.5 -right-2.5 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 leading-none font-semibold"
                    >
                      {item.badge > 99 ? "99+" : item.badge}
                    </span>
                  )}
                </span>
                <span
                  style={{ fontSize: "var(--tone-text-2xs)" }}
                  className={`relative z-10 max-w-full truncate leading-tight ${
                    active ? "font-semibold" : "font-medium"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </LayoutGroup>
  );
}

/* --- 5.3 ToneActionSheet --- */

export interface ToneActionSheetItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  destructive?: boolean;
  disabled?: boolean;
  onSelect: () => void;
}

export interface ToneActionSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  actions: ReadonlyArray<ToneActionSheetItem>;
  cancelLabel?: string;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneActionSheet({
  open,
  onClose,
  title,
  description,
  actions,
  cancelLabel,
  locale = "zh",
  className = "",
}: ToneActionSheetProps) {
  const isZh = locale === "zh";
  const resolvedCancel = cancelLabel ?? (isZh ? "取消" : "Cancel");

  return (
    <ToneSheet
      side="bottom"
      open={open}
      onClose={onClose}
      title={title}
      subtitle={description}
      className={className}
    >
      <div className="space-y-2.5">
        <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
          {actions.map((action) => (
            <button
              key={action.id}
              type="button"
              disabled={action.disabled}
              onClick={() => {
                if (action.disabled) return;
                onClose();
                action.onSelect();
              }}
              style={{
                fontSize: "var(--tone-text-base)",
                color: action.destructive ? "var(--tone-danger-ink)" : "var(--tone-ink)",
              }}
              className="tone-focus tone-tap-highlight-none flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 px-4 py-3 font-medium transition-colors hover:bg-[var(--tone-bg-hover)] active:bg-[var(--tone-bg-active)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {action.icon && <span className="shrink-0">{action.icon}</span>}
              <span className="truncate">{action.label}</span>
            </button>
          ))}
        </div>

        <ToneButton
          variant="outline"
          size="lg"
          onClick={onClose}
          className="tone-tap-highlight-none min-h-[46px] w-full justify-center font-semibold"
        >
          {resolvedCancel}
        </ToneButton>
      </div>
    </ToneSheet>
  );
}

/* --- 5.4 ToneSwipeRow --- */

export interface ToneSwipeAction {
  id: string;
  label: string;
  icon?: React.ReactNode;
  tone?: "neutral" | "accent" | "destructive";
  onClick: () => void;
}

export interface ToneSwipeRowProps {
  children: React.ReactNode;
  actions: ReadonlyArray<ToneSwipeAction>;
  actionWidth?: number;
  disabled?: boolean;
  className?: string;
}

export function ToneSwipeRow({
  children,
  actions,
  actionWidth = 72,
  disabled = false,
  className = "",
}: ToneSwipeRowProps) {
  const reduced = useReducedMotion();
  const [opened, setOpened] = React.useState(false);
  const x = useMotionValue(0);
  const actionsOpacity = useTransform(x, [-12, -1], [1, 0]);
  const totalWidth = Math.max(0, actions.length * actionWidth);

  const actionColors: Record<NonNullable<ToneSwipeAction["tone"]>, { bg: string; fg: string }> = {
    neutral: { bg: "var(--tone-bg-muted)", fg: "var(--tone-ink)" },
    accent: { bg: "var(--tone-primary)", fg: "var(--tone-ink-on-primary)" },
    destructive: { bg: "var(--tone-danger-solid)", fg: "var(--tone-ink-on-danger)" },
  };

  return (
    <div
      className={`relative overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] ${className}`}
    >
      {/* Revealed Right Actions */}
      {totalWidth > 0 && (
        <motion.div
          aria-hidden={!opened}
          style={{ width: totalWidth, opacity: actionsOpacity }}
          className={`absolute inset-y-px right-px flex items-stretch overflow-hidden rounded-r-[calc(var(--tone-radius-xl)-1px)] ${
            opened ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          {actions.map((action) => {
            const tone = actionColors[action.tone ?? "neutral"];
            return (
              <button
                key={action.id}
                type="button"
                tabIndex={opened ? 0 : -1}
                onClick={() => {
                  setOpened(false);
                  action.onClick();
                }}
                style={{
                  width: actionWidth,
                  backgroundColor: tone.bg,
                  color: tone.fg,
                  fontSize: "var(--tone-text-xs)",
                }}
                className="tone-focus tone-tap-highlight-none flex min-h-[44px] shrink-0 cursor-pointer flex-col items-center justify-center gap-1 px-2 font-medium transition-opacity hover:opacity-90"
              >
                {action.icon && <span className="shrink-0">{action.icon}</span>}
                <span className="truncate">{action.label}</span>
              </button>
            );
          })}
        </motion.div>
      )}

      {/* Draggable Foreground Row */}
      <motion.div
        drag={disabled || totalWidth === 0 ? false : "x"}
        dragDirectionLock
        dragConstraints={{ left: -totalWidth, right: 0 }}
        dragElastic={0.1}
        style={{ x, backgroundColor: "var(--tone-bg-surface)" }}
        animate={{ x: opened ? -totalWidth : 0 }}
        transition={reduced ? { duration: 0.1 } : TONE_SPRING_SNAPPY}
        onDragEnd={(_, info) => {
          const projected = info.offset.x + info.velocity.x * 0.12;
          if (!opened && (projected < -totalWidth * 0.42 || info.velocity.x < -280)) {
            setOpened(true);
          } else if (opened && (projected > totalWidth * 0.25 || info.velocity.x > 240)) {
            setOpened(false);
          } else if (opened) {
            setOpened(true);
          } else {
            setOpened(false);
          }
        }}
        onClick={() => {
          if (opened) setOpened(false);
        }}
        className="tone-tap-highlight-none relative z-10 w-full touch-pan-y select-none"
      >
        {children}
      </motion.div>
    </div>
  );
}

/* --- 5.5 TonePullRefresh --- */

export interface TonePullRefreshProps {
  onRefresh: () => Promise<void> | void;
  threshold?: number;
  maxPull?: number;
  disabled?: boolean;
  pullingLabel?: string;
  releaseLabel?: string;
  refreshingLabel?: string;
  locale?: "zh" | "en";
  className?: string;
  children: React.ReactNode;
}

export function TonePullRefresh({
  onRefresh,
  threshold = 64,
  maxPull = 104,
  disabled = false,
  pullingLabel,
  releaseLabel,
  refreshingLabel,
  locale = "zh",
  className = "",
  children,
}: TonePullRefreshProps) {
  const isZh = locale === "zh";
  const reduced = useReducedMotion();
  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const startYRef = React.useRef<number | null>(null);
  const activePointerRef = React.useRef<number | null>(null);
  const [pullY, setPullY] = React.useState(0);
  const [dragging, setDragging] = React.useState(false);
  const [refreshing, setRefreshing] = React.useState(false);

  const labelPull = pullingLabel ?? (isZh ? "下拉刷新" : "Pull to refresh");
  const labelRelease = releaseLabel ?? (isZh ? "松手刷新" : "Release to refresh");
  const labelLoading = refreshingLabel ?? (isZh ? "刷新中" : "Refreshing");

  const startPull = (clientY: number, pointerId: number) => {
    if (disabled || refreshing) return;
    const scroller = scrollRef.current;
    if (scroller && scroller.scrollTop > 0) return;
    startYRef.current = clientY;
    activePointerRef.current = pointerId;
    setDragging(true);
  };

  const movePull = (clientY: number, pointerId: number) => {
    if (!dragging || activePointerRef.current !== pointerId || startYRef.current === null) return;
    const rawDelta = clientY - startYRef.current;
    if (rawDelta <= 0) {
      setPullY(0);
      return;
    }
    const damped = maxPull * (1 - Math.exp(-rawDelta / (maxPull * 1.35)));
    setPullY(damped);
  };

  const finishPull = async (pointerId: number) => {
    if (!dragging || activePointerRef.current !== pointerId) return;
    const reached = pullY >= threshold;
    startYRef.current = null;
    activePointerRef.current = null;
    setDragging(false);

    if (!reached) {
      setPullY(0);
      return;
    }

    setRefreshing(true);
    setPullY(48);
    try {
      await onRefresh();
    } finally {
      setRefreshing(false);
      setPullY(0);
    }
  };

  const progress = Math.min(1, pullY / threshold);
  const statusText = refreshing ? labelLoading : pullY >= threshold ? labelRelease : labelPull;

  return (
    <div
      ref={scrollRef}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        startPull(e.clientY, e.pointerId);
      }}
      onPointerMove={(e) => movePull(e.clientY, e.pointerId)}
      onPointerUp={(e) => {
        void finishPull(e.pointerId);
      }}
      onPointerCancel={(e) => {
        void finishPull(e.pointerId);
      }}
      className={`tone-overscroll-contain relative overflow-y-auto select-none ${className}`}
    >
      {/* Pull Indicator */}
      <motion.div
        animate={{ height: pullY }}
        transition={dragging || reduced ? { duration: 0 } : TONE_SPRING_GENTLE}
        className="flex w-full items-center justify-center overflow-hidden"
      >
        <div
          style={{
            opacity: refreshing ? 1 : Math.min(1, progress * 1.25),
            fontSize: "var(--tone-text-xs)",
          }}
          className="inline-flex items-center gap-2 text-[var(--tone-ink-muted)]"
        >
          {refreshing ? (
            <Loader2 size={14} className="tone-spinner text-[var(--tone-ink)]" />
          ) : (
            <RefreshCw
              size={14}
              style={{
                transform: `rotate(${Math.round(progress * 180)}deg)`,
                transition: dragging ? "none" : "transform 160ms ease",
              }}
              className="text-[var(--tone-ink-secondary)]"
            />
          )}
          <span className="font-medium">{statusText}</span>
        </div>
      </motion.div>

      <div className="min-w-0">{children}</div>
    </div>
  );
}

/* --- 5.6 ToneDesktopTitlebar --- */

export interface ToneDesktopTitlebarProps {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  left?: React.ReactNode;
  searchPlaceholder?: string;
  searchShortcut?: string;
  onSearchClick?: () => void;
  right?: React.ReactNode;
  platform?: "macos" | "windows" | "none";
  focused?: boolean;
  className?: string;
}

export function ToneDesktopTitlebar({
  title,
  subtitle,
  left,
  searchPlaceholder,
  searchShortcut = "⌘K",
  onSearchClick,
  right,
  platform = "macos",
  focused = true,
  className = "",
}: ToneDesktopTitlebarProps) {
  return (
    <div
      data-window-focused={focused ? "true" : "false"}
      style={{
        height: "var(--tone-titlebar-h)",
        color: "var(--tone-ink)",
      }}
      className={[
        "tone-chrome-glass-bar flex w-full select-none items-center justify-between gap-3 border-b border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3",
        focused ? "opacity-100" : "opacity-75",
        className,
      ].join(" ")}
    >
      {/* Left: Traffic Lights + Optional Nav + Title */}
      <div className="flex min-w-0 items-center gap-2">
        {platform === "macos" && (
          <div
            style={{ width: "var(--tone-traffic-lights-w)" }}
            className="flex shrink-0 items-center gap-2 pl-1"
            aria-hidden="true"
          >
            <span
              className="h-3 w-3 rounded-full border border-[var(--tone-border)]"
              style={{ backgroundColor: focused ? "var(--tone-danger)" : "var(--tone-bg-muted)" }}
            />
            <span
              className="h-3 w-3 rounded-full border border-[var(--tone-border)]"
              style={{ backgroundColor: focused ? "var(--tone-warning)" : "var(--tone-bg-muted)" }}
            />
            <span
              className="h-3 w-3 rounded-full border border-[var(--tone-border)]"
              style={{ backgroundColor: focused ? "var(--tone-success)" : "var(--tone-bg-muted)" }}
            />
          </div>
        )}
        {left && <div className="flex shrink-0 items-center gap-1">{left}</div>}
        {title && (
          <div className="flex min-w-0 items-baseline gap-2">
            <span
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="truncate font-semibold text-[var(--tone-ink)]"
            >
              {title}
            </span>
            {subtitle && (
              <span
                style={{ fontSize: "var(--tone-text-2xs)" }}
                className="hidden truncate text-[var(--tone-ink-faint)] sm:inline"
              >
                {subtitle}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Center: Command Search Trigger */}
      {searchPlaceholder && (
        <button
          type="button"
          onClick={onSearchClick}
          style={{ fontSize: "var(--tone-text-xs)" }}
          className="tone-focus tone-pressable flex h-[26px] w-full max-w-[300px] min-w-[120px] flex-1 cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 text-[var(--tone-ink-muted)] transition-colors hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
        >
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <Search size={12} className="shrink-0 text-[var(--tone-ink-faint)]" />
            <span className="truncate">{searchPlaceholder}</span>
          </span>
          {searchShortcut && <ToneKbd className="hidden sm:inline-flex">{searchShortcut}</ToneKbd>}
        </button>
      )}

      {/* Right: Tools + Optional Windows Controls */}
      <div className="flex shrink-0 items-center gap-1.5">
        {right}
        {platform === "windows" && (
          <div
            className="ml-1 flex items-center border-l border-[var(--tone-border-subtle)] pl-1.5 text-[var(--tone-ink-muted)]"
            aria-hidden="true"
          >
            <span className="flex h-6 w-7 items-center justify-center">
              <Minus size={12} />
            </span>
            <span className="flex h-6 w-7 items-center justify-center">
              <Square size={10} />
            </span>
            <span className="flex h-6 w-7 items-center justify-center">
              <X size={12} />
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

/* --- 5.7 ToneFloatingDock (iOS 26 / macOS Tahoe Liquid Glass Capsule Dock) --- */

export interface ToneFloatingDockItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number | boolean;
  disabled?: boolean;
}

export interface ToneFloatingDockProps {
  items: ReadonlyArray<ToneFloatingDockItem>;
  activeId: string;
  onChange: (id: string) => void;
  searchable?: boolean;
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  searchPlaceholder?: string;
  variant?: "regular" | "clear";
  showLabels?: boolean;
  trailingAction?: React.ReactNode;
  ariaLabel?: string;
  className?: string;
}

export function ToneFloatingDock({
  items,
  activeId,
  onChange,
  searchable = false,
  searchValue,
  onSearchChange,
  searchPlaceholder = "搜索...",
  variant = "regular",
  showLabels = true,
  trailingAction,
  ariaLabel = "悬浮导航栏",
  className = "",
}: ToneFloatingDockProps) {
  const dockId = React.useId();
  const reduced = useReducedMotion();
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [internalQuery, setInternalQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement | null>(null);

  const query = searchValue ?? internalQuery;
  const setQuery = (next: string) => {
    if (searchValue === undefined) setInternalQuery(next);
    onSearchChange?.(next);
  };

  React.useEffect(() => {
    if (searchOpen) {
      const id = window.requestAnimationFrame(() => inputRef.current?.focus());
      return () => window.cancelAnimationFrame(id);
    }
  }, [searchOpen]);

  return (
    <LayoutGroup id={dockId}>
      <div className={`inline-flex max-w-full flex-wrap items-center gap-2 ${className}`}>
        <ToneGlass
          as="nav"
          variant={variant}
          rounded="pill"
          interactive
          aria-label={ariaLabel}
          className="inline-flex max-w-full items-center gap-1 p-1.5"
        >
          <div role="tablist" className="flex items-center gap-0.5">
            {items.map((item) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  disabled={item.disabled}
                  onClick={() => onChange(item.id)}
                  className="tone-focus tone-tap-highlight-none relative inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-[var(--tone-radius-pill)] px-3 py-1.5 transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                  style={{
                    color: active ? "var(--tone-ink)" : "var(--tone-ink-muted)",
                    fontSize: "var(--tone-text-sm)",
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId={`${dockId}-lens`}
                      transition={reduced ? { duration: 0.1 } : TONE_SPRING_SNAPPY}
                      className="tone-glass-pill-active pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)]"
                    />
                  )}
                  <span className="relative z-10 flex shrink-0 items-center justify-center">
                    {item.icon}
                    {item.badge === true && (
                      <span
                        className="absolute -top-0.5 -right-1 h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: "var(--tone-accent)" }}
                        aria-hidden="true"
                      />
                    )}
                    {typeof item.badge === "number" && item.badge > 0 && (
                      <span
                        style={{
                          backgroundColor: "var(--tone-primary)",
                          color: "var(--tone-ink-on-primary)",
                          fontSize: "9px",
                        }}
                        className="tone-tabular absolute -top-1.5 -right-2 flex h-3.5 min-w-[14px] items-center justify-center rounded-full px-1 leading-none font-semibold"
                      >
                        {item.badge > 99 ? "99+" : item.badge}
                      </span>
                    )}
                  </span>
                  {showLabels && (
                    <span className={`relative z-10 whitespace-nowrap ${active ? "font-semibold" : "font-medium"}`}>
                      {item.label}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </ToneGlass>

        {/* Separate Morphing Search Capsule (iOS 26 Detached Liquid Pill Pattern) */}
        {searchable && (
          <motion.div
            layout={!reduced}
            transition={reduced ? { duration: 0.1 } : TONE_SPRING_TACTILE}
            className="inline-flex"
          >
            <ToneGlass
              variant={variant}
              rounded="pill"
              interactive
              className="inline-flex h-[50px] items-center p-1.5"
            >
              <AnimatePresence mode="wait" initial={false}>
                {searchOpen ? (
                  <motion.div
                    key="dock-search-open"
                    initial={reduced ? { opacity: 0 } : { opacity: 0, width: 38 }}
                    animate={reduced ? { opacity: 1 } : { opacity: 1, width: 196 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, width: 38 }}
                    transition={reduced ? { duration: 0.1 } : TONE_SPRING_SNAPPY}
                    className="flex items-center gap-1.5 overflow-hidden px-2"
                  >
                    <Search size={14} className="shrink-0 text-[var(--tone-ink-muted)]" />
                    <input
                      ref={inputRef}
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.nativeEvent.isComposing || e.keyCode === 229) return;
                        if (e.key === "Escape") {
                          setQuery("");
                          setSearchOpen(false);
                        }
                      }}
                      placeholder={searchPlaceholder}
                      style={{ fontSize: "var(--tone-text-sm)" }}
                      className="w-full min-w-0 bg-transparent text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)]"
                    />
                    <button
                      type="button"
                      aria-label="关闭搜索"
                      onClick={() => {
                        setQuery("");
                        setSearchOpen(false);
                      }}
                      className="tone-focus tone-pressable inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                    >
                      <X size={13} />
                    </button>
                  </motion.div>
                ) : (
                  <motion.button
                    key="dock-search-btn"
                    type="button"
                    aria-label={searchPlaceholder}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.12 }}
                    onClick={() => setSearchOpen(true)}
                    className="tone-focus tone-pressable inline-flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
                  >
                    <Search size={16} />
                  </motion.button>
                )}
              </AnimatePresence>
            </ToneGlass>
          </motion.div>
        )}

        {trailingAction}
      </div>
    </LayoutGroup>
  );
}

/* Re-export lightweight helper icons used across AI/composite widgets */
export { GitCompareArrows as ToneIconDiff, Keyboard as ToneIconShortcuts };
