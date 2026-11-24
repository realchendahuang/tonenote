import {
  ArrowLeftRight,
  ArrowUpRight,
  Check,
  Coffee,
  Eye,
  EyeOff,
  Plane,
  Plus,
  ShieldCheck,
  Snowflake,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  formatRvlAmount,
  RVL_CARD_FINISHES,
  RVL_POCKETS,
  RvlBadge,
  RvlButton,
  RvlCard,
  type RvlCardFinish,
  RvlIcon,
  RvlVirtualCard,
  VeloBankMark,
} from "../primitives";

type FxCode = "USD" | "EUR" | "GBP" | "JPY" | "CHF";

const FX_RATES_FROM_USD: Record<
  FxCode,
  { rate: number; symbol: string; name: { zh: string; en: string } }
> = {
  USD: { rate: 1, symbol: "$", name: { zh: "美元", en: "US Dollar" } },
  EUR: { rate: 0.9224, symbol: "€", name: { zh: "欧元", en: "Euro" } },
  GBP: { rate: 0.7865, symbol: "£", name: { zh: "英镑", en: "British Pound" } },
  JPY: { rate: 153.4, symbol: "¥", name: { zh: "日元", en: "Japanese Yen" } },
  CHF: { rate: 0.879, symbol: "Fr", name: { zh: "瑞士法郎", en: "Swiss Franc" } },
};

const PLANS = [
  {
    id: "standard",
    name: "Standard",
    price: { zh: "$0 / 月", en: "$0 / mo" },
    finish: "disposable" as RvlCardFinish,
    apy: "3.75% APY",
    fxLimit: { zh: "工作日 $1,000 零费换汇", en: "$1,000/mo weekday 0% FX" },
    perks: {
      zh: ["免费多币种全球账户", "一次性虚拟卡无限刷新", "实时消费推送与零钱宝"],
      en: [
        "Free global multi-currency account",
        "Unlimited disposable virtual cards",
        "Instant tap alerts & spare change",
      ],
    },
  },
  {
    id: "metal",
    name: "Metal",
    price: { zh: "$16.99 / 月", en: "$16.99 / mo" },
    finish: "metal" as RvlCardFinish,
    apy: "4.75% APY",
    highlighted: true,
    fxLimit: { zh: "工作日无限额 0% 换汇", en: "Unlimited weekday 0% FX" },
    perks: {
      zh: ["18g 不锈钢拉丝金属实体卡", "全球机场贵宾厅折扣通行", "1% 跨境刷卡 RevPoints 返现"],
      en: [
        "18g brushed stainless steel card",
        "Discounted airport lounge passes",
        "1% RevPoints cashback worldwide",
      ],
    },
  },
  {
    id: "ultra",
    name: "Ultra",
    price: { zh: "$45 / 月", en: "$45 / mo" },
    finish: "chroma" as RvlCardFinish,
    apy: "5.00% APY",
    fxLimit: { zh: "全球无限额零费 + 优先电汇", en: "Unlimited FX + fee-free wires" },
    perks: {
      zh: ["铂金镀层定制卡面与专属礼宾", "全年无限次全球机场贵宾厅", "旅行取消险与 24/7 优先回电"],
      en: [
        "Platinum-plated card & concierge",
        "Unlimited global airport lounges",
        "Cancel-for-any-reason trip cover",
      ],
    },
  },
];

