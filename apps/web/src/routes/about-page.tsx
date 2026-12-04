import { Link } from "@tanstack/react-router";
import { TONE_UI_VERSION } from "@tonenote/core";
import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import { ArrowRight, ExternalLink } from "lucide-react";
import * as React from "react";
import { getGalleryCopy } from "@/lib/i18n";
import {
  getLocalizedDetailRoute,
  getLocalizedHomeRoute,
  getLocalizedThemesRoute,
} from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const TONE_UI_DISPLAY_VERSION = `v${TONE_UI_VERSION.split(".").slice(0, 2).join(".")}`;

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
      <section className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--tone-border)] pb-6">
        <h1 className="tone-display-heading text-[length:var(--tone-text-2xl)] text-[var(--tone-ink)] sm:text-[length:var(--tone-text-3xl)]">
          {copy.brand.fullName}
        </h1>
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="text-xs text-[var(--tone-ink-faint)]"
        >
          MIT
        </span>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <Link
          to={getLocalizedHomeRoute(locale)}
          className="tone-card tone-hover-card tone-focus group flex items-center justify-between p-5"
        >
          <div className="space-y-1.5">
            <span className="block text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
              {copy.home.galleries.brand}
            </span>
            <span
              style={{ fontFamily: "var(--tone-font-sans)" }}
              className="tone-tabular block text-[length:var(--tone-text-2xl)] font-bold tracking-[-0.025em] text-[var(--tone-ink)]"
            >
              {brandCount}
            </span>
          </div>
          <ArrowRight className="h-4 w-4 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)]" />
        </Link>

        <Link
          to={getLocalizedThemesRoute(locale)}
          className="tone-card tone-hover-card tone-focus group flex items-center justify-between p-5"
        >
          <div className="space-y-1.5">
            <span className="block text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
              {copy.home.galleries.theme}
            </span>
            <span
              style={{ fontFamily: "var(--tone-font-sans)" }}
              className="tone-tabular block text-[length:var(--tone-text-2xl)] font-bold tracking-[-0.025em] text-[var(--tone-ink)]"
            >
              {themeCount}
            </span>
          </div>
          <ArrowRight className="h-4 w-4 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)]" />
        </Link>

        <Link
          to={getLocalizedDetailRoute(locale, "brand")}
          params={{ slug: "tone" }}
          className="tone-card tone-hover-card tone-focus group flex items-center justify-between p-5"
        >
          <div className="space-y-1.5">
            <span className="block text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
              Tone UI
            </span>
            <span
              style={{ fontFamily: "var(--tone-font-sans)" }}
              className="tone-tabular block text-[length:var(--tone-text-2xl)] font-bold tracking-[-0.025em] text-[var(--tone-ink)]"
            >
              {TONE_UI_DISPLAY_VERSION}
            </span>
          </div>
          <ArrowRight className="h-4 w-4 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)]" />
        </Link>
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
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
      </section>
    </div>
  );
}
