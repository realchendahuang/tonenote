import { Link, useRouterState } from "@tanstack/react-router";
import type { ColorMode, GallerySystemEntry, SystemCategory, SystemKind } from "@tonenote/core";
import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import { Moon, RotateCcw, Search, Sun, X } from "lucide-react";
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
const GALLERY_PATHNAME_RE = /^\/(?:(?:zh|en)\/?)?(?:themes\/?)?$/;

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
  let brandSeq = 0;
  let themeSeq = 0;
  const items: IndexedSystemItem[] = [];
  for (const system of tonenoteGalleryIndex.systems) {
    const galleryIndex = system.kind === "theme" ? ++themeSeq : ++brandSeq;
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
  const catalogNo = `NO. ${String(galleryIndex).padStart(2, "0")}`;
  const bgHint = system.swatches[0]?.hex ?? "#fafaf9";
  const accentHint = system.swatches[2]?.hex ?? system.swatches[1]?.hex ?? "#111110";
  const shortTag = system.shortTag?.[locale] ?? "";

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
        <div className="flex min-w-0 items-baseline gap-2.5">
          <span className="truncate text-[15px] font-medium tracking-tight text-[var(--gallery-ink)] transition-opacity group-hover:opacity-75">
            {system.name[locale]}
          </span>
          <span className="shrink-0 text-xs text-[var(--gallery-muted)]">{shortTag}</span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {system.swatches.slice(0, 4).map((sw) => (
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
}

export function HomePage({ galleryKind = "brand" }: { galleryKind?: SystemKind }) {
  const { locale } = useGallery();
  const copy = getGalleryCopy(locale);
  const routerSearchStr = useRouterState({ select: (state) => state.location.searchStr });

  const [filters, setFilters] = React.useState<DiscoveryFilterState>(() =>
    readDiscoveryStateFromWindow(galleryKind)
  );
  const { polarity, category, cluster: themeCluster, q: searchQuery } = filters;

  const searchInputRef = React.useRef<HTMLInputElement | null>(null);
  const lastSyncedSearchRef = React.useRef<string>(
    typeof window === "undefined" ? "" : window.location.search
  );

  // Reset gallery-specific sub-filter when switching between Brand References and Style Themes
  React.useEffect(() => {
    const next = readDiscoveryStateFromWindow(galleryKind);
    lastSyncedSearchRef.current = typeof window === "undefined" ? "" : window.location.search;
    setFilters(next);
  }, [galleryKind]);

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

  const totalSearchMatches = globalSearchMatches.brand.length + globalSearchMatches.theme.length;

  const hasActiveFilters =
    polarity !== "all" ||
    activeCategory !== "all" ||
    activeCluster !== "all" ||
    trimmedQuery.length > 0;

  const filterKey = `${galleryKind}:${polarity}:${activeCategory}:${activeCluster}:${searchQuery}`;

  const resetAllFilters = React.useCallback(() => {
    setFilters(DEFAULT_DISCOVERY_STATE);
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
    description: string;
    items: IndexedSystemItem[];
  }> = React.useMemo(() => {
    const brandSec = {
      kind: "brand" as const,
      title: copy.home.galleries.brand,
      description: copy.home.galleryDescriptions.brand,
      items: globalSearchMatches.brand,
    };
    const themeSec = {
      kind: "theme" as const,
      title: copy.home.galleries.theme,
      description: copy.home.galleryDescriptions.theme,
      items: globalSearchMatches.theme,
    };
    const ordered = galleryKind === "theme" ? [themeSec, brandSec] : [brandSec, themeSec];
    return ordered.filter((sec) => sec.items.length > 0);
  }, [copy.home.galleries, copy.home.galleryDescriptions, galleryKind, globalSearchMatches]);

  return (
    <div>
      {/* Minimal Editorial Gallery Switcher Header */}
      <section className="space-y-5 pb-6 sm:pb-8">
        <div className="flex flex-col gap-4 border-b border-[var(--gallery-border)] pb-5 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0 space-y-2.5">
            <nav
              aria-label={copy.home.gallerySwitchLabel}
              className="flex flex-wrap items-baseline gap-x-5 gap-y-2 sm:gap-x-7"
            >
              <Link
                to="/$lang"
                params={{ lang: locale }}
                aria-current={galleryKind === "brand" ? "page" : undefined}
                className={[
                  "relative pb-1.5 text-[26px] leading-none tracking-[-0.025em] transition-colors duration-150 focus-visible:outline-none sm:text-[32px]",
                  galleryKind === "brand"
                    ? "border-b-2 border-[var(--gallery-ink)] font-medium text-[var(--gallery-ink)]"
                    : "border-b-2 border-transparent font-normal text-[var(--gallery-faint)] hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-secondary)]",
                ].join(" ")}
              >
                {copy.home.galleries.brand}
              </Link>

              <span
                aria-hidden="true"
                className="text-xl font-light text-[var(--gallery-border-strong)] select-none sm:text-2xl"
              >
                /
              </span>

              <Link
                to="/$lang/themes"
                params={{ lang: locale }}
                aria-current={galleryKind === "theme" ? "page" : undefined}
                className={[
                  "relative pb-1.5 text-[26px] leading-none tracking-[-0.025em] transition-colors duration-150 focus-visible:outline-none sm:text-[32px]",
                  galleryKind === "theme"
                    ? "border-b-2 border-[var(--gallery-ink)] font-medium text-[var(--gallery-ink)]"
                    : "border-b-2 border-transparent font-normal text-[var(--gallery-faint)] hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-secondary)]",
                ].join(" ")}
              >
                {copy.home.galleries.theme}
              </Link>
            </nav>

            <h1 className="sr-only">
              {galleryKind === "theme" ? copy.home.galleries.theme : copy.home.galleries.brand} —{" "}
              {copy.brand.fullName}
            </h1>

            <p className="max-w-2xl text-[13px] leading-relaxed text-[var(--gallery-muted)]">
              {galleryKind === "theme"
                ? copy.home.galleryDescriptions.theme
                : copy.home.galleryDescriptions.brand}
            </p>
          </div>

          {/* Global Instant Search Input (searches across both galleries) */}
          <label className="group/search relative flex h-9.5 w-full min-w-0 items-center gap-2 rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-3.5 transition-all duration-150 focus-within:border-[var(--gallery-border-strong)] focus-within:ring-2 focus-within:ring-[var(--gallery-ink)]/8 md:w-72 lg:w-76 lg:shrink-0">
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

        {/* Gallery-Scoped Filter Bar */}
        <div className="flex flex-col gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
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
                  {isSearching
                    ? copy.home.searchScopeHint(totalSearchMatches)
                    : locale === "zh"
                      ? `已筛选 ${visibleBrowseItems.length} 项`
                      : `${visibleBrowseItems.length} shown`}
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

          {/* Dedicated Sub-Taxonomy Strip (only shown in gallery browse mode) */}
          {!isSearching && galleryKind === "theme" && availableClusters.length > 1 ? (
            <div
              role="group"
              aria-label={copy.home.themeClusterLabel}
              className="flex [scrollbar-width:none] items-center gap-1.5 overflow-x-auto pt-0.5 pb-0.5 [&::-webkit-scrollbar]:hidden"
            >
              <button
                type="button"
                aria-pressed={activeCluster === "all"}
                onClick={() => setThemeCluster("all")}
                className={[
                  "inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-150",
                  activeCluster === "all"
                    ? "border-[var(--gallery-ink)] bg-[var(--gallery-ink)] text-[var(--gallery-bg)]"
                    : "border-[var(--gallery-border)] bg-[var(--gallery-surface)] text-[var(--gallery-muted)] hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]",
                ].join(" ")}
              >
                <span>{copy.home.themeClusters.all}</span>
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
          ) : !isSearching && galleryKind === "brand" && availableCategories.length > 1 ? (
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
        </div>
      </section>

      {/* Gallery Wall: Global Segmented Search Results OR Active Gallery Browse */}
      {isSearching ? (
        searchSections.length > 0 ? (
          <div className="space-y-12">
            {searchSections.map((sec, secIdx) => (
              <section
                key={sec.kind}
                className={secIdx > 0 ? "border-t border-[var(--gallery-border)] pt-10" : ""}
              >
                <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <h2 className="text-base font-medium tracking-tight text-[var(--gallery-ink)]">
                      {sec.title}
                    </h2>
                    <span className="font-mono text-xs text-[var(--gallery-faint)] tabular-nums">
                      {sec.items.length}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--gallery-muted)]">{sec.description}</p>
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-9">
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
        )
      ) : visibleBrowseItems.length > 0 ? (
        <section className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-9">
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
