import {
  ToneBadge,
  ToneButton,
  ToneCard,
  ToneCardContent,
  ToneCardHeader,
  ToneCardTitle,
  ToneInput,
  ToneSwitch,
} from "@registry/systems/brands/tone/primitives";
import type { Locale } from "@tonenote/core";
import { Check, Copy, RotateCcw } from "lucide-react";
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

export function LiveThemeStudio({ locale }: { locale: Locale }) {
  const [accent, setAccent] = React.useState("#0b7fff");
  const [radius, setRadius] = React.useState<RadiusPreset>("default");
  const [density, setDensity] = React.useState<DensityPreset>("default");
  const [surface, setSurface] = React.useState<SurfacePreset>("glass");
  const [motion, setMotion] = React.useState<MotionPreset>("snappy");
  const [previewToggle, setPreviewToggle] = React.useState(true);
  const [previewName, setPreviewName] = React.useState("Tone Workspace");
  const [cssCopied, setCssCopied] = React.useState(false);

  const handleReset = React.useCallback(() => {
    setAccent("#0b7fff");
    setRadius("default");
    setDensity("default");
    setSurface("glass");
    setMotion("snappy");
  }, []);

  const themeUrl = React.useMemo(() => {
    const params = new URLSearchParams();
    if (accent !== "#0b7fff") params.set("accent", accent.replace(/^#/, ""));
    if (radius !== "default") params.set("radius", radius);
    if (density !== "default") params.set("density", density);
    if (surface !== "glass") params.set("surface", surface);
    if (motion !== "snappy") params.set("motion", motion);
    const qs = params.toString();
    return qs
      ? `https://tonenote.cherrybook.cc/r/tone/theme.json?${qs}`
      : "https://tonenote.cherrybook.cc/r/tone/theme.json";
  }, [accent, density, motion, radius, surface]);

  const radiusTokens = RADIUS_VALUES[radius];
  const densityTokens = DENSITY_VALUES[density];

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
        "--tone-ring": `color-mix(in srgb, ${accent} 32%, transparent)`,
        "--tone-radius-md": radiusTokens.md,
        "--tone-radius-lg": radiusTokens.lg,
        "--tone-radius-xl": radiusTokens.xl,
        "--tone-control-h": densityTokens.controlH,
        "--tone-card-p": densityTokens.cardP,
      }) as React.CSSProperties,
    [accent, densityTokens.cardP, densityTokens.controlH, radiusTokens]
  );

  const handleCopyCss = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(customCss);
      setCssCopied(true);
      window.setTimeout(() => setCssCopied(false), 1800);
    } catch {
      // Ignore clipboard errors.
    }
  }, [customCss]);

  return (
    <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-5 py-3.5">
        <div>
          <h3 className="text-sm font-semibold text-[var(--tone-ink)]">
            {locale === "zh" ? "Live Theme Studio 实时调色台" : "Live Theme Studio"}
          </h3>
          <p className="mt-0.5 text-xs text-[var(--tone-ink-muted)]">
            {locale === "zh"
              ? "调整强调色、圆角、密度与光学表面，实时预览并导出 shadcn theme.json 命令或 CSS 变量。"
              : "Tune accent, radius, density, and surface optics, then export as a shadcn theme.json CLI command or CSS variables."}
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg)] px-2.5 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{locale === "zh" ? "重置" : "Reset"}</span>
        </button>
      </div>

      <div className="grid gap-6 p-5 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-5 lg:col-span-5">
          {/* Accent */}
          <div className="space-y-2">
            <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
              {locale === "zh" ? "功能强调色 (--tone-accent)" : "Functional Accent (--tone-accent)"}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {ACCENT_PRESETS.map((preset) => {
                const active = accent.toLowerCase() === preset.hex.toLowerCase();
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setAccent(preset.hex)}
                    title={locale === "zh" ? preset.labelZh : preset.labelEn}
                    className={[
                      "tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] border px-2.5 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
                      active
                        ? "border-[var(--tone-ink)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                        : "border-[var(--tone-border)] bg-[var(--tone-bg)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    <span
                      style={{ backgroundColor: preset.hex }}
                      className="h-2.5 w-2.5 rounded-full"
                    />
                    <span>{locale === "zh" ? preset.labelZh : preset.labelEn}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Radius */}
          <div className="space-y-2">
            <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
              {locale === "zh" ? "圆角阶梯 (--tone-radius-md)" : "Radius Scale (--tone-radius-md)"}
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
          <div className="space-y-2">
            <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
              {locale === "zh" ? "空间密度 (Density)" : "Density"}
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
                  {locale === "zh" ? item.zh : item.en}
                </button>
              ))}
            </div>
          </div>

          {/* Surface & Motion */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
                {locale === "zh" ? "表面材质" : "Surface"}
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

            <div className="space-y-2">
              <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
                {locale === "zh" ? "动效物理" : "Motion"}
              </span>
              <div className="grid grid-cols-3 gap-1">
                {(["snappy", "gentle", "reduced"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMotion(m)}
                    className={[
                      "tone-focus h-8 cursor-pointer rounded-[var(--tone-radius-md)] border text-[11px] font-medium capitalize transition-colors duration-[var(--tone-dur-micro)]",
                      motion === m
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

        {/* Live Preview Canvas */}
        <div
          style={previewStyle}
          data-tone-surface={surface === "solid" ? "solid" : undefined}
          className="flex flex-col justify-between gap-4 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg)] p-5 lg:col-span-7"
        >
          <ToneCard>
            <ToneCardHeader>
              <div className="space-y-1">
                <ToneCardTitle>
                  {locale === "zh" ? "项目发布配置" : "Release Configuration"}
                </ToneCardTitle>
                <p className="text-xs text-[var(--tone-ink-muted)]">
                  {locale === "zh"
                    ? "所有控件实时响应左侧 Token 参数。"
                    : "Every control responds live to the tokens on the left."}
                </p>
              </div>
              <ToneBadge tone="info" dot>
                {surface === "glass" ? "Liquid Glass" : "Opaque"}
              </ToneBadge>
            </ToneCardHeader>
            <ToneCardContent className="space-y-4">
              <ToneInput
                value={previewName}
                onChange={(e) => setPreviewName(e.target.value)}
                placeholder={locale === "zh" ? "输入工作区名称" : "Workspace name"}
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <ToneSwitch
                  checked={previewToggle}
                  onCheckedChange={setPreviewToggle}
                  label={locale === "zh" ? "启用边缘光学折射" : "Enable optical edge refraction"}
                />
                <div className="flex items-center gap-2">
                  <ToneButton variant="secondary" size="sm">
                    {locale === "zh" ? "取消" : "Cancel"}
                  </ToneButton>
                  <ToneButton variant="primary" size="sm">
                    {locale === "zh" ? "保存变更" : "Save changes"}
                  </ToneButton>
                </div>
              </div>
            </ToneCardContent>
          </ToneCard>

          <div className="space-y-2.5">
            <InstallCommand registryUrl={themeUrl} locale={locale} defaultPm="npm" />
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="truncate text-[11px] text-[var(--tone-ink-faint)]"
              >
                --tone-accent: {accent} · --tone-radius-md: {radiusTokens.md}
              </span>
              <button
                type="button"
                onClick={handleCopyCss}
                className="tone-focus inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
              >
                {cssCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--tone-success)]" />
                    <span>{locale === "zh" ? "已复制 CSS" : "CSS Copied"}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{locale === "zh" ? "复制 CSS 变量" : "Copy CSS Vars"}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
