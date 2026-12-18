import { Link } from "@tanstack/react-router";
import { TONE_TOTAL_AUDIT_RULE_COUNT, TONE_UI_DISPLAY_VERSION } from "@tonenote/core";
import { ArrowRight, Blocks, Cpu, ExternalLink, FileCode2, Heart, Layers } from "lucide-react";
import * as React from "react";
import { COMPONENT_CATALOG_INDEX } from "@/components/docs/catalog-index";
import { column } from "@/components/site/frame";
import { ACKNOWLEDGMENTS } from "@/data/acknowledgments-i18n";
import { getSiteMessages, pickLocalized } from "@/lib/i18n";
import { getLocalizedComparisonsRoute, getLocalizedShowcaseRoute } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

export function AboutPage() {
  const { locale } = useGallery();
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
          v: "59 Comps · OpenUI / AG-UI / A2UI",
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
        zh: "生成式 UI 目录 (59)",
        en: "GenUI Catalog (59)",
        ja: "GenUI カタログ (59)",
        "zh-tw": "生成式 UI 目錄 (59)",
        ko: "GenUI 카탈로그 (59)",
        fr: "Catalogue GenUI (59)",
        de: "GenUI-Katalog (59)",
        es: "Catálogo GenUI (59)",
        pt: "Catálogo GenUI (59)",
        ar: "فهرس GenUI ‏(59)",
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
          <h1 className="tone-display-heading text-[length:calc(36px*var(--tone-font-scale,1))] text-[var(--tone-ink)] sm:text-[length:calc(42px*var(--tone-font-scale,1))]">
            {messages.about.heading}
          </h1>

          <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-1.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]">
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
          <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[length:calc(20px*var(--tone-font-scale,1))]">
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
                    <h3 className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                      {group.title}
                    </h3>
                  </div>
                  <dl className="divide-y divide-[var(--tone-border-subtle)] px-5 py-1">
                    {group.rows.map((row) => (
                      <div
                        key={row.k}
                        className="flex items-baseline justify-between gap-3 py-3 text-[length:calc(14px*var(--tone-font-scale,1))]"
                      >
                        <dt className="shrink-0 whitespace-nowrap text-[var(--tone-ink-muted)]">
                          {row.k}
                        </dt>
                        <dd className="tone-tabular min-w-0 text-right font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium [overflow-wrap:anywhere] text-[var(--tone-ink)]">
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
            <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[length:calc(20px*var(--tone-font-scale,1))]">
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
                      className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)] underline decoration-[var(--tone-border-strong)] underline-offset-4 transition-colors duration-[var(--tone-dur-micro)] hover:decoration-[var(--tone-ink)]"
                    >
                      <span>{item.name}</span>
                      <ExternalLink
                        aria-hidden="true"
                        className="size-3 text-[var(--tone-ink-muted)]"
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                      />
                    </a>
                    <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]">
                      {pickLocalized(locale, item.role)}
                    </span>
                  </div>
                  <span className="font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {item.license}
                  </span>
                </div>
                <p className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.65] text-[var(--tone-ink-secondary)]">
                  {pickLocalized(locale, item.credit)}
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
            <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[length:calc(20px*var(--tone-font-scale,1))]">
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
                <span className="block text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {messages.nav.showcase}
                </span>
                <span className="block truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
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
                <span className="block text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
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
                <span className="block truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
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
                  <span className="block text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                    {ep.label}
                  </span>
                  <span className="block truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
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
