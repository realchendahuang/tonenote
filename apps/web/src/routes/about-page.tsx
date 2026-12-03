import { Link } from "@tanstack/react-router";
import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import { ArrowRight, ExternalLink } from "lucide-react";
import * as React from "react";
import { getGalleryCopy } from "@/lib/i18n";
import { useGallery } from "@/state/gallery-store";

export function AboutPage() {
  const { locale } = useGallery();
  const copy = getGalleryCopy(locale);

  const brandCount = React.useMemo(
    () => tonenoteGalleryIndex.systems.filter((s) => s.kind === "brand").length,
    []
  );
  const themeCount = React.useMemo(
    () => tonenoteGalleryIndex.systems.filter((s) => s.kind === "theme").length,
    []
  );

  React.useEffect(() => {
    document.title = locale === "zh" ? "关于 ｜ ToneNote · 氛围手册" : "About — ToneNote";
  }, [locale]);

  const endpoints = [
    { label: "GitHub", href: "https://github.com/realchendahuang/tonenote", external: true },
    { label: "/llms.txt", href: "/llms.txt", external: false },
    { label: "/llms-full.txt", href: "/llms-full.txt", external: false },
    { label: "/api/systems.json", href: "/api/systems.json", external: false },
    { label: "/r/tone/registry.json", href: "/r/tone/registry.json", external: false },
    { label: "/mcp", href: "/mcp", external: false },
  ] as const;

  return (
    <div className="mx-auto max-w-3xl space-y-10 py-4 sm:py-8">
      <section className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--gallery-border)] pb-6">
        <h1 className="text-2xl font-medium tracking-[-0.02em] text-[var(--gallery-ink)] sm:text-3xl">
          {copy.brand.fullName}
        </h1>
        <span className="font-mono text-xs text-[var(--gallery-faint)]">MIT</span>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Link
          to="/$lang"
          params={{ lang: locale }}
          className="group flex items-center justify-between rounded-[14px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-5 transition-colors hover:border-[var(--gallery-border-strong)]"
        >
          <div className="space-y-1">
            <span className="block text-sm font-medium text-[var(--gallery-ink)]">
              {copy.home.galleries.brand}
            </span>
            <span className="block font-mono text-xs text-[var(--gallery-muted)]">
              {brandCount}
            </span>
          </div>
          <ArrowRight className="h-4 w-4 text-[var(--gallery-faint)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--gallery-ink)]" />
        </Link>

        <Link
          to="/$lang/themes"
          params={{ lang: locale }}
          className="group flex items-center justify-between rounded-[14px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-5 transition-colors hover:border-[var(--gallery-border-strong)]"
        >
          <div className="space-y-1">
            <span className="block text-sm font-medium text-[var(--gallery-ink)]">
              {copy.home.galleries.theme}
            </span>
            <span className="block font-mono text-xs text-[var(--gallery-muted)]">
              {themeCount}
            </span>
          </div>
          <ArrowRight className="h-4 w-4 text-[var(--gallery-faint)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--gallery-ink)]" />
        </Link>

        <Link
          to="/$lang/brands/$slug"
          params={{ lang: locale, slug: "tone" }}
          className="group flex items-center justify-between rounded-[14px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-5 transition-colors hover:border-[var(--gallery-border-strong)]"
        >
          <div className="space-y-1">
            <span className="block text-sm font-medium text-[var(--gallery-ink)]">Tone UI</span>
            <span className="block font-mono text-xs text-[var(--gallery-muted)]">v10.0</span>
          </div>
          <ArrowRight className="h-4 w-4 text-[var(--gallery-faint)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--gallery-ink)]" />
        </Link>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        {endpoints.map((ep) => (
          <a
            key={ep.label}
            href={ep.href}
            target={ep.external ? "_blank" : undefined}
            rel={ep.external ? "noreferrer" : undefined}
            className="group flex items-center justify-between rounded-[12px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-4 py-3 font-mono text-xs text-[var(--gallery-ink)] transition-colors hover:border-[var(--gallery-border-strong)]"
          >
            <span>{ep.label}</span>
            <ExternalLink className="h-3.5 w-3.5 text-[var(--gallery-faint)] transition-colors group-hover:text-[var(--gallery-ink)]" />
          </a>
        ))}
      </section>
    </div>
  );
}
