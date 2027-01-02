import type * as React from "react";

/**
 * Pure-static, language-neutral shared visual specimen primitives for
 * `/patterns` (10 full-page patterns) and `/components` (194 component cards).
 *
 * Design Constitution (Tone UI v1.3 · TN-BRAND-111):
 * - Zero React state/effects/handlers, zero interactive buttons/inputs, zero useLocaleCopy.
 * - 100% `--tone-*` semantic tokens (Light + Dark reactive).
 * - Enforces Tone UI's hard 12px typography floor (`T12`–`T28`, never sub-12px).
 * - Pure Ink Monochrome polarity safe: never pairs `--tone-accent` directly onto
 *   `--tone-primary`, and never pairs `--tone-ink-on-primary` onto colored fills.
 */

export const STAGE_WRAP = "flex h-full w-full min-w-0 items-center justify-center overflow-hidden";

export const CATALOG_FRAME =
  "w-full min-w-0 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-start shadow-[var(--tone-shadow-xs)]";

export const HAIRLINE_GRID_STYLE: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, var(--tone-border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--tone-border-subtle) 1px, transparent 1px)",
  backgroundSize: "16px 16px",
};

/** Scale-aware typography tokens strictly respecting Tone UI's 12px floor (TONE-009). */
export const T12 = "text-[length:calc(12px*var(--tone-font-scale,1))]";
export const T13 = "text-[length:calc(13px*var(--tone-font-scale,1))]";
export const T14 = "text-[length:calc(14px*var(--tone-font-scale,1))]";
export const T16 = "text-[length:calc(16px*var(--tone-font-scale,1))]";
export const T20 = "text-[length:calc(20px*var(--tone-font-scale,1))]";
export const T28 = "text-[length:calc(28px*var(--tone-font-scale,1))]";

const BAR_TONE_CLASS = {
  ink: "bg-[var(--tone-ink)]",
  secondary: "bg-[var(--tone-ink-muted)]",
  muted: "bg-[var(--tone-border-strong)]",
  faint: "bg-[var(--tone-border)]",
  primary: "bg-[var(--tone-primary)]",
  "on-primary": "bg-[var(--tone-ink-on-primary)]",
  info: "bg-[var(--tone-info-solid)]",
  success: "bg-[var(--tone-success-solid)]",
  warning: "bg-[var(--tone-warning-solid)]",
  danger: "bg-[var(--tone-danger-solid)]",
  ai: "bg-[var(--tone-ai-solid)]",
} as const;

export type SpecimenBarTone = keyof typeof BAR_TONE_CLASS;

const DOT_TONE_CLASS = {
  info: "bg-[var(--tone-info-solid)]",
  success: "bg-[var(--tone-success-solid)]",
  warning: "bg-[var(--tone-warning-solid)] border border-[var(--tone-warning-border)]",
  danger: "bg-[var(--tone-danger-solid)]",
  primary: "bg-[var(--tone-primary)]",
  "on-primary": "bg-[var(--tone-ink-on-primary)]",
  ai: "bg-[var(--tone-ai-solid)]",
  muted: "bg-[var(--tone-border-strong)]",
  ink: "bg-[var(--tone-ink)]",
} as const;

export type SpecimenDotTone = keyof typeof DOT_TONE_CLASS;

const DOT_SIZE_CLASS = {
  xs: "size-1.5",
  sm: "size-2",
  md: "size-2.5",
} as const;

export type SpecimenDotSize = keyof typeof DOT_SIZE_CLASS;

const PILL_TONE_CLASS = {
  neutral:
    "border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)]",
  subtle:
    "border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]",
  selected:
    "border border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]",
  primary: "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]",
  info: "bg-[var(--tone-info-solid)] text-[var(--tone-ink-on-info)]",
  success: "bg-[var(--tone-success-solid)] text-[var(--tone-ink-on-success)]",
  warning:
    "border border-[var(--tone-warning-border)] bg-[var(--tone-warning-solid)] text-[var(--tone-ink-on-warning)]",
  danger: "bg-[var(--tone-danger-solid)] text-[var(--tone-ink-on-danger)]",
  ai: "bg-[var(--tone-ai-solid)] text-[var(--tone-ink-on-ai)]",
} as const;

