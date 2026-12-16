import { Link } from "@tanstack/react-router";
import { TONE_TOTAL_AUDIT_RULE_COUNT, TONE_UI_DISPLAY_VERSION } from "@tonenote/core";
import { ArrowRight, Blocks, Cpu, ExternalLink, FileCode2, Heart, Layers } from "lucide-react";
import * as React from "react";
import { COMPONENT_CATALOG_INDEX } from "@/components/docs/catalog-index";
import { column } from "@/components/site/frame";
import { getSiteMessages, pickLocalized } from "@/lib/i18n";
import { getLocalizedComparisonsRoute, getLocalizedShowcaseRoute } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

interface AcknowledgmentItem {
  readonly name: string;
  readonly license: string;
  readonly href: string;
  readonly roleZh: string;
  readonly roleEn: string;
  readonly creditZh: string;
  readonly creditEn: string;
}

const ACKNOWLEDGMENTS: readonly AcknowledgmentItem[] = [
  {
    name: "Oil UI",
    license: "MIT",
    href: "https://github.com/oil-oil/oil-ui",
    roleZh: "AI 验收工具链、动效安检与盲审协议借鉴",
    roleEn: "CDP verification, motion safety, blind review & open-source trust inspiration",
    creditZh:
      "深度借鉴其零 Playwright 原生 Node 22+ CDP 浏览器引擎、命中栈对比度与运行时 DOM 视觉卫士、纯事故导向动效安检（oil-motion-effect）、解析弹簧数学单源与 WAAPI 原语、离线单文件对比器、三文件盲审隔离协议、.tone/ 工作区自动隔离、非阻塞安全更新状态机与诚实横向对比文档范式。",
    creditEn:
      "Inspired our zero-Playwright Node 22+ CDP engine, hit-stack contrast & runtime visual DOM guards, pure-accident motion audit (oil-motion-effect), analytical spring math & zero-dep WAAPI primitives, offline single-file comparator, 3-file blind review isolation, .tone/ workspace hygiene, safe non-blocking update checks, and honest competitor comparison format.",
  },
  {
    name: "Base UI",
    license: "MIT",
    href: "https://base-ui.com",
    roleZh: "React 19 无障碍交互原语底座",
    roleEn: "Accessible headless React 19 primitives",
    creditZh:
      "Tone UI React 19 完整层的底层交互状态机、键盘无障碍、render 多态渲染与 data-state 生命周期均直接构筑于 @base-ui/react 之上。",
    creditEn:
      "Powers Tone UI's React 19 full tier — accessible interaction state machines, keyboard navigation, render polymorphism, and data-state lifecycles.",
  },
  {
    name: "shadcn/ui & shadcn-vue",
    license: "MIT",
    href: "https://ui.shadcn.com",
    roleZh: "开放源码拷贝与 Registry v3 分发协议",
    roleEn: "Open copy-paste component ownership & Registry v3 protocol",
    creditZh:
      "采用其开放式 shadcn v3 / shadcn-vue Registry 协议与 @tone 命名空间，让组件源码完全归属用户项目而非黑盒依赖。",
    creditEn:
      "Provides the open shadcn v3 & shadcn-vue Registry schema and @tone namespace model so every installed component is owned directly by the consumer repo.",
  },
  {
    name: "components.build",
    license: "Spec",
    href: "https://www.components.build",
    roleZh: "现代组件工程契约参考",
    roleEn: "Modern component engineering specification",
    creditZh:
      "吸收其组合优先、data-slot / data-state 契约、受控与非受控双模式、样式优先级合并（toneCn）与 TypeScript 属性透传规范，并沉淀为 /system/component-architecture。",
    creditEn:
      "Informed our compound composition rules, data-slot/data-state contracts, controllable state patterns, toneCn styling precedence, and TypeScript prop forwarding documented in /system/component-architecture.",
  },
  {
    name: "Radix Colors",
    license: "MIT",
    href: "https://www.radix-ui.com/colors",
    roleZh: "Radix Sand 暖中性色阶基础",
    roleEn: "Radix Sand warm-neutral foundation",
    creditZh:
      "Tone UI 90/9/1 暖沙画布（#F7F7F5 亮底 / #111110 暖炭暗底）的感知均匀中性阶梯受 Radix Sand 色系启发并做了双模对比度校准。",
    creditEn:
      "Inspired the perceptually calibrated warm-neutral Radix Sand luminance ladder behind Tone UI's 90/9/1 Light (#F7F7F5) and Warm Obsidian Dark (#111110) surfaces.",
  },
  {
    name: "Apple HIG · Emil Kowalski · Rauno Freiberg",
    license: "Design Craft",
    href: "https://developer.apple.com/design/human-interface-guidelines",
    roleZh: "几何曲率、系统规范架构与高速克制动效哲学",
    roleEn: "Squircle geometry, spec taxonomy & calm high-speed motion craft",
    creditZh:
      "40 项单主题设计系统信息架构、Apple G² 连续曲率、同心圆角、浮层玻璃光学层次与系统无障碍降级受 Apple HIG 启发；<=250ms 高速克制节奏、加速退场与非对称按压触感致敬 Emil Kowalski 与 Rauno Freiberg 的交互实践。",
    creditEn:
      "Apple HIG inspired our 40-topic specification architecture, G² squircles, concentric radii, overlay glass optics, and system a11y fallbacks; our <=250ms speed-first pacing, accelerating exits, and tactile press ergonomics build on the craft of Emil Kowalski and Rauno Freiberg.",
  },
  {
    name: "Vercel json-render · skills.sh · Impeccable",
    license: "Apache-2.0 / MIT",
    href: "https://github.com/vercel-labs/json-render",
    roleZh: "受约束生成式 UI、Agent Skill 分发与反 slop 基准",
    roleEn: "Constrained GenUI, Agent Skill distribution & anti-slop benchmarks",
    creditZh:
      "受约束扁平元素表 + RFC 6902 JSONL 流式渲染范式致敬 Vercel json-render；跨宿主 skills/<name>/SKILL.md 与 /.well-known/skills 分发对接 skills.sh 规范；反 AI 味精修基准参考 Impeccable。",
    creditEn:
      "Our Flat Element Map + RFC 6902 streaming GenUI model honors Vercel json-render; cross-host skill discovery follows skills.sh / .well-known/skills; style-agnostic anti-slop review benchmarks reference Impeccable.",
  },
  {
    name: "Open Standards & Ecosystem",
    license: "MIT / ISC / OFL",
    href: "https://www.designtokens.org",
    roleZh: "开放协议、图标与旗舰开源字体生态",
    roleEn: "Open protocols, icons & open-source typography ecosystem",
    creditZh:
      "感谢 W3C DTCG 2025.10、W3C WebMCP、Google A2UI 1.0、AG-UI、OpenUI，以及 Tailwind CSS v4、Motion、TanStack、Lucide（1.5px 线性图标）与 Instrument Sans / Inter / IBM Plex Mono / MiSans VF / HarmonyOS Sans / OPPO Sans 4.0 字体作者。",
    creditEn:
      "Built in alignment with W3C DTCG 2025.10, W3C WebMCP, Google A2UI 1.0, AG-UI, and OpenUI — powered by Tailwind CSS v4, Motion, TanStack, Lucide (1.5px stroke icons), and Instrument Sans, Inter, IBM Plex Mono, MiSans VF, HarmonyOS Sans, and OPPO Sans 4.0.",
  },
];

