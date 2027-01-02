"use client";

import { Check } from "lucide-react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { resolveToneLocaleDirection, type ToneLocale, triggerToneSound } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import {
  resolveToneTransition,
  TONE_DURATIONS,
  TONE_EASE_OUT,
  TONE_EXIT_TRANSITION,
  TONE_SPRING_TACTILE,
} from "../motion-tokens";
import { isImeComposing, triggerToneHaptic, useToneLocale, useToneMotionMode } from "../runtime";

const TonePresetTileGroupContext = React.createContext<string | null>(null);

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
      className = "",
      type = "button",
      ...props
    },
    ref
  ) {
    const motionMode = useToneMotionMode();
    const reduced = motionMode !== "normal";
    const activeTx = resolveToneTransition(TONE_SPRING_TACTILE, motionMode);
    const exitTx = resolveToneTransition(TONE_EXIT_TRANSITION, motionMode);
    const iconPulseTx = resolveToneTransition(
      { duration: TONE_DURATIONS.surface, ease: TONE_EASE_OUT },
      motionMode
    );
    const groupLayoutId = React.useContext(TonePresetTileGroupContext);
    const [interacted, setInteracted] = React.useState(false);
    const prevActiveRef = React.useRef(active);
    React.useEffect(() => {
      if (active !== prevActiveRef.current) {
        setInteracted(true);
        prevActiveRef.current = active;
      }
    }, [active]);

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
        data-checked={active ? "" : undefined}
        onClick={(e) => {
          if (!disabled) {
            if (haptic) triggerToneHaptic("selection");
            if (sound) triggerToneSound("tick");
          }
          onClick?.(e);
        }}
        className={toneCn(
          "tone-pressable tone-press-card tone-focus tone-tap-highlight-none group relative flex min-h-[72px] min-w-0 flex-col items-center justify-center gap-1.5 overflow-hidden rounded-[var(--tone-radius-lg)] border px-2.5 py-3 text-center",
          !disabled && "tone-lift",
          active
            ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]"
            : "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-surface)] hover:text-[var(--tone-ink)]",
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
          className
        )}
        {...props}
      >
        <span
          aria-hidden="true"
          className={toneCn(
            "tone-mark-pop pointer-events-none absolute top-2 end-2 z-10 inline-flex items-center justify-center",
            activeIconTone
          )}
        >
          <Check size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </span>
        <AnimatePresence initial={false}>
          {active && (
            <motion.span
              key={groupLayoutId ? "tile-active" : "tile-solo-active"}
              layoutId={reduced ? undefined : (groupLayoutId ?? undefined)}
              aria-hidden="true"
              initial={
                motionMode === "instant"
                  ? false
                  : reduced
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.94 }
              }
              animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              exit={
                motionMode === "instant"
                  ? undefined
                  : reduced
                    ? { opacity: 0, transition: exitTx }
                    : { opacity: 0, scale: 0.95, transition: exitTx }
              }
              transition={activeTx}
              className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[var(--tone-bg-surface)] shadow-[var(--tone-control-thumb-shadow)]"
            />
          )}
        </AnimatePresence>
        <motion.span
          aria-hidden="true"
          animate={
            reduced || !interacted
              ? { scale: 1 }
              : active
                ? { scale: [0.88, 1.1, 1] }
                : { scale: 1 }
          }
          transition={iconPulseTx}
          className={toneCn(
            "relative z-10 inline-flex shrink-0 items-center justify-center transition-colors duration-[var(--tone-dur-micro)]",
            active
              ? activeIconTone
              : "text-[var(--tone-ink-muted)] group-hover:text-[var(--tone-ink)]"
          )}
        >
          {icon}
        </motion.span>
        <span className="relative z-10 max-w-full truncate text-[length:var(--tone-text-caption)] leading-tight font-medium">
          {label}
        </span>
        {meta && (
          <span className="tone-tabular relative z-10 max-w-full truncate text-[length:var(--tone-text-sm)] leading-none text-[var(--tone-ink-muted)]">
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
  ref?: React.Ref<HTMLDivElement>;
  options: ReadonlyArray<TonePresetTileOption<T>>;
  value: T;
  onValueChange: (value: T) => void;
  columns?: 2 | 3 | 4;
  tone?: "neutral" | "accent" | "warm";
  haptic?: boolean;
  sound?: boolean;
  ariaLabel?: string;
  "aria-label"?: string;
  locale?: ToneLocale;
  className?: string;
}

/**
 * Keyboard-roving radiogroup of tactile preset tiles (2–4 columns).
 */
export function TonePresetTileGroup<T extends string>({
  ref,
  options,
  value,
  onValueChange,
  columns = 4,
  tone = "neutral",
  haptic = true,
  sound = false,
  ariaLabel,
  "aria-label": ariaLabelAttr,
  locale: localeProp,
  className = "",
}: TonePresetTileGroupProps<T>) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh" || locale === "zh-tw";
  const resolvedAriaLabel = ariaLabelAttr ?? ariaLabel ?? (isZh ? "预设" : "Presets");
  const refs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const enabledIndices = options.map((o, i) => (o.disabled ? -1 : i)).filter((i) => i >= 0);

  const hasActive = options.some((o) => o.value === value && !o.disabled);
  const firstEnabledIdx = enabledIndices[0] ?? 0;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (isImeComposing(e) || enabledIndices.length === 0) return;
    const isRtl = resolveToneLocaleDirection(locale) === "rtl";
    const forwardKey = isRtl ? "ArrowLeft" : "ArrowRight";
    const backwardKey = isRtl ? "ArrowRight" : "ArrowLeft";
    let nextIdx: number | null = null;
    if (e.key === forwardKey || e.key === "ArrowDown") {
      const pos = enabledIndices.indexOf(idx);
      nextIdx = enabledIndices[(pos + 1) % enabledIndices.length] ?? null;
    } else if (e.key === backwardKey || e.key === "ArrowUp") {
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

  const groupId = React.useId();
  const gridColsClass =
    columns === 2
      ? "grid-cols-2"
      : columns === 3
        ? "grid-cols-1 @xs:grid-cols-3"
        : "grid-cols-2 @md:grid-cols-4";

  return (
    <LayoutGroup id={groupId}>
      <TonePresetTileGroupContext.Provider value={`${groupId}-active`}>
        <div className="tone-container @container w-full min-w-0">
          <div
            ref={ref}
            role="radiogroup"
            aria-label={resolvedAriaLabel}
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
        </div>
      </TonePresetTileGroupContext.Provider>
    </LayoutGroup>
  );
}

export const PresetTile = TonePresetTile;
export type PresetTileProps = TonePresetTileProps;
export const PresetTileGroup = TonePresetTileGroup;
export type PresetTileOption<T extends string> = TonePresetTileOption<T>;
export type PresetTileGroupProps<T extends string> = TonePresetTileGroupProps<T>;
