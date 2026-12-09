"use client";

import * as React from "react";
import { toneCn } from "../cn";

export interface ToneKbdProps extends React.HTMLAttributes<HTMLElement> {
  inverted?: boolean;
}

export const ToneKbd = React.forwardRef<HTMLElement, ToneKbdProps>(function ToneKbd(
  { children, inverted = false, className = "", style, ...rest },
  ref
) {
  return (
    <kbd
      ref={ref}
      style={{ fontFamily: "var(--tone-font-mono)", ...style }}
      className={toneCn(
        "tone-tabular inline-flex h-5 min-w-5 items-center justify-center rounded-[var(--tone-radius-sm)] border px-1.5 text-[length:var(--tone-text-xs)] leading-none font-medium whitespace-nowrap select-none",
        inverted
          ? "border-current/25 bg-current/12 text-current"
          : "border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] shadow-[inset_0_-1px_0_var(--tone-border-strong),var(--tone-shadow-xs)]",
        className
      )}
      {...rest}
    >
      {children}
    </kbd>
  );
});

ToneKbd.displayName = "ToneKbd";

export const Kbd = ToneKbd;
export type KbdProps = ToneKbdProps;
