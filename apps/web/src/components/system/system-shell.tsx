import { Link, useRouter } from "@tanstack/react-router";
import {
  Accessibility,
  AlignJustify,
  AppWindow,
  ArrowLeft,
  ArrowLeftRight,
  ArrowRight,
  BarChart3,
  Bell,
  Blocks,
  BookOpen,
  Box,
  ChevronRight,
  Compass,
  Frame,
  Globe,
  Hand,
  Keyboard,
  Languages,
  LayoutGrid,
  Layers,
  Layers2,
  Loader2,
  Moon,
  MousePointerClick,
  Palette,
  PanelLeft,
  PenLine,
  Printer,
  Scale,
  Search,
  Settings,
  Shapes,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Squircle,
  Stamp,
  TextCursorInput,
  ToggleRight,
  Type,
  Undo2,
  Users,
  Volume2,
  Wand2,
  Wind,
  X,
  type LucideIcon,
} from "lucide-react";
import * as React from "react";
import { DocsToc, type TocItem } from "@/components/site/docs-shell";
import { column } from "@/components/site/frame";
import {
  formatTopicIndex,
  getAdjacentTopics,
  getTopicsByGroup,
  SYSTEM_GROUPS,
  SYSTEM_TOPICS,
  type SystemGroupId,
  type SystemIconName,
  type SystemTopic,
} from "@/components/system/system-topics";
import { getLocalizedSystemRoute, getLocalizedSystemTopicRoute } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const SYSTEM_ICON_MAP: Record<SystemIconName, LucideIcon> = {
  Compass,
  Stamp,
  Frame,
  Scale,
  SlidersHorizontal,
  Palette,
  Moon,
  Type,
  LayoutGrid,
  AlignJustify,
  Squircle,
  Layers,
  Box,
  Layers2,
  Shapes,
  PenLine,
  ToggleRight,
  MousePointerClick,
  Keyboard,
  Hand,
  Wind,
  ArrowLeftRight,
  Volume2,
  BarChart3,
  TextCursorInput,
  Bell,
  Loader2,
  AppWindow,
  Search,
  Settings,
  Undo2,
  Sparkles,
  Users,
  Wand2,
  Accessibility,
  Languages,
  Printer,
  ShieldCheck,
  Smartphone,
  BookOpen,
  Blocks,
  Globe,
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

function matchesTopicQuery(topic: SystemTopic, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  if (topic.slug.toLowerCase().includes(q)) return true;
  if (topic.titleZh.toLowerCase().includes(q)) return true;
  if (topic.titleEn.toLowerCase().includes(q)) return true;
  if (topic.summaryZh.toLowerCase().includes(q)) return true;
  if (topic.summaryEn.toLowerCase().includes(q)) return true;
  if (formatTopicIndex(topic.order).includes(q)) return true;
  return topic.keywords.some((kw) => kw.toLowerCase().includes(q));
}

function buildInitialGroupState(activeGroup?: SystemGroupId): Record<SystemGroupId, boolean> {
  if (activeGroup) {
    return {
      brand: activeGroup === "brand",
      foundations: activeGroup === "foundations",
      inputs: activeGroup === "inputs",
      patterns: activeGroup === "patterns",
      resilience: activeGroup === "resilience",
    };
  }
  return {
    brand: true,
    foundations: true,
    inputs: false,
    patterns: false,
    resilience: false,
  };
}

function SidebarTree({
  activeTopic,
  filterQuery,
  onFilterChange,
  openGroups,
  onToggleGroup,
  onNavigate,
}: {
  activeTopic?: SystemTopic;
  filterQuery: string;
  onFilterChange: (next: string) => void;
  openGroups: Record<SystemGroupId, boolean>;
  onToggleGroup: (id: SystemGroupId) => void;
  onNavigate?: () => void;
}) {
  const { locale } = useGallery();
  const isZh = locale === "zh";
  const trimmed = filterQuery.trim();
  const isFiltering = trimmed.length > 0;

  const groupedMatches = React.useMemo(() => {
    const q = trimmed.toLowerCase();
    return SYSTEM_GROUPS.map((group) => {
      const groupTitleMatched =
        q.length > 0 &&
        (group.titleZh.toLowerCase().includes(q) ||
          group.titleEn.toLowerCase().includes(q) ||
          group.id.toLowerCase().includes(q));
      const groupTopics = getTopicsByGroup(group.id);
      const items = groupTitleMatched
        ? groupTopics
        : groupTopics.filter((topic) => matchesTopicQuery(topic, q));
      return { group, items };
    }).filter((entry) => !isFiltering || entry.items.length > 0);
  }, [isFiltering, trimmed]);

  const totalMatches = React.useMemo(
    () => groupedMatches.reduce((sum, entry) => sum + entry.items.length, 0),
    [groupedMatches]
  );

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4">
      {/* Live Filter Input */}
      <div className="relative">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-[var(--site-faint)]"
          strokeWidth={1.5}
          absoluteStrokeWidth
        />
        <input
          type="search"
          value={filterQuery}
          onChange={(e) => onFilterChange(e.target.value)}
          placeholder={isZh ? "搜索…" : "Search…"}
          aria-label={isZh ? "搜索设计系统" : "Search design system"}
          className="tone-focus h-8 w-full rounded-[var(--tone-radius-md)] border border-transparent bg-[var(--site-muted)]/60 pr-7 pl-8 text-[16px] text-[var(--site-fg)] transition-colors placeholder:text-[var(--site-faint)] focus:border-[var(--tone-border)] focus:bg-[var(--tone-bg-surface)] sm:text-[13px]"
        />
        {isFiltering ? (
          <button
            type="button"
            onClick={() => onFilterChange("")}
            aria-label={isZh ? "清除过滤" : "Clear filter"}
            className="absolute top-1/2 right-1.5 inline-flex size-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded text-[var(--site-faint)] hover:bg-[var(--site-muted)] hover:text-[var(--site-fg)]"
          >
            <X className="size-3" strokeWidth={1.75} />
          </button>
        ) : null}
      </div>

      {/* Scrollable Tree */}
      <nav
        aria-label={isZh ? "设计系统目录" : "Design system navigation"}
        className="flex min-h-0 flex-1 [scrollbar-width:thin] flex-col gap-3 overflow-y-auto overscroll-contain pr-0.5 text-[length:var(--text-ui)]"
      >
        {/* Overview Link */}
        {!isFiltering ? (
          <Link
            to={getLocalizedSystemRoute(locale)}
            onClick={onNavigate}
            className={[
              "tone-focus flex h-8 items-center gap-2 rounded-[var(--tone-radius-md)] px-2.5 text-[13.5px] transition-colors",
              !activeTopic
                ? "bg-[var(--site-muted)] font-medium text-[var(--site-fg)]"
                : "text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)]/60 hover:text-[var(--site-fg)]",
            ].join(" ")}
          >
            <LayoutGrid
              aria-hidden="true"
              className={[
                "size-3.5 shrink-0",
                !activeTopic ? "text-[var(--tone-accent)]" : "text-[var(--site-faint)]",
              ].join(" ")}
              strokeWidth={1.5}
              absoluteStrokeWidth
            />
            <span className="truncate">{isZh ? "总览" : "Overview"}</span>
          </Link>
        ) : (
          <div className="flex items-center justify-between px-2.5 font-mono text-[11px] text-[var(--site-faint)]">
            <span>{isZh ? "匹配结果" : "Matches"}</span>
            <span className="tone-tabular">
              {totalMatches} / {SYSTEM_TOPICS.length}
            </span>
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
                    onClick={() => onToggleGroup(group.id)}
                    className={[
                      "tone-focus flex h-8 w-full cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-2 text-left text-[13px] transition-colors",
                      hasActive
                        ? "font-medium text-[var(--site-fg)]"
                        : "text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)]/60 hover:text-[var(--site-fg)]",
                    ].join(" ")}
                  >
                    <ChevronRight
                      aria-hidden="true"
                      className={[
                        "size-3.5 shrink-0 text-[var(--site-faint)] transition-transform duration-150",
                        expanded ? "rotate-90" : "",
                      ].join(" ")}
                      strokeWidth={1.5}
                      absoluteStrokeWidth
                    />
                    <span className="min-w-0 flex-1 truncate">
                      {isZh ? group.titleZh : group.titleEn}
                    </span>
                  </button>

                  {expanded ? (
                    <div className="mt-0.5 ml-3.5 flex flex-col gap-0.5 border-l border-[var(--site-border)] pl-2">
                      {items.map((topic) => {
                        const active = activeTopic?.slug === topic.slug;
                        return (
                          <Link
                            key={topic.slug}
                            to={getLocalizedSystemTopicRoute(locale)}
                            params={{ topic: topic.slug }}
                            onClick={onNavigate}
                            aria-current={active ? "page" : undefined}
                            className={[
                              "tone-focus flex h-8 items-center gap-2 rounded-[var(--tone-radius-md)] px-2 text-[13px] transition-colors",
                              active
                                ? "bg-[var(--site-muted)] font-medium text-[var(--site-fg)]"
                                : "text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)]/60 hover:text-[var(--site-fg)]",
                            ].join(" ")}
                          >
                            <SystemTopicIcon
                              name={topic.iconName}
                              className={[
                                "size-3.5 shrink-0",
                                active ? "text-[var(--tone-accent)]" : "text-[var(--site-faint)]",
                              ].join(" ")}
                            />
                            <span className="min-w-0 flex-1 truncate">
                              {isZh ? topic.titleZh : topic.titleEn}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] px-3 py-5 text-center">
            <p className="text-[13px] text-[var(--site-muted-fg)]">
              {isZh ? "没有找到相关内容" : "Nothing matched"}
            </p>
            <button
              type="button"
              onClick={() => onFilterChange("")}
              className="mt-2 cursor-pointer text-[12px] font-medium text-[var(--tone-accent)] hover:underline"
            >
              {isZh ? "清除搜索" : "Clear search"}
            </button>
          </div>
        )}
      </nav>
    </div>
  );
}

export function SystemShell({
  activeTopic,
  children,
}: {
  activeTopic?: SystemTopic;
  children: React.ReactNode;
}): React.ReactElement {
  const { locale } = useGallery();
  const isZh = locale === "zh";
  const router = useRouter();

  const [filterQuery, setFilterQuery] = React.useState("");
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [openGroups, setOpenGroups] = React.useState<Record<SystemGroupId, boolean>>(() =>
    buildInitialGroupState(activeTopic?.group)
  );
  const [tocItems, setTocItems] = React.useState<TocItem[]>([]);
  const activeMobilePillRef = React.useRef<HTMLAnchorElement | null>(null);
  const mobileTriggerRef = React.useRef<HTMLButtonElement | null>(null);
  const mobileDrawerRef = React.useRef<HTMLDivElement | null>(null);
  const mobileCloseRef = React.useRef<HTMLButtonElement | null>(null);
  const previouslyFocusedRef = React.useRef<HTMLElement | null>(null);
  const wasMobileOpenRef = React.useRef(false);
  const contentRef = React.useRef<HTMLDivElement | null>(null);

  // Auto-expand the active topic's group when switching topics.
  React.useEffect(() => {
    if (!activeTopic) return;
    setOpenGroups((prev) =>
      prev[activeTopic.group] ? prev : { ...prev, [activeTopic.group]: true }
    );
  }, [activeTopic]);

  // Close mobile drawer when viewport widens to desktop.
  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem)");
    const onChange = () => {
      if (mq.matches) setMobileOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Lock body scroll, trap focus, handle Esc, and restore focus on mobile drawer close.
  React.useEffect(() => {
    if (!mobileOpen) {
      if (wasMobileOpenRef.current) {
        wasMobileOpenRef.current = false;
        const target =
          previouslyFocusedRef.current && previouslyFocusedRef.current.isConnected
            ? previouslyFocusedRef.current
            : mobileTriggerRef.current;
        previouslyFocusedRef.current = null;
        target?.focus();
      }
      return;
    }

    wasMobileOpenRef.current = true;
    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const rafId = window.requestAnimationFrame(() => {
      mobileCloseRef.current?.focus();
    });

    const getFocusableElements = (): HTMLElement[] => {
      const drawer = mobileDrawerRef.current;
      if (!drawer) return [];
      const selector =
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
      return Array.from(drawer.querySelectorAll<HTMLElement>(selector)).filter(
        (el) => el.getClientRects().length > 0
      );
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileOpen(false);
        return;
      }
      if (e.key === "Tab") {
        const focusables = getFocusableElements();
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusables[0]!;
        const last = focusables[focusables.length - 1]!;
        const current = document.activeElement;
        if (e.shiftKey) {
          if (current === first || !mobileDrawerRef.current?.contains(current)) {
            e.preventDefault();
            last.focus();
          }
        } else if (current === last || !mobileDrawerRef.current?.contains(current)) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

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

  // Keep active mobile tab pill visible in horizontal scroll bar.
  React.useEffect(() => {
    if (!activeTopic) return;
    activeMobilePillRef.current?.scrollIntoView({
      block: "nearest",
      inline: "center",
      behavior: "smooth",
    });
  }, [activeTopic]);

  const { prev, next } = React.useMemo(
    () => (activeTopic ? getAdjacentTopics(activeTopic.slug) : { prev: null, next: null }),
    [activeTopic]
  );

  // Global ArrowLeft / ArrowRight navigation between sequential topics.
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

      const target = e.key === "ArrowLeft" ? prev : next;
      if (!target) return;

      e.preventDefault();
      void router.navigate({
        to: getLocalizedSystemTopicRoute(locale),
        params: { topic: target.slug },
      });
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeTopic, locale, mobileOpen, next, prev, router]);

  const toggleGroup = React.useCallback((id: SystemGroupId) => {
    setOpenGroups((prevMap) => ({ ...prevMap, [id]: !prevMap[id] }));
  }, []);

  const activeGroupSiblings = React.useMemo(
    () => (activeTopic ? getTopicsByGroup(activeTopic.group) : []),
    [activeTopic]
  );

  return (
    <div className="flex min-h-[calc(100dvh-4rem)] flex-col">
      {/* Mobile Sub-Navigation: Drawer Trigger + Horizontal Group / Sibling Tab Bar */}
      <div className="sticky top-16 z-30 border-b border-[var(--site-rail)] bg-[var(--site-bg)]/92 backdrop-blur-md lg:hidden">
        <div className={`${column} flex h-12 items-center gap-2 px-3 sm:px-4`}>
          <button
            ref={mobileTriggerRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="system-mobile-drawer"
            aria-label={isZh ? "打开系统目录" : "Open system directory"}
            className="tone-focus tone-touch-target inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--tone-bg-surface)] px-2.5 text-[12.5px] font-medium text-[var(--site-fg)]"
          >
            <PanelLeft className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
            <span>{isZh ? "目录" : "Specs"}</span>
          </button>

          <span aria-hidden="true" className="h-4 w-px shrink-0 bg-[var(--site-border)]" />

          <div className="no-scrollbar flex h-11 min-w-0 flex-1 items-center gap-1.5 overflow-x-auto">
            {activeTopic ? (
              activeGroupSiblings.map((sibling) => {
                const isCurrent = sibling.slug === activeTopic.slug;
                return (
                  <Link
                    key={sibling.slug}
                    ref={isCurrent ? activeMobilePillRef : undefined}
                    to={getLocalizedSystemTopicRoute(locale)}
                    params={{ topic: sibling.slug }}
                    aria-current={isCurrent ? "page" : undefined}
                    className={[
                      "tone-touch-target inline-flex h-7 shrink-0 items-center gap-1.5 rounded-[var(--tone-radius-md)] border px-2.5 text-[12.5px] whitespace-nowrap transition-colors",
                      isCurrent
                        ? "border-[var(--tone-border-strong)] bg-[var(--site-muted)] font-medium text-[var(--site-fg)]"
                        : "border-transparent text-[var(--site-muted-fg)] hover:text-[var(--site-fg)]",
                    ].join(" ")}
                  >
                    <SystemTopicIcon
                      name={sibling.iconName}
                      className={[
                        "size-3 shrink-0",
                        isCurrent ? "text-[var(--tone-accent)]" : "text-[var(--site-faint)]",
                      ].join(" ")}
                    />
                    <span>{isZh ? sibling.titleZh : sibling.titleEn}</span>
                  </Link>
                );
              })
            ) : (
              <>
                <Link
                  to={getLocalizedSystemRoute(locale)}
                  className="tone-touch-target inline-flex h-7 shrink-0 items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--site-muted)] px-2.5 text-[12.5px] font-medium whitespace-nowrap text-[var(--site-fg)]"
                >
                  {isZh ? "总览" : "Overview"}
                </Link>
                {SYSTEM_GROUPS.map((group) => (
                  <a
                    key={group.id}
                    href={`#group-${group.id}`}
                    className="tone-touch-target inline-flex h-7 shrink-0 items-center rounded-[var(--tone-radius-md)] px-2.5 text-[12.5px] whitespace-nowrap text-[var(--site-muted-fg)] hover:text-[var(--site-fg)]"
                  >
                    {isZh ? group.shortZh : group.shortEn}
                  </a>
                ))}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen ? (
        <div
          id="system-mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={isZh ? "设计系统目录" : "Design system directory"}
          className="fixed inset-0 z-50 flex lg:hidden"
        >
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-[var(--tone-scrim)] backdrop-blur-[2px]"
          />
          <div
            ref={mobileDrawerRef}
            className="relative z-10 flex h-full w-[min(310px,86vw)] flex-col border-r border-[var(--site-border)] bg-[var(--site-bg)] p-4 shadow-[var(--tone-shadow-popover)]"
          >
            <div className="mb-3 flex items-center justify-between gap-2 border-b border-[var(--site-border)] pb-3">
              <span className="text-[13.5px] font-semibold text-[var(--site-fg)]">
                {isZh ? "设计系统" : "Design System"}
              </span>
              <button
                ref={mobileCloseRef}
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={isZh ? "关闭目录" : "Close directory"}
                className="tone-focus tone-touch-target inline-flex size-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--site-muted-fg)] hover:bg-[var(--site-muted)] hover:text-[var(--site-fg)]"
              >
                <X className="size-4" strokeWidth={1.75} />
              </button>
            </div>
            <SidebarTree
              activeTopic={activeTopic}
              filterQuery={filterQuery}
              onFilterChange={setFilterQuery}
              openGroups={openGroups}
              onToggleGroup={toggleGroup}
              onNavigate={() => setMobileOpen(false)}
            />
          </div>
        </div>
      ) : null}

      {/* Main 2-Column Architectural Shell */}
      <div className={`${column} flex flex-1`}>
        {/* Desktop 260px Sticky Sidebar */}
        <aside className="tone-vt-persist-sidebar sticky top-16 hidden h-[calc(100dvh-4rem)] w-[260px] shrink-0 flex-col border-r border-[var(--site-rail)] px-4 py-6 lg:flex">
          <SidebarTree
            activeTopic={activeTopic}
            filterQuery={filterQuery}
            onFilterChange={setFilterQuery}
            openGroups={openGroups}
            onToggleGroup={toggleGroup}
          />
        </aside>

        {/* Right Content Column (Max 960px focused stage + wide-screen DocsToc) */}
        <main className="tone-vt-main flex min-w-0 flex-1 gap-8 px-4 sm:px-8 lg:px-10 xl:gap-10">
          <div
            ref={contentRef}
            className="mx-auto w-full max-w-[960px] min-w-0 flex-1 py-8 lg:py-10"
          >
            {children}

            {/* Bottom Prev / Next Chapter Pager */}
            {activeTopic ? (
              <nav
                aria-label={isZh ? "上下翻页" : "Pagination"}
                className="mt-14 flex items-center justify-between gap-4 border-t border-[var(--tone-border-subtle)] pt-6"
              >
                {/* Previous */}
                {prev ? (
                  <Link
                    to={getLocalizedSystemTopicRoute(locale)}
                    params={{ topic: prev.slug }}
                    className="tone-focus group flex min-w-0 items-center gap-2.5 rounded-[var(--tone-radius-md)] py-1.5 pr-3 text-left transition-colors"
                  >
                    <ArrowLeft
                      aria-hidden="true"
                      className="size-4 shrink-0 text-[var(--site-faint)] transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:text-[var(--site-fg)]"
                      strokeWidth={1.5}
                      absoluteStrokeWidth
                    />
                    <span className="min-w-0">
                      <span className="block text-[11.5px] text-[var(--site-faint)]">
                        {isZh ? "上一篇" : "Previous"}
                      </span>
                      <span className="block truncate text-[14px] font-medium text-[var(--site-muted-fg)] transition-colors group-hover:text-[var(--site-fg)]">
                        {isZh ? prev.titleZh : prev.titleEn}
                      </span>
                    </span>
                  </Link>
                ) : (
                  <Link
                    to={getLocalizedSystemRoute(locale)}
                    className="tone-focus group flex min-w-0 items-center gap-2.5 rounded-[var(--tone-radius-md)] py-1.5 pr-3 text-left transition-colors"
                  >
                    <ArrowLeft
                      aria-hidden="true"
                      className="size-4 shrink-0 text-[var(--site-faint)] transition-transform duration-150 group-hover:-translate-x-0.5 group-hover:text-[var(--site-fg)]"
                      strokeWidth={1.5}
                      absoluteStrokeWidth
                    />
                    <span className="min-w-0">
                      <span className="block text-[11.5px] text-[var(--site-faint)]">
                        {isZh ? "返回" : "Back"}
                      </span>
                      <span className="block truncate text-[14px] font-medium text-[var(--site-muted-fg)] transition-colors group-hover:text-[var(--site-fg)]">
                        {isZh ? "设计系统总览" : "Overview"}
                      </span>
                    </span>
                  </Link>
                )}

                {/* Next */}
                {next ? (
                  <Link
                    to={getLocalizedSystemTopicRoute(locale)}
                    params={{ topic: next.slug }}
                    className="tone-focus group flex min-w-0 items-center justify-end gap-2.5 rounded-[var(--tone-radius-md)] py-1.5 pl-3 text-right transition-colors"
                  >
                    <span className="min-w-0">
                      <span className="block text-[11.5px] text-[var(--site-faint)]">
                        {isZh ? "下一篇" : "Next"}
                      </span>
                      <span className="block truncate text-[14px] font-medium text-[var(--site-muted-fg)] transition-colors group-hover:text-[var(--site-fg)]">
                        {isZh ? next.titleZh : next.titleEn}
                      </span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-[var(--site-faint)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--site-fg)]"
                      strokeWidth={1.5}
                      absoluteStrokeWidth
                    />
                  </Link>
                ) : (
                  <Link
                    to={getLocalizedSystemRoute(locale)}
                    className="tone-focus group flex min-w-0 items-center justify-end gap-2.5 rounded-[var(--tone-radius-md)] py-1.5 pl-3 text-right transition-colors"
                  >
                    <span className="min-w-0">
                      <span className="block text-[11.5px] text-[var(--site-faint)]">
                        {isZh ? "完成" : "Done"}
                      </span>
                      <span className="block truncate text-[14px] font-medium text-[var(--site-muted-fg)] transition-colors group-hover:text-[var(--site-fg)]">
                        {isZh ? "返回总览" : "Overview"}
                      </span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-[var(--site-faint)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--site-fg)]"
                      strokeWidth={1.5}
                      absoluteStrokeWidth
                    />
                  </Link>
                )}
              </nav>
            ) : null}
          </div>
          {activeTopic ? <DocsToc items={tocItems} locale={locale} /> : null}
        </main>
      </div>
    </div>
  );
}
