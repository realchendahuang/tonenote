import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import type { Locale } from "@tonenote/core";
import * as React from "react";
import {
  CatalogDetailView,
  preloadCatalogDetailPrerenderData,
  preloadCatalogSlug,
} from "@/components/docs/catalog-detail-view";
import {
  COMPONENT_INDEX_CATEGORIES,
  COMPONENT_ONLY_INDEX,
  findComponentIndexEntry,
  getCatalogKind,
  getComponentIndexCategory,
  matchesComponentIndexQuery,
  type CatalogChunkId,
  type ComponentIndexCategoryId,
} from "@/components/docs/catalog-index";
import {
  loadCatalogChunk,
  resolvedCatalogBySlug,
  resolvedCatalogChunks,
} from "@/components/docs/catalog-loader";
import { CatalogPreviewCard } from "@/components/docs/catalog-preview-card";
import {
  CONTENT_OVERVIEW_COL,
  ContentIndexHeader,
  ContentIndexRow,
} from "@/components/site/content-shell";
import { DocsShell } from "@/components/site/docs-shell";
import { PlainLink } from "@/components/site/plain-link";
import {
  CATALOG_CHUNK_TO_CONTENT_SECTION,
  ensureContentLocale,
  hasLoadedContentDictionary,
  needsContentLocale,
  useLocaleCopy,
} from "@/lib/i18n";
import {
  getLocalizedComponentDetailRoute,
  getLocalizedComponentsRoute,
  getLocalizedSystemRoute,
} from "@/lib/locale-url";
import { getComponentIndexCategoryLabel } from "@/lib/taxonomy";
import { useGallery } from "@/state/gallery-store";

export { seedToneManifestForPrerender } from "@/components/docs/catalog-detail-view";

export async function preloadComponentsPrerenderData(slug?: string): Promise<void> {
  await preloadCatalogDetailPrerenderData(slug, "component");
}

