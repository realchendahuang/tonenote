"use client";

import { ChevronDown, List } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { resolveToneTransition, TONE_SPRING_SNAPPY } from "../motion-tokens";
import { triggerToneHaptic, useToneIsMobile, useToneLocale, useToneMotionMode } from "../runtime";
import { ToneSheet } from "./sheet";

export interface ToneTocItem {
  id: string;
  title: string;
  /** Nesting depth starting at `0` (or heading level `2..4` mapped cleanly via `level`). */
  depth?: number;
  /** Optional HTML heading level (`1..6`); used when `depth` is omitted. */
  level?: number;
  badge?: string;
}

export interface ToneTocProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** Explicit outline items; when omitted, headings are auto-scanned from `containerRef` or `document`. */
  items?: ReadonlyArray<ToneTocItem>;
  /** Controlled active heading ID. */
  activeId?: string;
  onActiveChange?: (id: string) => void;
  onItemClick?: (item: ToneTocItem) => void;
  /** Optional section header title (pass `null` to hide). */
  title?: string | null;
  /** Optional root element to scan headings from when `items` is omitted. */
  containerRef?: React.RefObject<HTMLElement | null>;
  /** CSS selector used when auto-scanning headings (default `"h2, h3, h4"`). */
  selector?: string;
  /** Sticky header scroll offset in px when clicking a TOC item (default `80`). */
  scrollOffset?: number;
  /** IntersectionObserver rootMargin for ScrollSpy activation (default `"-12% 0px -70% 0px"`). */
  rootMargin?: string;
  /** Render a sticky overlay glass mobile outline trigger + bottom `ToneSheet` on mobile (default `true`). */
  mobileTrigger?: boolean;
  /** Force mobile sticky trigger layout regardless of viewport width. */
  forceMobileTrigger?: boolean;
  locale?: ToneLocale;
}

function slugifyTocHeading(text: string, fallbackIndex: number): string {
  const cleaned = text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return cleaned || `section-${fallbackIndex + 1}`;
}

function scanTocHeadings(root: HTMLElement | Document, selector: string): ToneTocItem[] {
  const nodes = Array.from(root.querySelectorAll<HTMLElement>(selector));
  if (nodes.length === 0) return [];
  const levels = nodes.map((el) => {
    const match = el.tagName.match(/^H([1-6])$/i);
    return match ? Number(match[1]) : 2;
  });
  const minLevel = Math.min(...levels);
  const seen = new Set<string>();
  const scanned: ToneTocItem[] = [];

  nodes.forEach((el, idx) => {
    const text = el.textContent?.trim() ?? "";
    if (!text) return;
    let id = el.id;
    if (!id) {
      let base = slugifyTocHeading(text, idx);
      let candidate = base;
      let suffix = 2;
      while (seen.has(candidate) || document.getElementById(candidate)) {
        candidate = `${base}-${suffix}`;
        suffix += 1;
      }
      el.id = candidate;
      id = candidate;
    }
    seen.add(id);
    const level = levels[idx] ?? 2;
    scanned.push({
      id,
      title: text,
      level,
      depth: Math.max(0, level - minLevel),
    });
  });

  return scanned;
}

function resolveTocItemDepth(item: ToneTocItem, minLevel: number): number {
  if (typeof item.depth === "number" && Number.isFinite(item.depth)) {
    return Math.max(0, Math.min(3, Math.floor(item.depth)));
  }
  if (typeof item.level === "number" && Number.isFinite(item.level)) {
    return Math.max(0, Math.min(3, Math.floor(item.level - minLevel)));
  }
  return 0;
}

/**
 * ScrollSpy table of contents with unified vertical `.tone-nav-item-active` active state,
 * explicit `items` or automatic DOM heading discovery, and a sticky overlay glass mobile
 * trigger + bottom `ToneSheet`.
 */
