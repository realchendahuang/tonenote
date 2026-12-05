"use client";

import { Loader2 } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { ToneGlassSurfaceContext, useToneGlassGlint } from "../glass";

export type ToneButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "danger"
  | "link"
  | "seal"
  | "glass";
export type ToneButtonSize = "sm" | "md" | "lg" | "icon" | "icon-sm";

export interface ToneButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ToneButtonVariant;
  size?: ToneButtonSize;
  loading?: boolean;
}

export const ToneButton = React.forwardRef<HTMLButtonElement, ToneButtonProps>(function ToneButton(
  {
    variant = "primary",
    size = "md",
    loading = false,
    disabled = false,
    type = "button",
    className = "",
    style,
    onPointerMove,
    onPointerLeave,
    children,
    ...rest
  },
  ref
) {
  const isDisabled = disabled || loading;
  const resolvedVariant =
    variant === "seal" ? "primary" : variant === "danger" ? "destructive" : variant;
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const isGlass = resolvedVariant === "glass" && !insideGlass;
  const glint = useToneGlassGlint(isGlass && !isDisabled);

  const sizeClass: Record<ToneButtonSize, string> = {
    sm: "h-[var(--tone-control-h-sm)] px-3 text-[length:var(--tone-text-sm)] gap-1.5 rounded-[var(--tone-radius-sm)]",
    md: "h-[var(--tone-control-h-md)] px-3.5 text-[length:var(--tone-text-caption)] gap-1.5 rounded-[var(--tone-radius-md)]",
    lg: "h-[var(--tone-control-h-lg)] px-5 text-[length:var(--tone-text-base)] gap-2 rounded-[var(--tone-radius-md)]",
    icon: "h-[var(--tone-control-h-md)] w-[var(--tone-control-h-md)] p-0 rounded-[var(--tone-radius-md)]",
    "icon-sm":
      "h-[var(--tone-control-h-sm)] w-[var(--tone-control-h-sm)] p-0 rounded-[var(--tone-radius-sm)]",
  };

  const variantClass: Record<
    "primary" | "secondary" | "outline" | "ghost" | "destructive" | "link" | "glass",
    string
  > = {
    primary:
      "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] border-transparent shadow-[var(--tone-bevel-primary)] hover:bg-[var(--tone-primary-hover)] hover:shadow-[var(--tone-shadow-sm)] active:bg-[var(--tone-primary-active)] active:shadow-[var(--tone-bevel-pressed)]",
    secondary:
      "bg-[var(--tone-secondary)] text-[var(--tone-ink-on-secondary)] border-transparent hover:bg-[var(--tone-secondary-hover)]",
    outline:
      "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] border-[var(--tone-border-control)] shadow-[var(--tone-shadow-xs)] hover:bg-[var(--tone-bg-hover)] hover:border-[var(--tone-border-hover)]",
    ghost:
      "bg-transparent text-[var(--tone-ink-secondary)] border-transparent hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
    destructive:
      "bg-[var(--tone-danger-solid)] text-[var(--tone-ink-on-danger)] border-transparent shadow-[var(--tone-shadow-xs)] hover:bg-[color-mix(in_srgb,var(--tone-danger-solid)_88%,black)] active:bg-[color-mix(in_srgb,var(--tone-danger-solid)_78%,black)]",
    link: "bg-transparent text-[var(--tone-accent-ink)] border-transparent underline-offset-4 hover:underline px-1",
    glass: insideGlass ? "tone-glass-btn" : "tone-glass-btn tone-glass-interactive",
  };

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onPointerMove={(e) => {
        if (isGlass) glint.onPointerMove(e);
        onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        if (isGlass) glint.onPointerLeave(e);
        onPointerLeave?.(e);
      }}
      style={{
        fontFamily: "var(--tone-font-sans)",
        ...style,
      }}
      className={toneCn(
        "tone-pressable tone-focus inline-flex items-center justify-center border font-medium whitespace-nowrap select-none",
        isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
        sizeClass[size],
        variantClass[resolvedVariant],
        className
      )}
      {...rest}
    >
      {loading && <Loader2 size={14} strokeWidth={1.5} absoluteStrokeWidth className="tone-spinner shrink-0" aria-hidden="true" />}
      {children}
    </button>
  );
});


ToneButton.displayName = "ToneButton";

export const Button = ToneButton;
export type ButtonVariant = ToneButtonVariant;
export type ButtonSize = ToneButtonSize;
export type ButtonProps = ToneButtonProps;
