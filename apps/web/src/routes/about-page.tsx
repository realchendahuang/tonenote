import { TONE_UI_VERSION } from "@tonenote/core";
import { Blocks, Cpu, ExternalLink, FileCode2, Layers, Sparkles } from "lucide-react";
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
      external: true,
    },
    {
      label: "shadcn Registry",
      path: "/r/tone/registry.json",
      href: "/r/tone/registry.json",
      external: false,
    },
    {
      label: "Component Manifest",
      path: "/r/tone/manifest.json",
      href: "/r/tone/manifest.json",
      external: false,
    },
    {
      label: "Compact AI Guide",
      path: "/r/tone/llms.txt",
      href: "/r/tone/llms.txt",
      external: false,
    },
    {
      label: "Agent Skill",
      path: "/packs/tone/SKILL.md",
      href: "/packs/tone/SKILL.md",
      external: false,
    },
    {
      label: "Design Spec",
      path: "/packs/tone/DESIGN.md",
      href: "/packs/tone/DESIGN.md",
      external: false,
    },
    {
      label: "Remote MCP",
      path: "/mcp",
      href: "/mcp",
      external: false,
    },
    {
      label: "W3C DTCG Tokens",
      path: "/packs/tone/tokens.json",
      href: "/packs/tone/tokens.json",
      external: false,
    },
  ] as const;

  return (
    <div className="mx-auto max-w-4xl space-y-12 py-4 sm:py-8">
      {/* Header Banner with Subtle Optical Specimen Accent */}
      <section className="relative overflow-hidden rounded-[22px] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-6 shadow-[var(--tone-shadow-xs)] sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-3/5 [mask-image:linear-gradient(to_left,#000_26%,transparent_94%)] opacity-85"
          style={{
            background:
              "linear-gradient(125deg, transparent 10%, color-mix(in srgb, var(--tone-accent) 26%, transparent) 38%, color-mix(in srgb, var(--tone-accent) 52%, transparent) 44%, transparent 45%, color-mix(in srgb, var(--tone-ink) 14%, transparent) 62%, transparent 63%, color-mix(in srgb, var(--tone-accent) 34%, transparent) 82%, transparent 84%)",
          }}
        />
        <div
          aria-hidden="true"
          className="tone-precision-grid pointer-events-none absolute inset-y-0 right-0 w-1/2 [mask-image:linear-gradient(to_left,#000_20%,transparent_92%)] opacity-65"
        />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <h1 className="tone-display-heading text-3xl font-semibold tracking-tight text-[var(--tone-ink)] sm:text-4xl">
              {isZh ? "关于 Tone UI" : "About Tone UI"}
            </h1>
            <p className="font-mono text-xs text-[var(--tone-ink-faint)]">
              Web · SwiftUI · Jetpack Compose · MiniProgram
            </p>
          </div>
          <ToneGlass
            rounded="pill"
            frost={16}
            interactive
            bezelWidth={12}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--tone-ink)]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[var(--tone-accent)]" />
            <span className="tone-tabular">{TONE_UI_DISPLAY_VERSION}</span>
            <span className="text-[var(--tone-border-strong)]">·</span>
            <span>MIT</span>
          </ToneGlass>
        </div>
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
        <div className="grid gap-3 sm:grid-cols-2">
          {endpoints.map((ep) => (
            <a
              key={ep.path}
              href={ep.href}
              target={ep.external ? "_blank" : undefined}
              rel={ep.external ? "noreferrer" : undefined}
              className="tone-card tone-hover-card tone-focus group flex items-center justify-between gap-3 px-4 py-3.5"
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
