import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileSpreadsheet,
  PackageCheck,
} from "lucide-react";
import * as React from "react";
import { ElpAlert, ElpButton, ElpCard, ElpTag, QingzhouMark, type ElpTone } from "../primitives";

type UnitKey = "supply" | "finance" | "retail";

interface UnitOverview {
  key: UnitKey;
  label: { zh: string; en: string };
  code: string;
  slaPct: number;
  kpis: Array<{
    title: { zh: string; en: string };
    value: string;
    delta: string;
    tone: ElpTone;
  }>;
  queues: Array<{
    id: string;
    name: { zh: string; en: string };
    owner: string;
    pct: number;
    status: { zh: string; en: string };
    tone: ElpTone;
  }>;
}

const UNITS: UnitOverview[] = [
  {
    key: "supply",
    label: { zh: "供应链采购中心", en: "Supply Chain Ops" },
    code: "BU-SCM-01",
    slaPct: 98.4,
    kpis: [
      {
        title: { zh: "待审批采购单", en: "Pending POs" },
        value: "24",
        delta: "+4",
        tone: "warning",
      },
      {
        title: { zh: "在途补货批次", en: "Inbound Batches" },
        value: "138",
        delta: "99.1%",
        tone: "primary",
      },
      {
        title: { zh: "本月履约准时率", en: "On-Time SLA" },
        value: "98.4%",
        delta: "+0.6%",
        tone: "success",
      },
      {
        title: { zh: "异常冻结工单", en: "Frozen Tickets" },
        value: "2",
        delta: "-3",
        tone: "danger",
      },
    ],
    queues: [
      {
        id: "Q-401",
        name: { zh: "华东保税仓 Q4 备货计划", en: "East Bonded Hub Q4 Restock" },
        owner: "Lin Zhou",
        pct: 86,
        status: { zh: "执行中", en: "In Progress" },
        tone: "primary",
      },
      {
        id: "Q-408",
        name: { zh: "冷链承运商年度资质复审", en: "Cold-Chain Carrier Annual Audit" },
        owner: "Chen Wei",
        pct: 100,
        status: { zh: "已归档", en: "Completed" },
        tone: "success",
      },
      {
        id: "Q-412",
        name: { zh: "华南分拨中心异常报损核销", en: "South Hub Variance Write-Off" },
        owner: "He Ming",
        pct: 42,
        status: { zh: "待复核", en: "Needs Review" },
        tone: "warning",
      },
    ],
  },
  {
    key: "finance",
    label: { zh: "集团财务总账", en: "Finance Ledger" },
    code: "BU-FIN-02",
    slaPct: 99.6,
    kpis: [
      {
        title: { zh: "待核对发票池", en: "Invoice Queue" },
        value: "412",
        delta: "-18",
        tone: "primary",
      },
      {
        title: { zh: "月度结账进度", en: "Month-End Close" },
        value: "91.5%",
        delta: "D+2",
        tone: "success",
      },
      {
        title: { zh: "跨币种汇兑差异", en: "FX Variance" },
        value: "¥4,280",
        delta: "0.02%",
        tone: "info",
      },
      {
        title: { zh: "超预算预警单", en: "Budget Alerts" },
        value: "5",
        delta: "+1",
        tone: "warning",
      },
    ],
    queues: [
      {
        id: "F-110",
        name: { zh: "华北子公司增值税进项认证", en: "North Subsidiary VAT Verification" },
        owner: "Sun Yan",
        pct: 94,
        status: { zh: "即将完成", en: "Finalizing" },
        tone: "success",
      },
      {
        id: "F-118",
        name: { zh: "大宗供应商月结付款批次 #29", en: "Tier-1 Supplier Settlement #29" },
        owner: "Xu Tao",
        pct: 68,
        status: { zh: "财务审批", en: "Finance Review" },
        tone: "primary",
      },
      {
        id: "F-124",
        name: { zh: "研发云资源跨部门成本分摊", en: "Cloud Infra Cost Allocation" },
        owner: "Wu Jing",
        pct: 55,
        status: { zh: "待确认", en: "Pending Sign-Off" },
        tone: "warning",
      },
    ],
  },
  {
    key: "retail",
    label: { zh: "区域门店履约", en: "Retail Fulfillment" },
    code: "BU-RTL-03",
    slaPct: 97.2,
    kpis: [
      {
        title: { zh: "在线直营门店", en: "Active Stores" },
        value: "684",
        delta: "+12",
        tone: "success",
      },
      {
        title: { zh: "当日调拨指令", en: "Transfer Orders" },
        value: "1,940",
        delta: "+8.2%",
        tone: "primary",
      },
      {
        title: { zh: "缺货预警 SKU", en: "Low-Stock SKUs" },
        value: "19",
        delta: "-6",
        tone: "warning",
      },
      {
        title: { zh: "超时未签收", en: "SLA Breaches" },
        value: "3",
        delta: "0.15%",
        tone: "danger",
      },
    ],
    queues: [
      {
        id: "R-204",
        name: { zh: "双十一预售门店前置仓铺货", en: "Pre-Sale Front-Store Allocation" },
        owner: "Gao Rui",
        pct: 78,
        status: { zh: "调拨中", en: "Dispatching" },
        tone: "primary",
      },
      {
        id: "R-209",
        name: { zh: "华西 42 家门店 POS 固件校验", en: "West 42 Stores POS Check" },
        owner: "Ma Lin",
        pct: 100,
        status: { zh: "全部通过", en: "Verified" },
        tone: "success",
      },
      {
        id: "R-215",
        name: { zh: "临期商品促销折扣策略下发", en: "Markdown Policy Rollout" },
        owner: "Zhao Qi",
        pct: 35,
        status: { zh: "区域审核", en: "Regional Hold" },
        tone: "warning",
      },
    ],
  },
];

