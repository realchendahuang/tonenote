import * as React from "react";
import {
  BadgeCheck,
  Check,
  Globe,
  Lock,
  Mail,
  Receipt,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import {
  AbbBadge,
  AbbButton,
  AbbIcon,
  AbbRoofMark,
  AbbToggle,
} from "../primitives";

type Locale = "zh" | "en";
type CurrencyId = "CNY" | "USD" | "JPY" | "EUR";

const CURRENCIES: Record<CurrencyId, { symbol: string; nightly: number; total: number }> = {
  CNY: { symbol: "¥", nightly: 1728, total: 7948 },
  USD: { symbol: "$", nightly: 240, total: 1105 },
  JPY: { symbol: "¥", nightly: 36400, total: 167500 },
  EUR: { symbol: "€", nightly: 222, total: 1020 },
};

export default function AirbnbAuthSettingsExample({
  locale = "zh",
}: {
  locale?: Locale;
}) {
  const isZh = locale === "zh";

  const [region, setRegion] = React.useState(isZh ? "中国大陆 (+86)" : "United States (+1)");
  const [contact, setContact] = React.useState(isZh ? "138 0013 8000" : "linnea@havenstay.co");
  const [signedIn, setSignedIn] = React.useState(false);

  const [idVerified, setIdVerified] = React.useState(false);
  const [currency, setCurrency] = React.useState<CurrencyId>(isZh ? "CNY" : "USD");
  const [totalBeforeTax, setTotalBeforeTax] = React.useState(true);
  const [mapBreakdown, setMapBreakdown] = React.useState(true);
  const [instantDefault, setInstantDefault] = React.useState(false);
  const [ecoNote, setEcoNote] = React.useState(true);

  const rateSpec = CURRENCIES[currency];

  return (
    <div className="abb-canvas min-h-full w-full px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Clean Editorial Page Heading */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--abb-border)] pb-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <AbbRoofMark className="h-8 w-8 shrink-0" />
            <div className="min-w-0">
              <h1
                style={{ fontFamily: "var(--abb-font-display)" }}
                className="truncate text-xl font-bold text-[var(--abb-ink)] sm:text-2xl"
              >
                {isZh ? "账号安全、实名认证与透明计价偏好" : "Account Auth, Identity & Transparent Fees"}
              </h1>
              <p className="text-xs text-[var(--abb-ink-muted)]">
                {isZh
                  ? "清晰发丝线登录弹层 + 一目了然的税前总价偏好控制"
                  : "Clean hairline modal sign-in paired with trust verification and transparent total pricing."}
              </p>
            </div>
          </div>

          <AbbBadge variant={idVerified ? "verified" : "subtle"}>
            <AbbIcon icon={ShieldCheck} size="xs" />
            {idVerified
              ? isZh
                ? "身份已完全核验"
                : "Identity Verified"
              : isZh
                ? "待完成证件核验"
                : "1 step remaining"}
          </AbbBadge>
        </header>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Signature Airbnb Clean Modal Auth Card */}
          <section className="abb-floating-card min-w-0 overflow-hidden lg:col-span-5">
            {/* Centered Modal Title Bar */}
            <div className="border-b border-[var(--abb-border)] px-5 py-3.5 text-center text-sm font-bold text-[var(--abb-ink)]">
              {isZh ? "登录或注册" : "Log in or sign up"}
            </div>

            <div className="space-y-4 p-5 sm:p-6">
              <div>
                <h2
                  style={{ fontFamily: "var(--abb-font-display)" }}
                  className="text-lg font-bold text-[var(--abb-ink)]"
                >
                  {isZh ? "欢迎来到 HavenStay" : "Welcome to HavenStay"}
                </h2>
                <p className="mt-1 text-xs text-[var(--abb-ink-muted)]">
                  {isZh
                    ? "保存心愿单、与超赞房东实时沟通并管理你的全球行程。"
                    : "Save wishlists, message Superhosts directly, and manage upcoming trips."}
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSignedIn(true);
                }}
                className="space-y-3.5"
              >
                {/* Stacked Hairline Airbnb Input Box */}
                <div className="overflow-hidden rounded-[10px] border border-[var(--abb-border)] focus-within:border-[var(--abb-border-strong)]">
                  <div className="border-b border-[var(--abb-border)] px-3.5 py-2.5">
                    <label
                      htmlFor="abb-region"
                      className="block text-[10px] font-semibold tracking-wider text-[var(--abb-ink-muted)] uppercase"
                    >
                      {isZh ? "国家 / 地区" : "Country / Region"}
                    </label>
                    <input
                      id="abb-region"
                      type="text"
                      value={region}
                      onChange={(e) => {
                        setRegion(e.target.value);
                        setSignedIn(false);
                      }}
                      className="mt-0.5 w-full min-w-0 bg-transparent text-sm text-[var(--abb-ink)] outline-none"
                    />
                  </div>
                  <div className="px-3.5 py-2.5">
                    <label
                      htmlFor="abb-contact"
                      className="block text-[10px] font-semibold tracking-wider text-[var(--abb-ink-muted)] uppercase"
                    >
                      {isZh ? "手机号或邮箱" : "Phone number or email"}
                    </label>
                    <input
                      id="abb-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        setSignedIn(false);
                      }}
                      className="mt-0.5 w-full min-w-0 bg-transparent text-sm text-[var(--abb-ink)] outline-none"
                    />
                  </div>
                </div>

                <p className="text-[11px] leading-relaxed text-[var(--abb-ink-muted)]">
                  {isZh
                    ? "我们将发送一次性验证码以确认你的联系方式，绝不泄露给第三方。"
                    : "We'll send a one-time code to confirm your account. Standard rates apply."}
                </p>

                <AbbButton type="submit" variant="primary" size="lg" className="w-full">
                  {signedIn
                    ? isZh
                      ? "✓ 验证码已发送"
                      : "✓ Verification Code Sent"
                    : isZh
                      ? "继续"
                      : "Continue"}
                </AbbButton>
              </form>

              {/* Hairline Divider */}
              <div className="flex items-center gap-3 text-[11px] text-[var(--abb-ink-muted)]">
                <span className="h-px flex-1 bg-[var(--abb-border)]" />
                <span>{isZh ? "或" : "or"}</span>
                <span className="h-px flex-1 bg-[var(--abb-border)]" />
              </div>

              {/* Calm Monochrome Secondary Auth Options */}
              <div className="space-y-2.5">
                <AbbButton
                  variant="outline"
                  size="md"
                  className="w-full justify-between px-4"
                  onClick={() => setSignedIn(true)}
                >
                  <AbbIcon icon={Mail} size="sm" />
                  <span className="text-xs font-semibold">
                    {isZh ? "使用邮箱一键登录" : "Continue with Email"}
                  </span>
                  <span className="w-4" />
                </AbbButton>

                <AbbButton
                  variant="outline"
                  size="md"
                  className="w-full justify-between px-4"
                  onClick={() => setSignedIn(true)}
                >
                  <AbbIcon icon={Lock} size="sm" />
                  <span className="text-xs font-semibold">
                    {isZh ? "使用通行密钥 (Passkey)" : "Continue with Passkey"}
                  </span>
                  <span className="w-4" />
                </AbbButton>
              </div>
            </div>
          </section>

          {/* Right Column: Identity Verification + Transparent Fee Preferences */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            {/* Identity Verification Checklist */}
            <section className="abb-hairline-card space-y-4 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <AbbIcon icon={BadgeCheck} size="md" className="text-[var(--abb-teal)]" />
                  <div>
                    <h2
                      style={{ fontFamily: "var(--abb-font-display)" }}
                      className="text-base font-bold text-[var(--abb-ink)]"
                    >
                      {isZh ? "实名信任核验清单" : "Identity & Trust Verification"}
                    </h2>
                    <p className="text-xs text-[var(--abb-ink-muted)]">
                      {isZh
                        ? "核验后可解锁全球「闪订」资格并展示房客信任徽章"
                        : "Unlock Instant Book stays worldwide and show a verified badge to hosts"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="divide-y divide-[var(--abb-border)] rounded-[12px] border border-[var(--abb-border)]">
                {[
                  {
                    icon: Mail,
                    label: isZh ? "电子邮箱验证" : "Email address",
                    sub: "linnea@havenstay.co",
                    done: true,
                  },
                  {
                    icon: Smartphone,
                    label: isZh ? "手机号码验证" : "Phone number",
                    sub: "+86 138 •••• 8000",
                    done: true,
                  },
                  {
                    icon: ShieldCheck,
                    label: isZh ? "政府签发身份证件" : "Government-issued ID",
                    sub: idVerified
                      ? isZh
                        ? "已完成加密核验"
                        : "Encrypted verification complete"
                      : isZh
                        ? "用于高价值建筑房源闪订保障"
                        : "Required for Instant Book architectural homes",
                    done: idVerified,
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <AbbIcon icon={row.icon} size="sm" className="text-[var(--abb-ink-muted)]" />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[var(--abb-ink)]">
                          {row.label}
                        </div>
                        <div className="truncate text-xs text-[var(--abb-ink-muted)]">
                          {row.sub}
                        </div>
                      </div>
                    </div>

                    {row.done ? (
                      <AbbBadge variant="verified">
                        <Check size={12} strokeWidth={2.6} />
                        {isZh ? "已核验" : "Verified"}
                      </AbbBadge>
                    ) : (
                      <AbbButton
                        size="sm"
                        variant="dark"
                        onClick={() => setIdVerified(true)}
                      >
                        {isZh ? "立即核验" : "Verify ID"}
                      </AbbButton>
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Transparent Fee & Currency Preferences */}
            <section className="abb-hairline-card space-y-5 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <AbbIcon icon={Receipt} size="md" className="text-[var(--abb-rausch)]" />
                  <div>
                    <h2
                      style={{ fontFamily: "var(--abb-font-display)" }}
                      className="text-base font-bold text-[var(--abb-ink)]"
                    >
                      {isZh ? "透明费用与货币显示偏好" : "Transparent Pricing & Currency"}
                    </h2>
                    <p className="text-xs text-[var(--abb-ink-muted)]">
                      {isZh
                        ? "浏览搜索网格时直接展示包含清洁费与服务费的透明总价"
                        : "Preview full itemized stay pricing upfront while browsing discovery grids"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Currency Selector + Live Price Preview Banner */}
              <div className="space-y-3 rounded-[12px] bg-[var(--abb-surface-soft)] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--abb-ink)]">
                    <AbbIcon icon={Globe} size="xs" />
                    {isZh ? "结算展示币种" : "Display currency"}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(Object.keys(CURRENCIES) as CurrencyId[]).map((cur) => {
                      const active = currency === cur;
                      return (
                        <button
                          key={cur}
                          type="button"
                          onClick={() => setCurrency(cur)}
                          style={{
                            backgroundColor: active ? "var(--abb-ink)" : "var(--abb-surface)",
                            color: active ? "var(--abb-bg)" : "var(--abb-ink)",
                            borderColor: active ? "transparent" : "var(--abb-border)",
                            fontFamily: "var(--abb-font-mono)",
                          }}
                          className="cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition-colors"
                        >
                          {cur}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Price Card Preview */}
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-[var(--abb-border)] bg-[var(--abb-surface)] px-3.5 py-2.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[var(--abb-ink-muted)]">
                    <AbbIcon icon={Sparkles} size="xs" className="text-[var(--abb-rausch)]" />
                    {isZh ? "搜索卡片实时价格呈现：" : "Live discovery card price preview:"}
                  </span>
                  <span className="font-bold text-[var(--abb-ink)]">
                    <span style={{ fontFamily: "var(--abb-font-mono)" }} className="underline tabular-nums">
                      {rateSpec.symbol}
                      {(totalBeforeTax ? rateSpec.total : rateSpec.nightly).toLocaleString()}
                    </span>{" "}
                    <span className="font-normal text-[var(--abb-ink-muted)]">
                      {totalBeforeTax
                        ? isZh
                          ? "4 晚税前总价（含服务费）"
                          : "total before taxes (4 nights)"
                        : isZh
                          ? "/ 晚（不含杂费）"
                          : "night"}
                    </span>
                  </span>
                </div>
              </div>

              {/* Clean Preference Toggles */}
              <div className="space-y-4">
                <AbbToggle
                  checked={totalBeforeTax}
                  onChange={setTotalBeforeTax}
                  label={isZh ? "优先展示税前总价（含清洁费与服务费）" : "Display total price before taxes"}
                  description={
                    isZh
                      ? "在全部房源网格与地图标签上默认显示完整行程总价"
                      : "Include all cleaning & service fees upfront across listing grids"
                  }
                />
                <div className="border-t border-[var(--abb-border)] pt-4">
                  <AbbToggle
                    checked={mapBreakdown}
                    onChange={setMapBreakdown}
                    label={isZh ? "地图价格气泡附带超赞评分" : "Show rating badges on map pins"}
                    description={
                      isZh ? "快速辨认 ★ 4.9 以上高口碑房源" : "Highlight 4.9+ Guest Favorites directly on map view"
                    }
                  />
                </div>
                <div className="border-t border-[var(--abb-border)] pt-4">
                  <AbbToggle
                    checked={instantDefault}
                    onChange={setInstantDefault}
                    label={isZh ? "默认筛选「闪订」房源" : "Default to Instant Book listings"}
                    description={
                      isZh ? "无需等待房东审批，立即锁定心仪日期" : "Book available dates immediately without host wait"
                    }
                  />
                </div>
                <div className="border-t border-[var(--abb-border)] pt-4">
                  <AbbToggle
                    checked={ecoNote}
                    onChange={setEcoNote}
                    label={isZh ? "展示低碳旅居与公共交通指引" : "Show low-carbon transit guidance"}
                    description={
                      isZh ? "在行程页优先展示铁路与步行抵达路线" : "Surface train and walking routes in check-in guides"
                    }
                  />
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
