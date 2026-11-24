import {
  Activity,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Factory,
  FileSpreadsheet,
  History,
  Leaf,
  PackageCheck,
  RotateCcw,
  Star,
  Truck,
  Users,
  XCircle,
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

type LaunchpadSpace = "home" | "procurement" | "logistics" | "finance";
type DecisionState = "open" | "approved" | "rejected";

interface ApprovalTask {
  id: string;
  poNumber: string;
  supplier: string;
  plant: string;
  amount: string;
  due: string;
  tone: FriStatusTone;
  status: { zh: string; en: string };
  summary: { zh: string; en: string };
}

interface AppTile {
  id: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: { zh: string; en: string };
  meta: { zh: string; en: string };
  space: LaunchpadSpace;
  badge: string;
}

const INITIAL_TODOS: ApprovalTask[] = [
  {
    id: "todo-1",
    poNumber: "PO-2026-88410",
    supplier: "RheinMetall Precision GmbH",
    plant: "DE-MUC-04",
    amount: "€412,600",
    due: "Today 16:00",
    tone: "critical",
    status: { zh: "待财务复核", en: "Pending Approval" },
    summary: { zh: "Q4 伺服减速机总成 120 套", en: "Q4 Servo Gearbox Assembly · 120 EA" },
  },
  {
    id: "todo-2",
    poNumber: "PO-2026-88427",
    supplier: "MaasPort Logistics BV",
    plant: "NL-RTM-02",
    amount: "€186,400",
    due: "Tomorrow 11:00",
    tone: "info",
    status: { zh: "待确认船期", en: "Schedule Review" },
    summary: { zh: "冷轧碳钢结构板材入库排期", en: "Cold-rolled structural steel inbound slot" },
  },
  {
    id: "todo-3",
    poNumber: "PO-2026-88435",
    supplier: "Silesia Bearings Sp.",
    plant: "PL-WRO-01",
    amount: "€94,150",
    due: "Overdue 2h",
    tone: "negative",
    status: { zh: "价格超限 4.2%", en: "Price Variance 4.2%" },
    summary: { zh: "高速主轴角接触轴承价差复核", en: "Spindle bearings price tolerance exception" },
  },
  {
    id: "todo-4",
    poNumber: "INV-2026-90488",
    supplier: "AlpenControl Systems AG",
    plant: "AT-GRZ-03",
    amount: "€152,900",
    due: "2026-11-26",
    tone: "critical",
    status: { zh: "三单匹配核准", en: "3-Way Match Hold" },
    summary: { zh: "工业现场总线 I/O 模块发票放行", en: "Fieldbus I/O modules invoice clearance" },
  },
];

const OTIF_WEEKS = [
  { week: "W43", otif: 92.8, shipments: 318, variance: "+0.4%" },
  { week: "W44", otif: 94.1, shipments: 342, variance: "+1.3%" },
  { week: "W45", otif: 93.6, shipments: 329, variance: "-0.5%" },
  { week: "W46", otif: 95.3, shipments: 364, variance: "+1.7%" },
  { week: "W47", otif: 96.4, shipments: 381, variance: "+1.1%" },
];

const SPEND_CATEGORIES = [
  {
    id: "drives",
    name: { zh: "伺服与驱动总成", en: "Servo & Drives" },
    amount: "€742K",
    pct: 40,
    tone: "var(--fri-blue)",
  },
  {
    id: "hydraulics",
    name: { zh: "工业液压与阀块", en: "Hydraulics & Valves" },
    amount: "€498K",
    pct: 27,
    tone: "var(--fri-positive)",
  },
  {
    id: "steel",
    name: { zh: "结构板材与铸件", en: "Structural Steel" },
    amount: "€368K",
    pct: 20,
    tone: "var(--fri-critical)",
  },
  {
    id: "plc",
    name: { zh: "PLC 总线与传感", en: "PLC & Fieldbus" },
    amount: "€232K",
    pct: 13,
    tone: "var(--fri-info)",
  },
];

const APP_CATALOG: AppTile[] = [
  {
    id: "app-alp",
    icon: FileSpreadsheet,
    title: { zh: "采购订单分析清单", en: "Manage Purchase Orders" },
    meta: { zh: "24 笔活跃合同 · 欧元结算", en: "24 active contracts · EUR" },
    space: "procurement",
    badge: "ALP",
  },
  {
    id: "app-mrp",
    icon: Factory,
    title: { zh: "工厂 MRP 排程监视器", en: "Monitor Material Coverage" },
    meta: { zh: "4 座欧陆工厂实时齐套率", en: "4 EU plants live coverage" },
    space: "logistics",
    badge: "MRP",
  },
  {
    id: "app-ship",
    icon: Truck,
    title: { zh: "跨欧陆入库货运追踪", en: "Track Inbound Shipments" },
    meta: { zh: "14 车次今日抵达月台", en: "14 carriers arriving today" },
    space: "logistics",
    badge: "TMS",
  },
  {
    id: "app-inv",
    icon: PackageCheck,
    title: { zh: "三单匹配发票核销", en: "Clear Supplier Invoices" },
    meta: { zh: "自动过账率 93.8%", en: "93.8% touchless posting" },
    space: "finance",
    badge: "AP",
  },
  {
    id: "app-vendor",
    icon: Users,
    title: { zh: "供应商绩效评分卡", en: "Supplier Evaluation" },
    meta: { zh: "Tier-1 准时率与质量评级", en: "Tier-1 OTIF & quality score" },
    space: "procurement",
    badge: "SRM",
  },
  {
    id: "app-carbon",
    icon: Leaf,
    title: { zh: "Scope-3 碳足迹台账", en: "Scope-3 Carbon Ledger" },
    meta: { zh: "欧盟 CBAM 合规核算", en: "EU CBAM verified ledger" },
    space: "finance",
    badge: "ESG",
  },
];

const PLANT_TICKER = [
  {
    code: "DE-MUC-04",
    city: { zh: "慕尼黑总装厂", en: "Munich Assembly" },
    otif: "97.2%",
    docks: "6/8",
    tone: "positive" as FriStatusTone,
    status: { zh: "正常运转", en: "Nominal" },
  },
  {
    code: "NL-RTM-02",
    city: { zh: "鹿特丹枢纽仓", en: "Rotterdam Hub" },
    otif: "95.8%",
    docks: "11/12",
    tone: "info" as FriStatusTone,
    status: { zh: "高峰入库", en: "Peak Inbound" },
  },
  {
    code: "PL-WRO-01",
    city: { zh: "弗罗茨瓦夫部件厂", en: "Wroclaw Machining" },
    otif: "91.4%",
    docks: "4/6",
    tone: "critical" as FriStatusTone,
    status: { zh: "轴承预警", en: "Buffer Watch" },
  },
  {
    code: "AT-GRZ-03",
    city: { zh: "格拉茨电控中心", en: "Graz Controls" },
    otif: "98.1%",
    docks: "3/4",
    tone: "positive" as FriStatusTone,
    status: { zh: "正常运转", en: "Nominal" },
  },
];

export default function SapFioriLandingExample({ locale = "zh" }: { locale?: FriLocale }) {
  const isZh = locale === "zh";
  const [space, setSpace] = React.useState<LaunchpadSpace>("home");
  const [decisions, setDecisions] = React.useState<Record<string, DecisionState>>({});
  const [todoFilter, setTodoFilter] = React.useState<"all" | "open" | "decided">("all");
  const [selectedKpi, setSelectedKpi] = React.useState<string>("otif");
  const [selectedWeek, setSelectedWeek] = React.useState<string>("W47");
  const [selectedSpendId, setSelectedSpendId] = React.useState<string>("drives");
  const [pinnedIds, setPinnedIds] = React.useState<string[]>(["app-alp", "app-mrp", "app-inv"]);
  const [onlyPinned, setOnlyPinned] = React.useState(false);
  const [recentIds, setRecentIds] = React.useState<string[]>(["app-alp", "app-ship", "app-vendor"]);
  const [activePlant, setActivePlant] = React.useState<string>("DE-MUC-04");
  const [banner, setBanner] = React.useState<{
    tone: Exclude<FriStatusTone, "neutral">;
    text: string;
  } | null>(null);

  const getDecision = (id: string): DecisionState => decisions[id] ?? "open";
  const openTodoCount = INITIAL_TODOS.filter((t) => getDecision(t.id) === "open").length;
  const approvedCount = INITIAL_TODOS.filter((t) => getDecision(t.id) === "approved").length;
  const rejectedCount = INITIAL_TODOS.filter((t) => getDecision(t.id) === "rejected").length;

  const handleDecision = (task: ApprovalTask, next: DecisionState) => {
    setDecisions((prev) => ({ ...prev, [task.id]: next }));
    if (next === "approved") {
      setBanner({
        tone: "positive",
        text: isZh
          ? `已核准放行 ${task.poNumber}（${task.supplier} · ${task.amount}）。`
          : `Approved and released ${task.poNumber} (${task.supplier} · ${task.amount}).`,
      });
    } else if (next === "rejected") {
      setBanner({
        tone: "critical",
        text: isZh
          ? `已驳回 ${task.poNumber} 并退回采购专员重新核价。`
          : `Rejected ${task.poNumber} and returned to buyer for price review.`,
      });
    } else {
      setBanner({
        tone: "info",
        text: isZh
          ? `已撤销 ${task.poNumber} 的审批状态，恢复为待处理。`
          : `Reopened ${task.poNumber} back to pending approval queue.`,
      });
    }
  };

  const togglePin = (id: string) => {
    setPinnedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const launchApp = (app: AppTile) => {
    setRecentIds((prev) => [app.id, ...prev.filter((item) => item !== app.id)].slice(0, 4));
    setBanner({
      tone: "info",
      text: isZh
        ? `已打开应用「${app.title.zh}」（范围：${activePlant}）。`
        : `Launched "${app.title.en}" scoped to plant ${activePlant}.`,
    });
  };

  const filteredTodos = INITIAL_TODOS.filter((item) => {
    const state = getDecision(item.id);
    if (todoFilter === "open") return state === "open";
    if (todoFilter === "decided") return state !== "open";
    return true;
  });

  const visibleApps = APP_CATALOG.filter((app) => {
    if (onlyPinned && !pinnedIds.includes(app.id)) return false;
    if (space !== "home" && app.space !== space) return false;
    return true;
  });

  const weekDetail = OTIF_WEEKS.find((w) => w.week === selectedWeek) ?? OTIF_WEEKS[4];
  const spendDetail = SPEND_CATEGORIES.find((c) => c.id === selectedSpendId) ?? SPEND_CATEGORIES[0];

  return (
    <div
      style={{
        backgroundColor: "var(--fri-bg)",
        color: "var(--fri-ink)",
        fontFamily: "var(--fri-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <FriShellBar
        locale={locale}
        plant={activePlant}
        onPlantSelect={(pl) => {
          setActivePlant(pl);
          setBanner({
            tone: "info",
            text: isZh
              ? `工作台视角已切换至工厂 ${pl}。`
              : `Launchpad context switched to plant ${pl}.`,
          });
        }}
        onSearchSelect={(code) =>
          setBanner({
            tone: "info",
            text: isZh
              ? `全局检索定位至 ${code}，可直接查看审批卡片或明细。`
              : `Global search navigated to ${code}.`,
          })
        }
        title={isZh ? "地平线工作台" : "Launchpad Home"}
      />

      {/* Horizon Space Tabs Bar */}
      <div
        style={{
          backgroundColor: "var(--fri-surface)",
          borderBottom: "1px solid var(--fri-border-subtle)",
        }}
        className="w-full"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-1 sm:gap-2">
            {(
              [
                { id: "home", label: isZh ? "我的主页" : "My Home" },
                { id: "procurement", label: isZh ? "采购协同" : "Procurement" },
                { id: "logistics", label: isZh ? "工厂物流" : "Plant Logistics" },
                { id: "finance", label: isZh ? "财务结算" : "Finance" },
              ] as const
            ).map((tab) => {
              const active = space === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSpace(tab.id)}
                  style={{
                    color: active ? "var(--fri-blue-ink)" : "var(--fri-ink-secondary)",
                    borderBottomColor: active ? "var(--fri-blue)" : "transparent",
                  }}
                  className="fri-focus border-b-[3px] px-3 py-3 text-xs font-bold transition-colors sm:px-3.5 sm:text-sm"
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <span
            style={{ color: "var(--fri-ink-muted)" }}
            className="hidden py-2 font-mono text-[11px] font-semibold sm:inline"
          >
            FY 2026 · Q4 · {activePlant}
          </span>
        </div>
      </div>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {banner ? (
          <FriMessageStrip
            tone={banner.tone}
            title={banner.text}
            onDismiss={() => setBanner(null)}
          />
        ) : (
          <FriMessageStrip
            tone="positive"
            title={
              isZh
                ? `欧洲四座工厂今日 OTIF 96.4% · 待审批 ${openTodoCount} 笔 · 本次已放行 ${approvedCount} / 驳回 ${rejectedCount}。`
                : `EU plant fleet at 96.4% OTIF · ${openTodoCount} open approvals · ${approvedCount} approved / ${rejectedCount} rejected.`
            }
          />
        )}

        {/* Section 1: Semantic KPI Tiles */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h1
              style={{ fontFamily: "var(--fri-font-display)" }}
              className="text-lg font-extrabold"
            >
              {space === "home"
                ? isZh
                  ? "欧洲供应链实时洞察"
                  : "European Supply-Chain Insights"
                : space === "procurement"
                  ? isZh
                    ? "采购订单与合同履约"
                    : "Procurement & Contract Compliance"
                  : space === "logistics"
                    ? isZh
                      ? "工厂齐套率与入库排程"
                      : "Plant Logistics & Inbound Flow"
                    : isZh
                      ? "应付账款与三单核销"
                      : "Finance & Accounts Payable"}
            </h1>
            <span style={{ color: "var(--fri-ink-muted)" }} className="font-mono text-xs">
              {isZh ? "点击磁贴联动下方洞察焦点" : "Click any tile to focus insight"}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <FriKpiTile
              title={isZh ? "准时足额交付 (OTIF)" : "Supplier OTIF"}
              subtitle={isZh ? "过去 30 天 · 四厂合计" : "Rolling 30d · 4 Plants"}
              value={space === "finance" ? "98.1%" : space === "logistics" ? "95.8%" : "96.4%"}
              delta="+2.1%"
              tone="positive"
              trend="up"
              active={selectedKpi === "otif"}
              onClick={() => setSelectedKpi("otif")}
            />
            <FriKpiTile
              title={isZh ? "在途采购总额" : "Open Purchase Spend"}
              subtitle={isZh ? "欧元本位币结算" : "EUR Reporting"}
              value={space === "procurement" ? "€2.48M" : "€1.84M"}
              delta="+4.8%"
              tone="info"
              trend="up"
              active={selectedKpi === "spend"}
              onClick={() => setSelectedKpi("spend")}
            />
            <FriKpiTile
              title={isZh ? "安全库存预警" : "Safety Stock Alerts"}
              subtitle={isZh ? "低于 7 日周转天数" : "Under 7-day cover"}
              value={space === "logistics" ? "11" : "7"}
              unit="SKUs"
              delta="-3"
              tone="critical"
              trend="down"
              active={selectedKpi === "stock"}
              onClick={() => setSelectedKpi("stock")}
            />
            <FriKpiTile
              title={isZh ? "待解冻阻断发票" : "Blocked Invoices"}
              subtitle={isZh ? "需三单差异核对" : "3-way mismatch"}
              value="€94.1K"
              delta="+1"
              tone="negative"
              trend="up"
              active={selectedKpi === "blocked"}
              onClick={() => setSelectedKpi("blocked")}
            />
          </div>
        </section>

        {/* Section 2: Actionable To-Dos + Interactive SVG Insights Cards */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* To-Dos Approval Center (7 cols) */}
          <section className="fri-card min-w-0 space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FriIcon icon={ClipboardCheck} size="md" />
                <h2
                  style={{ fontFamily: "var(--fri-font-display)" }}
                  className="text-base font-bold"
                >
                  {isZh ? "我的待办审批 (To-Dos)" : "My Pending Approvals"}
                </h2>
                <FriObjectStatus tone={openTodoCount === 0 ? "positive" : "info"} showIcon={false}>
                  {openTodoCount} {isZh ? "待处理" : "Open"}
                </FriObjectStatus>
              </div>

              <div className="flex items-center gap-1">
                {(
                  [
                    { id: "all", label: isZh ? "全部" : "All" },
                    { id: "open", label: isZh ? "待办" : "Open" },
                    { id: "decided", label: isZh ? "已处理" : "Decided" },
                  ] as const
                ).map((f) => {
                  const active = todoFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setTodoFilter(f.id)}
                      style={{
                        backgroundColor: active ? "var(--fri-blue-soft)" : "transparent",
                        color: active ? "var(--fri-blue-ink)" : "var(--fri-ink-muted)",
                        borderRadius: "var(--fri-radius-control)",
                      }}
                      className="fri-focus px-2.5 py-1 text-xs font-bold transition-colors"
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredTodos.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--fri-bg)",
                  borderColor: "var(--fri-border-subtle)",
                  borderRadius: "var(--fri-radius-control)",
                }}
                className="flex flex-col items-center gap-2 border p-6 text-center"
              >
                <p className="text-sm font-bold">
                  {isZh ? "当前分组暂无审批项目" : "No approval tasks in this view"}
                </p>
                <FriButton size="sm" variant="default" onClick={() => setTodoFilter("all")}>
                  {isZh ? "查看全部待办" : "Show All To-Dos"}
                </FriButton>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredTodos.map((item) => {
                  const state = getDecision(item.id);
                  const badgeTone: FriStatusTone =
                    state === "approved"
                      ? "positive"
                      : state === "rejected"
                        ? "negative"
                        : item.tone;
                  const badgeLabel =
                    state === "approved"
                      ? isZh
                        ? "已核准放行"
                        : "Released"
                      : state === "rejected"
                        ? isZh
                          ? "已驳回退修"
                          : "Rejected"
                        : isZh
                          ? item.status.zh
                          : item.status.en;

                  return (
                    <div
                      key={item.id}
                      style={{
                        backgroundColor: "var(--fri-bg)",
                        borderColor: "var(--fri-border-subtle)",
                        borderRadius: "var(--fri-radius-control)",
                      }}
                      className="flex flex-col justify-between gap-3 border p-3.5 sm:flex-row sm:items-center"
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
                          <FriObjectStatus tone={badgeTone}>{badgeLabel}</FriObjectStatus>
                        </div>
                        <div className="truncate text-xs font-semibold">
                          {item.supplier} ·{" "}
                          <span
                            style={{ color: "var(--fri-ink-secondary)" }}
                            className="font-normal"
                          >
                            {isZh ? item.summary.zh : item.summary.en}
                          </span>
                        </div>
                        <div
                          style={{ color: "var(--fri-ink-muted)" }}
                          className="inline-flex items-center gap-1 font-mono text-[11px]"
                        >
                          <FriIcon icon={Clock} size="xs" />
                          <span>{item.due}</span>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-2">
                        <span className="fri-tabular mr-1 font-mono text-sm font-bold">
                          {item.amount}
                        </span>
                        {state === "open" ? (
                          <>
                            <FriButton
                              size="sm"
                              variant="default"
                              onClick={() => handleDecision(item, "rejected")}
                            >
                              <FriIcon icon={XCircle} size="xs" />
                              <span>{isZh ? "驳回" : "Reject"}</span>
                            </FriButton>
                            <FriButton
                              size="sm"
                              variant="emphasized"
                              onClick={() => handleDecision(item, "approved")}
                            >
                              <FriIcon icon={CheckCircle2} size="xs" />
                              <span>{isZh ? "放行" : "Approve"}</span>
                            </FriButton>
                          </>
                        ) : (
                          <FriButton
                            size="sm"
                            variant="transparent"
                            onClick={() => handleDecision(item, "open")}
                          >
                            <FriIcon icon={RotateCcw} size="xs" />
                            <span>{isZh ? "撤销" : "Undo"}</span>
                          </FriButton>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Interactive SVG Insights Column (5 cols) */}
          <section className="min-w-0 space-y-4 lg:col-span-5">
            {/* SVG Chart 1: Plant OTIF Weekly Trend */}
            <div className="fri-card space-y-3 p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <FriIcon icon={BarChart3} size="md" />
                  <h2
                    style={{ fontFamily: "var(--fri-font-display)" }}
                    className="text-sm font-bold"
                  >
                    {isZh ? "周度 OTIF 交付走势" : "Weekly OTIF Delivery Trend"}
                  </h2>
                </div>
                <span
                  style={{
                    backgroundColor: "var(--fri-positive-soft)",
                    color: "var(--fri-positive-ink)",
                    borderRadius: "var(--fri-radius-pill)",
                  }}
                  className="fri-tabular px-2 py-0.5 font-mono text-[11px] font-bold"
                >
                  {weekDetail.week}: {weekDetail.otif}%
                </span>
              </div>

              <div className="grid grid-cols-5 items-end gap-2 pt-2">
                {OTIF_WEEKS.map((w) => {
                  const active = w.week === selectedWeek;
                  const barHeight = Math.max(26, Math.round((w.otif - 88) * 10));
                  return (
                    <button
                      key={w.week}
                      type="button"
                      onClick={() => setSelectedWeek(w.week)}
                      style={{ borderRadius: "var(--fri-radius-control)" }}
                      className="fri-focus group flex flex-col items-center gap-1.5 py-1"
                    >
                      <span
                        style={{
                          color: active ? "var(--fri-blue-ink)" : "var(--fri-ink-muted)",
                        }}
                        className="fri-tabular font-mono text-[10px] font-bold"
                      >
                        {w.otif}%
                      </span>
                      <div className="flex h-24 w-full items-end justify-center">
                        <svg
                          width="28"
                          height={barHeight}
                          viewBox={`0 0 28 ${barHeight}`}
                          aria-hidden="true"
                        >
                          <rect
                            x="0"
                            y="0"
                            width="28"
                            height={barHeight}
                            rx="6"
                            fill={active ? "var(--fri-blue)" : "var(--fri-surface-alt)"}
                            stroke={active ? "var(--fri-blue)" : "var(--fri-border)"}
                            strokeWidth="1"
                          />
                        </svg>
                      </div>
                      <span
                        style={{
                          color: active ? "var(--fri-ink)" : "var(--fri-ink-muted)",
                        }}
                        className="font-mono text-[11px] font-semibold"
                      >
                        {w.week}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                style={{
                  backgroundColor: "var(--fri-bg)",
                  borderColor: "var(--fri-border-subtle)",
                  borderRadius: "var(--fri-radius-control)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border px-3 py-2 text-xs"
              >
                <span style={{ color: "var(--fri-ink-secondary)" }}>
                  {isZh
                    ? `${weekDetail.week} 准时入库 ${weekDetail.shipments} 车次`
                    : `${weekDetail.week}: ${weekDetail.shipments} on-time deliveries`}
                </span>
                <span
                  style={{ color: "var(--fri-positive-ink)" }}
                  className="fri-tabular font-mono font-bold"
                >
                  WoW {weekDetail.variance}
                </span>
              </div>
            </div>

            {/* SVG Chart 2: Category Spend Mix */}
            <div className="fri-card space-y-3 p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 style={{ fontFamily: "var(--fri-font-display)" }} className="text-sm font-bold">
                  {isZh ? "Q4 采购品类支出占比" : "Q4 Spend by Material Group"}
                </h2>
                <span className="fri-tabular font-mono text-xs font-bold">
                  {spendDetail.amount} ({spendDetail.pct}%)
                </span>
              </div>

              <svg
                width="100%"
                height="16"
                viewBox="0 0 400 16"
                role="img"
                aria-label={isZh ? "品类支出比例条" : "Category spend distribution"}
                className="overflow-hidden rounded-full"
              >
                <rect x="0" y="0" width="160" height="16" fill="var(--fri-blue)" />
                <rect x="162" y="0" width="106" height="16" fill="var(--fri-positive)" />
                <rect x="270" y="0" width="78" height="16" fill="var(--fri-critical)" />
                <rect x="350" y="0" width="50" height="16" fill="var(--fri-info)" />
              </svg>

              <div className="grid grid-cols-2 gap-2">
                {SPEND_CATEGORIES.map((cat) => {
                  const active = cat.id === selectedSpendId;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedSpendId(cat.id)}
                      style={{
                        backgroundColor: active ? "var(--fri-surface-selected)" : "var(--fri-bg)",
                        borderColor: active ? "var(--fri-blue)" : "var(--fri-border-subtle)",
                        borderRadius: "var(--fri-radius-control)",
                      }}
                      className="fri-focus flex items-center justify-between gap-2 border px-2.5 py-2 text-left text-xs transition-colors"
                    >
                      <span className="flex min-w-0 items-center gap-1.5">
                        <span
                          style={{ backgroundColor: cat.tone }}
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                        />
                        <span className="truncate font-semibold">
                          {isZh ? cat.name.zh : cat.name.en}
                        </span>
                      </span>
                      <span className="fri-tabular shrink-0 font-mono text-[11px] font-bold">
                        {cat.pct}%
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        {/* Section 3: Pages & Apps Grid + Recently Visited Rail */}
        <div className="grid gap-6 lg:grid-cols-12">
          <section className="fri-card min-w-0 space-y-4 p-5 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h2
                  style={{ fontFamily: "var(--fri-font-display)" }}
                  className="text-base font-bold"
                >
                  {isZh ? "页面与应用磁贴" : "Pages & Favorite Apps"}
                </h2>
                <FriObjectStatus tone="neutral" showIcon={false}>
                  {pinnedIds.length} {isZh ? "已收藏" : "Pinned"}
                </FriObjectStatus>
              </div>
              <FriButton
                size="sm"
                variant={onlyPinned ? "emphasized" : "default"}
                onClick={() => setOnlyPinned((v) => !v)}
              >
                <FriIcon icon={Star} size="xs" />
                <span>
                  {isZh
                    ? onlyPinned
                      ? "仅显示收藏"
                      : "筛选收藏"
                    : onlyPinned
                      ? "Pinned Only"
                      : "Filter Pinned"}
                </span>
              </FriButton>
            </div>

            {visibleApps.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--fri-bg)",
                  borderColor: "var(--fri-border-subtle)",
                  borderRadius: "var(--fri-radius-control)",
                }}
                className="flex flex-col items-center gap-2 border p-6 text-center"
              >
                <p className="text-sm font-bold">
                  {isZh ? "该空间下暂无匹配应用" : "No apps match the current filter"}
                </p>
                <FriButton
                  size="sm"
                  variant="default"
                  onClick={() => {
                    setOnlyPinned(false);
                    setSpace("home");
                  }}
                >
                  {isZh ? "显示全部应用" : "Show All Apps"}
                </FriButton>
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {visibleApps.map((app) => {
                  const pinned = pinnedIds.includes(app.id);
                  return (
                    <div
                      key={app.id}
                      style={{
                        backgroundColor: "var(--fri-bg)",
                        borderColor: "var(--fri-border-subtle)",
                        borderRadius: "var(--fri-radius-control)",
                      }}
                      className="fri-row-interactive flex items-center justify-between gap-3 border p-3.5 transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => launchApp(app)}
                        className="fri-focus flex min-w-0 flex-1 items-center gap-3 text-left"
                      >
                        <span
                          style={{
                            backgroundColor: "var(--fri-blue-soft)",
                            color: "var(--fri-blue-soft-ink)",
                            borderRadius: "var(--fri-radius-control)",
                          }}
                          className="flex h-10 w-10 shrink-0 items-center justify-center"
                        >
                          <FriIcon icon={app.icon} size="md" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate text-sm font-bold">
                              {isZh ? app.title.zh : app.title.en}
                            </span>
                            <span
                              style={{
                                backgroundColor: "var(--fri-neutral-soft)",
                                color: "var(--fri-neutral-ink)",
                              }}
                              className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold"
                            >
                              {app.badge}
                            </span>
                          </div>
                          <div
                            style={{ color: "var(--fri-ink-muted)" }}
                            className="truncate text-xs"
                          >
                            {isZh ? app.meta.zh : app.meta.en}
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => togglePin(app.id)}
                        aria-label={
                          pinned ? (isZh ? "取消收藏" : "Unpin app") : isZh ? "收藏应用" : "Pin app"
                        }
                        aria-pressed={pinned}
                        style={{
                          color: pinned ? "var(--fri-critical)" : "var(--fri-ink-muted)",
                          backgroundColor: pinned ? "var(--fri-critical-soft)" : "transparent",
                          borderRadius: "var(--fri-radius-control)",
                        }}
                        className="fri-focus flex h-8 w-8 shrink-0 items-center justify-center transition-colors"
                      >
                        <FriIcon icon={Star} size="xs" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Recently Visited Rail (4 cols) */}
          <section className="fri-card min-w-0 space-y-3 p-5 lg:col-span-4">
            <div className="flex items-center gap-2">
              <FriIcon icon={History} size="md" />
              <h2 style={{ fontFamily: "var(--fri-font-display)" }} className="text-base font-bold">
                {isZh ? "最近访问记录" : "Recently Visited"}
              </h2>
            </div>
            <div className="space-y-2">
              {recentIds.map((id, idx) => {
                const app = APP_CATALOG.find((a) => a.id === id);
                if (!app) return null;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => launchApp(app)}
                    style={{
                      backgroundColor: "var(--fri-bg)",
                      borderColor: "var(--fri-border-subtle)",
                      borderRadius: "var(--fri-radius-control)",
                    }}
                    className="fri-focus fri-row-interactive flex w-full items-center justify-between gap-2 border px-3 py-2.5 text-left text-xs transition-colors"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <FriIcon icon={app.icon} size="xs" />
                      <span className="truncate font-semibold">
                        {isZh ? app.title.zh : app.title.en}
                      </span>
                    </span>
                    <span
                      style={{ color: "var(--fri-ink-muted)" }}
                      className="shrink-0 font-mono text-[10px]"
                    >
                      {idx === 0 ? (isZh ? "刚刚" : "Now") : `${idx * 14}m`}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Section 4: Live Plant Operational Ticker */}
        <section className="fri-card p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
            <span className="inline-flex items-center gap-2 text-xs font-bold">
              <FriIcon icon={Activity} size="sm" />
              <span style={{ fontFamily: "var(--fri-font-display)" }}>
                {isZh ? "欧洲工厂实时作业看板" : "Live European Plant Operational Ticker"}
              </span>
            </span>
            <span style={{ color: "var(--fri-ink-muted)" }} className="font-mono text-[11px]">
              CET 14:28 · EDI SYNC OK
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PLANT_TICKER.map((pl) => {
              const selected = activePlant === pl.code;
              return (
                <button
                  key={pl.code}
                  type="button"
                  onClick={() => setActivePlant(pl.code)}
                  style={{
                    backgroundColor: selected ? "var(--fri-surface-selected)" : "var(--fri-bg)",
                    borderColor: selected ? "var(--fri-blue)" : "var(--fri-border-subtle)",
                    borderRadius: "var(--fri-radius-control)",
                  }}
                  className="fri-focus flex flex-col gap-1.5 border p-3 text-left transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold">{pl.code}</span>
                    <FriObjectStatus tone={pl.tone} showIcon={false}>
                      {isZh ? pl.status.zh : pl.status.en}
                    </FriObjectStatus>
                  </div>
                  <div
                    style={{ color: "var(--fri-ink-secondary)" }}
                    className="text-xs font-medium"
                  >
                    {isZh ? pl.city.zh : pl.city.en}
                  </div>
                  <div
                    style={{ color: "var(--fri-ink-muted)" }}
                    className="fri-tabular flex items-center justify-between font-mono text-[11px]"
                  >
                    <span>OTIF {pl.otif}</span>
                    <span>
                      {isZh ? "月台" : "Docks"} {pl.docks}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
