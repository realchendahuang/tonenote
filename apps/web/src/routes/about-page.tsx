import { Link } from "@tanstack/react-router";
import { TONE_UI_VERSION } from "@tonenote/core";
import { ArrowRight, ExternalLink } from "lucide-react";
import * as React from "react";
import {
  getLocalizedComponentsRoute,
  getLocalizedFoundationsRoute,
  getLocalizedShowcasesRoute,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const TONE_UI_DISPLAY_VERSION = `v${TONE_UI_VERSION.split(".").slice(0, 2).join(".")}`;

export function AboutPage() {
  const { locale } = useGallery();
  const isZh = locale === "zh";

  React.useEffect(() => {
    document.title = isZh ? "关于 ｜ Tone UI" : "About — Tone UI";
  }, [isZh]);

  const endpoints = [
    { label: "GitHub", href: "https://github.com/realchendahuang/tonenote", external: true },
    { label: "/r/tone/registry.json", href: "/r/tone/registry.json", external: false },
    { label: "/r/tone/llms.txt", href: "/r/tone/llms.txt", external: false },
    { label: "/packs/tone/SKILL.md", href: "/packs/tone/SKILL.md", external: false },
    { label: "/packs/tone/DESIGN.md", href: "/packs/tone/DESIGN.md", external: false },
    { label: "/mcp", href: "/mcp", external: false },
  ] as const;

  return (
    <div className="mx-auto max-w-3xl space-y-10 py-4 sm:py-8">
      <section className="space-y-3 border-b border-[var(--tone-border)] pb-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h1 className="tone-display-heading text-[length:var(--tone-text-2xl)] text-[var(--tone-ink)] sm:text-[length:var(--tone-text-3xl)]">
            {isZh ? "关于 Tone UI" : "About Tone UI"}
          </h1>
          <span
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className="text-xs text-[var(--tone-ink-faint)]"
          >
            {TONE_UI_DISPLAY_VERSION} · MIT
          </span>
        </div>
        <p className="text-sm leading-relaxed text-[var(--tone-ink-muted)]">
          {isZh
            ? "Tone UI 是基于 shadcn Registry 标准构建的跨端 Liquid Glass 组件库与设计系统：以单一语义 Token 真源驱动 Web、SwiftUI、Jetpack Compose 与微信小程序，并提供面向 AI Coding Agent 的 SKILL.md 与 Remote MCP 端点。"
            : "Tone UI is a cross-platform Liquid Glass component library and design system built on the shadcn Registry standard — driving Web, SwiftUI, Jetpack Compose, and MiniProgram from a single semantic token source, paired with SKILL.md and Remote MCP endpoints for AI agents."}
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Link
          to={getLocalizedFoundationsRoute(locale)}
          className="tone-card tone-hover-card tone-focus group flex items-center justify-between p-5"
        >
          <div className="space-y-1">
            <span className="block text-xs font-medium text-[var(--tone-ink-muted)]">
              {isZh ? "设计系统" : "Foundations"}
            </span>
            <span className="block text-lg font-bold tracking-[-0.02em] text-[var(--tone-ink)]">
              Tokens
            </span>
          </div>
          <ArrowRight className="h-4 w-4 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)]" />
        </Link>

        <Link
          to={getLocalizedComponentsRoute(locale)}
          className="tone-card tone-hover-card tone-focus group flex items-center justify-between p-5"
        >
          <div className="space-y-1">
            <span className="block text-xs font-medium text-[var(--tone-ink-muted)]">
              {isZh ? "组件库" : "Components"}
            </span>
            <span className="tone-tabular block text-lg font-bold tracking-[-0.02em] text-[var(--tone-ink)]">
              19+
            </span>
          </div>
          <ArrowRight className="h-4 w-4 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)]" />
        </Link>

        <Link
          to={getLocalizedShowcasesRoute(locale)}
          className="tone-card tone-hover-card tone-focus group flex items-center justify-between p-5"
        >
          <div className="space-y-1">
            <span className="block text-xs font-medium text-[var(--tone-ink-muted)]">
              {isZh ? "样板房" : "Showcases"}
            </span>
            <span className="tone-tabular block text-lg font-bold tracking-[-0.02em] text-[var(--tone-ink)]">
              4
            </span>
          </div>
          <ArrowRight className="h-4 w-4 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)]" />
        </Link>
      </section>

      <section className="space-y-3">
        <h2 className="text-xs font-semibold tracking-[0.06em] text-[var(--tone-ink-faint)] uppercase">
          {isZh ? "开放端点与源码" : "Open Endpoints & Source"}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {endpoints.map((ep) => (
            <a
              key={ep.label}
              href={ep.href}
              target={ep.external ? "_blank" : undefined}
              rel={ep.external ? "noreferrer" : undefined}
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="tone-card tone-hover-card tone-focus group flex items-center justify-between rounded-[var(--tone-radius-xl)] px-4 py-3 text-xs text-[var(--tone-ink)]"
            >
              <span>{ep.label}</span>
              <ExternalLink className="h-3.5 w-3.5 text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
