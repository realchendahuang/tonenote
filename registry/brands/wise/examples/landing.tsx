import * as React from "react";
import {
  ArrowDownUp,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  Globe,
  Lock,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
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

export default function WiseLandingExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [sendRaw, setSendRaw] = React.useState("1000");
  const [fromCur, setFromCur] = React.useState<WiseCurrencyCode>("USD");
  const [toCur, setToCur] = React.useState<WiseCurrencyCode>("EUR");
  const [payRail, setPayRail] = React.useState<"bank" | "card">("bank");
  const [swapTicks, setSwapTicks] = React.useState(0);
  const [sentRef, setSentRef] = React.useState<string | null>(null);
  const [amountError, setAmountError] = React.useState<string | null>(null);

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

  const pillars = [
    {
      icon: Zap,
      title: isZh ? "64% 汇款 20 秒内极速到账" : "64% OF TRANSFERS ARRIVE IN UNDER 20 SECONDS",
      desc: isZh
        ? "直连各国本地快速清算网络（SEPA Instant、Faster Payments、ACH、FAST），绕开缓慢代理行。"
        : "Connected directly to local instant payment rails like SEPA Instant, Faster Payments, ACH, and FAST.",
    },
    {
      icon: ShieldCheck,
      title: isZh ? "零隐藏汇率加价，只用真实中间价" : "ZERO HIDDEN MARKUP — REAL MID-MARKET FX",
      desc: isZh
        ? "我们在汇款前逐行展示固定费率与汇率锁定时间，银行常用的 3.5%–5% 隐形汇差彻底透明。"
        : "Every penny of our low upfront fee is shown before you send, eliminating the 3.5%–5% markup banks hide in rates.",
    },
    {
      icon: Globe,
      title: isZh ? "一个账户持有 40+ 币种与本地账号" : "HOLD 40+ CURRENCIES WITH LOCAL BANK DETAILS",
      desc: isZh
        ? "即刻获取欧美英日新本地收款 IBAN 与 Routing 号码，像当地人一样收款、消费与换汇。"
        : "Receive like a local with dedicated IBAN, ACH routing, and UK sort codes across global markets.",
    },
  ];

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
              {isZh
                ? "汇款无国界，只用真实中间价"
                : "MONEY FOR HERE, THERE AND EVERYWHERE"}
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
                      <WiseIcon
                        icon={ArrowDownUp}
                        size="xs"
                        className="wis-swap-spin"
                      />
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
                <WiseButton variant="lime" size="lg" className="w-full flex-1" onClick={handleSendNow}>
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
                  <span
                    style={{ color: "var(--wis-ink-on-forest-muted)" }}
                    className="wis-tabular"
                  >
                    {WISE_CURRENCIES[toCur].symbol}
                    {formatWiseMoney(recipientGets, toCur)} {toCur}
                  </span>
                </div>
              ) : null}
            </div>
          </WiseCard>
        </div>
      </section>

      {/* Deep Forest Transparency Guarantee Band */}
      <section className="px-4 py-10 sm:px-6 lg:px-8">
        <div
          style={{ borderRadius: "var(--wis-radius-xl)" }}
          className="wis-surface-forest mx-auto max-w-6xl space-y-8 p-6 sm:p-10"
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
                <WiseIcon icon={Building2} size="xs" />
                <span>{isZh ? "告别隐藏汇差" : "NO HIDDEN FEES"}</span>
              </span>
              <h2
                style={{
                  fontFamily: "var(--wis-font-display)",
                  color: "var(--wis-ink-on-forest-strong)",
                }}
                className="wis-display-upper text-2xl font-extrabold uppercase sm:text-4xl"
              >
                {isZh
                  ? "每一分钱的去向，都在汇款前写明"
                  : "DISARMINGLY HONEST PRICING ACROSS EVERY CORRIDOR"}
              </h2>
            </div>
            <WiseButton variant="lime" size="md">
              <span>{isZh ? "探索多币资金罐" : "Explore Balance Jars"}</span>
              <WiseIcon icon={ArrowRight} size="xs" />
            </WiseButton>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {pillars.map((item) => (
              <div
                key={item.title}
                style={{
                  backgroundColor: "var(--wis-forest-elevated)",
                  borderColor: "var(--wis-border-on-forest)",
                  borderRadius: "var(--wis-radius-lg)",
                }}
                className="min-w-0 space-y-3 border p-5"
              >
                <div
                  style={{
                    backgroundColor: "var(--wis-lime)",
                    color: "var(--wis-ink-on-lime)",
                  }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full"
                >
                  <WiseIcon icon={item.icon} size="md" />
                </div>
                <h3
                  style={{
                    fontFamily: "var(--wis-font-display)",
                    color: "var(--wis-ink-on-forest-strong)",
                  }}
                  className="text-sm font-extrabold uppercase tracking-[-0.01em]"
                >
                  {item.title}
                </h3>
                <p
                  style={{ color: "var(--wis-ink-on-forest-body)" }}
                  className="text-xs leading-relaxed"
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
