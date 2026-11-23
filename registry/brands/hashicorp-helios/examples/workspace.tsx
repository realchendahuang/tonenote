import { RotateCcw, Search, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  HlsAlert,
  HlsBadge,
  HlsButton,
  HlsCard,
  HlsIcon,
  StrataPrismMark,
  type HlsBadgeTone,
} from "../primitives";

type ProductFilter = "all" | "iac" | "secrets" | "mesh" | "fleet";
type RunStateFilter = "all" | "applied" | "drift" | "blocked";

interface WorkspaceRow {
  id: string;
  name: string;
  product: Exclude<ProductFilter, "all">;
  productLabel: string;
  env: "prod" | "staging";
  state: Exclude<RunStateFilter, "all">;
  diffSummary: string;
  runId: string;
  updated: string;
  detail: { zh: string; en: string };
}

const WORKSPACES: WorkspaceRow[] = [
  {
    id: "ws-1",
    name: "prod-eu-core-vpc",
    product: "iac",
    productLabel: "StrataPlan",
    env: "prod",
    state: "applied",
    diffSummary: "+4 ~2 -0",
    runId: "run-8f92c1a",
    updated: "4m ago",
    detail: {
      zh: "私有子网与 NAT 网关已同步至版本 v1.9.4，12 项策略检查全数通过。",
      en: "Private subnets and NAT gateways synced to v1.9.4 with 12/12 policy checks passing.",
    },
  },
  {
    id: "ws-2",
    name: "prod-ledger-pki-root",
    product: "secrets",
    productLabel: "KeyKeep",
    env: "prod",
    state: "applied",
    diffSummary: "+0 ~1 -0",
    runId: "run-7c40b2e",
    updated: "19m ago",
    detail: {
      zh: "中间 CA 证书 TTL 调整为 72h，所有工作负载证书已自动平滑续签。",
      en: "Intermediate CA TTL tightened to 72h; workload certificates rotated without interruption.",
    },
  },
  {
    id: "ws-3",
    name: "prod-us-ingress-mesh",
    product: "mesh",
    productLabel: "MeshLink",
    env: "prod",
    state: "drift",
    diffSummary: "+0 ~3 -0",
    runId: "run-6a18d9f",
    updated: "31m ago",
    detail: {
      zh: "检测到带外修改的超时阈值（timeout_ms: 4500 → 9000），建议重新执行对齐计划。",
      en: "Out-of-band upstream timeout drift detected (4500ms -> 9000ms); reconciliation plan ready.",
    },
  },
  {
    id: "ws-4",
    name: "staging-billing-batch",
    product: "fleet",
    productLabel: "RunFleet",
    env: "staging",
    state: "blocked",
    diffSummary: "+1 ~0 -2",
    runId: "run-5e01f3b",
    updated: "48m ago",
    detail: {
      zh: "Hard-Mandatory 策略阻断：计划尝试销毁带有保留标签的队列卷。",
      en: "Hard-Mandatory gate blocked attempt to destroy a queue volume with retain=true.",
    },
  },
  {
    id: "ws-5",
    name: "prod-ap-edge-dns",
    product: "iac",
    productLabel: "StrataPlan",
    env: "prod",
    state: "applied",
    diffSummary: "+2 ~0 -0",
    runId: "run-4b88e7a",
    updated: "1h ago",
    detail: {
      zh: "新增 2 条亚太边缘健康检查记录，TTL 60s 生效。",
      en: "Added 2 APAC edge health-check DNS records with 60s TTL.",
    },
  },
];

function stateTone(state: Exclude<RunStateFilter, "all">): HlsBadgeTone {
  if (state === "applied") return "success";
  if (state === "drift") return "warning";
  return "critical";
}

