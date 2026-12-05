"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import * as React from "react";
import { toneCn } from "../cn";
import type { ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { triggerToneHaptic, useToneLocale } from "../portal";

export interface ToneCalendarProps {
  /** Controlled ISO date string (`YYYY-MM-DD`). */
  value?: string;
  /** Initial uncontrolled ISO date string (`YYYY-MM-DD`). */
  defaultValue?: string;
  onChange?: (isoDate: string) => void;
  minDate?: string;
  maxDate?: string;
  isDateDisabled?: (isoDate: string) => boolean;
  showTodayButton?: boolean;
  locale?: ToneLocale;
  className?: string;
}

function parseIsoDate(iso?: string): { year: number; month: number; day: number } | null {
  if (!iso) return null;
  const parts = iso.split("-").map(Number);
  const [y, m, d] = parts;
  if (
    parts.length !== 3 ||
    !Number.isFinite(y) ||
    !Number.isFinite(m) ||
    !Number.isFinite(d) ||
    y! < 1900 ||
    m! < 1 ||
    m! > 12 ||
    d! < 1 ||
    d! > 31
  ) {
    return null;
  }
  return { year: y!, month: m! - 1, day: d! };
}

function formatIsoDate(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

/**
 * Standalone interactive monthly calendar primitive with bilingual labels, min/max guards, and keyboard grid navigation.
 */
export function ToneCalendar({
  value: controlledValue,
  defaultValue,
  onChange,
  minDate,
  maxDate,
  isDateDisabled,
  showTodayButton = true,
  locale: localeProp,
  className = "",
}: ToneCalendarProps) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const today = React.useMemo(() => {
    const now = new Date();
    return {
      year: now.getFullYear(),
      month: now.getMonth(),
      day: now.getDate(),
      iso: formatIsoDate(now.getFullYear(), now.getMonth(), now.getDate()),
    };
  }, []);

  const [uncontrolledValue, setUncontrolledValue] = React.useState<string>(defaultValue ?? "");
  const isControlled = controlledValue !== undefined;
  const activeValue = isControlled ? controlledValue : uncontrolledValue;
  const parsedSelected = React.useMemo(() => parseIsoDate(activeValue), [activeValue]);

  const [view, setView] = React.useState<{ year: number; month: number }>(() => ({
    year: parsedSelected?.year ?? today.year,
    month: parsedSelected?.month ?? today.month,
  }));

  React.useEffect(() => {
    if (!parsedSelected) return;
    setView((prev) =>
      prev.year === parsedSelected.year && prev.month === parsedSelected.month
        ? prev
        : { year: parsedSelected.year, month: parsedSelected.month }
    );
  }, [parsedSelected]);

  const checkDisabled = React.useCallback(
    (iso: string) => {
      if (minDate && iso < minDate) return true;
      if (maxDate && iso > maxDate) return true;
      return Boolean(isDateDisabled?.(iso));
    },
    [minDate, maxDate, isDateDisabled]
  );

  const selectIso = React.useCallback(
    (iso: string) => {
      if (checkDisabled(iso)) return;
      triggerToneHaptic("selection");
      if (!isControlled) setUncontrolledValue(iso);
      onChange?.(iso);
    },
    [checkDisabled, isControlled, onChange]
  );

  const shiftMonth = (delta: number) => {
    setView((prev) => {
      const next = new Date(prev.year, prev.month + delta, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  const monthNamesEn = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const weekdays = isZh
    ? ["日", "一", "二", "三", "四", "五", "六"]
    : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  const firstWeekday = new Date(view.year, view.month, 1).getDay();
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();
  const prevMonthDays = new Date(view.year, view.month, 0).getDate();

  const cells: Array<{
    iso: string;
    day: number;
    outside: boolean;
  }> = [];

  for (let i = firstWeekday - 1; i >= 0; i -= 1) {
    const prevDate = new Date(view.year, view.month - 1, prevMonthDays - i);
    cells.push({
      iso: formatIsoDate(prevDate.getFullYear(), prevDate.getMonth(), prevDate.getDate()),
      day: prevDate.getDate(),
      outside: true,
    });
  }
  for (let d = 1; d <= daysInMonth; d += 1) {
    cells.push({
      iso: formatIsoDate(view.year, view.month, d),
      day: d,
      outside: false,
    });
  }
  const trailing = (7 - (cells.length % 7)) % 7;
  for (let d = 1; d <= trailing; d += 1) {
    const nextDate = new Date(view.year, view.month + 1, d);
    cells.push({
      iso: formatIsoDate(nextDate.getFullYear(), nextDate.getMonth(), nextDate.getDate()),
      day: nextDate.getDate(),
      outside: true,
    });
  }

  const handleCellKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, iso: string) => {
    const deltaMap: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7,
    };
    const delta = deltaMap[e.key];
    if (!delta) return;
    const p = parseIsoDate(iso);
    if (!p) return;
    e.preventDefault();
    const next = new Date(p.year, p.month, p.day + delta);
    const nextIso = formatIsoDate(next.getFullYear(), next.getMonth(), next.getDate());
    setView({ year: next.getFullYear(), month: next.getMonth() });
    if (!checkDisabled(nextIso)) {
      selectIso(nextIso);
    }
  };

  return (
    <div
      role="group"
      aria-label={isZh ? "日历" : "Calendar"}
      style={{ fontFamily: "var(--tone-font-sans)" }}
      className={toneCn(
        "w-full max-w-[300px] rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-3.5 text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)] select-none",
        className
      )}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => shiftMonth(-1)}
          aria-label={isZh ? "上个月" : "Previous month"}
          className="tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
        >
          <ChevronLeft size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </button>

        <div className="tone-tabular text-[length:var(--tone-text-caption)] font-semibold tracking-[-0.01em] text-[var(--tone-ink)]">
          {isZh ? `${view.year} 年 ${view.month + 1} 月` : `${monthNamesEn[view.month]} ${view.year}`}
        </div>

        <button
          type="button"
          onClick={() => shiftMonth(1)}
          aria-label={isZh ? "下个月" : "Next month"}
          className="tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
        >
          <ChevronRight size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </button>
      </div>

      <div className="mb-1.5 grid grid-cols-7 gap-1 text-center">
        {weekdays.map((wd) => (
          <span
            key={wd}
            className="text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-faint)]"
          >
            {wd}
          </span>
        ))}
      </div>

      <div role="grid" className="grid grid-cols-7 gap-1">
        {cells.map((cell) => {
          const selected = activeValue === cell.iso;
          const isToday = cell.iso === today.iso;
          const disabled = checkDisabled(cell.iso);
          return (
            <button
              key={cell.iso}
              type="button"
              disabled={disabled}
              aria-label={cell.iso}
              aria-pressed={selected}
              aria-current={isToday ? "date" : undefined}
              onClick={() => selectIso(cell.iso)}
              onKeyDown={(e) => handleCellKeyDown(e, cell.iso)}
              className={toneCn(
                "tone-tabular tone-focus relative flex h-8 w-full items-center justify-center rounded-[var(--tone-radius-sm)] text-[length:var(--tone-text-sm)] font-medium transition-colors duration-[var(--tone-dur-instant)]",
                selected
                  ? "bg-[var(--tone-primary)] font-semibold text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-xs)]"
                  : isToday
                    ? "border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
                    : cell.outside
                      ? "text-[var(--tone-ink-disabled)] hover:bg-[var(--tone-bg-hover)]"
                      : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                disabled ? "cursor-not-allowed opacity-35" : "cursor-pointer"
              )}
            >
              <span>{cell.day}</span>
              {isToday && !selected && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 h-1 w-1 rounded-full bg-[var(--tone-accent)]"
                />
              )}
            </button>
          );
        })}
      </div>

      {showTodayButton && (
        <div className="mt-3 flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-2.5">
          <span className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
            {activeValue || (isZh ? "未选择日期" : "No date selected")}
          </span>
          <button
            type="button"
            disabled={checkDisabled(today.iso)}
            onClick={() => {
              setView({ year: today.year, month: today.month });
              selectIso(today.iso);
            }}
            className="tone-focus cursor-pointer rounded-[var(--tone-radius-xs)] px-2 py-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-accent-ink)] transition-colors hover:bg-[var(--tone-accent-soft)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            {isZh ? "今天" : "Today"}
          </button>
        </div>
      )}
    </div>
  );
}

export const Calendar = ToneCalendar;
export type CalendarProps = ToneCalendarProps;
