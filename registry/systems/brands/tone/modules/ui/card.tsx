"use client";

import * as React from "react";
import { toneCn } from "../cn";

export const ToneCard = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    elevated?: boolean;
    interactive?: boolean;
  }
>(function ToneCard(
  { elevated = false, interactive = false, className = "", children, style, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      style={{
        backgroundColor: elevated ? "var(--tone-bg-elevated)" : "var(--tone-bg-card)",
        borderRadius: "var(--tone-radius-xl)",
        boxShadow: elevated
          ? "var(--tone-specular-top), var(--tone-shadow-md)"
          : "var(--tone-specular-top), var(--tone-shadow-xs)",
        ...style,
      }}
      className={toneCn(
        "min-w-0 border border-[var(--tone-border)] text-[var(--tone-ink)]",
        interactive && "tone-hover-card cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

export function ToneCardHeader({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={toneCn(
        "flex items-start justify-between gap-3 px-[var(--tone-card-p)] pt-[calc(var(--tone-card-p)*0.8)] pb-[calc(var(--tone-card-p)*0.4)]",
        className
      )}
    >
      {children}
    </div>
  );
}

export function ToneCardTitle({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <h3
      className={toneCn(
        "text-[length:var(--tone-text-base)] font-semibold tracking-[-0.01em]",
        className
      )}
    >
      {children}
    </h3>
  );
}

export function ToneCardContent({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={toneCn(
        "px-[var(--tone-card-p)] pb-[calc(var(--tone-card-p)*0.85)]",
        className
      )}
    >
      {children}
    </div>
  );
}

export function ToneCardFooter({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={toneCn(
        "flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border)] px-[var(--tone-card-p)] py-[calc(var(--tone-card-p)*0.6)]",
        className
      )}
    >
      {children}
    </div>
  );
}

export const Card = ToneCard;
export const CardHeader = ToneCardHeader;
export const CardTitle = ToneCardTitle;
export const CardContent = ToneCardContent;
export const CardFooter = ToneCardFooter;
