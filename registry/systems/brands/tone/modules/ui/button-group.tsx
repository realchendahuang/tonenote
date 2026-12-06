"use client";

import * as React from "react";
import { toneCn } from "../cn";

export interface ToneButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  attached?: boolean;
}

/**
 * Joined horizontal or vertical button group that fuses adjacent radii and collapses shared 1px borders.
 */
export const ToneButtonGroup = React.forwardRef<HTMLDivElement, ToneButtonGroupProps>(
  function ToneButtonGroup(
    { orientation = "horizontal", attached = true, className = "", children, ...rest },
    ref
  ) {
    return (
      <div
        ref={ref}
        role="group"
        data-orientation={orientation}
        className={toneCn(
          "inline-flex",
          orientation === "vertical" ? "flex-col items-stretch" : "flex-row items-center",
          attached
            ? orientation === "vertical"
              ? "[&>*]:rounded-none [&>*:first-child]:rounded-t-[var(--tone-radius-md)] [&>*:last-child]:rounded-b-[var(--tone-radius-md)] [&>*:not(:first-child)]:-mt-px [&>*:hover]:relative [&>*:hover]:z-[1] [&>*:focus-visible]:relative [&>*:focus-visible]:z-10 [&>*[data-active]]:relative [&>*[data-active]]:z-[2] [&>[data-tone-variant=primary]+[data-tone-variant=primary]]:border-t-[color-mix(in_srgb,var(--tone-ink-on-primary)_22%,transparent)] [&>[data-tone-variant=destructive]+[data-tone-variant=destructive]]:border-t-[color-mix(in_srgb,var(--tone-ink-on-danger)_24%,transparent)]"
              : "[&>*]:rounded-none [&>*:first-child]:rounded-l-[var(--tone-radius-md)] [&>*:last-child]:rounded-r-[var(--tone-radius-md)] [&>*:not(:first-child)]:-ml-px [&>*:hover]:relative [&>*:hover]:z-[1] [&>*:focus-visible]:relative [&>*:focus-visible]:z-10 [&>*[data-active]]:relative [&>*[data-active]]:z-[2] [&>[data-tone-variant=primary]+[data-tone-variant=primary]]:border-l-[color-mix(in_srgb,var(--tone-ink-on-primary)_22%,transparent)] [&>[data-tone-variant=destructive]+[data-tone-variant=destructive]]:border-l-[color-mix(in_srgb,var(--tone-ink-on-danger)_24%,transparent)]"
            : "gap-1.5",
          className
        )}
        {...rest}
      >
        {children}
      </div>
    );
  }
);

ToneButtonGroup.displayName = "ToneButtonGroup";

export const ButtonGroup = ToneButtonGroup;
export type ButtonGroupProps = ToneButtonGroupProps;
