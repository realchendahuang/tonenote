import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import type { Locale } from "@tonenote/core";
import * as React from "react";
import {
  CatalogDetailView,
  preloadCatalogDetailPrerenderData,
  preloadCatalogSlug,
} from "@/components/docs/catalog-detail-view";
import {
  PATTERN_CATALOG_INDEX,
  PATTERN_CATEGORIES,
  findComponentIndexEntry,
  getCatalogKind,
  getPatternCategory,
  matchesComponentIndexQuery,
  type PatternCategoryId,
} from "@/components/docs/catalog-index";
import { CatalogPreviewCard } from "@/components/docs/catalog-preview-card";
import { PatternThumbnail } from "@/components/docs/catalog/pattern-thumbnails";
import {
  CONTENT_OVERVIEW_COL,
  ContentIndexHeader,
  ContentIndexRow,
} from "@/components/site/content-shell";
import { DocsShell } from "@/components/site/docs-shell";
import { PlainLink } from "@/components/site/plain-link";
import { getSiteMessages, pickLocalized, useLocaleCopy } from "@/lib/i18n";
import {
  getLocalizedPatternDetailRoute,
  getLocalizedPatternsRoute,
  getLocalizedSystemRoute,
} from "@/lib/locale-url";
import { getPatternCategoryLabel } from "@/lib/taxonomy";
import { useGallery } from "@/state/gallery-store";

export async function preloadPatternsPrerenderData(slug?: string): Promise<void> {
  await preloadCatalogDetailPrerenderData(slug, "pattern");
}

function UnknownPatternView({ slug, locale }: { slug: string; locale: Locale }) {
  const t = useLocaleCopy("components-meta", locale);

  React.useEffect(() => {
    document.title = t("未找到场景 ｜ Tone UI", "Pattern Not Found — Tone UI");
  }, [t]);

  return (
    <DocsShell mode="patterns">
      <div className="mx-auto flex w-full max-w-[760px] flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <div className="w-full rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)] px-6 py-20">
          <p className="font-mono text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
            404
          </p>
          <h1 className="tone-display-heading mt-2 text-[length:calc(28px*var(--tone-font-scale,1))] leading-[1.15] text-[var(--tone-ink)] sm:text-[length:calc(34px*var(--tone-font-scale,1))]">
            {t("没有找到该场景", "Pattern not found")}
          </h1>
          <p className="mt-2 font-mono text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            /patterns/{slug}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <PlainLink
              to={getLocalizedPatternsRoute(locale)}
              className="tone-touch-target tone-focus tone-pressable inline-flex h-9 items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-4 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
            >
              {t("浏览全部场景", "All Patterns")}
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

