import { ToneGlass } from "@registry/systems/brands/tone/primitives";
import { TONE_UI_VERSION } from "@tonenote/core";
import { Blocks, Cpu, ExternalLink, FileCode2, Layers, Smartphone } from "lucide-react";
import * as React from "react";
import { COMPONENT_CATALOG } from "@/components/docs/component-catalog";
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
      title: isZh ? "Web 组件架构" : "Web Architecture",
      rows: [
        { k: isZh ? "无障碍底座" : "Primitives", v: "@base-ui/react" },
        { k: isZh ? "动效引擎" : "Motion", v: "Motion (Spring)" },
        {
          k: isZh ? "分层与目录" : "Layered Catalog",
          v: `L0–L4 · ${COMPONENT_CATALOG.length}`,
        },
      ],
    },
    {
      icon: Layers,
      title: isZh ? "视觉与排印工艺" : "Visual & Type Craft",
      rows: [
        { k: isZh ? "样式引擎" : "CSS", v: "Tailwind CSS v4" },
        {
          k: isZh ? "光学引擎" : "Optical Engine",
          v: isZh ? "WebGL2 物理液态玻璃" : "WebGL2 Physical Liquid Glass",
        },
        {
          k: isZh ? "字体排印" : "Typography",
          v: "Geist + Tone CJK + Mono",
        },
      ],
    },
    {
      icon: Cpu,
      title: isZh ? "交付与原生桥接" : "Delivery & Bridges",
      rows: [
        { k: isZh ? "Web 安装" : "Web Install", v: "shadcn CLI · MCP" },
        {
          k: isZh ? "原生桥接" : "Native Bridges",
          v: "SwiftUI · Compose · WXSS",
        },
        { k: isZh ? "协议与版本" : "License", v: `MIT · ${TONE_UI_DISPLAY_VERSION}` },
      ],
    },
  ] as const;

  const nativeBridges = [
    {
      platform: "iOS 26 · SwiftUI",
      scope: isZh
        ? "物理液态玻璃 Token + Clarity 映射 + .glassEffect() 原生桥接"
        : "Physical Liquid Glass tokens + Clarity map + .glassEffect() bridge",
      path: "/r/tone/native/ToneTokens.swift",
    },
    {
      platform: "Android · Jetpack Compose",
      scope: isZh
        ? "玻璃材质 Modifier + RenderEffect 折射与无障碍降级"
        : "Glass modifiers + RenderEffect blur & reduced-transparency fallback",
      path: "/r/tone/native/ToneTheme.kt",
    },
    {
      platform: isZh ? "微信小程序 · WXSS" : "WeChat MiniProgram · WXSS",
      scope: isZh
        ? "建筑级中性画布、液态玻璃样式类与相对字阶 Token"
        : "Architectural neutral ground, Liquid Glass classes & type scale tokens",
      path: "/r/tone/native/tone.wxss",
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
      {/* Clean Two-Column Header */}
      <section className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--tone-border)] pb-7">
        <div className="max-w-2xl space-y-2.5">
          <h1 className="tone-display-heading text-3xl font-semibold tracking-[-0.03em] text-[var(--tone-ink)] sm:text-4xl">
            {isZh ? "关于 Tone UI" : "About Tone UI"}
          </h1>
          <p className="text-sm leading-relaxed text-[var(--tone-ink-secondary)]">
            {isZh
              ? "基于 @base-ui/react、Tailwind CSS v4 与原生 WebGL2 物理折射引擎的组件系统：控件用物理液态玻璃，页面骨架保持克制的建筑级素面。"
              : "Physical WebGL2 Liquid Glass components on @base-ui/react & Tailwind CSS v4: real optical glass on controls & overlays, razor-clean neutral panels for layouts."}
          </p>
        </div>

        <ToneGlass
          rounded="pill"
          frost={20}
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
          {isZh ? "技术规格" : "Architecture"}
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {architectureGroups.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.title}
                className="flex flex-col justify-between overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)]"
              >
                <div className="flex items-center gap-2.5 border-b border-[var(--tone-rail,var(--tone-border-subtle))] bg-[var(--tone-bg-subtle)] px-4 py-3">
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

      {/* Native Token & Glass Material Bridges */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Smartphone className="h-3.5 w-3.5 text-[var(--tone-ink-faint)]" />
          <h2 className="text-xs font-semibold tracking-[0.06em] text-[var(--tone-ink-faint)] uppercase">
            {isZh ? "原生 Token 与玻璃材质桥接" : "Native Token & Glass Bridges"}
          </h2>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {nativeBridges.map((item) => (
            <a
              key={item.path}
              href={item.path}
              target="_blank"
              rel="noreferrer"
              className="tone-hover-card tone-focus group flex flex-col justify-between gap-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] p-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold text-[var(--tone-ink)]">
                    {item.platform}
                  </span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-faint)] transition-colors group-hover:text-[var(--tone-ink)]" />
                </div>
                <p className="text-xs leading-relaxed text-[var(--tone-ink-muted)]">{item.scope}</p>
              </div>
              <code className="truncate rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2 py-1 font-mono text-[11px] text-[var(--tone-ink-secondary)]">
                {item.path}
              </code>
            </a>
          ))}
        </div>
      </section>

      {/* Open Endpoints & Machine Specs */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <FileCode2 className="h-3.5 w-3.5 text-[var(--tone-ink-faint)]" />
          <h2 className="text-xs font-semibold tracking-[0.06em] text-[var(--tone-ink-faint)] uppercase">
            {isZh ? "开放协议与机器接口" : "Open Endpoints"}
          </h2>
        </div>
        <div className="grid divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-rail,var(--tone-border))] bg-[var(--tone-bg-surface)] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          {endpoints.map((ep) => (
            <a
              key={ep.path}
              href={ep.href}
              target="_blank"
              rel="noreferrer"
              className="tone-focus group flex items-center justify-between gap-3 border-b border-[var(--tone-border-subtle)] px-4 py-3.5 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]/65"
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