export const ToneToc = React.forwardRef<HTMLElement, ToneTocProps>(function ToneToc(
  {
    items: itemsProp,
    activeId: controlledActiveId,
    onActiveChange,
    onItemClick,
    title,
    containerRef,
    selector = "h2, h3, h4",
    scrollOffset = 80,
    rootMargin = "-12% 0px -70% 0px",
    mobileTrigger = true,
    forceMobileTrigger = false,
    locale: localeProp,
    className = "",
    style,
    ...rest
  },
  ref
) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh" || locale === "zh-tw";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const indicatorTx = resolveToneTransition(TONE_SPRING_SNAPPY, motionMode);
  const isMobile = useToneIsMobile();
  const tocId = React.useId();

  const [scannedItems, setScannedItems] = React.useState<ToneTocItem[]>([]);
  const items = itemsProp ?? scannedItems;

  const isControlled = controlledActiveId !== undefined;
  const [internalActiveId, setInternalActiveId] = React.useState<string>(() => items[0]?.id ?? "");
  const activeId = isControlled ? controlledActiveId : internalActiveId;
  const lastActiveIdRef = React.useRef<string>(activeId);
  lastActiveIdRef.current = activeId;
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const onActiveChangeRef = React.useRef(onActiveChange);
  onActiveChangeRef.current = onActiveChange;

  const setActive = React.useCallback(
    (nextId: string) => {
      if (!nextId) return;
      if (nextId === lastActiveIdRef.current) return;
      lastActiveIdRef.current = nextId;
      if (!isControlled) {
        setInternalActiveId((prev) => (prev === nextId ? prev : nextId));
      }
      onActiveChangeRef.current?.(nextId);
    },
    [isControlled]
  );

  const itemsRef = React.useRef(items);
  itemsRef.current = items;
  const itemsKey = items.map((item) => item.id).join("\u0001");

  // Automatic heading discovery when `items` prop is omitted
  React.useEffect(() => {
    if (itemsProp !== undefined || typeof document === "undefined") return;
    const targetRoot = containerRef?.current ?? document;
    let lastSignature = "";
    let rafId: number | null = null;

    const refresh = () => {
      const found = scanTocHeadings(targetRoot, selector);
      const signature = found
        .map((item) => `${item.id}\u0000${item.level ?? ""}\u0000${item.title}`)
        .join("\u0001");
      if (signature === lastSignature) return;
      lastSignature = signature;
      setScannedItems(found);
    };
    const scheduleRefresh = () => {
      if (typeof window === "undefined") {
        refresh();
        return;
      }
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        refresh();
      });
    };
    refresh();

    if (typeof MutationObserver === "undefined") return;
    const observeNode = containerRef?.current ?? document.querySelector("main") ?? document.body;
    if (!observeNode) return;
    const observer = new MutationObserver(scheduleRefresh);
    observer.observe(observeNode, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      if (rafId !== null && typeof window !== "undefined") {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [itemsProp, containerRef, selector]);

  // Keep fallback activeId valid when items list changes
  React.useEffect(() => {
    if (isControlled || items.length === 0) return;
    if (!items.some((item) => item.id === internalActiveId)) {
      setInternalActiveId(items[0]!.id);
    }
  }, [isControlled, items, internalActiveId]);

  // ScrollSpy via IntersectionObserver + scroll position sync
  React.useEffect(() => {
    const currentItems = itemsRef.current;
    if (
      typeof window === "undefined" ||
      typeof document === "undefined" ||
      currentItems.length === 0
    ) {
      return;
    }

    const elements = currentItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const containerEl = containerRef?.current ?? null;
    const isScrollableContainer = Boolean(
      containerEl && containerEl.scrollHeight > containerEl.clientHeight + 4
    );
    const rootTop =
      isScrollableContainer && containerEl ? containerEl.getBoundingClientRect().top : 0;

    const visibleIds = new Set<string>();
    const pickBest = () => {
      const list = itemsRef.current;
      for (const item of list) {
        if (visibleIds.has(item.id)) {
          setActive(item.id);
          return;
        }
      }
      // Fallback: last heading scrolled above threshold
      let lastPassed = list[0]?.id ?? "";
      for (const el of elements) {
        if (el.getBoundingClientRect().top - rootTop <= scrollOffset + 32) {
          lastPassed = el.id;
        } else {
          break;
        }
      }
      if (lastPassed) setActive(lastPassed);
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                if (entry.isIntersecting) visibleIds.add(entry.target.id);
                else visibleIds.delete(entry.target.id);
              }
              pickBest();
            },
            {
              root: isScrollableContainer ? containerEl : null,
              rootMargin,
              threshold: [0, 1],
            }
          )
        : null;

    elements.forEach((el) => observer?.observe(el));

    let rafId: number | null = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        pickBest();
      });
    };
    const scrollTarget: HTMLElement | Window =
      isScrollableContainer && containerEl ? containerEl : window;
    scrollTarget.addEventListener("scroll", onScroll, { passive: true });
    pickBest();

    return () => {
      observer?.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      scrollTarget.removeEventListener("scroll", onScroll);
    };
  }, [itemsKey, rootMargin, scrollOffset, setActive, containerRef]);

  const minLevel = React.useMemo(() => {
    const levels = items
      .map((i) => i.level)
      .filter((n): n is number => typeof n === "number" && Number.isFinite(n));
    return levels.length > 0 ? Math.min(...levels) : 2;
  }, [items]);

  const handleSelectItem = (item: ToneTocItem, fromMobile = false) => {
    triggerToneHaptic("selection");
    setActive(item.id);
    onItemClick?.(item);
    if (fromMobile) setMobileOpen(false);

    if (typeof window !== "undefined" && typeof document !== "undefined") {
      const el = document.getElementById(item.id);
      if (el) {
        const containerEl = containerRef?.current;
        if (
          containerEl &&
          containerEl.scrollHeight > containerEl.clientHeight + 4 &&
          containerEl.contains(el)
        ) {
          const y =
            el.getBoundingClientRect().top -
            containerEl.getBoundingClientRect().top +
            containerEl.scrollTop -
            scrollOffset;
          containerEl.scrollTo({
            top: Math.max(0, y),
            behavior: reduced ? "auto" : "smooth",
          });
        } else {
          const y = el.getBoundingClientRect().top + window.scrollY - scrollOffset;
          window.scrollTo({
            top: Math.max(0, y),
            behavior: reduced ? "auto" : "smooth",
          });
        }
      }
    }
  };

  const resolvedTitle =
    title === null ? null : title !== undefined ? title : isZh ? "本页目录" : "On this page";
  const activeItem = items.find((i) => i.id === activeId) ?? items[0];
  const useMobileBar = forceMobileTrigger || (isMobile && mobileTrigger);

  const renderOutlineList = (touch: boolean) => (
    <LayoutGroup id={`${tocId}-${touch ? "m" : "d"}`}>
      <ol className="m-0 list-none space-y-0.5 p-0">
        {items.map((item) => {
          const isActive = item.id === activeId;
          const depth = resolveTocItemDepth(item, minLevel);
          const indentPx = 10 + depth * 12;

          return (
            <li key={item.id} className="relative">
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectItem(item, touch);
                }}
                style={{ paddingInlineStart: `${indentPx}px` }}
                className={toneCn(
                  "tone-focus relative flex w-full items-center justify-between gap-2 rounded-[var(--tone-radius-md)] pe-2.5 transition-colors duration-[var(--tone-dur-micro)]",
                  touch
                    ? "min-h-[44px] py-2 text-[length:var(--tone-text-base)]"
                    : "py-1.5 text-[length:var(--tone-text-sm)]",
                  isActive
                    ? "font-medium text-[var(--tone-ink)]"
                    : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId={`${tocId}-${touch ? "m" : "d"}-indicator`}
                    transition={indicatorTx}
                    aria-hidden="true"
                    className="tone-nav-item-active pointer-events-none absolute inset-0"
                  />
                )}
                <span className="relative z-10 truncate">{item.title}</span>
                {item.badge && (
                  <span className="relative z-10 inline-flex shrink-0 items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)]">
                    {item.badge}
                  </span>
                )}
              </a>
            </li>
          );
        })}
      </ol>
    </LayoutGroup>
  );

  if (items.length === 0) return null;

  if (useMobileBar) {
    return (
      <nav
        ref={ref}
        aria-label={resolvedTitle ?? (isZh ? "页内目录" : "Table of contents")}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn(
          "sticky top-[max(0.5rem,var(--tone-safe-top))] z-[var(--tone-z-sticky)]",
          className
        )}
        {...rest}
      >
        <button
          type="button"
          data-slot="toc-trigger"
          onClick={() => {
            triggerToneHaptic("selection");
            setMobileOpen(true);
          }}
          aria-expanded={mobileOpen}
          data-tone-glass-surface="true"
          className="tone-glass-floating tone-focus flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border px-3.5 py-2 text-start text-[length:var(--tone-text-sm)] text-[var(--tone-ink)]"
        >
          <span className="flex min-w-0 items-center gap-2">
            <List
              size={14}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="shrink-0 text-[var(--tone-ink-muted)]"
            />
            <span className="shrink-0 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
              {resolvedTitle ?? (isZh ? "目录" : "Contents")}
            </span>
            {activeItem && (
              <>
                <span aria-hidden="true" className="text-[var(--tone-border-strong)]">
                  /
                </span>
                <span className="truncate font-medium text-[var(--tone-ink)]">
                  {activeItem.title}
                </span>
              </>
            )}
          </span>
          <ChevronDown
            size={14}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className={toneCn(
              "shrink-0 text-[var(--tone-ink-muted)] transition-transform duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]",
              mobileOpen && "rotate-180"
            )}
          />
        </button>

        <ToneSheet
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          side="bottom"
          title={resolvedTitle ?? (isZh ? "本页目录" : "On this page")}
          locale={locale}
        >
          {renderOutlineList(true)}
        </ToneSheet>
      </nav>
    );
  }

  return (
    <nav
      ref={ref}
      aria-label={resolvedTitle ?? (isZh ? "页内目录" : "Table of contents")}
      style={{ fontFamily: "var(--tone-font-sans)", ...style }}
      className={toneCn("min-w-0 text-[var(--tone-ink)]", className)}
      {...rest}
    >
      {resolvedTitle !== null && (
        <div className="mb-2 flex items-center gap-1.5 px-2.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
          <List size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          <span>{resolvedTitle}</span>
        </div>
      )}
      {renderOutlineList(false)}
    </nav>
  );
});

ToneToc.displayName = "ToneToc";

export const Toc = ToneToc;
export type TocItem = ToneTocItem;
export type TocProps = ToneTocProps;
