import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import type { Locale } from "@tonenote/core";
import * as React from "react";
import { CatalogPreviewCard } from "@/components/docs/catalog-preview-card";
import {
  CONTENT_OVERVIEW_COL,
  ContentIndexHeader,
  ContentIndexRow,
} from "@/components/site/content-shell";
import { matchesTopicQuery, SystemTopicIcon } from "@/components/system/system-shell";
import { SystemThumbnail } from "@/components/system/system-thumbnails";
import {
  getTopicsByGroup,
  SYSTEM_GROUPS,
  type SystemGroupId,
  type SystemTopic,
} from "@/components/system/system-topics";
import { useLocaleCopy } from "@/lib/i18n/content-engine";
import { getLocalizedSystemTopicRoute } from "@/lib/locale-url";

type OverviewFilter = "all" | SystemGroupId;

export function SystemOverview({
  locale,
  onPreloadTopic,
}: {
  locale: Locale;
  onPreloadTopic?: (topic: SystemTopic) => void;
}): React.ReactElement {
  const t = useLocaleCopy("system-meta", locale);
  const detailRoute = getLocalizedSystemTopicRoute(locale);

  const validGroupIds = React.useMemo(
    () => new Set<string>(SYSTEM_GROUPS.map((group) => group.id)),
    []
  );

  const readFiltersFromUrl = React.useCallback(() => {
    if (typeof window === "undefined") {
      return {
        q: "",
        cat: "all" as OverviewFilter,
        view: "preview" as "preview" | "index",
      };
    }
    const params = new URLSearchParams(window.location.search);
    const rawQ = params.get("q") ?? "";
    const rawCat = params.get("cat") ?? "all";
    const rawView = params.get("view") ?? "preview";
    const forceAllForHash = window.location.hash.startsWith("#group-");
    return {
      q: rawQ,
      cat: (!forceAllForHash && validGroupIds.has(rawCat) ? rawCat : "all") as OverviewFilter,
      view: (rawView === "index" ? "index" : "preview") as "preview" | "index",
    };
  }, [validGroupIds]);

  const [query, setQuery] = React.useState(() => readFiltersFromUrl().q);
  const [activeGroup, setActiveGroup] = React.useState<OverviewFilter>(
    () => readFiltersFromUrl().cat
  );
  const [viewMode, setViewMode] = React.useState<"preview" | "index">(
    () => readFiltersFromUrl().view
  );

  // Sync `?q=&cat=&view=` query params cleanly while preserving `#group-*` hashes.
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (query.trim()) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    if (activeGroup !== "all") url.searchParams.set("cat", activeGroup);
    else url.searchParams.delete("cat");
    if (viewMode !== "preview") url.searchParams.set("view", viewMode);
    else url.searchParams.delete("view");
    const next = `${url.pathname}${url.search}${url.hash}`;
    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (next !== current) {
      window.history.replaceState(window.history.state, "", next);
    }
  }, [activeGroup, query, viewMode]);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const onPopState = () => {
      const next = readFiltersFromUrl();
      setQuery(next.q);
      setActiveGroup(next.cat);
      setViewMode(next.view);
    };
    const onHashChange = () => {
      if (window.location.hash.startsWith("#group-")) {
        setActiveGroup("all");
      }
    };
    window.addEventListener("popstate", onPopState);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [readFiltersFromUrl]);

  const filteredGroups = React.useMemo(() => {
    const trimmed = query.trim();
    const q = trimmed.toLowerCase();
    return SYSTEM_GROUPS.filter((group) => activeGroup === "all" || group.id === activeGroup)
      .map((group) => {
        const groupTitleMatched =
          q.length > 0 &&
          (group.titleZh.toLowerCase().includes(q) ||
            group.titleEn.toLowerCase().includes(q) ||
            t(group.titleZh, group.titleEn).toLowerCase().includes(q) ||
            group.id.toLowerCase().includes(q));
        const groupTopics = getTopicsByGroup(group.id);
        const items = groupTitleMatched
          ? groupTopics
          : groupTopics.filter((topic) =>
              matchesTopicQuery(topic, q, t(topic.titleZh, topic.titleEn))
            );
        return { group, items };
      })
      .filter((entry) => entry.items.length > 0);
  }, [activeGroup, query, t]);

  const matchedCount = React.useMemo(
    () => filteredGroups.reduce((sum, entry) => sum + entry.items.length, 0),
    [filteredGroups]
  );

  const hasActiveFilters = Boolean(query.trim()) || activeGroup !== "all";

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

  const handleCategoryChange = (next: OverviewFilter) => {
    setActiveGroup(next);
    window.requestAnimationFrame(scrollCatalogTopIfPast);
  };

  const resetFilters = () => {
    setQuery("");
    setActiveGroup("all");
    window.requestAnimationFrame(scrollCatalogTopIfPast);
  };

  const categoryOptions = React.useMemo(
    () => [
      { value: "all" as const, label: t("全部", "All") },
      ...SYSTEM_GROUPS.map((group) => ({
        value: group.id as OverviewFilter,
        label: t(group.shortZh, group.shortEn),
      })),
    ],
    [t]
  );

  return (
    <article id="system-overview" className={CONTENT_OVERVIEW_COL}>
      <ContentIndexHeader<OverviewFilter>
        locale={locale}
        title={t("设计系统", "Design System")}
        query={query}
        onQueryChange={setQuery}
        searchPlaceholder={t("搜索规范…", "Search topics…")}
        searchAriaLabel={t("搜索设计系统", "Search design system")}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        categories={categoryOptions}
        selectedCategory={activeGroup}
        onCategoryChange={handleCategoryChange}
        categoryAriaLabel={t("筛选规范分组", "Filter specification groups")}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={resetFilters}
      />

      <section
        id="system-catalog"
        aria-label={t("设计系统目录", "Design system directory")}
        className="min-w-0 scroll-mt-[calc(7.5rem+var(--tone-safe-top)+0.5rem)]"
      >
        {matchedCount === 0 ? (
          <div className="space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-stage)] px-6 py-14 text-center text-sm text-[var(--tone-ink-muted)]">
            <p>{t("没有找到相关内容", "Nothing matched")}</p>
            {hasActiveFilters ? (
              <ToneButton variant="secondary" size="sm" onClick={resetFilters}>
                {t("清除搜索", "Clear search")}
              </ToneButton>
            ) : null}
          </div>
        ) : (
          <div className="space-y-8">
            {filteredGroups.map(({ group, items }) => {
              const gridClassName =
                group.id === "brand"
                  ? "grid grid-cols-1 gap-3 sm:grid-cols-2"
                  : "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3";

              return (
                <section
                  key={group.id}
                  id={`group-${group.id}`}
                  className="min-w-0 scroll-mt-[calc(7.5rem+var(--tone-safe-top)+0.5rem)] space-y-3"
                >
                  <div className="border-b border-[var(--tone-border)] pb-2.5">
                    <h2 className="text-[length:calc(16px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                      {t(group.titleZh, group.titleEn)}
                    </h2>
                  </div>

                  {viewMode === "index" ? (
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                      {items.map((topic) => (
                        <ContentIndexRow
                          key={topic.slug}
                          label={t(topic.titleZh, topic.titleEn)}
                          leading={
                            <SystemTopicIcon
                              name={topic.iconName}
                              className="size-4 text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]"
                            />
                          }
                          to={detailRoute}
                          params={{ topic: topic.slug }}
                          onPointerEnter={() => onPreloadTopic?.(topic)}
                          onFocus={() => onPreloadTopic?.(topic)}
                          className="[contain-intrinsic-size:auto_52px] [content-visibility:auto]"
                        />
                      ))}
                    </div>
                  ) : (
                    <div className={gridClassName}>
                      {items.map((topic) => {
                        const title = t(topic.titleZh, topic.titleEn);
                        return (
                          <CatalogPreviewCard
                            key={topic.slug}
                            to={detailRoute}
                            params={{ topic: topic.slug }}
                            title={title}
                            stageAriaLabel={title}
                            linkAriaLabel={title}
                            className="[contain-intrinsic-size:auto_222px]"
                            stageClassName="h-[172px]"
                            onPreload={() => onPreloadTopic?.(topic)}
                          >
                            <SystemThumbnail slug={topic.slug} locale={locale} />
                          </CatalogPreviewCard>
                        );
                      })}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}
      </section>
    </article>
  );
}
