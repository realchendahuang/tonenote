"use client";

import { AlertCircle } from "lucide-react";
import { motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { type ToneLocale, triggerToneSound } from "../format";
import { triggerToneHaptic, useReducedMotion, useToneLocale } from "../portal";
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
    const reduced = useReducedMotion();
    const fieldCtx = useToneFieldContext();
    const isControlled = controlledValue !== undefined;
    const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
    const value = isControlled ? controlledValue : uncontrolledValue;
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

    const sanitizeOtp = React.useCallback(
      (raw: string) =>
        type === "alphanumeric"
          ? raw
              .replace(/[^a-zA-Z0-9]/g, "")
              .toUpperCase()
              .slice(0, length)
          : raw.replace(/\D/g, "").slice(0, length),
      [type, length]
    );

    const separatorSet = React.useMemo(() => {
      if (!separator) return new Set<number>();
      if (separator === true) {
        return length >= 4 ? new Set<number>([Math.floor(length / 2)]) : new Set<number>();
      }
      if (typeof separator === "number") return new Set<number>([separator]);
      return new Set<number>(separator);
    }, [separator, length]);

    const inputRef = React.useRef<HTMLInputElement | null>(null);
    const setRefs = React.useCallback(
      (node: HTMLInputElement | null) => {
        inputRef.current = node;
        if (typeof forwardedRef === "function") forwardedRef(node);
        else if (forwardedRef) forwardedRef.current = node;
      },
      [forwardedRef]
    );
    const [focused, setFocused] = React.useState(false);
    const [selection, setSelection] = React.useState<{ start: number; end: number }>({
      start: Math.min(value.length, Math.max(0, length - 1)),
      end: Math.min(value.length, Math.max(0, length - 1)),
    });

    const cleanValue = React.useMemo(() => sanitizeOtp(value), [value, sanitizeOtp]);

    const syncSelection = React.useCallback(
      (el: HTMLInputElement | null) => {
        if (!el) return;
        const maxPos = Math.min(el.value.length, length);
        const start = el.selectionStart ?? maxPos;
        const end = el.selectionEnd ?? start;
        setSelection({ start, end });
      },
      [length]
    );

    const commitValue = React.useCallback(
      (raw: string) => {
        const next = sanitizeOtp(raw);
        if (next !== cleanValue) {
          if (!isControlled) setUncontrolledValue(next);
          onChange?.(next);
          if (next.length === length) {
            triggerToneHaptic("success");
            triggerToneSound("confirm");
            onComplete?.(next);
          } else if (next.length > cleanValue.length) {
            triggerToneHaptic("selection");
            triggerToneSound("tick");
          }
        }
        window.requestAnimationFrame(() => syncSelection(inputRef.current));
      },
      [cleanValue, isControlled, length, onChange, onComplete, sanitizeOtp, syncSelection]
    );

    const hasRangeSelection = focused && selection.end > selection.start;
    const activeCursorIdx = Math.min(
      length - 1,
      selection.start === selection.end ? selection.start : selection.end - 1
    );

    return (
      <div
        className={toneCn("inline-flex min-w-0 flex-col", errorMessage && "space-y-1.5", className)}
      >
        <div
          className="relative inline-flex items-center gap-1.5 select-none"
          onClick={() => {
            if (!effectiveDisabled) inputRef.current?.focus();
          }}
        >
          <input
            ref={setRefs}
            id={effectiveId}
            name={resolvedName}
            type="text"
            inputMode={type === "alphanumeric" ? "text" : "numeric"}
            pattern={type === "alphanumeric" ? "[A-Za-z0-9]*" : "[0-9]*"}
            autoComplete="one-time-code"
            autoCapitalize={type === "alphanumeric" ? "characters" : "off"}
            autoCorrect="off"
            spellCheck={false}
            autoFocus={autoFocus}
            maxLength={length}
            disabled={effectiveDisabled}
            aria-label={resolvedAriaLabel}
            aria-labelledby={resolvedLabelledBy}
            aria-describedby={describedBy}
            aria-invalid={hasError ? true : ariaInvalidProp}
            value={cleanValue}
            onChange={(e) => commitValue(e.target.value)}
            onPaste={(e) => {
              const pasted = e.clipboardData.getData("text");
              if (!pasted) return;
              e.preventDefault();
              const el = e.currentTarget;
              const start = el.selectionStart ?? cleanValue.length;
              const end = el.selectionEnd ?? cleanValue.length;
              const cleanedPaste =
                type === "alphanumeric"
                  ? pasted.replace(/[^a-zA-Z0-9]/g, "").toUpperCase()
                  : pasted.replace(/\D/g, "");
              const merged = `${cleanValue.slice(0, start)}${cleanedPaste}${cleanValue.slice(end)}`;
              commitValue(merged);
            }}
            onFocus={(e) => {
              setFocused(true);
              syncSelection(e.currentTarget);
            }}
            onBlur={() => setFocused(false)}
            onSelect={(e) => syncSelection(e.currentTarget)}
            onKeyUp={(e) => syncSelection(e.currentTarget)}
            onClick={(e) => syncSelection(e.currentTarget)}
            className={toneCn(
              "absolute inset-0 z-10 h-full w-full border-0 bg-transparent text-[16px] text-transparent caret-transparent opacity-0 outline-none",
              effectiveDisabled ? "cursor-not-allowed" : "cursor-text"
            )}
          />
          {Array.from({ length }, (_, idx) => {
            const char = cleanValue[idx] ?? "";
            const isSelectedRange =
              hasRangeSelection && idx >= selection.start && idx < selection.end;
            const isActiveSlot = focused && !hasRangeSelection && idx === activeCursorIdx;
            const showCaret = isActiveSlot && !char;
            return (
              <React.Fragment key={idx}>
                {idx > 0 && separatorSet.has(idx) && (
                  <span
                    aria-hidden="true"
                    className="mx-0.5 h-[1.5px] w-2 shrink-0 rounded-full bg-[var(--tone-border-strong)]"
                  />
                )}
                <div
                  aria-hidden="true"
                  data-active={isActiveSlot || isSelectedRange ? "true" : undefined}
                  data-filled={char ? "true" : undefined}
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className={toneCn(
                    "tone-tabular relative flex h-[var(--tone-control-h-lg)] w-[var(--tone-control-h-md)] items-center justify-center rounded-[var(--tone-radius-md)] border text-[length:var(--tone-text-base)] font-semibold text-[var(--tone-ink)] transition-[border-color,box-shadow,background-color] duration-[var(--tone-dur-micro)]",
                    hasError
                      ? "border-[var(--tone-danger)] bg-[var(--tone-bg-surface)]"
                      : isActiveSlot || isSelectedRange
                        ? "border-[var(--tone-accent)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-focus)]"
                        : "border-[var(--tone-border-control)] bg-[var(--tone-bg-surface)]",
                    effectiveDisabled && "opacity-45"
                  )}
                >
                  {mask && char ? (
                    <span className="h-2 w-2 rounded-full bg-[var(--tone-ink)]" />
                  ) : (
                    <span>{char}</span>
                  )}
                  {showCaret &&
                    (reduced ? (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute h-4 w-[1.5px] rounded-full bg-[var(--tone-ink)] opacity-90"
                      />
                    ) : (
                      <motion.span
                        aria-hidden="true"
                        initial={{ opacity: 0.9 }}
                        animate={{ opacity: [0.9, 0.15, 0.9] }}
                        transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                        className="pointer-events-none absolute h-4 w-[1.5px] rounded-full bg-[var(--tone-ink)]"
                      />
                    ))}
                </div>
              </React.Fragment>
            );
          })}
        </div>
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
