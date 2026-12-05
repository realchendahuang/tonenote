"use client";

import * as React from "react";

export type ToneBadgeTone =
  | "neutral"
  | "default"
  | "secondary"
  | "outline"
  | "seal"
  | "info"
  | "success"
  | "warning"
  | "danger"
  | "destructive"
  | "ai";

const BADGE_STYLE_MAP: Record<
  ToneBadgeTone,
  { bg: string; ink: string; border: string; dot: string }
> = {
  default: {
    bg: "var(--tone-primary)",
    ink: "var(--tone-ink-on-primary)",
    border: "transparent",
    dot: "var(--tone-ink-on-primary)",
  },
  neutral: {
    bg: "var(--tone-bg-subtle)",
    ink: "var(--tone-ink-secondary)",
    border: "var(--tone-border)",
    dot: "var(--tone-ink-muted)",
  },
  secondary: {
    bg: "var(--tone-secondary)",
    ink: "var(--tone-ink-secondary)",
    border: "transparent",
    dot: "var(--tone-ink-muted)",
  },
  outline: {
    bg: "var(--tone-bg-surface)",
    ink: "var(--tone-ink)",
    border: "var(--tone-border-strong)",
    dot: "var(--tone-ink-muted)",
  },
  seal: {
    bg: "var(--tone-bg-surface)",
    ink: "var(--tone-ink-secondary)",
    border: "var(--tone-border)",
    dot: "var(--tone-accent)",
  },
  info: {
    bg: "var(--tone-bg-surface)",
    ink: "var(--tone-ink-secondary)",
    border: "var(--tone-border)",
    dot: "var(--tone-info)",
  },
  success: {
    bg: "var(--tone-bg-surface)",
    ink: "var(--tone-ink-secondary)",
    border: "var(--tone-border)",
    dot: "var(--tone-success)",
  },
  warning: {
    bg: "var(--tone-bg-surface)",
    ink: "var(--tone-ink-secondary)",
    border: "var(--tone-border)",
    dot: "var(--tone-warning)",
  },
  danger: {
    bg: "var(--tone-bg-surface)",
    ink: "var(--tone-ink-secondary)",
    border: "var(--tone-border)",
    dot: "var(--tone-danger)",
  },
  destructive: {
    bg: "var(--tone-bg-surface)",
    ink: "var(--tone-ink-secondary)",
    border: "var(--tone-border)",
    dot: "var(--tone-danger)",
  },
  ai: {
    bg: "var(--tone-bg-surface)",
    ink: "var(--tone-ink-secondary)",
    border: "var(--tone-border)",
    dot: "var(--tone-ai)",
  },
};

export function ToneBadge({
  tone = "neutral",
  variant = "pill",
  dot = false,
  className = "",
  children,
}: {
  tone?: ToneBadgeTone;
  variant?: "pill" | "plain";
  dot?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  const pal = BADGE_STYLE_MAP[tone];
  const isDangerText = !dot && (tone === "danger" || tone === "destructive");

  if (variant === "plain") {
    return (
      <span
        style={{
          color: isDangerText ? "var(--tone-danger-ink)" : "var(--tone-ink)",
          fontFamily: "var(--tone-font-sans)",
        }}
        className={`tone-tabular inline-flex items-center gap-2 text-[length:var(--tone-text-caption)] leading-4 font-medium whitespace-nowrap ${className}`}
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

  return (
    <span
      style={{
        backgroundColor: pal.bg,
        color: isDangerText ? "var(--tone-danger-ink)" : pal.ink,
        borderColor: pal.border,
        fontFamily: "var(--tone-font-sans)",
      }}
      className={`tone-tabular inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] border px-2 py-0.5 text-[length:var(--tone-text-xs)] leading-4 font-medium whitespace-nowrap ${className}`}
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

export const Badge = ToneBadge;
export type BadgeTone = ToneBadgeTone;
