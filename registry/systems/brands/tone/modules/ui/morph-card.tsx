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
  TONE_PRESS,
  TONE_SPRING_GENTLE,
  TONE_STAGGER,
} from "../motion-tokens";
import { TonePortal, useDialogA11y } from "../portal";
import { useToneLocale, useToneMotionMode, ToneGlassSurfaceContext } from "../runtime";

/**
 * Shared-element Morphing Card (Motion Primitives MorphingDialog pattern).
 * Uses a scoped `<LayoutGroup>`, renders a layout placeholder while open to avoid dual `layoutId` mounts,
 * applies inline numeric `borderRadius` + `layout="position"` on text for scale-corrected morphs,
 * and portals its modal layer with unified `useDialogA11y` (focus trap, scroll lock, stack Escape).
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
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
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
  const handleClose = React.useCallback(() => setOpen(false), [setOpen]);
  const { zIndex } = useDialogA11y(open, panelRef, handleClose);
  const maxWidthClass = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
  }[maxWidth];

  const cardTransition = resolveToneTransition(TONE_SPRING_GENTLE, mode);
  const backdropTransition = resolveToneTransition(TONE_PAGE_ENTER_TRANSITION, mode);
  const detailTransition = resolveToneTransition(
    { duration: TONE_DURATIONS.control, ease: TONE_EASE_OUT, delay: TONE_STAGGER.base },
    mode
  );
  const detailExitTransition = resolveToneTransition(TONE_EXIT_TRANSITION, mode);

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
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="tone-tabular mt-0.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]"
              >
                {meta}
              </motion.div>
            ) : (
              <div
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="tone-tabular mt-0.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]"
              >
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
            style={{ borderRadius: 16 }}
            className={toneCn(
              "tone-card pointer-events-none invisible rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-[var(--tone-card-p)] text-left",
              className
            )}
          >
            {cardInner(false)}
          </div>
        ) : (
          <motion.div
            layoutId={reduced ? undefined : `${scope}-${id}-card`}
            role="button"
            tabIndex={0}
            aria-haspopup="dialog"
            aria-expanded={false}
            onClick={() => setOpen(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setOpen(true);
              }
            }}
            whileTap={reduced ? undefined : { scale: TONE_PRESS.card }}
            transition={cardTransition}
            style={{ borderRadius: 16 }}
            className={toneCn(
              "tone-card tone-hover-card tone-focus cursor-pointer rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-[var(--tone-card-p)] text-left",
              className
            )}
          >
            {cardInner(!reduced)}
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
                exit={{ opacity: 0 }}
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
                  layoutId={reduced ? undefined : `${scope}-${id}-card`}
                  onClick={(e) => e.stopPropagation()}
                  transition={cardTransition}
                  style={{ borderRadius: 22 }}
                  className={`tone-glass-floating relative w-full ${maxWidthClass} overflow-visible rounded-[var(--tone-radius-xl)] border text-[var(--tone-ink)] outline-none`}
                >
                  <div className="relative z-10 overflow-hidden rounded-[inherit]">
                    <ToneGlassSurfaceContext.Provider value={true}>
                      <div className="flex items-start justify-between gap-3 border-b border-[var(--tone-border)] px-6 pt-5 pb-4">
                        <div className="min-w-0">
                          <motion.div
                            layout="position"
                            layoutId={reduced ? undefined : `${scope}-${id}-title`}
                            transition={cardTransition}
                            className="text-[length:var(--tone-text-base)] font-semibold text-[var(--tone-ink)]"
                          >
                            {title}
                          </motion.div>
                          {meta && (
                            <motion.div
                              layout="position"
                              layoutId={reduced ? undefined : `${scope}-${id}-meta`}
                              transition={cardTransition}
                              style={{ fontFamily: "var(--tone-font-mono)" }}
                              className="tone-tabular mt-0.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]"
                            >
                              {meta}
                            </motion.div>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          {badge}
                          <button
                            type="button"
                            aria-label={isZh ? "关闭" : "Close"}
                            onClick={handleClose}
                            className="tone-pressable tone-press-icon tone-focus tone-touch-target inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                          >
                            <X size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                          </button>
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
                    </ToneGlassSurfaceContext.Provider>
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
