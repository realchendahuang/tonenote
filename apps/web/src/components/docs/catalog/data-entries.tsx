import { ToneAvatar, ToneAvatarGroup } from "@registry/systems/brands/tone/modules/avatar";
import {
  ToneBarChart,
  ToneBreakdownBar,
  ToneChartCard,
  ToneChartSyncProvider,
  ToneComboChart,
  ToneDonutChart,
  ToneFunnelChart,
  ToneHeatmapGrid,
  ToneLineAreaChart,
  ToneMatrixHeatmap,
  ToneRadialGauge,
  ToneSparkline,
  type ToneChartCurve,
  type ToneFunnelStage,
  type ToneMatrixHeatmapCell,
} from "@registry/systems/brands/tone/modules/charts";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneCodeBlock } from "@registry/systems/brands/tone/modules/ui/code-block";
import {
  ToneDataTable,
  type ToneDataTableColumn,
} from "@registry/systems/brands/tone/modules/ui/data-table";
import { ToneDescriptions } from "@registry/systems/brands/tone/modules/ui/descriptions";
import { ToneKpiCard } from "@registry/systems/brands/tone/modules/ui/kpi-card";
import { ToneProse } from "@registry/systems/brands/tone/modules/ui/prose";
import { ToneQrCode, type ToneQrCodeStyle } from "@registry/systems/brands/tone/modules/ui/qr-code";
import { ToneRollingNumber } from "@registry/systems/brands/tone/modules/ui/rolling-number";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import {
  ToneTable,
  ToneTableBody,
  ToneTableCell,
  ToneTableHead,
  ToneTableHeader,
  ToneTableRow,
} from "@registry/systems/brands/tone/modules/ui/table";
import { ToneTimeline } from "@registry/systems/brands/tone/modules/ui/timeline";
import { ToneToggle } from "@registry/systems/brands/tone/modules/ui/toggle";
import type { Locale } from "@tonenote/core";
import { Activity, ArrowUpDown, Check, Copy, RotateCcw } from "lucide-react";
import * as React from "react";
import { resolveLocaleCopy, useLocaleCopy } from "@/lib/i18n";
import {
  ALDER_BRAND,
  ALDER_ENDPOINTS,
  ALDER_MEMBERS,
  ALDER_METRICS,
  ALDER_SITES,
  type AlderSiteRow,
} from "./demo-universe";
import type { ComponentDocEntry } from "./types";

type HeavyDataGridModule = typeof import("./heavy-demos-data-grid");

let heavyDataGridPromise: Promise<HeavyDataGridModule> | null = null;
let resolvedHeavyDataGrid: HeavyDataGridModule | null = null;

export function preloadHeavyDemosDataGrid(): Promise<HeavyDataGridModule> {
  if (resolvedHeavyDataGrid) return Promise.resolve(resolvedHeavyDataGrid);
  if (!heavyDataGridPromise) {
    heavyDataGridPromise = import("./heavy-demos-data-grid")
      .then((mod) => {
        resolvedHeavyDataGrid = mod;
        return mod;
      })
      .catch((err) => {
        heavyDataGridPromise = null;
        throw err;
      });
  }
  return heavyDataGridPromise;
}

const LazyVirtualDataGridDemo = React.lazy(() =>
  preloadHeavyDemosDataGrid().then((m) => ({ default: m.VirtualDataGridHeavyDemo }))
);

function renderSiteCodeCell(r: AlderSiteRow) {
  return (
    <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">{r.code}</span>
  );
}

function renderSiteVersionCell(r: AlderSiteRow) {
  return (
    <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
      {r.version}
    </span>
  );
}

function renderSiteUptimeCell(r: AlderSiteRow) {
  return (
    <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))]">
      {r.uptime}
    </span>
  );
}

function DataTableDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [tableState, setTableState] = React.useState<"ready" | "loading" | "empty">("ready");
  const [showCols, setShowCols] = React.useState(true);
  const columns = React.useMemo<ToneDataTableColumn<AlderSiteRow>[]>(
    () => [
      {
        id: "code",
        header: t("工作区", "Workspace"),
        sortable: true,
        sortValue: (r) => r.code,
        cell: renderSiteCodeCell,
      },
      {
        id: "version",
        header: t("版本", "Version"),
        cell: renderSiteVersionCell,
      },
      {
        id: "uptime",
        header: t("在线率", "Uptime"),
        align: "right",
        cell: renderSiteUptimeCell,
      },
      {
        id: "status",
        header: t("状态", "Status"),
        cell: (r) => (
          <ToneBadge tone={r.status === "online" ? "success" : "warning"}>
            {r.status === "online" ? t("在线", "Online") : t("降级", "Degraded")}
          </ToneBadge>
        ),
      },
    ],
    [t]
  );

  const facets = React.useMemo(
    () => [
      {
        id: "status",
        label: t("状态", "Status"),
        getValue: (r: AlderSiteRow) => r.status,
        options: [
          { value: "online", label: t("在线", "online") },
          { value: "degraded", label: t("降级", "degraded") },
        ],
      },
    ],
    [t]
  );

  return (
    <div className="w-full min-w-0 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ToneSegmentedControl<"ready" | "loading" | "empty">
          size="sm"
          locale={locale}
          ariaLabel={t("表格状态", "Table state")}
          value={tableState}
          onChange={setTableState}
          options={[
            { value: "ready", label: t("正常", "Ready") },
            { value: "loading", label: t("加载中", "Loading") },
            { value: "empty", label: t("空状态", "Empty") },
          ]}
        />
        <ToneToggle variant="outline" size="sm" pressed={showCols} onPressedChange={setShowCols}>
          {t("列显隐开关", "Column toggle")}
        </ToneToggle>
      </div>
      <ToneDataTable
        data={tableState === "empty" ? [] : ALDER_SITES}
        columns={columns}
        getRowId={(r) => r.id}
        searchKeys={["code", "version"]}
        searchPlaceholder={t("筛选工作区或版本...", "Filter workspaces...")}
        facets={facets}
        selectable
        loading={tableState === "loading"}
        enableColumnVisibility={showCols}
        emptyTitle={t("暂无匹配的工作区", "No matching workspaces")}
        locale={locale}
      />
    </div>
  );
}

function DescriptionsDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [bordered, setBordered] = React.useState(true);
  const [columns, setColumns] = React.useState<1 | 2>(2);

  return (
    <div className="w-full max-w-xl space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ToneSegmentedControl<"1" | "2">
          size="sm"
          locale={locale}
          ariaLabel={t("列数", "Columns")}
          value={String(columns) as "1" | "2"}
          onChange={(next) => setColumns(Number(next) as 1 | 2)}
          options={[
            { value: "1", label: t("单列", "1 Col") },
            { value: "2", label: t("双列", "2 Cols") },
          ]}
        />
        <ToneToggle variant="outline" size="sm" pressed={bordered} onPressedChange={setBordered}>
          {t("边框", "Bordered")}
        </ToneToggle>
      </div>
      <ToneDescriptions
        title={t("ToneNote 同步配置", "ToneNote sync metadata")}
        columns={columns}
        bordered={bordered}
        items={[
          {
            label: t("版本", "Version"),
            value: ALDER_BRAND.releaseVersion,
            mono: true,
          },
          {
            label: t("所在区域", "Region"),
            value: ALDER_BRAND.region,
            mono: true,
          },
          {
            label: t("同步服务", "Service"),
            value: resolveLocaleCopy(
              locale,
              "components-meta",
              ALDER_BRAND.runtimeZh,
              ALDER_BRAND.runtimeEn
            ),
          },
          {
            label: t("校验摘要", "Checksum"),
            value: ALDER_BRAND.commitHash,
            mono: true,
          },
        ]}
      />
    </div>
  );
}

function DonutChartDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const allSegments = React.useMemo(
    () => [
      { id: "ui", label: t("UI 原语", "UI Primitives"), value: 66 },
      { id: "ext", label: t("扩展模块", "Extensions"), value: 15 },
      { id: "blocks", label: t("组合区块", "Blocks"), value: 5 },
    ],
    [t]
  );
  const [hiddenIds, setHiddenIds] = React.useState<string[]>([]);
  const [metricMode, setMetricMode] = React.useState<"count" | "share">("count");

  const activeSegments = allSegments.filter((s) => !hiddenIds.includes(s.id));
  const totalCount = activeSegments.reduce((sum, s) => sum + s.value, 0);
  const allTotal = allSegments.reduce((sum, s) => sum + s.value, 0);

  const toggleId = (id: string) => {
    setHiddenIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ToneSegmentedControl<"count" | "share">
          size="sm"
          locale={locale}
          ariaLabel={t("圆心指标", "Center metric")}
          value={metricMode}
          onChange={setMetricMode}
          options={[
            { value: "count", label: t("数量", "Count") },
            { value: "share", label: t("占比", "Share") },
          ]}
        />
        {hiddenIds.length > 0 ? (
          <ToneButton variant="ghost" size="xs" onClick={() => setHiddenIds([])}>
            <RotateCcw className="h-3 w-3" />
            {t("恢复全部", "Reset")}
          </ToneButton>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {allSegments.map((seg) => (
          <ToneToggle
            key={seg.id}
            variant="outline"
            size="sm"
            pressed={!hiddenIds.includes(seg.id)}
            onPressedChange={() => toggleId(seg.id)}
          >
            {seg.label}
          </ToneToggle>
        ))}
      </div>
      <ToneDonutChart
        locale={locale}
        centerLabel={metricMode === "count" ? t("总数", "Total") : t("覆盖率", "Covered")}
        centerValue={
          metricMode === "count"
            ? String(totalCount)
            : `${Math.round((totalCount / allTotal) * 100)}%`
        }
        segments={activeSegments}
        emptyLabel={t("请至少选择一个分组", "Select at least one segment")}
      />
    </div>
  );
}

function HeatmapGridDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [range, setRange] = React.useState<"28d" | "84d" | "empty">("84d");
  const visibleData =
    range === "empty" ? [] : range === "28d" ? HEATMAP_DATA.slice(-28) : HEATMAP_DATA;

  return (
    <div className="w-full max-w-xl space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          {t("文档更新活跃度", "Docs Activity")}
        </span>
        <ToneSegmentedControl<"28d" | "84d" | "empty">
          size="sm"
          locale={locale}
          ariaLabel={t("时间窗口", "Range")}
          value={range}
          onChange={setRange}
          options={[
            { value: "28d", label: "28d" },
            { value: "84d", label: "84d" },
            { value: "empty", label: t("空状态", "Empty") },
          ]}
        />
      </div>
      <ToneHeatmapGrid
        data={visibleData}
        unitLabel={t("次提交", "commits")}
        emptyLabel={t("当前周期暂无活动记录", "No activity in this range")}
        locale={locale}
      />
    </div>
  );
}

function BreakdownBarDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [mode, setMode] = React.useState<"share" | "milestone" | "empty">("share");
  const [activeId, setActiveId] = React.useState<string | null>("code");
  const segments = React.useMemo(
    () => [
      { id: "code", label: t("源码", "Source"), value: 46 },
      { id: "assets", label: t("静态资源", "Assets"), value: 31 },
      { id: "logs", label: t("构建日志", "Logs"), value: 15 },
    ],
    [t]
  );

  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ToneSegmentedControl<"share" | "milestone" | "empty">
          size="sm"
          locale={locale}
          ariaLabel={t("占比模式", "Breakdown mode")}
          value={mode}
          onChange={setMode}
          options={[
            { value: "share", label: t("占比", "Share") },
            { value: "milestone", label: t("配额目标", "Quota") },
            { value: "empty", label: t("空状态", "Empty") },
          ]}
        />
        {activeId && mode !== "empty" ? <ToneBadge tone="neutral">{activeId}</ToneBadge> : null}
      </div>
      <ToneBreakdownBar
        locale={locale}
        title={t("资源占比", "Workspace Breakdown")}
        total={mode === "milestone" ? 120 : undefined}
        segments={mode === "empty" ? [] : segments}
        activeId={activeId}
        onActiveChange={setActiveId}
        emptyLabel={t("暂无可展示的资源分布", "No workspace segments")}
      />
    </div>
  );
}

function RollingNumberDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [val, setVal] = React.useState<number>(ALDER_METRICS.monthlyRevenueUsd);
  const [delta, setDelta] = React.useState<number>(ALDER_METRICS.monthlyRevenueDeltaNum);

  return (
    <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
          {t("年度订阅净额", "Annual Net Spend")}
        </span>
        <ToneBadge tone={delta >= 0 ? "success" : "destructive"}>
          <ToneRollingNumber
            locale={locale}
            value={delta}
            decimals={2}
            suffix="%"
            signDisplay="always"
          />
        </ToneBadge>
      </div>
      <div className="mt-2 text-3xl font-semibold tracking-tight text-[var(--tone-ink)]">
        <ToneRollingNumber locale={locale} value={val} prefix="$" decimals={0} />
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-3">
        <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {t("ToneNote · USD", "ToneNote · USD")}
        </span>
        <div className="inline-flex items-center gap-1.5">
          <ToneButton
            variant="ghost"
            size="xs"
            className="tone-tabular"
            onClick={() => {
              setVal((v) => Math.max(0, v - 1420));
              setDelta(-2.84);
            }}
          >
            −1,420
          </ToneButton>
          <ToneButton
            variant="ghost"
            size="xs"
            onClick={() => {
              setVal(ALDER_METRICS.monthlyRevenueUsd);
              setDelta(ALDER_METRICS.monthlyRevenueDeltaNum);
            }}
          >
            {t("重置", "Reset")}
          </ToneButton>
          <ToneButton
            variant="secondary"
            size="xs"
            className="tone-tabular"
            onClick={() => {
              setVal((v) => v + 2640);
              setDelta(5.91);
            }}
          >
            +2,640
          </ToneButton>
        </div>
      </div>
    </div>
  );
}

function BarChartDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [orientation, setOrientation] = React.useState<"vertical" | "horizontal">("vertical");
  return (
    <div className="w-full max-w-xl space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          {t("季度请求分布", "Quarterly Throughput")}
        </span>
        <ToneSegmentedControl
          size="sm"
          locale={locale}
          ariaLabel={t("柱状图方向", "Bar chart orientation")}
          value={orientation}
          onChange={setOrientation}
          options={[
            { value: "vertical", label: t("纵向柱", "Vertical") },
            { value: "horizontal", label: t("横向条", "Horizontal") },
          ]}
        />
      </div>
      <ToneBarChart
        height={210}
        orientation={orientation}
        locale={locale}
        labels={["Q1", "Q2", "Q3", "Q4"]}
        series={[
          { id: "web", label: "Web", data: [120, 168, 152, 214] },
          { id: "cli", label: "CLI", data: [64, 92, 118, 146], colorVar: "var(--tone-chart-2)" },
        ]}
      />
    </div>
  );
}

function LineAreaChartDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [smooth, setSmooth] = React.useState(true);
  return (
    <div className="w-full max-w-xl space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          {t("近 7 日边缘请求与缓存命中", "7-Day Requests & Cache Hits")}
        </span>
        <ToneSegmentedControl
          size="sm"
          locale={locale}
          ariaLabel={t("折线平滑模式", "Line smoothing mode")}
          value={smooth ? "smooth" : "linear"}
          onChange={(next) => setSmooth(next === "smooth")}
          options={[
            { value: "smooth", label: t("平滑曲线", "Smooth") },
            { value: "linear", label: t("折线", "Linear") },
          ]}
        />
      </div>
      <ToneLineAreaChart
        locale={locale}
        height={210}
        smooth={smooth}
        labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
        series={[
          { id: "req", label: "Requests", data: [42, 56, 51, 68, 74, 62, 85], area: true },
          { id: "cached", label: "Cached", data: [28, 34, 38, 44, 52, 48, 63], dashed: true },
        ]}
      />
    </div>
  );
}

const HEATMAP_DATA = Array.from({ length: 84 }, (_, idx) => {
  const day = new Date(2026, 8, 1 + idx);
  const iso = `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`;
  return { date: iso, count: (idx * 7 + (idx % 5) * 3) % 14 };
});

function ComboChartDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [curve, setCurve] = React.useState<ToneChartCurve>("smooth");
  const [stackedBars, setStackedBars] = React.useState(false);

  return (
    <div className="w-full space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          {t("月度请求量与转化率双轴对比", "Monthly Volume vs Conversion Rate")}
        </span>
        <div className="flex items-center gap-2">
          <ToneSegmentedControl
            size="sm"
            locale={locale}
            ariaLabel={t("折线插值曲线", "Line curve mode")}
            value={curve}
            onChange={setCurve}
            options={[
              { value: "smooth", label: "smooth" },
              { value: "linear", label: "linear" },
              { value: "step", label: "step" },
            ]}
          />
          <ToneToggle
            variant="outline"
            size="sm"
            pressed={stackedBars}
            onPressedChange={setStackedBars}
          >
            {t("堆叠柱", "Stacked")}
          </ToneToggle>
        </div>
      </div>
      <ToneComboChart
        height={240}
        curve={curve}
        stackedBars={stackedBars}
        locale={locale}
        labels={["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]}
        leftAxisLabel={t("安装量", "Installs")}
        rightAxisLabel={t("留存 %", "Ret %")}
        leftValueFormatter={(v) => `${v}k`}
        rightValueFormatter={(v) => `${v.toFixed(1)}%`}
        barSeries={[
          { id: "cli", label: "CLI", data: [18, 24, 29, 34, 42, 51] },
          {
            id: "mcp",
            label: "MCP",
            data: [9, 13, 17, 22, 27, 35],
            colorVar: "var(--tone-chart-2)",
          },
        ]}
        lineSeries={[
          {
            id: "retention",
            label: t("7 日留存", "7d Retention"),
            data: [61.2, 64.8, 66.5, 69.1, 72.4, 74.8],
            colorVar: "var(--tone-chart-3)",
          },
        ]}
        referenceLines={[
          {
            axis: "right",
            value: 70,
            label: "SLO 70%",
            dashed: true,
          },
        ]}
      />
    </div>
  );
}

const MATRIX_X_LABELS = ["00h", "04h", "08h", "12h", "16h", "20h"];
const MATRIX_Y_LABELS = ["us-east", "eu-west", "ap-tokyo", "ap-sg"];
const MATRIX_CELLS: readonly ToneMatrixHeatmapCell[] = [
  { x: 0, y: 0, value: 18 },
  { x: 1, y: 0, value: 15 },
  { x: 2, y: 0, value: 24 },
  { x: 3, y: 0, value: 38 },
  { x: 4, y: 0, value: 42 },
  { x: 5, y: 0, value: 27 },
  { x: 0, y: 1, value: 21 },
  { x: 1, y: 1, value: 19 },
  { x: 2, y: 1, value: 33 },
  { x: 3, y: 1, value: 46 },
  { x: 4, y: 1, value: 39 },
  { x: 5, y: 1, value: 25 },
  { x: 0, y: 2, value: 29 },
  { x: 1, y: 2, value: 41 },
  { x: 2, y: 2, value: 48 },
  { x: 3, y: 2, value: 26 },
  { x: 4, y: 2, value: 22 },
  { x: 5, y: 2, value: 31 },
  { x: 0, y: 3, value: 24 },
  { x: 1, y: 3, value: 35 },
  { x: 2, y: 3, value: 44 },
  { x: 3, y: 3, value: 31 },
  { x: 4, y: 3, value: 28 },
  { x: 5, y: 3, value: 34 },
];

function MatrixHeatmapDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [showValues, setShowValues] = React.useState(true);
  const [scale, setScale] = React.useState<"chart-1" | "chart-2" | "chart-3">("chart-1");
  const [isEmpty, setIsEmpty] = React.useState(false);
  const [picked, setPicked] = React.useState<string | null>(null);

  return (
    <div className="w-full space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ToneSegmentedControl<"chart-1" | "chart-2" | "chart-3">
          size="sm"
          locale={locale}
          ariaLabel={t("色阶", "Color scale")}
          value={scale}
          onChange={setScale}
          options={[
            { value: "chart-1", label: t("色阶 1", "Scale 1") },
            { value: "chart-2", label: t("色阶 2", "Scale 2") },
            { value: "chart-3", label: t("色阶 3", "Scale 3") },
          ]}
        />
        <div className="flex flex-wrap items-center gap-1.5">
          <ToneToggle
            variant="outline"
            size="sm"
            pressed={showValues}
            onPressedChange={setShowValues}
          >
            {t("数值", "Values")}
          </ToneToggle>
          <ToneToggle variant="outline" size="sm" pressed={isEmpty} onPressedChange={setIsEmpty}>
            {t("空状态", "Empty")}
          </ToneToggle>
        </div>
      </div>
      <ToneMatrixHeatmap
        xLabels={MATRIX_X_LABELS}
        yLabels={MATRIX_Y_LABELS}
        cells={isEmpty ? [] : MATRIX_CELLS}
        colorVar={`var(--tone-${scale})`}
        showValues={showValues}
        unitLabel="ms"
        valueFormatter={(v) => `${v}ms`}
        emptyLabel={t("当前筛选下无延迟数据", "No latency cells available")}
        onCellClick={(cell) => setPicked(`${cell.yLabel} · ${cell.xLabel} · ${cell.value}ms`)}
        locale={locale}
      />
      {picked && !isEmpty ? (
        <div className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {picked}
        </div>
      ) : null}
    </div>
  );
}

function FunnelChartDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [compare, setCompare] = React.useState(true);

  const stages = React.useMemo<ToneFunnelStage[]>(
    () => [
      {
        id: "docs",
        label: t("浏览组件文档", "Docs Visit"),
        value: 18400,
        compareValue: compare ? 15200 : undefined,
      },
      {
        id: "cli",
        label: t("运行 CLI 安装", "CLI Install"),
        value: 9240,
        compareValue: compare ? 7180 : undefined,
      },
      {
        id: "preview",
        label: t("启动本地预览", "Local Preview"),
        value: 5610,
        compareValue: compare ? 4290 : undefined,
      },
      {
        id: "deploy",
        label: t("生产构建上线", "Production Build"),
        value: 2890,
        compareValue: compare ? 2040 : undefined,
      },
    ],
    [compare, t]
  );

  return (
    <div className="w-full max-w-lg space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          {t("开发者上手转化漏斗", "Developer Onboarding Funnel")}
        </span>
        <ToneToggle variant="outline" size="sm" pressed={compare} onPressedChange={setCompare}>
          {t("对比上月", "Compare MoM")}
        </ToneToggle>
      </div>
      <ToneFunnelChart
        stages={stages}
        primaryLabel={t("本月", "Current")}
        compareLabel={t("上月", "Previous")}
        locale={locale}
      />
    </div>
  );
}

function RadialGaugeDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [variant, setVariant] = React.useState<"semi" | "full">("semi");
  const [value, setValue] = React.useState(76);

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <ToneSegmentedControl
          size="sm"
          locale={locale}
          ariaLabel={t("仪表盘形态", "Gauge style")}
          value={variant}
          onChange={setVariant}
          options={[
            { value: "semi", label: t("半圆弧", "Semi") },
            { value: "full", label: t("全圆环", "Full") },
          ]}
        />
        <ToneSegmentedControl
          size="sm"
          locale={locale}
          className="tone-tabular"
          ariaLabel={t("预设负载值", "Preset load value")}
          value={String(value)}
          onChange={(next) => setValue(Number(next))}
          options={[
            { value: "42", label: "42%" },
            { value: "76", label: "76%" },
            { value: "93", label: "93%" },
          ]}
        />
      </div>

      <ToneRadialGauge
        value={value}
        min={0}
        max={100}
        variant={variant}
        size={196}
        thickness={14}
        label={t("节点 CPU 负载", "Cluster CPU")}
        sublabel={
          value >= 85
            ? t("负载告警", "Critical load")
            : value >= 65
              ? t("偏高", "Elevated")
              : t("运行健康", "Healthy")
        }
        valueFormatter={(v) => `${Math.round(v)}%`}
        thresholds={[
          { value: 0, colorVar: "var(--tone-success)" },
          { value: 65, colorVar: "var(--tone-warning)" },
          { value: 85, colorVar: "var(--tone-danger)" },
        ]}
      />
    </div>
  );
}

function ChartCardDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [windowRange, setWindowRange] = React.useState<"7d" | "30d">("7d");
  const [exportMsg, setExportMsg] = React.useState<string | null>(null);

  const labels =
    windowRange === "7d"
      ? [
          t("周一", "Mon"),
          t("周二", "Tue"),
          t("周三", "Wed"),
          t("周四", "Thu"),
          t("周五", "Fri"),
          t("周六", "Sat"),
          t("周日", "Sun"),
        ]
      : ["W1", "W2", "W3", "W4"];
  const requests = windowRange === "7d" ? [48, 62, 59, 74, 83, 71, 92] : [310, 385, 422, 496];
  const cached = windowRange === "7d" ? [38, 51, 49, 63, 71, 62, 81] : [264, 336, 378, 452];

  return (
    <div className="w-full min-w-0 space-y-2">
      <ToneChartCard
        title={t("文档访问与缓存命中", "Docs Views & Cache Hits")}
        metric={
          windowRange === "7d" ? ALDER_METRICS.yesterdayViewsLabel : ALDER_METRICS.monthViewsLabel
        }
        delta={
          windowRange === "7d" ? ALDER_METRICS.yesterdayViewsDelta : ALDER_METRICS.monthViewsDelta
        }
        deltaTone="success"
        locale={locale}
        controls={
          <ToneSegmentedControl
            size="sm"
            locale={locale}
            className="tone-tabular"
            ariaLabel={t("时间窗口", "Time range")}
            value={windowRange}
            onChange={setWindowRange}
            options={[
              { value: "7d", label: "7d" },
              { value: "30d", label: "30d" },
            ]}
          />
        }
        tableData={{
          headers: [
            t("时段", "Bucket"),
            t("访问量", "Views"),
            t("缓存命中", "Cache hits"),
            t("命中率", "Hit rate"),
          ],
          rows: labels.map((lbl, idx) => [
            lbl,
            requests[idx],
            cached[idx],
            `${Math.round((cached[idx] / requests[idx]) * 100)}%`,
          ]),
        }}
        onExportCsv={() =>
          setExportMsg(
            t("已导出 handbook-{windowRange}.csv", "Exported handbook-{windowRange}.csv", {
              windowRange,
            })
          )
        }
        footer={
          exportMsg ? (
            <div className="flex items-center justify-end text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              <span className="font-mono text-[var(--tone-success-ink)]">{exportMsg}</span>
            </div>
          ) : null
        }
      >
        <ToneLineAreaChart
          height={200}
          labels={labels}
          locale={locale}
          series={[
            { id: "req", label: t("访问量", "Views"), data: requests, area: true },
            { id: "hit", label: t("缓存命中", "Cache hits"), data: cached, dashed: true },
          ]}
        />
      </ToneChartCard>
    </div>
  );
}

const SYNC_LABELS = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00"];

function ChartSyncProviderDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);

  return (
    <div className="w-full">
      <ToneChartSyncProvider>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("同步请求 (RPS)", "Sync Throughput (RPS)")}
              </span>
            </div>
            <ToneLineAreaChart
              height={176}
              syncId="sync"
              labels={SYNC_LABELS}
              locale={locale}
              series={[
                {
                  id: "rps",
                  label: "RPS",
                  data: [1240, 1480, 1920, 1760, 2140, 2380, 1960],
                  area: true,
                },
              ]}
            />
          </div>
          <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("P95 延迟 (ms)", "P95 Latency (ms)")}
              </span>
            </div>
            <ToneBarChart
              height={176}
              syncId="sync"
              labels={SYNC_LABELS}
              locale={locale}
              valueFormatter={(v) => `${v}ms`}
              series={[
                {
                  id: "p95",
                  label: "P95",
                  data: [18, 21, 32, 27, 36, 41, 29],
                  colorVar: "var(--tone-chart-2)",
                },
              ]}
            />
          </div>
        </div>
      </ToneChartSyncProvider>
    </div>
  );
}

function QrCodeDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [moduleStyle, setModuleStyle] = React.useState<ToneQrCodeStyle>("rounded");
  return (
    <div className="flex flex-col items-center gap-4">
      <ToneSegmentedControl<ToneQrCodeStyle>
        size="sm"
        locale={locale}
        ariaLabel={t("码点形态", "Module style")}
        value={moduleStyle}
        onChange={setModuleStyle}
        options={[
          { value: "rounded", label: t("圆角", "Rounded") },
          { value: "dots", label: t("点阵", "Dots") },
          { value: "square", label: t("锐角", "Square") },
        ]}
      />
      <ToneQrCode
        value="https://tonenote.chendahuang.com"
        size={168}
        moduleStyle={moduleStyle}
        downloadable
        locale={locale}
        caption="tonenote.chendahuang.com"
      />
    </div>
  );
}

// ── Interactive Thumbnails (pure lightweight --tone-* SVG/DOM) ──

function AvatarThumb({ locale }: { locale: Locale }) {
  const tMeta = (zh: string, en: string) => resolveLocaleCopy(locale, "components-meta", zh, en);
  const [expanded, setExpanded] = React.useState(false);
  const [idx, setIdx] = React.useState(0);
  const statusCycle = ["online", "busy", "away"] as const;
  const member = ALDER_MEMBERS[idx % ALDER_MEMBERS.length];
  const displayName = tMeta(member.zh, member.en);

  return (
    <div
      data-tone-interactive
      className="flex w-52 flex-col gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2"
    >
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setIdx((v) => (v + 1) % 3)}
          className="tone-focus flex min-w-0 cursor-pointer items-center gap-2 rounded-[var(--tone-radius-sm)] text-start"
          aria-label={displayName}
        >
          <ToneAvatar name={displayName} size="sm" status={statusCycle[idx % 3]} />
          <span className="truncate text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
            {displayName}
          </span>
        </button>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="tone-focus shrink-0 cursor-pointer rounded-[var(--tone-radius-pill)]"
        >
          <ToneAvatarGroup
            max={expanded ? 3 : 2}
            size="xs"
            items={[
              { name: tMeta(ALDER_MEMBERS[1].zh, ALDER_MEMBERS[1].en) },
              { name: tMeta(ALDER_MEMBERS[2].zh, ALDER_MEMBERS[2].en) },
              { name: tMeta(ALDER_MEMBERS[4].zh, ALDER_MEMBERS[4].en) },
            ]}
          />
        </button>
      </div>
      {expanded ? (
        <div className="flex flex-wrap gap-1 border-t border-[var(--tone-border-subtle)] pt-1.5 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {[ALDER_MEMBERS[1], ALDER_MEMBERS[2], ALDER_MEMBERS[4]].map((m) => (
            <span
              key={m.id}
              className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5"
            >
              {tMeta(m.zh, m.en)}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function TableThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [sortAsc, setSortAsc] = React.useState(false);
  const [selected, setSelected] = React.useState("/v1/sites");
  const rows = React.useMemo(() => {
    const base = [
      { route: "/v1/sites", code: 200, p95: 37 },
      { route: "/v1/health", code: 200, p95: 19 },
      { route: "/v1/sync", code: 200, p95: 28 },
    ];
    return [...base].sort((a, b) => (sortAsc ? a.p95 - b.p95 : b.p95 - a.p95));
  }, [sortAsc]);

  return (
    <div
      data-tone-interactive
      className="w-52 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[length:calc(12.5px*var(--tone-font-scale,1))]"
    >
      <div className="grid grid-cols-[1fr_auto_auto] items-center gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 font-medium text-[var(--tone-ink-muted)]">
        <span>{t("路由", "Route")}</span>
        <span>{t("代码", "Code")}</span>
        <button
          type="button"
          onClick={() => setSortAsc((v) => !v)}
          className="tone-focus inline-flex cursor-pointer items-center gap-0.5 rounded-[var(--tone-radius-sm)] text-end hover:text-[var(--tone-ink)]"
        >
          <span>P95</span>
          <ArrowUpDown className="h-2.5 w-2.5" strokeWidth={1.75} />
        </button>
      </div>
      {rows.map((row) => {
        const active = selected === row.route;
        return (
          <button
            key={row.route}
            type="button"
            onClick={() => setSelected(row.route)}
            className={[
              "tone-focus tone-tabular grid w-full cursor-pointer grid-cols-[1fr_auto_auto] items-center gap-2 border-b border-[var(--tone-border-subtle)] px-2.5 py-1 text-start font-mono last:border-b-0",
              active ? "bg-[var(--tone-accent-soft)]" : "hover:bg-[var(--tone-bg-hover)]",
            ].join(" ")}
          >
            <span className="truncate text-[var(--tone-ink)]">{row.route}</span>
            <span className="text-[var(--tone-success-ink)]">{row.code}</span>
            <span className="text-end text-[var(--tone-ink-muted)]">{row.p95}ms</span>
          </button>
        );
      })}
    </div>
  );
}

function DataTableThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [query, setQuery] = React.useState("");
  const [picked, setPicked] = React.useState<string[]>(["handbook-v3"]);
  const composingRef = React.useRef(false);
  const [draft, setDraft] = React.useState("");
  const items = ALDER_SITES.slice(0, 3);
  const filtered = query.trim()
    ? items.filter((r) => r.code.toLowerCase().includes(query.trim().toLowerCase()))
    : items;

  const toggleRow = (code: string) => {
    setPicked((prev) => (prev.includes(code) ? prev.filter((x) => x !== code) : [...prev, code]));
  };

  return (
    <div
      data-tone-interactive
      className="w-52 space-y-1.5 text-[length:calc(12.5px*var(--tone-font-scale,1))]"
    >
      <div className="flex items-center justify-between gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-1">
        <input
          type="text"
          value={draft}
          onCompositionStart={() => {
            composingRef.current = true;
          }}
          onCompositionEnd={(e) => {
            composingRef.current = false;
            setDraft(e.currentTarget.value);
            setQuery(e.currentTarget.value);
          }}
          onChange={(e) => {
            setDraft(e.target.value);
            if (!composingRef.current) setQuery(e.target.value);
          }}
          placeholder={t("筛选…", "Filter...")}
          aria-label={t("筛选记录", "Filter rows")}
          className="tone-input-focus w-full min-w-0 rounded-[var(--tone-radius-sm)] bg-transparent text-[16px] text-[var(--tone-ink)] placeholder:text-[var(--tone-ink-muted)] sm:text-[12.5px]"
        />
        <span className="tone-tabular shrink-0 font-mono text-[var(--tone-ink-muted)]">
          {picked.length}/{filtered.length}
        </span>
      </div>
      <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] font-mono">
        {filtered.length === 0 ? (
          <div className="px-2.5 py-2 text-center font-sans text-[var(--tone-ink-muted)]">
            {t("无匹配", "No match")}
          </div>
        ) : (
          filtered.map((row) => {
            const on = picked.includes(row.code);
            return (
              <button
                key={row.id}
                type="button"
                onClick={() => toggleRow(row.code)}
                className={[
                  "tone-focus flex w-full cursor-pointer items-center justify-between gap-2 px-2 py-1 text-start",
                  on ? "bg-[var(--tone-accent-soft)]" : "hover:bg-[var(--tone-bg-hover)]",
                ].join(" ")}
              >
                <span className="flex min-w-0 items-center gap-1.5">
                  <span
                    className={[
                      "flex h-3 w-3 shrink-0 items-center justify-center rounded-[calc(var(--tone-radius-sm)*0.4)] border",
                      on
                        ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                        : "border-[var(--tone-border-strong)]",
                    ].join(" ")}
                  >
                    {on ? <Check className="h-2 w-2" strokeWidth={2.5} /> : null}
                  </span>
                  <span className="truncate text-[var(--tone-ink)]">{row.code}</span>
                </span>
                <span className="shrink-0 text-[var(--tone-success-ink)]">{row.version}</span>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}

function VirtualDataGridThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [sortAsc, setSortAsc] = React.useState(true);
  const [selectedId, setSelectedId] = React.useState("node-001");
  const rows = React.useMemo(() => {
    const base = Array.from({ length: 8 }, (_, i) => ({
      id: `node-00${i + 1}`,
      ms: 14 + ((i * 11) % 34),
    }));
    return base.sort((a, b) => (sortAsc ? a.ms - b.ms : b.ms - a.ms));
  }, [sortAsc]);

  return (
    <div
      data-tone-interactive
      className="tone-tabular w-52 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))]"
    >
      <div className="flex items-center justify-between border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 text-[var(--tone-ink-muted)]">
        <span>{t("200 行 · 滚动", "200 rows")}</span>
        <button
          type="button"
          onClick={() => setSortAsc((v) => !v)}
          className="tone-focus inline-flex cursor-pointer items-center gap-0.5 rounded-[var(--tone-radius-sm)] text-[var(--tone-accent-ink)]"
        >
          <span>ms</span>
          <ArrowUpDown className="h-2.5 w-2.5" strokeWidth={1.75} />
        </button>
      </div>
      <div className="tone-no-scrollbar h-[66px] divide-y divide-[var(--tone-border-subtle)] overflow-y-auto">
        {rows.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setSelectedId(r.id)}
            className={[
              "tone-focus flex w-full cursor-pointer justify-between px-2.5 py-1 text-start",
              selectedId === r.id
                ? "bg-[var(--tone-accent-soft)] text-[var(--tone-ink)]"
                : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)]",
            ].join(" ")}
          >
            <span>{r.id}</span>
            <span>{r.ms} ms</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function DescriptionsThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [cols, setCols] = React.useState<1 | 2>(2);
  const [bordered, setBordered] = React.useState(true);

  return (
    <div data-tone-interactive className="w-52 space-y-1.5 text-start">
      <div className="flex items-center justify-end gap-1">
        <button
          type="button"
          onClick={() => setCols((c) => (c === 2 ? 1 : 2))}
          className="tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)]"
        >
          {cols === 2 ? "2 col" : "1 col"}
        </button>
        <button
          type="button"
          onClick={() => setBordered((b) => !b)}
          className={[
            "tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border px-2 py-0.5 text-[length:calc(12px*var(--tone-font-scale,1))]",
            bordered
              ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
              : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-secondary)]",
          ].join(" ")}
        >
          {t("边框", "Border")}
        </button>
      </div>
      <div
        className={[
          "grid gap-2 rounded-[var(--tone-radius-md)] p-2",
          cols === 2 ? "grid-cols-2" : "grid-cols-1",
          bordered
            ? "border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]"
            : "bg-transparent",
        ].join(" ")}
      >
        <div>
          <div className="text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {t("版本", "Version")}
          </div>
          <div className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            3.4.2
          </div>
        </div>
        <div>
          <div className="text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {t("区域", "Region")}
          </div>
          <div className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            cn-east-1
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCardThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [range, setRange] = React.useState<"7d" | "30d">("7d");
  const metric =
    range === "7d"
      ? { value: "1,482", delta: "+1.83%", positive: true }
      : { value: "6,240", delta: "+9.42%", positive: true };

  return (
    <div
      data-tone-interactive
      className="w-52 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-start"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {t("活跃文档", "Active Docs")}
        </span>
        <div className="inline-flex rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] p-0.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))]">
          {(["7d", "30d"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRange(r)}
              className={[
                "tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] px-1.5 py-0.5",
                range === r
                  ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              {r}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-1 flex items-baseline justify-between gap-2">
        <span className="tone-tabular text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
          {metric.value}
        </span>
        <span className="tone-tabular font-mono text-[length:calc(12px*var(--tone-font-scale,1))] font-medium text-[var(--tone-success-ink)]">
          {metric.delta}
        </span>
      </div>
    </div>
  );
}

function RollingNumberThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [val, setVal] = React.useState<number>(ALDER_METRICS.monthlyRevenueUsd);
  const [delta, setDelta] = React.useState<number>(ALDER_METRICS.monthlyRevenueDeltaNum);

  return (
    <div
      data-tone-interactive
      className="w-52 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-start"
    >
      <div className="flex items-center justify-between text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
        <span>{t("年度净额", "Net Spend")}</span>
        <span
          className={[
            "tone-tabular font-mono font-medium",
            delta >= 0 ? "text-[var(--tone-success-ink)]" : "text-[var(--tone-danger-ink)]",
          ].join(" ")}
        >
          <ToneRollingNumber
            locale={locale}
            value={delta}
            decimals={2}
            suffix="%"
            signDisplay="always"
          />
        </span>
      </div>
      <div className="mt-1 flex items-center justify-between gap-2">
        <div className="tone-tabular text-lg font-semibold tracking-tight text-[var(--tone-ink)]">
          <ToneRollingNumber locale={locale} value={val} prefix="$" />
        </div>
        <div className="inline-flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              setVal((v) => Math.max(0, v - 1420));
              setDelta(-2.84);
            }}
            aria-label={t("减少", "Decrease")}
            className="tone-focus flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] font-mono text-xs text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
          >
            −
          </button>
          <button
            type="button"
            onClick={() => {
              setVal((v) => v + 2640);
              setDelta(5.91);
            }}
            aria-label={t("增加", "Increase")}
            className="tone-focus flex h-6 w-6 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] font-mono text-xs text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}

function TimelineThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [openId, setOpenId] = React.useState<string>("1");
  const nodes = [
    {
      id: "1",
      label: t("版本 3.4.2 发布", "Release 3.4.2"),
      detail: "7d3c9b4 · 09:14",
      ok: true,
    },
    {
      id: "2",
      label: t("同步 46 个工作区", "46 sites synced"),
      detail: "37 ms P95 · 09:08",
      ok: false,
    },
  ];

  return (
    <div
      data-tone-interactive
      className="w-52 space-y-1.5 border-s border-[var(--tone-border-strong)] ps-3 text-start text-[length:calc(12.5px*var(--tone-font-scale,1))]"
    >
      {nodes.map((node) => {
        const expanded = openId === node.id;
        return (
          <button
            key={node.id}
            type="button"
            onClick={() => setOpenId(expanded ? "" : node.id)}
            aria-expanded={expanded}
            className="tone-focus block w-full cursor-pointer rounded-[var(--tone-radius-sm)] text-start hover:bg-[var(--tone-bg-hover)]"
          >
            <div className="flex items-center gap-1.5">
              {node.ok ? (
                <Check
                  className="h-3.5 w-3.5 shrink-0 text-[var(--tone-success-ink)]"
                  strokeWidth={1.5}
                />
              ) : (
                <Activity
                  className="h-3.5 w-3.5 shrink-0 text-[var(--tone-info-ink)]"
                  strokeWidth={1.5}
                />
              )}
              <span className="truncate font-medium text-[var(--tone-ink)]">{node.label}</span>
            </div>
            {expanded ? (
              <div className="ps-5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                {node.detail}
              </div>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

function CodeBlockThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [tab, setTab] = React.useState<"pnpm" | "npm">("pnpm");
  const [copied, setCopied] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const cmd = tab === "pnpm" ? "pnpm dlx shadcn add @tone/button" : "npx shadcn add @tone/button";

  const handleCopy = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    navigator.clipboard?.writeText?.(cmd).catch(() => {});
    setCopied(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setCopied(false);
    }, 1200);
  };

  return (
    <div
      data-tone-interactive
      dir="ltr"
      className="w-52 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] text-start font-mono text-[length:calc(12px*var(--tone-font-scale,1))]"
    >
      <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2 py-1">
        <div className="inline-flex gap-1">
          {(["pnpm", "npm"] as const).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={[
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1.5 py-0.5",
                tab === id
                  ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
              ].join(" ")}
            >
              {id}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? t("已复制", "Copied") : t("复制命令", "Copy command")}
          className="tone-focus flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
        >
          {copied ? (
            <Check className="h-3 w-3 text-[var(--tone-success-ink)]" strokeWidth={2} />
          ) : (
            <Copy className="h-3 w-3" strokeWidth={1.75} />
          )}
        </button>
      </div>
      <div className="truncate px-2.5 py-2 ps-2 text-[var(--tone-ink)]">
        <span className="text-[var(--tone-accent-ink)]">$</span> {cmd}
      </div>
    </div>
  );
}

function ProseThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [size, setSize] = React.useState<"sm" | "md">("sm");
  const [contrast, setContrast] = React.useState<"paper" | "subtle">("paper");

  return (
    <div
      data-tone-interactive
      className={[
        "w-52 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] p-2.5 text-start",
        contrast === "paper" ? "bg-[var(--tone-bg-surface)]" : "bg-[var(--tone-bg-subtle)]",
      ].join(" ")}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className={[
            "font-semibold text-[var(--tone-ink)]",
            size === "sm" ? "text-[13px]" : "text-[15px]",
          ].join(" ")}
        >
          {t("Aa 排版正文", "Aa Incident Note")}
        </span>
        <div className="inline-flex gap-1 font-mono text-[length:calc(12px*var(--tone-font-scale,1))]">
          <button
            type="button"
            onClick={() => setSize((s) => (s === "sm" ? "md" : "sm"))}
            className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-1.5 py-0.5 text-[var(--tone-ink-secondary)]"
          >
            {size}
          </button>
          <button
            type="button"
            onClick={() => setContrast((c) => (c === "paper" ? "subtle" : "paper"))}
            className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-1.5 py-0.5 text-[var(--tone-ink-secondary)]"
          >
            {contrast === "paper" ? t("纸", "A") : t("柔", "B")}
          </button>
        </div>
      </div>
      <div
        className={[
          "leading-snug text-[var(--tone-ink-muted)]",
          size === "sm" ? "text-[12px]" : "text-[13.5px]",
        ].join(" ")}
      >
        {t("清晰的分节层级与行宽控制", "Clean measure and heading rhythm")}
      </div>
    </div>
  );
}

const LINE_THUMB_DATA = [
  { label: "Mon", val: 42 },
  { label: "Tue", val: 56 },
  { label: "Wed", val: 51 },
  { label: "Thu", val: 68 },
  { label: "Fri", val: 74 },
  { label: "Sat", val: 62 },
  { label: "Sun", val: 85 },
];

function LineAreaChartThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [filled, setFilled] = React.useState(true);
  const [activeIdx, setActiveIdx] = React.useState(6);
  const pts = LINE_THUMB_DATA.map((d, i) => ({
    x: 8 + i * 21,
    y: 44 - ((d.val - 30) / 60) * 34,
    ...d,
  }));
  const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const areaPath = `${linePath} L${pts[pts.length - 1].x},44 L${pts[0].x},44 Z`;
  const active = pts[activeIdx];

  return (
    <div
      data-tone-interactive
      className="w-52 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2"
    >
      <div className="tone-tabular mb-1 flex items-center justify-between font-mono text-[length:calc(12px*var(--tone-font-scale,1))]">
        <span className="text-[var(--tone-ink-muted)]">
          {active.label} · <strong className="text-[var(--tone-ink)]">{active.val}k</strong>
        </span>
        <button
          type="button"
          onClick={() => setFilled((v) => !v)}
          className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 text-[var(--tone-accent-ink)] hover:bg-[var(--tone-bg-hover)]"
        >
          {filled ? t("面积", "Area") : t("折线", "Line")}
        </button>
      </div>
      <svg
        viewBox="0 0 144 48"
        className="h-11 w-full overflow-visible"
        role="img"
        aria-label={t("折线趋势预览", "Line chart preview")}
      >
        {filled ? <path d={areaPath} fill="var(--tone-chart-1)" opacity={0.18} /> : null}
        <path
          d={linePath}
          fill="none"
          stroke="var(--tone-chart-1)"
          strokeWidth={2}
          strokeLinejoin="round"
        />
        {pts.map((p, i) => (
          <g
            key={p.label}
            className="cursor-pointer"
            onClick={() => setActiveIdx(i)}
            onMouseEnter={() => setActiveIdx(i)}
          >
            <circle cx={p.x} cy={p.y} r={8} fill="transparent" />
            <circle
              cx={p.x}
              cy={p.y}
              r={activeIdx === i ? 3.5 : 2}
              fill={activeIdx === i ? "var(--tone-chart-1)" : "var(--tone-bg-surface)"}
              stroke="var(--tone-chart-1)"
              strokeWidth={1.5}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

const BAR_THUMB_DATA = [
  { label: "Q1", val: 34 },
  { label: "Q2", val: 56 },
  { label: "Q3", val: 48 },
  { label: "Q4", val: 88 },
];

function BarChartThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [horiz, setHoriz] = React.useState(false);
  const [activeIdx, setActiveIdx] = React.useState(3);
  const active = BAR_THUMB_DATA[activeIdx];

  return (
    <div
      data-tone-interactive
      className="w-52 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2"
    >
      <div className="tone-tabular mb-1.5 flex items-center justify-between font-mono text-[length:calc(12px*var(--tone-font-scale,1))]">
        <span className="text-[var(--tone-ink-muted)]">
          {active.label} · <strong className="text-[var(--tone-ink)]">{active.val}</strong>
        </span>
        <button
          type="button"
          onClick={() => setHoriz((v) => !v)}
          className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 text-[var(--tone-accent-ink)] hover:bg-[var(--tone-bg-hover)]"
        >
          {horiz ? t("横向", "H") : t("纵向", "V")}
        </button>
      </div>
      {horiz ? (
        <div className="space-y-1">
          {BAR_THUMB_DATA.map((d, i) => (
            <button
              key={d.label}
              type="button"
              onClick={() => setActiveIdx(i)}
              onMouseEnter={() => setActiveIdx(i)}
              className="tone-focus flex w-full cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)]"
            >
              <span className="w-5 font-mono text-[12px] text-[var(--tone-ink-muted)]">
                {d.label}
              </span>
              <span className="h-2 flex-1 rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)]">
                <span
                  className="block h-full rounded-[var(--tone-radius-pill)]"
                  style={{
                    width: `${(d.val / 100) * 100}%`,
                    backgroundColor:
                      activeIdx === i ? "var(--tone-chart-1)" : "var(--tone-chart-2)",
                  }}
                />
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="flex h-11 items-end gap-2 px-1">
          {BAR_THUMB_DATA.map((d, i) => (
            <button
              key={d.label}
              type="button"
              onClick={() => setActiveIdx(i)}
              onMouseEnter={() => setActiveIdx(i)}
              className="tone-focus flex h-full flex-1 cursor-pointer flex-col items-center justify-end gap-0.5 rounded-[var(--tone-radius-sm)]"
              aria-label={`${d.label}: ${d.val}`}
            >
              <span
                className="w-full rounded-t-[calc(var(--tone-radius-sm)*0.6)]"
                style={{
                  height: `${(d.val / 100) * 100}%`,
                  backgroundColor: activeIdx === i ? "var(--tone-chart-1)" : "var(--tone-chart-2)",
                  opacity: activeIdx === i ? 1 : 0.7,
                }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function DonutChartThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const segs = [
    { id: "ui", label: t("UI", "UI"), value: 66, color: "var(--tone-chart-1)" },
    { id: "ext", label: t("扩展", "Ext"), value: 15, color: "var(--tone-chart-2)" },
    { id: "blk", label: t("区块", "Blk"), value: 5, color: "var(--tone-chart-3)" },
  ];
  const total = segs.reduce((s, x) => s + x.value, 0);
  const [selected, setSelected] = React.useState<string | null>(null);
  const activeSeg = segs.find((s) => s.id === selected);
  const r = 30;
  const circ = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div data-tone-interactive className="flex items-center gap-3">
      <svg
        viewBox="0 0 80 80"
        className="h-[78px] w-[78px] shrink-0"
        role="img"
        aria-label={t("环形占比预览", "Donut chart preview")}
      >
        <circle cx={40} cy={40} r={r} fill="none" stroke="var(--tone-bg-subtle)" strokeWidth={10} />
        {segs.map((seg) => {
          const dash = (seg.value / total) * circ;
          const curOffset = offset;
          offset += dash;
          const active = selected === seg.id;
          return (
            <circle
              key={seg.id}
              cx={40}
              cy={40}
              r={r}
              fill="none"
              stroke={seg.color}
              strokeWidth={active ? 12 : 10}
              strokeDasharray={`${dash} ${circ - dash}`}
              strokeDashoffset={-curOffset}
              opacity={selected && !active ? 0.35 : 1}
              transform="rotate(-90 40 40)"
              className="cursor-pointer"
              onClick={() => setSelected(active ? null : seg.id)}
            />
          );
        })}
        <text
          x={40}
          y={44}
          textAnchor="middle"
          fill="var(--tone-ink)"
          fontSize={14}
          fontWeight={600}
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {activeSeg ? activeSeg.value : total}
        </text>
      </svg>
      <div className="space-y-1 text-start font-mono text-[length:calc(12px*var(--tone-font-scale,1))]">
        {segs.map((seg) => {
          const active = selected === seg.id;
          return (
            <button
              key={seg.id}
              type="button"
              onClick={() => setSelected(active ? null : seg.id)}
              className={[
                "tone-focus flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-1 py-0.5",
                active
                  ? "bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]"
                  : "text-[var(--tone-ink-muted)]",
              ].join(" ")}
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: seg.color }} />
              <span>{seg.label}</span>
              <span className="tone-tabular">{seg.value}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const SPARK_DATA = [10, 16, 13, 22, 20, 28, 32];

function SparklineThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [mode, setMode] = React.useState<"area" | "line" | "bars">("area");
  const [idx, setIdx] = React.useState(6);
  const pts = SPARK_DATA.map((v, i) => ({ x: 6 + i * 24, y: 26 - ((v - 8) / 28) * 20, v }));
  const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");

  return (
    <div
      data-tone-interactive
      className="w-52 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2"
    >
      <div className="tone-tabular mb-1 flex items-center justify-between font-mono text-[length:calc(12px*var(--tone-font-scale,1))]">
        <span className="text-[var(--tone-ink-muted)]">
          RPS <strong className="text-[var(--tone-ink)]">{SPARK_DATA[idx]}.4k</strong>
        </span>
        <div className="inline-flex gap-0.5">
          {(["area", "line", "bars"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={[
                "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1 py-0.5",
                mode === m
                  ? "bg-[var(--tone-bg-subtle)] text-[var(--tone-accent-ink)]"
                  : "text-[var(--tone-ink-muted)]",
              ].join(" ")}
            >
              {m === "area" ? t("面", "A") : m === "line" ? t("线", "L") : t("柱", "B")}
            </button>
          ))}
        </div>
      </div>
      <svg
        viewBox="0 0 156 30"
        className="h-7 w-full"
        role="img"
        aria-label={t("迷你趋势预览", "Sparkline preview")}
      >
        {mode === "bars" ? (
          pts.map((p, i) => (
            <rect
              key={i}
              x={p.x - 5}
              y={p.y}
              width={10}
              height={28 - p.y}
              rx={2}
              fill={idx === i ? "var(--tone-chart-1)" : "var(--tone-chart-2)"}
              opacity={idx === i ? 1 : 0.65}
              className="cursor-pointer"
              onClick={() => setIdx(i)}
              onMouseEnter={() => setIdx(i)}
            />
          ))
        ) : (
          <>
            {mode === "area" ? (
              <path
                d={`${linePath} L${pts[pts.length - 1].x},28 L${pts[0].x},28 Z`}
                fill="var(--tone-chart-1)"
                opacity={0.18}
              />
            ) : null}
            <path d={linePath} fill="none" stroke="var(--tone-chart-1)" strokeWidth={1.8} />
            {pts.map((p, i) => (
              <circle
                key={i}
                cx={p.x}
                cy={p.y}
                r={idx === i ? 3.2 : 5}
                fill={idx === i ? "var(--tone-chart-1)" : "transparent"}
                className="cursor-pointer"
                onClick={() => setIdx(i)}
                onMouseEnter={() => setIdx(i)}
              />
            ))}
          </>
        )}
      </svg>
    </div>
  );
}

const HEATMAP_THUMB_LEVELS = [0, 1, 2, 3, 1, 2, 0, 2, 3, 1, 0, 3, 2, 1, 3, 2, 0, 1, 3, 2, 1];

function HeatmapGridThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [selected, setSelected] = React.useState(11);
  const [tone, setTone] = React.useState<"accent" | "success">("accent");
  const count = HEATMAP_THUMB_LEVELS[selected] * 4 + (selected % 3);

  return (
    <div
      data-tone-interactive
      className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5"
    >
      <div className="tone-tabular mb-1.5 flex items-center justify-between gap-3 font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
        <span>
          D{selected + 1} · <strong className="text-[var(--tone-ink)]">{count}</strong>
        </span>
        <button
          type="button"
          onClick={() => setTone((v) => (v === "accent" ? "success" : "accent"))}
          className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] text-[var(--tone-accent-ink)]"
        >
          {tone === "accent" ? t("主题色", "Accent") : t("成功色", "Success")}
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {HEATMAP_THUMB_LEVELS.map((lvl, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setSelected(idx)}
            aria-label={`${t("第", "Day ")}${idx + 1}: ${lvl}`}
            style={{
              opacity: lvl === 0 ? 0.14 : lvl * 0.31,
              backgroundColor: tone === "accent" ? "var(--tone-accent)" : "var(--tone-success)",
            }}
            className={[
              "tone-focus h-3 w-3 cursor-pointer rounded-[calc(var(--tone-radius-sm)*0.35)]",
              selected === idx
                ? "ring-1 ring-[var(--tone-ink)] ring-offset-1 ring-offset-[var(--tone-bg-surface)]"
                : "",
            ].join(" ")}
          />
        ))}
      </div>
    </div>
  );
}

function BreakdownBarThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const segs = [
    { id: "ui", label: t("UI", "UI"), value: 52, color: "var(--tone-chart-1)" },
    { id: "motion", label: t("动效", "Motion"), value: 30, color: "var(--tone-chart-2)" },
    { id: "icons", label: t("图标", "Icons"), value: 18, color: "var(--tone-chart-3)" },
  ];
  const [activeId, setActiveId] = React.useState("ui");
  const active = segs.find((s) => s.id === activeId) ?? segs[0];

  return (
    <div
      data-tone-interactive
      className="w-52 space-y-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5"
    >
      <div className="tone-tabular flex items-center justify-between font-mono text-[length:calc(12px*var(--tone-font-scale,1))]">
        <span className="font-medium text-[var(--tone-ink)]">{active.label}</span>
        <span className="text-[var(--tone-ink-muted)]">{active.value}%</span>
      </div>
      <div className="flex h-3 w-full gap-0.5 overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)]">
        {segs.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveId(s.id)}
            aria-label={`${s.label} ${s.value}%`}
            style={{
              width: `${s.value}%`,
              backgroundColor: s.color,
              opacity: activeId === s.id ? 1 : 0.45,
            }}
            className="tone-focus h-full cursor-pointer"
          />
        ))}
      </div>
      <div className="flex items-center justify-between font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
        {segs.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveId(s.id)}
            className={[
              "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1",
              activeId === s.id ? "text-[var(--tone-ink)]" : "",
            ].join(" ")}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

const COMBO_THUMB_DATA = [
  { label: "Aug", bar: 18, line: 64 },
  { label: "Sep", bar: 24, line: 66 },
  { label: "Oct", bar: 29, line: 69 },
  { label: "Nov", bar: 34, line: 72 },
  { label: "Dec", bar: 42, line: 75 },
];

function ComboChartThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [showBars, setShowBars] = React.useState(true);
  const [showLine, setShowLine] = React.useState(true);
  const [idx, setIdx] = React.useState(4);
  const active = COMBO_THUMB_DATA[idx];
  const linePts = COMBO_THUMB_DATA.map((d, i) => `${15 + i * 26},${42 - (d.line - 56) * 1.5}`).join(
    " "
  );

  return (
    <div
      data-tone-interactive
      className="w-52 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2"
    >
      <div className="tone-tabular mb-1 flex items-center justify-between gap-1 font-mono text-[length:calc(12px*var(--tone-font-scale,1))]">
        <span className="text-[var(--tone-ink-muted)]">
          {active.label} · {active.bar}k/{active.line}%
        </span>
        <div className="inline-flex gap-1">
          <button
            type="button"
            onClick={() => setShowBars((v) => !v || !showLine)}
            className={[
              "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1",
              showBars
                ? "bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]"
                : "text-[var(--tone-ink-faint)]",
            ].join(" ")}
          >
            {t("柱", "B")}
          </button>
          <button
            type="button"
            onClick={() => setShowLine((v) => !v || !showBars)}
            className={[
              "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-1",
              showLine
                ? "bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)]"
                : "text-[var(--tone-ink-faint)]",
            ].join(" ")}
          >
            {t("线", "L")}
          </button>
        </div>
      </div>
      <svg
        viewBox="0 0 140 44"
        className="h-11 w-full"
        role="img"
        aria-label={t("柱线组合预览", "Combo chart preview")}
      >
        {showBars
          ? COMBO_THUMB_DATA.map((d, i) => (
              <rect
                key={d.label}
                x={8 + i * 26}
                y={42 - d.bar * 0.8}
                width={14}
                height={d.bar * 0.8}
                rx={2}
                fill="var(--tone-chart-1)"
                opacity={idx === i ? 1 : 0.55}
                className="cursor-pointer"
                onClick={() => setIdx(i)}
                onMouseEnter={() => setIdx(i)}
              />
            ))
          : null}
        {showLine ? (
          <polyline fill="none" stroke="var(--tone-chart-3)" strokeWidth={2} points={linePts} />
        ) : null}
        {COMBO_THUMB_DATA.map((d, i) => (
          <circle
            key={d.label}
            cx={15 + i * 26}
            cy={42 - (d.line - 56) * 1.5}
            r={showLine ? (idx === i ? 3 : 2) : 0}
            fill="var(--tone-chart-3)"
            className="cursor-pointer"
            onClick={() => setIdx(i)}
          />
        ))}
      </svg>
    </div>
  );
}

const MATRIX_THUMB_VALUES = [18, 24, 38, 42, 27, 29, 41, 48, 26, 31];

function MatrixHeatmapThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [idx, setIdx] = React.useState(7);
  const rowLabel = idx < 5 ? "us-east" : "ap-tokyo";
  const colLabel = `${String((idx % 5) * 4).padStart(2, "0")}h`;

  return (
    <div
      data-tone-interactive
      className="w-52 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5"
    >
      <div className="tone-tabular flex items-center justify-between font-mono text-[length:calc(12px*var(--tone-font-scale,1))]">
        <span className="text-[var(--tone-ink-muted)]">
          {rowLabel} · {colLabel}
        </span>
        <strong className="text-[var(--tone-ink)]">{MATRIX_THUMB_VALUES[idx]}ms</strong>
      </div>
      <div className="grid grid-cols-5 gap-1">
        {MATRIX_THUMB_VALUES.map((val, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIdx(i)}
            onMouseEnter={() => setIdx(i)}
            aria-label={`${t("节点", "Cell")} ${i + 1}: ${val}ms`}
            style={{ opacity: Math.min(1, Math.max(0.22, val / 50)) }}
            className={[
              "tone-focus h-4 cursor-pointer rounded-[calc(var(--tone-radius-sm)*0.5)] bg-[var(--tone-chart-1)]",
              idx === i
                ? "ring-1 ring-[var(--tone-ink)] ring-offset-1 ring-offset-[var(--tone-bg-surface)]"
                : "",
            ].join(" ")}
          />
        ))}
      </div>
    </div>
  );
}

const FUNNEL_THUMB_STAGES = [
  { id: "visit", zh: "访问", en: "Visit", value: 18400, compare: 15200, pct: 100 },
  { id: "cli", zh: "安装", en: "Install", value: 9240, compare: 7180, pct: 50 },
  { id: "live", zh: "上线", en: "Deploy", value: 2890, compare: 2040, pct: 16 },
];

function FunnelChartThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [idx, setIdx] = React.useState(1);
  const [compare, setCompare] = React.useState(false);
  const active = FUNNEL_THUMB_STAGES[idx];

  return (
    <div
      data-tone-interactive
      className="w-52 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5"
    >
      <div className="tone-tabular flex items-center justify-between font-mono text-[length:calc(12px*var(--tone-font-scale,1))]">
        <span className="text-[var(--tone-ink-muted)]">
          {t(active.zh, active.en)} ·{" "}
          <strong className="text-[var(--tone-ink)]">{active.pct}%</strong>
        </span>
        <button
          type="button"
          onClick={() => setCompare((v) => !v)}
          className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] text-[var(--tone-accent-ink)]"
        >
          {compare ? t("含对比", "MoM on") : t("对比", "MoM")}
        </button>
      </div>
      <div className="space-y-1.5">
        {FUNNEL_THUMB_STAGES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setIdx(i)}
            className="tone-focus block w-full cursor-pointer space-y-0.5 rounded-[var(--tone-radius-sm)] text-start"
            aria-label={`${t(s.zh, s.en)}: ${s.value}`}
          >
            <div className="flex h-2 w-full rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)]">
              <span
                className="h-full rounded-[var(--tone-radius-pill)]"
                style={{
                  width: `${s.pct}%`,
                  backgroundColor: "var(--tone-chart-1)",
                  opacity: idx === i ? 1 : 0.6,
                }}
              />
            </div>
            {compare ? (
              <div className="flex h-1 w-full rounded-[var(--tone-radius-pill)]">
                <span
                  className="h-full rounded-[var(--tone-radius-pill)] bg-[var(--tone-chart-2)] opacity-60"
                  style={{ width: `${Math.round((s.compare / 18400) * 100)}%` }}
                />
              </div>
            ) : null}
          </button>
        ))}
      </div>
    </div>
  );
}

function RadialGaugeThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [val, setVal] = React.useState(76);
  const color =
    val >= 85 ? "var(--tone-danger)" : val >= 65 ? "var(--tone-warning)" : "var(--tone-success)";
  const r = 34;
  const semiCirc = Math.PI * r;
  const filled = (val / 100) * semiCirc;

  return (
    <div data-tone-interactive className="flex flex-col items-center gap-1">
      <svg
        viewBox="0 0 96 54"
        className="h-[54px] w-[96px]"
        role="img"
        aria-label={t("负载仪表盘预览", "Gauge preview")}
      >
        <path
          d="M 14 46 A 34 34 0 0 1 82 46"
          fill="none"
          stroke="var(--tone-bg-subtle)"
          strokeWidth={9}
          strokeLinecap="round"
        />
        <path
          d="M 14 46 A 34 34 0 0 1 82 46"
          fill="none"
          stroke={color}
          strokeWidth={9}
          strokeLinecap="round"
          strokeDasharray={`${filled} ${semiCirc}`}
        />
        <text
          x={48}
          y={45}
          textAnchor="middle"
          fill="var(--tone-ink)"
          fontSize={16}
          fontWeight={600}
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {val}%
        </text>
      </svg>
      <div className="tone-tabular inline-flex gap-1 font-mono text-[length:calc(12px*var(--tone-font-scale,1))]">
        {[42, 76, 93].map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => setVal(preset)}
            className={[
              "tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border px-2 py-0.5",
              val === preset
                ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
            ].join(" ")}
          >
            {preset}%
          </button>
        ))}
      </div>
    </div>
  );
}

function QrCodeThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [preset, setPreset] = React.useState<"docs" | "cli">("docs");
  const [style, setStyle] = React.useState<ToneQrCodeStyle>("rounded");
  const [copied, setCopied] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const url =
    preset === "docs"
      ? "https://tonenote.chendahuang.com"
      : "https://tonenote.chendahuang.com/r/tone";

  const copyUrl = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    navigator.clipboard?.writeText?.(url).catch(() => {});
    setCopied(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setCopied(false);
    }, 1200);
  };

  return (
    <div data-tone-interactive className="flex items-center gap-3">
      <ToneQrCode value={url} size={76} moduleStyle={style} locale={locale} />
      <div className="flex flex-col gap-1 font-mono text-[length:calc(12px*var(--tone-font-scale,1))]">
        <button
          type="button"
          onClick={() => setPreset((p) => (p === "docs" ? "cli" : "docs"))}
          className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 text-start text-[var(--tone-ink)] hover:bg-[var(--tone-bg-hover)]"
        >
          {preset === "docs" ? "/docs" : "/r/tone"}
        </button>
        <button
          type="button"
          onClick={() =>
            setStyle((s) => (s === "rounded" ? "dots" : s === "dots" ? "square" : "rounded"))
          }
          className="tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 text-start text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)]"
        >
          {style}
        </button>
        <button
          type="button"
          onClick={copyUrl}
          className="tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 text-start text-[var(--tone-accent-ink)] hover:bg-[var(--tone-bg-hover)]"
        >
          {copied ? (
            <Check className="h-3 w-3" strokeWidth={2} />
          ) : (
            <Copy className="h-3 w-3" strokeWidth={1.75} />
          )}
          <span>{copied ? t("已复制", "Copied") : t("复制", "Copy")}</span>
        </button>
      </div>
    </div>
  );
}

export const DATA_ENTRIES: readonly ComponentDocEntry[] = [
  {
    slug: "avatar",
    name: "Avatar",
    nameZh: "头像",
    exportName: "ToneAvatar",
    category: "data",
    registryItem: "avatar",
    keywords: ["user", "profile", "initials", "group", "头像", "用户"],
    code: `import { ToneAvatar, ToneAvatarGroup } from "@/components/tone/avatar";

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <ToneAvatar name="Shen Zhiyao" size="md" status="online" />
      <ToneAvatarGroup
        max={3}
        items={[{ name: "Shen Zhiyao" }, { name: "Lin Qi" }, { name: "Alexandrina Kowalski" }]}
      />
    </div>
  );
}`,
    props: [
      {
        name: "name",
        type: "string",
        descriptionZh: "用户名（自动取首字母并生成固定底色）。",
        descriptionEn: "Name for initials and deterministic color.",
      },
      {
        name: "status",
        type: '"online" | "busy" | "away" | "offline"',
        descriptionZh: "在线状态角标。",
        descriptionEn: "Presence indicator.",
      },
    ],
    renderDemo: (locale) => {
      const t = (zh: string, en: string) => resolveLocaleCopy(locale, "components-data", zh, en);
      const tMeta = (zh: string, en: string) =>
        resolveLocaleCopy(locale, "components-meta", zh, en);
      const members = [ALDER_MEMBERS[0], ALDER_MEMBERS[1], ALDER_MEMBERS[3]];
      return (
        <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
          <div className="flex items-center justify-between gap-2 pb-3">
            <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              {t("文档值班维护", "On-Call Maintainers")}
            </span>
            <ToneAvatarGroup
              max={4}
              size="sm"
              items={ALDER_MEMBERS.map((m) => ({ name: tMeta(m.zh, m.en) }))}
            />
          </div>
          <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)]">
            {members.map((m) => {
              const displayName = tMeta(m.zh, m.en);
              return (
                <div key={m.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <ToneAvatar name={displayName} size="md" status={m.status} />
                    <div className="min-w-0">
                      <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                        {displayName}
                      </div>
                      <div className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {tMeta(m.roleZh, m.roleEn)}
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    {m.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      );
    },
    renderThumbnail: (locale) => <AvatarThumb locale={locale} />,
  },
  {
    slug: "table",
    name: "Table",
    nameZh: "表格",
    exportName: "ToneTable",
    category: "data",
    registryItem: "table",
    keywords: ["grid", "rows", "tabular", "html", "表格"],
    wideStage: true,
    code: `import {
  ToneTable,
  ToneTableHeader,
  ToneTableBody,
  ToneTableRow,
  ToneTableHead,
  ToneTableCell,
} from "@/components/ui/table";

export function Example() {
  return (
    <ToneTable>
      <ToneTableHeader>
        <ToneTableRow>
          <ToneTableHead>Endpoint</ToneTableHead>
          <ToneTableHead>Method</ToneTableHead>
          <ToneTableHead className="text-end">P95</ToneTableHead>
        </ToneTableRow>
      </ToneTableHeader>
      <ToneTableBody>
        <ToneTableRow>
          <ToneTableCell>/v1/docs/handbook-v3/revisions</ToneTableCell>
          <ToneTableCell>GET</ToneTableCell>
          <ToneTableCell className="text-end">37 ms</ToneTableCell>
        </ToneTableRow>
      </ToneTableBody>
    </ToneTable>
  );
}`,
    props: [
      {
        name: "bordered",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "外层卡片边框包裹。",
        descriptionEn: "Wrap table in bordered frame.",
      },
      {
        name: "wrapperClassName",
        type: "string",
        descriptionZh: "外层滚动容器类名。",
        descriptionEn: "Scroll wrapper class name.",
      },
    ],
    renderDemo: () => (
      <div className="w-full">
        <ToneTable wrapperClassName="tone-scroll-fade-r sm:[mask-image:none]">
          <ToneTableHeader>
            <ToneTableRow>
              <ToneTableHead>Endpoint</ToneTableHead>
              <ToneTableHead>Method</ToneTableHead>
              <ToneTableHead>Status</ToneTableHead>
              <ToneTableHead className="text-end">P95</ToneTableHead>
            </ToneTableRow>
          </ToneTableHeader>
          <ToneTableBody>
            {ALDER_ENDPOINTS.map((row) => (
              <ToneTableRow key={row.ep}>
                <ToneTableCell className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
                  {row.ep}
                </ToneTableCell>
                <ToneTableCell className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {row.method}
                </ToneTableCell>
                <ToneTableCell>
                  <ToneBadge tone="success">{row.status}</ToneBadge>
                </ToneTableCell>
                <ToneTableCell className="tone-tabular text-end text-[length:calc(13px*var(--tone-font-scale,1))]">
                  {row.p95}
                </ToneTableCell>
              </ToneTableRow>
            ))}
          </ToneTableBody>
        </ToneTable>
      </div>
    ),
    renderThumbnail: (locale) => <TableThumb locale={locale} />,
  },
  {
    slug: "data-table",
    name: "Data Table",
    nameZh: "数据表格",
    exportName: "ToneDataTable",
    category: "data",
    registryItem: "data-table",
    keywords: ["sort", "filter", "search", "selection", "pagination", "数据表"],
    wideStage: true,
    code: `import { ToneDataTable } from "@/components/ui/data-table";

const rows = [
  { id: "1", code: "handbook-v3", version: "3.4.2", uptime: "99.47%" },
  { id: "2", code: "release-notes", version: "3.4.2", uptime: "99.12%" },
];

export function Example() {
  return (
    <ToneDataTable
      data={rows}
      getRowId={(r) => r.id}
      searchKeys={["code"]}
      selectable
      columns={[
        { id: "code", header: "Workspace", sortable: true, sortValue: (r) => r.code, cell: (r) => r.code },
        { id: "version", header: "Version", cell: (r) => r.version },
        { id: "uptime", header: "Uptime", align: "right", cell: (r) => r.uptime },
      ]}
    />
  );
}`,
    props: [
      {
        name: "data",
        type: "ReadonlyArray<T>",
        descriptionZh: "数据源数组。",
        descriptionEn: "Row data array.",
      },
      {
        name: "columns",
        type: "ReadonlyArray<ToneDataTableColumn<T>>",
        descriptionZh: "列定义。",
        descriptionEn: "Column definitions.",
      },
      {
        name: "selectable",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "开启行复选与批量操作。",
        descriptionEn: "Enable row selection.",
      },
    ],
    renderDemo: (locale) => <DataTableDemo locale={locale} />,
    renderThumbnail: (locale) => <DataTableThumb locale={locale} />,
  },
  {
    slug: "virtual-data-grid",
    name: "Virtual Data Grid",
    nameZh: "虚拟滚动网格",
    exportName: "ToneVirtualDataGrid",
    category: "data",
    registryItem: "data-grid",
    keywords: ["virtual", "tanstack", "bigdata", "pinning", "resize", "虚拟表格"],
    wideStage: true,
    code: `import { ToneVirtualDataGrid } from "@/components/tone/data-grid";

const rows = Array.from({ length: 200 }, (_, i) => ({
  id: \`doc-\${i + 1}\`,
  service: "handbook-v3",
  latencyMs: 14 + (i % 40),
}));

export function Example() {
  return (
    <ToneVirtualDataGrid
      data={rows}
      getRowId={(r) => r.id}
      height={340}
      enableFiltering
      columns={[
        { id: "id", accessorKey: "id", header: "ID", size: 110, sortable: true, pinnable: true },
        { id: "service", accessorKey: "service", header: "Service", size: 150 },
        { id: "latencyMs", accessorKey: "latencyMs", header: "Latency", align: "right", numeric: true },
      ]}
    />
  );
}`,
    props: [
      {
        name: "data",
        type: "ReadonlyArray<TData>",
        descriptionZh: "千级以上大数据集。",
        descriptionEn: "Virtualized dataset rows.",
      },
      {
        name: "height",
        type: "number",
        defaultValue: "420",
        descriptionZh: "虚拟视口高度（px）。",
        descriptionEn: "Viewport height in pixels.",
      },
    ],
    renderDemo: (locale) => {
      if (resolvedHeavyDataGrid) {
        const Resolved = resolvedHeavyDataGrid.VirtualDataGridHeavyDemo;
        return <Resolved locale={locale} />;
      }
      return (
        <React.Suspense
          fallback={
            <div className="flex h-64 w-full items-center justify-center text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {resolveLocaleCopy(
                locale,
                "components-data",
                "加载虚拟表格...",
                "Loading virtual grid..."
              )}
            </div>
          }
        >
          <LazyVirtualDataGridDemo locale={locale} />
        </React.Suspense>
      );
    },
    renderThumbnail: (locale) => <VirtualDataGridThumb locale={locale} />,
  },
  {
    slug: "descriptions",
    name: "Descriptions",
    nameZh: "键值描述列表",
    exportName: "ToneDescriptions",
    category: "data",
    registryItem: "descriptions",
    keywords: ["kv", "metadata", "detail", "specs", "详情列表", "键值对"],
    wideStage: true,
    code: `import { ToneDescriptions } from "@/components/ui/descriptions";

export function Example() {
  return (
    <ToneDescriptions
      title="Sync Metadata"
      columns={2}
      items={[
        { label: "Version", value: "3.4.2", mono: true },
        { label: "Region", value: "cn-east-1", mono: true },
        { label: "Domain", value: "handbook.tonenote.app", mono: true, span: 2 },
      ]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<ToneDescriptionItem>",
        descriptionZh: "键值对条目列表。",
        descriptionEn: "Key-value pairs.",
      },
      {
        name: "columns",
        type: "1 | 2 | 3",
        defaultValue: "2",
        descriptionZh: "桌面端列数。",
        descriptionEn: "Desktop column count.",
      },
    ],
    renderDemo: (locale) => <DescriptionsDemo locale={locale} />,
    renderThumbnail: (locale) => <DescriptionsThumb locale={locale} />,
  },
  {
    slug: "kpi-card",
    name: "KPI Card",
    nameZh: "指标卡片",
    exportName: "ToneKpiCard",
    category: "data",
    registryItem: "kpi-card",
    keywords: ["metric", "stat", "number", "dashboard", "指标卡", "统计"],
    code: `import { ToneKpiCard } from "@/components/ui/kpi-card";

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <ToneKpiCard label="Active Docs" value={1482} delta="+1.83%" deltaTone="success" />
      <ToneKpiCard label="Sync P95" value={37} suffix=" ms" delta="-14 ms" deltaTone="success" />
    </div>
  );
}`,
    props: [
      {
        name: "label",
        type: "string",
        descriptionZh: "指标名称。",
        descriptionEn: "Metric label.",
      },
      {
        name: "value",
        type: "number | string",
        descriptionZh: "核心数值。",
        descriptionEn: "Metric value.",
      },
      {
        name: "delta",
        type: "string",
        descriptionZh: "环比变化标签。",
        descriptionEn: "Trend delta badge.",
      },
    ],
    renderDemo: (locale) => (
      <div className="grid w-full max-w-lg grid-cols-1 gap-3 sm:grid-cols-2">
        <ToneKpiCard
          label={resolveLocaleCopy(locale, "components-data", "活跃文档", "Active Docs")}
          value={ALDER_METRICS.activeDocs}
          delta={ALDER_METRICS.activeDocsDelta}
          deltaTone="success"
          icon={<Activity className="h-4 w-4" />}
        />
        <ToneKpiCard
          label={resolveLocaleCopy(locale, "components-data", "同步 P95 延迟", "Sync P95")}
          value={ALDER_METRICS.syncP95Ms}
          suffix=" ms"
          delta={ALDER_METRICS.syncP95Delta}
          deltaTone="success"
        />
      </div>
    ),
    renderThumbnail: (locale) => <KpiCardThumb locale={locale} />,
  },
  {
    slug: "rolling-number",
    name: "Rolling Number",
    nameZh: "滚动数字",
    exportName: "ToneRollingNumber",
    category: "data",
    registryItem: "rolling-number",
    keywords: ["counter", "odometer", "animate", "tabular", "数字动画"],
    code: `import * as React from "react";
import { ToneButton } from "@/components/ui/button";
import { ToneRollingNumber } from "@/components/ui/rolling-number";

export function Example() {
  const [value, setValue] = React.useState(48390);
  return (
    <ToneButton variant="secondary" onClick={() => setValue((v) => v + 2640)}>
      <ToneRollingNumber value={value} prefix="$" decimals={0} />
    </ToneButton>
  );
}`,
    props: [
      {
        name: "value",
        type: "number | string",
        descriptionZh: "目标展示数值。",
        descriptionEn: "Target numeric value.",
      },
      {
        name: "decimals",
        type: "number",
        defaultValue: "0",
        descriptionZh: "小数位数。",
        descriptionEn: "Decimal places.",
      },
    ],
    renderDemo: (locale) => <RollingNumberDemo locale={locale} />,
    renderThumbnail: (locale) => <RollingNumberThumb locale={locale} />,
  },
  {
    slug: "timeline",
    name: "Timeline",
    nameZh: "时间轴",
    exportName: "ToneTimeline",
    category: "data",
    registryItem: "timeline",
    keywords: ["history", "events", "activity", "log", "时间线"],
    code: `import { ToneTimeline } from "@/components/ui/timeline";

export function Example() {
  return (
    <ToneTimeline
      items={[
        { id: "1", title: "Sync service 3.4.2 live", time: "09:14", tone: "success" },
        { id: "2", title: "46 workspaces verified", time: "09:08", tone: "info" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<ToneTimelineItem>",
        descriptionZh: "时间节点数组。",
        descriptionEn: "Timeline event entries.",
      },
      {
        name: "className",
        type: "string",
        descriptionZh: "外容器自定义类。",
        descriptionEn: "Optional class name.",
      },
    ],
    renderDemo: (locale) => {
      const t = (zh: string, en: string) => resolveLocaleCopy(locale, "components-data", zh, en);
      return (
        <div className="w-full max-w-md">
          <ToneTimeline
            items={[
              {
                id: "1",
                title: t("ToneNote 同步服务 3.4.2 已生效", "ToneNote sync 3.4.2 live"),
                time: t("今天 09:14", "Today 09:14"),
                detail: "7d3c9b4 · cn-northwest-1",
                tone: "success",
              },
              {
                id: "2",
                title: t("46 个工作区同步校验完成", "46 workspaces verified"),
                time: t("今天 09:08", "Today 09:08"),
                detail: t("1,482 篇文档 · 37 ms P95", "1,482 docs · 37 ms P95"),
                tone: "info",
              },
              {
                id: "3",
                title: t("旧版归档策略已生效", "Legacy archive policy enabled"),
                time: t("昨天 16:42", "Yesterday 16:42"),
                tone: "neutral",
              },
            ]}
          />
        </div>
      );
    },
    renderThumbnail: (locale) => <TimelineThumb locale={locale} />,
  },
  {
    slug: "code-block",
    name: "Code Block",
    nameZh: "代码块",
    exportName: "ToneCodeBlock",
    category: "data",
    registryItem: "code-block",
    keywords: ["snippet", "copy", "tabs", "cli", "代码块"],
    wideStage: true,
    code: `import { ToneCodeBlock } from "@/components/ui/code-block";

export function Example() {
  return (
    <ToneCodeBlock
      showLineNumbers
      tabs={[
        { id: "pnpm", label: "pnpm", code: "pnpm dlx shadcn@latest add @tone/button" },
        { id: "npm", label: "npm", code: "npx shadcn@latest add @tone/button" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "tabs",
        type: "ReadonlyArray<ToneCodeTab>",
        descriptionZh: "多语言/多命令代码标签页。",
        descriptionEn: "Code tabs.",
      },
      {
        name: "showLineNumbers",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "显示行号。",
        descriptionEn: "Display line numbers.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-lg">
        <ToneCodeBlock
          showLineNumbers
          locale={locale}
          tabs={[
            {
              id: "tsx",
              label: "button.tsx",
              code: `import { ToneButton } from "@/components/ui/button";\n\nexport function SaveBar() {\n  return <ToneButton variant="primary">Save</ToneButton>;\n}`,
            },
            {
              id: "cli",
              label: "CLI",
              code: `npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/button.json`,
            },
          ]}
        />
      </div>
    ),
    renderThumbnail: (locale) => <CodeBlockThumb locale={locale} />,
  },
  {
    slug: "prose",
    name: "Prose",
    nameZh: "排版正文",
    exportName: "ToneProse",
    category: "data",
    registryItem: "prose",
    keywords: ["typography", "article", "markdown", "reading", "长文排版"],
    code: `import { ToneProse } from "@/components/ui/prose";

export function Example() {
  return (
    <ToneProse>
      <h3>Migration Notes</h3>
      <p>Read replicas drain cleanly within thirty seconds of regional cutover.</p>
    </ToneProse>
  );
}`,
    props: [
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        descriptionZh: "正文字号阶梯。",
        descriptionEn: "Type scale.",
      },
      {
        name: "measure",
        type: '"narrow" | "default" | "wide"',
        defaultValue: '"default"',
        descriptionZh: "单行最大宽度约束。",
        descriptionEn: "Line measure limit.",
      },
    ],
    renderDemo: (locale) => {
      const t = (zh: string, en: string) => resolveLocaleCopy(locale, "components-data", zh, en);
      return (
        <div className="w-full max-w-lg rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5">
          <ToneProse size="sm" className="w-full">
            <h3>{t("主从库零停机切换复盘", "Zero-downtime primary cutover")}</h3>
            <p>
              {t(
                "周一凌晨完成东京区域主库迁移，读写流量在 18 秒内平滑切换至新集群，核心接口 P99 延迟保持在 32ms 以内。",
                "Completed the Tokyo primary migration early Monday. Read and write traffic drained cleanly to the standby cluster in 18 seconds while P99 latency held under 32ms."
              )}
            </p>
            <ul>
              <li>
                {t(
                  "切换前先预热只读副本连接池，避开冷启动抖动",
                  "Pre-warmed connection pools on read replicas prior to promotion"
                )}
              </li>
              <li>
                {t(
                  "旧主节点保留 30 分钟只读窗口，方便核对校验和",
                  "Kept the previous primary in read-only mode for 30 minutes to verify checksums"
                )}
              </li>
            </ul>
            <blockquote>
              {t(
                "先测清回滚路径的耗时上限，再决定是否收紧维护窗口。",
                "Measure the rollback path ceiling first; only then tighten the maintenance window."
              )}
            </blockquote>
            <pre>
              <code>{`target_region = "ap-northeast-1"\nmax_drain_seconds = 30`}</code>
            </pre>
          </ToneProse>
        </div>
      );
    },
    renderThumbnail: (locale) => <ProseThumb locale={locale} />,
  },
  {
    slug: "line-area-chart",
    name: "Line & Area Chart",
    nameZh: "折线面积图",
    exportName: "ToneLineAreaChart",
    category: "data",
    registryItem: "charts",
    keywords: ["chart", "svg", "trend", "line", "area", "折线图", "趋势图"],
    wideStage: true,
    code: `import { ToneLineAreaChart } from "@/components/tone/charts";

export function Example() {
  return (
    <ToneLineAreaChart
      labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
      series={[{ id: "req", label: "Requests", data: [42, 56, 51, 68, 74, 62, 85], area: true }]}
    />
  );
}`,
    props: [
      {
        name: "labels",
        type: "ReadonlyArray<string>",
        descriptionZh: "X 轴刻度标签。",
        descriptionEn: "X-axis labels.",
      },
      {
        name: "series",
        type: "ReadonlyArray<ToneChartSeries>",
        descriptionZh: "数据序列数组。",
        descriptionEn: "Chart series definitions.",
      },
    ],
    renderDemo: (locale) => <LineAreaChartDemo locale={locale} />,
    renderThumbnail: (locale) => <LineAreaChartThumb locale={locale} />,
  },
  {
    slug: "bar-chart",
    name: "Bar Chart",
    nameZh: "柱状图",
    exportName: "ToneBarChart",
    category: "data",
    registryItem: "charts",
    keywords: ["chart", "column", "histogram", "comparison", "柱状图"],
    wideStage: true,
    code: `import { ToneBarChart } from "@/components/tone/charts";

export function Example() {
  return (
    <ToneBarChart
      labels={["Q1", "Q2", "Q3", "Q4"]}
      series={[
        { id: "web", label: "Web", data: [120, 168, 152, 214] },
        { id: "cli", label: "CLI", data: [64, 92, 118, 146] },
      ]}
    />
  );
}`,
    props: [
      {
        name: "orientation",
        type: '"vertical" | "horizontal"',
        defaultValue: '"vertical"',
        descriptionZh: "垂直或水平柱体方向。",
        descriptionEn: "Bar orientation.",
      },
      {
        name: "series",
        type: "ReadonlyArray<ToneBarSeries>",
        descriptionZh: "多组柱图数据序列。",
        descriptionEn: "Bar series definitions.",
      },
    ],
    renderDemo: (locale) => <BarChartDemo locale={locale} />,
    renderThumbnail: (locale) => <BarChartThumb locale={locale} />,
  },
  {
    slug: "donut-chart",
    name: "Donut Chart",
    nameZh: "环形图",
    exportName: "ToneDonutChart",
    category: "data",
    registryItem: "charts",
    keywords: ["pie", "ring", "share", "proportion", "环形图", "饼图"],
    code: `import { ToneDonutChart } from "@/components/tone/charts";

export function Example() {
  return (
    <ToneDonutChart
      centerLabel="Total"
      centerValue="86"
      segments={[
        { id: "ui", label: "UI", value: 66 },
        { id: "ext", label: "Extensions", value: 15 },
        { id: "blocks", label: "Blocks", value: 5 },
      ]}
    />
  );
}`,
    props: [
      {
        name: "segments",
        type: "ReadonlyArray<ToneDonutSegment>",
        descriptionZh: "扇区分段数据。",
        descriptionEn: "Ring segments.",
      },
      {
        name: "centerValue",
        type: "string",
        descriptionZh: "圆心主指标读数。",
        descriptionEn: "Center primary metric.",
      },
    ],
    renderDemo: (locale) => <DonutChartDemo locale={locale} />,
    renderThumbnail: (locale) => <DonutChartThumb locale={locale} />,
  },
  {
    slug: "sparkline",
    name: "Sparkline",
    nameZh: "迷你趋势线",
    exportName: "ToneSparkline",
    category: "data",
    registryItem: "charts",
    keywords: ["mini", "trend", "inline", "chart", "迷你折线"],
    code: `import { ToneSparkline } from "@/components/tone/charts";

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <ToneSparkline data={[12, 18, 15, 24, 21, 30, 28]} variant="line" showEndDot />
      <ToneSparkline data={[8, 14, 19, 16, 25, 29, 34]} variant="area" showEndDot />
    </div>
  );
}`,
    props: [
      {
        name: "data",
        type: "ReadonlyArray<number>",
        descriptionZh: "数值序列。",
        descriptionEn: "Numeric series.",
      },
      {
        name: "variant",
        type: '"line" | "area" | "bars"',
        defaultValue: '"area"',
        descriptionZh: "展示形态。",
        descriptionEn: "Sparkline style.",
      },
      {
        name: "responsive",
        type: "boolean",
        defaultValue: "false",
        descriptionZh:
          "自动随父容器宽度调整 SVG viewBox，避免宽容器下变形或窄容器下裁切（传入 w-full 时也会自动启用）。",
        descriptionEn:
          "Automatically sync SVG viewBox width to the parent container via ResizeObserver so curves, end dots, and tooltips never clip or distort (also enabled when className includes w-full).",
      },
    ],
    renderDemo: (locale) => {
      const t = (zh: string, en: string) => resolveLocaleCopy(locale, "components-data", zh, en);
      const rows = [
        {
          id: "rps",
          label: t("边缘吞吐", "Edge RPS"),
          value: "14.8k/s",
          delta: "+8.2%",
          variant: "line" as const,
          data: [12, 18, 15, 24, 21, 30, 28],
        },
        {
          id: "cache",
          label: t("缓存命中", "Cache Hit"),
          value: "96.4%",
          delta: "+1.9%",
          variant: "area" as const,
          data: [8, 14, 19, 16, 25, 29, 34],
        },
        {
          id: "queue",
          label: t("构建队列", "Build Queue"),
          value: "24",
          delta: "-12%",
          variant: "bars" as const,
          data: [14, 22, 18, 26, 20, 32, 24],
        },
      ];
      return (
        <div className="w-full max-w-md divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4">
          {rows.map((row) => (
            <div key={row.id} className="flex items-center justify-between gap-4 py-3">
              <div className="min-w-0">
                <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                  {row.label}
                </div>
                <div className="tone-tabular mt-0.5 flex items-baseline gap-2 font-mono">
                  <span className="text-[length:calc(15px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                    {row.value}
                  </span>
                  <span className="text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-success-ink)]">
                    {row.delta}
                  </span>
                </div>
              </div>
              <ToneSparkline
                data={row.data}
                variant={row.variant}
                width={108}
                height={30}
                showEndDot={row.variant !== "bars"}
              />
            </div>
          ))}
        </div>
      );
    },
    renderThumbnail: (locale) => <SparklineThumb locale={locale} />,
  },
  {
    slug: "heatmap-grid",
    name: "Heatmap Grid",
    nameZh: "热力矩阵图",
    exportName: "ToneHeatmapGrid",
    category: "data",
    registryItem: "charts",
    keywords: ["calendar", "contributions", "activity", "matrix", "热力图"],
    wideStage: true,
    code: `import { ToneHeatmapGrid } from "@/components/tone/charts";

const cells = Array.from({ length: 28 }, (_, i) => ({
  date: \`2026-12-\${String(i + 1).padStart(2, "0")}\`,
  count: (i * 3) % 10,
}));

export function Example() {
  return <ToneHeatmapGrid data={cells} unitLabel="commits" />;
}`,
    props: [
      {
        name: "data",
        type: "ReadonlyArray<ToneHeatmapCell>",
        descriptionZh: "日期与计数值数组。",
        descriptionEn: "Date-count heatmap cells.",
      },
      {
        name: "unitLabel",
        type: "string",
        descriptionZh: "悬浮提示中的计量单位文案。",
        descriptionEn: "Unit label in cell tooltip.",
      },
    ],
    renderDemo: (locale) => <HeatmapGridDemo locale={locale} />,
    renderThumbnail: (locale) => <HeatmapGridThumb locale={locale} />,
  },
  {
    slug: "breakdown-bar",
    name: "Breakdown Bar",
    nameZh: "占比分段条",
    exportName: "ToneBreakdownBar",
    category: "data",
    registryItem: "charts",
    keywords: ["stacked", "storage", "distribution", "bar", "占比条"],
    code: `import { ToneBreakdownBar } from "@/components/tone/charts";

export function Example() {
  return (
    <ToneBreakdownBar
      title="Bundle Breakdown"
      segments={[
        { id: "ui", label: "UI", value: 44 },
        { id: "motion", label: "Motion", value: 28 },
        { id: "icons", label: "Icons", value: 18 },
      ]}
    />
  );
}`,
    props: [
      {
        name: "segments",
        type: "ReadonlyArray<ToneBreakdownSegment>",
        descriptionZh: "分段占比数据。",
        descriptionEn: "Breakdown segments.",
      },
      {
        name: "total",
        type: "number",
        descriptionZh: "可选目标总量。",
        descriptionEn: "Optional target total.",
      },
    ],
    renderDemo: (locale) => <BreakdownBarDemo locale={locale} />,
    renderThumbnail: (locale) => <BreakdownBarThumb locale={locale} />,
  },
  {
    slug: "combo-chart",
    name: "Combo Chart",
    nameZh: "柱线组合图",
    exportName: "ToneComboChart",
    category: "data",
    registryItem: "charts",
    keywords: ["combo", "dual-axis", "bar", "line", "chart", "柱线组合", "双轴图"],
    wideStage: true,
    code: `import { ToneComboChart } from "@/components/tone/charts";

export function Example() {
  return (
    <ToneComboChart
      labels={["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]}
      leftAxisLabel="Installs"
      rightAxisLabel="Retention"
      barSeries={[{ id: "cli", label: "CLI", data: [18, 24, 29, 34, 42, 51] }]}
      lineSeries={[{ id: "ret", label: "7d Ret", data: [61, 65, 67, 69, 72, 75] }]}
    />
  );
}`,
    props: [
      {
        name: "labels",
        type: "ReadonlyArray<string>",
        descriptionZh: "共享的 X 轴类目刻度。",
        descriptionEn: "Shared X-axis category labels.",
      },
      {
        name: "barSeries",
        type: "ReadonlyArray<ToneBarSeries>",
        descriptionZh: "绑定左侧 Y 轴的柱状图序列。",
        descriptionEn: "Bar series plotted against the left Y-axis.",
      },
      {
        name: "lineSeries",
        type: "ReadonlyArray<ToneChartSeries>",
        descriptionZh: "绑定右侧 Y 轴的折线序列。",
        descriptionEn: "Line series plotted against the right Y-axis.",
      },
      {
        name: "stackedBars",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "是否将多组柱图堆叠显示。",
        descriptionEn: "Stack bar series per category.",
      },
      {
        name: "curve",
        type: '"smooth" | "linear" | "step"',
        defaultValue: '"smooth"',
        descriptionZh: "折线插值曲线类型。",
        descriptionEn: "Line curve interpolation mode.",
      },
    ],
    renderDemo: (locale) => <ComboChartDemo locale={locale} />,
    renderThumbnail: (locale) => <ComboChartThumb locale={locale} />,
  },
  {
    slug: "matrix-heatmap",
    name: "Matrix Heatmap",
    nameZh: "二维矩阵热力图",
    exportName: "ToneMatrixHeatmap",
    category: "data",
    registryItem: "charts",
    keywords: ["matrix", "heatmap", "cohort", "correlation", "grid", "矩阵热力图"],
    wideStage: true,
    code: `import { ToneMatrixHeatmap } from "@/components/tone/charts";

export function Example() {
  return (
    <ToneMatrixHeatmap
      xLabels={["00h", "08h", "16h"]}
      yLabels={["us-east", "ap-tokyo"]}
      unitLabel="ms"
      cells={[
        { x: 0, y: 0, value: 18 },
        { x: 1, y: 0, value: 24 },
        { x: 2, y: 0, value: 42 },
        { x: 0, y: 1, value: 29 },
        { x: 1, y: 1, value: 48 },
        { x: 2, y: 1, value: 22 },
      ]}
    />
  );
}`,
    props: [
      {
        name: "xLabels",
        type: "ReadonlyArray<string>",
        descriptionZh: "列方向 X 轴标签。",
        descriptionEn: "Column X-axis labels.",
      },
      {
        name: "yLabels",
        type: "ReadonlyArray<string>",
        descriptionZh: "行方向 Y 轴标签。",
        descriptionEn: "Row Y-axis labels.",
      },
      {
        name: "cells",
        type: "ReadonlyArray<ToneMatrixHeatmapCell>",
        descriptionZh: "单元格坐标与数值集合。",
        descriptionEn: "Matrix cell coordinate and value records.",
      },
      {
        name: "showValues",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "是否在格子内直接展示等宽数值。",
        descriptionEn: "Display tabular values directly inside cells.",
      },
      {
        name: "onCellClick",
        type: "(cell) => void",
        descriptionZh: "点击任意单元格时的交互回调。",
        descriptionEn: "Handler fired when a matrix cell is clicked.",
      },
    ],
    renderDemo: (locale) => <MatrixHeatmapDemo locale={locale} />,
    renderThumbnail: (locale) => <MatrixHeatmapThumb locale={locale} />,
  },
  {
    slug: "funnel-chart",
    name: "Funnel Chart",
    nameZh: "转化漏斗图",
    exportName: "ToneFunnelChart",
    category: "data",
    registryItem: "charts",
    keywords: ["funnel", "conversion", "dropoff", "stages", "retention", "漏斗图", "转化率"],
    code: `import { ToneFunnelChart } from "@/components/tone/charts";

export function Example() {
  return (
    <ToneFunnelChart
      stages={[
        { id: "visit", label: "Docs Visit", value: 18400, compareValue: 15200 },
        { id: "cli", label: "CLI Install", value: 9240, compareValue: 7180 },
        { id: "deploy", label: "Production Build", value: 2890, compareValue: 2040 },
      ]}
    />
  );
}`,
    props: [
      {
        name: "stages",
        type: "ReadonlyArray<ToneFunnelStage>",
        descriptionZh: "漏斗各阶段数值，可选配置 compareValue 展示对比周期。",
        descriptionEn: "Ordered funnel stages with optional baseline compareValue.",
      },
      {
        name: "showStepRates",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "显示相邻阶段的环比转化率。",
        descriptionEn: "Display step-to-step conversion rate badges.",
      },
      {
        name: "showOverallRates",
        type: "boolean",
        defaultValue: "true",
        descriptionZh: "显示相对首层的累计转化率。",
        descriptionEn: "Display cumulative conversion percentage from stage one.",
      },
      {
        name: "onStageClick",
        type: "(stage: ToneFunnelStage, index: number) => void",
        descriptionZh: "点击阶段条时的回调。",
        descriptionEn: "Callback fired when a funnel stage is clicked.",
      },
    ],
    renderDemo: (locale) => <FunnelChartDemo locale={locale} />,
    renderThumbnail: (locale) => <FunnelChartThumb locale={locale} />,
  },
  {
    slug: "radial-gauge",
    name: "Radial Gauge",
    nameZh: "环形仪表盘",
    exportName: "ToneRadialGauge",
    category: "data",
    registryItem: "charts",
    keywords: ["gauge", "meter", "radial", "slo", "cpu", "threshold", "仪表盘", "半圆图"],
    code: `import { ToneRadialGauge } from "@/components/tone/charts";

export function Example() {
  return (
    <ToneRadialGauge
      value={76}
      variant="semi"
      label="Cluster CPU"
      valueFormatter={(v) => \`\${Math.round(v)}%\`}
      thresholds={[
        { value: 0, colorVar: "var(--tone-success)" },
        { value: 65, colorVar: "var(--tone-warning)" },
        { value: 85, colorVar: "var(--tone-danger)" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "value",
        type: "number",
        descriptionZh: "当前指针数值。",
        descriptionEn: "Current gauge value.",
      },
      {
        name: "variant",
        type: '"semi" | "full"',
        defaultValue: '"semi"',
        descriptionZh: "半圆弧或全圆环外观。",
        descriptionEn: "Semi-circle arc or full-circle ring style.",
      },
      {
        name: "thresholds",
        type: "ReadonlyArray<ToneRadialGaugeThreshold>",
        descriptionZh: "阈值色阶配置，随数值动态变色。",
        descriptionEn: "Ordered value thresholds mapping to semantic color tokens.",
      },
      {
        name: "min / max",
        type: "number",
        defaultValue: "0 / 100",
        descriptionZh: "仪表盘量程上下限。",
        descriptionEn: "Minimum and maximum numeric bounds.",
      },
    ],
    renderDemo: (locale) => <RadialGaugeDemo locale={locale} />,
    renderThumbnail: (locale) => <RadialGaugeThumb locale={locale} />,
  },
  {
    slug: "chart-card",
    name: "Chart Card",
    nameZh: "图表卡片",
    exportName: "ToneChartCard",
    category: "data",
    registryItem: "charts",
    keywords: ["card", "analytics", "table", "csv", "dashboard", "分析卡片", "图表容器"],
    wideStage: true,
    code: `import { ToneChartCard, ToneLineAreaChart } from "@/components/tone/charts";

export function Example() {
  return (
    <ToneChartCard
      title="Docs Views & Cache Hits"
      metric="14,820"
      delta="+6.42%"
      tableData={{
        headers: ["Day", "Views"],
        rows: [["Mon", 54], ["Tue", 61], ["Wed", 58]],
      }}
    >
      <ToneLineAreaChart
        height={180}
        labels={["Mon", "Tue", "Wed"]}
        series={[{ id: "views", label: "Views", data: [54, 61, 58], area: true }]}
      />
    </ToneChartCard>
  );
}`,
    props: [
      {
        name: "title",
        type: "React.ReactNode",
        descriptionZh: "卡片主标题。",
        descriptionEn: "Card header title.",
      },
      {
        name: "metric",
        type: "React.ReactNode",
        descriptionZh: "顶部汇总大号指标读数。",
        descriptionEn: "Headline KPI readout.",
      },
      {
        name: "tableData",
        type: "ToneChartCardTableData",
        descriptionZh: "传入后自动开启「图表 ↔ 数据表」一键切换按钮。",
        descriptionEn: "Tabular dataset enabling built-in Chart/Table view toggle.",
      },
      {
        name: "onExportCsv",
        type: "() => void",
        descriptionZh: "导出 CSV 回调，传入后在顶栏显示导出按钮。",
        descriptionEn: "Optional CSV export callback.",
      },
      {
        name: "loading / empty",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "骨架加载态与空状态切换。",
        descriptionEn: "Built-in skeleton loading and empty states.",
      },
    ],
    renderDemo: (locale) => <ChartCardDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-48 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-start">
        <div className="flex items-center justify-between text-[length:calc(13px*var(--tone-font-scale,1))]">
          <span className="tone-tabular font-semibold text-[var(--tone-ink)]">14,820</span>
          <span className="tone-tabular font-medium text-[var(--tone-success-ink)]">+6.42%</span>
        </div>
        <div className="mt-1.5">
          <ToneSparkline data={[48, 62, 59, 74, 83, 92]} variant="area" width={160} height={28} />
        </div>
      </div>
    ),
  },
  {
    slug: "chart-sync-provider",
    name: "Chart Sync Provider",
    nameZh: "多图联动",
    exportName: "ToneChartSyncProvider",
    category: "data",
    registryItem: "charts",
    keywords: ["sync", "crosshair", "linked", "hover", "multi-chart", "多图联动", "同步准星"],
    wideStage: true,
    code: `import { ToneBarChart, ToneChartSyncProvider, ToneLineAreaChart } from "@/components/tone/charts";

export function Example() {
  const labels = ["09:00", "10:00", "11:00", "12:00"];
  return (
    <ToneChartSyncProvider>
      <div className="grid grid-cols-2 gap-3">
        <ToneLineAreaChart
          syncId="sync"
          labels={labels}
          series={[{ id: "rps", label: "RPS", data: [1240, 1480, 1920, 1760], area: true }]}
        />
        <ToneBarChart
          syncId="sync"
          labels={labels}
          series={[{ id: "p95", label: "P95", data: [18, 21, 32, 27] }]}
        />
      </div>
    </ToneChartSyncProvider>
  );
}`,
    props: [
      {
        name: "children",
        type: "React.ReactNode",
        descriptionZh: "内部包裹多张传入相同 syncId 的 Tone 图表组件。",
        descriptionEn: "Charts sharing a matching syncId prop.",
      },
      {
        name: "activeIndex",
        type: "number | null",
        descriptionZh: "受控的当前联动数据索引。",
        descriptionEn: "Controlled synchronized hover index.",
      },
      {
        name: "defaultActiveIndex",
        type: "number | null",
        defaultValue: "null",
        descriptionZh: "非受控初始联动索引。",
        descriptionEn: "Uncontrolled initial active index.",
      },
      {
        name: "onActiveIndexChange",
        type: "(index: number | null, label?: string, syncId?: string) => void",
        descriptionZh: "任意子图表悬停索引变化时的同步回调。",
        descriptionEn: "Callback fired whenever any synced chart updates active index.",
      },
    ],
    renderDemo: (locale) => <ChartSyncProviderDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="grid w-44 grid-cols-2 gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
        <div className="relative border-e border-[var(--tone-border)] pe-1">
          <ToneSparkline data={[14, 22, 29, 25]} variant="area" width={66} height={28} />
        </div>
        <div className="relative">
          <ToneSparkline data={[18, 24, 34, 28]} variant="bars" width={66} height={28} />
        </div>
      </div>
    ),
  },
  {
    slug: "qr-code",
    name: "QR Code",
    nameZh: "矢量二维码",
    exportName: "ToneQrCode",
    category: "data",
    registryItem: "qr-code",
    keywords: ["qr", "qrcode", "scan", "barcode", "share", "svg", "二维码", "扫码"],
    code: `import { ToneQrCode } from "@/components/ui/qr-code";

export function Example() {
  return (
    <ToneQrCode
      value="https://tonenote.chendahuang.com"
      size={168}
      moduleStyle="rounded"
      downloadable
    />
  );
}`,
    props: [
      {
        name: "value",
        type: "string",
        descriptionZh: "编码进二维码的 URL 或文本内容。",
        descriptionEn: "Text or URL encoded into the QR matrix.",
      },
      {
        name: "size",
        type: "number",
        defaultValue: "168",
        descriptionZh: "渲染边长（像素）。",
        descriptionEn: "Rendered SVG size in pixels.",
      },
      {
        name: "moduleStyle",
        type: '"rounded" | "dots" | "square"',
        defaultValue: '"rounded"',
        descriptionZh: "码点几何风格：圆角、点阵或锐角像素。",
        descriptionEn: "Module geometry style: rounded, dots, or square.",
      },
      {
        name: "logo",
        type: "React.ReactNode",
        descriptionZh: "可选中心标识插槽（自动留出安全静区）。",
        descriptionEn: "Optional center logo rendered inside an automatic quiet zone.",
      },
      {
        name: "downloadable",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "是否提供一键导出高清 SVG 按钮。",
        descriptionEn: "Show an Export SVG download action.",
      },
    ],
    renderDemo: (locale) => <QrCodeDemo locale={locale} />,
    renderThumbnail: (locale) => <QrCodeThumb locale={locale} />,
  },
];
