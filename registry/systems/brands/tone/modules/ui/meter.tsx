"use client";

import { Meter as BaseMeter } from "@base-ui/react/meter";
import * as React from "react";
import { toneCn } from "../cn";

export type ToneMeterTone = "neutral" | "accent" | "success" | "warning" | "danger" | "auto";

export interface ToneMeterProps {
  value: number;
  min?: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  format?: Intl.NumberFormatOptions;
  formatValue?: (value: number, percent: number) => string;
  tone?: ToneMeterTone;
  size?: "sm" | "md";
  ariaLabel?: string;
  className?: string;
}

/**
 * Accessible scalar measurement gauge backed by `@base-ui/react/meter` with semantic or threshold-aware fills.
 */
export const ToneMeter = React.forwardRef<HTMLDivElement, ToneMeterProps>(function ToneMeter(
  {
    value,
    min = 0,
    max = 100,
    label,
    showValue = true,
    format,
    formatValue,
    tone = "neutral",
    size = "md",
    ariaLabel,
    className = "",
  },
  ref
) {
  const safeSpan = max > min ? max - min : 100;
  const clamped = Math.min(max, Math.max(min, value));
  const pct = Math.round(((clamped - min) / safeSpan) * 100);

  const resolvedTone: Exclude<ToneMeterTone, "auto"> =
    tone === "auto"
      ? pct >= 90
        ? "danger"
        : pct >= 70
          ? "warning"
          : "success"
      : tone;

  const fillVar: Record<Exclude<ToneMeterTone, "auto">, string> = {
    neutral: "var(--tone-primary)",
    accent: "var(--tone-accent)",
    success: "var(--tone-success)",
    warning: "var(--tone-warning)",
    danger: "var(--tone-danger)",
  };

  const trackHeight = size === "sm" ? "h-1.5" : "h-2";

  return (
    <BaseMeter.Root
      ref={ref}
      value={clamped}
      min={min}
      max={max}
      format={format}
      aria-label={!label ? (ariaLabel ?? "Meter") : undefined}
      style={{ fontFamily: "var(--tone-font-sans)" }}
      className={toneCn("w-full min-w-0 space-y-1.5", className)}
    >
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-2 text-[length:var(--tone-text-sm)]">
          {label ? (
            <BaseMeter.Label className="truncate font-medium text-[var(--tone-ink)]">
              {label}
            </BaseMeter.Label>
          ) : (
            <span />
          )}
          {showValue &&
            (formatValue ? (
              <span className="tone-tabular shrink-0 font-medium text-[var(--tone-ink-muted)]">
                {formatValue(clamped, pct)}
              </span>
            ) : (
              <BaseMeter.Value className="tone-tabular shrink-0 font-medium text-[var(--tone-ink-muted)]" />
            ))}
        </div>
      )}
      <BaseMeter.Track
        className={toneCn(
          "relative w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-muted)]",
          trackHeight
        )}
      >
        <BaseMeter.Indicator
          style={{ backgroundColor: fillVar[resolvedTone] }}
          className="h-full rounded-[var(--tone-radius-pill)] transition-[width,background-color] duration-[var(--tone-dur-panel)] ease-[var(--tone-ease-out)]"
        />
      </BaseMeter.Track>
    </BaseMeter.Root>
  );
});

ToneMeter.displayName = "ToneMeter";

export const Meter = ToneMeter;
export type MeterProps = ToneMeterProps;
export type MeterTone = ToneMeterTone;
