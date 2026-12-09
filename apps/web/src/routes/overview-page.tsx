import { ToneGlass } from "@registry/systems/brands/tone/modules/glass";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneCheckbox } from "@registry/systems/brands/tone/modules/ui/checkbox";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import { Link } from "@tanstack/react-router";
import { TONE_BRAND_HOUSE } from "@tonenote/core";
import { ArrowRight, ArrowUpRight, Bot } from "lucide-react";
import * as React from "react";
import { COMPONENT_CATALOG_INDEX } from "@/components/docs/catalog-index";
import { SiteCodeBlock, SiteInstallCommand } from "@/components/site/code";
import { FrameSection, column } from "@/components/site/frame";
import { LIQUID_GLASS_SHOWCASE } from "@/components/site/liquid-glass-catalog";
import { SystemTopicIcon } from "@/components/system/system-shell";
import {
  getSystemTopic,
  getTopicsByGroup,
  SYSTEM_GROUPS,
  SYSTEM_TOPICS,
  type SystemGroupId,
} from "@/components/system/system-topics";
import {
  getLocalizedComponentDetailRoute,
  getLocalizedComponentsRoute,
  getLocalizedSystemRoute,
  getLocalizedSystemTopicRoute,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const BASE_REGISTRY_URL = `${TONE_BRAND_HOUSE.siteUrl}/r/tone/base.json`;

function dispatchOpenThemeStudio() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("tonenote:open-theme-studio"));
  }
}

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
  { id: "SYS-24", zh: "Radix Sand 中性色阶", en: "Radix Sand neutral scale" },
  { id: "SYS-23", zh: "Geist + CJK 无衬线", en: "Geist + CJK sans" },
  { id: "SYS-22", zh: "OKLCH 单色点睛", en: "OKLCH single accent" },
] as const;

const GROUP_KEY_TOPICS: Record<SystemGroupId, readonly string[]> = {
  brand: ["principles", "identity", "redlines"],
  foundations: ["tokens", "color", "materials"],
  inputs: ["states", "keyboards", "motion"],
  patterns: ["charting", "loading", "generative-ai"],
  resilience: ["accessibility", "rtl-i18n", "platforms"],
};

