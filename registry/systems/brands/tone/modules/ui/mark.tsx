"use client";

import * as React from "react";
import { toneCn } from "../cn";

const TONE_MARK_SQUIRCLE_PATH =
  "M 18.48 0 C 22.512 0 24.529 0 26.069 0.785 A 7.2 7.2 0 0 1 29.215 3.931 C 30 5.471 30 7.488 30 11.52 L 30 18.48 C 30 22.512 30 24.529 29.215 26.069 A 7.2 7.2 0 0 1 26.069 29.215 C 24.529 30 22.512 30 18.48 30 L 11.52 30 C 7.488 30 5.471 30 3.931 29.215 A 7.2 7.2 0 0 1 0.785 26.069 C 0 24.529 0 22.512 0 18.48 L 0 11.52 C 0 7.488 0 5.471 0.785 3.931 A 7.2 7.2 0 0 1 3.931 0.785 C 5.471 0 7.488 0 11.52 0 Z";

export type ToneMarkVariant = "surface" | "mono";
export type ToneMarkTone =
  | "default"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "destructive"
  | "ai";

const MARK_TONE_TOKENS: Record<
  ToneMarkTone,
  { surfaceCap: string; monoBg: string; monoInk: string }
> = {
  default: {
    surfaceCap: "var(--tone-accent)",
    monoBg: "var(--tone-primary)",
    monoInk: "var(--tone-ink-on-primary)",
  },
  accent: {
    surfaceCap: "var(--tone-accent)",
    monoBg: "var(--tone-accent-solid)",
    monoInk: "var(--tone-ink-on-accent)",
  },
  info: {
    surfaceCap: "var(--tone-info)",
    monoBg: "var(--tone-info-solid)",
    monoInk: "var(--tone-ink-on-info)",
  },
  success: {
    surfaceCap: "var(--tone-success)",
    monoBg: "var(--tone-success-solid)",
    monoInk: "var(--tone-ink-on-success)",
  },
  warning: {
    surfaceCap: "var(--tone-warning)",
    monoBg: "var(--tone-warning-solid)",
    monoInk: "var(--tone-ink-on-warning)",
  },
  destructive: {
    surfaceCap: "var(--tone-danger)",
    monoBg: "var(--tone-danger-solid)",
    monoInk: "var(--tone-ink-on-danger)",
  },
  ai: {
    surfaceCap: "var(--tone-ai)",
    monoBg: "var(--tone-ai-solid)",
    monoInk: "var(--tone-ink-on-ai)",
  },
};

export interface ToneMarkProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  variant?: ToneMarkVariant;
  /** Semantic accent tone for the detached cap (`surface`) or squircle fill (`mono`). */
  tone?: ToneMarkTone;
  /** Optional accessible label when the mark stands alone without adjacent brand text. */
  title?: string;
}

/**
 * Official Tone UI Brand House emblem (Monolith T / 分体丁字):
 * architectural Swiss T with a centered stem and a detached right accent cap.
 * Ships `surface` (borderless mark on Light/Dark paper) and `mono` (inverted
 * Apple G² squircle container) so contrast holds under Pure Ink Monochrome.
 */
