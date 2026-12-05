import { TONE_UI_VERSION } from "@tonenote/core";
import { Blocks, Cpu, ExternalLink, FileCode2, Layers } from "lucide-react";
import * as React from "react";
import { COMPONENT_CATALOG } from "@/components/docs/component-catalog";
import { ToneGlass } from "@/components/tone-chrome";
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
      title: isZh ? "运行时与原语" : "Runtime & Primitives",
      rows: [
        { k: isZh ? "无障碍原语" : "Accessibility", v: "@base-ui/react" },
        { k: isZh ? "弹簧物理" : "Motion", v: "motion/react · linear()" },
        { k: isZh ? "组件规模" : "Catalog", v: `${COMPONENT_CATALOG.length} components` },
      ],
    },
    {
      icon: Layers,
      title: isZh ? "光学与 Token 体系" : "Optics & Tokens",
      rows: [
        { k: isZh ? "样式引擎" : "Styling", v: "Tailwind CSS v4 · OKLCH" },
        { k: isZh ? "液态玻璃" : "Liquid Glass", v: "Snell IOR 1.52 · RGB" },
        { k: isZh ? "字体排印" : "Typography", v: "Geist Variable + Tone CJK" },
      ],
    },
    {
      icon: Cpu,
      title: isZh ? "标准与协议" : "Standards & Protocols",
      rows: [
        { k: isZh ? "Token 格式" : "Tokens", v: "W3C DTCG 2025.10" },
        { k: isZh ? "分发协议" : "Registry", v: "shadcn v3 · Remote MCP" },
        { k: isZh ? "开源许可" : "License", v: `MIT · ${TONE_UI_DISPLAY_VERSION}` },
      ],
    },
  ] as const;

  const endpoints = [
    {
      label: "GitHub",
      path: "realchendahuang/tonenote",
      href: "https://github.com/realchendahuang/tonenote",
    },
    {
      label: "shadcn Registry",
      path: "/r/tone/registry.json",
      href: "/r/tone/registry.json",
    },
    {
      label: "Component Manifest",
      path: "/r/tone/manifest.json",
      href: "/r/tone/manifest.json",
    },
    {
      label: "Compact AI Guide",
      path: "/r/tone/llms.txt",
      href: "/r/tone/llms.txt",
    },
    {
      label: "Agent Skill",
      path: "/packs/tone/SKILL.md",
      href: "/packs/tone/SKILL.md",
    },
    {
      label: "Design Spec",
      path: "/packs/tone/DESIGN.md",
      href: "/packs/tone/DESIGN.md",
    },
    {
      label: "Remote MCP",
      path: "/mcp",
      href: "/mcp",
    },
    {
      label: "W3C DTCG Tokens",
      path: "/packs/tone/tokens.json",
      href: "/packs/tone/tokens.json",
    },
  ] as const;

  return (
    <div className="mx-auto max-w-4xl space-y-12 py-4 sm:py-8">
      {/* Clean Swiss Two-Column Header */}
      <section className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--tone-border)] pb-8">
        <div className="max-w-xl space-y-2.5">
          <h1 className="tone-display-heading text-3xl font-semibold tracking-[-0.03em] text-[var(--tone-ink)] sm:text-4xl">
            {isZh ? "关于 Tone UI" : "About Tone UI"}
          </h1>
          <p className="text-sm leading-relaxed text-[var(--tone-ink-secondary)]">
            {isZh
              ? "单一标准、零外部锁定、面向 Web 与原生多端的液态玻璃设计系统。"
              : "A single-standard, zero-lock-in Liquid Glass design system built for Web and native platforms."}
          </p>
          <p className="font-mono text-xs text-[var(--tone-ink-faint)]">
            Web · SwiftUI · Jetpack Compose · WeChat MiniProgram
          </p>
        </div>

        <ToneGlass
          rounded="pill"
          frost={18}
          interactive
          bezelWidth={12}
          className="inline-flex shrink-0 items-center gap-2 px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--tone-ink)]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-accent)]" />
          <span className="tone-tabular">{TONE_UI_DISPLAY_VERSION}</span>
          <span className="text-[var(--tone-border-strong)]">·</span>
          <span>MIT</span>
        </ToneGlass>
      </section>

      {/* Structured 3-Column Architecture Specification */}
      <section className="space-y-4">
        <h2 className="text-xs font-semibold tracking-[0.06em] text-[var(--tone-ink-faint)] uppercase">
          {isZh ? "架构规格" : "Architecture"}
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {architectureGroups.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.title}
                className="tone-card flex flex-col justify-between overflow-hidden"
              >
                <div className="flex items-center gap-2.5 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-3">
                  <Icon className="h-3.5 w-3.5 text-[var(--tone-ink-muted)]" />
                  <h3 className="text-xs font-semibold text-[var(--tone-ink)]">{group.title}</h3>
                </div>
                <dl className="divide-y divide-[var(--tone-border-subtle)] px-4 py-1">
                  {group.rows.map((row) => (
                    <div
                      key={row.k}
                      className="flex items-center justify-between gap-3 py-2.5 text-xs"
                    >
                      <dt className="text-[var(--tone-ink-muted)]">{row.k}</dt>
                      <dd className="tone-tabular text-right font-mono font-medium text-[var(--tone-ink)]">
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

      {/* Open Endpoints & Machine Specs */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <FileCode2 className="h-3.5 w-3.5 text-[var(--tone-ink-faint)]" />
          <h2 className="text-xs font-semibold tracking-[0.06em] text-[var(--tone-ink-faint)] uppercase">
            {isZh ? "开放协议与源码端点" : "Open Endpoints"}
          </h2>
        </div>
        <div className="grid gap-px overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-border)] sm:grid-cols-2">
          {endpoints.map((ep) => (
            <a
              key={ep.path}
              href={ep.href}
              target="_blank"
              rel="noreferrer"
              className="tone-focus group flex items-center justify-between gap-3 bg-[var(--tone-bg-surface)] px-4 py-3.5 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-subtle)]"
            >
              <div className="min-w-0 space-y-0.5">
                <span className="block text-[13px] font-medium text-[var(--tone-ink)]">
                  {ep.label}
                </span>
                <span className="block truncate font-mono text-xs text-[var(--tone-ink-faint)]">
                  {ep.path}
                </span>
              </div>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
