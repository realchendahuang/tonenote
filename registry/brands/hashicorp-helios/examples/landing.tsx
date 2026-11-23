import { CheckCircle2, KeyRound, Layers, Network, Play, Server, ShieldCheck } from "lucide-react";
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

type ProductId = "strataplan" | "keykeep" | "meshlink" | "runfleet";

interface ProductProfile {
  id: ProductId;
  name: string;
  tone: HlsBadgeTone;
  icon: typeof Layers;
  role: { zh: string; en: string };
  summary: { zh: string; en: string };
  metrics: { label: { zh: string; en: string }; value: string }[];
  policyState: { zh: string; en: string };
  cliCmd: string;
}

const PRODUCTS: ProductProfile[] = [
  {
    id: "strataplan",
    name: "StrataPlan",
    tone: "iac",
    icon: Layers,
    role: { zh: "基础设施即代码编排", en: "Infrastructure-as-Code" },
    summary: {
      zh: "声明式多云状态锁、漂移巡检与强制策略门禁，保障每次资源变更可审计、可回滚。",
      en: "Declarative multi-cloud state locking, drift scans, and policy gates for deterministic rollouts.",
    },
    metrics: [
      { label: { zh: "托管工作区", en: "Workspaces" }, value: "148" },
      { label: { zh: "受管资源", en: "Managed Resources" }, value: "12,480" },
      { label: { zh: "漂移零容忍", en: "Drift-Free" }, value: "98.6%" },
    ],
    policyState: {
      zh: "18/18 强制策略检查通过 · 最近运行 run-8f92c1a（+4 / ~2 / -0）",
      en: "18/18 Hard-Mandatory checks passed · latest run-8f92c1a (+4 / ~2 / -0)",
    },
    cliCmd: "strataplan apply -workspace=prod-eu-core -var-file=release.tfvars",
  },
  {
    id: "keykeep",
    name: "KeyKeep",
    tone: "secrets",
    icon: KeyRound,
    role: { zh: "动态凭据与密钥托管", en: "Dynamic Secrets & PKI" },
    summary: {
      zh: "以短时 OIDC 联合身份替代长期静态密钥，自动轮换数据库口令与 mTLS 证书。",
      en: "Replaces static credentials with short-lived OIDC leases, auto-rotating DB creds and mTLS certs.",
    },
    metrics: [
      { label: { zh: "活跃动态租约", en: "Active Leases" }, value: "4,920" },
      { label: { zh: "静态密钥占比", en: "Static Keys" }, value: "0.0%" },
      { label: { zh: "平均租约 TTL", en: "Median TTL" }, value: "15m" },
    ],
    policyState: {
      zh: "全部生产命名空间已开启硬件 HSM 根密钥封存与双人审计。",
      en: "All production namespaces sealed with HSM auto-unseal and dual-custody audit.",
    },
    cliCmd: "keykeep lease issue db/creds/ledger-ro -ttl=15m -format=json",
  },
  {
    id: "meshlink",
    name: "MeshLink",
    tone: "mesh",
    icon: Network,
    role: { zh: "零信任服务网格与发现", en: "Zero-Trust Service Mesh" },
    summary: {
      zh: "基于身份意图（Intentions）控制东西向服务通信，全自动签发双向 TLS 证书。",
      en: "Identity-based east-west service intentions with automated mTLS certificate rotation.",
    },
    metrics: [
      { label: { zh: "网格服务实例", en: "Mesh Instances" }, value: "3,140" },
      { label: { zh: "拦截未授权流", en: "Blocked Flows" }, value: "42 / 24h" },
      { label: { zh: "证书轮换 p99", en: "Cert Sync p99" }, value: "180 ms" },
    ],
    policyState: {
      zh: "严格默认拒绝（Default-Deny）意图规则已覆盖 6 个生产集群。",
      en: "Strict default-deny intentions active across all 6 production clusters.",
    },
    cliCmd: "meshlink intention verify checkout-api ledger-writer --namespace=prod",
  },
  {
    id: "runfleet",
    name: "RunFleet",
    tone: "fleet",
    icon: Server,
    role: { zh: "异构工作负载编排器", en: "Heterogeneous Scheduler" },
    summary: {
      zh: "在同一轻量化调度平面内统一编排容器、批量计算任务与边缘二进制守护进程。",
      en: "Schedules containers, batch compute pipelines, and edge daemons in one lean orchestrator.",
    },
    metrics: [
      { label: { zh: "在线调度节点", en: "Fleet Nodes" }, value: "612" },
      { label: { zh: "运行中分配", en: "Allocations" }, value: "9,840" },
      { label: { zh: "金丝雀健康率", en: "Canary Pass" }, value: "99.9%" },
    ],
    policyState: {
      zh: "零停机滚动升级策略生效中，异常批次将在 30 秒内自动回退。",
      en: "Zero-downtime canary rollouts active with 30s automated rollback guardrails.",
    },
    cliCmd: "runfleet job plan jobs/billing-worker.hcl --region=eu-central",
  },
];

