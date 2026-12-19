import {
  TONE_DURATIONS,
  TONE_EASE_DRAWER,
  TONE_ENTER_TRANSITION,
  TONE_EXIT_TRANSITION,
  TONE_INSTANT_TRANSITION,
  TONE_REDUCED_TRANSITION,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import { useDialogA11y, useToneMotionMode } from "@registry/systems/brands/tone/modules/portal";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneInput } from "@registry/systems/brands/tone/modules/ui/input";
import { ToneCollapse } from "@registry/systems/brands/tone/modules/ui/presence";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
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
  Squircle,
  Stamp,
  TextCursorInput,
  ToggleRight,
  Type,
  Undo2,
  Users,
  Volume2,
  Cpu,
  Wind,
  X,
  type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { DocsToc, type TocItem } from "@/components/site/docs-shell";
import { column } from "@/components/site/frame";
import { PlainLink } from "@/components/site/plain-link";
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
import { useLocaleCopy } from "@/lib/i18n/content-engine";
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
  Users,
  Cpu,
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

function matchesTopicQuery(topic: SystemTopic, query: string, localizedTitle?: string): boolean {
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
  onPreloadTopic,
}: {
  activeTopic?: SystemTopic;
  filterQuery: string;
  onFilterChange: (next: string) => void;
  openGroups: Record<SystemGroupId, boolean>;
  onToggleGroup: (id: SystemGroupId) => void;
  onNavigate?: () => void;
  onPreloadTopic?: (topic: SystemTopic) => void;
}) {
  const { locale } = useGallery();
  const t = useLocaleCopy("system-meta", locale);
  const trimmed = filterQuery.trim();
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
      {/* Live Filter Input */}
      <ToneInput
        locale={locale}
        type="search"
        size="sm"
        value={filterQuery}
        onChange={(e) => onFilterChange(e.target.value)}
        onClear={() => onFilterChange("")}
        clearable
        wrapperClassName="shrink-0"
        data-system-search-input=""
        leadingIcon={<Search className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />}
        placeholder={t("搜索 {length} 项规范…", "Search {length} topics…", {
          length: SYSTEM_TOPICS.length,
        })}
        aria-label={t("搜索设计系统", "Search design system")}
      />

      {/* Scrollable Tree */}
      <nav
        aria-label={t("设计系统目录", "Design system navigation")}
        className="tone-no-scrollbar flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain px-1 py-1 text-[length:var(--tone-text-caption)]"
      >
        {/* Overview Link */}
        {!isFiltering ? (
          <Link
            to={getLocalizedSystemRoute(locale)}
            activeOptions={{ exact: true }}
            onClick={onNavigate}
            className={[
              "tone-focus flex min-h-[38px] items-center gap-2 rounded-[var(--tone-radius-md)] px-2.5 text-[length:calc(14px*var(--tone-font-scale,1))] transition-colors duration-[var(--tone-dur-micro)] lg:h-8 lg:min-h-0",
              !activeTopic
                ? "tone-nav-item-active"
                : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
            ].join(" ")}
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
                      "tone-focus flex min-h-[38px] w-full cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-2 text-start text-[length:calc(13px*var(--tone-font-scale,1))] font-medium transition-colors duration-[var(--tone-dur-micro)] lg:h-8 lg:min-h-0",
                      hasActive
                        ? "text-[var(--tone-ink)]"
                        : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    <ChevronRight
                      aria-hidden="true"
                      className={[
                        "size-3.5 shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)]",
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
                    <div className="ms-3.5 flex flex-col gap-0.5 border-s border-[var(--tone-border)] ps-2">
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
                            className={[
                              "tone-focus flex min-h-[38px] items-center gap-2 rounded-[var(--tone-radius-md)] px-2 text-[length:calc(13.5px*var(--tone-font-scale,1))] transition-colors duration-[var(--tone-dur-micro)] lg:h-8 lg:min-h-0",
                              active
                                ? "tone-nav-item-active"
                                : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                            ].join(" ")}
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
              className="mt-2 h-auto p-0"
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
  const drawerClosedX = isRtl ? "100%" : "-100%";
  const router = useRouter();
  const motionMode = useToneMotionMode();

  const [filterQuery, setFilterQuery] = React.useState("");
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [openGroups, setOpenGroups] = React.useState<Record<SystemGroupId, boolean>>(() =>
    buildInitialGroupState(activeTopic?.group)
  );
  const [tocItems, setTocItems] = React.useState<TocItem[]>([]);
  const [mobileOverviewGroup, setMobileOverviewGroup] = React.useState<string>("overview");
  const mobileBarRef = React.useRef<HTMLDivElement | null>(null);
  const mobileDrawerRef = React.useRef<HTMLDivElement | null>(null);
  const contentRef = React.useRef<HTMLDivElement | null>(null);
  const closeMobileDrawer = React.useCallback(() => setMobileOpen(false), []);
  const handleMobileNavigate = React.useCallback(() => {
    setMobileOpen(false);
    setFilterQuery("");
  }, []);

  const { zIndex: mobileDrawerZIndex } = useDialogA11y(
    mobileOpen,
    mobileDrawerRef,
    closeMobileDrawer,
    {
      lockScroll: true,
      restoreFocus: true,
      closeOnEscape: true,
    }
  );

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

  // Keep active mobile overview group tab synced with `#group-*` sections while scrolling.
  React.useEffect(() => {
    if (activeTopic || typeof window === "undefined") return;
    const sections = SYSTEM_GROUPS.map((g) => document.getElementById(`group-${g.id}`)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const handleScrollTop = () => {
      if (window.scrollY < 140) {
        setMobileOverviewGroup("overview");
      }
    };
    window.addEventListener("scroll", handleScrollTop, { passive: true });

    if (typeof IntersectionObserver === "undefined") {
      return () => window.removeEventListener("scroll", handleScrollTop);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 140) {
          setMobileOverviewGroup("overview");
          return;
        }
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const topEntry = visible[0];
        if (topEntry?.target.id.startsWith("group-")) {
          setMobileOverviewGroup(topEntry.target.id.slice("group-".length));
        }
      },
      { rootMargin: "-130px 0px -65% 0px", threshold: 0 }
    );
    for (const el of sections) observer.observe(el);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollTop);
    };
  }, [activeTopic]);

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

  return (
    <div className="flex min-h-[calc(100dvh-4rem)] flex-col">
      {/* Mobile Sub-Navigation: Drawer Trigger + Horizontal Group / Sibling Tab Bar */}
      <div className="tone-glass-bar tone-no-print sticky top-[calc(4rem+var(--tone-safe-top))] z-[var(--tone-z-sticky)] border-b border-[var(--tone-rail)] lg:hidden">
        <div className={`${column} flex h-12 items-center gap-2 px-3 sm:px-4`}>
          <ToneButton
            variant="secondary"
            size="sm"
            onClick={() => setMobileOpen(true)}
            aria-expanded={mobileOpen}
            aria-controls="system-mobile-drawer"
            aria-label={t("打开系统目录", "Open system directory")}
            className="tone-touch-target h-8 shrink-0 gap-1.5 px-2.5"
          >
            <PanelLeft className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
            <span>{t("目录", "Specs")}</span>
          </ToneButton>

          <span aria-hidden="true" className="h-4 w-px shrink-0 bg-[var(--tone-border)]" />

          <div
            ref={mobileBarRef}
            className="tone-no-scrollbar tone-scroll-fade-r flex h-11 min-w-0 flex-1 items-center overflow-x-auto px-1 pe-8"
          >
            {activeTopic ? (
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
            ) : (
              <ToneSegmentedControl<string>
                ariaLabel={t("规范分组跳转", "Jump to specification group")}
                size="sm"
                locale={locale}
                value={mobileOverviewGroup}
                onChange={(nextId) => {
                  setMobileOverviewGroup(nextId);
                  const reduced =
                    motionMode !== "normal" ||
                    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
                  if (nextId === "overview") {
                    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
                    return;
                  }
                  const el = document.getElementById(`group-${nextId}`);
                  el?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
                }}
                className="shrink-0 flex-nowrap"
                options={[
                  { value: "overview", label: t("总览", "Overview") },
                  ...SYSTEM_GROUPS.map((group) => ({
                    value: group.id,
                    label: t(group.shortZh, group.shortEn),
                  })),
                ]}
              />
            )}
          </div>
        </div>
      </div>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            key="system-mobile-drawer"
            id="system-mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={t("设计系统目录", "Design system directory")}
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 1 }}
            style={{ zIndex: mobileDrawerZIndex }}
            className="tone-no-print fixed inset-0 flex lg:hidden"
          >
            <motion.div
              key="system-mobile-scrim"
              aria-hidden="true"
              onClick={closeMobileDrawer}
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                transition:
                  motionMode === "instant"
                    ? TONE_INSTANT_TRANSITION
                    : motionMode === "reduced"
                      ? TONE_REDUCED_TRANSITION
                      : TONE_ENTER_TRANSITION,
              }}
              exit={{
                opacity: 0,
                transition:
                  motionMode === "instant"
                    ? TONE_INSTANT_TRANSITION
                    : motionMode === "reduced"
                      ? TONE_REDUCED_TRANSITION
                      : TONE_EXIT_TRANSITION,
              }}
              className="tone-modal-scrim fixed inset-0 bg-[var(--tone-scrim)]"
            />
            <motion.div
              key="system-mobile-panel"
              ref={mobileDrawerRef}
              tabIndex={-1}
              initial={motionMode === "normal" ? { x: drawerClosedX } : { opacity: 0 }}
              animate={{
                x: 0,
                opacity: 1,
                transition:
                  motionMode === "instant"
                    ? TONE_INSTANT_TRANSITION
                    : motionMode === "reduced"
                      ? TONE_REDUCED_TRANSITION
                      : { duration: TONE_DURATIONS.sheet, ease: TONE_EASE_DRAWER },
              }}
              exit={
                motionMode === "normal"
                  ? {
                      x: drawerClosedX,
                      transition: { duration: TONE_DURATIONS.surface, ease: TONE_EASE_DRAWER },
                    }
                  : {
                      opacity: 0,
                      transition:
                        motionMode === "instant"
                          ? TONE_INSTANT_TRANSITION
                          : TONE_REDUCED_TRANSITION,
                    }
              }
              className="relative z-10 flex h-full w-[min(310px,86vw)] flex-col border-e border-[var(--tone-border)] bg-[var(--tone-bg)] px-4 ps-[max(1rem,var(--tone-safe-left))] pt-[max(1rem,var(--tone-safe-top))] pb-[max(1rem,var(--tone-safe-bottom))] shadow-[var(--tone-shadow-popover)]"
            >
              <div className="mb-3 flex items-center justify-between gap-2 border-b border-[var(--tone-border)] pb-3">
                <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                  {t("设计系统", "Design System")}
                </span>
                <ToneButton
                  variant="ghost"
                  size="icon-sm"
                  onClick={closeMobileDrawer}
                  aria-label={t("关闭目录", "Close directory")}
                  className="tone-overlay-close"
                >
                  <X className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
                </ToneButton>
              </div>
              <SidebarTree
                activeTopic={activeTopic}
                filterQuery={filterQuery}
                onFilterChange={setFilterQuery}
                openGroups={openGroups}
                onToggleGroup={toggleGroup}
                onNavigate={handleMobileNavigate}
                onPreloadTopic={onPreloadTopic}
              />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Main 2-Column Architectural Shell */}
      <div className={`${column} flex flex-1`}>
        {/* Desktop 260px Sticky Sidebar */}
        <aside className="tone-vt-persist-sidebar tone-no-print sticky top-[calc(4rem+var(--tone-safe-top))] hidden h-[calc(100dvh-4rem-var(--tone-safe-top))] w-[260px] shrink-0 flex-col border-e border-[var(--tone-rail)] px-4 py-6 lg:flex">
          <SidebarTree
            activeTopic={activeTopic}
            filterQuery={filterQuery}
            onFilterChange={setFilterQuery}
            openGroups={openGroups}
            onToggleGroup={toggleGroup}
            onPreloadTopic={onPreloadTopic}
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
                aria-label={t("上下翻页", "Pagination")}
                className="tone-no-print mt-14 flex items-center justify-between gap-4 border-t border-[var(--tone-border-subtle)] pt-6"
              >
                {/* Previous */}
                {prev ? (
                  <PlainLink
                    to={getLocalizedSystemTopicRoute(locale)}
                    params={{ topic: prev.slug }}
                    onPointerEnter={() => onPreloadTopic?.(prev)}
                    onFocus={() => onPreloadTopic?.(prev)}
                    className="tone-focus group flex max-w-[48%] min-w-0 flex-1 items-center gap-2.5 rounded-[var(--tone-radius-md)] py-1.5 pe-3 text-start transition-colors"
                  >
                    <ArrowLeft
                      aria-hidden="true"
                      className="tone-rtl-flip size-4 shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:-translate-x-0.5 group-hover:text-[var(--tone-ink)]"
                      strokeWidth={1.5}
                      absoluteStrokeWidth
                    />
                    <span className="min-w-0">
                      <span className="block text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {t("上一篇", "Previous")}
                      </span>
                      <span className="block truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors group-hover:text-[var(--tone-ink)]">
                        {t(prev.titleZh, prev.titleEn)}
                      </span>
                    </span>
                  </PlainLink>
                ) : (
                  <PlainLink
                    to={getLocalizedSystemRoute(locale)}
                    className="tone-focus group flex max-w-[48%] min-w-0 flex-1 items-center gap-2.5 rounded-[var(--tone-radius-md)] py-1.5 pe-3 text-start transition-colors"
                  >
                    <ArrowLeft
                      aria-hidden="true"
                      className="tone-rtl-flip size-4 shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:-translate-x-0.5 group-hover:text-[var(--tone-ink)]"
                      strokeWidth={1.5}
                      absoluteStrokeWidth
                    />
                    <span className="min-w-0">
                      <span className="block text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {t("返回", "Back")}
                      </span>
                      <span className="block truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors group-hover:text-[var(--tone-ink)]">
                        {t("设计系统总览", "Overview")}
                      </span>
                    </span>
                  </PlainLink>
                )}

                {/* Next */}
                {next ? (
                  <PlainLink
                    to={getLocalizedSystemTopicRoute(locale)}
                    params={{ topic: next.slug }}
                    onPointerEnter={() => onPreloadTopic?.(next)}
                    onFocus={() => onPreloadTopic?.(next)}
                    className="tone-focus group flex max-w-[48%] min-w-0 flex-1 items-center justify-end gap-2.5 rounded-[var(--tone-radius-md)] py-1.5 ps-3 text-end transition-colors"
                  >
                    <span className="min-w-0">
                      <span className="block text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {t("下一篇", "Next")}
                      </span>
                      <span className="block truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors group-hover:text-[var(--tone-ink)]">
                        {t(next.titleZh, next.titleEn)}
                      </span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="tone-rtl-flip size-4 shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)]"
                      strokeWidth={1.5}
                      absoluteStrokeWidth
                    />
                  </PlainLink>
                ) : (
                  <PlainLink
                    to={getLocalizedSystemRoute(locale)}
                    className="tone-focus group flex max-w-[48%] min-w-0 flex-1 items-center justify-end gap-2.5 rounded-[var(--tone-radius-md)] py-1.5 ps-3 text-end transition-colors"
                  >
                    <span className="min-w-0">
                      <span className="block text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {t("完成", "Done")}
                      </span>
                      <span className="block truncate text-[length:calc(14.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors group-hover:text-[var(--tone-ink)]">
                        {t("返回总览", "Overview")}
                      </span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="tone-rtl-flip size-4 shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-micro)] group-hover:translate-x-0.5 group-hover:text-[var(--tone-ink)]"
                      strokeWidth={1.5}
                      absoluteStrokeWidth
                    />
                  </PlainLink>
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
