"use client";

import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";
import { AlertCircle } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { isToneZhLocale, type ToneLocale, triggerToneSound } from "../format";
import { triggerToneHaptic, useToneLocale } from "../runtime";
import { ToneCheckbox } from "./checkbox";
import { useToneFieldContext, useToneFormError } from "./field";
import { ToneCollapse } from "./presence";

export interface ToneCheckboxGroupOption {
  value: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  meta?: string;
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
  required?: boolean;
  sound?: boolean;
  id?: string;
  name?: string;
  error?: string | boolean | null;
  locale?: ToneLocale;
  ariaLabel?: string;
  "aria-label"?: string;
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
      disabled: disabledProp,
      required: requiredProp,
      sound = true,
      id: idProp,
      name,
      error,
      locale: localeProp,
      ariaLabel,
      "aria-label": ariaLabelKebab,
      "aria-invalid": ariaInvalidProp,
      "aria-describedby": ariaDescribedbyProp,
      "aria-labelledby": ariaLabelledbyProp,
      className = "",
    },
    ref
  ) {
    const isZh = isToneZhLocale(useToneLocale(localeProp));
    const fieldCtx = useToneFieldContext();
    const explicitAriaLabel = ariaLabelKebab ?? ariaLabel;
    const resolvedName = name ?? fieldCtx?.name;
    const formError = useToneFormError(resolvedName);
    const groupId = React.useId();
    const effectiveId = idProp ?? fieldCtx?.controlId;
    const effectiveDisabled = Boolean(disabledProp ?? fieldCtx?.disabled);
    const effectiveRequired = Boolean(requiredProp ?? fieldCtx?.required);
    const inheritedError = fieldCtx ? null : formError;
    const labelId = label ? `${groupId}-label` : undefined;
    const errorId = `${groupId}-error`;
    const [uncontrolled, setUncontrolled] = React.useState<string[]>(() => [...defaultValue]);
    const isControlled = controlledValue !== undefined;
    const activeValues = isControlled ? controlledValue : uncontrolled;
    const allValues = React.useMemo(() => options.map((o) => o.value), [options]);

    const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
    const hasError =
      Boolean(error) || isAriaInvalid || Boolean(fieldCtx?.invalid) || Boolean(inheritedError);
    const errorMessage =
      typeof error === "string" && error.length > 0
        ? error
        : error === false
          ? null
          : inheritedError;
    const showInlineError = Boolean(errorMessage && !fieldCtx?.errorMessage);
    const lastErrorRef = React.useRef<string | null>(errorMessage);
    if (errorMessage) lastErrorRef.current = errorMessage;
    const describedBy =
      [
        ariaDescribedbyProp,
        fieldCtx?.descriptionId,
        fieldCtx?.errorId,
        errorMessage ? errorId : undefined,
      ]
        .filter(Boolean)
        .join(" ") || undefined;

    const resolvedLabelledBy =
      ariaLabelledbyProp ?? labelId ?? (!explicitAriaLabel ? fieldCtx?.labelId : undefined);
    const resolvedAriaLabel =
      explicitAriaLabel ??
      (resolvedLabelledBy || fieldCtx?.hasLabel ? undefined : isZh ? "复选框组" : "Checkbox group");

    return (
      <div className={toneCn("min-w-0 space-y-2", className)}>
        {label && (
          <div
            id={labelId}
            style={{ fontFamily: "var(--tone-font-sans)" }}
            className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)]"
          >
            {label}
          </div>
        )}
        <BaseCheckboxGroup
          ref={ref}
          id={effectiveId}
          value={activeValues}
          allValues={allValues}
          disabled={effectiveDisabled}
          aria-label={resolvedAriaLabel}
          aria-labelledby={resolvedLabelledBy}
          aria-describedby={describedBy}
          aria-invalid={hasError ? true : ariaInvalidProp}
          aria-required={effectiveRequired || undefined}
          onValueChange={(next) => {
            triggerToneHaptic("selection");
            if (sound) triggerToneSound("tick");
            if (!isControlled) setUncontrolled(next);
            onValueChange?.(next);
          }}
          className={toneCn(
            variant === "cards"
              ? orientation === "horizontal"
                ? "grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3"
                : "space-y-2"
              : orientation === "horizontal"
                ? "flex flex-wrap items-center gap-x-5 gap-y-2"
                : "space-y-2"
          )}
        >
          {options.map((opt, idx) => {
            const checked = activeValues.includes(opt.value);
            const itemDisabled = Boolean(effectiveDisabled || opt.disabled);
            const safeVal = opt.value.replace(/[^a-zA-Z0-9_-]/g, "_");
            const itemId = `${groupId}-${safeVal}-${idx}`;
            const itemLabelId = `${itemId}-lbl`;

            const checkboxBox = (
              <ToneCheckbox
                id={itemId}
                name={resolvedName}
                value={opt.value}
                checked={checked}
                disabled={itemDisabled}
                aria-labelledby={itemLabelId}
                aria-invalid={hasError || undefined}
                haptic={false}
                sound={false}
              />
            );

            if (variant === "cards") {
              return (
                <label
                  key={opt.value}
                  htmlFor={itemId}
                  className={toneCn(
                    "tone-pressable tone-press-card flex justify-between gap-3 rounded-[var(--tone-radius-lg)] border px-3 py-[var(--tone-row-py)] select-none [@media(hover:none),(pointer:coarse)]:min-h-[44px]",
                    !itemDisabled && "tone-lift",
                    opt.description ? "items-start" : "items-center",
                    hasError
                      ? "border-[var(--tone-danger)] bg-[var(--tone-bg-surface)]"
                      : checked
                        ? "border-[var(--tone-accent-border)] bg-[var(--tone-bg-selected)]"
                        : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] hover:border-[var(--tone-border-hover)]",
                    itemDisabled
                      ? "cursor-not-allowed opacity-[var(--tone-opacity-disabled,0.45)]"
                      : "cursor-pointer"
                  )}
                >
                  <span
                    id={itemLabelId}
                    data-multiline={opt.description ? "true" : undefined}
                    style={
                      {
                        "--tone-control-size": "var(--tone-checkbox-size, 16px)",
                      } as React.CSSProperties
                    }
                    className="tone-control-row min-w-0 gap-2"
                  >
                    {opt.icon && (
                      <span className="tone-control-row-leading inline-flex shrink-0 text-[var(--tone-ink-muted)]">
                        {opt.icon}
                      </span>
                    )}
                    <span className="tone-control-row-body min-w-0 space-y-0.5">
                      <span className="block text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                        {opt.label}
                      </span>
                      {opt.description && (
                        <span className="block text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink-muted)]">
                          {opt.description}
                        </span>
                      )}
                    </span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 self-center">
                    {opt.meta && (
                      <span className="tone-tabular text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
                        {opt.meta}
                      </span>
                    )}
                    {checkboxBox}
                  </span>
                </label>
              );
            }

            return (
              <div
                key={opt.value}
                data-multiline={opt.description ? "true" : undefined}
                style={
                  {
                    "--tone-control-size": "var(--tone-checkbox-size, 16px)",
                  } as React.CSSProperties
                }
                className="tone-control-row min-w-0"
              >
                <span className="tone-control-row-leading inline-flex shrink-0">{checkboxBox}</span>
                <label
                  id={itemLabelId}
                  htmlFor={itemId}
                  className={toneCn(
                    "tone-control-row-body min-w-0 transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] select-none",
                    itemDisabled
                      ? "cursor-not-allowed text-[var(--tone-ink-disabled)]"
                      : "cursor-pointer text-[var(--tone-ink)]"
                  )}
                >
                  <span
                    className={toneCn(
                      "flex items-center gap-1.5 text-[length:var(--tone-text-caption)]",
                      opt.description ? "font-medium" : "font-normal"
                    )}
                  >
                    {opt.icon && (
                      <span className="inline-flex shrink-0 text-[var(--tone-ink-muted)]">
                        {opt.icon}
                      </span>
                    )}
                    <span>{opt.label}</span>
                  </span>
                  {opt.description && (
                    <span className="block text-[length:var(--tone-text-caption)] font-normal text-[var(--tone-ink-muted)]">
                      {opt.description}
                    </span>
                  )}
                </label>
              </div>
            );
          })}
        </BaseCheckboxGroup>
        <ToneCollapse open={showInlineError} unmountOnExit>
          <p
            id={errorId}
            role="alert"
            className="flex items-center gap-1.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-danger-ink)]"
          >
            <AlertCircle size={12} strokeWidth={1.5} absoluteStrokeWidth className="shrink-0" />
            <span>{errorMessage ?? lastErrorRef.current}</span>
          </p>
        </ToneCollapse>
      </div>
    );
  }
);

ToneCheckboxGroup.displayName = "ToneCheckboxGroup";

export const CheckboxGroup = ToneCheckboxGroup;
export type CheckboxGroupOption = ToneCheckboxGroupOption;
export type CheckboxGroupProps = ToneCheckboxGroupProps;
