"use client";

import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { triggerToneSound } from "../format";
import { ToneGlass } from "../glass";
import { TONE_REDUCED_TRANSITION, TONE_SPRING_SNAPPY } from "../motion-tokens";
import { triggerToneHaptic, useReducedMotion } from "../portal";

export interface ToneSegmentedOption<T extends string> {
  value: T;
  label: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export function ToneSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  size = "sm",
  surface = "default",
  appearance = "surface",
  fullWidth = false,
  frost,
  glassTone = "auto",
  haptic = true,
  sound = true,
  ariaLabel = "Segmented control",
  className = "",
}: {
  options: ReadonlyArray<ToneSegmentedOption<T>>;
  value: T;
  onChange: (value: T) => void;
  size?: "sm" | "md";
  surface?: "default" | "glass";
  appearance?: "surface" | "solid";
  fullWidth?: boolean;
  frost?: number;
  glassTone?: "auto" | "light" | "dark";
  haptic?: boolean;
  sound?: boolean;
  ariaLabel?: string;
  className?: string;
}) {
  const segId = React.useId();
  const reduced = useReducedMotion();
  const isGlass = surface === "glass";
  const isSolid = !isGlass && appearance === "solid";
  const [hoveredVal, setHoveredVal] = React.useState<string | null>(null);
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const selectValue = (nextVal: T) => {
    if (nextVal !== value) {
      if (haptic) triggerToneHaptic("selection");
      if (sound) triggerToneSound("tick");
    }
    onChange(nextVal);
  };
  const springTx = reduced ? TONE_REDUCED_TRANSITION : TONE_SPRING_SNAPPY;
  const padClass =
    size === "sm"
      ? "h-[calc(var(--tone-control-h-sm)-8px)] px-2.5 text-[length:var(--tone-text-sm)]"
      : "h-[calc(var(--tone-control-h-md)-8px)] px-3 text-[length:var(--tone-text-caption)]";

  const enabledIndices = options
    .map((o, i) => (o.disabled ? -1 : i))
    .filter((i) => i >= 0);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (enabledIndices.length === 0) return;
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      const pos = enabledIndices.indexOf(idx);
      nextIdx = enabledIndices[(pos + 1) % enabledIndices.length] ?? null;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      const pos = enabledIndices.indexOf(idx);
      nextIdx = enabledIndices[(pos - 1 + enabledIndices.length) % enabledIndices.length] ?? null;
    } else if (e.key === "Home") {
      nextIdx = enabledIndices[0] ?? null;
    } else if (e.key === "End") {
      nextIdx = enabledIndices[enabledIndices.length - 1] ?? null;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      const target = options[nextIdx];
      if (target && !target.disabled) {
        selectValue(target.value);
        tabRefs.current[nextIdx]?.focus();
      }
    }
  };

  const hasActive = options.some((o) => o.value === value && !o.disabled);
  const firstEnabledIdx = enabledIndices[0] ?? 0;

  const tabButtons = options.map((opt, idx) => {
    const active = opt.value === value;
    const hovered = hoveredVal === opt.value && !active && !opt.disabled;
    const isFocusable = active || (!hasActive && idx === firstEnabledIdx);
    return (
      <button
        key={opt.value}
        ref={(el) => {
          tabRefs.current[idx] = el;
        }}
        type="button"
        role="tab"
        tabIndex={opt.disabled ? -1 : isFocusable ? 0 : -1}
        disabled={opt.disabled}
        aria-selected={active}
        onMouseEnter={() => {
          if (!opt.disabled) setHoveredVal(opt.value);
        }}
        onKeyDown={(e) => handleKeyDown(e, idx)}
        onClick={() => {
          if (!opt.disabled) selectValue(opt.value);
        }}
        className={toneCn(
          "tone-pressable tone-focus relative inline-flex items-center justify-center gap-1.5 font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
          fullWidth && "min-w-0 flex-1",
          isGlass ? "rounded-[var(--tone-radius-pill)]" : "rounded-[var(--tone-radius-sm)]",
          active
            ? isSolid
              ? "text-[var(--tone-ink-on-primary)]"
              : "text-[var(--tone-ink)]"
            : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
          opt.disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
          padClass
        )}
      >
        {hovered && (
          <motion.span
            layoutId={`${segId}-hover`}
            transition={springTx}
            className={toneCn(
              "pointer-events-none absolute inset-0 bg-[var(--tone-bg-hover)]",
              isGlass ? "rounded-[var(--tone-radius-pill)]" : "rounded-[var(--tone-radius-sm)]"
            )}
          />
        )}
        {active && (
          <motion.span
            layoutId={`${segId}-pill`}
            transition={springTx}
            className={toneCn(
              "pointer-events-none absolute inset-0",
              isGlass
                ? "tone-glass-pill-active rounded-[var(--tone-radius-pill)]"
                : isSolid
                  ? "rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] shadow-[var(--tone-shadow-xs)]"
                  : "rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-elevated)] shadow-[var(--tone-shadow-xs)]"
            )}
          />
        )}
        <span className="relative z-10 inline-flex items-center gap-1.5">
          {opt.icon}
          <span>{opt.label}</span>
        </span>
      </button>
    );
  });

  if (isGlass) {
    return (
      <LayoutGroup id={segId}>
        <ToneGlass
          variant="regular"
          rounded="pill"
          interactive={!reduced}
          frost={frost}
          tone={glassTone}
          role="tablist"
          aria-label={ariaLabel}
          onMouseLeave={() => setHoveredVal(null)}
          style={{ fontFamily: "var(--tone-font-sans)" }}
          className={toneCn(
            "tone-no-scrollbar relative max-w-full items-center gap-0.5 overflow-x-auto p-[3px]",
            fullWidth ? "flex w-full" : "inline-flex",
            className
          )}
        >
          {tabButtons}
        </ToneGlass>
      </LayoutGroup>
    );
  }

  return (
    <LayoutGroup id={segId}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        onMouseLeave={() => setHoveredVal(null)}
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className={toneCn(
          "tone-no-scrollbar relative max-w-full items-center gap-0.5 overflow-x-auto rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] p-[3px]",
          fullWidth ? "flex w-full" : "inline-flex",
          isSolid ? "bg-[var(--tone-bg-surface)]" : "bg-[var(--tone-bg-recessed)]",
          className
        )}
      >
        {tabButtons}
      </div>
    </LayoutGroup>
  );
}

export const SegmentedControl = ToneSegmentedControl;
export type SegmentedOption<T extends string> = ToneSegmentedOption<T>;
