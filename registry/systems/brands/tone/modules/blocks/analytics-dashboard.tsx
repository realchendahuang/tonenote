"use client";

import { Search } from "lucide-react";
import * as React from "react";
import { ToneBarChart, ToneLineAreaChart } from "../charts";
import { toneCn } from "../cn";
import { ToneVirtualDataGrid, type ToneVirtualGridColumn } from "../data-grid";
import { formatToneNumber, type ToneLocale } from "../format";
import { TONE_ICON_STROKE } from "../icons";
import { ToneFilterBar, type ToneFilterFieldDef, type ToneFilterRule } from "../patterns";
import { isImeComposing, useToneLocale } from "../runtime";
import { ToneInput } from "../ui/input";
import { ToneKpiCard } from "../ui/kpi-card";
import { ToneSegmentedControl } from "../ui/segmented-control";
import { stringifyBlockFieldValue } from "./shared";

/* --- 4. ToneAnalyticsDashboardBlock --- */

interface TelemetryRow extends Record<string, unknown> {
  id: string;
  service: string;
  region: string;
  status: "healthy" | "degraded";
  p95Ms: number;
  rps: number;
  cachePct: number;
  errorRatePct?: number;
  lastHeartbeatSec?: number;
}

const TELEMETRY_SERVICES = [
  "edge-router",
  "auth-gateway",
  "media-proxy",
  "sync-worker",
  "billing-api",
  "search-index",
] as const;

const TELEMETRY_REGIONS = ["HKG", "SIN", "NRT", "SJC", "FRA", "LHR"] as const;

const BASE_COLUMN_LAYOUT = [
  { id: "id", base: 136, min: 124 },
  { id: "service", base: 196, min: 152 },
  { id: "region", base: 116, min: 104 },
  { id: "status", base: 134, min: 118 },
  { id: "p95Ms", base: 148, min: 132 },
  { id: "rps", base: 134, min: 112 },
  { id: "cachePct", base: 154, min: 136 },
  { id: "errorRatePct", base: 148, min: 132 },
  { id: "lastHeartbeatSec", base: 208, min: 150 },
] as const;

const BASE_COLUMN_SUM = BASE_COLUMN_LAYOUT.reduce((sum, col) => sum + col.base, 0);
const MIN_COLUMN_SUM = BASE_COLUMN_LAYOUT.reduce((sum, col) => sum + col.min, 0);

function computeBalancedColumnSizes(containerWidth: number): Record<string, number> {
  if (containerWidth <= 0) {
    return Object.fromEntries(BASE_COLUMN_LAYOUT.map((c) => [c.id, c.base]));
  }
  const innerWidth = Math.max(0, Math.floor(containerWidth - 2));
  if (innerWidth < MIN_COLUMN_SUM) {
    return Object.fromEntries(BASE_COLUMN_LAYOUT.map((c) => [c.id, c.min]));
  }

  const ratio = innerWidth / BASE_COLUMN_SUM;
  const sizes: Record<string, number> = {};
  let allocated = 0;

  for (let i = 0; i < BASE_COLUMN_LAYOUT.length; i++) {
    const col = BASE_COLUMN_LAYOUT[i]!;
    if (i === BASE_COLUMN_LAYOUT.length - 1) {
      sizes[col.id] = Math.max(col.min, innerWidth - allocated);
    } else {
      const next = Math.max(col.min, Math.floor(col.base * ratio));
      sizes[col.id] = next;
      allocated += next;
    }
  }
  return sizes;
}

function renderTelemetryStatusCell(row: TelemetryRow, isZh: boolean) {
  if (row.status === "degraded") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] bg-[var(--tone-warning-soft)] px-2 py-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-warning-ink)]">
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--tone-warning)]"
        />
        <span>{isZh ? "降级" : "Degraded"}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--tone-border-strong)]"
      />
      <span>{isZh ? "正常" : "Healthy"}</span>
    </span>
  );
}

