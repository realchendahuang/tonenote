"use client";

import {
  Activity,
  BarChart3,
  CheckCircle2,
  ChevronsUpDown,
  CreditCard,
  FileText,
  FolderKanban,
  Globe,
  LayoutDashboard,
  LogOut,
  PanelLeft,
  RotateCcw,
  Server,
  Settings,
  ShieldCheck,
  Trash2,
  TrendingUp,
  User,
  Users,
} from "lucide-react";
import * as React from "react";
import {
  ToneBarChart,
  ToneBottomTabBar,
  type ToneBottomTabItem,
  ToneFilterBar,
  type ToneFilterFieldDef,
  type ToneFilterRule,
  type ToneHeatmapCell,
  ToneHeatmapGrid,
  ToneLineAreaChart,
  ToneMobileHeader,
  type ToneSavedView,
  ToneSparkline,
  type ToneStatusKind,
  ToneStatusView,
} from "../extensions";
import { ToneVirtualDataGrid, type ToneVirtualGridColumn } from "../modules/data-grid";
import {
  ToneMark,
  ToneAvatar,
  ToneBadge,
  type ToneBadgeTone,
  ToneBreadcrumb,
  ToneButton,
  ToneCard,
  ToneCardContent,
  ToneCardHeader,
  ToneCardTitle,
  ToneCommandDialog,
  type ToneCommandItem,
  ToneConfirmDialog,
  ToneCopyButton,
  ToneDataTable,
  type ToneDataTableColumn,
  type ToneDataTableFacet,
  ToneDialog,
  ToneDropdownMenu,
  ToneIconPlus,
  ToneIconSearch,
  ToneInput,
  ToneKbd,
  ToneLocaleProvider,
  ToneMotionRoot,
  TonePresence,
  ToneProgress,
  ToneRevealItem,
  ToneRollingNumber,
  ToneScrollHeader,
  ToneSegmentedControl,
  ToneSelect,
  ToneSheet,
  ToneSidebarNav,
  type ToneSidebarNavGroup,
  ToneSwitch,
  ToneTabs,
  ToneToaster,
  ToneTooltip,
  ToneTooltipProvider,
  ToneTransitionPanel,
  useToneIsMobile,
  useToneToast,
} from "../primitives";

type PeriodKey = "7d" | "30d" | "90d";
type MainTab = "overview" | "tasks" | "dataset";
type WorkspaceView = "overview" | "tasks" | "dataset" | "nodes" | "audit" | "settings";
type ChartMode = "bar" | "area";
type TaskStatus = "published" | "review" | "in_progress" | "blocked";
type ProductPillar = "ai" | "b2b" | "editorial" | "infra";

interface TelemetryRow extends Record<string, unknown> {
  id: string;
  service: string;
  region: string;
  status: "200 OK" | "201 OK" | "429 Limit" | "502 Edge";
  p95Ms: number;
  rps: number;
  version: string;
}

const VIRTUAL_SERVICES = [
  "api-gateway",
  "agent-router",
  "search-index",
  "billing-sync",
  "webhook-relay",
  "wal-proxy",
] as const;
const VIRTUAL_REGIONS = ["HKG", "SIN", "NRT", "FRA", "IAD", "SJC"] as const;
const VIRTUAL_STATUSES: ReadonlyArray<TelemetryRow["status"]> = [
  "200 OK",
  "200 OK",
  "200 OK",
  "201 OK",
  "429 Limit",
  "502 Edge",
];

const VIRTUAL_TELEMETRY_ROWS: readonly TelemetryRow[] = Array.from({ length: 2000 }, (_, i) => {
  const status = VIRTUAL_STATUSES[(i * 7 + (i % 5)) % VIRTUAL_STATUSES.length]!;
  return {
    id: `REQ-${String(92000 - i).padStart(5, "0")}`,
    service: VIRTUAL_SERVICES[i % VIRTUAL_SERVICES.length]!,
    region: VIRTUAL_REGIONS[(i * 3) % VIRTUAL_REGIONS.length]!,
    status,
    p95Ms: status.startsWith("2") ? 22 + ((i * 11) % 44) : 95 + ((i * 13) % 140),
    rps: 420 + ((i * 37) % 1800),
    version: i % 4 === 0 ? "v2.8.0" : "v2.8.1",
  };
});

function nextTaskStatus(status: TaskStatus): TaskStatus {
  const order: readonly TaskStatus[] = ["in_progress", "review", "published", "blocked"];
  return order[(order.indexOf(status) + 1) % order.length]!;
}

interface EdgeNodeRecord {
  code: string;
  cityZh: string;
  cityEn: string;
  status: "healthy" | "degraded";
  p95Ms: number;
  rps: string;
  loadPct: number;
  version: string;
}

interface AuditEntry {
  id: string;
  actor: string;
  actorEn: string;
  actionZh: string;
  actionEn: string;
  target: string;
  scope: "deploy" | "security" | "config";
  status: "ok" | "warn";
  timeZh: string;
  timeEn: string;
}

const EDGE_NODES: ReadonlyArray<EdgeNodeRecord> = [
  {
    code: "HKG",
    cityZh: "香港",
    cityEn: "Hong Kong",
    status: "healthy",
    p95Ms: 34,
    rps: "14.2k",
    loadPct: 62,
    version: "v2.8.1",
  },
  {
    code: "SIN",
    cityZh: "新加坡",
    cityEn: "Singapore",
    status: "healthy",
    p95Ms: 39,
    rps: "11.8k",
    loadPct: 54,
    version: "v2.8.1",
  },
  {
    code: "NRT",
    cityZh: "东京",
    cityEn: "Tokyo",
    status: "degraded",
    p95Ms: 84,
    rps: "9.6k",
    loadPct: 78,
    version: "v2.8.0",
  },
  {
    code: "FRA",
    cityZh: "法兰克福",
    cityEn: "Frankfurt",
    status: "healthy",
    p95Ms: 41,
    rps: "10.5k",
    loadPct: 48,
    version: "v2.8.1",
  },
  {
    code: "IAD",
    cityZh: "弗吉尼亚",
    cityEn: "Virginia",
    status: "healthy",
    p95Ms: 32,
    rps: "18.4k",
    loadPct: 67,
    version: "v2.8.1",
  },
  {
    code: "SJC",
    cityZh: "圣何塞",
    cityEn: "San Jose",
    status: "healthy",
    p95Ms: 36,
    rps: "12.9k",
    loadPct: 58,
    version: "v2.8.1",
  },
];

const EDGE_LATENCY_LABELS = ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00", "24:00"];
const EDGE_P95_PRIMARY = [38, 35, 42, 46, 39, 36, 34];
const EDGE_P95_BACKUP = [54, 50, 58, 66, 61, 52, 48];

const EDGE_HEATMAP_DATA: ReadonlyArray<ToneHeatmapCell> = Array.from({ length: 56 }, (_, idx) => {
  const day = new Date(Date.UTC(2026, 9, 8 + idx));
  const iso = day.toISOString().slice(0, 10);
  const wave = ((idx * 7 + (idx % 5) * 3) % 11) + (idx % 7 === 0 ? 0 : 2);
  return { date: iso, count: idx % 9 === 0 ? 0 : wave };
});

const KPI_SPARKLINES: Record<
  PeriodKey,
  {
    revenue: readonly number[];
    workspaces: readonly number[];
    success: readonly number[];
    p95: readonly number[];
  }
> = {
  "7d": {
    revenue: [32, 41, 38, 49, 58, 46, 62],
    workspaces: [1060, 1078, 1090, 1105, 1120, 1131, 1142],
    success: [99.1, 99.2, 99.3, 99.2, 99.4, 99.3, 99.4],
    p95: [62, 60, 58, 56, 54, 53, 52],
  },
  "30d": {
    revenue: [124, 148, 132, 179, 162, 214, 192, 229],
    workspaces: [1120, 1145, 1168, 1190, 1218, 1244, 1265, 1284],
    success: [99.3, 99.4, 99.5, 99.6, 99.5, 99.7, 99.6, 99.7],
    p95: [58, 55, 52, 49, 48, 46, 45, 44],
  },
  "90d": {
    revenue: [382, 424, 401, 489, 452, 518, 556, 618],
    workspaces: [1280, 1340, 1390, 1455, 1510, 1560, 1605, 1640],
    success: [99.2, 99.4, 99.5, 99.6, 99.7, 99.7, 99.8, 99.8],
    p95: [58, 54, 51, 48, 45, 43, 41, 39],
  },
};

const AUDIT_ENTRIES: ReadonlyArray<AuditEntry> = [
  {
    id: "AUD-901",
    actor: "沈清音",
    actorEn: "Alex Chen",
    actionZh: "推送边缘灰度配置 10% -> 100%",
    actionEn: "Promoted edge canary 10% -> 100%",
    target: "ToneNote / prod",
    scope: "deploy",
    status: "ok",
    timeZh: "14 分钟前",
    timeEn: "14m ago",
  },
  {
    id: "AUD-902",
    actor: "林知夏",
    actorEn: "Maya Lin",
    actionZh: "更新 SQLite WAL 写锁超时至 5000ms",
    actionEn: "Updated SQLite WAL busy_timeout to 5000ms",
    target: "AgyMate / pool",
    scope: "config",
    status: "ok",
    timeZh: "52 分钟前",
    timeEn: "52m ago",
  },
  {
    id: "AUD-903",
    actor: "周明远",
    actorEn: "Daniel Zhou",
    actionZh: "轮换 Webhook HMAC 签名密钥",
    actionEn: "Rotated Webhook HMAC signing key",
    target: "GrillForm / sec",
    scope: "security",
    status: "ok",
    timeZh: "3 小时前",
    timeEn: "3h ago",
  },
  {
    id: "AUD-904",
    actor: "System",
    actorEn: "System",
    actionZh: "NRT 节点 TLS 会话复用率下降触发自动告警",
    actionEn: "NRT edge TLS session resumption dipped below SLO",
    target: "CloudEdge / NRT",
    scope: "security",
    status: "warn",
    timeZh: "5 小时前",
    timeEn: "5h ago",
  },
  {
    id: "AUD-905",
    actor: "苏清禾",
    actorEn: "Claire Su",
    actionZh: "开启万行 BOM 流式导出压缩开关",
    actionEn: "Enabled streaming gzip for 10k BOM export",
    target: "Heyuan Quote / prod",
    scope: "config",
    status: "ok",
    timeZh: "昨天",
    timeEn: "Yesterday",
  },
];

