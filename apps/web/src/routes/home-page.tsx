import { Link, useRouterState } from "@tanstack/react-router";
import type { BrandCategory, BrandKind, CatalogBrandEntry, ColorMode } from "@tonenote/core";
import { tonenoteCatalog } from "@tonenote/core/catalog";
import { Moon, RotateCcw, Search, Sun, X } from "lucide-react";
import * as React from "react";
import { LazyBrandCoverSlot, SLEEVE_SHELL_CLASS } from "@/lib/brand-covers";
import { GALLERY_COPY, getGalleryCopy } from "@/lib/i18n";
import { getMovementCluster, type MovementClusterId } from "@/lib/style-discovery";
import { useGallery } from "@/state/gallery-store";

type CatalogFilter = "all" | BrandKind;
type PolarityFilter = "all" | ColorMode;
type CategoryFilter = "all" | BrandCategory;
type ClusterFilter = "all" | MovementClusterId;

interface DiscoveryFilterState {
  kind: CatalogFilter;
  polarity: PolarityFilter;
  category: CategoryFilter;
  cluster: ClusterFilter;
  q: string;
}

const DEFAULT_DISCOVERY_STATE: DiscoveryFilterState = {
  kind: "all",
  polarity: "all",
  category: "all",
  cluster: "all",
  q: "",
};

const MANAGED_FILTER_PARAMS = ["kind", "category", "cluster", "polarity", "q"] as const;
const HOME_PATHNAME_RE = /^\/(?:(?:zh|en)\/?)?$/;

const VALID_KINDS: ReadonlySet<BrandKind> = new Set(["brand", "movement"]);
const VALID_POLARITIES: ReadonlySet<ColorMode> = new Set(["light", "dark"]);
const VALID_CLUSTERS: ReadonlySet<MovementClusterId> = new Set([
  "retro-computing",
  "gaming-scifi",
  "print-editorial",
  "tactile-optical",
  "art-pop",
  "calm-organic",
]);
const VALID_CATEGORIES: ReadonlySet<string> = new Set<BrandCategory>([
  "ai-editorial",
  "productivity-workspace",
  "os-spatial-glass",
  "developer-tool",
  "fintech-commerce",
  "enterprise-system",
  "hardware-minimal",
  "media-publishing",
  "civic-public",
  "automotive-industrial",
  "gaming-entertainment",
  "aesthetic-movement",
  ...tonenoteCatalog.brands.map((brand) => brand.category),
]);

function parseDiscoveryStateFromSearch(search: string): DiscoveryFilterState {
  if (!search) return DEFAULT_DISCOVERY_STATE;
  const params = new URLSearchParams(search);
  const rawKind = params.get("kind");
  const rawPolarity = params.get("polarity");
  const rawCategory = params.get("category");
  const rawCluster = params.get("cluster");
  const rawQ = params.get("q");

  let kind: CatalogFilter =
    rawKind && VALID_KINDS.has(rawKind as BrandKind) ? (rawKind as BrandKind) : "all";
  const polarity: PolarityFilter =
    rawPolarity && VALID_POLARITIES.has(rawPolarity as ColorMode)
      ? (rawPolarity as ColorMode)
      : "all";
  const parsedCluster: ClusterFilter =
    rawCluster && VALID_CLUSTERS.has(rawCluster as MovementClusterId)
      ? (rawCluster as MovementClusterId)
      : "all";
  const parsedCategory: CategoryFilter =
    rawCategory && VALID_CATEGORIES.has(rawCategory) ? (rawCategory as BrandCategory) : "all";

  if (parsedCluster !== "all" && kind === "all") {
    kind = "movement";
  }

  const cluster: ClusterFilter = kind === "movement" ? parsedCluster : "all";
  const category: CategoryFilter = kind === "movement" ? "all" : parsedCategory;
  const q = rawQ?.trim() ? rawQ : "";

  return { kind, polarity, category, cluster, q };
}

function readDiscoveryStateFromWindow(): DiscoveryFilterState {
  if (typeof window === "undefined") return DEFAULT_DISCOVERY_STATE;
  return parseDiscoveryStateFromSearch(window.location.search);
}

