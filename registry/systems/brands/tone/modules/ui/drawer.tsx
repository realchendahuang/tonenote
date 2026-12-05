"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion, useDragControls } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { ToneGlassSurfaceContext } from "../glass";
import { TONE_ICON_STROKE } from "../icons";
import { TONE_EASE_DRAWER, TONE_EASE_OUT, TONE_REDUCED_TRANSITION } from "../motion-tokens";
import { TonePortal, useDialogA11y, useReducedMotion, useToneLocale } from "../portal";
import { ToneButton } from "./button";

/**
 * 8. ToneDrawer — Vaul-style bottom drag-to-dismiss drawer with handle-only drag controls,
 * flex-col scroll layout (never clips footer), TonePortal & useDialogA11y.
 */
export function ToneDrawer({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  role = "dialog",
  closeOnBackdropClick = true,
  closeOnEscape = true,
  locale: localeProp,
  className = "",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  role?: "dialog" | "alertdialog";
  closeOnBackdropClick?: boolean;
  closeOnEscape?: boolean;
  locale?: ToneLocale;
  className?: string;
}) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const dragControls = useDragControls();
  const reduced = useReducedMotion();
  const drawerId = React.useId();
  const titleId = `${drawerId}-title`;
  const descriptionId = description ? `${drawerId}-desc` : undefined;
  const { zIndex } = useDialogA11y(open, panelRef, onClose, { closeOnEscape });

  return (
    <TonePortal viewport>
      <AnimatePresence>
        {open && (
          <motion.div
            key="tone-vaul-backdrop"
            role={role}
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: reduced ? TONE_REDUCED_TRANSITION : { duration: 0.18, ease: TONE_EASE_OUT },
            }}
            transition={reduced ? TONE_REDUCED_TRANSITION : { duration: 0.22, ease: TONE_EASE_OUT }}
            onClick={closeOnBackdropClick ? onClose : undefined}
            style={{
              backgroundColor: "var(--tone-scrim)",
              fontFamily: "var(--tone-font-sans)",
              zIndex,
            }}
            className="tone-modal-scrim fixed inset-0 flex items-end justify-center antialiased"
          >
            <motion.div
              ref={panelRef}
              tabIndex={-1}
              data-tone-glass-surface="true"
              initial={reduced ? { opacity: 0 } : { y: "100%" }}
              animate={reduced ? { opacity: 1 } : { y: 0 }}
              exit={
                reduced
                  ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
                  : { y: "100%", transition: { duration: 0.22, ease: TONE_EASE_DRAWER } }
              }
              transition={
                reduced ? TONE_REDUCED_TRANSITION : { duration: 0.34, ease: TONE_EASE_DRAWER }
              }
              drag={reduced || !closeOnBackdropClick ? false : "y"}
              dragListener={false}
              dragControls={dragControls}
              dragConstraints={{ top: 0 }}
              dragElastic={{ top: 0.06, bottom: 0.5 }}
              onDragEnd={(_, info) => {
                if (closeOnBackdropClick && (info.offset.y > 90 || info.velocity.y > 420)) {
                  onClose();
                }
              }}
              onClick={(e) => e.stopPropagation()}
              className={toneCn(
                "tone-chrome-glass-elevated flex max-h-[84vh] w-full max-w-xl flex-col overflow-hidden rounded-t-[var(--tone-radius-2xl)] border-x border-t text-[var(--tone-ink)] outline-none",
                className
              )}
            >
              <ToneGlassSurfaceContext.Provider value={true}>
                <div
                  onPointerDown={(e) => {
                    if (!reduced && closeOnBackdropClick) dragControls.start(e);
                  }}
                  className="flex shrink-0 cursor-grab touch-none justify-center pt-3 pb-1.5 active:cursor-grabbing"
                >
                  <span className="tone-drawer-handle" aria-hidden="true" />
                </div>
                <div className="flex shrink-0 items-start justify-between gap-3 border-b border-[var(--tone-border)] px-5 py-3">
                  <div className="min-w-0">
                    <h2 id={titleId} className="truncate text-[length:var(--tone-text-base)] font-semibold">
                      {title}
                    </h2>
                    {description && (
                      <p id={descriptionId} className="mt-0.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                        {description}
                      </p>
                    )}
                  </div>
                  <ToneButton
                    variant="ghost"
                    size="icon-sm"
                    onClick={onClose}
                    aria-label={isZh ? "关闭抽屉" : "Close drawer"}
                  >
                    <X size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </ToneButton>
                </div>
                <div className="tone-scrollbar min-h-0 flex-1 overflow-y-auto px-5 py-4">{children}</div>
                {footer && (
                  <div className="tone-chrome-glass-footer flex shrink-0 items-center justify-end gap-2 border-t px-5 py-3 pb-[calc(0.75rem+var(--tone-safe-bottom))]">
                    {footer}
                  </div>
                )}
              </ToneGlassSurfaceContext.Provider>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </TonePortal>
  );
}

export const Drawer = ToneDrawer;
