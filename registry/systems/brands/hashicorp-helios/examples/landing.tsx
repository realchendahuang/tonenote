import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Globe,
  KeyRound,
  Layers,
  Network,
  Package,
  Play,
  Server,
  Shield,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  HeliosPrismMark,
  HlsBadge,
  HlsButton,
  HlsCard,
  HlsCopySnippet,
  HlsIcon,
  type HlsBadgeTone,
} from "../primitives";

type ProductId = "terraform" | "vault" | "consul" | "nomad" | "packer" | "boundary";

interface LifecycleProduct {
  id: ProductId;
  name: string;
  tone: HlsBadgeTone;
  accentVar: string;
  inkOnAccentVar: string;
  icon: typeof Layers;
  stage: { zh: string; en: string };
  headline: { zh: string; en: string };
  summary: { zh: string; en: string };
  metrics: { label: { zh: string; en: string }; value: string }[];
  cliCmd: string;
  hclSnippet: string;
  highlights: { zh: string[]; en: string[] };
}

const LIFECYCLE_PRODUCTS: LifecycleProduct[] = [
  {
    id: "terraform",
    name: "Terraform",
    tone: "terraform",
    accentVar: "var(--hls-prod-terraform)",
    inkOnAccentVar: "var(--hls-ink-on-terraform)",
    icon: Layers,
    stage: { zh: "基础架构编排", en: "Provision" },
    headline: {
      zh: "声明式多云基础设施与持续漂移治理",
      en: "Declarative multi-cloud provisioning with continuous drift detection",
    },
    summary: {
      zh: "通过 HCP Terraform 统一管理远程状态锁、私有模块库、Sentinel 策略门禁与跨云执行工作流。",
      en: "Standardize remote state locking, private module registries, Sentinel policy gates, and multi-cloud execution workflows.",
    },
    metrics: [
      { label: { zh: "托管工作区", en: "Workspaces" }, value: "148" },
      { label: { zh: "受管云资源", en: "Managed Resources" }, value: "12,480" },
      { label: { zh: "零漂移占比", en: "Drift-Free" }, value: "98.6%" },
    ],
    cliCmd: "terraform plan -var-file=env/prod-eu.tfvars -out=tfplan.bin",
    hclSnippet: `module "edge_vpc" {
  source  = "app.terraform.io/acme/vpc/aws"
  version = "~> 5.14.0"

  cidr_block             = "10.42.0.0/16"
  enable_dns_hostnames   = true
  private_subnet_cidrs   = ["10.42.16.0/20", "10.42.32.0/20"]
  sentinel_cost_tier     = "production-guarded"
}`,
    highlights: {
      zh: [
        "自动远程状态锁与 AES-256-GCM 静态加密",
        "内建每日带外漂移巡检与一键对齐 Plan",
        "与 4,200+ 官方及合作伙伴 Provider 无缝集成",
      ],
      en: [
        "Distributed remote state locking with AES-256-GCM encryption",
        "Automated daily out-of-band drift detection and reconciliation",
        "Native ecosystem across 4,200+ official and partner providers",
      ],
    },
  },
  {
    id: "vault",
    name: "Vault",
    tone: "vault",
    accentVar: "var(--hls-prod-vault)",
    inkOnAccentVar: "var(--hls-ink-on-vault)",
    icon: KeyRound,
    stage: { zh: "密钥与身份安全", en: "Secure" },
    headline: {
      zh: "以短时动态租约与 OIDC 联合身份消除静态密钥",
      en: "Eliminate static credentials with dynamic leases and OIDC federation",
    },
    summary: {
      zh: "HCP Vault 集中签发数据库临时口令、PKI 证书与云端 STS 短时凭据，所有访问强制硬件 HSM 封存与审计。",
      en: "Dynamically mint short-lived database credentials, PKI certificates, and cloud STS tokens backed by HSM auto-unseal.",
    },
    metrics: [
      { label: { zh: "活跃动态租约", en: "Active Leases" }, value: "4,920" },
      { label: { zh: "静态密钥占比", en: "Static Keys" }, value: "0.0%" },
      { label: { zh: "中位租约 TTL", en: "Median TTL" }, value: "15m" },
    ],
    cliCmd: "vault read database/creds/ledger-readonly -format=json",
    hclSnippet: `resource "vault_jwt_auth_backend_role" "prod_deploy" {
  backend         = "jwt-hcp"
  role_name       = "prod-eu-deployer"
  bound_audiences = ["vault.workload.identity"]
  token_ttl       = 900
  token_policies  = ["aws-prod-readonly", "pki-issue-short"]
}`,
    highlights: {
      zh: [
        "AWS / GCP / Azure OIDC 工作负载身份免密换证",
        "数据库与 PKI 证书自动到期吊销，零人工轮换",
        "双人审批与不可篡改审计日志流实时投递",
      ],
      en: [
        "Keyless AWS, GCP, and Azure workload federation via OIDC",
        "Automatic lease revocation for database roles and mTLS certs",
        "Dual-custody governance and tamper-evident audit streams",
      ],
    },
  },
  {
    id: "consul",
    name: "Consul",
    tone: "consul",
    accentVar: "var(--hls-prod-consul)",
    inkOnAccentVar: "var(--hls-ink-on-consul)",
    icon: Network,
    stage: { zh: "零信任服务网络", en: "Connect" },
    headline: {
      zh: "基于服务身份的跨集群 mTLS 与默认拒绝意图",
      en: "Identity-driven cross-cluster mTLS and default-deny intentions",
    },
    summary: {
      zh: "自动发现跨云虚拟机与 Kubernetes 服务实例，以声明式 Intentions 管控东西向流量与金丝雀切流。",
      en: "Discover services across VMs and Kubernetes clusters with automated SPIFFE mTLS rotation and declarative traffic intentions.",
    },
    metrics: [
      { label: { zh: "网格服务实例", en: "Mesh Instances" }, value: "3,140" },
      { label: { zh: "拦截越权流量", en: "Blocked Flows" }, value: "42 / 24h" },
      { label: { zh: "证书轮换 p99", en: "mTLS Sync p99" }, value: "180 ms" },
    ],
    cliCmd: "consul intention check checkout-api ledger-writer -namespace=prod",
    hclSnippet: `Kind = "service-intentions"
Name = "ledger-writer"
Sources = [
  {
    Name   = "checkout-api"
    Action = "allow"
    Permissions = [{ Action = "allow", HTTP = { PathPrefix = "/v2/commit" } }]
  }
]`,
    highlights: {
      zh: [
        "跨 AWS EKS、ECS 与私有数据中心统一服务目录",
        "L7 HTTP 路径级鉴权意图与熔断重试策略",
        "全自动 72 小时短周期双向 TLS 证书轮换",
      ],
      en: [
        "Unified service registry across EKS, ECS, and private DCs",
        "L7 HTTP path-aware intentions with circuit breaking",
        "Automated 72-hour short-lived SPIFFE mTLS cert rotation",
      ],
    },
  },
  {
    id: "nomad",
    name: "Nomad",
    tone: "nomad",
    accentVar: "var(--hls-prod-nomad)",
    inkOnAccentVar: "var(--hls-ink-on-nomad)",
    icon: Server,
    stage: { zh: "异构工作负载调度", en: "Run" },
    headline: {
      zh: "单二进制调度容器、GPU 批处理与边缘守护进程",
      en: "Single-binary scheduling for containers, GPU batch, and edge jobs",
    },
    summary: {
      zh: "轻量低开销集群调度引擎，在同一控制平面下编排 Docker、Java、二进制进程与弹性自动扩缩容。",
      en: "Operate one lightweight orchestrator for Docker containers, batch ML jobs, and native edge binaries with canary rollbacks.",
    },
    metrics: [
      { label: { zh: "在线调度节点", en: "Cluster Nodes" }, value: "612" },
      { label: { zh: "活跃任务分配", en: "Allocations" }, value: "9,840" },
      { label: { zh: "金丝雀成功率", en: "Canary Pass" }, value: "99.9%" },
    ],
    cliCmd: "nomad job plan -region=eu-central jobs/billing-worker.nomad.hcl",
    hclSnippet: `job "billing-worker" {
  datacenters = ["eu-central-1a", "eu-central-1b"]
  group "processor" {
    count = 12
    update {
      max_parallel     = 2
      canary           = 1
      auto_revert      = true
      min_healthy_time = "30s"
    }
  }
}`,
    highlights: {
      zh: [
        "原生支持容器与非容器遗留二进制混合调度",
        "30 秒健康探针异常自动触发零停机回滚",
        "原生对接 Vault 动态凭据注入与 Consul 服务注册",
      ],
      en: [
        "Mixed scheduling for containers and native system binaries",
        "Automatic 30s canary rollback on health check failure",
        "First-class Vault secret injection and Consul registration",
      ],
    },
  },
  {
    id: "packer",
    name: "Packer",
    tone: "packer",
    accentVar: "var(--hls-prod-packer)",
    inkOnAccentVar: "var(--hls-ink-on-packer)",
    icon: Package,
    stage: { zh: "黄金镜像构建", en: "Build" },
    headline: {
      zh: "一次 HCL 声明，并行构建跨云安全加固镜像",
      en: "Build hardened multi-cloud golden images from one HCL pipeline",
    },
    summary: {
      zh: "通过 HCP Packer 集中追踪 AMI、GCE 与 Azure 镜像版本通道，在 Terraform 计划前自动阻断过期或含 CVE 镜像。",
      en: "Track AMI, GCE, and Azure image channels in HCP Packer and automatically revoke vulnerable builds before Terraform deploys.",
    },
    metrics: [
      { label: { zh: "活跃镜像通道", en: "Image Channels" }, value: "24" },
      { label: { zh: "最新基准合规", en: "CIS Hardened" }, value: "100%" },
      { label: { zh: "平均构建耗时", en: "Build Time" }, value: "4m 18s" },
    ],
    cliCmd: "packer build -var 'release_channel=production' images/eks-node.pkr.hcl",
    hclSnippet: `build {
  hcp_packer_registry {
    bucket_name = "eks-hardened-al2023"
    bucket_labels = {
      "cis-level" = "2"
      "owner"     = "platform-sec"
    }
  }
  sources = ["source.amazon-ebs.eu_central", "source.googlecompute.eu_west"]
}`,
    highlights: {
      zh: [
        "单次触发并行产出 AWS AMI、GCP 与 Azure 镜像",
        "镜像撤销自动联动 Terraform 策略告警阻断部署",
        "SBOM 物料清单与 CIS Level 2 基线签名归档",
      ],
      en: [
        "Parallel builds for AWS AMI, GCP, and Azure targets",
        "Revoked image versions flag downstream Terraform workspaces",
        "Signed SBOM attestations and CIS Level 2 compliance gates",
      ],
    },
  },
  {
    id: "boundary",
    name: "Boundary",
    tone: "boundary",
    accentVar: "var(--hls-prod-boundary)",
    inkOnAccentVar: "var(--hls-ink-on-boundary)",
    icon: Shield,
    stage: { zh: "零信任会话访问", en: "Access" },
    headline: {
      zh: "无需 VPN 或堡垒机的身份化基础设施会话代理",
      en: "Identity-based session access without VPNs or bastion hosts",
    },
    summary: {
      zh: "按 OIDC 身份动态授权 SSH、RDS 与 Kubernetes API 访问，结合 Vault 实时注入会话凭据并全程录像审计。",
      en: "Broker SSH, PostgreSQL, and Kubernetes sessions dynamically using OIDC identity, injected Vault credentials, and session recording.",
    },
    metrics: [
      { label: { zh: "受保护目标", en: "Protected Targets" }, value: "840" },
      { label: { zh: "暴露堡垒机", en: "Public Bastions" }, value: "0" },
      { label: { zh: "会话审计覆盖", en: "Session Audit" }, value: "100%" },
    ],
    cliCmd: "boundary connect postgres -target-id ttcp_prod_ledger_ro",
    hclSnippet: `resource "boundary_target" "prod_ledger_db" {
  name                     = "prod-ledger-postgres"
  type                     = "tcp"
  default_port             = 5432
  session_max_seconds      = 1800
  brokered_credential_source_ids = [boundary_credential_library_vault.db_ro.id]
}`,
    highlights: {
      zh: [
        "彻底下线公网 SSH 堡垒机与静态 VPN 密钥",
        "与 Vault 联动注入临时数据库凭据，终端不可见明文",
        "支持 SSH / RDP 会话录像与回放审计",
      ],
      en: [
        "Eliminate public bastion hosts and static VPN profiles",
        "Inject ephemeral Vault credentials invisible to client hosts",
        "Full SSH session recording with immutable playback logs",
      ],
    },
  },
];

