"use client";

import { ChevronDown, List } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { ToneGlassSurfaceContext } from "../glass";
import { TONE_ICON_STROKE } from "../icons";
import { TONE_REDUCED_TRANSITION, TONE_SPRING_SNAPPY } from "../motion-tokens";
import {
  triggerToneHaptic,
  useReducedMotion,
  useToneIsMobile,
  useToneLocale,
} from "../portal";
import { ToneSheet } from "./sheet";

export type ToneTocVariant = "rail" | "floating";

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
  /** Visual chrome style: `"rail"` (side paper rail) or `"floating"` (Liquid Glass card). */
  variant?: ToneTocVariant;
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
  /** Render a sticky Liquid Glass mobile outline trigger + bottom `ToneSheet` on mobile (default `true`). */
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
 * ScrollSpy table of contents supporting `"rail"` (1px continuous neutral rail + spring active
 * indicator) and `"floating"` (Liquid Glass card), explicit `items` or automatic DOM heading
 * discovery, and a sticky Liquid Glass mobile trigger + bottom `ToneSheet`.
 */
export const ToneToc = React.forwardRef<HTMLElement, ToneTocProps>(function ToneToc(
  {
    items: itemsProp,
    activeId: controlledActiveId,
    onActiveChange,
    onItemClick,
    variant = "rail",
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
  const isZh = locale === "zh";
  const reduced = useReducedMotion();
  const isMobile = useToneIsMobile();
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const tocId = React.useId();

  const [scannedItems, setScannedItems] = React.useState<ToneTocItem[]>([]);
  const items = itemsProp ?? scannedItems;

  const isControlled = controlledActiveId !== undefined;
  const [internalActiveId, setInternalActiveId] = React.useState<string>(
    () => items[0]?.id ?? ""
  );
  const activeId = isControlled ? controlledActiveId : internalActiveId;
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const setActive = React.useCallback(
    (nextId: string) => {
      if (!nextId) return;
      if (!isControlled) {
        setInternalActiveId((prev) => (prev === nextId ? prev : nextId));
      }
      onActiveChange?.(nextId);
    },
    [isControlled, onActiveChange]
  );

  // Automatic heading discovery when `items` prop is omitted
  React.useEffect(() => {
    if (itemsProp !== undefined || typeof document === "undefined") return;
    const targetRoot = containerRef?.current ?? document;
    const refresh = () => {
      const found = scanTocHeadings(targetRoot, selector);
      setScannedItems(found);
    };
    refresh();

    if (typeof MutationObserver === "undefined") return;
    const observeNode = containerRef?.current ?? document.body;
    if (!observeNode) return;
    const observer = new MutationObserver(refresh);
    observer.observe(observeNode, { childList: true, subtree: true });
    return () => observer.disconnect();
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
    if (typeof window === "undefined" || typeof document === "undefined" || items.length === 0) {
      return;
    }

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const visibleIds = new Set<string>();
    const pickBest = () => {
      for (const item of items) {
        if (visibleIds.has(item.id)) {
          setActive(item.id);
          return;
        }
      }
      // Fallback: last heading scrolled above threshold
      let lastPassed = items[0]!.id;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= scrollOffset + 32) {
          lastPassed = el.id;
        } else {
          break;
        }
      }
      setActive(lastPassed);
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
            { rootMargin, threshold: [0, 1] }
          )
        : null;

    elements.forEach((el) => observer?.observe(el));

    const onScroll = () => pickBest();
    window.addEventListener("scroll", onScroll, { passive: true });
    pickBest();

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [items, rootMargin, scrollOffset, setActive]);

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
        const y = el.getBoundingClientRect().top + window.scrollY - scrollOffset;
        window.scrollTo({
          top: Math.max(0, y),
          behavior: reduced ? "auto" : "smooth",
        });
      }
    }
  };

  const resolvedTitle =
    title === null ? null : title !== undefined ? title : isZh ? "本页目录" : "On this page";
  const activeItem = items.find((i) => i.id === activeId) ?? items[0];
  const useMobileBar = Boolean(forceMobileTrigger || (isMobile && mobileTrigger));

  const renderOutlineList = (touch: boolean) => (
    <LayoutGroup id={`${tocId}-${touch ? "m" : "d"}`}>
      <ol className="relative border-l border-[var(--tone-border)]">
        {items.map((item) => {
          const isActive = item.id === activeId;
          const depth = resolveTocItemDepth(item, minLevel);
          const indentPx = 12 + depth * 12;

          return (
            <li key={item.id} className="relative">
              {isActive && (
                <motion.span
                  layoutId={`${tocId}-${touch ? "m" : "d"}-indicator`}
                  transition={reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY}
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1 bottom-1 -left-[1.5px] w-[2px] rounded-full bg-[var(--tone-primary)]"
                />
              )}
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectItem(item, touch);
                }}
                style={{ paddingLeft: `${indentPx}px` }}
                className={toneCn(
                  "tone-focus flex w-full items-center justify-between gap-2 pr-2 transition-colors duration-[var(--tone-dur-micro)]",
                  touch
                    ? "min-h-[42px] py-2 text-[length:var(--tone-text-base)]"
                    : "py-1.5 text-[length:var(--tone-text-sm)]",
                  isActive
                    ? "font-semibold text-[var(--tone-ink)]"
                    : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                )}
              >
                <span className="truncate">{item.title}</span>
                {item.badge && (
                  <span className="shrink-0 rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5 text-[length:var(--tone-text-2xs)] font-medium text-[var(--tone-ink-faint)]">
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
        className={toneCn("sticky top-2 z-[var(--tone-z-sticky)]", className)}
        {...rest}
      >
        <button
          type="button"
          onClick={() => {
            triggerToneHaptic("selection");
            setMobileOpen(true);
          }}
          aria-expanded={mobileOpen}
          data-tone-surface={insideGlass ? "solid" : undefined}
          data-tone-glass-surface={!insideGlass ? "true" : undefined}
          className="tone-chrome-glass-elevated tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-pill)] border px-3.5 py-2 text-left text-[length:var(--tone-text-sm)] text-[var(--tone-ink)]"
        >
          <span className="flex min-w-0 items-center gap-2">
            <List
              size={14}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="shrink-0 text-[var(--tone-ink-muted)]"
            />
            <span className="shrink-0 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-faint)]">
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
            className="shrink-0 text-[var(--tone-ink-muted)]"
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
      data-tone-surface={variant === "floating" && insideGlass ? "solid" : undefined}
      data-tone-glass-surface={variant === "floating" && !insideGlass ? "true" : undefined}
      style={{ fontFamily: "var(--tone-font-sans)", ...style }}
      className={toneCn(
        "min-w-0 text-[var(--tone-ink)]",
        variant === "floating" &&
          "tone-chrome-glass rounded-[var(--tone-radius-xl)] border p-3.5",
        className
      )}
      {...rest}
    >
      {resolvedTitle !== null && (
        <div className="mb-2 flex items-center gap-1.5 text-[length:var(--tone-text-xs)] font-semibold tracking-[var(--tone-tracking-wide)] text-[var(--tone-ink-faint)] uppercase">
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
export type TocVariant = ToneTocVariant;
export type TocItem = ToneTocItem;
export type TocProps = ToneTocProps;
