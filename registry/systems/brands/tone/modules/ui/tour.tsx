"use client";

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { TONE_ICON_STROKE } from "../icons";
import { TonePortal, useDialogA11y, useToneLocale } from "../portal";
import { isImeComposing, isToneEditableTarget, ToneGlassSurfaceProvider } from "../runtime";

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
  /** Padding around highlighted target cutout in pixels. */
  spotlightPadding?: number;
  locale?: string;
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
  spotlightPadding = 8,
  locale: localeProp,
}: ToneTourProps) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh" || locale === "zh-tw";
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
  const dialogRef = React.useRef<HTMLDivElement | null>(null);
  const cardRef = React.useRef<HTMLDivElement | null>(null);

  const closeTour = React.useCallback(() => {
    onOpenChange(false);
  }, [onOpenChange]);

  const stack = useDialogA11y(open, dialogRef, closeTour, {
    lockScroll: false,
    inertBackground: false,
    restoreFocus: true,
    closeOnEscape: true,
  });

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

    const measure = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
      const el = resolveTargetEl(activeStep.target);
      if (!el) {
        setBox(null);
        return;
      }
      const rect = el.getBoundingClientRect();
      setBox({
        top: Math.max(0, rect.top - spotlightPadding),
        left: Math.max(0, rect.left - spotlightPadding),
        width: rect.width + spotlightPadding * 2,
        height: rect.height + spotlightPadding * 2,
      });
    };

    const el = resolveTargetEl(activeStep.target);
    if (el && typeof el.scrollIntoView === "function") {
      el.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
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
      if (e.key === "ArrowRight") {
        e.preventDefault();
        if (activeIdx < steps.length - 1) setStep(activeIdx + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (activeIdx > 0) setStep(activeIdx - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, stack.isTop, activeIdx, steps.length, setStep]);

  if (!open || !activeStep || typeof document === "undefined") return null;

  const isFirst = activeIdx === 0;
  const isLast = activeIdx === steps.length - 1;
  const cardWidth = Math.min(340, viewport.w - 32);

  let cardStyle: React.CSSProperties;
  if (!box) {
    cardStyle = {
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      width: cardWidth,
    };
  } else {
    const gap = 14;
    const estimatedH = Math.max(120, cardHeight);
    const preferBottom =
      activeStep.placement === "bottom" ||
      (activeStep.placement !== "top" &&
        box.top + box.height + gap + estimatedH <= viewport.h - 16);
    const left = Math.min(
      Math.max(16, box.left + box.width / 2 - cardWidth / 2),
      Math.max(16, viewport.w - cardWidth - 16)
    );
    const rawTop = preferBottom ? box.top + box.height + gap : box.top - gap - estimatedH;
    const maxTop = Math.max(16, viewport.h - estimatedH - 16);
    const top = Math.min(Math.max(16, rawTop), maxTop);
    cardStyle = { top, left, width: cardWidth };
  }

  const cutoutPath = box
    ? `M0 0 H${viewport.w} V${viewport.h} H0 Z M${box.left + 12} ${box.top} H${box.left + box.width - 12} Q${box.left + box.width} ${box.top} ${box.left + box.width} ${box.top + 12} V${box.top + box.height - 12} Q${box.left + box.width} ${box.top + box.height} ${box.left + box.width - 12} ${box.top + box.height} H${box.left + 12} Q${box.left} ${box.top + box.height} ${box.left} ${box.top + box.height - 12} V${box.top + 12} Q${box.left} ${box.top} ${box.left + 12} ${box.top} Z`
    : `M0 0 H${viewport.w} V${viewport.h} H0 Z`;

  const node = (
    <div
      ref={dialogRef}
      tabIndex={-1}
      data-slot="tour"
      role="dialog"
      aria-modal="true"
      aria-label={
        typeof activeStep.title === "string" ? activeStep.title : isZh ? "功能导览" : "Feature tour"
      }
      className="fixed inset-0 outline-none focus-visible:shadow-[var(--tone-shadow-focus)]"
      style={{ fontFamily: "var(--tone-font-sans)", zIndex: stack.zIndex }}
    >
      {/* Spotlight Scrim */}
      <svg
        aria-hidden="true"
        width={viewport.w}
        height={viewport.h}
        onClick={() => onOpenChange(false)}
        className="tone-scrim-motion fixed inset-0 h-full w-full cursor-pointer"
      >
        <path d={cutoutPath} fill="var(--tone-scrim)" fillRule="evenodd" />
      </svg>

      {/* Subtle Hairline Target Ring */}
      {box ? (
        <div
          aria-hidden="true"
          style={{
            top: box.top,
            left: box.left,
            width: box.width,
            height: box.height,
          }}
          className="pointer-events-none fixed rounded-[var(--tone-radius-md)] border border-[var(--tone-accent)] shadow-[var(--tone-shadow-focus)] transition-[top,left,width,height] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]"
        />
      ) : null}

      {/* Floating Glass Coachmark Card */}
      <div
        ref={cardRef}
        data-tone-glass-host=""
        data-tone-glass-surface="true"
        style={
          {
            ...cardStyle,
            "--tone-parent-radius": "var(--tone-radius-xl)",
            "--tone-parent-pad": "12px",
            "--tone-radius-concentric":
              "min(var(--tone-radius-xl), max(calc(var(--tone-radius-xl) - 12px), var(--tone-radius-sm)))",
          } as React.CSSProperties
        }
        className="tone-glass-floating tone-dialog-motion fixed flex flex-col gap-3 rounded-[var(--tone-radius-xl)] border p-4 text-[var(--tone-ink)]"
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
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label={isZh ? "关闭导览" : "Close tour"}
              className="tone-focus tone-touch-target tone-pressable tone-press-icon inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <X size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </button>
          </div>

          <div className="text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink-secondary)]">
            {activeStep.description}
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <div className="flex items-center gap-1" aria-hidden="true">
              {steps.map((s, idx) => (
                <span
                  key={s.id}
                  className={toneCn(
                    "h-1.5 transition-[width,background-color] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]",
                    idx === activeIdx
                      ? "w-4 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink)]"
                      : "w-1.5 rounded-full bg-[var(--tone-border-strong)]"
                  )}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              {!isFirst ? (
                <button
                  type="button"
                  onClick={() => setStep(activeIdx - 1)}
                  className="tone-focus tone-touch-target tone-pressable inline-flex h-8 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] px-2.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)]"
                >
                  <ArrowLeft
                    size={13}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className="tone-rtl-flip"
                  />
                  <span>{isZh ? "上一步" : "Back"}</span>
                </button>
              ) : null}
              <button
                type="button"
                onClick={() => {
                  if (isLast) {
                    onFinish?.();
                    onOpenChange(false);
                  } else {
                    setStep(activeIdx + 1);
                  }
                }}
                className="tone-focus tone-touch-target tone-pressable tone-bevel-cta inline-flex h-8 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-on-primary)] shadow-[var(--tone-bevel-primary)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-primary-hover)]"
              >
                <span>{isLast ? (isZh ? "完成" : "Done") : isZh ? "下一步" : "Next"}</span>
                {!isLast ? (
                  <ArrowRight
                    size={13}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className="tone-rtl-flip"
                  />
                ) : null}
              </button>
            </div>
          </div>
        </ToneGlassSurfaceProvider>
      </div>
    </div>
  );

  return <TonePortal>{node}</TonePortal>;
}

ToneTour.displayName = "ToneTour";

export const Tour = ToneTour;
export type TourStep = ToneTourStep;
export type TourProps = ToneTourProps;
