"use client";

import * as React from "react";
import { toneCn } from "../cn";

export interface ToneAspectRatioProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Width divided by height (e.g. `16 / 9`, `4 / 3`, `1`). */
  ratio?: number;
}

/**
 * Responsive fixed-ratio media/surface frame using native CSS `aspect-ratio`.
 */
export const ToneAspectRatio = React.forwardRef<HTMLDivElement, ToneAspectRatioProps>(
  function ToneAspectRatio({ ratio = 16 / 9, className = "", style, children, ...rest }, ref) {
    const safeRatio = Number.isFinite(ratio) && ratio > 0 ? ratio : 16 / 9;

    return (
      <div
        ref={ref}
        style={{
          aspectRatio: String(safeRatio),
          ...style,
        }}
        className={toneCn("relative w-full min-w-0 overflow-hidden", className)}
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
