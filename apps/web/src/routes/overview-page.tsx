import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { Link } from "@tanstack/react-router";
import {
  TONE_ACCENT_PRESETS,
  TONE_BRAND_HOUSE,
  TONE_CANVAS_PRESETS,
  type Locale,
} from "@tonenote/core";
import { ArrowUpRight } from "lucide-react";
import * as React from "react";
import {
  formatShadcnAddCommand,
  SiteCopyButton,
  SiteInstallCommand,
  usePackageManagerPreference,
} from "@/components/site/code";
import { FrameRivets, FrameSection, column } from "@/components/site/frame";
import type { HomeCanvasDensity, HomeCanvasSceneId } from "@/components/site/home-product-canvas";
import { getLocalizedAiRoute, getLocalizedComponentDetailRoute } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const HomeProductCanvas = React.lazy(() =>
  import("@/components/site/home-product-canvas").then((m) => ({
    default: m.HomeProductCanvas,
  }))
);

const SITE_ORIGIN = TONE_BRAND_HOUSE.siteUrl;
const BASE_REGISTRY_URL = `${SITE_ORIGIN}/r/tone/base.json`;

interface HomeSceneMeta {
  readonly id: HomeCanvasSceneId;
  readonly slug: string;
  readonly labelEn: string;
  readonly labelZh: string;
}

const HOME_SCENES: readonly HomeSceneMeta[] = [
  {
    id: "agent-studio",
    slug: "agent-studio-block",
    labelEn: "Agent Studio",
    labelZh: "AI 工作室",
  },
  {
    id: "issues",
    slug: "issue-workspace-block",
    labelEn: "Issues",
    labelZh: "研发工单",
  },
  {
    id: "analytics",
    slug: "analytics-dashboard-block",
    labelEn: "Analytics",
    labelZh: "实时遥测",
  },
  {
    id: "docs",
    slug: "knowledge-docs-block",
    labelEn: "Docs",
    labelZh: "知识库",
  },
] as const;

const DENSITY_CONTROL_HEIGHT: Record<HomeCanvasDensity, string> = {
  compact: "30px",
  default: "36px",
  spacious: "44px",
};

type HeroInstallTab = "skill" | "cli";
type AiSkillMethod = "curl" | "skills" | "cli";

const AI_ENDPOINTS = [
  { label: "Agent Skill", path: "/packs/tone/SKILL.md" },
  { label: "LLM Index", path: "/r/tone/llms.txt" },
  { label: "Design Spec", path: "/packs/tone/DESIGN.md" },
] as const;

function ProductCanvasSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading workspace preview"
      className="flex h-[640px] w-full flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]"
    >
      <div className="flex h-12 items-center justify-between border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4">
        <div className="flex items-center gap-2.5">
          <span className="h-3.5 w-28 animate-pulse rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-stage)]" />
          <span className="h-5 w-32 animate-pulse rounded-full bg-[var(--tone-bg-stage)]" />
        </div>
        <div className="hidden items-center gap-2 sm:flex">
          <span className="h-6 w-24 animate-pulse rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-stage)]" />
          <span className="h-6 w-28 animate-pulse rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-stage)]" />
        </div>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-1 divide-y divide-[var(--tone-border)] lg:grid-cols-2 lg:divide-x lg:divide-y-0">
        <div className="flex flex-col justify-between p-5">
          <div className="space-y-3">
            <div className="h-4 w-3/4 animate-pulse rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)]" />
            <div className="h-24 w-full animate-pulse rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)]" />
            <div className="h-20 w-5/6 animate-pulse rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)]" />
          </div>
          <div className="h-12 w-full animate-pulse rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)]" />
        </div>
        <div className="hidden flex-col gap-3 p-5 lg:flex">
          <div className="h-8 w-44 animate-pulse rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)]" />
          <div className="min-h-0 flex-1 animate-pulse rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)]" />
        </div>
      </div>
    </div>
  );
}

