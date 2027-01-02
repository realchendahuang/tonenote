"use client";

import { X } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import {
  resolveToneTransition,
  TONE_DURATIONS,
  TONE_EASE_OUT,
  TONE_EXIT_TRANSITION,
  TONE_PAGE_ENTER_TRANSITION,
  TONE_PAGE_EXIT_TRANSITION,
  TONE_PRESS,
  TONE_SPRING_FLUID,
  TONE_STAGGER,
} from "../motion-tokens";
import { TonePortal, useDialogA11y } from "../portal";
import {
  isImeComposing,
  ToneGlassSurfaceProvider,
  useToneLocale,
  useToneMotionMode,
} from "../runtime";
import { ToneButton } from "./button";

const MORPH_DIALOG_WIDTH_PX = {
  sm: 384,
  md: 448,
  lg: 512,
  xl: 576,
} as const;

const MORPH_MAX_ASPECT_DELTA = 1.25;

/**
 * Shared-element Morphing Card (Motion Primitives MorphingDialog pattern) with automatic
 * anti-distortion guardrail:
 * - When source card & target dialog have similar proportions (`aspectRatioDelta <= 1.25`),
 *   uses scoped `<LayoutGroup>` shared `layoutId` morphing.
 * - When aspect ratios diverge beyond `1.25x` (e.g. wide strip card -> tall modal), switches
 *   automatically to uniform `scale(0.96 -> 1)` + `clip-path` inset morphing so text/media
 *   never squash or stretch (`non-uniform-scale` safe).
 */
