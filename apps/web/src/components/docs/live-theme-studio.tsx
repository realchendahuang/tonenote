import {
  TONE_SPRING_GENTLE,
  TONE_SPRING_SNAPPY,
  ToneBadge,
  ToneButton,
  ToneCard,
  ToneCardContent,
  ToneCardHeader,
  ToneCardTitle,
  ToneGlass,
  ToneInput,
  ToneProgress,
  ToneSlider,
  ToneSwitch,
} from "@registry/systems/brands/tone/primitives";
import type { Locale } from "@tonenote/core";
import { Check, Copy, Globe, RotateCcw } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { InstallCommand } from "@/components/docs/install-command";
import {
  ArchitecturalOpticalBackdrop,
  useHostDarkMode,
} from "@/components/docs/optical-demo-stage";

// Aligned 1:1 with Tone UI Single Standard & apps/web/worker/routes/registry.ts
type ToneAccentKnob = "blue" | "emerald" | "violet" | "amber" | "rose" | "mono";
type ToneFontSizeKnob = "13" | "14" | "15" | "16";
type ToneDensityKnob = "compact" | "default" | "spacious";
type ToneSurfaceKnob = "liquid-glass" | "solid";
type ToneMotionKnob = "fluid" | "crisp" | "instant";

interface AccentModeSpec {
  accent: string;
  solid: string;
  solidHover: string;
  onAccent: string;
  hover: string;
  ink: string;
  soft: string;
  border: string;
  ring: string;
  selectionBg: string;
}

const ACCENT_PRESETS: Record<
  ToneAccentKnob,
  {
    labelZh: string;
    labelEn: string;
    swatch: string;
    light: AccentModeSpec;
    dark: AccentModeSpec;
  }
