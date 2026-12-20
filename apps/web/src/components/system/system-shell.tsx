import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { Link, useRouter } from "@tanstack/react-router";
import {
  Accessibility,
  AppWindow,
  BarChart3,
  Bell,
  Blocks,
  BookOpen,
  ChevronRight,
  Compass,
  Cpu,
  Globe,
  Hand,
  Keyboard,
  Languages,
  Layers,
  Layers2,
  LayoutGrid,
  LayoutList,
  MousePointerClick,
  Palette,
  PenLine,
  Printer,
  Scale,
  Search,
  Settings,
  Shapes,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Squircle,
  Stamp,
  TextCursorInput,
  ToggleRight,
  Type,
  Users,
  Volume2,
  Wind,
  type LucideIcon,
} from "lucide-react";
import * as React from "react";
import {
  CONTENT_SIDEBAR_NAV,
  CONTENT_SIDEBAR_ROW,
  ContentMobileDetailBar,
  ContentMobileDrawer,
  ContentShell,
} from "@/components/site/content-shell";
import { DocsToc, type TocItem } from "@/components/site/docs-shell";
import {
  formatTopicIndex,
  getAdjacentTopics,
  getTopicsByGroup,
  SYSTEM_GROUPS,
  type SystemGroupId,
  type SystemIconName,
  type SystemTopic,
} from "@/components/system/system-topics";
import { useLocaleCopy } from "@/lib/i18n/content-engine";
import { getLocalizedSystemRoute, getLocalizedSystemTopicRoute } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const SYSTEM_ICON_MAP: Record<SystemIconName, LucideIcon> = {
  Compass,
  Scale,
  Stamp,
  Palette,
  Type,
  LayoutGrid,
  Squircle,
  Layers,
  Shapes,
  ToggleRight,
  Keyboard,
  Hand,
  Wind,
  Volume2,
  PenLine,
  TextCursorInput,
  BarChart3,
  Bell,
  AppWindow,
  Search,
  Settings,
  BookOpen,
  Users,
  Accessibility,
  Languages,
  ShieldCheck,
  Printer,
  SlidersHorizontal,
  Blocks,
  Smartphone,
  Cpu,
  MousePointerClick,
  LayoutList,
  Globe,
  Layers2,
};

export function SystemTopicIcon({
  name,
  className = "size-4",
}: {
  name: SystemIconName;
  className?: string;
}): React.ReactElement {
  const Icon = SYSTEM_ICON_MAP[name] ?? Compass;
  return <Icon aria-hidden="true" className={className} strokeWidth={1.5} absoluteStrokeWidth />;
}

function isEditableOrInteractiveTarget(el: EventTarget | null): boolean {
  if (!(el instanceof HTMLElement)) return false;
  const tag = el.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "OPTION") {
    return true;
  }
  if (el.isContentEditable) return true;
  if (el.closest('[contenteditable=""], [contenteditable="true"]')) return true;
  if (
    el.closest(
      '[role="slider"], [role="textbox"], [role="combobox"], [role="spinbutton"], [role="tablist"], [role="menu"], [role="listbox"], [role="radiogroup"], [data-tone-arrow-capture]'
    )
  ) {
    return true;
  }
  return false;
}

function hasOpenModalDialog(): boolean {
  if (typeof document === "undefined") return false;
  return Boolean(document.querySelector('[role="dialog"], [aria-modal="true"], dialog[open]'));
}

export function matchesTopicQuery(
  topic: SystemTopic,
  query: string,
  localizedTitle?: string
): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (topic.slug.toLowerCase().includes(q)) return true;
  if (topic.titleZh.toLowerCase().includes(q)) return true;
  if (topic.titleEn.toLowerCase().includes(q)) return true;
  if (localizedTitle && localizedTitle.toLowerCase().includes(q)) return true;
  if (formatTopicIndex(topic.order).includes(q)) return true;
  return topic.keywords.some((kw) => kw.toLowerCase().includes(q));
}

function buildInitialGroupState(activeGroup?: SystemGroupId): Record<SystemGroupId, boolean> {
  return {
    brand: !activeGroup || activeGroup === "brand",
    foundations: !activeGroup || activeGroup === "foundations",
    interaction: !activeGroup || activeGroup === "interaction",
    guidelines: !activeGroup || activeGroup === "guidelines",
    resilience: !activeGroup || activeGroup === "resilience",
    architecture: !activeGroup || activeGroup === "architecture",
  };
}

