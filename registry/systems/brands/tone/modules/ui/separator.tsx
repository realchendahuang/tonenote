"use client";

import * as React from "react";

export function ToneSeparator({
  orientation = "horizontal",
  className = "",
}: {
  orientation?: "horizontal" | "vertical";
  className?: string;
}) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={
        orientation === "vertical"
          ? `h-full min-h-[16px] w-px shrink-0 bg-[var(--tone-border)] ${className}`
          : `h-px w-full shrink-0 bg-[var(--tone-border)] ${className}`
      }
    />
  );
}

export const Separator = ToneSeparator;
