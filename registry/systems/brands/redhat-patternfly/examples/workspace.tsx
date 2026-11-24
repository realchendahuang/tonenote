import {
  Activity,
  AlertTriangle,
  Boxes,
  CheckCircle2,
  Cpu,
  Database,
  Globe,
  RefreshCw,
  Server,
  X,
} from "lucide-react";
import * as React from "react";
import {
  PfyButton,
  PfyIcon,
  PfyLabel,
  PfyMasthead,
  PfyTabs,
  type PfyLabelTone,
  type PfyLocale,
} from "../primitives";

interface TopoWorkload {
  id: string;
  code: string;
  name: string;
  kind: "Ingress" | "Deployment" | "Operator" | "StatefulSet";
  namespace: string;
  x: number;
  y: number;
  replicas: number;
  cpu: string;
  memory: string;
  image: string;
  statusTone: PfyLabelTone;
  statusLabel: { zh: string; en: string };
  events: { zh: string; en: string; time: string }[];
}

const INITIAL_WORKLOADS: TopoWorkload[] = [
  {
    id: "edge-gateway",
    code: "ING",
    name: "edge-ingress-gw",
    kind: "Ingress",
    namespace: "prod-payments",
    x: 92,
    y: 120,
    replicas: 2,
    cpu: "180m",
    memory: "310 MiB",
    image: "registry.stratamesh.internal/envoy-gw:1.31.2",
    statusTone: "green",
    statusLabel: { zh: "运行正常", en: "Running" },
    events: [
      {
        zh: "TLS 1.3 证书热重载完成",
        en: "Hot-reloaded TLS 1.3 ingress certificate",
        time: "2m ago",
      },
      {
        zh: "路由规则已同步至 2 个网关副本",
        en: "Synced route weights across 2 gateway pods",
        time: "18m ago",
      },
    ],
  },
  {
    id: "ledger-api",
    code: "API",
    name: "ledger-core-api",
    kind: "Deployment",
    namespace: "prod-payments",
    x: 245,
    y: 68,
    replicas: 3,
    cpu: "420m",
    memory: "1.18 GiB",
    image: "registry.stratamesh.internal/ledger-api:4.12.0",
    statusTone: "green",
    statusLabel: { zh: "运行正常", en: "Running" },
    events: [
      {
        zh: "滚动部署 v4.12.0 全部探针通过",
        en: "Rollout v4.12.0 passed readiness probes",
        time: "6m ago",
      },
      {
        zh: "HPA 指标稳定于目标 CPU 58%",
        en: "HPA telemetry steady at 58% target CPU",
        time: "24m ago",
      },
    ],
  },
  {
    id: "settlement-worker",
    code: "WRK",
    name: "settlement-worker",
    kind: "Operator",
    namespace: "prod-payments",
    x: 245,
    y: 174,
    replicas: 2,
    cpu: "790m",
    memory: "1.94 GiB",
    image: "registry.stratamesh.internal/settlement-op:2.9.4",
    statusTone: "gold",
    statusLabel: { zh: "负载偏高", en: "Degraded" },
    events: [
      {
        zh: "队列积压触发自动扩容建议 (+1 Pod)",
        en: "Queue backlog triggered scale-up recommendation (+1 Pod)",
        time: "1m ago",
      },
      {
        zh: "检测到批次重试延迟 P95=410ms",
        en: "Observed batch retry latency P95=410ms",
        time: "9m ago",
      },
    ],
  },
  {
    id: "pg-primary",
    code: "PG",
    name: "ledger-pg-cluster",
    kind: "StatefulSet",
    namespace: "prod-payments",
    x: 410,
    y: 120,
    replicas: 3,
    cpu: "640m",
    memory: "4.20 GiB",
    image: "registry.stratamesh.internal/cnpg-postgres:16.4",
    statusTone: "purple",
    statusLabel: { zh: "主从同步", en: "HA Synced" },
    events: [
      {
        zh: "WAL 归档已写入对象存储快照",
        en: "WAL archive committed to object storage snapshot",
        time: "4m ago",
      },
      {
        zh: "两台只读副本复制延迟 < 4ms",
        en: "Two read replicas streaming under 4ms lag",
        time: "15m ago",
      },
    ],
  },
];

