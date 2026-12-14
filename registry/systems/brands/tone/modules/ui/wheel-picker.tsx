"use client";

import * as React from "react";
import { toneCn } from "../cn";
import { type ToneLocale, triggerToneSound } from "../format";
import type { ToneMotionMode } from "../motion-tokens";
import { triggerToneHaptic, useToneLocale, useToneMotionMode } from "../runtime";
import { ToneSheet } from "./sheet";

export interface ToneWheelPickerOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface ToneWheelPickerColumn {
  id: string;
  label?: string;
  options: ReadonlyArray<ToneWheelPickerOption>;
  widthClassName?: string;
}

export interface ToneWheelPickerProps {
  /** One or more picker columns (multi-column cascading supported via controlled `value` + `onChange`). */
  columns: ReadonlyArray<ToneWheelPickerColumn>;
  /** Selected option values aligned by column index. */
  value?: ReadonlyArray<string>;
  defaultValue?: ReadonlyArray<string>;
  onChange?: (values: string[], changedColumnIndex: number) => void;
  /** Row height in px (default `40`). */
  itemHeight?: number;
  /** Odd number of visible rows (default `5`). */
  visibleCount?: 3 | 5 | 7;
  /** Fire tactile selection feedback when crossing wheel detents (default `true`). */
  haptic?: boolean;
  /** Fire optional Web Audio micro-tick when crossing detents (default `false`). */
  sound?: boolean;
  locale?: ToneLocale;
  className?: string;
}

function resolveWheelValues(
  columns: ReadonlyArray<ToneWheelPickerColumn>,
  rawValues?: ReadonlyArray<string>
): string[] {
  return columns.map((col, idx) => {
    const candidate = rawValues?.[idx];
    if (candidate !== undefined && col.options.some((o) => o.value === candidate && !o.disabled)) {
      return candidate;
    }
    const firstEnabled = col.options.find((o) => !o.disabled);
    return firstEnabled?.value ?? col.options[0]?.value ?? "";
  });
}

