"use client";

import { toneCn } from "../cn";

/* ==========================================================================
 * 5. AI Workbench Components (6 Exports — ZCode-Inspired)
 * ========================================================================== */

export function ToneThinkingShimmer({
  text,
  elapsedSec,
  active = true,
  className = "",
}: {
  text: string;
  /** Optional elapsed reasoning duration in seconds rendered beside the status label. */
  elapsedSec?: number;
  /** When `false` the label settles into static muted ink (reasoning finished). */
  active?: boolean;
  className?: string;
}) {
  const formattedElapsed =
    elapsedSec !== undefined && Number.isFinite(elapsedSec) && elapsedSec >= 0
      ? `${elapsedSec.toFixed(1)}s`
      : null;

  return (
    <span
      role="status"
      aria-live="polite"
      data-slot="thinking-shimmer"
      data-active={active}
      className={toneCn("inline-flex min-w-0 items-center gap-1.5", className)}
    >
      <span
        className={toneCn(
          "truncate text-[length:var(--tone-text-caption)] font-medium transition-colors duration-[var(--tone-dur-surface)] ease-[var(--tone-ease-out)]",
          active ? "tone-shimmer-text" : "text-[var(--tone-ink-muted)]"
        )}
      >
        {text}
      </span>
      {formattedElapsed && (
        <span className="tone-tabular shrink-0 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
          {formattedElapsed}
        </span>
      )}
    </span>
  );
}
