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
  ToneSwitch,
} from "@registry/systems/brands/tone/primitives";
import type { Locale } from "@tonenote/core";
import { Check, Copy, Globe, RotateCcw } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { InstallCommand } from "@/components/docs/install-command";

interface AccentPreset {
  id: string;
  labelZh: string;
  labelEn: string;
  hex: string;
}

const ACCENT_PRESETS: readonly AccentPreset[] = [
  { id: "blue", labelZh: "信号蓝", labelEn: "Signal Blue", hex: "#0b7fff" },
  { id: "emerald", labelZh: "翡翠绿", labelEn: "Emerald", hex: "#10b981" },
  { id: "violet", labelZh: "靛紫", labelEn: "Violet", hex: "#7c3aed" },
  { id: "amber", labelZh: "琥珀", labelEn: "Amber", hex: "#d97706" },
  { id: "rose", labelZh: "玫瑰", labelEn: "Rose", hex: "#e11d48" },
  { id: "graphite", labelZh: "石墨", labelEn: "Graphite", hex: "#3f3f46" },
] as const;

type RadiusPreset = "sharp" | "default" | "soft" | "pill";
type DensityPreset = "compact" | "default" | "comfortable";
type SurfacePreset = "glass" | "solid";
type MotionPreset = "snappy" | "gentle" | "reduced";

const RADIUS_VALUES: Record<RadiusPreset, { md: string; lg: string; xl: string; label: string }> = {
  sharp: { md: "4px", lg: "6px", xl: "8px", label: "4px" },
  default: { md: "8px", lg: "12px", xl: "16px", label: "8px" },
  soft: { md: "12px", lg: "16px", xl: "22px", label: "12px" },
  pill: { md: "16px", lg: "20px", xl: "26px", label: "16px" },
};

const DENSITY_VALUES: Record<DensityPreset, { controlH: string; cardP: string }> = {
  compact: { controlH: "32px", cardP: "14px" },
  default: { controlH: "36px", cardP: "20px" },
  comfortable: { controlH: "42px", cardP: "24px" },
};

