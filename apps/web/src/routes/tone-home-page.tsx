import { ToneSparkline } from "@registry/systems/brands/tone/extensions";
import {
  ToneAvatar,
  ToneAvatarGroup,
  ToneBadge,
  ToneButton,
  ToneGlassPill,
  ToneIconSparkles,
  ToneMark,
  ToneMotionRoot,
  TonePortalProvider,
  ToneSegmentedControl,
  ToneSwitch,
  ToneToaster,
  useToneToast,
} from "@registry/systems/brands/tone/primitives";
import { Link } from "@tanstack/react-router";
import { appendCjkRulesToCss, scopeSystemCss } from "@tonenote/core";
import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import { ArrowRight, Check, Copy, Moon, Sparkles, Sun, Terminal } from "lucide-react";
import * as React from "react";
import { injectBrandFonts } from "@/components/brand-preview-frame";
import { useGallery } from "@/state/gallery-store";
import rawToneTokensCss from "@registry/systems/brands/tone/tokens.css?raw";

const CANONICAL_ORIGIN = "https://tonenote.cherrybook.cc";

const TONE_FONT_IMPORT_URLS = [
  "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Noto+Sans+SC:wght@400;500;600;700&display=swap",
] as const;

type ModularPackageId =
  | "all"
  | "glass"
  | "avatar"
  | "empty-state"
  | "icons"
  | "charts"
  | "mobile"
  | "ai";

const MODULAR_PACKAGES: ReadonlyArray<{
  id: ModularPackageId;
  labelZh: string;
  labelEn: string;
  hint: string;
}> = [
  { id: "all", labelZh: "全套安装", labelEn: "Complete Suite", hint: "75+ exports" },
  { id: "glass", labelZh: "液态玻璃", labelEn: "Liquid Glass", hint: "glass.tsx" },
  { id: "avatar", labelZh: "光晕头像", labelEn: "Orb Avatar", hint: "avatar.tsx" },
  { id: "empty-state", labelZh: "空状态插画", labelEn: "Empty State", hint: "empty-state.tsx" },
  { id: "icons", labelZh: "动态图标", labelEn: "24 Icons", hint: "icons.tsx" },
  { id: "charts", labelZh: "纯中性图表", labelEn: "Charts", hint: "charts.tsx" },
  { id: "mobile", labelZh: "移动端壳层", labelEn: "Mobile Shells", hint: "mobile.tsx" },
  { id: "ai", labelZh: "AI 工作台", labelEn: "AI Workbench", hint: "ai.tsx" },
];

const FEATURED_SCENES: ReadonlyArray<{
  id: "workspace" | "content-or-chat" | "auth-and-settings" | "landing";
  titleZh: string;
  titleEn: string;
  tagZh: string;
  tagEn: string;
}> = [
  {
    id: "workspace",
    titleZh: "后台与表格",
    titleEn: "Workspace & Table",
    tagZh: "桌面侧栏 · 手机自动卡片",
    tagEn: "Sidebar · Mobile Fallback",
  },
  {
    id: "content-or-chat",
    titleZh: "AI 工作台",
    titleEn: "AI Workbench",
    tagZh: "推理 · Diff · 子代理树",
    tagEn: "Reasoning · Diff · Agents",
  },
  {
    id: "auth-and-settings",
    titleZh: "登录与设置",
    titleEn: "Auth & Settings",
    tagZh: "5 项旋钮 · 触控确认框",
    tagEn: "Theme Knobs · ActionSheet",
  },
  {
    id: "landing",
    titleZh: "官网概览",
    titleEn: "Product Landing",
    tagZh: "滚动浮起玻璃 · T/D/S",
    tagEn: "Scroll Glass · Shortcuts",
  },
];

