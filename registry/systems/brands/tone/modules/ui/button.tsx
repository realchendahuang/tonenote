"use client";

import { Loader2 } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { triggerToneSound } from "../format";
import { ToneGlassSwap, useToneGlassContext } from "../glass";

export interface ToneButtonGroupContextValue {
  attached: boolean;
  orientation: "horizontal" | "vertical";
  cohesion?: boolean;
}

export const ToneButtonGroupContext = React.createContext<ToneButtonGroupContextValue | null>(null);

export type ToneButtonVariant =
  | "primary"
  | "accent"
  | "secondary"
  | "outline"
  | "ghost"
  | "soft"
  | "soft-accent"
  | "soft-danger"
  | "destructive"
  | "danger"
  | "link"
  | "seal"
  | "glass";
export type ToneButtonSize = "xs" | "sm" | "md" | "lg" | "icon" | "icon-sm" | "icon-lg";

export interface ToneButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ToneButtonVariant;
  size?: ToneButtonSize;
  loading?: boolean;
  /** Play opt-in micro-acoustic cue when `ToneSoundProvider` is enabled. */
  sound?: boolean;
  /** Optional key that animates label transitions with `ToneGlassSwap`. */
  swapKey?: string | number;
  /** Deprecated compatibility prop kept as a no-op. */
  backdropRef?: React.RefObject<HTMLElement | null>;
  /** Deprecated compatibility prop kept as a no-op. */
  cohesion?: boolean;
  /** Render a custom host element (e.g. `<a href="...">` or router `<Link>`) with ToneButton styling. */
  render?: React.ReactElement<Record<string, unknown>>;
}

