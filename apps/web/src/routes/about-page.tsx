import { TONE_UI_VERSION } from "@tonenote/core";
import { Blocks, Cpu, ExternalLink, FileCode2, Layers } from "lucide-react";
import * as React from "react";
import { COMPONENT_CATALOG_INDEX } from "@/components/docs/catalog-index";
import { column } from "@/components/site/frame";
import { useGallery } from "@/state/gallery-store";

const TONE_UI_DISPLAY_VERSION = `v${TONE_UI_VERSION.split(".").slice(0, 2).join(".")}`;

export function AboutPage() {
  const { locale } = useGallery();
  const isZh = locale === "zh";

  React.useEffect(() => {
    document.title = isZh ? "关于 ｜ Tone UI" : "About — Tone UI";
  }, [isZh]);

  const architectureGroups = [
    {
      icon: Blocks,
      title: isZh ? "跨框架底座" : "Framework-Agnostic Core",
      rows: [
        { k: isZh ? "纯 Web 内核" : "Web Core", v: "CSS @layer · Pure TS" },
        { k: isZh ? "多框架适配" : "Adapters", v: "React · Vue 3 · HTML" },
        {
          k: isZh ? "分层与目录" : "Layered Catalog",
          v: `L0–L4 · ${COMPONENT_CATALOG_INDEX.length}`,
        },
      ],
    },
    {
      icon: Layers,
      title: isZh ? "视觉与字体" : "Visual & Type",
      rows: [
        { k: isZh ? "样式引擎" : "CSS", v: "Tailwind CSS v4" },
        {
          k: isZh ? "色彩与圆角" : "Color",
          v: "Sand · Apple G²",
        },
        {
          k: isZh ? "字体" : "Typography",
          v: "Inter · MiSans / HarmonyOS / OPPO",
        },
      ],
    },
    {
      icon: Cpu,
      title: isZh ? "给 AI 用" : "For AI",
      rows: [
        { k: "Agent Skill", v: "SKILL.md" },
        {
          k: isZh ? "组件索引" : "Component Index",
          v: "llms.txt",
        },
        { k: isZh ? "开源协议" : "License", v: `MIT · ${TONE_UI_DISPLAY_VERSION}` },
      ],
    },
  ] as const;

  const endpoints = [
    {
      label: isZh ? "Skill 说明" : "Agent Skill",
      path: "/packs/tone/SKILL.md",
      href: "/packs/tone/SKILL.md",
    },
    {
      label: isZh ? "组件索引" : "Component Index",
      path: "/r/tone/llms.txt",
      href: "/r/tone/llms.txt",
    },
    {
      label: isZh ? "设计规范" : "Design Guide",
      path: "/packs/tone/DESIGN.md",
      href: "/packs/tone/DESIGN.md",
    },
    {
      label: isZh ? "纯 CSS 配方" : "Pure CSS Core",
      path: "/packs/tone/tone.css",
      href: "/packs/tone/tone.css",
    },
    {
      label: isZh ? "Vue 3 Registry" : "Vue 3 Registry",
      path: "/r/tone-vue/registry.json",
      href: "/r/tone-vue/registry.json",
    },
    {
      label: isZh ? "DOM 契约" : "DOM Contracts",
      path: "/r/tone/contracts.json",
      href: "/r/tone/contracts.json",
    },
    {
      label: isZh ? "GitHub 源码" : "GitHub",
      path: "realchendahuang/tonenote",
      href: "https://github.com/realchendahuang/tonenote",
    },
    {
      label: isZh ? "博客主页" : "Blog",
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
            {isZh ? "关于 Tone UI" : "About Tone UI"}
          </h1>

          <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-1.5 font-mono text-[13px] font-medium text-[var(--tone-ink)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-accent)]" />
            <span className="tone-tabular">{TONE_UI_DISPLAY_VERSION}</span>
            <span className="text-[var(--tone-border-strong)]">·</span>
            <span>MIT</span>
          </span>
        </section>

        {/* Structured 3-Column Architecture Specification */}
        <section className="space-y-4">
          <h2 className="text-[18px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[20px]">
            {isZh ? "架构" : "Architecture"}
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
                        <dd className="tone-tabular text-right font-mono text-[13px] font-medium whitespace-nowrap text-[var(--tone-ink)]">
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

        {/* AI-Native Context Files */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <FileCode2
              className="size-4 text-[var(--tone-ink-muted)]"
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
            <h2 className="text-[18px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)] sm:text-[20px]">
              {isZh ? "常用链接" : "Links"}
            </h2>
          </div>
          <div className="grid gap-px overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-border-subtle)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)] sm:grid-cols-2">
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
