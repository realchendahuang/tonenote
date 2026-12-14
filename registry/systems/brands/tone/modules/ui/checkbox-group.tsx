"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { CheckboxGroup as BaseCheckboxGroup } from "@base-ui/react/checkbox-group";
import { AlertCircle } from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { type ToneLocale, triggerToneSound } from "../format";
import { resolveToneTransition, TONE_DURATIONS, TONE_EASE_OUT } from "../motion-tokens";
import { triggerToneHaptic, useToneLocale, useToneMotionMode } from "../runtime";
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
    const isZh = useToneLocale(localeProp) === "zh";
    const motionMode = useToneMotionMode();
    const pathTx = resolveToneTransition(
      {
        pathLength: { duration: TONE_DURATIONS.control, ease: TONE_EASE_OUT },
        opacity: { duration: TONE_DURATIONS.instant, ease: TONE_EASE_OUT },
      },
      motionMode
    );
    const fieldCtx = useToneFieldContext();
    const explicitAriaLabel = ariaLabelKebab ?? ariaLabel;
    const resolvedName = name ?? fieldCtx?.name;
    const formError = useToneFormError(resolvedName);
    const groupId = React.useId();
    const effectiveId = idProp ?? fieldCtx?.controlId;
    const effectiveDisabled = Boolean(disabledProp ?? fieldCtx?.disabled);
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
            className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]"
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
          onValueChange={(next) => {
            triggerToneHaptic("selection");
            if (sound) triggerToneSound("tick");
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
            const itemDisabled = Boolean(effectiveDisabled || opt.disabled);
            const itemId = `${groupId}-${opt.value}`;

            const checkboxBox = (
              <BaseCheckbox.Root
                id={itemId}
                name={resolvedName}
                value={opt.value}
                disabled={itemDisabled}
                render={<button type="button" />}
                nativeButton={true}
                className={toneCn(
                  "tone-pressable tone-press-icon tone-focus tone-touch-target inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] border",
                  checked
                    ? "border-[var(--tone-control-accent,var(--tone-accent))] bg-[var(--tone-control-accent,var(--tone-accent))] text-[var(--tone-ink-on-accent)] shadow-[var(--tone-bevel-solid)]"
                    : hasError
                      ? "border-[var(--tone-danger)] bg-[var(--tone-bg-surface)]"
                      : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] hover:border-[var(--tone-border-hover)]",
                  itemDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
                )}
              >
                <BaseCheckbox.Indicator
                  keepMounted
                  className="inline-flex items-center justify-center"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                    <motion.path
                      d="M2.4 6.2L4.9 8.7L9.6 3.5"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={false}
                      animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
                      transition={pathTx}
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
                    "tone-pressable tone-press-card flex justify-between gap-2.5 rounded-[var(--tone-radius-lg)] border px-3 py-2.5 select-none",
                    opt.description ? "items-start" : "items-center",
                    hasError
                      ? "border-[var(--tone-danger)] bg-[var(--tone-bg-surface)]"
                      : checked
                        ? "border-[var(--tone-primary)] bg-[var(--tone-bg-selected)] shadow-[var(--tone-shadow-xs)]"
                        : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] hover:border-[var(--tone-border-hover)]",
                    itemDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
                  )}
                >
                  <span
                    data-multiline={opt.description ? "true" : undefined}
                    style={
                      {
                        "--tone-control-size": "var(--tone-checkbox-size, 18px)",
                      } as React.CSSProperties
                    }
                    className="tone-control-row min-w-0"
                  >
                    <span className="tone-control-row-leading inline-flex shrink-0">
                      {checkboxBox}
                    </span>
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
                  {opt.meta && (
                    <span className="tone-tabular shrink-0 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
                      {opt.meta}
                    </span>
                  )}
                </label>
              );
            }

            return (
              <div
                key={opt.value}
                data-multiline={opt.description ? "true" : undefined}
                style={
                  {
                    "--tone-control-size": "var(--tone-checkbox-size, 18px)",
                  } as React.CSSProperties
                }
                className="tone-control-row min-w-0"
              >
                <span className="tone-control-row-leading inline-flex shrink-0">{checkboxBox}</span>
                <label
                  htmlFor={itemId}
                  className={toneCn(
                    "tone-control-row-body min-w-0 select-none",
                    itemDisabled
                      ? "cursor-not-allowed text-[var(--tone-ink-faint)]"
                      : "cursor-pointer text-[var(--tone-ink)]"
                  )}
                >
                  <span className="flex items-center gap-1.5 text-[length:var(--tone-text-caption)] font-medium">
                    {opt.icon && (
                      <span className="inline-flex shrink-0 text-[var(--tone-ink-muted)]">
                        {opt.icon}
                      </span>
                    )}
                    <span>{opt.label}</span>
                  </span>
                  {opt.description && (
                    <span className="block text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)]">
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
