"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import * as React from "react";
import { toneCn } from "../cn";
import { triggerToneSound } from "../format";
import { useToneLiquidCap } from "../glass-controls";
import { triggerToneHaptic } from "../portal";
import { useToneFieldContext, useToneFormError } from "./field";

export interface ToneCheckboxProps {
  checked?: boolean | "indeterminate";
  defaultChecked?: boolean | "indeterminate";
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  description?: string;
  /** Physical checkbox size (`"sm"` 18px, `"md"` 22px default, `"lg"` 26px). */
  size?: "sm" | "md" | "lg";
  /** Optional custom checked fill color (defaults to Apple sky-blue `#3291ff`). */
  accentColor?: string;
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

export const ToneCheckbox = React.forwardRef<HTMLButtonElement, ToneCheckboxProps>(function ToneCheckbox(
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
  const [pressed, setPressed] = React.useState(false);
  const isControlled = controlledChecked !== undefined;
  const checked = isControlled ? controlledChecked : uncontrolledChecked;
  const isChecked = checked === true;
  const isIndeterminate = checked === "indeterminate";
  const isActive = isChecked || isIndeterminate;
  const boxSize = size === "sm" ? 18 : size === "lg" ? 26 : 22;

  const { hostRef, canvasRef } = useToneLiquidCap({
    checked: isChecked,
    indeterminate: isIndeterminate,
    pressed,
    disabled: effectiveDisabled,
    boxSize,
    accentColor: hasError ? "#ff383c" : accentColor,
  });

  React.useEffect(() => {
    if (!pressed) return;
    const stop = () => setPressed(false);
    window.addEventListener("pointerup", stop, { passive: true });
    window.addEventListener("pointercancel", stop, { passive: true });
    return () => {
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("pointercancel", stop);
    };
  }, [pressed]);

  const box = (
    <span
      ref={hostRef}
      style={{ width: boxSize, height: boxSize }}
      className={toneCn(
        "relative inline-flex shrink-0 items-center justify-center overflow-visible",
        !label && className
      )}
    >
      <canvas
        ref={canvasRef}
        data-tone-glass-skip=""
        aria-hidden="true"
        style={{
          position: "absolute",
          zIndex: 15,
          maxWidth: "none",
          pointerEvents: "none",
          width: 0,
          height: 0,
        }}
      />
      <BaseCheckbox.Root
        ref={forwardedRef as React.Ref<HTMLElement>}
        render={<button type="button" />}
        nativeButton={true}
        id={id}
        checked={isChecked}
        indeterminate={isIndeterminate}
        disabled={effectiveDisabled}
        required={effectiveRequired}
        aria-label={ariaLabelledbyProp && !ariaLabel ? undefined : (ariaLabel ?? label ?? "Checkbox")}
        aria-labelledby={ariaLabelledbyProp}
        aria-describedby={describedBy}
        aria-invalid={hasError ? true : ariaInvalidProp}
        onPointerDown={() => {
          if (!effectiveDisabled) setPressed(true);
        }}
        onPointerUp={() => setPressed(false)}
        onPointerCancel={() => setPressed(false)}
        onKeyDown={(e) => {
          if (!effectiveDisabled && e.key === " ") setPressed(true);
        }}
        onKeyUp={(e) => {
          if (e.key === " ") setPressed(false);
        }}
        onBlur={() => setPressed(false)}
        onCheckedChange={(next) => {
          if (effectiveDisabled) return;
          const nextBool = Boolean(next);
          if (haptic) triggerToneHaptic("selection");
          if (sound) triggerToneSound(nextBool ? "toggle-on" : "toggle-off");
          if (!isControlled) setUncontrolledChecked(nextBool);
          onCheckedChange?.(nextBool);
        }}
        className={toneCn(
          "tone-focus tone-touch-target inline-flex h-full w-full shrink-0 items-center justify-center rounded-[7px] border transition-colors duration-[var(--tone-dur-micro)]",
          isActive
            ? "border-[var(--tone-control-accent,#3291ff)] bg-[var(--tone-control-accent,#3291ff)] text-white"
            : hasError
              ? "border-[var(--tone-danger)] bg-[var(--tone-bg-surface)]"
              : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] hover:border-[var(--tone-border-hover)]",
          "[[data-tone-cap-ready='true']_&]:border-transparent [[data-tone-cap-ready='true']_&]:bg-transparent [[data-tone-cap-ready='true']_&]:shadow-none",
          effectiveDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        )}
      >
        <BaseCheckbox.Indicator
          keepMounted
          className="inline-flex items-center justify-center [[data-tone-cap-ready='true']_&]:opacity-0"
        >
          <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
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
    </span>
  );

  const hiddenInput =
    resolvedName && isChecked ? (
      <input type="hidden" name={resolvedName} value={value ?? "on"} disabled={effectiveDisabled} />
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
    <div
      className={toneCn(
        "inline-flex min-w-0 gap-2.5",
        description ? "items-start" : "items-center",
        className
      )}
    >
      {hiddenInput}
      <span className={description ? "mt-0.5 inline-flex" : "inline-flex"}>{box}</span>
      <label
        htmlFor={id}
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

export const Checkbox = ToneCheckbox;
export type CheckboxProps = ToneCheckboxProps;
