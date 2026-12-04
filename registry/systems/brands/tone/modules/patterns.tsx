"use client";

import {
  AlertCircle,
  AlertTriangle,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  FileQuestion,
  Filter,
  GripHorizontal,
  GripVertical,
  Inbox,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Search,
  ShieldAlert,
  WifiOff,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import {
  TONE_EASE_OUT,
  TONE_ICON_STROKE,
  TONE_SPRING_SNAPPY,
  ToneBadge,
  ToneButton,
  ToneDialog,
  ToneInput,
  ToneKbd,
  TonePopover,
  ToneSheet,
  useToneIsMobile,
  useToneLocale,
} from "../primitives";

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

/* --- 2.3 ToneStatusView --- */

export type ToneStatusKind = "empty" | "404" | "403" | "500" | "offline" | "rate-limited";

export interface ToneStatusViewProps {
  status: ToneStatusKind;
  title?: string;
  description?: string;
  code?: string;
  traceId?: string;
  primaryAction?: { label: string; onClick: () => void; icon?: React.ReactNode };
  secondaryAction?: { label: string; onClick: () => void };
  compact?: boolean;
  locale?: "zh" | "en";
  className?: string;
}

const STATUS_META: Record<
  ToneStatusKind,
  {
    code: string;
    titleZh: string;
    titleEn: string;
    descZh: string;
    descEn: string;
    icon: React.ComponentType<{
      size?: number;
      strokeWidth?: number;
      absoluteStrokeWidth?: boolean;
    }>;
  }
> = {
  empty: {
    code: "EMPTY",
    titleZh: "暂无记录",
    titleEn: "No records yet",
    descZh: "创建第一条条目或调整筛选条件以查看内容。",
    descEn: "Create your first item or adjust filters to see results.",
    icon: Inbox,
  },
  "404": {
    code: "404",
    titleZh: "页面不存在或已被移除",
    titleEn: "Resource not found",
    descZh: "请核对访问路径，或返回工作区首页继续。",
    descEn: "Verify the path or return to your workspace overview.",
    icon: FileQuestion,
  },
  "403": {
    code: "403",
    titleZh: "无权访问该资源",
    titleEn: "Access restricted",
    descZh: "当前账号缺少所需工作区权限，请联系管理员授权。",
    descEn: "Your role does not include access to this resource.",
    icon: ShieldAlert,
  },
  "500": {
    code: "500",
    titleZh: "服务响应异常",
    titleEn: "Internal service error",
    descZh: "请求未能正常完成，可携带 Trace ID 重试或排查日志。",
    descEn: "Something went wrong on our side. Retry or share the Trace ID.",
    icon: AlertTriangle,
  },
  offline: {
    code: "OFFLINE",
    titleZh: "网络连接已断开",
    titleEn: "You are offline",
    descZh: "检查本地网络或代理配置，连接恢复后将自动同步。",
    descEn: "Check your connection. Local edits will sync once back online.",
    icon: WifiOff,
  },
  "rate-limited": {
    code: "429",
    titleZh: "请求频率已达上限",
    titleEn: "Rate limit exceeded",
    descZh: "请稍候数秒后重试，或升级工作区并发配额。",
    descEn: "Wait a moment before retrying or review your workspace quota.",
    icon: Clock,
  },
};

export function ToneStatusView({
  status,
  title,
  description,
  code,
  traceId,
  primaryAction,
  secondaryAction,
  compact = false,
  locale: localeProp,
  className = "",
}: ToneStatusViewProps) {
  const locale = useToneLocale(localeProp);
  const isZh = locale === "zh";
  const [copiedTrace, setCopiedTrace] = React.useState(false);
  const meta = STATUS_META[status];
  const IconComp = meta.icon;

  const displayTitle = title ?? (isZh ? meta.titleZh : meta.titleEn);
  const displayDesc = description ?? (isZh ? meta.descZh : meta.descEn);
  const displayCode = code ?? (status === "empty" ? undefined : meta.code);

  const copyTrace = () => {
    if (!traceId) return;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(traceId).catch(() => {});
    }
    setCopiedTrace(true);
    window.setTimeout(() => setCopiedTrace(false), 1500);
  };

  return (
    <div
      role="status"
      className={[
        "flex flex-col items-center justify-center rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-center",
        compact ? "px-5 py-7" : "px-6 py-12",
        className,
      ].join(" ")}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]">
        <IconComp size={19} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
      </div>

      {displayCode && (
        <span
          style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
          className="tone-tabular mt-3 font-medium tracking-[0.06em] text-[var(--tone-ink-faint)]"
        >
          {displayCode}
        </span>
      )}

      <h3
        style={{ fontSize: "var(--tone-text-lg)" }}
        className="tone-display-heading mt-2 text-[var(--tone-ink)]"
      >
        {displayTitle}
      </h3>

      {displayDesc && (
        <p
          style={{ fontSize: "var(--tone-text-sm)" }}
          className="tone-wrap-phrase mt-1.5 max-w-sm leading-relaxed text-[var(--tone-ink-muted)]"
        >
          {displayDesc}
        </p>
      )}

      {traceId && (
        <button
          type="button"
          onClick={copyTrace}
          className="tone-focus tone-pressable mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 text-[var(--tone-ink-secondary)] transition-colors hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
          style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
          title={isZh ? "点击复制 Trace ID" : "Click to copy Trace ID"}
        >
          <span className="text-[var(--tone-ink-faint)]">trace:</span>
          <span className="tone-tabular">{traceId}</span>
          {copiedTrace ? (
            <Check
              size={12}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              style={{ color: "var(--tone-success)" }}
            />
          ) : (
            <Copy
              size={12}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              className="text-[var(--tone-ink-faint)]"
            />
          )}
        </button>
      )}

      {(primaryAction || secondaryAction) && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {primaryAction && (
            <ToneButton variant="primary" size="sm" onClick={primaryAction.onClick}>
              {primaryAction.icon}
              <span>{primaryAction.label}</span>
            </ToneButton>
          )}
          {secondaryAction && (
            <ToneButton variant="outline" size="sm" onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </ToneButton>
          )}
        </div>
      )}
    </div>
  );
}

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
