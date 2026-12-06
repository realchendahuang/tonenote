"use client";

import { motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { type ToneLocale, triggerToneSound } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { TONE_SPRING_TACTILE } from "../motion-tokens";
import { triggerToneHaptic, useReducedMotion, useToneLocale } from "../portal";
import { useToneFieldContext, useToneFormError } from "./field";

export type ToneRatingSize = "sm" | "md" | "lg";
export type ToneRatingShape = "star" | "circle";
export type ToneRatingTone = "default" | "accent" | "warning";

export interface ToneRatingProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Controlled rating value (`0..max`, supports `.5` increments when `allowHalf` is `true`). */
  value?: number;
  /** Uncontrolled initial rating value (default `0`). */
  defaultValue?: number;
  onChange?: (value: number) => void;
  /** Maximum rating count (default `5`). */
  max?: number;
  /** Allow half-step increments (`0.5`) via left/right pointer split & keyboard arrows (default `false`). */
  allowHalf?: boolean;
  /** Clicking the currently selected score resets rating to `0` (default `false`). */
  clearable?: boolean;
  /** Geometric glyph shape: 1.5px `"star"` or `"circle"` (default `"star"`). */
  shape?: ToneRatingShape;
  /** Color tone: defaults to restrained monochrome obsidian ink (`"default"`). */
  tone?: ToneRatingTone;
  size?: ToneRatingSize;
  /** Show tabular numeric readout beside the rating glyphs (e.g. `4.5 / 5`). */
  showValue?: boolean;
  /** Optional descriptive label per integer tier (index `0` = score `1`, etc.). */
  labels?: ReadonlyArray<string>;
  readOnly?: boolean;
  disabled?: boolean;
  name?: string;
  error?: string | boolean | null;
  locale?: ToneLocale;
}

const RATING_SIZE_PX: Record<ToneRatingSize, number> = {
  sm: 16,
  md: 20,
  lg: 26,
};

const RATING_TONE_CLASS: Record<ToneRatingTone, string> = {
  default: "text-[var(--tone-ink)]",
  accent: "text-[var(--tone-accent)]",
  warning: "text-[var(--tone-warning)]",
};

function clampRatingScore(val: number, max: number, allowHalf: boolean): number {
  if (!Number.isFinite(val)) return 0;
  const clamped = Math.min(max, Math.max(0, val));
  return allowHalf ? Math.round(clamped * 2) / 2 : Math.round(clamped);
}

const RATING_STAR_PATH =
  "M12 2.6l2.82 5.71 6.3.92-4.56 4.44 1.08 6.27L12 16.98l-5.64 2.96 1.08-6.27-4.56-4.44 6.3-.92L12 2.6z";

interface RatingGlyphProps {
  shape: ToneRatingShape;
  fillState: "empty" | "half" | "full";
  px: number;
  clipId: string;
}

function RatingGlyph({ shape, fillState, px, clipId }: RatingGlyphProps) {
  const scaledStroke = Number(((TONE_ICON_STROKE * 24) / px).toFixed(2));
  const isFilled = fillState === "full";
  const isHalf = fillState === "half";

  if (shape === "circle") {
    return (
      <svg
        width={px}
        height={px}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="block shrink-0"
      >
        {isHalf && (
          <defs>
            <clipPath id={clipId}>
              <rect x="0" y="0" width="12" height="24" />
            </clipPath>
          </defs>
        )}
        <circle
          cx="12"
          cy="12"
          r="8.5"
          stroke="currentColor"
          strokeWidth={scaledStroke}
          fill={isFilled ? "currentColor" : "none"}
          opacity={fillState === "empty" ? 0.32 : 1}
        />
        {isHalf && (
          <circle
            cx="12"
            cy="12"
            r="8.5"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth={scaledStroke}
            clipPath={`url(#${clipId})`}
          />
        )}
      </svg>
    );
  }

  return (
    <svg
      width={px}
      height={px}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="block shrink-0"
    >
      {isHalf && (
        <defs>
          <clipPath id={clipId}>
            <rect x="0" y="0" width="12" height="24" />
          </clipPath>
        </defs>
      )}
      <path
        d={RATING_STAR_PATH}
        stroke="currentColor"
        strokeWidth={scaledStroke}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill={isFilled ? "currentColor" : "none"}
        opacity={fillState === "empty" ? 0.32 : 1}
      />
      {isHalf && (
        <path
          d={RATING_STAR_PATH}
          fill="currentColor"
          stroke="currentColor"
          strokeWidth={scaledStroke}
          strokeLinecap="round"
          strokeLinejoin="round"
          clipPath={`url(#${clipId})`}
        />
      )}
    </svg>
  );
}