function AiSkillCommandCard({ locale }: { locale: Locale }) {
  const [method, setMethod] = React.useState<AiSkillMethod>("curl");

  const commands: Record<AiSkillMethod, string> = {
    curl: `curl -fsSL ${SITE_ORIGIN}/skill/install.sh | sh`,
    skills: `npx skills add ${SITE_ORIGIN}`,
    cli: "npx @tonenote/cli skill install --global",
  };
  const activeCmd = commands[method];

  const tabs: readonly { id: AiSkillMethod; label: string }[] = [
    { id: "curl", label: "curl" },
    { id: "skills", label: "skills" },
    { id: "cli", label: "cli" },
  ];

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-[var(--site-border)] bg-[var(--site-code)]">
      <div className="flex h-10 items-center gap-1 border-b border-[var(--site-border)] pr-1.5 pl-2">
        <div
          role="tablist"
          aria-label={locale === "zh" ? "AI Skill 安装方式" : "AI skill install method"}
          className="inline-flex items-center gap-0.5"
        >
          {tabs.map((tab) => {
            const active = tab.id === method;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMethod(tab.id)}
                className={`h-7 press cursor-pointer rounded-md px-2 font-mono text-[length:var(--text-caption)] ${
                  active
                    ? "bg-[var(--site-muted)] text-[var(--site-fg)]"
                    : "text-[var(--site-muted-fg)] hover:text-[var(--site-fg)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <SiteCopyButton text={activeCmd} locale={locale} className="ml-auto" />
      </div>
      <div className="flex min-w-0 items-baseline gap-3 px-4 py-3">
        <span
          aria-hidden="true"
          className="font-mono text-[length:var(--text-ui)] text-[var(--site-muted-fg)] select-none"
        >
          $
        </span>
        <code className="min-w-0 flex-1 font-mono text-[length:var(--text-ui)] [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--site-fg)]">
          {activeCmd}
        </code>
      </div>
    </div>
  );
}

export function OverviewPage() {
  const { locale, mode, themeConfig, derivedTheme, updateThemeConfig, previewThemeConfig } =
    useGallery();
  const isZh = locale === "zh";
  const isDark = mode === "dark";

  const [heroTab, setHeroTab] = React.useState<HeroInstallTab>("skill");
  const [scene, setScene] = React.useState<HomeCanvasSceneId>("agent-studio");
  const [density, setDensity] = React.useState<HomeCanvasDensity>("default");
  const [pm] = usePackageManagerPreference("pnpm");
  const previewTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    document.title = isZh ? "Tone UI — 简约不简单，克制不放肆" : "Tone UI — Simple, Not Simplistic";
  }, [isZh]);

  React.useEffect(() => {
    return () => {
      if (previewTimerRef.current !== null) {
        window.clearTimeout(previewTimerRef.current);
      }
      previewThemeConfig(null);
    };
  }, [previewThemeConfig]);

  const scheduleAccentPreview = React.useCallback(
    (accentId: string) => {
      if (previewTimerRef.current !== null) {
        window.clearTimeout(previewTimerRef.current);
      }
      previewTimerRef.current = window.setTimeout(() => {
        previewThemeConfig({ accent: accentId });
        previewTimerRef.current = null;
      }, 40);
    },
    [previewThemeConfig]
  );

  const clearAccentPreview = React.useCallback(() => {
    if (previewTimerRef.current !== null) {
      window.clearTimeout(previewTimerRef.current);
      previewTimerRef.current = null;
    }
    previewThemeConfig(null);
  }, [previewThemeConfig]);

  const themeRegistryUrl = React.useMemo(() => {
    const params = new URLSearchParams();
    if (themeConfig.accent !== TONE_BRAND_HOUSE.defaultAccent) {
      params.set("accent", themeConfig.accent);
    }
    if (themeConfig.canvas !== "sand") {
      params.set("canvas", themeConfig.canvas);
    }
    const qs = params.toString();
    return qs ? `${SITE_ORIGIN}/r/tone/theme.json?${qs}` : `${SITE_ORIGIN}/r/tone/theme.json`;
  }, [themeConfig.accent, themeConfig.canvas]);

  const heroCommand =
    heroTab === "skill"
      ? `curl -fsSL ${SITE_ORIGIN}/skill/install.sh | sh`
      : formatShadcnAddCommand(BASE_REGISTRY_URL, pm);

  const activeSceneMeta = HOME_SCENES.find((s) => s.id === scene) ?? HOME_SCENES[0];
  const activeCanvasPreset =
    TONE_CANVAS_PRESETS.find((c) => c.id === themeConfig.canvas) ?? TONE_CANVAS_PRESETS[0];
  const activeAccentPreset = TONE_ACCENT_PRESETS.find((p) => p.id === derivedTheme.presetId);
  const activeContrast = isDark ? derivedTheme.wcag.darkInk : derivedTheme.wcag.lightInk;
  const activeContrastLevel = activeContrast.passesAAA ? "AAA" : "AA";

  return (
    <main className="tone-vt-main">
      {/* ── Section 1: Compact Hero + Live Interactive Product Canvas ── */}
      <section className="relative w-full">
        <div className={`${column} bg-[var(--site-bg)]`}>
          {/* Hero Row: Identity + Direct Copyable Action (Zero Duplicate Nav Buttons) */}
          <div className="flex flex-col gap-5 px-6 pt-9 pb-7 sm:px-10 sm:pt-11 sm:pb-8 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <h1 className="site-display shrink-0 text-[28px] leading-[1.12] tracking-[-0.028em] text-[var(--site-fg)] sm:text-[32px] lg:text-[34px]">
              {isZh ? "面向应用与 AI 的克制设计系统" : "Restrained UI for apps and agents."}
            </h1>

            <div className="flex w-full min-w-0 items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--site-code)] p-1 pl-1.5 lg:w-auto lg:max-w-[650px]">
              <div
                role="tablist"
                aria-label={isZh ? "快捷安装命令" : "Quick install command"}
                className="inline-flex shrink-0 items-center gap-0.5 rounded-[var(--tone-radius-sm)] bg-[var(--site-muted)] p-0.5"
              >
                {(
                  [
                    { id: "skill", label: "Skill" },
                    { id: "cli", label: "CLI" },
                  ] as const
                ).map((tab) => {
                  const active = heroTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setHeroTab(tab.id)}
                      className={`tone-focus h-6 cursor-pointer rounded-[4px] px-2 font-mono text-[11.5px] font-medium transition-colors duration-[var(--tone-dur-micro)] ${
                        active
                          ? "bg-[var(--site-surface)] text-[var(--site-fg)] shadow-[var(--tone-shadow-xs)]"
                          : "text-[var(--site-muted-fg)] hover:text-[var(--site-fg)]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <code className="tone-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-[12px] whitespace-nowrap text-[var(--site-fg)]">
                {heroCommand}
              </code>

              <SiteCopyButton text={heroCommand} locale={locale} className="shrink-0" />
            </div>
          </div>

          {/* Live Product Canvas Stage */}
          <div className="relative border-t border-[var(--site-rail)] bg-[var(--tone-bg-subtle)]/65 px-6 pt-5 pb-7 sm:px-10 sm:pt-6 sm:pb-9">
            <FrameRivets at={["tl", "tr"]} />

            {/* Borderless Canvas Controls: Scene Switcher + Live 6 Accent Dots + 3-Tier Density */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <ToneSegmentedControl<HomeCanvasSceneId>
                ariaLabel={isZh ? "产品场景" : "Product workspace"}
                size="sm"
                value={scene}
                onChange={setScene}
                options={HOME_SCENES.map((item) => ({
                  value: item.id,
                  label: isZh ? item.labelZh : item.labelEn,
                }))}
              />

              <div className="flex flex-wrap items-center gap-3">
                {/* 6 Authoritative Accent Swatches */}
                <div
                  role="group"
                  aria-label={isZh ? "品牌强调色" : "Brand accent presets"}
                  className="inline-flex items-center gap-1"
                  onPointerLeave={clearAccentPreview}
                >
                  {TONE_ACCENT_PRESETS.map((preset) => {
                    const active = derivedTheme.presetId === preset.id;
                    const swatchColor =
                      isDark && preset.calibrated?.dark.accent
                        ? preset.calibrated.dark.accent
                        : preset.hex;
                    const presetLabel = isZh ? preset.labelZh : preset.labelEn;

                    return (
                      <button
                        key={preset.id}
                        type="button"
                        aria-label={presetLabel}
                        aria-pressed={active}
                        title={presetLabel}
                        onPointerEnter={() => scheduleAccentPreview(preset.id)}
                        onFocus={() => previewThemeConfig({ accent: preset.id })}
                        onBlur={clearAccentPreview}
                        onClick={() => {
                          clearAccentPreview();
                          updateThemeConfig({ accent: preset.id });
                        }}
                        className="tone-focus inline-flex size-6 cursor-pointer items-center justify-center rounded-full transition-transform duration-[var(--tone-dur-micro)] hover:scale-110 active:scale-95"
                      >
                        <span
                          className={`size-3.5 rounded-full transition-shadow duration-[var(--tone-dur-micro)] ${
                            active
                              ? "ring-[1.5px] ring-[var(--tone-ink)] ring-offset-2 ring-offset-[var(--tone-bg-subtle)]"
                              : "ring-1 ring-black/10 dark:ring-white/15"
                          }`}
                          style={{ backgroundColor: swatchColor }}
                        />
                      </button>
                    );
                  })}
                </div>

                <span
                  aria-hidden="true"
                  className="hidden h-4 w-px bg-[var(--site-border)] sm:block"
                />

                {/* 3-Tier Information Density */}
                <ToneSegmentedControl<HomeCanvasDensity>
                  ariaLabel={isZh ? "信息密度" : "Information density"}
                  size="sm"
                  value={density}
                  onChange={setDensity}
                  options={[
                    { value: "compact", label: isZh ? "紧凑" : "Compact" },
                    { value: "default", label: isZh ? "标准" : "Default" },
                    { value: "spacious", label: isZh ? "舒展" : "Spacious" },
                  ]}
                />
              </div>
            </div>

            {/* Active Production Workspace (Zero Nested Outer Frame) */}
            <div className="mt-4 min-w-0">
              <React.Suspense fallback={<ProductCanvasSkeleton />}>
                <HomeProductCanvas scene={scene} density={density} locale={locale} />
              </React.Suspense>
            </div>

            {/* Quiet Live Token Telemetry + Direct Source Inspection */}
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 px-0.5">
              <div className="tone-tabular flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[12px] text-[var(--tone-ink-faint)]">
                <span>{isZh ? activeCanvasPreset.labelZh : activeCanvasPreset.labelEn}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5 text-[var(--tone-ink-muted)]">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full"
                    style={{ backgroundColor: "var(--tone-accent)" }}
                  />
                  <span>
                    {activeAccentPreset
                      ? isZh
                        ? activeAccentPreset.labelZh
                        : activeAccentPreset.labelEn
                      : "OKLCH"}
                  </span>
                  <span>{derivedTheme.accentHex.toUpperCase()}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {activeContrastLevel} {activeContrast.formatted}
                </span>
                <span aria-hidden="true">·</span>
                <span>{DENSITY_CONTROL_HEIGHT[density]}</span>
              </div>

              <Link
                to={getLocalizedComponentDetailRoute(locale)}
                params={{ name: activeSceneMeta.slug }}
                className="tone-focus group inline-flex items-center gap-1 text-[13px] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
              >
                <span>
                  {isZh ? `查看 ${activeSceneMeta.labelZh}` : `Inspect ${activeSceneMeta.labelEn}`}
                </span>
                <ArrowUpRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section 2: Dual-Track Start (Code Registry + AI Agents) ── */}
      <FrameSection id="start" className="scroll-mt-14" inner="px-6 py-14 sm:px-10 md:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="site-display text-[24px] leading-[1.15] tracking-[-0.022em] text-[var(--site-fg)] sm:text-[28px]">
            {isZh ? "开始接入" : "Start"}
          </h2>
          <Link
            to={getLocalizedAiRoute(locale)}
            className="tone-focus group inline-flex items-center gap-1 text-[13.5px] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
          >
            <span>{isZh ? "MCP 与合规审计" : "MCP & compliance audit"}</span>
            <ArrowUpRight className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <div className="mt-7 grid gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Left Track: Code via shadcn v3 Registry */}
          <div className="flex min-w-0 flex-col gap-5">
            <div className="space-y-2">
              <span className="block text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "基础令牌" : "Base tokens"}
              </span>
              <SiteInstallCommand registryUrl={BASE_REGISTRY_URL} locale={locale} />
            </div>

            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full"
                  style={{ backgroundColor: "var(--tone-accent)" }}
                />
                <span>{isZh ? "当前主题" : "Active theme"}</span>
              </span>
              <SiteInstallCommand registryUrl={themeRegistryUrl} locale={locale} />
            </div>
          </div>

          {/* Right Track: AI Agents via Live-Sync Skill + Machine Endpoints */}
          <div className="flex min-w-0 flex-col gap-5">
            <div className="space-y-2">
              <span className="block text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "AI Agent Skill" : "Agent Skill"}
              </span>
              <AiSkillCommandCard locale={locale} />
            </div>

            <div className="space-y-2">
              <span className="block text-[13px] font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "规范与索引" : "Spec & index"}
              </span>
              <div className="divide-y divide-[var(--site-border)] overflow-hidden rounded-xl border border-[var(--site-border)] bg-[var(--tone-bg-surface)]">
                {AI_ENDPOINTS.map((ep) => (
                  <a
                    key={ep.path}
                    href={ep.path}
                    target="_blank"
                    rel="noreferrer"
                    className="tone-focus group flex items-center justify-between gap-3 px-4 py-2.5 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
                  >
                    <span className="text-[13.5px] font-medium text-[var(--tone-ink)]">
                      {ep.label}
                    </span>
                    <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-[12px] text-[var(--tone-ink-muted)]">
                      <span className="truncate">{ep.path}</span>
                      <ArrowUpRight className="size-3.5 shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--tone-ink)]" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </FrameSection>
    </main>
  );
}
