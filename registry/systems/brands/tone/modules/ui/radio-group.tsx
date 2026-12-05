"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { AlertCircle } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";

export interface ToneRadioOption<T extends string = string> {
  value: T;
  label: string;
  meta?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface ToneRadioGroupProps<T extends string = string> {
  value?: T;
  defaultValue?: T;
  onValueChange?: (val: T) => void;
  options: ReadonlyArray<ToneRadioOption<T>>;
  variant?: "list" | "cards";
  orientation?: "vertical" | "horizontal";
  ariaLabel?: string;
  id?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string | boolean | null;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  className?: string;
}

function ToneRadioGroupInner<T extends string = string>(
  {
    value: controlledValue,
    defaultValue,
    onValueChange,
    options,
    variant = "list",
    orientation = "vertical",
    ariaLabel = "Radio group",
    id,
    name,
    disabled = false,
    required,
    error,
    "aria-invalid": ariaInvalidProp,
    "aria-describedby": ariaDescribedbyProp,
    "aria-labelledby": ariaLabelledbyProp,
    className = "",
  }: ToneRadioGroupProps<T>,
  forwardedRef: React.ForwardedRef<HTMLDivElement>
) {
  const errorId = React.useId();
  const [uncontrolledValue, setUncontrolledValue] = React.useState<T | undefined>(
    () => defaultValue
  );
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : uncontrolledValue;

  const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
  const hasError = Boolean(error) || isAriaInvalid;
  const errorMessage = typeof error === "string" && error.length > 0 ? error : null;
  const describedBy =
    [ariaDescribedbyProp, errorMessage ? errorId : undefined].filter(Boolean).join(" ") || undefined;

  return (
    <div className={toneCn("min-w-0", errorMessage && "space-y-1.5", className)}>
      <BaseRadioGroup
        ref={forwardedRef}
        id={id}
        name={name}
        value={value}
        disabled={disabled}
        required={required}
        onValueChange={(next) => {
          if (typeof next === "string") {
            if (!isControlled) setUncontrolledValue(next as T);
            onValueChange?.(next as T);
          }
        }}
        aria-label={ariaLabelledbyProp ? undefined : ariaLabel}
        aria-labelledby={ariaLabelledbyProp}
        aria-describedby={describedBy}
        aria-invalid={hasError ? true : ariaInvalidProp}
        className={toneCn(
          variant === "cards"
            ? orientation === "horizontal"
              ? "grid grid-cols-1 gap-2 sm:grid-cols-3"
              : "space-y-2"
            : orientation === "horizontal"
              ? "flex flex-wrap items-center gap-4"
              : "space-y-2"
        )}
      >
        {options.map((opt) => {
          const checked = opt.value === value;
          const itemDisabled = Boolean(disabled || opt.disabled);
          if (variant === "cards") {
            return (
              <Radio.Root
                key={opt.value}
                value={opt.value}
                disabled={itemDisabled}
                render={<button type="button" />}
                nativeButton={true}
                className={toneCn(
                  "tone-pressable tone-focus flex w-full items-center justify-between gap-3 rounded-[var(--tone-radius-lg)] border px-3 py-[var(--tone-row-py)] text-left transition-colors",
                  hasError
                    ? "border-[var(--tone-danger)] bg-[var(--tone-bg-surface)]"
                    : checked
                      ? "border-[var(--tone-primary)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
                      : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] hover:border-[var(--tone-border-hover)]",
                  itemDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
                )}
              >
                <span className="flex min-w-0 items-center gap-2">
                  {opt.icon && (
                    <span className="shrink-0 text-[var(--tone-ink-muted)]">{opt.icon}</span>
                  )}
                  <span className="truncate text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                    {opt.label}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  {opt.meta && (
                    <span className="tone-tabular text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
                      {opt.meta}
                    </span>
                  )}
                  <span
                    className={toneCn(
                      "inline-flex h-4 w-4 items-center justify-center rounded-full border transition-colors",
                      checked
                        ? "border-[var(--tone-primary)] bg-[var(--tone-primary)]"
                        : hasError
                          ? "border-[var(--tone-danger)]"
                          : "border-[var(--tone-border-strong)]"
                    )}
                  >
                    <Radio.Indicator
                      keepMounted
                      className={toneCn(
                        "h-1.5 w-1.5 rounded-full bg-[var(--tone-ink-on-primary)] transition-transform duration-[var(--tone-dur-micro)]",
                        checked ? "scale-100" : "scale-0"
                      )}
                    />
                  </span>
                </span>
              </Radio.Root>
            );
          }

          return (
            <Radio.Root
              key={opt.value}
              value={opt.value}
              disabled={itemDisabled}
              render={<button type="button" />}
              nativeButton={true}
              className={toneCn(
                "tone-focus inline-flex items-center gap-2 rounded-[var(--tone-radius-sm)] text-[length:var(--tone-text-caption)] font-medium",
                itemDisabled
                  ? "cursor-not-allowed text-[var(--tone-ink-faint)] opacity-50"
                  : "cursor-pointer text-[var(--tone-ink)]"
              )}
            >
              <span
                className={toneCn(
                  "inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors",
                  checked
                    ? "border-[var(--tone-primary)] bg-[var(--tone-primary)]"
                    : hasError
                      ? "border-[var(--tone-danger)] bg-[var(--tone-bg-input)]"
                      : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-input)]"
                )}
              >
                <Radio.Indicator
                  keepMounted
                  className={toneCn(
                    "h-1.5 w-1.5 rounded-full bg-[var(--tone-ink-on-primary)] transition-transform duration-[var(--tone-dur-micro)]",
                    checked ? "scale-100" : "scale-0"
                  )}
                />
              </span>
              <span>{opt.label}</span>
            </Radio.Root>
          );
        })}
      </BaseRadioGroup>
      {errorMessage && (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-danger-ink)]"
        >
          <AlertCircle size={12} strokeWidth={1.5} absoluteStrokeWidth className="shrink-0" />
          <span>{errorMessage}</span>
        </p>
      )}
    </div>
  );
}

export const ToneRadioGroup = React.forwardRef(ToneRadioGroupInner) as <T extends string = string>(
  props: ToneRadioGroupProps<T> & { ref?: React.Ref<HTMLDivElement> }
) => React.ReactElement;

export const RadioGroup = ToneRadioGroup;
export type RadioOption<T extends string = string> = ToneRadioOption<T>;
export type RadioGroupProps<T extends string = string> = ToneRadioGroupProps<T>;
