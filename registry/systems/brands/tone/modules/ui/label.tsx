"use client";

import * as React from "react";
import { toneCn } from "../cn";

export interface ToneLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  required?: boolean;
  optionalLabel?: string;
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
}

/**
 * Accessible form label primitive with optional required marker, muted optional tag, and disabled styling.
 */
export const ToneLabel = React.forwardRef<HTMLLabelElement, ToneLabelProps>(function ToneLabel(
  {
    required = false,
    optionalLabel,
    size = "md",
    disabled = false,
    className = "",
    style,
    children,
    ...rest
  },
  ref
) {
  const isInteractive = Boolean(rest.htmlFor);
  return (
    <label
      ref={ref}
      aria-disabled={disabled || undefined}
      data-disabled={disabled ? "true" : undefined}
      style={{ fontFamily: "var(--tone-font-sans)", ...style }}
      className={toneCn(
        "inline-flex items-baseline gap-1.5 leading-snug font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] select-none",
        size === "sm"
          ? "text-[length:var(--tone-text-sm)]"
          : size === "lg"
            ? "text-[length:var(--tone-text-base)]"
            : "text-[length:var(--tone-text-caption)]",
        disabled
          ? "cursor-not-allowed opacity-[var(--tone-opacity-disabled,0.45)]"
          : isInteractive
            ? "cursor-pointer hover:text-[var(--tone-ink)]"
            : "cursor-default",
        className
      )}
      {...rest}
    >
      <span>{children}</span>
      {required && (
        <span aria-hidden="true" className="-ms-0.5 leading-none text-[var(--tone-danger-ink)]">
          *
        </span>
      )}
      {!required && optionalLabel && (
        <span className="text-[length:var(--tone-text-sm)] font-normal text-[var(--tone-ink-muted)]">
          {optionalLabel}
        </span>
      )}
    </label>
  );
});

ToneLabel.displayName = "ToneLabel";

export const Label = ToneLabel;
export type LabelProps = ToneLabelProps;
