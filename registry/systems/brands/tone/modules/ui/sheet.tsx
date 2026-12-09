"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion, useDragControls } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { type ToneLocale, triggerToneSound } from "../format";
import { ToneGlassSurfaceContext } from "../glass";
import { TONE_ICON_STROKE } from "../icons";
import {
  TONE_EASE_DRAWER,
  TONE_EASE_OUT,
  TONE_REDUCED_TRANSITION,
  TONE_SPRING_FLUID,
} from "../motion-tokens";
import {
  TonePortal,
  TonePortalContext,
  triggerToneHaptic,
  useDialogA11y,
  useReducedMotion,
  useToneLocale,
} from "../portal";
import { ToneButton } from "./button";

let toneScaleBgCount = 0;

let toneScaleBgTarget: HTMLElement | null = null;

let toneScaleBgSaved: {
  transform: string;
  borderRadius: string;
  transformOrigin: string;
  transition: string;
  overflow: string;
} | null = null;

function acquireToneScaleBackground(protectedNode?: HTMLElement | null): boolean {
  if (typeof document === "undefined") return false;
  if (toneScaleBgCount === 0) {
    const candidate =
      document.querySelector<HTMLElement>("[data-tone-scale-root]") ??
      document.getElementById("root") ??
      (Array.from(document.body.children).find(
        (el) =>
          el instanceof HTMLElement &&
          !el.hasAttribute("data-tone-portal-layer") &&
          !el.hasAttribute("data-tone-portal-scope")
      ) as HTMLElement | undefined) ??
      null;
    if (!candidate) return false;
    // CSS Transforms §2: transforming an ancestor makes it the containing block for descendant
    // `position: fixed` overlays. Never scale an ancestor containing this sheet or any active modal.
    const containsProtected =
      Boolean(protectedNode && candidate.contains(protectedNode)) ||
      Boolean(
        candidate.querySelector(
          '[data-tone-portal-layer="true"] [aria-modal="true"], [data-tone-portal-layer="true"] [role="dialog"], [data-tone-portal-layer="true"] [role="alertdialog"]'
        )
      );
    if (containsProtected) return false;

    toneScaleBgTarget = candidate;
    toneScaleBgSaved = {
      transform: candidate.style.transform,
      borderRadius: candidate.style.borderRadius,
      transformOrigin: candidate.style.transformOrigin,
      transition: candidate.style.transition,
      overflow: candidate.style.overflow,
    };
    const scrollY = typeof window !== "undefined" ? Math.max(0, Math.round(window.scrollY)) : 0;
    candidate.style.transformOrigin = scrollY > 0 ? `center ${scrollY}px` : "center top";
    candidate.style.transition =
      "transform 320ms var(--tone-ease-drawer, cubic-bezier(0.32, 0.72, 0, 1)), border-radius 320ms var(--tone-ease-drawer, cubic-bezier(0.32, 0.72, 0, 1))";
    candidate.style.borderRadius = "var(--tone-radius-xl, 12px)";
    candidate.style.overflow = "clip";
    candidate.style.transform = "scale(0.97) translate3d(0, 8px, 0)";
  } else if (toneScaleBgTarget && protectedNode && toneScaleBgTarget.contains(protectedNode)) {
    return false;
  }
  toneScaleBgCount += 1;
  return true;
}

function releaseToneScaleBackground() {
  if (typeof document === "undefined") return;
  toneScaleBgCount = Math.max(0, toneScaleBgCount - 1);
  if (toneScaleBgCount === 0 && toneScaleBgTarget && toneScaleBgSaved) {
    const el = toneScaleBgTarget;
    const saved = toneScaleBgSaved;
    el.style.transform = saved.transform;
    el.style.borderRadius = saved.borderRadius;
    el.style.overflow = saved.overflow;
    el.style.transformOrigin = saved.transformOrigin;
    el.style.transition = saved.transition;
    toneScaleBgTarget = null;
    toneScaleBgSaved = null;
  }
}

