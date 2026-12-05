"use client";

import * as React from "react";

export function ToneSkeleton({
  className = "h-4 w-full",
  rounded = "md",
}: {
  className?: string;
  rounded?: "sm" | "md" | "lg" | "full";
}) {
  const rClass = {
    sm: "rounded-[var(--tone-radius-xs)]",
    md: "rounded-[var(--tone-radius-sm)]",
    lg: "rounded-[var(--tone-radius-lg)]",
    full: "rounded-full",
  }[rounded];

  return <div aria-hidden="true" className={`tone-skeleton ${rClass} ${className}`} />;
}

export const Skeleton = ToneSkeleton;