function formatHeartbeat(sec: number, isZh: boolean): string {
  if (sec < 60) {
    return isZh ? `${sec}s 前` : `${sec}s ago`;
  }
  const mins = Math.floor(sec / 60);
  return isZh ? `${mins}m 前` : `${mins}m ago`;
}

function buildTelemetryRows(count: number): TelemetryRow[] {
  const rows: TelemetryRow[] = Array.from({ length: count });
  for (let i = 0; i < count; i++) {
    const svc = TELEMETRY_SERVICES[i % TELEMETRY_SERVICES.length];
    const reg = TELEMETRY_REGIONS[(i * 7 + 3) % TELEMETRY_REGIONS.length];
    const degraded = i % 19 === 0;
    const errorRatePct = degraded
      ? Number((1.15 + ((i * 13) % 24) * 0.1).toFixed(2))
      : Number((0.01 + (i % 7) * 0.01).toFixed(2));
    const lastHeartbeatSec = degraded ? 14 + ((i * 5) % 42) : 1 + ((i * 3) % 12);
    rows[i] = {
      id: `${reg}-${String(i + 1).padStart(4, "0")}`,
      service: svc,
      region: reg,
      status: degraded ? "degraded" : "healthy",
      p95Ms: degraded ? 78 + (i % 34) : 24 + (i % 26),
      rps: 420 + ((i * 97) % 1840),
      cachePct: degraded ? 74 + (i % 12) : 91 + (i % 9),
      errorRatePct,
      lastHeartbeatSec,
    };
  }
  return rows;
}

export interface ToneAnalyticsDashboardBlockProps {
  /** Render inside an embedded container (default `true`); pass `false` for full-page standalone layout */
  contained?: boolean;
  /** Optional dashboard heading */
  title?: string;
  /** Optional custom telemetry rows overriding generated sample data */
  rows?: ReadonlyArray<TelemetryRow>;
  /** Number of virtualized telemetry rows to generate when `rows` is omitted (default 1000) */
  rowCount?: number;
  locale?: ToneLocale;
  className?: string;
}

