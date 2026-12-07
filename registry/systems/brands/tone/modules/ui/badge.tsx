"use client";

import * as React from "react";
import { toneCn } from "../cn";
import { ToneLiquidLayer } from "../glass-liquid";

export type ToneBadgeTone =
  | "neutral"
  | "default"
  | "secondary"
  | "outline"
  | "accent"
  | "seal"
  | "info"
  | "success"
  | "warning"
  | "danger"
  | "destructive"
  | "ai";

export type ToneBadgeVariant = "pill" | "plain" | "soft" | "outline" | "solid" | "glass";

export interface ToneBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: ToneBadgeTone;
  variant?: ToneBadgeVariant;
  dot?: boolean;
}

const BADGE_CLASS_MAP: Record<
  ToneBadgeTone,
  {
    soft: string;
    solid: string;
    outline: string;
    dot: string;
    solidDot: string;
    outlineDot: string;
  }
> = {
  default: {
    soft: "border-transparent bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]",
    solid: "border-transparent bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]",
    outline: "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)]",
    dot: "bg-[var(--tone-ink-on-primary)]",
    solidDot: "bg-[var(--tone-ink-on-primary)]",
    outlineDot: "bg-[var(--tone-ink-muted)]",
  },
  neutral: {
    soft: "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]",
    solid: "border-transparent bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]",
    outline: "border-[var(--tone-border)] bg-transparent text-[var(--tone-ink-secondary)]",
    dot: "bg-[var(--tone-ink-muted)]",
    solidDot: "bg-[var(--tone-ink-on-primary)]",
    outlineDot: "bg-[var(--tone-ink-muted)]",
  },
  secondary: {
    soft: "border-transparent bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]",
    solid: "border-transparent bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]",
    outline: "border-[var(--tone-border)] bg-transparent text-[var(--tone-ink-secondary)]",
    dot: "bg-[var(--tone-ink-muted)]",
    solidDot: "bg-[var(--tone-ink-on-primary)]",
    outlineDot: "bg-[var(--tone-ink-muted)]",
  },
  outline: {
    soft: "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)]",
    solid: "border-transparent bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]",
    outline: "border-[var(--tone-border)] bg-transparent text-[var(--tone-ink)]",
    dot: "bg-[var(--tone-ink-muted)]",
    solidDot: "bg-[var(--tone-ink-on-primary)]",
    outlineDot: "bg-[var(--tone-ink-muted)]",
  },
  accent: {
    soft: "border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]",
    solid: "border-transparent bg-[var(--tone-accent-solid)] text-[var(--tone-ink-on-accent)]",
    outline: "border-[var(--tone-accent-border)] bg-transparent text-[var(--tone-accent-ink)]",
    dot: "bg-[var(--tone-accent)]",
    solidDot: "bg-[var(--tone-ink-on-accent)]",
    outlineDot: "bg-[var(--tone-accent)]",
  },
  seal: {
    soft: "border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]",
    solid: "border-transparent bg-[var(--tone-accent-solid)] text-[var(--tone-ink-on-accent)]",
    outline: "border-[var(--tone-accent-border)] bg-transparent text-[var(--tone-accent-ink)]",
    dot: "bg-[var(--tone-accent)]",
    solidDot: "bg-[var(--tone-ink-on-accent)]",
    outlineDot: "bg-[var(--tone-accent)]",
  },
  info: {
    soft: "border-[var(--tone-info-border)] bg-[var(--tone-info-soft)] text-[var(--tone-info-ink)]",
    solid: "border-transparent bg-[var(--tone-info-solid)] text-[var(--tone-ink-on-info)]",
    outline: "border-[var(--tone-info-border)] bg-transparent text-[var(--tone-info-ink)]",
    dot: "bg-[var(--tone-info)]",
    solidDot: "bg-[var(--tone-ink-on-info)]",
    outlineDot: "bg-[var(--tone-info)]",
  },
  success: {
    soft: "border-[var(--tone-success-border)] bg-[var(--tone-success-soft)] text-[var(--tone-success-ink)]",
    solid: "border-transparent bg-[var(--tone-success-solid)] text-[var(--tone-ink-on-success)]",
    outline: "border-[var(--tone-success-border)] bg-transparent text-[var(--tone-success-ink)]",
    dot: "bg-[var(--tone-success)]",
    solidDot: "bg-[var(--tone-ink-on-success)]",
    outlineDot: "bg-[var(--tone-success)]",
  },
  warning: {
    soft: "border-[var(--tone-warning-border)] bg-[var(--tone-warning-soft)] text-[var(--tone-warning-ink)]",
    solid: "border-transparent bg-[var(--tone-warning-solid)] text-[var(--tone-ink-on-warning)]",
    outline: "border-[var(--tone-warning-border)] bg-transparent text-[var(--tone-warning-ink)]",
    dot: "bg-[var(--tone-warning)]",
    solidDot: "bg-[var(--tone-ink-on-warning)]",
    outlineDot: "bg-[var(--tone-warning)]",
  },
  danger: {
    soft: "border-[var(--tone-danger-border)] bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)]",
    solid: "border-transparent bg-[var(--tone-danger-solid)] text-[var(--tone-ink-on-danger)]",
    outline: "border-[var(--tone-danger-border)] bg-transparent text-[var(--tone-danger-ink)]",
    dot: "bg-[var(--tone-danger)]",
    solidDot: "bg-[var(--tone-ink-on-danger)]",
    outlineDot: "bg-[var(--tone-danger)]",
  },
  destructive: {
    soft: "border-[var(--tone-danger-border)] bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)]",
    solid: "border-transparent bg-[var(--tone-danger-solid)] text-[var(--tone-ink-on-danger)]",
    outline: "border-[var(--tone-danger-border)] bg-transparent text-[var(--tone-danger-ink)]",
    dot: "bg-[var(--tone-danger)]",
    solidDot: "bg-[var(--tone-ink-on-danger)]",
    outlineDot: "bg-[var(--tone-danger)]",
  },
  ai: {
    soft: "border-[var(--tone-ai-border)] bg-[var(--tone-ai-soft)] text-[var(--tone-ai-ink)]",
    solid: "border-transparent bg-[var(--tone-ai-solid)] text-[var(--tone-ink-on-ai)]",
    outline: "border-[var(--tone-ai-border)] bg-transparent text-[var(--tone-ai-ink)]",
    dot: "bg-[var(--tone-ai)]",
    solidDot: "bg-[var(--tone-ink-on-ai)]",
    outlineDot: "bg-[var(--tone-ai)]",
  },
};

