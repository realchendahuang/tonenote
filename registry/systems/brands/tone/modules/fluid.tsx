"use client";

import {
  AlertCircle,
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  CornerDownLeft,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "./cn";
import { triggerToneSound, type ToneLocale } from "./format";
import { ToneGlass } from "./glass";
import { TONE_ICON_STROKE } from "./icons";
import {
  resolveToneTransition,
  TONE_DURATIONS,
  TONE_EASE_OUT,
  TONE_ENTER_TRANSITION,
  TONE_EXIT_TRANSITION,
  TONE_PAGE_EXIT_TRANSITION,
  TONE_SPRING_FLUID,
  TONE_SPRING_GENTLE,
  TONE_SPRING_SNAPPY,
} from "./motion-tokens";
import { TonePortal, useDialogA11y, useModalStack } from "./portal";
import {
  isImeComposing,
  ToneGlassSurfaceProvider,
  triggerToneHaptic,
  useToneGlassContext,
  useToneLocale,
  useToneMotionMode,
} from "./runtime";
import { ToneButton } from "./ui/button";
import { ToneKbd } from "./ui/kbd";
import { ToneCollapse } from "./ui/presence";
import { ToneSpinner } from "./ui/spinner";

/* ==========================================================================
 * Tone UI v1.0 — Fluid Single-Surface Interactions
 *   ToneFluidTray, ToneDynamicPill, ToneSelectionToolbar
 * ========================================================================== */

const useFluidLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

const TRAY_CONCENTRIC_STYLE = {
  "--tone-parent-radius": "var(--tone-radius-xl)",
  "--tone-parent-pad": "12px",
  "--tone-radius-concentric":
    "min(var(--tone-radius-xl), max(calc(var(--tone-radius-xl) - 12px), var(--tone-radius-sm)))",
} as React.CSSProperties;

/* --- 1. ToneFluidTray (Family-style Single-Surface Height-Morphing Tray) --- */

export type ToneFluidTraySurface = "glass" | "solid";
export type ToneFluidTrayPlacement = "bottom" | "center" | "inline";

export interface ToneFluidTrayProps {
  /** Controls visibility of the tray */
  open: boolean;
  /** Called when the user dismisses via Escape, close button, or backdrop */
  onOpenChange?: (open: boolean) => void;
  /** Active view identifier; changing it smoothly morphs container height & cross-slides content */
  viewKey: string;
  /** Optional header title rendered alongside back/close controls */
  title?: React.ReactNode;
  /** Optional concise subtitle below the title */
  subtitle?: React.ReactNode;
  /** When provided, displays a precision back button in the header */
  onBack?: () => void;
  /** Accessible label for the back button */
  backLabel?: string;
  /** Pure CSS overlay glass floating chrome or pure neutral solid card (default `"glass"` for floating, opaque card for `"inline"`) */
  surface?: ToneFluidTraySurface;
  /** Floating bottom tray (default), centered modal tray, or in-flow inline morphing surface */
  placement?: ToneFluidTrayPlacement;
  /** Maximum tray width in px (default 420 for floating placements) */
  maxWidth?: number;
  /** Show top-right close button when `onOpenChange` is supplied (default `true` for floating) */
  showClose?: boolean;
  /** Close when clicking backdrop in floating placements (default `true`) */
  closeOnBackdrop?: boolean;
  /** Allow dismissing floating tray via swipe-down, Escape, backdrop, or close button (default `true`) */
  dismissible?: boolean;
  locale?: ToneLocale;
  className?: string;
  contentClassName?: string;
  children: React.ReactNode;
}

export function ToneFluidTray({
  open,
  onOpenChange,
  viewKey,
  title,
  subtitle,
  onBack,
  backLabel,
  surface = "glass",
  placement = "bottom",
  maxWidth = 420,
  showClose,
  closeOnBackdrop = true,
  dismissible = true,
  locale,
  className = "",
  contentClassName = "",
  children,
}: ToneFluidTrayProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";
  const mode = useToneMotionMode();
  const reduced = mode !== "normal";
  const glassCtx = useToneGlassContext();
  const insideGlass = glassCtx.insideGlass;

  const isFloating = placement !== "inline";
  const effectiveSurface: ToneFluidTraySurface = insideGlass || !isFloating ? "solid" : surface;
  const canDismiss = dismissible && Boolean(onOpenChange);
  const shouldShowClose = showClose ?? (isFloating && canDismiss);
  const showDragHandle = placement === "bottom" && canDismiss;
  const canSwipeDismiss = showDragHandle && !reduced;

  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const measureRef = React.useRef<HTMLDivElement | null>(null);
  const [measureEl, setMeasureEl] = React.useState<HTMLDivElement | null>(null);
  const setMeasureNode = React.useCallback((node: HTMLDivElement | null) => {
    measureRef.current = node;
    setMeasureEl((prev) => (prev === node ? prev : node));
  }, []);
  const [measuredHeight, setMeasuredHeight] = React.useState<number | null>(null);
  const hasMeasuredRef = React.useRef(false);
  const [portalActive, setPortalActive] = React.useState(open);

  if (open && !portalActive) {
    setPortalActive(true);
  }

  const backSeqRef = React.useRef(0);
  const [dirState, setDirState] = React.useState<{
    key: string;
    dir: 1 | -1;
    consumedBackSeq: number;
  }>({
    key: viewKey,
    dir: 1,
    consumedBackSeq: 0,
  });
  if (dirState.key !== viewKey) {
    const nextDir: 1 | -1 = backSeqRef.current > dirState.consumedBackSeq ? -1 : 1;
    setDirState({ key: viewKey, dir: nextDir, consumedBackSeq: backSeqRef.current });
  }
  const activeDir = dirState.dir;

  const prevViewKeyEffectRef = React.useRef(viewKey);
  React.useEffect(() => {
    if (prevViewKeyEffectRef.current !== viewKey) {
      prevViewKeyEffectRef.current = viewKey;
      if (open) {
        triggerToneHaptic("selection");
        triggerToneSound("pop");
      }
    }
  }, [viewKey, open]);

  useFluidLayoutEffect(() => {
    if (!open) {
      hasMeasuredRef.current = false;
      setMeasuredHeight(null);
      return;
    }
    const el = measureEl ?? measureRef.current;
    if (!el) return;

    const syncHeight = () => {
      const next = Math.ceil(el.getBoundingClientRect().height);
      if (next > 0) {
        setMeasuredHeight(next);
        hasMeasuredRef.current = true;
      }
    };

    syncHeight();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => syncHeight());
    ro.observe(el);
    return () => ro.disconnect();
  }, [open, viewKey, measureEl]);

  const handleBack = React.useCallback(() => {
    backSeqRef.current += 1;
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    onBack?.();
  }, [onBack]);

  const handleClose = React.useCallback(() => {
    if (!dismissible) return;
    triggerToneSound("tick");
    onOpenChange?.(false);
  }, [dismissible, onOpenChange]);

  const stack = useDialogA11y(open && isFloating, panelRef, handleClose, {
    lockScroll: true,
    restoreFocus: true,
    closeOnEscape: canDismiss,
  });

  const hasHeader = Boolean(title || subtitle || onBack || shouldShowClose);

  const nextGlassTier = effectiveSurface === "glass" ? "floating" : glassCtx.tier;
  const viewExitTransition = resolveToneTransition(TONE_PAGE_EXIT_TRANSITION, mode);
  const viewEnterTransition = resolveToneTransition(TONE_ENTER_TRANSITION, mode);
  const trayFluidTransition = resolveToneTransition(TONE_SPRING_FLUID, mode);
  const trayExitTransition = resolveToneTransition(TONE_EXIT_TRANSITION, mode);
  const backdropTransition = resolveToneTransition(TONE_ENTER_TRANSITION, mode);

  const viewVariants = React.useMemo(
    () => ({
      enter: (dir: 1 | -1) => (reduced ? { opacity: 0 } : { opacity: 0, x: dir * 14 }),
      center: { opacity: 1, x: 0 },
      exit: (dir: 1 | -1) =>
        reduced
          ? { opacity: 0, transition: viewExitTransition }
          : {
              opacity: 0,
              x: dir * -12,
              transition: viewExitTransition,
            },
    }),
    [reduced, viewExitTransition]
  );

  const innerBody = (
    <ToneGlassSurfaceProvider tier={nextGlassTier}>
      <motion.div
        animate={measuredHeight !== null ? { height: measuredHeight } : undefined}
        initial={false}
        transition={
          !hasMeasuredRef.current
            ? resolveToneTransition({ duration: TONE_DURATIONS.instant, ease: TONE_EASE_OUT }, mode)
            : trayFluidTransition
        }
        className="overflow-hidden"
      >
        <div
          ref={setMeasureNode}
          className={toneCn("p-5", showDragHandle && "pt-2.5", contentClassName)}
        >
          {showDragHandle && (
            <div
              aria-hidden="true"
              className="mb-3 flex touch-none justify-center py-1 select-none"
            >
              <span
                style={{
                  width: "var(--tone-sheet-handle-w, 36px)",
                  height: "var(--tone-sheet-handle-h, 4px)",
                }}
                className="tone-drawer-handle rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]"
              />
            </div>
          )}
          {hasHeader && (
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2">
                {onBack && (
                  <button
                    type="button"
                    onClick={handleBack}
                    aria-label={backLabel ?? (isZh ? "返回" : "Back")}
                    className="tone-focus tone-touch-target inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    <ChevronLeft
                      size={15}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      className="tone-rtl-flip"
                    />
                  </button>
                )}
                {(title || subtitle) && (
                  <div className="min-w-0">
                    {title && (
                      <h3
                        style={{ fontSize: "var(--tone-text-base)" }}
                        className="truncate font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
                      >
                        {title}
                      </h3>
                    )}
                    {subtitle && (
                      <p
                        style={{ fontSize: "var(--tone-text-caption)" }}
                        className="mt-0.5 truncate text-[var(--tone-ink-muted)]"
                      >
                        {subtitle}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {shouldShowClose && (
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label={isZh ? "关闭" : "Close"}
                  className="tone-focus tone-touch-target inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                >
                  <X size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </button>
              )}
            </div>
          )}

          <div className="relative">
            <AnimatePresence mode="popLayout" initial={false} custom={activeDir}>
              <motion.div
                key={viewKey}
                custom={activeDir}
                variants={viewVariants}
                initial={mode === "instant" ? false : "enter"}
                animate="center"
                exit="exit"
                transition={viewEnterTransition}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </ToneGlassSurfaceProvider>
  );

  const surfaceShell =
    effectiveSurface === "glass" ? (
      <ToneGlass
        tier="floating"
        rounded="xl"
        style={TRAY_CONCENTRIC_STYLE}
        className={toneCn("w-full", className)}
      >
        <div className="overflow-hidden rounded-[var(--tone-radius-xl)]">{innerBody}</div>
      </ToneGlass>
    ) : (
      <div
        data-tone-surface="solid"
        style={TRAY_CONCENTRIC_STYLE}
        className={toneCn(
          "tone-card w-full overflow-hidden rounded-[var(--tone-radius-xl)] shadow-[var(--tone-shadow-lg)]",
          className
        )}
      >
        {innerBody}
      </div>
    );

  if (!isFloating) {
    return (
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={
              mode === "instant"
                ? false
                : reduced
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.98, y: 6 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              reduced
                ? { opacity: 0, transition: trayExitTransition }
                : {
                    opacity: 0,
                    scale: 0.98,
                    y: 6,
                    transition: trayExitTransition,
                  }
            }
            transition={trayFluidTransition}
            className="w-full"
          >
            {surfaceShell}
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  if (!open && !portalActive) return null;

  return (
    <TonePortal viewport>
      <AnimatePresence onExitComplete={() => setPortalActive(false)}>
        {open && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={
              typeof title === "string" ? title : isZh ? "流体操作托盘" : "Fluid action tray"
            }
            style={{ zIndex: stack.zIndex }}
            className={toneCn(
              "fixed inset-0 flex justify-center px-4",
              placement === "center"
                ? "items-center"
                : "items-end pb-[max(16px,env(safe-area-inset-bottom))]"
            )}
          >
            <motion.div
              aria-hidden="true"
              initial={mode === "instant" ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={backdropTransition}
              onClick={() => {
                if (closeOnBackdrop && canDismiss) handleClose();
              }}
              className="fixed inset-0 bg-[var(--tone-scrim)]"
            />
            <motion.div
              ref={panelRef}
              tabIndex={-1}
              style={{ maxWidth }}
              drag={canSwipeDismiss ? "y" : false}
              dragConstraints={canSwipeDismiss ? { top: 0 } : undefined}
              dragElastic={canSwipeDismiss ? { top: 0.05, bottom: 0.45 } : undefined}
              dragSnapToOrigin={canSwipeDismiss}
              onDragEnd={
                canSwipeDismiss
                  ? (_event, info) => {
                      if (info.offset.y > 90 || info.velocity.y > 400) {
                        triggerToneHaptic("impact-light");
                        handleClose();
                      }
                    }
                  : undefined
              }
              initial={
                mode === "instant"
                  ? false
                  : reduced
                    ? { opacity: 0 }
                    : placement === "center"
                      ? { opacity: 0, scale: 0.96, y: 8 }
                      : { opacity: 0, y: 24, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reduced
                  ? { opacity: 0, transition: trayExitTransition }
                  : placement === "center"
                    ? {
                        opacity: 0,
                        scale: 0.96,
                        y: 6,
                        transition: trayExitTransition,
                      }
                    : {
                        opacity: 0,
                        y: 20,
                        scale: 0.98,
                        transition: trayExitTransition,
                      }
              }
              transition={trayFluidTransition}
              className="relative z-10 w-full outline-none focus-visible:shadow-[var(--tone-shadow-focus)]"
            >
              {surfaceShell}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </TonePortal>
  );
}

/* --- 2. ToneDynamicPill (Dynamic Island-style Morphing Overlay Glass Capsule) --- */

export type ToneDynamicPillStatus = "idle" | "loading" | "success" | "error";
export type ToneDynamicPillPosition = "top" | "bottom" | "inline";

export interface ToneDynamicPillQueueItem {
  id: string;
  status: ToneDynamicPillStatus;
  label: React.ReactNode;
  detail?: React.ReactNode;
  progress?: number;
  expandedContent?: React.ReactNode;
  action?: React.ReactNode;
}

export interface ToneDynamicPillProps {
  /** Operational state reflected by the leading glyph and micro-acoustic cue */
  status: ToneDynamicPillStatus;
  /** Compact primary label shown in the capsule bar */
  label: React.ReactNode;
  /** Optional concise secondary metadata or metric shown inline or in expanded view */
  detail?: React.ReactNode;
  /** Optional custom icon for `idle` status */
  icon?: React.ReactNode;
  /** Optional multi-task queue; displays task counter, prev/next switchers, and full list when expanded */
  queue?: ReadonlyArray<ToneDynamicPillQueueItem>;
  /** Controlled active queue item id */
  activeQueueId?: string;
  /** Called when the user switches the active item in `queue` */
  onActiveQueueChange?: (id: string) => void;
  /** Optional progress percentage (0–100) rendered as a 2px hairline indicator */
  progress?: number;
  /** Auto-dismiss delay in ms when `status` is `"success"` or `"idle"` and neither expanded nor hovered */
  autoDismissMs?: number;
  /** Called when auto-dismiss triggers */
  onDismiss?: () => void;
  /** Controlled expanded state */
  expanded?: boolean;
  /** Uncontrolled initial expanded state */
  defaultExpanded?: boolean;
  /** Called when the user toggles expanded detail panel */
  onExpandedChange?: (expanded: boolean) => void;
  /** Rich detail surface revealed seamlessly when expanded */
  expandedContent?: React.ReactNode;
  /** Optional compact trailing action inside the capsule */
  action?: React.ReactNode;
  /** Anchoring mode: `"inline"` (default), viewport `"top"`, or viewport `"bottom"` */
  position?: ToneDynamicPillPosition;
  locale?: ToneLocale;
  className?: string;
}

function renderPillStatusGlyph(
  status: ToneDynamicPillStatus,
  icon?: React.ReactNode,
  compact = false
) {
  if (status === "loading") {
    return <ToneSpinner size={compact ? "xs" : "sm"} className="text-[var(--tone-accent-ink)]" />;
  }
  if (status === "success") {
    return (
      <span
        className={toneCn(
          "inline-flex items-center justify-center rounded-full bg-[var(--tone-success-soft)] text-[var(--tone-success-ink)]",
          compact ? "h-4 w-4" : "h-4.5 w-4.5"
        )}
      >
        <Check size={compact ? 10 : 11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
      </span>
    );
  }
  if (status === "error") {
    return (
      <span
        className={toneCn(
          "inline-flex items-center justify-center rounded-full bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)]",
          compact ? "h-4 w-4" : "h-4.5 w-4.5"
        )}
      >
        <AlertCircle size={compact ? 10 : 12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
      </span>
    );
  }
  if (icon) {
    return <span className="text-[var(--tone-ink-secondary)]">{icon}</span>;
  }
  return <span className="h-2 w-2 rounded-full bg-[var(--tone-ink-muted)]" />;
}

export function ToneDynamicPill({
  status,
  label,
  detail,
  icon,
  queue,
  activeQueueId: controlledQueueId,
  onActiveQueueChange,
  progress,
  autoDismissMs,
  onDismiss,
  expanded: controlledExpanded,
  defaultExpanded = false,
  onExpandedChange,
  expandedContent,
  action,
  position = "inline",
  locale,
  className = "",
}: ToneDynamicPillProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";
  const mode = useToneMotionMode();
  const reduced = mode !== "normal";
  const pillSnappyTransition = resolveToneTransition(TONE_SPRING_SNAPPY, mode);
  const pillMorphTransition = resolveToneTransition(
    {
      ...TONE_SPRING_GENTLE,
      opacity: { duration: TONE_DURATIONS.control, ease: TONE_EASE_OUT },
    },
    mode
  );
  const pillExitTransition = resolveToneTransition(TONE_EXIT_TRANSITION, mode);
  const pillProgressTransition = resolveToneTransition(
    { duration: TONE_DURATIONS.surface, ease: TONE_EASE_OUT },
    mode
  );

  const [uncontrolledExpanded, setUncontrolledExpanded] = React.useState(defaultExpanded);
  const [uncontrolledQueueIndex, setUncontrolledQueueIndex] = React.useState(0);
  const [isHovered, setIsHovered] = React.useState(false);
  const [dismissed, setDismissed] = React.useState(false);

  const hasQueue = Boolean(queue && queue.length > 0);
  const queueLength = queue?.length ?? 0;

  const activeQueueIndex = React.useMemo(() => {
    if (!queue || queue.length === 0) return -1;
    if (controlledQueueId !== undefined) {
      const idx = queue.findIndex((item) => item.id === controlledQueueId);
      return idx >= 0 ? idx : 0;
    }
    return Math.max(0, Math.min(queue.length - 1, uncontrolledQueueIndex));
  }, [queue, controlledQueueId, uncontrolledQueueIndex]);

  const activeItem = activeQueueIndex >= 0 && queue ? queue[activeQueueIndex] : null;

  const effectiveStatus = activeItem ? activeItem.status : status;
  const effectiveLabel = activeItem ? activeItem.label : label;
  const effectiveDetail = activeItem ? activeItem.detail : detail;
  const effectiveProgress = activeItem ? activeItem.progress : progress;
  const effectiveExpandedContent = activeItem ? activeItem.expandedContent : expandedContent;
  const effectiveAction = activeItem ? activeItem.action : action;

  const clampedProgress = React.useMemo(() => {
    if (effectiveProgress === undefined || !Number.isFinite(effectiveProgress)) return null;
    return Math.max(0, Math.min(100, Math.round(effectiveProgress)));
  }, [effectiveProgress]);

  const isExpanded = controlledExpanded ?? uncontrolledExpanded;
  const canExpand = Boolean(effectiveExpandedContent || effectiveDetail || queueLength > 1);

  const setExpanded = React.useCallback(
    (next: boolean) => {
      if (controlledExpanded === undefined) {
        setUncontrolledExpanded(next);
      }
      onExpandedChange?.(next);
    },
    [controlledExpanded, onExpandedChange]
  );

  const selectQueueIndex = React.useCallback(
    (nextIndex: number) => {
      if (!queue || queue.length === 0) return;
      const wrapped = ((nextIndex % queue.length) + queue.length) % queue.length;
      if (controlledQueueId === undefined) {
        setUncontrolledQueueIndex(wrapped);
      }
      const nextItem = queue[wrapped];
      if (nextItem) {
        triggerToneHaptic("selection");
        triggerToneSound("tick");
        onActiveQueueChange?.(nextItem.id);
      }
    },
    [queue, controlledQueueId, onActiveQueueChange]
  );

  // Re-surface pill when state/task updates (avoid JSX ReactNode reference churn in deps)
  const primitiveLabelKey =
    typeof label === "string" || typeof label === "number" ? String(label) : "";
  const activeSignature = `${effectiveStatus}::${activeItem?.id ?? "single"}::${queueLength}::${primitiveLabelKey}`;
  React.useEffect(() => {
    setDismissed(false);
  }, [activeSignature, status]);

  const prevStatusRef = React.useRef<ToneDynamicPillStatus>(effectiveStatus);
  React.useEffect(() => {
    if (prevStatusRef.current === effectiveStatus) return;
    prevStatusRef.current = effectiveStatus;
    if (effectiveStatus === "loading") {
      triggerToneHaptic("selection");
      triggerToneSound("tick");
    } else if (effectiveStatus === "success") {
      triggerToneHaptic("success");
      triggerToneSound("confirm");
    } else if (effectiveStatus === "error") {
      triggerToneHaptic("error");
      triggerToneSound("error");
    } else {
      triggerToneSound("pop");
    }
  }, [effectiveStatus]);

  // Auto-dismiss countdown when success/idle, collapsed, and not hovered
  const onDismissRef = React.useRef(onDismiss);
  onDismissRef.current = onDismiss;

  React.useEffect(() => {
    if (dismissed) return;
    if (!autoDismissMs || autoDismissMs <= 0) return;
    if (effectiveStatus !== "success" && effectiveStatus !== "idle") return;
    if (isExpanded || isHovered) return;

    const timer = window.setTimeout(() => {
      setDismissed(true);
      onDismissRef.current?.();
    }, autoDismissMs);

    return () => window.clearTimeout(timer);
  }, [dismissed, autoDismissMs, effectiveStatus, isExpanded, isHovered]);

  const collapseExpanded = React.useCallback(() => {
    setExpanded(false);
  }, [setExpanded]);

  useModalStack(isExpanded && !dismissed, collapseExpanded, "floating");

  const statusGlyph = (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={effectiveStatus}
        initial={
          mode === "instant" ? false : reduced ? { opacity: 0 } : { opacity: 0, scale: 0.72 }
        }
        animate={{ opacity: 1, scale: 1 }}
        exit={
          reduced
            ? { opacity: 0, transition: pillExitTransition }
            : { opacity: 0, scale: 0.72, transition: pillExitTransition }
        }
        transition={pillSnappyTransition}
        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
      >
        {renderPillStatusGlyph(effectiveStatus, activeItem ? undefined : icon)}
      </motion.span>
    </AnimatePresence>
  );

  const toggleExpand = () => {
    if (!canExpand) return;
    triggerToneHaptic("selection");
    triggerToneSound("pop");
    setExpanded(!isExpanded);
  };

  const progressColor =
    effectiveStatus === "error"
      ? "var(--tone-danger)"
      : effectiveStatus === "success"
        ? "var(--tone-success)"
        : "var(--tone-accent)";

  const pillNode = (
    <AnimatePresence initial={false}>
      {!dismissed && (
        <motion.div
          key="tone-dynamic-pill"
          initial={
            mode === "instant"
              ? false
              : reduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94, y: position === "top" ? -6 : 6 }
          }
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
            width: isExpanded ? 360 : "auto",
          }}
          exit={
            reduced
              ? { opacity: 0, transition: pillExitTransition }
              : {
                  opacity: 0,
                  scale: 0.94,
                  y: position === "top" ? -6 : 6,
                  transition: pillExitTransition,
                }
          }
          transition={pillMorphTransition}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={toneCn(
            "inline-block max-w-full transition-[border-radius] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]",
            isExpanded ? "rounded-[var(--tone-radius-xl)]" : "rounded-[var(--tone-radius-pill)]",
            className
          )}
        >
          <ToneGlass
            tier="floating"
            rounded={isExpanded ? "xl" : "pill"}
            interactive={!reduced}
            className="relative"
          >
            <div className="overflow-hidden rounded-[inherit]">
              <div role="status" aria-live="polite" className="flex items-center gap-2 px-4 py-2.5">
                <button
                  type="button"
                  disabled={!canExpand}
                  aria-expanded={canExpand ? isExpanded : undefined}
                  aria-label={
                    canExpand
                      ? isExpanded
                        ? isZh
                          ? "收起状态详情"
                          : "Collapse status details"
                        : isZh
                          ? "展开状态详情"
                          : "Expand status details"
                      : undefined
                  }
                  onClick={toggleExpand}
                  className={toneCn(
                    "tone-focus flex min-w-0 flex-1 items-center gap-2 text-start",
                    canExpand ? "cursor-pointer" : "cursor-default"
                  )}
                >
                  {statusGlyph}
                  <span
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="truncate font-medium tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
                  >
                    {effectiveLabel}
                  </span>
                  <AnimatePresence initial={false}>
                    {effectiveDetail && !isExpanded && (
                      <motion.span
                        key="collapsed-detail"
                        initial={reduced ? { opacity: 0 } : { opacity: 0, width: 0 }}
                        animate={reduced ? { opacity: 1 } : { opacity: 1, width: "auto" }}
                        exit={
                          reduced
                            ? { opacity: 0, transition: pillExitTransition }
                            : { opacity: 0, width: 0, transition: pillExitTransition }
                        }
                        transition={pillSnappyTransition}
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="tone-tabular hidden overflow-hidden whitespace-nowrap text-[var(--tone-ink-muted)] sm:inline-block"
                      >
                        {effectiveDetail}
                      </motion.span>
                    )}
                    {clampedProgress !== null && !isExpanded && (
                      <motion.span
                        key="collapsed-progress"
                        initial={reduced ? { opacity: 0 } : { opacity: 0, width: 0 }}
                        animate={reduced ? { opacity: 1 } : { opacity: 1, width: "auto" }}
                        exit={
                          reduced
                            ? { opacity: 0, transition: pillExitTransition }
                            : { opacity: 0, width: 0, transition: pillExitTransition }
                        }
                        transition={pillSnappyTransition}
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-sm)",
                        }}
                        className="tone-tabular shrink-0 overflow-hidden whitespace-nowrap text-[var(--tone-ink-muted)]"
                      >
                        {clampedProgress}%
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {canExpand && (
                    <motion.span
                      initial={false}
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={pillSnappyTransition}
                      className="ms-auto inline-flex shrink-0 text-[var(--tone-ink-faint)]"
                    >
                      <ChevronDown size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </motion.span>
                  )}
                </button>

                {hasQueue && queueLength > 1 && (
                  <div
                    className="flex shrink-0 items-center gap-1 border-s border-[var(--tone-border-subtle)] ps-1.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontSize: "var(--tone-text-sm)",
                      }}
                      className="tone-tabular inline-flex items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 font-medium text-[var(--tone-ink-secondary)]"
                    >
                      {activeQueueIndex + 1}/{queueLength}
                    </span>
                    <button
                      type="button"
                      onClick={() => selectQueueIndex(activeQueueIndex - 1)}
                      aria-label={isZh ? "上一个任务" : "Previous task"}
                      className="tone-focus tone-touch-target inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                    >
                      <ChevronUp size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </button>
                    <button
                      type="button"
                      onClick={() => selectQueueIndex(activeQueueIndex + 1)}
                      aria-label={isZh ? "下一个任务" : "Next task"}
                      className="tone-focus tone-touch-target inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                    >
                      <ChevronDown size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </button>
                  </div>
                )}

                {effectiveAction && (
                  <div className="shrink-0" onClick={(e) => e.stopPropagation()}>
                    {effectiveAction}
                  </div>
                )}
              </div>

              {/* 2px Hairline Progress Bar on Collapsed Capsule */}
              <AnimatePresence initial={false}>
                {clampedProgress !== null && !isExpanded && (
                  <motion.div
                    key="collapsed-hairline-progress"
                    aria-hidden="true"
                    initial={mode === "instant" ? false : { opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 2 }}
                    exit={{ opacity: 0, height: 0, transition: pillExitTransition }}
                    transition={pillSnappyTransition}
                    className="w-full overflow-hidden bg-[var(--tone-border-subtle)]"
                  >
                    <motion.div
                      initial={false}
                      animate={{ scaleX: clampedProgress / 100 }}
                      transition={pillProgressTransition}
                      style={{ backgroundColor: progressColor, transformOrigin: "left center" }}
                      className="h-full w-full"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <ToneCollapse open={isExpanded && canExpand}>
                <div className="space-y-2.5 border-t border-[var(--tone-border-subtle)] px-4 pt-3 pb-3.5">
                  {(effectiveDetail || clampedProgress !== null) && (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        {effectiveDetail && (
                          <div
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="tone-tabular truncate text-[var(--tone-ink-muted)]"
                          >
                            {effectiveDetail}
                          </div>
                        )}
                        {clampedProgress !== null && (
                          <span
                            style={{
                              fontFamily: "var(--tone-font-mono)",
                              fontSize: "var(--tone-text-sm)",
                            }}
                            className="tone-tabular ms-auto shrink-0 font-medium text-[var(--tone-ink-secondary)]"
                          >
                            {clampedProgress}%
                          </span>
                        )}
                      </div>
                      {clampedProgress !== null && (
                        <div
                          role="progressbar"
                          aria-valuenow={clampedProgress}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          className="h-[2px] w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-subtle)]"
                        >
                          <motion.div
                            initial={false}
                            animate={{ scaleX: clampedProgress / 100 }}
                            transition={pillProgressTransition}
                            style={{
                              backgroundColor: progressColor,
                              transformOrigin: "left center",
                            }}
                            className="h-full w-full rounded-[var(--tone-radius-pill)]"
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {effectiveExpandedContent && (
                    <div
                      style={{ fontSize: "var(--tone-text-sm)" }}
                      className="text-[var(--tone-ink-secondary)]"
                    >
                      {effectiveExpandedContent}
                    </div>
                  )}

                  {hasQueue && queue && queue.length > 1 && (
                    <div className="space-y-1 border-t border-[var(--tone-border-subtle)] pt-2.5">
                      <div
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="font-medium text-[var(--tone-ink-muted)]"
                      >
                        {isZh ? `任务队列 (${queue.length})` : `Task Queue (${queue.length})`}
                      </div>
                      <div className="tone-scrollbar max-h-44 space-y-1 overflow-y-auto pe-0.5">
                        {queue.map((item, idx) => {
                          const isCurrent = idx === activeQueueIndex;
                          const itemPct =
                            item.progress !== undefined && Number.isFinite(item.progress)
                              ? Math.max(0, Math.min(100, Math.round(item.progress)))
                              : null;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => selectQueueIndex(idx)}
                              className={toneCn(
                                "tone-focus flex w-full cursor-pointer items-center gap-2 rounded-[var(--tone-radius-md)] border px-2 py-1.5 text-start transition-colors duration-[var(--tone-dur-micro)]",
                                isCurrent
                                  ? "border-[var(--tone-border)] bg-[var(--tone-bg-selected)]"
                                  : "border-transparent hover:bg-[var(--tone-bg-hover)]"
                              )}
                            >
                              <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center">
                                {renderPillStatusGlyph(item.status, undefined, true)}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span
                                  style={{ fontSize: "var(--tone-text-sm)" }}
                                  className="block truncate font-medium text-[var(--tone-ink)]"
                                >
                                  {item.label}
                                </span>
                                {item.detail && (
                                  <span
                                    style={{ fontSize: "var(--tone-text-sm)" }}
                                    className="tone-tabular block truncate text-[var(--tone-ink-muted)]"
                                  >
                                    {item.detail}
                                  </span>
                                )}
                              </span>
                              {itemPct !== null && (
                                <span
                                  style={{
                                    fontFamily: "var(--tone-font-mono)",
                                    fontSize: "var(--tone-text-sm)",
                                  }}
                                  className="tone-tabular shrink-0 text-[var(--tone-ink-muted)]"
                                >
                                  {itemPct}%
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </ToneCollapse>
            </div>
          </ToneGlass>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (position === "inline") {
    return pillNode;
  }

  return (
    <TonePortal viewport>
      <div
        className={toneCn(
          "pointer-events-none fixed inset-x-0 z-[var(--tone-z-toast)] flex justify-center px-4",
          position === "top"
            ? "top-[max(14px,env(safe-area-inset-top))]"
            : "bottom-[max(16px,env(safe-area-inset-bottom))]"
        )}
      >
        <div className="pointer-events-auto">{pillNode}</div>
      </div>
    </TonePortal>
  );
}

/* --- 3. ToneSelectionToolbar (Viewport-Clamped Overlay Glass Text Selection Bar) --- */

export interface ToneSelectionInlineInput {
  placeholder?: string;
  submitLabel?: string;
  onSubmit: (inputValue: string, selectedText: string) => void;
}

export interface ToneSelectionAction {
  id: string;
  label: string;
  icon?: React.ReactNode;
  shortcut?: string;
  dividerBefore?: boolean;
  destructive?: boolean;
  disabled?: boolean;
  onSelect?: (selectedText: string) => void;
  /** Optional inline input morph state (e.g. AI rewrite prompt or annotation note) */
  inlineInput?: ToneSelectionInlineInput;
}

export interface ToneSelectionToolbarProps {
  /** Optional external container ref to monitor; if omitted, wrap selectable content as `children` */
  containerRef?: React.RefObject<HTMLElement | null>;
  /** Action buttons rendered inside the floating overlay glass capsule */
  actions: ReadonlyArray<ToneSelectionAction>;
  /** Unified action callback receiving `(actionId, selectedText)` */
  onAction?: (actionId: string, selectedText: string) => void;
  /** Minimum trimmed character length before revealing the toolbar (default 1) */
  minLength?: number;
  /** Vertical gap in px between selection rect and toolbar (default 10) */
  offset?: number;
  /** Disable selection tracking */
  disabled?: boolean;
  /** Clear DOM text selection after clicking an action (default `false`) */
  clearOnAction?: boolean;
  locale?: ToneLocale;
  className?: string;
  children?: React.ReactNode;
}

interface SelectionCoords {
  left: number;
  top: number;
  placement: "top" | "bottom";
  text: string;
}

export function ToneSelectionToolbar({
  containerRef,
  actions,
  onAction,
  minLength = 1,
  offset = 10,
  disabled = false,
  clearOnAction = false,
  locale,
  className = "",
  children,
}: ToneSelectionToolbarProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";
  const mode = useToneMotionMode();
  const reduced = mode !== "normal";
  const toolbarSnappyTransition = resolveToneTransition(
    {
      ...TONE_SPRING_SNAPPY,
      opacity: { duration: TONE_DURATIONS.control, ease: TONE_EASE_OUT },
    },
    mode
  );
  const toolbarExitTransition = resolveToneTransition(TONE_EXIT_TRANSITION, mode);
  const toolbarInnerExitTransition = resolveToneTransition(
    { duration: TONE_DURATIONS.instant, ease: TONE_EASE_OUT },
    mode
  );

  const internalRef = React.useRef<HTMLDivElement | null>(null);
  const toolbarRef = React.useRef<HTMLDivElement | null>(null);
  const inlineInputRef = React.useRef<HTMLInputElement | null>(null);
  const composingRef = React.useRef(false);
  const [coords, setCoords] = React.useState<SelectionCoords | null>(null);
  const [portalActive, setPortalActive] = React.useState(false);
  const [activeInputAction, setActiveInputAction] = React.useState<ToneSelectionAction | null>(
    null
  );
  const [inputValue, setInputValue] = React.useState("");

  if (coords && !portalActive) {
    setPortalActive(true);
  }

  const activeInputActionRef = React.useRef<ToneSelectionAction | null>(null);
  activeInputActionRef.current = activeInputAction;

  const computeSelection = React.useCallback(() => {
    // Keep floating capsule anchored while user is typing in the expanded inline input
    if (activeInputActionRef.current) return;

    if (disabled || typeof window === "undefined") {
      setCoords(null);
      return;
    }
    const host = containerRef?.current ?? internalRef.current;
    if (!host) {
      setCoords(null);
      return;
    }
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) {
      setCoords(null);
      return;
    }

    const anchor = sel.anchorNode;
    const focus = sel.focusNode;
    if (!anchor || !focus || !host.contains(anchor) || !host.contains(focus)) {
      setCoords(null);
      return;
    }

    const text = sel.toString().trim();
    if (text.length < minLength) {
      setCoords(null);
      return;
    }

    const range = sel.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) {
      setCoords(null);
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const barW =
      toolbarRef.current?.offsetWidth ?? Math.min(vw - 24, Math.max(180, actions.length * 78));
    const barH = toolbarRef.current?.offsetHeight ?? 40;
    const pad = 12;

    const idealLeft = rect.left + rect.width / 2 - barW / 2;
    const clampedLeft = Math.max(pad, Math.min(vw - barW - pad, idealLeft));

    const fitsAbove = rect.top - barH - offset >= pad;
    const placement: "top" | "bottom" = fitsAbove ? "top" : "bottom";
    const rawTop = fitsAbove ? rect.top - barH - offset : rect.bottom + offset;
    const clampedTop = Math.max(pad, Math.min(vh - barH - pad, rawTop));

    setCoords({ left: Math.round(clampedLeft), top: Math.round(clampedTop), placement, text });
  }, [disabled, containerRef, minLength, offset, actions.length]);

  const isToolbarOpen = coords !== null;

  // Selection discovery listeners (only lightweight selection/pointer/key triggers while idle)
  React.useEffect(() => {
    if (disabled || typeof document === "undefined") {
      setCoords(null);
      setActiveInputAction(null);
      setInputValue("");
      return;
    }

    let rafId = 0;
    const schedule = () => {
      if (activeInputActionRef.current) return;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeSelection);
    };

    document.addEventListener("selectionchange", schedule);
    document.addEventListener("mouseup", schedule);
    document.addEventListener("keyup", schedule);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("selectionchange", schedule);
      document.removeEventListener("mouseup", schedule);
      document.removeEventListener("keyup", schedule);
    };
  }, [disabled, computeSelection]);

  const handleToolbarEscape = React.useCallback(() => {
    if (activeInputActionRef.current) {
      triggerToneSound("tick");
      setActiveInputAction(null);
      setInputValue("");
    } else {
      setCoords(null);
    }
  }, []);

  useModalStack(isToolbarOpen && !disabled, handleToolbarEscape, "floating");

  // Active viewport reposition & dismiss listeners (attached ONLY while toolbar is visible)
  React.useEffect(() => {
    if (disabled || !isToolbarOpen || typeof document === "undefined") return;

    let rafId = 0;
    const schedule = () => {
      if (activeInputActionRef.current) return;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeSelection);
    };

    const onPointerDownOutside = (e: Event) => {
      if (!activeInputActionRef.current) return;
      const target = e.target as Node | null;
      if (toolbarRef.current && target && toolbarRef.current.contains(target)) return;
      setActiveInputAction(null);
      setInputValue("");
      setCoords(null);
    };

    document.addEventListener("pointerdown", onPointerDownOutside);
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("scroll", schedule, { capture: true, passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("pointerdown", onPointerDownOutside);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule, true);
    };
  }, [disabled, isToolbarOpen, computeSelection]);

  // Focus inline input once morphed open
  React.useEffect(() => {
    if (!activeInputAction) return;
    const rafId = requestAnimationFrame(() => {
      inlineInputRef.current?.focus();
    });
    return () => cancelAnimationFrame(rafId);
  }, [activeInputAction]);

  // Re-clamp once the actual toolbar element measures its exact pixel width (including inline input expansion)
  useFluidLayoutEffect(() => {
    if (!coords || !toolbarRef.current || typeof window === "undefined") return;
    const barW = toolbarRef.current.offsetWidth;
    if (barW <= 0) return;
    const vw = window.innerWidth;
    const pad = 12;
    const maxLeft = Math.max(pad, vw - barW - pad);
    if (coords.left > maxLeft) {
      setCoords((prev) => (prev ? { ...prev, left: Math.round(maxLeft) } : prev));
    }
  }, [coords?.text, coords?.left, activeInputAction?.id]);

  const handleSubmitInlineInput = React.useCallback(() => {
    if (!activeInputAction?.inlineInput || !coords) return;
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    triggerToneHaptic("success");
    triggerToneSound("confirm");
    activeInputAction.inlineInput.onSubmit(trimmed, coords.text);
    activeInputAction.onSelect?.(coords.text);
    onAction?.(activeInputAction.id, coords.text);
    setActiveInputAction(null);
    setInputValue("");
    setCoords(null);
    if (clearOnAction && typeof window !== "undefined") {
      window.getSelection()?.removeAllRanges();
    }
  }, [activeInputAction, coords, inputValue, onAction, clearOnAction]);

  const floatingBar =
    coords || portalActive ? (
      <TonePortal viewport>
        <AnimatePresence onExitComplete={() => setPortalActive(false)}>
          {coords && (
            <motion.div
              ref={toolbarRef}
              role="toolbar"
              aria-label={isZh ? "文本选区快捷操作" : "Text selection actions"}
              style={{
                position: "fixed",
                left: coords.left,
                top: coords.top,
              }}
              initial={
                mode === "instant"
                  ? false
                  : reduced
                    ? { opacity: 0 }
                    : { opacity: 0, y: coords.placement === "top" ? 5 : -5, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reduced
                  ? { opacity: 0, transition: toolbarExitTransition }
                  : {
                      opacity: 0,
                      y: coords.placement === "top" ? 4 : -4,
                      scale: 0.96,
                      transition: toolbarExitTransition,
                    }
              }
              transition={toolbarSnappyTransition}
              onMouseDown={(e) => {
                // Keep browser text selection alive until action fires, while allowing inline input focus
                const target = e.target as HTMLElement | null;
                if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) {
                  return;
                }
                e.preventDefault();
              }}
              className="z-[var(--tone-z-popover)]"
            >
              <ToneGlass
                tier="floating"
                interactive={!reduced}
                rounded="md"
                className="flex items-center gap-0.5 p-1"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {activeInputAction?.inlineInput ? (
                    <motion.div
                      key={`inline-input-${activeInputAction.id}`}
                      initial={
                        mode === "instant"
                          ? false
                          : reduced
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 0.96 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={
                        reduced
                          ? { opacity: 0, transition: toolbarInnerExitTransition }
                          : { opacity: 0, scale: 0.96, transition: toolbarInnerExitTransition }
                      }
                      transition={toolbarSnappyTransition}
                      className="flex items-center gap-1.5 pe-0.5"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          triggerToneSound("tick");
                          setActiveInputAction(null);
                          setInputValue("");
                        }}
                        aria-label={isZh ? "返回操作条" : "Back to actions"}
                        className="tone-focus tone-touch-target inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                      >
                        <ArrowLeft
                          size={13}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                          className="tone-rtl-flip"
                        />
                      </button>

                      {activeInputAction.icon && (
                        <span className="shrink-0 text-[var(--tone-accent-ink)]">
                          {activeInputAction.icon}
                        </span>
                      )}

                      <input
                        ref={inlineInputRef}
                        type="text"
                        value={inputValue}
                        onCompositionStart={() => {
                          composingRef.current = true;
                        }}
                        onCompositionEnd={() => {
                          composingRef.current = false;
                        }}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => {
                          if (isImeComposing(e) || composingRef.current) return;
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleSubmitInlineInput();
                          } else if (e.key === "Escape") {
                            e.preventDefault();
                            e.stopPropagation();
                            triggerToneSound("tick");
                            setActiveInputAction(null);
                            setInputValue("");
                          }
                        }}
                        placeholder={
                          activeInputAction.inlineInput.placeholder ??
                          (isZh
                            ? `输入${activeInputAction.label}指令...`
                            : `${activeInputAction.label}...`)
                        }
                        className="tone-input-focus h-7 w-[min(200px,calc(100vw-130px))] bg-transparent px-1 text-[16px] text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-faint)] focus:outline-none sm:w-[240px] sm:text-[length:var(--tone-text-sm)]"
                      />

                      <ToneButton
                        type="button"
                        variant="primary"
                        size="sm"
                        disabled={!inputValue.trim()}
                        onClick={handleSubmitInlineInput}
                        className="h-7 shrink-0 gap-1 px-2.5 whitespace-nowrap"
                      >
                        <span>
                          {activeInputAction.inlineInput.submitLabel ?? (isZh ? "发送" : "Apply")}
                        </span>
                        <CornerDownLeft
                          size={11}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                        />
                      </ToneButton>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="selection-actions"
                      initial={
                        mode === "instant"
                          ? false
                          : reduced
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 0.97 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={
                        reduced
                          ? { opacity: 0, transition: toolbarInnerExitTransition }
                          : { opacity: 0, scale: 0.97, transition: toolbarInnerExitTransition }
                      }
                      transition={toolbarSnappyTransition}
                      className="flex items-center gap-0.5"
                    >
                      {actions.map((action) => (
                        <React.Fragment key={action.id}>
                          {action.dividerBefore && (
                            <span
                              aria-hidden="true"
                              className="mx-0.5 h-4 w-px bg-[var(--tone-border)]"
                            />
                          )}
                          <button
                            type="button"
                            disabled={action.disabled}
                            onClick={() => {
                              if (action.disabled) return;
                              triggerToneHaptic("selection");
                              triggerToneSound("tick");
                              if (action.inlineInput) {
                                setInputValue("");
                                setActiveInputAction(action);
                                return;
                              }
                              action.onSelect?.(coords.text);
                              onAction?.(action.id, coords.text);
                              if (clearOnAction && typeof window !== "undefined") {
                                window.getSelection()?.removeAllRanges();
                                setCoords(null);
                              }
                            }}
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className={toneCn(
                              "tone-focus tone-touch-target inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-2.5 font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                              action.destructive
                                ? "text-[var(--tone-danger-ink)] hover:bg-[var(--tone-danger-soft)]"
                                : "text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]",
                              action.disabled && "cursor-not-allowed opacity-45"
                            )}
                          >
                            {action.icon && <span className="shrink-0">{action.icon}</span>}
                            <span>{action.label}</span>
                            {action.shortcut && (
                              <ToneKbd className="ms-0.5">{action.shortcut}</ToneKbd>
                            )}
                          </button>
                        </React.Fragment>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </ToneGlass>
            </motion.div>
          )}
        </AnimatePresence>
      </TonePortal>
    ) : null;

  if (containerRef && children === undefined) {
    return floatingBar;
  }

  return (
    <div ref={internalRef} className={toneCn("relative", className)}>
      {children}
      {floatingBar}
    </div>
  );
}
