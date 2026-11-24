import {
  Activity,
  BarChart3,
  CreditCard,
  Download,
  Filter,
  Home,
  Receipt,
  Search,
  ShieldCheck,
  Terminal,
  Users,
  Wallet,
} from "lucide-react";
import * as React from "react";
import {
  MeridianMark,
  StripeBadge,
  StripeButton,
  StripeCurrencyFigure,
  StripeElevationCard,
  StripeIcon,
  StripeSegmentedControl,
} from "../primitives";

type Currency = "USD" | "EUR" | "GBP" | "CNY";
type Period = "7d" | "30d" | "90d" | "1y";
type StatusFilter = "all" | "succeeded" | "pending" | "disputed";

const FX: Record<Currency, { symbol: string; rate: number }> = {
  USD: { symbol: "$", rate: 1 },
  EUR: { symbol: "€", rate: 0.92 },
  GBP: { symbol: "£", rate: 0.79 },
  CNY: { symbol: "¥", rate: 7.24 },
};

const PERIOD_SERIES: Record<
  Period,
  { labels: string[]; values: number[]; mrrBase: number; volBase: number }
> = {
  "7d": {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    values: [64, 72, 68, 84, 92, 78, 96],
    mrrBase: 418240,
    volBase: 194820,
  },
  "30d": {
    labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7"],
    values: [52, 58, 66, 71, 79, 88, 95],
    mrrBase: 418240,
    volBase: 862410,
  },
  "90d": {
    labels: ["M1", "M1.5", "M2", "M2.5", "M3", "M3.5", "Now"],
    values: [41, 49, 57, 65, 74, 86, 98],
    mrrBase: 418240,
    volBase: 2482910,
  },
  "1y": {
    labels: ["Q1", "Q2", "Q3", "Q4", "Q1'", "Q2'", "Now"],
    values: [28, 39, 48, 61, 72, 85, 100],
    mrrBase: 418240,
    volBase: 9842100,
  },
};

interface LedgerTx {
  id: string;
  customer: string;
  email: string;
  amountUsd: number;
  feeRate: number;
  status: "succeeded" | "pending" | "disputed";
  method: string;
  created: { zh: string; en: string };
  riskScore: number;
}

const TRANSACTIONS: LedgerTx[] = [
  {
    id: "ch_3Qx9K2Nori",
    customer: "Nori Labs Inc.",
    email: "billing@norilabs.dev",
    amountUsd: 12400,
    feeRate: 0.029,
    status: "succeeded",
    method: "Card •••• 4242",
    created: { zh: "2 分钟前", en: "2m ago" },
    riskScore: 4,
  },
  {
    id: "ch_3Qx9J8Kest",
    customer: "Kestrel Compute",
    email: "ap@kestrel.cloud",
    amountUsd: 4850,
    feeRate: 0.029,
    status: "succeeded",
    method: "Express Pay",
    created: { zh: "19 分钟前", en: "19m ago" },
    riskScore: 9,
  },
  {
    id: "ch_3Qx9H1Velo",
    customer: "Veloce Mobility",
    email: "finance@veloce.eu",
    amountUsd: 8920,
    feeRate: 0.015,
    status: "pending",
    method: "SEPA Debit",
    created: { zh: "48 分钟前", en: "48m ago" },
    riskScore: 16,
  },
  {
    id: "ch_3Qx8Z4Aure",
    customer: "Aurelia Studio",
    email: "ops@aurelia.co",
    amountUsd: 1690,
    feeRate: 0.029,
    status: "disputed",
    method: "Card •••• 1004",
    created: { zh: "2 小时前", en: "2h ago" },
    riskScore: 78,
  },
  {
    id: "ch_3Qx8R9Sola",
    customer: "Solstice Data",
    email: "treasury@solstice.io",
    amountUsd: 21500,
    feeRate: 0.022,
    status: "succeeded",
    method: "Wire ACH",
    created: { zh: "5 小时前", en: "5h ago" },
    riskScore: 2,
  },
];

function formatMoney(usd: number, currency: Currency) {
  const { symbol, rate } = FX[currency];
  const converted = usd * rate;
  const fixed = converted.toFixed(2);
  const [w, c] = fixed.split(".");
  const whole = Number(w).toLocaleString("en-US");
  return { symbol, whole, cents: c };
}

