"use client";

import * as React from "react";
import { toneCn } from "../cn";

export interface ToneSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  rounded?: "sm" | "md" | "lg" | "full";
  variant?: "default" | "text" | "circle" | "card";
  lines?: number;
}

export const ToneSkeleton = React.forwardRef<HTMLDivElement, ToneSkeletonProps>(
  function ToneSkeleton(
    { className = "", rounded = "md", variant = "default", lines = 3, ...rest },
    ref
  ) {
    const rClass = {
      sm: "rounded-[var(--tone-radius-sm)]",
      md: "rounded-[var(--tone-radius-sm)]",
      lg: "rounded-[var(--tone-radius-lg)]",
      full: "rounded-full",
    }[rounded];

    if (variant === "text") {
      const count = Math.max(1, Math.min(8, Math.round(lines)));
      return (
        <div
          ref={ref}
          aria-hidden="true"
          className={toneCn("w-full space-y-2", className)}
          {...rest}
        >
          {Array.from({ length: count }, (_, idx) => (
            <div
              key={idx}
              className={toneCn(
                "tone-skeleton h-3.5",
                rClass,
                idx === count - 1 && count > 1 ? "w-3/4" : "w-full"
              )}
            />
          ))}
        </div>
      );
    }

    if (variant === "circle") {
      return (
        <div
          ref={ref}
          aria-hidden="true"
          className={toneCn("tone-skeleton h-10 w-10 shrink-0 rounded-full", className)}
          {...rest}
        />
      );
    }

    if (variant === "card") {
      return (
        <div
          ref={ref}
          aria-hidden="true"
          className={toneCn(
            "space-y-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4",
            className
          )}
          {...rest}
        >
          <div className="flex items-center gap-3">
            <div className="tone-skeleton h-9 w-9 shrink-0 rounded-full" />
            <div className="flex-1 space-y-2">
              <div className="tone-skeleton h-3.5 w-2/5 rounded-[var(--tone-radius-sm)]" />
              <div className="tone-skeleton h-3 w-1/4 rounded-[var(--tone-radius-sm)]" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="tone-skeleton h-3 w-full rounded-[var(--tone-radius-sm)]" />
            <div className="tone-skeleton h-3 w-4/5 rounded-[var(--tone-radius-sm)]" />
          </div>
        </div>
      );
    }

    return (
      <div
        ref={ref}
        aria-hidden="true"
        className={toneCn("tone-skeleton", rClass, className || "h-4 w-full")}
        {...rest}
      />
    );
  }
);

ToneSkeleton.displayName = "ToneSkeleton";

export const Skeleton = ToneSkeleton;
export type SkeletonProps = ToneSkeletonProps;
