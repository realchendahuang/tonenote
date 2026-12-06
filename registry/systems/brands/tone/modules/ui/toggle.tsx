"use client";

import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import * as React from "react";
import { toneCn } from "../cn";
import { triggerToneSound } from "../format";
import { triggerToneHaptic } from "../portal";

export type ToneToggleVariant = "default" | "outline" | "ghost";
export type ToneToggleSize = "sm" | "md" | "lg" | "icon" | "icon-sm";

export interface ToneToggleProps {
  value?: string;
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  variant?: ToneToggleVariant;
  appearance?: "surface" | "solid";
  size?: ToneToggleSize;
  disabled?: boolean;
  haptic?: boolean;
  sound?: boolean;
  ariaLabel?: string;
  "aria-label"?: string;
  title?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/**
 * Two-state pressable toggle button backed by `@base-ui/react/toggle` with restrained surface or solid active styling.
 */
export const ToneToggle = React.forwardRef<HTMLButtonElement, ToneToggleProps>(function ToneToggle(
  {
    value,
    pressed,
    defaultPressed = false,
    onPressedChange,
    variant = "outline",
    appearance = "surface",
    size = "md",
    disabled = false,
    haptic = true,
    sound = true,
    ariaLabel,
    "aria-label": ariaLabelProp,
    title,
    className = "",
    style,
    children,
  },
  ref
) {
  const isSolid = appearance === "solid";
  const sizeClass: Record<ToneToggleSize, string> = {
    sm: "h-[var(--tone-control-h-sm)] px-2.5 text-[length:var(--tone-text-sm)] gap-1.5 rounded-[var(--tone-radius-sm)]",
    md: "h-[var(--tone-control-h-md)] px-3 text-[length:var(--tone-text-caption)] gap-1.5 rounded-[var(--tone-radius-md)]",
    lg: "h-[var(--tone-control-h-lg)] px-4 text-[length:var(--tone-text-base)] gap-2 rounded-[var(--tone-radius-md)]",
    icon: "h-[var(--tone-control-h-md)] w-[var(--tone-control-h-md)] p-0 rounded-[var(--tone-radius-md)]",
    "icon-sm":
      "h-[var(--tone-control-h-sm)] w-[var(--tone-control-h-sm)] p-0 rounded-[var(--tone-radius-sm)]",
  };

  const variantClass: Record<ToneToggleVariant, string> = {
    default:
      "border-transparent bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[pressed]:bg-[var(--tone-bg-selected)] data-[pressed]:text-[var(--tone-ink)]",
    outline: isSolid
      ? "border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[pressed]:border-[var(--tone-primary)] data-[pressed]:bg-[var(--tone-primary)] data-[pressed]:text-[var(--tone-ink-on-primary)]"
      : "border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[pressed]:border-[var(--tone-border-hover)] data-[pressed]:bg-[var(--tone-bg-selected)] data-[pressed]:text-[var(--tone-ink)]",
    ghost: isSolid
      ? "border-transparent bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[pressed]:bg-[var(--tone-primary)] data-[pressed]:text-[var(--tone-ink-on-primary)]"
      : "border-transparent bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[pressed]:bg-[var(--tone-bg-selected)] data-[pressed]:text-[var(--tone-ink)]",
  };

  return (
    <BaseToggle
      ref={ref}
      value={value}
      pressed={pressed}
      defaultPressed={defaultPressed}
      disabled={disabled}
      title={title}
      aria-label={ariaLabelProp ?? ariaLabel}
      onPressedChange={(next) => {
        if (haptic) triggerToneHaptic("selection");
        if (sound) triggerToneSound(next ? "toggle-on" : "toggle-off");
        onPressedChange?.(next);
      }}
      style={{ fontFamily: "var(--tone-font-sans)", ...style }}
      className={toneCn(
        "tone-pressable tone-focus inline-flex items-center justify-center border font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)] select-none",
        disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
        sizeClass[size],
        variantClass[variant],
        className
      )}
    >
      {children}
    </BaseToggle>
  );
});

ToneToggle.displayName = "ToneToggle";

export const Toggle = ToneToggle;
export type ToggleProps = ToneToggleProps;
export type ToggleVariant = ToneToggleVariant;
export type ToggleSize = ToneToggleSize;