export const ToneMark = React.forwardRef<SVGSVGElement, ToneMarkProps>(function ToneMark(
  { className = "h-7 w-7", variant = "surface", tone = "default", title, ...rest },
  ref
) {
  const isSurface = variant === "surface";
  const toneTokens = MARK_TONE_TOKENS[tone] ?? MARK_TONE_TOKENS.default;
  const inkFill = isSurface ? "var(--tone-ink)" : toneTokens.monoInk;
  const accentFill = isSurface ? toneTokens.surfaceCap : toneTokens.monoInk;

  return (
    <svg
      ref={ref}
      data-slot="brand-mark"
      data-variant={variant}
      data-tone={tone}
      viewBox="0 0 32 32"
      fill="none"
      className={toneCn("shrink-0", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      {...rest}
    >
      {title && <title>{title}</title>}
      {isSurface ? (
        <>
          <path
            d="M4 7.5C4 6.67157 4.67157 6 5.5 6H17.5C18.3284 6 19 6.67157 19 7.5V24.5C19 25.3284 18.3284 26 17.5 26H14.5C13.6716 26 13 25.3284 13 24.5V12H5.5C4.67157 12 4 11.3284 4 10.5V7.5Z"
            fill={inkFill}
          />
          <rect x="21.5" y="6" width="6.5" height="6" rx="1.5" fill={accentFill} />
        </>
      ) : (
        <>
          <path d={TONE_MARK_SQUIRCLE_PATH} transform="translate(1 1)" fill={toneTokens.monoBg} />
          <g transform="translate(3.84 3.84) scale(0.76)">
            <path
              d="M4 7.5C4 6.67157 4.67157 6 5.5 6H17.5C18.3284 6 19 6.67157 19 7.5V24.5C19 25.3284 18.3284 26 17.5 26H14.5C13.6716 26 13 25.3284 13 24.5V12H5.5C4.67157 12 4 11.3284 4 10.5V7.5Z"
              fill={inkFill}
            />
            <rect x="21.5" y="6" width="6.5" height="6" rx="1.5" fill={accentFill} />
          </g>
        </>
      )}
    </svg>
  );
});

ToneMark.displayName = "ToneMark";

export type ToneSealDotTone =
  | "neutral"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "destructive"
  | "danger"
  | "ai";

export type ToneSealDotSize = "sm" | "md" | "lg";

export interface ToneSealDotProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: ToneSealDotTone;
  size?: ToneSealDotSize;
  /** Subtle live-status pulse ring (honors `motion-reduce`). */
  pulse?: boolean;
  /** Surface cutout ring for overlaying cleanly on avatars or thumbnails. */
  ring?: boolean;
  /** Accessible status label when rendered standalone without adjacent text. */
  label?: string;
}

const SEAL_DOT_CLASS_MAP: Record<Exclude<ToneSealDotTone, "danger">, string> = {
  neutral: "bg-[var(--tone-ink-muted)]",
  accent: "bg-[var(--tone-accent)]",
  info: "bg-[var(--tone-info)]",
  success: "bg-[var(--tone-success)]",
  warning: "bg-[var(--tone-warning)]",
  destructive: "bg-[var(--tone-danger)]",
  ai: "bg-[var(--tone-ai)]",
};

const SEAL_DOT_SIZE_CLASS: Record<ToneSealDotSize, string> = {
  sm: "h-1.5 w-1.5",
  md: "h-2 w-2",
  lg: "h-2.5 w-2.5",
};

/**
 * Functional status / accent indicator dot aligned with `ToneBadge` semantic tones,
 * with `size`, `pulse`, avatar `ring` cutout, and standalone accessible `label`.
 */
export const ToneSealDot = React.forwardRef<HTMLSpanElement, ToneSealDotProps>(function ToneSealDot(
  { tone = "accent", size = "sm", pulse = false, ring = false, label, className = "", ...rest },
  ref
) {
  const resolvedTone = tone === "danger" ? "destructive" : tone;
  const dotClass = SEAL_DOT_CLASS_MAP[resolvedTone] ?? SEAL_DOT_CLASS_MAP.neutral;
  const sizeClass = SEAL_DOT_SIZE_CLASS[size];

  return (
    <span
      ref={ref}
      data-slot="seal-dot"
      data-tone={resolvedTone}
      data-size={size}
      role={label ? "status" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={toneCn("relative inline-flex shrink-0 items-center justify-center", className)}
      {...rest}
    >
      {pulse && (
        <span
          aria-hidden="true"
          className={toneCn(
            "absolute inset-0 animate-ping rounded-full opacity-55 motion-reduce:hidden [[data-tone-motion=instant]_&]:hidden",
            dotClass
          )}
        />
      )}
      <span
        className={toneCn(
          "relative inline-block rounded-full",
          sizeClass,
          dotClass,
          ring && "ring-2 ring-[var(--tone-bg-surface)]"
        )}
      />
    </span>
  );
});

ToneSealDot.displayName = "ToneSealDot";
