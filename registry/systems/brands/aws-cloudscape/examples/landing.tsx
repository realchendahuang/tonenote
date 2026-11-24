import {
  Activity,
  ArrowRight,
  Bell,
  Check,
  Copy,
  Cpu,
  Database,
  DollarSign,
  Globe,
  HardDrive,
  Plus,
  Search,
  Server,
  ShieldCheck,
  Star,
  User,
  X,
} from "lucide-react";
import * as React from "react";
import {
  CldButton,
  CldContainer,
  CldFlashbar,
  type CldFlashTone,
  CldIcon,
  CldKeyValuePairs,
  CldStatusIndicator,
  type CldStatusType,
  StrataGridMark,
} from "../primitives";

interface RegionData {
  id: string;
  name: { zh: string; en: string };
  nodes: number;
  capacity: number;
  latencyMs: number;
  cpuAvg: string;
  storage: string;
  health: CldStatusType;
  vpcId: string;
  monthlySpend: number;
  monthlyForecast: number;
  monthlyBars: number[];
  dailyBars: number[];
  openIssues: Array<{
    id: string;
    service: string;
    title: { zh: string; en: string };
    status: CldStatusType;
    time: string;
  }>;
  scheduled: Array<{
    id: string;
    service: string;
    title: { zh: string; en: string };
    window: string;
  }>;
}

const REGIONS: RegionData[] = [
  {
    id: "us-east-1",
    name: { zh: "美东 · 弗吉尼亚", en: "US East (N. Virginia)" },
    nodes: 148,
    capacity: 150,
    latencyMs: 14,
    cpuAvg: "42.6%",
    storage: "84.2 TiB",
    health: "running",
    vpcId: "vpc-0a91f4c2",
    monthlySpend: 18420,
    monthlyForecast: 21950,
    monthlyBars: [54, 62, 58, 71, 69, 82],
    dailyBars: [61, 65, 59, 72, 74, 68, 77],
    openIssues: [
      {
        id: "EVT-104",
        service: "Elastic Compute",
        title: {
          zh: "us-east-1b 实例组 CPU 均值短暂超过 78%，已触发弹性预热",
          en: "Elevated CPU average (>78%) in us-east-1b; warm pool scaling active",
        },
        status: "warning",
        time: "12m ago",
      },
    ],
    scheduled: [
      {
        id: "CHG-301",
        service: "Managed DB",
        title: {
          zh: "PostgreSQL 16.4 零中断补丁窗口",
          en: "PostgreSQL 16.4 zero-downtime minor patch",
        },
        window: "Sun 02:00 UTC",
      },
    ],
  },
  {
    id: "eu-central-1",
    name: { zh: "欧洲 · 法兰克福", en: "Europe (Frankfurt)" },
    nodes: 62,
    capacity: 64,
    latencyMs: 28,
    cpuAvg: "78.4%",
    storage: "39.0 TiB",
    health: "warning",
    vpcId: "vpc-0f42d81a",
    monthlySpend: 9640,
    monthlyForecast: 12400,
    monthlyBars: [41, 46, 52, 64, 73, 88],
    dailyBars: [72, 76, 80, 79, 84, 82, 86],
    openIssues: [
      {
        id: "EVT-208",
        service: "VPC NAT Mesh",
        title: {
          zh: "eu-central-1a 出口吞吐接近单网关配额上限 (84%)",
          en: "eu-central-1a NAT egress nearing single-gateway quota (84%)",
        },
        status: "warning",
        time: "6m ago",
      },
      {
        id: "EVT-211",
        service: "Object Store",
        title: {
          zh: "跨区复制队列延迟升高至 380ms，正在自动分流",
          en: "Cross-region replication queue latency at 380ms; rebalancing active",
        },
        status: "info",
        time: "24m ago",
      },
    ],
    scheduled: [
      {
        id: "CHG-318",
        service: "Elastic Compute",
        title: {
          zh: "arm64 Hypervisor 固件热升级",
          en: "arm64 hypervisor live firmware update",
        },
        window: "Tue 03:30 UTC",
      },
    ],
  },
  {
    id: "ap-northeast-1",
    name: { zh: "亚太 · 东京", en: "Asia Pacific (Tokyo)" },
    nodes: 96,
    capacity: 96,
    latencyMs: 19,
    cpuAvg: "36.1%",
    storage: "51.8 TiB",
    health: "running",
    vpcId: "vpc-07c3b9e0",
    monthlySpend: 13180,
    monthlyForecast: 15290,
    monthlyBars: [48, 51, 49, 55, 58, 63],
    dailyBars: [45, 49, 52, 48, 54, 51, 56],
    openIssues: [],
    scheduled: [
      {
        id: "CHG-324",
        service: "CloudWatch Ops",
        title: {
          zh: "指标聚合分片扩容",
          en: "Metrics ingestion shard expansion",
        },
        window: "Thu 01:00 UTC",
      },
    ],
  },
];

interface ServiceItem {
  id: string;
  code: string;
  name: { zh: string; en: string };
  category: { zh: string; en: string };
  meta: string;
  accent: "orange" | "blue";
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  status: CldStatusType;
}

