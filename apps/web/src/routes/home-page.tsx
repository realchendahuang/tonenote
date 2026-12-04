import { Link, useRouterState } from "@tanstack/react-router";
import type { ColorMode, GallerySystemEntry, SystemCategory, SystemKind } from "@tonenote/core";
import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import { Check, Columns2, Moon, Search, SlidersHorizontal, Sun, X } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { createPortal } from "react-dom";
import {
  TONE_EASE_OUT,
  TONE_SPRING_SNAPPY,
  ToneEmptySearchIllustration,
  useToneGlassGlint,
} from "@/components/tone-chrome";
import { LazySystemCoverSlot, SLEEVE_SHELL_CLASS } from "@/lib/brand-covers";
import { GALLERY_COPY, getGalleryCopy } from "@/lib/i18n";
import { getLocalizedDetailRoute } from "@/lib/locale-url";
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
  pinnedIndex,
  onTogglePin,
  pinLabel,
  unpinLabel,
}: {
  item: IndexedSystemItem;
  locale: "zh" | "en";
  eager: boolean;
  layoutKey: string;
  pinnedIndex: number;
  onTogglePin: (slug: string) => void;
  pinLabel: string;
  unpinLabel: string;
}) {
  const { system, galleryIndex } = item;
  const catalogNo =
    system.slug === "tone"
      ? locale === "zh"
        ? "官方标准"
        : "OFFICIAL"
      : `NO. ${String(galleryIndex).padStart(2, "0")}`;
  const bgHint = system.swatches[0]?.hex ?? "#ffffff";
  const accentHint = system.swatches[2]?.hex ?? system.swatches[1]?.hex ?? "#09090b";

  const detailRoute = getLocalizedDetailRoute(locale, system.kind);
  const isPinned = pinnedIndex >= 0;

  return (
    <div className="group relative min-w-0">
      <Link
        to={detailRoute}
        params={{ slug: system.slug }}
        className="tone-focus block min-w-0 rounded-[var(--tone-radius-2xl)] focus-visible:outline-none"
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

        <div className="mt-3 flex items-center justify-between gap-3 px-0.5">
          <span className="truncate text-[length:var(--tone-text-base)] font-medium tracking-[-0.01em] text-[var(--tone-ink)] transition-opacity duration-[var(--tone-dur-micro)] group-hover:opacity-70">
            {system.name[locale]}
          </span>

          <div className="flex shrink-0 items-center gap-1.5">
            {system.swatches.slice(0, 4).map((sw) => (
              <span
                key={sw.label}
                title={`${sw.label} (${sw.hex})`}
                style={{ backgroundColor: sw.hex }}
                className="h-2 w-2 rounded-full border border-[var(--tone-border-strong)]"
              />
            ))}
          </div>
        </div>
      </Link>

      {/* Subtle Hover / Selected Pin-to-Compare Action */}
      <button
        type="button"
        aria-pressed={isPinned}
        aria-label={`${isPinned ? unpinLabel : pinLabel}: ${system.name[locale]}`}
        title={isPinned ? unpinLabel : pinLabel}
        onClick={() => onTogglePin(system.slug)}
        className={[
          "tone-pressable tone-focus tone-tabular absolute top-2.5 right-2.5 z-20 inline-flex h-7 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-pill)] border px-2 text-[10.5px] font-medium transition-opacity duration-[var(--tone-dur-micro)]",
          isPinned
            ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] opacity-100 shadow-[var(--tone-shadow-sm)]"
            : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-popover)]/92 text-[var(--tone-ink)] opacity-0 shadow-[var(--tone-shadow-sm)] backdrop-blur-md group-focus-within:opacity-100 group-hover:opacity-100 hover:border-[var(--tone-border-hover)] focus-visible:opacity-100 [@media(hover:none)]:opacity-90",
        ].join(" ")}
      >
        {isPinned ? (
          <>
            <Check className="h-3 w-3" strokeWidth={2.2} />
            <span>{pinnedIndex + 1}</span>
          </>
        ) : (
          <Columns2 className="h-3.5 w-3.5" strokeWidth={1.7} />
        )}
      </button>
    </div>
  );
}

