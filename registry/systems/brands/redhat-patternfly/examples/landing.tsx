import {
  Activity,
  ArrowUpRight,
  Boxes,
  CheckCircle2,
  Cloud,
  Cpu,
  Database,
  Globe,
  HardDrive,
  Search,
  Server,
  ShieldCheck,
} from "lucide-react";
import * as React from "react";
import {
  PfyAlert,
  PfyButton,
  PfyIcon,
  PfyLabel,
  PfyMasthead,
  type PfyLabelTone,
  type PfyLocale,
} from "../primitives";

type EnvFilter = "all" | "production" | "edge" | "staging";

interface ClusterSummary {
  id: string;
  env: Exclude<EnvFilter, "all">;
  region: string;
  version: string;
  nodes: string;
  pods: string;
  cpuPct: number;
  memPct: number;
  status: { zh: string; en: string; tone: PfyLabelTone };
}

const CLUSTERS: ClusterSummary[] = [
  {
    id: "prod-fra-01",
    env: "production",
    region: "eu-central-1",
    version: "4.16.8",
    nodes: "24 / 24",
    pods: "418 / 420",
    cpuPct: 62,
    memPct: 68,
    status: { zh: "健康运行", en: "Healthy", tone: "green" },
  },
  {
    id: "edge-tyo-03",
    env: "edge",
    region: "ap-northeast-1",
    version: "4.16.7",
    nodes: "12 / 12",
    pods: "194 / 198",
    cpuPct: 84,
    memPct: 79,
    status: { zh: "容量预警", en: "High Load", tone: "gold" },
  },
  {
    id: "ml-iad-02",
    env: "production",
    region: "us-east-1",
    version: "4.16.8",
    nodes: "16 / 16",
    pods: "276 / 276",
    cpuPct: 71,
    memPct: 74,
    status: { zh: "健康运行", en: "Healthy", tone: "green" },
  },
  {
    id: "stg-ams-05",
    env: "staging",
    region: "eu-west-2",
    version: "4.17.0-rc2",
    nodes: "6 / 6",
    pods: "82 / 84",
    cpuPct: 38,
    memPct: 45,
    status: { zh: "升级验证", en: "Canary", tone: "blue" },
  },
];

const OPERATORS = [
  {
    id: "service-mesh",
    icon: Globe,
    name: { zh: "Strata Service Mesh 2.6", en: "Strata Service Mesh 2.6" },
    category: { zh: "网络与 mTLS", en: "Networking & mTLS" },
    summary: {
      zh: "零信任东西向流量加密、金丝雀权重路由与拓扑遥测注入。",
      en: "Zero-trust east-west encryption, weighted canary routing, and topology telemetry.",
    },
  },
  {
    id: "data-foundation",
    icon: Database,
    name: { zh: "CloudNativePG Operator", en: "CloudNativePG Operator" },
    category: { zh: "有状态存储", en: "Stateful Storage" },
    summary: {
      zh: "声明式高可用 PostgreSQL 主从切换、增量 WAL 备份与时间点恢复。",
      en: "Declarative HA PostgreSQL failover, continuous WAL archiving, and point-in-time recovery.",
    },
  },
  {
    id: "gitops-sync",
    icon: Boxes,
    name: { zh: "Argo GitOps Controller", en: "Argo GitOps Controller" },
    category: { zh: "持续交付", en: "Continuous Delivery" },
    summary: {
      zh: "跨多集群清单漂移检测、自动同步波次与一键回滚审计。",
      en: "Multi-cluster drift detection, automated sync waves, and auditable rollbacks.",
    },
  },
];

