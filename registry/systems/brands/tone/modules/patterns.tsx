"use client";

import { DragDropProvider, useDraggable, useDroppable } from "@dnd-kit/react";
import {
  addDays as dfAddDays,
  differenceInCalendarDays,
  format as dfFormat,
  isValid as dfIsValid,
  parseISO,
} from "date-fns";
import {
  AlertTriangle,
  Bell,
  BellOff,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Columns3,
  Eye,
  EyeOff,
  Filter,
  GripHorizontal,
  GripVertical,
  KeyRound,
  Keyboard,
  Lock,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Search,
  Cpu,
  Trash2,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import {
  Group as ResizableGroup,
  Panel as ResizablePanel,
  Separator as ResizableSeparator,
  useGroupRef,
} from "react-resizable-panels";
import { ToneAvatar } from "./avatar";
import { toneCn } from "./cn";
import { triggerToneSound, type ToneLocale } from "./format";
import { ToneGlass } from "./glass";
import { TONE_ICON_STROKE } from "./icons";
import {
  resolveToneTransition,
  TONE_DURATIONS,
  TONE_EASE_OUT,
  TONE_REDUCED_TRANSITION,
  TONE_SPRING_SNAPPY,
} from "./motion-tokens";
import {
  isImeComposing,
  isToneEditableTarget,
  ToneGlassSurfaceProvider,
  triggerToneHaptic,
  useToneIsMobile,
  useToneLocale,
  useToneMotionMode,
} from "./runtime";
import { ToneBadge } from "./ui/badge";
import { ToneButton } from "./ui/button";
import { ToneCheckbox } from "./ui/checkbox";
import { ToneCopyButton } from "./ui/copy-button";
import { ToneDialog } from "./ui/dialog";
import { ToneFloatingBar } from "./ui/floating-bar";
import { ToneInput } from "./ui/input";
import { ToneKbd } from "./ui/kbd";
import { TonePopover } from "./ui/popover";
import { ToneCollapse } from "./ui/presence";
import { ToneRollingNumber } from "./ui/rolling-number";
import { ToneSegmentedControl } from "./ui/segmented-control";
import { ToneSelect } from "./ui/select";
import { ToneSheet } from "./ui/sheet";
import { ToneSwitch } from "./ui/switch";

function safePatternJsonStringify(value: unknown, maxChars = 64_000): string {
  const seen = new WeakSet();
  try {
    const result = JSON.stringify(
      value,
      (_key, val) => {
        if (typeof val === "bigint") return `${val.toString()}n`;
        if (typeof val === "object" && val !== null) {
          if (seen.has(val)) return "[Circular]";
          seen.add(val);
        }
        return val;
      },
      2
    );
    if (result === undefined) return "undefined";
    return result.length > maxChars
      ? `${result.slice(0, maxChars)}\n… [truncated ${result.length - maxChars} chars]`
      : result;
  } catch {
    try {
      const fallback = String(value);
      return fallback.length > maxChars
        ? `${fallback.slice(0, maxChars)}\n… [truncated]`
        : fallback;
    } catch {
      return "[Unserializable payload]";
    }
  }
}

/* ==========================================================================
 * 2. 6 High-Frequency Production Primitives
 *    ToneField / ToneFieldGroup, ToneSplitPane, ToneStatusView,
 *    ToneDateRangePicker, ToneFilterBar, ToneShortcutProvider / Sheet
 * ========================================================================== */

/* --- 2.1 ToneField (extracted to modules/ui/field.tsx; re-exported for backward compatibility) & ToneFieldGroup --- */

export {
  ToneField,
  ToneFieldDescription,
  ToneFieldError,
  ToneFieldLabel,
  useToneFieldContext,
  type ToneFieldContextValue,
  type ToneFieldDescriptionProps,
  type ToneFieldErrorProps,
  type ToneFieldLabelProps,
  type ToneFieldProps,
} from "./ui/field";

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
    <fieldset className={toneCn("min-w-0 space-y-4 border-0 p-0", className)}>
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
            <p
              style={{ fontSize: "var(--tone-text-caption)" }}
              className="text-[var(--tone-ink-muted)]"
            >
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

/* --- 2.2 ToneSplitPane (v2: 2/3-pane, dual collapse, localStorage persistence, glass restore pill) --- */

export type ToneSplitPaneCollapsed = "first" | "second" | "third" | null;

export interface ToneSplitPaneProps {
  first: React.ReactNode;
  second: React.ReactNode;
  /** Optional third pane enabling a 3-column workbench layout */
  third?: React.ReactNode;
  direction?: "horizontal" | "vertical";
  /** Automatically stack vertically when container width falls below this threshold (px) */
  stackBelow?: number;
  /** Ratio of first pane (0.1..0.9, default 0.42 for 2-pane or 0.24 for 3-pane) */
  defaultRatio?: number;
  ratio?: number;
  onRatioChange?: (ratio: number) => void;
  /** Ratio of third pane when `third` is provided (0.1..0.5, default 0.26) */
  defaultThirdRatio?: number;
  thirdRatio?: number;
  onThirdRatioChange?: (ratio: number) => void;
  /** Persist pane ratios across reloads via localStorage */
  storageKey?: string;
  minFirstPx?: number;
  minSecondPx?: number;
  minThirdPx?: number;
  /** Allow collapsing first pane (`true`/`"first"`), second (`"second"`), or both edges (`"both"`) */
  collapsible?: boolean | "first" | "second" | "both";
  collapsed?: ToneSplitPaneCollapsed;
  onCollapsedChange?: (collapsed: ToneSplitPaneCollapsed) => void;
  /** Labels shown on the floating overlay glass restore pill */
  firstLabel?: string;
  secondLabel?: string;
  thirdLabel?: string;
  locale?: ToneLocale;
  className?: string;
  firstClassName?: string;
  secondClassName?: string;
  thirdClassName?: string;
}

function readStoredSplitRatios(key?: string): { r1?: number; r3?: number } | null {
  if (!key || typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(`tone-split:${key}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { r1?: number; r3?: number };
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

export function ToneSplitPane({
  first,
  second,
  third,
  direction = "horizontal",
  stackBelow = 600,
  defaultRatio,
  ratio: controlledRatio,
  onRatioChange,
  defaultThirdRatio = 0.26,
  thirdRatio: controlledThirdRatio,
  onThirdRatioChange,
  storageKey,
  minFirstPx = 150,
  minSecondPx = 150,
  minThirdPx = 160,
  collapsible = false,
  collapsed: controlledCollapsed,
  onCollapsedChange,
  firstLabel,
  secondLabel,
  thirdLabel,
  locale: localeProp,
  className = "",
  firstClassName = "",
  secondClassName = "",
  thirdClassName = "",
}: ToneSplitPaneProps) {
  const _toneLocale = useToneLocale(localeProp);
  const isZh = _toneLocale === "zh" || _toneLocale === "zh-tw";
  const hasThird = third !== undefined && third !== null;
  const resolvedDefaultRatio = defaultRatio ?? (hasThird ? 0.24 : 0.42);

  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const groupRef = useGroupRef();
  // Always initialize from deterministic props to prevent SSR/client hydration mismatch;
  // hydrate persisted ratios from localStorage after mount in useEffect.
  const [internalRatio, setInternalRatio] = React.useState<number>(resolvedDefaultRatio);
  const [internalThirdRatio, setInternalThirdRatio] = React.useState<number>(defaultThirdRatio);
  const [internalCollapsed, setInternalCollapsed] = React.useState<ToneSplitPaneCollapsed>(null);
  const [narrowStack, setNarrowStack] = React.useState(false);

  React.useEffect(() => {
    const stored = readStoredSplitRatios(storageKey);
    if (!stored) return;
    const clampedR3 =
      typeof stored.r3 === "number" && Number.isFinite(stored.r3)
        ? Math.max(0.1, Math.min(0.45, stored.r3))
        : null;
    if (controlledThirdRatio === undefined && clampedR3 !== null) {
      setInternalThirdRatio(clampedR3);
    }
    if (
      controlledRatio === undefined &&
      typeof stored.r1 === "number" &&
      Number.isFinite(stored.r1)
    ) {
      const effectiveR3 = controlledThirdRatio ?? clampedR3 ?? defaultThirdRatio;
      const maxR1 = hasThird ? Math.max(0.2, 0.85 - effectiveR3) : 0.9;
      setInternalRatio(Math.max(0.1, Math.min(maxR1, stored.r1)));
    }
  }, [storageKey, controlledRatio, controlledThirdRatio, defaultThirdRatio, hasThird]);

  const ratio = controlledRatio ?? internalRatio;
  const thirdRatio = controlledThirdRatio ?? internalThirdRatio;
  const collapsed = controlledCollapsed !== undefined ? controlledCollapsed : internalCollapsed;
  const effectiveDir: "horizontal" | "vertical" =
    direction === "horizontal" && narrowStack ? "vertical" : direction;

  const persistRatios = React.useCallback(
    (r1: number, r3: number) => {
      if (!storageKey || typeof window === "undefined") return;
      try {
        window.localStorage.setItem(`tone-split:${storageKey}`, JSON.stringify({ r1, r3 }));
      } catch {
        // ignore storage quota failures
      }
    },
    [storageKey]
  );

  const setRatio = React.useCallback(
    (next: number) => {
      const maxR1 = hasThird ? Math.max(0.2, 0.85 - thirdRatio) : 0.9;
      const clamped = Math.max(0.1, Math.min(maxR1, next));
      if (controlledRatio === undefined) setInternalRatio(clamped);
      persistRatios(clamped, thirdRatio);
      onRatioChange?.(clamped);
    },
    [controlledRatio, hasThird, onRatioChange, persistRatios, thirdRatio]
  );

  const setThirdRatio = React.useCallback(
    (next: number) => {
      const maxR3 = Math.max(0.15, 0.85 - ratio);
      const clamped = Math.max(0.12, Math.min(maxR3, next));
      if (controlledThirdRatio === undefined) setInternalThirdRatio(clamped);
      persistRatios(ratio, clamped);
      onThirdRatioChange?.(clamped);
    },
    [controlledThirdRatio, onThirdRatioChange, persistRatios, ratio]
  );

  const setCollapsed = React.useCallback(
    (next: ToneSplitPaneCollapsed) => {
      if (controlledCollapsed === undefined) setInternalCollapsed(next);
      onCollapsedChange?.(next);
      triggerToneHaptic("selection");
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

  const canCollapseFirst =
    collapsible === true || collapsible === "first" || collapsible === "both";
  const canCollapseSecond = collapsible === "second" || collapsible === "both";
  const canCollapseThird =
    hasThird && (collapsible === true || collapsible === "both" || collapsible === "second");

  const firstPct =
    collapsed === "first"
      ? 0
      : !hasThird && collapsed === "second"
        ? 100
        : Math.round(ratio * 1000) / 10;
  const thirdPct = !hasThird ? 0 : collapsed === "third" ? 0 : Math.round(thirdRatio * 1000) / 10;
  const secondPct = Math.max(0, Math.round((100 - firstPct - thirdPct) * 10) / 10);
  const isHoriz = effectiveDir === "horizontal";

  const handleLayoutChanged = React.useCallback(
    (layout: Record<string, number>) => {
      const nextFirst = layout.first;
      const nextThird = layout.third;
      if (typeof nextFirst === "number" && collapsed !== "first") {
        setRatio(nextFirst / 100);
      }
      if (hasThird && typeof nextThird === "number" && collapsed !== "third") {
        setThirdRatio(nextThird / 100);
      }
    },
    [collapsed, hasThird, setRatio, setThirdRatio]
  );

  const renderDivider = (which: "primary" | "secondary") => {
    const isPrimary = which === "primary";
    const showFirstBtn = isPrimary && canCollapseFirst;
    const showSecondBtn = isPrimary && !hasThird && canCollapseSecond;
    const showThirdBtn = !isPrimary && canCollapseThird;

    return (
      <ResizableSeparator
        aria-label={isZh ? "调整分栏宽度" : "Resize split pane"}
        onDoubleClick={() => {
          setCollapsed(null);
          if (isPrimary) setRatio(resolvedDefaultRatio);
          else setThirdRatio(defaultThirdRatio);
        }}
        className={[
          "tone-focus group relative z-10 flex shrink-0 items-center justify-center touch-none bg-[var(--tone-border)] transition-colors data-[separator=active]:bg-[var(--tone-accent)]",
          isHoriz ? "w-px cursor-col-resize" : "h-px cursor-row-resize",
        ].join(" ")}
      >
        <span
          className={
            isHoriz
              ? "absolute inset-y-0 -right-1.5 -left-1.5"
              : "absolute inset-x-0 -top-1.5 -bottom-1.5"
          }
          aria-hidden="true"
        />
        <span
          className={[
            "pointer-events-none absolute transition-colors bg-transparent group-hover:bg-[var(--tone-border-hover)] group-data-[separator=active]:bg-[var(--tone-accent)]",
            isHoriz ? "inset-y-0 w-[3px]" : "inset-x-0 h-[3px]",
          ].join(" ")}
          aria-hidden="true"
        />
        <span
          className={[
            "pointer-events-none relative z-10 flex items-center justify-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] shadow-[var(--tone-shadow-xs)] transition-colors group-hover:border-[var(--tone-border-hover)] group-hover:text-[var(--tone-ink)] group-data-[separator=active]:border-[var(--tone-accent)] group-data-[separator=active]:text-[var(--tone-accent-ink)]",
            isHoriz ? "h-7 w-3.5" : "h-3.5 w-7",
          ].join(" ")}
        >
          {isHoriz ? (
            <GripVertical size={10} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          ) : (
            <GripHorizontal size={10} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          )}
        </span>

        {(showFirstBtn || showSecondBtn || showThirdBtn) && (
          <div
            onPointerDown={(e) => e.stopPropagation()}
            className="tone-hover-reveal absolute top-2 z-20 flex flex-col gap-1"
          >
            {showFirstBtn && (
              <button
                type="button"
                aria-label={
                  collapsed === "first"
                    ? isZh
                      ? "展开左侧面板"
                      : "Restore first pane"
                    : isZh
                      ? "折叠左侧面板"
                      : "Collapse first pane"
                }
                onClick={(e) => {
                  e.stopPropagation();
                  setCollapsed(collapsed === "first" ? null : "first");
                }}
                className="tone-focus tone-touch-target flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] shadow-[var(--tone-shadow-xs)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
              >
                {collapsed === "first" ? (
                  <PanelLeftOpen size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                ) : (
                  <PanelLeftClose size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                )}
              </button>
            )}
            {(showSecondBtn || showThirdBtn) && (
              <button
                type="button"
                aria-label={
                  collapsed === (hasThird ? "third" : "second")
                    ? isZh
                      ? "展开右侧面板"
                      : "Restore trailing pane"
                    : isZh
                      ? "折叠右侧面板"
                      : "Collapse trailing pane"
                }
                onClick={(e) => {
                  e.stopPropagation();
                  const target: ToneSplitPaneCollapsed = hasThird ? "third" : "second";
                  setCollapsed(collapsed === target ? null : target);
                }}
                className="tone-focus tone-touch-target flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] shadow-[var(--tone-shadow-xs)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
              >
                {collapsed === (hasThird ? "third" : "second") ? (
                  <PanelRightOpen size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                ) : (
                  <PanelRightClose size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                )}
              </button>
            )}
          </div>
        )}
      </ResizableSeparator>
    );
  };

  const restoreLabel =
    collapsed === "first"
      ? (firstLabel ?? (isZh ? "展开左侧栏" : "Show left pane"))
      : collapsed === "third"
        ? (thirdLabel ?? (isZh ? "展开右侧栏" : "Show inspector"))
        : (secondLabel ?? (isZh ? "展开右侧栏" : "Show right pane"));

  return (
    <div
      ref={containerRef}
      className={toneCn(
        "relative flex min-h-0 min-w-0 overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
        className
      )}
    >
      <ResizableGroup
        key={`${effectiveDir}-${collapsed ?? "open"}-${hasThird ? 3 : 2}`}
        groupRef={groupRef}
        orientation={effectiveDir}
        onLayoutChanged={handleLayoutChanged}
        className="h-full w-full"
      >
        {collapsed !== "first" && (
          <ResizablePanel
            id="first"
            defaultSize={`${firstPct}%`}
            minSize={`${Math.min(40, Math.round((minFirstPx / 1000) * 100))}%`}
            className={toneCn("tone-scrollbar min-h-0 min-w-0 overflow-auto", firstClassName)}
          >
            {first}
          </ResizablePanel>
        )}

        {collapsed !== "first" && (hasThird || collapsed !== "second") && renderDivider("primary")}

        {(hasThird || collapsed !== "second") && (
          <ResizablePanel
            id="second"
            defaultSize={`${secondPct}%`}
            minSize={`${Math.min(40, Math.round((minSecondPx / 1000) * 100))}%`}
            className={toneCn("tone-scrollbar min-h-0 min-w-0 overflow-auto", secondClassName)}
          >
            {second}
          </ResizablePanel>
        )}

        {hasThird && collapsed !== "third" && (
          <>
            {renderDivider("secondary")}
            <ResizablePanel
              id="third"
              defaultSize={`${thirdPct}%`}
              minSize={`${Math.min(40, Math.round((minThirdPx / 1000) * 100))}%`}
              className={toneCn("tone-scrollbar min-h-0 min-w-0 overflow-auto", thirdClassName)}
            >
              {third}
            </ResizablePanel>
          </>
        )}
      </ResizableGroup>

      {/* Floating Overlay Glass Edge Restore Pill */}
      {collapsed !== null && (
        <div
          className={toneCn(
            "pointer-events-none absolute z-30",
            isHoriz
              ? collapsed === "first"
                ? "top-3 start-3"
                : "top-3 end-3"
              : collapsed === "first"
                ? "top-3 left-1/2 -translate-x-1/2"
                : "bottom-3 left-1/2 -translate-x-1/2"
          )}
        >
          <ToneGlass
            tier="floating"
            rounded="pill"
            interactive
            className="pointer-events-auto inline-flex items-center"
          >
            <button
              type="button"
              onClick={() => setCollapsed(null)}
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="tone-focus tone-touch-target inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] px-3 font-medium text-[var(--tone-ink)] transition-colors hover:bg-[var(--tone-bg-hover)]"
            >
              {collapsed === "first" ? (
                <PanelLeftOpen size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              ) : (
                <PanelRightOpen size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              )}
              <span>{restoreLabel}</span>
            </button>
          </ToneGlass>
        </div>
      )}
    </div>
  );
}

/* --- 2.3 ToneStatusView (extracted to modules/ui/status-view.tsx; re-exported for backward compatibility) --- */

export { ToneStatusView, type ToneStatusKind, type ToneStatusViewProps } from "./ui/status-view";

/* --- 2.4 ToneDateRangePicker (v2: minDate/maxDate/disabledDates + custom presets) --- */

export interface ToneDateRange {
  from: string; // YYYY-MM-DD
  to: string; // YYYY-MM-DD
}

export interface ToneDateRangePreset {
  id: string;
  label: string;
  range: ToneDateRange;
}

export interface ToneDateRangePickerProps {
  value?: ToneDateRange;
  defaultValue?: ToneDateRange;
  onChange?: (range: ToneDateRange) => void;
  /** Earliest selectable ISO date (`YYYY-MM-DD`) */
  minDate?: string;
  /** Latest selectable ISO date (`YYYY-MM-DD`) */
  maxDate?: string;
  /** Explicit disabled ISO dates or predicate `(iso) => boolean` */
  disabledDates?: ReadonlyArray<string> | ((iso: string) => boolean);
  /** Custom preset ranges replacing built-in 7d/30d/90d/MTD */
  presets?: ReadonlyArray<ToneDateRangePreset>;
  /** Optional deterministic anchor date (`YYYY-MM-DD`) for SSR-safe default range & presets */
  referenceDate?: string;
  locale?: ToneLocale;
  align?: "start" | "center" | "end";
  placeholder?: string;
  /** Automatically render inside a bottom ToneSheet on mobile viewports (default true) */
  mobileSheet?: boolean;
  /** Force mobile bottom-sheet rendering regardless of viewport width */
  forceMobile?: boolean;
  className?: string;
}

function formatIsoDate(date: Date): string {
  return dfFormat(date, "yyyy-MM-dd");
}

function parseIsoDate(iso: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const dt = parseISO(iso);
  return dfIsValid(dt) ? dt : null;
}

function addDays(base: Date, delta: number): Date {
  return dfAddDays(base, delta);
}

function diffDaysInclusive(fromIso: string, toIso: string): number {
  const a = parseIsoDate(fromIso);
  const b = parseIsoDate(toIso);
  if (!a || !b) return 0;
  return Math.max(1, Math.abs(differenceInCalendarDays(b, a)) + 1);
}

function createRangeFromAnchor(anchor: Date): ToneDateRange {
  return { from: formatIsoDate(addDays(anchor, -6)), to: formatIsoDate(anchor) };
}

export function ToneDateRangePicker({
  value,
  defaultValue,
  onChange,
  minDate,
  maxDate,
  disabledDates,
  presets: customPresets,
  referenceDate,
  locale: localeProp,
  align = "start",
  placeholder,
  mobileSheet = true,
  forceMobile = false,
  className = "",
}: ToneDateRangePickerProps) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh" || locale === "zh-tw";
  const isMobileViewport = useToneIsMobile();
  const useBottomSheet = (forceMobile || isMobileViewport) && mobileSheet;

  // SSR-safe initialization: never call `new Date()` during render or useState initializer.
  // When neither `value`, `defaultValue`, nor `referenceDate` is given, populate default 7d range after mount.
  const [clientTodayIso, setClientTodayIso] = React.useState<string | null>(
    () => referenceDate ?? null
  );
  const [internal, setInternal] = React.useState<ToneDateRange>(() => {
    if (defaultValue) return defaultValue;
    const refDt = referenceDate ? parseIsoDate(referenceDate) : null;
    if (refDt) return createRangeFromAnchor(refDt);
    return { from: "", to: "" };
  });
  const range = value ?? internal;
  const [open, setOpen] = React.useState(false);
  const [draftStart, setDraftStart] = React.useState<string | null>(null);
  const [hoverIso, setHoverIso] = React.useState<string | null>(null);
  const calendarHostRef = React.useRef<HTMLDivElement | null>(null);

  const disabledSet = React.useMemo(
    () => (Array.isArray(disabledDates) ? new Set(disabledDates) : null),
    [disabledDates]
  );

  const isDateDisabled = React.useCallback(
    (iso: string): boolean => {
      if (minDate && iso < minDate) return true;
      if (maxDate && iso > maxDate) return true;
      if (disabledSet && disabledSet.has(iso)) return true;
      if (typeof disabledDates === "function" && disabledDates(iso)) return true;
      return false;
    },
    [minDate, maxDate, disabledSet, disabledDates]
  );

  const [view, setView] = React.useState<{ year: number; month: number }>(() => {
    const dt = parseIsoDate(value?.from ?? defaultValue?.from ?? referenceDate ?? "") ?? null;
    return dt ? { year: dt.getFullYear(), month: dt.getMonth() } : { year: 2026, month: 0 };
  });

  const hasControlledValue = value !== undefined;
  const hasDefaultValue = defaultValue !== undefined;
  const controlledFrom = value?.from;
  const defaultFrom = defaultValue?.from;

  // Hydrate client local date strictly after mount so SSR HTML matches first client render 100%.
  React.useEffect(() => {
    if (referenceDate) {
      setClientTodayIso(referenceDate);
      return;
    }
    const now = new Date();
    const todayIso = formatIsoDate(now);
    setClientTodayIso(todayIso);
    if (!hasControlledValue && !hasDefaultValue) {
      setInternal((prev) => (prev.from || prev.to ? prev : createRangeFromAnchor(now)));
    }
    if (!controlledFrom && !defaultFrom) {
      setView({ year: now.getFullYear(), month: now.getMonth() });
    }
  }, [referenceDate, hasControlledValue, hasDefaultValue, controlledFrom, defaultFrom]);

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

  const presets = React.useMemo<ReadonlyArray<ToneDateRangePreset>>(() => {
    if (customPresets && customPresets.length > 0) return customPresets;
    const anchor = clientTodayIso ? parseIsoDate(clientTodayIso) : null;
    if (!anchor) return [];
    const todayIso = formatIsoDate(anchor);
    const monthStart = new Date(anchor.getFullYear(), anchor.getMonth(), 1);
    return [
      {
        id: "7d",
        label: isZh ? "近 7 天" : "Last 7 days",
        range: { from: formatIsoDate(addDays(anchor, -6)), to: todayIso },
      },
      {
        id: "30d",
        label: isZh ? "近 30 天" : "Last 30 days",
        range: { from: formatIsoDate(addDays(anchor, -29)), to: todayIso },
      },
      {
        id: "90d",
        label: isZh ? "近 90 天" : "Last 90 days",
        range: { from: formatIsoDate(addDays(anchor, -89)), to: todayIso },
      },
      {
        id: "mtd",
        label: isZh ? "本月至今" : "Month to date",
        range: { from: formatIsoDate(monthStart), to: todayIso },
      },
    ];
  }, [customPresets, clientTodayIso, isZh]);

  const activeStart = draftStart ?? range.from;
  const activeEnd = draftStart ? (hoverIso ?? draftStart) : range.to;
  const [normFrom, normTo] =
    activeStart && activeEnd
      ? activeStart <= activeEnd
        ? [activeStart, activeEnd]
        : [activeEnd, activeStart]
      : [activeStart, activeEnd];

  const handleDayClick = (iso: string) => {
    if (isDateDisabled(iso)) return;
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

  const handleDayKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, iso: string) => {
    const dt = parseIsoDate(iso);
    if (!dt) return;
    let deltaDays = 0;
    if (e.key === "ArrowLeft") deltaDays = -1;
    else if (e.key === "ArrowRight") deltaDays = 1;
    else if (e.key === "ArrowUp") deltaDays = -7;
    else if (e.key === "ArrowDown") deltaDays = 7;
    else if (e.key === "Home") deltaDays = -dt.getDay();
    else if (e.key === "End") deltaDays = 6 - dt.getDay();
    else if (e.key === "PageUp") {
      e.preventDefault();
      shiftMonth(-1);
      return;
    } else if (e.key === "PageDown") {
      e.preventDefault();
      shiftMonth(1);
      return;
    } else {
      return;
    }
    e.preventDefault();
    const targetDt = addDays(dt, deltaDays);
    const targetIso = formatIsoDate(targetDt);
    if (draftStart && !isDateDisabled(targetIso)) {
      setHoverIso(targetIso);
    }
    const targetBtn = calendarHostRef.current?.querySelector<HTMLButtonElement>(
      `button[data-tone-iso="${targetIso}"]`
    );
    if (targetBtn) {
      targetBtn.focus();
      return;
    }
    setView({ year: targetDt.getFullYear(), month: targetDt.getMonth() });
    if (typeof window !== "undefined") {
      window.requestAnimationFrame(() => {
        calendarHostRef.current
          ?.querySelector<HTMLButtonElement>(`button[data-tone-iso="${targetIso}"]`)
          ?.focus();
      });
    }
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

    const cells: Array<number | null> = [
      ...Array.from({ length: firstDow }, () => null),
      ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ];
    while (cells.length % 7 !== 0) cells.push(null);
    const weeks: Array<Array<number | null>> = [];
    for (let i = 0; i < cells.length; i += 7) {
      weeks.push(cells.slice(i, i + 7));
    }

    return (
      <div className={fullWidth ? "w-full space-y-2.5" : "w-[216px] space-y-2"}>
        <div
          style={{ fontSize: "var(--tone-text-sm)" }}
          className="tone-tabular text-center font-semibold text-[var(--tone-ink)]"
        >
          {monthLabel}
        </div>
        <div role="grid" aria-label={monthLabel} className="space-y-1 text-center">
          <div role="row" className="grid grid-cols-7">
            {weekdays.map((w) => (
              <span
                key={w}
                role="columnheader"
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="py-1 font-medium text-[var(--tone-ink-muted)]"
              >
                {w}
              </span>
            ))}
          </div>
          {weeks.map((week, wIdx) => (
            <div key={`wk-${year}-${month}-${wIdx}`} role="row" className="grid grid-cols-7">
              {week.map((day, dIdx) => {
                if (day === null) {
                  return <span key={`empty-${wIdx}-${dIdx}`} role="gridcell" aria-hidden="true" />;
                }
                const iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                const disabled = isDateDisabled(iso);
                const isStart = Boolean(!disabled && normFrom && iso === normFrom);
                const isEnd = Boolean(!disabled && normTo && iso === normTo);
                const isEndpoint = isStart || isEnd;
                const inRange = Boolean(
                  !disabled && normFrom && normTo && iso > normFrom && iso < normTo
                );
                const isToday = clientTodayIso === iso;

                return (
                  <div key={iso} role="gridcell" aria-selected={isEndpoint || inRange}>
                    <button
                      type="button"
                      data-tone-iso={iso}
                      disabled={disabled}
                      aria-disabled={disabled || undefined}
                      aria-current={isToday ? "date" : undefined}
                      aria-label={iso}
                      onMouseEnter={() => {
                        if (draftStart && !disabled) setHoverIso(iso);
                      }}
                      onFocus={() => {
                        if (draftStart && !disabled) setHoverIso(iso);
                      }}
                      onKeyDown={(e) => handleDayKeyDown(e, iso)}
                      onClick={() => handleDayClick(iso)}
                      style={{
                        fontSize: fullWidth ? "var(--tone-text-caption)" : "var(--tone-text-sm)",
                        backgroundColor: isEndpoint
                          ? "var(--tone-accent-solid)"
                          : inRange
                            ? "var(--tone-accent-soft)"
                            : "transparent",
                        color: disabled
                          ? "var(--tone-ink-disabled)"
                          : isEndpoint
                            ? "var(--tone-ink-on-accent)"
                            : inRange
                              ? "var(--tone-accent-ink)"
                              : "var(--tone-ink)",
                      }}
                      className={[
                        "tone-focus tone-tabular tone-tap-highlight-none flex w-full items-center justify-center transition-colors",
                        isEndpoint ? "font-semibold" : "font-medium",
                        disabled ? "cursor-not-allowed line-through" : "cursor-pointer",
                        fullWidth ? "h-11 min-h-[44px]" : "h-7",
                        isToday && !isEndpoint
                          ? "ring-1 ring-[var(--tone-border-strong)] ring-inset"
                          : "",
                        isStart && isEnd
                          ? "rounded-[var(--tone-radius-sm)]"
                          : isStart
                            ? "rounded-s-[var(--tone-radius-sm)]"
                            : isEnd
                              ? "rounded-e-[var(--tone-radius-sm)]"
                              : inRange
                                ? "rounded-none"
                                : disabled
                                  ? "rounded-[var(--tone-radius-sm)]"
                                  : "rounded-[var(--tone-radius-sm)] hover:bg-[var(--tone-bg-hover)]",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      {day}
                    </button>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const daysSpan = range.from && range.to ? diffDaysInclusive(range.from, range.to) : 0;

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      setDraftStart(null);
      setHoverIso(null);
    }
  };

  const triggerButton = (
    <ToneButton
      variant="secondary"
      size="md"
      onClick={useBottomSheet ? () => handleOpenChange(true) : undefined}
      className={toneCn("justify-between gap-2.5", className)}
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
      {daysSpan > 0 && (
        <ToneBadge tone="neutral" className="tone-tabular shrink-0">
          {isZh ? `${daysSpan} 天` : `${daysSpan}d`}
        </ToneBadge>
      )}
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
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="tone-tabular text-[var(--tone-ink-muted)]"
              >
                {draftStart
                  ? isZh
                    ? `${draftStart} – 选择结束`
                    : `${draftStart} – End date`
                  : range.from && range.to
                    ? `${range.from} – ${range.to}`
                    : (placeholder ?? (isZh ? "选择日期区间" : "Pick date range"))}
              </span>
              <ToneButton variant="primary" size="sm" onClick={() => handleOpenChange(false)}>
                {isZh ? "完成" : "Done"}
              </ToneButton>
            </div>
          }
        >
          <div ref={calendarHostRef} className="space-y-4">
            {presets.length > 0 && (
              <div className="tone-no-scrollbar flex items-center gap-1.5 overflow-x-auto py-0.5">
                {presets.map((p) => {
                  const active =
                    range.from === p.range.from && range.to === p.range.to && !draftStart;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        commitRange(p.range);
                        handleOpenChange(false);
                      }}
                      style={{ fontSize: "var(--tone-text-sm)" }}
                      className={toneCn(
                        "tone-focus tone-tap-highlight-none min-h-[44px] shrink-0 cursor-pointer rounded-[var(--tone-radius-md)] border px-3.5 py-2 font-medium transition-colors",
                        active
                          ? "tone-nav-item-active border-[var(--tone-border-strong)]"
                          : "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                      )}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="flex items-center justify-between">
              <button
                type="button"
                aria-label={isZh ? "上个月" : "Previous month"}
                onClick={() => shiftMonth(-1)}
                className="tone-focus tone-touch-target tone-tap-highlight-none flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <ChevronLeft size={16} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
              <span
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="text-[var(--tone-ink-muted)]"
              >
                {draftStart
                  ? isZh
                    ? "选择结束日期"
                    : "Select end date"
                  : isZh
                    ? "选择起止日期"
                    : "Select dates"}
              </span>
              <button
                type="button"
                aria-label={isZh ? "下个月" : "Next month"}
                onClick={() => shiftMonth(1)}
                className="tone-focus tone-touch-target tone-tap-highlight-none flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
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
      <div ref={calendarHostRef} className="flex flex-col sm:flex-row">
        {/* Preset Rail */}
        <div className="flex flex-row gap-1 overflow-x-auto border-b border-[var(--tone-border)] p-2.5 sm:w-32 sm:flex-col sm:border-e sm:border-b-0">
          {presets.map((p) => {
            const active = range.from === p.range.from && range.to === p.range.to && !draftStart;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  commitRange(p.range);
                  handleOpenChange(false);
                }}
                style={{ fontSize: "var(--tone-text-sm)" }}
                className={toneCn(
                  "tone-focus shrink-0 cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1.5 text-start font-medium transition-colors [@media(hover:none),(pointer:coarse)]:min-h-[44px]",
                  active
                    ? "tone-nav-item-active"
                    : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                )}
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
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="text-[var(--tone-ink-muted)]"
            >
              {draftStart
                ? isZh
                  ? "选择结束日期"
                  : "Select end date"
                : isZh
                  ? "选择起止日期"
                  : "Select dates"}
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

/* --- 2.5 ToneFilterBar v2 (Faceted Filter Bar + Multi-Op + Inline Chip Edit + Saved Views CRUD) --- */

export type ToneFilterOperator =
  | "is"
  | "is_not"
  | "contains"
  | "not_contains"
  | "gt"
  | "lt"
  | "between"
  | "in"
  | "is_empty";

export type ToneFilterFieldType =
  | "text"
  | "select"
  | "multi-select"
  | "number"
  | "date"
  | "boolean";

export interface ToneFilterFieldDef {
  id: string;
  label: string;
  /** Semantic field type guiding default operators and inline value editors */
  type?: ToneFilterFieldType;
  operators?: ReadonlyArray<ToneFilterOperator>;
  options?: ReadonlyArray<{ value: string; label: string; dotColor?: string }>;
  placeholder?: string;
}

export interface ToneFilterRule {
  id: string;
  fieldId: string;
  operator: ToneFilterOperator;
  /** Scalar value, comma-separated list for `in`, or `min..max` for `between` */
  value: string;
}

export interface ToneSavedView {
  id: string;
  label: string;
  rules: ReadonlyArray<ToneFilterRule>;
  /** Whether this view can be deleted by the user */
  deletable?: boolean;
}

function encodeFilterMulti(values: ReadonlyArray<string>): string {
  if (values.some((v) => v.includes(",") || v.includes("\\") || v.startsWith("["))) {
    return JSON.stringify(values);
  }
  return values.join(",");
}

function decodeFilterMulti(raw: string): string[] {
  if (!raw) return [];
  if (raw.startsWith("[")) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.map(String).filter(Boolean);
    } catch {
      // fall back to legacy comma split
    }
  }
  return raw.split(",").filter(Boolean);
}

function encodeFilterBetween(lo: string, hi: string): string {
  if (lo.includes("..") || hi.includes("..") || lo.startsWith("[")) {
    return JSON.stringify([lo, hi]);
  }
  return `${lo}..${hi}`;
}

function decodeFilterBetween(raw: string): [string, string] {
  if (raw.startsWith("[")) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length >= 2) {
        return [String(parsed[0] ?? ""), String(parsed[1] ?? "")];
      }
    } catch {
      // fall back to legacy delimiter split
    }
  }
  const idx = raw.indexOf("..");
  if (idx < 0) return [raw, ""];
  return [raw.slice(0, idx), raw.slice(idx + 2)];
}

export interface ToneFilterBarProps {
  fields: ReadonlyArray<ToneFilterFieldDef>;
  rules?: ReadonlyArray<ToneFilterRule>;
  defaultRules?: ReadonlyArray<ToneFilterRule>;
  onChange?: (rules: ToneFilterRule[]) => void;
  /** Optional AND / OR combiner for multi-rule filtering */
  logic?: "and" | "or";
  onLogicChange?: (logic: "and" | "or") => void;
  savedViews?: ReadonlyArray<ToneSavedView>;
  activeViewId?: string | null;
  onSelectView?: (view: ToneSavedView | null) => void;
  /** Enable creating new saved views from active rules */
  allowSaveView?: boolean;
  onCreateView?: (label: string, rules: ToneFilterRule[]) => void;
  onDeleteView?: (viewId: string) => void;
  /** Surface mode: transparent inline `"solid"` (default) or sticky Liquid Glass `"glass"` bar. */
  surface?: "solid" | "glass";
  locale?: ToneLocale;
  className?: string;
}

const OPERATOR_LABELS: Record<ToneFilterOperator, { zh: string; en: string }> = {
  is: { zh: "等于", en: "is" },
  is_not: { zh: "不等于", en: "is not" },
  contains: { zh: "包含", en: "contains" },
  not_contains: { zh: "不包含", en: "not contains" },
  gt: { zh: "大于", en: ">" },
  lt: { zh: "小于", en: "<" },
  between: { zh: "介于", en: "between" },
  in: { zh: "任一", en: "in" },
  is_empty: { zh: "为空", en: "is empty" },
};

function getDefaultOperatorsForField(
  field?: ToneFilterFieldDef
): ReadonlyArray<ToneFilterOperator> {
  if (field?.operators && field.operators.length > 0) return field.operators;
  switch (field?.type) {
    case "number":
    case "date":
      return ["is", "gt", "lt", "between", "is_empty"];
    case "multi-select":
      return ["in", "is", "is_not", "is_empty"];
    case "select":
      return ["is", "is_not", "in", "is_empty"];
    case "boolean":
      return ["is"];
    default:
      return field?.options && field.options.length > 0
        ? ["is", "is_not", "in", "is_empty"]
        : ["contains", "not_contains", "is", "is_not", "is_empty"];
  }
}

export function ToneFilterBar({
  fields,
  rules: controlledRules,
  defaultRules = [],
  onChange,
  logic: controlledLogic,
  onLogicChange,
  savedViews: controlledSavedViews,
  activeViewId: controlledViewId,
  onSelectView,
  allowSaveView = false,
  onCreateView,
  onDeleteView,
  surface = "solid",
  locale: localeProp,
  className = "",
}: ToneFilterBarProps) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh" || locale === "zh-tw";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const [internalRules, setInternalRules] = React.useState<ToneFilterRule[]>([...defaultRules]);
  const [internalLogic, setInternalLogic] = React.useState<"and" | "or">("and");
  const [internalViewId, setInternalViewId] = React.useState<string | null>(null);
  const [localExtraViews, setLocalExtraViews] = React.useState<ToneSavedView[]>([]);
  const [addOpen, setAddOpen] = React.useState(false);
  const [saveViewOpen, setSaveViewOpen] = React.useState(false);
  const [newViewName, setNewViewName] = React.useState("");
  const [editingRuleId, setEditingRuleId] = React.useState<string | null>(null);
  const [editDraft, setEditDraft] = React.useState("");
  const [editDraftMax, setEditDraftMax] = React.useState("");

  const [draftFieldId, setDraftFieldId] = React.useState<string>(fields[0]?.id ?? "");
  const [draftOp, setDraftOp] = React.useState<ToneFilterOperator>(
    () => getDefaultOperatorsForField(fields[0])[0] ?? "is"
  );
  const [draftVal, setDraftVal] = React.useState("");
  const [draftValMax, setDraftValMax] = React.useState("");
  const [draftMulti, setDraftMulti] = React.useState<string[]>([]);

  const rules = controlledRules ?? internalRules;
  const logic = controlledLogic ?? internalLogic;
  const activeViewId = controlledViewId !== undefined ? controlledViewId : internalViewId;
  const savedViews = React.useMemo(
    () => [...(controlledSavedViews ?? []), ...localExtraViews],
    [controlledSavedViews, localExtraViews]
  );

  const updateRules = React.useCallback(
    (next: ToneFilterRule[]) => {
      if (!controlledRules) setInternalRules(next);
      if (controlledViewId === undefined) setInternalViewId(null);
      onChange?.(next);
    },
    [controlledRules, controlledViewId, onChange]
  );

  const selectedField = fields.find((f) => f.id === draftFieldId) ?? fields[0];
  const allowedOps = getDefaultOperatorsForField(selectedField);

  const handleSelectField = (fieldId: string) => {
    setDraftFieldId(fieldId);
    const f = fields.find((item) => item.id === fieldId);
    const ops = getDefaultOperatorsForField(f);
    setDraftOp(ops[0] ?? "is");
    setDraftVal(f?.options?.[0]?.value ?? "");
    setDraftValMax("");
    setDraftMulti([]);
  };

  const commitDraftRule = (explicitValue?: string) => {
    if (!selectedField) return;
    let val = "";
    if (draftOp === "is_empty") {
      val = "";
    } else if (draftOp === "between") {
      const a = draftVal.trim();
      const b = draftValMax.trim();
      if (!a || !b) return;
      val = encodeFilterBetween(a, b);
    } else if (draftOp === "in" && !explicitValue) {
      if (draftMulti.length === 0) return;
      val = encodeFilterMulti(draftMulti);
    } else {
      val = (explicitValue ?? draftVal).trim();
      if (!val) return;
    }

    const nextRule: ToneFilterRule = {
      id: `f-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      fieldId: selectedField.id,
      operator: draftOp,
      value: val,
    };
    updateRules([...rules, nextRule]);
    setDraftVal("");
    setDraftValMax("");
    setDraftMulti([]);
    setAddOpen(false);
    triggerToneHaptic("selection");
  };

  const cycleRuleOperator = (rule: ToneFilterRule) => {
    const field = fields.find((f) => f.id === rule.fieldId);
    const ops = getDefaultOperatorsForField(field);
    const idx = ops.indexOf(rule.operator);
    const nextOp = ops[(idx + 1) % ops.length] ?? "is";
    updateRules(
      rules.map((r) =>
        r.id === rule.id
          ? { ...r, operator: nextOp, value: nextOp === "is_empty" ? "" : r.value }
          : r
      )
    );
  };

  const updateRuleValue = (ruleId: string, nextVal: string) => {
    updateRules(rules.map((r) => (r.id === ruleId ? { ...r, value: nextVal } : r)));
  };

  const removeRule = (ruleId: string) => {
    updateRules(rules.filter((r) => r.id !== ruleId));
  };

  const handleSaveCurrentView = () => {
    const label = newViewName.trim();
    if (!label || rules.length === 0) return;
    const clonedRules = rules.map((r) => ({ ...r }));
    if (onCreateView) {
      onCreateView(label, clonedRules);
    } else {
      const created: ToneSavedView = {
        id: `view-${Date.now().toString(36)}`,
        label,
        rules: clonedRules,
        deletable: true,
      };
      setLocalExtraViews((prev) => [...prev, created]);
      if (controlledViewId === undefined) setInternalViewId(created.id);
      onSelectView?.(created);
    }
    setNewViewName("");
    setSaveViewOpen(false);
    triggerToneHaptic("success");
    triggerToneSound("confirm");
  };

  const handleDeleteView = (view: ToneSavedView) => {
    if (onDeleteView) {
      onDeleteView(view.id);
    } else {
      setLocalExtraViews((prev) => prev.filter((v) => v.id !== view.id));
    }
    if (activeViewId === view.id) {
      if (controlledViewId === undefined) setInternalViewId(null);
      onSelectView?.(null);
    }
  };

  const formatRuleDisplayValue = (rule: ToneFilterRule, field?: ToneFilterFieldDef): string => {
    if (rule.operator === "is_empty") return "";
    if (rule.operator === "between") {
      const [lo, hi] = decodeFilterBetween(rule.value);
      return `${lo} – ${hi}`;
    }
    if (rule.operator === "in") {
      const vals = decodeFilterMulti(rule.value);
      const labels = vals.map((v) => field?.options?.find((o) => o.value === v)?.label ?? v);
      return labels.length > 2
        ? `${labels.slice(0, 2).join(", ")} +${labels.length - 2}`
        : labels.join(", ");
    }
    return field?.options?.find((o) => o.value === rule.value)?.label ?? rule.value;
  };

  const ALL_VIEWS_VALUE = "__tone_all_views__";
  const activeSavedView = savedViews.find((v) => v.id === activeViewId) ?? null;

  const isGlassSurface = surface === "glass";
  const barBody = (
    <>
      {/* Saved Views Strip */}
      {(savedViews.length > 0 || (allowSaveView && rules.length > 0)) && (
        <div className="tone-no-scrollbar flex items-center gap-1.5 overflow-x-auto py-0.5">
          <span
            style={{ fontSize: "var(--tone-text-sm)" }}
            className="shrink-0 pe-1 text-[var(--tone-ink-muted)]"
          >
            {isZh ? "视图" : "Views"}
          </span>
          {savedViews.length > 0 && (
            <ToneSegmentedControl<string>
              size="sm"
              value={activeViewId ?? ALL_VIEWS_VALUE}
              onChange={(nextId) => {
                if (nextId === ALL_VIEWS_VALUE) {
                  if (controlledViewId === undefined) setInternalViewId(null);
                  onSelectView?.(null);
                  if (!controlledRules) setInternalRules([]);
                  onChange?.([]);
                  return;
                }
                const nextView = savedViews.find((v) => v.id === nextId);
                if (!nextView) return;
                if (controlledViewId === undefined) setInternalViewId(nextView.id);
                onSelectView?.(nextView);
                if (!controlledRules) setInternalRules([...nextView.rules]);
                onChange?.([...nextView.rules]);
              }}
              ariaLabel={isZh ? "已保存视图" : "Saved views"}
              options={[
                { value: ALL_VIEWS_VALUE, label: isZh ? "全部" : "All" },
                ...savedViews.map((view) => ({
                  value: view.id,
                  label: (
                    <span className="inline-flex items-center gap-1.5">
                      <span>{view.label}</span>
                      <span className="tone-tabular text-[var(--tone-ink-muted)]">
                        {view.rules.length}
                      </span>
                    </span>
                  ),
                })),
              ]}
            />
          )}
          {activeSavedView && (activeSavedView.deletable || onDeleteView) && (
            <ToneButton
              variant="ghost"
              size="icon-sm"
              aria-label={
                isZh ? `删除视图 ${activeSavedView.label}` : `Delete view ${activeSavedView.label}`
              }
              onClick={() => handleDeleteView(activeSavedView)}
              className="tone-touch-target shrink-0"
            >
              <X size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </ToneButton>
          )}

          {allowSaveView && rules.length > 0 && (
            <TonePopover
              open={saveViewOpen}
              onOpenChange={setSaveViewOpen}
              align="start"
              className="w-60 p-3"
              trigger={
                <ToneButton
                  variant="ghost"
                  size="sm"
                  className="tone-touch-target h-7 shrink-0 px-2 text-[length:var(--tone-text-sm)]"
                >
                  <Save size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  <span>{isZh ? "保存当前视图" : "Save view"}</span>
                </ToneButton>
              }
            >
              <div className="space-y-2.5">
                <div
                  style={{ fontSize: "var(--tone-text-caption)" }}
                  className="font-semibold text-[var(--tone-ink)]"
                >
                  {isZh ? "保存视图" : "Save view"}
                </div>
                <ToneInput
                  value={newViewName}
                  onChange={(e) => setNewViewName(e.target.value)}
                  placeholder={isZh ? "视图名称…" : "View name…"}
                  onKeyDown={(e) => {
                    if (isImeComposing(e)) return;
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleSaveCurrentView();
                    }
                  }}
                />
                <div className="flex justify-end gap-1.5">
                  <ToneButton variant="ghost" size="sm" onClick={() => setSaveViewOpen(false)}>
                    {isZh ? "取消" : "Cancel"}
                  </ToneButton>
                  <ToneButton
                    variant="primary"
                    size="sm"
                    disabled={!newViewName.trim()}
                    onClick={handleSaveCurrentView}
                  >
                    {isZh ? "保存" : "Save"}
                  </ToneButton>
                </div>
              </div>
            </TonePopover>
          )}
        </div>
      )}

      {/* Structured Filter Chips + AND/OR Combiner + Add Filter */}
      <div className="flex flex-wrap items-center gap-1.5">
        {rules.length > 1 && (onLogicChange || controlledLogic !== undefined) && (
          <button
            type="button"
            onClick={() => {
              const next = logic === "and" ? "or" : "and";
              if (controlledLogic === undefined) setInternalLogic(next);
              onLogicChange?.(next);
            }}
            style={{ fontSize: "var(--tone-text-sm)", fontFamily: "var(--tone-font-mono)" }}
            className="tone-focus tone-touch-target inline-flex h-7 cursor-pointer items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 font-semibold text-[var(--tone-ink-secondary)] transition-colors hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
            title={isZh ? "切换匹配逻辑（且 / 或）" : "Toggle match logic (AND / OR)"}
          >
            {logic === "and" ? (isZh ? "且 AND" : "AND") : isZh ? "或 OR" : "OR"}
          </button>
        )}

        <AnimatePresence mode="popLayout" initial={false}>
          {rules.map((rule) => {
            const field = fields.find((f) => f.id === rule.fieldId);
            const opt = field?.options?.find((o) => o.value === rule.value);
            const isEditing = editingRuleId === rule.id;
            const displayVal = formatRuleDisplayValue(rule, field);
            const selectedMultiSet = new Set(decodeFilterMulti(rule.value));

            return (
              <motion.div
                key={rule.id}
                layout={reduced ? false : "position"}
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  reduced
                    ? {
                        opacity: 0,
                        transition: resolveToneTransition(TONE_REDUCED_TRANSITION, motionMode),
                      }
                    : {
                        opacity: 0,
                        scale: 0.92,
                        transition: { duration: TONE_DURATIONS.pageExit, ease: TONE_EASE_OUT },
                      }
                }
                transition={resolveToneTransition(TONE_SPRING_SNAPPY, motionMode)}
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="inline-flex h-7 items-center overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
              >
                <span className="border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2 py-1 font-medium text-[var(--tone-ink-secondary)]">
                  {field?.label ?? rule.fieldId}
                </span>
                <button
                  type="button"
                  onClick={() => cycleRuleOperator(rule)}
                  title={isZh ? "点击切换运算符" : "Click to cycle operator"}
                  className="tone-focus tone-touch-target cursor-pointer border-e border-[var(--tone-border-subtle)] px-2 py-1 text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                >
                  {isZh ? OPERATOR_LABELS[rule.operator].zh : OPERATOR_LABELS[rule.operator].en}
                </button>
                {rule.operator !== "is_empty" && (
                  <TonePopover
                    open={isEditing}
                    onOpenChange={(nextOpen) => {
                      if (nextOpen) {
                        setEditingRuleId(rule.id);
                        if (rule.operator === "between") {
                          const [lo, hi] = decodeFilterBetween(rule.value);
                          setEditDraft(lo);
                          setEditDraftMax(hi);
                        } else {
                          setEditDraft(rule.value);
                          setEditDraftMax("");
                        }
                      } else if (editingRuleId === rule.id) {
                        setEditingRuleId(null);
                      }
                    }}
                    align="start"
                    className="min-w-[184px] p-2"
                    trigger={
                      <button
                        type="button"
                        className="tone-focus tone-touch-target inline-flex max-w-[180px] cursor-pointer items-center gap-1.5 px-2 py-1 font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
                      >
                        {opt?.dotColor && (
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: opt.dotColor }}
                          />
                        )}
                        <span className="truncate">{displayVal || "…"}</span>
                      </button>
                    }
                  >
                    {field?.options && field.options.length > 0 && rule.operator === "in" ? (
                      <div className="space-y-1">
                        {field.options.map((o) => {
                          const checked = selectedMultiSet.has(o.value);
                          return (
                            <button
                              key={o.value}
                              type="button"
                              onClick={() => {
                                const next = new Set(selectedMultiSet);
                                if (next.has(o.value)) next.delete(o.value);
                                else next.add(o.value);
                                const joined = encodeFilterMulti([...next]);
                                if (joined) updateRuleValue(rule.id, joined);
                              }}
                              className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1.5 text-start text-[length:var(--tone-text-caption)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]"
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
                              {checked && (
                                <Check
                                  size={12}
                                  strokeWidth={TONE_ICON_STROKE}
                                  absoluteStrokeWidth
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    ) : field?.options && field.options.length > 0 ? (
                      <div className="space-y-0.5">
                        {field.options.map((o) => (
                          <button
                            key={o.value}
                            type="button"
                            onClick={() => {
                              updateRuleValue(rule.id, o.value);
                              setEditingRuleId(null);
                            }}
                            className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1.5 text-start text-[length:var(--tone-text-caption)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]"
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
                    ) : rule.operator === "between" ? (
                      <div className="space-y-2">
                        <div className="grid grid-cols-2 gap-1.5">
                          <ToneInput
                            type={
                              field?.type === "date"
                                ? "date"
                                : field?.type === "number"
                                  ? "number"
                                  : "text"
                            }
                            value={editDraft}
                            onChange={(e) => setEditDraft(e.target.value)}
                            placeholder={isZh ? "最小" : "Min"}
                          />
                          <ToneInput
                            type={
                              field?.type === "date"
                                ? "date"
                                : field?.type === "number"
                                  ? "number"
                                  : "text"
                            }
                            value={editDraftMax}
                            onChange={(e) => setEditDraftMax(e.target.value)}
                            placeholder={isZh ? "最大" : "Max"}
                          />
                        </div>
                        <ToneButton
                          variant="primary"
                          size="sm"
                          className="w-full"
                          disabled={!editDraft.trim() || !editDraftMax.trim()}
                          onClick={() => {
                            updateRuleValue(
                              rule.id,
                              encodeFilterBetween(editDraft.trim(), editDraftMax.trim())
                            );
                            setEditingRuleId(null);
                          }}
                        >
                          {isZh ? "更新区间" : "Apply range"}
                        </ToneButton>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <ToneInput
                          type={
                            field?.type === "date"
                              ? "date"
                              : field?.type === "number"
                                ? "number"
                                : "text"
                          }
                          value={editDraft}
                          onChange={(e) => setEditDraft(e.target.value)}
                          placeholder={field?.placeholder ?? (isZh ? "编辑值..." : "Edit value...")}
                          onKeyDown={(e) => {
                            if (isImeComposing(e)) return;
                            if (e.key === "Enter" && editDraft.trim()) {
                              e.preventDefault();
                              updateRuleValue(rule.id, editDraft.trim());
                              setEditingRuleId(null);
                            }
                          }}
                        />
                        <ToneButton
                          variant="primary"
                          size="sm"
                          disabled={!editDraft.trim()}
                          onClick={() => {
                            updateRuleValue(rule.id, editDraft.trim());
                            setEditingRuleId(null);
                          }}
                        >
                          <Check size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        </ToneButton>
                      </div>
                    )}
                  </TonePopover>
                )}
                <button
                  type="button"
                  aria-label={isZh ? "移除筛选条件" : "Remove filter"}
                  onClick={() => removeRule(rule.id)}
                  className="tone-focus tone-touch-target flex h-full cursor-pointer items-center border-s border-[var(--tone-border-subtle)] px-1.5 text-[var(--tone-ink-faint)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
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
          className="w-[292px] p-3"
          trigger={
            <ToneButton variant="secondary" size="sm">
              <Filter size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{isZh ? "添加筛选" : "Add filter"}</span>
            </ToneButton>
          }
        >
          <div className="space-y-3">
            <div className="space-y-1.5">
              <div
                style={{ fontSize: "var(--tone-text-sm)" }}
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
                      aria-pressed={active}
                      onClick={() => handleSelectField(f.id)}
                      style={{ fontSize: "var(--tone-text-sm)" }}
                      className={toneCn(
                        "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] border px-2 py-1 font-medium transition-colors [@media(hover:none),(pointer:coarse)]:min-h-[44px]",
                        active
                          ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                          : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                      )}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1.5">
              <div
                style={{ fontSize: "var(--tone-text-sm)" }}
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
                      aria-pressed={active}
                      onClick={() => setDraftOp(op)}
                      style={{ fontSize: "var(--tone-text-sm)" }}
                      className={toneCn(
                        "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] border px-2 py-1 font-medium transition-colors [@media(hover:none),(pointer:coarse)]:min-h-[44px]",
                        active
                          ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                          : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                      )}
                    >
                      {isZh ? OPERATOR_LABELS[op].zh : OPERATOR_LABELS[op].en}
                    </button>
                  );
                })}
              </div>
            </div>

            {draftOp === "is_empty" ? (
              <ToneButton
                variant="primary"
                size="sm"
                className="w-full"
                onClick={() => commitDraftRule("")}
              >
                <Plus size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>{isZh ? "添加为空条件" : "Add empty rule"}</span>
              </ToneButton>
            ) : (
              <div className="space-y-1.5">
                <div
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="font-medium text-[var(--tone-ink-muted)]"
                >
                  {isZh ? "值" : "Value"}
                </div>
                {draftOp === "between" ? (
                  <div className="space-y-2">
                    <div className="grid grid-cols-2 gap-1.5">
                      <ToneInput
                        type={
                          selectedField?.type === "date"
                            ? "date"
                            : selectedField?.type === "number"
                              ? "number"
                              : "text"
                        }
                        value={draftVal}
                        onChange={(e) => setDraftVal(e.target.value)}
                        placeholder={isZh ? "起点" : "From"}
                      />
                      <ToneInput
                        type={
                          selectedField?.type === "date"
                            ? "date"
                            : selectedField?.type === "number"
                              ? "number"
                              : "text"
                        }
                        value={draftValMax}
                        onChange={(e) => setDraftValMax(e.target.value)}
                        placeholder={isZh ? "终点" : "To"}
                      />
                    </div>
                    <ToneButton
                      variant="primary"
                      size="sm"
                      className="w-full"
                      disabled={!draftVal.trim() || !draftValMax.trim()}
                      onClick={() => commitDraftRule()}
                    >
                      <Plus size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      <span>{isZh ? "应用区间" : "Add range"}</span>
                    </ToneButton>
                  </div>
                ) : selectedField?.options &&
                  selectedField.options.length > 0 &&
                  draftOp === "in" ? (
                  <div className="space-y-2">
                    <div className="tone-scrollbar max-h-40 space-y-0.5 overflow-y-auto">
                      {selectedField.options.map((opt) => {
                        const checked = draftMulti.includes(opt.value);
                        return (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() =>
                              setDraftMulti((prev) =>
                                prev.includes(opt.value)
                                  ? prev.filter((v) => v !== opt.value)
                                  : [...prev, opt.value]
                              )
                            }
                            className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1.5 text-start text-[length:var(--tone-text-caption)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]"
                          >
                            <span className="inline-flex items-center gap-2">
                              {opt.dotColor && (
                                <span
                                  className="h-1.5 w-1.5 rounded-full"
                                  style={{ backgroundColor: opt.dotColor }}
                                />
                              )}
                              <span>{opt.label}</span>
                            </span>
                            {checked && (
                              <Check size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    <ToneButton
                      variant="primary"
                      size="sm"
                      className="w-full"
                      disabled={draftMulti.length === 0}
                      onClick={() => commitDraftRule()}
                    >
                      {isZh ? `添加 (${draftMulti.length})` : `Apply (${draftMulti.length})`}
                    </ToneButton>
                  </div>
                ) : selectedField?.options && selectedField.options.length > 0 ? (
                  <div className="tone-scrollbar max-h-40 space-y-0.5 overflow-y-auto">
                    {selectedField.options.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => commitDraftRule(opt.value)}
                        className="tone-focus flex w-full cursor-pointer items-center gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1.5 text-start text-[length:var(--tone-text-caption)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]"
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
                      type={
                        selectedField?.type === "date"
                          ? "date"
                          : selectedField?.type === "number"
                            ? "number"
                            : "text"
                      }
                      value={draftVal}
                      onChange={(e) => setDraftVal(e.target.value)}
                      placeholder={selectedField?.placeholder ?? (isZh ? "筛选值…" : "Value...")}
                      onKeyDown={(e) => {
                        if (isImeComposing(e)) return;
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
            )}
          </div>
        </TonePopover>

        {rules.length > 0 && (
          <ToneButton variant="ghost" size="sm" onClick={() => updateRules([])}>
            {isZh ? "清空筛选" : "Clear all"}
          </ToneButton>
        )}
      </div>
    </>
  );

  if (isGlassSurface) {
    return (
      <div
        data-tone-glass-edge="bar"
        data-tone-glass-surface="true"
        className={toneCn(
          "tone-glass-bar space-y-2.5 rounded-[var(--tone-radius-lg)] border px-3 py-2",
          className
        )}
      >
        <ToneGlassSurfaceProvider tier="bar">{barBody}</ToneGlassSurfaceProvider>
      </div>
    );
  }

  return <div className={toneCn("space-y-2.5", className)}>{barBody}</div>;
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

const isEditableElement = isToneEditableTarget;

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

  const mountedRef = React.useRef(true);
  const syncQueuedRef = React.useRef(false);
  React.useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const syncMeta = React.useCallback(() => {
    if (syncQueuedRef.current) return;
    syncQueuedRef.current = true;
    const flush = () => {
      syncQueuedRef.current = false;
      if (!mountedRef.current) return;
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
    };
    if (typeof queueMicrotask === "function") queueMicrotask(flush);
    else void Promise.resolve().then(flush);
  }, []);

  const register = React.useCallback(
    (binding: ToneShortcutBinding) => {
      const prev = bindingsRef.current.get(binding.id);
      const isDevRuntime =
        (globalThis as { process?: { env?: { NODE_ENV?: string } } }).process?.env?.NODE_ENV !==
        "production";
      if (binding.enabled !== false && typeof console !== "undefined" && isDevRuntime) {
        const normalizedKey = binding.keys.trim().toLowerCase();
        for (const existing of bindingsRef.current.values()) {
          if (
            existing.id !== binding.id &&
            existing.enabled !== false &&
            existing.keys.trim().toLowerCase() === normalizedKey
          ) {
            console.warn(
              `[ToneShortcutProvider] Duplicate shortcut "${binding.keys}" registered by "${binding.id}" (already bound to "${existing.id}").`
            );
            break;
          }
        }
      }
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
  const { id, keys, label, group, enabled, allowInInput } = binding;

  React.useEffect(() => {
    if (!ctx) return;
    return ctx.register({
      id,
      keys,
      label,
      group,
      enabled,
      allowInInput,
      handler: (ev) => handlerRef.current(ev),
    });
  }, [ctx, id, keys, label, group, enabled, allowInInput]);
}

export interface ToneShortcutSheetProps {
  open?: boolean;
  onClose?: () => void;
  extraShortcuts?: ReadonlyArray<{ id: string; keys: string; label: string; group?: string }>;
  locale?: ToneLocale;
}

export function ToneShortcutSheet({
  open: controlledOpen,
  onClose,
  extraShortcuts = [],
  locale: localeProp,
}: ToneShortcutSheetProps) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh" || locale === "zh-tw";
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
    >
      <div className="space-y-4">
        <ToneInput
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          clearable
          onClear={() => setQuery("")}
          leadingIcon={<Search size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />}
          placeholder={isZh ? "搜索快捷键…" : "Filter shortcuts…"}
        />

        <div className="tone-scrollbar max-h-[340px] space-y-4 overflow-y-auto pe-1">
          {grouped.length === 0 ? (
            <div
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="py-6 text-center text-[var(--tone-ink-muted)]"
            >
              {isZh ? "无匹配项" : "No matches"}
            </div>
          ) : (
            grouped.map(([group, items]) => (
              <div key={group} className="space-y-1.5">
                <div
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="font-semibold text-[var(--tone-ink-muted)]"
                >
                  {group}
                </div>
                <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-subtle)] bg-transparent">
                  {items.map((item) => {
                    const tokens = formatToneShortcutTokens(item.keys, isMac);
                    return (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 px-3 py-2"
                      >
                        <span
                          style={{ fontSize: "var(--tone-text-caption)" }}
                          className="text-[var(--tone-ink)]"
                        >
                          {item.label}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1">
                          {tokens.map((tok, idx) =>
                            tok === "then" ? (
                              <span
                                key={`${tok}-${idx}`}
                                style={{ fontSize: "var(--tone-text-sm)" }}
                                className="px-0.5 text-[var(--tone-ink-muted)]"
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

/* --- 2.7 ToneShortcutRecorder (Interactive Physical Keycap Recorder) --- */

export interface ToneShortcutRecorderProps {
  /** Controlled shortcut string, e.g. `"mod+k"` or `"mod+shift+p"` */
  value?: string;
  defaultValue?: string;
  onChange?: (keys: string) => void;
  /** Existing bindings to detect collisions against */
  conflictKeys?: ReadonlyArray<string>;
  onConflict?: (keys: string) => void;
  disabled?: boolean;
  placeholder?: string;
  locale?: ToneLocale;
  className?: string;
}

const MODIFIER_KEYS = new Set(["Meta", "Control", "Shift", "Alt", "OS", "AltGraph"]);

const RESERVED_BARE_SHORTCUT_TOKENS = new Set(["tab", "enter", "space"]);
const EMPTY_CONFLICT_KEYS: ReadonlyArray<string> = [];

function normalizeRecordedKey(e: KeyboardEvent, isMac: boolean): string | null {
  if (MODIFIER_KEYS.has(e.key)) return null;
  const parts: string[] = [];
  if (isMac ? e.metaKey : e.ctrlKey) parts.push("mod");
  else if (isMac ? e.ctrlKey : e.metaKey) parts.push("ctrl");
  if (e.altKey) parts.push("alt");
  if (e.shiftKey && e.key.length > 1) parts.push("shift");
  else if (e.shiftKey && /^[a-zA-Z0-9]$/.test(e.key)) parts.push("shift");

  const token = normalizeKeyToken(e.key);
  if (!token || token === "dead" || token === "process") return null;
  if (parts.length === 0 && RESERVED_BARE_SHORTCUT_TOKENS.has(token)) return null;
  parts.push(token);
  return parts.join("+");
}

export function ToneShortcutRecorder({
  value: controlledValue,
  defaultValue = "",
  onChange,
  conflictKeys = EMPTY_CONFLICT_KEYS,
  onConflict,
  disabled = false,
  placeholder,
  locale: localeProp,
  className = "",
}: ToneShortcutRecorderProps) {
  const _toneLocale = useToneLocale(localeProp);
  const isZh = _toneLocale === "zh" || _toneLocale === "zh-tw";
  const { isMac } = useToneShortcutRegistry();
  const [internalVal, setInternalVal] = React.useState(defaultValue);
  const [recording, setRecording] = React.useState(false);
  const [conflict, setConflict] = React.useState<string | null>(null);
  const buttonRef = React.useRef<HTMLButtonElement | null>(null);

  const currentValue = controlledValue !== undefined ? controlledValue : internalVal;

  const commit = React.useCallback(
    (next: string) => {
      if (controlledValue === undefined) setInternalVal(next);
      onChange?.(next);
    },
    [controlledValue, onChange]
  );

  React.useEffect(() => {
    if (!recording || disabled) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing || e.keyCode === 229) return;
      // Allow Tab / Shift+Tab to exit recording and move focus naturally (WCAG 2.1.2 No Keyboard Trap).
      if (e.key === "Tab" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        setRecording(false);
        setConflict(null);
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      if (e.key === "Escape") {
        setRecording(false);
        setConflict(null);
        return;
      }
      if ((e.key === "Backspace" || e.key === "Delete") && !e.metaKey && !e.ctrlKey && !e.altKey) {
        commit("");
        setRecording(false);
        setConflict(null);
        triggerToneSound("tick");
        return;
      }
      const normalized = normalizeRecordedKey(e, isMac);
      if (!normalized) return;

      const normalizedLower = normalized.toLowerCase();
      const hasCollision = conflictKeys.some(
        (k) =>
          k.trim().toLowerCase() === normalizedLower &&
          normalizedLower !== currentValue.toLowerCase()
      );
      if (hasCollision) {
        setConflict(normalized);
        onConflict?.(normalized);
        triggerToneHaptic("error");
        triggerToneSound("error");
        return;
      }

      setConflict(null);
      commit(normalized);
      setRecording(false);
      triggerToneHaptic("selection");
      triggerToneSound("confirm");
    };

    const onBlur = () => setRecording(false);
    window.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("blur", onBlur);
    };
  }, [recording, disabled, isMac, conflictKeys, currentValue, commit, onConflict]);

  const tokens = currentValue ? formatToneShortcutTokens(currentValue, isMac) : [];

  return (
    <div className={toneCn("inline-flex flex-col gap-1", className)}>
      <div
        className={toneCn(
          "inline-flex h-9 items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border bg-[var(--tone-bg-input)] px-2.5 transition-colors",
          conflict
            ? "border-[var(--tone-danger)] ring-2 ring-[var(--tone-danger-soft)]"
            : recording
              ? "border-[var(--tone-accent)] ring-2 ring-[var(--tone-ring)]"
              : "border-[var(--tone-border)] hover:border-[var(--tone-border-hover)]",
          disabled && "cursor-not-allowed opacity-[var(--tone-opacity-disabled)]"
        )}
      >
        <button
          ref={buttonRef}
          type="button"
          disabled={disabled}
          aria-pressed={recording}
          onClick={() => {
            setConflict(null);
            setRecording((prev) => !prev);
            triggerToneHaptic("selection");
          }}
          className="tone-focus flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-start"
        >
          <Keyboard
            size={14}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className={
              recording
                ? "shrink-0 text-[var(--tone-accent-ink)]"
                : "shrink-0 text-[var(--tone-ink-faint)]"
            }
          />
          {recording ? (
            <span
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="truncate font-medium text-[var(--tone-accent-ink)]"
            >
              {isZh ? "按下组合键…" : "Press shortcut…"}
            </span>
          ) : tokens.length > 0 ? (
            <span className="inline-flex items-center gap-1">
              {tokens.map((tok, i) =>
                tok === "then" ? (
                  <span
                    key={`${tok}-${i}`}
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="text-[var(--tone-ink-faint)]"
                  >
                    {isZh ? "后" : "then"}
                  </span>
                ) : (
                  <ToneKbd key={`${tok}-${i}`}>{tok}</ToneKbd>
                )
              )}
            </span>
          ) : (
            <span
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="truncate text-[var(--tone-ink-faint)]"
            >
              {placeholder ?? (isZh ? "录制快捷键" : "Record shortcut")}
            </span>
          )}
        </button>

        {currentValue && !disabled && (
          <button
            type="button"
            aria-label={isZh ? "清除快捷键" : "Clear shortcut"}
            onClick={() => {
              commit("");
              setConflict(null);
              setRecording(false);
            }}
            className="tone-focus tone-touch-target inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-faint)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            <X size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </button>
        )}
      </div>
      {conflict && (
        <span
          role="alert"
          style={{ fontSize: "var(--tone-text-sm)" }}
          className="text-[var(--tone-danger-ink)]"
        >
          {isZh ? `${conflict} 已被占用` : `${conflict} in use`}
        </span>
      )}
    </div>
  );
}

/* ==========================================================================
 * 3. SaaS Efficiency Workbench L3 Suite (8 Differentiated Components)
 *    TonePropertyInspector, ToneMasterDetail, ToneNotificationCenter,
 *    ToneActivityFeed, ToneKanbanBoard, TonePermissionMatrix,
 *    ToneApiKeyList, TonePricingTable
 * ========================================================================== */

/* --- 3.1 TonePropertyInspector (Linear/Figma-Style Click-to-Edit Inspector) --- */

export type TonePropertyFieldKind =
  | "text"
  | "number"
  | "select"
  | "boolean"
  | "date"
  | "tags"
  | "readonly"
  | "custom";

export interface TonePropertyFieldOption {
  value: string;
  label: string;
  dotColor?: string;
}

export interface TonePropertyField {
  id: string;
  label: string;
  kind: TonePropertyFieldKind;
  value?: unknown;
  options?: ReadonlyArray<TonePropertyFieldOption>;
  placeholder?: string;
  unit?: string;
  mono?: boolean;
  dirty?: boolean;
  render?: () => React.ReactNode;
}

export interface TonePropertySection {
  id: string;
  title: string;
  defaultOpen?: boolean;
  fields: ReadonlyArray<TonePropertyField>;
}

export interface TonePropertyInspectorProps {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  headerAction?: React.ReactNode;
  sections: ReadonlyArray<TonePropertySection>;
  onChange?: (fieldId: string, nextValue: unknown) => void;
  dirty?: boolean;
  onSave?: () => void;
  onReset?: () => void;
  locale?: ToneLocale;
  className?: string;
}

export function TonePropertyInspector({
  title,
  subtitle,
  headerAction,
  sections,
  onChange,
  dirty = false,
  onSave,
  onReset,
  locale: localeProp,
  className = "",
}: TonePropertyInspectorProps) {
  const _toneLocale = useToneLocale(localeProp);
  const isZh = _toneLocale === "zh" || _toneLocale === "zh-tw";
  const [collapsedSections, setCollapsedSections] = React.useState<Set<string>>(() => {
    const init = new Set<string>();
    for (const s of sections) {
      if (s.defaultOpen === false) init.add(s.id);
    }
    return init;
  });
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [draftText, setDraftText] = React.useState("");
  const [tagDraft, setTagDraft] = React.useState("");

  const toggleSection = (id: string) => {
    setCollapsedSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const commitInline = (field: TonePropertyField) => {
    if (field.kind === "number") {
      const trimmed = draftText.trim();
      if (trimmed.length > 0) {
        const parsed = Number(trimmed);
        if (Number.isFinite(parsed)) onChange?.(field.id, parsed);
      }
    } else {
      onChange?.(field.id, draftText);
    }
    setEditingId(null);
  };

  return (
    <div
      className={toneCn(
        "flex h-full min-w-0 flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
        className
      )}
    >
      {(title || subtitle || headerAction) && (
        <div className="flex items-start justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 py-3">
          <div className="min-w-0">
            {title && (
              <div
                style={{ fontSize: "var(--tone-text-caption)" }}
                className="truncate font-semibold text-[var(--tone-ink)]"
              >
                {title}
              </div>
            )}
            {subtitle && (
              <div
                style={{ fontSize: "var(--tone-text-sm)", fontFamily: "var(--tone-font-mono)" }}
                className="mt-0.5 truncate text-[var(--tone-ink-muted)]"
              >
                {subtitle}
              </div>
            )}
          </div>
          {headerAction && <div className="shrink-0">{headerAction}</div>}
        </div>
      )}

      <div className="tone-scrollbar flex-1 divide-y divide-[var(--tone-border)] overflow-y-auto">
        {sections.map((section) => {
          const isOpen = !collapsedSections.has(section.id);
          return (
            <div key={section.id} className="min-w-0">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleSection(section.id)}
                className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 px-4 py-2.5 text-start transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]"
              >
                <span
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="font-semibold text-[var(--tone-ink-muted)]"
                >
                  {section.title}
                </span>
                <ChevronRight
                  size={13}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  data-state={isOpen ? "open" : "closed"}
                  data-tone-chevron="quarter"
                  className="tone-chevron tone-rtl-flip text-[var(--tone-ink-faint)]"
                />
              </button>

              <ToneCollapse open={isOpen} unmountOnExit>
                <dl className="space-y-0.5 px-3 pb-3">
                  {section.fields.map((field) => {
                    const isEditing = editingId === field.id;
                    const strVal =
                      field.value === undefined || field.value === null
                        ? ""
                        : typeof field.value === "string" ||
                            typeof field.value === "number" ||
                            typeof field.value === "boolean"
                          ? String(field.value)
                          : safePatternJsonStringify(field.value);
                    const tags = Array.isArray(field.value) ? (field.value as string[]) : [];

                    return (
                      <div
                        key={field.id}
                        className="group grid grid-cols-[minmax(88px,36%)_minmax(0,1fr)] items-center gap-2 rounded-[var(--tone-radius-md)] px-1.5 py-1.5 transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-subtle)]"
                      >
                        <dt
                          style={{ fontSize: "var(--tone-text-sm)" }}
                          className="flex min-w-0 items-center gap-1.5 truncate text-[var(--tone-ink-muted)]"
                        >
                          {field.dirty && (
                            <span
                              aria-label={isZh ? "已修改" : "Modified"}
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--tone-accent)]"
                            />
                          )}
                          <span className="truncate">{field.label}</span>
                        </dt>

                        <dd className="min-w-0">
                          {field.kind === "custom" && field.render ? (
                            field.render()
                          ) : field.kind === "boolean" ? (
                            <div className="flex justify-end">
                              <ToneSwitch
                                checked={Boolean(field.value)}
                                onCheckedChange={(checked) => onChange?.(field.id, checked)}
                              />
                            </div>
                          ) : field.kind === "select" && field.options ? (
                            <TonePopover
                              align="end"
                              className="min-w-[160px] p-1"
                              trigger={
                                <button
                                  type="button"
                                  style={{ fontSize: "var(--tone-text-caption)" }}
                                  className="tone-focus flex w-full cursor-pointer items-center justify-between gap-1.5 rounded-[var(--tone-radius-sm)] px-2 py-1 text-start font-medium text-[var(--tone-ink)] transition-colors hover:bg-[var(--tone-bg-hover)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]"
                                >
                                  {(() => {
                                    const matched = field.options.find((o) => o.value === strVal);
                                    return (
                                      <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
                                        {matched?.dotColor && (
                                          <span
                                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                                            style={{ backgroundColor: matched.dotColor }}
                                          />
                                        )}
                                        <span className="truncate">
                                          {matched?.label ?? (strVal || "—")}
                                        </span>
                                      </span>
                                    );
                                  })()}
                                  <ChevronDown
                                    size={11}
                                    strokeWidth={TONE_ICON_STROKE}
                                    absoluteStrokeWidth
                                    className="shrink-0 text-[var(--tone-ink-faint)]"
                                  />
                                </button>
                              }
                            >
                              <div className="space-y-0.5">
                                {field.options.map((opt) => (
                                  <button
                                    key={opt.value}
                                    type="button"
                                    onClick={() => {
                                      onChange?.(field.id, opt.value);
                                      triggerToneHaptic("selection");
                                    }}
                                    className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-2 py-1.5 text-start text-[length:var(--tone-text-caption)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]"
                                  >
                                    <span className="inline-flex items-center gap-1.5">
                                      {opt.dotColor && (
                                        <span
                                          className="h-1.5 w-1.5 rounded-full"
                                          style={{ backgroundColor: opt.dotColor }}
                                        />
                                      )}
                                      <span>{opt.label}</span>
                                    </span>
                                    {opt.value === strVal && (
                                      <Check
                                        size={12}
                                        strokeWidth={TONE_ICON_STROKE}
                                        absoluteStrokeWidth
                                      />
                                    )}
                                  </button>
                                ))}
                              </div>
                            </TonePopover>
                          ) : field.kind === "tags" ? (
                            <div className="flex flex-wrap items-center gap-1">
                              {tags.map((tag) => (
                                <span
                                  key={tag}
                                  style={{ fontSize: "var(--tone-text-sm)" }}
                                  className="inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 font-medium text-[var(--tone-ink-secondary)]"
                                >
                                  <span>{tag}</span>
                                  {onChange && (
                                    <button
                                      type="button"
                                      aria-label={`Remove ${tag}`}
                                      onClick={() =>
                                        onChange(
                                          field.id,
                                          tags.filter((t) => t !== tag)
                                        )
                                      }
                                      className="tone-focus tone-touch-target cursor-pointer rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-faint)] hover:text-[var(--tone-ink)]"
                                    >
                                      <X
                                        size={9}
                                        strokeWidth={TONE_ICON_STROKE}
                                        absoluteStrokeWidth
                                      />
                                    </button>
                                  )}
                                </span>
                              ))}
                              {onChange && (
                                <TonePopover
                                  align="end"
                                  className="w-48 p-2"
                                  trigger={
                                    <button
                                      type="button"
                                      aria-label={isZh ? "添加标签" : "Add tag"}
                                      className="tone-focus tone-touch-target inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-dashed border-[var(--tone-border-strong)] text-[var(--tone-ink-faint)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
                                    >
                                      <Plus
                                        size={10}
                                        strokeWidth={TONE_ICON_STROKE}
                                        absoluteStrokeWidth
                                      />
                                    </button>
                                  }
                                >
                                  <div className="flex items-center gap-1.5">
                                    <ToneInput
                                      value={tagDraft}
                                      onChange={(e) => setTagDraft(e.target.value)}
                                      placeholder={isZh ? "新标签..." : "New tag..."}
                                      onKeyDown={(e) => {
                                        if (isImeComposing(e)) return;
                                        if (e.key === "Enter" && tagDraft.trim()) {
                                          e.preventDefault();
                                          const nextTag = tagDraft.trim();
                                          if (!tags.includes(nextTag)) {
                                            onChange(field.id, [...tags, nextTag]);
                                          }
                                          setTagDraft("");
                                        }
                                      }}
                                    />
                                  </div>
                                </TonePopover>
                              )}
                            </div>
                          ) : field.kind === "readonly" || !onChange ? (
                            <span
                              style={{
                                fontSize: "var(--tone-text-caption)",
                                fontFamily: field.mono ? "var(--tone-font-mono)" : undefined,
                              }}
                              className="tone-tabular block truncate px-2 py-1 text-[var(--tone-ink-secondary)]"
                            >
                              {strVal || "—"}
                              {field.unit ? ` ${field.unit}` : ""}
                            </span>
                          ) : isEditing ? (
                            <ToneInput
                              autoFocus
                              size="sm"
                              type={
                                field.kind === "number"
                                  ? "number"
                                  : field.kind === "date"
                                    ? "date"
                                    : "text"
                              }
                              value={draftText}
                              onChange={(e) => setDraftText(e.target.value)}
                              onBlur={() => commitInline(field)}
                              onKeyDown={(e) => {
                                if (isImeComposing(e)) return;
                                if (e.key === "Enter") {
                                  e.preventDefault();
                                  commitInline(field);
                                } else if (e.key === "Escape") {
                                  setEditingId(null);
                                }
                              }}
                              style={{
                                fontFamily: field.mono ? "var(--tone-font-mono)" : undefined,
                              }}
                              className="tone-tabular"
                            />
                          ) : (
                            <button
                              type="button"
                              onClick={() => {
                                setEditingId(field.id);
                                setDraftText(strVal);
                              }}
                              style={{
                                fontSize: "var(--tone-text-caption)",
                                fontFamily: field.mono ? "var(--tone-font-mono)" : undefined,
                              }}
                              className="tone-focus tone-tabular flex w-full cursor-pointer items-center justify-between gap-1.5 rounded-[var(--tone-radius-sm)] px-2 py-1 text-start font-medium text-[var(--tone-ink)] transition-colors hover:bg-[var(--tone-bg-hover)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]"
                            >
                              <span className="truncate">
                                {strVal
                                  ? `${strVal}${field.unit ? ` ${field.unit}` : ""}`
                                  : (field.placeholder ?? "—")}
                              </span>
                              <Pencil
                                size={10}
                                strokeWidth={TONE_ICON_STROKE}
                                absoluteStrokeWidth
                                className="tone-hover-reveal shrink-0 text-[var(--tone-ink-faint)]"
                              />
                            </button>
                          )}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </ToneCollapse>
            </div>
          );
        })}
      </div>

      <ToneCollapse open={Boolean(dirty && (onSave || onReset))} unmountOnExit>
        <div className="flex items-center justify-between gap-2 border-t border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 py-2.5">
          <span
            style={{ fontSize: "var(--tone-text-sm)" }}
            className="text-[var(--tone-ink-muted)]"
          >
            {isZh ? "有未保存更改" : "Unsaved changes"}
          </span>
          <div className="flex items-center gap-1.5">
            {onReset && (
              <ToneButton variant="ghost" size="sm" onClick={onReset}>
                {isZh ? "重置" : "Reset"}
              </ToneButton>
            )}
            {onSave && (
              <ToneButton
                variant="primary"
                size="sm"
                onClick={() => {
                  triggerToneHaptic("success");
                  triggerToneSound("confirm");
                  onSave();
                }}
              >
                {isZh ? "保存" : "Save"}
              </ToneButton>
            )}
          </div>
        </div>
      </ToneCollapse>
    </div>
  );
}

/* --- 3.2 ToneMasterDetail (Responsive Split-View + j/k Keyboard Nav + Mobile Sheet) --- */

export interface ToneMasterDetailProps {
  /** Master list pane */
  master: React.ReactNode;
  /** Detail view pane (render `null` when nothing is selected) */
  detail: React.ReactNode;
  /** Optional third inspector rail on wide desktops */
  inspector?: React.ReactNode;
  /** Ordered item IDs for `j` / `k` keyboard navigation */
  itemIds?: ReadonlyArray<string>;
  selectedId?: string | null;
  onSelectId?: (id: string | null) => void;
  /** Title displayed in mobile detail sheet */
  mobileDetailTitle?: string;
  /** Placeholder rendered when `detail` is null/undefined */
  emptyDetail?: React.ReactNode;
  defaultRatio?: number;
  storageKey?: string;
  enableKeyboardNav?: boolean;
  locale?: ToneLocale;
  className?: string;
}

export function ToneMasterDetail({
  master,
  detail,
  inspector,
  itemIds = [],
  selectedId,
  onSelectId,
  mobileDetailTitle,
  emptyDetail,
  defaultRatio = 0.36,
  storageKey,
  enableKeyboardNav = true,
  locale: localeProp,
  className = "",
}: ToneMasterDetailProps) {
  const _toneLocale = useToneLocale(localeProp);
  const isZh = _toneLocale === "zh" || _toneLocale === "zh-tw";
  const isMobile = useToneIsMobile();
  const containerRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (!enableKeyboardNav || !onSelectId || itemIds.length === 0) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (isImeComposing(e) || e.metaKey || e.ctrlKey || e.altKey) return;
      if (isEditableElement(e.target)) return;
      const container = containerRef.current;
      const active = document.activeElement;
      if (!container || !active || !container.contains(active)) {
        return;
      }
      if (e.key === "j" || e.key === "ArrowDown") {
        const idx = selectedId ? itemIds.indexOf(selectedId) : -1;
        const nextIdx = Math.min(itemIds.length - 1, idx + 1);
        if (itemIds[nextIdx]) {
          e.preventDefault();
          onSelectId(itemIds[nextIdx]!);
        }
      } else if (e.key === "k" || e.key === "ArrowUp") {
        const idx = selectedId ? itemIds.indexOf(selectedId) : itemIds.length;
        const prevIdx = Math.max(0, idx - 1);
        if (itemIds[prevIdx]) {
          e.preventDefault();
          onSelectId(itemIds[prevIdx]!);
        }
      } else if (e.key === "Escape" && isMobile && selectedId) {
        onSelectId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [enableKeyboardNav, isMobile, itemIds, onSelectId, selectedId]);

  const fallbackEmpty = (
    <div className="flex h-full min-h-[240px] flex-col items-center justify-center gap-2 p-8 text-center">
      <Columns3
        size={20}
        strokeWidth={TONE_ICON_STROKE}
        absoluteStrokeWidth
        className="text-[var(--tone-ink-faint)]"
      />
      <p style={{ fontSize: "var(--tone-text-caption)" }} className="text-[var(--tone-ink-muted)]">
        {isZh ? "选择条目查看详情" : "Select an item"}
      </p>
    </div>
  );

  if (isMobile) {
    return (
      <div
        ref={containerRef}
        className={toneCn(
          "overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
          className
        )}
      >
        {master}
        <ToneSheet
          open={Boolean(selectedId && detail)}
          onClose={() => onSelectId?.(null)}
          side="bottom"
          title={mobileDetailTitle ?? (isZh ? "详情" : "Details")}
        >
          <div className="space-y-4">
            {detail}
            {inspector}
          </div>
        </ToneSheet>
      </div>
    );
  }

  return (
    <div ref={containerRef} className={toneCn("min-h-0 min-w-0", className)}>
      <ToneSplitPane
        first={master}
        second={detail ?? emptyDetail ?? fallbackEmpty}
        third={inspector}
        defaultRatio={defaultRatio}
        storageKey={storageKey}
        collapsible="both"
        locale={localeProp}
        className="h-full"
      />
    </div>
  );
}

/* --- 3.3 ToneNotificationCenter (Overlay Glass Popover / Mobile Sheet Notification Hub) --- */

export type ToneNotificationCategory = "mention" | "system" | "approval" | "update";

export interface ToneNotificationItem {
  id: string;
  title: string;
  body?: string;
  category: ToneNotificationCategory;
  timestamp: string;
  read?: boolean;
  actor?: string;
  /** Optional inline quick action (e.g. Approve / Open) */
  actionLabel?: string;
  onAction?: () => void;
}

export interface ToneNotificationCenterProps {
  items: ReadonlyArray<ToneNotificationItem>;
  onMarkRead?: (id: string) => void;
  onMarkAllRead?: () => void;
  onSelectItem?: (item: ToneNotificationItem) => void;
  quietHours?: boolean;
  onQuietHoursChange?: (enabled: boolean) => void;
  align?: "start" | "center" | "end";
  locale?: ToneLocale;
  className?: string;
}

export function ToneNotificationCenter({
  items,
  onMarkRead,
  onMarkAllRead,
  onSelectItem,
  quietHours = false,
  onQuietHoursChange,
  align = "end",
  locale: localeProp,
  className = "",
}: ToneNotificationCenterProps) {
  const _toneLocale = useToneLocale(localeProp);
  const isZh = _toneLocale === "zh" || _toneLocale === "zh-tw";
  const isMobile = useToneIsMobile();
  const [open, setOpen] = React.useState(false);
  const [tab, setTab] = React.useState<"all" | "unread" | "mention" | "system">("all");

  const unreadCount = items.filter((i) => !i.read).length;

  const filtered = React.useMemo(() => {
    return items.filter((item) => {
      if (tab === "unread") return !item.read;
      if (tab === "mention") return item.category === "mention" || item.category === "approval";
      if (tab === "system") return item.category === "system" || item.category === "update";
      return true;
    });
  }, [items, tab]);

  const triggerBtn = (
    <button
      type="button"
      onClick={isMobile ? () => setOpen(true) : undefined}
      aria-label={
        isZh ? `通知中心 (${unreadCount} 条未读)` : `Notifications (${unreadCount} unread)`
      }
      className={toneCn(
        "tone-focus tone-pressable tone-press-icon tone-touch-target relative inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
        className
      )}
    >
      {quietHours ? (
        <BellOff size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
      ) : (
        <Bell size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
      )}
      {unreadCount > 0 && !quietHours && (
        <span
          style={{ fontSize: "var(--tone-text-xs)" }}
          className="tone-tabular absolute -end-1 -top-1 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-[var(--tone-radius-pill)] bg-[var(--tone-accent-solid)] px-1 font-semibold text-[var(--tone-ink-on-accent)]"
        >
          {unreadCount > 99 ? "99+" : unreadCount}
        </span>
      )}
    </button>
  );

  const panelBody = (
    <div className="flex flex-col">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span
            style={{ fontSize: "var(--tone-text-caption)" }}
            className="font-semibold text-[var(--tone-ink)]"
          >
            {isZh ? "通知中心" : "Notifications"}
          </span>
          {unreadCount > 0 && (
            <ToneBadge tone="neutral" className="tone-tabular">
              {unreadCount}
            </ToneBadge>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          {onQuietHoursChange && (
            <button
              type="button"
              onClick={() => onQuietHoursChange(!quietHours)}
              title={isZh ? "切换勿扰模式" : "Toggle quiet hours"}
              className={toneCn(
                "tone-focus tone-touch-target inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-colors",
                quietHours
                  ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                  : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              )}
            >
              {quietHours ? (
                <BellOff size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              ) : (
                <Bell size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              )}
            </button>
          )}
          {onMarkAllRead && unreadCount > 0 && (
            <button
              type="button"
              onClick={() => {
                onMarkAllRead();
                triggerToneSound("confirm");
              }}
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="tone-focus tone-touch-target cursor-pointer rounded-[var(--tone-radius-sm)] px-2 py-1 font-medium text-[var(--tone-accent-ink)] hover:bg-[var(--tone-bg-hover)]"
            >
              {isZh ? "全部已读" : "Mark all read"}
            </button>
          )}
        </div>
      </div>

      <div className="border-b border-[var(--tone-border-subtle)] px-3 py-2">
        <ToneSegmentedControl<"all" | "unread" | "mention" | "system">
          size="sm"
          value={tab}
          onChange={setTab}
          ariaLabel={isZh ? "筛选通知" : "Filter notifications"}
          options={[
            { value: "all", label: isZh ? "全部" : "All" },
            { value: "unread", label: isZh ? "未读" : "Unread" },
            { value: "mention", label: isZh ? "提及" : "Mentions" },
            { value: "system", label: isZh ? "系统" : "System" },
          ]}
        />
      </div>

      <div className="tone-scrollbar max-h-[360px] divide-y divide-[var(--tone-border-subtle)] overflow-y-auto">
        {filtered.length === 0 ? (
          <div
            style={{ fontSize: "var(--tone-text-caption)" }}
            className="py-10 text-center text-[var(--tone-ink-muted)]"
          >
            {isZh ? "暂无通知" : "No notifications"}
          </div>
        ) : (
          filtered.map((item) => {
            const handleActivate = () => {
              if (!item.read) onMarkRead?.(item.id);
              onSelectItem?.(item);
            };
            return (
              <div
                key={item.id}
                className={toneCn(
                  "flex items-start gap-2.5 px-3.5 py-3 transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)]",
                  !item.read && "bg-[var(--tone-bg-subtle)]"
                )}
              >
                <div className="relative mt-0.5 shrink-0">
                  {item.actor ? (
                    <ToneAvatar name={item.actor} size="xs" />
                  ) : (
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]">
                      <Cpu size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </span>
                  )}
                  {!item.read && (
                    <span
                      aria-hidden="true"
                      className="tone-pop-in absolute -end-0.5 -top-0.5 h-2 w-2 rounded-full bg-[var(--tone-accent)] ring-2 ring-[var(--tone-bg-surface)]"
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <button
                    type="button"
                    onClick={handleActivate}
                    className="tone-focus block w-full cursor-pointer rounded-[var(--tone-radius-sm)] text-start"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        style={{ fontSize: "var(--tone-text-caption)" }}
                        className={toneCn(
                          "truncate text-[var(--tone-ink)]",
                          !item.read ? "font-semibold" : "font-medium"
                        )}
                      >
                        {item.title}
                      </span>
                      <span
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="tone-tabular shrink-0 text-[var(--tone-ink-muted)]"
                      >
                        {item.timestamp}
                      </span>
                    </div>
                    {item.body && (
                      <p
                        style={{ fontSize: "var(--tone-text-caption)" }}
                        className="mt-1 line-clamp-2 leading-relaxed text-[var(--tone-ink-muted)]"
                      >
                        {item.body}
                      </p>
                    )}
                  </button>
                  {item.actionLabel && item.onAction && (
                    <div className="pt-1">
                      <ToneButton
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          item.onAction?.();
                          if (!item.read) onMarkRead?.(item.id);
                        }}
                      >
                        {item.actionLabel}
                      </ToneButton>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <>
        {triggerBtn}
        <ToneSheet
          open={open}
          onClose={() => setOpen(false)}
          side="bottom"
          title={isZh ? "通知中心" : "Notifications"}
        >
          {panelBody}
        </ToneSheet>
      </>
    );
  }

  return (
    <TonePopover
      open={open}
      onOpenChange={setOpen}
      align={align}
      className="w-[min(360px,calc(100vw-16px))] overflow-hidden p-0"
      trigger={triggerBtn}
    >
      {panelBody}
    </TonePopover>
  );
}

/* --- 3.4 ToneActivityFeed (Operational Audit & Change Diff Stream) --- */

export interface ToneActivityDiff {
  field: string;
  before: string;
  after: string;
}

export interface ToneActivityFeedItem {
  id: string;
  /** Sticky date group header, e.g. "今天" / "Today" */
  dateGroup: string;
  actor: string;
  action: string;
  target?: string;
  scope?: string;
  tone?: "neutral" | "success" | "warning" | "danger" | "destructive" | "info";
  timestamp: string;
  changes?: ReadonlyArray<ToneActivityDiff>;
  metadata?: Record<string, unknown>;
}

export interface ToneActivityFeedProps {
  items: ReadonlyArray<ToneActivityFeedItem>;
  searchable?: boolean;
  emptyLabel?: string;
  locale?: ToneLocale;
  className?: string;
}

export function ToneActivityFeed({
  items,
  searchable = false,
  emptyLabel,
  locale: localeProp,
  className = "",
}: ToneActivityFeedProps) {
  const _toneLocale = useToneLocale(localeProp);
  const isZh = _toneLocale === "zh" || _toneLocale === "zh-tw";
  const [query, setQuery] = React.useState("");
  const [expandedIds, setExpandedIds] = React.useState<Set<string>>(() => new Set());

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const grouped = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? items.filter((item) =>
          `${item.actor} ${item.action} ${item.target ?? ""} ${item.scope ?? ""}`
            .toLowerCase()
            .includes(q)
        )
      : items;
    const map = new Map<string, ToneActivityFeedItem[]>();
    for (const item of filtered) {
      const arr = map.get(item.dateGroup) ?? [];
      arr.push(item);
      map.set(item.dateGroup, arr);
    }
    return [...map.entries()];
  }, [items, query]);

  return (
    <div className={toneCn("space-y-3", className)}>
      {searchable && (
        <ToneInput
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          clearable
          onClear={() => setQuery("")}
          leadingIcon={<Search size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />}
          placeholder={isZh ? "筛选日志…" : "Filter activity…"}
        />
      )}

      {grouped.length === 0 ? (
        <div
          style={{ fontSize: "var(--tone-text-caption)" }}
          className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] py-10 text-center text-[var(--tone-ink-muted)]"
        >
          {emptyLabel ?? (isZh ? "暂无记录" : "No activity")}
        </div>
      ) : (
        <div data-slot="card" className="tone-card overflow-hidden">
          {grouped.map(([groupLabel, groupItems]) => (
            <div key={groupLabel}>
              <div
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="sticky top-0 z-10 border-y border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-1.5 font-semibold text-[var(--tone-ink-muted)] first:border-t-0"
              >
                {groupLabel}
              </div>
              <div className="divide-y divide-[var(--tone-border-subtle)]">
                {groupItems.map((item) => {
                  const hasDetails = Boolean(
                    (item.changes && item.changes.length > 0) || item.metadata
                  );
                  const isOpen = expandedIds.has(item.id);
                  const badgeTone =
                    item.tone === "danger" || item.tone === "destructive"
                      ? "destructive"
                      : item.tone === "warning"
                        ? "warning"
                        : item.tone === "success"
                          ? "success"
                          : item.tone === "info"
                            ? "info"
                            : "neutral";

                  return (
                    <div key={item.id} className="px-4 py-3">
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <div className="flex min-w-0 flex-1 items-center gap-2.5">
                          <ToneAvatar name={item.actor} size="xs" />
                          <div className="min-w-0 flex-1">
                            <div
                              style={{ fontSize: "var(--tone-text-caption)" }}
                              className="flex flex-wrap items-center gap-1.5 text-[var(--tone-ink)]"
                            >
                              <span className="font-semibold">{item.actor}</span>
                              <span className="text-[var(--tone-ink-secondary)]">
                                {item.action}
                              </span>
                              {item.target && (
                                <code
                                  style={{
                                    fontFamily: "var(--tone-font-mono)",
                                    fontSize: "var(--tone-text-sm)",
                                  }}
                                  className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[var(--tone-ink)]"
                                >
                                  {item.target}
                                </code>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          {item.scope && <ToneBadge tone={badgeTone}>{item.scope}</ToneBadge>}
                          <span
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="tone-tabular text-[var(--tone-ink-muted)]"
                          >
                            {item.timestamp}
                          </span>
                          {hasDetails && (
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() => toggleExpand(item.id)}
                              style={{ fontSize: "var(--tone-text-sm)" }}
                              className="tone-focus tone-pressable tone-touch-target inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] px-2 py-0.5 text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
                            >
                              <span>
                                {isZh ? (isOpen ? "收起" : "详情") : isOpen ? "Hide" : "Diff"}
                              </span>
                              <ChevronDown
                                size={11}
                                strokeWidth={TONE_ICON_STROKE}
                                absoluteStrokeWidth
                                data-state={isOpen ? "open" : "closed"}
                                className="tone-chevron"
                              />
                            </button>
                          )}
                        </div>
                      </div>

                      {hasDetails && (
                        <ToneCollapse open={isOpen} unmountOnExit>
                          <div className="ms-8 mt-2.5 space-y-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3">
                            {item.changes && item.changes.length > 0 && (
                              <div className="space-y-1.5">
                                {item.changes.map((c, idx) => (
                                  <div
                                    key={`${c.field}-${idx}`}
                                    style={{ fontSize: "var(--tone-text-sm)" }}
                                    className="flex flex-wrap items-center gap-2"
                                  >
                                    <span
                                      style={{ fontFamily: "var(--tone-font-mono)" }}
                                      className="font-medium text-[var(--tone-ink-muted)]"
                                    >
                                      {c.field}
                                    </span>
                                    <span className="inline-flex items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-danger-soft)] px-1.5 py-0.5 font-mono text-[var(--tone-danger-ink)] line-through">
                                      {c.before}
                                    </span>
                                    <span className="text-[var(--tone-ink-muted)]">→</span>
                                    <span className="inline-flex items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-soft)] px-1.5 py-0.5 font-mono text-[var(--tone-success-ink)]">
                                      {c.after}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}
                            {item.metadata &&
                              (() => {
                                const serializedMeta = safePatternJsonStringify(item.metadata);
                                return (
                                  <div className="space-y-1">
                                    <div className="flex items-center justify-between">
                                      <span
                                        style={{ fontSize: "var(--tone-text-sm)" }}
                                        className="font-semibold text-[var(--tone-ink-muted)]"
                                      >
                                        {isZh ? "JSON 上下文" : "JSON Context"}
                                      </span>
                                      <ToneCopyButton
                                        value={serializedMeta}
                                        label={isZh ? "复制" : "Copy"}
                                        copiedLabel={isZh ? "已复制" : "Copied"}
                                        size="sm"
                                        variant="ghost"
                                      />
                                    </div>
                                    <pre
                                      style={{
                                        fontFamily: "var(--tone-font-mono)",
                                        fontSize: "var(--tone-text-sm)",
                                      }}
                                      className="tone-scrollbar max-h-36 overflow-auto rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink-secondary)]"
                                    >
                                      {serializedMeta}
                                    </pre>
                                  </div>
                                );
                              })()}
                          </div>
                        </ToneCollapse>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* --- 3.5 ToneKanbanBoard (Swimlane Board with WIP Guard, Collapse & Keyboard/Drag Move) --- */

export interface ToneKanbanCard {
  id: string;
  columnId: string;
  code?: string;
  title: string;
  description?: string;
  priority?: "low" | "medium" | "high" | "urgent";
  assignee?: string;
  tags?: ReadonlyArray<string>;
  meta?: React.ReactNode;
}

export interface ToneKanbanColumn {
  id: string;
  title: string;
  dotColor?: string;
  wipLimit?: number;
}

export interface ToneKanbanBoardProps {
  columns: ReadonlyArray<ToneKanbanColumn>;
  cards: ReadonlyArray<ToneKanbanCard>;
  onMoveCard?: (cardId: string, toColumnId: string) => void;
  onSelectCard?: (card: ToneKanbanCard) => void;
  onAddCard?: (columnId: string, title: string) => void;
  selectedCardId?: string | null;
  density?: "comfortable" | "compact";
  locale?: ToneLocale;
  className?: string;
}

const KANBAN_PRIORITY_STYLE: Record<
  NonNullable<ToneKanbanCard["priority"]>,
  { labelZh: string; labelEn: string; tone: "neutral" | "info" | "warning" | "destructive" }
> = {
  low: { labelZh: "低", labelEn: "Low", tone: "neutral" },
  medium: { labelZh: "中", labelEn: "Med", tone: "info" },
  high: { labelZh: "高", labelEn: "High", tone: "warning" },
  urgent: { labelZh: "紧急", labelEn: "Urgent", tone: "destructive" },
};

function KanbanDroppableColumn({
  id,
  title,
  disabled,
  children,
}: {
  id: string;
  title: string;
  disabled: boolean;
  children: (isDropTarget: boolean) => React.ReactNode;
}) {
  const { ref, isDropTarget } = useDroppable({ id, disabled });
  return (
    <section
      ref={ref}
      aria-label={title}
      className={toneCn(
        "flex w-[276px] shrink-0 flex-col rounded-[var(--tone-radius-xl)] border transition-colors",
        isDropTarget
          ? "border-[var(--tone-accent)] bg-[var(--tone-accent-soft)]"
          : "border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]"
      )}
    >
      {children(isDropTarget)}
    </section>
  );
}

function KanbanDraggableCard({
  card,
  colIdx,
  columnCount,
  isSelected,
  density,
  isZh,
  canMove,
  onSelectCard,
  onMoveByDelta,
}: {
  card: ToneKanbanCard;
  colIdx: number;
  columnCount: number;
  isSelected: boolean;
  density: "comfortable" | "compact";
  isZh: boolean;
  canMove: boolean;
  onSelectCard?: (card: ToneKanbanCard) => void;
  onMoveByDelta: (card: ToneKanbanCard, delta: -1 | 1) => void;
}) {
  const { ref, isDragging } = useDraggable({
    id: card.id,
    disabled: !canMove,
    data: { columnId: card.columnId },
  });
  const pri = card.priority ? KANBAN_PRIORITY_STYLE[card.priority] : null;

  return (
    <div
      ref={ref}
      role={onSelectCard ? "button" : undefined}
      tabIndex={0}
      onClick={() => onSelectCard?.(card)}
      onKeyDown={(e) => {
        if (e.target !== e.currentTarget || isImeComposing(e)) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelectCard?.(card);
        } else if (e.key === "ArrowLeft" && (e.altKey || e.shiftKey)) {
          e.preventDefault();
          onMoveByDelta(card, -1);
        } else if (e.key === "ArrowRight" && (e.altKey || e.shiftKey)) {
          e.preventDefault();
          onMoveByDelta(card, 1);
        }
      }}
      className={toneCn(
        "group tone-focus cursor-pointer rounded-[var(--tone-radius-lg)] border bg-[var(--tone-bg-surface)] text-start transition-colors",
        density === "compact" ? "space-y-1.5 p-2.5" : "space-y-2.5 p-3",
        isDragging
          ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-elevated)] shadow-[var(--tone-shadow-lg)] ring-2 ring-[var(--tone-ring)]"
          : isSelected
            ? "border-[var(--tone-border-strong)] bg-[var(--tone-bg-selected)]"
            : "border-[var(--tone-border)] shadow-[var(--tone-shadow-xs)] hover:border-[var(--tone-border-hover)]"
      )}
    >
      <div className="flex items-center justify-between gap-2">
        {card.code ? (
          <span
            style={{
              fontFamily: "var(--tone-font-mono)",
              fontSize: "var(--tone-text-sm)",
            }}
            className="tone-tabular text-[var(--tone-ink-muted)]"
          >
            {card.code}
          </span>
        ) : (
          <span />
        )}

        <div className="flex items-center gap-1">
          {pri && <ToneBadge tone={pri.tone}>{isZh ? pri.labelZh : pri.labelEn}</ToneBadge>}
          {canMove && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="tone-hover-reveal flex items-center gap-1"
            >
              {colIdx > 0 && (
                <button
                  type="button"
                  aria-label={isZh ? "移至上一列" : "Move to previous column"}
                  onClick={() => onMoveByDelta(card, -1)}
                  className="tone-focus tone-pressable tone-press-icon inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] [@media(hover:none),(pointer:coarse)]:h-11 [@media(hover:none),(pointer:coarse)]:w-11"
                >
                  <ChevronLeft size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </button>
              )}
              {colIdx < columnCount - 1 && (
                <button
                  type="button"
                  aria-label={isZh ? "移至下一列" : "Move to next column"}
                  onClick={() => onMoveByDelta(card, 1)}
                  className="tone-focus tone-pressable tone-press-icon inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] [@media(hover:none),(pointer:coarse)]:h-11 [@media(hover:none),(pointer:coarse)]:w-11"
                >
                  <ChevronRight size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <div
        style={{ fontSize: "var(--tone-text-caption)" }}
        className="leading-snug font-medium text-[var(--tone-ink)]"
      >
        {card.title}
      </div>

      {density !== "compact" && card.description && (
        <p
          style={{ fontSize: "var(--tone-text-caption)" }}
          className="line-clamp-2 text-[var(--tone-ink-muted)]"
        >
          {card.description}
        </p>
      )}

      {(card.tags?.length || card.assignee || card.meta) && (
        <div className="flex items-center justify-between gap-2 pt-0.5">
          <div className="flex min-w-0 flex-wrap items-center gap-1">
            {card.tags?.slice(0, 2).map((tag) => (
              <span
                key={tag}
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="inline-flex items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[var(--tone-ink-muted)]"
              >
                {tag}
              </span>
            ))}
            {card.meta}
          </div>
          {card.assignee && <ToneAvatar name={card.assignee} size="xs" />}
        </div>
      )}
    </div>
  );
}

export function ToneKanbanBoard({
  columns,
  cards,
  onMoveCard,
  onSelectCard,
  onAddCard,
  selectedCardId,
  density = "comfortable",
  locale: localeProp,
  className = "",
}: ToneKanbanBoardProps) {
  const _toneLocale = useToneLocale(localeProp);
  const isZh = _toneLocale === "zh" || _toneLocale === "zh-tw";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const [collapsedCols, setCollapsedCols] = React.useState<Set<string>>(() => new Set());
  const [addingColId, setAddingColId] = React.useState<string | null>(null);
  const [newCardTitle, setNewCardTitle] = React.useState("");

  const toggleCol = (id: string) => {
    setCollapsedCols((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const moveByDelta = (card: ToneKanbanCard, delta: -1 | 1) => {
    if (!onMoveCard) return;
    const idx = columns.findIndex((c) => c.id === card.columnId);
    const nextCol = columns[idx + delta];
    if (nextCol) {
      onMoveCard(card.id, nextCol.id);
      triggerToneHaptic("selection");
      triggerToneSound("tick");
    }
  };

  const submitAdd = (colId: string) => {
    const trimmed = newCardTitle.trim();
    if (!trimmed || !onAddCard) return;
    onAddCard(colId, trimmed);
    setNewCardTitle("");
    setAddingColId(null);
    triggerToneHaptic("success");
  };

  return (
    <DragDropProvider
      onDragEnd={(event) => {
        if (event.canceled || !onMoveCard) return;
        const sourceId = event.operation.source?.id;
        const targetId = event.operation.target?.id;
        if (sourceId !== undefined && targetId !== undefined) {
          onMoveCard(String(sourceId), String(targetId));
          triggerToneHaptic("selection");
          triggerToneSound("pop");
        }
      }}
    >
      <div
        className={toneCn(
          "tone-scrollbar flex items-stretch gap-3 overflow-x-auto pb-2",
          className
        )}
      >
        {columns.map((col, colIdx) => {
          const colCards = cards.filter((c) => c.columnId === col.id);
          const isCollapsed = collapsedCols.has(col.id);
          const overWip = col.wipLimit !== undefined && colCards.length > col.wipLimit;

          if (isCollapsed) {
            return (
              <motion.button
                key={`${col.id}-collapsed`}
                type="button"
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={resolveToneTransition(
                  { duration: TONE_DURATIONS.control, ease: TONE_EASE_OUT },
                  motionMode
                )}
                onClick={() => toggleCol(col.id)}
                aria-label={isZh ? `展开列 ${col.title}` : `Expand column ${col.title}`}
                className="tone-focus flex w-11 shrink-0 cursor-pointer flex-col items-center gap-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-3 text-[var(--tone-ink-muted)] transition-colors hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: col.dotColor ?? "var(--tone-ink-faint)" }}
                />
                <span
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="tone-tabular font-semibold text-[var(--tone-ink)]"
                >
                  {colCards.length}
                </span>
                <span
                  style={{ fontSize: "var(--tone-text-sm)", writingMode: "vertical-rl" }}
                  className="font-medium tracking-wide"
                >
                  {col.title}
                </span>
              </motion.button>
            );
          }

          return (
            <KanbanDroppableColumn
              key={col.id}
              id={col.id}
              title={col.title}
              disabled={!onMoveCard}
            >
              {() => (
                <>
                  {/* Column Header */}
                  <div
                    className={toneCn(
                      "flex items-center justify-between gap-2 rounded-t-[var(--tone-radius-xl)] border-b px-3 py-2.5",
                      overWip
                        ? "border-[var(--tone-warning-border)] bg-[var(--tone-bg-subtle)]"
                        : "border-[var(--tone-border-subtle)]"
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: col.dotColor ?? "var(--tone-ink-faint)" }}
                      />
                      <span
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="truncate font-semibold text-[var(--tone-ink)]"
                      >
                        {col.title}
                      </span>
                      <span
                        style={{
                          fontSize: "var(--tone-text-sm)",
                          fontFamily: "var(--tone-font-mono)",
                        }}
                        className={toneCn(
                          "tone-tabular rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 font-medium",
                          overWip
                            ? "text-[var(--tone-warning-ink)]"
                            : "bg-[var(--tone-bg-muted)] text-[var(--tone-ink-muted)]"
                        )}
                      >
                        {colCards.length}
                        {col.wipLimit !== undefined ? `/${col.wipLimit}` : ""}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-0.5">
                      {overWip && (
                        <AlertTriangle
                          size={12}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                          className="me-1 text-[var(--tone-warning-ink)]"
                        />
                      )}
                      {onAddCard && (
                        <button
                          type="button"
                          aria-label={isZh ? "新建卡片" : "Add card"}
                          onClick={() => {
                            setAddingColId(addingColId === col.id ? null : col.id);
                            setNewCardTitle("");
                          }}
                          className="tone-focus tone-pressable tone-press-icon inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] [@media(hover:none),(pointer:coarse)]:h-11 [@media(hover:none),(pointer:coarse)]:w-11"
                        >
                          <Plus size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        </button>
                      )}
                      <button
                        type="button"
                        aria-label={isZh ? "折叠列" : "Collapse column"}
                        onClick={() => toggleCol(col.id)}
                        className="tone-focus tone-pressable tone-press-icon inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-faint)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] [@media(hover:none),(pointer:coarse)]:h-11 [@media(hover:none),(pointer:coarse)]:w-11"
                      >
                        <PanelLeftClose
                          size={12}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                        />
                      </button>
                    </div>
                  </div>

                  {/* Cards Stack */}
                  <div className="flex flex-1 flex-col gap-2 p-2.5">
                    {onAddCard && (
                      <ToneCollapse open={addingColId === col.id} unmountOnExit>
                        <div className="space-y-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2.5 shadow-[var(--tone-shadow-xs)]">
                          <ToneInput
                            autoFocus
                            value={newCardTitle}
                            onChange={(e) => setNewCardTitle(e.target.value)}
                            placeholder={isZh ? "任务标题…" : "Card title…"}
                            onKeyDown={(e) => {
                              if (isImeComposing(e)) return;
                              if (e.key === "Enter") {
                                e.preventDefault();
                                submitAdd(col.id);
                              } else if (e.key === "Escape") {
                                setAddingColId(null);
                              }
                            }}
                          />
                          <div className="flex justify-end gap-1.5">
                            <ToneButton
                              variant="ghost"
                              size="sm"
                              onClick={() => setAddingColId(null)}
                            >
                              {isZh ? "取消" : "Cancel"}
                            </ToneButton>
                            <ToneButton
                              variant="primary"
                              size="sm"
                              disabled={!newCardTitle.trim()}
                              onClick={() => submitAdd(col.id)}
                            >
                              {isZh ? "添加" : "Add"}
                            </ToneButton>
                          </div>
                        </div>
                      </ToneCollapse>
                    )}

                    {colCards.map((card) => (
                      <KanbanDraggableCard
                        key={card.id}
                        card={card}
                        colIdx={colIdx}
                        columnCount={columns.length}
                        isSelected={selectedCardId === card.id}
                        density={density}
                        isZh={isZh}
                        canMove={Boolean(onMoveCard)}
                        onSelectCard={onSelectCard}
                        onMoveByDelta={moveByDelta}
                      />
                    ))}
                  </div>
                </>
              )}
            </KanbanDroppableColumn>
          );
        })}
      </div>
    </DragDropProvider>
  );
}

/* --- 3.6 TonePermissionMatrix (RBAC 2D Matrix with Inherited Locks & Floating Glass Save Bar) --- */

export interface TonePermissionRole {
  id: string;
  label: string;
  description?: string;
}

export interface TonePermissionResource {
  id: string;
  group?: string;
  label: string;
  description?: string;
}

/** Map of `roleId -> resourceId -> boolean` */
export type TonePermissionMap = Record<string, Record<string, boolean>>;

export interface TonePermissionMatrixProps {
  roles: ReadonlyArray<TonePermissionRole>;
  resources: ReadonlyArray<TonePermissionResource>;
  value: TonePermissionMap;
  /** Inherited locks: `roleId -> resourceId -> true` (cannot be toggled locally) */
  inherited?: TonePermissionMap;
  onChange?: (next: TonePermissionMap) => void;
  /** When supplied, tracks dirty delta and reveals an overlay glass ToneFloatingBar */
  onSave?: (next: TonePermissionMap) => void;
  locale?: ToneLocale;
  className?: string;
}

export function TonePermissionMatrix({
  roles,
  resources,
  value,
  inherited,
  onChange,
  onSave,
  locale: localeProp,
  className = "",
}: TonePermissionMatrixProps) {
  const _toneLocale = useToneLocale(localeProp);
  const isZh = _toneLocale === "zh" || _toneLocale === "zh-tw";
  const [draft, setDraft] = React.useState<TonePermissionMap>(value);
  const lastValueSigRef = React.useRef<string>("");

  const valueSignature = React.useMemo(() => {
    const roleKeys = Object.keys(value).sort();
    return roleKeys
      .map((rk) => {
        const resMap = value[rk] ?? {};
        const resKeys = Object.keys(resMap)
          .filter((k) => resMap[k])
          .sort();
        return `${rk}:${resKeys.join(",")}`;
      })
      .join("|");
  }, [value]);

  React.useEffect(() => {
    if (lastValueSigRef.current === "") {
      lastValueSigRef.current = valueSignature;
      return;
    }
    if (lastValueSigRef.current !== valueSignature) {
      lastValueSigRef.current = valueSignature;
      setDraft(value);
    }
  }, [valueSignature, value]);

  const activeMap = onSave ? draft : value;

  const isInherited = React.useCallback(
    (roleId: string, resId: string) => inherited?.[roleId]?.[resId] ?? false,
    [inherited]
  );
  const isAllowed = (roleId: string, resId: string) =>
    isInherited(roleId, resId) || (activeMap[roleId]?.[resId] ?? false);

  const dirtyCount = React.useMemo(() => {
    if (!onSave) return 0;
    let count = 0;
    for (const r of roles) {
      for (const res of resources) {
        if (isInherited(r.id, res.id)) continue;
        if ((draft[r.id]?.[res.id] ?? false) !== (value[r.id]?.[res.id] ?? false)) count += 1;
      }
    }
    return count;
  }, [draft, isInherited, onSave, resources, roles, value]);

  const updateMap = (next: TonePermissionMap) => {
    if (onSave) setDraft(next);
    else onChange?.(next);
  };

  const toggleCell = (roleId: string, resId: string) => {
    if (isInherited(roleId, resId)) return;
    const prevRole = activeMap[roleId] ?? {};
    const next: TonePermissionMap = {
      ...activeMap,
      [roleId]: { ...prevRole, [resId]: !prevRole[resId] },
    };
    updateMap(next);
    triggerToneHaptic("selection");
  };

  const toggleRoleColumn = (roleId: string, checked: boolean) => {
    const prevRole = { ...activeMap[roleId] };
    for (const res of resources) {
      if (!isInherited(roleId, res.id)) prevRole[res.id] = checked;
    }
    updateMap({ ...activeMap, [roleId]: prevRole });
  };

  return (
    <div className={toneCn("space-y-3", className)}>
      <div className="tone-scrollbar overflow-x-auto rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
        <table className="w-full border-collapse text-start">
          <thead>
            <tr className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
              <th
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="sticky start-0 z-10 min-w-[200px] border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-3 font-semibold text-[var(--tone-ink-secondary)]"
              >
                {isZh ? "资源与权限项" : "Resource / Capability"}
              </th>
              {roles.map((role) => {
                const editableRes = resources.filter((res) => !isInherited(role.id, res.id));
                const checkedCount = editableRes.filter((res) => isAllowed(role.id, res.id)).length;
                const allChecked = editableRes.length > 0 && checkedCount === editableRes.length;
                const someChecked = checkedCount > 0 && !allChecked;
                return (
                  <th key={role.id} className="min-w-[110px] px-3 py-2.5 text-center">
                    <div className="flex flex-col items-center gap-1">
                      <span
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="font-semibold text-[var(--tone-ink)]"
                      >
                        {role.label}
                      </span>
                      {editableRes.length > 0 && (
                        <ToneCheckbox
                          ariaLabel={isZh ? `全选 ${role.label}` : `Toggle all for ${role.label}`}
                          checked={allChecked ? true : someChecked ? "indeterminate" : false}
                          onCheckedChange={(checked) => toggleRoleColumn(role.id, checked)}
                        />
                      )}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--tone-border-subtle)]">
            {resources.map((res) => (
              <tr key={res.id} className="transition-colors hover:bg-[var(--tone-bg-hover)]">
                <td className="sticky start-0 z-10 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-4 py-2.5">
                  <div
                    style={{ fontSize: "var(--tone-text-caption)" }}
                    className="font-medium text-[var(--tone-ink)]"
                  >
                    {res.label}
                  </div>
                  {res.description && (
                    <div
                      style={{ fontSize: "var(--tone-text-caption)" }}
                      className="text-[var(--tone-ink-muted)]"
                    >
                      {res.description}
                    </div>
                  )}
                </td>
                {roles.map((role) => {
                  const locked = isInherited(role.id, res.id);
                  const checked = isAllowed(role.id, res.id);
                  const isDirty =
                    Boolean(onSave) &&
                    !locked &&
                    (draft[role.id]?.[res.id] ?? false) !== (value[role.id]?.[res.id] ?? false);
                  return (
                    <td
                      key={`${role.id}-${res.id}`}
                      className={toneCn(
                        "px-3 py-2.5 text-center transition-colors duration-[var(--tone-dur-micro)]",
                        isDirty && "bg-[var(--tone-accent-soft)]"
                      )}
                    >
                      <div className="inline-flex items-center justify-center">
                        {locked ? (
                          <span
                            title={
                              isZh ? "继承自组织策略，不可局部修改" : "Inherited from org policy"
                            }
                            className="inline-flex h-6 w-6 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-faint)]"
                          >
                            <Lock size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                          </span>
                        ) : (
                          <ToneCheckbox
                            ariaLabel={`${role.label} - ${res.label}`}
                            checked={checked}
                            onCheckedChange={() => toggleCell(role.id, res.id)}
                          />
                        )}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {onSave && (
        <div className="flex justify-center">
          <ToneFloatingBar
            open={dirtyCount > 0}
            count={dirtyCount}
            label={isZh ? "项权限待生效" : "pending changes"}
            onClear={() => setDraft(value)}
            locale={localeProp}
          >
            <ToneButton variant="ghost" size="sm" onClick={() => setDraft(value)}>
              <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{isZh ? "撤销" : "Discard"}</span>
            </ToneButton>
            <ToneButton
              variant="primary"
              size="sm"
              onClick={() => {
                onSave(draft);
                onChange?.(draft);
                triggerToneHaptic("success");
                triggerToneSound("confirm");
              }}
            >
              <Check size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{isZh ? "应用权限" : "Save policy"}</span>
            </ToneButton>
          </ToneFloatingBar>
        </div>
      )}
    </div>
  );
}

/* --- 3.7 ToneApiKeyList (Credential Management List with Masking, Rotation & Expiry) --- */

export interface ToneApiKeyItem {
  id: string;
  name: string;
  prefix: string;
  secret: string;
  scope: string;
  lastUsed?: string;
  expiresAt?: string;
  status?: "active" | "expiring" | "expired";
}

export interface ToneApiKeyListProps {
  items: ReadonlyArray<ToneApiKeyItem>;
  scopes?: ReadonlyArray<{ value: string; label: string }>;
  onCreate?: (payload: { name: string; scope: string }) => ToneApiKeyItem | void;
  onRotate?: (id: string) => void;
  onRevoke?: (id: string) => void;
  locale?: ToneLocale;
  className?: string;
}

export function ToneApiKeyList({
  items,
  scopes,
  onCreate,
  onRotate,
  onRevoke,
  locale: localeProp,
  className = "",
}: ToneApiKeyListProps) {
  const _toneLocale = useToneLocale(localeProp);
  const isZh = _toneLocale === "zh" || _toneLocale === "zh-tw";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const resolvedScopes = scopes ?? [
    { value: "read-write", label: "read-write" },
    { value: "read-only", label: "read-only" },
  ];
  const [name, setName] = React.useState("");
  const [scope, setScope] = React.useState(resolvedScopes[0]?.value ?? "read-write");
  const [revealedIds, setRevealedIds] = React.useState<Set<string>>(() => new Set());
  const [confirmRevokeId, setConfirmRevokeId] = React.useState<string | null>(null);
  const [justCreated, setJustCreated] = React.useState<ToneApiKeyItem | null>(null);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed || !onCreate) return;
    const created = onCreate({ name: trimmed, scope });
    if (created) {
      setJustCreated(created);
      setRevealedIds((prev) => new Set(prev).add(created.id));
    }
    setName("");
    triggerToneHaptic("success");
    triggerToneSound("confirm");
  };

  return (
    <div className={toneCn("space-y-3", className)}>
      {onCreate && (
        <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2">
          <div className="min-w-[180px] flex-1">
            <ToneInput
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => {
                if (isImeComposing(e) && e.key === "Enter") {
                  e.preventDefault();
                }
              }}
              leadingIcon={
                <KeyRound size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              }
              placeholder={isZh ? "密钥名称…" : "Key name…"}
            />
          </div>
          <div className="w-36">
            <ToneSelect size="sm" value={scope} onValueChange={setScope} options={resolvedScopes} />
          </div>
          <ToneButton type="submit" variant="primary" size="md" disabled={!name.trim()}>
            <Plus size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            <span>{isZh ? "生成密钥" : "Create key"}</span>
          </ToneButton>
        </form>
      )}

      <ToneCollapse open={Boolean(justCreated)} unmountOnExit>
        {justCreated && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
            <div className="min-w-0 space-y-0.5">
              <div
                style={{ fontSize: "var(--tone-text-caption)" }}
                className="font-semibold text-[var(--tone-ink)]"
              >
                {isZh ? "请立即复制" : "Copy now"}
              </div>
              <code
                style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
                className="block truncate text-[var(--tone-ink)]"
              >
                {justCreated.secret}
              </code>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              <ToneCopyButton
                value={justCreated.secret}
                label={isZh ? "复制完整密钥" : "Copy secret"}
                copiedLabel={isZh ? "已复制" : "Copied"}
                variant="secondary"
                size="sm"
              />
              <button
                type="button"
                aria-label={isZh ? "关闭提示" : "Dismiss"}
                onClick={() => setJustCreated(null)}
                className="tone-focus tone-touch-target inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
              >
                <X size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </div>
          </div>
        )}
      </ToneCollapse>

      <div
        data-slot="card"
        className="tone-card divide-y divide-[var(--tone-border-subtle)] overflow-hidden"
      >
        {items.length === 0 ? (
          <div
            style={{ fontSize: "var(--tone-text-caption)" }}
            className="py-8 text-center text-[var(--tone-ink-muted)]"
          >
            {isZh ? "暂无密钥" : "No API keys"}
          </div>
        ) : (
          items.map((item) => {
            const revealed = revealedIds.has(item.id);
            const isConfirming = confirmRevokeId === item.id;
            return (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
              >
                <div className="min-w-[min(100%,14rem)] flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      style={{ fontSize: "var(--tone-text-caption)" }}
                      className="min-w-0 font-medium break-words text-[var(--tone-ink)]"
                    >
                      {item.name}
                    </span>
                    <ToneBadge tone="neutral">{item.scope}</ToneBadge>
                    {item.status === "expiring" && (
                      <ToneBadge tone="warning">{isZh ? "即将过期" : "Expiring"}</ToneBadge>
                    )}
                    {item.status === "expired" && (
                      <ToneBadge tone="destructive">{isZh ? "已过期" : "Expired"}</ToneBadge>
                    )}
                  </div>
                  <div
                    style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
                    className="flex flex-wrap items-center gap-2 text-[var(--tone-ink-muted)]"
                  >
                    <span className="min-w-0 break-all">
                      {revealed ? item.secret : `${item.prefix}••••••••••••`}
                    </span>
                    {item.lastUsed && (
                      <>
                        <span>·</span>
                        <span>{item.lastUsed}</span>
                      </>
                    )}
                    {item.expiresAt && (
                      <>
                        <span>·</span>
                        <span>{isZh ? `到期 ${item.expiresAt}` : `Exp ${item.expiresAt}`}</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex max-w-full shrink-0 flex-wrap items-center gap-1.5">
                  <ToneButton
                    variant="ghost"
                    size="icon"
                    aria-label={
                      revealed ? (isZh ? "隐藏密钥" : "Hide key") : isZh ? "显示密钥" : "Reveal key"
                    }
                    onClick={() => toggleReveal(item.id)}
                  >
                    {revealed ? (
                      <EyeOff size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    ) : (
                      <Eye size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    )}
                  </ToneButton>
                  <ToneCopyButton
                    value={item.secret}
                    label={isZh ? "复制" : "Copy"}
                    copiedLabel={isZh ? "已复制" : "Copied"}
                    variant="secondary"
                    size="sm"
                  />
                  {onRotate && (
                    <ToneButton variant="ghost" size="sm" onClick={() => onRotate(item.id)}>
                      <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      <span>{isZh ? "轮换" : "Rotate"}</span>
                    </ToneButton>
                  )}
                  {onRevoke && (
                    <AnimatePresence mode="wait" initial={false}>
                      {isConfirming ? (
                        <motion.div
                          key="confirm"
                          initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                          transition={resolveToneTransition(
                            { duration: TONE_DURATIONS.control, ease: TONE_EASE_OUT },
                            motionMode
                          )}
                          className="inline-flex items-center gap-1"
                        >
                          <ToneButton
                            variant="ghost"
                            size="sm"
                            onClick={() => setConfirmRevokeId(null)}
                          >
                            {isZh ? "取消" : "Cancel"}
                          </ToneButton>
                          <ToneButton
                            variant="destructive"
                            size="sm"
                            onClick={() => {
                              onRevoke(item.id);
                              setConfirmRevokeId(null);
                            }}
                          >
                            {isZh ? "确认吊销" : "Confirm"}
                          </ToneButton>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="revoke"
                          initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
                          transition={resolveToneTransition(
                            { duration: TONE_DURATIONS.micro, ease: TONE_EASE_OUT },
                            motionMode
                          )}
                          className="inline-flex"
                        >
                          <ToneButton
                            variant="ghost"
                            size="icon"
                            aria-label={isZh ? "吊销密钥" : "Revoke key"}
                            onClick={() => setConfirmRevokeId(item.id)}
                          >
                            <Trash2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                          </ToneButton>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

/* --- 3.8 TonePricingTable (Monochrome Rolling Pricing Tiers + Optional Sticky Comparison Matrix) --- */

export interface TonePricingTier {
  id: string;
  name: string;
  description?: string;
  monthlyPrice: number | string;
  yearlyPrice?: number | string;
  unit?: string;
  badge?: string;
  featured?: boolean;
  ctaLabel: string;
  features: ReadonlyArray<string>;
}

export interface TonePricingComparisonRow {
  id: string;
  label: string;
  values: Record<string, boolean | string>;
}

export interface TonePricingTableProps {
  tiers: ReadonlyArray<TonePricingTier>;
  billing?: "monthly" | "yearly";
  defaultBilling?: "monthly" | "yearly";
  onBillingChange?: (billing: "monthly" | "yearly") => void;
  yearlySavingsLabel?: string;
  currencyPrefix?: string;
  onSelectTier?: (tier: TonePricingTier, billing: "monthly" | "yearly") => void;
  comparisonRows?: ReadonlyArray<TonePricingComparisonRow>;
  locale?: ToneLocale;
  className?: string;
}

export function TonePricingTable({
  tiers,
  billing: controlledBilling,
  defaultBilling = "yearly",
  onBillingChange,
  yearlySavingsLabel,
  currencyPrefix = "$",
  onSelectTier,
  comparisonRows,
  locale: localeProp,
  className = "",
}: TonePricingTableProps) {
  const _toneLocale = useToneLocale(localeProp);
  const isZh = _toneLocale === "zh" || _toneLocale === "zh-tw";
  const [internalBilling, setInternalBilling] = React.useState<"monthly" | "yearly">(
    defaultBilling
  );
  const billing = controlledBilling ?? internalBilling;

  const setBilling = (next: "monthly" | "yearly") => {
    if (controlledBilling === undefined) setInternalBilling(next);
    onBillingChange?.(next);
  };

  const hasYearly = tiers.some((t) => t.yearlyPrice !== undefined);

  return (
    <div className={toneCn("space-y-6", className)}>
      {hasYearly && (
        <div className="flex justify-center">
          <ToneSegmentedControl<"monthly" | "yearly">
            size="sm"
            value={billing}
            onChange={setBilling}
            ariaLabel={isZh ? "计费周期" : "Billing cycle"}
            options={[
              { value: "monthly", label: isZh ? "按月计费" : "Monthly" },
              {
                value: "yearly",
                label: yearlySavingsLabel ?? (isZh ? "按年 −20%" : "Yearly −20%"),
              },
            ]}
          />
        </div>
      )}

      <div
        className={toneCn(
          "grid grid-cols-1 gap-4",
          tiers.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
        )}
      >
        {tiers.map((tier) => {
          const activePrice =
            billing === "yearly" && tier.yearlyPrice !== undefined
              ? tier.yearlyPrice
              : tier.monthlyPrice;

          return (
            <div
              key={tier.id}
              data-slot="card"
              className={toneCn(
                "tone-card flex flex-col justify-between gap-6 p-6 text-[var(--tone-ink)]",
                tier.featured && "border-[var(--tone-border-strong)] shadow-[var(--tone-shadow-md)]"
              )}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span style={{ fontSize: "var(--tone-text-base)" }} className="font-semibold">
                    {tier.name}
                  </span>
                  {tier.badge && (
                    <ToneBadge tone={tier.featured ? "accent" : "neutral"}>{tier.badge}</ToneBadge>
                  )}
                </div>

                {tier.description && (
                  <p
                    style={{ fontSize: "var(--tone-text-caption)" }}
                    className="text-[var(--tone-ink-muted)]"
                  >
                    {tier.description}
                  </p>
                )}

                <div className="flex items-baseline gap-1">
                  <span
                    style={{ fontFamily: "var(--tone-font-sans)" }}
                    className="tone-tabular text-3xl font-semibold tracking-[var(--tone-tracking-display)]"
                  >
                    {typeof activePrice === "number" ? (
                      <ToneRollingNumber value={activePrice} prefix={currencyPrefix} />
                    ) : (
                      activePrice
                    )}
                  </span>
                  {tier.unit && (
                    <span
                      style={{ fontSize: "var(--tone-text-sm)" }}
                      className="text-[var(--tone-ink-muted)]"
                    >
                      {tier.unit}
                    </span>
                  )}
                </div>

                <ul className="space-y-2 border-t border-[var(--tone-border-subtle)] pt-4 text-[length:var(--tone-text-caption)]">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <Check
                        size={13}
                        strokeWidth={TONE_ICON_STROKE}
                        absoluteStrokeWidth
                        className={toneCn(
                          "shrink-0",
                          tier.featured
                            ? "text-[var(--tone-accent-ink)]"
                            : "text-[var(--tone-ink-muted)]"
                        )}
                      />
                      <span className="text-[var(--tone-ink-secondary)]">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <ToneButton
                variant={tier.featured ? "primary" : "secondary"}
                size="md"
                className="w-full"
                onClick={() => {
                  triggerToneHaptic("selection");
                  triggerToneSound("confirm");
                  onSelectTier?.(tier, billing);
                }}
              >
                {tier.ctaLabel}
              </ToneButton>
            </div>
          );
        })}
      </div>

      {comparisonRows && comparisonRows.length > 0 && (
        <div data-slot="card" className="tone-card tone-scrollbar overflow-x-auto">
          <table className="w-full border-collapse text-start">
            <thead>
              <tr className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
                <th
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="sticky start-0 z-10 min-w-[180px] border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-2.5 font-semibold text-[var(--tone-ink-secondary)]"
                >
                  {isZh ? "功能对比" : "Feature Comparison"}
                </th>
                {tiers.map((tier) => (
                  <th
                    key={tier.id}
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="min-w-[110px] px-4 py-2.5 text-center font-semibold text-[var(--tone-ink)]"
                  >
                    {tier.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--tone-border-subtle)]">
              {comparisonRows.map((row) => (
                <tr
                  key={row.id}
                  className="transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)]"
                >
                  <td
                    style={{ fontSize: "var(--tone-text-caption)" }}
                    className="sticky start-0 z-10 border-e border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-4 py-2.5 font-medium text-[var(--tone-ink)]"
                  >
                    {row.label}
                  </td>
                  {tiers.map((tier) => {
                    const val = row.values[tier.id];
                    return (
                      <td
                        key={`${row.id}-${tier.id}`}
                        style={{ fontSize: "var(--tone-text-caption)" }}
                        className="tone-tabular px-4 py-2.5 text-center text-[var(--tone-ink-secondary)]"
                      >
                        {val === true ? (
                          <span className="inline-flex items-center justify-center text-[var(--tone-ink)]">
                            <Check size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                          </span>
                        ) : val === false || val === undefined ? (
                          <span className="text-[var(--tone-ink-faint)]">—</span>
                        ) : (
                          val
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
