"use client";

import * as React from "react";
import { toneCn } from "../cn";

export function ToneKbd({
  children,
  inverted = false,
  className = "",
}: {
  children: React.ReactNode;
  inverted?: boolean;
  className?: string;
}) {
  return (
    <kbd
      style={{ fontFamily: "var(--tone-font-mono)" }}
      className={toneCn(
        "tone-tabular inline-flex h-5 min-w-5 items-center justify-center rounded-[var(--tone-radius-xs)] border px-1.5 text-[length:var(--tone-text-xs)] leading-none font-medium whitespace-nowrap",
        inverted
          ? "border-current/25 bg-current/12 text-current"
          : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]",
        className
      )}
    >
      {children}
    </kbd>
  );
}

export const Kbd = ToneKbd;
