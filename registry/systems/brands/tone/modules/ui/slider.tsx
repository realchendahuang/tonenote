"use client";

import { Slider as BaseSlider } from "@base-ui/react/slider";
import * as React from "react";
import { toneCn } from "../cn";

export interface ToneSliderProps {
  value?: number;
  defaultValue?: number;
  onValueChange?: (val: number) => void;
  min?: number;
  max?: number;
  step?: number;
  marks?: ReadonlyArray<number | { value: number; label?: string }>;
  tone?: "primary" | "accent";
  label?: string;
  formatValue?: (v: number) => string;
  showValue?: boolean;
  disabled?: boolean;
  id?: string;
  name?: string;
  "aria-label"?: string;
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  className?: string;
}

export const ToneSlider = React.forwardRef<HTMLInputElement, ToneSliderProps>(function ToneSlider(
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
    disabled = false,
    id: idProp,
    name,
    "aria-label": ariaLabelProp,
    "aria-describedby": ariaDescribedbyProp,
    "aria-labelledby": ariaLabelledbyProp,
    className = "",
  },
  forwardedRef
) {
  const autoId = React.useId();
  const id = idProp ?? autoId;
  const labelId = `${id}-label`;
  const [dragging, setDragging] = React.useState(false);
  const [uncontrolledValue, setUncontrolledValue] = React.useState<number>(
    () => defaultValue ?? min
  );
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : uncontrolledValue;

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
              {formatValue ? formatValue(value) : value}
            </span>
          )}
        </div>
      )}
      <BaseSlider.Root
        value={value}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        name={name}
        onValueChange={(next) => {
          const v = Array.isArray(next) ? next[0] : next;
          if (typeof v === "number" && Number.isFinite(v)) {
            if (!isControlled) setUncontrolledValue(v);
            onValueChange?.(v);
          }
        }}
        className="w-full"
      >
        <BaseSlider.Control
          onPointerDown={() => {
            if (!disabled) setDragging(true);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          className={toneCn(
            "tone-slider-input relative flex h-5 w-full touch-none items-center select-none",
            disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
          )}
        >
          <BaseSlider.Track className="relative h-1.5 w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-muted)] shadow-[inset_0_1px_1px_rgba(9,9,11,0.06)]">
            <BaseSlider.Indicator
              className={toneCn(
                "h-full rounded-[var(--tone-radius-pill)]",
                tone === "accent" ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-primary)]"
              )}
            />
          </BaseSlider.Track>
          <BaseSlider.Thumb
            id={id}
            inputRef={forwardedRef}
            aria-label={ariaLabelProp}
            aria-describedby={ariaDescribedbyProp}
            aria-labelledby={ariaLabelledbyProp ?? (label ? labelId : undefined)}
            data-dragging={dragging ? "true" : undefined}
            data-tone={tone}
            onBlur={() => setDragging(false)}
            className="tone-slider-thumb tone-focus h-[18px] w-[18px] origin-center rounded-full outline-none"
          />
        </BaseSlider.Control>
      </BaseSlider.Root>
      {normalizedMarks.length > 0 && (
        <div
          aria-hidden="true"
          className={toneCn("relative w-full select-none", hasMarkLabels ? "h-5" : "h-2")}
        >
          {normalizedMarks.map((mark) => {
            const passed = value >= mark.value;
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
});

export const Slider = ToneSlider;
export type SliderProps = ToneSliderProps;
