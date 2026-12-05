"use client";

import { Switch as BaseSwitch } from "@base-ui/react/switch";
import * as React from "react";
import { toneCn } from "../cn";
import { triggerToneSound } from "../format";
import { triggerToneHaptic } from "../portal";

export interface ToneSwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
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
    tone = "primary",
    disabled = false,
    haptic = true,
    sound = true,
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
  const switchId = idProp ?? autoId;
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
      disabled={disabled}
      required={required}
      aria-label={ariaLabelledbyProp && !ariaLabel ? undefined : (ariaLabel ?? label ?? "Toggle")}
      aria-labelledby={ariaLabelledbyProp}
      aria-describedby={ariaDescribedbyProp}
      aria-invalid={ariaInvalidProp}
      onCheckedChange={(next) => {
        if (disabled) return;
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
          : "border-[var(--tone-border)] bg-[var(--tone-switch-track)] shadow-[inset_0_1px_2px_rgba(9,9,11,0.08)]",
        disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer",
        !label && className
      )}
    >
      <BaseSwitch.Thumb aria-hidden="true" className="tone-switch-thumb" />
    </BaseSwitch.Root>
  );

  const hiddenInput =
    name && checked ? (
      <input type="hidden" name={name} value={value ?? "on"} disabled={disabled} />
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
    <div className={toneCn("inline-flex min-w-0 items-center gap-2.5", className)}>
      {hiddenInput}
      {toggleButton}
      <label
        htmlFor={switchId}
        style={{ fontFamily: "var(--tone-font-sans)" }}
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

export const Switch = ToneSwitch;
export type SwitchProps = ToneSwitchProps;