interface WorkspaceTask {
  id: string;
  titleZh: string;
  titleEn: string;
  project: string;
  pillar: ProductPillar;
  owner: string;
  ownerEn: string;
  status: TaskStatus;
  latencyMs: number;
  progress: number;
  branch: string;
  updatedZh: string;
  updatedEn: string;
}

const INITIAL_TASKS: WorkspaceTask[] = [
  {
    id: "TSK-2401",
    titleZh: "边缘节点零停机灰度切换",
    titleEn: "Zero-downtime edge canary switchover",
    project: "ToneNote",
    pillar: "infra",
    owner: "沈清音",
    ownerEn: "Alex Chen",
    status: "published",
    latencyMs: 38,
    progress: 100,
    branch: "rel/edge-canary-2401",
    updatedZh: "12 分钟前",
    updatedEn: "12m ago",
  },
  {
    id: "TSK-2402",
    titleZh: "SQLite WAL 并发读连接池收敛",
    titleEn: "SQLite WAL concurrent read pool tuning",
    project: "AgyMate",
    pillar: "ai",
    owner: "林知夏",
    ownerEn: "Maya Lin",
    status: "review",
    latencyMs: 64,
    progress: 85,
    branch: "fix/wal-pool-2402",
    updatedZh: "46 分钟前",
    updatedEn: "46m ago",
  },
  {
    id: "TSK-2403",
    titleZh: "本地剪藏倒排索引冷启动优化",
    titleEn: "Local snippet inverted index cold-start",
    project: "MarkToast",
    pillar: "ai",
    owner: "周明远",
    ownerEn: "Daniel Zhou",
    status: "published",
    latencyMs: 29,
    progress: 100,
    branch: "perf/index-2403",
    updatedZh: "2 小时前",
    updatedEn: "2h ago",
  },
  {
    id: "TSK-2404",
    titleZh: "万行 BOM 报价单流式导出",
    titleEn: "Streaming CSV export for 10k BOM rows",
    project: "Heyuan Quote",
    pillar: "b2b",
    owner: "苏清禾",
    ownerEn: "Claire Su",
    status: "review",
    latencyMs: 82,
    progress: 78,
    branch: "feat/bom-stream-2404",
    updatedZh: "4 小时前",
    updatedEn: "4h ago",
  },
  {
    id: "TSK-2405",
    titleZh: "第 42 期订阅邮件队列投递",
    titleEn: "Issue 42 subscriber dispatch queue",
    project: "Shisui Weekly",
    pillar: "editorial",
    owner: "沈清音",
    ownerEn: "Alex Chen",
    status: "published",
    latencyMs: 45,
    progress: 100,
    branch: "chore/issue-42-2405",
    updatedZh: "昨天",
    updatedEn: "Yesterday",
  },
  {
    id: "TSK-2406",
    titleZh: "Webhook 签名校验与死信重试",
    titleEn: "Signed webhooks and dead-letter retry",
    project: "GrillForm",
    pillar: "b2b",
    owner: "陆星辰",
    ownerEn: "Lucas Lu",
    status: "in_progress",
    latencyMs: 51,
    progress: 62,
    branch: "feat/webhook-dlq-2406",
    updatedZh: "昨天",
    updatedEn: "Yesterday",
  },
  {
    id: "TSK-2407",
    titleZh: "东京节点 TLS 会话复用回归",
    titleEn: "NRT edge TLS session resumption check",
    project: "CloudEdge",
    pillar: "infra",
    owner: "林知夏",
    ownerEn: "Maya Lin",
    status: "blocked",
    latencyMs: 108,
    progress: 40,
    branch: "fix/tls-nrt-2407",
    updatedZh: "2 天前",
    updatedEn: "2d ago",
  },
  {
    id: "TSK-2408",
    titleZh: "多租户配额告警阈值校准",
    titleEn: "Multi-tenant quota alert calibration",
    project: "PulseSync",
    pillar: "b2b",
    owner: "周明远",
    ownerEn: "Daniel Zhou",
    status: "in_progress",
    latencyMs: 47,
    progress: 55,
    branch: "feat/quota-alert-2408",
    updatedZh: "3 天前",
    updatedEn: "3d ago",
  },
];

const PERIOD_DASHBOARD: Record<
  PeriodKey,
  {
    revenue: number;
    revenueDelta: string;
    workspaces: number;
    workspacesDelta: string;
    successRate: number;
    successDelta: string;
    p95: number;
    p95Delta: string;
    bars: ReadonlyArray<{ label: string; value: number; pct: number }>;
  }
> = {
  "7d": {
    revenue: 48920,
    revenueDelta: "+14.2%",
    workspaces: 1142,
    workspacesDelta: "+6.4%",
    successRate: 99.4,
    successDelta: "+0.2%",
    p95: 52,
    p95Delta: "-8ms",
    bars: [
      { label: "01", value: 3200, pct: 46 },
      { label: "02", value: 4100, pct: 58 },
      { label: "03", value: 3750, pct: 52 },
      { label: "04", value: 4920, pct: 70 },
      { label: "05", value: 5840, pct: 84 },
      { label: "06", value: 4600, pct: 65 },
      { label: "07", value: 3980, pct: 56 },
      { label: "08", value: 5210, pct: 75 },
      { label: "09", value: 6420, pct: 92 },
      { label: "10", value: 4850, pct: 68 },
      { label: "11", value: 5680, pct: 80 },
      { label: "12", value: 6150, pct: 88 },
    ],
  },
  "30d": {
    revenue: 184650,
    revenueDelta: "+22.8%",
    workspaces: 1284,
    workspacesDelta: "+12.6%",
    successRate: 99.7,
    successDelta: "+0.3%",
    p95: 44,
    p95Delta: "-14ms",
    bars: [
      { label: "Jan", value: 12400, pct: 54 },
      { label: "Feb", value: 14800, pct: 64 },
      { label: "Mar", value: 11200, pct: 48 },
      { label: "Apr", value: 17900, pct: 78 },
      { label: "May", value: 16200, pct: 70 },
      { label: "Jun", value: 21400, pct: 92 },
      { label: "Jul", value: 15800, pct: 68 },
      { label: "Aug", value: 18600, pct: 80 },
      { label: "Sep", value: 14900, pct: 65 },
      { label: "Oct", value: 20100, pct: 87 },
      { label: "Nov", value: 19200, pct: 83 },
      { label: "Dec", value: 22900, pct: 98 },
    ],
  },
  "90d": {
    revenue: 562400,
    revenueDelta: "+31.5%",
    workspaces: 1640,
    workspacesDelta: "+24.1%",
    successRate: 99.8,
    successDelta: "+0.5%",
    p95: 39,
    p95Delta: "-19ms",
    bars: [
      { label: "W1", value: 38200, pct: 62 },
      { label: "W2", value: 42400, pct: 69 },
      { label: "W3", value: 40100, pct: 65 },
      { label: "W4", value: 48900, pct: 79 },
      { label: "W5", value: 45200, pct: 73 },
      { label: "W6", value: 51800, pct: 84 },
      { label: "W7", value: 49400, pct: 80 },
      { label: "W8", value: 55600, pct: 90 },
      { label: "W9", value: 53200, pct: 86 },
      { label: "W10", value: 58900, pct: 95 },
      { label: "W11", value: 56100, pct: 91 },
      { label: "W12", value: 61800, pct: 100 },
    ],
  },
};

const RECENT_ACTIVITY = [
  {
    id: "act-1",
    name: "林知夏",
    nameEn: "Maya Lin",
    project: "AgyMate · v1.8.2",
    value: "+¥24,800",
    status: "online" as const,
  },
  {
    id: "act-2",
    name: "苏清禾",
    nameEn: "Claire Su",
    project: "Heyuan Quote · v3.1.0",
    value: "+¥18,200",
    status: "online" as const,
  },
  {
    id: "act-3",
    name: "周明远",
    nameEn: "Daniel Zhou",
    project: "MarkToast · v0.9.4",
    value: "+¥12,400",
    status: "away" as const,
  },
  {
    id: "act-4",
    name: "沈清音",
    nameEn: "Alex Chen",
    project: "ToneNote · v2.4.0",
    value: "38ms",
    status: "online" as const,
  },
  {
    id: "act-5",
    name: "陆星辰",
    nameEn: "Lucas Lu",
    project: "GrillForm · v0.7.1",
    value: "51ms",
    status: "busy" as const,
  },
] as const;

function statusBadgeTone(status: TaskStatus): ToneBadgeTone {
  switch (status) {
    case "published":
      return "success";
    case "review":
      return "info";
    case "in_progress":
      return "warning";
    case "blocked":
      return "destructive";
  }
}

function getStatusLabel(s: TaskStatus, isZh: boolean) {
  const map: Record<TaskStatus, { zh: string; en: string }> = {
    published: { zh: "已发布", en: "Published" },
    review: { zh: "评审中", en: "In Review" },
    in_progress: { zh: "进行中", en: "In Progress" },
    blocked: { zh: "阻塞", en: "Blocked" },
  };
  return isZh ? map[s].zh : map[s].en;
}

function getPillarLabel(p: ProductPillar, isZh: boolean) {
  const map: Record<ProductPillar, { zh: string; en: string }> = {
    ai: { zh: "AI 工具", en: "AI Tool" },
    b2b: { zh: "B2B SaaS", en: "B2B SaaS" },
    editorial: { zh: "内容平台", en: "Editorial" },
    infra: { zh: "基础设施", en: "Infra" },
  };
  return isZh ? map[p].zh : map[p].en;
}

