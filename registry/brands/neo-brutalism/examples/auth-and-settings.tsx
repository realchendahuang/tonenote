import * as React from "react";
import {
  Check,
  CreditCard,
  Download,
  Eye,
  EyeOff,
  KeyRound,
  Receipt,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  BrtButton,
  BrtCard,
  BrtIcon,
  BrtInput,
  BrtMark,
  BrtStickerTag,
  BrtSwitch,
} from "../primitives";

type AuthLocale = "zh" | "en";
type BillingTier = "free" | "pro" | "label";

export default function NeoBrutalismAuthBillingExample({
  locale = "zh",
}: {
  locale?: AuthLocale;
}) {
  const isZh = locale === "zh";

  // High-Contrast Sign-In State
  const [email, setEmail] = React.useState("maker@zinepress.studio");
  const [password, setPassword] = React.useState("hard-shadow-0px");
  const [showPwd, setShowPwd] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  // Bold Billing & Payout Preferences State
  const [tier, setTier] = React.useState<BillingTier>("pro");
  const [instantPayout, setInstantPayout] = React.useState(true);
  const [autoVat, setAutoVat] = React.useState(true);
  const [publicWall, setPublicWall] = React.useState(true);
  const [weeklyDigest, setWeeklyDigest] = React.useState(false);
  const [downloadedId, setDownloadedId] = React.useState<string | null>(null);

  const invoices = [
    { id: "INV-2026-09", date: "2026-11-01", amount: "$19.00", planZh: "独立造物 Pro", planEn: "Indie Pro" },
    { id: "INV-2026-08", date: "2026-10-01", amount: "$19.00", planZh: "独立造物 Pro", planEn: "Indie Pro" },
    { id: "INV-2026-07", date: "2026-09-01", amount: "$19.00", planZh: "独立造物 Pro", planEn: "Indie Pro" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSignedIn(true);
  };

  const triggerDownload = (id: string) => {
    setDownloadedId(id);
    window.setTimeout(() => setDownloadedId(null), 1600);
  };

  return (
    <div className="brt-canvas brt-dot-grid min-h-screen w-full min-w-0 overflow-x-hidden px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <BrtMark className="h-10 w-10" />
            <div>
              <h1
                style={{ fontFamily: "var(--brt-font-display)" }}
                className="text-xl font-extrabold uppercase sm:text-2xl"
              >
                {isZh ? "高对比账户与粗野主义账单台" : "High-Contrast Account & Bold Billing"}
              </h1>
              <p className="text-xs font-semibold text-[var(--brt-ink-secondary)]">
                {isZh
                  ? "酸性黄聚焦输入、硬边方案切换、PAID 盖章账单与机械拨动开关。"
                  : "Acid Yellow focus states, hard-pressed tier switches, and PAID-stamped invoices."}
              </p>
            </div>
          </div>
          <BrtStickerTag tone="mint">
            <ShieldCheck size={12} strokeWidth={2.5} />
            {isZh ? "结算通道正常" : "PAYOUTS ACTIVE"}
          </BrtStickerTag>
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* LEFT: High-Contrast Creator Sign-In Card */}
          <BrtCard tone="surface" shadow="lg" className="overflow-hidden p-0 lg:col-span-5">
            <div
              style={{ backgroundColor: "var(--brt-yellow)", color: "#111111" }}
              className="flex items-center justify-between border-b-[3px] border-[var(--brt-border-ink)] px-5 py-3.5"
            >
              <span
                style={{ fontFamily: "var(--brt-font-mono)" }}
                className="text-xs font-extrabold uppercase tracking-wider"
              >
                {isZh ? "创作者通行证登录" : "CREATOR ACCESS SIGN-IN"}
              </span>
              <KeyRound size={16} strokeWidth={2.5} />
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              {signedIn ? (
                <div
                  style={{ backgroundColor: "var(--brt-mint)", color: "#111111" }}
                  className="brt-box-sm brt-stamp-enter flex items-center justify-between gap-2 rounded-[4px] p-3.5"
                >
                  <div className="flex items-center gap-2 text-xs font-extrabold">
                    <Check size={16} strokeWidth={3} />
                    <span>
                      {isZh ? `已验证身份：${email}` : `VERIFIED SESSION: ${email}`}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSignedIn(false)}
                    className="cursor-pointer underline text-xs font-extrabold"
                  >
                    {isZh ? "退出" : "OUT"}
                  </button>
                </div>
              ) : null}

              <form onSubmit={handleSubmit} className="space-y-4">
                <BrtInput
                  label={isZh ? "创作者邮箱" : "CREATOR EMAIL"}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <div className="space-y-1.5">
                  <label
                    style={{ fontFamily: "var(--brt-font-mono)" }}
                    className="block text-xs font-extrabold uppercase tracking-wider"
                  >
                    {isZh ? "账户密钥" : "PASSWORD"}
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type={showPwd ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      aria-label={isZh ? "账户密钥" : "Password"}
                      style={{ backgroundColor: "var(--brt-surface)", color: "var(--brt-ink)" }}
                      className="brt-box-sm w-full min-w-0 rounded-[4px] px-3.5 py-2.5 text-sm font-semibold focus:bg-[var(--brt-yellow)] focus:text-[#111111] focus:outline-none"
                    />
                    <BrtButton
                      size="md"
                      shadowSize="sm"
                      variant="paper"
                      aria-label={showPwd ? "Hide password" : "Show password"}
                      onClick={() => setShowPwd((v) => !v)}
                      className="shrink-0 px-3"
                    >
                      {showPwd ? <EyeOff size={16} strokeWidth={2.25} /> : <Eye size={16} strokeWidth={2.25} />}
                    </BrtButton>
                  </div>
                </div>

                <BrtButton type="submit" size="lg" variant="yellow" className="w-full">
                  <BrtIcon icon={Zap} size="sm" />
                  {signedIn
                    ? isZh
                      ? "重新验证会话"
                      : "REFRESH SESSION"
                    : isZh
                      ? "立即进入造物后台"
                      : "ENTER CREATOR DESK"}
                </BrtButton>
              </form>

              <div className="space-y-3 border-t-2 border-[var(--brt-border-ink)] pt-4">
                <div
                  style={{ fontFamily: "var(--brt-font-mono)" }}
                  className="text-center text-[11px] font-extrabold uppercase text-[var(--brt-ink-muted)]"
                >
                  {isZh ? "或使用硬核单点登录" : "OR FAST SINGLE-SIGN-ON"}
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <BrtButton
                    size="sm"
                    shadowSize="sm"
                    variant="cyan"
                    onClick={() => setSignedIn(true)}
                  >
                    GITHUB SSO
                  </BrtButton>
                  <BrtButton
                    size="sm"
                    shadowSize="sm"
                    variant="violet"
                    onClick={() => setSignedIn(true)}
                  >
                    PASSKEY
                  </BrtButton>
                </div>
              </div>
            </div>
          </BrtCard>

          {/* RIGHT: Bold Billing Tier Switcher + Invoices + Mechanical Preferences */}
          <div className="space-y-6 lg:col-span-7">
            {/* Active Plan Switcher */}
            <BrtCard tone="surface" shadow="md" className="space-y-4 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2
                  style={{ fontFamily: "var(--brt-font-display)" }}
                  className="flex items-center gap-2 text-lg font-extrabold"
                >
                  <BrtIcon icon={CreditCard} size="md" />
                  {isZh ? "订阅档位与结算方式" : "ACTIVE PLAN & BILLING"}
                </h2>
                <BrtStickerTag tone="cyan">VISA •••• 4242</BrtStickerTag>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {(
                  [
                    { id: "free", nameZh: "街头免费", nameEn: "STARTER", price: "$0", tone: "paper" as const },
                    { id: "pro", nameZh: "独立 Pro", nameEn: "INDIE PRO", price: "$19", tone: "yellow" as const },
                    { id: "label", nameZh: "厂牌团队", nameEn: "LABEL", price: "$49", tone: "cyan" as const },
                  ] as const
                ).map((item) => {
                  const active = tier === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-pressed={active ? "true" : undefined}
                      onClick={() => setTier(item.id)}
                      style={{
                        backgroundColor: active
                          ? item.tone === "yellow"
                            ? "var(--brt-yellow)"
                            : item.tone === "cyan"
                              ? "var(--brt-cyan)"
                              : "var(--brt-mint)"
                          : "var(--brt-bg)",
                        color: active ? "#111111" : "var(--brt-ink)",
                      }}
                      className="brt-pressable-sm brt-focusable flex cursor-pointer flex-col items-start gap-1 rounded-[4px] p-3.5 text-left"
                    >
                      <div className="flex w-full items-center justify-between">
                        <span
                          style={{ fontFamily: "var(--brt-font-mono)" }}
                          className="text-[11px] font-extrabold uppercase"
                        >
                          {isZh ? item.nameZh : item.nameEn}
                        </span>
                        {active ? <Check size={14} strokeWidth={3} /> : null}
                      </div>
                      <span
                        style={{ fontFamily: "var(--brt-font-mono)" }}
                        className="text-2xl font-extrabold tabular-nums"
                      >
                        {item.price}
                        <span className="text-xs font-bold opacity-75">/mo</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Mechanical Billing Toggles */}
              <div className="grid gap-3 border-t-2 border-[var(--brt-border-ink)] pt-4 sm:grid-cols-2">
                {[
                  {
                    label: isZh ? "成交即时到账提醒" : "Instant Payout Alerts",
                    checked: instantPayout,
                    onChange: setInstantPayout,
                    tone: "mint" as const,
                  },
                  {
                    label: isZh ? "自动开具全球税票" : "Auto VAT Invoices",
                    checked: autoVat,
                    onChange: setAutoVat,
                    tone: "yellow" as const,
                  },
                  {
                    label: isZh ? "公开展示创作者主页" : "Public Creator Wall",
                    checked: publicWall,
                    onChange: setPublicWall,
                    tone: "cyan" as const,
                  },
                  {
                    label: isZh ? "每周独立志周报" : "Weekly Raw Digest",
                    checked: weeklyDigest,
                    onChange: setWeeklyDigest,
                    tone: "mint" as const,
                  },
                ].map((opt) => (
                  <div
                    key={opt.label}
                    className="flex items-center justify-between gap-3 rounded-[4px] border-2 border-[var(--brt-border-ink)] bg-[var(--brt-bg)] px-3.5 py-2.5"
                  >
                    <span className="text-xs font-extrabold">{opt.label}</span>
                    <BrtSwitch
                      checked={opt.checked}
                      onChange={opt.onChange}
                      ariaLabel={opt.label}
                      activeTone={opt.tone}
                    />
                  </div>
                ))}
              </div>
            </BrtCard>

            {/* Stamped Invoice Ledger */}
            <BrtCard tone="surface" shadow="md" className="space-y-4 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3
                  style={{ fontFamily: "var(--brt-font-display)" }}
                  className="flex items-center gap-2 text-base font-extrabold"
                >
                  <BrtIcon icon={Receipt} size="sm" />
                  {isZh ? "历史账单与收据" : "STAMPED INVOICE LEDGER"}
                </h3>
                <span className="flex items-center gap-1 text-xs font-bold text-[var(--brt-ink-muted)]">
                  <Sparkles size={13} />
                  {isZh ? "所有款项已结清" : "ALL SETTLED"}
                </span>
              </div>

              <div className="space-y-2.5">
                {invoices.map((inv) => {
                  const done = downloadedId === inv.id;
                  return (
                    <div
                      key={inv.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-[4px] border-2 border-[var(--brt-border-ink)] bg-[var(--brt-bg)] px-3.5 py-3"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            style={{ fontFamily: "var(--brt-font-mono)" }}
                            className="text-xs font-extrabold"
                          >
                            {inv.id}
                          </span>
                          <BrtStickerTag tone="mint">PAID</BrtStickerTag>
                        </div>
                        <div className="mt-0.5 text-xs font-semibold text-[var(--brt-ink-muted)]">
                          {inv.date} · {isZh ? inv.planZh : inv.planEn}
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span
                          style={{ fontFamily: "var(--brt-font-mono)" }}
                          className="text-sm font-extrabold tabular-nums"
                        >
                          {inv.amount}
                        </span>
                        <BrtButton
                          size="sm"
                          shadowSize="sm"
                          variant={done ? "mint" : "paper"}
                          onClick={() => triggerDownload(inv.id)}
                        >
                          <BrtIcon icon={done ? Check : Download} size="xs" />
                          {done ? (isZh ? "已保存" : "SAVED") : "PDF"}
                        </BrtButton>
                      </div>
                    </div>
                  );
                })}
              </div>
            </BrtCard>
          </div>
        </div>
      </div>
    </div>
  );
}
