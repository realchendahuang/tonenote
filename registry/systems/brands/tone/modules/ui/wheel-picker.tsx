"use client";

import * as React from "react";
import { toneCn } from "../cn";
import { isToneZhLocale, type ToneLocale, triggerToneSound } from "../format";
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
  /** Row height in px (default `44`). */
  itemHeight?: number;
  /** Odd number of visible rows (default `5`). */
  visibleCount?: 3 | 5 | 7;
  /** Disable interaction across all wheel columns. */
  disabled?: boolean;
  /** Surface style: `"card"` uses opaque surface background, `"transparent"` integrates directly inside sheets. */
  surface?: "card" | "transparent";
  /** Fire tactile selection feedback when crossing wheel detents (default `true`). */
  haptic?: boolean;
  /** Fire optional Web Audio micro-tick when crossing detents (default `false`). */
  sound?: boolean;
  locale?: ToneLocale;
  className?: string;
}

type WheelInteractionMode = "idle" | "drag" | "wheel" | "touch" | "animating";

const DRAG_THRESHOLD_PX = 4;
const WHEEL_SETTLE_MS = 100;
const WHEEL_NUDGE_THRESHOLD_PX = 4;
const TOUCH_SETTLE_MS = 120;

function resolveEnabledIndex(
  options: ReadonlyArray<ToneWheelPickerOption>,
  rawIdx: number
): number {
  if (options.length === 0) return -1;
  const clamped = Math.max(0, Math.min(options.length - 1, rawIdx));
  if (!options[clamped]?.disabled) return clamped;
  for (let offset = 1; offset < options.length; offset += 1) {
    if (clamped + offset < options.length && !options[clamped + offset]?.disabled) {
      return clamped + offset;
    }
    if (clamped - offset >= 0 && !options[clamped - offset]?.disabled) {
      return clamped - offset;
    }
  }
  return -1;
}

function findNextEnabledIndex(
  options: ReadonlyArray<ToneWheelPickerOption>,
  fromIdx: number,
  direction: 1 | -1
): number {
  for (let idx = fromIdx + direction; idx >= 0 && idx < options.length; idx += direction) {
    if (!options[idx]?.disabled) return idx;
  }
  return fromIdx;
}

function stepEnabledIndex(
  options: ReadonlyArray<ToneWheelPickerOption>,
  fromIdx: number,
  direction: 1 | -1,
  steps: number
): number {
  let cursor = Math.max(0, Math.min(options.length - 1, fromIdx));
  for (let i = 0; i < steps; i += 1) {
    const next = findNextEnabledIndex(options, cursor, direction);
    if (next === cursor) break;
    cursor = next;
  }
  return cursor;
}