function buildWorkspaceColumns(
  isZh: boolean,
  onCycleStatus: (id: string, next: TaskStatus) => void
): ReadonlyArray<ToneDataTableColumn<WorkspaceTask>> {
  return [
    {
      id: "task",
      header: isZh ? "任务" : "Task",
      sortable: true,
      sortValue: (r) => (isZh ? r.titleZh : r.titleEn),
      cell: (r) => (
        <div className="min-w-0">
          <div className="truncate font-medium text-[var(--tone-ink)]">
            {isZh ? r.titleZh : r.titleEn}
          </div>
          <div className="flex items-center gap-1.5 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
            <span style={{ fontFamily: "var(--tone-font-mono)" }} className="tone-tabular">
              {r.id}
            </span>
            <span>·</span>
            <span>{r.project}</span>
          </div>
        </div>
      ),
    },
    {
      id: "pillar",
      header: isZh ? "产品线" : "Pillar",
      cell: (r) => <ToneBadge tone="secondary">{getPillarLabel(r.pillar, isZh)}</ToneBadge>,
    },
    {
      id: "owner",
      header: isZh ? "负责人" : "Owner",
      hideBelowMd: true,
      cell: (r) => {
        const ownerName = isZh ? r.owner : r.ownerEn;
        return (
          <div className="flex items-center gap-2">
            <ToneAvatar name={ownerName} size="xs" />
            <span className="text-[length:var(--tone-text-caption)] text-[var(--tone-ink-secondary)]">
              {ownerName}
            </span>
          </div>
        );
      },
    },
    {
      id: "status",
      header: isZh ? "状态" : "Status",
      sortable: true,
      sortValue: (r) => r.status,
      cell: (r) => (
        <button
          type="button"
          title={isZh ? "点击切换状态" : "Click to cycle status"}
          onClick={(e) => {
            e.stopPropagation();
            onCycleStatus(r.id, nextTaskStatus(r.status));
          }}
          className="tone-focus inline-flex cursor-pointer rounded-[var(--tone-radius-sm)] transition-opacity hover:opacity-80"
        >
          <ToneBadge variant="plain" tone={statusBadgeTone(r.status)} dot>
            {getStatusLabel(r.status, isZh)}
          </ToneBadge>
        </button>
      ),
    },
    {
      id: "latency",
      header: "P95",
      align: "right",
      sortable: true,
      sortValue: (r) => r.latencyMs,
      cell: (r) => (
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-tabular text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)]"
        >
          {r.latencyMs}ms
        </span>
      ),
    },
    {
      id: "progress",
      header: isZh ? "进度" : "Progress",
      hideBelowMd: true,
      sortable: true,
      sortValue: (r) => r.progress,
      cell: (r) => (
        <div className="flex w-24 items-center gap-2">
          <ToneProgress
            value={r.progress}
            size="sm"
            tone={r.status === "blocked" ? "danger" : "primary"}
          />
          <span className="tone-tabular text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
            {r.progress}%
          </span>
        </div>
      ),
    },
  ];
}

function buildVirtualTelemetryColumns(
  isZh: boolean
): ReadonlyArray<ToneVirtualGridColumn<TelemetryRow>> {
  return [
    {
      id: "id",
      accessorKey: "id",
      header: "Request ID",
      size: 120,
      cell: (r) => (
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-tabular text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]"
        >
          {r.id}
        </span>
      ),
    },
    {
      id: "service",
      accessorKey: "service",
      header: isZh ? "服务" : "Service",
      size: 160,
      cell: (r) => <span className="font-medium text-[var(--tone-ink)]">{r.service}</span>,
    },
    {
      id: "region",
      accessorKey: "region",
      header: isZh ? "节点" : "Region",
      size: 96,
      cell: (r) => <ToneBadge tone="secondary">{r.region}</ToneBadge>,
    },
    {
      id: "status",
      accessorKey: "status",
      header: isZh ? "状态" : "Status",
      size: 112,
      cell: (r) => (
        <ToneBadge
          variant="plain"
          dot
          tone={
            r.status.startsWith("2")
              ? "success"
              : r.status.startsWith("4")
                ? "warning"
                : "destructive"
          }
        >
          {r.status}
        </ToneBadge>
      ),
    },
    {
      id: "p95Ms",
      accessorKey: "p95Ms",
      header: "P95",
      size: 96,
      align: "right",
      numeric: true,
      cell: (r) => (
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-tabular text-[length:var(--tone-text-sm)] text-[var(--tone-ink-secondary)]"
        >
          {r.p95Ms}ms
        </span>
      ),
    },
    {
      id: "rps",
      accessorKey: "rps",
      header: "RPS",
      size: 96,
      align: "right",
      numeric: true,
      hideOnMobile: true,
      cell: (r) => (
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-tabular text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]"
        >
          {r.rps.toLocaleString("en-US")}
        </span>
      ),
    },
    {
      id: "version",
      accessorKey: "version",
      header: isZh ? "版本" : "Build",
      size: 96,
      hideOnMobile: true,
      cell: (r) => (
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-tabular text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]"
        >
          {r.version}
        </span>
      ),
    },
  ];
}

function buildEdgeNodeColumns(isZh: boolean): ReadonlyArray<ToneDataTableColumn<EdgeNodeRecord>> {
  return [
    {
      id: "node",
      header: isZh ? "节点" : "Node",
      sortable: true,
      sortValue: (n) => n.code,
      cell: (n) => (
        <div className="flex items-center gap-2">
          <Globe size={14} className="shrink-0 text-[var(--tone-ink-muted)]" />
          <span
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className="font-semibold text-[var(--tone-ink)]"
          >
            {n.code}
          </span>
          <span className="text-[var(--tone-ink-muted)]">{isZh ? n.cityZh : n.cityEn}</span>
        </div>
      ),
    },
    {
      id: "status",
      header: isZh ? "状态" : "Status",
      sortable: true,
      sortValue: (n) => n.status,
      cell: (n) => (
        <ToneBadge variant="plain" dot tone={n.status === "healthy" ? "success" : "warning"}>
          {n.status === "healthy" ? (isZh ? "健康" : "Healthy") : isZh ? "抖动" : "Degraded"}
        </ToneBadge>
      ),
    },
    {
      id: "p95",
      header: "P95",
      align: "right",
      sortable: true,
      sortValue: (n) => n.p95Ms,
      cell: (n) => (
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-tabular font-medium text-[var(--tone-ink)]"
        >
          {n.p95Ms}ms
        </span>
      ),
    },
    {
      id: "rps",
      header: "RPS",
      align: "right",
      cell: (n) => (
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-tabular text-[var(--tone-ink-secondary)]"
        >
          {n.rps}
        </span>
      ),
    },
    {
      id: "version",
      header: isZh ? "版本" : "Build",
      cell: (n) => (
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-tabular text-[var(--tone-ink-muted)]"
        >
          {n.version}
        </span>
      ),
    },
    {
      id: "load",
      header: isZh ? "负载" : "Load",
      sortable: true,
      sortValue: (n) => n.loadPct,
      cell: (n) => (
        <div className="flex w-24 items-center gap-2">
          <ToneProgress value={n.loadPct} size="sm" tone={n.loadPct > 75 ? "warning" : "primary"} />
          <span className="tone-tabular text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
            {n.loadPct}%
          </span>
        </div>
      ),
    },
  ];
}

function createBulkActionsRenderer(
  isZh: boolean,
  onApprove: (ids: string[], clear: () => void) => void,
  onRequestDelete: (ids: string[], clear: () => void) => void
) {
  return (selectedIds: string[], clear: () => void) => (
    <>
      <ToneButton variant="primary" size="sm" onClick={() => onApprove(selectedIds, clear)}>
        {isZh ? "批量发布" : "Publish"}
      </ToneButton>
      <ToneButton
        variant="destructive"
        size="sm"
        onClick={() => onRequestDelete(selectedIds, clear)}
      >
        <Trash2 size={12} />
        <span>{isZh ? "删除" : "Delete"}</span>
      </ToneButton>
    </>
  );
}