const SERVICES: ServiceItem[] = [
  {
    id: "compute",
    code: "EC2",
    name: { zh: "弹性计算节点 (Compute)", en: "Elastic Compute (EC2)" },
    category: { zh: "计算", en: "Compute" },
    meta: "306 vCPU · arm64",
    accent: "orange",
    icon: Cpu,
    status: "running",
  },
  {
    id: "object",
    code: "S3",
    name: { zh: "对象存储桶 (Object Store)", en: "Object Storage (S3)" },
    category: { zh: "存储", en: "Storage" },
    meta: "42 Buckets · 175 TiB",
    accent: "orange",
    icon: HardDrive,
    status: "running",
  },
  {
    id: "db",
    code: "RDS",
    name: { zh: "托管关系数据库 (Managed DB)", en: "Managed Databases (RDS)" },
    category: { zh: "数据库", en: "Database" },
    meta: "6 Multi-AZ Clusters",
    accent: "blue",
    icon: Database,
    status: "running",
  },
  {
    id: "vpc",
    code: "VPC",
    name: { zh: "虚拟私有云 (VPC Mesh)", en: "Virtual Private Cloud (VPC)" },
    category: { zh: "网络", en: "Networking" },
    meta: "14 Subnets · 4 NAT",
    accent: "blue",
    icon: Globe,
    status: "info",
  },
  {
    id: "iam",
    code: "IAM",
    name: { zh: "身份与访问管理 (IAM)", en: "Identity & Access (IAM)" },
    category: { zh: "安全", en: "Security" },
    meta: "42 Roles · MFA Enforced",
    accent: "orange",
    icon: ShieldCheck,
    status: "running",
  },
  {
    id: "ops",
    code: "CW",
    name: { zh: "可观测告警中心 (CloudWatch)", en: "Telemetry & Alarms (CW)" },
    category: { zh: "监控", en: "Observability" },
    meta: "128 Metrics · 2 Alarms",
    accent: "blue",
    icon: Activity,
    status: "warning",
  },
];

const BLUEPRINTS = [
  {
    id: "web",
    label: { zh: "Web 服务集群 (arm64)", en: "Web Service Cluster (arm64)" },
    type: "c7g.2xlarge",
    cost: "$0.29/hr",
  },
  {
    id: "gpu",
    label: { zh: "AI 推理计算组 (GPU)", en: "AI Inference Node Group" },
    type: "g5.4xlarge",
    cost: "$1.62/hr",
  },
  {
    id: "pg",
    label: { zh: "高可用托管数据库 (Multi-AZ)", en: "Multi-AZ Managed Postgres" },
    type: "db.r7g.xlarge",
    cost: "$0.48/hr",
  },
] as const;

