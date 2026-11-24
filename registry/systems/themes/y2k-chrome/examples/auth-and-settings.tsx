import {
  BellRing,
  CheckCircle2,
  Disc3,
  KeyRound,
  Lock,
  Radio,
  ShieldCheck,
  Sparkles,
  Truck,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  Y2kBarcodeStrip,
  Y2kButton,
  Y2kChromeFrame,
  Y2kInput,
  Y2kOrbitalSvg,
  Y2kPillBadge,
  Y2kShell,
  Y2kStarburstSvg,
  type Y2kLocale,
  type Y2kMaterial,
} from "../primitives";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Y2kChromeAuthSettingsExample({ locale = "zh" }: { locale?: Y2kLocale }) {
  const isZh = locale === "zh";

  // Label Member Account Sign-In State
  const [email, setEmail] = React.useState<string>("nova2000@chromeaudio.jp");
  const [password, setPassword] = React.useState<string>("CA-VINYL-2000");
  const [tier, setTier] = React.useState<Y2kMaterial>("chrome");
  const [emailError, setEmailError] = React.useState<string | null>(null);
  const [passwordError, setPasswordError] = React.useState<string | null>(null);
  const [formError, setFormError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState<boolean>(false);
  const [verified, setVerified] = React.useState<boolean>(false);

  // Drop Delivery & Audio Archive Preferences
  const [hubCity, setHubCity] = React.useState<"tokyo" | "london" | "shanghai">("tokyo");
  const [quarterlyCap, setQuarterlyCap] = React.useState<number>(3);
  const [dropAlerts, setDropAlerts] = React.useState<boolean>(true);
  const [losslessVault, setLosslessVault] = React.useState<boolean>(true);
  const [holoSleeve, setHoloSleeve] = React.useState<boolean>(true);
  const [calmStage, setCalmStage] = React.useState<boolean>(false);
  const [savedNotice, setSavedNotice] = React.useState<boolean>(false);

  const memberPrefix = (
    email
      .trim()
      .split("@")[0]
      ?.toUpperCase()
      .replace(/[^A-Z0-9-]/g, "") || "MEMBER-00"
  ).slice(0, 12);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const cleanEmail = email.trim();
    const cleanPass = password.trim();
    let hasErr = false;

    if (!EMAIL_RE.test(cleanEmail)) {
      setEmailError(
        isZh
          ? "请输入有效的厂牌会员邮箱（例如 nova2000@chromeaudio.jp）。"
          : "Enter a valid member email (e.g. nova2000@chromeaudio.jp)."
      );
      hasErr = true;
    } else {
      setEmailError(null);
    }

    if (cleanPass.length < 6) {
      setPasswordError(
        isZh
          ? "账户密码至少需要 6 位字符才能解锁限量抽签权限。"
          : "Password must be at least 6 characters to unlock drop access."
      );
      hasErr = true;
    } else {
      setPasswordError(null);
    }

    if (hasErr) {
      setVerified(false);
      setFormError(
        isZh
          ? "会员核验未通过：请修正上方标红字段后重试。"
          : "Sign-in rejected — fix the highlighted fields above and retry."
      );
      return;
    }

    setFormError(null);
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setVerified(true);
    }, 420);
  };

  const TIERS = [
    { id: "chrome" as const, zh: "银碟标准会员", en: "Silver Collector" },
    { id: "holo" as const, zh: "全息黑胶订阅", en: "Holo Vinyl Club" },
    { id: "acid" as const, zh: "创始限量档案", en: "Founder Archive" },
  ];

  const HUBS = [
    { id: "tokyo" as const, zh: "东京涩谷仓", en: "Tokyo Hub" },
    { id: "london" as const, zh: "伦敦东区仓", en: "London Hub" },
    { id: "shanghai" as const, zh: "上海静安仓", en: "Shanghai Hub" },
  ];

  return (
    <Y2kShell className="min-h-[680px]">
      <div className="mx-auto max-w-[1220px] space-y-5 px-3 py-4 sm:px-6 sm:py-6">
        {/* Immersive Label Account Masthead */}
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface)] px-4 py-3 shadow-[var(--y2k-shadow-chrome)]">
          <div className="flex min-w-0 items-center gap-2.5">
            <Y2kOrbitalSvg size={30} />
            <div className="min-w-0">
              <div className="y2k-font-display truncate text-xs font-extrabold tracking-[0.04em] uppercase text-[var(--y2k-ink)] sm:text-sm">
                {isZh
                  ? "CHROME AUDIO // 厂牌会员与发售订阅中心"
                  : "CHROME AUDIO // LABEL MEMBER & DROP ACCOUNT"}
              </div>
              <div className="y2k-font-mono truncate text-[10px] font-semibold uppercase text-[var(--y2k-ink-muted)]">
                {isZh
                  ? "限量压制黑胶 · 编号条码会籍 · 全球直邮偏好"
                  : "NUMBERED VINYL PRESSINGS · MEMBER BARCODE · DISPATCH HUB"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Y2kPillBadge variant={verified ? "acid" : "outline"}>
              <ShieldCheck size={11} />
              <span>
                {verified
                  ? isZh
                    ? "会籍已登录"
                    : "SIGNED IN"
                  : isZh
                    ? "待身份验证"
                    : "SIGN IN REQUIRED"}
              </span>
            </Y2kPillBadge>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Label Member Account Sign-In & Serialized Card (5 cols) */}
          <Y2kChromeFrame
            code="ACCT // MEM"
            title={isZh ? "厂牌会员账户登录与会籍卡" : "Label Member Sign-In & Card"}
            material={tier}
            className="min-w-0 lg:col-span-5"
          >
            <div className="space-y-4">
              {/* Live Serialized Member Pressing Card */}
              <div
                className={[
                  "rounded-xl border border-[var(--y2k-obsidian)] p-4 shadow-md",
                  tier === "holo"
                    ? "y2k-surface-holo text-[var(--y2k-ink-on-chrome)]"
                    : tier === "acid"
                      ? "bg-[var(--y2k-acid)] text-[var(--y2k-ink-on-acid)]"
                      : "y2k-surface-chrome text-[var(--y2k-ink-on-chrome)]",
                ].join(" ")}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="y2k-font-mono rounded bg-[var(--y2k-obsidian)] px-2 py-0.5 text-[10px] font-bold text-[var(--y2k-acid)]">
                    CLUB // {tier.toUpperCase()}
                  </span>
                  <Y2kOrbitalSvg size={28} />
                </div>

                <div className="mt-3 rounded-lg border border-[var(--y2k-obsidian)] bg-[var(--y2k-plate-card-bg)] p-3 text-[var(--y2k-ink-on-chrome)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="y2k-font-display truncate text-sm font-extrabold">
                      {memberPrefix}
                    </span>
                    <span className="y2k-font-mono shrink-0 text-[10px] font-bold text-[var(--y2k-pink-deep)]">
                      {verified ? (isZh ? "会籍已激活" : "ACTIVE") : isZh ? "待验证" : "UNVERIFIED"}
                    </span>
                  </div>
                  <div className="mt-2.5 flex justify-center">
                    <Y2kBarcodeStrip code={`CA-MEM-${memberPrefix}`} compact />
                  </div>
                </div>
              </div>

              {/* Member Auth Form with Real Validation */}
              <form onSubmit={handleSignIn} noValidate className="space-y-3">
                <Y2kInput
                  id="y2k-member-email"
                  type="email"
                  label={isZh ? "会员注册邮箱" : "Member Email"}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setVerified(false);
                    if (emailError) setEmailError(null);
                    if (formError) setFormError(null);
                  }}
                  placeholder="nova2000@chromeaudio.jp"
                  error={emailError}
                />

                <Y2kInput
                  id="y2k-member-pass"
                  type="password"
                  label={isZh ? "账户登录密码" : "Account Password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setVerified(false);
                    if (passwordError) setPasswordError(null);
                    if (formError) setFormError(null);
                  }}
                  placeholder="••••••••"
                  error={passwordError}
                />

                <div className="space-y-1.5">
                  <span className="block text-xs font-bold text-[var(--y2k-ink)]">
                    {isZh ? "订阅会籍等级" : "Membership Plan"}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {TIERS.map((t) => (
                      <Y2kButton
                        key={t.id}
                        size="sm"
                        variant={tier === t.id ? t.id : "ghost"}
                        onClick={() => {
                          setTier(t.id);
                          setSavedNotice(false);
                        }}
                      >
                        <KeyRound size={12} />
                        <span>{isZh ? t.zh : t.en}</span>
                      </Y2kButton>
                    ))}
                  </div>
                </div>

                {formError ? (
                  <div
                    role="alert"
                    className="rounded-lg border border-[var(--y2k-err)] bg-[var(--y2k-err-bg)] px-3 py-2 text-xs font-bold text-[var(--y2k-err)]"
                  >
                    {formError}
                  </div>
                ) : null}

                {verified ? (
                  <div
                    role="status"
                    className="flex items-center gap-2 rounded-lg border border-[var(--y2k-ok)] bg-[var(--y2k-ok-bg)] px-3 py-2 text-xs font-bold text-[var(--y2k-ok)]"
                  >
                    <CheckCircle2 size={14} className="shrink-0" />
                    <span>
                      {isZh
                        ? `欢迎回来 ${email.trim()} · 2000 限量抽签与无损下载已解锁。`
                        : `Signed in as ${email.trim()} — drop raffle & lossless vault unlocked.`}
                    </span>
                  </div>
                ) : null}

                <Y2kButton
                  type="submit"
                  size="lg"
                  variant="acid"
                  loading={submitting}
                  className="w-full"
                >
                  {!submitting ? verified ? <CheckCircle2 size={15} /> : <Lock size={15} /> : null}
                  <span>
                    {submitting
                      ? isZh
                        ? "正在验证厂牌会籍…"
                        : "Verifying Membership…"
                      : verified
                        ? isZh
                          ? "会籍已验证 · 重新核对"
                          : "Verified · Re-Check Account"
                        : isZh
                          ? "登录并激活厂牌会籍"
                          : "Sign In & Activate Pass"}
                  </span>
                </Y2kButton>
              </form>
            </div>
          </Y2kChromeFrame>

          {/* Right: Vinyl Pressing & Delivery Subscription Preferences (7 cols) */}
          <Y2kChromeFrame
            code="PREF // DROP"
            title={isZh ? "实体发售直邮与听音订阅偏好" : "Vinyl Dispatch & Drop Preferences"}
            material="chrome"
            headerRight={
              <Y2kButton size="sm" variant="pink" onClick={() => setSavedNotice(true)}>
                <Sparkles size={12} />
                <span>
                  {savedNotice ? (isZh ? "偏好已保存" : "Saved") : isZh ? "保存偏好" : "Save Prefs"}
                </span>
              </Y2kButton>
            }
            className="min-w-0 lg:col-span-7"
          >
            <div className="space-y-4">
              {/* Active Dispatch Summary Plaque */}
              <div className="y2k-surface-chrome rounded-xl border border-[var(--y2k-obsidian)] p-4 text-[var(--y2k-ink-on-chrome)]">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[var(--y2k-obsidian)] bg-[var(--y2k-plate-card-bg)] p-3">
                  <div className="min-w-0">
                    <div className="y2k-font-mono text-[10px] font-bold tracking-[0.1em] uppercase text-[var(--y2k-pink-deep)]">
                      {isZh
                        ? `直邮仓储：${HUBS.find((h) => h.id === hubCity)?.zh} · 每季 ${quarterlyCap} 张`
                        : `DISPATCH HUB: ${HUBS.find((h) => h.id === hubCity)?.en.toUpperCase()} · ${quarterlyCap}/QTR`}
                    </div>
                    <div className="y2k-font-display mt-0.5 text-sm font-extrabold text-[var(--y2k-ink-on-chrome)]">
                      {isZh
                        ? `防伪全息封套${holoSleeve ? "已选" : "关闭"} · 发售提醒${dropAlerts ? "开启" : "静音"}`
                        : `Holo Pressing Sleeve ${holoSleeve ? "Included" : "Off"} · Drop Alerts ${dropAlerts ? "On" : "Muted"}`}
                    </div>
                  </div>
                  <Y2kStarburstSvg size={28} variant={holoSleeve ? "acid" : "chrome"} />
                </div>
              </div>

              {/* Dispatch Hub & Quarterly Pressing Quota */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="min-w-0 space-y-2 rounded-xl border border-[var(--y2k-border)] bg-[var(--y2k-surface)] p-3.5 text-xs">
                  <div className="inline-flex items-center gap-1.5 font-bold text-[var(--y2k-ink)]">
                    <Truck size={13} />
                    <span>{isZh ? "优先发货仓储节点" : "Preferred Dispatch Hub"}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {HUBS.map((h) => (
                      <Y2kButton
                        key={h.id}
                        size="sm"
                        variant={hubCity === h.id ? "chrome" : "ghost"}
                        onClick={() => {
                          setHubCity(h.id);
                          setSavedNotice(false);
                        }}
                      >
                        <span>{isZh ? h.zh : h.en}</span>
                      </Y2kButton>
                    ))}
                  </div>
                </div>

                <div className="min-w-0 space-y-2 rounded-xl border border-[var(--y2k-border)] bg-[var(--y2k-surface)] p-3.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="y2k-quarterly-cap"
                      className="inline-flex items-center gap-1.5 font-bold text-[var(--y2k-ink)]"
                    >
                      <Disc3 size={13} />
                      <span>{isZh ? "每季自动留货上限" : "Quarterly Hold Quota"}</span>
                    </label>
                    <span className="y2k-font-mono font-bold text-[var(--y2k-acid-ink)]">
                      {quarterlyCap} {isZh ? "张" : "LPs"}
                    </span>
                  </div>
                  <input
                    id="y2k-quarterly-cap"
                    type="range"
                    min={1}
                    max={6}
                    value={quarterlyCap}
                    onChange={(e) => {
                      setQuarterlyCap(Number(e.target.value));
                      setSavedNotice(false);
                    }}
                    style={{ accentColor: "var(--y2k-pink-deep)" }}
                    className="w-full cursor-pointer"
                  />
                  <div className="y2k-font-mono text-[10px] text-[var(--y2k-ink-muted)]">
                    {isZh
                      ? "按每季限量压制批次自动为会籍预留首版编号"
                      : "Reserves numbered first-pressing stock each quarter"}
                  </div>
                </div>
              </div>

              {/* Subscription & Playback Toggle Rows */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--y2k-border)] bg-[var(--y2k-surface)] p-3.5">
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-extrabold text-[var(--y2k-ink)]">
                      {isZh ? "新批次开售前 15 分钟抢先提醒" : "15-Minute Early Drop Reminder"}
                    </div>
                    <p className="mt-0.5 text-[11px] text-[var(--y2k-ink-secondary)]">
                      {isZh
                        ? "在限量 MiniDisc 与 180g 黑胶抽签窗口开启前向注册邮箱推送专属通道。"
                        : "Emails a direct priority raffle link 15 minutes before numbered drops open."}
                    </p>
                  </div>
                  <Y2kButton
                    size="sm"
                    variant={dropAlerts ? "acid" : "ghost"}
                    onClick={() => {
                      setDropAlerts((v) => !v);
                      setSavedNotice(false);
                    }}
                  >
                    <BellRing size={13} />
                    <span>{dropAlerts ? (isZh ? "已开启" : "ON") : isZh ? "已静音" : "MUTED"}</span>
                  </Y2kButton>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--y2k-border)] bg-[var(--y2k-surface)] p-3.5">
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-extrabold text-[var(--y2k-ink)]">
                      {isZh ? "随单附赠 24-bit WAV 无损母带直链" : "Auto-Unlock 24-Bit WAV Masters"}
                    </div>
                    <p className="mt-0.5 text-[11px] text-[var(--y2k-ink-secondary)]">
                      {isZh
                        ? "实体黑胶发货同时，自动把无损分轨与 DJ 扩展混音同步到会员曲库。"
                        : "Syncs lossless digital stems and club extended mixes as soon as vinyl ships."}
                    </p>
                  </div>
                  <Y2kButton
                    size="sm"
                    variant={losslessVault ? "chrome" : "ghost"}
                    onClick={() => {
                      setLosslessVault((v) => !v);
                      setSavedNotice(false);
                    }}
                  >
                    <Radio size={13} />
                    <span>
                      {losslessVault
                        ? isZh
                          ? "自动同步"
                          : "SYNCED"
                        : isZh
                          ? "仅实体"
                          : "PHYSICAL"}
                    </span>
                  </Y2kButton>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--y2k-border)] bg-[var(--y2k-surface)] p-3.5">
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-extrabold text-[var(--y2k-ink)]">
                      {isZh
                        ? "全息激光防伪外封 + 柔和视觉保护"
                        : "Holo Collector Sleeve & Calm Motion"}
                    </div>
                    <p className="mt-0.5 text-[11px] text-[var(--y2k-ink-secondary)]">
                      {isZh
                        ? "出库加装防静电内袋与全息封印；勾选静谧模式可暂停现场频闪与滚条动画。"
                        : "Adds anti-static inner sleeves and lets you pause continuous ticker & disc animation."}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <Y2kButton
                      size="sm"
                      variant={holoSleeve ? "holo" : "ghost"}
                      onClick={() => {
                        setHoloSleeve((v) => !v);
                        setSavedNotice(false);
                      }}
                    >
                      <ShieldCheck size={13} />
                      <span>
                        {holoSleeve
                          ? isZh
                            ? "全息封印"
                            : "HOLO SEAL"
                          : isZh
                            ? "标准封套"
                            : "STANDARD"}
                      </span>
                    </Y2kButton>
                    <Y2kButton
                      size="sm"
                      variant={calmStage ? "pink" : "ghost"}
                      onClick={() => {
                        setCalmStage((v) => !v);
                        setSavedNotice(false);
                      }}
                    >
                      <Zap size={13} />
                      <span>
                        {calmStage
                          ? isZh
                            ? "静谧浏览"
                            : "CALM ON"
                          : isZh
                            ? "标准动效"
                            : "MOTION ON"}
                      </span>
                    </Y2kButton>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Y2kPillBadge variant="outline">HUB: {hubCity.toUpperCase()}</Y2kPillBadge>
                <Y2kPillBadge variant="outline">QUOTA: {quarterlyCap}/QTR</Y2kPillBadge>
                <Y2kPillBadge variant={savedNotice ? "acid" : "chrome"}>
                  {savedNotice
                    ? isZh
                      ? "订阅配置已同步"
                      : "PREFS SYNCED"
                    : isZh
                      ? "实时生效"
                      : "READY"}
                </Y2kPillBadge>
              </div>
            </div>
          </Y2kChromeFrame>
        </div>
      </div>
    </Y2kShell>
  );
}
