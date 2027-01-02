"use client";

import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { isToneZhLocale, type ToneLocale, triggerToneSound } from "../format";
import { resolveToneTransition, TONE_EXIT_TRANSITION, TONE_SPRING_TACTILE } from "../motion-tokens";
import { isImeComposing, triggerToneHaptic, useToneLocale, useToneMotionMode } from "../runtime";
import { useToneFieldContext, useToneFormError } from "./field";

export interface ToneArcSliderProps {
  /** Controlled numeric value. */
  value?: number;
  /** Uncontrolled initial value (default `min`). */
  defaultValue?: number;
  /** Fired continuously as the pointer drags or keyboard steps along the arc. */
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Arc orientation: `"bottom"` smile curve (default) or `"top"` horizon arch. */
  arc?: "bottom" | "top";
  /** Active arc stroke tone: monochrome `"primary"`, functional `"accent"`, or physical lighting `"warm"`. */
  tone?: "primary" | "accent" | "warm";
  /** Number of outer radial precision tick marks (default `21`; pass `0` to hide). */
  ticks?: number;
  /** Icon rendered beside the low (`min`) arc endpoint (left). */
  startIcon?: React.ReactNode;
  /** Icon rendered beside the high (`max`) arc endpoint (right). */
  endIcon?: React.ReactNode;
  /** Rendered width in px (viewBox scales proportionally, default `240`). */
  width?: number;
  /** Track stroke thickness in SVG units (default `5.5`). */
  strokeWidth?: number;
  /** Formatter used for `aria-valuetext` and optional live drag tooltip. */
  formatValue?: (value: number) => string;
  /** Show a subtle floating value bubble while dragging (default `false`). */
  showDragTooltip?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  error?: string | boolean | null;
  haptic?: boolean;
  sound?: boolean;
  id?: string;
  name?: string;
  locale?: ToneLocale;
  "aria-label"?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  className?: string;
}

const VB_W = 240;
const VB_H = 68;
const CX = 120;
const ARC_RADIUS = 148;
const HALF_SWEEP_DEG = 38;
const FULL_SWEEP_DEG = HALF_SWEEP_DEG * 2;

function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function snapToStep(raw: number, min: number, max: number, step: number): number {
  const safeStep = step > 0 ? step : 1;
  const clamped = Math.min(max, Math.max(min, raw));
  const steps = Math.round((clamped - min) / safeStep);
  const snapped = min + steps * safeStep;
  const decimals = (safeStep.toString().split(".")[1] ?? "").length;
  return Number(Math.min(max, Math.max(min, snapped)).toFixed(decimals));
}

function pointOnArc(
  t: number,
  arc: "bottom" | "top",
  radius = ARC_RADIUS
): { x: number; y: number; angleDeg: number; tangentDeg: number } {
  const cy = arc === "bottom" ? 46 - ARC_RADIUS : 22 + ARC_RADIUS;
  const angleDeg =
    arc === "bottom"
      ? 90 + HALF_SWEEP_DEG - t * FULL_SWEEP_DEG
      : -90 - HALF_SWEEP_DEG + t * FULL_SWEEP_DEG;
  const rad = degToRad(angleDeg);
  const x = CX + radius * Math.cos(rad);
  const y = cy + radius * Math.sin(rad);
  const tangentDeg = arc === "bottom" ? angleDeg - 90 : angleDeg + 90;
  return { x, y, angleDeg, tangentDeg };
}

function buildArcPath(tStart: number, tEnd: number, arc: "bottom" | "top"): string {
  const p0 = pointOnArc(tStart, arc);
  const p1 = pointOnArc(tEnd, arc);
  const sweepFlag = arc === "bottom" ? 0 : 1;
  return `M ${p0.x.toFixed(2)} ${p0.y.toFixed(2)} A ${ARC_RADIUS} ${ARC_RADIUS} 0 0 ${sweepFlag} ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`;
}

/**
 * Tactile curved arc slider with outer radial precision ticks, pointer drag, and full WAI-ARIA keyboard control.
 */
