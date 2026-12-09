import {
  ToneBadge,
  ToneButton,
  ToneCard,
  ToneCardContent,
  ToneCardHeader,
  ToneCardTitle,
  ToneCheckbox,
  ToneGlass,
  ToneInput,
  ToneProgress,
  ToneSegmentedControl,
  ToneSlider,
  ToneSwitch,
} from "@registry/systems/brands/tone/primitives";
import {
  TONE_ACCENT_PRESETS,
  deriveToneOklchTheme,
  type Locale,
  type ToneCanvasTintKnob,
  type ToneDensityKnob,
  type ToneFontSizeKnob,
  type ToneMotionKnob,
  type ToneRadiusKnob,
  type ToneSurfaceKnob,
} from "@tonenote/core";
import { Check, Copy, Palette, RotateCcw, Sparkles } from "lucide-react";
import * as React from "react";
import { InstallCommand } from "@/components/docs/install-command";
import { useHostDarkMode } from "@/components/docs/optical-demo-stage";
import { useGallery } from "@/state/gallery-store";

const TINT_OPTIONS: ReadonlyArray<{ id: ToneCanvasTintKnob; zh: string; en: string }> = [
  { id: "pure", zh: "Sand", en: "Sand" },
  { id: "subtle", zh: "微染", en: "Tinted" },
  { id: "warm", zh: "暖纸", en: "Paper" },
];

const RADIUS_OPTIONS: ReadonlyArray<{ id: ToneRadiusKnob; zh: string; en: string }> = [
  { id: "sharp", zh: "利落", en: "Crisp" },
  { id: "balanced", zh: "苹果连续", en: "Apple G²" },
  { id: "soft", zh: "超椭圆", en: "Squircle+" },
];

const SURFACE_OPTIONS: ReadonlyArray<{ id: ToneSurfaceKnob; zh: string; en: string }> = [
  { id: "glass", zh: "玻璃", en: "Glass" },
  { id: "solid", zh: "实色", en: "Solid" },
];

const FONT_SIZE_OPTIONS: ReadonlyArray<{ id: ToneFontSizeKnob; zh: string; en: string }> = [
  { id: "13", zh: "13px", en: "13px" },
  { id: "14", zh: "14px", en: "14px" },
  { id: "15", zh: "15px", en: "15px" },
  { id: "16", zh: "16px", en: "16px" },
];

const DENSITY_OPTIONS: ReadonlyArray<{ id: ToneDensityKnob; zh: string; en: string }> = [
  { id: "compact", zh: "紧凑", en: "Compact" },
  { id: "default", zh: "标准", en: "Default" },
  { id: "spacious", zh: "舒展", en: "Spacious" },
];

const MOTION_OPTIONS: ReadonlyArray<{ id: ToneMotionKnob; zh: string; en: string }> = [
  { id: "fluid", zh: "流体", en: "Fluid" },
  { id: "crisp", zh: "利落", en: "Crisp" },
  { id: "instant", zh: "瞬时", en: "Instant" },
];

