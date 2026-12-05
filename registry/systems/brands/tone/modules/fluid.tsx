"use client";

import { AlertCircle, Check, ChevronDown, ChevronLeft, Loader2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import {
  TONE_EASE_OUT,
  TONE_ICON_STROKE,
  TONE_SPRING_FLUID,
  TONE_SPRING_SNAPPY,
  ToneGlass,
  ToneGlassSurfaceContext,
  toneCn,
  triggerToneHaptic,
  triggerToneSound,
  useReducedMotion,
  useToneLocale,
} from "../primitives";

/* ==========================================================================
 * Tone UI v12.0 — Fluid Single-Surface Interactions
 *   ToneFluidTray, ToneDynamicPill, ToneSelectionToolbar
 * ========================================================================== */

const useFluidLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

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
  /** Liquid Glass floating chrome or pure neutral solid card (default `"glass"`) */
  surface?: ToneFluidTraySurface;
  /** Optional continuous Liquid Glass clarity/frost calibration (0 = clear .. 100 = tinted) */
  frost?: number;
  /** Optional adaptive glass polarity override (`"auto" | "light" | "dark"`) */
  glassTone?: "auto" | "light" | "dark";
  /** Floating bottom tray (default), centered modal tray, or in-flow inline morphing surface */
  placement?: ToneFluidTrayPlacement;
  /** Maximum tray width in px (default 420 for floating placements) */
  maxWidth?: number;
  /** Show top-right close button when `onOpenChange` is supplied (default `true` for floating) */
  showClose?: boolean;
  /** Close when clicking backdrop in floating placements (default `true`) */
  closeOnBackdrop?: boolean;
  locale?: "zh" | "en";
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
  frost,
  glassTone = "auto",
  placement = "bottom",
  maxWidth = 420,
  showClose,
  closeOnBackdrop = true,
  locale,
  className = "",
  contentClassName = "",
  children,
}: ToneFluidTrayProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";
  const reduced = useReducedMotion();
  const insideGlass = React.useContext(ToneGlassSurfaceContext);

  const effectiveSurface: ToneFluidTraySurface = insideGlass ? "solid" : surface;
  const isFloating = placement !== "inline";
  const shouldShowClose = showClose ?? (isFloating && Boolean(onOpenChange));

  const measureRef = React.useRef<HTMLDivElement | null>(null);
  const [measuredHeight, setMeasuredHeight] = React.useState<number | null>(null);
  const hasMeasuredRef = React.useRef(false);

  const prevViewKeyRef = React.useRef(viewKey);
  const directionRef = React.useRef<1 | -1>(1);
  const [navDirection, setNavDirection] = React.useState<1 | -1>(1);

  React.useEffect(() => {
    if (prevViewKeyRef.current !== viewKey) {
      prevViewKeyRef.current = viewKey;
      setNavDirection(directionRef.current);
      directionRef.current = 1;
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
    const el = measureRef.current;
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
  }, [open, viewKey]);

  React.useEffect(() => {
    if (!open || !onOpenChange) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        triggerToneSound("tick");
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const handleBack = React.useCallback(() => {
    directionRef.current = -1;
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    onBack?.();
  }, [onBack]);

  const handleClose = React.useCallback(() => {
    triggerToneSound("tick");
    onOpenChange?.(false);
  }, [onOpenChange]);

  const hasHeader = Boolean(title || subtitle || onBack || shouldShowClose);

  const innerBody = (
    <ToneGlassSurfaceContext.Provider value={effectiveSurface === "glass" || insideGlass}>
      <motion.div
        animate={measuredHeight !== null ? { height: measuredHeight } : undefined}
        initial={false}
        transition={
          reduced || !hasMeasuredRef.current
            ? { duration: 0.08, ease: TONE_EASE_OUT }
            : TONE_SPRING_FLUID
        }
        className="overflow-hidden"
      >
        <div ref={measureRef} className={toneCn("p-5", contentClassName)}>
          {hasHeader && (
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2">
                {onBack && (
                  <button
                    type="button"
                    onClick={handleBack}
                    aria-label={backLabel ?? (isZh ? "返回" : "Back")}
                    className="tone-focus tone-tactile-bevel inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                  >
                    <ChevronLeft size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </button>
                )}
                {(title || subtitle) && (
                  <div className="min-w-0">
                    {title && (
                      <h3
                        style={{ fontSize: "var(--tone-text-base)" }}
                        className="truncate font-semibold tracking-[-0.015em] text-[var(--tone-ink)]"
                      >
                        {title}
                      </h3>
                    )}
                    {subtitle && (
                      <p
                        style={{ fontSize: "var(--tone-text-xs)" }}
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
                  className="tone-focus inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                >
                  <X size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </button>
              )}
            </div>
          )}

          <div className="relative">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={viewKey}
                initial={reduced ? { opacity: 0 } : { opacity: 0, x: navDirection * 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={
                  reduced
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        x: navDirection * -12,
                        transition: { duration: 0.12, ease: TONE_EASE_OUT },
                      }
                }
                transition={reduced ? { duration: 0.1 } : { duration: 0.2, ease: TONE_EASE_OUT }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </ToneGlassSurfaceContext.Provider>
  );

  const surfaceShell =
    effectiveSurface === "glass" ? (
      <ToneGlass
        variant="elevated"
        rounded="2xl"
        interactive={!reduced}
        frost={frost}
        tone={glassTone}
        className={toneCn("w-full overflow-hidden", className)}
      >
        {innerBody}
      </ToneGlass>
    ) : (
      <div
        data-tone-surface="solid"
        className={toneCn(
          "tone-card w-full overflow-hidden rounded-[var(--tone-radius-2xl)] shadow-[var(--tone-shadow-lg)]",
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
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              reduced
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    scale: 0.98,
                    y: 6,
                    transition: { duration: 0.14, ease: TONE_EASE_OUT },
                  }
            }
            transition={reduced ? { duration: 0.1 } : TONE_SPRING_FLUID}
            className="w-full"
          >
            {surfaceShell}
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          className={toneCn(
            "fixed inset-0 z-[var(--tone-z-modal)] flex justify-center px-4",
            placement === "center"
              ? "items-center"
              : "items-end pb-[max(16px,env(safe-area-inset-bottom))]"
          )}
        >
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: TONE_EASE_OUT }}
            onClick={() => {
              if (closeOnBackdrop) handleClose();
            }}
            className="fixed inset-0 bg-[var(--tone-scrim)]"
          />
          <motion.div
            style={{ maxWidth }}
            initial={
              reduced
                ? { opacity: 0 }
                : placement === "center"
                  ? { opacity: 0, scale: 0.96, y: 8 }
                  : { opacity: 0, y: 24, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduced
                ? { opacity: 0 }
                : placement === "center"
                  ? {
                      opacity: 0,
                      scale: 0.96,
                      y: 6,
                      transition: { duration: 0.13, ease: TONE_EASE_OUT },
                    }
                  : {
                      opacity: 0,
                      y: 20,
                      scale: 0.98,
                      transition: { duration: 0.14, ease: TONE_EASE_OUT },
                    }
            }
            transition={reduced ? { duration: 0.12 } : TONE_SPRING_FLUID}
            className="relative z-10 w-full"
          >
            {surfaceShell}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* --- 2. ToneDynamicPill (Dynamic Island-style Morphing Liquid Glass Capsule) --- */

export type ToneDynamicPillStatus = "idle" | "loading" | "success" | "error";
export type ToneDynamicPillPosition = "top" | "bottom" | "inline";

export interface ToneDynamicPillProps {
  /** Operational state reflected by the leading glyph and micro-acoustic cue */
  status: ToneDynamicPillStatus;
  /** Compact primary label shown in the capsule bar */
  label: React.ReactNode;
  /** Optional concise secondary metadata or metric shown inline or in expanded view */
  detail?: React.ReactNode;
  /** Optional custom icon for `idle` status */
  icon?: React.ReactNode;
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
  /** Optional continuous Liquid Glass clarity/frost calibration (0 = clear .. 100 = tinted) */
  frost?: number;
  /** Optional adaptive glass polarity override (`"auto" | "light" | "dark"`) */
  glassTone?: "auto" | "light" | "dark";
  locale?: "zh" | "en";
  className?: string;
}

export function ToneDynamicPill({
  status,
  label,
  detail,
  icon,
  expanded: controlledExpanded,
  defaultExpanded = false,
  onExpandedChange,
  expandedContent,
  action,
  position = "inline",
  frost,
  glassTone = "auto",
  locale,
  className = "",
}: ToneDynamicPillProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";
  const reduced = useReducedMotion();

  const [uncontrolledExpanded, setUncontrolledExpanded] = React.useState(defaultExpanded);
  const isExpanded = controlledExpanded ?? uncontrolledExpanded;
  const canExpand = Boolean(expandedContent || detail);

  const setExpanded = React.useCallback(
    (next: boolean) => {
      if (controlledExpanded === undefined) {
        setUncontrolledExpanded(next);
      }
      onExpandedChange?.(next);
    },
    [controlledExpanded, onExpandedChange]
  );

  const prevStatusRef = React.useRef<ToneDynamicPillStatus>(status);
  React.useEffect(() => {
    if (prevStatusRef.current === status) return;
    prevStatusRef.current = status;
    if (status === "loading") {
      triggerToneHaptic("selection");
      triggerToneSound("tick");
    } else if (status === "success") {
      triggerToneHaptic("success");
      triggerToneSound("confirm");
    } else if (status === "error") {
      triggerToneHaptic("error");
      triggerToneSound("error");
    } else {
      triggerToneSound("pop");
    }
  }, [status]);

  React.useEffect(() => {
    if (!isExpanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setExpanded(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isExpanded, setExpanded]);

  const statusGlyph = (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={status}
        initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.72 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.72 }}
        transition={reduced ? { duration: 0.08 } : TONE_SPRING_SNAPPY}
        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
      >
        {status === "loading" ? (
          <Loader2
            size={14}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className="tone-spinner text-[var(--tone-accent)]"
          />
        ) : status === "success" ? (
          <span className="inline-flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[var(--tone-success-soft)] text-[var(--tone-success)]">
            <Check size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </span>
        ) : status === "error" ? (
          <span className="inline-flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[var(--tone-danger-soft)] text-[var(--tone-danger)]">
            <AlertCircle size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </span>
        ) : icon ? (
          <span className="text-[var(--tone-ink-secondary)]">{icon}</span>
        ) : (
          <span className="h-2 w-2 rounded-full bg-[var(--tone-ink-muted)]" />
        )}
      </motion.span>
    </AnimatePresence>
  );

  const toggleExpand = () => {
    if (!canExpand) return;
    triggerToneHaptic("selection");
    triggerToneSound("pop");
    setExpanded(!isExpanded);
  };

  const pillNode = (
    <motion.div
      layout={!reduced}
      transition={reduced ? { duration: 0.1 } : TONE_SPRING_FLUID}
      style={{ borderRadius: isExpanded ? "var(--tone-radius-2xl)" : "var(--tone-radius-pill)" }}
      className={toneCn(
        "inline-block max-w-full",
        isExpanded ? "w-full max-w-[380px]" : "w-fit",
        className
      )}
    >
      <ToneGlass
        variant="regular"
        rounded={isExpanded ? "2xl" : "pill"}
        interactive={!reduced}
        frost={frost}
        tone={glassTone}
        className="overflow-hidden"
      >
        <div
          role="status"
          aria-live="polite"
          className={toneCn("flex items-center gap-2.5", isExpanded ? "px-4 py-3" : "px-3.5 py-2")}
        >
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
              "tone-focus flex min-w-0 flex-1 items-center gap-2 text-left",
              canExpand ? "cursor-pointer" : "cursor-default"
            )}
          >
            {statusGlyph}
            <span
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="truncate font-medium tracking-[-0.01em] text-[var(--tone-ink)]"
            >
              {label}
            </span>
            {detail && !isExpanded && (
              <span
                style={{ fontSize: "var(--tone-text-xs)" }}
                className="tone-tabular hidden truncate text-[var(--tone-ink-muted)] sm:inline"
              >
                {detail}
              </span>
            )}
            {canExpand && (
              <ChevronDown
                size={13}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                className={toneCn(
                  "ml-auto shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]",
                  isExpanded && "rotate-180"
                )}
              />
            )}
          </button>

          {action && (
            <div className="shrink-0" onClick={(e) => e.stopPropagation()}>
              {action}
            </div>
          )}
        </div>

        <AnimatePresence initial={false}>
          {isExpanded && canExpand && (
            <motion.div
              key="expanded-body"
              initial={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={
                reduced
                  ? { opacity: 0 }
                  : { opacity: 0, height: 0, transition: { duration: 0.14, ease: TONE_EASE_OUT } }
              }
              transition={reduced ? { duration: 0.1 } : TONE_SPRING_FLUID}
              className="overflow-hidden"
            >
              <div className="border-t border-[var(--tone-border-subtle)] px-4 pt-3 pb-3.5">
                {detail && (
                  <div
                    style={{ fontSize: "var(--tone-text-xs)" }}
                    className="tone-tabular mb-2 text-[var(--tone-ink-muted)]"
                  >
                    {detail}
                  </div>
                )}
                {expandedContent && (
                  <div
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="text-[var(--tone-ink-secondary)]"
                  >
                    {expandedContent}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </ToneGlass>
    </motion.div>
  );

  if (position === "inline") {
    return pillNode;
  }

  return (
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
  );
}

/* --- 3. ToneSelectionToolbar (Viewport-Clamped Liquid Glass Text Selection Bar) --- */

export interface ToneSelectionAction {
  id: string;
  label: string;
  icon?: React.ReactNode;
  shortcut?: string;
  dividerBefore?: boolean;
  destructive?: boolean;
  disabled?: boolean;
  onSelect?: (selectedText: string) => void;
}

export interface ToneSelectionToolbarProps {
  /** Optional external container ref to monitor; if omitted, wrap selectable content as `children` */
  containerRef?: React.RefObject<HTMLElement | null>;
  /** Action buttons rendered inside the floating Liquid Glass capsule */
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
  /** Optional continuous Liquid Glass clarity/frost calibration (0 = clear .. 100 = tinted) */
  frost?: number;
  /** Optional adaptive glass polarity override (`"auto" | "light" | "dark"`) */
  glassTone?: "auto" | "light" | "dark";
  locale?: "zh" | "en";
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
  frost,
  glassTone = "auto",
  locale,
  className = "",
  children,
}: ToneSelectionToolbarProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";
  const reduced = useReducedMotion();

  const internalRef = React.useRef<HTMLDivElement | null>(null);
  const toolbarRef = React.useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = React.useState<SelectionCoords | null>(null);

  const computeSelection = React.useCallback(() => {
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

  React.useEffect(() => {
    if (disabled || typeof document === "undefined") {
      setCoords(null);
      return;
    }

    let rafId = 0;
    const schedule = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeSelection);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCoords(null);
      }
    };

    document.addEventListener("selectionchange", schedule);
    document.addEventListener("mouseup", schedule);
    document.addEventListener("keyup", schedule);
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("scroll", schedule, { capture: true, passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("selectionchange", schedule);
      document.removeEventListener("mouseup", schedule);
      document.removeEventListener("keyup", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [disabled, computeSelection]);

  // Re-clamp once the actual toolbar element measures its exact pixel width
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
  }, [coords?.text, coords?.left]);

  const floatingBar = (
    <AnimatePresence>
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
            reduced
              ? { opacity: 0 }
              : { opacity: 0, y: coords.placement === "top" ? 5 : -5, scale: 0.96 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            reduced
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  y: coords.placement === "top" ? 4 : -4,
                  scale: 0.96,
                  transition: { duration: 0.11, ease: TONE_EASE_OUT },
                }
          }
          transition={reduced ? { duration: 0.08 } : TONE_SPRING_SNAPPY}
          onMouseDown={(e) => {
            // Keep browser text selection alive until action fires
            e.preventDefault();
          }}
          className="z-[var(--tone-z-popover)]"
        >
          <ToneGlass
            variant="regular"
            rounded="pill"
            interactive={!reduced}
            frost={frost}
            tone={glassTone}
            className="flex items-center gap-0.5 px-1.5 py-1"
          >
            {actions.map((action) => (
              <React.Fragment key={action.id}>
                {action.dividerBefore && (
                  <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-[var(--tone-border)]" />
                )}
                <button
                  type="button"
                  disabled={action.disabled}
                  onClick={() => {
                    if (action.disabled) return;
                    triggerToneHaptic("selection");
                    triggerToneSound("tick");
                    action.onSelect?.(coords.text);
                    onAction?.(action.id, coords.text);
                    if (clearOnAction && typeof window !== "undefined") {
                      window.getSelection()?.removeAllRanges();
                      setCoords(null);
                    }
                  }}
                  style={{ fontSize: "var(--tone-text-xs)" }}
                  className={toneCn(
                    "tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full px-2.5 font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                    action.destructive
                      ? "text-[var(--tone-danger)] hover:bg-[var(--tone-danger-soft)]"
                      : "text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]",
                    action.disabled && "cursor-not-allowed opacity-45"
                  )}
                >
                  {action.icon && <span className="shrink-0">{action.icon}</span>}
                  <span>{action.label}</span>
                  {action.shortcut && (
                    <span className="ml-0.5 font-mono text-[length:var(--tone-text-2xs)] text-[var(--tone-ink-faint)]">
                      {action.shortcut}
                    </span>
                  )}
                </button>
              </React.Fragment>
            ))}
          </ToneGlass>
        </motion.div>
      )}
    </AnimatePresence>
  );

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
