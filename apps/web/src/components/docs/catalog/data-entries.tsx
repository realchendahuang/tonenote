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
import { Activity, Check } from "lucide-react";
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

const LazyVirtualDataGridDemo = React.lazy(() =>
  import("./heavy-demos-data-grid").then((m) => ({ default: m.VirtualDataGridHeavyDemo }))
);

function renderSiteCodeCell(r: AlderSiteRow) {
  return (
    <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">{r.code}</span>
  );
}

function renderSiteFirmwareCell(r: AlderSiteRow) {
  return (
    <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
      {r.firmware}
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

function renderSiteStatusCell(r: AlderSiteRow) {
  return <ToneBadge tone={r.status === "online" ? "success" : "warning"}>{r.status}</ToneBadge>;
}

function DataTableDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const columns = React.useMemo<ToneDataTableColumn<AlderSiteRow>[]>(
    () => [
      {
        id: "code",
        header: t("场站代号", "Station"),
        sortable: true,
        sortValue: (r) => r.code,
        cell: renderSiteCodeCell,
      },
      {
        id: "firmware",
        header: t("固件", "Firmware"),
        cell: renderSiteFirmwareCell,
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
        cell: renderSiteStatusCell,
      },
    ],
    [t]
  );

  return (
    <div className="w-full min-w-0">
      <ToneDataTable
        data={ALDER_SITES}
        columns={columns}
        getRowId={(r) => r.id}
        searchKeys={["code", "firmware"]}
        searchPlaceholder={t("筛选场站或固件...", "Filter stations...")}
        selectable
        locale={locale}
      />
    </div>
  );
}

function RollingNumberDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-data", locale);
  const [val, setVal] = React.useState<number>(ALDER_METRICS.arbitrageNetUsd);
  const [delta, setDelta] = React.useState<number>(ALDER_METRICS.arbitrageDeltaNum);

  return (
    <div className="w-full max-w-sm rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-muted)]">
          {t("峰谷套利净值", "Peak-Valley Arbitrage Net")}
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
          {t("格尔木 B3 · USD", "Golmud B3 · USD")}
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
            -1,420
          </ToneButton>
          <ToneButton
            variant="ghost"
            size="xs"
            onClick={() => {
              setVal(ALDER_METRICS.arbitrageNetUsd);
              setDelta(ALDER_METRICS.arbitrageDeltaNum);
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
  return (
    <div className="w-full">
      <ToneMatrixHeatmap
        xLabels={MATRIX_X_LABELS}
        yLabels={MATRIX_Y_LABELS}
        cells={MATRIX_CELLS}
        unitLabel="ms"
        valueFormatter={(v) => `${v}ms`}
        locale={locale}
      />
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
          className="font-mono"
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
      ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
      : ["W1", "W2", "W3", "W4"];
  const requests = windowRange === "7d" ? [48, 62, 59, 74, 83, 71, 92] : [310, 385, 422, 496];
  const cached = windowRange === "7d" ? [38, 51, 49, 63, 71, 62, 81] : [264, 336, 378, 452];

  return (
    <div className="w-full space-y-2">
      <ToneChartCard
        title={t("并网清洁出力", "Clean Grid Dispatch")}
        metric={
          windowRange === "7d" ? ALDER_METRICS.yesterdayMwhLabel : ALDER_METRICS.monthMwhLabel
        }
        delta={windowRange === "7d" ? ALDER_METRICS.yesterdayMwhDelta : ALDER_METRICS.monthMwhDelta}
        deltaTone="success"
        locale={locale}
        controls={
          <ToneSegmentedControl
            size="sm"
            locale={locale}
            className="font-mono"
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
            t("并网出力 (MWh)", "Dispatch (MWh)"),
            t("储能消纳 (MWh)", "Stored (MWh)"),
            t("消纳率", "Capture"),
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
            t("已导出 qinghai-b3-{windowRange}.csv", "Exported qinghai-b3-{windowRange}.csv", {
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
            { id: "req", label: t("并网出力", "Dispatch"), data: requests, area: true },
            { id: "hit", label: t("储能消纳", "Stored"), data: cached, dashed: true },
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
                {t("请求吞吐 (RPS)", "Throughput (RPS)")}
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
          <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                {t("P95 延迟 (ms)", "P95 Latency (ms)")}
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
              {t("并网值班工程师", "On-Call Dispatchers")}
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
    renderThumbnail: (locale) => {
      const tMeta = (zh: string, en: string) =>
        resolveLocaleCopy(locale, "components-meta", zh, en);
      const lead = tMeta(ALDER_MEMBERS[0].zh, ALDER_MEMBERS[0].en);
      return (
        <div className="flex w-52 items-center justify-between gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <ToneAvatar name={lead} size="sm" status="online" />
            <span className="truncate text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
              {lead}
            </span>
          </div>
          <ToneAvatarGroup
            max={2}
            size="xs"
            items={[
              { name: tMeta(ALDER_MEMBERS[1].zh, ALDER_MEMBERS[1].en) },
              { name: tMeta(ALDER_MEMBERS[2].zh, ALDER_MEMBERS[2].en) },
            ]}
          />
        </div>
      );
    },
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
          <ToneTableHead className="text-right">P95</ToneTableHead>
        </ToneTableRow>
      </ToneTableHeader>
      <ToneTableBody>
        <ToneTableRow>
          <ToneTableCell>/v1/sites/qinghai-b3/telemetry</ToneTableCell>
          <ToneTableCell>GET</ToneTableCell>
          <ToneTableCell className="text-right">37 ms</ToneTableCell>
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
              <ToneTableHead className="text-right">P95</ToneTableHead>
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
                <ToneTableCell className="tone-tabular text-right text-[length:calc(13px*var(--tone-font-scale,1))]">
                  {row.p95}
                </ToneTableCell>
              </ToneTableRow>
            ))}
          </ToneTableBody>
        </ToneTable>
      </div>
    ),
    renderThumbnail: () => (
      <div className="w-52 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="grid grid-cols-3 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1.5 font-medium text-[var(--tone-ink-muted)]">
          <span>Route</span>
          <span>Code</span>
          <span className="text-right">P95</span>
        </div>
        <div className="grid grid-cols-3 border-b border-[var(--tone-border-subtle)] px-2.5 py-1.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
          <span>/v1/sites</span>
          <span className="text-[var(--tone-success-ink)]">200</span>
          <span className="text-right">37ms</span>
        </div>
        <div className="grid grid-cols-3 px-2.5 py-1.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
          <span>/v1/health</span>
          <span className="text-[var(--tone-success-ink)]">200</span>
          <span className="text-right">19ms</span>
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
    registryItem: "data-table",
    keywords: ["sort", "filter", "search", "selection", "pagination", "数据表"],
    wideStage: true,
    code: `import { ToneDataTable } from "@/components/ui/data-table";

const rows = [
  { id: "1", code: "qinghai-b3", firmware: "3.4.2", uptime: "98.47%" },
  { id: "2", code: "hokkaido-e09", firmware: "3.4.2", uptime: "99.12%" },
];

export function Example() {
  return (
    <ToneDataTable
      data={rows}
      getRowId={(r) => r.id}
      searchKeys={["code"]}
      selectable
      columns={[
        { id: "code", header: "Station", sortable: true, sortValue: (r) => r.code, cell: (r) => r.code },
        { id: "firmware", header: "Firmware", cell: (r) => r.firmware },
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
    renderThumbnail: () => (
      <div className="w-52 space-y-1.5 text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="flex items-center justify-between rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[var(--tone-ink-muted)]">
          <span>Filter...</span>
          <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))]">5</span>
        </div>
        <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
          <div className="flex justify-between px-2.5 py-1">
            <span>qinghai-b3</span>
            <span className="text-[var(--tone-success-ink)]">3.4.2</span>
          </div>
          <div className="flex justify-between px-2.5 py-1">
            <span>hokkaido-e09</span>
            <span className="text-[var(--tone-success-ink)]">3.4.2</span>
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
    ),
    renderThumbnail: () => (
      <div className="w-52 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
        <div className="flex justify-between border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 text-[var(--tone-ink-muted)]">
          <span>200 rows</span>
          <span className="text-[var(--tone-accent-ink)]">60fps</span>
        </div>
        <div className="divide-y divide-[var(--tone-border-subtle)]">
          <div className="flex justify-between px-2.5 py-1">
            <span>node-001</span>
            <span>14 ms</span>
          </div>
          <div className="flex justify-between px-2.5 py-1">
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
      title="Station Telemetry Metadata"
      columns={2}
      items={[
        { label: "Firmware", value: "3.4.2", mono: true },
        { label: "Region", value: "cn-northwest-1", mono: true },
        { label: "Gateway", value: "qinghai-b3.aldergrid.org", mono: true, span: 2 },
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
    renderDemo: (locale) => {
      const t = (zh: string, en: string) => resolveLocaleCopy(locale, "components-data", zh, en);
      return (
        <div className="w-full max-w-xl">
          <ToneDescriptions
            title={t("格尔木 B3 场站遥测配置", "Golmud B3 station metadata")}
            columns={2}
            bordered
            items={[
              {
                label: t("固件版本", "Firmware"),
                value: ALDER_BRAND.releaseVersion,
                mono: true,
              },
              {
                label: t("所在区域", "Region"),
                value: ALDER_BRAND.region,
                mono: true,
              },
              {
                label: t("运行网关", "Gateway"),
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
    },
    renderThumbnail: () => (
      <div className="grid w-48 grid-cols-2 gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left">
        <div>
          <div className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            Firmware
          </div>
          <div className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            3.4.2
          </div>
        </div>
        <div>
          <div className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            Site
          </div>
          <div className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
            b3-west
          </div>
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
      <ToneKpiCard label="Online Inverters" value={1482} delta="+1.83%" deltaTone="success" />
      <ToneKpiCard label="Telemetry P95" value={37} suffix=" ms" delta="-4.6%" deltaTone="success" />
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
          label={resolveLocaleCopy(locale, "components-data", "在线逆变器", "Online Inverters")}
          value={ALDER_METRICS.onlineInverters}
          delta={ALDER_METRICS.onlineInvertersDelta}
          deltaTone="success"
          icon={<Activity className="h-4 w-4" />}
        />
        <ToneKpiCard
          label={resolveLocaleCopy(locale, "components-data", "遥测 P95 延迟", "Telemetry P95")}
          value={ALDER_METRICS.telemetryP95Ms}
          suffix=" ms"
          delta={ALDER_METRICS.telemetryP95Delta}
          deltaTone="success"
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="w-44 scale-90">
        <ToneKpiCard
          label="Inverters"
          value="1,482"
          delta={ALDER_METRICS.onlineInvertersDelta}
          deltaTone="success"
        />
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
    renderThumbnail: (locale) => (
      <div className="w-48 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2.5 text-left">
        <div className="flex items-center justify-between text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          <span>{resolveLocaleCopy(locale, "components-data", "套利净值", "Arbitrage")}</span>
          <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] font-medium text-[var(--tone-success-ink)]">
            {ALDER_METRICS.arbitrageDeltaLabel}
          </span>
        </div>
        <div className="tone-tabular mt-0.5 text-lg font-semibold tracking-tight text-[var(--tone-ink)]">
          <ToneRollingNumber locale={locale} value={ALDER_METRICS.arbitrageNetUsd} prefix="$" />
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
        { id: "1", title: "Firmware 3.4.2 live", time: "09:14", tone: "success" },
        { id: "2", title: "46 stations verified", time: "09:08", tone: "info" },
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
                title: t("格尔木 B3 固件 3.4.2 已生效", "Golmud B3 firmware 3.4.2 live"),
                time: t("今天 09:14", "Today 09:14"),
                detail: "7d3c9b4 · cn-northwest-1",
                tone: "success",
              },
              {
                id: "2",
                title: t("46 座储能场站遥测校验完成", "46 storage stations verified"),
                time: t("今天 09:08", "Today 09:08"),
                detail: t("1,482 台逆变器 · 37 ms P95", "1,482 inverters · 37 ms P95"),
                tone: "info",
              },
              {
                id: "3",
                title: t("低温充电限幅策略已归档", "Sub-zero charge policy archived"),
                time: t("昨天 16:42", "Yesterday 16:42"),
                tone: "neutral",
              },
            ]}
          />
        </div>
      );
    },
    renderThumbnail: () => (
      <div className="w-48 space-y-2 border-l border-[var(--tone-border-strong)] pl-3 text-left text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="flex items-center gap-1.5">
          <Check
            className="h-3.5 w-3.5 shrink-0 text-[var(--tone-success-ink)]"
            strokeWidth={1.5}
          />
          <div className="truncate font-medium text-[var(--tone-ink)]">Firmware 3.4.2</div>
        </div>
        <div className="flex items-center gap-1.5">
          <Activity
            className="h-3.5 w-3.5 shrink-0 text-[var(--tone-info-ink)]"
            strokeWidth={1.5}
          />
          <div className="truncate text-[var(--tone-ink-muted)]">46 sites synced</div>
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
      <div className="w-52 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-2.5 text-left font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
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
    renderThumbnail: () => (
      <div className="w-52 space-y-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 text-left">
        <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
          Aa Incident Note
        </div>
        <div className="text-[length:calc(14px*var(--tone-font-scale,1))] leading-snug text-[var(--tone-ink-muted)]">
          Clean section hierarchy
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
      <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2">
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
      <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2">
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
                <div className="mt-0.5 flex items-baseline gap-2 font-mono">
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
    renderThumbnail: () => (
      <div className="w-48 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2">
        <div className="mb-1 flex items-center justify-between font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
          <span className="text-[var(--tone-ink-muted)]">RPS</span>
          <span className="font-semibold text-[var(--tone-ink)]">14.8k</span>
        </div>
        <ToneSparkline
          data={[10, 16, 13, 22, 20, 28, 32]}
          variant="area"
          width={160}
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
          unitLabel={resolveLocaleCopy(locale, "components-data", "次提交", "commits")}
          locale={locale}
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5">
        <div className="mb-1.5 flex items-center justify-between font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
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
          locale={locale}
          title={resolveLocaleCopy(locale, "components-data", "资源占比", "Storage Breakdown")}
          segments={[
            { id: "code", label: "Source", value: 46 },
            { id: "assets", label: "Assets", value: 31 },
            { id: "logs", label: "Logs", value: 15 },
          ]}
        />
      </div>
    ),
    renderThumbnail: (locale) => (
      <div className="w-44">
        <ToneBreakdownBar
          locale={locale}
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
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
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
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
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
      <div className="w-44 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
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
      title="Clean Grid Dispatch"
      metric="418.6 MWh"
      delta="+6.42%"
      tableData={{
        headers: ["Day", "Dispatch (MWh)"],
        rows: [["Mon", 54], ["Tue", 61], ["Wed", 58]],
      }}
    >
      <ToneLineAreaChart
        height={180}
        labels={["Mon", "Tue", "Wed"]}
        series={[{ id: "dispatch", label: "Dispatch", data: [54, 61, 58], area: true }]}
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
      <div className="w-48 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left">
        <div className="flex items-center justify-between text-[length:calc(13px*var(--tone-font-scale,1))]">
          <span className="tone-tabular font-semibold text-[var(--tone-ink)]">418.6 MWh</span>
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
      <div className="grid w-44 grid-cols-2 gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2">
        <div className="relative border-r border-[var(--tone-border)] pr-1">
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
    renderThumbnail: (locale) => (
      <ToneQrCode
        value="https://tonenote.chendahuang.com"
        size={96}
        moduleStyle="rounded"
        locale={locale}
      />
    ),
  },
];