export default function RedHatPatternflyLandingExample({ locale = "zh" }: { locale?: PfyLocale }) {
  const isZh = locale === "zh";
  const [envFilter, setEnvFilter] = React.useState<EnvFilter>("all");
  const [query, setQuery] = React.useState("");
  const [installedOps, setInstalledOps] = React.useState<string[]>(["service-mesh"]);

  const visibleClusters = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return CLUSTERS.filter((c) => {
      if (envFilter !== "all" && c.env !== envFilter) return false;
      if (!q) return true;
      return c.id.toLowerCase().includes(q) || c.region.toLowerCase().includes(q);
    });
  }, [envFilter, query]);

  const toggleOperator = (id: string) => {
    setInstalledOps((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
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
        section={isZh ? "多集群混合云总览" : "Multi-Cluster Overview"}
        rightSlot={
          <span
            style={{
              backgroundColor: "var(--pfy-masthead-surface)",
              borderColor: "var(--pfy-masthead-border)",
              color: "var(--pfy-masthead-ink)",
              borderRadius: "var(--pfy-radius-sm)",
            }}
            className="pfy-tabular inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[11px]"
          >
            <PfyIcon icon={Cloud} size="xs" />
            <span>{isZh ? "4 个受管集群" : "4 Managed Clusters"}</span>
          </span>
        }
      />

      {/* Page Header Strip */}
      <div
        style={{
          backgroundColor: "var(--pfy-surface)",
          borderBottom: "1px solid var(--pfy-border)",
        }}
        className="w-full"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1
                style={{ fontFamily: "var(--pfy-font-display)" }}
                className="text-xl font-bold tracking-[-0.015em] sm:text-2xl"
              >
                {isZh ? "StrataMesh 混合云集群舰队" : "StrataMesh Hybrid-Cloud Fleet"}
              </h1>
              <PfyLabel tone="green" compact>
                <PfyIcon icon={CheckCircle2} size="xs" />
                <span>{isZh ? "控制面正常" : "Control Plane OK"}</span>
              </PfyLabel>
            </div>
            <p style={{ color: "var(--pfy-ink-secondary)" }} className="text-sm">
              {isZh
                ? "统一治理跨区域 Kubernetes 集群容量、Operator 生命周期与服务网格策略。"
                : "Unified fleet governance across regional Kubernetes clusters, Operator lifecycles, and mesh policies."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <PfyButton variant="secondary" size="sm">
              {isZh ? "下载 Kubeconfig" : "Download Kubeconfig"}
            </PfyButton>
            <PfyButton variant="primary" size="sm">
              {isZh ? "新建集群" : "Provision Cluster"}
            </PfyButton>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {/* Top Operational Banner */}
        <PfyAlert
          tone="warning"
          title={
            isZh
              ? "edge-tyo-03 集群 CPU 请求配额达到 84%"
              : "edge-tyo-03 CPU request allocation reached 84%"
          }
          description={
            isZh
              ? "亚太边缘入口流量峰值高于 7 日基线 22%，已建议在工作台拓扑抽屉中增加 2 个计算节点。"
              : "Asia-Pacific edge ingress peaked 22% above its 7-day baseline; adding 2 worker nodes is recommended."
          }
        />

        {/* Fleet KPI Row */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Server,
              label: isZh ? "活跃节点" : "Active Nodes",
              value: "58 / 58",
              meta: isZh ? "100% Ready" : "100% Ready",
            },
            {
              icon: Activity,
              label: isZh ? "运行中 Pod" : "Running Pods",
              value: "970",
              meta: isZh ? "978 期望副本" : "978 desired",
            },
            {
              icon: Cpu,
              label: isZh ? "总计算利用率" : "Fleet CPU Utilization",
              value: "64.8%",
              meta: "312 / 480 vCPU",
            },
            {
              icon: HardDrive,
              label: isZh ? "持久卷存储" : "Persistent Storage",
              value: "18.4 TiB",
              meta: isZh ? "CSI 卷全部健康" : "All CSI volumes healthy",
            },
          ].map((kpi) => (
            <div key={kpi.label} className="pfy-card min-w-0 p-4">
              <div className="flex items-center justify-between gap-2">
                <span style={{ color: "var(--pfy-ink-muted)" }} className="text-xs font-semibold">
                  {kpi.label}
                </span>
                <span style={{ color: "var(--pfy-blue-ink)" }}>
                  <PfyIcon icon={kpi.icon} size="sm" />
                </span>
              </div>
              <div
                style={{ fontFamily: "var(--pfy-font-display)" }}
                className="pfy-tabular mt-2 text-2xl font-bold tracking-[-0.02em]"
              >
                {kpi.value}
              </div>
              <div
                style={{ color: "var(--pfy-ink-muted)", fontFamily: "var(--pfy-font-mono)" }}
                className="mt-1 text-[11px]"
              >
                {kpi.meta}
              </div>
            </div>
          ))}
        </section>

        {/* Cluster Filter & Inventory Grid */}
        <section className="pfy-card space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", label: isZh ? "全部环境" : "All Environments" },
                  { id: "production", label: isZh ? "生产" : "Production" },
                  { id: "edge", label: isZh ? "边缘" : "Edge" },
                  { id: "staging", label: isZh ? "预发布" : "Staging" },
                ] as const
              ).map((chip) => {
                const active = envFilter === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setEnvFilter(chip.id)}
                    style={{
                      backgroundColor: active ? "var(--pfy-blue)" : "var(--pfy-surface-alt)",
                      color: active ? "var(--pfy-ink-on-blue)" : "var(--pfy-ink-secondary)",
                      borderColor: active ? "var(--pfy-blue)" : "var(--pfy-border)",
                      borderRadius: "var(--pfy-radius-sm)",
                    }}
                    className="pfy-focus border px-3 py-1.5 text-xs font-semibold transition-colors"
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-64">
              <span
                style={{ color: "var(--pfy-ink-muted)" }}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
              >
                <PfyIcon icon={Search} size="xs" />
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isZh ? "筛选集群名或区域..." : "Filter cluster or region..."}
                className="pfy-input w-full py-1.5 pr-3 pl-8 text-xs"
              />
            </div>
          </div>

          {visibleClusters.length === 0 ? (
            <div
              style={{
                backgroundColor: "var(--pfy-surface-alt)",
                borderColor: "var(--pfy-border)",
                borderRadius: "var(--pfy-radius-md)",
              }}
              className="flex flex-col items-center gap-2 border p-6 text-center"
            >
              <p className="text-sm font-semibold">
                {isZh ? "未找到匹配的受管集群" : "No clusters match the active filter"}
              </p>
              <PfyButton
                size="sm"
                variant="secondary"
                onClick={() => {
                  setEnvFilter("all");
                  setQuery("");
                }}
              >
                {isZh ? "清除筛选条件" : "Reset Filters"}
              </PfyButton>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {visibleClusters.map((cluster) => (
                <div
                  key={cluster.id}
                  style={{
                    backgroundColor: "var(--pfy-surface-alt)",
                    borderColor: "var(--pfy-border)",
                    borderRadius: "var(--pfy-radius-md)",
                  }}
                  className="min-w-0 space-y-3 border p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div
                        style={{ fontFamily: "var(--pfy-font-mono)" }}
                        className="truncate text-sm font-bold"
                      >
                        {cluster.id}
                      </div>
                      <div
                        style={{ color: "var(--pfy-ink-muted)" }}
                        className="font-mono text-[11px]"
                      >
                        {cluster.region} · v{cluster.version}
                      </div>
                    </div>
                    <PfyLabel tone={cluster.status.tone} compact>
                      {isZh ? cluster.status.zh : cluster.status.en}
                    </PfyLabel>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span style={{ color: "var(--pfy-ink-muted)" }}>CPU</span>
                        <span className="pfy-tabular font-mono font-semibold">
                          {cluster.cpuPct}%
                        </span>
                      </div>
                      <div
                        style={{ backgroundColor: "var(--pfy-surface-inset)" }}
                        className="h-1.5 w-full overflow-hidden rounded-full"
                      >
                        <div
                          style={{
                            width: `${cluster.cpuPct}%`,
                            backgroundColor:
                              cluster.cpuPct >= 80 ? "var(--pfy-warning)" : "var(--pfy-blue)",
                          }}
                          className="h-full rounded-full"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between">
                        <span style={{ color: "var(--pfy-ink-muted)" }}>
                          {isZh ? "内存" : "Memory"}
                        </span>
                        <span className="pfy-tabular font-mono font-semibold">
                          {cluster.memPct}%
                        </span>
                      </div>
                      <div
                        style={{ backgroundColor: "var(--pfy-surface-inset)" }}
                        className="h-1.5 w-full overflow-hidden rounded-full"
                      >
                        <div
                          style={{
                            width: `${cluster.memPct}%`,
                            backgroundColor: "var(--pfy-purple)",
                          }}
                          className="h-full rounded-full"
                        />
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      borderColor: "var(--pfy-border-subtle)",
                      color: "var(--pfy-ink-muted)",
                    }}
                    className="pfy-tabular flex items-center justify-between border-t pt-2.5 font-mono text-[11px]"
                  >
                    <span>
                      {isZh ? "节点" : "Nodes"}: {cluster.nodes}
                    </span>
                    <span>Pods: {cluster.pods}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* OperatorHub Quick Catalog */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 style={{ fontFamily: "var(--pfy-font-display)" }} className="text-base font-bold">
              {isZh ? "OperatorHub 认证扩展目录" : "Certified OperatorHub Extensions"}
            </h2>
            <span
              style={{ color: "var(--pfy-ink-muted)" }}
              className="inline-flex items-center gap-1 text-xs"
            >
              <PfyIcon icon={ShieldCheck} size="xs" />
              <span>{isZh ? "全部经过签名与合规扫描" : "Signed & vulnerability-verified"}</span>
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {OPERATORS.map((op) => {
              const installed = installedOps.includes(op.id);
              return (
                <div
                  key={op.id}
                  className="pfy-card flex min-w-0 flex-col justify-between gap-4 p-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <span
                        style={{
                          backgroundColor: "var(--pfy-blue-soft)",
                          color: "var(--pfy-blue-soft-ink)",
                          borderRadius: "var(--pfy-radius-md)",
                        }}
                        className="flex h-9 w-9 shrink-0 items-center justify-center"
                      >
                        <PfyIcon icon={op.icon} size="md" />
                      </span>
                      <PfyLabel tone={installed ? "green" : "purple"} compact>
                        {installed
                          ? isZh
                            ? "已安装"
                            : "Installed"
                          : isZh
                            ? op.category.zh
                            : op.category.en}
                      </PfyLabel>
                    </div>
                    <h3
                      style={{ fontFamily: "var(--pfy-font-display)" }}
                      className="text-sm font-bold"
                    >
                      {isZh ? op.name.zh : op.name.en}
                    </h3>
                    <p
                      style={{ color: "var(--pfy-ink-secondary)" }}
                      className="text-xs leading-relaxed"
                    >
                      {isZh ? op.summary.zh : op.summary.en}
                    </p>
                  </div>
                  <PfyButton
                    size="sm"
                    variant={installed ? "tertiary" : "secondary"}
                    onClick={() => toggleOperator(op.id)}
                  >
                    <span>
                      {installed
                        ? isZh
                          ? "移除订阅"
                          : "Remove Subscription"
                        : isZh
                          ? "安装到集群"
                          : "Install Operator"}
                    </span>
                    <PfyIcon icon={ArrowUpRight} size="xs" />
                  </PfyButton>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
