import {
  Check,
  CheckCircle2,
  Code2,
  CreditCard,
  Globe,
  Landmark,
  Lock,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  MeridianMark,
  StripeBadge,
  StripeButton,
  StripeElevationCard,
  StripeIcon,
  StripeMeshHeroBackdrop,
  StripeRailGlyph,
  StripeSegmentedControl,
} from "../primitives";

type PayMethod = "card" | "wallet" | "sepa";
type CheckoutCurrency = "USD" | "EUR" | "CNY";

const PRICE_MAP: Record<
  CheckoutCurrency,
  { symbol: string; amount: string; tax: string; total: string }
> = {
  USD: { symbol: "$", amount: "129.00", tax: "19.00", total: "148.00" },
  EUR: { symbol: "€", amount: "118.00", tax: "18.00", total: "136.00" },
  CNY: { symbol: "¥", amount: "928.00", tax: "139.20", total: "1,067.20" },
};

export default function StripeLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [method, setMethod] = React.useState<PayMethod>("card");
  const [currency, setCurrency] = React.useState<CheckoutCurrency>("USD");
  const [email, setEmail] = React.useState("lin.chen@kestrel-ai.io");
  const [cardLast4, setCardLast4] = React.useState("4242");
  const [payState, setPayState] = React.useState<"idle" | "processing" | "paid">("idle");
  const [activeRail, setActiveRail] = React.useState<"payments" | "billing" | "radar" | "connect">(
    "payments"
  );

  const price = PRICE_MAP[currency];

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    if (payState === "processing") return;
    setPayState("processing");
    window.setTimeout(() => {
      setPayState("paid");
    }, 650);
  };

  const resetCheckout = () => setPayState("idle");

  const navItems = isZh
    ? ["产品", "解决方案", "开发者", "定价"]
    : ["Products", "Solutions", "Developers", "Pricing"];

  const metrics = [
    {
      value: "99.999%",
      label: isZh ? "历史 API 正常运行时间" : "Historical API uptime",
    },
    {
      value: "135+",
      label: isZh ? "支持结算货币与本地支付方式" : "Currencies & local payment methods",
    },
    {
      value: "47ms",
      label: isZh ? "全球边缘风控授权中位延迟" : "Median global authorization latency",
    },
    {
      value: "92%",
      label: isZh ? "Radar 拦截欺诈拒付降低率" : "Fraud chargeback reduction via Radar",
    },
  ];

  const railCodeMap: Record<
    "payments" | "billing" | "radar" | "connect",
    { file: string; status: string; code: string }
  > = {
    payments: {
      file: "checkout-intent.ts",
      status: "200 OK · 41ms",
      code: `const intent = await meridian.paymentIntents.create({
  amount: 14800,
  currency: "${currency.toLowerCase()}",
  automatic_payment_methods: { enabled: true },
  radar_options: { session: "rse_9K2mP7vQ" },
  metadata: { plan: "enterprise_annual" },
}, {
  idempotencyKey: "ord_2026_88412",
});`,
    },
    billing: {
      file: "metered-billing.ts",
      status: "200 OK · 36ms",
      code: `const sub = await meridian.subscriptions.create({
  customer: "cus_KestrelAI_04",
  currency: "${currency.toLowerCase()}",
  items: [{ price: "price_gpu_tokens_tiered" }],
  payment_behavior: "default_incomplete",
  billing_thresholds: { amount_gte: 50000 },
});`,
    },
    radar: {
      file: "radar-policy.ts",
      status: "200 OK · 19ms",
      code: `const verdict = await meridian.radar.evaluate({
  payment_intent: "pi_3Qx8M2Kestrel",
  currency: "${currency.toLowerCase()}",
  block_if: "risk_score > 72 && card_country != ip_country",
  enforce_3ds: "risk_level == 'elevated'",
});`,
    },
    connect: {
      file: "connect-payout.ts",
      status: "201 Created · 48ms",
      code: `const transfer = await meridian.transfers.create({
  amount: 11200,
  currency: "${currency.toLowerCase()}",
  destination: "acct_1N9kMerchantEU",
  transfer_group: "SETTLE_2026_1124",
  source_transaction: "ch_3Qx8M2Kestrel",
});`,
    },
  };

  const activeSnippet = railCodeMap[activeRail];

  const modules = [
    {
      kind: "payments" as const,
      title: isZh ? "全球收单 Payments" : "Global Payments",
      desc: isZh
        ? "一次集成卡组、Apple 快捷钱包、SEPA 与本地钱包，自适应网络令牌提升 2.1% 授权通过率。"
        : "Unify cards, express wallets, and bank debits with adaptive network tokens that lift auth rates by 2.1%.",
    },
    {
      kind: "billing" as const,
      title: isZh ? "智能计费 Billing" : "Adaptive Billing",
      desc: isZh
        ? "支持按座席、按用量计量与分层阶梯定价，自动执行 Smart Retries 挽回失败续费。"
        : "Metered usage, tiered seats, and automated Smart Retries engineered to recover failed renewals.",
    },
    {
      kind: "radar" as const,
      title: isZh ? "实时风控 Radar" : "Radar Risk Engine",
      desc: isZh
        ? "基于跨网络交易图谱毫秒级评估每笔请求，自定义规则零代码即时生效。"
        : "Millisecond cross-network risk scoring with custom rule thresholds that deploy instantly.",
    },
    {
      kind: "connect" as const,
      title: isZh ? "多边清分 Connect" : "Platform Connect",
      desc: isZh
        ? "为 SaaS 与交易平台自动化路由分账、合规 KYC 审核与全球多币种 T+1 打款。"
        : "Programmatic multi-party split payouts, embedded KYC onboarding, and cross-border T+1 settlement.",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--str-bg-canvas)",
        color: "var(--str-ink)",
        fontFamily: "var(--str-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* HERO SECTION WITH ICONIC DIAGONAL MESH LIGHT-FIELD */}
      <section className="relative overflow-hidden pb-14">
        <StripeMeshHeroBackdrop diagonal className="h-[540px] sm:h-[580px]" />

        {/* Transparent Nav Over Light-Field */}
        <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-white">
              <MeridianMark className="h-6 w-6" />
              <span
                style={{ fontFamily: "var(--str-font-display)" }}
                className="text-base font-extrabold tracking-[-0.03em]"
              >
                meridian
              </span>
            </div>
            <nav className="hidden items-center gap-5 md:flex">
              {navItems.map((item) => (
                <button
                  key={item}
                  type="button"
                  className="cursor-pointer text-sm font-semibold text-white/90 transition-opacity hover:text-white"
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-2">
            <StripeButton variant="glass" size="sm" arrow>
              {isZh ? "登录控制台" : "Sign in"}
            </StripeButton>
          </div>
        </header>

        {/* Hero Grid: Editorial Copy + Floating Checkout Card Crossing the Diagonal Cut */}
        <div className="relative z-10 mx-auto mt-4 grid max-w-6xl items-start gap-8 px-4 sm:mt-8 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="min-w-0 space-y-5 lg:col-span-6 lg:pt-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[var(--str-hero-pill-bg)] px-3 py-1 text-xs font-semibold text-[var(--str-on-color)] backdrop-blur-sm">
              <Sparkles size={13} className="text-[var(--str-code-cyan)]" />
              <span>
                {isZh
                  ? "Meridian 2026 · 全新自适应结算引擎上线"
                  : "Meridian 2026 · Adaptive Settlement Engine"}
              </span>
            </div>

            <h1 className="str-display-hds text-[36px] leading-[1.06] text-[var(--str-on-color)] drop-shadow-sm sm:text-[52px]">
              {isZh
                ? "金融基础设施，托举全球营收增长"
                : "Financial infrastructure to grow your revenue"}
            </h1>

            <p className="max-w-lg text-[15px] leading-relaxed text-white/95 drop-shadow-xs sm:text-base">
              {isZh
                ? "将全球在线收单、按用量订阅计费、实时反欺诈风控与多边资金清算整合于同一套高确定性 API，从第一笔订单平滑扩展至十亿级流水。"
                : "Accept payments globally, run metered billing, block fraud in real time, and orchestrate multi-currency payouts through one deterministic API suite."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <StripeButton variant="navy" size="lg" arrow onClick={resetCheckout}>
                {isZh ? "立即开始接入" : "Start now"}
              </StripeButton>
              <StripeButton variant="glass" size="lg" arrow>
                {isZh ? "联系解决方案团队" : "Contact sales"}
              </StripeButton>
            </div>

            <div className="inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-[10px] border border-[var(--str-border)] bg-[var(--str-bg-card)]/92 px-3.5 py-2.5 text-xs font-semibold text-[var(--str-ink-secondary)] shadow-[var(--str-shadow-xs)] backdrop-blur-sm">
              <span className="inline-flex items-center gap-1.5">
                <StripeIcon icon={ShieldCheck} size="xs" className="text-[var(--str-accent)]" />
                PCI-DSS Level 1
              </span>
              <span className="inline-flex items-center gap-1.5">
                <StripeIcon icon={Globe} size="xs" className="text-[var(--str-accent)]" />
                {isZh ? "46 国本地收单牌照" : "46 Local Acquiring Markets"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <StripeIcon icon={Zap} size="xs" className="text-[var(--str-accent)]" />
                {isZh ? "T+1 自动归集" : "T+1 Automated Payouts"}
              </span>
            </div>
          </div>

          {/* Live Interactive Payment Checkout Widget */}
          <div className="min-w-0 lg:col-span-6">
            <StripeElevationCard level="lg" className="overflow-hidden">
              {/* Checkout Merchant Header */}
              <div
                style={{
                  backgroundColor: "var(--str-bg-canvas)",
                  borderColor: "var(--str-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-4"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-[var(--str-accent-strong)] text-[var(--str-on-color)] shadow-[var(--str-shadow-xs)]">
                    <Sparkles size={15} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[var(--str-ink-strong)]">
                      {isZh ? "Kestrel AI · 企业工作区年付" : "Kestrel AI · Enterprise Plan"}
                    </div>
                    <div className="text-[11px] text-[var(--str-ink-muted)]">
                      {isZh ? "实时交互结账体验" : "Interactive Checkout Sandbox"}
                    </div>
                  </div>
                </div>
                <StripeSegmentedControl
                  value={currency}
                  onChange={(c) => {
                    setCurrency(c);
                    setPayState("idle");
                  }}
                  options={[
                    { value: "USD", label: "USD" },
                    { value: "EUR", label: "EUR" },
                    { value: "CNY", label: "CNY" },
                  ]}
                />
              </div>

              {/* Amount Breakdown */}
              <div className="space-y-4 p-5">
                <div className="str-tabular flex items-baseline justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[var(--str-ink-muted)]">
                      {isZh ? "本次应付总额" : "Total due today"}
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--str-font-display)",
                        color: "var(--str-ink-strong)",
                      }}
                      className="mt-0.5 text-3xl font-extrabold tracking-[-0.03em]"
                    >
                      {price.symbol}
                      {price.total}
                    </div>
                  </div>
                  <div className="text-right text-[11px] text-[var(--str-ink-muted)]">
                    <div>
                      {isZh ? "小计" : "Subtotal"}: {price.symbol}
                      {price.amount}
                    </div>
                    <div>
                      {isZh ? "含自动计税" : "Auto-Tax"}: {price.symbol}
                      {price.tax}
                    </div>
                  </div>
                </div>

                {payState === "paid" ? (
                  <div
                    style={{
                      backgroundColor: "var(--str-green-soft)",
                      borderColor: "var(--str-border)",
                    }}
                    className="str-panel-enter space-y-3 rounded-[10px] border p-4 text-center"
                  >
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[var(--str-green-fill)] text-[var(--str-on-green)]">
                      <Check size={20} strokeWidth={2.5} />
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-bold text-[var(--str-ink-strong)]">
                        {isZh ? "支付已即时授权并清算" : "Payment authorized & captured"}
                      </div>
                      <p className="str-tabular text-xs text-[var(--str-ink-secondary)]">
                        {isZh
                          ? `回执已发送至 ${email} · 尾号 ${cardLast4} · 耗时 44ms`
                          : `Receipt dispatched to ${email} · •••• ${cardLast4} · 44ms`}
                      </p>
                    </div>
                    <div className="flex items-center justify-center gap-2 pt-1">
                      <StripeBadge tone="succeeded" dot>
                        pi_3Qx8M2Kestrel
                      </StripeBadge>
                      <button
                        type="button"
                        onClick={resetCheckout}
                        className="cursor-pointer text-xs font-semibold text-[var(--str-accent-ink)] underline-offset-2 hover:underline"
                      >
                        {isZh ? "再次模拟支付" : "Pay again"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handlePay} className="space-y-3.5">
                    {/* Payment Method Selector */}
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: "card" as const, icon: CreditCard, label: isZh ? "银行卡" : "Card" },
                        {
                          id: "wallet" as const,
                          icon: Smartphone,
                          label: isZh ? "快捷钱包" : "Express",
                        },
                        { id: "sepa" as const, icon: Landmark, label: isZh ? "银行直连" : "Bank" },
                      ].map((m) => {
                        const active = method === m.id;
                        return (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => setMethod(m.id)}
                            style={{
                              backgroundColor: active
                                ? "var(--str-accent-soft)"
                                : "var(--str-bg-canvas)",
                              borderColor: active ? "var(--str-accent)" : "var(--str-border)",
                              color: active ? "var(--str-accent-ink)" : "var(--str-ink-secondary)",
                            }}
                            className="str-btn-motion flex cursor-pointer items-center justify-center gap-1.5 rounded-[8px] border px-2 py-2 text-xs font-semibold"
                          >
                            <StripeIcon icon={m.icon} size="xs" />
                            <span>{m.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Email Input */}
                    <div className="space-y-1">
                      <label className="block text-[11px] font-semibold text-[var(--str-ink-secondary)]">
                        {isZh ? "账单邮箱" : "Receipt email"}
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{
                          backgroundColor: "var(--str-bg)",
                          borderColor: "var(--str-border-strong)",
                          color: "var(--str-ink-strong)",
                        }}
                        className="h-9 w-full rounded-[6px] border px-3 text-xs outline-none focus:border-[var(--str-accent)] focus:shadow-[var(--str-shadow-focus)]"
                      />
                    </div>

                    {method === "card" ? (
                      <div className="space-y-2">
                        <label className="block text-[11px] font-semibold text-[var(--str-ink-secondary)]">
                          {isZh ? "卡片信息（测试环境）" : "Card information (test mode)"}
                        </label>
                        <div
                          style={{
                            backgroundColor: "var(--str-bg)",
                            borderColor: "var(--str-border-strong)",
                          }}
                          className="overflow-hidden rounded-[6px] border"
                        >
                          <div className="flex items-center justify-between gap-2 border-b border-[var(--str-border)] px-3 py-2">
                            <span
                              style={{ fontFamily: "var(--str-font-mono)" }}
                              className="str-tabular text-xs text-[var(--str-ink-strong)]"
                            >
                              4242 •••• •••• {cardLast4}
                            </span>
                            <button
                              type="button"
                              onClick={() => setCardLast4((v) => (v === "4242" ? "8819" : "4242"))}
                              className="cursor-pointer rounded bg-[var(--str-accent-soft)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--str-accent-ink)]"
                            >
                              {isZh ? "切换卡号" : "Switch"}
                            </button>
                          </div>
                          <div className="grid grid-cols-2 divide-x divide-[var(--str-border)]">
                            <div
                              style={{ fontFamily: "var(--str-font-mono)" }}
                              className="str-tabular px-3 py-2 text-xs text-[var(--str-ink-secondary)]"
                            >
                              08 / 29
                            </div>
                            <div
                              style={{ fontFamily: "var(--str-font-mono)" }}
                              className="str-tabular px-3 py-2 text-xs text-[var(--str-ink-secondary)]"
                            >
                              CVC 942
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : method === "wallet" ? (
                      <div
                        style={{
                          backgroundColor: "var(--str-bg-canvas)",
                          borderColor: "var(--str-border)",
                        }}
                        className="flex items-center justify-between rounded-[8px] border p-3 text-xs"
                      >
                        <div className="flex items-center gap-2">
                          <CheckCircle2 size={15} className="text-[var(--str-green)]" />
                          <span className="font-medium text-[var(--str-ink-strong)]">
                            {isZh ? "已通过设备生物识别预验证" : "Pre-verified via device passkey"}
                          </span>
                        </div>
                        <StripeBadge tone="cyan">1-Click</StripeBadge>
                      </div>
                    ) : (
                      <div
                        style={{
                          backgroundColor: "var(--str-bg-canvas)",
                          borderColor: "var(--str-border)",
                        }}
                        className="str-tabular rounded-[8px] border p-3 text-xs text-[var(--str-ink-secondary)]"
                      >
                        IBAN:{" "}
                        <span className="font-mono font-semibold text-[var(--str-ink-strong)]">
                          DE89 3704 0044 0532 0130 00
                        </span>
                      </div>
                    )}

                    <StripeButton
                      type="submit"
                      variant="blurple"
                      size="lg"
                      arrow
                      loading={payState === "processing"}
                      className="w-full"
                    >
                      {payState === "processing"
                        ? isZh
                          ? "正在进行 3DS2 与 Radar 校验…"
                          : "Authorizing via 3DS2 & Radar…"
                        : isZh
                          ? `立即支付 ${price.symbol}${price.total}`
                          : `Pay ${price.symbol}${price.total}`}
                    </StripeButton>

                    <div className="flex items-center justify-center gap-1.5 text-[11px] text-[var(--str-ink-muted)]">
                      <Lock size={11} />
                      <span>
                        {isZh
                          ? "端到端 TLS 1.3 加密 · 由 Meridian Pay 保护"
                          : "End-to-end TLS 1.3 · Protected by Meridian Pay"}
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </StripeElevationCard>
          </div>
        </div>
      </section>

      {/* MODULAR FINANCIAL SUITE BENTO */}
      <section className="mx-auto max-w-6xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <div className="text-xs font-bold uppercase tracking-[0.06em] text-[var(--str-accent-ink)]">
            {isZh ? "模块化金融原语" : "Modular financial suite"}
          </div>
          <h2
            style={{ fontFamily: "var(--str-font-display)", color: "var(--str-ink-strong)" }}
            className="text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl"
          >
            {isZh
              ? "一套完全可组合的资金流动引擎"
              : "A fully composable engine for global money movement"}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((mod) => {
            const selected = activeRail === mod.kind;
            return (
              <StripeElevationCard
                key={mod.kind}
                level={selected ? "md" : "sm"}
                interactive
                className={`flex cursor-pointer flex-col justify-between p-5 ${
                  selected ? "ring-2 ring-[var(--str-accent)]" : ""
                }`}
              >
                <div className="space-y-3" onClick={() => setActiveRail(mod.kind)}>
                  <div className="flex items-center justify-between gap-2">
                    <StripeRailGlyph kind={mod.kind} />
                    {selected ? (
                      <StripeBadge tone="blurple">{isZh ? "已载入 SDK" : "Live SDK"}</StripeBadge>
                    ) : null}
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--str-font-display)",
                      color: "var(--str-ink-strong)",
                    }}
                    className="text-base font-bold tracking-[-0.015em]"
                  >
                    {mod.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--str-ink-secondary)]">
                    {mod.desc}
                  </p>
                </div>
                <div className="mt-4 pt-2">
                  <StripeButton
                    variant={selected ? "blurple" : "ghost"}
                    size="sm"
                    arrow
                    className={selected ? "" : "-ml-3"}
                    onClick={() => setActiveRail(mod.kind)}
                  >
                    {selected
                      ? isZh
                        ? "下方查看代码"
                        : "Viewing code"
                      : isZh
                        ? "切换此接口"
                        : "Inspect API"}
                  </StripeButton>
                </div>
              </StripeElevationCard>
            );
          })}
        </div>
      </section>

      {/* MIDNIGHT DEVELOPER REGISTER BAND */}
      <section
        style={{
          backgroundColor: "var(--str-code-bg)",
          color: "var(--str-code-ink)",
        }}
        className="mt-6 border-t border-[var(--str-code-border)]"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[var(--str-code-cyan)]">
              <Code2 size={14} />
              <span>{isZh ? "为工程师而生" : "Designed for developers"}</span>
            </div>
            <h2 className="str-display-hds text-2xl text-[var(--str-on-color)] sm:text-3xl">
              {isZh
                ? "数行幂等代码，直通全球清算网络"
                : "Ship global checkout in minutes with idempotent APIs"}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--str-code-ink-secondary)]">
              {isZh
                ? "我们把卡组令牌化、汇率锁价、税务合规与重试容错封装为强类型 SDK，让研发团队聚焦核心产品。"
                : "We abstract card tokenization, FX locking, tax compliance, and webhook retries behind strongly typed SDKs."}
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              {metrics.map((m) => (
                <div key={m.value} className="border-l-2 border-[var(--str-code-cyan)] pl-3">
                  <div
                    style={{ fontFamily: "var(--str-font-display)" }}
                    className="str-tabular text-xl font-extrabold text-[var(--str-on-color)]"
                  >
                    {m.value}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--str-code-muted)]">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div
              style={{
                backgroundColor: "var(--str-code-header)",
                borderColor: "var(--str-code-border)",
              }}
              className="overflow-hidden rounded-[12px] border shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--str-code-border)] px-4 py-2.5 text-[11px] text-[var(--str-code-muted)]">
                <div className="flex items-center gap-2">
                  <span
                    style={{ fontFamily: "var(--str-font-mono)" }}
                    className="text-[var(--str-code-ink)]"
                  >
                    {activeSnippet.file}
                  </span>
                  <div className="hidden items-center gap-1 sm:flex">
                    {(["payments", "billing", "radar", "connect"] as const).map((railKey) => (
                      <button
                        key={railKey}
                        type="button"
                        onClick={() => setActiveRail(railKey)}
                        className={`cursor-pointer rounded px-1.5 py-0.5 font-mono text-[10px] capitalize transition-colors ${
                          activeRail === railKey
                            ? "bg-[var(--str-code-accent-soft)] text-[var(--str-on-color)]"
                            : "text-[var(--str-code-muted)] hover:text-[var(--str-code-ink)]"
                        }`}
                      >
                        {railKey}
                      </button>
                    ))}
                  </div>
                </div>
                <span className="rounded bg-[var(--str-code-cyan-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--str-code-cyan)]">
                  {activeSnippet.status}
                </span>
              </div>
              <pre
                style={{ fontFamily: "var(--str-font-mono)" }}
                className="max-w-full overflow-x-auto p-4 text-xs leading-relaxed text-[var(--str-code-ink)]"
              >
                <code>{activeSnippet.code}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
