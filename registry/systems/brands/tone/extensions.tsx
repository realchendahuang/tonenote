"use client";

// Assembled deterministically from ./modules/* by scripts/build-registry.ts.
// Edit source files under registry/systems/brands/tone/modules/ and run `pnpm run build:registry`.

import { DragDropProvider, useDraggable, useDroppable } from "@dnd-kit/react";
import {
  Background,
  BackgroundVariant,
  type Edge as FlowEdge,
  Handle,
  MarkerType,
  MiniMap,
  type Node as FlowNode,
  type NodeProps as FlowNodeProps,
  Position,
  ReactFlow,
  useEdgesState,
  useNodesState,
} from "@xyflow/react";
import { extent as d3Extent } from "d3-array";
import { Delaunay } from "d3-delaunay";
import { scaleLinear as d3ScaleLinear } from "d3-scale";
import {
  area as d3Area,
  curveLinear,
  curveMonotoneX,
  curveStepAfter,
  line as d3Line,
} from "d3-shape";
import {
  addDays as dfAddDays,
  differenceInCalendarDays,
  format as dfFormat,
  isValid as dfIsValid,
  parseISO,
} from "date-fns";
import { diffWordsWithSpace, structuredPatch } from "diff";
import {
  AlertCircle,
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowUpRight,
  Bell,
  BellOff,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Code2,
  Columns3,
  CornerDownLeft,
  Cpu,
  Database,
  Download,
  Eye,
  EyeOff,
  FileDiff,
  Filter,
  GitCompareArrows,
  Globe,
  GripHorizontal,
  GripVertical,
  Keyboard,
  KeyRound,
  Layers,
  ListTree,
  Lock,
  Maximize2,
  Menu,
  MessageSquare,
  Minimize2,
  Minus,
  Monitor,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRight,
  PanelRightClose,
  PanelRightOpen,
  Pencil,
  Pin,
  Plus,
  RefreshCw,
  RotateCcw,
  Save,
  Scissors,
  Search,
  Send,
  Slash,
  SlidersHorizontal,
  Smartphone,
  Square,
  Terminal,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  UnfoldVertical,
  Wrench,
  X,
  XCircle,
} from "lucide-react";
import {
  animate,
  AnimatePresence,
  LayoutGroup,
  motion,
  useMotionValue,
  useTransform,
} from "motion/react";
import * as React from "react";
import {
  Group as ResizableGroup,
  Panel as ResizablePanel,
  Separator as ResizableSeparator,
  useGroupRef,
} from "react-resizable-panels";
import {
  formatToneNumber,
  isImeComposing,
  isToneEditableTarget,
  resolveToneLocaleDirection,
  resolveToneTransition,
  sanitizeToneSafeHref,
  TONE_BREAKPOINTS,
  TONE_DURATIONS,
  TONE_EASE_OUT,
  TONE_ENTER_TRANSITION,
  TONE_EXIT_TRANSITION,
  TONE_ICON_STROKE,
  TONE_INSTANT_TRANSITION,
  TONE_PAGE_EXIT_TRANSITION,
  TONE_REDUCED_TRANSITION,
  TONE_SPRING_FLUID,
  TONE_SPRING_GENTLE,
  TONE_SPRING_SNAPPY,
  TONE_SPRING_TACTILE,
  TONE_STAGGER,
  ToneAlert,
  ToneApprovalCard,
  ToneAvatar,
  ToneAvatarGroup,
  ToneBadge,
  ToneButton,
  ToneCheckbox,
  ToneCitationChip,
  type ToneCitationChipProps,
  type ToneCitationChipVariant,
  type ToneCitationSource,
  toneCn,
  ToneCodeBlock,
  type ToneCodeLanguage,
  ToneCollapse,
  ToneCopyButton,
  ToneDialog,
  ToneEmptyState,
  ToneFileIcon,
  ToneFloatingBar,
  ToneGlass,
  ToneGlassSurfaceProvider,
  ToneHoverCard,
  ToneIcon,
  ToneInput,
  ToneKbd,
  type ToneLocale,
  TonePopover,
  TonePortal,
  ToneRollingNumber,
  ToneScrollHeader,
  ToneSegmentedControl,
  ToneSelect,
  ToneSheet,
  ToneSpinner,
  toneStaggerDelay,
  ToneSwitch,
  ToneTooltip,
  ToneTooltipProvider,
  ToneTransitionPanel,
  type ToneVirtualElement,
  triggerToneHaptic,
  triggerToneSound,
  useDialogA11y,
  useModalStack,
  useToneGlassContext,
  useToneIsMobile,
  useToneLocale,
  useToneMotionMode,
  useTonePillScrub,
  useToneVirtualFloating,
} from "./primitives";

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
} from "./primitives";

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

export { ToneStatusView, type ToneStatusKind, type ToneStatusViewProps } from "./primitives";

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

/* ==========================================================================
 * 3. Pure-Neutral Data Visualization Suite (SVG + d3 micro-modules + motion/react)
 *    100% --tone-chart-1..8 driven · Geometry via d3-array/d3-delaunay/d3-scale/d3-shape · All .tone-tabular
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

const CHART_SEQ_VARS = [
  "var(--tone-chart-seq-1)",
  "var(--tone-chart-seq-2)",
  "var(--tone-chart-seq-3)",
  "var(--tone-chart-seq-4)",
  "var(--tone-chart-seq-5)",
] as const;

function resolveHeatmapCellInk(
  colorVar: string | undefined,
  seqBucket: number,
  fillOpacity: number
): string {
  // Default sequential palette (--tone-chart-seq-1..5):
  // Steps 0..2 guarantee >=5.2:1 against --tone-ink in both light & dark modes;
  // Step 3 (--tone-chart-seq-4, #e54d2e in both modes) uses dark ink (--tone-ink-on-warning:
  // #09090b Light 5.15:1 / #0a0a0b Dark 5.12:1) so dark mode stays >=4.5:1 AA;
  // Step 4 (--tone-chart-seq-5) pairs with --tone-ink-on-primary (Light 4.90:1 / Dark 8.97:1).
  if (!colorVar) {
    if (seqBucket >= 4) return "var(--tone-ink-on-primary)";
    if (seqBucket === 3) return "var(--tone-ink-on-warning)";
    return "var(--tone-ink)";
  }
  if (fillOpacity < 0.56) return "var(--tone-ink)";
  // Fixed bright amber/yellow tokens stay bright in both modes -> dark ink always reads best
  if (colorVar.includes("--tone-chart-6") || colorVar.includes("--tone-warning")) {
    return "var(--tone-ink-on-warning)";
  }
  // Fixed mid/dark chromatic tokens stay saturated in both modes -> white ink (--tone-ink-on-accent)
  if (
    colorVar.includes("--tone-chart-4") ||
    colorVar.includes("--tone-chart-5") ||
    colorVar.includes("--tone-chart-7") ||
    colorVar.includes("--tone-chart-8") ||
    colorVar.includes("--tone-accent") ||
    colorVar.includes("--tone-danger") ||
    colorVar.includes("--tone-info") ||
    colorVar.includes("--tone-success")
  ) {
    return "var(--tone-ink-on-accent)";
  }
  // Adaptive primary/monochrome token (--tone-chart-1) flips dark<->light alongside --tone-ink-on-primary
  return "var(--tone-ink-on-primary)";
}

const getChartColorVar = (i: number, override?: string) =>
  override ?? CHART_COLOR_VARS[i % CHART_COLOR_VARS.length];

const useChartLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

const defaultChartValueFormatter = (v: number) => formatToneNumber(v);

/* --- 3.0 Shared Chart Types & Multi-Chart Sync Context --- */

export type ToneChartCurve = "smooth" | "linear" | "step";

export interface ToneChartReferenceLine {
  value: number;
  label?: string;
  colorVar?: string;
  dashed?: boolean;
}

export interface ToneChartThresholdBand {
  from: number;
  to: number;
  label?: string;
  colorVar?: string;
}

export interface ToneChartPointClickPayload {
  index: number;
  label: string;
  values: Record<string, number>;
}

export interface ToneChartSyncState {
  activeIndex: number | null;
  activeLabel?: string;
  setActiveIndex: (index: number | null, label?: string) => void;
  /** `true` when reading from an enclosing `ToneChartSyncProvider`. */
  isSynced: boolean;
}

interface ChartSyncChannelEntry {
  index: number | null;
  label?: string;
}

interface ChartSyncContextValue {
  channels: Record<string, ChartSyncChannelEntry>;
  controlledIndex?: number | null;
  setChannelActive: (channelKey: string, index: number | null, label?: string) => void;
}

const DEFAULT_SYNC_CHANNEL = "__tone_chart_default__";

const ToneChartSyncContext = React.createContext<ChartSyncContextValue | null>(null);

export interface ToneChartSyncProviderProps {
  children: React.ReactNode;
  defaultActiveIndex?: number | null;
  activeIndex?: number | null;
  onActiveIndexChange?: (index: number | null, label?: string, syncId?: string) => void;
}

export function ToneChartSyncProvider({
  children,
  defaultActiveIndex = null,
  activeIndex: controlledIndex,
  onActiveIndexChange,
}: ToneChartSyncProviderProps) {
  const [channels, setChannels] = React.useState<Record<string, ChartSyncChannelEntry>>(() => {
    const initial: Record<string, ChartSyncChannelEntry> = {};
    if (defaultActiveIndex !== null) {
      initial[DEFAULT_SYNC_CHANNEL] = { index: defaultActiveIndex };
    }
    return initial;
  });

  const onChangeRef = React.useRef(onActiveIndexChange);
  onChangeRef.current = onActiveIndexChange;

  const setChannelActive = React.useCallback(
    (channelKey: string, index: number | null, label?: string) => {
      setChannels((prev) => {
        const cur = prev[channelKey];
        if (cur && cur.index === index && cur.label === label) return prev;
        return { ...prev, [channelKey]: { index, label } };
      });
      onChangeRef.current?.(
        index,
        label,
        channelKey === DEFAULT_SYNC_CHANNEL ? undefined : channelKey
      );
    },
    []
  );

  const value = React.useMemo<ChartSyncContextValue>(
    () => ({
      channels,
      controlledIndex,
      setChannelActive,
    }),
    [channels, controlledIndex, setChannelActive]
  );

  return <ToneChartSyncContext.Provider value={value}>{children}</ToneChartSyncContext.Provider>;
}

export function useToneChartSync(syncId?: string): ToneChartSyncState {
  const ctx = React.useContext(ToneChartSyncContext);
  const channelKey = syncId ?? DEFAULT_SYNC_CHANNEL;

  const setActiveIndex = React.useCallback(
    (index: number | null, label?: string) => {
      ctx?.setChannelActive(channelKey, index, label);
    },
    [ctx, channelKey]
  );

  if (!ctx) {
    return {
      activeIndex: null,
      activeLabel: undefined,
      setActiveIndex,
      isSynced: false,
    };
  }

  const entry = ctx.channels[channelKey];
  const resolvedIndex =
    ctx.controlledIndex !== undefined ? ctx.controlledIndex : (entry?.index ?? null);

  return {
    activeIndex: resolvedIndex,
    activeLabel: entry?.label,
    setActiveIndex,
    isSynced: true,
  };
}

interface ChartSeriesBase {
  id: string;
  label: string;
  data: ReadonlyArray<number>;
  colorVar?: string;
}

function useContainerWidth(initial = 440) {
  const [el, setEl] = React.useState<HTMLDivElement | null>(null);
  const [width, setWidth] = React.useState(initial);
  const wrapRef = React.useCallback((node: HTMLDivElement | null) => {
    setEl(node);
  }, []);

  useChartLayoutEffect(() => {
    if (!el) return;
    const setW = (w: number) => w > 0 && setWidth(Math.floor(w));
    setW(el.getBoundingClientRect().width);
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((es) => setW(es[0]?.contentRect.width ?? 0));
    ro.observe(el);
    return () => ro.disconnect();
  }, [el]);

  return { wrapRef, width };
}

function useToneChart<T extends ChartSeriesBase>(
  series: ReadonlyArray<T>,
  labels: ReadonlyArray<string>,
  height: number,
  opts?: {
    bar?: boolean;
    horiz?: boolean;
    stacked?: boolean;
    normalized?: boolean;
    syncId?: string;
    referenceLines?: ReadonlyArray<ToneChartReferenceLine>;
    thresholdBands?: ReadonlyArray<ToneChartThresholdBand>;
  }
) {
  const { wrapRef, width } = useContainerWidth(440);
  const [localHoverIdx, setLocalHoverIdx] = React.useState<number | null>(null);
  const [hiddenIds, setHiddenIds] = React.useState<Set<string>>(() => new Set());
  const sync = useToneChartSync(opts?.syncId);
  const useSync = Boolean(opts?.syncId && sync.isSynced);

  const hoverIdx = useSync
    ? sync.activeIndex !== null && sync.activeIndex >= 0 && sync.activeIndex < labels.length
      ? sync.activeIndex
      : null
    : localHoverIdx;

  const hoverIdxRef = React.useRef(hoverIdx);
  hoverIdxRef.current = hoverIdx;

  const setHoverIdx = React.useCallback(
    (next: React.SetStateAction<number | null>) => {
      const resolved = typeof next === "function" ? next(hoverIdxRef.current) : next;
      hoverIdxRef.current = resolved;
      if (useSync) {
        sync.setActiveIndex(resolved, resolved !== null ? labels[resolved] : undefined);
      } else {
        setLocalHoverIdx(resolved);
      }
    },
    [useSync, sync, labels]
  );

  const bar = Boolean(opts?.bar);
  const isHoriz = Boolean(opts?.horiz);
  const isNormalized = Boolean(opts?.normalized);
  const isStacked = Boolean(opts?.stacked) || isNormalized;
  const colored = React.useMemo(
    () => series.map((s, idx) => ({ ...s, color: getChartColorVar(idx, s.colorVar) })),
    [series]
  );
  const visible = React.useMemo(
    () => colored.filter((s) => !hiddenIds.has(s.id)),
    [colored, hiddenIds]
  );
  const toggle = (id: string) =>
    setHiddenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else if (series.length - next.size > 1) next.add(id);
      return next;
    });

  const onKeyDown = (e: React.KeyboardEvent<SVGSVGElement>) => {
    if (isImeComposing(e)) return;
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

  const padTop = bar ? 16 : 14;
  const padBottom = bar ? 26 : 28;
  const padLeft = isHoriz ? 76 : 48;
  const plotW = Math.max(80, width - padLeft - 16);
  const plotH = Math.max(80, height - padTop - padBottom);

  let minVal: number;
  let maxVal: number;
  let ticks: number[];

  if (isNormalized) {
    minVal = 0;
    maxVal = 100;
    ticks = [0, 25, 50, 75, 100];
  } else {
    const domainValues: number[] = [];
    if (isStacked) {
      for (let i = 0; i < labels.length; i++) {
        let posSum = 0;
        let negSum = 0;
        for (const s of visible) {
          const v = s.data[i];
          if (v === undefined || !Number.isFinite(v)) continue;
          if (v >= 0) posSum += v;
          else negSum += v;
        }
        domainValues.push(posSum, negSum);
      }
    } else {
      for (const s of visible) {
        for (const v of s.data) {
          if (Number.isFinite(v)) domainValues.push(v);
        }
      }
    }
    if (opts?.referenceLines) {
      for (const rl of opts.referenceLines) {
        if (Number.isFinite(rl.value)) domainValues.push(rl.value);
      }
    }
    if (opts?.thresholdBands) {
      for (const tb of opts.thresholdBands) {
        if (Number.isFinite(tb.from)) domainValues.push(tb.from);
        if (Number.isFinite(tb.to)) domainValues.push(tb.to);
      }
    }

    const [extMin, extMax] = d3Extent(domainValues);
    const rawMax = extMax !== undefined ? (bar ? Math.max(0, extMax) : extMax) : 100;
    const rawMin = extMin !== undefined ? Math.min(0, extMin) : 0;
    const sp = rawMax - rawMin || Math.abs(rawMax) || 1;
    const paddedMin =
      domainValues.length && rawMin < 0 ? rawMin - sp * (bar ? 0.08 : 0.05) : rawMin;
    const paddedMax = domainValues.length
      ? rawMax > 0
        ? rawMax + sp * 0.1
        : Math.max(0, rawMax)
      : 100;

    const scale = d3ScaleLinear()
      .domain([paddedMin, paddedMax === paddedMin ? paddedMin + 1 : paddedMax])
      .nice(4);
    const [niceMin, niceMax] = scale.domain();
    minVal = niceMin ?? 0;
    maxVal = niceMax ?? 100;
    const computedTicks = scale.ticks(4);
    ticks =
      computedTicks.length >= 3
        ? computedTicks
        : bar && minVal < 0 && maxVal > 0
          ? [minVal, minVal / 2, 0, maxVal / 2, maxVal]
          : [0, 0.33, 0.66, 1].map((t) => minVal + (maxVal - minVal) * t);
  }

  const span = Math.abs(maxVal - minVal) || 1;
  const valueScale = d3ScaleLinear()
    .domain([minVal, maxVal === minVal ? minVal + 1 : maxVal])
    .range(isHoriz ? [padLeft, padLeft + plotW] : [padTop + plotH, padTop]);
  const valPos = (v: number) => valueScale(v);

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
    isNormalized,
    isStacked,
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

function buildPointClickPayload(
  index: number,
  labels: ReadonlyArray<string>,
  seriesList: ReadonlyArray<ChartSeriesBase>
): ToneChartPointClickPayload {
  const values: Record<string, number> = {};
  for (const s of seriesList) {
    const v = s.data[index];
    if (v !== undefined) values[s.id] = v;
  }
  return {
    index,
    label: labels[index] ?? String(index),
    values,
  };
}

function ChartFrame({
  chart: c,
  className,
  showLegend,
  showGrid,
  ariaLabel,
  resolvePointerIndex,
  onPointClick,
  referenceLines,
  thresholdBands,
  tipLeft,
  tipTop = 10,
  tipWidth = 164,
  valueFormatter,
  tickFormatter,
  tooltipExtra,
  children,
}: {
  chart: ReturnType<typeof useToneChart<ChartSeriesBase>>;
  className: string;
  showLegend: boolean;
  showGrid: boolean;
  ariaLabel: string;
  resolvePointerIndex: (
    e: React.PointerEvent<SVGSVGElement> | React.MouseEvent<SVGSVGElement>
  ) => number | null;
  onPointClick?: (payload: ToneChartPointClickPayload) => void;
  referenceLines?: ReadonlyArray<ToneChartReferenceLine>;
  thresholdBands?: ReadonlyArray<ToneChartThresholdBand>;
  tipLeft: number;
  tipTop?: number;
  tipWidth?: number;
  valueFormatter: (v: number) => string;
  tickFormatter?: (v: number) => string;
  tooltipExtra?: (hoverIdx: number) => React.ReactNode;
  children: React.ReactNode;
}) {
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const pointerDownRef = React.useRef(false);
  const lbl = c.hoverIdx !== null ? c.labels[c.hoverIdx] : undefined;
  const resolvedTipWidth = Math.min(tipWidth, Math.max(120, c.width - 16));
  const resolvedTipLeft = Math.max(
    8,
    Math.min(Math.max(8, c.width - resolvedTipWidth - 8), tipLeft)
  );
  const resolvedTipTop = Math.max(6, Math.min(tipTop, Math.max(6, c.height - 72)));
  const resolvedTipMaxH = Math.max(72, c.height - 16);
  const readout =
    lbl !== undefined && c.hoverIdx !== null
      ? `${lbl}: ${c.visible
          .filter((s) => s.data[c.hoverIdx!] !== undefined)
          .map((s) => `${s.label} ${valueFormatter(s.data[c.hoverIdx!])}`)
          .join(", ")}`
      : "";
  const dot = c.bar ? "rounded-[calc(var(--tone-radius-sm)*0.35)]" : "rounded-full";

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    pointerDownRef.current = true;
    const idx = resolvePointerIndex(e);
    if (idx !== null) {
      c.setHoverIdx(idx);
    }
    if (e.pointerType === "touch") {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture errors in synthetic / non-active pointer environments
      }
    }
  };

  const hoverRafRef = React.useRef<number | null>(null);
  const pendingHoverRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (hoverRafRef.current !== null && typeof window !== "undefined") {
        window.cancelAnimationFrame(hoverRafRef.current);
      }
    };
  }, []);

  const scheduleHoverIdx = React.useCallback(
    (idx: number | null) => {
      pendingHoverRef.current = idx;
      if (typeof window === "undefined") {
        c.setHoverIdx(idx);
        return;
      }
      if (hoverRafRef.current !== null) return;
      hoverRafRef.current = window.requestAnimationFrame(() => {
        hoverRafRef.current = null;
        c.setHoverIdx(pendingHoverRef.current);
      });
    },
    [c]
  );

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const idx = resolvePointerIndex(e);
    if (e.pointerType === "touch") {
      if (idx !== null) scheduleHoverIdx(idx);
      return;
    }
    scheduleHoverIdx(idx);
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    pointerDownRef.current = false;
    if (e.pointerType === "touch") {
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore release errors
      }
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<SVGSVGElement>) => {
    pointerDownRef.current = false;
    if (e.pointerType === "touch") return;
    if (hoverRafRef.current !== null && typeof window !== "undefined") {
      window.cancelAnimationFrame(hoverRafRef.current);
      hoverRafRef.current = null;
    }
    pendingHoverRef.current = null;
    c.setHoverIdx(null);
  };

  const handleActivatePoint = (e?: React.MouseEvent<SVGSVGElement>) => {
    const idx = (e ? resolvePointerIndex(e) : null) ?? c.hoverIdx;
    if (idx === null) return;
    if (idx !== c.hoverIdx) {
      c.setHoverIdx(idx);
    }
    if (!onPointClick) return;
    onPointClick(buildPointClickPayload(idx, c.labels, c.visible));
  };

  const handleKeyDown = (e: React.KeyboardEvent<SVGSVGElement>) => {
    if (isImeComposing(e)) return;
    if (onPointClick && c.hoverIdx !== null && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      handleActivatePoint();
      return;
    }
    c.onKeyDown(e);
  };

  const handleFocus = () => {
    if (pointerDownRef.current) {
      pointerDownRef.current = false;
      return;
    }
    c.setHoverIdx((p) => (p === null && c.labels.length > 0 ? 0 : p));
  };

  return (
    <div className={toneCn("space-y-3", className)}>
      {showLegend && c.colored.length > 0 && (
        <div className="flex flex-wrap items-center gap-3">
          {c.colored.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={!c.hiddenIds.has(s.id)}
              onClick={() => c.toggle(s.id)}
              className="tone-focus tone-pressable tone-touch-target inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 text-[length:var(--tone-text-sm)] hover:bg-[var(--tone-bg-hover)]"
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
          className={`tone-focus block w-full touch-pan-y overflow-visible rounded-[var(--tone-radius-md)] outline-none ${
            onPointClick ? "cursor-pointer" : ""
          }`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerLeave}
          onClick={handleActivatePoint}
          onKeyDown={handleKeyDown}
          onFocus={handleFocus}
          onBlur={() => {
            pointerDownRef.current = false;
            c.setHoverIdx(null);
          }}
          role="img"
          aria-label={ariaLabel}
        >
          {/* Threshold Bands (rendered behind grid & data series) */}
          {thresholdBands?.map((band, idx) => {
            const p1 = c.valPos(band.from);
            const p2 = c.valPos(band.to);
            const start = Math.min(p1, p2);
            const len = Math.max(1, Math.abs(p2 - p1));
            const color = band.colorVar ?? "var(--tone-warning)";
            return (
              <g key={`band-${idx}`}>
                <rect
                  x={c.isHoriz ? start : c.padLeft}
                  y={c.isHoriz ? c.padTop : start}
                  width={c.isHoriz ? len : c.plotW}
                  height={c.isHoriz ? c.plotH : len}
                  fill={color}
                  fillOpacity={0.09}
                />
                {band.label && (
                  <text
                    x={c.isHoriz ? start + len - 4 : c.padLeft + c.plotW - 4}
                    y={c.isHoriz ? c.padTop + 11 : start + 11}
                    textAnchor="end"
                    fill={color}
                    fontSize="12"
                    fontWeight={500}
                    opacity={0.85}
                  >
                    {band.label}
                  </text>
                )}
              </g>
            );
          })}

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
                  fontSize="12"
                  className="tone-tabular"
                >
                  {tickFormatter
                    ? tickFormatter(tick)
                    : c.isNormalized
                      ? `${Math.round(tick)}%`
                      : formatDefaultYTick(tick, c.span, !c.bar)}
                </text>
              </g>
            );
          })}

          {children}

          {/* Reference Lines (rendered cleanly over data series) */}
          {referenceLines?.map((rl, idx) => {
            const pos = c.valPos(rl.value);
            const h = c.isHoriz;
            const stroke = rl.colorVar ?? "var(--tone-border-strong)";
            return (
              <g key={`ref-${idx}`} className="pointer-events-none">
                <line
                  x1={h ? pos : c.padLeft}
                  y1={h ? c.padTop : pos}
                  x2={h ? pos : c.padLeft + c.plotW}
                  y2={h ? c.padTop + c.plotH : pos}
                  stroke={stroke}
                  strokeWidth={1.25}
                  strokeDasharray={rl.dashed === false ? undefined : "4 3"}
                />
                {rl.label && (
                  <text
                    x={h ? pos + 4 : c.padLeft + c.plotW - 2}
                    y={h ? c.padTop + 11 : pos - 4}
                    textAnchor={h ? "start" : "end"}
                    fill={rl.colorVar ?? "var(--tone-ink-muted)"}
                    fontSize="12"
                    fontWeight={500}
                    className="tone-tabular"
                  >
                    {rl.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
        <AnimatePresence>
          {c.hoverIdx !== null && lbl !== undefined && (
            <motion.div
              key="tip"
              initial={
                reduced
                  ? { opacity: 0, x: resolvedTipLeft, y: resolvedTipTop }
                  : { opacity: 0, x: resolvedTipLeft, y: resolvedTipTop + 4 }
              }
              animate={{ opacity: 1, x: resolvedTipLeft, y: resolvedTipTop }}
              exit={
                reduced
                  ? {
                      opacity: 0,
                      transition: resolveToneTransition(TONE_REDUCED_TRANSITION, motionMode),
                    }
                  : {
                      opacity: 0,
                      y: resolvedTipTop + 2,
                      transition: { duration: TONE_DURATIONS.micro, ease: TONE_EASE_OUT },
                    }
              }
              transition={
                motionMode === "instant"
                  ? TONE_INSTANT_TRANSITION
                  : motionMode === "reduced"
                    ? {
                        opacity: TONE_REDUCED_TRANSITION,
                        x: TONE_INSTANT_TRANSITION,
                        y: TONE_INSTANT_TRANSITION,
                      }
                    : {
                        opacity: { duration: TONE_DURATIONS.micro, ease: TONE_EASE_OUT },
                        x: { type: "spring", stiffness: 620, damping: 48, mass: 0.55 },
                        y: { type: "spring", stiffness: 620, damping: 48, mass: 0.55 },
                      }
              }
              style={{
                left: 0,
                top: 0,
                width: resolvedTipWidth,
                maxHeight: resolvedTipMaxH,
              }}
              data-tone-glass="floating"
              data-tone-glass-surface="true"
              className="tone-glass-floating pointer-events-none absolute z-[var(--tone-z-tooltip)] flex flex-col overflow-visible rounded-[var(--tone-radius-md)] border text-[length:var(--tone-text-sm)]"
            >
              <div className="min-h-0 flex-1 overflow-y-auto p-2.5">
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
                {tooltipExtra?.(c.hoverIdx)}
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

function resolveD3Curve(curve: ToneChartCurve) {
  if (curve === "step") return curveStepAfter;
  if (curve === "linear") return curveLinear;
  return curveMonotoneX;
}

function buildCurvePath(pts: ReadonlyArray<Point2D>, curve: ToneChartCurve): string {
  const n = pts.length;
  if (n === 0) return "";
  if (n === 1) {
    return Number.isFinite(pts[0].x) && Number.isFinite(pts[0].y)
      ? `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`
      : "";
  }
  const generator = d3Line<Point2D>()
    .defined((d) => Number.isFinite(d.x) && Number.isFinite(d.y))
    .x((d) => d.x)
    .y((d) => d.y)
    .curve(resolveD3Curve(curve));
  return generator(pts) ?? "";
}

function buildBaselineAreaPath(
  pts: ReadonlyArray<Point2D>,
  baseY: number,
  curve: ToneChartCurve
): string {
  if (pts.length === 0 || !Number.isFinite(baseY)) return "";
  const generator = d3Area<Point2D>()
    .defined((d) => Number.isFinite(d.x) && Number.isFinite(d.y))
    .x((d) => d.x)
    .y0(baseY)
    .y1((d) => d.y)
    .curve(resolveD3Curve(curve));
  return generator(pts) ?? "";
}

function buildStackedAreaPath(
  topPts: ReadonlyArray<Point2D>,
  basePts: ReadonlyArray<Point2D>,
  curve: ToneChartCurve
): string {
  if (topPts.length === 0 || basePts.length === 0) return "";
  const pairs = topPts.map((top, i) => ({
    x: top.x,
    y0: basePts[i]?.y ?? top.y,
    y1: top.y,
  }));
  const generator = d3Area<{ x: number; y0: number; y1: number }>()
    .defined((d) => Number.isFinite(d.x) && Number.isFinite(d.y0) && Number.isFinite(d.y1))
    .x((d) => d.x)
    .y0((d) => d.y0)
    .y1((d) => d.y1)
    .curve(resolveD3Curve(curve));
  return generator(pairs) ?? "";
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
  /** Curve interpolation mode (`"smooth" | "linear" | "step"`); overrides `smooth` when set. */
  curve?: ToneChartCurve;
  /** Stack series cumulatively as a stacked area/line chart. */
  stacked?: boolean;
  /** Shared channel ID for synchronized crosshairs inside `ToneChartSyncProvider`. */
  syncId?: string;
  referenceLines?: ReadonlyArray<ToneChartReferenceLine>;
  thresholdBands?: ReadonlyArray<ToneChartThresholdBand>;
  onPointClick?: (payload: ToneChartPointClickPayload) => void;
  emptyLabel?: string;
  locale?: ToneLocale;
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
  curve,
  stacked = false,
  syncId,
  referenceLines,
  thresholdBands,
  onPointClick,
  emptyLabel,
  locale: localeProp,
  className = "",
}: ToneLineAreaChartProps) {
  const uid = React.useId().replace(/:/g, "");
  const _toneLoc = useToneLocale(localeProp);
  const isZh = _toneLoc === "zh" || _toneLoc === "zh-tw";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const resolvedCurve: ToneChartCurve = curve ?? (smooth ? "smooth" : "linear");

  const chart = useToneChart(series, labels, height, {
    stacked,
    syncId,
    referenceLines,
    thresholdBands,
  });
  const { width, hoverIdx, colored, visible, padTop, padLeft, plotW, plotH, valPos: getY } = chart;
  const xCount = Math.max(1, labels.length);
  const getX = (i: number) =>
    xCount <= 1 ? padLeft + plotW / 2 : padLeft + (i / (xCount - 1)) * plotW;
  const labelStep = Math.max(1, Math.ceil(labels.length / Math.max(3, Math.floor(plotW / 72))));
  const hoverX = hoverIdx !== null ? getX(hoverIdx) : null;

  const stackedBounds = React.useMemo(() => {
    if (!stacked) return null;
    const posAcc = Array.from<number>({ length: labels.length }).fill(0);
    const negAcc = Array.from<number>({ length: labels.length }).fill(0);
    return visible.map((s) => {
      const bases: number[] = [];
      const tops: number[] = [];
      for (let i = 0; i < s.data.length; i++) {
        const v = s.data[i] ?? 0;
        if (v >= 0) {
          const b = posAcc[i] ?? 0;
          const t = b + v;
          posAcc[i] = t;
          bases.push(b);
          tops.push(t);
        } else {
          const b = negAcc[i] ?? 0;
          const t = b + v;
          negAcc[i] = t;
          bases.push(b);
          tops.push(t);
        }
      }
      return { bases, tops };
    });
  }, [stacked, visible, labels.length]);

  const xDelaunay = React.useMemo(() => {
    const count = labels.length;
    if (count <= 1) return null;
    const pts: Array<[number, number]> = Array.from({ length: count }, (_, i) => [
      padLeft + (i / (count - 1)) * plotW,
      0,
    ]);
    return Delaunay.from(pts);
  }, [labels.length, plotW, padLeft]);

  if (!labels.length || !series.some((s) => s.data.length > 0)) {
    return (
      <div
        role="img"
        aria-label={ariaLabel}
        style={{ height }}
        className={toneCn(
          "flex w-full items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]",
          className
        )}
      >
        {emptyLabel ?? (isZh ? "暂无数据" : "No data")}
      </div>
    );
  }

  const resolvePointerIndex = (
    e: React.PointerEvent<SVGSVGElement> | React.MouseEvent<SVGSVGElement>
  ): number | null => {
    const rect = e.currentTarget.getBoundingClientRect();
    const svgX = (e.clientX - rect.left) * (rect.width > 0 ? width / rect.width : 1);
    const relX = svgX - padLeft;
    if (relX < -12 || relX > plotW + 12 || !labels.length) return null;
    if (labels.length === 1 || !xDelaunay) return 0;
    const nearest = xDelaunay.find(svgX, 0);
    return nearest >= 0 && nearest < labels.length ? nearest : null;
  };

  return (
    <ChartFrame
      chart={chart}
      className={className}
      showLegend={showLegend}
      showGrid={showGrid}
      ariaLabel={ariaLabel}
      resolvePointerIndex={resolvePointerIndex}
      onPointClick={onPointClick}
      referenceLines={referenceLines}
      thresholdBands={thresholdBands}
      tipLeft={hoverX !== null ? clampTipLeft(hoverX, padLeft, plotW, width, 164) : 8}
      valueFormatter={valueFormatter}
      tickFormatter={yTickFormatter}
      tooltipExtra={
        stacked && visible.length > 1
          ? (idx) => {
              const total = visible.reduce((sum, s) => sum + (s.data[idx] ?? 0), 0);
              return (
                <div className="mt-1.5 flex items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-1.5">
                  <span className="font-medium text-[var(--tone-ink-muted)]">
                    {isZh ? "合计" : "Total"}
                  </span>
                  <span className="tone-tabular font-semibold text-[var(--tone-ink)]">
                    {valueFormatter(total)}
                  </span>
                </div>
              );
            }
          : undefined
      }
    >
      <defs>
        {colored.map((s, idx) => (
          <linearGradient key={s.id} id={`tone-area-${uid}-${idx}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={s.color} stopOpacity={stacked ? 0.24 : 0.14} />
            <stop offset="100%" stopColor={s.color} stopOpacity={stacked ? 0.04 : 0} />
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
            fill={hoverIdx === idx ? "var(--tone-ink)" : "var(--tone-ink-faint)"}
            fontWeight={hoverIdx === idx ? 600 : 400}
            fontSize="12"
            className="tone-tabular"
          >
            {lbl}
          </text>
        )
      )}
      {visible.map((s, idx) => {
        if (!s.data.length) return null;
        const rawIdx = colored.indexOf(s);
        const stackEntry = stackedBounds?.[idx];
        const pts = stackEntry
          ? stackEntry.tops.map((v, i) => ({
              x: getX(i),
              y: Number.isFinite(v) ? getY(v) : Number.NaN,
            }))
          : s.data.map((v, i) => ({
              x: getX(i),
              y: Number.isFinite(v) ? getY(v) : Number.NaN,
            }));
        const linePath = buildCurvePath(pts, resolvedCurve);
        const baseY = padTop + plotH;
        const showArea = stacked ? s.area !== false : Boolean(s.area);
        const areaPath = stackEntry
          ? buildStackedAreaPath(
              pts,
              stackEntry.bases.map((v, i) => ({
                x: getX(i),
                y: Number.isFinite(v) ? getY(v) : Number.NaN,
              })),
              resolvedCurve
            )
          : buildBaselineAreaPath(pts, baseY, resolvedCurve);
        return (
          <g key={s.id}>
            {showArea && (
              <motion.path
                d={areaPath}
                fill={`url(#tone-area-${uid}-${rawIdx})`}
                initial={reduced ? { opacity: 1 } : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={
                  reduced
                    ? TONE_INSTANT_TRANSITION
                    : { duration: TONE_DURATIONS.roll, ease: TONE_EASE_OUT }
                }
              />
            )}
            {pts.length === 1 ? (
              <circle
                cx={pts[0].x}
                cy={pts[0].y}
                r={4}
                fill={s.color}
                stroke="var(--tone-bg-surface)"
                strokeWidth={2}
              />
            ) : (
              <motion.path
                d={linePath}
                fill="none"
                stroke={s.color}
                strokeWidth={rawIdx === 0 ? 2 : 1.75}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={s.dashed ? "4 4" : undefined}
                initial={reduced ? { opacity: 1 } : s.dashed ? { opacity: 0 } : { pathLength: 0 }}
                animate={s.dashed ? { opacity: 1 } : { pathLength: 1 }}
                transition={
                  reduced
                    ? TONE_INSTANT_TRANSITION
                    : {
                        duration: TONE_DURATIONS.roll,
                        ease: TONE_EASE_OUT,
                        delay: toneStaggerDelay(idx, TONE_STAGGER.base, TONE_STAGGER.maxTotal),
                      }
                }
              />
            )}
          </g>
        );
      })}
      <AnimatePresence>
        {hoverIdx !== null && hoverX !== null && (
          <motion.g
            key="line-crosshair"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={resolveToneTransition(
              { duration: TONE_DURATIONS.micro, ease: TONE_EASE_OUT },
              motionMode
            )}
          >
            <line
              x1={hoverX}
              y1={padTop}
              x2={hoverX}
              y2={padTop + plotH}
              stroke="var(--tone-border-strong)"
              strokeWidth={1}
              strokeDasharray="3 3"
            />
            {visible.map((s, idx) => {
              const val = stackedBounds ? stackedBounds[idx]?.tops[hoverIdx] : s.data[hoverIdx];
              if (val === undefined || !Number.isFinite(val)) return null;
              const cy = getY(val);
              return (
                <g key={s.id}>
                  <circle cx={hoverX} cy={cy} r={8.5} fill={s.color} fillOpacity={0.14} />
                  <circle
                    cx={hoverX}
                    cy={cy}
                    r={4.25}
                    fill="var(--tone-bg-surface)"
                    stroke={s.color}
                    strokeWidth={2}
                  />
                </g>
              );
            })}
          </motion.g>
        )}
      </AnimatePresence>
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
  /** Enable pointer/keyboard hover crosshair with floating tabular value readout (default `false`). */
  interactive?: boolean;
  /** Optional x-axis labels paired with `data` for interactive readout. */
  labels?: ReadonlyArray<string>;
  /** Custom formatter for interactive readout values. */
  valueFormatter?: (value: number) => string;
  /** Optional horizontal baseline / reference value drawn as a subtle dashed hairline. */
  referenceValue?: number;
  /** Enable entrance draw/grow animation (default `true`; set `false` inside dense KPI grids). */
  animate?: boolean;
  /** Automatically adapt SVG viewBox width to parent container via ResizeObserver so curves, dots, and tooltips never clip or distort. Also enabled when `className` includes `w-full`. */
  responsive?: boolean;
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
  interactive = false,
  labels,
  valueFormatter = defaultChartValueFormatter,
  referenceValue,
  animate = true,
  responsive = false,
  ariaLabel = "Trend sparkline",
  className = "",
}: ToneSparklineProps) {
  const uid = React.useId().replace(/:/g, "");
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const [hoverIdx, setHoverIdx] = React.useState<number | null>(null);
  const isResponsive = responsive || className.trim().split(/\s+/).includes("w-full");
  const shouldMeasure = interactive || isResponsive;
  const [hostEl, setHostEl] = React.useState<HTMLSpanElement | null>(null);
  const [measuredWidth, setMeasuredWidth] = React.useState<number | null>(null);
  const hostRef = React.useCallback((node: HTMLSpanElement | null) => {
    setHostEl(node);
  }, []);
  const [tooltipEl, setTooltipEl] = React.useState<HTMLSpanElement | null>(null);
  const [tooltipWidth, setTooltipWidth] = React.useState<number | null>(null);
  const tooltipRef = React.useCallback((node: HTMLSpanElement | null) => {
    setTooltipEl(node);
  }, []);

  useChartLayoutEffect(() => {
    if (!shouldMeasure || !hostEl) return;
    const measure = (raw: number) => {
      const next = Math.floor(raw);
      if (next > 0) setMeasuredWidth((prev) => (prev === next ? prev : next));
    };
    const readContentWidth = (el: HTMLElement) => {
      if (el.clientWidth > 0) {
        if (typeof window !== "undefined" && typeof window.getComputedStyle === "function") {
          const cs = window.getComputedStyle(el);
          const padX =
            (Number.parseFloat(cs.paddingLeft) || 0) + (Number.parseFloat(cs.paddingRight) || 0);
          const inner = el.clientWidth - padX;
          if (inner > 0) return inner;
        }
        return el.clientWidth;
      }
      return el.getBoundingClientRect().width;
    };
    measure(readContentWidth(hostEl));
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      const nextWidth = entries[0]?.contentRect.width ?? readContentWidth(hostEl);
      measure(nextWidth);
    });
    ro.observe(hostEl);
    return () => ro.disconnect();
  }, [hostEl, shouldMeasure]);

  const finiteEntries = React.useMemo(
    () =>
      data.map((v, i) => ({ v, label: labels?.[i] })).filter((entry) => Number.isFinite(entry.v)),
    [data, labels]
  );

  const activeIdxForMeasure =
    interactive && hoverIdx !== null && hoverIdx < finiteEntries.length ? hoverIdx : null;
  useChartLayoutEffect(() => {
    if (activeIdxForMeasure === null || !tooltipEl) return;
    const measured = Math.ceil(tooltipEl.offsetWidth || tooltipEl.getBoundingClientRect().width);
    if (measured > 0) {
      setTooltipWidth((prev) => (prev === measured ? prev : measured));
    }
  }, [activeIdxForMeasure, tooltipEl, finiteEntries, measuredWidth, width]);

  if (finiteEntries.length === 0) return null;

  const resolvedWidth =
    isResponsive && measuredWidth !== null
      ? measuredWidth
      : !isResponsive && measuredWidth !== null && measuredWidth < width
        ? measuredWidth
        : width;

  const safeData = finiteEntries.map((e) => e.v);
  const safeLabels = labels ? finiteEntries.map((e) => e.label) : undefined;

  const domain =
    referenceValue !== undefined && Number.isFinite(referenceValue)
      ? [...safeData, referenceValue]
      : safeData;
  let minVal = domain[0]!;
  let maxVal = domain[0]!;
  for (let i = 1; i < domain.length; i++) {
    const v = domain[i]!;
    if (v < minVal) minVal = v;
    if (v > maxVal) maxVal = v;
  }
  const isFlat = maxVal === minVal;
  const span = maxVal - minVal || 1;
  const pad =
    variant !== "bars" && (showEndDot || interactive) && resolvedWidth >= 32 && height >= 24
      ? 6
      : 4;
  const innerW = Math.max(8, resolvedWidth - pad * 2);
  const innerH = Math.max(8, height - pad * 2);

  const getYForValue = (v: number) =>
    isFlat ? pad + innerH / 2 : pad + innerH - ((v - minVal) / span) * innerH;

  const refY =
    referenceValue !== undefined && Number.isFinite(referenceValue)
      ? getYForValue(referenceValue)
      : null;

  const gap = safeData.length > 1 ? Math.min(2, Math.max(0.5, innerW / (safeData.length * 4))) : 0;
  const barW = Math.max(
    1,
    (innerW - gap * Math.max(0, safeData.length - 1)) / Math.max(1, safeData.length)
  );
  const pts = safeData.map((v, i) => ({
    x:
      variant === "bars"
        ? pad + i * (barW + gap) + barW / 2
        : pad + (safeData.length <= 1 ? innerW / 2 : (i / (safeData.length - 1)) * innerW),
    y: getYForValue(v),
  }));

  const activeIdx =
    interactive && hoverIdx !== null && hoverIdx < safeData.length ? hoverIdx : null;
  const activePt = activeIdx !== null ? pts[activeIdx] : null;

  let content: React.ReactNode;
  if (variant === "bars") {
    content = safeData.map((v, i) => {
      const h = Math.max(3, (isFlat ? 0.5 : (v - minVal) / span) * innerH);
      const isHighlighted = activeIdx === i;
      const isDimmed = activeIdx !== null && activeIdx !== i;
      return (
        <motion.rect
          key={i}
          x={pad + i * (barW + gap)}
          y={height - pad - h}
          width={barW}
          height={h}
          rx={1.25}
          fill={isHighlighted || i === safeData.length - 1 ? colorVar : "var(--tone-chart-3)"}
          initial={reduced || !animate ? undefined : { scaleY: 0 }}
          animate={{ scaleY: 1, opacity: isDimmed ? 0.4 : 1 }}
          style={{ transformOrigin: "bottom" }}
          transition={
            motionMode === "instant"
              ? TONE_INSTANT_TRANSITION
              : motionMode === "reduced"
                ? {
                    scaleY: TONE_INSTANT_TRANSITION,
                    opacity: TONE_REDUCED_TRANSITION,
                  }
                : {
                    scaleY: animate
                      ? {
                          duration: TONE_DURATIONS.spring,
                          delay: toneStaggerDelay(i, TONE_STAGGER.tight, TONE_STAGGER.maxTotal),
                          ease: TONE_EASE_OUT,
                        }
                      : TONE_INSTANT_TRANSITION,
                    opacity: {
                      duration: TONE_DURATIONS.micro,
                      delay: 0,
                      ease: TONE_EASE_OUT,
                    },
                  }
          }
        />
      );
    });
  } else {
    const linePath = buildCurvePath(pts, "smooth");
    const lastPt = pts[pts.length - 1];
    const areaPath = `${linePath} L ${lastPt.x.toFixed(2)} ${height - pad} L ${pts[0].x.toFixed(2)} ${height - pad} Z`;
    const shouldRenderDot = (showEndDot || pts.length === 1) && activeIdx === null;
    content = (
      <>
        {variant === "area" && pts.length > 1 && (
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
        {pts.length > 1 && (
          <motion.path
            d={linePath}
            fill="none"
            stroke={colorVar}
            strokeWidth={1.6}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reduced || !animate ? { pathLength: 1 } : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={
              reduced || !animate
                ? TONE_INSTANT_TRANSITION
                : { duration: TONE_DURATIONS.roll, ease: TONE_EASE_OUT }
            }
          />
        )}
        {shouldRenderDot && (
          <g>
            {!reduced && animate && (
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

  const referenceHairline =
    refY !== null ? (
      <line
        x1={pad}
        y1={refY}
        x2={resolvedWidth - pad}
        y2={refY}
        stroke="var(--tone-border-strong)"
        strokeWidth={1}
        strokeDasharray="2 2"
      />
    ) : null;

  if (!interactive) {
    if (isResponsive) {
      return (
        <span
          ref={hostRef}
          className={toneCn("relative flex w-full min-w-0 items-center", className)}
        >
          <svg
            width={resolvedWidth}
            height={height}
            viewBox={`0 0 ${resolvedWidth} ${height}`}
            className="block w-full max-w-full overflow-visible"
            role="img"
            aria-label={ariaLabel}
          >
            {referenceHairline}
            {content}
          </svg>
        </span>
      );
    }
    return (
      <svg
        width={resolvedWidth}
        height={height}
        viewBox={`0 0 ${resolvedWidth} ${height}`}
        className={toneCn("shrink-0 overflow-visible", className)}
        role="img"
        aria-label={ariaLabel}
      >
        {referenceHairline}
        {content}
      </svg>
    );
  }

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) * (rect.width > 0 ? resolvedWidth / rect.width : 1) - pad;
    if (relX < -4 || relX > innerW + 4) return setHoverIdx(null);
    const ratio = Math.max(0, Math.min(1, relX / innerW));
    const idx =
      safeData.length <= 1
        ? 0
        : variant === "bars"
          ? Math.min(safeData.length - 1, Math.floor(ratio * safeData.length))
          : Math.round(ratio * (safeData.length - 1));
    setHoverIdx(Math.max(0, Math.min(safeData.length - 1, idx)));
  };

  const onKeyDown = (e: React.KeyboardEvent<SVGSVGElement>) => {
    if (isImeComposing(e)) return;
    const n = safeData.length;
    if (!n) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setHoverIdx((p) => (p === null ? 0 : Math.min(n - 1, p + 1)));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setHoverIdx((p) => (p === null ? n - 1 : Math.max(0, p - 1)));
    } else if (e.key === "Home") {
      e.preventDefault();
      setHoverIdx(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setHoverIdx(n - 1);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setHoverIdx(null);
    }
  };

  const activeLabel = activeIdx !== null ? safeLabels?.[activeIdx] : undefined;
  const activeValueText = activeIdx !== null ? valueFormatter(safeData[activeIdx]!) : "";

  const estimatedTipWidth = Math.max(
    36,
    ((activeLabel ? activeLabel.length + 1 : 0) + activeValueText.length) * 7 + 18
  );
  const clampedTipWidth = Math.min(resolvedWidth, tooltipWidth ?? estimatedTipWidth);
  const tooltipLeft = activePt
    ? Math.max(
        0,
        Math.min(
          activePt.x > resolvedWidth * 0.5 ? activePt.x - 8 - clampedTipWidth : activePt.x + 8,
          Math.max(0, resolvedWidth - clampedTipWidth)
        )
      )
    : 0;

  return (
    <span
      ref={hostRef}
      style={isResponsive ? undefined : { width }}
      className={toneCn(
        "relative select-none items-center",
        isResponsive ? "flex w-full min-w-0" : "inline-flex max-w-full shrink-0",
        className
      )}
    >
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {activeIdx !== null
          ? activeLabel
            ? `${activeLabel}: ${activeValueText}`
            : activeValueText
          : ""}
      </span>
      <svg
        width={resolvedWidth}
        height={height}
        viewBox={`0 0 ${resolvedWidth} ${height}`}
        tabIndex={0}
        onPointerMove={onPointerMove}
        onPointerLeave={() => setHoverIdx(null)}
        onFocus={() => setHoverIdx((p) => (p === null ? safeData.length - 1 : p))}
        onBlur={() => setHoverIdx(null)}
        onKeyDown={onKeyDown}
        className={toneCn(
          "tone-focus block max-w-full cursor-crosshair overflow-visible rounded-[var(--tone-radius-sm)]",
          isResponsive ? "w-full" : "shrink-0"
        )}
        role="img"
        aria-label={ariaLabel}
      >
        {referenceHairline}
        {content}
        {activePt && (
          <g className="pointer-events-none">
            <line
              x1={activePt.x}
              y1={2}
              x2={activePt.x}
              y2={height - 2}
              stroke="var(--tone-border-strong)"
              strokeWidth={1}
              strokeDasharray="2 2"
            />
            {variant !== "bars" && (
              <circle
                cx={activePt.x}
                cy={activePt.y}
                r={2.8}
                fill="var(--tone-bg-surface)"
                stroke={colorVar}
                strokeWidth={1.6}
              />
            )}
          </g>
        )}
      </svg>
      <AnimatePresence>
        {activePt && activeIdx !== null && (
          <motion.span
            ref={tooltipRef}
            key="spark-tip"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 2 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              reduced
                ? {
                    opacity: 0,
                    transition: resolveToneTransition(TONE_REDUCED_TRANSITION, motionMode),
                  }
                : {
                    opacity: 0,
                    y: 2,
                    transition: { duration: TONE_DURATIONS.instant, ease: TONE_EASE_OUT },
                  }
            }
            transition={resolveToneTransition(
              { duration: TONE_DURATIONS.micro, ease: TONE_EASE_OUT },
              motionMode
            )}
            style={{
              left: tooltipLeft,
              maxWidth: resolvedWidth,
            }}
            data-tone-glass="floating"
            data-tone-glass-surface="true"
            className="tone-tabular tone-glass-floating pointer-events-none absolute top-1/2 z-[var(--tone-z-tooltip)] -translate-y-1/2 overflow-visible rounded-[var(--tone-radius-sm)] border px-2 py-0.5 text-[length:var(--tone-text-sm)] leading-tight text-[var(--tone-ink)]"
          >
            <span className="block truncate">
              {activeLabel && (
                <span className="me-1 text-[var(--tone-ink-muted)]">{activeLabel}</span>
              )}
              <span className="font-semibold">{activeValueText}</span>
            </span>
          </motion.span>
        )}
      </AnimatePresence>
    </span>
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
  centerValue?: React.ReactNode;
  valueFormatter?: (value: number) => string;
  showLegend?: boolean;
  emptyLabel?: string;
  locale?: ToneLocale;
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
  emptyLabel,
  locale: localeProp,
  className = "",
}: ToneDonutChartProps) {
  const _toneLoc = useToneLocale(localeProp);
  const isZh = _toneLoc === "zh" || _toneLoc === "zh-tw";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const total = segments.reduce(
    (acc, s) => acc + (Number.isFinite(s.value) ? Math.max(0, s.value) : 0),
    0
  );
  const r = (size - thickness - 6) / 2;
  const circ = 2 * Math.PI * r;
  const c = size / 2;
  const gap = segments.length > 1 ? 3 : 0;
  const arcs = React.useMemo(() => {
    if (segments.length === 0 || total <= 0) return [];
    const list: Array<
      ToneDonutSegment & {
        share: number;
        drawLen: number;
        offset: number;
        color: string;
      }
    > = [];
    let cum = 0;
    for (let idx = 0; idx < segments.length; idx++) {
      const seg = segments[idx]!;
      const val = Number.isFinite(seg.value) ? Math.max(0, seg.value) : 0;
      const share = total > 0 ? val / total : 0;
      const raw = share * circ;
      const offset = -cum;
      cum += raw;
      list.push({
        ...seg,
        value: val,
        share,
        drawLen: Math.max(0, raw - gap),
        offset,
        color: getChartColorVar(idx, seg.colorVar),
      });
    }
    return list;
  }, [segments, total, circ, gap]);

  if (segments.length === 0 || total <= 0) {
    return (
      <div
        role="img"
        aria-label={isZh ? "环形占比图" : "Donut breakdown chart"}
        style={{ minHeight: Math.min(size, 140) }}
        className={toneCn(
          "flex w-full items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]",
          className
        )}
      >
        {emptyLabel ?? (isZh ? "暂无数据" : "No data")}
      </div>
    );
  }
  const active = arcs.find((a) => a.id === hoveredId) ?? null;

  return (
    <div className={toneCn("flex flex-col items-center gap-5 sm:flex-row", className)}>
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90 overflow-visible"
          role="img"
          aria-label={isZh ? "环形占比图" : "Donut breakdown chart"}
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
                strokeWidth={thickness}
                strokeDasharray={`${a.drawLen} ${circ}`}
                initial={
                  reduced
                    ? {
                        strokeDasharray: `${a.drawLen} ${circ}`,
                        strokeDashoffset: a.offset,
                        opacity: 1,
                        scale: 1,
                      }
                    : {
                        strokeDasharray: `${a.drawLen} ${circ}`,
                        strokeDashoffset: circ,
                        opacity: 0.2,
                        scale: 1,
                      }
                }
                animate={{
                  strokeDasharray: `${a.drawLen} ${circ}`,
                  strokeDashoffset: a.offset,
                  opacity: hoveredId && !on ? 0.35 : 1,
                  scale: !reduced && on ? 1.03 : 1,
                }}
                style={{ transformOrigin: `${c}px ${c}px` }}
                transition={
                  motionMode === "instant"
                    ? TONE_INSTANT_TRANSITION
                    : motionMode === "reduced"
                      ? {
                          strokeDasharray: TONE_INSTANT_TRANSITION,
                          strokeDashoffset: TONE_INSTANT_TRANSITION,
                          scale: TONE_INSTANT_TRANSITION,
                          opacity: TONE_REDUCED_TRANSITION,
                        }
                      : {
                          strokeDasharray: { duration: TONE_DURATIONS.spring, ease: TONE_EASE_OUT },
                          strokeDashoffset: TONE_SPRING_GENTLE,
                          scale: TONE_SPRING_SNAPPY,
                          opacity: { duration: TONE_DURATIONS.micro, ease: TONE_EASE_OUT },
                        }
                }
                onPointerEnter={(e) => {
                  if (e.pointerType !== "touch") setHoveredId(a.id);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType !== "touch") setHoveredId(null);
                }}
                onClick={() => setHoveredId((prev) => (prev === a.id ? null : a.id))}
                className="cursor-pointer"
              />
            );
          })}
        </svg>
        <div
          key={active ? active.id : "total"}
          className="tone-swap-in pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-3 text-center"
        >
          <span className="tone-tabular text-[length:var(--tone-text-xl)] font-semibold tracking-[-0.02em] text-[var(--tone-ink)]">
            {active ? valueFormatter(active.value) : (centerValue ?? valueFormatter(total))}
          </span>
          <span className="mt-0.5 max-w-full truncate text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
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
              className="tone-focus tone-pressable tone-press-card flex w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--tone-radius-md)] px-2.5 py-1.5 text-start text-[length:var(--tone-text-sm)]"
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
                <span className="w-10 text-end text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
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
  emptyLabel?: string;
  locale?: ToneLocale;
  className?: string;
}

const HEATMAP_OPACITIES = [0, 0.16, 0.36, 0.64, 0.94] as const;

export function ToneHeatmapGrid({
  data,
  unitLabel,
  emptyLabel,
  locale: localeProp,
  className = "",
}: ToneHeatmapGridProps) {
  const _toneLoc = useToneLocale(localeProp);
  const isZh = _toneLoc === "zh" || _toneLoc === "zh-tw";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const [hovered, setHovered] = React.useState<{ cell: ToneHeatmapCell; idx: number } | null>(null);
  const weekGrid = React.useMemo(() => {
    if (data.length === 0) return { rows: [], weekCount: 0, leadOffset: 0 };
    // Align to real calendar weekdays (0=Sun..6=Sat) when the leading date is ISO YYYY-MM-DD
    const firstDateMatch = data[0]?.date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    const leadOffset = firstDateMatch
      ? new Date(
          Date.UTC(
            Number(firstDateMatch[1]),
            Number(firstDateMatch[2]) - 1,
            Number(firstDateMatch[3])
          )
        ).getUTCDay()
      : 0;
    const padded: Array<{ cell: ToneHeatmapCell; idx: number } | null> = [
      ...Array.from<null>({ length: leadOffset }).fill(null),
      ...data.map((cell, idx) => ({ cell, idx })),
    ];
    const weekCount = Math.max(1, Math.ceil(padded.length / 7));
    const rows: Array<Array<{ cell: ToneHeatmapCell; idx: number } | null>> = Array.from(
      { length: 7 },
      (_row, rowIdx) =>
        Array.from({ length: weekCount }, (_col, colIdx) => padded[colIdx * 7 + rowIdx] ?? null)
    );
    return { rows, weekCount, leadOffset };
  }, [data]);
  const cellBtnRefs = React.useRef<Map<number, HTMLButtonElement | null>>(new Map());
  const [focusIdx, setFocusIdx] = React.useState(0);
  const focusHeatmapCell = React.useCallback((nextIdx: number) => {
    setFocusIdx(nextIdx);
    cellBtnRefs.current.get(nextIdx)?.focus();
  }, []);

  if (data.length === 0) {
    return (
      <div
        role="img"
        aria-label={isZh ? "活动热力图" : "Activity heatmap"}
        className={toneCn(
          "flex min-h-[120px] w-full items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]",
          className
        )}
      >
        {emptyLabel ?? (isZh ? "暂无数据" : "No data")}
      </div>
    );
  }

  let maxCount = 1;
  let totalCount = 0;
  for (const d of data) {
    const cnt = Number.isFinite(d.count) ? Math.max(0, d.count) : 0;
    if (cnt > maxCount) maxCount = cnt;
    totalCount += cnt;
  }
  const clampedFocusIdx = data.length > 0 ? Math.max(0, Math.min(data.length - 1, focusIdx)) : -1;
  const unit = unitLabel ?? (isZh ? "次活动" : "events");

  return (
    <div className={toneCn("space-y-3", className)}>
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
                className="text-[length:var(--tone-text-sm)]"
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
        <div className="inline-flex items-center gap-1 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
          <span>{isZh ? "少" : "Less"}</span>
          {HEATMAP_OPACITIES.map((op, lvl) => (
            <span
              key={lvl}
              className="relative h-2.5 w-2.5 overflow-hidden rounded-[calc(var(--tone-radius-sm)*0.35)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-muted)]"
            >
              {op > 0 && (
                <span
                  className="absolute inset-0"
                  style={{ backgroundColor: CHART_SEQ_VARS[lvl] ?? "var(--tone-chart-seq-5)" }}
                />
              )}
            </span>
          ))}
          <span>{isZh ? "多" : "More"}</span>
        </div>
      </div>
      <div className="tone-no-scrollbar overflow-x-auto pb-1">
        <div
          className="inline-flex flex-col gap-1"
          role="grid"
          aria-label={isZh ? "活动热力图" : "Activity heatmap"}
        >
          {weekGrid.rows.map((dayRow, rowIdx) => (
            <div key={rowIdx} className="flex gap-1" role="row">
              {dayRow.map((entry, colIdx) => {
                if (!entry) {
                  return (
                    <span
                      key={`pad-${rowIdx}-${colIdx}`}
                      role="gridcell"
                      aria-hidden="true"
                      className="h-3 w-3 shrink-0"
                    />
                  );
                }
                const { cell, idx: cellIdx } = entry;
                const count = Number.isFinite(cell.count) ? Math.max(0, cell.count) : 0;
                const r = count / maxCount;
                const lvl = count <= 0 ? 0 : r <= 0.25 ? 1 : r <= 0.5 ? 2 : r <= 0.78 ? 3 : 4;
                const active = hovered?.idx === cellIdx;
                return (
                  <button
                    key={`${cell.date}-${cellIdx}`}
                    ref={(el) => {
                      if (el) cellBtnRefs.current.set(cellIdx, el);
                      else cellBtnRefs.current.delete(cellIdx);
                    }}
                    type="button"
                    role="gridcell"
                    tabIndex={cellIdx === clampedFocusIdx ? 0 : -1}
                    aria-label={`${cell.date}: ${count} ${unit}`}
                    onMouseEnter={() => setHovered({ cell, idx: cellIdx })}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => {
                      setFocusIdx(cellIdx);
                      setHovered({ cell, idx: cellIdx });
                    }}
                    onBlur={() => setHovered(null)}
                    onKeyDown={(e) => {
                      if (isImeComposing(e) || data.length === 0) return;
                      let targetIdx: number | null = null;
                      if (e.key === "ArrowDown") targetIdx = Math.min(data.length - 1, cellIdx + 1);
                      else if (e.key === "ArrowUp") targetIdx = Math.max(0, cellIdx - 1);
                      else if (e.key === "ArrowRight")
                        targetIdx = Math.min(data.length - 1, cellIdx + 7);
                      else if (e.key === "ArrowLeft") targetIdx = Math.max(0, cellIdx - 7);
                      else if (e.key === "Home") targetIdx = 0;
                      else if (e.key === "End") targetIdx = data.length - 1;
                      if (targetIdx !== null && targetIdx !== cellIdx) {
                        e.preventDefault();
                        focusHeatmapCell(targetIdx);
                      }
                    }}
                    className={`tone-focus relative h-3 w-3 shrink-0 cursor-pointer overflow-hidden rounded-[calc(var(--tone-radius-sm)*0.5)] border bg-[var(--tone-bg-muted)] ${
                      reduced
                        ? ""
                        : "transition-[scale,border-color] duration-[var(--tone-dur-spring-snappy)] ease-[var(--tone-ease-spring-snappy)]"
                    } ${active ? "z-10" : ""}`}
                    style={{
                      borderColor: active ? "var(--tone-ink)" : "var(--tone-border-subtle)",
                      scale: !reduced && active ? "1.18" : "1",
                    }}
                  >
                    {lvl > 0 && (
                      <span
                        className="absolute inset-0"
                        style={{
                          backgroundColor: CHART_SEQ_VARS[lvl] ?? "var(--tone-chart-seq-5)",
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
  /** Stack bars vertically/horizontally per category. */
  stacked?: boolean;
  /** Render 100% normalized stacked bars (implies `stacked`). */
  normalized?: boolean;
  /** Render direct tabular value labels above/beside bars. */
  showValues?: boolean;
  /** Shared channel ID for synchronized crosshairs inside `ToneChartSyncProvider`. */
  syncId?: string;
  referenceLines?: ReadonlyArray<ToneChartReferenceLine>;
  thresholdBands?: ReadonlyArray<ToneChartThresholdBand>;
  onPointClick?: (payload: ToneChartPointClickPayload) => void;
  emptyLabel?: string;
  locale?: ToneLocale;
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
  stacked = false,
  normalized = false,
  showValues = false,
  syncId,
  referenceLines,
  thresholdBands,
  onPointClick,
  emptyLabel,
  locale: localeProp,
  className = "",
}: ToneBarChartProps) {
  const _toneLoc = useToneLocale(localeProp);
  const isZh = _toneLoc === "zh" || _toneLoc === "zh-tw";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const isHoriz = orientation === "horizontal";
  const isStacked = stacked || normalized;
  const chartHeight = heightProp ?? (isHoriz ? Math.max(180, labels.length * 40 + 40) : 224);
  const chart = useToneChart(series, labels, chartHeight, {
    bar: true,
    horiz: isHoriz,
    stacked: isStacked,
    normalized,
    syncId,
    referenceLines,
    thresholdBands,
  });
  const { width, hoverIdx, visible, padTop, padLeft, plotW, plotH, valPos } = chart;

  if (!labels.length || !series.some((s) => s.data.length > 0)) {
    return (
      <div
        role="img"
        aria-label={ariaLabel}
        style={{ height: chartHeight }}
        className={toneCn(
          "flex w-full items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]",
          className
        )}
      >
        {emptyLabel ?? (isZh ? "暂无数据" : "No data")}
      </div>
    );
  }

  const zeroPos = valPos(0);
  const slotSize = (isHoriz ? plotH : plotW) / labels.length;
  const sCount = Math.max(1, visible.length);
  const barGap = !isStacked && sCount > 1 ? 3 : 0;
  const barSize = isStacked
    ? Math.max(8, Math.min(44, slotSize * 0.62))
    : Math.max(
        4,
        Math.min(
          34,
          (slotSize - Math.min(12, slotSize * 0.18) * 2 - barGap * (sCount - 1)) / sCount
        )
      );
  const groupSpan = isStacked ? barSize : barSize * sCount + barGap * (sCount - 1);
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

  const resolvePointerIndex = (
    e: React.PointerEvent<SVGSVGElement> | React.MouseEvent<SVGSVGElement>
  ): number | null => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = isHoriz
      ? (e.clientY - rect.top) * (rect.height > 0 ? chartHeight / rect.height : 1) - padTop
      : (e.clientX - rect.left) * (rect.width > 0 ? width / rect.width : 1) - padLeft;
    const limit = isHoriz ? plotH : plotW;
    if (pos < -12 || pos > limit + 12 || !labels.length) return null;
    return Math.max(0, Math.min(labels.length - 1, Math.floor(Math.max(0, pos) / slotSize)));
  };

  return (
    <ChartFrame
      chart={chart}
      className={className}
      showLegend={showLegend}
      showGrid={showGrid}
      ariaLabel={ariaLabel}
      resolvePointerIndex={resolvePointerIndex}
      onPointClick={onPointClick}
      referenceLines={referenceLines}
      thresholdBands={thresholdBands}
      tipLeft={clampTipLeft(anchorX, padLeft, plotW, width, 168)}
      tipTop={tipTop}
      tipWidth={168}
      valueFormatter={valueFormatter}
      tickFormatter={tickFormatter}
      tooltipExtra={
        isStacked && visible.length > 1
          ? (idx) => {
              const total = visible.reduce(
                (sum, s) => sum + (normalized ? Math.max(0, s.data[idx] ?? 0) : (s.data[idx] ?? 0)),
                0
              );
              return (
                <div className="mt-1.5 flex items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-1.5">
                  <span className="font-medium text-[var(--tone-ink-muted)]">
                    {isZh ? "合计" : "Total"}
                  </span>
                  <span className="tone-tabular font-semibold text-[var(--tone-ink)]">
                    {valueFormatter(total)}
                  </span>
                </div>
              );
            }
          : undefined
      }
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

        if (isStacked) {
          const catPosTotal = visible.reduce((sum, s) => sum + Math.max(0, s.data[cIdx] ?? 0), 0);
          let posAcc = 0;
          let negAcc = 0;

          const segments = visible.map((s) => {
            const raw = s.data[cIdx];
            if (raw === undefined) return null;
            const plotVal = normalized
              ? catPosTotal > 0
                ? (Math.max(0, raw) / catPosTotal) * 100
                : 0
              : raw;
            if (plotVal === 0 && normalized) return null;
            const from = plotVal >= 0 ? posAcc : negAcc;
            const to = from + plotVal;
            if (plotVal >= 0) posAcc = to;
            else negAcc = to;
            const pFrom = valPos(from);
            const pTo = valPos(to);
            const start = Math.min(pFrom, pTo);
            const len = Math.max(1.5, Math.abs(pTo - pFrom));
            return { s, raw, plotVal, start, len, from, to };
          });

          const totalTopPos = valPos(posAcc);

          return (
            <g key={`${lbl}-${cIdx}`}>
              {(isHoriz || cIdx % labelStep === 0 || cIdx === labels.length - 1) && (
                <text
                  x={isHoriz ? padLeft - 8 : slotStart + slotSize / 2}
                  y={isHoriz ? slotStart + slotSize / 2 + 3.5 : chartHeight - 6}
                  textAnchor={isHoriz ? "end" : "middle"}
                  fill={hoverIdx === cIdx ? "var(--tone-ink)" : "var(--tone-ink-faint)"}
                  fontWeight={hoverIdx === cIdx ? 600 : 400}
                  fontSize="12"
                  className="tone-tabular"
                >
                  {isHoriz && lbl.length > 10 ? `${lbl.slice(0, 9)}…` : lbl}
                </text>
              )}
              {segments.map((seg, segIdx) => {
                if (!seg) return null;
                const isLastPos =
                  seg.plotVal >= 0 &&
                  !segments.slice(segIdx + 1).some((other) => other && other.plotVal > 0);
                const radius = isLastPos ? Math.min(barRadius, barSize / 2) : 1.5;
                return (
                  <g key={seg.s.id}>
                    <motion.rect
                      x={isHoriz ? seg.start : groupStart}
                      y={isHoriz ? groupStart : seg.start}
                      width={isHoriz ? seg.len : barSize}
                      height={isHoriz ? barSize : seg.len}
                      rx={radius}
                      fill={seg.s.color}
                      initial={reduced ? undefined : isHoriz ? { scaleX: 0 } : { scaleY: 0 }}
                      animate={{ scaleX: 1, scaleY: 1, opacity: dimmed ? 0.42 : 1 }}
                      style={{
                        transformOrigin: isHoriz
                          ? `${zeroPos}px ${groupStart + barSize / 2}px`
                          : `${groupStart + barSize / 2}px ${zeroPos}px`,
                      }}
                      transition={
                        motionMode === "instant"
                          ? TONE_INSTANT_TRANSITION
                          : motionMode === "reduced"
                            ? {
                                scaleX: TONE_INSTANT_TRANSITION,
                                scaleY: TONE_INSTANT_TRANSITION,
                                opacity: TONE_REDUCED_TRANSITION,
                              }
                            : {
                                scaleX: {
                                  duration: TONE_DURATIONS.spring,
                                  delay: toneStaggerDelay(
                                    cIdx,
                                    TONE_STAGGER.tight,
                                    TONE_STAGGER.maxTotal
                                  ),
                                  ease: TONE_EASE_OUT,
                                },
                                scaleY: {
                                  duration: TONE_DURATIONS.spring,
                                  delay: toneStaggerDelay(
                                    cIdx,
                                    TONE_STAGGER.tight,
                                    TONE_STAGGER.maxTotal
                                  ),
                                  ease: TONE_EASE_OUT,
                                },
                                opacity: {
                                  duration: TONE_DURATIONS.micro,
                                  delay: 0,
                                  ease: TONE_EASE_OUT,
                                },
                              }
                      }
                    />
                    {showValues &&
                      normalized &&
                      seg.len >= (isHoriz ? 40 : 24) &&
                      barSize >= 20 && (
                        <g className="pointer-events-none">
                          <rect
                            x={
                              isHoriz ? seg.start + seg.len / 2 - 18 : groupStart + barSize / 2 - 18
                            }
                            y={isHoriz ? groupStart + barSize / 2 - 9 : seg.start + seg.len / 2 - 9}
                            width={36}
                            height={18}
                            rx={4}
                            fill="var(--tone-bg-surface)"
                            fillOpacity={0.86}
                          />
                          <text
                            x={isHoriz ? seg.start + seg.len / 2 : groupStart + barSize / 2}
                            y={isHoriz ? groupStart + barSize / 2 + 4 : seg.start + seg.len / 2 + 4}
                            textAnchor="middle"
                            fill="var(--tone-ink)"
                            fontSize="12"
                            fontWeight={600}
                            className="tone-tabular"
                          >
                            {Math.round(seg.plotVal)}%
                          </text>
                        </g>
                      )}
                  </g>
                );
              })}
              {showValues && !normalized && posAcc > 0 && (
                <text
                  x={isHoriz ? totalTopPos + 6 : groupStart + barSize / 2}
                  y={isHoriz ? groupStart + barSize / 2 + 3.5 : totalTopPos - 5}
                  textAnchor={isHoriz ? "start" : "middle"}
                  fill="var(--tone-ink-secondary)"
                  fontSize="12"
                  fontWeight={500}
                  className="tone-tabular pointer-events-none"
                >
                  {valueFormatter(posAcc)}
                </text>
              )}
            </g>
          );
        }

        return (
          <g key={`${lbl}-${cIdx}`}>
            {(isHoriz || cIdx % labelStep === 0 || cIdx === labels.length - 1) && (
              <text
                x={isHoriz ? padLeft - 8 : slotStart + slotSize / 2}
                y={isHoriz ? slotStart + slotSize / 2 + 3.5 : chartHeight - 6}
                textAnchor={isHoriz ? "end" : "middle"}
                fill={hoverIdx === cIdx ? "var(--tone-ink)" : "var(--tone-ink-faint)"}
                fontWeight={hoverIdx === cIdx ? 600 : 400}
                fontSize="12"
                className="tone-tabular"
              >
                {isHoriz && lbl.length > 10 ? `${lbl.slice(0, 9)}…` : lbl}
              </text>
            )}
            {visible.map((s, vIdx) => {
              const val = s.data[cIdx];
              if (val === undefined || !Number.isFinite(val)) return null;
              const offset = groupStart + vIdx * (barSize + barGap);
              const endPos = valPos(val);
              const len = Math.max(2, Math.abs(endPos - zeroPos));
              const start = Math.min(zeroPos, endPos);
              return (
                <g key={s.id}>
                  <motion.rect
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
                    transition={
                      motionMode === "instant"
                        ? TONE_INSTANT_TRANSITION
                        : motionMode === "reduced"
                          ? {
                              scaleX: TONE_INSTANT_TRANSITION,
                              scaleY: TONE_INSTANT_TRANSITION,
                              opacity: TONE_REDUCED_TRANSITION,
                            }
                          : {
                              scaleX: {
                                duration: TONE_DURATIONS.spring,
                                delay: toneStaggerDelay(
                                  cIdx,
                                  TONE_STAGGER.tight,
                                  TONE_STAGGER.maxTotal
                                ),
                                ease: TONE_EASE_OUT,
                              },
                              scaleY: {
                                duration: TONE_DURATIONS.spring,
                                delay: toneStaggerDelay(
                                  cIdx,
                                  TONE_STAGGER.tight,
                                  TONE_STAGGER.maxTotal
                                ),
                                ease: TONE_EASE_OUT,
                              },
                              opacity: {
                                duration: TONE_DURATIONS.micro,
                                delay: 0,
                                ease: TONE_EASE_OUT,
                              },
                            }
                    }
                  />
                  {showValues && (
                    <text
                      x={isHoriz ? (val >= 0 ? start + len + 5 : start - 5) : offset + barSize / 2}
                      y={
                        isHoriz
                          ? offset + barSize / 2 + 3.5
                          : val >= 0
                            ? start - 4
                            : start + len + 11
                      }
                      textAnchor={isHoriz ? (val >= 0 ? "start" : "end") : "middle"}
                      fill="var(--tone-ink-secondary)"
                      fontSize="12"
                      fontWeight={500}
                      className="tone-tabular pointer-events-none"
                    >
                      {valueFormatter(val)}
                    </text>
                  )}
                </g>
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
  locale?: ToneLocale;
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
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";

  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const [uncontrolledActiveId, setUncontrolledActiveId] = React.useState<string | null>(null);
  const segmentRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const selectedId = controlledActiveId !== undefined ? controlledActiveId : uncontrolledActiveId;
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
        className={toneCn(
          "flex min-h-[68px] w-full items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 py-3 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]",
          className
        )}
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
    if (isImeComposing(e)) return;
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
    <div className={toneCn("w-full space-y-3", className)} onMouseLeave={() => setHoveredId(null)}>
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
            style={{ fontSize: "var(--tone-text-sm)", fontFamily: "var(--tone-font-sans)" }}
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
              transition={
                motionMode === "instant"
                  ? TONE_INSTANT_TRANSITION
                  : motionMode === "reduced"
                    ? {
                        scaleX: TONE_INSTANT_TRANSITION,
                        opacity: TONE_REDUCED_TRANSITION,
                      }
                    : {
                        scaleX: {
                          duration: TONE_DURATIONS.spring,
                          delay: toneStaggerDelay(idx, TONE_STAGGER.tight, TONE_STAGGER.maxTotal),
                          ease: TONE_EASE_OUT,
                        },
                        opacity: {
                          duration: TONE_DURATIONS.micro,
                          delay: 0,
                          ease: TONE_EASE_OUT,
                        },
                      }
              }
              style={{
                width: `${widthPct}%`,
                backgroundColor: seg.color,
              }}
              className="tone-focus h-full min-w-[4px] shrink-0 origin-left cursor-pointer border-0 p-0 first:rounded-s-[var(--tone-radius-pill)] last:rounded-e-[var(--tone-radius-pill)] rtl:origin-right"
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
                style={{ fontSize: "var(--tone-text-sm)", fontFamily: "var(--tone-font-sans)" }}
                className={`tone-focus tone-tap-highlight-none tone-touch-target inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-2 py-1 transition-colors duration-[var(--tone-dur-micro)] ${
                  isSelected
                    ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                    : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)]"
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

/* --- 3.7 ToneComboChart (Dual Y-Axis Bar + Line Combination Chart) --- */

export interface ToneComboReferenceLine extends ToneChartReferenceLine {
  axis?: "left" | "right";
}

export interface ToneComboChartProps {
  labels: ReadonlyArray<string>;
  barSeries: ReadonlyArray<ToneBarSeries>;
  lineSeries: ReadonlyArray<ToneChartSeries>;
  height?: number;
  leftAxisLabel?: string;
  rightAxisLabel?: string;
  leftTickFormatter?: (value: number) => string;
  rightTickFormatter?: (value: number) => string;
  leftValueFormatter?: (value: number) => string;
  rightValueFormatter?: (value: number) => string;
  stackedBars?: boolean;
  curve?: ToneChartCurve;
  barRadius?: number;
  showGrid?: boolean;
  showLegend?: boolean;
  syncId?: string;
  referenceLines?: ReadonlyArray<ToneComboReferenceLine>;
  onPointClick?: (payload: ToneChartPointClickPayload) => void;
  ariaLabel?: string;
  emptyLabel?: string;
  locale?: ToneLocale;
  className?: string;
}

function computeAxisScale(values: ReadonlyArray<number>, includeZero: boolean) {
  const finite = values.filter((v) => Number.isFinite(v));
  const [extMin, extMax] = d3Extent(finite);
  const rawMax = extMax !== undefined ? (includeZero ? Math.max(0, extMax) : extMax) : 100;
  const rawMin = extMin !== undefined ? (includeZero ? Math.min(0, extMin) : extMin) : 0;
  const sp = rawMax - rawMin || Math.abs(rawMax) || 1;
  const paddedMin = finite.length && (rawMin < 0 || !includeZero) ? rawMin - sp * 0.08 : rawMin;
  const paddedMax = finite.length ? (rawMax > 0 ? rawMax + sp * 0.1 : Math.max(0, rawMax)) : 100;
  const scale = d3ScaleLinear()
    .domain([paddedMin, paddedMax === paddedMin ? paddedMin + 1 : paddedMax])
    .nice(4);
  const [minVal = 0, maxVal = 100] = scale.domain();
  const span = Math.abs(maxVal - minVal) || 1;
  const computedTicks = scale.ticks(4);
  const ticks =
    computedTicks.length >= 3
      ? computedTicks
      : [0, 0.33, 0.66, 1].map((t) => minVal + (maxVal - minVal) * t);
  return { minVal, maxVal, span, ticks };
}

export function ToneComboChart({
  labels,
  barSeries,
  lineSeries,
  height = 240,
  leftAxisLabel,
  rightAxisLabel,
  leftTickFormatter,
  rightTickFormatter,
  leftValueFormatter = defaultChartValueFormatter,
  rightValueFormatter = defaultChartValueFormatter,
  stackedBars = false,
  curve = "smooth",
  barRadius = 4,
  showGrid = true,
  showLegend = true,
  syncId,
  referenceLines,
  onPointClick,
  ariaLabel = "Dual-axis combination chart",
  emptyLabel,
  locale: localeProp,
  className = "",
}: ToneComboChartProps) {
  const _toneLoc = useToneLocale(localeProp);
  const isZh = _toneLoc === "zh" || _toneLoc === "zh-tw";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const { wrapRef, width } = useContainerWidth(480);
  const [hiddenIds, setHiddenIds] = React.useState<Set<string>>(() => new Set());
  const [localHoverIdx, setLocalHoverIdx] = React.useState<number | null>(null);
  const sync = useToneChartSync(syncId);
  const useSync = Boolean(syncId && sync.isSynced);

  const hoverIdx = useSync
    ? sync.activeIndex !== null && sync.activeIndex >= 0 && sync.activeIndex < labels.length
      ? sync.activeIndex
      : null
    : localHoverIdx;

  const hoverIdxRef = React.useRef(hoverIdx);
  hoverIdxRef.current = hoverIdx;

  const setHoverIdx = React.useCallback(
    (next: React.SetStateAction<number | null>) => {
      const resolved = typeof next === "function" ? next(hoverIdxRef.current) : next;
      hoverIdxRef.current = resolved;
      if (useSync) {
        sync.setActiveIndex(resolved, resolved !== null ? labels[resolved] : undefined);
      } else {
        setLocalHoverIdx(resolved);
      }
    },
    [useSync, sync, labels]
  );
  const comboPointerDownRef = React.useRef(false);

  const totalSeriesCount = barSeries.length + lineSeries.length;
  const coloredBars = barSeries.map((s, idx) => ({
    ...s,
    kind: "bar" as const,
    color: getChartColorVar(idx, s.colorVar),
  }));
  const coloredLines = lineSeries.map((s, idx) => ({
    ...s,
    kind: "line" as const,
    color: getChartColorVar(barSeries.length + idx === 1 ? 3 : barSeries.length + idx, s.colorVar),
  }));
  const visibleBars = coloredBars.filter((s) => !hiddenIds.has(s.id));
  const visibleLines = coloredLines.filter((s) => !hiddenIds.has(s.id));

  const toggleSeries = (id: string) => {
    setHiddenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else if (totalSeriesCount - next.size > 1) next.add(id);
      return next;
    });
  };

  if (
    !labels.length ||
    (!barSeries.some((s) => s.data.length > 0) && !lineSeries.some((s) => s.data.length > 0))
  ) {
    return (
      <div
        role="img"
        aria-label={ariaLabel}
        style={{ height }}
        className={toneCn(
          "flex w-full items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]",
          className
        )}
      >
        {emptyLabel ?? (isZh ? "暂无数据" : "No data")}
      </div>
    );
  }

  const padTop = leftAxisLabel || rightAxisLabel ? 22 : 14;
  const padBottom = 28;
  const padLeft = 48;
  const padRight = visibleLines.length > 0 ? 48 : 16;
  const plotW = Math.max(80, width - padLeft - padRight);
  const plotH = Math.max(80, height - padTop - padBottom);

  const leftDomainVals: number[] = [];
  if (stackedBars) {
    for (let i = 0; i < labels.length; i++) {
      let pos = 0;
      let neg = 0;
      for (const s of visibleBars) {
        const raw = s.data[i];
        const v = raw !== undefined && Number.isFinite(raw) ? raw : 0;
        if (v >= 0) pos += v;
        else neg += v;
      }
      leftDomainVals.push(pos, neg);
    }
  } else {
    for (const s of visibleBars) {
      for (const v of s.data) {
        if (Number.isFinite(v)) leftDomainVals.push(v);
      }
    }
  }
  const rightDomainVals: number[] = [];
  for (const s of visibleLines) {
    for (const v of s.data) {
      if (Number.isFinite(v)) rightDomainVals.push(v);
    }
  }

  for (const rl of referenceLines ?? []) {
    if (rl.axis === "right") rightDomainVals.push(rl.value);
    else leftDomainVals.push(rl.value);
  }

  const leftScale = computeAxisScale(leftDomainVals, true);
  const rightScale = computeAxisScale(rightDomainVals, false);
  const getLeftY = (v: number) =>
    padTop + plotH - ((v - leftScale.minVal) / leftScale.span) * plotH;
  const getRightY = (v: number) =>
    padTop + plotH - ((v - rightScale.minVal) / rightScale.span) * plotH;

  const slotW = plotW / labels.length;
  const getSlotCenterX = (i: number) => padLeft + (i + 0.5) * slotW;
  const leftZeroY = getLeftY(0);

  const barCount = Math.max(1, visibleBars.length);
  const barGap = !stackedBars && barCount > 1 ? 3 : 0;
  const barW = stackedBars
    ? Math.max(8, Math.min(40, slotW * 0.56))
    : Math.max(
        4,
        Math.min(28, (slotW - Math.min(12, slotW * 0.2) * 2 - barGap * (barCount - 1)) / barCount)
      );
  const barGroupSpan = stackedBars ? barW : barW * barCount + barGap * (barCount - 1);
  const labelStep = Math.max(1, Math.ceil(labels.length / Math.max(3, Math.floor(plotW / 64))));

  const resolveComboPointerIndex = (
    e: React.PointerEvent<SVGSVGElement> | React.MouseEvent<SVGSVGElement>
  ): number | null => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) * (rect.width > 0 ? width / rect.width : 1) - padLeft;
    if (relX < -12 || relX > plotW + 12 || !labels.length) return null;
    return Math.max(0, Math.min(labels.length - 1, Math.floor(Math.max(0, relX) / slotW)));
  };

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    comboPointerDownRef.current = true;
    const idx = resolveComboPointerIndex(e);
    if (idx !== null) setHoverIdx(idx);
    if (e.pointerType === "touch") {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture errors
      }
    }
  };

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const idx = resolveComboPointerIndex(e);
    if (e.pointerType === "touch") {
      if (idx !== null) setHoverIdx(idx);
      return;
    }
    setHoverIdx(idx);
  };

  const onPointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    comboPointerDownRef.current = false;
    if (e.pointerType === "touch") {
      try {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) {
          e.currentTarget.releasePointerCapture(e.pointerId);
        }
      } catch {
        // Ignore release errors
      }
    }
  };

  const onPointerLeave = (e: React.PointerEvent<SVGSVGElement>) => {
    comboPointerDownRef.current = false;
    if (e.pointerType === "touch") return;
    setHoverIdx(null);
  };

  const handleActivatePoint = (e?: React.MouseEvent<SVGSVGElement>) => {
    const idx = (e ? resolveComboPointerIndex(e) : null) ?? hoverIdx;
    if (idx === null) return;
    if (idx !== hoverIdx) setHoverIdx(idx);
    if (!onPointClick) return;
    onPointClick(buildPointClickPayload(idx, labels, [...visibleBars, ...visibleLines]));
  };

  const onKeyDown = (e: React.KeyboardEvent<SVGSVGElement>) => {
    if (isImeComposing(e)) return;
    const n = labels.length;
    if (!n) return;
    if (onPointClick && hoverIdx !== null && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      handleActivatePoint();
      return;
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setHoverIdx((p) => (p === null ? 0 : Math.min(n - 1, p + 1)));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setHoverIdx((p) => (p === null ? n - 1 : Math.max(0, p - 1)));
    } else if (e.key === "Home") {
      e.preventDefault();
      setHoverIdx(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setHoverIdx(n - 1);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setHoverIdx(null);
    }
  };

  const hoverLbl = hoverIdx !== null ? labels[hoverIdx] : undefined;
  const hoverX = hoverIdx !== null ? getSlotCenterX(hoverIdx) : null;
  const comboTipWidth = Math.min(176, Math.max(120, width - 16));
  const comboTipLeft =
    hoverX !== null ? clampTipLeft(hoverX, padLeft, plotW, width, comboTipWidth) : 8;
  const comboTipTop = 10;
  const readout =
    hoverIdx !== null && hoverLbl !== undefined
      ? `${hoverLbl}: ${[
          ...visibleBars
            .filter((s) => s.data[hoverIdx] !== undefined)
            .map((s) => `${s.label} ${leftValueFormatter(s.data[hoverIdx])}`),
          ...visibleLines
            .filter((s) => s.data[hoverIdx] !== undefined)
            .map((s) => `${s.label} ${rightValueFormatter(s.data[hoverIdx])}`),
        ].join(", ")}`
      : "";

  return (
    <div className={toneCn("space-y-3", className)}>
      {showLegend && totalSeriesCount > 0 && (
        <div className="flex flex-wrap items-center gap-3">
          {coloredBars.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={!hiddenIds.has(s.id)}
              onClick={() => toggleSeries(s.id)}
              className="tone-focus tone-pressable tone-touch-target inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 text-[length:var(--tone-text-sm)] hover:bg-[var(--tone-bg-hover)]"
              style={{ opacity: hiddenIds.has(s.id) ? 0.42 : 1 }}
            >
              <span
                className="h-2 w-2 rounded-[calc(var(--tone-radius-sm)*0.35)]"
                style={{ backgroundColor: s.color }}
              />
              <span className="font-medium text-[var(--tone-ink-secondary)]">{s.label}</span>
            </button>
          ))}
          {coloredLines.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={!hiddenIds.has(s.id)}
              onClick={() => toggleSeries(s.id)}
              className="tone-focus tone-pressable tone-touch-target inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 text-[length:var(--tone-text-sm)] hover:bg-[var(--tone-bg-hover)]"
              style={{ opacity: hiddenIds.has(s.id) ? 0.42 : 1 }}
            >
              <span className="inline-flex items-center">
                <span
                  className="h-[2px] w-3 rounded-[var(--tone-radius-pill)]"
                  style={{ backgroundColor: s.color }}
                />
              </span>
              <span className="font-medium text-[var(--tone-ink-secondary)]">{s.label}</span>
            </button>
          ))}
        </div>
      )}

      <div ref={wrapRef} className="relative w-full select-none">
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {readout}
        </div>
        <svg
          width="100%"
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          tabIndex={0}
          className={`tone-focus block w-full touch-pan-y overflow-visible rounded-[var(--tone-radius-md)] outline-none ${
            onPointClick ? "cursor-pointer" : ""
          }`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onPointerLeave={onPointerLeave}
          onClick={handleActivatePoint}
          onKeyDown={onKeyDown}
          onFocus={() => {
            if (comboPointerDownRef.current) {
              comboPointerDownRef.current = false;
              return;
            }
            setHoverIdx((p) => (p === null && labels.length > 0 ? 0 : p));
          }}
          onBlur={() => {
            comboPointerDownRef.current = false;
            setHoverIdx(null);
          }}
          role="img"
          aria-label={ariaLabel}
        >
          {leftAxisLabel && (
            <text
              x={padLeft}
              y={11}
              textAnchor="start"
              fill="var(--tone-ink-faint)"
              fontSize="12"
              fontWeight={500}
            >
              {leftAxisLabel}
            </text>
          )}
          {rightAxisLabel && visibleLines.length > 0 && (
            <text
              x={padLeft + plotW}
              y={11}
              textAnchor="end"
              fill="var(--tone-ink-faint)"
              fontSize="12"
              fontWeight={500}
            >
              {rightAxisLabel}
            </text>
          )}

          {/* Dual Axis Ticks & Horizontal Grid (each axis positioned strictly by its own scale) */}
          {showGrid &&
            (visibleBars.length > 0 ? leftScale.ticks : rightScale.ticks).map((tickVal, idx) => {
              const y = visibleBars.length > 0 ? getLeftY(tickVal) : getRightY(tickVal);
              if (!Number.isFinite(y)) return null;
              return (
                <line
                  key={`grid-${idx}`}
                  x1={padLeft}
                  y1={y}
                  x2={padLeft + plotW}
                  y2={y}
                  stroke="var(--tone-border-subtle)"
                  strokeWidth={1}
                />
              );
            })}
          {visibleBars.length > 0 &&
            leftScale.ticks.map((leftTick, idx) => {
              const y = getLeftY(leftTick);
              if (!Number.isFinite(y)) return null;
              return (
                <text
                  key={`ltick-${idx}`}
                  x={padLeft - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  fill="var(--tone-ink-faint)"
                  fontSize="12"
                  className="tone-tabular"
                >
                  {leftTickFormatter
                    ? leftTickFormatter(leftTick)
                    : formatDefaultYTick(leftTick, leftScale.span)}
                </text>
              );
            })}
          {visibleLines.length > 0 &&
            rightScale.ticks.map((rightTick, idx) => {
              const y = getRightY(rightTick);
              if (!Number.isFinite(y)) return null;
              return (
                <text
                  key={`rtick-${idx}`}
                  x={padLeft + plotW + 8}
                  y={y + 3.5}
                  textAnchor="start"
                  fill="var(--tone-ink-faint)"
                  fontSize="12"
                  className="tone-tabular"
                >
                  {rightTickFormatter
                    ? rightTickFormatter(rightTick)
                    : formatDefaultYTick(rightTick, rightScale.span)}
                </text>
              );
            })}

          {/* Hover Slot Band */}
          {hoverIdx !== null && (
            <rect
              x={padLeft + hoverIdx * slotW + 2}
              y={padTop}
              width={Math.max(0, slotW - 4)}
              height={plotH}
              rx={6}
              fill="var(--tone-bg-hover)"
            />
          )}

          {/* X Axis Labels + Bars */}
          {labels.map((lbl, cIdx) => {
            const slotStart = padLeft + cIdx * slotW;
            const groupStart = slotStart + (slotW - barGroupSpan) / 2;
            const dimmed = hoverIdx !== null && hoverIdx !== cIdx;
            let posAcc = 0;
            let negAcc = 0;

            return (
              <g key={`${lbl}-${cIdx}`}>
                {(cIdx % labelStep === 0 || cIdx === labels.length - 1) && (
                  <text
                    x={slotStart + slotW / 2}
                    y={height - 6}
                    textAnchor="middle"
                    fill={hoverIdx === cIdx ? "var(--tone-ink)" : "var(--tone-ink-faint)"}
                    fontSize="12"
                    className="tone-tabular"
                  >
                    {lbl}
                  </text>
                )}
                {visibleBars.map((s, bIdx) => {
                  const val = s.data[cIdx];
                  if (val === undefined || !Number.isFinite(val)) return null;
                  if (stackedBars) {
                    const from = val >= 0 ? posAcc : negAcc;
                    const to = from + val;
                    if (val >= 0) posAcc = to;
                    else negAcc = to;
                    const pFrom = getLeftY(from);
                    const pTo = getLeftY(to);
                    const top = Math.min(pFrom, pTo);
                    const h = Math.max(1.5, Math.abs(pTo - pFrom));
                    return (
                      <motion.rect
                        key={s.id}
                        x={groupStart}
                        y={top}
                        width={barW}
                        height={h}
                        rx={bIdx === visibleBars.length - 1 ? Math.min(barRadius, barW / 2) : 1.5}
                        fill={s.color}
                        initial={reduced ? undefined : { scaleY: 0 }}
                        animate={{ scaleY: 1, opacity: dimmed ? 0.42 : 0.9 }}
                        style={{ transformOrigin: `${groupStart + barW / 2}px ${leftZeroY}px` }}
                        transition={
                          motionMode === "instant"
                            ? TONE_INSTANT_TRANSITION
                            : motionMode === "reduced"
                              ? {
                                  scaleY: TONE_INSTANT_TRANSITION,
                                  opacity: TONE_REDUCED_TRANSITION,
                                }
                              : {
                                  scaleY: {
                                    duration: TONE_DURATIONS.spring,
                                    delay: toneStaggerDelay(
                                      cIdx,
                                      TONE_STAGGER.tight,
                                      TONE_STAGGER.maxTotal
                                    ),
                                    ease: TONE_EASE_OUT,
                                  },
                                  opacity: {
                                    duration: TONE_DURATIONS.micro,
                                    delay: 0,
                                    ease: TONE_EASE_OUT,
                                  },
                                }
                        }
                      />
                    );
                  }
                  const offset = groupStart + bIdx * (barW + barGap);
                  const endY = getLeftY(val);
                  const h = Math.max(2, Math.abs(endY - leftZeroY));
                  const top = Math.min(leftZeroY, endY);
                  return (
                    <motion.rect
                      key={s.id}
                      x={offset}
                      y={top}
                      width={barW}
                      height={h}
                      rx={Math.min(barRadius, barW / 2)}
                      fill={s.color}
                      initial={reduced ? undefined : { scaleY: 0 }}
                      animate={{ scaleY: 1, opacity: dimmed ? 0.42 : 0.88 }}
                      style={{ transformOrigin: `${offset + barW / 2}px ${leftZeroY}px` }}
                      transition={
                        motionMode === "instant"
                          ? TONE_INSTANT_TRANSITION
                          : motionMode === "reduced"
                            ? {
                                scaleY: TONE_INSTANT_TRANSITION,
                                opacity: TONE_REDUCED_TRANSITION,
                              }
                            : {
                                scaleY: {
                                  duration: TONE_DURATIONS.spring,
                                  delay: toneStaggerDelay(
                                    cIdx,
                                    TONE_STAGGER.tight,
                                    TONE_STAGGER.maxTotal
                                  ),
                                  ease: TONE_EASE_OUT,
                                },
                                opacity: {
                                  duration: TONE_DURATIONS.micro,
                                  delay: 0,
                                  ease: TONE_EASE_OUT,
                                },
                              }
                      }
                    />
                  );
                })}
              </g>
            );
          })}

          {/* Right-Axis Line Series */}
          {visibleLines.map((s, idx) => {
            if (!s.data.length) return null;
            const pts = s.data.map((v, i) => ({
              x: getSlotCenterX(i),
              y: Number.isFinite(v) ? getRightY(v) : Number.NaN,
            }));
            const finitePts = pts.filter((p) => Number.isFinite(p.y));
            if (finitePts.length === 0) return null;
            if (finitePts.length === 1) {
              return (
                <circle
                  key={s.id}
                  cx={finitePts[0].x}
                  cy={finitePts[0].y}
                  r={4}
                  fill={s.color}
                  stroke="var(--tone-bg-surface)"
                  strokeWidth={2}
                />
              );
            }
            const pathD = buildCurvePath(pts, curve);
            return (
              <motion.path
                key={s.id}
                d={pathD}
                fill="none"
                stroke={s.color}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={s.dashed ? "4 4" : undefined}
                initial={reduced ? { pathLength: 1 } : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={
                  reduced
                    ? TONE_INSTANT_TRANSITION
                    : {
                        duration: TONE_DURATIONS.roll,
                        ease: TONE_EASE_OUT,
                        delay: toneStaggerDelay(idx, TONE_STAGGER.base, TONE_STAGGER.maxTotal),
                      }
                }
              />
            );
          })}

          {/* Reference Lines */}
          {referenceLines?.map((rl, idx) => {
            const y = rl.axis === "right" ? getRightY(rl.value) : getLeftY(rl.value);
            const stroke = rl.colorVar ?? "var(--tone-border-strong)";
            return (
              <g key={`combo-ref-${idx}`} className="pointer-events-none">
                <line
                  x1={padLeft}
                  y1={y}
                  x2={padLeft + plotW}
                  y2={y}
                  stroke={stroke}
                  strokeWidth={1.25}
                  strokeDasharray={rl.dashed === false ? undefined : "4 3"}
                />
                {rl.label && (
                  <text
                    x={rl.axis === "right" ? padLeft + plotW - 2 : padLeft + 4}
                    y={y - 4}
                    textAnchor={rl.axis === "right" ? "end" : "start"}
                    fill={rl.colorVar ?? "var(--tone-ink-muted)"}
                    fontSize="12"
                    fontWeight={500}
                    className="tone-tabular"
                  >
                    {rl.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Crosshair & Active Line Dots */}
          <AnimatePresence>
            {hoverIdx !== null && hoverX !== null && (
              <motion.g
                key="combo-crosshair"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={resolveToneTransition(
                  { duration: TONE_DURATIONS.micro, ease: TONE_EASE_OUT },
                  motionMode
                )}
                className="pointer-events-none"
              >
                <line
                  x1={hoverX}
                  y1={padTop}
                  x2={hoverX}
                  y2={padTop + plotH}
                  stroke="var(--tone-border-strong)"
                  strokeWidth={1}
                  strokeDasharray="3 3"
                />
                {visibleLines.map((s) =>
                  s.data[hoverIdx] === undefined ? null : (
                    <circle
                      key={s.id}
                      cx={hoverX}
                      cy={getRightY(s.data[hoverIdx])}
                      r={4}
                      fill="var(--tone-bg-surface)"
                      stroke={s.color}
                      strokeWidth={2}
                    />
                  )
                )}
              </motion.g>
            )}
          </AnimatePresence>
        </svg>

        <AnimatePresence>
          {hoverIdx !== null && hoverLbl !== undefined && hoverX !== null && (
            <motion.div
              key="combo-tip"
              initial={
                reduced
                  ? { opacity: 0, x: comboTipLeft, y: comboTipTop }
                  : { opacity: 0, x: comboTipLeft, y: comboTipTop + 4 }
              }
              animate={{ opacity: 1, x: comboTipLeft, y: comboTipTop }}
              exit={
                reduced
                  ? {
                      opacity: 0,
                      transition: resolveToneTransition(TONE_REDUCED_TRANSITION, motionMode),
                    }
                  : {
                      opacity: 0,
                      y: comboTipTop + 2,
                      transition: { duration: TONE_DURATIONS.micro, ease: TONE_EASE_OUT },
                    }
              }
              transition={
                motionMode === "instant"
                  ? TONE_INSTANT_TRANSITION
                  : motionMode === "reduced"
                    ? {
                        opacity: TONE_REDUCED_TRANSITION,
                        x: TONE_INSTANT_TRANSITION,
                        y: TONE_INSTANT_TRANSITION,
                      }
                    : {
                        opacity: { duration: TONE_DURATIONS.micro, ease: TONE_EASE_OUT },
                        x: { type: "spring", stiffness: 620, damping: 48, mass: 0.55 },
                        y: { type: "spring", stiffness: 620, damping: 48, mass: 0.55 },
                      }
              }
              style={{
                left: 0,
                top: 0,
                width: comboTipWidth,
                maxHeight: Math.max(72, height - 16),
              }}
              data-tone-glass="floating"
              data-tone-glass-surface="true"
              className="tone-glass-floating pointer-events-none absolute z-[var(--tone-z-tooltip)] flex flex-col overflow-visible rounded-[var(--tone-radius-md)] border text-[length:var(--tone-text-sm)]"
            >
              <div className="min-h-0 flex-1 overflow-y-auto p-2.5">
                <div className="mb-1.5 font-medium text-[var(--tone-ink-muted)]">{hoverLbl}</div>
                <div className="space-y-1">
                  {visibleBars.map((s) =>
                    s.data[hoverIdx] === undefined ? null : (
                      <div key={s.id} className="flex items-center justify-between gap-2">
                        <span className="inline-flex min-w-0 items-center gap-1.5 truncate text-[var(--tone-ink-secondary)]">
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-[calc(var(--tone-radius-sm)*0.35)]"
                            style={{ backgroundColor: s.color }}
                          />
                          <span className="truncate">{s.label}</span>
                        </span>
                        <span className="tone-tabular shrink-0 font-semibold text-[var(--tone-ink)]">
                          {leftValueFormatter(s.data[hoverIdx])}
                        </span>
                      </div>
                    )
                  )}
                  {visibleLines.map((s) =>
                    s.data[hoverIdx] === undefined ? null : (
                      <div key={s.id} className="flex items-center justify-between gap-2">
                        <span className="inline-flex min-w-0 items-center gap-1.5 truncate text-[var(--tone-ink-secondary)]">
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: s.color }}
                          />
                          <span className="truncate">{s.label}</span>
                        </span>
                        <span className="tone-tabular shrink-0 font-semibold text-[var(--tone-ink)]">
                          {rightValueFormatter(s.data[hoverIdx])}
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* --- 3.8 ToneMatrixHeatmap (2D X × Y Matrix Heatmap) --- */

export interface ToneMatrixHeatmapCell {
  x: number;
  y: number;
  value: number;
  label?: string;
}

export interface ToneMatrixHeatmapProps {
  xLabels: ReadonlyArray<string>;
  yLabels: ReadonlyArray<string>;
  cells: ReadonlyArray<ToneMatrixHeatmapCell>;
  colorVar?: string;
  showValues?: boolean;
  valueFormatter?: (value: number) => string;
  unitLabel?: string;
  minValue?: number;
  maxValue?: number;
  onCellClick?: (cell: ToneMatrixHeatmapCell & { xLabel: string; yLabel: string }) => void;
  ariaLabel?: string;
  emptyLabel?: string;
  locale?: ToneLocale;
  className?: string;
}

export function ToneMatrixHeatmap({
  xLabels,
  yLabels,
  cells,
  colorVar,
  showValues = true,
  valueFormatter,
  unitLabel,
  minValue,
  maxValue,
  onCellClick,
  ariaLabel,
  emptyLabel,
  locale: localeProp,
  className = "",
}: ToneMatrixHeatmapProps) {
  const activeLocale = useToneLocale(localeProp);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const [hovered, setHovered] = React.useState<{ x: number; y: number } | null>(null);

  const fmt = React.useCallback(
    (v: number) =>
      valueFormatter ? valueFormatter(v) : formatToneNumber(v, { locale: activeLocale }),
    [valueFormatter, activeLocale]
  );

  const cellMap = React.useMemo(() => {
    const map = new Map<string, ToneMatrixHeatmapCell>();
    for (const c of cells) map.set(`${c.x}:${c.y}`, c);
    return map;
  }, [cells]);
  const matrixCellRefs = React.useRef<Map<string, HTMLButtonElement | null>>(new Map());
  const [focusCoord, setFocusCoord] = React.useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const focusMatrixCell = React.useCallback((nx: number, ny: number) => {
    setFocusCoord({ x: nx, y: ny });
    matrixCellRefs.current.get(`${nx}:${ny}`)?.focus();
  }, []);

  if (!xLabels.length || !yLabels.length) {
    return (
      <div
        role="img"
        aria-label={ariaLabel ?? (isZh ? "矩阵热力图" : "Matrix heatmap")}
        className={toneCn(
          "flex min-h-[140px] w-full items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]",
          className
        )}
      >
        {emptyLabel ?? (isZh ? "暂无数据" : "No data")}
      </div>
    );
  }

  let computedLo = Infinity;
  let computedHi = -Infinity;
  for (const c of cells) {
    if (!Number.isFinite(c.value)) continue;
    if (c.value < computedLo) computedLo = c.value;
    if (c.value > computedHi) computedHi = c.value;
  }
  const lo = minValue ?? (computedLo !== Infinity ? computedLo : 0);
  const hi = maxValue ?? (computedHi !== -Infinity ? computedHi : 1);
  const range = hi - lo || 1;
  const clampedFocusX = xLabels.length > 0 ? Math.min(focusCoord.x, xLabels.length - 1) : 0;
  const clampedFocusY = yLabels.length > 0 ? Math.min(focusCoord.y, yLabels.length - 1) : 0;

  const activeCell = hovered ? (cellMap.get(`${hovered.x}:${hovered.y}`) ?? null) : null;
  const activeXLabel = hovered ? xLabels[hovered.x] : undefined;
  const activeYLabel = hovered ? yLabels[hovered.y] : undefined;
  const rowGridTemplate = `minmax(56px, 84px) repeat(${xLabels.length}, minmax(36px, 1fr))`;

  return (
    <div className={toneCn("space-y-3", className)}>
      {/* Live Readout + Intensity Scale Legend */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          aria-live="polite"
          className="tone-tabular min-h-[20px] text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)]"
        >
          {hovered && activeXLabel !== undefined && activeYLabel !== undefined ? (
            <span className="inline-flex flex-wrap items-center gap-1.5">
              <span className="font-medium text-[var(--tone-ink)]">
                {activeYLabel} × {activeXLabel}
              </span>
              <span className="text-[var(--tone-ink-faint)]">·</span>
              <strong className="font-semibold text-[var(--tone-ink)]">
                {activeCell ? fmt(activeCell.value) : "—"}
                {activeCell && unitLabel ? ` ${unitLabel}` : ""}
              </strong>
              {activeCell?.label && (
                <>
                  <span className="text-[var(--tone-ink-faint)]">·</span>
                  <span className="text-[var(--tone-ink-muted)]">{activeCell.label}</span>
                </>
              )}
            </span>
          ) : (
            <span className="text-[var(--tone-ink-muted)]">
              {isZh
                ? `区间 ${fmt(lo)} – ${fmt(hi)}${unitLabel ? ` ${unitLabel}` : ""}`
                : `Range ${fmt(lo)} – ${fmt(hi)}${unitLabel ? ` ${unitLabel}` : ""}`}
            </span>
          )}
        </div>
        <div className="tone-tabular inline-flex items-center gap-1 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
          <span>{fmt(lo)}</span>
          {HEATMAP_OPACITIES.map((op, lvl) => (
            <span
              key={lvl}
              className="relative h-2.5 w-3.5 overflow-hidden rounded-[calc(var(--tone-radius-sm)*0.35)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-muted)]"
            >
              {colorVar ? (
                op > 0 && (
                  <span
                    className="absolute inset-0"
                    style={{ backgroundColor: colorVar, opacity: op }}
                  />
                )
              ) : (
                <span
                  className="absolute inset-0"
                  style={{ backgroundColor: CHART_SEQ_VARS[lvl] }}
                />
              )}
            </span>
          ))}
          <span>{fmt(hi)}</span>
        </div>
      </div>

      {/* 2D Matrix Grid (WAI-ARIA compliant grid > row > header/gridcell) */}
      <div className="tone-no-scrollbar overflow-x-auto pb-1">
        <div
          role="grid"
          aria-label={ariaLabel ?? (isZh ? "二维矩阵热力图" : "2D matrix heatmap")}
          className="space-y-1"
        >
          {/* Header Row */}
          <div
            role="row"
            style={{ gridTemplateColumns: rowGridTemplate }}
            className="grid items-center gap-1"
          >
            <div role="columnheader" aria-label={isZh ? "行维度" : "Row"} />
            {xLabels.map((xLbl, xIdx) => {
              const colActive = hovered?.x === xIdx;
              return (
                <div
                  key={`x-${xIdx}`}
                  role="columnheader"
                  className={`truncate px-1 pb-1 text-center text-[length:var(--tone-text-sm)] transition-colors ${
                    colActive
                      ? "font-semibold text-[var(--tone-ink)]"
                      : "font-medium text-[var(--tone-ink-faint)]"
                  }`}
                >
                  {xLbl}
                </div>
              );
            })}
          </div>

          {/* Matrix Data Rows */}
          {yLabels.map((yLbl, yIdx) => {
            const rowActive = hovered?.y === yIdx;
            return (
              <div
                key={`y-${yIdx}`}
                role="row"
                style={{ gridTemplateColumns: rowGridTemplate }}
                className="grid items-center gap-1"
              >
                <div
                  role="rowheader"
                  className={`truncate pe-2 text-end text-[length:var(--tone-text-sm)] transition-colors ${
                    rowActive
                      ? "font-semibold text-[var(--tone-ink)]"
                      : "font-medium text-[var(--tone-ink-muted)]"
                  }`}
                >
                  {yLbl}
                </div>
                {xLabels.map((xLbl, xIdx) => {
                  const cell = cellMap.get(`${xIdx}:${yIdx}`);
                  const hasVal = cell !== undefined && Number.isFinite(cell.value);
                  const ratio = hasVal ? Math.max(0, Math.min(1, (cell.value - lo) / range)) : 0;
                  const seqBucket = Math.min(4, Math.floor(ratio * 4.999));
                  const fillOpacity = !hasVal ? 0 : ratio === 0 ? 0.05 : 0.1 + ratio * 0.84;
                  const isCellActive = hovered?.x === xIdx && hovered?.y === yIdx;
                  const isCrosshair =
                    hovered !== null && !isCellActive && (hovered.x === xIdx || hovered.y === yIdx);
                  const cellInk = resolveHeatmapCellInk(colorVar, seqBucket, fillOpacity);

                  return (
                    <button
                      key={`cell-${xIdx}-${yIdx}`}
                      ref={(el) => {
                        const k = `${xIdx}:${yIdx}`;
                        if (el) matrixCellRefs.current.set(k, el);
                        else matrixCellRefs.current.delete(k);
                      }}
                      type="button"
                      role="gridcell"
                      tabIndex={xIdx === clampedFocusX && yIdx === clampedFocusY ? 0 : -1}
                      aria-label={`${yLbl} × ${xLbl}: ${hasVal ? fmt(cell.value) : "—"}${unitLabel ? ` ${unitLabel}` : ""}`}
                      onMouseEnter={() => setHovered({ x: xIdx, y: yIdx })}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => {
                        setFocusCoord({ x: xIdx, y: yIdx });
                        setHovered({ x: xIdx, y: yIdx });
                      }}
                      onBlur={() => setHovered(null)}
                      onKeyDown={(e) => {
                        if (isImeComposing(e)) return;
                        let nx = xIdx;
                        let ny = yIdx;
                        if (e.key === "ArrowRight") nx = Math.min(xLabels.length - 1, xIdx + 1);
                        else if (e.key === "ArrowLeft") nx = Math.max(0, xIdx - 1);
                        else if (e.key === "ArrowDown") ny = Math.min(yLabels.length - 1, yIdx + 1);
                        else if (e.key === "ArrowUp") ny = Math.max(0, yIdx - 1);
                        else if (e.key === "Home") nx = 0;
                        else if (e.key === "End") nx = Math.max(0, xLabels.length - 1);
                        else return;
                        if (nx !== xIdx || ny !== yIdx) {
                          e.preventDefault();
                          focusMatrixCell(nx, ny);
                        }
                      }}
                      onClick={() => {
                        if (cell && onCellClick) {
                          onCellClick({ ...cell, xLabel: xLbl, yLabel: yLbl });
                        }
                      }}
                      style={{
                        borderColor: isCellActive
                          ? "var(--tone-ink)"
                          : isCrosshair
                            ? "var(--tone-border-strong)"
                            : "var(--tone-border-subtle)",
                      }}
                      className={`tone-focus relative flex h-8 min-w-[36px] items-center justify-center overflow-hidden rounded-[var(--tone-radius-sm)] border bg-[var(--tone-bg-muted)] transition-colors ${
                        onCellClick && cell ? "cursor-pointer" : "cursor-default"
                      }`}
                    >
                      {hasVal && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0"
                          style={
                            colorVar
                              ? { backgroundColor: colorVar, opacity: fillOpacity }
                              : { backgroundColor: CHART_SEQ_VARS[seqBucket] }
                          }
                        />
                      )}
                      {showValues && hasVal && (
                        <span
                          style={{ color: cellInk }}
                          className="tone-tabular relative z-10 text-[length:var(--tone-text-sm)] font-medium"
                        >
                          {fmt(cell.value)}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* --- 3.9 ToneFunnelChart (Conversion Funnel Chart) --- */

export interface ToneFunnelStage {
  id: string;
  label: string;
  value: number;
  compareValue?: number;
  colorVar?: string;
  detail?: string;
}

export interface ToneFunnelChartProps {
  stages: ReadonlyArray<ToneFunnelStage>;
  valueFormatter?: (value: number) => string;
  primaryLabel?: string;
  compareLabel?: string;
  showStepRates?: boolean;
  showOverallRates?: boolean;
  onStageClick?: (stage: ToneFunnelStage, index: number) => void;
  ariaLabel?: string;
  emptyLabel?: string;
  locale?: ToneLocale;
  className?: string;
}

export function ToneFunnelChart({
  stages,
  valueFormatter,
  primaryLabel,
  compareLabel,
  showStepRates = true,
  showOverallRates = true,
  onStageClick,
  ariaLabel,
  emptyLabel,
  locale: localeProp,
  className = "",
}: ToneFunnelChartProps) {
  const activeLocale = useToneLocale(localeProp);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);

  const fmt = React.useCallback(
    (v: number) =>
      valueFormatter ? valueFormatter(v) : formatToneNumber(v, { locale: activeLocale }),
    [valueFormatter, activeLocale]
  );

  const fmtPct = (ratio: number) =>
    formatToneNumber(ratio, {
      locale: activeLocale,
      percent: true,
      decimals: ratio > 0 && ratio < 0.1 ? 1 : ratio === 1 ? 0 : 1,
    });

  if (!stages.length) {
    return (
      <div
        role="img"
        aria-label={ariaLabel ?? (isZh ? "转化漏斗图" : "Conversion funnel chart")}
        className={toneCn(
          "flex min-h-[140px] w-full items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]",
          className
        )}
      >
        {emptyLabel ?? (isZh ? "暂无数据" : "No data")}
      </div>
    );
  }

  const hasCompare = stages.some((s) => s.compareValue !== undefined);
  let maxVal = 1;
  for (const s of stages) {
    if (Number.isFinite(s.value) && s.value > maxVal) maxVal = s.value;
    if (
      s.compareValue !== undefined &&
      Number.isFinite(s.compareValue) &&
      s.compareValue > maxVal
    ) {
      maxVal = s.compareValue;
    }
  }
  const firstRaw = stages[0]?.value;
  const firstVal = firstRaw !== undefined && Number.isFinite(firstRaw) ? Math.max(0, firstRaw) : 0;

  return (
    <div
      role="region"
      aria-label={ariaLabel ?? (isZh ? "转化漏斗图" : "Conversion funnel chart")}
      className={toneCn("space-y-2.5", className)}
      onMouseLeave={() => setHoveredId(null)}
    >
      {hasCompare && (
        <div className="flex flex-wrap items-center gap-4 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-[calc(var(--tone-radius-sm)*0.35)]"
              style={{ backgroundColor: "var(--tone-chart-1)" }}
            />
            <span className="font-medium text-[var(--tone-ink-secondary)]">
              {primaryLabel ?? (isZh ? "当前周期" : "Current")}
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-[calc(var(--tone-radius-sm)*0.35)]"
              style={{ backgroundColor: "var(--tone-chart-3)" }}
            />
            <span className="font-medium text-[var(--tone-ink-secondary)]">
              {compareLabel ?? (isZh ? "对比基线" : "Comparison")}
            </span>
          </span>
        </div>
      )}

      <div className="space-y-2">
        {stages.map((stage, idx) => {
          const safeVal = Math.max(0, Number.isFinite(stage.value) ? stage.value : 0);
          const safeCompare =
            stage.compareValue !== undefined && Number.isFinite(stage.compareValue)
              ? Math.max(0, stage.compareValue)
              : null;
          const prevRaw = idx > 0 ? stages[idx - 1]?.value : undefined;
          const prevVal =
            idx > 0
              ? prevRaw !== undefined && Number.isFinite(prevRaw)
                ? Math.max(0, prevRaw)
                : 0
              : safeVal;
          const stepRate = idx === 0 ? 1 : prevVal > 0 ? safeVal / prevVal : 0;
          const overallRate = firstVal > 0 ? safeVal / firstVal : 0;
          const widthPct = Math.max(safeVal > 0 ? 3 : 0, (safeVal / maxVal) * 100);
          const comparePct =
            safeCompare !== null
              ? Math.max(safeCompare > 0 ? 3 : 0, (safeCompare / maxVal) * 100)
              : null;
          const barColor = getChartColorVar(idx, stage.colorVar);
          const isDimmed = hoveredId !== null && hoveredId !== stage.id;

          const inner = (
            <div className="w-full space-y-1.5 text-start">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="tone-tabular text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-faint)]"
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]">
                    {stage.label}
                  </span>
                  {stage.detail && (
                    <span className="truncate text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
                      {stage.detail}
                    </span>
                  )}
                </div>

                <div className="tone-tabular flex shrink-0 items-center gap-2 text-[length:var(--tone-text-sm)]">
                  <span className="font-semibold text-[var(--tone-ink)]">{fmt(safeVal)}</span>
                  {safeCompare !== null && (
                    <span className="text-[var(--tone-ink-faint)]">
                      {isZh ? "对比" : "vs"} {fmt(safeCompare)}
                    </span>
                  )}
                  {showOverallRates && (
                    <span className="inline-flex items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-ink-secondary)]">
                      {fmtPct(overallRate)}
                    </span>
                  )}
                </div>
              </div>

              {/* Primary + Optional Comparison Track */}
              <div className="space-y-1">
                <div className="h-6 w-full overflow-hidden rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-muted)]">
                  <motion.div
                    initial={reduced ? undefined : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={
                      reduced
                        ? TONE_INSTANT_TRANSITION
                        : {
                            duration: TONE_DURATIONS.roll,
                            delay: toneStaggerDelay(idx, TONE_STAGGER.base, TONE_STAGGER.maxTotal),
                            ease: TONE_EASE_OUT,
                          }
                    }
                    style={{
                      width: `${widthPct}%`,
                      backgroundColor: barColor,
                    }}
                    className="h-full origin-left rounded-[var(--tone-radius-md)] rtl:origin-right"
                  />
                </div>
                {comparePct !== null && (
                  <div className="h-2 w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-muted)]">
                    <motion.div
                      initial={reduced ? undefined : { scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={
                        reduced
                          ? TONE_INSTANT_TRANSITION
                          : {
                              duration: TONE_DURATIONS.roll,
                              delay: toneStaggerDelay(
                                idx + 1,
                                TONE_STAGGER.base,
                                TONE_STAGGER.maxTotal
                              ),
                              ease: TONE_EASE_OUT,
                            }
                      }
                      style={{
                        width: `${comparePct}%`,
                        backgroundColor: "var(--tone-chart-3)",
                      }}
                      className="h-full origin-left rounded-[var(--tone-radius-pill)] rtl:origin-right"
                    />
                  </div>
                )}
              </div>
            </div>
          );

          return (
            <div key={stage.id} className="space-y-1.5">
              {showStepRates && idx > 0 && (
                <div className="tone-tabular flex items-center gap-1.5 ps-6 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <path
                      d="M6 2V10M6 10L3.25 7.25M6 10L8.75 7.25"
                      stroke="currentColor"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>
                    <span className="sr-only">{isZh ? "步间留存 " : "Step retention "}</span>
                    <strong className="font-medium text-[var(--tone-ink-secondary)]">
                      {fmtPct(stepRate)}
                    </strong>
                  </span>
                </div>
              )}

              {onStageClick ? (
                <button
                  type="button"
                  onMouseEnter={() => setHoveredId(stage.id)}
                  onFocus={() => setHoveredId(stage.id)}
                  onBlur={() => setHoveredId((c) => (c === stage.id ? null : c))}
                  onClick={() => onStageClick(stage, idx)}
                  style={{ opacity: isDimmed ? 0.52 : 1 }}
                  className="tone-focus tone-pressable tone-press-card block w-full cursor-pointer rounded-[var(--tone-radius-lg)] p-2 hover:bg-[var(--tone-bg-hover)]"
                >
                  {inner}
                </button>
              ) : (
                <div
                  onMouseEnter={() => setHoveredId(stage.id)}
                  style={{ opacity: isDimmed ? 0.52 : 1 }}
                  className="rounded-[var(--tone-radius-lg)] p-2 transition-[opacity,background-color] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)]"
                >
                  {inner}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* --- 3.10 ToneRadialGauge (Semi / Full Circle Radial Gauge) --- */

export interface ToneRadialGaugeThreshold {
  value: number;
  colorVar: string;
}

export interface ToneRadialGaugeProps {
  value: number;
  min?: number;
  max?: number;
  variant?: "semi" | "full";
  size?: number;
  thickness?: number;
  label?: string;
  sublabel?: string;
  valueFormatter?: (value: number) => string;
  colorVar?: string;
  thresholds?: ReadonlyArray<ToneRadialGaugeThreshold>;
  showBounds?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function ToneRadialGauge({
  value,
  min = 0,
  max = 100,
  variant = "semi",
  size = 180,
  thickness = 14,
  label,
  sublabel,
  valueFormatter,
  colorVar = "var(--tone-chart-1)",
  thresholds,
  showBounds,
  ariaLabel,
  className = "",
}: ToneRadialGaugeProps) {
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const safeVal = Number.isFinite(value) ? value : min;
  const clamped = Math.max(min, Math.min(max, safeVal));
  const span = max - min || 1;
  const ratio = Math.max(0, Math.min(1, (clamped - min) / span));

  const resolvedColor = React.useMemo(() => {
    if (!thresholds || thresholds.length === 0) return colorVar;
    const sorted = [...thresholds].sort((a, b) => a.value - b.value);
    let picked = sorted[0]?.colorVar ?? colorVar;
    for (const t of sorted) {
      if (clamped >= t.value) picked = t.colorVar;
    }
    return picked;
  }, [thresholds, clamped, colorVar]);

  const formattedValue = valueFormatter
    ? valueFormatter(clamped)
    : formatToneNumber(clamped, { locale: "en" });

  const shouldShowBounds = showBounds ?? variant === "semi";

  if (variant === "full") {
    const r = (size - thickness - 6) / 2;
    const c = size / 2;
    const circ = 2 * Math.PI * r;
    const targetOffset = circ * (1 - ratio);

    return (
      <div
        role="meter"
        aria-valuenow={clamped}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-label={ariaLabel ?? label ?? "Radial gauge"}
        className={toneCn("relative inline-flex flex-col items-center justify-center", className)}
        style={{ width: size, height: size }}
      >
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90 overflow-visible"
          aria-hidden="true"
        >
          <circle
            cx={c}
            cy={c}
            r={r}
            fill="none"
            stroke="var(--tone-bg-muted)"
            strokeWidth={thickness}
          />
          <motion.circle
            cx={c}
            cy={c}
            r={r}
            fill="none"
            stroke={resolvedColor}
            strokeWidth={thickness}
            strokeLinecap="round"
            strokeDasharray={circ}
            initial={reduced ? { strokeDashoffset: targetOffset } : { strokeDashoffset: circ }}
            animate={{ strokeDashoffset: targetOffset }}
            transition={reduced ? TONE_INSTANT_TRANSITION : TONE_SPRING_GENTLE}
          />
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <span className="tone-tabular text-[length:var(--tone-text-2xl)] leading-none font-semibold tracking-[-0.025em] text-[var(--tone-ink)]">
            <ToneRollingNumber value={formattedValue} />
          </span>
          {label && (
            <span className="mt-1.5 max-w-full truncate text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)]">
              {label}
            </span>
          )}
          {sublabel && (
            <span className="mt-0.5 max-w-full truncate text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
              {sublabel}
            </span>
          )}
        </div>
      </div>
    );
  }

  // Semi-circle 180-degree top arch
  const r = (size - thickness - 8) / 2;
  const cx = size / 2;
  const cy = r + thickness / 2 + 4;
  const svgHeight = Math.ceil(cy + thickness / 2 + (shouldShowBounds ? 18 : 6));
  const arcPath = `M ${(cx - r).toFixed(2)} ${cy.toFixed(2)} A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${(cx + r).toFixed(2)} ${cy.toFixed(2)}`;
  const semiLen = Math.PI * r;
  const targetOffset = semiLen * (1 - ratio);

  return (
    <div
      role="meter"
      aria-valuenow={clamped}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-label={ariaLabel ?? label ?? "Semi-circular radial gauge"}
      className={toneCn("relative inline-flex flex-col items-center", className)}
      style={{ width: size }}
    >
      <svg
        width={size}
        height={svgHeight}
        viewBox={`0 0 ${size} ${svgHeight}`}
        className="block overflow-visible"
        aria-hidden="true"
      >
        <path
          d={arcPath}
          fill="none"
          stroke="var(--tone-bg-muted)"
          strokeWidth={thickness}
          strokeLinecap="round"
        />
        <motion.path
          d={arcPath}
          fill="none"
          stroke={resolvedColor}
          strokeWidth={thickness}
          strokeLinecap="round"
          strokeDasharray={semiLen}
          initial={reduced ? { strokeDashoffset: targetOffset } : { strokeDashoffset: semiLen }}
          animate={{ strokeDashoffset: targetOffset }}
          transition={reduced ? TONE_INSTANT_TRANSITION : TONE_SPRING_GENTLE}
        />
        {shouldShowBounds && (
          <>
            <text
              x={cx - r}
              y={svgHeight - 2}
              textAnchor="middle"
              fill="var(--tone-ink-faint)"
              fontSize="12"
              className="tone-tabular"
            >
              {formatToneNumber(min, { locale: "en" })}
            </text>
            <text
              x={cx + r}
              y={svgHeight - 2}
              textAnchor="middle"
              fill="var(--tone-ink-faint)"
              fontSize="12"
              className="tone-tabular"
            >
              {formatToneNumber(max, { locale: "en" })}
            </text>
          </>
        )}
      </svg>
      <div
        style={{ bottom: shouldShowBounds ? 16 : 4 }}
        className="pointer-events-none absolute inset-x-4 flex flex-col items-center text-center"
      >
        <span className="tone-tabular text-[length:var(--tone-text-2xl)] leading-none font-semibold tracking-[-0.025em] text-[var(--tone-ink)]">
          <ToneRollingNumber value={formattedValue} />
        </span>
        {label && (
          <span className="mt-1 max-w-full truncate text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)]">
            {label}
          </span>
        )}
        {sublabel && (
          <span className="mt-0.5 max-w-full truncate text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}

/* --- 3.11 ToneChartCard (Standardized Analytical Chart Container) --- */

export interface ToneChartCardTableData {
  headers: ReadonlyArray<string>;
  rows: ReadonlyArray<ReadonlyArray<React.ReactNode>>;
}

export interface ToneChartCardProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  metric?: React.ReactNode;
  delta?: string;
  deltaTone?: "success" | "danger" | "destructive" | "neutral";
  controls?: React.ReactNode;
  loading?: boolean;
  empty?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  /** Optional tabular dataset enabling one-click Chart ↔ Data Table toggle. */
  tableData?: ToneChartCardTableData;
  defaultView?: "chart" | "table";
  /** Optional CSV export handler (renders a precision export icon button in the header). */
  onExportCsv?: () => void;
  footer?: React.ReactNode;
  /** Card padding rhythm: `"default"` standard card or `"compact"` dense telemetry card. */
  variant?: "default" | "compact";
  locale?: ToneLocale;
  className?: string;
  children?: React.ReactNode;
}

export function ToneChartCard({
  title,
  subtitle,
  metric,
  delta,
  deltaTone = "success",
  controls,
  loading = false,
  empty = false,
  emptyTitle,
  emptyDescription,
  tableData,
  defaultView = "chart",
  onExportCsv,
  footer,
  variant = "default",
  locale: localeProp,
  className = "",
  children,
}: ToneChartCardProps) {
  const _toneLoc = useToneLocale(localeProp);
  const isZh = _toneLoc === "zh" || _toneLoc === "zh-tw";
  const [view, setView] = React.useState<"chart" | "table">(defaultView);
  const canToggleTable = Boolean(tableData && tableData.headers.length > 0);
  const activeView = canToggleTable ? view : "chart";

  const resolvedDeltaTone =
    deltaTone === "danger" || deltaTone === "destructive"
      ? ("destructive" as const)
      : deltaTone === "success"
        ? ("success" as const)
        : ("neutral" as const);

  return (
    <section
      data-slot="card"
      data-variant={variant === "default" ? undefined : variant}
      style={{ fontFamily: "var(--tone-font-sans)" }}
      className={toneCn(
        "tone-card min-w-0 text-[var(--tone-ink)]",
        variant === "compact" ? "p-3.5" : "p-[var(--tone-card-p)]",
        className
      )}
    >
      {/* Card Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-[min(100%,11rem)] flex-1 space-y-1">
          <h3 className="truncate text-[length:var(--tone-text-base)] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
            {title}
          </h3>
          {subtitle && (
            <p className="text-[length:var(--tone-text-caption)] text-[var(--tone-ink-muted)]">
              {subtitle}
            </p>
          )}
          {(metric !== undefined || delta) && (
            <div className="flex flex-wrap items-baseline gap-2 pt-1">
              {metric !== undefined && (
                <span className="tone-tabular text-[length:var(--tone-text-2xl)] leading-none font-semibold tracking-[-0.025em] text-[var(--tone-ink)]">
                  {typeof metric === "number" ||
                  (typeof metric === "string" && /\d/.test(metric)) ? (
                    <ToneRollingNumber value={metric} />
                  ) : (
                    metric
                  )}
                </span>
              )}
              {delta && (
                <ToneBadge tone={resolvedDeltaTone} className="tone-tabular">
                  {/\d/.test(delta) ? <ToneRollingNumber value={delta} /> : delta}
                </ToneBadge>
              )}
            </div>
          )}
        </div>

        {(controls || canToggleTable || onExportCsv) && (
          <div className="flex max-w-full min-w-0 flex-wrap items-center gap-1.5">
            {controls}
            {canToggleTable && (
              <ToneSegmentedControl<"chart" | "table">
                ariaLabel={isZh ? "切换图表或数据表视图" : "Switch chart or table view"}
                size="sm"
                value={activeView}
                onChange={setView}
                locale={localeProp}
                options={[
                  {
                    value: "chart",
                    label: isZh ? "图表" : "Chart",
                    icon: (
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M3 13V8.5M8 13V4M13 13V6.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    ),
                  },
                  {
                    value: "table",
                    label: isZh ? "数据表" : "Table",
                    icon: (
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <rect
                          x="2.25"
                          y="3"
                          width="11.5"
                          height="10"
                          rx="1.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                        <path
                          d="M2.25 6.5H13.75M6.5 6.5V13"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                      </svg>
                    ),
                  },
                ]}
              />
            )}
            {onExportCsv && (
              <ToneButton
                type="button"
                variant="secondary"
                size="sm"
                onClick={onExportCsv}
                aria-label={isZh ? "导出 CSV" : "Export CSV"}
                title={isZh ? "导出 CSV" : "Export CSV"}
              >
                <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M8 2.5V10M8 10L5 7M8 10L11 7M3 12.75H13"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>CSV</span>
              </ToneButton>
            )}
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className={variant === "compact" ? "mt-3" : "mt-4"} aria-busy={loading || undefined}>
        {loading ? (
          <div
            data-tone-loading="true"
            className="flex h-[200px] flex-col justify-between rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-4"
          >
            <div className="flex items-center gap-3">
              <div className="tone-skeleton h-3 w-16 rounded-[var(--tone-radius-sm)]" />
              <div className="tone-skeleton h-3 w-20 rounded-[var(--tone-radius-sm)]" />
            </div>
            <div className="flex flex-1 items-end gap-2.5 pt-4">
              {[42, 68, 54, 84, 62, 92, 74, 58].map((pct, i) => (
                <div
                  key={i}
                  style={{ height: `${pct}%` }}
                  className="tone-skeleton flex-1 rounded-t-[var(--tone-radius-sm)]"
                />
              ))}
            </div>
          </div>
        ) : empty ? (
          <ToneEmptyState
            compact
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 19.5H20M6.5 16V11M12 16V7M17.5 16V12.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            }
            title={emptyTitle ?? (isZh ? "暂无数据" : "No data")}
            description={emptyDescription}
            className="min-h-[180px]"
          />
        ) : activeView === "table" && tableData ? (
          <div className="tone-scrollbar overflow-x-auto border-y border-[var(--tone-border-subtle)]">
            <table className="w-full border-collapse text-start text-[length:var(--tone-text-sm)]">
              <thead>
                <tr className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
                  {tableData.headers.map((h, idx) => (
                    <th
                      key={`${h}-${idx}`}
                      scope="col"
                      className={`px-3 py-2 font-medium text-[var(--tone-ink-secondary)] ${
                        idx > 0 ? "text-end" : "text-start"
                      }`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableData.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="border-b border-[var(--tone-border-subtle)] last:border-b-0 hover:bg-[var(--tone-bg-hover)]"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`tone-tabular px-3 py-2 ${
                          cIdx > 0
                            ? "text-end text-[var(--tone-ink)]"
                            : "font-medium text-[var(--tone-ink)]"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          children
        )}
      </div>

      {footer && (
        <div className="mt-4 border-t border-[var(--tone-border-subtle)] pt-3 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
          {footer}
        </div>
      )}
    </section>
  );
}

export {
  ToneCitationChip,
  type ToneCitationChipProps,
  type ToneCitationChipVariant,
  type ToneCitationSource,
};

function normalizePct(value: number): number {
  if (!Number.isFinite(value)) return 0;
  const pct = value > 0 && value <= 1 ? value * 100 : value;
  return Math.max(0, Math.min(100, Math.round(pct)));
}

function safeAiJsonStringify(value: unknown, maxChars = 64_000): string {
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
  locale?: ToneLocale;
  className?: string;
}

function ToneReasoningElapsedLabel({
  status,
  durationSec,
  isZh,
}: {
  status: ToneReasoningPanelProps["status"];
  durationSec: number;
  isZh: boolean;
}) {
  const [elapsed, setElapsed] = React.useState<number>(durationSec);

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

  if (status === "thinking") {
    return (
      <>{isZh ? `深度推理中 · ${elapsed.toFixed(1)}s` : `Reasoning · ${elapsed.toFixed(1)}s`}</>
    );
  }
  return <>{isZh ? `已思考 ${elapsed.toFixed(1)} 秒` : `Thought for ${elapsed.toFixed(1)}s`}</>;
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
  const activeLocale = useToneLocale(localeProp);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const [internalOpen, setInternalOpen] = React.useState<boolean>(
    defaultOpen ?? status === "thinking"
  );
  const prevStatusRef = React.useRef(status);

  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = (next: boolean) => {
    if (controlledOpen === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  };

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
    title !== undefined ? (
      title
    ) : (
      <ToneReasoningElapsedLabel status={status} durationSec={durationSec} isZh={isZh} />
    );

  return (
    <div
      className={toneCn(
        "rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
        className
      )}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setOpen(!isOpen)}
        className="tone-focus flex w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--tone-radius-xl)] px-3.5 py-2.5 text-start transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]"
      >
        <div className="flex min-w-0 items-center gap-2">
          <span
            key={status}
            className="tone-swap-in inline-flex shrink-0 items-center justify-center"
          >
            {status === "thinking" ? (
              <ToneSpinner size="sm" role="presentation" aria-hidden="true" className="shrink-0" />
            ) : (
              <Check
                size={14}
                strokeWidth={TONE_ICON_STROKE}
                absoluteStrokeWidth
                className="shrink-0 text-[var(--tone-ink-muted)]"
              />
            )}
          </span>
          <span
            style={{ fontSize: "var(--tone-text-caption)" }}
            className={`tone-tabular truncate font-medium ${
              status === "thinking" ? "tone-shimmer-text" : "text-[var(--tone-ink-secondary)]"
            }`}
          >
            {headerLabel}
          </span>
        </div>
        <ChevronDown
          size={14}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          data-state={isOpen ? "open" : "closed"}
          className="tone-chevron shrink-0 text-[var(--tone-ink-faint)]"
        />
      </button>

      <ToneCollapse open={isOpen} unmountOnExit>
        <div className="border-t border-[var(--tone-border-subtle)]">
          <div className="tone-scrollbar max-h-[360px] overflow-y-auto px-4 py-3">
            <div className="space-y-2 border-s-2 border-[var(--tone-border)] ps-3.5">
              {steps && steps.length > 0 && (
                <ol className="space-y-1.5">
                  {steps.map((step, idx) => (
                    <li
                      key={idx}
                      style={
                        {
                          fontSize: "var(--tone-text-caption)",
                          "--tone-i": idx,
                        } as React.CSSProperties
                      }
                      className="tone-rise-in leading-relaxed text-[var(--tone-ink-muted)]"
                    >
                      <span className="tone-tabular me-1.5 text-[var(--tone-ink-faint)]">
                        {String(idx + 1).padStart(2, "0")}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              )}
              {content && (
                <div
                  style={{ fontSize: "var(--tone-text-caption)" }}
                  className="leading-relaxed text-[var(--tone-ink-muted)]"
                >
                  {content}
                </div>
              )}
            </div>
          </div>
        </div>
      </ToneCollapse>
    </div>
  );
}

/* --- 4.2 ToneCitationChip (re-exported from ./citation-chip) + ToneSourcesBar --- */

export interface ToneSourcesBarProps {
  sources: ReadonlyArray<ToneCitationSource>;
  defaultExpanded?: boolean;
  onSelectSource?: (source: ToneCitationSource) => void;
  locale?: ToneLocale;
  className?: string;
}

export function ToneSourcesBar({
  sources,
  defaultExpanded = false,
  onSelectSource,
  locale: localeProp,
  className = "",
}: ToneSourcesBarProps) {
  const activeLocale = useToneLocale(localeProp);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const [expanded, setExpanded] = React.useState(defaultExpanded);

  if (sources.length === 0) return null;

  return (
    <div
      className={toneCn(
        "rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
        className
      )}
    >
      <div className="flex items-center justify-between gap-2 px-1.5 py-1">
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((v) => !v)}
          className="tone-focus flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-[var(--tone-radius-lg)] px-2 py-1 text-start transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]"
        >
          <BookOpen
            size={13}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className="shrink-0 text-[var(--tone-ink-muted)]"
          />
          <span
            style={{ fontSize: "var(--tone-text-caption)" }}
            className="tone-tabular font-semibold text-[var(--tone-ink)]"
          >
            {isZh ? `来源 (${sources.length})` : `Sources (${sources.length})`}
          </span>
        </button>
        <div className="hidden min-w-0 items-center gap-1 overflow-hidden sm:flex">
          {sources.slice(0, 3).map((s) => (
            <ToneHoverCard
              key={s.id}
              side="top"
              align="end"
              className="w-64 p-3"
              trigger={
                <button
                  type="button"
                  onClick={() => onSelectSource?.(s)}
                  style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
                  className="tone-focus inline-block max-w-[140px] cursor-pointer truncate rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                >
                  {s.domain}
                </button>
              }
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <span
                    style={{ fontSize: "var(--tone-text-caption)" }}
                    className="tone-tabular font-semibold text-[var(--tone-ink)]"
                  >
                    [{s.index}] {s.title}
                  </span>
                  <ArrowUpRight
                    size={12}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className="mt-0.5 shrink-0 text-[var(--tone-ink-faint)]"
                  />
                </div>
                <div
                  style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
                  className="truncate text-[var(--tone-ink-muted)]"
                >
                  {s.domain}
                </div>
                <p
                  style={{ fontSize: "var(--tone-text-caption)" }}
                  className="line-clamp-3 leading-relaxed text-[var(--tone-ink-secondary)]"
                >
                  {s.excerpt}
                </p>
              </div>
            </ToneHoverCard>
          ))}
        </div>
        <button
          type="button"
          aria-expanded={expanded}
          aria-label={
            expanded
              ? isZh
                ? "收起来源列表"
                : "Collapse sources"
              : isZh
                ? "展开来源列表"
                : "Expand sources"
          }
          onClick={() => setExpanded((v) => !v)}
          className="tone-focus inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-control)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] [@media(hover:none),(pointer:coarse)]:min-h-[44px] [@media(hover:none),(pointer:coarse)]:min-w-[44px]"
        >
          <ChevronDown
            size={13}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            data-state={expanded ? "open" : "closed"}
            className="tone-chevron shrink-0"
          />
        </button>
      </div>

      <ToneCollapse open={expanded} unmountOnExit>
        <div className="border-t border-[var(--tone-border-subtle)]">
          <div className="grid grid-cols-1 gap-2 p-3 sm:grid-cols-2">
            {sources.map((src) => (
              <button
                key={src.id}
                type="button"
                onClick={() => onSelectSource?.(src)}
                className="group tone-focus tone-pressable tone-press-card flex cursor-pointer flex-col items-start gap-1 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-2.5 text-start hover:bg-[var(--tone-bg-hover)]"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span
                    style={{ fontSize: "var(--tone-text-caption)" }}
                    className="tone-tabular truncate font-semibold text-[var(--tone-ink)]"
                  >
                    [{src.index}] {src.title}
                  </span>
                  <ArrowUpRight
                    size={12}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className="shrink-0 text-[var(--tone-ink-faint)] transition-[color,translate] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-spring-snappy)] group-hover:text-[var(--tone-ink)] motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 rtl:motion-safe:group-hover:-translate-x-0.5"
                  />
                </div>
                <span
                  style={{
                    fontFamily: "var(--tone-font-mono)",
                    fontSize: "var(--tone-text-sm)",
                  }}
                  className="text-[var(--tone-ink-faint)]"
                >
                  {src.domain}
                </span>
                <p
                  style={{ fontSize: "var(--tone-text-caption)" }}
                  className="line-clamp-2 leading-relaxed text-[var(--tone-ink-muted)]"
                >
                  {src.excerpt}
                </p>
              </button>
            ))}
          </div>
        </div>
      </ToneCollapse>
    </div>
  );
}

/* --- 4.3 ToneDiffViewer (v2: Multi-File Tabs + Word-Level Highlight + Context Folding) --- */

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

export interface ToneDiffFile {
  id: string;
  filename: string;
  language?: string;
  hunks: ReadonlyArray<ToneDiffHunk>;
}

export interface ToneDiffViewerProps {
  /** Single-file filename (optional when `files` is provided) */
  filename?: string;
  language?: string;
  /** Single-file hunks (optional when `files` is provided) */
  hunks?: ReadonlyArray<ToneDiffHunk>;
  /** Multi-file diff tabs; when provided, overrides single-file `filename`/`hunks` */
  files?: ReadonlyArray<ToneDiffFile>;
  /** Controlled active file id in multi-file mode */
  activeFileId?: string;
  /** Called when the user switches files in multi-file mode */
  onActiveFileChange?: (id: string) => void;
  /** Consecutive context line threshold before folding middle rows (default `6`, `0` disables folding) */
  collapseThreshold?: number;
  viewMode?: "unified" | "split";
  defaultViewMode?: "unified" | "split";
  onViewModeChange?: (mode: "unified" | "split") => void;
  onDecision?: (hunkId: string, decision: "accepted" | "rejected" | "pending") => void;
  /** Optional raw before/after text to auto-generate Myers diff hunks via `diff` (`structuredPatch`). */
  oldCode?: string;
  newCode?: string;
  onApplyAll?: () => void;
  locale?: ToneLocale;
  className?: string;
}

interface WordDiffSegment {
  text: string;
  changed: boolean;
}

/**
 * Generates structured `ToneDiffHunk[]` from two raw text buffers using Myers diff (`diff` `structuredPatch`).
 */
export function createToneDiffHunks(
  oldCode: string,
  newCode: string,
  options?: { filename?: string; context?: number }
): ToneDiffHunk[] {
  const file = options?.filename ?? "file";
  const patch = structuredPatch(file, file, oldCode, newCode, "", "", {
    context: options?.context ?? 3,
  });
  return patch.hunks.map((hunk, idx) => {
    let oldLine = hunk.oldStart;
    let newLine = hunk.newStart;
    const lines: ToneDiffLine[] = [];
    for (const raw of hunk.lines) {
      if (raw.startsWith("\\")) continue;
      const prefix = raw[0];
      const content = raw.slice(1);
      if (prefix === "+") {
        lines.push({ kind: "add", newLine: newLine++, content });
      } else if (prefix === "-") {
        lines.push({ kind: "del", oldLine: oldLine++, content });
      } else {
        lines.push({ kind: "context", oldLine: oldLine++, newLine: newLine++, content });
      }
    }
    return {
      id: `hunk-${idx + 1}`,
      header: `@@ -${hunk.oldStart},${hunk.oldLines} +${hunk.newStart},${hunk.newLines} @@`,
      lines,
    };
  });
}

function computeWordDiffPair(
  oldText: string,
  newText: string
): { oldSegs: WordDiffSegment[]; newSegs: WordDiffSegment[] } {
  if (oldText === newText) {
    return {
      oldSegs: [{ text: oldText, changed: false }],
      newSegs: [{ text: newText, changed: false }],
    };
  }
  const parts = diffWordsWithSpace(oldText, newText);
  const hasShared = parts.some((p) => !p.added && !p.removed && p.value.trim().length > 0);
  if (!hasShared) {
    return {
      oldSegs: [{ text: oldText, changed: false }],
      newSegs: [{ text: newText, changed: false }],
    };
  }
  const oldSegs: WordDiffSegment[] = [];
  const newSegs: WordDiffSegment[] = [];
  for (const part of parts) {
    if (part.removed) {
      oldSegs.push({ text: part.value, changed: true });
    } else if (part.added) {
      newSegs.push({ text: part.value, changed: true });
    } else {
      oldSegs.push({ text: part.value, changed: false });
      newSegs.push({ text: part.value, changed: false });
    }
  }
  return {
    oldSegs: oldSegs.length > 0 ? oldSegs : [{ text: "", changed: false }],
    newSegs: newSegs.length > 0 ? newSegs : [{ text: "", changed: false }],
  };
}

function computeInlineDiffMap(lines: ReadonlyArray<ToneDiffLine>): Map<number, WordDiffSegment[]> {
  const segMap = new Map<number, WordDiffSegment[]>();
  let i = 0;
  while (i < lines.length) {
    if (lines[i].kind === "context") {
      i += 1;
      continue;
    }
    const delIndices: number[] = [];
    const addIndices: number[] = [];
    while (i < lines.length && lines[i].kind !== "context") {
      if (lines[i].kind === "del") delIndices.push(i);
      else addIndices.push(i);
      i += 1;
    }
    const pairCount = Math.min(delIndices.length, addIndices.length);
    for (let k = 0; k < pairCount; k += 1) {
      const delIdx = delIndices[k]!;
      const addIdx = addIndices[k]!;
      const oldLine = lines[delIdx]!.content;
      const newLine = lines[addIdx]!.content;
      if (oldLine.length + newLine.length > 2_000) continue;
      const { oldSegs, newSegs } = computeWordDiffPair(oldLine, newLine);
      segMap.set(delIdx, oldSegs);
      segMap.set(addIdx, newSegs);
    }
  }
  return segMap;
}

type UnifiedDiffEntry =
  | { type: "line"; line: ToneDiffLine; lineIndex: number }
  | { type: "collapsed"; collapseKey: string; count: number };

function buildUnifiedDisplayEntries(
  lines: ReadonlyArray<ToneDiffLine>,
  hunkKey: string,
  collapseThreshold: number,
  expandedKeys: ReadonlySet<string>
): UnifiedDiffEntry[] {
  const entries: UnifiedDiffEntry[] = [];
  if (collapseThreshold <= 0) {
    lines.forEach((line, idx) => entries.push({ type: "line", line, lineIndex: idx }));
    return entries;
  }

  let i = 0;
  while (i < lines.length) {
    if (lines[i].kind !== "context") {
      entries.push({ type: "line", line: lines[i], lineIndex: i });
      i += 1;
      continue;
    }
    const runStart = i;
    while (i < lines.length && lines[i].kind === "context") {
      i += 1;
    }
    const runEnd = i;
    const runLen = runEnd - runStart;
    const collapseKey = `${hunkKey}::ctx::${runStart}`;
    if (runLen >= collapseThreshold && !expandedKeys.has(collapseKey)) {
      const keepHead = runStart === 0 ? 0 : 2;
      const keepTail = runEnd === lines.length ? 0 : 2;
      const hiddenStart = runStart + keepHead;
      const hiddenEnd = runEnd - keepTail;
      const hiddenCount = hiddenEnd - hiddenStart;
      if (hiddenCount >= 2) {
        for (let k = runStart; k < hiddenStart; k += 1) {
          entries.push({ type: "line", line: lines[k], lineIndex: k });
        }
        entries.push({ type: "collapsed", collapseKey, count: hiddenCount });
        for (let k = hiddenEnd; k < runEnd; k += 1) {
          entries.push({ type: "line", line: lines[k], lineIndex: k });
        }
        continue;
      }
    }
    for (let k = runStart; k < runEnd; k += 1) {
      entries.push({ type: "line", line: lines[k], lineIndex: k });
    }
  }
  return entries;
}

type SplitDiffEntry =
  | {
      type: "row";
      left: ToneDiffLine | null;
      leftSegments?: WordDiffSegment[];
      right: ToneDiffLine | null;
      rightSegments?: WordDiffSegment[];
    }
  | { type: "collapsed"; collapseKey: string; count: number };

function buildSplitRows(
  lines: ReadonlyArray<ToneDiffLine>,
  hunkKey: string,
  collapseThreshold: number,
  expandedKeys: ReadonlySet<string>,
  segMap: Map<number, WordDiffSegment[]>
): SplitDiffEntry[] {
  const entries: SplitDiffEntry[] = [];
  let i = 0;
  while (i < lines.length) {
    const cur = lines[i];
    if (cur.kind === "context") {
      const runStart = i;
      while (i < lines.length && lines[i].kind === "context") {
        i += 1;
      }
      const runEnd = i;
      const runLen = runEnd - runStart;
      const collapseKey = `${hunkKey}::ctx::${runStart}`;
      if (collapseThreshold > 0 && runLen >= collapseThreshold && !expandedKeys.has(collapseKey)) {
        const keepHead = runStart === 0 ? 0 : 2;
        const keepTail = runEnd === lines.length ? 0 : 2;
        const hiddenStart = runStart + keepHead;
        const hiddenEnd = runEnd - keepTail;
        const hiddenCount = hiddenEnd - hiddenStart;
        if (hiddenCount >= 2) {
          for (let k = runStart; k < hiddenStart; k += 1) {
            entries.push({ type: "row", left: lines[k], right: lines[k] });
          }
          entries.push({ type: "collapsed", collapseKey, count: hiddenCount });
          for (let k = hiddenEnd; k < runEnd; k += 1) {
            entries.push({ type: "row", left: lines[k], right: lines[k] });
          }
          continue;
        }
      }
      for (let k = runStart; k < runEnd; k += 1) {
        entries.push({ type: "row", left: lines[k], right: lines[k] });
      }
      continue;
    }

    const dels: Array<{ line: ToneDiffLine; idx: number }> = [];
    const adds: Array<{ line: ToneDiffLine; idx: number }> = [];
    while (i < lines.length && lines[i].kind !== "context") {
      if (lines[i].kind === "del") dels.push({ line: lines[i], idx: i });
      else adds.push({ line: lines[i], idx: i });
      i += 1;
    }
    const count = Math.max(dels.length, adds.length);
    for (let j = 0; j < count; j += 1) {
      const leftItem = dels[j] ?? null;
      const rightItem = adds[j] ?? null;
      entries.push({
        type: "row",
        left: leftItem?.line ?? null,
        leftSegments: leftItem ? segMap.get(leftItem.idx) : undefined,
        right: rightItem?.line ?? null,
        rightSegments: rightItem ? segMap.get(rightItem.idx) : undefined,
      });
    }
  }
  return entries;
}

function renderDiffLineContent(
  content: string,
  kind: "context" | "add" | "del",
  segments?: WordDiffSegment[]
): React.ReactNode {
  if (!segments || kind === "context") return content;
  return segments.map((seg, idx) =>
    seg.changed ? (
      <mark
        key={idx}
        style={{
          backgroundColor:
            kind === "add"
              ? "color-mix(in srgb, var(--tone-success) 24%, transparent)"
              : "color-mix(in srgb, var(--tone-danger) 24%, transparent)",
          color: kind === "add" ? "var(--tone-success-ink)" : "var(--tone-danger-ink)",
        }}
        className="rounded-[var(--tone-radius-sm)] px-0.5 text-inherit"
      >
        {seg.text}
      </mark>
    ) : (
      <React.Fragment key={idx}>{seg.text}</React.Fragment>
    )
  );
}

function countFileDiffStats(hunks: ReadonlyArray<ToneDiffHunk>): { adds: number; dels: number } {
  let adds = 0;
  let dels = 0;
  for (const h of hunks) {
    for (const l of h.lines) {
      if (l.kind === "add") adds += 1;
      else if (l.kind === "del") dels += 1;
    }
  }
  return { adds, dels };
}

export function ToneDiffViewer({
  filename,
  language,
  hunks,
  oldCode,
  newCode,
  files,
  activeFileId: controlledFileId,
  onActiveFileChange,
  collapseThreshold = 6,
  viewMode: controlledMode,
  defaultViewMode = "unified",
  onViewModeChange,
  onDecision,
  onApplyAll,
  locale: localeProp,
  className = "",
}: ToneDiffViewerProps) {
  const activeLocale = useToneLocale(localeProp);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const [internalMode, setInternalMode] = React.useState<"unified" | "split">(defaultViewMode);
  const [internalDecisions, setInternalDecisions] = React.useState<
    Record<string, "pending" | "accepted" | "rejected">
  >({});
  const [internalFileId, setInternalFileId] = React.useState<string>(() => files?.[0]?.id ?? "");
  const [expandedContexts, setExpandedContexts] = React.useState<Set<string>>(() => new Set());

  const computedHunks = React.useMemo(() => {
    if (hunks && hunks.length > 0) return hunks;
    if (oldCode !== undefined && newCode !== undefined) {
      return createToneDiffHunks(oldCode, newCode, { filename });
    }
    return hunks ?? [];
  }, [hunks, oldCode, newCode, filename]);

  const hasMultiFiles = Boolean(files && files.length > 0);
  const activeFile: ToneDiffFile = React.useMemo(() => {
    if (files && files.length > 0) {
      const targetId = controlledFileId ?? internalFileId;
      return files.find((f) => f.id === targetId) ?? files[0]!;
    }
    return {
      id: "__single__",
      filename: filename ?? "untitled",
      language,
      hunks: computedHunks,
    };
  }, [files, controlledFileId, internalFileId, filename, language, computedHunks]);

  const activeHunks = activeFile.hunks;

  const selectFile = (id: string) => {
    if (controlledFileId === undefined) setInternalFileId(id);
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    onActiveFileChange?.(id);
  };

  const mode = controlledMode ?? internalMode;
  const setMode = (next: "unified" | "split") => {
    if (!controlledMode) setInternalMode(next);
    onViewModeChange?.(next);
  };

  const decisionKey = (hunkId: string) => `${activeFile.id}::${hunkId}`;

  const getDecision = (hunk: ToneDiffHunk): "pending" | "accepted" | "rejected" =>
    hunk.decision ?? internalDecisions[decisionKey(hunk.id)] ?? "pending";

  const handleDecision = (hunkId: string, decision: "accepted" | "rejected" | "pending") => {
    setInternalDecisions((prev) => ({ ...prev, [decisionKey(hunkId)]: decision }));
    onDecision?.(hunkId, decision);
  };

  const expandContextBlock = (key: string) => {
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    setExpandedContexts((prev) => {
      const next = new Set(prev);
      next.add(key);
      return next;
    });
  };

  const stats = React.useMemo(() => countFileDiffStats(activeHunks), [activeHunks]);
  const fileStatsById = React.useMemo(() => {
    const map = new Map<string, { adds: number; dels: number }>();
    if (files) {
      for (const f of files) map.set(f.id, countFileDiffStats(f.hunks));
    }
    return map;
  }, [files]);
  const segMapsByHunkKey = React.useMemo(() => {
    const map = new Map<string, Map<number, WordDiffSegment[]>>();
    for (const hunk of activeHunks) {
      map.set(`${activeFile.id}::${hunk.id}`, computeInlineDiffMap(hunk.lines));
    }
    return map;
  }, [activeFile.id, activeHunks]);
  const pendingCount = activeHunks.filter((h) => getDecision(h) === "pending").length;

  return (
    <div data-slot="card" className={toneCn("tone-card overflow-hidden", className)}>
      {/* Optional Multi-File Tab Strip */}
      {hasMultiFiles && files && files.length > 1 && (
        <div className="tone-scrollbar overflow-x-auto border-b border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] px-2.5 py-1.5">
          <ToneSegmentedControl<string>
            ariaLabel={isZh ? "变更文件列表" : "Changed files"}
            size="sm"
            value={activeFile.id}
            onChange={selectFile}
            locale={localeProp}
            options={files.map((file) => {
              const fileStats = fileStatsById.get(file.id) ?? { adds: 0, dels: 0 };
              const shortName = file.filename.split("/").pop() ?? file.filename;
              return {
                value: file.id,
                icon: (
                  <ToneFileIcon
                    fileName={shortName}
                    aria-hidden="true"
                    className="h-3.5 w-3.5 shrink-0"
                  />
                ),
                label: (
                  <span
                    title={file.filename}
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <span className="max-w-[160px] truncate">{shortName}</span>
                    <span className="tone-tabular inline-flex items-center gap-1">
                      <span style={{ color: "var(--tone-success-ink)" }}>+{fileStats.adds}</span>
                      <span style={{ color: "var(--tone-danger-ink)" }}>-{fileStats.dels}</span>
                    </span>
                  </span>
                ),
              };
            })}
          />
        </div>
      )}

      {/* File Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <ToneFileIcon
            fileName={activeFile.filename.split("/").pop() ?? activeFile.filename}
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0"
          />
          <code
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
            className="truncate font-semibold text-[var(--tone-ink)]"
          >
            {activeFile.filename}
          </code>
          {activeFile.language && <ToneBadge tone="neutral">{activeFile.language}</ToneBadge>}
          <span
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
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
                activeHunks.forEach((h) => {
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
        {activeHunks.map((hunk) => {
          const decision = getDecision(hunk);
          const hunkKey = `${activeFile.id}::${hunk.id}`;
          const segMap = segMapsByHunkKey.get(hunkKey) ?? new Map<number, WordDiffSegment[]>();
          const unifiedEntries =
            mode === "unified"
              ? buildUnifiedDisplayEntries(hunk.lines, hunkKey, collapseThreshold, expandedContexts)
              : [];
          const splitRows =
            mode === "split"
              ? buildSplitRows(hunk.lines, hunkKey, collapseThreshold, expandedContexts, segMap)
              : [];

          return (
            <div key={hunkKey} className="min-w-0">
              {/* Hunk Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-recessed)] px-3.5 py-1.5">
                <code
                  style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
                  className="truncate text-[var(--tone-ink-muted)]"
                >
                  {hunk.header}
                </code>

                <div className="flex shrink-0 items-center gap-1.5">
                  {decision === "pending" ? (
                    <>
                      <ToneButton
                        variant="secondary"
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
                      <ToneBadge tone={decision === "accepted" ? "success" : "destructive"}>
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
                  fontSize: "var(--tone-text-sm)",
                  opacity: decision === "rejected" ? 0.52 : 1,
                }}
                className="tone-scrollbar overflow-x-auto transition-opacity duration-[var(--tone-dur-micro)]"
              >
                {mode === "unified" ? (
                  <div className="min-w-[460px]">
                    {unifiedEntries.map((entry, eIdx) => {
                      if (entry.type === "collapsed") {
                        return (
                          <button
                            key={entry.collapseKey}
                            type="button"
                            onClick={() => expandContextBlock(entry.collapseKey)}
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="tone-focus flex w-full cursor-pointer items-center justify-center gap-1.5 border-y border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-1 font-sans text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]"
                          >
                            <UnfoldVertical
                              size={12}
                              strokeWidth={TONE_ICON_STROKE}
                              absoluteStrokeWidth
                            />
                            <span className="tone-tabular">
                              {isZh
                                ? `展开隐藏的 ${entry.count} 行上下文`
                                : `Expand ${entry.count} hidden lines`}
                            </span>
                          </button>
                        );
                      }

                      const { line, lineIndex } = entry;
                      const isAdd = line.kind === "add";
                      const isDel = line.kind === "del";
                      return (
                        <div
                          key={`${eIdx}-${lineIndex}`}
                          style={{
                            backgroundColor: isAdd
                              ? "var(--tone-success-soft)"
                              : isDel
                                ? "var(--tone-danger-soft)"
                                : "transparent",
                            borderInlineStart: isAdd
                              ? "2px solid var(--tone-success)"
                              : isDel
                                ? "2px solid var(--tone-danger)"
                                : "2px solid transparent",
                          }}
                          className="grid grid-cols-[40px_40px_18px_minmax(0,1fr)] items-baseline px-2 py-0.5 leading-5"
                        >
                          <span className="tone-tabular pe-2 text-end text-[var(--tone-ink-faint)] select-none">
                            {line.oldLine ?? ""}
                          </span>
                          <span className="tone-tabular pe-2 text-end text-[var(--tone-ink-faint)] select-none">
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
                            {renderDiffLineContent(line.content, line.kind, segMap.get(lineIndex))}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="min-w-[640px]">
                    {splitRows.map((row, rIdx) => {
                      if (row.type === "collapsed") {
                        return (
                          <button
                            key={row.collapseKey}
                            type="button"
                            onClick={() => expandContextBlock(row.collapseKey)}
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="tone-focus flex w-full cursor-pointer items-center justify-center gap-1.5 border-y border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-1 font-sans text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]"
                          >
                            <UnfoldVertical
                              size={12}
                              strokeWidth={TONE_ICON_STROKE}
                              absoluteStrokeWidth
                            />
                            <span className="tone-tabular">
                              {isZh
                                ? `展开隐藏的 ${row.count} 行上下文`
                                : `Expand ${row.count} hidden lines`}
                            </span>
                          </button>
                        );
                      }

                      return (
                        <div
                          key={rIdx}
                          className="grid grid-cols-2 divide-x divide-[var(--tone-border-subtle)] leading-5"
                        >
                          {/* Left (Old) */}
                          <div
                            style={{
                              backgroundColor:
                                row.left?.kind === "del"
                                  ? "var(--tone-danger-soft)"
                                  : "transparent",
                            }}
                            className="grid grid-cols-[36px_16px_minmax(0,1fr)] items-baseline px-2 py-0.5"
                          >
                            <span className="tone-tabular pe-2 text-end text-[var(--tone-ink-faint)] select-none">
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
                              {row.left
                                ? renderDiffLineContent(
                                    row.left.content,
                                    row.left.kind,
                                    row.leftSegments
                                  )
                                : ""}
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
                            <span className="tone-tabular pe-2 text-end text-[var(--tone-ink-faint)] select-none">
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
                              {row.right
                                ? renderDiffLineContent(
                                    row.right.content,
                                    row.right.kind,
                                    row.rightSegments
                                  )
                                : ""}
                            </span>
                          </div>
                        </div>
                      );
                    })}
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
  locale?: ToneLocale;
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

function renderTreeStatusIcon(status: ToneAgentTreeNode["status"]) {
  if (status === "running") {
    return (
      <ToneSpinner size="sm" role="presentation" aria-hidden="true" className="h-3 w-3 shrink-0" />
    );
  }
  if (status === "done") {
    return (
      <Check
        size={12}
        strokeWidth={TONE_ICON_STROKE}
        absoluteStrokeWidth
        aria-hidden="true"
        className="shrink-0 text-[var(--tone-ink-secondary)]"
      />
    );
  }
  if (status === "error") {
    return (
      <XCircle
        size={12}
        strokeWidth={TONE_ICON_STROKE}
        absoluteStrokeWidth
        aria-hidden="true"
        className="shrink-0 text-[var(--tone-danger)]"
      />
    );
  }
  return (
    <Clock
      size={12}
      strokeWidth={TONE_ICON_STROKE}
      absoluteStrokeWidth
      aria-hidden="true"
      className="shrink-0 text-[var(--tone-ink-faint)]"
    />
  );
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
  const activeLocale = useToneLocale(localeProp);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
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
            style={{ paddingInlineStart: `${depth * 18}px` }}
          >
            {hasChildren ? (
              <button
                type="button"
                aria-expanded={isExpanded}
                aria-label={isExpanded ? "Collapse branch" : "Expand branch"}
                onClick={() => toggleExpand(node.id)}
                className="tone-focus tone-pressable tone-press-icon tone-touch-target flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-muted)] hover:text-[var(--tone-ink)]"
              >
                <ChevronRight
                  size={12}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  data-state={isExpanded ? "open" : "closed"}
                  data-tone-chevron="quarter"
                  className="tone-chevron tone-rtl-flip"
                />
              </button>
            ) : (
              <span className="h-5 w-5 shrink-0" aria-hidden="true" />
            )}

            <button
              type="button"
              onClick={() => handleSelect(node)}
              className="tone-focus flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-start"
            >
              {renderTreeStatusIcon(node.status)}
              <span
                style={{ fontSize: "var(--tone-text-caption)" }}
                className="truncate font-medium text-[var(--tone-ink)]"
              >
                {node.name}
              </span>
              {node.role && (
                <span
                  style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
                  className="hidden shrink-0 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[var(--tone-ink-muted)] sm:inline-block"
                >
                  {node.role}
                </span>
              )}
              {node.tokens !== undefined && (
                <span
                  style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
                  className="tone-tabular hidden shrink-0 text-[var(--tone-ink-faint)] md:inline"
                >
                  {formatToneNumber(node.tokens, { locale: activeLocale })} tok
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
            <div className="relative h-2 flex-1 overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-muted)]">
              <motion.span
                initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={resolveToneTransition(
                  { duration: TONE_DURATIONS.roll, ease: TONE_EASE_OUT },
                  motionMode,
                  TONE_INSTANT_TRANSITION
                )}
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
                className="absolute inset-y-0 rounded-[var(--tone-radius-pill)]"
              />
            </div>
            <span
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
              className="tone-tabular w-12 shrink-0 text-end text-[var(--tone-ink-muted)]"
            >
              {node.durationMs >= 1000
                ? `${(node.durationMs / 1000).toFixed(1)}s`
                : `${node.durationMs}ms`}
            </span>
          </button>
        </div>

        {/* Inline Input / Output JSON Inspector (lazily serialized only when expanded) */}
        <ToneCollapse open={isSelected && hasPayload} unmountOnExit>
          {isSelected && hasPayload && (
            <div style={{ paddingInlineStart: `${Math.min(48, depth * 18 + 24)}px` }}>
              <div className="my-1 space-y-2 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="font-semibold text-[var(--tone-ink-muted)]"
                  >
                    {isZh ? "I/O" : "I/O"}
                  </span>
                  <ToneCopyButton
                    value={safeAiJsonStringify({
                      input: node.input,
                      output: node.output,
                      error: node.error,
                    })}
                    label={isZh ? "复制 JSON" : "Copy JSON"}
                    copiedLabel={isZh ? "已复制" : "Copied"}
                    size="sm"
                  />
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {node.input !== undefined && (
                    <div className="space-y-1">
                      <div
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="font-medium text-[var(--tone-ink-faint)]"
                      >
                        {isZh ? "输入" : "Input"}
                      </div>
                      <pre
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-sm)",
                        }}
                        className="tone-scrollbar max-h-36 overflow-auto rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink-secondary)]"
                      >
                        {safeAiJsonStringify(node.input)}
                      </pre>
                    </div>
                  )}
                  {node.output !== undefined && (
                    <div className="space-y-1">
                      <div
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="font-medium text-[var(--tone-ink-faint)]"
                      >
                        {isZh ? "输出" : "Output"}
                      </div>
                      <pre
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-sm)",
                        }}
                        className="tone-scrollbar max-h-36 overflow-auto rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink-secondary)]"
                      >
                        {safeAiJsonStringify(node.output)}
                      </pre>
                    </div>
                  )}
                </div>
                {node.error && (
                  <div
                    style={{
                      fontFamily: "var(--tone-font-mono)",
                      fontSize: "var(--tone-text-sm)",
                      color: "var(--tone-danger-ink)",
                      backgroundColor: "var(--tone-danger-soft)",
                    }}
                    className="rounded-[var(--tone-radius-md)] px-2.5 py-1.5"
                  >
                    {node.error}
                  </div>
                )}
              </div>
            </div>
          )}
        </ToneCollapse>

        {/* Children */}
        {hasChildren && (
          <ToneCollapse open={isExpanded} unmountOnExit>
            <div className="space-y-1">
              {node.children!.map((child) => renderNode(child, depth + 1))}
            </div>
          </ToneCollapse>
        )}
      </div>
    );
  };

  return (
    <div
      className={toneCn(
        "rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3",
        className
      )}
    >
      <div className="mb-2 flex items-center justify-between border-b border-[var(--tone-border-subtle)] px-2.5 pb-2">
        <span
          style={{ fontSize: "var(--tone-text-caption)" }}
          className="font-semibold text-[var(--tone-ink)]"
        >
          {isZh ? "Agent 树" : "Agent Tree"}
        </span>
        <span
          style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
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
  /** Optional trigger inside the popover to open a full `ToneContextTray` */
  onOpenTray?: () => void;
  locale?: ToneLocale;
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
  onOpenTray,
  locale: localeProp,
  className = "",
}: ToneTokenMeterProps) {
  const activeLocale = useToneLocale(localeProp);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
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
          className={toneCn(
            "tone-focus tone-pressable tone-touch-target tone-tabular inline-flex cursor-pointer items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[var(--tone-ink)] hover:border-[var(--tone-border-hover)]",
            className
          )}
          style={{ fontSize: "var(--tone-text-sm)" }}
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
              className="transition-[stroke-dashoffset,stroke] duration-[var(--tone-dur-panel)] ease-[var(--tone-ease-out)]"
            />
          </svg>
          <span className="font-semibold">{pct}%</span>
          <span className="text-[var(--tone-ink-muted)]">
            {formatCompactTokens(usedTokens)} / {formatCompactTokens(maxTokens)}
          </span>
          {estimatedCostUsd !== undefined && (
            <span className="hidden border-s border-[var(--tone-border)] ps-2 text-[var(--tone-ink-faint)] sm:inline">
              ${estimatedCostUsd.toFixed(3)}
            </span>
          )}
        </button>
      }
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span
            style={{ fontSize: "var(--tone-text-caption)" }}
            className="font-semibold text-[var(--tone-ink)]"
          >
            {isZh ? "上下文用量" : "Context Usage"}
          </span>
          {model && (
            <span
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
              className="inline-flex items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5 text-[var(--tone-ink-secondary)]"
            >
              {model}
            </span>
          )}
        </div>

        {/* Segmented Proportion Bar (GPU-composited cumulative scaleX layers) */}
        <div className="relative h-2 w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-muted)]">
          {(() => {
            let acc = 0;
            const layers = segs.map((s) => {
              acc += Math.max(0, s.tokens / Math.max(1, maxTokens));
              return { id: s.id, color: s.color, ratio: Math.min(1, acc) };
            });
            return layers.reverse().map((layer) => (
              <span
                key={layer.id}
                style={{
                  transform: `scaleX(${layer.ratio})`,
                  transformOrigin: "left center",
                  backgroundColor: layer.color,
                }}
                className="absolute inset-0 transition-transform duration-[var(--tone-dur-panel)] ease-[var(--tone-ease-out)]"
              />
            ));
          })()}
        </div>

        {/* Breakdown Rows */}
        <div className="space-y-1.5">
          {segs.map((s) => (
            <div
              key={s.id}
              style={{ fontSize: "var(--tone-text-sm)" }}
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
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="text-[var(--tone-ink-faint)]"
                >
                  {isZh ? "缓存命中" : "Cache"}
                </div>
                <div
                  style={{ fontSize: "var(--tone-text-caption)" }}
                  className="tone-tabular font-semibold text-[var(--tone-ink)]"
                >
                  {normalizePct(cacheHitRate)}%
                </div>
              </div>
            )}
            {estimatedCostUsd !== undefined && (
              <div>
                <div
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="text-[var(--tone-ink-faint)]"
                >
                  {isZh ? "预估费用" : "Cost"}
                </div>
                <div
                  style={{ fontSize: "var(--tone-text-caption)" }}
                  className="tone-tabular font-semibold text-[var(--tone-ink)]"
                >
                  ${estimatedCostUsd.toFixed(3)}
                </div>
              </div>
            )}
            {tokensPerSec !== undefined && (
              <div>
                <div
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="text-[var(--tone-ink-faint)]"
                >
                  {isZh ? "吞吐" : "Speed"}
                </div>
                <div
                  style={{ fontSize: "var(--tone-text-caption)" }}
                  className="tone-tabular font-semibold text-[var(--tone-ink)]"
                >
                  {tokensPerSec} t/s
                </div>
              </div>
            )}
          </div>
        )}

        {onOpenTray && (
          <div className="border-t border-[var(--tone-border)] pt-2.5">
            <ToneButton
              variant="secondary"
              size="sm"
              onClick={() => {
                triggerToneHaptic("selection");
                triggerToneSound("tick");
                onOpenTray();
              }}
              className="w-full justify-center"
            >
              <SlidersHorizontal size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{isZh ? "管理上下文" : "Manage context"}</span>
            </ToneButton>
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
  locale?: ToneLocale;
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
  const activeLocale = useToneLocale(localeProp);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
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
      className={toneCn(
        "overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
        className
      )}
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
              style={{ fontSize: "var(--tone-text-caption)" }}
              className="truncate font-semibold text-[var(--tone-ink)]"
            >
              {title ?? (isZh ? "执行计划" : "Execution Plan")}
            </span>
          </div>
          <span
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
            className="tone-tabular shrink-0 text-[var(--tone-ink-muted)]"
          >
            {doneCount} / {steps.length}
          </span>
        </div>

        <div className="h-1 w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-muted)]">
          <motion.div
            className="h-full w-full rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)]"
            style={{ transformOrigin: "left center" }}
            initial={false}
            animate={{ scaleX: pct / 100 }}
            transition={resolveToneTransition(TONE_SPRING_GENTLE, motionMode)}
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
                layout={reduced ? false : "position"}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  reduced
                    ? {
                        opacity: 0,
                        transition: resolveToneTransition(TONE_REDUCED_TRANSITION, motionMode),
                      }
                    : {
                        opacity: 0,
                        y: -4,
                        transition: { duration: TONE_DURATIONS.pageExit, ease: TONE_EASE_OUT },
                      }
                }
                transition={resolveToneTransition(TONE_SPRING_TACTILE, motionMode)}
                style={{
                  backgroundColor: isRunning ? "var(--tone-bg-subtle)" : "transparent",
                  borderColor: isRunning ? "var(--tone-border)" : "transparent",
                }}
                className="group flex items-start justify-between gap-2.5 rounded-[var(--tone-radius-lg)] border px-2.5 py-2 transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)]"
              >
                <button
                  type="button"
                  onClick={() => onToggleStep?.(step.id)}
                  className="tone-focus tone-pressable tone-press-card flex min-w-0 flex-1 cursor-pointer items-start gap-2.5 rounded-[var(--tone-radius-md)] text-start"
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
                          transition={resolveToneTransition(
                            { duration: TONE_DURATIONS.surface, ease: TONE_EASE_OUT },
                            motionMode,
                            TONE_INSTANT_TRANSITION
                          )}
                        />
                      </svg>
                    ) : isRunning ? (
                      <ToneSpinner size="xs" className="text-[var(--tone-accent-ink)]" />
                    ) : null}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        style={{ fontSize: "var(--tone-text-caption)" }}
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
                          style={{ fontSize: "var(--tone-text-sm)" }}
                          className="tone-shimmer-text font-medium"
                        >
                          {isZh ? "执行中" : "Running"}
                        </span>
                      )}
                    </div>
                    {step.detail && (
                      <p
                        style={{ fontSize: "var(--tone-text-caption)" }}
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
                    className="tone-focus tone-touch-target tone-hover-reveal shrink-0 cursor-pointer rounded-[var(--tone-radius-sm)] p-1 text-[var(--tone-ink-faint)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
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
            placeholder={isZh ? "添加步骤…" : "Add step…"}
            onKeyDown={(e) => {
              if (isImeComposing(e)) return;
              if (e.key === "Enter") {
                e.preventDefault();
                submitNewStep();
              }
            }}
          />
          <ToneButton
            variant="secondary"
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
 * 4.7 ToneArtifactCanvas — Split / Dockable AI Artifact Collaboration Canvas
 * ========================================================================== */

export type ToneArtifactViewMode = "preview" | "code" | "diff" | "outline";
export type ToneArtifactViewport = "desktop" | "mobile";

export interface ToneArtifactOutlineItem {
  id: string;
  label: string;
  level?: 1 | 2 | 3;
  meta?: string;
}

export interface ToneArtifactVersion {
  id: string;
  label: string;
  timestamp?: string;
  summary?: string;
  preview?: React.ReactNode;
  code?: string;
  language?: string;
  filename?: string;
  hunks?: ReadonlyArray<ToneDiffHunk>;
  outline?: ReadonlyArray<ToneArtifactOutlineItem>;
}

export interface ToneArtifactCanvasProps {
  title: string;
  typeLabel?: string;
  subtitle?: string;
  versions?: ReadonlyArray<ToneArtifactVersion>;
  activeVersionId?: string;
  defaultVersionId?: string;
  onVersionChange?: (versionId: string) => void;
  viewMode?: ToneArtifactViewMode;
  defaultViewMode?: ToneArtifactViewMode;
  onViewModeChange?: (mode: ToneArtifactViewMode) => void;
  viewport?: ToneArtifactViewport;
  defaultViewport?: ToneArtifactViewport;
  onViewportChange?: (viewport: ToneArtifactViewport) => void;
  preview?: React.ReactNode;
  code?: string;
  language?: string;
  filename?: string;
  hunks?: ReadonlyArray<ToneDiffHunk>;
  outline?: ReadonlyArray<ToneArtifactOutlineItem>;
  onSelectOutline?: (item: ToneArtifactOutlineItem) => void;
  streaming?: boolean;
  fullscreen?: boolean;
  onFullscreenChange?: (fullscreen: boolean) => void;
  onDownload?: (content: string, filename: string) => void;
  onClose?: () => void;
  locale?: ToneLocale;
  className?: string;
}

const TONE_CODE_LANGUAGES = new Set<ToneCodeLanguage>([
  "tsx",
  "ts",
  "jsx",
  "js",
  "css",
  "bash",
  "sh",
  "json",
  "text",
]);

function resolveToneCodeLanguage(lang?: string): ToneCodeLanguage {
  if (!lang) return "text";
  const normalized = lang.toLowerCase();
  if (normalized === "typescript") return "ts";
  if (normalized === "javascript") return "js";
  if (normalized === "shell") return "sh";
  if (TONE_CODE_LANGUAGES.has(normalized as ToneCodeLanguage)) {
    return normalized as ToneCodeLanguage;
  }
  return "text";
}

export function ToneArtifactCanvas({
  title,
  typeLabel,
  subtitle,
  versions,
  activeVersionId: controlledVersionId,
  defaultVersionId,
  onVersionChange,
  viewMode: controlledViewMode,
  defaultViewMode = "preview",
  onViewModeChange,
  viewport: controlledViewport,
  defaultViewport = "desktop",
  onViewportChange,
  preview,
  code,
  language,
  filename,
  hunks,
  outline,
  onSelectOutline,
  streaming = false,
  fullscreen: controlledFullscreen,
  onFullscreenChange,
  onDownload,
  onClose,
  locale: localeProp,
  className = "",
}: ToneArtifactCanvasProps) {
  const activeLocale = useToneLocale(localeProp);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";

  const [internalVersionId, setInternalVersionId] = React.useState<string>(
    () => defaultVersionId ?? versions?.[versions.length - 1]?.id ?? ""
  );
  const [internalViewMode, setInternalViewMode] =
    React.useState<ToneArtifactViewMode>(defaultViewMode);
  const [internalViewport, setInternalViewport] =
    React.useState<ToneArtifactViewport>(defaultViewport);
  const [internalFullscreen, setInternalFullscreen] = React.useState(false);

  const activeVersion = React.useMemo<ToneArtifactVersion | null>(() => {
    if (!versions || versions.length === 0) return null;
    const id = controlledVersionId ?? internalVersionId;
    return versions.find((v) => v.id === id) ?? versions[versions.length - 1] ?? null;
  }, [versions, controlledVersionId, internalVersionId]);

  const effectivePreview = activeVersion?.preview ?? preview;
  const effectiveCode = activeVersion?.code ?? code;
  const effectiveLanguage = activeVersion?.language ?? language;
  const effectiveFilename = activeVersion?.filename ?? filename ?? `${title}.txt`;
  const effectiveHunks = activeVersion?.hunks ?? hunks;
  const effectiveOutline = activeVersion?.outline ?? outline;

  const availableModes = React.useMemo<ToneArtifactViewMode[]>(() => {
    const modes: ToneArtifactViewMode[] = [];
    if (effectivePreview !== undefined) modes.push("preview");
    if (effectiveCode !== undefined) modes.push("code");
    if (effectiveHunks && effectiveHunks.length > 0) modes.push("diff");
    if (effectiveOutline && effectiveOutline.length > 0) modes.push("outline");
    return modes.length > 0 ? modes : ["preview", "code"];
  }, [effectivePreview, effectiveCode, effectiveHunks, effectiveOutline]);

  const currentViewMode = controlledViewMode ?? internalViewMode;
  const activeViewMode: ToneArtifactViewMode = availableModes.includes(currentViewMode)
    ? currentViewMode
    : availableModes[0]!;

  const activeViewport = controlledViewport ?? internalViewport;
  const isFullscreen = controlledFullscreen ?? internalFullscreen;

  const setViewMode = (next: ToneArtifactViewMode) => {
    if (controlledViewMode === undefined) setInternalViewMode(next);
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    onViewModeChange?.(next);
  };

  const setViewport = (next: ToneArtifactViewport) => {
    if (controlledViewport === undefined) setInternalViewport(next);
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    onViewportChange?.(next);
  };

  const setVersionId = (next: string) => {
    if (controlledVersionId === undefined) setInternalVersionId(next);
    triggerToneHaptic("selection");
    triggerToneSound("pop");
    onVersionChange?.(next);
  };

  const toggleFullscreen = () => {
    const next = !isFullscreen;
    if (controlledFullscreen === undefined) setInternalFullscreen(next);
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    onFullscreenChange?.(next);
  };

  const handleDownload = () => {
    const contentToSave = effectiveCode ?? "";
    triggerToneHaptic("selection");
    triggerToneSound("confirm");
    if (onDownload) {
      onDownload(contentToSave, effectiveFilename);
      return;
    }
    if (typeof window === "undefined" || !contentToSave) return;
    const blob = new Blob([contentToSave], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = effectiveFilename;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const exitFullscreen = React.useCallback(() => {
    if (controlledFullscreen === undefined) setInternalFullscreen(false);
    onFullscreenChange?.(false);
  }, [controlledFullscreen, onFullscreenChange]);

  useModalStack(isFullscreen, exitFullscreen, "modal");

  const modeOptions = React.useMemo(
    () =>
      availableModes.map((m) => ({
        value: m,
        label:
          m === "preview"
            ? isZh
              ? "预览"
              : "Preview"
            : m === "code"
              ? isZh
                ? "代码"
                : "Code"
              : m === "diff"
                ? "Diff"
                : isZh
                  ? "大纲"
                  : "Outline",
        icon:
          m === "preview" ? (
            <Eye size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          ) : m === "code" ? (
            <Code2 size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          ) : m === "diff" ? (
            <FileDiff size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          ) : (
            <ListTree size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          ),
      })),
    [availableModes, isZh]
  );

  const versionOptions = React.useMemo(
    () =>
      (versions ?? []).map((v) => ({
        value: v.id,
        label: v.timestamp ? `${v.label} · ${v.timestamp}` : v.label,
      })),
    [versions]
  );

  const toolbarContent = (
    <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-3.5">
      {/* Left: Title + Type Badge + Streaming Indicator */}
      <div className="flex max-w-full min-w-0 items-center gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h3
              style={{ fontSize: "var(--tone-text-caption)" }}
              className="truncate font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
            >
              {title}
            </h3>
            {typeLabel && <ToneBadge tone="neutral">{typeLabel}</ToneBadge>}
            {streaming && (
              <span
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="inline-flex shrink-0 items-center gap-1.5 font-medium text-[var(--tone-ink-secondary)]"
              >
                <ToneSpinner
                  size="sm"
                  role="presentation"
                  aria-hidden="true"
                  className="h-3 w-3 shrink-0"
                />
                <span className="tone-shimmer-text">{isZh ? "生成中" : "Streaming"}</span>
              </span>
            )}
          </div>
          {(subtitle || activeVersion?.summary) && (
            <p
              style={{ fontSize: "var(--tone-text-caption)" }}
              className="mt-0.5 truncate text-[var(--tone-ink-muted)]"
            >
              {activeVersion?.summary ?? subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Right: Version Picker + View Switcher + Viewport + Utility Actions */}
      <div className="flex max-w-full min-w-0 flex-wrap items-center gap-2">
        {versionOptions.length > 0 && activeVersion && (
          <ToneSelect
            size="sm"
            value={activeVersion.id}
            onValueChange={setVersionId}
            options={versionOptions}
            ariaLabel={isZh ? "选择版本" : "Select version"}
            className="w-auto max-w-full min-w-[104px]"
          />
        )}

        <ToneSegmentedControl<ToneArtifactViewMode>
          ariaLabel={isZh ? "画布视图模式" : "Canvas view mode"}
          size="sm"
          value={activeViewMode}
          onChange={setViewMode}
          options={modeOptions}
        />

        {activeViewMode === "preview" && (
          <ToneSegmentedControl<ToneArtifactViewport>
            ariaLabel={isZh ? "视口宽度" : "Viewport width"}
            size="sm"
            value={activeViewport}
            onChange={setViewport}
            locale={localeProp}
            options={[
              {
                value: "desktop",
                label: isZh ? "桌面" : "Desktop",
                icon: <Monitor size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
              },
              {
                value: "mobile",
                label: isZh ? "移动" : "Mobile",
                icon: <Smartphone size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
              },
            ]}
          />
        )}

        <div className="flex items-center gap-1 border-s border-[var(--tone-border-subtle)] ps-1.5">
          {effectiveCode && (
            <ToneCopyButton
              value={effectiveCode}
              label={isZh ? "复制" : "Copy"}
              copiedLabel={isZh ? "已复制" : "Copied"}
              variant="ghost"
              size="sm"
            />
          )}

          {(effectiveCode || onDownload) && (
            <ToneTooltip content={isZh ? "下载" : "Download"}>
              <button
                type="button"
                onClick={handleDownload}
                aria-label={isZh ? "下载 Artifact" : "Download artifact"}
                className="tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] [@media(hover:none),(pointer:coarse)]:h-11 [@media(hover:none),(pointer:coarse)]:w-11"
              >
                <Download size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </ToneTooltip>
          )}

          <ToneTooltip
            content={
              isFullscreen ? (isZh ? "退出全屏" : "Exit fullscreen") : isZh ? "全屏" : "Fullscreen"
            }
          >
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={
                isFullscreen
                  ? isZh
                    ? "退出全屏"
                    : "Exit fullscreen"
                  : isZh
                    ? "全屏查看"
                    : "Enter fullscreen"
              }
              className="tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] [@media(hover:none),(pointer:coarse)]:h-11 [@media(hover:none),(pointer:coarse)]:w-11"
            >
              {isFullscreen ? (
                <Minimize2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              ) : (
                <Maximize2 size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              )}
            </button>
          </ToneTooltip>

          {onClose && (
            <ToneTooltip content={isZh ? "关闭" : "Close"}>
              <button
                type="button"
                onClick={() => {
                  triggerToneSound("tick");
                  onClose();
                }}
                aria-label={isZh ? "关闭画布" : "Close canvas"}
                className="tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] [@media(hover:none),(pointer:coarse)]:h-11 [@media(hover:none),(pointer:coarse)]:w-11"
              >
                <X size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </ToneTooltip>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div
      data-slot="card"
      data-tone-artifact-canvas="true"
      data-streaming={streaming ? "true" : "false"}
      className={toneCn(
        "tone-card flex flex-col overflow-hidden",
        isFullscreen && "fixed inset-4 z-[var(--tone-z-modal)] shadow-[var(--tone-shadow-lg)]",
        className
      )}
    >
      {/* Top Toolbar */}
      <div className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
        {toolbarContent}
      </div>

      {/* Streaming Shimmer Bar */}
      {streaming && (
        <div
          aria-hidden="true"
          className="relative h-[2px] w-full overflow-hidden bg-[var(--tone-accent-soft)]"
        >
          <motion.div
            initial={reduced ? { x: "0%" } : { x: "-100%" }}
            animate={reduced ? { x: "0%" } : { x: "200%" }}
            transition={
              motionMode === "instant"
                ? TONE_INSTANT_TRANSITION
                : reduced
                  ? TONE_REDUCED_TRANSITION
                  : { duration: 1.4, repeat: Number.POSITIVE_INFINITY, ease: "linear" }
            }
            className="h-full w-1/2 bg-[var(--tone-accent)]"
          />
        </div>
      )}

      {/* Canvas Body */}
      <div
        className={toneCn(
          "tone-scrollbar min-h-[260px] flex-1 overflow-auto bg-[var(--tone-bg-recessed)] p-4",
          isFullscreen && "max-h-none"
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${activeVersion?.id ?? "base"}-${activeViewMode}`}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              reduced
                ? {
                    opacity: 0,
                    transition: resolveToneTransition(TONE_REDUCED_TRANSITION, motionMode),
                  }
                : {
                    opacity: 0,
                    y: -4,
                    transition: { duration: TONE_DURATIONS.micro, ease: TONE_EASE_OUT },
                  }
            }
            transition={resolveToneTransition(
              { duration: TONE_DURATIONS.pageEnter, ease: TONE_EASE_OUT },
              motionMode
            )}
            className="h-full"
          >
            {activeViewMode === "preview" && (
              <div
                className={toneCn(
                  "mx-auto w-full",
                  activeViewport === "mobile" ? "max-w-[390px]" : "max-w-none"
                )}
              >
                {activeViewport === "mobile" ? (
                  <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-md)]">
                    <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-2">
                      <span
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-sm)",
                        }}
                        className="tone-tabular text-[var(--tone-ink-faint)]"
                      >
                        390px
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-14 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]"
                      />
                      <span
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-sm)",
                        }}
                        className="text-[var(--tone-ink-faint)]"
                      >
                        iOS
                      </span>
                    </div>
                    <div className="p-4">
                      {effectivePreview ?? (
                        <p
                          style={{ fontSize: "var(--tone-text-caption)" }}
                          className="py-8 text-center text-[var(--tone-ink-muted)]"
                        >
                          {isZh ? "暂无预览" : "No preview"}
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
                    {effectivePreview ?? (
                      <p
                        style={{ fontSize: "var(--tone-text-caption)" }}
                        className="py-8 text-center text-[var(--tone-ink-muted)]"
                      >
                        {isZh ? "暂无预览" : "No preview"}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}

            {activeViewMode === "code" && (
              <ToneCodeBlock
                title={effectiveFilename}
                code={effectiveCode ?? ""}
                language={resolveToneCodeLanguage(effectiveLanguage)}
                showLineNumbers
                locale={localeProp}
              />
            )}

            {activeViewMode === "diff" && effectiveHunks && effectiveHunks.length > 0 && (
              <ToneDiffViewer
                filename={effectiveFilename}
                language={effectiveLanguage}
                hunks={effectiveHunks}
                locale={localeProp}
              />
            )}

            {activeViewMode === "outline" && effectiveOutline && effectiveOutline.length > 0 && (
              <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
                <ul className="space-y-0.5">
                  {effectiveOutline.map((item) => {
                    const indent = ((item.level ?? 1) - 1) * 16;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            triggerToneHaptic("selection");
                            triggerToneSound("tick");
                            onSelectOutline?.(item);
                          }}
                          style={{ paddingInlineStart: `${10 + indent}px` }}
                          className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-md)] px-2.5 py-2 text-start transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]"
                        >
                          <span
                            style={{ fontSize: "var(--tone-text-caption)" }}
                            className={toneCn(
                              "truncate",
                              (item.level ?? 1) === 1
                                ? "font-semibold text-[var(--tone-ink)]"
                                : "text-[var(--tone-ink-secondary)]"
                            )}
                          >
                            {item.label}
                          </span>
                          {item.meta && (
                            <span
                              style={{
                                fontFamily: "var(--tone-font-mono)",
                                fontSize: "var(--tone-text-sm)",
                              }}
                              className="tone-tabular shrink-0 text-[var(--tone-ink-faint)]"
                            >
                              {item.meta}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ==========================================================================
 * 4.8 ToneChatThread — Production Conversation Stream with Smart Stick-to-Bottom
 * ========================================================================== */

export type ToneChatFeedback = "up" | "down" | null;

export interface ToneMessageBranch {
  current: number;
  total: number;
  onPrev?: () => void;
  onNext?: () => void;
  onChange?: (nextIndex: number) => void;
}

export interface ToneChatThreadMessage {
  id: string;
  role: "user" | "assistant" | "system";
  author?: string;
  timestamp?: string;
  content: React.ReactNode;
  copyText?: string;
  streaming?: boolean;
  status?: "normal" | "error" | "aborted";
  error?: string;
  branch?: ToneMessageBranch;
  feedback?: ToneChatFeedback;
  onFeedback?: (value: ToneChatFeedback) => void;
  onRegenerate?: () => void;
  actions?: React.ReactNode;
  meta?: React.ReactNode;
}

export interface ToneChatThreadProps {
  messages: ReadonlyArray<ToneChatThreadMessage>;
  streaming?: boolean;
  /** Optional handler to stop/abort an active streaming generation */
  onStop?: () => void;
  /** Custom label for the stop button */
  stopLabel?: string;
  /** Distance from bottom (px) before auto-stick pauses (default `64`) */
  stickThreshold?: number;
  emptyState?: React.ReactNode;
  onFeedback?: (messageId: string, value: ToneChatFeedback) => void;
  onRegenerate?: (messageId: string) => void;
  locale?: ToneLocale;
  className?: string;
  scrollClassName?: string;
}

export function ToneChatThread({
  messages,
  streaming = false,
  onStop,
  stopLabel,
  stickThreshold = 64,
  emptyState,
  onFeedback,
  onRegenerate,
  locale: localeProp,
  className = "",
  scrollClassName = "",
}: ToneChatThreadProps) {
  const activeLocale = useToneLocale(localeProp);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";

  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const contentRef = React.useRef<HTMLDivElement | null>(null);
  const pinnedRef = React.useRef(true);
  const lastScrollTopRef = React.useRef(0);
  const programmaticScrollUntilRef = React.useRef(0);
  const touchStartYRef = React.useRef<number | null>(null);
  const [isPinned, setIsPinned] = React.useState(true);
  const [internalFeedback, setInternalFeedback] = React.useState<Record<string, ToneChatFeedback>>(
    {}
  );

  const unpinImmediately = React.useCallback(() => {
    programmaticScrollUntilRef.current = 0;
    if (pinnedRef.current) {
      pinnedRef.current = false;
      setIsPinned(false);
    }
  }, []);

  const scrollToBottom = React.useCallback(
    (smooth = false) => {
      const el = scrollRef.current;
      if (!el) return;
      const useSmooth = smooth && !reduced;
      if (useSmooth && typeof performance !== "undefined") {
        programmaticScrollUntilRef.current = performance.now() + 700;
      } else {
        programmaticScrollUntilRef.current = 0;
      }
      el.scrollTo({
        top: el.scrollHeight,
        behavior: useSmooth ? "smooth" : "auto",
      });
      lastScrollTopRef.current = el.scrollTop;
      pinnedRef.current = true;
      setIsPinned(true);
    },
    [reduced]
  );

  const handleScroll = React.useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const prevTop = lastScrollTopRef.current;
    lastScrollTopRef.current = el.scrollTop;
    const distance = el.scrollHeight - el.scrollTop - el.clientHeight;

    // During a programmatic smooth scroll-to-bottom animation, ignore intermediate distance frames
    // until either the bottom is reached or the user explicitly wheels/touches upward.
    if (programmaticScrollUntilRef.current > 0) {
      if (distance <= stickThreshold) {
        programmaticScrollUntilRef.current = 0;
        if (!pinnedRef.current) {
          pinnedRef.current = true;
          setIsPinned(true);
        }
        return;
      }
      if (
        typeof performance !== "undefined" &&
        performance.now() < programmaticScrollUntilRef.current
      ) {
        return;
      }
      programmaticScrollUntilRef.current = 0;
    }

    // Immediately unpin when user scrolls upward so high-frequency streaming never yanks them back
    if (el.scrollTop < prevTop - 2 && distance > 4) {
      unpinImmediately();
      return;
    }
    const nextPinned = distance <= stickThreshold;
    if (pinnedRef.current !== nextPinned) {
      pinnedRef.current = nextPinned;
      setIsPinned(nextPinned);
    }
  }, [stickThreshold, unpinImmediately]);

  const handleWheel = React.useCallback(
    (e: React.WheelEvent<HTMLDivElement>) => {
      if (e.deltaY < 0) {
        const el = scrollRef.current;
        if (el && el.scrollHeight > el.clientHeight) {
          unpinImmediately();
        }
      }
    },
    [unpinImmediately]
  );

  const handleTouchStart = React.useCallback((e: React.TouchEvent<HTMLDivElement>) => {
    touchStartYRef.current = e.touches[0]?.clientY ?? null;
  }, []);

  const handleTouchMove = React.useCallback(
    (e: React.TouchEvent<HTMLDivElement>) => {
      if (touchStartYRef.current === null) return;
      const curY = e.touches[0]?.clientY;
      if (curY !== undefined && curY - touchStartYRef.current > 6) {
        const el = scrollRef.current;
        if (el && el.scrollHeight > el.clientHeight) {
          unpinImmediately();
        }
      }
    },
    [unpinImmediately]
  );

  // Stick to bottom on new messages or streaming resize while pinned
  React.useEffect(() => {
    if (pinnedRef.current) {
      scrollToBottom(false);
    }
  }, [messages.length, streaming, scrollToBottom]);

  React.useEffect(() => {
    const contentEl = contentRef.current;
    if (!contentEl || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => {
      if (pinnedRef.current) {
        const scroller = scrollRef.current;
        if (scroller) {
          scroller.scrollTop = scroller.scrollHeight;
          lastScrollTopRef.current = scroller.scrollTop;
        }
      }
    });
    ro.observe(contentEl);
    return () => ro.disconnect();
  }, []);

  const handleFeedbackToggle = (msg: ToneChatThreadMessage, target: "up" | "down") => {
    const current = msg.feedback !== undefined ? msg.feedback : (internalFeedback[msg.id] ?? null);
    const next: ToneChatFeedback = current === target ? null : target;
    if (msg.feedback === undefined) {
      setInternalFeedback((prev) => ({ ...prev, [msg.id]: next }));
    }
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    msg.onFeedback?.(next);
    onFeedback?.(msg.id, next);
  };

  const resolvedStopLabel = stopLabel ?? (isZh ? "停止生成" : "Stop generating");

  return (
    <div
      data-tone-chat-thread="true"
      className={toneCn(
        "relative flex min-h-0 flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
        className
      )}
    >
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {streaming ? (isZh ? "助手正在生成回复" : "Assistant is generating a response") : ""}
      </div>
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        role="log"
        aria-relevant="additions"
        className={toneCn(
          "tone-scrollbar min-h-0 flex-1 overflow-y-auto px-4 py-4",
          scrollClassName
        )}
      >
        <div ref={contentRef} className="mx-auto flex w-full max-w-[740px] flex-col gap-5">
          {messages.length === 0 ? (
            (emptyState ?? (
              <div className="py-12 text-center">
                <p
                  style={{ fontSize: "var(--tone-text-caption)" }}
                  className="text-[var(--tone-ink-muted)]"
                >
                  {isZh ? "开始一段新对话" : "Start a new conversation"}
                </p>
              </div>
            ))
          ) : (
            <AnimatePresence initial={false}>
              {messages.map((msg, idx) => {
                const isUser = msg.role === "user";
                const isSystem = msg.role === "system";
                const isMsgStreaming =
                  Boolean(msg.streaming) ||
                  (streaming && msg.role === "assistant" && idx === messages.length - 1);
                const fb =
                  msg.feedback !== undefined ? msg.feedback : (internalFeedback[msg.id] ?? null);
                const canRegenerate = Boolean(msg.onRegenerate || onRegenerate);
                const canFeedback = Boolean(msg.onFeedback || onFeedback);
                const showFooter =
                  !isSystem &&
                  !isMsgStreaming &&
                  (Boolean(msg.branch) ||
                    (!isUser &&
                      (Boolean(msg.copyText) ||
                        canRegenerate ||
                        canFeedback ||
                        Boolean(msg.actions))));

                if (isSystem) {
                  return (
                    <div key={msg.id} className="flex justify-center">
                      <div
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-1 text-[var(--tone-ink-muted)]"
                      >
                        {msg.content}
                      </div>
                    </div>
                  );
                }

                return (
                  <motion.article
                    key={msg.id}
                    data-role={msg.role}
                    initial={
                      reduced
                        ? { opacity: 0 }
                        : isUser
                          ? { opacity: 0, y: 8, scale: 0.98 }
                          : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={resolveToneTransition(
                      { duration: TONE_DURATIONS.surface, ease: TONE_EASE_OUT },
                      motionMode
                    )}
                    className={toneCn(
                      "flex flex-col gap-1.5",
                      isUser ? "items-end" : "items-start"
                    )}
                  >
                    {(msg.author || msg.timestamp) && (
                      <div
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="flex items-center gap-2 px-1 text-[var(--tone-ink-muted)]"
                      >
                        {msg.author && (
                          <span className="font-medium text-[var(--tone-ink-secondary)]">
                            {msg.author}
                          </span>
                        )}
                        {msg.timestamp && <span className="tone-tabular">{msg.timestamp}</span>}
                      </div>
                    )}

                    {msg.meta && !isUser && <div className="w-full space-y-2">{msg.meta}</div>}

                    <div
                      className={toneCn(
                        isUser
                          ? "max-w-[85%] rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-subtle)] px-4 py-2.5 text-[var(--tone-ink)]"
                          : "w-full text-[var(--tone-ink)]"
                      )}
                      style={{ fontSize: "var(--tone-text-base)" }}
                    >
                      {msg.content}
                      {msg.status === "aborted" && !isMsgStreaming && (
                        <div className="mt-2">
                          <ToneBadge tone="neutral">
                            {isZh ? "已中止生成" : "Generation stopped"}
                          </ToneBadge>
                        </div>
                      )}
                      {(msg.status === "error" || msg.error) && !isMsgStreaming && (
                        <ToneAlert tone="destructive" locale={localeProp} className="mt-2">
                          {msg.error ?? (isZh ? "生成失败" : "Generation failed")}
                        </ToneAlert>
                      )}
                      <AnimatePresence initial={false}>
                        {isMsgStreaming && (
                          <motion.div
                            key="streaming-strip"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={resolveToneTransition(
                              { duration: TONE_DURATIONS.pageExit, ease: TONE_EASE_OUT },
                              motionMode
                            )}
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="mt-2 flex flex-wrap items-center gap-2 text-[var(--tone-accent-ink)]"
                          >
                            <span className="inline-flex items-center gap-1.5">
                              <ToneSpinner
                                size="sm"
                                role="presentation"
                                aria-hidden="true"
                                className="h-3 w-3 shrink-0"
                              />
                              <span className="tone-shimmer-text font-medium">
                                {isZh ? "正在生成…" : "Generating…"}
                              </span>
                            </span>
                            {onStop && (
                              <button
                                type="button"
                                onClick={() => {
                                  triggerToneHaptic("impact-light");
                                  triggerToneSound("tick");
                                  onStop();
                                }}
                                style={{ fontSize: "var(--tone-text-sm)" }}
                                className="tone-focus tone-pressable tone-touch-target inline-flex h-7 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 font-medium text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
                              >
                                <Square size={9} fill="currentColor" strokeWidth={0} />
                                <span>{resolvedStopLabel}</span>
                              </button>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <AnimatePresence initial={false}>
                      {showFooter && (
                        <motion.div
                          key="thread-footer"
                          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 3 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={resolveToneTransition(
                            { duration: TONE_DURATIONS.control, ease: TONE_EASE_OUT },
                            motionMode
                          )}
                          className="mt-0.5 flex flex-wrap items-center gap-1.5"
                        >
                          {/* Message Version Branch Switcher */}
                          {msg.branch && msg.branch.total > 1 && (
                            <div
                              role="group"
                              aria-label={isZh ? "消息分支版本" : "Message branch versions"}
                              className="inline-flex items-center gap-0.5"
                            >
                              <button
                                type="button"
                                disabled={msg.branch.current <= 1}
                                aria-label={isZh ? "上一版本" : "Previous branch"}
                                onClick={() => {
                                  if (!msg.branch || msg.branch.current <= 1) return;
                                  triggerToneHaptic("selection");
                                  triggerToneSound("tick");
                                  msg.branch.onPrev?.();
                                  msg.branch.onChange?.(msg.branch.current - 1);
                                }}
                                className="tone-focus tone-touch-target inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] disabled:cursor-not-allowed disabled:opacity-35"
                              >
                                <ChevronLeft
                                  size={12}
                                  strokeWidth={TONE_ICON_STROKE}
                                  absoluteStrokeWidth
                                />
                              </button>
                              <span
                                style={{
                                  fontFamily: "var(--tone-font-mono)",
                                  fontSize: "var(--tone-text-sm)",
                                }}
                                className="tone-tabular px-1 font-medium text-[var(--tone-ink-secondary)]"
                              >
                                {msg.branch.current} / {msg.branch.total}
                              </span>
                              <button
                                type="button"
                                disabled={msg.branch.current >= msg.branch.total}
                                aria-label={isZh ? "下一版本" : "Next branch"}
                                onClick={() => {
                                  if (!msg.branch || msg.branch.current >= msg.branch.total) return;
                                  triggerToneHaptic("selection");
                                  triggerToneSound("tick");
                                  msg.branch.onNext?.();
                                  msg.branch.onChange?.(msg.branch.current + 1);
                                }}
                                className="tone-focus tone-touch-target inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] disabled:cursor-not-allowed disabled:opacity-35"
                              >
                                <ChevronRight
                                  size={12}
                                  strokeWidth={TONE_ICON_STROKE}
                                  absoluteStrokeWidth
                                />
                              </button>
                            </div>
                          )}

                          {!isUser && !isMsgStreaming && (
                            <>
                              {msg.copyText && (
                                <ToneCopyButton
                                  value={msg.copyText}
                                  label={isZh ? "复制" : "Copy"}
                                  copiedLabel={isZh ? "已复制" : "Copied"}
                                  variant="ghost"
                                  size="sm"
                                />
                              )}

                              <button
                                type="button"
                                aria-pressed={fb === "up"}
                                aria-label={isZh ? "有帮助" : "Helpful"}
                                onClick={() => handleFeedbackToggle(msg, "up")}
                                className={toneCn(
                                  "tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] transition-colors duration-[var(--tone-dur-micro)] [@media(hover:none),(pointer:coarse)]:h-11 [@media(hover:none),(pointer:coarse)]:w-11",
                                  fb === "up"
                                    ? "bg-[var(--tone-success-soft)] text-[var(--tone-success-ink)]"
                                    : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                                )}
                              >
                                <ThumbsUp
                                  size={13}
                                  strokeWidth={TONE_ICON_STROKE}
                                  absoluteStrokeWidth
                                />
                              </button>

                              <button
                                type="button"
                                aria-pressed={fb === "down"}
                                aria-label={isZh ? "无帮助" : "Not helpful"}
                                onClick={() => handleFeedbackToggle(msg, "down")}
                                className={toneCn(
                                  "tone-focus inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] transition-colors duration-[var(--tone-dur-micro)] [@media(hover:none),(pointer:coarse)]:h-11 [@media(hover:none),(pointer:coarse)]:w-11",
                                  fb === "down"
                                    ? "bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)]"
                                    : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                                )}
                              >
                                <ThumbsDown
                                  size={13}
                                  strokeWidth={TONE_ICON_STROKE}
                                  absoluteStrokeWidth
                                />
                              </button>

                              {canRegenerate && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    triggerToneHaptic("selection");
                                    triggerToneSound("tick");
                                    msg.onRegenerate?.();
                                    onRegenerate?.(msg.id);
                                  }}
                                  style={{ fontSize: "var(--tone-text-sm)" }}
                                  className="tone-focus inline-flex h-7 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] px-2 text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]"
                                >
                                  <RotateCcw
                                    size={12}
                                    strokeWidth={TONE_ICON_STROKE}
                                    absoluteStrokeWidth
                                  />
                                  <span>{isZh ? "重新生成" : "Regenerate"}</span>
                                </button>
                              )}

                              {msg.actions}
                            </>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* Overlay Glass Floating "Jump to Latest" Pill */}
      <AnimatePresence>
        {!isPinned && (
          <motion.div
            key="jump-to-latest"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduced
                ? {
                    opacity: 0,
                    transition: resolveToneTransition(TONE_REDUCED_TRANSITION, motionMode),
                  }
                : {
                    opacity: 0,
                    y: 8,
                    scale: 0.94,
                    transition: { duration: TONE_DURATIONS.pageExit, ease: TONE_EASE_OUT },
                  }
            }
            transition={resolveToneTransition(
              {
                ...TONE_SPRING_SNAPPY,
                opacity: { duration: TONE_DURATIONS.control, ease: TONE_EASE_OUT },
              },
              motionMode
            )}
            className="pointer-events-none absolute inset-x-0 bottom-3.5 z-10 flex justify-center px-4"
          >
            <ToneGlass
              tier="floating"
              rounded="pill"
              interactive={!reduced}
              className="pointer-events-auto"
            >
              <button
                type="button"
                onClick={() => {
                  triggerToneHaptic("selection");
                  triggerToneSound("pop");
                  scrollToBottom(true);
                }}
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="tone-focus tone-touch-target inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] px-3.5 py-1.5 font-medium text-[var(--tone-ink)]"
              >
                {streaming && (
                  <ToneSpinner
                    size="sm"
                    role="presentation"
                    aria-hidden="true"
                    className="h-3 w-3 shrink-0"
                  />
                )}
                <span>{isZh ? "回到底部" : "Jump to latest"}</span>
                <ArrowDown size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </ToneGlass>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ==========================================================================
 * 4.9 ToneToolCallCard — Structured Heavy Tool Execution Card
 * ========================================================================== */

export type ToneToolCallKind = "terminal" | "sql" | "search" | "screenshot" | "generic";
export type ToneToolCallStatus =
  | "queued"
  | "running"
  | "awaiting_approval"
  | "success"
  | "error"
  | "cancelled";

export interface ToneToolSearchResult {
  title: string;
  url?: string;
  domain?: string;
  snippet?: string;
}

export interface ToneToolSqlResult {
  columns: ReadonlyArray<string>;
  rows: ReadonlyArray<ReadonlyArray<string | number | boolean | null>>;
  rowCount?: number;
}

export interface ToneToolCallCardProps {
  kind?: ToneToolCallKind;
  toolName: string;
  title?: string;
  status: ToneToolCallStatus;
  durationMs?: number;
  command?: string;
  logs?: string | ReadonlyArray<string>;
  exitCode?: number;
  query?: string;
  sqlResult?: ToneToolSqlResult;
  searchQuery?: string;
  searchResults?: ReadonlyArray<ToneToolSearchResult>;
  url?: string;
  imageSrc?: string;
  imageAlt?: string;
  viewportLabel?: string;
  input?: unknown;
  output?: unknown;
  error?: string;
  /** Optional approval prompt message rendered when `status === "awaiting_approval"` */
  approvalReason?: string;
  /** Approve execution when `status === "awaiting_approval"` */
  onApprove?: () => void;
  /** Reject execution when `status === "awaiting_approval"` */
  onReject?: () => void;
  /** Cancel/abort an active tool execution when `status === "running"` or `"queued"` */
  onCancel?: () => void;
  /** Retry a failed or cancelled tool execution */
  onRetry?: () => void;
  defaultExpanded?: boolean;
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  locale?: ToneLocale;
  className?: string;
}

function formatToolDuration(ms?: number): string | null {
  if (ms === undefined || !Number.isFinite(ms)) return null;
  if (ms >= 1000) return `${(ms / 1000).toFixed(2)}s`;
  return `${Math.round(ms)}ms`;
}

export function ToneToolCallCard({
  kind = "generic",
  toolName,
  title,
  status,
  durationMs,
  command,
  logs,
  exitCode,
  query,
  sqlResult,
  searchQuery,
  searchResults,
  url,
  imageSrc,
  imageAlt,
  viewportLabel,
  input,
  output,
  error,
  approvalReason,
  onApprove,
  onReject,
  onCancel,
  onRetry,
  defaultExpanded = true,
  expanded: controlledExpanded,
  onExpandedChange,
  locale: localeProp,
  className = "",
}: ToneToolCallCardProps) {
  const activeLocale = useToneLocale(localeProp);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";

  const [internalExpanded, setInternalExpanded] = React.useState(defaultExpanded);
  const [ioOpen, setIoOpen] = React.useState(false);

  const isExpanded = controlledExpanded ?? internalExpanded;
  const setExpanded = (next: boolean) => {
    if (controlledExpanded === undefined) setInternalExpanded(next);
    onExpandedChange?.(next);
  };

  const normalizedLogs = React.useMemo<string>(() => {
    if (!logs) return "";
    return typeof logs === "string" ? logs : logs.join("\n");
  }, [logs]);

  const hasStructuredIO = input !== undefined || output !== undefined;
  const formattedDuration = formatToolDuration(durationMs);
  const safeScreenshotUrl = sanitizeToneSafeHref(url);

  const serializedIO = React.useMemo(() => {
    if (!ioOpen || !hasStructuredIO) return null;
    return {
      combined: safeAiJsonStringify({ input, output }),
      inputStr: input !== undefined ? safeAiJsonStringify(input) : null,
      outputStr: output !== undefined ? safeAiJsonStringify(output) : null,
    };
  }, [ioOpen, hasStructuredIO, input, output]);

  const kindIcon =
    kind === "terminal" ? (
      <Terminal size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
    ) : kind === "sql" ? (
      <Database size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
    ) : kind === "search" ? (
      <Search size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
    ) : kind === "screenshot" ? (
      <Globe size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
    ) : (
      <Wrench size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
    );

  const renderToolCallStatusIcon = (s: ToneToolCallStatus) => {
    if (s === "running") {
      return (
        <ToneSpinner
          size="sm"
          role="presentation"
          aria-hidden="true"
          className="h-3 w-3 shrink-0"
        />
      );
    }
    if (s === "success") {
      return (
        <Check
          size={13}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          aria-hidden="true"
          className="shrink-0 text-[var(--tone-ink-secondary)]"
        />
      );
    }
    if (s === "awaiting_approval") {
      return (
        <AlertTriangle
          size={13}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          aria-hidden="true"
          className="shrink-0 text-[var(--tone-warning)]"
        />
      );
    }
    if (s === "error") {
      return (
        <XCircle
          size={13}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          aria-hidden="true"
          className="shrink-0 text-[var(--tone-danger)]"
        />
      );
    }
    return (
      <Clock
        size={13}
        strokeWidth={TONE_ICON_STROKE}
        absoluteStrokeWidth
        aria-hidden="true"
        className="shrink-0 text-[var(--tone-ink-faint)]"
      />
    );
  };

  const statusLabel: Record<ToneToolCallStatus, string> = {
    queued: isZh ? "排队中" : "Queued",
    running: isZh ? "运行中" : "Running",
    awaiting_approval: isZh ? "待审批" : "Needs approval",
    success: isZh ? "完成" : "Done",
    error: isZh ? "失败" : "Error",
    cancelled: isZh ? "已中止" : "Cancelled",
  };

  return (
    <div
      data-tone-tool-call={kind}
      data-status={status}
      className={toneCn(
        "overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
        className
      )}
    >
      {/* Header Row */}
      <button
        type="button"
        aria-expanded={isExpanded}
        onClick={() => {
          triggerToneHaptic("selection");
          triggerToneSound("tick");
          setExpanded(!isExpanded);
        }}
        className="tone-focus flex w-full cursor-pointer items-center justify-between gap-3 bg-[var(--tone-bg-subtle)] px-3.5 py-2.5 text-start transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]"
      >
        <div className="flex min-w-0 items-center gap-2">
          {renderToolCallStatusIcon(status)}
          <span className="shrink-0 text-[var(--tone-ink-muted)]">{kindIcon}</span>
          <span
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-caption)" }}
            className="truncate font-semibold text-[var(--tone-ink)]"
          >
            {toolName}
          </span>
          {title && (
            <span
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="hidden truncate text-[var(--tone-ink-muted)] sm:inline"
            >
              {title}
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <ToneBadge
            tone={
              status === "success"
                ? "success"
                : status === "error"
                  ? "destructive"
                  : status === "awaiting_approval"
                    ? "warning"
                    : status === "running"
                      ? "accent"
                      : "neutral"
            }
          >
            {statusLabel[status]}
          </ToneBadge>
          {formattedDuration && (
            <span
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
              className="tone-tabular text-[var(--tone-ink-muted)]"
            >
              {formattedDuration}
            </span>
          )}
          <ChevronDown
            size={13}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            data-state={isExpanded ? "open" : "closed"}
            className="tone-chevron text-[var(--tone-ink-faint)]"
          />
        </div>
      </button>

      <ToneCollapse open={isExpanded} unmountOnExit>
        <div className="border-t border-[var(--tone-border-subtle)]">
          <div className="space-y-3 p-3.5">
            {/* 1. Terminal View */}
            {kind === "terminal" && (
              <div className="overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)]">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-1.5">
                  <code
                    style={{
                      fontFamily: "var(--tone-font-mono)",
                      fontSize: "var(--tone-text-sm)",
                    }}
                    className="truncate text-[var(--tone-ink)]"
                  >
                    <span className="me-1.5 text-[var(--tone-ink-faint)] select-none">$</span>
                    {command ?? toolName}
                  </code>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {exitCode !== undefined && (
                      <ToneBadge
                        tone={exitCode === 0 ? "success" : "destructive"}
                        className="tone-tabular font-mono"
                      >
                        exit {exitCode}
                      </ToneBadge>
                    )}
                    {(normalizedLogs || command) && (
                      <ToneCopyButton
                        value={normalizedLogs || command || ""}
                        label={isZh ? "复制" : "Copy"}
                        copiedLabel={isZh ? "已复制" : "Copied"}
                        variant="ghost"
                        size="sm"
                      />
                    )}
                  </div>
                </div>
                {normalizedLogs && (
                  <pre
                    style={{
                      fontFamily: "var(--tone-font-mono)",
                      fontSize: "var(--tone-text-sm)",
                    }}
                    className="tone-scrollbar max-h-52 overflow-auto px-3 py-2.5 leading-5 whitespace-pre text-[var(--tone-ink-secondary)]"
                  >
                    {normalizedLogs}
                  </pre>
                )}
              </div>
            )}

            {/* 2. SQL View */}
            {kind === "sql" && (
              <div className="space-y-2.5">
                {query && (
                  <div className="overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)]">
                    <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-1">
                      <span
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-sm)",
                        }}
                        className="font-semibold text-[var(--tone-ink-faint)]"
                      >
                        SQL
                      </span>
                      <ToneCopyButton
                        value={query}
                        label={isZh ? "复制" : "Copy"}
                        copiedLabel={isZh ? "已复制" : "Copied"}
                        variant="ghost"
                        size="sm"
                      />
                    </div>
                    <pre
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontSize: "var(--tone-text-sm)",
                      }}
                      className="tone-scrollbar max-h-36 overflow-auto px-3 py-2 text-[var(--tone-ink)]"
                    >
                      {query}
                    </pre>
                  </div>
                )}

                {sqlResult && sqlResult.columns.length > 0 && (
                  <div className="overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]">
                    <div className="tone-scrollbar max-h-52 overflow-auto">
                      <table className="w-full border-collapse text-start">
                        <thead>
                          <tr className="border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
                            {sqlResult.columns.map((col, idx) => (
                              <th
                                key={idx}
                                style={{
                                  fontFamily: "var(--tone-font-mono)",
                                  fontSize: "var(--tone-text-sm)",
                                }}
                                className="px-3 py-1.5 font-semibold whitespace-nowrap text-[var(--tone-ink-secondary)]"
                              >
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--tone-border-subtle)]">
                          {sqlResult.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)]"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  style={{
                                    fontFamily: "var(--tone-font-mono)",
                                    fontSize: "var(--tone-text-sm)",
                                  }}
                                  className="tone-tabular px-3 py-1.5 whitespace-nowrap text-[var(--tone-ink)]"
                                >
                                  {cell === null ? (
                                    <span className="text-[var(--tone-ink-faint)]">NULL</span>
                                  ) : (
                                    String(cell)
                                  )}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div
                      style={{ fontSize: "var(--tone-text-sm)" }}
                      className="tone-tabular flex items-center justify-between border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-1 text-[var(--tone-ink-faint)]"
                    >
                      <span>
                        {isZh
                          ? `返回 ${sqlResult.rowCount ?? sqlResult.rows.length} 行`
                          : `${sqlResult.rowCount ?? sqlResult.rows.length} rows`}
                      </span>
                      <span>{sqlResult.columns.length} cols</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 3. Web Search View */}
            {kind === "search" && (
              <div className="space-y-2">
                {searchQuery && (
                  <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5">
                    <span
                      style={{ fontSize: "var(--tone-text-caption)" }}
                      className="truncate font-medium text-[var(--tone-ink)]"
                    >
                      “{searchQuery}”
                    </span>
                    {searchResults && (
                      <span
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-sm)",
                        }}
                        className="tone-tabular shrink-0 text-[var(--tone-ink-faint)]"
                      >
                        {isZh ? `${searchResults.length} 条结果` : `${searchResults.length} hits`}
                      </span>
                    )}
                  </div>
                )}
                {searchResults && searchResults.length > 0 && (
                  <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)]">
                    {searchResults.map((res, idx) => {
                      const safeResUrl = sanitizeToneSafeHref(res.url);
                      return (
                        <div
                          key={idx}
                          className="space-y-0.5 px-3 py-2 transition-colors duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            {safeResUrl ? (
                              <a
                                href={safeResUrl}
                                target="_blank"
                                rel="noreferrer noopener"
                                style={{ fontSize: "var(--tone-text-caption)" }}
                                className="tone-focus truncate font-semibold text-[var(--tone-accent-ink)] hover:underline"
                              >
                                {res.title}
                              </a>
                            ) : (
                              <span
                                style={{ fontSize: "var(--tone-text-caption)" }}
                                className="truncate font-semibold text-[var(--tone-ink)]"
                              >
                                {res.title}
                              </span>
                            )}
                            {safeResUrl && (
                              <ArrowUpRight
                                size={12}
                                strokeWidth={TONE_ICON_STROKE}
                                absoluteStrokeWidth
                                className="shrink-0 text-[var(--tone-ink-faint)]"
                              />
                            )}
                          </div>
                          {res.domain && (
                            <div
                              style={{
                                fontFamily: "var(--tone-font-mono)",
                                fontSize: "var(--tone-text-sm)",
                              }}
                              className="truncate text-[var(--tone-ink-faint)]"
                            >
                              {res.domain}
                            </div>
                          )}
                          {res.snippet && (
                            <p
                              style={{ fontSize: "var(--tone-text-caption)" }}
                              className="line-clamp-2 text-[var(--tone-ink-muted)]"
                            >
                              {res.snippet}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 4. Browser Screenshot View */}
            {kind === "screenshot" && (
              <div className="overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)]">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-3 py-1.5">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="flex items-center gap-1" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-[var(--tone-border-strong)]" />
                      <span className="h-2 w-2 rounded-full bg-[var(--tone-border-strong)]" />
                      <span className="h-2 w-2 rounded-full bg-[var(--tone-border-strong)]" />
                    </span>
                    <code
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontSize: "var(--tone-text-sm)",
                      }}
                      className="truncate text-[var(--tone-ink-secondary)]"
                    >
                      {url ?? "about:blank"}
                    </code>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    {viewportLabel && (
                      <span
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-sm)",
                        }}
                        className="tone-tabular text-[var(--tone-ink-faint)]"
                      >
                        {viewportLabel}
                      </span>
                    )}
                    {safeScreenshotUrl && (
                      <a
                        href={safeScreenshotUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={isZh ? "新窗口打开" : "Open URL"}
                        className="tone-focus tone-touch-target rounded-[var(--tone-radius-sm)] p-0.5 text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                      >
                        <ArrowUpRight
                          size={12}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                        />
                      </a>
                    )}
                  </div>
                </div>
                {imageSrc ? (
                  <img
                    src={imageSrc}
                    alt={imageAlt ?? title ?? toolName}
                    className="max-h-72 w-full object-cover object-top"
                  />
                ) : (
                  <div
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="flex h-32 items-center justify-center text-[var(--tone-ink-faint)]"
                  >
                    {isZh ? "等待画面…" : "Waiting for frame…"}
                  </div>
                )}
              </div>
            )}

            {/* Approval / Cancel / Retry Action Strip */}
            {status === "awaiting_approval" && (onApprove || onReject || approvalReason) && (
              <ToneApprovalCard
                title={approvalReason ?? (isZh ? "需要确认" : "Approval required")}
                riskLevel="medium"
                status="pending"
                onApprove={onApprove}
                onReject={onReject ? () => onReject() : undefined}
                approveLabel={isZh ? "批准执行" : "Approve"}
                rejectLabel={isZh ? "拒绝" : "Reject"}
                locale={localeProp}
              />
            )}

            {((status === "running" || status === "queued") && onCancel) ||
            ((status === "error" || status === "cancelled") && onRetry) ? (
              <div className="flex flex-wrap items-center justify-end gap-2">
                {(status === "running" || status === "queued") && onCancel && (
                  <ToneButton variant="secondary" size="sm" onClick={onCancel}>
                    <Square size={10} fill="currentColor" strokeWidth={0} />
                    <span>{isZh ? "中止调用" : "Cancel"}</span>
                  </ToneButton>
                )}
                {(status === "error" || status === "cancelled") && onRetry && (
                  <ToneButton variant="secondary" size="sm" onClick={onRetry}>
                    <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    <span>{isZh ? "重试" : "Retry"}</span>
                  </ToneButton>
                )}
              </div>
            ) : null}

            {/* Error Banner */}
            {error && (
              <ToneAlert tone="destructive" locale={localeProp} className="font-mono">
                {error}
              </ToneAlert>
            )}

            {/* Collapsible Structured Input / Output Payload (Lazy Serialization) */}
            {hasStructuredIO && (
              <div className="rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)]">
                <div className="flex items-center justify-between px-3 py-1.5">
                  <button
                    type="button"
                    aria-expanded={ioOpen}
                    onClick={() => setIoOpen((v) => !v)}
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="tone-focus tone-touch-target flex cursor-pointer items-center gap-1.5 font-semibold text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                  >
                    <ChevronRight
                      size={12}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      data-state={ioOpen ? "open" : "closed"}
                      data-tone-chevron="quarter"
                      className="tone-chevron tone-rtl-flip"
                    />
                    <span>{isZh ? "入参 / 出参 (JSON)" : "Parameters / Output (JSON)"}</span>
                  </button>
                  {serializedIO && (
                    <ToneCopyButton
                      value={serializedIO.combined}
                      label={isZh ? "复制 JSON" : "Copy JSON"}
                      copiedLabel={isZh ? "已复制" : "Copied"}
                      variant="ghost"
                      size="sm"
                    />
                  )}
                </div>
                <ToneCollapse open={Boolean(serializedIO)} unmountOnExit>
                  {serializedIO && (
                    <div className="grid grid-cols-1 gap-2 border-t border-[var(--tone-border-subtle)] p-2.5 sm:grid-cols-2">
                      {serializedIO.inputStr !== null && (
                        <div className="space-y-1">
                          <div
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="font-medium text-[var(--tone-ink-faint)]"
                          >
                            {isZh ? "输入" : "Input"}
                          </div>
                          <pre
                            style={{
                              fontFamily: "var(--tone-font-mono)",
                              fontSize: "var(--tone-text-sm)",
                            }}
                            className="tone-scrollbar max-h-36 overflow-auto rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink-secondary)]"
                          >
                            {serializedIO.inputStr}
                          </pre>
                        </div>
                      )}
                      {serializedIO.outputStr !== null && (
                        <div className="space-y-1">
                          <div
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="font-medium text-[var(--tone-ink-faint)]"
                          >
                            {isZh ? "输出" : "Output"}
                          </div>
                          <pre
                            style={{
                              fontFamily: "var(--tone-font-mono)",
                              fontSize: "var(--tone-text-sm)",
                            }}
                            className="tone-scrollbar max-h-36 overflow-auto rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink-secondary)]"
                          >
                            {serializedIO.outputStr}
                          </pre>
                        </div>
                      )}
                    </div>
                  )}
                </ToneCollapse>
              </div>
            )}
          </div>
        </div>
      </ToneCollapse>
    </div>
  );
}

/* ==========================================================================
 * 4.10 ToneContextTray — Context Budget & Provenance Management Tray
 * ========================================================================== */

export type ToneContextItemCategory = "system" | "file" | "history" | "tool";

export interface ToneContextItem {
  id: string;
  category: ToneContextItemCategory;
  label: string;
  detail?: string;
  tokens: number;
  enabled?: boolean;
  pinned?: boolean;
  priority?: "high" | "normal" | "low";
}

export interface ToneContextTrayProps {
  items: ReadonlyArray<ToneContextItem>;
  maxTokens: number;
  title?: string;
  onToggleItem?: (id: string, enabled: boolean) => void;
  onRemoveItem?: (id: string) => void;
  onCompact?: () => void;
  onPrune?: () => void;
  compacting?: boolean;
  /** Solid neutral paper card (default `"solid"`) or floating Liquid Glass tray (`"glass"`). */
  surface?: "solid" | "glass";
  locale?: ToneLocale;
  className?: string;
}

const CONTEXT_CATEGORY_COLORS: Record<ToneContextItemCategory, string> = {
  system: "var(--tone-chart-1)",
  file: "var(--tone-chart-4)",
  history: "var(--tone-chart-2)",
  tool: "var(--tone-chart-7)",
};

export function ToneContextTray({
  items,
  maxTokens,
  title,
  onToggleItem,
  onRemoveItem,
  onCompact,
  onPrune,
  compacting = false,
  surface = "solid",
  locale: localeProp,
  className = "",
}: ToneContextTrayProps) {
  const activeLocale = useToneLocale(localeProp);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const [filter, setFilter] = React.useState<"all" | ToneContextItemCategory>("all");

  const categoryLabels: Record<ToneContextItemCategory, string> = {
    system: isZh ? "系统" : "System",
    file: isZh ? "文件" : "File",
    history: isZh ? "历史" : "History",
    tool: isZh ? "工具" : "Tool",
  };

  const summary = React.useMemo(() => {
    const byCategory: Record<ToneContextItemCategory, number> = {
      system: 0,
      file: 0,
      history: 0,
      tool: 0,
    };
    let activeTokens = 0;
    let lowPriorityCount = 0;
    for (const item of items) {
      const enabled = item.enabled !== false;
      if (enabled) {
        activeTokens += item.tokens;
        byCategory[item.category] += item.tokens;
        if (item.priority === "low" && !item.pinned) lowPriorityCount += 1;
      }
    }
    const pct = Math.max(
      0,
      Math.min(100, Math.round((activeTokens / Math.max(1, maxTokens)) * 100))
    );
    return { activeTokens, byCategory, pct, lowPriorityCount };
  }, [items, maxTokens]);

  const visibleItems = React.useMemo(
    () => (filter === "all" ? items : items.filter((item) => item.category === filter)),
    [items, filter]
  );

  const categories: ReadonlyArray<ToneContextItemCategory> = ["system", "file", "history", "tool"];

  const trayInner = (
    <div className="flex flex-col">
      {/* Header & Budget Bar */}
      <div className="space-y-3 border-b border-[var(--tone-border)] px-4 py-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers
              size={14}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="shrink-0 text-[var(--tone-ink-muted)]"
            />
            <h3
              style={{ fontSize: "var(--tone-text-caption)" }}
              className="font-semibold text-[var(--tone-ink)]"
            >
              {title ?? (isZh ? "上下文" : "Context")}
            </h3>
          </div>
          <span
            style={{
              fontFamily: "var(--tone-font-mono)",
              fontSize: "var(--tone-text-sm)",
              color:
                summary.pct >= 85
                  ? "var(--tone-danger-ink)"
                  : summary.pct >= 68
                    ? "var(--tone-warning-ink)"
                    : "var(--tone-ink-secondary)",
            }}
            className="tone-tabular font-semibold"
          >
            {formatCompactTokens(summary.activeTokens)} / {formatCompactTokens(maxTokens)} (
            {summary.pct}%)
          </span>
        </div>

        {/* Multi-Category Segmented Proportion Bar (GPU-composited cumulative scaleX layers) */}
        <div className="relative h-2 w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-muted)]">
          {(() => {
            let acc = 0;
            const layers = categories.map((cat) => {
              acc += Math.max(0, summary.byCategory[cat] / Math.max(1, maxTokens));
              return { cat, ratio: Math.min(1, acc) };
            });
            return layers.reverse().map((layer) => (
              <span
                key={layer.cat}
                style={{
                  transform: `scaleX(${layer.ratio})`,
                  transformOrigin: "left center",
                  backgroundColor: CONTEXT_CATEGORY_COLORS[layer.cat],
                }}
                className="absolute inset-0 transition-transform duration-[var(--tone-dur-panel)] ease-[var(--tone-ease-out)]"
              />
            ));
          })()}
        </div>

        {/* Category Filter Switcher */}
        <ToneSegmentedControl<"all" | ToneContextItemCategory>
          ariaLabel={isZh ? "按上下文类别筛选" : "Filter context by category"}
          size="sm"
          value={filter}
          onChange={setFilter}
          locale={localeProp}
          options={[
            {
              value: "all",
              label: (
                <span className="tone-tabular inline-flex items-center gap-1">
                  <span>{isZh ? "全部" : "All"}</span>
                  <span className="text-[var(--tone-ink-muted)]">{items.length}</span>
                </span>
              ),
            },
            ...categories
              .filter((cat) => items.some((it) => it.category === cat))
              .map((cat) => ({
                value: cat,
                label: (
                  <span className="tone-tabular inline-flex items-center gap-1.5">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: CONTEXT_CATEGORY_COLORS[cat] }}
                    />
                    <span>{categoryLabels[cat]}</span>
                    <span className="text-[var(--tone-ink-muted)]">
                      {formatCompactTokens(summary.byCategory[cat])}
                    </span>
                  </span>
                ),
              })),
          ]}
        />
      </div>

      {/* Item List */}
      <div className="tone-scrollbar max-h-72 divide-y divide-[var(--tone-border-subtle)] overflow-y-auto px-2 py-1">
        {visibleItems.length === 0 ? (
          <ToneEmptyState
            compact
            title={isZh ? "暂无上下文" : "No context items"}
            className="my-2"
          />
        ) : (
          visibleItems.map((item) => {
            const isEnabled = item.enabled !== false;
            const sharePct = Math.min(
              100,
              Math.max(2, Math.round((item.tokens / Math.max(1, maxTokens)) * 100))
            );
            return (
              <div
                key={item.id}
                className={toneCn(
                  "group flex items-center justify-between gap-2.5 rounded-[var(--tone-radius-md)] px-2 py-2 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]",
                  !isEnabled && "opacity-50"
                )}
              >
                <div className="flex min-w-0 flex-1 items-start gap-2.5">
                  {onToggleItem ? (
                    <ToneCheckbox
                      checked={isEnabled}
                      onCheckedChange={(checked) => onToggleItem(item.id, checked)}
                      ariaLabel={
                        isEnabled
                          ? isZh
                            ? `停用 ${item.label}`
                            : `Disable ${item.label}`
                          : isZh
                            ? `启用 ${item.label}`
                            : `Enable ${item.label}`
                      }
                      locale={localeProp}
                      className="mt-0.5 shrink-0"
                    />
                  ) : (
                    <span
                      className="mt-1.5 h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: CONTEXT_CATEGORY_COLORS[item.category] }}
                    />
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: CONTEXT_CATEGORY_COLORS[item.category] }}
                      />
                      <span
                        style={{ fontSize: "var(--tone-text-caption)" }}
                        className={toneCn(
                          "truncate font-medium text-[var(--tone-ink)]",
                          !isEnabled && "line-through"
                        )}
                      >
                        {item.label}
                      </span>
                      {item.pinned && (
                        <Pin
                          size={11}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                          className="shrink-0 text-[var(--tone-ink-muted)]"
                        />
                      )}
                      {item.priority === "low" && (
                        <ToneBadge tone="neutral">{isZh ? "低优" : "Low"}</ToneBadge>
                      )}
                    </div>
                    {item.detail && (
                      <div
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-sm)",
                        }}
                        className="mt-0.5 truncate text-[var(--tone-ink-muted)]"
                      >
                        {item.detail}
                      </div>
                    )}
                    <div className="mt-1.5 h-1 w-24 overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-muted)]">
                      <div
                        style={{
                          transform: `scaleX(${sharePct / 100})`,
                          transformOrigin: "left center",
                          backgroundColor: CONTEXT_CATEGORY_COLORS[item.category],
                        }}
                        className="h-full w-full rounded-[var(--tone-radius-pill)] transition-transform duration-[var(--tone-dur-panel)] ease-[var(--tone-ease-out)]"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <span
                    style={{
                      fontFamily: "var(--tone-font-mono)",
                      fontSize: "var(--tone-text-sm)",
                    }}
                    className="tone-tabular font-medium text-[var(--tone-ink-secondary)]"
                  >
                    {formatCompactTokens(item.tokens)}
                  </span>
                  {onRemoveItem && !item.pinned && (
                    <button
                      type="button"
                      aria-label={isZh ? `移除 ${item.label}` : `Remove ${item.label}`}
                      onClick={() => {
                        triggerToneHaptic("impact-light");
                        triggerToneSound("tick");
                        onRemoveItem(item.id);
                      }}
                      className="tone-focus tone-touch-target inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-danger-soft)] hover:text-[var(--tone-danger-ink)]"
                    >
                      <Trash2 size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer Actions: Compact & Prune */}
      {(onCompact || onPrune) && (
        <div
          className={toneCn(
            "flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border)] px-4 py-2.5",
            surface === "glass" ? "bg-transparent" : "bg-[var(--tone-bg-subtle)]"
          )}
        >
          {onPrune ? (
            <ToneButton
              variant="secondary"
              size="sm"
              onClick={() => {
                triggerToneHaptic("impact-light");
                triggerToneSound("tick");
                onPrune();
              }}
            >
              <Trash2 size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>
                {isZh
                  ? summary.lowPriorityCount > 0
                    ? `清理低优先级 (${summary.lowPriorityCount})`
                    : "清理低优先级"
                  : summary.lowPriorityCount > 0
                    ? `Prune low-priority (${summary.lowPriorityCount})`
                    : "Prune low-priority"}
              </span>
            </ToneButton>
          ) : (
            <span />
          )}

          {onCompact && (
            <ToneButton
              variant="primary"
              size="sm"
              loading={compacting}
              onClick={() => {
                triggerToneHaptic("selection");
                triggerToneSound("confirm");
                onCompact();
              }}
            >
              <Scissors size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              <span>{isZh ? "压缩上下文" : "Compact context"}</span>
            </ToneButton>
          )}
        </div>
      )}
    </div>
  );

  if (surface === "glass") {
    return (
      <ToneGlass
        tier="floating"
        rounded="xl"
        data-tone-context-tray="true"
        className={toneCn("w-full", className)}
      >
        {trayInner}
      </ToneGlass>
    );
  }

  return (
    <div
      data-slot="card"
      data-tone-context-tray="true"
      className={toneCn("tone-card overflow-hidden", className)}
    >
      {trayInner}
    </div>
  );
}

/* ==========================================================================
 * 4.11 ToneAgentGraph — Multi-Agent Parallel DAG Execution Topology
 * ========================================================================== */

export interface ToneAgentGraphNode {
  id: string;
  name: string;
  role?: string;
  status: "queued" | "running" | "done" | "error";
  /** Optional explicit column layer; auto-computed via topological BFS when omitted */
  layer?: number;
  durationMs?: number;
  tokens?: number;
  input?: unknown;
  output?: unknown;
  error?: string;
}

export interface ToneAgentGraphEdge {
  id?: string;
  from: string;
  to: string;
  label?: string;
  critical?: boolean;
  retry?: boolean;
}

export interface ToneAgentGraphProps {
  nodes: ReadonlyArray<ToneAgentGraphNode>;
  edges: ReadonlyArray<ToneAgentGraphEdge>;
  title?: string;
  selectedNodeId?: string | null;
  onSelectNode?: (node: ToneAgentGraphNode | null) => void;
  defaultZoom?: number;
  /** Optional canvas height in px (auto-derived from DAG layout when omitted). */
  height?: number;
  /** Allow dragging agent nodes interactively across the canvas (default `true`). */
  draggable?: boolean;
  /** Show an opt-in Tone-themed React Flow minimap in the corner (default `false`). */
  showMiniMap?: boolean;
  locale?: ToneLocale;
  className?: string;
}

const DAG_NODE_W = 192;
const DAG_NODE_H = 74;
const DAG_COL_GAP = 78;
const DAG_ROW_GAP = 22;
const DAG_PAD_X = 24;
const DAG_PAD_Y = 24;

interface DagNodePosition {
  node: ToneAgentGraphNode;
  layer: number;
  x: number;
  y: number;
}

function computeDagLayout(
  nodes: ReadonlyArray<ToneAgentGraphNode>,
  edges: ReadonlyArray<ToneAgentGraphEdge>
): {
  positions: Map<string, DagNodePosition>;
  width: number;
  height: number;
} {
  const nodeMap = new Map<string, ToneAgentGraphNode>();
  nodes.forEach((n) => nodeMap.set(n.id, n));

  const inDegree = new Map<string, number>();
  const outgoing = new Map<string, string[]>();
  nodes.forEach((n) => {
    inDegree.set(n.id, 0);
    outgoing.set(n.id, []);
  });

  // Ignore retry back-edges during topological layering
  for (const edge of edges) {
    if (edge.retry) continue;
    if (!nodeMap.has(edge.from) || !nodeMap.has(edge.to) || edge.from === edge.to) continue;
    outgoing.get(edge.from)!.push(edge.to);
    inDegree.set(edge.to, (inDegree.get(edge.to) ?? 0) + 1);
  }

  const computedLayer = new Map<string, number>();
  const queue: string[] = [];
  for (const n of nodes) {
    if ((inDegree.get(n.id) ?? 0) === 0) {
      queue.push(n.id);
      computedLayer.set(n.id, n.layer ?? 0);
    }
  }

  const visited = new Set<string>();
  while (queue.length > 0) {
    const cur = queue.shift()!;
    visited.add(cur);
    const curLayer = computedLayer.get(cur) ?? 0;
    for (const next of outgoing.get(cur) ?? []) {
      const nextNode = nodeMap.get(next);
      const candidate = nextNode?.layer !== undefined ? nextNode.layer : curLayer + 1;
      computedLayer.set(next, Math.max(computedLayer.get(next) ?? 0, candidate));
      const rem = (inDegree.get(next) ?? 1) - 1;
      inDegree.set(next, rem);
      if (rem === 0) queue.push(next);
    }
  }

  // Fallback for any nodes left in a non-retry cycle
  for (const n of nodes) {
    if (!visited.has(n.id)) {
      computedLayer.set(n.id, n.layer ?? 0);
    }
    if (n.layer !== undefined) {
      computedLayer.set(n.id, n.layer);
    }
  }

  const columns = new Map<number, ToneAgentGraphNode[]>();
  let maxLayer = 0;
  for (const n of nodes) {
    const layer = Math.max(0, computedLayer.get(n.id) ?? 0);
    maxLayer = Math.max(maxLayer, layer);
    const col = columns.get(layer) ?? [];
    col.push(n);
    columns.set(layer, col);
  }

  let maxColSize = 1;
  columns.forEach((col) => {
    maxColSize = Math.max(maxColSize, col.length);
  });

  const totalContentH = maxColSize * DAG_NODE_H + Math.max(0, maxColSize - 1) * DAG_ROW_GAP;
  const positions = new Map<string, DagNodePosition>();

  for (let layer = 0; layer <= maxLayer; layer += 1) {
    const col = columns.get(layer) ?? [];
    const colH = col.length * DAG_NODE_H + Math.max(0, col.length - 1) * DAG_ROW_GAP;
    const offsetY = Math.round((totalContentH - colH) / 2);
    const x = DAG_PAD_X + layer * (DAG_NODE_W + DAG_COL_GAP);
    col.forEach((node, rowIdx) => {
      const y = DAG_PAD_Y + offsetY + rowIdx * (DAG_NODE_H + DAG_ROW_GAP);
      positions.set(node.id, { node, layer, x, y });
    });
  }

  const width = Math.max(
    360,
    DAG_PAD_X * 2 + (maxLayer + 1) * DAG_NODE_W + Math.max(0, maxLayer) * DAG_COL_GAP
  );
  const height = Math.max(150, DAG_PAD_Y * 2 + totalContentH);
  return { positions, width, height };
}

function renderAgentGraphStatusIcon(status: ToneAgentGraphNode["status"]) {
  if (status === "running") {
    return (
      <ToneSpinner size="sm" role="presentation" aria-hidden="true" className="h-3 w-3 shrink-0" />
    );
  }
  if (status === "done") {
    return (
      <Check
        size={12}
        strokeWidth={TONE_ICON_STROKE}
        absoluteStrokeWidth
        aria-hidden="true"
        className="shrink-0 text-[var(--tone-ink-secondary)]"
      />
    );
  }
  if (status === "error") {
    return (
      <XCircle
        size={12}
        strokeWidth={TONE_ICON_STROKE}
        absoluteStrokeWidth
        aria-hidden="true"
        className="shrink-0 text-[var(--tone-danger)]"
      />
    );
  }
  return (
    <Clock
      size={12}
      strokeWidth={TONE_ICON_STROKE}
      absoluteStrokeWidth
      aria-hidden="true"
      className="shrink-0 text-[var(--tone-ink-faint)]"
    />
  );
}

const AGENT_GRAPH_STATUS_BADGE_TONE: Record<
  ToneAgentGraphNode["status"],
  "neutral" | "accent" | "success" | "destructive"
> = {
  queued: "neutral",
  running: "accent",
  done: "success",
  error: "destructive",
};

interface ToneAgentFlowNodeData extends Record<string, unknown> {
  agentNode: ToneAgentGraphNode;
  isSelected: boolean;
  reduced: boolean;
  onSelect: (node: ToneAgentGraphNode) => void;
}

type ToneAgentFlowNodeType = FlowNode<ToneAgentFlowNodeData, "toneAgent">;

function ToneAgentFlowNodeCard({ data }: FlowNodeProps<ToneAgentFlowNodeType>) {
  const { agentNode, isSelected, onSelect } = data;
  const dur = formatToolDuration(agentNode.durationMs);

  return (
    <div style={{ width: DAG_NODE_W, height: DAG_NODE_H }} className="relative">
      <Handle
        type="target"
        position={Position.Left}
        className="rounded-full"
        style={{
          width: 7,
          height: 7,
          border: "1.5px solid var(--tone-border-strong)",
          background: "var(--tone-bg-surface)",
        }}
      />
      <button
        type="button"
        onClick={() => onSelect(agentNode)}
        style={{
          width: DAG_NODE_W,
          height: DAG_NODE_H,
          borderColor: isSelected
            ? "var(--tone-accent)"
            : agentNode.status === "error"
              ? "var(--tone-danger-border)"
              : "var(--tone-border)",
        }}
        className={toneCn(
          "tone-focus flex cursor-pointer flex-col justify-between rounded-[var(--tone-radius-lg)] border bg-[var(--tone-bg-surface)] px-3 py-2 text-start transition-colors duration-[var(--tone-dur-micro)] hover:border-[var(--tone-border-hover)]",
          isSelected ? "shadow-[var(--tone-shadow-sm)]" : "shadow-[var(--tone-shadow-xs)]"
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5">
            {renderAgentGraphStatusIcon(agentNode.status)}
            <span
              style={{ fontSize: "var(--tone-text-caption)" }}
              className="truncate font-semibold text-[var(--tone-ink)]"
            >
              {agentNode.name}
            </span>
          </div>
          {agentNode.role && (
            <span
              style={{
                fontFamily: "var(--tone-font-mono)",
                fontSize: "var(--tone-text-sm)",
              }}
              className="inline-block max-w-[68px] shrink-0 truncate rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[var(--tone-ink-muted)]"
            >
              {agentNode.role}
            </span>
          )}
        </div>

        <div
          style={{
            fontFamily: "var(--tone-font-mono)",
            fontSize: "var(--tone-text-sm)",
          }}
          className="tone-tabular flex items-center justify-between gap-2 text-[var(--tone-ink-faint)]"
        >
          <span>{dur ?? agentNode.status}</span>
          {agentNode.tokens !== undefined && (
            <span>{formatCompactTokens(agentNode.tokens)} tok</span>
          )}
        </div>
      </button>
      <Handle
        type="source"
        position={Position.Right}
        className="rounded-full"
        style={{
          width: 7,
          height: 7,
          border: "1.5px solid var(--tone-border-strong)",
          background: "var(--tone-bg-surface)",
        }}
      />
    </div>
  );
}

const TONE_AGENT_NODE_TYPES = {
  toneAgent: ToneAgentFlowNodeCard,
};

interface ToneFlowViewportController {
  zoomTo: (zoom: number, options?: { duration?: number }) => Promise<boolean> | void;
  setViewport: (
    viewport: { x: number; y: number; zoom: number },
    options?: { duration?: number }
  ) => Promise<boolean> | void;
}

export function ToneAgentGraph({
  nodes,
  edges,
  title,
  selectedNodeId: controlledSelected,
  onSelectNode,
  defaultZoom = 1,
  height: heightProp,
  draggable = true,
  showMiniMap = false,
  locale: localeProp,
  className = "",
}: ToneAgentGraphProps) {
  const activeLocale = useToneLocale(localeProp);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";

  const [internalSelectedId, setInternalSelectedId] = React.useState<string | null>(null);
  const clampedInitialZoom = Math.max(0.6, Math.min(1.4, defaultZoom));
  const [zoom, setZoom] = React.useState<number>(clampedInitialZoom);
  const flowInstanceRef = React.useRef<ToneFlowViewportController | null>(null);

  const selectedId = controlledSelected !== undefined ? controlledSelected : internalSelectedId;
  const selectedNode = React.useMemo(
    () => (selectedId ? (nodes.find((n) => n.id === selectedId) ?? null) : null),
    [nodes, selectedId]
  );

  const layout = React.useMemo(() => computeDagLayout(nodes, edges), [nodes, edges]);

  const handleSelect = React.useCallback(
    (node: ToneAgentGraphNode) => {
      const next = selectedId === node.id ? null : node;
      if (controlledSelected === undefined) setInternalSelectedId(next?.id ?? null);
      triggerToneHaptic("selection");
      triggerToneSound("tick");
      onSelectNode?.(next);
    },
    [selectedId, controlledSelected, onSelectNode]
  );

  const computedFlowNodes = React.useMemo<ToneAgentFlowNodeType[]>(() => {
    const out: ToneAgentFlowNodeType[] = [];
    for (const node of nodes) {
      const pos = layout.positions.get(node.id);
      if (!pos) continue;
      out.push({
        id: node.id,
        type: "toneAgent",
        position: { x: pos.x, y: pos.y },
        width: DAG_NODE_W,
        height: DAG_NODE_H,
        draggable,
        selected: selectedId === node.id,
        data: {
          agentNode: node,
          isSelected: selectedId === node.id,
          reduced,
          onSelect: handleSelect,
        },
      });
    }
    return out;
  }, [nodes, layout, draggable, selectedId, reduced, handleSelect]);

  const computedFlowEdges = React.useMemo<FlowEdge[]>(() => {
    const out: FlowEdge[] = [];
    edges.forEach((edge, idx) => {
      const src = layout.positions.get(edge.from);
      const dst = layout.positions.get(edge.to);
      if (!src || !dst) return;
      const isRetry = Boolean(edge.retry);
      const isActive =
        Boolean(edge.critical) || (src.node.status === "done" && dst.node.status === "running");
      const strokeColor = isRetry
        ? "var(--tone-warning)"
        : isActive
          ? "var(--tone-accent)"
          : "var(--tone-border-strong)";

      out.push({
        id: edge.id ?? `${edge.from}-${edge.to}-${idx}`,
        source: edge.from,
        target: edge.to,
        type: "default",
        animated: (isActive || isRetry) && !reduced,
        label: edge.label,
        labelStyle: {
          fill: "var(--tone-ink-muted)",
          fontSize: 13,
          fontFamily: "var(--tone-font-mono)",
        },
        labelBgStyle: {
          fill: "var(--tone-bg-surface)",
          stroke: "var(--tone-border)",
          strokeWidth: 1,
        },
        labelBgPadding: [6, 3],
        labelBgBorderRadius: 9,
        style: {
          stroke: strokeColor,
          strokeWidth: isActive ? 2 : 1.5,
          strokeDasharray: isRetry ? "4 4" : undefined,
        },
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: strokeColor,
          width: 14,
          height: 14,
        },
      });
    });
    return out;
  }, [edges, layout, reduced]);

  const [flowNodes, setFlowNodes, onNodesChange] =
    useNodesState<ToneAgentFlowNodeType>(computedFlowNodes);
  const [flowEdges, setFlowEdges, onEdgesChange] = useEdgesState<FlowEdge>(computedFlowEdges);

  React.useEffect(() => {
    setFlowNodes((prev) => {
      const prevPosMap = new Map(prev.map((n) => [n.id, n.position]));
      return computedFlowNodes.map((n) => ({
        ...n,
        position: prevPosMap.get(n.id) ?? n.position,
      }));
    });
  }, [computedFlowNodes, setFlowNodes]);

  React.useEffect(() => {
    setFlowEdges(computedFlowEdges);
  }, [computedFlowEdges, setFlowEdges]);

  const adjustZoom = (delta: number) => {
    const next = Math.max(0.6, Math.min(1.4, Math.round((zoom + delta) * 100) / 100));
    setZoom(next);
    void flowInstanceRef.current?.zoomTo(next, { duration: reduced ? 0 : 160 });
  };

  const resetZoom = () => {
    setZoom(1);
    void flowInstanceRef.current?.setViewport(
      { x: 0, y: 0, zoom: 1 },
      { duration: reduced ? 0 : 180 }
    );
  };

  const canvasHeight = heightProp ?? Math.max(220, Math.min(440, layout.height + 24));

  return (
    <div
      data-slot="card"
      data-tone-agent-graph="true"
      className={toneCn("tone-card overflow-hidden", className)}
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <Cpu
            size={14}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className="shrink-0 text-[var(--tone-ink-muted)]"
          />
          <span
            style={{ fontSize: "var(--tone-text-caption)" }}
            className="font-semibold text-[var(--tone-ink)]"
          >
            {title ?? (isZh ? "Agent DAG" : "Agent DAG")}
          </span>
          <span
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
            className="tone-tabular inline-flex items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5 text-[var(--tone-ink-muted)]"
          >
            {nodes.length} {isZh ? "节点" : "nodes"}
          </span>
        </div>
      </div>

      {/* Interactive React Flow DAG Canvas */}
      <div
        style={{ height: canvasHeight }}
        className="relative w-full bg-[var(--tone-bg-recessed)]"
      >
        <ToneGlass
          tier="floating"
          rounded="pill"
          role="group"
          aria-label={isZh ? "拓扑缩放控制" : "Graph zoom controls"}
          className="absolute end-3 bottom-3 z-10 inline-flex items-center gap-0.5 px-1.5 py-1"
        >
          <button
            type="button"
            onClick={() => adjustZoom(-0.15)}
            disabled={zoom <= 0.6}
            aria-label={isZh ? "缩小" : "Zoom out"}
            className="tone-focus inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-pill)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] disabled:cursor-not-allowed disabled:opacity-35 [@media(hover:none),(pointer:coarse)]:h-11 [@media(hover:none),(pointer:coarse)]:w-11"
          >
            <Minus size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </button>
          <button
            type="button"
            onClick={resetZoom}
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
            className="tone-focus tone-tabular h-6 min-w-[44px] cursor-pointer rounded-[var(--tone-radius-pill)] px-1.5 font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] [@media(hover:none),(pointer:coarse)]:h-11"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            onClick={() => adjustZoom(0.15)}
            disabled={zoom >= 1.4}
            aria-label={isZh ? "放大" : "Zoom in"}
            className="tone-focus inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-pill)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] disabled:cursor-not-allowed disabled:opacity-35 [@media(hover:none),(pointer:coarse)]:h-11 [@media(hover:none),(pointer:coarse)]:w-11"
          >
            <Plus size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </button>
        </ToneGlass>
        <ReactFlow<ToneAgentFlowNodeType, FlowEdge>
          nodes={flowNodes}
          edges={flowEdges}
          nodeTypes={TONE_AGENT_NODE_TYPES}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onInit={(inst) => {
            flowInstanceRef.current = inst;
          }}
          onMoveEnd={(_evt, viewport) => {
            setZoom(Math.max(0.6, Math.min(1.4, Math.round(viewport.zoom * 100) / 100)));
          }}
          defaultViewport={{ x: 0, y: 0, zoom: clampedInitialZoom }}
          minZoom={0.6}
          maxZoom={1.4}
          width={layout.width}
          height={canvasHeight}
          nodesDraggable={draggable}
          nodesConnectable={false}
          elementsSelectable
          panOnDrag
          proOptions={{ hideAttribution: true }}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={18}
            size={1}
            color="var(--tone-border)"
          />
          {showMiniMap && (
            <MiniMap
              pannable
              zoomable
              style={{
                backgroundColor: "var(--tone-bg-surface)",
                border: "1px solid var(--tone-border)",
                borderRadius: "var(--tone-radius-md)",
              }}
              nodeColor="var(--tone-border-strong)"
              maskColor="color-mix(in srgb, var(--tone-bg-recessed) 65%, transparent)"
            />
          )}
        </ReactFlow>
      </div>

      {/* Selected Node Inspector Drawer */}
      <ToneCollapse open={Boolean(selectedNode)} unmountOnExit>
        {selectedNode && (
          <div className="border-t border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
            <div className="space-y-2.5 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    style={{ fontSize: "var(--tone-text-caption)" }}
                    className="truncate font-semibold text-[var(--tone-ink)]"
                  >
                    {selectedNode.name}
                  </span>
                  {selectedNode.role && <ToneBadge tone="neutral">{selectedNode.role}</ToneBadge>}
                  <ToneBadge tone={AGENT_GRAPH_STATUS_BADGE_TONE[selectedNode.status]}>
                    {selectedNode.status}
                  </ToneBadge>
                </div>

                <div className="flex items-center gap-1.5">
                  <ToneCopyButton
                    value={safeAiJsonStringify({
                      id: selectedNode.id,
                      name: selectedNode.name,
                      status: selectedNode.status,
                      input: selectedNode.input,
                      output: selectedNode.output,
                      error: selectedNode.error,
                    })}
                    label={isZh ? "复制 JSON" : "Copy JSON"}
                    copiedLabel={isZh ? "已复制" : "Copied"}
                    size="sm"
                  />
                  <button
                    type="button"
                    aria-label={isZh ? "关闭检查器" : "Close inspector"}
                    onClick={() => handleSelect(selectedNode)}
                    className="tone-focus tone-touch-target inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    <X size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </button>
                </div>
              </div>

              {(selectedNode.input !== undefined || selectedNode.output !== undefined) && (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {selectedNode.input !== undefined && (
                    <div className="space-y-1">
                      <div
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="font-medium text-[var(--tone-ink-faint)]"
                      >
                        {isZh ? "输入" : "Input"}
                      </div>
                      <pre
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-sm)",
                        }}
                        className="tone-scrollbar max-h-36 overflow-auto rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink-secondary)]"
                      >
                        {safeAiJsonStringify(selectedNode.input)}
                      </pre>
                    </div>
                  )}
                  {selectedNode.output !== undefined && (
                    <div className="space-y-1">
                      <div
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="font-medium text-[var(--tone-ink-faint)]"
                      >
                        {isZh ? "输出" : "Output"}
                      </div>
                      <pre
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-sm)",
                        }}
                        className="tone-scrollbar max-h-36 overflow-auto rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-surface)] p-2 text-[var(--tone-ink-secondary)]"
                      >
                        {safeAiJsonStringify(selectedNode.output)}
                      </pre>
                    </div>
                  )}
                </div>
              )}

              {selectedNode.error && (
                <div
                  style={{
                    fontFamily: "var(--tone-font-mono)",
                    fontSize: "var(--tone-text-sm)",
                    color: "var(--tone-danger-ink)",
                    backgroundColor: "var(--tone-danger-soft)",
                  }}
                  className="rounded-[var(--tone-radius-md)] border border-[var(--tone-danger-border)] px-2.5 py-1.5"
                >
                  {selectedNode.error}
                </div>
              )}
            </div>
          </div>
        )}
      </ToneCollapse>
    </div>
  );
}

/* ==========================================================================
 * 5. Mobile, Desktop & Overlay Glass Shell Suite (v1.0)
 *    ToneMobileHeader, ToneBottomTabBar, ToneActionSheet,
 *    ToneSwipeRow, TonePullRefresh, ToneDesktopTitlebar, ToneFloatingDock
 * ========================================================================== */

/** Independent 4-slice progressive edge blur layer (`z-index: -1`) that feathers
 *  scrolling text behind floating chrome without setting `backdrop-filter` on
 *  sticky/fixed ancestors (preventing fixed-descendant containing-block traps). */
function ToneEdgeBlurLayer({ edge }: { edge: "top" | "bottom" }) {
  return (
    <div
      aria-hidden="true"
      className={edge === "top" ? "tone-edge-blur-top" : "tone-edge-blur-bottom"}
    >
      <span className="tone-edge-blur-slice" />
      <span className="tone-edge-blur-slice" />
      <span className="tone-edge-blur-slice" />
      <span className="tone-edge-blur-slice" />
    </div>
  );
}

/* --- 5.1 ToneMobileHeader --- */

export interface ToneMobileHeaderProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  left?: React.ReactNode;
  right?: React.ReactNode;
  /** Renders a touch-friendly back button when `left` is omitted */
  onBack?: () => void;
  /** Makes the header title interactive (e.g. room/workspace switcher) */
  onTitleClick?: () => void;
  backLabel?: string;
  align?: "center" | "left";
  sticky?: boolean;
  bordered?: boolean;
  safeTop?: boolean;
  /** Anchor this header during View Transitions via `.tone-vt-persist-header` */
  persistViewTransition?: boolean;
  locale?: ToneLocale;
  className?: string;
}

export function ToneMobileHeader({
  title,
  subtitle,
  left,
  right,
  onBack,
  onTitleClick,
  backLabel,
  align,
  sticky = true,
  bordered = true,
  safeTop = false,
  persistViewTransition = false,
  locale,
  className = "",
}: ToneMobileHeaderProps) {
  const contextLocale = useToneLocale();
  const isZh = (locale ?? contextLocale) === "zh" || (locale ?? contextLocale) === "zh-tw";
  const resolvedBackLabel = backLabel ?? (isZh ? "返回" : "Back");
  const { insideGlass } = useToneGlassContext();
  const vtHeaderClass = persistViewTransition ? "tone-vt-persist-header" : "";

  const leftNode =
    left ??
    (onBack ? (
      <button
        type="button"
        onClick={onBack}
        aria-label={resolvedBackLabel}
        className="group tone-focus tone-tap-highlight-none tone-pressable tone-press-icon inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-start gap-0.5 rounded-[var(--tone-radius-md)] px-1 text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
      >
        <ChevronLeft
          size={18}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          className="tone-rtl-flip transition-[translate] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-spring-snappy)] group-hover:-translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 rtl:group-hover:translate-x-0.5"
        />
      </button>
    ) : null);

  const effectiveAlign = align ?? (leftNode ? "center" : "left");

  const renderTitleBlock = (centered: boolean) => {
    const body = (
      <>
        <div
          style={{ fontSize: "var(--tone-text-base)" }}
          className="truncate font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{ fontSize: "var(--tone-text-sm)" }}
            className="truncate text-[var(--tone-ink-muted)]"
          >
            {subtitle}
          </div>
        )}
      </>
    );

    if (onTitleClick) {
      return (
        <button
          type="button"
          onClick={onTitleClick}
          className={[
            "tone-focus tone-tap-highlight-none tone-pressable inline-flex min-h-[44px] max-w-full cursor-pointer flex-col justify-center rounded-[var(--tone-radius-md)] px-1.5 py-0.5 hover:bg-[var(--tone-bg-hover)]",
            centered ? "mx-auto items-center text-center" : "items-start text-start",
          ].join(" ")}
        >
          {body}
        </button>
      );
    }

    return body;
  };

  const headerContent =
    effectiveAlign === "center" ? (
      <>
        <div className="flex min-w-[44px] shrink-0 items-center justify-start">{leftNode}</div>
        <div className="min-w-0 flex-1 text-center">{renderTitleBlock(true)}</div>
        <div className="flex min-w-[44px] shrink-0 items-center justify-end gap-1">{right}</div>
      </>
    ) : (
      <>
        {leftNode && <div className="flex shrink-0 items-center">{leftNode}</div>}
        <div className="min-w-0 flex-1">{renderTitleBlock(false)}</div>
        {right && <div className="flex shrink-0 items-center justify-end gap-1">{right}</div>}
      </>
    );

  return (
    <header
      data-tone-surface={insideGlass ? "solid" : undefined}
      data-tone-glass-surface={!insideGlass ? "true" : undefined}
      data-tone-glass-edge="bar"
      style={{
        minHeight: "var(--tone-mobile-header-h)",
        color: "var(--tone-ink)",
      }}
      className={toneCn(
        "isolate z-[var(--tone-z-header)] flex w-full items-center gap-2 pl-[max(12px,var(--tone-safe-left))] pr-[max(12px,var(--tone-safe-right))]",
        insideGlass ? "bg-[var(--tone-bg-surface)]" : "tone-glass-bar",
        sticky ? "sticky top-0" : "relative",
        bordered && "border-b border-[var(--tone-rail)]",
        safeTop && "tone-pt-safe",
        vtHeaderClass,
        className
      )}
    >
      {!insideGlass && <ToneEdgeBlurLayer edge="top" />}
      <ToneGlassSurfaceProvider tier="bar">{headerContent}</ToneGlassSurfaceProvider>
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
  /** Bar framing: `"floating"` capsule (alias `"default"`) or edge-to-edge `"docked"` bar. */
  variant?: "default" | "floating" | "docked";
  position?: "fixed" | "sticky" | "static";
  /** Anchor bottom navigation bar during View Transitions */
  persistViewTransition?: boolean;
  ariaLabel?: string;
  locale?: ToneLocale;
  className?: string;
}

export function ToneBottomTabBar({
  items,
  activeId,
  onChange,
  variant = "floating",
  position = "sticky",
  persistViewTransition = false,
  ariaLabel,
  locale,
  className = "",
}: ToneBottomTabBarProps) {
  const isDocked = variant === "docked";
  const barId = React.useId();
  const contextLocale = useToneLocale();
  const isZh = (locale ?? contextLocale) === "zh" || (locale ?? contextLocale) === "zh-tw";
  const resolvedAriaLabel = ariaLabel ?? (isZh ? "主导航" : "Main navigation");
  const motionMode = useToneMotionMode();
  const pillSpringTx = resolveToneTransition(TONE_SPRING_SNAPPY, motionMode);
  const { insideGlass } = useToneGlassContext();
  const vtTabBarClass = persistViewTransition ? "tone-vt-persist-sidebar" : "";
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const selectTab = React.useCallback(
    (id: string) => {
      if (id !== activeId) triggerToneHaptic("selection");
      onChange(id);
    },
    [activeId, onChange]
  );

  const activeLocale = locale ?? contextLocale;
  const isRtl = resolveToneLocaleDirection(activeLocale) === "rtl";

  const handleTabListKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const enabledIndices = items
      .map((item, idx) => (item.disabled ? -1 : idx))
      .filter((idx) => idx >= 0);
    if (enabledIndices.length === 0) return;

    const currentIdx = items.findIndex((item) => item.id === activeId);
    const currentPos = Math.max(0, enabledIndices.indexOf(currentIdx));
    let targetIdx: number | null = null;
    const forwardKey = isRtl ? "ArrowLeft" : "ArrowRight";
    const backwardKey = isRtl ? "ArrowRight" : "ArrowLeft";

    if (e.key === forwardKey) {
      targetIdx = enabledIndices[(currentPos + 1) % enabledIndices.length];
    } else if (e.key === backwardKey) {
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

  return (
    <LayoutGroup id={barId}>
      <div
        className={toneCn(
          positionClass,
          vtTabBarClass,
          isDocked
            ? "isolate flex w-full justify-center"
            : "pointer-events-none isolate flex w-full justify-center pt-1.5 pl-[max(12px,var(--tone-safe-left))] pr-[max(12px,var(--tone-safe-right))] pb-[max(10px,var(--tone-safe-bottom))]",
          className
        )}
      >
        {position !== "static" && !insideGlass && <ToneEdgeBlurLayer edge="bottom" />}
        <nav
          data-tone-glass-host={isDocked ? undefined : ""}
          data-tone-glass-surface="true"
          data-tone-glass-edge={isDocked ? "bar" : undefined}
          data-variant={isDocked ? "docked" : "floating"}
          aria-label={resolvedAriaLabel}
          style={{
            minHeight: "var(--tone-mobile-tabbar-h)",
            color: "var(--tone-ink)",
          }}
          className={
            isDocked
              ? "tone-glass-bar relative w-full border-t border-[var(--tone-rail)] px-[max(12px,var(--tone-safe-left))] pt-1.5 pb-[max(8px,var(--tone-safe-bottom))]"
              : "tone-glass-floating pointer-events-auto relative w-full max-w-[380px] overflow-visible rounded-[var(--tone-radius-pill)] border p-1.5"
          }
        >
          <ToneGlassSurfaceProvider tier={isDocked ? "bar" : "floating"}>
            <div
              role="tablist"
              onKeyDown={handleTabListKeyDown}
              style={{
                gridTemplateColumns: `repeat(${Math.max(1, items.length)}, minmax(0, 1fr))`,
              }}
              className={toneCn(
                "relative z-10 grid items-stretch gap-1",
                isDocked && "mx-auto max-w-[440px]"
              )}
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
                    className="tone-focus tone-pressable tone-press-icon tone-tap-highlight-none relative flex min-h-[44px] cursor-pointer flex-col items-center justify-center gap-0.5 rounded-[var(--tone-radius-pill)] px-1 py-1 disabled:cursor-not-allowed disabled:opacity-40"
                    style={{
                      color: active ? "var(--tone-ink)" : "var(--tone-ink-secondary)",
                    }}
                  >
                    {active && (
                      <motion.span
                        layoutId={`${barId}-pill`}
                        transition={pillSpringTx}
                        className="tone-glass-pill-active pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)]"
                      />
                    )}
                    <span className="relative z-10 flex h-5 w-5 items-center justify-center">
                      {item.icon}
                      {item.badge === true && (
                        <span
                          className="tone-pop-in absolute -end-1 -top-0.5 h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: "var(--tone-accent)" }}
                          aria-hidden="true"
                        />
                      )}
                      {typeof item.badge === "number" && item.badge > 0 && (
                        <span
                          style={{
                            backgroundColor: "var(--tone-accent-solid)",
                            color: "var(--tone-ink-on-accent)",
                            fontSize: "var(--tone-text-xs)",
                          }}
                          className="tone-tabular tone-pop-in absolute -end-2.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-[var(--tone-radius-pill)] px-1 leading-none font-semibold"
                        >
                          {item.badge > 99 ? "99+" : item.badge}
                        </span>
                      )}
                    </span>
                    <span
                      style={{ fontSize: "var(--tone-text-sm)" }}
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
          </ToneGlassSurfaceProvider>
        </nav>
      </div>
    </LayoutGroup>
  );
}

/* --- 5.3 ToneActionSheet --- */

export interface ToneActionSheetItem {
  id: string;
  label: string;
  description?: string;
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
  /** Render inside the nearest `relative` ancestor instead of portaling to `document.body`. */
  contained?: boolean;
  locale?: ToneLocale;
  className?: string;
}

export function ToneActionSheet({
  open,
  onClose,
  title,
  description,
  actions,
  cancelLabel,
  contained = false,
  locale,
  className = "",
}: ToneActionSheetProps) {
  const contextLocale = useToneLocale();
  const isZh = (locale ?? contextLocale) === "zh" || (locale ?? contextLocale) === "zh-tw";
  const resolvedCancel = cancelLabel ?? (isZh ? "取消" : "Cancel");

  return (
    <ToneSheet
      side="bottom"
      open={open}
      onClose={onClose}
      title={title}
      subtitle={description}
      contained={contained}
      className={className}
    >
      <div className="space-y-2.5">
        <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-subtle)] bg-transparent">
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
              className="tone-focus tone-pressable tone-press-card tone-tap-highlight-none flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 px-4 py-3 font-medium hover:bg-[var(--tone-bg-hover)] active:bg-[var(--tone-bg-active)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {action.icon && <span className="shrink-0">{action.icon}</span>}
              <span className="min-w-0">
                <span className="block truncate">{action.label}</span>
                {action.description && (
                  <span
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="block truncate font-normal text-[var(--tone-ink-muted)]"
                  >
                    {action.description}
                  </span>
                )}
              </span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          style={{ fontSize: "var(--tone-text-base)" }}
          className="tone-focus tone-pressable tone-press-card tone-tap-highlight-none inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-subtle)] bg-transparent px-4 py-2.5 font-semibold text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] active:bg-[var(--tone-bg-active)]"
        >
          {resolvedCancel}
        </button>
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
  /** Trailing (right-side) actions revealed when swiping left. */
  actions?: ReadonlyArray<ToneSwipeAction>;
  /** Optional leading (left-side) actions revealed when swiping right (e.g. pin / mark read). */
  leadingActions?: ReadonlyArray<ToneSwipeAction>;
  /** Optional controlled opened drawer side (`"left" | "right" | null`). */
  openedSide?: "left" | "right" | null;
  /** Called when the opened drawer side changes via drag, keyboard, or tap-outside. */
  onOpenedSideChange?: (side: "left" | "right" | null) => void;
  actionWidth?: number;
  disabled?: boolean;
  className?: string;
}

export function ToneSwipeRow({
  children,
  actions = [],
  leadingActions = [],
  openedSide: controlledOpenedSide,
  onOpenedSideChange,
  actionWidth = 72,
  disabled = false,
  className = "",
}: ToneSwipeRowProps) {
  const rowId = React.useId();
  const swipeLocale = useToneLocale();
  const isRtl = resolveToneLocaleDirection(swipeLocale) === "rtl";
  const dirSign = isRtl ? -1 : 1;
  const motionMode = useToneMotionMode();
  const swipeSpringTx = React.useMemo(
    () => resolveToneTransition(TONE_SPRING_SNAPPY, motionMode),
    [motionMode]
  );
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const rowRef = React.useRef<HTMLDivElement | null>(null);
  const thresholdHapticRef = React.useRef(false);
  const [uncontrolledOpenedSide, setUncontrolledOpenedSide] = React.useState<
    "left" | "right" | null
  >(null);
  const openedSide =
    controlledOpenedSide !== undefined ? controlledOpenedSide : uncontrolledOpenedSide;
  const setOpenedSide = React.useCallback(
    (next: "left" | "right" | null) => {
      if (controlledOpenedSide === undefined) {
        setUncontrolledOpenedSide(next);
      }
      onOpenedSideChange?.(next);
    },
    [controlledOpenedSide, onOpenedSideChange]
  );
  const [isDragging, setIsDragging] = React.useState(false);
  const x = useMotionValue(0);
  const trailingOpacity = useTransform(x, (v) => {
    const logical = v * dirSign;
    if (logical >= -1) return 0;
    if (logical <= -12) return 1;
    return (-logical - 1) / 11;
  });
  const leadingOpacity = useTransform(x, (v) => {
    const logical = v * dirSign;
    if (logical <= 1) return 0;
    if (logical >= 12) return 1;
    return (logical - 1) / 11;
  });
  const rightWidth = Math.max(0, actions.length * actionWidth);
  const leftWidth = Math.max(0, leadingActions.length * actionWidth);
  const hasAnyActions = rightWidth > 0 || leftWidth > 0;
  const opened = openedSide !== null;

  const setRowOpenedSide = React.useCallback(
    (next: "left" | "right" | null) => {
      if (next === "right" && (disabled || rightWidth === 0)) return;
      if (next === "left" && (disabled || leftWidth === 0)) return;
      setOpenedSide(next);
      if (next !== null) notifyToneSwipeRowOpen(rowId);
    },
    [disabled, rightWidth, leftWidth, rowId, setOpenedSide]
  );

  const openedSideRef = React.useRef(openedSide);
  openedSideRef.current = openedSide;

  React.useEffect(() => {
    const onSiblingOpen: ToneSwipeRowListener = (openedRowId) => {
      if (openedRowId !== rowId && openedSideRef.current !== null) {
        setOpenedSide(null);
      }
    };
    toneSwipeRowBus.add(onSiblingOpen);
    return () => {
      toneSwipeRowBus.delete(onSiblingOpen);
    };
  }, [rowId, setOpenedSide]);

  React.useEffect(() => {
    if (!opened) return;
    const handleOutsidePointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpenedSide(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenedSide(null);
      }
    };
    document.addEventListener("pointerdown", handleOutsidePointerDown);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", handleOutsidePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [opened, setOpenedSide]);

  const handleRowKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled || !hasAnyActions) return;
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
    const openTrailingKey = isRtl ? "ArrowRight" : "ArrowLeft";
    const openLeadingKey = isRtl ? "ArrowLeft" : "ArrowRight";
    if (e.key === openTrailingKey) {
      if (openedSide === "left") {
        e.preventDefault();
        setRowOpenedSide(null);
        rowRef.current?.focus();
      } else if (openedSide === null && rightWidth > 0) {
        e.preventDefault();
        setRowOpenedSide("right");
      }
    } else if (e.key === openLeadingKey) {
      if (openedSide === "right") {
        e.preventDefault();
        setRowOpenedSide(null);
        rowRef.current?.focus();
      } else if (openedSide === null && leftWidth > 0) {
        e.preventDefault();
        setRowOpenedSide("left");
      }
    } else if (e.key === "Escape" && opened) {
      e.preventDefault();
      setRowOpenedSide(null);
      rowRef.current?.focus();
    }
  };

  const actionColors: Record<NonNullable<ToneSwipeAction["tone"]>, { bg: string; fg: string }> = {
    neutral: { bg: "var(--tone-bg-muted)", fg: "var(--tone-ink)" },
    accent: { bg: "var(--tone-primary)", fg: "var(--tone-ink-on-primary)" },
    destructive: { bg: "var(--tone-danger-solid)", fg: "var(--tone-ink-on-danger)" },
  };

  const targetX =
    (openedSide === "right" ? -rightWidth : openedSide === "left" ? leftWidth : 0) * dirSign;

  React.useEffect(() => {
    const controls = animate(x, targetX, swipeSpringTx);
    return () => {
      controls.stop();
    };
  }, [x, targetX, swipeSpringTx]);

  const snapToSide = React.useCallback(
    (next: "left" | "right" | null) => {
      const resolvedNext =
        next === "right" && (disabled || rightWidth === 0)
          ? null
          : next === "left" && (disabled || leftWidth === 0)
            ? null
            : next;
      const nextX =
        (resolvedNext === "right" ? -rightWidth : resolvedNext === "left" ? leftWidth : 0) *
        dirSign;
      setRowOpenedSide(resolvedNext);
      void animate(x, nextX, swipeSpringTx);
    },
    [dirSign, disabled, leftWidth, rightWidth, setRowOpenedSide, swipeSpringTx, x]
  );

  return (
    <div
      ref={containerRef}
      onKeyDown={handleRowKeyDown}
      className={toneCn(
        "relative overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
        className
      )}
    >
      {/* Draggable Foreground Row (First in DOM so keyboard Tab flows cleanly into revealed actions) */}
      <motion.div
        ref={rowRef}
        role={hasAnyActions ? "group" : undefined}
        aria-roledescription={hasAnyActions ? "swipeable row" : undefined}
        tabIndex={disabled || !hasAnyActions ? undefined : 0}
        drag={disabled || !hasAnyActions ? false : "x"}
        dragDirectionLock
        dragConstraints={
          isRtl ? { left: -leftWidth, right: rightWidth } : { left: -rightWidth, right: leftWidth }
        }
        dragElastic={0.1}
        style={{ x, backgroundColor: "var(--tone-bg-surface)" }}
        onDragStart={() => {
          thresholdHapticRef.current = false;
          setIsDragging(true);
        }}
        onDrag={(_, info) => {
          if (!hasAnyActions) return;
          const logicalOffset = info.offset.x * dirSign;
          const crossed =
            openedSide === null
              ? (rightWidth > 0 && logicalOffset <= -rightWidth * 0.42) ||
                (leftWidth > 0 && logicalOffset >= leftWidth * 0.42)
              : openedSide === "right"
                ? logicalOffset >= rightWidth * 0.25
                : logicalOffset <= -leftWidth * 0.25;
          if (crossed && !thresholdHapticRef.current) {
            thresholdHapticRef.current = true;
            triggerToneHaptic("impact-medium");
          } else if (!crossed && thresholdHapticRef.current) {
            thresholdHapticRef.current = false;
          }
        }}
        onDragEnd={(_, info) => {
          setIsDragging(false);
          const logicalOffset = info.offset.x * dirSign;
          const logicalVelocity = info.velocity.x * dirSign;
          const projected = logicalOffset + logicalVelocity * 0.12;
          if (openedSide === null) {
            if (rightWidth > 0 && (projected < -rightWidth * 0.42 || logicalVelocity < -280)) {
              if (!thresholdHapticRef.current) triggerToneHaptic("impact-medium");
              snapToSide("right");
            } else if (leftWidth > 0 && (projected > leftWidth * 0.42 || logicalVelocity > 280)) {
              if (!thresholdHapticRef.current) triggerToneHaptic("impact-medium");
              snapToSide("left");
            } else {
              snapToSide(null);
            }
          } else if (openedSide === "right") {
            if (projected > rightWidth * 0.25 || logicalVelocity > 240) {
              if (!thresholdHapticRef.current) triggerToneHaptic("impact-medium");
              snapToSide(
                leftWidth > 0 && -rightWidth + projected > leftWidth * 0.42 ? "left" : null
              );
            } else {
              snapToSide("right");
            }
          } else {
            if (projected < -leftWidth * 0.25 || logicalVelocity < -240) {
              if (!thresholdHapticRef.current) triggerToneHaptic("impact-medium");
              snapToSide(
                rightWidth > 0 && leftWidth + projected < -rightWidth * 0.42 ? "right" : null
              );
            } else {
              snapToSide("left");
            }
          }
          thresholdHapticRef.current = false;
        }}
        onClick={() => {
          if (opened) snapToSide(null);
        }}
        className={toneCn(
          "tone-focus tone-tap-highlight-none relative z-10 w-full touch-pan-y",
          isDragging && "select-none"
        )}
      >
        {children}
      </motion.div>

      {/* Revealed Leading (Left) Actions */}
      {leftWidth > 0 && (
        <motion.div
          aria-hidden={openedSide !== "left"}
          style={{ width: leftWidth, opacity: openedSide === "left" ? 1 : leadingOpacity }}
          className={`absolute inset-y-px start-px z-0 flex items-stretch overflow-hidden rounded-s-[calc(var(--tone-radius-xl)-1px)] ${
            openedSide === "left" ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          {leadingActions.map((action) => {
            const tone = actionColors[action.tone ?? "accent"];
            return (
              <button
                key={action.id}
                type="button"
                tabIndex={openedSide === "left" ? 0 : -1}
                onClick={() => {
                  setRowOpenedSide(null);
                  action.onClick();
                }}
                style={{
                  width: actionWidth,
                  backgroundColor: tone.bg,
                  color: tone.fg,
                  fontSize: "var(--tone-text-sm)",
                }}
                className="tone-focus tone-pressable tone-press-icon tone-tap-highlight-none flex min-h-[44px] shrink-0 cursor-pointer flex-col items-center justify-center gap-1 px-2 font-medium hover:opacity-95"
              >
                {action.icon && <span className="shrink-0">{action.icon}</span>}
                <span className="truncate">{action.label}</span>
              </button>
            );
          })}
        </motion.div>
      )}

      {/* Revealed Trailing (Right) Actions */}
      {rightWidth > 0 && (
        <motion.div
          aria-hidden={openedSide !== "right"}
          style={{ width: rightWidth, opacity: openedSide === "right" ? 1 : trailingOpacity }}
          className={`absolute inset-y-px end-px z-0 flex items-stretch overflow-hidden rounded-e-[calc(var(--tone-radius-xl)-1px)] ${
            openedSide === "right" ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          {actions.map((action) => {
            const tone = actionColors[action.tone ?? "neutral"];
            return (
              <button
                key={action.id}
                type="button"
                tabIndex={openedSide === "right" ? 0 : -1}
                onClick={() => {
                  setRowOpenedSide(null);
                  action.onClick();
                }}
                style={{
                  width: actionWidth,
                  backgroundColor: tone.bg,
                  color: tone.fg,
                  fontSize: "var(--tone-text-sm)",
                }}
                className="tone-focus tone-pressable tone-press-icon tone-tap-highlight-none flex min-h-[44px] shrink-0 cursor-pointer flex-col items-center justify-center gap-1 px-2 font-medium hover:opacity-95"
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
  /** Also respond to desktop mouse drag (default `false` so mouse text selection is never hijacked) */
  allowMouse?: boolean;
  /** Render a permanently visible refresh button in addition to keyboard focus-revealed fallback. */
  showRefreshButton?: boolean;
  pullingLabel?: string;
  releaseLabel?: string;
  refreshingLabel?: string;
  refreshButtonLabel?: string;
  locale?: ToneLocale;
  className?: string;
  children: React.ReactNode;
}

export function TonePullRefresh({
  onRefresh,
  threshold = 64,
  maxPull = 104,
  disabled = false,
  allowMouse = false,
  showRefreshButton = false,
  pullingLabel,
  releaseLabel,
  refreshingLabel,
  refreshButtonLabel,
  locale,
  className = "",
  children,
}: TonePullRefreshProps) {
  const contextLocale = useToneLocale();
  const isZh = (locale ?? contextLocale) === "zh" || (locale ?? contextLocale) === "zh-tw";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const pullSpringTx = resolveToneTransition(TONE_SPRING_GENTLE, motionMode);
  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const startYRef = React.useRef<number | null>(null);
  const activePointerRef = React.useRef<number | null>(null);
  const capturedRef = React.useRef(false);
  const draggingRef = React.useRef(false);
  const thresholdHapticRef = React.useRef(false);
  const pullYRef = React.useRef(0);
  const mountedRef = React.useRef(true);
  const onRefreshRef = React.useRef(onRefresh);
  onRefreshRef.current = onRefresh;

  const pullYMotion = useMotionValue(0);
  const indicatorY = useTransform(pullYMotion, (v) => v - 48);
  const indicatorOpacity = useTransform(pullYMotion, (v) =>
    Math.min(1, (v / Math.max(1, Math.min(threshold, 48))) * 1.25)
  );
  const iconRotate = useTransform(pullYMotion, (v) =>
    reduced ? 0 : Math.round(Math.min(1, v / Math.max(1, threshold)) * 180)
  );

  const [dragging, setDragging] = React.useState(false);
  const [readyToRelease, setReadyToRelease] = React.useState(false);
  const [refreshing, setRefreshing] = React.useState(false);

  React.useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const labelPull = pullingLabel ?? (isZh ? "下拉刷新" : "Pull to refresh");
  const labelRelease = releaseLabel ?? (isZh ? "松手刷新" : "Release to refresh");
  const labelLoading = refreshingLabel ?? (isZh ? "刷新中" : "Refreshing");
  const labelRefreshBtn = refreshButtonLabel ?? (isZh ? "刷新内容" : "Refresh content");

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
    setReadyToRelease(false);
  }, [releaseCapture]);

  const triggerRefresh = React.useCallback(async () => {
    if (disabled || refreshing) return;
    setRefreshing(true);
    pullYRef.current = 48;
    void animate(pullYMotion, 48, pullSpringTx);
    try {
      await onRefreshRef.current();
    } finally {
      if (mountedRef.current) {
        setRefreshing(false);
        pullYRef.current = 0;
        void animate(pullYMotion, 0, pullSpringTx);
      }
    }
  }, [disabled, pullSpringTx, pullYMotion, refreshing]);

  const finishPull = React.useCallback(
    async (pointerId: number) => {
      if (activePointerRef.current !== pointerId) return;
      const wasDragging = draggingRef.current;
      const reached = wasDragging && pullYRef.current >= threshold;
      const alreadyHapticed = thresholdHapticRef.current;
      resetTracking();

      if (!reached) {
        pullYRef.current = 0;
        void animate(pullYMotion, 0, pullSpringTx);
        return;
      }

      if (!alreadyHapticed) triggerToneHaptic("impact-light");
      await triggerRefresh();
    },
    [pullSpringTx, pullYMotion, resetTracking, threshold, triggerRefresh]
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
        pullYMotion.set(0);
        setReadyToRelease(false);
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
      setReadyToRelease(true);
      triggerToneHaptic("impact-light");
    } else if (damped < threshold && thresholdHapticRef.current) {
      thresholdHapticRef.current = false;
      setReadyToRelease(false);
    }
    pullYRef.current = damped;
    pullYMotion.set(damped);
  };

  const statusText = refreshing ? labelLoading : readyToRelease ? labelRelease : labelPull;

  return (
    <div
      ref={scrollRef}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        if (!allowMouse && e.pointerType !== "touch" && e.pointerType !== "pen") return;
        startPull(e.clientY, e.pointerId);
      }}
      onPointerMove={(e) => movePull(e.clientY, e.pointerId)}
      onPointerUp={(e) => {
        void finishPull(e.pointerId);
      }}
      onPointerCancel={(e) => {
        void finishPull(e.pointerId);
      }}
      className={toneCn(
        "tone-overscroll-contain tone-scrollbar relative overflow-y-auto",
        dragging && "select-none",
        className
      )}
    >
      {/* Keyboard / screen-reader accessible alternative trigger (WCAG 2.5.1 & 2.5.7) */}
      <button
        type="button"
        disabled={disabled || refreshing}
        onClick={() => void triggerRefresh()}
        data-tone-glass-surface="true"
        data-tone-glass-radius="pill"
        className={toneCn(
          "tone-glass-floating tone-corner-capsule tone-focus tone-pressable tone-touch-target inline-flex items-center gap-1.5 rounded-[var(--tone-radius-pill)] border px-3 py-1.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]",
          showRefreshButton
            ? "mx-auto my-2 flex cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            : "sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-1/2 focus:z-20 focus:-translate-x-1/2"
        )}
      >
        <RefreshCw
          size={13}
          strokeWidth={TONE_ICON_STROKE}
          absoluteStrokeWidth
          aria-hidden="true"
        />
        <span>{refreshing ? labelLoading : labelRefreshBtn}</span>
      </button>

      {/* Pull Indicator (MotionValue-driven GPU translateY; zero React re-renders during drag) */}
      <motion.div
        aria-live="polite"
        style={{ y: indicatorY }}
        className="pointer-events-none absolute inset-x-0 top-0 z-10 flex h-12 w-full items-center justify-center"
      >
        <motion.div
          data-tone-glass-surface="true"
          data-tone-glass-radius="pill"
          style={{
            opacity: refreshing ? 1 : indicatorOpacity,
            fontSize: "var(--tone-text-sm)",
          }}
          className="tone-glass-floating tone-corner-capsule inline-flex items-center gap-2 rounded-[var(--tone-radius-pill)] border px-3 py-1.5 text-[var(--tone-ink)]"
        >
          <span
            key={refreshing ? "loading" : "idle"}
            className="tone-swap-in inline-flex items-center justify-center"
          >
            {refreshing ? (
              <ToneSpinner size="sm" className="text-[var(--tone-ink)]" />
            ) : (
              <motion.span
                style={{ rotate: iconRotate }}
                className="inline-flex items-center justify-center"
              >
                <RefreshCw
                  size={14}
                  strokeWidth={TONE_ICON_STROKE}
                  absoluteStrokeWidth
                  className="text-[var(--tone-ink-secondary)]"
                />
              </motion.span>
            )}
          </span>
          <span className="font-medium">{statusText}</span>
        </motion.div>
      </motion.div>

      <motion.div style={{ y: pullYMotion }} className="min-w-0">
        {children}
      </motion.div>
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
  locale?: ToneLocale;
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
  const isZh = (locale ?? contextLocale) === "zh" || (locale ?? contextLocale) === "zh-tw";
  const { insideGlass } = useToneGlassContext();

  return (
    <div
      data-window-focused={focused ? "true" : "false"}
      data-tauri-drag-region=""
      data-tone-surface={insideGlass ? "solid" : undefined}
      data-tone-glass-surface={!insideGlass ? "true" : undefined}
      data-tone-glass-edge="bar"
      style={{
        height: "var(--tone-titlebar-h)",
        color: "var(--tone-ink)",
        ...DESKTOP_DRAG_REGION_STYLE,
      }}
      className={toneCn(
        "tone-glass-bar flex w-full select-none items-center justify-between gap-3 border-b px-3",
        focused ? "opacity-100" : "opacity-75",
        className
      )}
    >
      <ToneGlassSurfaceProvider tier="bar">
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
                className="flex shrink-0 items-center gap-2 ps-1"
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
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="hidden truncate text-[var(--tone-ink-muted)] sm:inline"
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
            style={{ fontSize: "var(--tone-text-sm)", ...DESKTOP_NO_DRAG_STYLE }}
            className="tone-focus tone-pressable flex h-[26px] w-full max-w-[300px] min-w-[120px] flex-1 cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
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
              <ToneKbd variant="plain" className="hidden shrink-0 sm:inline-flex">
                {searchShortcut}
              </ToneKbd>
            )}
          </button>
        )}

        {/* Right: Tools + Optional Windows Controls */}
        <div style={DESKTOP_NO_DRAG_STYLE} className="flex shrink-0 items-center gap-1.5">
          {right}
          {platform === "windows" && (
            <div className="ms-1 flex items-center border-s border-[var(--tone-border-subtle)] ps-1.5 text-[var(--tone-ink-muted)]">
              <button
                type="button"
                onClick={onMinimize}
                aria-label={isZh ? "最小化" : "Minimize"}
                className="tone-focus tone-pressable tone-press-icon flex h-6 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <Minus size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
              <button
                type="button"
                onClick={onMaximize}
                aria-label={isZh ? "最大化" : "Maximize"}
                className="tone-focus tone-pressable tone-press-icon flex h-6 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <Square size={10} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label={isZh ? "关闭" : "Close"}
                className="tone-focus tone-pressable tone-press-icon flex h-6 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] hover:bg-[var(--tone-danger-solid)] hover:text-[var(--tone-ink-on-danger)]"
              >
                <X size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
              </button>
            </div>
          )}
        </div>
      </ToneGlassSurfaceProvider>
    </div>
  );
}

/* --- 5.7 ToneFloatingDock (Floating Overlay Glass Capsule Dock) --- */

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
  /** Optional controlled open state for the morphing search capsule. */
  searchOpen?: boolean;
  /** Called when the user opens or closes the search capsule. */
  onSearchOpenChange?: (open: boolean) => void;
  searchValue?: string;
  onSearchChange?: (val: string) => void;
  searchPlaceholder?: string;
  showLabels?: boolean;
  trailingAction?: React.ReactNode;
  ariaLabel?: string;
  locale?: ToneLocale;
  className?: string;
}

export function ToneFloatingDock({
  items,
  activeId,
  onChange,
  searchable = false,
  searchOpen: controlledSearchOpen,
  onSearchOpenChange,
  searchValue,
  onSearchChange,
  searchPlaceholder,
  showLabels = true,
  trailingAction,
  ariaLabel,
  locale,
  className = "",
}: ToneFloatingDockProps) {
  const dockId = React.useId();
  const contextLocale = useToneLocale();
  const isZh = (locale ?? contextLocale) === "zh" || (locale ?? contextLocale) === "zh-tw";
  const resolvedSearchPlaceholder = searchPlaceholder ?? (isZh ? "搜索..." : "Search...");
  const resolvedAriaLabel = ariaLabel ?? (isZh ? "悬浮导航栏" : "Floating navigation dock");
  const resolvedCloseSearchLabel = isZh ? "关闭搜索" : "Close search";
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const dockSpringTx = resolveToneTransition(TONE_SPRING_SNAPPY, motionMode);
  const dockGentleTx = resolveToneTransition(TONE_SPRING_GENTLE, motionMode);
  const dockFadeTx = resolveToneTransition(TONE_EXIT_TRANSITION, motionMode);
  const [uncontrolledSearchOpen, setUncontrolledSearchOpen] = React.useState(false);
  const searchOpen =
    controlledSearchOpen !== undefined ? controlledSearchOpen : uncontrolledSearchOpen;
  const focusSearchOnOpenRef = React.useRef(false);
  const setSearchOpen = React.useCallback(
    (next: boolean, shouldFocus = false) => {
      focusSearchOnOpenRef.current = next && shouldFocus;
      if (controlledSearchOpen === undefined) {
        setUncontrolledSearchOpen(next);
      }
      onSearchOpenChange?.(next);
    },
    [controlledSearchOpen, onSearchOpenChange]
  );
  const [internalQuery, setInternalQuery] = React.useState("");
  const [hoveredId, setHoveredId] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const listRef = React.useRef<HTMLDivElement | null>(null);
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const triggerBloomRef = React.useRef<() => void>(() => {});

  const query = searchValue ?? internalQuery;
  const setQuery = (next: string) => {
    if (searchValue === undefined) setInternalQuery(next);
    onSearchChange?.(next);
  };

  React.useEffect(() => {
    if (searchOpen && focusSearchOnOpenRef.current) {
      focusSearchOnOpenRef.current = false;
      const id = window.requestAnimationFrame(() => inputRef.current?.focus());
      return () => window.cancelAnimationFrame(id);
    }
  }, [searchOpen]);

  const selectItem = React.useCallback(
    (id: string, withBloom = true) => {
      if (id === activeId) return;
      triggerToneHaptic("selection");
      if (withBloom) triggerBloomRef.current();
      onChange(id);
    },
    [activeId, onChange]
  );

  const scrubItems = React.useMemo(
    () => items.map((item) => ({ value: item.id, disabled: item.disabled })),
    [items]
  );

  const scrub = useTonePillScrub<string>({
    items: scrubItems,
    activeValue: activeId,
    enabled: !reduced,
    hostRef: listRef,
    itemRefs: tabRefs,
    onSelect: (nextId) => selectItem(nextId, false),
    glintSelector: ".tone-glass-pill-active",
    thresholdPx: 5,
    glideBloomMs: 260,
    glideReleaseMs: 180,
    scaleMode: "velocity",
  });
  triggerBloomRef.current = scrub.triggerGlideBloom;

  const activeLocale = locale ?? contextLocale;
  const isRtl = resolveToneLocaleDirection(activeLocale) === "rtl";

  const handleTabListKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const enabledIndices = items
      .map((item, idx) => (item.disabled ? -1 : idx))
      .filter((idx) => idx >= 0);
    if (enabledIndices.length === 0) return;

    const currentIdx = items.findIndex((item) => item.id === activeId);
    const currentPos = Math.max(0, enabledIndices.indexOf(currentIdx));
    let targetIdx: number | null = null;
    const forwardKey = isRtl ? "ArrowLeft" : "ArrowRight";
    const backwardKey = isRtl ? "ArrowRight" : "ArrowLeft";

    if (e.key === forwardKey) {
      targetIdx = enabledIndices[(currentPos + 1) % enabledIndices.length];
    } else if (e.key === backwardKey) {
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

  const dockContent = (
    <LayoutGroup id={dockId}>
      <div
        className={toneCn(
          "relative z-[var(--tone-z-dock)] inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 sm:gap-2",
          className
        )}
      >
        <nav
          data-tone-glass-host=""
          data-tone-glass-surface="true"
          data-tone-glass-gliding={!reduced && scrub.gliding ? "true" : undefined}
          aria-label={resolvedAriaLabel}
          className="tone-glass-floating relative inline-flex max-w-full items-center gap-1 overflow-visible rounded-[var(--tone-radius-pill)] border p-1.5 select-none"
        >
          <ToneGlassSurfaceProvider tier="floating">
            <div
              ref={listRef}
              role="tablist"
              onKeyDown={handleTabListKeyDown}
              onPointerMove={(e) => {
                if (e.pointerType === "mouse") scrub.updateGlint(e.clientX, e.clientY, "0.85");
              }}
              onPointerLeave={() => {
                setHoveredId(null);
                scrub.clearGlint();
              }}
              className="relative z-10 flex touch-pan-y items-center gap-0.5"
            >
              {scrub.isScrubbing && (
                <span
                  ref={scrub.scrubPillRef}
                  data-gliding="true"
                  aria-hidden="true"
                  style={scrub.initialScrubStyle}
                  className="tone-glass-pill-active pointer-events-none absolute inset-y-0 left-0 z-30 rounded-[var(--tone-radius-pill)]"
                />
              )}
              {items.map((item, idx) => {
                const active = item.id === activeId;
                const hovered =
                  hoveredId === item.id && !active && !item.disabled && !scrub.isScrubbing;
                const isFocusable = active || (!hasActiveTab && idx === firstEnabledIdx);
                const tabButton = (
                  <button
                    key={showLabels ? item.id : undefined}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={!showLabels ? item.label : undefined}
                    tabIndex={item.disabled ? -1 : isFocusable ? 0 : -1}
                    disabled={item.disabled}
                    onMouseEnter={() => {
                      if (!item.disabled) setHoveredId(item.id);
                    }}
                    onPointerDown={(e) => {
                      if (item.disabled || reduced) return;
                      scrub.startScrub(e, e.currentTarget);
                    }}
                    onClick={() => {
                      if (scrub.shouldSuppressClick()) return;
                      selectItem(item.id);
                    }}
                    className={`tone-focus tone-pressable tone-press-icon tone-touch-target tone-tap-highlight-none relative inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-[var(--tone-radius-pill)] py-1.5 disabled:cursor-not-allowed disabled:opacity-40 ${
                      showLabels
                        ? "min-w-[44px] px-3"
                        : "min-w-[38px] px-1.5 sm:min-w-[44px] sm:px-3"
                    }`}
                    style={{
                      color: active ? "var(--tone-ink)" : "var(--tone-ink-secondary)",
                      fontSize: "var(--tone-text-sm)",
                    }}
                  >
                    {hovered && (
                      <motion.span
                        layoutId={`${dockId}-hover`}
                        layoutDependency={hoveredId}
                        transition={dockSpringTx}
                        className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-hover)]"
                      />
                    )}
                    {active && !scrub.isScrubbing && (
                      <motion.span
                        layoutId={`${dockId}-lens`}
                        layoutDependency={activeId}
                        animate={
                          !reduced && scrub.gliding
                            ? { scaleX: 1.09, scaleY: 1.15 }
                            : { scaleX: 1, scaleY: 1 }
                        }
                        transition={dockSpringTx}
                        data-gliding={!reduced && scrub.gliding ? "true" : undefined}
                        aria-hidden="true"
                        className="tone-glass-pill-active pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)]"
                      />
                    )}
                    <span className="relative z-20 flex shrink-0 items-center justify-center">
                      {item.icon}
                      {item.badge === true && (
                        <span
                          className="absolute -end-1 -top-0.5 h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: "var(--tone-accent)" }}
                          aria-hidden="true"
                        />
                      )}
                      {typeof item.badge === "number" && item.badge > 0 && (
                        <span
                          style={{
                            backgroundColor: "var(--tone-accent-solid)",
                            color: "var(--tone-ink-on-accent)",
                            fontSize: "var(--tone-text-xs)",
                          }}
                          className="tone-tabular absolute -end-2 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-[var(--tone-radius-pill)] px-1 leading-none font-semibold"
                        >
                          {item.badge > 99 ? "99+" : item.badge}
                        </span>
                      )}
                    </span>
                    {showLabels && (
                      <span
                        className={`relative z-20 whitespace-nowrap ${active ? "font-semibold" : "font-medium"}`}
                      >
                        {item.label}
                      </span>
                    )}
                  </button>
                );

                if (!showLabels) {
                  return (
                    <ToneTooltip key={item.id} content={item.label} side="top">
                      {tabButton}
                    </ToneTooltip>
                  );
                }
                return tabButton;
              })}
            </div>
          </ToneGlassSurfaceProvider>
        </nav>

        {/* Separate Morphing Search Capsule (Compositor-Safe Expansion + Sibling Glide) */}
        {searchable && (
          <div
            data-tone-glass-host=""
            data-tone-glass-surface="true"
            data-tone-glass-radius={searchOpen ? "pill" : undefined}
            className={toneCn(
              "tone-glass-floating relative inline-flex max-w-full items-center overflow-visible border p-1.5",
              searchOpen
                ? "min-h-[56px] rounded-[var(--tone-radius-pill)]"
                : "h-14 w-14 justify-center rounded-full"
            )}
          >
            <ToneGlassSurfaceProvider tier="floating">
              <div
                className={toneCn(
                  "relative z-10 flex max-w-full items-center overflow-hidden",
                  searchOpen
                    ? "h-11 w-[220px] rounded-[var(--tone-radius-pill)]"
                    : "h-11 w-11 rounded-full"
                )}
              >
                <button
                  type="button"
                  aria-label={resolvedSearchPlaceholder}
                  aria-expanded={searchOpen}
                  onClick={() => {
                    if (!searchOpen) {
                      setSearchOpen(true, true);
                    } else {
                      inputRef.current?.focus();
                    }
                  }}
                  className={toneCn(
                    "tone-focus tone-pressable tone-press-icon inline-flex shrink-0 cursor-pointer items-center justify-center text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]",
                    searchOpen
                      ? "h-11 w-[34px] rounded-[var(--tone-radius-pill)]"
                      : "h-11 w-11 rounded-full"
                  )}
                >
                  <Search
                    size={16}
                    strokeWidth={TONE_ICON_STROKE}
                    absoluteStrokeWidth
                    className={
                      searchOpen
                        ? "text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)]"
                        : "text-[var(--tone-ink)] transition-colors duration-[var(--tone-dur-micro)]"
                    }
                  />
                </button>

                <AnimatePresence initial={false}>
                  {searchOpen && (
                    <motion.div
                      key="dock-search-fields"
                      initial={reduced ? { opacity: 0 } : { opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={
                        reduced
                          ? { opacity: 0, transition: dockFadeTx }
                          : { opacity: 0, x: -6, transition: dockFadeTx }
                      }
                      transition={dockGentleTx}
                      className="flex min-w-[186px] flex-1 items-center gap-1 pe-0.5"
                    >
                      <input
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => {
                          if (isImeComposing(e)) return;
                          if (e.key === "Escape") {
                            setQuery("");
                            setSearchOpen(false);
                          }
                        }}
                        placeholder={resolvedSearchPlaceholder}
                        className="tone-input-focus w-full min-w-0 bg-transparent text-[16px] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)] sm:text-[length:var(--tone-text-caption)]"
                      />
                      <button
                        type="button"
                        aria-label={resolvedCloseSearchLabel}
                        onClick={() => {
                          setQuery("");
                          setSearchOpen(false);
                        }}
                        className="tone-focus tone-pressable tone-press-icon inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                      >
                        <X size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ToneGlassSurfaceProvider>
          </div>
        )}

        {trailingAction}
      </div>
    </LayoutGroup>
  );

  return !showLabels ? <ToneTooltipProvider>{dockContent}</ToneTooltipProvider> : dockContent;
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
  /** Optional desktop sidebar slot (e.g. `<ToneSidebarNav />`). On `< 768px`, automatically degrades to a left `ToneSheet` drawer unless `mobileSidebarDrawer={false}`. */
  sidebar?: React.ReactNode;
  /** Optional desktop sidebar header slot */
  sidebarHeader?: React.ReactNode;
  /** Optional desktop sidebar footer slot */
  sidebarFooter?: React.ReactNode;
  /** Desktop sidebar width in px (default 240; 64 when `sidebarCollapsed`) */
  sidebarWidth?: number;
  /** Render desktop sidebar in compact icon-rail width */
  sidebarCollapsed?: boolean;
  /** Automatically expose a mobile left drawer (`ToneSheet`) for the sidebar on `< 768px` (default `true`). */
  mobileSidebarDrawer?: boolean;
  /** Optional controlled open state for the mobile sidebar drawer */
  mobileSidebarOpen?: boolean;
  /** Optional change handler for the mobile sidebar drawer */
  onMobileSidebarOpenChange?: (open: boolean) => void;
  /** Optional title for the mobile sidebar drawer sheet */
  mobileSidebarTitle?: string;
  /** Optional right-hand inspector / detail panel slot (desktop `lg:flex`, mobile right `ToneSheet`) */
  inspector?: React.ReactNode;
  /** Optional heading rendered inside the inspector header */
  inspectorTitle?: string;
  /** Desktop inspector width in px (default `300`) */
  inspectorWidth?: number;
  /** Optional controlled open state for the inspector panel (defaults to `true` on desktop, toggleable on mobile) */
  inspectorOpen?: boolean;
  /** Optional close handler for the inspector panel */
  onInspectorClose?: () => void;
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
  /** Optional explicit id for `<main>` landmark (used by built-in Skip-to-Content link) */
  mainId?: string;
  /** Semantic element rendered for the main content well (default `"main"`; pass `"div"` in embedded previews) */
  mainAs?: "main" | "div";
  /** Main content container max-width constraint (default `"xl"` via `--tone-container-xl`) */
  maxWidth?: "sm" | "md" | "lg" | "xl" | "full";
  /** Apply default page padding tokens to the main content well (default `true`) */
  padded?: boolean;
  /** Force mobile or desktop viewport mode (useful for embedded previews) */
  forceMobile?: boolean;
  /** Use an internal scrollable flex container instead of full-page `min-h-dvh` */
  contained?: boolean;
  /** Attach Spatial Navigation View Transition anchor classes (`.tone-vt-persist-header`, `.tone-vt-persist-sidebar`, `.tone-vt-main`); defaults to `!contained` */
  viewTransition?: boolean;
  locale?: ToneLocale;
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
  mobileSidebarDrawer = true,
  mobileSidebarOpen: controlledMobileSidebarOpen,
  onMobileSidebarOpenChange,
  mobileSidebarTitle,
  inspector,
  inspectorTitle,
  inspectorWidth = 300,
  inspectorOpen: controlledInspectorOpen,
  onInspectorClose,
  header,
  mobileTitle,
  mobileSubtitle,
  mobileHeaderLeft,
  mobileHeaderRight,
  onMobileBack,
  mobileTabs,
  activeMobileTabId,
  onMobileTabChange,
  mainId: mainIdProp,
  mainAs = "main",
  maxWidth = "xl",
  padded = true,
  forceMobile,
  contained = false,
  viewTransition,
  locale: localeProp,
  className = "",
  mainClassName = "",
  children,
}: ToneAppShellProps) {
  const autoMainId = React.useId();
  const resolvedMainId = mainIdProp ?? `tone-main-${autoMainId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh" || locale === "zh-tw";
  const isMobileViewport = useToneIsMobile(TONE_BREAKPOINTS.md);
  const isCompactInspectorViewport = useToneIsMobile(TONE_BREAKPOINTS.lg);
  const isMobile = forceMobile ?? isMobileViewport;
  const useSheetInspector =
    forceMobile === true || (forceMobile !== false && isCompactInspectorViewport);
  const enableViewTransition = viewTransition ?? !contained;
  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const [internalSidebarOpen, setInternalSidebarOpen] = React.useState(false);
  const [internalMobileInspectorOpen, setInternalMobileInspectorOpen] = React.useState(false);

  const isSidebarDrawerControlled = controlledMobileSidebarOpen !== undefined;
  const sidebarDrawerOpen = isSidebarDrawerControlled
    ? controlledMobileSidebarOpen
    : internalSidebarOpen;
  const setSidebarDrawerOpen = React.useCallback(
    (next: boolean) => {
      if (!isSidebarDrawerControlled) setInternalSidebarOpen(next);
      onMobileSidebarOpenChange?.(next);
    },
    [isSidebarDrawerControlled, onMobileSidebarOpenChange]
  );

  const hasSidebar = Boolean(sidebar || sidebarHeader || sidebarFooter);
  const hasInspector = Boolean(inspector);
  const enableMobileSidebarDrawer = hasSidebar && mobileSidebarDrawer && forceMobile !== false;
  const hasMobileTabs = Boolean(mobileTabs && mobileTabs.length > 0 && onMobileTabChange);
  const resolvedSidebarW = sidebarCollapsed ? 64 : sidebarWidth;
  const showDesktopSidebar = hasSidebar && forceMobile !== true;
  const showMobileBar = hasMobileTabs && forceMobile !== false;
  const showDesktopInspectorSlot = hasInspector && !useSheetInspector;
  const desktopInspectorExpanded = showDesktopInspectorSlot && (controlledInspectorOpen ?? true);

  const mobileInspectorOpen =
    controlledInspectorOpen !== undefined
      ? controlledInspectorOpen && useSheetInspector
      : internalMobileInspectorOpen;
  const closeMobileInspector = React.useCallback(() => {
    if (controlledInspectorOpen === undefined) {
      setInternalMobileInspectorOpen(false);
    }
    onInspectorClose?.();
  }, [controlledInspectorOpen, onInspectorClose]);

  const mobileMenuTrigger = enableMobileSidebarDrawer ? (
    <button
      type="button"
      aria-label={isZh ? "打开导航菜单" : "Open navigation menu"}
      aria-expanded={sidebarDrawerOpen}
      onClick={() => setSidebarDrawerOpen(true)}
      className="tone-focus tone-tap-highlight-none tone-pressable tone-press-icon inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
    >
      <Menu size={18} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
    </button>
  ) : null;

  const sheetInspectorTrigger =
    hasInspector && useSheetInspector ? (
      <button
        type="button"
        aria-label={inspectorTitle ?? (isZh ? "打开检查器面板" : "Open inspector panel")}
        aria-expanded={mobileInspectorOpen}
        onClick={() => {
          if (controlledInspectorOpen === undefined) {
            setInternalMobileInspectorOpen(true);
          } else if (onInspectorClose && mobileInspectorOpen) {
            onInspectorClose();
          }
        }}
        className={toneCn(
          "tone-focus tone-tap-highlight-none tone-pressable tone-press-icon inline-flex h-11 min-w-[44px] cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
          controlledInspectorOpen !== undefined && !onInspectorClose && "hidden"
        )}
      >
        <PanelRight size={17} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
      </button>
    ) : null;

  const vtHeaderClass = enableViewTransition ? "tone-vt-persist-header" : "";

  const desktopHeaderNode =
    header || sheetInspectorTrigger ? (
      <ToneScrollHeader
        scrollTargetRef={contained ? scrollRef : undefined}
        progressiveBlur
        borderedAtRest
        className={vtHeaderClass}
      >
        <div
          className={[
            "flex min-h-12 w-full min-w-0 items-center justify-between gap-2 py-1.5",
            sheetInspectorTrigger ? "ps-4 pe-2 sm:ps-5" : "px-4 sm:px-5",
          ].join(" ")}
        >
          <div className="min-w-0 flex-1">{header}</div>
          {sheetInspectorTrigger}
        </div>
      </ToneScrollHeader>
    ) : null;

  const resolvedMobileHeaderLeft =
    mobileHeaderLeft !== undefined
      ? mobileHeaderLeft
      : onMobileBack
        ? undefined
        : mobileMenuTrigger;
  const resolvedMobileHeaderRight =
    mobileHeaderRight !== undefined ? mobileHeaderRight : sheetInspectorTrigger;

  const mobileHeaderNode =
    mobileTitle !== undefined ? (
      <ToneMobileHeader
        title={mobileTitle}
        subtitle={mobileSubtitle}
        left={resolvedMobileHeaderLeft}
        right={resolvedMobileHeaderRight}
        onBack={onMobileBack}
        sticky
        safeTop={!contained}
        persistViewTransition={enableViewTransition}
        locale={locale}
      />
    ) : enableMobileSidebarDrawer || sheetInspectorTrigger ? (
      <ToneScrollHeader
        scrollTargetRef={contained ? scrollRef : undefined}
        progressiveBlur
        borderedAtRest
        className={vtHeaderClass}
      >
        <div
          className={[
            "flex min-h-12 w-full min-w-0 items-center justify-between gap-2 py-1",
            mobileMenuTrigger ? "ps-2" : "ps-4",
            sheetInspectorTrigger ? "pe-2" : "pe-4",
          ].join(" ")}
        >
          {mobileMenuTrigger}
          <div className="min-w-0 flex-1">{header}</div>
          {sheetInspectorTrigger}
        </div>
      </ToneScrollHeader>
    ) : (
      desktopHeaderNode
    );

  const activeHeaderNode = isMobile ? mobileHeaderNode : desktopHeaderNode;
  const MainTag = mainAs;

  return (
    <div
      data-tone-viewport={isMobile ? "mobile" : "desktop"}
      style={{
        backgroundColor: "var(--tone-bg)",
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
      }}
      className={toneCn(
        "flex w-full min-w-0 overflow-x-clip",
        contained ? "relative h-full overflow-hidden" : "min-h-dvh",
        className
      )}
    >
      {/* Accessible Skip-to-Content Landmark Link */}
      <a
        href={`#${resolvedMainId}`}
        className="tone-focus sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[var(--tone-z-toast)] focus:rounded-[var(--tone-radius-md)] focus:bg-[var(--tone-primary)] focus:px-3 focus:py-1.5 focus:text-[length:var(--tone-text-sm)] focus:font-medium focus:text-[var(--tone-ink-on-primary)] focus:shadow-[var(--tone-shadow-md)]"
      >
        {isZh ? "跳至主内容" : "Skip to main content"}
      </a>

      {showDesktopSidebar && (
        <aside
          style={{
            width: resolvedSidebarW,
            backgroundColor: "var(--tone-bg-surface)",
          }}
          className={toneCn(
            forceMobile === false ? "flex" : "hidden md:flex",
            contained ? "h-full" : "sticky top-0 h-dvh",
            enableViewTransition ? "tone-vt-persist-sidebar" : "",
            "z-[var(--tone-z-sticky)] shrink-0 flex-col overflow-x-clip border-e border-[var(--tone-rail)] transition-[width] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-spring-snappy)] motion-reduce:transition-none [[data-tone-motion=instant]_&]:transition-none"
          )}
        >
          {sidebarHeader && (
            <div className="flex min-h-12 shrink-0 items-center border-b border-[var(--tone-border-subtle)] px-4 py-1.5">
              <div className="min-w-0 flex-1">{sidebarHeader}</div>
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
        className={toneCn(
          "tone-scrollbar relative flex min-w-0 flex-1 flex-col",
          contained ? "min-h-0 overflow-y-auto" : "min-h-dvh"
        )}
      >
        {activeHeaderNode}

        <MainTag
          id={resolvedMainId}
          tabIndex={-1}
          style={{
            maxWidth: maxWidth === "full" ? undefined : SHELL_CONTAINER_VARS[maxWidth],
            paddingLeft: padded
              ? contained
                ? "var(--tone-page-px)"
                : "max(var(--tone-page-px), var(--tone-safe-left))"
              : undefined,
            paddingRight: padded
              ? contained
                ? "var(--tone-page-px)"
                : "max(var(--tone-page-px), var(--tone-safe-right))"
              : undefined,
            paddingTop: padded ? "var(--tone-space-6)" : undefined,
          }}
          className={toneCn(
            "tone-container @container mx-auto w-full min-w-0 flex-1 outline-none focus-visible:shadow-[var(--tone-shadow-focus)]",
            enableViewTransition ? "tone-vt-main" : "",
            padded
              ? showMobileBar
                ? forceMobile === true
                  ? "pb-[calc(var(--tone-mobile-tabbar-h)+var(--tone-safe-bottom)+1.5rem)]"
                  : "pb-[calc(var(--tone-mobile-tabbar-h)+var(--tone-safe-bottom)+1.5rem)] md:pb-[var(--tone-space-6)]"
                : "pb-[var(--tone-space-6)]"
              : showMobileBar
                ? forceMobile === true
                  ? "pb-[calc(var(--tone-mobile-tabbar-h)+var(--tone-safe-bottom)+0.75rem)]"
                  : "pb-[calc(var(--tone-mobile-tabbar-h)+var(--tone-safe-bottom)+0.75rem)] md:pb-0"
                : "",
            mainClassName
          )}
        >
          {children}
        </MainTag>

        {showMobileBar && mobileTabs && onMobileTabChange && (
          <ToneBottomTabBar
            items={mobileTabs}
            activeId={activeMobileTabId ?? mobileTabs[0]?.id ?? ""}
            onChange={onMobileTabChange}
            position={contained ? "sticky" : "fixed"}
            persistViewTransition={enableViewTransition}
            locale={locale}
            className={forceMobile === true ? "" : "md:hidden"}
          />
        )}
      </div>

      {/* Optional Right Inspector Panel (Desktop) with smooth width/opacity transition */}
      {showDesktopInspectorSlot && (
        <aside
          aria-label={inspectorTitle ?? (isZh ? "检查器" : "Inspector")}
          aria-hidden={!desktopInspectorExpanded || undefined}
          inert={!desktopInspectorExpanded || undefined}
          data-open={desktopInspectorExpanded ? "true" : "false"}
          style={{
            width: desktopInspectorExpanded ? inspectorWidth : 0,
            backgroundColor: "var(--tone-bg-surface)",
          }}
          className={toneCn(
            forceMobile === false ? "flex" : "hidden lg:flex",
            contained ? "h-full" : "sticky top-0 h-dvh",
            "z-[var(--tone-z-sticky)] shrink-0 flex-col overflow-hidden transition-[width,opacity] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)] motion-reduce:transition-none [[data-tone-motion=instant]_&]:transition-none",
            desktopInspectorExpanded
              ? "border-s border-[var(--tone-rail)] opacity-100"
              : "pointer-events-none border-s-0 opacity-0"
          )}
        >
          <div style={{ width: inspectorWidth }} className="flex h-full min-h-0 flex-col">
            {(inspectorTitle || onInspectorClose) && (
              <div className="flex min-h-12 shrink-0 items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-4 py-1.5">
                <span className="truncate text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]">
                  {inspectorTitle}
                </span>
                {onInspectorClose && (
                  <button
                    type="button"
                    aria-label={isZh ? "关闭检查器" : "Close inspector"}
                    onClick={onInspectorClose}
                    className="tone-focus tone-touch-target tone-pressable tone-press-icon inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    <X size={14} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                  </button>
                )}
              </div>
            )}
            <div
              style={{ padding: "var(--tone-space-4)" }}
              className="tone-scrollbar min-h-0 flex-1 overflow-y-auto"
            >
              {inspector}
            </div>
          </div>
        </aside>
      )}

      {/* Mobile Sidebar Left Sheet Fallback */}
      {enableMobileSidebarDrawer && (
        <ToneSheet
          open={sidebarDrawerOpen}
          onClose={() => setSidebarDrawerOpen(false)}
          side="left"
          title={mobileSidebarTitle}
          contained={contained}
          locale={locale}
        >
          <div className="flex h-full flex-col gap-3">
            {sidebarHeader && (
              <div className="shrink-0 border-b border-[var(--tone-border-subtle)] pb-3">
                {sidebarHeader}
              </div>
            )}
            <div className="min-h-0 flex-1">{sidebar}</div>
            {sidebarFooter && (
              <div className="shrink-0 border-t border-[var(--tone-border-subtle)] pt-3">
                {sidebarFooter}
              </div>
            )}
          </div>
        </ToneSheet>
      )}

      {/* Compact (< 1024px) Inspector Right Sheet Fallback */}
      {hasInspector && useSheetInspector && (
        <ToneSheet
          open={mobileInspectorOpen}
          onClose={closeMobileInspector}
          side="right"
          title={inspectorTitle}
          contained={contained}
          locale={locale}
        >
          {inspector}
        </ToneSheet>
      )}
    </div>
  );
}

/* --- 6.2 TonePageHeader --- */

export interface TonePageHeaderProps {
  /** Optional breadcrumb navigation (e.g. `<ToneBreadcrumb items={...} />`) */
  breadcrumb?: React.ReactNode;
  /** Primary page heading styled with `.tone-display-heading` */
  title: React.ReactNode;
  /** Semantic heading level for the title (default `"h1"`; pass `"h2"` or `"h3"` in embedded previews) */
  headingAs?: "h1" | "h2" | "h3";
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
  headingAs = "h1",
  status,
  meta,
  actions,
  bordered = true,
  className = "",
}: TonePageHeaderProps) {
  const HeadingTag = headingAs;
  return (
    <div
      style={{
        gap: "var(--tone-space-2)",
        paddingBottom: bordered ? "var(--tone-space-5)" : undefined,
      }}
      className={toneCn(
        "flex flex-col",
        bordered && "border-b border-[var(--tone-border)]",
        className
      )}
    >
      {breadcrumb && <div className="min-w-0">{breadcrumb}</div>}

      <div
        style={{ gap: "var(--tone-space-3)" }}
        className="flex flex-col sm:flex-row sm:items-start sm:justify-between"
      >
        <div style={{ gap: "var(--tone-space-1)" }} className="flex min-w-0 flex-1 flex-col">
          <div style={{ gap: "var(--tone-gap-inline)" }} className="flex flex-wrap items-center">
            <HeadingTag
              style={{ fontSize: "var(--tone-text-2xl)" }}
              className="tone-display-heading min-w-0 text-[var(--tone-ink)]"
            >
              {title}
            </HeadingTag>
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
      className={toneCn(
        "grid grid-cols-1 gap-[var(--tone-space-4)] md:grid-cols-12 md:gap-[var(--tone-gap-section)]",
        bordered && "border-t border-[var(--tone-border)]",
        className
      )}
    >
      <div className="min-w-0 space-y-[var(--tone-space-1-5)] md:col-span-4">
        <div style={{ gap: "var(--tone-gap-inline)" }} className="flex flex-wrap items-center">
          <h2
            style={{ fontSize: "var(--tone-text-base)" }}
            className="font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
          >
            {title}
          </h2>
          {status && <span className="shrink-0">{status}</span>}
        </div>
        {hint && (
          <p
            style={{ fontSize: "var(--tone-text-caption)" }}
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
 * Tone UI v1.0 — Fluid Single-Surface Interactions
 *   ToneFluidTray, ToneDynamicPill, ToneSelectionToolbar
 * ========================================================================== */

const useFluidLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

const TRAY_CONCENTRIC_STYLE = {
  "--tone-parent-radius": "var(--tone-radius-xl)",
  "--tone-parent-pad": "12px",
  "--tone-radius-concentric":
    "min(var(--tone-radius-xl), max(calc(var(--tone-radius-xl) - 12px * var(--tone-g2-scale, 1)), var(--tone-radius-sm)))",
} as React.CSSProperties;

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
  /** Pure CSS overlay glass floating chrome or pure neutral solid card (default `"glass"` for floating, opaque card for `"inline"`) */
  surface?: ToneFluidTraySurface;
  /** Floating bottom tray (default), centered modal tray, or in-flow inline morphing surface */
  placement?: ToneFluidTrayPlacement;
  /** Maximum tray width in px (default 420 for floating placements) */
  maxWidth?: number;
  /** Show top-right close button when `onOpenChange` is supplied (default `true` for floating) */
  showClose?: boolean;
  /** Close when clicking backdrop in floating placements (default `true`) */
  closeOnBackdrop?: boolean;
  /** Allow dismissing floating tray via swipe-down, Escape, backdrop, or close button (default `true`) */
  dismissible?: boolean;
  locale?: ToneLocale;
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
  dismissible = true,
  locale,
  className = "",
  contentClassName = "",
  children,
}: ToneFluidTrayProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const isRtl = resolveToneLocaleDirection(activeLocale) === "rtl";
  const dirSign = isRtl ? -1 : 1;
  const mode = useToneMotionMode();
  const reduced = mode !== "normal";
  const glassCtx = useToneGlassContext();
  const insideGlass = glassCtx.insideGlass;

  const isFloating = placement !== "inline";
  const effectiveSurface: ToneFluidTraySurface = insideGlass || !isFloating ? "solid" : surface;
  const canDismiss = dismissible && Boolean(onOpenChange);
  const shouldShowClose = showClose ?? (isFloating && canDismiss);
  const showDragHandle = placement === "bottom" && canDismiss;
  const canSwipeDismiss = showDragHandle && !reduced;

  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const [portalActive, setPortalActive] = React.useState(open);

  if (open && !portalActive) {
    setPortalActive(true);
  }

  const backSeqRef = React.useRef(0);
  const [dirState, setDirState] = React.useState<{
    key: string;
    dir: 1 | -1;
    consumedBackSeq: number;
  }>({
    key: viewKey,
    dir: 1,
    consumedBackSeq: 0,
  });
  if (dirState.key !== viewKey) {
    const nextDir: 1 | -1 = backSeqRef.current > dirState.consumedBackSeq ? -1 : 1;
    setDirState({ key: viewKey, dir: nextDir, consumedBackSeq: backSeqRef.current });
  }
  const activeDir = dirState.dir;

  const prevViewKeyEffectRef = React.useRef(viewKey);
  React.useEffect(() => {
    if (prevViewKeyEffectRef.current !== viewKey) {
      prevViewKeyEffectRef.current = viewKey;
      if (open) {
        triggerToneHaptic("selection");
        triggerToneSound("pop");
      }
    }
  }, [viewKey, open]);

  const handleBack = React.useCallback(() => {
    backSeqRef.current += 1;
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    onBack?.();
  }, [onBack]);

  const handleClose = React.useCallback(() => {
    if (!dismissible) return;
    triggerToneSound("tick");
    onOpenChange?.(false);
  }, [dismissible, onOpenChange]);

  const stack = useDialogA11y(open && isFloating, panelRef, handleClose, {
    lockScroll: true,
    restoreFocus: true,
    closeOnEscape: canDismiss,
  });

  const hasHeader = Boolean(title || subtitle || onBack || shouldShowClose);

  const nextGlassTier = effectiveSurface === "glass" ? "floating" : glassCtx.tier;
  const viewExitTransition = resolveToneTransition(TONE_PAGE_EXIT_TRANSITION, mode);
  const viewEnterTransition = resolveToneTransition(TONE_ENTER_TRANSITION, mode);
  const trayFluidTransition = resolveToneTransition(TONE_SPRING_FLUID, mode);
  const trayExitTransition = resolveToneTransition(TONE_EXIT_TRANSITION, mode);
  const backdropTransition = resolveToneTransition(TONE_ENTER_TRANSITION, mode);

  const viewVariants = React.useMemo(
    () => ({
      enter: (dir: 1 | -1) => (reduced ? { opacity: 0 } : { opacity: 0, x: dir * 14 * dirSign }),
      center: { opacity: 1, x: 0 },
      exit: (dir: 1 | -1) =>
        reduced
          ? { opacity: 0, transition: viewExitTransition }
          : {
              opacity: 0,
              x: dir * -12 * dirSign,
              transition: viewExitTransition,
            },
    }),
    [dirSign, reduced, viewExitTransition]
  );

  const innerBody = (
    <ToneGlassSurfaceProvider tier={nextGlassTier}>
      <motion.div layout={reduced ? false : "position"} className="overflow-hidden">
        <div className={toneCn("p-5", showDragHandle && "pt-2.5", contentClassName)}>
          {showDragHandle && (
            <div
              aria-hidden="true"
              className="group mb-3 flex touch-none justify-center py-1 select-none"
            >
              <span
                style={{
                  width: "var(--tone-sheet-handle-w, 36px)",
                  height: "var(--tone-sheet-handle-h, 4px)",
                }}
                className="tone-drawer-handle rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)] transition-[background-color] duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] group-hover:bg-[var(--tone-ink-faint)] motion-reduce:transition-none"
              />
            </div>
          )}
          {hasHeader && (
            <div className="mb-4 flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2">
                {onBack && (
                  <button
                    type="button"
                    onClick={handleBack}
                    aria-label={backLabel ?? (isZh ? "返回" : "Back")}
                    className="tone-focus tone-touch-target tone-pressable tone-press-icon tone-nudge-host inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    <ChevronLeft
                      size={15}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      data-tone-nudge="start"
                      className="tone-nudge tone-rtl-flip"
                    />
                  </button>
                )}
                {(title || subtitle) && (
                  <div className="min-w-0">
                    {title && (
                      <h3
                        style={{ fontSize: "var(--tone-text-base)" }}
                        className="truncate font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
                      >
                        {title}
                      </h3>
                    )}
                    {subtitle && (
                      <p
                        style={{ fontSize: "var(--tone-text-caption)" }}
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
                  className="tone-focus tone-touch-target tone-pressable tone-press-icon inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                >
                  <X size={15} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                </button>
              )}
            </div>
          )}

          <div className="relative">
            <AnimatePresence mode="popLayout" initial={false} custom={activeDir}>
              <motion.div
                key={viewKey}
                custom={activeDir}
                variants={viewVariants}
                initial={mode === "instant" ? false : "enter"}
                animate="center"
                exit="exit"
                transition={viewEnterTransition}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </ToneGlassSurfaceProvider>
  );

  const surfaceShell =
    effectiveSurface === "glass" ? (
      <ToneGlass
        tier="floating"
        rounded="xl"
        style={TRAY_CONCENTRIC_STYLE}
        className={toneCn("w-full", className)}
      >
        <div className="overflow-hidden rounded-[var(--tone-radius-xl)]">{innerBody}</div>
      </ToneGlass>
    ) : (
      <div
        data-tone-surface="solid"
        style={TRAY_CONCENTRIC_STYLE}
        className={toneCn(
          "tone-card w-full overflow-hidden rounded-[var(--tone-radius-xl)] shadow-[var(--tone-shadow-lg)]",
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
            initial={
              mode === "instant"
                ? false
                : reduced
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.98, y: 6 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              reduced
                ? { opacity: 0, transition: trayExitTransition }
                : {
                    opacity: 0,
                    scale: 0.98,
                    y: 6,
                    transition: trayExitTransition,
                  }
            }
            transition={trayFluidTransition}
            className="w-full"
          >
            {surfaceShell}
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  if (!open && !portalActive) return null;

  return (
    <TonePortal viewport>
      <AnimatePresence onExitComplete={() => setPortalActive(false)}>
        {open && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={
              typeof title === "string" ? title : isZh ? "流体操作托盘" : "Fluid action tray"
            }
            style={{ zIndex: stack.zIndex }}
            className={toneCn(
              "fixed inset-0 flex justify-center px-4",
              placement === "center"
                ? "items-center"
                : "items-end pb-[max(16px,env(safe-area-inset-bottom))]"
            )}
          >
            <motion.div
              aria-hidden="true"
              initial={mode === "instant" ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: viewExitTransition }}
              transition={backdropTransition}
              onClick={() => {
                if (closeOnBackdrop && canDismiss) handleClose();
              }}
              className="fixed inset-0 bg-[var(--tone-scrim)]"
            />
            <motion.div
              ref={panelRef}
              tabIndex={-1}
              style={{ maxWidth }}
              drag={canSwipeDismiss ? "y" : false}
              dragConstraints={canSwipeDismiss ? { top: 0 } : undefined}
              dragElastic={canSwipeDismiss ? { top: 0.05, bottom: 0.45 } : undefined}
              dragSnapToOrigin={canSwipeDismiss}
              onDragEnd={
                canSwipeDismiss
                  ? (_event, info) => {
                      if (info.offset.y > 90 || info.velocity.y > 400) {
                        triggerToneHaptic("impact-light");
                        handleClose();
                      }
                    }
                  : undefined
              }
              initial={
                mode === "instant"
                  ? false
                  : reduced
                    ? { opacity: 0 }
                    : placement === "center"
                      ? { opacity: 0, scale: 0.96, y: 8 }
                      : { opacity: 0, y: 24, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reduced
                  ? { opacity: 0, transition: trayExitTransition }
                  : placement === "center"
                    ? {
                        opacity: 0,
                        scale: 0.96,
                        y: 6,
                        transition: trayExitTransition,
                      }
                    : {
                        opacity: 0,
                        y: 20,
                        scale: 0.98,
                        transition: trayExitTransition,
                      }
              }
              transition={trayFluidTransition}
              className="relative z-10 w-full outline-none focus-visible:shadow-[var(--tone-shadow-focus)]"
            >
              {surfaceShell}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </TonePortal>
  );
}

/* --- 2. ToneDynamicPill (Dynamic Island-style Morphing Overlay Glass Capsule) --- */

export type ToneDynamicPillStatus = "idle" | "loading" | "success" | "error";
export type ToneDynamicPillPosition = "top" | "bottom" | "inline";

export interface ToneDynamicPillQueueItem {
  id: string;
  status: ToneDynamicPillStatus;
  label: React.ReactNode;
  detail?: React.ReactNode;
  progress?: number;
  expandedContent?: React.ReactNode;
  action?: React.ReactNode;
}

export interface ToneDynamicPillProps {
  /** Operational state reflected by the leading glyph and micro-acoustic cue */
  status: ToneDynamicPillStatus;
  /** Compact primary label shown in the capsule bar */
  label: React.ReactNode;
  /** Optional concise secondary metadata or metric shown inline or in expanded view */
  detail?: React.ReactNode;
  /** Optional custom icon for `idle` status */
  icon?: React.ReactNode;
  /** Optional multi-task queue; displays task counter, prev/next switchers, and full list when expanded */
  queue?: ReadonlyArray<ToneDynamicPillQueueItem>;
  /** Controlled active queue item id */
  activeQueueId?: string;
  /** Called when the user switches the active item in `queue` */
  onActiveQueueChange?: (id: string) => void;
  /** Optional progress percentage (0–100) rendered as a 2px hairline indicator */
  progress?: number;
  /** Auto-dismiss delay in ms when `status` is `"success"` or `"idle"` and neither expanded nor hovered */
  autoDismissMs?: number;
  /** Called when auto-dismiss triggers */
  onDismiss?: () => void;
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
  locale?: ToneLocale;
  className?: string;
}

function renderPillStatusGlyph(
  status: ToneDynamicPillStatus,
  icon?: React.ReactNode,
  compact = false
) {
  if (status === "loading") {
    return <ToneSpinner size={compact ? "xs" : "sm"} className="text-[var(--tone-accent-ink)]" />;
  }
  if (status === "success") {
    return (
      <span
        className={toneCn(
          "inline-flex items-center justify-center rounded-full bg-[var(--tone-success-soft)] text-[var(--tone-success-ink)]",
          compact ? "h-4 w-4" : "h-4.5 w-4.5"
        )}
      >
        <Check size={compact ? 10 : 11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
      </span>
    );
  }
  if (status === "error") {
    return (
      <span
        className={toneCn(
          "inline-flex items-center justify-center rounded-full bg-[var(--tone-danger-soft)] text-[var(--tone-danger-ink)]",
          compact ? "h-4 w-4" : "h-4.5 w-4.5"
        )}
      >
        <AlertCircle size={compact ? 10 : 12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
      </span>
    );
  }
  if (icon) {
    return <span className="text-[var(--tone-ink-secondary)]">{icon}</span>;
  }
  return <span className="h-2 w-2 rounded-full bg-[var(--tone-ink-muted)]" />;
}

export function ToneDynamicPill({
  status,
  label,
  detail,
  icon,
  queue,
  activeQueueId: controlledQueueId,
  onActiveQueueChange,
  progress,
  autoDismissMs,
  onDismiss,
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
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const isRtl = resolveToneLocaleDirection(activeLocale) === "rtl";
  const mode = useToneMotionMode();
  const reduced = mode !== "normal";
  const pillSnappyTransition = resolveToneTransition(TONE_SPRING_SNAPPY, mode);
  const pillMorphTransition = resolveToneTransition(
    {
      ...TONE_SPRING_GENTLE,
      opacity: { duration: TONE_DURATIONS.control, ease: TONE_EASE_OUT },
    },
    mode
  );
  const pillExitTransition = resolveToneTransition(TONE_EXIT_TRANSITION, mode);
  const pillProgressTransition = resolveToneTransition(
    { duration: TONE_DURATIONS.surface, ease: TONE_EASE_OUT },
    mode
  );

  const [uncontrolledExpanded, setUncontrolledExpanded] = React.useState(defaultExpanded);
  const [uncontrolledQueueIndex, setUncontrolledQueueIndex] = React.useState(0);
  const [isHovered, setIsHovered] = React.useState(false);
  const [dismissed, setDismissed] = React.useState(false);

  const hasQueue = Boolean(queue && queue.length > 0);
  const queueLength = queue?.length ?? 0;

  const activeQueueIndex = React.useMemo(() => {
    if (!queue || queue.length === 0) return -1;
    if (controlledQueueId !== undefined) {
      const idx = queue.findIndex((item) => item.id === controlledQueueId);
      return idx >= 0 ? idx : 0;
    }
    return Math.max(0, Math.min(queue.length - 1, uncontrolledQueueIndex));
  }, [queue, controlledQueueId, uncontrolledQueueIndex]);

  const activeItem = activeQueueIndex >= 0 && queue ? queue[activeQueueIndex] : null;

  const effectiveStatus = activeItem ? activeItem.status : status;
  const effectiveLabel = activeItem ? activeItem.label : label;
  const effectiveDetail = activeItem ? activeItem.detail : detail;
  const effectiveProgress = activeItem ? activeItem.progress : progress;
  const effectiveExpandedContent = activeItem ? activeItem.expandedContent : expandedContent;
  const effectiveAction = activeItem ? activeItem.action : action;

  const clampedProgress = React.useMemo(() => {
    if (effectiveProgress === undefined || !Number.isFinite(effectiveProgress)) return null;
    return Math.max(0, Math.min(100, Math.round(effectiveProgress)));
  }, [effectiveProgress]);

  const isExpanded = controlledExpanded ?? uncontrolledExpanded;
  const canExpand = Boolean(effectiveExpandedContent || effectiveDetail || queueLength > 1);

  const setExpanded = React.useCallback(
    (next: boolean) => {
      if (controlledExpanded === undefined) {
        setUncontrolledExpanded(next);
      }
      onExpandedChange?.(next);
    },
    [controlledExpanded, onExpandedChange]
  );

  const selectQueueIndex = React.useCallback(
    (nextIndex: number) => {
      if (!queue || queue.length === 0) return;
      const wrapped = ((nextIndex % queue.length) + queue.length) % queue.length;
      if (controlledQueueId === undefined) {
        setUncontrolledQueueIndex(wrapped);
      }
      const nextItem = queue[wrapped];
      if (nextItem) {
        triggerToneHaptic("selection");
        triggerToneSound("tick");
        onActiveQueueChange?.(nextItem.id);
      }
    },
    [queue, controlledQueueId, onActiveQueueChange]
  );

  // Re-surface pill when state/task updates (avoid JSX ReactNode reference churn in deps)
  const primitiveLabelKey =
    typeof label === "string" || typeof label === "number" ? String(label) : "";
  const activeSignature = `${effectiveStatus}::${activeItem?.id ?? "single"}::${queueLength}::${primitiveLabelKey}`;
  React.useEffect(() => {
    setDismissed(false);
  }, [activeSignature, status]);

  const prevStatusRef = React.useRef<ToneDynamicPillStatus>(effectiveStatus);
  React.useEffect(() => {
    if (prevStatusRef.current === effectiveStatus) return;
    prevStatusRef.current = effectiveStatus;
    if (effectiveStatus === "loading") {
      triggerToneHaptic("selection");
      triggerToneSound("tick");
    } else if (effectiveStatus === "success") {
      triggerToneHaptic("success");
      triggerToneSound("confirm");
    } else if (effectiveStatus === "error") {
      triggerToneHaptic("error");
      triggerToneSound("error");
    } else {
      triggerToneSound("pop");
    }
  }, [effectiveStatus]);

  // Auto-dismiss countdown when success/idle, collapsed, and not hovered
  const onDismissRef = React.useRef(onDismiss);
  onDismissRef.current = onDismiss;

  React.useEffect(() => {
    if (dismissed) return;
    if (!autoDismissMs || autoDismissMs <= 0) return;
    if (effectiveStatus !== "success" && effectiveStatus !== "idle") return;
    if (isExpanded || isHovered) return;

    const timer = window.setTimeout(() => {
      setDismissed(true);
      onDismissRef.current?.();
    }, autoDismissMs);

    return () => window.clearTimeout(timer);
  }, [dismissed, autoDismissMs, effectiveStatus, isExpanded, isHovered]);

  const collapseExpanded = React.useCallback(() => {
    setExpanded(false);
  }, [setExpanded]);

  useModalStack(isExpanded && !dismissed, collapseExpanded, "floating");

  const statusGlyph = (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={effectiveStatus}
        initial={
          mode === "instant" ? false : reduced ? { opacity: 0 } : { opacity: 0, scale: 0.72 }
        }
        animate={{ opacity: 1, scale: 1 }}
        exit={
          reduced
            ? { opacity: 0, transition: pillExitTransition }
            : { opacity: 0, scale: 0.72, transition: pillExitTransition }
        }
        transition={pillSnappyTransition}
        className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
      >
        {renderPillStatusGlyph(effectiveStatus, activeItem ? undefined : icon)}
      </motion.span>
    </AnimatePresence>
  );

  const toggleExpand = () => {
    if (!canExpand) return;
    triggerToneHaptic("selection");
    triggerToneSound("pop");
    setExpanded(!isExpanded);
  };

  const progressColor =
    effectiveStatus === "error"
      ? "var(--tone-danger)"
      : effectiveStatus === "success"
        ? "var(--tone-success)"
        : "var(--tone-accent)";

  const pillNode = (
    <AnimatePresence initial={false}>
      {!dismissed && (
        <motion.div
          key="tone-dynamic-pill"
          initial={
            mode === "instant"
              ? false
              : reduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.94, y: position === "top" ? -6 : 6 }
          }
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          exit={
            reduced
              ? { opacity: 0, transition: pillExitTransition }
              : {
                  opacity: 0,
                  scale: 0.94,
                  y: position === "top" ? -6 : 6,
                  transition: pillExitTransition,
                }
          }
          transition={pillMorphTransition}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={toneCn(
            "inline-block max-w-full transition-[border-radius] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-out)]",
            isExpanded
              ? "w-[360px] rounded-[var(--tone-radius-xl)]"
              : "rounded-[var(--tone-radius-pill)]",
            className
          )}
        >
          <ToneGlass
            tier="floating"
            rounded={isExpanded ? "xl" : "pill"}
            interactive={!reduced}
            className="relative"
          >
            <div className="overflow-hidden rounded-[inherit]">
              <div role="status" aria-live="polite" className="flex items-center gap-2 px-4 py-2.5">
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
                    "tone-focus flex min-w-0 flex-1 items-center gap-2 text-start",
                    canExpand ? "cursor-pointer" : "cursor-default"
                  )}
                >
                  {statusGlyph}
                  <span
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="truncate font-medium tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
                  >
                    {effectiveLabel}
                  </span>
                  <AnimatePresence initial={false}>
                    {effectiveDetail && !isExpanded && (
                      <motion.span
                        key="collapsed-detail"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, transition: pillExitTransition }}
                        transition={pillSnappyTransition}
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="tone-tabular hidden overflow-hidden whitespace-nowrap text-[var(--tone-ink-muted)] sm:inline-block"
                      >
                        {effectiveDetail}
                      </motion.span>
                    )}
                    {clampedProgress !== null && !isExpanded && (
                      <motion.span
                        key="collapsed-progress"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, transition: pillExitTransition }}
                        transition={pillSnappyTransition}
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-sm)",
                        }}
                        className="tone-tabular shrink-0 overflow-hidden whitespace-nowrap text-[var(--tone-ink-muted)]"
                      >
                        {clampedProgress}%
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {canExpand && (
                    <span
                      data-state={isExpanded ? "open" : "closed"}
                      className="tone-chevron ms-auto inline-flex shrink-0 text-[var(--tone-ink-faint)]"
                    >
                      <ChevronDown size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </span>
                  )}
                </button>

                {hasQueue && queueLength > 1 && (
                  <div
                    className="flex shrink-0 items-center gap-1 border-s border-[var(--tone-border-subtle)] ps-1.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontSize: "var(--tone-text-sm)",
                      }}
                      className="tone-tabular inline-flex items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 font-medium text-[var(--tone-ink-secondary)]"
                    >
                      {activeQueueIndex + 1}/{queueLength}
                    </span>
                    <button
                      type="button"
                      onClick={() => selectQueueIndex(activeQueueIndex - 1)}
                      aria-label={isZh ? "上一个任务" : "Previous task"}
                      className="tone-focus tone-touch-target tone-pressable tone-press-icon inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                    >
                      <ChevronUp size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </button>
                    <button
                      type="button"
                      onClick={() => selectQueueIndex(activeQueueIndex + 1)}
                      aria-label={isZh ? "下一个任务" : "Next task"}
                      className="tone-focus tone-touch-target tone-pressable tone-press-icon inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                    >
                      <ChevronDown size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </button>
                  </div>
                )}

                {effectiveAction && (
                  <div className="shrink-0" onClick={(e) => e.stopPropagation()}>
                    {effectiveAction}
                  </div>
                )}
              </div>

              {/* 2px Hairline Progress Bar on Collapsed Capsule */}
              <AnimatePresence initial={false}>
                {clampedProgress !== null && !isExpanded && (
                  <motion.div
                    key="collapsed-hairline-progress"
                    aria-hidden="true"
                    initial={mode === "instant" ? false : { opacity: 0, scaleY: 0 }}
                    animate={{ opacity: 1, scaleY: 1 }}
                    exit={{ opacity: 0, scaleY: 0, transition: pillExitTransition }}
                    transition={pillSnappyTransition}
                    style={{ transformOrigin: "bottom center" }}
                    className="h-[2px] w-full overflow-hidden bg-[var(--tone-border-subtle)]"
                  >
                    <motion.div
                      initial={false}
                      animate={{ scaleX: clampedProgress / 100 }}
                      transition={pillProgressTransition}
                      style={{
                        backgroundColor: progressColor,
                        transformOrigin: isRtl ? "right center" : "left center",
                      }}
                      className="h-full w-full"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <ToneCollapse open={isExpanded && canExpand}>
                <div className="space-y-2.5 border-t border-[var(--tone-border-subtle)] px-4 pt-3 pb-3.5">
                  {(effectiveDetail || clampedProgress !== null) && (
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        {effectiveDetail && (
                          <div
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="tone-tabular truncate text-[var(--tone-ink-muted)]"
                          >
                            {effectiveDetail}
                          </div>
                        )}
                        {clampedProgress !== null && (
                          <span
                            style={{
                              fontFamily: "var(--tone-font-mono)",
                              fontSize: "var(--tone-text-sm)",
                            }}
                            className="tone-tabular ms-auto shrink-0 font-medium text-[var(--tone-ink-secondary)]"
                          >
                            {clampedProgress}%
                          </span>
                        )}
                      </div>
                      {clampedProgress !== null && (
                        <div
                          role="progressbar"
                          aria-valuenow={clampedProgress}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          className="h-[2px] w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-subtle)]"
                        >
                          <motion.div
                            initial={false}
                            animate={{ scaleX: clampedProgress / 100 }}
                            transition={pillProgressTransition}
                            style={{
                              backgroundColor: progressColor,
                              transformOrigin: isRtl ? "right center" : "left center",
                            }}
                            className="h-full w-full rounded-[var(--tone-radius-pill)]"
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {effectiveExpandedContent && (
                    <div
                      style={{ fontSize: "var(--tone-text-sm)" }}
                      className="text-[var(--tone-ink-secondary)]"
                    >
                      {effectiveExpandedContent}
                    </div>
                  )}

                  {hasQueue && queue && queue.length > 1 && (
                    <div className="space-y-1 border-t border-[var(--tone-border-subtle)] pt-2.5">
                      <div
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="font-medium text-[var(--tone-ink-muted)]"
                      >
                        {isZh ? `任务队列 (${queue.length})` : `Task Queue (${queue.length})`}
                      </div>
                      <div className="tone-scrollbar max-h-44 space-y-1 overflow-y-auto pe-0.5">
                        {queue.map((item, idx) => {
                          const isCurrent = idx === activeQueueIndex;
                          const itemPct =
                            item.progress !== undefined && Number.isFinite(item.progress)
                              ? Math.max(0, Math.min(100, Math.round(item.progress)))
                              : null;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => selectQueueIndex(idx)}
                              className={toneCn(
                                "tone-focus tone-pressable tone-press-card flex w-full cursor-pointer items-center gap-2 rounded-[var(--tone-radius-md)] border px-2 py-1.5 text-start",
                                isCurrent
                                  ? "border-[var(--tone-border)] bg-[var(--tone-bg-selected)]"
                                  : "border-transparent hover:bg-[var(--tone-bg-hover)]"
                              )}
                            >
                              <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center">
                                {renderPillStatusGlyph(item.status, undefined, true)}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span
                                  style={{ fontSize: "var(--tone-text-sm)" }}
                                  className="block truncate font-medium text-[var(--tone-ink)]"
                                >
                                  {item.label}
                                </span>
                                {item.detail && (
                                  <span
                                    style={{ fontSize: "var(--tone-text-sm)" }}
                                    className="tone-tabular block truncate text-[var(--tone-ink-muted)]"
                                  >
                                    {item.detail}
                                  </span>
                                )}
                              </span>
                              {itemPct !== null && (
                                <span
                                  style={{
                                    fontFamily: "var(--tone-font-mono)",
                                    fontSize: "var(--tone-text-sm)",
                                  }}
                                  className="tone-tabular shrink-0 text-[var(--tone-ink-muted)]"
                                >
                                  {itemPct}%
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </ToneCollapse>
            </div>
          </ToneGlass>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (position === "inline") {
    return pillNode;
  }

  return (
    <TonePortal viewport>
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
    </TonePortal>
  );
}

/* --- 3. ToneSelectionToolbar (Viewport-Clamped Overlay Glass Text Selection Bar) --- */

export interface ToneSelectionInlineInput {
  placeholder?: string;
  submitLabel?: string;
  onSubmit: (inputValue: string, selectedText: string) => void;
}

export interface ToneSelectionAction {
  id: string;
  label: string;
  icon?: React.ReactNode;
  shortcut?: string;
  dividerBefore?: boolean;
  destructive?: boolean;
  disabled?: boolean;
  onSelect?: (selectedText: string) => void;
  /** Optional inline input morph state (e.g. AI rewrite prompt or annotation note) */
  inlineInput?: ToneSelectionInlineInput;
}

export interface ToneSelectionToolbarProps {
  /** Optional external container ref to monitor; if omitted, wrap selectable content as `children` */
  containerRef?: React.RefObject<HTMLElement | null>;
  /** Action buttons rendered inside the floating overlay glass capsule */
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
  locale?: ToneLocale;
  className?: string;
  children?: React.ReactNode;
}

interface SelectionAnchorState {
  virtualElement: ToneVirtualElement;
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
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const mode = useToneMotionMode();
  const reduced = mode !== "normal";
  const toolbarSnappyTransition = resolveToneTransition(
    {
      ...TONE_SPRING_SNAPPY,
      opacity: { duration: TONE_DURATIONS.control, ease: TONE_EASE_OUT },
    },
    mode
  );
  const toolbarExitTransition = resolveToneTransition(TONE_EXIT_TRANSITION, mode);
  const toolbarInnerExitTransition = resolveToneTransition(
    { duration: TONE_DURATIONS.instant, ease: TONE_EASE_OUT },
    mode
  );

  const internalRef = React.useRef<HTMLDivElement | null>(null);
  const toolbarRef = React.useRef<HTMLDivElement | null>(null);
  const inlineInputRef = React.useRef<HTMLInputElement | null>(null);
  const composingRef = React.useRef(false);
  const [selectionAnchor, setSelectionAnchor] = React.useState<SelectionAnchorState | null>(null);
  const [portalActive, setPortalActive] = React.useState(false);
  const [activeInputAction, setActiveInputAction] = React.useState<ToneSelectionAction | null>(
    null
  );
  const [inputValue, setInputValue] = React.useState("");

  if (selectionAnchor && !portalActive) {
    setPortalActive(true);
  }

  const activeInputActionRef = React.useRef<ToneSelectionAction | null>(null);
  activeInputActionRef.current = activeInputAction;

  const isToolbarOpen = selectionAnchor !== null;
  const virtualFloating = useToneVirtualFloating(
    selectionAnchor?.virtualElement ?? null,
    isToolbarOpen && !disabled,
    {
      placement: "top",
      align: "center",
      offset,
      padding: 12,
    }
  );
  const resolvedPlacement: "top" | "bottom" =
    virtualFloating.actualPlacement === "bottom" ? "bottom" : "top";

  const computeSelection = React.useCallback(() => {
    // Keep floating capsule anchored while user is typing in the expanded inline input
    if (activeInputActionRef.current) return;

    if (disabled || typeof window === "undefined") {
      setSelectionAnchor(null);
      return;
    }
    const host = containerRef?.current ?? internalRef.current;
    if (!host) {
      setSelectionAnchor(null);
      return;
    }
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) {
      setSelectionAnchor(null);
      return;
    }

    const anchor = sel.anchorNode;
    const focus = sel.focusNode;
    if (!anchor || !focus || !host.contains(anchor) || !host.contains(focus)) {
      setSelectionAnchor(null);
      return;
    }

    const text = sel.toString().trim();
    if (text.length < minLength) {
      setSelectionAnchor(null);
      return;
    }

    const range = sel.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) {
      setSelectionAnchor(null);
      return;
    }

    const snapshotRect = DOMRect.fromRect({
      x: rect.x,
      y: rect.y,
      width: rect.width,
      height: rect.height,
    });
    const virtualElement: ToneVirtualElement = {
      getBoundingClientRect: () => snapshotRect,
      contextElement: host,
    };

    setSelectionAnchor({ virtualElement, text });
  }, [disabled, containerRef, minLength]);

  // Selection discovery listeners (only lightweight selection/pointer/key triggers while idle)
  React.useEffect(() => {
    if (disabled || typeof document === "undefined") {
      setSelectionAnchor(null);
      setActiveInputAction(null);
      setInputValue("");
      return;
    }

    let rafId = 0;
    const schedule = () => {
      if (activeInputActionRef.current) return;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeSelection);
    };

    document.addEventListener("selectionchange", schedule);
    document.addEventListener("mouseup", schedule);
    document.addEventListener("keyup", schedule);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("selectionchange", schedule);
      document.removeEventListener("mouseup", schedule);
      document.removeEventListener("keyup", schedule);
    };
  }, [disabled, computeSelection]);

  const handleToolbarEscape = React.useCallback(() => {
    if (activeInputActionRef.current) {
      triggerToneSound("tick");
      setActiveInputAction(null);
      setInputValue("");
    } else {
      setSelectionAnchor(null);
    }
  }, []);

  useModalStack(isToolbarOpen && !disabled, handleToolbarEscape, "floating");

  // Active viewport dismiss listener (reposition is handled by useToneVirtualFloating autoUpdate)
  React.useEffect(() => {
    if (disabled || !isToolbarOpen || typeof document === "undefined") return;

    const onPointerDownOutside = (e: Event) => {
      if (!activeInputActionRef.current) return;
      const target = e.target as Node | null;
      if (toolbarRef.current && target && toolbarRef.current.contains(target)) return;
      setActiveInputAction(null);
      setInputValue("");
      setSelectionAnchor(null);
    };

    document.addEventListener("pointerdown", onPointerDownOutside);
    return () => {
      document.removeEventListener("pointerdown", onPointerDownOutside);
    };
  }, [disabled, isToolbarOpen]);

  // Focus inline input once morphed open
  React.useEffect(() => {
    if (!activeInputAction) return;
    const rafId = requestAnimationFrame(() => {
      inlineInputRef.current?.focus();
    });
    return () => cancelAnimationFrame(rafId);
  }, [activeInputAction]);

  // Re-position once inline input changes toolbar width
  useFluidLayoutEffect(() => {
    if (!selectionAnchor) return;
    virtualFloating.update();
  }, [selectionAnchor, activeInputAction?.id]);

  const handleSubmitInlineInput = React.useCallback(() => {
    if (!activeInputAction?.inlineInput || !selectionAnchor) return;
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    triggerToneHaptic("success");
    triggerToneSound("confirm");
    activeInputAction.inlineInput.onSubmit(trimmed, selectionAnchor.text);
    activeInputAction.onSelect?.(selectionAnchor.text);
    onAction?.(activeInputAction.id, selectionAnchor.text);
    setActiveInputAction(null);
    setInputValue("");
    setSelectionAnchor(null);
    if (clearOnAction && typeof window !== "undefined") {
      window.getSelection()?.removeAllRanges();
    }
  }, [activeInputAction, selectionAnchor, inputValue, onAction, clearOnAction]);

  const floatingBar =
    selectionAnchor || portalActive ? (
      <TonePortal viewport>
        <AnimatePresence onExitComplete={() => setPortalActive(false)}>
          {selectionAnchor && (
            <motion.div
              ref={(node) => {
                toolbarRef.current = node;
                virtualFloating.floatingRef(node);
              }}
              role="toolbar"
              aria-label={isZh ? "文本选区快捷操作" : "Text selection actions"}
              style={virtualFloating.style}
              initial={
                mode === "instant"
                  ? false
                  : reduced
                    ? { opacity: 0 }
                    : { opacity: 0, y: resolvedPlacement === "top" ? 5 : -5, scale: 0.96 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reduced
                  ? { opacity: 0, transition: toolbarExitTransition }
                  : {
                      opacity: 0,
                      y: resolvedPlacement === "top" ? 4 : -4,
                      scale: 0.96,
                      transition: toolbarExitTransition,
                    }
              }
              transition={toolbarSnappyTransition}
              onMouseDown={(e) => {
                // Keep browser text selection alive until action fires, while allowing inline input focus
                const target = e.target as HTMLElement | null;
                if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) {
                  return;
                }
                e.preventDefault();
              }}
              className="z-[var(--tone-z-popover)]"
            >
              <ToneGlass
                tier="floating"
                interactive={!reduced}
                rounded="md"
                className="flex items-center gap-0.5 p-1"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {activeInputAction?.inlineInput ? (
                    <motion.div
                      key={`inline-input-${activeInputAction.id}`}
                      initial={
                        mode === "instant"
                          ? false
                          : reduced
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 0.96 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={
                        reduced
                          ? { opacity: 0, transition: toolbarInnerExitTransition }
                          : { opacity: 0, scale: 0.96, transition: toolbarInnerExitTransition }
                      }
                      transition={toolbarSnappyTransition}
                      className="flex items-center gap-1.5 pe-0.5"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          triggerToneSound("tick");
                          setActiveInputAction(null);
                          setInputValue("");
                        }}
                        aria-label={isZh ? "返回操作条" : "Back to actions"}
                        className="tone-focus tone-touch-target tone-pressable tone-press-icon tone-nudge-host inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                      >
                        <ArrowLeft
                          size={13}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                          data-tone-nudge="start"
                          className="tone-nudge tone-rtl-flip"
                        />
                      </button>

                      {activeInputAction.icon && (
                        <span className="shrink-0 text-[var(--tone-accent-ink)]">
                          {activeInputAction.icon}
                        </span>
                      )}

                      <input
                        ref={inlineInputRef}
                        type="text"
                        value={inputValue}
                        onCompositionStart={() => {
                          composingRef.current = true;
                        }}
                        onCompositionEnd={() => {
                          composingRef.current = false;
                        }}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => {
                          if (isImeComposing(e) || composingRef.current) return;
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleSubmitInlineInput();
                          } else if (e.key === "Escape") {
                            e.preventDefault();
                            e.stopPropagation();
                            triggerToneSound("tick");
                            setActiveInputAction(null);
                            setInputValue("");
                          }
                        }}
                        placeholder={
                          activeInputAction.inlineInput.placeholder ?? `${activeInputAction.label}…`
                        }
                        className="tone-input-focus h-7 w-[min(200px,calc(100vw-130px))] bg-transparent px-1 text-[16px] text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-faint)] focus:outline-none sm:w-[240px] sm:text-[length:var(--tone-text-sm)]"
                      />

                      <ToneButton
                        type="button"
                        variant="primary"
                        size="sm"
                        disabled={!inputValue.trim()}
                        onClick={handleSubmitInlineInput}
                        className="h-7 shrink-0 gap-1 px-2.5 whitespace-nowrap"
                      >
                        <span>
                          {activeInputAction.inlineInput.submitLabel ?? (isZh ? "发送" : "Apply")}
                        </span>
                        <CornerDownLeft
                          size={11}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                        />
                      </ToneButton>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="selection-actions"
                      initial={
                        mode === "instant"
                          ? false
                          : reduced
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 0.97 }
                      }
                      animate={{ opacity: 1, scale: 1 }}
                      exit={
                        reduced
                          ? { opacity: 0, transition: toolbarInnerExitTransition }
                          : { opacity: 0, scale: 0.97, transition: toolbarInnerExitTransition }
                      }
                      transition={toolbarSnappyTransition}
                      className="flex items-center gap-0.5"
                    >
                      {actions.map((action) => (
                        <React.Fragment key={action.id}>
                          {action.dividerBefore && (
                            <span
                              aria-hidden="true"
                              className="mx-0.5 h-4 w-px bg-[var(--tone-border)]"
                            />
                          )}
                          <button
                            type="button"
                            disabled={action.disabled}
                            onClick={() => {
                              if (action.disabled) return;
                              triggerToneHaptic("selection");
                              triggerToneSound("tick");
                              if (action.inlineInput) {
                                setInputValue("");
                                setActiveInputAction(action);
                                return;
                              }
                              action.onSelect?.(selectionAnchor.text);
                              onAction?.(action.id, selectionAnchor.text);
                              if (clearOnAction && typeof window !== "undefined") {
                                window.getSelection()?.removeAllRanges();
                                setSelectionAnchor(null);
                              }
                            }}
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className={toneCn(
                              "tone-focus tone-touch-target tone-pressable inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-2.5 font-medium whitespace-nowrap",
                              action.destructive
                                ? "text-[var(--tone-danger-ink)] hover:bg-[var(--tone-danger-soft)]"
                                : "text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]",
                              action.disabled && "cursor-not-allowed opacity-45"
                            )}
                          >
                            {action.icon && <span className="shrink-0">{action.icon}</span>}
                            <span>{action.label}</span>
                            {action.shortcut && (
                              <ToneKbd className="ms-0.5">{action.shortcut}</ToneKbd>
                            )}
                          </button>
                        </React.Fragment>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </ToneGlass>
            </motion.div>
          )}
        </AnimatePresence>
      </TonePortal>
    ) : null;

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
  /** Semantic heading level for the display headline (default `"h1"`; pass `"h2"` or `"h3"` in embedded previews) */
  headingAs?: "h1" | "h2" | "h3";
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
  locale?: ToneLocale;
  className?: string;
}

export function ToneEditorialHero({
  eyebrow,
  title,
  headingAs = "h1",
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
  const HeadingTag = headingAs;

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

            <HeadingTag
              lang={activeLocale}
              style={{ fontSize: DISPLAY_SIZE_VARS[size] }}
              className={toneCn("tone-display-title", isCentered ? "max-w-4xl" : "max-w-4xl")}
            >
              {title}
            </HeadingTag>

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
                style={{ fontSize: "var(--tone-text-sm)" }}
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
            <div className={toneCn("min-w-0", isSplit ? "lg:col-span-5" : "w-full")}>{media}</div>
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
  locale?: ToneLocale;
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
    const formattedIndex = typeof index === "number" ? formatOrdinal(index) : index;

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
          style={maxWidth === "full" ? undefined : { maxWidth: EDITORIAL_CONTAINER_VARS[maxWidth] }}
          className={toneCn("mx-auto w-full", maxWidth !== "full" && "px-5 sm:px-8")}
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
                    {formattedIndex && <span className="tone-index-no">{formattedIndex}</span>}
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
                  <div className="max-w-2xl min-w-0 space-y-2">
                    {(formattedIndex || eyebrow) && (
                      <div className="flex items-center gap-2.5">
                        {formattedIndex && <span className="tone-index-no">{formattedIndex}</span>}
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
  locale?: ToneLocale;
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
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";

  if (items.length === 0) {
    return (
      <ToneEmptyState
        compact
        title={emptyLabel ?? (isZh ? "暂无条目" : "No items")}
        className={toneCn("min-h-[104px]", className)}
      />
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
      data-slot={variant === "bordered" ? "card" : undefined}
      className={toneCn(
        "divide-y divide-[var(--tone-border)]",
        variant === "bordered"
          ? "tone-card overflow-hidden"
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
                    className="font-medium tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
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
              <div className="flex shrink-0 items-center justify-between gap-3 ps-10 sm:justify-end sm:ps-0">
                {item.meta && (
                  <span
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="tone-tabular text-[var(--tone-ink-muted)]"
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
                      className="text-[var(--tone-ink-faint)] transition-[color,translate] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-spring-snappy)] group-hover:text-[var(--tone-ink)] motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-reduce:transition-colors"
                    />
                  )
                )}
              </div>
            )}
          </div>
        );

        const baseRowClass = toneCn(
          "group flex min-h-[44px] w-full items-center text-start",
          rowPad,
          item.active && "bg-[var(--tone-bg-selected)]",
          !item.active && interactive && "tone-editorial-row",
          item.disabled && "opacity-[var(--tone-opacity-disabled)]"
        );

        const safeHref = sanitizeToneSafeHref(item.href);

        if (safeHref && !item.onClick && !onSelect && !hasDedicatedAction && !item.disabled) {
          return (
            <li key={item.id}>
              <a
                href={safeHref}
                className={toneCn(
                  baseRowClass,
                  "tone-focus tone-pressable tone-press-card tone-tap-highlight-none"
                )}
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
                  "tone-focus tone-pressable tone-press-card tone-tap-highlight-none cursor-pointer"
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
  locale?: ToneLocale;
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
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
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
      aria-orientation="vertical"
      aria-label={ariaLabel ?? (isZh ? "特性展示导航" : "Feature stage navigation")}
      className="flex flex-col gap-1 border-y border-[var(--tone-border)] py-2 lg:col-span-5"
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
              "tone-focus tone-pressable tone-press-card tone-tap-highlight-none relative flex min-h-[52px] w-full cursor-pointer items-start gap-4 rounded-[var(--tone-radius-md)] px-4 py-3.5 text-start",
              isActive
                ? "tone-nav-item-active text-[var(--tone-ink)]"
                : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            )}
          >
            <span
              className={toneCn(
                "tone-index-no mt-0.5 w-6 shrink-0 select-none",
                isActive ? "text-[var(--tone-ink)]" : "text-[var(--tone-ink-muted)]"
              )}
            >
              {ordinal}
            </span>

            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <span
                  style={{ fontSize: "var(--tone-text-base)" }}
                  className={toneCn(
                    "tone-wrap-phrase leading-[var(--tone-leading-snug)] tracking-[var(--tone-tracking-heading)]",
                    isActive
                      ? "font-semibold text-[var(--tone-ink)]"
                      : "font-medium text-[var(--tone-ink-secondary)]"
                  )}
                >
                  {item.label}
                </span>
                {item.meta && (
                  <span
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="tone-tabular shrink-0 text-[var(--tone-ink-muted)]"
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
                    isActive ? "text-[var(--tone-ink-secondary)]" : "text-[var(--tone-ink-muted)]"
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
          <span aria-hidden="true" className="h-3 w-px bg-[var(--tone-border-strong)]" />
          <span
            style={{ fontSize: "var(--tone-text-caption)" }}
            className="truncate font-medium text-[var(--tone-ink)]"
          >
            {canvasTitle ?? activeItem.label}
          </span>
        </div>
        <span
          style={{ fontSize: "var(--tone-text-sm)" }}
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
      className={toneCn("grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8", className)}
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
  locale?: ToneLocale;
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
      <div className="max-w-2xl min-w-0 space-y-3">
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
                    style={{ fontSize: "var(--tone-text-sm)" }}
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
                  idx > 0 ? "sm:ps-6" : "",
                  idx < stats.length - 1 ? "sm:pe-6" : ""
                )}
              >
                <dt
                  style={{ fontSize: "var(--tone-text-sm)" }}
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
                      style={{ fontSize: "var(--tone-text-sm)" }}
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
  locale?: ToneLocale;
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
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const showSearch = onQueryChange !== undefined;

  return (
    <div
      lang={activeLocale}
      className={toneCn(
        "flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between",
        className
      )}
    >
      <div className="tone-no-scrollbar -mx-3 -my-3 min-w-0 overflow-x-auto px-3 py-3">
        <ToneSegmentedControl<string>
          ariaLabel={ariaLabel ?? (isZh ? "分类筛选" : "Category filters")}
          size="sm"
          value={value}
          onChange={onValueChange}
          locale={locale}
          options={chips.map((chip) => ({
            value: chip.value,
            label: (
              <span className="inline-flex items-center gap-1.5">
                <span>{chip.label}</span>
                {chip.count !== undefined && (
                  <span className="tone-tabular text-[var(--tone-ink-muted)]">
                    {formatToneNumber(chip.count, { locale: activeLocale })}
                  </span>
                )}
              </span>
            ),
          }))}
        />
      </div>

      {(showSearch || resultCount !== undefined || trailing) && (
        <div className="flex min-w-0 flex-wrap items-center gap-2 sm:shrink-0 sm:flex-nowrap">
          {showSearch && (
            <div className="min-w-0 flex-1 sm:w-56 sm:flex-none">
              <ToneInput
                type="search"
                size="sm"
                value={query ?? ""}
                onChange={(e) => onQueryChange?.(e.target.value)}
                onKeyDown={(e) => {
                  if (isImeComposing(e)) return;
                  if (e.key === "Escape" && query) {
                    onQueryChange?.("");
                  }
                }}
                leadingIcon={<ToneIcon icon={Search} size="sm" />}
                clearable={Boolean(query && query.length > 0)}
                onClear={() => onQueryChange?.("")}
                placeholder={searchPlaceholder ?? (isZh ? "筛选条目..." : "Filter entries...")}
                aria-label={searchPlaceholder ?? (isZh ? "筛选条目" : "Filter entries")}
                locale={locale}
              />
            </div>
          )}

          {resultCount !== undefined && (
            <span
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="tone-tabular inline-flex shrink-0 items-baseline px-1 text-[var(--tone-ink-muted)]"
            >
              <ToneRollingNumber
                value={resultCount}
                decimals={0}
                locale={activeLocale}
                suffix={isZh ? " 项" : " items"}
              />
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
  /** Tighter card padding for dense grids (default `false`). */
  compact?: boolean;
  href?: string;
  onClick?: () => void;
  locale?: ToneLocale;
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
  compact = false,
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

      <div
        className={toneCn(
          "flex flex-1 flex-col justify-between",
          compact ? "gap-3 p-4" : "gap-4 p-5"
        )}
      >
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
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="tone-tabular min-w-0 truncate text-[var(--tone-ink-faint)]"
            >
              {footer ?? meta}
            </div>
            {interactive && (
              <ToneIcon
                icon={ArrowUpRight}
                size="sm"
                className="shrink-0 text-[var(--tone-ink-faint)] transition-[color,translate] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-spring-snappy)] group-hover:text-[var(--tone-ink)] motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-reduce:transition-colors"
              />
            )}
          </div>
        )}
      </div>
    </>
  );

  const cardClass = toneCn(
    "group tone-card flex h-full flex-col overflow-hidden text-start",
    interactive &&
      "tone-hover-card tone-pressable tone-press-card tone-focus tone-tap-highlight-none cursor-pointer",
    className
  );

  const safeHref = sanitizeToneSafeHref(href);

  if (safeHref && !onClick) {
    return (
      <a lang={activeLocale} href={safeHref} className={cardClass}>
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
  /** Compact tile height & padding (default `false`). */
  compact?: boolean;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  locale?: ToneLocale;
  className?: string;
}

export function ToneActionTile({
  eyebrow,
  title,
  description,
  icon,
  meta,
  tone = "surface",
  compact = false,
  href,
  onClick,
  disabled = false,
  locale,
  className = "",
}: ToneActionTileProps) {
  const activeLocale = useToneLocale(locale);
  const isPrimary = tone === "primary";
  const safeHref = sanitizeToneSafeHref(href);
  const interactive = !disabled && Boolean(safeHref || onClick);

  const surfaceClass = isPrimary
    ? "tone-card tone-hover-card border-[var(--tone-border-strong)] text-[var(--tone-ink)]"
    : tone === "subtle"
      ? "tone-card tone-card-subtle tone-hover-card text-[var(--tone-ink)]"
      : "tone-card tone-hover-card text-[var(--tone-ink)]";

  const content = (
    <div
      className={toneCn("flex h-full w-full flex-col justify-between", compact ? "gap-3" : "gap-5")}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-2">
          {eyebrow && (
            <div lang={activeLocale} className="tone-eyebrow">
              {eyebrow}
            </div>
          )}
          <div
            lang={activeLocale}
            style={{ fontSize: "var(--tone-text-lg)" }}
            className="tone-display-heading text-[var(--tone-ink)]"
          >
            {title}
          </div>
          {description && (
            <p
              style={{
                fontSize: "var(--tone-text-caption)",
                lineHeight: "var(--tone-leading-normal)",
              }}
              className="tone-wrap-phrase text-[var(--tone-ink-muted)]"
            >
              {description}
            </p>
          )}
        </div>

        {icon && (
          <span
            className={toneCn(
              "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--tone-radius-md)]",
              isPrimary
                ? "tone-tactile-bevel bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                : "bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]"
            )}
          >
            {icon}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-3">
        <span
          style={{ fontSize: "var(--tone-text-sm)" }}
          className="tone-tabular truncate text-[var(--tone-ink-muted)]"
        >
          {meta}
        </span>
        {interactive && (
          <ToneIcon
            icon={ArrowUpRight}
            size="sm"
            className={toneCn(
              "shrink-0 transition-[color,translate] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-spring-snappy)] motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-reduce:transition-colors",
              isPrimary
                ? "text-[var(--tone-ink)]"
                : "text-[var(--tone-ink-muted)] group-hover:text-[var(--tone-ink)]"
            )}
          />
        )}
      </div>
    </div>
  );

  const sharedClass = toneCn(
    "group flex w-full text-start",
    compact ? "min-h-[96px] p-4" : "min-h-[124px] p-5",
    surfaceClass,
    interactive &&
      "tone-focus tone-pressable tone-press-card tone-tap-highlight-none cursor-pointer",
    disabled && "cursor-not-allowed opacity-[var(--tone-opacity-disabled)]",
    className
  );

  if (safeHref && !onClick && !disabled) {
    return (
      <a lang={activeLocale} href={safeHref} className={sharedClass}>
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
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const [offscreen, setOffscreen] = React.useState(false);

  React.useEffect(() => {
    if (reduced || staticFallback || items.length === 0) return;
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setOffscreen(!entry.isIntersecting);
      },
      { rootMargin: "120px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced, staticFallback, items.length]);

  if (items.length === 0) return null;

  if (reduced || staticFallback) {
    return (
      <div
        role="region"
        aria-label={ariaLabel}
        className={toneCn("flex flex-wrap items-center gap-2.5", className)}
      >
        {items.map((item) => (
          <div key={item.id} className="flex shrink-0 items-center">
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
      ref={rootRef}
      role="region"
      aria-label={ariaLabel}
      data-pause-on-hover={pauseOnHover ? "true" : "false"}
      data-offscreen={offscreen ? "true" : undefined}
      className={toneCn("tone-marquee", fadeEdges && "tone-marquee-fade", className)}
    >
      <div style={trackStyle} className="tone-marquee-track">
        <div className="flex shrink-0 items-center gap-3 pe-3">
          {items.map((item) => (
            <div key={item.id} className="flex shrink-0 items-center">
              {item.content}
            </div>
          ))}
        </div>
        <div
          aria-hidden="true"
          inert={true}
          data-tone-marquee-clone="true"
          className="flex shrink-0 items-center gap-3 pe-3"
        >
          {items.map((item) => (
            <div key={`${item.id}-clone`} className="flex shrink-0 items-center">
              {item.content}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * Tone UI — Content Reading, Knowledge Base & Light Editing L3 Suite
 *   ToneSlashMenu, ToneAnnotationThread, ToneDocumentHeader, ToneBookmarkCard
 * ========================================================================== */

/* --- 10. ToneSlashMenu (Block-Level Overlay Glass Slash Command Palette) --- */

export interface ToneSlashCommandItem {
  id: string;
  label: string;
  description?: string;
  group?: string;
  keywords?: ReadonlyArray<string>;
  icon?: React.ReactNode;
  shortcut?: string;
  badge?: string;
  disabled?: boolean;
  onSelect?: () => void;
}

export interface ToneSlashMenuProps {
  items: ReadonlyArray<ToneSlashCommandItem>;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Controlled search query (when omitted, renders built-in slash search bar) */
  query?: string;
  onQueryChange?: (query: string) => void;
  onSelect?: (item: ToneSlashCommandItem) => void;
  /** Render inside elevated overlay glass chrome or solid card (default `"solid"`) */
  surface?: "glass" | "solid";
  /** Show built-in `/ ...` filter header (default `true`) */
  showSearch?: boolean;
  /** Optional preview pane beside command list on desktop */
  showPreview?: boolean;
  placeholder?: string;
  emptyLabel?: string;
  locale?: ToneLocale;
  className?: string;
}

export function ToneSlashMenu({
  items,
  open: openProp,
  onOpenChange,
  query: controlledQuery,
  onQueryChange,
  onSelect,
  surface = "glass",
  showSearch = true,
  showPreview = false,
  placeholder,
  emptyLabel,
  locale,
  className = "",
}: ToneSlashMenuProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const menuId = React.useId();
  const listboxId = `${menuId}-listbox`;
  const searchInputRef = React.useRef<HTMLInputElement | null>(null);
  const listboxRef = React.useRef<HTMLDivElement | null>(null);
  const [internalOpen, setInternalOpen] = React.useState(openProp ?? true);
  const isOpenControlled = openProp !== undefined && onOpenChange !== undefined;
  const open = isOpenControlled ? openProp : openProp === false ? false : internalOpen;
  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isOpenControlled) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [isOpenControlled, onOpenChange]
  );
  const [internalQuery, setInternalQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);

  const query = controlledQuery !== undefined ? controlledQuery : internalQuery;
  const setQuery = (next: string) => {
    if (controlledQuery === undefined) setInternalQuery(next);
    onQueryChange?.(next);
  };

  const filtered = React.useMemo(() => {
    const q = query.trim().replace(/^\/+/, "").toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      const hay =
        `${item.label} ${item.description ?? ""} ${item.group ?? ""} ${(item.keywords ?? []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });
  }, [items, query]);

  const grouped = React.useMemo(() => {
    const map = new Map<string, ToneSlashCommandItem[]>();
    for (const item of filtered) {
      const grp = item.group ?? (isZh ? "基础块" : "Basic Blocks");
      const list = map.get(grp) ?? [];
      list.push(item);
      map.set(grp, list);
    }
    return [...map.entries()];
  }, [filtered, isZh]);

  const flatSelectable = React.useMemo(() => grouped.flatMap(([, list]) => list), [grouped]);
  const firstEnabledIdx = React.useMemo(
    () => flatSelectable.findIndex((item) => !item.disabled),
    [flatSelectable]
  );

  React.useEffect(() => {
    setActiveIndex(firstEnabledIdx >= 0 ? firstEnabledIdx : 0);
  }, [query, firstEnabledIdx]);

  React.useEffect(() => {
    if (!open || typeof window === "undefined") return;
    const target = showSearch ? searchInputRef.current : listboxRef.current;
    if (!target) return;
    const active = document.activeElement;
    if (active && (target === active || target.contains(active))) return;
    if (active === document.body || active === null) {
      target.focus({ preventScroll: true });
    }
  }, [open, showSearch]);

  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";

  const clampedActiveIndex =
    flatSelectable.length > 0 &&
    !flatSelectable[Math.min(activeIndex, flatSelectable.length - 1)]?.disabled
      ? Math.min(activeIndex, flatSelectable.length - 1)
      : firstEnabledIdx;
  const activeItem = clampedActiveIndex >= 0 ? (flatSelectable[clampedActiveIndex] ?? null) : null;
  const activeOptionId = activeItem ? `${menuId}-opt-${clampedActiveIndex}` : undefined;

  const stepEnabledIndex = (from: number, delta: 1 | -1): number => {
    const len = flatSelectable.length;
    if (len === 0) return -1;
    for (let step = 1; step <= len; step += 1) {
      const candidate = (from + delta * step + len * 2) % len;
      if (!flatSelectable[candidate]?.disabled) return candidate;
    }
    return -1;
  };

  const triggerSelect = (item: ToneSlashCommandItem) => {
    if (item.disabled) return;
    triggerToneHaptic("selection");
    triggerToneSound("tick");
    item.onSelect?.();
    onSelect?.(item);
    setOpen(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (isImeComposing(e)) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = stepEnabledIndex(clampedActiveIndex < 0 ? -1 : clampedActiveIndex, 1);
      if (next >= 0) setActiveIndex(next);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = stepEnabledIndex(clampedActiveIndex < 0 ? 0 : clampedActiveIndex, -1);
      if (next >= 0) setActiveIndex(next);
    } else if (e.key === "Home") {
      if (flatSelectable.length > 0 && !showSearch && firstEnabledIdx >= 0) {
        e.preventDefault();
        setActiveIndex(firstEnabledIdx);
      }
    } else if (e.key === "End") {
      if (flatSelectable.length > 0 && !showSearch) {
        e.preventDefault();
        for (let i = flatSelectable.length - 1; i >= 0; i -= 1) {
          if (!flatSelectable[i]?.disabled) {
            setActiveIndex(i);
            break;
          }
        }
      }
    } else if (e.key === "Enter") {
      if (activeItem && !activeItem.disabled) {
        e.preventDefault();
        triggerSelect(activeItem);
      }
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    }
  };

  const body = (
    <div onKeyDown={handleKeyDown} className="flex flex-col">
      {showSearch && (
        <div className="flex items-center gap-2 border-b border-[var(--tone-border-subtle)] px-3 py-2 focus-within:border-[var(--tone-control-accent)]">
          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]">
            <Slash size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
          </span>
          <input
            ref={searchInputRef}
            type="text"
            role="combobox"
            aria-expanded={open}
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={activeOptionId}
            aria-label={isZh ? "筛选斜杠指令" : "Filter slash commands"}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder ?? (isZh ? "筛选…" : "Filter…")}
            className="tone-input-focus min-w-0 flex-1 bg-transparent text-[16px] text-[var(--tone-ink)] outline-none placeholder:text-[var(--tone-ink-faint)] sm:text-[length:var(--tone-text-caption)]"
          />
          {query && (
            <button
              type="button"
              aria-label={isZh ? "清空" : "Clear"}
              onClick={() => setQuery("")}
              className="tone-pop-in tone-focus tone-pressable tone-press-icon tone-touch-target inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-faint)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <X size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
            </button>
          )}
          <ToneKbd variant="plain" className="shrink-0">
            ↵
          </ToneKbd>
        </div>
      )}

      <div
        className={toneCn(
          "grid",
          showPreview && activeItem
            ? "grid-cols-1 sm:grid-cols-[minmax(0,1fr)_180px]"
            : "grid-cols-1"
        )}
      >
        <div
          ref={listboxRef}
          id={listboxId}
          role="listbox"
          aria-label={isZh ? "斜杠块级指令" : "Slash block commands"}
          tabIndex={showSearch ? undefined : 0}
          aria-activedescendant={showSearch ? undefined : activeOptionId}
          className="tone-scrollbar max-h-[280px] space-y-2 overflow-y-auto p-1.5 outline-none focus-visible:shadow-[var(--tone-shadow-focus)]"
        >
          {flatSelectable.length === 0 ? (
            <div
              style={{ fontSize: "var(--tone-text-sm)" }}
              className="py-6 text-center text-[var(--tone-ink-muted)]"
            >
              {emptyLabel ?? (isZh ? "无匹配" : "No matches")}
            </div>
          ) : (
            grouped.map(([group, groupItems], groupIdx) => {
              const groupLabelId = `${menuId}-grp-${groupIdx}`;
              return (
                <div
                  key={group}
                  role="group"
                  aria-labelledby={groupLabelId}
                  className="space-y-0.5"
                >
                  <div
                    id={groupLabelId}
                    style={{ fontSize: "var(--tone-text-sm)" }}
                    className="px-2 pt-1 pb-0.5 font-semibold text-[var(--tone-ink-muted)]"
                  >
                    {group}
                  </div>
                  {groupItems.map((item) => {
                    const flatIdx = flatSelectable.indexOf(item);
                    const isActive = flatIdx === clampedActiveIndex;
                    return (
                      <button
                        key={item.id}
                        id={`${menuId}-opt-${flatIdx}`}
                        type="button"
                        role="option"
                        aria-selected={isActive}
                        aria-disabled={item.disabled || undefined}
                        disabled={item.disabled}
                        tabIndex={-1}
                        onMouseEnter={() => {
                          if (!item.disabled) setActiveIndex(flatIdx);
                        }}
                        onClick={() => triggerSelect(item)}
                        className={toneCn(
                          "tone-focus tone-pressable tone-press-card flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-[var(--tone-radius-md)] px-2 py-1.5 text-start [@media(hover:none),(pointer:coarse)]:min-h-[44px]",
                          isActive
                            ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                            : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                          item.disabled && "cursor-not-allowed opacity-45"
                        )}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          {item.icon && (
                            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]">
                              {item.icon}
                            </span>
                          )}
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span
                                style={{ fontSize: "var(--tone-text-caption)" }}
                                className="truncate font-medium text-[var(--tone-ink)]"
                              >
                                {item.label}
                              </span>
                              {item.badge && <ToneBadge tone="neutral">{item.badge}</ToneBadge>}
                            </div>
                            {item.description && !showPreview && (
                              <div
                                style={{ fontSize: "var(--tone-text-caption)" }}
                                className="truncate text-[var(--tone-ink-muted)]"
                              >
                                {item.description}
                              </div>
                            )}
                          </div>
                        </div>
                        {item.shortcut && <ToneKbd>{item.shortcut}</ToneKbd>}
                      </button>
                    );
                  })}
                </div>
              );
            })
          )}
        </div>

        {showPreview && activeItem && (
          <div
            className={toneCn(
              "hidden flex-col justify-between border-s border-[var(--tone-border-subtle)] p-3 sm:flex",
              surface === "glass" ? "bg-transparent" : "bg-[var(--tone-bg-subtle)]"
            )}
          >
            <div className="space-y-1.5">
              <div
                style={{ fontSize: "var(--tone-text-sm)" }}
                className="font-semibold text-[var(--tone-ink-faint)]"
              >
                {activeItem.group ?? (isZh ? "指令说明" : "Block")}
              </div>
              <div
                style={{ fontSize: "var(--tone-text-caption)" }}
                className="font-semibold text-[var(--tone-ink)]"
              >
                {activeItem.label}
              </div>
              {activeItem.description && (
                <p
                  style={{ fontSize: "var(--tone-text-caption)" }}
                  className="leading-relaxed text-[var(--tone-ink-muted)]"
                >
                  {activeItem.description}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const surfaceNode =
    surface === "glass" ? (
      <ToneGlass tier="floating" rounded="lg" className={toneCn("w-full max-w-[380px]", className)}>
        <div className="overflow-hidden rounded-[var(--tone-radius-lg)]">{body}</div>
      </ToneGlass>
    ) : (
      <div
        data-tone-surface="solid"
        className={toneCn(
          "tone-card w-full max-w-[380px] overflow-hidden rounded-[var(--tone-radius-xl)] shadow-[var(--tone-shadow-lg)]",
          className
        )}
      >
        {body}
      </div>
    );

  const slashEnterTx = resolveToneTransition(TONE_SPRING_SNAPPY, motionMode);
  const slashExitTx = resolveToneTransition(TONE_EXIT_TRANSITION, motionMode);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="slash-menu"
          initial={reduced ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={
            reduced
              ? { opacity: 0, transition: slashExitTx }
              : { opacity: 0, y: 2, scale: 0.97, transition: slashExitTx }
          }
          transition={slashEnterTx}
          className="w-full max-w-[380px]"
        >
          {surfaceNode}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* --- 11. ToneAnnotationThread (Highlight Comment & Suggestion Review Sidebar) --- */

export interface ToneAnnotationComment {
  id: string;
  author: string;
  body: string;
  timestamp: string;
  isAi?: boolean;
}

export interface ToneAnnotationThreadItem {
  id: string;
  /** Highlighted document excerpt anchored to this thread */
  quote: string;
  status: "open" | "resolved";
  /** Optional proposed replacement text (pairs with ToneInlineReview / AI edits) */
  suggestion?: string;
  comments: ReadonlyArray<ToneAnnotationComment>;
}

export interface ToneAnnotationThreadProps {
  threads: ReadonlyArray<ToneAnnotationThreadItem>;
  activeThreadId?: string | null;
  onSelectThread?: (id: string) => void;
  onReply?: (threadId: string, text: string) => void;
  onToggleResolve?: (threadId: string, nextStatus: "open" | "resolved") => void;
  onApplySuggestion?: (threadId: string, suggestion: string) => void;
  locale?: ToneLocale;
  className?: string;
}

export function ToneAnnotationThread({
  threads,
  activeThreadId,
  onSelectThread,
  onReply,
  onToggleResolve,
  onApplySuggestion,
  locale,
  className = "",
}: ToneAnnotationThreadProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const [filter, setFilter] = React.useState<"open" | "resolved">("open");
  const [replyDrafts, setReplyDrafts] = React.useState<Record<string, string>>({});

  const visibleThreads = React.useMemo(
    () => threads.filter((t) => t.status === filter),
    [threads, filter]
  );

  const openCount = threads.filter((t) => t.status === "open").length;
  const resolvedCount = threads.length - openCount;

  const submitReply = (threadId: string) => {
    const text = (replyDrafts[threadId] ?? "").trim();
    if (!text || !onReply) return;
    onReply(threadId, text);
    setReplyDrafts((prev) => ({ ...prev, [threadId]: "" }));
    triggerToneHaptic("selection");
    triggerToneSound("tick");
  };

  return (
    <div data-slot="card" className={toneCn("tone-card flex flex-col overflow-hidden", className)}>
      {/* Header + Open/Resolved Switch */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
        <div className="flex shrink-0 items-center gap-1.5">
          <MessageSquare
            size={13}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className="shrink-0 text-[var(--tone-ink-muted)]"
          />
          <span
            style={{ fontSize: "var(--tone-text-caption)" }}
            className="font-semibold whitespace-nowrap text-[var(--tone-ink)]"
          >
            {isZh ? "批注" : "Annotations"}
          </span>
        </div>

        <ToneSegmentedControl<"open" | "resolved">
          ariaLabel={isZh ? "批注状态筛选" : "Filter annotations"}
          size="sm"
          value={filter}
          onChange={setFilter}
          locale={locale}
          options={[
            {
              value: "open",
              label: (
                <span className="tone-tabular">
                  {isZh ? "待处理" : "Open"} {openCount}
                </span>
              ),
            },
            {
              value: "resolved",
              label: (
                <span className="tone-tabular">
                  {isZh ? "已解决" : "Resolved"} {resolvedCount}
                </span>
              ),
            },
          ]}
        />
      </div>

      {/* Thread List */}
      <div className="tone-scrollbar flex-1 divide-y divide-[var(--tone-border)] overflow-y-auto">
        {visibleThreads.length === 0 ? (
          <ToneEmptyState
            compact
            title={
              filter === "open"
                ? isZh
                  ? "暂无批注"
                  : "No open annotations"
                : isZh
                  ? "暂无已解决"
                  : "No resolved"
            }
            className="m-3"
          />
        ) : (
          visibleThreads.map((thread) => {
            const isActive = activeThreadId === thread.id;
            const draft = replyDrafts[thread.id] ?? "";
            return (
              <div
                key={thread.id}
                role={onSelectThread ? "button" : undefined}
                tabIndex={onSelectThread ? 0 : undefined}
                onClick={() => onSelectThread?.(thread.id)}
                onKeyDown={
                  onSelectThread
                    ? (e) => {
                        if (isImeComposing(e)) return;
                        const target = e.target as HTMLElement | null;
                        if (
                          target &&
                          target !== e.currentTarget &&
                          target.closest("button, a, input, select, textarea, [contenteditable]")
                        ) {
                          return;
                        }
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onSelectThread(thread.id);
                        }
                      }
                    : undefined
                }
                className={toneCn(
                  "tone-focus space-y-3 p-3.5 transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)]",
                  onSelectThread && "cursor-pointer",
                  isActive ? "bg-[var(--tone-bg-selected)]" : "hover:bg-[var(--tone-bg-subtle)]"
                )}
              >
                {/* Quoted Anchor + Resolve Control */}
                <div className="flex items-start justify-between gap-2">
                  <blockquote
                    style={{ fontSize: "var(--tone-text-caption)" }}
                    className="line-clamp-2 min-w-0 flex-1 border-s-2 border-[var(--tone-accent)] ps-2.5 text-[var(--tone-ink-secondary)]"
                  >
                    {thread.quote}
                  </blockquote>
                  {onToggleResolve && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleResolve(thread.id, thread.status === "open" ? "resolved" : "open");
                        triggerToneHaptic("success");
                      }}
                      title={
                        thread.status === "open"
                          ? isZh
                            ? "标记已解决"
                            : "Resolve thread"
                          : isZh
                            ? "重新打开"
                            : "Reopen thread"
                      }
                      className="tone-focus tone-pressable tone-press-icon tone-touch-target inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                    >
                      <span
                        key={thread.status}
                        className="tone-swap-in inline-flex items-center justify-center"
                      >
                        {thread.status === "open" ? (
                          <CheckCircle2
                            size={12}
                            strokeWidth={TONE_ICON_STROKE}
                            absoluteStrokeWidth
                          />
                        ) : (
                          <RotateCcw size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        )}
                      </span>
                    </button>
                  )}
                </div>

                {/* Optional Inline Suggestion Block */}
                {thread.suggestion && (
                  <div className="space-y-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="inline-flex items-center gap-1.5 font-semibold text-[var(--tone-ink)]"
                      >
                        <Cpu size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                        <span>{isZh ? "建议替换为" : "Suggested replacement"}</span>
                      </span>
                      {onApplySuggestion && thread.status === "open" && (
                        <ToneButton
                          variant="primary"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            onApplySuggestion(thread.id, thread.suggestion!);
                          }}
                        >
                          <Check size={11} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                          <span>{isZh ? "采纳" : "Apply"}</span>
                        </ToneButton>
                      )}
                    </div>
                    <p
                      style={{ fontSize: "var(--tone-text-caption)" }}
                      className="text-[var(--tone-ink)]"
                    >
                      {thread.suggestion}
                    </p>
                  </div>
                )}

                {/* Comment Entries */}
                <div className="space-y-2.5">
                  {thread.comments.map((c) => (
                    <div key={c.id} className="flex items-start gap-2">
                      <ToneAvatar name={c.author} size="xs" />
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-baseline justify-between gap-2">
                          <span
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="inline-flex items-center gap-1.5 font-semibold text-[var(--tone-ink)]"
                          >
                            <span>{c.author}</span>
                            {c.isAi && <ToneBadge tone="neutral">AI</ToneBadge>}
                          </span>
                          <span
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="tone-tabular shrink-0 text-[var(--tone-ink-muted)]"
                          >
                            {c.timestamp}
                          </span>
                        </div>
                        <p
                          style={{ fontSize: "var(--tone-text-caption)" }}
                          className="leading-relaxed text-[var(--tone-ink-secondary)]"
                        >
                          {c.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Inline Reply Composer */}
                {onReply && thread.status === "open" && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1.5 pt-1"
                  >
                    <ToneInput
                      value={draft}
                      onChange={(e) =>
                        setReplyDrafts((prev) => ({ ...prev, [thread.id]: e.target.value }))
                      }
                      placeholder={isZh ? "回复…" : "Reply…"}
                      onKeyDown={(e) => {
                        if (isImeComposing(e)) return;
                        if (e.key === "Enter") {
                          e.preventDefault();
                          submitReply(thread.id);
                        }
                      }}
                    />
                    <ToneButton
                      variant="secondary"
                      size="icon"
                      disabled={!draft.trim()}
                      aria-label={isZh ? "发送回复" : "Send reply"}
                      onClick={() => submitReply(thread.id)}
                    >
                      <Send size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                    </ToneButton>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

/* --- 12. ToneDocumentHeader (Knowledge Base Header with Inline Title Edit & Collaborators) --- */

export type ToneDocumentStatus = "draft" | "review" | "published" | "verified";

export interface ToneDocumentHeaderProps {
  title: string;
  /** Semantic heading level for the document title (default `"h1"`; pass `"h2"` or `"h3"` in embedded previews) */
  headingAs?: "h1" | "h2" | "h3";
  onTitleChange?: (nextTitle: string) => void;
  subtitle?: string;
  eyebrow?: React.ReactNode;
  icon?: React.ReactNode;
  /** Optional subtle architectural cover banner rendered above the header */
  cover?: React.ReactNode;
  status?: ToneDocumentStatus;
  collaborators?: ReadonlyArray<{ name: string; src?: string }>;
  updatedAt?: string;
  readingMinutes?: number;
  tags?: ReadonlyArray<string>;
  actions?: React.ReactNode;
  locale?: ToneLocale;
  className?: string;
}

const DOC_STATUS_META: Record<
  ToneDocumentStatus,
  { zh: string; en: string; tone: "neutral" | "warning" | "info" | "success" }
> = {
  draft: { zh: "草稿", en: "Draft", tone: "neutral" },
  review: { zh: "审校中", en: "In Review", tone: "warning" },
  published: { zh: "已发布", en: "Published", tone: "info" },
  verified: { zh: "已核验", en: "Verified", tone: "success" },
};

export function ToneDocumentHeader({
  title,
  headingAs = "h1",
  onTitleChange,
  subtitle,
  eyebrow,
  icon,
  cover,
  status,
  collaborators,
  updatedAt,
  readingMinutes,
  tags,
  actions,
  locale,
  className = "",
}: ToneDocumentHeaderProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";
  const HeadingTag = headingAs;
  const [editing, setEditing] = React.useState(false);
  const [draft, setDraft] = React.useState(title);

  React.useEffect(() => {
    setDraft(title);
  }, [title]);

  const commitTitle = () => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== title) {
      onTitleChange?.(trimmed);
    }
    setDraft(title);
    setEditing(false);
  };

  const statusMeta = status ? DOC_STATUS_META[status] : null;

  return (
    <header
      lang={activeLocale}
      className={toneCn("space-y-4 border-b border-[var(--tone-border)] pb-6", className)}
    >
      {cover && (
        <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)]">
          {cover}
        </div>
      )}

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-[min(100%,16rem)] flex-1 space-y-2.5">
          {(eyebrow || statusMeta) && (
            <div className="flex flex-wrap items-center gap-2">
              {eyebrow && (
                <span className="tone-eyebrow" lang={activeLocale}>
                  {eyebrow}
                </span>
              )}
              {statusMeta && (
                <ToneBadge tone={statusMeta.tone}>{isZh ? statusMeta.zh : statusMeta.en}</ToneBadge>
              )}
            </div>
          )}

          <div className="flex min-w-0 items-start gap-3">
            {icon && (
              <span className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-secondary)]">
                {icon}
              </span>
            )}
            <div className="min-w-0 flex-1">
              {onTitleChange && editing ? (
                <input
                  autoFocus
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onBlur={commitTitle}
                  onKeyDown={(e) => {
                    if (isImeComposing(e)) return;
                    if (e.key === "Enter") {
                      e.preventDefault();
                      commitTitle();
                    } else if (e.key === "Escape") {
                      setDraft(title);
                      setEditing(false);
                    }
                  }}
                  style={{ fontSize: "var(--tone-text-2xl)" }}
                  className="tone-display-heading tone-input-focus w-full rounded-[var(--tone-radius-md)] border border-[var(--tone-control-accent)] bg-[var(--tone-bg-input)] px-2 py-0.5 text-[var(--tone-ink)] shadow-[var(--tone-shadow-input-focus)] transition-[border-color,box-shadow] duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] outline-none"
                />
              ) : onTitleChange ? (
                <HeadingTag
                  lang={activeLocale}
                  style={{ fontSize: "var(--tone-text-2xl)" }}
                  className="tone-display-heading break-words text-[var(--tone-ink)]"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setDraft(title);
                      setEditing(true);
                    }}
                    className="group tone-focus -mx-2 inline-flex max-w-full cursor-pointer items-center gap-2 rounded-[var(--tone-radius-md)] px-2 py-0.5 text-start transition-colors duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] hover:bg-[var(--tone-bg-hover)]"
                  >
                    <span className="min-w-0 break-words">{title}</span>
                    <Pencil
                      size={13}
                      strokeWidth={TONE_ICON_STROKE}
                      absoluteStrokeWidth
                      aria-hidden="true"
                      className="tone-hover-reveal shrink-0 text-[var(--tone-ink-faint)]"
                    />
                  </button>
                </HeadingTag>
              ) : (
                <HeadingTag
                  lang={activeLocale}
                  style={{ fontSize: "var(--tone-text-2xl)" }}
                  className="tone-display-heading break-words text-[var(--tone-ink)]"
                >
                  {title}
                </HeadingTag>
              )}

              {subtitle && (
                <p
                  style={{ fontSize: "var(--tone-text-base)" }}
                  className="tone-wrap-phrase mt-1.5 break-words text-[var(--tone-ink-muted)]"
                >
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        </div>

        {actions && (
          <div className="flex max-w-full shrink-0 flex-wrap items-center gap-2">{actions}</div>
        )}
      </div>

      {/* Metadata Strip */}
      {(collaborators?.length || updatedAt || readingMinutes !== undefined || tags?.length) && (
        <div
          style={{ fontSize: "var(--tone-text-sm)" }}
          className="flex flex-wrap items-center justify-between gap-3 pt-1 text-[var(--tone-ink-muted)]"
        >
          <div className="flex flex-wrap items-center gap-3">
            {collaborators && collaborators.length > 0 && (
              <div className="inline-flex items-center gap-2">
                <ToneAvatarGroup items={collaborators} size="xs" max={4} />
                <span>
                  {collaborators[0]?.name}
                  {collaborators.length > 1
                    ? isZh
                      ? ` 等 ${collaborators.length} 人`
                      : ` +${collaborators.length - 1}`
                    : ""}
                </span>
              </div>
            )}
            {updatedAt && (
              <span className="tone-tabular text-[var(--tone-ink-faint)]">
                {isZh ? `更新于 ${updatedAt}` : `Updated ${updatedAt}`}
              </span>
            )}
            {readingMinutes !== undefined && (
              <span className="tone-tabular inline-flex items-center gap-1 text-[var(--tone-ink-muted)]">
                <Clock size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                <span>
                  {isZh
                    ? `${formatToneNumber(readingMinutes, { locale: "zh" })} 分钟`
                    : `${formatToneNumber(readingMinutes, { locale: "en" })} min`}
                </span>
              </span>
            )}
          </div>

          {tags && tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {tags.map((tag) => (
                <ToneBadge key={tag} tone="neutral">
                  {tag}
                </ToneBadge>
              ))}
            </div>
          )}
        </div>
      )}
    </header>
  );
}

/* --- 13. ToneBookmarkCard (Rich Editorial URL Bookmark Card) --- */

export interface ToneBookmarkCardProps {
  title: string;
  url: string;
  description?: string;
  domain?: string;
  meta?: React.ReactNode;
  thumbnail?: React.ReactNode;
  thumbnailSrc?: string;
  /** Framing variant: framed `"default"` card or borderless `"minimal"` list item. */
  variant?: "default" | "minimal";
  compact?: boolean;
  onClick?: () => void;
  className?: string;
}

function extractHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function ToneBookmarkCard({
  title,
  url,
  description,
  domain,
  meta,
  thumbnail,
  thumbnailSrc,
  variant = "default",
  compact = false,
  onClick,
  className = "",
}: ToneBookmarkCardProps) {
  const host = domain ?? extractHostname(url);
  const hasMedia = Boolean(thumbnail || thumbnailSrc);
  const isMinimal = variant === "minimal";

  const inner = (
    <div className="flex min-w-0 flex-1 items-stretch justify-between gap-4">
      <div
        className={toneCn(
          "flex min-w-0 flex-1 flex-col justify-between gap-2",
          compact ? "px-3.5 py-2.5" : "px-4 py-3.5"
        )}
      >
        <div className="space-y-1">
          <div className="flex items-center gap-1.5">
            <span
              style={{ fontSize: "var(--tone-text-caption)" }}
              className="truncate font-semibold text-[var(--tone-ink)] group-hover:underline"
            >
              {title}
            </span>
            <ArrowUpRight
              size={13}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="shrink-0 text-[var(--tone-ink-faint)] transition-[color,translate] duration-[var(--tone-dur-control)] ease-[var(--tone-ease-spring-snappy)] group-hover:text-[var(--tone-ink)] motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-reduce:transition-colors"
            />
          </div>
          {description && (
            <p
              style={{ fontSize: "var(--tone-text-caption)" }}
              className={toneCn(
                "leading-relaxed text-[var(--tone-ink-muted)]",
                compact ? "line-clamp-1" : "line-clamp-2"
              )}
            >
              {description}
            </p>
          )}
        </div>

        <div
          style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
          className="flex items-center gap-2 text-[var(--tone-ink-faint)]"
        >
          <Globe
            size={11}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            className="shrink-0"
          />
          <span className="truncate">{host}</span>
          {meta && (
            <>
              <span>·</span>
              <span className="truncate">{meta}</span>
            </>
          )}
        </div>
      </div>

      {hasMedia && (
        <div
          className={toneCn(
            "hidden shrink-0 overflow-hidden border-s border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] sm:flex sm:items-center sm:justify-center",
            compact ? "w-28" : "w-40"
          )}
        >
          {thumbnail ?? (
            <img
              src={thumbnailSrc}
              alt={title}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          )}
        </div>
      )}
    </div>
  );

  const sharedClass = toneCn(
    "group tone-focus tone-pressable tone-press-card tone-tap-highlight-none flex w-full overflow-hidden text-start",
    isMinimal
      ? "rounded-[var(--tone-radius-lg)] border border-transparent bg-[var(--tone-bg-subtle)] hover:border-[var(--tone-border)] hover:bg-[var(--tone-bg-hover)]"
      : "tone-card tone-hover-card rounded-[var(--tone-radius-xl)]",
    className
  );

  const safeUrl = sanitizeToneSafeHref(url);

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={toneCn(sharedClass, "cursor-pointer")}>
        {inner}
      </button>
    );
  }

  if (!safeUrl) {
    return (
      <div
        className={toneCn(
          "group tone-card flex w-full overflow-hidden rounded-[var(--tone-radius-xl)] text-start",
          className
        )}
      >
        {inner}
      </div>
    );
  }

  return (
    <a href={safeUrl} target="_blank" rel="noreferrer noopener" className={sharedClass}>
      {inner}
    </a>
  );
}
