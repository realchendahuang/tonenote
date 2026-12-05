import {
  ToneAlert,
  ToneAvatar,
  ToneBadge,
  ToneButton,
  ToneCard,
  ToneCardContent,
  ToneCardHeader,
  ToneCardTitle,
  ToneInput,
  ToneKbd,
  ToneProgress,
  ToneSeparator,
  ToneSlider,
  ToneSwitch,
  ToneTabs,
} from "@registry/systems/brands/tone/primitives";
import { Link } from "@tanstack/react-router";
import { TONE_UI_VERSION } from "@tonenote/core";
import {
  ArrowRight,
  Blocks,
  Cpu,
  Layers,
  LayoutGrid,
  Search,
  Smartphone,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import { InstallCommand } from "@/components/docs/install-command";
import {
  getLocalizedComponentsRoute,
  getLocalizedFoundationsRoute,
  getLocalizedShowcasesRoute,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const TONE_UI_SHORT_VERSION = `v${TONE_UI_VERSION.split(".").slice(0, 2).join(".")}`;
const BASE_REGISTRY_URL = "https://tonenote.cherrybook.cc/r/tone/base.json";

export function OverviewPage() {
  const { locale, openDeliveryFor } = useGallery();
  const isZh = locale === "zh";

  const [demoTab, setDemoTab] = React.useState<"controls" | "feedback" | "tokens">("controls");
  const [demoQuery, setDemoQuery] = React.useState("");
  const [demoGlass, setDemoGlass] = React.useState(true);
  const [demoFrost, setDemoFrost] = React.useState(36);
  const [demoSaving, setDemoSaving] = React.useState(false);

  React.useEffect(() => {
    document.title = isZh
      ? "Tone UI — 基于 shadcn 标准的组件库与设计系统"
      : "Tone UI — shadcn-compatible Component Library & Design System";
  }, [isZh]);

  const handleDemoSave = React.useCallback(() => {
    setDemoSaving(true);
    window.setTimeout(() => setDemoSaving(false), 900);
  }, []);

  const pillars = [
    {
      to: getLocalizedComponentsRoute(locale),
      icon: Blocks,
      eyebrow: "01 · COMPONENTS",
      title: isZh ? "组件库" : "Components",
      desc: isZh
        ? "19+ 核心单组件按需安装，完整对齐 shadcn Registry 规范，提供实时预览、代码切换与 Props API。"
        : "19+ core components installable individually via the shadcn Registry with live previews, source code, and Props API.",
      meta: isZh ? "19+ 单组件 · Base UI + Motion" : "19+ primitives · Base UI + Motion",
    },
    {
      to: getLocalizedFoundationsRoute(locale),
      icon: Layers,
      eyebrow: "02 · FOUNDATIONS",
      title: isZh ? "设计系统" : "Foundations",
      desc: isZh
        ? "shadcn 语义色板、Inter + CJK 排版标尺、Liquid Glass 光学层级、弹簧物理与 Live Theme Studio。"
        : "shadcn semantic palette, Inter + CJK type scale, Liquid Glass optics, spring physics, and Live Theme Studio.",
      meta: isZh ? "Tokens · 光学表面 · 实时调色台" : "Tokens · Optics · Live Studio",
    },
    {
      to: getLocalizedShowcasesRoute(locale),
      icon: LayoutGrid,
      eyebrow: "03 · SHOWCASES",
      title: isZh ? "样板房" : "Showcases",
      desc: isZh
        ? "4 套真实产品级场景（Landing / Workspace / Content & Chat / Auth & Settings），支持多视口与源码检视。"
        : "4 production-grade scenes (Landing, Workspace, Content & Chat, Auth & Settings) with multi-viewport & source inspection.",
      meta: isZh ? "4 大场景 · 桌面 / 平板 / 移动" : "4 full scenes · Desktop / Tablet / Mobile",
    },
  ] as const;

  const nativeExports = [
    {
      label: "SwiftUI",
      file: "Tokens.swift",
      href: "/packs/tone/native/Tokens.swift",
    },
    {
      label: "Jetpack Compose",
      file: "Theme.kt",
      href: "/packs/tone/native/Theme.kt",
    },
    {
      label: "WeChat MiniProgram",
      file: "tokens.wxss",
      href: "/packs/tone/native/tokens.wxss",
    },
    {
      label: "shadcn Registry",
      file: "registry.json",
      href: "/r/tone/registry.json",
    },
    {
      label: "AI Skill Entry",
      file: "SKILL.md",
      href: "/packs/tone/SKILL.md",
    },
    {
      label: "Remote MCP",
      file: "/mcp",
      href: "/mcp",
    },
  ] as const;

  return (
    <div className="space-y-16 py-4 sm:space-y-20 sm:py-8">
      {/* Hero */}
      <section className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <ToneBadge tone="info" dot>
            Tone UI {TONE_UI_SHORT_VERSION}
          </ToneBadge>
          <ToneBadge tone="neutral">
            {isZh ? "shadcn Registry 标准兼容" : "shadcn Registry Compatible"}
          </ToneBadge>
        </div>

        <h1 className="tone-display-heading max-w-3xl text-3xl leading-[1.12] font-bold tracking-[-0.03em] text-[var(--tone-ink)] sm:text-5xl">
          {isZh
            ? "克制、高对比、可按需安装的 Liquid Glass 组件库与设计系统。"
            : "A restrained, high-contrast Liquid Glass component library & design system."}
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-[var(--tone-ink-muted)] sm:text-lg">
          {isZh
            ? "基于 shadcn 标准构建：从语义 Token 底座到 19+ 单组件源码，再到 4 套真实产品样板房与多端原生导出，零锁定，直接落入你的代码库。"
            : "Built on the shadcn standard: semantic token foundations, 19+ copy-owned components, 4 production showcases, and native exports — zero lock-in, directly in your codebase."}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            to={getLocalizedComponentsRoute(locale)}
            className="tone-pressable tone-focus inline-flex h-10 items-center gap-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-5 text-sm font-medium text-[var(--tone-ink-on-primary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-primary-hover)]"
          >
            <span>{isZh ? "浏览组件库" : "Browse Components"}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to={getLocalizedShowcasesRoute(locale)}
            className="tone-surface tone-pressable tone-focus inline-flex h-10 items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] px-5 text-sm font-medium text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
          >
            <span>{isZh ? "体验样板房" : "Explore Showcases"}</span>
          </Link>
          <button
            type="button"
            onClick={() => openDeliveryFor("tone")}
            className="tone-focus inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-3.5 text-sm font-medium text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            <Sparkles className="h-4 w-4" />
            <span>{isZh ? "交付给 AI Agent" : "Use with AI Agent"}</span>
          </button>
        </div>

        <div className="max-w-2xl pt-2">
          <InstallCommand registryUrl={BASE_REGISTRY_URL} locale={locale} defaultPm="npm" />
        </div>
      </section>

      {/* Three Core Pillars */}
      <section className="space-y-4">
        <div className="grid gap-4 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Link
                key={pillar.eyebrow}
                to={pillar.to}
                className="tone-card tone-hover-card tone-focus group flex flex-col justify-between gap-6 p-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="text-[11px] font-medium tracking-[0.06em] text-[var(--tone-ink-faint)]"
                    >
                      {pillar.eyebrow}
                    </span>
                    <Icon className="h-4 w-4 text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]" />
                  </div>
                  <h2 className="text-lg font-semibold tracking-[-0.02em] text-[var(--tone-ink)]">
                    {pillar.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[var(--tone-ink-muted)]">
                    {pillar.desc}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-3.5">
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="text-[11px] text-[var(--tone-ink-faint)]"
                  >
                    {pillar.meta}
                  </span>
                  <ArrowRight className="h-4 w-4 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)]" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Live Interactive Component Micro-Stage */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <span
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="text-[11px] font-medium tracking-[0.08em] text-[var(--tone-ink-faint)] uppercase"
            >
              {isZh ? "LIVE INTERACTIVE PREVIEW" : "LIVE INTERACTIVE PREVIEW"}
            </span>
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-[var(--tone-ink)] sm:text-2xl">
              {isZh ? "由 Tone UI 自身驱动的实时组件展台" : "Live stage powered by Tone UI itself"}
            </h2>
          </div>
          <Link
            to={getLocalizedComponentsRoute(locale)}
            className="tone-focus inline-flex items-center gap-1.5 text-sm font-medium text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
          >
            <span>{isZh ? "查看全部 19+ 组件" : "View all 19+ components"}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Interactive Controls Card */}
          <ToneCard className="lg:col-span-7">
            <ToneCardHeader className="flex-wrap items-center">
              <div className="space-y-0.5">
                <ToneCardTitle>{isZh ? "工作区设置面板" : "Workspace Controls"}</ToneCardTitle>
                <p className="text-xs text-[var(--tone-ink-muted)]">
                  {isZh
                    ? "直接点击、输入与拖动，感受弹簧微交互与高对比语义层次。"
                    : "Click, type, and slide to feel the spring micro-interactions and contrast hierarchy."}
                </p>
              </div>
              <ToneTabs
                value={demoTab}
                onChange={setDemoTab}
                items={[
                  { value: "controls", label: isZh ? "控件" : "Controls" },
                  { value: "feedback", label: isZh ? "反馈" : "Feedback" },
                  { value: "tokens", label: "Tokens" },
                ]}
              />
            </ToneCardHeader>
            <ToneCardContent className="space-y-4">
              {demoTab === "controls" ? (
                <>
                  <div className="flex flex-wrap items-center gap-2">
                    <ToneButton
                      variant="primary"
                      size="sm"
                      loading={demoSaving}
                      onClick={handleDemoSave}
                    >
                      {isZh ? "发布变更" : "Deploy"}
                    </ToneButton>
                    <ToneButton variant="secondary" size="sm">
                      {isZh ? "次要操作" : "Secondary"}
                    </ToneButton>
                    <ToneButton variant="ghost" size="sm">
                      {isZh ? "幽灵按钮" : "Ghost"}
                    </ToneButton>
                    <ToneButton variant="danger" size="sm">
                      {isZh ? "危险操作" : "Delete"}
                    </ToneButton>
                  </div>

                  <ToneInput
                    value={demoQuery}
                    onChange={(e) => setDemoQuery(e.target.value)}
                    leadingIcon={<Search className="h-3.5 w-3.5" />}
                    trailing={<ToneKbd>⌘K</ToneKbd>}
                    clearable
                    onClear={() => setDemoQuery("")}
                    placeholder={
                      isZh
                        ? "搜索组件、Token 或快捷键..."
                        : "Search components, tokens, or actions..."
                    }
                  />

                  <ToneSeparator />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <ToneSwitch
                      checked={demoGlass}
                      onCheckedChange={setDemoGlass}
                      label={isZh ? "启用 Liquid Glass 悬浮层" : "Enable Liquid Glass chrome"}
                    />
                    <ToneSlider
                      value={demoFrost}
                      onValueChange={setDemoFrost}
                      min={0}
                      max={100}
                      label={isZh ? "光学雾度" : "Optical Frost"}
                      showValue
                      formatValue={(v) => `${v}%`}
                    />
                  </div>
                </>
              ) : null}

              {demoTab === "feedback" ? (
                <div className="space-y-3.5">
                  <ToneAlert
                    tone="info"
                    title={isZh ? "单组件按需安装已就绪" : "Per-component registry ready"}
                  >
                    {isZh
                      ? "每个组件都可独立通过 shadcn CLI 拉取，零冗余依赖。"
                      : "Every component installs independently via shadcn CLI with minimal dependencies."}
                  </ToneAlert>
                  <ToneProgress
                    value={demoFrost}
                    tone="primary"
                    label={isZh ? "Token 覆盖率" : "Token coverage"}
                    showValue
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <ToneBadge tone="neutral">Neutral</ToneBadge>
                    <ToneBadge tone="info" dot>
                      Info
                    </ToneBadge>
                    <ToneBadge tone="success" dot>
                      AA Pass
                    </ToneBadge>
                    <ToneBadge tone="warning" dot>
                      Beta
                    </ToneBadge>
                    <ToneBadge tone="danger" dot>
                      Breaking
                    </ToneBadge>
                  </div>
                </div>
              ) : null}

              {demoTab === "tokens" ? (
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {[
                    { k: "--background", v: "#ffffff / #09090b" },
                    { k: "--foreground", v: "#09090b / #fafafa" },
                    { k: "--tone-accent", v: "#0b7fff / #4099ff" },
                    { k: "--radius", v: "0.5rem (8px)" },
                  ].map((row) => (
                    <div
                      key={row.k}
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-2 text-xs"
                    >
                      <span className="text-[var(--tone-ink)]">{row.k}</span>
                      <span className="text-[var(--tone-ink-muted)]">{row.v}</span>
                    </div>
                  ))}
                </div>
              ) : null}
            </ToneCardContent>
          </ToneCard>

          {/* Compact Team & Status Card */}
          <ToneCard className="flex flex-col justify-between lg:col-span-5">
            <ToneCardHeader>
              <div className="flex items-center gap-3">
                <ToneAvatar name="Tone UI" size="md" status="online" />
                <div>
                  <ToneCardTitle>{isZh ? "单源全端架构" : "Single-Source Stack"}</ToneCardTitle>
                  <p className="text-xs text-[var(--tone-ink-muted)]">
                    Web · iOS · Android · MiniProgram
                  </p>
                </div>
              </div>
              <ToneBadge tone="success" dot>
                {TONE_UI_SHORT_VERSION}
              </ToneBadge>
            </ToneCardHeader>
            <ToneCardContent className="space-y-3">
              <div className="space-y-2 text-sm text-[var(--tone-ink-secondary)]">
                <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-2">
                  <span>{isZh ? "无障碍底座" : "Accessibility"}</span>
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="text-xs text-[var(--tone-ink-muted)]"
                  >
                    @base-ui/react
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-2">
                  <span>{isZh ? "样式规范" : "Styling"}</span>
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="text-xs text-[var(--tone-ink-muted)]"
                  >
                    Tailwind v4 + shadcn
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-2">
                  <span>{isZh ? "动效物理" : "Motion"}</span>
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="text-xs text-[var(--tone-ink-muted)]"
                  >
                    motion/react · linear()
                  </span>
                </div>
              </div>
            </ToneCardContent>
          </ToneCard>
        </div>
      </section>

      {/* Cross-Platform Native & MCP Quick Entry */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Smartphone className="h-4 w-4 text-[var(--tone-ink-muted)]" />
            <h2 className="text-base font-semibold text-[var(--tone-ink)]">
              {isZh ? "跨端原生导出与 AI / MCP 端点" : "Cross-Platform Native & AI / MCP Endpoints"}
            </h2>
          </div>
          <span
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className="inline-flex items-center gap-1.5 text-xs text-[var(--tone-ink-faint)]"
          >
            <Cpu className="h-3.5 w-3.5" />
            <span>JSON-RPC 2.0 · W3C DTCG</span>
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {nativeExports.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="tone-card tone-hover-card tone-focus group flex items-center justify-between px-4 py-3.5"
            >
              <div className="space-y-0.5">
                <span className="block text-sm font-medium text-[var(--tone-ink)]">
                  {item.label}
                </span>
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="block text-xs text-[var(--tone-ink-faint)]"
                >
                  {item.file}
                </span>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)]" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
