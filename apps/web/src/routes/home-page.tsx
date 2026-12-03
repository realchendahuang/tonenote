import { Link, useRouterState } from "@tanstack/react-router";
import type { ColorMode, GallerySystemEntry, SystemCategory, SystemKind } from "@tonenote/core";
import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import { Moon, Search, SlidersHorizontal, Sun, X } from "lucide-react";
import * as React from "react";
import { LazySystemCoverSlot, SLEEVE_SHELL_CLASS } from "@/lib/brand-covers";
import { GALLERY_COPY, getGalleryCopy } from "@/lib/i18n";
import { getThemeCluster, type ThemeClusterId } from "@/lib/style-discovery";
import { useGallery } from "@/state/gallery-store";

type PolarityFilter = "all" | ColorMode;
type CategoryFilter = "all" | SystemCategory;
type ClusterFilter = "all" | ThemeClusterId;

interface DiscoveryFilterState {
  polarity: PolarityFilter;
  category: CategoryFilter;
  cluster: ClusterFilter;
  q: string;
}

const DEFAULT_DISCOVERY_STATE: DiscoveryFilterState = {
  polarity: "all",
  category: "all",
  cluster: "all",
  q: "",
};

const MANAGED_FILTER_PARAMS = ["category", "cluster", "polarity", "q"] as const;
const GALLERY_PATHNAME_RE = /^(?:\/(?:zh|en))?\/?(?:brands|themes)?\/?$/;

const VALID_POLARITIES: ReadonlySet<ColorMode> = new Set(["light", "dark"]);
const VALID_CLUSTERS: ReadonlySet<ThemeClusterId> = new Set([
  "retro-computing",
  "gaming-scifi",
  "print-editorial",
  "tactile-optical",
  "art-pop",
  "calm-organic",
]);
const VALID_CATEGORIES: ReadonlySet<string> = new Set<SystemCategory>([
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
  ...tonenoteGalleryIndex.systems
    .filter((s) => s.kind === "brand")
    .map((system) => system.category),
]);

function parseDiscoveryStateFromSearch(
  search: string,
  galleryKind: SystemKind
): DiscoveryFilterState {
  if (!search) return DEFAULT_DISCOVERY_STATE;
  const params = new URLSearchParams(search);
  const rawPolarity = params.get("polarity");
  const rawCategory = params.get("category");
  const rawCluster = params.get("cluster");
  const rawQ = params.get("q");

  const polarity: PolarityFilter =
    rawPolarity && VALID_POLARITIES.has(rawPolarity as ColorMode)
      ? (rawPolarity as ColorMode)
      : "all";
  const parsedCluster: ClusterFilter =
    rawCluster && VALID_CLUSTERS.has(rawCluster as ThemeClusterId)
      ? (rawCluster as ThemeClusterId)
      : "all";
  const parsedCategory: CategoryFilter =
    rawCategory && VALID_CATEGORIES.has(rawCategory) ? (rawCategory as SystemCategory) : "all";

  const cluster: ClusterFilter = galleryKind === "theme" ? parsedCluster : "all";
  const category: CategoryFilter = galleryKind === "brand" ? parsedCategory : "all";
  const q = rawQ?.trim() ? rawQ : "";

  return { polarity, category, cluster, q };
}

function readDiscoveryStateFromWindow(galleryKind: SystemKind): DiscoveryFilterState {
  if (typeof window === "undefined") return DEFAULT_DISCOVERY_STATE;
  return parseDiscoveryStateFromSearch(window.location.search, galleryKind);
}

