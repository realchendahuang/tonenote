"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { type ToneLocale, triggerToneSound } from "../format";
import { TONE_EASE_OUT, TONE_REDUCED_TRANSITION } from "../motion-tokens";
import { triggerToneHaptic, useReducedMotion, useToneLocale } from "../portal";
import { useToneFieldContext, useToneFormError } from "./field";

export interface ToneCheckboxProps {
  checked?: boolean | "indeterminate";
  defaultChecked?: boolean | "indeterminate";
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  description?: string;
  /** Physical checkbox size (`"sm"` 16px, `"md"` 18px default, `"lg"` 22px). */
  size?: "sm" | "md" | "lg";
  /** Optional custom checked fill color (defaults to `--tone-accent`). */
  accentColor?: string;
  disabled?: boolean;
  haptic?: boolean;
  sound?: boolean;
  ariaLabel?: string;
  "aria-label"?: string;
  id?: string;
  name?: string;
  value?: string;
  required?: boolean;
  locale?: ToneLocale;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  className?: string;
}

export const ToneCheckbox = React.forwardRef<HTMLButtonElement, ToneCheckboxProps>(
  function ToneCheckbox(
    {
      checked: controlledChecked,
      defaultChecked = false,
      onCheckedChange,
      label,
      description,
      size = "md",
      accentColor,
      disabled: disabledProp,
      haptic = true,
      sound = true,
      ariaLabel,
      "aria-label": ariaLabelKebab,
      id: idProp,
      name,
      value,
      required: requiredProp,
      locale: localeProp,
      "aria-invalid": ariaInvalidProp,
      "aria-describedby": ariaDescribedbyProp,
      "aria-labelledby": ariaLabelledbyProp,
      className = "",
    },
    forwardedRef
  ) {
    const isZh = useToneLocale(localeProp) === "zh";
    const fieldCtx = useToneFieldContext();
    const reduced = useReducedMotion();
    const explicitAriaLabel = ariaLabelKebab ?? ariaLabel;
    const resolvedLabelledBy =
      ariaLabelledbyProp ?? (!label && !explicitAriaLabel ? fieldCtx?.labelId : undefined);
    const resolvedAriaLabel =
      explicitAriaLabel ??
      label ??
      (resolvedLabelledBy || fieldCtx?.hasLabel ? undefined : isZh ? "复选框" : "Checkbox");
    const resolvedName = name ?? fieldCtx?.name;
    const formError = useToneFormError(resolvedName);
    const autoId = React.useId();
    const id = idProp ?? fieldCtx?.controlId ?? autoId;
    const effectiveDisabled = Boolean(disabledProp ?? fieldCtx?.disabled);
    const effectiveRequired = Boolean(requiredProp ?? fieldCtx?.required);
    const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
    const hasError = isAriaInvalid || Boolean(fieldCtx?.invalid) || Boolean(!fieldCtx && formError);
    const describedBy =
      [ariaDescribedbyProp, fieldCtx?.descriptionId, fieldCtx?.errorId].filter(Boolean).join(" ") ||
      undefined;

    const [uncontrolledChecked, setUncontrolledChecked] = React.useState<boolean | "indeterminate">(
      defaultChecked
    );
    const isControlled = controlledChecked !== undefined;
    const checked = isControlled ? controlledChecked : uncontrolledChecked;
    const isChecked = checked === true;
    const isIndeterminate = checked === "indeterminate";
    const isActive = isChecked || isIndeterminate;

    const boxSize = size === "sm" ? 16 : size === "lg" ? 22 : 18;
    const activeBg = hasError
      ? "var(--tone-danger-solid)"
      : accentColor ?? "var(--tone-accent-solid)";

    const box = (
      <BaseCheckbox.Root
        ref={forwardedRef}
        id={id}
        name={resolvedName}
        value={value}
        required={effectiveRequired}
        checked={isChecked}
        indeterminate={isIndeterminate}
        disabled={effectiveDisabled}
        aria-label={resolvedAriaLabel}
        aria-invalid={hasError || undefined}
        aria-describedby={describedBy}
        aria-labelledby={resolvedLabelledBy}
        onCheckedChange={(next) => {
          if (effectiveDisabled) return;
          if (haptic) triggerToneHaptic("selection");
          if (sound) triggerToneSound(next ? "toggle-on" : "toggle-off");
          if (!isControlled) setUncontrolledChecked(next);
          onCheckedChange?.(next);
        }}
        style={{
          width: boxSize,
          height: boxSize,
          ...(isActive
            ? {
                backgroundColor: activeBg,
                borderColor: activeBg,
                color: "var(--tone-ink-on-accent)",
              }
            : undefined),
        }}
        className={toneCn(
          "tone-focus tone-pressable relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border transition-[background-color,border-color,box-shadow,transform] duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-spring-snappy)]",
          isActive
            ? "shadow-[var(--tone-bevel-primary)]"
            : hasError
              ? "border-[var(--tone-danger-solid)] bg-[var(--tone-bg-surface)]"
              : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)] hover:border-[var(--tone-border-hover)]",
          effectiveDisabled && "cursor-not-allowed opacity-45",
          !label && className
        )}
      >
        <BaseCheckbox.Indicator
          keepMounted
          className="flex items-center justify-center"
        >
          {isIndeterminate ? (
            <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <motion.path
                key="indeterminate"
                d="M2.5 6H9.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                initial={false}
                animate={{ pathLength: isActive ? 1 : 0, opacity: isActive ? 1 : 0 }}
                transition={
                  reduced
                    ? TONE_REDUCED_TRANSITION
                    : {
                        pathLength: { duration: 0.18, ease: TONE_EASE_OUT },
                        opacity: { duration: 0.1 },
                      }
                }
              />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <motion.path
                key="check"
                d="M2.4 6.2L4.9 8.7L9.6 3.5"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={false}
                animate={{ pathLength: isActive ? 1 : 0, opacity: isActive ? 1 : 0 }}
                transition={
                  reduced
                    ? TONE_REDUCED_TRANSITION
                    : {
                        pathLength: { duration: 0.2, ease: TONE_EASE_OUT },
                        opacity: { duration: 0.1 },
                      }
                }
              />
            </svg>
          )}
        </BaseCheckbox.Indicator>
      </BaseCheckbox.Root>
    );

    if (!label) return box;

    return (
      <label
        htmlFor={id}
        className={toneCn(
          "inline-flex items-start gap-2.5 select-none",
          effectiveDisabled ? "cursor-not-allowed opacity-55" : "cursor-pointer",
          className
        )}
      >
        <span className="mt-0.5 flex shrink-0">{box}</span>
        <span className="flex flex-col gap-0.5">
          <span className="text-[length:var(--tone-text-caption)] leading-snug font-medium text-[var(--tone-ink)]">
            {label}
          </span>
          {description && (
            <span className="text-[length:var(--tone-text-sm)] leading-snug text-[var(--tone-ink-muted)]">
              {description}
            </span>
          )}
        </span>
      </label>
    );
  }
);

export const Checkbox = ToneCheckbox;
