import {
  ToneAgentTree,
  type ToneAgentTreeNode,
  ToneTokenMeter,
} from "@registry/systems/brands/tone/modules/ai";
import {
  ToneBarChart,
  type ToneChartPointClickPayload,
  ToneChartSyncProvider,
  ToneDonutChart,
  type ToneHeatmapCell,
  ToneHeatmapGrid,
  ToneLineAreaChart,
  ToneRadialGauge,
} from "@registry/systems/brands/tone/modules/charts";
import { triggerToneSound } from "@registry/systems/brands/tone/modules/format";
import {
  TONE_EXIT_TRANSITION,
  TONE_SPRING_SNAPPY,
} from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { ToneApprovalCard } from "@registry/systems/brands/tone/modules/ui/approval-card";
import { ToneKpiCard } from "@registry/systems/brands/tone/modules/ui/kpi-card";
import type { ToneModelOption } from "@registry/systems/brands/tone/modules/ui/model-switcher";
import { TonePromptComposer } from "@registry/systems/brands/tone/modules/ui/prompt-composer";
import { ToneRollingNumber } from "@registry/systems/brands/tone/modules/ui/rolling-number";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSpinner } from "@registry/systems/brands/tone/modules/ui/spinner";
import { ToneThinkingShimmer } from "@registry/systems/brands/tone/modules/ui/thinking-shimmer";
import {
  ToneToolTrace,
  type ToneToolTraceStep,
} from "@registry/systems/brands/tone/modules/ui/tool-trace";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, RotateCw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import * as React from "react";
import { COMPONENT_CATALOG_INDEX } from "@/components/docs/catalog-index";
import { type HomeSceneProps, useIsCompactViewport } from "@/components/home/scene-kit";
import { SiteCopyButton } from "@/components/site/code";
import { SYSTEM_TOPICS } from "@/components/system/system-topics";
import { isChineseLocale } from "@/lib/i18n";
import {
  getLocalizedAiRoute,
  getLocalizedComponentsRoute,
  getLocalizedSkillRoute,
  getLocalizedSystemRoute,
} from "@/lib/locale-url";
import { preloadRouteSection } from "@/routes/route-loaders";

/* ==========================================================================
 * Scene 15 — Synchronized Archival Data Visualization (3-Beat Live Morph)
 * ========================================================================== */

const CHART_LABELS = ["01", "02", "03", "04", "05", "06", "07", "08"] as const;

type ChartHorizon = "7d" | "30d" | "90d";
const CHART_BEAT_HORIZONS: ReadonlyArray<ChartHorizon> = ["7d", "30d", "90d"];

type DonutTriple = readonly [number, number, number];

const CHART_SNAPSHOTS: Record<
  ChartHorizon,
  {
    line: ReadonlyArray<{
      id: string;
      label: string;
      data: ReadonlyArray<number>;
      colorVar: string;
      area?: boolean;
      dashed?: boolean;
    }>;
    bar: ReadonlyArray<{
      id: string;
      label: string;
      data: ReadonlyArray<number>;
      colorVar: string;
    }>;
    gauge: number;
    gaugeByMoment: ReadonlyArray<number>;
    donut: DonutTriple;
    donutByMoment: ReadonlyArray<DonutTriple>;
  }
> = {
  "7d": {
    line: [
      {
        id: "p95",
        label: "P95",
        data: [78, 71, 64, 59, 52, 46, 42, 39],
        colorVar: "var(--tone-chart-1)",
        area: true,
      },
      {
        id: "p50",
        label: "P50",
        data: [44, 41, 37, 34, 30, 27, 24, 21],
        colorVar: "var(--tone-accent)",
        dashed: true,
      },
    ],
    bar: [
      {
        id: "vol",
        label: "OPS",
        data: [38, 49, 56, 62, 71, 68, 84, 92],
        colorVar: "var(--tone-chart-1)",
      },
    ],
    gauge: 96,
    gaugeByMoment: [74, 79, 84, 88, 91, 93, 95, 96],
    donut: [90, 9, 1],
    donutByMoment: [
      [68, 22, 10],
      [72, 20, 8],
      [76, 17, 7],
      [80, 15, 5],
      [83, 13, 4],
      [86, 11, 3],
      [88, 10, 2],
      [90, 9, 1],
    ],
  },
  "30d": {
    line: [
      {
        id: "p95",
        label: "P95",
        data: [88, 82, 74, 68, 63, 55, 48, 41],
        colorVar: "var(--tone-chart-1)",
        area: true,
      },
      {
        id: "p50",
        label: "P50",
        data: [52, 47, 45, 39, 36, 31, 28, 24],
        colorVar: "var(--tone-accent)",
        dashed: true,
      },
    ],
    bar: [
      {
        id: "vol",
        label: "OPS",
        data: [54, 62, 58, 74, 69, 82, 79, 95],
        colorVar: "var(--tone-chart-1)",
      },
    ],
    gauge: 92,
    gaugeByMoment: [68, 73, 78, 82, 85, 88, 90, 92],
    donut: [84, 12, 4],
    donutByMoment: [
      [64, 24, 12],
      [68, 22, 10],
      [71, 20, 9],
      [75, 17, 8],
      [78, 16, 6],
      [80, 15, 5],
      [82, 13, 5],
      [84, 12, 4],
    ],
  },
  "90d": {
    line: [
      {
        id: "p95",
        label: "P95",
        data: [96, 86, 79, 71, 61, 52, 44, 36],
        colorVar: "var(--tone-chart-1)",
        area: true,
      },
      {
        id: "p50",
        label: "P50",
        data: [60, 54, 48, 42, 35, 29, 25, 19],
        colorVar: "var(--tone-accent)",
        dashed: true,
      },
    ],
    bar: [
      {
        id: "vol",
        label: "OPS",
        data: [29, 44, 52, 66, 74, 81, 88, 98],
        colorVar: "var(--tone-chart-1)",
      },
    ],
    gauge: 99,
    gaugeByMoment: [64, 71, 77, 83, 89, 94, 97, 99],
    donut: [92, 6, 2],
    donutByMoment: [
      [66, 23, 11],
      [71, 20, 9],
      [76, 17, 7],
      [80, 14, 6],
      [84, 12, 4],
      [87, 10, 3],
      [90, 8, 2],
      [92, 6, 2],
    ],
  },
};

