import { TONE_DURATIONS, TONE_EASE_OUT } from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { Link } from "@tanstack/react-router";
import type { Locale } from "@tonenote/core";
import {
  ArrowLeftRight,
  ChevronRight,
  Monitor,
  Moon,
  RotateCcw,
  Search,
  Smartphone,
  Sun,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import {
  COMPONENT_INDEX_CATEGORIES,
  COMPONENT_ONLY_INDEX,
  PATTERN_CATALOG_INDEX,
  PATTERN_CATEGORIES,
  getComponentIndexCategory,
  getPatternCategory,
  matchesComponentIndexQuery,
  type ComponentCatalogIndexEntry,
} from "@/components/docs/catalog-index";
import { SiteCodeBlock, SiteCopyButton } from "@/components/site/code";
import {
  CONTENT_SIDEBAR_ASIDE,
  CONTENT_SIDEBAR_NAV,
  CONTENT_SIDEBAR_ROW,
  ContentMobileDetailBar,
  ContentMobileDrawer,
  ContentShell,
} from "@/components/site/content-shell";
import { Stage } from "@/components/site/frame";
import { pickLocalized, useLocaleCopy } from "@/lib/i18n";
import {
  getLocalizedComponentDetailRoute,
  getLocalizedComponentsRoute,
  getLocalizedPatternDetailRoute,
  getLocalizedPatternsRoute,
} from "@/lib/locale-url";
import { getComponentIndexCategoryLabel, getPatternCategoryLabel } from "@/lib/taxonomy";
import { useIsomorphicLayoutEffect } from "@/lib/use-isomorphic-layout-effect";
import { useGallery } from "@/state/gallery-store";

/* ==========================================================================
 * Left Sticky Sidebar (248px — unified with /guidelines via content-shell.tsx)
 * ========================================================================== */

const SIDEBAR_INACTIVE_COLOR = "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]";

interface DocsSidebarGroup {
  readonly id: string;
  readonly label: string;
  readonly items: readonly ComponentCatalogIndexEntry[];
}

function useDocsSidebarGroups(
  mode: "components" | "patterns",
  locale: Locale
): readonly DocsSidebarGroup[] {
  return React.useMemo(() => {
    if (mode === "patterns") {
      return PATTERN_CATEGORIES.map((cat) => ({
        id: cat.id,
        label: getPatternCategoryLabel(cat.id, locale),
        items: PATTERN_CATALOG_INDEX.filter((entry) => getPatternCategory(entry) === cat.id),
      })).filter((g) => g.items.length > 0);
    }
    return COMPONENT_INDEX_CATEGORIES.map((cat) => ({
      id: cat.id,
      label: getComponentIndexCategoryLabel(cat.id, locale),
      items: COMPONENT_ONLY_INDEX.filter((entry) => getComponentIndexCategory(entry) === cat.id),
    })).filter((g) => g.items.length > 0);
  }, [locale, mode]);
}

function DocsSidebarTree({
  activeSlug,
  mode,
  groups,
  showSearch,
  filterQuery,
  onFilterChange,
  openCategories,
  mountedCategories,
  onToggleCategory,
  onNavigate,
  onPreloadSlug,
  navRef,
  scrollFade,
  navAriaLabel,
}: {
  activeSlug?: string;
  mode: "components" | "patterns";
  groups: readonly DocsSidebarGroup[];
  showSearch: boolean;
  filterQuery: string;
  onFilterChange: (next: string) => void;
  openCategories: Record<string, boolean>;
  mountedCategories: Record<string, boolean>;
  onToggleCategory: (id: string) => void;
  onNavigate?: () => void;
  onPreloadSlug?: (slug: string) => void;
  navRef?: React.RefObject<HTMLElement | null>;
  scrollFade?: { start: boolean; end: boolean };
  navAriaLabel: string;
}) {
  const { locale } = useGallery();
  const tMeta = useLocaleCopy("components-meta", locale);
  const isPatternMode = mode === "patterns";
  const overviewRoute = isPatternMode
    ? getLocalizedPatternsRoute(locale)
    : getLocalizedComponentsRoute(locale);
  const detailRoute = isPatternMode
    ? getLocalizedPatternDetailRoute(locale)
    : getLocalizedComponentDetailRoute(locale);
  const trimmed = showSearch ? filterQuery.trim() : "";
  const isFiltering = trimmed.length > 0;

  const filteredGroups = React.useMemo(() => {
    if (!isFiltering) return groups;
    const q = trimmed.toLowerCase();
    return groups
      .map((group) => {
        const groupMatched = group.label.toLowerCase().includes(q);
        const items = groupMatched
          ? group.items
          : group.items.filter(
              (entry) =>
                matchesComponentIndexQuery(entry, trimmed) ||
                tMeta(entry.nameZh, entry.name).toLowerCase().includes(q)
            );
        return { ...group, items };
      })
      .filter((group) => group.items.length > 0);
  }, [groups, isFiltering, tMeta, trimmed]);

  const totalMatches = React.useMemo(
    () => filteredGroups.reduce((sum, group) => sum + group.items.length, 0),
    [filteredGroups]
  );

  const searchPlaceholder = isPatternMode
    ? pickLocalized(locale, {
        en: "Search patterns…",
        zh: "搜索范例…",
        "zh-tw": "搜尋範例…",
        ja: "パターンを検索…",
        ko: "패턴 검색…",
        fr: "Rechercher…",
        de: "Suchen…",
        es: "Buscar…",
        pt: "Buscar…",
        ar: "ابحث في الأنماط…",
      })
    : pickLocalized(locale, {
        en: "Search components…",
        zh: "搜索组件…",
        "zh-tw": "搜尋元件…",
        ja: "コンポーネントを検索…",
        ko: "컴포넌트 검색…",
        fr: "Rechercher…",
        de: "Suchen…",
        es: "Buscar…",
        pt: "Buscar…",
        ar: "ابحث في المكوّنات…",
      });

  const searchAriaLabel = isPatternMode
    ? pickLocalized(locale, {
        en: "Search patterns",
        zh: "搜索范例",
        "zh-tw": "搜尋範例",
        ja: "パターンを検索",
        ko: "패턴 검색",
        fr: "Rechercher des modèles",
        de: "Muster suchen",
        es: "Buscar patrones",
        pt: "Buscar padrões",
        ar: "البحث في الأنماط",
      })
    : pickLocalized(locale, {
        en: "Search components",
        zh: "搜索组件",
        "zh-tw": "搜尋元件",
        ja: "コンポーネントを検索",
        ko: "컴포넌트 검색",
        fr: "Rechercher des composants",
        de: "Komponenten suchen",
        es: "Buscar componentes",
        pt: "Buscar componentes",
        ar: "البحث في المكوّنات",
      });

  const overviewLabel = pickLocalized(locale, {
    en: "Overview",
    zh: "总览",
    "zh-tw": "總覽",
    ja: "概要",
    ko: "개요",
    fr: "Vue d'ensemble",
    de: "Übersicht",
    es: "Resumen",
    pt: "Visão geral",
    ar: "نظرة عامة",
  });

  const matchesLabel = pickLocalized(locale, {
    en: "Matches",
    zh: "匹配结果",
    "zh-tw": "符合結果",
    ja: "一致件数",
    ko: "검색 결과",
    fr: "Résultats",
    de: "Treffer",
    es: "Resultados",
    pt: "Resultados",
    ar: "النتائج",
  });

  const emptyLabel = pickLocalized(locale, {
    en: "Nothing matched",
    zh: "没有找到相关内容",
    "zh-tw": "沒有找到相關內容",
    ja: "該当する項目がありません",
    ko: "일치하는 항목이 없습니다",
    fr: "Aucun résultat",
    de: "Keine Treffer",
    es: "Sin resultados",
    pt: "Nenhum resultado",
    ar: "لا توجد نتائج",
  });

  const clearLabel = pickLocalized(locale, {
    en: "Clear search",
    zh: "清除搜索",
    "zh-tw": "清除搜尋",
    ja: "検索をクリア",
    ko: "검색 지우기",
    fr: "Effacer",
    de: "Löschen",
    es: "Limpiar",
    pt: "Limpar",
    ar: "مسح البحث",
  });

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      {showSearch ? (
        <ToneInput
          locale={locale}
          type="search"
          size="sm"
          value={filterQuery}
          onChange={(e) => onFilterChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape" && !e.nativeEvent.isComposing && filterQuery.length > 0) {
              e.preventDefault();
              onFilterChange("");
            }
          }}
          onClear={() => onFilterChange("")}
          clearable
          wrapperClassName="shrink-0"
          leadingIcon={<Search className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />}
          placeholder={searchPlaceholder}
          aria-label={searchAriaLabel}
        />
      ) : null}

      <nav
        ref={navRef}
        data-overflow-y-start={scrollFade?.start ? "" : undefined}
        data-overflow-y-end={scrollFade?.end ? "" : undefined}
        aria-label={navAriaLabel}
        className={`${CONTENT_SIDEBAR_NAV} tone-scroll-viewport-fade`}
      >
        {!isFiltering ? (
          <Link
            to={overviewRoute}
            activeOptions={{ exact: true }}
            onClick={onNavigate}
            className={CONTENT_SIDEBAR_ROW(!activeSlug)}
          >
            <span className="truncate">{overviewLabel}</span>
          </Link>
        ) : (
          <div className="flex items-center justify-between px-2.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            <span>{matchesLabel}</span>
            <span className="tone-tabular">{totalMatches}</span>
          </div>
        )}

        {filteredGroups.length > 0 ? (
          isPatternMode ? (
            <div className="flex flex-col gap-0.5">
              {filteredGroups.flatMap((group) =>
                group.items.map((entry) => {
                  const active = activeSlug === entry.slug;
                  return (
                    <Link
                      key={entry.slug}
                      to={detailRoute}
                      params={{ name: entry.slug }}
                      activeOptions={{ exact: true }}
                      data-sidebar-active={active ? "true" : undefined}
                      aria-current={active ? "page" : undefined}
                      onClick={onNavigate}
                      onPointerEnter={() => onPreloadSlug?.(entry.slug)}
                      onFocus={() => onPreloadSlug?.(entry.slug)}
                      className={CONTENT_SIDEBAR_ROW(active)}
                    >
                      <span className="min-w-0 flex-1 truncate">
                        {tMeta(entry.nameZh, entry.name)}
                      </span>
                    </Link>
                  );
                })
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-1.5">
              {filteredGroups.map((group) => {
                const expanded = isFiltering || (openCategories[group.id] ?? false);
                const hasActive = group.items.some((entry) => entry.slug === activeSlug);
                const panelId = `docs-sidebar-${mode}-${group.id}`;
                return (
                  <div key={group.id} className="flex flex-col">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      onClick={() => onToggleCategory(group.id)}
                      className={[
                        "tone-focus flex min-h-[44px] w-full cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-2 text-start text-[length:calc(13px*var(--tone-font-scale,1))] font-medium transition-colors duration-[var(--tone-dur-micro)] lg:h-8 lg:min-h-0",
                        hasActive
                          ? "text-[var(--tone-ink)]"
                          : `${SIDEBAR_INACTIVE_COLOR} hover:bg-[var(--tone-bg-hover)]`,
                      ].join(" ")}
                    >
                      <ChevronRight
                        aria-hidden="true"
                        className={`tone-rtl-flip size-3.5 shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] motion-reduce:transition-none ${
                          expanded ? "rotate-90" : ""
                        }`}
                        strokeWidth={1.5}
                        absoluteStrokeWidth
                      />
                      <span className="min-w-0 flex-1 truncate">{group.label}</span>
                    </button>
                    <ToneCollapse id={panelId} open={expanded} innerClassName="pt-0.5">
                      {expanded || mountedCategories[group.id] ? (
                        <div className="ms-3.5 flex flex-col gap-0.5 border-s border-[var(--tone-border)] ps-2">
                          {group.items.map((entry) => {
                            const active = activeSlug === entry.slug;
                            return (
                              <Link
                                key={entry.slug}
                                to={detailRoute}
                                params={{ name: entry.slug }}
                                activeOptions={{ exact: true }}
                                data-sidebar-active={active ? "true" : undefined}
                                aria-current={active ? "page" : undefined}
                                onClick={onNavigate}
                                onPointerEnter={() => onPreloadSlug?.(entry.slug)}
                                onFocus={() => onPreloadSlug?.(entry.slug)}
                                className={CONTENT_SIDEBAR_ROW(active)}
                              >
                                <span className="min-w-0 flex-1 truncate">
                                  {tMeta(entry.nameZh, entry.name)}
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      ) : null}
                    </ToneCollapse>
                  </div>
                );
              })}
            </div>
          )
        ) : (
          <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] px-3 py-5 text-center">
            <p className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {emptyLabel}
            </p>
            <button
              type="button"
              onClick={() => onFilterChange("")}
              className="tone-touch-target tone-focus mt-2 cursor-pointer text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-accent-ink)] hover:underline"
            >
              {clearLabel}
            </button>
          </div>
        )}
      </nav>
    </div>
  );
}

function DocsSidebarContent({
  activeSlug,
  mode = "components",
  onPreloadSlug,
}: {
  activeSlug?: string;
  mode?: "components" | "patterns";
  onPreloadSlug?: (slug: string) => void;
}) {
  const { locale } = useGallery();
  const groups = useDocsSidebarGroups(mode, locale);
  const activeCategoryId = React.useMemo(() => {
    if (!activeSlug) return null;
    const hit = groups.find((g) => g.items.some((entry) => entry.slug === activeSlug));
    return hit ? hit.id : null;
  }, [activeSlug, groups]);

  const [filterQuery, setFilterQuery] = React.useState("");
  const navRef = React.useRef<HTMLElement | null>(null);
  const [scrollFade, setScrollFade] = React.useState({ start: false, end: false });
  const [openCategories, setOpenCategories] = React.useState<Record<string, boolean>>(() =>
    activeCategoryId ? { [activeCategoryId]: true } : {}
  );
  const [mountedCategories, setMountedCategories] = React.useState<Record<string, boolean>>(() =>
    activeCategoryId ? { [activeCategoryId]: true } : {}
  );

  React.useEffect(() => {
    if (!activeCategoryId) return;
    setOpenCategories((prev) =>
      prev[activeCategoryId] ? prev : { ...prev, [activeCategoryId]: true }
    );
    setMountedCategories((prev) =>
      prev[activeCategoryId] ? prev : { ...prev, [activeCategoryId]: true }
    );
  }, [activeCategoryId]);

  React.useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const updateFade = () => {
      const max = nav.scrollHeight - nav.clientHeight;
      if (max <= 2) {
        setScrollFade((prev) => (prev.start || prev.end ? { start: false, end: false } : prev));
        return;
      }
      const start = nav.scrollTop > 2;
      const end = nav.scrollTop < max - 2;
      setScrollFade((prev) => (prev.start === start && prev.end === end ? prev : { start, end }));
    };
    updateFade();
    nav.addEventListener("scroll", updateFade, { passive: true });
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateFade) : null;
    ro?.observe(nav);
    const contentEl = nav.firstElementChild;
    if (contentEl && ro) ro.observe(contentEl);
    window.addEventListener("resize", updateFade, { passive: true });
    return () => {
      nav.removeEventListener("scroll", updateFade);
      ro?.disconnect();
      window.removeEventListener("resize", updateFade);
    };
  }, [openCategories, activeSlug, filterQuery]);

  React.useEffect(() => {
    const nav = navRef.current;
    if (!nav || !activeSlug) return;
    const raf = window.requestAnimationFrame(() => {
      const target = nav.querySelector<HTMLElement>('[data-sidebar-active="true"]');
      if (!target) return;
      const navRect = nav.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      // Keep the top "Overview" link unclipped when the active item already sits comfortably inside view.
      const pad = 16;
      if (targetRect.top >= navRect.top + 4 && targetRect.bottom <= navRect.bottom - pad) {
        return;
      }
      if (targetRect.top < navRect.top + 4) {
        nav.scrollTop = Math.max(0, nav.scrollTop - (navRect.top + pad - targetRect.top));
      } else if (targetRect.bottom > navRect.bottom - pad) {
        nav.scrollTop += targetRect.bottom - (navRect.bottom - pad);
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, [activeSlug, openCategories]);

  const toggleCategory = React.useCallback((id: string) => {
    setMountedCategories((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
    setOpenCategories((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const navAriaLabel = pickLocalized(locale, {
    en: "Documentation",
    zh: "文档目录",
    "zh-tw": "文件目錄",
    ja: "ドキュメント目次",
    ko: "문서 목차",
    fr: "Documentation",
    de: "Dokumentation",
    es: "Documentación",
    pt: "Documentação",
    ar: "دليل التوثيق",
  });

  return (
    <DocsSidebarTree
      activeSlug={activeSlug}
      mode={mode}
      groups={groups}
      showSearch={Boolean(activeSlug)}
      filterQuery={filterQuery}
      onFilterChange={setFilterQuery}
      openCategories={openCategories}
      mountedCategories={mountedCategories}
      onToggleCategory={toggleCategory}
      onPreloadSlug={onPreloadSlug}
      navRef={navRef}
      scrollFade={scrollFade}
      navAriaLabel={navAriaLabel}
    />
  );
}

export function DocsSidebar({
  activeSlug,
  mode = "components",
  onPreloadSlug,
}: {
  activeSlug?: string;
  mode?: "components" | "patterns";
  onPreloadSlug?: (slug: string) => void;
}) {
  return (
    <aside className={CONTENT_SIDEBAR_ASIDE}>
      <DocsSidebarContent activeSlug={activeSlug} mode={mode} onPreloadSlug={onPreloadSlug} />
    </aside>
  );
}

/* ==========================================================================
 * 3-Column Docs Shell (Sidebar + Main Article/Grid + Mobile Detail Drawer)
 * ========================================================================== */

export function DocsShell({
  activeSlug,
  mode = "components",
  onPreloadSlug,
  mobileTitle,
  children,
}: {
  activeSlug?: string;
  mode?: "components" | "patterns";
  onPreloadSlug?: (slug: string) => void;
  mobileTitle?: string;
  children: React.ReactNode;
}) {
  const { locale } = useGallery();
  const isDetail = Boolean(activeSlug);
  const groups = useDocsSidebarGroups(mode, locale);
  const activeCategoryId = React.useMemo(() => {
    if (!activeSlug) return null;
    const hit = groups.find((g) => g.items.some((entry) => entry.slug === activeSlug));
    return hit ? hit.id : null;
  }, [activeSlug, groups]);

  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [mobileQuery, setMobileQuery] = React.useState("");
  const [openCategories, setOpenCategories] = React.useState<Record<string, boolean>>(() =>
    activeCategoryId ? { [activeCategoryId]: true } : {}
  );
  const [mountedCategories, setMountedCategories] = React.useState<Record<string, boolean>>(() =>
    activeCategoryId ? { [activeCategoryId]: true } : {}
  );

  React.useEffect(() => {
    if (!activeCategoryId) return;
    setOpenCategories((prev) =>
      prev[activeCategoryId] ? prev : { ...prev, [activeCategoryId]: true }
    );
    setMountedCategories((prev) =>
      prev[activeCategoryId] ? prev : { ...prev, [activeCategoryId]: true }
    );
  }, [activeCategoryId]);

  React.useEffect(() => {
    if (!isDetail) return;
    const mq = window.matchMedia("(min-width: 64rem)");
    const onChange = () => {
      if (mq.matches) setMobileOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [isDetail]);

  const toggleCategory = React.useCallback((id: string) => {
    setMountedCategories((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
    setOpenCategories((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const handleMobileClose = React.useCallback(() => setMobileOpen(false), []);
  const handleMobileNavigate = React.useCallback(() => {
    setMobileOpen(false);
    setMobileQuery("");
  }, []);

  const directoryLabel = pickLocalized(locale, {
    en: "Directory",
    zh: "目录",
    "zh-tw": "目錄",
    ja: "目次",
    ko: "목록",
    fr: "Menu",
    de: "Menü",
    es: "Menú",
    pt: "Menu",
    ar: "الدليل",
  });

  const openDirectoryAriaLabel = pickLocalized(locale, {
    en: "Open directory",
    zh: "打开目录",
    "zh-tw": "開啟目錄",
    ja: "目次を開く",
    ko: "목록 열기",
    fr: "Ouvrir le menu",
    de: "Verzeichnis öffnen",
    es: "Abrir directorio",
    pt: "Abrir diretório",
    ar: "فتح الدليل",
  });

  const closeDirectoryAriaLabel = pickLocalized(locale, {
    en: "Close directory",
    zh: "关闭目录",
    "zh-tw": "關閉目錄",
    ja: "目次を閉じる",
    ko: "목록 닫기",
    fr: "Fermer le menu",
    de: "Verzeichnis schließen",
    es: "Cerrar directorio",
    pt: "Fechar diretório",
    ar: "إغلاق الدليل",
  });

  const drawerTitle =
    mode === "patterns"
      ? pickLocalized(locale, {
          en: "Patterns",
          zh: "范例",
          "zh-tw": "範例",
          ja: "パターン",
          ko: "패턴",
          fr: "Modèles",
          de: "Muster",
          es: "Patrones",
          pt: "Padrões",
          ar: "الأنماط",
        })
      : pickLocalized(locale, {
          en: "Components",
          zh: "组件",
          "zh-tw": "元件",
          ja: "コンポーネント",
          ko: "컴포넌트",
          fr: "Composants",
          de: "Komponenten",
          es: "Componentes",
          pt: "Componentes",
          ar: "المكوّنات",
        });

  const drawerNavAriaLabel = pickLocalized(locale, {
    en: "Documentation",
    zh: "文档目录",
    "zh-tw": "文件目錄",
    ja: "ドキュメント目次",
    ko: "문서 목차",
    fr: "Documentation",
    de: "Dokumentation",
    es: "Documentación",
    pt: "Documentação",
    ar: "دليل التوثيق",
  });

  const mobileChrome = isDetail ? (
    <>
      <ContentMobileDetailBar
        drawerId="docs-mobile-drawer"
        open={mobileOpen}
        onOpen={() => setMobileOpen(true)}
        buttonLabel={directoryLabel}
        buttonAriaLabel={openDirectoryAriaLabel}
        trailing={
          mobileTitle ? (
            <span className="block truncate text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
              {mobileTitle}
            </span>
          ) : undefined
        }
      />
      <ContentMobileDrawer
        drawerId="docs-mobile-drawer"
        ariaLabel={drawerNavAriaLabel}
        title={drawerTitle}
        closeLabel={closeDirectoryAriaLabel}
        open={mobileOpen}
        onClose={handleMobileClose}
        locale={locale}
      >
        <DocsSidebarTree
          activeSlug={activeSlug}
          mode={mode}
          groups={groups}
          showSearch
          filterQuery={mobileQuery}
          onFilterChange={setMobileQuery}
          openCategories={openCategories}
          mountedCategories={mountedCategories}
          onToggleCategory={toggleCategory}
          onNavigate={handleMobileNavigate}
          onPreloadSlug={onPreloadSlug}
          navAriaLabel={drawerNavAriaLabel}
        />
      </ContentMobileDrawer>
    </>
  ) : null;

  return (
    <ContentShell
      mobileChrome={mobileChrome}
      sidebar={
        <DocsSidebarContent activeSlug={activeSlug} mode={mode} onPreloadSlug={onPreloadSlug} />
      }
    >
      {children}
    </ContentShell>
  );
}

/* ==========================================================================
 * Right Sticky Table of Contents ("On this page") with Animated Active Rail
 * ========================================================================== */

export interface TocItem {
  id: string;
  label: string;
}

export function DocsToc({
  items,
  locale,
  after,
}: {
  items: readonly TocItem[];
  locale: Locale;
  after?: React.ReactNode;
}) {
  const [active, setActive] = React.useState<string | null>(items[0]?.id ?? null);
  const [mark, setMark] = React.useState<{ y: number; h: number } | null>(null);
  const listRef = React.useRef<HTMLUListElement | null>(null);

  React.useEffect(() => {
    const els = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;
    setActive((prev) => (prev && els.some((e) => e.id === prev) ? prev : els[0]!.id));
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-88px 0px -60% 0px" }
    );
    for (const el of els) io.observe(el);
    return () => io.disconnect();
  }, [items]);

  useIsomorphicLayoutEffect(() => {
    const anchor = listRef.current?.querySelector<HTMLElement>(`[data-toc="${active}"]`);
    setMark(anchor ? { y: anchor.offsetTop, h: anchor.offsetHeight } : null);
  }, [active, items]);

  if (items.length < 2) return null;

  return (
    <aside className="tone-no-scrollbar tone-no-print sticky top-[calc(4rem+var(--tone-safe-top))] -mx-1 hidden h-fit max-h-[calc(100dvh-4rem-var(--tone-safe-top))] w-[208px] shrink-0 overflow-y-auto overscroll-contain px-1 py-10 md:py-14 xl:block">
      <div className="pb-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
        {pickLocalized(locale, {
          en: "On this page",
          zh: "本页导航",
          "zh-tw": "本頁導覽",
          ja: "このページの内容",
          ko: "이 페이지 목차",
          fr: "Sur cette page",
          de: "Auf dieser Seite",
          es: "En esta página",
          pt: "Nesta página",
          ar: "في هذه الصفحة",
        })}
      </div>
      <ul
        ref={listRef}
        className="relative flex flex-col border-s border-[var(--tone-border)] text-[length:var(--tone-text-caption)]"
      >
        {mark && (
          <span
            aria-hidden="true"
            className="absolute -start-px top-0 w-[1.5px] rounded-[var(--tone-radius-pill)] bg-[var(--tone-accent)] transition-[translate,height] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] motion-reduce:transition-none"
            style={{ translate: `0 ${mark.y}px`, height: mark.h }}
          />
        )}
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              data-toc={item.id}
              aria-current={active === item.id ? "location" : undefined}
              className={`tone-focus block rounded-e-[var(--tone-radius-sm)] py-1 ps-3 transition-colors duration-[var(--tone-dur-micro)] ${
                active === item.id
                  ? "font-medium text-[var(--tone-ink)]"
                  : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
              }`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      {after}
    </aside>
  );
}

export function DocPreviewFrame({
  filename,
  code,
  locale,
  wide = false,
  children,
}: {
  filename: string;
  code: string;
  locale: Locale;
  wide?: boolean;
  children: React.ReactNode;
}) {
  const [tab, setTab] = React.useState<"preview" | "code">("preview");
  const [stageOverride, setStageOverride] = React.useState<"auto" | "light" | "dark">("auto");
  const [previewViewport, setPreviewViewport] = React.useState<"desktop" | "mobile">("desktop");
  const [previewRtl, setPreviewRtl] = React.useState(false);
  const [previewMotion, setPreviewMotion] = React.useState<"normal" | "reduced" | "instant">(
    "normal"
  );
  const [replayKey, setReplayKey] = React.useState(0);
  const frameRef = React.useRef<HTMLDivElement | null>(null);
  const [hostDark, setHostDark] = React.useState(false);
  const motionMode = useToneMotionMode();
  const fadeTransition = useToneMotionTransition({
    duration: TONE_DURATIONS.micro,
    ease: TONE_EASE_OUT,
  });

  const cyclePreviewMotion = () => {
    setPreviewMotion((prev) =>
      prev === "normal" ? "reduced" : prev === "reduced" ? "instant" : "normal"
    );
    setReplayKey((k) => k + 1);
  };

  const motionLabel =
    previewMotion === "normal"
      ? pickLocalized(locale, {
          en: "Motion: Normal",
          zh: "动效：标准",
          "zh-tw": "動效：標準",
          ja: "モーション: 標準",
          ko: "모션: 기본",
          fr: "Mouvement : Normal",
          de: "Bewegung: Normal",
          es: "Movimiento: Normal",
          pt: "Movimento: Normal",
          ar: "الحركة: عادية",
        })
      : previewMotion === "reduced"
        ? pickLocalized(locale, {
            en: "Motion: Reduced",
            zh: "动效：减弱",
            "zh-tw": "動效：減弱",
            ja: "モーション: 低減",
            ko: "모션: 축소",
            fr: "Mouvement : Réduit",
            de: "Bewegung: Reduziert",
            es: "Movimiento: Reducido",
            pt: "Movimento: Reduzido",
            ar: "الحركة: مخففة",
          })
        : pickLocalized(locale, {
            en: "Motion: Instant",
            zh: "动效：瞬时",
            "zh-tw": "動效：瞬時",
            ja: "モーション: 即時",
            ko: "모션: 즉시",
            fr: "Mouvement : Instantané",
            de: "Bewegung: Sofort",
            es: "Movimiento: Instantáneo",
            pt: "Movimento: Instantâneo",
            ar: "الحركة: فورية",
          });

  React.useEffect(() => {
    if (typeof document === "undefined") return;
    const sync = () => {
      const root = document.documentElement;
      setHostDark(
        root.classList.contains("dark") ||
          root.getAttribute("data-tone-mode") === "dark" ||
          root.getAttribute("data-theme") === "dark"
      );
    };
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-tone-mode", "data-theme"],
    });
    return () => obs.disconnect();
  }, []);

  const effectiveDark = stageOverride === "auto" ? hostDark : stageOverride === "dark";
  const isOverridden = stageOverride !== "auto" && effectiveDark !== hostDark;

  const toggleStagePolarity = () => {
    setStageOverride((prev) => {
      const currDark = prev === "auto" ? hostDark : prev === "dark";
      const nextDark = !currDark;
      return nextDark === hostDark ? "auto" : nextDark ? "dark" : "light";
    });
  };

  return (
    <div
      ref={frameRef}
      className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]"
    >
      <div className="flex h-12 items-center justify-between gap-1.5 border-b border-[var(--tone-border)] px-3 sm:gap-2">
        <ToneSegmentedControl<"preview" | "code">
          ariaLabel={filename}
          size="sm"
          value={tab}
          onChange={setTab}
          options={[
            {
              value: "preview",
              label: pickLocalized(locale, {
                en: "Preview",
                zh: "预览",
                "zh-tw": "預覽",
                ja: "プレビュー",
                ko: "미리보기",
                fr: "Aperçu",
                de: "Vorschau",
                es: "Vista previa",
                pt: "Prévia",
                ar: "معاينة",
              }),
            },
            {
              value: "code",
              label: pickLocalized(locale, {
                en: "Code",
                zh: "代码",
                "zh-tw": "程式碼",
                ja: "コード",
                ko: "코드",
                fr: "Code",
                de: "Code",
                es: "Código",
                pt: "Código",
                ar: "الشيفرة",
              }),
            },
          ]}
        />

        {tab === "preview" ? (
          <div className="tone-no-print flex shrink-0 items-center gap-0.5 sm:gap-1">
            <button
              type="button"
              onClick={() => setPreviewViewport((v) => (v === "desktop" ? "mobile" : "desktop"))}
              aria-pressed={previewViewport === "mobile"}
              aria-label={pickLocalized(locale, {
                en:
                  previewViewport === "mobile"
                    ? "Switch to desktop width"
                    : "Preview mobile width (390px)",
                zh: previewViewport === "mobile" ? "切回桌面宽度" : "预览移动端宽度 (390px)",
                "zh-tw": previewViewport === "mobile" ? "切回桌面寬度" : "預覽行動端寬度 (390px)",
                ja: previewViewport === "mobile" ? "デスクトップ幅" : "モバイル幅 (390px)",
                ko: previewViewport === "mobile" ? "데스크톱 너비" : "모바일 너비 (390px)",
                fr: previewViewport === "mobile" ? "Largeur bureau" : "Largeur mobile (390px)",
                de: previewViewport === "mobile" ? "Desktop-Breite" : "Mobilbreite (390px)",
                es: previewViewport === "mobile" ? "Ancho escritorio" : "Ancho móvil (390px)",
                pt: previewViewport === "mobile" ? "Largura desktop" : "Largura móvel (390px)",
                ar: previewViewport === "mobile" ? "عرض سطح المكتب" : "عرض الجوال (390px)",
              })}
              title={
                previewViewport === "mobile"
                  ? pickLocalized(locale, {
                      en: "Desktop width",
                      zh: "桌面宽度",
                      "zh-tw": "桌面寬度",
                      ja: "デスクトップ",
                      ko: "데스크톱",
                      fr: "Bureau",
                      de: "Desktop",
                      es: "Escritorio",
                      pt: "Desktop",
                      ar: "سطح المكتب",
                    })
                  : pickLocalized(locale, {
                      en: "Mobile 390px",
                      zh: "移动端 390px",
                      "zh-tw": "行動端 390px",
                      ja: "モバイル 390px",
                      ko: "모바일 390px",
                      fr: "Mobile 390px",
                      de: "Mobil 390px",
                      es: "Móvil 390px",
                      pt: "Móvil 390px",
                      ar: "الجوال 390px",
                    })
              }
              className={`tone-touch-target tone-focus tone-pressable tone-press-icon hidden size-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] sm:inline-flex ${
                previewViewport === "mobile"
                  ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                  : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              }`}
            >
              {previewViewport === "mobile" ? (
                <Monitor
                  aria-hidden="true"
                  className="size-3.5"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
              ) : (
                <Smartphone
                  aria-hidden="true"
                  className="size-3.5"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
              )}
            </button>
            <button
              type="button"
              onClick={() => setPreviewRtl((v) => !v)}
              aria-pressed={previewRtl}
              aria-label={previewRtl ? "LTR" : "RTL"}
              title={previewRtl ? "LTR" : "RTL"}
              className={`tone-touch-target tone-focus tone-pressable tone-press-icon hidden size-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] sm:inline-flex ${
                previewRtl
                  ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                  : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              }`}
            >
              <ArrowLeftRight
                aria-hidden="true"
                className="size-3.5"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
            </button>
            <button
              type="button"
              onClick={cyclePreviewMotion}
              aria-label={motionLabel}
              title={motionLabel}
              className={`tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-9 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] sm:size-7 ${
                previewMotion !== "normal"
                  ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                  : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              }`}
            >
              <Zap aria-hidden="true" className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
            </button>
            <SiteCopyButton text={code} locale={locale} className="size-9 sm:size-7" />
            <button
              type="button"
              onClick={toggleStagePolarity}
              aria-label={pickLocalized(locale, {
                en: effectiveDark ? "Preview on light stage" : "Preview on dark stage",
                zh: effectiveDark ? "切换浅色预览舞台" : "切换深色预览舞台",
                "zh-tw": effectiveDark ? "切換淺色預覽舞台" : "切換深色預覽舞台",
                ja: effectiveDark ? "ライトステージで表示" : "ダークステージで表示",
                ko: effectiveDark ? "라이트 스테이지 미리보기" : "다크 스테이지 미리보기",
                fr: effectiveDark ? "Aperçu sur fond clair" : "Aperçu sur fond sombre",
                de: effectiveDark ? "Helle Bühnenvorschau" : "Dunkle Bühnenvorschau",
                es: effectiveDark ? "Vista en fondo claro" : "Vista en fondo oscuro",
                pt: effectiveDark ? "Prévia em fundo claro" : "Prévia em fundo escuro",
                ar: effectiveDark ? "معاينة بخلفية فاتحة" : "معاينة بخلفية داكنة",
              })}
              title={pickLocalized(locale, {
                en: effectiveDark ? "Light stage" : "Dark stage",
                zh: effectiveDark ? "浅色舞台" : "深色舞台",
                "zh-tw": effectiveDark ? "淺色舞台" : "深色舞台",
                ja: effectiveDark ? "ライト" : "ダーク",
                ko: effectiveDark ? "라이트" : "다크",
                fr: effectiveDark ? "Clair" : "Sombre",
                de: effectiveDark ? "Hell" : "Dunkel",
                es: effectiveDark ? "Claro" : "Oscuro",
                pt: effectiveDark ? "Claro" : "Escuro",
                ar: effectiveDark ? "فاتح" : "داكن",
              })}
              className={`tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-9 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] sm:size-7 ${
                isOverridden
                  ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                  : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              }`}
            >
              {effectiveDark ? (
                <Sun
                  aria-hidden="true"
                  className="size-3.5"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
              ) : (
                <Moon
                  aria-hidden="true"
                  className="size-3.5"
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                />
              )}
            </button>
            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              aria-label={pickLocalized(locale, {
                en: "Reset preview state",
                zh: "重置预览与重播动效",
                "zh-tw": "重設預覽與重播動效",
                ja: "プレビューをリセット",
                ko: "미리보기 초기화",
                fr: "Réinitialiser l'aperçu",
                de: "Vorschau zurücksetzen",
                es: "Reiniciar vista previa",
                pt: "Redefinir prévia",
                ar: "إعادة تعيين المعاينة",
              })}
              title={pickLocalized(locale, {
                en: "Reset & replay",
                zh: "重置并重播",
                "zh-tw": "重設並重播",
                ja: "リセット",
                ko: "초기화",
                fr: "Réinitialiser",
                de: "Zurücksetzen",
                es: "Reiniciar",
                pt: "Redefinir",
                ar: "إعادة تعيين",
              })}
              className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-9 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] sm:size-7"
            >
              <RotateCcw
                aria-hidden="true"
                className="size-3.5"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
            </button>
          </div>
        ) : null}
      </div>

      <motion.div
        animate={{ opacity: tab === "preview" ? 1 : 0 }}
        transition={fadeTransition}
        className={tab === "preview" ? "" : "hidden"}
      >
        <div
          key={replayKey}
          dir={previewRtl ? "rtl" : undefined}
          data-tone-mode={isOverridden ? (effectiveDark ? "dark" : "light") : undefined}
          data-tone-motion={previewMotion === "normal" ? undefined : previewMotion}
          className={isOverridden ? (effectiveDark ? "dark" : "light") : undefined}
        >
          <Stage
            className={`min-h-[340px] has-[[role='tablist']]:items-start! has-[button[aria-expanded]:not([aria-haspopup])]:items-start! has-[details]:items-start! has-[>[data-bleed]]:px-0! ${
              wide ? "p-3.5 sm:p-5 lg:p-6" : "p-3.5 sm:p-6 lg:p-8"
            }`}
          >
            {previewViewport === "mobile" ? (
              <div className="mx-auto w-full max-w-[390px] rounded-[var(--tone-radius-xl)] border border-dashed border-[var(--tone-border)] p-4">
                {children}
              </div>
            ) : (
              children
            )}
          </Stage>
        </div>
      </motion.div>

      {tab === "code" ? (
        <motion.div
          key="code-pane"
          initial={motionMode === "instant" ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={fadeTransition}
        >
          <SiteCodeBlock code={code} locale={locale} bare />
        </motion.div>
      ) : null}
    </div>
  );
}
