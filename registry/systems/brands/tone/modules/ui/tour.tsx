"use client";

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { resolveToneLocaleDirection, type ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import {
  resolveToneTransition,
  TONE_DURATIONS,
  TONE_EASE_OUT,
  TONE_EXIT_TRANSITION,
  TONE_SPRING_SNAPPY,
} from "../motion-tokens";
import { TonePortal, useDialogA11y, useToneLocale } from "../portal";
import {
  isImeComposing,
  isToneEditableTarget,
  ToneGlassSurfaceProvider,
  useToneMotionMode,
} from "../runtime";
import { ToneButton } from "./button";

export interface ToneTourStep {
  id: string;
  /** CSS selector or element resolver for spotlight target. Omit to center the step card. */
  target?: string | (() => HTMLElement | null);
  title: React.ReactNode;
  description: React.ReactNode;
  placement?: "top" | "bottom" | "left" | "right";
}

export interface ToneTourProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  steps: readonly ToneTourStep[];
  /** Controlled step index (0-based). */
  step?: number;
  /** Initial step index for uncontrolled usage. */
  defaultStep?: number;
  onStepChange?: (index: number) => void;
  onFinish?: () => void;
  onSkip?: () => void;
  skipLabel?: string;
  showCloseButton?: boolean;
  lockScroll?: boolean;
  inertBackground?: boolean;
  /** Padding around highlighted target cutout in pixels. */
  spotlightPadding?: number;
  locale?: ToneLocale | (string & {});
}

interface TargetBox {
  top: number;
  left: number;
  width: number;
  height: number;
}

function resolveTargetEl(target?: ToneTourStep["target"]): HTMLElement | null {
  if (!target || typeof document === "undefined") return null;
  if (typeof target === "function") return target();
  return document.querySelector<HTMLElement>(target);
}