> = {
  blue: {
    labelZh: "信号蓝",
    labelEn: "Blue",
    swatch: "#0b7fff",
    light: {
      accent: "#0b7fff",
      solid: "#0066dd",
      solidHover: "#0055bb",
      onAccent: "#ffffff",
      hover: "#0066dd",
      ink: "#0066dd",
      soft: "#eff6ff",
      border: "#bfdbfe",
      ring: "rgba(11, 127, 255, 0.28)",
      selectionBg: "rgba(11, 127, 255, 0.18)",
    },
    dark: {
      accent: "#4099ff",
      solid: "#4099ff",
      solidHover: "#60aaff",
      onAccent: "#09090b",
      hover: "#60aaff",
      ink: "#7dc0ff",
      soft: "rgba(64, 153, 255, 0.14)",
      border: "rgba(64, 153, 255, 0.3)",
      ring: "rgba(64, 153, 255, 0.35)",
      selectionBg: "rgba(64, 153, 255, 0.28)",
    },
  },
  emerald: {
    labelZh: "翡翠绿",
    labelEn: "Emerald",
    swatch: "#059669",
    light: {
      accent: "#059669",
      solid: "#047857",
      solidHover: "#065f46",
      onAccent: "#ffffff",
      hover: "#047857",
      ink: "#047857",
      soft: "#ecfdf5",
      border: "#a7f3d0",
      ring: "rgba(5, 150, 105, 0.28)",
      selectionBg: "rgba(5, 150, 105, 0.18)",
    },
    dark: {
      accent: "#34d399",
      solid: "#34d399",
      solidHover: "#6ee7b7",
      onAccent: "#09090b",
      hover: "#6ee7b7",
      ink: "#6ee7b7",
      soft: "rgba(52, 211, 153, 0.14)",
      border: "rgba(52, 211, 153, 0.3)",
      ring: "rgba(52, 211, 153, 0.35)",
      selectionBg: "rgba(52, 211, 153, 0.24)",
    },
  },
  violet: {
    labelZh: "靛紫",
    labelEn: "Violet",
    swatch: "#7c3aed",
    light: {
      accent: "#7c3aed",
      solid: "#6d28d9",
      solidHover: "#5b21b6",
      onAccent: "#ffffff",
      hover: "#6d28d9",
      ink: "#6d28d9",
      soft: "#f5f3ff",
      border: "#ddd6fe",
      ring: "rgba(124, 58, 237, 0.28)",
      selectionBg: "rgba(124, 58, 237, 0.18)",
    },
    dark: {
      accent: "#a78bfa",
      solid: "#a78bfa",
      solidHover: "#c4b5fd",
      onAccent: "#09090b",
      hover: "#c4b5fd",
      ink: "#c4b5fd",
      soft: "rgba(167, 139, 250, 0.14)",
      border: "rgba(167, 139, 250, 0.3)",
      ring: "rgba(167, 139, 250, 0.35)",
      selectionBg: "rgba(167, 139, 250, 0.24)",
    },
  },
  amber: {
    labelZh: "琥珀",
    labelEn: "Amber",
    swatch: "#d97706",
    light: {
      accent: "#d97706",
      solid: "#b45309",
      solidHover: "#92400e",
      onAccent: "#ffffff",
      hover: "#b45309",
      ink: "#b45309",
      soft: "#fffbeb",
      border: "#fde68a",
      ring: "rgba(217, 119, 6, 0.28)",
      selectionBg: "rgba(217, 119, 6, 0.18)",
    },
    dark: {
      accent: "#fbbf24",
      solid: "#fbbf24",
      solidHover: "#fcd34d",
      onAccent: "#09090b",
      hover: "#fcd34d",
      ink: "#fcd34d",
      soft: "rgba(251, 191, 36, 0.14)",
      border: "rgba(251, 191, 36, 0.3)",
      ring: "rgba(251, 191, 36, 0.35)",
      selectionBg: "rgba(251, 191, 36, 0.24)",
    },
  },
  rose: {
    labelZh: "玫瑰",
    labelEn: "Rose",
    swatch: "#e11d48",
    light: {
      accent: "#e11d48",
      solid: "#be123c",
      solidHover: "#9f1239",
      onAccent: "#ffffff",
      hover: "#be123c",
      ink: "#be123c",
      soft: "#fff1f2",
      border: "#fecdd3",
      ring: "rgba(225, 29, 72, 0.28)",
      selectionBg: "rgba(225, 29, 72, 0.18)",
    },
    dark: {
      accent: "#fb7185",
      solid: "#fb7185",
      solidHover: "#fda4af",
      onAccent: "#09090b",
      hover: "#fda4af",
      ink: "#fda4af",
      soft: "rgba(251, 113, 133, 0.14)",
      border: "rgba(251, 113, 133, 0.3)",
      ring: "rgba(251, 113, 133, 0.35)",
      selectionBg: "rgba(251, 113, 133, 0.24)",
    },
  },
  mono: {
    labelZh: "单色",
    labelEn: "Mono",
    swatch: "#27272a",
    light: {
      accent: "#09090b",
      solid: "#09090b",
      solidHover: "#27272a",
      onAccent: "#ffffff",
      hover: "#27272a",
      ink: "#09090b",
      soft: "#f4f4f5",
      border: "#d4d4d8",
      ring: "rgba(9, 9, 11, 0.22)",
      selectionBg: "rgba(9, 9, 11, 0.14)",
    },
    dark: {
      accent: "#fafafa",
      solid: "#fafafa",
      solidHover: "#e4e4e7",
      onAccent: "#09090b",
      hover: "#e4e4e7",
      ink: "#fafafa",
      soft: "rgba(255, 255, 255, 0.1)",
      border: "rgba(255, 255, 255, 0.22)",
      ring: "rgba(255, 255, 255, 0.28)",
      selectionBg: "rgba(255, 255, 255, 0.22)",
    },
  },
};

const FONT_SIZE_PRESETS: Record<
  ToneFontSizeKnob,
  { px: string; labelZh: string; labelEn: string }
> = {
  "13": { px: "13px", labelZh: "13px 紧凑", labelEn: "13px" },
  "14": { px: "14px", labelZh: "14px 标准", labelEn: "14px" },
  "15": { px: "15px", labelZh: "15px 舒适", labelEn: "15px" },
  "16": { px: "16px", labelZh: "16px 大字", labelEn: "16px" },
};

