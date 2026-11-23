import * as React from "react";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  LayoutGrid,
  Search,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  AntAlert,
  AntButton,
  AntIcon,
  AntPrismMark,
  AntStatusDot,
  AntTag,
  AntThemeScope,
  type AntLocale,
} from "../primitives";

const CLUSTER_REGIONS = [
  {
    id: "cn-east-prod-01",
    zhName: "华东金融主区",
    enName: "CN East Primary",
    services: 42,
    sla: "99.99%",
    qps: "18,420",
    status: "success" as const,
  },
  {
    id: "ap-sg-prod-01",
    zhName: "新加坡跨境区",
    enName: "AP Singapore",
    services: 26,
    sla: "99.97%",
    qps: "9,840",
    status: "processing" as const,
  },
  {
    id: "eu-frankfurt-01",
    zhName: "法兰克福合规区",
    enName: "EU Frankfurt",
    services: 18,
    sla: "99.98%",
    qps: "5,310",
    status: "success" as const,
  },
];

export default function AntDesignLandingDemo({
  locale = "zh",
}: {
  locale?: AntLocale;
}) {
  const isZh = locale === "zh";
  const [searchQuery, setSearchQuery] = React.useState("");
  const [activeCapability, setActiveCapability] = React.useState(0);
  const [selectedRegionId, setSelectedRegionId] = React.useState(CLUSTER_REGIONS[0].id);
  const [bannerDismissed, setBannerDismissed] = React.useState(false);

  const activeRegion =
    CLUSTER_REGIONS.find((r) => r.id === selectedRegionId) ?? CLUSTER_REGIONS[0];

  const capabilities = [
    {
      icon: LayoutGrid,
      zhTitle: "微服务统一纳管",
      enTitle: "Unified Service Registry",
      zhDesc:
        "跨地域统一管理核心清结算、风控决策与身份网关，实时掌握每个节点的健康度与流量配额。",
      enDesc:
        "Manage clearing gateways, risk scoring engines, and federated auth nodes across regions from one console.",
      metric: "86 Services",
    },
    {
      icon: Cpu,
      zhTitle: "分步灰度发布编排",
      enTitle: "Progressive Canary Rollouts",
      zhDesc:
        "通过四步合规向导控制首轮灰度比例、自动挂载 15 秒熔断探针并同步审批审计记录。",
      enDesc:
        "Coordinate multi-region releases with automated health probes, traffic caps, and compliance sign-off.",
      metric: "4-Stage Pipeline",
    },
    {
      icon: Zap,
      zhTitle: "实时限流与异常预警",
      enTitle: "Live Quota & Burst Guardrails",
      zhDesc:
        "当单服务 QPS 逼近安全阈值时自动推送分级告警，支持在不离开列表的前提下快速扩容。",
      enDesc:
        "Automatic threshold alerts and inline drawer adjustments keep high-throughput clusters within SLA.",
      metric: "33.5k QPS",
    },
    {
      icon: ShieldCheck,
      zhTitle: "企业零信任权限治理",
      enTitle: "Zero-Trust Access Governance",
      zhDesc:
        "默认强制 SAML 2.0 / OIDC 单点登录、硬件动态令牌与生产出口 IP 白名单隔离。",
      enDesc:
        "Enforce SAML 2.0 / OIDC SSO, 6-digit OTP verification, and CIDR allowlists for production actions.",
      metric: "SOC 2 Type II",
    },
  ];

  const filteredCaps = capabilities.filter((c) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      c.zhTitle.toLowerCase().includes(q) ||
      c.enTitle.toLowerCase().includes(q) ||
      c.zhDesc.toLowerCase().includes(q) ||
      c.enDesc.toLowerCase().includes(q)
    );
  });

  return (
    <AntThemeScope seed="blue" density="default">
      {/* Authentic 64px Enterprise Top Header */}
      <header className="sticky top-0 z-20 border-b border-[var(--ant-border-secondary)] bg-[var(--ant-bg-container)]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex items-center gap-2 text-base font-bold tracking-tight text-[var(--ant-text)]">
              <AntPrismMark className="h-7 w-7 shrink-0" />
              <span className="truncate">
                {isZh ? "凌云企业中台" : "Prism Cloud Console"}
              </span>
            </span>
            <AntTag tone="primary">{isZh ? "生产环境" : "Production"}</AntTag>
          </div>

          <div className="hidden max-w-xs flex-1 items-center sm:flex">
            <div className="relative w-full">
              <AntIcon
                icon={Search}
                size="xs"
                className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[var(--ant-text-tertiary)]"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isZh ? "搜索平台能力或模块..." : "Search platform modules..."}
                className="ant-input h-8 w-full pl-8 pr-3 text-xs"
              />
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <AntButton
              variant="default"
              onClick={() => {
                const idx = CLUSTER_REGIONS.findIndex((r) => r.id === selectedRegionId);
                setSelectedRegionId(
                  CLUSTER_REGIONS[(idx + 1) % CLUSTER_REGIONS.length].id
                );
              }}
            >
              {isZh ? "切换区域视角" : "Switch Region"}
            </AntButton>
            <AntButton
              variant="primary"
              onClick={() =>
                setActiveCapability((prev) => (prev + 1) % capabilities.length)
              }
            >
              {isZh ? "新建发布单" : "New Release"}
            </AntButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {/* Hero Split Overview Card */}
        <section style={{ padding: "var(--ant-card-pad)" }} className="ant-card">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <AntTag tone="primary" icon={<AntIcon icon={Sparkles} size="xs" />}>
                  {isZh ? "全球多活服务治理平台" : "Global Multi-Region Governance"}
                </AntTag>
                <AntTag tone="success" icon={<AntIcon icon={ShieldCheck} size="xs" />}>
                  {isZh ? "全区 SLA 99.98%" : "Global SLA 99.98%"}
                </AntTag>
              </div>

              <h1 className="text-3xl font-bold leading-tight tracking-tight text-[var(--ant-text)] sm:text-4xl">
                {isZh
                  ? "清晰、克制且高确定性的企业级云原生运维中台"
                  : "Calm, high-clarity operations for global enterprise services"}
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[var(--ant-text-secondary)] sm:text-base">
                {isZh
                  ? "将跨区域微服务目录、渐进式灰度发布、实时配额告警与零信任审计整合至统一工作台，让团队在大规模变更期间保持零失误决策。"
                  : "Unify microservice directories, progressive canary rollouts, live traffic guardrails, and zero-trust governance in one dependable workspace."}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <AntButton
                  variant="primary"
                  size="lg"
                  icon={<AntIcon icon={ArrowRight} size="sm" />}
                  onClick={() =>
                    setActiveCapability((prev) => (prev + 1) % capabilities.length)
                  }
                >
                  {isZh ? "查看下一项核心能力" : "Inspect Next Pillar"}
                </AntButton>
                <AntButton
                  variant="default"
                  size="lg"
                  onClick={() => setBannerDismissed(false)}
                >
                  {isZh ? "查看系统运行公告" : "Service Status Notice"}
                </AntButton>
              </div>
            </div>

            {/* Right Interactive Multi-Region Cluster Telemetry Card */}
            <div className="min-w-0 lg:col-span-5">
              <div className="rounded-[8px] border border-[var(--ant-border)] bg-[var(--ant-bg-spotlight)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--ant-border-secondary)] pb-3">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ant-text)]">
                    <AntIcon icon={Globe} size="sm" className="text-[var(--ant-primary-text)]" />
                    <span>{isZh ? "多区域集群状态" : "Regional Cluster Health"}</span>
                  </span>
                  <AntStatusDot
                    status={activeRegion.status}
                    label={
                      activeRegion.status === "processing"
                        ? isZh
                          ? "灰度发布中"
                          : "Canary Active"
                        : isZh
                          ? "全部健康"
                          : "All Healthy"
                    }
                  />
                </div>

                {/* Region Selector Pills */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {CLUSTER_REGIONS.map((reg) => {
                    const active = reg.id === activeRegion.id;
                    return (
                      <button
                        key={reg.id}
                        type="button"
                        onClick={() => setSelectedRegionId(reg.id)}
                        className={`ant-btn-motion ant-focus cursor-pointer rounded-[6px] border px-2.5 py-1 text-xs font-medium ${
                          active
                            ? "border-[var(--ant-primary-border)] bg-[var(--ant-primary-bg)] text-[var(--ant-primary-text)]"
                            : "border-[var(--ant-border)] bg-[var(--ant-bg-container)] text-[var(--ant-text-secondary)] hover:text-[var(--ant-text)]"
                        }`}
                      >
                        {isZh ? reg.zhName : reg.enName}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3 rounded-[6px] border border-[var(--ant-border-secondary)] bg-[var(--ant-bg-container)] p-3">
                  <div className="flex items-center justify-between text-xs text-[var(--ant-text-secondary)]">
                    <span className="inline-flex items-center gap-1.5">
                      <AntIcon icon={Layers} size="xs" />
                      <span>{isZh ? "集群标识" : "Cluster ID"}</span>
                    </span>
                    <span
                      style={{ fontFamily: "var(--ant-font-mono)" }}
                      className="font-semibold text-[var(--ant-text)]"
                    >
                      {activeRegion.id}
                    </span>
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="min-w-0 rounded-[6px] border border-[var(--ant-primary-border)] bg-[var(--ant-primary-bg)] p-2.5">
                    <div className="text-[11px] text-[var(--ant-text-secondary)]">
                      {isZh ? "纳管服务" : "Services"}
                    </div>
                    <div
                      style={{ fontFamily: "var(--ant-font-mono)" }}
                      className="mt-0.5 text-sm font-semibold tabular-nums text-[var(--ant-primary-text)]"
                    >
                      {activeRegion.services}
                    </div>
                  </div>
                  <div className="min-w-0 rounded-[6px] border border-[var(--ant-border-secondary)] bg-[var(--ant-bg-container)] p-2.5">
                    <div className="text-[11px] text-[var(--ant-text-secondary)]">
                      {isZh ? "实时 QPS" : "Live QPS"}
                    </div>
                    <div
                      style={{ fontFamily: "var(--ant-font-mono)" }}
                      className="mt-0.5 text-sm font-semibold tabular-nums text-[var(--ant-text)]"
                    >
                      {activeRegion.qps}
                    </div>
                  </div>
                  <div className="min-w-0 rounded-[6px] border border-[var(--ant-border-secondary)] bg-[var(--ant-bg-container)] p-2.5">
                    <div className="text-[11px] text-[var(--ant-text-secondary)]">
                      {isZh ? "可用性" : "Uptime"}
                    </div>
                    <div
                      style={{ fontFamily: "var(--ant-font-mono)" }}
                      className="mt-0.5 text-sm font-semibold tabular-nums text-[var(--ant-success-text)]"
                    >
                      {activeRegion.sla}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4-Card Capability Grid */}
        <section
          style={{ gap: "var(--ant-section-gap)" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        >
          {filteredCaps.map((cap, idx) => {
            const isHighlighted = idx === activeCapability;
            return (
              <button
                key={cap.enTitle}
                type="button"
                onClick={() => setActiveCapability(idx)}
                style={{ padding: "var(--ant-card-pad)" }}
                className={`ant-card ant-focus min-w-0 cursor-pointer text-left ${
                  isHighlighted ? "!border-[var(--ant-primary-border)]" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[var(--ant-primary-border)] bg-[var(--ant-primary-bg)] text-[var(--ant-primary-text)]">
                    <AntIcon icon={cap.icon} size="md" />
                  </span>
                  <span
                    style={{ fontFamily: "var(--ant-font-mono)" }}
                    className="text-[11px] font-medium text-[var(--ant-text-tertiary)]"
                  >
                    {cap.metric}
                  </span>
                </div>
                <h2 className="mt-3 text-sm font-semibold text-[var(--ant-text)] sm:text-base">
                  {isZh ? cap.zhTitle : cap.enTitle}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ant-text-secondary)]">
                  {isZh ? cap.zhDesc : cap.enDesc}
                </p>
              </button>
            );
          })}
        </section>

        {/* Operational Status Alert */}
        {!bannerDismissed ? (
          <AntAlert
            type="success"
            message={
              isZh
                ? "所有核心生产区域已完成本周期安全基线巡检"
                : "All production regions passed scheduled security baseline checks"
            }
            description={
              isZh
                ? "华东、新加坡与法兰克福集群当前未检测到 P0/P1 级别异常，下一次计划变更窗口为本周六 02:00 UTC。"
                : "No P0/P1 incidents across CN East, Singapore, or Frankfurt clusters. Next maintenance window: Saturday 02:00 UTC."
            }
            onClose={() => setBannerDismissed(true)}
          />
        ) : null}

        {/* Clean Enterprise Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--ant-border-secondary)] pt-4 text-xs text-[var(--ant-text-tertiary)]">
          <span className="inline-flex items-center gap-1.5">
            <AntIcon icon={CheckCircle2} size="xs" className="text-[var(--ant-success-text)]" />
            <span>
              {isZh
                ? "凌云企业中台 · 全部核心服务运行正常"
                : "Prism Cloud Operations · All systems operational"}
            </span>
          </span>
          <span style={{ fontFamily: "var(--ant-font-mono)" }}>
            Cluster Build 2026.11
          </span>
        </footer>
      </main>
    </AntThemeScope>
  );
}
