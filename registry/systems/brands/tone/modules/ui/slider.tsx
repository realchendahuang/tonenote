"use client";

import { Slider as BaseSlider } from "@base-ui/react/slider";
import * as React from "react";
import { toneCn } from "../cn";
import { useToneFieldContext, useToneFormError } from "./field";

export type ToneSliderValue = number | [number, number];

export interface ToneSliderProps<T extends ToneSliderValue = number> {
  /** Single scalar or `[min, max]` dual-thumb range value. */
  value?: T;
  defaultValue?: T;
  onValueChange?: (val: T) => void;
  min?: number;
  max?: number;
  step?: number;
  marks?: ReadonlyArray<number | { value: number; label?: string }>;
  tone?: "primary" | "accent";
  label?: string;
  formatValue?: (v: number) => string;
  showValue?: boolean;
  /** Show a floating value bubble above the active thumb(s) while dragging (default `true`). */
  showDragTooltip?: boolean;
  disabled?: boolean;
  id?: string;
  name?: string;
  "aria-label"?: string;
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  className?: string;
}

function ToneSliderInner<T extends ToneSliderValue = number>(
  {
    value: controlledValue,
    defaultValue,
    onValueChange,
    min = 0,
    max = 100,
    step = 1,
    marks,
    tone = "primary",
    label,
    formatValue,
    showValue = true,
    showDragTooltip = true,
    disabled: disabledProp,
    id: idProp,
    name,
    "aria-label": ariaLabelProp,
    "aria-describedby": ariaDescribedbyProp,
    "aria-labelledby": ariaLabelledbyProp,
    className = "",
  }: ToneSliderProps<T>,
  forwardedRef: React.ForwardedRef<HTMLInputElement>
) {
  const fieldCtx = useToneFieldContext();
  const resolvedName = name ?? fieldCtx?.name;
  const formError = useToneFormError(resolvedName);
  const autoId = React.useId();
  const id = idProp ?? fieldCtx?.controlId ?? autoId;
  const effectiveDisabled = Boolean(disabledProp ?? fieldCtx?.disabled);
  const labelId = `${id}-label`;
  const describedBy =
    [ariaDescribedbyProp, fieldCtx?.descriptionId, fieldCtx?.errorId].filter(Boolean).join(" ") ||
    undefined;
  const hasError = Boolean(fieldCtx?.invalid) || Boolean(!fieldCtx && formError);

  const [dragging, setDragging] = React.useState(false);
  const [activeThumbIdx, setActiveThumbIdx] = React.useState<number | null>(null);
  const [uncontrolledValue, setUncontrolledValue] = React.useState<ToneSliderValue>(
    () => (defaultValue !== undefined ? defaultValue : min)
  );
  const isControlled = controlledValue !== undefined;
  const currentValue: ToneSliderValue = isControlled ? controlledValue : uncontrolledValue;
  const isRange = Array.isArray(currentValue);
  const rangePair: [number, number] = isRange
    ? [currentValue[0], currentValue[1]]
    : [min, currentValue];

  const span = max > min ? max - min : 100;
  const toPct = (v: number) => Math.min(100, Math.max(0, ((v - min) / span) * 100));
  const fmt = (v: number) => (formatValue ? formatValue(v) : String(v));

  const normalizedMarks = React.useMemo(() => {
    if (!marks || marks.length === 0 || max <= min) return [];
    return marks
      .map((m) => (typeof m === "number" ? { value: m, label: undefined } : m))
      .filter((m) => Number.isFinite(m.value) && m.value >= min && m.value <= max)
      .map((m) => ({
        ...m,
        pct: ((m.value - min) / (max - min)) * 100,
      }));
  }, [marks, min, max]);

  const hasMarkLabels = normalizedMarks.some((m) => m.label !== undefined);
  const p0 = isRange ? toPct(rangePair[0]) : toPct(currentValue as number);
  const p1 = isRange ? toPct(rangePair[1]) : p0;
  const mergeRangeBubbles = isRange && Math.abs(p1 - p0) < 16;

  return (
    <div className={toneCn("w-full min-w-0 space-y-2", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between gap-2 text-[length:var(--tone-text-sm)]">
          {label ? (
            <label id={labelId} htmlFor={id} className="font-medium text-[var(--tone-ink)]">
              {label}
            </label>
          ) : (
            <span />
          )}
          {showValue && (
            <span className="tone-tabular font-semibold text-[var(--tone-ink)]">
              {isRange ? `${fmt(rangePair[0])} – ${fmt(rangePair[1])}` : fmt(currentValue as number)}
            </span>
          )}
        </div>
      )}
      <BaseSlider.Root
        value={isRange ? rangePair : (currentValue as number)}
        min={min}
        max={max}
        step={step}
        disabled={effectiveDisabled}
        name={resolvedName}
        onValueChange={(next) => {
          if (isRange) {
            const arr = Array.isArray(next) ? next : [rangePair[0], next];
            const a = typeof arr[0] === "number" && Number.isFinite(arr[0]) ? arr[0] : rangePair[0];
            const b = typeof arr[1] === "number" && Number.isFinite(arr[1]) ? arr[1] : rangePair[1];
            const pair: [number, number] = a <= b ? [a, b] : [b, a];
            if (!isControlled) setUncontrolledValue(pair);
            onValueChange?.(pair as T);
          } else {
            const v = Array.isArray(next) ? next[0] : next;
            if (typeof v === "number" && Number.isFinite(v)) {
              if (!isControlled) setUncontrolledValue(v);
              onValueChange?.(v as T);
            }
          }
        }}
        className="w-full"
      >
        <BaseSlider.Control
          onPointerDown={() => {
            if (!effectiveDisabled) setDragging(true);
          }}
          onPointerUp={() => {
            setDragging(false);
            setActiveThumbIdx(null);
          }}
          onPointerCancel={() => {
            setDragging(false);
            setActiveThumbIdx(null);
          }}
          className={toneCn(
            "tone-slider-input relative flex h-5 w-full touch-none items-center select-none",
            effectiveDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
          )}
        >
          {showDragTooltip && dragging && !effectiveDisabled && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 -top-7 z-20"
            >
              {isRange ? (
                mergeRangeBubbles ? (
                  <span
                    style={{ left: `${(p0 + p1) / 2}%` }}
                    className="tone-tabular absolute -translate-x-1/2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-2 py-0.5 text-[length:var(--tone-text-xs)] font-medium whitespace-nowrap text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-sm)]"
                  >
                    {fmt(rangePair[0])} – {fmt(rangePair[1])}
                  </span>
                ) : (
                  <>
                    <span
                      style={{ left: `${p0}%` }}
                      className="tone-tabular absolute -translate-x-1/2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] font-medium whitespace-nowrap text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-sm)]"
                    >
                      {fmt(rangePair[0])}
                    </span>
                    <span
                      style={{ left: `${p1}%` }}
                      className="tone-tabular absolute -translate-x-1/2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] font-medium whitespace-nowrap text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-sm)]"
                    >
                      {fmt(rangePair[1])}
                    </span>
                  </>
                )
              ) : (
                <span
                  style={{ left: `${p0}%` }}
                  className="tone-tabular absolute -translate-x-1/2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] font-medium whitespace-nowrap text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-sm)]"
                >
                  {fmt(currentValue as number)}
                </span>
              )}
            </div>
          )}

          <BaseSlider.Track
            className={toneCn(
              "relative h-1.5 w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-muted)] shadow-[inset_0_1px_1px_rgba(9,9,11,0.06)]",
              hasError && "ring-1 ring-[var(--tone-danger)]"
            )}
          >
            <BaseSlider.Indicator
              className={toneCn(
                "h-full rounded-[var(--tone-radius-pill)]",
                tone === "accent" ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-primary)]"
              )}
            />
          </BaseSlider.Track>

          {isRange ? (
            <>
              <BaseSlider.Thumb
                index={0}
                id={id}
                inputRef={forwardedRef}
                aria-label={ariaLabelProp ? `${ariaLabelProp} min` : undefined}
                aria-describedby={describedBy}
                aria-labelledby={ariaLabelledbyProp ?? (label ? labelId : undefined)}
                data-dragging={dragging && (activeThumbIdx === 0 || activeThumbIdx === null) ? "true" : undefined}
                data-tone={tone}
                onPointerDown={() => setActiveThumbIdx(0)}
                onBlur={() => {
                  setDragging(false);
                  setActiveThumbIdx(null);
                }}
                className="tone-slider-thumb tone-focus h-[18px] w-[18px] origin-center rounded-full outline-none"
              />
              <BaseSlider.Thumb
                index={1}
                aria-label={ariaLabelProp ? `${ariaLabelProp} max` : undefined}
                aria-describedby={describedBy}
                aria-labelledby={ariaLabelledbyProp ?? (label ? labelId : undefined)}
                data-dragging={dragging && (activeThumbIdx === 1 || activeThumbIdx === null) ? "true" : undefined}
                data-tone={tone}
                onPointerDown={() => setActiveThumbIdx(1)}
                onBlur={() => {
                  setDragging(false);
                  setActiveThumbIdx(null);
                }}
                className="tone-slider-thumb tone-focus h-[18px] w-[18px] origin-center rounded-full outline-none"
              />
            </>
          ) : (
            <BaseSlider.Thumb
              id={id}
              inputRef={forwardedRef}
              aria-label={ariaLabelProp}
              aria-describedby={describedBy}
              aria-labelledby={ariaLabelledbyProp ?? (label ? labelId : undefined)}
              data-dragging={dragging ? "true" : undefined}
              data-tone={tone}
              onBlur={() => setDragging(false)}
              className="tone-slider-thumb tone-focus h-[18px] w-[18px] origin-center rounded-full outline-none"
            />
          )}
        </BaseSlider.Control>
      </BaseSlider.Root>
      {normalizedMarks.length > 0 && (
        <div
          aria-hidden="true"
          className={toneCn("relative w-full select-none", hasMarkLabels ? "h-5" : "h-2")}
        >
          {normalizedMarks.map((mark) => {
            const passed = isRange
              ? mark.value >= rangePair[0] && mark.value <= rangePair[1]
              : (currentValue as number) >= mark.value;
            return (
              <div
                key={mark.value}
                style={{ left: `${mark.pct}%` }}
                className="absolute top-0 flex -translate-x-1/2 flex-col items-center gap-0.5"
              >
                <span
                  className={toneCn(
                    "block h-1.5 w-px transition-colors duration-[var(--tone-dur-micro)]",
                    passed ? "bg-[var(--tone-ink)]" : "bg-[var(--tone-border-strong)]"
                  )}
                />
                {mark.label !== undefined && (
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className={toneCn(
                      "tone-tabular text-[length:var(--tone-text-2xs)] leading-none whitespace-nowrap",
                      passed ? "font-medium text-[var(--tone-ink)]" : "text-[var(--tone-ink-faint)]"
                    )}
                  >
                    {mark.label}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export const ToneSlider = React.forwardRef(ToneSliderInner) as <
  T extends ToneSliderValue = number,
>(
  props: ToneSliderProps<T> & { ref?: React.Ref<HTMLInputElement> }
) => React.ReactElement;

export const Slider = ToneSlider;
export type SliderProps<T extends ToneSliderValue = number> = ToneSliderProps<T>;
export type SliderValue = ToneSliderValue;