export function AboutPage() {
  const { locale } = useGallery();
  const isZh = locale === "zh" || locale === "zh-tw";
  const messages = getSiteMessages(locale);

  React.useEffect(() => {
    document.title = messages.about.pageTitle;
  }, [messages.about.pageTitle]);

  const architectureGroups = [
    {
      icon: Blocks,
      title: messages.about.coreTitle,
      rows: [
        { k: messages.about.webCore, v: "CSS @layer · Pure TS" },
        { k: messages.about.adapters, v: "React · Vue · HTML · 6 Native" },
        {
          k: messages.about.layeredCatalog,
          v: `L0–L4 · ${COMPONENT_CATALOG_INDEX.length}`,
        },
      ],
    },
    {
      icon: Layers,
      title: messages.about.visualTitle,
      rows: [
        { k: messages.about.css, v: "Tailwind CSS v4 · WAAPI" },
        {
          k: messages.about.color,
          v: "Sand 90/9/1 · Apple G²",
        },
        {
          k: messages.about.typography,
          v: "Inter · MiSans / HarmonyOS / OPPO",
        },
      ],
    },
    {
      icon: Cpu,
      title: messages.about.forAiTitle,
      rows: [
        { k: "Agent Skill", v: `L0–L3 · ${TONE_TOTAL_AUDIT_RULE_COUNT} Rules · CDP` },
        {
          k: "GenUI 2.0",
          v: "58 Comps · OpenUI / AG-UI / A2UI",
        },
        {
          k: messages.about.componentIndex,
          v: "llms.txt · audit-rules.json",
        },
        { k: messages.about.license, v: `MIT · ${TONE_UI_DISPLAY_VERSION}` },
      ],
    },
  ] as const;

  const endpoints = [
    {
      label: messages.about.agentSkill,
      path: "/packs/tone/SKILL.md",
      href: "/packs/tone/SKILL.md",
    },
    {
      label: messages.about.componentIndex,
      path: "/r/tone/llms.txt",
      href: "/r/tone/llms.txt",
    },
    {
      label: pickLocalized(locale, {
        zh: "GenUI 架构指南",
        en: "GenUI L2 Guide",
        ja: "GenUI L2 ガイド",
        "zh-tw": "GenUI 架構指南",
        ko: "GenUI L2 가이드",
        fr: "Guide GenUI L2",
        de: "GenUI L2-Leitfaden",
        es: "Guía GenUI L2",
        pt: "Guia GenUI L2",
        ar: "دليل GenUI L2",
      }),
      path: "/r/tone/guides/genui.md",
      href: "/r/tone/guides/genui.md",
    },
    {
      label: pickLocalized(locale, {
        zh: "生成式 UI 目录 (58)",
        en: "GenUI Catalog (58)",
        ja: "GenUI カタログ (58)",
        "zh-tw": "生成式 UI 目錄 (58)",
        ko: "GenUI 카탈로그 (58)",
        fr: "Catalogue GenUI (58)",
        de: "GenUI-Katalog (58)",
        es: "Catálogo GenUI (58)",
        pt: "Catálogo GenUI (58)",
        ar: "فهرس GenUI ‏(58)",
      }),
      path: "/r/tone/catalog.json",
      href: "/r/tone/catalog.json",
    },
    {
      label: pickLocalized(locale, {
        zh: "OpenUI 组件清单",
        en: "OpenUI Library",
        ja: "OpenUI ライブラリ",
        "zh-tw": "OpenUI 元件清單",
        ko: "OpenUI 라이브러리",
        fr: "Bibliothèque OpenUI",
        de: "OpenUI-Bibliothek",
        es: "Biblioteca OpenUI",
        pt: "Biblioteca OpenUI",
        ar: "مكتبة OpenUI",
      }),
      path: "/r/tone/openui-library.json",
      href: "/r/tone/openui-library.json",
    },
    {
      label: messages.about.designGuide,
      path: "/packs/tone/DESIGN.md",
      href: "/packs/tone/DESIGN.md",
    },
    {
      label: messages.about.pureCssCore,
      path: "/packs/tone/tone.css",
      href: "/packs/tone/tone.css",
    },
    {
      label: "Vue 3 Registry",
      path: "/r/tone-vue/registry.json",
      href: "/r/tone-vue/registry.json",
    },
    {
      label: messages.about.domContracts,
      path: "/r/tone/contracts.json",
      href: "/r/tone/contracts.json",
    },
    {
      label: messages.about.githubSource,
      path: "realchendahuang/tonenote",
      href: "https://github.com/realchendahuang/tonenote",
    },
    {
      label: messages.about.blogHome,
      path: "chendahuang.com",
      href: "https://chendahuang.com",
    },
  ] as const;

  return (
    <main className={`${column} tone-vt-main flex-1 px-6 py-10 sm:px-10 md:py-14`}>
      <div className="mx-auto max-w-4xl space-y-12">
        {/* Clean Two-Column Header */}
        <section className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--tone-border)] pb-7">
          <h1 className="tone-display-heading text-[36px] text-[var(--tone-ink)] sm:text-[42px]">
            {messages.about.heading}
          </h1>

          <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-1.5 font-mono text-[13px] font-medium text-[var(--tone-ink)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]">
            <Layers
              aria-hidden="true"
              className="size-3.5 text-[var(--tone-ink-muted)]"
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
            <span className="tone-tabular">{TONE_UI_DISPLAY_VERSION}</span>
            <span aria-hidden="true" className="text-[var(--tone-border-strong)] select-none">
              ·
            </span>
            <span>MIT</span>
          </span>
        </section>

        {/* Structured 3-Column Architecture Specification */}
        <section className="space-y-4">
          <h2 className="text-[18px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[20px]">
            {messages.about.architectureHeading}
          </h2>
          <div className="grid gap-4 lg:grid-cols-3">
            {architectureGroups.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  className="flex flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]"
                >
                  <div className="flex items-center gap-2.5 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-5 py-3.5">
                    <Icon
                      className="size-4 text-[var(--tone-ink-muted)]"
                      strokeWidth={1.5}
                      absoluteStrokeWidth
                    />
                    <h3 className="text-[14px] font-semibold text-[var(--tone-ink)]">
                      {group.title}
                    </h3>
                  </div>
                  <dl className="divide-y divide-[var(--tone-border-subtle)] px-5 py-1">
                    {group.rows.map((row) => (
                      <div
                        key={row.k}
                        className="flex items-baseline justify-between gap-3 py-3 text-[14px]"
                      >
                        <dt className="shrink-0 whitespace-nowrap text-[var(--tone-ink-muted)]">
                          {row.k}
                        </dt>
                        <dd className="tone-tabular min-w-0 text-right font-mono text-[13px] font-medium [overflow-wrap:anywhere] text-[var(--tone-ink)]">
                          {row.v}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              );
            })}
          </div>
        </section>

        {/* Acknowledgments & Open-Source Inspirations */}
        <section id="acknowledgments" className="space-y-4">
          <div className="flex items-center gap-2.5">
            <Heart
              aria-hidden="true"
              className="size-4 text-[var(--tone-ink-muted)]"
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
            <h2 className="text-[18px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[20px]">
              {pickLocalized(locale, {
                zh: "致谢与灵感来源",
                en: "Acknowledgments",
                ja: "謝辞・参考プロジェクト",
                "zh-tw": "致謝與靈感來源",
                ko: "감사의 글 및 참고 프로젝트",
                fr: "Remerciements",
                de: "Danksagungen",
                es: "Agradecimientos",
                pt: "Agradecimentos",
                ar: "شكر وتقدير",
              })}
            </h2>
          </div>

          <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]">
            {ACKNOWLEDGMENTS.map((item) => (
              <div
                key={item.name}
                className="flex flex-col gap-1.5 px-5 py-4 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-subtle)]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[14.5px] font-semibold text-[var(--tone-ink)] underline decoration-[var(--tone-border-strong)] underline-offset-4 transition-colors duration-[var(--tone-dur-micro)] hover:decoration-[var(--tone-ink)]"
                    >
                      <span>{item.name}</span>
                      <ExternalLink
                        aria-hidden="true"
                        className="size-3 text-[var(--tone-ink-muted)]"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                      />
                    </a>
                    <span className="text-[13.5px] font-medium text-[var(--tone-ink-secondary)]">
                      {isZh ? item.roleZh : item.roleEn}
                    </span>
                  </div>
                  <span className="font-mono text-[12px] text-[var(--tone-ink-muted)]">
                    {item.license}
                  </span>
                </div>
                <p className="text-[14px] leading-[1.65] text-[var(--tone-ink-secondary)]">
                  {isZh ? item.creditZh : item.creditEn}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* AI-Native Context Files */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <FileCode2
              className="size-4 text-[var(--tone-ink-muted)]"
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
            <h2 className="text-[18px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[20px]">
              {pickLocalized(locale, {
                zh: "常用链接",
                en: "Links",
                ja: "リンク",
                "zh-tw": "常用連結",
                ko: "주요 링크",
                fr: "Liens",
                de: "Links",
                es: "Enlaces",
                pt: "Links",
                ar: "الروابط",
              })}
            </h2>
          </div>
          <div className="grid gap-px overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-border-subtle)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)] sm:grid-cols-2">
            <Link
              to={getLocalizedShowcaseRoute(locale)}
              className="tone-focus group flex items-center justify-between gap-3 bg-[var(--tone-bg-surface)] px-5 py-4 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] sm:col-span-2"
            >
              <div className="min-w-0 space-y-0.5">
                <span className="block text-[14px] font-medium text-[var(--tone-ink)]">
                  {messages.nav.showcase}
                </span>
                <span className="block truncate font-mono text-[13px] text-[var(--tone-ink-muted)]">
                  {getLocalizedShowcaseRoute(locale)}
                </span>
              </div>
              <ArrowRight
                className="tone-rtl-flip size-4 shrink-0 text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
            </Link>
            <Link
              to={getLocalizedComparisonsRoute(locale)}
              className="tone-focus group flex items-center justify-between gap-3 bg-[var(--tone-bg-surface)] px-5 py-4 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] sm:col-span-2"
            >
              <div className="min-w-0 space-y-0.5">
                <span className="block text-[14px] font-medium text-[var(--tone-ink)]">
                  {pickLocalized(locale, {
                    zh: "双赛道客观横向对比（设计系统 5 家 + GenUI 运行时 5 家）",
                    en: "Objective Dual-Track Comparisons (5 Design Systems + 5 GenUI Runtimes)",
                    ja: "2 軸の客観比較（デザインシステム 5 選 + GenUI ランタイム 5 選）",
                    "zh-tw": "雙賽道客觀橫向比較（設計系統 5 家 + GenUI 執行環境 5 家）",
                    ko: "듀얼 트랙 객관적 비교 (디자인 시스템 5종 + GenUI 런타임 5종)",
                    fr: "Comparatifs objectifs (5 Design Systems + 5 Runtimes GenUI)",
                    de: "Objektiver Doppel-Vergleich (5 Designsysteme + 5 GenUI-Runtimes)",
                    es: "Comparativa objetiva (5 sistemas de diseño + 5 runtimes GenUI)",
                    pt: "Comparativo objetivo (5 design systems + 5 runtimes GenUI)",
                    ar: "مقارنة موضوعية ثنائية المسار (5 أنظمة تصميم + 5 بيئات تشغيل GenUI)",
                  })}
                </span>
                <span className="block truncate font-mono text-[13px] text-[var(--tone-ink-muted)]">
                  {getLocalizedComparisonsRoute(locale)}
                </span>
              </div>
              <ArrowRight
                className="tone-rtl-flip size-4 shrink-0 text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
            </Link>
            {endpoints.map((ep) => (
              <a
                key={ep.path}
                href={ep.href}
                target="_blank"
                rel="noreferrer"
                className="tone-focus group flex items-center justify-between gap-3 bg-[var(--tone-bg-surface)] px-5 py-4 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
              >
                <div className="min-w-0 space-y-0.5">
                  <span className="block text-[14px] font-medium text-[var(--tone-ink)]">
                    {ep.label}
                  </span>
                  <span className="block truncate font-mono text-[13px] text-[var(--tone-ink-muted)]">
                    {ep.path}
                  </span>
                </div>
                <ExternalLink
                  className="size-4 shrink-0 text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
