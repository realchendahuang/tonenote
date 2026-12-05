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

// 100% aligned with apps/web/worker/routes/registry.ts TONE_*_PRESETS
type ToneAccentKnob = "blue" | "emerald" | "violet" | "amber" | "rose" | "mono";
type ToneRadiusKnob = "sharp" | "balanced" | "soft";
type ToneDensityKnob = "micro" | "compact" | "comfortable" | "spacious";
type ToneSurfaceKnob = "liquid-glass" | "crisp" | "soft-canvas" | "hairline-shadow";
type ToneMotionKnob = "fluid" | "crisp" | "instant";

interface AccentModeSpec {
  accent: string;
  hover: string;
  ink: string;
  soft: string;
  border: string;
  ring: string;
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
      hover: "#0066dd",
      ink: "#0066dd",
      soft: "#eff6ff",
      border: "#bfdbfe",
      ring: "rgba(11, 127, 255, 0.28)",
    },
    dark: {
      accent: "#4099ff",
      hover: "#60aaff",
      ink: "#7dc0ff",
      soft: "rgba(64, 153, 255, 0.14)",
      border: "rgba(64, 153, 255, 0.3)",
      ring: "rgba(64, 153, 255, 0.35)",
    },
  },
  emerald: {
    labelZh: "翡翠绿",
    labelEn: "Emerald",
    swatch: "#059669",
    light: {
      accent: "#059669",
      hover: "#047857",
      ink: "#047857",
      soft: "#ecfdf5",
      border: "#a7f3d0",
      ring: "rgba(5, 150, 105, 0.28)",
    },
    dark: {
      accent: "#34d399",
      hover: "#6ee7b7",
      ink: "#6ee7b7",
      soft: "rgba(52, 211, 153, 0.14)",
      border: "rgba(52, 211, 153, 0.3)",
      ring: "rgba(52, 211, 153, 0.35)",
    },
  },
  violet: {
    labelZh: "靛紫",
    labelEn: "Violet",
    swatch: "#7c3aed",
    light: {
      accent: "#7c3aed",
      hover: "#6d28d9",
      ink: "#6d28d9",
      soft: "#f5f3ff",
      border: "#ddd6fe",
      ring: "rgba(124, 58, 237, 0.28)",
    },
    dark: {
      accent: "#a78bfa",
      hover: "#c4b5fd",
      ink: "#c4b5fd",
      soft: "rgba(167, 139, 250, 0.14)",
      border: "rgba(167, 139, 250, 0.3)",
      ring: "rgba(167, 139, 250, 0.35)",
    },
  },
  amber: {
    labelZh: "琥珀",
    labelEn: "Amber",
    swatch: "#d97706",
    light: {
      accent: "#d97706",
      hover: "#b45309",
      ink: "#b45309",
      soft: "#fffbeb",
      border: "#fde68a",
      ring: "rgba(217, 119, 6, 0.28)",
    },
    dark: {
      accent: "#fbbf24",
      hover: "#fcd34d",
      ink: "#fcd34d",
      soft: "rgba(251, 191, 36, 0.14)",
      border: "rgba(251, 191, 36, 0.3)",
      ring: "rgba(251, 191, 36, 0.35)",
    },
  },
  rose: {
    labelZh: "玫瑰",
    labelEn: "Rose",
    swatch: "#e11d48",
    light: {
      accent: "#e11d48",
      hover: "#be123c",
      ink: "#be123c",
      soft: "#fff1f2",
      border: "#fecdd3",
      ring: "rgba(225, 29, 72, 0.28)",
    },
    dark: {
      accent: "#fb7185",
      hover: "#fda4af",
      ink: "#fda4af",
      soft: "rgba(251, 113, 133, 0.14)",
      border: "rgba(251, 113, 133, 0.3)",
      ring: "rgba(251, 113, 133, 0.35)",
    },
  },
  mono: {
    labelZh: "单色",
    labelEn: "Mono",
    swatch: "#27272a",
    light: {
      accent: "#09090b",
      hover: "#27272a",
      ink: "#09090b",
      soft: "#f4f4f5",
      border: "#d4d4d8",
      ring: "rgba(9, 9, 11, 0.22)",
    },
    dark: {
      accent: "#fafafa",
      hover: "#e4e4e7",
      ink: "#fafafa",
      soft: "rgba(255, 255, 255, 0.1)",
      border: "rgba(255, 255, 255, 0.22)",
      ring: "rgba(255, 255, 255, 0.28)",
    },
  },
};

