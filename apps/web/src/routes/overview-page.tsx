import {
  ToneButton,
  ToneCheckbox,
  ToneGlass,
  ToneSegmentedControl,
  ToneSlider,
  ToneSwitch,
} from "@registry/systems/brands/tone/primitives";
import { Link } from "@tanstack/react-router";
import {
  TONE_ACCENT_PRESETS,
  TONE_BRAND_HOUSE,
  type ToneCanvasTintKnob,
  type ToneRadiusKnob,
} from "@tonenote/core";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  LayoutDashboard,
  MessageSquare,
  RotateCcw,
  Sliders,
  Smartphone,
} from "lucide-react";
import * as React from "react";
import { COMPONENT_CATALOG } from "@/components/docs/component-catalog";
import { SiteCodeBlock, SiteInstallCommand } from "@/components/site/code";
import { FrameSection, column } from "@/components/site/frame";
import { LIQUID_GLASS_SHOWCASE } from "@/components/site/liquid-glass-catalog";
import {
  getLocalizedComponentDetailRoute,
  getLocalizedComponentsRoute,
  getLocalizedFoundationsRoute,
  getLocalizedShowcasesRoute,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const BASE_REGISTRY_URL = `${TONE_BRAND_HOUSE.siteUrl}/r/tone/base.json`;

const USAGE_SNIPPET = `import { ToneButton } from "@/components/ui/button";
import { ToneSegmentedControl } from "@/components/ui/segmented-control";

export function WorkspaceToolbar({
  view,
  onViewChange,
}: {
  view: "week" | "month";
  onViewChange: (v: "week" | "month") => void;
}) {
  return (
    <div className="flex items-center gap-3">
      <ToneSegmentedControl
        ariaLabel="Time range"
        value={view}
        onChange={onViewChange}
        options={[
          { value: "week", label: "Week" },
          { value: "month", label: "Month" },
        ]}
      />
      <ToneButton variant="primary">Deploy</ToneButton>
    </div>
  );
}`;

const WORKBENCH_ITEMS = [
  { id: "SYS-24", zh: "Radix Sand 12 步中性底盘", en: "Radix Sand 12-step neutral scale" },
  { id: "SYS-23", zh: "纯现代无衬线中英文字阶", en: "Modern bilingual sans type scale" },
  { id: "SYS-22", zh: "1% OKLCH 单色点睛引擎", en: "1% OKLCH accent derivation" },
] as const;

const SHOWCASE_CARDS = [
  { id: "workspace", icon: LayoutDashboard, zh: "SaaS 工作台", en: "SaaS Workspace" },
  { id: "content-or-chat", icon: MessageSquare, zh: "AI 对话", en: "AI Studio" },
  { id: "spatial", icon: Sliders, zh: "空间智控", en: "Spatial Control" },
  { id: "mobile", icon: Smartphone, zh: "移动端", en: "Mobile App" },
] as const;

export function OverviewPage() {
  const {
    locale,
    themeConfig,
    derivedTheme,
    isThemeCustomized,
    updateThemeConfig,
    resetThemeConfig,
    openDeliveryFor,
  } = useGallery();
  const isZh = locale === "zh";

  const [demoRange, setDemoRange] = React.useState<"day" | "week" | "month">("week");
  const [selectedRow, setSelectedRow] = React.useState(0);
  const [demoSwitch, setDemoSwitch] = React.useState(true);
  const [demoCheck, setDemoCheck] = React.useState(true);
  const [demoSlider, setDemoSlider] = React.useState(72);
  const [customHex, setCustomHex] = React.useState(derivedTheme.accentHex);

  React.useEffect(() => {
    setCustomHex(derivedTheme.accentHex);
  }, [derivedTheme.accentHex]);

  React.useEffect(() => {
    document.title = TONE_BRAND_HOUSE.systemName;
  }, []);

  const themeRegistryUrl = React.useMemo(() => {
    const params = new URLSearchParams();
    if (themeConfig.accent !== TONE_BRAND_HOUSE.defaultAccent) {
      params.set("accent", themeConfig.accent);
    }
    if (themeConfig.tint !== TONE_BRAND_HOUSE.defaultTint) {
      params.set("tint", themeConfig.tint);
    }
    if (themeConfig.radius !== "balanced") params.set("radius", themeConfig.radius);
    if (themeConfig.surface !== "glass") params.set("surface", themeConfig.surface);
    const qs = params.toString();
    return qs
      ? `${TONE_BRAND_HOUSE.siteUrl}/r/tone/theme.json?${qs}`
      : `${TONE_BRAND_HOUSE.siteUrl}/r/tone/theme.json`;
  }, [themeConfig]);

  const handleHexChange = (raw: string) => {
    setCustomHex(raw);
    if (/^#[0-9a-fA-F]{6}$/.test(raw.trim())) {
      updateThemeConfig({ accent: raw.trim().toLowerCase() });
    }
  };

  return (
    <main>
      {/* ── Section 1: Restrained Hero + Live 90/9/1 Workbench ── */}
      <section className="relative overflow-hidden border-b border-[var(--site-rail)]">
        <div
          className={`${column} bg-[var(--site-bg)] px-6 pt-16 pb-16 sm:px-10 sm:pt-24 sm:pb-20`}
        >
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <h1 className="site-display text-[36px] leading-[1.12] tracking-[-0.028em] text-balance text-[var(--site-fg)] sm:text-[54px]">
              {isZh ? "一套母体，长出你的所有产品。" : "One spine for every product."}
            </h1>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <ToneButton
                variant="primary"
                size="lg"
                render={<Link to={getLocalizedComponentsRoute(locale)} />}
              >
                <span>{isZh ? "浏览组件" : "Components"}</span>
                <ArrowRight className="size-4" />
              </ToneButton>

              <ToneButton variant="secondary" size="lg" onClick={() => openDeliveryFor("tone")}>
                <Bot className="size-4" />
                <span>{isZh ? "接入新项目" : "Connect"}</span>
              </ToneButton>
            </div>
          </div>

          {/* 90/9/1 Interactive Specimen Workbench */}
          <div className="mx-auto mt-14 max-w-5xl overflow-hidden rounded-[var(--tone-radius-2xl)] border border-[var(--site-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-soft)]">
            {/* Minimal Control Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--site-border)] bg-[var(--tone-bg-subtle)] px-4 py-3 sm:px-5">
              <div className="flex flex-wrap items-center gap-1.5">
                {TONE_ACCENT_PRESETS.map((preset) => {
                  const active = derivedTheme.presetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => updateThemeConfig({ accent: preset.id })}
                      className={`tone-focus tone-pressable inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 text-[13px] font-medium transition-colors ${
                        active
                          ? "border-[var(--site-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                          : "border-transparent bg-transparent text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                      }`}
                    >
                      <span
                        style={{ backgroundColor: preset.hex }}
                        className="size-2.5 rounded-full ring-1 ring-black/10"
                      />
                      <span>{isZh ? preset.labelZh : preset.labelEn}</span>
                    </button>
                  );
                })}

                <label
                  title={isZh ? "自定义品牌色" : "Custom HEX"}
                  className="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--site-border)] bg-[var(--tone-bg-surface)] px-2.5 text-[13px] font-medium text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
                >
                  <span className="relative size-3 overflow-hidden rounded-full ring-1 ring-black/15">
                    <input
                      type="color"
                      value={customHex}
                      onChange={(e) => handleHexChange(e.target.value)}
                      aria-label={isZh ? "自定义品牌色" : "Custom brand color"}
                      className="absolute -inset-2 h-8 w-8 cursor-pointer border-0 bg-transparent p-0"
                    />
                  </span>
                  <span className="tone-tabular font-mono text-[12px] uppercase">
                    {derivedTheme.accentHex}
                  </span>
                </label>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--tone-bg-surface)] p-0.5 text-[12.5px]">
                  {(
                    [
                      { id: "pure", zh: "Sand", en: "Sand" },
                      { id: "subtle", zh: "微染", en: "Tint" },
                      { id: "warm", zh: "暖纸", en: "Paper" },
                    ] as ReadonlyArray<{ id: ToneCanvasTintKnob; zh: string; en: string }>
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => updateThemeConfig({ tint: item.id })}
                      className={`cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-0.5 font-medium transition-colors ${
                        themeConfig.tint === item.id
                          ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                          : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                      }`}
                    >
                      {isZh ? item.zh : item.en}
                    </button>
                  ))}
                </div>

                <div className="inline-flex rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--tone-bg-surface)] p-0.5 text-[12.5px]">
                  {(
                    [
                      { id: "sharp", zh: "利落", en: "Crisp" },
                      { id: "balanced", zh: "苹果连续", en: "Apple G²" },
                      { id: "soft", zh: "超椭圆", en: "Squircle+" },
                    ] as ReadonlyArray<{ id: ToneRadiusKnob; zh: string; en: string }>
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => updateThemeConfig({ radius: item.id })}
                      className={`cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-0.5 font-medium transition-colors ${
                        themeConfig.radius === item.id
                          ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                          : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                      }`}
                    >
                      {isZh ? item.zh : item.en}
                    </button>
                  ))}
                </div>

                {isThemeCustomized && (
                  <button
                    type="button"
                    onClick={resetThemeConfig}
                    aria-label={isZh ? "重置主题" : "Reset theme"}
                    className="inline-flex size-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                  >
                    <RotateCcw className="size-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Dual-Pane Live Specimen */}
            <div className="grid grid-cols-1 divide-y divide-[var(--site-border)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
              {/* Left 7 cols: Neutral Workspace List + Tactile Controls */}
              <div className="flex flex-col justify-between gap-6 p-6 sm:p-7 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[15px] font-semibold tracking-[-0.015em] text-[var(--tone-ink)]">
                    {isZh ? "工作台" : "Workspace"}
                  </span>
                  <ToneSegmentedControl
                    ariaLabel={isZh ? "视图范围" : "View range"}
                    size="sm"
                    value={demoRange}
                    onChange={(v) => setDemoRange(v)}
                    options={[
                      { value: "day", label: isZh ? "日" : "Day" },
                      { value: "week", label: isZh ? "周" : "Week" },
                      { value: "month", label: isZh ? "月" : "Month" },
                    ]}
                  />
                </div>

                <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--site-border)]">
                  {WORKBENCH_ITEMS.map((item, idx) => {
                    const active = idx === selectedRow;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedRow(idx)}
                        className={`flex w-full cursor-pointer items-center justify-between gap-3 border-b border-[var(--site-border)] px-4 py-3 text-left transition-colors last:border-b-0 ${
                          active ? "bg-[var(--tone-bg-subtle)]" : "hover:bg-[var(--tone-bg-hover)]"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <span
                            className="size-2 shrink-0 rounded-full transition-colors"
                            style={{
                              backgroundColor: active
                                ? "var(--tone-accent)"
                                : "var(--tone-border-strong)",
                            }}
                          />
                          <span className="tone-tabular shrink-0 font-mono text-[13px] text-[var(--tone-ink-muted)]">
                            {item.id}
                          </span>
                          <span className="truncate text-[14.5px] font-medium text-[var(--tone-ink)]">
                            {isZh ? item.zh : item.en}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                <ToneSlider
                  label={isZh ? "放量比例" : "Rollout"}
                  value={demoSlider}
                  onValueChange={setDemoSlider}
                  formatValue={(v) => `${v}%`}
                />

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--site-border)] pt-5">
                  <div className="flex flex-wrap items-center gap-5">
                    <ToneSwitch
                      checked={demoSwitch}
                      onCheckedChange={setDemoSwitch}
                      label={isZh ? "浮层玻璃" : "Glass"}
                    />
                    <ToneCheckbox
                      checked={demoCheck}
                      onCheckedChange={setDemoCheck}
                      label={isZh ? "等宽数字" : "Tabular"}
                    />
                  </div>
                  <ToneButton variant="primary" size="sm">
                    {isZh ? "确认发布" : "Publish"}
                  </ToneButton>
                </div>
              </div>

              {/* Right 5 cols: Quiet Optical Glow + Pure CSS Overlay Glass */}
              <div className="relative flex min-h-[260px] flex-col items-center justify-center overflow-hidden bg-[var(--tone-bg-subtle)] p-6 sm:p-7 lg:col-span-5">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 size-52 rounded-full blur-3xl"
                  style={{
                    backgroundColor: "var(--tone-accent)",
                    opacity: 0.22,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-14 -left-10 size-44 rounded-full blur-3xl"
                  style={{
                    backgroundColor: "var(--tone-accent)",
                    opacity: 0.14,
                  }}
                />

                <ToneGlass
                  tier="floating"
                  rounded="2xl"
                  frost={demoSwitch ? 34 : 96}
                  className="relative z-10 flex w-full max-w-[300px] flex-col gap-5 p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-[14.5px] font-medium text-[var(--tone-ink)]">
                      <span className="size-2 rounded-full bg-[var(--tone-accent)]" />
                      <span>{isZh ? "浮层玻璃" : "Overlay Glass"}</span>
                    </span>
                    <span className="tone-tabular rounded-[var(--tone-radius-sm)] bg-[var(--tone-accent-soft)] px-2 py-0.5 font-mono text-[12px] font-medium text-[var(--tone-accent-ink)]">
                      AA {derivedTheme.wcag.lightSolid.formatted}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--tone-bg)]/80 p-3">
                      <div className="text-[12.5px] text-[var(--tone-ink-muted)]">
                        {isZh ? "正文" : "Body"}
                      </div>
                      <div className="tone-tabular mt-0.5 text-[20px] font-semibold tracking-[-0.02em] text-[var(--tone-ink)]">
                        {themeConfig.fontSize}px
                      </div>
                    </div>
                    <div className="rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--tone-bg)]/80 p-3">
                      <div className="text-[12.5px] text-[var(--tone-ink-muted)]">WebGL</div>
                      <div className="tone-tabular mt-0.5 text-[20px] font-semibold tracking-[-0.02em] text-[var(--tone-ink)]">
                        0 KB
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="tone-tabular font-mono text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                      {derivedTheme.accentHex.toUpperCase()}
                    </span>
                    <ToneButton
                      variant="primary"
                      size="xs"
                      render={<Link to={getLocalizedFoundationsRoute(locale)} />}
                    >
                      <span>{isZh ? "调色台" : "Studio"}</span>
                      <ArrowRight className="size-3" />
                    </ToneButton>
                  </div>
                </ToneGlass>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 2: Production Showcases (Zero Filler Descriptions) ── */}
      <FrameSection inner="px-6 py-16 sm:px-10 md:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="site-display text-[26px] leading-[1.15] text-[var(--site-fg)] sm:text-[32px]">
              {isZh ? "全页示例" : "Examples"}
            </h2>
            <Link
              to={getLocalizedShowcasesRoute(locale)}
              className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:text-[var(--tone-ink)]"
            >
              <span>{isZh ? "全部 8 个" : "All 8"}</span>
              <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SHOWCASE_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.id}
                  to={locale === "en" ? "/en/showcases/$scene" : "/zh/showcases/$scene"}
                  params={{ scene: card.id }}
                  className="tone-focus group flex flex-col justify-between gap-6 rounded-[var(--tone-radius-xl)] border border-[var(--site-border)] bg-[var(--tone-bg-surface)] p-5 transition-colors hover:border-[var(--tone-border-hover)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-9 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)] transition-colors group-hover:text-[var(--tone-accent)]">
                      <Icon className="size-4" strokeWidth={1.75} />
                    </span>
                    <ArrowUpRight className="size-4 text-[var(--tone-ink-muted)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--tone-ink)]" />
                  </div>
                  <h3 className="text-[15px] font-semibold tracking-[-0.012em] text-[var(--site-fg)]">
                    {isZh ? card.zh : card.en}
                  </h3>
                </Link>
              );
            })}
          </div>
        </div>
      </FrameSection>

      {/* ── Section 3: Core Atomic Components ── */}
      <FrameSection inner="px-6 py-16 sm:px-10 md:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="site-display text-[26px] leading-[1.15] text-[var(--site-fg)] sm:text-[32px]">
              {isZh ? "核心组件" : "Components"}
            </h2>
            <Link
              to={getLocalizedComponentsRoute(locale)}
              className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:text-[var(--tone-ink)]"
            >
              <span>
                {isZh ? `全部 ${COMPONENT_CATALOG.length} 个` : `All ${COMPONENT_CATALOG.length}`}
              </span>
              <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2">
            {LIQUID_GLASS_SHOWCASE.map((item) => (
              <li key={item.slug}>
                <Link
                  to={getLocalizedComponentDetailRoute(locale)}
                  params={{ name: item.slug }}
                  className="inline-flex h-9 items-center rounded-full border border-[var(--site-border)] bg-[var(--tone-bg-surface)] px-4 text-[14px] font-medium text-[var(--site-fg)] transition-colors hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-subtle)]"
                >
                  {item.title[locale]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </FrameSection>

      {/* ── Section 4: Install ── */}
      <FrameSection id="start" className="scroll-mt-14" inner="px-6 py-16 sm:px-10 md:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="site-display text-[26px] leading-[1.15] text-[var(--site-fg)] sm:text-[32px]">
              {isZh ? "接入项目" : "Install"}
            </h2>
            <button
              type="button"
              onClick={() => openDeliveryFor("tone")}
              className="inline-flex cursor-pointer items-center gap-1.5 text-[14px] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:text-[var(--tone-ink)]"
            >
              <Bot className="size-4" />
              <span>{isZh ? "AI / MCP" : "AI & MCP"}</span>
            </button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-[5fr_6fr] md:items-start">
            <div className="flex min-w-0 flex-col gap-5">
              <div className="space-y-2">
                <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                  {isZh ? "基础令牌" : "Base tokens"}
                </span>
                <SiteInstallCommand registryUrl={BASE_REGISTRY_URL} locale={locale} />
              </div>

              <div className="space-y-2">
                <span className="text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                  {isZh ? "主题色" : "Theme"}
                </span>
                <SiteInstallCommand registryUrl={themeRegistryUrl} locale={locale} />
              </div>
            </div>

            <SiteCodeBlock
              code={USAGE_SNIPPET}
              title="toolbar.tsx"
              locale={locale}
              className="min-w-0"
            />
          </div>
        </div>
      </FrameSection>
    </main>
  );
}
