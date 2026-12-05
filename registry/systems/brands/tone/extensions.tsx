"use client";

// Assembled deterministically from ./modules/* by scripts/build-registry.ts.
// Edit source files under registry/systems/brands/tone/modules/ and run `pnpm run build:registry`.

import {
  AlertCircle,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileCode2,
  Filter,
  GitCompareArrows,
  GripHorizontal,
  GripVertical,
  Keyboard,
  Layers,
  Loader2,
  Minus,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Sparkles,
  Square,
  Trash2,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValue,
  useTransform,
} from "motion/react";
import * as React from "react";
import {
  formatToneNumber,
  TONE_EASE_OUT,
  TONE_ICON_STROKE,
  TONE_SPRING_FLUID,
  TONE_SPRING_GENTLE,
  TONE_SPRING_SNAPPY,
  TONE_SPRING_TACTILE,
  ToneAvatarGroup,
  ToneBadge,
  ToneButton,
  toneCn,
  ToneCopyButton,
  ToneDialog,
  ToneGlass,
  ToneGlassSurfaceContext,
  ToneHoverCard,
  ToneIcon,
  ToneInput,
  ToneKbd,
  TonePopover,
  ToneScrollHeader,
  ToneSegmentedControl,
  ToneSheet,
  ToneTransitionPanel,
  triggerToneHaptic,
  triggerToneSound,
  useReducedMotion,
  useToneIsMobile,
  useToneLocale,
} from "./primitives";

/* ==========================================================================
 * 2. 6 High-Frequency Production Primitives
 *    ToneField / ToneFieldGroup, ToneSplitPane, ToneStatusView,
 *    ToneDateRangePicker, ToneFilterBar, ToneShortcutProvider / Sheet
 * ========================================================================== */

/* --- 2.1 ToneField & ToneFieldGroup --- */

export interface ToneFieldContextValue {
  id: string;
  descriptionId?: string;
  errorId?: string;
  describedBy?: string;
  invalid: boolean;
  required: boolean;
}

const ToneFieldContext = React.createContext<ToneFieldContextValue | null>(null);

export function useToneFieldContext(): ToneFieldContextValue | null {
  return React.useContext(ToneFieldContext);
}

export interface ToneFieldProps {
  label?: React.ReactNode;
  htmlFor?: string;
  required?: boolean;
  description?: React.ReactNode;
  error?: React.ReactNode;
  hint?: React.ReactNode;
  orientation?: "vertical" | "horizontal";
  className?: string;
  children: React.ReactNode;
}

export function ToneField({
  label,
  htmlFor,
  required = false,
  description,
  error,
  hint,
  orientation = "vertical",
  className = "",
  children,
}: ToneFieldProps) {
  const autoId = React.useId();
  const childExplicitId =
    React.isValidElement(children) &&
    children.type !== React.Fragment &&
    typeof (children.props as Record<string, unknown>).id === "string"
      ? ((children.props as Record<string, unknown>).id as string)
      : undefined;
  const fieldId = htmlFor ?? childExplicitId ?? `tone-field-${autoId}`;
  const descriptionId = description ? `${fieldId}-desc` : undefined;
  const errorId = error ? `${fieldId}-err` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(" ") || undefined;
  const invalid = Boolean(error);

  const ctxValue = React.useMemo<ToneFieldContextValue>(
    () => ({ id: fieldId, descriptionId, errorId, describedBy, invalid, required }),
    [fieldId, descriptionId, errorId, describedBy, invalid, required]
  );

  const enhancedChild = React.useMemo(() => {
    if (!React.isValidElement(children) || children.type === React.Fragment) return children;
    const childProps = children.props as Record<string, unknown>;
    const nextProps: Record<string, unknown> = {};
    if (childProps.id === undefined) nextProps.id = fieldId;
    if (describedBy) {
      const existing =
        typeof childProps["aria-describedby"] === "string"
          ? childProps["aria-describedby"].trim()
          : "";
      if (!existing) {
        nextProps["aria-describedby"] = describedBy;
      } else {
        const merged = Array.from(
          new Set([...existing.split(/\s+/), ...describedBy.split(/\s+/)])
        ).join(" ");
        if (merged !== existing) nextProps["aria-describedby"] = merged;
      }
    }
    if (invalid && childProps["aria-invalid"] === undefined) {
      nextProps["aria-invalid"] = true;
    }
    if (required && childProps["aria-required"] === undefined) {
      nextProps["aria-required"] = true;
    }
    return Object.keys(nextProps).length > 0 ? React.cloneElement(children, nextProps) : children;
  }, [children, fieldId, describedBy, invalid, required]);

  return (
    <ToneFieldContext.Provider value={ctxValue}>
      <div
        className={[
          orientation === "horizontal"
            ? "grid grid-cols-1 items-start gap-2 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-4"
            : "space-y-1.5",
          className,
        ].join(" ")}
      >
        {(label || hint) && (
          <div
            className={`flex items-baseline justify-between gap-2 ${
              orientation === "horizontal" ? "sm:pt-2" : ""
            }`}
          >
            {label ? (
              <label
                htmlFor={fieldId}
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="font-medium text-[var(--tone-ink)]"
              >
                {label}
                {required && (
                  <span className="ml-1 text-[var(--tone-danger)]" aria-hidden="true">
                    *
                  </span>
                )}
              </label>
            ) : (
              <span />
            )}
            {hint && (
              <span
                style={{ fontSize: "var(--tone-text-xs)" }}
                className="shrink-0 text-[var(--tone-ink-faint)]"
              >
                {hint}
              </span>
            )}
          </div>
        )}

        <div className="min-w-0 space-y-1.5">
          {enhancedChild}
          {description && (
            <p
              id={descriptionId}
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="leading-relaxed text-[var(--tone-ink-muted)]"
            >
              {description}
            </p>
          )}
          <AnimatePresence initial={false}>
            {error && (
              <motion.p
                key="field-error"
                id={errorId}
                role="alert"
                aria-live="polite"
                initial={{ opacity: 0, height: 0, y: -2 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -2 }}
                transition={{ duration: 0.16, ease: TONE_EASE_OUT }}
                style={{ fontSize: "var(--tone-text-xs)", color: "var(--tone-danger-ink)" }}
                className="flex items-center gap-1.5 overflow-hidden font-medium"
              >
                <AlertCircle
                  size={12}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  className="shrink-0"
                />
                <span>{error}</span>
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </ToneFieldContext.Provider>
  );
}

export interface ToneFieldGroupProps {
  legend?: React.ReactNode;
  description?: React.ReactNode;
  columns?: 1 | 2;
  className?: string;
  children: React.ReactNode;
}

export function ToneFieldGroup({
  legend,
  description,
  columns = 1,
  className = "",
  children,
}: ToneFieldGroupProps) {
  return (
    <fieldset className={`min-w-0 space-y-4 border-0 p-0 ${className}`}>
      {(legend || description) && (
        <div className="space-y-0.5 border-b border-[var(--tone-border)] pb-2.5">
          {legend && (
            <legend
              style={{ fontSize: "var(--tone-text-base)" }}
              className="font-semibold text-[var(--tone-ink)]"
            >
              {legend}
            </legend>
          )}
          {description && (
            <p style={{ fontSize: "var(--tone-text-xs)" }} className="text-[var(--tone-ink-muted)]">
              {description}
            </p>
          )}
        </div>
      )}
      <div className={columns === 2 ? "grid grid-cols-1 gap-4 sm:grid-cols-2" : "space-y-4"}>
        {children}
      </div>
    </fieldset>
  );
}

/* --- 2.2 ToneSplitPane --- */

export interface ToneSplitPaneProps {
  first: React.ReactNode;
  second: React.ReactNode;
  direction?: "horizontal" | "vertical";
  /** Automatically stack vertically when container width falls below this threshold (px) */
  stackBelow?: number;
  defaultRatio?: number;
  ratio?: number;
  onRatioChange?: (ratio: number) => void;
  minFirstPx?: number;
  minSecondPx?: number;
  collapsible?: boolean;
  collapsed?: "first" | "second" | null;
  onCollapsedChange?: (collapsed: "first" | "second" | null) => void;
  className?: string;
  firstClassName?: string;
  secondClassName?: string;
}

export function ToneSplitPane({
  first,
  second,
  direction = "horizontal",
  stackBelow = 600,
  defaultRatio = 0.42,
  ratio: controlledRatio,
  onRatioChange,
  minFirstPx = 150,
  minSecondPx = 150,
  collapsible = false,
  collapsed: controlledCollapsed,
  onCollapsedChange,
  className = "",
  firstClassName = "",
  secondClassName = "",
}: ToneSplitPaneProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const [internalRatio, setInternalRatio] = React.useState(defaultRatio);
  const [internalCollapsed, setInternalCollapsed] = React.useState<"first" | "second" | null>(null);
  const [dragging, setDragging] = React.useState(false);
  const [narrowStack, setNarrowStack] = React.useState(false);

  const ratio = controlledRatio ?? internalRatio;
  const collapsed = controlledCollapsed !== undefined ? controlledCollapsed : internalCollapsed;
  const effectiveDir: "horizontal" | "vertical" =
    direction === "horizontal" && narrowStack ? "vertical" : direction;

  const setRatio = React.useCallback(
    (next: number) => {
      const clamped = Math.max(0.1, Math.min(0.9, next));
      if (controlledRatio === undefined) setInternalRatio(clamped);
      onRatioChange?.(clamped);
    },
    [controlledRatio, onRatioChange]
  );

  const setCollapsed = React.useCallback(
    (next: "first" | "second" | null) => {
      if (controlledCollapsed === undefined) setInternalCollapsed(next);
      onCollapsedChange?.(next);
    },
    [controlledCollapsed, onCollapsedChange]
  );

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 800;
      setNarrowStack(width > 0 && width < stackBelow);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [stackBelow]);

  const computeClampedRatio = React.useCallback(
    (clientX: number, clientY: number) => {
      const el = containerRef.current;
      if (!el) return ratio;
      const rect = el.getBoundingClientRect();
      const total = effectiveDir === "horizontal" ? rect.width : rect.height;
      if (total <= 0) return ratio;
      const offset = effectiveDir === "horizontal" ? clientX - rect.left : clientY - rect.top;
      const minR = Math.min(0.45, minFirstPx / total);
      const maxR = Math.max(0.55, 1 - minSecondPx / total);
      return Math.max(minR, Math.min(maxR, offset / total));
    },
    [effectiveDir, minFirstPx, minSecondPx, ratio]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    if (collapsed) setCollapsed(null);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setRatio(computeClampedRatio(e.clientX, e.clientY));
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 0.1 : 0.03;
    const decKey = effectiveDir === "horizontal" ? "ArrowLeft" : "ArrowUp";
    const incKey = effectiveDir === "horizontal" ? "ArrowRight" : "ArrowDown";
    if (e.key === decKey) {
      e.preventDefault();
      if (collapsed) setCollapsed(null);
      setRatio(ratio - step);
    } else if (e.key === incKey) {
      e.preventDefault();
      if (collapsed) setCollapsed(null);
      setRatio(ratio + step);
    } else if (e.key === "Enter" || e.key === "0") {
      e.preventDefault();
      setCollapsed(null);
      setRatio(defaultRatio);
    } else if (collapsible && e.key === "Home") {
      e.preventDefault();
      setCollapsed(collapsed === "first" ? null : "first");
    } else if (collapsible && e.key === "End") {
      e.preventDefault();
      setCollapsed(collapsed === "second" ? null : "second");
    }
  };

  const firstPct =
    collapsed === "first" ? 0 : collapsed === "second" ? 100 : Math.round(ratio * 1000) / 10;
  const secondPct = 100 - firstPct;
  const isHoriz = effectiveDir === "horizontal";

  return (
    <div
      ref={containerRef}
      className={[
        "relative flex min-h-0 min-w-0 overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
        isHoriz ? "flex-row" : "flex-col",
        dragging ? "select-none" : "",
        className,
      ].join(" ")}
    >
      {/* First Pane */}
      <div
        style={{
          flexBasis: `${firstPct}%`,
          flexGrow: 0,
          flexShrink: 0,
          transition: dragging ? "none" : "flex-basis var(--tone-dur-control) var(--tone-ease-out)",
        }}
        className={`tone-scrollbar min-h-0 min-w-0 overflow-auto ${collapsed === "first" ? "hidden" : ""} ${firstClassName}`}
      >
        {first}
      </div>

      {/* Resizable Divider */}
      <div
        role="separator"
        tabIndex={0}
        aria-orientation={isHoriz ? "vertical" : "horizontal"}
        aria-valuenow={Math.round(firstPct)}
        aria-valuemin={10}
        aria-valuemax={90}
        aria-label="Resize split pane"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onDoubleClick={() => {
          setCollapsed(null);
          setRatio(defaultRatio);
        }}
        onKeyDown={handleKeyDown}
        className={[
          "tone-focus group relative z-10 flex shrink-0 items-center justify-center touch-none",
          isHoriz ? "w-px cursor-col-resize" : "h-px cursor-row-resize",
        ].join(" ")}
        style={{
          backgroundColor: dragging ? "var(--tone-accent)" : "var(--tone-border)",
        }}
      >
        {/* Invisible expanded hit zone */}
        <span
          className={
            isHoriz
              ? "absolute inset-y-0 -right-1.5 -left-1.5"
              : "absolute inset-x-0 -top-1.5 -bottom-1.5"
          }
          aria-hidden="true"
        />
        {/* Hover & active hairline highlight */}
        <span
          className={[
            "pointer-events-none absolute transition-colors",
            isHoriz ? "inset-y-0 w-[3px]" : "inset-x-0 h-[3px]",
            dragging
              ? "bg-[var(--tone-accent)]"
              : "bg-transparent group-hover:bg-[var(--tone-border-hover)]",
          ].join(" ")}
          aria-hidden="true"
        />
        {/* Subtle grip handle */}
        <span
          className={[
            "pointer-events-none relative z-10 flex items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-faint)] shadow-[var(--tone-shadow-xs)] transition-opacity",
            isHoriz ? "h-7 w-3.5" : "h-3.5 w-7",
            dragging
              ? "opacity-100 border-[var(--tone-accent)] text-[var(--tone-accent)]"
              : "opacity-80 group-hover:opacity-100",
          ].join(" ")}
        >
          {isHoriz ? (
            <GripVertical size={10} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          ) : (
            <GripHorizontal size={10} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          )}
        </span>

        {collapsible && (
          <button
            type="button"
            aria-label={collapsed ? "Restore pane" : "Collapse first pane"}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => {
              e.stopPropagation();
              setCollapsed(collapsed === "first" ? null : "first");
            }}
            className="tone-focus tone-touch-target absolute top-2 z-20 flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-xs)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] opacity-0 shadow-[var(--tone-shadow-xs)] transition-opacity group-hover:opacity-100 hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)] focus-visible:opacity-100"
          >
            {collapsed === "first" ? (
              <PanelLeftOpen size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            ) : (
              <PanelLeftClose size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            )}
          </button>
        )}
      </div>

      {/* Second Pane */}
      <div
        style={{
          flexBasis: `${secondPct}%`,
          flexGrow: 1,
          flexShrink: 1,
          transition: dragging ? "none" : "flex-basis var(--tone-dur-control) var(--tone-ease-out)",
        }}
        className={`tone-scrollbar min-h-0 min-w-0 overflow-auto ${collapsed === "second" ? "hidden" : ""} ${secondClassName}`}
      >
        {second}
      </div>
    </div>
  );
}

/* --- 2.3 ToneStatusView (extracted to modules/ui/status-view.tsx; re-exported for backward compatibility) --- */

export {
  ToneStatusView,
  type ToneStatusKind,
  type ToneStatusViewProps,
} from "./primitives";

/* --- 2.4 ToneDateRangePicker --- */

export interface ToneDateRange {
  from: string; // YYYY-MM-DD
  to: string; // YYYY-MM-DD
}

export interface ToneDateRangePickerProps {
  value?: ToneDateRange;
  defaultValue?: ToneDateRange;
  onChange?: (range: ToneDateRange) => void;
  locale?: "zh" | "en";
  align?: "start" | "center" | "end";
  placeholder?: string;
  /** Automatically render inside a bottom ToneSheet on mobile viewports (default true) */
  mobileSheet?: boolean;
  /** Force mobile bottom-sheet rendering regardless of viewport width */
  forceMobile?: boolean;
  className?: string;
}

function formatIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseIsoDate(iso: string): Date | null {
  const parts = iso.split("-").map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) return null;
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function addDays(base: Date, delta: number): Date {
  const next = new Date(base.getFullYear(), base.getMonth(), base.getDate());
  next.setDate(next.getDate() + delta);
  return next;
}

function diffDaysInclusive(fromIso: string, toIso: string): number {
  const a = parseIsoDate(fromIso);
  const b = parseIsoDate(toIso);
  if (!a || !b) return 0;
  return Math.max(1, Math.round(Math.abs(b.getTime() - a.getTime()) / 86_400_000) + 1);
}

function createDefaultRange(): ToneDateRange {
  const today = new Date();
  return { from: formatIsoDate(addDays(today, -6)), to: formatIsoDate(today) };
}

export function ToneDateRangePicker({
  value,
  defaultValue,
  onChange,
  locale: localeProp,
  align = "start",
  placeholder,
  mobileSheet = true,
  forceMobile = false,
  className = "",
}: ToneDateRangePickerProps) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const isMobileViewport = useToneIsMobile();
  const useBottomSheet = (forceMobile || isMobileViewport) && mobileSheet;
  const [internal, setInternal] = React.useState<ToneDateRange>(
    () => defaultValue ?? createDefaultRange()
  );
  const range = value ?? internal;
  const [open, setOpen] = React.useState(false);
  const [draftStart, setDraftStart] = React.useState<string | null>(null);
  const [hoverIso, setHoverIso] = React.useState<string | null>(null);

  const initialAnchor = parseIsoDate(range.from) ?? new Date();
  const [view, setView] = React.useState({
    year: initialAnchor.getFullYear(),
    month: initialAnchor.getMonth(),
  });

  React.useEffect(() => {
    const dt = parseIsoDate(range.from);
    if (dt) setView({ year: dt.getFullYear(), month: dt.getMonth() });
  }, [range.from]);

  const commitRange = React.useCallback(
    (next: ToneDateRange) => {
      if (!value) setInternal(next);
      onChange?.(next);
    },
    [value, onChange]
  );

  const shiftMonth = (delta: number) => {
    setView((prev) => {
      const dt = new Date(prev.year, prev.month + delta, 1);
      return { year: dt.getFullYear(), month: dt.getMonth() };
    });
  };

  const secondMonth = React.useMemo(() => {
    const dt = new Date(view.year, view.month + 1, 1);
    return { year: dt.getFullYear(), month: dt.getMonth() };
  }, [view]);

  const presets = React.useMemo(() => {
    const today = new Date();
    const todayIso = formatIsoDate(today);
    const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    return [
      {
        id: "7d",
        label: isZh ? "近 7 天" : "Last 7 days",
        range: { from: formatIsoDate(addDays(today, -6)), to: todayIso },
      },
      {
        id: "30d",
        label: isZh ? "近 30 天" : "Last 30 days",
        range: { from: formatIsoDate(addDays(today, -29)), to: todayIso },
      },
      {
        id: "90d",
        label: isZh ? "近 90 天" : "Last 90 days",
        range: { from: formatIsoDate(addDays(today, -89)), to: todayIso },
      },
      {
        id: "mtd",
        label: isZh ? "本月至今" : "Month to date",
        range: { from: formatIsoDate(monthStart), to: todayIso },
      },
    ];
  }, [isZh]);

  const activeStart = draftStart ?? range.from;
  const activeEnd = draftStart ? (hoverIso ?? draftStart) : range.to;
  const [normFrom, normTo] =
    activeStart <= activeEnd ? [activeStart, activeEnd] : [activeEnd, activeStart];

  const handleDayClick = (iso: string) => {
    if (!draftStart) {
      setDraftStart(iso);
      setHoverIso(iso);
      return;
    }
    const next: ToneDateRange =
      draftStart <= iso ? { from: draftStart, to: iso } : { from: iso, to: draftStart };
    commitRange(next);
    setDraftStart(null);
    setHoverIso(null);
    setOpen(false);
  };

  const weekdays = isZh
    ? ["日", "一", "二", "三", "四", "五", "六"]
    : ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

  const renderMonth = (year: number, month: number, fullWidth = false) => {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDow = new Date(year, month, 1).getDay();
    const monthLabel = isZh
      ? `${year}年 ${month + 1}月`
      : new Date(year, month, 1).toLocaleDateString("en-US", { year: "numeric", month: "short" });

    return (
      <div className={fullWidth ? "w-full space-y-2.5" : "w-[216px] space-y-2"}>
        <div
          style={{ fontSize: "var(--tone-text-sm)" }}
          className="tone-tabular text-center font-semibold text-[var(--tone-ink)]"
        >
          {monthLabel}
        </div>
        <div className="grid grid-cols-7 gap-y-1 text-center">
          {weekdays.map((w) => (
            <span
              key={w}
              style={{ fontSize: "var(--tone-text-2xs)" }}
              className="py-1 font-medium text-[var(--tone-ink-faint)]"
            >
              {w}
            </span>
          ))}
          {Array.from({ length: firstDow }).map((_, idx) => (
            <span key={`empty-${idx}`} />
          ))}
          {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
            const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
            const isStart = iso === normFrom;
            const isEnd = iso === normTo;
            const isEndpoint = isStart || isEnd;
            const inRange = iso > normFrom && iso < normTo;

            return (
              <button
                key={iso}
                type="button"
                onMouseEnter={() => {
                  if (draftStart) setHoverIso(iso);
                }}
                onClick={() => handleDayClick(iso)}
                style={{
                  fontSize: fullWidth ? "var(--tone-text-sm)" : "var(--tone-text-xs)",
                  backgroundColor: isEndpoint
                    ? "var(--tone-primary)"
                    : inRange
                      ? "var(--tone-bg-muted)"
                      : "transparent",
                  color: isEndpoint ? "var(--tone-ink-on-primary)" : "var(--tone-ink)",
                }}
                className={[
                  "tone-focus tone-tabular tone-tap-highlight-none flex w-full cursor-pointer items-center justify-center font-medium transition-colors",
                  fullWidth ? "h-10" : "h-7",
                  isStart && isEnd
                    ? "rounded-[var(--tone-radius-sm)]"
                    : isStart
                      ? "rounded-l-[var(--tone-radius-sm)]"
                      : isEnd
                        ? "rounded-r-[var(--tone-radius-sm)]"
                        : inRange
                          ? "rounded-none"
                          : "rounded-[var(--tone-radius-sm)] hover:bg-[var(--tone-bg-hover)]",
                ].join(" ")}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  const daysSpan = diffDaysInclusive(range.from, range.to);

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      setDraftStart(null);
      setHoverIso(null);
    }
  };

  const triggerButton = (
    <ToneButton
      variant="outline"
      size="md"
      onClick={useBottomSheet ? () => handleOpenChange(true) : undefined}
      className={`justify-between gap-2.5 ${className}`}
    >
      <span className="inline-flex min-w-0 items-center gap-2">
        <Calendar
          size={14}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          className="shrink-0 text-[var(--tone-ink-muted)]"
        />
        <span className="tone-tabular truncate text-[var(--tone-ink)]">
          {range.from && range.to
            ? `${range.from} – ${range.to}`
            : (placeholder ?? (isZh ? "选择日期区间" : "Pick date range"))}
        </span>
      </span>
      <ToneBadge tone="secondary" className="tone-tabular shrink-0">
        {isZh ? `${daysSpan} 天` : `${daysSpan}d`}
      </ToneBadge>
    </ToneButton>
  );

  if (useBottomSheet) {
    return (
      <>
        {triggerButton}
        <ToneSheet
          side="bottom"
          open={open}
          onClose={() => handleOpenChange(false)}
          title={isZh ? "选择日期区间" : "Select Date Range"}
          footer={
            <div className="flex w-full items-center justify-between gap-3">
              <span
                style={{ fontSize: "var(--tone-text-xs)" }}
                className="tone-tabular text-[var(--tone-ink-muted)]"
              >
                {draftStart
                  ? isZh
                    ? `${draftStart} 起，请选择结束日期`
                    : `From ${draftStart}, pick end`
                  : `${range.from} – ${range.to}`}
              </span>
              <ToneButton variant="primary" size="sm" onClick={() => handleOpenChange(false)}>
                {isZh ? "完成" : "Done"}
              </ToneButton>
            </div>
          }
        >
          <div className="space-y-4">
            <div className="tone-no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {presets.map((p) => {
                const active =
                  range.from === p.range.from && range.to === p.range.to && !draftStart;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      commitRange(p.range);
                      handleOpenChange(false);
                    }}
                    style={{
                      fontSize: "var(--tone-text-xs)",
                      backgroundColor: active ? "var(--tone-primary)" : "var(--tone-bg-subtle)",
                      color: active ? "var(--tone-ink-on-primary)" : "var(--tone-ink-secondary)",
                    }}
                    className="tone-focus tone-tap-highlight-none min-h-[36px] shrink-0 cursor-pointer rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] px-3 py-1.5 font-medium transition-colors"
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                aria-label={isZh ? "上个月" : "Previous month"}
                onClick={() => shiftMonth(-1)}
                className="tone-focus tone-touch-target tone-tap-highlight-none flex h-9 w-9 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <ChevronLeft size={16} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
              <span
                style={{ fontSize: "var(--tone-text-xs)" }}
                className="text-[var(--tone-ink-muted)]"
              >
                {draftStart
                  ? isZh
                    ? "请选择结束日期"
                    : "Select end date"
                  : isZh
                    ? "点选起止日期"
                    : "Tap start & end dates"}
              </span>
              <button
                type="button"
                aria-label={isZh ? "下个月" : "Next month"}
                onClick={() => shiftMonth(1)}
                className="tone-focus tone-touch-target tone-tap-highlight-none flex h-9 w-9 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <ChevronRight size={16} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </div>

            {renderMonth(view.year, view.month, true)}
          </div>
        </ToneSheet>
      </>
    );
  }

  return (
    <TonePopover
      open={open}
      onOpenChange={handleOpenChange}
      align={align}
      className="max-w-[calc(100vw-24px)] p-0"
      trigger={triggerButton}
    >
      <div className="flex flex-col sm:flex-row">
        {/* Preset Rail */}
        <div className="flex flex-row gap-1 overflow-x-auto border-b border-[var(--tone-border)] p-2.5 sm:w-32 sm:flex-col sm:border-r sm:border-b-0">
          {presets.map((p) => {
            const active = range.from === p.range.from && range.to === p.range.to && !draftStart;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  commitRange(p.range);
                  handleOpenChange(false);
                }}
                style={{
                  fontSize: "var(--tone-text-xs)",
                  backgroundColor: active ? "var(--tone-bg-selected)" : "transparent",
                  color: active ? "var(--tone-ink)" : "var(--tone-ink-secondary)",
                }}
                className="tone-focus shrink-0 cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1.5 text-left font-medium transition-colors hover:bg-[var(--tone-bg-hover)]"
              >
                {p.label}
              </button>
            );
          })}
        </div>

        {/* Dual Calendar Grid */}
        <div className="p-3">
          <div className="mb-2 flex items-center justify-between">
            <button
              type="button"
              aria-label={isZh ? "上个月" : "Previous month"}
              onClick={() => shiftMonth(-1)}
              className="tone-focus tone-touch-target flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <ChevronLeft size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </button>
            <span
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="text-[var(--tone-ink-muted)]"
            >
              {draftStart
                ? isZh
                  ? "请选择结束日期"
                  : "Select end date"
                : isZh
                  ? "点击起止日期"
                  : "Click start & end dates"}
            </span>
            <button
              type="button"
              aria-label={isZh ? "下个月" : "Next month"}
              onClick={() => shiftMonth(1)}
              className="tone-focus tone-touch-target flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <ChevronRight size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {renderMonth(view.year, view.month)}
            {renderMonth(secondMonth.year, secondMonth.month)}
          </div>
        </div>
      </div>
    </TonePopover>
  );
}

/* --- 2.5 ToneFilterBar (Linear-Style Structured Faceted Filter Bar) --- */

export type ToneFilterOperator = "is" | "is_not" | "contains" | "gt";

export interface ToneFilterFieldDef {
  id: string;
  label: string;
  operators?: ReadonlyArray<ToneFilterOperator>;
  options?: ReadonlyArray<{ value: string; label: string; dotColor?: string }>;
  placeholder?: string;
}

export interface ToneFilterRule {
  id: string;
  fieldId: string;
  operator: ToneFilterOperator;
  value: string;
}

export interface ToneSavedView {
  id: string;
  label: string;
  rules: ReadonlyArray<ToneFilterRule>;
}

export interface ToneFilterBarProps {
  fields: ReadonlyArray<ToneFilterFieldDef>;
  rules?: ReadonlyArray<ToneFilterRule>;
  defaultRules?: ReadonlyArray<ToneFilterRule>;
  onChange?: (rules: ToneFilterRule[]) => void;
  savedViews?: ReadonlyArray<ToneSavedView>;
  activeViewId?: string | null;
  onSelectView?: (view: ToneSavedView | null) => void;
  locale?: "zh" | "en";
  className?: string;
}

const OPERATOR_LABELS: Record<ToneFilterOperator, { zh: string; en: string }> = {
  is: { zh: "等于", en: "is" },
  is_not: { zh: "不等于", en: "is not" },
  contains: { zh: "包含", en: "contains" },
  gt: { zh: "大于", en: ">" },
};