export const ToneBadge = React.forwardRef<HTMLSpanElement, ToneBadgeProps>(function ToneBadge(
  {
    tone = "neutral",
    variant = "pill",
    dot = false,
    className = "",
    style,
    children,
    ...rest
  },
  ref
) {
  const pal = BADGE_CLASS_MAP[tone] ?? BADGE_CLASS_MAP.neutral;
  const isDangerText = !dot && (tone === "danger" || tone === "destructive");

  if (variant === "plain") {
    return (
      <span
        ref={ref}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn(
          "tone-tabular inline-flex items-center gap-2 text-[length:var(--tone-text-caption)] leading-4 font-medium whitespace-nowrap",
          isDangerText ? "text-[var(--tone-danger-ink)]" : "text-[var(--tone-ink)]",
          className
        )}
        {...rest}
      >
        {dot && (
          <span
            aria-hidden="true"
            className={toneCn("h-1.5 w-1.5 shrink-0 rounded-full", pal.dot)}
          />
        )}
        {children}
      </span>
    );
  }

  if (variant === "glass") {
    return (
      <span
        ref={ref}
        data-tone-glass-host=""
        data-tone-glass-tier="lens"
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn(
          "tone-glass-lens tone-tabular relative inline-flex items-center gap-1.5 overflow-visible rounded-full border px-3 py-1 text-[length:var(--tone-text-xs)] leading-4 font-medium whitespace-nowrap text-[var(--tone-ink)]",
          className
        )}
        {...rest}
      >
        <ToneLiquidLayer preset="clear" swell={false} pull={false} allowNested={true} />
        {dot && (
          <span aria-hidden="true" className={toneCn("h-1.5 w-1.5 shrink-0 rounded-full", pal.dot)} />
        )}
        {children}
      </span>
    );
  }

  const surfaceClass =
    variant === "solid" ? pal.solid : variant === "outline" ? pal.outline : pal.soft;
  const dotClass =
    variant === "solid" ? pal.solidDot : variant === "outline" ? pal.outlineDot : pal.dot;
  const radiusClass =
    variant === "pill" ? "rounded-full px-2.5" : "rounded-[var(--tone-radius-sm)] px-2";

  return (
    <span
      ref={ref}
      style={{ fontFamily: "var(--tone-font-sans)", ...style }}
      className={toneCn(
        "tone-tabular inline-flex items-center gap-1.5 border py-0.5 text-[length:var(--tone-text-xs)] leading-4 font-medium whitespace-nowrap",
        radiusClass,
        surfaceClass,
        className
      )}
      {...rest}
    >
      {dot && (
        <span aria-hidden="true" className={toneCn("h-1.5 w-1.5 shrink-0 rounded-full", dotClass)} />
      )}
      {children}
    </span>
  );
});

ToneBadge.displayName = "ToneBadge";

export const Badge = ToneBadge;
export type BadgeTone = ToneBadgeTone;
export type BadgeVariant = ToneBadgeVariant;
export type BadgeProps = ToneBadgeProps;