export default function CloudscapeLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [regionIdx, setRegionIdx] = React.useState(0);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [notifOpen, setNotifOpen] = React.useState(false);
  const [accountOpen, setAccountOpen] = React.useState(false);
  const [unreadNotifs, setUnreadNotifs] = React.useState(2);
  const [copiedAcct, setCopiedAcct] = React.useState(false);

  const [favorites, setFavorites] = React.useState<string[]>(["compute", "object", "vpc"]);
  const [highlightedSvc, setHighlightedSvc] = React.useState<string | null>(null);
  const [healthTab, setHealthTab] = React.useState<"issues" | "scheduled">("issues");
  const [costPeriod, setCostPeriod] = React.useState<"monthly" | "daily">("monthly");
  const [selectedBarIdx, setSelectedBarIdx] = React.useState<number | null>(null);

  const [wizardOpen, setWizardOpen] = React.useState(false);
  const [blueprintId, setBlueprintId] = React.useState<"web" | "gpu" | "pg">("web");
  const [stackName, setStackName] = React.useState("checkout-edge-v2");
  const [launching, setLaunching] = React.useState(false);
  const [extraNodesByRegion, setExtraNodesByRegion] = React.useState<Record<string, number>>({});

  const active = REGIONS[regionIdx];
  const activeNodes = active.nodes + (extraNodesByRegion[active.id] ?? 0);

  const [flashes, setFlashes] = React.useState<
    Array<{ id: string; tone: CldFlashTone; title: string; message: string }>
  >([]);

  React.useEffect(() => {
    setFlashes([
      {
        id: `reg-${active.id}`,
        tone: active.health === "warning" ? "warning" : "info",
        title:
          active.health === "warning"
            ? isZh
              ? "区域负载预警"
              : "Regional Load Advisory"
            : isZh
              ? "跨区服务健康"
              : "Regional Control Plane Operational",
        message:
          active.health === "warning"
            ? isZh
              ? `${active.id} CPU 均值达到 ${active.cpuAvg}，控制面延迟 ${active.latencyMs}ms，建议检查弹性伸缩组。`
              : `${active.id} CPU average is ${active.cpuAvg} (${active.latencyMs}ms control-plane latency); review auto-scaling policy.`
            : isZh
              ? `${active.id}（${active.name.zh}）计算、对象存储与 VPC 控制面延迟 ${active.latencyMs}ms，全部服务正常。`
              : `${active.id} (${active.name.en}) compute, object storage, and VPC control planes healthy at ${active.latencyMs}ms.`,
      },
    ]);
  }, [active, isZh]);

  const pushFlash = (tone: CldFlashTone, title: string, message: string) => {
    setFlashes((prev) => [{ id: `f-${Date.now()}`, tone, title, message }, ...prev.slice(0, 2)]);
  };

  const searchResults = SERVICES.filter(
    (s) =>
      !searchQuery.trim() ||
      s.name.zh.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.name.en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleFav = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleQuickLaunch = (e: React.FormEvent) => {
    e.preventDefault();
    const bp = BLUEPRINTS.find((b) => b.id === blueprintId) ?? BLUEPRINTS[0];
    setLaunching(true);
    window.setTimeout(() => {
      setLaunching(false);
      setWizardOpen(false);
      setExtraNodesByRegion((prev) => ({
        ...prev,
        [active.id]: (prev[active.id] ?? 0) + 2,
      }));
      pushFlash(
        "success",
        isZh ? "堆栈已启动" : "Stack Provisioned",
        isZh
          ? `${stackName || "prod-stack"} (${bp.type} × 2) 已部署至 ${active.id} (${active.vpcId})。`
          : `${stackName || "prod-stack"} (${bp.type} × 2) launched into ${active.id} (${active.vpcId}).`
      );
    }, 550);
  };

  const copyAccountId = () => {
    try {
      void navigator.clipboard?.writeText("8492-0114-3902");
    } catch {
      // Clipboard API may be unavailable in restricted frames
    }
    setCopiedAcct(true);
    window.setTimeout(() => setCopiedAcct(false), 1600);
  };

  const bars = costPeriod === "monthly" ? active.monthlyBars : active.dailyBars;
  const barLabels =
    costPeriod === "monthly"
      ? ["Jun", "Jul", "Aug", "Sep", "Oct", "Nov*"]
      : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun*"];
  const displaySpend =
    costPeriod === "monthly"
      ? `$${active.monthlySpend.toLocaleString()}`
      : `$${Math.round(active.monthlySpend / 30).toLocaleString()}`;
  const displayForecast =
    costPeriod === "monthly"
      ? `$${active.monthlyForecast.toLocaleString()}`
      : `$${Math.round(active.monthlyForecast / 30).toLocaleString()}`;

  return (
    <div
      style={{
        backgroundColor: "var(--cld-bg)",
        color: "var(--cld-ink)",
        fontFamily: "var(--cld-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-8"
    >
      {/* Persistent Slate-Blue TopNavigation Bar */}
      <nav
        aria-label={isZh ? "全局控制台导航" : "Global Console Navigation"}
        style={{
          backgroundColor: "var(--cld-nav-bg)",
          borderBottom: "1px solid var(--cld-nav-border)",
          color: "var(--cld-nav-ink)",
        }}
        className="relative z-20 flex flex-wrap items-center justify-between gap-2.5 px-4 py-2 sm:px-6"
      >
        <div className="flex items-center gap-2.5">
          <StrataGridMark className="h-7 w-7" />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-bold tracking-[-0.01em] sm:text-sm">
              <span>{isZh ? "层格云控制台" : "StrataGrid Cloud"}</span>
              <span
                style={{
                  backgroundColor: "var(--cld-orange)",
                  color: "#000716",
                  borderRadius: "var(--cld-radius-xs)",
                }}
                className="px-1.5 py-0.5 font-mono text-[9px] font-bold"
              >
                CONSOLE
              </span>
            </div>
          </div>
        </div>

        {/* Global Service Search Dropdown */}
        <div className="relative min-w-0 flex-1 sm:max-w-xs md:max-w-sm">
          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.08)",
              border: "1px solid var(--cld-nav-border)",
              borderRadius: "var(--cld-radius-md)",
            }}
            className="flex items-center gap-2 px-2.5 py-1.5"
          >
            <CldIcon icon={Search} size="xs" className="opacity-75" />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchOpen(true)}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setSearchOpen(true);
              }}
              placeholder={
                isZh ? "搜索云服务 (EC2, S3, VPC, IAM)…" : "Search services (EC2, S3, VPC, IAM)…"
              }
              style={{ color: "var(--cld-nav-ink)" }}
              className="w-full bg-transparent text-xs outline-none placeholder:text-[#9eb1c7]"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSearchOpen(false);
                }}
                aria-label="Clear search"
                className="cursor-pointer opacity-75 hover:opacity-100"
              >
                <CldIcon icon={X} size="xs" />
              </button>
            ) : null}
          </div>

          {searchOpen ? (
            <div
              style={{
                backgroundColor: "var(--cld-surface)",
                border: "1px solid var(--cld-border-strong)",
                borderRadius: "var(--cld-radius-md)",
                boxShadow: "var(--cld-shadow-drawer)",
                color: "var(--cld-ink)",
              }}
              className="cld-drawer-in absolute top-full right-0 left-0 z-30 mt-1.5 overflow-hidden p-1.5"
            >
              <div className="flex items-center justify-between px-2 py-1">
                <span
                  style={{ color: "var(--cld-ink-muted)" }}
                  className="text-[10px] font-bold tracking-[0.06em] uppercase"
                >
                  {isZh ? "匹配服务" : "Matching Services"} ({searchResults.length})
                </span>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  style={{ color: "var(--cld-blue-ink)" }}
                  className="cursor-pointer text-[10px] font-bold hover:underline"
                >
                  {isZh ? "关闭" : "Close"}
                </button>
              </div>
              {searchResults.length === 0 ? (
                <div
                  style={{ color: "var(--cld-ink-muted)" }}
                  className="px-2 py-3 text-center text-xs"
                >
                  {isZh ? "未找到匹配的云服务" : "No matching services"}
                </div>
              ) : (
                <div className="space-y-0.5">
                  {searchResults.map((svc) => (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => {
                        setHighlightedSvc(svc.id);
                        setSearchOpen(false);
                        setSearchQuery("");
                        pushFlash(
                          "info",
                          svc.name[locale],
                          isZh
                            ? `已在 ${active.id} 定位至 ${svc.code} 服务面板（${svc.meta}）。`
                            : `Jumped to ${svc.code} in ${active.id} (${svc.meta}).`
                        );
                      }}
                      className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-[6px] px-2 py-1.5 text-left text-xs transition-colors hover:bg-[var(--cld-surface-hover)]"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span
                          style={{
                            backgroundColor:
                              svc.accent === "orange"
                                ? "var(--cld-orange-soft)"
                                : "var(--cld-blue-soft)",
                            color:
                              svc.accent === "orange"
                                ? "var(--cld-orange-ink)"
                                : "var(--cld-blue-ink)",
                            borderRadius: "var(--cld-radius-xs)",
                            fontFamily: "var(--cld-font-mono)",
                          }}
                          className="px-1.5 py-0.5 text-[10px] font-bold"
                        >
                          {svc.code}
                        </span>
                        <span className="truncate font-semibold">{svc.name[locale]}</span>
                      </span>
                      <span
                        style={{
                          color: "var(--cld-ink-muted)",
                          fontFamily: "var(--cld-font-mono)",
                        }}
                        className="shrink-0 text-[10px]"
                      >
                        {svc.category[locale]}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : null}
        </div>

        {/* Region Switcher + Bell + Account Menu */}
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="flex items-center gap-1">
            {REGIONS.map((r, idx) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  setRegionIdx(idx);
                  setSelectedBarIdx(null);
                }}
                style={{
                  backgroundColor: idx === regionIdx ? "var(--cld-blue)" : "transparent",
                  color: idx === regionIdx ? "var(--cld-ink-on-blue)" : "var(--cld-nav-ink-muted)",
                  border: "1px solid var(--cld-nav-border)",
                  borderRadius: "var(--cld-radius-pill)",
                  fontFamily: "var(--cld-font-mono)",
                }}
                className="cld-btn-motion cld-focus-ring cursor-pointer px-2 py-1 text-[10px] font-semibold"
              >
                {r.id}
              </button>
            ))}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setNotifOpen((v) => !v);
                setAccountOpen(false);
              }}
              aria-label={isZh ? "通知中心" : "Notifications"}
              style={{
                border: "1px solid var(--cld-nav-border)",
                borderRadius: "var(--cld-radius-sm)",
                color: "var(--cld-nav-ink)",
              }}
              className="cld-focus-ring relative inline-flex h-7 w-7 cursor-pointer items-center justify-center"
            >
              <CldIcon icon={Bell} size="xs" />
              {unreadNotifs > 0 ? (
                <span
                  style={{ backgroundColor: "var(--cld-orange)" }}
                  className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full"
                />
              ) : null}
            </button>
            {notifOpen ? (
              <div
                style={{
                  backgroundColor: "var(--cld-surface)",
                  border: "1px solid var(--cld-border-strong)",
                  borderRadius: "var(--cld-radius-md)",
                  boxShadow: "var(--cld-shadow-drawer)",
                  color: "var(--cld-ink)",
                }}
                className="cld-drawer-in absolute top-full right-0 z-30 mt-1.5 w-64 space-y-2 p-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold">
                    {isZh ? "系统通告" : "Console Alerts"} ({unreadNotifs})
                  </span>
                  <button
                    type="button"
                    onClick={() => setUnreadNotifs(0)}
                    style={{ color: "var(--cld-blue-ink)" }}
                    className="cursor-pointer text-[11px] font-bold hover:underline"
                  >
                    {isZh ? "全部已读" : "Mark read"}
                  </button>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--cld-surface-alt)",
                    borderRadius: "var(--cld-radius-sm)",
                  }}
                  className="space-y-1 p-2 text-[11px]"
                >
                  <div className="font-bold">
                    {isZh ? "账务集群自动预热完成" : "Ledger pool warm-up complete"}
                  </div>
                  <div style={{ color: "var(--cld-ink-muted)" }}>{active.id} · 5m ago</div>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--cld-surface-alt)",
                    borderRadius: "var(--cld-radius-sm)",
                  }}
                  className="space-y-1 p-2 text-[11px]"
                >
                  <div className="font-bold">
                    {isZh ? "IAM 密钥轮换审计通过" : "IAM key rotation audit passed"}
                  </div>
                  <div style={{ color: "var(--cld-ink-muted)" }}>Global · 1h ago</div>
                </div>
              </div>
            ) : null}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setAccountOpen((v) => !v);
                setNotifOpen(false);
              }}
              style={{
                border: "1px solid var(--cld-nav-border)",
                borderRadius: "var(--cld-radius-pill)",
                color: "var(--cld-nav-ink)",
              }}
              className="cld-focus-ring inline-flex h-7 cursor-pointer items-center gap-1.5 px-2.5 text-[11px] font-semibold"
            >
              <CldIcon icon={User} size="xs" />
              <span className="hidden sm:inline">prod-admin</span>
            </button>
            {accountOpen ? (
              <div
                style={{
                  backgroundColor: "var(--cld-surface)",
                  border: "1px solid var(--cld-border-strong)",
                  borderRadius: "var(--cld-radius-md)",
                  boxShadow: "var(--cld-shadow-drawer)",
                  color: "var(--cld-ink)",
                }}
                className="cld-drawer-in absolute top-full right-0 z-30 mt-1.5 w-60 space-y-2.5 p-3 text-xs"
              >
                <div>
                  <div className="font-bold">StrataGrid Prod Root</div>
                  <div
                    style={{ fontFamily: "var(--cld-font-mono)", color: "var(--cld-ink-muted)" }}
                    className="text-[11px]"
                  >
                    8492-0114-3902
                  </div>
                </div>
                <CldButton variant="normal" size="sm" className="w-full" onClick={copyAccountId}>
                  <CldIcon icon={copiedAcct ? Check : Copy} size="xs" />
                  <span>
                    {copiedAcct
                      ? isZh
                        ? "已复制账号 ID"
                        : "Account ID Copied"
                      : isZh
                        ? "复制账号 ID"
                        : "Copy Account ID"}
                  </span>
                </CldButton>
              </div>
            ) : null}
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl space-y-4 px-4 pt-4 sm:px-6 lg:px-8">
        {/* Stacked Flashbar Region */}
        {flashes.length > 0 ? (
          <div className="space-y-2">
            {flashes.map((f) => (
              <CldFlashbar
                key={f.id}
                tone={f.tone}
                title={f.title}
                message={f.message}
                onDismiss={() => setFlashes((prev) => prev.filter((item) => item.id !== f.id))}
              />
            ))}
          </div>
        ) : null}

        {/* Console Home Header Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-lg font-bold tracking-[-0.02em] sm:text-xl">
              {isZh ? "控制台首页" : "Console Home"}
            </h1>
            <p style={{ color: "var(--cld-ink-muted)" }} className="text-xs">
              {active.name[locale]} ·{" "}
              <span style={{ fontFamily: "var(--cld-font-mono)" }}>
                {active.id} · {active.latencyMs}ms
              </span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <CldButton
              variant="normal"
              size="md"
              onClick={() => {
                setHighlightedSvc("compute");
                pushFlash(
                  "info",
                  isZh ? "容量指标已刷新" : "Telemetry Refreshed",
                  isZh
                    ? `${active.id} 当前运行 ${activeNodes}/${active.capacity} 个节点，平均 CPU ${active.cpuAvg}。`
                    : `${active.id} reports ${activeNodes}/${active.capacity} active nodes at ${active.cpuAvg} avg CPU.`
                );
              }}
            >
              <CldIcon icon={Activity} size="xs" />
              <span>{isZh ? "刷新区域遥测" : "Refresh Telemetry"}</span>
            </CldButton>
            <CldButton variant="primary" size="md" onClick={() => setWizardOpen((v) => !v)}>
              <CldIcon icon={Plus} size="xs" />
              <span>{isZh ? "快速启动向导" : "Quick Launch Wizard"}</span>
            </CldButton>
          </div>
        </div>

        {/* Inline Quick Launch Wizard Panel */}
        {wizardOpen ? (
          <CldContainer
            className="cld-drawer-in"
            title={isZh ? "快速部署计算堆栈向导" : "Quick Launch Infrastructure Wizard"}
            subtitle={`${active.id} · ${active.vpcId}`}
            actions={
              <CldButton variant="link" size="sm" onClick={() => setWizardOpen(false)}>
                <CldIcon icon={X} size="xs" />
                <span>{isZh ? "收起" : "Close"}</span>
              </CldButton>
            }
          >
            <form onSubmit={handleQuickLaunch} className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-3">
                {BLUEPRINTS.map((bp) => {
                  const selected = blueprintId === bp.id;
                  return (
                    <button
                      key={bp.id}
                      type="button"
                      onClick={() => setBlueprintId(bp.id)}
                      style={{
                        backgroundColor: selected
                          ? "var(--cld-surface-selected)"
                          : "var(--cld-surface-alt)",
                        border: selected
                          ? "1.5px solid var(--cld-blue)"
                          : "1px solid var(--cld-border)",
                        borderRadius: "var(--cld-radius-md)",
                      }}
                      className="cld-btn-motion cld-focus-ring cursor-pointer p-3 text-left"
                    >
                      <div className="text-xs font-bold">{bp.label[locale]}</div>
                      <div
                        style={{
                          fontFamily: "var(--cld-font-mono)",
                          color: "var(--cld-ink-muted)",
                        }}
                        className="mt-1 flex items-center justify-between text-[11px]"
                      >
                        <span>{bp.type}</span>
                        <span style={{ color: "var(--cld-orange-ink)" }} className="font-bold">
                          {bp.cost}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-end justify-between gap-3">
                <div className="min-w-0 flex-1 sm:max-w-xs">
                  <label htmlFor="cld-quick-stack" className="mb-1 block text-xs font-bold">
                    {isZh ? "堆栈名称" : "Stack Name"}
                  </label>
                  <div
                    style={{
                      backgroundColor: "var(--cld-surface)",
                      border: "1px solid var(--cld-border-strong)",
                      borderRadius: "var(--cld-radius-md)",
                    }}
                    className="cld-input-shell px-3 py-1.5"
                  >
                    <input
                      id="cld-quick-stack"
                      type="text"
                      value={stackName}
                      onChange={(e) => setStackName(e.target.value)}
                      style={{ fontFamily: "var(--cld-font-mono)", color: "var(--cld-ink)" }}
                      className="w-full bg-transparent text-xs outline-none"
                    />
                  </div>
                </div>
                <CldButton type="submit" variant="primary" loading={launching}>
                  <CldIcon icon={Server} size="xs" />
                  <span>
                    {launching
                      ? isZh
                        ? "正在下发模板…"
                        : "Provisioning…"
                      : isZh
                        ? "启动 2 个实例"
                        : "Launch 2 Instances"}
                  </span>
                  <CldIcon icon={ArrowRight} size="xs" />
                </CldButton>
              </div>
            </form>
          </CldContainer>
        ) : null}

        {/* Main Console Home Modular Grid */}
        <div className="grid items-start gap-4 lg:grid-cols-12">
          {/* Recently Visited Services */}
          <CldContainer
            className="min-w-0 lg:col-span-7"
            title={isZh ? "最近访问服务" : "Recently Visited Services"}
            subtitle={
              isZh
                ? `已收藏 ${favorites.length} 项 · 点击星标固定至常用栏`
                : `${favorites.length} pinned · Click star to pin service`
            }
          >
            <div className="grid gap-2.5 sm:grid-cols-2">
              {SERVICES.map((svc) => {
                const isFav = favorites.includes(svc.id);
                const isHi = highlightedSvc === svc.id;
                return (
                  <div
                    key={svc.id}
                    style={{
                      backgroundColor: isHi
                        ? "var(--cld-surface-selected)"
                        : "var(--cld-surface-alt)",
                      border: isHi ? "1.5px solid var(--cld-blue)" : "1px solid var(--cld-border)",
                      borderRadius: "var(--cld-radius-md)",
                    }}
                    className="flex items-center justify-between gap-2 p-3 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setHighlightedSvc(svc.id);
                        pushFlash(
                          "info",
                          svc.name[locale],
                          isZh ? `${active.id} · ${svc.meta}` : `${active.id} · ${svc.meta}`
                        );
                      }}
                      className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 text-left"
                    >
                      <span
                        style={{
                          backgroundColor:
                            svc.accent === "orange"
                              ? "var(--cld-orange-soft)"
                              : "var(--cld-blue-soft)",
                          color:
                            svc.accent === "orange"
                              ? "var(--cld-orange-ink)"
                              : "var(--cld-blue-ink)",
                          borderRadius: "var(--cld-radius-sm)",
                        }}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center"
                      >
                        <CldIcon icon={svc.icon} size="md" />
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold">{svc.name[locale]}</div>
                        <div
                          style={{
                            fontFamily: "var(--cld-font-mono)",
                            color: "var(--cld-ink-muted)",
                          }}
                          className="truncate text-[10px]"
                        >
                          {svc.meta}
                        </div>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleFav(svc.id)}
                      aria-label={isFav ? "Unpin service" : "Pin service"}
                      style={{
                        color: isFav ? "var(--cld-orange)" : "var(--cld-ink-muted)",
                      }}
                      className="cld-focus-ring shrink-0 cursor-pointer rounded-[4px] p-1"
                    >
                      <Star size={13} fill={isFav ? "currentColor" : "none"} />
                    </button>
                  </div>
                );
              })}
            </div>
          </CldContainer>

          {/* Service Health & Open Issues */}
          <CldContainer
            className="min-w-0 lg:col-span-5"
            title={isZh ? "服务健康与事件通告" : "Service Health & Open Issues"}
            subtitle={active.id}
            actions={
              <div className="flex items-center gap-1">
                {(
                  [
                    {
                      id: "issues",
                      label: isZh
                        ? `活跃事件 (${active.openIssues.length})`
                        : `Open (${active.openIssues.length})`,
                    },
                    {
                      id: "scheduled",
                      label: isZh
                        ? `维护计划 (${active.scheduled.length})`
                        : `Scheduled (${active.scheduled.length})`,
                    },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setHealthTab(t.id)}
                    style={{
                      backgroundColor:
                        healthTab === t.id ? "var(--cld-blue)" : "var(--cld-surface)",
                      color:
                        healthTab === t.id ? "var(--cld-ink-on-blue)" : "var(--cld-ink-secondary)",
                      border: "1px solid var(--cld-border)",
                      borderRadius: "var(--cld-radius-pill)",
                    }}
                    className="cld-btn-motion cld-focus-ring cursor-pointer px-2.5 py-0.5 text-[11px] font-bold"
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            }
          >
            {healthTab === "issues" ? (
              active.openIssues.length === 0 ? (
                <div
                  style={{
                    backgroundColor: "var(--cld-green-soft)",
                    border: "1px solid var(--cld-green)",
                    color: "var(--cld-green-ink)",
                    borderRadius: "var(--cld-radius-md)",
                  }}
                  className="space-y-1 p-3.5 text-xs"
                >
                  <div className="font-bold">
                    {isZh ? "当前区域无活跃故障事件" : "No open health issues in this region"}
                  </div>
                  <div className="opacity-90">
                    {isZh
                      ? `${active.id} 所有计算、存储与网络服务均在 SLA 目标内运行。`
                      : `All compute, storage, and networking planes in ${active.id} are operating within SLA.`}
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {active.openIssues.map((ev) => (
                    <div
                      key={ev.id}
                      style={{
                        backgroundColor: "var(--cld-surface-alt)",
                        border: "1px solid var(--cld-border)",
                        borderRadius: "var(--cld-radius-md)",
                      }}
                      className="space-y-1.5 p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold">{ev.service}</span>
                        <CldStatusIndicator status={ev.status} label={ev.time} />
                      </div>
                      <p
                        style={{ color: "var(--cld-ink-secondary)" }}
                        className="text-xs leading-relaxed"
                      >
                        {ev.title[locale]}
                      </p>
                    </div>
                  ))}
                </div>
              )
            ) : (
              <div className="space-y-2.5">
                {active.scheduled.map((chg) => (
                  <div
                    key={chg.id}
                    style={{
                      backgroundColor: "var(--cld-surface-alt)",
                      border: "1px solid var(--cld-border)",
                      borderRadius: "var(--cld-radius-md)",
                    }}
                    className="space-y-1 p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold">{chg.service}</span>
                      <span
                        style={{
                          fontFamily: "var(--cld-font-mono)",
                          color: "var(--cld-blue-ink)",
                        }}
                        className="text-[11px] font-bold"
                      >
                        {chg.window}
                      </span>
                    </div>
                    <p style={{ color: "var(--cld-ink-secondary)" }} className="text-xs">
                      {chg.title[locale]}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CldContainer>

          {/* Cost & Usage Forecast Interactive SVG Chart */}
          <CldContainer
            className="min-w-0 lg:col-span-6"
            title={
              <span className="flex items-center gap-1.5">
                <CldIcon icon={DollarSign} size="sm" />
                <span>{isZh ? "成本与用量预测" : "Cost & Usage Forecast"}</span>
              </span>
            }
            subtitle={
              isZh
                ? "点击任意柱体查看明细 · 橙色柱为预测周期"
                : "Click any bar to inspect · Orange bar indicates forecast"
            }
            actions={
              <div className="flex items-center gap-1">
                {(
                  [
                    { id: "monthly", label: isZh ? "按月" : "Monthly" },
                    { id: "daily", label: isZh ? "按日" : "Daily" },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => {
                      setCostPeriod(mode.id);
                      setSelectedBarIdx(null);
                    }}
                    style={{
                      backgroundColor:
                        costPeriod === mode.id ? "var(--cld-blue)" : "var(--cld-surface)",
                      color:
                        costPeriod === mode.id
                          ? "var(--cld-ink-on-blue)"
                          : "var(--cld-ink-secondary)",
                      border: "1px solid var(--cld-border)",
                      borderRadius: "var(--cld-radius-pill)",
                    }}
                    className="cld-btn-motion cld-focus-ring cursor-pointer px-2.5 py-0.5 text-[11px] font-bold"
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            }
          >
            <div className="space-y-3">
              <div className="cld-tabular grid grid-cols-2 gap-3">
                <div
                  style={{
                    backgroundColor: "var(--cld-surface-alt)",
                    border: "1px solid var(--cld-border)",
                    borderRadius: "var(--cld-radius-md)",
                  }}
                  className="p-2.5"
                >
                  <div
                    style={{ color: "var(--cld-ink-muted)" }}
                    className="text-[11px] font-semibold"
                  >
                    {costPeriod === "monthly"
                      ? isZh
                        ? "本月已产生"
                        : "Month-to-Date"
                      : isZh
                        ? "今日估算"
                        : "Today Spend"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--cld-font-mono)" }}
                    className="mt-0.5 text-base font-bold"
                  >
                    {displaySpend}
                  </div>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--cld-orange-soft)",
                    border: "1px solid var(--cld-orange)",
                    borderRadius: "var(--cld-radius-md)",
                  }}
                  className="p-2.5"
                >
                  <div
                    style={{ color: "var(--cld-orange-ink)" }}
                    className="text-[11px] font-semibold"
                  >
                    {costPeriod === "monthly"
                      ? isZh
                        ? "月末预测"
                        : "End-of-Month Forecast"
                      : isZh
                        ? "明日预测"
                        : "Next-Day Forecast"}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--cld-font-mono)",
                      color: "var(--cld-orange-ink)",
                    }}
                    className="mt-0.5 text-base font-bold"
                  >
                    {displayForecast}
                  </div>
                </div>
              </div>

              {/* Interactive SVG Cost Bar Chart */}
              <div
                style={{
                  backgroundColor: "var(--cld-surface-alt)",
                  border: "1px solid var(--cld-border)",
                  borderRadius: "var(--cld-radius-md)",
                }}
                className="p-3"
              >
                <svg
                  viewBox="0 0 360 120"
                  className="h-28 w-full overflow-visible"
                  role="img"
                  aria-label={isZh ? "成本与预测柱状图" : "Cost and forecast bar chart"}
                >
                  {[25, 55, 85].map((y) => (
                    <line
                      key={y}
                      x1="6"
                      x2="354"
                      y1={y}
                      y2={y}
                      stroke="var(--cld-border)"
                      strokeDasharray="3 3"
                      strokeWidth="1"
                    />
                  ))}
                  {bars.map((pct, idx) => {
                    const isLast = idx === bars.length - 1;
                    const isSel = selectedBarIdx === idx;
                    const slotW = 344 / bars.length;
                    const barW = Math.min(34, slotW - 14);
                    const x = 10 + idx * slotW + (slotW - barW) / 2;
                    const h = Math.max(12, Math.round((pct / 100) * 84));
                    const y = 96 - h;
                    return (
                      <g
                        key={barLabels[idx]}
                        onClick={() => setSelectedBarIdx(idx)}
                        className="cursor-pointer"
                      >
                        <rect
                          x={x}
                          y={y}
                          width={barW}
                          height={h}
                          rx="4"
                          fill={isLast ? "var(--cld-orange)" : "var(--cld-blue)"}
                          opacity={isSel || selectedBarIdx === null ? 1 : 0.45}
                        />
                        <text
                          x={x + barW / 2}
                          y="112"
                          textAnchor="middle"
                          fontSize="9.5"
                          fill="var(--cld-ink-muted)"
                          fontFamily="var(--cld-font-mono)"
                        >
                          {barLabels[idx]}
                        </text>
                      </g>
                    );
                  })}
                </svg>
                {selectedBarIdx !== null ? (
                  <div
                    style={{
                      color: "var(--cld-ink-secondary)",
                      fontFamily: "var(--cld-font-mono)",
                    }}
                    className="mt-1 flex items-center justify-between text-[11px]"
                  >
                    <span>
                      {barLabels[selectedBarIdx]} ·{" "}
                      {selectedBarIdx === bars.length - 1
                        ? isZh
                          ? "预测值"
                          : "Forecast"
                        : isZh
                          ? "实际用量"
                          : "Actual"}
                    </span>
                    <span className="font-bold">
                      {bars[selectedBarIdx]}% {isZh ? "预算占用" : "of budget"}
                    </span>
                  </div>
                ) : null}
              </div>
            </div>
          </CldContainer>

          {/* KeyValuePairs Account & Regional Summary */}
          <CldContainer
            className="min-w-0 lg:col-span-6"
            title={isZh ? "账户与区域容量概览" : "Account & Regional Capacity Summary"}
            subtitle={isZh ? "KeyValuePairs 实时资产基线" : "Live KeyValuePairs baseline"}
            actions={
              <CldStatusIndicator
                status={active.health}
                label={
                  active.health === "warning"
                    ? isZh
                      ? "负载偏高"
                      : "Elevated Load"
                    : isZh
                      ? "运行健康"
                      : "Healthy"
                }
                pulse
              />
            }
          >
            <CldKeyValuePairs
              columns={2}
              items={[
                { label: isZh ? "账户标识" : "Account ID", value: "8492-0114-3902", mono: true },
                {
                  label: isZh ? "活跃计算节点" : "Active Nodes",
                  value: `${activeNodes} / ${active.capacity}`,
                  mono: true,
                },
                {
                  label: isZh ? "控制面延迟" : "Control Plane Latency",
                  value: `${active.latencyMs} ms`,
                  mono: true,
                },
                { label: isZh ? "平均 CPU 负载" : "Average CPU", value: active.cpuAvg, mono: true },
                { label: isZh ? "块存储池容量" : "Block Pool", value: active.storage, mono: true },
                { label: isZh ? "默认主 VPC" : "Primary VPC", value: active.vpcId, mono: true },
              ]}
            />
          </CldContainer>
        </div>
      </div>
    </div>
  );
}