export function ToneFilterBar({
  fields,
  rules: controlledRules,
  defaultRules = [],
  onChange,
  savedViews,
  activeViewId: controlledViewId,
  onSelectView,
  locale: localeProp,
  className = "",
}: ToneFilterBarProps) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const [internalRules, setInternalRules] = React.useState<ToneFilterRule[]>([...defaultRules]);
  const [internalViewId, setInternalViewId] = React.useState<string | null>(null);
  const [addOpen, setAddOpen] = React.useState(false);
  const [draftFieldId, setDraftFieldId] = React.useState<string>(fields[0]?.id ?? "");
  const [draftOp, setDraftOp] = React.useState<ToneFilterOperator>("is");
  const [draftVal, setDraftVal] = React.useState("");

  const rules = controlledRules ?? internalRules;
  const activeViewId = controlledViewId !== undefined ? controlledViewId : internalViewId;

  const updateRules = React.useCallback(
    (next: ToneFilterRule[]) => {
      if (!controlledRules) setInternalRules(next);
      if (controlledViewId === undefined) setInternalViewId(null);
      onChange?.(next);
    },
    [controlledRules, controlledViewId, onChange]
  );

  const selectedField = fields.find((f) => f.id === draftFieldId) ?? fields[0];
  const allowedOps: ReadonlyArray<ToneFilterOperator> = selectedField?.operators ?? [
    "is",
    "is_not",
    "contains",
  ];

  const handleSelectField = (fieldId: string) => {
    setDraftFieldId(fieldId);
    const f = fields.find((item) => item.id === fieldId);
    const ops = f?.operators ?? ["is", "is_not", "contains"];
    setDraftOp(ops[0]);
    setDraftVal(f?.options?.[0]?.value ?? "");
  };

  const commitDraftRule = (explicitValue?: string) => {
    if (!selectedField) return;
    const val = (explicitValue ?? draftVal).trim();
    if (!val) return;
    const nextRule: ToneFilterRule = {
      id: `f-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      fieldId: selectedField.id,
      operator: draftOp,
      value: val,
    };
    updateRules([...rules, nextRule]);
    setDraftVal("");
    setAddOpen(false);
  };

  const cycleRuleOperator = (rule: ToneFilterRule) => {
    const field = fields.find((f) => f.id === rule.fieldId);
    const ops = field?.operators ?? (["is", "is_not", "contains", "gt"] as const);
    const idx = ops.indexOf(rule.operator);
    const nextOp = ops[(idx + 1) % ops.length];
    updateRules(rules.map((r) => (r.id === rule.id ? { ...r, operator: nextOp } : r)));
  };

  const updateRuleValue = (ruleId: string, nextVal: string) => {
    updateRules(rules.map((r) => (r.id === ruleId ? { ...r, value: nextVal } : r)));
  };

  const removeRule = (ruleId: string) => {
    updateRules(rules.filter((r) => r.id !== ruleId));
  };

  return (
    <div className={`space-y-2.5 ${className}`}>
      {/* Saved Views Strip */}
      {savedViews && savedViews.length > 0 && (
        <div className="tone-no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5">
          <span
            style={{ fontSize: "var(--tone-text-xs)" }}
            className="shrink-0 pr-1 text-[var(--tone-ink-faint)]"
          >
            {isZh ? "视图" : "Views"}
          </span>
          {savedViews.map((view) => {
            const active = activeViewId === view.id;
            return (
              <button
                key={view.id}
                type="button"
                onClick={() => {
                  if (active) {
                    if (controlledViewId === undefined) setInternalViewId(null);
                    onSelectView?.(null);
                    if (!controlledRules) setInternalRules([]);
                    onChange?.([]);
                  } else {
                    if (controlledViewId === undefined) setInternalViewId(view.id);
                    onSelectView?.(view);
                    if (!controlledRules) setInternalRules([...view.rules]);
                    onChange?.([...view.rules]);
                  }
                }}
                style={{
                  fontSize: "var(--tone-text-xs)",
                  backgroundColor: active ? "var(--tone-primary)" : "var(--tone-bg-surface)",
                  color: active ? "var(--tone-ink-on-primary)" : "var(--tone-ink-secondary)",
                  borderColor: active ? "var(--tone-primary)" : "var(--tone-border)",
                }}
                className="tone-focus tone-pressable inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border px-2.5 py-1 font-medium transition-colors hover:border-[var(--tone-border-hover)]"
              >
                <span>{view.label}</span>
                <span className="tone-tabular opacity-70">{view.rules.length}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Structured Filter Chips + Add Filter */}
      <div className="flex flex-wrap items-center gap-1.5">
        <AnimatePresence mode="popLayout" initial={false}>
          {rules.map((rule) => {
            const field = fields.find((f) => f.id === rule.fieldId);
            const opt = field?.options?.find((o) => o.value === rule.value);
            return (
              <motion.div
                key={rule.id}
                layout="position"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.12 } }}
                transition={TONE_SPRING_SNAPPY}
                style={{ fontSize: "var(--tone-text-xs)" }}
                className="inline-flex h-7 items-center overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
              >
                <span className="border-r border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2 py-1 font-medium text-[var(--tone-ink-secondary)]">
                  {field?.label ?? rule.fieldId}
                </span>
                <button
                  type="button"
                  onClick={() => cycleRuleOperator(rule)}
                  title={isZh ? "点击切换运算符" : "Click to cycle operator"}
                  className="tone-focus cursor-pointer border-r border-[var(--tone-border-subtle)] px-2 py-1 text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                >
                  {isZh ? OPERATOR_LABELS[rule.operator].zh : OPERATOR_LABELS[rule.operator].en}
                </button>
                {field?.options && field.options.length > 0 ? (
                  <TonePopover
                    align="start"
                    className="min-w-[140px] p-1"
                    trigger={
                      <button
                        type="button"
                        className="tone-focus inline-flex cursor-pointer items-center gap-1.5 px-2 py-1 font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
                      >
                        {opt?.dotColor && (
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: opt.dotColor }}
                          />
                        )}
                        <span>{opt?.label ?? rule.value}</span>
                      </button>
                    }
                  >
                    <div className="space-y-0.5">
                      {field.options.map((o) => (
                        <button
                          key={o.value}
                          type="button"
                          onClick={() => updateRuleValue(rule.id, o.value)}
                          className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1.5 text-left text-xs text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
                        >
                          <span className="inline-flex items-center gap-1.5">
                            {o.dotColor && (
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: o.dotColor }}
                              />
                            )}
                            <span>{o.label}</span>
                          </span>
                          {o.value === rule.value && (
                            <Check size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                          )}
                        </button>
                      ))}
                    </div>
                  </TonePopover>
                ) : (
                  <span className="px-2 py-1 font-medium text-[var(--tone-ink)]">{rule.value}</span>
                )}
                <button
                  type="button"
                  aria-label={isZh ? "移除筛选条件" : "Remove filter"}
                  onClick={() => removeRule(rule.id)}
                  className="tone-focus tone-touch-target flex h-full cursor-pointer items-center border-l border-[var(--tone-border-subtle)] px-1.5 text-[var(--tone-ink-faint)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                >
                  <X size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Add Filter Popover */}
        <TonePopover
          open={addOpen}
          onOpenChange={(next) => {
            setAddOpen(next);
            if (next && fields[0] && !fields.some((f) => f.id === draftFieldId)) {
              handleSelectField(fields[0].id);
            }
          }}
          align="start"
          className="w-[272px] p-3"
          trigger={
            <ToneButton variant="outline" size="sm">
              <Filter size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{isZh ? "添加筛选" : "Add filter"}</span>
            </ToneButton>
          }
        >
          <div className="space-y-3">
            <div className="space-y-1.5">
              <div
                style={{ fontSize: "var(--tone-text-xs)" }}
                className="font-medium text-[var(--tone-ink-muted)]"
              >
                {isZh ? "属性" : "Field"}
              </div>
              <div className="flex flex-wrap gap-1">
                {fields.map((f) => {
                  const active = f.id === selectedField?.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => handleSelectField(f.id)}
                      style={{
                        fontSize: "var(--tone-text-xs)",
                        backgroundColor: active ? "var(--tone-primary)" : "var(--tone-bg-subtle)",
                        color: active ? "var(--tone-ink-on-primary)" : "var(--tone-ink-secondary)",
                      }}
                      className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2 py-1 font-medium transition-colors"
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <div
                style={{ fontSize: "var(--tone-text-xs)" }}
                className="font-medium text-[var(--tone-ink-muted)]"
              >
                {isZh ? "运算符" : "Operator"}
              </div>
              <div className="flex flex-wrap gap-1">
                {allowedOps.map((op) => {
                  const active = op === draftOp;
                  return (
                    <button
                      key={op}
                      type="button"
                      onClick={() => setDraftOp(op)}
                      style={{
                        fontSize: "var(--tone-text-xs)",
                        borderColor: active ? "var(--tone-primary)" : "var(--tone-border)",
                        backgroundColor: active
                          ? "var(--tone-bg-selected)"
                          : "var(--tone-bg-surface)",
                      }}
                      className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] border px-2 py-1 font-medium text-[var(--tone-ink)]"
                    >
                      {isZh ? OPERATOR_LABELS[op].zh : OPERATOR_LABELS[op].en}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <div
                style={{ fontSize: "var(--tone-text-xs)" }}
                className="font-medium text-[var(--tone-ink-muted)]"
              >
                {isZh ? "值" : "Value"}
              </div>
              {selectedField?.options && selectedField.options.length > 0 ? (
                <div className="tone-scrollbar max-h-40 space-y-0.5 overflow-y-auto">
                  {selectedField.options.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => commitDraftRule(opt.value)}
                      className="tone-focus flex w-full cursor-pointer items-center gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1.5 text-left text-xs text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
                    >
                      {opt.dotColor && (
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: opt.dotColor }}
                        />
                      )}
                      <span>{opt.label}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  <ToneInput
                    value={draftVal}
                    onChange={(e) => setDraftVal(e.target.value)}
                    placeholder={
                      selectedField?.placeholder ?? (isZh ? "输入筛选值..." : "Enter value...")
                    }
                    onKeyDown={(e) => {
                      if (e.nativeEvent.isComposing || e.keyCode === 229) return;
                      if (e.key === "Enter") {
                        e.preventDefault();
                        commitDraftRule();
                      }
                    }}
                  />
                  <ToneButton variant="primary" size="sm" onClick={() => commitDraftRule()}>
                    <Plus size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </ToneButton>
                </div>
              )}
            </div>
          </div>
        </TonePopover>

        {rules.length > 0 && (
          <ToneButton variant="ghost" size="sm" onClick={() => updateRules([])}>
            {isZh ? "清空筛选" : "Clear all"}
          </ToneButton>
        )}
      </div>
    </div>
  );
}

/* --- 2.6 ToneShortcutProvider + useToneShortcut + ToneShortcutSheet --- */

export interface ToneShortcutBinding {
  id: string;
  /** e.g. "mod+k", "shift+?", "g i", "t" */
  keys: string;
  label: string;
  group?: string;
  enabled?: boolean;
  allowInInput?: boolean;
  handler: (event: KeyboardEvent) => void;
}

interface RegisteredShortcutMeta {
  id: string;
  keys: string;
  label: string;
  group: string;
  enabled: boolean;
}

interface ShortcutContextValue {
  register: (binding: ToneShortcutBinding) => () => void;
  shortcuts: ReadonlyArray<RegisteredShortcutMeta>;
  sheetOpen: boolean;
  setSheetOpen: (open: boolean) => void;
  isMac: boolean;
}

const ShortcutContext = React.createContext<ShortcutContextValue | null>(null);

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (target.isContentEditable) return true;
  return Boolean(target.closest("[contenteditable='true'], [role='textbox']"));
}

function normalizeKeyToken(raw: string): string {
  const lower = raw.toLowerCase();
  if (lower === " ") return "space";
  if (lower === "escape") return "esc";
  return lower;
}

function matchSingleStroke(stroke: string, e: KeyboardEvent, isMac: boolean): boolean {
  const parts = stroke
    .toLowerCase()
    .split("+")
    .map((p) => p.trim())
    .filter(Boolean);
  let needMod = false;
  let needShift = false;
  let needAlt = false;
  let keyToken = "";

  for (const part of parts) {
    if (part === "mod" || part === "meta" || part === "cmd" || part === "ctrl") {
      needMod = true;
    } else if (part === "shift") {
      needShift = true;
    } else if (part === "alt" || part === "option") {
      needAlt = true;
    } else {
      keyToken = part;
    }
  }

  const hasMod = isMac ? e.metaKey : e.ctrlKey;
  if (needMod !== hasMod) return false;
  if (needAlt !== e.altKey) return false;

  const actualKey = normalizeKeyToken(e.key);
  if (keyToken === "?" && actualKey === "?") return true;
  if (needShift !== e.shiftKey) return false;
  return actualKey === keyToken;
}

export function formatToneShortcutTokens(keys: string, isMac: boolean): string[] {
  return keys
    .trim()
    .split(/\s+/)
    .flatMap((stroke, strokeIdx, arr) => {
      const tokens = stroke.split("+").map((t) => {
        const lower = t.toLowerCase();
        if (lower === "mod") return isMac ? "⌘" : "Ctrl";
        if (lower === "shift") return isMac ? "⇧" : "Shift";
        if (lower === "alt") return isMac ? "⌥" : "Alt";
        if (lower === "esc") return "Esc";
        if (lower === "enter") return "↵";
        return t.toUpperCase();
      });
      return strokeIdx < arr.length - 1 ? [...tokens, "then"] : tokens;
    });
}

export interface ToneShortcutProviderProps {
  children: React.ReactNode;
  /** Enable built-in `?` / `mod+/` toggle for ToneShortcutSheet (default true) */
  enableDefaultSheetShortcut?: boolean;
}

export function ToneShortcutProvider({
  children,
  enableDefaultSheetShortcut = true,
}: ToneShortcutProviderProps) {
  const bindingsRef = React.useRef<Map<string, ToneShortcutBinding>>(new Map());
  const chordBufferRef = React.useRef<{ key: string; ts: number } | null>(null);
  const [shortcuts, setShortcuts] = React.useState<RegisteredShortcutMeta[]>([]);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [isMac, setIsMac] = React.useState(true);

  React.useEffect(() => {
    if (typeof navigator === "undefined") return;
    setIsMac(/mac|iphone|ipad|ipod/i.test(navigator.platform || navigator.userAgent));
  }, []);

  const syncMeta = React.useCallback(() => {
    const list: RegisteredShortcutMeta[] = [];
    bindingsRef.current.forEach((b) => {
      list.push({
        id: b.id,
        keys: b.keys,
        label: b.label,
        group: b.group ?? "General",
        enabled: b.enabled !== false,
      });
    });
    setShortcuts(list);
  }, []);

  const register = React.useCallback(
    (binding: ToneShortcutBinding) => {
      const prev = bindingsRef.current.get(binding.id);
      bindingsRef.current.set(binding.id, binding);
      const metaChanged =
        !prev ||
        prev.keys !== binding.keys ||
        prev.label !== binding.label ||
        prev.group !== binding.group ||
        prev.enabled !== binding.enabled;
      if (metaChanged) syncMeta();

      return () => {
        if (bindingsRef.current.get(binding.id) === binding) {
          bindingsRef.current.delete(binding.id);
          syncMeta();
        }
      };
    },
    [syncMeta]
  );

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing || e.keyCode === 229) return;
      const inInput = isEditableElement(e.target);

      if (enableDefaultSheetShortcut && !inInput) {
        if (e.key === "?" || ((isMac ? e.metaKey : e.ctrlKey) && e.key === "/")) {
          e.preventDefault();
          setSheetOpen((v) => !v);
          return;
        }
      }

      const now = Date.now();
      const prevChord =
        chordBufferRef.current && now - chordBufferRef.current.ts <= 800
          ? chordBufferRef.current.key
          : null;

      let matched = false;
      for (const binding of bindingsRef.current.values()) {
        if (binding.enabled === false) continue;
        if (inInput && !binding.allowInInput) continue;

        const strokes = binding.keys.trim().split(/\s+/);
        if (strokes.length === 1) {
          if (matchSingleStroke(strokes[0], e, isMac)) {
            e.preventDefault();
            binding.handler(e);
            chordBufferRef.current = null;
            matched = true;
            break;
          }
        } else if (strokes.length === 2 && prevChord) {
          if (prevChord === strokes[0].toLowerCase() && matchSingleStroke(strokes[1], e, isMac)) {
            e.preventDefault();
            binding.handler(e);
            chordBufferRef.current = null;
            matched = true;
            break;
          }
        }
      }

      if (!matched && !inInput && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.length === 1) {
        chordBufferRef.current = { key: e.key.toLowerCase(), ts: now };
      } else if (!matched && e.key !== "Shift") {
        chordBufferRef.current = null;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [enableDefaultSheetShortcut, isMac]);

  const value = React.useMemo<ShortcutContextValue>(
    () => ({ register, shortcuts, sheetOpen, setSheetOpen, isMac }),
    [register, shortcuts, sheetOpen, isMac]
  );

  return <ShortcutContext.Provider value={value}>{children}</ShortcutContext.Provider>;
}

export function useToneShortcutRegistry() {
  const ctx = React.useContext(ShortcutContext);
  if (!ctx) {
    return {
      shortcuts: [] as ReadonlyArray<RegisteredShortcutMeta>,
      sheetOpen: false,
      setSheetOpen: () => {},
      isMac: true,
    };
  }
  return {
    shortcuts: ctx.shortcuts,
    sheetOpen: ctx.sheetOpen,
    setSheetOpen: ctx.setSheetOpen,
    isMac: ctx.isMac,
  };
}

export function useToneShortcut(binding: ToneShortcutBinding): void {
  const ctx = React.useContext(ShortcutContext);
  const handlerRef = React.useRef(binding.handler);
  handlerRef.current = binding.handler;

  React.useEffect(() => {
    if (!ctx) return;
    return ctx.register({
      ...binding,
      handler: (ev) => handlerRef.current(ev),
    });
  }, [
    ctx,
    binding.id,
    binding.keys,
    binding.label,
    binding.group,
    binding.enabled,
    binding.allowInInput,
  ]);
}

export interface ToneShortcutSheetProps {
  open?: boolean;
  onClose?: () => void;
  extraShortcuts?: ReadonlyArray<{ id: string; keys: string; label: string; group?: string }>;
  locale?: "zh" | "en";
}

export function ToneShortcutSheet({
  open: controlledOpen,
  onClose,
  extraShortcuts = [],
  locale: localeProp,
}: ToneShortcutSheetProps) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const { shortcuts, sheetOpen, setSheetOpen, isMac } = useToneShortcutRegistry();
  const [query, setQuery] = React.useState("");

  const isOpen = controlledOpen !== undefined ? controlledOpen : sheetOpen;
  const handleClose = () => {
    if (onClose) onClose();
    else setSheetOpen(false);
  };

  const merged = React.useMemo(() => {
    const map = new Map<string, { id: string; keys: string; label: string; group: string }>();
    for (const s of shortcuts) {
      if (s.enabled) map.set(s.id, { id: s.id, keys: s.keys, label: s.label, group: s.group });
    }
    for (const s of extraShortcuts) {
      map.set(s.id, {
        id: s.id,
        keys: s.keys,
        label: s.label,
        group: s.group ?? (isZh ? "通用" : "General"),
      });
    }
    if (!map.has("tone-sheet-toggle")) {
      map.set("tone-sheet-toggle", {
        id: "tone-sheet-toggle",
        keys: "shift+?",
        label: isZh ? "打开快捷键速查表" : "Toggle shortcuts sheet",
        group: isZh ? "系统" : "System",
      });
    }
    return [...map.values()];
  }, [shortcuts, extraShortcuts, isZh]);

  const grouped = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const groups = new Map<string, Array<{ id: string; keys: string; label: string }>>();
    for (const item of merged) {
      if (q && !`${item.label} ${item.keys} ${item.group}`.toLowerCase().includes(q)) continue;
      const list = groups.get(item.group) ?? [];
      list.push(item);
      groups.set(item.group, list);
    }
    return [...groups.entries()];
  }, [merged, query]);

  return (
    <ToneDialog
      open={isOpen}
      onClose={handleClose}
      maxWidth="md"
      title={isZh ? "键盘快捷键" : "Keyboard Shortcuts"}
      description={
        isZh
          ? "输入框聚焦时自动静默 · 按 ? 或 ⌘/ 随时唤起"
          : "Silenced inside text inputs · Press ? or ⌘/ anytime"
      }
    >
      <div className="space-y-4">
        <ToneInput
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          clearable
          onClear={() => setQuery("")}
          leadingIcon={<Search size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />}
          placeholder={isZh ? "搜索快捷键或动作..." : "Filter shortcuts..."}
        />

        <div className="tone-scrollbar max-h-[340px] space-y-4 overflow-y-auto pr-1">
          {grouped.length === 0 ? (
            <div
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="py-6 text-center text-[var(--tone-ink-muted)]"
            >
              {isZh ? "未找到匹配的快捷键" : "No matching shortcuts"}
            </div>
          ) : (
            grouped.map(([group, items]) => (
              <div key={group} className="space-y-1.5">
                <div
                  style={{ fontSize: "var(--tone-text-xs)" }}
                  className="font-semibold tracking-[0.04em] text-[var(--tone-ink-faint)] uppercase"
                >
                  {group}
                </div>
                <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
                  {items.map((item) => {
                    const tokens = formatToneShortcutTokens(item.keys, isMac);
                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 px-3 py-2"
                      >
                        <span
                          style={{ fontSize: "var(--tone-text-sm)" }}
                          className="text-[var(--tone-ink)]"
                        >
                          {item.label}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1">
                          {tokens.map((tok, idx) =>
                            tok === "then" ? (
                              <span
                                key={`${tok}-${idx}`}
                                style={{ fontSize: "var(--tone-text-2xs)" }}
                                className="px-0.5 text-[var(--tone-ink-faint)]"
                              >
                                {isZh ? "后" : "then"}
                              </span>
                            ) : (
                              <ToneKbd key={`${tok}-${idx}`}>{tok}</ToneKbd>
                            )
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </ToneDialog>
  );
}

/* ==========================================================================
 * 3. Pure-Neutral Data Visualization 6-Piece Suite (SVG + motion/react)
 *    100% --tone-chart-1..8 driven · Zero External Chart Deps · All .tone-tabular
 * ========================================================================== */

const CHART_COLOR_VARS = [
  "var(--tone-chart-1)",
  "var(--tone-chart-2)",
  "var(--tone-chart-3)",
  "var(--tone-chart-4)",
  "var(--tone-chart-5)",
  "var(--tone-chart-6)",
  "var(--tone-chart-7)",
  "var(--tone-chart-8)",
] as const;

const getChartColorVar = (i: number, override?: string) =>
  override ?? CHART_COLOR_VARS[i % CHART_COLOR_VARS.length];

const useChartLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

const defaultChartValueFormatter = (v: number) => formatToneNumber(v, { locale: "en" });

interface ChartSeriesBase {
  id: string;
  label: string;
  data: ReadonlyArray<number>;
  colorVar?: string;
}

function useToneChart<T extends ChartSeriesBase>(
  series: ReadonlyArray<T>,
  labels: ReadonlyArray<string>,
  height: number,
  opts?: { bar?: boolean; horiz?: boolean }
) {
  const wrapRef = React.useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = React.useState(440);
  const [hoverIdx, setHoverIdx] = React.useState<number | null>(null);
  const [hiddenIds, setHiddenIds] = React.useState<Set<string>>(() => new Set());

  useChartLayoutEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const setW = (w: number) => w > 0 && setWidth(Math.floor(w));
    setW(el.getBoundingClientRect().width);
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((es) => setW(es[0]?.contentRect.width ?? 0));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const bar = Boolean(opts?.bar);
  const isHoriz = Boolean(opts?.horiz);
  const colored = series.map((s, idx) => ({ ...s, color: getChartColorVar(idx, s.colorVar) }));
  const visible = colored.filter((s) => !hiddenIds.has(s.id));
  const toggle = (id: string) =>
    setHiddenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else if (series.length - next.size > 1) next.add(id);
      return next;
    });

  const onKeyDown = (e: React.KeyboardEvent<SVGSVGElement>) => {
    const n = labels.length;
    if (!n) return;
    const k = e.key;
    const inc = k === "ArrowRight" || (bar && k === "ArrowDown");
    const dec = k === "ArrowLeft" || (bar && k === "ArrowUp");
    if (!inc && !dec && k !== "Home" && k !== "End" && k !== "Escape") return;
    e.preventDefault();
    setHoverIdx((p) =>
      k === "Escape"
        ? null
        : k === "Home"
          ? 0
          : k === "End"
            ? n - 1
            : inc
              ? p === null
                ? 0
                : Math.min(n - 1, p + 1)
              : p === null
                ? n - 1
                : Math.max(0, p - 1)
    );
  };

  const padTop = bar ? 12 : 14;
  const padBottom = bar ? 26 : 28;
  const padLeft = isHoriz ? 76 : 48;
  const plotW = Math.max(80, width - padLeft - 14);
  const plotH = Math.max(80, height - padTop - padBottom);
  const all = visible.flatMap((s) => s.data);
  const rawMax = all.length ? (bar ? Math.max(0, ...all) : Math.max(...all)) : 100;
  const rawMin = all.length ? Math.min(0, ...all) : 0;
  const sp = rawMax - rawMin || Math.abs(rawMax) || 1;
  const minVal = all.length && rawMin < 0 ? rawMin - sp * (bar ? 0.08 : 0.05) : rawMin;
  const pMax = all.length ? (rawMax > 0 ? rawMax + sp * 0.1 : Math.max(0, rawMax)) : 100;
  const maxVal = pMax === minVal ? minVal + 1 : pMax;
  const span = Math.abs(maxVal - minVal) || 1;
  const ticks =
    bar && minVal < 0 && maxVal > 0
      ? [minVal, minVal / 2, 0, maxVal / 2, maxVal]
      : [0, 0.33, 0.66, 1].map((t) => minVal + (maxVal - minVal) * t);
  const valPos = (v: number) =>
    isHoriz
      ? padLeft + ((v - minVal) / span) * plotW
      : padTop + plotH - ((v - minVal) / span) * plotH;

  return {
    wrapRef,
    width,
    height,
    labels,
    colored,
    visible,
    hoverIdx,
    setHoverIdx,
    hiddenIds,
    toggle,
    onKeyDown,
    bar,
    isHoriz,
    padTop,
    padLeft,
    plotW,
    plotH,
    minVal,
    maxVal,
    span,
    ticks,
    valPos,
  };
}

function ChartFrame({
  chart: c,
  className,
  showLegend,
  showGrid,
  ariaLabel,
  onPointerMove,
  tipLeft,
  tipTop = 10,
  tipWidth = 156,
  valueFormatter,
  tickFormatter,
  children,
}: {
  chart: ReturnType<typeof useToneChart<ChartSeriesBase>>;
  className: string;
  showLegend: boolean;
  showGrid: boolean;
  ariaLabel: string;
  onPointerMove: (e: React.PointerEvent<SVGSVGElement>) => void;
  tipLeft: number;
  tipTop?: number;
  tipWidth?: number;
  valueFormatter: (v: number) => string;
  tickFormatter?: (v: number) => string;
  children: React.ReactNode;
}) {
  const lbl = c.hoverIdx !== null ? c.labels[c.hoverIdx] : undefined;
  const readout =
    lbl !== undefined && c.hoverIdx !== null
      ? `${lbl}: ${c.visible
          .filter((s) => s.data[c.hoverIdx!] !== undefined)
          .map((s) => `${s.label} ${valueFormatter(s.data[c.hoverIdx!])}`)
          .join(", ")}`
      : "";
  const dot = c.bar ? "rounded-[2px]" : "rounded-full";
  return (
    <div className={`space-y-3 ${className}`}>
      {showLegend && c.colored.length > 0 && (
        <div className="flex flex-wrap items-center gap-3">
          {c.colored.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={!c.hiddenIds.has(s.id)}
              onClick={() => c.toggle(s.id)}
              className="tone-focus inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] transition-opacity hover:bg-[var(--tone-bg-hover)]"
              style={{ opacity: c.hiddenIds.has(s.id) ? 0.42 : 1 }}
            >
              <span className={`h-2 w-2 ${dot}`} style={{ backgroundColor: s.color }} />
              <span className="font-medium text-[var(--tone-ink-secondary)]">{s.label}</span>
            </button>
          ))}
        </div>
      )}
      <div ref={c.wrapRef} className="relative w-full select-none">
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {readout}
        </div>
        <svg
          width="100%"
          height={c.height}
          viewBox={`0 0 ${c.width} ${c.height}`}
          tabIndex={0}
          className="tone-focus block w-full overflow-visible rounded-[var(--tone-radius-md)]"
          onPointerMove={onPointerMove}
          onPointerLeave={() => c.setHoverIdx(null)}
          onKeyDown={c.onKeyDown}
          onFocus={() => c.setHoverIdx((p) => (p === null && c.labels.length > 0 ? 0 : p))}
          onBlur={() => c.setHoverIdx(null)}
          role="img"
          aria-label={ariaLabel}
        >
          {c.ticks.map((tick, idx) => {
            const isZero = Math.abs(tick) < 1e-9 && c.minVal < 0 && c.maxVal > 0;
            const pos = c.valPos(tick);
            const h = c.isHoriz;
            return (
              <g key={idx}>
                {(showGrid || isZero) && (
                  <line
                    x1={h ? pos : c.padLeft}
                    y1={h ? c.padTop : pos}
                    x2={h ? pos : c.padLeft + c.plotW}
                    y2={h ? c.padTop + c.plotH : pos}
                    stroke={isZero ? "var(--tone-border-strong)" : "var(--tone-border-subtle)"}
                    strokeWidth={1}
                  />
                )}
                <text
                  x={h ? pos : c.padLeft - 8}
                  y={h ? c.height - 6 : pos + 3.5}
                  textAnchor={h ? "middle" : "end"}
                  fill="var(--tone-ink-faint)"
                  fontSize="11"
                  className="tone-tabular"
                >
                  {tickFormatter ? tickFormatter(tick) : formatDefaultYTick(tick, c.span, !c.bar)}
                </text>
              </g>
            );
          })}
          {children}
        </svg>
        <AnimatePresence>
          {c.hoverIdx !== null && lbl !== undefined && (
            <motion.div
              key="tip"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 2, transition: { duration: 0.1 } }}
              transition={{ duration: 0.12, ease: TONE_EASE_OUT }}
              style={{ left: tipLeft, top: tipTop, width: tipWidth }}
              className="pointer-events-none absolute z-20 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-popover)] p-2.5 text-[length:var(--tone-text-xs)] shadow-[var(--tone-shadow-md)]"
            >
              <div className="mb-1.5 font-medium text-[var(--tone-ink-muted)]">{lbl}</div>
              <div className="space-y-1">
                {c.visible.map((s) =>
                  s.data[c.hoverIdx!] === undefined ? null : (
                    <div key={s.id} className="flex items-center justify-between gap-2">
                      <span className="inline-flex min-w-0 items-center gap-1.5 truncate text-[var(--tone-ink-secondary)]">
                        <span
                          className={`h-1.5 w-1.5 shrink-0 ${dot}`}
                          style={{ backgroundColor: s.color }}
                        />
                        <span className="truncate">{s.label}</span>
                      </span>
                      <span className="tone-tabular shrink-0 font-semibold text-[var(--tone-ink)]">
                        {valueFormatter(s.data[c.hoverIdx!])}
                      </span>
                    </div>
                  )
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function clampTipLeft(
  anchorX: number,
  padLeft: number,
  plotW: number,
  width: number,
  tipW: number
) {
  const raw = anchorX < padLeft + plotW * 0.62 ? anchorX + 12 : anchorX - tipW - 12;
  return Math.max(8, Math.min(Math.max(8, width - tipW - 8), raw));
}

function formatDefaultYTick(tick: number, span: number, asciiMinus = false): string {
  if (Math.abs(tick) < 1e-9) return "0";
  if (Math.abs(tick) >= 1_000) {
    return formatToneNumber(tick, { locale: "en", compact: true, asciiMinus });
  }
  const d = span < 0.05 ? 3 : span < 2 ? 2 : span < 5 ? 1 : 0;
  const val = d === 0 ? Math.round(tick) : Number(tick.toFixed(d));
  return val === 0 ? "0" : formatToneNumber(val, { locale: "en", asciiMinus });
}

interface Point2D {
  x: number;
  y: number;
}

function buildSmoothPath(pts: ReadonlyArray<Point2D>, smooth: boolean): string {
  const n = pts.length;
  if (n === 0) return "";
  if (n === 1) return `M ${pts[0].x} ${pts[0].y}`;
  if (!smooth || n === 2) {
    return pts
      .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
      .join(" ");
  }
  const dx = Array.from({ length: n - 1 }, (_, i) => pts[i + 1].x - pts[i].x);
  const m = dx.map((d, i) => (d !== 0 ? (pts[i + 1].y - pts[i].y) / d : 0));
  const t = new Array<number>(n).fill(0);
  t[0] = m[0];
  t[n - 1] = m[n - 2];
  for (let i = 1; i < n - 1; i++) t[i] = m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2;
  let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
  for (let i = 0; i < n - 1; i++) {
    const s = dx[i] / 3;
    d += ` C ${(pts[i].x + s).toFixed(2)} ${(pts[i].y + t[i] * s).toFixed(2)}, ${(pts[i + 1].x - s).toFixed(2)} ${(pts[i + 1].y - t[i + 1] * s).toFixed(2)}, ${pts[i + 1].x.toFixed(2)} ${pts[i + 1].y.toFixed(2)}`;
  }
  return d;
}

/* --- 3.1 ToneLineAreaChart --- */

export interface ToneChartSeries {
  id: string;
  label: string;
  data: ReadonlyArray<number>;
  colorVar?: string;
  area?: boolean;
  dashed?: boolean;
}

export interface ToneLineAreaChartProps {
  labels: ReadonlyArray<string>;
  series: ReadonlyArray<ToneChartSeries>;
  height?: number;
  valueFormatter?: (value: number) => string;
  yTickFormatter?: (value: number) => string;
  ariaLabel?: string;
  showGrid?: boolean;
  showLegend?: boolean;
  smooth?: boolean;
  className?: string;
}

export function ToneLineAreaChart({
  labels,
  series,
  height = 224,
  valueFormatter = defaultChartValueFormatter,
  yTickFormatter,
  ariaLabel = "Line and area chart",
  showGrid = true,
  showLegend = true,
  smooth = true,
  className = "",
}: ToneLineAreaChartProps) {
  const uid = React.useId().replace(/:/g, "");
  const reduced = useReducedMotion();
  const chart = useToneChart(series, labels, height);
  const {
    width,
    hoverIdx,
    setHoverIdx,
    colored,
    visible,
    padTop,
    padLeft,
    plotW,
    plotH,
    valPos: getY,
  } = chart;
  const xCount = Math.max(1, labels.length);
  const getX = (i: number) =>
    xCount <= 1 ? padLeft + plotW / 2 : padLeft + (i / (xCount - 1)) * plotW;
  const labelStep = Math.max(1, Math.ceil(labels.length / Math.max(3, Math.floor(plotW / 72))));
  const hoverX = hoverIdx !== null ? getX(hoverIdx) : null;

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) * (rect.width > 0 ? width / rect.width : 1) - padLeft;
    if (relX < -12 || relX > plotW + 12 || !labels.length) return setHoverIdx(null);
    setHoverIdx(
      labels.length === 1
        ? 0
        : Math.max(
            0,
            Math.min(
              labels.length - 1,
              Math.round((Math.max(0, Math.min(plotW, relX)) / plotW) * (labels.length - 1))
            )
          )
    );
  };

  return (
    <ChartFrame
      chart={chart}
      className={className}
      showLegend={showLegend}
      showGrid={showGrid}
      ariaLabel={ariaLabel}
      onPointerMove={onPointerMove}
      tipLeft={hoverX !== null ? clampTipLeft(hoverX, padLeft, plotW, width, 156) : 8}
      valueFormatter={valueFormatter}
      tickFormatter={yTickFormatter}
    >
      <defs>
        {colored.map((s, idx) => (
          <linearGradient key={s.id} id={`tone-area-${uid}-${idx}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={s.color} stopOpacity={0.14} />
            <stop offset="100%" stopColor={s.color} stopOpacity={0} />
          </linearGradient>
        ))}
      </defs>
      {labels.map((lbl, idx) =>
        idx % labelStep !== 0 && idx !== labels.length - 1 ? null : (
          <text
            key={`${lbl}-${idx}`}
            x={getX(idx)}
            y={height - 6}
            textAnchor={idx === 0 ? "start" : idx === labels.length - 1 ? "end" : "middle"}
            fill="var(--tone-ink-faint)"
            fontSize="11"
            className="tone-tabular"
          >
            {lbl}
          </text>
        )
      )}
      {visible.map((s, idx) => {
        if (!s.data.length) return null;
        const rawIdx = colored.indexOf(s);
        const pts = s.data.map((v, i) => ({ x: getX(i), y: getY(v) }));
        const linePath = buildSmoothPath(pts, smooth);
        const baseY = padTop + plotH;
        const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(2)} ${baseY} L ${pts[0].x.toFixed(2)} ${baseY} Z`;
        return (
          <g key={s.id}>
            {s.area && (
              <motion.path
                d={areaPath}
                fill={`url(#tone-area-${uid}-${rawIdx})`}
                initial={reduced ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, ease: TONE_EASE_OUT }}
              />
            )}
            <motion.path
              d={linePath}
              fill="none"
              stroke={s.color}
              strokeWidth={rawIdx === 0 ? 2 : 1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={s.dashed ? "4 4" : undefined}
              initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.65, ease: TONE_EASE_OUT, delay: idx * 0.06 }}
            />
          </g>
        );
      })}
      {hoverIdx !== null && hoverX !== null && (
        <g>
          <line
            x1={hoverX}
            y1={padTop}
            x2={hoverX}
            y2={padTop + plotH}
            stroke="var(--tone-border-strong)"
            strokeWidth={1}
            strokeDasharray="3 3"
          />
          {visible.map((s) =>
            s.data[hoverIdx] === undefined ? null : (
              <circle
                key={s.id}
                cx={hoverX}
                cy={getY(s.data[hoverIdx])}
                r={4}
                fill="var(--tone-bg-surface)"
                stroke={s.color}
                strokeWidth={2}
              />
            )
          )}
        </g>
      )}
    </ChartFrame>
  );
}

