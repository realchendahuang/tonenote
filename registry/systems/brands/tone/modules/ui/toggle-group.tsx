"use client";

import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { type ToneLocale, triggerToneSound } from "../format";
import {
  TONE_EASE_OUT,
  TONE_REDUCED_TRANSITION,
  TONE_SPRING_SNAPPY,
  TONE_SPRING_TACTILE,
} from "../motion-tokens";
import { triggerToneHaptic, useReducedMotion, useToneLocale } from "../portal";

export interface ToneToggleGroupOption<T extends string = string> {
  value: T;
  label?: React.ReactNode;
  icon?: React.ReactNode;
  ariaLabel?: string;
  disabled?: boolean;
}

export interface ToneToggleGroupProps<T extends string = string> {
  ref?: React.Ref<HTMLDivElement>;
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
  "aria-label"?: string;
  locale?: ToneLocale;
  className?: string;
  children?: React.ReactNode;
}

/**
 * Single or multi-selection tactile keycap toggle group powered by `@base-ui/react/toggle-group`.
 * Features a magnetic hover indicator, spring sliding pill in single-select mode,
 * and tactile pop-in keycaps in multi-select mode.
 */
export function ToneToggleGroup<T extends string = string>({
  ref,
  items,
  value: controlledValue,
  defaultValue,
  onValueChange,
  multiple = false,
  orientation = "horizontal",
  appearance = "surface",
  size = "sm",
  sound = true,
  disabled = false,
  ariaLabel,
  "aria-label": ariaLabelAttr,
  locale: localeProp,
  className = "",
  children,
}: ToneToggleGroupProps<T>) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const resolvedAriaLabel = ariaLabelAttr ?? ariaLabel ?? (isZh ? "切换按钮组" : "Toggle group");
  const groupId = React.useId();
  const reduced = useReducedMotion();
  const isSolid = appearance === "solid";

  const [uncontrolledValue, setUncontrolledValue] = React.useState<ReadonlyArray<T>>(
    defaultValue ?? []
  );
  const [hoveredVal, setHoveredVal] = React.useState<string | null>(null);
  const [pressedVal, setPressedVal] = React.useState<string | null>(null);
  const [interacted, setInteracted] = React.useState(false);

  const isControlled = controlledValue !== undefined;
  const activeValues = isControlled ? controlledValue : uncontrolledValue;

  React.useEffect(() => {
    if (pressedVal === null) return;
    const clear = () => setPressedVal(null);
    window.addEventListener("pointerup", clear, { passive: true });
    window.addEventListener("pointercancel", clear, { passive: true });
    return () => {
      window.removeEventListener("pointerup", clear);
      window.removeEventListener("pointercancel", clear);
    };
  }, [pressedVal]);

  const itemSizeClass =
    size === "sm"
      ? "h-[calc(var(--tone-control-h-sm)-8px)] px-2.5 text-[length:var(--tone-text-xs)]"
      : "h-[calc(var(--tone-control-h-md)-8px)] px-3 text-[length:var(--tone-text-caption)]";

  const activePillClass = isSolid
    ? "border border-transparent bg-[var(--tone-primary)] shadow-[var(--tone-bevel-primary)]"
    : "border border-[var(--tone-control-thumb-border)] bg-[var(--tone-control-thumb)] shadow-[var(--tone-control-thumb-shadow)]";

  const hoverSpring = reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY;
  const activeSpring = reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_TACTILE;

  return (
    <LayoutGroup id={groupId}>
      <BaseToggleGroup
        ref={ref}
        value={controlledValue}
        defaultValue={defaultValue}
        multiple={multiple}
        orientation={orientation}
        disabled={disabled}
        aria-label={resolvedAriaLabel}
        onMouseLeave={() => setHoveredVal(null)}
        onValueChange={(next) => {
          const typedNext = next as T[];
          setInteracted(true);
          if (!isControlled) setUncontrolledValue(typedNext);
          triggerToneHaptic("selection");
          if (sound) triggerToneSound("tick");
          onValueChange?.(typedNext);
        }}
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className={toneCn(
          "relative inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-control-track)] p-1",
          orientation === "vertical" ? "flex-col items-stretch" : "flex-row",
          disabled && "opacity-50",
          className
        )}
      >
        {items
          ? items.map((item) => {
              const isItemDisabled = Boolean(disabled || item.disabled);
              const isSelected = activeValues.includes(item.value);
              const isHovered = hoveredVal === item.value && !isSelected && !isItemDisabled;
              const isDown = pressedVal === item.value && !isItemDisabled;

              return (
                <BaseToggle
                  key={item.value}
                  value={item.value}
                  disabled={isItemDisabled}
                  aria-label={item.ariaLabel}
                  onMouseEnter={() => {
                    if (!isItemDisabled) setHoveredVal(item.value);
                  }}
                  onPointerDown={(e) => {
                    if (!isItemDisabled && e.button === 0) setPressedVal(item.value);
                  }}
                  style={{
                    transform: !reduced && isDown ? "scale(0.935)" : undefined,
                  }}
                  className={toneCn(
                    "tone-focus relative inline-flex items-center justify-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-transparent bg-transparent font-medium whitespace-nowrap transition-[color,transform] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-spring-tactile)] select-none",
                    isSolid
                      ? "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)] data-[pressed]:text-[var(--tone-ink-on-primary)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)] data-[pressed]:text-[var(--tone-ink)]",
                    isItemDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
                    itemSizeClass
                  )}
                >
                  {isHovered && (
                    <motion.span
                      layoutId={`${groupId}-hover`}
                      layoutDependency={hoveredVal}
                      transition={hoverSpring}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-hover)]"
                    />
                  )}

                  {multiple ? (
                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.span
                          key={`${item.value}-cap`}
                          aria-hidden="true"
                          initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.82 }}
                          animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                          exit={
                            reduced
                              ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
                              : {
                                  opacity: 0,
                                  scale: 0.86,
                                  transition: { duration: 0.13, ease: TONE_EASE_OUT },
                                }
                          }
                          transition={activeSpring}
                          className={toneCn(
                            "pointer-events-none absolute inset-0 rounded-[var(--tone-radius-sm)]",
                            activePillClass
                          )}
                        />
                      )}
                    </AnimatePresence>
                  ) : (
                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.span
                          key="single-active"
                          layoutId={`${groupId}-active`}
                          layoutDependency={activeValues[0] ?? ""}
                          initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                          animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                          exit={
                            reduced
                              ? { opacity: 0, transition: TONE_REDUCED_TRANSITION }
                              : {
                                  opacity: 0,
                                  scale: 0.9,
                                  transition: { duration: 0.12, ease: TONE_EASE_OUT },
                                }
                          }
                          transition={activeSpring}
                          aria-hidden="true"
                          className={toneCn(
                            "pointer-events-none absolute inset-0 rounded-[var(--tone-radius-sm)]",
                            activePillClass
                          )}
                        />
                      )}
                    </AnimatePresence>
                  )}

                  <motion.span
                    animate={
                      reduced || !interacted
                        ? { scale: 1 }
                        : isSelected
                          ? { scale: [0.9, 1.06, 1] }
                          : { scale: 1 }
                    }
                    transition={
                      reduced
                        ? TONE_REDUCED_TRANSITION
                        : { duration: 0.24, ease: TONE_EASE_OUT }
                    }
                    className="relative z-10 inline-flex items-center justify-center gap-1.5"
                  >
                    {item.icon && <span className="inline-flex shrink-0">{item.icon}</span>}
                    {item.label !== undefined && <span>{item.label}</span>}
                  </motion.span>
                </BaseToggle>
              );
            })
          : children}
      </BaseToggleGroup>
    </LayoutGroup>
  );
}

export const ToggleGroup = ToneToggleGroup;
export type ToggleGroupOption<T extends string = string> = ToneToggleGroupOption<T>;
export type ToggleGroupProps<T extends string = string> = ToneToggleGroupProps<T>;