const RADIUS_PRESETS: Record<
  ToneRadiusKnob,
  {
    xs: string;
    sm: string;
    md: string;
    lg: string;
    xl: string;
    x2l: string;
    labelZh: string;
    labelEn: string;
  }
> = {
  sharp: {
    xs: "2px",
    sm: "4px",
    md: "4px",
    lg: "6px",
    xl: "8px",
    x2l: "10px",
    labelZh: "利落 4px",
    labelEn: "Sharp 4px",
  },
  balanced: {
    xs: "4px",
    sm: "6px",
    md: "8px",
    lg: "10px",
    xl: "12px",
    x2l: "16px",
    labelZh: "均衡 8px",
    labelEn: "Balanced 8px",
  },
  soft: {
    xs: "6px",
    sm: "8px",
    md: "10px",
    lg: "14px",
    xl: "16px",
    x2l: "20px",
    labelZh: "柔和 10px",
    labelEn: "Soft 10px",
  },
};

const DENSITY_PRESETS: Record<
  ToneDensityKnob,
  {
    rowPy: string;
    cardP: string;
    controlH: string;
    fontSize: string;
    labelZh: string;
    labelEn: string;
  }
> = {
  micro: {
    rowPy: "4px",
    cardP: "10px",
    controlH: "26px",
    fontSize: "13px",
    labelZh: "极密",
    labelEn: "Micro",
  },
  compact: {
    rowPy: "6px",
    cardP: "14px",
    controlH: "30px",
    fontSize: "13px",
    labelZh: "紧凑",
    labelEn: "Compact",
  },
  comfortable: {
    rowPy: "10px",
    cardP: "20px",
    controlH: "36px",
    fontSize: "14px",
    labelZh: "标准",
    labelEn: "Comfortable",
  },
  spacious: {
    rowPy: "14px",
    cardP: "24px",
    controlH: "40px",
    fontSize: "15px",
    labelZh: "舒展",
    labelEn: "Spacious",
  },
};

const SURFACE_PRESETS: Record<
  ToneSurfaceKnob,
  {
    labelZh: string;
    labelEn: string;
    light: { bg: string; card: string; shadowXs: string };
    dark: { bg: string; card: string; shadowXs: string };
  }
