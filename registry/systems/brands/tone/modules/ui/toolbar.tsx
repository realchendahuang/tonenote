"use client";

import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar";
import * as React from "react";
import { toneCn } from "../cn";
import { ToneGlass } from "../glass";

export interface ToneToolbarProps {
  orientation?: "horizontal" | "vertical";
  disabled?: boolean;
  loopFocus?: boolean;
  ariaLabel?: string;
  surface?: "solid" | "glass";
  frost?: number;
  glassTone?: "auto" | "light" | "dark";
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

/**
 * Keyboard-roving action toolbar backed by `@base-ui/react/toolbar` with solid or optical Liquid Glass chrome.
 */
export const ToneToolbar = React.forwardRef<HTMLDivElement, ToneToolbarProps>(function ToneToolbar(
  {
    orientation = "horizontal",
    disabled = false,
    loopFocus = true,
    ariaLabel = "Toolbar",
    surface = "solid",
    frost,
    glassTone = "auto",
    className = "",
    style,
    children,
  },
  ref
) {
  if (surface === "glass") {
    return (
      <ToneGlass
        variant="regular"
        rounded="lg"
        interactive={!disabled}
        frost={frost}
        tone={glassTone}
        style={style}
        className={toneCn("inline-flex p-1", disabled && "opacity-50", className)}
      >
        <BaseToolbar.Root
          ref={ref}
          orientation={orientation}
          disabled={disabled}
          loopFocus={loopFocus}
          aria-label={ariaLabel}
          style={{ fontFamily: "var(--tone-font-sans)" }}
          className={toneCn(
            "inline-flex items-center gap-1",
            orientation === "vertical" ? "flex-col items-stretch" : "flex-row flex-wrap"
          )}
        >
          {children}
        </BaseToolbar.Root>
      </ToneGlass>
    );
  }

  return (
    <BaseToolbar.Root
      ref={ref}
      orientation={orientation}
      disabled={disabled}
      loopFocus={loopFocus}
      aria-label={ariaLabel}
      style={{ fontFamily: "var(--tone-font-sans)", ...style }}
      className={toneCn(
        "inline-flex items-center gap-1 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1 shadow-[var(--tone-shadow-xs)]",
        orientation === "vertical" ? "flex-col items-stretch" : "flex-row flex-wrap",
        disabled && "opacity-50",
        className
      )}
    >
      {children}
    </BaseToolbar.Root>
  );
});

ToneToolbar.displayName = "ToneToolbar";

export interface ToneToolbarButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  size?: "sm" | "md" | "icon";
}

export const ToneToolbarButton = React.forwardRef<HTMLButtonElement, ToneToolbarButtonProps>(
  function ToneToolbarButton(
    { active = false, size = "sm", disabled = false, className = "", children, ...rest },
    ref
  ) {
    const sizeClass =
      size === "icon"
        ? "h-7 w-7 p-0"
        : size === "md"
          ? "h-8 px-2.5 text-[length:var(--tone-text-caption)]"
          : "h-7 px-2 text-[length:var(--tone-text-xs)]";

    return (
      <BaseToolbar.Button
        ref={ref}
        disabled={disabled}
        data-active={active ? "true" : undefined}
        className={toneCn(
          "tone-pressable tone-focus inline-flex items-center justify-center gap-1.5 rounded-[var(--tone-radius-sm)] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)] select-none",
          active
            ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-xs)]"
            : "bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
          sizeClass,
          className
        )}
        {...rest}
      >
        {children}
      </BaseToolbar.Button>
    );
  }
);

ToneToolbarButton.displayName = "ToneToolbarButton";

export interface ToneToolbarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  disabled?: boolean;
}

export const ToneToolbarGroup = React.forwardRef<HTMLDivElement, ToneToolbarGroupProps>(
  function ToneToolbarGroup({ disabled = false, className = "", children, ...rest }, ref) {
    return (
      <BaseToolbar.Group
        ref={ref}
        disabled={disabled}
        className={toneCn("inline-flex items-center gap-0.5", className)}
        {...rest}
      >
        {children}
      </BaseToolbar.Group>
    );
  }
);

ToneToolbarGroup.displayName = "ToneToolbarGroup";

export const ToneToolbarSeparator = React.forwardRef<
  HTMLDivElement,
  { orientation?: "horizontal" | "vertical"; className?: string }
>(function ToneToolbarSeparator({ orientation = "vertical", className = "" }, ref) {
  return (
    <BaseToolbar.Separator
      ref={ref}
      orientation={orientation}
      className={toneCn(
        "shrink-0 bg-[var(--tone-border)]",
        orientation === "vertical" ? "mx-1 h-4 w-px" : "my-1 h-px w-full",
        className
      )}
    />
  );
});

ToneToolbarSeparator.displayName = "ToneToolbarSeparator";

export const ToneToolbarLink = React.forwardRef<
  HTMLAnchorElement,
  React.AnchorHTMLAttributes<HTMLAnchorElement>
>(function ToneToolbarLink({ className = "", children, ...rest }, ref) {
  return (
    <BaseToolbar.Link
      ref={ref}
      className={toneCn(
        "tone-focus inline-flex h-7 items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-2 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
        className
      )}
      {...rest}
    >
      {children}
    </BaseToolbar.Link>
  );
});

ToneToolbarLink.displayName = "ToneToolbarLink";

export const Toolbar = ToneToolbar;
export const ToolbarButton = ToneToolbarButton;
export const ToolbarGroup = ToneToolbarGroup;
export const ToolbarSeparator = ToneToolbarSeparator;
export const ToolbarLink = ToneToolbarLink;
export type ToolbarProps = ToneToolbarProps;
