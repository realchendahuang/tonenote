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
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneKbd } from "@registry/systems/brands/tone/modules/ui/kbd";
import { ToneProgress } from "@registry/systems/brands/tone/modules/ui/progress";
import { ToneProse } from "@registry/systems/brands/tone/modules/ui/prose";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import {
  deriveToneOklchTheme,
  findPaletteFamilyForPreset,
  TONE_ACCENT_PRESETS,
  TONE_PALETTE_FAMILIES,
  type Locale,
  type TonePaletteFamilyId,
} from "@tonenote/core";
import {
  ArrowRight,
  Check,
  Copy,
  Layers,
  Moon,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
} from "lucide-react";
import * as React from "react";
import { SiteInstallCommand } from "@/components/site/code";
import {
  SystemControlBar,
  SystemSpecFooter,
  SystemStageFrame,
  useCopyToken,
  type SystemTokenItem,
} from "@/components/system/system-stage-primitives";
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

const LIGHT_SCOPE_VARS: Record<string, string> = {
  "--tone-bg": "#f7f7f5",
  "--tone-canvas-base": "#f7f7f5",
  "--tone-bg-stage": "#eeeeea",
  "--tone-bg-surface": "#ffffff",
  "--tone-bg-card": "#ffffff",
  "--tone-bg-sidebar": "#f2f2ef",
  "--tone-bg-recessed": "#eeeeea",
  "--tone-bg-subtle": "#f2f2ef",
  "--tone-bg-muted": "rgba(26, 26, 23, 0.05)",
  "--tone-bg-elevated": "#ffffff",
  "--tone-bg-popover": "#ffffff",
  "--tone-bg-input": "#ffffff",
  "--tone-bg-hover": "rgba(26, 26, 23, 0.045)",
  "--tone-bg-active": "rgba(26, 26, 23, 0.08)",
  "--tone-switch-track": "#c9c8c2",
  "--tone-rail": "rgba(26, 26, 23, 0.085)",
  "--tone-ink": "#1a1a17",
  "--tone-ink-secondary": "#383733",
  "--tone-ink-muted": "#504f4a",
  "--tone-ink-faint": "#63625d",
  "--tone-ink-disabled": "#a9a8a2",
  "--tone-primary": "#1a1a17",
  "--tone-primary-hover": "#2e2e2a",
  "--tone-primary-active": "#111110",
  "--tone-ink-on-primary": "#fdfdfc",
  "--tone-secondary": "#f3f3f2",
  "--tone-secondary-hover": "#e9e9e6",
  "--tone-ink-on-secondary": "#1a1a17",
  "--tone-border": "#e6e6e1",
  "--tone-border-subtle": "rgba(26, 26, 23, 0.06)",
  "--tone-border-control": "#8f8d86",
  "--tone-border-control-soft": "color-mix(in srgb, #8f8d86 48%, #d2d1cb)",
  "--tone-border-strong": "#d2d1cb",
  "--tone-border-hover": "#6f6d67",
  "--tone-ring-neutral": "rgba(26, 26, 23, 0.14)",
  "--tone-specular-top": "inset 0 1px 0 0 rgba(255, 255, 255, 0.9)",
  "--tone-shadow-border": "0 0 0 1px rgba(26, 26, 23, 0.075)",
  "--tone-shadow-xs": "0 0 0 1px rgba(26, 26, 23, 0.055), 0 1px 2px rgba(26, 26, 23, 0.045)",
  "--tone-shadow-sm":
    "0 0 0 1px rgba(26, 26, 23, 0.065), 0 2px 8px -2px rgba(26, 26, 23, 0.07), 0 1px 2px -1px rgba(26, 26, 23, 0.04)",
  "--tone-shadow-card": "0 0 0 1px rgba(26, 26, 23, 0.065), 0 2px 8px -2px rgba(26, 26, 23, 0.07)",
  "--tone-input-trough": "inset 0 1px 2px rgba(26, 26, 23, 0.045)",
  "--tone-success": "#1a7e64",
  "--tone-success-solid": "#1a7e64",
  "--tone-success-ink": "#156f57",
  "--tone-success-soft": "#e6f7ed",
  "--tone-success-border": "#b1dec8",
  "--tone-ink-on-success": "#ffffff",
  "--tone-warning": "#ffc53d",
  "--tone-warning-solid": "#ffc53d",
  "--tone-warning-ink": "#945400",
  "--tone-warning-soft": "#fff7c2",
  "--tone-warning-border": "#f3d673",
  "--tone-ink-on-warning": "#1a1a17",
  "--tone-danger": "#ce2d32",
  "--tone-danger-solid": "#ce2d32",
  "--tone-danger-ink": "#bf2328",
  "--tone-danger-soft": "#feebec",
  "--tone-danger-border": "#f9c6c6",
  "--tone-ink-on-danger": "#ffffff",
  "--tone-info": "#006fca",
  "--tone-info-solid": "#006fca",
  "--tone-info-ink": "#0863b5",
  "--tone-info-soft": "#e6f4fe",
  "--tone-info-border": "#acd8fc",
  "--tone-ink-on-info": "#ffffff",
  "--tone-ai": "#5b5bd6",
  "--tone-ai-solid": "#5b5bd6",
  "--tone-ai-ink": "#5753c6",
  "--tone-ai-soft": "#f0f1fe",
  "--tone-ai-border": "#cbd1fb",
  "--tone-ink-on-ai": "#ffffff",
};

const DARK_SCOPE_VARS: Record<string, string> = {
  "--tone-bg": "#111110",
  "--tone-canvas-base": "#111110",
  "--tone-bg-stage": "#222220",
  "--tone-bg-surface": "#151514",
  "--tone-bg-card": "#151514",
  "--tone-bg-sidebar": "#181817",
  "--tone-bg-recessed": "#1c1c1a",
  "--tone-bg-subtle": "#181817",
  "--tone-bg-muted": "rgba(240, 240, 236, 0.08)",
  "--tone-bg-elevated": "#222220",
  "--tone-bg-popover": "#191918",
  "--tone-bg-input": "#161615",
  "--tone-bg-hover": "rgba(240, 240, 236, 0.065)",
  "--tone-bg-active": "rgba(240, 240, 236, 0.11)",
  "--tone-switch-track": "#3a3935",
  "--tone-rail": "rgba(240, 240, 236, 0.09)",
  "--tone-ink": "#f0f0ec",
  "--tone-ink-secondary": "#d2d0c9",
  "--tone-ink-muted": "#b3b1a9",
  "--tone-ink-faint": "#929088",
  "--tone-ink-disabled": "#5c5b55",
  "--tone-primary": "#f0f0ec",
  "--tone-primary-hover": "#deded8",
  "--tone-primary-active": "#ffffff",
  "--tone-ink-on-primary": "#111110",
  "--tone-secondary": "#222220",
  "--tone-secondary-hover": "#2d2c29",
  "--tone-ink-on-secondary": "#f0f0ec",
  "--tone-border": "#2e2d2a",
  "--tone-border-subtle": "rgba(240, 240, 236, 0.075)",
  "--tone-border-control": "#696760",
  "--tone-border-strong": "#3e3d39",
  "--tone-border-hover": "#52504b",
  "--tone-ring-neutral": "rgba(240, 240, 236, 0.18)",
  "--tone-specular-top": "inset 0 1px 0 0 rgba(255, 255, 255, 0.075)",
  "--tone-shadow-border": "0 0 0 1px rgba(240, 240, 236, 0.09)",
  "--tone-shadow-xs": "inset 0 1px 0 0 rgba(255, 255, 255, 0.055), 0 1px 2px rgba(0, 0, 0, 0.36)",
  "--tone-shadow-sm": "inset 0 1px 0 0 rgba(255, 255, 255, 0.065), 0 2px 8px rgba(0, 0, 0, 0.44)",
  "--tone-shadow-card":
    "inset 0 1px 0 0 rgba(255, 255, 255, 0.075), 0 1px 3px rgba(0, 0, 0, 0.38), 0 0 0 1px rgba(240, 240, 236, 0.09)",
  "--tone-input-trough": "inset 0 1px 2px rgba(0, 0, 0, 0.32)",
  "--tone-success": "#29a383",
  "--tone-success-solid": "#29a383",
  "--tone-success-ink": "#1fd8a4",
  "--tone-success-soft": "rgba(41, 163, 131, 0.15)",
  "--tone-success-border": "rgba(41, 163, 131, 0.32)",
  "--tone-ink-on-success": "#ffffff",
  "--tone-warning": "#ffc53d",
  "--tone-warning-solid": "#ffc53d",
  "--tone-warning-ink": "#ffca16",
  "--tone-warning-soft": "rgba(255, 197, 61, 0.15)",
  "--tone-warning-border": "rgba(255, 197, 61, 0.32)",
  "--tone-ink-on-warning": "#111110",
  "--tone-danger": "#e5484d",
  "--tone-danger-solid": "#e5484d",
  "--tone-danger-ink": "#ff9592",
  "--tone-danger-soft": "rgba(229, 72, 77, 0.15)",
  "--tone-danger-border": "rgba(229, 72, 77, 0.32)",
  "--tone-ink-on-danger": "#ffffff",
  "--tone-info": "#0090ff",
  "--tone-info-solid": "#0090ff",
  "--tone-info-ink": "#70b8ff",
  "--tone-info-soft": "rgba(0, 144, 255, 0.15)",
  "--tone-info-border": "rgba(0, 144, 255, 0.32)",
  "--tone-ink-on-info": "#ffffff",
  "--tone-ai": "#5b5bd6",
  "--tone-ai-solid": "#5b5bd6",
  "--tone-ai-ink": "#b1a9ff",
  "--tone-ai-soft": "rgba(91, 91, 214, 0.15)",
  "--tone-ai-border": "rgba(91, 91, 214, 0.32)",
  "--tone-ink-on-ai": "#ffffff",
};

