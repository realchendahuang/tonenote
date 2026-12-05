"use client";

import * as React from "react";
import { toneCn } from "../cn";
import { ToneCard } from "./card";
import { ToneRollingNumber } from "./rolling-number";
import { ToneSkeleton } from "./skeleton";

export interface ToneKpiCardProps {
  label: string;
  value: number | string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  delta?: string;
  deltaTone?: "success" | "danger" | "neutral";
  /** Optional concise comparison subtitle (e.g. `"vs last 30d"`). */
  comparison?: string;
  /** Optional mini trend values rendered as a precision SVG sparkline. */
  sparkline?: ReadonlyArray<number>;
  icon?: React.ReactNode;
  animateNumber?: boolean;
  loading?: boolean;
  className?: string;
}

export function ToneKpiCard({
  label,
  value,
  prefix,
  suffix,
  decimals,
  delta,
  deltaTone = "success",
  comparison,
  sparkline,
  icon,
  animateNumber = true,
  loading = false,
  className = "",
}: ToneKpiCardProps) {
  const sparkId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");

  const deltaBadgeClass =
    deltaTone === "success"
      ? "border-[var(--tone-success-border)] bg-[var(--tone-success-soft)] text-[var(--tone-success-ink)]"
      : deltaTone === "danger"
        ? "border-[var(--tone-danger-border)] bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)]"
        : "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]";

  const sparkStroke =
    deltaTone === "success"
      ? "var(--tone-success)"
      : deltaTone === "danger"
        ? "var(--tone-danger)"
        : "var(--tone-accent)";

  const sparkGeometry = React.useMemo(() => {
    if (!sparkline || sparkline.length < 2) return null;
    const min = Math.min(...sparkline);
    const max = Math.max(...sparkline);
    const span = max - min || 1;
    const w = 96;
    const h = 28;
    const pad = 2;
    const pts = sparkline.map((v, i) => {
      const x = pad + (i / (sparkline.length - 1)) * (w - pad * 2);
      const y = h - pad - ((v - min) / span) * (h - pad * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    const linePath = `M ${pts.join(" L ")}`;
    const areaPath = `${linePath} L ${(w - pad).toFixed(1)},${h} L ${pad},${h} Z`;
    return { w, h, linePath, areaPath };
  }, [sparkline]);

  if (loading) {
    return (
      <ToneCard className={toneCn("space-y-3 p-[var(--tone-card-p)]", className)}>
        <div className="flex items-center justify-between gap-2">
          <ToneSkeleton className="h-3.5 w-24 rounded-[var(--tone-radius-xs)]" />
          <ToneSkeleton className="h-4 w-4 rounded-[var(--tone-radius-xs)]" />
        </div>
        <div className="flex items-baseline justify-between gap-2">
          <ToneSkeleton className="h-7 w-28 rounded-[var(--tone-radius-sm)]" />
          <ToneSkeleton className="h-5 w-14 rounded-full" />
        </div>
      </ToneCard>
    );
  }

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
        className="tone-tabular mt-2 flex items-end justify-between gap-3"
      >
        <div className="min-w-0">
          <span className="block text-[length:var(--tone-text-2xl)] leading-none font-bold tracking-[-0.025em] text-[var(--tone-ink)]">
            {animateNumber ? (
              <ToneRollingNumber value={value} prefix={prefix} suffix={suffix} decimals={decimals} />
            ) : (
              `${prefix ?? ""}${value}${suffix ?? ""}`
            )}
          </span>
          {(delta || comparison) && (
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              {delta && (
                <span
                  className={toneCn(
                    "tone-tabular inline-flex items-center rounded-full border px-1.5 py-0.5 text-[length:var(--tone-text-xs)] leading-none font-medium",
                    deltaBadgeClass
                  )}
                >
                  {delta}
                </span>
              )}
              {comparison && (
                <span className="text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                  {comparison}
                </span>
              )}
            </div>
          )}
        </div>

        {sparkGeometry && (
          <svg
            width={sparkGeometry.w}
            height={sparkGeometry.h}
            viewBox={`0 0 ${sparkGeometry.w} ${sparkGeometry.h}`}
            fill="none"
            aria-hidden="true"
            className="shrink-0 overflow-visible"
          >
            <defs>
              <linearGradient id={`kpi-sp-${sparkId}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={sparkStroke} stopOpacity="0.24" />
                <stop offset="100%" stopColor={sparkStroke} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={sparkGeometry.areaPath} fill={`url(#kpi-sp-${sparkId})`} />
            <path
              d={sparkGeometry.linePath}
              stroke={sparkStroke}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
    </ToneCard>
  );
}

export const KpiCard = ToneKpiCard;
export type KpiCardProps = ToneKpiCardProps;