function WorkspaceContent({ locale }: { locale: "zh" | "en" }) {
  const isZh = locale === "zh";
  const { toast } = useToneToast();
  const containerRef = React.useRef<HTMLDivElement>(null);

  const [tasks, setTasks] = React.useState<WorkspaceTask[]>(INITIAL_TASKS);
  const [workspaceName, setWorkspaceName] = React.useState("Kite Operations");
  const [activeNav, setActiveNav] = React.useState("overview");
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false);
  const [narrowNavOpen, setNarrowNavOpen] = React.useState(false);
  const [isDesktopViewport, setIsDesktopViewport] = React.useState(true);
  const isMobileMedia = useToneIsMobile();
  const isMobileViewport = isMobileMedia || !isDesktopViewport;

  const [density, setDensity] = React.useState<"comfortable" | "compact">("comfortable");
  const [period, setPeriod] = React.useState<PeriodKey>("30d");
  const [mainTab, setMainTab] = React.useState<MainTab>("overview");
  const [chartMode, setChartMode] = React.useState<ChartMode>("bar");
  const [auditRules, setAuditRules] = React.useState<ToneFilterRule[]>([]);
  const [auditViewId, setAuditViewId] = React.useState<string | null>("all");
  const [wsRegion, setWsRegion] = React.useState("hkg");
  const [wsAutoCanary, setWsAutoCanary] = React.useState(true);
  const [wsStrictAudit, setWsStrictAudit] = React.useState(true);
  const [wsSubTab, setWsSubTab] = React.useState<"config" | "status">("config");
  const [previewStatusKind, setPreviewStatusKind] = React.useState<ToneStatusKind>("rate-limited");

  const [activeSheetId, setActiveSheetId] = React.useState<string | null>(null);
  const [cmdOpen, setCmdOpen] = React.useState(false);
  const [cmdSource, setCmdSource] = React.useState<"keyboard" | "pointer">("pointer");
  const [newTaskOpen, setNewTaskOpen] = React.useState(false);
  const [newTitle, setNewTitle] = React.useState("");
  const [newProject, setNewProject] = React.useState("ToneNote");
  const [newPillar, setNewPillar] = React.useState<ProductPillar>("infra");

  const [pendingDelete, setPendingDelete] = React.useState<{
    ids: string[];
    clear: () => void;
  } | null>(null);

  // Decouple desktop rail collapse (@3xl = 768px) from mobile drawer
  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const syncViewport = () => {
      const desktop = el.clientWidth >= 768;
      setIsDesktopViewport(desktop);
      if (desktop) {
        setNarrowNavOpen(false);
      }
    };
    syncViewport();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(syncViewport);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const handleToggleSidebar = React.useCallback(() => {
    const desktop = containerRef.current
      ? containerRef.current.clientWidth >= 768
      : isDesktopViewport;
    if (desktop) {
      setSidebarCollapsed((prev) => !prev);
    } else {
      setNarrowNavOpen((prev) => !prev);
    }
  }, [isDesktopViewport]);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        handleToggleSidebar();
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdSource("keyboard");
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleToggleSidebar]);

  const activeTask = tasks.find((t) => t.id === activeSheetId) ?? null;
  const dash = PERIOD_DASHBOARD[period];
  const sparkData = KPI_SPARKLINES[period];

  const activeView: WorkspaceView =
    activeNav === "nodes" || activeNav === "audit" || activeNav === "settings"
      ? activeNav
      : mainTab;

  const prevViewRef = React.useRef<WorkspaceView>(activeView);
  const [viewDirection, setViewDirection] = React.useState<1 | -1>(1);
  React.useEffect(() => {
    if (prevViewRef.current !== activeView) {
      const order: readonly WorkspaceView[] = [
        "overview",
        "tasks",
        "dataset",
        "nodes",
        "audit",
        "settings",
      ];
      const prevIdx = order.indexOf(prevViewRef.current);
      const nextIdx = order.indexOf(activeView);
      setViewDirection(nextIdx >= prevIdx ? 1 : -1);
      prevViewRef.current = activeView;
    }
  }, [activeView]);

  const auditFilterFields: ReadonlyArray<ToneFilterFieldDef> = React.useMemo(
    () => [
      {
        id: "scope",
        label: isZh ? "范围" : "Scope",
        operators: ["is", "is_not"],
        options: [
          { value: "deploy", label: isZh ? "发布" : "Deploy" },
          { value: "security", label: isZh ? "安全" : "Security" },
          { value: "config", label: isZh ? "配置" : "Config" },
        ],
      },
      {
        id: "status",
        label: isZh ? "状态" : "Status",
        operators: ["is", "is_not"],
        options: [
          { value: "ok", label: isZh ? "正常" : "OK", dotColor: "var(--tone-success)" },
          { value: "warn", label: isZh ? "告警" : "Warn", dotColor: "var(--tone-warning)" },
        ],
      },
      {
        id: "actor",
        label: isZh ? "执行人" : "Actor",
        operators: ["contains", "is"],
        placeholder: isZh ? "输入成员名..." : "Actor name...",
      },
    ],
    [isZh]
  );

  const auditSavedViews: ReadonlyArray<ToneSavedView> = React.useMemo(
    () => [
      { id: "all", label: isZh ? "全部记录" : "All logs", rules: [] },
      {
        id: "sec-warn",
        label: isZh ? "安全与告警" : "Security",
        rules: [{ id: "v-sec", fieldId: "scope", operator: "is", value: "security" }],
      },
      {
        id: "deploy-only",
        label: isZh ? "发布记录" : "Deploys",
        rules: [{ id: "v-dep", fieldId: "scope", operator: "is", value: "deploy" }],
      },
    ],
    [isZh]
  );

  const filteredAudit = React.useMemo(() => {
    return AUDIT_ENTRIES.filter((entry) => {
      for (const rule of auditRules) {
        const val =
          rule.fieldId === "scope"
            ? entry.scope
            : rule.fieldId === "status"
              ? entry.status
              : isZh
                ? entry.actor
                : entry.actorEn;
        const lhs = val.toLowerCase();
        const rhs = rule.value.toLowerCase();
        if (rule.operator === "is" && lhs !== rhs) return false;
        if (rule.operator === "is_not" && lhs === rhs) return false;
        if (rule.operator === "contains" && !lhs.includes(rhs)) return false;
      }
      return true;
    });
  }, [auditRules, isZh]);

  const statusLabel = (s: TaskStatus) => getStatusLabel(s, isZh);
  const pillarLabel = (p: ProductPillar) => getPillarLabel(p, isZh);

  const navLabel = (id: string) => {
    const map: Record<string, { zh: string; en: string }> = {
      overview: { zh: "总览仪表盘", en: "Overview" },
      tasks: { zh: "发布任务队列", en: "Release Queue" },
      review: { zh: "待审校", en: "Review Queue" },
      nodes: { zh: "边缘节点", en: "Edge Nodes" },
      audit: { zh: "审计记录", en: "Audit Log" },
      settings: { zh: "工作区配置", en: "Settings" },
    };
    return isZh ? (map[id]?.zh ?? id) : (map[id]?.en ?? id);
  };

  const sidebarGroups: ReadonlyArray<ToneSidebarNavGroup> = [
    {
      label: isZh ? "控制台" : "Console",
      items: [
        { id: "overview", label: navLabel("overview"), icon: <LayoutDashboard size={15} /> },
        {
          id: "tasks",
          label: navLabel("tasks"),
          icon: <FolderKanban size={15} />,
          badge: tasks.length,
        },
        {
          id: "review",
          label: navLabel("review"),
          icon: <ShieldCheck size={15} />,
          badge: tasks.filter((t) => t.status === "review").length,
        },
      ],
    },
    {
      label: isZh ? "运维" : "Operations",
      items: [
        { id: "nodes", label: navLabel("nodes"), icon: <Server size={15} />, badge: 6 },
        { id: "audit", label: navLabel("audit"), icon: <FileText size={15} /> },
        { id: "settings", label: navLabel("settings"), icon: <Settings size={15} /> },
      ],
    },
  ];

  const handleSelectNav = (id: string) => {
    setActiveNav(id);
    setNarrowNavOpen(false);
    if (id === "tasks" || id === "review") {
      setMainTab("tasks");
    } else if (id === "overview") {
      setMainTab("overview");
    }
  };

  const visibleTasks = React.useMemo(() => {
    return tasks.filter((t) => {
      if (activeNav === "review" && t.status !== "review") return false;
      return true;
    });
  }, [tasks, activeNav]);

  const updateTaskStatus = React.useCallback(
    (id: string, nextStatus: TaskStatus) => {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === id
            ? {
                ...t,
                status: nextStatus,
                progress: nextStatus === "published" ? 100 : t.progress,
                updatedZh: "刚刚",
                updatedEn: "Just now",
              }
            : t
        )
      );
      toast({
        title: isZh
          ? `${id} 状态已更新为「${getStatusLabel(nextStatus, true)}」`
          : `${id} marked as ${getStatusLabel(nextStatus, false)}`,
        tone: nextStatus === "published" ? "success" : "neutral",
      });
    },
    [isZh, toast]
  );

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    const nextId = `TSK-${2401 + tasks.length}`;
    const created: WorkspaceTask = {
      id: nextId,
      titleZh: trimmed,
      titleEn: trimmed,
      project: newProject,
      pillar: newPillar,
      owner: "沈清音",
      ownerEn: "Alex Chen",
      status: "in_progress",
      latencyMs: 42,
      progress: 25,
      branch: `feat/${nextId.toLowerCase()}`,
      updatedZh: "刚刚",
      updatedEn: "Just now",
    };
    setTasks((prev) => [created, ...prev]);
    setNewTitle("");
    setNewTaskOpen(false);
    setActiveSheetId(nextId);
    toast({
      title: isZh ? `已新建任务 ${nextId}` : `Created task ${nextId}`,
      tone: "success",
    });
  };

  const handleBulkApprove = (ids: string[], clear: () => void) => {
    const snapshot = tasks;
    setTasks((prev) =>
      prev.map((t) =>
        ids.includes(t.id)
          ? { ...t, status: "published", progress: 100, updatedZh: "刚刚", updatedEn: "Just now" }
          : t
      )
    );
    clear();
    toast({
      title: isZh ? `已批量发布 ${ids.length} 项任务` : `Published ${ids.length} task(s)`,
      tone: "success",
      action: {
        label: isZh ? "撤销" : "Undo",
        onClick: () => setTasks(snapshot),
      },
    });
  };

  const confirmBulkDelete = () => {
    if (!pendingDelete) return;
    const { ids, clear } = pendingDelete;
    const snapshot = tasks;
    setTasks((prev) => prev.filter((t) => !ids.includes(t.id)));
    if (activeSheetId && ids.includes(activeSheetId)) setActiveSheetId(null);
    clear();
    setPendingDelete(null);
    toast({
      title: isZh ? `已删除 ${ids.length} 项任务` : `Deleted ${ids.length} task(s)`,
      tone: "destructive",
      action: {
        label: isZh ? "撤销" : "Undo",
        onClick: () => setTasks(snapshot),
      },
    });
  };

  const columns = React.useMemo(
    () => buildWorkspaceColumns(isZh, updateTaskStatus),
    [isZh, updateTaskStatus]
  );
  const virtualColumns = React.useMemo(() => buildVirtualTelemetryColumns(isZh), [isZh]);
  const edgeNodeColumns = React.useMemo(() => buildEdgeNodeColumns(isZh), [isZh]);
  const mobileTabItems: ReadonlyArray<ToneBottomTabItem> = React.useMemo(
    () => [
      { id: "overview", label: isZh ? "概览" : "Overview", icon: <LayoutDashboard size={18} /> },
      {
        id: "nodes",
        label: isZh ? "节点" : "Nodes",
        icon: <Server size={18} />,
        badge: EDGE_NODES.length,
      },
      { id: "audit", label: isZh ? "审计" : "Audit", icon: <FileText size={18} /> },
      { id: "settings", label: isZh ? "设置" : "Settings", icon: <Settings size={18} /> },
    ],
    [isZh]
  );
  const activeMobileTabId = activeView === "tasks" ? "overview" : activeView;
  const renderBulkActions = createBulkActionsRenderer(isZh, handleBulkApprove, (ids, clear) =>
    setPendingDelete({ ids, clear })
  );

  const facets: ReadonlyArray<ToneDataTableFacet<WorkspaceTask>> = [
    {
      id: "status",
      label: isZh ? "状态" : "Status",
      getValue: (r) => r.status,
      options: [
        { value: "published", label: statusLabel("published") },
        { value: "review", label: statusLabel("review") },
        { value: "in_progress", label: statusLabel("in_progress") },
        { value: "blocked", label: statusLabel("blocked") },
      ],
    },
    {
      id: "pillar",
      label: isZh ? "产品线" : "Pillar",
      getValue: (r) => r.pillar,
      options: [
        { value: "ai", label: pillarLabel("ai") },
        { value: "b2b", label: pillarLabel("b2b") },
        { value: "editorial", label: pillarLabel("editorial") },
        { value: "infra", label: pillarLabel("infra") },
      ],
    },
  ];

  const commandItems: ToneCommandItem[] = [
    ...tasks.slice(0, 6).map((t) => ({
      id: `open-${t.id}`,
      group: isZh ? "检查任务" : "Inspect Task",
      label: `${t.id} · ${isZh ? t.titleZh : t.titleEn}`,
      hint: statusLabel(t.status),
      onSelect: () => setActiveSheetId(t.id),
    })),
    {
      id: "cmd-new",
      group: isZh ? "快捷操作" : "Quick Actions",
      label: isZh ? "新建发布任务" : "New Release Task",
      shortcut: "N",
      onSelect: () => setNewTaskOpen(true),
    },
    {
      id: "cmd-sidebar",
      group: isZh ? "快捷操作" : "Quick Actions",
      label: isZh ? "折叠 / 展开侧边栏" : "Toggle Sidebar Rail",
      shortcut: "⌘B",
      onSelect: handleToggleSidebar,
    },
    {
      id: "cmd-density",
      group: isZh ? "快捷操作" : "Quick Actions",
      label: isZh
        ? density === "comfortable"
          ? "切换紧凑密度"
          : "切换舒展密度"
        : density === "comfortable"
          ? "Switch to Compact"
          : "Switch to Comfortable",
      shortcut: "D",
      onSelect: () => setDensity((d) => (d === "comfortable" ? "compact" : "comfortable")),
    },
  ];

  const renderSidebarBody = (collapsed: boolean) => (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="space-y-4">
        <ToneDropdownMenu
          align="start"
          trigger={
            <ToneButton
              variant="outline"
              size="sm"
              className={`h-auto w-full px-2 py-1.5 text-left shadow-none ${
                collapsed ? "justify-center" : "justify-between gap-2"
              }`}
            >
              <span className="flex min-w-0 items-center gap-2">
                <ToneMark className="h-5 w-5 shrink-0" />
                {!collapsed && (
                  <span className="truncate text-[length:var(--tone-text-caption)] font-semibold tracking-[-0.015em]">
                    {workspaceName}
                  </span>
                )}
              </span>
              {!collapsed && (
                <ChevronsUpDown size={13} className="shrink-0 text-[var(--tone-ink-faint)]" />
              )}
            </ToneButton>
          }
          items={[
            { type: "label", label: isZh ? "切换工作区" : "Workspaces" },
            {
              id: "ws-acme",
              label: "Kite Operations",
              onSelect: () => setWorkspaceName("Kite Operations"),
            },
            {
              id: "ws-edge",
              label: "Cloud Edge",
              onSelect: () => setWorkspaceName("Cloud Edge"),
            },
            {
              id: "ws-core",
              label: "Core Platform",
              onSelect: () => setWorkspaceName("Core Platform"),
            },
          ]}
        />

        <ToneSidebarNav
          groups={sidebarGroups}
          activeId={activeNav}
          onSelect={handleSelectNav}
          collapsed={collapsed}
        />
      </div>

      <div
        className={`flex items-center rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 ${
          collapsed ? "justify-center" : "justify-between gap-2"
        }`}
      >
        <div className="flex min-w-0 items-center gap-2">
          <ToneAvatar name={isZh ? "沈清音" : "Alex Chen"} size="sm" status="online" />
          {!collapsed && (
            <div className="min-w-0">
              <div className="truncate text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                {isZh ? "沈清音" : "Alex Chen"}
              </div>
              <div className="truncate text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
                Admin
              </div>
            </div>
          )}
        </div>
        {!collapsed && <ToneBadge tone="secondary">Pro</ToneBadge>}
      </div>
    </div>
  );

  return (
    <div
      ref={containerRef}
      data-density={density}
      data-tone-density={density}
      style={{
        backgroundColor: "var(--tone-bg)",
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
        fontSize: "var(--tone-text-base)",
      }}
      className="@container flex min-h-dvh w-full overflow-x-clip antialiased"
    >
      {/* Architectural Neutral Collapsible Sidebar */}
      <aside
        aria-label={isZh ? "主侧边栏" : "Primary sidebar"}
        className={`hidden shrink-0 border-r border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3 pb-8 transition-[width] duration-[var(--tone-dur-surface)] ease-[var(--tone-ease-out)] @3xl:block ${
          sidebarCollapsed ? "w-[64px]" : "w-[228px]"
        }`}
      >
        {renderSidebarBody(sidebarCollapsed)}
      </aside>

      {/* Main Content Canvas */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Native Header (< @3xl) */}
        <ToneMobileHeader
          title={navLabel(activeNav)}
          align="left"
          safeTop
          className="@3xl:hidden"
          left={
            <ToneButton
              variant="ghost"
              size="icon"
              className="tone-touch-target"
              aria-label={isZh ? "展开导航菜单" : "Open navigation"}
              onClick={handleToggleSidebar}
            >
              <PanelLeft size={16} />
            </ToneButton>
          }
          right={
            <div className="flex items-center gap-1">
              <ToneButton
                variant="ghost"
                size="icon"
                className="tone-touch-target"
                aria-label={isZh ? "打开指令面板" : "Open command palette"}
                onClick={() => {
                  setCmdSource("pointer");
                  setCmdOpen(true);
                }}
              >
                <ToneIconSearch size={15} />
              </ToneButton>
              <ToneButton
                variant="primary"
                size="icon"
                className="tone-touch-target"
                aria-label={isZh ? "新建任务" : "New Task"}
                onClick={() => setNewTaskOpen(true)}
              >
                <ToneIconPlus size={15} />
              </ToneButton>
            </div>
          }
        />

        {/* Desktop Scroll-Aware Command Header (@3xl+) */}
        <ToneScrollHeader className="z-20 hidden px-5 py-2.5 @3xl:block">
          <div className="flex items-center justify-between gap-2">
            {/* Left: Sidebar Toggle + Breadcrumb */}
            <div className="flex min-w-0 items-center gap-2">
              <ToneTooltip content={isZh ? "折叠侧边栏" : "Toggle sidebar"} shortcut="⌘B">
                <ToneButton
                  variant="outline"
                  size="icon"
                  aria-label={isZh ? "折叠侧边栏" : "Toggle sidebar"}
                  onClick={handleToggleSidebar}
                >
                  <PanelLeft size={14} />
                </ToneButton>
              </ToneTooltip>

              <ToneBreadcrumb
                items={[
                  { label: workspaceName, onClick: () => handleSelectNav("overview") },
                  { label: navLabel(activeNav) },
                ]}
              />
            </div>

            {/* Right: Restrained Linear-Caliber Toolbar (⌘K + Primary CTA + Avatar) */}
            <div className="flex shrink-0 items-center gap-2">
              <ToneButton
                variant="outline"
                size="sm"
                aria-label={isZh ? "打开全局指令面板" : "Open command palette"}
                onClick={() => {
                  setCmdSource("pointer");
                  setCmdOpen(true);
                }}
              >
                <ToneIconSearch size={13} />
                <span className="hidden @4xl:inline">{isZh ? "搜索" : "Search"}</span>
                <ToneKbd>⌘K</ToneKbd>
              </ToneButton>

              <ToneButton variant="primary" size="sm" onClick={() => setNewTaskOpen(true)}>
                <ToneIconPlus size={13} />
                <span>{isZh ? "新建任务" : "New Task"}</span>
              </ToneButton>

              <ToneDropdownMenu
                trigger={
                  <ToneButton
                    variant="ghost"
                    size="icon"
                    aria-label={isZh ? "用户菜单" : "User menu"}
                    className="h-8 w-8 rounded-full p-0"
                  >
                    <ToneAvatar name={isZh ? "沈清音" : "Alex Chen"} size="sm" status="online" />
                  </ToneButton>
                }
                items={[
                  { type: "label", label: isZh ? "沈清音 · Admin" : "Alex Chen · Admin" },
                  {
                    id: "u-profile",
                    label: isZh ? "个人资料与偏好" : "Profile & Preferences",
                    icon: <User size={13} />,
                    onSelect: () => {
                      handleSelectNav("settings");
                      setWsSubTab("config");
                      toast({
                        title: isZh ? "已打开工作区配置面板" : "Opened workspace preferences",
                        tone: "neutral",
                      });
                    },
                  },
                  {
                    id: "u-cmd",
                    label: isZh ? "全局指令" : "Command Palette",
                    shortcut: "⌘K",
                    onSelect: () => {
                      setCmdSource("pointer");
                      setCmdOpen(true);
                    },
                  },
                  {
                    id: "u-reset",
                    label: isZh ? "重置演示数据" : "Reset Demo Data",
                    icon: <RotateCcw size={13} />,
                    onSelect: () => {
                      setTasks(INITIAL_TASKS);
                      setActiveNav("overview");
                      setMainTab("overview");
                      toast({
                        title: isZh ? "已重置全部工作台数据" : "Workspace data reset",
                        tone: "info",
                      });
                    },
                  },
                  { type: "separator" },
                  {
                    id: "u-logout",
                    label: isZh ? "锁定当前会话" : "Lock Session",
                    icon: <LogOut size={13} />,
                    destructive: true,
                    onSelect: () =>
                      toast({
                        title: isZh
                          ? "已启用只读安全锁（可随时撤销）"
                          : "Session locked (read-only)",
                        tone: "warning",
                        action: {
                          label: isZh ? "解锁" : "Unlock",
                          onClick: () =>
                            toast({
                              title: isZh ? "会话已重新验证解锁" : "Session unlocked",
                              tone: "success",
                            }),
                        },
                      }),
                  },
                ]}
              />
            </div>
          </div>
        </ToneScrollHeader>

        {/* Narrow Viewport Inline Sidebar Drawer (Decoupled from desktop rail) */}
        <TonePresence show={narrowNavOpen} variant="collapse" className="@3xl:hidden">
          <div className="border-b border-[var(--tone-rail)] bg-[var(--tone-bg-subtle)] p-3.5">
            {renderSidebarBody(false)}
          </div>
        </TonePresence>

        {/* Main Scrollable Area */}
        <main className="flex flex-1 flex-col gap-5 p-4 pb-8 @3xl:p-6 @3xl:pb-10">
          {/* Contextual Top Control Row */}
          {activeView === "overview" || activeView === "tasks" || activeView === "dataset" ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <ToneTabs<MainTab>
                variant="underline"
                size="sm"
                value={mainTab}
                onChange={(next) => {
                  setMainTab(next);
                  setActiveNav(next === "tasks" ? "tasks" : "overview");
                }}
                ariaLabel={isZh ? "主视图切换" : "Workspace views"}
                items={[
                  { value: "overview", label: isZh ? "经营总览" : "Overview" },
                  { value: "tasks", label: isZh ? "任务队列" : "Task Queue", badge: tasks.length },
                  { value: "dataset", label: isZh ? "实时日志 (2k)" : "Telemetry (2k)" },
                ]}
              />

              <ToneSegmentedControl<PeriodKey>
                size="sm"
                surface="default"
                rounded="default"
                value={period}
                onChange={setPeriod}
                ariaLabel={isZh ? "统计周期" : "Analytics period"}
                options={[
                  { value: "7d", label: isZh ? "近 7 天" : "7D" },
                  { value: "30d", label: isZh ? "近 30 天" : "30D" },
                  { value: "90d", label: isZh ? "近 90 天" : "90D" },
                ]}
              />
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tone-border)] pb-3">
              <div className="flex items-center gap-2.5">
                <h1
                  style={{ fontSize: "var(--tone-text-lg)" }}
                  className="font-semibold tracking-[-0.02em] text-[var(--tone-ink)]"
                >
                  {navLabel(activeNav)}
                </h1>
                <ToneBadge tone="secondary">
                  {activeView === "nodes"
                    ? isZh
                      ? `${EDGE_NODES.length} 区域在线`
                      : `${EDGE_NODES.length} regions`
                    : activeView === "audit"
                      ? isZh
                        ? `${filteredAudit.length} 条记录`
                        : `${filteredAudit.length} entries`
                      : workspaceName}
                </ToneBadge>
              </div>
              <ToneButton variant="outline" size="sm" onClick={() => handleSelectNav("overview")}>
                {isZh ? "返回总览" : "Overview"}
              </ToneButton>
            </div>
          )}

          {/* Clean Separated Views via ToneTransitionPanel (Zero Stacking) */}
          <ToneTransitionPanel activeKey={activeView} direction={viewDirection}>
            {activeView === "overview" && (
              <div className="space-y-5">
                {/* 4 Rich KPI Cards (Density + Font-Size Responsive) */}
                <section
                  aria-label={isZh ? "核心指标" : "Key metrics"}
                  className="grid grid-cols-1 gap-4 @xl:grid-cols-2 @4xl:grid-cols-4"
                >
                  {[
                    {
                      id: "kpi-revenue",
                      label: isZh ? "月度收入" : "Monthly Revenue",
                      value: dash.revenue,
                      prefix: "¥",
                      delta: dash.revenueDelta,
                      icon: <CreditCard size={15} />,
                      spark: sparkData.revenue,
                      colorVar: "var(--tone-chart-1)",
                      delay: 0,
                    },
                    {
                      id: "kpi-workspaces",
                      label: isZh ? "活跃工作区" : "Active Workspaces",
                      value: dash.workspaces,
                      delta: dash.workspacesDelta,
                      icon: <Users size={15} />,
                      spark: sparkData.workspaces,
                      colorVar: "var(--tone-chart-4)",
                      delay: 0.04,
                    },
                    {
                      id: "kpi-success",
                      label: isZh ? "发布成功率" : "Deploy Success",
                      value: dash.successRate,
                      suffix: "%",
                      decimals: 1,
                      delta: dash.successDelta,
                      icon: <CheckCircle2 size={15} />,
                      spark: sparkData.success,
                      colorVar: "var(--tone-chart-5)",
                      delay: 0.08,
                    },
                    {
                      id: "kpi-p95",
                      label: isZh ? "接口 P95" : "API P95",
                      value: dash.p95,
                      suffix: "ms",
                      delta: dash.p95Delta,
                      icon: <Activity size={15} />,
                      spark: sparkData.p95,
                      colorVar: "var(--tone-chart-2)",
                      delay: 0.12,
                    },
                  ].map((kpi) => (
                    <ToneRevealItem key={kpi.id} delay={kpi.delay}>
                      <ToneCard style={{ padding: "var(--tone-card-p)" }}>
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-muted)]">
                            {kpi.label}
                          </span>
                          <span className="shrink-0 text-[var(--tone-ink-faint)]">{kpi.icon}</span>
                        </div>
                        <div className="mt-3 flex items-end justify-between gap-2">
                          <div className="min-w-0">
                            <div
                              style={{ fontFamily: "var(--tone-font-sans)" }}
                              className="tone-tabular text-[26px] leading-none font-semibold tracking-[-0.03em] text-[var(--tone-ink)]"
                            >
                              <ToneRollingNumber
                                value={kpi.value}
                                prefix={kpi.prefix}
                                suffix={kpi.suffix}
                                decimals={kpi.decimals}
                              />
                            </div>
                            <span className="tone-tabular mt-2 inline-flex items-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-soft)] px-1.5 py-0.5 text-[length:var(--tone-text-xs)] font-medium text-[var(--tone-success-ink)]">
                              {kpi.delta}
                            </span>
                          </div>
                          <ToneSparkline
                            data={kpi.spark}
                            width={74}
                            height={28}
                            colorVar={kpi.colorVar}
                            variant="area"
                            animate={false}
                            ariaLabel={kpi.label}
                            className="shrink-0"
                          />
                        </div>
                      </ToneCard>
                    </ToneRevealItem>
                  ))}
                </section>

                {/* 7-Column Analytics Row (shadcn-admin 4:3 Rhythm) */}
                <section className="grid grid-cols-1 gap-4 @4xl:grid-cols-7">
                  {/* Left 4 Cols: Overview Chart (Real ToneBarChart <-> ToneLineAreaChart) */}
                  <ToneRevealItem delay={0.14} className="@4xl:col-span-4">
                    <ToneCard className="flex h-full flex-col justify-between">
                      <ToneCardHeader className="items-center">
                        <div className="flex min-w-0 items-baseline gap-2.5">
                          <ToneCardTitle>{isZh ? "营收与吞吐趋势" : "Overview"}</ToneCardTitle>
                          <span
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="tone-tabular font-semibold text-[var(--tone-ink-secondary)]"
                          >
                            ¥{dash.revenue.toLocaleString("en-US")}
                          </span>
                        </div>
                        <ToneSegmentedControl<ChartMode>
                          size="sm"
                          surface="default"
                          rounded="default"
                          value={chartMode}
                          onChange={setChartMode}
                          ariaLabel={isZh ? "图表样式" : "Chart style"}
                          options={[
                            {
                              value: "bar",
                              label: isZh ? "柱状图" : "Bars",
                              icon: <BarChart3 size={12} />,
                            },
                            {
                              value: "area",
                              label: isZh ? "面积曲线" : "Area",
                              icon: <TrendingUp size={12} />,
                            },
                          ]}
                        />
                      </ToneCardHeader>
                      <ToneCardContent>
                        <ToneTransitionPanel
                          activeKey={chartMode}
                          direction={chartMode === "area" ? 1 : -1}
                        >
                          {chartMode === "bar" ? (
                            <div className="pt-2">
                              <ToneBarChart
                                labels={dash.bars.map((b) => b.label)}
                                series={[
                                  {
                                    id: "revenue",
                                    label: isZh ? "当期营收" : "Revenue",
                                    data: dash.bars.map((b) => b.value),
                                    colorVar: "var(--tone-chart-1)",
                                  },
                                ]}
                                height={216}
                                showLegend={false}
                                valueFormatter={(v) => `¥${v.toLocaleString("en-US")}`}
                                locale={locale}
                              />
                            </div>
                          ) : (
                            <div className="pt-2">
                              <ToneLineAreaChart
                                labels={dash.bars.map((b) => b.label)}
                                series={[
                                  {
                                    id: "revenue",
                                    label: isZh ? "当期营收" : "Revenue",
                                    data: dash.bars.map((b) => b.value),
                                    colorVar: "var(--tone-chart-1)",
                                    area: true,
                                  },
                                  {
                                    id: "baseline",
                                    label: isZh ? "基准目标" : "Baseline",
                                    data: dash.bars.map((b) => Math.round(b.value * 0.82)),
                                    colorVar: "var(--tone-chart-4)",
                                    dashed: true,
                                  },
                                ]}
                                height={216}
                                valueFormatter={(v) => `¥${v.toLocaleString("en-US")}`}
                              />
                            </div>
                          )}
                        </ToneTransitionPanel>
                      </ToneCardContent>
                    </ToneCard>
                  </ToneRevealItem>

                  {/* Right 3 Cols: Recent Activity Feed (single calm card reveal, zero nested tail lag) */}
                  <ToneRevealItem delay={0.14} className="@4xl:col-span-3">
                    <ToneCard className="h-full">
                      <ToneCardHeader className="items-center">
                        <ToneCardTitle>{isZh ? "近期动态" : "Recent Activity"}</ToneCardTitle>
                        <ToneBadge tone="secondary" className="tone-tabular">
                          {RECENT_ACTIVITY.length}
                        </ToneBadge>
                      </ToneCardHeader>
                      <ToneCardContent className="divide-y divide-[var(--tone-border-subtle)] pt-0">
                        {RECENT_ACTIVITY.map((entry) => (
                          <div
                            key={entry.id}
                            className="flex items-center justify-between gap-3 first:pt-1 last:pb-0"
                          >
                            <div
                              style={{ paddingBlock: "var(--tone-row-py)" }}
                              className="flex w-full items-center justify-between gap-3"
                            >
                              <div className="flex min-w-0 items-center gap-2.5">
                                <ToneAvatar
                                  name={isZh ? entry.name : entry.nameEn}
                                  size="sm"
                                  status={entry.status}
                                />
                                <div className="min-w-0">
                                  <div
                                    style={{ fontSize: "var(--tone-text-caption)" }}
                                    className="truncate font-medium text-[var(--tone-ink)]"
                                  >
                                    {isZh ? entry.name : entry.nameEn}
                                  </div>
                                  <div
                                    style={{ fontSize: "var(--tone-text-sm)" }}
                                    className="truncate text-[var(--tone-ink-muted)]"
                                  >
                                    {entry.project}
                                  </div>
                                </div>
                              </div>
                              <span
                                style={{ fontSize: "var(--tone-text-caption)" }}
                                className="tone-tabular shrink-0 font-semibold text-[var(--tone-ink)]"
                              >
                                {entry.value}
                              </span>
                            </div>
                          </div>
                        ))}
                      </ToneCardContent>
                    </ToneCard>
                  </ToneRevealItem>
                </section>
              </div>
            )}

            {activeView === "tasks" && (
              /* Dedicated Spacious Full-Width Task DataTable View (Tab 2) */
              <section className="space-y-3">
                {activeNav === "review" && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2">
                    <span
                      style={{ fontSize: "var(--tone-text-caption)" }}
                      className="text-[var(--tone-ink-secondary)]"
                    >
                      {isZh ? "仅看评审中" : "In Review only"}
                    </span>
                    <ToneButton variant="ghost" size="sm" onClick={() => handleSelectNav("tasks")}>
                      {isZh ? "查看全部" : "Show all"}
                    </ToneButton>
                  </div>
                )}
                <ToneDataTable<WorkspaceTask>
                  data={visibleTasks}
                  columns={columns}
                  getRowId={(r) => r.id}
                  searchKeys={["id", "titleZh", "titleEn", "project", "owner"]}
                  searchPlaceholder={
                    isZh ? "按编号、任务或项目筛选..." : "Filter by ID, task or project..."
                  }
                  facets={facets}
                  selectable
                  mobileView="cards"
                  forceMobileView={isMobileViewport}
                  pageSize={8}
                  locale={locale}
                  className="[&_input]:rounded-[var(--tone-radius-md)]"
                  onRowClick={(row) => setActiveSheetId(row.id)}
                  bulkActions={renderBulkActions}
                />
              </section>
            )}

            {activeView === "dataset" && (
              <section className="space-y-3">
                <ToneVirtualDataGrid<TelemetryRow>
                  data={VIRTUAL_TELEMETRY_ROWS}
                  columns={virtualColumns}
                  getRowId={(r) => r.id}
                  height={440}
                  rowHeight={40}
                  initialPinning={{ left: ["id"] }}
                  className="[&_input]:rounded-[var(--tone-radius-md)]"
                  searchPlaceholder={
                    isZh
                      ? "在 2,000 条边缘请求日志中即时检索..."
                      : "Search 2,000 virtualized edge telemetry rows..."
                  }
                  onRowClick={(row) =>
                    toast({
                      title: `${row.id} · ${row.service} (${row.region}) · ${row.p95Ms}ms`,
                      tone: row.status.startsWith("2") ? "neutral" : "warning",
                    })
                  }
                  locale={locale}
                />
              </section>
            )}

            {activeView === "nodes" && (
              /* Edge Nodes View: Charts + Responsive Edge Node DataTable (Cards on 390px) */
              <section className="space-y-4">
                <div className="grid grid-cols-1 gap-4 @4xl:grid-cols-12">
                  <ToneCard className="@4xl:col-span-7">
                    <ToneCardHeader className="items-center">
                      <ToneCardTitle>
                        {isZh ? "24h 边缘节点延迟" : "24h Edge Latency"}
                      </ToneCardTitle>
                      <ToneBadge variant="plain" dot tone="success">
                        SLO 99.98%
                      </ToneBadge>
                    </ToneCardHeader>
                    <ToneCardContent>
                      <ToneLineAreaChart
                        labels={EDGE_LATENCY_LABELS}
                        series={[
                          {
                            id: "primary",
                            label: isZh ? "主集群" : "Primary",
                            data: EDGE_P95_PRIMARY,
                            colorVar: "var(--tone-chart-1)",
                            area: true,
                          },
                          {
                            id: "backup",
                            label: isZh ? "备援链路" : "Fallback",
                            data: EDGE_P95_BACKUP,
                            colorVar: "var(--tone-chart-4)",
                            dashed: true,
                          },
                        ]}
                        height={196}
                        valueFormatter={(v) => `${v}ms`}
                      />
                    </ToneCardContent>
                  </ToneCard>

                  <ToneCard className="@4xl:col-span-5">
                    <ToneCardHeader className="items-center">
                      <ToneCardTitle>{isZh ? "8 周发布热力" : "8-Week Deploys"}</ToneCardTitle>
                      <span
                        style={{ fontSize: "var(--tone-text-sm)" }}
                        className="tone-tabular text-[var(--tone-ink-faint)]"
                      >
                        56d
                      </span>
                    </ToneCardHeader>
                    <ToneCardContent>
                      <ToneHeatmapGrid
                        data={EDGE_HEATMAP_DATA}
                        unitLabel={isZh ? "次发布" : "deploys"}
                        locale={locale}
                      />
                    </ToneCardContent>
                  </ToneCard>
                </div>

                <ToneRevealItem viewportTrigger y={14}>
                  <ToneDataTable<EdgeNodeRecord>
                    data={EDGE_NODES}
                    columns={edgeNodeColumns}
                    getRowId={(n) => n.code}
                    searchKeys={["code", "cityZh", "cityEn", "version"]}
                    searchPlaceholder={isZh ? "搜索节点或版本..." : "Filter nodes..."}
                    mobileView="cards"
                    forceMobileView={isMobileViewport}
                    pageSize={6}
                    locale={locale}
                    className="[&_input]:rounded-[var(--tone-radius-md)]"
                    onRowClick={(node) =>
                      toast({
                        title: `${node.code} · P95 ${node.p95Ms}ms · ${node.rps} rps`,
                        tone: node.status === "healthy" ? "neutral" : "warning",
                      })
                    }
                  />
                </ToneRevealItem>
              </section>
            )}

            {activeView === "audit" && (
              /* Audit Log View: ToneFilterBar + Clean Stream + ToneStatusView Empty Fallback */
              <section className="space-y-4">
                <ToneFilterBar
                  fields={auditFilterFields}
                  rules={auditRules}
                  onChange={(nextRules) => {
                    setAuditRules(nextRules);
                    setAuditViewId(null);
                  }}
                  savedViews={auditSavedViews}
                  activeViewId={auditViewId}
                  onSelectView={(view) => {
                    setAuditViewId(view?.id ?? null);
                    setAuditRules(view ? [...view.rules] : []);
                  }}
                  className="[&_input]:rounded-[var(--tone-radius-md)]"
                  locale={locale}
                />

                {filteredAudit.length === 0 ? (
                  <ToneStatusView
                    status="empty"
                    title={isZh ? "无匹配记录" : "No matching records"}
                    compact
                    locale={locale}
                    primaryAction={{
                      label: isZh ? "清空筛选" : "Reset filters",
                      onClick: () => {
                        setAuditRules([]);
                        setAuditViewId("all");
                      },
                    }}
                  />
                ) : (
                  <ToneCard className="divide-y divide-[var(--tone-border-subtle)]">
                    {filteredAudit.map((entry) => (
                      <div
                        key={entry.id}
                        style={{
                          paddingBlock: "var(--tone-row-py)",
                          paddingInline: "var(--tone-card-p)",
                        }}
                        className="flex flex-wrap items-center justify-between gap-3"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <ToneAvatar name={isZh ? entry.actor : entry.actorEn} size="xs" />
                          <div className="min-w-0">
                            <div
                              style={{ fontSize: "var(--tone-text-base)" }}
                              className="truncate font-medium text-[var(--tone-ink)]"
                            >
                              {isZh ? entry.actionZh : entry.actionEn}
                            </div>
                            <div
                              style={{ fontSize: "var(--tone-text-sm)" }}
                              className="flex flex-wrap items-center gap-1.5 text-[var(--tone-ink-muted)]"
                            >
                              <span style={{ fontFamily: "var(--tone-font-mono)" }}>
                                {entry.id}
                              </span>
                              <span>·</span>
                              <span>{isZh ? entry.actor : entry.actorEn}</span>
                              <span>·</span>
                              <span style={{ fontFamily: "var(--tone-font-mono)" }}>
                                {entry.target}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="flex shrink-0 items-center gap-2.5">
                          <ToneBadge
                            variant="plain"
                            dot
                            tone={entry.status === "ok" ? "success" : "warning"}
                          >
                            {entry.scope}
                          </ToneBadge>
                          <span
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="tone-tabular text-[var(--tone-ink-faint)]"
                          >
                            {isZh ? entry.timeZh : entry.timeEn}
                          </span>
                        </div>
                      </div>
                    ))}
                  </ToneCard>
                )}
              </section>
            )}

            {activeView === "settings" && (
              /* Workspace Settings View */
              <section className="max-w-3xl space-y-4">
                <ToneSegmentedControl<"config" | "status">
                  size="sm"
                  surface="default"
                  rounded="default"
                  value={wsSubTab}
                  onChange={setWsSubTab}
                  ariaLabel={isZh ? "工作区配置子视图" : "Workspace settings tab"}
                  options={[
                    { value: "config", label: isZh ? "基础配置" : "General" },
                    { value: "status", label: isZh ? "状态页" : "Status" },
                  ]}
                />

                <ToneTransitionPanel
                  activeKey={wsSubTab}
                  direction={wsSubTab === "status" ? 1 : -1}
                >
                  {wsSubTab === "config" ? (
                    <ToneCard className="divide-y divide-[var(--tone-border-subtle)]">
                      <div
                        style={{
                          paddingBlock: "var(--tone-row-py)",
                          paddingInline: "var(--tone-card-p)",
                        }}
                        className="flex flex-wrap items-center justify-between gap-3"
                      >
                        <span
                          style={{ fontSize: "var(--tone-text-base)" }}
                          className="font-medium text-[var(--tone-ink)]"
                        >
                          {isZh ? "工作区名称" : "Workspace Name"}
                        </span>
                        <div className="w-52">
                          <ToneInput
                            value={workspaceName}
                            className="rounded-[var(--tone-radius-md)]"
                            onChange={(e) => setWorkspaceName(e.target.value)}
                          />
                        </div>
                      </div>

                      <div
                        style={{
                          paddingBlock: "var(--tone-row-py)",
                          paddingInline: "var(--tone-card-p)",
                        }}
                        className="flex flex-wrap items-center justify-between gap-3"
                      >
                        <span
                          style={{ fontSize: "var(--tone-text-base)" }}
                          className="font-medium text-[var(--tone-ink)]"
                        >
                          {isZh ? "默认主边缘区域" : "Primary Region"}
                        </span>
                        <div className="w-52">
                          <ToneSelect
                            size="sm"
                            value={wsRegion}
                            onValueChange={setWsRegion}
                            mobileTitle={isZh ? "默认主边缘区域" : "Primary Region"}
                            forceMobileSheet={isMobileViewport}
                            className="[&_button]:rounded-[var(--tone-radius-md)]"
                            options={[
                              { value: "hkg", label: isZh ? "香港 · HKG" : "Hong Kong · HKG" },
                              { value: "sin", label: isZh ? "新加坡 · SIN" : "Singapore · SIN" },
                              { value: "nrt", label: isZh ? "东京 · NRT" : "Tokyo · NRT" },
                            ]}
                          />
                        </div>
                      </div>

                      <div
                        style={{
                          paddingBlock: "var(--tone-row-py)",
                          paddingInline: "var(--tone-card-p)",
                        }}
                        className="flex flex-wrap items-center justify-between gap-3"
                      >
                        <ToneSwitch
                          checked={wsAutoCanary}
                          onCheckedChange={setWsAutoCanary}
                          label={isZh ? "自动 10% 灰度" : "Auto 10% canary"}
                        />
                      </div>

                      <div
                        style={{
                          paddingBlock: "var(--tone-row-py)",
                          paddingInline: "var(--tone-card-p)",
                        }}
                        className="flex flex-wrap items-center justify-between gap-3"
                      >
                        <ToneSwitch
                          checked={wsStrictAudit}
                          onCheckedChange={setWsStrictAudit}
                          label={isZh ? "开启审计留存" : "Audit trail"}
                        />
                        <ToneButton
                          variant="primary"
                          size="sm"
                          onClick={() =>
                            toast({
                              title: isZh ? "工作区配置已保存" : "Workspace settings saved",
                              tone: "success",
                            })
                          }
                        >
                          {isZh ? "保存配置" : "Save changes"}
                        </ToneButton>
                      </div>
                    </ToneCard>
                  ) : (
                    <div className="space-y-3">
                      <ToneSegmentedControl<ToneStatusKind>
                        size="sm"
                        surface="default"
                        rounded="default"
                        value={previewStatusKind}
                        onChange={setPreviewStatusKind}
                        ariaLabel={isZh ? "选择降级状态页" : "Select status view"}
                        options={[
                          { value: "rate-limited", label: "429" },
                          { value: "500", label: "500" },
                          { value: "403", label: "403" },
                          { value: "offline", label: isZh ? "离线" : "Offline" },
                        ]}
                      />
                      <ToneStatusView
                        status={previewStatusKind}
                        traceId="trc_9f84b2e1c0a7"
                        locale={locale}
                        primaryAction={{
                          label: isZh ? "重试连接" : "Retry request",
                          onClick: () =>
                            toast({
                              title: isZh ? "已发起边缘健康探测" : "Edge health probe triggered",
                              tone: "info",
                            }),
                        }}
                        secondaryAction={{
                          label: isZh ? "返回配置" : "Back to config",
                          onClick: () => setWsSubTab("config"),
                        }}
                      />
                    </div>
                  )}
                </ToneTransitionPanel>
              </section>
            )}
          </ToneTransitionPanel>
        </main>

        {/* Mobile Native Floating Overlay Glass Bottom Tab Bar (< @3xl) */}
        <ToneBottomTabBar
          items={mobileTabItems}
          activeId={activeMobileTabId}
          onChange={handleSelectNav}
          position="sticky"
          variant="floating"
          frost={18}
          ariaLabel={isZh ? "移动端主导航" : "Mobile navigation"}
          className="@3xl:hidden"
        />
      </div>

      {/* Task Inspector Sheet (Right on Desktop, Bottom Drag-to-Dismiss on Mobile) */}
      <ToneSheet
        open={Boolean(activeTask)}
        onClose={() => setActiveSheetId(null)}
        side={isMobileViewport ? "bottom" : "right"}
        title={activeTask ? (isZh ? activeTask.titleZh : activeTask.titleEn) : ""}
        subtitle={activeTask ? `${activeTask.id} · ${activeTask.project}` : undefined}
        footer={
          activeTask && (
            <>
              <ToneButton variant="outline" size="sm" onClick={() => setActiveSheetId(null)}>
                {isZh ? "关闭" : "Close"}
              </ToneButton>
              <ToneButton
                variant="primary"
                size="sm"
                onClick={() => updateTaskStatus(activeTask.id, "published")}
              >
                {isZh ? "批准发布" : "Approve & Ship"}
              </ToneButton>
            </>
          )
        }
      >
        {activeTask && (
          <div className="space-y-5">
            <div className="grid grid-cols-3 divide-x divide-[var(--tone-border)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
              <div className="px-3 py-2.5">
                <div className="text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                  {isZh ? "负责人" : "Owner"}
                </div>
                <div className="mt-1 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                  {isZh ? activeTask.owner : activeTask.ownerEn}
                </div>
              </div>
              <div className="px-3 py-2.5">
                <div className="text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                  P95
                </div>
                <div
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="tone-tabular mt-1 text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]"
                >
                  {activeTask.latencyMs}ms
                </div>
              </div>
              <div className="px-3 py-2.5">
                <div className="text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
                  {isZh ? "更新" : "Updated"}
                </div>
                <div className="tone-tabular mt-1 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink)]">
                  {isZh ? activeTask.updatedZh : activeTask.updatedEn}
                </div>
              </div>
            </div>

            <ToneProgress
              value={activeTask.progress}
              label={isZh ? "交付进度" : "Completion"}
              showValue
              tone={activeTask.status === "blocked" ? "danger" : "primary"}
            />

            <div className="space-y-2">
              <div className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "状态切换" : "Status"}
              </div>
              <ToneSelect
                value={activeTask.status}
                onValueChange={(v) => updateTaskStatus(activeTask.id, v as TaskStatus)}
                className="[&_button]:rounded-[var(--tone-radius-md)]"
                options={[
                  { value: "published", label: statusLabel("published") },
                  { value: "review", label: statusLabel("review") },
                  { value: "in_progress", label: statusLabel("in_progress") },
                  { value: "blocked", label: statusLabel("blocked") },
                ]}
              />
            </div>

            <div className="space-y-2">
              <div className="text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "分支命令" : "Branch"}
              </div>
              <ToneCopyButton
                value={`git checkout ${activeTask.branch}`}
                label={`git checkout ${activeTask.branch}`}
                copiedLabel={isZh ? "已复制" : "Copied"}
                variant="outline"
                size="sm"
                className="w-full justify-between"
                onCopied={() =>
                  toast({
                    title: isZh ? "分支命令已复制" : "Branch command copied",
                    tone: "success",
                  })
                }
              />
            </div>
          </div>
        )}
      </ToneSheet>

      {/* New Task Dialog */}
      <ToneDialog
        open={newTaskOpen}
        onClose={() => setNewTaskOpen(false)}
        title={isZh ? "新建发布任务" : "New Release Task"}
        footer={
          <>
            <ToneButton variant="outline" size="sm" onClick={() => setNewTaskOpen(false)}>
              {isZh ? "取消" : "Cancel"}
            </ToneButton>
            <ToneButton variant="primary" size="sm" type="submit" form="tone-new-task-form">
              {isZh ? "创建" : "Create"}
            </ToneButton>
          </>
        }
      >
        <form id="tone-new-task-form" onSubmit={handleCreateTask} className="space-y-3.5">
          <div className="space-y-1.5">
            <label
              htmlFor="tone-new-title"
              className="block text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)]"
            >
              {isZh ? "任务标题" : "Title"}
            </label>
            <ToneInput
              id="tone-new-title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="rounded-[var(--tone-radius-md)]"
              placeholder={isZh ? "例如：优化边缘缓存命中率" : "e.g. Improve edge cache hit ratio"}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label
                htmlFor="tone-new-project"
                className="block text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)]"
              >
                {isZh ? "所属项目" : "Project"}
              </label>
              <ToneInput
                id="tone-new-project"
                value={newProject}
                className="rounded-[var(--tone-radius-md)]"
                onChange={(e) => setNewProject(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <span className="block text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "产品线" : "Pillar"}
              </span>
              <ToneSelect
                value={newPillar}
                onValueChange={(v) => setNewPillar(v as ProductPillar)}
                className="[&_button]:rounded-[var(--tone-radius-md)]"
                options={[
                  { value: "infra", label: pillarLabel("infra") },
                  { value: "ai", label: pillarLabel("ai") },
                  { value: "b2b", label: pillarLabel("b2b") },
                  { value: "editorial", label: pillarLabel("editorial") },
                ]}
              />
            </div>
          </div>
        </form>
      </ToneDialog>

      {/* Destructive Bulk Delete Confirmation */}
      <ToneConfirmDialog
        open={Boolean(pendingDelete)}
        onClose={() => setPendingDelete(null)}
        onConfirm={confirmBulkDelete}
        title={isZh ? "确认删除所选任务？" : "Delete selected tasks?"}
        message={
          pendingDelete
            ? isZh
              ? `将移除 ${pendingDelete.ids.length} 条记录，操作后可在通知栏撤销。`
              : `${pendingDelete.ids.length} record(s) will be removed. Undo is available in the toast.`
            : undefined
        }
        confirmLabel={isZh ? "确认删除" : "Delete"}
        destructive
        locale={locale}
      />

      {/* Command Palette */}
      <ToneCommandDialog
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        items={commandItems}
        locale={locale}
        triggerSource={cmdSource}
      />
    </div>
  );
}

export default function ToneWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  return (
    <div className="min-h-full w-full">
      <ToneLocaleProvider locale={locale}>
        <ToneMotionRoot>
          <ToneTooltipProvider>
            <ToneToaster position="bottom-right">
              <div className="min-h-full">
                <WorkspaceContent locale={locale} />
              </div>
            </ToneToaster>
          </ToneTooltipProvider>
        </ToneMotionRoot>
      </ToneLocaleProvider>
    </div>
  );
}