/* ==========================================================================
 * 05 · Tokens & Theming (Token 与换肤)
 * ========================================================================== */

type TokenTier = "primitive" | "semantic" | "component";

function TokensTopic({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const { mode, themeConfig, updateThemeConfig, resetThemeConfig, isThemeCustomized } =
    useGallery();
  const isDark = mode === "dark";
  const { copiedKey, copy } = useCopyToken();

  const [customHex, setCustomHex] = React.useState(themeConfig.accent);
  const [activeTier, setActiveTier] = React.useState<TokenTier>("semantic");
  const [projectName, setProjectName] = React.useState("Tone Workspace");
  const [rollout, setRollout] = React.useState(68);
  const [autoSync, setAutoSync] = React.useState(true);
  const [cjkGuard, setCjkGuard] = React.useState(true);
  const [cssCopied, setCssCopied] = React.useState(false);
  const [stageNotice, setStageNotice] = React.useState<string | null>(null);

  const derived = React.useMemo(() => deriveToneOklchTheme(themeConfig), [themeConfig]);
  const [activeFamilyId, setActiveFamilyId] = React.useState<TonePaletteFamilyId>(() =>
    findPaletteFamilyForPreset(derived.presetId)
  );

  React.useEffect(() => {
    setCustomHex(derived.accentHex);
  }, [derived.accentHex]);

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

  const handleHexChange = (raw: string) => {
    setCustomHex(raw);
    const trimmed = raw.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) {
      updateThemeConfig({ accent: trimmed.toLowerCase() });
    }
  };

  const handleCopyCss = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(derived.css);
      setCssCopied(true);
      window.setTimeout(() => setCssCopied(false), 1600);
    } catch {
      // Ignore clipboard failures.
    }
  }, [derived.css]);

  const chainTiers = [
    {
      id: "primitive" as const,
      step: "01",
      titleZh: "原始色阶",
      titleEn: "Raw scale",
      rows: [
        { k: "--tone-neutral-50", v: "#FDFDFC", sw: "#fdfdfc" },
        { k: "--tone-neutral-900", v: "#1A1A17", sw: "#1a1a17" },
        {
          k: "seed (OKLCH)",
          v: `L${derived.oklch.l.toFixed(2)} C${derived.oklch.c.toFixed(2)} H${Math.round(derived.oklch.h)}°`,
          sw: derived.accentHex,
        },
      ],
    },
    {
      id: "semantic" as const,
      step: "02",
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
      step: "03",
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
      note: isZh
        ? `实心填充 · WCAG ${activeWcag.grade} ${activeWcag.formatted}`
        : `Solid fill · WCAG ${activeWcag.grade} ${activeWcag.formatted}`,
      swatch: activeVars["--tone-accent-solid"],
    },
    {
      token: "--tone-accent-ink",
      value: activeVars["--tone-accent-ink"].toUpperCase(),
      note: isZh
        ? `文本对比度 ${activeInkWcag.formatted}`
        : `Ink contrast ${activeInkWcag.formatted}`,
      swatch: activeVars["--tone-accent-ink"],
    },
    {
      token: "--tone-accent-soft",
      value: isDark ? "rgba(..., 0.15)" : activeVars["--tone-accent-soft"].toUpperCase(),
      note: isZh ? "柔和选中底色与浅徽章" : "Soft selection & badge tint",
      swatch: activeVars["--tone-accent-soft"],
    },
    {
      token: "--accent (shadcn bridge)",
      value: "var(--tone-secondary)",
      note: isZh ? "映射到中性悬浮底" : "Maps to neutral hover, never accent",
      swatch: "var(--tone-secondary)",
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="flex w-full flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border)]/70 pb-2.5">
          <div className="flex flex-wrap items-center gap-1">
            {TONE_PALETTE_FAMILIES.map((family) => {
              const selected = family.id === activeFamily.id;
              return (
                <button
                  key={family.id}
                  type="button"
                  onClick={() => handleSelectFamily(family.id)}
                  title={`${family.repo} · ${isZh ? family.taglineZh : family.taglineEn}`}
                  className={[
                    "tone-focus tone-pressable inline-flex h-8 cursor-pointer items-center rounded-[var(--tone-radius-sm)] px-2.5 text-[13.5px] font-medium",
                    selected
                      ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] ring-1 ring-[var(--tone-border-strong)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {isZh ? family.nameZh : family.nameEn}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[13px] text-[var(--tone-ink-muted)]">
            {activeFamily.repo}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {activeFamily.presets.map((preset) => {
            const active = derived.presetId === preset.id;
            const swatchHex = isDark
              ? preset.calibrated.dark.accent
              : preset.calibrated.light.accent;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => updateThemeConfig({ accent: preset.id })}
                title={preset.source}
                className={[
                  "tone-focus tone-pressable inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border px-2.5 text-[13.5px] font-medium",
                  active
                    ? "border-[var(--tone-accent)] bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]"
                    : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                <span
                  style={{ backgroundColor: swatchHex }}
                  className="size-2.5 shrink-0 rounded-full ring-1 ring-[var(--tone-border)]"
                />
                <span>{isZh ? preset.labelZh : preset.labelEn}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Custom HEX OKLCH Live Deriver */}
          <div className="flex h-8 items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-control)] bg-[var(--tone-bg-input)] px-2 transition-[border-color,box-shadow] duration-[var(--tone-dur-micro)] focus-within:border-[var(--tone-control-accent)] focus-within:shadow-[var(--tone-shadow-input-focus)]">
            <label className="relative flex size-4 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full ring-1 ring-[var(--tone-border)]">
              <input
                type="color"
                value={derived.accentHex}
                onChange={(e) => handleHexChange(e.target.value)}
                aria-label={isZh ? "自定义品牌 HEX 色" : "Custom brand HEX color"}
                className="absolute -inset-2 h-8 w-8 cursor-pointer border-0 bg-transparent p-0"
              />
            </label>
            <input
              type="text"
              value={customHex}
              onChange={(e) => handleHexChange(e.target.value)}
              aria-label={isZh ? "输入自定义 HEX" : "Enter custom HEX"}
              spellCheck={false}
              className="tone-input-focus w-[84px] bg-transparent font-mono text-[16px] text-[var(--tone-ink)] uppercase outline-none sm:w-[76px] sm:text-[13px]"
            />
          </div>

          <ToneBadge tone={activeInkWcag.passesAA ? "success" : "warning"} variant="soft">
            WCAG {activeInkWcag.grade} {activeInkWcag.formatted}
          </ToneBadge>

          <button
            type="button"
            onClick={handleCopyCss}
            className="tone-focus inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 text-[13.5px] font-medium text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
          >
            {cssCopied ? (
              <>
                <Check className="size-3.5 text-[var(--tone-success)]" />
                <span>{isZh ? "已复制" : "Copied"}</span>
              </>
            ) : (
              <>
                <Copy className="size-3.5" />
                <span>{isZh ? "复制 CSS" : "Copy CSS"}</span>
              </>
            )}
          </button>

          {isThemeCustomized ? (
            <button
              type="button"
              onClick={resetThemeConfig}
              className="tone-focus inline-flex h-8 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 text-[13.5px] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
              title={isZh ? "恢复纯墨默认" : "Reset to graphite"}
            >
              <RotateCcw className="size-3" />
              <span>{isZh ? "重置" : "Reset"}</span>
            </button>
          ) : null}
        </div>
      </SystemControlBar>

      <SystemStageFrame
        id="token-chain"
        tocLabel={isZh ? "三层变量与实时预览" : "Token chain & live stage"}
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
                      <span className="block truncate text-[14.5px] font-semibold text-[var(--tone-ink)]">
                        {isZh ? tier.titleZh : tier.titleEn}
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

                  <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-md)] bg-[var(--tone-bg)]">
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
                          className="tone-focus flex w-full min-w-0 cursor-pointer items-center gap-2 px-2 py-2 text-left hover:bg-[var(--tone-bg-hover)]"
                        >
                          <span
                            style={{ backgroundColor: row.sw }}
                            className="size-2.5 shrink-0 rounded-[3px] ring-1 ring-[var(--tone-border-strong)] ring-inset"
                          />
                          <span className="min-w-0 flex-1">
                            <code className="block truncate font-mono text-[12px] text-[var(--tone-ink)]">
                              {row.k}
                            </code>
                            <span className="tone-tabular block truncate font-mono text-[12px] text-[var(--tone-ink-muted)]">
                              {copied ? (isZh ? "已复制" : "Copied") : row.v}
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
                  <div className="flex items-center gap-2">
                    <span className="inline-flex size-5 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-accent-solid)] text-[var(--tone-ink-on-accent)]">
                      <Sparkles className="size-3" />
                    </span>
                    <ToneCardTitle className="text-[15px]">
                      {projectName || "Tone Workspace"}
                    </ToneCardTitle>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <ToneBadge tone="accent" dot>
                      {derived.presetId ?? derived.accentHex.toUpperCase()}
                    </ToneBadge>
                  </div>
                </div>
              </ToneCardHeader>

              <ToneCardContent className="space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <ToneInput
                    locale={locale}
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder={isZh ? "输入工作区名称..." : "Workspace name..."}
                  />
                  <div className="flex flex-wrap items-center gap-3">
                    <ToneSwitch
                      checked={autoSync}
                      onCheckedChange={setAutoSync}
                      label={isZh ? "同步到原生端" : "Sync to native apps"}
                    />
                    <ToneCheckbox
                      checked={cjkGuard}
                      onCheckedChange={setCjkGuard}
                      label={isZh ? "中英混排" : "CJK spacing"}
                    />
                  </div>
                </div>

                <ToneSlider
                  label={isZh ? "发布进度" : "Rollout progress"}
                  value={rollout}
                  onValueChange={setRollout}
                  formatValue={(v) => `${v}%`}
                />
                <ToneProgress value={rollout} tone="accent" />

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <ToneButton
                      variant="primary"
                      size="sm"
                      onClick={() =>
                        setStageNotice(isZh ? "已保存工作区配置" : "Workspace settings saved")
                      }
                    >
                      {isZh ? "保存更改" : "Save changes"}
                    </ToneButton>
                    <ToneButton
                      variant="accent"
                      size="sm"
                      onClick={() =>
                        setStageNotice(
                          isZh
                            ? `已应用 ${derived.presetId ?? derived.accentHex.toUpperCase()}`
                            : `Applied ${derived.presetId ?? derived.accentHex.toUpperCase()}`
                        )
                      }
                    >
                      {isZh ? "应用主题" : "Apply theme"}
                    </ToneButton>
                    <ToneButton
                      variant="soft-accent"
                      size="sm"
                      onClick={() => {
                        copy("theme-url", themeUrl);
                        setStageNotice(isZh ? "已复制主题链接" : "Theme URL copied");
                      }}
                    >
                      {isZh ? "复制链接" : "Copy link"}
                    </ToneButton>
                    <ToneButton
                      variant="secondary"
                      size="sm"
                      onClick={() =>
                        setStageNotice(
                          isZh ? `当前发布进度 ${rollout}%` : `Previewing ${rollout}% rollout`
                        )
                      }
                    >
                      {isZh ? "预览" : "Preview"}
                    </ToneButton>
                  </div>
                  {stageNotice ? (
                    <span className="text-[13px] text-[var(--tone-ink-muted)]">{stageNotice}</span>
                  ) : null}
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

      <SystemSpecFooter tokensTitle={isZh ? "参考变量" : "Reference Tokens"} tokens={tokens} />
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

const NEUTRAL_SCALE = [
  { step: "0", hex: "#FFFFFF" },
  { step: "50", hex: "#FDFDFC" },
  { step: "100", hex: "#F9F9F8" },
  { step: "150", hex: "#F3F3F2" },
  { step: "200", hex: "#E3E3E0" },
  { step: "300", hex: "#D8D8D3" },
  { step: "400", hex: "#A1A09A" },
  { step: "500", hex: "#706F6C" },
  { step: "600", hex: "#65645F" },
  { step: "700", hex: "#494844" },
  { step: "800", hex: "#2E2D2A" },
  { step: "850", hex: "#222220" },
  { step: "900", hex: "#1A1A17" },
  { step: "950", hex: "#111110" },
] as const;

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

function ColorTopic({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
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
        name: isZh ? "画布" : "Canvas",
        bg: "var(--tone-bg)",
        hex: resolvedColors["--tone-bg"] || (isDark ? "#111110" : "#F7F7F5"),
        fg: "var(--tone-ink)",
        sub: "var(--tone-ink-muted)",
        ring: "var(--tone-border)",
      },
      {
        id: "ink",
        name: isZh ? "文字" : "Ink",
        bg: "var(--tone-ink)",
        hex: resolvedColors["--tone-ink"] || (isDark ? "#F0F0EC" : "#1A1A17"),
        fg: "var(--tone-bg)",
        sub: "color-mix(in srgb, var(--tone-bg) 70%, transparent)",
        ring: isDark ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.12)",
      },
      {
        id: "border",
        name: isZh ? "边框" : "Border",
        bg: "var(--tone-border)",
        hex: resolvedColors["--tone-border"] || (isDark ? "#2E2D2A" : "#E3E3E0"),
        fg: "var(--tone-ink)",
        sub: "var(--tone-ink-secondary)",
        ring: isDark ? "rgba(240,240,236,0.12)" : "rgba(26,26,23,0.06)",
      },
      {
        id: "accent",
        name: isZh ? "强调色" : "Accent",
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
        name: isZh ? "成功" : "Success",
        bg: "var(--tone-success-solid)",
        hex: resolvedColors["--tone-success-solid"] || (isDark ? "#3AA99F" : "#24837B"),
        fg: "var(--tone-ink-on-success)",
        sub: "color-mix(in srgb, var(--tone-ink-on-success) 78%, transparent)",
        ring: "rgba(0,0,0,0.08)",
      },
      {
        id: "danger",
        name: isZh ? "危险" : "Danger",
        bg: "var(--tone-danger-solid)",
        hex: resolvedColors["--tone-danger-solid"] || (isDark ? "#DC6054" : "#AF3029"),
        fg: "var(--tone-ink-on-danger)",
        sub: "color-mix(in srgb, var(--tone-ink-on-danger) 80%, transparent)",
        ring: "rgba(0,0,0,0.08)",
      },
    ],
    [derivedTheme, isDark, isZh, resolvedColors]
  );

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-bg",
      value: resolvedColors["--tone-bg"] || (isDark ? "#111110" : "#F7F7F5"),
      note: isZh ? "Radix Sand 画布底色" : "Radix Sand canvas ground",
      swatch: "var(--tone-bg)",
    },
    {
      token: "--tone-bg-surface",
      value: resolvedColors["--tone-bg-surface"] || (isDark ? "#151514" : "#FFFFFF"),
      note: isZh ? "实色卡片底色" : "Opaque layout card surface",
      swatch: "var(--tone-bg-surface)",
    },
    {
      token: "--tone-ink",
      value: resolvedColors["--tone-ink"] || (isDark ? "#F0F0EC" : "#1A1A17"),
      note: isZh ? "主文字色（≥15:1 AAA）" : "Primary ink (≥15:1 AAA)",
      swatch: "var(--tone-ink)",
    },
    {
      token: "--tone-accent-solid",
      value:
        resolvedColors["--tone-accent-solid"] ||
        (isDark
          ? derivedTheme.darkVars["--tone-accent-solid"].toUpperCase()
          : derivedTheme.lightVars["--tone-accent-solid"].toUpperCase()),
      note: isZh ? "关键操作强调色（占比 1%）" : "1% single functional accent",
      swatch: "var(--tone-accent-solid)",
    },
    {
      token: "--tone-ai-solid",
      value: resolvedColors["--tone-ai-solid"] || "#5B5BD6",
      note: isZh ? "AI 专用靛紫色（Radix Iris）" : "Dedicated Radix Iris AI semantic",
      swatch: "var(--tone-ai-solid)",
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <span className="text-[13.5px] font-medium text-[var(--tone-ink-secondary)]">
          {isZh ? "强调色" : "Accent color"}
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          {TONE_ACCENT_PRESETS.map((preset) => {
            const active = derivedTheme.presetId === preset.id;
            const swatchHex = isDark
              ? preset.calibrated.dark.accent
              : preset.calibrated.light.accent;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => updateThemeConfig({ accent: preset.id })}
                className={[
                  "tone-focus inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border px-2.5 text-[13.5px] font-medium transition-colors",
                  active
                    ? "border-[var(--tone-accent)] bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]"
                    : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                <span
                  style={{ backgroundColor: swatchHex }}
                  className="size-2.5 shrink-0 rounded-full ring-1 ring-[var(--tone-border)]"
                />
                <span>{isZh ? preset.labelZh : preset.labelEn}</span>
              </button>
            );
          })}
        </div>
      </SystemControlBar>

      <SystemStageFrame
        id="color-workspace"
        tocLabel={isZh ? "色彩层级与 14 阶色板" : "Color layers & 14-step scale"}
      >
        <div className="space-y-6">
          {/* Composed 90/9/1 Workspace: Sidebar + Card + List + Buttons + 5 Semantic Status Strips */}
          <div className="grid min-w-0 grid-cols-1 gap-3 rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg)] p-3 shadow-[var(--tone-shadow-xs)] md:grid-cols-12">
            {/* Sidebar (90% neutral ground + 1% selected state) */}
            <aside className="flex flex-col justify-between gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-sidebar)] p-3 md:col-span-4">
              <div className="space-y-1">
                <div className="px-2 pb-1 text-[13px] font-medium text-[var(--tone-ink-muted)]">
                  {isZh ? "侧栏" : "Sidebar"}
                </div>
                {(
                  [
                    { id: "tokens", zh: "颜色", en: "Colors", count: "14" },
                    { id: "audit", zh: "对比度", en: "Contrast", count: "AA" },
                    { id: "exports", zh: "导出", en: "Export", count: "5" },
                  ] as const
                ).map((item) => {
                  const active = selectedNav === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedNav(item.id)}
                      className={[
                        "tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-2.5 py-2 text-[13.5px] font-medium transition-colors",
                        active
                          ? "bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]"
                          : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      <span className="truncate">{isZh ? item.zh : item.en}</span>
                      <span
                        className={[
                          "tone-tabular text-[13px]",
                          active ? "text-[var(--tone-accent-ink)]" : "text-[var(--tone-ink-muted)]",
                        ].join(" ")}
                      >
                        {item.count}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="tone-tabular rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-recessed)] px-2.5 py-2 text-[13px] text-[var(--tone-ink-muted)]">
                90% Sand · 9% Ink · 1% Accent
              </div>
            </aside>

            {/* Main Surface Card + List + Buttons + 5 Semantic Strips */}
            <div className="space-y-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] md:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[15px] font-semibold text-[var(--tone-ink)]">
                    {selectedNav === "tokens"
                      ? isZh
                        ? "状态提示与按钮"
                        : "Status messages & buttons"
                      : selectedNav === "audit"
                        ? isZh
                          ? "WCAG 2.1 AA 对比度校准"
                          : "WCAG 2.1 AA contrast check"
                        : isZh
                          ? "多端色板同步导出"
                          : "Cross-platform palette export"}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <ToneButton
                    variant="secondary"
                    size="xs"
                    onClick={() => setSelectedNav("tokens")}
                  >
                    {isZh ? "次要" : "Secondary"}
                  </ToneButton>
                  <ToneButton variant="primary" size="xs" onClick={() => setSelectedNav("audit")}>
                    {isZh ? "主要" : "Primary"}
                  </ToneButton>
                  <ToneButton variant="accent" size="xs" onClick={() => setSelectedNav("exports")}>
                    {isZh ? "强调" : "Accent"}
                  </ToneButton>
                </div>
              </div>

              {/* 5 Semantic Status Strips */}
              <div className="space-y-1.5">
                {SEMANTIC_STATUS_GROUPS.map((st) => {
                  const hex = resolvedColors[st.solid] || "";
                  const copied = copiedKey === `strip-${st.id}`;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => copy(`strip-${st.id}`, hex || `var(${st.solid})`)}
                      style={{
                        backgroundColor: `var(${st.soft})`,
                        borderColor: `var(${st.border})`,
                      }}
                      className="tone-focus flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border px-3 py-1.5 text-left transition-opacity hover:opacity-90"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <ToneBadge tone={st.id} variant="solid">
                          {isZh ? st.zh : st.en}
                        </ToneBadge>
                        <span
                          style={{ color: `var(${st.ink})` }}
                          className="truncate text-[13.5px] font-medium"
                        >
                          {isZh ? st.msgZh : st.msgEn}
                        </span>
                      </span>
                      <span
                        style={{ color: `var(${st.ink})` }}
                        className="tone-tabular shrink-0 font-mono text-[13px]"
                      >
                        {copied ? "✓" : hex || st.id}
                      </span>
                    </button>
                  );
                })}
              </div>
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
                  className="tone-focus tone-pressable tone-press-card group flex h-[86px] w-full cursor-pointer flex-col justify-between rounded-[var(--tone-radius-xl)] p-3 text-left hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="truncate text-[14px] font-semibold">{s.name}</span>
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
                    className="tone-tabular truncate font-mono text-[13px]"
                  >
                    {copied ? (isZh ? "已复制" : "Copied") : s.hex}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive Surface Elevation Hierarchy + Ink & Border Matrix */}
          <div className="space-y-4">
            {/* Nested Surface Diagram */}
            <div className="flex min-w-0 flex-col justify-between gap-3 rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)] p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[14px] font-semibold text-[var(--tone-ink)]">
                  {isZh ? "层级关系" : "Surface layers"}
                </span>
                <code className="font-mono text-[13px] text-[var(--tone-accent-ink)]">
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
                  <span className="text-[13px] font-medium text-[var(--tone-ink-muted)]">
                    {isZh ? "侧栏" : "Sidebar"}
                  </span>
                  <div
                    onMouseEnter={(e) => {
                      e.stopPropagation();
                      setActiveSurfaceLayer("--tone-bg-recessed");
                    }}
                    className={[
                      "mt-3 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-recessed)] px-2 py-1 text-[13px] text-[var(--tone-ink-muted)] ring-1 transition-[box-shadow]",
                      activeSurfaceLayer === "--tone-bg-recessed"
                        ? "ring-[var(--tone-accent)]"
                        : "ring-transparent",
                    ].join(" ")}
                  >
                    {isZh ? "凹槽" : "Recessed"}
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
                  <div className="flex items-center justify-between gap-2 text-[13px] text-[var(--tone-ink)]">
                    <span className="font-medium">{isZh ? "卡片表面" : "Surface"}</span>
                    <span className="tone-tabular font-mono text-[var(--tone-ink-muted)]">
                      {resolvedColors["--tone-bg-surface"] || "#FFFFFF"}
                    </span>
                  </div>
                  <div
                    onMouseEnter={(e) => {
                      e.stopPropagation();
                      setActiveSurfaceLayer("--tone-bg-elevated");
                    }}
                    className={[
                      "flex items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-elevated)] px-2.5 py-2 text-[13px] text-[var(--tone-ink)] shadow-[var(--tone-shadow-sm)] ring-1 transition-[box-shadow]",
                      activeSurfaceLayer === "--tone-bg-elevated"
                        ? "ring-[var(--tone-accent)]"
                        : "ring-transparent",
                    ].join(" ")}
                  >
                    <span className="font-medium">{isZh ? "浮起层" : "Elevated"}</span>
                    <span className="text-[var(--tone-ink-muted)]">
                      {isZh ? "轻阴影" : "Shadow"}
                    </span>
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
                        "tone-focus cursor-pointer rounded-[var(--tone-radius-md)] px-2.5 py-2 text-left ring-1 transition-colors",
                        active
                          ? "bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] ring-[var(--tone-accent)]"
                          : "bg-[var(--tone-bg)] ring-transparent hover:bg-[var(--tone-bg-surface)]",
                      ].join(" ")}
                    >
                      <div className="truncate text-[13.5px] font-medium text-[var(--tone-ink)]">
                        {copied ? (isZh ? "已复制" : "Copied") : isZh ? layer.roleZh : layer.roleEn}
                      </div>
                      <div className="tone-tabular truncate font-mono text-[13px] text-[var(--tone-ink-muted)]">
                        {resolvedColors[layer.token] || "—"}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Ink & Border 4-Step Compact Matrix */}
            <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5 rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)] p-4">
                <span className="block text-[14px] font-semibold text-[var(--tone-ink)]">
                  {isZh ? "文字层级" : "Text layers"}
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
                        className="tone-focus -mx-1.5 flex w-[calc(100%+12px)] cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-1.5 py-2 text-left transition-colors hover:bg-[var(--tone-bg-hover)]"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span
                            style={{ backgroundColor: `var(${sw.token})` }}
                            className="size-3.5 shrink-0 rounded-[4px] ring-1 ring-[var(--tone-border-strong)] ring-inset"
                          />
                          <span className="truncate text-[13.5px] font-medium text-[var(--tone-ink)]">
                            {copied ? (isZh ? "已复制" : "Copied") : isZh ? sw.roleZh : sw.roleEn}
                          </span>
                        </span>
                        <span className="tone-tabular shrink-0 font-mono text-[13px] text-[var(--tone-ink-muted)]">
                          {val}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-1.5 rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)] p-4">
                <span className="block text-[14px] font-semibold text-[var(--tone-ink)]">
                  {isZh ? "描边层级" : "Border layers"}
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
                        className="tone-focus -mx-1.5 flex w-[calc(100%+12px)] cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-1.5 py-2 text-left transition-colors hover:bg-[var(--tone-bg-hover)]"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <span
                            style={{ border: `2px solid var(${sw.token})` }}
                            className="size-3.5 shrink-0 rounded-[4px] bg-[var(--tone-bg)]"
                          />
                          <span className="truncate text-[13.5px] font-medium text-[var(--tone-ink)]">
                            {copied ? (isZh ? "已复制" : "Copied") : isZh ? sw.roleZh : sw.roleEn}
                          </span>
                        </span>
                        <span className="tone-tabular shrink-0 font-mono text-[13px] text-[var(--tone-ink-muted)]">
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
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[14px] font-semibold text-[var(--tone-ink)]">
                {isZh ? "14 阶中性色" : "14-step neutral scale"}
              </span>
              <span className="font-mono text-[13px] text-[var(--tone-ink-muted)]">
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
                    <div className="tone-tabular truncate text-[13px] font-medium text-[var(--tone-ink)]">
                      {copied ? "✓" : n.step}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={isZh ? "参考变量" : "Reference Tokens"} tokens={tokens} />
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
  accentHex: string;
  wcagText: string;
  titleInput: string;
  onTitleChange: (val: string) => void;
  autoDeploy: boolean;
  onAutoDeployChange: (val: boolean) => void;
  deployCount: number;
  onDeployClick: () => void;
}

