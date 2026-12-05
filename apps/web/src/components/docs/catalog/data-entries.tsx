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
  ToneButton,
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
  const [val, setVal] = React.useState(12480);
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="text-3xl font-semibold tracking-tight text-[var(--tone-ink)]">
        <ToneRollingNumber value={val} prefix="$" decimals={0} />
      </div>
      <div className="flex gap-2">
        <ToneButton
          variant="outline"
          size="sm"
          onClick={() => setVal((v) => Math.max(0, v - 1350))}
        >
          -1,350
        </ToneButton>
        <ToneButton variant="outline" size="sm" onClick={() => setVal((v) => v + 2480)}>
          {locale === "zh" ? "+2,480" : "+2,480"}
        </ToneButton>
      </div>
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
    renderDemo: () => (
      <div className="flex flex-wrap items-center justify-center gap-6">
        <div className="flex items-center gap-3">
          <ToneAvatar name="Lin Wei" size="sm" status="online" />
          <ToneAvatar name="Alex Chen" size="md" status="busy" />
          <ToneAvatar name="Mina Park" size="lg" status="away" />
        </div>
        <ToneAvatarGroup
          max={4}
          items={[
            { name: "Lin Wei" },
            { name: "Alex Chen" },
            { name: "Mina Park" },
            { name: "Sam Liu" },
            { name: "Kai Wu" },
          ]}
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="flex items-center gap-3">
        <ToneAvatar name="Lin Wei" size="sm" status="online" />
        <ToneAvatarGroup
          max={3}
          size="sm"
          items={[{ name: "Alex Chen" }, { name: "Mina Park" }, { name: "Sam Liu" }]}
        />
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
    ],
    renderDemo: () => (
      <div className="w-full max-w-lg">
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
              <ToneTableCell className="font-mono text-xs">/r/tone/registry.json</ToneTableCell>
              <ToneTableCell>GET</ToneTableCell>
              <ToneTableCell className="tone-tabular text-right">18 ms</ToneTableCell>
            </ToneTableRow>
            <ToneTableRow>
              <ToneTableCell className="font-mono text-xs">/r/tone/manifest.json</ToneTableCell>
              <ToneTableCell>GET</ToneTableCell>
              <ToneTableCell className="tone-tabular text-right">24 ms</ToneTableCell>
            </ToneTableRow>
            <ToneTableRow>
              <ToneTableCell className="font-mono text-xs">/llms.txt</ToneTableCell>
              <ToneTableCell>GET</ToneTableCell>
              <ToneTableCell className="tone-tabular text-right">9 ms</ToneTableCell>
            </ToneTableRow>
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
        <div className="grid grid-cols-3 border-b border-[var(--tone-border-subtle)] px-2 py-1">
          <span>/api</span>
          <span>200</span>
          <span className="text-right">18ms</span>
        </div>
        <div className="grid grid-cols-3 px-2 py-1">
          <span>/r</span>
          <span>200</span>
          <span className="text-right">24ms</span>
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

export function Example() {
  return (
    <ToneDataTable
      data={rows}
      columns={columns}
      getRowId={(r) => r.id}
      searchKeys={["name"]}
      selectable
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
      <div className="w-44 space-y-1.5">
        <div className="h-5 rounded border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 text-[9px] leading-5 text-[var(--tone-ink-faint)]">
          Filter...
        </div>
        <div className="rounded border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-1.5">
          <div className="h-2 w-full rounded bg-[var(--tone-bg-subtle)]" />
          <div className="mt-1 h-2 w-4/5 rounded bg-[var(--tone-border-subtle)]" />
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

export function Example() {
  return (
    <ToneVirtualDataGrid
      data={rows}
      columns={columns}
      getRowId={(r) => r.id}
      height={360}
      enableFiltering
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
      <div className="w-44 space-y-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 font-mono text-[9px]">
        <div className="flex justify-between text-[var(--tone-ink-faint)]">
          <span>200 rows</span>
          <span>60fps</span>
        </div>
        <div className="space-y-1">
          <div className="h-2 rounded bg-[var(--tone-bg-subtle)]" />
          <div className="h-2 rounded bg-[var(--tone-border-subtle)]" />
          <div className="h-2 rounded bg-[var(--tone-bg-subtle)]" />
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
            { label: "Hash", value: "dd0afc40", mono: true },
          ]}
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="grid w-44 grid-cols-2 gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-[9px]">
        <div>
          <div className="text-[var(--tone-ink-faint)]">Version</div>
          <div className="font-mono font-medium">2.0.4</div>
        </div>
        <div>
          <div className="text-[var(--tone-ink-faint)]">License</div>
          <div className="font-medium">MIT</div>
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
  return <ToneKpiCard label="Active Users" value={24890} delta="+14.2%" deltaTone="success" />;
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
      <div className="w-40 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5">
        <div className="text-[10px] text-[var(--tone-ink-muted)]">Requests</div>
        <div className="mt-1 flex items-baseline justify-between">
          <span className="tone-tabular text-base font-semibold text-[var(--tone-ink)]">128k</span>
          <span className="text-[10px] font-medium text-[var(--tone-success-ink)]">+12%</span>
        </div>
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
  return <ToneRollingNumber value={12480} prefix="$" />;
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
      <div className="tone-tabular font-mono text-xl font-semibold tracking-tight text-[var(--tone-ink)]">
        $12,480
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
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-md">
        <ToneTimeline
          items={[
            {
              id: "1",
              title: locale === "zh" ? "生产环境发布完成" : "Production deploy succeeded",
              time: "14:22",
              detail: "dd0afc4 · Workers",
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
      <div className="w-40 space-y-2 border-l border-[var(--tone-border-strong)] pl-3 text-[10px]">
        <div className="relative">
          <span className="absolute top-1 -left-[15.5px] h-2 w-2 rounded-full bg-[var(--tone-success)]" />
          <div className="font-medium text-[var(--tone-ink)]">Deployed</div>
        </div>
        <div className="relative">
          <span className="absolute top-1 -left-[15.5px] h-2 w-2 rounded-full bg-[var(--tone-border-strong)]" />
          <div className="text-[var(--tone-ink-muted)]">Built</div>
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
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-2.5 font-mono text-[10px] text-[var(--tone-ink-secondary)]">
        <div>&lt;ToneButton /&gt;</div>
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
    renderDemo: (locale) => (
      <ToneProse className="w-full max-w-md">
        <h3>{locale === "zh" ? "双语混排基线" : "Bilingual Typography"}</h3>
        <p>
          {locale === "zh"
            ? "正文字号 14px，行高 1.65，数字启用 tabular-nums 对齐，中英文之间保持清晰呼吸感。"
            : "Body copy runs at 14px with 1.65 line height and tabular numerals for clean scanability."}
        </p>
        <pre>
          <code>--tone-font-sans: "Geist", system-ui;</code>
        </pre>
      </ToneProse>
    ),
    renderThumbnail: () => (
      <div className="w-40 space-y-1.5">
        <div className="h-2.5 w-20 rounded-full bg-[var(--tone-ink)]/80" />
        <div className="h-1.5 w-full rounded-full bg-[var(--tone-border-strong)]" />
        <div className="h-1.5 w-5/6 rounded-full bg-[var(--tone-border)]" />
        <div className="h-1.5 w-2/3 rounded-full bg-[var(--tone-border)]" />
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
    renderDemo: () => (
      <div className="w-full max-w-xl">
        <ToneLineAreaChart
          height={210}
          labels={["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]}
          series={[
            { id: "req", label: "Requests", data: [42, 56, 51, 68, 74, 62, 85], area: true },
            { id: "err", label: "Cached", data: [28, 34, 38, 44, 52, 48, 63], dashed: true },
          ]}
        />
      </div>
    ),
    renderThumbnail: () => (
      <svg viewBox="0 0 120 48" className="h-14 w-36" aria-hidden="true">
        <path
          d="M4 38 L24 28 L44 32 L66 18 L88 22 L116 8"
          fill="none"
          stroke="var(--tone-primary)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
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
      series={[{ id: "rev", label: "Volume", data: [120, 168, 152, 214] }]}
    />
  );
}`,
    props: [
      {
        name: "orientation",
        type: '"vertical" | "horizontal"',
        defaultValue: '"vertical"',
        descriptionZh: "柱体方向。",
        descriptionEn: "Bar orientation.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-xl">
        <ToneBarChart
          height={210}
          locale={locale}
          labels={["Q1", "Q2", "Q3", "Q4"]}
          series={[
            { id: "web", label: "Web", data: [120, 168, 152, 214] },
            { id: "cli", label: "CLI", data: [64, 92, 118, 146], colorVar: "var(--tone-chart-2)" },
          ]}
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="flex h-14 items-end gap-2">
        {[24, 40, 32, 48].map((h, i) => (
          <span
            key={i}
            style={{ height: `${h}px` }}
            className="w-4 rounded-t bg-[var(--tone-primary)]/85"
          />
        ))}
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
      <svg viewBox="0 0 48 48" className="h-14 w-14" aria-hidden="true">
        <circle cx="24" cy="24" r="16" fill="none" stroke="var(--tone-border)" strokeWidth="6" />
        <circle
          cx="24"
          cy="24"
          r="16"
          fill="none"
          stroke="var(--tone-primary)"
          strokeWidth="6"
          strokeDasharray="68 100"
          transform="rotate(-90 24 24)"
        />
      </svg>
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
  return <ToneSparkline data={[12, 18, 15, 24, 21, 30, 28]} variant="area" showEndDot />;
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
    renderDemo: () => (
      <div className="flex flex-wrap items-center justify-center gap-6">
        <ToneSparkline
          data={[12, 18, 15, 24, 21, 30, 28]}
          variant="line"
          width={120}
          height={36}
          showEndDot
        />
        <ToneSparkline
          data={[8, 14, 19, 16, 25, 29, 34]}
          variant="area"
          width={120}
          height={36}
          showEndDot
        />
        <ToneSparkline data={[14, 22, 18, 26, 20, 32, 24]} variant="bars" width={120} height={36} />
      </div>
    ),
    renderThumbnail: () => (
      <ToneSparkline
        data={[10, 16, 13, 22, 20, 28, 32]}
        variant="area"
        width={110}
        height={32}
        showEndDot
      />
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
      <div className="grid grid-cols-7 gap-1">
        {[0, 1, 2, 3, 1, 2, 0, 2, 3, 1, 0, 3, 2, 1].map((lvl, idx) => (
          <span
            key={idx}
            style={{ opacity: lvl === 0 ? 0.15 : lvl * 0.3 }}
            className="h-3 w-3 rounded-[2px] bg-[var(--tone-primary)]"
          />
        ))}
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
      <div className="flex h-2.5 w-44 overflow-hidden rounded-full bg-[var(--tone-border)]">
        <span className="w-1/2 bg-[var(--tone-primary)]" />
        <span className="w-1/4 bg-[var(--tone-accent)]" />
        <span className="w-1/6 bg-[var(--tone-success)]" />
      </div>
    ),
  },
];