export function LiveThemeStudio({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const { themeConfig, updateThemeConfig, resetThemeConfig, isThemeCustomized } = useGallery();
  const hostRef = React.useRef<HTMLDivElement | null>(null);
  const isDark = useHostDarkMode(hostRef);

  const [customHexInput, setCustomHexInput] = React.useState(themeConfig.accent);
  const [previewToggle, setPreviewToggle] = React.useState(true);
  const [previewCheck, setPreviewCheck] = React.useState(true);
  const [previewLevel, setPreviewLevel] = React.useState(72);
  const [previewTab, setPreviewTab] = React.useState<"design" | "code" | "ship">("design");
  const [previewName, setPreviewName] = React.useState("Tone Workspace");
  const [cssCopied, setCssCopied] = React.useState(false);

  const derived = React.useMemo(() => deriveToneOklchTheme(themeConfig), [themeConfig]);

  React.useEffect(() => {
    setCustomHexInput(derived.accentHex);
  }, [derived.accentHex]);

  const themeUrl = React.useMemo(() => {
    const params = new URLSearchParams();
    if (themeConfig.accent !== "terracotta") params.set("accent", themeConfig.accent);
    if (themeConfig.tint !== "pure") params.set("tint", themeConfig.tint);
    if (themeConfig.radius !== "balanced") params.set("radius", themeConfig.radius);
    if (themeConfig.surface !== "glass") params.set("surface", themeConfig.surface);
    if (themeConfig.fontSize !== "15") params.set("fontSize", themeConfig.fontSize);
    if (themeConfig.density !== "default") params.set("density", themeConfig.density);
    if (themeConfig.motion !== "fluid") params.set("motion", themeConfig.motion);
    const qs = params.toString();
    return qs
      ? `https://tonenote.chendahuang.com/r/tone/theme.json?${qs}`
      : "https://tonenote.chendahuang.com/r/tone/theme.json";
  }, [themeConfig]);

  const previewVars = React.useMemo(() => {
    const active = isDark ? { ...derived.lightVars, ...derived.darkVars } : derived.lightVars;
    return active as React.CSSProperties;
  }, [derived, isDark]);

  const handleCopyCss = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(derived.css);
      setCssCopied(true);
      window.setTimeout(() => setCssCopied(false), 1800);
    } catch {
      // Ignore clipboard failures.
    }
  }, [derived.css]);

  const handleHexChange = (raw: string) => {
    setCustomHexInput(raw);
    const trimmed = raw.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) {
      updateThemeConfig({ accent: trimmed.toLowerCase() });
    }
  };

  const activeWcag = isDark ? derived.wcag.darkSolid : derived.wcag.lightSolid;
  const activeInkWcag = isDark ? derived.wcag.darkInk : derived.wcag.lightInk;
  const activePreset = React.useMemo(
    () => TONE_ACCENT_PRESETS.find((p) => p.id === derived.presetId) ?? null,
    [derived.presetId]
  );

  return (
    <div
      ref={hostRef}
      className="max-w-full min-w-0 overflow-hidden rounded-[var(--tone-radius-2xl)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)]"
    >
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-rail,var(--tone-border-subtle))] bg-[var(--tone-bg-subtle)] px-4 py-3 sm:px-5">
        <div className="flex flex-wrap items-center gap-2">
          <Palette className="size-3.5 text-[var(--tone-accent)]" />
          <span className="text-[13px] font-semibold text-[var(--tone-ink)]">
            {isZh ? "调色台" : "Theme Studio"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={handleCopyCss}
            className="tone-focus tone-pressable inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors hover:text-[var(--tone-ink)]"
          >
            {cssCopied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[var(--tone-success)]" />
                <span>{isZh ? "已复制 CSS" : "Copied CSS"}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>{isZh ? "复制 CSS" : "Copy CSS"}</span>
              </>
            )}
          </button>

          {isThemeCustomized && (
            <button
              type="button"
              onClick={resetThemeConfig}
              className="tone-focus tone-pressable inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors hover:text-[var(--tone-ink)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{isZh ? "恢复默认" : "Reset"}</span>
            </button>
          )}
        </div>
      </div>

      {/* Body Grid */}
      <div className="grid max-w-full min-w-0 grid-cols-1 gap-6 p-4 sm:p-5 lg:grid-cols-12">
        {/* Controls Column */}
        <div className="min-w-0 space-y-5 lg:col-span-5">
          {/* 1. Brand Accent (6 Curated Presets + Custom OKLCH Picker) */}
          <div className="min-w-0 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "主题色" : "Accent"}
              </span>
              <span className="tone-tabular font-mono text-[12px] text-[var(--tone-ink-muted)]">
                {activePreset ? `${activePreset.noteEn} · ` : ""}
                {activeWcag.grade} {activeWcag.formatted}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {TONE_ACCENT_PRESETS.map((preset) => {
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
                      "tone-focus tone-pressable inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 text-xs font-medium transition-colors",
                      active
                        ? "border-[var(--tone-accent)] bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]"
                        : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    <span
                      style={{ backgroundColor: swatchHex }}
                      className="h-2.5 w-2.5 shrink-0 rounded-full ring-1 ring-black/10"
                    />
                    <span>{isZh ? preset.labelZh : preset.labelEn}</span>
                  </button>
                );
              })}
            </div>

            {/* Arbitrary Custom HEX Picker */}
            <div className="flex items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5">
              <label className="relative flex size-5 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full ring-1 ring-black/15">
                <input
                  type="color"
                  value={derived.accentHex}
                  onChange={(e) => handleHexChange(e.target.value)}
                  aria-label={isZh ? "自定义品牌色" : "Custom brand hex color"}
                  className="absolute -inset-2 h-9 w-9 cursor-pointer border-0 bg-transparent p-0"
                />
              </label>
              <input
                type="text"
                value={customHexInput}
                onChange={(e) => handleHexChange(e.target.value)}
                aria-label={isZh ? "自定义 HEX 色值" : "Custom HEX value"}
                spellCheck={false}
                className="w-24 bg-transparent font-mono text-xs text-[var(--tone-ink)] uppercase focus:outline-none"
              />
              <span className="ml-auto font-mono text-[10px] text-[var(--tone-ink-faint)]">
                {isZh ? `文字对比 ${activeInkWcag.formatted}` : `Ink ${activeInkWcag.formatted}`}
              </span>
            </div>
          </div>

          {/* 2. Neutral Canvas Tint */}
          <div className="min-w-0 space-y-2">
            <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
              {isZh ? "中性画布底色" : "Neutral Ground"}
            </span>
            <div className="grid grid-cols-3 gap-1 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-1">
              {TINT_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => updateThemeConfig({ tint: item.id })}
                  className={[
                    "tone-focus h-7 cursor-pointer rounded-[var(--tone-radius-md)] text-xs font-medium transition-colors",
                    themeConfig.tint === item.id
                      ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {isZh ? item.zh : item.en}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Concentric Radius Scale */}
          <div className="min-w-0 space-y-2">
            <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
              {isZh ? "圆角几何" : "Radius Geometry"}
            </span>
            <div className="grid grid-cols-3 gap-1 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-1">
              {RADIUS_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => updateThemeConfig({ radius: item.id })}
                  className={[
                    "tone-focus h-7 cursor-pointer rounded-[var(--tone-radius-md)] text-xs font-medium transition-colors",
                    themeConfig.radius === item.id
                      ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {isZh ? item.zh : item.en}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Floating Surface Mode */}
          <div className="min-w-0 space-y-2">
            <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
              {isZh ? "浮层材质" : "Overlay Surface"}
            </span>
            <div className="grid grid-cols-2 gap-1 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-1">
              {SURFACE_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => updateThemeConfig({ surface: item.id })}
                  className={[
                    "tone-focus h-7 cursor-pointer rounded-[var(--tone-radius-md)] text-xs font-medium transition-colors",
                    themeConfig.surface === item.id
                      ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {isZh ? item.zh : item.en}
                </button>
              ))}
            </div>
          </div>

          {/* 5. Font Size + Density + Motion */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "字号" : "Font Size"}
              </span>
              <div className="grid grid-cols-4 gap-0.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-0.5">
                {FONT_SIZE_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => updateThemeConfig({ fontSize: item.id })}
                    className={[
                      "h-6 cursor-pointer rounded-[var(--tone-radius-xs)] font-mono text-[11px] font-medium transition-colors",
                      themeConfig.fontSize === item.id
                        ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                        : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    {item.id}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "间距密度" : "Density"}
              </span>
              <div className="grid grid-cols-3 gap-0.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-0.5">
                {DENSITY_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => updateThemeConfig({ density: item.id })}
                    className={[
                      "h-6 cursor-pointer rounded-[var(--tone-radius-xs)] text-[11px] font-medium transition-colors",
                      themeConfig.density === item.id
                        ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                        : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    {isZh ? item.zh : item.en}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
              {isZh ? "弹簧动效节拍" : "Motion Tempo"}
            </span>
            <div className="grid grid-cols-3 gap-1 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-1">
              {MOTION_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => updateThemeConfig({ motion: item.id })}
                  className={[
                    "h-7 cursor-pointer rounded-[var(--tone-radius-md)] text-xs font-medium transition-colors",
                    themeConfig.motion === item.id
                      ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {isZh ? item.zh : item.en}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Architectural Application Preview */}
        <div
          style={previewVars}
          data-tone-surface={themeConfig.surface === "solid" ? "solid" : undefined}
          data-tone-radius={themeConfig.radius}
          className="flex min-w-0 flex-col justify-between gap-4 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-stage)] p-4 sm:p-5 lg:col-span-7"
        >
          <div className="space-y-4">
            {/* Floating Refined Glass Header Bar Preview */}
            <ToneGlass
              tier="floating"
              rounded="xl"
              frost={36}
              className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5"
            >
              <div className="flex items-center gap-2">
                <span className="inline-flex size-5 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-accent-solid)] text-[var(--tone-ink-on-accent)]">
                  <Sparkles className="size-3" />
                </span>
                <span className="text-xs font-semibold text-[var(--tone-ink)]">
                  {previewName || "Tone Workspace"}
                </span>
                <ToneBadge tone="neutral">{derived.presetId ?? derived.accentHex}</ToneBadge>
              </div>
              <ToneSegmentedControl
                ariaLabel="Stage"
                size="sm"
                value={previewTab}
                onChange={(v) => setPreviewTab(v)}
                options={[
                  { value: "design", label: isZh ? "设计" : "Design" },
                  { value: "code", label: isZh ? "代码" : "Code" },
                  { value: "ship", label: isZh ? "发布" : "Ship" },
                ]}
              />
            </ToneGlass>

            {/* Clean Neutral Card Panel */}
            <ToneCard className="p-4">
              <ToneCardHeader className="pb-3">
                <div className="flex items-center justify-between gap-2">
                  <ToneCardTitle className="text-sm">
                    {isZh ? "项目部署配置" : "Deployment Profile"}
                  </ToneCardTitle>
                  <span className="tone-tabular font-mono text-[11px] text-[var(--tone-accent-ink)]">
                    {previewLevel}%
                  </span>
                </div>
              </ToneCardHeader>
              <ToneCardContent className="space-y-4">
                <ToneInput
                  value={previewName}
                  onChange={(e) => setPreviewName(e.target.value)}
                  placeholder={isZh ? "输入项目名称…" : "Project name…"}
                />

                <ToneSlider
                  label={isZh ? "灰度放量比例" : "Canary Rollout"}
                  value={previewLevel}
                  onValueChange={setPreviewLevel}
                  formatValue={(v) => `${v}%`}
                />

                <ToneProgress value={previewLevel} tone="accent" />

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <ToneSwitch
                    checked={previewToggle}
                    onCheckedChange={setPreviewToggle}
                    label={isZh ? "自动同步原生 Token" : "Sync native tokens"}
                  />
                  <ToneCheckbox
                    checked={previewCheck}
                    onCheckedChange={setPreviewCheck}
                    label={isZh ? "启用 CJK 排印守卫" : "CJK typography"}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-[var(--tone-border-subtle)] pt-3.5">
                  <ToneButton variant="primary" size="sm">
                    {isZh ? "保存规范" : "Save Spec"}
                  </ToneButton>
                  <ToneButton variant="accent" size="sm">
                    {isZh ? "应用品牌色" : "Apply Accent"}
                  </ToneButton>
                  <ToneButton variant="secondary" size="sm">
                    {isZh ? "预览" : "Preview"}
                  </ToneButton>
                  <ToneButton variant="soft-accent" size="sm">
                    {isZh ? "柔色强调" : "Soft Accent"}
                  </ToneButton>
                </div>
              </ToneCardContent>
            </ToneCard>
          </div>

          {/* One-Command Dynamic Theme Install */}
          <div className="border-t border-[var(--tone-border-subtle)] pt-3">
            <InstallCommand registryUrl={themeUrl} locale={locale} />
          </div>
        </div>
      </div>
    </div>
  );
}