export function HomePage({ galleryKind = "brand" }: { galleryKind?: SystemKind }) {
  const { locale, galleryToolbarHost, pinnedCompareSlugs, togglePinCompare } = useGallery();
  const copy = getGalleryCopy(locale);
  const routerSearchStr = useRouterState({ select: (state) => state.location.searchStr });

  const [isDesktop, setIsDesktop] = React.useState<boolean>(() =>
    typeof window === "undefined" ? true : window.matchMedia("(min-width: 768px)").matches
  );
  const [filters, setFilters] = React.useState<DiscoveryFilterState>(() =>
    readDiscoveryStateFromWindow(galleryKind)
  );
  const { polarity, category, cluster: themeCluster, q: searchQuery } = filters;

  const [filterOpen, setFilterOpen] = React.useState(false);
  const filterTriggerRef = React.useRef<HTMLButtonElement | null>(null);
  const filterPanelRef = React.useRef<HTMLDivElement | null>(null);
  const [popoverCoords, setPopoverCoords] = React.useState<{
    top: number;
    left?: number;
    right?: number;
  } | null>(null);
  const searchInputRef = React.useRef<HTMLInputElement | null>(null);
  const lastSyncedSearchRef = React.useRef<string>(
    typeof window === "undefined" ? "" : window.location.search
  );

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 768px)");
    setIsDesktop(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Reset gallery-specific sub-filter when switching between Brand References and Style Themes
  React.useEffect(() => {
    const next = readDiscoveryStateFromWindow(galleryKind);
    lastSyncedSearchRef.current = typeof window === "undefined" ? "" : window.location.search;
    setFilters(next);
    setFilterOpen(false);
  }, [galleryKind]);

  React.useLayoutEffect(() => {
    if (!filterOpen || typeof window === "undefined") {
      setPopoverCoords(null);
      return;
    }
    const syncPosition = () => {
      const trigger = filterTriggerRef.current;
      if (!trigger) return;
      const rect = trigger.getBoundingClientRect();
      const top = Math.round(rect.bottom + 10);
      if (isDesktop) {
        setPopoverCoords({
          top,
          right: Math.max(16, Math.round(window.innerWidth - rect.right)),
        });
      } else {
        setPopoverCoords({
          top,
          left: Math.max(16, Math.round(rect.left)),
        });
      }
    };
    syncPosition();
    window.addEventListener("resize", syncPosition);
    window.addEventListener("scroll", syncPosition, { passive: true });
    return () => {
      window.removeEventListener("resize", syncPosition);
      window.removeEventListener("scroll", syncPosition);
    };
  }, [filterOpen, isDesktop]);

  React.useEffect(() => {
    if (!filterOpen || typeof window === "undefined") return;
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (filterTriggerRef.current?.contains(target) || filterPanelRef.current?.contains(target)) {
        return;
      }
      setFilterOpen(false);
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

  const filterGlint = useToneGlassGlint(activeFilterCount === 0);

  const filterPopoverNode = (
    <AnimatePresence>
      {filterOpen && popoverCoords ? (
        <motion.div
          ref={filterPanelRef}
          role="dialog"
          aria-label={copy.home.filterButton}
          initial={{ opacity: 0, scale: 0.96, y: -4 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{
            opacity: 0,
            scale: 0.96,
            y: -4,
            transition: { duration: 0.12, ease: TONE_EASE_OUT },
          }}
          transition={TONE_SPRING_SNAPPY}
          style={{
            top: popoverCoords.top,
            left: popoverCoords.left,
            right: popoverCoords.right,
            fontFamily: "var(--tone-font-sans)",
          }}
          className={[
            "tone-chrome-glass-elevated fixed z-50 origin-top rounded-[var(--tone-radius-2xl)] border border-[var(--tone-glass-border)] p-4 text-[var(--tone-ink)]",
            isDesktop ? "w-[328px]" : "w-[min(320px,calc(100vw-2rem))]",
          ].join(" ")}
        >
          <div className="relative z-10 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-[var(--tone-ink-faint)]">
                {copy.home.filterToneHeading}
              </span>
              {activeFilterCount > 0 ? (
                <button
                  type="button"
                  onClick={clearFacetFilters}
                  className="tone-focus cursor-pointer rounded-[var(--tone-radius-xs)] text-[11px] font-medium text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
                >
                  {copy.home.resetShort}
                </button>
              ) : null}
            </div>

            <LayoutGroup id="gallery-filter-polarity">
              <div
                role="group"
                aria-label={copy.home.polarityLabel}
                className="grid grid-cols-3 gap-0.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-[3px]"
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
                        "tone-focus relative inline-flex h-7 cursor-pointer items-center justify-center gap-1 rounded-[var(--tone-radius-sm)] text-[length:var(--tone-text-sm)] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                        active
                          ? "text-[var(--tone-ink-on-primary)]"
                          : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      {active ? (
                        <motion.span
                          layoutId="gallery-polarity-pill"
                          transition={TONE_SPRING_SNAPPY}
                          className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)]"
                        />
                      ) : null}
                      <span className="relative z-10 inline-flex items-center gap-1">
                        {opt.icon}
                        <span>{opt.label}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </div>

          {!isSearching && galleryKind === "theme" && availableClusters.length > 1 ? (
            <div className="relative z-10 mt-4 space-y-2 border-t border-[var(--tone-glass-border)] pt-4">
              <span className="block text-[11px] font-medium text-[var(--tone-ink-faint)]">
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
                    "tone-focus tone-pressable cursor-pointer rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-left text-[length:var(--tone-text-sm)] transition-colors duration-[var(--tone-dur-micro)]",
                    activeCluster === "all"
                      ? "bg-[var(--tone-primary)] font-medium text-[var(--tone-ink-on-primary)]"
                      : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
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
                        "tone-focus tone-pressable cursor-pointer truncate rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-left text-[length:var(--tone-text-sm)] transition-colors duration-[var(--tone-dur-micro)]",
                        active
                          ? "bg-[var(--tone-primary)] font-medium text-[var(--tone-ink-on-primary)]"
                          : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      {cluster.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : !isSearching && galleryKind === "brand" && availableCategories.length > 1 ? (
            <div className="relative z-10 mt-4 space-y-2 border-t border-[var(--tone-glass-border)] pt-4">
              <span className="block text-[11px] font-medium text-[var(--tone-ink-faint)]">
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
                    "tone-focus tone-pressable cursor-pointer rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-left text-[length:var(--tone-text-sm)] transition-colors duration-[var(--tone-dur-micro)]",
                    activeCategory === "all"
                      ? "bg-[var(--tone-primary)] font-medium text-[var(--tone-ink-on-primary)]"
                      : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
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
                        "tone-focus tone-pressable cursor-pointer truncate rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-left text-[length:var(--tone-text-sm)] transition-colors duration-[var(--tone-dur-micro)]",
                        active
                          ? "bg-[var(--tone-primary)] font-medium text-[var(--tone-ink-on-primary)]"
                          : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );

  const filterSearchControls = (
    <>
      <div className="relative shrink-0">
        <button
          ref={filterTriggerRef}
          type="button"
          aria-expanded={filterOpen}
          aria-haspopup="dialog"
          onClick={() => setFilterOpen((prev) => !prev)}
          onPointerMove={filterGlint.onPointerMove}
          onPointerLeave={filterGlint.onPointerLeave}
          className={[
            "tone-pressable tone-focus tone-touch-target inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] border px-3 text-[length:var(--tone-text-sm)] font-medium",
            activeFilterCount > 0
              ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-xs)] hover:bg-[var(--tone-primary-hover)]"
              : filterOpen
                ? "tone-glass-btn tone-glass-interactive border-[var(--tone-border-hover)] text-[var(--tone-ink)]"
                : "tone-glass-btn tone-glass-interactive text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]",
          ].join(" ")}
        >
          <SlidersHorizontal
            className="relative z-10 h-3.5 w-3.5 shrink-0"
            strokeWidth={1.6}
            aria-hidden="true"
          />
          <span className="tone-tabular relative z-10">
            {activeFilterCount > 0
              ? `${copy.home.filterButton} · ${activeFilterCount}`
              : copy.home.filterButton}
          </span>
        </button>
      </div>

      <label
        className={[
          "group/search relative flex h-8 min-w-0 items-center gap-2 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-input)] px-3 shadow-[var(--tone-shadow-xs)] transition-[width,border-color,box-shadow] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] hover:border-[var(--tone-border-hover)] focus-within:border-[var(--tone-accent)] focus-within:shadow-[var(--tone-shadow-focus)]",
          isDesktop ? "w-32 focus-within:w-44 lg:w-40 lg:focus-within:w-52" : "flex-1",
        ].join(" ")}
      >
        <Search
          className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] group-focus-within/search:text-[var(--tone-ink)]"
          strokeWidth={1.6}
          aria-hidden="true"
        />
        <input
          ref={searchInputRef}
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing || e.keyCode === 229) return;
            if (e.key === "Escape") {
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
          className="min-w-0 flex-1 bg-transparent text-[length:var(--tone-text-sm)] text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-faint)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {searchQuery.length > 0 ? (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            aria-label={copy.home.clearSearch}
            className="tone-focus tone-touch-target flex h-4.5 w-4.5 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            <X className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
          </button>
        ) : isDesktop ? (
          <kbd
            style={{ fontFamily: "var(--tone-font-mono)" }}
            aria-hidden="true"
            className="tone-tabular hidden h-4.5 min-w-4.5 shrink-0 items-center justify-center rounded-[var(--tone-radius-xs)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1 text-[10px] leading-none font-medium text-[var(--tone-ink-faint)] group-focus-within/search:hidden sm:inline-flex"
          >
            /
          </kbd>
        ) : null}
      </label>
    </>
  );

  return (
    <div>
      <h1 className="sr-only">
        {galleryKind === "theme" ? copy.home.galleries.theme : copy.home.galleries.brand} —{" "}
        {copy.brand.fullName}
      </h1>

      {isDesktop && galleryToolbarHost
        ? createPortal(filterSearchControls, galleryToolbarHost)
        : null}

      {typeof document !== "undefined" ? createPortal(filterPopoverNode, document.body) : null}

      {!isDesktop ? (
        <div className="mb-6 flex items-center gap-2 md:hidden">{filterSearchControls}</div>
      ) : null}

      {/* Gallery Wall: Global Segmented Search Results OR Active Gallery Browse */}
      {isSearching ? (
        searchSections.length > 0 ? (
          <div className="space-y-16">
            {searchSections.map((sec, secIdx) => (
              <section
                key={sec.kind}
                className={secIdx > 0 ? "border-t border-[var(--tone-border)] pt-12" : ""}
              >
                <h2 className="mb-7 text-[length:var(--tone-text-base)] font-semibold tracking-[-0.015em] text-[var(--tone-ink-muted)]">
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
                      pinnedIndex={pinnedCompareSlugs.indexOf(item.system.slug)}
                      onTogglePin={togglePinCompare}
                      pinLabel={copy.compare.pinAction}
                      unpinLabel={copy.compare.unpinAction}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <section className="flex flex-col items-center justify-center rounded-[var(--tone-radius-2xl)] bg-[var(--tone-bg-subtle)] py-20 text-center">
            <ToneEmptySearchIllustration />
            <p className="mt-3 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
              {copy.home.emptyTitle}
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="tone-pressable tone-focus mt-4 inline-flex h-8 cursor-pointer items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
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
              pinnedIndex={pinnedCompareSlugs.indexOf(item.system.slug)}
              onTogglePin={togglePinCompare}
              pinLabel={copy.compare.pinAction}
              unpinLabel={copy.compare.unpinAction}
            />
          ))}
        </section>
      ) : (
        <section className="flex flex-col items-center justify-center rounded-[var(--tone-radius-2xl)] bg-[var(--tone-bg-subtle)] py-20 text-center">
          <ToneEmptySearchIllustration />
          <p className="mt-3 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
            {copy.home.emptyTitle}
          </p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="tone-pressable tone-focus mt-4 inline-flex h-8 cursor-pointer items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
          >
            {copy.home.resetFilters}
          </button>
        </section>
      )}
    </div>
  );
}
