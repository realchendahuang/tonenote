"use client";

const TONE_MARK_SQUIRCLE_PATH =
  "M 18.48 0 C 22.512 0 24.529 0 26.069 0.785 A 7.2 7.2 0 0 1 29.215 3.931 C 30 5.471 30 7.488 30 11.52 L 30 18.48 C 30 22.512 30 24.529 29.215 26.069 A 7.2 7.2 0 0 1 26.069 29.215 C 24.529 30 22.512 30 18.48 30 L 11.52 30 C 7.488 30 5.471 30 3.931 29.215 A 7.2 7.2 0 0 1 0.785 26.069 C 0 24.529 0 22.512 0 18.48 L 0 11.52 C 0 7.488 0 5.471 0.785 3.931 A 7.2 7.2 0 0 1 3.931 0.785 C 5.471 0 7.488 0 11.52 0 Z";

/**
 * Official Tone UI Brand House emblem framed in an Apple G² continuous squircle:
 * two architectural pillars + a single 1% functional accent dot.
 */
export function ToneMark({
  className = "h-7 w-7",
  variant = "surface",
}: {
  className?: string;
  variant?: "surface" | "solid" | "mono";
}) {
  const isSurface = variant === "surface";
  const isMono = variant === "mono";
  const bgFill = isSurface ? "var(--tone-bg-surface)" : "var(--tone-primary)";
  const strokeColor = isSurface ? "var(--tone-border)" : "none";
  const inkFill = isSurface ? "var(--tone-ink)" : "var(--tone-ink-on-primary)";
  const dotFill = isMono ? "var(--tone-ink-on-primary)" : "var(--tone-accent)";

  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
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

/**
 * 6px functional status / accent indicator dot.
 */
export function ToneSealDot({
  tone = "accent",
  className = "",
}: {
  tone?: "accent" | "success" | "warning" | "danger" | "neutral";
  className?: string;
}) {
  const bgMap = {
    accent: "var(--tone-accent)",
    success: "var(--tone-success)",
    warning: "var(--tone-warning)",
    danger: "var(--tone-danger)",
    neutral: "var(--tone-ink-muted)",
  }[tone];

  return (
    <span
      aria-hidden="true"
      style={{ backgroundColor: bgMap }}
      className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${className}`}
    />
  );
}
