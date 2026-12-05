"use client";

import * as React from "react";
import { toneCn } from "../cn";

export interface ToneTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  showCount?: boolean;
  error?: string | boolean | null;
}

export const ToneTextarea = React.forwardRef<HTMLTextAreaElement, ToneTextareaProps>(function ToneTextarea(
  {
    showCount = false,
    error,
    maxLength,
    value,
    defaultValue,
    onChange,
    style,
    className = "",
    "aria-invalid": ariaInvalidProp,
    "aria-describedby": ariaDescribedbyProp,
    ...rest
  },
  ref
) {
  const [uncontrolledLen, setUncontrolledLen] = React.useState(
    defaultValue !== undefined ? String(defaultValue).length : 0
  );
  const errorId = React.useId();
  const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
  const hasError = Boolean(error) || isAriaInvalid;
  const errorMessage = typeof error === "string" && error.length > 0 ? error : null;
  const length = value !== undefined ? String(value).length : uncontrolledLen;
  const describedBy =
    [ariaDescribedbyProp, errorMessage ? errorId : undefined].filter(Boolean).join(" ") || undefined;

  return (
    <div className="min-w-0 space-y-1">
      <textarea
        ref={ref}
        value={value}
        defaultValue={defaultValue}
        maxLength={maxLength}
        aria-invalid={hasError ? true : ariaInvalidProp}
        aria-describedby={describedBy}
        onChange={(e) => {
          if (value === undefined) setUncontrolledLen(e.target.value.length);
          onChange?.(e);
        }}
        style={{ fontFamily: "var(--tone-font-sans)", ...style }}
        className={toneCn(
          "tone-focus tone-field-autosize min-h-[84px] w-full min-w-0 resize-y rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-input)] px-3 py-2 text-[16px] sm:text-[length:var(--tone-text-caption)] leading-relaxed text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] transition-[border-color,box-shadow] duration-[var(--tone-dur-micro)]",
          "placeholder:text-[var(--tone-ink-faint)] disabled:cursor-not-allowed disabled:opacity-50",
          hasError
            ? "border-[var(--tone-danger)]"
            : "border-[var(--tone-border-strong)] hover:border-[var(--tone-border-hover)]",
          className
        )}
        {...rest}
      />
      {(showCount || errorMessage) && (
        <div className="flex items-center justify-between gap-2 text-[length:var(--tone-text-sm)]">
          {errorMessage ? (
            <span id={errorId} role="alert" className="font-medium text-[var(--tone-danger-ink)]">
              {errorMessage}
            </span>
          ) : (
            <span />
          )}
          {showCount && (
            <span className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
              {length}
              {maxLength ? ` / ${maxLength}` : ""}
            </span>
          )}
        </div>
      )}
    </div>
  );
});

export const Textarea = ToneTextarea;
export type TextareaProps = ToneTextareaProps;
