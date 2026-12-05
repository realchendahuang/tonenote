import {
  ToneAlert,
  ToneAvatarGroup,
  ToneBadge,
  ToneButton,
  ToneCard,
  ToneCardContent,
  ToneCardHeader,
  ToneCardTitle,
  ToneInput,
  ToneKbd,
  ToneProgress,
  ToneRollingNumber,
  ToneSlider,
  ToneSwitch,
  ToneTabs,
} from "@registry/systems/brands/tone/primitives";
import { Link, useNavigate } from "@tanstack/react-router";
import { TONE_UI_VERSION } from "@tonenote/core";
import { ArrowRight, Blocks, Layers, LayoutGrid, Search, Sparkles } from "lucide-react";
import * as React from "react";
import { COMPONENT_CATALOG } from "@/components/docs/component-catalog";
import { InstallCommand } from "@/components/docs/install-command";
import { ToneGlass } from "@/components/tone-chrome";
import {
  getLocalizedComponentsRoute,
  getLocalizedFoundationsRoute,
  getLocalizedShowcasesRoute,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const TONE_UI_SHORT_VERSION = `v${TONE_UI_VERSION.split(".").slice(0, 2).join(".")}`;
const BASE_REGISTRY_URL = "https://tonenote.chendahuang.com/r/tone/base.json";

const SPARKLINE_SERIES = {
  "7d": [42, 54, 49, 68, 63, 81, 94],
  "30d": [28, 36, 45, 41, 58, 72, 88],
} as const;

const BENTO_TEAM = [{ name: "Alex Chen" }, { name: "Lin Mei" }, { name: "Sam Wu" }] as const;

function MicroBarSparkline({ data }: { data: readonly number[] }) {
  const max = Math.max(...data, 1);
  return (
    <div className="flex h-12 items-end gap-1.5" role="img" aria-label="Activity sparkline">
      {data.map((val, idx) => {
        const pct = Math.max(18, Math.round((val / max) * 100));
        const isLast = idx === data.length - 1;
        return (
          <span
            key={idx}
            style={{ height: `${pct}%` }}
            className={[
              "flex-1 rounded-[3px] transition-[height,background-color] duration-200",
              isLast ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-border-strong)]",
            ].join(" ")}
          />
        );
      })}
    </div>
  );
}

