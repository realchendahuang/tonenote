import {
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  Check,
  Copy,
  CreditCard,
  Landmark,
  Plus,
  Send,
  Wallet,
} from "lucide-react";
import * as React from "react";
import {
  computeWiseQuote,
  FastRailMark,
  formatWiseMoney,
  WISE_CURRENCIES,
  WiseBadge,
  WiseButton,
  WiseCard,
  type WiseCurrencyCode,
  WiseCurrencyEmblem,
  WiseIcon,
} from "../primitives";

interface BalanceJar {
  code: WiseCurrencyCode;
  balance: number;
  label: { zh: string; en: string };
  accountTitle: { zh: string; en: string };
  routingLabel: string;
  routingValue: string;
  accountNumber: string;
}

const INITIAL_JARS: BalanceJar[] = [
  {
    code: "USD",
    balance: 18420.5,
    label: { zh: "北美收款罐", en: "US Operating Jar" },
    accountTitle: { zh: "美国本地 ACH 账号", en: "US Local ACH Details" },
    routingLabel: "ACH Routing",
    routingValue: "026073150",
    accountNumber: "8310 4920 1184",
  },
  {
    code: "EUR",
    balance: 12640.0,
    label: { zh: "欧洲客户罐", en: "Euro Studio Jar" },
    accountTitle: { zh: "比利时本地 IBAN", en: "Belgian SEPA IBAN" },
    routingLabel: "BIC / SWIFT",
    routingValue: "FRBEBEBBXXX",
    accountNumber: "BE68 9670 4412 8801",
  },
  {
    code: "GBP",
    balance: 6910.25,
    label: { zh: "伦敦差旅罐", en: "UK Travel & Tax Jar" },
    accountTitle: { zh: "英国本地 Sort Code", en: "UK Faster Payments" },
    routingLabel: "Sort Code",
    routingValue: "23-14-70",
    accountNumber: "4819 2054",
  },
  {
    code: "JPY",
    balance: 942000,
    label: { zh: "东京采购罐", en: "Tokyo Vendor Jar" },
    accountTitle: { zh: "日本本地 Zengin 账号", en: "Japan Domestic Rail" },
    routingLabel: "Branch Code",
    routingValue: "001 · Shibuya",
    accountNumber: "7042 8819",
  },
  {
    code: "CNY",
    balance: 48200.0,
    label: { zh: "跨境结算罐", en: "CNY Settlement Jar" },
    accountTitle: { zh: "本地快捷结算", en: "Local CNY Payout" },
    routingLabel: "Rail ID",
    routingValue: "CN-FAST-8821",
    accountNumber: "6222 0210 9941 0028",
  },
];

interface ActivityItem {
  id: string;
  kind: "transfer" | "convert" | "card";
  title: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  amountText: string;
  fxNote: string;
  positive: boolean;
  time: { zh: string; en: string };
}

const INITIAL_ACTIVITY: ActivityItem[] = [
  {
    id: "tx-1",
    kind: "transfer",
    title: { zh: "Nordic Cloud GmbH", en: "Nordic Cloud GmbH" },
    subtitle: { zh: "SEPA 即时收款入账", en: "Received via SEPA Instant" },
    amountText: "+ €4,200.00",
    fxNote: "EUR Jar · 0.00 fee",
    positive: true,
    time: { zh: "14 分钟前", en: "14m ago" },
  },
  {
    id: "tx-2",
    kind: "convert",
    title: { zh: "罐间即时换汇 USD → JPY", en: "Instant Convert USD → JPY" },
    subtitle: { zh: "实时中间价自动结算", en: "Settled at mid-market rate" },
    amountText: "+ ¥306,800",
    fxNote: "1 USD = 153.40 JPY",
    positive: true,
    time: { zh: "2 小时前", en: "2h ago" },
  },
  {
    id: "tx-3",
    kind: "card",
    title: { zh: "Shibuya Roasters Coffee", en: "Shibuya Roasters Coffee" },
    subtitle: { zh: "多币种借记卡非接支付", en: "Contactless multi-currency card" },
    amountText: "− ¥1,480",
    fxNote: "Paid directly from JPY Jar",
    positive: false,
    time: { zh: "昨天 16:42", en: "Yesterday 16:42" },
  },
  {
    id: "tx-4",
    kind: "transfer",
    title: { zh: "Kestrel Design Studio", en: "Kestrel Design Studio" },
    subtitle: { zh: "跨境供应商汇款", en: "Cross-border supplier payout" },
    amountText: "− $2,150.00",
    fxNote: "Sent £1,683.40 GBP · $9.12 fee",
    positive: false,
    time: { zh: "3 月 18 日", en: "Mar 18" },
  },
];