export function ToneSheet({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  side = "right",
  snapPoints,
  defaultSnapPoint,
  activeSnapPoint,
  onSnapPointChange,
  scaleBackground = false,
  contained = false,
  role = "dialog",
  closeOnBackdropClick = true,
  closeOnEscape = true,
  closeDisabled = false,
  ariaDescribedby,
  "aria-describedby": ariaDescribedbyKebab,
  locale: localeProp,
  className = "",
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  side?: "right" | "left" | "bottom";
  snapPoints?: ReadonlyArray<number>;
  defaultSnapPoint?: number;
  activeSnapPoint?: number;
  onSnapPointChange?: (snap: number) => void;
  scaleBackground?: boolean;
  /** Render inside the nearest `relative` container instead of portaling to `document.body`. */
  contained?: boolean;
  role?: "dialog" | "alertdialog";
  closeOnBackdropClick?: boolean;
  closeOnEscape?: boolean;
  closeDisabled?: boolean;
  ariaDescribedby?: string;
  "aria-describedby"?: string;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const portalCtxContainer = React.useContext(TonePortalContext);
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const scrollBodyRef = React.useRef<HTMLDivElement | null>(null);
  const bodyTouchStartYRef = React.useRef<number | null>(null);
  const bodyDragHandedOffRef = React.useRef<boolean>(false);
  const dragControls = useDragControls();
  const reduced = useReducedMotion();
  const sheetId = React.useId();
  const titleId = title ? `${sheetId}-title` : undefined;
  const subtitleId = subtitle ? `${sheetId}-desc` : undefined;
  const resolvedDescribedBy =
    [ariaDescribedbyKebab, ariaDescribedby, subtitleId].filter(Boolean).join(" ") || undefined;
  const { zIndex } = useDialogA11y(open, panelRef, onClose, {
    closeOnEscape: closeOnEscape && !closeDisabled,
    lockScroll: !contained,
  });
  const isBottom = side === "bottom";

  const sortedSnaps = React.useMemo(() => {
    if (!isBottom || !snapPoints || snapPoints.length === 0) return [] as number[];
    return [...snapPoints]
      .filter((n) => Number.isFinite(n) && n > 0)
      .map((n) => Math.min(0.96, Math.max(0.2, n > 1 ? n / 100 : n)))
      .sort((a, b) => a - b);
  }, [isBottom, snapPoints]);

  const resolveSnapIdx = React.useCallback(
    (target: number | undefined): number => {
      if (sortedSnaps.length === 0) return 0;
      if (target === undefined) return 0;
      const exactIdx = sortedSnaps.findIndex((s) => Math.abs(s - target) < 0.005);
      if (exactIdx >= 0) return exactIdx;
      if (Number.isInteger(target) && target >= 0 && target < sortedSnaps.length) {
        return target;
      }
      let best = 0;
      let bestDist = Infinity;
      sortedSnaps.forEach((s, i) => {
        const d = Math.abs(s - target);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      return best;
    },
    [sortedSnaps]
  );

  const [internalSnapIdx, setInternalSnapIdx] = React.useState<number>(() =>
    resolveSnapIdx(defaultSnapPoint)
  );

  React.useEffect(() => {
    if (open && sortedSnaps.length > 0 && activeSnapPoint === undefined) {
      setInternalSnapIdx(resolveSnapIdx(defaultSnapPoint));
    }
  }, [open, sortedSnaps.length, defaultSnapPoint, activeSnapPoint, resolveSnapIdx]);

  const snapIdx =
    activeSnapPoint !== undefined
      ? resolveSnapIdx(activeSnapPoint)
      : Math.min(internalSnapIdx, Math.max(0, sortedSnaps.length - 1));
  const activeSnapFraction = sortedSnaps.length > 0 ? sortedSnaps[snapIdx] : undefined;

  const commitSnapIdx = React.useCallback(
    (nextIdx: number) => {
      if (sortedSnaps.length === 0) return;
      const clamped = Math.max(0, Math.min(sortedSnaps.length - 1, nextIdx));
      if (clamped !== snapIdx) {
        triggerToneHaptic("selection");
        triggerToneSound("tick");
      }
      if (activeSnapPoint === undefined) setInternalSnapIdx(clamped);
      onSnapPointChange?.(sortedSnaps[clamped]!);
    },
    [sortedSnaps, snapIdx, activeSnapPoint, onSnapPointChange]
  );

  React.useEffect(() => {
    if (!open || !scaleBackground || reduced || contained) return;
    const acquired = acquireToneScaleBackground(panelRef.current ?? portalCtxContainer);
    if (!acquired) return;
    return () => {
      releaseToneScaleBackground();
    };
  }, [open, scaleBackground, reduced, contained, portalCtxContainer]);

  const initialMotion = reduced
    ? { opacity: 0 }
    : isBottom
      ? { y: "100%", opacity: 0.92 }
      : side === "left"
        ? { x: "-100%" }
        : { x: "100%" };

  const animateMotion = reduced
    ? { opacity: 1 }
    : isBottom
      ? {
          y: 0,
          opacity: 1,
          ...(activeSnapFraction !== undefined
            ? { height: `${Math.round(activeSnapFraction * 100)}dvh` }
            : {}),
        }
      : { x: 0 };

  const exitMotion = reduced
    ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
    : isBottom
      ? { y: "100%", opacity: 0.85, transition: { duration: 0.22, ease: TONE_EASE_DRAWER } }
      : side === "left"
        ? { x: "-100%", transition: { duration: 0.22, ease: TONE_EASE_DRAWER } }
        : { x: "100%", transition: { duration: 0.22, ease: TONE_EASE_DRAWER } };

  const layoutClass = isBottom
    ? "items-end justify-center"
    : side === "left"
      ? "justify-start"
      : "justify-end";

  const panelShapeClass = isBottom
    ? contained
      ? "max-h-[86%] w-full rounded-t-[var(--tone-radius-xl)] border-t"
      : sortedSnaps.length > 0
        ? "max-h-[96dvh] w-full max-w-2xl rounded-t-[var(--tone-radius-xl)] border-t"
        : "max-h-[85vh] w-full max-w-2xl rounded-t-[var(--tone-radius-xl)] border-t"
    : side === "left"
      ? "h-full w-full max-w-md border-r"
      : "h-full w-full max-w-md border-l";

  const hasHeader = Boolean(title || subtitle);

  const sheetLayer = (
    <AnimatePresence>
      {open && (
        <motion.div
          key="tone-sheet-backdrop"
          role={role}
          aria-modal="true"
          aria-labelledby={titleId}
          aria-label={titleId ? undefined : isZh ? "抽屉" : "Sheet"}
          aria-describedby={resolvedDescribedBy}
          data-tone-glass-skip=""
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: reduced ? TONE_REDUCED_TRANSITION : { duration: 0.18, ease: TONE_EASE_OUT },
          }}
          transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.22, ease: TONE_EASE_OUT }}
          onClick={closeOnBackdropClick && !closeDisabled ? onClose : undefined}
          style={{
            backgroundColor: "var(--tone-scrim)",
            fontFamily: "var(--tone-font-sans)",
            zIndex: contained ? 40 : zIndex,
          }}
          className={`tone-modal-scrim ${contained ? "absolute" : "fixed"} inset-0 flex antialiased ${layoutClass}`}
        >
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            data-tone-glass-skip=""
            data-tone-glass-host=""
            data-tone-glass-shadow="css"
            data-tone-glass-preset="dialog"
            data-tone-glass-surface="true"
            data-snap-point={
              activeSnapFraction !== undefined ? String(activeSnapFraction) : undefined
            }
            initial={initialMotion}
            animate={animateMotion}
            exit={exitMotion}
            transition={
              reduced
                ? TONE_REDUCED_TRANSITION
                : sortedSnaps.length > 0
                  ? TONE_SPRING_FLUID
                  : { duration: 0.32, ease: TONE_EASE_DRAWER }
            }
            drag={
              isBottom && !reduced && (closeOnBackdropClick || sortedSnaps.length > 1) ? "y" : false
            }
            dragListener={false}
            dragControls={dragControls}
            dragConstraints={sortedSnaps.length > 1 ? { top: -240, bottom: 0 } : { top: 0 }}
            dragElastic={{ top: sortedSnaps.length > 1 ? 0.2 : 0.05, bottom: 0.45 }}
            dragSnapToOrigin
            onDragEnd={(_, info) => {
              if (!isBottom) return;
              if (sortedSnaps.length > 0) {
                const vh = typeof window !== "undefined" ? Math.max(320, window.innerHeight) : 800;
                const currentFrac = activeSnapFraction ?? sortedSnaps[0]!;
                const projectedDeltaY = info.offset.y + info.velocity.y * 0.16;
                const dismissRequested =
                  closeOnBackdropClick &&
                  ((snapIdx === 0 && (info.offset.y > 90 || info.velocity.y > 420)) ||
                    info.velocity.y > 950 ||
                    currentFrac - projectedDeltaY / vh < sortedSnaps[0]! * 0.55);
                if (dismissRequested) {
                  onClose();
                  return;
                }
                const targetFrac = currentFrac - projectedDeltaY / vh;
                let bestIdx = snapIdx;
                let bestDist = Infinity;
                sortedSnaps.forEach((s, i) => {
                  const d = Math.abs(s - targetFrac);
                  if (d < bestDist) {
                    bestDist = d;
                    bestIdx = i;
                  }
                });
                commitSnapIdx(bestIdx);
                return;
              }
              if (closeOnBackdropClick && (info.offset.y > 90 || info.velocity.y > 400)) {
                onClose();
              }
            }}
            onClick={(e) => e.stopPropagation()}
            className={toneCn(
              "tone-glass-floating relative flex flex-col overflow-visible text-[var(--tone-ink)] outline-none",
              panelShapeClass,
              className
            )}
          >
            <div className="relative z-10 flex min-h-0 flex-1 flex-col overflow-hidden rounded-[inherit]">
              <ToneGlassSurfaceContext.Provider value={true}>
                {isBottom && (
                  <div
                    onPointerDown={(e) => {
                      if (!reduced && (closeOnBackdropClick || sortedSnaps.length > 1)) {
                        dragControls.start(e);
                      }
                    }}
                    onDoubleClick={() => {
                      if (sortedSnaps.length > 1) {
                        commitSnapIdx((snapIdx + 1) % sortedSnaps.length);
                      }
                    }}
                    className="flex shrink-0 cursor-grab touch-none flex-col items-center gap-1.5 pt-2.5 pb-1 active:cursor-grabbing"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-9 rounded-full bg-[var(--tone-border-strong)]"
                    />
                    {sortedSnaps.length > 1 && (
                      <div
                        className="flex items-center gap-0.5"
                        role="group"
                        aria-label={isZh ? "抽屉高度档位" : "Sheet snap points"}
                      >
                        {sortedSnaps.map((snap, idx) => (
                          <button
                            key={snap}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              commitSnapIdx(idx);
                            }}
                            aria-label={`${Math.round(snap * 100)}%`}
                            aria-pressed={idx === snapIdx}
                            className="tone-focus group inline-flex h-8 min-w-[32px] cursor-pointer items-center justify-center rounded-full"
                          >
                            <span
                              aria-hidden="true"
                              className={toneCn(
                                "h-1.5 rounded-full transition-[width,background-color] duration-[var(--tone-dur-micro)]",
                                idx === snapIdx
                                  ? "w-5 bg-[var(--tone-ink)]"
                                  : "w-1.5 bg-[var(--tone-border-strong)] group-hover:bg-[var(--tone-ink-muted)]"
                              )}
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                {hasHeader && (
                  <div
                    onPointerDown={
                      isBottom
                        ? (e) => {
                            if (
                              !reduced &&
                              (closeOnBackdropClick || sortedSnaps.length > 1) &&
                              !(e.target as HTMLElement).closest("button")
                            ) {
                              dragControls.start(e);
                            }
                          }
                        : undefined
                    }
                    className={toneCn(
                      "flex shrink-0 items-start justify-between gap-3 border-b border-[var(--tone-border)] px-5",
                      isBottom ? "cursor-grab touch-none pt-2 pb-3 active:cursor-grabbing" : "py-4"
                    )}
                  >
                    <div className="min-w-0 space-y-0.5">
                      {title && (
                        <h2
                          id={titleId}
                          className="truncate text-[length:var(--tone-text-base)] font-semibold tracking-[-0.015em]"
                        >
                          {title}
                        </h2>
                      )}
                      {subtitle && (
                        <p
                          id={subtitleId}
                          className="text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]"
                        >
                          {subtitle}
                        </p>
                      )}
                    </div>
                    <ToneButton
                      variant="ghost"
                      size="icon-sm"
                      disabled={closeDisabled}
                      onClick={() => {
                        if (!closeDisabled) onClose();
                      }}
                      aria-label={isZh ? "关闭抽屉" : "Close drawer"}
                    >
                      <X size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </ToneButton>
                  </div>
                )}
                <div
                  ref={scrollBodyRef}
                  onPointerDown={
                    isBottom
                      ? (e) => {
                          bodyTouchStartYRef.current = e.clientY;
                          bodyDragHandedOffRef.current = false;
                        }
                      : undefined
                  }
                  onPointerMove={
                    isBottom
                      ? (e) => {
                          if (
                            reduced ||
                            bodyDragHandedOffRef.current ||
                            bodyTouchStartYRef.current === null ||
                            (!closeOnBackdropClick && sortedSnaps.length <= 1)
                          ) {
                            return;
                          }
                          const body = scrollBodyRef.current;
                          const dy = e.clientY - bodyTouchStartYRef.current;
                          if (body && body.scrollTop <= 0 && dy > 6) {
                            bodyDragHandedOffRef.current = true;
                            dragControls.start(e);
                          }
                        }
                      : undefined
                  }
                  onPointerUp={() => {
                    bodyTouchStartYRef.current = null;
                    bodyDragHandedOffRef.current = false;
                  }}
                  onPointerCancel={() => {
                    bodyTouchStartYRef.current = null;
                    bodyDragHandedOffRef.current = false;
                  }}
                  className={toneCn(
                    "tone-scrollbar tone-overscroll-contain min-h-0 flex-1 overflow-y-auto px-5 py-4",
                    isBottom && !footer && "pb-[max(16px,var(--tone-safe-bottom))]"
                  )}
                >
                  {children}
                </div>
                {footer && (
                  <div
                    className={toneCn(
                      "flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-[var(--tone-border)] px-5 pt-3",
                      isBottom
                        ? "pb-[max(16px,var(--tone-safe-bottom))]"
                        : "pb-[calc(0.75rem+var(--tone-safe-bottom))]"
                    )}
                  >
                    {footer}
                  </div>
                )}
              </ToneGlassSurfaceContext.Provider>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (contained) {
    return sheetLayer;
  }

  return <TonePortal viewport>{sheetLayer}</TonePortal>;
}

export const Sheet = ToneSheet;