export type SpecimenPillTone = keyof typeof PILL_TONE_CLASS;

const AVATAR_SIZE_CLASS = {
  xs: "size-5",
  sm: "size-6",
  md: "size-8",
} as const;

const AVATAR_TONE_CLASS = {
  neutral:
    "border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]",
  subtle:
    "border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] text-[var(--tone-ink-muted)]",
  primary: "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]",
  info: "bg-[var(--tone-info-solid)] text-[var(--tone-ink-on-info)]",
} as const;

export type SpecimenAvatarSize = keyof typeof AVATAR_SIZE_CLASS;
export type SpecimenAvatarTone = keyof typeof AVATAR_TONE_CLASS;

export function CatalogFrame({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}): React.ReactElement {
  return (
    <div style={style} className={className ? `${CATALOG_FRAME} ${className}` : CATALOG_FRAME}>
      {children}
    </div>
  );
}

export function SpecimenBar({
  tone = "muted",
  height = "h-1.5",
  width = "w-full",
  className = "",
}: {
  tone?: SpecimenBarTone;
  height?: string;
  width?: string;
  className?: string;
}): React.ReactElement {
  return (
    <span
      aria-hidden="true"
      className={`block shrink-0 rounded-[var(--tone-radius-pill)] ${BAR_TONE_CLASS[tone]} ${height} ${width} ${className}`.trim()}
    />
  );
}

export function SpecimenDot({
  tone = "muted",
  size = "sm",
  className = "",
}: {
  tone?: SpecimenDotTone;
  size?: SpecimenDotSize;
  className?: string;
}): React.ReactElement {
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 rounded-full ${DOT_SIZE_CLASS[size]} ${DOT_TONE_CLASS[tone]} ${className}`.trim()}
    />
  );
}

export function SpecimenPill({
  children,
  tone = "neutral",
  className = "",
}: {
  children?: React.ReactNode;
  tone?: SpecimenPillTone;
  className?: string;
}): React.ReactElement {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-5 shrink-0 items-center justify-center gap-1 rounded-[var(--tone-radius-pill)] px-2 ${T12} leading-none font-medium ${PILL_TONE_CLASS[tone]} ${className}`.trim()}
    >
      {children ?? (
        <span
          className={`block h-1.5 w-6 rounded-[var(--tone-radius-pill)] ${
            tone === "primary"
              ? "bg-[var(--tone-ink-on-primary)]"
              : tone === "info"
                ? "bg-[var(--tone-ink-on-info)]"
                : tone === "success"
                  ? "bg-[var(--tone-ink-on-success)]"
                  : tone === "warning"
                    ? "bg-[var(--tone-ink-on-warning)]"
                    : tone === "danger"
                      ? "bg-[var(--tone-ink-on-danger)]"
                      : tone === "ai"
                        ? "bg-[var(--tone-ink-on-ai)]"
                        : "bg-[var(--tone-border-strong)]"
          }`}
        />
      )}
    </span>
  );
}

export function SpecimenAvatar({
  initials,
  size = "sm",
  tone = "neutral",
  className = "",
}: {
  initials?: string;
  size?: SpecimenAvatarSize;
  tone?: SpecimenAvatarTone;
  className?: string;
}): React.ReactElement {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full ${AVATAR_SIZE_CLASS[size]} ${AVATAR_TONE_CLASS[tone]} ${T12} leading-none font-medium ${className}`.trim()}
    >
      {initials ? (
        <span>{initials}</span>
      ) : (
        <span className="flex flex-col items-center justify-end gap-0.5 pt-1">
          <span className="size-1.5 rounded-full bg-current opacity-70" />
          <span className="h-1.5 w-3 rounded-t-[var(--tone-radius-pill)] bg-current opacity-55" />
        </span>
      )}
    </span>
  );
}
