"use client";

import { Loader2 } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { triggerToneSound } from "../format";
import { ToneGlassSwap, useToneGlassContext } from "../glass";
import { ToneLiquidLayer, type ToneLiquidPreset } from "../glass-liquid";

export interface ToneButtonGroupContextValue {
  attached: boolean;
  orientation: "horizontal" | "vertical";
  cohesion?: boolean;
}

export const ToneButtonGroupContext = React.createContext<ToneButtonGroupContextValue | null>(null);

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
  /** Optional key that animates label transitions with `ToneGlassSwap`. */
  swapKey?: string | number;
  /** Optional bounded backdrop element ref for WebGL2 clear-glass refraction. */
  backdropRef?: React.RefObject<HTMLElement | null>;
  /** Opt-in SDF liquid bridge fusion between adjacent buttons (default `false`). */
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
    backdropRef,
    cohesion: cohesionProp,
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
  const glassCtx = useToneGlassContext();
  const groupCtx = React.useContext(ToneButtonGroupContext);
  const inAttachedGroup = Boolean(groupCtx?.attached);
  const effectiveCohesion = cohesionProp ?? Boolean(groupCtx?.cohesion);
  const isDisabled = disabled || loading;
  const resolvedVariant =
    variant === "seal" ? "primary" : variant === "danger" ? "destructive" : variant;
  const isFloatingSecondary =
    glassCtx.isInsideFloating &&
    (resolvedVariant === "secondary" || resolvedVariant === "outline");
  const liquidPreset: ToneLiquidPreset | null =
    inAttachedGroup || resolvedVariant === "ghost" || resolvedVariant === "link"
      ? null
      : isFloatingSecondary
        ? "tinted"
        : resolvedVariant === "glass" ||
            resolvedVariant === "outline" ||
            resolvedVariant === "secondary"
          ? "clear"
          : "tinted";
  const useLiquid = liquidPreset !== null;

  const sizeClass: Record<ToneButtonSize, string> = inAttachedGroup
    ? {
        xs: "h-[calc(var(--tone-control-h-sm)-8px)] px-2.5 text-[length:var(--tone-text-xs)] gap-1 rounded-full",
        sm: "h-[calc(var(--tone-control-h-sm)-6px)] px-3 text-[length:var(--tone-text-sm)] gap-1.5 rounded-full",
        md: "h-[calc(var(--tone-control-h-md)-6px)] px-3.5 text-[length:var(--tone-text-caption)] gap-1.5 rounded-full",
        lg: "h-[calc(var(--tone-control-h-lg)-6px)] px-4.5 text-[length:var(--tone-text-base)] gap-2 rounded-full",
        icon: "h-[calc(var(--tone-control-h-md)-6px)] w-[calc(var(--tone-control-h-md)-6px)] p-0 rounded-full",
        "icon-sm":
          "h-[calc(var(--tone-control-h-sm)-6px)] w-[calc(var(--tone-control-h-sm)-6px)] p-0 rounded-full",
        "icon-lg":
          "h-[calc(var(--tone-control-h-lg)-6px)] w-[calc(var(--tone-control-h-lg)-6px)] p-0 rounded-full",
      }
    : {
        xs: "h-[calc(var(--tone-control-h-sm)-4px)] px-2.5 text-[length:var(--tone-text-xs)] gap-1 rounded-full",
        sm: "h-[var(--tone-control-h-sm)] px-3.5 text-[length:var(--tone-text-sm)] gap-1.5 rounded-full",
        md: "h-[var(--tone-control-h-md)] px-4 text-[length:var(--tone-text-caption)] gap-1.5 rounded-full",
        lg: "h-[var(--tone-control-h-lg)] px-5 text-[length:var(--tone-text-base)] gap-2 rounded-full",
        icon: "h-[var(--tone-control-h-md)] w-[var(--tone-control-h-md)] p-0 rounded-full",
        "icon-sm":
          "h-[var(--tone-control-h-sm)] w-[var(--tone-control-h-sm)] p-0 rounded-full",
        "icon-lg":
          "h-[var(--tone-control-h-lg)] w-[var(--tone-control-h-lg)] p-0 rounded-full",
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
  > = inAttachedGroup
    ? {
        primary:
          "border-transparent bg-black/[0.09] text-[var(--tone-ink)] font-semibold hover:bg-black/[0.13] dark:bg-white/[0.16] dark:hover:bg-white/[0.22]",
        secondary:
          "border-transparent bg-transparent text-[var(--tone-ink-secondary)] hover:bg-black/[0.06] hover:text-[var(--tone-ink)] dark:hover:bg-white/[0.1]",
        outline:
          "border-transparent bg-transparent text-[var(--tone-ink-secondary)] hover:bg-black/[0.06] hover:text-[var(--tone-ink)] dark:hover:bg-white/[0.1]",
        ghost:
          "border-transparent bg-transparent text-[var(--tone-ink-secondary)] hover:bg-black/[0.06] hover:text-[var(--tone-ink)] dark:hover:bg-white/[0.1]",
        soft:
          "border-transparent bg-black/[0.06] text-[var(--tone-ink)] hover:bg-black/[0.1] dark:bg-white/[0.1] dark:hover:bg-white/[0.15]",
        "soft-accent":
          "border-transparent bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]",
        "soft-danger":
          "border-transparent bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)]",
        destructive:
          "border-transparent bg-transparent text-[var(--tone-danger-ink)] hover:bg-[var(--tone-danger-soft)]",
        link: "border-transparent bg-transparent text-[var(--tone-accent-ink)] underline-offset-4 hover:underline px-1",
        glass:
          "border-transparent bg-transparent text-[var(--tone-ink)] hover:bg-black/[0.06] dark:hover:bg-white/[0.1]",
      }
    : {
        primary:
          "tone-glass-interactive border-transparent bg-[color-mix(in_srgb,var(--tone-primary)_94%,white_6%)] text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-sm)] hover:bg-[var(--tone-primary-hover)] active:bg-[var(--tone-primary-active)]",
        secondary: isFloatingSecondary
          ? "tone-glass-interactive border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
          : "tone-glass-lens tone-glass-interactive text-[var(--tone-ink)]",
        outline: isFloatingSecondary
          ? "tone-glass-interactive border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
          : "tone-glass-lens tone-glass-interactive text-[var(--tone-ink)]",
        ghost:
          "tone-pressable bg-transparent text-[var(--tone-ink-secondary)] border-transparent hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
        soft:
          "tone-glass-interactive border-transparent bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]",
        "soft-accent":
          "tone-glass-interactive border-transparent bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)] hover:bg-[color-mix(in_srgb,var(--tone-accent-soft)_88%,var(--tone-accent)_12%)]",
        "soft-danger":
          "tone-glass-interactive border-transparent bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)] hover:bg-[color-mix(in_srgb,var(--tone-danger-soft)_88%,var(--tone-danger)_12%)]",
        destructive:
          "tone-glass-interactive border-transparent bg-[var(--tone-danger-solid)] text-[var(--tone-ink-on-danger)] shadow-[var(--tone-shadow-sm)] hover:bg-[color-mix(in_srgb,var(--tone-danger-solid)_92%,black_8%)] active:bg-[color-mix(in_srgb,var(--tone-danger-solid)_82%,black_18%)]",
        link: "bg-transparent text-[var(--tone-accent-ink)] border-transparent underline-offset-4 hover:underline px-1",
        glass: "tone-glass-lens tone-glass-btn tone-glass-interactive text-[var(--tone-ink)]",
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
    "tone-focus relative inline-flex items-center justify-center overflow-visible border font-medium whitespace-nowrap select-none",
    useLiquid || inAttachedGroup ? "transition-colors duration-[var(--tone-dur-micro)]" : "",
    isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
    sizeClass[size],
    variantClass[resolvedVariant],
    className
  );

  const mergedStyle: React.CSSProperties = {
    fontFamily: "var(--tone-font-sans)",
    ...style,
  };

  const liquidLayer = useLiquid ? (
    <ToneLiquidLayer
      preset={liquidPreset}
      disabled={isDisabled}
      cohesion={effectiveCohesion}
      backdropRef={backdropRef}
      allowNested={true}
    />
  ) : null;

  const renderedChildren =
    swapKey !== undefined ? <ToneGlassSwap swapKey={swapKey}>{children}</ToneGlassSwap> : children;

  const content = (
    <>
      {liquidLayer}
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
      renderProps.children !== undefined ? (
        useLiquid ? (
          <>
            {liquidLayer}
            {renderProps.children as React.ReactNode}
          </>
        ) : (
          renderProps.children
        )
      ) : (
        content
      );
    return React.cloneElement(render, {
      ...rest,
      ref,
      "data-tone-variant": resolvedVariant,
      "data-tone-glass-host": useLiquid ? "" : undefined,
      "data-tone-glass-tier": useLiquid ? "lens" : undefined,
      "data-tone-glass-item": inAttachedGroup ? "" : undefined,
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
      data-tone-glass-host={useLiquid ? "" : undefined}
      data-tone-glass-tier={useLiquid ? "lens" : undefined}
      data-tone-glass-item={inAttachedGroup ? "" : undefined}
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