export default function HashiCorpHeliosWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");
  const [productFilter, setProductFilter] = React.useState<ProductFilter>("all");
  const [stateFilter, setStateFilter] = React.useState<RunStateFilter>("all");
  const [selectedId, setSelectedId] = React.useState(WORKSPACES[0].id);

  const filtered = WORKSPACES.filter((row) => {
    const okProd = productFilter === "all" || row.product === productFilter;
    const okState = stateFilter === "all" || row.state === stateFilter;
    const q = query.trim().toLowerCase();
    const okQuery =
      q.length === 0 ||
      row.name.toLowerCase().includes(q) ||
      row.runId.toLowerCase().includes(q) ||
      row.productLabel.toLowerCase().includes(q);
    return okProd && okState && okQuery;
  });

  const activeRow = filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? null;

  const resetAll = () => {
    setQuery("");
    setProductFilter("all");
    setStateFilter("all");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--hls-bg)",
        color: "var(--hls-ink)",
        fontFamily: "var(--hls-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Filter Bar */}
        <div
          style={{
            backgroundColor: "var(--hls-surface)",
            borderColor: "var(--hls-border)",
            borderRadius: "var(--hls-radius-lg)",
            boxShadow: "var(--hls-shadow-low)",
          }}
          className="space-y-3 border p-3.5"
        >
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-2.5">
              <StrataPrismMark className="h-6 w-6" />
              <h1 className="truncate text-sm font-semibold">
                {isZh ? "基础设施工作区与漂移巡检" : "Infrastructure Workspaces & Drift Console"}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <div
                style={{
                  backgroundColor: "var(--hls-surface)",
                  borderColor: "var(--hls-border-strong)",
                  borderRadius: "var(--hls-radius-md)",
                }}
                className="hls-input-shell flex h-8 min-w-0 flex-1 items-center gap-2 border px-2.5 sm:w-56"
              >
                <span style={{ color: "var(--hls-ink-muted)" }}>
                  <HlsIcon icon={Search} size="sm" />
                </span>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={isZh ? "搜索工作区或 run ID..." : "Filter workspace or run ID..."}
                  aria-label={isZh ? "搜索工作区" : "Filter workspaces"}
                  style={{ color: "var(--hls-ink)" }}
                  className="w-full min-w-0 bg-transparent text-xs outline-none"
                />
              </div>
              <HlsButton variant="secondary" size="sm" onClick={resetAll}>
                <HlsIcon icon={RotateCcw} size="xs" />
                {isZh ? "重置" : "Reset"}
              </HlsButton>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "all", label: isZh ? "全部域" : "All Products", tone: "neutral" },
                { id: "iac", label: "StrataPlan", tone: "iac" },
                { id: "secrets", label: "KeyKeep", tone: "secrets" },
                { id: "mesh", label: "MeshLink", tone: "mesh" },
                { id: "fleet", label: "RunFleet", tone: "fleet" },
              ] as const
            ).map((chip) => (
              <HlsBadge
                key={chip.id}
                tone={chip.tone}
                interactive
                selected={productFilter === chip.id}
                onClick={() => setProductFilter(chip.id)}
              >
                {chip.label}
              </HlsBadge>
            ))}

            <span style={{ color: "var(--hls-border-strong)" }} className="mx-1">
              |
            </span>

            {(
              [
                { id: "all", label: isZh ? "全部状态" : "All States", tone: "neutral" },
                { id: "applied", label: "Applied", tone: "success" },
                { id: "drift", label: "Drift", tone: "warning" },
                { id: "blocked", label: "Blocked", tone: "critical" },
              ] as const
            ).map((st) => (
              <HlsBadge
                key={st.id}
                tone={st.tone}
                dot={st.id !== "all"}
                interactive
                selected={stateFilter === st.id}
                onClick={() => setStateFilter(st.id)}
              >
                {st.label}
              </HlsBadge>
            ))}
          </div>
        </div>

        {/* Workspace Table + Side Detail */}
        <div className="grid gap-4 lg:grid-cols-12">
          <HlsCard
            title={isZh ? "托管工作区列表" : "Managed Workspaces"}
            right={
              <HlsBadge tone="action">
                {filtered.length} / {WORKSPACES.length}
              </HlsBadge>
            }
            className="lg:col-span-8"
            bodyClassName="p-0"
          >
            {filtered.length === 0 ? (
              <div className="space-y-3 p-5">
                <HlsAlert
                  tone="warning"
                  title={isZh ? "没有匹配的工作区" : "No Matching Workspaces"}
                >
                  {isZh
                    ? "当前产品域与策略状态筛选条件未命中任何工作区。"
                    : "No infrastructure workspaces match the active search and filter criteria."}
                </HlsAlert>
                <HlsButton variant="primary" size="sm" onClick={resetAll}>
                  <HlsIcon icon={RotateCcw} size="xs" />
                  {isZh ? "恢复全部工作区" : "Reset All Filters"}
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
                      className="border-b text-[10px] font-semibold tracking-wider uppercase"
                    >
                      <th className="px-3.5 py-2.5">{isZh ? "工作区" : "Workspace"}</th>
                      <th className="px-3.5 py-2.5">{isZh ? "产品域" : "Domain"}</th>
                      <th className="px-3.5 py-2.5">{isZh ? "策略状态" : "State"}</th>
                      <th className="px-3.5 py-2.5">Diff</th>
                      <th className="px-3.5 py-2.5 text-right">
                        {isZh ? "最近运行" : "Latest Run"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((row) => {
                      const sel = activeRow?.id === row.id;
                      return (
                        <tr
                          key={row.id}
                          onClick={() => setSelectedId(row.id)}
                          style={{
                            backgroundColor: sel ? "var(--hls-action-soft)" : "transparent",
                            borderColor: "var(--hls-divider)",
                          }}
                          className="hls-btn-motion cursor-pointer border-b last:border-b-0"
                        >
                          <td className="px-3.5 py-2.5">
                            <div
                              style={{ fontFamily: "var(--hls-font-mono)" }}
                              className="font-semibold"
                            >
                              {row.name}
                            </div>
                            <div style={{ color: "var(--hls-ink-muted)" }} className="text-[10px]">
                              {row.env.toUpperCase()}
                            </div>
                          </td>
                          <td className="whitespace-nowrap px-3.5 py-2.5">
                            <HlsBadge tone={row.product}>{row.productLabel}</HlsBadge>
                          </td>
                          <td className="whitespace-nowrap px-3.5 py-2.5">
                            <HlsBadge tone={stateTone(row.state)} dot>
                              {row.state.toUpperCase()}
                            </HlsBadge>
                          </td>
                          <td
                            style={{ fontFamily: "var(--hls-font-mono)" }}
                            className="hls-tabular whitespace-nowrap px-3.5 py-2.5"
                          >
                            {row.diffSummary}
                          </td>
                          <td className="whitespace-nowrap px-3.5 py-2.5 text-right">
                            <div style={{ fontFamily: "var(--hls-font-mono)" }}>{row.runId}</div>
                            <div style={{ color: "var(--hls-ink-muted)" }} className="text-[10px]">
                              {row.updated}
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

          <HlsCard
            title={isZh ? "状态与策略检视" : "State & Policy Inspector"}
            right={
              activeRow ? (
                <HlsBadge tone={activeRow.product}>{activeRow.productLabel}</HlsBadge>
              ) : undefined
            }
            className="lg:col-span-4"
            bodyClassName="space-y-3 p-4"
          >
            {activeRow ? (
              <>
                <div>
                  <div
                    style={{ fontFamily: "var(--hls-font-mono)" }}
                    className="text-sm font-semibold"
                  >
                    {activeRow.name}
                  </div>
                  <div
                    style={{ color: "var(--hls-ink-muted)", fontFamily: "var(--hls-font-mono)" }}
                    className="text-[11px]"
                  >
                    {activeRow.runId} · {activeRow.diffSummary}
                  </div>
                </div>
                <HlsAlert
                  tone={
                    activeRow.state === "applied"
                      ? "success"
                      : activeRow.state === "drift"
                        ? "warning"
                        : "critical"
                  }
                  title={isZh ? "运行评估摘要" : "Run Assessment"}
                >
                  {activeRow.detail[isZh ? "zh" : "en"]}
                </HlsAlert>
                <div className="flex flex-wrap gap-2 pt-1">
                  <HlsButton variant="primary" size="sm">
                    <HlsIcon icon={ShieldCheck} size="xs" />
                    {isZh ? "重新触发计划" : "Re-run Plan"}
                  </HlsButton>
                </div>
              </>
            ) : (
              <p style={{ color: "var(--hls-ink-muted)" }} className="text-xs">
                {isZh
                  ? "选择左侧工作区以查看运行详情。"
                  : "Select a workspace to inspect run details."}
              </p>
            )}
          </HlsCard>
        </div>
      </div>
    </div>
  );
}