function LiveExhibitInner({
  locale,
  mode,
  onToggleMode,
}: {
  locale: "zh" | "en";
  mode: "light" | "dark";
  onToggleMode: () => void;
}) {
  const isZh = locale === "zh";
  const { toast } = useToneToast();
  const [segment, setSegment] = React.useState<"overview" | "nodes" | "audit">("overview");
  const [edgeProtect, setEdgeProtect] = React.useState(true);

  const latencySeries =
    segment === "overview"
      ? [38, 34, 41, 31, 29, 34, 28]
      : segment === "nodes"
        ? [24, 27, 25, 22, 26, 23, 21]
        : [44, 39, 35, 33, 30, 29, 27];
  const latestMs = latencySeries[latencySeries.length - 1] ?? 28;

  return (
    <div
      style={{
        backgroundColor: "var(--tone-bg)",
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
      }}
      className="overflow-hidden rounded-[20px] border border-[var(--tone-border)] shadow-[0_18px_50px_-22px_rgba(9,9,11,0.14)] transition-colors"
    >
      {/* Top Exhibit Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tone-border)] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <ToneMark className="h-5 w-5" />
          <span className="text-[13px] font-semibold tracking-[-0.015em] text-[var(--tone-ink)]">
            Tone UI
          </span>
          <ToneBadge variant="plain" dot tone="seal">
            v10.0
          </ToneBadge>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleMode}
            aria-label={mode === "dark" ? "Light mode" : "Dark mode"}
            className="inline-flex h-7.5 w-7.5 cursor-pointer items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] transition-colors hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
          >
            {mode === "dark" ? <Sun size={13} /> : <Moon size={13} />}
          </button>

          <Link
            to="/$lang/components"
            params={{ lang: locale }}
            className="inline-flex h-7.5 items-center gap-1 rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 text-[12px] font-medium text-[var(--tone-ink)] transition-colors hover:bg-[var(--tone-bg-hover)]"
          >
            <span>{isZh ? "全部 75+ 组件" : "All 75+ Components"}</span>
            <ArrowRight size={12} />
          </Link>
        </div>
      </div>

      {/* 3-Column Interactive Showcase */}
      <div className="grid divide-y divide-[var(--tone-border)] md:grid-cols-3 md:divide-x md:divide-y-0">
        {/* Card 1: Monochrome Actions & Liquid Glass */}
        <div className="flex flex-col justify-between gap-5 p-5 sm:p-6">
          <div className="space-y-1">
            <p className="text-[11px] font-medium tracking-[0.04em] text-[var(--tone-ink-faint)] uppercase">
              {isZh ? "01 · 液态玻璃操控层" : "01 · LIQUID GLASS CHROME"}
            </p>
            <p className="text-[13px] text-[var(--tone-ink-secondary)]">
              {isZh
                ? "高对比黑白主操作搭配零配置玻璃浮层"
                : "Monochrome primary controls with zero-config optical glass"}
            </p>
          </div>

          <div className="space-y-4">
            <ToneSegmentedControl
              surface="glass"
              size="sm"
              ariaLabel={isZh ? "视图切换" : "View mode"}
              value={segment}
              onChange={(val) => setSegment(val)}
              options={[
                { value: "overview", label: isZh ? "概览" : "Overview" },
                { value: "nodes", label: isZh ? "节点" : "Nodes" },
                { value: "audit", label: isZh ? "审计" : "Audit" },
              ]}
            />

            <ToneGlassPill
              variant="clear"
              icon={<ToneIconSparkles size={13} />}
              badge={
                <ToneBadge variant="plain" dot tone="success">
                  {edgeProtect ? "Live" : "Paused"}
                </ToneBadge>
              }
            >
              <span>{isZh ? "边缘路由正常" : "Edge routing nominal"}</span>
            </ToneGlassPill>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <ToneButton
                variant="primary"
                size="sm"
                onClick={() =>
                  toast({
                    title: isZh ? "HKG · SIN · 28ms 已就绪" : "HKG · SIN · 28ms ready",
                    tone: "success",
                  })
                }
              >
                {isZh ? "触发通知" : "Trigger Toast"}
              </ToneButton>

              <ToneButton variant="glass" size="sm" onClick={() => setEdgeProtect((prev) => !prev)}>
                {isZh ? "切换状态" : "Toggle State"}
              </ToneButton>
            </div>
          </div>
        </div>

        {/* Card 2: Liquid Orb Avatars & Neutral Charts */}
        <div className="flex flex-col justify-between gap-5 p-5 sm:p-6">
          <div className="space-y-1">
            <p className="text-[11px] font-medium tracking-[0.04em] text-[var(--tone-ink-faint)] uppercase">
              {isZh ? "02 · 光晕头像与中性图表" : "02 · ORB AVATARS & CHARTS"}
            </p>
            <p className="text-[13px] text-[var(--tone-ink-secondary)]">
              {isZh
                ? "零图片依赖 SVG 头像与纯粹数据折线"
                : "Zero-image SVG orb avatars and neutral sparklines"}
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <ToneAvatar name="沈清音" size="md" status="online" />
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium text-[var(--tone-ink)]">
                    {isZh ? "沈清音" : "Alex Chen"}
                  </p>
                  <p className="text-[11px] text-[var(--tone-ink-muted)]">
                    {isZh ? "系统维护者" : "Maintainer"}
                  </p>
                </div>
              </div>
              <ToneAvatarGroup
                size="xs"
                items={[
                  { name: "Lin Mo" },
                  { name: "周予白" },
                  { name: "Sam Rivera" },
                  { name: "Kai" },
                  { name: "Nora" },
                ]}
              />
            </div>

            <div className="flex items-end justify-between gap-3 rounded-[12px] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2.5">
              <div>
                <p className="text-[11px] text-[var(--tone-ink-muted)]">P95 Latency</p>
                <p className="tone-tabular text-[19px] font-semibold tracking-[-0.02em] text-[var(--tone-ink)]">
                  {latestMs} ms
                </p>
              </div>
              <ToneSparkline
                data={latencySeries}
                width={118}
                height={34}
                colorVar="var(--tone-accent)"
                variant="area"
              />
            </div>

            <ToneSwitch
              checked={edgeProtect}
              onCheckedChange={setEdgeProtect}
              label={isZh ? "自动故障切换" : "Auto failover"}
            />
          </div>
        </div>

        {/* Card 3: Interactive Fullscreen Scenes */}
        <div className="flex flex-col justify-between gap-5 p-5 sm:p-6">
          <div className="space-y-1">
            <p className="text-[11px] font-medium tracking-[0.04em] text-[var(--tone-ink-faint)] uppercase">
              {isZh ? "03 · 四套实景样板" : "03 · LIVE SCENES"}
            </p>
            <p className="text-[13px] text-[var(--tone-ink-secondary)]">
              {isZh
                ? "桌面与手机自适应降级，源码即文档"
                : "Desktop and mobile adaptive layouts from same source"}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2">
            {FEATURED_SCENES.map((scene) => (
              <Link
                key={scene.id}
                to="/$lang/examples/$scene"
                params={{ lang: locale, scene: scene.id }}
                className="group flex items-center justify-between rounded-[10px] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-left transition-colors hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
              >
                <div className="min-w-0">
                  <p className="truncate text-[12.5px] font-medium text-[var(--tone-ink)]">
                    {isZh ? scene.titleZh : scene.titleEn}
                  </p>
                  <p className="truncate text-[11px] text-[var(--tone-ink-muted)]">
                    {isZh ? scene.tagZh : scene.tagEn}
                  </p>
                </div>
                <ArrowRight
                  size={13}
                  className="shrink-0 text-[var(--tone-ink-faint)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)]"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ToneHomePage() {
  const { locale, openDeliveryFor } = useGallery();
  const isZh = locale === "zh";
  const [mode, setMode] = React.useState<"light" | "dark">("light");
  const [selectedPkg, setSelectedPkg] = React.useState<ModularPackageId>("all");
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const brandCount = React.useMemo(
    () => tonenoteGalleryIndex.systems.filter((s) => s.kind === "brand").length,
    []
  );
  const themeCount = React.useMemo(
    () => tonenoteGalleryIndex.systems.filter((s) => s.kind === "theme").length,
    []
  );

  const scopedCss = React.useMemo(
    () => scopeSystemCss(appendCjkRulesToCss(rawToneTokensCss, true), "tone"),
    []
  );

  React.useEffect(() => {
    injectBrandFonts(TONE_FONT_IMPORT_URLS);
    document.title = isZh
      ? "Tone UI ｜ ToneNote 官方标准设计体系与审美图鉴"
      : "Tone UI & ToneNote — Liquid Glass Design System + References";
  }, [isZh]);

  const installCommand = `npx shadcn@latest add ${CANONICAL_ORIGIN}/r/tone/${selectedPkg}.json`;

  const copyCommand = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      window.setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Ignore clipboard permission denials
    }
  };

  return (
    <div className="space-y-16 sm:space-y-20">
      <style dangerouslySetInnerHTML={{ __html: scopedCss }} />

      {/* 1. Hero + Immediate 30s Install */}
      <section className="pt-2 sm:pt-6">
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-3 py-1 text-[11px] font-medium text-[var(--gallery-secondary)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0B7FFF]" />
            <span>
              {isZh ? "ToneNote 官方标准设计体系 · MIT" : "ToneNote Official Design System · MIT"}
            </span>
          </div>

          <h1 className="text-[clamp(2rem,4.6vw,3.35rem)] leading-[1.08] font-medium tracking-[-0.03em] text-[var(--gallery-ink)]">
            {isZh ? "纯粹基底，液态操控。" : "Pure canvas. Liquid glass."}
          </h1>

          <p className="max-w-2xl text-[15px] leading-[1.7] text-[var(--gallery-muted)] sm:text-[16px]">
            {isZh
              ? "纯白与深黑高对比内容平面搭配零配置 Apple 液态玻璃浮空层。75+ 跨端组件、shadcn v3 模块化安装与 SwiftUI / Compose / 小程序三端直出。"
              : "High-contrast #FFFFFF / #09090B content planes with zero-config Apple Liquid Glass floating chrome. 75+ components, modular shadcn v3 registry, and native SwiftUI / Compose / WXSS exports."}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/$lang/components"
              params={{ lang: locale }}
              className="inline-flex h-9.5 items-center gap-2 rounded-full bg-[var(--gallery-ink)] px-5 text-[13px] font-medium text-[var(--gallery-surface)] transition-opacity hover:opacity-85"
            >
              <span>{isZh ? "浏览组件库" : "Components"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <Link
              to="/$lang/examples/$scene"
              params={{ lang: locale, scene: "workspace" }}
              className="inline-flex h-9.5 items-center gap-1.5 rounded-full border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-4.5 text-[13px] font-medium text-[var(--gallery-ink)] transition-colors hover:bg-[var(--gallery-subtle)]"
            >
              <span>{isZh ? "全屏场景" : "Live Examples"}</span>
            </Link>

            <button
              type="button"
              onClick={() => openDeliveryFor("tone", "primitives")}
              className="inline-flex h-9.5 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-[var(--gallery-secondary)] transition-colors hover:text-[var(--gallery-ink)]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[var(--gallery-muted)]" />
              <span>{isZh ? "交付 AI / MCP" : "AI & MCP Handoff"}</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. Live Interactive Exhibit (What You See Is What You Install) */}
      <section aria-label={isZh ? "Tone UI 实时交互预览" : "Tone UI Live Exhibit"}>
        <div data-tn-brand="tone" data-tn-mode={mode} className={mode === "dark" ? "dark" : ""}>
          <TonePortalProvider>
            <ToneMotionRoot>
              <ToneToaster>
                <LiveExhibitInner
                  locale={locale}
                  mode={mode}
                  onToggleMode={() => setMode((m) => (m === "dark" ? "light" : "dark"))}
                />
              </ToneToaster>
            </ToneMotionRoot>
          </TonePortalProvider>
        </div>
      </section>

      {/* 3. Modular shadcn v3 Registry & Native Token Exports */}
      <section className="space-y-5">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] tracking-[0.1em] text-[var(--gallery-faint)] uppercase">
              SHADCN V3 REGISTRY & NATIVE TOKENS
            </p>
            <h2 className="mt-1 text-lg font-medium tracking-[-0.015em] text-[var(--gallery-ink)]">
              {isZh ? "按需细粒度安装与原生直出" : "Modular Installation & Native Exports"}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[var(--gallery-muted)]">
            <a
              href="/r/tone/native/ToneTokens.swift"
              target="_blank"
              rel="noreferrer"
              className="font-mono transition-colors hover:text-[var(--gallery-ink)]"
            >
              ToneTokens.swift ↗
            </a>
            <a
              href="/r/tone/native/ToneTheme.kt"
              target="_blank"
              rel="noreferrer"
              className="font-mono transition-colors hover:text-[var(--gallery-ink)]"
            >
              ToneTheme.kt ↗
            </a>
            <a
              href="/r/tone/native/tone.wxss"
              target="_blank"
              rel="noreferrer"
              className="font-mono transition-colors hover:text-[var(--gallery-ink)]"
            >
              tone.wxss ↗
            </a>
            <a
              href="/r/tone/llms.txt"
              target="_blank"
              rel="noreferrer"
              className="font-mono transition-colors hover:text-[var(--gallery-ink)]"
            >
              llms.txt ↗
            </a>
          </div>
        </div>

        <div className="rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-4 sm:p-5">
          <div className="flex flex-wrap gap-1.5 pb-4">
            {MODULAR_PACKAGES.map((pkg) => {
              const active = selectedPkg === pkg.id;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setSelectedPkg(pkg.id)}
                  className={[
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs transition-colors",
                    active
                      ? "bg-[var(--gallery-ink)] font-medium text-[var(--gallery-surface)]"
                      : "bg-[var(--gallery-subtle)] text-[var(--gallery-secondary)] hover:text-[var(--gallery-ink)]",
                  ].join(" ")}
                >
                  <span>{isZh ? pkg.labelZh : pkg.labelEn}</span>
                  <span className={active ? "opacity-75" : "text-[var(--gallery-faint)]"}>
                    {pkg.hint}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-3 rounded-[10px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] px-3.5 py-2.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <Terminal className="h-3.5 w-3.5 shrink-0 text-[var(--gallery-faint)]" />
              <code className="truncate font-mono text-xs text-[var(--gallery-ink)]">
                {installCommand}
              </code>
            </div>

            <button
              type="button"
              onClick={() => copyCommand("cli", installCommand)}
              aria-label={isZh ? "复制命令" : "Copy install command"}
              className="inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-3 text-[11px] font-medium text-[var(--gallery-ink)] transition-colors hover:bg-[var(--gallery-subtle)]"
            >
              {copiedId === "cli" ? (
                <>
                  <Check className="h-3 w-3 text-emerald-600" />
                  <span>{isZh ? "已复制" : "Copied"}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>{isZh ? "复制" : "Copy"}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* 4. Quiet Bridge to ToneNote Reference Archive (Brand References & Style Themes) */}
      <section className="space-y-5 border-t border-[var(--gallery-border)] pt-12">
        <div>
          <p className="font-mono text-[11px] tracking-[0.1em] text-[var(--gallery-faint)] uppercase">
            REFERENCE ARCHIVE · {brandCount + themeCount} SYSTEMS
          </p>
          <h2 className="mt-1 text-lg font-medium tracking-[-0.015em] text-[var(--gallery-ink)]">
            {isZh ? "ToneNote · 审美参考图鉴" : "ToneNote Reference Library"}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            to="/$lang/brands"
            params={{ lang: locale }}
            className="group flex flex-col justify-between gap-4 rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-5 transition-colors hover:border-[var(--gallery-border-strong)]"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between font-mono text-[11px] text-[var(--gallery-faint)]">
                <span>01 · BRAND REFERENCES</span>
                <span>{brandCount}</span>
              </div>
              <h3 className="text-base font-medium text-[var(--gallery-ink)]">
                {isZh ? "品牌参考" : "Brand References"}
              </h3>
              <p className="text-xs leading-relaxed text-[var(--gallery-muted)]">
                {isZh
                  ? "Apple、Linear、Claude、Stripe、Vercel 等真实科技产品净室研读与可运行源码。"
                  : "Clean-room studies of Apple, Linear, Claude, Stripe, Vercel, and 100+ iconic product systems."}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--gallery-ink)] group-hover:opacity-75">
              <span>{isZh ? "逛品牌参考" : "Browse Brands"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>

          <Link
            to="/$lang/themes"
            params={{ lang: locale }}
            className="group flex flex-col justify-between gap-4 rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-5 transition-colors hover:border-[var(--gallery-border-strong)]"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between font-mono text-[11px] text-[var(--gallery-faint)]">
                <span>02 · STYLE THEMES</span>
                <span>{themeCount}</span>
              </div>
              <h3 className="text-base font-medium text-[var(--gallery-ink)]">
                {isZh ? "风格主题" : "Style Themes"}
              </h3>
              <p className="text-xs leading-relaxed text-[var(--gallery-muted)]">
                {isZh
                  ? "包豪斯、瑞士排版、天青瓷釉、赛博朋克与复古计算等非品牌氛围风格。"
                  : "Non-brand visual themes across Swiss print, Bauhaus, Kyoto matcha, celadon, and retro computing."}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--gallery-ink)] group-hover:opacity-75">
              <span>{isZh ? "逛风格主题" : "Browse Themes"}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