export function ToneMorphCard({
  id,
  title,
  meta,
  summary,
  detail,
  badge,
  open: controlledOpen,
  onOpenChange,
  maxWidth = "md",
  variant = "default",
  locale: localeProp,
  className = "",
}: {
  id: string;
  title: string;
  meta?: string;
  summary: React.ReactNode;
  detail: React.ReactNode;
  badge?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  maxWidth?: "sm" | "md" | "lg" | "xl";
  /** Surface variant aligned with `ToneCard` (`"default"` or `"subtle"`). */
  variant?: "default" | "subtle";
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh" || locale === "zh-tw";
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) setUncontrolledOpen(next);
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange]
  );
  const scope = React.useId();
  const mode = useToneMotionMode();
  const reduced = mode !== "normal";
  const [portalActive, setPortalActive] = React.useState(open);
  if (open && !portalActive) {
    setPortalActive(true);
  }
  const triggerRef = React.useRef<HTMLDivElement | null>(null);
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const [useClipMorph, setUseClipMorph] = React.useState(false);

  const openWithAspectGuard = React.useCallback(() => {
    const node = triggerRef.current;
    if (node && typeof window !== "undefined") {
      const rect = node.getBoundingClientRect();
      if (rect.width >= 80 && rect.height >= 40) {
        const vw = Math.max(320, window.innerWidth - 32);
        const targetW = Math.min(vw, MORPH_DIALOG_WIDTH_PX[maxWidth]);
        // Estimate expanded dialog height (header + summary/detail body) bounded by viewport
        const targetH = Math.min(window.innerHeight * 0.72, Math.max(rect.height * 1.45, 320));
        const srcRatio = rect.width / Math.max(1, rect.height);
        const dstRatio = targetW / Math.max(1, targetH);
        const delta = Math.max(srcRatio / dstRatio, dstRatio / srcRatio);
        setUseClipMorph(delta > MORPH_MAX_ASPECT_DELTA);
      } else {
        setUseClipMorph(false);
      }
    }
    setOpen(true);
  }, [maxWidth, setOpen]);

  const allowSharedLayout = !reduced && !useClipMorph;
  const handleClose = React.useCallback(() => setOpen(false), [setOpen]);
  const { zIndex } = useDialogA11y(open, panelRef, handleClose);
  const maxWidthClass = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
  }[maxWidth];

  const cardTransition = resolveToneTransition(TONE_SPRING_FLUID, mode);
  const backdropTransition = resolveToneTransition(TONE_PAGE_ENTER_TRANSITION, mode);
  const backdropExitTransition = resolveToneTransition(TONE_PAGE_EXIT_TRANSITION, mode);
  const detailTransition = resolveToneTransition(
    { duration: TONE_DURATIONS.control, ease: TONE_EASE_OUT, delay: TONE_STAGGER.base },
    mode
  );
  const detailExitTransition = resolveToneTransition(TONE_EXIT_TRANSITION, mode);
  const surfaceClass = variant === "subtle" ? "bg-[var(--tone-bg-subtle)]" : "";

  const cardInner = (withLayoutId: boolean) => (
    <>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          {withLayoutId ? (
            <motion.div
              layout="position"
              layoutId={`${scope}-${id}-title`}
              transition={cardTransition}
              className="truncate text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]"
            >
              {title}
            </motion.div>
          ) : (
            <div className="truncate text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]">
              {title}
            </div>
          )}
          {meta &&
            (withLayoutId ? (
              <motion.div
                layout="position"
                layoutId={`${scope}-${id}-meta`}
                transition={cardTransition}
                className="tone-tabular mt-0.5 font-mono text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]"
              >
                {meta}
              </motion.div>
            ) : (
              <div className="tone-tabular mt-0.5 font-mono text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                {meta}
              </div>
            ))}
        </div>
        {badge}
      </div>
      <div className="mt-2.5 text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink-muted)]">
        {summary}
      </div>
    </>
  );

  return (
    <LayoutGroup id={scope}>
      <div ref={triggerRef} className="min-w-0">
        {open ? (
          <div
            aria-hidden="true"
            data-slot="card"
            className={toneCn(
              "tone-card pointer-events-none invisible rounded-[var(--tone-radius-lg)] p-[var(--tone-card-p)] text-start",
              surfaceClass,
              className
            )}
          >
            {cardInner(false)}
          </div>
        ) : (
          <motion.div
            layoutId={allowSharedLayout ? `${scope}-${id}-card` : undefined}
            data-slot="card"
            data-tone-morph-mode={useClipMorph ? "clip" : "layout"}
            role="button"
            tabIndex={0}
            aria-haspopup="dialog"
            aria-expanded={false}
            onClick={openWithAspectGuard}
            onKeyDown={(e) => {
              if (isImeComposing(e)) return;
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openWithAspectGuard();
              }
            }}
            whileTap={reduced ? undefined : { scale: TONE_PRESS.card }}
            transition={cardTransition}
            data-variant={variant}
            style={{ borderRadius: "var(--tone-radius-lg)" }}
            className={toneCn(
              "tone-card tone-hover-card tone-focus cursor-pointer rounded-[var(--tone-radius-lg)] p-[var(--tone-card-p)] text-start",
              surfaceClass,
              className
            )}
          >
            {cardInner(allowSharedLayout)}
          </motion.div>
        )}
      </div>

      {(open || portalActive) && (
        <TonePortal anchorRef={triggerRef}>
          <AnimatePresence onExitComplete={() => setPortalActive(false)}>
            {open && (
              <motion.div
                key="morph-backdrop"
                role="dialog"
                aria-modal="true"
                aria-label={title}
                initial={mode === "instant" ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: backdropExitTransition }}
                transition={backdropTransition}
                onClick={handleClose}
                style={{
                  backgroundColor: "var(--tone-scrim)",
                  fontFamily: "var(--tone-font-sans)",
                  zIndex,
                }}
                className="tone-modal-scrim fixed inset-0 flex items-center justify-center p-4"
              >
                <motion.div
                  ref={panelRef}
                  tabIndex={-1}
                  data-tone-glass-host=""
                  data-tone-glass-surface="true"
                  data-tone-morph-mode={useClipMorph ? "clip" : "layout"}
                  layoutId={allowSharedLayout ? `${scope}-${id}-card` : undefined}
                  initial={
                    !allowSharedLayout && mode === "normal"
                      ? {
                          opacity: 0,
                          scale: 0.96,
                          clipPath: "inset(6% 4% 6% 4% round var(--tone-radius-xl))",
                        }
                      : !allowSharedLayout && mode === "reduced"
                        ? { opacity: 0 }
                        : undefined
                  }
                  animate={
                    !allowSharedLayout && mode === "normal"
                      ? {
                          opacity: 1,
                          scale: 1,
                          clipPath: "inset(0% 0% 0% 0% round var(--tone-radius-xl))",
                        }
                      : !allowSharedLayout && mode === "reduced"
                        ? { opacity: 1 }
                        : undefined
                  }
                  exit={
                    !allowSharedLayout && mode === "normal"
                      ? {
                          opacity: 0,
                          scale: 0.97,
                          clipPath: "inset(4% 3% 4% 3% round var(--tone-radius-xl))",
                          transition: detailExitTransition,
                        }
                      : !allowSharedLayout && mode === "reduced"
                        ? { opacity: 0, transition: detailExitTransition }
                        : undefined
                  }
                  onClick={(e) => e.stopPropagation()}
                  transition={
                    allowSharedLayout
                      ? cardTransition
                      : resolveToneTransition(
                          { duration: TONE_DURATIONS.surface, ease: TONE_EASE_OUT },
                          mode
                        )
                  }
                  style={
                    {
                      borderRadius: "var(--tone-radius-xl)",
                      "--tone-parent-radius": "var(--tone-radius-xl)",
                      "--tone-parent-pad": "var(--tone-space-3)",
                      "--tone-radius-concentric":
                        "min(var(--tone-radius-xl), max(calc(var(--tone-radius-xl) - var(--tone-space-3) * var(--tone-g2-scale, 1)), var(--tone-radius-sm)))",
                    } as React.CSSProperties
                  }
                  className={`tone-glass-floating relative w-full ${maxWidthClass} overflow-visible rounded-[var(--tone-radius-xl)] border text-[var(--tone-ink)] outline-none focus-visible:shadow-[var(--tone-shadow-focus)]`}
                >
                  <div className="relative z-10 overflow-hidden rounded-[inherit]">
                    <ToneGlassSurfaceProvider tier="floating">
                      <div className="flex items-start justify-between gap-3 border-b border-[var(--tone-border)] px-6 pt-5 pb-4">
                        <div className="min-w-0">
                          <motion.div
                            layout={allowSharedLayout ? "position" : undefined}
                            layoutId={allowSharedLayout ? `${scope}-${id}-title` : undefined}
                            transition={cardTransition}
                            className="text-[length:var(--tone-text-base)] font-semibold text-[var(--tone-ink)]"
                          >
                            {title}
                          </motion.div>
                          {meta && (
                            <motion.div
                              layout={allowSharedLayout ? "position" : undefined}
                              layoutId={allowSharedLayout ? `${scope}-${id}-meta` : undefined}
                              transition={cardTransition}
                              className="tone-tabular mt-0.5 font-mono text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]"
                            >
                              {meta}
                            </motion.div>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          {badge}
                          <ToneButton
                            variant="ghost"
                            size="icon-sm"
                            aria-label={isZh ? "关闭" : "Close"}
                            onClick={handleClose}
                            className="tone-overlay-close tone-touch-target tone-press-icon"
                          >
                            <X size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                          </ToneButton>
                        </div>
                      </div>
                      <motion.div
                        initial={
                          mode === "instant"
                            ? false
                            : reduced
                              ? { opacity: 0 }
                              : { opacity: 0, y: 6 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          reduced
                            ? { opacity: 0, transition: detailExitTransition }
                            : { opacity: 0, y: 4, transition: detailExitTransition }
                        }
                        transition={detailTransition}
                        className="px-6 py-4 text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink-secondary)]"
                      >
                        {detail}
                      </motion.div>
                    </ToneGlassSurfaceProvider>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </TonePortal>
      )}
    </LayoutGroup>
  );
}
