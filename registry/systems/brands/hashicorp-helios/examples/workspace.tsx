import {
  AlertTriangle,
  CheckCircle2,
  GitBranch,
  KeyRound,
  Layers,
  Lock,
  Menu,
  Network,
  Package,
  Play,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Unlock,
} from "lucide-react";
import * as React from "react";
import {
  HeliosPrismMark,
  HlsAlert,
  HlsBadge,
  HlsBadgeCount,
  HlsButton,
  HlsCard,
  HlsIcon,
  HlsPageHeader,
  type HlsBadgeTone,
} from "../primitives";

type RunState = "applied" | "drifted" | "locked" | "policy_hold";
type NavSection = "workspaces" | "runs" | "modules" | "policies" | "variables";

interface DriftAttr {
  resource: string;
  attribute: string;
  expected: string;
  live: string;
}

interface WorkspaceItem {
  id: string;
  name: string;
  project: string;
  product: "terraform" | "vault" | "consul" | "nomad" | "packer";
  productLabel: string;
  tfVersion: string;
  branch: string;
  commit: string;
  state: RunState;
  locked: boolean;
  lockedBy?: string;
  resources: number;
  serial: number;
  runId: string;
  updated: string;
  diffCounts: string;
  drifts: DriftAttr[];
  summary: { zh: string; en: string };
}

const INITIAL_WORKSPACES: WorkspaceItem[] = [
  {
    id: "ws-eu-vpc",
    name: "prod-eu-core-vpc",
    project: "prod-core-infra",
    product: "terraform",
    productLabel: "Terraform",
    tfVersion: "1.9.8",
    branch: "main",
    commit: "a4f92c1",
    state: "drifted",
    locked: false,
    resources: 184,
    serial: 418,
    runId: "run-8f92c1a",
    updated: "6m ago",
    diffCounts: "+0 ~2 -0",
    drifts: [
      {
        resource: "aws_security_group.ingress_edge",
        attribute: "ingress.0.cidr_blocks",
        expected: '["10.42.0.0/16"]',
        live: '["10.42.0.0/16", "203.0.113.44/32"]',
      },
      {
        resource: "aws_nat_gateway.eu_central_a",
        attribute: "tags.cost_center",
        expected: '"core-net-eu"',
        live: '"manual-hotfix"',
      },
    ],
    summary: {
      zh: "检测到 2 项带外控制台变更：安全组新增临时白名单 IP，建议立即触发对齐 Plan 恢复声明式基线。",
      en: "2 out-of-band console edits detected on edge security group and NAT tags; queue reconciliation plan to restore baseline.",
    },
  },
  {
    id: "ws-vault-pki",
    name: "prod-vault-oidc-pki",
    project: "prod-core-infra",
    product: "vault",
    productLabel: "Vault",
    tfVersion: "1.9.8",
    branch: "main",
    commit: "9e11d04",
    state: "applied",
    locked: false,
    resources: 64,
    serial: 205,
    runId: "run-7c40b2e",
    updated: "22m ago",
    diffCounts: "+1 ~1 -0",
    drifts: [],
    summary: {
      zh: "中间 CA 证书 TTL 收敛至 72h，所有 AWS/GCP OIDC 角色绑定已同步且 18/18 Sentinel 规则通过。",
      en: "Intermediate CA TTL tightened to 72h; all AWS/GCP OIDC roles synced with 18/18 Sentinel checks passing.",
    },
  },
  {
    id: "ws-consul-mesh",
    name: "prod-us-service-mesh",
    project: "prod-core-infra",
    product: "consul",
    productLabel: "Consul",
    tfVersion: "1.9.6",
    branch: "release/v2.4",
    commit: "3b71e9a",
    state: "locked",
    locked: true,
    lockedBy: "lin.chen@acme.io",
    resources: 112,
    serial: 311,
    runId: "run-6a18d9f",
    updated: "34m ago",
    diffCounts: "+0 ~3 -0",
    drifts: [
      {
        resource: "consul_config_entry.checkout_router",
        attribute: "request_timeout",
        expected: '"4500ms"',
        live: '"9000ms"',
      },
    ],
    summary: {
      zh: "状态已手动锁定以配合北美区域流量演练，演练完成后可解锁并执行超时阈值回滚。",
      en: "Workspace manually locked during US traffic failover drill; unlock after verification to revert timeout override.",
    },
  },
  {
    id: "ws-nomad-batch",
    name: "staging-billing-fleet",
    project: "prod-core-infra",
    product: "nomad",
    productLabel: "Nomad",
    tfVersion: "1.9.8",
    branch: "feat/gpu-pool",
    commit: "f209c8b",
    state: "policy_hold",
    locked: false,
    resources: 79,
    serial: 142,
    runId: "run-5e01f3b",
    updated: "51m ago",
    diffCounts: "+3 ~0 -1",
    drifts: [],
    summary: {
      zh: "Sentinel Soft-Mandatory 策略暂挂：新增 GPU 节点池使月度预估费用超基线 +$340，待负责人确认。",
      en: "Held by Sentinel Soft-Mandatory check: GPU node pool exceeds monthly cost threshold by +$340.",
    },
  },
  {
    id: "ws-packer-gold",
    name: "prod-eks-golden-ami",
    project: "prod-core-infra",
    product: "packer",
    productLabel: "Packer",
    tfVersion: "1.9.8",
    branch: "main",
    commit: "77d3a12",
    state: "applied",
    locked: false,
    resources: 38,
    serial: 94,
    runId: "run-4b88e7a",
    updated: "1h ago",
    diffCounts: "+2 ~0 -0",
    drifts: [],
    summary: {
      zh: "HCP Packer 通道已发布 al2023-cis-v3.2.0 黄金镜像，并完成 3 个区域启动模板滚动更新。",
      en: "Promoted al2023-cis-v3.2.0 across HCP Packer channel and rolled launch templates in 3 regions.",
    },
  },
];

