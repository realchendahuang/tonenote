"use client";

import { useGesture } from "@use-gesture/react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  MoveHorizontal,
  RotateCw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { animate, AnimatePresence, motion, useMotionValue, useTransform } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { sanitizeToneSafeHref, type ToneLocale, triggerToneSound } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import {
  resolveToneTransition,
  TONE_DURATIONS,
  TONE_EASE_OUT,
  TONE_ENTER_TRANSITION,
  TONE_EXIT_TRANSITION,
  TONE_SPRING_FLUID,
} from "../motion-tokens";
import { TonePortal, useDialogA11y } from "../portal";
import {
  isImeComposing,
  isToneEditableTarget,
  ToneGlassSurfaceProvider,
  triggerToneHaptic,
  useToneLocale,
  useToneMotionMode,
} from "../runtime";

/* ==========================================================================
 * 1. ToneLightbox — Fullscreen Portal Image Lightbox with Overlay Glass Capsule
 * ========================================================================== */

export interface ToneLightboxItem {
  src: string;
  alt?: string;
  title?: string;
  caption?: string;
  thumbnail?: string;
  downloadUrl?: string;
  downloadName?: string;
}

export interface ToneLightboxProps {
  open: boolean;
  onClose: () => void;
  items: ReadonlyArray<ToneLightboxItem>;
  /** Controlled active slide index. */
  index?: number;
  /** Uncontrolled initial slide index (default `0`). */
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  /** Wrap around from last item to first and vice versa (default `true`). */
  loop?: boolean;
  /** Show bottom thumbnail strip when `items.length > 1` (default `true`). */
  showThumbnails?: boolean;
  /** Show download button in the floating overlay glass capsule (default `true`). */
  allowDownload?: boolean;
  onDownload?: (item: ToneLightboxItem, index: number) => void;
  closeOnBackdropClick?: boolean;
  locale?: ToneLocale;
  className?: string;
}

const LIGHTBOX_MIN_ZOOM = 0.5;
const LIGHTBOX_MAX_ZOOM = 4;
const LIGHTBOX_ZOOM_STEP = 0.25;

/**
 * Fullscreen image viewer rendered through `TonePortal` with a non-blurred deep dark semantic scrim,
 * keyboard navigation (`←`/`→`/`Esc`/`+`/`-`/`0`/`R`), drag-to-pan zoom, and a single-pass
 * `.tone-glass-floating` control capsule + thumbnail rail.
 */
