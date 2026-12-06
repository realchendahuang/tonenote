"use client";

import { Switch as BaseSwitch } from "@base-ui/react/switch";
import * as React from "react";
import { toneCn } from "../cn";
import { triggerToneSound } from "../format";
import { triggerToneHaptic } from "../portal";
import { useToneFieldContext, useToneFormError } from "./field";

export interface ToneSwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  description?: string;
  tone?: "primary" | "accent";
  disabled?: boolean;
  haptic?: boolean;
  sound?: boolean;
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

export const ToneSwitch = React.forwardRef<HTMLButtonElement, ToneSwitchProps>(function ToneSwitch(
  {
    checked: controlledChecked,
    defaultChecked = false,
    onCheckedChange,
    label,
    description,
    tone = "primary",
    disabled: disabledProp,
    haptic = true,
    sound = true,
    ariaLabel,
    id: idProp,
    name,
    value,
    required: requiredProp,
    "aria-invalid": ariaInvalidProp,
    "aria-describedby": ariaDescribedbyProp,
    "aria-labelledby": ariaLabelledbyProp,
    className = "",
  },
  forwardedRef
) {
  const fieldCtx = useToneFieldContext();
  const resolvedName = name ?? fieldCtx?.name;
  const formError = useToneFormError(resolvedName);
  const autoId = React.useId();
  const switchId = idProp ?? fieldCtx?.controlId ?? autoId;
  const effectiveDisabled = Boolean(disabledProp ?? fieldCtx?.disabled);
  const effectiveRequired = Boolean(requiredProp ?? fieldCtx?.required);
  const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
  const hasError = isAriaInvalid || Boolean(fieldCtx?.invalid) || Boolean(!fieldCtx && formError);
  const describedBy =
    [ariaDescribedbyProp, fieldCtx?.descriptionId, fieldCtx?.errorId].filter(Boolean).join(" ") ||
    undefined;

  const [uncontrolledChecked, setUncontrolledChecked] = React.useState<boolean>(defaultChecked);
  const isControlled = controlledChecked !== undefined;
  const checked = isControlled ? controlledChecked : uncontrolledChecked;

  const toggleButton = (
    <BaseSwitch.Root
      ref={forwardedRef as React.Ref<HTMLElement>}
      render={<button type="button" />}
      nativeButton={true}
      id={switchId}
      data-tone={tone}
      checked={checked}
      disabled={effectiveDisabled}
      required={effectiveRequired}
      aria-label={ariaLabelledbyProp && !ariaLabel ? undefined : (ariaLabel ?? label ?? "Toggle")}
      aria-labelledby={ariaLabelledbyProp}
      aria-describedby={describedBy}
      aria-invalid={hasError ? true : ariaInvalidProp}
      onCheckedChange={(next) => {
        if (effectiveDisabled) return;
        if (haptic) triggerToneHaptic("selection");
        if (sound) triggerToneSound(next ? "toggle-on" : "toggle-off");
        if (!isControlled) setUncontrolledChecked(next);
        onCheckedChange?.(next);
      }}
      className={toneCn(
        "tone-switch tone-focus tone-touch-target shrink-0 border",
        checked
          ? tone === "accent"
            ? "border-[var(--tone-accent)] bg-[var(--tone-accent)]"
            : "border-[var(--tone-primary)] bg-[var(--tone-primary)]"
          : hasError
            ? "border-[var(--tone-danger)] bg-[var(--tone-switch-track)] shadow-[inset_0_1px_2px_rgba(9,9,11,0.08)]"
            : "border-[var(--tone-border)] bg-[var(--tone-switch-track)] shadow-[inset_0_1px_2px_rgba(9,9,11,0.08)]",
        effectiveDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
        !label && className
      )}
    >
      <BaseSwitch.Thumb aria-hidden="true" className="tone-switch-thumb" />
    </BaseSwitch.Root>
  );

  const hiddenInput =
    resolvedName && checked ? (
      <input type="hidden" name={resolvedName} value={value ?? "on"} disabled={effectiveDisabled} />
    ) : null;

  if (!label) {
    if (!hiddenInput) return toggleButton;
    return (
      <>
        {hiddenInput}
        {toggleButton}
      </>
    );
  }

  return (
    <div
      className={toneCn(
        "inline-flex min-w-0 gap-2.5",
        description ? "items-start" : "items-center",
        className
      )}
    >
      {hiddenInput}
      <span className={description ? "mt-0.5 inline-flex" : "inline-flex"}>{toggleButton}</span>
      <label
        htmlFor={switchId}
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className={toneCn(
          "min-w-0 select-none",
          effectiveDisabled
            ? "cursor-not-allowed text-[var(--tone-ink-faint)]"
            : "cursor-pointer text-[var(--tone-ink)]"
        )}
      >
        <span className="block truncate text-[length:var(--tone-text-caption)] font-medium">
          {label}
        </span>
        {description && (
          <span className="block text-[length:var(--tone-text-xs)] leading-relaxed text-[var(--tone-ink-muted)]">
            {description}
          </span>
        )}
      </label>
    </div>
  );
});

export const Switch = ToneSwitch;
export type SwitchProps = ToneSwitchProps;