export default function WiseWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [jars, setJars] = React.useState<BalanceJar[]>(INITIAL_JARS);
  const [selectedCode, setSelectedCode] = React.useState<WiseCurrencyCode>("USD");
  const [displayCur, setDisplayCur] = React.useState<WiseCurrencyCode>("USD");
  const [copiedField, setCopiedField] = React.useState<string | null>(null);
  const [activityFilter, setActivityFilter] = React.useState<
    "all" | "transfer" | "convert" | "card"
  >("all");
  const [activity, setActivity] = React.useState<ActivityItem[]>(INITIAL_ACTIVITY);

  // Instant Jar-to-Jar Converter state
  const [convertTarget, setConvertTarget] = React.useState<WiseCurrencyCode>("EUR");
  const [convertAmt, setConvertAmt] = React.useState("500");
  const [convertDone, setConvertDone] = React.useState<string | null>(null);

  const selectedJar = jars.find((j) => j.code === selectedCode) ?? jars[0];

  const totalUsd = jars.reduce(
    (sum, jar) => sum + jar.balance / WISE_CURRENCIES[jar.code].rateFromUsd,
    0
  );
  const totalInDisplay = totalUsd * WISE_CURRENCIES[displayCur].rateFromUsd;

  const actualTarget =
    convertTarget === selectedCode ? (selectedCode === "USD" ? "EUR" : "USD") : convertTarget;
  const parsedConvert = Number.parseFloat(convertAmt) || 0;
  const clampedConvert = Math.min(parsedConvert, selectedJar.balance);
  const convQuote = computeWiseQuote(clampedConvert, selectedCode, actualTarget);

  const handleCopy = (key: string) => {
    setCopiedField(key);
    window.setTimeout(() => setCopiedField(null), 1600);
  };

  const handleExecuteConvert = () => {
    if (clampedConvert <= 0) return;
    setJars((prev) =>
      prev.map((j) => {
        if (j.code === selectedCode) {
          return { ...j, balance: Math.max(0, j.balance - clampedConvert) };
        }
        if (j.code === actualTarget) {
          return { ...j, balance: j.balance + convQuote.recipientGets };
        }
        return j;
      })
    );
    const outText = `+ ${WISE_CURRENCIES[actualTarget].symbol}${formatWiseMoney(convQuote.recipientGets, actualTarget)}`;
    setActivity((prev) => [
      {
        id: `conv-${Date.now()}`,
        kind: "convert",
        title: {
          zh: `罐间即时换汇 ${selectedCode} → ${actualTarget}`,
          en: `Instant Convert ${selectedCode} → ${actualTarget}`,
        },
        subtitle: { zh: "真实中间价即时到罐", en: "Converted instantly at mid-market FX" },
        amountText: outText,
        fxNote: `1 ${selectedCode} = ${convQuote.midRate.toFixed(actualTarget === "JPY" ? 2 : 4)} ${actualTarget}`,
        positive: true,
        time: { zh: "刚刚", en: "Just now" },
      },
      ...prev,
    ]);
    setConvertDone(
      isZh
        ? `已将 ${WISE_CURRENCIES[selectedCode].symbol}${formatWiseMoney(clampedConvert, selectedCode)} 换成 ${outText}`
        : `Converted ${WISE_CURRENCIES[selectedCode].symbol}${formatWiseMoney(clampedConvert, selectedCode)} into ${outText}`
    );
  };

  const filteredActivity =
    activityFilter === "all" ? activity : activity.filter((item) => item.kind === activityFilter);

  return (
    <div
      style={{
        backgroundColor: "var(--wis-bg-canvas)",
        color: "var(--wis-ink)",
        fontFamily: "var(--wis-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Top Consolidated Portfolio Header */}
        <WiseCard radius="lg" className="p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <FastRailMark className="h-6 w-6" />
                <span className="text-xs font-bold uppercase tracking-[0.06em] text-[var(--wis-ink-muted)]">
                  {isZh ? "无国界总资产余额" : "TOTAL BORDERLESS BALANCE"}
                </span>
                <WiseBadge tone="lime" dot>
                  {isZh ? "5 个活跃资金罐" : "5 Active Jars"}
                </WiseBadge>
              </div>
              <div className="flex flex-wrap items-baseline gap-3">
                <div
                  style={{ fontFamily: "var(--wis-font-display)", color: "var(--wis-ink-forest)" }}
                  className="wis-tabular text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl"
                >
                  {WISE_CURRENCIES[displayCur].symbol}
                  {formatWiseMoney(totalInDisplay, displayCur)}{" "}
                  <span className="text-lg font-bold text-[var(--wis-ink-muted)]">
                    {displayCur}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {(["USD", "EUR", "GBP", "CNY"] as WiseCurrencyCode[]).map((c) => {
                    const active = c === displayCur;
                    return (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setDisplayCur(c)}
                        style={{
                          backgroundColor: active ? "var(--wis-forest)" : "var(--wis-bg-subtle)",
                          color: active ? "var(--wis-ink-on-forest)" : "var(--wis-ink-secondary)",
                        }}
                        className="cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                      >
                        {c}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <WiseButton variant="lime" size="md">
                <WiseIcon icon={Send} size="xs" />
                <span>{isZh ? "发起汇款" : "Send"}</span>
              </WiseButton>
              <WiseButton variant="forest" size="md">
                <WiseIcon icon={Plus} size="xs" />
                <span>{isZh ? "存入资金" : "Add money"}</span>
              </WiseButton>
              <WiseButton variant="outline" size="md">
                <WiseIcon icon={ArrowDownLeft} size="xs" />
                <span>{isZh ? "收款请求" : "Request"}</span>
              </WiseButton>
            </div>
          </div>
        </WiseCard>

        {/* Multi-Currency Balance Jars Grid */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              style={{ fontFamily: "var(--wis-font-display)", color: "var(--wis-ink)" }}
              className="text-base font-extrabold uppercase tracking-[-0.01em]"
            >
              {isZh ? "多币种资金罐 (Balance Jars)" : "MULTI-CURRENCY BALANCE JARS"}
            </h2>
            <span className="text-xs font-medium text-[var(--wis-ink-muted)]">
              {isZh
                ? "点击任意资金罐查看本地收款账号并即时换汇"
                : "Select any Jar for local routing details & instant conversion"}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {jars.map((jar) => {
              const active = jar.code === selectedCode;
              const meta = WISE_CURRENCIES[jar.code];
              return (
                <button
                  key={jar.code}
                  type="button"
                  onClick={() => {
                    setSelectedCode(jar.code);
                    setConvertDone(null);
                  }}
                  style={{
                    backgroundColor: active ? "var(--wis-forest)" : "var(--wis-bg-card)",
                    color: active ? "var(--wis-ink-on-forest-strong)" : "var(--wis-ink)",
                    borderColor: active ? "var(--wis-lime)" : "var(--wis-border)",
                    borderRadius: "var(--wis-radius-md)",
                  }}
                  className="wis-pill-motion flex min-w-0 cursor-pointer flex-col justify-between border-2 p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--wis-border-focus)] focus-visible:ring-offset-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2">
                      <WiseCurrencyEmblem code={jar.code} size={26} />
                      <span className="text-sm font-extrabold">{jar.code}</span>
                    </div>
                    {active ? (
                      <span
                        style={{
                          backgroundColor: "var(--wis-lime)",
                          color: "var(--wis-ink-on-lime)",
                        }}
                        className="rounded-full px-2 py-0.5 text-[10px] font-extrabold"
                      >
                        {isZh ? "已选中" : "Active"}
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-5 space-y-0.5">
                    <div
                      style={{ fontFamily: "var(--wis-font-display)" }}
                      className="wis-tabular truncate text-xl font-extrabold"
                    >
                      {meta.symbol}
                      {formatWiseMoney(jar.balance, jar.code)}
                    </div>
                    <div
                      style={{
                        color: active ? "var(--wis-ink-on-forest-muted)" : "var(--wis-ink-muted)",
                      }}
                      className="truncate text-[11px] font-medium"
                    >
                      {jar.label[locale]}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Jar Routing Details + Instant Jar Conversion */}
        <section className="grid gap-5 lg:grid-cols-12">
          {/* Left: Selected Jar Local Bank Details */}
          <WiseCard radius="lg" className="min-w-0 space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <WiseCurrencyEmblem code={selectedJar.code} size={24} />
                <div>
                  <h3
                    style={{ fontFamily: "var(--wis-font-display)", color: "var(--wis-ink)" }}
                    className="text-sm font-extrabold"
                  >
                    {selectedJar.accountTitle[locale]}
                  </h3>
                  <p className="text-[11px] text-[var(--wis-ink-muted)]">
                    {WISE_CURRENCIES[selectedJar.code].rail[locale]}
                  </p>
                </div>
              </div>
              <WiseBadge tone="positive" dot>
                {isZh ? "免手续费收款" : "Zero incoming fee"}
              </WiseBadge>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div
                style={{
                  backgroundColor: "var(--wis-bg-subtle)",
                  borderRadius: "var(--wis-radius-sm)",
                }}
                className="min-w-0 p-3"
              >
                <div className="text-[11px] font-semibold text-[var(--wis-ink-muted)]">
                  {selectedJar.routingLabel}
                </div>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <span
                    style={{ fontFamily: "var(--wis-font-mono)" }}
                    className="truncate text-xs font-bold text-[var(--wis-ink)]"
                  >
                    {selectedJar.routingValue}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy("routing")}
                    style={{ color: "var(--wis-ink-forest)" }}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-[11px] font-bold"
                  >
                    <WiseIcon icon={copiedField === "routing" ? Check : Copy} size="xs" />
                    <span>
                      {copiedField === "routing"
                        ? isZh
                          ? "已复制"
                          : "Copied"
                        : isZh
                          ? "复制"
                          : "Copy"}
                    </span>
                  </button>
                </div>
              </div>

              <div
                style={{
                  backgroundColor: "var(--wis-bg-subtle)",
                  borderRadius: "var(--wis-radius-sm)",
                }}
                className="min-w-0 p-3"
              >
                <div className="text-[11px] font-semibold text-[var(--wis-ink-muted)]">
                  {isZh ? "收款账号 / IBAN" : "Account Number / IBAN"}
                </div>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <span
                    style={{ fontFamily: "var(--wis-font-mono)" }}
                    className="truncate text-xs font-bold text-[var(--wis-ink)]"
                  >
                    {selectedJar.accountNumber}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy("acct")}
                    style={{ color: "var(--wis-ink-forest)" }}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-[11px] font-bold"
                  >
                    <WiseIcon icon={copiedField === "acct" ? Check : Copy} size="xs" />
                    <span>
                      {copiedField === "acct"
                        ? isZh
                          ? "已复制"
                          : "Copied"
                        : isZh
                          ? "复制"
                          : "Copy"}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--wis-ink-secondary)]">
              <WiseIcon icon={Landmark} size="xs" className="text-[var(--wis-ink-forest)]" />
              <span>
                {isZh
                  ? "像本地企业一样直接接收工资、平台结款或客户电汇，资金直接落入对应币种罐。"
                  : "Share these details with employers, clients, or marketplaces to get paid with zero FX conversion fees."}
              </span>
            </div>
          </WiseCard>

          {/* Right: Instant Jar-to-Jar Converter */}
          <WiseCard radius="lg" className="min-w-0 space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3
                style={{ fontFamily: "var(--wis-font-display)", color: "var(--wis-ink)" }}
                className="inline-flex items-center gap-1.5 text-sm font-extrabold"
              >
                <WiseIcon
                  icon={ArrowLeftRight}
                  size="sm"
                  className="text-[var(--wis-ink-forest)]"
                />
                <span>
                  {isZh
                    ? `从 ${selectedCode} 罐即时换汇`
                    : `Instant Convert from ${selectedCode} Jar`}
                </span>
              </h3>
              <span
                style={{ fontFamily: "var(--wis-font-mono)" }}
                className="wis-tabular text-[11px] font-bold text-[var(--wis-ink-muted)]"
              >
                1 {selectedCode} = {convQuote.midRate.toFixed(actualTarget === "JPY" ? 2 : 4)}{" "}
                {actualTarget}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="min-w-0 space-y-1">
                <label className="text-[11px] font-bold text-[var(--wis-ink-muted)]">
                  {isZh ? `转出金额 (${selectedCode})` : `Amount (${selectedCode})`}
                </label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={convertAmt}
                  onChange={(e) => {
                    setConvertAmt(e.target.value.replace(/[^0-9.]/g, ""));
                    setConvertDone(null);
                  }}
                  style={{
                    backgroundColor: "var(--wis-bg)",
                    borderColor: "var(--wis-border-strong)",
                    borderRadius: "var(--wis-radius-sm)",
                    color: "var(--wis-ink)",
                  }}
                  className="wis-tabular w-full border px-3 py-2 text-sm font-extrabold outline-none"
                />
              </div>

              <div className="min-w-0 space-y-1">
                <label className="text-[11px] font-bold text-[var(--wis-ink-muted)]">
                  {isZh ? "目标资金罐" : "Target Jar"}
                </label>
                <select
                  value={actualTarget}
                  onChange={(e) => {
                    setConvertTarget(e.target.value as WiseCurrencyCode);
                    setConvertDone(null);
                  }}
                  style={{
                    backgroundColor: "var(--wis-bg)",
                    borderColor: "var(--wis-border-strong)",
                    borderRadius: "var(--wis-radius-sm)",
                    color: "var(--wis-ink)",
                  }}
                  className="w-full cursor-pointer border px-3 py-2 text-sm font-extrabold outline-none"
                >
                  {jars
                    .filter((j) => j.code !== selectedCode)
                    .map((j) => (
                      <option key={j.code} value={j.code}>
                        {j.code} — {j.label[locale]}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="wis-tabular text-[var(--wis-ink-secondary)]">
                {isZh ? "预计入罐：" : "Estimated arrival: "}
                <strong className="text-[var(--wis-ink-forest)]">
                  {WISE_CURRENCIES[actualTarget].symbol}
                  {formatWiseMoney(convQuote.recipientGets, actualTarget)} {actualTarget}
                </strong>
              </span>
              <WiseButton variant="lime" size="sm" onClick={handleExecuteConvert}>
                <WiseIcon icon={Wallet} size="xs" />
                <span>{isZh ? "立即换汇入罐" : "Convert now"}</span>
              </WiseButton>
            </div>

            {convertDone ? (
              <div
                style={{
                  backgroundColor: "var(--wis-bg-lime-soft)",
                  color: "var(--wis-positive-ink)",
                  borderRadius: "var(--wis-radius-sm)",
                }}
                className="wis-step-in px-3 py-2 text-xs font-bold"
              >
                {convertDone}
              </div>
            ) : null}
          </WiseCard>
        </section>

        {/* Filterable Multi-Currency Activity Feed */}
        <WiseCard radius="lg" className="p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2
              style={{ fontFamily: "var(--wis-font-display)", color: "var(--wis-ink)" }}
              className="text-base font-extrabold"
            >
              {isZh ? "多币种实时交易动态" : "Multi-Currency Activity"}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "all", label: isZh ? "全部" : "All" },
                  { id: "transfer", label: isZh ? "跨境汇款" : "Transfers" },
                  { id: "convert", label: isZh ? "罐间换汇" : "Conversions" },
                  { id: "card", label: isZh ? "借记卡消费" : "Card Spend" },
                ] as const
              ).map((tab) => {
                const active = tab.id === activityFilter;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActivityFilter(tab.id)}
                    style={{
                      backgroundColor: active ? "var(--wis-lime)" : "var(--wis-bg-subtle)",
                      color: active ? "var(--wis-ink-on-lime)" : "var(--wis-ink-secondary)",
                    }}
                    className="wis-pill-motion cursor-pointer rounded-full px-3 py-1 text-xs font-bold"
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-[var(--wis-border)]">
            {filteredActivity.map((item) => {
              const IconComp =
                item.kind === "convert"
                  ? ArrowLeftRight
                  : item.kind === "card"
                    ? CreditCard
                    : item.positive
                      ? ArrowDownLeft
                      : ArrowUpRight;
              return (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3.5 first:pt-1 last:pb-1"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      style={{
                        backgroundColor: item.positive
                          ? "var(--wis-bg-lime-soft)"
                          : "var(--wis-bg-subtle)",
                        color: item.positive ? "var(--wis-positive-ink)" : "var(--wis-ink)",
                      }}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                    >
                      <WiseIcon icon={IconComp} size="sm" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold text-[var(--wis-ink)]">
                        {item.title[locale]}
                      </div>
                      <div className="truncate text-xs text-[var(--wis-ink-muted)]">
                        {item.subtitle[locale]} · {item.time[locale]}
                      </div>
                    </div>
                  </div>
                  <div className="wis-tabular text-right">
                    <div
                      style={{
                        color: item.positive ? "var(--wis-positive-ink)" : "var(--wis-ink)",
                      }}
                      className="text-sm font-extrabold"
                    >
                      {item.amountText}
                    </div>
                    <div className="text-[11px] font-medium text-[var(--wis-ink-muted)]">
                      {item.fxNote}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </WiseCard>
      </div>
    </div>
  );
}
