import { ToneBadge, ToneKbd, ToneSheet } from "@registry/systems/brands/tone/primitives";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Grid2x2,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import * as React from "react";
import { CodePreviewCard } from "@/components/docs/code-preview-card";
import {
  COMPONENT_CATALOG,
  COMPONENT_CATEGORIES,
  findComponentEntry,
  matchesComponentQuery,
  type ComponentCategoryId,
  type ComponentDocEntry,
} from "@/components/docs/component-catalog";
import { InstallCommand } from "@/components/docs/install-command";
import { openGlobalCommandMenu } from "@/components/global-command-menu";
import { getLocalizedComponentDetailRoute, getLocalizedComponentsRoute } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

interface ToneManifestPropEntry {
  name: string;
  type: string;
  required?: boolean;
  defaultValue?: string;
  default?: string;
  description?: string;
}

interface ToneManifestComponentEntry {
  name?: string;
  installCommand?: string;
  registryItem?: string;
  category?: string;
  description?: string;
  props?: ToneManifestPropEntry[];
}

interface ToneManifestPayload {
  components?: Record<string, ToneManifestComponentEntry> | ToneManifestComponentEntry[];
}

interface MergedPropRow {
  name: string;
  type: string;
  required?: boolean;
  defaultValue?: string;
  descriptionZh?: string;
  descriptionEn?: string;
}

function mergeComponentProps(
  docEntry: ComponentDocEntry,
  manifestEntry: ToneManifestComponentEntry | null
): MergedPropRow[] {
  const docByName = new Map(docEntry.props.map((p) => [p.name, p]));
  const manifestProps = manifestEntry?.props ?? [];

  if (manifestProps.length === 0) {
    return docEntry.props.map((p) => ({
      name: p.name,
      type: p.type,
      defaultValue: p.defaultValue,
      descriptionZh: p.descriptionZh,
      descriptionEn: p.descriptionEn,
    }));
  }

  const seen = new Set<string>();
  const rows: MergedPropRow[] = [];

  for (const mp of manifestProps) {
    if (!mp.name || seen.has(mp.name)) continue;
    seen.add(mp.name);
    const manual = docByName.get(mp.name);
    rows.push({
      name: mp.name,
      type: mp.type || manual?.type || "unknown",
      required: mp.required,
      defaultValue: mp.defaultValue ?? mp.default ?? manual?.defaultValue,
      descriptionZh: manual?.descriptionZh,
      descriptionEn: manual?.descriptionEn ?? mp.description,
    });
  }

  return rows;
}