export function ToneTour({
  open,
  onOpenChange,
  steps,
  step: controlledStep,
  defaultStep = 0,
  onStepChange,
  onFinish,
  onSkip,
  skipLabel,
  showCloseButton = true,
  lockScroll = true,
  inertBackground = true,
  spotlightPadding = 8,
  locale: localeProp,
}: ToneTourProps) {
  const locale = useToneLocale(localeProp as ToneLocale | undefined);
  const isZh = locale === "zh" || locale === "zh-tw";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const [uncontrolledStep, setUncontrolledStep] = React.useState(defaultStep);
  const isControlled = controlledStep !== undefined;
  const activeIdx = Math.min(
    Math.max(0, isControlled ? controlledStep : uncontrolledStep),
    Math.max(0, steps.length - 1)
  );
  const activeStep = steps[activeIdx];

  const [box, setBox] = React.useState<TargetBox | null>(null);
  const [viewport, setViewport] = React.useState<{ w: number; h: number }>({ w: 1280, h: 800 });
  const [cardHeight, setCardHeight] = React.useState<number>(180);
  const [portalMounted, setPortalMounted] = React.useState(open);
  React.useEffect(() => {
    if (open) setPortalMounted(true);
  }, [open]);
  const dialogRef = React.useRef<HTMLDivElement | null>(null);
  const cardRef = React.useRef<HTMLDivElement | null>(null);
  const lastZRef = React.useRef<number>(50);

  const closeTour = React.useCallback(() => {
    onOpenChange(false);
  }, [onOpenChange]);

  const stack = useDialogA11y(open, dialogRef, closeTour, {
    lockScroll,
    inertBackground,
    restoreFocus: true,
    closeOnEscape: true,
  });
  if (open) lastZRef.current = stack.zIndex;

  const setStep = React.useCallback(
    (next: number) => {
      if (!isControlled) setUncontrolledStep(next);
      onStepChange?.(next);
    },
    [isControlled, onStepChange]
  );

  React.useEffect(() => {
    if (!open || !activeStep || typeof window === "undefined") {
      setBox(null);
      return;
    }

    let rafId: number | null = null;
    const measure = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setViewport({ w: vw, h: vh });
      const el = resolveTargetEl(activeStep.target);
      if (!el) {
        setBox(null);
        return;
      }
      const rect = el.getBoundingClientRect();
      const left = Math.max(0, rect.left - spotlightPadding);
      const top = Math.max(0, rect.top - spotlightPadding);
      const right = Math.min(vw, rect.right + spotlightPadding);
      const bottom = Math.min(vh, rect.bottom + spotlightPadding);
      setBox({
        top,
        left,
        width: Math.max(0, right - left),
        height: Math.max(0, bottom - top),
      });
    };
    const scheduleMeasure = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        measure();
      });
    };

    const el = resolveTargetEl(activeStep.target);
    if (el && typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
    measure();
    window.addEventListener("resize", scheduleMeasure);
    window.addEventListener("scroll", scheduleMeasure, true);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("scroll", scheduleMeasure, true);
    };
  }, [open, activeStep, spotlightPadding]);

  React.useEffect(() => {
    if (!open || !cardRef.current || typeof window === "undefined") return;
    const node = cardRef.current;
    const measureCard = () => {
      const next = Math.ceil(node.getBoundingClientRect().height);
      if (next > 0) setCardHeight(next);
    };
    measureCard();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measureCard);
    ro.observe(node);
    return () => ro.disconnect();
  }, [open, activeIdx, activeStep]);

  React.useEffect(() => {
    if (!open || !stack.isTop) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || isImeComposing(e) || isToneEditableTarget(e.target)) return;
      const isRtl = resolveToneLocaleDirection(locale) === "rtl";
      const nextKey = isRtl ? "ArrowLeft" : "ArrowRight";
      const prevKey = isRtl ? "ArrowRight" : "ArrowLeft";
      if (e.key === nextKey) {
        e.preventDefault();
        if (activeIdx < steps.length - 1) setStep(activeIdx + 1);
      } else if (e.key === prevKey) {
        e.preventDefault();
        if (activeIdx > 0) setStep(activeIdx - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, stack.isTop, locale, activeIdx, steps.length, setStep]);

  if (typeof document === "undefined" || !activeStep) return null;

  const isFirst = activeIdx === 0;
  const isLast = activeIdx === steps.length - 1;
  const cardWidth = Math.min(340, viewport.w - 32);
  const gap = 14;
  const estimatedH = Math.max(120, cardHeight);
  const enterTx = resolveToneTransition(
    { duration: TONE_DURATIONS.surface, ease: TONE_EASE_OUT },
    motionMode
  );
  const exitTx = resolveToneTransition(TONE_EXIT_TRANSITION, motionMode);
  const springTx = resolveToneTransition(TONE_SPRING_SNAPPY, motionMode);

  let cardStyle: React.CSSProperties;
  if (!box) {
    cardStyle = {
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      width: cardWidth,
    };
  } else {
    const canPlaceRight = box.left + box.width + gap + cardWidth <= viewport.w - 16;
    const canPlaceLeft = box.left - gap - cardWidth >= 16;
    const canPlaceBottom = box.top + box.height + gap + estimatedH <= viewport.h - 16;
    const placement = activeStep.placement;
    const maxTop = Math.max(16, viewport.h - estimatedH - 16);
    const maxLeft = Math.max(16, viewport.w - cardWidth - 16);

    if (placement === "right" && canPlaceRight) {
      const top = Math.min(Math.max(16, box.top + box.height / 2 - estimatedH / 2), maxTop);
      cardStyle = { top, left: box.left + box.width + gap, width: cardWidth };
    } else if (placement === "left" && canPlaceLeft) {
      const top = Math.min(Math.max(16, box.top + box.height / 2 - estimatedH / 2), maxTop);
      cardStyle = { top, left: box.left - gap - cardWidth, width: cardWidth };
    } else {
      const preferBottom = placement === "bottom" || (placement !== "top" && canPlaceBottom);
      const left = Math.min(Math.max(16, box.left + box.width / 2 - cardWidth / 2), maxLeft);
      const rawTop = preferBottom ? box.top + box.height + gap : box.top - gap - estimatedH;
      const top = Math.min(Math.max(16, rawTop), maxTop);
      cardStyle = { top, left, width: cardWidth };
    }
  }

  const node = (
    <AnimatePresence
      onExitComplete={() => {
        if (!open) setPortalMounted(false);
      }}
    >
      {open && (
        <motion.div
          key="tone-tour-overlay"
          ref={dialogRef}
          tabIndex={-1}
          data-slot="tour"
          role="dialog"
          aria-modal="true"
          aria-label={
            typeof activeStep.title === "string"
              ? activeStep.title
              : isZh
                ? "功能导览"
                : "Feature tour"
          }
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: exitTx }}
          transition={enterTx}
          className="fixed inset-0 outline-none focus-visible:shadow-[var(--tone-shadow-focus)]"
          style={{ fontFamily: "var(--tone-font-sans)", zIndex: lastZRef.current }}
        >
          {/* Click-catching Scrim */}
          <div
            aria-hidden="true"
            onClick={() => onOpenChange(false)}
            style={box ? undefined : { backgroundColor: "var(--tone-scrim)" }}
            className="tone-modal-scrim fixed inset-0 cursor-pointer"
          />

          {/* Synchronized Spotlight Cutout + Hairline Target Ring */}
          {box ? (
            <div
              aria-hidden="true"
              style={{
                top: box.top,
                left: box.left,
                width: box.width,
                height: box.height,
                boxShadow: "0 0 0 9999px var(--tone-scrim), var(--tone-shadow-focus)",
              }}
              className="pointer-events-none fixed rounded-[var(--tone-radius-md)] border border-[var(--tone-accent)] transition-[top,left,width,height] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]"
            />
          ) : null}

          {/* Floating Overlay Coachmark Card */}
          <motion.div
            ref={cardRef}
            data-tone-glass-host=""
            data-tone-glass-surface="true"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              reduced
                ? { opacity: 0, transition: exitTx }
                : { opacity: 0, scale: 0.97, y: 4, transition: exitTx }
            }
            transition={springTx}
            style={
              {
                ...cardStyle,
                "--tone-parent-radius": "var(--tone-radius-xl)",
                "--tone-parent-pad": "12px",
                "--tone-radius-concentric":
                  "min(var(--tone-radius-xl), max(calc(var(--tone-radius-xl) - 12px * var(--tone-g2-scale, 1)), var(--tone-radius-sm)))",
              } as React.CSSProperties
            }
            className="tone-glass-floating fixed flex flex-col gap-3 rounded-[var(--tone-radius-xl)] border p-4 pb-[max(1rem,var(--tone-safe-bottom))] text-[var(--tone-ink)]"
          >
            <ToneGlassSurfaceProvider tier="floating">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <div className="tone-tabular text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-muted)]">
                    {activeIdx + 1} / {steps.length}
                  </div>
                  <h3 className="text-[length:var(--tone-text-base)] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                    {activeStep.title}
                  </h3>
                </div>
                {showCloseButton && (
                  <ToneButton
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => onOpenChange(false)}
                    aria-label={isZh ? "关闭导览" : "Close tour"}
                    className="tone-overlay-close tone-press-icon tone-touch-target shrink-0"
                  >
                    <X size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </ToneButton>
                )}
              </div>

              <div className="text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink-secondary)]">
                {activeStep.description}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <div
                  className="flex items-center gap-1"
                  role="group"
                  aria-label={isZh ? "导览步骤" : "Tour steps"}
                >
                  {steps.map((s, idx) => {
                    const isCurrent = idx === activeIdx;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        aria-current={isCurrent ? "step" : undefined}
                        aria-label={isZh ? `跳转到第 ${idx + 1} 步` : `Go to step ${idx + 1}`}
                        onClick={() => setStep(idx)}
                        className="tone-focus tone-pressable tone-press-icon tone-touch-target group inline-flex h-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-pill)] px-0.5"
                      >
                        <span
                          aria-hidden="true"
                          className={toneCn(
                            "h-1.5 rounded-[var(--tone-radius-pill)] transition-[width,background-color] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-spring-snappy)] motion-reduce:transition-none",
                            isCurrent
                              ? "w-4 bg-[var(--tone-ink)]"
                              : "w-1.5 bg-[var(--tone-border-strong)] group-hover:bg-[var(--tone-ink-muted)]"
                          )}
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-1.5">
                  {onSkip && !isLast ? (
                    <ToneButton
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        onSkip();
                        onOpenChange(false);
                      }}
                    >
                      {skipLabel ?? (isZh ? "跳过" : "Skip")}
                    </ToneButton>
                  ) : null}
                  {!isFirst ? (
                    <ToneButton
                      variant="secondary"
                      size="sm"
                      onClick={() => setStep(activeIdx - 1)}
                    >
                      <ArrowLeft
                        size={13}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        className="tone-rtl-flip"
                      />
                      <span>{isZh ? "上一步" : "Back"}</span>
                    </ToneButton>
                  ) : null}
                  <ToneButton
                    variant="primary"
                    size="sm"
                    className={!isLast ? "tone-nudge-host" : undefined}
                    onClick={() => {
                      if (isLast) {
                        onFinish?.();
                        onOpenChange(false);
                      } else {
                        setStep(activeIdx + 1);
                      }
                    }}
                  >
                    <span>{isLast ? (isZh ? "完成" : "Done") : isZh ? "下一步" : "Next"}</span>
                    {!isLast ? (
                      <ArrowRight
                        size={13}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        className="tone-rtl-flip tone-nudge"
                      />
                    ) : null}
                  </ToneButton>
                </div>
              </div>
            </ToneGlassSurfaceProvider>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (!open && !portalMounted) return null;
  return <TonePortal viewport>{node}</TonePortal>;
}

ToneTour.displayName = "ToneTour";

export const Tour = ToneTour;
export type TourStep = ToneTourStep;
export type TourProps = ToneTourProps;