function ComponentIndexGallery() {
  const { locale } = useGallery();
  const t = useLocaleCopy("components-meta", locale);
  const detailRoute = getLocalizedComponentDetailRoute(locale);

  const VALID_CATEGORY_IDS = React.useMemo(
    () => new Set<string>(COMPONENT_INDEX_CATEGORIES.map((c) => c.id)),
    []
  );

  const readFiltersFromUrl = React.useCallback(() => {
    if (typeof window === "undefined") {
      return {
        q: "",
        cat: "all" as "all" | ComponentIndexCategoryId,
        view: "preview" as "preview" | "index",
      };
    }
    const params = new URLSearchParams(window.location.search);
    const rawQ = params.get("q") ?? "";
    const rawCat = params.get("cat") ?? "all";
    const rawView = params.get("view") ?? "preview";
    return {
      q: rawQ,
      cat: (VALID_CATEGORY_IDS.has(rawCat) ? rawCat : "all") as "all" | ComponentIndexCategoryId,
      view: (rawView === "index" ? "index" : "preview") as "preview" | "index",
    };
  }, [VALID_CATEGORY_IDS]);

  const [query, setQuery] = React.useState(() => readFiltersFromUrl().q);
  const [selectedCategory, setSelectedCategory] = React.useState<"all" | ComponentIndexCategoryId>(
    () => readFiltersFromUrl().cat
  );
  const [viewMode, setViewMode] = React.useState<"preview" | "index">(
    () => readFiltersFromUrl().view
  );
  const [, setChunkVersion] = React.useState(0);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (query.trim()) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    if (selectedCategory !== "all") url.searchParams.set("cat", selectedCategory);
    else url.searchParams.delete("cat");
    if (viewMode !== "preview") url.searchParams.set("view", viewMode);
    else url.searchParams.delete("view");
    const next = `${url.pathname}${url.search}${url.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next !== current) {
      window.history.replaceState(window.history.state, "", next);
    }
  }, [query, selectedCategory, viewMode]);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const onPopState = () => {
      const next = readFiltersFromUrl();
      setQuery(next.q);
      setSelectedCategory(next.cat);
      setViewMode(next.view);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [readFiltersFromUrl]);

  React.useEffect(() => {
    if (!shouldSyncDocumentTitle()) return;
    document.title = t("组件 ｜ Tone UI", "Components — Tone UI");
  }, [t]);

  const visibleCategories = React.useMemo(() => {
    return COMPONENT_INDEX_CATEGORIES.map((cat) => ({
      category: cat,
      total: COMPONENT_ONLY_INDEX.filter((item) => getComponentIndexCategory(item) === cat.id)
        .length,
    })).filter((g) => g.total > 0);
  }, []);

  const filteredGroups = React.useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return COMPONENT_INDEX_CATEGORIES.filter(
      (cat) => selectedCategory === "all" || selectedCategory === cat.id
    )
      .map((cat) => {
        const items = COMPONENT_ONLY_INDEX.filter(
          (item) =>
            getComponentIndexCategory(item) === cat.id &&
            (matchesComponentIndexQuery(item, query) ||
              (normalizedQuery.length > 0 &&
                t(item.nameZh, item.name).toLowerCase().includes(normalizedQuery)))
        );
        return { category: cat, items };
      })
      .filter((g) => g.items.length > 0);
  }, [query, selectedCategory, t]);

  const mountedRef = React.useRef(true);
  React.useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const ensureChunkLoaded = React.useCallback(
    (chunk: CatalogChunkId) => {
      const section = CATALOG_CHUNK_TO_CONTENT_SECTION[chunk];
      if (needsContentLocale(locale) && !hasLoadedContentDictionary(locale, section)) {
        void ensureContentLocale(locale, section);
      }
      if (resolvedCatalogChunks.has(chunk)) return;
      void loadCatalogChunk(chunk)
        .then(() => {
          if (mountedRef.current) {
            setChunkVersion((v) => v + 1);
          }
        })
        .catch(() => {});
    },
    [locale]
  );

  React.useEffect(() => {
    if (!needsContentLocale(locale)) return;
    for (const chunk of resolvedCatalogChunks.keys()) {
      const section = CATALOG_CHUNK_TO_CONTENT_SECTION[chunk];
      if (!hasLoadedContentDictionary(locale, section)) {
        void ensureContentLocale(locale, section);
      }
    }
  }, [locale]);

  // Only eagerly load chunks when the user narrows to a specific category or search query;
  // in default "All" preview mode, chunks load lazily as tiles enter the viewport via LiveTileStage.
  const activeFilteredChunks = React.useMemo(() => {
    if (viewMode !== "preview") return [] as CatalogChunkId[];
    if (selectedCategory === "all" && !query.trim()) {
      return [] as CatalogChunkId[];
    }
    const seen = new Set<CatalogChunkId>();
    for (const group of filteredGroups) {
      for (const item of group.items) {
        seen.add(item.chunk);
      }
    }
    return Array.from(seen);
  }, [filteredGroups, query, selectedCategory, viewMode]);

  React.useEffect(() => {
    for (const chunk of activeFilteredChunks) {
      ensureChunkLoaded(chunk);
    }
  }, [activeFilteredChunks, ensureChunkLoaded]);

  const matchedCount = React.useMemo(
    () => filteredGroups.reduce((sum, g) => sum + g.items.length, 0),
    [filteredGroups]
  );

  const hasActiveFilters = Boolean(query.trim()) || selectedCategory !== "all";

  const scrollCatalogTopIfPast = React.useCallback(() => {
    if (typeof window === "undefined") return;
    const el = document.getElementById("system-catalog");
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < 110) {
      const reduced =
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.getAttribute("data-tone-motion") === "instant";
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }
  }, []);

  const handleCategoryChange = (next: "all" | ComponentIndexCategoryId) => {
    setSelectedCategory(next);
    window.requestAnimationFrame(scrollCatalogTopIfPast);
  };

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    window.requestAnimationFrame(scrollCatalogTopIfPast);
  };

  return (
    <DocsShell onPreloadSlug={preloadCatalogSlug}>
      <article className={CONTENT_OVERVIEW_COL}>
        <ContentIndexHeader<"all" | ComponentIndexCategoryId>
          locale={locale}
          title={t("组件", "Components")}
          query={query}
          onQueryChange={setQuery}
          searchPlaceholder={t("搜索组件…", "Search…")}
          searchAriaLabel={t("搜索组件", "Search components")}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          categories={[
            { value: "all", label: t("全部", "All") },
            ...visibleCategories.map(({ category }) => ({
              value: category.id,
              label: getComponentIndexCategoryLabel(category.id, locale),
            })),
          ]}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          categoryAriaLabel={t("组件分类", "Component categories")}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={resetFilters}
        />

        {/* Clean Catalog Grid */}
        <section
          id="system-catalog"
          aria-label={t("组件目录", "Component catalog")}
          className="min-w-0 scroll-mt-[calc(7.5rem+var(--tone-safe-top)+0.5rem)]"
        >
          {matchedCount === 0 ? (
            <div className="space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-stage)] px-6 py-14 text-center text-sm text-[var(--tone-ink-muted)]">
              <p>{t("没有匹配的组件", "No matching components")}</p>
              {hasActiveFilters ? (
                <ToneButton variant="secondary" size="sm" onClick={resetFilters}>
                  {t("重置筛选", "Reset filters")}
                </ToneButton>
              ) : null}
            </div>
          ) : (
            <div className="space-y-8">
              {filteredGroups.map(({ category, items }) => {
                return (
                  <div key={category.id} className="min-w-0 space-y-3">
                    <div className="border-b border-[var(--tone-border)] pb-2.5">
                      <h2 className="text-[length:calc(16px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                        {getComponentIndexCategoryLabel(category.id, locale)}
                      </h2>
                    </div>

                    {viewMode === "index" ? (
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                        {items.map((item) => (
                          <ContentIndexRow
                            key={item.slug}
                            label={t(item.nameZh, item.name)}
                            to={detailRoute}
                            params={{ name: item.slug }}
                            onPointerEnter={() => preloadCatalogSlug(item.slug)}
                            onFocus={() => preloadCatalogSlug(item.slug)}
                            className="[contain-intrinsic-size:auto_52px] [content-visibility:auto]"
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {items.map((item) => {
                          const docEntry = resolvedCatalogBySlug.get(item.slug);
                          const title = t(item.nameZh, item.name);
                          return (
                            <CatalogPreviewCard
                              key={item.slug}
                              to={detailRoute}
                              slug={item.slug}
                              title={title}
                              stageAriaLabel={t("{name} 预览", "{name} preview", {
                                name: title,
                              })}
                              linkAriaLabel={t("查看「{name}」详情", "View {name} details", {
                                name: title,
                              })}
                              className="[contain-intrinsic-size:auto_222px]"
                              stageClassName="h-[172px] px-5 py-6"
                              ready={Boolean(docEntry)}
                              onReveal={() => ensureChunkLoaded(item.chunk)}
                              onPreload={() => preloadCatalogSlug(item.slug)}
                            >
                              {docEntry ? (
                                docEntry.renderThumbnail ? (
                                  docEntry.renderThumbnail(locale)
                                ) : (
                                  docEntry.renderDemo(locale)
                                )
                              ) : (
                                <div
                                  aria-hidden="true"
                                  className="tone-skeleton h-16 w-32 rounded-[var(--tone-radius-md)]"
                                />
                              )}
                            </CatalogPreviewCard>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </article>
    </DocsShell>
  );
}

function toRouteTitleKey(raw: string): string {
  const url = new URL(raw, window.location.origin);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  return `${path}|${url.searchParams.get("lang") ?? ""}`;
}

function shouldSyncDocumentTitle(): boolean {
  if (typeof window === "undefined") return false;
  const win = window as Window & { __toneClientNavigated?: boolean };
  if (win.__toneClientNavigated) return true;
  try {
    const navEntry = window.performance?.getEntriesByType?.("navigation")?.[0];
    if (!navEntry?.name) return true;
    if (toRouteTitleKey(window.location.href) === toRouteTitleKey(navEntry.name)) return false;
    win.__toneClientNavigated = true;
    return true;
  } catch {
    return true;
  }
}

function UnknownComponentView({ slug, locale }: { slug: string; locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);

  React.useEffect(() => {
    if (!shouldSyncDocumentTitle()) return;
    document.title = t("未找到组件 ｜ Tone UI", "Component Not Found — Tone UI");
  }, [t]);

  return (
    <DocsShell>
      <div className="mx-auto flex w-full max-w-[760px] flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <div className="w-full rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)] px-6 py-20">
          <p className="font-mono text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
            404
          </p>
          <h1 className="tone-display-heading mt-2 text-[length:calc(28px*var(--tone-font-scale,1))] leading-[1.15] text-[var(--tone-ink)] sm:text-[length:calc(34px*var(--tone-font-scale,1))]">
            {t("没有找到该组件", "Component not found")}
          </h1>
          <p className="mt-2 font-mono text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            /components/{slug}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <PlainLink
              to={getLocalizedComponentsRoute(locale)}
              className="tone-touch-target tone-focus tone-pressable inline-flex h-9 items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-4 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
            >
              {t("浏览全部组件", "All Components")}
            </PlainLink>
            <PlainLink
              to={getLocalizedSystemRoute(locale)}
              className="tone-touch-target tone-focus tone-pressable inline-flex h-9 items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
            >
              {t("设计系统", "Design System")}
            </PlainLink>
          </div>
        </div>
      </div>
    </DocsShell>
  );
}

export function ComponentsPage({ initialComponent }: { initialComponent?: string }) {
  const { locale } = useGallery();
  if (!initialComponent) {
    return <ComponentIndexGallery />;
  }
  const indexEntry = findComponentIndexEntry(initialComponent);
  if (!indexEntry || getCatalogKind(indexEntry) !== "component") {
    return <UnknownComponentView slug={initialComponent} locale={locale} />;
  }
  return <CatalogDetailView entry={indexEntry} kind="component" />;
}