function PatternsIndexGallery() {
  const { locale } = useGallery();
  const messages = getSiteMessages(locale);
  const t = useLocaleCopy("components-meta", locale);
  const detailRoute = getLocalizedPatternDetailRoute(locale);

  const validCategoryIds = React.useMemo(
    () => new Set<string>(PATTERN_CATEGORIES.map((c) => c.id)),
    []
  );

  const readFiltersFromUrl = React.useCallback(() => {
    if (typeof window === "undefined") {
      return {
        q: "",
        cat: "all" as "all" | PatternCategoryId,
        view: "preview" as "preview" | "index",
      };
    }
    const params = new URLSearchParams(window.location.search);
    const rawQ = params.get("q") ?? "";
    const rawCat = params.get("cat") ?? "all";
    const rawView = params.get("view") ?? "preview";
    return {
      q: rawQ,
      cat: (validCategoryIds.has(rawCat) ? rawCat : "all") as "all" | PatternCategoryId,
      view: (rawView === "index" ? "index" : "preview") as "preview" | "index",
    };
  }, [validCategoryIds]);

  const [query, setQuery] = React.useState(() => readFiltersFromUrl().q);
  const [selectedCategory, setSelectedCategory] = React.useState<"all" | PatternCategoryId>(
    () => readFiltersFromUrl().cat
  );
  const [viewMode, setViewMode] = React.useState<"preview" | "index">(
    () => readFiltersFromUrl().view
  );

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
    document.title = `${messages.nav.patterns} ｜ Tone UI`;
  }, [messages.nav.patterns]);

  const filteredGroups = React.useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return PATTERN_CATEGORIES.filter(
      (cat) => selectedCategory === "all" || selectedCategory === cat.id
    )
      .map((cat) => {
        const items = PATTERN_CATALOG_INDEX.filter(
          (item) =>
            getPatternCategory(item) === cat.id &&
            (matchesComponentIndexQuery(item, query) ||
              (normalizedQuery.length > 0 &&
                t(item.nameZh, item.name).toLowerCase().includes(normalizedQuery)))
        );
        return { category: cat, items };
      })
      .filter((g) => g.items.length > 0);
  }, [query, selectedCategory, t]);

  const matchedCount = React.useMemo(
    () => filteredGroups.reduce((sum, g) => sum + g.items.length, 0),
    [filteredGroups]
  );

  const hasActiveFilters = Boolean(query.trim()) || selectedCategory !== "all";

  const scrollCatalogTopIfPast = React.useCallback(() => {
    if (typeof window === "undefined") return;
    const el = document.getElementById("patterns-catalog");
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < 110) {
      const reduced =
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.getAttribute("data-tone-motion") === "instant";
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    }
  }, []);

  const handleCategoryChange = (next: "all" | PatternCategoryId) => {
    setSelectedCategory(next);
    window.requestAnimationFrame(scrollCatalogTopIfPast);
  };

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    window.requestAnimationFrame(scrollCatalogTopIfPast);
  };

  const emptyText = pickLocalized(locale, {
    en: "No matching patterns",
    zh: "没有匹配的场景",
    "zh-tw": "沒有符合的場景",
    ja: "一致するパターンがありません",
    ko: "일치하는 패턴이 없습니다",
    fr: "Aucun modèle correspondant",
    de: "Keine passenden Muster",
    es: "No hay patrones coincidentes",
    pt: "Nenhum padrão encontrado",
    ar: "لا توجد أنماط مطابقة",
  });

  const searchPlaceholder = pickLocalized(locale, {
    en: "Search patterns…",
    zh: "搜索场景…",
    "zh-tw": "搜尋場景…",
    ja: "パターンを検索…",
    ko: "패턴 검색…",
    fr: "Rechercher…",
    de: "Suchen…",
    es: "Buscar…",
    pt: "Buscar…",
    ar: "ابحث في الأنماط…",
  });

  return (
    <DocsShell mode="patterns" onPreloadSlug={preloadCatalogSlug}>
      <article className={CONTENT_OVERVIEW_COL}>
        <ContentIndexHeader<"all" | PatternCategoryId>
          locale={locale}
          title={messages.nav.patterns}
          query={query}
          onQueryChange={setQuery}
          searchPlaceholder={searchPlaceholder}
          searchAriaLabel={searchPlaceholder}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          categories={[
            { value: "all", label: t("全部", "All") },
            ...PATTERN_CATEGORIES.map((category) => ({
              value: category.id,
              label: getPatternCategoryLabel(category.id, locale),
            })),
          ]}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          categoryAriaLabel={messages.nav.patterns}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={resetFilters}
        />

        {/* Balanced zero-orphan gallery: pages 6x2, workflows 7x2, editorial 3x3, ai-scenes 4x3 */}
        <section
          id="patterns-catalog"
          aria-label={messages.nav.patterns}
          className="min-w-0 scroll-mt-[calc(7.5rem+var(--tone-safe-top)+0.5rem)]"
        >
          {matchedCount === 0 ? (
            <div className="space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-stage)] px-6 py-14 text-center text-sm text-[var(--tone-ink-muted)]">
              <p>{emptyText}</p>
              {hasActiveFilters ? (
                <ToneButton variant="secondary" size="sm" onClick={resetFilters}>
                  {t("重置筛选", "Reset filters")}
                </ToneButton>
              ) : null}
            </div>
          ) : (
            <div className="space-y-10">
              {filteredGroups.map(({ category, items }) => {
                const isWideGroup = category.id === "pages";
                const isTwoColWorkflow = category.id === "workflows";
                const gridClassName = isWideGroup
                  ? "grid grid-cols-1 gap-4 md:grid-cols-2"
                  : isTwoColWorkflow
                    ? "grid grid-cols-1 gap-3.5 sm:grid-cols-2"
                    : "grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3";
                return (
                  <div key={category.id} className="min-w-0 space-y-3.5">
                    <div className="border-b border-[var(--tone-border)] pb-2.5">
                      <h2 className="text-[length:calc(16px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                        {getPatternCategoryLabel(category.id, locale)}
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
                            className="min-h-[46px]"
                          />
                        ))}
                      </div>
                    ) : (
                      <div className={gridClassName}>
                        {items.map((item) => {
                          const title = t(item.nameZh, item.name);
                          return (
                            <CatalogPreviewCard
                              key={item.slug}
                              to={detailRoute}
                              slug={item.slug}
                              title={title}
                              stageAriaLabel={t("{name} 预览", "{name} preview", { name: title })}
                              linkAriaLabel={t("查看「{name}」详情", "View {name} details", {
                                name: title,
                              })}
                              className={
                                isWideGroup
                                  ? "[contain-intrinsic-size:auto_392px]"
                                  : isTwoColWorkflow
                                    ? "[contain-intrinsic-size:auto_340px]"
                                    : "[contain-intrinsic-size:auto_264px]"
                              }
                              stageClassName={
                                isWideGroup
                                  ? "min-h-[248px] grow p-4 sm:min-h-[296px] sm:p-5"
                                  : isTwoColWorkflow
                                    ? "min-h-[212px] grow p-3.5 sm:min-h-[240px]"
                                    : "min-h-[196px] grow p-3.5 sm:min-h-[208px]"
                              }
                              onPreload={() => preloadCatalogSlug(item.slug)}
                            >
                              <div className="flex w-full items-center justify-center">
                                <PatternThumbnail slug={item.slug} locale={locale} />
                              </div>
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

export function PatternsPage({ initialPattern }: { initialPattern?: string }) {
  const { locale } = useGallery();
  if (!initialPattern) {
    return <PatternsIndexGallery />;
  }
  const indexEntry = findComponentIndexEntry(initialPattern);
  if (!indexEntry || getCatalogKind(indexEntry) !== "pattern") {
    return <UnknownPatternView slug={initialPattern} locale={locale} />;
  }
  return <CatalogDetailView entry={indexEntry} kind="pattern" />;
}
