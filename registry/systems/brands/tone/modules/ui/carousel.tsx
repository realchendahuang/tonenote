"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { TONE_REDUCED_TRANSITION, TONE_SPRING_SNAPPY } from "../motion-tokens";
import { triggerToneHaptic, useReducedMotion, useToneLocale } from "../portal";

export interface ToneCarouselSlideProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

/**
 * Individual snap slide inside `ToneCarousel`. Optional — `ToneCarousel` automatically wraps
 * direct children into snap-aligned slides if you pass plain elements.
 */
export const ToneCarouselSlide = React.forwardRef<HTMLDivElement, ToneCarouselSlideProps>(
  function ToneCarouselSlide({ className = "", children, ...rest }, ref) {
    return (
      <div
        ref={ref}
        role="group"
        aria-roledescription="slide"
        className={toneCn("min-w-0 shrink-0 snap-start", className)}
        {...rest}
      >
        {children}
      </div>
    );
  }
);

ToneCarouselSlide.displayName = "ToneCarouselSlide";

export interface ToneCarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** Controlled active slide index (`0`-based). */
  index?: number;
  /** Uncontrolled initial slide index (default `0`). */
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  /** Wrap around from last slide to first and vice versa (default `false`). */
  loop?: boolean;
  /** Automatically advance slides; automatically paused on hover, focus, or reduced-motion (default `false`). */
  autoPlay?: boolean;
  /** Autoplay interval in milliseconds (default `4500`). */
  autoPlayInterval?: number;
  /** Visible slides per viewport width (default `1`). */
  slidesPerView?: number;
  /** Gap between slides in pixels (default `12`). */
  gap?: number;
  /** Snap alignment (`"start"` or `"center"`, default `"start"`). */
  align?: "start" | "center";
  /** Show floating Liquid Glass prev/next arrows (default `true`). */
  showArrows?: boolean;
  /** Show bottom indicator dots (default `true`). */
  showIndicators?: boolean;
  /** Place indicators `"below"` the track or as an `"overlay"` glass capsule inside the bottom edge (default `"below"`). */
  indicatorsPlacement?: "below" | "overlay";
  locale?: ToneLocale;
  viewportClassName?: string;
}

/**
 * Native CSS Scroll Snap carousel with floating Liquid Glass prev/next controls, expanding
 * indicator dots, keyboard `ArrowLeft`/`ArrowRight` navigation, and reduced-motion-safe autoplay.
 */
