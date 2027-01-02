"use client";

import { AlertCircle } from "lucide-react";
import { AnimatePresence, motion, useAnimate } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { isToneZhLocale, type ToneLocale, triggerToneSound } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import {
  resolveToneTransition,
  TONE_DURATIONS,
  TONE_EASE_OUT,
  TONE_SPRING_SNAPPY,
  TONE_SPRING_TACTILE,
  type ToneMotionMode,
} from "../motion-tokens";
import { isImeComposing, triggerToneHaptic, useToneLocale, useToneMotionMode } from "../runtime";
import { useToneFieldContext, useToneFormError } from "./field";
import { ToneCollapse } from "./presence";

export type ToneRatingSize = "sm" | "md" | "lg";
export type ToneRatingShape = "star" | "circle";
export type ToneRatingTone = "default" | "accent" | "warning" | "success" | "danger";

export interface ToneRatingProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "defaultValue" | "onChange"
> {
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
  required?: boolean;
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
  success: "text-[var(--tone-success)]",
  danger: "text-[var(--tone-danger)]",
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
  motionMode: ToneMotionMode;
  pulseId?: number;
  pulseDelay?: number;
  isPulsed?: boolean;
  isLeadPulse?: boolean;
  isRtl?: boolean;
}

function RatingGlyphShape({
  shape,
  scaledStroke,
  filled,
}: {
  shape: ToneRatingShape;
  scaledStroke: number;
  filled: boolean;
}) {
  if (shape === "circle") {
    return (
      <circle
        cx="12"
        cy="12"
        r="8.5"
        stroke="currentColor"
        strokeWidth={scaledStroke}
        fill={filled ? "currentColor" : "none"}
      />
    );
  }

  return (
    <path
      d={RATING_STAR_PATH}
      stroke="currentColor"
      strokeWidth={scaledStroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill={filled ? "currentColor" : "none"}
    />
  );
}

function RatingGlyph({
  shape,
  fillState,
  px,
  motionMode,
  pulseId = 0,
  pulseDelay = 0,
  isPulsed = false,
  isLeadPulse = false,
  isRtl = false,
}: RatingGlyphProps) {
  const reduced = motionMode !== "normal";
  const scaledStroke = Number(((TONE_ICON_STROKE * 24) / px).toFixed(2));
  const fillPercent = fillState === "full" ? 100 : fillState === "half" ? 50 : 0;
  const clipInset = isRtl
    ? `inset(0 0 0 ${100 - fillPercent}%)`
    : `inset(0 ${100 - fillPercent}% 0 0)`;
  const [scope, animate] = useAnimate();

  React.useEffect(() => {
    if (reduced || pulseId === 0 || !isPulsed || !scope.current) return;
    const controls = animate(
      scope.current,
      { scale: [1, 1.2, 1] },
      { duration: TONE_DURATIONS.sheet, delay: pulseDelay, ease: TONE_EASE_OUT }
    );
    return () => {
      controls.stop();
    };
  }, [animate, isPulsed, pulseDelay, pulseId, reduced, scope]);

  const fillTransition = resolveToneTransition(TONE_SPRING_SNAPPY, motionMode);
  const outlineTransition = resolveToneTransition(
    { duration: TONE_DURATIONS.control, ease: TONE_EASE_OUT },
    motionMode
  );

  return (
    <span
      ref={scope}
      style={{ width: px, height: px }}
      className="relative inline-flex shrink-0 items-center justify-center"
    >
      {!reduced && pulseId > 0 && isLeadPulse && (
        <motion.span
          key={pulseId}
          aria-hidden="true"
          initial={{ scale: 0.72, opacity: 0.42 }}
          animate={{ scale: 1.55, opacity: 0 }}
          transition={{ duration: TONE_DURATIONS.spring, ease: TONE_EASE_OUT }}
          className="pointer-events-none absolute inset-0 rounded-full border border-current"
        />
      )}

      {/* Outline base layer */}
      <motion.svg
        width={px}
        height={px}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        initial={false}
        animate={{ opacity: fillState === "empty" ? 0.32 : 1 }}
        transition={outlineTransition}
        className="block shrink-0"
      >
        <RatingGlyphShape shape={shape} scaledStroke={scaledStroke} filled={false} />
      </motion.svg>

      {/* Spring-clipped solid fill overlay */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          clipPath: clipInset,
          opacity: fillState === "empty" ? 0 : 1,
        }}
        transition={fillTransition}
        className="pointer-events-none absolute inset-0 block"
      >
        <svg
          width={px}
          height={px}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="block shrink-0"
        >
          <RatingGlyphShape shape={shape} scaledStroke={scaledStroke} filled />
        </svg>
      </motion.span>
    </span>
  );
}

const ratingSlideVariants = {
  enter: (direction: 1 | -1) => ({
    y: direction > 0 ? "65%" : "-65%",
    opacity: 0,
  }),
  center: {
    y: "0%",
    opacity: 1,
  },
  exit: (direction: 1 | -1) => ({
    y: direction > 0 ? "-65%" : "65%",
    opacity: 0,
  }),
};