function WheelColumn({
  column,
  columnIndex,
  selectedValue,
  itemHeight,
  visibleCount,
  motionMode,
  onSelect,
}: {
  column: ToneWheelPickerColumn;
  columnIndex: number;
  selectedValue: string;
  itemHeight: number;
  visibleCount: number;
  motionMode: ToneMotionMode;
  onSelect: (value: string, colIndex: number) => void;
}) {
  const isReducedOrInstant = motionMode !== "normal";
  const colId = React.useId();
  const listRef = React.useRef<HTMLDivElement | null>(null);
  const settleTimerRef = React.useRef<number | null>(null);
  const progScrollTimerRef = React.useRef<number | null>(null);
  const lastIndexRef = React.useRef<number>(-1);
  const programmaticScrollRef = React.useRef<boolean>(false);

  const padSlots = Math.floor(visibleCount / 2);
  const containerHeight = itemHeight * visibleCount;
  const activeIndex = Math.max(
    0,
    column.options.findIndex((o) => o.value === selectedValue)
  );

  React.useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const targetTop = activeIndex * itemHeight;
    if (Math.abs(el.scrollTop - targetTop) > 1) {
      programmaticScrollRef.current = true;
      el.scrollTo({
        top: targetTop,
        behavior: isReducedOrInstant || lastIndexRef.current < 0 ? "auto" : "smooth",
      });
      if (progScrollTimerRef.current !== null) {
        window.clearTimeout(progScrollTimerRef.current);
      }
      progScrollTimerRef.current = window.setTimeout(() => {
        progScrollTimerRef.current = null;
        programmaticScrollRef.current = false;
      }, 180);
    }
    lastIndexRef.current = activeIndex;
  }, [activeIndex, itemHeight, isReducedOrInstant]);

  React.useEffect(
    () => () => {
      if (settleTimerRef.current !== null) {
        window.clearTimeout(settleTimerRef.current);
      }
      if (progScrollTimerRef.current !== null) {
        window.clearTimeout(progScrollTimerRef.current);
      }
    },
    []
  );

  const commitIndex = React.useCallback(
    (rawIdx: number) => {
      if (column.options.length === 0) return;
      const clamped = Math.max(0, Math.min(column.options.length - 1, rawIdx));
      let resolved = clamped;
      if (column.options[resolved]?.disabled) {
        let offset = 1;
        while (offset < column.options.length) {
          if (
            resolved + offset < column.options.length &&
            !column.options[resolved + offset]?.disabled
          ) {
            resolved += offset;
            break;
          }
          if (resolved - offset >= 0 && !column.options[resolved - offset]?.disabled) {
            resolved -= offset;
            break;
          }
          offset += 1;
        }
      }
      const opt = column.options[resolved];
      if (!opt || opt.disabled) return;
      if (opt.value !== selectedValue) {
        onSelect(opt.value, columnIndex);
      }
    },
    [column.options, columnIndex, onSelect, selectedValue]
  );

  const handleScroll = () => {
    const el = listRef.current;
    if (!el || programmaticScrollRef.current) return;
    const approxIdx = Math.round(el.scrollTop / itemHeight);
    if (approxIdx !== lastIndexRef.current) {
      lastIndexRef.current = approxIdx;
      commitIndex(approxIdx);
    }
    if (settleTimerRef.current !== null) {
      window.clearTimeout(settleTimerRef.current);
    }
    settleTimerRef.current = window.setTimeout(() => {
      const node = listRef.current;
      if (!node) return;
      const finalIdx = Math.round(node.scrollTop / itemHeight);
      commitIndex(finalIdx);
    }, 90);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (column.options.length === 0) return;
    let nextIdx: number | null = null;
    if (e.key === "ArrowDown") nextIdx = Math.min(column.options.length - 1, activeIndex + 1);
    else if (e.key === "ArrowUp") nextIdx = Math.max(0, activeIndex - 1);
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = column.options.length - 1;
    if (nextIdx !== null) {
      e.preventDefault();
      commitIndex(nextIdx);
    }
  };

  const activeOptionId = column.options[activeIndex] ? `${colId}-opt-${activeIndex}` : undefined;

  return (
    <div
      ref={listRef}
      role="listbox"
      tabIndex={0}
      aria-label={column.label ?? column.id}
      aria-activedescendant={activeOptionId}
      onScroll={handleScroll}
      onKeyDown={handleKeyDown}
      style={{ height: containerHeight }}
      className={toneCn(
        "tone-no-scrollbar tone-focus relative min-w-0 flex-1 snap-y snap-mandatory overflow-y-auto overscroll-contain rounded-[var(--tone-radius-md)] select-none",
        motionMode === "normal" && "scroll-smooth",
        column.widthClassName
      )}
    >
      <div style={{ height: padSlots * itemHeight }} aria-hidden="true" />
      {column.options.map((opt, idx) => {
        const isSelected = opt.value === selectedValue;
        const dist = Math.abs(idx - activeIndex);
        const opacity = opt.disabled ? 0.3 : dist === 0 ? 1 : dist === 1 ? 0.58 : 0.32;
        const scale = dist === 0 ? 1 : dist === 1 ? 0.94 : 0.88;
        return (
          <button
            key={opt.value}
            id={`${colId}-opt-${idx}`}
            type="button"
            role="option"
            tabIndex={-1}
            aria-selected={isSelected}
            disabled={opt.disabled}
            onClick={() => {
              if (!opt.disabled) commitIndex(idx);
            }}
            style={{
              height: itemHeight,
              opacity,
              transform: isReducedOrInstant ? undefined : `scale(${scale})`,
            }}
            className={toneCn(
              "tone-tap-highlight-none flex w-full snap-center items-center justify-center truncate px-2 text-center transition-[opacity,transform,color] duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)]",
              isSelected
                ? "text-[length:var(--tone-text-base)] font-medium text-[var(--tone-ink)]"
                : "text-[length:var(--tone-text-caption)] font-normal text-[var(--tone-ink-secondary)]",
              opt.disabled ? "cursor-not-allowed" : "cursor-pointer"
            )}
          >
            <span className="tone-tabular truncate">{opt.label}</span>
          </button>
        );
      })}
      <div style={{ height: padSlots * itemHeight }} aria-hidden="true" />
    </div>
  );
}

/**
 * Native-grade iOS scroll-snap wheel picker (`ToneWheelPicker`) supporting single or cascading
 * multi-column selection with optical depth fade, detent haptics, and full keyboard accessibility.
 */
