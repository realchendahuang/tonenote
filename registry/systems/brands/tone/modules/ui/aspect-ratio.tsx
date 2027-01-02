"use client";

import * as React from "react";
import { toneCn } from "../cn";

export interface ToneAspectRatioProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Width divided by height (e.g. `16 / 9`, `4 / 3`, `1`). */
  ratio?: number;
  rounded?: "none" | "sm" | "md" | "lg" | "xl";
  /** Render a crisp hairline border and recessed media backdrop around the frame. */
  bordered?: boolean;
  /** Optional helper applying `object-cover` or `object-contain` to direct `<img>`/`<video>` children. */
  fit?: "cover" | "contain";
}

const ASPECT_ROUNDED_CLASS = {
  none: "",
  sm: "rounded-[var(--tone-radius-sm)]",
  md: "rounded-[var(--tone-radius-md)]",
  lg: "rounded-[var(--tone-radius-lg)]",
  xl: "rounded-[var(--tone-radius-xl)]",
} as const;

/**
 * Responsive fixed-ratio media/surface frame using native CSS `aspect-ratio`.
 */
export const ToneAspectRatio = React.forwardRef<HTMLDivElement, ToneAspectRatioProps>(
  function ToneAspectRatio(
    {
      ratio = 16 / 9,
      rounded = "none",
      bordered = false,
      fit,
      className = "",
      style,
      children,
      ...rest
    },
    ref
  ) {
    const safeRatio = Number.isFinite(ratio) && ratio > 0 ? ratio : 16 / 9;

    return (
      <div
        ref={ref}
        data-slot="aspect-ratio"
        style={{
          aspectRatio: String(safeRatio),
          ...style,
        }}
        className={toneCn(
          "relative w-full min-w-0 overflow-hidden",
          ASPECT_ROUNDED_CLASS[rounded],
          bordered && "border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)]",
          fit === "cover" &&
            "[&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>video]:h-full [&>video]:w-full [&>video]:object-cover",
          fit === "contain" &&
            "[&>img]:h-full [&>img]:w-full [&>img]:object-contain [&>video]:h-full [&>video]:w-full [&>video]:object-contain",
          className
        )}
        {...rest}
      >
        {children}
      </div>
    );
  }
);

ToneAspectRatio.displayName = "ToneAspectRatio";

export const AspectRatio = ToneAspectRatio;
export type AspectRatioProps = ToneAspectRatioProps;
