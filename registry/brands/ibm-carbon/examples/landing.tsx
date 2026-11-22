import * as React from "react";
import {
  Activity,
  ArrowRight,
  Cpu,
  Globe,
  Grid,
  Layers,
  Menu,
  Server,
  ShieldCheck,
  Terminal,
  X,
} from "lucide-react";
import {
  CarbonAiSurface,
  CarbonButton,
  CarbonGridMark,
  CarbonIcon,
  CarbonTag,
  type CarbonLocale,
} from "../primitives";

type DomainId = "hybrid" | "ai-gov" | "iam" | "telemetry";

const DOMAINS: {
  id: DomainId;
  code: string;
  zhLabel: string;
  enLabel: string;
  zhTitle: string;
  enTitle: string;
  zhBody: string;
  enBody: string;
  metrics: { labelZh: string; labelEn: string; value: string }[];
  aiNoteZh: string;
  aiNoteEn: string;
  confidence: number;
  sources: string[];
}[] = [
  {
    id: "hybrid",
    code: "01",
    zhLabel: "混合云编排",
    enLabel: "Hybrid Cloud",
    zhTitle: "跨主权数据中心与边缘集群的一致控制平面",
    enTitle: "Unified control plane across sovereign data centers and edge clusters",
    zhBody:
      "基于 2x Grid 架构规范构建高密度运维工作台，将裸金属、Kubernetes 与主机工作负载收敛至同一零信任编排矩阵。",
    enBody:
      "Built on the 2x Grid specification to unify bare-metal, Kubernetes, and mainframe workloads inside one deterministic zero-trust control plane.",
    metrics: [
      { labelZh: "全局可用性 SLA", labelEn: "Global SLA", value: "99.994%" },
      { labelZh: "跨区切换耗时", labelEn: "Failover RTO", value: "1.8 s" },
      { labelZh: "合规主权区域", labelEn: "Sovereign Regions", value: "28" },
    ],
    aiNoteZh:
      "AI 拓扑调度器已针对 eu-central 与 ap-tokyo 流量波峰生成零停机副本迁移建议，预计降低 18.4% 跨区出口带宽开销。",
    aiNoteEn:
      "AI topology scheduler generated a zero-downtime replica shift across eu-central and ap-tokyo, reducing cross-region egress overhead by 18.4%.",
    confidence: 96,
    sources: [
      "mesh://global-egress-ledger/q4",
      "k8s://eu-central-02/hpa-history",
      "policy://sovereignty-eu-gdpr.yaml",
    ],
  },
  {
    id: "ai-gov",
    code: "02",
    zhLabel: "Carbon for AI 治理",
    enLabel: "Carbon for AI",
    zhTitle: "每一个生成式推理都具备可审计的模型溯源",
    enTitle: "Every generative inference ships with auditable provenance",
    zhBody:
      "将 AI 输出与确定性业务数据通过蓝灰光晕边界严格隔离，所有模型置信度、训练血缘与人工回退入口触手可及。",
    enBody:
      "Separates probabilistic AI output from deterministic enterprise records via blue gradient borders, inline AI slugs, and one-click human rollback.",
    metrics: [
      { labelZh: "可解释覆盖率", labelEn: "Explained Outputs", value: "100%" },
      { labelZh: "幻觉拦截率", labelEn: "Guardrail Recall", value: "99.2%" },
      { labelZh: "推理 P95 延迟", labelEn: "Inference P95", value: "118 ms" },
    ],
    aiNoteZh:
      "治理引擎已自动拦截 3 条未附带知识库引用的合同摘要草稿，并强制要求二级合规官审批后再发布。",
    aiNoteEn:
      "Governance engine quarantined 3 ungrounded contract summary drafts and enforced secondary compliance sign-off prior to release.",
    confidence: 98,
    sources: [
      "gov://model-registry/granite-3.2",
      "audit://citation-verifier/stream",
      "policy://eu-ai-act-tier1.json",
    ],
  },
  {
    id: "iam",
    code: "03",
    zhLabel: "零信任 IAM",
    enLabel: "Zero-Trust IAM",
    zhTitle: "细粒度 RBAC 策略与硬件密钥联邦身份",
    enTitle: "Fine-grained RBAC policies and hardware-backed federated identity",
    zhBody:
      "按分钟轮换的短期凭证、不可变审计日志与 2px 高对比键盘焦点路径，确保全键盘高危操作零误触。",
    enBody:
      "Short-lived rotating credentials, immutable cryptographic audit trails, and 2px high-visibility keyboard focus paths prevent operator misclicks.",
    metrics: [
      { labelZh: "证书轮换周期", labelEn: "Cert Rotation", value: "15 min" },
      { labelZh: "特权审批耗时", labelEn: "JIT Approval", value: "42 s" },
      { labelZh: "合规基线", labelEn: "Compliance", value: "FIPS 140-3" },
    ],
    aiNoteZh:
      "权限最小化模型检测到 4 个长期闲置的 CI 部署令牌，建议在 24 小时后自动降级为只读权限。",
    aiNoteEn:
      "Least-privilege analyzer flagged 4 dormant CI deployment tokens and scheduled automatic downgrade to read-only scope in 24h.",
    confidence: 92,
    sources: [
      "iam://token-telemetry/30d",
      "audit://ci-runners/access-log",
      "policy://cis-benchmark-v3",
    ],
  },
  {
    id: "telemetry",
    code: "04",
    zhLabel: "2x 工业遥测",
    enLabel: "2x Telemetry",
    zhTitle: "毫秒级等宽指标流与异常根因钻取",
    enTitle: "Millisecond monospace metric streams and anomaly root-cause drilldown",
    zhBody:
      "全表 IBM Plex Mono 等宽数字对齐，结合紧凑 32px 行高与批量蓝色操作栏，让运维团队在一屏内决策上千节点。",
    enBody:
      "Tabular IBM Plex Mono numeric alignment, 32px compact table density, and Blue 60 batch action bars let SRE teams triage thousands of nodes cleanly.",
    metrics: [
      { labelZh: "日吞吐事件", labelEn: "Daily Events", value: "4.8 B" },
      { labelZh: "索引压缩比", labelEn: "Index Ratio", value: "11.4x" },
      { labelZh: "查询 P99", labelEn: "Query P99", value: "26 ms" },
    ],
    aiNoteZh:
      "时间序列聚类识别出存储网关 IOPS 抖动与上游 TLS 会话复用率下降存在 0.91 强相关性。",
    aiNoteEn:
      "Time-series clustering isolated a 0.91 correlation between storage gateway IOPS jitter and upstream TLS session resumption drops.",
    confidence: 95,
    sources: [
      "tsdb://storage-gw/iops-p99",
      "net://envoy-ingress/tls-reuse",
      "incident://postmortem-2026-09",
    ],
  },
];

