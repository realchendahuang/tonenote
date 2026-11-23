import { Link } from "@tanstack/react-router";
import type { BrandCategory, BrandKind, CatalogBrandEntry, ColorMode } from "@tonenote/core";
import { tonenoteCatalog } from "@tonenote/core/catalog";
import { Moon, Search, Sun, X } from "lucide-react";
import * as React from "react";
import { LegacyBrandAlbumCover } from "@/components/legacy-brand-covers";
import {
  getLazyBrandCoverComponent,
  LazyBrandCoverSlot,
  SLEEVE_SHELL_CLASS,
} from "@/lib/brand-covers";
import { GALLERY_COPY, getGalleryCopy } from "@/lib/i18n";
import { getMovementCluster, type MovementClusterId } from "@/lib/style-discovery";
import { useGallery } from "@/state/gallery-store";

type CatalogFilter = "all" | BrandKind;
type PolarityFilter = "all" | ColorMode;
type CategoryFilter = "all" | BrandCategory;
type ClusterFilter = "all" | MovementClusterId;

function BrandAlbumCover({
  brand,
  index,
  layoutKey,
}: {
  brand: CatalogBrandEntry;
  index: number;
  layoutKey: string;
}) {
  const lazyCover = getLazyBrandCoverComponent(brand.slug);
  if (lazyCover) {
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
        layoutKey={layoutKey}
      />
    );
  }
  return <LegacyBrandAlbumCover slug={brand.slug} index={index} />;
}

export function HomePage() {
  const { locale } = useGallery();
  const copy = getGalleryCopy(locale);
  const [filter, setFilter] = React.useState<CatalogFilter>("all");
  const [polarity, setPolarity] = React.useState<PolarityFilter>("all");
  const [category, setCategory] = React.useState<CategoryFilter>("all");
  const [movementCluster, setMovementCluster] = React.useState<ClusterFilter>("all");
  const [searchQuery, setSearchQuery] = React.useState("");

  React.useEffect(() => {
    document.title = copy.brand.docTitle;
  }, [copy.brand.docTitle]);

  const indexedBrands = React.useMemo(
    () =>
      tonenoteCatalog.brands.map((brand, idx) => {
        const zhShortTag = brand.shortTag?.zh ?? GALLERY_COPY.zh.home.shortTags[brand.slug] ?? "";
        const enShortTag = brand.shortTag?.en ?? GALLERY_COPY.en.home.shortTags[brand.slug] ?? "";
        const cluster = brand.kind === "movement" ? getMovementCluster(brand.slug) : undefined;
        const zhCluster = cluster ? (GALLERY_COPY.zh.home.movementClusters[cluster] ?? "") : "";
        const enCluster = cluster ? (GALLERY_COPY.en.home.movementClusters[cluster] ?? "") : "";
        const searchHaystack = [
          brand.name.zh,
          brand.name.en,
          brand.slug,
          brand.category,
          cluster ?? "",
          zhCluster,
          enCluster,
          ...(brand.tags ?? []),
          zhShortTag,
          enShortTag,
          brand.tagline.zh,
          brand.tagline.en,
          ...brand.signatureTraits.zh,
          ...brand.signatureTraits.en,
        ]
          .join(" ")
          .toLowerCase();
        return { brand, catalogIndex: idx + 1, cluster, searchHaystack };
      }),
    []
  );

  const searchTokens = React.useMemo(
    () => searchQuery.trim().toLowerCase().split(/\s+/).filter(Boolean),
    [searchQuery]
  );

  const scopedBySearchAndPolarity = React.useMemo(
    () =>
      indexedBrands.filter(({ brand, searchHaystack }) => {
        if (polarity !== "all" && brand.defaultMode !== polarity) {
          return false;
        }
        if (searchTokens.length > 0 && !searchTokens.every((t) => searchHaystack.includes(t))) {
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

  const activeCategory =
    category === "all" || availableCategories.some((c) => c.id === category) ? category : "all";

  const activeCluster =
    movementCluster === "all" || availableClusters.some((c) => c.id === movementCluster)
      ? movementCluster
      : "all";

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
    searchTokens.length > 0;

  const filterKey = `${filter}:${polarity}:${activeCategory}:${activeCluster}:${searchQuery}`;

  const resetAllFilters = React.useCallback(() => {
    setFilter("all");
    setPolarity("all");
    setCategory("all");
    setMovementCluster("all");
    setSearchQuery("");
  }, []);

  const handleFilterChange = React.useCallback((next: CatalogFilter) => {
    setFilter(next);
    setCategory("all");
    setMovementCluster("all");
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
          </div>

          {/* Refined Instant Search Input */}
          <label className="group/search relative flex h-9 w-full min-w-0 items-center gap-2 rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-3.5 transition-all duration-150 focus-within:border-[var(--gallery-border-strong)] focus-within:ring-2 focus-within:ring-[var(--gallery-ink)]/8 sm:w-72 lg:w-68">
            <Search
              className="h-3.5 w-3.5 shrink-0 text-[var(--gallery-faint)] transition-colors group-focus-within/search:text-[var(--gallery-ink)]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape" && searchQuery) {
                  setSearchQuery("");
                }
              }}
              placeholder={copy.home.searchPlaceholder}
              aria-label={copy.home.searchPlaceholder}
              className="min-w-0 flex-1 bg-transparent text-xs text-[var(--gallery-ink)] placeholder:text-[var(--gallery-faint)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {hasActiveFilters && !searchQuery && (
              <span className="shrink-0 font-mono text-[10px] text-[var(--gallery-faint)] tabular-nums">
                {visibleBrands.length}/{indexedBrands.length}
              </span>
            )}
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label={copy.home.clearSearch}
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[var(--gallery-faint)] transition-colors hover:bg-[var(--gallery-subtle)] hover:text-[var(--gallery-ink)]"
              >
                <X className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
              </button>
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
          {visibleBrands.map(({ brand, catalogIndex }) => {
            const shortTag = brand.shortTag?.[locale] ?? copy.home.shortTags[brand.slug] ?? "";
            return (
              <Link
                key={brand.slug}
                to="/$lang/brands/$slug"
                params={{ lang: locale, slug: brand.slug }}
                className="group block min-w-0 rounded-[14px] focus-visible:ring-2 focus-visible:ring-[var(--gallery-ink)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--gallery-bg)] focus-visible:outline-none"
              >
                <BrandAlbumCover brand={brand} index={catalogIndex} layoutKey={filterKey} />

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
