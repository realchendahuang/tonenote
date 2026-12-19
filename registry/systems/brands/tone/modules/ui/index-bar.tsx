"use client";

import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { resolveToneTransition, TONE_SPRING_SNAPPY } from "../motion-tokens";
import { triggerToneHaptic, useToneLocale, useToneMotionMode } from "../runtime";

export interface ToneIndexItem {
  id: string;
  label: string;
  meta?: string;
}

export interface ToneIndexSection<T extends ToneIndexItem = ToneIndexItem> {
  index: string;
  title?: string;
  items: ReadonlyArray<T>;
}

export interface ToneIndexBarProps<T extends ToneIndexItem = ToneIndexItem> {
  sections: ReadonlyArray<ToneIndexSection<T>>;
  /** Scroll container height (default `360`). Pass `"100%"` to fill parent flex height. */
  height?: number | string;
  /** Keep section headings sticky at the top while scrolling (default `true`). */
  stickyHeaders?: boolean;
  /** Optional item click handler (used by default item renderer). */
  onItemClick?: (item: T, sectionIndex: string) => void;
  /** Optional custom item renderer. */
  renderItem?: (item: T, sectionIndex: string) => React.ReactNode;
  /** Fired whenever the active index letter changes via scroll or rail scrub. */
  onActiveChange?: (index: string) => void;
  locale?: ToneLocale;
  className?: string;
}

/**
 * Native-grade A–Z / city / contacts indexed list (`ToneIndexBar`) with sticky section headers,
 * continuous pointer scrubbing on the right index rail, detent haptics, and floating glass indicator.
 */