const CAPABILITY_TILES = [
  {
    code: "01",
    icon: Layers,
    zhTitle: "四层表面体系",
    enTitle: "4-Layer Surface Ladder",
    zhDesc: "White / Gray 10 / Gray 20 与 Gray 100 / 90 / 80 自动映射层级，拒绝装饰性大阴影。",
    enDesc: "Deterministic tone steps across Light and Gray 100 Dark themes with zero decorative blur shadows.",
  },
  {
    code: "02",
    icon: Cpu,
    zhTitle: "Carbon for AI",
    enTitle: "Carbon for AI",
    zhDesc: "蓝灰微光边界与交互式 AI Slug 浮层，让模型置信度、来源和人工回退始终透明可见。",
    enDesc: "Calibrated blue gradient rims and interactive AI slugs keep confidence, sources, and rollback transparent.",
  },
  {
    code: "03",
    icon: ShieldCheck,
    zhTitle: "WCAG AAA 焦点纪律",
    enTitle: "Accessible 2px Focus",
    zhDesc: "全站严格 0px 锐利边界与 2px 内嵌对比焦点环，满足金融、政务与云管后台无障碍审计。",
    enDesc: "Uncompromising 0px corners paired with 2px inset focus frames built for regulated enterprise audits.",
  },
  {
    code: "04",
    icon: Terminal,
    zhTitle: "Productive / Expressive 动效",
    enTitle: "Dual-Track Motion",
    zhDesc: "70–150ms 生产力直线效率曲线与 240–400ms 表现力叙事转场分离治理，零弹跳噪音。",
    enDesc: "Separates 70–150ms Productive task curves from 240–400ms Expressive structural sweeps with zero bounce.",
  },
] as const;

