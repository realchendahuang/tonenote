import {
  CheckCircle2,
  ClipboardCheck,
  Factory,
  FileSpreadsheet,
  PackageCheck,
  Truck,
} from "lucide-react";
import * as React from "react";
import {
  FriButton,
  FriIcon,
  FriKpiTile,
  FriMessageStrip,
  FriObjectStatus,
  FriShellBar,
  type FriLocale,
  type FriStatusTone,
} from "../primitives";

type LaunchpadSection = "home" | "supply" | "finance";

interface ApprovalTask {
  id: string;
  poNumber: string;
  supplier: string;
  plant: string;
  amount: string;
  tone: FriStatusTone;
  status: { zh: string; en: string };
}

const INITIAL_TODOS: ApprovalTask[] = [
  {
    id: "todo-1",
    poNumber: "PO-2026-88410",
    supplier: "RheinMetall Precision GmbH",
    plant: "DE-MUC-04",
    amount: "€412,600",
    tone: "critical",
    status: { zh: "待财务复核", en: "Pending Approval" },
  },
  {
    id: "todo-2",
    poNumber: "PO-2026-88427",
    supplier: "MaasPort Logistics BV",
    plant: "NL-RTM-02",
    amount: "€186,400",
    tone: "info",
    status: { zh: "待确认船期", en: "Schedule Review" },
  },
  {
    id: "todo-3",
    poNumber: "PO-2026-88435",
    supplier: "Silesia Bearings Sp.",
    plant: "PL-WRO-01",
    amount: "€94,150",
    tone: "negative",
    status: { zh: "价格超限 4.2%", en: "Price Variance 4.2%" },
  },
];

