"use client";

import { BookOpen, Compass, Terminal, Type } from "lucide-react";
import * as React from "react";
import { ToneAvatarGroup } from "../avatar";
import { ToneBreakdownBar } from "../charts";
import { toneCn } from "../cn";
import { ToneDirectoryBar, ToneEditorialHero, ToneEditorialSection } from "../editorial";
import { formatToneNumber, triggerToneSound, type ToneLocale } from "../format";
import { ToneIcon } from "../icons";
import { triggerToneHaptic, useToneLocale } from "../runtime";
import { ToneBadge } from "../ui/badge";
import { ToneButton } from "../ui/button";
import { ToneMark } from "../ui/mark";
import { ToneTransitionPanel } from "../ui/transition-panel";

/* --- 5. ToneEditorialPortalBlock --- */

export interface TonePortalDirectoryEntry {
  id: string;
  category: "core" | "native" | "tooling";
  titleZh: string;
  titleEn: string;
  descZh: string;
  descEn: string;
  version: string;
  downloads: number;
}

export interface ToneEditorialPortalBlockProps {
  /** Render inside an embedded bordered card (default `true`); pass `false` for full-page standalone portal */
  contained?: boolean;
  /** Portal brand mark title (default `"Tone Open"`) */
  brandName?: string;
  /** Optional custom hero title */
  title?: string;
  /** Optional custom directory entries overriding defaults */
  entries?: ReadonlyArray<TonePortalDirectoryEntry>;
  /** Optional custom maintainer list */
  maintainers?: ReadonlyArray<{ name: string; src?: string }>;
  /** Heading level for the hero title (defaults to `"h2"` when contained, `"h1"` when standalone) */
  headingAs?: "h1" | "h2" | "h3";
  locale?: ToneLocale;
  className?: string;
}

const PORTAL_DIRECTORY_ENTRIES: ReadonlyArray<TonePortalDirectoryEntry> = [
  {
    id: "pkg-tokens",
    category: "core",
    titleZh: "基础令牌集",
    titleEn: "Core Tokens",
    descZh: "中性色阶、字号与边框变量。",
    descEn: "Neutral scale, type scale, and border tokens.",
    version: "v1.3.0",
    downloads: 48200,
  },
  {
    id: "pkg-editorial",
    category: "core",
    titleZh: "门户组件切片",
    titleEn: "Editorial Slice",
    descZh: "章节、目录筛选栏、分发视图与排版原语。",
    descEn: "Sections, directory bars, distribution views, and editorial primitives.",
    version: "v1.3.0",
    downloads: 29600,
  },
  {
    id: "pkg-swiftui",
    category: "native",
    titleZh: "SwiftUI 导出",
    titleEn: "SwiftUI Export",
    descZh: "Color 资产、圆角标尺与液态玻璃修饰器。",
    descEn: "Color assets, corner radii, and liquid glass modifiers.",
    version: "v1.2.4",
    downloads: 18900,
  },
  {
    id: "pkg-compose",
    category: "native",
    titleZh: "Compose 主题",
    titleEn: "Compose Theme",
    descZh: "LocalToneColors 与 Material 3 语义映射。",
    descEn: "LocalToneColors and Material 3 semantic mapping.",
    version: "v1.2.4",
    downloads: 15400,
  },
  {
    id: "pkg-mcp",
    category: "tooling",
    titleZh: "MCP 服务",
    titleEn: "MCP Server",
    descZh: "面向编码智能体的按需组件与令牌检索。",
    descEn: "On-demand component and token queries for coding agents.",
    version: "v1.3.0",
    downloads: 34100,
  },
];

const PORTAL_MAINTAINERS_ZH = [
  { name: "林知夏" },
  { name: "周明远" },
  { name: "苏清禾" },
  { name: "陈屿" },
  { name: "Hannah Park" },
  { name: "Devon Brooks" },
] as const;

const PORTAL_MAINTAINERS_EN = [
  { name: "Maya Lin" },
  { name: "Daniel Zhou" },
  { name: "Claire Su" },
  { name: "Owen Chen" },
  { name: "Hannah Park" },
  { name: "Devon Brooks" },
] as const;

type PortalStageKey = "architecture" | "native" | "pipeline";