export function ToneLightbox({
  open,
  onClose,
  items,
  index: controlledIndex,
  defaultIndex = 0,
  onIndexChange,
  loop = true,
  showThumbnails = true,
  allowDownload = true,
  onDownload,
  closeOnBackdropClick = true,
  locale: localeProp,
  className = "",
}: ToneLightboxProps) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const { zIndex, isTop } = useDialogA11y(open, panelRef, onClose, {
    closeOnEscape: true,
    lockScroll: true,
    restoreFocus: true,
  });

  const isControlled = controlledIndex !== undefined;
  const [uncontrolledIdx, setUncontrolledIdx] = React.useState(defaultIndex);
  const rawIdx = isControlled ? controlledIndex : uncontrolledIdx;
  const safeIdx = items.length > 0 ? Math.max(0, Math.min(items.length - 1, rawIdx)) : 0;
  const currentItem = items[safeIdx];

  const [zoom, setZoom] = React.useState(1);
  const [rotation, setRotation] = React.useState(0);
  const [pan, setPan] = React.useState({ x: 0, y: 0 });
  const [panning, setPanning] = React.useState(false);
  const [pinching, setPinching] = React.useState(false);
  const [slideDir, setSlideDir] = React.useState<1 | -1 | 0>(0);

  const swipeAxisRef = React.useRef<"x" | "y" | null>(null);
  const dismissY = useMotionValue(0);
  const swipeX = useMotionValue(0);
  const backdropDragOpacity = useTransform(dismissY, [0, 260], [1, 0.28]);
  const dismissScale = useTransform(dismissY, [0, 260], [1, 0.88]);

  const hasMultiple = items.length > 1;
  const canPrev = hasMultiple && (loop || safeIdx > 0);
  const canNext = hasMultiple && (loop || safeIdx < items.length - 1);

  const resetTransform = React.useCallback(() => {
    setZoom(1);
    setRotation(0);
    setPan({ x: 0, y: 0 });
    dismissY.set(0);
    swipeX.set(0);
    swipeAxisRef.current = null;
  }, [dismissY, swipeX]);

  React.useEffect(() => {
    resetTransform();
  }, [safeIdx, open, resetTransform]);

  React.useEffect(() => {
    if (!open) setSlideDir(0);
  }, [open]);

  const goTo = React.useCallback(
    (next: number, explicitDir?: 1 | -1) => {
      if (items.length === 0) return;
      let target = next;
      if (loop) {
        target = ((next % items.length) + items.length) % items.length;
      } else {
        target = Math.max(0, Math.min(items.length - 1, next));
      }
      if (target === safeIdx) return;
      const inferredDir: 1 | -1 = explicitDir ?? (next > safeIdx ? 1 : -1);
      setSlideDir(inferredDir);
      triggerToneHaptic("selection");
      triggerToneSound("tick");
      if (!isControlled) setUncontrolledIdx(target);
      onIndexChange?.(target);
    },
    [items.length, loop, safeIdx, isControlled, onIndexChange]
  );

  const springFluidTx = resolveToneTransition(TONE_SPRING_FLUID, motionMode);
  const backdropEnterTx = resolveToneTransition(
    { duration: TONE_DURATIONS.surface, ease: TONE_EASE_OUT },
    motionMode
  );
  const backdropExitTx = resolveToneTransition(TONE_EXIT_TRANSITION, motionMode);
  const slideEnterTx = resolveToneTransition(TONE_ENTER_TRANSITION, motionMode);
  const slideExitTx = resolveToneTransition(TONE_EXIT_TRANSITION, motionMode);

  const bindGestures = useGesture(
    {
      onDrag: ({
        active,
        movement: [mx, my],
        offset: [ox, oy],
        velocity: [vx, vy],
        direction: [dx, dy],
        event,
      }) => {
        event.stopPropagation();
        if (zoom > 1) {
          setPanning(active);
          setPan({ x: ox, y: oy });
          return;
        }
        if (reduced) return;

        if (active) {
          if (!swipeAxisRef.current) {
            if (Math.abs(mx) > 6 || Math.abs(my) > 6) {
              swipeAxisRef.current = hasMultiple && Math.abs(mx) >= Math.abs(my) ? "x" : "y";
            } else {
              return;
            }
          }
          if (swipeAxisRef.current === "x") {
            const resisted = (mx > 0 && !canPrev) || (mx < 0 && !canNext) ? mx * 0.25 : mx;
            swipeX.set(resisted);
          } else {
            dismissY.set(Math.max(0, my));
          }
          return;
        }

        const axis = swipeAxisRef.current;
        swipeAxisRef.current = null;
        if (axis === "y") {
          const shouldClose = closeOnBackdropClick && (my > 96 || (vy > 0.55 && dy > 0 && my > 24));
          if (shouldClose) {
            triggerToneHaptic("impact-light");
            onClose();
          } else {
            void animate(dismissY, 0, springFluidTx);
          }
        } else if (axis === "x") {
          if ((mx < -64 || (vx > 0.45 && dx < 0 && mx < -16)) && canNext) {
            swipeX.set(0);
            goTo(safeIdx + 1, 1);
          } else if ((mx > 64 || (vx > 0.45 && dx > 0 && mx > 16)) && canPrev) {
            swipeX.set(0);
            goTo(safeIdx - 1, -1);
          } else {
            void animate(swipeX, 0, springFluidTx);
          }
        }
      },
      onPinch: ({ active, offset: [scale], event }) => {
        event.stopPropagation();
        setPinching(active);
        const clamped =
          Math.round(Math.min(LIGHTBOX_MAX_ZOOM, Math.max(LIGHTBOX_MIN_ZOOM, scale)) * 100) / 100;
        setZoom(clamped);
        if (clamped <= 1) setPan({ x: 0, y: 0 });
      },
    },
    {
      drag: {
        from: () => (zoom > 1 ? [pan.x, pan.y] : [0, 0]),
        filterTaps: true,
      },
      pinch: {
        scaleBounds: { min: LIGHTBOX_MIN_ZOOM, max: LIGHTBOX_MAX_ZOOM },
        from: () => [zoom, 0],
      },
    }
  );

  const stepZoom = React.useCallback((delta: number) => {
    setZoom((prev) => {
      const next =
        Math.round(Math.min(LIGHTBOX_MAX_ZOOM, Math.max(LIGHTBOX_MIN_ZOOM, prev + delta)) * 100) /
        100;
      if (next <= 1) setPan({ x: 0, y: 0 });
      return next;
    });
  }, []);

  const rotateRight = React.useCallback(() => {
    triggerToneHaptic("selection");
    setRotation((prev) => prev + 90);
  }, []);

  const handleDownload = React.useCallback(() => {
    if (!currentItem) return;
    triggerToneHaptic("selection");
    if (onDownload) {
      onDownload(currentItem, safeIdx);
      return;
    }
    if (typeof document === "undefined") return;
    const safeUrl = sanitizeToneSafeHref(currentItem.downloadUrl ?? currentItem.src, {
      forDownload: true,
    });
    if (!safeUrl) return;
    const link = document.createElement("a");
    link.href = safeUrl;
    link.download = currentItem.downloadName ?? currentItem.title ?? `image-${safeIdx + 1}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }, [currentItem, onDownload, safeIdx]);

  React.useEffect(() => {
    if (!open || !isTop) return;
    const onKeyDown = (e: KeyboardEvent) => {
      // Never hijack browser shortcuts, IME composition, or editable targets.
      if (e.defaultPrevented || isImeComposing(e) || e.metaKey || e.ctrlKey || e.altKey) return;
      if (isToneEditableTarget(e.target)) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goTo(safeIdx - 1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goTo(safeIdx + 1);
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        stepZoom(LIGHTBOX_ZOOM_STEP);
      } else if (e.key === "-") {
        e.preventDefault();
        stepZoom(-LIGHTBOX_ZOOM_STEP);
      } else if (e.key === "0") {
        e.preventDefault();
        resetTransform();
      } else if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        rotateRight();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, isTop, goTo, safeIdx, stepZoom, resetTransform, rotateRight]);

  return (
    <TonePortal viewport>
      <AnimatePresence>
        {open && currentItem && (
          <motion.div
            key="tone-lightbox-backdrop"
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label={
              currentItem.title ?? currentItem.alt ?? (isZh ? "图片预览" : "Image lightbox")
            }
            data-tone-mode="dark"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: backdropExitTx,
            }}
            transition={backdropEnterTx}
            onClick={closeOnBackdropClick ? onClose : undefined}
            style={{
              zIndex,
              fontFamily: "var(--tone-font-sans)",
            }}
            className={toneCn(
              "dark fixed inset-0 flex flex-col justify-between outline-none select-none focus-visible:shadow-[var(--tone-shadow-focus)]",
              className
            )}
          >
            {/* Drag-coupled backdrop layer so enter/exit opacity never conflicts with dismissY MotionValue */}
            <motion.div
              aria-hidden="true"
              style={{
                opacity: reduced ? 1 : backdropDragOpacity,
                backgroundColor: "color-mix(in srgb, var(--tone-bg) 92%, transparent)",
              }}
              className="tone-modal-scrim pointer-events-none fixed inset-0 -z-10"
            />
            {/* Top header bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex shrink-0 items-center justify-between gap-3 px-4 pt-[max(14px,var(--tone-safe-top))] pb-2"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                {hasMultiple && (
                  <span
                    data-tone-glass-radius="pill"
                    className="tone-glass-floating tone-tabular inline-flex items-center rounded-[var(--tone-radius-pill)] border px-2.5 py-0.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]"
                  >
                    {safeIdx + 1} / {items.length}
                  </span>
                )}
                {(currentItem.title || currentItem.caption) && (
                  <div className="min-w-0">
                    {currentItem.title && (
                      <div className="truncate text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                        {currentItem.title}
                      </div>
                    )}
                    {currentItem.caption && (
                      <div className="truncate text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                        {currentItem.caption}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <button
                type="button"
                data-slot="lightbox-close"
                onClick={onClose}
                aria-label={isZh ? "关闭预览" : "Close lightbox"}
                data-tone-glass-host=""
                data-tone-glass-surface="true"
                className="tone-glass-floating tone-pressable tone-press-icon tone-focus tone-touch-target relative inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center overflow-visible rounded-full border text-[var(--tone-ink)]"
              >
                <X size={16} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </div>

            {/* Center media canvas */}
            <div
              onClick={(e) => {
                if (e.target === e.currentTarget && closeOnBackdropClick) onClose();
              }}
              onWheel={(e) => {
                if (Math.abs(e.deltaY) < 4) return;
                stepZoom(e.deltaY < 0 ? LIGHTBOX_ZOOM_STEP : -LIGHTBOX_ZOOM_STEP);
              }}
              className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-4 py-2 sm:px-14"
            >
              {canPrev && (
                <div className="absolute left-3 z-20 sm:left-5">
                  <button
                    type="button"
                    data-slot="lightbox-prev"
                    onClick={(e) => {
                      e.stopPropagation();
                      goTo(safeIdx - 1);
                    }}
                    aria-label={isZh ? "上一张" : "Previous image"}
                    data-tone-glass-host=""
                    data-tone-glass-surface="true"
                    className="tone-glass-floating tone-pressable tone-press-icon tone-focus tone-touch-target relative inline-flex h-10 w-10 cursor-pointer items-center justify-center overflow-visible rounded-full border text-[var(--tone-ink)]"
                  >
                    <ChevronLeft
                      size={18}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      className="tone-rtl-flip"
                    />
                  </button>
                </div>
              )}

              <div
                {...bindGestures()}
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-full max-w-full touch-none items-center justify-center"
              >
                <motion.div
                  style={
                    reduced
                      ? undefined
                      : {
                          x: swipeX,
                          y: dismissY,
                          scale: dismissScale,
                        }
                  }
                  className="flex max-h-full max-w-full items-center justify-center"
                >
                  <AnimatePresence mode="popLayout" initial={false} custom={slideDir}>
                    <motion.div
                      key={`${safeIdx}-${currentItem.src}`}
                      custom={slideDir}
                      variants={{
                        enter: (dir: 1 | -1 | 0) =>
                          reduced
                            ? { opacity: 0 }
                            : dir === 0
                              ? { opacity: 0, scale: 0.96 }
                              : { opacity: 0, x: dir * 28 },
                        center: { opacity: 1, x: 0, scale: 1 },
                        exit: (dir: 1 | -1 | 0) =>
                          reduced
                            ? { opacity: 0, transition: slideExitTx }
                            : dir === 0
                              ? { opacity: 0, scale: 0.97, transition: slideExitTx }
                              : { opacity: 0, x: -dir * 28, transition: slideExitTx },
                      }}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={slideEnterTx}
                      className="flex items-center justify-center"
                    >
                      <motion.img
                        src={currentItem.src}
                        alt={currentItem.alt ?? currentItem.title ?? ""}
                        draggable={false}
                        animate={{
                          scale: zoom,
                          rotate: rotation,
                          x: pan.x,
                          y: pan.y,
                        }}
                        transition={panning || pinching ? { duration: 0 } : springFluidTx}
                        onDoubleClick={(e) => {
                          e.stopPropagation();
                          if (zoom > 1) {
                            resetTransform();
                          } else {
                            setZoom(2);
                          }
                        }}
                        onDragStart={(e) => e.preventDefault()}
                        className={toneCn(
                          "max-h-[72vh] max-w-[90vw] touch-none rounded-[var(--tone-radius-lg)] object-contain shadow-[var(--tone-shadow-lg)] select-none",
                          zoom > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"
                        )}
                      />
                    </motion.div>
                  </AnimatePresence>
                </motion.div>
              </div>

              {canNext && (
                <div className="absolute right-3 z-20 sm:right-5">
                  <button
                    type="button"
                    data-slot="lightbox-next"
                    onClick={(e) => {
                      e.stopPropagation();
                      goTo(safeIdx + 1);
                    }}
                    aria-label={isZh ? "下一张" : "Next image"}
                    data-tone-glass-host=""
                    data-tone-glass-surface="true"
                    className="tone-glass-floating tone-pressable tone-press-icon tone-focus tone-touch-target relative inline-flex h-10 w-10 cursor-pointer items-center justify-center overflow-visible rounded-full border text-[var(--tone-ink)]"
                  >
                    <ChevronRight
                      size={18}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      className="tone-rtl-flip"
                    />
                  </button>
                </div>
              )}
            </div>

            {/* Bottom floating overlay glass control capsule + thumbnail strip */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex shrink-0 flex-col items-center gap-2.5 px-4 pt-2 pb-[max(16px,var(--tone-safe-bottom))]"
            >
              <ToneGlassSurfaceProvider tier="floating">
                <div
                  role="toolbar"
                  aria-label={isZh ? "图片控制栏" : "Image controls"}
                  data-tone-glass-host=""
                  data-tone-glass-surface="true"
                  data-tone-glass-radius="pill"
                  className="tone-glass-floating relative inline-flex items-center gap-0.5 overflow-visible rounded-[var(--tone-radius-pill)] border p-1.5 text-[var(--tone-ink)]"
                >
                  {hasMultiple && (
                    <>
                      <button
                        type="button"
                        data-slot="lightbox-action"
                        disabled={!canPrev}
                        onClick={() => goTo(safeIdx - 1)}
                        aria-label={isZh ? "上一张" : "Previous"}
                        className="tone-focus tone-touch-target inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)] disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <ChevronLeft
                          size={15}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                          className="tone-rtl-flip"
                        />
                      </button>
                      <button
                        type="button"
                        data-slot="lightbox-action"
                        disabled={!canNext}
                        onClick={() => goTo(safeIdx + 1)}
                        aria-label={isZh ? "下一张" : "Next"}
                        className="tone-focus tone-touch-target inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)] disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <ChevronRight
                          size={15}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                          className="tone-rtl-flip"
                        />
                      </button>
                      <span aria-hidden="true" className="mx-1 h-4 w-px bg-[var(--tone-border)]" />
                    </>
                  )}

                  <button
                    type="button"
                    data-slot="lightbox-action"
                    disabled={zoom <= LIGHTBOX_MIN_ZOOM}
                    onClick={() => stepZoom(-LIGHTBOX_ZOOM_STEP)}
                    aria-label={isZh ? "缩小" : "Zoom out"}
                    className="tone-focus tone-touch-target inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ZoomOut size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </button>

                  <button
                    type="button"
                    data-slot="lightbox-action"
                    onClick={resetTransform}
                    aria-label={isZh ? "重置 1:1 比例" : "Reset zoom to 1:1"}
                    className="tone-focus tone-touch-target tone-tabular inline-flex h-8 min-w-[52px] cursor-pointer items-center justify-center rounded-[var(--tone-radius-pill)] px-2 text-[length:var(--tone-text-sm)] font-medium transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)]"
                  >
                    {zoom === 1 && rotation % 360 === 0 ? "1:1" : `${Math.round(zoom * 100)}%`}
                  </button>

                  <button
                    type="button"
                    data-slot="lightbox-action"
                    disabled={zoom >= LIGHTBOX_MAX_ZOOM}
                    onClick={() => stepZoom(LIGHTBOX_ZOOM_STEP)}
                    aria-label={isZh ? "放大" : "Zoom in"}
                    className="tone-focus tone-touch-target inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ZoomIn size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </button>

                  <span aria-hidden="true" className="mx-1 h-4 w-px bg-[var(--tone-border)]" />

                  <button
                    type="button"
                    data-slot="lightbox-action"
                    onClick={rotateRight}
                    aria-label={isZh ? "顺时针旋转 90°" : "Rotate 90 degrees"}
                    className="tone-focus tone-touch-target inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)]"
                  >
                    <RotateCw size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </button>

                  {allowDownload && (
                    <button
                      type="button"
                      data-slot="lightbox-action"
                      onClick={handleDownload}
                      aria-label={isZh ? "下载原图" : "Download image"}
                      className="tone-focus tone-touch-target inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)]"
                    >
                      <Download size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </button>
                  )}
                </div>
              </ToneGlassSurfaceProvider>

              {showThumbnails && hasMultiple && (
                <div
                  role="group"
                  aria-label={isZh ? "缩略图列表" : "Thumbnails"}
                  className="tone-no-scrollbar flex max-w-full items-center gap-1.5 overflow-x-auto px-2 py-0.5"
                >
                  {items.map((item, idx) => {
                    const active = idx === safeIdx;
                    return (
                      <button
                        key={`${idx}-${item.src}`}
                        type="button"
                        data-slot="lightbox-thumb"
                        tabIndex={active ? 0 : -1}
                        aria-current={active ? "true" : undefined}
                        aria-label={
                          item.title ?? (isZh ? `第 ${idx + 1} 张图片` : `Image ${idx + 1}`)
                        }
                        onClick={() => goTo(idx)}
                        className={toneCn(
                          "tone-focus h-11 w-11 shrink-0 cursor-pointer overflow-hidden rounded-[var(--tone-radius-sm)] border transition-[opacity,border-color,transform] duration-[var(--tone-dur-micro)]",
                          active
                            ? "scale-105 border-[var(--tone-ink)] opacity-100"
                            : "border-[var(--tone-border)] opacity-55 hover:opacity-90"
                        )}
                      >
                        <img
                          src={item.thumbnail ?? item.src}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </TonePortal>
  );
}

/* ==========================================================================
 * 2. ToneImageCompare — Precision Hairline Before/After Drag Comparison
 * ========================================================================== */

export interface ToneImageCompareProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onChange"
> {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt?: string;
  afterAlt?: string;
  beforeLabel?: string;
  afterLabel?: string;
  /** Controlled split percentage (`0` to `100`). */
  value?: number;
  /** Uncontrolled initial split percentage (default `50`). */
  defaultValue?: number;
  onValueChange?: (percentage: number) => void;
  orientation?: "horizontal" | "vertical";
  /** Keyboard arrow increment step in percent (default `5`; hold Shift for `1`). */
  step?: number;
  /** CSS aspect-ratio value (default `"16 / 10"`). */
  aspectRatio?: string;
  locale?: ToneLocale;
}

function clampImageComparePct(val: number): number {
  if (!Number.isFinite(val)) return 50;
  return Math.round(Math.min(100, Math.max(0, val)) * 10) / 10;
}

/**
 * Precision Before/After image comparison slider with a 1px optical divider, tactile opaque handle,
 * pointer capture dragging, and full keyboard slider accessibility (`ArrowLeft`/`ArrowRight`/`Home`/`End`).
 */
export const ToneImageCompare = React.forwardRef<HTMLDivElement, ToneImageCompareProps>(
  function ToneImageCompare(
    {
      beforeSrc,
      afterSrc,
      beforeAlt,
      afterAlt,
      beforeLabel,
      afterLabel,
      value: controlledValue,
      defaultValue = 50,
      onValueChange,
      orientation = "horizontal",
      step = 5,
      aspectRatio = "16 / 10",
      locale: localeProp,
      className = "",
      style,
      ...rest
    },
    ref
  ) {
    const isZh = useToneLocale(localeProp) === "zh";
    const containerRef = React.useRef<HTMLDivElement | null>(null);
    const draggingRef = React.useRef(false);
    const [dragging, setDragging] = React.useState(false);

    const isControlled = controlledValue !== undefined;
    const [uncontrolledValue, setUncontrolledValue] = React.useState(() =>
      clampImageComparePct(defaultValue)
    );
    const position = clampImageComparePct(isControlled ? controlledValue : uncontrolledValue);

    const isVertical = orientation === "vertical";

    const commitPosition = React.useCallback(
      (next: number) => {
        const clamped = clampImageComparePct(next);
        if (!isControlled) setUncontrolledValue(clamped);
        onValueChange?.(clamped);
      },
      [isControlled, onValueChange]
    );

    const updateFromPointer = React.useCallback(
      (clientX: number, clientY: number) => {
        const el = containerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const raw = isVertical
          ? ((clientY - rect.top) / rect.height) * 100
          : ((clientX - rect.left) / rect.width) * 100;
        commitPosition(raw);
      },
      [isVertical, commitPosition]
    );

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      const delta = e.shiftKey ? 1 : step;
      if ((!isVertical && e.key === "ArrowLeft") || (isVertical && e.key === "ArrowUp")) {
        e.preventDefault();
        triggerToneHaptic("selection");
        commitPosition(position - delta);
      } else if ((!isVertical && e.key === "ArrowRight") || (isVertical && e.key === "ArrowDown")) {
        e.preventDefault();
        triggerToneHaptic("selection");
        commitPosition(position + delta);
      } else if (e.key === "Home") {
        e.preventDefault();
        triggerToneHaptic("selection");
        commitPosition(0);
      } else if (e.key === "End") {
        e.preventDefault();
        triggerToneHaptic("selection");
        commitPosition(100);
      }
    };

    const setContainerRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        containerRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref]
    );

    const clipPath = isVertical
      ? `inset(0 0 ${100 - position}% 0)`
      : `inset(0 ${100 - position}% 0 0)`;

    return (
      <div
        ref={setContainerRef}
        onPointerDown={(e) => {
          if (e.pointerType === "mouse" && e.button !== 0) return;
          e.preventDefault();
          draggingRef.current = true;
          setDragging(true);
          try {
            e.currentTarget.setPointerCapture?.(e.pointerId);
          } catch {
            // Ignore synthetic pointer events
          }
          updateFromPointer(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (!draggingRef.current) return;
          updateFromPointer(e.clientX, e.clientY);
        }}
        onPointerUp={(e) => {
          if (!draggingRef.current) return;
          draggingRef.current = false;
          setDragging(false);
          try {
            if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
              e.currentTarget.releasePointerCapture?.(e.pointerId);
            }
          } catch {
            // Ignore synthetic pointer events
          }
        }}
        onPointerCancel={(e) => {
          if (!draggingRef.current) return;
          draggingRef.current = false;
          setDragging(false);
          try {
            if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
              e.currentTarget.releasePointerCapture?.(e.pointerId);
            }
          } catch {
            // Ignore synthetic pointer events
          }
        }}
        onDragStart={(e) => e.preventDefault()}
        style={{
          aspectRatio,
          fontFamily: "var(--tone-font-sans)",
          ...style,
        }}
        className={toneCn(
          "relative w-full touch-none overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] select-none",
          isVertical ? "cursor-ns-resize" : "cursor-ew-resize",
          className
        )}
        {...rest}
      >
        {/* After layer (full canvas underneath) */}
        <img
          src={afterSrc}
          alt={afterAlt ?? afterLabel ?? (isZh ? "对比后图片" : "After image")}
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {/* Before layer (clipped along active split axis) */}
        <img
          src={beforeSrc}
          alt={beforeAlt ?? beforeLabel ?? (isZh ? "对比前图片" : "Before image")}
          draggable={false}
          style={{ clipPath }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {/* Corner comparison labels (opaque paper chips — never layout glass) */}
        {beforeLabel && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2.5 py-0.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
          >
            {beforeLabel}
          </span>
        )}
        {afterLabel && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2.5 py-0.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
          >
            {afterLabel}
          </span>
        )}

        {/* Hairline split divider + accessible slider handle */}
        <div
          role="slider"
          tabIndex={0}
          aria-label={isZh ? "对比分割位置" : "Comparison split position"}
          aria-orientation={orientation}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${Math.round(position)}%`}
          onKeyDown={handleKeyDown}
          style={
            isVertical
              ? { top: `${position}%`, left: 0, right: 0 }
              : { left: `${position}%`, top: 0, bottom: 0 }
          }
          className={toneCn(
            "tone-focus tone-touch-target absolute z-10 flex items-center justify-center outline-none",
            isVertical ? "h-0 -translate-y-1/2" : "w-0 -translate-x-1/2"
          )}
        >
          <span
            aria-hidden="true"
            className={toneCn(
              "pointer-events-none bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-sm)]",
              isVertical ? "h-px w-full" : "h-full w-px"
            )}
          />
          <span
            aria-hidden="true"
            className={toneCn(
              "absolute inline-flex h-8 w-8 items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-md)] transition-transform duration-[var(--tone-dur-micro)]",
              dragging && "scale-110"
            )}
          >
            <MoveHorizontal
              size={14}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className={isVertical ? "rotate-90" : undefined}
            />
          </span>
        </div>
      </div>
    );
  }
);

ToneImageCompare.displayName = "ToneImageCompare";

export const Lightbox = ToneLightbox;
export type LightboxItem = ToneLightboxItem;
export type LightboxProps = ToneLightboxProps;

export const ImageCompare = ToneImageCompare;
export type ImageCompareProps = ToneImageCompareProps;