export default function ElementPlusLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [unitKey, setUnitKey] = React.useState<UnitKey>("supply");
  const [syncing, setSyncing] = React.useState(false);
  const [lastSynced, setLastSynced] = React.useState("10:42:18");

  const activeUnit = UNITS.find((u) => u.key === unitKey) ?? UNITS[0];

  const handleRefresh = () => {
    setSyncing(true);
    window.setTimeout(() => {
      setSyncing(false);
      setLastSynced("10:45:03");
    }, 500);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--elp-bg-page)",
        color: "var(--elp-ink)",
        fontFamily: "var(--elp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Classic Element Plus Enterprise Top Header */}
      <header
        style={{
          backgroundColor: "var(--elp-bg)",
          borderColor: "var(--elp-border-light)",
        }}
        className="border-b px-4 py-3.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <QingzhouMark className="h-8 w-8" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold sm:text-base">
                  {isZh ? "青舟企业中台 · Qingzhou Ops ERP" : "Qingzhou Ops ERP"}
                </span>
                <ElpTag tone="primary" effect="light">
                  {activeUnit.code}
                </ElpTag>
              </div>
              <p className="text-xs text-[var(--elp-ink-muted)]">
                {isZh
                  ? "多业务域统一运营门户 · 4px 标准表单与审批流架构"
                  : "Unified back-office operations portal · 4px control grammar"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <ElpButton variant="default" size="sm" loading={syncing} onClick={handleRefresh}>
              <Clock size={13} />
              <span>{isZh ? `刷新快照 (${lastSynced})` : `Refresh (${lastSynced})`}</span>
            </ElpButton>
            <ElpButton variant="primary" size="sm">
              <FileSpreadsheet size={13} />
              <span>{isZh ? "导出运营报表" : "Export Report"}</span>
            </ElpButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6">
        {/* Hero Unit Switcher Banner */}
        <section
          style={{
            backgroundColor: "var(--elp-bg)",
            borderColor: "var(--elp-border-light)",
            borderRadius: "var(--elp-radius-md)",
            boxShadow: "var(--elp-shadow-card)",
          }}
          className="overflow-hidden border"
        >
          <div style={{ backgroundColor: "var(--elp-brand-signal)" }} className="h-1 w-full" />
          <div className="flex flex-col justify-between gap-4 p-5 lg:flex-row lg:items-center">
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <ElpTag tone="success" effect="light">
                  <CheckCircle2 size={12} />
                  <span>{isZh ? "集群 SLA 正常" : "Cluster SLA Healthy"}</span>
                </ElpTag>
                <span
                  style={{ fontFamily: "var(--elp-font-mono)" }}
                  className="elp-tabular text-xs text-[var(--elp-ink-muted)]"
                >
                  {isZh ? "当前达成率 " : "Current SLA "}
                  <strong className="text-[var(--elp-ink)]">{activeUnit.slaPct}%</strong>
                </span>
              </div>
              <h1 className="text-xl font-bold tracking-[-0.015em] text-[var(--elp-ink)] sm:text-2xl">
                {isZh
                  ? "清晰、克制、零视觉漂移的企业后台中枢"
                  : "Calm, High-Throughput Enterprise Back-Office Hub"}
              </h1>
              <p className="max-w-2xl text-xs leading-relaxed text-[var(--elp-ink-regular)] sm:text-sm">
                {isZh
                  ? "围绕清爽中性底面与 4px 统一表单控件构建，让供应链采购、财务核账与门店调拨团队在同一套可预测视图中高效协同。"
                  : "Built on neutral surfaces and 4px control geometry so supply-chain, finance, and retail teams operate from one predictable workspace."}
              </p>
            </div>

            {/* Interactive Business Unit Tabs */}
            <div
              style={{
                backgroundColor: "var(--elp-bg-fill)",
                borderRadius: "var(--elp-radius-sm)",
              }}
              className="flex flex-wrap items-center gap-1 self-start p-1 lg:self-center"
            >
              {UNITS.map((unit) => {
                const selected = unit.key === unitKey;
                return (
                  <button
                    key={unit.key}
                    type="button"
                    onClick={() => setUnitKey(unit.key)}
                    style={{
                      backgroundColor: selected ? "var(--elp-bg)" : "transparent",
                      color: selected ? "var(--elp-primary-ink)" : "var(--elp-ink-regular)",
                      borderRadius: "var(--elp-radius-xs)",
                      boxShadow: selected ? "var(--elp-shadow-card)" : "none",
                    }}
                    className="elp-ctrl elp-focus inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-medium whitespace-nowrap"
                  >
                    <Building2 size={13} />
                    <span>{isZh ? unit.label.zh : unit.label.en}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4-Column Tabular KPI Strip */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {activeUnit.kpis.map((kpi) => (
            <ElpCard key={kpi.title.en} bodyClassName="p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[var(--elp-ink-muted)]">
                  {isZh ? kpi.title.zh : kpi.title.en}
                </span>
                <ElpTag tone={kpi.tone} effect="light">
                  <span style={{ fontFamily: "var(--elp-font-mono)" }} className="elp-tabular">
                    {kpi.delta}
                  </span>
                </ElpTag>
              </div>
              <div
                style={{ fontFamily: "var(--elp-font-mono)" }}
                className="elp-tabular mt-2.5 text-2xl font-bold text-[var(--elp-ink)]"
              >
                {kpi.value}
              </div>
            </ElpCard>
          ))}
        </div>

        {/* Operations Queues & Compliance Notice */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <ElpCard
            className="lg:col-span-8"
            header={
              <span className="inline-flex items-center gap-2">
                <PackageCheck size={15} style={{ color: "var(--elp-primary-ink)" }} />
                <span>
                  {isZh
                    ? `${activeUnit.label.zh} · 活跃执行任务`
                    : `${activeUnit.label.en} · Active Operational Queues`}
                </span>
              </span>
            }
            extra={
              <span className="text-xs text-[var(--elp-ink-muted)]">
                {isZh ? "实时 SLA 进度" : "Live SLA Tracks"}
              </span>
            }
          >
            <div className="space-y-4">
              {activeUnit.queues.map((item) => (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: "var(--elp-bg-fill-light)",
                    borderColor: "var(--elp-border-lighter)",
                    borderRadius: "var(--elp-radius-sm)",
                  }}
                  className="space-y-2 border p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        style={{ fontFamily: "var(--elp-font-mono)" }}
                        className="elp-tabular text-xs font-semibold text-[var(--elp-primary-ink)]"
                      >
                        {item.id}
                      </span>
                      <span className="truncate text-sm font-medium text-[var(--elp-ink)]">
                        {isZh ? item.name.zh : item.name.en}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-[var(--elp-ink-muted)]">{item.owner}</span>
                      <ElpTag tone={item.tone} effect="light">
                        {isZh ? item.status.zh : item.status.en}
                      </ElpTag>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div
                      style={{
                        backgroundColor: "var(--elp-bg-fill)",
                        borderRadius: "var(--elp-radius-pill)",
                      }}
                      className="h-2 flex-1 overflow-hidden"
                    >
                      <div
                        style={{
                          width: `${item.pct}%`,
                          backgroundColor:
                            item.pct === 100
                              ? "var(--elp-success-signal)"
                              : item.tone === "warning"
                                ? "var(--elp-warning-signal)"
                                : "var(--elp-brand-signal)",
                          borderRadius: "var(--elp-radius-pill)",
                        }}
                        className="elp-ctrl h-full"
                      />
                    </div>
                    <span
                      style={{ fontFamily: "var(--elp-font-mono)" }}
                      className="elp-tabular w-10 text-right text-xs font-semibold text-[var(--elp-ink-regular)]"
                    >
                      {item.pct}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </ElpCard>

          <ElpCard
            className="lg:col-span-4"
            header={
              <span className="inline-flex items-center gap-2">
                <ClipboardCheck size={15} style={{ color: "var(--elp-primary-ink)" }} />
                <span>{isZh ? "治理公告与快捷入口" : "Governance & Quick Actions"}</span>
              </span>
            }
          >
            <div className="space-y-3.5">
              <ElpAlert
                tone="primary"
                title={isZh ? "月度关账冻结窗口" : "Month-End Freeze Window"}
                description={
                  isZh
                    ? "本周五 20:00 起暂停手工调账，请提前完成部门树权限校验。"
                    : "Manual ledger entries pause Friday 20:00; complete department audits early."
                }
              />
              <div className="space-y-2 pt-1">
                {[
                  {
                    zh: "进入组织树 CRUD 业务台",
                    en: "Open Tree & CRUD Table",
                    tag: "4px Table",
                  },
                  {
                    zh: "发起大额采购多级审批",
                    en: "Launch PO Approval Flow",
                    tag: "Steps",
                  },
                  {
                    zh: "配置租户 RBAC 权限策略",
                    en: "Configure RBAC Policies",
                    tag: "Validated",
                  },
                ].map((link) => (
                  <div
                    key={link.en}
                    style={{
                      borderColor: "var(--elp-border-lighter)",
                      borderRadius: "var(--elp-radius-sm)",
                    }}
                    className="flex items-center justify-between gap-2 border px-3 py-2.5 text-xs sm:text-sm"
                  >
                    <span className="min-w-0 truncate font-medium text-[var(--elp-ink)]">
                      {isZh ? link.zh : link.en}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[var(--elp-primary-ink)]">
                      <span>{link.tag}</span>
                      <ArrowUpRight size={13} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ElpCard>
        </div>
      </main>
    </div>
  );
}