function scrollToSection(el: HTMLElement | null) {
  if (!el || typeof window === "undefined") return;
  const prefersReduced =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
}

export function ToneEditorialPortalBlock({
  contained = true,
  brandName = "Tone Open",
  title,
  entries,
  maintainers,
  headingAs,
  locale,
  className = "",
}: ToneEditorialPortalBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const resolvedHeadingAs = headingAs ?? (contained ? "h2" : "h1");
  const instanceId = React.useId();

  const activeEntries = entries && entries.length > 0 ? entries : PORTAL_DIRECTORY_ENTRIES;
  const activeMaintainers =
    maintainers && maintainers.length > 0
      ? maintainers
      : isZh
        ? PORTAL_MAINTAINERS_ZH
        : PORTAL_MAINTAINERS_EN;

  const [stageId, setStageId] = React.useState<PortalStageKey>("architecture");
  const [stageDirection, setStageDirection] = React.useState<1 | -1>(1);
  const [category, setCategory] = React.useState("all");
  const [query, setQuery] = React.useState("");
  const [selectedEntryId, setSelectedEntryId] = React.useState<string>(
    activeEntries[1]?.id ?? activeEntries[0]?.id ?? "pkg-editorial"
  );
  const [activeResource, setActiveResource] = React.useState<string | null>(null);

  const stageTabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const distributionSectionRef = React.useRef<HTMLElement | null>(null);
  const architectureSectionRef = React.useRef<HTMLElement | null>(null);
  const resourcesSectionRef = React.useRef<HTMLElement | null>(null);

  const filteredEntries = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return activeEntries.filter((entry) => {
      if (category !== "all" && entry.category !== category) return false;
      if (!q) return true;
      const haystack =
        `${entry.titleZh} ${entry.titleEn} ${entry.descZh} ${entry.descEn} ${entry.version}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [activeEntries, category, query]);

  const counts = React.useMemo(() => {
    let core = 0;
    let native = 0;
    let tooling = 0;
    for (const item of activeEntries) {
      if (item.category === "core") core += 1;
      else if (item.category === "native") native += 1;
      else tooling += 1;
    }
    return { all: activeEntries.length, core, native, tooling };
  }, [activeEntries]);

  const stageTabs = React.useMemo(
    () =>
      [
        {
          id: "architecture" as const,
          label: isZh ? "令牌架构" : "Token Architecture",
          summary: isZh
            ? "纯中性色阶、语义边框与自适应暗色映射由单一 Schema 生成。"
            : "Neutral color ramps, hairline borders, and dark-mode mappings generated from one schema.",
          meta: "AAA",
        },
        {
          id: "native" as const,
          label: isZh ? "多端原生导出" : "Native Exports",
          summary: isZh
            ? "同步输出 SwiftUI、Jetpack Compose 与小程序样式资产，避免多端漂移。"
            : "Synchronized SwiftUI, Jetpack Compose, and Mini Program assets with zero manual drift.",
          meta: isZh ? "3 端" : "3 targets",
        },
        {
          id: "pipeline" as const,
          label: isZh ? "发布门禁校验" : "Release Gate",
          summary: isZh
            ? "每次发布自动校验对比度、语义令牌覆盖率与键盘焦点可达性。"
            : "Automated checks for contrast ratio, semantic token coverage, and keyboard accessibility.",
          meta: "100%",
        },
      ] as const,
    [isZh]
  );

  const activeStageIndex = Math.max(
    0,
    stageTabs.findIndex((tab) => tab.id === stageId)
  );

  const selectStage = (nextId: PortalStageKey, moveFocus = false) => {
    const nextIdx = stageTabs.findIndex((tab) => tab.id === nextId);
    if (nextIdx < 0) return;
    setStageDirection(nextIdx >= activeStageIndex ? 1 : -1);
    setStageId(nextId);
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    if (moveFocus) {
      stageTabRefs.current[nextIdx]?.focus();
    }
  };

  const handleStageKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const len = stageTabs.length;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = stageTabs[(idx + 1) % len];
      if (next) selectStage(next.id, true);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const next = stageTabs[(idx - 1 + len) % len];
      if (next) selectStage(next.id, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      const first = stageTabs[0];
      if (first) selectStage(first.id, true);
    } else if (e.key === "End") {
      e.preventDefault();
      const last = stageTabs[len - 1];
      if (last) selectStage(last.id, true);
    }
  };

  const distributionStats = React.useMemo(
    () => [
      {
        id: "downloads",
        label: isZh ? "月安装量" : "Monthly installs",
        value: formatToneNumber(146200, { locale: activeLocale, compact: true }),
        delta: "+18%",
      },
      {
        id: "slices",
        label: isZh ? "独立切片" : "Slices",
        value: formatToneNumber(12, { locale: activeLocale }),
      },
      {
        id: "contrast",
        label: isZh ? "对比达标" : "AA/AAA pass",
        value: `${formatToneNumber(100, { locale: activeLocale })}%`,
      },
    ],
    [isZh, activeLocale]
  );

  const resourceItems = React.useMemo(
    () => [
      {
        id: "cli",
        icon: Terminal,
        title: isZh ? "安装模块切片" : "Install Slices",
        description: isZh
          ? "通过 CLI 或 Registry 清单按需拉取单个组件与区块。"
          : "Pull individual primitives or blocks on demand via CLI or registry JSON.",
        meta: "/r/tone/editorial.json",
      },
      {
        id: "spec",
        icon: BookOpen,
        title: isZh ? "表面与语义规范" : "Surfaces & Elevation Spec",
        description: isZh
          ? "实色优先层级、极细描边与浮层材质的完整设计约束。"
          : "Solid-first surface hierarchy, hairline borders, and overlay material rules.",
        meta: "DESIGN.md",
      },
      {
        id: "type",
        icon: Type,
        title: isZh ? "字体标尺与变量" : "Type Scale & Tokens",
        description: isZh
          ? "中英混排流式字阶、12px 最小字号底线与等宽数字约定。"
          : "Fluid CJK-Latin typography scale, 12px readability floor, and tabular numerals.",
        meta: "tokens.css",
      },
      {
        id: "native",
        icon: Compass,
        title: isZh ? "全端原生导出" : "Native Platform Exports",
        description: isZh
          ? "与 Web 令牌严格同步的 iOS、Android 与小程序样式资产。"
          : "iOS, Android, and Mini Program theme assets generated from the web token source.",
        meta: "Swift · Kotlin · WXSS",
      },
    ],
    [isZh]
  );

  const RootTag = contained ? "div" : "main";
  const portalMaxWidth = contained ? "xl" : "editorial";

  return (
    <RootTag
      className={toneCn(
        "text-[var(--tone-ink)]",
        contained
          ? "overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg)]"
          : "min-h-dvh w-full rounded-none border-0 bg-[var(--tone-bg)] shadow-none",
        className
      )}
    >
      {/* Minimal Editorial Top Nav (standalone only) */}
      {!contained && (
        <header className="border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg)]">
          <div
            style={{ maxWidth: "var(--tone-container-editorial)" }}
            className="mx-auto flex h-14 w-full items-center justify-between gap-6 px-5 sm:px-8"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <ToneMark className="h-5 w-5 shrink-0" />
              <span
                style={{ fontSize: "var(--tone-text-base)" }}
                className="truncate font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
              >
                {brandName}
              </span>
              <span
                style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
                className="tone-tabular hidden text-[var(--tone-ink-muted)] sm:inline"
              >
                v1.3
              </span>
            </div>

            <nav
              aria-label={isZh ? "门户导航" : "Portal navigation"}
              className="hidden items-center gap-1 md:flex"
            >
              {[
                {
                  id: "nav-arch",
                  label: isZh ? "核心特性" : "Capabilities",
                  onClick: () => scrollToSection(architectureSectionRef.current),
                },
                {
                  id: "nav-native",
                  label: isZh ? "原生导出" : "Native",
                  onClick: () => {
                    selectStage("native");
                    scrollToSection(architectureSectionRef.current);
                  },
                },
                {
                  id: "nav-dist",
                  label: isZh ? "模块分发" : "Distribution",
                  onClick: () => scrollToSection(distributionSectionRef.current),
                },
                {
                  id: "nav-res",
                  label: isZh ? "规范与入口" : "Resources",
                  onClick: () => scrollToSection(resourcesSectionRef.current),
                },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    triggerToneSound("tick");
                    item.onClick();
                  }}
                  style={{ fontSize: "var(--tone-text-caption)" }}
                  className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-3 py-1.5 font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="shrink-0">
              <ToneButton
                variant="secondary"
                size="sm"
                onClick={() => {
                  setActiveResource("cli");
                  triggerToneSound("tick");
                  scrollToSection(resourcesSectionRef.current);
                }}
              >
                {isZh ? "安装切片" : "Install slice"}
              </ToneButton>
            </div>
          </div>
        </header>
      )}

      {/* 1. Architectural Brand Hero */}
      <ToneEditorialHero
        headingAs={resolvedHeadingAs}
        locale={activeLocale}
        maxWidth={portalMaxWidth}
        size={contained ? "sm" : "md"}
        title={title ?? (isZh ? `${brandName} 模块目录` : `${brandName} Directory`)}
        lead={
          isZh
            ? "面向 Web、iOS 与 Android 的纯中性设计系统与可组合模块目录，统一语义令牌、排版标尺与无障碍交互基线。"
            : "A pure-neutral design system and composable module directory for web, iOS, and Android, unified around semantic tokens and accessible defaults."
        }
        actions={
          <ToneButton
            variant="primary"
            size="md"
            onClick={() => {
              triggerToneSound("tick");
              scrollToSection(distributionSectionRef.current);
            }}
          >
            {isZh ? "浏览模块目录" : "Browse directory"}
          </ToneButton>
        }
      />

      {/* 2. Interactive Architecture Stage (Space & Hairlines — zero nested cards) */}
      <ToneEditorialSection
        ref={architectureSectionRef}
        locale={activeLocale}
        maxWidth={portalMaxWidth}
        layout="stacked"
        title={isZh ? "核心特性" : "Core Capabilities"}
        description={
          isZh
            ? "以单一语义令牌真源驱动多端样式与自动化无障碍校验。"
            : "A single semantic token schema driving multi-platform styling and automated compliance."
        }
        bordered={false}
      >
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label={isZh ? "特性切换" : "Capability views"}
            className="divide-y divide-[var(--tone-border)] border-y border-[var(--tone-border)] lg:col-span-5"
          >
            {stageTabs.map((tab, idx) => {
              const isActive = tab.id === stageId;
              return (
                <button
                  key={tab.id}
                  ref={(el) => {
                    stageTabRefs.current[idx] = el;
                  }}
                  id={`${instanceId}-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`${instanceId}-panel-${tab.id}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => selectStage(tab.id)}
                  onKeyDown={(e) => handleStageKeyDown(e, idx)}
                  className={toneCn(
                    "tone-focus tone-tap-highlight-none flex w-full cursor-pointer items-start justify-between gap-4 border-s-2 px-4 py-4 text-start transition-colors duration-[var(--tone-dur-micro)]",
                    isActive
                      ? "border-[var(--tone-ink)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]"
                      : "border-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  )}
                >
                  <div className="min-w-0 space-y-1">
                    <div
                      style={{ fontSize: "var(--tone-text-base)" }}
                      className={toneCn(
                        "tracking-[var(--tone-tracking-heading)]",
                        isActive ? "font-semibold text-[var(--tone-ink)]" : "font-medium"
                      )}
                    >
                      {tab.label}
                    </div>
                    <p
                      style={{
                        fontSize: "var(--tone-text-caption)",
                        lineHeight: "var(--tone-leading-normal)",
                      }}
                      className="text-[var(--tone-ink-muted)]"
                    >
                      {tab.summary}
                    </p>
                  </div>
                  <span
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="tone-tabular shrink-0 pt-0.5 font-medium text-[var(--tone-ink-muted)]"
                  >
                    {tab.meta}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id={`${instanceId}-panel-${stageId}`}
            role="tabpanel"
            aria-labelledby={`${instanceId}-tab-${stageId}`}
            className="min-w-0 border-t border-[var(--tone-border)] pt-6 lg:col-span-7 lg:border-s lg:border-t-0 lg:ps-10 lg:pt-1"
          >
            <ToneTransitionPanel activeKey={stageId} direction={stageDirection}>
              {stageId === "architecture" ? (
                <div className="space-y-6">
                  <dl className="grid grid-cols-1 gap-5 border-b border-[var(--tone-border)] pb-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[var(--tone-border)]">
                    {[
                      { label: isZh ? "对比度峰值" : "Peak contrast", value: "19.9:1" },
                      { label: isZh ? "独立切片" : "Modular slices", value: "12" },
                      { label: isZh ? "原生目标" : "Native targets", value: "3" },
                    ].map((metric, idx) => (
                      <div
                        key={metric.label}
                        className={toneCn(
                          "min-w-0",
                          idx > 0 ? "sm:ps-6" : "",
                          idx < 2 ? "sm:pe-6" : ""
                        )}
                      >
                        <dt
                          style={{ fontSize: "var(--tone-text-sm)" }}
                          className="text-[var(--tone-ink-muted)]"
                        >
                          {metric.label}
                        </dt>
                        <dd
                          style={{
                            fontSize: "var(--tone-text-2xl)",
                            fontFamily: "var(--tone-font-sans)",
                          }}
                          className="tone-tabular mt-1.5 font-semibold tracking-[-0.025em] text-[var(--tone-ink)]"
                        >
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <ToneBreakdownBar
                    locale={activeLocale}
                    title={isZh ? "v1.3 季度里程碑完成度" : "v1.3 Milestone Coverage"}
                    total={240}
                    segments={[
                      {
                        id: "core-ui",
                        label: isZh ? "核心原语" : "Core UI",
                        value: 112,
                        colorVar: "var(--tone-chart-1)",
                      },
                      {
                        id: "editorial",
                        label: isZh ? "门户编辑" : "Editorial",
                        value: 46,
                        colorVar: "var(--tone-chart-2)",
                      },
                      {
                        id: "native",
                        label: isZh ? "全端原生" : "Native",
                        value: 48,
                        colorVar: "var(--tone-chart-3)",
                      },
                    ]}
                  />
                </div>
              ) : stageId === "native" ? (
                <div className="divide-y divide-[var(--tone-border)] border-y border-[var(--tone-border)]">
                  {[
                    {
                      target: "SwiftUI · iOS 26",
                      file: "ToneTokens.swift",
                      status: isZh ? "已就绪" : "Ready",
                    },
                    {
                      target: "Jetpack Compose",
                      file: "ToneTheme.kt",
                      status: isZh ? "已就绪" : "Ready",
                    },
                    {
                      target: isZh ? "微信小程序" : "WeChat Mini Program",
                      file: "tone.wxss",
                      status: isZh ? "已就绪" : "Ready",
                    },
                  ].map((row) => (
                    <div key={row.file} className="flex items-center justify-between gap-4 py-3.5">
                      <div className="min-w-0 space-y-0.5">
                        <div
                          style={{ fontSize: "var(--tone-text-base)" }}
                          className="font-medium text-[var(--tone-ink)]"
                        >
                          {row.target}
                        </div>
                        <div
                          style={{
                            fontFamily: "var(--tone-font-mono)",
                            fontSize: "var(--tone-text-sm)",
                          }}
                          className="text-[var(--tone-ink-muted)]"
                        >
                          {row.file}
                        </div>
                      </div>
                      <ToneBadge tone="success">{row.status}</ToneBadge>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                  <ToneBreakdownBar
                    locale={activeLocale}
                    title={isZh ? "门禁校验项分布" : "Release Gate Breakdown"}
                    segments={[
                      {
                        id: "contrast",
                        label: isZh ? "对比度" : "Contrast",
                        value: 44,
                        colorVar: "var(--tone-chart-1)",
                      },
                      {
                        id: "tokens",
                        label: isZh ? "语义令牌" : "Tokens",
                        value: 32,
                        colorVar: "var(--tone-chart-2)",
                      },
                      {
                        id: "a11y",
                        label: isZh ? "无障碍" : "A11y",
                        value: 24,
                        colorVar: "var(--tone-chart-3)",
                      },
                    ]}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border)] pt-4">
                    <span
                      style={{ fontSize: "var(--tone-text-caption)" }}
                      className="text-[var(--tone-ink-secondary)]"
                    >
                      {isZh ? "全部门禁校验已通过" : "All release gate checks passed"}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontSize: "var(--tone-text-sm)",
                      }}
                      className="tone-tabular text-[var(--tone-ink-muted)]"
                    >
                      v1.3.0 · 100%
                    </span>
                  </div>
                </div>
              )}
            </ToneTransitionPanel>
          </div>
        </div>
      </ToneEditorialSection>

      {/* 3. Unified Module Distribution Section (Single H2 + Maintainers & Tabular KPIs) */}
      <ToneEditorialSection
        ref={distributionSectionRef}
        locale={activeLocale}
        maxWidth={portalMaxWidth}
        layout="stacked"
      >
        <div className="space-y-6">
          <div className="flex flex-col gap-6 border-b border-[var(--tone-border)] pb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
            <div className="min-w-0 space-y-3">
              <h2
                lang={activeLocale}
                style={{ fontSize: "var(--tone-text-2xl)" }}
                className="tone-display-heading text-[var(--tone-ink)]"
              >
                {isZh ? "模块分发" : "Distribution"}
              </h2>
              <div className="inline-flex flex-wrap items-center gap-2.5">
                <ToneAvatarGroup items={activeMaintainers} max={5} size="sm" />
                <span
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="tone-tabular font-medium text-[var(--tone-ink-muted)]"
                >
                  {isZh
                    ? `${formatToneNumber(activeMaintainers.length, { locale: activeLocale })} 位核心维护者`
                    : `${formatToneNumber(activeMaintainers.length, { locale: activeLocale })} core maintainers`}
                </span>
              </div>
            </div>

            <dl className="grid shrink-0 grid-cols-2 gap-x-6 gap-y-4 sm:flex sm:flex-wrap sm:items-end sm:gap-0 sm:divide-x sm:divide-[var(--tone-border)]">
              {distributionStats.map((stat, idx) => (
                <div
                  key={stat.id}
                  className={toneCn(
                    "min-w-0",
                    idx > 0 ? "sm:ps-6" : "",
                    idx < distributionStats.length - 1 ? "sm:pe-6" : ""
                  )}
                >
                  <dt
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="font-medium text-[var(--tone-ink-muted)]"
                  >
                    {stat.label}
                  </dt>
                  <dd className="mt-1 flex items-baseline gap-1.5">
                    <span
                      style={{
                        fontFamily: "var(--tone-font-sans)",
                        fontSize: "var(--tone-text-2xl)",
                      }}
                      className="tone-tabular leading-none font-semibold tracking-[-0.03em] text-[var(--tone-ink)]"
                    >
                      {stat.value}
                    </span>
                    {stat.delta && (
                      <span
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="tone-tabular font-medium text-[var(--tone-success-ink)]"
                      >
                        {stat.delta}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <ToneDirectoryBar
            locale={activeLocale}
            value={category}
            onValueChange={setCategory}
            query={query}
            onQueryChange={setQuery}
            resultCount={filteredEntries.length}
            searchPlaceholder={isZh ? "搜索包名或版本..." : "Search packages or versions..."}
            chips={[
              { value: "all", label: isZh ? "全部" : "All", count: counts.all },
              { value: "core", label: isZh ? "核心" : "Core", count: counts.core },
              { value: "native", label: isZh ? "原生" : "Native", count: counts.native },
              { value: "tooling", label: isZh ? "工具" : "Tooling", count: counts.tooling },
            ]}
          />

          {filteredEntries.length === 0 ? (
            <div
              style={{ fontSize: "var(--tone-text-caption)" }}
              className="border-y border-[var(--tone-border)] py-10 text-center text-[var(--tone-ink-muted)]"
            >
              {isZh ? "没有匹配的发布包" : "No matching packages"}
            </div>
          ) : (
            <ul className="divide-y divide-[var(--tone-border)] border-y border-[var(--tone-border)]">
              {filteredEntries.map((entry) => {
                const isSelected = selectedEntryId === entry.id;
                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => {
                        setSelectedEntryId(entry.id);
                        triggerToneHaptic("selection");
                        triggerToneSound("tick");
                      }}
                      className={toneCn(
                        "tone-focus tone-tap-highlight-none flex min-h-[56px] w-full cursor-pointer flex-col gap-2 px-3 py-3.5 text-start transition-colors duration-[var(--tone-dur-micro)] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-4",
                        isSelected
                          ? "bg-[var(--tone-bg-selected)]"
                          : "hover:bg-[var(--tone-bg-hover)]"
                      )}
                    >
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            style={{ fontSize: "var(--tone-text-base)" }}
                            className="font-medium tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
                          >
                            {isZh ? entry.titleZh : entry.titleEn}
                          </span>
                          <ToneBadge tone="neutral" className="tone-tabular font-mono">
                            {entry.version}
                          </ToneBadge>
                        </div>
                        <p
                          style={{
                            fontSize: "var(--tone-text-caption)",
                            lineHeight: "var(--tone-leading-normal)",
                          }}
                          className="text-[var(--tone-ink-muted)]"
                        >
                          {isZh ? entry.descZh : entry.descEn}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <span
                          style={{ fontSize: "var(--tone-text-sm)" }}
                          className="tone-tabular font-medium text-[var(--tone-ink-secondary)]"
                        >
                          {formatToneNumber(entry.downloads, {
                            locale: activeLocale,
                            compact: true,
                          })}
                          /{isZh ? "月" : "mo"}
                        </span>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          <div className="pt-2">
            <ToneBreakdownBar
              locale={activeLocale}
              title={isZh ? "各切片月度下载占比" : "Monthly Install Breakdown"}
              segments={[
                {
                  id: "seg-core",
                  label: isZh ? "核心切片" : "Core Slices",
                  value: 77800,
                  colorVar: "var(--tone-chart-1)",
                },
                {
                  id: "seg-tooling",
                  label: "MCP / CLI",
                  value: 34100,
                  colorVar: "var(--tone-chart-2)",
                },
                {
                  id: "seg-swiftui",
                  label: "SwiftUI",
                  value: 18900,
                  colorVar: "var(--tone-chart-3)",
                },
                {
                  id: "seg-compose",
                  label: "Compose",
                  value: 15400,
                  colorVar: "var(--tone-border-strong)",
                },
              ]}
            />
          </div>
        </div>
      </ToneEditorialSection>

      {/* 4. Deduplicated Quick Links (Balanced 2x2 Grid, Uniform Quiet Icons, Zero Arrows) */}
      <ToneEditorialSection
        ref={resourcesSectionRef}
        locale={activeLocale}
        maxWidth={portalMaxWidth}
        layout="stacked"
        title={isZh ? "规范与入口" : "Specs & Resources"}
        description={
          isZh
            ? "查阅架构规范、排版标尺、CLI 安装方式与原生导出资产。"
            : "Explore architecture specs, typography tokens, CLI installation, and native exports."
        }
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {resourceItems.map((item) => {
            const isSelected = activeResource === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setActiveResource(item.id);
                  triggerToneHaptic("selection");
                  triggerToneSound("tick");
                }}
                className={toneCn(
                  "tone-focus tone-tap-highlight-none flex h-full w-full cursor-pointer flex-col justify-between gap-4 rounded-[var(--tone-radius-lg)] border p-5 text-start transition-colors duration-[var(--tone-dur-micro)]",
                  isSelected
                    ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)]"
                    : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-subtle)]"
                )}
              >
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]">
                    <ToneIcon icon={item.icon} size="md" />
                  </span>
                  <div className="min-w-0 space-y-1">
                    <div
                      style={{ fontSize: "var(--tone-text-base)" }}
                      className="font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
                    >
                      {item.title}
                    </div>
                    <p
                      style={{
                        fontSize: "var(--tone-text-caption)",
                        lineHeight: "var(--tone-leading-normal)",
                      }}
                      className="text-[var(--tone-ink-muted)]"
                    >
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-3">
                  <span
                    style={{
                      fontFamily: "var(--tone-font-mono)",
                      fontSize: "var(--tone-text-sm)",
                    }}
                    className="truncate text-[var(--tone-ink-muted)]"
                  >
                    {item.meta}
                  </span>
                  {isSelected && (
                    <ToneBadge tone="neutral">{isZh ? "已选中" : "Selected"}</ToneBadge>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </ToneEditorialSection>
    </RootTag>
  );
}
