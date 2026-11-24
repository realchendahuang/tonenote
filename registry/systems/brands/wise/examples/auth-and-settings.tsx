import {
  CheckCircle2,
  CreditCard,
  Eye,
  EyeOff,
  Fingerprint,
  Globe,
  KeyRound,
  Lock,
  ShieldCheck,
  Snowflake,
  Unlock,
  Wifi,
} from "lucide-react";
import * as React from "react";
import {
  FastRailMark,
  WiseBadge,
  WiseButton,
  WiseCard,
  WiseIcon,
  WiseSwitch,
  WiseTextField,
} from "../primitives";

type CardStyle = "lime" | "forest" | "virtual";

export default function WiseAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  // Debit Card Freeze & Channel Controls
  const [cardStyle, setCardStyle] = React.useState<CardStyle>("lime");
  const [frozen, setFrozen] = React.useState(false);
  const [revealDigits, setRevealDigits] = React.useState(false);
  const [monthlyLimit, setMonthlyLimit] = React.useState(6500);

  const [channels, setChannels] = React.useState({
    contactless: true,
    online: true,
    atm: false,
    autoConvert: true,
    magstripe: false,
  });

  // Passkey & Account Auth state
  const [email, setEmail] = React.useState("lin.wei@studio-kestrel.com");
  const [emailError, setEmailError] = React.useState<string | null>(null);
  const [authStep, setAuthStep] = React.useState<"sign-in" | "passkey" | "signed-in">("sign-in");

  const toggleChannel = (key: keyof typeof channels) => {
    setChannels((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const cardTheme =
    cardStyle === "lime"
      ? {
          bg: "var(--wis-lime)",
          fg: "var(--wis-ink-on-lime)",
          sub: "var(--wis-ink-on-lime-sub)",
          chipBg: "var(--wis-forest)",
          chipFg: "var(--wis-lime)",
        }
      : cardStyle === "forest"
        ? {
            bg: "var(--wis-forest)",
            fg: "var(--wis-ink-on-forest-strong)",
            sub: "var(--wis-ink-on-forest)",
            chipBg: "var(--wis-lime)",
            chipFg: "var(--wis-ink-on-lime)",
          }
        : {
            bg: "var(--wis-card-virtual-bg)",
            fg: "var(--wis-card-virtual-fg)",
            sub: "var(--wis-lime)",
            chipBg: "var(--wis-lime)",
            chipFg: "var(--wis-ink-on-lime)",
          };

  const controlRows: {
    key: keyof typeof channels;
    title: { zh: string; en: string };
    desc: { zh: string; en: string };
  }[] = [
    {
      key: "contactless",
      title: { zh: "非接触式与手机闪付", en: "Contactless & Mobile Wallets" },
      desc: {
        zh: "支持全球地铁闸机与 POS 轻触消费",
        en: "Tap-to-pay at transit gates and terminals",
      },
    },
    {
      key: "online",
      title: { zh: "线上外币电商与 SaaS 扣款", en: "Online & International Checkout" },
      desc: {
        zh: "自动触发 3DS2 生物识别弹窗确认",
        en: "Protected by instant 3DS2 biometric prompts",
      },
    },
    {
      key: "autoConvert",
      title: { zh: "智能最低费率自动换汇", en: "Smart Lowest-Fee Auto-Convert" },
      desc: {
        zh: "目标币种余额不足时从最划算资金罐瞬时换汇",
        en: "Auto-converts from your cheapest balance jar at mid-market FX",
      },
    },
    {
      key: "atm",
      title: { zh: "海外 ATM 现金取款", en: "Overseas ATM Cash Withdrawals" },
      desc: { zh: "每月前 $250 等值零手续费取现", en: "Free up to $250 equivalent per month" },
    },
    {
      key: "magstripe",
      title: { zh: "传统磁条刷卡（建议关闭）", en: "Magstripe Payments (Recommended Off)" },
      desc: {
        zh: "仅在未升级芯片的旧式终端临时开启",
        en: "Enable temporarily only for legacy terminals",
      },
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--wis-bg-canvas)",
        color: "var(--wis-ink)",
        fontFamily: "var(--wis-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-12">
        {/* LEFT: DEBIT CARD FREEZE & SPENDING CONTROLS */}
        <div className="min-w-0 space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.06em] text-[var(--wis-ink-forest)]">
                <WiseIcon icon={CreditCard} size="xs" />
                <span>{isZh ? "多币种借记卡安全中心" : "MULTI-CURRENCY CARD CONTROLS"}</span>
              </div>
              <h1
                style={{ fontFamily: "var(--wis-font-display)", color: "var(--wis-ink)" }}
                className="mt-1 text-2xl font-extrabold tracking-[-0.02em]"
              >
                {isZh ? "卡片冻结、限额与支付轨道管理" : "Card Freeze, Limits & Channel Guard"}
              </h1>
            </div>
            <WiseBadge tone={frozen ? "negative" : "lime"} dot pulse={!frozen}>
              {frozen ? (isZh ? "卡片已冻结" : "Card Frozen") : isZh ? "卡片激活中" : "Card Active"}
            </WiseBadge>
          </div>

          <WiseCard radius="lg" elevated className="min-w-0 space-y-5 p-5 sm:p-6">
            {/* Card Style Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "lime", label: isZh ? "荧光青柠卡" : "Bright Lime" },
                    { id: "forest", label: isZh ? "森林深绿卡" : "Deep Forest" },
                    { id: "virtual", label: isZh ? "虚拟一次性卡" : "Digital Virtual" },
                  ] as const
                ).map((item) => {
                  const active = cardStyle === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setCardStyle(item.id)}
                      style={{
                        backgroundColor: active ? "var(--wis-forest)" : "var(--wis-bg-subtle)",
                        color: active ? "var(--wis-ink-on-forest)" : "var(--wis-ink-secondary)",
                      }}
                      className="wis-pill-motion cursor-pointer rounded-full px-3 py-1 text-xs font-bold"
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setRevealDigits((r) => !r)}
                style={{ color: "var(--wis-ink-forest)" }}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold"
              >
                <WiseIcon icon={revealDigits ? EyeOff : Eye} size="xs" />
                <span>
                  {revealDigits
                    ? isZh
                      ? "隐藏卡号"
                      : "Hide digits"
                    : isZh
                      ? "查看卡号"
                      : "Show details"}
                </span>
              </button>
            </div>

            {/* Physical / Digital Card Visual */}
            <div
              style={{
                backgroundColor: cardTheme.bg,
                color: cardTheme.fg,
                borderRadius: "var(--wis-radius-md)",
                filter: frozen ? "saturate(0.22) contrast(0.92)" : "none",
              }}
              className="relative overflow-hidden p-5 transition-all duration-300 sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="inline-flex items-center gap-2">
                  <FastRailMark className="h-7 w-7" inverted={cardStyle === "lime"} />
                  <span
                    style={{ fontFamily: "var(--wis-font-display)" }}
                    className="text-base font-extrabold tracking-[-0.03em] uppercase"
                  >
                    FASTRAIL
                  </span>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold">
                  <WiseIcon icon={Wifi} size="sm" className="rotate-90" />
                  <span>{isZh ? "多币种 DEBIT" : "MULTI-CURRENCY"}</span>
                </div>
              </div>

              <div
                style={{ fontFamily: "var(--wis-font-mono)" }}
                className="wis-tabular mt-7 text-lg font-bold tracking-[0.14em] sm:text-xl"
              >
                {revealDigits ? "4532  8910  4421  8824" : "••••  ••••  ••••  8824"}
              </div>

              <div className="mt-6 flex flex-wrap items-end justify-between gap-3">
                <div className="space-y-0.5">
                  <div style={{ color: cardTheme.sub }} className="text-[10px] font-bold uppercase">
                    {isZh ? "持卡人" : "CARDHOLDER"}
                  </div>
                  <div className="text-xs font-extrabold tracking-[0.04em]">LIN WEI</div>
                </div>
                <div className="wis-tabular flex items-center gap-4 text-xs font-bold">
                  <div>
                    <span style={{ color: cardTheme.sub }} className="mr-1 text-[10px]">
                      EXP
                    </span>
                    <span>08/29</span>
                  </div>
                  <div>
                    <span style={{ color: cardTheme.sub }} className="mr-1 text-[10px]">
                      CVV
                    </span>
                    <span>{revealDigits ? "742" : "•••"}</span>
                  </div>
                </div>
              </div>

              {frozen ? (
                <div
                  style={{
                    backgroundColor: "var(--wis-scrim)",
                    color: "var(--wis-ink-on-forest-strong)",
                  }}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-2 backdrop-blur-[2px]"
                >
                  <div
                    style={{
                      backgroundColor: "var(--wis-lime)",
                      color: "var(--wis-ink-on-lime)",
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold"
                  >
                    <WiseIcon icon={Snowflake} size="xs" />
                    <span>
                      {isZh ? "卡片已即时冻结 · 拦截一切交易" : "CARD FROZEN · ALL SPEND BLOCKED"}
                    </span>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Primary Freeze Action Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--wis-border)] pb-4">
              <div className="min-w-0 space-y-0.5">
                <div className="text-sm font-bold text-[var(--wis-ink)]">
                  {frozen
                    ? isZh
                      ? "当前所有刷卡与线上扣款均已暂停"
                      : "All card charges & wallet taps are paused"
                    : isZh
                      ? "随时一键冻结或恢复这张借记卡"
                      : "Freeze or unfreeze this card instantaneously"}
                </div>
                <div className="text-xs text-[var(--wis-ink-muted)]">
                  {isZh
                    ? "冻结不影响您的多币资金罐收款或定期汇款。"
                    : "Freezing never interrupts incoming Balance Jar deposits."}
                </div>
              </div>
              <WiseButton
                variant={frozen ? "lime" : "danger"}
                size="md"
                onClick={() => setFrozen((f) => !f)}
              >
                <WiseIcon icon={frozen ? Unlock : Snowflake} size="xs" />
                <span>
                  {frozen
                    ? isZh
                      ? "立即解冻卡片"
                      : "Unfreeze card"
                    : isZh
                      ? "立即冻结卡片"
                      : "Freeze card"}
                </span>
              </WiseButton>
            </div>

            {/* Monthly Spending Limit Slider */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[var(--wis-ink)]">
                  {isZh ? "月度综合消费上限" : "Monthly Spending Limit"}
                </span>
                <span
                  style={{ fontFamily: "var(--wis-font-mono)", color: "var(--wis-ink-forest)" }}
                  className="wis-tabular font-extrabold"
                >
                  ${monthlyLimit.toLocaleString("en-US")} / $25,000 USD
                </span>
              </div>
              <input
                type="range"
                min={500}
                max={25000}
                step={500}
                value={monthlyLimit}
                onChange={(e) => setMonthlyLimit(Number(e.target.value))}
                aria-label={isZh ? "月度消费限额" : "Monthly spending limit"}
                style={{ accentColor: "var(--wis-ink-forest)" }}
                className="w-full cursor-pointer"
              />
            </div>

            {/* Channel Controls */}
            <div className="divide-y divide-[var(--wis-border)] border-t border-[var(--wis-border)] pt-2">
              {controlRows.map((row) => (
                <div
                  key={row.key}
                  className="flex items-center justify-between gap-3 py-3 first:pt-2 last:pb-0"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[var(--wis-ink)]">
                      {row.title[locale]}
                    </div>
                    <div className="text-[11px] text-[var(--wis-ink-muted)]">
                      {row.desc[locale]}
                    </div>
                  </div>
                  <WiseSwitch
                    checked={channels[row.key]}
                    onChange={() => toggleChannel(row.key)}
                    ariaLabel={row.title[locale]}
                  />
                </div>
              ))}
            </div>
          </WiseCard>
        </div>

        {/* RIGHT: PASSKEY SIGN-IN & DEVICE TRUST */}
        <div className="min-w-0 space-y-5 lg:col-span-5">
          <WiseCard radius="lg" elevated className="min-w-0 space-y-5 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <FastRailMark className="h-7 w-7" />
                <span
                  style={{ fontFamily: "var(--wis-font-display)", color: "var(--wis-ink-forest)" }}
                  className="text-base font-extrabold uppercase"
                >
                  FASTRAIL ID
                </span>
              </div>
              <WiseBadge tone="forest" dot>
                {isZh ? "硬件级 2FA" : "Passkey 2FA"}
              </WiseBadge>
            </div>

            {authStep === "signed-in" ? (
              <div className="wis-step-in space-y-4">
                <div
                  style={{
                    backgroundColor: "var(--wis-bg-lime-soft)",
                    borderRadius: "var(--wis-radius-md)",
                  }}
                  className="space-y-2 p-4"
                >
                  <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[var(--wis-positive-ink)]">
                    <WiseIcon icon={CheckCircle2} size="sm" />
                    <span>{isZh ? "生物识别验证通过" : "Biometric Passkey Verified"}</span>
                  </div>
                  <p className="text-xs text-[var(--wis-ink-secondary)]">
                    {isZh
                      ? `当前会话已绑定至受信任设备，所有大额跨境汇款与改密均受 FIDO2 保护。`
                      : `Session anchored to your trusted device with FIDO2 signing for high-value transfers.`}
                  </p>
                </div>
                <WiseButton
                  variant="outline"
                  className="w-full"
                  onClick={() => setAuthStep("sign-in")}
                >
                  <WiseIcon icon={Lock} size="xs" />
                  <span>{isZh ? "切换账户或重新验证" : "Switch account / Re-verify"}</span>
                </WiseButton>
              </div>
            ) : authStep === "passkey" ? (
              <div className="wis-step-in space-y-4">
                <div
                  style={{ borderRadius: "var(--wis-radius-md)" }}
                  className="wis-surface-forest space-y-3 p-4"
                >
                  <div
                    style={{ color: "var(--wis-ink-on-forest)" }}
                    className="inline-flex items-center gap-2 text-sm font-extrabold"
                  >
                    <WiseIcon icon={Fingerprint} size="md" />
                    <span>
                      {isZh ? "轻触设备完成通行密钥确认" : "Confirm with your device Passkey"}
                    </span>
                  </div>
                  <p style={{ color: "var(--wis-ink-on-forest-body)" }} className="text-xs">
                    {isZh
                      ? `账户 ${email} 正在请求登录权限（新加坡 · Chrome）。`
                      : `Account ${email} is requesting approval from MacBook Pro · Singapore.`}
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <WiseButton
                    variant="lime"
                    size="lg"
                    className="w-full"
                    onClick={() => setAuthStep("signed-in")}
                  >
                    <WiseIcon icon={ShieldCheck} size="sm" />
                    <span>{isZh ? "批准登录请求" : "Approve with Touch ID"}</span>
                  </WiseButton>
                  <WiseButton
                    variant="ghost"
                    size="sm"
                    className="w-full"
                    onClick={() => setAuthStep("sign-in")}
                  >
                    {isZh ? "返回邮箱输入" : "Back to email"}
                  </WiseButton>
                </div>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  const trimmed = email.trim();
                  if (!trimmed) {
                    setEmailError(
                      isZh
                        ? "请输入您的注册邮箱地址。"
                        : "Enter the email address registered with your account."
                    );
                    return;
                  }
                  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
                    setEmailError(
                      isZh
                        ? "邮箱格式不正确，请检查是否缺少 @ 或域名。"
                        : "That does not look like a valid email address — include @ and a domain."
                    );
                    return;
                  }
                  setEmailError(null);
                  setAuthStep("passkey");
                }}
                className="space-y-4"
              >
                <div className="space-y-1">
                  <h2
                    style={{ fontFamily: "var(--wis-font-display)", color: "var(--wis-ink)" }}
                    className="text-xl font-extrabold"
                  >
                    {isZh ? "欢迎回到无国界账户" : "Welcome back"}
                  </h2>
                  <p className="text-xs text-[var(--wis-ink-secondary)]">
                    {isZh
                      ? "使用通行密钥免密登录，彻底防范短信劫持钓鱼。"
                      : "Sign in with a hardware Passkey for phishing-resistant account security."}
                  </p>
                </div>

                <WiseTextField
                  id="wise-auth-email"
                  type="email"
                  label={isZh ? "工作或个人邮箱" : "Your email address"}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(null);
                  }}
                  error={emailError}
                  placeholder="name@company.com"
                />

                <WiseButton type="submit" variant="lime" size="lg" className="w-full">
                  <WiseIcon icon={KeyRound} size="sm" />
                  <span>{isZh ? "使用通行密钥继续" : "Continue with Passkey"}</span>
                </WiseButton>
              </form>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--wis-border)] pt-4 text-[11px] text-[var(--wis-ink-muted)]">
              <span className="inline-flex items-center gap-1.5">
                <WiseIcon icon={Globe} size="xs" />
                <span>
                  {isZh ? "受 FCA / FinCEN 监管标准启发" : "Built for multi-region compliance"}
                </span>
              </span>
              <span className="font-bold text-[var(--wis-ink-forest)]">TLS 1.3 · FIDO2</span>
            </div>
          </WiseCard>
        </div>
      </div>
    </div>
  );
}