function buildDiscoverySearch(currentSearch: string, state: DiscoveryFilterState): string {
  const params = new URLSearchParams(currentSearch);
  for (const key of MANAGED_FILTER_PARAMS) {
    params.delete(key);
  }
  if (state.kind !== "all") {
    params.set("kind", state.kind);
  }
  if (state.kind === "movement") {
    if (state.cluster !== "all") {
      params.set("cluster", state.cluster);
    }
  } else if (state.category !== "all") {
    params.set("category", state.category);
  }
  if (state.polarity !== "all") {
    params.set("polarity", state.polarity);
  }
  const trimmedQ = state.q.trim();
  if (trimmedQ) {
    params.set("q", trimmedQ);
  }
  const serialized = params.toString();
  return serialized ? `?${serialized}` : "";
}

function matchSearchToken(haystack: string, token: string): boolean {
  if (haystack.includes(token)) return true;
  if (token.includes("-")) {
    const spaced = token.replaceAll("-", " ");
    if (haystack.includes(spaced)) return true;
  }
  if (token.length >= 6 && token.endsWith("ist")) {
    const stem = token.slice(0, -3);
    if (haystack.includes(`${stem}ism`) || haystack.includes(stem)) return true;
  }
  if (token.length >= 6 && token.endsWith("ism")) {
    const stem = token.slice(0, -3);
    if (haystack.includes(`${stem}ist`)) return true;
  }
  if (
    token.length >= 5 &&
    token.endsWith("s") &&
    !token.endsWith("ss") &&
    !token.endsWith("us") &&
    !token.endsWith("is")
  ) {
    if (haystack.includes(token.slice(0, -1))) return true;
  }
  return false;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  return target.closest("[contenteditable=''], [contenteditable='true'], [role='dialog']") !== null;
}

function BrandAlbumCover({
  brand,
  index,
  eager,
  layoutKey,
}: {
  brand: CatalogBrandEntry;
  index: number;
  eager: boolean;
  layoutKey: string;
}) {
  const catalogNo = `NO. ${String(index).padStart(2, "0")}`;
  const bgHint = brand.swatches[0]?.hex ?? "#fafaf9";
  const accentHint = brand.swatches[2]?.hex ?? brand.swatches[1]?.hex ?? "#111110";
  return (
    <LazyBrandCoverSlot
      slug={brand.slug}
      catalogNo={catalogNo}
      shellClass={SLEEVE_SHELL_CLASS}
      bgHint={bgHint}
      accentHint={accentHint}
      eager={eager}
      layoutKey={layoutKey}
    />
  );
}