export default function IbmCarbonLandingExample({
  locale = "zh",
}: {
  locale?: CarbonLocale;
}) {
  const isZh = locale === "zh";
  const [show2xGrid, setShow2xGrid] = React.useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [activeDomain, setActiveDomain] = React.useState<DomainId>("hybrid");
  const [aiReverted, setAiReverted] = React.useState(false);

  const currentDomain = DOMAINS.find((d) => d.id === activeDomain) ?? DOMAINS[0];

  const navItems = isZh
    ? ["平台架构", "Carbon for AI", "混合云", "安全合规", "开发者文档"]
    : ["Architecture", "Carbon for AI", "Hybrid Cloud", "Compliance", "Docs"];

  return (
    <div
      style={{
        backgroundColor: "var(--cbn-bg)",
        color: "var(--cbn-ink)",
        fontFamily: "var(--cbn-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* 48px Persistent Dark Carbon UI Shell Header (#161616) */}
      <header
        style={{
          backgroundColor: "var(--cbn-shell-bg)",
          borderBottomColor: "var(--cbn-shell-border)",
          color: "var(--cbn-shell-ink)",
        }}
        className="sticky top-0 z-20 flex h-12 w-full items-center justify-between border-b"
      >
        <div className="flex h-full min-w-0 items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={isZh ? "切换导航菜单" : "Toggle navigation menu"}
            className="cbn-focus flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center border-r border-[var(--cbn-shell-border)] text-[var(--cbn-shell-ink)] hover:bg-[var(--cbn-shell-hover)] md:hidden"
          >
            <CarbonIcon icon={mobileMenuOpen ? X : Menu} size="md" />
          </button>

          <div className="flex h-full items-center gap-2.5 px-4">
            <CarbonGridMark className="h-5 w-5 text-white" />
            <span className="truncate text-sm tracking-tight text-white">
              <span className="font-normal text-[#c6c6c6]">Carbon</span>{" "}
              <span className="font-semibold">
                {isZh ? "企业云平台" : "Enterprise Cloud"}
              </span>
            </span>
          </div>

          <nav
            aria-label={isZh ? "主导航" : "Primary navigation"}
            className="hidden h-full items-center border-l border-[var(--cbn-shell-border)] md:flex"
          >
            {navItems.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => {
                  const map: DomainId[] = ["hybrid", "ai-gov", "hybrid", "iam", "telemetry"];
                  setActiveDomain(map[idx] ?? "hybrid");
                }}
                className={`cbn-btn-motion cbn-focus flex h-full cursor-pointer items-center px-4 text-sm ${
                  idx === 0
                    ? "border-b-2 border-b-[var(--cbn-blue-50)] text-white"
                    : "text-[#c6c6c6] hover:bg-[var(--cbn-shell-hover)] hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex h-full shrink-0 items-center border-l border-[var(--cbn-shell-border)]">
          <button
            type="button"
            onClick={() => setShow2xGrid((v) => !v)}
            style={{ fontFamily: "var(--cbn-font-mono)" }}
            className={`cbn-btn-motion cbn-focus flex h-full cursor-pointer items-center gap-2 px-3 text-xs sm:px-4 ${
              show2xGrid
                ? "bg-[var(--cbn-blue-60)] text-white"
                : "text-[#c6c6c6] hover:bg-[var(--cbn-shell-hover)] hover:text-white"
            }`}
          >
            <CarbonIcon icon={Grid} size="sm" />
            <span className="hidden sm:inline">
              {isZh ? "2x 网格标尺" : "2x Grid Overlay"}
            </span>
            <span className="sm:hidden">2x</span>
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen ? (
        <div
          style={{
            backgroundColor: "var(--cbn-shell-surface)",
            borderBottomColor: "var(--cbn-shell-border)",
          }}
          className="border-b md:hidden"
        >
          {navItems.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                const map: DomainId[] = ["hybrid", "ai-gov", "hybrid", "iam", "telemetry"];
                setActiveDomain(map[idx] ?? "hybrid");
                setMobileMenuOpen(false);
              }}
              className="flex w-full cursor-pointer items-center justify-between border-b border-[var(--cbn-shell-border)] px-4 py-3 text-left text-sm text-[#f4f4f4] hover:bg-[var(--cbn-shell-hover)]"
            >
              <span>{label}</span>
              <CarbonIcon icon={ArrowRight} size="sm" />
            </button>
          ))}
        </div>
      ) : null}

      {/* Hero Section with Live Toggleable 2x Grid Overlay */}
      <section className="relative border-b border-[var(--cbn-border-subtle)] bg-[var(--cbn-bg)]">
        {show2xGrid ? (
          <div
            aria-hidden="true"
            className="cbn-2x-grid-bg pointer-events-none absolute inset-0 opacity-85"
          />
        ) : null}

        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="space-y-6 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <CarbonTag tone="blue" size="md">
                  {isZh ? "企业级平台 · v11.6" : "ENTERPRISE PLATFORM · v11.6"}
                </CarbonTag>
                <span
                  style={{ fontFamily: "var(--cbn-font-mono)" }}
                  className="text-xs text-[var(--cbn-ink-helper)]"
                >
                  {isZh ? "16 列 2x Grid · 0px 锐利规范" : "16-COL 2X GRID · 0PX GEOMETRY"}
                </span>
              </div>

              <h1 className="text-3xl leading-[1.14] font-light tracking-[-0.02em] text-[var(--cbn-ink)] sm:text-5xl">
                {isZh ? (
                  <>
                    为关键任务系统而造的
                    <span className="font-semibold"> 工业级秩序与可解释智能</span>
                  </>
                ) : (
                  <>
                    Industrial precision and{" "}
                    <span className="font-semibold">explainable AI</span> for mission-critical cloud.
                  </>
                )}
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[var(--cbn-ink-secondary)]">
                {isZh
                  ? "摒弃多余圆角与漂浮投影，以 2x 网格、四层明度阶梯与 IBM Blue 60 (#0f62fe) 交互语法，支撑高密度云基础设施、零信任安全治理与可审计企业 AI。"
                  : "Built without decorative shadows or soft bubbles. 2x Grid alignment, 4-layer neutral surfaces, and IBM Blue 60 (#0f62fe) power dense cloud consoles and auditable AI."}
              </p>

              <div className="flex flex-wrap items-center gap-px pt-2">
                <CarbonButton
                  variant="primary"
                  size="lg"
                  asymmetric
                  className="min-w-[180px]"
                  trailingIcon={<CarbonIcon icon={ArrowRight} size="sm" />}
                  onClick={() => setActiveDomain("ai-gov")}
                >
                  {isZh ? "部署控制平面" : "Deploy control plane"}
                </CarbonButton>
                <CarbonButton
                  variant="secondary"
                  size="lg"
                  asymmetric
                  className="min-w-[172px]"
                  trailingIcon={<CarbonIcon icon={Terminal} size="sm" />}
                  onClick={() => setShow2xGrid((v) => !v)}
                >
                  {show2xGrid
                    ? isZh
                      ? "隐藏 2x 网格"
                      : "Hide 2x Grid"
                    : isZh
                      ? "显影 2x 网格"
                      : "Show 2x Grid"}
                </CarbonButton>
              </div>
            </div>

            {/* Right Column: Live Telemetry & AI Forecast Architecture Tile */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="border border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-01)] p-4">
                <div className="flex items-center justify-between border-b border-[var(--cbn-border-subtle)] pb-2.5 text-xs">
                  <span
                    style={{ fontFamily: "var(--cbn-font-mono)" }}
                    className="font-medium text-[var(--cbn-ink)]"
                  >
                    {isZh ? "全球节点状态 · LIVE MESH" : "GLOBAL MESH · LIVE STATUS"}
                  </span>
                  <CarbonTag tone="green">
                    {isZh ? "28/28 区域在线" : "28/28 Online"}
                  </CarbonTag>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-px bg-[var(--cbn-border-subtle)]">
                  {currentDomain.metrics.map((m) => (
                    <div key={m.value} className="bg-[var(--cbn-layer-02)] p-3">
                      <div className="text-[11px] text-[var(--cbn-ink-helper)]">
                        {isZh ? m.labelZh : m.labelEn}
                      </div>
                      <div
                        style={{ fontFamily: "var(--cbn-font-mono)" }}
                        className="mt-1.5 text-lg font-medium tabular-nums text-[var(--cbn-ink)]"
                      >
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <CarbonAiSurface
                eyebrow={isZh ? "实时 AI 架构洞察" : "LIVE AI ARCHITECTURE INSIGHT"}
                title={isZh ? currentDomain.zhLabel : currentDomain.enLabel}
                locale={locale}
                reverted={aiReverted}
                onToggleRevert={() => setAiReverted((v) => !v)}
                meta={{
                  model: "Granite-3.2-Enterprise",
                  confidence: currentDomain.confidence,
                  summary: isZh ? currentDomain.aiNoteZh : currentDomain.aiNoteEn,
                  sources: currentDomain.sources,
                  updatedAt: "LIVE",
                }}
              >
                <p className="text-xs leading-relaxed text-[var(--cbn-ink-secondary)]">
                  {aiReverted
                    ? isZh
                      ? "已切换为人工静态架构说明。点击右上角 AI 徽章可重新激活实时容量预测。"
                      : "Switched to static architecture baseline. Click the AI slug badge to re-enable live telemetry forecasting."
                    : isZh
                      ? currentDomain.aiNoteZh
                      : currentDomain.aiNoteEn}
                </p>
              </CarbonAiSurface>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Domain Architecture Strip */}
      <section className="border-b border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-01)]">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-8">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div
                style={{ fontFamily: "var(--cbn-font-mono)" }}
                className="text-xs uppercase tracking-wider text-[var(--cbn-link)]"
              >
                {isZh ? "架构支柱 · ARCHITECTURE PILLARS" : "ARCHITECTURE PILLARS"}
              </div>
              <h2 className="mt-1 text-2xl font-light text-[var(--cbn-ink)]">
                {isZh ? currentDomain.zhTitle : currentDomain.enTitle}
              </h2>
            </div>
            <span
              style={{ fontFamily: "var(--cbn-font-mono)" }}
              className="text-xs text-[var(--cbn-ink-helper)]"
            >
              {isZh ? "点击下方模块切换实时指标" : "Select a pillar to inspect live telemetry"}
            </span>
          </div>

          <div className="grid gap-px border border-[var(--cbn-border-subtle)] bg-[var(--cbn-border-subtle)] sm:grid-cols-2 lg:grid-cols-4">
            {DOMAINS.map((domain) => {
              const active = domain.id === activeDomain;
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => {
                    setActiveDomain(domain.id);
                    setAiReverted(false);
                  }}
                  className={`cbn-btn-motion cbn-focus flex cursor-pointer flex-col justify-between p-5 text-left ${
                    active
                      ? "bg-[var(--cbn-layer-02)] border-t-[3px] border-t-[var(--cbn-blue-60)]"
                      : "bg-[var(--cbn-layer-01)] border-t-[3px] border-t-transparent hover:bg-[var(--cbn-layer-hover-01)]"
                  }`}
                >
                  <div>
                    <div
                      style={{ fontFamily: "var(--cbn-font-mono)" }}
                      className={`text-xs ${
                        active ? "font-semibold text-[var(--cbn-link)]" : "text-[var(--cbn-ink-helper)]"
                      }`}
                    >
                      {domain.code}
                    </div>
                    <div className="mt-2 text-base font-semibold text-[var(--cbn-ink)]">
                      {isZh ? domain.zhLabel : domain.enLabel}
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--cbn-ink-secondary)]">
                      {isZh ? domain.zhBody : domain.enBody}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between text-xs text-[var(--cbn-link)]">
                    <span>{active ? (isZh ? "当前查看" : "Active") : isZh ? "检查模块" : "Inspect"}</span>
                    <CarbonIcon icon={ArrowRight} size="sm" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Seamless 1px Hairline Carbon Clickable Feature Tiles */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-light text-[var(--cbn-ink)]">
            {isZh ? "Carbon 核心设计原则" : "Core Carbon Engineering Standards"}
          </h2>
          <div className="flex items-center gap-2 text-xs text-[var(--cbn-ink-secondary)]">
            <CarbonIcon icon={Globe} size="sm" />
            <span style={{ fontFamily: "var(--cbn-font-mono)" }}>IBM Plex Sans + Mono + Noto Sans SC</span>
          </div>
        </div>

        <div className="grid gap-px border border-[var(--cbn-border-subtle)] bg-[var(--cbn-border-subtle)] sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITY_TILES.map((tile) => (
            <div
              key={tile.code}
              className="group flex min-h-[210px] flex-col justify-between bg-[var(--cbn-layer-01)] p-5 transition-colors hover:bg-[var(--cbn-layer-hover-01)]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--cbn-link)]">
                    <CarbonIcon icon={tile.icon} size="lg" />
                  </span>
                  <span
                    style={{ fontFamily: "var(--cbn-font-mono)" }}
                    className="text-xs text-[var(--cbn-ink-helper)]"
                  >
                    {tile.code}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[var(--cbn-ink)]">
                  {isZh ? tile.zhTitle : tile.enTitle}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--cbn-ink-secondary)]">
                  {isZh ? tile.zhDesc : tile.enDesc}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[var(--cbn-border-subtle)] pt-3 text-xs text-[var(--cbn-link)]">
                <span style={{ fontFamily: "var(--cbn-font-mono)" }}>SPEC</span>
                <CarbonIcon icon={ArrowRight} size="sm" />
              </div>
            </div>
          ))}
        </div>

        {/* Minimal Footer Band */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[var(--cbn-border-subtle)] pt-6 text-xs text-[var(--cbn-ink-helper)] sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <CarbonIcon icon={Server} size="sm" />
            <span>
              {isZh
                ? "Carbon 2x 网格系统参考门户 · 无阴影四层表面架构"
                : "Carbon 2x Grid Enterprise Reference · 4-Layer Shadowless Architecture"}
            </span>
          </div>
          <div className="flex items-center gap-2" style={{ fontFamily: "var(--cbn-font-mono)" }}>
            <CarbonIcon icon={Activity} size="sm" />
            <span>STATUS: OPERATIONAL</span>
          </div>
        </div>
      </section>
    </div>
  );
}