/* --- 3.2 ToneSparkline --- */

export interface ToneSparklineProps {
  data: ReadonlyArray<number>;
  width?: number;
  height?: number;
  colorVar?: string;
  variant?: "line" | "area" | "bars";
  showEndDot?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function ToneSparkline({
  data,
  width = 84,
  height = 28,
  colorVar = "var(--tone-chart-1)",
  variant = "area",
  showEndDot = true,
  ariaLabel = "Trend sparkline",
  className = "",
}: ToneSparklineProps) {
  const uid = React.useId().replace(/:/g, "");
  const reduced = useReducedMotion();

  if (data.length === 0) return null;

  const minVal = Math.min(...data);
  const maxVal = Math.max(...data);
  const isFlat = maxVal === minVal;
  const span = maxVal - minVal || 1;
  const pad = 4;
  const innerW = Math.max(8, width - pad * 2);
  const innerH = Math.max(8, height - pad * 2);

  let content: React.ReactNode;
  if (variant === "bars") {
    const gap = 2;
    const barW = Math.max(2, (innerW - gap * (data.length - 1)) / data.length);
    content = data.map((v, i) => {
      const h = Math.max(3, (isFlat ? 0.5 : (v - minVal) / span) * innerH);
      return (
        <motion.rect
          key={i}
          x={pad + i * (barW + gap)}
          y={height - pad - h}
          width={barW}
          height={h}
          rx={1.25}
          fill={i === data.length - 1 ? colorVar : "var(--tone-chart-3)"}
          initial={reduced ? undefined : { scaleY: 0 }}
          animate={{ scaleY: 1 }}
          style={{ transformOrigin: "bottom" }}
          transition={{ duration: 0.35, delay: i * 0.025, ease: TONE_EASE_OUT }}
        />
      );
    });
  } else {
    const pts = data.map((v, i) => ({
      x: pad + (data.length <= 1 ? innerW / 2 : (i / (data.length - 1)) * innerW),
      y: isFlat ? pad + innerH / 2 : pad + innerH - ((v - minVal) / span) * innerH,
    }));
    const linePath = buildSmoothPath(pts, true);
    const lastPt = pts[pts.length - 1];
    const areaPath = `${linePath} L ${lastPt.x.toFixed(2)} ${height - pad} L ${pts[0].x.toFixed(2)} ${height - pad} Z`;
    content = (
      <>
        {variant === "area" && (
          <>
            <defs>
              <linearGradient id={`tone-spark-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={colorVar} stopOpacity={0.18} />
                <stop offset="100%" stopColor={colorVar} stopOpacity={0} />
              </linearGradient>
            </defs>
            <path d={areaPath} fill={`url(#tone-spark-${uid})`} />
          </>
        )}
        <motion.path
          d={linePath}
          fill="none"
          stroke={colorVar}
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, ease: TONE_EASE_OUT }}
        />
        {showEndDot && (
          <g>
            {!reduced && (
              <motion.circle
                cx={lastPt.x}
                cy={lastPt.y}
                r={4.5}
                fill={colorVar}
                initial={{ opacity: 0.35, scale: 0.7 }}
                animate={{ opacity: [0.35, 0, 0.35], scale: [0.7, 1.55, 0.7] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: `${lastPt.x}px ${lastPt.y}px` }}
              />
            )}
            <circle
              cx={lastPt.x}
              cy={lastPt.y}
              r={2.4}
              fill={colorVar}
              stroke="var(--tone-bg-surface)"
              strokeWidth={1.2}
            />
          </g>
        )}
      </>
    );
  }

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={`shrink-0 overflow-visible ${className}`}
      role="img"
      aria-label={ariaLabel}
    >
      {content}
    </svg>
  );
}

/* --- 3.3 ToneDonutChart --- */

export interface ToneDonutSegment {
  id: string;
  label: string;
  value: number;
  colorVar?: string;
}

export interface ToneDonutChartProps {
  segments: ReadonlyArray<ToneDonutSegment>;
  size?: number;
  thickness?: number;
  centerLabel?: string;
  centerValue?: string;
  valueFormatter?: (value: number) => string;
  showLegend?: boolean;
  className?: string;
}