export const ToneButton = React.forwardRef<HTMLButtonElement, ToneButtonProps>(function ToneButton(
  {
    variant = "primary",
    size = "md",
    loading = false,
    disabled = false,
    sound = true,
    swapKey,
    backdropRef: _backdropRef,
    cohesion: _cohesion,
    render,
    type = "button",
    className = "",
    style,
    onClick,
    onPointerMove,
    onPointerDown,
    onPointerUp,
    onPointerCancel,
    onPointerLeave,
    onKeyDown,
    onKeyUp,
    onBlur,
    children,
    ...rest
  },
  ref
) {
  void _backdropRef;
  void _cohesion;
  const glassCtx = useToneGlassContext();
  const groupCtx = React.useContext(ToneButtonGroupContext);
  const inAttachedGroup = Boolean(groupCtx?.attached);
  const isDisabled = disabled || loading;
  const resolvedVariant =
    variant === "seal" ? "primary" : variant === "danger" ? "destructive" : variant;
  const isFloatingSecondary =
    glassCtx.isInsideFloating &&
    (resolvedVariant === "secondary" || resolvedVariant === "outline");

  const sizeClass: Record<ToneButtonSize, string> = inAttachedGroup
    ? {
        xs: "h-[calc(var(--tone-control-h-sm)-6px)] px-2.5 text-[length:var(--tone-text-xs)] gap-1 rounded-[var(--tone-radius-sm)]",
        sm: "h-[calc(var(--tone-control-h-sm)-4px)] px-3 text-[length:var(--tone-text-sm)] gap-1.5 rounded-[var(--tone-radius-sm)]",
        md: "h-[calc(var(--tone-control-h-md)-4px)] px-3.5 text-[length:var(--tone-text-caption)] gap-1.5 rounded-[var(--tone-radius-sm)]",
        lg: "h-[calc(var(--tone-control-h-lg)-4px)] px-4.5 text-[length:var(--tone-text-base)] gap-2 rounded-[var(--tone-radius-md)]",
        icon: "h-[calc(var(--tone-control-h-md)-4px)] w-[calc(var(--tone-control-h-md)-4px)] p-0 rounded-[var(--tone-radius-sm)]",
        "icon-sm":
          "h-[calc(var(--tone-control-h-sm)-4px)] w-[calc(var(--tone-control-h-sm)-4px)] p-0 rounded-[var(--tone-radius-sm)]",
        "icon-lg":
          "h-[calc(var(--tone-control-h-lg)-4px)] w-[calc(var(--tone-control-h-lg)-4px)] p-0 rounded-[var(--tone-radius-md)]",
      }
    : {
        xs: "h-[calc(var(--tone-control-h-sm)-4px)] px-2.5 text-[length:var(--tone-text-xs)] gap-1 rounded-[var(--tone-radius-sm)]",
        sm: "h-[var(--tone-control-h-sm)] px-3 text-[length:var(--tone-text-sm)] gap-1.5 rounded-[var(--tone-radius-md)]",
        md: "h-[var(--tone-control-h-md)] px-4 text-[length:var(--tone-text-caption)] gap-1.5 rounded-[var(--tone-radius-md)]",
        lg: "h-[var(--tone-control-h-lg)] px-5 text-[length:var(--tone-text-base)] gap-2 rounded-[var(--tone-radius-lg)]",
        icon: "h-[var(--tone-control-h-md)] w-[var(--tone-control-h-md)] p-0 rounded-[var(--tone-radius-md)]",
        "icon-sm":
          "h-[var(--tone-control-h-sm)] w-[var(--tone-control-h-sm)] p-0 rounded-[var(--tone-radius-md)]",
        "icon-lg":
          "h-[var(--tone-control-h-lg)] w-[var(--tone-control-h-lg)] p-0 rounded-[var(--tone-radius-lg)]",
      };

  const variantClass: Record<
    | "primary"
    | "accent"
    | "secondary"
    | "outline"
    | "ghost"
    | "soft"
    | "soft-accent"
    | "soft-danger"
    | "destructive"
    | "link"
    | "glass",
    string
  > = inAttachedGroup
    ? {
        primary:
          "border-transparent bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] font-semibold hover:bg-[var(--tone-primary-hover)]",
        accent:
          "border-transparent bg-[var(--tone-accent-solid)] text-[var(--tone-ink-on-accent)] font-semibold hover:bg-[var(--tone-accent-solid-hover)]",
        secondary:
          "border-transparent bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
        outline:
          "border-transparent bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
        ghost:
          "border-transparent bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
        soft:
          "border-transparent bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]",
        "soft-accent":
          "border-transparent bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]",
        "soft-danger":
          "border-transparent bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)]",
        destructive:
          "border-transparent bg-transparent text-[var(--tone-danger-ink)] hover:bg-[var(--tone-danger-soft)]",
        link: "border-transparent bg-transparent text-[var(--tone-accent-ink)] underline-offset-4 hover:underline px-1",
        glass:
          "border-transparent bg-transparent text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]",
      }
    : {
        primary:
          "tone-pressable border-transparent bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] shadow-[var(--tone-bevel-primary)] hover:bg-[var(--tone-primary-hover)] active:bg-[var(--tone-primary-active)]",
        accent:
          "tone-pressable border-transparent bg-[var(--tone-accent-solid)] text-[var(--tone-ink-on-accent)] shadow-[var(--tone-bevel-primary)] hover:bg-[var(--tone-accent-solid-hover)] active:bg-[var(--tone-accent-active)]",
        secondary: isFloatingSecondary
          ? "tone-pressable border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
          : "tone-pressable border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-subtle)]",
        outline: isFloatingSecondary
          ? "tone-pressable border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
          : "tone-pressable border-[var(--tone-border-control)] bg-transparent text-[var(--tone-ink)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]",
        ghost:
          "tone-pressable bg-transparent text-[var(--tone-ink-secondary)] border-transparent hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
        soft:
          "tone-pressable border-transparent bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]",
        "soft-accent":
          "tone-pressable border border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)] hover:brightness-[0.97]",
        "soft-danger":
          "tone-pressable border border-[var(--tone-danger-border)] bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)] hover:brightness-[0.97]",
        destructive:
          "tone-pressable border-transparent bg-[var(--tone-danger-solid)] text-[var(--tone-ink-on-danger)] shadow-[var(--tone-bevel-primary)] hover:bg-[var(--tone-danger-solid-hover)]",
        link: "bg-transparent text-[var(--tone-accent-ink)] border-transparent underline-offset-4 hover:underline px-1",
        glass:
          "tone-glass-lens tone-pressable text-[var(--tone-ink)] hover:border-[var(--tone-border-hover)]",
      };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isDisabled) {
      e.preventDefault();
      return;
    }
    if (sound) {
      if (resolvedVariant === "primary" || resolvedVariant === "accent") {
        triggerToneSound("tick");
      } else if (resolvedVariant === "destructive" || resolvedVariant === "soft-danger") {
        triggerToneSound("pop");
      }
    }
    onClick?.(e);
  };

  const mergedClassName = toneCn(
    "tone-focus relative inline-flex items-center justify-center border font-medium whitespace-nowrap select-none transition-[background-color,border-color,color,box-shadow,transform] duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)]",
    isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
    sizeClass[size],
    variantClass[resolvedVariant],
    className
  );

  const mergedStyle: React.CSSProperties = {
    fontFamily: "var(--tone-font-sans)",
    ...style,
  };

  const renderedChildren =
    swapKey !== undefined ? <ToneGlassSwap swapKey={swapKey}>{children}</ToneGlassSwap> : children;

  const content = (
    <>
      {loading && (
        <Loader2
          size={size === "xs" ? 12 : 14}
          strokeWidth={1.5}
          absoluteStrokeWidth
          className="tone-spinner shrink-0"
          aria-hidden="true"
        />
      )}
      {renderedChildren}
    </>
  );

  if (render && React.isValidElement(render)) {
    const renderProps = render.props as Record<string, unknown>;
    const resolvedChildren =
      renderProps.children !== undefined ? (renderProps.children as React.ReactNode) : content;
    return React.cloneElement(render, {
      ...rest,
      ref,
      "data-tone-variant": resolvedVariant,
      "aria-busy": loading || undefined,
      "aria-disabled": isDisabled || undefined,
      style: { ...mergedStyle, ...(renderProps.style as React.CSSProperties | undefined) },
      className: toneCn(mergedClassName, renderProps.className as string | undefined),
      onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
        handleClick(e);
        if (typeof renderProps.onClick === "function") {
          (renderProps.onClick as (ev: React.MouseEvent<HTMLButtonElement>) => void)(e);
        }
      },
      onPointerMove: (e: React.PointerEvent<HTMLButtonElement>) => {
        onPointerMove?.(e);
        if (typeof renderProps.onPointerMove === "function") {
          (renderProps.onPointerMove as (ev: React.PointerEvent<HTMLButtonElement>) => void)(e);
        }
      },
      onPointerDown: (e: React.PointerEvent<HTMLButtonElement>) => {
        onPointerDown?.(e);
        if (typeof renderProps.onPointerDown === "function") {
          (renderProps.onPointerDown as (ev: React.PointerEvent<HTMLButtonElement>) => void)(e);
        }
      },
      onPointerUp: (e: React.PointerEvent<HTMLButtonElement>) => {
        onPointerUp?.(e);
        if (typeof renderProps.onPointerUp === "function") {
          (renderProps.onPointerUp as (ev: React.PointerEvent<HTMLButtonElement>) => void)(e);
        }
      },
      onPointerCancel: (e: React.PointerEvent<HTMLButtonElement>) => {
        onPointerCancel?.(e);
        if (typeof renderProps.onPointerCancel === "function") {
          (renderProps.onPointerCancel as (ev: React.PointerEvent<HTMLButtonElement>) => void)(e);
        }
      },
      onPointerLeave: (e: React.PointerEvent<HTMLButtonElement>) => {
        onPointerLeave?.(e);
        if (typeof renderProps.onPointerLeave === "function") {
          (renderProps.onPointerLeave as (ev: React.PointerEvent<HTMLButtonElement>) => void)(e);
        }
      },
      onKeyDown: (e: React.KeyboardEvent<HTMLButtonElement>) => {
        onKeyDown?.(e);
        if (typeof renderProps.onKeyDown === "function") {
          (renderProps.onKeyDown as (ev: React.KeyboardEvent<HTMLButtonElement>) => void)(e);
        }
      },
      onKeyUp: (e: React.KeyboardEvent<HTMLButtonElement>) => {
        onKeyUp?.(e);
        if (typeof renderProps.onKeyUp === "function") {
          (renderProps.onKeyUp as (ev: React.KeyboardEvent<HTMLButtonElement>) => void)(e);
        }
      },
      onBlur: (e: React.FocusEvent<HTMLButtonElement>) => {
        onBlur?.(e);
        if (typeof renderProps.onBlur === "function") {
          (renderProps.onBlur as (ev: React.FocusEvent<HTMLButtonElement>) => void)(e);
        }
      },
      children: resolvedChildren,
    });
  }

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      data-tone-variant={resolvedVariant}
      aria-busy={loading || undefined}
      onClick={handleClick}
      onPointerMove={onPointerMove}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
      onPointerLeave={onPointerLeave}
      onKeyDown={onKeyDown}
      onKeyUp={onKeyUp}
      onBlur={onBlur}
      style={mergedStyle}
      className={mergedClassName}
      {...rest}
    >
      {content}
    </button>
  );
});

ToneButton.displayName = "ToneButton";

export const Button = ToneButton;
export type ButtonVariant = ToneButtonVariant;
export type ButtonSize = ToneButtonSize;
export type ButtonProps = ToneButtonProps;
