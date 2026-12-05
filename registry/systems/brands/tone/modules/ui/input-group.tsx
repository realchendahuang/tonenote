"use client";

import * as React from "react";
import { toneCn } from "../cn";

export interface ToneInputGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md";
  invalid?: boolean;
  disabled?: boolean;
}

/**
 * Composite input wrapper aligning leading/trailing addons, inline labels, and inputs inside a single hairline frame.
 */
export const ToneInputGroup = React.forwardRef<HTMLDivElement, ToneInputGroupProps>(
  function ToneInputGroup(
    { size = "md", invalid = false, disabled = false, className = "", style, children, ...rest },
    ref
  ) {
    return (
      <div
        ref={ref}
        role="group"
        data-invalid={invalid ? "true" : undefined}
        data-disabled={disabled ? "true" : undefined}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn(
          "flex w-full min-w-0 items-stretch overflow-hidden rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-input)] shadow-[var(--tone-shadow-xs)] transition-[border-color,box-shadow] duration-[var(--tone-dur-micro)] focus-within:border-[var(--tone-accent)] focus-within:shadow-[var(--tone-shadow-focus)]",
          "[&>[data-tone-input-root]]:h-full [&>[data-tone-input-root]]:min-w-0 [&>[data-tone-input-root]]:flex-1 [&>[data-tone-input-root]]:space-y-0",
          "[&_input]:h-full [&_input]:min-w-0 [&_input]:flex-1 [&_input]:rounded-none [&_input]:border-0 [&_input]:bg-transparent [&_input]:shadow-none [&_input]:focus-visible:shadow-none",
          size === "sm" ? "h-[calc(var(--tone-control-h)-4px)]" : "h-[var(--tone-control-h)]",
          invalid
            ? "border-[var(--tone-danger)]"
            : "border-[var(--tone-border-strong)] hover:border-[var(--tone-border-hover)]",
          disabled && "pointer-events-none opacity-50",
          className
        )}
        {...rest}
      >
        {children}
      </div>
    );
  }
);

ToneInputGroup.displayName = "ToneInputGroup";

export interface ToneInputGroupAddonProps extends React.HTMLAttributes<HTMLDivElement> {
  align?: "inline-start" | "inline-end";
}

export const ToneInputGroupAddon = React.forwardRef<HTMLDivElement, ToneInputGroupAddonProps>(
  function ToneInputGroupAddon({ align = "inline-start", className = "", children, ...rest }, ref) {
    return (
      <div
        ref={ref}
        data-align={align}
        className={toneCn(
          "inline-flex shrink-0 items-center gap-1.5 bg-[var(--tone-bg-subtle)] px-2.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)] select-none",
          align === "inline-start"
            ? "border-r border-[var(--tone-border)]"
            : "border-l border-[var(--tone-border)]",
          className
        )}
        {...rest}
      >
        {children}
      </div>
    );
  }
);

ToneInputGroupAddon.displayName = "ToneInputGroupAddon";

export const ToneInputGroupText = React.forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(function ToneInputGroupText({ className = "", children, ...rest }, ref) {
  return (
    <span
      ref={ref}
      className={toneCn(
        "inline-flex items-center gap-1 text-[length:var(--tone-text-sm)] font-medium whitespace-nowrap text-[var(--tone-ink-muted)]",
        className
      )}
      {...rest}
    >
      {children}
    </span>
  );
});

ToneInputGroupText.displayName = "ToneInputGroupText";

export const InputGroup = ToneInputGroup;
export const InputGroupAddon = ToneInputGroupAddon;
export const InputGroupText = ToneInputGroupText;
export type InputGroupProps = ToneInputGroupProps;
export type InputGroupAddonProps = ToneInputGroupAddonProps;