function ComponentIndexGallery() {
  const { locale } = useGallery();
  const isZh = locale === "zh";
  const detailRoute = getLocalizedComponentDetailRoute(locale);

  const [query, setQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<"all" | ComponentCategoryId>(
    "all"
  );

  React.useEffect(() => {
    document.title = isZh ? "组件库 ｜ Tone UI" : "Components — Tone UI";
  }, [isZh]);

  const populatedCategories = React.useMemo(() => {
    return COMPONENT_CATEGORIES.map((cat) => ({
      category: cat,
      total: COMPONENT_CATALOG.filter((item) => item.category === cat.id).length,
    })).filter((g) => g.total > 0);
  }, []);

  const filteredGroups = React.useMemo(() => {
    return COMPONENT_CATEGORIES.map((cat) => {
      if (selectedCategory !== "all" && selectedCategory !== cat.id) {
        return { category: cat, items: [] as ComponentDocEntry[] };
      }
      const items = COMPONENT_CATALOG.filter(
        (item) => item.category === cat.id && matchesComponentQuery(item, query)
      );
      return { category: cat, items };
    }).filter((g) => g.items.length > 0);
  }, [query, selectedCategory]);

  const matchedCount = React.useMemo(
    () => filteredGroups.reduce((sum, g) => sum + g.items.length, 0),
    [filteredGroups]
  );

  return (
    <div className="max-w-full min-w-0 space-y-8 py-4 sm:py-8">
      {/* Header */}
      <header className="flex flex-col gap-5 border-b border-[var(--tone-border)] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-center gap-3">
          <h1 className="tone-display-heading text-3xl font-semibold tracking-tight text-[var(--tone-ink)] sm:text-4xl">
            {isZh ? "组件库" : "Components"}
          </h1>
          <ToneBadge tone="neutral">{COMPONENT_CATALOG.length}</ToneBadge>
        </div>

        <div className="flex w-full min-w-0 items-center gap-2 sm:w-auto">
          <div className="relative min-w-0 flex-1 sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--tone-ink-faint)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isZh ? "搜索组件（中/英）..." : "Search components..."}
              aria-label={isZh ? "搜索组件" : "Search components"}
              className="tone-focus h-9 w-full min-w-0 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-input)] pr-3 pl-9 text-sm text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] placeholder:text-[var(--tone-ink-faint)]"
            />
          </div>
          <button
            type="button"
            onClick={openGlobalCommandMenu}
            aria-label={isZh ? "打开快捷搜索" : "Open command menu"}
            className="tone-focus hidden h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 text-xs text-[var(--tone-ink-muted)] transition-colors hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)] sm:inline-flex"
          >
            <ToneKbd>⌘K</ToneKbd>
          </button>
        </div>
      </header>

      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={[
            "tone-focus inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] border px-3 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
            selectedCategory === "all"
              ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
              : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
          ].join(" ")}
        >
          <span>{isZh ? "全部" : "All"}</span>
          <span className="tone-tabular opacity-70">{COMPONENT_CATALOG.length}</span>
        </button>

        {populatedCategories.map(({ category, total }) => {
          const active = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategory(category.id)}
              className={[
                "tone-focus inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] border px-3 text-xs font-medium transition-colors duration-[var(--tone-dur-micro)]",
                active
                  ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                  : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              <span>{isZh ? category.labelZh : category.labelEn}</span>
              <span className="tone-tabular opacity-70">{total}</span>
            </button>
          );
        })}
      </div>

      {/* Categorized Visual Preview Grid */}
      {matchedCount === 0 ? (
        <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-6 py-16 text-center text-sm text-[var(--tone-ink-muted)]">
          {isZh ? "没有匹配的组件" : "No matching components"}
        </div>
      ) : (
        <div className="space-y-10">
          {filteredGroups.map(({ category, items }) => (
            <section key={category.id} className="min-w-0 space-y-4">
              <div className="flex items-center gap-2">
                <h2 className="text-base font-semibold tracking-tight text-[var(--tone-ink)]">
                  {isZh ? category.labelZh : category.labelEn}
                </h2>
                <span className="tone-tabular text-xs text-[var(--tone-ink-faint)]">
                  {items.length}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <Link
                    key={item.slug}
                    to={detailRoute}
                    params={{ name: item.slug }}
                    style={{
                      contentVisibility: "auto",
                      containIntrinsicSize: "212px",
                    }}
                    className="tone-focus tone-hover-card group flex min-w-0 flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] shadow-[var(--tone-shadow-xs)]"
                  >
                    {/* Live Miniature Stage */}
                    <div
                      style={{
                        backgroundImage:
                          "radial-gradient(color-mix(in srgb, var(--tone-ink) 7%, transparent) 1px, transparent 1px)",
                        backgroundSize: "16px 16px",
                      }}
                      className="pointer-events-none relative flex h-40 w-full items-center justify-center overflow-hidden border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/65 p-4 select-none"
                    >
                      {item.renderThumbnail
                        ? item.renderThumbnail(locale)
                        : item.renderDemo(locale)}
                    </div>

                    {/* Meta Footer */}
                    <div className="flex items-center justify-between gap-2 px-4 py-3">
                      <div className="flex min-w-0 items-baseline gap-2">
                        <span className="truncate text-sm font-semibold text-[var(--tone-ink)]">
                          {item.name}
                        </span>
                        {isZh ? (
                          <span className="truncate text-xs text-[var(--tone-ink-muted)]">
                            {item.nameZh}
                          </span>
                        ) : null}
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)]" />
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

export function ComponentsPage({ initialComponent }: { initialComponent?: string }) {
  if (!initialComponent) {
    return <ComponentIndexGallery />;
  }
  return <ComponentDetailView slug={initialComponent} />;
}

function ComponentDetailView({ slug }: { slug: string }) {
  const { locale } = useGallery();
  const isZh = locale === "zh";

  const activeEntry = React.useMemo(() => findComponentEntry(slug) ?? COMPONENT_CATALOG[0], [slug]);

  const [query, setQuery] = React.useState("");
  const [mobileSheetOpen, setMobileSheetOpen] = React.useState(false);
  const [collapsedCats, setCollapsedCats] = React.useState<Record<string, boolean>>({});
  const [manifestData, setManifestData] = React.useState<ToneManifestPayload | null>(null);

  React.useEffect(() => {
    document.title = isZh
      ? `${activeEntry.name} — 组件库 ｜ Tone UI`
      : `${activeEntry.name} — Components | Tone UI`;
  }, [activeEntry.name, isZh]);

  // Enrich props & install command from /r/tone/manifest.json
  React.useEffect(() => {
    let cancelled = false;
    fetch("/r/tone/manifest.json")
      .then((res) => (res.ok ? (res.json() as Promise<ToneManifestPayload>) : null))
      .then((json) => {
        if (!cancelled && json) setManifestData(json);
      })
      .catch(() => {
        // Static catalog metadata acts as fallback.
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

  const resolvedRegistryItem = manifestEntry?.registryItem ?? activeEntry.registryItem;

  const registryUrl = React.useMemo(() => {
    const manifestCmd = manifestEntry?.installCommand;
    if (manifestCmd) {
      const match = manifestCmd.match(/https?:\/\/\S+\.json/);
      if (match) return match[0];
    }
    return `https://tonenote.chendahuang.com/r/tone/${resolvedRegistryItem}.json`;
  }, [resolvedRegistryItem, manifestEntry?.installCommand]);

  const mergedProps = React.useMemo(
    () => mergeComponentProps(activeEntry, manifestEntry),
    [activeEntry, manifestEntry]
  );

  const filteredByCategory = React.useMemo(() => {
    return COMPONENT_CATEGORIES.map((cat) => {
      const items = COMPONENT_CATALOG.filter(
        (item) => item.category === cat.id && matchesComponentQuery(item, query)
      );
      return { category: cat, items };
    }).filter((group) => group.items.length > 0);
  }, [query]);

  const activeCategoryLabel = React.useMemo(() => {
    const found = COMPONENT_CATEGORIES.find((c) => c.id === activeEntry.category);
    return found ? (isZh ? found.labelZh : found.labelEn) : activeEntry.category;
  }, [activeEntry.category, isZh]);

  const activeIndex = COMPONENT_CATALOG.findIndex((item) => item.slug === activeEntry.slug);
  const prevEntry: ComponentDocEntry | null =
    activeIndex > 0 ? COMPONENT_CATALOG[activeIndex - 1] : null;
  const nextEntry: ComponentDocEntry | null =
    activeIndex >= 0 && activeIndex < COMPONENT_CATALOG.length - 1
      ? COMPONENT_CATALOG[activeIndex + 1]
      : null;

  const indexRoute = getLocalizedComponentsRoute(locale);
  const detailRoute = getLocalizedComponentDetailRoute(locale);

  const toggleCategory = (id: string) => {
    setCollapsedCats((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderSidebarNav = (onSelectItem?: () => void) => (
    <div className="min-w-0 space-y-4">
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[var(--tone-ink-faint)]" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={isZh ? "搜索组件（中/英）..." : "Search components..."}
          aria-label={isZh ? "搜索组件" : "Search components"}
          className="tone-focus h-8 w-full min-w-0 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] pr-2.5 pl-8 text-xs text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-faint)]"
        />
      </div>

      <Link
        to={indexRoute}
        onClick={onSelectItem}
        className="tone-focus flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
      >
        <span className="inline-flex items-center gap-1.5">
          <Grid2x2 className="h-3.5 w-3.5" />
          <span>{isZh ? "全部组件" : "All Components"}</span>
        </span>
        <span className="tone-tabular text-[11px] text-[var(--tone-ink-faint)]">
          {COMPONENT_CATALOG.length}
        </span>
      </Link>

      <nav aria-label={isZh ? "组件目录" : "Component catalog"} className="space-y-4">
        {filteredByCategory.map(({ category, items }) => {
          const isCollapsed = !query.trim() && (collapsedCats[category.id] ?? false);
          return (
            <div key={category.id} className="space-y-1">
              <button
                type="button"
                onClick={() => toggleCategory(category.id)}
                className="tone-focus flex w-full cursor-pointer items-center justify-between rounded px-2 py-1 text-left text-[11px] font-semibold tracking-[0.04em] text-[var(--tone-ink-faint)] uppercase transition-colors hover:text-[var(--tone-ink)]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <span>{isZh ? category.labelZh : category.labelEn}</span>
                  <span className="tone-tabular font-normal opacity-75">{items.length}</span>
                </span>
                <ChevronDown
                  className={`h-3 w-3 transition-transform duration-[var(--tone-dur-micro)] ${
                    isCollapsed ? "-rotate-90" : ""
                  }`}
                />
              </button>

              {!isCollapsed ? (
                <ul className="space-y-0.5">
                  {items.map((item) => {
                    const active = item.slug === activeEntry.slug;
                    return (
                      <li key={item.slug}>
                        <Link
                          to={detailRoute}
                          params={{ name: item.slug }}
                          onClick={onSelectItem}
                          aria-current={active ? "page" : undefined}
                          className={[
                            "tone-focus flex items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-sm transition-colors duration-[var(--tone-dur-micro)]",
                            active
                              ? "bg-[var(--tone-primary)] font-medium text-[var(--tone-ink-on-primary)]"
                              : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                          ].join(" ")}
                        >
                          <span className="truncate">{item.name}</span>
                          {isZh ? (
                            <span
                              className={[
                                "shrink-0 text-[11px]",
                                active
                                  ? "text-[var(--tone-ink-on-primary)]/75"
                                  : "text-[var(--tone-ink-faint)]",
                              ].join(" ")}
                            >
                              {item.nameZh}
                            </span>
                          ) : null}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </div>
          );
        })}
      </nav>
    </div>
  );

  return (
    <div className="grid max-w-full min-w-0 grid-cols-1 gap-6 py-4 lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-10 lg:py-6">
      {/* Left Sidebar Navigation (Desktop) */}
      <aside className="hidden min-w-0 lg:block">
        <div className="tone-scrollbar sticky top-20 max-h-[calc(100dvh-6.5rem)] overflow-y-auto pr-1">
          {renderSidebarNav()}
        </div>
      </aside>

      {/* Mobile Component Switcher Bar + Drawer Sheet (Zero Horizontal Overflow at 390px) */}
      <div className="flex max-w-full min-w-0 items-center justify-between gap-2 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileSheetOpen(true)}
          className="tone-focus flex h-10 min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 text-left text-sm shadow-[var(--tone-shadow-xs)]"
        >
          <span className="flex min-w-0 items-center gap-2">
            <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-muted)]" />
            <span className="truncate text-xs text-[var(--tone-ink-faint)]">
              {activeCategoryLabel}
            </span>
            <span className="text-[var(--tone-border-strong)]">/</span>
            <span className="truncate font-medium text-[var(--tone-ink)]">{activeEntry.name}</span>
          </span>
          <ChevronDown className="h-4 w-4 shrink-0 text-[var(--tone-ink-muted)]" />
        </button>

        <Link
          to={indexRoute}
          aria-label={isZh ? "全部组件" : "All components"}
          className="tone-focus inline-flex h-10 shrink-0 items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 text-xs font-medium text-[var(--tone-ink-secondary)]"
        >
          <Grid2x2 className="h-4 w-4" />
        </Link>

        <ToneSheet
          open={mobileSheetOpen}
          onClose={() => setMobileSheetOpen(false)}
          side="bottom"
          title={
            isZh
              ? `组件目录 (${COMPONENT_CATALOG.length})`
              : `Components (${COMPONENT_CATALOG.length})`
          }
          locale={locale}
        >
          <div className="pb-6">{renderSidebarNav(() => setMobileSheetOpen(false))}</div>
        </ToneSheet>
      </div>

      {/* Main Component Documentation Column */}
      <article className="max-w-full min-w-0 space-y-8">
        {/* Heading */}
        <header className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[var(--tone-border)] pb-5">
          <div className="flex min-w-0 flex-wrap items-baseline gap-2.5">
            <h1 className="tone-display-heading text-3xl font-semibold tracking-tight text-[var(--tone-ink)] sm:text-4xl">
              {activeEntry.name}
            </h1>
            {isZh ? (
              <span className="text-base font-medium text-[var(--tone-ink-muted)]">
                {activeEntry.nameZh}
              </span>
            ) : null}
          </div>
          <code
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 text-xs text-[var(--tone-ink-secondary)]"
          >
            {activeEntry.exportName}
          </code>
        </header>

        {/* Live Preview & Highlighted Code */}
        <section className="max-w-full min-w-0">
          <CodePreviewCard
            key={activeEntry.slug}
            locale={locale}
            code={activeEntry.code}
            align={activeEntry.wideStage ? "start" : "center"}
          >
            {activeEntry.renderDemo(locale)}
          </CodePreviewCard>
        </section>

        {/* Installation */}
        <section className="max-w-full min-w-0 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-sm font-semibold text-[var(--tone-ink)]">
              {isZh ? "安装" : "Install"}
            </h2>
            <a
              href={`/r/tone/${resolvedRegistryItem}.json`}
              target="_blank"
              rel="noreferrer"
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="text-xs text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              {resolvedRegistryItem}.json ↗
            </a>
          </div>
          <InstallCommand registryUrl={registryUrl} locale={locale} defaultPm="npm" />
        </section>

        {/* Props Table (Hydrated from /r/tone/manifest.json AST) */}
        <section className="max-w-full min-w-0 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-[var(--tone-ink)]">Props</h2>
            <span className="tone-tabular text-xs text-[var(--tone-ink-faint)]">
              {mergedProps.length}
            </span>
          </div>
          <div className="tone-scrollbar max-w-full overflow-x-auto rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
            <table className="w-full min-w-[520px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]">
                  <th className="px-4 py-2.5 font-medium">{isZh ? "属性" : "Prop"}</th>
                  <th className="px-4 py-2.5 font-medium">{isZh ? "类型" : "Type"}</th>
                  <th className="px-4 py-2.5 font-medium">{isZh ? "默认值" : "Default"}</th>
                  <th className="px-4 py-2.5 font-medium">{isZh ? "说明" : "Description"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--tone-border-subtle)]">
                {mergedProps.map((prop) => {
                  const desc = isZh
                    ? (prop.descriptionZh ?? prop.descriptionEn ?? "—")
                    : (prop.descriptionEn ?? prop.descriptionZh ?? "—");
                  return (
                    <tr key={prop.name} className="align-top">
                      <td
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="px-4 py-3 font-medium whitespace-nowrap text-[var(--tone-ink)]"
                      >
                        {prop.name}
                        {prop.required ? (
                          <span className="ml-0.5 text-[var(--tone-danger)]">*</span>
                        ) : null}
                      </td>
                      <td
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="px-4 py-3 break-words text-[var(--tone-accent-ink)]"
                      >
                        {prop.type}
                      </td>
                      <td
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="px-4 py-3 whitespace-nowrap text-[var(--tone-ink-faint)]"
                      >
                        {prop.defaultValue ?? "—"}
                      </td>
                      <td className="px-4 py-3 text-[var(--tone-ink-secondary)]">{desc}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Prev / Next Component Navigation */}
        <nav
          aria-label={isZh ? "上下组件导航" : "Component pagination"}
          className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tone-border)] pt-6"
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
            <Link
              to={indexRoute}
              className="tone-focus inline-flex items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2 text-xs font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
            >
              <Grid2x2 className="h-3.5 w-3.5" />
              <span>{isZh ? "全部组件" : "All"}</span>
            </Link>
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
