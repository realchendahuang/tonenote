"use client";

import * as React from "react";
import { toneCn } from "../cn";
import { triggerToneSound } from "../format";
import { useToneGlassGlint } from "../glass";
import { triggerToneHaptic } from "../portal";

export interface TonePresetTileProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Compact visual icon displayed above the label. */
  icon: React.ReactNode;
  /** Concise single-word or short preset label. */
  label: React.ReactNode;
  /** Optional subtle metadata line beneath the label. */
  meta?: React.ReactNode;
  /** Active/selected state with elevated paper surface and soft ambient depth. */
  active?: boolean;
  /** Accent hint applied strictly to the active icon (`"neutral"` default, `"accent"`, or `"warm"`). */
  tone?: "neutral" | "accent" | "warm";
  haptic?: boolean;
  sound?: boolean;
}

/**
 * Tactile squircle preset tile for scene, mode, and quick-configuration grids.
 */
export const TonePresetTile = React.forwardRef<HTMLButtonElement, TonePresetTileProps>(
  function TonePresetTile(
    {
      icon,
      label,
      meta,
      active = false,
      tone = "neutral",
      haptic = true,
      sound = false,
      disabled = false,
      onClick,
      onPointerMove,
      onPointerDown,
      onPointerUp,
      onPointerCancel,
      onPointerLeave,
      className = "",
      type = "button",
      ...props
    },
    ref
  ) {
    const glint = useToneGlassGlint(!disabled, { mode: "both" });
    const activeIconTone =
      tone === "warm"
        ? "text-[var(--tone-spectrum-warm)]"
        : tone === "accent"
          ? "text-[var(--tone-accent)]"
          : "text-[var(--tone-ink)]";

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled}
        aria-pressed={props.role === "radio" ? undefined : active}
        data-active={active ? "true" : undefined}
        data-tone-glass-tier={active ? "lens" : "vessel"}
        onPointerMove={(e) => {
          glint.onPointerMove(e);
          onPointerMove?.(e);
        }}
        onPointerDown={(e) => {
          glint.onPointerDown(e);
          onPointerDown?.(e);
        }}
        onPointerUp={(e) => {
          glint.onPointerUp(e);
          onPointerUp?.(e);
        }}
        onPointerCancel={(e) => {
          glint.onPointerCancel(e);
          onPointerCancel?.(e);
        }}
        onPointerLeave={(e) => {
          glint.onPointerLeave(e);
          onPointerLeave?.(e);
        }}
        onClick={(e) => {
          if (!disabled) {
            if (haptic) triggerToneHaptic("selection");
            if (sound) triggerToneSound("tick");
          }
          onClick?.(e);
        }}
        className={toneCn(
          "tone-pressable tone-focus tone-tap-highlight-none group flex min-h-[72px] min-w-0 flex-col items-center justify-center gap-1.5 rounded-[var(--tone-radius-lg)] border px-2.5 py-3 text-center transition-[background-color,border-color,box-shadow,color] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]",
          active
            ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-sm)]"
            : "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-surface)] hover:text-[var(--tone-ink)]",
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
          className
        )}
        {...props}
      >
        <span
          aria-hidden="true"
          className={toneCn(
            "inline-flex shrink-0 items-center justify-center transition-colors duration-[var(--tone-dur-micro)]",
            active
              ? activeIconTone
              : "text-[var(--tone-ink-faint)] group-hover:text-[var(--tone-ink-muted)]"
          )}
        >
          {icon}
        </span>
        <span className="max-w-full truncate text-[length:var(--tone-text-sm)] leading-tight font-medium">
          {label}
        </span>
        {meta && (
          <span className="tone-tabular max-w-full truncate text-[length:var(--tone-text-2xs)] leading-none text-[var(--tone-ink-faint)]">
            {meta}
          </span>
        )}
      </button>
    );
  }
);

TonePresetTile.displayName = "TonePresetTile";

export interface TonePresetTileOption<T extends string> {
  value: T;
  label: React.ReactNode;
  icon: React.ReactNode;
  meta?: React.ReactNode;
  disabled?: boolean;
}

export interface TonePresetTileGroupProps<T extends string> {
  options: ReadonlyArray<TonePresetTileOption<T>>;
  value: T;
  onValueChange: (value: T) => void;
  columns?: 2 | 3 | 4;
  tone?: "neutral" | "accent" | "warm";
  haptic?: boolean;
  sound?: boolean;
  ariaLabel?: string;
  className?: string;
}

/**
 * Keyboard-roving radiogroup of tactile preset tiles (2–4 columns).
 */
export function TonePresetTileGroup<T extends string>({
  options,
  value,
  onValueChange,
  columns = 4,
  tone = "neutral",
  haptic = true,
  sound = false,
  ariaLabel = "Presets",
  className = "",
}: TonePresetTileGroupProps<T>) {
  const refs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const enabledIndices = options
    .map((o, i) => (o.disabled ? -1 : i))
    .filter((i) => i >= 0);

  const hasActive = options.some((o) => o.value === value && !o.disabled);
  const firstEnabledIdx = enabledIndices[0] ?? 0;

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
        if (target.value !== value) {
          if (haptic) triggerToneHaptic("selection");
          if (sound) triggerToneSound("tick");
        }
        onValueChange(target.value);
        refs.current[nextIdx]?.focus();
      }
    }
  };

  const gridColsClass =
    columns === 2 ? "grid-cols-2" : columns === 3 ? "grid-cols-3" : "grid-cols-4";

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      className={toneCn("grid gap-2", gridColsClass, className)}
    >
      {options.map((opt, idx) => {
        const active = opt.value === value;
        const isFocusable = active || (!hasActive && idx === firstEnabledIdx);
        return (
          <TonePresetTile
            key={opt.value}
            ref={(el) => {
              refs.current[idx] = el;
            }}
            role="radio"
            aria-checked={active}
            tabIndex={opt.disabled ? -1 : isFocusable ? 0 : -1}
            icon={opt.icon}
            label={opt.label}
            meta={opt.meta}
            active={active}
            tone={tone}
            disabled={opt.disabled}
            haptic={haptic}
            sound={sound}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            onClick={() => {
              if (!opt.disabled) onValueChange(opt.value);
            }}
          />
        );
      })}
    </div>
  );
}

export const PresetTile = TonePresetTile;
export type PresetTileProps = TonePresetTileProps;
export const PresetTileGroup = TonePresetTileGroup;
export type PresetTileOption<T extends string> = TonePresetTileOption<T>;
export type PresetTileGroupProps<T extends string> = TonePresetTileGroupProps<T>;