export const ToneCarousel = React.forwardRef<HTMLDivElement, ToneCarouselProps>(
  function ToneCarousel(
    {
      children,
      index: controlledIndex,
      defaultIndex = 0,
      onIndexChange,
      loop = false,
      autoPlay = false,
      autoPlayInterval = 4500,
      slidesPerView = 1,
      gap = 12,
      align = "start",
      showArrows = true,
      showIndicators = true,
      indicatorsPlacement = "below",
      locale: localeProp,
      "aria-label": ariaLabelProp,
      className = "",
      viewportClassName = "",
      style,
      ...rest
    },
    ref
  ) {
    const carouselId = React.useId();
    const isZh = useToneLocale(localeProp) === "zh";
    const reduced = useReducedMotion();

    const slides = React.useMemo(
      () => React.Children.toArray(children).filter(Boolean),
      [children]
    );
    const slideCount = slides.length;
    const safePerView = Math.max(1, slidesPerView);
    const maxIndex = Math.max(0, slideCount - Math.floor(safePerView));

    const isControlled = controlledIndex !== undefined;
    const [uncontrolledIdx, setUncontrolledIdx] = React.useState(() =>
      Math.max(0, Math.min(maxIndex, defaultIndex))
    );
    const activeIndex = Math.max(
      0,
      Math.min(maxIndex, isControlled ? controlledIndex : uncontrolledIdx)
    );

    const trackRef = React.useRef<HTMLDivElement | null>(null);
    const slideRefs = React.useRef<Array<HTMLDivElement | null>>([]);
    const dotRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
    const scrollRafRef = React.useRef<number | null>(null);
    const pausedRef = React.useRef(false);
    const isSyncingFromPropRef = React.useRef(false);

    const setActiveIndex = React.useCallback(
      (next: number) => {
        const clamped = Math.max(0, Math.min(maxIndex, next));
        if (!isControlled) setUncontrolledIdx(clamped);
        onIndexChange?.(clamped);
      },
      [maxIndex, isControlled, onIndexChange]
    );

    const scrollToSlide = React.useCallback(
      (targetIdx: number, behaviorOverride?: ScrollBehavior) => {
        if (slideCount === 0) return;
        let resolved = targetIdx;
        if (loop) {
          const span = maxIndex + 1;
          resolved = ((targetIdx % span) + span) % span;
        } else {
          resolved = Math.max(0, Math.min(maxIndex, targetIdx));
        }

        const track = trackRef.current;
        const slideEl = slideRefs.current[resolved];
        if (track && slideEl) {
          const targetLeft =
            align === "center"
              ? slideEl.offsetLeft - (track.clientWidth - slideEl.clientWidth) / 2
              : slideEl.offsetLeft;
          track.scrollTo({
            left: Math.max(0, targetLeft),
            behavior: behaviorOverride ?? (reduced ? "auto" : "smooth"),
          });
        }
        setActiveIndex(resolved);
      },
      [slideCount, loop, maxIndex, align, reduced, setActiveIndex]
    );

    // Sync controlled index changes to scroll position
    React.useEffect(() => {
      if (!isControlled) return;
      isSyncingFromPropRef.current = true;
      const track = trackRef.current;
      const slideEl = slideRefs.current[activeIndex];
      if (track && slideEl) {
        const targetLeft =
          align === "center"
            ? slideEl.offsetLeft - (track.clientWidth - slideEl.clientWidth) / 2
            : slideEl.offsetLeft;
        if (Math.abs(track.scrollLeft - Math.max(0, targetLeft)) > 4) {
          track.scrollTo({
            left: Math.max(0, targetLeft),
            behavior: reduced ? "auto" : "smooth",
          });
        }
      }
      const timer = window.setTimeout(() => {
        isSyncingFromPropRef.current = false;
      }, 260);
      return () => window.clearTimeout(timer);
    }, [isControlled, activeIndex, align, reduced]);

    // Scroll position -> active index sync
    const handleScroll = () => {
      if (isSyncingFromPropRef.current) return;
      if (scrollRafRef.current !== null) return;
      scrollRafRef.current = window.requestAnimationFrame(() => {
        scrollRafRef.current = null;
        const track = trackRef.current;
        if (!track) return;
        const anchorX =
          align === "center" ? track.scrollLeft + track.clientWidth / 2 : track.scrollLeft;

        let nearestIdx = 0;
        let nearestDist = Infinity;
        for (let i = 0; i <= maxIndex; i += 1) {
          const el = slideRefs.current[i];
          if (!el) continue;
          const elAnchor = align === "center" ? el.offsetLeft + el.clientWidth / 2 : el.offsetLeft;
          const dist = Math.abs(elAnchor - anchorX);
          if (dist < nearestDist) {
            nearestDist = dist;
            nearestIdx = i;
          }
        }
        if (nearestIdx !== activeIndex) {
          setActiveIndex(nearestIdx);
        }
      });
    };

    React.useEffect(() => {
      return () => {
        if (scrollRafRef.current !== null) window.cancelAnimationFrame(scrollRafRef.current);
      };
    }, []);

    // Reduced-motion-safe & interaction-aware autoplay
    React.useEffect(() => {
      if (!autoPlay || reduced || maxIndex <= 0) return;
      const safeMs = Math.max(1200, autoPlayInterval);
      const timer = window.setInterval(() => {
        if (pausedRef.current || (typeof document !== "undefined" && document.hidden)) return;
        const nextIdx = activeIndex >= maxIndex ? 0 : activeIndex + 1;
        scrollToSlide(nextIdx);
      }, safeMs);
      return () => window.clearInterval(timer);
    }, [autoPlay, reduced, maxIndex, autoPlayInterval, activeIndex, scrollToSlide]);

    const canPrev = maxIndex > 0 && (loop || activeIndex > 0);
    const canNext = maxIndex > 0 && (loop || activeIndex < maxIndex);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (maxIndex <= 0) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (canPrev) {
          triggerToneHaptic("selection");
          scrollToSlide(activeIndex - 1);
        }
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        if (canNext) {
          triggerToneHaptic("selection");
          scrollToSlide(activeIndex + 1);
        }
      } else if (e.key === "Home") {
        e.preventDefault();
        triggerToneHaptic("selection");
        scrollToSlide(0);
      } else if (e.key === "End") {
        e.preventDefault();
        triggerToneHaptic("selection");
        scrollToSlide(maxIndex);
      }
    };

    const slideWidthStyle =
      safePerView === 1
        ? "100%"
        : `calc((100% - ${gap * (safePerView - 1)}px) / ${safePerView})`;

    const indicatorSpring = reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY;

    const indicatorDots = showIndicators && maxIndex > 0 && (
      <LayoutGroup id={carouselId}>
        <div
          role="group"
          aria-label={isZh ? "轮播分页" : "Carousel slides"}
          data-tone-glass-host={indicatorsPlacement === "overlay" ? "" : undefined}
          className={toneCn(
            "inline-flex items-center gap-0.5",
            indicatorsPlacement === "overlay" &&
              "tone-glass-floating relative overflow-visible rounded-[var(--tone-radius-md)] border px-1.5 py-0.5"
          )}
        >
          {Array.from({ length: maxIndex + 1 }, (_, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={idx}
                ref={(el) => {
                  dotRefs.current[idx] = el;
                }}
                type="button"
                tabIndex={active ? 0 : -1}
                aria-current={active ? "true" : undefined}
                aria-label={isZh ? `切换到第 ${idx + 1} 张` : `Go to slide ${idx + 1}`}
                onKeyDown={(e) => {
                  const total = maxIndex + 1;
                  let target: number | null = null;
                  if (e.key === "ArrowLeft") {
                    target = loop ? (idx - 1 + total) % total : Math.max(0, idx - 1);
                  } else if (e.key === "ArrowRight") {
                    target = loop ? (idx + 1) % total : Math.min(maxIndex, idx + 1);
                  } else if (e.key === "Home") {
                    target = 0;
                  } else if (e.key === "End") {
                    target = maxIndex;
                  }
                  if (target !== null) {
                    e.preventDefault();
                    e.stopPropagation();
                    triggerToneHaptic("selection");
                    scrollToSlide(target);
                    dotRefs.current[target]?.focus();
                  }
                }}
                onClick={() => {
                  triggerToneHaptic("selection");
                  scrollToSlide(idx);
                }}
                className="tone-focus group inline-flex h-7 min-w-[28px] cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] px-1"
              >
                <motion.span
                  layout={!reduced}
                  transition={indicatorSpring}
                  className={toneCn(
                    "relative block h-1.5 rounded-full transition-colors duration-[var(--tone-dur-micro)]",
                    active
                      ? "w-5 bg-transparent"
                      : "w-1.5 bg-[var(--tone-border-strong)] group-hover:bg-[var(--tone-ink-muted)]"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId={`${carouselId}-dot`}
                      transition={indicatorSpring}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full bg-[var(--tone-primary)]"
                    />
                  )}
                </motion.span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>
    );

    return (
      <div
        ref={ref}
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabelProp ?? (isZh ? "轮播内容" : "Carousel")}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
        }}
        onFocusCapture={() => {
          pausedRef.current = true;
        }}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            pausedRef.current = false;
          }
        }}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn("tone-focus relative min-w-0 outline-none", className)}
        {...rest}
      >
        <div className="relative overflow-hidden rounded-[var(--tone-radius-xl)]">
          <div
            ref={trackRef}
            onScroll={handleScroll}
            style={{ gap: `${gap}px` }}
            className={toneCn(
              "tone-no-scrollbar flex snap-x snap-mandatory overflow-x-auto",
              !reduced && "scroll-smooth",
              viewportClassName
            )}
          >
            {slides.map((child, idx) => (
              <div
                key={idx}
                ref={(el) => {
                  slideRefs.current[idx] = el;
                }}
                role="group"
                aria-roledescription="slide"
                aria-label={
                  isZh ? `第 ${idx + 1} 张，共 ${slideCount} 张` : `${idx + 1} of ${slideCount}`
                }
                style={{ width: slideWidthStyle }}
                className={toneCn(
                  "min-w-0 shrink-0",
                  align === "center" ? "snap-center" : "snap-start"
                )}
              >
                {child}
              </div>
            ))}
          </div>

          {showArrows && maxIndex > 0 && (
            <>
              <div
                className={toneCn(
                  "absolute top-1/2 left-3 z-10 -translate-y-1/2 transition-opacity duration-[var(--tone-dur-micro)]",
                  !canPrev && "pointer-events-none opacity-0"
                )}
              >
                <button
                  type="button"
                  disabled={!canPrev}
                  onClick={() => {
                    triggerToneHaptic("selection");
                    scrollToSlide(activeIndex - 1);
                  }}
                  aria-label={isZh ? "上一张" : "Previous slide"}
                  data-tone-glass-host=""
                  data-tone-glass-surface="true"
                  className="tone-glass-lens tone-pressable tone-focus relative inline-flex h-9 w-9 cursor-pointer items-center justify-center overflow-visible rounded-[var(--tone-radius-md)] border text-[var(--tone-ink)]"
                >
                  <ChevronLeft size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </button>
              </div>
              <div
                className={toneCn(
                  "absolute top-1/2 right-3 z-10 -translate-y-1/2 transition-opacity duration-[var(--tone-dur-micro)]",
                  !canNext && "pointer-events-none opacity-0"
                )}
              >
                <button
                  type="button"
                  disabled={!canNext}
                  onClick={() => {
                    triggerToneHaptic("selection");
                    scrollToSlide(activeIndex + 1);
                  }}
                  aria-label={isZh ? "下一张" : "Next slide"}
                  data-tone-glass-host=""
                  data-tone-glass-surface="true"
                  className="tone-glass-lens tone-pressable tone-focus relative inline-flex h-9 w-9 cursor-pointer items-center justify-center overflow-visible rounded-[var(--tone-radius-md)] border text-[var(--tone-ink)]"
                >
                  <ChevronRight size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </button>
              </div>
            </>
          )}

          {indicatorsPlacement === "overlay" && indicatorDots && (
            <div className="pointer-events-none absolute inset-x-0 bottom-3 z-10 flex justify-center">
              <div className="pointer-events-auto">{indicatorDots}</div>
            </div>
          )}
        </div>

        {indicatorsPlacement === "below" && indicatorDots && (
          <div className="mt-2.5 flex justify-center">{indicatorDots}</div>
        )}
      </div>
    );
  }
);

ToneCarousel.displayName = "ToneCarousel";

export const Carousel = ToneCarousel;
export const CarouselSlide = ToneCarouselSlide;
export type CarouselProps = ToneCarouselProps;
export type CarouselSlideProps = ToneCarouselSlideProps;
