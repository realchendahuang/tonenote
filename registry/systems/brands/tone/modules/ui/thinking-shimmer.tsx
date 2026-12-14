"use client";

import { toneCn } from "../cn";

/* ==========================================================================
 * 5. AI Workbench Components (6 Exports — ZCode-Inspired)
 * ========================================================================== */

export function ToneThinkingShimmer({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <span
      className={toneCn(
        "tone-shimmer-text text-[length:var(--tone-text-caption)] font-medium",
        className
      )}
    >
      {text}
    </span>
  );
}