> = {
  "liquid-glass": {
    labelZh: "液态玻璃",
    labelEn: "Liquid Glass",
    light: { bg: "#ffffff", card: "#ffffff", shadowXs: "0 1px 2px rgba(9, 9, 11, 0.04)" },
    dark: { bg: "#09090b", card: "#121215", shadowXs: "0 1px 2px rgba(0, 0, 0, 0.36)" },
  },
  crisp: {
    labelZh: "纯白实色",
    labelEn: "Crisp Solid",
    light: { bg: "#ffffff", card: "#ffffff", shadowXs: "0 1px 2px rgba(0, 0, 0, 0.04)" },
    dark: { bg: "#09090b", card: "#111113", shadowXs: "0 1px 2px rgba(0, 0, 0, 0.36)" },
  },
  "soft-canvas": {
    labelZh: "柔和画布",
    labelEn: "Soft Canvas",
    light: { bg: "#f7f7f8", card: "#ffffff", shadowXs: "0 1px 2px rgba(0, 0, 0, 0.03)" },
    dark: { bg: "#09090b", card: "#141418", shadowXs: "0 1px 2px rgba(0, 0, 0, 0.42)" },
  },
  "hairline-shadow": {
    labelZh: "细线微影",
    labelEn: "Hairline",
    light: {
      bg: "#ffffff",
      card: "#ffffff",
      shadowXs: "0 1px 3px rgba(0, 0, 0, 0.07), 0 0 0 1px rgba(9, 9, 11, 0.05)",
    },
    dark: {
      bg: "#09090b",
      card: "#121215",
      shadowXs: "0 2px 6px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
    },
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
  "--tone-accent-hover",
  "--tone-accent-ink",
  "--tone-accent-soft",
  "--tone-accent-border",
  "--tone-ring",
  "--tone-chart-4",
  "--tone-radius-xs",
  "--tone-radius-sm",
  "--tone-radius-md",
  "--tone-radius-lg",
  "--tone-radius-xl",
  "--tone-radius-2xl",
  "--tone-control-h",
  "--tone-card-p",
  "--tone-row-py",
] as const;

function clearGlobalThemeOverrides() {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  for (const key of GLOBAL_THEME_VARS) {
    root.style.removeProperty(key);
  }
  root.removeAttribute("data-tone-surface");
  root.removeAttribute("data-tone-motion");
}

export function LiveThemeStudio({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const hostRef = React.useRef<HTMLDivElement | null>(null);
  const isDark = useHostDarkMode(hostRef);

  const [accent, setAccent] = React.useState<ToneAccentKnob>("blue");
  const [radius, setRadius] = React.useState<ToneRadiusKnob>("balanced");
  const [density, setDensity] = React.useState<ToneDensityKnob>("comfortable");
  const [surface, setSurface] = React.useState<ToneSurfaceKnob>("liquid-glass");
  const [motionPreset, setMotionPreset] = React.useState<ToneMotionKnob>("fluid");

  const [previewToggle, setPreviewToggle] = React.useState(true);
  const [previewLevel, setPreviewLevel] = React.useState(74);
  const [previewMode, setPreviewMode] = React.useState<"design" | "code" | "ship">("design");
  const [previewName, setPreviewName] = React.useState("Tone Workspace");
  const [cssCopied, setCssCopied] = React.useState(false);
  const [appliedGlobal, setAppliedGlobal] = React.useState(false);

  const accentSpec = isDark ? ACCENT_PRESETS[accent].dark : ACCENT_PRESETS[accent].light;
  const radiusSpec = RADIUS_PRESETS[radius];
  const densitySpec = DENSITY_PRESETS[density];
  const surfaceSpec = isDark ? SURFACE_PRESETS[surface].dark : SURFACE_PRESETS[surface].light;
  const motionSpec = MOTION_PRESETS[motionPreset];
  const isGlassSurface = surface === "liquid-glass";

  const applyToDocument = React.useCallback(
    (cfg: {
      accent: ToneAccentKnob;
      radius: ToneRadiusKnob;
      density: ToneDensityKnob;
      surface: ToneSurfaceKnob;
      motion: ToneMotionKnob;
      dark: boolean;
    }) => {
      if (typeof document === "undefined") return;
      const root = document.documentElement;
      const a = cfg.dark ? ACCENT_PRESETS[cfg.accent].dark : ACCENT_PRESETS[cfg.accent].light;
      const r = RADIUS_PRESETS[cfg.radius];
      const d = DENSITY_PRESETS[cfg.density];
      root.style.setProperty("--tone-accent", a.accent);
      root.style.setProperty("--tone-accent-hover", a.hover);
      root.style.setProperty("--tone-accent-ink", a.ink);
      root.style.setProperty("--tone-accent-soft", a.soft);
      root.style.setProperty("--tone-accent-border", a.border);
      root.style.setProperty("--tone-ring", a.ring);
      root.style.setProperty("--tone-chart-4", a.accent);
      root.style.setProperty("--tone-radius-xs", r.xs);
      root.style.setProperty("--tone-radius-sm", r.sm);
      root.style.setProperty("--tone-radius-md", r.md);
      root.style.setProperty("--tone-radius-lg", r.lg);
      root.style.setProperty("--tone-radius-xl", r.xl);
      root.style.setProperty("--tone-radius-2xl", r.x2l);
      root.style.setProperty("--tone-control-h", d.controlH);
      root.style.setProperty("--tone-card-p", d.cardP);
      root.style.setProperty("--tone-row-py", d.rowPy);
      if (cfg.surface === "liquid-glass") {
        root.removeAttribute("data-tone-surface");
      } else {
        root.setAttribute("data-tone-surface", "solid");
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
    applyToDocument({ accent, radius, density, surface, motion: motionPreset, dark: isDark });
  }, [appliedGlobal, accent, radius, density, surface, motionPreset, isDark, applyToDocument]);

  const handleToggleGlobal = React.useCallback(() => {
    if (appliedGlobal) {
      clearGlobalThemeOverrides();
      setAppliedGlobal(false);
    } else {
      applyToDocument({ accent, radius, density, surface, motion: motionPreset, dark: isDark });
      setAppliedGlobal(true);
    }
  }, [appliedGlobal, accent, radius, density, surface, motionPreset, isDark, applyToDocument]);

  const handleReset = React.useCallback(() => {
    setAccent("blue");
    setRadius("balanced");
    setDensity("comfortable");
    setSurface("liquid-glass");
    setMotionPreset("fluid");
    clearGlobalThemeOverrides();
    setAppliedGlobal(false);
  }, []);

  // Exact match for apps/web/worker/routes/registry.ts GET /r/tone/theme.json
  const themeUrl = React.useMemo(() => {
    const params = new URLSearchParams();
    if (accent !== "blue") params.set("accent", accent);
    if (radius !== "balanced") params.set("radius", radius);
    if (density !== "comfortable") params.set("density", density);
    if (surface !== "liquid-glass") params.set("surface", surface);
    if (motionPreset !== "fluid") params.set("motion", motionPreset);
    const qs = params.toString();
    return qs
      ? `https://tonenote.chendahuang.com/r/tone/theme.json?${qs}`
      : "https://tonenote.chendahuang.com/r/tone/theme.json";
  }, [accent, density, motionPreset, radius, surface]);

  const customCss = React.useMemo(() => {
    const lt = ACCENT_PRESETS[accent].light;
    const dk = ACCENT_PRESETS[accent].dark;
    return `:root {
  --tone-accent: ${lt.accent};
  --tone-accent-hover: ${lt.hover};
  --tone-accent-ink: ${lt.ink};
  --tone-accent-soft: ${lt.soft};
  --tone-accent-border: ${lt.border};
  --tone-ring: ${lt.ring};
  --tone-radius-md: ${radiusSpec.md};
  --tone-radius-lg: ${radiusSpec.lg};
  --tone-radius-xl: ${radiusSpec.xl};
  --tone-control-h: ${densitySpec.controlH};
  --tone-card-p: ${densitySpec.cardP};
  --tone-dur-control: ${motionSpec.control};
}

.dark, [data-theme="dark"], [data-tone-mode="dark"] {
  --tone-accent: ${dk.accent};
  --tone-accent-hover: ${dk.hover};
  --tone-accent-ink: ${dk.ink};
  --tone-accent-soft: ${dk.soft};
  --tone-accent-border: ${dk.border};
  --tone-ring: ${dk.ring};
}`;
  }, [accent, densitySpec.cardP, densitySpec.controlH, motionSpec.control, radiusSpec]);

  const previewStyle = React.useMemo(
    () =>
      ({
        "--tone-bg": surfaceSpec.bg,
        "--tone-bg-card": surfaceSpec.card,
        "--tone-shadow-xs": surfaceSpec.shadowXs,
        "--tone-accent": accentSpec.accent,
        "--tone-accent-hover": accentSpec.hover,
        "--tone-accent-ink": accentSpec.ink,
        "--tone-accent-soft": accentSpec.soft,
        "--tone-accent-border": accentSpec.border,
        "--tone-ring": accentSpec.ring,
        "--tone-chart-4": accentSpec.accent,
        "--tone-radius-xs": radiusSpec.xs,
        "--tone-radius-sm": radiusSpec.sm,
        "--tone-radius-md": radiusSpec.md,
        "--tone-radius-lg": radiusSpec.lg,
        "--tone-radius-xl": radiusSpec.xl,
        "--tone-radius-2xl": radiusSpec.x2l,
        "--tone-control-h": densitySpec.controlH,
        "--tone-card-p": densitySpec.cardP,
        "--tone-row-py": densitySpec.rowPy,
      }) as React.CSSProperties,
    [accentSpec, densitySpec, radiusSpec, surfaceSpec]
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
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="min-w-0 truncate text-xs text-[var(--tone-ink-faint)]"
        >
          accent={accent} · radius={radius} · density={density} · surface={surface} · motion=
          {motionPreset}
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
          {/* Accent */}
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

          {/* Radius */}
          <div className="min-w-0 space-y-2">
            <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
              {isZh ? "圆角" : "Radius"}
            </span>
            <div className="grid grid-cols-3 gap-1 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-recessed)] p-1">
              {(Object.keys(RADIUS_PRESETS) as ToneRadiusKnob[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRadius(r)}
                  className={[
                    "tone-focus h-7 cursor-pointer rounded-[var(--tone-radius-md)] border text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
                    radius === r
                      ? "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                      : "border-transparent text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {isZh ? RADIUS_PRESETS[r].labelZh : RADIUS_PRESETS[r].labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* Density */}
          <div className="min-w-0 space-y-2">
            <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
              {isZh ? "密度" : "Density"}
            </span>
            <div className="grid grid-cols-4 gap-1 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-recessed)] p-1">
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

          {/* Surface */}
          <div className="min-w-0 space-y-2">
            <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
              {isZh ? "材质平面" : "Surface"}
            </span>
            <div className="grid grid-cols-2 gap-1 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-recessed)] p-1">
              {(Object.keys(SURFACE_PRESETS) as ToneSurfaceKnob[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSurface(s)}
                  className={[
                    "tone-focus h-7 cursor-pointer rounded-[var(--tone-radius-md)] border px-2 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
                    surface === s
                      ? "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                      : "border-transparent text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {isZh ? SURFACE_PRESETS[s].labelZh : SURFACE_PRESETS[s].labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* Motion */}
          <div className="min-w-0 space-y-2">
            <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
              {isZh ? "动效物理" : "Motion"}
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
        </div>

        {/* Live Architectural Application Preview Canvas (Zero Clipart, Real 5-Axis Response) */}
        <div
          style={previewStyle}
          data-tone-surface={isGlassSurface ? undefined : "solid"}
          data-tone-motion={motionPreset !== "fluid" ? motionPreset : undefined}
          className="flex max-w-full min-w-0 flex-col justify-between gap-4 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg)] p-4 sm:p-5 lg:col-span-7"
        >
          {/* Monochrome Architectural Optical Top Strip: Liquid Glass vs Solid Chrome */}
          <div className="relative h-[88px] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)]">
            <ArchitecturalOpticalBackdrop dark={isDark} />
            <div className="relative z-10 flex h-full items-center justify-center px-3.5">
              <ToneGlass
                frost={20}
                tone={isDark ? "dark" : "light"}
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
                                backgroundColor: "var(--tone-accent)",
                              }}
                              className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)]"
                            />
                          ) : null}
                          <span
                            className={[
                              "relative z-10",
                              active
                                ? isDark && accent === "mono"
                                  ? "text-[#09090b]"
                                  : "text-white"
                                : "",
                            ].join(" ")}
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

          {/* Real Application Preview Card Reflecting Radius, Density, Surface, Accent & Motion */}
          <ToneCard style={{ boxShadow: surfaceSpec.shadowXs }}>
            <ToneCardHeader className="!p-0">
              <div
                className="flex w-full items-center justify-between gap-2"
                style={{
                  paddingInline: densitySpec.cardP,
                  paddingBlock: densitySpec.rowPy,
                }}
              >
                <div className="min-w-0">
                  <ToneCardTitle>{isZh ? "发布灰度策略" : "Canary Rollout"}</ToneCardTitle>
                  <div className="mt-0.5 font-mono text-[11px] text-[var(--tone-ink-faint)]">
                    {previewMode === "design"
                      ? "tokens.css · 14-step Zinc"
                      : previewMode === "code"
                        ? "registry.json · 87 items"
                        : "workers.edge · 312 PoPs"}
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
                  fontSize: densitySpec.fontSize,
                }}
                className="space-y-3.5"
              >
                <ToneProgress value={previewLevel} tone="accent" />
                <ToneSlider
                  value={previewLevel}
                  onValueChange={setPreviewLevel}
                  min={0}
                  max={100}
                  label={isZh ? "放量比例" : "Rollout traffic"}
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
                    label={isZh ? "自动同步变量" : "Auto-sync tokens"}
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
            <InstallCommand registryUrl={themeUrl} locale={locale} defaultPm="npm" />
          </div>
        </div>
      </div>
    </div>
  );
}