export function ToneAnalyticsDashboardBlock({
  contained = true,
  title,
  rows: customRows,
  rowCount = 1000,
  locale,
  className = "",
}: ToneAnalyticsDashboardBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";

  const [range, setRange] = React.useState<"7d" | "30d" | "90d">("30d");
  const [rules, setRules] = React.useState<ToneFilterRule[]>([]);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [searchDraft, setSearchDraft] = React.useState<string | null>(null);
  const searchComposingRef = React.useRef(false);
  const displayedSearch = searchDraft ?? searchQuery;

  const gridHostRef = React.useRef<HTMLDivElement | null>(null);
  const [gridHostWidth, setGridHostWidth] = React.useState(0);

  React.useEffect(() => {
    const node = gridHostRef.current;
    if (!node) return;
    const sync = (w: number) => {
      if (w > 0) setGridHostWidth(Math.floor(w));
    };
    sync(node.getBoundingClientRect().width);
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver((entries) => {
      sync(entries[0]?.contentRect.width ?? 0);
    });
    ro.observe(node);
    return () => ro.disconnect();
  }, []);

  const allRows = React.useMemo(
    () =>
      customRows && customRows.length > 0 ? customRows : buildTelemetryRows(Math.max(50, rowCount)),
    [customRows, rowCount]
  );

  const filteredRows = React.useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allRows.filter((row) => {
      if (query) {
        const statusLabel =
          row.status === "healthy"
            ? isZh
              ? "正常 healthy"
              : "healthy"
            : isZh
              ? "降级 degraded"
              : "degraded";
        const haystack = `${row.id} ${row.service} ${row.region} ${statusLabel}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      if (rules.length === 0) return true;
      return rules.every((r) => {
        const val = stringifyBlockFieldValue(row[r.fieldId]).toLowerCase();
        const target = r.value.toLowerCase();
        if (r.operator === "is_empty") return val.trim().length === 0;
        if (!target) return true;
        if (r.operator === "is") return val === target;
        if (r.operator === "is_not") return val !== target;
        if (r.operator === "contains") return val.includes(target);
        if (r.operator === "not_contains") return !val.includes(target);
        if (r.operator === "in") {
          const items = target
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean);
          return items.length === 0 || items.includes(val);
        }
        if (r.operator === "gt") return Number(row[r.fieldId]) > Number(r.value);
        if (r.operator === "lt") return Number(row[r.fieldId]) < Number(r.value);
        return true;
      });
    });
  }, [allRows, rules, searchQuery, isZh]);

  const { regionCount, degradedCount } = React.useMemo(() => {
    const regions = new Set<string>();
    let degraded = 0;
    for (const row of filteredRows) {
      regions.add(row.region);
      if (row.status === "degraded") degraded += 1;
    }
    return { regionCount: regions.size, degradedCount: degraded };
  }, [filteredRows]);

  const kpiPreset =
    range === "7d"
      ? {
          requests: 184_290,
          p95: 34,
          cache: 96.4,
          deltaReq: 12.4,
          deltaP95: -8.2,
          edgeSeries: [42, 56, 68, 84, 79, 92],
          originSeries: [14, 18, 22, 19, 16, 15],
          p50Series: [18, 21, 26, 22],
          p95Series: [34, 39, 58, 36],
        }
      : range === "30d"
        ? {
            requests: 742_610,
            p95: 37,
            cache: 95.8,
            deltaReq: 18.6,
            deltaP95: -11.4,
            edgeSeries: [38, 52, 74, 88, 91, 96],
            originSeries: [18, 21, 25, 22, 19, 17],
            p50Series: [19, 23, 28, 24],
            p95Series: [36, 42, 64, 38],
          }
        : {
            requests: 2_198_400,
            p95: 39,
            cache: 95.1,
            deltaReq: 26.2,
            deltaP95: -6.5,
            edgeSeries: [34, 49, 66, 82, 94, 108],
            originSeries: [20, 24, 27, 23, 21, 18],
            p50Series: [21, 25, 30, 25],
            p95Series: [39, 46, 68, 41],
          };

  const filterFields = React.useMemo<ToneFilterFieldDef[]>(
    () => [
      {
        id: "status",
        label: isZh ? "状态" : "Status",
        type: "select",
        options: [
          { value: "healthy", label: isZh ? "正常" : "Healthy" },
          { value: "degraded", label: isZh ? "降级" : "Degraded" },
        ],
      },
      {
        id: "region",
        label: isZh ? "区域" : "Region",
        type: "select",
        options: TELEMETRY_REGIONS.map((r) => ({ value: r, label: r })),
      },
      {
        id: "service",
        label: isZh ? "服务" : "Service",
        type: "text",
      },
    ],
    [isZh]
  );

  const colSizes = React.useMemo(() => computeBalancedColumnSizes(gridHostWidth), [gridHostWidth]);

  const columns = React.useMemo<ToneVirtualGridColumn<TelemetryRow>[]>(
    () => [
      {
        id: "id",
        accessorKey: "id",
        header: isZh ? "节点 ID" : "Node ID",
        size: colSizes.id,
        minSize: 124,
        numeric: true,
        cell: (row) => (
          <span className="tone-tabular font-medium text-[var(--tone-ink)] tabular-nums">
            {row.id}
          </span>
        ),
      },
      {
        id: "service",
        accessorKey: "service",
        header: isZh ? "服务" : "Service",
        size: colSizes.service,
        minSize: 152,
      },
      {
        id: "region",
        accessorKey: "region",
        header: isZh ? "区域" : "Region",
        size: colSizes.region,
        minSize: 104,
      },
      {
        id: "status",
        accessorKey: "status",
        header: isZh ? "状态" : "Status",
        size: colSizes.status,
        minSize: 118,
        cell: (row) => renderTelemetryStatusCell(row, isZh),
      },
      {
        id: "p95Ms",
        accessorKey: "p95Ms",
        header: "P95 (ms)",
        size: colSizes.p95Ms,
        minSize: 132,
        align: "right",
        numeric: true,
        cell: (row) => (
          <span
            className={toneCn(
              "tone-tabular tabular-nums",
              row.status === "degraded"
                ? "font-medium text-[var(--tone-warning-ink)]"
                : "text-[var(--tone-ink-secondary)]"
            )}
          >
            {formatToneNumber(row.p95Ms, { locale: activeLocale })} ms
          </span>
        ),
      },
      {
        id: "rps",
        accessorKey: "rps",
        header: "RPS",
        size: colSizes.rps,
        minSize: 112,
        align: "right",
        numeric: true,
        cell: (row) => (
          <span className="tone-tabular text-[var(--tone-ink-secondary)] tabular-nums">
            {formatToneNumber(row.rps, { locale: activeLocale })}
          </span>
        ),
      },
      {
        id: "cachePct",
        accessorKey: "cachePct",
        header: isZh ? "缓存命中" : "Cache Hit",
        size: colSizes.cachePct,
        minSize: 136,
        align: "right",
        numeric: true,
        cell: (row) => (
          <span className="tone-tabular text-[var(--tone-ink-secondary)] tabular-nums">
            {row.cachePct}%
          </span>
        ),
      },
      {
        id: "errorRatePct",
        accessorFn: (row) => row.errorRatePct ?? (row.status === "degraded" ? 1.8 : 0.02),
        header: isZh ? "错误率" : "Error Rate",
        size: colSizes.errorRatePct,
        minSize: 132,
        align: "right",
        numeric: true,
        cell: (row) => {
          const rate = row.errorRatePct ?? (row.status === "degraded" ? 1.8 : 0.02);
          return (
            <span
              className={toneCn(
                "tone-tabular tabular-nums",
                row.status === "degraded"
                  ? "font-medium text-[var(--tone-warning-ink)]"
                  : "text-[var(--tone-ink-muted)]"
              )}
            >
              {formatToneNumber(rate, { locale: activeLocale, decimals: 2 })}%
            </span>
          );
        },
      },
      {
        id: "lastHeartbeatSec",
        accessorFn: (row) => row.lastHeartbeatSec ?? (row.status === "degraded" ? 24 : 3),
        header: isZh ? "最后心跳" : "Last Heartbeat",
        size: colSizes.lastHeartbeatSec,
        minSize: 150,
        align: "right",
        numeric: true,
        cell: (row) => {
          const sec = row.lastHeartbeatSec ?? (row.status === "degraded" ? 24 : 3);
          return (
            <span className="tone-tabular text-[var(--tone-ink-muted)] tabular-nums">
              {formatHeartbeat(sec, isZh)}
            </span>
          );
        },
      },
    ],
    [isZh, activeLocale, colSizes]
  );

  const RootTag = contained ? "div" : "main";
  const HeadingTag = contained ? "h3" : "h1";
  const totalCount = allRows.length;
  const filteredCount = filteredRows.length;

  return (
    <RootTag
      className={toneCn(
        contained
          ? undefined
          : "min-h-dvh w-full rounded-none border-0 bg-[var(--tone-bg)] shadow-none",
        className
      )}
    >
      <div
        className={
          contained
            ? "space-y-5"
            : "mx-auto w-full max-w-[1440px] space-y-6 px-5 py-7 sm:px-8 sm:py-8"
        }
      >
        {/* Top Control Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <HeadingTag
              className={toneCn(
                "font-semibold text-[var(--tone-ink)]",
                contained
                  ? "text-[length:var(--tone-text-lg)] tracking-[var(--tone-tracking-heading)]"
                  : "text-[24px] leading-[var(--tone-leading-tight)] tracking-[var(--tone-tracking-display)]"
              )}
            >
              {title ?? (isZh ? "边缘观测看板" : "Edge Telemetry")}
            </HeadingTag>
          </div>
          <ToneSegmentedControl
            variant="track"
            value={range}
            onChange={(v) => setRange(v as "7d" | "30d" | "90d")}
            ariaLabel={isZh ? "时间窗口" : "Time range"}
            className="tone-tabular border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5 tabular-nums"
            options={[
              { value: "7d", label: "7D" },
              { value: "30d", label: "30D" },
              { value: "90d", label: "90D" },
            ]}
          />
        </div>

        {/* KPI Strip powered by ToneKpiCard */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <ToneKpiCard
            label={isZh ? "边缘吞吐量" : "Edge Throughput"}
            value={kpiPreset.requests}
            delta={`+${formatToneNumber(kpiPreset.deltaReq, { locale: activeLocale, decimals: 1 })}%`}
            deltaTone="success"
            comparison={range.toUpperCase()}
            sparkline={kpiPreset.edgeSeries}
          />
          <ToneKpiCard
            label={isZh ? "全局 P95 延迟" : "Global P95 Latency"}
            value={kpiPreset.p95}
            suffix=" ms"
            delta={`${formatToneNumber(kpiPreset.deltaP95, { locale: activeLocale, decimals: 1 })}%`}
            deltaTone="success"
            comparison={isZh ? "较基线" : "vs baseline"}
            sparkline={range === "7d" ? [44, 41, 39, 36, 35, 34] : [48, 45, 42, 40, 38, 37]}
          />
          <ToneKpiCard
            label={isZh ? "缓存命中率" : "Cache Hit Ratio"}
            value={kpiPreset.cache}
            decimals={1}
            suffix="%"
            delta="SLA 95%+"
            deltaTone="neutral"
            sparkline={[94.2, 94.8, 95.1, 95.6, 95.9, kpiPreset.cache]}
          />
        </div>

        {/* Dual Neutral Charts with Titles & Explicit Y-Axis Units */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="tone-card space-y-3 rounded-[var(--tone-radius-xl)] p-4 lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-[length:var(--tone-text-base)] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {isZh ? "边缘请求流量" : "Edge Request Volume"}
              </h2>
              <span className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)] tabular-nums">
                k req/min
              </span>
            </div>
            <ToneLineAreaChart
              height={contained ? 200 : 240}
              locale={activeLocale}
              ariaLabel={
                isZh ? "边缘请求流量趋势（k req/min）" : "Edge request volume trend (k req/min)"
              }
              labels={["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"]}
              yTickFormatter={(v) => `${v}k`}
              valueFormatter={(v) => `${formatToneNumber(v, { locale: activeLocale })}k req/min`}
              series={[
                {
                  id: "edge",
                  label: isZh ? "边缘命中" : "Edge Hits",
                  data: kpiPreset.edgeSeries,
                  colorVar: "var(--tone-ink)",
                },
                {
                  id: "origin",
                  label: isZh ? "回源请求" : "Origin",
                  data: kpiPreset.originSeries,
                  colorVar: "var(--tone-ink-muted)",
                },
              ]}
            />
          </div>
          <div className="tone-card space-y-3 rounded-[var(--tone-radius-xl)] p-4 lg:col-span-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-[length:var(--tone-text-base)] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {isZh ? "区域延迟分布" : "Regional Latency"}
              </h2>
              <span className="tone-tabular text-[length:var(--tone-text-xs)] text-[var(--tone-ink-muted)] tabular-nums">
                ms
              </span>
            </div>
            <ToneBarChart
              height={contained ? 200 : 240}
              locale={activeLocale}
              ariaLabel={
                isZh ? "各区域 P50 与 P95 延迟（ms）" : "Regional P50 and P95 latency (ms)"
              }
              labels={["HKG", "SIN", "NRT", "SJC"]}
              tickFormatter={(v) => `${v}ms`}
              valueFormatter={(v) => `${formatToneNumber(v, { locale: activeLocale })} ms`}
              series={[
                {
                  id: "p50",
                  label: "P50",
                  data: kpiPreset.p50Series,
                  colorVar: "var(--tone-ink-secondary)",
                },
                {
                  id: "p95",
                  label: "P95",
                  data: kpiPreset.p95Series,
                  colorVar: "var(--tone-chart-3)",
                },
              ]}
            />
          </div>
        </div>

        {/* Unified Compact Toolbar + Full-Width Virtualized Node Grid */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
              <ToneInput
                size="sm"
                value={displayedSearch}
                onCompositionStart={() => {
                  searchComposingRef.current = true;
                }}
                onCompositionEnd={(e) => {
                  searchComposingRef.current = false;
                  setSearchDraft(null);
                  setSearchQuery(e.currentTarget.value);
                }}
                onChange={(e) => {
                  const nextVal = e.target.value;
                  if (searchComposingRef.current || (e.nativeEvent as InputEvent).isComposing) {
                    setSearchDraft(nextVal);
                    return;
                  }
                  setSearchDraft(null);
                  setSearchQuery(nextVal);
                }}
                onKeyDown={(e) => {
                  if (isImeComposing(e) || searchComposingRef.current) return;
                  if (e.key === "Escape" && displayedSearch) {
                    e.preventDefault();
                    setSearchDraft(null);
                    setSearchQuery("");
                  }
                }}
                clearable
                onClear={() => {
                  searchComposingRef.current = false;
                  setSearchDraft(null);
                  setSearchQuery("");
                }}
                locale={activeLocale}
                leadingIcon={
                  <Search size={13} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />
                }
                placeholder={
                  isZh
                    ? `筛选 ${formatToneNumber(totalCount, { locale: "zh" })} 个节点...`
                    : `Filter ${formatToneNumber(totalCount, { locale: "en" })} nodes...`
                }
                aria-label={isZh ? "筛选边缘节点" : "Filter edge nodes"}
                wrapperClassName="w-full sm:w-[240px]"
              />
              <ToneFilterBar
                fields={filterFields}
                rules={rules}
                onChange={setRules}
                locale={activeLocale}
              />
            </div>

            <div className="tone-tabular flex flex-wrap items-center gap-2.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)] tabular-nums">
              <span>
                {formatToneNumber(regionCount, { locale: activeLocale })}{" "}
                {isZh ? "区域" : regionCount === 1 ? "region" : "regions"}
              </span>
              <span aria-hidden="true" className="text-[var(--tone-border-strong)]">
                ·
              </span>
              <span
                className={
                  degradedCount > 0 ? "font-medium text-[var(--tone-warning-ink)]" : undefined
                }
              >
                {degradedCount > 0
                  ? `${formatToneNumber(degradedCount, { locale: activeLocale })} ${isZh ? "降级" : "degraded"}`
                  : isZh
                    ? "全部正常"
                    : "All healthy"}
              </span>
              <span aria-hidden="true" className="h-3.5 w-px bg-[var(--tone-border)]" />
              <span>
                {formatToneNumber(filteredCount, { locale: activeLocale })}
                {filteredCount !== totalCount && (
                  <span> / {formatToneNumber(totalCount, { locale: activeLocale })}</span>
                )}{" "}
                {isZh ? "行" : "rows"}
              </span>
            </div>
          </div>

          <div ref={gridHostRef} className="w-full min-w-0">
            <ToneVirtualDataGrid
              data={filteredRows}
              columns={columns}
              getRowId={(r) => r.id}
              height={contained ? 320 : 440}
              enableFiltering={false}
              initialPinning={{ left: ["id"] }}
              locale={activeLocale}
            />
          </div>
        </div>
      </div>
    </RootTag>
  );
}
