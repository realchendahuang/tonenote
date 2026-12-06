"use client";

import { Loader2 } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { triggerToneSound } from "../format";
import { ToneGlassSurfaceContext, useToneGlassGlint } from "../glass";

export type ToneButtonVariant =
  | "primary"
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
  /** Play opt-in micro-acoustic cue when `ToneSoundProvider` is enabled (default `true` for primary/destructive). */
  sound?: boolean;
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
    render,
    type = "button",
    className = "",
    style,
    onClick,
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
    xs: "h-[calc(var(--tone-control-h-sm)-4px)] px-2 text-[length:var(--tone-text-xs)] gap-1 rounded-[var(--tone-radius-sm)]",
    sm: "h-[var(--tone-control-h-sm)] px-3 text-[length:var(--tone-text-sm)] gap-1.5 rounded-[var(--tone-radius-sm)]",
    md: "h-[var(--tone-control-h-md)] px-3.5 text-[length:var(--tone-text-caption)] gap-1.5 rounded-[var(--tone-radius-md)]",
    lg: "h-[var(--tone-control-h-lg)] px-5 text-[length:var(--tone-text-base)] gap-2 rounded-[var(--tone-radius-md)]",
    icon: "h-[var(--tone-control-h-md)] w-[var(--tone-control-h-md)] p-0 rounded-[var(--tone-radius-md)]",
    "icon-sm":
      "h-[var(--tone-control-h-sm)] w-[var(--tone-control-h-sm)] p-0 rounded-[var(--tone-radius-sm)]",
    "icon-lg":
      "h-[var(--tone-control-h-lg)] w-[var(--tone-control-h-lg)] p-0 rounded-[var(--tone-radius-md)]",
  };

  const variantClass: Record<
    | "primary"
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
  > = {
    primary:
      "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] border-transparent shadow-[var(--tone-bevel-primary)] hover:bg-[var(--tone-primary-hover)] hover:shadow-[var(--tone-bevel-primary),var(--tone-shadow-sm)] active:bg-[var(--tone-primary-active)] active:shadow-[var(--tone-bevel-pressed)]",
    secondary:
      "bg-[var(--tone-secondary)] text-[var(--tone-ink-on-secondary)] border-transparent hover:bg-[var(--tone-secondary-hover)]",
    outline:
      "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] border-[var(--tone-border-control)] shadow-[var(--tone-shadow-xs)] hover:bg-[var(--tone-bg-hover)] hover:border-[var(--tone-border-hover)]",
    ghost:
      "bg-transparent text-[var(--tone-ink-secondary)] border-transparent hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
    soft:
      "bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)] border-[var(--tone-border-subtle)] hover:bg-[var(--tone-bg-hover)] hover:border-[var(--tone-border)]",
    "soft-accent":
      "bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)] border-[var(--tone-accent-border)] hover:bg-[color-mix(in_srgb,var(--tone-accent-soft)_85%,var(--tone-accent)_15%)]",
    "soft-danger":
      "bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)] border-[var(--tone-danger-border)] hover:bg-[color-mix(in_srgb,var(--tone-danger-soft)_85%,var(--tone-danger)_15%)]",
    destructive:
      "bg-[var(--tone-danger-solid)] text-[var(--tone-ink-on-danger)] border-transparent shadow-[var(--tone-shadow-xs)] hover:bg-[var(--tone-danger-solid-hover,color-mix(in_srgb,var(--tone-danger-solid)_88%,black))] active:bg-[color-mix(in_srgb,var(--tone-danger-solid)_78%,black)]",
    link: "bg-transparent text-[var(--tone-accent-ink)] border-transparent underline-offset-4 hover:underline px-1",
    glass: insideGlass ? "tone-glass-btn" : "tone-glass-btn tone-glass-interactive",
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isDisabled) {
      e.preventDefault();
      return;
    }
    if (sound) {
      if (resolvedVariant === "primary") {
        triggerToneSound("tick");
      } else if (resolvedVariant === "destructive" || resolvedVariant === "soft-danger") {
        triggerToneSound("pop");
      }
    }
    onClick?.(e);
  };

  const mergedClassName = toneCn(
    "tone-pressable tone-focus inline-flex items-center justify-center border font-medium whitespace-nowrap select-none",
    isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
    sizeClass[size],
    variantClass[resolvedVariant],
    className
  );

  const mergedStyle: React.CSSProperties = {
    fontFamily: "var(--tone-font-sans)",
    ...style,
  };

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
      {children}
    </>
  );

  if (render && React.isValidElement(render)) {
    const renderProps = render.props as Record<string, unknown>;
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
        if (isGlass) glint.onPointerMove(e);
        onPointerMove?.(e);
        if (typeof renderProps.onPointerMove === "function") {
          (renderProps.onPointerMove as (ev: React.PointerEvent<HTMLButtonElement>) => void)(e);
        }
      },
      onPointerLeave: (e: React.PointerEvent<HTMLButtonElement>) => {
        if (isGlass) glint.onPointerLeave(e);
        onPointerLeave?.(e);
        if (typeof renderProps.onPointerLeave === "function") {
          (renderProps.onPointerLeave as (ev: React.PointerEvent<HTMLButtonElement>) => void)(e);
        }
      },
      children: renderProps.children !== undefined ? renderProps.children : content,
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
      onPointerMove={(e) => {
        if (isGlass) glint.onPointerMove(e);
        onPointerMove?.(e);
      }}
      onPointerLeave={(e) => {
        if (isGlass) glint.onPointerLeave(e);
        onPointerLeave?.(e);
      }}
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