function buildDonutSegments(triple: DonutTriple, isZh: boolean) {
  return [
    {
      id: "canvas",
      label: isZh ? "留白" : "Canvas",
      value: triple[0],
      colorVar: "var(--tone-chart-2)",
    },
    {
      id: "ink",
      label: isZh ? "墨色" : "Ink",
      value: triple[1],
      colorVar: "var(--tone-chart-1)",
    },
    {
      id: "accent",
      label: isZh ? "点睛" : "Accent",
      value: triple[2],
      colorVar: "var(--tone-accent)",
    },
  ] as const;
}

export function ChartsScene({ locale, beat = 0 }: HomeSceneProps) {
  const isZh = isChineseLocale(locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const pillTransition = useToneMotionTransition(TONE_SPRING_SNAPPY);
  const isCompact = useIsCompactViewport();
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const hasInteractedRef = React.useRef(false);
  const hasSweptRef = React.useRef(false);
  const sweepTimersRef = React.useRef<number[]>([]);

  const [horizon, setHorizon] = React.useState<ChartHorizon>(
    () => CHART_BEAT_HORIZONS[beat] ?? "7d"
  );
  const [hoverIndex, setHoverIndex] = React.useState<number | null>(null);
  const [pinnedIndex, setPinnedIndex] = React.useState<number | null>(null);
  const [demoIndex, setDemoIndex] = React.useState<number | null>(null);

  const clearTimers = React.useCallback(() => {
    for (const id of sweepTimersRef.current) {
      window.clearTimeout(id);
    }
    sweepTimersRef.current = [];
  }, []);

  React.useEffect(() => clearTimers, [clearTimers]);

  const startDemoSweep = React.useCallback(
    (stops: ReadonlyArray<number>) => {
      clearTimers();
      if (reduced || hasInteractedRef.current) {
        setDemoIndex(null);
        return;
      }
      stops.forEach((ptIdx, step) => {
        const id = window.setTimeout(
          () => {
            if (!hasInteractedRef.current) setDemoIndex(ptIdx);
          },
          220 + step * 320
        );
        sweepTimersRef.current.push(id);
      });
      const clearId = window.setTimeout(
        () => {
          setDemoIndex(null);
        },
        220 + stops.length * 320 + 520
      );
      sweepTimersRef.current.push(clearId);
    },
    [clearTimers, reduced]
  );

  // Run the arrival sync preview only once the scene actually scrolls into view
  React.useEffect(() => {
    if (reduced || hasSweptRef.current || hasInteractedRef.current) return;
    const node = stageRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasSweptRef.current && !hasInteractedRef.current) {
            hasSweptRef.current = true;
            startDemoSweep([1, 4, 6]);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reduced, startDemoSweep]);

  React.useEffect(() => {
    const nextHorizon = CHART_BEAT_HORIZONS[beat] ?? "7d";
    setHorizon(nextHorizon);
    if (beat > 0) {
      startDemoSweep(beat === 1 ? [2, 5] : [3, 7]);
    }
  }, [beat, startDemoSweep]);

  const handleToggleMoment = React.useCallback(
    (idx: number) => {
      clearTimers();
      hasInteractedRef.current = true;
      setDemoIndex(null);
      triggerToneSound("tick");
      setPinnedIndex((prev) => {
        const next = prev === idx ? null : idx;
        if (next === null) setHoverIndex(null);
        return next;
      });
    },
    [clearTimers]
  );

  const handlePointClick = React.useCallback(
    (payload: ToneChartPointClickPayload) => {
      handleToggleMoment(payload.index);
    },
    [handleToggleMoment]
  );

  const activeIndex = hoverIndex ?? pinnedIndex ?? demoIndex;
  const activeLabel = activeIndex !== null ? CHART_LABELS[activeIndex] : undefined;
  const snap = CHART_SNAPSHOTS[horizon];
  const activeGauge =
    activeIndex !== null ? (snap.gaugeByMoment[activeIndex] ?? snap.gauge) : snap.gauge;
  const activeDonutTriple =
    activeIndex !== null ? (snap.donutByMoment[activeIndex] ?? snap.donut) : snap.donut;
  const activeDonutSegments = React.useMemo(
    () => buildDonutSegments(activeDonutTriple, isZh),
    [activeDonutTriple, isZh]
  );

  return (
    <ToneChartSyncProvider
      activeIndex={activeIndex}
      onActiveIndexChange={(idx) => {
        if (idx !== null) {
          clearTimers();
          hasInteractedRef.current = true;
          setDemoIndex(null);
        }
        setHoverIndex(idx);
      }}
    >
      <div ref={stageRef} className="flex w-full flex-col gap-3.5 sm:gap-5">
        <div className="grid w-full grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-[1.35fr_0.65fr]">
          {/* Left: Synchronized Line-Area + Bar Pair (Click / Tap / Hover / Drag-Scrub) */}
          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-card)] sm:p-6 dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
              <ToneLineAreaChart
                key={`line-${horizon}`}
                labels={CHART_LABELS}
                series={snap.line}
                height={isCompact ? 124 : 176}
                syncId="tone-home-charts"
                showLegend={false}
                onPointClick={handlePointClick}
                locale={locale}
              />
            </div>

            <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-card)] sm:p-6 dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
              <ToneBarChart
                key={`bar-${horizon}`}
                labels={CHART_LABELS}
                series={snap.bar}
                height={isCompact ? 132 : 152}
                syncId="tone-home-charts"
                showLegend={false}
                onPointClick={handlePointClick}
                locale={locale}
              />
            </div>
          </div>

          {/* Right: Synchronized Radial Gauge + Archival Donut (Side-by-Side on Mobile) */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-1">
            <div
              className={`flex flex-col items-center justify-between gap-2 rounded-[var(--tone-radius-xl)] border bg-[var(--tone-bg-surface)] p-3 shadow-[var(--tone-shadow-card)] transition-colors duration-[var(--tone-dur-micro)] sm:p-5 dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)] ${
                activeIndex !== null
                  ? "border-[var(--tone-border-strong)]"
                  : "border-[var(--tone-border)]"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="text-[12px] font-medium tracking-[0.02em] text-[var(--tone-ink-muted)]">
                  {isZh ? "可用率" : "SLA"}
                </span>
                <span
                  className={`tone-tabular inline-flex items-center gap-1 rounded-[var(--tone-radius-pill)] px-2 py-0.5 text-[12px] font-medium transition-colors duration-[var(--tone-dur-micro)] ${
                    activeIndex !== null
                      ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                      : "bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]"
                  }`}
                >
                  {activeLabel ?? horizon.toUpperCase()}
                </span>
              </div>
              <div className="flex flex-1 items-center justify-center py-0.5">
                <ToneRadialGauge
                  value={activeGauge}
                  max={100}
                  variant="semi"
                  size={isCompact ? 116 : 176}
                  thickness={isCompact ? 10 : 13}
                  colorVar="var(--tone-accent)"
                  valueFormatter={(v) => `${v}%`}
                />
              </div>
            </div>

            <div
              className={`flex flex-col items-center justify-between gap-2 rounded-[var(--tone-radius-xl)] border bg-[var(--tone-bg-surface)] p-3 shadow-[var(--tone-shadow-card)] transition-colors duration-[var(--tone-dur-micro)] sm:p-5 dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)] ${
                activeIndex !== null
                  ? "border-[var(--tone-border-strong)]"
                  : "border-[var(--tone-border)]"
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="text-[12px] font-medium tracking-[0.02em] text-[var(--tone-ink-muted)]">
                  {isZh ? "构成占比" : "Mix"}
                </span>
                <span
                  className={`tone-tabular inline-flex items-center gap-1 rounded-[var(--tone-radius-pill)] px-2 py-0.5 text-[12px] font-medium transition-colors duration-[var(--tone-dur-micro)] ${
                    activeIndex !== null
                      ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                      : "bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)]"
                  }`}
                >
                  {activeLabel ?? horizon.toUpperCase()}
                </span>
              </div>
              <div className="flex flex-1 items-center justify-center py-0.5">
                <ToneDonutChart
                  segments={activeDonutSegments}
                  size={isCompact ? 102 : 148}
                  thickness={isCompact ? 13 : 17}
                  centerValue={
                    <span className="inline-flex items-baseline text-[16px] sm:text-[18px]">
                      <ToneRollingNumber value={activeDonutTriple[0]} />
                      <span className="text-[var(--tone-ink-muted)]">/</span>
                      <ToneRollingNumber value={activeDonutTriple[1]} />
                      <span className="text-[var(--tone-ink-muted)]">/</span>
                      <ToneRollingNumber value={activeDonutTriple[2]} />
                    </span>
                  }
                  showLegend={false}
                  locale={locale}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
          <ToneSegmentedControl<ChartHorizon>
            ariaLabel={isZh ? "时间范围" : "Time horizon"}
            size="sm"
            value={horizon}
            onChange={(next) => {
              clearTimers();
              hasInteractedRef.current = true;
              setDemoIndex(null);
              setHoverIndex(null);
              setHorizon(next);
            }}
            options={[
              { value: "7d", label: "7D" },
              { value: "30d", label: "30D" },
              { value: "90d", label: "90D" },
            ]}
          />

          <div
            role="group"
            aria-label={isZh ? "轻触任意时刻" : "Inspect any moment"}
            className="inline-flex max-w-full items-center gap-0.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-0.5 shadow-[var(--tone-shadow-xs)]"
          >
            {CHART_LABELS.map((lbl, idx) => {
              const isActive = activeIndex === idx;
              const isPinned = pinnedIndex === idx;
              return (
                <button
                  key={lbl}
                  type="button"
                  aria-pressed={isPinned}
                  aria-label={
                    isZh
                      ? `${isPinned ? "取消锁定" : "查看"}时刻 ${lbl}`
                      : `${isPinned ? "Unpin" : "Inspect"} moment ${lbl}`
                  }
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "touch") {
                      clearTimers();
                      hasInteractedRef.current = true;
                      setDemoIndex(null);
                      setHoverIndex(idx);
                    }
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType !== "touch") {
                      setHoverIndex(null);
                    }
                  }}
                  onClick={() => handleToggleMoment(idx)}
                  className={`tone-focus tone-tabular relative inline-flex h-7 min-w-[30px] cursor-pointer items-center justify-center rounded-[var(--tone-radius-pill)] px-2 text-[12px] transition-colors duration-[var(--tone-dur-micro)] sm:min-w-[34px] sm:px-2.5 sm:text-[13px] ${
                    isActive
                      ? "font-semibold text-[var(--tone-ink-on-primary)]"
                      : "font-medium text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="charts-scene-moment-pill"
                      transition={pillTransition}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)]"
                    />
                  )}
                  <span className="relative z-10">{lbl}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </ToneChartSyncProvider>
  );
}

/* ==========================================================================
 * Scene 16 — Archival Telemetry KPIs & Activity Heatmap Matrix (2 Beats)
 * ========================================================================== */

type TelemetryWindow = "7d" | "30d";

interface TelemetrySnapshot {
  p95: number;
  p95Delta: string;
  p95Spark: ReadonlyArray<number>;
  wcag: number;
  wcagDelta: string;
  wcagSpark: ReadonlyArray<number>;
  tokens: number;
  tokensDelta: string;
  tokensSpark: ReadonlyArray<number>;
}

const TELEMETRY_SEED_SNAPSHOT: TelemetrySnapshot = {
  p95: 44,
  p95Delta: "-8%",
  p95Spark: [54, 51, 49, 48, 46, 45, 44],
  wcag: 16.8,
  wcagDelta: "AAA",
  wcagSpark: [16.1, 16.2, 16.4, 16.5, 16.6, 16.7, 16.8],
  tokens: 96,
  tokensDelta: "+4",
  tokensSpark: [82, 85, 88, 90, 92, 94, 96],
};

const TELEMETRY_SNAPSHOTS: Record<TelemetryWindow, TelemetrySnapshot> = {
  "7d": {
    p95: 39,
    p95Delta: "-14%",
    p95Spark: [52, 48, 46, 44, 42, 40, 39],
    wcag: 17.4,
    wcagDelta: "AAA",
    wcagSpark: [16.5, 16.7, 16.9, 17.0, 17.1, 17.3, 17.4],
    tokens: 110,
    tokensDelta: "+12",
    tokensSpark: [94, 96, 99, 102, 104, 108, 110],
  },
  "30d": {
    p95: 28,
    p95Delta: "-28%",
    p95Spark: [46, 42, 38, 35, 32, 29, 28],
    wcag: 18.2,
    wcagDelta: "+0.8",
    wcagSpark: [17.1, 17.3, 17.5, 17.8, 17.9, 18.1, 18.2],
    tokens: 124,
    tokensDelta: "+14",
    tokensSpark: [104, 108, 112, 115, 118, 121, 124],
  },
};

const HEATMAP_WEEKS_DESKTOP = 52;
const HEATMAP_WEEKS_MOBILE = 16;

function formatUtcIsoDate(ms: number): string {
  const d = new Date(ms);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, "0");
  const day = String(d.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function buildArchivalHeatmap(mode: TelemetryWindow): ReadonlyArray<ToneHeatmapCell> {
  const totalDays = HEATMAP_WEEKS_DESKTOP * 7;
  const startMs = Date.UTC(2025, 11, 16);
  const dayMs = 86_400_000;
  const cells: ToneHeatmapCell[] = [];

  for (let i = 0; i < totalDays; i++) {
    const week = Math.floor(i / 7);
    const weekday = i % 7;
    const isWeekend = weekday === 0 || weekday === 6;
    const waveA = (Math.sin(week * 0.42 + weekday * 0.65) + 1) * 0.5;
    const waveB = (Math.cos(week * 0.19 - weekday * 0.48) + 1) * 0.5;
    const hash = ((week * 31 + weekday * 17 + 7) % 13) / 12;
    const signal = waveA * 0.36 + waveB * 0.24 + hash * 0.4;

    let count: number;
    if (mode === "7d") {
      // Calm archival baseline: crisp sparse cadence with a calibrated 24-event ceiling
      if (isWeekend && signal < 0.62) {
        count = 0;
      } else if (signal < 0.36) {
        count = 0;
      } else if (signal < 0.58) {
        count = Math.round(2 + ((signal - 0.36) / 0.22) * 4);
      } else if (signal < 0.74) {
        count = Math.round(7 + ((signal - 0.58) / 0.16) * 5);
      } else if (signal < 0.86) {
        count = Math.round(13 + ((signal - 0.74) / 0.12) * 5);
      } else {
        count = Math.min(24, Math.round(19 + ((signal - 0.86) / 0.14) * 5));
      }
      // Anchor identical 24-event max inside both desktop & mobile slices so bucket ratios stay true
      if (week === HEATMAP_WEEKS_DESKTOP - 4 && weekday === 3) count = 24;
    } else {
      // 30D peak density: sustained high-cadence bands with rich 5-tier tonal relief
      if (isWeekend && signal < 0.28) {
        count = 0;
      } else if (signal < 0.16) {
        count = 0;
      } else if (signal < 0.34) {
        count = Math.round(2 + ((signal - 0.16) / 0.18) * 4);
      } else if (signal < 0.54) {
        count = Math.round(7 + ((signal - 0.34) / 0.2) * 5);
      } else if (signal < 0.74) {
        count = Math.round(13 + ((signal - 0.54) / 0.2) * 5);
      } else {
        count = Math.min(24, Math.round(19 + ((signal - 0.74) / 0.26) * 5));
      }
      if (week === HEATMAP_WEEKS_DESKTOP - 2 && weekday === 4) count = 24;
    }

    cells.push({
      date: formatUtcIsoDate(startMs + i * dayMs),
      count,
    });
  }

  return cells;
}

const TELEMETRY_HEATMAPS: Record<TelemetryWindow, ReadonlyArray<ToneHeatmapCell>> = {
  "7d": buildArchivalHeatmap("7d"),
  "30d": buildArchivalHeatmap("30d"),
};

export function TelemetryScene({ locale, beat = 0, direction = 1 }: HomeSceneProps) {
  const isZh = isChineseLocale(locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const isCompact = useIsCompactViewport();

  const [windowKey, setWindowKey] = React.useState<TelemetryWindow>(() =>
    beat === 1 ? "30d" : "7d"
  );
  const [entered, setEntered] = React.useState(() => reduced);
  const entryTimerRef = React.useRef<number | null>(null);
  const didMountRef = React.useRef(false);

  const clearEntryTimer = React.useCallback(() => {
    if (entryTimerRef.current !== null) {
      window.clearTimeout(entryTimerRef.current);
      entryTimerRef.current = null;
    }
  }, []);

  React.useEffect(() => clearEntryTimer, [clearEntryTimer]);

  React.useEffect(() => {
    clearEntryTimer();
    const targetWindow: TelemetryWindow = beat === 1 ? "30d" : "7d";

    if (!didMountRef.current) {
      didMountRef.current = true;
      if (reduced) {
        setEntered(true);
        setWindowKey(targetWindow);
        return;
      }
      // Alive arrival (~150ms): roll KPI numbers into target beat smoothly
      entryTimerRef.current = window.setTimeout(() => {
        entryTimerRef.current = null;
        setEntered(true);
        setWindowKey(targetWindow);
      }, 150);
      return;
    }

    setEntered(true);
    setWindowKey(targetWindow);
  }, [beat, reduced, clearEntryTimer]);

  const activeSnap: TelemetrySnapshot = entered
    ? TELEMETRY_SNAPSHOTS[windowKey]
    : direction > 0
      ? TELEMETRY_SEED_SNAPSHOT
      : TELEMETRY_SNAPSHOTS[beat === 1 ? "7d" : "30d"];

  const fullHeatmap = TELEMETRY_HEATMAPS[windowKey];
  const visibleHeatmap = isCompact ? fullHeatmap.slice(-HEATMAP_WEEKS_MOBILE * 7) : fullHeatmap;

  return (
    <div className="flex w-full flex-col gap-3.5 sm:gap-5">
      {/* Top Row: 3 Live Archival Telemetry KPIs */}
      <div className="grid w-full grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-3">
        <ToneKpiCard
          label="P95"
          value={activeSnap.p95}
          suffix="ms"
          delta={activeSnap.p95Delta}
          deltaTone="success"
          sparkline={activeSnap.p95Spark}
          sparklineAnimate
          locale={locale}
          className="col-span-2 p-3.5 sm:p-5 lg:col-span-1"
        />

        <ToneKpiCard
          label="WCAG"
          value={activeSnap.wcag}
          decimals={1}
          suffix=":1"
          delta={activeSnap.wcagDelta}
          deltaTone="success"
          sparkline={isCompact ? undefined : activeSnap.wcagSpark}
          sparklineAnimate
          locale={locale}
          className="p-3.5 sm:p-5"
        />

        <ToneKpiCard
          label="Tokens"
          value={activeSnap.tokens}
          delta={activeSnap.tokensDelta}
          deltaTone="success"
          sparkline={isCompact ? undefined : activeSnap.tokensSpark}
          sparklineAnimate
          locale={locale}
          className="p-3.5 sm:p-5"
        />
      </div>

      {/* Bottom Hero: Monochrome / Accent Archival Activity Matrix */}
      <div className="flex flex-col items-center rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-card)] sm:p-6 dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
        <div className="w-full max-w-[256px] sm:max-w-[832px]">
          <ToneHeatmapGrid
            data={visibleHeatmap}
            unitLabel={isZh ? "次校验" : "audits"}
            locale={locale}
          />
        </div>
      </div>

      {/* Quiet Window Control */}
      <div className="flex justify-start">
        <ToneSegmentedControl<TelemetryWindow>
          ariaLabel={isZh ? "统计窗口" : "Telemetry window"}
          size="sm"
          value={windowKey}
          onChange={(next) => {
            clearEntryTimer();
            setEntered(true);
            setWindowKey(next);
          }}
          options={[
            { value: "7d", label: "7D" },
            { value: "30d", label: "30D" },
          ]}
        />
      </div>
    </div>
  );
}

/* ==========================================================================
 * Scene 17 — AI Reasoning Tree & Human-in-the-Loop Approval Gate (2 Beats)
 * ========================================================================== */

type GovernanceTreePhase = "boot" | "active" | "settled" | "halted";
type ApprovalStatus = "pending" | "approved" | "rejected";

function buildGovernanceNodes(phase: GovernanceTreePhase): ReadonlyArray<ToneAgentTreeNode> {
  const isBoot = phase === "boot";
  const isSettled = phase === "settled";
  const isHalted = phase === "halted";

  return [
    {
      id: "orchestrator",
      name: "tone-agent",
      role: "planner",
      status: isSettled || isHalted ? "done" : "running",
      startMs: 0,
      durationMs: isBoot ? 320 : isSettled ? 1180 : 740,
      tokens: isBoot ? 420 : isSettled ? 1840 : 1280,
      input: { command: "tone.mjs theme", target: "tokens.css" },
      output: isSettled ? { status: "approved", files: ["tokens.css", "theme.json"] } : undefined,
      children: [
        {
          id: "oklch-derive",
          name: "oklch-derive",
          role: "tokens",
          status: isBoot ? "running" : "done",
          startMs: 80,
          durationMs: isBoot ? 220 : 380,
          tokens: isBoot ? 310 : 640,
          input: { accent: "obsidian", canvas: "sand" },
          output: isBoot ? undefined : { wcag: "18.2:1", grade: "AAA" },
        },
        {
          id: "rfc-audit",
          name: "rfc-audit",
          role: "verify",
          status: isBoot || isHalted ? "queued" : isSettled ? "done" : "running",
          startMs: 460,
          durationMs: isBoot ? 60 : isSettled ? 480 : 280,
          tokens: isBoot ? 0 : isSettled ? 780 : 420,
          input: { rules: 24, strict: true },
          output: isSettled ? { passed: 24, failed: 0 } : undefined,
        },
      ],
    },
  ];
}

export function AiGovernanceScene({ locale, beat = 0, direction = 1 }: HomeSceneProps) {
  const isZh = isChineseLocale(locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const swapTx = useToneMotionTransition(TONE_SPRING_SNAPPY);
  const exitTx = useToneMotionTransition(TONE_EXIT_TRANSITION);

  const [treePhase, setTreePhase] = React.useState<GovernanceTreePhase>(() => {
    if (reduced) return beat === 1 ? "settled" : "active";
    if (beat === 1) return "active";
    return direction > 0 ? "boot" : "settled";
  });
  const [approvalStatus, setApprovalStatus] = React.useState<ApprovalStatus>(() =>
    reduced && beat === 1 ? "approved" : "pending"
  );

  const timerRef = React.useRef<number | null>(null);
  const didMountRef = React.useRef(false);

  const clearTimer = React.useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  React.useEffect(() => clearTimer, [clearTimer]);

  React.useEffect(() => {
    clearTimer();

    const applyBeat = () => {
      if (beat === 1) {
        setTreePhase("settled");
        setApprovalStatus("approved");
      } else {
        setTreePhase("active");
        setApprovalStatus("pending");
      }
    };

    if (!didMountRef.current) {
      didMountRef.current = true;
      if (reduced) {
        applyBeat();
        return;
      }
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        applyBeat();
      }, 150);
      return;
    }

    applyBeat();
  }, [beat, reduced, clearTimer]);

  const nodes = React.useMemo(() => buildGovernanceNodes(treePhase), [treePhase]);
  const isThinking = treePhase === "boot" || treePhase === "active";

  return (
    <div className="grid w-full grid-cols-1 items-center gap-3 sm:gap-6 lg:grid-cols-[1.12fr_0.88fr] lg:gap-8">
      {/* Left: Active Reasoning Shimmer + Hierarchical Multi-Agent Execution Tree */}
      <div className="flex min-w-0 flex-col gap-2.5 sm:gap-3.5">
        <div className="flex min-h-[42px] items-center rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2 shadow-[var(--tone-shadow-xs)] sm:px-4 dark:shadow-[var(--tone-specular-top),var(--tone-shadow-xs)]">
          <AnimatePresence mode="wait" initial={false}>
            {isThinking ? (
              <motion.div
                key="thinking"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: exitTx }}
                transition={swapTx}
                className="flex min-w-0 items-center gap-2.5"
              >
                <ToneSpinner
                  size="sm"
                  role="presentation"
                  aria-hidden="true"
                  className="shrink-0"
                />
                <ToneThinkingShimmer
                  text={
                    isZh
                      ? "正在推导 OKLCH 对比度与 52 条三层规则…"
                      : "Deriving OKLCH contrast & 52 rules…"
                  }
                  className="truncate"
                />
              </motion.div>
            ) : treePhase === "settled" ? (
              <motion.div
                key="settled"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: exitTx }}
                transition={swapTx}
                className="flex min-w-0 items-center gap-2.5"
              >
                <Check
                  size={14}
                  strokeWidth={1.5}
                  absoluteStrokeWidth
                  aria-hidden="true"
                  className="shrink-0 text-[var(--tone-success-ink)]"
                />
                <span className="tone-tabular truncate text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)]">
                  {isZh ? "三层校验通过 · 52/52 · 1.18s" : "Verified · 52/52 · 1.18s"}
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="halted"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: exitTx }}
                transition={swapTx}
                className="flex min-w-0 items-center gap-2"
              >
                <span className="tone-tabular truncate text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-muted)]">
                  {isZh ? "已暂缓写入 · tokens.css" : "Paused · tokens.css"}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <ToneAgentTree
          nodes={nodes}
          totalDurationMs={1200}
          defaultExpandedIds={["orchestrator"]}
          locale={locale}
          className="shadow-[var(--tone-shadow-card)] dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]"
        />
      </div>

      {/* Right: Human-in-the-Loop Approval Gate + Stable Reset Slot */}
      <div className="flex min-w-0 flex-col gap-2.5 sm:gap-3">
        <ToneApprovalCard
          title="tone.mjs theme"
          riskLevel="low"
          scope={["tokens.css", "theme.json"]}
          parameters={[
            { key: "--accent", value: "obsidian" },
            { key: "--canvas", value: "sand" },
          ]}
          status={approvalStatus}
          onApprove={() => {
            clearTimer();
            setApprovalStatus("approved");
            setTreePhase("settled");
          }}
          onReject={() => {
            clearTimer();
            setApprovalStatus("rejected");
            setTreePhase("halted");
          }}
          locale={locale}
          className="p-3.5 sm:p-[var(--tone-card-p)]"
        />

        <div className="flex min-h-9 justify-end">
          <AnimatePresence initial={false}>
            {approvalStatus !== "pending" && (
              <motion.button
                key="governance-reset"
                type="button"
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={
                  reduced
                    ? { opacity: 0, transition: exitTx }
                    : { opacity: 0, scale: 0.88, transition: exitTx }
                }
                transition={swapTx}
                onClick={() => {
                  clearTimer();
                  setApprovalStatus("pending");
                  setTreePhase("active");
                }}
                aria-label={isZh ? "重置审批" : "Reset approval"}
                className="tone-touch-target tone-focus tone-pressable inline-flex size-9 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
              >
                <RotateCw className="size-4" strokeWidth={1.5} absoluteStrokeWidth />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
 * Scene 18 — AI-Native Workbench Finale (Trace · Token Meter · Direct Entry)
 * ========================================================================== */

const AI_MODELS: ReadonlyArray<ToneModelOption> = [
  { value: "gemini-4", label: "Gemini 4", group: "Flagship", contextWindow: "2M" },
  { value: "claude-4.5", label: "Claude 4.5", group: "Flagship", contextWindow: "1M" },
  { value: "gpt-5", label: "GPT-5", group: "Flagship", contextWindow: "400K" },
];

const SKILL_INSTALL_CMD = "npx skills add realchendahuang/tonenote";
const WORKBENCH_MAX_TOKENS = 128_000;

export function AiWorkbenchScene({ locale, beat = 0 }: HomeSceneProps) {
  const isZh = isChineseLocale(locale);
  const motionMode = useToneMotionMode();
  const reduced = motionMode !== "normal";
  const [prompt, setPrompt] = React.useState("");
  const [model, setModel] = React.useState("gemini-4");
  const [streaming, setStreaming] = React.useState(false);
  const [runCount, setRunCount] = React.useState(0);
  const timerRef = React.useRef<number | null>(null);
  const startTimerRef = React.useRef<number | null>(null);

  const clearTimers = React.useCallback(() => {
    if (startTimerRef.current !== null) {
      window.clearTimeout(startTimerRef.current);
      startTimerRef.current = null;
    }
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  React.useEffect(() => clearTimers, [clearTimers]);

  const runTracePulse = React.useCallback((durationMs = 880) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setStreaming(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setStreaming(false);
      setRunCount((c) => c + 1);
    }, durationMs);
  }, []);

  React.useEffect(() => {
    clearTimers();
    if (beat === 1) {
      setModel("claude-4.5");
      setPrompt("audit --strict --oklch");
      if (!reduced) {
        startTimerRef.current = window.setTimeout(() => {
          startTimerRef.current = null;
          runTracePulse(920);
        }, 140);
      } else {
        setStreaming(false);
      }
    } else {
      setModel("gemini-4");
      setPrompt("");
      if (!reduced) {
        startTimerRef.current = window.setTimeout(() => {
          startTimerRef.current = null;
          runTracePulse(860);
        }, 160);
      } else {
        setStreaming(false);
      }
    }
  }, [beat, reduced, clearTimers, runTracePulse]);

  const steps = React.useMemo<ReadonlyArray<ToneToolTraceStep>>(
    () => [
      {
        id: "sync",
        tool: "tone.mjs",
        label: "SKILL.md · llms.txt",
        status: "done",
        durationMs: 42,
      },
      {
        id: "audit",
        tool: "audit + verify",
        label: streaming ? "52 rules (24+16+12)" : "52 / 52",
        status: streaming ? "running" : "done",
        durationMs: streaming ? undefined : 18 + runCount,
        diff: [
          { kind: "del", line: "border-radius: 12px;" },
          {
            kind: "add",
            line: "border-radius: var(--tone-radius-xl); corner-shape: superellipse(1.75);",
          },
        ],
      },
    ],
    [streaming, runCount]
  );

  const tokenTelemetry = React.useMemo(() => {
    const activeModelLabel = AI_MODELS.find((m) => m.value === model)?.label ?? model;
    if (streaming) {
      return {
        modelLabel: activeModelLabel,
        usedTokens: 58_880,
        breakdown: { system: 4_800, history: 16_280, files: 28_400, output: 9_400 },
        cacheHitRate: 0.88,
        estimatedCostUsd: 0.068,
        tokensPerSec: 142,
      };
    }
    if (beat === 1 || model === "claude-4.5") {
      return {
        modelLabel: activeModelLabel,
        usedTokens: 46_080,
        breakdown: { system: 5_200, history: 12_880, files: 21_200, output: 6_800 },
        cacheHitRate: 0.91,
        estimatedCostUsd: 0.056,
        tokensPerSec: 132,
      };
    }
    return {
      modelLabel: activeModelLabel,
      usedTokens: 35_840,
      breakdown: { system: 4_800, history: 10_240, files: 16_400, output: 4_400 },
      cacheHitRate: 0.84,
      estimatedCostUsd: 0.042,
      tokensPerSec: 118,
    };
  }, [beat, model, streaming]);

  const contextPercent = Math.round((tokenTelemetry.usedTokens / WORKBENCH_MAX_TOKENS) * 100);

  const handleSubmit = () => {
    clearTimers();
    setPrompt("");
    runTracePulse(1050);
  };

  return (
    <div className="flex w-full flex-col gap-3.5 sm:gap-6">
      {/* Live AI-Native Workbench Stage */}
      <div className="flex flex-col gap-3.5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-card)] sm:gap-5 sm:p-8 dark:shadow-[var(--tone-specular-top),var(--tone-shadow-card)]">
        <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] pb-2.5 sm:pb-3">
          <span className="truncate font-mono text-[13px] font-medium text-[var(--tone-ink-secondary)]">
            {tokenTelemetry.modelLabel}
          </span>
          <ToneTokenMeter
            usedTokens={tokenTelemetry.usedTokens}
            maxTokens={WORKBENCH_MAX_TOKENS}
            breakdown={tokenTelemetry.breakdown}
            cacheHitRate={tokenTelemetry.cacheHitRate}
            estimatedCostUsd={tokenTelemetry.estimatedCostUsd}
            tokensPerSec={tokenTelemetry.tokensPerSec}
            model={tokenTelemetry.modelLabel}
            align="end"
            locale={locale}
          />
        </div>

        <ToneToolTrace steps={steps} defaultOpen locale={locale} />

        <TonePromptComposer
          value={prompt}
          onChange={(next) => {
            clearTimers();
            setPrompt(next);
          }}
          onSubmit={handleSubmit}
          onStop={() => {
            clearTimers();
            setStreaming(false);
          }}
          streaming={streaming}
          placeholder={isZh ? "输入指令，回车运行审计…" : "Type a prompt and press Enter…"}
          models={AI_MODELS}
          model={model}
          onModelChange={(next) => {
            clearTimers();
            setModel(next);
          }}
          contextPercent={contextPercent}
          stickyKeyboard={false}
          locale={locale}
        />
      </div>

      {/* Whisper-Quiet Single Install & Explore Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex max-w-full min-w-0 items-center gap-2.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] py-1 pr-1 pl-3.5">
          <span
            aria-hidden="true"
            className="font-mono text-[13px] text-[var(--tone-ink-muted)] select-none"
          >
            $
          </span>
          <code className="tone-no-scrollbar min-w-0 overflow-x-auto font-mono text-[13px] whitespace-nowrap text-[var(--tone-ink)]">
            {SKILL_INSTALL_CMD}
          </code>
          <SiteCopyButton text={SKILL_INSTALL_CMD} locale={locale} className="shrink-0" />
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[14px] font-medium">
          <Link
            to={getLocalizedComponentsRoute(locale)}
            onPointerEnter={() => preloadRouteSection("components")}
            onFocus={() => preloadRouteSection("components")}
            className="tone-focus group inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
          >
            <span>
              {COMPONENT_CATALOG_INDEX.length} {isZh ? "组件" : "Components"}
            </span>
            <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
          </Link>
          <Link
            to={getLocalizedSystemRoute(locale)}
            onPointerEnter={() => preloadRouteSection("system")}
            onFocus={() => preloadRouteSection("system")}
            className="tone-focus group inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
          >
            <span>
              {SYSTEM_TOPICS.length} {isZh ? "规范" : "Specs"}
            </span>
            <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
          </Link>
          <Link
            to={getLocalizedSkillRoute(locale)}
            onPointerEnter={() => preloadRouteSection("skill")}
            onFocus={() => preloadRouteSection("skill")}
            className="tone-focus group inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
          >
            <span>Skill</span>
            <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
          </Link>
          <Link
            to={getLocalizedAiRoute(locale)}
            onPointerEnter={() => preloadRouteSection("ai")}
            onFocus={() => preloadRouteSection("ai")}
            className="tone-focus group inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[var(--tone-ink)]"
          >
            <span>AI</span>
            <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
          </Link>
        </div>
      </div>
    </div>
  );
}