function AnimatedRatingValue({
  text,
  direction,
  reduced,
}: {
  text: string;
  direction: 1 | -1;
  reduced: boolean;
}) {
  if (reduced) {
    return <span>{text}</span>;
  }

  return (
    <span className="inline-flex items-center">
      {Array.from(text).map((char, idx) => {
        const isDigit = char >= "0" && char <= "9";
        if (!isDigit) {
          return <span key={`sep-${idx}`}>{char}</span>;
        }

        return (
          <span
            key={`slot-${idx}`}
            className="relative inline-flex h-[1.25em] items-center justify-center overflow-hidden"
          >
            <AnimatePresence initial={false} mode="popLayout" custom={direction}>
              <motion.span
                key={char}
                custom={direction}
                variants={ratingSlideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={TONE_SPRING_SNAPPY}
                className="inline-block"
              >
                {char}
              </motion.span>
            </AnimatePresence>
          </span>
        );
      })}
    </span>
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
    required: requiredProp,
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
  const isZh = isToneZhLocale(useToneLocale(localeProp));
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const labelSlideTx = resolveToneTransition(TONE_SPRING_SNAPPY, motionMode);
  const tapSpringTx = resolveToneTransition(TONE_SPRING_TACTILE, motionMode);
  const baseId = React.useId();
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const [isRtl, setIsRtl] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined" || !rootRef.current) return;
    setIsRtl(window.getComputedStyle(rootRef.current).direction === "rtl");
  }, []);

  const field = useToneFieldContext();
  const name = nameProp ?? field?.name;
  const formError = useToneFormError(name);
  const id = idProp ?? field?.controlId;
  const disabled = disabledProp || Boolean(field?.disabled);
  const required = Boolean(requiredProp ?? field?.required);
  const inlineErrorId = `${id ?? baseId}-err`;
  const inheritedError = field ? undefined : (formError ?? undefined);
  const errorMessage =
    typeof errorProp === "string" && errorProp.length > 0
      ? errorProp
      : errorProp === false
        ? undefined
        : inheritedError;
  const showInlineError = Boolean(errorMessage && !field?.errorMessage);
  const lastErrorRef = React.useRef<string | undefined>(errorMessage);
  if (errorMessage) lastErrorRef.current = errorMessage;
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
  const [commitPulse, setCommitPulse] = React.useState({ id: 0, target: 0 });
  const itemRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const interactive = !readOnly && !disabled;
  const displayValue = hoverValue !== null ? hoverValue : currentValue;
  const [prevDisplay, setPrevDisplay] = React.useState(displayValue);
  const [direction, setDirection] = React.useState<1 | -1>(1);
  if (displayValue !== prevDisplay) {
    setDirection(displayValue > prevDisplay ? 1 : -1);
    setPrevDisplay(displayValue);
  }
  const px = RATING_SIZE_PX[size];

  const commitScore = (next: number) => {
    if (!interactive) return;
    const sanitized = clampRatingScore(next, safeMax, allowHalf);
    const resolved = clearable && sanitized === currentValue ? 0 : sanitized;
    if (resolved === currentValue) return;
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    if (resolved > 0) {
      setCommitPulse((prev) => ({ id: prev.id + 1, target: resolved }));
    }
    if (!isControlled) setUncontrolledValue(resolved);
    onChange?.(resolved);
  };

  const resolvePointerScore = (e: React.PointerEvent<HTMLButtonElement>, index: number) => {
    if (!allowHalf) return index;
    const rect = e.currentTarget.getBoundingClientRect();
    const rtl =
      typeof window !== "undefined" && window.getComputedStyle(e.currentTarget).direction === "rtl";
    const isFirstHalf =
      rect.width > 0 &&
      (rtl ? rect.right - e.clientX < rect.width / 2 : e.clientX - rect.left < rect.width / 2);
    return isFirstHalf ? index - 0.5 : index;
  };

  const focusRadioIndex = (score: number) => {
    const idx = Math.max(0, Math.min(safeMax - 1, Math.ceil(score) - 1));
    itemRefs.current[idx]?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (isImeComposing(e) || !interactive) return;
    const rtl =
      typeof window !== "undefined" &&
      rootRef.current !== null &&
      window.getComputedStyle(rootRef.current).direction === "rtl";
    const incKey = rtl ? "ArrowLeft" : "ArrowRight";
    const decKey = rtl ? "ArrowRight" : "ArrowLeft";
    if (e.key === incKey || e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(safeMax, currentValue + step);
      commitScore(next);
      focusRadioIndex(next);
    } else if (e.key === decKey || e.key === "ArrowDown") {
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
    labels && displayValue > 0
      ? labels[Math.min(labels.length - 1, Math.ceil(displayValue) - 1)]
      : undefined;
  const activeTabIndex = Math.max(1, Math.min(safeMax, Math.ceil(currentValue) || 1));
  const resolvedLabelledBy = ariaLabelledbyProp ?? (!ariaLabelProp ? field?.labelId : undefined);
  const resolvedGroupAriaLabel =
    ariaLabelProp ??
    (readOnly
      ? isZh
        ? `评分 ${currentValue} / ${safeMax}`
        : `Rated ${currentValue} out of ${safeMax}`
      : resolvedLabelledBy || field?.hasLabel
        ? undefined
        : isZh
          ? "评分"
          : "Rating");

  return (
    <div
      ref={(node) => {
        rootRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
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
          required={required}
        />
      )}
      <div className="inline-flex items-center gap-2.5">
        <div
          role={readOnly ? "img" : "radiogroup"}
          aria-label={resolvedGroupAriaLabel}
          aria-labelledby={resolvedLabelledBy}
          aria-describedby={describedBy}
          aria-disabled={disabled || undefined}
          aria-invalid={hasError || undefined}
          aria-required={required || undefined}
          onMouseLeave={() => {
            if (interactive) setHoverValue(null);
          }}
          className={toneCn(
            "inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]",
            disabled && "opacity-[var(--tone-opacity-disabled,0.45)]",
            hasError && "ring-1 ring-[var(--tone-danger)]",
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
            const isChecked = currentValue === index || (allowHalf && currentValue === index - 0.5);
            const isTabStop = interactive && index === activeTabIndex;
            const pulseCount = Math.ceil(commitPulse.target);
            const isPulsed = commitPulse.id > 0 && index <= pulseCount;
            const isLeadPulse = commitPulse.id > 0 && index === pulseCount;
            const tierLabel = labels?.[i];
            const isHalfChecked = allowHalf && currentValue === index - 0.5;
            const announcedScore = isHalfChecked ? index - 0.5 : index;
            const itemAriaLabel = tierLabel
              ? `${announcedScore} / ${safeMax} (${tierLabel})`
              : isZh
                ? `${announcedScore} 分（共 ${safeMax} 分）`
                : `${announcedScore} out of ${safeMax}`;

            if (readOnly) {
              return (
                <span key={index} className="inline-flex items-center justify-center p-0.5">
                  <RatingGlyph
                    shape={shape}
                    fillState={fillState}
                    px={px}
                    motionMode={motionMode}
                    isRtl={isRtl}
                  />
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
                transition={tapSpringTx}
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
                  "tone-focus tone-touch-target inline-flex min-h-[32px] min-w-[32px] items-center justify-center rounded-[var(--tone-radius-sm)] p-1 outline-none [@media(hover:none),(pointer:coarse)]:min-h-[40px] [@media(hover:none),(pointer:coarse)]:min-w-[40px]",
                  interactive ? "cursor-pointer" : "cursor-not-allowed"
                )}
              >
                <RatingGlyph
                  shape={shape}
                  fillState={fillState}
                  px={px}
                  motionMode={motionMode}
                  pulseId={commitPulse.id}
                  pulseDelay={i * 0.032}
                  isPulsed={isPulsed}
                  isLeadPulse={isLeadPulse}
                  isRtl={isRtl}
                />
              </motion.button>
            );
          })}
        </div>

        {(showValue || activeTierLabel) && (
          <div className="inline-flex items-center gap-1.5 text-[length:var(--tone-text-sm)]">
            {showValue && (
              <span className="tone-tabular inline-flex items-center font-semibold text-[var(--tone-ink)]">
                <AnimatedRatingValue
                  text={allowHalf ? displayValue.toFixed(1) : String(displayValue)}
                  direction={direction}
                  reduced={reduced}
                />
                <span className="font-normal text-[var(--tone-ink-muted)]">&nbsp;/ {safeMax}</span>
              </span>
            )}
            {labels && (
              <span className="relative inline-grid h-[1.35em] items-center overflow-hidden font-medium text-[var(--tone-ink-muted)]">
                {labels.map((tierLabel, idx) => (
                  <span
                    key={`${idx}-${tierLabel}`}
                    aria-hidden="true"
                    className="pointer-events-none invisible col-start-1 row-start-1 whitespace-nowrap select-none"
                  >
                    {tierLabel}
                  </span>
                ))}
                <AnimatePresence initial={false} mode="popLayout" custom={direction}>
                  {activeTierLabel && (
                    <motion.span
                      key={activeTierLabel}
                      custom={direction}
                      variants={ratingSlideVariants}
                      initial={reduced ? false : "enter"}
                      animate="center"
                      exit={reduced ? undefined : "exit"}
                      transition={labelSlideTx}
                      className="col-start-1 row-start-1 inline-block whitespace-nowrap"
                    >
                      {activeTierLabel}
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
            )}
          </div>
        )}
      </div>

      <ToneCollapse open={showInlineError} unmountOnExit>
        <p
          id={inlineErrorId}
          role="alert"
          className="flex items-center gap-1.5 pt-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-danger-ink)]"
        >
          <AlertCircle size={12} strokeWidth={1.5} absoluteStrokeWidth className="shrink-0" />
          <span>{errorMessage ?? lastErrorRef.current}</span>
        </p>
      </ToneCollapse>
    </div>
  );
});

ToneRating.displayName = "ToneRating";

export const Rating = ToneRating;
export type RatingSize = ToneRatingSize;
export type RatingShape = ToneRatingShape;
export type RatingTone = ToneRatingTone;
export type RatingProps = ToneRatingProps;
