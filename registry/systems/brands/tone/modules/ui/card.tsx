"use client";

import * as React from "react";
import { toneCn } from "../cn";

export type ToneCardVariant = "default" | "subtle" | "outline" | "glass";

export interface ToneCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: ToneCardVariant;
  elevated?: boolean;
  interactive?: boolean;
}

export const ToneCard = React.forwardRef<HTMLDivElement, ToneCardProps>(function ToneCard(
  {
    variant = "default",
    elevated = false,
    interactive = false,
    className = "",
    children,
    style,
    ...props
  },
  ref
) {
  const variantClass =
    variant === "glass"
      ? "tone-glass border border-[var(--tone-glass-border)] shadow-[var(--tone-glass-shadow)]"
      : variant === "subtle"
        ? "border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]"
        : variant === "outline"
          ? "border border-[var(--tone-border-strong)] bg-transparent"
          : elevated
            ? "border border-[var(--tone-border)] bg-[var(--tone-bg-elevated)] shadow-[var(--tone-specular-top),var(--tone-shadow-md)]"
            : "border border-[var(--tone-border)] bg-[var(--tone-bg-card)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]";

  return (
    <div
      ref={ref}
      style={
        {
          "--tone-parent-radius": "var(--tone-radius-xl)",
          "--tone-parent-pad": "4px",
          "--tone-radius-concentric": "max(calc(var(--tone-radius-xl) - 4px), 2px)",
          ...style,
        } as React.CSSProperties
      }
      className={toneCn(
        "min-w-0 rounded-[var(--tone-radius-xl)] text-[var(--tone-ink)]",
        variantClass,
        interactive && "tone-hover-card cursor-pointer",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

ToneCard.displayName = "ToneCard";

export const ToneCardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function ToneCardHeader({ className = "", children, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={toneCn(
        "flex items-start justify-between gap-3 px-[var(--tone-card-p)] pt-[calc(var(--tone-card-p)*0.8)] pb-[calc(var(--tone-card-p)*0.4)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

ToneCardHeader.displayName = "ToneCardHeader";

export const ToneCardTitle = React.forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(function ToneCardTitle({ className = "", children, ...props }, ref) {
  return (
    <h3
      ref={ref}
      className={toneCn(
        "text-[length:var(--tone-text-base)] font-semibold tracking-[-0.01em] text-[var(--tone-ink)]",
        className
      )}
      {...props}
    >
      {children}
    </h3>
  );
});

ToneCardTitle.displayName = "ToneCardTitle";

export const ToneCardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(function ToneCardDescription({ className = "", children, ...props }, ref) {
  return (
    <p
      ref={ref}
      className={toneCn(
        "text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]",
        className
      )}
      {...props}
    >
      {children}
    </p>
  );
});

ToneCardDescription.displayName = "ToneCardDescription";

export const ToneCardAction = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function ToneCardAction({ className = "", children, ...props }, ref) {
  return (
    <div ref={ref} className={toneCn("flex shrink-0 items-center gap-1.5", className)} {...props}>
      {children}
    </div>
  );
});

ToneCardAction.displayName = "ToneCardAction";

export const ToneCardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function ToneCardContent({ className = "", children, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={toneCn(
        "px-[var(--tone-card-p)] pb-[calc(var(--tone-card-p)*0.85)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

ToneCardContent.displayName = "ToneCardContent";

export const ToneCardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function ToneCardFooter({ className = "", children, ...props }, ref) {
  return (
    <div
      ref={ref}
      className={toneCn(
        "flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border)] px-[var(--tone-card-p)] py-[calc(var(--tone-card-p)*0.6)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

ToneCardFooter.displayName = "ToneCardFooter";

export const Card = ToneCard;
export const CardHeader = ToneCardHeader;
export const CardTitle = ToneCardTitle;
export const CardDescription = ToneCardDescription;
export const CardAction = ToneCardAction;
export const CardContent = ToneCardContent;
export const CardFooter = ToneCardFooter;
export type CardVariant = ToneCardVariant;
export type CardProps = ToneCardProps;
