"use client";

import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { triggerToneSound } from "../format";
import {
  resolveToneTransition,
  TONE_DURATIONS,
  TONE_EASE_OUT,
  TONE_EXIT_TRANSITION,
  TONE_PRESS,
  TONE_SPRING_TACTILE,
} from "../motion-tokens";
import { triggerToneHaptic, useToneMotionMode } from "../runtime";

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
 * Two-state pressable toggle button backed by `@base-ui/react/toggle`
 * with spring-driven active surface, tactile press detent, and reduced-motion fallback.
 */
export const ToneToggle = React.forwardRef<HTMLButtonElement, ToneToggleProps>(function ToneToggle(
  {
    value,
    pressed: controlledPressed,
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
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const isIconSize = size === "icon" || size === "icon-sm";
  const pressScale = isIconSize ? TONE_PRESS.icon : TONE_PRESS.control;
  const fillTx = resolveToneTransition(TONE_SPRING_TACTILE, motionMode);
  const exitTx = resolveToneTransition(TONE_EXIT_TRANSITION, motionMode);
  const contentPulseTx = resolveToneTransition(
    { duration: TONE_DURATIONS.surface, ease: TONE_EASE_OUT },
    motionMode
  );
  const [uncontrolledPressed, setUncontrolledPressed] = React.useState(defaultPressed);
  const [isPointerDown, setIsPointerDown] = React.useState(false);
  const [interacted, setInteracted] = React.useState(false);

  const isControlled = controlledPressed !== undefined;
  const isPressed = isControlled ? controlledPressed : uncontrolledPressed;
  const isSolid = appearance === "solid";

  const prevPressedRef = React.useRef(isPressed);
  React.useEffect(() => {
    if (isPressed !== prevPressedRef.current) {
      setInteracted(true);
      prevPressedRef.current = isPressed;
    }
  }, [isPressed]);

  React.useEffect(() => {
    if (!isPointerDown) return;
    const reset = () => setIsPointerDown(false);
    window.addEventListener("pointerup", reset, { passive: true });
    window.addEventListener("pointercancel", reset, { passive: true });
    return () => {
      window.removeEventListener("pointerup", reset);
      window.removeEventListener("pointercancel", reset);
    };
  }, [isPointerDown]);

  const sizeClass: Record<ToneToggleSize, string> = {
    sm: "h-[var(--tone-control-h-sm)] px-3 text-[length:var(--tone-text-sm)] gap-1.5 rounded-[var(--tone-radius-md)]",
    md: "h-[var(--tone-control-h-md)] px-3.5 text-[length:var(--tone-text-caption)] gap-1.5 rounded-[var(--tone-radius-md)]",
    lg: "h-[var(--tone-control-h-lg)] px-4.5 text-[length:var(--tone-text-base)] gap-2 rounded-[var(--tone-radius-md)]",
    icon: "h-[var(--tone-control-h-md)] w-[var(--tone-control-h-md)] p-0 rounded-[var(--tone-radius-md)]",
    "icon-sm":
      "h-[var(--tone-control-h-sm)] w-[var(--tone-control-h-sm)] p-0 rounded-[var(--tone-radius-md)]",
  };

  const variantClass: Record<ToneToggleVariant, string> = {
    default:
      "border-transparent bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[pressed]:text-[var(--tone-ink)]",
    outline: isSolid
      ? "border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)] data-[pressed]:border-[var(--tone-primary)] data-[pressed]:text-[var(--tone-ink-on-primary)]"
      : "border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)] data-[pressed]:border-[var(--tone-border-strong)] data-[pressed]:text-[var(--tone-ink)]",
    ghost: isSolid
      ? "border-transparent bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[pressed]:text-[var(--tone-ink-on-primary)]"
      : "border-transparent bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] data-[pressed]:text-[var(--tone-ink)]",
  };

  const useSolidSurface = isSolid && variant !== "default";
  const backdropClass = useSolidSurface
    ? "bg-[var(--tone-primary)] shadow-[var(--tone-bevel-primary)]"
    : "bg-[var(--tone-bg-selected)] shadow-[var(--tone-control-thumb-shadow)]";

  return (
    <BaseToggle
      ref={ref}
      value={value}
      pressed={controlledPressed}
      defaultPressed={defaultPressed}
      disabled={disabled}
      title={title}
      aria-label={ariaLabelProp ?? ariaLabel}
      onPointerDown={(e) => {
        if (!disabled && e.button === 0) setIsPointerDown(true);
      }}
      onPressedChange={(next) => {
        if (!isControlled) setUncontrolledPressed(next);
        if (haptic) triggerToneHaptic("selection");
        if (sound) triggerToneSound(next ? "toggle-on" : "toggle-off");
        onPressedChange?.(next);
      }}
      style={{
        fontFamily: "var(--tone-font-sans)",
        transform: !reduced && isPointerDown && !disabled ? `scale(${pressScale})` : undefined,
        ...style,
      }}
      className={toneCn(
        "tone-focus relative inline-flex items-center justify-center overflow-hidden border font-medium whitespace-nowrap transition-[color,border-color,background-color,transform] select-none",
        isPointerDown
          ? "duration-[var(--tone-dur-press-in)] ease-[var(--tone-ease-out)]"
          : "duration-[var(--tone-dur-press-out)] ease-[var(--tone-ease-press-release)]",
        disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
        sizeClass[size],
        variantClass[variant],
        className
      )}
    >
      <AnimatePresence initial={false}>
        {isPressed && (
          <motion.span
            key="tone-toggle-fill"
            aria-hidden="true"
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.84 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={
              reduced
                ? { opacity: 0, transition: exitTx }
                : { opacity: 0, scale: 0.9, transition: exitTx }
            }
            transition={fillTx}
            className={toneCn(
              "pointer-events-none absolute inset-0 rounded-[inherit]",
              backdropClass
            )}
          />
        )}
      </AnimatePresence>

      <motion.span
        animate={
          reduced || !interacted
            ? { scale: 1 }
            : isPressed
              ? { scale: [0.92, 1.05, 1] }
              : { scale: [1.03, 0.97, 1] }
        }
        transition={contentPulseTx}
        className="relative z-10 inline-flex items-center justify-center gap-[inherit] [&_svg]:transition-transform [&_svg]:duration-[var(--tone-dur-control)] [&_svg]:ease-[var(--tone-ease-press-release)]"
      >
        {children}
      </motion.span>
    </BaseToggle>
  );
});

ToneToggle.displayName = "ToneToggle";

export const Toggle = ToneToggle;
export type ToggleProps = ToneToggleProps;
export type ToggleVariant = ToneToggleVariant;
export type ToggleSize = ToneToggleSize;
