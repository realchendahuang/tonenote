"use client";

import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { resolveToneLocaleDirection, type ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { resolveToneTransition, TONE_SPRING_SNAPPY } from "../motion-tokens";
import {
  isImeComposing,
  isToneEditableTarget,
  triggerToneHaptic,
  useToneLocale,
  useToneMotionMode,
} from "../runtime";

export interface ToneCarouselSlideProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

/**
 * Individual slide inside `ToneCarousel`. Optional — `ToneCarousel` automatically wraps
 * direct children into Embla slides if you pass plain elements.
 */
export const ToneCarouselSlide = React.forwardRef<HTMLDivElement, ToneCarouselSlideProps>(
  function ToneCarouselSlide({ className = "", children, ...rest }, ref) {
    return (
      <div
        ref={ref}
        role="group"
        aria-roledescription="slide"
        className={toneCn("min-w-0 shrink-0", className)}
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
  /** Show floating overlay glass prev/next arrows (default `true`). */
  showArrows?: boolean;
  /** Show bottom indicator dots (default `true`). */
  showIndicators?: boolean;
  /** Place indicators `"below"` the track or as an `"overlay"` glass capsule inside the bottom edge (default `"below"`). */
  indicatorsPlacement?: "below" | "overlay";
  locale?: ToneLocale;
  viewportClassName?: string;
}

/**
 * Touch-physics carousel powered by `embla-carousel-react` with high-contrast floating
 * prev/next controls, expanding indicator dots, RTL-aware `ArrowLeft`/`ArrowRight` navigation,
 * and WCAG 2.2.2 pause/play autoplay.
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
    const locale = useToneLocale(localeProp);
    const isZh = locale === "zh" || locale === "zh-tw";
    const isRtl = resolveToneLocaleDirection(locale) === "rtl";
    const motionMode = useToneMotionMode();
    const reduced = motionMode !== "normal";

    const slides = React.useMemo(
      () => React.Children.toArray(children).filter(Boolean),
      [children]
    );
    const slideCount = slides.length;
    const safePerView = Math.max(1, slidesPerView);
    const fallbackMaxIndex = Math.max(0, slideCount - Math.floor(safePerView));
    const [emblaSnapCount, setEmblaSnapCount] = React.useState<number | null>(null);
    const maxIndex = emblaSnapCount !== null ? Math.max(0, emblaSnapCount - 1) : fallbackMaxIndex;

    const isControlled = controlledIndex !== undefined;
    const [uncontrolledIdx, setUncontrolledIdx] = React.useState(() =>
      Math.max(0, Math.min(fallbackMaxIndex, defaultIndex))
    );
    const activeIndex = Math.max(
      0,
      Math.min(maxIndex, isControlled ? controlledIndex : uncontrolledIdx)
    );
    const [userPaused, setUserPaused] = React.useState(false);

    const [emblaRef, emblaApi] = useEmblaCarousel({
      loop,
      align,
      direction: isRtl ? "rtl" : "ltr",
      containScroll: loop ? false : "trimSnaps",
      startIndex: activeIndex,
      duration: reduced ? 0 : 24,
    });

    const dotRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
    const pausedRef = React.useRef(false);

    const setActiveIndex = React.useCallback(
      (next: number) => {
        const clamped = Math.max(0, Math.min(maxIndex, next));
        if (!isControlled) setUncontrolledIdx(clamped);
        onIndexChange?.(clamped);
      },
      [maxIndex, isControlled, onIndexChange]
    );

    // Sync Embla snap list & selection events -> React state
    React.useEffect(() => {
      if (!emblaApi) return;
      const syncSnaps = () => {
        const snaps = emblaApi.scrollSnapList().length;
        if (snaps > 0) setEmblaSnapCount(snaps);
      };
      const onSelect = () => {
        syncSnaps();
        const snap = emblaApi.selectedScrollSnap();
        setActiveIndex(snap);
      };
      syncSnaps();
      emblaApi.on("select", onSelect);
      emblaApi.on("reInit", onSelect);
      return () => {
        emblaApi.off("select", onSelect);
        emblaApi.off("reInit", onSelect);
      };
    }, [emblaApi, setActiveIndex]);

    // Sync controlled index -> Embla viewport
    React.useEffect(() => {
      if (!emblaApi || !isControlled) return;
      if (emblaApi.selectedScrollSnap() !== activeIndex) {
        emblaApi.scrollTo(activeIndex, reduced);
      }
    }, [emblaApi, isControlled, activeIndex, reduced]);

    const scrollToSlide = React.useCallback(
      (targetIdx: number) => {
        if (slideCount === 0) return;
        let resolved = targetIdx;
        if (loop) {
          const span = maxIndex + 1;
          resolved = ((targetIdx % span) + span) % span;
        } else {
          resolved = Math.max(0, Math.min(maxIndex, targetIdx));
        }
        if (emblaApi) {
          emblaApi.scrollTo(resolved, reduced);
        }
        setActiveIndex(resolved);
      },
      [slideCount, loop, maxIndex, emblaApi, reduced, setActiveIndex]
    );

    // Reduced-motion-safe & interaction-aware autoplay (with WCAG 2.2.2 user pause toggle)
    React.useEffect(() => {
      if (!autoPlay || userPaused || reduced || maxIndex <= 0) return;
      const safeMs = Math.max(1200, autoPlayInterval);
      const timer = window.setInterval(() => {
        if (pausedRef.current || (typeof document !== "undefined" && document.hidden)) return;
        if (!loop && activeIndex >= maxIndex) return;
        const nextIdx = activeIndex >= maxIndex ? 0 : activeIndex + 1;
        scrollToSlide(nextIdx);
      }, safeMs);
      return () => window.clearInterval(timer);
    }, [
      autoPlay,
      userPaused,
      reduced,
      loop,
      maxIndex,
      autoPlayInterval,
      activeIndex,
      scrollToSlide,
    ]);

    const canPrev = maxIndex > 0 && (loop || activeIndex > 0);
    const canNext = maxIndex > 0 && (loop || activeIndex < maxIndex);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (maxIndex <= 0 || isImeComposing(e) || isToneEditableTarget(e.target)) return;
      const prevKey = isRtl ? "ArrowRight" : "ArrowLeft";
      const nextKey = isRtl ? "ArrowLeft" : "ArrowRight";
      if (e.key === prevKey) {
        e.preventDefault();
        if (canPrev) {
          triggerToneHaptic("selection");
          scrollToSlide(activeIndex - 1);
        }
      } else if (e.key === nextKey) {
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
      safePerView === 1 ? "100%" : `calc((100% - ${gap * (safePerView - 1)}px) / ${safePerView})`;

    const indicatorSpring = resolveToneTransition(TONE_SPRING_SNAPPY, motionMode);

    const indicatorDots = showIndicators && maxIndex > 0 && (
      <LayoutGroup id={carouselId}>
        <div
          role="group"
          aria-label={isZh ? "轮播分页" : "Carousel slides"}
          data-tone-glass-host={indicatorsPlacement === "overlay" ? "" : undefined}
          data-tone-glass-surface={indicatorsPlacement === "overlay" ? "true" : undefined}
          data-tone-glass-radius={indicatorsPlacement === "overlay" ? "pill" : undefined}
          className={toneCn(
            "inline-flex items-center gap-0.5",
            indicatorsPlacement === "overlay" &&
              "tone-glass-floating relative overflow-visible rounded-[var(--tone-radius-pill)] border px-2 py-0.5"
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
                  if (isImeComposing(e)) return;
                  const total = maxIndex + 1;
                  const prevKey = isRtl ? "ArrowRight" : "ArrowLeft";
                  const nextKey = isRtl ? "ArrowLeft" : "ArrowRight";
                  let target: number | null = null;
                  if (e.key === prevKey) {
                    target = loop ? (idx - 1 + total) % total : Math.max(0, idx - 1);
                  } else if (e.key === nextKey) {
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
                className="tone-focus tone-pressable tone-press-icon tone-touch-target group inline-flex h-7 min-w-[28px] cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] px-1"
              >
                <motion.span
                  layout={!reduced}
                  transition={indicatorSpring}
                  className={toneCn(
                    "relative block h-1.5 rounded-[var(--tone-radius-pill)] transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]",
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
                      className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)]"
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
        <div className="relative overflow-hidden rounded-[var(--tone-radius-lg)]">
          <div ref={emblaRef} className={toneCn("overflow-hidden select-none", viewportClassName)}>
            <div style={{ gap: `${gap}px` }} className="flex touch-pan-y">
              {slides.map((child, idx) => (
                <div
                  key={React.isValidElement(child) && child.key !== null ? child.key : idx}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={
                    isZh ? `第 ${idx + 1} 张，共 ${slideCount} 张` : `${idx + 1} of ${slideCount}`
                  }
                  style={{ flex: `0 0 ${slideWidthStyle}` }}
                  className="min-w-0"
                >
                  {child}
                </div>
              ))}
            </div>
          </div>

          {showArrows && maxIndex > 0 && (
            <>
              <div
                className={toneCn(
                  "absolute top-1/2 start-3 z-10 -translate-y-1/2 transition-opacity duration-[var(--tone-dur-micro)]",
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
                  className="group/prev tone-glass-floating tone-pressable tone-press-icon tone-focus-inset tone-touch-target relative inline-flex h-9 w-9 cursor-pointer items-center justify-center overflow-visible rounded-full border text-[var(--tone-ink)] hover:border-[var(--tone-border-hover)]"
                >
                  <ChevronLeft
                    size={15}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className="tone-rtl-flip transition-[translate] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-spring-snappy)] motion-safe:group-hover/prev:-translate-x-0.5 rtl:motion-safe:group-hover/prev:translate-x-0.5"
                  />
                </button>
              </div>
              <div
                className={toneCn(
                  "absolute top-1/2 end-3 z-10 -translate-y-1/2 transition-opacity duration-[var(--tone-dur-micro)]",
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
                  className="tone-nudge-host tone-glass-floating tone-pressable tone-press-icon tone-focus-inset tone-touch-target relative inline-flex h-9 w-9 cursor-pointer items-center justify-center overflow-visible rounded-full border text-[var(--tone-ink)] hover:border-[var(--tone-border-hover)]"
                >
                  <ChevronRight
                    size={15}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className="tone-rtl-flip tone-nudge"
                  />
                </button>
              </div>
            </>
          )}

          {autoPlay && !reduced && maxIndex > 0 && (
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-pressed={userPaused}
              aria-label={
                userPaused
                  ? isZh
                    ? "恢复自动轮播"
                    : "Resume autoplay"
                  : isZh
                    ? "暂停自动轮播"
                    : "Pause autoplay"
              }
              data-tone-glass-host=""
              data-tone-glass-surface="true"
              className="tone-glass-floating tone-pressable tone-press-icon tone-focus-inset tone-touch-target absolute end-3 top-3 z-10 inline-flex h-8 w-8 cursor-pointer items-center justify-center overflow-visible rounded-full border text-[var(--tone-ink)] hover:border-[var(--tone-border-hover)]"
            >
              <span
                key={userPaused ? "play" : "pause"}
                className="tone-swap-in inline-flex items-center justify-center"
              >
                {userPaused ? (
                  <Play size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                ) : (
                  <Pause size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                )}
              </span>
            </button>
          )}

          {indicatorsPlacement === "overlay" && indicatorDots && (
            <div className="pointer-events-none absolute inset-x-0 bottom-3 z-10 flex justify-center">
              <div
                data-tone-glass-host=""
                data-tone-glass-surface="true"
                data-tone-glass-radius="pill"
                className="tone-glass-floating pointer-events-auto inline-flex items-center rounded-[var(--tone-radius-pill)] border px-2.5 py-1.5"
              >
                {indicatorDots}
              </div>
            </div>
          )}
        </div>

        <span aria-live="polite" className="sr-only">
          {isZh
            ? `当前第 ${activeIndex + 1} 张，共 ${maxIndex + 1} 页`
            : `Slide ${activeIndex + 1} of ${maxIndex + 1}`}
        </span>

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
