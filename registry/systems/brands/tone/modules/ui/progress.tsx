"use client";

import { motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { useReducedMotion } from "../portal";

export function ToneProgress({
  value,
  max = 100,
  tone = "primary",
  size = "sm",
  label,
  showValue = false,
  className = "",
}: {
  value: number;
  max?: number;
  tone?: "primary" | "accent" | "success" | "warning" | "danger";
  size?: "sm" | "md";
  label?: string;
  showValue?: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const pct = max > 0 ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  const fill = {
    primary: "var(--tone-primary)",
    accent: "var(--tone-accent)",
    success: "var(--tone-success)",
    warning: "var(--tone-warning)",
    danger: "var(--tone-danger)",
  }[tone];

  return (
    <div className={toneCn("w-full min-w-0 space-y-1.5", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-2 text-[length:var(--tone-text-sm)]">
          <span className="truncate font-medium text-[var(--tone-ink-secondary)]">{label}</span>
          {showValue && (
            <span className="tone-tabular font-semibold text-[var(--tone-ink)]">
              {Math.round(pct)}%
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
        className={`w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-muted)] ${
          size === "md" ? "h-2.5" : "h-1.5"
        }`}
      >
        <motion.div
          initial={reduced ? false : { scaleX: 0 }}
          animate={{ scaleX: pct / 100 }}
          transition={reduced ? { duration: 0 } : { duration: 0.55, ease: [0.32, 0.72, 0, 1] as const }}
          style={{
            backgroundColor: fill,
            transformOrigin: "left center",
          }}
          className="h-full w-full rounded-[var(--tone-radius-pill)]"
        />
      </div>
    </div>
  );
}

export const Progress = ToneProgress;
