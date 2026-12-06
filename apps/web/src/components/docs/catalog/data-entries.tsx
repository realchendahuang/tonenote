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
} from "@registry/systems/brands/tone/extensions";
import {
  ToneAvatar,
  ToneAvatarGroup,
  ToneBadge,
  ToneCodeBlock,
  ToneDataTable,
  ToneDescriptions,
  ToneKpiCard,
  ToneProse,
  ToneRollingNumber,
  ToneTable,
  ToneTableBody,
  ToneTableCell,
  ToneTableHead,
  ToneTableHeader,
  ToneTableRow,
  ToneTimeline,
  type ToneDataTableColumn,
} from "@registry/systems/brands/tone/primitives";
import type { Locale } from "@tonenote/core";
import { Activity } from "lucide-react";
import * as React from "react";
import type { ComponentDocEntry } from "./types";

const LazyVirtualDataGridDemo = React.lazy(() =>
  import("./heavy-demos").then((m) => ({ default: m.VirtualDataGridHeavyDemo }))
);

interface PackageRow {
  id: string;
  name: string;
  version: string;
  size: string;
  status: "stable" | "beta";
}

const PACKAGE_ROWS: PackageRow[] = [
  { id: "1", name: "@tone/button", version: "2.0.4", size: "2.1 KB", status: "stable" },
  { id: "2", name: "@tone/dialog", version: "2.0.4", size: "3.4 KB", status: "stable" },
  { id: "3", name: "@tone/data-grid", version: "2.1.0-beta.1", size: "9.8 KB", status: "beta" },
  { id: "4", name: "@tone/charts", version: "2.0.2", size: "6.2 KB", status: "stable" },
  { id: "5", name: "@tone/ai-stream", version: "2.0.1", size: "4.5 KB", status: "stable" },
];

function renderPackageNameCell(r: PackageRow) {
  return <span className="font-mono text-xs">{r.name}</span>;
}

function renderPackageVersionCell(r: PackageRow) {
  return <span className="font-mono text-xs text-[var(--tone-ink-muted)]">{r.version}</span>;
}

function renderPackageSizeCell(r: PackageRow) {
  return <span className="tone-tabular text-xs">{r.size}</span>;
}

function renderPackageStatusCell(r: PackageRow) {
  return (
    <ToneBadge tone={r.status === "stable" ? "success" : "warning"} dot>
      {r.status}
    </ToneBadge>
  );
}

function DataTableDemo({ locale }: { locale: Locale }) {
  const columns = React.useMemo<ToneDataTableColumn<PackageRow>[]>(
    () => [
      {
        id: "name",
        header: locale === "zh" ? "模块" : "Package",
        sortable: true,
        sortValue: (r) => r.name,
        cell: renderPackageNameCell,
      },
      {
        id: "version",
        header: locale === "zh" ? "版本" : "Version",
        cell: renderPackageVersionCell,
      },
      {
        id: "size",
        header: locale === "zh" ? "体积" : "Size",
        align: "right",
        cell: renderPackageSizeCell,
      },
      {
        id: "status",
        header: locale === "zh" ? "状态" : "Status",
        cell: renderPackageStatusCell,
      },
    ],
    [locale]
  );

  return (
    <div className="w-full min-w-0">
      <ToneDataTable
        data={PACKAGE_ROWS}
        columns={columns}
        getRowId={(r) => r.id}
        searchKeys={["name", "version"]}
        searchPlaceholder={locale === "zh" ? "过滤模块..." : "Filter packages..."}
        selectable
        locale={locale}
      />
    </div>
  );
}

function RollingNumberDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [val, setVal] = React.useState(12480);
  const [delta, setDelta] = React.useState(12.4);

  return (
    <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[var(--tone-ink-muted)]">
          {isZh ? "月度经常性收入 (MRR)" : "Monthly Recurring Revenue"}
        </span>
        <ToneBadge tone={delta >= 0 ? "success" : "danger"} dot>
          {delta >= 0 ? `+${delta.toFixed(1)}%` : `${delta.toFixed(1)}%`}
        </ToneBadge>
      </div>
      <div className="mt-2 text-3xl font-semibold tracking-tight text-[var(--tone-ink)]">
        <ToneRollingNumber value={val} prefix="$" decimals={0} />
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-3">
        <span className="font-mono text-[11px] text-[var(--tone-ink-muted)]">USD · live</span>
        <div className="inline-flex items-center gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-0.5">
          <button
            type="button"
            onClick={() => {
              setVal((v) => Math.max(0, v - 1350));
              setDelta(-3.8);
            }}
            className="rounded-[var(--tone-radius-sm)] px-2 py-1 font-mono text-xs text-[var(--tone-ink-secondary)] transition-colors hover:bg-[var(--tone-bg-surface)] hover:text-[var(--tone-ink)]"
          >
            -1,350
          </button>
          <button
            type="button"
            onClick={() => {
              setVal((v) => v + 2480);
              setDelta(14.6);
            }}
            className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] px-2 py-1 font-mono text-xs font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
          >
            +2,480
          </button>
        </div>
      </div>
    </div>
  );
}

function BarChartDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [orientation, setOrientation] = React.useState<"vertical" | "horizontal">("vertical");
  return (
    <div className="w-full max-w-xl space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[var(--tone-ink-muted)]">
          {isZh ? "季度请求分布" : "Quarterly Throughput"}
        </span>
        <div className="inline-flex rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-0.5">
          {(["vertical", "horizontal"] as const).map((dir) => {
            const active = orientation === dir;
            return (
              <button
                key={dir}
                type="button"
                onClick={() => setOrientation(dir)}
                className={`rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-xs transition-colors ${
                  active
                    ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                    : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                }`}
              >
                {dir === "vertical"
                  ? isZh
                    ? "纵向柱"
                    : "Vertical"
                  : isZh
                    ? "横向条"
                    : "Horizontal"}
              </button>
            );
          })}
        </div>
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
  const isZh = locale === "zh";
  const [smooth, setSmooth] = React.useState(true);
  return (
    <div className="w-full max-w-xl space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[var(--tone-ink-muted)]">
          {isZh ? "近 7 日边缘请求与缓存命中" : "7-Day Requests & Cache Hits"}
        </span>
        <div className="inline-flex rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-0.5">
          <button
            type="button"
            onClick={() => setSmooth(true)}
            className={`rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-xs transition-colors ${
              smooth
                ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            }`}
          >
            {isZh ? "平滑曲线" : "Smooth"}
          </button>
          <button
            type="button"
            onClick={() => setSmooth(false)}
            className={`rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-xs transition-colors ${
              !smooth
                ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            }`}
          >
            {isZh ? "折线" : "Linear"}
          </button>
        </div>
      </div>
      <ToneLineAreaChart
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
  const isZh = locale === "zh";
  const [curve, setCurve] = React.useState<ToneChartCurve>("smooth");
  const [stackedBars, setStackedBars] = React.useState(false);

  return (
    <div className="w-full space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium text-[var(--tone-ink-muted)]">
          {isZh ? "月度请求量与转化率双轴对比" : "Monthly Volume vs Conversion Rate"}
        </span>
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-0.5">
            {(["smooth", "linear", "step"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setCurve(mode)}
                className={`rounded-[var(--tone-radius-sm)] px-2 py-1 text-xs transition-colors ${
                  curve === mode
                    ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                    : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStackedBars((s) => !s)}
            className={`rounded-[var(--tone-radius-md)] border px-2.5 py-1 text-xs transition-colors ${
              stackedBars
                ? "border-[var(--tone-primary)] bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
                : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            }`}
          >
            {isZh ? "堆叠柱" : "Stacked"}
          </button>
        </div>
      </div>
      <ToneComboChart
        height={240}
        curve={curve}
        stackedBars={stackedBars}
        locale={locale}
        labels={["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]}
        leftAxisLabel={isZh ? "安装量" : "Installs"}
        rightAxisLabel={isZh ? "留存 %" : "Ret %"}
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
            label: isZh ? "7 日留存" : "7d Retention",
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
  const isZh = locale === "zh";
  const [selected, setSelected] = React.useState<{
    xLabel: string;
    yLabel: string;
    value: number;
  } | null>(null);

  return (
    <div className="w-full space-y-2.5">
      <ToneMatrixHeatmap
        xLabels={MATRIX_X_LABELS}
        yLabels={MATRIX_Y_LABELS}
        cells={MATRIX_CELLS}
        unitLabel="ms"
        valueFormatter={(v) => `${v}ms`}
        locale={locale}
        onCellClick={(cell) =>
          setSelected({ xLabel: cell.xLabel, yLabel: cell.yLabel, value: cell.value })
        }
      />
      <div className="flex items-center justify-between text-xs text-[var(--tone-ink-muted)]">
        <span>{isZh ? "点击任意单元格查看区域峰值" : "Click any cell to inspect region P95"}</span>
        <span className="font-mono text-[11px] text-[var(--tone-ink)]">
          {selected
            ? `${selected.yLabel} @ ${selected.xLabel} · ${selected.value} ms`
            : "ap-tokyo @ 08h · 48 ms"}
        </span>
      </div>
    </div>
  );
}

function FunnelChartDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [compare, setCompare] = React.useState(true);
  const [picked, setPicked] = React.useState<string | null>(null);

  const stages = React.useMemo<ToneFunnelStage[]>(
    () => [
      {
        id: "docs",
        label: isZh ? "浏览组件文档" : "Docs Visit",
        value: 18400,
        compareValue: compare ? 15200 : undefined,
      },
      {
        id: "cli",
        label: isZh ? "运行 CLI 安装" : "CLI Install",
        value: 9240,
        compareValue: compare ? 7180 : undefined,
      },
      {
        id: "preview",
        label: isZh ? "启动本地预览" : "Local Preview",
        value: 5610,
        compareValue: compare ? 4290 : undefined,
      },
      {
        id: "deploy",
        label: isZh ? "生产构建上线" : "Production Build",
        value: 2890,
        compareValue: compare ? 2040 : undefined,
      },
    ],
    [compare, isZh]
  );

  return (
    <div className="w-full max-w-lg space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[var(--tone-ink-muted)]">
          {isZh ? "开发者上手转化漏斗" : "Developer Onboarding Funnel"}
        </span>
        <button
          type="button"
          onClick={() => setCompare((c) => !c)}
          className={`rounded-[var(--tone-radius-md)] border px-2.5 py-1 text-xs transition-colors ${
            compare
              ? "border-[var(--tone-primary)] bg-[var(--tone-bg-selected)] font-medium text-[var(--tone-ink)]"
              : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)]"
          }`}
        >
          {isZh ? "对比上月" : "Compare MoM"}
        </button>
      </div>
      <ToneFunnelChart
        stages={stages}
        primaryLabel={isZh ? "本月" : "Current"}
        compareLabel={isZh ? "上月" : "Previous"}
        locale={locale}
        onStageClick={(stage) => setPicked(`${stage.label}: ${stage.value.toLocaleString()}`)}
      />
      {picked ? (
        <div className="text-right font-mono text-[11px] text-[var(--tone-ink-muted)]">
          {picked}
        </div>
      ) : null}
    </div>
  );
}

function RadialGaugeDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [variant, setVariant] = React.useState<"semi" | "full">("semi");
  const [value, setValue] = React.useState(76);

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <div className="inline-flex rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-0.5">
          {(["semi", "full"] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setVariant(v)}
              className={`rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-xs transition-colors ${
                variant === v
                  ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
              }`}
            >
              {v === "semi" ? (isZh ? "半圆弧" : "Semi") : isZh ? "全圆环" : "Full"}
            </button>
          ))}
        </div>
        <div className="inline-flex rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-0.5 font-mono">
          {[42, 76, 93].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => setValue(preset)}
              className={`rounded-[var(--tone-radius-sm)] px-2 py-1 text-xs transition-colors ${
                value === preset
                  ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                  : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
              }`}
            >
              {preset}%
            </button>
          ))}
        </div>
      </div>

      <ToneRadialGauge
        value={value}
        min={0}
        max={100}
        variant={variant}
        size={196}
        thickness={14}
        label={isZh ? "节点 CPU 负载" : "Cluster CPU"}
        sublabel={
          value >= 85
            ? isZh
              ? "高水位告警"
              : "Critical load"
            : value >= 65
              ? isZh
                ? "偏高 · 关注扩容"
                : "Elevated"
              : isZh
                ? "运行健康"
                : "Healthy"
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
  const isZh = locale === "zh";
  const [windowRange, setWindowRange] = React.useState<"7d" | "30d">("7d");
  const [exportMsg, setExportMsg] = React.useState<string | null>(null);

  const labels =
    windowRange === "7d"
      ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      : ["W1", "W2", "W3", "W4"];
  const requests = windowRange === "7d" ? [48, 62, 59, 74, 83, 71, 92] : [310, 385, 422, 496];
  const cached = windowRange === "7d" ? [38, 51, 49, 63, 71, 62, 81] : [264, 336, 378, 452];

  return (
    <div className="w-full space-y-2">
      <ToneChartCard
        title={isZh ? "边缘网络吞吐" : "Edge Network Throughput"}
        subtitle={
          windowRange === "7d"
            ? isZh
              ? "过去 7 天 · 按日汇总 (千次)"
              : "Last 7 days · daily rollup (k)"
            : isZh
              ? "过去 30 天 · 按周汇总 (千次)"
              : "Last 30 days · weekly rollup (k)"
        }
        metric={windowRange === "7d" ? "489k" : "1.61M"}
        delta={windowRange === "7d" ? "+14.2%" : "+22.8%"}
        deltaTone="success"
        locale={locale}
        controls={
          <div className="inline-flex rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-0.5 font-mono">
            {(["7d", "30d"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setWindowRange(r)}
                className={`rounded-[var(--tone-radius-sm)] px-2 py-0.5 text-[11px] transition-colors ${
                  windowRange === r
                    ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                    : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        }
        tableData={{
          headers: [
            isZh ? "时段" : "Bucket",
            isZh ? "总请求 (k)" : "Requests (k)",
            isZh ? "缓存命中 (k)" : "Cached (k)",
            isZh ? "命中率" : "Hit Rate",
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
            isZh ? `已导出 ${windowRange}-throughput.csv` : `Exported ${windowRange}-throughput.csv`
          )
        }
        footer={
          <div className="flex items-center justify-between text-xs text-[var(--tone-ink-muted)]">
            <span>
              {isZh
                ? "点击右上角图标在图表与数据表间即时切换"
                : "Toggle Chart and Data Table from the header action"}
            </span>
            {exportMsg ? (
              <span className="font-mono text-[var(--tone-success-ink)]">{exportMsg}</span>
            ) : null}
          </div>
        }
      >
        <ToneLineAreaChart
          height={200}
          labels={labels}
          locale={locale}
          series={[
            { id: "req", label: isZh ? "总请求" : "Requests", data: requests, area: true },
            { id: "hit", label: isZh ? "缓存命中" : "Cached", data: cached, dashed: true },
          ]}
        />
      </ToneChartCard>
    </div>
  );
}

const SYNC_LABELS = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00"];

function ChartSyncProviderDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [activeInfo, setActiveInfo] = React.useState<{ index: number | null; label?: string }>({
    index: null,
  });

  return (
    <div className="w-full space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[var(--tone-ink-muted)]">
          {isZh
            ? "悬停任意图表，另一张同 syncId 图表将同步对齐十字准星"
            : "Hover either chart to synchronize crosshairs across the shared syncId"}
        </span>
        <span className="rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--tone-ink)]">
          {activeInfo.index !== null
            ? `sync @ ${activeInfo.label ?? SYNC_LABELS[activeInfo.index]}`
            : isZh
              ? "等待悬停..."
              : "Hover a point"}
        </span>
      </div>

      <ToneChartSyncProvider
        onActiveIndexChange={(index, label) => setActiveInfo({ index, label })}
      >
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3.5">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--tone-ink)]">
                {isZh ? "请求吞吐 (RPS)" : "Throughput (RPS)"}
              </span>
              <span className="font-mono text-[10px] text-[var(--tone-ink-faint)]">
                syncId=&quot;edge&quot;
              </span>
            </div>
            <ToneLineAreaChart
              height={176}
              syncId="edge"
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
          <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3.5">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--tone-ink)]">
                {isZh ? "P95 延迟 (ms)" : "P95 Latency (ms)"}
              </span>
              <span className="font-mono text-[10px] text-[var(--tone-ink-faint)]">
                syncId=&quot;edge&quot;
              </span>
            </div>
            <ToneBarChart
              height={176}
              syncId="edge"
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
      <ToneAvatar name="Lin Wei" size="md" status="online" />
      <ToneAvatarGroup
        max={3}
        items={[{ name: "Lin Wei" }, { name: "Alex Chen" }, { name: "Mina Park" }]}
      />
    </div>
  );
}`,
    props: [
      {
        name: "name",
        type: "string",
        descriptionZh: "用户名（自动生成首字母与确定性底色）。",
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
      const isZh = locale === "zh";
      const members = [
        {
          name: "Lin Wei",
          role: isZh ? "系统架构" : "Architecture",
          status: "online" as const,
          size: "md" as const,
        },
        {
          name: "Alex Chen",
          role: isZh ? "光学渲染" : "Optical UI",
          status: "busy" as const,
          size: "md" as const,
        },
        {
          name: "Mina Park",
          role: isZh ? "设计工程" : "Design Eng",
          status: "away" as const,
          size: "md" as const,
        },
      ];
      return (
        <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
          <div className="flex items-center justify-between gap-2 pb-3">
            <span className="text-xs font-semibold text-[var(--tone-ink)]">
              {isZh ? "活跃协作者" : "Active Reviewers"}
            </span>
            <ToneAvatarGroup
              max={4}
              size="sm"
              items={[
                { name: "Lin Wei" },
                { name: "Alex Chen" },
                { name: "Mina Park" },
                { name: "Sam Liu" },
                { name: "Kai Wu" },
              ]}
            />
          </div>
          <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)]">
            {members.map((m) => (
              <div key={m.name} className="flex items-center justify-between py-2.5">
                <div className="flex items-center gap-2.5">
                  <ToneAvatar name={m.name} size={m.size} status={m.status} />
                  <div>
                    <div className="text-xs font-medium text-[var(--tone-ink)]">{m.name}</div>
                    <div className="text-[11px] text-[var(--tone-ink-muted)]">{m.role}</div>
                  </div>
                </div>
                <span className="font-mono text-[10px] text-[var(--tone-ink-faint)]">
                  {m.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    },
    renderThumbnail: () => (
      <div className="flex w-44 items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2 shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center gap-2">
          <ToneAvatar name="Lin Wei" size="sm" status="online" />
          <div className="text-left">
            <div className="text-[10px] font-medium text-[var(--tone-ink)]">Lin Wei</div>
            <div className="font-mono text-[9px] text-[var(--tone-ink-muted)]">online</div>
          </div>
        </div>
        <ToneAvatarGroup max={2} size="xs" items={[{ name: "Alex Chen" }, { name: "Mina Park" }]} />
      </div>
    ),
  },
  {
    slug: "table",
    name: "Table",
    nameZh: "语义表格",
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
          <ToneTableHead className="text-right">P95</ToneTableHead>
        </ToneTableRow>
      </ToneTableHeader>
      <ToneTableBody>
        <ToneTableRow>
          <ToneTableCell>/r/tone/registry.json</ToneTableCell>
          <ToneTableCell>GET</ToneTableCell>
          <ToneTableCell className="text-right">18 ms</ToneTableCell>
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
        <ToneTable>
          <ToneTableHeader>
            <ToneTableRow>
              <ToneTableHead>Endpoint</ToneTableHead>
              <ToneTableHead>Method</ToneTableHead>
              <ToneTableHead>Status</ToneTableHead>
              <ToneTableHead className="text-right">P95</ToneTableHead>
            </ToneTableRow>
          </ToneTableHeader>
          <ToneTableBody>
            {[
              { ep: "/r/tone/registry.json", method: "GET", status: "200", p95: "18 ms" },
              { ep: "/r/tone/manifest.json", method: "GET", status: "200", p95: "24 ms" },
              { ep: "/r/tone/theme.json", method: "GET", status: "200", p95: "14 ms" },
              { ep: "/llms.txt", method: "GET", status: "200", p95: "9 ms" },
            ].map((row) => (
              <ToneTableRow key={row.ep}>
                <ToneTableCell className="font-mono text-xs">{row.ep}</ToneTableCell>
                <ToneTableCell className="font-mono text-xs text-[var(--tone-ink-muted)]">
                  {row.method}
                </ToneTableCell>
                <ToneTableCell>
                  <ToneBadge tone="success" dot>
                    {row.status}
                  </ToneBadge>
                </ToneTableCell>
                <ToneTableCell className="tone-tabular text-right font-mono text-xs">
                  {row.p95}
                </ToneTableCell>
              </ToneTableRow>
            ))}
          </ToneTableBody>
        </ToneTable>
      </div>
    ),
    renderThumbnail: () => (
      <div className="w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[9px]">
        <div className="grid grid-cols-3 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-1 font-medium text-[var(--tone-ink-muted)]">
          <span>Route</span>
          <span>Code</span>
          <span className="text-right">P95</span>
        </div>
        <div className="grid grid-cols-3 border-b border-[var(--tone-border-subtle)] px-2 py-1 font-mono">
          <span>/r/tone</span>
          <span className="text-[var(--tone-success-ink)]">200</span>
          <span className="text-right">18ms</span>
        </div>
        <div className="grid grid-cols-3 px-2 py-1 font-mono">
          <span>/llms</span>
          <span className="text-[var(--tone-success-ink)]">200</span>
          <span className="text-right">9ms</span>
        </div>
      </div>
    ),
  },
  {
    slug: "data-table",
    name: "Data Table",
    nameZh: "数据表格",
    exportName: "ToneDataTable",
    category: "data",
    registryItem: "primitives",
    keywords: ["sort", "filter", "search", "selection", "pagination", "数据表"],
    wideStage: true,
    code: `import { ToneDataTable } from "@/components/tone/primitives";

const rows = [
  { id: "1", name: "@tone/button", version: "2.0.4", size: "2.1 KB" },
  { id: "2", name: "@tone/dialog", version: "2.0.4", size: "3.4 KB" },
];

export function Example() {
  return (
    <ToneDataTable
      data={rows}
      getRowId={(r) => r.id}
      searchKeys={["name"]}
      selectable
      columns={[
        { id: "name", header: "Package", sortable: true, sortValue: (r) => r.name, cell: (r) => r.name },
        { id: "version", header: "Version", cell: (r) => r.version },
        { id: "size", header: "Size", align: "right", cell: (r) => r.size },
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
    renderThumbnail: () => (
      <div className="w-44 space-y-1.5 text-[9px]">
        <div className="flex items-center justify-between rounded border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-1 text-[var(--tone-ink-faint)]">
          <span>Filter packages...</span>
          <span className="font-mono">5</span>
        </div>
        <div className="divide-y divide-[var(--tone-border-subtle)] rounded border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] font-mono">
          <div className="flex justify-between px-2 py-1">
            <span>@tone/button</span>
            <span className="text-[var(--tone-success-ink)]">2.0.4</span>
          </div>
          <div className="flex justify-between px-2 py-1">
            <span>@tone/dialog</span>
            <span className="text-[var(--tone-success-ink)]">2.0.4</span>
          </div>
        </div>
      </div>
    ),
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
  id: \`node-\${i + 1}\`,
  service: "edge-router",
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
    renderDemo: (locale) => (
      <React.Suspense
        fallback={
          <div className="flex h-64 w-full items-center justify-center text-xs text-[var(--tone-ink-muted)]">
            {locale === "zh" ? "加载虚拟表格..." : "Loading virtual grid..."}
          </div>
        }
      >
        <LazyVirtualDataGridDemo locale={locale} />
      </React.Suspense>
    ),
    renderThumbnail: () => (
      <div className="w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] font-mono text-[9px]">
        <div className="flex justify-between border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-1 text-[var(--tone-ink-muted)]">
          <span>200 rows</span>
          <span className="text-[var(--tone-accent-ink)]">60fps</span>
        </div>
        <div className="divide-y divide-[var(--tone-border-subtle)]">
          <div className="flex justify-between px-2 py-1">
            <span>node-001</span>
            <span>14 ms</span>
          </div>
          <div className="flex justify-between px-2 py-1">
            <span>node-002</span>
            <span>29 ms</span>
          </div>
        </div>
      </div>
    ),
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
      title="Release Metadata"
      columns={2}
      items={[
        { label: "Version", value: "2.0.4", mono: true },
        { label: "License", value: "MIT" },
        { label: "Registry", value: "/r/tone/registry.json", mono: true, span: 2 },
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
    renderDemo: (locale) => (
      <div className="w-full max-w-xl">
        <ToneDescriptions
          title={locale === "zh" ? "构建信息" : "Build metadata"}
          columns={2}
          bordered
          items={[
            { label: locale === "zh" ? "版本" : "Version", value: "2.0.4", mono: true },
            { label: locale === "zh" ? "协议" : "License", value: "MIT" },
            { label: "Runtime", value: "Cloudflare Workers" },
            { label: "Hash", value: "dd78bf2a", mono: true },
          ]}
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="grid w-44 grid-cols-2 gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-left text-[9px]">
        <div>
          <div className="text-[var(--tone-ink-faint)]">Version</div>
          <div className="font-mono font-semibold text-[var(--tone-ink)]">2.0.4</div>
        </div>
        <div>
          <div className="text-[var(--tone-ink-faint)]">License</div>
          <div className="font-semibold text-[var(--tone-ink)]">MIT</div>
        </div>
      </div>
    ),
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
      <ToneKpiCard label="Active Users" value={24890} delta="+14.2%" deltaTone="success" />
      <ToneKpiCard label="P95 Latency" value={24} suffix=" ms" delta="-6.1%" deltaTone="success" />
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
          label={locale === "zh" ? "日请求量" : "Daily Requests"}
          value={128420}
          delta="+12.4%"
          deltaTone="success"
          icon={<Activity className="h-4 w-4" />}
        />
        <ToneKpiCard
          label={locale === "zh" ? "平均延迟" : "P95 Latency"}
          value={24}
          suffix=" ms"
          delta="-6.1%"
          deltaTone="success"
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="w-44 scale-90">
        <ToneKpiCard label="Requests" value="128.4k" delta="+12.4%" deltaTone="success" />
      </div>
    ),
  },
  {
    slug: "rolling-number",
    name: "Rolling Number",
    nameZh: "滚动数字",
    exportName: "ToneRollingNumber",
    category: "data",
    registryItem: "rolling-number",
    keywords: ["counter", "odometer", "animate", "tabular", "数字动画"],
    code: `import { ToneRollingNumber } from "@/components/ui/rolling-number";

export function Example() {
  const [value, setValue] = React.useState(12480);
  return (
    <button type="button" onClick={() => setValue((v) => v + 2480)}>
      <ToneRollingNumber value={value} prefix="$" decimals={0} />
    </button>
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
    renderThumbnail: () => (
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-left shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center justify-between text-[10px] text-[var(--tone-ink-muted)]">
          <span>MRR</span>
          <span className="font-mono text-[var(--tone-success-ink)]">+12.4%</span>
        </div>
        <div className="tone-tabular mt-0.5 font-mono text-lg font-semibold tracking-tight text-[var(--tone-ink)]">
          <ToneRollingNumber value={12480} prefix="$" />
        </div>
      </div>
    ),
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
        { id: "1", title: "Deployed v2.0.4", time: "14:20", tone: "success" },
        { id: "2", title: "Built registry", time: "14:18", tone: "info" },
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
    renderDemo: (locale) => (
      <div className="w-full max-w-md">
        <ToneTimeline
          items={[
            {
              id: "1",
              title: locale === "zh" ? "生产环境发布完成" : "Production deploy succeeded",
              time: "14:22",
              detail: "dd78bf2 · Workers",
              tone: "success",
            },
            {
              id: "2",
              title: locale === "zh" ? "注册表清单已生成" : "Registry manifest compiled",
              time: "14:19",
              detail: "86 items · 333 symbols",
              tone: "info",
            },
            {
              id: "3",
              title: locale === "zh" ? "类型检查通过" : "Typecheck passed",
              time: "14:17",
              tone: "neutral",
            },
          ]}
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="w-40 space-y-2 border-l border-[var(--tone-border-strong)] pl-3 text-left text-[10px]">
        <div className="relative">
          <span className="absolute top-1 -left-[15.5px] h-2 w-2 rounded-full bg-[var(--tone-success)]" />
          <div className="font-medium text-[var(--tone-ink)]">Deployed v2.0.4</div>
        </div>
        <div className="relative">
          <span className="absolute top-1 -left-[15.5px] h-2 w-2 rounded-full bg-[var(--tone-info)]" />
          <div className="text-[var(--tone-ink-muted)]">Registry compiled</div>
        </div>
      </div>
    ),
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
    renderThumbnail: () => (
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-2.5 text-left font-mono text-[10px]">
        <div className="text-[var(--tone-accent-ink)]">&lt;ToneButton</div>
        <div className="pl-2 text-[var(--tone-ink-muted)]">variant=&quot;primary&quot; /&gt;</div>
      </div>
    ),
  },
  {
    slug: "prose",
    name: "Prose",
    nameZh: "排版正文",
    exportName: "ToneProse",
    category: "data",
    registryItem: "primitives",
    keywords: ["typography", "article", "markdown", "reading", "长文排版"],
    code: `import { ToneProse } from "@/components/tone/primitives";

export function Example() {
  return (
    <ToneProse>
      <h3>Typography Scale</h3>
      <p>Balanced CJK and Latin rhythm with optical line height.</p>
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
      const isZh = locale === "zh";
      return (
        <div className="w-full max-w-lg rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-5 shadow-[var(--tone-shadow-xs)]">
          <ToneProse size="sm" className="w-full">
            <h3>{isZh ? "让界面文字好读、耐看" : "Readable typography out of the box"}</h3>
            <p>
              {isZh
                ? "正文默认采用 14px 字号与 1.65 行高，在中英文混排和长段落阅读中都能保持清晰舒适；数字默认等宽对齐，方便浏览列表与数据。"
                : "Body copy defaults to 14px with a 1.65 line height for effortless reading, paired with tabular numbers so lists and metrics line up cleanly."}
            </p>
            <ul>
              <li>
                {isZh ? "中英文混排字重自然均衡，不突兀" : "Balanced weight across bilingual copy"}
              </li>
              <li>
                {isZh
                  ? "行内代码与代码块保持统一等宽节奏"
                  : "Inline code and blocks share a crisp monospace rhythm"}
              </li>
            </ul>
            <blockquote>
              {isZh
                ? "好的界面排版应当隐身于信息之后，只在层次转折处提供清晰秩序。"
                : "Calm typography recedes behind meaning, surfacing structure only where hierarchy turns."}
            </blockquote>
            <pre>
              <code>{`--tone-font-sans: "Geist Variable", system-ui;\n--tone-font-mono: "JetBrains Mono", monospace;`}</code>
            </pre>
          </ToneProse>
        </div>
      );
    },
    renderThumbnail: () => (
      <div className="w-44 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left shadow-[var(--tone-shadow-xs)]">
        <div className="text-[11px] font-semibold text-[var(--tone-ink)]">Aa Typography</div>
        <div className="text-[10px] leading-snug text-[var(--tone-ink-muted)]">
          14px Geist + CJK baseline · 1.65 rhythm.
        </div>
      </div>
    ),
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
    renderThumbnail: () => (
      <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2 shadow-[var(--tone-shadow-xs)]">
        <ToneSparkline
          data={[42, 56, 51, 68, 74, 62, 85]}
          variant="area"
          width={132}
          height={40}
          showEndDot
        />
      </div>
    ),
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
    renderThumbnail: () => (
      <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2 shadow-[var(--tone-shadow-xs)]">
        <ToneSparkline data={[34, 56, 48, 72, 64, 88]} variant="bars" width={128} height={40} />
      </div>
    ),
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
    renderDemo: () => (
      <ToneDonutChart
        centerLabel="Items"
        centerValue="86"
        segments={[
          { id: "ui", label: "UI Primitives", value: 66 },
          { id: "ext", label: "Extensions", value: 15 },
          { id: "blocks", label: "Blocks", value: 5 },
        ]}
      />
    ),
    renderThumbnail: () => (
      <ToneDonutChart
        size={78}
        thickness={10}
        centerValue="86"
        showLegend={false}
        segments={[
          { id: "ui", label: "UI", value: 66 },
          { id: "ext", label: "Ext", value: 15 },
          { id: "blocks", label: "Blocks", value: 5 },
        ]}
      />
    ),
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
        defaultValue: '"line"',
        descriptionZh: "展示形态。",
        descriptionEn: "Sparkline style.",
      },
    ],
    renderDemo: (locale) => {
      const isZh = locale === "zh";
      const rows = [
        {
          id: "rps",
          label: isZh ? "边缘吞吐" : "Edge RPS",
          value: "14.8k/s",
          delta: "+8.2%",
          variant: "line" as const,
          data: [12, 18, 15, 24, 21, 30, 28],
        },
        {
          id: "cache",
          label: isZh ? "缓存命中" : "Cache Hit",
          value: "96.4%",
          delta: "+1.9%",
          variant: "area" as const,
          data: [8, 14, 19, 16, 25, 29, 34],
        },
        {
          id: "queue",
          label: isZh ? "构建队列" : "Build Queue",
          value: "24",
          delta: "-12%",
          variant: "bars" as const,
          data: [14, 22, 18, 26, 20, 32, 24],
        },
      ];
      return (
        <div className="w-full max-w-md divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 shadow-[var(--tone-shadow-xs)]">
          {rows.map((row) => (
            <div key={row.id} className="flex items-center justify-between gap-4 py-3">
              <div className="min-w-0">
                <div className="text-xs font-medium text-[var(--tone-ink)]">{row.label}</div>
                <div className="mt-0.5 flex items-baseline gap-2 font-mono">
                  <span className="text-sm font-semibold text-[var(--tone-ink)]">{row.value}</span>
                  <span className="text-[11px] text-[var(--tone-success-ink)]">{row.delta}</span>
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
    renderThumbnail: () => (
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2 shadow-[var(--tone-shadow-xs)]">
        <div className="mb-1 flex items-center justify-between font-mono text-[10px]">
          <span className="text-[var(--tone-ink-muted)]">RPS</span>
          <span className="font-semibold text-[var(--tone-ink)]">14.8k</span>
        </div>
        <ToneSparkline
          data={[10, 16, 13, 22, 20, 28, 32]}
          variant="area"
          width={148}
          height={28}
          showEndDot
        />
      </div>
    ),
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
    renderDemo: (locale) => (
      <div className="w-full max-w-xl">
        <ToneHeatmapGrid
          data={HEATMAP_DATA}
          unitLabel={locale === "zh" ? "次提交" : "commits"}
          locale={locale}
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 shadow-[var(--tone-shadow-xs)]">
        <div className="mb-1.5 flex items-center justify-between font-mono text-[9px] text-[var(--tone-ink-muted)]">
          <span>Activity</span>
          <span>84d</span>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {[0, 1, 2, 3, 1, 2, 0, 2, 3, 1, 0, 3, 2, 1, 3, 2, 0, 1, 3, 2, 1].map((lvl, idx) => (
            <span
              key={idx}
              style={{ opacity: lvl === 0 ? 0.14 : lvl * 0.31 }}
              className="h-2.5 w-2.5 rounded-[2px] bg-[var(--tone-accent)]"
            />
          ))}
        </div>
      </div>
    ),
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
    renderDemo: (locale) => (
      <div className="w-full max-w-md">
        <ToneBreakdownBar
          title={locale === "zh" ? "资源占比" : "Storage Breakdown"}
          segments={[
            { id: "code", label: "Source", value: 46 },
            { id: "assets", label: "Assets", value: 31 },
            { id: "logs", label: "Logs", value: 15 },
          ]}
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="w-44">
        <ToneBreakdownBar
          showLegend={false}
          showTotal={false}
          height={8}
          segments={[
            { id: "a", label: "UI", value: 52 },
            { id: "b", label: "Motion", value: 30 },
            { id: "c", label: "Icons", value: 18 },
          ]}
        />
      </div>
    ),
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
    renderThumbnail: () => (
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 shadow-[var(--tone-shadow-xs)]">
        <svg viewBox="0 0 140 44" className="h-11 w-full" aria-hidden="true">
          {[16, 22, 26, 30, 36].map((h, i) => (
            <rect
              key={i}
              x={8 + i * 26}
              y={42 - h}
              width={14}
              height={h}
              rx={2}
              fill="var(--tone-chart-1)"
              opacity={0.78}
            />
          ))}
          <polyline
            fill="none"
            stroke="var(--tone-chart-3)"
            strokeWidth={2}
            points="15,28 41,22 67,19 93,14 119,8"
          />
        </svg>
      </div>
    ),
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
    renderThumbnail: () => (
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 shadow-[var(--tone-shadow-xs)]">
        <div className="grid grid-cols-5 gap-1">
          {[0.2, 0.45, 0.75, 0.9, 0.35, 0.6, 0.85, 0.3, 0.5, 0.95].map((op, i) => (
            <span
              key={i}
              style={{ opacity: op }}
              className="h-3.5 rounded-[3px] bg-[var(--tone-chart-1)]"
            />
          ))}
        </div>
      </div>
    ),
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
    renderThumbnail: () => (
      <div className="w-44 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 shadow-[var(--tone-shadow-xs)]">
        {[100, 64, 38, 22].map((w, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <span
              style={{ width: `${w}%`, opacity: 1 - i * 0.16 }}
              className="h-2 rounded-full bg-[var(--tone-chart-1)]"
            />
          </div>
        ))}
      </div>
    ),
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
    renderThumbnail: () => (
      <ToneRadialGauge
        value={76}
        variant="semi"
        size={112}
        thickness={9}
        showBounds={false}
        valueFormatter={(v) => `${Math.round(v)}%`}
        colorVar="var(--tone-warning)"
      />
    ),
  },
  {
    slug: "chart-card",
    name: "Chart Card",
    nameZh: "分析图卡容器",
    exportName: "ToneChartCard",
    category: "data",
    registryItem: "charts",
    keywords: ["card", "analytics", "table", "csv", "dashboard", "分析卡片", "图表容器"],
    wideStage: true,
    code: `import { ToneChartCard, ToneLineAreaChart } from "@/components/tone/charts";

export function Example() {
  return (
    <ToneChartCard
      title="Edge Throughput"
      metric="489k"
      delta="+14.2%"
      tableData={{
        headers: ["Day", "Requests"],
        rows: [["Mon", 48], ["Tue", 62], ["Wed", 59]],
      }}
    >
      <ToneLineAreaChart
        height={180}
        labels={["Mon", "Tue", "Wed"]}
        series={[{ id: "req", label: "Requests", data: [48, 62, 59], area: true }]}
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
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-left shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center justify-between text-[9px]">
          <span className="font-semibold text-[var(--tone-ink)]">489k</span>
          <span className="font-mono text-[var(--tone-ink-faint)]">Chart | Table</span>
        </div>
        <div className="mt-1.5">
          <ToneSparkline data={[48, 62, 59, 74, 83, 92]} variant="area" width={144} height={26} />
        </div>
      </div>
    ),
  },
  {
    slug: "chart-sync-provider",
    name: "Chart Sync Provider",
    nameZh: "多图联动容器",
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
          syncId="edge"
          labels={labels}
          series={[{ id: "rps", label: "RPS", data: [1240, 1480, 1920, 1760], area: true }]}
        />
        <ToneBarChart
          syncId="edge"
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
      <div className="grid w-44 grid-cols-2 gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 shadow-[var(--tone-shadow-xs)]">
        <div className="relative border-r border-dashed border-[var(--tone-accent)] pr-1">
          <ToneSparkline data={[14, 22, 29, 25]} variant="area" width={66} height={28} />
        </div>
        <div className="relative">
          <ToneSparkline data={[18, 24, 34, 28]} variant="bars" width={66} height={28} />
        </div>
      </div>
    ),
  },
];
