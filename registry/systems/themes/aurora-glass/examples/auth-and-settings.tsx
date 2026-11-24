import {
  Bell,
  CheckCircle2,
  CloudMoon,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  AurButton,
  AurCrestMark,
  AurField,
  AurGlassPanel,
  AurIcon,
  AurLuminousBadge,
  AurSegmented,
  AurShell,
  AurSwitch,
  type AurLocale,
} from "../primitives";

export default function AuroraGlassAuthSettingsExample({ locale = "zh" }: { locale?: AurLocale }) {
  const isZh = locale === "zh";

  const [authTab, setAuthTab] = React.useState<"passkey" | "email">("email");
  const [email, setEmail] = React.useState<string>("lin.nord@solis-obs.org");
  const [passcode, setPasscode] = React.useState<string>("polar-watch-69");
  const [emailError, setEmailError] = React.useState<string | null>(null);
  const [passError, setPassError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState<boolean>(false);
  const [signedIn, setSignedIn] = React.useState<boolean>(false);

  // Night-Watch Alert & Comfort Preferences
  const [kpThreshold, setKpThreshold] = React.useState<"4" | "5" | "6">("5");
  const [cloudCeiling, setCloudCeiling] = React.useState<number>(30);
  const [highFrost, setHighFrost] = React.useState<boolean>(false);
  const [pauseDrift, setPauseDrift] = React.useState<boolean>(false);
  const [quietHours, setQuietHours] = React.useState<boolean>(true);
  const [smsBackup, setSmsBackup] = React.useState<boolean>(true);
  const [savedNotice, setSavedNotice] = React.useState<boolean>(false);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    let hasErr = false;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setEmailError(
        isZh
          ? "请输入有效的观测员邮箱地址（例如 name@solis-obs.org）。"
          : "Enter a valid observer email address (e.g. name@solis-obs.org)."
      );
      hasErr = true;
    } else {
      setEmailError(null);
    }

    if (authTab === "email" && passcode.trim().length < 6) {
      setPassError(
        isZh ? "访问口令至少需要 6 个字符。" : "Password must be at least 6 characters long."
      );
      hasErr = true;
    } else {
      setPassError(null);
    }

    if (hasErr) {
      setSignedIn(false);
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSignedIn(true);
    }, 480);
  };

  const triggerDemoError = () => {
    setAuthTab("email");
    setEmail("invalid-email");
    setPasscode("123");
    setSignedIn(false);
    setEmailError(
      isZh
        ? "请输入有效的观测员邮箱地址（例如 name@solis-obs.org）。"
        : "Enter a valid observer email address (e.g. name@solis-obs.org)."
    );
    setPassError(
      isZh ? "访问口令至少需要 6 个字符。" : "Password must be at least 6 characters long."
    );
  };

  return (
    <AurShell mood="dawn" paused={pauseDrift} className="min-h-[700px]">
      <div className="mx-auto max-w-[1220px] space-y-5 px-4 py-5 sm:px-6 sm:py-6">
        {/* Clean Header */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="aur-glass-elevated inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl text-[var(--aur-rose-ink)]">
              <AurCrestMark className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h1 className="aur-font-display truncate text-lg font-bold text-[var(--aur-ink)] sm:text-2xl">
                {isZh ? "观星员账户与夜间预警设置" : "Observer Account & Storm Alert Preferences"}
              </h1>
              <p className="text-xs text-[var(--aur-ink-secondary)]">
                {isZh
                  ? "管理观测站同步会话、Kp 地磁唤醒阈值与云量过滤条件。"
                  : "Manage your observatory sync session, Kp storm triggers, and clear-sky alert filters."}
              </p>
            </div>
          </div>

          <AurLuminousBadge tone={signedIn ? "teal" : "rose"}>
            <AurIcon icon={ShieldCheck} size="xs" />
            <span>
              {signedIn
                ? isZh
                  ? "观测会话已同步"
                  : "Session Synced"
                : isZh
                  ? "待验证会话"
                  : "Verification Ready"}
            </span>
          </AurLuminousBadge>
        </header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Observer Sign-In Card (5 cols) */}
          <AurGlassPanel
            tier="elevated"
            prism
            highFrost={highFrost}
            className="min-w-0 space-y-4 p-5 sm:p-6 lg:col-span-5"
          >
            <div className="space-y-2 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[var(--aur-border-strong)] bg-[var(--aur-glass-subtle)] text-[var(--aur-accent-ink)]">
                <AurIcon icon={Sparkles} size="md" />
              </div>
              <h2 className="aur-font-display text-lg font-bold text-[var(--aur-ink)]">
                {isZh ? "登录 Solis 极境星穹台" : "Sign In to Solis Observatory"}
              </h2>
              <p className="text-xs text-[var(--aur-ink-secondary)]">
                {isZh
                  ? "跨设备同步收藏观测站、极光提醒阈值与拍摄日志。"
                  : "Sync saved Arctic stations, storm alerts, and exposure logs across devices."}
              </p>
            </div>

            <div className="flex justify-center">
              <AurSegmented
                value={authTab}
                onChange={(next) => {
                  setAuthTab(next);
                  setEmailError(null);
                  setPassError(null);
                  setSignedIn(false);
                }}
                ariaLabel={isZh ? "登录方式" : "Sign-in method"}
                options={[
                  { value: "email", label: isZh ? "邮箱口令" : "Email & Password" },
                  { value: "passkey", label: isZh ? "设备通行密钥" : "Device Passkey" },
                ]}
              />
            </div>

            <form onSubmit={handleSignIn} noValidate className="space-y-3.5">
              <AurField
                id="aur-email"
                type="email"
                label={isZh ? "观测员邮箱" : "Observer Email"}
                value={email}
                error={emailError}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError(null);
                  setSignedIn(false);
                }}
              />

              {authTab === "email" ? (
                <AurField
                  id="aur-pass"
                  type="password"
                  label={isZh ? "访问口令" : "Password"}
                  value={passcode}
                  error={passError}
                  onChange={(e) => {
                    setPasscode(e.target.value);
                    if (passError) setPassError(null);
                    setSignedIn(false);
                  }}
                />
              ) : (
                <AurGlassPanel
                  tier="subtle"
                  className="p-3.5 text-xs text-[var(--aur-ink-secondary)]"
                >
                  <div className="inline-flex items-center gap-1.5 font-semibold text-[var(--aur-teal-ink)]">
                    <AurIcon icon={Lock} size="xs" />
                    <span>{isZh ? "本机生物识别密钥已就绪" : "Hardware Passkey Ready"}</span>
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed">
                    {isZh
                      ? "使用 Face ID 或安全密钥完成端到端加密签名，无需输入明文密码。"
                      : "Authenticate with Face ID or a hardware security key without storing plaintext passwords."}
                  </p>
                </AurGlassPanel>
              )}

              {signedIn ? (
                <div
                  role="status"
                  style={{
                    backgroundColor: "var(--aur-ok-soft)",
                    borderColor: "var(--aur-ok)",
                    color: "var(--aur-ok)",
                  }}
                  className="flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold"
                >
                  <AurIcon icon={CheckCircle2} size="sm" />
                  <span>
                    {isZh ? `欢迎回来，已同步 ${email}` : `Welcome back — synced ${email}`}
                  </span>
                </div>
              ) : null}

              <AurButton
                type="submit"
                size="lg"
                variant="aurora"
                loading={submitting}
                className="w-full"
              >
                {!submitting ? (
                  <AurIcon icon={authTab === "passkey" ? KeyRound : Mail} size="sm" />
                ) : null}
                <span>
                  {submitting
                    ? isZh
                      ? "正在核验身份…"
                      : "Verifying session…"
                    : authTab === "passkey"
                      ? isZh
                        ? "使用通行密钥登录"
                        : "Continue with Passkey"
                      : isZh
                        ? "安全登录观测台"
                        : "Sign In to Observatory"}
                </span>
              </AurButton>

              <div className="flex items-center justify-between pt-1 text-[11px]">
                <span className="text-[var(--aur-ink-muted)]">
                  {isZh ? "演示表单校验反馈：" : "Preview validation:"}
                </span>
                <button
                  type="button"
                  onClick={triggerDemoError}
                  className="cursor-pointer font-semibold text-[var(--aur-accent-ink)] underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aur-accent-ink)]"
                >
                  {isZh ? "模拟输入错误" : "Simulate invalid input"}
                </button>
              </div>
            </form>
          </AurGlassPanel>

          {/* Right: Night-Watch Storm Alerts & Comfort Settings (7 cols) */}
          <AurGlassPanel
            tier="base"
            highFrost={highFrost}
            className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--aur-border)] pb-3.5">
              <div className="inline-flex items-center gap-2">
                <AurIcon icon={Bell} size="sm" className="text-[var(--aur-teal-ink)]" />
                <h2 className="aur-font-display text-sm font-bold text-[var(--aur-ink)]">
                  {isZh
                    ? "极光爆发预警与夜间观星偏好"
                    : "Storm Alert Triggers & Night-Watch Comfort"}
                </h2>
              </div>
              <AurLuminousBadge tone="teal">
                {`KP >= ${kpThreshold} · CLOUD <= ${cloudCeiling}%`}
              </AurLuminousBadge>
            </div>

            {/* Kp Alert Threshold Picker */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[var(--aur-ink)]">
                  {isZh ? "最低地磁推送等级（Kp 阈值）" : "Minimum Storm Alert Threshold (Kp)"}
                </span>
                <span className="aur-font-mono font-semibold text-[var(--aur-accent-ink)]">
                  Kp {kpThreshold}.0+
                </span>
              </div>
              <AurSegmented
                value={kpThreshold}
                onChange={(v) => {
                  setKpThreshold(v);
                  setSavedNotice(false);
                }}
                ariaLabel={isZh ? "地磁推送阈值" : "Storm Kp threshold"}
                options={[
                  { value: "4", label: isZh ? "Kp 4 · 轻度活跃" : "Kp 4 · Moderate" },
                  { value: "5", label: isZh ? "Kp 5 · G1 磁暴" : "Kp 5 · G1 Storm" },
                  { value: "6", label: isZh ? "Kp 6 · G2 强爆" : "Kp 6 · G2 Major" },
                ]}
              />
            </div>

            {/* Cloud Ceiling Slider */}
            <div className="space-y-2 rounded-2xl border border-[var(--aur-border)] bg-[var(--aur-glass-well)] p-4">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--aur-ink)]">
                  <AurIcon icon={CloudMoon} size="xs" className="text-[var(--aur-teal-ink)]" />
                  <label htmlFor="aur-cloud-ceiling">
                    {isZh
                      ? "晴空云量上限（高于此值自动静默）"
                      : "Cloud-Cover Ceiling (Suppress Above)"}
                  </label>
                </span>
                <span className="aur-font-mono font-semibold text-[var(--aur-teal-ink)]">
                  {cloudCeiling}%
                </span>
              </div>
              <input
                id="aur-cloud-ceiling"
                type="range"
                min={10}
                max={65}
                step={5}
                value={cloudCeiling}
                onChange={(e) => {
                  setCloudCeiling(Number(e.target.value));
                  setSavedNotice(false);
                }}
                style={{ accentColor: "var(--aur-teal)" }}
                className="w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--aur-accent-ink)]"
              />
              <p className="text-[11px] text-[var(--aur-ink-muted)]">
                {isZh
                  ? "仅当观测站上空云量低于设定上限且地磁达标时才触发夜半唤醒。"
                  : "Alerts fire only when overhead cloud cover stays below your ceiling during an active substorm."}
              </p>
            </div>

            {/* Comfort & Channel Switches */}
            <div className="divide-y divide-[var(--aur-border)] rounded-2xl border border-[var(--aur-border)] bg-[var(--aur-glass-subtle)] px-4 py-2">
              <div className="py-2">
                <AurSwitch
                  checked={quietHours}
                  onChange={(v) => {
                    setQuietHours(v);
                    setSavedNotice(false);
                  }}
                  label={isZh ? "仅在当地天文暮光后推送" : "Astronomical Darkness Only"}
                  description={
                    isZh
                      ? "日落至日出之间开启预警，白天自动进入静默归档。"
                      : "Suppresses notifications until local astronomical twilight begins."
                  }
                />
              </div>
              <div className="py-2">
                <AurSwitch
                  checked={smsBackup}
                  onChange={(v) => {
                    setSmsBackup(v);
                    setSavedNotice(false);
                  }}
                  label={isZh ? "偏远峡湾低信号短信备份" : "Low-Signal SMS Fallback"}
                  description={
                    isZh
                      ? "在北极圈弱蜂窝信号路段改用轻量短信送达亚暴通知。"
                      : "Falls back to compact SMS alerts along remote fjord corridors."
                  }
                />
              </div>
              <div className="py-2">
                <AurSwitch
                  checked={highFrost}
                  onChange={(v) => {
                    setHighFrost(v);
                    setSavedNotice(false);
                  }}
                  label={isZh ? "高不透明度夜间阅读面板" : "High-Opacity Night Reading Surfaces"}
                  description={
                    isZh
                      ? "在雪地强反光或户外戴手套场景下进一步提高面板遮罩密度。"
                      : "Increases panel opacity for clearer outdoor viewing over bright snow glare."
                  }
                />
              </div>
              <div className="py-2">
                <AurSwitch
                  checked={pauseDrift}
                  onChange={(v) => {
                    setPauseDrift(v);
                    setSavedNotice(false);
                  }}
                  label={isZh ? "减弱背景极光缓慢流动" : "Pause Ambient Sky Motion"}
                  description={
                    isZh
                      ? "为偏好静态界面的观测员冻结背景光带漂移并降低能耗。"
                      : "Freezes ambient background sky movement for stationary comfort and battery saving."
                  }
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              {savedNotice ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--aur-ok)]">
                  <AurIcon icon={CheckCircle2} size="xs" />
                  <span>{isZh ? "预警规则已同步至观测站" : "Alert preferences synced"}</span>
                </span>
              ) : (
                <span className="text-xs text-[var(--aur-ink-muted)]">
                  {isZh
                    ? "修改即时生效，点击可写入云端配置。"
                    : "Changes preview live — save to sync across stations."}
                </span>
              )}
              <AurButton size="md" variant="aurora" onClick={() => setSavedNotice(true)}>
                <span>{isZh ? "保存预警偏好" : "Save Alert Rules"}</span>
              </AurButton>
            </div>
          </AurGlassPanel>
        </div>
      </div>
    </AurShell>
  );
}
