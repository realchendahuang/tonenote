"use client";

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
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { toneCn } from "./cn";
import { ToneEmptyState } from "./empty-state";
import { formatToneNumber, type ToneLocale } from "./format";
import {
  resolveToneTransition,
  TONE_DURATIONS,
  TONE_EASE_OUT,
  TONE_INSTANT_TRANSITION,
  TONE_REDUCED_TRANSITION,
  TONE_SPRING_GENTLE,
  TONE_SPRING_SNAPPY,
  TONE_STAGGER,
  toneStaggerDelay,
} from "./motion-tokens";
import { isImeComposing, useToneLocale, useToneMotionMode } from "./runtime";
import { ToneBadge } from "./ui/badge";
import { ToneButton } from "./ui/button";
import { ToneRollingNumber } from "./ui/rolling-number";
import { ToneSegmentedControl } from "./ui/segmented-control";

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