export function OverviewPage() {
  const { locale, openDeliveryFor } = useGallery();
  const navigate = useNavigate();
  const isZh = locale === "zh";

  const [demoTab, setDemoTab] = React.useState<"controls" | "feedback">("controls");
  const [rangeTab, setRangeTab] = React.useState<"7d" | "30d">("7d");
  const [demoQuery, setDemoQuery] = React.useState("");
  const [demoGlass, setDemoGlass] = React.useState(true);
  const [demoFrost, setDemoFrost] = React.useState(40);
  const [demoSaving, setDemoSaving] = React.useState(false);

  React.useEffect(() => {
    document.title = "Tone UI";
  }, []);

  const handleDemoSave = React.useCallback(() => {
    setDemoSaving(true);
    window.setTimeout(() => setDemoSaving(false), 900);
  }, []);

  const triggerCommandMenu = React.useCallback(() => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("tonenote:open-command"));
    }
  }, []);

  const componentCount = COMPONENT_CATALOG.length;

  const pillars = [
    {
      to: getLocalizedComponentsRoute(locale),
      icon: Blocks,
      title: isZh ? "组件库" : "Components",
      count: `${componentCount}+`,
    },
    {
      to: getLocalizedFoundationsRoute(locale),
      icon: Layers,
      title: isZh ? "设计系统" : "Foundations",
      count: "Tokens",
    },
    {
      to: getLocalizedShowcasesRoute(locale),
      icon: LayoutGrid,
      title: isZh ? "样板房" : "Showcases",
      count: "7",
    },
  ] as const;

  const nativeExports = [
    { label: "SwiftUI", file: "Tokens.swift", href: "/packs/tone/native/Tokens.swift" },
    { label: "Jetpack Compose", file: "Theme.kt", href: "/packs/tone/native/Theme.kt" },
    { label: "WeChat MiniProgram", file: "tokens.wxss", href: "/packs/tone/native/tokens.wxss" },
    { label: "shadcn Registry", file: "registry.json", href: "/r/tone/registry.json" },
    { label: "AI Skill", file: "SKILL.md", href: "/packs/tone/SKILL.md" },
    { label: "MCP", file: "/mcp", href: "/mcp" },
  ] as const;

  return (
    <div className="space-y-12 py-2 sm:space-y-16 sm:py-6">
      {/* Asymmetric Flagship Hero + Interactive Bento Matrix */}
      <section className="relative overflow-x-clip">
        <div
          aria-hidden="true"
          className="tone-precision-grid pointer-events-none absolute inset-x-0 -top-8 -bottom-6 -z-10 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_20%,transparent_80%)] opacity-60 sm:-inset-x-6"
        />

        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Rail: Title, Actions & CLI */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="tone-tabular inline-flex items-center gap-1.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-0.5 font-mono text-xs text-[var(--tone-ink-muted)] shadow-[var(--tone-shadow-xs)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-accent)]" />
                  {TONE_UI_SHORT_VERSION}
                </span>
                <span className="tone-tabular inline-flex items-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-0.5 font-mono text-xs text-[var(--tone-ink-faint)]">
                  {componentCount}+ {isZh ? "组件" : "components"}
                </span>
              </div>

              <h1 className="tone-display-heading text-4xl leading-[1.08] font-semibold tracking-[-0.035em] text-[var(--tone-ink)] sm:text-5xl">
                Tone UI
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <ToneButton
                variant="primary"
                size="lg"
                style={{ boxShadow: "var(--tone-bevel-primary)" }}
                onClick={() => void navigate({ to: getLocalizedComponentsRoute(locale) })}
              >
                <span>{isZh ? "组件库" : "Components"}</span>
                <ArrowRight className="h-4 w-4" />
              </ToneButton>

              <ToneButton
                variant="outline"
                size="lg"
                onClick={() => void navigate({ to: getLocalizedShowcasesRoute(locale) })}
              >
                <span>{isZh ? "样板房" : "Showcases"}</span>
              </ToneButton>

              <ToneButton variant="ghost" size="lg" onClick={() => openDeliveryFor("tone")}>
                <Sparkles className="h-4 w-4" />
                <span>{isZh ? "交付 AI" : "Use with AI"}</span>
              </ToneButton>
            </div>

            <InstallCommand registryUrl={BASE_REGISTRY_URL} locale={locale} defaultPm="npm" />
          </div>

          {/* Right Rail: Recessed Multi-Card Bento Live Matrix */}
          <div className="min-w-0 lg:col-span-7">
            <div className="rounded-[var(--tone-radius-2xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-3 sm:p-4">
              <div className="grid gap-3 sm:grid-cols-12">
                {/* Card 1: Interactive Controls & Feedback */}
                <ToneCard className="sm:col-span-7">
                  <ToneCardHeader className="flex-wrap items-center gap-2">
                    <ToneCardTitle>{isZh ? "交互" : "Controls"}</ToneCardTitle>
                    <ToneTabs
                      value={demoTab}
                      onChange={setDemoTab}
                      items={[
                        { value: "controls", label: isZh ? "控件" : "Controls" },
                        { value: "feedback", label: isZh ? "反馈" : "Feedback" },
                      ]}
                    />
                  </ToneCardHeader>
                  <ToneCardContent className="space-y-3.5">
                    {demoTab === "controls" ? (
                      <>
                        <ToneInput
                          value={demoQuery}
                          onChange={(e) => setDemoQuery(e.target.value)}
                          leadingIcon={<Search className="h-3.5 w-3.5" />}
                          trailing={
                            <button
                              type="button"
                              onClick={triggerCommandMenu}
                              aria-label={isZh ? "打开快捷搜索" : "Open command menu"}
                              className="tone-focus cursor-pointer rounded"
                            >
                              <ToneKbd>⌘K</ToneKbd>
                            </button>
                          }
                          placeholder={isZh ? "搜索组件..." : "Search components..."}
                        />

                        <div className="flex flex-wrap items-center gap-1.5">
                          <ToneButton
                            variant="primary"
                            size="sm"
                            loading={demoSaving}
                            onClick={handleDemoSave}
                          >
                            {isZh ? "保存" : "Save"}
                          </ToneButton>
                          <ToneButton variant="secondary" size="sm">
                            {isZh ? "取消" : "Cancel"}
                          </ToneButton>
                          <ToneButton variant="ghost" size="sm">
                            {isZh ? "重置" : "Reset"}
                          </ToneButton>
                          <ToneButton variant="danger" size="sm">
                            {isZh ? "删除" : "Delete"}
                          </ToneButton>
                        </div>

                        <div className="space-y-2.5 pt-0.5">
                          <ToneSwitch
                            checked={demoGlass}
                            onCheckedChange={setDemoGlass}
                            label="Liquid Glass"
                          />
                          <ToneSlider
                            value={demoFrost}
                            onValueChange={setDemoFrost}
                            min={0}
                            max={100}
                            label={isZh ? "雾度" : "Frost"}
                            showValue
                            formatValue={(v) => `${v}%`}
                          />
                        </div>
                      </>
                    ) : (
                      <div className="space-y-3">
                        <ToneAlert tone="info" title={isZh ? "已同步" : "Synced"}>
                          {isZh ? "所有变更已保存。" : "All changes saved."}
                        </ToneAlert>
                        <ToneProgress
                          value={demoFrost}
                          tone="primary"
                          label={isZh ? "进度" : "Progress"}
                          showValue
                        />
                        <div className="flex flex-wrap items-center gap-1.5">
                          <ToneBadge tone="neutral">Neutral</ToneBadge>
                          <ToneBadge tone="info" dot>
                            Info
                          </ToneBadge>
                          <ToneBadge tone="success" dot>
                            Success
                          </ToneBadge>
                          <ToneBadge tone="warning" dot>
                            Warning
                          </ToneBadge>
                          <ToneBadge tone="danger" dot>
                            Danger
                          </ToneBadge>
                        </div>
                      </div>
                    )}
                  </ToneCardContent>
                </ToneCard>

                {/* Card 2: Live Metric + Micro-Chart */}
                <ToneCard className="flex flex-col justify-between sm:col-span-5">
                  <ToneCardHeader className="items-center">
                    <ToneCardTitle>{isZh ? "吞吐" : "Uptime"}</ToneCardTitle>
                    <div className="inline-flex rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5 font-mono text-[11px]">
                      {(["7d", "30d"] as const).map((key) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setRangeTab(key)}
                          className={[
                            "cursor-pointer rounded-[4px] px-1.5 py-0.5 transition-colors",
                            rangeTab === key
                              ? "bg-[var(--tone-bg-card)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                              : "text-[var(--tone-ink-faint)] hover:text-[var(--tone-ink)]",
                          ].join(" ")}
                        >
                          {key.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </ToneCardHeader>
                  <ToneCardContent className="space-y-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="tone-tabular text-2xl font-semibold tracking-tight text-[var(--tone-ink)]">
                        <ToneRollingNumber
                          value={rangeTab === "7d" ? 99.94 : 99.98}
                          decimals={2}
                          suffix="%"
                        />
                      </span>
                      <ToneBadge tone="success" dot>
                        {rangeTab === "7d" ? "+1.8%" : "+3.2%"}
                      </ToneBadge>
                    </div>
                    <MicroBarSparkline data={SPARKLINE_SERIES[rangeTab]} />
                    <div className="flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-2.5">
                      <ToneAvatarGroup items={BENTO_TEAM} size="xs" />
                      <span className="tone-tabular font-mono text-xs text-[var(--tone-ink-faint)]">
                        2ms edge
                      </span>
                    </div>
                  </ToneCardContent>
                </ToneCard>

                {/* Card 3: Live Optical Glass Preview (Bound to Frost Slider & Switch) */}
                <div className="relative overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-4 shadow-[var(--tone-shadow-xs)] sm:col-span-7">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-85"
                    style={{
                      background:
                        "radial-gradient(circle at 18% 30%, color-mix(in srgb, var(--tone-accent) 26%, transparent), transparent 54%), radial-gradient(circle at 84% 72%, color-mix(in srgb, var(--tone-ai) 22%, transparent), transparent 52%)",
                    }}
                  />
                  <div className="relative flex items-center justify-between gap-3">
                    <ToneGlass
                      rounded="xl"
                      frost={demoFrost}
                      data-tone-surface={demoGlass ? undefined : "solid"}
                      className="flex flex-1 items-center justify-between gap-3 px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <span className="block truncate text-xs font-semibold text-[var(--tone-ink)]">
                          {demoGlass ? "Liquid Glass" : isZh ? "实色表面" : "Solid Surface"}
                        </span>
                        <span className="tone-tabular block font-mono text-[11px] text-[var(--tone-ink-muted)]">
                          frost {demoFrost}%
                        </span>
                      </div>
                      <ToneBadge tone={demoGlass ? "info" : "neutral"} dot>
                        {demoGlass ? "Optical" : "Opaque"}
                      </ToneBadge>
                    </ToneGlass>
                  </div>
                </div>

                {/* Card 4: Live Token Swatches */}
                <div className="flex flex-col justify-between gap-2.5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-3.5 shadow-[var(--tone-shadow-xs)] sm:col-span-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[var(--tone-ink-muted)]">Tokens</span>
                    <span className="font-mono text-[11px] text-[var(--tone-ink-faint)]">DTCG</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[
                      { name: "bg", css: "var(--tone-bg)" },
                      { name: "card", css: "var(--tone-bg-recessed)" },
                      { name: "ink", css: "var(--tone-ink)" },
                      { name: "accent", css: "var(--tone-accent)" },
                    ].map((sw) => (
                      <div key={sw.name} className="space-y-1">
                        <span
                          style={{ backgroundColor: sw.css }}
                          className="block h-6 w-full rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)]"
                        />
                        <span className="block text-center font-mono text-[10px] text-[var(--tone-ink-faint)]">
                          {sw.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Entry Cards */}
      <section>
        <div className="grid gap-4 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Link
                key={pillar.to}
                to={pillar.to}
                className="tone-card tone-hover-card tone-focus group flex items-center justify-between gap-4 p-5"
              >
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] group-hover:border-[var(--tone-border-hover)] group-hover:text-[var(--tone-ink)]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="space-y-0.5">
                    <h2 className="text-xs font-medium text-[var(--tone-ink-muted)]">
                      {pillar.title}
                    </h2>
                    <span className="tone-tabular block text-lg font-semibold tracking-tight text-[var(--tone-ink)]">
                      {pillar.count}
                    </span>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)]" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Endpoints */}
      <section className="space-y-4">
        <h2 className="text-sm font-semibold tracking-tight text-[var(--tone-ink)]">
          {isZh ? "导出与端点" : "Endpoints"}
        </h2>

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
                <span className="block font-mono text-xs text-[var(--tone-ink-faint)]">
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
