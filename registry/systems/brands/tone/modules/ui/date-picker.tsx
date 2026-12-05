"use client";

import { Calendar as CalendarIcon, ChevronDown } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { useReducedMotion, useToneIsMobile, useToneLocale } from "../portal";
import { ToneButton } from "./button";
import { ToneCalendar } from "./calendar";
import { TonePopover } from "./popover";
import { ToneSheet } from "./sheet";

/**
 * Accessible date picker composing `ToneCalendar` inside `TonePopover` (desktop) or `ToneSheet` (mobile).
 */
export interface ToneDatePickerProps {
  value?: string; // YYYY-MM-DD
  defaultValue?: string;
  onChange?: (isoDate: string) => void;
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
}

export const ToneDatePicker = React.forwardRef<HTMLButtonElement, ToneDatePickerProps>(
  function ToneDatePicker(
    {
      value: controlledValue,
      defaultValue = "",
      onChange,
      minDate,
      maxDate,
      isDateDisabled,
      weekStartsOn,
      locale: localeProp,
      mobileSheet = true,
      mobileTitle,
      forceMobileSheet = false,
      id,
      name,
      disabled = false,
      required,
      error,
      "aria-invalid": ariaInvalidProp,
      "aria-describedby": ariaDescribedbyProp,
      "aria-labelledby": ariaLabelledbyProp,
      "aria-required": ariaRequiredProp,
      className = "",
    },
    forwardedRef
  ) {
    const locale = useToneLocale(localeProp);
    const isZh = locale === "zh";
    const reduced = useReducedMotion();
    const isMobile = useToneIsMobile();
    const useSheet = Boolean(forceMobileSheet || (isMobile && mobileSheet));
    const sheetTitle = mobileTitle ?? (isZh ? "选择日期" : "Select date");
    const isAriaInvalid = ariaInvalidProp === true || ariaInvalidProp === "true";
    const hasError = Boolean(error) || isAriaInvalid;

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

    const displayLabel = activeValue || (isZh ? "选择日期" : "Select date");

    const triggerButton = (
      <ToneButton
        ref={forwardedRef}
        id={id}
        disabled={disabled}
        aria-invalid={hasError ? true : ariaInvalidProp}
        aria-describedby={ariaDescribedbyProp}
        aria-labelledby={ariaLabelledbyProp}
        aria-required={required || ariaRequiredProp || undefined}
        onClick={
          useSheet
            ? () => {
                if (!disabled) setOpen((v) => !v);
              }
            : undefined
        }
        variant="outline"
        size="md"
        className={toneCn(
          "w-full justify-between gap-2 bg-[var(--tone-bg-input)] font-normal",
          hasError && "border-[var(--tone-danger)]"
        )}
      >
        <span className="inline-flex items-center gap-2">
          <CalendarIcon
            size={14}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className="text-[var(--tone-ink-muted)]"
          />
          <span
            className={toneCn(
              "tone-tabular text-[length:var(--tone-text-caption)]",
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
          className={`text-[var(--tone-ink-muted)] transition-transform ${open ? "rotate-180" : ""}`}
        />
      </ToneButton>
    );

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
      <>
        {name && (
          <input
            type="hidden"
            name={name}
            value={activeValue}
            disabled={disabled}
            required={required}
          />
        )}
        {useSheet ? (
          <>
            {triggerButton}
            <ToneSheet
              open={disabled ? false : open}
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
            open={disabled ? false : open}
            onOpenChange={(next) => {
              if (!disabled) setOpen(next);
            }}
            side="bottom"
            align="start"
            className={toneCn("w-[288px] p-3", className)}
            trigger={triggerButton}
          >
            {calendarBody}
          </TonePopover>
        )}
      </>
    );
  }
);

export const DatePicker = ToneDatePicker;
export type DatePickerProps = ToneDatePickerProps;
