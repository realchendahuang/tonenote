"use client";

import { Calendar as CalendarIcon, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { TONE_SPRING_SNAPPY } from "../motion-tokens";
import { useReducedMotion, useToneIsMobile, useToneLocale } from "../portal";
import { ToneButton } from "./button";
import { TonePopover } from "./popover";
import { ToneSheet } from "./sheet";
import { ToneTransitionPanel } from "./transition-panel";

/**
 * 2. ToneDatePicker — Pure white calendar popover with ToneTransitionPanel month slide & layoutId selected day.
 */
export interface ToneDatePickerProps {
  value: string; // YYYY-MM-DD
  onChange: (isoDate: string) => void;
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
      value,
      onChange,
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

    const parsed = React.useMemo(() => {
      const today = new Date();
      const parts = value ? value.split("-").map(Number) : [];
      const y = parts[0];
      const m = parts[1];
      const d = parts[2];
      const valid =
        parts.length === 3 &&
        Number.isFinite(y) &&
        Number.isFinite(m) &&
        Number.isFinite(d) &&
        (y ?? 0) >= 1900 &&
        (m ?? 0) >= 1 &&
        (m ?? 0) <= 12 &&
        (d ?? 0) >= 1 &&
        (d ?? 0) <= 31;
      return {
        year: valid ? y! : today.getFullYear(),
        month: valid ? m! - 1 : today.getMonth(),
        day: valid ? d! : today.getDate(),
        valid,
      };
    }, [value]);

    const [open, setOpen] = React.useState(false);
    const [view, setView] = React.useState({ year: parsed.year, month: parsed.month });
    const [dir, setDir] = React.useState(1);
    const closeTimerRef = React.useRef<number | null>(null);
    const calId = React.useId();

    React.useEffect(() => {
      if (!parsed.valid) return;
      setView((prev) =>
        prev.year === parsed.year && prev.month === parsed.month
          ? prev
          : { year: parsed.year, month: parsed.month }
      );
    }, [parsed.valid, parsed.year, parsed.month]);

    React.useEffect(() => {
      return () => {
        if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
      };
    }, []);

    const shiftMonth = (delta: number) => {
      setDir(delta);
      setView((prev) => {
        const dt = new Date(prev.year, prev.month + delta, 1);
        return { year: dt.getFullYear(), month: dt.getMonth() };
      });
    };

    const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();
    const firstDow = new Date(view.year, view.month, 1).getDay();
    const weekdays = isZh
      ? ["日", "一", "二", "三", "四", "五", "六"]
      : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
    const monthNames = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
    ];

    const pad2 = (n: number) => String(n).padStart(2, "0");
    const monthLabel = isZh
      ? `${view.year} 年 ${view.month + 1} 月`
      : `${monthNames[view.month]} ${view.year}`;

    const displayLabel = value || (isZh ? "选择日期" : "Select date");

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
          "w-full justify-between gap-2 font-normal",
          hasError && "border-[var(--tone-danger)]"
        )}
      >
        <span className="inline-flex items-center gap-2">
          <CalendarIcon size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth className="text-[var(--tone-ink-muted)]" />
          <span
            className={toneCn(
              "tone-tabular text-[length:var(--tone-text-caption)]",
              value ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-faint)]"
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
      <div className={toneCn("space-y-2.5", useSheet && "mx-auto w-full max-w-[320px]")}>
        <div className="flex items-center justify-between">
          <button
            type="button"
            aria-label={isZh ? "上个月" : "Previous month"}
            onClick={() => shiftMonth(-1)}
            className={toneCn(
              "tone-pressable tone-focus inline-flex cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]",
              useSheet ? "h-9 w-9" : "h-7 w-7"
            )}
          >
            <ChevronLeft size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </button>
          <span className="tone-tabular text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]">
            {monthLabel}
          </span>
          <button
            type="button"
            aria-label={isZh ? "下个月" : "Next month"}
            onClick={() => shiftMonth(1)}
            className={toneCn(
              "tone-pressable tone-focus inline-flex cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]",
              useSheet ? "h-9 w-9" : "h-7 w-7"
            )}
          >
            <ChevronRight size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-0.5 text-center text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-faint)]">
          {weekdays.map((w) => (
            <div key={w} className="py-1">
              {w}
            </div>
          ))}
        </div>

        <ToneTransitionPanel activeKey={`${view.year}-${view.month}`} direction={dir}>
          <LayoutGroup id={`${calId}-${view.year}-${view.month}`}>
            <div className="grid grid-cols-7 gap-0.5">
              {Array.from({ length: firstDow }).map((_, i) => (
                <div key={`blank-${i}`} />
              ))}
              {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
                const iso = `${view.year}-${pad2(view.month + 1)}-${pad2(day)}`;
                const selected = iso === value;
                return (
                  <button
                    key={iso}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      onChange(iso);
                      if (closeTimerRef.current !== null) {
                        window.clearTimeout(closeTimerRef.current);
                      }
                      if (reduced) {
                        setOpen(false);
                      } else {
                        closeTimerRef.current = window.setTimeout(() => setOpen(false), 90);
                      }
                    }}
                    className={[
                      "tone-focus tone-tabular relative flex cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] font-medium transition-colors",
                      useSheet
                        ? "h-10 w-full text-[length:var(--tone-text-base)]"
                        : "h-8 w-8 text-[length:var(--tone-text-sm)]",
                      selected
                        ? "text-[var(--tone-ink-on-primary)]"
                        : "text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]",
                    ].join(" ")}
                  >
                    {selected && (
                      <motion.span
                        layoutId={`${calId}-sel`}
                        transition={TONE_SPRING_SNAPPY}
                        className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)]"
                      />
                    )}
                    <span className="relative z-10">{day}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>
        </ToneTransitionPanel>
      </div>
    );

    return (
      <>
        {name && (
          <input
            type="hidden"
            name={name}
            value={value}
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
            className={toneCn("w-[272px] p-3", className)}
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
