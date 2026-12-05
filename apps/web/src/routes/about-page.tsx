import { TONE_UI_VERSION } from "@tonenote/core";
import { ExternalLink } from "lucide-react";
import * as React from "react";
import { useGallery } from "@/state/gallery-store";

const TONE_UI_DISPLAY_VERSION = `v${TONE_UI_VERSION.split(".").slice(0, 2).join(".")}`;

export function AboutPage() {
  const { locale } = useGallery();
  const isZh = locale === "zh";

  React.useEffect(() => {
    document.title = isZh ? "关于 ｜ Tone UI" : "About — Tone UI";
  }, [isZh]);

  const specs = [
    { label: isZh ? "原语" : "Primitives", value: "@base-ui/react" },
    { label: isZh ? "样式" : "Styling", value: "Tailwind CSS v4" },
    { label: isZh ? "动效" : "Motion", value: "motion/react · linear()" },
    { label: isZh ? "字体" : "Typography", value: "Geist + CJK" },
    { label: isZh ? "Token 规范" : "Tokens", value: "W3C DTCG 2025.10" },
    { label: isZh ? "协议" : "License", value: "MIT" },
  ] as const;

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
      <section className="border-b border-[var(--tone-border)] pb-5">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h1 className="tone-display-heading text-3xl font-semibold tracking-tight text-[var(--tone-ink)] sm:text-4xl">
            {isZh ? "关于 Tone UI" : "About Tone UI"}
          </h1>
          <span className="tone-tabular font-mono text-xs text-[var(--tone-ink-faint)]">
            {TONE_UI_DISPLAY_VERSION} · MIT
          </span>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xs font-semibold tracking-[0.06em] text-[var(--tone-ink-faint)] uppercase">
          {isZh ? "技术规格" : "Specification"}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {specs.map((item) => (
            <div
              key={item.label}
              className="tone-card flex flex-col justify-between gap-1.5 px-4 py-3.5"
            >
              <span className="text-xs text-[var(--tone-ink-muted)]">{item.label}</span>
              <span className="tone-tabular font-mono text-[13px] font-medium text-[var(--tone-ink)]">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xs font-semibold tracking-[0.06em] text-[var(--tone-ink-faint)] uppercase">
          {isZh ? "端点与源码" : "Endpoints"}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {endpoints.map((ep) => (
            <a
              key={ep.label}
              href={ep.href}
              target={ep.external ? "_blank" : undefined}
              rel={ep.external ? "noreferrer" : undefined}
              className="tone-card tone-hover-card tone-focus group flex items-center justify-between rounded-[var(--tone-radius-xl)] px-4 py-3 font-mono text-[13px] text-[var(--tone-ink)]"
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
