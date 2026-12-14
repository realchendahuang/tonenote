"use client";

import { toneCn } from "../cn";

const TONE_MARK_SQUIRCLE_PATH =
  "M 18.48 0 C 22.512 0 24.529 0 26.069 0.785 A 7.2 7.2 0 0 1 29.215 3.931 C 30 5.471 30 7.488 30 11.52 L 30 18.48 C 30 22.512 30 24.529 29.215 26.069 A 7.2 7.2 0 0 1 26.069 29.215 C 24.529 30 22.512 30 18.48 30 L 11.52 30 C 7.488 30 5.471 30 3.931 29.215 A 7.2 7.2 0 0 1 0.785 26.069 C 0 24.529 0 22.512 0 18.48 L 0 11.52 C 0 7.488 0 5.471 0.785 3.931 A 7.2 7.2 0 0 1 3.931 0.785 C 5.471 0 7.488 0 11.52 0 Z";

export type ToneMarkVariant = "surface" | "mono";

/**
 * Official Tone UI Brand House emblem framed in an Apple G² continuous squircle:
 * two architectural pillars + a single 1% functional accent dot.
 * Ships strictly `surface` (Light/Dark paper frame) and `mono` (inverted monochrome) so
 * the brand dot preserves AAA polarity contrast under Pure Ink Monochrome.
 */
export function ToneMark({
  className = "h-7 w-7",
  variant = "surface",
}: {
  className?: string;
  variant?: ToneMarkVariant;
}) {
  const isSurface = variant === "surface";
  const bgFill = isSurface ? "var(--tone-bg-surface)" : "var(--tone-primary)";
  const strokeColor = isSurface ? "var(--tone-border)" : "none";
  const inkFill = isSurface ? "var(--tone-ink)" : "var(--tone-ink-on-primary)";
  const dotFill = isSurface ? "var(--tone-accent)" : "var(--tone-ink-on-primary)";

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={toneCn("shrink-0", className)}
      aria-hidden="true"
    >
      <path
        d={TONE_MARK_SQUIRCLE_PATH}
        transform="translate(1 1)"
        fill={bgFill}
        stroke={strokeColor}
        strokeWidth={isSurface ? 1.5 : 0}
      />
      <rect x="7" y="7.5" width="7" height="17" rx="2.4" fill={inkFill} />
      <rect x="16.5" y="14" width="8.5" height="10.5" rx="2.4" fill={inkFill} opacity="0.24" />
      <circle cx="20.75" cy="10" r="2.8" fill={dotFill} />
    </svg>
  );
}

export type ToneSealDotTone =
  | "neutral"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "destructive"
  | "ai";

const SEAL_DOT_CLASS_MAP: Record<ToneSealDotTone, string> = {
  neutral: "bg-[var(--tone-ink-muted)]",
  accent: "bg-[var(--tone-accent)]",
  info: "bg-[var(--tone-info)]",
  success: "bg-[var(--tone-success)]",
  warning: "bg-[var(--tone-warning)]",
  destructive: "bg-[var(--tone-danger)]",
  ai: "bg-[var(--tone-ai)]",
};

/**
 * 6px functional status / accent indicator dot aligned 1:1 with `ToneBadge` 7 semantic tones.
 */
export function ToneSealDot({
  tone = "accent",
  className = "",
}: {
  tone?: ToneSealDotTone;
  className?: string;
}) {
  const dotClass = SEAL_DOT_CLASS_MAP[tone] ?? SEAL_DOT_CLASS_MAP.neutral;

  return (
    <span
      aria-hidden="true"
      data-tone={tone}
      className={toneCn("inline-block h-1.5 w-1.5 shrink-0 rounded-full", dotClass, className)}
    />
  );
}
