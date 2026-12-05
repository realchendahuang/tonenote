import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import * as React from "react";
import { CodePreviewCard } from "@/components/docs/code-preview-card";
import {
  COMPONENT_CATALOG,
  COMPONENT_CATEGORIES,
  findComponentEntry,
  type ComponentDocEntry,
} from "@/components/docs/component-catalog";
import { InstallCommand } from "@/components/docs/install-command";
import { getLocalizedComponentDetailRoute } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

interface ToneManifestComponentEntry {
  name?: string;
  installCommand?: string;
  registryItem?: string;
  description?: string;
  props?: Array<{
    name: string;
    type: string;
    default?: string;
    description?: string;
  }>;
}

interface ToneManifestPayload {
  components?: Record<string, ToneManifestComponentEntry> | ToneManifestComponentEntry[];
}

export function ComponentsPage({ initialComponent }: { initialComponent?: string }) {
  const { locale } = useGallery();
  const isZh = locale === "zh";

  const activeEntry = React.useMemo(() => findComponentEntry(initialComponent), [initialComponent]);

  const [query, setQuery] = React.useState("");
  const [manifestData, setManifestData] = React.useState<ToneManifestPayload | null>(null);

  React.useEffect(() => {
    document.title = isZh
      ? `${activeEntry.name} — 组件库 ｜ Tone UI`
      : `${activeEntry.name} — Components | Tone UI`;
  }, [activeEntry.name, isZh]);

  // Progressively enrich metadata from /r/tone/manifest.json when available
  React.useEffect(() => {
    let cancelled = false;
    fetch("/r/tone/manifest.json")
      .then((res) => (res.ok ? (res.json() as Promise<ToneManifestPayload>) : null))
      .then((json) => {
        if (!cancelled && json) setManifestData(json);
      })
      .catch(() => {
        // Static catalog metadata acts as complete fallback.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const manifestEntry = React.useMemo<ToneManifestComponentEntry | null>(() => {
    if (!manifestData?.components) return null;
    if (Array.isArray(manifestData.components)) {
      return (
        manifestData.components.find(
          (item) =>
            item.name?.toLowerCase() === activeEntry.exportName.toLowerCase() ||
            item.name?.toLowerCase() === activeEntry.slug.toLowerCase()
        ) ?? null
      );
    }
    return (
      manifestData.components[activeEntry.exportName] ??
      manifestData.components[activeEntry.slug] ??
      null
    );
  }, [activeEntry.exportName, activeEntry.slug, manifestData]);

  const registryUrl = React.useMemo(() => {
    const manifestCmd = manifestEntry?.installCommand;
    if (manifestCmd) {
      const match = manifestCmd.match(/https?:\/\/\S+\.json/);
      if (match) return match[0];
    }
    return `https://tonenote.cherrybook.cc/r/tone/${activeEntry.registryItem}.json`;
  }, [activeEntry.registryItem, manifestEntry?.installCommand]);

  const filteredByCategory = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMPONENT_CATEGORIES.map((cat) => {
      const items = COMPONENT_CATALOG.filter((item) => {
        if (item.category !== cat.id) return false;
        if (!q) return true;
        return (
          item.name.toLowerCase().includes(q) ||
          item.slug.toLowerCase().includes(q) ||
          item.exportName.toLowerCase().includes(q) ||
          item.summaryZh.toLowerCase().includes(q) ||
          item.summaryEn.toLowerCase().includes(q)
        );
      });
      return { category: cat, items };
    }).filter((group) => group.items.length > 0);
  }, [query]);

  const activeIndex = COMPONENT_CATALOG.findIndex((item) => item.slug === activeEntry.slug);
  const prevEntry: ComponentDocEntry | null =
    activeIndex > 0 ? COMPONENT_CATALOG[activeIndex - 1] : null;
  const nextEntry: ComponentDocEntry | null =
    activeIndex >= 0 && activeIndex < COMPONENT_CATALOG.length - 1
      ? COMPONENT_CATALOG[activeIndex + 1]
      : null;

  const detailRoute = getLocalizedComponentDetailRoute(locale);

  return (
    <div className="grid gap-8 py-4 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-10 lg:py-6">
      {/* Left Sidebar Navigation (Desktop) */}
      <aside className="hidden lg:block">
        <div className="sticky top-20 space-y-5">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[var(--tone-ink-faint)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isZh ? "过滤组件..." : "Filter components..."}
              aria-label={isZh ? "过滤组件" : "Filter components"}
              className="tone-focus h-8 w-full rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] pr-2.5 pl-8 text-xs text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-faint)]"
            />
          </div>

          <nav
            aria-label={isZh ? "组件目录" : "Component catalog"}
            className="max-h-[calc(100dvh-10rem)] space-y-5 overflow-y-auto pr-1"
          >
            {filteredByCategory.map(({ category, items }) => (
              <div key={category.id} className="space-y-1">
                <div className="px-2 text-[11px] font-semibold tracking-[0.04em] text-[var(--tone-ink-faint)] uppercase">
                  {isZh ? category.labelZh : category.labelEn}
                </div>
                <ul className="space-y-0.5">
                  {items.map((item) => {
                    const active = item.slug === activeEntry.slug;
                    return (
                      <li key={item.slug}>
                        <Link
                          to={detailRoute}
                          params={{ name: item.slug }}
                          aria-current={active ? "page" : undefined}
                          className={[
                            "tone-focus flex items-center justify-between rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-sm transition-colors duration-[var(--tone-dur-micro)]",
                            active
                              ? "bg-[var(--tone-primary)] font-medium text-[var(--tone-ink-on-primary)]"
                              : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                          ].join(" ")}
                        >
                          <span>{item.name}</span>
                          <span
                            style={{ fontFamily: "var(--tone-font-mono)" }}
                            className={[
                              "text-[10px]",
                              active
                                ? "text-[var(--tone-ink-on-primary)]/75"
                                : "text-[var(--tone-ink-faint)]",
                            ].join(" ")}
                          >
                            {item.slug}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </aside>

      {/* Mobile Component Strip */}
      <div className="space-y-3 lg:hidden">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[var(--tone-ink-faint)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isZh ? "过滤组件..." : "Filter components..."}
            className="tone-focus h-9 w-full rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] pr-3 pl-9 text-sm text-[var(--tone-ink)]"
          />
        </div>
        <div className="tone-no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1">
          {filteredByCategory.flatMap(({ items }) =>
            items.map((item) => {
              const active = item.slug === activeEntry.slug;
              return (
                <Link
                  key={item.slug}
                  to={detailRoute}
                  params={{ name: item.slug }}
                  className={[
                    "tone-focus inline-flex h-7 shrink-0 items-center rounded-[var(--tone-radius-pill)] border px-3 text-xs font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                    active
                      ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                      : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)]",
                  ].join(" ")}
                >
                  {item.name}
                </Link>
              );
            })
          )}
        </div>
      </div>

      {/* Main Component Documentation Column */}
      <article className="min-w-0 space-y-10">
        {/* Heading */}
        <header className="space-y-2.5 border-b border-[var(--tone-border)] pb-6">
          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-muted)] px-2 py-0.5 text-[11px] font-medium text-[var(--tone-ink-secondary)]"
            >
              {activeEntry.exportName}
            </span>
            <span
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="text-xs text-[var(--tone-ink-faint)]"
            >
              /r/tone/{activeEntry.registryItem}.json
            </span>
          </div>

          <h1 className="tone-display-heading text-3xl font-bold tracking-[-0.03em] text-[var(--tone-ink)]">
            {activeEntry.name}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[var(--tone-ink-muted)]">
            {isZh ? activeEntry.summaryZh : activeEntry.summaryEn}
          </p>
        </header>

        {/* Live Preview & Code */}
        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-[var(--tone-ink)]">
            {isZh ? "交互预览" : "Interactive Preview"}
          </h2>
          <CodePreviewCard
            key={activeEntry.slug}
            locale={locale}
            code={activeEntry.code}
            title={activeEntry.exportName}
          >
            {activeEntry.renderDemo(locale)}
          </CodePreviewCard>
        </section>

        {/* Installation */}
        <section className="space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-sm font-semibold text-[var(--tone-ink)]">
              {isZh ? "安装（shadcn CLI）" : "Installation (shadcn CLI)"}
            </h2>
            <a
              href={`/r/tone/${activeEntry.registryItem}.json`}
              target="_blank"
              rel="noreferrer"
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="text-xs text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              {activeEntry.registryItem}.json ↗
            </a>
          </div>
          <InstallCommand registryUrl={registryUrl} locale={locale} defaultPm="npm" />
        </section>

        {/* Props API Table */}
        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-[var(--tone-ink)]">
            {isZh ? "Props API" : "Props API"}
          </h2>
          <div className="overflow-x-auto rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]">
                  <th className="px-4 py-2.5 font-medium">{isZh ? "属性" : "Prop"}</th>
                  <th className="px-4 py-2.5 font-medium">{isZh ? "类型" : "Type"}</th>
                  <th className="px-4 py-2.5 font-medium">{isZh ? "默认值" : "Default"}</th>
                  <th className="px-4 py-2.5 font-medium">{isZh ? "说明" : "Description"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--tone-border-subtle)]">
                {activeEntry.props.map((prop) => (
                  <tr key={prop.name} className="align-top">
                    <td
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="px-4 py-3 font-medium whitespace-nowrap text-[var(--tone-ink)]"
                    >
                      {prop.name}
                    </td>
                    <td
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="px-4 py-3 text-[var(--tone-accent-ink)]"
                    >
                      {prop.type}
                    </td>
                    <td
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="px-4 py-3 whitespace-nowrap text-[var(--tone-ink-faint)]"
                    >
                      {prop.defaultValue ?? "—"}
                    </td>
                    <td className="px-4 py-3 text-[var(--tone-ink-secondary)]">
                      {isZh ? prop.descriptionZh : prop.descriptionEn}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Prev / Next Component Navigation */}
        <nav
          aria-label={isZh ? "上下组件导航" : "Component pagination"}
          className="flex items-center justify-between gap-4 border-t border-[var(--tone-border)] pt-6"
        >
          {prevEntry ? (
            <Link
              to={detailRoute}
              params={{ name: prevEntry.slug }}
              className="tone-focus inline-flex items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>{prevEntry.name}</span>
            </Link>
          ) : (
            <span />
          )}

          {nextEntry ? (
            <Link
              to={detailRoute}
              params={{ name: nextEntry.slug }}
              className="tone-focus inline-flex items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
            >
              <span>{nextEntry.name}</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          ) : null}
        </nav>
      </article>
    </div>
  );
}