function buildDiscoverySearch(
  currentSearch: string,
  galleryKind: SystemKind,
  state: DiscoveryFilterState
): string {
  const params = new URLSearchParams(currentSearch);
  for (const key of MANAGED_FILTER_PARAMS) {
    params.delete(key);
  }
  if (galleryKind === "theme") {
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

interface IndexedSystemItem {
  system: GallerySystemEntry;
  galleryIndex: number;
  cluster?: ThemeClusterId;
  searchHaystack: string;
}

const INDEXED_SYSTEMS: readonly IndexedSystemItem[] = (() => {
  const prioritized = [
    ...tonenoteGalleryIndex.systems.filter((s) => s.slug === "tone"),
    ...tonenoteGalleryIndex.systems.filter((s) => s.slug !== "tone"),
  ];
  let brandSeq = 0;
  let themeSeq = 0;
  const items: IndexedSystemItem[] = [];
  for (const system of prioritized) {
    const galleryIndex =
      system.kind === "theme" ? ++themeSeq : system.slug === "tone" ? 0 : ++brandSeq;
    const zhShortTag = system.shortTag?.zh ?? "";
    const enShortTag = system.shortTag?.en ?? "";
    const zhCategory = GALLERY_COPY.zh.home.categories[system.category] ?? "";
    const enCategory = GALLERY_COPY.en.home.categories[system.category] ?? "";
    const cluster = system.kind === "theme" ? getThemeCluster(system.slug) : undefined;
    const zhCluster = cluster ? (GALLERY_COPY.zh.home.themeClusters[cluster] ?? "") : "";
    const enCluster = cluster ? (GALLERY_COPY.en.home.themeClusters[cluster] ?? "") : "";
    const zhKind =
      system.kind === "theme"
        ? GALLERY_COPY.zh.home.galleries.theme
        : GALLERY_COPY.zh.home.galleries.brand;
    const enKind =
      system.kind === "theme"
        ? GALLERY_COPY.en.home.galleries.theme
        : GALLERY_COPY.en.home.galleries.brand;
    const tags = system.tags ?? [];
    const searchHaystack = [
      system.name.zh,
      system.name.en,
      system.slug,
      system.slug.replaceAll("-", " "),
      system.kind,
      zhKind,
      enKind,
      system.category,
      system.category.replaceAll("-", " "),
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
      system.tagline.zh,
      system.tagline.en,
      system.openSourceSpdx ?? "",
      ...system.swatches.map((swatch) => swatch.label),
    ]
      .join(" ")
      .toLowerCase();
    items.push({ system, galleryIndex, cluster, searchHaystack });
  }
  return items;
})();

function SystemAlbumCard({
  item,
  locale,
  eager,
  layoutKey,
}: {
  item: IndexedSystemItem;
  locale: "zh" | "en";
  eager: boolean;
  layoutKey: string;
}) {
  const { system, galleryIndex } = item;
  const catalogNo =
    system.slug === "tone"
      ? locale === "zh"
        ? "官方标准"
        : "OFFICIAL"
      : `NO. ${String(galleryIndex).padStart(2, "0")}`;
  const bgHint = system.swatches[0]?.hex ?? "#fafaf9";
  const accentHint = system.swatches[2]?.hex ?? system.swatches[1]?.hex ?? "#111110";

  const detailRoute = system.kind === "theme" ? "/$lang/themes/$slug" : "/$lang/brands/$slug";

  return (
    <Link
      to={detailRoute}
      params={{ lang: locale, slug: system.slug }}
      className="group block min-w-0 rounded-[14px] focus-visible:ring-2 focus-visible:ring-[var(--gallery-ink)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--gallery-bg)] focus-visible:outline-none"
    >
      <LazySystemCoverSlot
        slug={system.slug}
        catalogNo={catalogNo}
        shellClass={SLEEVE_SHELL_CLASS}
        bgHint={bgHint}
        accentHint={accentHint}
        eager={eager}
        layoutKey={layoutKey}
      />

      <div className="mt-3.5 flex items-center justify-between gap-3 px-0.5">
        <span className="truncate text-[14.5px] font-medium tracking-[-0.01em] text-[var(--gallery-ink)] transition-opacity group-hover:opacity-70">
          {system.name[locale]}
        </span>

        <div className="flex shrink-0 items-center gap-1.5">
          {system.swatches.slice(0, 4).map((sw) => (
            <span
              key={sw.label}
              title={`${sw.label} (${sw.hex})`}
              style={{ backgroundColor: sw.hex }}
              className="h-2 w-2 rounded-full border border-black/10"
            />
          ))}
        </div>
      </div>
    </Link>
  );
}

export function HomePage({ galleryKind = "brand" }: { galleryKind?: SystemKind }) {
  const { locale } = useGallery();
  const copy = getGalleryCopy(locale);
  const routerSearchStr = useRouterState({ select: (state) => state.location.searchStr });

  const [filters, setFilters] = React.useState<DiscoveryFilterState>(() =>
    readDiscoveryStateFromWindow(galleryKind)
  );
  const { polarity, category, cluster: themeCluster, q: searchQuery } = filters;

  const [filterOpen, setFilterOpen] = React.useState(false);
  const filterMenuRef = React.useRef<HTMLDivElement | null>(null);
  const searchInputRef = React.useRef<HTMLInputElement | null>(null);
  const lastSyncedSearchRef = React.useRef<string>(
    typeof window === "undefined" ? "" : window.location.search
  );

  // Reset gallery-specific sub-filter when switching between Brand References and Style Themes
  React.useEffect(() => {
    const next = readDiscoveryStateFromWindow(galleryKind);
    lastSyncedSearchRef.current = typeof window === "undefined" ? "" : window.location.search;
    setFilters(next);
    setFilterOpen(false);
  }, [galleryKind]);

  React.useEffect(() => {
    if (!filterOpen || typeof window === "undefined") return;
    const handlePointerDown = (event: MouseEvent) => {
      if (filterMenuRef.current && !filterMenuRef.current.contains(event.target as Node)) {
        setFilterOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setFilterOpen(false);
      }
    };
    window.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [filterOpen]);

  React.useEffect(() => {
    document.title = galleryKind === "theme" ? copy.brand.themesDocTitle : copy.brand.docTitle;
  }, [copy.brand.docTitle, copy.brand.themesDocTitle, galleryKind]);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const handlePopState = () => {
      const nextSearch = window.location.search;
      lastSyncedSearchRef.current = nextSearch;
      setFilters(parseDiscoveryStateFromSearch(nextSearch, galleryKind));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [galleryKind]);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    if (
      routerSearchStr === window.location.search &&
      routerSearchStr !== lastSyncedSearchRef.current
    ) {
      lastSyncedSearchRef.current = routerSearchStr;
      setFilters(parseDiscoveryStateFromSearch(routerSearchStr, galleryKind));
    }
  }, [routerSearchStr, galleryKind]);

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

  const indexedSystems = INDEXED_SYSTEMS;

  const trimmedQuery = searchQuery.trim();
  const isSearching = trimmedQuery.length > 0;

  const searchTokens = React.useMemo(
    () => trimmedQuery.toLowerCase().split(/\s+/).filter(Boolean),
    [trimmedQuery]
  );

  // Global search across both Brand References and Style Themes when query is active
  const globalSearchMatches = React.useMemo(() => {
    if (!isSearching) {
      return { brand: [] as IndexedSystemItem[], theme: [] as IndexedSystemItem[] };
    }
    const brandMatches: IndexedSystemItem[] = [];
    const themeMatches: IndexedSystemItem[] = [];
    for (const item of indexedSystems) {
      if (polarity !== "all" && item.system.defaultMode !== polarity) continue;
      if (!searchTokens.every((token) => matchSearchToken(item.searchHaystack, token))) continue;
      if (item.system.kind === "theme") {
        themeMatches.push(item);
      } else {
        brandMatches.push(item);
      }
    }
    return { brand: brandMatches, theme: themeMatches };
  }, [indexedSystems, isSearching, polarity, searchTokens]);

  // Browse-mode pipeline strictly scoped to the active gallery
  const activeGalleryItems = React.useMemo(
    () => indexedSystems.filter(({ system }) => system.kind === galleryKind),
    [galleryKind, indexedSystems]
  );

  const activeGalleryByPolarity = React.useMemo(
    () =>
      polarity === "all"
        ? activeGalleryItems
        : activeGalleryItems.filter(({ system }) => system.defaultMode === polarity),
    [activeGalleryItems, polarity]
  );

  const availableCategories = React.useMemo(() => {
    if (galleryKind !== "brand") return [];
    const countMap = new Map<SystemCategory, number>();
    for (const { system } of activeGalleryByPolarity) {
      countMap.set(system.category, (countMap.get(system.category) ?? 0) + 1);
    }
    return [...countMap.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([id, count]) => ({
        id,
        label: copy.home.categories[id] ?? id,
        count,
      }));
  }, [activeGalleryByPolarity, copy.home.categories, galleryKind]);

  const availableClusters = React.useMemo(() => {
    if (galleryKind !== "theme") return [];
    const countMap = new Map<ThemeClusterId, number>();
    for (const { cluster } of activeGalleryByPolarity) {
      if (cluster) {
        countMap.set(cluster, (countMap.get(cluster) ?? 0) + 1);
      }
    }
    return [...countMap.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([id, count]) => ({
        id,
        label: copy.home.themeClusters[id] ?? id,
        count,
      }));
  }, [activeGalleryByPolarity, copy.home.themeClusters, galleryKind]);

  const activeCategory: CategoryFilter =
    galleryKind !== "brand"
      ? "all"
      : category === "all" || availableCategories.some((c) => c.id === category)
        ? category
        : "all";

  const activeCluster: ClusterFilter =
    galleryKind !== "theme"
      ? "all"
      : themeCluster === "all" || availableClusters.some((c) => c.id === themeCluster)
        ? themeCluster
        : "all";

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    if (!GALLERY_PATHNAME_RE.test(window.location.pathname)) return;
    const nextSearch = buildDiscoverySearch(window.location.search, galleryKind, {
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
  }, [galleryKind, polarity, activeCategory, activeCluster, trimmedQuery]);

  const visibleBrowseItems = React.useMemo(() => {
    if (galleryKind === "theme") {
      return activeCluster === "all"
        ? activeGalleryByPolarity
        : activeGalleryByPolarity.filter(({ cluster }) => cluster === activeCluster);
    }
    return activeCategory === "all"
      ? activeGalleryByPolarity
      : activeGalleryByPolarity.filter(({ system }) => system.category === activeCategory);
  }, [galleryKind, activeCategory, activeCluster, activeGalleryByPolarity]);

  const activeTaxonomyId = galleryKind === "theme" ? activeCluster : activeCategory;
  const activeTaxonomyLabel = React.useMemo(() => {
    if (activeTaxonomyId === "all") return null;
    if (galleryKind === "theme") {
      return copy.home.themeClusters[activeTaxonomyId] ?? activeTaxonomyId;
    }
    return copy.home.categories[activeTaxonomyId] ?? activeTaxonomyId;
  }, [activeTaxonomyId, copy.home.categories, copy.home.themeClusters, galleryKind]);

  const activeFilterCount = (polarity !== "all" ? 1 : 0) + (activeTaxonomyId !== "all" ? 1 : 0);

  const filterKey = `${galleryKind}:${polarity}:${activeCategory}:${activeCluster}:${searchQuery}`;

  const resetAllFilters = React.useCallback(() => {
    setFilters(DEFAULT_DISCOVERY_STATE);
    setFilterOpen(false);
  }, []);

  const clearFacetFilters = React.useCallback(() => {
    setFilters((prev) => ({ ...prev, polarity: "all", category: "all", cluster: "all" }));
  }, []);

  const setPolarity = React.useCallback((next: PolarityFilter) => {
    setFilters((prev) => ({ ...prev, polarity: next }));
  }, []);

  const setCategory = React.useCallback((next: CategoryFilter) => {
    setFilters((prev) => ({ ...prev, category: next }));
  }, []);

  const setThemeCluster = React.useCallback((next: ClusterFilter) => {
    setFilters((prev) => ({ ...prev, cluster: next }));
  }, []);

  const setSearchQuery = React.useCallback((next: string) => {
    setFilters((prev) => ({ ...prev, q: next }));
  }, []);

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

  const searchSections: Array<{
    kind: SystemKind;
    title: string;
    items: IndexedSystemItem[];
  }> = React.useMemo(() => {
    const brandSec = {
      kind: "brand" as const,
      title: copy.home.galleries.brand,
      items: globalSearchMatches.brand,
    };
    const themeSec = {
      kind: "theme" as const,
      title: copy.home.galleries.theme,
      items: globalSearchMatches.theme,
    };
    const ordered = galleryKind === "theme" ? [themeSec, brandSec] : [brandSec, themeSec];
    return ordered.filter((sec) => sec.items.length > 0);
  }, [copy.home.galleries, galleryKind, globalSearchMatches]);

  return (
    <div>
      {/* Quiet Single-Row Gallery Header */}
      <section className="pt-2 pb-10 sm:pt-4 sm:pb-14">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <nav
            aria-label={copy.home.gallerySwitchLabel}
            className="flex items-baseline gap-7 sm:gap-8"
          >
            <Link
              to="/$lang/brands"
              params={{ lang: locale }}
              aria-current={galleryKind === "brand" ? "page" : undefined}
              className={[
                "relative pb-1.5 text-[22px] leading-none tracking-[-0.02em] transition-colors duration-150 focus-visible:outline-none sm:text-[26px]",
                galleryKind === "brand"
                  ? "font-medium text-[var(--gallery-ink)] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:bg-[var(--gallery-ink)]"
                  : "font-normal text-[var(--gallery-faint)]/65 hover:text-[var(--gallery-ink)]",
              ].join(" ")}
            >
              {copy.home.galleries.brand}
            </Link>

            <Link
              to="/$lang/themes"
              params={{ lang: locale }}
              aria-current={galleryKind === "theme" ? "page" : undefined}
              className={[
                "relative pb-1.5 text-[22px] leading-none tracking-[-0.02em] transition-colors duration-150 focus-visible:outline-none sm:text-[26px]",
                galleryKind === "theme"
                  ? "font-medium text-[var(--gallery-ink)] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1.5px] after:bg-[var(--gallery-ink)]"
                  : "font-normal text-[var(--gallery-faint)]/65 hover:text-[var(--gallery-ink)]",
              ].join(" ")}
            >
              {copy.home.galleries.theme}
            </Link>
          </nav>

          <h1 className="sr-only">
            {galleryKind === "theme" ? copy.home.galleries.theme : copy.home.galleries.brand} —{" "}
            {copy.brand.fullName}
          </h1>

          {/* Quiet Filter Popover + Minimal Search */}
          <div className="relative flex flex-wrap items-center gap-2 sm:flex-nowrap">
            {activeTaxonomyLabel && !isSearching ? (
              <button
                type="button"
                onClick={() =>
                  galleryKind === "theme" ? setThemeCluster("all") : setCategory("all")
                }
                aria-label={`${copy.home.resetShort} ${activeTaxonomyLabel}`}
                className="inline-flex h-8.5 items-center gap-1.5 rounded-full bg-[var(--gallery-ink)] px-3 text-xs font-medium text-[var(--gallery-bg)] transition-opacity hover:opacity-85"
              >
                <span>{activeTaxonomyLabel}</span>
                <X className="h-3 w-3 opacity-75" strokeWidth={2} aria-hidden="true" />
              </button>
            ) : null}

            {polarity !== "all" ? (
              <button
                type="button"
                onClick={() => setPolarity("all")}
                aria-label={`${copy.home.resetShort} ${copy.home.polarity[polarity]}`}
                className="inline-flex h-8.5 items-center gap-1.5 rounded-full bg-[var(--gallery-ink)] px-3 text-xs font-medium text-[var(--gallery-bg)] transition-opacity hover:opacity-85"
              >
                <span>{copy.home.polarity[polarity]}</span>
                <X className="h-3 w-3 opacity-75" strokeWidth={2} aria-hidden="true" />
              </button>
            ) : null}

            <div ref={filterMenuRef} className="sm:relative">
              <button
                type="button"
                aria-expanded={filterOpen}
                aria-haspopup="dialog"
                onClick={() => setFilterOpen((prev) => !prev)}
                className={[
                  "inline-flex h-8.5 items-center gap-1.5 rounded-full border px-3.5 text-xs transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-[var(--gallery-ink)] focus-visible:outline-none",
                  filterOpen || activeFilterCount > 0
                    ? "border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] font-medium text-[var(--gallery-ink)]"
                    : "border-[var(--gallery-border)] bg-transparent text-[var(--gallery-muted)] hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]",
                ].join(" ")}
              >
                <SlidersHorizontal
                  className="h-3.5 w-3.5 shrink-0"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <span>{copy.home.filterButton}</span>
              </button>

              {filterOpen ? (
                <div
                  role="dialog"
                  aria-label={copy.home.filterButton}
                  className="absolute left-0 z-30 mt-2.5 w-[min(320px,calc(100vw-3rem))] rounded-[16px] border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] p-4 shadow-[0_20px_48px_-16px_rgba(17,17,16,0.16)] sm:right-0 sm:left-auto sm:w-[328px]"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium text-[var(--gallery-faint)]">
                        {copy.home.filterToneHeading}
                      </span>
                      {activeFilterCount > 0 ? (
                        <button
                          type="button"
                          onClick={clearFacetFilters}
                          className="text-[11px] text-[var(--gallery-muted)] transition-colors hover:text-[var(--gallery-ink)]"
                        >
                          {copy.home.resetShort}
                        </button>
                      ) : null}
                    </div>

                    <div
                      role="group"
                      aria-label={copy.home.polarityLabel}
                      className="grid grid-cols-3 gap-1 rounded-[10px] bg-[var(--gallery-subtle)] p-1"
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
                              "inline-flex h-7 items-center justify-center gap-1 rounded-[7px] text-xs transition-all duration-150",
                              active
                                ? "bg-[var(--gallery-surface)] font-medium text-[var(--gallery-ink)] shadow-[0_1px_2px_rgba(17,17,16,0.06)]"
                                : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]",
                            ].join(" ")}
                          >
                            {opt.icon}
                            <span>{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {!isSearching && galleryKind === "theme" && availableClusters.length > 1 ? (
                    <div className="mt-4 space-y-2 border-t border-[var(--gallery-border)] pt-4">
                      <span className="block text-[11px] font-medium text-[var(--gallery-faint)]">
                        {copy.home.filterFamilyHeading}
                      </span>
                      <div
                        role="group"
                        aria-label={copy.home.themeClusterLabel}
                        className="grid grid-cols-2 gap-1"
                      >
                        <button
                          type="button"
                          aria-pressed={activeCluster === "all"}
                          onClick={() => setThemeCluster("all")}
                          className={[
                            "rounded-[8px] px-2.5 py-1.5 text-left text-xs transition-colors",
                            activeCluster === "all"
                              ? "bg-[var(--gallery-ink)] font-medium text-[var(--gallery-bg)]"
                              : "text-[var(--gallery-secondary)] hover:bg-[var(--gallery-subtle)] hover:text-[var(--gallery-ink)]",
                          ].join(" ")}
                        >
                          {copy.home.allOption}
                        </button>
                        {availableClusters.map((cluster) => {
                          const active = activeCluster === cluster.id;
                          return (
                            <button
                              key={cluster.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setThemeCluster(cluster.id)}
                              className={[
                                "truncate rounded-[8px] px-2.5 py-1.5 text-left text-xs transition-colors",
                                active
                                  ? "bg-[var(--gallery-ink)] font-medium text-[var(--gallery-bg)]"
                                  : "text-[var(--gallery-secondary)] hover:bg-[var(--gallery-subtle)] hover:text-[var(--gallery-ink)]",
                              ].join(" ")}
                            >
                              {cluster.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : !isSearching && galleryKind === "brand" && availableCategories.length > 1 ? (
                    <div className="mt-4 space-y-2 border-t border-[var(--gallery-border)] pt-4">
                      <span className="block text-[11px] font-medium text-[var(--gallery-faint)]">
                        {copy.home.filterSectorHeading}
                      </span>
                      <div
                        role="group"
                        aria-label={copy.home.categoryLabel}
                        className="grid grid-cols-2 gap-1"
                      >
                        <button
                          type="button"
                          aria-pressed={activeCategory === "all"}
                          onClick={() => setCategory("all")}
                          className={[
                            "rounded-[8px] px-2.5 py-1.5 text-left text-xs transition-colors",
                            activeCategory === "all"
                              ? "bg-[var(--gallery-ink)] font-medium text-[var(--gallery-bg)]"
                              : "text-[var(--gallery-secondary)] hover:bg-[var(--gallery-subtle)] hover:text-[var(--gallery-ink)]",
                          ].join(" ")}
                        >
                          {copy.home.allOption}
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
                                "truncate rounded-[8px] px-2.5 py-1.5 text-left text-xs transition-colors",
                                active
                                  ? "bg-[var(--gallery-ink)] font-medium text-[var(--gallery-bg)]"
                                  : "text-[var(--gallery-secondary)] hover:bg-[var(--gallery-subtle)] hover:text-[var(--gallery-ink)]",
                              ].join(" ")}
                            >
                              {cat.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>

            <label className="group/search relative flex h-8.5 min-w-0 flex-1 items-center gap-2 rounded-full border border-[var(--gallery-border)] bg-transparent px-3 transition-all duration-150 focus-within:border-[var(--gallery-border-strong)] focus-within:bg-[var(--gallery-surface)] hover:border-[var(--gallery-border-strong)] sm:w-44 sm:flex-none sm:focus-within:w-56">
              <Search
                className="h-3.5 w-3.5 shrink-0 text-[var(--gallery-faint)] transition-colors group-focus-within/search:text-[var(--gallery-ink)]"
                strokeWidth={1.6}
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
                  className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full text-[var(--gallery-faint)] transition-colors hover:bg-[var(--gallery-subtle)] hover:text-[var(--gallery-ink)]"
                >
                  <X className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                </button>
              ) : null}
            </label>
          </div>
        </div>
      </section>

      {/* Gallery Wall: Global Segmented Search Results OR Active Gallery Browse */}
      {isSearching ? (
        searchSections.length > 0 ? (
          <div className="space-y-16">
            {searchSections.map((sec, secIdx) => (
              <section
                key={sec.kind}
                className={secIdx > 0 ? "border-t border-[var(--gallery-border)] pt-12" : ""}
              >
                <h2 className="mb-7 text-sm font-medium tracking-tight text-[var(--gallery-muted)]">
                  {sec.title}
                </h2>

                <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-12">
                  {sec.items.map((item, visibleIndex) => (
                    <SystemAlbumCard
                      key={item.system.slug}
                      item={item}
                      locale={locale}
                      eager={secIdx === 0 && visibleIndex < 6}
                      layoutKey={filterKey}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <section className="flex flex-col items-center justify-center py-24 text-center">
            <p className="text-sm text-[var(--gallery-muted)]">{copy.home.emptyTitle}</p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-4 inline-flex items-center rounded-full border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-4 py-1.5 text-xs font-medium text-[var(--gallery-ink)] transition-colors hover:bg-[var(--gallery-subtle)]"
            >
              {copy.home.resetFilters}
            </button>
          </section>
        )
      ) : visibleBrowseItems.length > 0 ? (
        <section className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-12">
          {visibleBrowseItems.map((item, visibleIndex) => (
            <SystemAlbumCard
              key={item.system.slug}
              item={item}
              locale={locale}
              eager={visibleIndex < 8}
              layoutKey={filterKey}
            />
          ))}
        </section>
      ) : (
        <section className="flex flex-col items-center justify-center py-24 text-center">
          <p className="text-sm text-[var(--gallery-muted)]">{copy.home.emptyTitle}</p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="mt-4 inline-flex items-center rounded-full border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-4 py-1.5 text-xs font-medium text-[var(--gallery-ink)] transition-colors hover:bg-[var(--gallery-subtle)]"
          >
            {copy.home.resetFilters}
          </button>
        </section>
      )}
    </div>
  );
}