export const ToneArcSlider = React.forwardRef<HTMLDivElement, ToneArcSliderProps>(
  function ToneArcSlider(
    {
      value: controlledValue,
      defaultValue,
      onValueChange,
      min = 0,
      max = 100,
      step = 1,
      arc = "bottom",
      tone = "primary",
      ticks = 21,
      startIcon,
      endIcon,
      width = 240,
      strokeWidth = 5.5,
      formatValue,
      showDragTooltip = false,
      disabled: disabledProp,
      readOnly = false,
      error,
      haptic = true,
      sound = false,
      id: idProp,
      name,
      locale: localeProp,
      "aria-label": ariaLabelProp,
      "aria-invalid": ariaInvalidProp,
      "aria-labelledby": ariaLabelledbyProp,
      "aria-describedby": ariaDescribedbyProp,
      className = "",
    },
    forwardedRef
  ) {
    const isZh = isToneZhLocale(useToneLocale(localeProp));
    const fieldCtx = useToneFieldContext();
    const resolvedLabelledBy =
      ariaLabelledbyProp ?? (!ariaLabelProp ? fieldCtx?.labelId : undefined);
    const resolvedAriaLabel =
      ariaLabelProp ??
      (resolvedLabelledBy || fieldCtx?.hasLabel ? undefined : isZh ? "弧形滑块" : "Arc slider");
    const resolvedName = name ?? fieldCtx?.name;
    const formError = useToneFormError(resolvedName);
    const autoId = React.useId();
    const gradId = `tone-arc-${autoId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
    const id = idProp ?? fieldCtx?.controlId ?? autoId;
    const effectiveDisabled = Boolean(disabledProp ?? fieldCtx?.disabled);
    const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
    const hasError =
      Boolean(error) ||
      isAriaInvalid ||
      Boolean(fieldCtx?.invalid) ||
      Boolean(!fieldCtx && formError);
    const describedBy =
      [ariaDescribedbyProp, fieldCtx?.descriptionId, fieldCtx?.errorId].filter(Boolean).join(" ") ||
      undefined;

    const motionMode = useToneMotionMode();
    const reduced = motionMode !== "normal";
    const tooltipEnterTx = resolveToneTransition(TONE_SPRING_TACTILE, motionMode);
    const tooltipExitTx = resolveToneTransition(TONE_EXIT_TRANSITION, motionMode);
    const svgRef = React.useRef<SVGSVGElement | null>(null);
    const activePointerRef = React.useRef<number | null>(null);
    const [dragging, setDragging] = React.useState(false);
    const [uncontrolledValue, setUncontrolledValue] = React.useState<number>(() =>
      snapToStep(defaultValue ?? min, min, max, step)
    );
    const isControlled = controlledValue !== undefined;
    const currentValue = isControlled
      ? snapToStep(controlledValue, min, max, step)
      : uncontrolledValue;

    const span = max > min ? max - min : 100;
    const ratio = Math.min(1, Math.max(0, (currentValue - min) / span));
    const valueText = formatValue ? formatValue(currentValue) : String(currentValue);

    const lastTickRef = React.useRef<number>(currentValue);

    const commitValue = React.useCallback(
      (nextRaw: number) => {
        const next = snapToStep(nextRaw, min, max, step);
        if (next !== lastTickRef.current) {
          lastTickRef.current = next;
          if (haptic) triggerToneHaptic("selection");
          if (sound) triggerToneSound("tick");
        }
        if (!isControlled) setUncontrolledValue(next);
        onValueChange?.(next);
      },
      [haptic, isControlled, max, min, onValueChange, sound, step]
    );

    const updateFromClientPoint = React.useCallback(
      (clientX: number, clientY: number) => {
        const svg = svgRef.current;
        if (!svg) return;
        const rect = svg.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;

        const vx = ((clientX - rect.left) / rect.width) * VB_W;
        const vy = ((clientY - rect.top) / rect.height) * VB_H;
        const cy = arc === "bottom" ? 46 - ARC_RADIUS : 22 + ARC_RADIUS;
        const dx = vx - CX;
        const dy = vy - cy;

        let t: number;
        if (arc === "bottom") {
          if (dy <= 0) {
            t = dx < 0 ? 0 : 1;
          } else {
            const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
            t = (90 + HALF_SWEEP_DEG - angleDeg) / FULL_SWEEP_DEG;
          }
        } else {
          if (dy >= 0) {
            t = dx < 0 ? 0 : 1;
          } else {
            const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
            t = (angleDeg - (-90 - HALF_SWEEP_DEG)) / FULL_SWEEP_DEG;
          }
        }

        const clampedT = Math.min(1, Math.max(0, t));
        commitValue(min + clampedT * span);
      },
      [arc, commitValue, min, span]
    );

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      if (effectiveDisabled || readOnly) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();
      activePointerRef.current = e.pointerId;
      try {
        e.currentTarget.setPointerCapture?.(e.pointerId);
      } catch {
        // Ignore synthetic pointer events
      }
      setDragging(true);
      updateFromClientPoint(e.clientX, e.clientY);
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (activePointerRef.current !== e.pointerId || effectiveDisabled) return;
      updateFromClientPoint(e.clientX, e.clientY);
    };

    const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
      if (activePointerRef.current !== e.pointerId) return;
      activePointerRef.current = null;
      try {
        if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
          e.currentTarget.releasePointerCapture?.(e.pointerId);
        }
      } catch {
        // Ignore synthetic pointer events
      }
      setDragging(false);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (isImeComposing(e) || effectiveDisabled || readOnly) return;
      const largeStep = Math.max(step, span / 10);
      let next: number | null = null;
      if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        next = currentValue + step;
      } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        next = currentValue - step;
      } else if (e.key === "PageUp") {
        next = currentValue + largeStep;
      } else if (e.key === "PageDown") {
        next = currentValue - largeStep;
      } else if (e.key === "Home") {
        next = min;
      } else if (e.key === "End") {
        next = max;
      }
      if (next !== null) {
        e.preventDefault();
        commitValue(next);
      }
    };

    const fullTrackPath = React.useMemo(() => buildArcPath(0, 1, arc), [arc]);
    const activeTrackPath = React.useMemo(
      () => (ratio > 0.005 ? buildArcPath(0, ratio, arc) : null),
      [arc, ratio]
    );
    const thumbPt = React.useMemo(() => pointOnArc(ratio, arc), [arc, ratio]);

    const tickMarks = React.useMemo(() => {
      if (ticks <= 1) return [];
      const arr: Array<{
        x1: number;
        y1: number;
        x2: number;
        y2: number;
        major: boolean;
        active: boolean;
      }> = [];
      for (let i = 0; i < ticks; i++) {
        const t = i / (ticks - 1);
        const major = i === 0 || i === ticks - 1 || i % 5 === 0;
        const inner = pointOnArc(t, arc, ARC_RADIUS + 9);
        const outer = pointOnArc(t, arc, ARC_RADIUS + (major ? 15 : 12.5));
        arr.push({
          x1: inner.x,
          y1: inner.y,
          x2: outer.x,
          y2: outer.y,
          major,
          active: t <= ratio + 0.005,
        });
      }
      return arr;
    }, [arc, ratio, ticks]);

    const activeStroke =
      tone === "warm"
        ? `url(#${gradId})`
        : tone === "accent"
          ? "var(--tone-control-accent)"
          : "var(--tone-primary)";

    const iconAlignY = arc === "bottom" ? "items-start pt-1" : "items-end pb-1";

    return (
      <div
        className={toneCn(
          "inline-flex max-w-full items-center justify-center gap-2 select-none",
          effectiveDisabled && "opacity-[var(--tone-opacity-disabled,0.45)]",
          className
        )}
      >
        {startIcon && (
          <span
            aria-hidden="true"
            className={toneCn("flex shrink-0 text-[var(--tone-ink-muted)]", iconAlignY)}
          >
            {startIcon}
          </span>
        )}

        <div
          ref={forwardedRef}
          id={id}
          role="slider"
          tabIndex={effectiveDisabled ? -1 : 0}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={currentValue}
          aria-valuetext={valueText}
          aria-disabled={effectiveDisabled || undefined}
          aria-readonly={readOnly || undefined}
          aria-invalid={hasError ? true : ariaInvalidProp}
          aria-label={resolvedAriaLabel}
          aria-labelledby={resolvedLabelledBy}
          aria-describedby={describedBy}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onDragStart={(e) => e.preventDefault()}
          onKeyDown={handleKeyDown}
          style={{ width: `${width}px`, aspectRatio: `${VB_W} / ${VB_H}` }}
          className={toneCn(
            "tone-focus group relative max-w-full shrink touch-none rounded-[var(--tone-radius-xl)] outline-none",
            effectiveDisabled ? "cursor-not-allowed" : "cursor-pointer"
          )}
        >
          {resolvedName && (
            <input
              type="hidden"
              name={resolvedName}
              value={currentValue}
              disabled={effectiveDisabled}
            />
          )}

          <svg
            ref={svgRef}
            viewBox={`0 0 ${VB_W} ${VB_H}`}
            fill="none"
            aria-hidden="true"
            className="h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--tone-spectrum-warm)" stopOpacity="0.38" />
                <stop offset="65%" stopColor="var(--tone-spectrum-warm)" stopOpacity="0.68" />
                <stop offset="100%" stopColor="var(--tone-spectrum-warm)" stopOpacity="0.96" />
              </linearGradient>
            </defs>

            {tickMarks.map((tk, idx) => (
              <line
                key={idx}
                x1={tk.x1.toFixed(2)}
                y1={tk.y1.toFixed(2)}
                x2={tk.x2.toFixed(2)}
                y2={tk.y2.toFixed(2)}
                stroke={tk.active ? "var(--tone-ink-faint)" : "var(--tone-border-strong)"}
                strokeOpacity={tk.major ? 0.72 : 0.42}
                strokeWidth={tk.major ? 1.15 : 0.9}
                strokeLinecap="round"
                className="transition-[stroke,stroke-opacity] duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)]"
              />
            ))}

            <path
              d={fullTrackPath}
              stroke={hasError ? "var(--tone-danger)" : "var(--tone-switch-track)"}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />

            {activeTrackPath && (
              <path
                d={activeTrackPath}
                stroke={activeStroke}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
              />
            )}
          </svg>

          <AnimatePresence>
            {showDragTooltip && dragging && !effectiveDisabled && (
              <span
                key="tone-arc-slider-tooltip-anchor"
                aria-hidden="true"
                style={{
                  left: `${(thumbPt.x / VB_W) * 100}%`,
                  top: `${(thumbPt.y / VB_H) * 100}%`,
                }}
                className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-[calc(100%+14px)]"
              >
                <motion.span
                  initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.84, y: 4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    reduced
                      ? { opacity: 0, transition: tooltipExitTx }
                      : { opacity: 0, scale: 0.88, y: 3, transition: tooltipExitTx }
                  }
                  transition={tooltipEnterTx}
                  data-tone-glass-surface="true"
                  className="tone-glass-floating tone-tabular block rounded-[var(--tone-radius-sm)] border px-2 py-0.5 text-[length:var(--tone-text-sm)] font-semibold whitespace-nowrap text-[var(--tone-ink)]"
                >
                  {valueText}
                </motion.span>
              </span>
            )}
          </AnimatePresence>

          <span
            aria-hidden="true"
            style={{
              left: `${(thumbPt.x / VB_W) * 100}%`,
              top: `${(thumbPt.y / VB_H) * 100}%`,
              transform: "translate(-50%, -50%)",
            }}
            className="pointer-events-none absolute h-[18px] w-[18px]"
          >
            <span
              data-dragging={dragging ? "true" : undefined}
              className={toneCn(
                "tone-slider-thumb block h-full w-full rounded-full border",
                !dragging &&
                  "border-[var(--tone-control-thumb-border)] shadow-[var(--tone-control-thumb-shadow)]",
                !dragging &&
                  !effectiveDisabled &&
                  !readOnly &&
                  "group-hover:border-[var(--tone-border-hover)] group-hover:shadow-[var(--tone-shadow-sm)]"
              )}
            />
          </span>
        </div>

        {endIcon && (
          <span
            aria-hidden="true"
            className={toneCn("flex shrink-0 text-[var(--tone-ink-muted)]", iconAlignY)}
          >
            {endIcon}
          </span>
        )}
      </div>
    );
  }
);

ToneArcSlider.displayName = "ToneArcSlider";

export const ArcSlider = ToneArcSlider;
export type ArcSliderProps = ToneArcSliderProps;
