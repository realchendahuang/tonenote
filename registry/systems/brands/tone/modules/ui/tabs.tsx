"use client";

import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { triggerToneHaptic } from "../portal";

export interface ToneTabItem<T extends string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  disabled?: boolean;
}

export function ToneTabs<T extends string>({
  items,
  value: controlledValue,
  defaultValue,
  onChange,
  variant = "segmented",
  appearance = "surface",
  size = "sm",
  ariaLabel = "Tabs",
  className = "",
}: {
  items: ReadonlyArray<ToneTabItem<T>>;
  value?: T;
  defaultValue?: T;
  onChange?: (val: T) => void;
  variant?: "segmented" | "underline" | "pill";
  appearance?: "surface" | "solid";
  size?: "sm" | "md";
  ariaLabel?: string;
  className?: string;
}) {
  const tabId = React.useId();
  const [hoveredVal, setHoveredVal] = React.useState<string | null>(null);
  const [uncontrolledValue, setUncontrolledValue] = React.useState<T | undefined>(
    () => defaultValue ?? items[0]?.value
  );
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : (uncontrolledValue ?? items[0]?.value);

  const handleSelect = (next: T) => {
    if (!isControlled) setUncontrolledValue(next);
    onChange?.(next);
  };

  if (variant === "underline") {
    return (
      <LayoutGroup id={tabId}>
        <BaseTabs.Root
          value={value}
          onValueChange={(next) => {
            if (typeof next === "string") handleSelect(next as T);
          }}
        >
          <BaseTabs.List
            aria-label={ariaLabel}
            onMouseLeave={() => setHoveredVal(null)}
            className={toneCn(
              "tone-no-scrollbar relative flex items-center gap-1 overflow-x-auto border-b border-[var(--tone-border)]",
              className
            )}
          >
            {items.map((item) => {
              const active = item.value === value;
              const hovered = hoveredVal === item.value && !item.disabled;
              return (
                <BaseTabs.Tab
                  key={item.value}
                  value={item.value}
                  disabled={item.disabled}
                  onMouseEnter={() => {
                    if (!item.disabled) setHoveredVal(item.value);
                  }}
                  className={toneCn(
                    "tone-focus relative inline-flex items-center gap-1.5 px-3 py-2 font-medium whitespace-nowrap transition-colors",
                    size === "sm"
                      ? "text-[length:var(--tone-text-sm)]"
                      : "text-[length:var(--tone-text-caption)]",
                    active
                      ? "text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]",
                    item.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
                  )}
                >
                  {hovered && (
                    <motion.span
                      layoutId={`${tabId}-hover`}
                      transition={{
                        type: "spring" as const,
                        stiffness: 520,
                        damping: 32,
                        mass: 0.85,
                      }}
                      className="pointer-events-none absolute inset-x-0.5 inset-y-1 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-hover)]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {item.icon}
                    <span className="inline-grid">
                      <span
                        aria-hidden="true"
                        className="invisible col-start-1 row-start-1 font-semibold select-none"
                      >
                        {item.label}
                      </span>
                      <span
                        className={toneCn(
                          "col-start-1 row-start-1",
                          active ? "font-semibold" : "font-medium"
                        )}
                      >
                        {item.label}
                      </span>
                    </span>
                    {item.badge !== undefined && (
                      <span className="tone-tabular rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)]">
                        {item.badge}
                      </span>
                    )}
                  </span>
                  {active && (
                    <motion.span
                      layoutId={`${tabId}-underline`}
                      transition={{
                        type: "spring" as const,
                        stiffness: 520,
                        damping: 32,
                        mass: 0.85,
                      }}
                      className="pointer-events-none absolute right-1 bottom-0 left-1 h-[2px] rounded-full bg-[var(--tone-primary)]"
                    />
                  )}
                </BaseTabs.Tab>
              );
            })}
          </BaseTabs.List>
        </BaseTabs.Root>
      </LayoutGroup>
    );
  }

  const isPill = variant === "pill";
  const isSolid = appearance === "solid";
  const padClass =
    size === "sm"
      ? "h-[calc(var(--tone-control-h-sm)-8px)] px-2.5 text-[length:var(--tone-text-sm)]"
      : "h-[calc(var(--tone-control-h-md)-8px)] px-3 text-[length:var(--tone-text-caption)]";

  return (
    <LayoutGroup id={tabId}>
      <BaseTabs.Root
        value={value}
        onValueChange={(next) => {
          if (typeof next === "string") {
            if (next !== value) triggerToneHaptic("selection");
            handleSelect(next as T);
          }
        }}
      >
        <BaseTabs.List
          aria-label={ariaLabel}
          onMouseLeave={() => setHoveredVal(null)}
          style={{ fontFamily: "var(--tone-font-sans)" }}
          className={toneCn(
            "tone-no-scrollbar relative inline-flex max-w-full items-center gap-0.5 overflow-x-auto border border-[var(--tone-border)] p-[3px]",
            isSolid ? "bg-[var(--tone-bg-surface)]" : "bg-[var(--tone-bg-recessed)]",
            isPill ? "rounded-[var(--tone-radius-pill)]" : "rounded-[var(--tone-radius-lg)]",
            className
          )}
        >
          {items.map((item) => {
            const active = item.value === value;
            const hovered = hoveredVal === item.value && !active && !item.disabled;
            return (
              <BaseTabs.Tab
                key={item.value}
                value={item.value}
                disabled={item.disabled}
                onMouseEnter={() => {
                  if (!item.disabled) setHoveredVal(item.value);
                }}
                className={toneCn(
                  "tone-pressable tone-focus relative inline-flex items-center justify-center gap-1.5 font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                  isPill ? "rounded-[var(--tone-radius-pill)]" : "rounded-[var(--tone-radius-sm)]",
                  active
                    ? isSolid
                      ? "text-[var(--tone-ink-on-primary)]"
                      : "text-[var(--tone-ink)]"
                    : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  item.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
                  padClass
                )}
              >
                {hovered && (
                  <motion.span
                    layoutId={`${tabId}-seg-hover`}
                    transition={{
                      type: "spring" as const,
                      stiffness: 520,
                      damping: 32,
                      mass: 0.85,
                    }}
                    className={toneCn(
                      "pointer-events-none absolute inset-0 bg-[var(--tone-bg-hover)]",
                      isPill ? "rounded-[var(--tone-radius-pill)]" : "rounded-[var(--tone-radius-sm)]"
                    )}
                  />
                )}
                {active && (
                  <motion.span
                    layoutId={`${tabId}-seg-active`}
                    transition={{
                      type: "spring" as const,
                      stiffness: 520,
                      damping: 32,
                      mass: 0.85,
                    }}
                    className={toneCn(
                      "pointer-events-none absolute inset-0 shadow-[var(--tone-shadow-xs)]",
                      isSolid
                        ? "bg-[var(--tone-primary)]"
                        : "border border-[var(--tone-border)] bg-[var(--tone-bg-elevated)]",
                      isPill ? "rounded-[var(--tone-radius-pill)]" : "rounded-[var(--tone-radius-sm)]"
                    )}
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  {item.icon}
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span className="tone-tabular text-[length:var(--tone-text-xs)] opacity-65">
                      {item.badge}
                    </span>
                  )}
                </span>
              </BaseTabs.Tab>
            );
          })}
        </BaseTabs.List>
      </BaseTabs.Root>
    </LayoutGroup>
  );
}

export const Tabs = ToneTabs;
export type TabItem<T extends string> = ToneTabItem<T>;