function stateMeta(state: RunState, isZh: boolean): { label: string; tone: HlsBadgeTone } {
  switch (state) {
    case "applied":
      return { label: isZh ? "已应用" : "Applied", tone: "success" };
    case "drifted":
      return { label: isZh ? "检测到漂移" : "Drifted", tone: "warning" };
    case "locked":
      return { label: isZh ? "状态已锁定" : "Locked", tone: "neutral" };
    case "policy_hold":
      return { label: isZh ? "策略暂挂" : "Policy Hold", tone: "critical" };
  }
}

export default function HashiCorpHeliosWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [workspaces, setWorkspaces] = React.useState<WorkspaceItem[]>(INITIAL_WORKSPACES);
  const [activeNav, setActiveNav] = React.useState<NavSection>("workspaces");
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [statusFilter, setStatusFilter] = React.useState<"all" | RunState>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState(INITIAL_WORKSPACES[0].id);
  const [queueingId, setQueueingId] = React.useState<string | null>(null);
  const [activityNotice, setActivityNotice] = React.useState<string | null>(null);

  const filtered = workspaces.filter((ws) => {
    const okStatus = statusFilter === "all" || ws.state === statusFilter;
    const q = query.trim().toLowerCase();
    const okQuery =
      q.length === 0 ||
      ws.name.toLowerCase().includes(q) ||
      ws.runId.toLowerCase().includes(q) ||
      ws.productLabel.toLowerCase().includes(q);
    return okStatus && okQuery;
  });

  const activeWs = filtered.find((w) => w.id === selectedId) ?? filtered[0] ?? null;
  const driftedCount = workspaces.filter((w) => w.state === "drifted").length;
  const lockedCount = workspaces.filter((w) => w.locked).length;

  const toggleLock = (id: string) => {
    setWorkspaces((prev) =>
      prev.map((ws) => {
        if (ws.id !== id) return ws;
        const nextLocked = !ws.locked;
        return {
          ...ws,
          locked: nextLocked,
          lockedBy: nextLocked ? "you@acme.io" : undefined,
          state: nextLocked ? "locked" : ws.drifts.length > 0 ? "drifted" : "applied",
        };
      })
    );
    setActivityNotice(
      isZh
        ? "远程状态锁已更新并记录审计日志。"
        : "Remote state lock updated and logged to audit trail."
    );
  };

  const queueReconciliation = (ws: WorkspaceItem) => {
    if (ws.locked) return;
    setQueueingId(ws.id);
    window.setTimeout(() => {
      setQueueingId(null);
      setWorkspaces((prev) =>
        prev.map((item) =>
          item.id === ws.id
            ? {
                ...item,
                state: "applied",
                drifts: [],
                serial: item.serial + 1,
                updated: "just now",
                diffCounts: "+0 ~0 -0",
                summary: {
                  zh: "对齐计划已执行完成，远程状态与云端真实拓扑完全一致。",
                  en: "Reconciliation plan applied; remote state matches live cloud topology.",
                },
              }
            : item
        )
      );
      setActivityNotice(
        isZh
          ? `工作区 ${ws.name} 对齐计划已完成，状态版本升至 #${ws.serial + 1}。`
          : `Reconciliation applied on ${ws.name}; state serial incremented to #${ws.serial + 1}.`
      );
    }, 520);
  };

  const navItems: {
    id: NavSection;
    label: { zh: string; en: string };
    count?: number;
    dot: string;
  }[] = [
    {
      id: "workspaces",
      label: { zh: "工作区", en: "Workspaces" },
      count: workspaces.length,
      dot: "--hls-prod-terraform",
    },
    { id: "runs", label: { zh: "运行队列", en: "Runs" }, count: 19, dot: "--hls-action" },
    {
      id: "modules",
      label: { zh: "私有模块库", en: "Registry" },
      count: 42,
      dot: "--hls-prod-packer",
    },
    {
      id: "policies",
      label: { zh: "Sentinel 策略集", en: "Policy Sets" },
      count: 8,
      dot: "--hls-prod-vault",
    },
    {
      id: "variables",
      label: { zh: "变量集与 OIDC", en: "Variable Sets" },
      count: 14,
      dot: "--hls-prod-consul",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--hls-bg)",
        color: "var(--hls-ink)",
        fontFamily: "var(--hls-font-sans)",
      }}
      className="flex min-h-full w-full flex-col overflow-x-hidden"
    >
      {/* Stark #000000 HCP AppFrame Top Utility Bar */}
      <header
        style={{
          backgroundColor: "var(--hls-chrome-bg)",
          color: "var(--hls-chrome-ink)",
          borderColor: "var(--hls-chrome-border)",
        }}
        className="flex items-center justify-between gap-3 border-b px-4 py-2.5"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            aria-label="Toggle navigation"
            style={{
              backgroundColor: "var(--hls-chrome-surface)",
              borderColor: "var(--hls-chrome-border)",
              borderRadius: "var(--hls-radius-sm)",
            }}
            className="hls-focus-ring inline-flex h-7 w-7 cursor-pointer items-center justify-center border text-[#ffffff] lg:hidden"
          >
            <HlsIcon icon={Menu} size="sm" />
          </button>
          <HeliosPrismMark className="h-6 w-6" inverted />
          <div
            style={{ fontFamily: "var(--hls-font-mono)" }}
            className="flex min-w-0 items-center gap-1.5 text-xs"
          >
            <span className="font-semibold text-[#ffffff]">HCP</span>
            <span style={{ color: "var(--hls-chrome-muted)" }}>/</span>
            <span className="hidden truncate text-[#a8b0be] sm:inline">acme-platform</span>
            <span className="hidden text-[#a8b0be] sm:inline">/</span>
            <span className="truncate font-semibold text-[#ffffff]">prod-core-infra</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span
            style={{
              backgroundColor: "var(--hls-chrome-surface)",
              borderColor: "var(--hls-chrome-border)",
              color: "var(--hls-chrome-muted)",
              fontFamily: "var(--hls-font-mono)",
            }}
            className="hidden items-center gap-1.5 rounded-[4px] border px-2 py-1 text-[10px] sm:inline-flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#06d092]" />
            <span>Runner Pool: eu-central-1</span>
          </span>
          <span
            style={{
              backgroundColor: "var(--hls-prod-terraform)",
              color: "var(--hls-ink-on-terraform)",
              borderRadius: "var(--hls-radius-sm)",
              fontFamily: "var(--hls-font-mono)",
            }}
            className="px-2 py-1 text-[10px] font-bold"
          >
            TF v1.9.8
          </span>
        </div>
      </header>

      {/* AppFrame Body: Left Dark Product Rail + Main Content Canvas */}
      <div className="flex flex-1 flex-col lg:flex-row">
        {/* Left HCP Navigation Sidebar */}
        <aside
          style={{
            backgroundColor: "var(--hls-sidebar-bg)",
            color: "var(--hls-sidebar-ink)",
            borderColor: "var(--hls-sidebar-border)",
          }}
          className={`${sidebarOpen ? "block" : "hidden"} shrink-0 border-b p-3 lg:block lg:w-56 lg:border-r lg:border-b-0`}
        >
          <div
            style={{ color: "var(--hls-sidebar-muted)", fontFamily: "var(--hls-font-mono)" }}
            className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-[0.1em]"
          >
            HCP Terraform
          </div>
          <nav aria-label="Workspace navigation" className="space-y-1">
            {navItems.map((item) => {
              const selected = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveNav(item.id);
                    setSidebarOpen(false);
                  }}
                  style={{
                    backgroundColor: selected ? "var(--hls-sidebar-active)" : "transparent",
                    color: selected ? "var(--hls-sidebar-ink)" : "var(--hls-sidebar-muted)",
                    borderRadius: "var(--hls-radius-sm)",
                  }}
                  className="hls-btn-motion hls-focus-ring flex w-full cursor-pointer items-center justify-between px-2.5 py-2 text-left text-xs font-medium"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <span
                      style={{ backgroundColor: `var(${item.dot})` }}
                      className="h-1.5 w-1.5 shrink-0 rounded-full"
                    />
                    <span className="truncate">{item.label[isZh ? "zh" : "en"]}</span>
                  </span>
                  {item.count !== undefined && (
                    <span
                      style={{ fontFamily: "var(--hls-font-mono)" }}
                      className="hls-tabular text-[10px] opacity-80"
                    >
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div
            style={{ borderColor: "var(--hls-sidebar-border)" }}
            className="mt-4 space-y-2 border-t pt-4"
          >
            <div
              style={{ color: "var(--hls-sidebar-muted)", fontFamily: "var(--hls-font-mono)" }}
              className="px-2 text-[10px] font-semibold uppercase tracking-[0.1em]"
            >
              {isZh ? "联动 HCP 服务" : "Connected HCP"}
            </div>
            {[
              { name: "HCP Vault", icon: KeyRound, color: "--hls-prod-vault", status: "Active" },
              { name: "HCP Consul", icon: Network, color: "--hls-prod-consul", status: "Synced" },
              { name: "HCP Packer", icon: Package, color: "--hls-prod-packer", status: "24 ch" },
            ].map((svc) => (
              <div
                key={svc.name}
                className="flex items-center justify-between px-2 py-1 text-[11px]"
              >
                <span className="inline-flex items-center gap-1.5 text-[#c2cad8]">
                  <span style={{ color: `var(${svc.color})` }}>
                    <HlsIcon icon={svc.icon} size="xs" />
                  </span>
                  <span>{svc.name}</span>
                </span>
                <span
                  style={{ color: "var(--hls-sidebar-muted)", fontFamily: "var(--hls-font-mono)" }}
                  className="text-[10px]"
                >
                  {svc.status}
                </span>
              </div>
            ))}
          </div>

          <div
            style={{ borderColor: "var(--hls-sidebar-border)", color: "var(--hls-sidebar-muted)" }}
            className="mt-4 flex items-center gap-2 border-t px-2 pt-3 text-[11px]"
          >
            <HlsIcon icon={Settings} size="xs" />
            <span>{isZh ? "项目设置与 RBAC" : "Project Settings"}</span>
          </div>
        </aside>

        {/* Main Workspace & Drift Detection Area */}
        <main className="min-w-0 flex-1 space-y-4 px-4 py-5 sm:px-6">
          <HlsPageHeader
            breadcrumbs={["acme-platform", "prod-core-infra", "Workspaces"]}
            title={
              <h1
                style={{ fontFamily: "var(--hls-font-display)" }}
                className="text-xl font-bold tracking-[-0.025em] sm:text-2xl"
              >
                {isZh ? "Terraform 工作区与漂移巡检台" : "Terraform Workspaces & Drift Console"}
              </h1>
            }
            subtitle={
              isZh
                ? "集中监控远程状态锁、Sentinel 策略门禁与云端带外配置漂移，支持一键触发对齐计划。"
                : "Monitor remote state locks, Sentinel policy holds, and continuous cloud drift with one-click reconciliation."
            }
            badge={<HlsBadgeCount count={workspaces.length} tone="action" />}
            actions={
              <HlsButton
                variant="primary"
                size="sm"
                onClick={() => {
                  if (activeWs && !activeWs.locked) queueReconciliation(activeWs);
                }}
                disabled={!activeWs || activeWs.locked}
                loading={Boolean(activeWs && queueingId === activeWs.id)}
              >
                <HlsIcon icon={Play} size="xs" />
                <span>{isZh ? "执行选中对齐" : "Queue Run"}</span>
              </HlsButton>
            }
          />

          {/* Compact Telemetry KPI Strip */}
          <div className="hls-tabular grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              {
                label: isZh ? "受管资源总数" : "Managed Resources",
                value: workspaces.reduce((sum, w) => sum + w.resources, 0).toLocaleString(),
                tone: "terraform" as const,
                tag: "STATE",
              },
              {
                label: isZh ? "待修复漂移" : "Drifted Workspaces",
                value: String(driftedCount),
                tone: driftedCount > 0 ? ("warning" as const) : ("success" as const),
                tag: driftedCount > 0 ? "ACTION" : "CLEAN",
              },
              {
                label: isZh ? "远程状态锁" : "Locked States",
                value: String(lockedCount),
                tone: "neutral" as const,
                tag: "LOCK",
              },
              {
                label: isZh ? "Sentinel 覆盖率" : "Sentinel Enforced",
                value: "100%",
                tone: "success" as const,
                tag: "POLICY",
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                style={{
                  backgroundColor: "var(--hls-surface)",
                  borderColor: "var(--hls-border)",
                  borderRadius: "var(--hls-radius-md)",
                  boxShadow: "var(--hls-shadow-low)",
                }}
                className="flex items-center justify-between gap-2 border p-3"
              >
                <div className="min-w-0">
                  <div style={{ color: "var(--hls-ink-muted)" }} className="truncate text-[11px]">
                    {kpi.label}
                  </div>
                  <div
                    style={{ fontFamily: "var(--hls-font-mono)" }}
                    className="mt-0.5 text-lg font-bold"
                  >
                    {kpi.value}
                  </div>
                </div>
                <HlsBadge tone={kpi.tone}>{kpi.tag}</HlsBadge>
              </div>
            ))}
          </div>

          {activityNotice && (
            <HlsAlert tone="action" title={isZh ? "控制台事件更新" : "Console Event"}>
              {activityNotice}
            </HlsAlert>
          )}

          {/* Filter Toolbar */}
          <div
            style={{
              backgroundColor: "var(--hls-surface)",
              borderColor: "var(--hls-border)",
              borderRadius: "var(--hls-radius-md)",
            }}
            className="flex flex-col justify-between gap-3 border p-3 md:flex-row md:items-center"
          >
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", label: isZh ? "全部" : "All", tone: "neutral" },
                  { id: "drifted", label: isZh ? "漂移" : "Drifted", tone: "warning" },
                  { id: "applied", label: isZh ? "已应用" : "Applied", tone: "success" },
                  { id: "locked", label: isZh ? "已锁定" : "Locked", tone: "neutral" },
                  { id: "policy_hold", label: isZh ? "策略暂挂" : "Policy Hold", tone: "critical" },
                ] as const
              ).map((tab) => (
                <HlsBadge
                  key={tab.id}
                  tone={tab.tone}
                  dot={tab.id !== "all"}
                  interactive
                  selected={statusFilter === tab.id}
                  onClick={() => setStatusFilter(tab.id)}
                >
                  {tab.label}
                </HlsBadge>
              ))}
            </div>

            <div
              style={{
                backgroundColor: "var(--hls-surface)",
                borderColor: "var(--hls-border-strong)",
                borderRadius: "var(--hls-radius-md)",
              }}
              className="hls-input-shell flex h-8 w-full min-w-0 items-center gap-2 border px-2.5 md:w-64"
            >
              <span style={{ color: "var(--hls-ink-muted)" }}>
                <HlsIcon icon={Search} size="xs" />
              </span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isZh ? "按工作区名或 run ID 筛选…" : "Filter by workspace or run ID…"}
                aria-label={isZh ? "筛选工作区" : "Filter workspaces"}
                style={{ color: "var(--hls-ink)" }}
                className="w-full min-w-0 bg-transparent text-xs outline-none"
              />
            </div>
          </div>

          {/* Workspace Run Table + Live Drift Diff Drawer */}
          <div className="grid items-start gap-4 xl:grid-cols-12">
            <HlsCard
              title={isZh ? "项目工作区运行列表" : "Project Workspaces"}
              right={<HlsBadgeCount count={filtered.length} tone="action" />}
              className="xl:col-span-7"
              bodyClassName="p-0"
            >
              {filtered.length === 0 ? (
                <div className="space-y-3 p-5">
                  <HlsAlert
                    tone="warning"
                    title={isZh ? "当前筛选无匹配工作区" : "No Workspaces Found"}
                  >
                    {isZh
                      ? "未找到符合当前搜索词或状态条件的工作区。"
                      : "No Terraform workspaces match the active search query or status tab."}
                  </HlsAlert>
                  <HlsButton
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setQuery("");
                      setStatusFilter("all");
                    }}
                  >
                    <HlsIcon icon={RefreshCw} size="xs" />
                    <span>{isZh ? "查看全部工作区" : "Show All Workspaces"}</span>
                  </HlsButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--hls-surface-subtle)",
                          borderColor: "var(--hls-divider)",
                          color: "var(--hls-ink-muted)",
                        }}
                        className="border-b text-[10px] font-semibold uppercase tracking-wider"
                      >
                        <th className="px-3.5 py-2.5">{isZh ? "工作区" : "Workspace"}</th>
                        <th className="px-3.5 py-2.5">{isZh ? "状态" : "Run Status"}</th>
                        <th className="px-3.5 py-2.5">{isZh ? "资源 / 锁" : "Resources"}</th>
                        <th className="px-3.5 py-2.5 text-right">
                          {isZh ? "最近提交" : "Latest Run"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((ws) => {
                        const selected = activeWs?.id === ws.id;
                        const st = stateMeta(ws.state, isZh);
                        return (
                          <tr
                            key={ws.id}
                            onClick={() => setSelectedId(ws.id)}
                            style={{
                              backgroundColor: selected ? "var(--hls-action-soft)" : "transparent",
                              borderColor: "var(--hls-divider)",
                            }}
                            className="hls-btn-motion cursor-pointer border-b last:border-b-0"
                          >
                            <td className="px-3.5 py-2.5">
                              <div className="flex items-center gap-1.5">
                                <span
                                  style={{ fontFamily: "var(--hls-font-mono)" }}
                                  className="font-semibold"
                                >
                                  {ws.name}
                                </span>
                                {ws.locked && (
                                  <span style={{ color: "var(--hls-ink-muted)" }} title="Locked">
                                    <HlsIcon icon={Lock} size="xs" />
                                  </span>
                                )}
                              </div>
                              <div className="mt-1 flex items-center gap-1.5">
                                <HlsBadge tone={ws.product}>{ws.productLabel}</HlsBadge>
                                <span
                                  style={{
                                    color: "var(--hls-ink-muted)",
                                    fontFamily: "var(--hls-font-mono)",
                                  }}
                                  className="inline-flex items-center gap-1 text-[10px]"
                                >
                                  <HlsIcon icon={GitBranch} size="xs" />
                                  <span>{ws.branch}</span>
                                </span>
                              </div>
                            </td>
                            <td className="whitespace-nowrap px-3.5 py-2.5">
                              <HlsBadge tone={st.tone} dot>
                                {st.label}
                              </HlsBadge>
                            </td>
                            <td
                              style={{ fontFamily: "var(--hls-font-mono)" }}
                              className="hls-tabular whitespace-nowrap px-3.5 py-2.5"
                            >
                              <div>{ws.resources} res</div>
                              <div
                                style={{ color: "var(--hls-ink-muted)" }}
                                className="text-[10px]"
                              >
                                #{ws.serial} · {ws.diffCounts}
                              </div>
                            </td>
                            <td className="whitespace-nowrap px-3.5 py-2.5 text-right">
                              <div style={{ fontFamily: "var(--hls-font-mono)" }}>{ws.runId}</div>
                              <div
                                style={{ color: "var(--hls-ink-muted)" }}
                                className="text-[10px]"
                              >
                                {ws.commit} · {ws.updated}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </HlsCard>

            {/* Interactive Drift Diff & State Lock Drawer */}
            <HlsCard
              title={isZh ? "状态锁与漂移差异抽屉" : "State Lock & Drift Inspector"}
              right={
                activeWs ? (
                  <HlsBadge tone={activeWs.product} solid>
                    {activeWs.productLabel}
                  </HlsBadge>
                ) : undefined
              }
              elevated
              className="xl:col-span-5"
              bodyClassName="space-y-3.5 p-4"
            >
              {activeWs ? (
                <>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div
                        style={{ fontFamily: "var(--hls-font-mono)" }}
                        className="truncate text-sm font-bold"
                      >
                        {activeWs.name}
                      </div>
                      <div
                        style={{
                          color: "var(--hls-ink-muted)",
                          fontFamily: "var(--hls-font-mono)",
                        }}
                        className="mt-0.5 text-[11px]"
                      >
                        State #{activeWs.serial} · Terraform {activeWs.tfVersion} ·{" "}
                        {activeWs.commit}
                      </div>
                    </div>
                    <HlsBadge tone={stateMeta(activeWs.state, isZh).tone} dot>
                      {stateMeta(activeWs.state, isZh).label}
                    </HlsBadge>
                  </div>

                  <HlsAlert
                    tone={
                      activeWs.state === "applied"
                        ? "success"
                        : activeWs.state === "drifted"
                          ? "warning"
                          : activeWs.state === "policy_hold"
                            ? "critical"
                            : "action"
                    }
                    title={
                      activeWs.locked
                        ? isZh
                          ? `远程状态锁持有人：${activeWs.lockedBy}`
                          : `State Locked by ${activeWs.lockedBy}`
                        : isZh
                          ? "工作区状态评估"
                          : "Workspace Assessment"
                    }
                  >
                    {activeWs.summary[isZh ? "zh" : "en"]}
                  </HlsAlert>

                  {/* Live Attribute Drift Diff Block */}
                  {activeWs.drifts.length > 0 ? (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="inline-flex items-center gap-1.5">
                          <HlsIcon icon={AlertTriangle} size="xs" />
                          <span>{isZh ? "带外属性漂移 Diff" : "Out-of-Band Attribute Drift"}</span>
                        </span>
                        <HlsBadgeCount count={activeWs.drifts.length} tone="critical" />
                      </div>
                      {activeWs.drifts.map((d) => (
                        <div
                          key={`${d.resource}-${d.attribute}`}
                          style={{
                            backgroundColor: "var(--hls-surface-code)",
                            borderColor: "var(--hls-border)",
                            borderRadius: "var(--hls-radius-md)",
                            fontFamily: "var(--hls-font-mono)",
                          }}
                          className="space-y-1 overflow-x-auto border p-2.5 text-[11px]"
                        >
                          <div className="font-semibold">{d.resource}</div>
                          <div style={{ color: "var(--hls-ink-muted)" }}>{d.attribute}</div>
                          <div style={{ color: "var(--hls-critical-ink)" }}>
                            - expected: {d.expected}
                          </div>
                          <div style={{ color: "var(--hls-warning-ink)" }}>
                            + live_cloud: {d.live}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div
                      style={{
                        backgroundColor: "var(--hls-surface-code)",
                        borderColor: "var(--hls-border)",
                        borderRadius: "var(--hls-radius-md)",
                      }}
                      className="flex items-center gap-2 border p-3 text-xs"
                    >
                      <span style={{ color: "var(--hls-success-ink)" }}>
                        <HlsIcon icon={CheckCircle2} size="sm" />
                      </span>
                      <span style={{ color: "var(--hls-ink-secondary)" }}>
                        {isZh
                          ? "当前云端真实资源与远程状态文件 100% 对齐，零属性漂移。"
                          : "Live cloud resources match remote Terraform state with zero attribute drift."}
                      </span>
                    </div>
                  )}

                  <div
                    style={{ borderColor: "var(--hls-divider)" }}
                    className="flex flex-wrap items-center gap-2 border-t pt-3"
                  >
                    <HlsButton
                      variant="primary"
                      size="sm"
                      disabled={activeWs.locked}
                      loading={queueingId === activeWs.id}
                      onClick={() => queueReconciliation(activeWs)}
                    >
                      <HlsIcon icon={ShieldCheck} size="xs" />
                      <span>
                        {activeWs.drifts.length > 0
                          ? isZh
                            ? "执行漂移对齐 Plan"
                            : "Reconcile Drift"
                          : isZh
                            ? "触发新 Plan"
                            : "Start Plan"}
                      </span>
                    </HlsButton>
                    <HlsButton
                      variant="secondary"
                      size="sm"
                      onClick={() => toggleLock(activeWs.id)}
                    >
                      <HlsIcon icon={activeWs.locked ? Unlock : Lock} size="xs" />
                      <span>
                        {activeWs.locked
                          ? isZh
                            ? "解除状态锁"
                            : "Unlock State"
                          : isZh
                            ? "锁定状态"
                            : "Lock State"}
                      </span>
                    </HlsButton>
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-2 py-4 text-xs">
                  <HlsIcon icon={Layers} size="sm" />
                  <span style={{ color: "var(--hls-ink-muted)" }}>
                    {isZh
                      ? "请选择左侧工作区查看漂移与锁状态。"
                      : "Select a workspace to inspect state and drift."}
                  </span>
                </div>
              )}
            </HlsCard>
          </div>
        </main>
      </div>
    </div>
  );
}