export const ToneWheelPicker = React.forwardRef<HTMLDivElement, ToneWheelPickerProps>(
  function ToneWheelPicker(
    {
      columns,
      value: controlledValue,
      defaultValue,
      onChange,
      itemHeight = 44,
      visibleCount = 5,
      haptic = true,
      sound = false,
      locale: localeProp,
      className = "",
    },
    ref
  ) {
    const locale = useToneLocale(localeProp);
    const isZh = locale === "zh";
    const motionMode = useToneMotionMode();
    const isControlled = controlledValue !== undefined;
    const [internalValues, setInternalValues] = React.useState<string[]>(() =>
      resolveWheelValues(columns, defaultValue)
    );

    const activeValues = React.useMemo(
      () => resolveWheelValues(columns, isControlled ? controlledValue : internalValues),
      [columns, isControlled, controlledValue, internalValues]
    );

    const handleSelect = React.useCallback(
      (nextVal: string, colIdx: number) => {
        const next = [...activeValues];
        if (next[colIdx] === nextVal) return;
        next[colIdx] = nextVal;
        if (haptic) triggerToneHaptic("selection");
        if (sound) triggerToneSound("tick");
        if (!isControlled) setInternalValues(next);
        onChange?.(next, colIdx);
      },
      [activeValues, haptic, sound, isControlled, onChange]
    );

    const containerHeight = itemHeight * visibleCount;
    const hasColumnLabels = columns.some((c) => Boolean(c.label));

    return (
      <div
        ref={ref}
        data-tone-wheel-picker="true"
        role="group"
        aria-label={isZh ? "滚轮选择器" : "Wheel picker"}
        style={{ fontFamily: "var(--tone-font-sans)" }}
        className={toneCn(
          "relative w-full min-w-0 overflow-hidden rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)]",
          className
        )}
      >
        {hasColumnLabels && (
          <div className="flex items-center border-b border-[var(--tone-border-subtle)] px-2 py-1.5">
            {columns.map((col) => (
              <div
                key={col.id}
                className={toneCn(
                  "min-w-0 flex-1 truncate text-center text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]",
                  col.widthClassName
                )}
              >
                {col.label ?? ""}
              </div>
            ))}
          </div>
        )}

        <div className="relative px-2" style={{ height: containerHeight }}>
          {/* Center selection band */}
          <div
            aria-hidden="true"
            style={{ height: itemHeight }}
            className="pointer-events-none absolute inset-x-2 top-1/2 z-0 -translate-y-1/2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]"
          />

          {/* Top & bottom optical edge fades */}
          <div
            aria-hidden="true"
            style={{
              height: Math.floor(visibleCount / 2) * itemHeight,
              background:
                "linear-gradient(to bottom, var(--tone-bg-surface) 8%, color-mix(in srgb, var(--tone-bg-surface) 0%, transparent) 100%)",
            }}
            className="pointer-events-none absolute inset-x-0 top-0 z-20"
          />
          <div
            aria-hidden="true"
            style={{
              height: Math.floor(visibleCount / 2) * itemHeight,
              background:
                "linear-gradient(to top, var(--tone-bg-surface) 8%, color-mix(in srgb, var(--tone-bg-surface) 0%, transparent) 100%)",
            }}
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20"
          />

          <div className="relative z-10 flex h-full w-full items-stretch gap-1">
            {columns.map((col, idx) => (
              <WheelColumn
                key={col.id}
                column={col}
                columnIndex={idx}
                selectedValue={activeValues[idx] ?? ""}
                itemHeight={itemHeight}
                visibleCount={visibleCount}
                motionMode={motionMode}
                onSelect={handleSelect}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }
);

ToneWheelPicker.displayName = "ToneWheelPicker";

export interface ToneWheelPickerSheetProps extends Omit<ToneWheelPickerProps, "onChange"> {
  open: boolean;
  onClose: () => void;
  title?: string;
  cancelLabel?: string;
  confirmLabel?: string;
  onChange?: (values: string[], changedColumnIndex: number) => void;
  onConfirm?: (values: string[]) => void;
  contained?: boolean;
}

/**
 * Mobile bottom-sheet wrapper pairing `ToneWheelPicker` with native Cancel / Title / Confirm header bar.
 */
export function ToneWheelPickerSheet({
  open,
  onClose,
  title,
  cancelLabel,
  confirmLabel,
  columns,
  value,
  defaultValue,
  onChange,
  onConfirm,
  itemHeight = 40,
  visibleCount = 5,
  haptic = true,
  sound = false,
  contained = false,
  locale: localeProp,
  className = "",
}: ToneWheelPickerSheetProps) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const [draft, setDraft] = React.useState<string[]>(() =>
    resolveWheelValues(columns, value ?? defaultValue)
  );

  React.useEffect(() => {
    if (open) {
      setDraft(resolveWheelValues(columns, value ?? defaultValue));
    }
  }, [open, columns, value, defaultValue]);

  const handleWheelChange = (next: string[], colIdx: number) => {
    setDraft(next);
    onChange?.(next, colIdx);
  };

  const handleConfirm = () => {
    if (haptic) triggerToneHaptic("impact-light");
    onConfirm?.(resolveWheelValues(columns, draft));
    onClose();
  };

  return (
    <ToneSheet
      open={open}
      onClose={onClose}
      side="bottom"
      contained={contained}
      locale={locale}
      className={className}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] pb-2.5">
          <button
            type="button"
            onClick={onClose}
            className="tone-focus tone-touch-target tone-tap-highlight-none inline-flex h-9 cursor-pointer items-center rounded-[var(--tone-radius-md)] px-2 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:text-[var(--tone-ink)]"
          >
            {cancelLabel ?? (isZh ? "取消" : "Cancel")}
          </button>
          {title && (
            <span className="truncate text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]">
              {title}
            </span>
          )}
          <button
            type="button"
            onClick={handleConfirm}
            className="tone-focus tone-touch-target tone-tap-highlight-none inline-flex h-9 cursor-pointer items-center rounded-[var(--tone-radius-md)] px-2 text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-accent-ink)] transition-opacity duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:opacity-80"
          >
            {confirmLabel ?? (isZh ? "确定" : "Done")}
          </button>
        </div>

        <ToneWheelPicker
          columns={columns}
          value={draft}
          onChange={handleWheelChange}
          itemHeight={itemHeight}
          visibleCount={visibleCount}
          haptic={haptic}
          sound={sound}
          locale={locale}
        />
      </div>
    </ToneSheet>
  );
}

export const WheelPicker = ToneWheelPicker;
export const WheelPickerSheet = ToneWheelPickerSheet;
