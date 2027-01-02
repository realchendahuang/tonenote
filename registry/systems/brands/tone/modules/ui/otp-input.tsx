"use client";

import { OTPField as BaseOTPField } from "@base-ui/react/otp-field";
import { AlertCircle } from "lucide-react";
import { useAnimate } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { isToneZhLocale, type ToneLocale, triggerToneSound } from "../format";
import { TONE_ERROR_SHAKE, TONE_SPRING_SNAPPY } from "../motion-tokens";
import { isImeComposing, triggerToneHaptic, useToneLocale, useToneMotionMode } from "../runtime";
import { useToneFieldContext, useToneFormError } from "./field";
import { ToneCollapse } from "./presence";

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

function OtpSlotFrame({
  char,
  reduced,
  children,
}: {
  char: string;
  reduced: boolean;
  children: React.ReactNode;
}) {
  const prevCharRef = React.useRef(char);
  const [slotScope, animateSlot] = useAnimate();

  React.useEffect(() => {
    const prev = prevCharRef.current;
    prevCharRef.current = char;
    if (reduced || !char || char === prev || !slotScope.current) return;
    const controls = animateSlot(slotScope.current, { scale: [0.9, 1] }, TONE_SPRING_SNAPPY);
    return () => {
      controls.stop();
    };
  }, [char, reduced, slotScope, animateSlot]);

  return (
    <span ref={slotScope} className="inline-flex">
      {children}
    </span>
  );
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
    const isZh = isToneZhLocale(useToneLocale(localeProp));
    const motionMode = useToneMotionMode();
    const reduced = motionMode !== "normal";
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
    const fallbackId = React.useId();
    const effectiveId = idProp ?? fieldCtx?.controlId ?? fallbackId;
    const needsSrLabel = !resolvedLabelledBy && !fieldCtx?.hasLabel;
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
    const showInlineError = Boolean(errorMessage && !fieldCtx?.errorMessage);
    const lastErrorRef = React.useRef<string | null>(errorMessage);
    if (errorMessage) lastErrorRef.current = errorMessage;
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

    const [uncontrolledVal, setUncontrolledVal] = React.useState(defaultValue);
    const currentValue = controlledValue !== undefined ? controlledValue : uncontrolledVal;
    const prevLenRef = React.useRef(currentValue.length);
    const [completeFlash, setCompleteFlash] = React.useState(false);
    const completeTimerRef = React.useRef<number | null>(null);

    React.useEffect(() => {
      return () => {
        if (completeTimerRef.current !== null) window.clearTimeout(completeTimerRef.current);
      };
    }, []);

    const prevErrorRef = React.useRef(hasError);
    const [shakeScope, animateShake] = useAnimate();
    React.useEffect(() => {
      const triggered = hasError && !prevErrorRef.current;
      prevErrorRef.current = hasError;
      if (!triggered || reduced || !shakeScope.current) return;
      const controls = animateShake(
        shakeScope.current,
        { x: TONE_ERROR_SHAKE.x },
        TONE_ERROR_SHAKE.transition
      );
      return () => {
        controls.stop();
      };
    }, [hasError, reduced, shakeScope, animateShake]);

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
        if (controlledValue === undefined) setUncontrolledVal(next);
        if (next.length < length && completeFlash) {
          setCompleteFlash(false);
        }
        if (next.length > prevLenRef.current && next.length < length) {
          triggerToneHaptic("selection");
          triggerToneSound("tick");
        }
        prevLenRef.current = next.length;
        onChange?.(next);
      },
      [controlledValue, length, completeFlash, onChange]
    );

    const handleValueComplete = React.useCallback(
      (next: string) => {
        triggerToneHaptic("success");
        triggerToneSound("confirm");
        if (motionMode !== "instant") {
          setCompleteFlash(true);
          if (completeTimerRef.current !== null) window.clearTimeout(completeTimerRef.current);
          completeTimerRef.current = window.setTimeout(() => setCompleteFlash(false), 520);
        }
        onComplete?.(next);
      },
      [motionMode, onComplete]
    );

    return (
      <div className={toneCn("inline-flex min-w-0 flex-col", className)}>
        {needsSrLabel && resolvedAriaLabel && (
          <label htmlFor={effectiveId} className="sr-only">
            {resolvedAriaLabel}
          </label>
        )}
        <div ref={shakeScope} className="inline-flex [&>input]:text-[16px]">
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
            className="inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 select-none"
          >
            {Array.from({ length }, (_, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && separatorSet.has(idx) && (
                  <BaseOTPField.Separator
                    aria-hidden="true"
                    className="mx-0.5 h-[1.5px] w-2 shrink-0 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]"
                  />
                )}
                <OtpSlotFrame char={currentValue[idx] ?? ""} reduced={reduced}>
                  <BaseOTPField.Input
                    ref={idx === 0 ? forwardedRef : undefined}
                    autoFocus={autoFocus && idx === 0}
                    onKeyDown={(e) => {
                      if (isImeComposing(e)) {
                        e.preventDefault();
                        (
                          e as unknown as { preventBaseUIHandler?: () => void }
                        ).preventBaseUIHandler?.();
                      }
                    }}
                    aria-labelledby={idx === 0 ? resolvedLabelledBy : undefined}
                    aria-label={
                      idx === 0 && resolvedLabelledBy
                        ? undefined
                        : resolvedAriaLabel
                          ? `${resolvedAriaLabel} ${idx + 1}`
                          : isZh
                            ? `第 ${idx + 1} 位验证码`
                            : `Verification code digit ${idx + 1}`
                    }
                    data-invalid={hasError ? "true" : undefined}
                    data-disabled={effectiveDisabled ? "true" : undefined}
                    data-filled={currentValue[idx] ? "true" : undefined}
                    aria-invalid={hasError ? true : undefined}
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className={toneCn(
                      "tone-tabular tone-input-focus tone-field-surface relative flex h-[var(--tone-control-h-lg)] items-center justify-center rounded-[calc(var(--tone-radius-md)*1.2)] text-center text-[16px] font-semibold text-[var(--tone-ink)] outline-none focus:z-10 sm:text-[length:var(--tone-text-base)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]",
                      length > 6
                        ? "w-8 sm:w-[var(--tone-control-h-md)]"
                        : "w-[var(--tone-control-h-md)]",
                      !hasError &&
                        !completeFlash &&
                        Boolean(currentValue[idx]) &&
                        "border-[var(--tone-border-strong)]",
                      !hasError &&
                        completeFlash &&
                        "border-[var(--tone-success)] shadow-[var(--tone-shadow-xs)]"
                    )}
                  />
                </OtpSlotFrame>
              </React.Fragment>
            ))}
          </BaseOTPField.Root>
        </div>
        <ToneCollapse open={showInlineError} unmountOnExit>
          <p
            id={errorId}
            role="alert"
            className="flex items-center gap-1.5 pt-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-danger-ink)]"
          >
            <AlertCircle size={12} strokeWidth={1.5} absoluteStrokeWidth className="shrink-0" />
            <span>{errorMessage ?? lastErrorRef.current}</span>
          </p>
        </ToneCollapse>
      </div>
    );
  }
);

ToneOtpInput.displayName = "ToneOtpInput";

export const OtpInput = ToneOtpInput;
export type OtpInputProps = ToneOtpInputProps;
