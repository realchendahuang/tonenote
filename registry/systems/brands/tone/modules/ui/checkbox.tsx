"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import * as React from "react";
import { toneCn } from "../cn";

export interface ToneCheckboxProps {
  checked?: boolean | "indeterminate";
  defaultChecked?: boolean | "indeterminate";
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  ariaLabel?: string;
  id?: string;
  name?: string;
  value?: string;
  required?: boolean;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  className?: string;
}

export const ToneCheckbox = React.forwardRef<HTMLButtonElement, ToneCheckboxProps>(function ToneCheckbox(
  {
    checked: controlledChecked,
    defaultChecked = false,
    onCheckedChange,
    label,
    disabled = false,
    ariaLabel,
    id: idProp,
    name,
    value,
    required,
    "aria-invalid": ariaInvalidProp,
    "aria-describedby": ariaDescribedbyProp,
    "aria-labelledby": ariaLabelledbyProp,
    className = "",
  },
  forwardedRef
) {
  const autoId = React.useId();
  const id = idProp ?? autoId;
  const [uncontrolledChecked, setUncontrolledChecked] = React.useState<boolean | "indeterminate">(
    defaultChecked
  );
  const isControlled = controlledChecked !== undefined;
  const checked = isControlled ? controlledChecked : uncontrolledChecked;
  const isChecked = checked === true;
  const isIndeterminate = checked === "indeterminate";
  const isActive = isChecked || isIndeterminate;

  const box = (
    <BaseCheckbox.Root
      ref={forwardedRef as React.Ref<HTMLElement>}
      render={<button type="button" />}
      nativeButton={true}
      id={id}
      checked={isChecked}
      indeterminate={isIndeterminate}
      disabled={disabled}
      required={required}
      aria-label={ariaLabelledbyProp && !ariaLabel ? undefined : (ariaLabel ?? label ?? "Checkbox")}
      aria-labelledby={ariaLabelledbyProp}
      aria-describedby={ariaDescribedbyProp}
      aria-invalid={ariaInvalidProp}
      onCheckedChange={(next) => {
        if (disabled) return;
        const nextBool = Boolean(next);
        if (!isControlled) setUncontrolledChecked(nextBool);
        onCheckedChange?.(nextBool);
      }}
      className={toneCn(
        "tone-pressable tone-focus tone-touch-target inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border transition-colors duration-[var(--tone-dur-micro)]",
        isActive
          ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
          : "border-[var(--tone-border-control)] bg-[var(--tone-bg-input)] hover:border-[var(--tone-border-hover)]",
        disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
        !label && className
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
            data-checked={isChecked ? "true" : "false"}
            className="tone-checkbox-path"
          />
          <path
            d="M4 8H12"
            pathLength={1}
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            data-checked={isIndeterminate ? "true" : "false"}
            className="tone-checkbox-path"
          />
        </svg>
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );

  const hiddenInput =
    name && isChecked ? (
      <input type="hidden" name={name} value={value ?? "on"} disabled={disabled} />
    ) : null;

  if (!label) {
    if (!hiddenInput) return box;
    return (
      <>
        {hiddenInput}
        {box}
      </>
    );
  }

  return (
    <div className={toneCn("inline-flex min-w-0 items-center gap-2", className)}>
      {hiddenInput}
      {box}
      <label
        htmlFor={id}
        className={`truncate text-[length:var(--tone-text-caption)] font-medium select-none ${
          disabled
            ? "cursor-not-allowed text-[var(--tone-ink-faint)]"
            : "cursor-pointer text-[var(--tone-ink)]"
        }`}
      >
        {label}
      </label>
    </div>
  );
});

export const Checkbox = ToneCheckbox;
export type CheckboxProps = ToneCheckboxProps;
