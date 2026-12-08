"use client";

import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { triggerToneSound } from "../format";
import { ToneLiquidLens } from "../glass-liquid";
import { TONE_REDUCED_TRANSITION, TONE_SPRING_SNAPPY } from "../motion-tokens";
import { triggerToneHaptic, useReducedMotion } from "../portal";

export interface ToneTabItem<T extends string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  disabled?: boolean;
}

export interface ToneTabPanelProps {
  value: string;
  keepMounted?: boolean;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Accessible tab panel wired to `@base-ui/react/tabs` (`role="tabpanel"`, `aria-labelledby`).
 * Place inside `<ToneTabs>` as children for full tab-to-panel ARIA linkage.
 */
export function ToneTabPanel({
  value,
  keepMounted = false,
  className = "",
  children,
}: ToneTabPanelProps) {
  return (
    <BaseTabs.Panel
      value={value}
      keepMounted={keepMounted}
      className={toneCn("tone-focus min-w-0 flex-1 outline-none", className)}
    >
      {children}
    </BaseTabs.Panel>
  );
}

export function ToneTabs<T extends string>({
  items,
  value: controlledValue,
  defaultValue,
  onChange,
  variant = "segmented",
  appearance = "surface",
  orientation = "horizontal",
  size = "sm",
  sound = true,
  ariaLabel = "Tabs",
  className = "",
  rootClassName = "",
  children,
}: {
  items: ReadonlyArray<ToneTabItem<T>>;
  value?: T;
  defaultValue?: T;
  onChange?: (val: T) => void;
  variant?: "segmented" | "underline" | "pill";
  appearance?: "surface" | "solid";
  orientation?: "horizontal" | "vertical";
  size?: "sm" | "md";
  sound?: boolean;
  ariaLabel?: string;
  className?: string;
  rootClassName?: string;
  children?: React.ReactNode;
}) {
  const tabId = React.useId();
  const reduced = useReducedMotion();
  const springTx = reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY;
  const isVertical = orientation === "vertical";
  const [hoveredVal, setHoveredVal] = React.useState<string | null>(null);
  const [uncontrolledValue, setUncontrolledValue] = React.useState<T | undefined>(
    () => defaultValue ?? items[0]?.value
  );
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : (uncontrolledValue ?? items[0]?.value);

  const handleSelect = (next: T) => {
    if (next !== value) {
      triggerToneHaptic("selection");
      if (sound) triggerToneSound("tick");
    }
    if (!isControlled) setUncontrolledValue(next);
    onChange?.(next);
  };

  const hasChildren = React.Children.count(children) > 0;
  const rootLayoutClass = toneCn(
    hasChildren && (isVertical ? "flex flex-col gap-4 sm:flex-row sm:items-start" : "flex flex-col gap-3"),
    rootClassName
  );

  if (variant === "underline") {
    return (
      <LayoutGroup id={tabId}>
        <BaseTabs.Root
          value={value}
          orientation={orientation}
          onValueChange={(next) => {
            if (typeof next === "string") handleSelect(next as T);
          }}
          className={rootLayoutClass || undefined}
        >
          <BaseTabs.List
            aria-label={ariaLabel}
            onMouseLeave={() => setHoveredVal(null)}
            className={toneCn(
              "tone-no-scrollbar relative flex gap-1",
              isVertical
                ? "shrink-0 flex-col items-stretch border-r border-[var(--tone-border)] pr-1"
                : "items-center overflow-x-auto border-b border-[var(--tone-border)]",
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
                    isVertical && "justify-between text-left",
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
                      transition={springTx}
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
                      <span className="tone-tabular rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)]">
                        {item.badge}
                      </span>
                    )}
                  </span>
                  {active && (
                    <motion.span
                      layoutId={`${tabId}-underline`}
                      transition={springTx}
                      className={toneCn(
                        "pointer-events-none absolute rounded-full bg-[var(--tone-primary)] shadow-[0_0_8px_color-mix(in_srgb,var(--tone-primary)_35%,transparent)]",
                        isVertical
                          ? "top-1.5 right-[-5px] bottom-1.5 w-[2px]"
                          : "right-1 bottom-0 left-1 h-[2px]"
                      )}
                    />
                  )}
                </BaseTabs.Tab>
              );
            })}
          </BaseTabs.List>
          {children}
        </BaseTabs.Root>
      </LayoutGroup>
    );
  }

  const isSolid = appearance === "solid";
  const padClass =
    size === "sm"
      ? "h-[calc(var(--tone-control-h-sm)-8px)] px-3 text-[length:var(--tone-text-sm)]"
      : "h-[calc(var(--tone-control-h-md)-8px)] px-3.5 text-[length:var(--tone-text-caption)]";

  return (
    <LayoutGroup id={tabId}>
      <BaseTabs.Root
        value={value}
        orientation={orientation}
        onValueChange={(next) => {
          if (typeof next === "string") {
            handleSelect(next as T);
          }
        }}
        className={rootLayoutClass || undefined}
      >
        <BaseTabs.List
          aria-label={ariaLabel}
          data-glass-host=""
          data-tone-glass-host=""
          onMouseLeave={() => setHoveredVal(null)}
          style={{ fontFamily: "var(--tone-font-sans)" }}
          className={toneCn(
            "relative isolate inline-flex max-w-full gap-0.5 overflow-visible bg-black/[0.055] p-1 select-none dark:bg-white/[0.08]",
            isVertical
              ? "shrink-0 flex-col items-stretch rounded-[16px]"
              : "items-center rounded-full",
            className
          )}
        >
          {!isVertical && <ToneLiquidLens value={value ?? ""} disabled={reduced} />}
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
                  "tone-focus relative inline-flex items-center gap-1.5 font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                  isVertical ? "justify-between rounded-[11px] text-left" : "justify-center rounded-full",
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
                    transition={springTx}
                    className={toneCn(
                      "pointer-events-none absolute inset-0 bg-black/[0.04] dark:bg-white/[0.05]",
                      isVertical ? "rounded-[11px]" : "rounded-full"
                    )}
                  />
                )}
                {active && (
                  <span
                    data-glass-highlight=""
                    data-tone-glass-highlight=""
                    aria-hidden="true"
                    className={toneCn(
                      "pointer-events-none absolute inset-0 transition-opacity duration-100 [[data-glass-moving]_&]:opacity-0 [[data-tone-lens-moving='true']_&]:opacity-0",
                      isSolid
                        ? "bg-[var(--tone-primary)] shadow-[var(--tone-shadow-xs)]"
                        : "tone-glass-pill-active bg-white dark:bg-neutral-700",
                      isVertical ? "rounded-[11px]" : "rounded-full"
                    )}
                  />
                )}
                <span className="relative z-20 inline-flex items-center gap-1.5">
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
        {children}
      </BaseTabs.Root>
    </LayoutGroup>
  );
}

export const Tabs = ToneTabs;
export const TabPanel = ToneTabPanel;
export type TabItem<T extends string> = ToneTabItem<T>;
export type TabPanelProps = ToneTabPanelProps;