export default function SapFioriLandingExample({ locale = "zh" }: { locale?: FriLocale }) {
  const isZh = locale === "zh";
  const [section, setSection] = React.useState<LaunchpadSection>("home");
  const [approvedIds, setApprovedIds] = React.useState<string[]>([]);

  const handleApprove = (id: string) => {
    setApprovedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div
      style={{
        backgroundColor: "var(--fri-bg)",
        color: "var(--fri-ink)",
        fontFamily: "var(--fri-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <FriShellBar locale={locale} title={isZh ? "Fiori 地平线门户" : "Horizon Launchpad Home"} />

      {/* Launchpad Section Tabs Bar */}
      <div
        style={{
          backgroundColor: "var(--fri-surface)",
          borderBottom: "1px solid var(--fri-border-subtle)",
        }}
        className="w-full"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 sm:px-6">
          {(
            [
              { id: "home", label: isZh ? "我的主页" : "My Home" },
              { id: "supply", label: isZh ? "供应链计划" : "Supply Chain" },
              { id: "finance", label: isZh ? "应付结算" : "Finance & AP" },
            ] as const
          ).map((tab) => {
            const active = section === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSection(tab.id)}
                style={{
                  color: active ? "var(--fri-blue-ink)" : "var(--fri-ink-secondary)",
                  borderBottomColor: active ? "var(--fri-blue)" : "transparent",
                }}
                className="fri-focus border-b-[3px] px-3.5 py-3 text-xs font-bold transition-colors sm:text-sm"
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <FriMessageStrip
          tone="positive"
          title={
            isZh
              ? `欧洲四座核心工厂今日准时交付率 96.4% · 已完成 ${approvedIds.length} 笔待办审批。`
              : `European plant fleet reached 96.4% OTIF today · ${approvedIds.length} approvals completed in this session.`
          }
        />

        {/* Semantic KPI Tile Grid */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h1
              style={{ fontFamily: "var(--fri-font-display)" }}
              className="text-lg font-extrabold"
            >
              {section === "home"
                ? isZh
                  ? "欧洲供应链关键洞察 (KPIs)"
                  : "European Supply-Chain Insights"
                : section === "supply"
                  ? isZh
                    ? "工厂产能与库存周转"
                    : "Plant Capacity & Inventory Turns"
                  : isZh
                    ? "应付账款与现金流指标"
                    : "Accounts Payable & Cash Flow"}
            </h1>
            <span style={{ color: "var(--fri-ink-muted)" }} className="font-mono text-xs">
              FY 2026 · Q4
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <FriKpiTile
              title={isZh ? "准时足额交付 (OTIF)" : "Supplier OTIF"}
              subtitle={isZh ? "过去 30 天" : "Rolling 30 Days"}
              value={section === "finance" ? "98.1%" : "96.4%"}
              delta="+2.1%"
              tone="positive"
              trend="up"
            />
            <FriKpiTile
              title={isZh ? "在途采购总额" : "Open Purchase Spend"}
              subtitle={isZh ? "欧元本位币" : "EUR Reporting"}
              value={section === "supply" ? "€2.48M" : "€1.84M"}
              delta="+4.8%"
              tone="info"
              trend="up"
            />
            <FriKpiTile
              title={isZh ? "安全库存预警 SKU" : "Safety Stock Alerts"}
              subtitle={isZh ? "低于 7 日周转" : "Under 7-day cover"}
              value={section === "supply" ? "11" : "7"}
              unit="SKUs"
              delta="-3"
              tone="critical"
              trend="down"
            />
            <FriKpiTile
              title={isZh ? "待解冻阻断发票" : "Blocked Invoices"}
              subtitle={isZh ? "需三单差异核对" : "3-way mismatch"}
              value="€94.1K"
              delta="+1"
              tone="negative"
              trend="up"
            />
          </div>
        </section>

        {/* To-Do Approvals & Launchpad Apps */}
        <div className="grid gap-6 lg:grid-cols-12">
          <section className="fri-card min-w-0 space-y-4 p-5 lg:col-span-7">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FriIcon icon={ClipboardCheck} size="md" />
                <h2
                  style={{ fontFamily: "var(--fri-font-display)" }}
                  className="text-base font-bold"
                >
                  {isZh ? "我的待办审批 (To-Dos)" : "My Pending Approvals"}
                </h2>
              </div>
              <FriObjectStatus tone="info" showIcon={false}>
                {INITIAL_TODOS.length - approvedIds.length} {isZh ? "待处理" : "Open"}
              </FriObjectStatus>
            </div>

            <div className="space-y-3">
              {INITIAL_TODOS.map((item) => {
                const done = approvedIds.includes(item.id);
                return (
                  <div
                    key={item.id}
                    style={{
                      backgroundColor: "var(--fri-bg)",
                      borderColor: "var(--fri-border-subtle)",
                      borderRadius: "var(--fri-radius-control)",
                    }}
                    className="flex flex-wrap items-center justify-between gap-3 border p-3.5"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold">{item.poNumber}</span>
                        <span
                          style={{ color: "var(--fri-ink-muted)" }}
                          className="font-mono text-[11px]"
                        >
                          {item.plant}
                        </span>
                        <FriObjectStatus tone={done ? "positive" : item.tone}>
                          {done
                            ? isZh
                              ? "已核准放行"
                              : "Released"
                            : isZh
                              ? item.status.zh
                              : item.status.en}
                        </FriObjectStatus>
                      </div>
                      <div
                        style={{ color: "var(--fri-ink-secondary)" }}
                        className="truncate text-xs"
                      >
                        {item.supplier}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="fri-tabular font-mono text-sm font-bold">{item.amount}</span>
                      <FriButton
                        size="sm"
                        variant={done ? "transparent" : "emphasized"}
                        disabled={done}
                        onClick={() => handleApprove(item.id)}
                      >
                        {done ? (
                          <>
                            <FriIcon icon={CheckCircle2} size="xs" />
                            <span>{isZh ? "已放行" : "Approved"}</span>
                          </>
                        ) : (
                          <span>{isZh ? "一键放行" : "Release"}</span>
                        )}
                      </FriButton>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="fri-card min-w-0 space-y-4 p-5 lg:col-span-5">
            <h2 style={{ fontFamily: "var(--fri-font-display)" }} className="text-base font-bold">
              {isZh ? "高频供应链应用磁贴" : "Supply-Chain Quick Apps"}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {[
                {
                  icon: FileSpreadsheet,
                  title: isZh ? "采购订单分析清单 (ALP)" : "Manage Purchase Orders (ALP)",
                  meta: isZh ? "24 笔活跃合同 · 欧元结算" : "24 active contracts · EUR",
                },
                {
                  icon: Factory,
                  title: isZh ? "工厂 MRP 排程监视器" : "Monitor Material Coverage",
                  meta: "DE-MUC-04 / NL-RTM-02 / PL-WRO-01",
                },
                {
                  icon: Truck,
                  title: isZh ? "跨欧陆入库货运追踪" : "Track Inbound Shipments",
                  meta: isZh ? "14 车次今日抵达月台" : "14 carriers arriving today",
                },
                {
                  icon: PackageCheck,
                  title: isZh ? "三单匹配发票核销" : "Clear Supplier Invoices",
                  meta: isZh ? "自动过账率 93.8%" : "93.8% touchless posting rate",
                },
              ].map((app) => (
                <div
                  key={app.title}
                  style={{
                    backgroundColor: "var(--fri-bg)",
                    borderColor: "var(--fri-border-subtle)",
                    borderRadius: "var(--fri-radius-control)",
                  }}
                  className="flex items-center gap-3 border p-3.5"
                >
                  <span
                    style={{
                      backgroundColor: "var(--fri-blue-soft)",
                      color: "var(--fri-blue-soft-ink)",
                      borderRadius: "var(--fri-radius-control)",
                    }}
                    className="flex h-9 w-9 shrink-0 items-center justify-center"
                  >
                    <FriIcon icon={app.icon} size="md" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold">{app.title}</div>
                    <div style={{ color: "var(--fri-ink-muted)" }} className="truncate text-xs">
                      {app.meta}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