export function OverviewPage() {
  const { locale, themeConfig, derivedTheme, openDeliveryFor } = useGallery();
  const isZh = locale === "zh";

  const [demoRange, setDemoRange] = React.useState<"day" | "week" | "month">("week");
  const [selectedRow, setSelectedRow] = React.useState(0);
  const [demoSwitch, setDemoSwitch] = React.useState(true);
  const [demoCheck, setDemoCheck] = React.useState(true);
  const [demoSlider, setDemoSlider] = React.useState(72);

  React.useEffect(() => {
    document.title = isZh ? "Tone UI — 简约不简单，克制不放肆" : "Tone UI — Simple, Not Simplistic";
  }, [isZh]);

  const themeRegistryUrl = React.useMemo(() => {
    const params = new URLSearchParams();
    if (themeConfig.accent !== TONE_BRAND_HOUSE.defaultAccent) {
      params.set("accent", themeConfig.accent);
    }
    if (themeConfig.canvas !== "sand") {
      params.set("canvas", themeConfig.canvas);
    }
    const qs = params.toString();
    return qs
      ? `${TONE_BRAND_HOUSE.siteUrl}/r/tone/theme.json?${qs}`
      : `${TONE_BRAND_HOUSE.siteUrl}/r/tone/theme.json`;
  }, [themeConfig.accent, themeConfig.canvas]);

  return (
    <main className="tone-vt-main">
      {/* ── Section 1: CTA Strip + Live 90/9/1 Architectural Workbench ── */}
      <section className="relative overflow-hidden border-b border-[var(--site-rail)]">
        <div
          className={`${column} bg-[var(--site-bg)] px-6 pt-12 pb-16 sm:px-10 sm:pt-16 sm:pb-20`}
        >
          <h1 className="sr-only">{TONE_BRAND_HOUSE.systemName}</h1>
          <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-3">
            <ToneButton
              variant="primary"
              size="lg"
              render={<Link to={getLocalizedComponentsRoute(locale)} />}
            >
              <span>{isZh ? "浏览组件" : "Components"}</span>
              <ArrowRight className="size-4" />
            </ToneButton>

            <ToneButton
              variant="secondary"
              size="lg"
              render={<Link to={getLocalizedSystemRoute(locale)} />}
            >
              <span>{isZh ? "探索系统" : "Design System"}</span>
            </ToneButton>

            <ToneButton variant="outline" size="lg" onClick={() => openDeliveryFor("tone")}>
              <Bot className="size-4" />
              <span>{isZh ? "给 AI 用" : "For AI"}</span>
            </ToneButton>
          </div>

          {/* 90/9/1 Interactive Specimen Workbench */}
          <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--site-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-soft)]">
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

              {/* Right 5 cols: Subtle Architectural Construction Lines + Pure CSS Overlay Glass */}
              <div className="relative flex min-h-[260px] flex-col items-center justify-center overflow-hidden bg-[var(--tone-bg-subtle)] p-6 sm:p-7 lg:col-span-5">
                {/* Delicate architectural drafting lines (Apple Design inspired, warm-neutral 90/9/1) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 360 320"
                  fill="none"
                  className="pointer-events-none absolute inset-0 h-full w-full text-[var(--tone-border)]"
                >
                  <line
                    x1="180"
                    y1="0"
                    x2="180"
                    y2="320"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.55"
                  />
                  <line
                    x1="0"
                    y1="160"
                    x2="360"
                    y2="160"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.55"
                  />
                  <circle
                    cx="180"
                    cy="160"
                    r="118"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.65"
                  />
                  <circle
                    cx="180"
                    cy="160"
                    r="146"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="3 4"
                    opacity="0.45"
                  />
                  <rect
                    x="32"
                    y="32"
                    width="296"
                    height="256"
                    rx="22"
                    stroke="currentColor"
                    strokeWidth="1"
                    opacity="0.4"
                  />
                </svg>

                {/* Single restrained 1% accent optical warmth behind glass */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-14 -right-14 size-48 rounded-full blur-3xl"
                  style={{
                    backgroundColor: "var(--tone-accent)",
                    opacity: 0.16,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-16 -left-12 size-40 rounded-full blur-3xl"
                  style={{
                    backgroundColor: "var(--tone-accent)",
                    opacity: 0.1,
                  }}
                />

                <ToneGlass
                  tier="floating"
                  rounded="xl"
                  frost={demoSwitch ? 34 : 96}
                  className="relative z-10 flex w-full max-w-[300px] flex-col gap-5 p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-[14.5px] font-medium text-[var(--tone-ink)]">
                      <span className="size-2 rounded-full bg-[var(--tone-accent)]" />
                      <span>{isZh ? "浮层玻璃" : "Overlay Glass"}</span>
                    </span>
                    <span className="tone-tabular rounded-[var(--tone-radius-sm)] bg-[var(--tone-accent-soft)] px-2 py-0.5 font-mono text-[12px] font-medium text-[var(--tone-accent-ink)]">
                      AA {derivedTheme.wcag.lightInk.formatted}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--tone-bg)]/80 p-3">
                      <div className="text-[12.5px] text-[var(--tone-ink-muted)]">
                        {isZh ? "正文" : "Body"}
                      </div>
                      <div className="tone-tabular mt-0.5 text-[20px] font-semibold tracking-[-0.02em] text-[var(--tone-ink)]">
                        15px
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
                      data-theme-studio-trigger=""
                      onClick={dispatchOpenThemeStudio}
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

      {/* ── Section 2: Design System 5-Group Overview Strip ── */}
      <FrameSection inner="px-6 py-16 sm:px-10 md:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="site-display text-[26px] leading-[1.15] text-[var(--site-fg)] sm:text-[32px]">
              {isZh ? "设计系统" : "Design System"}
            </h2>
            <Link
              to={getLocalizedSystemRoute(locale)}
              className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:text-[var(--tone-ink)]"
            >
              <span>
                {isZh ? `全部 ${SYSTEM_TOPICS.length} 项` : `All ${SYSTEM_TOPICS.length} specs`}
              </span>
              <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {SYSTEM_GROUPS.map((group) => {
              const count = getTopicsByGroup(group.id).length;
              const keySlugs = GROUP_KEY_TOPICS[group.id];
              return (
                <div
                  key={group.id}
                  className="flex min-w-0 flex-col justify-between gap-5 rounded-[var(--tone-radius-xl)] border border-[var(--site-border)] bg-[var(--tone-bg-surface)] p-4 transition-colors hover:border-[var(--tone-border-hover)]"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex size-8 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]">
                        <SystemTopicIcon name={group.iconName} className="size-4" />
                      </span>
                      <span className="tone-tabular font-mono text-[11px] text-[var(--tone-ink-faint)]">
                        {String(count).padStart(2, "0")}
                      </span>
                    </div>

                    <Link
                      to={getLocalizedSystemRoute(locale)}
                      hash={`group-${group.id}`}
                      className="tone-focus group/head inline-flex items-center gap-1 text-[14.5px] font-semibold tracking-[-0.014em] text-[var(--site-fg)] hover:text-[var(--tone-accent)]"
                    >
                      <span className="truncate">{isZh ? group.titleZh : group.titleEn}</span>
                      <ArrowUpRight className="size-3.5 shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-150 group-hover/head:translate-x-0.5 group-hover/head:-translate-y-0.5 group-hover/head:text-[var(--tone-accent)]" />
                    </Link>
                  </div>

                  <div className="flex flex-wrap gap-1.5 border-t border-[var(--tone-border-subtle)] pt-3">
                    {keySlugs.map((slug) => {
                      const topic = getSystemTopic(slug);
                      if (!topic) return null;
                      return (
                        <Link
                          key={slug}
                          to={getLocalizedSystemTopicRoute(locale)}
                          params={{ topic: slug }}
                          className="tone-focus inline-flex h-6 items-center rounded-[var(--tone-radius-sm)] border border-[var(--site-border)] bg-[var(--tone-bg-subtle)] px-2 text-[11.5px] text-[var(--tone-ink-secondary)] transition-colors hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
                        >
                          {isZh ? topic.titleZh : topic.titleEn}
                        </Link>
                      );
                    })}
                  </div>
                </div>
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
                {isZh
                  ? `全部 ${COMPONENT_CATALOG_INDEX.length} 个`
                  : `All ${COMPONENT_CATALOG_INDEX.length}`}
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
                  className="inline-flex h-9 items-center rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--tone-bg-surface)] px-4 text-[14px] font-medium text-[var(--site-fg)] transition-colors hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-subtle)]"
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
              <span>{isZh ? "Skills · llms.txt" : "Skills · llms.txt"}</span>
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
