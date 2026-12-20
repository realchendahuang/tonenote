import { Link } from "@tanstack/react-router";
import { TONE_UI_DISPLAY_VERSION } from "@tonenote/core";
import { ArrowRight, ExternalLink, LayoutGrid, Scale } from "lucide-react";
import * as React from "react";
import {
  CONTENT_OVERVIEW_COL,
  CONTENT_SIDEBAR_NAV,
  CONTENT_SIDEBAR_ROW,
  ContentPageHeader,
  ContentShell,
} from "@/components/site/content-shell";
import { ACKNOWLEDGMENTS } from "@/data/acknowledgments-i18n";
import { getSiteMessages, pickLocalized } from "@/lib/i18n";
import { getLocalizedComparisonsRoute, getLocalizedShowcaseRoute } from "@/lib/locale-url";
import { preloadRouteSection } from "@/routes/route-loaders";
import { useGallery } from "@/state/gallery-store";

export function AboutPage() {
  const { locale } = useGallery();
  const messages = getSiteMessages(locale);

  React.useEffect(() => {
    document.title = messages.about.pageTitle;
  }, [messages.about.pageTitle]);

  const architectureGroups = [
    {
      title: messages.about.coreTitle,
      rows: [
        { k: messages.about.webCore, v: "CSS @layer · Pure TS" },
        { k: messages.about.adapters, v: "React · Vue · HTML · 6 Native" },
        {
          k: messages.about.layeredCatalog,
          v: "L0–L4 · Registry",
        },
      ],
    },
    {
      title: messages.about.visualTitle,
      rows: [
        { k: messages.about.css, v: "Tailwind CSS v4 · WAAPI" },
        {
          k: messages.about.color,
          v: "Neutral 90/9/1 · Apple G²",
        },
        {
          k: messages.about.typography,
          v: "Inter · MiSans / HarmonyOS / OPPO",
        },
      ],
    },
    {
      title: messages.about.forAiTitle,
      rows: [
        { k: "Agent Skill", v: "L0–L3 · CDP · handoff" },
        {
          k: "GenUI 2.0",
          v: "OpenUI / AG-UI / A2UI",
        },
        {
          k: messages.about.componentIndex,
          v: "start.md · retrieval-map.json · multi-agent",
        },
      ],
    },
  ] as const;

  const internalLinks = [
    {
      label: messages.nav.showcase,
      path: getLocalizedShowcaseRoute(locale),
      to: getLocalizedShowcaseRoute(locale),
      section: "showcase" as const,
    },
    {
      label: messages.nav.comparisons,
      path: getLocalizedComparisonsRoute(locale),
      to: getLocalizedComparisonsRoute(locale),
      section: "comparisons" as const,
    },
  ] as const;

  const endpoints = [
    {
      label: pickLocalized(locale, {
        zh: "AI L0 入口",
        en: "AI L0 Entry",
        ja: "AI L0 エントリー",
        "zh-tw": "AI L0 入口",
        ko: "AI L0 진입점",
        fr: "Entrée AI L0",
        de: "AI-L0-Einstieg",
        es: "Entrada AI L0",
        pt: "Entrada AI L0",
        ar: "مدخل AI L0",
      }),
      path: "/r/tone/start.md",
      href: "/r/tone/start.md",
    },
    {
      label: pickLocalized(locale, {
        zh: "AI 检索地图",
        en: "AI Retrieval Map",
        ja: "AI 取得マップ",
        "zh-tw": "AI 檢索地圖",
        ko: "AI 검색 맵",
        fr: "Carte de récupération AI",
        de: "AI-Abrufkarte",
        es: "Mapa de recuperación AI",
        pt: "Mapa de recuperação AI",
        ar: "خريطة استرجاع AI",
      }),
      path: "/r/tone/retrieval-map.json",
      href: "/r/tone/retrieval-map.json",
    },
    {
      label: messages.about.agentSkill,
      path: "/packs/tone/SKILL.md",
      href: "/packs/tone/SKILL.md",
    },
    {
      label: pickLocalized(locale, {
        zh: "多 Agent 协作协议",
        en: "Multi-Agent Protocol",
        ja: "マルチエージェント規約",
        "zh-tw": "多 Agent 協作協議",
        ko: "멀티 에이전트 프로토콜",
        fr: "Protocole multi-agents",
        de: "Multi-Agent-Protokoll",
        es: "Protocolo multiagente",
        pt: "Protocolo multiagente",
        ar: "بروتوكول الوكلاء المتعددين",
      }),
      path: "/r/tone/guides/multi-agent.md",
      href: "/r/tone/guides/multi-agent.md",
    },
    {
      label: "llms.txt",
      path: "/llms.txt",
      href: "/llms.txt",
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
        zh: "生成式 UI 目录",
        en: "GenUI Catalog",
        ja: "GenUI カタログ",
        "zh-tw": "生成式 UI 目錄",
        ko: "GenUI 카탈로그",
        fr: "Catalogue GenUI",
        de: "GenUI-Katalog",
        es: "Catálogo GenUI",
        pt: "Catálogo GenUI",
        ar: "فهرس GenUI",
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
  ] as const;

  const acknowledgmentsLabel = pickLocalized(locale, {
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
  });
  const linksLabel = pickLocalized(locale, {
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
  });

  const [activeSection, setActiveSection] = React.useState<string>("architecture");

  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const ids = ["architecture", "acknowledgments", "links"];
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActiveSection(hit.target.id);
      },
      { rootMargin: "-88px 0px -60% 0px" }
    );
    for (const el of els) io.observe(el);
    return () => io.disconnect();
  }, []);

  const sectionLinks = [
    { id: "architecture", label: messages.about.architectureHeading },
    { id: "acknowledgments", label: acknowledgmentsLabel },
    { id: "links", label: linksLabel },
  ] as const;

  const sidebar = (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      <nav aria-label={messages.about.heading} className={CONTENT_SIDEBAR_NAV}>
        <div className="flex flex-col gap-0.5">
          {sectionLinks.map((sec) => {
            const active = activeSection === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                onClick={() => setActiveSection(sec.id)}
                aria-current={active ? "location" : undefined}
                className={CONTENT_SIDEBAR_ROW(active)}
              >
                <span className="min-w-0 flex-1 truncate">{sec.label}</span>
              </a>
            );
          })}
        </div>

        <div className="mt-2 flex flex-col gap-0.5 border-t border-[var(--tone-border-subtle)] pt-3">
          {internalLinks.map((item) => {
            const Icon = item.section === "showcase" ? LayoutGrid : Scale;
            return (
              <Link
                key={item.path}
                to={item.to}
                onMouseEnter={() => preloadRouteSection(item.section, locale)}
                onFocus={() => preloadRouteSection(item.section, locale)}
                className={CONTENT_SIDEBAR_ROW(false)}
              >
                <Icon
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );

  return (
    <ContentShell sidebar={sidebar}>
      <article className={CONTENT_OVERVIEW_COL}>
        <ContentPageHeader
          title={messages.about.heading}
          actions={
            <span
              dir="ltr"
              className="tone-tabular shrink-0 pb-1 font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]"
            >
              {TONE_UI_DISPLAY_VERSION} · MIT
            </span>
          }
        />

        <div className="space-y-11 pt-1 pb-12">
          {/* Structured 3-Column Hairline Architecture Specification */}
          <section
            id="architecture"
            className="scroll-mt-[calc(4.5rem+var(--tone-safe-top))] space-y-4"
          >
            <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[length:calc(20px*var(--tone-font-scale,1))]">
              {messages.about.architectureHeading}
            </h2>
            <div className="grid gap-8 lg:grid-cols-3">
              {architectureGroups.map((group) => (
                <div key={group.title} className="space-y-2.5">
                  <h3 className="text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                    {group.title}
                  </h3>
                  <dl className="divide-y divide-[var(--tone-border-subtle)] border-y border-[var(--tone-border-subtle)]">
                    {group.rows.map((row) => (
                      <div key={row.k} className="flex flex-col gap-0.5 py-3">
                        <dt className="text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          {row.k}
                        </dt>
                        <dd
                          dir="ltr"
                          className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-medium break-words text-[var(--tone-ink)]"
                        >
                          {row.v}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </section>

          {/* Acknowledgments & Open-Source Inspirations */}
          <section
            id="acknowledgments"
            className="scroll-mt-[calc(4.5rem+var(--tone-safe-top))] space-y-4"
          >
            <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[length:calc(20px*var(--tone-font-scale,1))]">
              {acknowledgmentsLabel}
            </h2>

            <ul className="divide-y divide-[var(--tone-border-subtle)] border-y border-[var(--tone-border-subtle)]">
              {ACKNOWLEDGMENTS.map((item) => (
                <li key={item.name} className="flex flex-col gap-1.5 py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="tone-touch-target tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[length:calc(14.5px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)] underline decoration-[var(--tone-border-strong)] underline-offset-4 transition-colors duration-[var(--tone-dur-micro)] hover:decoration-[var(--tone-ink)]"
                      >
                        <span>{item.name}</span>
                        <ExternalLink
                          aria-hidden="true"
                          className="tone-rtl-flip size-3 text-[var(--tone-ink-muted)]"
                          strokeWidth={1.5}
                          absoluteStrokeWidth
                        />
                      </a>
                      <span className="text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)]">
                        {pickLocalized(locale, item.role)}
                      </span>
                    </div>
                    <span
                      dir="ltr"
                      className="tone-tabular font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]"
                    >
                      {item.license}
                    </span>
                  </div>
                  <p className="tone-tabular text-[length:calc(14px*var(--tone-font-scale,1))] leading-[1.65] text-[var(--tone-ink-secondary)]">
                    {pickLocalized(locale, item.credit)}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* AI-Native Context Files & Site Links */}
          <section id="links" className="scroll-mt-[calc(4.5rem+var(--tone-safe-top))] space-y-4">
            <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[length:calc(20px*var(--tone-font-scale,1))]">
              {linksLabel}
            </h2>

            <div className="grid border-t border-[var(--tone-border-subtle)] sm:grid-cols-2 sm:gap-x-8">
              {internalLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.to}
                  onMouseEnter={() => preloadRouteSection(item.section, locale)}
                  onFocus={() => preloadRouteSection(item.section, locale)}
                  className="tone-touch-target tone-focus group flex items-center justify-between gap-3 rounded-[var(--tone-radius-sm)] border-b border-[var(--tone-border-subtle)] px-2 py-3.5 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
                >
                  <div className="min-w-0 space-y-0.5">
                    <span className="block text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {item.label}
                    </span>
                    <span
                      dir="ltr"
                      className="block truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]"
                    >
                      {item.path}
                    </span>
                  </div>
                  <ArrowRight
                    aria-hidden="true"
                    className="tone-rtl-flip size-4 shrink-0 text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                  />
                </Link>
              ))}

              {endpoints.map((ep) => (
                <a
                  key={ep.path}
                  href={ep.href}
                  target="_blank"
                  rel="noreferrer"
                  className="tone-touch-target tone-focus group flex items-center justify-between gap-3 rounded-[var(--tone-radius-sm)] border-b border-[var(--tone-border-subtle)] px-2 py-3.5 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
                >
                  <div className="min-w-0 space-y-0.5">
                    <span className="block text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                      {ep.label}
                    </span>
                    <span
                      dir="ltr"
                      className="block truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]"
                    >
                      {ep.path}
                    </span>
                  </div>
                  <ExternalLink
                    aria-hidden="true"
                    className="tone-rtl-flip size-4 shrink-0 text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                  />
                </a>
              ))}
            </div>
          </section>
        </div>
      </article>
    </ContentShell>
  );
}