const GLOBAL_THEME_VARS = [
  "--tone-accent",
  "--tone-accent-ink",
  "--tone-ring",
  "--tone-radius-md",
  "--tone-radius-lg",
  "--tone-radius-xl",
  "--tone-control-h",
  "--tone-card-p",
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
  const [accent, setAccent] = React.useState("#0b7fff");
  const [radius, setRadius] = React.useState<RadiusPreset>("default");
  const [density, setDensity] = React.useState<DensityPreset>("default");
  const [surface, setSurface] = React.useState<SurfacePreset>("glass");
  const [motionPreset, setMotionPreset] = React.useState<MotionPreset>("snappy");
  const [previewToggle, setPreviewToggle] = React.useState(true);
  const [previewMode, setPreviewMode] = React.useState<"design" | "code" | "ship">("design");
  const [previewName, setPreviewName] = React.useState("Tone Workspace");
  const [cssCopied, setCssCopied] = React.useState(false);
  const [appliedGlobal, setAppliedGlobal] = React.useState(false);

  const radiusTokens = RADIUS_VALUES[radius];
  const densityTokens = DENSITY_VALUES[density];

  const applyToDocument = React.useCallback(
    (cfg: {
      accent: string;
      radius: RadiusPreset;
      density: DensityPreset;
      surface: SurfacePreset;
      motion: MotionPreset;
    }) => {
      if (typeof document === "undefined") return;
      const root = document.documentElement;
      const r = RADIUS_VALUES[cfg.radius];
      const d = DENSITY_VALUES[cfg.density];
      root.style.setProperty("--tone-accent", cfg.accent);
      root.style.setProperty("--tone-accent-ink", cfg.accent);
      root.style.setProperty("--tone-ring", `color-mix(in srgb, ${cfg.accent} 32%, transparent)`);
      root.style.setProperty("--tone-radius-md", r.md);
      root.style.setProperty("--tone-radius-lg", r.lg);
      root.style.setProperty("--tone-radius-xl", r.xl);
      root.style.setProperty("--tone-control-h", d.controlH);
      root.style.setProperty("--tone-card-p", d.cardP);
      if (cfg.surface === "solid") {
        root.setAttribute("data-tone-surface", "solid");
      } else {
        root.removeAttribute("data-tone-surface");
      }
      if (cfg.motion !== "snappy") {
        root.setAttribute("data-tone-motion", cfg.motion);
      } else {
        root.removeAttribute("data-tone-motion");
      }
    },
    []
  );

  // Keep document synced automatically while global preview is active
  React.useEffect(() => {
    if (!appliedGlobal) return;
    applyToDocument({ accent, radius, density, surface, motion: motionPreset });
  }, [appliedGlobal, accent, radius, density, surface, motionPreset, applyToDocument]);

  const handleToggleGlobal = React.useCallback(() => {
    if (appliedGlobal) {
      clearGlobalThemeOverrides();
      setAppliedGlobal(false);
    } else {
      applyToDocument({ accent, radius, density, surface, motion: motionPreset });
      setAppliedGlobal(true);
    }
  }, [appliedGlobal, accent, radius, density, surface, motionPreset, applyToDocument]);

  const handleReset = React.useCallback(() => {
    setAccent("#0b7fff");
    setRadius("default");
    setDensity("default");
    setSurface("glass");
    setMotionPreset("snappy");
    clearGlobalThemeOverrides();
    setAppliedGlobal(false);
  }, []);

  const themeUrl = React.useMemo(() => {
    const params = new URLSearchParams();
    if (accent !== "#0b7fff") params.set("accent", accent.replace(/^#/, ""));
    if (radius !== "default") params.set("radius", radius);
    if (density !== "default") params.set("density", density);
    if (surface !== "glass") params.set("surface", surface);
    if (motionPreset !== "snappy") params.set("motion", motionPreset);
    const qs = params.toString();
    return qs
      ? `https://tonenote.chendahuang.com/r/tone/theme.json?${qs}`
      : "https://tonenote.chendahuang.com/r/tone/theme.json";
  }, [accent, density, motionPreset, radius, surface]);

  const customCss = React.useMemo(() => {
    return `:root {
  --tone-accent: ${accent};
  --tone-ring: color-mix(in srgb, ${accent} 32%, transparent);
  --tone-radius-md: ${radiusTokens.md};
  --tone-radius-lg: ${radiusTokens.lg};
  --tone-radius-xl: ${radiusTokens.xl};
  --tone-control-h: ${densityTokens.controlH};
  --tone-card-p: ${densityTokens.cardP};
}`;
  }, [accent, densityTokens.cardP, densityTokens.controlH, radiusTokens]);

  const previewStyle = React.useMemo(
    () =>
      ({
        "--tone-accent": accent,
        "--tone-accent-ink": accent,
        "--tone-ring": `color-mix(in srgb, ${accent} 32%, transparent)`,
        "--tone-radius-md": radiusTokens.md,
        "--tone-radius-lg": radiusTokens.lg,
        "--tone-radius-xl": radiusTokens.xl,
        "--tone-control-h": densityTokens.controlH,
        "--tone-card-p": densityTokens.cardP,
      }) as React.CSSProperties,
    [accent, densityTokens.cardP, densityTokens.controlH, radiusTokens]
  );

  const springTransition = React.useMemo(() => {
    if (motionPreset === "reduced") return { duration: 0 };
    if (motionPreset === "gentle") return TONE_SPRING_GENTLE;
    return TONE_SPRING_SNAPPY;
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
    <div className="max-w-full min-w-0 overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/55 px-4 py-3 sm:px-5">
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="min-w-0 truncate text-xs text-[var(--tone-ink-faint)]"
        >
          {accent} · {radiusTokens.md} · {density} · {surface} · {motionPreset}
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleToggleGlobal}
            className={[
              "tone-focus inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border px-2.5 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
              appliedGlobal
                ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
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

      {/* Body Grid (Strictly min-w-0 to prevent 390px overflow) */}
      <div className="grid max-w-full min-w-0 grid-cols-1 gap-6 p-4 sm:p-5 lg:grid-cols-12">
        {/* Controls */}
        <div className="min-w-0 space-y-5 lg:col-span-5">
          {/* Accent */}
          <div className="min-w-0 space-y-2">
            <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
              {isZh ? "强调色" : "Accent"}
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {ACCENT_PRESETS.map((preset) => {
                const active = accent.toLowerCase() === preset.hex.toLowerCase();
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setAccent(preset.hex)}
                    title={isZh ? preset.labelZh : preset.labelEn}
                    className={[
                      "tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] border px-2.5 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
                      active
                        ? "border-[var(--tone-ink)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                        : "border-[var(--tone-border)] bg-[var(--tone-bg)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    <span
                      style={{ backgroundColor: preset.hex }}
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
            <div className="grid grid-cols-4 gap-1.5">
              {(["sharp", "default", "soft", "pill"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRadius(r)}
                  className={[
                    "tone-focus h-8 cursor-pointer rounded-[var(--tone-radius-md)] border text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
                    radius === r
                      ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                      : "border-[var(--tone-border)] bg-[var(--tone-bg)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {RADIUS_VALUES[r].label}
                </button>
              ))}
            </div>
          </div>

          {/* Density */}
          <div className="min-w-0 space-y-2">
            <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
              {isZh ? "密度" : "Density"}
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: "compact", zh: "紧凑", en: "Compact" },
                  { id: "default", zh: "标准", en: "Default" },
                  { id: "comfortable", zh: "舒展", en: "Comfortable" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDensity(item.id)}
                  className={[
                    "tone-focus h-8 cursor-pointer rounded-[var(--tone-radius-md)] border text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
                    density === item.id
                      ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                      : "border-[var(--tone-border)] bg-[var(--tone-bg)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {isZh ? item.zh : item.en}
                </button>
              ))}
            </div>
          </div>

          {/* Surface & Motion (Stacks cleanly on narrow 390px viewports) */}
          <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="min-w-0 space-y-2">
              <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "材质" : "Surface"}
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {(["glass", "solid"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSurface(s)}
                    className={[
                      "tone-focus h-8 cursor-pointer rounded-[var(--tone-radius-md)] border text-xs font-medium capitalize transition-colors duration-[var(--tone-dur-micro)]",
                      surface === s
                        ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                        : "border-[var(--tone-border)] bg-[var(--tone-bg)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="min-w-0 space-y-2">
              <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "动效" : "Motion"}
              </span>
              <div className="grid grid-cols-3 gap-1">
                {(["snappy", "gentle", "reduced"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMotionPreset(m)}
                    className={[
                      "tone-focus h-8 cursor-pointer truncate rounded-[var(--tone-radius-md)] border px-1 text-[11px] font-medium capitalize transition-colors duration-[var(--tone-dur-micro)]",
                      motionPreset === m
                        ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                        : "border-[var(--tone-border)] bg-[var(--tone-bg)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Live Preview Canvas — Real Accent, Real Glass/Solid Surface, Real Motion Physics */}
        <div
          style={previewStyle}
          data-tone-surface={surface === "solid" ? "solid" : undefined}
          data-tone-motion={motionPreset !== "snappy" ? motionPreset : undefined}
          className="flex max-w-full min-w-0 flex-col justify-between gap-4 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg)] p-4 sm:p-5 lg:col-span-7"
        >
          {/* Real Liquid Glass vs Solid Floating Chrome Bar over Accent Gradient */}
          <div
            style={{
              backgroundImage: `radial-gradient(circle at 18% 30%, color-mix(in srgb, ${accent} 34%, transparent), transparent 58%), radial-gradient(circle at 86% 70%, color-mix(in srgb, ${accent} 22%, rgba(168,85,247,0.22)), transparent 55%)`,
            }}
            className="relative overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3.5"
          >
            <ToneGlass
              frost={28}
              rounded="xl"
              interactive
              className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5"
            >
              <div className="flex items-center gap-2">
                <span
                  style={{ backgroundColor: "var(--tone-accent)" }}
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                />
                <span className="text-xs font-semibold text-[var(--tone-ink)]">
                  {surface === "glass" ? "Liquid Glass" : "Opaque Solid"}
                </span>
              </div>

              {/* Real Motion-Driven Segmented Switcher */}
              <LayoutGroup id={segId}>
                <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]/80 p-0.5">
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
                          "tone-focus relative cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-[11px] font-medium transition-colors",
                          active
                            ? "text-white"
                            : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                        ].join(" ")}
                      >
                        {active ? (
                          <motion.span
                            layoutId={`${segId}-pill`}
                            transition={springTransition}
                            style={{ backgroundColor: "var(--tone-accent)" }}
                            className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-sm)]"
                          />
                        ) : null}
                        <span className="relative z-10">{isZh ? item.zh : item.en}</span>
                      </button>
                    );
                  })}
                </div>
              </LayoutGroup>
            </ToneGlass>
          </div>

          {/* Interactive Control Card with Real Accent Feedback */}
          <ToneCard>
            <ToneCardHeader>
              <ToneCardTitle>{isZh ? "工作区" : "Workspace"}</ToneCardTitle>
              <ToneBadge tone="info" dot>
                {previewMode === "design" ? "72%" : previewMode === "code" ? "88%" : "100%"}
              </ToneBadge>
            </ToneCardHeader>
            <ToneCardContent className="space-y-4">
              <ToneProgress
                value={previewMode === "design" ? 72 : previewMode === "code" ? 88 : 100}
                tone="accent"
              />
              <ToneInput
                value={previewName}
                onChange={(e) => setPreviewName(e.target.value)}
                placeholder={isZh ? "名称" : "Name"}
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <ToneSwitch
                  checked={previewToggle}
                  onCheckedChange={setPreviewToggle}
                  label={isZh ? "自动保存" : "Auto save"}
                />
                <div className="flex flex-wrap items-center gap-2">
                  <ToneButton variant="secondary" size="sm">
                    {isZh ? "取消" : "Cancel"}
                  </ToneButton>
                  <ToneButton
                    variant="primary"
                    size="sm"
                    style={{
                      backgroundColor: "var(--tone-accent)",
                      color: "#ffffff",
                    }}
                  >
                    {isZh ? "保存" : "Save"}
                  </ToneButton>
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
