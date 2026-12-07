"use client";

import * as React from "react";
import { toneCn } from "../cn";
import { ToneLiquidLayer } from "../glass-liquid";
import { ToneButtonGroupContext } from "./button";

export interface ToneButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  attached?: boolean;
  /** Glass body material when `attached={true}` (`"clear"` refracts backdrop; `"tinted"` renders luminous solid pill). */
  variant?: "clear" | "tinted";
  /** Opt-in SDF liquid bridge cohesion between adjacent buttons (works on both unified bar and detached buttons). */
  cohesion?: boolean;
}

/**
 * Related actions sharing ONE continuous WebGL2 Liquid Glass body (`attached={true}`) with crisp
 * hairline dividers so pointing at any item swells the whole lens — or a cohesive spaced row
 * (`attached={false}`) supporting optional SDF liquid bridge fusion (`cohesion`).
 */
export const ToneButtonGroup = React.forwardRef<HTMLDivElement, ToneButtonGroupProps>(
  function ToneButtonGroup(
    {
      orientation = "horizontal",
      attached = true,
      variant = "clear",
      cohesion = false,
      className = "",
      children,
      ...rest
    },
    ref
  ) {
    const isVertical = orientation === "vertical";
    const ctxValue = React.useMemo(
      () => ({ attached, orientation, cohesion }),
      [attached, orientation, cohesion]
    );

    if (!attached) {
      return (
        <ToneButtonGroupContext.Provider value={ctxValue}>
          <div
            ref={ref}
            role="group"
            data-orientation={orientation}
            className={toneCn(
              "inline-flex gap-1.5 overflow-visible",
              isVertical ? "flex-col items-stretch" : "flex-row items-center",
              className
            )}
            {...rest}
          >
            {children}
          </div>
        </ToneButtonGroupContext.Provider>
      );
    }

    const items = React.Children.toArray(children);

    return (
      <ToneButtonGroupContext.Provider value={ctxValue}>
        <div
          ref={ref}
          role="group"
          data-orientation={orientation}
          data-tone-button-group="attached"
          data-tone-glass-host=""
          data-tone-glass-tier="lens"
          className={toneCn(
            "relative inline-flex overflow-visible border p-1",
            isVertical ? "flex-col items-stretch rounded-[22px]" : "flex-row items-center rounded-full",
            variant === "tinted"
              ? "border-transparent bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-sm)]"
              : "tone-glass-lens text-[var(--tone-ink)]",
            className
          )}
          {...rest}
        >
          <ToneLiquidLayer
            preset={variant === "tinted" ? "tinted" : "clear"}
            cohesion={cohesion}
            allowNested={true}
          />
          {items.map((child, idx) => (
            <React.Fragment key={React.isValidElement(child) && child.key != null ? child.key : idx}>
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className={toneCn(
                    "pointer-events-none shrink-0 bg-current opacity-20",
                    isVertical ? "mx-2 my-0.5 h-px" : "mx-0.5 h-4 w-px"
                  )}
                />
              )}
              {child}
            </React.Fragment>
          ))}
        </div>
      </ToneButtonGroupContext.Provider>
    );
  }
);

ToneButtonGroup.displayName = "ToneButtonGroup";

export const ButtonGroup = ToneButtonGroup;
export type ButtonGroupProps = ToneButtonGroupProps;