export default function RevolutLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [finish, setFinish] = React.useState<RvlCardFinish>("metal");
  const [revealed, setRevealed] = React.useState(false);
  const [frozen, setFrozen] = React.useState(false);
  const [pocketIdx, setPocketIdx] = React.useState(0);
  const [addingFunds, setAddingFunds] = React.useState(false);
  const [addedBonus, setAddedBonus] = React.useState(0);

  // Live Interactive Interbank FX Converter
  const [fromCode, setFromCode] = React.useState<FxCode>("USD");
  const [toCode, setToCode] = React.useState<FxCode>("EUR");
  const [fxAmount, setFxAmount] = React.useState("1000");
  const [weekendMode, setWeekendMode] = React.useState(false);
  const [selectedPlan, setSelectedPlan] = React.useState("metal");

  const activePocket = RVL_POCKETS[pocketIdx] ?? RVL_POCKETS[0];
  const displayBalance =
    activePocket.balance + (activePocket.code === "JPY" ? addedBonus * 150 : addedBonus);

  const numericAmount = Math.max(0, Number(fxAmount) || 0);
  const crossRate = FX_RATES_FROM_USD[toCode].rate / FX_RATES_FROM_USD[fromCode].rate;
  const feeRate = weekendMode ? 0.01 : 0;
  const feeAmount = numericAmount * feeRate;
  const convertedVal = Math.max(0, numericAmount - feeAmount) * crossRate;
  const bankSavings = numericAmount * 0.032 * crossRate;

  const handleQuickAdd = () => {
    setAddingFunds(true);
    window.setTimeout(() => {
      setAddedBonus((v) => v + 250);
      setAddingFunds(false);
    }, 340);
  };

  const handleSwapFx = () => {
    setFromCode(toCode);
    setToCode(fromCode);
  };

  const liveFeed = [
    {
      merchant: isZh ? "羽田机场特快票务" : "Haneda Express Rail",
      meta: isZh ? "刚消费 · JPY 自动换算" : "Just now · Auto JPY FX",
      amount: "-$19.40",
      icon: Plane,
    },
    {
      merchant: "Blue Bottle Roasters",
      meta: isZh ? "2 分钟前 · 零钱宝 +$0.60" : "2m ago · Spare change +$0.60",
      amount: "-$5.40",
      icon: Coffee,
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--rvl-bg-canvas)",
        color: "var(--rvl-ink)",
        fontFamily: "var(--rvl-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        {/* Top Neobank Nav */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <VeloBankMark className="h-8 w-8" />
            <span
              style={{ fontFamily: "var(--rvl-font-display)" }}
              className="text-base font-bold tracking-[-0.03em]"
            >
              {isZh ? "VeloBank Neo" : "VeloBank Neo"}
            </span>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            {(isZh
              ? ["个人账户", "虚拟卡面", "全球换汇", "会员方案", "企业银行"]
              : ["Personal", "Cards", "FX Converter", "Plans", "Business"]
            ).map((item, idx) => (
              <span
                key={item}
                style={{
                  color: idx === 0 ? "var(--rvl-ink)" : "var(--rvl-ink-secondary)",
                }}
                className="cursor-pointer transition-colors hover:text-[var(--rvl-ink)]"
              >
                {item}
              </span>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <RvlButton variant="ghost" size="sm">
              {isZh ? "登录" : "Log in"}
            </RvlButton>
            <RvlButton variant="primary" size="sm">
              {isZh ? "免费开户" : "Sign up"}
            </RvlButton>
          </div>
        </header>

        {/* Main Split Hero */}
        <section className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left Copy & Live Balance */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <RvlBadge tone="cobalt" dot pulse>
              {isZh ? "5,000 万+ 用户的全球数字银行" : "TRUSTED BY 50M+ GLOBAL CUSTOMERS"}
            </RvlBadge>
            <h1
              style={{ fontFamily: "var(--rvl-font-display)" }}
              className="text-4xl leading-[1.02] font-bold tracking-[-0.035em] sm:text-6xl"
            >
              {isZh ? "改变你掌控全球资金的方式" : "Change the way you money."}
            </h1>
            <p
              style={{ color: "var(--rvl-ink-secondary)" }}
              className="max-w-xl text-sm leading-relaxed sm:text-base"
            >
              {isZh
                ? "在纯粹黑曜石界面中无缝切换拉丝金属、全息幻彩与一次性虚拟卡面，享受工作日零加价银行间汇率与多币种即时消费。"
                : "Home or away, local or global — switch between Metal, Chroma, and Disposable cards with interbank weekday FX and instant spend control."}
            </p>

            {/* Tabular Balance Strip */}
            <RvlCard className="space-y-4 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {RVL_POCKETS.map((p, i) => {
                    const active = i === pocketIdx;
                    return (
                      <button
                        key={p.code}
                        type="button"
                        onClick={() => setPocketIdx(i)}
                        style={{
                          backgroundColor: active ? "var(--rvl-cta-bg)" : "var(--rvl-bg-subtle)",
                          color: active ? "var(--rvl-cta-ink)" : "var(--rvl-ink-secondary)",
                        }}
                        className="rvl-pill-motion cursor-pointer rounded-full px-3 py-1 text-xs font-semibold focus-visible:ring-2 focus-visible:ring-[var(--rvl-border-focus)] focus-visible:outline-none"
                      >
                        {p.code}
                      </button>
                    );
                  })}
                </div>
                <RvlBadge tone="positive">{activePocket.deltaPct}</RvlBadge>
              </div>

              <div className="flex flex-wrap items-end justify-between gap-3">
                <div className="min-w-0">
                  <div style={{ color: "var(--rvl-ink-muted)" }} className="text-xs font-medium">
                    {activePocket.name[locale]} · {activePocket.ibanSuffix}
                  </div>
                  <div
                    style={{ fontFamily: "var(--rvl-font-display)" }}
                    className="rvl-tabular mt-1 text-3xl font-bold tracking-[-0.03em] sm:text-4xl"
                  >
                    {activePocket.symbol}
                    {formatRvlAmount(displayBalance, activePocket.code)}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <RvlButton
                    variant="primary"
                    size="sm"
                    loading={addingFunds}
                    onClick={handleQuickAdd}
                  >
                    <RvlIcon icon={Plus} size="xs" />
                    <span>{isZh ? "存入 250" : "Add 250"}</span>
                  </RvlButton>
                  <RvlButton variant="secondary" size="sm" onClick={handleSwapFx}>
                    <RvlIcon icon={ArrowLeftRight} size="xs" />
                    <span>{isZh ? "换汇" : "Exchange"}</span>
                  </RvlButton>
                </div>
              </div>
            </RvlCard>
          </div>

          {/* Right Interactive Virtual Card Studio */}
          <RvlCard elevated className="min-w-0 space-y-4 p-5 sm:p-6 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold">
                <RvlIcon icon={Sparkles} size="xs" className="text-[var(--rvl-cobalt-ink)]" />
                <span>{isZh ? "实体与虚拟卡面材质工作室" : "Interactive Card Finish Studio"}</span>
              </div>
              <span style={{ color: "var(--rvl-cobalt-ink)" }} className="text-xs font-semibold">
                {RVL_CARD_FINISHES[finish].tier[locale]}
              </span>
            </div>

            <RvlVirtualCard
              finish={finish}
              frozen={frozen}
              revealed={revealed}
              holder={isZh ? "CHEN MING" : "ALEX MERCER"}
              locale={locale}
            />

            {/* Finish Switcher Pills */}
            <div className="grid grid-cols-3 gap-2">
              {(["metal", "chroma", "disposable"] as RvlCardFinish[]).map((f) => {
                const active = finish === f;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFinish(f)}
                    style={{
                      backgroundColor: active ? "var(--rvl-cta-bg)" : "var(--rvl-bg-subtle)",
                      color: active ? "var(--rvl-cta-ink)" : "var(--rvl-ink)",
                      borderColor: active ? "transparent" : "var(--rvl-border)",
                    }}
                    className="rvl-pill-motion cursor-pointer truncate rounded-full border px-3 py-2 text-xs font-semibold focus-visible:ring-2 focus-visible:ring-[var(--rvl-border-focus)] focus-visible:outline-none"
                  >
                    {f === "metal" ? "Metal" : f === "chroma" ? "Chroma" : "Disposable"}
                  </button>
                );
              })}
            </div>

            {/* Quick Card Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <RvlButton variant="secondary" size="sm" onClick={() => setRevealed((v) => !v)}>
                  <RvlIcon icon={revealed ? EyeOff : Eye} size="xs" />
                  <span>
                    {revealed
                      ? isZh
                        ? "隐藏卡号"
                        : "Hide PAN"
                      : isZh
                        ? "查看详情"
                        : "Show details"}
                  </span>
                </RvlButton>
                <RvlButton
                  variant={frozen ? "cobalt" : "secondary"}
                  size="sm"
                  onClick={() => setFrozen((v) => !v)}
                >
                  <RvlIcon icon={Snowflake} size="xs" />
                  <span>
                    {frozen ? (isZh ? "立即解冻" : "Unfreeze") : isZh ? "一键冻结" : "Freeze"}
                  </span>
                </RvlButton>
              </div>
              <span
                style={{ color: "var(--rvl-cobalt-ink)" }}
                className="inline-flex items-center gap-1 text-xs font-semibold"
              >
                <span>{isZh ? "Apple Pay 已就绪" : "Wallet Ready"}</span>
                <RvlIcon icon={ArrowUpRight} size="xs" />
              </span>
            </div>

            {/* Mini Live Spend Feed */}
            <div style={{ borderColor: "var(--rvl-border)" }} className="space-y-2 border-t pt-3.5">
              <div
                style={{ color: "var(--rvl-ink-muted)" }}
                className="text-[11px] font-semibold uppercase tracking-wider"
              >
                {isZh ? "实时刷卡动态" : "LIVE SPEND FEED"}
              </div>
              {liveFeed.map((item) => (
                <div
                  key={item.merchant}
                  style={{
                    backgroundColor: "var(--rvl-bg-subtle)",
                    borderRadius: "var(--rvl-radius-sm)",
                  }}
                  className="flex min-w-0 items-center justify-between gap-3 px-3 py-2.5"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      style={{ backgroundColor: "var(--rvl-bg-card)" }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                    >
                      <RvlIcon icon={item.icon} size="xs" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold">{item.merchant}</div>
                      <div
                        style={{ color: "var(--rvl-ink-muted)" }}
                        className="truncate text-[11px]"
                      >
                        {item.meta}
                      </div>
                    </div>
                  </div>
                  <span className="rvl-tabular shrink-0 text-xs font-bold">{item.amount}</span>
                </div>
              ))}
            </div>
          </RvlCard>
        </section>

        {/* Signature Live Multi-Currency Interbank FX Converter */}
        <section className="grid items-center gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-3 lg:col-span-5">
            <RvlBadge tone="positive" dot>
              {isZh ? "30+ 币种银行间实时汇率" : "LIVE INTERBANK FX · 30+ CURRENCIES"}
            </RvlBadge>
            <h2
              style={{ fontFamily: "var(--rvl-font-display)" }}
              className="text-2xl leading-[1.08] font-bold tracking-[-0.03em] sm:text-4xl"
            >
              {isZh ? "所见即所得的透明全球换汇" : "Send and exchange with zero hidden markups."}
            </h2>
            <p style={{ color: "var(--rvl-ink-secondary)" }} className="text-sm leading-relaxed">
              {isZh
                ? "工作日直连银行间中间价零加价换汇，透明标注周末 1% 流动性保护费，实时对比传统银行汇损节省金额。"
                : "Convert across 30+ currencies at real weekday interbank rates with transparent weekend fee disclosure and instant bank-markup comparison."}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => setWeekendMode(false)}
                style={{
                  backgroundColor: !weekendMode ? "var(--rvl-cta-bg)" : "var(--rvl-bg-subtle)",
                  color: !weekendMode ? "var(--rvl-cta-ink)" : "var(--rvl-ink-secondary)",
                }}
                className="rvl-pill-motion cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold"
              >
                {isZh ? "工作日 · 0% 费率" : "Weekday · 0% fee"}
              </button>
              <button
                type="button"
                onClick={() => setWeekendMode(true)}
                style={{
                  backgroundColor: weekendMode ? "var(--rvl-cta-bg)" : "var(--rvl-bg-subtle)",
                  color: weekendMode ? "var(--rvl-cta-ink)" : "var(--rvl-ink-secondary)",
                }}
                className="rvl-pill-motion cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold"
              >
                {isZh ? "周末 · +1% 流动性费" : "Weekend · +1% fee"}
              </button>
            </div>
          </div>

          <RvlCard elevated className="min-w-0 space-y-4 p-5 sm:p-6 lg:col-span-7">
            <div className="grid items-center gap-3 sm:grid-cols-11">
              {/* From currency well */}
              <div
                style={{
                  backgroundColor: "var(--rvl-bg-subtle)",
                  borderRadius: "var(--rvl-radius-md)",
                }}
                className="space-y-1.5 p-3.5 sm:col-span-5"
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span style={{ color: "var(--rvl-ink-muted)" }}>
                    {isZh ? "卖出金额" : "You send"}
                  </span>
                  <select
                    aria-label={isZh ? "源币种" : "From currency"}
                    value={fromCode}
                    onChange={(e) => setFromCode(e.target.value as FxCode)}
                    style={{ backgroundColor: "var(--rvl-bg-card)", color: "var(--rvl-ink)" }}
                    className="cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-xs font-bold outline-none"
                  >
                    {(Object.keys(FX_RATES_FROM_USD) as FxCode[]).map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  type="number"
                  min="1"
                  value={fxAmount}
                  onChange={(e) => setFxAmount(e.target.value)}
                  aria-label={isZh ? "换汇金额" : "Exchange amount"}
                  style={{ fontFamily: "var(--rvl-font-display)" }}
                  className="rvl-tabular w-full bg-transparent text-2xl font-bold outline-none"
                />
              </div>

              {/* Swap circular button */}
              <div className="flex justify-center sm:col-span-1">
                <button
                  type="button"
                  onClick={handleSwapFx}
                  aria-label={isZh ? "互换币种" : "Swap currencies"}
                  style={{
                    backgroundColor: "var(--rvl-cta-bg)",
                    color: "var(--rvl-cta-ink)",
                  }}
                  className="rvl-pill-motion flex h-9 w-9 cursor-pointer items-center justify-center rounded-full"
                >
                  <RvlIcon icon={ArrowLeftRight} size="xs" />
                </button>
              </div>

              {/* To currency well */}
              <div
                style={{
                  backgroundColor: "var(--rvl-bg-subtle)",
                  borderRadius: "var(--rvl-radius-md)",
                }}
                className="space-y-1.5 p-3.5 sm:col-span-5"
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span style={{ color: "var(--rvl-ink-muted)" }}>
                    {isZh ? "预计到账" : "Recipient gets"}
                  </span>
                  <select
                    aria-label={isZh ? "目标币种" : "To currency"}
                    value={toCode}
                    onChange={(e) => setToCode(e.target.value as FxCode)}
                    style={{ backgroundColor: "var(--rvl-bg-card)", color: "var(--rvl-ink)" }}
                    className="cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-xs font-bold outline-none"
                  >
                    {(Object.keys(FX_RATES_FROM_USD) as FxCode[]).map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div
                  style={{ fontFamily: "var(--rvl-font-display)" }}
                  className="rvl-tabular truncate text-2xl font-bold"
                >
                  {FX_RATES_FROM_USD[toCode].symbol}
                  {convertedVal.toLocaleString("en-US", {
                    minimumFractionDigits: toCode === "JPY" ? 0 : 2,
                    maximumFractionDigits: toCode === "JPY" ? 0 : 2,
                  })}
                </div>
              </div>
            </div>

            <div className="rvl-tabular flex flex-wrap items-center justify-between gap-2 text-xs">
              <span style={{ color: "var(--rvl-ink-secondary)" }}>
                1 {fromCode} ={" "}
                <strong style={{ color: "var(--rvl-ink)", fontFamily: "var(--rvl-font-mono)" }}>
                  {crossRate.toFixed(toCode === "JPY" ? 2 : 4)} {toCode}
                </strong>{" "}
                ·{" "}
                {weekendMode
                  ? isZh
                    ? `周末费 ${FX_RATES_FROM_USD[fromCode].symbol}${feeAmount.toFixed(2)}`
                    : `Weekend fee ${FX_RATES_FROM_USD[fromCode].symbol}${feeAmount.toFixed(2)}`
                  : isZh
                    ? "零手续费"
                    : "No fee"}
              </span>
              <RvlBadge tone="positive">
                {isZh
                  ? `较传统银行省约 ${FX_RATES_FROM_USD[toCode].symbol}${bankSavings.toFixed(0)}`
                  : `Save ~${FX_RATES_FROM_USD[toCode].symbol}${bankSavings.toFixed(0)} vs banks`}
              </RvlBadge>
            </div>
          </RvlCard>
        </section>

        {/* Interactive Revolut Plan Tier Grid (Standard / Metal / Ultra) */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2
                style={{ fontFamily: "var(--rvl-font-display)" }}
                className="text-2xl font-bold tracking-[-0.03em]"
              >
                {isZh ? "选择你的全球账户方案" : "Choose your plan"}
              </h2>
              <p style={{ color: "var(--rvl-ink-muted)" }} className="text-xs">
                {isZh
                  ? "点击任意方案同步预览上方对应材质虚拟卡面"
                  : "Select any plan to preview its matching card finish above"}
              </p>
            </div>
            <span
              style={{ color: "var(--rvl-ink-muted)" }}
              className="inline-flex items-center gap-1.5 text-xs"
            >
              <RvlIcon icon={ShieldCheck} size="xs" className="text-[var(--rvl-positive)]" />
              <span>
                {isZh ? "实时生物识别风控 · 随时升降级" : "Instant biometrics · Switch anytime"}
              </span>
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {PLANS.map((plan) => {
              const active = selectedPlan === plan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => {
                    setSelectedPlan(plan.id);
                    setFinish(plan.finish);
                  }}
                  style={{
                    backgroundColor: "var(--rvl-bg-card)",
                    border: active ? "2px solid var(--rvl-cobalt)" : "1px solid var(--rvl-border)",
                    borderRadius: "var(--rvl-radius-lg)",
                  }}
                  className="flex min-w-0 cursor-pointer flex-col justify-between gap-4 p-5 text-left transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{ fontFamily: "var(--rvl-font-display)" }}
                        className="text-lg font-bold tracking-tight"
                      >
                        {plan.name}
                      </span>
                      <RvlBadge tone={plan.highlighted ? "cobalt" : "neutral"}>{plan.apy}</RvlBadge>
                    </div>
                    <div
                      style={{ fontFamily: "var(--rvl-font-display)" }}
                      className="rvl-tabular text-2xl font-bold"
                    >
                      {plan.price[locale]}
                    </div>
                    <div
                      style={{ color: "var(--rvl-cobalt-ink)" }}
                      className="text-xs font-semibold"
                    >
                      {plan.fxLimit[locale]}
                    </div>
                    <ul
                      className="space-y-2 pt-1 text-xs"
                      style={{ color: "var(--rvl-ink-secondary)" }}
                    >
                      {plan.perks[locale].map((perk) => (
                        <li key={perk} className="flex items-start gap-2">
                          <RvlIcon
                            icon={Check}
                            size="xs"
                            className="mt-0.5 text-[var(--rvl-positive)]"
                          />
                          <span>{perk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div
                    style={{
                      backgroundColor: active ? "var(--rvl-cta-bg)" : "var(--rvl-bg-subtle)",
                      color: active ? "var(--rvl-cta-ink)" : "var(--rvl-ink)",
                    }}
                    className="rounded-full py-2 text-center text-xs font-semibold"
                  >
                    {active
                      ? isZh
                        ? "当前预览方案"
                        : "Selected Plan"
                      : isZh
                        ? `选择 ${plan.name}`
                        : `Get ${plan.name}`}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
