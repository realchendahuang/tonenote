"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";
import { AlertCircle } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { triggerToneHaptic } from "../portal";

export interface ToneCheckboxGroupOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface ToneCheckboxGroupProps {
  options: ReadonlyArray<ToneCheckboxGroupOption>;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  label?: string;
  orientation?: "vertical" | "horizontal";
  variant?: "list" | "cards";
  disabled?: boolean;
  name?: string;
  error?: string | boolean | null;
  ariaLabel?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  className?: string;
}

/**
 * Accessible multi-select checkbox group powered by `@base-ui/react/checkbox-group` with list and card layouts.
 */
export const ToneCheckboxGroup = React.forwardRef<HTMLDivElement, ToneCheckboxGroupProps>(
  function ToneCheckboxGroup(
    {
      options,
      value: controlledValue,
      defaultValue = [],
      onValueChange,
      label,
      orientation = "vertical",
      variant = "list",
      disabled = false,
      name,
      error,
      ariaLabel,
      "aria-invalid": ariaInvalidProp,
      "aria-describedby": ariaDescribedbyProp,
      "aria-labelledby": ariaLabelledbyProp,
      className = "",
    },
    ref
  ) {
    const groupId = React.useId();
    const labelId = label ? `${groupId}-label` : undefined;
    const errorId = `${groupId}-error`;
    const [uncontrolled, setUncontrolled] = React.useState<string[]>(() => [...defaultValue]);
    const isControlled = controlledValue !== undefined;
    const activeValues = isControlled ? controlledValue : uncontrolled;
    const allValues = React.useMemo(() => options.map((o) => o.value), [options]);

    const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
    const hasError = Boolean(error) || isAriaInvalid;
    const errorMessage = typeof error === "string" && error.length > 0 ? error : null;
    const describedBy =
      [ariaDescribedbyProp, errorMessage ? errorId : undefined].filter(Boolean).join(" ") ||
      undefined;

    return (
      <div className={toneCn("min-w-0 space-y-2", className)}>
        {label && (
          <div
            id={labelId}
            style={{ fontFamily: "var(--tone-font-sans)" }}
            className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]"
          >
            {label}
          </div>
        )}
        <BaseCheckboxGroup
          ref={ref}
          value={activeValues}
          allValues={allValues}
          disabled={disabled}
          aria-label={ariaLabelledbyProp || labelId ? undefined : (ariaLabel ?? "Checkbox group")}
          aria-labelledby={ariaLabelledbyProp ?? labelId}
          aria-describedby={describedBy}
          aria-invalid={hasError ? true : ariaInvalidProp}
          onValueChange={(next) => {
            triggerToneHaptic("selection");
            if (!isControlled) setUncontrolled(next);
            onValueChange?.(next);
          }}
          className={toneCn(
            variant === "cards"
              ? orientation === "horizontal"
                ? "grid grid-cols-1 gap-2 sm:grid-cols-2"
                : "space-y-2"
              : orientation === "horizontal"
                ? "flex flex-wrap items-center gap-x-5 gap-y-2"
                : "space-y-2"
          )}
        >
          {options.map((opt) => {
            const checked = activeValues.includes(opt.value);
            const itemDisabled = Boolean(disabled || opt.disabled);
            const itemId = `${groupId}-${opt.value}`;

            const checkboxBox = (
              <BaseCheckbox.Root
                id={itemId}
                name={name}
                value={opt.value}
                disabled={itemDisabled}
                render={<button type="button" />}
                nativeButton={true}
                className={toneCn(
                  "tone-pressable tone-focus tone-touch-target inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border transition-colors duration-[var(--tone-dur-micro)]",
                  checked
                    ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                    : hasError
                      ? "border-[var(--tone-danger)] bg-[var(--tone-bg-input)]"
                      : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-input)] hover:border-[var(--tone-border-hover)]",
                  itemDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
                )}
              >
                <BaseCheckbox.Indicator keepMounted className="inline-flex items-center justify-center">
                  <svg viewBox="0 0 16 16" fill="none" className="h-3 w-3" aria-hidden="true">
                    <path
                      d="M3.5 8.5L6.5 11.5L12.5 4.5"
                      pathLength={1}
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      data-checked={checked ? "true" : "false"}
                      className="tone-checkbox-path"
                    />
                  </svg>
                </BaseCheckbox.Indicator>
              </BaseCheckbox.Root>
            );

            if (variant === "cards") {
              return (
                <label
                  key={opt.value}
                  htmlFor={itemId}
                  className={toneCn(
                    "flex items-start gap-2.5 rounded-[var(--tone-radius-lg)] border px-3 py-2.5 transition-colors select-none",
                    hasError
                      ? "border-[var(--tone-danger)] bg-[var(--tone-bg-surface)]"
                      : checked
                        ? "border-[var(--tone-primary)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
                        : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] hover:border-[var(--tone-border-hover)]",
                    itemDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
                  )}
                >
                  <span className="mt-0.5 inline-flex">{checkboxBox}</span>
                  <span className="min-w-0 space-y-0.5">
                    <span className="block text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                      {opt.label}
                    </span>
                    {opt.description && (
                      <span className="block text-[length:var(--tone-text-xs)] leading-relaxed text-[var(--tone-ink-muted)]">
                        {opt.description}
                      </span>
                    )}
                  </span>
                </label>
              );
            }

            return (
              <div key={opt.value} className="inline-flex min-w-0 items-start gap-2">
                <span className="mt-0.5 inline-flex">{checkboxBox}</span>
                <label
                  htmlFor={itemId}
                  className={toneCn(
                    "min-w-0 select-none",
                    itemDisabled
                      ? "cursor-not-allowed text-[var(--tone-ink-faint)]"
                      : "cursor-pointer text-[var(--tone-ink)]"
                  )}
                >
                  <span className="block text-[length:var(--tone-text-caption)] font-medium">
                    {opt.label}
                  </span>
                  {opt.description && (
                    <span className="block text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
                      {opt.description}
                    </span>
                  )}
                </label>
              </div>
            );
          })}
        </BaseCheckboxGroup>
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
);

ToneCheckboxGroup.displayName = "ToneCheckboxGroup";

export const CheckboxGroup = ToneCheckboxGroup;
export type CheckboxGroupOption = ToneCheckboxGroupOption;
export type CheckboxGroupProps = ToneCheckboxGroupProps;
