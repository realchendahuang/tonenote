"use client";

import { AlertCircle, Calendar as CalendarIcon, ChevronDown, X } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { useReducedMotion, useToneIsMobile, useToneLocale } from "../portal";
import { ToneButton } from "./button";
import { ToneCalendar } from "./calendar";
import { useToneFieldContext, useToneFormError } from "./field";
import { TonePopover } from "./popover";
import { ToneSheet } from "./sheet";

/**
 * Accessible date picker composing `ToneCalendar` inside `TonePopover` (desktop) or `ToneSheet` (mobile).
 */
export interface ToneDatePickerProps {
  value?: string; // YYYY-MM-DD
  defaultValue?: string;
  onChange?: (isoDate: string) => void;
  placeholder?: string;
  clearable?: boolean;
  minDate?: string;
  maxDate?: string;
  isDateDisabled?: (isoDate: string) => boolean;
  weekStartsOn?: 0 | 1;
  locale?: ToneLocale;
  mobileSheet?: boolean;
  mobileTitle?: string;
  forceMobileSheet?: boolean;
  id?: string;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  error?: string | boolean | null;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
  "aria-describedby"?: string;
  "aria-labelledby"?: string;
  "aria-required"?: React.AriaAttributes["aria-required"];
  className?: string;
  popoverClassName?: string;
}

