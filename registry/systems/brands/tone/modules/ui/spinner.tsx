"use client";

import { motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { isToneZhLocale, type ToneLocale } from "../format";
import { useToneLocale, useToneMotionMode } from "../runtime";

export type ToneSpinnerSize = "xs" | "sm" | "md" | "lg";

export type ToneSpinnerVariant = "ring" | "dots" | "bars";

export interface ToneSpinnerProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: ToneSpinnerSize;
  /** `ring` rotating arc (default) · `dots` staggered pulse · `bars` staggered equalizer. */
  variant?: ToneSpinnerVariant;
  label?: string;
  locale?: ToneLocale;
}

// Calibrated inside a 24x24 viewBox so rendered optical stroke stays ~1.25–1.5px across all sizes
const SPINNER_METRICS: Record<ToneSpinnerSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 2.5 },
  sm: { px: 14, stroke: 2.2 },
  md: { px: 18, stroke: 2 },
  lg: { px: 24, stroke: 1.5 },
};

/**
 * Lightweight precision SVG loading spinner with optical stroke calibration and deduplicated
 * bilingual status semantics.
 */
export const ToneSpinner = React.forwardRef<HTMLSpanElement, ToneSpinnerProps>(function ToneSpinner(
  { size = "md", variant = "ring", label, locale: localeProp, className = "", style, ...rest },
  ref
) {
  const isZh = isToneZhLocale(useToneLocale(localeProp));
  const { px, stroke } = SPINNER_METRICS[size];
  const animated = useToneMotionMode() === "normal";
  const srText = label ?? (isZh ? "加载中..." : "Loading...");

  return (
    <span
      ref={ref}
      data-slot="spinner"
      data-size={size}
      data-variant={variant}
      role="status"
      aria-live="polite"
      aria-label={!label ? srText : undefined}
      style={{ fontFamily: "var(--tone-font-sans)", ...style }}
      className={toneCn("inline-flex items-center gap-2 text-[var(--tone-ink-muted)]", className)}
      {...rest}
    >
      {variant === "ring" ? (
        <svg
          width={px}
          height={px}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="tone-spinner shrink-0"
        >
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth={stroke} opacity="0.2" />
          <path
            d="M21 12a9 9 0 0 0-9-9"
            stroke="currentColor"
            strokeWidth={stroke}
            strokeLinecap="round"
          />
        </svg>
      ) : (
        <span
          aria-hidden="true"
          style={{ height: px, gap: Math.max(2, Math.round(px / 6)) }}
          className="inline-flex shrink-0 items-center justify-center"
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className={toneCn(
                "block bg-current",
                variant === "dots" ? "rounded-full" : "rounded-[var(--tone-radius-pill)]"
              )}
              style={
                variant === "dots"
                  ? { width: px / 4, height: px / 4 }
                  : { width: Math.max(2, px / 7), height: px * 0.72 }
              }
              initial={false}
              animate={
                animated
                  ? variant === "dots"
                    ? { opacity: [0.25, 1, 0.25], scale: [0.7, 1, 0.7] }
                    : { opacity: [0.35, 1, 0.35], scaleY: [0.45, 1, 0.45] }
                  : { opacity: 0.2 + i * 0.3, scale: 1, scaleY: 1 }
              }
              transition={
                animated
                  ? { duration: 0.9, repeat: Infinity, ease: "easeInOut", delay: i * 0.15 }
                  : { duration: 0 }
              }
            />
          ))}
        </span>
      )}
      {label ? (
        <span className="text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)]">
          {label}
        </span>
      ) : null}
    </span>
  );
});

ToneSpinner.displayName = "ToneSpinner";

export const Spinner = ToneSpinner;
export type SpinnerProps = ToneSpinnerProps;
export type SpinnerSize = ToneSpinnerSize;
export type SpinnerVariant = ToneSpinnerVariant;
