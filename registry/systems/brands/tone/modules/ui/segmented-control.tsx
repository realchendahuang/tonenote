"use client";

import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { triggerToneSound } from "../format";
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
  surface = "glass",
  appearance = "surface",
  rounded,
  fullWidth = false,
  frost: _frost,
  glassTone: _glassTone = "auto",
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
  /** Corner geometry: unified concentric Apple G² continuous corners (`md` 10px tray + `p-1` 4px + `sm` 6px thumb). */
  rounded?: "default" | "pill";
  fullWidth?: boolean;
  frost?: number;
  glassTone?: "auto" | "light" | "dark";
  haptic?: boolean;
  sound?: boolean;
  ariaLabel?: string;
  className?: string;
}) {
  void _frost;
  void _glassTone;
  const segId = React.useId();
  const reduced = useReducedMotion();
  void surface;
  void rounded;
  const isSolid = appearance === "solid";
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
      ? "h-[calc(var(--tone-control-h-sm)-8px)] px-3 text-[length:var(--tone-text-sm)]"
      : "h-[calc(var(--tone-control-h-md)-8px)] px-3.5 text-[length:var(--tone-text-caption)]";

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
          "tone-focus relative inline-flex items-center justify-center gap-1.5 rounded-[var(--tone-radius-sm)] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
          fullWidth && "min-w-0 flex-1",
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
            layoutDependency={hoveredVal}
            transition={springTx}
            className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-hover)]"
          />
        )}
        {active && (
          <motion.span
            layoutId={`${segId}-active`}
            layoutDependency={value}
            transition={springTx}
            data-glass-highlight=""
            data-tone-glass-highlight=""
            aria-hidden="true"
            className={toneCn(
              "pointer-events-none absolute inset-0 rounded-[var(--tone-radius-sm)]",
              isSolid
                ? "bg-[var(--tone-primary)] shadow-[var(--tone-shadow-xs)]"
                : "tone-glass-pill-active bg-[var(--tone-control-thumb)]"
            )}
          />
        )}
        <span className="relative z-20 inline-flex items-center gap-1.5">
          {opt.icon}
          <span>{opt.label}</span>
        </span>
      </button>
    );
  });

  return (
    <LayoutGroup id={segId}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        data-tone-glass-host=""
        onMouseLeave={() => setHoveredVal(null)}
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className={toneCn(
          "relative max-w-full items-center gap-0.5 overflow-visible rounded-[var(--tone-radius-md)] bg-[var(--tone-control-track)] p-1 select-none",
          fullWidth ? "flex w-full" : "inline-flex",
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