const REGIONS = [
  {
    id: "us-east-1",
    cloud: "AWS",
    status: "Operational",
    syncMs: "14 ms",
    workspaces: 62,
    vaultClusters: 4,
  },
  {
    id: "eu-central-1",
    cloud: "AWS",
    status: "Operational",
    syncMs: "18 ms",
    workspaces: 54,
    vaultClusters: 3,
  },
  {
    id: "europe-west3",
    cloud: "GCP",
    status: "Operational",
    syncMs: "21 ms",
    workspaces: 19,
    vaultClusters: 2,
  },
  {
    id: "eastus2",
    cloud: "Azure",
    status: "Operational",
    syncMs: "19 ms",
    workspaces: 13,
    vaultClusters: 1,
  },
];

export default function HashiCorpHeliosLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState<ProductId>("terraform");
  const [productsMenuOpen, setProductsMenuOpen] = React.useState(false);
  const [selectedCloud, setSelectedCloud] = React.useState<"ALL" | "AWS" | "GCP" | "Azure">("ALL");
  const [simulatingPlan, setSimulatingPlan] = React.useState(false);
  const [planMessage, setPlanMessage] = React.useState<string | null>(null);

  const active = LIFECYCLE_PRODUCTS.find((p) => p.id === activeId) ?? LIFECYCLE_PRODUCTS[0];
  const visibleRegions =
    selectedCloud === "ALL" ? REGIONS : REGIONS.filter((r) => r.cloud === selectedCloud);

  const runQuickPlan = () => {
    setSimulatingPlan(true);
    setPlanMessage(null);
    window.setTimeout(() => {
      setSimulatingPlan(false);
      setPlanMessage(
        isZh
          ? `${active.name} 预检完成：18/18 Sentinel 策略通过，无漂移阻塞。`
          : `${active.name} dry-run verified: 18/18 Sentinel checks passed, zero drift blocks.`
      );
    }, 480);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--hls-bg)",
        color: "var(--hls-ink)",
        fontFamily: "var(--hls-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Full-Width Stark #000000 HCP Navigation Header */}
      <header
        style={{
          backgroundColor: "var(--hls-chrome-bg)",
          color: "var(--hls-chrome-ink)",
          borderColor: "var(--hls-chrome-border)",
        }}
        className="relative border-b"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <HeliosPrismMark className="h-7 w-7" inverted />
              <div className="leading-none">
                <div
                  style={{ fontFamily: "var(--hls-font-display)" }}
                  className="text-sm font-bold tracking-[-0.01em]"
                >
                  HashiCorp
                </div>
                <div
                  style={{ color: "var(--hls-chrome-muted)", fontFamily: "var(--hls-font-mono)" }}
                  className="mt-0.5 text-[9.5px] tracking-[0.08em]"
                >
                  CLOUD PLATFORM
                </div>
              </div>
            </div>

            <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
              <button
                type="button"
                aria-expanded={productsMenuOpen}
                onClick={() => setProductsMenuOpen((v) => !v)}
                style={{
                  backgroundColor: productsMenuOpen ? "var(--hls-chrome-hover)" : "transparent",
                  color: "var(--hls-chrome-ink)",
                  borderRadius: "var(--hls-radius-sm)",
                }}
                className="hls-btn-motion hls-focus-ring cursor-pointer px-2.5 py-1.5 text-xs font-medium"
              >
                {isZh ? "产品矩阵" : "Products"}
              </button>
              {[
                { zh: "HCP 云平台", en: "HCP Cloud" },
                { zh: "开发者文档", en: "Docs" },
                { zh: "模块注册表", en: "Registry" },
                { zh: "定价方案", en: "Pricing" },
              ].map((link) => (
                <a
                  key={link.en}
                  href={`#${link.en.toLowerCase().replace(/\s+/g, "-")}`}
                  onClick={(e) => e.preventDefault()}
                  style={{ color: "var(--hls-chrome-muted)", borderRadius: "var(--hls-radius-sm)" }}
                  className="hls-btn-motion hls-focus-ring px-2.5 py-1.5 text-xs font-medium hover:text-[#ffffff]"
                >
                  {isZh ? link.zh : link.en}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              style={{
                color: "var(--hls-chrome-ink)",
                borderColor: "var(--hls-chrome-border)",
                borderRadius: "var(--hls-radius-md)",
              }}
              className="hls-btn-motion hls-focus-ring hidden cursor-pointer border px-3 py-1.5 text-xs font-medium hover:bg-[#1a1d26] sm:inline-flex"
            >
              {isZh ? "登录控制台" : "Sign in"}
            </button>
            <HlsButton variant="primary" size="sm" onClick={runQuickPlan} loading={simulatingPlan}>
              <span>{isZh ? "免费启动 HCP" : "Start HCP Free"}</span>
              {!simulatingPlan && <HlsIcon icon={ArrowRight} size="xs" />}
            </HlsButton>
          </div>
        </div>

        {/* Interactive Products Switcher Strip */}
        {productsMenuOpen && (
          <div
            style={{
              backgroundColor: "var(--hls-chrome-surface)",
              borderColor: "var(--hls-chrome-border)",
            }}
            className="hls-panel-in border-t"
          >
            <div className="mx-auto grid max-w-6xl gap-2 px-4 py-3 sm:grid-cols-3 sm:px-6 lg:grid-cols-6 lg:px-8">
              {LIFECYCLE_PRODUCTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setActiveId(p.id);
                    setProductsMenuOpen(false);
                  }}
                  style={{
                    backgroundColor: activeId === p.id ? "var(--hls-chrome-hover)" : "transparent",
                    borderColor: activeId === p.id ? p.accentVar : "var(--hls-chrome-border)",
                    borderRadius: "var(--hls-radius-md)",
                  }}
                  className="hls-btn-motion hls-focus-ring flex cursor-pointer items-center gap-2 border p-2 text-left"
                >
                  <span
                    style={{ backgroundColor: p.accentVar, color: p.inkOnAccentVar }}
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[4px]"
                  >
                    <HlsIcon icon={p.icon} size="xs" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold text-[#ffffff]">{p.name}</div>
                    <div
                      style={{ color: "var(--hls-chrome-muted)" }}
                      className="truncate text-[10px]"
                    >
                      {p.stage[isZh ? "zh" : "en"]}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Bold Editorial Dark-Chrome Hero Band */}
      <section
        style={{
          backgroundColor: "var(--hls-chrome-bg)",
          color: "var(--hls-chrome-ink)",
          borderColor: "var(--hls-chrome-border)",
        }}
        className="border-b"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-14">
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span
                style={{
                  backgroundColor: "var(--hls-chrome-surface)",
                  borderColor: "var(--hls-chrome-border)",
                  fontFamily: "var(--hls-font-mono)",
                }}
                className="inline-flex items-center gap-2 rounded-[4px] border px-2.5 py-1 text-[11px] font-medium text-[#ffffff]"
              >
                <span
                  style={{ backgroundColor: active.accentVar }}
                  className="hls-pulse-run h-2 w-2 rounded-full"
                />
                <span>
                  {isZh ? "The Infrastructure Cloud · HCP 平台" : "The Infrastructure Cloud · HCP"}
                </span>
              </span>
            </div>

            <h1
              style={{ fontFamily: "var(--hls-font-display)" }}
              className="text-3xl leading-[1.08] font-bold tracking-[-0.03em] text-[#ffffff] sm:text-5xl"
            >
              {isZh ? (
                <>
                  以代码统一治理
                  <br />
                  多云基础设施生命周期
                </>
              ) : (
                <>
                  Automate the full
                  <br />
                  infrastructure lifecycle.
                </>
              )}
            </h1>

            <p
              style={{ color: "var(--hls-chrome-muted)" }}
              className="max-w-xl text-sm leading-relaxed"
            >
              {isZh
                ? "在统一控制平面内串联 Terraform 编排、Vault 动态密钥、Consul 零信任网格、Nomad 异构调度与 Packer 黄金镜像，让每次变更可验证、可回滚、符合合规门禁。"
                : "Unify Terraform provisioning, Vault dynamic secrets, Consul zero-trust networking, Nomad orchestration, and Packer golden images under one policy-enforced cloud plane."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <HlsButton
                variant="primary"
                size="lg"
                loading={simulatingPlan}
                onClick={runQuickPlan}
              >
                {!simulatingPlan && <HlsIcon icon={Play} size="sm" />}
                <span>{isZh ? "运行在线 Plan 预检" : "Run Live Plan Check"}</span>
              </HlsButton>
              <button
                type="button"
                onClick={() => setActiveId(activeId === "terraform" ? "vault" : "terraform")}
                style={{
                  backgroundColor: "var(--hls-chrome-surface)",
                  borderColor: "var(--hls-chrome-border)",
                  color: "var(--hls-chrome-ink)",
                  borderRadius: "var(--hls-radius-md)",
                }}
                className="hls-btn-motion hls-focus-ring inline-flex h-10 cursor-pointer items-center gap-2 border px-4 text-sm font-medium hover:bg-[#222633]"
              >
                <HlsIcon icon={Terminal} size="sm" />
                <span>{isZh ? "查看 CLI & HCL 示例" : "Inspect HCL & CLI"}</span>
              </button>
            </div>

            {planMessage && (
              <div
                style={{
                  backgroundColor: "var(--hls-chrome-surface)",
                  borderColor: "var(--hls-prod-nomad)",
                  borderRadius: "var(--hls-radius-md)",
                }}
                className="hls-panel-in flex items-center gap-2 border-l-[3px] px-3 py-2 text-xs text-[#6be3a8]"
              >
                <HlsIcon icon={CheckCircle2} size="sm" />
                <span>{planMessage}</span>
              </div>
            )}
          </div>

          {/* Right: Live Multi-Product Terminal & HCL Spec Card */}
          <div className="min-w-0 lg:col-span-6">
            <div
              style={{
                backgroundColor: "var(--hls-chrome-surface)",
                borderColor: "var(--hls-chrome-border)",
                borderTopColor: active.accentVar,
                borderTopWidth: "3px",
                borderRadius: "var(--hls-radius-lg)",
              }}
              className="overflow-hidden border"
            >
              <div
                style={{ borderColor: "var(--hls-chrome-border)" }}
                className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
              >
                <div className="flex items-center gap-2">
                  <span
                    style={{ backgroundColor: active.accentVar, color: active.inkOnAccentVar }}
                    className="inline-flex h-5 w-5 items-center justify-center rounded-[3px]"
                  >
                    <HlsIcon icon={active.icon} size="xs" />
                  </span>
                  <span
                    style={{ fontFamily: "var(--hls-font-mono)" }}
                    className="text-xs font-semibold text-[#ffffff]"
                  >
                    {active.name.toLowerCase()}.hcl
                  </span>
                </div>
                <span
                  style={{
                    backgroundColor: active.accentVar,
                    color: active.inkOnAccentVar,
                    borderRadius: "var(--hls-radius-sm)",
                    fontFamily: "var(--hls-font-mono)",
                  }}
                  className="px-2 py-0.5 text-[10px] font-bold uppercase"
                >
                  {active.stage[isZh ? "zh" : "en"]}
                </span>
              </div>

              <pre
                style={{
                  fontFamily: "var(--hls-font-mono)",
                  color: "#e6ecf7",
                }}
                className="overflow-x-auto p-4 text-xs leading-relaxed"
              >
                {active.hclSnippet}
              </pre>

              <div
                style={{
                  backgroundColor: "#0a0c10",
                  borderColor: "var(--hls-chrome-border)",
                  fontFamily: "var(--hls-font-mono)",
                }}
                className="flex items-center justify-between gap-2 border-t px-4 py-2.5 text-[11px]"
              >
                <span className="truncate text-[#a8b0be]">
                  <span className="text-[#06d092]">$</span> {active.cliCmd}
                </span>
                <span className="shrink-0 text-[10px] font-semibold text-[#6be3a8]">EXIT 0</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Neutral Canvas: Interactive 6-Product Lifecycle Suite */}
      <main className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <section className="space-y-4">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <div
                style={{ color: "var(--hls-ink-muted)", fontFamily: "var(--hls-font-mono)" }}
                className="text-[11px] font-semibold uppercase tracking-[0.1em]"
              >
                {isZh ? "基础设施生命周期产品矩阵" : "INFRASTRUCTURE LIFECYCLE SUITE"}
              </div>
              <h2
                style={{ fontFamily: "var(--hls-font-display)" }}
                className="mt-1 text-xl font-bold tracking-[-0.02em] sm:text-2xl"
              >
                {isZh
                  ? "六大产品域，一套统一控制平面语法"
                  : "Six specialized engines, one unified control plane"}
              </h2>
            </div>
            <span style={{ color: "var(--hls-ink-muted)" }} className="text-xs">
              {isZh
                ? "点击下方产品标签实时切换配置与指标"
                : "Select any product tab to switch live HCL and metrics"}
            </span>
          </div>

          {/* 6 Official Product Switcher Tabs */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
            {LIFECYCLE_PRODUCTS.map((prod) => {
              const selected = prod.id === active.id;
              return (
                <button
                  key={prod.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveId(prod.id)}
                  style={{
                    backgroundColor: "var(--hls-surface)",
                    borderColor: selected ? prod.accentVar : "var(--hls-border)",
                    borderTopColor: prod.accentVar,
                    borderTopWidth: "3px",
                    borderRadius: "var(--hls-radius-md)",
                    boxShadow: selected ? "var(--hls-shadow-mid)" : "var(--hls-shadow-low)",
                  }}
                  className="hls-btn-motion hls-focus-ring flex min-w-0 cursor-pointer flex-col gap-2 border p-3 text-left"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      style={{
                        backgroundColor: prod.accentVar,
                        color: prod.inkOnAccentVar,
                        borderRadius: "var(--hls-radius-sm)",
                      }}
                      className="inline-flex h-6 w-6 items-center justify-center"
                    >
                      <HlsIcon icon={prod.icon} size="xs" />
                    </span>
                    <span
                      style={{ color: "var(--hls-ink-muted)", fontFamily: "var(--hls-font-mono)" }}
                      className="text-[10px] uppercase"
                    >
                      {prod.stage.en}
                    </span>
                  </div>
                  <div>
                    <div className="text-xs font-bold">{prod.name}</div>
                    <div
                      style={{ color: "var(--hls-ink-muted)" }}
                      className="truncate text-[10.5px]"
                    >
                      {prod.metrics[0].value} {prod.metrics[0].label[isZh ? "zh" : "en"]}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Product Architectural Detail Band */}
          <HlsCard
            accentColor={active.accentVar}
            elevated
            bodyClassName="grid gap-6 p-5 lg:grid-cols-12"
          >
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <HlsBadge tone={active.tone} solid>
                  {active.name}
                </HlsBadge>
                <HlsBadge tone="neutral">{active.stage[isZh ? "zh" : "en"]}</HlsBadge>
              </div>
              <h3
                style={{ fontFamily: "var(--hls-font-display)" }}
                className="text-lg font-bold tracking-[-0.02em] sm:text-xl"
              >
                {active.headline[isZh ? "zh" : "en"]}
              </h3>
              <p
                style={{ color: "var(--hls-ink-secondary)" }}
                className="text-xs leading-relaxed sm:text-sm"
              >
                {active.summary[isZh ? "zh" : "en"]}
              </p>

              <ul className="space-y-2">
                {active.highlights[isZh ? "zh" : "en"].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs">
                    <span style={{ color: "var(--hls-success-ink)" }} className="mt-0.5 shrink-0">
                      <HlsIcon icon={CheckCircle2} size="sm" />
                    </span>
                    <span style={{ color: "var(--hls-ink-secondary)" }}>{item}</span>
                  </li>
                ))}
              </ul>

              <HlsCopySnippet
                code={active.cliCmd}
                copyLabel={isZh ? "复制命令" : "Copy CLI"}
                copiedLabel={isZh ? "已复制" : "Copied"}
              />
            </div>

            <div className="flex min-w-0 flex-col justify-between gap-3 lg:col-span-5">
              <div className="grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                {active.metrics.map((m) => (
                  <div
                    key={m.label.en}
                    style={{
                      backgroundColor: "var(--hls-surface-subtle)",
                      borderColor: "var(--hls-border)",
                      borderRadius: "var(--hls-radius-md)",
                    }}
                    className="flex items-center justify-between border px-3.5 py-3"
                  >
                    <span style={{ color: "var(--hls-ink-muted)" }} className="text-xs font-medium">
                      {m.label[isZh ? "zh" : "en"]}
                    </span>
                    <span
                      style={{ fontFamily: "var(--hls-font-mono)" }}
                      className="hls-tabular text-base font-bold"
                    >
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
              <div
                style={{
                  backgroundColor: "var(--hls-surface-code)",
                  borderColor: "var(--hls-border)",
                  borderRadius: "var(--hls-radius-md)",
                }}
                className="flex items-center justify-between gap-2 border px-3.5 py-2.5 text-xs"
              >
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <HlsIcon icon={ShieldCheck} size="sm" />
                  <span>
                    {isZh ? "Sentinel 策略托管已启用" : "Sentinel Policy Guardrails Active"}
                  </span>
                </span>
                <HlsBadge tone="success" dot>
                  PASS
                </HlsBadge>
              </div>
            </div>
          </HlsCard>
        </section>

        {/* Multi-Region Cloud Architecture & Telemetry Strip */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div
                style={{ color: "var(--hls-ink-muted)", fontFamily: "var(--hls-font-mono)" }}
                className="text-[11px] font-semibold uppercase tracking-[0.1em]"
              >
                {isZh ? "多区域控制平面遥测" : "MULTI-REGION ARCHITECTURE TELEMETRY"}
              </div>
              <h2
                style={{ fontFamily: "var(--hls-font-display)" }}
                className="mt-1 text-lg font-bold tracking-[-0.02em]"
              >
                {isZh
                  ? "跨云状态复制与托管 Vault 集群拓扑"
                  : "Cross-cloud state replication & managed clusters"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(["ALL", "AWS", "GCP", "Azure"] as const).map((cloud) => (
                <HlsBadge
                  key={cloud}
                  tone={selectedCloud === cloud ? "action" : "neutral"}
                  interactive
                  selected={selectedCloud === cloud}
                  onClick={() => setSelectedCloud(cloud)}
                >
                  {cloud === "ALL" ? (isZh ? "全部云厂商" : "All Clouds") : cloud}
                </HlsBadge>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {visibleRegions.map((reg) => (
              <div
                key={reg.id}
                style={{
                  backgroundColor: "var(--hls-surface)",
                  borderColor: "var(--hls-border)",
                  borderRadius: "var(--hls-radius-lg)",
                  boxShadow: "var(--hls-shadow-low)",
                }}
                className="space-y-3 border p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                    <HlsIcon icon={Globe} size="sm" />
                    <span style={{ fontFamily: "var(--hls-font-mono)" }}>{reg.id}</span>
                  </span>
                  <HlsBadge tone="neutral">{reg.cloud}</HlsBadge>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div
                    style={{
                      backgroundColor: "var(--hls-surface-code)",
                      borderRadius: "var(--hls-radius-sm)",
                    }}
                    className="p-2"
                  >
                    <div style={{ color: "var(--hls-ink-muted)" }} className="text-[10px]">
                      {isZh ? "工作区" : "Workspaces"}
                    </div>
                    <div
                      style={{ fontFamily: "var(--hls-font-mono)" }}
                      className="hls-tabular font-semibold"
                    >
                      {reg.workspaces}
                    </div>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--hls-surface-code)",
                      borderRadius: "var(--hls-radius-sm)",
                    }}
                    className="p-2"
                  >
                    <div style={{ color: "var(--hls-ink-muted)" }} className="text-[10px]">
                      {isZh ? "复制延迟" : "State Sync"}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--hls-font-mono)",
                        color: "var(--hls-success-ink)",
                      }}
                      className="hls-tabular font-semibold"
                    >
                      {reg.syncMs}
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span
                    style={{ color: "var(--hls-ink-muted)" }}
                    className="inline-flex items-center gap-1"
                  >
                    <HlsIcon icon={Cloud} size="xs" />
                    <span>{reg.vaultClusters} Vault HSM</span>
                  </span>
                  <HlsBadge tone="success" dot>
                    {reg.status}
                  </HlsBadge>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Full Multi-Column Developer Footer */}
      <footer
        style={{
          backgroundColor: "var(--hls-chrome-bg)",
          color: "var(--hls-chrome-ink)",
          borderColor: "var(--hls-chrome-border)",
        }}
        className="mt-4 border-t"
      >
        <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            <div className="space-y-3 lg:col-span-2">
              <div className="flex items-center gap-2.5">
                <HeliosPrismMark className="h-6 w-6" inverted />
                <span
                  style={{ fontFamily: "var(--hls-font-display)" }}
                  className="text-sm font-bold"
                >
                  HashiCorp Cloud Platform
                </span>
              </div>
              <p
                style={{ color: "var(--hls-chrome-muted)" }}
                className="max-w-xs text-xs leading-relaxed"
              >
                {isZh
                  ? "面向现代多云团队的基础设施编排、密钥托管、服务网格与零信任访问控制平面。"
                  : "Consistent provisioning, secrets management, service networking, and zero-trust access for multi-cloud engineering teams."}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {LIFECYCLE_PRODUCTS.map((p) => (
                  <span
                    key={p.id}
                    style={{ backgroundColor: p.accentVar }}
                    className="h-2 w-5 rounded-[2px]"
                    title={p.name}
                  />
                ))}
              </div>
            </div>

            {[
              {
                heading: isZh ? "核心产品" : "Products",
                links: [
                  "HCP Terraform",
                  "HCP Vault Secrets",
                  "HCP Consul",
                  "HCP Packer",
                  "Nomad",
                  "Boundary",
                ],
              },
              {
                heading: isZh ? "开发者资源" : "Developers",
                links: [
                  isZh ? "文档中心" : "Documentation",
                  isZh ? "Terraform 模块库" : "Terraform Registry",
                  isZh ? "HCL 语言参考" : "HCL Language Spec",
                  isZh ? "Sentinel 策略库" : "Sentinel Policies",
                ],
              },
              {
                heading: isZh ? "合规与状态" : "Trust & Status",
                links: [
                  isZh ? "全球节点状态 · 99.99%" : "HCP Status · 99.99%",
                  "SOC 2 Type II & ISO 27001",
                  isZh ? "安全公告与响应" : "Security Advisories",
                  isZh ? "架构参考蓝图" : "Reference Architectures",
                ],
              },
            ].map((col) => (
              <div key={col.heading} className="space-y-2.5">
                <div className="text-xs font-semibold text-[#ffffff]">{col.heading}</div>
                <ul className="space-y-1.5">
                  {col.links.map((label) => (
                    <li key={label}>
                      <a
                        href="#hcp"
                        onClick={(e) => e.preventDefault()}
                        style={{ color: "var(--hls-chrome-muted)" }}
                        className="text-xs transition-colors hover:text-[#ffffff]"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            style={{
              borderColor: "var(--hls-chrome-border)",
              color: "var(--hls-chrome-muted)",
              fontFamily: "var(--hls-font-mono)",
            }}
            className="flex flex-wrap items-center justify-between gap-2 border-t pt-5 text-[11px]"
          >
            <span>HCP Control Plane · Helios UI Reference</span>
            <span className="inline-flex items-center gap-1.5 text-[#6be3a8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#06d092]" />
              <span>All Regions Operational</span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