/**
 * Monochrome-first 1.5px geometric star/circle rating primitive supporting half increments,
 * WAI-ARIA `radiogroup` keyboard navigation, reduced-motion-aware micro-spring hover, and haptics.
 */
export const ToneRating = React.forwardRef<HTMLDivElement, ToneRatingProps>(function ToneRating(
  {
    value: controlledValue,
    defaultValue = 0,
    onChange,
    max = 5,
    allowHalf = false,
    clearable = false,
    shape = "star",
    tone = "default",
    size = "md",
    showValue = false,
    labels,
    readOnly = false,
    disabled: disabledProp = false,
    id: idProp,
    name: nameProp,
    error: errorProp,
    locale: localeProp,
    "aria-label": ariaLabelProp,
    "aria-labelledby": ariaLabelledbyProp,
    "aria-describedby": ariaDescribedbyProp,
    className = "",
    style,
    ...rest
  },
  ref
) {
  const isZh = useToneLocale(localeProp) === "zh";
  const reduced = useReducedMotion();
  const baseId = React.useId();

  const field = useToneFieldContext();
  const name = nameProp ?? field?.name;
  const formError = useToneFormError(name);
  const id = idProp ?? field?.controlId;
  const disabled = disabledProp || Boolean(field?.disabled);
  const inlineErrorId = `${id ?? baseId}-err`;
  const errorMessage =
    typeof errorProp === "string" && errorProp.length > 0 ? errorProp : undefined;
  const hasError = Boolean(errorProp) || Boolean(formError) || Boolean(field?.invalid);
  const describedBy =
    [field?.describedBy, ariaDescribedbyProp, errorMessage ? inlineErrorId : undefined]
      .filter(Boolean)
      .join(" ") || undefined;

  const safeMax = Math.max(1, Math.min(10, Math.floor(max)));
  const step = allowHalf ? 0.5 : 1;

  const isControlled = controlledValue !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = React.useState(() =>
    clampRatingScore(defaultValue, safeMax, allowHalf)
  );
  const currentValue = clampRatingScore(
    isControlled ? controlledValue : uncontrolledValue,
    safeMax,
    allowHalf
  );

  const [hoverValue, setHoverValue] = React.useState<number | null>(null);
  const itemRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const interactive = !readOnly && !disabled;
  const displayValue = hoverValue !== null ? hoverValue : currentValue;
  const px = RATING_SIZE_PX[size];

  const commitScore = (next: number) => {
    if (!interactive) return;
    const sanitized = clampRatingScore(next, safeMax, allowHalf);
    const resolved = clearable && sanitized === currentValue ? 0 : sanitized;
    if (resolved === currentValue) return;
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    if (!isControlled) setUncontrolledValue(resolved);
    onChange?.(resolved);
  };

  const resolvePointerScore = (e: React.PointerEvent<HTMLButtonElement>, index: number) => {
    if (!allowHalf) return index;
    const rect = e.currentTarget.getBoundingClientRect();
    const isLeftHalf = rect.width > 0 && e.clientX - rect.left < rect.width / 2;
    return isLeftHalf ? index - 0.5 : index;
  };

  const focusRadioIndex = (score: number) => {
    const idx = Math.max(0, Math.min(safeMax - 1, Math.ceil(score) - 1));
    itemRefs.current[idx]?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (!interactive) return;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(safeMax, currentValue + step);
      commitScore(next);
      focusRadioIndex(next);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      e.preventDefault();
      const minVal = clearable ? 0 : step;
      const next = Math.max(minVal, currentValue - step);
      commitScore(next);
      focusRadioIndex(Math.max(1, next));
    } else if (e.key === "Home") {
      e.preventDefault();
      const target = clearable ? 0 : step;
      commitScore(target);
      focusRadioIndex(1);
    } else if (e.key === "End") {
      e.preventDefault();
      commitScore(safeMax);
      focusRadioIndex(safeMax);
    } else if (/^[0-9]$/.test(e.key)) {
      const num = Number(e.key);
      if (num === 0 && clearable) {
        e.preventDefault();
        commitScore(0);
      } else if (num >= 1 && num <= safeMax) {
        e.preventDefault();
        commitScore(num);
        focusRadioIndex(num);
      }
    }
  };

  const activeTierLabel =
    labels && displayValue > 0 ? labels[Math.min(labels.length - 1, Math.ceil(displayValue) - 1)] : undefined;
  const activeTabIndex = Math.max(1, Math.min(safeMax, Math.ceil(currentValue) || 1));

  return (
    <div
      ref={ref}
      id={id}
      style={{ fontFamily: "var(--tone-font-sans)", ...style }}
      className={toneCn("inline-flex flex-col gap-1", className)}
      {...rest}
    >
      {name && (
        <input
          type="hidden"
          name={name}
          value={String(currentValue)}
          disabled={disabled}
        />
      )}
      <div className="inline-flex items-center gap-2.5">
        <div
          role={readOnly ? "img" : "radiogroup"}
          aria-label={
            ariaLabelProp ??
            (readOnly
              ? isZh
                ? `评分 ${currentValue} / ${safeMax}`
                : `Rated ${currentValue} out of ${safeMax}`
              : isZh
                ? "评分"
                : "Rating")
          }
          aria-labelledby={ariaLabelledbyProp}
          aria-describedby={describedBy}
          aria-disabled={disabled || undefined}
          aria-invalid={hasError || undefined}
          onMouseLeave={() => {
            if (interactive) setHoverValue(null);
          }}
          className={toneCn(
            "inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)]",
            disabled && "opacity-45",
            RATING_TONE_CLASS[tone]
          )}
        >
          {Array.from({ length: safeMax }, (_, i) => {
            const index = i + 1;
            const fillState: "empty" | "half" | "full" =
              displayValue >= index
                ? "full"
                : allowHalf && displayValue >= index - 0.5
                  ? "half"
                  : "empty";
            const isChecked =
              currentValue === index || (allowHalf && currentValue === index - 0.5);
            const isTabStop = interactive && index === activeTabIndex;
            const clipId = `${baseId}-half-${index}`;
            const tierLabel = labels?.[i];
            const itemAriaLabel = tierLabel
              ? `${index} / ${safeMax} (${tierLabel})`
              : isZh
                ? `${index} 分（共 ${safeMax} 分）`
                : `${index} out of ${safeMax}`;

            if (readOnly) {
              return (
                <span key={index} className="inline-flex items-center justify-center p-0.5">
                  <RatingGlyph shape={shape} fillState={fillState} px={px} clipId={clipId} />
                </span>
              );
            }

            return (
              <motion.button
                key={index}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                type="button"
                role="radio"
                aria-checked={isChecked}
                aria-label={itemAriaLabel}
                tabIndex={isTabStop ? 0 : -1}
                disabled={disabled}
                whileHover={interactive && !reduced ? { scale: 1.14 } : undefined}
                whileTap={interactive && !reduced ? { scale: 0.92 } : undefined}
                transition={TONE_SPRING_TACTILE}
                onPointerMove={(e) => {
                  if (!interactive) return;
                  setHoverValue(resolvePointerScore(e, index));
                }}
                onPointerLeave={() => {
                  if (interactive) setHoverValue(null);
                }}
                onClick={(e) => {
                  if (!interactive) return;
                  const score = resolvePointerScore(
                    e as unknown as React.PointerEvent<HTMLButtonElement>,
                    index
                  );
                  commitScore(score);
                }}
                onKeyDown={handleKeyDown}
                className={toneCn(
                  "tone-focus inline-flex items-center justify-center rounded-[var(--tone-radius-xs)] p-0.5 outline-none",
                  interactive ? "cursor-pointer" : "cursor-not-allowed"
                )}
              >
                <RatingGlyph shape={shape} fillState={fillState} px={px} clipId={clipId} />
              </motion.button>
            );
          })}
        </div>

        {(showValue || activeTierLabel) && (
          <div className="inline-flex items-center gap-1.5 text-[length:var(--tone-text-xs)]">
            {showValue && (
              <span className="tone-tabular font-semibold text-[var(--tone-ink)]">
                {allowHalf ? displayValue.toFixed(1) : displayValue}
                <span className="font-normal text-[var(--tone-ink-faint)]"> / {safeMax}</span>
              </span>
            )}
            {activeTierLabel && (
              <span className="font-medium text-[var(--tone-ink-muted)]">{activeTierLabel}</span>
            )}
          </div>
        )}
      </div>

      {errorMessage && !field?.errorMessage && (
        <p
          id={inlineErrorId}
          role="alert"
          className="text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-danger-ink)]"
        >
          {errorMessage}
        </p>
      )}
    </div>
  );
});

ToneRating.displayName = "ToneRating";

export const Rating = ToneRating;
export type RatingSize = ToneRatingSize;
export type RatingShape = ToneRatingShape;
export type RatingTone = ToneRatingTone;
export type RatingProps = ToneRatingProps;