export function ToneDonutChart({
  segments,
  size = 164,
  thickness = 18,
  centerLabel,
  centerValue,
  valueFormatter = defaultChartValueFormatter,
  showLegend = true,
  className = "",
}: ToneDonutChartProps) {
  const reduced = useReducedMotion();
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const total = segments.reduce((acc, s) => acc + Math.max(0, s.value), 0);
  const r = (size - thickness - 6) / 2;
  const circ = 2 * Math.PI * r;
  const c = size / 2;
  const gap = segments.length > 1 ? 3 : 0;
  let cum = 0;
  const arcs = segments.map((seg, idx) => {
    const share = total > 0 ? Math.max(0, seg.value) / total : 0;
    const raw = share * circ;
    const offset = -cum;
    cum += raw;
    return {
      ...seg,
      share,
      drawLen: Math.max(0, raw - gap),
      offset,
      color: getChartColorVar(idx, seg.colorVar),
    };
  });
  const active = arcs.find((a) => a.id === hoveredId) ?? null;

  return (
    <div className={`flex flex-col items-center gap-5 sm:flex-row ${className}`}>
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90 overflow-visible"
          role="img"
          aria-label="Donut breakdown chart"
        >
          <circle
            cx={c}
            cy={c}
            r={r}
            fill="none"
            stroke="var(--tone-bg-muted)"
            strokeWidth={thickness}
          />
          {arcs.map((a) => {
            const on = hoveredId === a.id;
            return (
              <motion.circle
                key={a.id}
                cx={c}
                cy={c}
                r={r}
                fill="none"
                stroke={a.color}
                strokeWidth={on ? thickness + 2.5 : thickness}
                strokeDasharray={`${a.drawLen} ${circ}`}
                initial={
                  reduced
                    ? { strokeDashoffset: a.offset, opacity: 1 }
                    : { strokeDashoffset: circ, opacity: 0.2 }
                }
                animate={{ strokeDashoffset: a.offset, opacity: hoveredId && !on ? 0.35 : 1 }}
                transition={TONE_SPRING_GENTLE}
                onMouseEnter={() => setHoveredId(a.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="cursor-pointer"
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-3 text-center">
          <span className="tone-tabular text-[length:var(--tone-text-xl)] font-semibold tracking-[-0.02em] text-[var(--tone-ink)]">
            {active ? valueFormatter(active.value) : (centerValue ?? valueFormatter(total))}
          </span>
          <span className="mt-0.5 max-w-full truncate text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)]">
            {active ? `${active.label} · ${Math.round(active.share * 100)}%` : (centerLabel ?? "")}
          </span>
        </div>
      </div>
      {showLegend && (
        <div className="w-full min-w-0 flex-1 space-y-1.5">
          {arcs.map((a) => (
            <button
              key={a.id}
              type="button"
              onMouseEnter={() => setHoveredId(a.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(a.id)}
              onBlur={() => setHoveredId(null)}
              style={{
                backgroundColor: hoveredId === a.id ? "var(--tone-bg-hover)" : "transparent",
              }}
              className="tone-focus flex w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-left text-[length:var(--tone-text-sm)] transition-colors"
            >
              <span className="inline-flex min-w-0 items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: a.color }}
                />
                <span className="truncate font-medium text-[var(--tone-ink)]">{a.label}</span>
              </span>
              <span className="tone-tabular inline-flex shrink-0 items-center gap-2 text-[var(--tone-ink-secondary)]">
                <span className="font-semibold text-[var(--tone-ink)]">
                  {valueFormatter(a.value)}
                </span>
                <span className="w-9 text-right text-[length:var(--tone-text-xs)] text-[var(--tone-ink-faint)]">
                  {Math.round(a.share * 100)}%
                </span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* --- 3.4 ToneHeatmapGrid --- */

export interface ToneHeatmapCell {
  date: string; // YYYY-MM-DD
  count: number;
  label?: string;
}

export interface ToneHeatmapGridProps {
  data: ReadonlyArray<ToneHeatmapCell>;
  unitLabel?: string;
  locale?: "zh" | "en";
  className?: string;
}

const HEATMAP_OPACITIES = [0, 0.16, 0.36, 0.64, 0.94] as const;

export function ToneHeatmapGrid({
  data,
  unitLabel,
  locale: localeProp,
  className = "",
}: ToneHeatmapGridProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const [hovered, setHovered] = React.useState<{ cell: ToneHeatmapCell; idx: number } | null>(null);
  const maxCount = Math.max(1, ...data.map((d) => d.count));
  const cols: ToneHeatmapCell[][] = [];
  for (let i = 0; i < data.length; i += 7) cols.push(data.slice(i, i + 7));
  const totalCount = data.reduce((sum, d) => sum + d.count, 0);
  const unit = unitLabel ?? (isZh ? "次活动" : "events");

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="tone-tabular text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)]">
          {hovered ? (
            <span>
              <strong className="font-semibold text-[var(--tone-ink)]">
                {hovered.cell.count} {unit}
              </strong>{" "}
              <span className="text-[var(--tone-ink-faint)]">·</span>{" "}
              <span
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="text-[length:var(--tone-text-xs)]"
              >
                {hovered.cell.date}
              </span>
              {hovered.cell.label ? ` · ${hovered.cell.label}` : ""}
            </span>
          ) : (
            <span>
              <strong className="font-semibold text-[var(--tone-ink)]">
                {formatToneNumber(totalCount)}
              </strong>{" "}
              {unit}
            </span>
          )}
        </div>
        <div className="inline-flex items-center gap-1 text-[length:var(--tone-text-2xs)] text-[var(--tone-ink-faint)]">
          <span>{isZh ? "少" : "Less"}</span>
          {HEATMAP_OPACITIES.map((op, lvl) => (
            <span
              key={lvl}
              className="relative h-2.5 w-2.5 overflow-hidden rounded-[2px] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-muted)]"
            >
              {op > 0 && (
                <span
                  className="absolute inset-0"
                  style={{ backgroundColor: "var(--tone-chart-1)", opacity: op }}
                />
              )}
            </span>
          ))}
          <span>{isZh ? "多" : "More"}</span>
        </div>
      </div>
      <div className="tone-no-scrollbar overflow-x-auto pb-1">
        <div className="inline-flex gap-1" role="grid" aria-label="Activity heatmap">
          {cols.map((week, wIdx) => (
            <div key={wIdx} className="flex flex-col gap-1" role="row">
              {week.map((cell, dIdx) => {
                const r = cell.count / maxCount;
                const lvl = cell.count <= 0 ? 0 : r <= 0.25 ? 1 : r <= 0.5 ? 2 : r <= 0.78 ? 3 : 4;
                const cellIdx = wIdx * 7 + dIdx;
                const active = hovered?.idx === cellIdx;
                return (
                  <button
                    key={cell.date}
                    type="button"
                    role="gridcell"
                    aria-label={`${cell.date}: ${cell.count} ${unit}`}
                    onMouseEnter={() => setHovered({ cell, idx: cellIdx })}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered({ cell, idx: cellIdx })}
                    onBlur={() => setHovered(null)}
                    className="tone-focus relative h-3 w-3 cursor-pointer overflow-hidden rounded-[3px] border bg-[var(--tone-bg-muted)] transition-transform"
                    style={{
                      borderColor: active ? "var(--tone-ink)" : "var(--tone-border-subtle)",
                      transform: active ? "scale(1.18)" : "scale(1)",
                    }}
                  >
                    {lvl > 0 && (
                      <span
                        className="absolute inset-0"
                        style={{
                          backgroundColor: "var(--tone-chart-1)",
                          opacity: HEATMAP_OPACITIES[lvl],
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* --- 3.5 ToneBarChart --- */

export interface ToneBarSeries {
  id: string;
  label: string;
  data: ReadonlyArray<number>;
  colorVar?: string;
}

export interface ToneBarChartProps {
  labels: ReadonlyArray<string>;
  series: ReadonlyArray<ToneBarSeries>;
  height?: number;
  orientation?: "vertical" | "horizontal";
  valueFormatter?: (value: number) => string;
  tickFormatter?: (value: number) => string;
  ariaLabel?: string;
  showGrid?: boolean;
  showLegend?: boolean;
  barRadius?: number;
  emptyLabel?: string;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneBarChart({
  labels,
  series,
  height: heightProp,
  orientation = "vertical",
  valueFormatter = defaultChartValueFormatter,
  tickFormatter,
  ariaLabel = "Bar chart",
  showGrid = true,
  showLegend = true,
  barRadius = 4,
  emptyLabel,
  locale: localeProp,
  className = "",
}: ToneBarChartProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const reduced = useReducedMotion();
  const isHoriz = orientation === "horizontal";
  const chartHeight = heightProp ?? (isHoriz ? Math.max(180, labels.length * 40 + 40) : 224);
  const chart = useToneChart(series, labels, chartHeight, { bar: true, horiz: isHoriz });
  const { width, hoverIdx, setHoverIdx, visible, padTop, padLeft, plotW, plotH, valPos } = chart;

  if (!labels.length || !series.some((s) => s.data.length > 0)) {
    return (
      <div
        role="img"
        aria-label={ariaLabel}
        style={{ height: chartHeight }}
        className={`flex w-full items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)] ${className}`}
      >
        {emptyLabel ?? (isZh ? "暂无数据" : "No data")}
      </div>
    );
  }

  const zeroPos = valPos(0);
  const slotSize = (isHoriz ? plotH : plotW) / labels.length;
  const sCount = Math.max(1, visible.length);
  const barGap = sCount > 1 ? 3 : 0;
  const barSize = Math.max(
    4,
    Math.min(34, (slotSize - Math.min(12, slotSize * 0.18) * 2 - barGap * (sCount - 1)) / sCount)
  );
  const groupSpan = barSize * sCount + barGap * (sCount - 1);
  const labelStep = isHoriz
    ? 1
    : Math.max(1, Math.ceil(labels.length / Math.max(3, Math.floor(plotW / 64))));
  const anchorX =
    hoverIdx !== null
      ? isHoriz
        ? padLeft + plotW * 0.55
        : padLeft + (hoverIdx + 0.5) * slotSize
      : 0;
  const tipTop =
    hoverIdx !== null && isHoriz
      ? Math.max(8, Math.min(chartHeight - 88, padTop + hoverIdx * slotSize))
      : 10;

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = isHoriz
      ? (e.clientY - rect.top) * (rect.height > 0 ? chartHeight / rect.height : 1) - padTop
      : (e.clientX - rect.left) * (rect.width > 0 ? width / rect.width : 1) - padLeft;
    const limit = isHoriz ? plotH : plotW;
    setHoverIdx(
      pos < 0 || pos > limit
        ? null
        : Math.max(0, Math.min(labels.length - 1, Math.floor(pos / slotSize)))
    );
  };

  return (
    <ChartFrame
      chart={chart}
      className={className}
      showLegend={showLegend}
      showGrid={showGrid}
      ariaLabel={ariaLabel}
      onPointerMove={onPointerMove}
      tipLeft={clampTipLeft(anchorX, padLeft, plotW, width, 160)}
      tipTop={tipTop}
      tipWidth={160}
      valueFormatter={valueFormatter}
      tickFormatter={tickFormatter}
    >
      {hoverIdx !== null && (
        <rect
          x={isHoriz ? padLeft : padLeft + hoverIdx * slotSize + 2}
          y={isHoriz ? padTop + hoverIdx * slotSize + 2 : padTop}
          width={isHoriz ? plotW : Math.max(0, slotSize - 4)}
          height={isHoriz ? Math.max(0, slotSize - 4) : plotH}
          rx={6}
          fill="var(--tone-bg-hover)"
        />
      )}
      {labels.map((lbl, cIdx) => {
        const slotStart = (isHoriz ? padTop : padLeft) + cIdx * slotSize;
        const groupStart = slotStart + (slotSize - groupSpan) / 2;
        const dimmed = hoverIdx !== null && hoverIdx !== cIdx;
        return (
          <g key={`${lbl}-${cIdx}`}>
            {(isHoriz || cIdx % labelStep === 0 || cIdx === labels.length - 1) && (
              <text
                x={isHoriz ? padLeft - 8 : slotStart + slotSize / 2}
                y={isHoriz ? slotStart + slotSize / 2 + 3.5 : chartHeight - 6}
                textAnchor={isHoriz ? "end" : "middle"}
                fill={hoverIdx === cIdx ? "var(--tone-ink)" : "var(--tone-ink-faint)"}
                fontSize="11"
                className="tone-tabular"
              >
                {isHoriz && lbl.length > 10 ? `${lbl.slice(0, 9)}…` : lbl}
              </text>
            )}
            {visible.map((s, vIdx) => {
              const val = s.data[cIdx];
              if (val === undefined) return null;
              const offset = groupStart + vIdx * (barSize + barGap);
              const endPos = valPos(val);
              const len = Math.max(2, Math.abs(endPos - zeroPos));
              const start = Math.min(zeroPos, endPos);
              return (
                <motion.rect
                  key={s.id}
                  x={isHoriz ? start : offset}
                  y={isHoriz ? offset : start}
                  width={isHoriz ? len : barSize}
                  height={isHoriz ? barSize : len}
                  rx={Math.min(barRadius, barSize / 2)}
                  fill={s.color}
                  initial={reduced ? undefined : isHoriz ? { scaleX: 0 } : { scaleY: 0 }}
                  animate={{ scaleX: 1, scaleY: 1, opacity: dimmed ? 0.42 : 1 }}
                  style={{
                    transformOrigin: isHoriz
                      ? `${zeroPos}px ${offset + barSize / 2}px`
                      : `${offset + barSize / 2}px ${zeroPos}px`,
                  }}
                  transition={{
                    duration: 0.34,
                    delay: Math.min(0.22, cIdx * 0.025),
                    ease: TONE_EASE_OUT,
                  }}
                />
              );
            })}
          </g>
        );
      })}
    </ChartFrame>
  );
}

/* --- 3.6 ToneBreakdownBar --- */

export interface ToneBreakdownSegment {
  id: string;
  label: string;
  value: number;
  colorVar?: string;
  /** Optional concise secondary annotation shown in the legend */
  detail?: string;
}

export interface ToneBreakdownBarProps {
  segments: ReadonlyArray<ToneBreakdownSegment>;
  /** Optional target total for milestone progress (defaults to sum of positive segment values) */
  total?: number;
  /** Optional header title rendered above the segmented track */
  title?: React.ReactNode;
  /** Display formatted total (or `sum / total` in milestone mode) at top-right (default `true`) */
  showTotal?: boolean;
  /** Bar track height in px (default `10`) */
  height?: number;
  /** Display compact interactive dot-legend below the bar (default `true`) */
  showLegend?: boolean;
  /** Display percentage share beside each legend item (default `true`) */
  showPercent?: boolean;
  valueFormatter?: (value: number) => string;
  /** Controlled active/selected segment id */
  activeId?: string | null;
  onActiveChange?: (id: string | null) => void;
  onSelect?: (segment: ToneBreakdownSegment) => void;
  ariaLabel?: string;
  emptyLabel?: string;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneBreakdownBar({
  segments,
  total,
  title,
  showTotal = true,
  height = 10,
  showLegend = true,
  showPercent = true,
  valueFormatter,
  activeId: controlledActiveId,
  onActiveChange,
  onSelect,
  ariaLabel,
  emptyLabel,
  locale: localeProp,
  className = "",
}: ToneBreakdownBarProps) {
  const activeLocale = useToneLocale(localeProp);
  const isZh = activeLocale === "zh";
  const reduced = useReducedMotion();

  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const [uncontrolledActiveId, setUncontrolledActiveId] = React.useState<string | null>(null);
  const segmentRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const selectedId =
    controlledActiveId !== undefined ? controlledActiveId : uncontrolledActiveId;
  const highlightedId = hoveredId ?? selectedId;

  const fmt = React.useCallback(
    (v: number) =>
      valueFormatter ? valueFormatter(v) : formatToneNumber(v, { locale: activeLocale }),
    [valueFormatter, activeLocale]
  );

  const normalized = React.useMemo(
    () =>
      segments.map((seg, idx) => ({
        ...seg,
        safeValue: Number.isFinite(seg.value) ? Math.max(0, seg.value) : 0,
        color: getChartColorVar(idx, seg.colorVar),
      })),
    [segments]
  );

  const sum = normalized.reduce((acc, s) => acc + s.safeValue, 0);
  const hasMilestoneTarget = total !== undefined && Number.isFinite(total) && total > sum;
  const denominator = hasMilestoneTarget ? total : sum;

  if (!normalized.length || denominator <= 0) {
    return (
      <div
        role="img"
        aria-label={ariaLabel ?? (isZh ? "占比条形图" : "Breakdown bar")}
        className={`flex min-h-[68px] w-full items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 py-3 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)] ${className}`}
      >
        {emptyLabel ?? (isZh ? "暂无数据" : "No data")}
      </div>
    );
  }

  const interactiveSegments = normalized.filter((s) => s.safeValue > 0);
  const activeSegment =
    highlightedId !== null ? (normalized.find((s) => s.id === highlightedId) ?? null) : null;

  const setActive = (nextId: string | null) => {
    if (controlledActiveId === undefined) {
      setUncontrolledActiveId(nextId);
    }
    onActiveChange?.(nextId);
  };

  const handleSegmentClick = (seg: (typeof normalized)[number]) => {
    const next = selectedId === seg.id ? null : seg.id;
    setActive(next);
    onSelect?.(seg);
  };

  const handleSegmentKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const n = interactiveSegments.length;
    if (!n) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = (idx + 1) % n;
      setActive(interactiveSegments[next]?.id ?? null);
      segmentRefs.current[next]?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (idx - 1 + n) % n;
      setActive(interactiveSegments[prev]?.id ?? null);
      segmentRefs.current[prev]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(interactiveSegments[0]?.id ?? null);
      segmentRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(interactiveSegments[n - 1]?.id ?? null);
      segmentRefs.current[n - 1]?.focus();
    } else if (e.key === "Escape") {
      e.preventDefault();
      setHoveredId(null);
      setActive(null);
    }
  };

  const formatShare = (v: number) => {
    const ratio = denominator > 0 ? v / denominator : 0;
    return formatToneNumber(ratio, {
      locale: activeLocale,
      percent: true,
      decimals: ratio > 0 && ratio < 0.1 ? 1 : 0,
    });
  };

  const showHeader = Boolean(title || showTotal || activeSegment);

  return (
    <div
      className={`w-full space-y-3 ${className}`}
      onMouseLeave={() => setHoveredId(null)}
    >
      {showHeader && (
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div
            style={{ fontSize: "var(--tone-text-caption)" }}
            className="min-w-0 font-medium text-[var(--tone-ink)]"
          >
            {title}
          </div>

          <div
            aria-live="polite"
            style={{ fontSize: "var(--tone-text-xs)", fontFamily: "var(--tone-font-sans)" }}
            className="tone-tabular flex items-center gap-2 text-[var(--tone-ink-muted)]"
          >
            {activeSegment ? (
              <>
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: activeSegment.color }}
                  className="inline-block h-2 w-2 shrink-0 rounded-full"
                />
                <span className="font-medium text-[var(--tone-ink)]">{activeSegment.label}</span>
                <span>{fmt(activeSegment.safeValue)}</span>
                <span className="text-[var(--tone-ink-faint)]">
                  {formatShare(activeSegment.safeValue)}
                </span>
              </>
            ) : (
              showTotal && (
                <span className="font-medium text-[var(--tone-ink-secondary)]">
                  {hasMilestoneTarget
                    ? `${fmt(sum)} / ${fmt(denominator)} (${formatShare(sum)})`
                    : fmt(sum)}
                </span>
              )
            )}
          </div>
        </div>
      )}

      {/* Segmented Horizontal Proportion Track */}
      <div
        role="group"
        aria-label={ariaLabel ?? (isZh ? "分段占比条" : "Segmented breakdown bar")}
        style={{ height }}
        className="flex w-full items-stretch gap-[2px] overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-muted)]"
      >
        {interactiveSegments.map((seg, idx) => {
          const widthPct = (seg.safeValue / denominator) * 100;
          const isSelected = selectedId === seg.id;
          const isDimmed = highlightedId !== null && highlightedId !== seg.id;
          const shareText = formatShare(seg.safeValue);
          return (
            <motion.button
              key={seg.id}
              ref={(el) => {
                segmentRefs.current[idx] = el;
              }}
              type="button"
              aria-pressed={isSelected}
              aria-label={`${seg.label}: ${fmt(seg.safeValue)} (${shareText})`}
              onMouseEnter={() => setHoveredId(seg.id)}
              onFocus={() => setHoveredId(seg.id)}
              onBlur={() => setHoveredId((cur) => (cur === seg.id ? null : cur))}
              onClick={() => handleSegmentClick(seg)}
              onKeyDown={(e) => handleSegmentKeyDown(e, idx)}
              initial={reduced ? undefined : { scaleX: 0 }}
              animate={{ scaleX: 1, opacity: isDimmed ? 0.32 : 1 }}
              transition={{
                duration: reduced ? 0.08 : 0.34,
                delay: reduced ? 0 : Math.min(0.18, idx * 0.03),
                ease: TONE_EASE_OUT,
              }}
              style={{
                width: `${widthPct}%`,
                backgroundColor: seg.color,
                transformOrigin: "left center",
              }}
              className="tone-focus h-full min-w-[4px] shrink-0 cursor-pointer border-0 p-0 first:rounded-l-[var(--tone-radius-pill)] last:rounded-r-[var(--tone-radius-pill)]"
            />
          );
        })}
      </div>

      {/* Compact Dot Legend */}
      {showLegend && (
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5">
          {normalized.map((seg) => {
            const isSelected = selectedId === seg.id;
            const isHighlighted = highlightedId === seg.id;
            const isDimmed = highlightedId !== null && !isHighlighted;
            return (
              <button
                key={seg.id}
                type="button"
                aria-pressed={isSelected}
                onMouseEnter={() => setHoveredId(seg.id)}
                onMouseLeave={() => setHoveredId((cur) => (cur === seg.id ? null : cur))}
                onFocus={() => setHoveredId(seg.id)}
                onBlur={() => setHoveredId((cur) => (cur === seg.id ? null : cur))}
                onClick={() => handleSegmentClick(seg)}
                style={{ fontSize: "var(--tone-text-xs)", fontFamily: "var(--tone-font-sans)" }}
                className={`tone-focus tone-tap-highlight-none inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-2 py-1 transition-colors ${
                  isSelected
                    ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                    : "hover:bg-[var(--tone-bg-hover)] text-[var(--tone-ink-secondary)]"
                } ${isDimmed ? "opacity-55" : "opacity-100"}`}
              >
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: seg.color }}
                  className="inline-block h-2 w-2 shrink-0 rounded-full"
                />
                <span className="font-medium text-[var(--tone-ink)]">{seg.label}</span>
                <span className="tone-tabular text-[var(--tone-ink-muted)]">
                  {fmt(seg.safeValue)}
                </span>
                {showPercent && (
                  <span className="tone-tabular text-[var(--tone-ink-faint)]">
                    {seg.detail ?? formatShare(seg.safeValue)}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
 * 4. AI-Native / Agent Production 6-Piece Suite
 *    ToneReasoningPanel, ToneCitationChip + ToneSourcesBar, ToneDiffViewer,
 *    ToneAgentTree, ToneTokenMeter, ToneAgentPlanCard
 * ========================================================================== */

/* --- 4.1 ToneReasoningPanel --- */

export interface ToneReasoningPanelProps {
  status: "thinking" | "done";
  title?: string;
  durationSec?: number;
  steps?: ReadonlyArray<string>;
  content?: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneReasoningPanel({
  status,
  title,
  durationSec = 0,
  steps,
  content,
  defaultOpen,
  open: controlledOpen,
  onOpenChange,
  locale: localeProp,
  className = "",
}: ToneReasoningPanelProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const [internalOpen, setInternalOpen] = React.useState<boolean>(
    defaultOpen ?? status === "thinking"
  );
  const [elapsed, setElapsed] = React.useState<number>(durationSec);
  const prevStatusRef = React.useRef(status);

  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = (next: boolean) => {
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

  React.useEffect(() => {
    setElapsed(durationSec);
  }, [durationSec, status]);

  React.useEffect(() => {
    if (status !== "thinking") return;
    const start = Date.now() - durationSec * 1000;
    const timer = window.setInterval(() => {
      setElapsed(Math.max(0.1, (Date.now() - start) / 1000));
    }, 100);
    return () => window.clearInterval(timer);
  }, [status, durationSec]);

  React.useEffect(() => {
    const prev = prevStatusRef.current;
    prevStatusRef.current = status;
    if (controlledOpen !== undefined) return;
    if (status === "thinking" && prev !== "thinking") {
      setInternalOpen(true);
    } else if (status === "done" && prev === "thinking") {
      const t = window.setTimeout(() => setInternalOpen(false), 240);
      return () => window.clearTimeout(t);
    }
  }, [status, controlledOpen]);

  const headerLabel =
    title ??
    (status === "thinking"
      ? isZh
        ? `深度推理中 · ${elapsed.toFixed(1)}s`
        : `Reasoning · ${elapsed.toFixed(1)}s`
      : isZh
        ? `已思考 ${elapsed.toFixed(1)} 秒`
        : `Thought for ${elapsed.toFixed(1)}s`);

  return (
    <div
      className={`rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] ${className}`}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setOpen(!isOpen)}
        className="tone-focus flex w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-2.5 text-left"
      >
        <div className="flex min-w-0 items-center gap-2">
          {status === "thinking" ? (
            <Sparkles
              size={14}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="shrink-0 text-[var(--tone-ink)]"
            />
          ) : (
            <Check
              size={14}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="shrink-0 text-[var(--tone-ink-muted)]"
            />
          )}
          <span
            style={{ fontSize: "var(--tone-text-sm)" }}
            className={`tone-tabular truncate font-medium ${
              status === "thinking" ? "tone-shimmer-text" : "text-[var(--tone-ink-secondary)]"
            }`}
          >
            {headerLabel}
          </span>
        </div>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={TONE_SPRING_SNAPPY}
          className="shrink-0 text-[var(--tone-ink-faint)]"
        >
          <ChevronDown size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="reasoning-body"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: TONE_EASE_OUT }}
            className="overflow-hidden border-t border-[var(--tone-border-subtle)]"
          >
            <div className="tone-scrollbar max-h-[360px] overflow-y-auto px-4 py-3">
              <div className="space-y-2 border-l-2 border-[var(--tone-border)] pl-3.5">
                {steps && steps.length > 0 && (
                  <ol className="space-y-1.5">
                    {steps.map((step, idx) => (
                      <li
                        key={idx}
                        style={{ fontSize: "var(--tone-text-xs)" }}
                        className="leading-relaxed text-[var(--tone-ink-muted)]"
                      >
                        <span className="tone-tabular mr-1.5 text-[var(--tone-ink-faint)]">
                          {String(idx + 1).padStart(2, "0")}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                )}
                {content && (
                  <div
                    style={{ fontSize: "var(--tone-text-xs)" }}
                    className="leading-relaxed text-[var(--tone-ink-muted)]"
                  >
                    {content}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* --- 4.2 ToneCitationChip + ToneSourcesBar --- */

export interface ToneCitationSource {
  id: string;
  index: number;
  title: string;
  domain: string;
  url?: string;
  excerpt: string;
  confidence?: number;
  publishedAt?: string;
}

export interface ToneCitationChipProps {
  source: ToneCitationSource;
  showDomain?: boolean;
  onSelect?: (source: ToneCitationSource) => void;
  className?: string;
}

export function ToneCitationChip({
  source,
  showDomain = false,
  onSelect,
  className = "",
}: ToneCitationChipProps) {
  return (
    <ToneHoverCard
      side="top"
      align="start"
      className="w-72"
      trigger={
        <button
          type="button"
          onClick={() => onSelect?.(source)}
          style={{ fontSize: "var(--tone-text-2xs)" }}
          className={`tone-focus tone-tabular mx-0.5 inline-flex h-[18px] cursor-pointer items-center gap-1 rounded-[var(--tone-radius-xs)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 align-baseline font-semibold text-[var(--tone-ink-secondary)] transition-colors hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)] ${className}`}
        >
          <span>[{source.index}]</span>
          {showDomain && <span className="max-w-[90px] truncate font-normal">{source.domain}</span>}
        </button>
      }
    >
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="line-clamp-2 font-semibold text-[var(--tone-ink)]"
            >
              {source.title}
            </div>
            <div
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
              className="mt-0.5 truncate text-[var(--tone-ink-faint)]"
            >
              {source.domain}
              {source.publishedAt ? ` · ${source.publishedAt}` : ""}
            </div>
          </div>
          {source.url && (
            <a
              href={source.url}
              target="_blank"
              rel="noreferrer"
              aria-label={source.title}
              className="tone-focus shrink-0 rounded-[var(--tone-radius-xs)] p-1 text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <ArrowUpRight size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </a>
          )}
        </div>
        <p
          style={{ fontSize: "var(--tone-text-xs)" }}
          className="line-clamp-3 border-l-2 border-[var(--tone-border)] pl-2.5 leading-relaxed text-[var(--tone-ink-secondary)]"
        >
          {source.excerpt}
        </p>
        {source.confidence !== undefined && (
          <div
            style={{ fontSize: "var(--tone-text-2xs)" }}
            className="tone-tabular flex items-center justify-between text-[var(--tone-ink-faint)]"
          >
            <span>Source #{source.index}</span>
            <span>Match {source.confidence}%</span>
          </div>
        )}
      </div>
    </ToneHoverCard>
  );
}

export interface ToneSourcesBarProps {
  sources: ReadonlyArray<ToneCitationSource>;
  defaultExpanded?: boolean;
  onSelectSource?: (source: ToneCitationSource) => void;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneSourcesBar({
  sources,
  defaultExpanded = false,
  onSelectSource,
  locale: localeProp,
  className = "",
}: ToneSourcesBarProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const [expanded, setExpanded] = React.useState(defaultExpanded);

  if (sources.length === 0) return null;

  return (
    <div
      className={`rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] ${className}`}
    >
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((v) => !v)}
        className="tone-focus flex w-full cursor-pointer items-center justify-between gap-3 px-3.5 py-2 text-left"
      >
        <div className="flex min-w-0 items-center gap-2">
          <BookOpen
            size={13}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className="shrink-0 text-[var(--tone-ink-muted)]"
          />
          <span
            style={{ fontSize: "var(--tone-text-xs)" }}
            className="tone-tabular font-semibold text-[var(--tone-ink)]"
          >
            {isZh ? `来源 (${sources.length})` : `Sources (${sources.length})`}
          </span>
          <div className="hidden min-w-0 items-center gap-1 overflow-hidden sm:flex">
            {sources.slice(0, 3).map((s) => (
              <span
                key={s.id}
                style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
                className="truncate rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[var(--tone-ink-muted)]"
              >
                {s.domain}
              </span>
            ))}
          </div>
        </div>
        <motion.span
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={TONE_SPRING_SNAPPY}
          className="shrink-0 text-[var(--tone-ink-faint)]"
        >
          <ChevronDown size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="sources-list"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: TONE_EASE_OUT }}
            className="overflow-hidden border-t border-[var(--tone-border-subtle)]"
          >
            <div className="grid grid-cols-1 gap-2 p-3 sm:grid-cols-2">
              {sources.map((src) => (
                <button
                  key={src.id}
                  type="button"
                  onClick={() => onSelectSource?.(src)}
                  className="tone-focus tone-hover-card flex cursor-pointer flex-col items-start gap-1 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-2.5 text-left"
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span
                      style={{ fontSize: "var(--tone-text-xs)" }}
                      className="tone-tabular truncate font-semibold text-[var(--tone-ink)]"
                    >
                      [{src.index}] {src.title}
                    </span>
                    <ArrowUpRight
                      size={12}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      className="shrink-0 text-[var(--tone-ink-faint)]"
                    />
                  </div>
                  <span
                    style={{
                      fontFamily: "var(--tone-font-mono)",
                      fontSize: "var(--tone-text-2xs)",
                    }}
                    className="text-[var(--tone-ink-faint)]"
                  >
                    {src.domain}
                  </span>
                  <p
                    style={{ fontSize: "var(--tone-text-xs)" }}
                    className="line-clamp-2 leading-relaxed text-[var(--tone-ink-muted)]"
                  >
                    {src.excerpt}
                  </p>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* --- 4.3 ToneDiffViewer --- */

export interface ToneDiffLine {
  kind: "context" | "add" | "del";
  oldLine?: number;
  newLine?: number;
  content: string;
}

export interface ToneDiffHunk {
  id: string;
  header: string;
  lines: ReadonlyArray<ToneDiffLine>;
  decision?: "pending" | "accepted" | "rejected";
}

export interface ToneDiffViewerProps {
  filename: string;
  language?: string;
  hunks: ReadonlyArray<ToneDiffHunk>;
  viewMode?: "unified" | "split";
  defaultViewMode?: "unified" | "split";
  onViewModeChange?: (mode: "unified" | "split") => void;
  onDecision?: (hunkId: string, decision: "accepted" | "rejected" | "pending") => void;
  onApplyAll?: () => void;
  locale?: "zh" | "en";
  className?: string;
}

function buildSplitRows(
  lines: ReadonlyArray<ToneDiffLine>
): Array<{ left: ToneDiffLine | null; right: ToneDiffLine | null }> {
  const rows: Array<{ left: ToneDiffLine | null; right: ToneDiffLine | null }> = [];
  let i = 0;
  while (i < lines.length) {
    const cur = lines[i];
    if (cur.kind === "context") {
      rows.push({ left: cur, right: cur });
      i += 1;
      continue;
    }
    const dels: ToneDiffLine[] = [];
    const adds: ToneDiffLine[] = [];
    while (i < lines.length && lines[i].kind !== "context") {
      if (lines[i].kind === "del") dels.push(lines[i]);
      else adds.push(lines[i]);
      i += 1;
    }
    const count = Math.max(dels.length, adds.length);
    for (let j = 0; j < count; j++) {
      rows.push({ left: dels[j] ?? null, right: adds[j] ?? null });
    }
  }
  return rows;
}

export function ToneDiffViewer({
  filename,
  language,
  hunks,
  viewMode: controlledMode,
  defaultViewMode = "unified",
  onViewModeChange,
  onDecision,
  onApplyAll,
  locale: localeProp,
  className = "",
}: ToneDiffViewerProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const [internalMode, setInternalMode] = React.useState<"unified" | "split">(defaultViewMode);
  const [internalDecisions, setInternalDecisions] = React.useState<
    Record<string, "pending" | "accepted" | "rejected">
  >({});

  const mode = controlledMode ?? internalMode;
  const setMode = (next: "unified" | "split") => {
    if (!controlledMode) setInternalMode(next);
    onViewModeChange?.(next);
  };

  const getDecision = (hunk: ToneDiffHunk): "pending" | "accepted" | "rejected" =>
    hunk.decision ?? internalDecisions[hunk.id] ?? "pending";

  const handleDecision = (hunkId: string, decision: "accepted" | "rejected" | "pending") => {
    setInternalDecisions((prev) => ({ ...prev, [hunkId]: decision }));
    onDecision?.(hunkId, decision);
  };

  const stats = React.useMemo(() => {
    let adds = 0;
    let dels = 0;
    for (const h of hunks) {
      for (const l of h.lines) {
        if (l.kind === "add") adds += 1;
        else if (l.kind === "del") dels += 1;
      }
    }
    return { adds, dels };
  }, [hunks]);

  const pendingCount = hunks.filter((h) => getDecision(h) === "pending").length;

  return (
    <div
      className={`overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] ${className}`}
    >
      {/* File Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <FileCode2
            size={14}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className="shrink-0 text-[var(--tone-ink-muted)]"
          />
          <code
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
            className="truncate font-semibold text-[var(--tone-ink)]"
          >
            {filename}
          </code>
          {language && <ToneBadge tone="outline">{language}</ToneBadge>}
          <span
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
            className="tone-tabular inline-flex shrink-0 items-center gap-1.5"
          >
            <span style={{ color: "var(--tone-success-ink)" }}>+{stats.adds}</span>
            <span style={{ color: "var(--tone-danger-ink)" }}>-{stats.dels}</span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ToneSegmentedControl<"unified" | "split">
            ariaLabel="Diff view mode"
            size="sm"
            value={mode}
            onChange={setMode}
            options={[
              { value: "unified", label: "Unified" },
              { value: "split", label: "Side-by-Side" },
            ]}
          />
          {pendingCount > 0 && (
            <ToneButton
              variant="primary"
              size="sm"
              onClick={() => {
                hunks.forEach((h) => {
                  if (getDecision(h) === "pending") handleDecision(h.id, "accepted");
                });
                onApplyAll?.();
              }}
            >
              <Check size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{isZh ? "全部接受" : "Accept all"}</span>
            </ToneButton>
          )}
        </div>
      </div>

      {/* Hunks */}
      <div className="divide-y divide-[var(--tone-border)]">
        {hunks.map((hunk) => {
          const decision = getDecision(hunk);
          const splitRows = mode === "split" ? buildSplitRows(hunk.lines) : [];

          return (
            <div key={hunk.id} className="min-w-0">
              {/* Hunk Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-recessed)] px-3.5 py-1.5">
                <code
                  style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
                  className="truncate text-[var(--tone-ink-muted)]"
                >
                  {hunk.header}
                </code>

                <div className="flex shrink-0 items-center gap-1.5">
                  {decision === "pending" ? (
                    <>
                      <ToneButton
                        variant="outline"
                        size="sm"
                        onClick={() => handleDecision(hunk.id, "rejected")}
                      >
                        <X size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        <span>{isZh ? "拒绝" : "Reject"}</span>
                      </ToneButton>
                      <ToneButton
                        variant="primary"
                        size="sm"
                        onClick={() => handleDecision(hunk.id, "accepted")}
                      >
                        <Check size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        <span>{isZh ? "接受" : "Accept"}</span>
                      </ToneButton>
                    </>
                  ) : (
                    <div className="inline-flex items-center gap-2">
                      <ToneBadge
                        variant="plain"
                        tone={decision === "accepted" ? "success" : "danger"}
                        dot
                      >
                        {decision === "accepted"
                          ? isZh
                            ? "已接受"
                            : "Accepted"
                          : isZh
                            ? "已拒绝"
                            : "Rejected"}
                      </ToneBadge>
                      <ToneButton
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDecision(hunk.id, "pending")}
                      >
                        <RotateCcw size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        <span>{isZh ? "撤销" : "Undo"}</span>
                      </ToneButton>
                    </div>
                  )}
                </div>
              </div>

              {/* Code Lines */}
              <div
                style={{
                  fontFamily: "var(--tone-font-mono)",
                  fontSize: "var(--tone-text-xs)",
                  opacity: decision === "rejected" ? 0.52 : 1,
                }}
                className="tone-scrollbar overflow-x-auto transition-opacity"
              >
                {mode === "unified" ? (
                  <div className="min-w-[460px]">
                    {hunk.lines.map((line, lIdx) => {
                      const isAdd = line.kind === "add";
                      const isDel = line.kind === "del";
                      return (
                        <div
                          key={lIdx}
                          style={{
                            backgroundColor: isAdd
                              ? "var(--tone-success-soft)"
                              : isDel
                                ? "var(--tone-danger-soft)"
                                : "transparent",
                            borderLeft: isAdd
                              ? "2px solid var(--tone-success)"
                              : isDel
                                ? "2px solid var(--tone-danger)"
                                : "2px solid transparent",
                          }}
                          className="grid grid-cols-[40px_40px_18px_minmax(0,1fr)] items-baseline px-2 py-0.5 leading-5"
                        >
                          <span className="tone-tabular pr-2 text-right text-[var(--tone-ink-faint)] select-none">
                            {line.oldLine ?? ""}
                          </span>
                          <span className="tone-tabular pr-2 text-right text-[var(--tone-ink-faint)] select-none">
                            {line.newLine ?? ""}
                          </span>
                          <span
                            className="font-semibold select-none"
                            style={{
                              color: isAdd
                                ? "var(--tone-success-ink)"
                                : isDel
                                  ? "var(--tone-danger-ink)"
                                  : "var(--tone-ink-faint)",
                            }}
                          >
                            {isAdd ? "+" : isDel ? "-" : " "}
                          </span>
                          <span className="whitespace-pre text-[var(--tone-ink)]">
                            {line.content}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="min-w-[640px]">
                    {splitRows.map((row, rIdx) => (
                      <div
                        key={rIdx}
                        className="grid grid-cols-2 divide-x divide-[var(--tone-border-subtle)] leading-5"
                      >
                        {/* Left (Old) */}
                        <div
                          style={{
                            backgroundColor:
                              row.left?.kind === "del" ? "var(--tone-danger-soft)" : "transparent",
                          }}
                          className="grid grid-cols-[36px_16px_minmax(0,1fr)] items-baseline px-2 py-0.5"
                        >
                          <span className="tone-tabular pr-2 text-right text-[var(--tone-ink-faint)] select-none">
                            {row.left?.oldLine ?? ""}
                          </span>
                          <span
                            className="font-semibold select-none"
                            style={{
                              color:
                                row.left?.kind === "del"
                                  ? "var(--tone-danger-ink)"
                                  : "var(--tone-ink-faint)",
                            }}
                          >
                            {row.left?.kind === "del" ? "-" : " "}
                          </span>
                          <span className="whitespace-pre text-[var(--tone-ink)]">
                            {row.left?.content ?? ""}
                          </span>
                        </div>

                        {/* Right (New) */}
                        <div
                          style={{
                            backgroundColor:
                              row.right?.kind === "add"
                                ? "var(--tone-success-soft)"
                                : "transparent",
                          }}
                          className="grid grid-cols-[36px_16px_minmax(0,1fr)] items-baseline px-2 py-0.5"
                        >
                          <span className="tone-tabular pr-2 text-right text-[var(--tone-ink-faint)] select-none">
                            {row.right?.newLine ?? ""}
                          </span>
                          <span
                            className="font-semibold select-none"
                            style={{
                              color:
                                row.right?.kind === "add"
                                  ? "var(--tone-success-ink)"
                                  : "var(--tone-ink-faint)",
                            }}
                          >
                            {row.right?.kind === "add" ? "+" : " "}
                          </span>
                          <span className="whitespace-pre text-[var(--tone-ink)]">
                            {row.right?.content ?? ""}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* --- 4.4 ToneAgentTree --- */

export interface ToneAgentTreeNode {
  id: string;
  name: string;
  role?: string;
  status: "queued" | "running" | "done" | "error";
  startMs: number;
  durationMs: number;
  tokens?: number;
  input?: unknown;
  output?: unknown;
  error?: string;
  children?: ReadonlyArray<ToneAgentTreeNode>;
}

export interface ToneAgentTreeProps {
  nodes: ReadonlyArray<ToneAgentTreeNode>;
  totalDurationMs?: number;
  defaultExpandedIds?: ReadonlyArray<string>;
  selectedNodeId?: string | null;
  onSelectNode?: (node: ToneAgentTreeNode | null) => void;
  locale?: "zh" | "en";
  className?: string;
}

function collectMaxEndMs(nodes: ReadonlyArray<ToneAgentTreeNode>): number {
  let maxEnd = 1;
  for (const n of nodes) {
    maxEnd = Math.max(maxEnd, n.startMs + n.durationMs);
    if (n.children) maxEnd = Math.max(maxEnd, collectMaxEndMs(n.children));
  }
  return maxEnd;
}

function collectDefaultExpanded(nodes: ReadonlyArray<ToneAgentTreeNode>): string[] {
  const ids: string[] = [];
  for (const n of nodes) {
    if (n.children && n.children.length > 0) {
      ids.push(n.id, ...collectDefaultExpanded(n.children));
    }
  }
  return ids;
}

export function ToneAgentTree({
  nodes,
  totalDurationMs,
  defaultExpandedIds,
  selectedNodeId: controlledSelected,
  onSelectNode,
  locale: localeProp,
  className = "",
}: ToneAgentTreeProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const reduced = useReducedMotion();
  const [expanded, setExpanded] = React.useState<Set<string>>(
    () => new Set(defaultExpandedIds ?? collectDefaultExpanded(nodes))
  );
  const [internalSelected, setInternalSelected] = React.useState<string | null>(null);

  const selectedId = controlledSelected !== undefined ? controlledSelected : internalSelected;
  const totalMs = totalDurationMs ?? collectMaxEndMs(nodes);

  const toggleExpand = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSelect = (node: ToneAgentTreeNode) => {
    const next = selectedId === node.id ? null : node;
    if (controlledSelected === undefined) setInternalSelected(next?.id ?? null);
    onSelectNode?.(next);
  };

  const statusDotColor: Record<ToneAgentTreeNode["status"], string> = {
    queued: "var(--tone-ink-faint)",
    running: "var(--tone-accent)",
    done: "var(--tone-success)",
    error: "var(--tone-danger)",
  };

  const renderNode = (node: ToneAgentTreeNode, depth: number) => {
    const hasChildren = Boolean(node.children && node.children.length > 0);
    const isExpanded = expanded.has(node.id);
    const isSelected = selectedId === node.id;
    const leftPct = Math.min(96, (node.startMs / totalMs) * 100);
    const widthPct = Math.max(3, Math.min(100 - leftPct, (node.durationMs / totalMs) * 100));
    const hasPayload = node.input !== undefined || node.output !== undefined || Boolean(node.error);

    return (
      <div key={node.id} className="space-y-1">
        <div
          style={{
            backgroundColor: isSelected ? "var(--tone-bg-selected)" : "transparent",
          }}
          className="group flex flex-col gap-1.5 rounded-[var(--tone-radius-lg)] px-2.5 py-2 transition-colors hover:bg-[var(--tone-bg-hover)] sm:flex-row sm:items-center sm:justify-between"
        >
          {/* Left Tree Node */}
          <div
            className="flex min-w-0 flex-1 items-center gap-1.5"
            style={{ paddingLeft: `${depth * 18}px` }}
          >
            {hasChildren ? (
              <button
                type="button"
                aria-label={isExpanded ? "Collapse branch" : "Expand branch"}
                onClick={() => toggleExpand(node.id)}
                className="tone-focus flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-xs)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-muted)] hover:text-[var(--tone-ink)]"
              >
                <motion.span
                  animate={{ rotate: isExpanded ? 90 : 0 }}
                  transition={TONE_SPRING_SNAPPY}
                >
                  <ChevronRight size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </motion.span>
              </button>
            ) : (
              <span className="h-5 w-5 shrink-0" aria-hidden="true" />
            )}

            <button
              type="button"
              onClick={() => handleSelect(node)}
              className="tone-focus flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-left"
            >
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${node.status === "running" ? "animate-pulse" : ""}`}
                style={{ backgroundColor: statusDotColor[node.status] }}
              />
              <span
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="truncate font-medium text-[var(--tone-ink)]"
              >
                {node.name}
              </span>
              {node.role && (
                <span
                  style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
                  className="hidden shrink-0 rounded-[var(--tone-radius-xs)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[var(--tone-ink-muted)] sm:inline-block"
                >
                  {node.role}
                </span>
              )}
              {node.tokens !== undefined && (
                <span
                  style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
                  className="tone-tabular hidden shrink-0 text-[var(--tone-ink-faint)] md:inline"
                >
                  {node.tokens.toLocaleString()} tok
                </span>
              )}
            </button>
          </div>

          {/* Right Waterfall Timing Bar */}
          <button
            type="button"
            onClick={() => handleSelect(node)}
            className="tone-focus flex w-full shrink-0 cursor-pointer items-center gap-2.5 sm:w-52"
          >
            <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
              <motion.span
                initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.4, ease: TONE_EASE_OUT }}
                style={{
                  left: `${leftPct}%`,
                  width: `${widthPct}%`,
                  transformOrigin: "left center",
                  backgroundColor:
                    node.status === "error"
                      ? "var(--tone-danger)"
                      : node.status === "running"
                        ? "var(--tone-chart-4)"
                        : depth === 0
                          ? "var(--tone-chart-1)"
                          : "var(--tone-chart-2)",
                }}
                className="absolute inset-y-0 rounded-full"
              />
            </div>
            <span
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
              className="tone-tabular w-12 shrink-0 text-right text-[var(--tone-ink-muted)]"
            >
              {node.durationMs >= 1000
                ? `${(node.durationMs / 1000).toFixed(1)}s`
                : `${node.durationMs}ms`}
            </span>
          </button>
        </div>

        {/* Inline Input / Output JSON Inspector */}
        <AnimatePresence initial={false}>
          {isSelected && hasPayload && (
            <motion.div
              key={`inspector-${node.id}`}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: TONE_EASE_OUT }}
              className="overflow-hidden"
              style={{ paddingLeft: `${Math.min(48, depth * 18 + 24)}px` }}
            >
              <div className="my-1 space-y-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ fontSize: "var(--tone-text-2xs)" }}
                    className="font-semibold tracking-[0.04em] text-[var(--tone-ink-muted)] uppercase"
                  >
                    {isZh ? "输入 / 输出检查器" : "Input / Output Inspector"}
                  </span>
                  <ToneCopyButton
                    value={JSON.stringify(
                      { input: node.input, output: node.output, error: node.error },
                      null,
                      2
                    )}
                    label={isZh ? "复制 JSON" : "Copy JSON"}
                    copiedLabel={isZh ? "已复制" : "Copied"}
                    size="sm"
                  />
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {node.input !== undefined && (
                    <div className="space-y-1">
                      <div
                        style={{ fontSize: "var(--tone-text-2xs)" }}
                        className="font-medium text-[var(--tone-ink-faint)]"
                      >
                        Input
                      </div>
                      <pre
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-2xs)",
                        }}
                        className="tone-scrollbar max-h-36 overflow-auto rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink-secondary)]"
                      >
                        {JSON.stringify(node.input, null, 2)}
                      </pre>
                    </div>
                  )}
                  {node.output !== undefined && (
                    <div className="space-y-1">
                      <div
                        style={{ fontSize: "var(--tone-text-2xs)" }}
                        className="font-medium text-[var(--tone-ink-faint)]"
                      >
                        Output
                      </div>
                      <pre
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-2xs)",
                        }}
                        className="tone-scrollbar max-h-36 overflow-auto rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink-secondary)]"
                      >
                        {JSON.stringify(node.output, null, 2)}
                      </pre>
                    </div>
                  )}
                </div>
                {node.error && (
                  <div
                    style={{
                      fontFamily: "var(--tone-font-mono)",
                      fontSize: "var(--tone-text-2xs)",
                      color: "var(--tone-danger-ink)",
                      backgroundColor: "var(--tone-danger-soft)",
                    }}
                    className="rounded-[var(--tone-radius-md)] px-2.5 py-1.5"
                  >
                    {node.error}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Children */}
        {hasChildren && isExpanded && (
          <div className="space-y-1">
            {node.children!.map((child) => renderNode(child, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className={`rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 ${className}`}
    >
      <div className="mb-2 flex items-center justify-between border-b border-[var(--tone-border-subtle)] px-2.5 pb-2">
        <span
          style={{ fontSize: "var(--tone-text-xs)" }}
          className="font-semibold text-[var(--tone-ink)]"
        >
          {isZh ? "Multi-Agent 执行树" : "Multi-Agent Execution Tree"}
        </span>
        <span
          style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
          className="tone-tabular text-[var(--tone-ink-faint)]"
        >
          {isZh ? "总耗时" : "Total"} {(totalMs / 1000).toFixed(2)}s
        </span>
      </div>
      <div className="space-y-0.5">{nodes.map((n) => renderNode(n, 0))}</div>
    </div>
  );
}

/* --- 4.5 ToneTokenMeter --- */

export interface ToneTokenBreakdown {
  system: number;
  history: number;
  files: number;
  output: number;
}

export interface ToneTokenMeterProps {
  usedTokens: number;
  maxTokens: number;
  breakdown?: ToneTokenBreakdown;
  cacheHitRate?: number;
  estimatedCostUsd?: number;
  tokensPerSec?: number;
  model?: string;
  align?: "start" | "center" | "end";
  locale?: "zh" | "en";
  className?: string;
}

function formatCompactTokens(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(n >= 100_000 ? 0 : 1)}k`;
  return String(n);
}

export function ToneTokenMeter({
  usedTokens,
  maxTokens,
  breakdown,
  cacheHitRate,
  estimatedCostUsd,
  tokensPerSec,
  model,
  align = "end",
  locale: localeProp,
  className = "",
}: ToneTokenMeterProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const pct = Math.max(0, Math.min(100, Math.round((usedTokens / Math.max(1, maxTokens)) * 100)));
  const ringR = 6.5;
  const ringC = 2 * Math.PI * ringR;
  const ringOffset = ringC * (1 - pct / 100);
  const toneColor =
    pct >= 85 ? "var(--tone-danger)" : pct >= 68 ? "var(--tone-warning)" : "var(--tone-chart-1)";

  const segs = React.useMemo(() => {
    const b = breakdown ?? {
      system: Math.round(usedTokens * 0.14),
      history: Math.round(usedTokens * 0.32),
      files: Math.round(usedTokens * 0.42),
      output: Math.max(0, usedTokens - Math.round(usedTokens * 0.88)),
    };
    return [
      {
        id: "system",
        label: isZh ? "系统提示" : "System",
        tokens: b.system,
        color: "var(--tone-chart-1)",
      },
      {
        id: "history",
        label: isZh ? "对话历史" : "History",
        tokens: b.history,
        color: "var(--tone-chart-2)",
      },
      {
        id: "files",
        label: isZh ? "上下文文件" : "Files",
        tokens: b.files,
        color: "var(--tone-chart-4)",
      },
      {
        id: "output",
        label: isZh ? "模型输出" : "Output",
        tokens: b.output,
        color: "var(--tone-chart-3)",
      },
    ];
  }, [breakdown, usedTokens, isZh]);

  return (
    <TonePopover
      align={align}
      className="w-72 p-3.5"
      trigger={
        <button
          type="button"
          className={`tone-focus tone-pressable tone-tabular inline-flex cursor-pointer items-center gap-2 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[var(--tone-ink)] transition-colors hover:border-[var(--tone-border-hover)] ${className}`}
          style={{ fontSize: "var(--tone-text-xs)" }}
        >
          <svg
            width={16}
            height={16}
            viewBox="0 0 18 18"
            className="shrink-0 -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx={9}
              cy={9}
              r={ringR}
              fill="none"
              stroke="var(--tone-bg-muted)"
              strokeWidth={2.2}
            />
            <circle
              cx={9}
              cy={9}
              r={ringR}
              fill="none"
              stroke={toneColor}
              strokeWidth={2.2}
              strokeDasharray={ringC}
              strokeDashoffset={ringOffset}
              strokeLinecap="round"
            />
          </svg>
          <span className="font-semibold">{pct}%</span>
          <span className="text-[var(--tone-ink-muted)]">
            {formatCompactTokens(usedTokens)} / {formatCompactTokens(maxTokens)}
          </span>
          {estimatedCostUsd !== undefined && (
            <span className="hidden border-l border-[var(--tone-border)] pl-2 text-[var(--tone-ink-faint)] sm:inline">
              ${estimatedCostUsd.toFixed(3)}
            </span>
          )}
        </button>
      }
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span
            style={{ fontSize: "var(--tone-text-sm)" }}
            className="font-semibold text-[var(--tone-ink)]"
          >
            {isZh ? "上下文用量" : "Context Usage"}
          </span>
          {model && (
            <span
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-2xs)" }}
              className="rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5 text-[var(--tone-ink-secondary)]"
            >
              {model}
            </span>
          )}
        </div>

        {/* Segmented Proportion Bar */}
        <div className="flex h-2 w-full overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
          {segs.map((s) => {
            const w = Math.max(0, (s.tokens / Math.max(1, maxTokens)) * 100);
            return (
              <span
                key={s.id}
                style={{ width: `${w}%`, backgroundColor: s.color }}
                className="h-full transition-[width] duration-300"
              />
            );
          })}
        </div>

        {/* Breakdown Rows */}
        <div className="space-y-1.5">
          {segs.map((s) => (
            <div
              key={s.id}
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="tone-tabular flex items-center justify-between text-[var(--tone-ink-secondary)]"
            >
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ backgroundColor: s.color }} />
                <span>{s.label}</span>
              </span>
              <span className="font-medium text-[var(--tone-ink)]">
                {formatCompactTokens(s.tokens)}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom Telemetry Strip */}
        {(cacheHitRate !== undefined ||
          estimatedCostUsd !== undefined ||
          tokensPerSec !== undefined) && (
          <div className="grid grid-cols-3 gap-2 border-t border-[var(--tone-border)] pt-2.5 text-center">
            {cacheHitRate !== undefined && (
              <div>
                <div
                  style={{ fontSize: "var(--tone-text-2xs)" }}
                  className="text-[var(--tone-ink-faint)]"
                >
                  {isZh ? "缓存命中" : "Cache"}
                </div>
                <div
                  style={{ fontSize: "var(--tone-text-xs)" }}
                  className="tone-tabular font-semibold text-[var(--tone-ink)]"
                >
                  {cacheHitRate}%
                </div>
              </div>
            )}
            {estimatedCostUsd !== undefined && (
              <div>
                <div
                  style={{ fontSize: "var(--tone-text-2xs)" }}
                  className="text-[var(--tone-ink-faint)]"
                >
                  {isZh ? "预估费用" : "Cost"}
                </div>
                <div
                  style={{ fontSize: "var(--tone-text-xs)" }}
                  className="tone-tabular font-semibold text-[var(--tone-ink)]"
                >
                  ${estimatedCostUsd.toFixed(3)}
                </div>
              </div>
            )}
            {tokensPerSec !== undefined && (
              <div>
                <div
                  style={{ fontSize: "var(--tone-text-2xs)" }}
                  className="text-[var(--tone-ink-faint)]"
                >
                  {isZh ? "吞吐" : "Speed"}
                </div>
                <div
                  style={{ fontSize: "var(--tone-text-xs)" }}
                  className="tone-tabular font-semibold text-[var(--tone-ink)]"
                >
                  {tokensPerSec} t/s
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </TonePopover>
  );
}

/* --- 4.6 ToneAgentPlanCard --- */

export type TonePlanStepStatus = "pending" | "in_progress" | "done" | "skipped";

export interface ToneAgentPlanStep {
  id: string;
  title: string;
  detail?: string;
  status: TonePlanStepStatus;
}

export interface ToneAgentPlanCardProps {
  title?: string;
  steps: ReadonlyArray<ToneAgentPlanStep>;
  onToggleStep?: (id: string) => void;
  onAddStep?: (title: string) => void;
  onRemoveStep?: (id: string) => void;
  editable?: boolean;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneAgentPlanCard({
  title,
  steps,
  onToggleStep,
  onAddStep,
  onRemoveStep,
  editable = false,
  locale: localeProp,
  className = "",
}: ToneAgentPlanCardProps) {
  const isZh = useToneLocale(localeProp) === "zh";
  const reduced = useReducedMotion();
  const [newStepTitle, setNewStepTitle] = React.useState("");

  const doneCount = steps.filter((s) => s.status === "done").length;
  const pct = steps.length > 0 ? Math.round((doneCount / steps.length) * 100) : 0;

  const submitNewStep = () => {
    const t = newStepTitle.trim();
    if (!t || !onAddStep) return;
    onAddStep(t);
    setNewStepTitle("");
  };

  return (
    <div
      className={`overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] ${className}`}
    >
      {/* Header + Hairline Progress */}
      <div className="space-y-2.5 border-b border-[var(--tone-border)] px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <Layers
              size={14}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="shrink-0 text-[var(--tone-ink-muted)]"
            />
            <span
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="truncate font-semibold text-[var(--tone-ink)]"
            >
              {title ?? (isZh ? "执行计划" : "Execution Plan")}
            </span>
          </div>
          <span
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
            className="tone-tabular shrink-0 text-[var(--tone-ink-muted)]"
          >
            {doneCount} / {steps.length}
          </span>
        </div>

        <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
          <motion.div
            className="h-full rounded-full bg-[var(--tone-primary)]"
            initial={false}
            animate={{ width: `${pct}%` }}
            transition={reduced ? { duration: 0.1 } : TONE_SPRING_GENTLE}
          />
        </div>
      </div>

      {/* Step Checklist */}
      <div className="p-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {steps.map((step) => {
            const isDone = step.status === "done";
            const isRunning = step.status === "in_progress";
            const isSkipped = step.status === "skipped";

            return (
              <motion.div
                key={step.id}
                layout="position"
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4, transition: { duration: 0.12 } }}
                transition={TONE_SPRING_TACTILE}
                style={{
                  backgroundColor: isRunning ? "var(--tone-bg-subtle)" : "transparent",
                  borderColor: isRunning ? "var(--tone-border)" : "transparent",
                }}
                className="group flex items-start justify-between gap-2.5 rounded-[var(--tone-radius-lg)] border px-2.5 py-2 transition-colors hover:bg-[var(--tone-bg-hover)]"
              >
                <button
                  type="button"
                  onClick={() => onToggleStep?.(step.id)}
                  className="tone-focus flex min-w-0 flex-1 cursor-pointer items-start gap-2.5 text-left"
                >
                  {/* Status Indicator */}
                  <span
                    className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors"
                    style={{
                      borderColor: isDone
                        ? "var(--tone-primary)"
                        : isRunning
                          ? "var(--tone-accent)"
                          : "var(--tone-border-strong)",
                      backgroundColor: isDone ? "var(--tone-primary)" : "transparent",
                    }}
                  >
                    {isDone ? (
                      <svg
                        width={10}
                        height={10}
                        viewBox="0 0 12 12"
                        fill="none"
                        aria-hidden="true"
                      >
                        <motion.path
                          d="M2.5 6.2L5 8.7L9.5 3.5"
                          stroke="var(--tone-ink-on-primary)"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.22, ease: TONE_EASE_OUT }}
                        />
                      </svg>
                    ) : isRunning ? (
                      <Loader2
                        size={10}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        className="tone-spinner"
                        style={{ color: "var(--tone-accent)" }}
                      />
                    ) : null}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className={[
                          "font-medium transition-colors",
                          isDone || isSkipped
                            ? "line-through text-[var(--tone-ink-faint)]"
                            : "text-[var(--tone-ink)]",
                        ].join(" ")}
                      >
                        {step.title}
                      </span>
                      {isRunning && (
                        <span
                          style={{ fontSize: "var(--tone-text-2xs)" }}
                          className="tone-shimmer-text font-medium"
                        >
                          {isZh ? "执行中" : "Running"}
                        </span>
                      )}
                    </div>
                    {step.detail && (
                      <p
                        style={{ fontSize: "var(--tone-text-xs)" }}
                        className="mt-0.5 text-[var(--tone-ink-muted)]"
                      >
                        {step.detail}
                      </p>
                    )}
                  </div>
                </button>

                {editable && onRemoveStep && (
                  <button
                    type="button"
                    aria-label={isZh ? "移除步骤" : "Remove step"}
                    onClick={() => onRemoveStep(step.id)}
                    className="tone-focus tone-touch-target shrink-0 cursor-pointer rounded-[var(--tone-radius-xs)] p-1 text-[var(--tone-ink-faint)] opacity-0 transition-opacity group-hover:opacity-100 hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] focus-visible:opacity-100"
                  >
                    <Trash2 size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </button>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Optional Add Step Row */}
      {editable && onAddStep && (
        <div className="flex items-center gap-2 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-2">
          <ToneInput
            value={newStepTitle}
            onChange={(e) => setNewStepTitle(e.target.value)}
            placeholder={
              isZh ? "添加新执行步骤，回车确认..." : "Add a plan step and press Enter..."
            }
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing || e.keyCode === 229) return;
              if (e.key === "Enter") {
                e.preventDefault();
                submitNewStep();
              }
            }}
          />
          <ToneButton
            variant="outline"
            size="sm"
            onClick={submitNewStep}
            disabled={!newStepTitle.trim()}
          >
            <Plus size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            <span>{isZh ? "添加" : "Add"}</span>
          </ToneButton>
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
 * 5. Mobile, Desktop & Liquid Glass Shell Suite (v10.0)
 *    ToneMobileHeader, ToneBottomTabBar, ToneActionSheet,
 *    ToneSwipeRow, TonePullRefresh, ToneDesktopTitlebar, ToneFloatingDock
 * ========================================================================== */

/* --- 5.1 ToneMobileHeader --- */

export interface ToneMobileHeaderProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  left?: React.ReactNode;
  right?: React.ReactNode;
  /** Renders a touch-friendly back button when `left` is omitted */
  onBack?: () => void;
  backLabel?: string;
  align?: "center" | "left";
  sticky?: boolean;
  bordered?: boolean;
  safeTop?: boolean;
  glass?: boolean;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneMobileHeader({
  title,
  subtitle,
  left,
  right,
  onBack,
  backLabel,
  align,
  sticky = true,
  bordered = true,
  safeTop = false,
  glass = false,
  locale,
  className = "",
}: ToneMobileHeaderProps) {
  const contextLocale = useToneLocale();
  const isZh = (locale ?? contextLocale) === "zh";
  const resolvedBackLabel = backLabel ?? (isZh ? "返回" : "Back");
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const leftNode =
    left ??
    (onBack ? (
      <button
        type="button"
        onClick={onBack}
        aria-label={resolvedBackLabel}
        className="tone-focus tone-tap-highlight-none tone-pressable inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-start gap-0.5 rounded-[var(--tone-radius-md)] px-1 text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
      >
        <ChevronLeft size={18} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
      </button>
    ) : null);

  const effectiveAlign = align ?? (leftNode ? "center" : "left");

  return (
    <header
      data-tone-surface={insideGlass ? "solid" : undefined}
      data-tone-glass-surface={!insideGlass ? "true" : undefined}
      style={{
        minHeight: "var(--tone-mobile-header-h)",
        color: "var(--tone-ink)",
      }}
      className={[
        "z-[var(--tone-z-header)] flex w-full items-center gap-2 px-3",
        glass ? "tone-glass" : "tone-chrome-glass-bar",
        sticky ? "sticky top-0" : "relative",
        bordered ? "border-b" : "",
        safeTop ? "tone-pt-safe" : "",
        className,
      ].join(" ")}
    >
      <ToneGlassSurfaceContext.Provider value={true}>
        {effectiveAlign === "center" ? (
          <>
            <div className="flex min-w-[44px] shrink-0 items-center justify-start">{leftNode}</div>
            <div className="min-w-0 flex-1 text-center">
              <div
                style={{ fontSize: "var(--tone-text-base)" }}
                className="truncate font-semibold tracking-[-0.01em] text-[var(--tone-ink)]"
              >
                {title}
              </div>
              {subtitle && (
                <div
                  style={{ fontSize: "var(--tone-text-xs)" }}
                  className="truncate text-[var(--tone-ink-muted)]"
                >
                  {subtitle}
                </div>
              )}
            </div>
            <div className="flex min-w-[44px] shrink-0 items-center justify-end gap-1">{right}</div>
          </>
        ) : (
          <>
            {leftNode && <div className="flex shrink-0 items-center">{leftNode}</div>}
            <div className="min-w-0 flex-1">
              <div
                style={{ fontSize: "var(--tone-text-base)" }}
                className="truncate font-semibold tracking-[-0.015em] text-[var(--tone-ink)]"
              >
                {title}
              </div>
              {subtitle && (
                <div
                  style={{ fontSize: "var(--tone-text-xs)" }}
                  className="truncate text-[var(--tone-ink-muted)]"
                >
                  {subtitle}
                </div>
              )}
            </div>
            {right && <div className="flex shrink-0 items-center justify-end gap-1">{right}</div>}
          </>
        )}
      </ToneGlassSurfaceContext.Provider>
    </header>
  );
}

/* --- 5.2 ToneBottomTabBar --- */

export interface ToneBottomTabItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number | boolean;
  disabled?: boolean;
}

export interface ToneBottomTabBarProps {
  items: ReadonlyArray<ToneBottomTabItem>;
  activeId: string;
  onChange: (id: string) => void;
  position?: "fixed" | "sticky" | "static";
  variant?: "bar" | "floating";
  ariaLabel?: string;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneBottomTabBar({
  items,
  activeId,
  onChange,
  position = "sticky",
  variant = "bar",
  ariaLabel,
  locale,
  className = "",
}: ToneBottomTabBarProps) {
  const barId = React.useId();
  const contextLocale = useToneLocale();
  const isZh = (locale ?? contextLocale) === "zh";
  const resolvedAriaLabel = ariaLabel ?? (isZh ? "主导航" : "Main navigation");
  const reduced = useReducedMotion();
  const insideGlass = React.useContext(ToneGlassSurfaceContext);
  const isFloating = variant === "floating";
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const selectTab = React.useCallback(
    (id: string) => {
      if (id !== activeId) triggerToneHaptic("selection");
      onChange(id);
    },
    [activeId, onChange]
  );

  const handleTabListKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const enabledIndices = items
      .map((item, idx) => (item.disabled ? -1 : idx))
      .filter((idx) => idx >= 0);
    if (enabledIndices.length === 0) return;

    const currentIdx = items.findIndex((item) => item.id === activeId);
    const currentPos = Math.max(0, enabledIndices.indexOf(currentIdx));
    let targetIdx: number | null = null;

    if (e.key === "ArrowRight") {
      targetIdx = enabledIndices[(currentPos + 1) % enabledIndices.length];
    } else if (e.key === "ArrowLeft") {
      targetIdx = enabledIndices[(currentPos - 1 + enabledIndices.length) % enabledIndices.length];
    } else if (e.key === "Home") {
      targetIdx = enabledIndices[0];
    } else if (e.key === "End") {
      targetIdx = enabledIndices[enabledIndices.length - 1];
    }

    if (targetIdx !== null) {
      e.preventDefault();
      selectTab(items[targetIdx].id);
      tabRefs.current[targetIdx]?.focus();
    }
  };

  const firstEnabledIdx = items.findIndex((item) => !item.disabled);
  const hasActiveTab = items.some((item) => item.id === activeId && !item.disabled);

  const positionClass =
    position === "fixed"
      ? "fixed inset-x-0 bottom-0 z-[var(--tone-z-dock)]"
      : position === "sticky"
        ? "sticky bottom-0 z-[var(--tone-z-dock)]"
        : "relative";

  if (isFloating) {
    return (
      <LayoutGroup id={barId}>
        <div
          className={[
            positionClass,
            "pointer-events-none flex w-full justify-center px-3 pt-1.5 pb-[max(10px,var(--tone-safe-bottom))]",
            className,
          ].join(" ")}
        >
          <ToneGlass
            as="nav"
            variant="regular"
            rounded="pill"
            interactive={!reduced}
            aria-label={resolvedAriaLabel}
            style={{
              minHeight: "var(--tone-mobile-tabbar-h)",
              color: "var(--tone-ink)",
            }}
            className="pointer-events-auto w-full max-w-[380px] p-1.5"
          >
            <div
              role="tablist"
              onKeyDown={handleTabListKeyDown}
              style={{
                gridTemplateColumns: `repeat(${Math.max(1, items.length)}, minmax(0, 1fr))`,
              }}
              className="grid items-stretch gap-1"
            >
              {items.map((item, idx) => {
                const active = item.id === activeId;
                const isFocusable = active || (!hasActiveTab && idx === firstEnabledIdx);
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    tabIndex={item.disabled ? -1 : isFocusable ? 0 : -1}
                    disabled={item.disabled}
                    onClick={() => selectTab(item.id)}
                    className="tone-focus tone-tap-highlight-none relative flex min-h-[44px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[var(--tone-radius-pill)] px-1 py-1 transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                    style={{
                      color: active ? "var(--tone-ink)" : "var(--tone-ink-muted)",
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId={`${barId}-pill`}
                        transition={reduced ? { duration: 0.1 } : TONE_SPRING_SNAPPY}
                        className="tone-glass-pill-active pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)]"
                      />
                    )}
                    <span className="relative z-10 flex h-5 w-5 items-center justify-center">
                      {item.icon}
                      {item.badge === true && (
                        <span
                          className="absolute -top-0.5 -right-1 h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: "var(--tone-accent)" }}
                          aria-hidden="true"
                        />
                      )}
                      {typeof item.badge === "number" && item.badge > 0 && (
                        <span
                          style={{
                            backgroundColor: "var(--tone-primary)",
                            color: "var(--tone-ink-on-primary)",
                            fontSize: "9px",
                          }}
                          className="tone-tabular absolute -top-1.5 -right-2.5 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 leading-none font-semibold"
                        >
                          {item.badge > 99 ? "99+" : item.badge}
                        </span>
                      )}
                    </span>
                    <span
                      style={{ fontSize: "var(--tone-text-xs)" }}
                      className={`relative z-10 max-w-full truncate leading-tight ${
                        active ? "font-semibold" : "font-medium"
                      }`}
                    >
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </ToneGlass>
        </div>
      </LayoutGroup>
    );
  }

  return (
    <LayoutGroup id={barId}>
      <nav
        aria-label={resolvedAriaLabel}
        data-tone-surface={insideGlass ? "solid" : undefined}
        data-tone-glass-surface={!insideGlass ? "true" : undefined}
        style={{
          minHeight: "var(--tone-mobile-tabbar-h)",
          color: "var(--tone-ink)",
        }}
        className={[
          positionClass,
          "tone-chrome-glass-bar w-full border-t px-1.5 pt-1.5 pb-[max(6px,var(--tone-safe-bottom))]",
          className,
        ].join(" ")}
      >
        <ToneGlassSurfaceContext.Provider value={true}>
          <div
            role="tablist"
            onKeyDown={handleTabListKeyDown}
            style={{ gridTemplateColumns: `repeat(${Math.max(1, items.length)}, minmax(0, 1fr))` }}
            className="grid items-stretch gap-1"
          >
            {items.map((item, idx) => {
              const active = item.id === activeId;
              const isFocusable = active || (!hasActiveTab && idx === firstEnabledIdx);
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  tabIndex={item.disabled ? -1 : isFocusable ? 0 : -1}
                  disabled={item.disabled}
                  onClick={() => selectTab(item.id)}
                  className="tone-focus tone-tap-highlight-none relative flex min-h-[44px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[var(--tone-radius-lg)] px-1 py-1 transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                  style={{
                    color: active ? "var(--tone-ink)" : "var(--tone-ink-muted)",
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId={`${barId}-pill`}
                      transition={reduced ? { duration: 0.1 } : TONE_SPRING_SNAPPY}
                      className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-selected)]"
                    />
                  )}
                  <span className="relative z-10 flex h-5 w-5 items-center justify-center">
                    {item.icon}
                    {item.badge === true && (
                      <span
                        className="absolute -top-0.5 -right-1 h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: "var(--tone-accent)" }}
                        aria-hidden="true"
                      />
                    )}
                    {typeof item.badge === "number" && item.badge > 0 && (
                      <span
                        style={{
                          backgroundColor: "var(--tone-primary)",
                          color: "var(--tone-ink-on-primary)",
                          fontSize: "9px",
                        }}
                        className="tone-tabular absolute -top-1.5 -right-2.5 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 leading-none font-semibold"
                      >
                        {item.badge > 99 ? "99+" : item.badge}
                      </span>
                    )}
                  </span>
                  <span
                    style={{ fontSize: "var(--tone-text-xs)" }}
                    className={`relative z-10 max-w-full truncate leading-tight ${
                      active ? "font-semibold" : "font-medium"
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </ToneGlassSurfaceContext.Provider>
      </nav>
    </LayoutGroup>
  );
}

/* --- 5.3 ToneActionSheet --- */

export interface ToneActionSheetItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  destructive?: boolean;
  disabled?: boolean;
  onSelect: () => void;
}

export interface ToneActionSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  actions: ReadonlyArray<ToneActionSheetItem>;
  cancelLabel?: string;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneActionSheet({
  open,
  onClose,
  title,
  description,
  actions,
  cancelLabel,
  locale,
  className = "",
}: ToneActionSheetProps) {
  const contextLocale = useToneLocale();
  const isZh = (locale ?? contextLocale) === "zh";
  const resolvedCancel = cancelLabel ?? (isZh ? "取消" : "Cancel");

  return (
    <ToneSheet
      side="bottom"
      open={open}
      onClose={onClose}
      title={title}
      subtitle={description}
      className={className}
    >
      <div className="space-y-2.5">
        <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
          {actions.map((action) => (
            <button
              key={action.id}
              type="button"
              disabled={action.disabled}
              onClick={() => {
                if (action.disabled) return;
                if (action.destructive) triggerToneHaptic("warning");
                onClose();
                action.onSelect();
              }}
              style={{
                fontSize: "var(--tone-text-base)",
                color: action.destructive ? "var(--tone-danger-ink)" : "var(--tone-ink)",
              }}
              className="tone-focus tone-tap-highlight-none flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 px-4 py-3 font-medium transition-colors hover:bg-[var(--tone-bg-hover)] active:bg-[var(--tone-bg-active)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {action.icon && <span className="shrink-0">{action.icon}</span>}
              <span className="truncate">{action.label}</span>
            </button>
          ))}
        </div>

        <ToneButton
          variant="outline"
          size="lg"
          onClick={onClose}
          className="tone-tap-highlight-none min-h-[46px] w-full justify-center font-semibold"
        >
          {resolvedCancel}
        </ToneButton>
      </div>
    </ToneSheet>
  );
}

/* --- 5.4 ToneSwipeRow --- */

type ToneSwipeRowListener = (openedRowId: string) => void;
const toneSwipeRowBus = new Set<ToneSwipeRowListener>();

function notifyToneSwipeRowOpen(openedRowId: string) {
  for (const listener of toneSwipeRowBus) {
    listener(openedRowId);
  }
}

export interface ToneSwipeAction {
  id: string;
  label: string;
  icon?: React.ReactNode;
  tone?: "neutral" | "accent" | "destructive";
  onClick: () => void;
}

export interface ToneSwipeRowProps {
  children: React.ReactNode;
  actions: ReadonlyArray<ToneSwipeAction>;
  actionWidth?: number;
  disabled?: boolean;
  className?: string;
}

export function ToneSwipeRow({
  children,
  actions,
  actionWidth = 72,
  disabled = false,
  className = "",
}: ToneSwipeRowProps) {
  const rowId = React.useId();
  const reduced = useReducedMotion();
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const rowRef = React.useRef<HTMLDivElement | null>(null);
  const thresholdHapticRef = React.useRef(false);
  const [opened, setOpened] = React.useState(false);
  const [isDragging, setIsDragging] = React.useState(false);
  const x = useMotionValue(0);
  const actionsOpacity = useTransform(x, [-12, -1], [1, 0]);
  const totalWidth = Math.max(0, actions.length * actionWidth);

  const setRowOpened = React.useCallback(
    (next: boolean) => {
      if (next && (disabled || totalWidth === 0)) return;
      setOpened(next);
      if (next) notifyToneSwipeRowOpen(rowId);
    },
    [disabled, totalWidth, rowId]
  );

  React.useEffect(() => {
    const onSiblingOpen: ToneSwipeRowListener = (openedRowId) => {
      if (openedRowId !== rowId) setOpened(false);
    };
    toneSwipeRowBus.add(onSiblingOpen);
    return () => {
      toneSwipeRowBus.delete(onSiblingOpen);
    };
  }, [rowId]);

  React.useEffect(() => {
    if (!opened) return;
    const handleOutsidePointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpened(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpened(false);
      }
    };
    document.addEventListener("pointerdown", handleOutsidePointerDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [opened]);

  const handleRowKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled || totalWidth === 0) return;
    const target = e.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable)
    ) {
      return;
    }
    if (e.key === "ArrowLeft" && !opened) {
      e.preventDefault();
      setRowOpened(true);
    } else if ((e.key === "ArrowRight" || e.key === "Escape") && opened) {
      e.preventDefault();
      setRowOpened(false);
      rowRef.current?.focus();
    }
  };

  const actionColors: Record<NonNullable<ToneSwipeAction["tone"]>, { bg: string; fg: string }> = {
    neutral: { bg: "var(--tone-bg-muted)", fg: "var(--tone-ink)" },
    accent: { bg: "var(--tone-primary)", fg: "var(--tone-ink-on-primary)" },
    destructive: { bg: "var(--tone-danger-solid)", fg: "var(--tone-ink-on-danger)" },
  };

  return (
    <div
      ref={containerRef}
      onKeyDown={handleRowKeyDown}
      className={`relative overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] ${className}`}
    >
      {/* Draggable Foreground Row (First in DOM so keyboard Tab flows cleanly into revealed actions) */}
      <motion.div
        ref={rowRef}
        tabIndex={disabled || totalWidth === 0 ? undefined : 0}
        aria-expanded={totalWidth > 0 ? opened : undefined}
        drag={disabled || totalWidth === 0 ? false : "x"}
        dragDirectionLock
        dragConstraints={{ left: -totalWidth, right: 0 }}
        dragElastic={0.1}
        style={{ x, backgroundColor: "var(--tone-bg-surface)" }}
        animate={{ x: opened ? -totalWidth : 0 }}
        transition={reduced ? { duration: 0.1 } : TONE_SPRING_SNAPPY}
        onDragStart={() => {
          thresholdHapticRef.current = false;
          setIsDragging(true);
        }}
        onDrag={(_, info) => {
          if (totalWidth <= 0) return;
          const crossed = !opened
            ? info.offset.x <= -totalWidth * 0.42
            : info.offset.x >= totalWidth * 0.25;
          if (crossed && !thresholdHapticRef.current) {
            thresholdHapticRef.current = true;
            triggerToneHaptic("impact-medium");
          } else if (!crossed && thresholdHapticRef.current) {
            thresholdHapticRef.current = false;
          }
        }}
        onDragEnd={(_, info) => {
          setIsDragging(false);
          const projected = info.offset.x + info.velocity.x * 0.12;
          if (!opened && (projected < -totalWidth * 0.42 || info.velocity.x < -280)) {
            if (!thresholdHapticRef.current) triggerToneHaptic("impact-medium");
            setRowOpened(true);
          } else if (opened && (projected > totalWidth * 0.25 || info.velocity.x > 240)) {
            if (!thresholdHapticRef.current) triggerToneHaptic("impact-medium");
            setRowOpened(false);
          } else if (opened) {
            setRowOpened(true);
          } else {
            setRowOpened(false);
          }
          thresholdHapticRef.current = false;
        }}
        onClick={() => {
          if (opened) setRowOpened(false);
        }}
        className={`tone-focus tone-tap-highlight-none relative z-10 w-full touch-pan-y ${
          isDragging ? "select-none" : ""
        }`}
      >
        {children}
      </motion.div>

      {/* Revealed Right Actions */}
      {totalWidth > 0 && (
        <motion.div
          aria-hidden={!opened}
          style={{ width: totalWidth, opacity: opened ? 1 : actionsOpacity }}
          className={`absolute inset-y-px right-px z-0 flex items-stretch overflow-hidden rounded-r-[calc(var(--tone-radius-xl)-1px)] ${
            opened ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          {actions.map((action) => {
            const tone = actionColors[action.tone ?? "neutral"];
            return (
              <button
                key={action.id}
                type="button"
                tabIndex={opened ? 0 : -1}
                onClick={() => {
                  setRowOpened(false);
                  action.onClick();
                }}
                style={{
                  width: actionWidth,
                  backgroundColor: tone.bg,
                  color: tone.fg,
                  fontSize: "var(--tone-text-xs)",
                }}
                className="tone-focus tone-tap-highlight-none flex min-h-[44px] shrink-0 cursor-pointer flex-col items-center justify-center gap-1 px-2 font-medium transition-opacity hover:opacity-90"
              >
                {action.icon && <span className="shrink-0">{action.icon}</span>}
                <span className="truncate">{action.label}</span>
              </button>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}

/* --- 5.5 TonePullRefresh --- */

const PULL_REFRESH_DEADZONE = 6;

export interface TonePullRefreshProps {
  onRefresh: () => Promise<void> | void;
  threshold?: number;
  maxPull?: number;
  disabled?: boolean;
  pullingLabel?: string;
  releaseLabel?: string;
  refreshingLabel?: string;
  locale?: "zh" | "en";
  className?: string;
  children: React.ReactNode;
}

export function TonePullRefresh({
  onRefresh,
  threshold = 64,
  maxPull = 104,
  disabled = false,
  pullingLabel,
  releaseLabel,
  refreshingLabel,
  locale,
  className = "",
  children,
}: TonePullRefreshProps) {
  const contextLocale = useToneLocale();
  const isZh = (locale ?? contextLocale) === "zh";
  const reduced = useReducedMotion();
  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const startYRef = React.useRef<number | null>(null);
  const activePointerRef = React.useRef<number | null>(null);
  const capturedRef = React.useRef(false);
  const draggingRef = React.useRef(false);
  const thresholdHapticRef = React.useRef(false);
  const pullYRef = React.useRef(0);
  const onRefreshRef = React.useRef(onRefresh);
  onRefreshRef.current = onRefresh;

  const [pullY, setPullY] = React.useState(0);
  const [dragging, setDragging] = React.useState(false);
  const [refreshing, setRefreshing] = React.useState(false);

  const labelPull = pullingLabel ?? (isZh ? "下拉刷新" : "Pull to refresh");
  const labelRelease = releaseLabel ?? (isZh ? "松手刷新" : "Release to refresh");
  const labelLoading = refreshingLabel ?? (isZh ? "刷新中" : "Refreshing");

  const releaseCapture = React.useCallback((pointerId: number | null) => {
    if (!capturedRef.current || pointerId === null) return;
    capturedRef.current = false;
    try {
      const el = scrollRef.current;
      if (el && el.hasPointerCapture?.(pointerId)) {
        el.releasePointerCapture(pointerId);
      }
    } catch {
      // Ignore synthetic or detached pointer capture errors
    }
  }, []);

  const resetTracking = React.useCallback(() => {
    releaseCapture(activePointerRef.current);
    startYRef.current = null;
    activePointerRef.current = null;
    draggingRef.current = false;
    thresholdHapticRef.current = false;
    setDragging(false);
  }, [releaseCapture]);

  const finishPull = React.useCallback(
    async (pointerId: number) => {
      if (activePointerRef.current !== pointerId) return;
      const wasDragging = draggingRef.current;
      const reached = wasDragging && pullYRef.current >= threshold;
      const alreadyHapticed = thresholdHapticRef.current;
      resetTracking();

      if (!reached) {
        pullYRef.current = 0;
        setPullY(0);
        return;
      }

      if (!alreadyHapticed) triggerToneHaptic("impact-light");
      setRefreshing(true);
      pullYRef.current = 48;
      setPullY(48);
      try {
        await onRefreshRef.current();
      } finally {
        setRefreshing(false);
        pullYRef.current = 0;
        setPullY(0);
      }
    },
    [resetTracking, threshold]
  );

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const handleWindowEnd = (e: PointerEvent) => {
      if (activePointerRef.current === e.pointerId) {
        void finishPull(e.pointerId);
      }
    };
    const handleWindowBlur = () => {
      if (activePointerRef.current !== null) {
        void finishPull(activePointerRef.current);
      }
    };
    window.addEventListener("pointerup", handleWindowEnd);
    window.addEventListener("pointercancel", handleWindowEnd);
    window.addEventListener("blur", handleWindowBlur);
    return () => {
      window.removeEventListener("pointerup", handleWindowEnd);
      window.removeEventListener("pointercancel", handleWindowEnd);
      window.removeEventListener("blur", handleWindowBlur);
    };
  }, [finishPull]);

  const startPull = (clientY: number, pointerId: number) => {
    if (disabled || refreshing) return;
    const scroller = scrollRef.current;
    if (scroller && scroller.scrollTop > 0) return;
    startYRef.current = clientY;
    activePointerRef.current = pointerId;
    capturedRef.current = false;
  };

  const movePull = (clientY: number, pointerId: number) => {
    if (activePointerRef.current !== pointerId || startYRef.current === null) return;
    const scroller = scrollRef.current;
    if (scroller && scroller.scrollTop > 0 && !draggingRef.current) {
      resetTracking();
      return;
    }

    const rawDelta = clientY - startYRef.current;
    if (rawDelta <= PULL_REFRESH_DEADZONE) {
      if (draggingRef.current) {
        pullYRef.current = 0;
        setPullY(0);
      }
      return;
    }

    if (!draggingRef.current) {
      draggingRef.current = true;
      setDragging(true);
      try {
        scroller?.setPointerCapture(pointerId);
        capturedRef.current = true;
      } catch {
        // Fallback to window pointerup/pointercancel listeners
      }
    }

    const effectiveDelta = rawDelta - PULL_REFRESH_DEADZONE;
    const damped = maxPull * (1 - Math.exp(-effectiveDelta / (maxPull * 1.35)));
    if (damped >= threshold && !thresholdHapticRef.current) {
      thresholdHapticRef.current = true;
      triggerToneHaptic("impact-light");
    } else if (damped < threshold && thresholdHapticRef.current) {
      thresholdHapticRef.current = false;
    }
    pullYRef.current = damped;
    setPullY(damped);
  };

  const progress = Math.min(1, pullY / threshold);
  const statusText = refreshing ? labelLoading : pullY >= threshold ? labelRelease : labelPull;
  const preventSelection = dragging && pullY > PULL_REFRESH_DEADZONE;

  return (
    <div
      ref={scrollRef}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        startPull(e.clientY, e.pointerId);
      }}
      onPointerMove={(e) => movePull(e.clientY, e.pointerId)}
      onPointerUp={(e) => {
        void finishPull(e.pointerId);
      }}
      onPointerCancel={(e) => {
        void finishPull(e.pointerId);
      }}
      className={`tone-overscroll-contain tone-scrollbar relative overflow-y-auto ${
        preventSelection ? "select-none" : ""
      } ${className}`}
    >
      {/* Pull Indicator */}
      <motion.div
        animate={{ height: pullY }}
        transition={dragging || reduced ? { duration: 0 } : TONE_SPRING_GENTLE}
        className="flex w-full items-center justify-center overflow-hidden"
      >
        <div
          style={{
            opacity: refreshing ? 1 : Math.min(1, progress * 1.25),
            fontSize: "var(--tone-text-xs)",
          }}
          className="inline-flex items-center gap-2 text-[var(--tone-ink-muted)]"
        >
          {refreshing ? (
            <Loader2
              size={14}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="tone-spinner text-[var(--tone-ink)]"
            />
          ) : (
            <RefreshCw
              size={14}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              style={{
                transform: `rotate(${Math.round(progress * 180)}deg)`,
                transition: dragging ? "none" : "transform 160ms ease",
              }}
              className="text-[var(--tone-ink-secondary)]"
            />
          )}
          <span className="font-medium">{statusText}</span>
        </div>
      </motion.div>

      <div className="min-w-0">{children}</div>
    </div>
  );
}

/* --- 5.6 ToneDesktopTitlebar --- */

const DESKTOP_DRAG_REGION_STYLE = {
  WebkitAppRegion: "drag",
} as React.CSSProperties;

const DESKTOP_NO_DRAG_STYLE = {
  WebkitAppRegion: "no-drag",
} as React.CSSProperties;

export interface ToneDesktopTitlebarProps {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  left?: React.ReactNode;
  searchPlaceholder?: string;
  searchShortcut?: string;
  onSearchClick?: () => void;
  right?: React.ReactNode;
  platform?: "macos" | "windows" | "none";
  /** On macOS, reserve a clean native spacer (true, default) for Electron/Tauri traffic lights instead of painting simulated dots (false). */
  nativeTrafficLights?: boolean;
  onMinimize?: () => void;
  onMaximize?: () => void;
  onClose?: () => void;
  focused?: boolean;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneDesktopTitlebar({
  title,
  subtitle,
  left,
  searchPlaceholder,
  searchShortcut = "⌘K",
  onSearchClick,
  right,
  platform = "macos",
  nativeTrafficLights = true,
  onMinimize,
  onMaximize,
  onClose,
  focused = true,
  locale,
  className = "",
}: ToneDesktopTitlebarProps) {
  const contextLocale = useToneLocale();
  const isZh = (locale ?? contextLocale) === "zh";
  const insideGlass = React.useContext(ToneGlassSurfaceContext);

  return (
    <div
      data-window-focused={focused ? "true" : "false"}
      data-tauri-drag-region=""
      data-tone-surface={insideGlass ? "solid" : undefined}
      data-tone-glass-surface={!insideGlass ? "true" : undefined}
      style={{
        height: "var(--tone-titlebar-h)",
        color: "var(--tone-ink)",
        ...DESKTOP_DRAG_REGION_STYLE,
      }}
      className={[
        "tone-chrome-glass-bar flex w-full select-none items-center justify-between gap-3 border-b px-3",
        focused ? "opacity-100" : "opacity-75",
        className,
      ].join(" ")}
    >
      <ToneGlassSurfaceContext.Provider value={true}>
        {/* Left: Traffic Lights Spacer (or Simulated Dots) + Optional Nav + Title */}
        <div className="flex min-w-0 items-center gap-2">
          {platform === "macos" &&
            (nativeTrafficLights ? (
              <div
                style={{ width: "var(--tone-traffic-lights-w)", ...DESKTOP_NO_DRAG_STYLE }}
                className="h-full shrink-0"
                data-native-traffic-lights="true"
                aria-hidden="true"
              />
            ) : (
              <div
                style={{ width: "var(--tone-traffic-lights-w)", ...DESKTOP_NO_DRAG_STYLE }}
                className="flex shrink-0 items-center gap-2 pl-1"
                data-simulated-traffic-lights="true"
                aria-hidden="true"
              >
                <span
                  className="h-3 w-3 rounded-full border border-[var(--tone-border)]"
                  style={{
                    backgroundColor: focused ? "var(--tone-danger)" : "var(--tone-bg-muted)",
                  }}
                />
                <span
                  className="h-3 w-3 rounded-full border border-[var(--tone-border)]"
                  style={{
                    backgroundColor: focused ? "var(--tone-warning)" : "var(--tone-bg-muted)",
                  }}
                />
                <span
                  className="h-3 w-3 rounded-full border border-[var(--tone-border)]"
                  style={{
                    backgroundColor: focused ? "var(--tone-success)" : "var(--tone-bg-muted)",
                  }}
                />
              </div>
            ))}
          {left && (
            <div style={DESKTOP_NO_DRAG_STYLE} className="flex shrink-0 items-center gap-1">
              {left}
            </div>
          )}
          {title && (
            <div className="flex min-w-0 items-baseline gap-2">
              <span
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="truncate font-semibold text-[var(--tone-ink)]"
              >
                {title}
              </span>
              {subtitle && (
                <span
                  style={{ fontSize: "var(--tone-text-xs)" }}
                  className="hidden truncate text-[var(--tone-ink-faint)] sm:inline"
                >
                  {subtitle}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Center: Command Search Trigger */}
        {searchPlaceholder && (
          <button
            type="button"
            onClick={onSearchClick}
            style={{ fontSize: "var(--tone-text-xs)", ...DESKTOP_NO_DRAG_STYLE }}
            className="tone-focus tone-pressable flex h-[26px] w-full max-w-[300px] min-w-[120px] flex-1 cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 text-[var(--tone-ink-muted)] transition-colors hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
          >
            <span className="inline-flex min-w-0 items-center gap-1.5">
              <Search
                size={12}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                className="shrink-0 text-[var(--tone-ink-faint)]"
              />
              <span className="truncate">{searchPlaceholder}</span>
            </span>
            {searchShortcut && (
              <ToneKbd className="hidden sm:inline-flex">{searchShortcut}</ToneKbd>
            )}
          </button>
        )}

        {/* Right: Tools + Optional Windows Controls */}
        <div style={DESKTOP_NO_DRAG_STYLE} className="flex shrink-0 items-center gap-1.5">
          {right}
          {platform === "windows" && (
            <div className="ml-1 flex items-center border-l border-[var(--tone-border-subtle)] pl-1.5 text-[var(--tone-ink-muted)]">
              <button
                type="button"
                onClick={onMinimize}
                aria-label={isZh ? "最小化" : "Minimize"}
                className="tone-focus flex h-6 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <Minus size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
              <button
                type="button"
                onClick={onMaximize}
                aria-label={isZh ? "最大化" : "Maximize"}
                className="tone-focus flex h-6 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <Square size={10} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label={isZh ? "关闭" : "Close"}
                className="tone-focus flex h-6 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-colors hover:bg-[var(--tone-danger-solid)] hover:text-[var(--tone-ink-on-danger)]"
              >
                <X size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </div>
          )}
        </div>
      </ToneGlassSurfaceContext.Provider>
    </div>
  );
}

/* --- 5.7 ToneFloatingDock (iOS 26 / macOS Tahoe Liquid Glass Capsule Dock) --- */

export interface ToneFloatingDockItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  badge?: number | boolean;
  disabled?: boolean;
}

export interface ToneFloatingDockProps {
  items: ReadonlyArray<ToneFloatingDockItem>;
  activeId: string;
  onChange: (id: string) => void;
  searchable?: boolean;
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  searchPlaceholder?: string;
  variant?: "regular" | "clear";
  showLabels?: boolean;
  trailingAction?: React.ReactNode;
  ariaLabel?: string;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneFloatingDock({
  items,
  activeId,
  onChange,
  searchable = false,
  searchValue,
  onSearchChange,
  searchPlaceholder,
  variant = "regular",
  showLabels = true,
  trailingAction,
  ariaLabel,
  locale,
  className = "",
}: ToneFloatingDockProps) {
  const dockId = React.useId();
  const contextLocale = useToneLocale();
  const isZh = (locale ?? contextLocale) === "zh";
  const resolvedSearchPlaceholder = searchPlaceholder ?? (isZh ? "搜索..." : "Search...");
  const resolvedAriaLabel = ariaLabel ?? (isZh ? "悬浮导航栏" : "Floating navigation dock");
  const resolvedCloseSearchLabel = isZh ? "关闭搜索" : "Close search";
  const reduced = useReducedMotion();
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [internalQuery, setInternalQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const query = searchValue ?? internalQuery;
  const setQuery = (next: string) => {
    if (searchValue === undefined) setInternalQuery(next);
    onSearchChange?.(next);
  };

  React.useEffect(() => {
    if (searchOpen) {
      const id = window.requestAnimationFrame(() => inputRef.current?.focus());
      return () => window.cancelAnimationFrame(id);
    }
  }, [searchOpen]);

  const selectItem = React.useCallback(
    (id: string) => {
      if (id !== activeId) triggerToneHaptic("selection");
      onChange(id);
    },
    [activeId, onChange]
  );

  const handleTabListKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const enabledIndices = items
      .map((item, idx) => (item.disabled ? -1 : idx))
      .filter((idx) => idx >= 0);
    if (enabledIndices.length === 0) return;

    const currentIdx = items.findIndex((item) => item.id === activeId);
    const currentPos = Math.max(0, enabledIndices.indexOf(currentIdx));
    let targetIdx: number | null = null;

    if (e.key === "ArrowRight") {
      targetIdx = enabledIndices[(currentPos + 1) % enabledIndices.length];
    } else if (e.key === "ArrowLeft") {
      targetIdx = enabledIndices[(currentPos - 1 + enabledIndices.length) % enabledIndices.length];
    } else if (e.key === "Home") {
      targetIdx = enabledIndices[0];
    } else if (e.key === "End") {
      targetIdx = enabledIndices[enabledIndices.length - 1];
    }

    if (targetIdx !== null) {
      e.preventDefault();
      selectItem(items[targetIdx].id);
      tabRefs.current[targetIdx]?.focus();
    }
  };

  const firstEnabledIdx = items.findIndex((item) => !item.disabled);
  const hasActiveTab = items.some((item) => item.id === activeId && !item.disabled);

  return (
    <LayoutGroup id={dockId}>
      <div
        className={`relative z-[var(--tone-z-dock)] inline-flex max-w-full flex-wrap items-center gap-2 ${className}`}
      >
        <ToneGlass
          as="nav"
          variant={variant}
          rounded="pill"
          interactive
          aria-label={resolvedAriaLabel}
          className="inline-flex max-w-full items-center gap-1 p-1.5"
        >
          <div
            role="tablist"
            onKeyDown={handleTabListKeyDown}
            className="flex items-center gap-0.5"
          >
            {items.map((item, idx) => {
              const active = item.id === activeId;
              const isFocusable = active || (!hasActiveTab && idx === firstEnabledIdx);
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  tabIndex={item.disabled ? -1 : isFocusable ? 0 : -1}
                  disabled={item.disabled}
                  onClick={() => selectItem(item.id)}
                  className="tone-focus tone-tap-highlight-none relative inline-flex min-h-[38px] cursor-pointer items-center justify-center gap-1.5 rounded-[var(--tone-radius-pill)] px-3 py-1.5 transition-colors disabled:cursor-not-allowed disabled:opacity-40"
                  style={{
                    color: active ? "var(--tone-ink)" : "var(--tone-ink-muted)",
                    fontSize: "var(--tone-text-sm)",
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId={`${dockId}-lens`}
                      transition={reduced ? { duration: 0.1 } : TONE_SPRING_SNAPPY}
                      className="tone-glass-pill-active pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)]"
                    />
                  )}
                  <span className="relative z-10 flex shrink-0 items-center justify-center">
                    {item.icon}
                    {item.badge === true && (
                      <span
                        className="absolute -top-0.5 -right-1 h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: "var(--tone-accent)" }}
                        aria-hidden="true"
                      />
                    )}
                    {typeof item.badge === "number" && item.badge > 0 && (
                      <span
                        style={{
                          backgroundColor: "var(--tone-primary)",
                          color: "var(--tone-ink-on-primary)",
                          fontSize: "9px",
                        }}
                        className="tone-tabular absolute -top-1.5 -right-2 flex h-3.5 min-w-[14px] items-center justify-center rounded-full px-1 leading-none font-semibold"
                      >
                        {item.badge > 99 ? "99+" : item.badge}
                      </span>
                    )}
                  </span>
                  {showLabels && (
                    <span
                      className={`relative z-10 whitespace-nowrap ${active ? "font-semibold" : "font-medium"}`}
                    >
                      {item.label}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </ToneGlass>

        {/* Separate Morphing Search Capsule (iOS 26 Detached Liquid Pill Pattern) */}
        {searchable && (
          <motion.div
            layout={!reduced}
            transition={reduced ? { duration: 0.1 } : TONE_SPRING_TACTILE}
            className="inline-flex"
          >
            <ToneGlass
              variant={variant}
              rounded="pill"
              interactive
              className="inline-flex h-[50px] items-center p-1.5"
            >
              <AnimatePresence mode="wait" initial={false}>
                {searchOpen ? (
                  <motion.div
                    key="dock-search-open"
                    initial={reduced ? { opacity: 0 } : { opacity: 0, width: 38 }}
                    animate={reduced ? { opacity: 1 } : { opacity: 1, width: 196 }}
                    exit={reduced ? { opacity: 0 } : { opacity: 0, width: 38 }}
                    transition={reduced ? { duration: 0.1 } : TONE_SPRING_SNAPPY}
                    className="flex items-center gap-1.5 overflow-hidden px-2"
                  >
                    <Search
                      size={14}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      className="shrink-0 text-[var(--tone-ink-muted)]"
                    />
                    <input
                      ref={inputRef}
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.nativeEvent.isComposing || e.keyCode === 229) return;
                        if (e.key === "Escape") {
                          setQuery("");
                          setSearchOpen(false);
                        }
                      }}
                      placeholder={resolvedSearchPlaceholder}
                      className="w-full min-w-0 bg-transparent text-[16px] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)] sm:text-[length:var(--tone-text-sm)]"
                    />
                    <button
                      type="button"
                      aria-label={resolvedCloseSearchLabel}
                      onClick={() => {
                        setQuery("");
                        setSearchOpen(false);
                      }}
                      className="tone-focus tone-pressable inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                    >
                      <X size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </button>
                  </motion.div>
                ) : (
                  <motion.button
                    key="dock-search-btn"
                    type="button"
                    aria-label={resolvedSearchPlaceholder}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.12 }}
                    onClick={() => setSearchOpen(true)}
                    className="tone-focus tone-pressable inline-flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
                  >
                    <Search size={16} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </motion.button>
                )}
              </AnimatePresence>
            </ToneGlass>
          </motion.div>
        )}

        {trailingAction}
      </div>
    </LayoutGroup>
  );
}

/* Re-export lightweight helper icons used across AI/composite widgets */
export { GitCompareArrows as ToneIconDiff, Keyboard as ToneIconShortcuts };

/* ==========================================================================
 * 6. Standard Page Layout Shells (v11.0)
 *    ToneAppShell, TonePageHeader, ToneSettingsSection
 * ========================================================================== */

/* --- 6.1 ToneAppShell --- */

const SHELL_CONTAINER_VARS: Record<"sm" | "md" | "lg" | "xl", string> = {
  sm: "var(--tone-container-sm)",
  md: "var(--tone-container-md)",
  lg: "var(--tone-container-lg)",
  xl: "var(--tone-container-xl)",
};

export interface ToneAppShellProps {
  /** Optional desktop sidebar slot (e.g. `<ToneSidebarNav />`). Hidden on `< 768px`. */
  sidebar?: React.ReactNode;
  /** Optional desktop sidebar header slot */
  sidebarHeader?: React.ReactNode;
  /** Optional desktop sidebar footer slot */
  sidebarFooter?: React.ReactNode;
  /** Desktop sidebar width in px (default 240; 64 when `sidebarCollapsed`) */
  sidebarWidth?: number;
  /** Render desktop sidebar in compact icon-rail width */
  sidebarCollapsed?: boolean;
  /** Desktop header content wrapped inside sticky `ToneScrollHeader` */
  header?: React.ReactNode;
  /** Mobile `< 768px` title rendered via `ToneMobileHeader` (falls back to `header` if omitted) */
  mobileTitle?: React.ReactNode;
  /** Mobile `< 768px` subtitle rendered via `ToneMobileHeader` */
  mobileSubtitle?: React.ReactNode;
  /** Mobile `< 768px` header left slot */
  mobileHeaderLeft?: React.ReactNode;
  /** Mobile `< 768px` header right slot */
  mobileHeaderRight?: React.ReactNode;
  /** Mobile `< 768px` header back button handler */
  onMobileBack?: () => void;
  /** Optional mobile `< 768px` bottom tab bar items */
  mobileTabs?: ReadonlyArray<ToneBottomTabItem>;
  /** Active mobile tab id */
  activeMobileTabId?: string;
  /** Mobile tab selection handler */
  onMobileTabChange?: (id: string) => void;
  /** Mobile bottom tab bar style (default `"floating"`) */
  mobileTabVariant?: "floating" | "bar";
  /** Main content container max-width constraint (default `"xl"` via `--tone-container-xl`) */
  maxWidth?: "sm" | "md" | "lg" | "xl" | "full";
  /** Apply default page padding tokens to the main content well (default `true`) */
  padded?: boolean;
  /** Force mobile or desktop viewport mode (useful for embedded previews) */
  forceMobile?: boolean;
  /** Use an internal scrollable flex container instead of full-page `min-h-dvh` */
  contained?: boolean;
  locale?: "zh" | "en";
  className?: string;
  mainClassName?: string;
  children: React.ReactNode;
}

export function ToneAppShell({
  sidebar,
  sidebarHeader,
  sidebarFooter,
  sidebarWidth = 240,
  sidebarCollapsed = false,
  header,
  mobileTitle,
  mobileSubtitle,
  mobileHeaderLeft,
  mobileHeaderRight,
  onMobileBack,
  mobileTabs,
  activeMobileTabId,
  onMobileTabChange,
  mobileTabVariant = "floating",
  maxWidth = "xl",
  padded = true,
  forceMobile,
  contained = false,
  locale,
  className = "",
  mainClassName = "",
  children,
}: ToneAppShellProps) {
  const isMobileViewport = useToneIsMobile(768);
  const isMobile = forceMobile ?? isMobileViewport;
  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const hasSidebar = Boolean(sidebar || sidebarHeader || sidebarFooter);
  const hasMobileTabs = Boolean(mobileTabs && mobileTabs.length > 0 && onMobileTabChange);
  const resolvedSidebarW = sidebarCollapsed ? 64 : sidebarWidth;
  const showDesktopSidebar = hasSidebar && forceMobile !== true;
  const showMobileBar = hasMobileTabs && forceMobile !== false;

  const desktopHeaderNode = header ? (
    <ToneScrollHeader scrollTargetRef={contained ? scrollRef : undefined}>
      {header}
    </ToneScrollHeader>
  ) : null;

  const mobileHeaderNode =
    mobileTitle !== undefined ? (
      <ToneMobileHeader
        title={mobileTitle}
        subtitle={mobileSubtitle}
        left={mobileHeaderLeft}
        right={mobileHeaderRight}
        onBack={onMobileBack}
        sticky
        safeTop={!contained}
        locale={locale}
      />
    ) : (
      desktopHeaderNode
    );

  return (
    <div
      data-tone-viewport={isMobile ? "mobile" : "desktop"}
      style={{
        backgroundColor: "var(--tone-bg)",
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
      }}
      className={[
        "flex w-full min-w-0 overflow-x-clip",
        contained ? "relative h-full overflow-hidden" : "min-h-dvh",
        className,
      ].join(" ")}
    >
      {showDesktopSidebar && (
        <aside
          style={{
            width: resolvedSidebarW,
            backgroundColor: "var(--tone-bg-sidebar)",
          }}
          className={[
            forceMobile === false ? "flex" : "hidden md:flex",
            contained ? "h-full" : "sticky top-0 h-dvh",
            "z-[var(--tone-z-sticky)] shrink-0 flex-col border-r border-[var(--tone-border)] transition-[width] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]",
          ].join(" ")}
        >
          {sidebarHeader && (
            <div
              style={{ padding: "var(--tone-space-3)" }}
              className="shrink-0 border-b border-[var(--tone-border-subtle)]"
            >
              {sidebarHeader}
            </div>
          )}
          <div
            style={{ padding: "var(--tone-space-3)" }}
            className="tone-scrollbar min-h-0 flex-1 overflow-y-auto"
          >
            {sidebar}
          </div>
          {sidebarFooter && (
            <div
              style={{ padding: "var(--tone-space-3)" }}
              className="shrink-0 border-t border-[var(--tone-border-subtle)]"
            >
              {sidebarFooter}
            </div>
          )}
        </aside>
      )}

      <div
        ref={scrollRef}
        className={[
          "tone-scrollbar relative flex min-w-0 flex-1 flex-col",
          contained ? "min-h-0 overflow-y-auto" : "min-h-dvh",
        ].join(" ")}
      >
        {forceMobile === true ? (
          mobileHeaderNode
        ) : forceMobile === false ? (
          desktopHeaderNode
        ) : (
          <>
            {mobileTitle !== undefined && <div className="md:hidden">{mobileHeaderNode}</div>}
            {desktopHeaderNode && (
              <div className={mobileTitle !== undefined ? "hidden md:block" : undefined}>
                {desktopHeaderNode}
              </div>
            )}
          </>
        )}

        <main
          style={{
            maxWidth: maxWidth === "full" ? undefined : SHELL_CONTAINER_VARS[maxWidth],
            paddingInline: padded ? "var(--tone-page-px)" : undefined,
            paddingTop: padded ? "var(--tone-space-6)" : undefined,
          }}
          className={[
            "mx-auto w-full min-w-0 flex-1",
            padded
              ? showMobileBar
                ? forceMobile === true
                  ? "pb-24"
                  : "pb-24 md:pb-[var(--tone-space-6)]"
                : "pb-[var(--tone-space-6)]"
              : "",
            mainClassName,
          ].join(" ")}
        >
          {children}
        </main>

        {showMobileBar && mobileTabs && onMobileTabChange && (
          <ToneBottomTabBar
            items={mobileTabs}
            activeId={activeMobileTabId ?? mobileTabs[0]?.id ?? ""}
            onChange={onMobileTabChange}
            variant={mobileTabVariant}
            position={contained ? "sticky" : "fixed"}
            locale={locale}
            className={forceMobile === true ? "" : "md:hidden"}
          />
        )}
      </div>
    </div>
  );
}

/* --- 6.2 TonePageHeader --- */

export interface TonePageHeaderProps {
  /** Optional breadcrumb navigation (e.g. `<ToneBreadcrumb items={...} />`) */
  breadcrumb?: React.ReactNode;
  /** Primary page heading styled with `.tone-display-heading` */
  title: React.ReactNode;
  /** Optional concise status indicator or badge rendered next to the title */
  status?: React.ReactNode;
  /** Optional concise business metadata (counts, environment, timestamps) */
  meta?: React.ReactNode;
  /** Responsive action bar aligned right on desktop and wrapped cleanly on mobile */
  actions?: React.ReactNode;
  /** Render a hairline bottom border below the header (default `true`) */
  bordered?: boolean;
  className?: string;
}

export function TonePageHeader({
  breadcrumb,
  title,
  status,
  meta,
  actions,
  bordered = true,
  className = "",
}: TonePageHeaderProps) {
  return (
    <div
      style={{
        gap: "var(--tone-space-2)",
        paddingBottom: bordered ? "var(--tone-space-5)" : undefined,
      }}
      className={[
        "flex flex-col",
        bordered ? "border-b border-[var(--tone-border)]" : "",
        className,
      ].join(" ")}
    >
      {breadcrumb && <div className="min-w-0">{breadcrumb}</div>}

      <div
        style={{ gap: "var(--tone-space-3)" }}
        className="flex flex-col sm:flex-row sm:items-start sm:justify-between"
      >
        <div style={{ gap: "var(--tone-space-1)" }} className="flex min-w-0 flex-1 flex-col">
          <div style={{ gap: "var(--tone-gap-inline)" }} className="flex flex-wrap items-center">
            <h1
              style={{ fontSize: "var(--tone-text-2xl)" }}
              className="tone-display-heading min-w-0 text-[var(--tone-ink)]"
            >
              {title}
            </h1>
            {status && <span className="shrink-0">{status}</span>}
          </div>
          {meta && (
            <div
              style={{ fontSize: "var(--tone-text-sm)", gap: "var(--tone-space-3)" }}
              className="tone-tabular flex flex-wrap items-center text-[var(--tone-ink-muted)]"
            >
              {meta}
            </div>
          )}
        </div>

        {actions && (
          <div
            style={{ gap: "var(--tone-space-2)" }}
            className="flex shrink-0 flex-wrap items-center"
          >
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}

/* --- 6.3 ToneSettingsSection --- */

export interface ToneSettingsSectionProps {
  /** Group heading rendered on the left column (desktop) or top (mobile) */
  title: React.ReactNode;
  /** Optional concise operational hint or policy summary */
  hint?: React.ReactNode;
  /** Optional status pill or metadata next to the section title */
  status?: React.ReactNode;
  /** Optional footer bar inside the card surface (e.g. save action + updated time) */
  footer?: React.ReactNode;
  /** Wrap children in the default `.tone-card` surface (default `true`) */
  surface?: boolean;
  /** Render a top hairline divider above the section (default `false`) */
  bordered?: boolean;
  className?: string;
  contentClassName?: string;
  children: React.ReactNode;
}

export function ToneSettingsSection({
  title,
  hint,
  status,
  footer,
  surface = true,
  bordered = false,
  className = "",
  contentClassName = "",
  children,
}: ToneSettingsSectionProps) {
  return (
    <section
      style={{
        paddingTop: bordered ? "var(--tone-gap-section)" : undefined,
      }}
      className={[
        "grid grid-cols-1 gap-[var(--tone-space-4)] md:grid-cols-12 md:gap-[var(--tone-gap-section)]",
        bordered ? "border-t border-[var(--tone-border)]" : "",
        className,
      ].join(" ")}
    >
      <div className="min-w-0 space-y-[var(--tone-space-1-5)] md:col-span-4">
        <div style={{ gap: "var(--tone-gap-inline)" }} className="flex flex-wrap items-center">
          <h2
            style={{ fontSize: "var(--tone-text-base)" }}
            className="font-semibold tracking-[-0.015em] text-[var(--tone-ink)]"
          >
            {title}
          </h2>
          {status && <span className="shrink-0">{status}</span>}
        </div>
        {hint && (
          <p
            style={{ fontSize: "var(--tone-text-xs)" }}
            className="tone-wrap-phrase leading-relaxed text-[var(--tone-ink-muted)]"
          >
            {hint}
          </p>
        )}
      </div>

      <div className="min-w-0 md:col-span-8">
        {surface ? (
          <div className="tone-card overflow-hidden">
            <div style={{ padding: "var(--tone-card-p)" }} className={contentClassName}>
              {children}
            </div>
            {footer && (
              <div
                style={{
                  paddingInline: "var(--tone-card-p)",
                  paddingBlock: "var(--tone-space-3)",
                  gap: "var(--tone-space-3)",
                }}
                className="flex flex-wrap items-center justify-between border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]"
              >
                {footer}
              </div>
            )}
          </div>
        ) : (
          <div className={contentClassName}>{children}</div>
        )}
      </div>
    </section>
  );
}

/* ==========================================================================
 * Tone UI v12.0 — Fluid Single-Surface Interactions
 *   ToneFluidTray, ToneDynamicPill, ToneSelectionToolbar
 * ========================================================================== */

const useFluidLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

/* --- 1. ToneFluidTray (Family-style Single-Surface Height-Morphing Tray) --- */

export type ToneFluidTraySurface = "glass" | "solid";
export type ToneFluidTrayPlacement = "bottom" | "center" | "inline";

export interface ToneFluidTrayProps {
  /** Controls visibility of the tray */
  open: boolean;
  /** Called when the user dismisses via Escape, close button, or backdrop */
  onOpenChange?: (open: boolean) => void;
  /** Active view identifier; changing it smoothly morphs container height & cross-slides content */
  viewKey: string;
  /** Optional header title rendered alongside back/close controls */
  title?: React.ReactNode;
  /** Optional concise subtitle below the title */
  subtitle?: React.ReactNode;
  /** When provided, displays a precision back button in the header */
  onBack?: () => void;
  /** Accessible label for the back button */
  backLabel?: string;
  /** Liquid Glass floating chrome or pure neutral solid card (default `"glass"`) */
  surface?: ToneFluidTraySurface;
  /** Floating bottom tray (default), centered modal tray, or in-flow inline morphing surface */
  placement?: ToneFluidTrayPlacement;
  /** Maximum tray width in px (default 420 for floating placements) */
  maxWidth?: number;
  /** Show top-right close button when `onOpenChange` is supplied (default `true` for floating) */
  showClose?: boolean;
  /** Close when clicking backdrop in floating placements (default `true`) */
  closeOnBackdrop?: boolean;
  locale?: "zh" | "en";
  className?: string;
  contentClassName?: string;
  children: React.ReactNode;
}

export function ToneFluidTray({
  open,
  onOpenChange,
  viewKey,
  title,
  subtitle,
  onBack,
  backLabel,
  surface = "glass",
  placement = "bottom",
  maxWidth = 420,
  showClose,
  closeOnBackdrop = true,
  locale,
  className = "",
  contentClassName = "",
  children,
}: ToneFluidTrayProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";
  const reduced = useReducedMotion();
  const insideGlass = React.useContext(ToneGlassSurfaceContext);

  const effectiveSurface: ToneFluidTraySurface = insideGlass ? "solid" : surface;
  const isFloating = placement !== "inline";
  const shouldShowClose = showClose ?? (isFloating && Boolean(onOpenChange));

  const measureRef = React.useRef<HTMLDivElement | null>(null);
  const [measuredHeight, setMeasuredHeight] = React.useState<number | null>(null);
  const hasMeasuredRef = React.useRef(false);

  const prevViewKeyRef = React.useRef(viewKey);
  const directionRef = React.useRef<1 | -1>(1);
  const [navDirection, setNavDirection] = React.useState<1 | -1>(1);

  React.useEffect(() => {
    if (prevViewKeyRef.current !== viewKey) {
      prevViewKeyRef.current = viewKey;
      setNavDirection(directionRef.current);
      directionRef.current = 1;
      if (open) {
        triggerToneHaptic("selection");
        triggerToneSound("pop");
      }
    }
  }, [viewKey, open]);

  useFluidLayoutEffect(() => {
    if (!open) {
      hasMeasuredRef.current = false;
      setMeasuredHeight(null);
      return;
    }
    const el = measureRef.current;
    if (!el) return;

    const syncHeight = () => {
      const next = Math.ceil(el.getBoundingClientRect().height);
      if (next > 0) {
        setMeasuredHeight(next);
        hasMeasuredRef.current = true;
      }
    };

    syncHeight();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => syncHeight());
    ro.observe(el);
    return () => ro.disconnect();
  }, [open, viewKey]);

  React.useEffect(() => {
    if (!open || !onOpenChange) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        triggerToneSound("tick");
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const handleBack = React.useCallback(() => {
    directionRef.current = -1;
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    onBack?.();
  }, [onBack]);

  const handleClose = React.useCallback(() => {
    triggerToneSound("tick");
    onOpenChange?.(false);
  }, [onOpenChange]);

  const hasHeader = Boolean(title || subtitle || onBack || shouldShowClose);

  const innerBody = (
    <ToneGlassSurfaceContext.Provider value={effectiveSurface === "glass" || insideGlass}>
      <motion.div
        animate={measuredHeight !== null ? { height: measuredHeight } : undefined}
        initial={false}
        transition={
          reduced || !hasMeasuredRef.current
            ? { duration: 0.08, ease: TONE_EASE_OUT }
            : TONE_SPRING_FLUID
        }
        className="overflow-hidden"
      >
        <div ref={measureRef} className={toneCn("p-5", contentClassName)}>
          {hasHeader && (
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2">
                {onBack && (
                  <button
                    type="button"
                    onClick={handleBack}
                    aria-label={backLabel ?? (isZh ? "返回" : "Back")}
                    className="tone-focus tone-tactile-bevel inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                  >
                    <ChevronLeft size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </button>
                )}
                {(title || subtitle) && (
                  <div className="min-w-0">
                    {title && (
                      <h3
                        style={{ fontSize: "var(--tone-text-base)" }}
                        className="truncate font-semibold tracking-[-0.015em] text-[var(--tone-ink)]"
                      >
                        {title}
                      </h3>
                    )}
                    {subtitle && (
                      <p
                        style={{ fontSize: "var(--tone-text-xs)" }}
                        className="mt-0.5 truncate text-[var(--tone-ink-muted)]"
                      >
                        {subtitle}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {shouldShowClose && (
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label={isZh ? "关闭" : "Close"}
                  className="tone-focus inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                >
                  <X size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </button>
              )}
            </div>
          )}

          <div className="relative">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={viewKey}
                initial={
                  reduced
                    ? { opacity: 0 }
                    : { opacity: 0, x: navDirection * 14, filter: "blur(2px)" }
                }
                animate={reduced ? { opacity: 1 } : { opacity: 1, x: 0, filter: "blur(0px)" }}
                exit={
                  reduced
                    ? { opacity: 0 }
                    : {
                        opacity: 0,
                        x: navDirection * -12,
                        filter: "blur(2px)",
                        transition: { duration: 0.12, ease: TONE_EASE_OUT },
                      }
                }
                transition={reduced ? { duration: 0.1 } : { duration: 0.2, ease: TONE_EASE_OUT }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </ToneGlassSurfaceContext.Provider>
  );

  const surfaceShell =
    effectiveSurface === "glass" ? (
      <ToneGlass
        variant="elevated"
        rounded="2xl"
        interactive={false}
        className={toneCn("w-full overflow-hidden", className)}
      >
        {innerBody}
      </ToneGlass>
    ) : (
      <div
        data-tone-surface="solid"
        className={toneCn(
          "tone-card w-full overflow-hidden rounded-[var(--tone-radius-2xl)] shadow-[var(--tone-shadow-lg)]",
          className
        )}
      >
        {innerBody}
      </div>
    );

  if (!isFloating) {
    return (
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              reduced
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    scale: 0.98,
                    y: 6,
                    transition: { duration: 0.14, ease: TONE_EASE_OUT },
                  }
            }
            transition={reduced ? { duration: 0.1 } : TONE_SPRING_FLUID}
            className="w-full"
          >
            {surfaceShell}
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          className={toneCn(
            "fixed inset-0 z-[var(--tone-z-modal)] flex justify-center px-4",
            placement === "center"
              ? "items-center"
              : "items-end pb-[max(16px,env(safe-area-inset-bottom))]"
          )}
        >
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: TONE_EASE_OUT }}
            onClick={() => {
              if (closeOnBackdrop) handleClose();
            }}
            className="fixed inset-0 bg-[var(--tone-scrim)]"
          />
          <motion.div
            style={{ maxWidth }}
            initial={
              reduced
                ? { opacity: 0 }
                : placement === "center"
                  ? { opacity: 0, scale: 0.96, y: 8 }
                  : { opacity: 0, y: 24, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduced
                ? { opacity: 0 }
                : placement === "center"
                  ? {
                      opacity: 0,
                      scale: 0.96,
                      y: 6,
                      transition: { duration: 0.13, ease: TONE_EASE_OUT },
                    }
                  : {
                      opacity: 0,
                      y: 20,
                      scale: 0.98,
                      transition: { duration: 0.14, ease: TONE_EASE_OUT },
                    }
            }
            transition={reduced ? { duration: 0.12 } : TONE_SPRING_FLUID}
            className="relative z-10 w-full"
          >
            {surfaceShell}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* --- 2. ToneDynamicPill (Dynamic Island-style Morphing Liquid Glass Capsule) --- */

export type ToneDynamicPillStatus = "idle" | "loading" | "success" | "error";
export type ToneDynamicPillPosition = "top" | "bottom" | "inline";

export interface ToneDynamicPillProps {
  /** Operational state reflected by the leading glyph and micro-acoustic cue */
  status: ToneDynamicPillStatus;
  /** Compact primary label shown in the capsule bar */
  label: React.ReactNode;
  /** Optional concise secondary metadata or metric shown inline or in expanded view */
  detail?: React.ReactNode;
  /** Optional custom icon for `idle` status */
  icon?: React.ReactNode;
  /** Controlled expanded state */
  expanded?: boolean;
  /** Uncontrolled initial expanded state */
  defaultExpanded?: boolean;
  /** Called when the user toggles expanded detail panel */
  onExpandedChange?: (expanded: boolean) => void;
  /** Rich detail surface revealed seamlessly when expanded */
  expandedContent?: React.ReactNode;
  /** Optional compact trailing action inside the capsule */
  action?: React.ReactNode;
  /** Anchoring mode: `"inline"` (default), viewport `"top"`, or viewport `"bottom"` */
  position?: ToneDynamicPillPosition;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneDynamicPill({
  status,
  label,
  detail,
  icon,
  expanded: controlledExpanded,
  defaultExpanded = false,
  onExpandedChange,
  expandedContent,
  action,
  position = "inline",
  locale,
  className = "",
}: ToneDynamicPillProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";
  const reduced = useReducedMotion();

  const [uncontrolledExpanded, setUncontrolledExpanded] = React.useState(defaultExpanded);
  const isExpanded = controlledExpanded ?? uncontrolledExpanded;
  const canExpand = Boolean(expandedContent || detail);

  const setExpanded = React.useCallback(
    (next: boolean) => {
      if (controlledExpanded === undefined) {
        setUncontrolledExpanded(next);
      }
      onExpandedChange?.(next);
    },
    [controlledExpanded, onExpandedChange]
  );

  const prevStatusRef = React.useRef<ToneDynamicPillStatus>(status);
  React.useEffect(() => {
    if (prevStatusRef.current === status) return;
    prevStatusRef.current = status;
    if (status === "loading") {
      triggerToneHaptic("selection");
      triggerToneSound("tick");
    } else if (status === "success") {
      triggerToneHaptic("success");
      triggerToneSound("confirm");
    } else if (status === "error") {
      triggerToneHaptic("error");
      triggerToneSound("error");
    } else {
      triggerToneSound("pop");
    }
  }, [status]);

  React.useEffect(() => {
    if (!isExpanded) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setExpanded(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isExpanded, setExpanded]);

  const statusGlyph = (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={status}
        initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.72 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.72 }}
        transition={reduced ? { duration: 0.08 } : TONE_SPRING_SNAPPY}
        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
      >
        {status === "loading" ? (
          <Loader2
            size={14}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className="tone-spinner text-[var(--tone-accent)]"
          />
        ) : status === "success" ? (
          <span className="inline-flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[var(--tone-success-soft)] text-[var(--tone-success)]">
            <Check size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </span>
        ) : status === "error" ? (
          <span className="inline-flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[var(--tone-danger-soft)] text-[var(--tone-danger)]">
            <AlertCircle size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </span>
        ) : icon ? (
          <span className="text-[var(--tone-ink-secondary)]">{icon}</span>
        ) : (
          <span className="h-2 w-2 rounded-full bg-[var(--tone-ink-muted)]" />
        )}
      </motion.span>
    </AnimatePresence>
  );

  const toggleExpand = () => {
    if (!canExpand) return;
    triggerToneHaptic("selection");
    triggerToneSound("pop");
    setExpanded(!isExpanded);
  };

  const pillNode = (
    <motion.div
      layout={!reduced}
      transition={reduced ? { duration: 0.1 } : TONE_SPRING_FLUID}
      style={{ borderRadius: isExpanded ? "var(--tone-radius-2xl)" : "var(--tone-radius-pill)" }}
      className={toneCn(
        "inline-block max-w-full",
        isExpanded ? "w-full max-w-[380px]" : "w-fit",
        className
      )}
    >
      <ToneGlass
        variant="elevated"
        rounded={isExpanded ? "2xl" : "pill"}
        interactive
        className="overflow-hidden"
      >
        <div
          role="status"
          aria-live="polite"
          className={toneCn("flex items-center gap-2.5", isExpanded ? "px-4 py-3" : "px-3.5 py-2")}
        >
          <button
            type="button"
            disabled={!canExpand}
            aria-expanded={canExpand ? isExpanded : undefined}
            aria-label={
              canExpand
                ? isExpanded
                  ? isZh
                    ? "收起状态详情"
                    : "Collapse status details"
                  : isZh
                    ? "展开状态详情"
                    : "Expand status details"
                : undefined
            }
            onClick={toggleExpand}
            className={toneCn(
              "tone-focus flex min-w-0 flex-1 items-center gap-2 text-left",
              canExpand ? "cursor-pointer" : "cursor-default"
            )}
          >
            {statusGlyph}
            <span
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="truncate font-medium tracking-[-0.01em] text-[var(--tone-ink)]"
            >
              {label}
            </span>
            {detail && !isExpanded && (
              <span
                style={{ fontSize: "var(--tone-text-xs)" }}
                className="tone-tabular hidden truncate text-[var(--tone-ink-muted)] sm:inline"
              >
                {detail}
              </span>
            )}
            {canExpand && (
              <ChevronDown
                size={13}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                className={toneCn(
                  "ml-auto shrink-0 text-[var(--tone-ink-faint)] transition-transform duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]",
                  isExpanded && "rotate-180"
                )}
              />
            )}
          </button>

          {action && (
            <div className="shrink-0" onClick={(e) => e.stopPropagation()}>
              {action}
            </div>
          )}
        </div>

        <AnimatePresence initial={false}>
          {isExpanded && canExpand && (
            <motion.div
              key="expanded-body"
              initial={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={
                reduced
                  ? { opacity: 0 }
                  : { opacity: 0, height: 0, transition: { duration: 0.14, ease: TONE_EASE_OUT } }
              }
              transition={reduced ? { duration: 0.1 } : TONE_SPRING_FLUID}
              className="overflow-hidden"
            >
              <div className="border-t border-[var(--tone-border-subtle)] px-4 pt-3 pb-3.5">
                {detail && (
                  <div
                    style={{ fontSize: "var(--tone-text-xs)" }}
                    className="tone-tabular mb-2 text-[var(--tone-ink-muted)]"
                  >
                    {detail}
                  </div>
                )}
                {expandedContent && (
                  <div
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="text-[var(--tone-ink-secondary)]"
                  >
                    {expandedContent}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </ToneGlass>
    </motion.div>
  );

  if (position === "inline") {
    return pillNode;
  }

  return (
    <div
      className={toneCn(
        "pointer-events-none fixed inset-x-0 z-[var(--tone-z-toast)] flex justify-center px-4",
        position === "top"
          ? "top-[max(14px,env(safe-area-inset-top))]"
          : "bottom-[max(16px,env(safe-area-inset-bottom))]"
      )}
    >
      <div className="pointer-events-auto">{pillNode}</div>
    </div>
  );
}

/* --- 3. ToneSelectionToolbar (Viewport-Clamped Liquid Glass Text Selection Bar) --- */

export interface ToneSelectionAction {
  id: string;
  label: string;
  icon?: React.ReactNode;
  shortcut?: string;
  dividerBefore?: boolean;
  destructive?: boolean;
  disabled?: boolean;
  onSelect?: (selectedText: string) => void;
}

export interface ToneSelectionToolbarProps {
  /** Optional external container ref to monitor; if omitted, wrap selectable content as `children` */
  containerRef?: React.RefObject<HTMLElement | null>;
  /** Action buttons rendered inside the floating Liquid Glass capsule */
  actions: ReadonlyArray<ToneSelectionAction>;
  /** Unified action callback receiving `(actionId, selectedText)` */
  onAction?: (actionId: string, selectedText: string) => void;
  /** Minimum trimmed character length before revealing the toolbar (default 1) */
  minLength?: number;
  /** Vertical gap in px between selection rect and toolbar (default 10) */
  offset?: number;
  /** Disable selection tracking */
  disabled?: boolean;
  /** Clear DOM text selection after clicking an action (default `false`) */
  clearOnAction?: boolean;
  locale?: "zh" | "en";
  className?: string;
  children?: React.ReactNode;
}

interface SelectionCoords {
  left: number;
  top: number;
  placement: "top" | "bottom";
  text: string;
}

export function ToneSelectionToolbar({
  containerRef,
  actions,
  onAction,
  minLength = 1,
  offset = 10,
  disabled = false,
  clearOnAction = false,
  locale,
  className = "",
  children,
}: ToneSelectionToolbarProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";
  const reduced = useReducedMotion();

  const internalRef = React.useRef<HTMLDivElement | null>(null);
  const toolbarRef = React.useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = React.useState<SelectionCoords | null>(null);

  const computeSelection = React.useCallback(() => {
    if (disabled || typeof window === "undefined") {
      setCoords(null);
      return;
    }
    const host = containerRef?.current ?? internalRef.current;
    if (!host) {
      setCoords(null);
      return;
    }
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) {
      setCoords(null);
      return;
    }

    const anchor = sel.anchorNode;
    const focus = sel.focusNode;
    if (!anchor || !focus || !host.contains(anchor) || !host.contains(focus)) {
      setCoords(null);
      return;
    }

    const text = sel.toString().trim();
    if (text.length < minLength) {
      setCoords(null);
      return;
    }

    const range = sel.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) {
      setCoords(null);
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const barW =
      toolbarRef.current?.offsetWidth ?? Math.min(vw - 24, Math.max(180, actions.length * 78));
    const barH = toolbarRef.current?.offsetHeight ?? 40;
    const pad = 12;

    const idealLeft = rect.left + rect.width / 2 - barW / 2;
    const clampedLeft = Math.max(pad, Math.min(vw - barW - pad, idealLeft));

    const fitsAbove = rect.top - barH - offset >= pad;
    const placement: "top" | "bottom" = fitsAbove ? "top" : "bottom";
    const rawTop = fitsAbove ? rect.top - barH - offset : rect.bottom + offset;
    const clampedTop = Math.max(pad, Math.min(vh - barH - pad, rawTop));

    setCoords({ left: Math.round(clampedLeft), top: Math.round(clampedTop), placement, text });
  }, [disabled, containerRef, minLength, offset, actions.length]);

  React.useEffect(() => {
    if (disabled || typeof document === "undefined") {
      setCoords(null);
      return;
    }

    let rafId = 0;
    const schedule = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeSelection);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setCoords(null);
      }
    };

    document.addEventListener("selectionchange", schedule);
    document.addEventListener("mouseup", schedule);
    document.addEventListener("keyup", schedule);
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("scroll", schedule, { capture: true, passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("selectionchange", schedule);
      document.removeEventListener("mouseup", schedule);
      document.removeEventListener("keyup", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule, true);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [disabled, computeSelection]);

  // Re-clamp once the actual toolbar element measures its exact pixel width
  useFluidLayoutEffect(() => {
    if (!coords || !toolbarRef.current || typeof window === "undefined") return;
    const barW = toolbarRef.current.offsetWidth;
    if (barW <= 0) return;
    const vw = window.innerWidth;
    const pad = 12;
    const maxLeft = Math.max(pad, vw - barW - pad);
    if (coords.left > maxLeft) {
      setCoords((prev) => (prev ? { ...prev, left: Math.round(maxLeft) } : prev));
    }
  }, [coords?.text, coords?.left]);

  const floatingBar = (
    <AnimatePresence>
      {coords && (
        <motion.div
          ref={toolbarRef}
          role="toolbar"
          aria-label={isZh ? "文本选区快捷操作" : "Text selection actions"}
          style={{
            position: "fixed",
            left: coords.left,
            top: coords.top,
          }}
          initial={
            reduced
              ? { opacity: 0 }
              : { opacity: 0, y: coords.placement === "top" ? 5 : -5, scale: 0.96 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            reduced
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  y: coords.placement === "top" ? 4 : -4,
                  scale: 0.96,
                  transition: { duration: 0.11, ease: TONE_EASE_OUT },
                }
          }
          transition={reduced ? { duration: 0.08 } : TONE_SPRING_SNAPPY}
          onMouseDown={(e) => {
            // Keep browser text selection alive until action fires
            e.preventDefault();
          }}
          className="z-[var(--tone-z-popover)]"
        >
          <ToneGlass
            variant="elevated"
            rounded="pill"
            interactive
            className="flex items-center gap-0.5 px-1.5 py-1"
          >
            {actions.map((action) => (
              <React.Fragment key={action.id}>
                {action.dividerBefore && (
                  <span aria-hidden="true" className="mx-0.5 h-4 w-px bg-[var(--tone-border)]" />
                )}
                <button
                  type="button"
                  disabled={action.disabled}
                  onClick={() => {
                    if (action.disabled) return;
                    triggerToneHaptic("selection");
                    triggerToneSound("tick");
                    action.onSelect?.(coords.text);
                    onAction?.(action.id, coords.text);
                    if (clearOnAction && typeof window !== "undefined") {
                      window.getSelection()?.removeAllRanges();
                      setCoords(null);
                    }
                  }}
                  style={{ fontSize: "var(--tone-text-xs)" }}
                  className={toneCn(
                    "tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full px-2.5 font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                    action.destructive
                      ? "text-[var(--tone-danger)] hover:bg-[var(--tone-danger-soft)]"
                      : "text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]",
                    action.disabled && "cursor-not-allowed opacity-45"
                  )}
                >
                  {action.icon && <span className="shrink-0">{action.icon}</span>}
                  <span>{action.label}</span>
                  {action.shortcut && (
                    <span className="ml-0.5 font-mono text-[10px] text-[var(--tone-ink-faint)]">
                      {action.shortcut}
                    </span>
                  )}
                </button>
              </React.Fragment>
            ))}
          </ToneGlass>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (containerRef && children === undefined) {
    return floatingBar;
  }

  return (
    <div ref={internalRef} className={toneCn("relative", className)}>
      {children}
      {floatingBar}
    </div>
  );
}

/* ==========================================================================
 * Tone UI — Brand, Portal & Editorial Showcase Primitives (editorial.json)
 *   ToneEditorialHero, ToneEditorialSection, ToneIndexedList,
 *   ToneFeatureStage, ToneDirectoryHeader, ToneDirectoryBar,
 *   ToneShowcaseCard, ToneActionTile, ToneMarquee
 * ========================================================================== */

const EDITORIAL_CONTAINER_VARS: Record<"xl" | "editorial", string> = {
  xl: "var(--tone-container-xl)",
  editorial: "var(--tone-container-editorial)",
};

const DISPLAY_SIZE_VARS: Record<"sm" | "md" | "lg", string> = {
  sm: "var(--tone-text-display-sm)",
  md: "var(--tone-text-display-md)",
  lg: "var(--tone-text-display-lg)",
};

function formatOrdinal(index: number): string {
  return String(index).padStart(2, "0");
}

/* --- 1. ToneEditorialHero --- */

export interface ToneEditorialHeroProps {
  /** Compact architectural eyebrow label rendered above the display title */
  eyebrow?: React.ReactNode;
  /** Primary display headline rendered with fluid `--tone-text-display-*` scale */
  title: React.ReactNode;
  /** Concise single-paragraph lead copy below the title */
  lead?: React.ReactNode;
  /** Action controls row (e.g. primary CTA + secondary/glass trigger) */
  actions?: React.ReactNode;
  /** Optional metadata strip rendered below actions */
  meta?: React.ReactNode;
  /** Optional media or live stage slot placed beside (split) or below (stacked) the copy */
  media?: React.ReactNode;
  /** Horizontal alignment for stacked hero layouts (default `"left"`) */
  align?: "left" | "center";
  /** Hero composition: `"stacked"` full-width or `"split"` 12-column pairing (default `"stacked"`) */
  layout?: "stacked" | "split";
  /** Fluid display scale token size (default `"lg"`) */
  size?: "sm" | "md" | "lg";
  /** Render crisp 1px bottom hairline divider (default `true`) */
  bordered?: boolean;
  /** Subtle architectural 24px neutral grid backing via `.tone-precision-grid` (default `false`) */
  gridBackground?: boolean;
  /** Container width ceiling (`"editorial"` 1440px default, or `"xl"` 1280px) */
  maxWidth?: "xl" | "editorial";
  locale?: "zh" | "en";
  className?: string;
}

export function ToneEditorialHero({
  eyebrow,
  title,
  lead,
  actions,
  meta,
  media,
  align = "left",
  layout = "stacked",
  size = "lg",
  bordered = true,
  gridBackground = false,
  maxWidth = "editorial",
  locale,
  className = "",
}: ToneEditorialHeroProps) {
  const activeLocale = useToneLocale(locale);
  const isCentered = align === "center" && layout === "stacked";
  const isSplit = layout === "split" && Boolean(media);

  return (
    <section
      lang={activeLocale}
      style={{
        paddingBlock: "var(--tone-section-py-lg)",
      }}
      className={toneCn(
        "relative w-full bg-[var(--tone-bg)] text-[var(--tone-ink)]",
        bordered && "border-b border-[var(--tone-border)]",
        gridBackground && "tone-precision-grid",
        className
      )}
    >
      <div
        style={{ maxWidth: EDITORIAL_CONTAINER_VARS[maxWidth] }}
        className="mx-auto w-full px-5 sm:px-8"
      >
        <div
          className={toneCn(
            isSplit
              ? "grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12"
              : "flex flex-col gap-10"
          )}
        >
          <div
            className={toneCn(
              "min-w-0 space-y-5",
              isSplit ? "lg:col-span-7" : "w-full",
              isCentered && "mx-auto flex max-w-3xl flex-col items-center text-center"
            )}
          >
            {eyebrow && (
              <div className="tone-eyebrow" lang={activeLocale}>
                {eyebrow}
              </div>
            )}

            <h1
              lang={activeLocale}
              style={{ fontSize: DISPLAY_SIZE_VARS[size] }}
              className={toneCn(
                "tone-display-title",
                isCentered ? "max-w-4xl" : "max-w-4xl"
              )}
            >
              {title}
            </h1>

            {lead && (
              <p
                style={{
                  fontSize: "var(--tone-text-lg)",
                  lineHeight: "var(--tone-leading-relaxed)",
                }}
                className={toneCn(
                  "tone-wrap-phrase max-w-2xl text-[var(--tone-ink-secondary)]",
                  isCentered && "mx-auto"
                )}
              >
                {lead}
              </p>
            )}

            {actions && (
              <div
                className={toneCn(
                  "flex flex-wrap items-center gap-2.5 pt-1",
                  isCentered && "justify-center"
                )}
              >
                {actions}
              </div>
            )}

            {meta && (
              <div
                style={{ fontSize: "var(--tone-text-xs)" }}
                className={toneCn(
                  "flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--tone-border-subtle)] pt-4 text-[var(--tone-ink-faint)]",
                  isCentered && "justify-center"
                )}
              >
                {meta}
              </div>
            )}
          </div>

          {media && (
            <div className={toneCn("min-w-0", isSplit ? "lg:col-span-5" : "w-full")}>
              {media}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* --- 2. ToneEditorialSection --- */

export interface ToneEditorialSectionProps {
  id?: string;
  /** Optional ordinal index stamp (e.g. `"01"` or `1`) rendered with `.tone-index-no` */
  index?: string | number;
  /** Compact eyebrow label paired with the index stamp */
  eyebrow?: React.ReactNode;
  /** Section heading rendered with `.tone-display-heading` */
  title?: React.ReactNode;
  /** Concise description below the section title */
  description?: React.ReactNode;
  /** Optional extra rail content (metadata, quick link, or status readout) */
  aside?: React.ReactNode;
  /** Optional right-aligned header control (e.g. tabs, action button) */
  headerAction?: React.ReactNode;
  /** Two-track desktop rail (`"rail"`) or stacked full-width header (`"stacked"`, default `"rail"`) */
  layout?: "rail" | "stacked";
  /** Section vertical rhythm using `--tone-section-py*` tokens (default `"default"`) */
  spacing?: "default" | "lg" | "compact";
  /** Crisp 1px top hairline rule via `--tone-border` (default `true`) */
  bordered?: boolean;
  /** Container width ceiling (`"editorial"` 1440px default, `"xl"` 1280px, or `"full"`) */
  maxWidth?: "xl" | "editorial" | "full";
  /** Pin left metadata rail on tall desktop sections (default `false`) */
  stickyRail?: boolean;
  locale?: "zh" | "en";
  className?: string;
  contentClassName?: string;
  children: React.ReactNode;
}

export const ToneEditorialSection = React.forwardRef<HTMLElement, ToneEditorialSectionProps>(
  function ToneEditorialSection(
    {
      id,
      index,
      eyebrow,
      title,
      description,
      aside,
      headerAction,
      layout = "rail",
      spacing = "default",
      bordered = true,
      maxWidth = "editorial",
      stickyRail = false,
      locale,
      className = "",
      contentClassName = "",
      children,
    },
    ref
  ) {
    const activeLocale = useToneLocale(locale);
    const hasMeta = Boolean(index !== undefined || eyebrow || title || description || aside);
    const useRail = layout === "rail" && hasMeta;
    const formattedIndex =
      typeof index === "number" ? formatOrdinal(index) : index;

    const sectionStyle: React.CSSProperties =
      spacing === "lg"
        ? { paddingBlock: "var(--tone-section-py-lg)" }
        : spacing === "default"
          ? { paddingBlock: "var(--tone-section-py)" }
          : {};

    return (
      <section
        ref={ref}
        id={id}
        lang={activeLocale}
        style={sectionStyle}
        className={toneCn(
          "w-full bg-[var(--tone-bg)] text-[var(--tone-ink)]",
          spacing === "compact" && "py-8 sm:py-10",
          bordered && "border-t border-[var(--tone-border)]",
          className
        )}
      >
        <div
          style={
            maxWidth === "full"
              ? undefined
              : { maxWidth: EDITORIAL_CONTAINER_VARS[maxWidth] }
          }
          className={toneCn(
            "mx-auto w-full",
            maxWidth !== "full" && "px-5 sm:px-8"
          )}
        >
          {useRail ? (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-12">
              <div
                className={toneCn(
                  "min-w-0 space-y-3",
                  stickyRail && "lg:sticky lg:top-20 lg:self-start"
                )}
              >
                {(formattedIndex || eyebrow) && (
                  <div className="flex items-center gap-2.5">
                    {formattedIndex && (
                      <span className="tone-index-no">{formattedIndex}</span>
                    )}
                    {formattedIndex && eyebrow && (
                      <span
                        aria-hidden="true"
                        className="h-3 w-px bg-[var(--tone-border-strong)]"
                      />
                    )}
                    {eyebrow && (
                      <span className="tone-eyebrow" lang={activeLocale}>
                        {eyebrow}
                      </span>
                    )}
                  </div>
                )}

                {title && (
                  <h2
                    lang={activeLocale}
                    style={{ fontSize: "var(--tone-text-2xl)" }}
                    className="tone-display-heading text-[var(--tone-ink)]"
                  >
                    {title}
                  </h2>
                )}

                {description && (
                  <p
                    style={{
                      fontSize: "var(--tone-text-caption)",
                      lineHeight: "var(--tone-leading-relaxed)",
                    }}
                    className="tone-wrap-phrase text-[var(--tone-ink-muted)]"
                  >
                    {description}
                  </p>
                )}

                {aside && <div className="pt-1">{aside}</div>}
              </div>

              <div className={toneCn("min-w-0 space-y-6", contentClassName)}>
                {headerAction && (
                  <div className="flex flex-wrap items-center justify-end gap-3">
                    {headerAction}
                  </div>
                )}
                {children}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {(hasMeta || headerAction) && (
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="min-w-0 max-w-2xl space-y-2">
                    {(formattedIndex || eyebrow) && (
                      <div className="flex items-center gap-2.5">
                        {formattedIndex && (
                          <span className="tone-index-no">{formattedIndex}</span>
                        )}
                        {formattedIndex && eyebrow && (
                          <span
                            aria-hidden="true"
                            className="h-3 w-px bg-[var(--tone-border-strong)]"
                          />
                        )}
                        {eyebrow && (
                          <span className="tone-eyebrow" lang={activeLocale}>
                            {eyebrow}
                          </span>
                        )}
                      </div>
                    )}
                    {title && (
                      <h2
                        lang={activeLocale}
                        style={{ fontSize: "var(--tone-text-2xl)" }}
                        className="tone-display-heading text-[var(--tone-ink)]"
                      >
                        {title}
                      </h2>
                    )}
                    {description && (
                      <p
                        style={{
                          fontSize: "var(--tone-text-base)",
                          lineHeight: "var(--tone-leading-relaxed)",
                        }}
                        className="tone-wrap-phrase text-[var(--tone-ink-muted)]"
                      >
                        {description}
                      </p>
                    )}
                    {aside && <div className="pt-1">{aside}</div>}
                  </div>
                  {headerAction && <div className="shrink-0">{headerAction}</div>}
                </div>
              )}

              <div className={toneCn("min-w-0", contentClassName)}>{children}</div>
            </div>
          )}
        </div>
      </section>
    );
  }
);

/* --- 3. ToneIndexedList --- */

export interface ToneIndexedListItem {
  id: string;
  /** Optional custom index string (defaults to zero-padded `01`, `02`, ...) */
  index?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Optional inline tag or status indicator */
  tag?: React.ReactNode;
  /** Optional trailing metadata (version, date, metric) */
  meta?: React.ReactNode;
  /** Optional explicit trailing control (when provided, replaces default arrow cue) */
  action?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  active?: boolean;
  disabled?: boolean;
}

export interface ToneIndexedListProps {
  items: ReadonlyArray<ToneIndexedListItem>;
  /** Starting index for auto-numbered rows (default `1`) */
  startIndex?: number;
  /** Outer framing: `"flush"` hairline top/bottom rules or `"bordered"` card box (default `"flush"`) */
  variant?: "flush" | "bordered";
  /** Row vertical density (default `"default"`) */
  density?: "default" | "compact";
  /** Optional shared row selection handler */
  onSelect?: (item: ToneIndexedListItem, index: number) => void;
  emptyLabel?: React.ReactNode;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneIndexedList({
  items,
  startIndex = 1,
  variant = "flush",
  density = "default",
  onSelect,
  emptyLabel,
  locale,
  className = "",
}: ToneIndexedListProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";

  if (items.length === 0) {
    return (
      <div
        style={{ fontSize: "var(--tone-text-caption)" }}
        className={toneCn(
          "flex min-h-[104px] items-center justify-center rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-5 py-6 text-[var(--tone-ink-muted)]",
          className
        )}
      >
        {emptyLabel ?? (isZh ? "暂无条目" : "No items")}
      </div>
    );
  }

  const rowPad =
    density === "compact"
      ? variant === "bordered"
        ? "px-4 py-3"
        : "px-2 py-3 sm:px-3"
      : variant === "bordered"
        ? "px-5 py-4"
        : "px-2 py-4 sm:px-3";

  return (
    <ol
      lang={activeLocale}
      className={toneCn(
        "divide-y divide-[var(--tone-border)]",
        variant === "bordered"
          ? "overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)]"
          : "border-y border-[var(--tone-border)]",
        className
      )}
    >
      {items.map((item, idx) => {
        const ordinal = item.index ?? formatOrdinal(startIndex + idx);
        const interactive = !item.disabled && Boolean(item.href || item.onClick || onSelect);
        const hasDedicatedAction = Boolean(item.action);

        const rowBody = (
          <div className="flex w-full min-w-0 flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <div className="flex min-w-0 flex-1 items-baseline gap-4 sm:gap-5">
              <span
                className={toneCn(
                  "tone-index-no w-6 shrink-0 select-none",
                  item.active ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-faint)]"
                )}
              >
                {ordinal}
              </span>

              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    style={{ fontSize: "var(--tone-text-base)" }}
                    className="font-medium tracking-[-0.015em] text-[var(--tone-ink)]"
                  >
                    {item.title}
                  </span>
                  {item.tag && <span className="inline-flex shrink-0">{item.tag}</span>}
                </div>
                {item.description && (
                  <p
                    style={{
                      fontSize: "var(--tone-text-caption)",
                      lineHeight: "var(--tone-leading-normal)",
                    }}
                    className="tone-wrap-phrase text-[var(--tone-ink-muted)]"
                  >
                    {item.description}
                  </p>
                )}
              </div>
            </div>

            {(item.meta || item.action || (interactive && !hasDedicatedAction)) && (
              <div className="flex shrink-0 items-center justify-between gap-3 pl-10 sm:justify-end sm:pl-0">
                {item.meta && (
                  <span
                    style={{ fontSize: "var(--tone-text-xs)" }}
                    className="tone-tabular text-[var(--tone-ink-faint)]"
                  >
                    {item.meta}
                  </span>
                )}
                {item.action ? (
                  <div className="shrink-0">{item.action}</div>
                ) : (
                  interactive && (
                    <ToneIcon
                      icon={ArrowUpRight}
                      size="sm"
                      className="text-[var(--tone-ink-faint)] transition-colors group-hover:text-[var(--tone-ink)]"
                    />
                  )
                )}
              </div>
            )}
          </div>
        );

        const baseRowClass = toneCn(
          "group flex min-h-[44px] w-full items-center text-left",
          rowPad,
          item.active && "bg-[var(--tone-bg-selected)]",
          !item.active && interactive && "tone-editorial-row",
          item.disabled && "opacity-[var(--tone-opacity-disabled)]"
        );

        if (item.href && !item.onClick && !onSelect && !hasDedicatedAction && !item.disabled) {
          return (
            <li key={item.id}>
              <a
                href={item.href}
                className={toneCn(baseRowClass, "tone-focus tone-tap-highlight-none")}
              >
                {rowBody}
              </a>
            </li>
          );
        }

        if (interactive && !hasDedicatedAction) {
          return (
            <li key={item.id}>
              <button
                type="button"
                disabled={item.disabled}
                onClick={() => {
                  triggerToneHaptic("selection");
                  triggerToneSound("tick");
                  item.onClick?.();
                  onSelect?.(item, idx);
                }}
                className={toneCn(
                  baseRowClass,
                  "tone-focus tone-tap-highlight-none cursor-pointer"
                )}
              >
                {rowBody}
              </button>
            </li>
          );
        }

        return (
          <li key={item.id} className={baseRowClass}>
            {rowBody}
          </li>
        );
      })}
    </ol>
  );
}

/* --- 4. ToneFeatureStage --- */

export interface ToneFeatureStageItem {
  id: string;
  /** Optional custom index (defaults to `01`, `02`, ...) */
  index?: string;
  label: React.ReactNode;
  summary?: React.ReactNode;
  meta?: React.ReactNode;
  /** Live preview or architectural detail canvas rendered when selected */
  stage: React.ReactNode;
}

export interface ToneFeatureStageProps {
  items: ReadonlyArray<ToneFeatureStageItem>;
  value?: string;
  defaultValue?: string;
  onValueChange?: (id: string) => void;
  /** Position of the numbered index rail on desktop (`"left"` default or `"right"`) */
  railPosition?: "left" | "right";
  /** Optional header strip above the stage canvas */
  canvasTitle?: React.ReactNode;
  ariaLabel?: string;
  locale?: "zh" | "en";
  className?: string;
  stageClassName?: string;
}

export function ToneFeatureStage({
  items,
  value,
  defaultValue,
  onValueChange,
  railPosition = "left",
  canvasTitle,
  ariaLabel,
  locale,
  className = "",
  stageClassName = "",
}: ToneFeatureStageProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";
  const stageId = React.useId();

  const [internalId, setInternalId] = React.useState<string>(
    () => value ?? defaultValue ?? items[0]?.id ?? ""
  );
  const activeId = value !== undefined ? value : internalId;

  const activeIdx = Math.max(
    0,
    items.findIndex((item) => item.id === activeId)
  );
  const activeItem = items[activeIdx] ?? items[0];

  const prevIdxRef = React.useRef(activeIdx);
  const [direction, setDirection] = React.useState<1 | -1>(1);
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  React.useEffect(() => {
    if (prevIdxRef.current !== activeIdx) {
      setDirection(activeIdx >= prevIdxRef.current ? 1 : -1);
      prevIdxRef.current = activeIdx;
    }
  }, [activeIdx]);

  if (!activeItem) return null;

  const selectIndex = (nextIndex: number, moveFocus: boolean) => {
    const bounded = ((nextIndex % items.length) + items.length) % items.length;
    const target = items[bounded];
    if (!target) return;
    setDirection(bounded >= activeIdx ? 1 : -1);
    prevIdxRef.current = bounded;
    if (value === undefined) setInternalId(target.id);
    onValueChange?.(target.id);
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    if (moveFocus) {
      tabRefs.current[bounded]?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      selectIndex(idx + 1, true);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      selectIndex(idx - 1, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectIndex(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      selectIndex(items.length - 1, true);
    }
  };

  const railNode = (
    <div
      role="tablist"
      aria-label={ariaLabel ?? (isZh ? "特性展示导航" : "Feature stage navigation")}
      className="flex flex-col divide-y divide-[var(--tone-border)] border-y border-[var(--tone-border)] lg:col-span-5"
    >
      {items.map((item, idx) => {
        const isActive = item.id === activeItem.id;
        const ordinal = item.index ?? formatOrdinal(idx + 1);
        const tabDomId = `${stageId}-tab-${item.id}`;
        const panelDomId = `${stageId}-panel-${item.id}`;
        return (
          <button
            key={item.id}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            id={tabDomId}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={panelDomId}
            tabIndex={isActive ? 0 : -1}
            onClick={() => selectIndex(idx, false)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={toneCn(
              "tone-focus tone-tap-highlight-none relative flex min-h-[52px] w-full cursor-pointer items-start gap-4 px-4 py-4 text-left transition-colors",
              isActive
                ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                : "tone-editorial-row text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            )}
          >
            {/* 2px Monochrome Active Bar */}
            <span
              aria-hidden="true"
              className={toneCn(
                "pointer-events-none absolute top-0 bottom-0 left-0 w-[2px] transition-colors",
                isActive ? "bg-[var(--tone-primary)]" : "bg-transparent"
              )}
            />

            <span
              className={toneCn(
                "tone-index-no mt-0.5 w-6 shrink-0 select-none",
                isActive ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-faint)]"
              )}
            >
              {ordinal}
            </span>

            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <span
                  style={{ fontSize: "var(--tone-text-base)" }}
                  className={toneCn(
                    "tone-wrap-phrase leading-[var(--tone-leading-snug)] tracking-[-0.015em]",
                    isActive
                      ? "font-semibold text-[var(--tone-ink)]"
                      : "font-medium text-[var(--tone-ink-secondary)]"
                  )}
                >
                  {item.label}
                </span>
                {item.meta && (
                  <span
                    style={{ fontSize: "var(--tone-text-xs)" }}
                    className="tone-tabular shrink-0 text-[var(--tone-ink-faint)]"
                  >
                    {item.meta}
                  </span>
                )}
              </div>

              {item.summary && (
                <p
                  style={{
                    fontSize: "var(--tone-text-caption)",
                    lineHeight: "var(--tone-leading-normal)",
                  }}
                  className={toneCn(
                    "tone-wrap-phrase",
                    isActive
                      ? "text-[var(--tone-ink-secondary)]"
                      : "text-[var(--tone-ink-muted)]"
                  )}
                >
                  {item.summary}
                </p>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );

  const canvasNode = (
    <div
      id={`${stageId}-panel-${activeItem.id}`}
      role="tabpanel"
      aria-labelledby={`${stageId}-tab-${activeItem.id}`}
      className={toneCn(
        "tone-card flex min-w-0 flex-col overflow-hidden lg:col-span-7",
        stageClassName
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] px-5 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="tone-index-no text-[var(--tone-ink)]">
            {activeItem.index ?? formatOrdinal(activeIdx + 1)}
          </span>
          <span
            aria-hidden="true"
            className="h-3 w-px bg-[var(--tone-border-strong)]"
          />
          <span
            style={{ fontSize: "var(--tone-text-caption)" }}
            className="truncate font-medium text-[var(--tone-ink)]"
          >
            {canvasTitle ?? activeItem.label}
          </span>
        </div>
        <span
          style={{ fontSize: "var(--tone-text-xs)" }}
          className="tone-tabular shrink-0 text-[var(--tone-ink-faint)]"
        >
          {formatOrdinal(activeIdx + 1)} / {formatOrdinal(items.length)}
        </span>
      </div>

      <div className="flex-1 p-5 sm:p-6">
        <ToneTransitionPanel activeKey={activeItem.id} direction={direction}>
          {activeItem.stage}
        </ToneTransitionPanel>
      </div>
    </div>
  );

  return (
    <div
      lang={activeLocale}
      className={toneCn(
        "grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8",
        className
      )}
    >
      {railPosition === "right" ? (
        <>
          {canvasNode}
          {railNode}
        </>
      ) : (
        <>
          {railNode}
          {canvasNode}
        </>
      )}
    </div>
  );
}

/* --- 5. ToneDirectoryHeader --- */

export interface ToneDirectoryStat {
  id: string;
  label: React.ReactNode;
  /** Numeric value (formatted via `formatToneNumber`) or preformatted string */
  value: number | string;
  compact?: boolean;
  suffix?: string;
  delta?: string;
}

export interface ToneDirectoryHeaderProps {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Stacked community/maintainer avatars rendered via `ToneAvatarGroup` */
  avatars?: ReadonlyArray<{
    name: string;
    src?: string;
    seed?: string;
    showInitials?: boolean;
  }>;
  avatarLabel?: React.ReactNode;
  avatarMax?: number;
  /** Large sans tabular-nums portal metrics */
  stats?: ReadonlyArray<ToneDirectoryStat>;
  actions?: React.ReactNode;
  bordered?: boolean;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneDirectoryHeader({
  eyebrow,
  title,
  description,
  avatars,
  avatarLabel,
  avatarMax = 5,
  stats,
  actions,
  bordered = true,
  locale,
  className = "",
}: ToneDirectoryHeaderProps) {
  const activeLocale = useToneLocale(locale);

  return (
    <div
      lang={activeLocale}
      className={toneCn(
        "flex flex-col gap-6 pb-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10",
        bordered && "border-b border-[var(--tone-border)]",
        className
      )}
    >
      <div className="min-w-0 max-w-2xl space-y-3">
        {eyebrow && (
          <div className="tone-eyebrow" lang={activeLocale}>
            {eyebrow}
          </div>
        )}

        <h2
          lang={activeLocale}
          style={{ fontSize: "var(--tone-text-display-sm)" }}
          className="tone-display-title"
        >
          {title}
        </h2>

        {description && (
          <p
            style={{
              fontSize: "var(--tone-text-base)",
              lineHeight: "var(--tone-leading-relaxed)",
            }}
            className="tone-wrap-phrase text-[var(--tone-ink-secondary)]"
          >
            {description}
          </p>
        )}

        {(avatars?.length || actions) && (
          <div className="flex flex-wrap items-center gap-4 pt-1">
            {avatars && avatars.length > 0 && (
              <div className="inline-flex items-center gap-2.5">
                <ToneAvatarGroup items={avatars} max={avatarMax} size="sm" />
                {avatarLabel && (
                  <span
                    style={{ fontSize: "var(--tone-text-xs)" }}
                    className="tone-tabular font-medium text-[var(--tone-ink-muted)]"
                  >
                    {avatarLabel}
                  </span>
                )}
              </div>
            )}
            {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
          </div>
        )}
      </div>

      {stats && stats.length > 0 && (
        <dl className="grid shrink-0 grid-cols-2 gap-x-6 gap-y-4 sm:flex sm:flex-wrap sm:items-end sm:gap-0 sm:divide-x sm:divide-[var(--tone-border)]">
          {stats.map((stat, idx) => {
            const formatted =
              typeof stat.value === "number"
                ? formatToneNumber(stat.value, {
                    locale: activeLocale,
                    compact: stat.compact,
                  })
                : stat.value;
            return (
              <div
                key={stat.id}
                className={toneCn(
                  "min-w-0",
                  idx > 0 ? "sm:pl-6" : "",
                  idx < stats.length - 1 ? "sm:pr-6" : ""
                )}
              >
                <dt
                  style={{ fontSize: "var(--tone-text-xs)" }}
                  className="font-medium text-[var(--tone-ink-muted)]"
                >
                  {stat.label}
                </dt>
                <dd className="mt-1 flex items-baseline gap-1.5">
                  <span
                    style={{
                      fontFamily: "var(--tone-font-sans)",
                      fontSize: "var(--tone-text-2xl)",
                    }}
                    className="tone-tabular leading-none font-semibold tracking-[-0.03em] text-[var(--tone-ink)]"
                  >
                    {formatted}
                    {stat.suffix ?? ""}
                  </span>
                  {stat.delta && (
                    <span
                      style={{ fontSize: "var(--tone-text-xs)" }}
                      className="tone-tabular font-medium text-[var(--tone-success-ink)]"
                    >
                      {stat.delta}
                    </span>
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      )}
    </div>
  );
}

/* --- 6. ToneDirectoryBar --- */

export interface ToneDirectoryChip {
  value: string;
  label: React.ReactNode;
  count?: number;
}

export interface ToneDirectoryBarProps {
  chips: ReadonlyArray<ToneDirectoryChip>;
  value: string;
  onValueChange: (value: string) => void;
  query?: string;
  onQueryChange?: (query: string) => void;
  searchPlaceholder?: string;
  /** Optional live count of matching entries shown beside trailing actions */
  resultCount?: number;
  trailing?: React.ReactNode;
  ariaLabel?: string;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneDirectoryBar({
  chips,
  value,
  onValueChange,
  query,
  onQueryChange,
  searchPlaceholder,
  resultCount,
  trailing,
  ariaLabel,
  locale,
  className = "",
}: ToneDirectoryBarProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh";
  const showSearch = onQueryChange !== undefined;

  return (
    <div
      lang={activeLocale}
      className={toneCn(
        "flex flex-col gap-2.5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-2 sm:flex-row sm:items-center sm:justify-between",
        className
      )}
    >
      <div
        role="group"
        aria-label={ariaLabel ?? (isZh ? "分类筛选" : "Category filters")}
        className="tone-no-scrollbar flex min-w-0 items-center gap-1.5 overflow-x-auto py-0.5"
      >
        {chips.map((chip) => {
          const active = chip.value === value;
          return (
            <button
              key={chip.value}
              type="button"
              aria-pressed={active}
              onClick={() => {
                triggerToneHaptic("selection");
                triggerToneSound("tick");
                onValueChange(chip.value);
              }}
              style={{ fontSize: "var(--tone-text-xs)" }}
              className={toneCn(
                "tone-focus tone-tap-highlight-none inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] border px-3 font-medium transition-colors",
                active
                  ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                  : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
              )}
            >
              <span>{chip.label}</span>
              {chip.count !== undefined && (
                <span
                  className={toneCn(
                    "tone-tabular",
                    active
                      ? "text-[var(--tone-ink-on-primary)] opacity-75"
                      : "text-[var(--tone-ink-faint)]"
                  )}
                >
                  {formatToneNumber(chip.count, { locale: activeLocale })}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {(showSearch || resultCount !== undefined || trailing) && (
        <div className="flex min-w-0 flex-wrap items-center gap-2 sm:shrink-0 sm:flex-nowrap">
          {showSearch && (
            <div className="relative flex min-w-0 flex-1 items-center sm:w-56 sm:flex-none">
              <ToneIcon
                icon={Search}
                size="sm"
                className="pointer-events-none absolute left-3 text-[var(--tone-ink-faint)]"
              />
              <input
                type="search"
                value={query ?? ""}
                onChange={(e) => onQueryChange?.(e.target.value)}
                onKeyDown={(e) => {
                  if (e.nativeEvent.isComposing || e.keyCode === 229) return;
                  if (e.key === "Escape" && query) {
                    onQueryChange?.("");
                  }
                }}
                placeholder={
                  searchPlaceholder ?? (isZh ? "筛选条目..." : "Filter entries...")
                }
                aria-label={
                  searchPlaceholder ?? (isZh ? "筛选条目" : "Filter entries")
                }
                className="tone-focus h-9 w-full rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-input)] pr-8 pl-8 text-[16px] text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-faint)] transition-colors hover:border-[var(--tone-border-hover)] sm:h-8 sm:text-[length:var(--tone-text-caption)]"
              />
              {query && query.length > 0 && (
                <button
                  type="button"
                  aria-label={isZh ? "清空搜索" : "Clear search"}
                  onClick={() => onQueryChange?.("")}
                  className="tone-focus tone-touch-target absolute right-2 inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-[var(--tone-ink-faint)] transition-colors hover:text-[var(--tone-ink)]"
                >
                  <ToneIcon icon={X} size="xs" />
                </button>
              )}
            </div>
          )}

          {resultCount !== undefined && (
            <span
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="tone-tabular shrink-0 px-1 text-[var(--tone-ink-faint)]"
            >
              {isZh
                ? `${formatToneNumber(resultCount, { locale: activeLocale })} 项`
                : `${formatToneNumber(resultCount, { locale: activeLocale })} items`}
            </span>
          )}

          {trailing && <div className="shrink-0">{trailing}</div>}
        </div>
      )}
    </div>
  );
}

/* --- 7. ToneShowcaseCard --- */

export interface ToneShowcaseCardProps {
  /** Optional ordinal stamp (e.g. `"01"`) */
  index?: string;
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Optional framed media or visual preview placed at the top of the card */
  media?: React.ReactNode;
  /** Optional trailing badge rendered in the card meta row */
  badge?: React.ReactNode;
  /** Optional bottom metadata line (timestamp, author, count) */
  meta?: React.ReactNode;
  footer?: React.ReactNode;
  href?: string;
  onClick?: () => void;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneShowcaseCard({
  index,
  eyebrow,
  title,
  description,
  media,
  badge,
  meta,
  footer,
  href,
  onClick,
  locale,
  className = "",
}: ToneShowcaseCardProps) {
  const activeLocale = useToneLocale(locale);
  const interactive = Boolean(href || onClick);

  const inner = (
    <>
      {media && (
        <div className="overflow-hidden border-b border-[var(--tone-border)] bg-[var(--tone-bg-recessed)]">
          {media}
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div className="space-y-2.5">
          {(index || eyebrow || badge) && (
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                {index && <span className="tone-index-no">{index}</span>}
                {eyebrow && (
                  <span className="tone-eyebrow truncate" lang={activeLocale}>
                    {eyebrow}
                  </span>
                )}
              </div>
              {badge && <div className="shrink-0">{badge}</div>}
            </div>
          )}

          <h3
            lang={activeLocale}
            style={{ fontSize: "var(--tone-text-lg)" }}
            className="tone-display-heading text-[var(--tone-ink)]"
          >
            {title}
          </h3>

          {description && (
            <p
              style={{
                fontSize: "var(--tone-text-caption)",
                lineHeight: "var(--tone-leading-relaxed)",
              }}
              className="tone-wrap-phrase text-[var(--tone-ink-muted)]"
            >
              {description}
            </p>
          )}
        </div>

        {(meta || footer || interactive) && (
          <div className="flex items-center justify-between gap-3 border-t border-[var(--tone-border-subtle)] pt-3">
            <div
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="tone-tabular min-w-0 truncate text-[var(--tone-ink-faint)]"
            >
              {footer ?? meta}
            </div>
            {interactive && (
              <ToneIcon
                icon={ArrowUpRight}
                size="sm"
                className="shrink-0 text-[var(--tone-ink-faint)] transition-colors group-hover:text-[var(--tone-ink)]"
              />
            )}
          </div>
        )}
      </div>
    </>
  );

  const cardClass = toneCn(
    "group tone-card flex h-full flex-col overflow-hidden text-left",
    interactive && "tone-hover-card tone-focus tone-tap-highlight-none cursor-pointer",
    className
  );

  if (href && !onClick) {
    return (
      <a lang={activeLocale} href={href} className={cardClass}>
        {inner}
      </a>
    );
  }

  if (onClick) {
    return (
      <button
        lang={activeLocale}
        type="button"
        onClick={() => {
          triggerToneHaptic("selection");
          triggerToneSound("tick");
          onClick();
        }}
        className={cardClass}
      >
        {inner}
      </button>
    );
  }

  return (
    <article lang={activeLocale} className={cardClass}>
      {inner}
    </article>
  );
}

/* --- 8. ToneActionTile --- */

export type ToneActionTileTone = "primary" | "surface" | "subtle";

export interface ToneActionTileProps {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  meta?: React.ReactNode;
  /** High-contrast monochrome `"primary"` (`--tone-primary`) or opaque `"surface"` / `"subtle"` */
  tone?: ToneActionTileTone;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  locale?: "zh" | "en";
  className?: string;
}

export function ToneActionTile({
  eyebrow,
  title,
  description,
  icon,
  meta,
  tone = "surface",
  href,
  onClick,
  disabled = false,
  locale,
  className = "",
}: ToneActionTileProps) {
  const activeLocale = useToneLocale(locale);
  const isPrimary = tone === "primary";
  const interactive = !disabled && Boolean(href || onClick);

  const surfaceClass = isPrimary
    ? "tone-tactile-bevel border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
    : tone === "subtle"
      ? "tone-hover-card border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]"
      : "tone-card tone-hover-card text-[var(--tone-ink)]";

  const content = (
    <div className="flex h-full w-full flex-col justify-between gap-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-2">
          {eyebrow && (
            <div
              lang={activeLocale}
              className={toneCn(
                "tone-eyebrow",
                isPrimary && "text-[var(--tone-ink-on-primary)] opacity-75"
              )}
            >
              {eyebrow}
            </div>
          )}
          <div
            lang={activeLocale}
            style={{ fontSize: "var(--tone-text-lg)" }}
            className={toneCn(
              "tone-display-heading",
              isPrimary ? "text-[var(--tone-ink-on-primary)]" : "text-[var(--tone-ink)]"
            )}
          >
            {title}
          </div>
          {description && (
            <p
              style={{
                fontSize: "var(--tone-text-caption)",
                lineHeight: "var(--tone-leading-normal)",
              }}
              className={toneCn(
                "tone-wrap-phrase",
                isPrimary
                  ? "text-[var(--tone-ink-on-primary)] opacity-80"
                  : "text-[var(--tone-ink-muted)]"
              )}
            >
              {description}
            </p>
          )}
        </div>

        {icon && (
          <span
            style={
              isPrimary
                ? {
                    borderColor: "color-mix(in srgb, var(--tone-ink-on-primary) 20%, transparent)",
                    backgroundColor:
                      "color-mix(in srgb, var(--tone-ink-on-primary) 10%, transparent)",
                  }
                : undefined
            }
            className={toneCn(
              "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--tone-radius-md)] border",
              isPrimary
                ? "text-[var(--tone-ink-on-primary)]"
                : "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]"
            )}
          >
            {icon}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-3">
        <span
          style={{ fontSize: "var(--tone-text-xs)" }}
          className={toneCn(
            "tone-tabular truncate",
            isPrimary
              ? "text-[var(--tone-ink-on-primary)] opacity-75"
              : "text-[var(--tone-ink-faint)]"
          )}
        >
          {meta}
        </span>
        {interactive && (
          <ToneIcon
            icon={ArrowUpRight}
            size="sm"
            className={toneCn(
              "shrink-0 transition-colors",
              isPrimary
                ? "text-[var(--tone-ink-on-primary)]"
                : "text-[var(--tone-ink-faint)] group-hover:text-[var(--tone-ink)]"
            )}
          />
        )}
      </div>
    </div>
  );

  const sharedClass = toneCn(
    "group flex min-h-[124px] w-full rounded-[var(--tone-radius-xl)] border p-5 text-left transition-colors",
    surfaceClass,
    interactive && "tone-focus tone-pressable tone-tap-highlight-none cursor-pointer",
    disabled && "cursor-not-allowed opacity-[var(--tone-opacity-disabled)]",
    className
  );

  if (href && !onClick && !disabled) {
    return (
      <a lang={activeLocale} href={href} className={sharedClass}>
        {content}
      </a>
    );
  }

  if (onClick) {
    return (
      <button
        lang={activeLocale}
        type="button"
        disabled={disabled}
        onClick={() => {
          triggerToneHaptic("selection");
          triggerToneSound("tick");
          onClick();
        }}
        className={sharedClass}
      >
        {content}
      </button>
    );
  }

  return (
    <div lang={activeLocale} className={sharedClass}>
      {content}
    </div>
  );
}

/* --- 9. ToneMarquee --- */

export interface ToneMarqueeItem {
  id: string;
  content: React.ReactNode;
}

export interface ToneMarqueeProps {
  items: ReadonlyArray<ToneMarqueeItem>;
  /** Full loop duration in seconds (default `34`) */
  durationSec?: number;
  /** Pause rail motion on pointer hover or keyboard focus (default `true`) */
  pauseOnHover?: boolean;
  /** Travel in reverse horizontal direction (default `false`) */
  reverse?: boolean;
  /** Feather left/right overflow edges via CSS alpha mask (default `true`) */
  fadeEdges?: boolean;
  /** Force static wrapped grid even when motion is enabled (default `false`) */
  staticFallback?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function ToneMarquee({
  items,
  durationSec = 34,
  pauseOnHover = true,
  reverse = false,
  fadeEdges = true,
  staticFallback = false,
  ariaLabel,
  className = "",
}: ToneMarqueeProps) {
  const reduced = useReducedMotion();

  if (items.length === 0) return null;

  if (reduced || staticFallback) {
    return (
      <div
        role="region"
        aria-label={ariaLabel}
        className={toneCn("flex flex-wrap items-center gap-2.5", className)}
      >
        {items.map((item) => (
          <div key={item.id} className="shrink-0">
            {item.content}
          </div>
        ))}
      </div>
    );
  }

  const trackStyle = {
    "--tone-marquee-duration": `${Math.max(8, durationSec)}s`,
    animationDirection: reverse ? "reverse" : "normal",
  } as React.CSSProperties;

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      data-pause-on-hover={pauseOnHover ? "true" : "false"}
      className={toneCn("tone-marquee", fadeEdges && "tone-marquee-fade", className)}
    >
      <div style={trackStyle} className="tone-marquee-track">
        <div className="flex shrink-0 items-center gap-3 pr-3">
          {items.map((item) => (
            <div key={item.id} className="shrink-0">
              {item.content}
            </div>
          ))}
        </div>
        <div
          aria-hidden="true"
          data-tone-marquee-clone="true"
          className="flex shrink-0 items-center gap-3 pr-3"
        >
          {items.map((item) => (
            <div key={`${item.id}-clone`} className="shrink-0">
              {item.content}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
