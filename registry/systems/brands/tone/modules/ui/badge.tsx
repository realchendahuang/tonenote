"use client";

import * as React from "react";
import { toneCn } from "../cn";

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

export type ToneBadgeVariant = "pill" | "plain" | "soft" | "outline" | "solid";

export interface ToneBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: ToneBadgeTone;
  variant?: ToneBadgeVariant;
  dot?: boolean;
}

const BADGE_STYLE_MAP: Record<
  ToneBadgeTone,
  {
    bg: string;
    ink: string;
    border: string;
    dot: string;
    solidBg: string;
    solidInk: string;
    outlineBorder: string;
  }
> = {
  default: {
    bg: "var(--tone-primary)",
    ink: "var(--tone-ink-on-primary)",
    border: "transparent",
    dot: "var(--tone-ink-on-primary)",
    solidBg: "var(--tone-primary)",
    solidInk: "var(--tone-ink-on-primary)",
    outlineBorder: "var(--tone-border-strong)",
  },
  neutral: {
    bg: "var(--tone-bg-subtle)",
    ink: "var(--tone-ink-secondary)",
    border: "var(--tone-border)",
    dot: "var(--tone-ink-muted)",
    solidBg: "var(--tone-primary)",
    solidInk: "var(--tone-ink-on-primary)",
    outlineBorder: "var(--tone-border-strong)",
  },
  secondary: {
    bg: "var(--tone-secondary)",
    ink: "var(--tone-ink-secondary)",
    border: "transparent",
    dot: "var(--tone-ink-muted)",
    solidBg: "var(--tone-primary)",
    solidInk: "var(--tone-ink-on-primary)",
    outlineBorder: "var(--tone-border-strong)",
  },
  outline: {
    bg: "var(--tone-bg-surface)",
    ink: "var(--tone-ink)",
    border: "var(--tone-border-strong)",
    dot: "var(--tone-ink-muted)",
    solidBg: "var(--tone-primary)",
    solidInk: "var(--tone-ink-on-primary)",
    outlineBorder: "var(--tone-border-strong)",
  },
  accent: {
    bg: "var(--tone-accent-soft)",
    ink: "var(--tone-accent-ink)",
    border: "var(--tone-accent-border)",
    dot: "var(--tone-accent)",
    solidBg: "var(--tone-accent)",
    solidInk: "var(--tone-ink-on-accent)",
    outlineBorder: "var(--tone-accent-border)",
  },
  seal: {
    bg: "var(--tone-accent-soft)",
    ink: "var(--tone-accent-ink)",
    border: "var(--tone-accent-border)",
    dot: "var(--tone-accent)",
    solidBg: "var(--tone-accent)",
    solidInk: "var(--tone-ink-on-accent)",
    outlineBorder: "var(--tone-accent-border)",
  },
  info: {
    bg: "var(--tone-info-soft)",
    ink: "var(--tone-info-ink)",
    border: "var(--tone-info-border)",
    dot: "var(--tone-info)",
    solidBg: "var(--tone-info)",
    solidInk: "var(--tone-ink-on-accent)",
    outlineBorder: "var(--tone-info-border)",
  },
  success: {
    bg: "var(--tone-success-soft)",
    ink: "var(--tone-success-ink)",
    border: "var(--tone-success-border)",
    dot: "var(--tone-success)",
    solidBg: "var(--tone-success)",
    solidInk: "var(--tone-ink-on-accent)",
    outlineBorder: "var(--tone-success-border)",
  },
  warning: {
    bg: "var(--tone-warning-soft)",
    ink: "var(--tone-warning-ink)",
    border: "var(--tone-warning-border)",
    dot: "var(--tone-warning)",
    solidBg: "var(--tone-warning)",
    solidInk: "var(--tone-ink-on-accent)",
    outlineBorder: "var(--tone-warning-border)",
  },
  danger: {
    bg: "var(--tone-danger-soft)",
    ink: "var(--tone-danger-ink)",
    border: "var(--tone-danger-border)",
    dot: "var(--tone-danger)",
    solidBg: "var(--tone-danger-solid)",
    solidInk: "var(--tone-ink-on-danger)",
    outlineBorder: "var(--tone-danger-border)",
  },
  destructive: {
    bg: "var(--tone-danger-soft)",
    ink: "var(--tone-danger-ink)",
    border: "var(--tone-danger-border)",
    dot: "var(--tone-danger)",
    solidBg: "var(--tone-danger-solid)",
    solidInk: "var(--tone-ink-on-danger)",
    outlineBorder: "var(--tone-danger-border)",
  },
  ai: {
    bg: "var(--tone-ai-soft)",
    ink: "var(--tone-ai-ink)",
    border: "var(--tone-ai-border)",
    dot: "var(--tone-ai)",
    solidBg: "var(--tone-ai)",
    solidInk: "var(--tone-ink-on-accent)",
    outlineBorder: "var(--tone-ai-border)",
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
  const pal = BADGE_STYLE_MAP[tone] ?? BADGE_STYLE_MAP.neutral;
  const isDangerText = !dot && (tone === "danger" || tone === "destructive");

  if (variant === "plain") {
    return (
      <span
        ref={ref}
        style={{
          color: isDangerText ? "var(--tone-danger-ink)" : "var(--tone-ink)",
          fontFamily: "var(--tone-font-sans)",
          ...style,
        }}
        className={toneCn(
          "tone-tabular inline-flex items-center gap-2 text-[length:var(--tone-text-caption)] leading-4 font-medium whitespace-nowrap",
          className
        )}
        {...rest}
      >
        {dot && (
          <span
            aria-hidden="true"
            style={{ backgroundColor: pal.dot }}
            className="h-1.5 w-1.5 shrink-0 rounded-full"
          />
        )}
        {children}
      </span>
    );
  }

  const surfaceColors =
    variant === "solid"
      ? {
          backgroundColor: pal.solidBg,
          color: pal.solidInk,
          borderColor: "transparent",
          dotColor: pal.solidInk,
        }
      : variant === "outline"
        ? {
            backgroundColor: "transparent",
            color: tone === "default" ? "var(--tone-ink)" : pal.ink,
            borderColor: pal.outlineBorder,
            dotColor: tone === "default" ? "var(--tone-ink-muted)" : pal.dot,
          }
        : {
            backgroundColor: pal.bg,
            color: pal.ink,
            borderColor: pal.border,
            dotColor: pal.dot,
          };

  return (
    <span
      ref={ref}
      style={{
        backgroundColor: surfaceColors.backgroundColor,
        color: surfaceColors.color,
        borderColor: surfaceColors.borderColor,
        fontFamily: "var(--tone-font-sans)",
        ...style,
      }}
      className={toneCn(
        "tone-tabular inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] border px-2 py-0.5 text-[length:var(--tone-text-xs)] leading-4 font-medium whitespace-nowrap",
        className
      )}
      {...rest}
    >
      {dot && (
        <span
          aria-hidden="true"
          style={{ backgroundColor: surfaceColors.dotColor }}
          className="h-1.5 w-1.5 shrink-0 rounded-full"
        />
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
