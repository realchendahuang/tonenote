"use client";

import * as React from "react";
import { toneCn } from "../cn";

export interface ToneProseProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  size?: "sm" | "base" | "lg";
  measure?: boolean;
  className?: string;
}

/**
 * Long-form Markdown & AI response typography container.
 * Applies `.tone-prose` rhythm, CJK phrase wrapping (`.tone-wrap-phrase`),
 * and optional `var(--tone-measure-prose)` measure constraint.
 */
export function ToneProse({
  children,
  size = "base",
  measure = true,
  className = "",
  style,
  ...rest
}: ToneProseProps) {
  const sizeClass =
    size === "sm"
      ? "text-[length:var(--tone-text-caption)]"
      : size === "lg"
        ? "text-[length:var(--tone-text-lg)]"
        : "text-[length:var(--tone-text-base)]";

  return (
    <div
      data-tone-prose-size={size}
      style={{
        fontFamily: "var(--tone-font-sans)",
        maxWidth: measure ? "var(--tone-measure-prose)" : "none",
        ...style,
      }}
      className={toneCn(
        "tone-prose tone-wrap-phrase leading-[var(--tone-prose-leading,1.65)] text-[var(--tone-ink)]",
        sizeClass,
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
