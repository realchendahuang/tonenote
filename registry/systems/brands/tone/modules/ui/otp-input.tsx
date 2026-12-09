"use client";

import { OTPField as BaseOTPField } from "@base-ui/react/otp-field";
import { AlertCircle } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { type ToneLocale, triggerToneSound } from "../format";
import { triggerToneHaptic, useToneLocale } from "../portal";
import { useToneFieldContext, useToneFormError } from "./field";

export interface ToneOtpInputProps {
  length?: number;
  value?: string;
  defaultValue?: string;
  onChange?: (val: string) => void;
  onComplete?: (val: string) => void;
  /** Character set allowed: `"numeric"` (default 0–9) or `"alphanumeric"` (A–Z, 0–9). */
  type?: "numeric" | "alphanumeric";
  /** Mask entered characters as solid dots (useful for PIN / passcode entry). */
  mask?: boolean;
  /** Visual group separator after specified 1-based slot positions (`true` splits even lengths in half). */
  separator?: boolean | number | ReadonlyArray<number>;
  id?: string;
  name?: string;
  disabled?: boolean;
  error?: string | boolean | null;
  autoFocus?: boolean;
  locale?: ToneLocale;
  ariaLabel?: string;
  "aria-label"?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  className?: string;
}

export const ToneOtpInput = React.forwardRef<HTMLInputElement, ToneOtpInputProps>(
  function ToneOtpInput(
    {
      length = 6,
      value: controlledValue,
      defaultValue = "",
      onChange,
      onComplete,
      type = "numeric",
      mask = false,
      separator = false,
      id: idProp,
      name,
      disabled: disabledProp,
      error,
      autoFocus = false,
      locale: localeProp,
      ariaLabel,
      "aria-label": ariaLabelKebab,
      "aria-invalid": ariaInvalidProp,
      "aria-describedby": ariaDescribedbyProp,
      "aria-labelledby": ariaLabelledbyProp,
      className = "",
    },
    forwardedRef
  ) {
    const isZh = useToneLocale(localeProp) === "zh";
    const fieldCtx = useToneFieldContext();
    const explicitAriaLabel = ariaLabelKebab ?? ariaLabel;
    const resolvedLabelledBy =
      ariaLabelledbyProp ?? (!explicitAriaLabel ? fieldCtx?.labelId : undefined);
    const resolvedAriaLabel =
      explicitAriaLabel ??
      (resolvedLabelledBy || fieldCtx?.hasLabel
        ? undefined
        : isZh
          ? "一次性验证码"
          : "One-time verification code");
    const resolvedName = name ?? fieldCtx?.name;
    const formError = useToneFormError(resolvedName);
    const effectiveId = idProp ?? fieldCtx?.controlId;
    const effectiveDisabled = Boolean(disabledProp ?? fieldCtx?.disabled);
    const inheritedError = fieldCtx ? null : formError;
    const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
    const hasError =
      Boolean(error) || isAriaInvalid || Boolean(fieldCtx?.invalid) || Boolean(inheritedError);
    const errorMessage =
      typeof error === "string" && error.length > 0
        ? error
        : error === false
          ? null
          : inheritedError;
    const errorId = React.useId();
    const describedBy =
      [
        ariaDescribedbyProp,
        fieldCtx?.descriptionId,
        fieldCtx?.errorId,
        errorMessage ? errorId : undefined,
      ]
        .filter(Boolean)
        .join(" ") || undefined;

    const prevLenRef = React.useRef((controlledValue ?? defaultValue).length);

    const separatorSet = React.useMemo(() => {
      if (!separator) return new Set<number>();
      if (separator === true) {
        return length >= 4 ? new Set<number>([Math.floor(length / 2)]) : new Set<number>();
      }
      if (typeof separator === "number") return new Set<number>([separator]);
      return new Set<number>(separator);
    }, [separator, length]);

    const normalizeValue = React.useCallback(
      (raw: string) => (type === "alphanumeric" ? raw.toUpperCase() : raw),
      [type]
    );

    const handleValueChange = React.useCallback(
      (next: string) => {
        if (next.length > prevLenRef.current && next.length < length) {
          triggerToneHaptic("selection");
          triggerToneSound("tick");
        }
        prevLenRef.current = next.length;
        onChange?.(next);
      },
      [length, onChange]
    );

    const handleValueComplete = React.useCallback(
      (next: string) => {
        triggerToneHaptic("success");
        triggerToneSound("confirm");
        onComplete?.(next);
      },
      [onComplete]
    );

    return (
      <div
        className={toneCn("inline-flex min-w-0 flex-col", errorMessage && "space-y-1.5", className)}
      >
        <BaseOTPField.Root
          id={effectiveId}
          name={resolvedName}
          length={length}
          value={controlledValue}
          defaultValue={controlledValue === undefined ? defaultValue : undefined}
          onValueChange={handleValueChange}
          onValueComplete={handleValueComplete}
          validationType={type === "alphanumeric" ? "alphanumeric" : "numeric"}
          normalizeValue={normalizeValue}
          mask={mask}
          disabled={effectiveDisabled}
          autoComplete="one-time-code"
          inputMode={type === "alphanumeric" ? "text" : "numeric"}
          aria-label={resolvedAriaLabel}
          aria-labelledby={resolvedLabelledBy}
          aria-describedby={describedBy}
          aria-invalid={hasError ? true : ariaInvalidProp}
          className="inline-flex items-center gap-1.5 select-none"
        >
          {Array.from({ length }, (_, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && separatorSet.has(idx) && (
                <BaseOTPField.Separator
                  aria-hidden="true"
                  className="mx-0.5 h-[1.5px] w-2 shrink-0 rounded-full bg-[var(--tone-border-strong)]"
                />
              )}
              <BaseOTPField.Input
                ref={idx === 0 ? forwardedRef : undefined}
                autoFocus={autoFocus && idx === 0}
                aria-label={
                  resolvedAriaLabel
                    ? `${resolvedAriaLabel} ${idx + 1}`
                    : isZh
                      ? `第 ${idx + 1} 位验证码`
                      : `Verification code digit ${idx + 1}`
                }
                aria-invalid={hasError ? true : undefined}
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className={toneCn(
                  "tone-tabular tone-focus relative flex h-[var(--tone-control-h-lg)] w-[var(--tone-control-h-md)] items-center justify-center rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-surface)] text-center text-[16px] font-semibold text-[var(--tone-ink)] transition-[border-color,box-shadow,background-color] duration-[var(--tone-dur-micro)] focus:border-[var(--tone-accent)] focus:shadow-[var(--tone-shadow-focus)] focus:outline-none sm:text-[length:var(--tone-text-base)]",
                  hasError ? "border-[var(--tone-danger)]" : "border-[var(--tone-border-control)]",
                  effectiveDisabled && "cursor-not-allowed opacity-45"
                )}
              />
            </React.Fragment>
          ))}
        </BaseOTPField.Root>
        {errorMessage && !fieldCtx?.errorMessage && (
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

ToneOtpInput.displayName = "ToneOtpInput";

export const OtpInput = ToneOtpInput;
export type OtpInputProps = ToneOtpInputProps;