const DENSITY_PRESETS: Record<
  ToneDensityKnob,
  {
    rowPy: string;
    cardP: string;
    controlH: string;
    labelZh: string;
    labelEn: string;
  }
> = {
  compact: {
    rowPy: "6px",
    cardP: "14px",
    controlH: "30px",
    labelZh: "紧凑",
    labelEn: "Compact",
  },
  default: {
    rowPy: "10px",
    cardP: "20px",
    controlH: "36px",
    labelZh: "标准",
    labelEn: "Default",
  },
  spacious: {
    rowPy: "12px",
    cardP: "24px",
    controlH: "40px",
    labelZh: "舒展",
    labelEn: "Spacious",
  },
};

const SURFACE_PRESETS: Record<
  ToneSurfaceKnob,
  {
    labelZh: string;
    labelEn: string;
    captionZh: string;
    captionEn: string;
  }
> = {
  "liquid-glass": {
    labelZh: "液态玻璃",
    labelEn: "Liquid Glass",
    captionZh: "默认",
    captionEn: "Default",
  },
  solid: {
    labelZh: "纯实色",
    labelEn: "Solid",
    captionZh: "无障碍降级",
    captionEn: "Reduced transparency",
  },
};

const MOTION_PRESETS: Record<
  ToneMotionKnob,
  {
    instant: string;
    micro: string;
    control: string;
    surface: string;
    sheet: string;
    spring: string;
    labelZh: string;
    labelEn: string;
  }
> = {
  fluid: {
    instant: "75ms",
    micro: "110ms",
    control: "160ms",
    surface: "220ms",
    sheet: "300ms",
    spring: "360ms",
    labelZh: "流体",
    labelEn: "Fluid",
  },
  crisp: {
    instant: "60ms",
    micro: "90ms",
    control: "130ms",
    surface: "180ms",
    sheet: "240ms",
    spring: "260ms",
    labelZh: "利落",
    labelEn: "Crisp",
  },
  instant: {
    instant: "0ms",
    micro: "40ms",
    control: "75ms",
    surface: "100ms",
    sheet: "140ms",
    spring: "160ms",
    labelZh: "瞬时",
    labelEn: "Instant",
  },
};

const GLOBAL_THEME_VARS = [
  "--tone-accent",
  "--tone-accent-solid",
  "--tone-accent-solid-hover",
  "--tone-ink-on-accent",
  "--tone-accent-hover",
  "--tone-accent-ink",
  "--tone-accent-soft",
  "--tone-accent-border",
  "--tone-ring",
  "--tone-selection-bg",
  "--tone-chart-4",
  "--tone-ui-font-size",
  "--tone-control-h",
  "--tone-card-p",
  "--tone-row-py",
  "--tone-dur-instant",
  "--tone-dur-micro",
  "--tone-dur-control",
  "--tone-dur-surface",
  "--tone-dur-sheet",
  "--tone-dur-spring",
] as const;

function clearGlobalThemeOverrides() {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  for (const key of GLOBAL_THEME_VARS) {
    root.style.removeProperty(key);
  }
  root.removeAttribute("data-tone-font-size");
  root.removeAttribute("data-tone-density");
  root.removeAttribute("data-tone-surface");
  root.removeAttribute("data-tone-motion");
}