export function ToneIndexBar<T extends ToneIndexItem = ToneIndexItem>({
  sections,
  height = 360,
  stickyHeaders = true,
  onItemClick,
  renderItem,
  onActiveChange,
  locale: localeProp,
  className = "",
}: ToneIndexBarProps<T>) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const bubbleTx = resolveToneTransition(TONE_SPRING_SNAPPY, motionMode);

  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const railRef = React.useRef<HTMLDivElement | null>(null);
  const sectionRefs = React.useRef<Map<string, HTMLElement>>(new Map());
  const bubbleTimerRef = React.useRef<number | null>(null);
  const scrubbingRef = React.useRef(false);

  const [activeIndex, setActiveIndex] = React.useState<string>(() => sections[0]?.index ?? "");
  const [indicatorLetter, setIndicatorLetter] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (sections.length > 0 && !sections.some((s) => s.index === activeIndex)) {
      setActiveIndex(sections[0]!.index);
    }
  }, [sections, activeIndex]);

  React.useEffect(
    () => () => {
      if (bubbleTimerRef.current !== null) window.clearTimeout(bubbleTimerRef.current);
    },
    []
  );

  const jumpToIndex = React.useCallback(
    (indexKey: string, showBubble: boolean) => {
      const container = scrollRef.current;
      const target = sectionRefs.current.get(indexKey);
      if (container && target) {
        container.scrollTop = target.offsetTop;
      }
      if (indexKey !== activeIndex) {
        triggerToneHaptic("selection");
        setActiveIndex(indexKey);
        onActiveChange?.(indexKey);
      }
      if (showBubble) {
        setIndicatorLetter(indexKey);
        if (bubbleTimerRef.current !== null) window.clearTimeout(bubbleTimerRef.current);
        if (!scrubbingRef.current) {
          bubbleTimerRef.current = window.setTimeout(() => setIndicatorLetter(null), 550);
        }
      }
    },
    [activeIndex, onActiveChange]
  );

  const resolveIndexFromClientY = React.useCallback(
    (clientY: number): string | null => {
      const rail = railRef.current;
      if (!rail || sections.length === 0) return null;
      const rect = rail.getBoundingClientRect();
      if (rect.height <= 0) return null;
      const ratio = Math.max(0, Math.min(0.9999, (clientY - rect.top) / rect.height));
      const idx = Math.floor(ratio * sections.length);
      return sections[idx]?.index ?? null;
    },
    [sections]
  );

  const handleScroll = () => {
    if (scrubbingRef.current) return;
    const container = scrollRef.current;
    if (!container || sections.length === 0) return;
    const scrollTop = container.scrollTop + 4;
    let current = sections[0]!.index;
    for (const sec of sections) {
      const el = sectionRefs.current.get(sec.index);
      if (el && el.offsetTop <= scrollTop) {
        current = sec.index;
      } else {
        break;
      }
    }
    if (current !== activeIndex) {
      setActiveIndex(current);
      onActiveChange?.(current);
    }
  };

  const handleRailPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    scrubbingRef.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events
    }
    const letter = resolveIndexFromClientY(e.clientY);
    if (letter) jumpToIndex(letter, true);
  };

  const handleRailPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!scrubbingRef.current) return;
    const letter = resolveIndexFromClientY(e.clientY);
    if (letter) jumpToIndex(letter, true);
  };

  const handleRailPointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!scrubbingRef.current) return;
    scrubbingRef.current = false;
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    }
    if (bubbleTimerRef.current !== null) window.clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = window.setTimeout(() => setIndicatorLetter(null), 320);
  };

  return (
    <div
      data-slot="card"
      data-tone-index-bar="true"
      style={{ height, fontFamily: "var(--tone-font-sans)" }}
      className={toneCn("tone-card relative w-full min-w-0 overflow-hidden", className)}
    >
      {/* Scrollable grouped list */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="tone-scrollbar tone-overscroll-contain relative h-full w-full overflow-y-auto pr-8"
      >
        {sections.map((sec) => (
          <section
            key={sec.index}
            ref={(el) => {
              if (el) sectionRefs.current.set(sec.index, el);
              else sectionRefs.current.delete(sec.index);
            }}
            aria-label={sec.title ?? sec.index}
          >
            <div
              className={toneCn(
                "z-10 border-y border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-1.5 text-[length:var(--tone-text-sm)] font-semibold text-[var(--tone-ink-muted)] first:border-t-0",
                stickyHeaders && "sticky top-0"
              )}
            >
              {sec.title ?? sec.index}
            </div>
            <ul className="divide-y divide-[var(--tone-border-subtle)]">
              {sec.items.map((item) => (
                <li key={item.id}>
                  {renderItem ? (
                    renderItem(item, sec.index)
                  ) : (
                    <button
                      type="button"
                      onClick={() => onItemClick?.(item, sec.index)}
                      className={toneCn(
                        "tone-focus tone-tap-highlight-none flex min-h-[46px] w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[length:var(--tone-text-caption)] text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)]",
                        onItemClick ? "cursor-pointer" : "cursor-default"
                      )}
                    >
                      <span className="min-w-0 truncate font-medium">{item.label}</span>
                      {item.meta && (
                        <span className="tone-tabular shrink-0 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                          {item.meta}
                        </span>
                      )}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* Right floating scrubbable index rail */}
      <div
        ref={railRef}
        role="navigation"
        aria-label={isZh ? "字母索引栏" : "Index rail"}
        onPointerDown={handleRailPointerDown}
        onPointerMove={handleRailPointerMove}
        onPointerUp={handleRailPointerEnd}
        onPointerCancel={handleRailPointerEnd}
        className="absolute top-1/2 right-1 z-20 flex -translate-y-1/2 touch-none flex-col items-center gap-0.5 rounded-[var(--tone-radius-pill)] py-1 select-none"
      >
        {sections.map((sec) => {
          const isCurrent = sec.index === activeIndex;
          return (
            <button
              key={sec.index}
              type="button"
              data-slot="index-bar-key"
              aria-current={isCurrent ? "true" : undefined}
              onClick={() => jumpToIndex(sec.index, true)}
              className={toneCn(
                "tone-focus tone-tap-highlight-none inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-pill)] [corner-shape:round] text-[length:var(--tone-text-xs)] font-semibold transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)]",
                isCurrent
                  ? "bg-[var(--tone-accent-solid)] text-[var(--tone-ink-on-accent)]"
                  : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
              )}
            >
              {sec.index}
            </button>
          );
        })}
      </div>

      {/* Centered floating glass detent indicator while scrubbing */}
      <AnimatePresence>
        {indicatorLetter && (
          <motion.div
            key="index-bubble"
            aria-live="polite"
            data-tone-glass-surface="true"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
            transition={bubbleTx}
            className="tone-glass-floating pointer-events-none absolute top-1/2 left-1/2 z-30 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[var(--tone-radius-xl)] border text-[length:calc(22px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]"
          >
            <span className="relative z-10">{indicatorLetter}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export const IndexBar = ToneIndexBar;