function DualPolarityPane({
  polarity,
  locale,
  scopedStyle,
  accentHex,
  wcagText,
  titleInput,
  onTitleChange,
  autoDeploy,
  onAutoDeployChange,
  deployCount,
  onDeployClick,
}: DualPaneDemoProps) {
  const isZh = locale === "zh";
  const isDark = polarity === "dark";

  return (
    <div
      className={[
        isDark ? "dark" : "",
        "flex min-w-0 flex-col justify-between gap-3.5 rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg)] p-4 text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]",
      ].join(" ")}
      data-tone-mode={polarity}
      data-theme={polarity}
      style={{ ...scopedStyle, colorScheme: polarity }}
    >
      {/* Polarity Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] pb-2.5">
        <div className="flex items-center gap-1.5 text-[14px] font-semibold text-[var(--tone-ink)]">
          {isDark ? <Moon className="size-3.5" /> : <Sun className="size-3.5" />}
          <span>{isDark ? (isZh ? "深色" : "Dark") : isZh ? "浅色" : "Light"}</span>
        </div>
        <span className="tone-tabular font-mono text-[13px] text-[var(--tone-ink-muted)]">
          {accentHex} · {wcagText}
        </span>
      </div>

      {/* Composed Card (Surface + Specular Top Highlight in Dark) */}
      <div
        style={{
          boxShadow: isDark
            ? "var(--tone-specular-top), var(--tone-shadow-xs)"
            : "var(--tone-shadow-xs)",
        }}
        className="space-y-3.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-xs)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[14px] font-semibold text-[var(--tone-ink)]">
            {isZh ? "版本发布" : "Release"}
          </span>
          <div className="flex items-center gap-1.5">
            <ToneBadge tone="success" dot>
              {isZh ? "正常" : "Healthy"}
            </ToneBadge>
            <ToneBadge tone="ai">AI</ToneBadge>
          </div>
        </div>

        {/* Synced Input */}
        <ToneInput
          locale={locale}
          size="sm"
          value={titleInput}
          onChange={(e) => onTitleChange(e.target.value)}
          aria-label={isZh ? "版本名称" : "Release name"}
        />

        {/* Synced Switch */}
        <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3 py-2">
          <ToneSwitch
            checked={autoDeploy}
            onCheckedChange={onAutoDeployChange}
            label={isZh ? "检查通过后自动发布" : "Auto-publish when checks pass"}
          />
          <ToneBadge tone={autoDeploy ? "accent" : "neutral"} variant="soft">
            {autoDeploy ? (isZh ? "开启" : "ON") : isZh ? "关闭" : "OFF"}
          </ToneBadge>
        </div>

        {/* Synced Compact Table Showing Elevated / Surface Layers */}
        <div className="overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg)]">
          <div className="grid grid-cols-12 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2.5 py-2 text-[13px] font-medium text-[var(--tone-ink-secondary)]">
            <span className="col-span-5">{isZh ? "面板层级" : "Surface"}</span>
            <span className="col-span-4">{isZh ? "色值" : "HEX"}</span>
            <span className="col-span-3 text-right">{isZh ? "层级" : "Level"}</span>
          </div>
          {[
            {
              roleZh: "画布",
              roleEn: "Canvas",
              hex: isDark ? "#111110" : "#F7F7F5",
              tone: "neutral" as const,
              tag: "L0",
            },
            {
              roleZh: "卡片",
              roleEn: "Surface",
              hex: isDark ? "#151514" : "#FFFFFF",
              tone: "info" as const,
              tag: "L1",
            },
            {
              roleZh: "浮起",
              roleEn: "Elevated",
              hex: isDark ? "#222220" : "#FFFFFF",
              tone: "warning" as const,
              tag: "L2",
            },
          ].map((row) => (
            <div
              key={row.roleEn}
              className="grid grid-cols-12 items-center border-b border-[var(--tone-border-subtle)] px-2.5 py-2 text-[13.5px] last:border-b-0"
            >
              <span className="col-span-5 font-medium text-[var(--tone-ink)]">
                {isZh ? row.roleZh : row.roleEn}
              </span>
              <span className="tone-tabular col-span-4 font-mono text-[13px] text-[var(--tone-ink-muted)]">
                {row.hex}
              </span>
              <span className="col-span-3 text-right">
                <span className="tone-tabular text-[13px] text-[var(--tone-ink-muted)]">
                  {row.tag}
                </span>
              </span>
            </div>
          ))}
        </div>

        {/* Synced Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <ToneButton variant="primary" size="xs" onClick={onDeployClick}>
            {isZh ? "发布" : "Publish"}
          </ToneButton>
          <ToneButton variant="accent" size="xs" onClick={onDeployClick}>
            {isZh ? `再次发布 #${deployCount}` : `Publish again #${deployCount}`}
          </ToneButton>
        </div>
      </div>
    </div>
  );
}

function DarkModeTopic({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const { mode } = useGallery();
  const isDark = mode === "dark";
  const defaultReleaseTitle = isZh ? "2025 春季版本 2.4" : "Spring Release 2.4";
  const [accentId, setAccentId] = React.useState<string>("obsidian");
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
      value: "#111110",
      note: isZh ? "校准暖黑画布底色" : "Calibrated warm obsidian ground",
      swatch: "#111110",
    },
    {
      token: "--tone-bg-surface (dark)",
      value: "#151514",
      note: isZh ? "卡片底色，比画布稍亮一层" : "Elevated card surface layer",
      swatch: "#151514",
    },
    {
      token: "--tone-bg-elevated (dark)",
      value: "#222220",
      note: isZh ? "浮层与抽屉：层级越高，底色越亮" : "Higher elevation becomes lighter",
      swatch: "#222220",
    },
    {
      token: "--tone-specular-top",
      value: "inset 0 1px rgba(255,.075)",
      note: isZh ? "暗色模式 1px 顶部高光" : "1px top catchlight for dark depth",
    },
    {
      token: "--tone-accent (dark)",
      value: derived.darkVars["--tone-accent"].toUpperCase(),
      note: isZh ? "暗色模式 OKLCH 亮度与 AA 对比校准" : "Dark-mode OKLCH luminance & AA lift",
      swatch: derived.darkVars["--tone-accent"],
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="flex flex-wrap items-center gap-1.5">
          {TONE_ACCENT_PRESETS.map((preset) => {
            const active = accentId === preset.id;
            const swatchHex = isDark
              ? preset.calibrated.dark.accent
              : preset.calibrated.light.accent;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setAccentId(preset.id)}
                className={[
                  "tone-focus inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border px-2.5 text-[13.5px] font-medium transition-colors",
                  active
                    ? "border-[var(--tone-accent)] bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]"
                    : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                <span
                  style={{ backgroundColor: swatchHex }}
                  className="size-2.5 shrink-0 rounded-full ring-1 ring-[var(--tone-border)]"
                />
                <span>{isZh ? preset.labelZh : preset.labelEn}</span>
              </button>
            );
          })}
        </div>
        <ToneBadge tone="success" dot>
          {isZh ? "两侧实时同步" : "Mirrored live"}
        </ToneBadge>
      </SystemControlBar>

      <SystemStageFrame
        id="dual-polarity"
        tocLabel={isZh ? "浅色与深色实时对照" : "Live light & dark comparison"}
      >
        <div className="space-y-4">
          <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
            <DualPolarityPane
              polarity="light"
              locale={locale}
              scopedStyle={lightScope}
              accentHex={derived.lightVars["--tone-accent"].toUpperCase()}
              wcagText={`${derived.wcag.lightInk.grade} ${derived.wcag.lightInk.formatted}`}
              titleInput={titleInput}
              onTitleChange={setTitleInput}
              autoDeploy={autoDeploy}
              onAutoDeployChange={setAutoDeploy}
              deployCount={deployCount}
              onDeployClick={() => setDeployCount((n) => n + 1)}
            />

            <DualPolarityPane
              polarity="dark"
              locale={locale}
              scopedStyle={darkScope}
              accentHex={derived.darkVars["--tone-accent"].toUpperCase()}
              wcagText={`${derived.wcag.darkInk.grade} ${derived.wcag.darkInk.formatted}`}
              titleInput={titleInput}
              onTitleChange={setTitleInput}
              autoDeploy={autoDeploy}
              onAutoDeployChange={setAutoDeploy}
              deployCount={deployCount}
              onDeployClick={() => setDeployCount((n) => n + 1)}
            />
          </div>

          {/* Calibration Comparison Strip */}
          <div className="grid grid-cols-2 gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-3.5 sm:grid-cols-4">
            {[
              { labelZh: "画布底色", labelEn: "Canvas", pair: "#F7F7F5 ↔ #111110", mono: true },
              { labelZh: "卡片底色", labelEn: "Surface", pair: "#FFFFFF ↔ #151514", mono: true },
              { labelZh: "浮起层", labelEn: "Elevated", pair: "#FFFFFF ↔ #222220", mono: true },
              {
                labelZh: "边缘高光",
                labelEn: "Edge Cue",
                pair: isZh ? "阴影 ↔ 1px 高光" : "Shadow ↔ 1px Rim",
                mono: false,
              },
            ].map((item) => (
              <div key={item.labelEn} className="min-w-0 space-y-0.5">
                <div className="text-[13px] text-[var(--tone-ink-muted)]">
                  {isZh ? item.labelZh : item.labelEn}
                </div>
                <div
                  className={[
                    "tone-tabular truncate text-[13.5px] font-medium text-[var(--tone-ink)]",
                    item.mono ? "font-mono" : "",
                  ].join(" ")}
                >
                  {item.pair}
                </div>
              </div>
            ))}
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={isZh ? "参考变量" : "Reference Tokens"} tokens={tokens} />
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
  const isZh = locale === "zh";
  const [fontScale, setFontScale] = React.useState<FontSizePreset>("15");
  const [currency, setCurrency] = React.useState<"CNY" | "USD">(() => (isZh ? "CNY" : "USD"));
  const [scenarioIdx, setScenarioIdx] = React.useState(0);

  React.useEffect(() => {
    setCurrency(isZh ? "CNY" : "USD");
  }, [isZh]);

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
      badge: isZh ? "默认" : "Default",
      badgeTone: "accent" as const,
    },
    {
      token: "--tone-text-caption",
      px: Math.max(basePx - 1, 14),
      roleZh: "常规控件 · 卡片",
      roleEn: "Controls & cards",
      sampleZh: "按钮、表单项、侧边栏与卡片正文",
      sampleEn: "Buttons, forms, sidebar & cards",
    },
    {
      token: "--tone-text-sm",
      px: Math.max(basePx - 2, 13),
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
      badge: isZh ? "12px 最小字号" : "12px Floor",
      badgeTone: "warning" as const,
    },
  ];

  const tokens: readonly SystemTokenItem[] = [
    {
      token: "--tone-ui-font-size",
      value: `${fontScale}px (default 15px)`,
      note: isZh ? "默认正文基准字号" : "Default UI body size",
    },
    {
      token: "--tone-text-caption",
      value: `${Math.max(basePx - 1, 14)}px (floor 14px)`,
      note: isZh ? "常规控件、表单与卡片文字" : "Standard controls, forms & cards",
    },
    {
      token: "--tone-text-sm",
      value: `${Math.max(basePx - 2, 13)}px (floor 13px)`,
      note: isZh ? "表格、次级标签与代码读数" : "Tables, secondary metadata & code",
    },
    {
      token: "--tone-text-xs",
      value: `${Math.max(basePx - 3, 12)}px (floor 12px)`,
      note: isZh ? "最小字号，仅限徽章、kbd 与刻度" : "Hard floor: badges, kbd & ticks",
    },
    {
      token: "--tone-font-display",
      value: "Instrument Sans + MiSans VF",
      note: isZh ? "展示标题与大号 KPI 字族" : "Architectural display & KPI face",
    },
    {
      token: "--tone-font-sans",
      value: "Inter v4.1 (opsz) + MiSans VF / 鸿蒙 / OPPO",
      note: isZh
        ? "光学字号正文、4 套可切换大厂可变中文字库（100% 舒展比例）与清晰抗锯齿"
        : "Optical UI sans, 4 switchable flagship CJK presets (100% scale) & crisp antialiasing",
    },
    {
      token: "--tone-font-mono",
      value: "IBM Plex Mono (zero / ss03)",
      note: isZh
        ? "仅用于代码、色值、版本号与按键；常规数字一律 font-sans tone-tabular"
        : "Strictly code, hex, versions & kbd; ordinary numbers use font-sans tone-tabular",
    },
    {
      token: "--tone-tracking-heading",
      value: "en -0.015em / zh 0em",
      note: isZh
        ? "语言感知标题字距：英文光学收紧、中文 0em 舒展不挤字"
        : "Language-aware heading tracking: tight Latin optics, neutral 0em for CJK",
    },
    {
      token: ".tone-tabular",
      value: "tabular-nums lining-nums",
      note: isZh ? "表格、KPI 与时间等宽数字" : "Tabular numerals for metrics & tables",
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="tone-no-scrollbar max-w-full overflow-x-auto">
          <ToneSegmentedControl
            ariaLabel={isZh ? "基准字号缩放" : "Base UI font scale"}
            size="sm"
            surface="default"
            value={fontScale}
            onChange={setFontScale}
            options={[
              { value: "13", label: "13px" },
              { value: "14", label: "14px" },
              { value: "15", label: isZh ? "15px 默认" : "15px Default" },
              { value: "16", label: "16px" },
            ]}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <ToneSegmentedControl
            ariaLabel={isZh ? "金额币种" : "Currency format"}
            size="sm"
            surface="default"
            value={currency}
            onChange={setCurrency}
            options={[
              { value: "CNY", label: "¥ CNY" },
              { value: "USD", label: "$ USD" },
            ]}
          />
          <ToneButton
            variant="outline"
            size="xs"
            onClick={() => setScenarioIdx((n) => (n + 1) % FINANCIAL_SCENARIOS.length)}
          >
            <RefreshCw className="size-3" />
            <span>{isZh ? "换一组数字" : "New numbers"}</span>
          </ToneButton>
        </div>
      </SystemControlBar>

      <SystemStageFrame
        id="type-specimen"
        tocLabel={isZh ? "字号阶梯、等宽与字重" : "Type floor, tabular & weights"}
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
                  fontSize: "20px",
                  letterSpacing: isZh ? "-0.004em" : "-0.024em",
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
                  fontSize: "17px",
                } as React.CSSProperties,
              },
              {
                roleZh: "精选可变中文（可切换）",
                roleEn: "Curated Variable CJK",
                family: "MiSans VF / HarmonyOS / OPPO",
                token: "100% · Theme Studio",
                sampleZh: "克制清晰、挺拔耐读",
                sampleEn: "简体中文 · 4 套大厂预设",
                style: {
                  fontFamily: "var(--tone-font-sans)",
                  fontWeight: 500,
                  fontSize: "17px",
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
                  fontSize: "16px",
                } as React.CSSProperties,
              },
            ].map((card) => (
              <div
                key={card.family}
                className="flex min-w-0 flex-col justify-between gap-2.5 rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] px-4 py-3.5 shadow-[var(--tone-shadow-xs)]"
              >
                <div className="flex items-center justify-between gap-2 text-[13px] text-[var(--tone-ink-muted)]">
                  <span className="shrink-0">{isZh ? card.roleZh : card.roleEn}</span>
                  <span className="truncate font-mono text-[12px]">{card.token}</span>
                </div>
                <div style={card.style} className="truncate text-[var(--tone-ink)]">
                  {isZh ? card.sampleZh : card.sampleEn}
                </div>
                <div className="truncate text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                  {card.family}
                </div>
              </div>
            ))}
          </div>

          {/* Type Scale Floor Ladder (15px Body / 14px Controls / 13px Tables / 12px Hard Floor) */}
          <div className="overflow-hidden rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-2.5">
              <span className="text-[14px] font-semibold text-[var(--tone-ink)]">
                {isZh ? "字号阶梯与最小字号" : "Type scale & floor"}
              </span>
            </div>
            <div className="divide-y divide-[var(--tone-border-subtle)]">
              {scaleLadder.map((step) => (
                <div
                  key={step.token}
                  className="grid grid-cols-1 items-center gap-2 px-4 py-3 sm:grid-cols-12"
                >
                  <div className="flex items-center gap-2 sm:col-span-5">
                    <span className="tone-tabular w-11 shrink-0 text-[14px] font-semibold text-[var(--tone-ink)]">
                      {step.px}px
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[13.5px] font-medium text-[var(--tone-ink)]">
                        {isZh ? step.roleZh : step.roleEn}
                      </span>
                      <code className="block truncate font-mono text-[13px] text-[var(--tone-ink-muted)]">
                        {step.token}
                      </code>
                    </span>
                  </div>
                  <div className="flex min-w-0 items-center justify-between gap-2 sm:col-span-7">
                    <span
                      style={{ fontSize: `var(${step.token})` }}
                      className="truncate text-[var(--tone-ink-secondary)]"
                    >
                      {isZh ? step.sampleZh : step.sampleEn}
                    </span>
                    {step.badge ? (
                      <ToneBadge tone={step.badgeTone} variant="soft" className="shrink-0">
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
              <div className="rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg)] p-4 shadow-[var(--tone-shadow-xs)] sm:p-5">
                <ToneProse size="sm" lang={isZh ? "zh" : "en"}>
                  {isZh ? (
                    <>
                      <h3>中英混排</h3>
                      <p>
                        正文基准为 {fontScale}px，英文采用 Inter v4.1（含光学字号与 1.62 行高），
                        展示标题采用 Instrument Sans；中文默认内置小米 MiSans VF
                        可变字库，可在顶部外观调色台切换华为 HarmonyOS Sans、OPPO Sans 4.0
                        或系统原生字体。统一遵循 400 / 500 / 600 三档字重、1.72
                        中文行高与全局抗锯齿，纯 HTML 或离线项目亦可直接获取{" "}
                        <a
                          href="https://github.com/realchendahuang/tonenote/releases/tag/fonts-v1"
                          target="_blank"
                          rel="noreferrer"
                          className="underline decoration-[var(--tone-border-strong)] underline-offset-4 hover:text-[var(--tone-ink)]"
                        >
                          GitHub Releases 离线字体包
                        </a>
                        ，确保跨 macOS、Windows 与 Linux 观感一致。
                      </p>
                    </>
                  ) : (
                    <>
                      <h3>Latin and CJK</h3>
                      <p>
                        Body copy sits at {fontScale}px. Latin pairs Instrument Sans for display
                        headings with Inter v4.1 (optical sizing 14–32, 1.62 leading) for UI copy,
                        while CJK defaults to self-hosted Xiaomi MiSans VF at 100% natural scale —
                        switchable live in Theme Studio to HarmonyOS Sans, OPPO Sans 4.0, or system
                        native fonts, with{" "}
                        <a
                          href="https://github.com/realchendahuang/tonenote/releases/tag/fonts-v1"
                          target="_blank"
                          rel="noreferrer"
                          className="underline decoration-[var(--tone-border-strong)] underline-offset-4 hover:text-[var(--tone-ink)]"
                        >
                          GitHub Releases offline bundles
                        </a>{" "}
                        for static HTML and non-npm projects.
                      </p>
                    </>
                  )}
                </ToneProse>
              </div>

              {/* CLI Mono Line & Kbd Strip */}
              <div className="space-y-2.5 rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)] p-4">
                <div className="flex items-center justify-between gap-2 text-[13px] text-[var(--tone-ink-muted)]">
                  <span className="font-mono">--tone-font-mono</span>
                  <span className="font-mono">0123456789</span>
                </div>
                <div className="tone-no-scrollbar overflow-x-auto rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-3 py-2">
                  <code
                    style={{ fontSize: "var(--tone-text-sm)", fontFamily: "var(--tone-font-mono)" }}
                    className="whitespace-nowrap text-[var(--tone-ink)]"
                  >
                    npx shadcn add @tone/button
                  </code>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[13.5px] text-[var(--tone-ink-secondary)]">
                  <span>{isZh ? "快捷键" : "Shortcuts"}</span>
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
              <div className="overflow-hidden rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-2.5">
                  <span className="text-[14px] font-semibold text-[var(--tone-ink)]">
                    {isZh ? "等宽金额对齐" : "Tabular number alignment"}
                  </span>
                  <span className="font-mono text-[12px] text-[var(--tone-ink-muted)]">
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
                        {isZh ? row.metricZh : row.metricEn}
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
              <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg)]">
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
                    <div className="flex items-center justify-between gap-2 text-[13px] text-[var(--tone-ink-muted)]">
                      <span className="tone-tabular font-medium">{w.name}</span>
                      <span>{isZh ? w.roleZh : w.roleEn}</span>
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
                      {isZh ? w.sampleZh : w.sampleEn}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={isZh ? "参考变量" : "Reference Tokens"} tokens={tokens} />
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
    <span className="tone-tabular inline-flex items-center gap-1 rounded-[4px] border border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)] px-1.5 py-0.5 text-[12px] font-medium text-[var(--tone-accent-ink)]">
      <span>{px}px</span>
      {label ? <span className="text-[var(--tone-ink-muted)]">{label}</span> : null}
    </span>
  );
}

function LayoutTopic({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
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
      note: isZh ? "图标与文字、紧凑徽章间距" : "Icon-label & compact chip gap",
    },
    {
      token: "--tone-gap-field",
      value: "12px",
      note: isZh ? "表单字段与控件组间距" : "Form field & control rhythm",
    },
    {
      token: "--tone-card-p",
      value: "20px",
      note: isZh ? "标准卡片内边距" : "Standard card internal padding",
    },
    {
      token: "--tone-gap-section",
      value: "24px",
      note: isZh ? "页面主要区块纵向间隔" : "Major vertical section separation",
    },
    {
      token: "--tone-measure-prose",
      value: "65ch",
      note: isZh ? "长文最佳行宽（中文约 34 字/行）" : "Optimal reading line length",
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="tone-no-scrollbar max-w-full overflow-x-auto">
          <ToneSegmentedControl
            ariaLabel={isZh ? "切换响应式断点" : "Switch responsive breakpoint"}
            size="sm"
            surface="default"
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
          label={isZh ? "显示间距标尺" : "Show spacing guides"}
        />
      </SystemControlBar>

      <SystemStageFrame
        id="layout-blueprint"
        tocLabel={isZh ? "断点栅格与间距刻度" : "Breakpoints & spacing scale"}
      >
        <div className="space-y-5">
          {/* Interactive Page Wireframe Skeleton with Blueprint Columns & Live Spacing Guides */}
          <div className="relative overflow-hidden rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg)] p-4 shadow-[var(--tone-shadow-xs)] sm:p-5">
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
                    className="h-full rounded-[4px] bg-[var(--tone-accent)]/[0.06] ring-1 ring-[var(--tone-accent)]/12"
                  />
                ))}
              </div>
            ) : null}

            <div className="relative z-10 flex flex-col">
              {/* 1. Page Header Skeleton */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] px-4 py-3 shadow-[var(--tone-shadow-xs)]">
                <div className="flex items-center gap-2">
                  <Layers className="size-4 text-[var(--tone-ink-muted)]" />
                  <span className="text-[14px] font-semibold text-[var(--tone-ink)]">
                    {isZh ? meta.sceneZh : meta.sceneEn}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {showGuides ? <SpacingGuideBadge px={6} label="inline" /> : null}
                </div>
              </div>

              {/* Section Gap Ruler (24px) */}
              <div
                className={[
                  "flex items-center justify-center transition-[height,margin,background-color,border-color]",
                  showGuides
                    ? "my-1.5 h-7 rounded border border-dashed border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)]/60"
                    : "h-6",
                ].join(" ")}
              >
                {showGuides ? <SpacingGuideBadge px={24} label="section" /> : null}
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
                      <span className="text-[14px] font-medium text-[var(--tone-ink)]">
                        {isZh ? card.titleZh : card.titleEn}
                      </span>
                      {showGuides ? <SpacingGuideBadge px={card.guidePx} /> : null}
                    </div>
                    <div className="tone-tabular mt-2 text-[13px] text-[var(--tone-ink-muted)]">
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
                    ? "my-1.5 h-7 rounded border border-dashed border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)]/50"
                    : "h-4",
                ].join(" ")}
              >
                {showGuides ? <SpacingGuideBadge px={16} label="gutter" /> : null}
              </div>

              {/* 3. Form Field Group + 65ch Prose Block */}
              <div className="grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="space-y-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14px] font-semibold text-[var(--tone-ink)]">
                      {isZh ? "表单字段" : "Form fields"}
                    </span>
                    {showGuides ? <SpacingGuideBadge px={12} label="field" /> : null}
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
                      aria-label={isZh ? "域名示例" : "Domain sample"}
                    />
                    <div className="flex flex-wrap items-center gap-1.5">
                      <ToneButton variant="primary" size="xs" onClick={() => setDomainSaved(true)}>
                        {domainSaved ? (isZh ? "已保存" : "Saved") : isZh ? "保存" : "Save"}
                      </ToneButton>
                      <ToneButton
                        variant="secondary"
                        size="xs"
                        onClick={() => {
                          setDomainValue("tonenote.chendahuang.com");
                          setDomainSaved(false);
                        }}
                      >
                        {isZh ? "重置" : "Reset"}
                      </ToneButton>
                      {showGuides ? <SpacingGuideBadge px={6} /> : null}
                    </div>
                  </div>
                </div>

                {/* 65ch Prose Measure Block */}
                <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)] lg:col-span-7">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[14px] font-semibold text-[var(--tone-ink)]">
                      {isZh ? "正文行宽" : "Reading measure"}
                    </span>
                    <span className="font-mono text-[13px] text-[var(--tone-accent-ink)]">
                      max-width: 65ch
                    </span>
                  </div>
                  <p
                    className={[
                      "max-w-[65ch] text-[14.5px] leading-[1.7] text-[var(--tone-ink-secondary)]",
                      showGuides ? "border-r-2 border-dashed border-[var(--tone-accent)] pr-3" : "",
                    ].join(" ")}
                  >
                    {isZh
                      ? "控制每行阅读长度在 65ch 以内（中文约 32–36 个汉字）。"
                      : "Running prose is capped at 65ch."}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4px Spacing Scale Ruler */}
          <div className="rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)] p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-[14px] font-semibold text-[var(--tone-ink)]">
                {isZh ? "间距刻度" : "Spacing scale"}
              </span>
              <span className="font-mono text-[13px] text-[var(--tone-ink-muted)]">
                --tone-space-1 .. 16
              </span>
            </div>
            <div className="grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2">
              {SPACING_RULER.map((sp) => {
                const copied = copiedKey === sp.token;
                return (
                  <button
                    key={sp.token}
                    type="button"
                    onClick={() => copy(sp.token, `var(${sp.token})`)}
                    className="tone-focus flex w-full cursor-pointer items-center gap-3 rounded-[var(--tone-radius-sm)] px-1.5 py-1.5 text-left hover:bg-[var(--tone-bg-hover)]"
                  >
                    <span className="tone-tabular w-12 shrink-0 text-[13px] font-medium text-[var(--tone-ink)]">
                      {copied ? "✓" : `${sp.px}px`}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div
                        style={{ width: `${Math.max(6, Math.min(100, (sp.px / 64) * 100))}%` }}
                        className="h-2 rounded-full bg-[var(--tone-primary)]/80"
                      />
                    </div>
                    <code className="shrink-0 font-mono text-[13px] text-[var(--tone-ink-muted)]">
                      space-{sp.name}
                    </code>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={isZh ? "参考变量" : "Reference Tokens"} tokens={tokens} />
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

function DensityTopic({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const { copiedKey, copy } = useCopyToken();
  const [density, setDensity] = React.useState<DensityMode>("default");
  const [filterText, setFilterText] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("TN-201");
  const [emailNotify, setEmailNotify] = React.useState(true);
  const [webhookUrl, setWebhookUrl] = React.useState("https://api.tonenote.dev/hooks");
  const [densitySaved, setDensitySaved] = React.useState(false);

  const spec = DENSITY_SPECS[density];

  const visibleRows = DENSITY_ROWS.filter((r) => {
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
      note: isZh ? "按钮、输入框、下拉统一高度" : "Unified button, input & select height",
    },
    {
      token: "--tone-row-py",
      value: `${spec.rowPy} (6 / 10 / 14)`,
      note: isZh ? "表格与列表项上下内边距" : "Table & list row vertical padding",
    },
    {
      token: "--tone-card-p",
      value: `${spec.cardP} (14 / 20 / 24)`,
      note: isZh ? "卡片与面板内边距" : "Card & panel container padding",
    },
    {
      token: "--tone-gap-field",
      value: `${spec.gapField} (8 / 12 / 16)`,
      note: isZh ? "表单与工具栏字段间距" : "Form field & toolbar spacing",
    },
  ];

  return (
    <div className="min-w-0 space-y-5">
      <SystemControlBar>
        <div className="tone-no-scrollbar max-w-full overflow-x-auto">
          <ToneSegmentedControl
            ariaLabel={isZh ? "切换信息密度档位" : "Switch density tier"}
            size="sm"
            surface="default"
            value={density}
            onChange={setDensity}
            options={[
              { value: "compact", label: isZh ? "紧凑 Compact · 30px" : "Compact · 30px" },
              { value: "default", label: isZh ? "默认 Default · 36px" : "Default · 36px" },
              { value: "spacious", label: isZh ? "宽松 · 44px" : "Spacious · 44px" },
            ]}
          />
        </div>
      </SystemControlBar>

      <SystemStageFrame
        id="density-workspace"
        tocLabel={isZh ? "信息密度实时预览" : "Live density workspace"}
      >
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
                className="tone-focus cursor-pointer rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] px-3 py-2 text-left shadow-[var(--tone-shadow-xs)] transition-colors hover:bg-[var(--tone-bg-hover)]"
              >
                <div className="truncate font-mono text-[13px] text-[var(--tone-ink-muted)]">
                  {copiedKey === item.k ? (isZh ? "已复制" : "Copied") : item.k}
                </div>
                <div className="tone-tabular text-[15px] font-semibold text-[var(--tone-ink)]">
                  {item.v}
                </div>
              </button>
            ))}
          </div>

          {/* Live Composed Workspace inside [data-tone-density] */}
          <div
            data-tone-density={density}
            style={{ padding: "var(--tone-card-p)", gap: "var(--tone-gap-field)" }}
            className="flex flex-col rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-stage)] transition-[padding,gap] duration-[var(--tone-dur-control)]"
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
                placeholder={isZh ? "搜索任务..." : "Search tasks..."}
                wrapperClassName="min-w-[160px] flex-1"
              />
              <div className="flex items-center gap-2">
                <ToneButton variant="secondary" onClick={() => setFilterText("")}>
                  {isZh ? "清空" : "Clear"}
                </ToneButton>
                <ToneButton variant="primary">
                  <Plus className="size-3.5" />
                  <span>{isZh ? "新建" : "New"}</span>
                </ToneButton>
              </div>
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
                      <span className="text-[14px] text-[var(--tone-ink-muted)]">
                        {isZh ? "无匹配记录" : "No matching entries"}
                      </span>
                      <ToneButton size="xs" variant="outline" onClick={() => setFilterText("")}>
                        {isZh ? "清除筛选" : "Clear filter"}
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
                            "tone-focus flex w-full min-w-0 cursor-pointer items-center justify-between gap-2.5 px-3.5 text-left text-[14px] transition-[padding,background-color] duration-[var(--tone-dur-control)]",
                            active
                              ? "bg-[var(--tone-bg-selected)]"
                              : "hover:bg-[var(--tone-bg-hover)]",
                          ].join(" ")}
                        >
                          <span className="flex min-w-0 items-center gap-2">
                            <span className="tone-tabular shrink-0 text-[13px] text-[var(--tone-ink-muted)]">
                              {row.id}
                            </span>
                            <span className="truncate font-medium text-[var(--tone-ink)]">
                              {isZh ? row.zh : row.en}
                            </span>
                          </span>
                          <span className="flex shrink-0 items-center gap-2">
                            <ToneBadge tone={row.tone} variant="soft">
                              {isZh ? row.tagZh : row.tagEn}
                            </ToneBadge>
                            <span className="tone-tabular hidden text-[13px] text-[var(--tone-ink-muted)] sm:inline">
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
                  <div className="text-[14.5px] font-semibold text-[var(--tone-ink)]">
                    {isZh ? "通知设置" : "Notifications"}
                  </div>
                  <ToneInput
                    locale={locale}
                    value={webhookUrl}
                    onChange={(e) => setWebhookUrl(e.target.value)}
                    aria-label={isZh ? "通知地址" : "Notification URL"}
                  />
                  <ToneSwitch
                    checked={emailNotify}
                    onCheckedChange={setEmailNotify}
                    label={isZh ? "发布失败时邮件提醒我" : "Email me when a release fails"}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[var(--tone-border-subtle)] pt-3">
                  <ToneButton
                    variant="outline"
                    onClick={() => {
                      setWebhookUrl("https://api.tonenote.dev/hooks");
                      setEmailNotify(true);
                      setDensitySaved(false);
                    }}
                  >
                    {isZh ? "重置" : "Reset"}
                  </ToneButton>
                  <ToneButton variant="primary" onClick={() => setDensitySaved(true)}>
                    {densitySaved
                      ? isZh
                        ? "已保存"
                        : "Saved"
                      : isZh
                        ? "保存变更"
                        : "Save Changes"}
                  </ToneButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SystemStageFrame>

      <SystemSpecFooter tokensTitle={isZh ? "参考变量" : "Reference Tokens"} tokens={tokens} />
    </div>
  );
}

/* ==========================================================================
 * Exported Group Router
 * ========================================================================== */

export function FoundationsCoreGroupTopic({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}): React.ReactElement | null {
  switch (slug) {
    case "tokens":
      return <TokensTopic locale={locale} />;
    case "color":
      return <ColorTopic locale={locale} />;
    case "dark-mode":
      return <DarkModeTopic locale={locale} />;
    case "typography":
      return <TypographyTopic locale={locale} />;
    case "layout":
      return <LayoutTopic locale={locale} />;
    case "density":
      return <DensityTopic locale={locale} />;
    default:
      return null;
  }
}
