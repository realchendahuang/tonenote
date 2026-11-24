import {
  ArrowDownUp,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Lock,
  Sparkles,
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

const CALC_CODES: WiseCurrencyCode[] = ["USD", "EUR", "GBP", "JPY", "CNY"];

export default function WiseLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [sendRaw, setSendRaw] = React.useState("1000");
  const [fromCur, setFromCur] = React.useState<WiseCurrencyCode>("USD");
  const [toCur, setToCur] = React.useState<WiseCurrencyCode>("EUR");
  const [payRail, setPayRail] = React.useState<"bank" | "card">("bank");
  const [swapTicks, setSwapTicks] = React.useState(0);
  const [sentRef, setSentRef] = React.useState<string | null>(null);
  const [amountError, setAmountError] = React.useState<string | null>(null);
  const [activeJar, setActiveJar] = React.useState<WiseCurrencyCode>("EUR");
  const [copiedDetail, setCopiedDetail] = React.useState<string | null>(null);

  const parsedAmount = Number.parseFloat(sendRaw.replace(/,/g, "")) || 0;
  const baseQuote = computeWiseQuote(parsedAmount, fromCur, toCur);
  const cardExtraFee = payRail === "card" ? parsedAmount * 0.0085 : 0;
  const totalFee = baseQuote.feeInFrom + cardExtraFee;
  const netConvert = Math.max(0, parsedAmount - totalFee);
  const recipientGets = netConvert * baseQuote.midRate;
  const savings = Math.max(0, baseQuote.bankMarkupSavings - cardExtraFee);

  const handleSwap = () => {
    setFromCur(toCur);
    setToCur(fromCur);
    setSwapTicks((n) => n + 1);
    setSentRef(null);
  };

  const handleFromChange = (next: WiseCurrencyCode) => {
    if (next === toCur) {
      setToCur(fromCur);
    }
    setFromCur(next);
    setSentRef(null);
  };

  const handleToChange = (next: WiseCurrencyCode) => {
    if (next === fromCur) {
      setFromCur(toCur);
    }
    setToCur(next);
    setSentRef(null);
  };

  const handleSendNow = () => {
    if (parsedAmount < 10) {
      setAmountError(
        isZh
          ? `最低汇出金额为 ${WISE_CURRENCIES[fromCur].symbol}10 ${fromCur}`
          : `Minimum transfer amount is ${WISE_CURRENCIES[fromCur].symbol}10 ${fromCur}`
      );
      setSentRef(null);
      return;
    }
    setAmountError(null);
    setSentRef(`FR-${fromCur}${toCur}-${Math.floor(100000 + (parsedAmount % 899999))}`);
  };

  const navItems = isZh
    ? ["个人汇款", "多币账户", "企业出海", "真实汇率"]
    : ["Personal", "Multi-Currency", "Business", "Live Rates"];

  const balanceJars: {
    code: WiseCurrencyCode;
    balance: string;
    label: string;
    railName: string;
    accountNo: string;
    routingLabel: string;
    routingValue: string;
    yieldTag: string;
  }[] = [
    {
      code: "EUR",
      balance: "€14,820.50",
      label: isZh ? "欧元主资金罐" : "Euro Main Jar",
      railName: "SEPA Instant",
      accountNo: "BE68 9670 4218 9031",
      routingLabel: "BIC / SWIFT",
      routingValue: "TRWIBEB1XXX",
      yieldTag: isZh ? "20 秒极速清算" : "Instant SEPA",
    },
    {
      code: "GBP",
      balance: "£6,340.00",
      label: isZh ? "英镑本地收款罐" : "UK Local Jar",
      railName: "Faster Payments",
      accountNo: "8410 9244",
      routingLabel: "Sort code",
      routingValue: "23-14-70",
      yieldTag: isZh ? "零入账手续费" : "Zero receive fee",
    },
    {
      code: "USD",
      balance: "$19,215.80",
      label: isZh ? "美元结算罐" : "US Treasury Jar",
      railName: "ACH / FedNow",
      accountNo: "8310 4920 118",
      routingLabel: "Routing (ABA)",
      routingValue: "026073150",
      yieldTag: isZh ? "支持工资与发票直入" : "Direct payroll ready",
    },
    {
      code: "JPY",
      balance: "¥1,240,000",
      label: isZh ? "日元差旅备付罐" : "Tokyo Travel Jar",
      railName: "Zengin Local",
      accountNo: "042-8192044",
      routingLabel: "Branch",
      routingValue: "Shibuya · 004",
      yieldTag: isZh ? "自动锁定目标汇率" : "Auto-convert ready",
    },
  ];

  const selectedJarMeta = balanceJars.find((jar) => jar.code === activeJar) ?? balanceJars[0];

  const bankRecipientGets = Math.max(
    0,
    (parsedAmount - Math.min(parsedAmount * 0.1, 18)) * baseQuote.midRate * 0.962
  );
  const wireRecipientGets = Math.max(
    0,
    (parsedAmount - Math.min(parsedAmount * 0.12, 25)) * baseQuote.midRate * 0.971
  );
  const providerRows = [
    {
      id: "fastrail",
      name: "FastRail",
      badge: isZh ? "实时中间价 · 0% 汇差" : "MID-MARKET · 0% MARKUP",
      feeText: `${WISE_CURRENCIES[fromCur].symbol}${formatWiseMoney(totalFee, fromCur)}`,
      gets: recipientGets,
      delta: 0,
      pct: 100,
      isBest: true,
    },
    {
      id: "highstreet",
      name: isZh ? "传统零售银行" : "High-street bank",
      badge: isZh ? "含 ~3.8% 隐性汇差" : "~3.8% hidden FX spread",
      feeText: `${WISE_CURRENCIES[fromCur].symbol}${formatWiseMoney(Math.min(parsedAmount * 0.1, 18), fromCur)} + 3.8%`,
      gets: bankRecipientGets,
      delta: Math.max(0, recipientGets - bankRecipientGets),
      pct:
        recipientGets > 0
          ? Math.max(58, Math.round((bankRecipientGets / recipientGets) * 100))
          : 82,
      isBest: false,
    },
    {
      id: "wire",
      name: isZh ? "代理行电汇 SWIFT" : "Legacy SWIFT wire",
      badge: isZh ? "固定电报费 + 2.9% 加价" : "Wire fee + 2.9% markup",
      feeText: `${WISE_CURRENCIES[fromCur].symbol}${formatWiseMoney(Math.min(parsedAmount * 0.12, 25), fromCur)} + 2.9%`,
      gets: wireRecipientGets,
      delta: Math.max(0, recipientGets - wireRecipientGets),
      pct:
        recipientGets > 0
          ? Math.max(54, Math.round((wireRecipientGets / recipientGets) * 100))
          : 79,
      isBest: false,
    },
  ];

  const handleCopyAccount = (val: string) => {
    setCopiedDetail(val);
    window.setTimeout(() => setCopiedDetail((prev) => (prev === val ? null : prev)), 1500);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--wis-bg)",
        color: "var(--wis-ink)",
        fontFamily: "var(--wis-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Clean Borderless Header */}
      <header
        style={{
          backgroundColor: "var(--wis-bg)",
          borderColor: "var(--wis-border)",
        }}
        className="border-b px-4 py-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-5">
            <div className="inline-flex items-center gap-2">
              <FastRailMark className="h-7 w-7" />
              <span
                style={{ fontFamily: "var(--wis-font-display)", color: "var(--wis-ink-forest)" }}
                className="text-lg font-extrabold tracking-[-0.04em] uppercase"
              >
                FASTRAIL
              </span>
            </div>
            <nav className="hidden items-center gap-1 md:flex">
              {navItems.map((item, idx) => (
                <button
                  key={item}
                  type="button"
                  style={{
                    backgroundColor: idx === 0 ? "var(--wis-bg-neutral)" : "transparent",
                    color: "var(--wis-ink-forest)",
                  }}
                  className="wis-nav-glide cursor-pointer rounded-full px-3.5 py-1.5 text-sm font-bold hover:bg-[var(--wis-bg-hover)]"
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <WiseButton variant="ghost" size="sm" className="hidden sm:inline-flex">
              {isZh ? "登录" : "Log in"}
            </WiseButton>
            <WiseButton variant="lime" size="sm">
              {isZh ? "免费注册" : "Register"}
            </WiseButton>
          </div>
        </div>
      </header>

      {/* HERO + LIVE MULTI-CURRENCY CALCULATOR */}
      <section
        style={{ backgroundColor: "var(--wis-bg-canvas)" }}
        className="px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
      >
        <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-12">
          {/* Left: Bold Geometric Statement */}
          <div className="min-w-0 space-y-6 lg:col-span-6 lg:pt-4">
            <WiseBadge tone="lime" dot pulse>
              {isZh ? "实时中间价汇率 · 16 国监管持牌" : "LIVE MID-MARKET FX · REGULATED GLOBALLY"}
            </WiseBadge>

            <h1
              style={{ fontFamily: "var(--wis-font-display)", color: "var(--wis-ink-forest)" }}
              className="wis-display-upper text-3xl font-extrabold uppercase sm:text-5xl lg:text-[56px]"
            >
              {isZh ? "汇款无国界，只用真实中间价" : "MONEY FOR HERE, THERE AND EVERYWHERE"}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[var(--wis-ink-secondary)]">
              {isZh
                ? "无论向海外供应商付款、给留学家人汇款，还是在全球 160+ 国家刷卡消费，FastRail 始终向你呈现不掺水的实时中间价与透明手续费。"
                : "Send money abroad at the real exchange rate, hold 40+ currencies in Balance Jars, and spend globally without traditional bank markups."}
            </p>

            {/* Quick Corridor Presets */}
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-[0.06em] text-[var(--wis-ink-muted)]">
                {isZh ? "快速切换常见汇款金额" : "QUICK AMOUNT PRESETS"}
              </div>
              <div className="flex flex-wrap gap-2">
                {["500", "1000", "5000", "15000"].map((amt) => {
                  const active = sendRaw === amt;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setSendRaw(amt);
                        setSentRef(null);
                      }}
                      style={{
                        backgroundColor: active ? "var(--wis-forest)" : "var(--wis-bg-card)",
                        color: active ? "var(--wis-ink-on-forest)" : "var(--wis-ink)",
                        borderColor: active ? "var(--wis-forest)" : "var(--wis-border-strong)",
                      }}
                      className="wis-pill-motion wis-tabular cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-extrabold"
                    >
                      {WISE_CURRENCIES[fromCur].symbol}
                      {Number(amt).toLocaleString("en-US")}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Trust Stats Row */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div
                style={{
                  backgroundColor: "var(--wis-bg-card)",
                  borderColor: "var(--wis-border)",
                  borderRadius: "var(--wis-radius-md)",
                }}
                className="min-w-0 border p-3.5"
              >
                <div
                  style={{ fontFamily: "var(--wis-font-display)", color: "var(--wis-ink-forest)" }}
                  className="wis-tabular text-lg font-extrabold sm:text-2xl"
                >
                  16M+
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-[var(--wis-ink-muted)]">
                  {isZh ? "全球活跃用户" : "Global customers"}
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "var(--wis-bg-card)",
                  borderColor: "var(--wis-border)",
                  borderRadius: "var(--wis-radius-md)",
                }}
                className="min-w-0 border p-3.5"
              >
                <div
                  style={{ fontFamily: "var(--wis-font-display)", color: "var(--wis-ink-forest)" }}
                  className="wis-tabular text-lg font-extrabold sm:text-2xl"
                >
                  48h
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-[var(--wis-ink-muted)]">
                  {isZh ? "保证锁定汇率" : "Guaranteed lock"}
                </div>
              </div>
              <div
                style={{
                  backgroundColor: "var(--wis-bg-card)",
                  borderColor: "var(--wis-border)",
                  borderRadius: "var(--wis-radius-md)",
                }}
                className="min-w-0 border p-3.5"
              >
                <div
                  style={{ fontFamily: "var(--wis-font-display)", color: "var(--wis-ink-forest)" }}
                  className="wis-tabular text-lg font-extrabold sm:text-2xl"
                >
                  0.41%
                </div>
                <div className="mt-0.5 text-[11px] font-medium text-[var(--wis-ink-muted)]">
                  {isZh ? "平均透明费率" : "Avg. upfront fee"}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Live Multi-Currency Transfer Calculator */}
          <WiseCard radius="lg" elevated className="min-w-0 p-5 sm:p-6 lg:col-span-6">
            <div className="space-y-4">
              {/* Rate Lock Top Pill */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--wis-ink-forest)]">
                  <WiseIcon icon={Lock} size="xs" />
                  <span>{isZh ? "中间价汇率已锁定 48 小时" : "Guaranteed rate (48 hrs)"}</span>
                </span>
                <span
                  style={{
                    backgroundColor: "var(--wis-bg-subtle)",
                    color: "var(--wis-ink)",
                    fontFamily: "var(--wis-font-mono)",
                  }}
                  className="wis-tabular rounded-full px-2.5 py-1 text-xs font-bold"
                >
                  1 {fromCur} = {baseQuote.midRate.toFixed(toCur === "JPY" ? 2 : 4)} {toCur}
                </span>
              </div>

              {/* You Send Input Box */}
              <div className="space-y-1.5">
                <label
                  htmlFor="wise-send-amount"
                  className="block text-xs font-bold text-[var(--wis-ink-secondary)]"
                >
                  {isZh ? "您精确汇出" : "You send exactly"}
                </label>
                <div
                  style={{
                    backgroundColor: "var(--wis-bg)",
                    borderColor: "var(--wis-border-strong)",
                    borderRadius: "var(--wis-radius-md)",
                  }}
                  className="wis-input-ring flex min-w-0 items-center justify-between gap-2 border px-3.5 py-2.5"
                >
                  <input
                    id="wise-send-amount"
                    type="text"
                    inputMode="decimal"
                    value={sendRaw}
                    onChange={(e) => {
                      const clean = e.target.value.replace(/[^0-9.]/g, "");
                      setSendRaw(clean);
                      setSentRef(null);
                    }}
                    style={{
                      fontFamily: "var(--wis-font-display)",
                      color: "var(--wis-ink)",
                    }}
                    className="wis-tabular min-w-0 flex-1 bg-transparent text-2xl font-extrabold outline-none sm:text-3xl"
                  />
                  <div className="flex shrink-0 items-center gap-1.5">
                    <WiseCurrencyEmblem code={fromCur} size={22} />
                    <select
                      aria-label={isZh ? "汇出币种" : "Send currency"}
                      value={fromCur}
                      onChange={(e) => handleFromChange(e.target.value as WiseCurrencyCode)}
                      style={{
                        backgroundColor: "var(--wis-bg-subtle)",
                        color: "var(--wis-ink)",
                      }}
                      className="cursor-pointer rounded-full px-2.5 py-1 text-sm font-extrabold outline-none"
                    >
                      {CALC_CODES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Transparent Vertical Fee Breakdown Rail + Swap Button */}
              <div className="relative pl-5">
                <div
                  style={{ backgroundColor: "var(--wis-border-strong)" }}
                  className="absolute top-1 bottom-1 left-2 w-0.5"
                />

                <div className="space-y-2.5 py-1 text-xs">
                  {/* Fee Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        style={{
                          backgroundColor: "var(--wis-bg-subtle)",
                          color: "var(--wis-ink)",
                        }}
                        className="absolute left-0 flex h-4.5 w-4.5 items-center justify-center rounded-full border border-[var(--wis-border-strong)] text-[11px] font-extrabold"
                      >
                        −
                      </span>
                      <span className="wis-tabular font-extrabold text-[var(--wis-ink)]">
                        {WISE_CURRENCIES[fromCur].symbol}
                        {formatWiseMoney(totalFee, fromCur)} {fromCur}
                      </span>
                      <span className="text-[var(--wis-ink-muted)]">
                        {isZh ? "透明手续费" : "Total upfront fee"}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setPayRail("bank")}
                        style={{
                          backgroundColor:
                            payRail === "bank" ? "var(--wis-lime)" : "var(--wis-bg-subtle)",
                          color:
                            payRail === "bank"
                              ? "var(--wis-ink-on-lime)"
                              : "var(--wis-ink-secondary)",
                        }}
                        className="cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                      >
                        {isZh ? "银行转账" : "Low-cost bank"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setPayRail("card")}
                        style={{
                          backgroundColor:
                            payRail === "card" ? "var(--wis-lime)" : "var(--wis-bg-subtle)",
                          color:
                            payRail === "card"
                              ? "var(--wis-ink-on-lime)"
                              : "var(--wis-ink-secondary)",
                        }}
                        className="cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                      >
                        {isZh ? "借记卡" : "Debit card"}
                      </button>
                    </div>
                  </div>

                  {/* Net Convert Row */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        style={{
                          backgroundColor: "var(--wis-bg-subtle)",
                          color: "var(--wis-ink)",
                        }}
                        className="absolute left-0 flex h-4.5 w-4.5 items-center justify-center rounded-full border border-[var(--wis-border-strong)] text-[11px] font-extrabold"
                      >
                        =
                      </span>
                      <span className="wis-tabular font-bold text-[var(--wis-ink-secondary)]">
                        {WISE_CURRENCIES[fromCur].symbol}
                        {formatWiseMoney(netConvert, fromCur)} {fromCur}
                      </span>
                      <span className="text-[var(--wis-ink-muted)]">
                        {isZh ? "实际参与换汇本金" : "Amount we convert"}
                      </span>
                    </div>
                  </div>

                  {/* Rate Multiplier Row + Swap Action */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        style={{
                          backgroundColor: "var(--wis-lime)",
                          color: "var(--wis-ink-on-lime)",
                        }}
                        className="absolute left-0 flex h-4.5 w-4.5 items-center justify-center rounded-full text-[11px] font-extrabold"
                      >
                        ×
                      </span>
                      <span className="wis-tabular font-extrabold text-[var(--wis-ink-forest)]">
                        {baseQuote.midRate.toFixed(toCur === "JPY" ? 2 : 4)}
                      </span>
                      <span className="text-[var(--wis-ink-muted)]">
                        {isZh ? "实时中间价汇率" : "Real mid-market rate"}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleSwap}
                      style={{
                        backgroundColor: "var(--wis-bg-subtle)",
                        color: "var(--wis-ink)",
                      }}
                      className="wis-pill-motion inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold"
                    >
                      <WiseIcon icon={ArrowDownUp} size="xs" className="wis-swap-spin" />
                      <span>{isZh ? "切换方向" : "Swap"}</span>
                      <span className="sr-only">{swapTicks}</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Recipient Gets Output */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-[var(--wis-ink-secondary)]">
                  {isZh ? "收款人实得金额" : "Recipient gets"}
                </label>
                <div
                  style={{
                    backgroundColor: "var(--wis-bg-subtle)",
                    borderColor: "var(--wis-border-strong)",
                    borderRadius: "var(--wis-radius-md)",
                  }}
                  className="flex min-w-0 items-center justify-between gap-2 border px-3.5 py-2.5"
                >
                  <div
                    style={{
                      fontFamily: "var(--wis-font-display)",
                      color: "var(--wis-ink-forest)",
                    }}
                    className="wis-tabular min-w-0 truncate text-2xl font-extrabold sm:text-3xl"
                  >
                    {formatWiseMoney(recipientGets, toCur)}
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <WiseCurrencyEmblem code={toCur} size={22} />
                    <select
                      aria-label={isZh ? "收款币种" : "Recipient currency"}
                      value={toCur}
                      onChange={(e) => handleToChange(e.target.value as WiseCurrencyCode)}
                      style={{
                        backgroundColor: "var(--wis-bg-card)",
                        color: "var(--wis-ink)",
                      }}
                      className="cursor-pointer rounded-full px-2.5 py-1 text-sm font-extrabold outline-none"
                    >
                      {CALC_CODES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Savings & Arrival Summary */}
              <div
                style={{
                  backgroundColor: "var(--wis-bg-lime-soft)",
                  borderRadius: "var(--wis-radius-sm)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-xs"
              >
                <span className="inline-flex items-center gap-1.5 font-bold text-[var(--wis-positive-ink)]">
                  <WiseIcon icon={Sparkles} size="xs" />
                  <span className="wis-tabular">
                    {isZh
                      ? `对比传统银行预计节省 ${WISE_CURRENCIES[fromCur].symbol}${formatWiseMoney(savings, fromCur)}`
                      : `You save ~${WISE_CURRENCIES[fromCur].symbol}${formatWiseMoney(savings, fromCur)} vs high-street banks`}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[var(--wis-ink-secondary)]">
                  <WiseIcon icon={Clock} size="xs" />
                  <span>{WISE_CURRENCIES[toCur].rail[locale]}</span>
                </span>
              </div>

              {/* Primary Bright Lime Full-Pill CTA */}
              {amountError ? (
                <p
                  role="alert"
                  style={{ color: "var(--wis-negative-ink)" }}
                  className="text-xs font-bold"
                >
                  {amountError}
                </p>
              ) : null}
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <WiseButton
                  variant="lime"
                  size="lg"
                  className="w-full flex-1"
                  onClick={handleSendNow}
                >
                  <span>{isZh ? "立即锁定汇率汇款" : "Send money now"}</span>
                  <WiseIcon icon={ArrowRight} size="sm" />
                </WiseButton>
              </div>

              {sentRef ? (
                <div
                  style={{ borderRadius: "var(--wis-radius-md)" }}
                  className="wis-surface-forest wis-step-in flex flex-wrap items-center justify-between gap-2 p-3.5 text-xs"
                >
                  <span
                    style={{ color: "var(--wis-ink-on-forest)" }}
                    className="inline-flex items-center gap-1.5 font-bold"
                  >
                    <WiseIcon icon={CheckCircle2} size="sm" />
                    <span>
                      {isZh
                        ? `汇率已锁定 · 参考号 ${sentRef}`
                        : `Rate locked · Transfer ref ${sentRef}`}
                    </span>
                  </span>
                  <span style={{ color: "var(--wis-ink-on-forest-muted)" }} className="wis-tabular">
                    {WISE_CURRENCIES[toCur].symbol}
                    {formatWiseMoney(recipientGets, toCur)} {toCur}
                  </span>
                </div>
              ) : null}
            </div>
          </WiseCard>
        </div>
      </section>

      {/* Deep Forest Multi-Currency Balance Jars & Live Bank Comparison Band */}
      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div
          style={{ borderRadius: "var(--wis-radius-xl)" }}
          className="wis-surface-forest mx-auto max-w-6xl space-y-7 p-6 sm:p-10"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="min-w-0 max-w-2xl space-y-2.5">
              <span
                style={{
                  backgroundColor: "var(--wis-lime)",
                  color: "var(--wis-ink-on-lime)",
                }}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold"
              >
                <WiseIcon icon={Wallet} size="xs" />
                <span>
                  {isZh ? "多币资金罐 · 实时费率透明对比" : "BALANCE JARS · LIVE FEE COMPARISON"}
                </span>
              </span>
              <h2
                style={{
                  fontFamily: "var(--wis-font-display)",
                  color: "var(--wis-ink-on-forest-strong)",
                }}
                className="wis-display-upper text-2xl font-extrabold uppercase sm:text-4xl"
              >
                {isZh
                  ? "像当地人一样收款，每一笔汇差清清楚楚"
                  : "HOLD 40+ CURRENCIES AND SEE WHAT BANKS HIDE"}
              </h2>
            </div>
            <WiseButton
              variant="lime"
              size="md"
              onClick={() => {
                handleToChange(selectedJarMeta.code);
              }}
            >
              <span>
                {isZh
                  ? `用 ${selectedJarMeta.code} 试算汇款`
                  : `Convert into ${selectedJarMeta.code}`}
              </span>
              <WiseIcon icon={ArrowRight} size="xs" />
            </WiseButton>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {/* Left (7 cols): Interactive Multi-Currency Balance Jars + Local Bank Details */}
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {balanceJars.map((jar) => {
                  const selected = jar.code === activeJar;
                  return (
                    <button
                      key={jar.code}
                      type="button"
                      onClick={() => setActiveJar(jar.code)}
                      style={{
                        backgroundColor: selected
                          ? "var(--wis-lime)"
                          : "var(--wis-forest-elevated)",
                        borderColor: selected ? "var(--wis-lime)" : "var(--wis-border-on-forest)",
                        color: selected
                          ? "var(--wis-ink-on-lime)"
                          : "var(--wis-ink-on-forest-strong)",
                        borderRadius: "var(--wis-radius-lg)",
                      }}
                      className="wis-pill-motion flex min-w-0 cursor-pointer flex-col items-start justify-between gap-3 border p-3.5 text-left"
                    >
                      <div className="flex w-full items-center justify-between gap-1.5">
                        <WiseCurrencyEmblem code={jar.code} size={22} />
                        <span
                          style={{
                            color: selected
                              ? "var(--wis-ink-on-lime)"
                              : "var(--wis-ink-on-forest-muted)",
                          }}
                          className="font-mono text-[11px] font-extrabold"
                        >
                          {jar.code}
                        </span>
                      </div>
                      <div className="min-w-0 w-full">
                        <div
                          style={{ fontFamily: "var(--wis-font-display)" }}
                          className="wis-tabular truncate text-base font-extrabold"
                        >
                          {jar.balance}
                        </div>
                        <div
                          style={{
                            color: selected
                              ? "var(--wis-ink-on-lime-sub)"
                              : "var(--wis-ink-on-forest-muted)",
                          }}
                          className="mt-0.5 truncate text-[11px] font-medium"
                        >
                          {jar.railName}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Local Receiving Account Details Card */}
              <div
                style={{
                  backgroundColor: "var(--wis-forest-deep)",
                  borderColor: "var(--wis-border-on-forest)",
                  borderRadius: "var(--wis-radius-lg)",
                }}
                className="space-y-3 border p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <WiseCurrencyEmblem code={selectedJarMeta.code} size={24} />
                    <div>
                      <div
                        style={{ color: "var(--wis-ink-on-forest-strong)" }}
                        className="text-sm font-extrabold"
                      >
                        {selectedJarMeta.label}
                      </div>
                      <div style={{ color: "var(--wis-ink-on-forest-muted)" }} className="text-xs">
                        {selectedJarMeta.railName} · {selectedJarMeta.yieldTag}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyAccount(selectedJarMeta.accountNo)}
                    style={{
                      backgroundColor: "var(--wis-forest-elevated)",
                      borderColor: "var(--wis-border-on-forest)",
                      color: "var(--wis-ink-on-forest)",
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold"
                  >
                    <WiseIcon
                      icon={copiedDetail === selectedJarMeta.accountNo ? Check : Copy}
                      size="xs"
                    />
                    <span>
                      {copiedDetail === selectedJarMeta.accountNo
                        ? isZh
                          ? "已复制账号"
                          : "Copied"
                        : isZh
                          ? "复制本地账号"
                          : "Copy details"}
                    </span>
                  </button>
                </div>

                <div className="grid gap-3 pt-1 sm:grid-cols-2">
                  <div
                    style={{
                      backgroundColor: "var(--wis-forest-elevated)",
                      borderRadius: "var(--wis-radius-md)",
                    }}
                    className="px-3.5 py-2.5"
                  >
                    <div
                      style={{ color: "var(--wis-ink-on-forest-muted)" }}
                      className="text-[11px] font-semibold"
                    >
                      {isZh ? "本地收款账号 / IBAN" : "Local account / IBAN"}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--wis-font-mono)",
                        color: "var(--wis-ink-on-forest-strong)",
                      }}
                      className="wis-tabular mt-0.5 truncate text-xs font-bold"
                    >
                      {selectedJarMeta.accountNo}
                    </div>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--wis-forest-elevated)",
                      borderRadius: "var(--wis-radius-md)",
                    }}
                    className="px-3.5 py-2.5"
                  >
                    <div
                      style={{ color: "var(--wis-ink-on-forest-muted)" }}
                      className="text-[11px] font-semibold"
                    >
                      {selectedJarMeta.routingLabel}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--wis-font-mono)",
                        color: "var(--wis-ink-on-forest-strong)",
                      }}
                      className="wis-tabular mt-0.5 truncate text-xs font-bold"
                    >
                      {selectedJarMeta.routingValue}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right (5 cols): Dynamic Corridor Bank-vs-FastRail Fee Comparison */}
            <div
              style={{
                backgroundColor: "var(--wis-forest-elevated)",
                borderColor: "var(--wis-border-on-forest)",
                borderRadius: "var(--wis-radius-lg)",
              }}
              className="flex min-w-0 flex-col justify-between gap-4 border p-5 lg:col-span-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <WiseIcon icon={Building2} size="sm" />
                  <span
                    style={{ color: "var(--wis-ink-on-forest-strong)" }}
                    className="text-xs font-extrabold uppercase tracking-[0.04em]"
                  >
                    {isZh
                      ? `汇出 ${WISE_CURRENCIES[fromCur].symbol}${formatWiseMoney(parsedAmount, fromCur)} ${fromCur} 实得对比`
                      : `Payout on ${WISE_CURRENCIES[fromCur].symbol}${formatWiseMoney(parsedAmount, fromCur)} ${fromCur}`}
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: "var(--wis-font-mono)",
                    color: "var(--wis-ink-on-forest)",
                  }}
                  className="text-[11px] font-bold"
                >
                  {fromCur} → {toCur}
                </span>
              </div>

              <div className="space-y-3.5">
                {providerRows.map((row) => (
                  <div key={row.id} className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="min-w-0">
                        <span
                          style={{
                            color: row.isBest
                              ? "var(--wis-lime)"
                              : "var(--wis-ink-on-forest-strong)",
                          }}
                          className="text-sm font-extrabold"
                        >
                          {row.name}
                        </span>
                        <span
                          style={{ color: "var(--wis-ink-on-forest-muted)" }}
                          className="ml-2 text-[11px]"
                        >
                          {row.feeText}
                        </span>
                      </div>
                      <div
                        style={{
                          fontFamily: "var(--wis-font-mono)",
                          color: row.isBest ? "var(--wis-lime)" : "var(--wis-ink-on-forest-body)",
                        }}
                        className="wis-tabular shrink-0 text-xs font-extrabold"
                      >
                        {WISE_CURRENCIES[toCur].symbol}
                        {formatWiseMoney(row.gets, toCur)} {toCur}
                      </div>
                    </div>

                    <div className="h-2 w-full overflow-hidden rounded-full bg-black/25">
                      <div
                        style={{
                          width: `${row.pct}%`,
                          backgroundColor: row.isBest
                            ? "var(--wis-lime)"
                            : "var(--wis-border-on-forest)",
                        }}
                        className="h-full rounded-full transition-all duration-300"
                      />
                    </div>

                    <div className="flex items-center justify-between text-[11px]">
                      <span style={{ color: "var(--wis-ink-on-forest-muted)" }}>{row.badge}</span>
                      {row.isBest ? (
                        <span style={{ color: "var(--wis-lime)" }} className="font-bold">
                          {isZh ? "收款人多得最高" : "Highest payout"}
                        </span>
                      ) : (
                        <span
                          style={{ color: "var(--wis-ink-on-forest-body)" }}
                          className="wis-tabular font-semibold"
                        >
                          −{WISE_CURRENCIES[toCur].symbol}
                          {formatWiseMoney(row.delta, toCur)} {toCur}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