export default function HashiCorpHeliosLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState<ProductId>("strataplan");
  const [scanning, setScanning] = React.useState(false);

  const active = PRODUCTS.find((p) => p.id === activeId) ?? PRODUCTS[0];

  const handleScan = () => {
    setScanning(true);
    window.setTimeout(() => setScanning(false), 480);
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
        {/* Quiet Neutral Console Top Bar */}
        <header
          style={{
            backgroundColor: "var(--hls-surface)",
            borderColor: "var(--hls-border)",
            borderRadius: "var(--hls-radius-lg)",
            boxShadow: "var(--hls-shadow-low)",
          }}
          className="flex flex-col justify-between gap-3 border px-4 py-3 sm:flex-row sm:items-center"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <StrataPrismMark className="h-7 w-7" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold tracking-[-0.01em]">
                  {isZh ? "岩层云控台 · StrataGrid Cloud" : "StrataGrid Cloud Control Plane"}
                </span>
                <HlsBadge tone="success" dot>
                  {isZh ? "合规基线正常" : "Compliant"}
                </HlsBadge>
              </div>
              <p style={{ color: "var(--hls-ink-muted)" }} className="truncate text-xs">
                {isZh
                  ? "统一中性云基础设施控制平面 · 四域多产品色标与策略即代码治理"
                  : "Unified neutral cloud infrastructure plane · multi-product badges & policy-as-code"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <HlsButton variant="secondary" loading={scanning} onClick={handleScan}>
              {!scanning && <HlsIcon icon={ShieldCheck} size="sm" />}
              {isZh ? "全量漂移巡检" : "Scan Drift"}
            </HlsButton>
            <HlsButton variant="primary" onClick={handleScan}>
              <HlsIcon icon={Play} size="sm" />
              {isZh ? "新建部署计划" : "Queue Plan"}
            </HlsButton>
          </div>
        </header>

        {/* Four Multi-Product Domain Selector Cards */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((prod) => {
            const isSelected = prod.id === active.id;
            return (
              <button
                key={prod.id}
                type="button"
                onClick={() => setActiveId(prod.id)}
                aria-pressed={isSelected}
                style={{
                  backgroundColor: "var(--hls-surface)",
                  borderColor: isSelected ? "var(--hls-action)" : "var(--hls-border)",
                  borderRadius: "var(--hls-radius-lg)",
                  boxShadow: isSelected ? "var(--hls-shadow-mid)" : "var(--hls-shadow-low)",
                }}
                className="hls-btn-motion hls-focus-ring flex min-w-0 cursor-pointer flex-col justify-between gap-2.5 border p-3.5 text-left"
              >
                <div className="flex items-center justify-between gap-2">
                  <HlsBadge tone={prod.tone} dot>
                    {prod.name}
                  </HlsBadge>
                  <HlsIcon icon={prod.icon} size="sm" />
                </div>
                <div className="space-y-0.5">
                  <div className="text-xs font-semibold">{prod.role[isZh ? "zh" : "en"]}</div>
                  <div
                    style={{ color: "var(--hls-ink-muted)", fontFamily: "var(--hls-font-mono)" }}
                    className="hls-tabular text-[11px]"
                  >
                    {prod.metrics[0].label[isZh ? "zh" : "en"]}: {prod.metrics[0].value}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Product Detail & Policy Compliance Panel */}
        <div className="grid gap-4 lg:grid-cols-12">
          <HlsCard
            title={`${active.name} — ${active.role[isZh ? "zh" : "en"]}`}
            subtitle={active.summary[isZh ? "zh" : "en"]}
            right={<HlsBadge tone={active.tone}>{active.name}</HlsBadge>}
            elevated
            className="lg:col-span-8"
            bodyClassName="space-y-4 p-4"
          >
            <div className="grid gap-3 sm:grid-cols-3">
              {active.metrics.map((m) => (
                <div
                  key={m.label.en}
                  style={{
                    backgroundColor: "var(--hls-surface-subtle)",
                    borderColor: "var(--hls-border)",
                    borderRadius: "var(--hls-radius-md)",
                  }}
                  className="min-w-0 border p-3"
                >
                  <div
                    style={{ color: "var(--hls-ink-muted)" }}
                    className="text-[11px] font-medium"
                  >
                    {m.label[isZh ? "zh" : "en"]}
                  </div>
                  <div
                    style={{ fontFamily: "var(--hls-font-mono)" }}
                    className="hls-tabular mt-1 text-lg font-semibold"
                  >
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                backgroundColor: "var(--hls-surface-code)",
                borderColor: "var(--hls-border)",
                borderRadius: "var(--hls-radius-md)",
                fontFamily: "var(--hls-font-mono)",
              }}
              className="overflow-x-auto border px-3.5 py-2.5 text-xs"
            >
              <span style={{ color: "var(--hls-ink-muted)" }}>$ </span>
              <span>{active.cliCmd}</span>
            </div>

            <HlsAlert tone="success" title={isZh ? "策略即代码合规状态" : "Policy-as-Code Status"}>
              {active.policyState[isZh ? "zh" : "en"]}
            </HlsAlert>
          </HlsCard>

          <HlsCard
            title={isZh ? "跨产品安全基线" : "Cross-Product Security Posture"}
            className="lg:col-span-4"
            bodyClassName="space-y-3 p-4"
          >
            {[
              {
                title: isZh ? "零静态长期凭据" : "Zero Static Cloud Keys",
                desc: isZh
                  ? "所有工作区均采用 15 分钟 OIDC 动态换证"
                  : "15m OIDC federation enforced globally",
                tone: "success" as const,
              },
              {
                title: isZh ? "加密状态存储" : "Encrypted Remote State",
                desc: isZh
                  ? "AES-256-GCM 静态加密 + KMS 自动轮换"
                  : "AES-256-GCM state with KMS rotation",
                tone: "action" as const,
              },
              {
                title: isZh ? "变更前强制策略门禁" : "Pre-Apply Policy Gates",
                desc: isZh
                  ? "自动阻断公网暴露与越权 IAM 策略"
                  : "Auto-blocks public buckets & broad IAM",
                tone: "iac" as const,
              },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  backgroundColor: "var(--hls-surface-code)",
                  borderColor: "var(--hls-border)",
                  borderRadius: "var(--hls-radius-md)",
                }}
                className="flex items-start gap-2.5 border p-3"
              >
                <span style={{ color: "var(--hls-success-ink)" }} className="mt-0.5 shrink-0">
                  <HlsIcon icon={CheckCircle2} size="sm" />
                </span>
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-semibold">{item.title}</span>
                    <HlsBadge tone={item.tone}>OK</HlsBadge>
                  </div>
                  <p style={{ color: "var(--hls-ink-muted)" }} className="text-[11px]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </HlsCard>
        </div>
      </div>
    </div>
  );
}
