"use client";

import * as React from "react";
import { toneCn } from "../cn";
import { ToneCard } from "./card";
import { ToneRollingNumber } from "./rolling-number";

/* ==========================================================================
 * 4. Data Display Components (11 Exports)
 * ========================================================================== */


export function ToneKpiCard({
  label,
  value,
  prefix,
  suffix,
  decimals,
  delta,
  deltaTone = "success",
  icon,
  animateNumber = true,
  className = "",
}: {
  label: string;
  value: number | string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  delta?: string;
  deltaTone?: "success" | "danger" | "neutral";
  icon?: React.ReactNode;
  animateNumber?: boolean;
  className?: string;
}) {
  const deltaColor =
    deltaTone === "success"
      ? "text-[var(--tone-success-ink)]"
      : deltaTone === "danger"
        ? "text-[var(--tone-danger-ink)]"
        : "text-[var(--tone-ink-muted)]";

  return (
    <ToneCard className={toneCn("p-[var(--tone-card-p)]", className)}>
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
          {label}
        </span>
        {icon && <span className="shrink-0 text-[var(--tone-ink-faint)]">{icon}</span>}
      </div>
      <div
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className="tone-tabular mt-2 flex items-baseline justify-between gap-2"
      >
        <span className="text-[length:var(--tone-text-2xl)] font-bold tracking-[-0.025em] text-[var(--tone-ink)]">
          {animateNumber ? (
            <ToneRollingNumber value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
          ) : (
            `${prefix ?? ""}${value}${suffix ?? ""}`
          )}
        </span>
        {delta && (
          <span className={`tone-tabular text-[length:var(--tone-text-sm)] font-medium ${deltaColor}`}>
            {delta}
          </span>
        )}
      </div>
    </ToneCard>
  );
}

export const KpiCard = ToneKpiCard;
