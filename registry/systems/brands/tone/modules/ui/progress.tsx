"use client";

import { motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_EASE_DRAWER } from "../motion-tokens";
import { useReducedMotion, useToneLocale } from "../portal";
import { ToneRollingNumber } from "./rolling-number";

export interface ToneProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  max?: number;
  indeterminate?: boolean;
  tone?: "primary" | "accent" | "success" | "warning" | "danger";
  size?: "sm" | "md";
  label?: string;
  showValue?: boolean;
  ariaLabel?: string;
  locale?: ToneLocale;
  className?: string;
}

export const ToneProgress = React.forwardRef<HTMLDivElement, ToneProgressProps>(
  function ToneProgress(
    {
      value = 0,
      max = 100,
      indeterminate = false,
      tone = "primary",
      size = "sm",
      label,
      showValue = false,
      ariaLabel,
      "aria-label": ariaLabelAttr,
      locale: localeProp,
      className = "",
      ...rest
    },
    ref
  ) {
    const locale = useToneLocale(localeProp);
    const isZh = locale === "zh";
    const reduced = useReducedMotion();
    const pct = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
    const fill = {
      primary: "var(--tone-primary)",
      accent: "var(--tone-accent)",
      success: "var(--tone-success)",
      warning: "var(--tone-warning)",
      danger: "var(--tone-danger)",
    }[tone];
    const resolvedAriaLabel = label ?? ariaLabelAttr ?? ariaLabel ?? (isZh ? "进度" : "Progress");

    return (
      <div ref={ref} className={toneCn("w-full min-w-0 space-y-1.5", className)} {...rest}>
        {(label || (showValue && !indeterminate)) && (
          <div className="flex items-center justify-between gap-2 text-[length:var(--tone-text-sm)]">
            <span className="truncate font-medium text-[var(--tone-ink-secondary)]">{label}</span>
            {showValue && !indeterminate && (
              <ToneRollingNumber
                value={Math.round(pct)}
                suffix="%"
                decimals={0}
                className="font-semibold text-[var(--tone-ink)]"
              />
            )}
          </div>
        )}
        <div
          role="progressbar"
          aria-label={resolvedAriaLabel}
          aria-valuenow={indeterminate ? undefined : Math.round(pct)}
          aria-valuemin={0}
          aria-valuemax={100}
          data-indeterminate={indeterminate ? "true" : undefined}
          className={`relative w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-muted)] ${
            size === "md" ? "h-2.5" : "h-1.5"
          }`}
        >
          {indeterminate ? (
            reduced ? (
              <div
                style={{ backgroundColor: fill, opacity: 0.65 }}
                className="mx-auto h-full w-2/5 rounded-[var(--tone-radius-pill)]"
              />
            ) : (
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "320%" }}
                transition={{
                  duration: 1.45,
                  repeat: Infinity,
                  ease: [0.4, 0, 0.2, 1] as const,
                }}
                style={{ backgroundColor: fill }}
                className="h-full w-[34%] rounded-[var(--tone-radius-pill)]"
              />
            )
          ) : (
            <motion.div
              initial={reduced ? false : { scaleX: 0 }}
              animate={{ scaleX: pct / 100 }}
              transition={reduced ? { duration: 0 } : { duration: 0.55, ease: TONE_EASE_DRAWER }}
              style={{
                backgroundColor: fill,
                transformOrigin: "left center",
              }}
              className="h-full w-full rounded-[var(--tone-radius-pill)] transition-colors duration-300"
            />
          )}
        </div>
      </div>
    );
  }
);

ToneProgress.displayName = "ToneProgress";

export const Progress = ToneProgress;
export type ProgressProps = ToneProgressProps;
