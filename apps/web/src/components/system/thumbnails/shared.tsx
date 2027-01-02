import type * as React from "react";

/**
 * Pure-static shared visual specimen primitives for `/guidelines` catalog thumbnails.
 * - Zero interactive state, zero event handlers, zero i18n/copy hooks.
 * - Consumes `--tone-*` semantic tokens exclusively (Light + Dark reactive).
 * - Designed for the `h-[172px]` inert `CatalogPreviewCard` stage.
 */

export const STAGE_WRAP =
  "flex h-full w-full min-w-0 items-center justify-center overflow-hidden p-3";

export const SPECIMEN_FRAME =
  "w-full min-w-0 max-w-[244px] overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-start shadow-[var(--tone-shadow-xs)]";

export const SPECIMEN_BAR =
  "block shrink-0 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]";
export const SPECIMEN_BAR_MUTED =
  "block shrink-0 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border)]";
export const SPECIMEN_BAR_INK =
  "block shrink-0 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink)]";

export const T12 = "text-[length:calc(12px*var(--tone-font-scale,1))]";
export const T13 = "text-[length:calc(13px*var(--tone-font-scale,1))]";
export const T14 = "text-[length:calc(14px*var(--tone-font-scale,1))]";
export const T20 = "text-[length:calc(20px*var(--tone-font-scale,1))]";
export const T28 = "text-[length:calc(28px*var(--tone-font-scale,1))]";

export const HAIRLINE_GRID_STYLE: React.CSSProperties = {
  backgroundImage:
    "linear-gradient(to right, var(--tone-optical-grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--tone-optical-grid-line) 1px, transparent 1px)",
  backgroundSize: "16px 16px",
};

const BAR_TONE_CLASS = {
  default: "bg-[var(--tone-border-strong)]",
  muted: "bg-[var(--tone-border)]",
  ink: "bg-[var(--tone-ink)]",
  secondary: "bg-[var(--tone-ink-muted)]",
  accent: "bg-[var(--tone-accent)]",
  success: "bg-[var(--tone-success-solid)]",
  danger: "bg-[var(--tone-danger-solid)]",
  info: "bg-[var(--tone-info-solid)]",
  ai: "bg-[var(--tone-ai-solid)]",
} as const;

export type SpecimenBarTone = keyof typeof BAR_TONE_CLASS;

export function SpecimenStage({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}): React.ReactElement {
  return <div className={className ? `${STAGE_WRAP} ${className}` : STAGE_WRAP}>{children}</div>;
}

export function SpecimenFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}): React.ReactElement {
  return (
    <div className={className ? `${SPECIMEN_FRAME} ${className}` : SPECIMEN_FRAME}>{children}</div>
  );
}

export function SpecimenBar({
  tone = "default",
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