export function HomePage() {
  const { locale } = useGallery();
  const copy = getGalleryCopy(locale);
  const routerSearchStr = useRouterState({ select: (state) => state.location.searchStr });

  const [filters, setFilters] = React.useState<DiscoveryFilterState>(readDiscoveryStateFromWindow);
  const { kind: filter, polarity, category, cluster: movementCluster, q: searchQuery } = filters;

  const searchInputRef = React.useRef<HTMLInputElement | null>(null);
  const lastSyncedSearchRef = React.useRef<string>(
    typeof window === "undefined" ? "" : window.location.search
  );

  React.useEffect(() => {
    document.title = copy.brand.docTitle;
  }, [copy.brand.docTitle]);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const handlePopState = () => {
      const nextSearch = window.location.search;
      lastSyncedSearchRef.current = nextSearch;
      setFilters(parseDiscoveryStateFromSearch(nextSearch));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    if (
      routerSearchStr === window.location.search &&
      routerSearchStr !== lastSyncedSearchRef.current
    ) {
      lastSyncedSearchRef.current = routerSearchStr;
      setFilters(parseDiscoveryStateFromSearch(routerSearchStr));
    }
  }, [routerSearchStr]);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key !== "/" ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.defaultPrevented ||
        event.isComposing
      ) {
        return;
      }
      if (isEditableTarget(event.target) || isEditableTarget(document.activeElement)) {
        return;
      }
      const input = searchInputRef.current;
      if (!input) return;
      event.preventDefault();
      input.focus();
      input.select();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const indexedBrands = React.useMemo(
    () =>
      tonenoteCatalog.brands.map((brand, idx) => {
        const zhShortTag = brand.shortTag?.zh ?? "";
        const enShortTag = brand.shortTag?.en ?? "";
        const fallbackZhShortTag = GALLERY_COPY.zh.home.shortTags[brand.slug] ?? "";
        const fallbackEnShortTag = GALLERY_COPY.en.home.shortTags[brand.slug] ?? "";
        const zhCategory = GALLERY_COPY.zh.home.categories[brand.category] ?? "";
        const enCategory = GALLERY_COPY.en.home.categories[brand.category] ?? "";
        const cluster = brand.kind === "movement" ? getMovementCluster(brand.slug) : undefined;
        const zhCluster = cluster ? (GALLERY_COPY.zh.home.movementClusters[cluster] ?? "") : "";
        const enCluster = cluster ? (GALLERY_COPY.en.home.movementClusters[cluster] ?? "") : "";
        const tags = brand.tags ?? [];
        const searchHaystack = [
          brand.name.zh,
          brand.name.en,
          brand.slug,
          brand.slug.replaceAll("-", " "),
          brand.category,
          brand.category.replaceAll("-", " "),
          zhCategory,
          enCategory,
          cluster ?? "",
          cluster ? cluster.replaceAll("-", " ") : "",
          zhCluster,
          enCluster,
          ...tags,
          ...tags.map((tag) => tag.replaceAll("-", " ")),
          zhShortTag,
          enShortTag,
          fallbackZhShortTag,
          fallbackEnShortTag,
          brand.tagline.zh,
          brand.tagline.en,
          ...brand.signatureTraits.zh,
          ...brand.signatureTraits.en,
          ...brand.swatches.map((swatch) => swatch.label),
        ]
          .join(" ")
          .toLowerCase();
        return { brand, catalogIndex: idx + 1, cluster, searchHaystack };
      }),
    []
  );

  const trimmedQuery = searchQuery.trim();

  const searchTokens = React.useMemo(
    () => trimmedQuery.toLowerCase().split(/\s+/).filter(Boolean),
    [trimmedQuery]
  );

  const scopedBySearchAndPolarity = React.useMemo(
    () =>
      indexedBrands.filter(({ brand, searchHaystack }) => {
        if (polarity !== "all" && brand.defaultMode !== polarity) {
          return false;
        }
        if (
          searchTokens.length > 0 &&
          !searchTokens.every((token) => matchSearchToken(searchHaystack, token))
        ) {
          return false;
        }
        return true;
      }),
    [indexedBrands, polarity, searchTokens]
  );

  const counts = React.useMemo(() => {
    let brand = 0;
    let movement = 0;
    for (const { brand: entry } of scopedBySearchAndPolarity) {
      if (entry.kind === "movement") {
        movement += 1;
      } else {
        brand += 1;
      }
    }
    return { all: scopedBySearchAndPolarity.length, brand, movement };
  }, [scopedBySearchAndPolarity]);

  const scopedByKind = React.useMemo(
    () =>
      filter === "all"
        ? scopedBySearchAndPolarity
        : scopedBySearchAndPolarity.filter(({ brand }) => brand.kind === filter),
    [filter, scopedBySearchAndPolarity]
  );

  const availableCategories = React.useMemo(() => {
    const countMap = new Map<BrandCategory, number>();
    for (const { brand } of scopedByKind) {
      countMap.set(brand.category, (countMap.get(brand.category) ?? 0) + 1);
    }
    return [...countMap.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([id, count]) => ({
        id,
        label: copy.home.categories[id] ?? id,
        count,
      }));
  }, [scopedByKind, copy.home.categories]);

  const availableClusters = React.useMemo(() => {
    if (filter !== "movement") return [];
    const countMap = new Map<MovementClusterId, number>();
    for (const { cluster } of scopedByKind) {
      if (cluster) {
        countMap.set(cluster, (countMap.get(cluster) ?? 0) + 1);
      }
    }
    return [...countMap.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([id, count]) => ({
        id,
        label: copy.home.movementClusters[id] ?? id,
        count,
      }));
  }, [filter, scopedByKind, copy.home.movementClusters]);

  const activeCategory: CategoryFilter =
    filter === "movement"
      ? "all"
      : category === "all" || availableCategories.some((c) => c.id === category)
        ? category
        : "all";

  const activeCluster: ClusterFilter =
    filter !== "movement"
      ? "all"
      : movementCluster === "all" || availableClusters.some((c) => c.id === movementCluster)
        ? movementCluster
        : "all";

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    if (!HOME_PATHNAME_RE.test(window.location.pathname)) return;
    const nextSearch = buildDiscoverySearch(window.location.search, {
      kind: filter,
      polarity,
      category: activeCategory,
      cluster: activeCluster,
      q: trimmedQuery,
    });
    if (nextSearch === window.location.search) {
      lastSyncedSearchRef.current = nextSearch;
      return;
    }
    lastSyncedSearchRef.current = nextSearch;
    const nextUrl = `${window.location.pathname}${nextSearch}${window.location.hash}`;
    window.history.replaceState(window.history.state, "", nextUrl);
  }, [filter, polarity, activeCategory, activeCluster, trimmedQuery]);

  const visibleBrands = React.useMemo(() => {
    if (filter === "movement") {
      return activeCluster === "all"
        ? scopedByKind
        : scopedByKind.filter(({ cluster }) => cluster === activeCluster);
    }
    return activeCategory === "all"
      ? scopedByKind
      : scopedByKind.filter(({ brand }) => brand.category === activeCategory);
  }, [filter, activeCategory, activeCluster, scopedByKind]);

  const hasActiveFilters =
    filter !== "all" ||
    polarity !== "all" ||
    activeCategory !== "all" ||
    activeCluster !== "all" ||
    trimmedQuery.length > 0;

  const filterKey = `${filter}:${polarity}:${activeCategory}:${activeCluster}:${searchQuery}`;

  const resetAllFilters = React.useCallback(() => {
    setFilters(DEFAULT_DISCOVERY_STATE);
  }, []);

  const handleFilterChange = React.useCallback((next: CatalogFilter) => {
    setFilters((prev) => ({
      ...prev,
      kind: next,
      category: "all",
      cluster: "all",
    }));
  }, []);

  const setPolarity = React.useCallback((next: PolarityFilter) => {
    setFilters((prev) => ({ ...prev, polarity: next }));
  }, []);

  const setCategory = React.useCallback((next: CategoryFilter) => {
    setFilters((prev) => ({ ...prev, category: next }));
  }, []);

  const setMovementCluster = React.useCallback((next: ClusterFilter) => {
    setFilters((prev) => ({ ...prev, cluster: next }));
  }, []);

  const setSearchQuery = React.useCallback((next: string) => {
    setFilters((prev) => ({ ...prev, q: next }));
  }, []);

  const filterTabs: Array<{ id: CatalogFilter; label: string; count: number }> = [
    { id: "all", label: copy.home.filters.all, count: counts.all },
    { id: "brand", label: copy.home.filters.brand, count: counts.brand },
    { id: "movement", label: copy.home.filters.movement, count: counts.movement },
  ];

  const polarityOptions: Array<{
    id: PolarityFilter;
    label: string;
    icon?: React.ReactNode;
  }> = [
    { id: "all", label: copy.home.polarity.all },
    {
      id: "light",
      label: copy.home.polarity.light,
      icon: <Sun className="h-3 w-3 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    },
    {
      id: "dark",
      label: copy.home.polarity.dark,
      icon: <Moon className="h-3 w-3 shrink-0" strokeWidth={1.75} aria-hidden="true" />,
    },
  ];

  return (
    <div>
      <h1 className="sr-only">
        {copy.brand.fullName} — {copy.brand.slogan}
      </h1>

      {/* Compact Filter & Instant Search Toolbar */}
      <section className="flex flex-col gap-2.5 pb-6 sm:pb-8">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label={copy.home.catalogTitle}
              className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-subtle)]/75 p-1"
            >
              {filterTabs.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleFilterChange(tab.id)}
                    className={[
                      "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-all duration-150 sm:px-3.5",
                      active
                        ? "bg-[var(--gallery-surface)] text-[var(--gallery-ink)] shadow-[0_1px_2px_rgba(17,17,16,0.06)] ring-1 ring-black/6"
                        : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]",
                    ].join(" ")}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={[
                        "font-mono text-[11px] tabular-nums",
                        active ? "text-[var(--gallery-muted)]" : "text-[var(--gallery-faint)]",
                      ].join(" ")}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              role="group"
              aria-label={copy.home.polarityLabel}
              className="inline-flex w-fit max-w-full flex-wrap items-center gap-1 rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-subtle)]/75 p-1"
            >
              {polarityOptions.map((opt) => {
                const active = polarity === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPolarity(opt.id)}
                    className={[
                      "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-all duration-150 sm:px-3",
                      active
                        ? "bg-[var(--gallery-surface)] text-[var(--gallery-ink)] shadow-[0_1px_2px_rgba(17,17,16,0.06)] ring-1 ring-black/6"
                        : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]",
                    ].join(" ")}
                  >
                    {opt.icon}
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {hasActiveFilters ? (
              <div
                role="status"
                aria-live="polite"
                className="inline-flex h-8.5 items-center gap-1.5 rounded-full border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] pr-1 pl-2.5 text-xs shadow-[0_1px_2px_rgba(17,17,16,0.04)]"
              >
                <span className="font-mono text-[11px] font-medium text-[var(--gallery-secondary)] tabular-nums">
                  {locale === "zh"
                    ? `${visibleBrands.length} / ${indexedBrands.length} 套`
                    : `${visibleBrands.length} / ${indexedBrands.length} shown`}
                </span>
                <span aria-hidden="true" className="h-3 w-px bg-[var(--gallery-border-strong)]" />
                <button
                  type="button"
                  onClick={resetAllFilters}
                  aria-label={locale === "zh" ? "重置全部筛选" : "Reset all filters"}
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium text-[var(--gallery-ink)] transition-colors hover:bg-[var(--gallery-subtle)]"
                >
                  <RotateCcw className="h-3 w-3 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>{locale === "zh" ? "重置" : "Reset"}</span>
                </button>
              </div>
            ) : null}
          </div>

          {/* Refined Instant Search Input */}
          <label className="group/search relative flex h-9 w-full min-w-0 items-center gap-2 rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-3.5 transition-all duration-150 focus-within:border-[var(--gallery-border-strong)] focus-within:ring-2 focus-within:ring-[var(--gallery-ink)]/8 sm:w-72 lg:w-68 lg:shrink-0">
            <Search
              className="h-3.5 w-3.5 shrink-0 text-[var(--gallery-faint)] transition-colors group-focus-within/search:text-[var(--gallery-ink)]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape" && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  if (searchQuery) {
                    setSearchQuery("");
                  }
                  e.currentTarget.blur();
                }
              }}
              placeholder={copy.home.searchPlaceholder}
              aria-label={copy.home.searchPlaceholder}
              aria-keyshortcuts="/"
              className="min-w-0 flex-1 bg-transparent text-xs text-[var(--gallery-ink)] placeholder:text-[var(--gallery-faint)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {searchQuery.length > 0 ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label={copy.home.clearSearch}
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[var(--gallery-faint)] transition-colors hover:bg-[var(--gallery-subtle)] hover:text-[var(--gallery-ink)]"
              >
                <X className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
              </button>
            ) : (
              <kbd
                aria-hidden="true"
                className="pointer-events-none hidden h-5 min-w-5 shrink-0 items-center justify-center rounded-[6px] border border-[var(--gallery-border)] bg-[var(--gallery-subtle)]/80 px-1.5 font-mono text-[10px] font-medium text-[var(--gallery-faint)] transition-opacity duration-150 group-focus-within/search:opacity-0 sm:inline-flex"
              >
                /
              </kbd>
            )}
          </label>
        </div>

        {/* Movement Family Sub-Cluster Strip (when browsing 50 Aesthetic Movements) */}
        {filter === "movement" && availableClusters.length > 1 ? (
          <div
            role="group"
            aria-label={copy.home.movementClusterLabel}
            className="flex [scrollbar-width:none] items-center gap-1.5 overflow-x-auto pt-0.5 pb-0.5 [&::-webkit-scrollbar]:hidden"
          >
            <button
              type="button"
              aria-pressed={activeCluster === "all"}
              onClick={() => setMovementCluster("all")}
              className={[
                "inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-150",
                activeCluster === "all"
                  ? "border-[var(--gallery-ink)] bg-[var(--gallery-ink)] text-[var(--gallery-bg)]"
                  : "border-[var(--gallery-border)] bg-[var(--gallery-surface)] text-[var(--gallery-muted)] hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]",
              ].join(" ")}
            >
              <span>{copy.home.movementClusters.all}</span>
            </button>
            {availableClusters.map((cluster) => {
              const active = activeCluster === cluster.id;
              return (
                <button
                  key={cluster.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setMovementCluster(cluster.id)}
                  className={[
                    "inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-150",
                    active
                      ? "border-[var(--gallery-ink)] bg-[var(--gallery-ink)] text-[var(--gallery-bg)]"
                      : "border-[var(--gallery-border)] bg-[var(--gallery-surface)] text-[var(--gallery-muted)] hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]",
                  ].join(" ")}
                >
                  <span>{cluster.label}</span>
                  <span
                    className={[
                      "font-mono text-[10px] tabular-nums",
                      active ? "opacity-75" : "text-[var(--gallery-faint)]",
                    ].join(" ")}
                  >
                    {cluster.count}
                  </span>
                </button>
              );
            })}
          </div>
        ) : availableCategories.length > 1 ? (
          /* Sector / Category Strip (when browsing All or Brand Systems) */
          <div
            role="group"
            aria-label={copy.home.categoryLabel}
            className="flex [scrollbar-width:none] items-center gap-1.5 overflow-x-auto pt-0.5 pb-0.5 [&::-webkit-scrollbar]:hidden"
          >
            <button
              type="button"
              aria-pressed={activeCategory === "all"}
              onClick={() => setCategory("all")}
              className={[
                "inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-150",
                activeCategory === "all"
                  ? "border-[var(--gallery-ink)] bg-[var(--gallery-ink)] text-[var(--gallery-bg)]"
                  : "border-[var(--gallery-border)] bg-[var(--gallery-surface)] text-[var(--gallery-muted)] hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]",
              ].join(" ")}
            >
              <span>{copy.home.categories.all}</span>
            </button>
            {availableCategories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat.id)}
                  className={[
                    "inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-150",
                    active
                      ? "border-[var(--gallery-ink)] bg-[var(--gallery-ink)] text-[var(--gallery-bg)]"
                      : "border-[var(--gallery-border)] bg-[var(--gallery-surface)] text-[var(--gallery-muted)] hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]",
                  ].join(" ")}
                >
                  <span>{cat.label}</span>
                  <span
                    className={[
                      "font-mono text-[10px] tabular-nums",
                      active ? "opacity-75" : "text-[var(--gallery-faint)]",
                    ].join(" ")}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        ) : null}
      </section>

      {/* Frameless Album Sleeve Cards — 3-column museum wall, whole card clickable */}
      {visibleBrands.length > 0 ? (
        <section className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-9">
          {visibleBrands.map(({ brand, catalogIndex }, visibleIndex) => {
            const shortTag = brand.shortTag?.[locale] ?? copy.home.shortTags[brand.slug] ?? "";
            return (
              <Link
                key={brand.slug}
                to="/$lang/brands/$slug"
                params={{ lang: locale, slug: brand.slug }}
                className="group block min-w-0 rounded-[14px] focus-visible:ring-2 focus-visible:ring-[var(--gallery-ink)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--gallery-bg)] focus-visible:outline-none"
              >
                <BrandAlbumCover
                  brand={brand}
                  index={catalogIndex}
                  eager={visibleIndex < 8}
                  layoutKey={filterKey}
                />

                <div className="mt-3.5 flex items-center justify-between gap-3 px-0.5">
                  <div className="flex min-w-0 items-baseline gap-2.5">
                    <span className="truncate text-[15px] font-medium tracking-tight text-[var(--gallery-ink)] transition-opacity group-hover:opacity-75">
                      {brand.name[locale]}
                    </span>
                    <span className="shrink-0 text-xs text-[var(--gallery-muted)]">{shortTag}</span>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {brand.swatches.slice(0, 4).map((sw) => (
                      <span
                        key={sw.label}
                        title={`${sw.label} (${sw.hex})`}
                        style={{ backgroundColor: sw.hex }}
                        className="h-2.5 w-2.5 rounded-full border border-black/10"
                      />
                    ))}
                  </div>
                </div>
              </Link>
            );
          })}
        </section>
      ) : (
        <section className="flex flex-col items-center justify-center rounded-[14px] border border-dashed border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)]/70 px-6 py-16 text-center">
          <Search
            className="h-5 w-5 text-[var(--gallery-faint)]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <p className="mt-3 text-sm font-medium text-[var(--gallery-ink)]">
            {copy.home.emptyTitle}
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-4 py-1.5 text-xs font-medium text-[var(--gallery-ink)] shadow-[0_1px_2px_rgba(17,17,16,0.05)] transition-colors hover:bg-[var(--gallery-subtle)]"
          >
            {copy.home.resetFilters}
          </button>
        </section>
      )}
    </div>
  );
}
