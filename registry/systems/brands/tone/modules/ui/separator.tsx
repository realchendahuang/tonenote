"use client";

import { Separator as BaseSeparator } from "@base-ui/react/separator";
import * as React from "react";
import { toneCn } from "../cn";

export type ToneSeparatorVariant = "solid" | "dashed" | "fade";

export interface ToneSeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  variant?: ToneSeparatorVariant;
  label?: React.ReactNode;
  decorative?: boolean;
}

export const ToneSeparator = React.forwardRef<HTMLDivElement, ToneSeparatorProps>(
  function ToneSeparator(
    {
      orientation = "horizontal",
      variant = "solid",
      label,
      decorative = false,
      className = "",
      ...rest
    },
    ref
  ) {
    const isDashed = variant === "dashed";
    const isFade = variant === "fade";

    if (orientation === "horizontal" && label !== undefined) {
      // ARIA 1.2 marks `role="separator"` as `childrenPresentational: true`,
      // so labeled dividers use `role="group"` with `aria-hidden` hairline rules.
      return (
        <div
          ref={ref}
          data-slot="separator"
          data-orientation="horizontal"
          data-variant={variant}
          role={decorative ? "none" : "group"}
          aria-orientation={decorative ? undefined : orientation}
          aria-label={!decorative && typeof label === "string" ? label : undefined}
          className={toneCn("flex w-full items-center gap-3", className)}
          {...rest}
        >
          <span
            aria-hidden="true"
            className={toneCn(
              "flex-1",
              isDashed
                ? "h-0 border-t border-dashed border-[var(--tone-border)]"
                : isFade
                  ? "h-px bg-[linear-gradient(to_right,transparent,var(--tone-border-strong))]"
                  : "h-px bg-[var(--tone-border)]"
            )}
          />
          <span className="shrink-0 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
            {label}
          </span>
          <span
            aria-hidden="true"
            className={toneCn(
              "flex-1",
              isDashed
                ? "h-0 border-t border-dashed border-[var(--tone-border)]"
                : isFade
                  ? "h-px bg-[linear-gradient(to_right,var(--tone-border-strong),transparent)]"
                  : "h-px bg-[var(--tone-border)]"
            )}
          />
        </div>
      );
    }

    return (
      <BaseSeparator
        ref={ref}
        data-slot="separator"
        data-variant={variant}
        orientation={orientation}
        role={decorative ? "none" : undefined}
        aria-orientation={decorative ? undefined : orientation}
        className={toneCn(
          orientation === "vertical"
            ? isDashed
              ? "min-h-[16px] w-0 shrink-0 self-stretch border-s border-dashed border-[var(--tone-border)]"
              : isFade
                ? "min-h-[16px] w-px shrink-0 self-stretch bg-[linear-gradient(to_bottom,transparent,var(--tone-border-strong)_18%,var(--tone-border-strong)_82%,transparent)]"
                : "min-h-[16px] w-px shrink-0 self-stretch bg-[var(--tone-border)]"
            : isDashed
              ? "h-0 w-full shrink-0 border-t border-dashed border-[var(--tone-border)]"
              : isFade
                ? "h-px w-full shrink-0 bg-[linear-gradient(to_right,transparent,var(--tone-border-strong)_18%,var(--tone-border-strong)_82%,transparent)]"
                : "h-px w-full shrink-0 bg-[var(--tone-border)]",
          className
        )}
        {...rest}
      />
    );
  }
);

ToneSeparator.displayName = "ToneSeparator";

export const Separator = ToneSeparator;
export type SeparatorProps = ToneSeparatorProps;
export type SeparatorVariant = ToneSeparatorVariant;
