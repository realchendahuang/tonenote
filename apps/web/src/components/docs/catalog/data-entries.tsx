import {
  ToneBarChart,
  ToneBreakdownBar,
  ToneDonutChart,
  ToneHeatmapGrid,
  ToneLineAreaChart,
  ToneSparkline,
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
            <h3>
              {isZh ? "边缘 SQLite WAL 与双语排版基线" : "Edge SQLite WAL & Bilingual Rhythm"}
            </h3>
            <p>
              {isZh
                ? "在 Cloudflare Durable Objects 中，每个租户独享单写者 SQLite 实例。所有正文采用 14px 字阶与 1.65 光学行高，数值默认开启 tabular-nums 以保障列表垂直齐整。"
                : "Inside Durable Objects, each workspace owns a single-writer SQLite instance. Body copy uses a 14px baseline with 1.65 line-height and tabular figures for crisp scanning."}
            </p>
            <ul>
              <li>
                {isZh
                  ? "中文与拉丁字母自动匹配字重平衡与字距约束"
                  : "Balanced CJK and Latin optical weight alignment"}
              </li>
              <li>
                {isZh
                  ? "行内代码 `PRAGMA journal_mode = WAL` 与代码块复用等宽变量"
                  : "Inline code `PRAGMA journal_mode = WAL` shares mono rhythm"}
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
];