const EDGES: ReadonlyArray<{ from: string; to: string; protocol: string }> = [
  { from: "edge-gateway", to: "ledger-api", protocol: "mTLS/gRPC" },
  { from: "edge-gateway", to: "settlement-worker", protocol: "mTLS/HTTP2" },
  { from: "ledger-api", to: "pg-primary", protocol: "TLS/5432" },
  { from: "settlement-worker", to: "pg-primary", protocol: "TLS/5432" },
];

function nodeStrokeColor(tone: PfyLabelTone): string {
  if (tone === "gold") return "var(--pfy-warning)";
  if (tone === "purple") return "var(--pfy-purple)";
  if (tone === "red") return "var(--pfy-danger)";
  return "var(--pfy-success)";
}

export default function RedHatPatternflyWorkspaceExample({
  locale = "zh",
}: {
  locale?: PfyLocale;
}) {
  const isZh = locale === "zh";
  const [workloads, setWorkloads] = React.useState<TopoWorkload[]>(INITIAL_WORKLOADS);
  const [selectedId, setSelectedId] = React.useState<string>("ledger-api");
  const [drawerOpen, setDrawerOpen] = React.useState(true);
  const [drawerTab, setDrawerTab] = React.useState<"details" | "resources" | "events">("details");
  const [restarting, setRestarting] = React.useState(false);

  const selected = workloads.find((w) => w.id === selectedId) ?? workloads[0];

  const adjustReplicas = (id: string, delta: number) => {
    setWorkloads((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, replicas: Math.max(1, Math.min(8, w.replicas + delta)) } : w
      )
    );
  };

  const handleRolloutRestart = () => {
    setRestarting(true);
    window.setTimeout(() => setRestarting(false), 600);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--pfy-bg)",
        color: "var(--pfy-ink)",
        fontFamily: "var(--pfy-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <PfyMasthead
        locale={locale}
        section={isZh ? "集群拓扑与抽屉面板" : "Cluster Topology & Drawer"}
      />

      {/* Namespace Toolbar */}
      <div
        style={{
          backgroundColor: "var(--pfy-surface)",
          borderBottom: "1px solid var(--pfy-border)",
        }}
        className="w-full"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <span style={{ color: "var(--pfy-ink-muted)" }} className="text-xs font-semibold">
              {isZh ? "项目命名空间" : "Project"}:
            </span>
            <PfyLabel tone="blue">prod-payments</PfyLabel>
            <PfyLabel tone="green" compact>
              <PfyIcon icon={CheckCircle2} size="xs" />
              <span>mTLS STRICT</span>
            </PfyLabel>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <PfyButton size="sm" variant="tertiary" onClick={() => setDrawerOpen((prev) => !prev)}>
              {drawerOpen
                ? isZh
                  ? "收起详情抽屉"
                  : "Hide Drawer"
                : isZh
                  ? "展开详情抽屉"
                  : "Open Drawer"}
            </PfyButton>
            <PfyButton
              size="sm"
              variant="primary"
              loading={restarting}
              onClick={handleRolloutRestart}
            >
              <PfyIcon icon={RefreshCw} size="xs" />
              <span>{isZh ? "滚动重启选中服务" : "Rollout Restart"}</span>
            </PfyButton>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {/* Signature Topology Canvas + Slide-Out Drawer */}
        <section className="pfy-card overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            {/* Interactive SVG Topology Surface */}
            <div className="pfy-topology-grid min-w-0 flex-1 p-4 sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h1
                    style={{ fontFamily: "var(--pfy-font-display)" }}
                    className="text-base font-bold"
                  >
                    {isZh ? "Kubernetes 服务拓扑画布" : "Kubernetes Service Topology"}
                  </h1>
                  <p style={{ color: "var(--pfy-ink-muted)" }} className="text-xs">
                    {isZh
                      ? "点击任意拓扑节点以在右侧 PatternFly 抽屉中检查副本、资源与实时事件。"
                      : "Select any workload node to inspect pods, live replica scaling, and events in the slide-out drawer."}
                  </p>
                </div>
                <PfyLabel tone="grey" compact>
                  {workloads.reduce((sum, w) => sum + w.replicas, 0)} Pods
                </PfyLabel>
              </div>

              <div className="overflow-x-auto">
                <svg
                  viewBox="0 0 500 240"
                  role="img"
                  aria-label={isZh ? "集群服务拓扑图" : "Cluster service topology graph"}
                  className="mx-auto h-[230px] w-full max-w-[560px] min-w-[340px]"
                >
                  {EDGES.map((edge) => {
                    const src = workloads.find((w) => w.id === edge.from);
                    const dst = workloads.find((w) => w.id === edge.to);
                    if (!src || !dst) return null;
                    const highlighted = selectedId === edge.from || selectedId === edge.to;
                    return (
                      <g key={`${edge.from}-${edge.to}`}>
                        <line
                          x1={src.x}
                          y1={src.y}
                          x2={dst.x}
                          y2={dst.y}
                          stroke={highlighted ? "var(--pfy-blue)" : "var(--pfy-border-strong)"}
                          strokeWidth={highlighted ? 2.4 : 1.5}
                          className={highlighted ? "pfy-topo-flow" : undefined}
                        />
                        <rect
                          x={(src.x + dst.x) / 2 - 28}
                          y={(src.y + dst.y) / 2 - 9}
                          width="56"
                          height="16"
                          rx="4"
                          fill="var(--pfy-surface)"
                          stroke="var(--pfy-border)"
                          strokeWidth="1"
                        />
                        <text
                          x={(src.x + dst.x) / 2}
                          y={(src.y + dst.y) / 2 + 2}
                          textAnchor="middle"
                          fontSize="8"
                          fontWeight="600"
                          fill="var(--pfy-ink-muted)"
                          fontFamily="var(--pfy-font-mono)"
                        >
                          {edge.protocol}
                        </text>
                      </g>
                    );
                  })}

                  {workloads.map((node) => {
                    const isSelected = node.id === selectedId;
                    return (
                      <g
                        key={node.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`${node.name} (${node.replicas} pods)`}
                        onClick={() => {
                          setSelectedId(node.id);
                          setDrawerOpen(true);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedId(node.id);
                            setDrawerOpen(true);
                          }
                        }}
                        className="cursor-pointer outline-none"
                      >
                        {isSelected ? (
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r="33"
                            fill="var(--pfy-blue-soft)"
                            stroke="var(--pfy-blue)"
                            strokeWidth="2.5"
                          />
                        ) : null}
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r="26"
                          fill="var(--pfy-surface)"
                          stroke={nodeStrokeColor(node.statusTone)}
                          strokeWidth="3"
                        />
                        <text
                          x={node.x}
                          y={node.y - 2}
                          textAnchor="middle"
                          fontSize="11"
                          fontWeight="700"
                          fill="var(--pfy-ink)"
                          fontFamily="var(--pfy-font-mono)"
                        >
                          {node.code}
                        </text>
                        <text
                          x={node.x}
                          y={node.y + 11}
                          textAnchor="middle"
                          fontSize="8.5"
                          fontWeight="600"
                          fill="var(--pfy-ink-muted)"
                          fontFamily="var(--pfy-font-mono)"
                        >
                          {node.replicas} pods
                        </text>
                        <rect
                          x={node.x - 48}
                          y={node.y + 32}
                          width="96"
                          height="18"
                          rx="4"
                          fill="var(--pfy-surface)"
                          stroke={isSelected ? "var(--pfy-blue)" : "var(--pfy-border)"}
                          strokeWidth="1"
                        />
                        <text
                          x={node.x}
                          y={node.y + 44}
                          textAnchor="middle"
                          fontSize="8.5"
                          fontWeight="600"
                          fill="var(--pfy-ink)"
                          fontFamily="var(--pfy-font-sans)"
                        >
                          {node.name}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* Slide-Out PatternFly Resource Drawer */}
            {drawerOpen ? (
              <aside
                style={{
                  backgroundColor: "var(--pfy-surface)",
                  borderColor: "var(--pfy-border)",
                  boxShadow: "var(--pfy-shadow-drawer)",
                }}
                className="pfy-drawer-panel w-full shrink-0 border-t p-5 lg:w-[360px] lg:border-t-0 lg:border-l"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <PfyLabel tone="blue" compact>
                        {selected.kind}
                      </PfyLabel>
                      <PfyLabel tone={selected.statusTone} compact>
                        {isZh ? selected.statusLabel.zh : selected.statusLabel.en}
                      </PfyLabel>
                    </div>
                    <h2
                      style={{ fontFamily: "var(--pfy-font-display)" }}
                      className="mt-2 truncate text-lg font-bold"
                    >
                      {selected.name}
                    </h2>
                    <p
                      style={{ color: "var(--pfy-ink-muted)", fontFamily: "var(--pfy-font-mono)" }}
                      className="truncate text-[11px]"
                    >
                      {selected.namespace}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label={isZh ? "关闭抽屉" : "Close drawer"}
                    style={{ color: "var(--pfy-ink-muted)" }}
                    className="pfy-focus rounded p-1"
                  >
                    <PfyIcon icon={X} size="sm" />
                  </button>
                </div>

                <div className="mt-4">
                  <PfyTabs
                    active={drawerTab}
                    onChange={setDrawerTab}
                    tabs={[
                      { id: "details", label: isZh ? "详情" : "Details" },
                      { id: "resources", label: isZh ? "资源" : "Resources" },
                      {
                        id: "events",
                        label: isZh ? "事件" : "Events",
                        count: selected.events.length,
                      },
                    ]}
                  />
                </div>

                {drawerTab === "details" ? (
                  <div className="mt-4 space-y-4">
                    <div
                      style={{
                        backgroundColor: "var(--pfy-surface-alt)",
                        borderColor: "var(--pfy-border-subtle)",
                        borderRadius: "var(--pfy-radius-md)",
                      }}
                      className="flex items-center justify-between gap-3 border p-3.5"
                    >
                      <div>
                        <div style={{ color: "var(--pfy-ink-muted)" }} className="text-xs">
                          {isZh ? "副本扩缩容" : "Replica Scaling"}
                        </div>
                        <div
                          style={{ fontFamily: "var(--pfy-font-display)" }}
                          className="pfy-tabular text-xl font-bold"
                        >
                          {selected.replicas} / {selected.replicas} Pods
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <PfyButton
                          size="sm"
                          variant="tertiary"
                          disabled={selected.replicas <= 1}
                          onClick={() => adjustReplicas(selected.id, -1)}
                        >
                          −
                        </PfyButton>
                        <PfyButton
                          size="sm"
                          variant="primary"
                          disabled={selected.replicas >= 8}
                          onClick={() => adjustReplicas(selected.id, 1)}
                        >
                          +
                        </PfyButton>
                      </div>
                    </div>

                    <dl className="space-y-2.5 text-xs">
                      <div className="flex justify-between gap-2">
                        <dt style={{ color: "var(--pfy-ink-muted)" }}>
                          {isZh ? "CPU 实耗" : "CPU Usage"}
                        </dt>
                        <dd className="pfy-tabular font-mono font-semibold">{selected.cpu}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt style={{ color: "var(--pfy-ink-muted)" }}>
                          {isZh ? "内存实耗" : "Memory"}
                        </dt>
                        <dd className="pfy-tabular font-mono font-semibold">{selected.memory}</dd>
                      </div>
                      <div className="space-y-1">
                        <dt style={{ color: "var(--pfy-ink-muted)" }}>
                          {isZh ? "容器镜像" : "Container Image"}
                        </dt>
                        <dd
                          style={{
                            backgroundColor: "var(--pfy-surface-inset)",
                            borderRadius: "var(--pfy-radius-sm)",
                          }}
                          className="px-2.5 py-1.5 font-mono text-[11px] break-all"
                        >
                          {selected.image}
                        </dd>
                      </div>
                    </dl>
                  </div>
                ) : null}

                {drawerTab === "resources" ? (
                  <div className="mt-4 space-y-2.5">
                    {Array.from({ length: selected.replicas }).map((_, idx) => (
                      <div
                        key={idx}
                        style={{
                          backgroundColor: "var(--pfy-surface-alt)",
                          borderColor: "var(--pfy-border-subtle)",
                          borderRadius: "var(--pfy-radius-sm)",
                        }}
                        className="flex items-center justify-between gap-2 border px-3 py-2 text-xs"
                      >
                        <span className="truncate font-mono font-medium">
                          {selected.name}-{idx + 1}f8c{idx + 2}
                        </span>
                        <PfyLabel tone="green" compact>
                          Ready
                        </PfyLabel>
                      </div>
                    ))}
                  </div>
                ) : null}

                {drawerTab === "events" ? (
                  <div className="mt-4 space-y-2.5">
                    {selected.events.map((ev, idx) => (
                      <div
                        key={idx}
                        style={{
                          backgroundColor: "var(--pfy-surface-alt)",
                          borderColor: "var(--pfy-border-subtle)",
                          borderRadius: "var(--pfy-radius-sm)",
                        }}
                        className="space-y-1 border p-3 text-xs"
                      >
                        <div className="font-medium">{isZh ? ev.zh : ev.en}</div>
                        <div
                          style={{ color: "var(--pfy-ink-muted)" }}
                          className="font-mono text-[11px]"
                        >
                          {ev.time}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}
              </aside>
            ) : null}
          </div>
        </section>

        {/* Workload Inventory Table */}
        <section className="pfy-card overflow-hidden">
          <div
            style={{ borderColor: "var(--pfy-border)" }}
            className="flex items-center justify-between border-b px-5 py-3.5"
          >
            <h2 style={{ fontFamily: "var(--pfy-font-display)" }} className="text-sm font-bold">
              {isZh ? "命名空间工作负载清单" : "Namespace Workload Inventory"}
            </h2>
            <span style={{ color: "var(--pfy-ink-muted)" }} className="font-mono text-xs">
              {workloads.length} {isZh ? "项资源" : "resources"}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-xs">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--pfy-surface-alt)",
                    borderBottom: "1px solid var(--pfy-border)",
                    color: "var(--pfy-ink-muted)",
                  }}
                >
                  <th className="px-4 py-2.5 font-semibold">{isZh ? "工作负载" : "Workload"}</th>
                  <th className="px-4 py-2.5 font-semibold">{isZh ? "类型" : "Kind"}</th>
                  <th className="px-4 py-2.5 font-semibold">{isZh ? "状态" : "Status"}</th>
                  <th className="px-4 py-2.5 font-semibold">Pods</th>
                  <th className="px-4 py-2.5 font-semibold">CPU / Mem</th>
                </tr>
              </thead>
              <tbody>
                {workloads.map((w) => {
                  const isRowSelected = w.id === selectedId;
                  const KindIcon =
                    w.kind === "Ingress"
                      ? Globe
                      : w.kind === "StatefulSet"
                        ? Database
                        : w.kind === "Operator"
                          ? Boxes
                          : Server;
                  return (
                    <tr
                      key={w.id}
                      onClick={() => {
                        setSelectedId(w.id);
                        setDrawerOpen(true);
                      }}
                      style={{
                        backgroundColor: isRowSelected
                          ? "var(--pfy-surface-selected)"
                          : "var(--pfy-surface)",
                        borderBottom: "1px solid var(--pfy-border-subtle)",
                      }}
                      className="cursor-pointer transition-colors"
                    >
                      <td className="px-4 py-3 font-mono font-semibold">
                        <span className="inline-flex items-center gap-2">
                          <PfyIcon icon={KindIcon} size="xs" />
                          <span>{w.name}</span>
                        </span>
                      </td>
                      <td style={{ color: "var(--pfy-ink-secondary)" }} className="px-4 py-3">
                        {w.kind}
                      </td>
                      <td className="px-4 py-3">
                        <PfyLabel tone={w.statusTone} compact>
                          {w.statusTone === "gold" ? (
                            <PfyIcon icon={AlertTriangle} size="xs" />
                          ) : (
                            <PfyIcon icon={Activity} size="xs" />
                          )}
                          <span>{isZh ? w.statusLabel.zh : w.statusLabel.en}</span>
                        </PfyLabel>
                      </td>
                      <td className="pfy-tabular px-4 py-3 font-mono font-semibold">
                        {w.replicas} / {w.replicas}
                      </td>
                      <td
                        style={{ color: "var(--pfy-ink-secondary)" }}
                        className="pfy-tabular px-4 py-3 font-mono"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <PfyIcon icon={Cpu} size="xs" />
                          <span>
                            {w.cpu} · {w.memory}
                          </span>
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