export const ToneDatePicker = React.forwardRef<HTMLButtonElement, ToneDatePickerProps>(
  function ToneDatePicker(
    {
      value: controlledValue,
      defaultValue = "",
      onChange,
      placeholder,
      clearable = false,
      minDate,
      maxDate,
      isDateDisabled,
      weekStartsOn,
      locale: localeProp,
      mobileSheet = true,
      mobileTitle,
      forceMobileSheet = false,
      id: idProp,
      name,
      disabled: disabledProp,
      required: requiredProp,
      error,
      "aria-invalid": ariaInvalidProp,
      "aria-describedby": ariaDescribedbyProp,
      "aria-labelledby": ariaLabelledbyProp,
      "aria-required": ariaRequiredProp,
      className = "",
      popoverClassName = "",
    },
    forwardedRef
  ) {
    const locale = useToneLocale(localeProp);
    const isZh = locale === "zh";
    const fieldCtx = useToneFieldContext();
    const resolvedName = name ?? fieldCtx?.name;
    const formError = useToneFormError(resolvedName);
    const effectiveId = idProp ?? fieldCtx?.controlId;
    const effectiveDisabled = Boolean(disabledProp ?? fieldCtx?.disabled);
    const effectiveRequired = Boolean(requiredProp ?? fieldCtx?.required);
    const inheritedError = fieldCtx ? null : formError;
    const errorId = React.useId();
    const reduced = useReducedMotion();
    const isMobile = useToneIsMobile();
    const useSheet = Boolean(forceMobileSheet || (isMobile && mobileSheet));
    const sheetTitle = mobileTitle ?? placeholder ?? (isZh ? "选择日期" : "Select date");
    const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
    const hasError =
      Boolean(error) ||
      isAriaInvalid ||
      Boolean(fieldCtx?.invalid) ||
      Boolean(inheritedError);
    const errorMessage =
      typeof error === "string" && error.length > 0
        ? error
        : error === false
          ? null
          : inheritedError;
    const describedBy =
      [
        ariaDescribedbyProp,
        fieldCtx?.descriptionId,
        fieldCtx?.errorId,
        errorMessage ? errorId : undefined,
      ]
        .filter(Boolean)
        .join(" ") || undefined;

    const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue);
    const isControlled = controlledValue !== undefined;
    const activeValue = isControlled ? controlledValue : uncontrolledValue;

    const [open, setOpen] = React.useState(false);
    const closeTimerRef = React.useRef<number | null>(null);

    React.useEffect(() => {
      return () => {
        if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
      };
    }, []);

    const handleSelect = (iso: string) => {
      if (!isControlled) setUncontrolledValue(iso);
      onChange?.(iso);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
      if (reduced) {
        setOpen(false);
      } else {
        closeTimerRef.current = window.setTimeout(() => setOpen(false), 90);
      }
    };

    const handleClear = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (effectiveDisabled) return;
      if (!isControlled) setUncontrolledValue("");
      onChange?.("");
    };

    const displayLabel = activeValue || placeholder || (isZh ? "选择日期" : "Select date");
    const showClear = Boolean(clearable && activeValue && !effectiveDisabled);
    const resolvedLabelledBy = ariaLabelledbyProp ?? fieldCtx?.labelId;

    const triggerButton = (
      <ToneButton
        ref={forwardedRef}
        id={effectiveId}
        disabled={effectiveDisabled}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-invalid={hasError ? true : ariaInvalidProp}
        aria-describedby={describedBy}
        aria-labelledby={resolvedLabelledBy}
        aria-required={effectiveRequired || ariaRequiredProp || undefined}
        onClick={
          useSheet
            ? () => {
                if (!effectiveDisabled) setOpen((v) => !v);
              }
            : undefined
        }
        variant="outline"
        size="md"
        className={toneCn(
          "w-full justify-between gap-2 font-normal",
          showClear && "pr-11",
          hasError && "border-[var(--tone-danger)]",
          className
        )}
      >
        <span className="inline-flex min-w-0 items-center gap-2">
          <CalendarIcon
            size={14}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className="shrink-0 text-[var(--tone-ink-muted)]"
          />
          <span
            className={toneCn(
              "tone-tabular truncate text-[length:var(--tone-text-caption)]",
              activeValue ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-faint)]"
            )}
          >
            {displayLabel}
          </span>
        </span>
        <ChevronDown
          size={13}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          className={`shrink-0 text-[var(--tone-ink-muted)] transition-transform duration-[var(--tone-dur-control)] ${open ? "rotate-180" : ""}`}
        />
      </ToneButton>
    );

    const clearButton = showClear ? (
      <button
        type="button"
        aria-label={isZh ? "清除日期" : "Clear date"}
        onClick={handleClear}
        className="tone-focus absolute top-1/2 right-8 z-10 inline-flex h-5 w-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-faint)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
      >
        <X size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
      </button>
    ) : null;

    const calendarBody = (
      <ToneCalendar
        embedded
        touch={useSheet}
        value={activeValue}
        onChange={handleSelect}
        minDate={minDate}
        maxDate={maxDate}
        isDateDisabled={isDateDisabled}
        weekStartsOn={weekStartsOn}
        locale={locale}
        className={useSheet ? "mx-auto max-w-[320px]" : ""}
      />
    );

    return (
      <div className={toneCn("w-full min-w-0", errorMessage && "space-y-1")}>
        {resolvedName && (
          <input
            type="hidden"
            name={resolvedName}
            value={activeValue}
            disabled={effectiveDisabled}
            required={effectiveRequired}
          />
        )}
        <div className="relative w-full min-w-0">
          {useSheet ? (
            <>
              {triggerButton}
              <ToneSheet
                open={effectiveDisabled ? false : open}
                onClose={() => setOpen(false)}
                side="bottom"
                title={sheetTitle}
                locale={locale}
              >
                {calendarBody}
              </ToneSheet>
            </>
          ) : (
            <TonePopover
              open={effectiveDisabled ? false : open}
              onOpenChange={(next) => {
                if (!effectiveDisabled) setOpen(next);
              }}
              side="bottom"
              align="start"
              className={toneCn("w-[288px] p-3", popoverClassName)}
              trigger={triggerButton}
            >
              {calendarBody}
            </TonePopover>
          )}
          {clearButton}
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

export const DatePicker = ToneDatePicker;
export type DatePickerProps = ToneDatePickerProps;