function SidebarTree({
  activeTopic,
  showSearch = true,
  filterQuery,
  onFilterChange,
  openGroups,
  onToggleGroup,
  onNavigate,
  onPreloadTopic,
}: {
  activeTopic?: SystemTopic;
  showSearch?: boolean;
  filterQuery: string;
  onFilterChange: (next: string) => void;
  openGroups: Record<SystemGroupId, boolean>;
  onToggleGroup: (id: SystemGroupId) => void;
  onNavigate?: () => void;
  onPreloadTopic?: (topic: SystemTopic) => void;
}) {
  const { locale } = useGallery();
  const t = useLocaleCopy("system-meta", locale);
  const trimmed = showSearch ? filterQuery.trim() : "";
  const isFiltering = trimmed.length > 0;

  const groupedMatches = React.useMemo(() => {
    const q = trimmed.toLowerCase();
    return SYSTEM_GROUPS.map((group) => {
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
    }).filter((entry) => !isFiltering || entry.items.length > 0);
  }, [isFiltering, t, trimmed]);

  const totalMatches = React.useMemo(
    () => groupedMatches.reduce((sum, entry) => sum + entry.items.length, 0),
    [groupedMatches]
  );

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      {/* Live Filter Input (hidden on Overview where ContentIndexHeader owns search) */}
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
          data-system-search-input=""
          leadingIcon={<Search className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />}
          placeholder={t("搜索规范…", "Search topics…")}
          aria-label={t("搜索设计系统", "Search design system")}
        />
      ) : null}

      {/* Scrollable Tree */}
      <nav
        aria-label={t("设计系统目录", "Design system navigation")}
        className={CONTENT_SIDEBAR_NAV}
      >
        {/* Overview Link */}
        {!isFiltering ? (
          <Link
            to={getLocalizedSystemRoute(locale)}
            activeOptions={{ exact: true }}
            onClick={onNavigate}
            className={CONTENT_SIDEBAR_ROW(!activeTopic)}
          >
            <LayoutGrid
              aria-hidden="true"
              className={[
                "size-3.5 shrink-0",
                !activeTopic ? "text-[var(--tone-accent)]" : "text-[var(--tone-ink-muted)]",
              ].join(" ")}
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
            <span className="truncate">{t("总览", "Overview")}</span>
          </Link>
        ) : (
          <div className="flex items-center justify-between px-2.5 text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            <span>{t("匹配结果", "Matches")}</span>
            <span className="tone-tabular">{totalMatches}</span>
          </div>
        )}

        {/* 5 Collapsible Groups */}
        {groupedMatches.length > 0 ? (
          <div className="flex flex-col gap-1.5">
            {groupedMatches.map(({ group, items }) => {
              const expanded = isFiltering || openGroups[group.id];
              const hasActive = activeTopic?.group === group.id;
              return (
                <div key={group.id} className="flex flex-col">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`system-nav-group-${group.id}`}
                    onClick={() => onToggleGroup(group.id)}
                    className={[
                      "tone-focus flex min-h-[44px] w-full cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-2 text-start text-[length:calc(13px*var(--tone-font-scale,1))] font-medium transition-colors duration-[var(--tone-dur-micro)] lg:h-8 lg:min-h-0",
                      hasActive
                        ? "text-[var(--tone-ink)]"
                        : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    <ChevronRight
                      aria-hidden="true"
                      className={[
                        "tone-rtl-flip size-3.5 shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)]",
                        expanded ? "rotate-90" : "",
                      ].join(" ")}
                      strokeWidth={1.5}
                      absoluteStrokeWidth
                    />
                    <span className="min-w-0 flex-1 truncate">
                      {t(group.titleZh, group.titleEn)}
                    </span>
                  </button>

                  <ToneCollapse open={expanded} innerClassName="pt-0.5">
                    <div
                      id={`system-nav-group-${group.id}`}
                      className="ms-3.5 flex flex-col gap-0.5 border-s border-[var(--tone-border)] ps-2"
                    >
                      {items.map((topic) => {
                        const active = activeTopic?.slug === topic.slug;
                        return (
                          <Link
                            key={topic.slug}
                            to={getLocalizedSystemTopicRoute(locale)}
                            params={{ topic: topic.slug }}
                            activeOptions={{ exact: true }}
                            onClick={onNavigate}
                            onPointerEnter={() => onPreloadTopic?.(topic)}
                            onFocus={() => onPreloadTopic?.(topic)}
                            aria-current={active ? "page" : undefined}
                            className={CONTENT_SIDEBAR_ROW(active)}
                          >
                            <SystemTopicIcon
                              name={topic.iconName}
                              className={[
                                "size-3.5 shrink-0",
                                active
                                  ? "text-[var(--tone-accent)]"
                                  : "text-[var(--tone-ink-muted)]",
                              ].join(" ")}
                            />
                            <span className="min-w-0 flex-1 truncate">
                              {t(topic.titleZh, topic.titleEn)}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </ToneCollapse>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] px-3 py-5 text-center">
            <p className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {t("没有找到相关内容", "Nothing matched")}
            </p>
            <ToneButton
              variant="link"
              size="sm"
              onClick={() => onFilterChange("")}
              className="tone-touch-target mt-2 h-auto p-0"
            >
              {t("清除搜索", "Clear search")}
            </ToneButton>
          </div>
        )}
      </nav>
    </div>
  );
}

export function SystemShell({
  activeTopic,
  onPreloadTopic,
  children,
}: {
  activeTopic?: SystemTopic;
  onPreloadTopic?: (topic: SystemTopic) => void;
  children: React.ReactNode;
}): React.ReactElement {
  const { locale, localeMeta } = useGallery();
  const t = useLocaleCopy("system-meta", locale);
  const isRtl = localeMeta.dir === "rtl";
  const router = useRouter();

  const [filterQuery, setFilterQuery] = React.useState("");
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [openGroups, setOpenGroups] = React.useState<Record<SystemGroupId, boolean>>(() =>
    buildInitialGroupState(activeTopic?.group)
  );
  const [tocItems, setTocItems] = React.useState<TocItem[]>([]);
  const mobileBarRef = React.useRef<HTMLDivElement | null>(null);
  const contentRef = React.useRef<HTMLDivElement | null>(null);
  const closeMobileDrawer = React.useCallback(() => setMobileOpen(false), []);
  const handleMobileNavigate = React.useCallback(() => {
    setMobileOpen(false);
    setFilterQuery("");
  }, []);

  // Auto-expand the active topic's group when switching topics.
  React.useEffect(() => {
    if (!activeTopic) return;
    setOpenGroups((prev) =>
      prev[activeTopic.group] ? prev : { ...prev, [activeTopic.group]: true }
    );
  }, [activeTopic]);

  // Close mobile drawer when viewport widens to desktop or when leaving detail routes.
  React.useEffect(() => {
    if (!activeTopic) {
      setMobileOpen(false);
      return;
    }
    const mq = window.matchMedia("(min-width: 64rem)");
    const onChange = () => {
      if (mq.matches) setMobileOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [activeTopic]);

  // Collect section anchors for desktop DocsToc whenever the active topic or locale changes.
  React.useEffect(() => {
    if (!activeTopic) {
      setTocItems([]);
      return;
    }
    const root = contentRef.current;
    if (!root) return;

    const collect = () => {
      const nodes = root.querySelectorAll<HTMLElement>("[data-system-toc][id]");
      const next: TocItem[] = [];
      const seen = new Set<string>();
      for (const el of nodes) {
        const id = el.id.trim();
        const label = el.dataset.systemToc?.trim() ?? "";
        if (!id || !label || seen.has(id)) continue;
        seen.add(id);
        next.push({ id, label });
      }
      setTocItems((prev) => {
        if (
          prev.length === next.length &&
          prev.every((item, idx) => item.id === next[idx]?.id && item.label === next[idx]?.label)
        ) {
          return prev;
        }
        return next;
      });
    };

    collect();
    if (typeof MutationObserver === "undefined") return;
    const observer = new MutationObserver(collect);
    observer.observe(root, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["id", "data-system-toc"],
    });
    return () => observer.disconnect();
  }, [activeTopic, locale]);

  // Keep active mobile tab pill visible in horizontal scroll bar (honors reduced/instant motion).
  React.useEffect(() => {
    if (!activeTopic) return;
    const reduced =
      typeof window !== "undefined" &&
      (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ||
        document.documentElement.getAttribute("data-tone-motion") === "instant");
    const activeBtn = mobileBarRef.current?.querySelector<HTMLElement>(
      '[aria-checked="true"], [data-state="active"]'
    );
    activeBtn?.scrollIntoView({
      block: "nearest",
      inline: "center",
      behavior: reduced ? "auto" : "smooth",
    });
  }, [activeTopic]);

  const { prev, next } = React.useMemo(
    () => (activeTopic ? getAdjacentTopics(activeTopic.slug) : { prev: null, next: null }),
    [activeTopic]
  );

  // Global ArrowLeft / ArrowRight navigation between sequential topics (RTL-aware).
  React.useEffect(() => {
    if (!activeTopic) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      if (e.defaultPrevented || e.isComposing || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) {
        return;
      }
      if (mobileOpen || hasOpenModalDialog()) return;
      if (
        isEditableOrInteractiveTarget(e.target) ||
        isEditableOrInteractiveTarget(document.activeElement)
      ) {
        return;
      }

      const target = e.key === "ArrowLeft" ? (isRtl ? next : prev) : isRtl ? prev : next;
      if (!target) return;

      e.preventDefault();
      void router.navigate({
        to: getLocalizedSystemTopicRoute(locale),
        params: { topic: target.slug },
      });
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeTopic, isRtl, locale, mobileOpen, next, prev, router]);

  const toggleGroup = React.useCallback((id: SystemGroupId) => {
    setOpenGroups((prevMap) => ({ ...prevMap, [id]: !prevMap[id] }));
  }, []);

  const activeGroupSiblings = React.useMemo(
    () => (activeTopic ? getTopicsByGroup(activeTopic.group) : []),
    [activeTopic]
  );

  const mobileChrome = activeTopic ? (
    <>
      <ContentMobileDetailBar
        drawerId="system-mobile-drawer"
        open={mobileOpen}
        onOpen={() => setMobileOpen(true)}
        buttonLabel={t("目录", "Specs")}
        buttonAriaLabel={t("打开系统目录", "Open system directory")}
        trailing={
          <div
            ref={mobileBarRef}
            className="tone-no-scrollbar tone-scroll-fade-r flex h-11 min-w-0 items-center overflow-x-auto px-3 pe-8"
          >
            <ToneSegmentedControl<string>
              ariaLabel={t("同组规范切换", "Switch sibling specifications")}
              size="sm"
              locale={locale}
              value={activeTopic.slug}
              onChange={(slug) => {
                void router.navigate({
                  to: getLocalizedSystemTopicRoute(locale),
                  params: { topic: slug },
                });
              }}
              className="shrink-0 flex-nowrap"
              options={activeGroupSiblings.map((sibling) => ({
                value: sibling.slug,
                label: t(sibling.titleZh, sibling.titleEn),
              }))}
            />
          </div>
        }
      />

      <ContentMobileDrawer
        drawerId="system-mobile-drawer"
        ariaLabel={t("设计系统目录", "Design system directory")}
        title={t("设计系统", "Design System")}
        closeLabel={t("关闭目录", "Close directory")}
        open={mobileOpen}
        onClose={closeMobileDrawer}
        dir={localeMeta.dir}
        locale={locale}
      >
        <SidebarTree
          activeTopic={activeTopic}
          showSearch
          filterQuery={filterQuery}
          onFilterChange={setFilterQuery}
          openGroups={openGroups}
          onToggleGroup={toggleGroup}
          onNavigate={handleMobileNavigate}
          onPreloadTopic={onPreloadTopic}
        />
      </ContentMobileDrawer>
    </>
  ) : null;

  return (
    <ContentShell
      mobileChrome={mobileChrome}
      contentRef={contentRef}
      toc={activeTopic ? <DocsToc items={tocItems} locale={locale} /> : undefined}
      sidebar={
        <SidebarTree
          activeTopic={activeTopic}
          showSearch={Boolean(activeTopic)}
          filterQuery={filterQuery}
          onFilterChange={setFilterQuery}
          openGroups={openGroups}
          onToggleGroup={toggleGroup}
          onPreloadTopic={onPreloadTopic}
        />
      }
    >
      {children}
    </ContentShell>
  );
}