export default function StripeWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [currency, setCurrency] = React.useState<Currency>("USD");
  const [period, setPeriod] = React.useState<Period>("90d");
  const [statusFilter, setStatusFilter] = React.useState<StatusFilter>("all");
  const [query, setQuery] = React.useState("");
  const [activeNav, setActiveNav] = React.useState("home");
  const [selectedPoint, setSelectedPoint] = React.useState<number>(6);
  const [selectedTxId, setSelectedTxId] = React.useState<string>(TRANSACTIONS[0].id);

  const series = PERIOD_SERIES[period];
  const gross = formatMoney(series.volBase, currency);
  const mrr = formatMoney(series.mrrBase, currency);
  const payout = formatMoney(142680, currency);

  const filteredTx = TRANSACTIONS.filter((tx) => {
    if (statusFilter !== "all" && tx.status !== statusFilter) return false;
    if (query.trim()) {
      const q = query.toLowerCase();
      return (
        tx.customer.toLowerCase().includes(q) ||
        tx.id.toLowerCase().includes(q) ||
        tx.email.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const selectedTx = TRANSACTIONS.find((t) => t.id === selectedTxId) ?? TRANSACTIONS[0];
  const txMoney = formatMoney(selectedTx.amountUsd, currency);
  const txFee = formatMoney(selectedTx.amountUsd * selectedTx.feeRate + 0.3, currency);
  const txNet = formatMoney(
    selectedTx.amountUsd - (selectedTx.amountUsd * selectedTx.feeRate + 0.3),
    currency
  );

  const navItems = [
    { id: "home", icon: Home, label: isZh ? "概览" : "Home" },
    { id: "balances", icon: Wallet, label: isZh ? "资金余额" : "Balances" },
    { id: "transactions", icon: CreditCard, label: isZh ? "清算流水" : "Transactions" },
    { id: "customers", icon: Users, label: isZh ? "企业客户" : "Customers" },
    { id: "billing", icon: Receipt, label: isZh ? "订阅计费" : "Billing" },
    { id: "radar", icon: ShieldCheck, label: isZh ? "Radar 风控" : "Radar" },
    { id: "dev", icon: Terminal, label: isZh ? "开发者" : "Developers" },
  ];

  const statusLabel = (s: LedgerTx["status"]) => {
    if (s === "succeeded") return isZh ? "已清算" : "Succeeded";
    if (s === "pending") return isZh ? "处理中" : "Pending";
    return isZh ? "争议中" : "Disputed";
  };

  return (
    <div
      style={{
        backgroundColor: "var(--str-bg-canvas)",
        color: "var(--str-ink)",
        fontFamily: "var(--str-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <div className="mx-auto flex max-w-6xl flex-col lg:flex-row">
        {/* Compact Stripe Dashboard Sidebar */}
        <aside
          style={{
            backgroundColor: "var(--str-bg)",
            borderColor: "var(--str-border)",
          }}
          className="w-full shrink-0 border-b px-4 py-4 lg:w-56 lg:border-r lg:border-b-0"
        >
          <div className="flex items-center justify-between gap-2 pb-4">
            <div className="flex items-center gap-2">
              <MeridianMark className="h-6 w-6" />
              <div>
                <div
                  style={{ fontFamily: "var(--str-font-display)", color: "var(--str-ink-strong)" }}
                  className="text-sm font-bold leading-tight"
                >
                  Meridian HQ
                </div>
                <div className="text-[10px] font-medium text-[var(--str-ink-muted)]">
                  acct_1QxM90Live
                </div>
              </div>
            </div>
            <StripeBadge tone="succeeded" dot pulse>
              {isZh ? "生产" : "Live"}
            </StripeBadge>
          </div>

          <nav className="flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
            {navItems.map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveNav(item.id)}
                  style={{
                    backgroundColor: active ? "var(--str-bg-active)" : "transparent",
                    color: active ? "var(--str-accent-ink)" : "var(--str-ink-secondary)",
                  }}
                  className="str-btn-motion flex shrink-0 cursor-pointer items-center gap-2.5 rounded-[7px] px-2.5 py-2 text-xs font-semibold whitespace-nowrap hover:bg-[var(--str-bg-hover)]"
                >
                  <StripeIcon icon={item.icon} size="xs" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Financial Workspace */}
        <main className="min-w-0 flex-1 space-y-5 p-4 sm:p-6">
          {/* Top Bar with Currency Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1
                style={{ fontFamily: "var(--str-font-display)", color: "var(--str-ink-strong)" }}
                className="text-xl font-extrabold tracking-[-0.025em]"
              >
                {isZh ? "财务与清算控制台" : "Financial & Settlement Overview"}
              </h1>
              <p className="text-xs text-[var(--str-ink-secondary)]">
                {isZh
                  ? "切换结算币种即时重算全部营收指标与净清算账本"
                  : "Switch reporting currency to recalculate all revenue KPIs and settlement ledgers live"}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <StripeSegmentedControl
                value={currency}
                onChange={setCurrency}
                options={[
                  { value: "USD", label: "USD $" },
                  { value: "EUR", label: "EUR €" },
                  { value: "GBP", label: "GBP £" },
                  { value: "CNY", label: "CNY ¥" },
                ]}
              />
              <StripeButton variant="outline" size="sm">
                <span className="inline-flex items-center gap-1.5">
                  <Download size={13} />
                  {isZh ? "导出对账" : "Export"}
                </span>
              </StripeButton>
            </div>
          </div>

          {/* 3-Column KPI Strip */}
          <div className="grid gap-4 sm:grid-cols-3">
            <StripeElevationCard level="sm" className="space-y-2 p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--str-ink-muted)]">
                <span>{isZh ? "总交易额 (Gross Volume)" : "Gross Volume"}</span>
                <StripeIcon icon={BarChart3} size="xs" className="text-[var(--str-accent)]" />
              </div>
              <StripeCurrencyFigure
                symbol={gross.symbol}
                whole={gross.whole}
                cents={gross.cents}
                delta="+18.4%"
                size="md"
              />
              <div className="str-tabular text-[11px] text-[var(--str-ink-muted)]">
                {isZh
                  ? "授权通过率 99.42% · 较上周期 +0.31%"
                  : "99.42% auth rate · +0.31% vs prior"}
              </div>
            </StripeElevationCard>

            <StripeElevationCard level="sm" className="space-y-2 p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--str-ink-muted)]">
                <span>{isZh ? "净月度经常性收入 (MRR)" : "Net MRR"}</span>
                <StripeIcon icon={Activity} size="xs" className="text-[var(--str-cyan-ink)]" />
              </div>
              <StripeCurrencyFigure symbol={mrr.symbol} whole={mrr.whole} delta="+9.2%" size="md" />
              <div className="str-tabular text-[11px] text-[var(--str-ink-muted)]">
                {isZh ? "净留存率 NRR 124.8% · 流失率 0.6%" : "NRR 124.8% · Voluntary churn 0.6%"}
              </div>
            </StripeElevationCard>

            <StripeElevationCard level="sm" className="space-y-2 p-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--str-ink-muted)]">
                <span>{isZh ? "待打款清算余额" : "Next Scheduled Payout"}</span>
                <StripeIcon icon={Wallet} size="xs" className="text-[var(--str-green)]" />
              </div>
              <StripeCurrencyFigure
                symbol={payout.symbol}
                whole={payout.whole}
                cents={payout.cents}
                delta="T+1"
                size="md"
              />
              <div className="str-tabular text-[11px] text-[var(--str-ink-muted)]">
                {isZh ? "预计明日 09:00 UTC 入账至硅谷主户" : "Est. arrival tomorrow 09:00 UTC"}
              </div>
            </StripeElevationCard>
          </div>

          {/* Interactive Tabular-Nums MRR & Volume Chart */}
          <StripeElevationCard level="sm" className="space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-sm font-bold text-[var(--str-ink-strong)]">
                  {isZh ? "经常性收入与清算趋势" : "Recurring Revenue & Settlement Velocity"}
                </div>
                <div className="str-tabular text-xs text-[var(--str-ink-secondary)]">
                  {isZh ? "当前聚焦区间：" : "Focused bucket: "}
                  <strong className="text-[var(--str-ink-strong)]">
                    {series.labels[selectedPoint]}
                  </strong>{" "}
                  · {FX[currency].symbol}
                  {Math.round(
                    series.values[selectedPoint] * 4850 * FX[currency].rate
                  ).toLocaleString("en-US")}
                </div>
              </div>
              <StripeSegmentedControl
                value={period}
                onChange={(p) => {
                  setPeriod(p);
                  setSelectedPoint(6);
                }}
                options={[
                  { value: "7d", label: "7D" },
                  { value: "30d", label: "30D" },
                  { value: "90d", label: "90D" },
                  { value: "1y", label: "1Y" },
                ]}
              />
            </div>

            <div className="grid grid-cols-7 items-end gap-2 pt-2 sm:gap-3" style={{ height: 156 }}>
              {series.values.map((val, idx) => {
                const active = idx === selectedPoint;
                return (
                  <button
                    key={`${period}-${series.labels[idx]}`}
                    type="button"
                    onClick={() => setSelectedPoint(idx)}
                    className="group flex h-full cursor-pointer flex-col items-center justify-end gap-2"
                  >
                    <div className="relative flex w-full flex-1 items-end">
                      <div
                        style={{
                          height: `${val}%`,
                          background: active
                            ? "linear-gradient(180deg, var(--str-accent) 0%, var(--str-cyan) 100%)"
                            : "var(--str-accent-soft)",
                          borderColor: active ? "var(--str-accent)" : "transparent",
                        }}
                        className="str-btn-motion w-full rounded-t-[6px] border group-hover:brightness-95"
                      />
                    </div>
                    <span
                      style={{
                        color: active ? "var(--str-ink-strong)" : "var(--str-ink-muted)",
                      }}
                      className="str-tabular text-[11px] font-semibold"
                    >
                      {series.labels[idx]}
                    </span>
                  </button>
                );
              })}
            </div>
          </StripeElevationCard>

          {/* Live Settlement Ledger + Clickable Breakdown Drawer */}
          <div className="grid gap-4 xl:grid-cols-12">
            <StripeElevationCard level="sm" className="min-w-0 overflow-hidden xl:col-span-8">
              <div
                style={{ borderColor: "var(--str-border)" }}
                className="flex flex-wrap items-center justify-between gap-3 border-b p-4"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <StripeIcon icon={Filter} size="xs" className="text-[var(--str-ink-muted)]" />
                  <StripeSegmentedControl
                    value={statusFilter}
                    onChange={setStatusFilter}
                    options={[
                      { value: "all", label: isZh ? "全部" : "All" },
                      { value: "succeeded", label: isZh ? "已清算" : "Succeeded" },
                      { value: "pending", label: isZh ? "处理中" : "Pending" },
                      { value: "disputed", label: isZh ? "争议" : "Disputed" },
                    ]}
                  />
                </div>
                <div className="relative min-w-[160px] flex-1 sm:max-w-[220px]">
                  <Search
                    size={13}
                    className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[var(--str-ink-muted)]"
                  />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={isZh ? "筛选商户或交易号…" : "Filter customer or ID…"}
                    style={{
                      backgroundColor: "var(--str-bg-canvas)",
                      borderColor: "var(--str-border)",
                      color: "var(--str-ink-strong)",
                    }}
                    className="h-8 w-full rounded-[6px] border pr-2.5 pl-8 text-xs outline-none focus:border-[var(--str-accent)]"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--str-bg-canvas)",
                        borderColor: "var(--str-border)",
                        color: "var(--str-ink-muted)",
                      }}
                      className="border-b text-[11px] font-semibold uppercase tracking-[0.04em]"
                    >
                      <th className="px-4 py-2.5">{isZh ? "金额" : "Amount"}</th>
                      <th className="px-3 py-2.5">{isZh ? "状态" : "Status"}</th>
                      <th className="px-3 py-2.5">{isZh ? "企业客户" : "Customer"}</th>
                      <th className="px-3 py-2.5">{isZh ? "支付方式" : "Method"}</th>
                      <th className="px-4 py-2.5 text-right">{isZh ? "时间" : "Time"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--str-border)]">
                    {filteredTx.map((tx) => {
                      const amt = formatMoney(tx.amountUsd, currency);
                      const active = tx.id === selectedTx.id;
                      return (
                        <tr
                          key={tx.id}
                          onClick={() => setSelectedTxId(tx.id)}
                          style={{
                            backgroundColor: active ? "var(--str-bg-active)" : "transparent",
                          }}
                          className="cursor-pointer transition-colors hover:bg-[var(--str-bg-hover)]"
                        >
                          <td className="str-tabular px-4 py-3 font-bold text-[var(--str-ink-strong)] whitespace-nowrap">
                            {amt.symbol}
                            {amt.whole}.{amt.cents}
                          </td>
                          <td className="px-3 py-3">
                            <StripeBadge tone={tx.status} dot>
                              {statusLabel(tx.status)}
                            </StripeBadge>
                          </td>
                          <td className="px-3 py-3">
                            <div className="font-semibold text-[var(--str-ink-strong)]">
                              {tx.customer}
                            </div>
                            <div className="text-[11px] text-[var(--str-ink-muted)]">
                              {tx.email}
                            </div>
                          </td>
                          <td className="str-tabular px-3 py-3 text-[var(--str-ink-secondary)] whitespace-nowrap">
                            {tx.method}
                          </td>
                          <td className="str-tabular px-4 py-3 text-right text-[var(--str-ink-muted)] whitespace-nowrap">
                            {tx.created[locale]}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </StripeElevationCard>

            {/* Settlement Fee Breakdown Drawer */}
            <StripeElevationCard
              level="sm"
              className="flex flex-col justify-between space-y-4 p-4 xl:col-span-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-[0.04em] text-[var(--str-ink-muted)]">
                    {isZh ? "清算拆账明细" : "Settlement Breakdown"}
                  </span>
                  <StripeBadge tone={selectedTx.status} dot>
                    {statusLabel(selectedTx.status)}
                  </StripeBadge>
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: "var(--str-font-display)",
                      color: "var(--str-ink-strong)",
                    }}
                    className="str-tabular text-2xl font-extrabold"
                  >
                    {txMoney.symbol}
                    {txMoney.whole}.{txMoney.cents}
                  </div>
                  <div
                    style={{ fontFamily: "var(--str-font-mono)" }}
                    className="mt-0.5 text-[11px] text-[var(--str-ink-muted)]"
                  >
                    {selectedTx.id}
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "var(--str-bg-canvas)",
                    borderColor: "var(--str-border)",
                  }}
                  className="str-tabular space-y-2 rounded-[8px] border p-3 text-xs"
                >
                  <div className="flex justify-between">
                    <span className="text-[var(--str-ink-secondary)]">
                      {isZh ? "商户名称" : "Merchant"}
                    </span>
                    <span className="font-semibold text-[var(--str-ink-strong)]">
                      {selectedTx.customer}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--str-ink-secondary)]">
                      {isZh ? "处理手续费" : "Processing fee"}
                    </span>
                    <span className="text-[var(--str-red-ink)]">
                      -{txFee.symbol}
                      {txFee.whole}.{txFee.cents}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[var(--str-border)] pt-2 font-bold">
                    <span className="text-[var(--str-ink-strong)]">
                      {isZh ? "净入账金额" : "Net settled"}
                    </span>
                    <span className="text-[var(--str-green-ink)]">
                      {txNet.symbol}
                      {txNet.whole}.{txNet.cents}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--str-ink-secondary)]">
                    {isZh ? "Radar 风险评分" : "Radar risk score"}
                  </span>
                  <StripeBadge
                    tone={
                      selectedTx.riskScore < 20
                        ? "succeeded"
                        : selectedTx.riskScore < 60
                          ? "pending"
                          : "disputed"
                    }
                  >
                    {selectedTx.riskScore} / 100
                  </StripeBadge>
                </div>
              </div>

              <StripeButton variant="outline" size="sm" arrow className="w-full">
                {isZh ? "查看完整事件时间轴" : "Inspect full event timeline"}
              </StripeButton>
            </StripeElevationCard>
          </div>
        </main>
      </div>
    </div>
  );
}