function isDiscreteMouseWheel(e: WheelEvent, rawDelta: number): boolean {
  if (e.deltaMode !== 0) return true;
  const abs = Math.abs(rawDelta);
  return abs >= 80 && Number.isInteger(rawDelta) && (abs % 100 === 0 || abs % 120 === 0);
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
  disabled = false,
  onSelect,
}: {
  column: ToneWheelPickerColumn;
  columnIndex: number;
  selectedValue: string;
  itemHeight: number;
  visibleCount: number;
  motionMode: ToneMotionMode;
  disabled?: boolean;
  onSelect: (value: string, colIndex: number) => void;
}) {
  const isReducedOrInstant = motionMode !== "normal";
  const colId = React.useId();
  const listRef = React.useRef<HTMLDivElement | null>(null);
  const [isDragging, setIsDragging] = React.useState(false);

  const interactionModeRef = React.useRef<WheelInteractionMode>("idle");
  const didMountRef = React.useRef<boolean>(false);
  const lastIndexRef = React.useRef<number>(-1);
  const animRafRef = React.useRef<number | null>(null);
  const animTargetIdxRef = React.useRef<number | null>(null);
  const wheelSettleTimerRef = React.useRef<number | null>(null);
  const touchSettleTimerRef = React.useRef<number | null>(null);
  const wheelScrollPosRef = React.useRef<number>(0);
  const wheelGestureDeltaRef = React.useRef<number>(0);
  const wheelStartIdxRef = React.useRef<number>(0);
  const suppressClickUntilRef = React.useRef<number>(0);
  const dragCleanupRef = React.useRef<(() => void) | null>(null);

  const padSlots = Math.floor(visibleCount / 2);
  const containerHeight = itemHeight * visibleCount;
  const activeIndex = Math.max(
    0,
    column.options.findIndex((o) => o.value === selectedValue)
  );

  const commitIndex = React.useCallback(
    (rawIdx: number): number => {
      const resolved = resolveEnabledIndex(column.options, rawIdx);
      if (resolved < 0) return -1;
      const opt = column.options[resolved];
      if (!opt || opt.disabled) return -1;
      if (opt.value !== selectedValue) {
        onSelect(opt.value, columnIndex);
      }
      return resolved;
    },
    [column.options, columnIndex, onSelect, selectedValue]
  );

  // Latest-value refs so native event listeners never close over stale props/callbacks
  const latestRef = React.useRef({
    options: column.options,
    activeIndex,
    itemHeight,
    visibleCount,
    containerHeight,
    isReducedOrInstant,
    commitIndex,
  });
  latestRef.current = {
    options: column.options,
    activeIndex,
    itemHeight,
    visibleCount,
    containerHeight,
    isReducedOrInstant,
    commitIndex,
  };

  const cancelAnimation = React.useCallback(() => {
    if (animRafRef.current !== null) {
      window.cancelAnimationFrame(animRafRef.current);
      animRafRef.current = null;
    }
    animTargetIdxRef.current = null;
    const el = listRef.current;
    if (el && interactionModeRef.current === "animating") {
      el.style.scrollSnapType = "";
      interactionModeRef.current = "idle";
    }
  }, []);

  const clearTimers = React.useCallback(() => {
    if (wheelSettleTimerRef.current !== null) {
      window.clearTimeout(wheelSettleTimerRef.current);
      wheelSettleTimerRef.current = null;
    }
    if (touchSettleTimerRef.current !== null) {
      window.clearTimeout(touchSettleTimerRef.current);
      touchSettleTimerRef.current = null;
    }
  }, []);

  const animateToIndex = React.useCallback(
    (targetIdx: number, durationMs = 170) => {
      const el = listRef.current;
      const { itemHeight: rowH, isReducedOrInstant: instant } = latestRef.current;
      if (!el || targetIdx < 0) return;

      cancelAnimation();
      const targetTop = targetIdx * rowH;
      const startTop = el.scrollTop;
      const distance = targetTop - startTop;

      if (instant || durationMs <= 0 || Math.abs(distance) < 0.5) {
        el.style.scrollSnapType = "";
        el.scrollTop = targetTop;
        interactionModeRef.current = "idle";
        lastIndexRef.current = targetIdx;
        return;
      }

      interactionModeRef.current = "animating";
      animTargetIdxRef.current = targetIdx;
      el.style.scrollSnapType = "none";

      const startTime = performance.now();
      const step = (now: number) => {
        const node = listRef.current;
        if (!node || interactionModeRef.current !== "animating") {
          animRafRef.current = null;
          return;
        }
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / durationMs);
        const eased = 1 - (1 - progress) ** 3;
        node.scrollTop = startTop + distance * eased;

        if (progress < 1) {
          animRafRef.current = window.requestAnimationFrame(step);
        } else {
          animRafRef.current = null;
          animTargetIdxRef.current = null;
          node.scrollTop = targetTop;
          node.style.scrollSnapType = "";
          interactionModeRef.current = "idle";
          lastIndexRef.current = targetIdx;
        }
      };

      animRafRef.current = window.requestAnimationFrame(step);
    },
    [cancelAnimation]
  );

  // Sync scrollTop ONLY on initial mount or external/click/keyboard value changes —
  // never interrupt an active user drag, wheel, or touch gesture.
  React.useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const targetTop = activeIndex * itemHeight;

    if (!didMountRef.current) {
      didMountRef.current = true;
      el.scrollTop = targetTop;
      lastIndexRef.current = activeIndex;
      return;
    }

    const mode = interactionModeRef.current;
    if (mode === "drag" || mode === "wheel" || mode === "touch") {
      lastIndexRef.current = activeIndex;
      return;
    }

    if (mode === "animating" && animTargetIdxRef.current === activeIndex) {
      lastIndexRef.current = activeIndex;
      return;
    }

    if (Math.abs(el.scrollTop - targetTop) > 1) {
      animateToIndex(activeIndex, isReducedOrInstant ? 0 : 180);
    }
    lastIndexRef.current = activeIndex;
  }, [activeIndex, itemHeight, isReducedOrInstant, column.options.length, animateToIndex]);

  // Non-passive desktop wheel & trackpad handler (discrete notch stepping + smooth pixel accumulation)
  React.useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (disabled) return;
      const {
        options,
        activeIndex: curIdx,
        itemHeight: rowH,
        visibleCount: visCount,
        containerHeight: boxH,
        commitIndex: commit,
      } = latestRef.current;
      if (options.length <= 1) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      const rawDelta =
        e.deltaMode === 1 ? e.deltaY * rowH : e.deltaMode === 2 ? e.deltaY * boxH : e.deltaY;
      if (rawDelta === 0) return;

      e.preventDefault();

      // Discrete mouse wheel notches: crisp 1-detent-per-click stepping with smooth glide
      if (isDiscreteMouseWheel(e, rawDelta)) {
        if (wheelSettleTimerRef.current !== null) {
          window.clearTimeout(wheelSettleTimerRef.current);
          wheelSettleTimerRef.current = null;
        }
        const dir: 1 | -1 = rawDelta > 0 ? 1 : -1;
        const stepCount =
          e.deltaMode === 1
            ? Math.max(1, Math.round(Math.abs(e.deltaY) / 3))
            : e.deltaMode === 2
              ? Math.max(1, visCount - 1)
              : Math.max(1, Math.round(Math.abs(rawDelta) / 100));

        const baseIdx =
          interactionModeRef.current === "animating" && animTargetIdxRef.current !== null
            ? animTargetIdxRef.current
            : interactionModeRef.current === "wheel"
              ? Math.round(wheelScrollPosRef.current / rowH)
              : curIdx;

        const targetIdx = stepEnabledIndex(options, baseIdx, dir, stepCount);
        lastIndexRef.current = targetIdx;
        commit(targetIdx);
        animateToIndex(targetIdx, 160);
        return;
      }

      // Continuous trackpad / fine-wheel stream: 1:1 smooth tracking + settle snap with nudge support
      const maxScroll = Math.max(0, (options.length - 1) * rowH);
      if (interactionModeRef.current !== "wheel") {
        cancelAnimation();
        interactionModeRef.current = "wheel";
        el.style.scrollSnapType = "none";
        wheelScrollPosRef.current = el.scrollTop;
        wheelGestureDeltaRef.current = 0;
        wheelStartIdxRef.current = Math.round(el.scrollTop / rowH);
      }

      const clampedDelta = Math.max(-rowH * 2.5, Math.min(rowH * 2.5, rawDelta));
      wheelGestureDeltaRef.current += clampedDelta;
      wheelScrollPosRef.current = Math.max(
        0,
        Math.min(maxScroll, wheelScrollPosRef.current + clampedDelta)
      );
      el.scrollTop = wheelScrollPosRef.current;

      const approxIdx = Math.round(wheelScrollPosRef.current / rowH);
      if (approxIdx !== lastIndexRef.current) {
        lastIndexRef.current = approxIdx;
        commit(approxIdx);
      }

      if (wheelSettleTimerRef.current !== null) {
        window.clearTimeout(wheelSettleTimerRef.current);
      }
      wheelSettleTimerRef.current = window.setTimeout(() => {
        wheelSettleTimerRef.current = null;
        if (interactionModeRef.current !== "wheel") return;

        const {
          options: settleOptions,
          itemHeight: settleRowH,
          commitIndex: settleCommit,
        } = latestRef.current;
        const roundedIdx = Math.round(wheelScrollPosRef.current / settleRowH);
        let targetIdx: number;
        if (
          roundedIdx === wheelStartIdxRef.current &&
          Math.abs(wheelGestureDeltaRef.current) >= WHEEL_NUDGE_THRESHOLD_PX
        ) {
          const dir: 1 | -1 = wheelGestureDeltaRef.current > 0 ? 1 : -1;
          targetIdx = findNextEnabledIndex(settleOptions, wheelStartIdxRef.current, dir);
        } else {
          targetIdx = resolveEnabledIndex(settleOptions, roundedIdx);
        }

        wheelGestureDeltaRef.current = 0;
        if (targetIdx >= 0) {
          lastIndexRef.current = targetIdx;
          settleCommit(targetIdx);
          animateToIndex(targetIdx, 160);
        } else {
          el.style.scrollSnapType = "";
          interactionModeRef.current = "idle";
        }
      }, WHEEL_SETTLE_MS);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
    };
  }, [animateToIndex, cancelAnimation, disabled]);

  React.useEffect(
    () => () => {
      cancelAnimation();
      clearTimers();
      dragCleanupRef.current?.();
      dragCleanupRef.current = null;
    },
    [cancelAnimation, clearTimers]
  );

  // Desktop mouse & pen click-and-drag with live detent feedback and short inertial glide
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (e.pointerType === "touch") return;
    if (e.button !== 0) return;
    const el = listRef.current;
    if (!el || column.options.length <= 1) return;

    cancelAnimation();
    clearTimers();
    dragCleanupRef.current?.();
    dragCleanupRef.current = null;

    const pointerId = e.pointerId;
    const startY = e.clientY;
    const startScrollTop = el.scrollTop;
    let hasDragged = false;
    let captured = false;
    const samples: Array<{ y: number; t: number }> = [{ y: e.clientY, t: performance.now() }];

    const onPointerMove = (ev: PointerEvent) => {
      if (ev.pointerId !== pointerId) return;
      const node = listRef.current;
      if (!node) return;
      const dy = ev.clientY - startY;

      if (!hasDragged) {
        if (Math.abs(dy) < DRAG_THRESHOLD_PX) return;
        hasDragged = true;
        interactionModeRef.current = "drag";
        node.style.scrollSnapType = "none";
        setIsDragging(true);
        try {
          node.setPointerCapture(pointerId);
          captured = true;
        } catch {
          captured = false;
        }
      }

      ev.preventDefault();
      const { options, itemHeight: rowH, commitIndex: commit } = latestRef.current;
      const maxScroll = Math.max(0, (options.length - 1) * rowH);
      const nextTop = Math.max(0, Math.min(maxScroll, startScrollTop - dy));
      node.scrollTop = nextTop;

      const now = performance.now();
      samples.push({ y: ev.clientY, t: now });
      while (samples.length > 2 && now - samples[0]!.t > 100) {
        samples.shift();
      }

      const approxIdx = Math.round(nextTop / rowH);
      if (approxIdx !== lastIndexRef.current) {
        lastIndexRef.current = approxIdx;
        commit(approxIdx);
      }
    };

    const cleanupListeners = () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
      if (captured) {
        try {
          listRef.current?.releasePointerCapture(pointerId);
        } catch {
          // Pointer already released
        }
        captured = false;
      }
      dragCleanupRef.current = null;
    };

    const onPointerEnd = (ev: PointerEvent) => {
      if (ev.pointerId !== pointerId) return;
      cleanupListeners();

      if (!hasDragged) return;

      suppressClickUntilRef.current = performance.now() + 250;
      setIsDragging(false);

      const node = listRef.current;
      if (!node) {
        interactionModeRef.current = "idle";
        return;
      }

      const {
        options,
        itemHeight: rowH,
        isReducedOrInstant: instant,
        commitIndex: commit,
      } = latestRef.current;
      const maxScroll = Math.max(0, (options.length - 1) * rowH);

      const now = performance.now();
      let velocityY = 0; // px per ms; positive = cursor moved down -> scrollTop decreases
      const latestSample = samples[samples.length - 1];
      if (latestSample && now - latestSample.t <= 80 && samples.length >= 2) {
        const firstSample = samples[0]!;
        const dt = latestSample.t - firstSample.t;
        if (dt > 4) {
          velocityY = (latestSample.y - firstSample.y) / dt;
        }
      }

      const inertiaPx = instant ? 0 : Math.max(-rowH * 5, Math.min(rowH * 5, -velocityY * 140));
      const projectedTop = Math.max(0, Math.min(maxScroll, node.scrollTop + inertiaPx));
      const targetIdx = resolveEnabledIndex(options, Math.round(projectedTop / rowH));

      if (targetIdx >= 0) {
        lastIndexRef.current = targetIdx;
        commit(targetIdx);
        const travelPx = Math.abs(targetIdx * rowH - node.scrollTop);
        const duration = Math.min(280, Math.max(140, Math.round(120 + travelPx * 0.7)));
        animateToIndex(targetIdx, duration);
      } else {
        node.style.scrollSnapType = "";
        interactionModeRef.current = "idle";
      }
    };

    dragCleanupRef.current = cleanupListeners;
    window.addEventListener("pointermove", onPointerMove, { passive: false });
    window.addEventListener("pointerup", onPointerEnd);
    window.addEventListener("pointercancel", onPointerEnd);
  };

  const handleTouchStart = () => {
    cancelAnimation();
    if (wheelSettleTimerRef.current !== null) {
      window.clearTimeout(wheelSettleTimerRef.current);
      wheelSettleTimerRef.current = null;
    }
    const el = listRef.current;
    if (el) {
      el.style.scrollSnapType = "";
    }
    interactionModeRef.current = "touch";
  };

  const handleTouchEnd = () => {
    if (interactionModeRef.current !== "touch") return;
    if (touchSettleTimerRef.current !== null) return;
    touchSettleTimerRef.current = window.setTimeout(() => {
      touchSettleTimerRef.current = null;
      if (interactionModeRef.current === "touch") {
        interactionModeRef.current = "idle";
      }
    }, TOUCH_SETTLE_MS);
  };

  const handleScroll = () => {
    const el = listRef.current;
    if (!el) return;
    const mode = interactionModeRef.current;
    if (mode === "drag" || mode === "wheel" || mode === "animating") return;

    const approxIdx = Math.round(el.scrollTop / itemHeight);
    if (approxIdx !== lastIndexRef.current) {
      lastIndexRef.current = approxIdx;
      commitIndex(approxIdx);
    }

    if (touchSettleTimerRef.current !== null) {
      window.clearTimeout(touchSettleTimerRef.current);
    }
    touchSettleTimerRef.current = window.setTimeout(() => {
      touchSettleTimerRef.current = null;
      const node = listRef.current;
      if (!node) return;
      const currentMode = interactionModeRef.current;
      if (currentMode === "drag" || currentMode === "wheel" || currentMode === "animating") return;

      const rawIdx = Math.round(node.scrollTop / itemHeight);
      const targetIdx = resolveEnabledIndex(column.options, rawIdx);
      interactionModeRef.current = "idle";
      if (targetIdx >= 0) {
        lastIndexRef.current = targetIdx;
        commitIndex(targetIdx);
        if (Math.abs(node.scrollTop - targetIdx * itemHeight) > 1) {
          animateToIndex(targetIdx, 140);
        }
      }
    }, TOUCH_SETTLE_MS);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled || column.options.length === 0) return;
    let nextIdx: number | null = null;
    if (e.key === "ArrowDown") nextIdx = findNextEnabledIndex(column.options, activeIndex, 1);
    else if (e.key === "ArrowUp") nextIdx = findNextEnabledIndex(column.options, activeIndex, -1);
    else if (e.key === "PageDown") {
      nextIdx = stepEnabledIndex(column.options, activeIndex, 1, Math.max(1, visibleCount - 1));
    } else if (e.key === "PageUp") {
      nextIdx = stepEnabledIndex(column.options, activeIndex, -1, Math.max(1, visibleCount - 1));
    } else if (e.key === "Home") nextIdx = resolveEnabledIndex(column.options, 0);
    else if (e.key === "End") {
      nextIdx = resolveEnabledIndex(column.options, column.options.length - 1);
    }

    if (nextIdx !== null && nextIdx >= 0) {
      e.preventDefault();
      clearTimers();
      interactionModeRef.current = "idle";
      lastIndexRef.current = nextIdx;
      commitIndex(nextIdx);
      animateToIndex(nextIdx, 160);
    }
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (performance.now() < suppressClickUntilRef.current) {
      e.preventDefault();
      e.stopPropagation();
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
      onPointerDown={handlePointerDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
      onClickCapture={handleClickCapture}
      onKeyDown={handleKeyDown}
      style={{ height: containerHeight }}
      className={toneCn(
        "tone-no-scrollbar tone-focus relative min-w-0 flex-1 touch-pan-y snap-y snap-mandatory overflow-y-auto overscroll-contain rounded-[var(--tone-radius-md)] select-none",
        isDragging ? "cursor-grabbing" : "cursor-grab",
        column.widthClassName
      )}
    >
      <div style={{ height: padSlots * itemHeight }} aria-hidden="true" />
      {column.options.map((opt, idx) => {
        const isSelected = opt.value === selectedValue;
        const dist = Math.abs(idx - activeIndex);
        const opacity = opt.disabled ? 0.45 : dist === 0 ? 1 : dist === 1 ? 0.58 : 0.34;
        const scale = dist === 0 ? 1 : dist === 1 ? 0.94 : 0.88;
        return (
          <button
            key={opt.value}
            id={`${colId}-opt-${idx}`}
            type="button"
            role="option"
            tabIndex={-1}
            aria-selected={isSelected}
            disabled={disabled || opt.disabled}
            onClick={() => {
              if (opt.disabled || performance.now() < suppressClickUntilRef.current) return;
              clearTimers();
              interactionModeRef.current = "idle";
              lastIndexRef.current = idx;
              commitIndex(idx);
              animateToIndex(idx, 180);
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
              opt.disabled ? "cursor-not-allowed" : isDragging ? "cursor-grabbing" : "cursor-grab"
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
      disabled = false,
      surface = "card",
      haptic = true,
      sound = false,
      locale: localeProp,
      className = "",
    },
    ref
  ) {
    const locale = useToneLocale(localeProp);
    const isZh = isToneZhLocale(locale);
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
        data-disabled={disabled ? "true" : undefined}
        role="group"
        aria-disabled={disabled || undefined}
        aria-label={isZh ? "滚轮选择器" : "Wheel picker"}
        style={
          {
            fontFamily: "var(--tone-font-sans)",
            "--tone-parent-radius": "var(--tone-radius-xl)",
            "--tone-parent-pad": "8px",
          } as React.CSSProperties
        }
        className={toneCn(
          "relative w-full min-w-0 overflow-hidden rounded-[var(--tone-radius-xl)]",
          surface === "card" ? "bg-[var(--tone-bg-surface)]" : "bg-transparent",
          disabled && "pointer-events-none opacity-[var(--tone-opacity-disabled,0.45)]",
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
            className="pointer-events-none absolute inset-x-2 top-1/2 z-0 -translate-y-1/2 rounded-[var(--tone-radius-concentric)] border border-[var(--tone-border)] bg-[var(--tone-bg-selected)]"
          />

          <div
            style={{
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 28%, black 72%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 28%, black 72%, transparent 100%)",
            }}
            className="relative z-10 flex h-full w-full items-stretch gap-1"
          >
            {columns.map((col, idx) => (
              <WheelColumn
                key={col.id}
                column={col}
                columnIndex={idx}
                selectedValue={activeValues[idx] ?? ""}
                itemHeight={itemHeight}
                visibleCount={visibleCount}
                motionMode={motionMode}
                disabled={disabled}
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
  itemHeight = 44,
  visibleCount = 5,
  haptic = true,
  sound = false,
  contained = false,
  locale: localeProp,
  className = "",
}: ToneWheelPickerSheetProps) {
  const locale = useToneLocale(localeProp);
  const isZh = isToneZhLocale(locale);
  const [draft, setDraft] = React.useState<string[]>(() =>
    resolveWheelValues(columns, value ?? defaultValue)
  );
  const prevOpenRef = React.useRef(open);

  React.useEffect(() => {
    if (open && !prevOpenRef.current) {
      setDraft(resolveWheelValues(columns, value ?? defaultValue));
    }
    prevOpenRef.current = open;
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
          surface="transparent"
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
