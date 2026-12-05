"use client";

import { AlertCircle, Eye, EyeOff, X } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import { mergeRefs, useIsomorphicLayoutEffect, useToneLocale } from "../portal";

export interface ToneInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  leadingIcon?: React.ReactNode;
  startAdornment?: React.ReactNode;
  trailing?: React.ReactNode;
  endAdornment?: React.ReactNode;
  clearable?: boolean;
  onClear?: () => void;
  togglePassword?: boolean;
  error?: string | boolean | null;
  locale?: "zh" | "en";
  wrapperClassName?: string;
}

export const ToneInput = React.forwardRef<HTMLInputElement, ToneInputProps>(function ToneInput(
  {
    leadingIcon,
    startAdornment,
    trailing,
    endAdornment,
    clearable = false,
    onClear,
    togglePassword = false,
    error,
    locale: localeProp,
    wrapperClassName = "",
    className = "",
    style,
    type = "text",
    value,
    defaultValue,
    onChange,
    "aria-invalid": ariaInvalidProp,
    "aria-describedby": ariaDescribedbyProp,
    ...rest
  },
  ref
) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const [showPwd, setShowPwd] = React.useState(false);
  const [uncontrolledText, setUncontrolledText] = React.useState(
    defaultValue !== undefined ? String(defaultValue) : ""
  );
  const innerRef = React.useRef<HTMLInputElement | null>(null);
  const trailingRef = React.useRef<HTMLSpanElement | null>(null);
  const [measuredTrailingPx, setMeasuredTrailingPx] = React.useState<number | null>(null);
  const errorId = React.useId();

  const resolvedLeading = leadingIcon ?? startAdornment;
  const resolvedTrailing = trailing ?? endAdornment;
  const isControlled = value !== undefined;
  const currentValueStr = isControlled ? String(value) : uncontrolledText;
  const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
  const hasError = Boolean(error) || isAriaInvalid;
  const errorMessage = typeof error === "string" && error.length > 0 ? error : null;
  const effectiveType = togglePassword ? (showPwd ? "text" : "password") : type;
  const canClear =
    clearable && !rest.disabled && currentValueStr.length > 0 && (Boolean(onClear) || !isControlled);

  const describedBy =
    [ariaDescribedbyProp, errorMessage ? errorId : undefined].filter(Boolean).join(" ") || undefined;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isControlled) setUncontrolledText(e.target.value);
    onChange?.(e);
  };

  const handleClear = () => {
    if (!isControlled && innerRef.current) {
      innerRef.current.value = "";
      setUncontrolledText("");
    }
    onClear?.();
    innerRef.current?.focus();
  };

  const trailingSlotCount =
    (canClear ? 1 : 0) + (togglePassword ? 1 : 0) + (resolvedTrailing ? 1 : 0);

  useIsomorphicLayoutEffect(() => {
    const el = trailingRef.current;
    if (!el || trailingSlotCount === 0) {
      setMeasuredTrailingPx(null);
      return;
    }
    const update = () => {
      const width = Math.ceil(el.getBoundingClientRect().width);
      setMeasuredTrailingPx(width > 0 ? width + 16 : null);
    };
    update();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [trailingSlotCount, canClear, togglePassword, Boolean(resolvedTrailing)]);

  const fallbackPaddingRightClass =
    trailingSlotCount === 0
      ? resolvedLeading
        ? "pr-3"
        : ""
      : resolvedTrailing && (canClear || togglePassword)
        ? "pr-24"
        : trailingSlotCount >= 2
          ? "pr-16"
          : resolvedTrailing
            ? "pr-14"
            : "pr-9";

  return (
    <div className={toneCn("min-w-0 space-y-1", wrapperClassName)}>
      <div className="relative flex items-center">
        {resolvedLeading && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-2.5 inline-flex items-center text-[var(--tone-ink-faint)]"
          >
            {resolvedLeading}
          </span>
        )}
        <input
          ref={mergeRefs(innerRef, ref)}
          type={effectiveType}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          aria-invalid={hasError ? true : ariaInvalidProp}
          aria-describedby={describedBy}
          style={{
            fontFamily: "var(--tone-font-sans)",
            ...(measuredTrailingPx !== null ? { paddingRight: `${measuredTrailingPx}px` } : {}),
            ...style,
          }}
          className={toneCn(
            "tone-focus h-[var(--tone-control-h)] w-full min-w-0 rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-input)] text-[16px] sm:text-[length:var(--tone-text-caption)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] transition-[border-color,box-shadow] duration-[var(--tone-dur-micro)]",
            "placeholder:text-[var(--tone-ink-faint)] disabled:cursor-not-allowed disabled:opacity-50",
            hasError
              ? "border-[var(--tone-danger)]"
              : "border-[var(--tone-border-strong)] hover:border-[var(--tone-border-hover)]",
            resolvedLeading ? "pl-8" : "px-3",
            fallbackPaddingRightClass,
            className
          )}
          {...rest}
        />
        {trailingSlotCount > 0 && (
          <span
            ref={trailingRef}
            className="absolute right-2 inline-flex shrink-0 items-center gap-1.5"
          >
            {canClear && (
              <button
                type="button"
                onClick={handleClear}
                aria-label={isZh ? "清除" : "Clear"}
                className="tone-focus tone-touch-target inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-xs)] text-[var(--tone-ink-faint)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <X size={13} strokeWidth={1.5} absoluteStrokeWidth />
              </button>
            )}
            {togglePassword && (
              <button
                type="button"
                onClick={() => setShowPwd((v) => !v)}
                aria-label={
                  showPwd
                    ? isZh
                      ? "隐藏密码"
                      : "Hide password"
                    : isZh
                      ? "显示密码"
                      : "Show password"
                }
                className="tone-focus tone-touch-target inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-xs)] text-[var(--tone-ink-faint)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                {showPwd ? (
                  <EyeOff size={13} strokeWidth={1.5} absoluteStrokeWidth />
                ) : (
                  <Eye size={13} strokeWidth={1.5} absoluteStrokeWidth />
                )}
              </button>
            )}
            {resolvedTrailing}
          </span>
        )}
      </div>
      {errorMessage && (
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
});

export const Input = ToneInput;
export type InputProps = ToneInputProps;
