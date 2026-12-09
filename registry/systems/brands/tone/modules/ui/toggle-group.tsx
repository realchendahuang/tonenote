"use client";

import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import * as React from "react";
import { toneCn } from "../cn";
import { triggerToneSound } from "../format";
import { triggerToneHaptic } from "../portal";

export interface ToneToggleGroupOption<T extends string = string> {
  value: T;
  label?: React.ReactNode;
  icon?: React.ReactNode;
  ariaLabel?: string;
  disabled?: boolean;
}

export interface ToneToggleGroupProps<T extends string = string> {
  items?: ReadonlyArray<ToneToggleGroupOption<T>>;
  value?: ReadonlyArray<T>;
  defaultValue?: ReadonlyArray<T>;
  onValueChange?: (value: T[]) => void;
  multiple?: boolean;
  orientation?: "horizontal" | "vertical";
  appearance?: "surface" | "solid";
  size?: "sm" | "md";
  sound?: boolean;
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Single or multi-selection tactile keycap toggle group powered by `@base-ui/react/toggle-group`.
 * Visually distinct from `ToneSegmentedControl` (independent pressable keycaps vs sliding lens).
 */
export function ToneToggleGroup<T extends string = string>({
  items,
  value,
  defaultValue,
  onValueChange,
  multiple = false,
  orientation = "horizontal",
  appearance = "surface",
  size = "sm",
  sound = true,
  disabled = false,
  ariaLabel = "Toggle group",
  className = "",
  children,
}: ToneToggleGroupProps<T>) {
  const isSolid = appearance === "solid";
  const itemSizeClass =
    size === "sm"
      ? "h-[calc(var(--tone-control-h-sm)-8px)] px-2.5 text-[length:var(--tone-text-xs)]"
      : "h-[calc(var(--tone-control-h-md)-8px)] px-3 text-[length:var(--tone-text-caption)]";

  return (
    <BaseToggleGroup
      value={value}
      defaultValue={defaultValue}
      multiple={multiple}
      orientation={orientation}
      disabled={disabled}
      aria-label={ariaLabel}
      onValueChange={(next) => {
        triggerToneHaptic("selection");
        if (sound) triggerToneSound("tick");
        onValueChange?.(next as T[]);
      }}
      style={{ fontFamily: "var(--tone-font-sans)" }}
      className={toneCn(
        "inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] bg-black/[0.06] p-1 dark:bg-white/[0.07]",
        orientation === "vertical" ? "flex-col items-stretch" : "flex-row",
        disabled && "opacity-50",
        className
      )}
    >
      {items
        ? items.map((item) => (
            <BaseToggle
              key={item.value}
              value={item.value}
              disabled={Boolean(disabled || item.disabled)}
              aria-label={item.ariaLabel}
              className={toneCn(
                "tone-pressable tone-focus inline-flex items-center justify-center gap-1.5 rounded-[var(--tone-radius-sm)] border font-medium whitespace-nowrap transition-[background-color,border-color,color,box-shadow] duration-[var(--tone-dur-micro)] select-none",
                isSolid
                  ? "border-transparent bg-transparent text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)] data-[pressed]:border-transparent data-[pressed]:bg-[var(--tone-primary)] data-[pressed]:text-[var(--tone-ink-on-primary)]"
                  : "border-transparent bg-transparent text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)] data-[pressed]:border-transparent data-[pressed]:bg-[var(--tone-bg-surface)] data-[pressed]:text-[var(--tone-ink)] data-[pressed]:shadow-[0_1px_3px_rgba(0,0,0,0.12)]",
                item.disabled || disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
                itemSizeClass
              )}
            >
              {item.icon && <span className="inline-flex shrink-0">{item.icon}</span>}
              {item.label !== undefined && <span>{item.label}</span>}
            </BaseToggle>
          ))
        : children}
    </BaseToggleGroup>
  );
}

export const ToggleGroup = ToneToggleGroup;
export type ToggleGroupOption<T extends string = string> = ToneToggleGroupOption<T>;
export type ToggleGroupProps<T extends string = string> = ToneToggleGroupProps<T>;