export function LiveThemeStudio({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const hostRef = React.useRef<HTMLDivElement | null>(null);
  const isDark = useHostDarkMode(hostRef);

  const [accent, setAccent] = React.useState<ToneAccentKnob>("blue");
  const [fontSize, setFontSize] = React.useState<ToneFontSizeKnob>("14");
  const [density, setDensity] = React.useState<ToneDensityKnob>("default");
  const [surface, setSurface] = React.useState<ToneSurfaceKnob>("liquid-glass");
  const [motionPreset, setMotionPreset] = React.useState<ToneMotionKnob>("fluid");

  const [previewToggle, setPreviewToggle] = React.useState(true);
  const [previewLevel, setPreviewLevel] = React.useState(74);
  const [previewMode, setPreviewMode] = React.useState<"design" | "code" | "ship">("design");
  const [previewName, setPreviewName] = React.useState("Tone Workspace");
  const [cssCopied, setCssCopied] = React.useState(false);
  const [appliedGlobal, setAppliedGlobal] = React.useState(false);

  const accentSpec = isDark ? ACCENT_PRESETS[accent].dark : ACCENT_PRESETS[accent].light;
  const fontSizeSpec = FONT_SIZE_PRESETS[fontSize];
  const densitySpec = DENSITY_PRESETS[density];
  const motionSpec = MOTION_PRESETS[motionPreset];
  const isGlassSurface = surface === "liquid-glass";

  const applyToDocument = React.useCallback(
    (cfg: {
      accent: ToneAccentKnob;
      fontSize: ToneFontSizeKnob;
      density: ToneDensityKnob;
      surface: ToneSurfaceKnob;
      motion: ToneMotionKnob;
      dark: boolean;
    }) => {
      if (typeof document === "undefined") return;
      const root = document.documentElement;
      const a = cfg.dark ? ACCENT_PRESETS[cfg.accent].dark : ACCENT_PRESETS[cfg.accent].light;
      const d = DENSITY_PRESETS[cfg.density];
      const m = MOTION_PRESETS[cfg.motion];
      root.style.setProperty("--tone-accent", a.accent);
      root.style.setProperty("--tone-accent-solid", a.solid);
      root.style.setProperty("--tone-accent-solid-hover", a.solidHover);
      root.style.setProperty("--tone-ink-on-accent", a.onAccent);
      root.style.setProperty("--tone-accent-hover", a.hover);
      root.style.setProperty("--tone-accent-ink", a.ink);
      root.style.setProperty("--tone-accent-soft", a.soft);
      root.style.setProperty("--tone-accent-border", a.border);
      root.style.setProperty("--tone-ring", a.ring);
      root.style.setProperty("--tone-selection-bg", a.selectionBg);
      root.style.setProperty("--tone-chart-4", a.accent);
      root.style.setProperty("--tone-ui-font-size", FONT_SIZE_PRESETS[cfg.fontSize].px);
      root.style.setProperty("--tone-control-h", d.controlH);
      root.style.setProperty("--tone-card-p", d.cardP);
      root.style.setProperty("--tone-row-py", d.rowPy);
      root.style.setProperty("--tone-dur-instant", m.instant);
      root.style.setProperty("--tone-dur-micro", m.micro);
      root.style.setProperty("--tone-dur-control", m.control);
      root.style.setProperty("--tone-dur-surface", m.surface);
      root.style.setProperty("--tone-dur-sheet", m.sheet);
      root.style.setProperty("--tone-dur-spring", m.spring);

      if (cfg.fontSize !== "14") {
        root.setAttribute("data-tone-font-size", cfg.fontSize);
      } else {
        root.removeAttribute("data-tone-font-size");
      }
      if (cfg.density !== "default") {
        root.setAttribute("data-tone-density", cfg.density);
      } else {
        root.removeAttribute("data-tone-density");
      }
      if (cfg.surface === "solid") {
        root.setAttribute("data-tone-surface", "solid");
      } else {
        root.removeAttribute("data-tone-surface");
      }
      if (cfg.motion !== "fluid") {
        root.setAttribute("data-tone-motion", cfg.motion);
      } else {
        root.removeAttribute("data-tone-motion");
      }
    },
    []
  );

  React.useEffect(() => {
    if (!appliedGlobal) return;
    applyToDocument({ accent, fontSize, density, surface, motion: motionPreset, dark: isDark });
  }, [appliedGlobal, accent, fontSize, density, surface, motionPreset, isDark, applyToDocument]);

  const handleToggleGlobal = React.useCallback(() => {
    if (appliedGlobal) {
      clearGlobalThemeOverrides();
      setAppliedGlobal(false);
    } else {
      applyToDocument({ accent, fontSize, density, surface, motion: motionPreset, dark: isDark });
      setAppliedGlobal(true);
    }
  }, [appliedGlobal, accent, fontSize, density, surface, motionPreset, isDark, applyToDocument]);

  const handleReset = React.useCallback(() => {
    setAccent("blue");
    setFontSize("14");
    setDensity("default");
    setSurface("liquid-glass");
    setMotionPreset("fluid");
    clearGlobalThemeOverrides();
    setAppliedGlobal(false);
  }, []);

  // Aligned 1:1 with apps/web/worker/routes/registry.ts GET /r/tone/theme.json
  const themeUrl = React.useMemo(() => {
    const params = new URLSearchParams();
    if (accent !== "blue") params.set("accent", accent);
    if (fontSize !== "14") params.set("fontSize", fontSize);
    if (density !== "default") params.set("density", density);
    if (surface !== "liquid-glass") params.set("surface", surface);
    if (motionPreset !== "fluid") params.set("motion", motionPreset);
    const qs = params.toString();
    return qs
      ? `https://tonenote.chendahuang.com/r/tone/theme.json?${qs}`
      : "https://tonenote.chendahuang.com/r/tone/theme.json";
  }, [accent, density, fontSize, motionPreset, surface]);

  const customCss = React.useMemo(() => {
    const lt = ACCENT_PRESETS[accent].light;
    const dk = ACCENT_PRESETS[accent].dark;
    const htmlAttrs = [
      fontSize !== "14" ? `data-tone-font-size="${fontSize}"` : null,
      density !== "default" ? `data-tone-density="${density}"` : null,
      surface === "solid" ? 'data-tone-surface="solid"' : null,
      motionPreset !== "fluid" ? `data-tone-motion="${motionPreset}"` : null,
    ].filter(Boolean);
    const attrHint =
      htmlAttrs.length > 0
        ? `/* Optional <html> attributes: <html ${htmlAttrs.join(" ")}> */\n\n`
        : "";
    return `${attrHint}:root {
  --tone-accent: ${lt.accent};
  --tone-accent-solid: ${lt.solid};
  --tone-accent-solid-hover: ${lt.solidHover};
  --tone-ink-on-accent: ${lt.onAccent};
  --tone-accent-hover: ${lt.hover};
  --tone-accent-ink: ${lt.ink};
  --tone-accent-soft: ${lt.soft};
  --tone-accent-border: ${lt.border};
  --tone-ring: ${lt.ring};
  --tone-selection-bg: ${lt.selectionBg};
  --tone-chart-4: ${lt.accent};
  --tone-ui-font-size: ${fontSizeSpec.px};
  --tone-control-h: ${densitySpec.controlH};
  --tone-card-p: ${densitySpec.cardP};
  --tone-row-py: ${densitySpec.rowPy};
  --tone-dur-instant: ${motionSpec.instant};
  --tone-dur-micro: ${motionSpec.micro};
  --tone-dur-control: ${motionSpec.control};
  --tone-dur-surface: ${motionSpec.surface};
  --tone-dur-sheet: ${motionSpec.sheet};
  --tone-dur-spring: ${motionSpec.spring};
}

.dark, [data-theme="dark"], [data-tn-mode="dark"], [data-tone-mode="dark"] {
  --tone-accent: ${dk.accent};
  --tone-accent-solid: ${dk.solid};
  --tone-accent-solid-hover: ${dk.solidHover};
  --tone-ink-on-accent: ${dk.onAccent};
  --tone-accent-hover: ${dk.hover};
  --tone-accent-ink: ${dk.ink};
  --tone-accent-soft: ${dk.soft};
  --tone-accent-border: ${dk.border};
  --tone-ring: ${dk.ring};
  --tone-selection-bg: ${dk.selectionBg};
  --tone-chart-4: ${dk.accent};
}`;
  }, [accent, density, densitySpec, fontSize, fontSizeSpec.px, motionPreset, motionSpec, surface]);

  const previewStyle = React.useMemo(
    () =>
      ({
        "--tone-accent": accentSpec.accent,
        "--tone-accent-solid": accentSpec.solid,
        "--tone-accent-solid-hover": accentSpec.solidHover,
        "--tone-ink-on-accent": accentSpec.onAccent,
        "--tone-accent-hover": accentSpec.hover,
        "--tone-accent-ink": accentSpec.ink,
        "--tone-accent-soft": accentSpec.soft,
        "--tone-accent-border": accentSpec.border,
        "--tone-ring": accentSpec.ring,
        "--tone-selection-bg": accentSpec.selectionBg,
        "--tone-chart-4": accentSpec.accent,
        "--tone-ui-font-size": fontSizeSpec.px,
        "--tone-control-h": densitySpec.controlH,
        "--tone-card-p": densitySpec.cardP,
        "--tone-row-py": densitySpec.rowPy,
        "--tone-dur-instant": motionSpec.instant,
        "--tone-dur-micro": motionSpec.micro,
        "--tone-dur-control": motionSpec.control,
        "--tone-dur-surface": motionSpec.surface,
        "--tone-dur-sheet": motionSpec.sheet,
        "--tone-dur-spring": motionSpec.spring,
      }) as React.CSSProperties,
    [accentSpec, densitySpec, fontSizeSpec.px, motionSpec]
  );

  const springTransition = React.useMemo(() => {
    if (motionPreset === "instant") return { duration: 0.06 };
    if (motionPreset === "crisp") return TONE_SPRING_SNAPPY;
    return TONE_SPRING_GENTLE;
  }, [motionPreset]);

  const handleCopyCss = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(customCss);
      setCssCopied(true);
      window.setTimeout(() => setCssCopied(false), 1800);
    } catch {
      // Ignore clipboard errors.
    }
  }, [customCss]);

  const segId = React.useId();

  return (
    <div
      ref={hostRef}
      className="max-w-full min-w-0 overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
    >
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/55 px-4 py-3 sm:px-5">
        <span className="text-xs font-medium text-[var(--tone-ink-secondary)]">
          {isZh ? "实时预览与导出" : "Live Preview & Export"}
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleToggleGlobal}
            className={[
              "tone-focus inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border px-2.5 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
              appliedGlobal
                ? "border-[var(--tone-accent)] bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]"
                : "border-[var(--tone-border)] bg-[var(--tone-bg)] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
            ].join(" ")}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>
              {appliedGlobal
                ? isZh
                  ? "已应用全站"
                  : "Applied"
                : isZh
                  ? "应用到全站"
                  : "Apply Site"}
            </span>
          </button>

          <button
            type="button"
            onClick={handleCopyCss}
            className="tone-focus inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg)] px-2.5 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
          >
            {cssCopied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[var(--tone-success)]" />
                <span>{isZh ? "已复制" : "Copied"}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>{isZh ? "复制 CSS" : "Copy CSS"}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="tone-focus inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg)] px-2.5 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{isZh ? "重置" : "Reset"}</span>
          </button>
        </div>
      </div>

      {/* Body Grid */}
      <div className="grid max-w-full min-w-0 grid-cols-1 gap-6 p-4 sm:p-5 lg:grid-cols-12">
        {/* Controls */}
        <div className="min-w-0 space-y-5 lg:col-span-5">
          {/* 1. Functional Accent */}
          <div className="min-w-0 space-y-2">
            <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
              {isZh ? "强调色" : "Accent"}
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {(Object.keys(ACCENT_PRESETS) as ToneAccentKnob[]).map((key) => {
                const preset = ACCENT_PRESETS[key];
                const active = accent === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setAccent(key)}
                    className={[
                      "tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] border px-2.5 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
                      active
                        ? "border-[var(--tone-ink)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                        : "border-[var(--tone-border)] bg-[var(--tone-bg)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    <span
                      style={{ backgroundColor: preset.swatch }}
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                    />
                    <span>{isZh ? preset.labelZh : preset.labelEn}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Relative UI Font Size (13–16px) */}
          <div className="min-w-0 space-y-2">
            <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
              {isZh ? "字号" : "Font Size"}
            </span>
            <div className="grid grid-cols-4 gap-1 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-recessed)] p-1">
              {(Object.keys(FONT_SIZE_PRESETS) as ToneFontSizeKnob[]).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setFontSize(sz)}
                  className={[
                    "tone-focus h-7 cursor-pointer rounded-[var(--tone-radius-md)] border px-1 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
                    fontSize === sz
                      ? "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                      : "border-transparent text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {isZh ? FONT_SIZE_PRESETS[sz].labelZh : FONT_SIZE_PRESETS[sz].labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Ergonomic Density (compact / default / spacious) */}
          <div className="min-w-0 space-y-2">
            <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
              {isZh ? "密度" : "Density"}
            </span>
            <div className="grid grid-cols-3 gap-1 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-recessed)] p-1">
              {(Object.keys(DENSITY_PRESETS) as ToneDensityKnob[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDensity(d)}
                  className={[
                    "tone-focus h-7 cursor-pointer rounded-[var(--tone-radius-md)] border px-1 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
                    density === d
                      ? "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                      : "border-transparent text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {isZh ? DENSITY_PRESETS[d].labelZh : DENSITY_PRESETS[d].labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Motion Rhythm (fluid / crisp / instant) */}
          <div className="min-w-0 space-y-2">
            <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
              {isZh ? "动效" : "Motion"}
            </span>
            <div className="grid grid-cols-3 gap-1 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-recessed)] p-1">
              {(Object.keys(MOTION_PRESETS) as ToneMotionKnob[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMotionPreset(m)}
                  className={[
                    "tone-focus h-7 cursor-pointer rounded-[var(--tone-radius-md)] border text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
                    motionPreset === m
                      ? "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                      : "border-transparent text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {isZh ? MOTION_PRESETS[m].labelZh : MOTION_PRESETS[m].labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* 5. Single-Standard Surface Mode vs Accessibility Solid Fallback */}
          <div className="min-w-0 space-y-2">
            <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
              {isZh ? "材质" : "Surface"}
            </span>
            <div className="grid grid-cols-1 gap-1.5 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-recessed)] p-1 sm:grid-cols-2">
              {(Object.keys(SURFACE_PRESETS) as ToneSurfaceKnob[]).map((s) => {
                const active = surface === s;
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSurface(s)}
                    className={[
                      "tone-focus flex cursor-pointer flex-col items-start rounded-[var(--tone-radius-md)] border px-2.5 py-2 text-left transition-colors duration-[var(--tone-dur-micro)]",
                      active
                        ? "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                        : "border-transparent text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    <span className="text-xs font-medium">
                      {isZh ? SURFACE_PRESETS[s].labelZh : SURFACE_PRESETS[s].labelEn}
                    </span>
                    <span className="mt-0.5 font-mono text-[10px] text-[var(--tone-ink-faint)]">
                      {isZh ? SURFACE_PRESETS[s].captionZh : SURFACE_PRESETS[s].captionEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Architectural Application Preview Canvas */}
        <div
          style={previewStyle}
          data-tone-font-size={fontSize}
          data-tone-density={density !== "default" ? density : undefined}
          data-tone-surface={isGlassSurface ? undefined : "solid"}
          data-tone-motion={motionPreset !== "fluid" ? motionPreset : undefined}
          className="flex max-w-full min-w-0 flex-col justify-between gap-4 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg)] p-4 sm:p-5 lg:col-span-7"
        >
          {/* Floating Liquid Glass Chrome vs Solid Paper Fallback Strip */}
          <div className="relative h-[88px] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)]">
            <ArchitecturalOpticalBackdrop dark={isDark} />
            <div className="relative z-10 flex h-full items-center justify-center px-3.5">
              <ToneGlass
                frost={24}
                tone={isDark ? "dark" : "light"}
                refraction={false}
                dispersion={0}
                rounded="pill"
                interactive
                bezelWidth={14}
                className="flex w-full flex-wrap items-center justify-between gap-2 px-3.5 py-1.5"
              >
                <div className="flex items-center gap-2">
                  <span
                    style={{ backgroundColor: "var(--tone-accent)" }}
                    className="h-2 w-2 shrink-0 rounded-full"
                  />
                  <span className="text-xs font-semibold text-[var(--tone-ink)]">
                    {isZh ? SURFACE_PRESETS[surface].labelZh : SURFACE_PRESETS[surface].labelEn}
                  </span>
                </div>

                <LayoutGroup id={segId}>
                  <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-recessed)]/85 p-0.5">
                    {(
                      [
                        { id: "design", zh: "设计", en: "Design" },
                        { id: "code", zh: "代码", en: "Code" },
                        { id: "ship", zh: "发布", en: "Ship" },
                      ] as const
                    ).map((item) => {
                      const active = previewMode === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setPreviewMode(item.id)}
                          className={[
                            "tone-focus relative cursor-pointer rounded-[var(--tone-radius-pill)] px-2.5 py-0.5 text-[11px] font-medium transition-colors",
                            active
                              ? ""
                              : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                          ].join(" ")}
                        >
                          {active ? (
                            <motion.span
                              layoutId={`${segId}-pill`}
                              transition={springTransition}
                              style={{
                                backgroundColor: "var(--tone-accent-solid)",
                              }}
                              className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)]"
                            />
                          ) : null}
                          <span
                            style={active ? { color: "var(--tone-ink-on-accent)" } : undefined}
                            className="relative z-10"
                          >
                            {isZh ? item.zh : item.en}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </LayoutGroup>
              </ToneGlass>
            </div>
          </div>

          {/* Real Application Preview Card Reflecting Accent, Font Size, Density & Motion */}
          <ToneCard>
            <ToneCardHeader className="!p-0">
              <div
                className="flex w-full items-center justify-between gap-2"
                style={{
                  paddingInline: densitySpec.cardP,
                  paddingBlock: densitySpec.rowPy,
                }}
              >
                <div className="min-w-0">
                  <ToneCardTitle>{isZh ? "工作区设置" : "Workspace Settings"}</ToneCardTitle>
                  <div className="mt-0.5 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                    {previewMode === "design"
                      ? isZh
                        ? `字号 ${fontSize}px · ${DENSITY_PRESETS[density].labelZh}密度 · 文本选中色同步`
                        : `${fontSize}px base · ${DENSITY_PRESETS[density].labelEn} density · synced selection`
                      : previewMode === "code"
                        ? isZh
                          ? "复制 CSS 变量或 shadcn registry 命令直接使用"
                          : "Ready to copy as CSS vars or shadcn registry command"
                        : isZh
                          ? "一键应用到整个官网即时体验"
                          : "Apply across the entire site live"}
                  </div>
                </div>
                <ToneBadge tone="accent" dot>
                  {previewLevel}%
                </ToneBadge>
              </div>
            </ToneCardHeader>
            <ToneCardContent className="!p-0">
              <div
                style={{
                  padding: densitySpec.cardP,
                  fontSize: "var(--tone-text-base)",
                }}
                className="space-y-3.5"
              >
                <ToneProgress value={previewLevel} tone="accent" />
                <ToneSlider
                  value={previewLevel}
                  onValueChange={setPreviewLevel}
                  min={0}
                  max={100}
                  label={isZh ? "提醒阈值" : "Alert threshold"}
                  showValue
                  formatValue={(v) => `${v}%`}
                />
                <ToneInput
                  value={previewName}
                  onChange={(e) => setPreviewName(e.target.value)}
                  placeholder={isZh ? "工作区名称" : "Workspace name"}
                />
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <ToneSwitch
                    checked={previewToggle}
                    onCheckedChange={setPreviewToggle}
                    label={isZh ? "自动同步强调色与选中态" : "Sync accent & selection tokens"}
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <ToneButton variant="outline" size="sm">
                      {isZh ? "取消" : "Cancel"}
                    </ToneButton>
                    <ToneButton variant="primary" size="sm">
                      {isZh ? "保存" : "Save"}
                    </ToneButton>
                  </div>
                </div>
              </div>
            </ToneCardContent>
          </ToneCard>

          <div className="max-w-full min-w-0">
            <InstallCommand registryUrl={themeUrl} locale={locale} />
          </div>
        </div>
      </div>
    </div>
  );
}
