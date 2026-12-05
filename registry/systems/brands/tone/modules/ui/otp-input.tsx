"use client";

import { motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import { triggerToneSound } from "../format";
import { triggerToneHaptic } from "../portal";

export interface ToneOtpInputProps {
  length?: number;
  value: string;
  onChange: (val: string) => void;
  onComplete?: (val: string) => void;
  disabled?: boolean;
  error?: boolean;
  autoFocus?: boolean;
  ariaLabel?: string;
  className?: string;
}

export const ToneOtpInput = React.forwardRef<HTMLInputElement, ToneOtpInputProps>(
  function ToneOtpInput(
    {
      length = 6,
      value,
      onChange,
      onComplete,
      disabled = false,
      error = false,
      autoFocus = false,
      ariaLabel = "One-time verification code",
      className = "",
    },
    forwardedRef
  ) {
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

  const cleanValue = React.useMemo(
    () => value.replace(/\D/g, "").slice(0, length),
    [value, length]
  );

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
      const next = raw.replace(/\D/g, "").slice(0, length);
      if (next !== cleanValue) {
        onChange(next);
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
    [cleanValue, length, onChange, onComplete, syncSelection]
  );

  const hasRangeSelection = focused && selection.end > selection.start;
  const activeCursorIdx = Math.min(
    length - 1,
    selection.start === selection.end ? selection.start : selection.end - 1
  );

  return (
    <div
      className={toneCn("relative inline-flex items-center gap-1.5 select-none", className)}
      onClick={() => {
        if (!disabled) inputRef.current?.focus();
      }}
    >
      <input
        ref={setRefs}
        type="text"
        inputMode="numeric"
        pattern="[0-9]*"
        autoComplete="one-time-code"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        autoFocus={autoFocus}
        maxLength={length}
        disabled={disabled}
        aria-label={ariaLabel}
        aria-invalid={error || undefined}
        value={cleanValue}
        onChange={(e) => commitValue(e.target.value)}
        onPaste={(e) => {
          const pasted = e.clipboardData.getData("text");
          if (!pasted) return;
          e.preventDefault();
          const el = e.currentTarget;
          const start = el.selectionStart ?? cleanValue.length;
          const end = el.selectionEnd ?? cleanValue.length;
          const merged = `${cleanValue.slice(0, start)}${pasted.replace(/\D/g, "")}${cleanValue.slice(end)}`;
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
          disabled ? "cursor-not-allowed" : "cursor-text"
        )}
      />
      {Array.from({ length }, (_, idx) => {
        const char = cleanValue[idx] ?? "";
        const isSelectedRange = hasRangeSelection && idx >= selection.start && idx < selection.end;
        const isActiveSlot = focused && !hasRangeSelection && idx === activeCursorIdx;
        const showCaret = isActiveSlot && !char;
        return (
          <div
            key={idx}
            aria-hidden="true"
            data-active={isActiveSlot || isSelectedRange ? "true" : undefined}
            data-filled={char ? "true" : undefined}
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className={toneCn(
              "tone-tabular relative flex h-[var(--tone-control-h-lg)] w-[var(--tone-control-h-md)] items-center justify-center rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-input)] text-[length:var(--tone-text-base)] font-semibold text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] transition-[border-color,box-shadow,background-color] duration-[var(--tone-dur-micro)]",
              error
                ? "border-[var(--tone-danger)]"
                : isActiveSlot || isSelectedRange
                  ? "border-[var(--tone-accent)] shadow-[var(--tone-shadow-focus)]"
                  : "border-[var(--tone-border-control)]",
              isSelectedRange && "bg-[var(--tone-bg-selected)]",
              disabled && "opacity-45"
            )}
          >
            <span>{char}</span>
            {showCaret && (
              <motion.span
                aria-hidden="true"
                initial={{ opacity: 0.9 }}
                animate={{ opacity: [0.9, 0.15, 0.9] }}
                transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute h-4 w-[1.5px] rounded-full bg-[var(--tone-ink)]"
              />
            )}
          </div>
        );
      })}
    </div>
  );
});

ToneOtpInput.displayName = "ToneOtpInput";

export const OtpInput = ToneOtpInput;
export type OtpInputProps = ToneOtpInputProps;
