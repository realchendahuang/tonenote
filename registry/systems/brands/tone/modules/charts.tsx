"use client";

import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { useReducedMotion, useToneLocale } from "../primitives";
import { formatToneNumber } from "./format";
import { TONE_EASE_OUT, TONE_SPRING_GENTLE } from "./motion-tokens";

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
