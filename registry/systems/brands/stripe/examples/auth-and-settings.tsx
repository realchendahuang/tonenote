import {
  AlertTriangle,
  CheckCircle2,
  Fingerprint,
  KeyRound,
  Lock,
  ShieldCheck,
  Sliders,
  XCircle,
} from "lucide-react";
import * as React from "react";
import {
  MeridianMark,
  StripeBadge,
  StripeButton,
  StripeElevationCard,
  StripeIcon,
  StripeInput,
  StripeMeshHeroBackdrop,
  StripeSwitch,
} from "../primitives";

export default function StripeAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  // Radar Risk Engine state
  const [blockThreshold, setBlockThreshold] = React.useState(72);
  const [reviewThreshold, setReviewThreshold] = React.useState(45);
  const [blockCvcMismatch, setBlockCvcMismatch] = React.useState(true);
  const [enforce3dsHighVal, setEnforce3dsHighVal] = React.useState(true);
  const [velocityGuard, setVelocityGuard] = React.useState(true);

  // Simulated transaction inspector
  const [simScore, setSimScore] = React.useState(54);
  const [simAmount, setSimAmount] = React.useState(680);

  // Auth panel state with full validation & loading feedback
  const [authEmail, setAuthEmail] = React.useState("ops-lead@kestrel-ai.io");
  const [authPassword, setAuthPassword] = React.useState("meridian-live-key");
  const [authStep, setAuthStep] = React.useState<"credentials" | "2fa" | "verified">("credentials");
  const [otp, setOtp] = React.useState("482910");
  const [authSubmitted, setAuthSubmitted] = React.useState(false);
  const [authLoading, setAuthLoading] = React.useState<"2fa" | "passkey" | "verify" | null>(null);
  const [authError, setAuthError] = React.useState<string | null>(null);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(authEmail.trim());
  const passwordValid = authPassword.length >= 8;
  const otpValid = /^\d{6}$/.test(otp.trim());

  const proceedTo2fa = () => {
    setAuthSubmitted(true);
    if (!emailValid || !passwordValid) {
      setAuthError(
        isZh
          ? "请输入有效的商户工作邮箱及至少 8 位账户密码。"
          : "Provide a valid merchant email and a password of at least 8 characters."
      );
      return;
    }
    setAuthError(null);
    setAuthLoading("2fa");
    window.setTimeout(() => {
      setAuthLoading(null);
      setAuthStep("2fa");
    }, 400);
  };

  const signInWithPasskey = () => {
    setAuthSubmitted(true);
    if (!emailValid) {
      setAuthError(
        isZh
          ? "请先输入有效的商户工作邮箱后再发起 Passkey 认证。"
          : "Enter a valid work email before starting Passkey verification."
      );
      return;
    }
    setAuthError(null);
    setAuthLoading("passkey");
    window.setTimeout(() => {
      setAuthLoading(null);
      setAuthStep("verified");
    }, 450);
  };

  const verifyOtp = () => {
    if (!otpValid) {
      setAuthError(
        isZh
          ? "请输入完整的 6 位数字动态验证码。"
          : "Enter a valid 6-digit numeric verification code."
      );
      return;
    }
    setAuthError(null);
    setAuthLoading("verify");
    window.setTimeout(() => {
      setAuthLoading(null);
      setAuthStep("verified");
    }, 400);
  };

  const verdict: "allow" | "review" | "block" =
    simScore >= blockThreshold
      ? "block"
      : simScore >= reviewThreshold || (enforce3dsHighVal && simAmount > 500)
        ? "review"
        : "allow";

  return (
    <div
      style={{
        backgroundColor: "var(--str-bg-canvas)",
        color: "var(--str-ink)",
        fontFamily: "var(--str-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-12">
        {/* LEFT: RADAR RISK & FRAUD RULES ENGINE */}
        <div className="min-w-0 space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.06em] text-[var(--str-accent-ink)]">
                <StripeIcon icon={ShieldCheck} size="xs" />
                <span>{isZh ? "Meridian Radar 风控引擎" : "Meridian Radar Risk Engine"}</span>
              </div>
              <h1
                style={{ fontFamily: "var(--str-font-display)", color: "var(--str-ink-strong)" }}
                className="mt-1 text-xl font-extrabold tracking-[-0.025em]"
              >
                {isZh ? "反欺诈规则与实时评分阈值" : "Fraud Rules & Live Risk Thresholds"}
              </h1>
            </div>
            <StripeBadge tone="succeeded" dot pulse>
              {isZh ? "规则热更新已启用" : "Live Rule Hot-Reload"}
            </StripeBadge>
          </div>

          <StripeElevationCard level="sm" className="space-y-5 p-5">
            {/* Risk Threshold Sliders */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--str-ink-strong)]">
                <StripeIcon icon={Sliders} size="xs" className="text-[var(--str-accent)]" />
                <span>{isZh ? "风险分值动作区间 (0–100)" : "Risk Score Action Bands (0–100)"}</span>
              </div>

              {/* Visual Risk Spectrum Bar */}
              <div className="space-y-1.5">
                <div className="relative h-3 w-full overflow-hidden rounded-full bg-[var(--str-bg-subtle)]">
                  <div
                    style={{ width: `${reviewThreshold}%`, backgroundColor: "var(--str-green)" }}
                    className="absolute inset-y-0 left-0 transition-all duration-150"
                  />
                  <div
                    style={{
                      left: `${reviewThreshold}%`,
                      width: `${Math.max(0, blockThreshold - reviewThreshold)}%`,
                      backgroundColor: "var(--str-amber)",
                    }}
                    className="absolute inset-y-0 transition-all duration-150"
                  />
                  <div
                    style={{
                      left: `${blockThreshold}%`,
                      width: `${Math.max(0, 100 - blockThreshold)}%`,
                      backgroundColor: "var(--str-red)",
                    }}
                    className="absolute inset-y-0 transition-all duration-150"
                  />
                  {/* Simulated Transaction Pin */}
                  <div
                    style={{ left: `calc(${simScore}% - 3px)` }}
                    className="absolute top-0 bottom-0 w-1.5 rounded-full bg-[var(--str-slider-pin-bg)] shadow ring-2 ring-[var(--str-slider-pin-ring)]"
                  />
                </div>
                <div className="str-tabular flex justify-between text-[11px] font-semibold">
                  <span className="text-[var(--str-green-ink)]">
                    0–{reviewThreshold - 1} {isZh ? "放行" : "Allow"}
                  </span>
                  <span className="text-[var(--str-amber-ink)]">
                    {reviewThreshold}–{blockThreshold - 1} {isZh ? "复核 / 3DS2" : "Review / 3DS2"}
                  </span>
                  <span className="text-[var(--str-red-ink)]">
                    {blockThreshold}–100 {isZh ? "拦截" : "Block"}
                  </span>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1.5 text-xs">
                  <div className="str-tabular flex justify-between font-semibold">
                    <span className="text-[var(--str-ink-secondary)]">
                      {isZh ? "人工复核线" : "Review threshold"}
                    </span>
                    <span className="text-[var(--str-amber-ink)]">≥ {reviewThreshold}</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={blockThreshold - 5}
                    value={reviewThreshold}
                    onChange={(e) => setReviewThreshold(Number(e.target.value))}
                    className="str-focus w-full accent-[var(--str-accent)]"
                  />
                </label>

                <label className="space-y-1.5 text-xs">
                  <div className="str-tabular flex justify-between font-semibold">
                    <span className="text-[var(--str-ink-secondary)]">
                      {isZh ? "自动拦截线" : "Auto-block threshold"}
                    </span>
                    <span className="text-[var(--str-red-ink)]">≥ {blockThreshold}</span>
                  </div>
                  <input
                    type="range"
                    min={reviewThreshold + 5}
                    max={95}
                    value={blockThreshold}
                    onChange={(e) => setBlockThreshold(Number(e.target.value))}
                    className="str-focus w-full accent-[var(--str-accent)]"
                  />
                </label>
              </div>
            </div>

            {/* Guardrail Rule Toggles */}
            <div className="space-y-3 border-t border-[var(--str-border)] pt-4">
              {[
                {
                  code: "block_if_cvc_fails",
                  title: isZh ? "CVC 安全码不匹配时直接拒绝" : "Block if CVC verification fails",
                  checked: blockCvcMismatch,
                  onChange: setBlockCvcMismatch,
                },
                {
                  code: "request_3ds_if_amount > 500",
                  title: isZh
                    ? "单笔超过 $500 强制拉起 3DS2 挑战"
                    : "Require 3DS2 authentication above $500",
                  checked: enforce3dsHighVal,
                  onChange: setEnforce3dsHighVal,
                },
                {
                  code: "block_if_velocity_1h > 5",
                  title: isZh
                    ? "同卡 1 小时高频试探超过 5 次自动阻断"
                    : "Velocity guard (> 5 card attempts / hr)",
                  checked: velocityGuard,
                  onChange: setVelocityGuard,
                },
              ].map((rule) => (
                <div
                  key={rule.code}
                  style={{
                    backgroundColor: "var(--str-bg-canvas)",
                    borderColor: "var(--str-border)",
                  }}
                  className="flex items-center justify-between gap-3 rounded-[9px] border px-3.5 py-2.5"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[var(--str-ink-strong)]">
                      {rule.title}
                    </div>
                    <code
                      style={{ fontFamily: "var(--str-font-mono)" }}
                      className="text-[11px] text-[var(--str-ink-muted)]"
                    >
                      {rule.code}
                    </code>
                  </div>
                  <StripeSwitch
                    checked={rule.checked}
                    onChange={rule.onChange}
                    ariaLabel={rule.code}
                  />
                </div>
              ))}
            </div>

            {/* Interactive Transaction Verdict Simulator */}
            <div
              style={{
                backgroundColor:
                  verdict === "allow"
                    ? "var(--str-green-soft)"
                    : verdict === "review"
                      ? "var(--str-amber-soft)"
                      : "var(--str-red-soft)",
                borderColor: "var(--str-border)",
              }}
              className="space-y-3 rounded-[10px] border p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--str-ink-strong)]">
                  {verdict === "allow" ? (
                    <CheckCircle2 size={16} className="text-[var(--str-green)]" />
                  ) : verdict === "review" ? (
                    <AlertTriangle size={16} className="text-[var(--str-amber)]" />
                  ) : (
                    <XCircle size={16} className="text-[var(--str-red)]" />
                  )}
                  <span>
                    {verdict === "allow"
                      ? isZh
                        ? "模拟决策：自动放行 (Allow)"
                        : "Simulated Verdict: Allow"
                      : verdict === "review"
                        ? isZh
                          ? "模拟决策：拉起 3DS2 / 人工复核 (Review)"
                          : "Simulated Verdict: 3DS2 / Review"
                        : isZh
                          ? "模拟决策：即时拦截 (Block)"
                          : "Simulated Verdict: Block"}
                  </span>
                </div>
                <span className="str-tabular font-mono text-xs font-bold text-[var(--str-ink-strong)]">
                  score={simScore} · ${simAmount}
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="text-[11px] font-medium text-[var(--str-ink-secondary)]">
                  {isZh ? "测试风险分值" : "Test risk score"}: {simScore}
                  <input
                    type="range"
                    min={1}
                    max={99}
                    value={simScore}
                    onChange={(e) => setSimScore(Number(e.target.value))}
                    className="str-focus mt-1 w-full accent-[var(--str-accent)]"
                  />
                </label>
                <label className="text-[11px] font-medium text-[var(--str-ink-secondary)]">
                  {isZh ? "测试交易金额" : "Test amount"}: ${simAmount}
                  <input
                    type="range"
                    min={50}
                    max={2500}
                    step={50}
                    value={simAmount}
                    onChange={(e) => setSimAmount(Number(e.target.value))}
                    className="str-focus mt-1 w-full accent-[var(--str-accent)]"
                  />
                </label>
              </div>
            </div>
          </StripeElevationCard>
        </div>

        {/* RIGHT: ELEVATED MERCHANT PAYMENT AUTH CARD */}
        <div className="min-w-0 lg:col-span-5">
          <div className="relative overflow-hidden rounded-[16px] border border-[var(--str-border)] bg-[var(--str-bg-card)] shadow-[var(--str-shadow-lg)]">
            <div className="relative h-24 overflow-hidden">
              <StripeMeshHeroBackdrop diagonal={false} />
              <div className="relative z-10 flex h-full items-center justify-between px-6">
                <div className="flex items-center gap-2 text-[var(--str-on-color)]">
                  <MeridianMark className="h-6 w-6" />
                  <span
                    style={{ fontFamily: "var(--str-font-display)" }}
                    className="text-base font-extrabold tracking-[-0.02em]"
                  >
                    meridian
                  </span>
                </div>
                <span className="rounded-full bg-[var(--str-hero-pill-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--str-on-color)] backdrop-blur-sm">
                  SSO · FIDO2
                </span>
              </div>
            </div>

            <div className="space-y-4 p-6">
              <div>
                <h2
                  style={{ fontFamily: "var(--str-font-display)", color: "var(--str-ink-strong)" }}
                  className="text-lg font-extrabold tracking-[-0.02em]"
                >
                  {authStep === "credentials"
                    ? isZh
                      ? "登录商户清算控制台"
                      : "Sign in to Merchant Dashboard"
                    : authStep === "2fa"
                      ? isZh
                        ? "两步验证 (2FA / 通行密钥)"
                        : "Two-step verification"
                      : isZh
                        ? "会话已安全认证"
                        : "Session authenticated"}
                </h2>
                <p className="mt-1 text-xs text-[var(--str-ink-secondary)]">
                  {authStep === "credentials"
                    ? isZh
                      ? "所有生产资金操作均受硬件通行密钥与审计日志保护。"
                      : "Production payout operations are protected by passkeys and immutable audit trails."
                    : authStep === "2fa"
                      ? isZh
                        ? "请输入身份验证器 6 位动态口令，或轻触硬件密钥。"
                        : "Enter the 6-digit authenticator code or verify with a hardware passkey."
                      : isZh
                        ? "已授予 Live Mode 只读与 Radar 规则发布权限。"
                        : "Granted Live Mode & Radar rule deployment permissions."}
                </p>
              </div>

              {authError ? (
                <div
                  role="alert"
                  style={{
                    backgroundColor: "var(--str-red-soft)",
                    borderColor: "var(--str-red)",
                    color: "var(--str-red-ink)",
                  }}
                  className="str-panel-enter rounded-[8px] border px-3 py-2 text-xs font-medium"
                >
                  {authError}
                </div>
              ) : null}

              {authStep === "credentials" ? (
                <form
                  noValidate
                  onSubmit={(e) => {
                    e.preventDefault();
                    proceedTo2fa();
                  }}
                  className="space-y-3.5"
                >
                  <StripeInput
                    id="str-auth-email"
                    type="email"
                    label={isZh ? "工作邮箱" : "Work email"}
                    value={authEmail}
                    onChange={(e) => {
                      setAuthEmail(e.target.value);
                      setAuthError(null);
                    }}
                    error={
                      authSubmitted && !emailValid
                        ? isZh
                          ? "请输入有效的企业工作邮箱地址"
                          : "Enter a valid work email address"
                        : undefined
                    }
                  />
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <label
                        htmlFor="str-auth-pwd"
                        className="font-semibold text-[var(--str-ink-secondary)]"
                      >
                        {isZh ? "账户密码" : "Password"}
                      </label>
                      <span className="font-semibold text-[var(--str-accent-ink)]">
                        {isZh ? "忘记密码？" : "Forgot?"}
                      </span>
                    </div>
                    <StripeInput
                      id="str-auth-pwd"
                      type="password"
                      value={authPassword}
                      onChange={(e) => {
                        setAuthPassword(e.target.value);
                        setAuthError(null);
                      }}
                      error={
                        authSubmitted && !passwordValid
                          ? isZh
                            ? "账户密码不得少于 8 位字符"
                            : "Password must be at least 8 characters"
                          : undefined
                      }
                    />
                  </div>

                  <StripeButton
                    type="submit"
                    variant="blurple"
                    size="lg"
                    arrow
                    loading={authLoading === "2fa"}
                    className="w-full"
                  >
                    {authLoading === "2fa"
                      ? isZh
                        ? "正在验证凭证…"
                        : "Checking credentials…"
                      : isZh
                        ? "继续前往 2FA 验证"
                        : "Continue to 2FA"}
                  </StripeButton>

                  <StripeButton
                    variant="outline"
                    size="md"
                    loading={authLoading === "passkey"}
                    className="w-full"
                    onClick={signInWithPasskey}
                  >
                    <span className="inline-flex items-center gap-2">
                      <Fingerprint size={15} className="text-[var(--str-accent)]" />
                      {authLoading === "passkey"
                        ? isZh
                          ? "等待 Passkey 触控…"
                          : "Waiting for Passkey…"
                        : isZh
                          ? "使用通行密钥 (Passkey) 登录"
                          : "Sign in with Passkey"}
                    </span>
                  </StripeButton>
                </form>
              ) : authStep === "2fa" ? (
                <form
                  noValidate
                  onSubmit={(e) => {
                    e.preventDefault();
                    verifyOtp();
                  }}
                  className="str-panel-enter space-y-4"
                >
                  <StripeInput
                    id="str-auth-otp"
                    type="text"
                    label={isZh ? "6 位动态验证码" : "6-digit verification code"}
                    value={otp}
                    onChange={(e) => {
                      setOtp(e.target.value.replace(/\D/g, "").slice(0, 6));
                      setAuthError(null);
                    }}
                    style={{ fontFamily: "var(--str-font-mono)" }}
                    className="str-tabular h-11 text-center text-lg font-bold tracking-[0.4em]"
                    error={
                      authError && !otpValid
                        ? isZh
                          ? "请输入 6 位数字验证码"
                          : "Enter a 6-digit numeric code"
                        : undefined
                    }
                  />
                  <StripeButton
                    type="submit"
                    variant="blurple"
                    size="lg"
                    arrow
                    loading={authLoading === "verify"}
                    className="w-full"
                  >
                    {authLoading === "verify"
                      ? isZh
                        ? "正在核验动态口令…"
                        : "Verifying code…"
                      : isZh
                        ? "验证并进入控制台"
                        : "Verify & enter dashboard"}
                  </StripeButton>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthStep("credentials");
                      setAuthError(null);
                    }}
                    className="str-focus w-full cursor-pointer rounded py-1 text-center text-xs font-semibold text-[var(--str-ink-muted)] hover:text-[var(--str-ink-strong)]"
                  >
                    {isZh ? "返回账号输入" : "Back to sign-in"}
                  </button>
                </form>
              ) : (
                <div
                  style={{
                    backgroundColor: "var(--str-green-soft)",
                    borderColor: "var(--str-border)",
                  }}
                  className="str-panel-enter space-y-3 rounded-[10px] border p-4"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-[var(--str-ink-strong)]">
                    <CheckCircle2 size={18} className="text-[var(--str-green)]" />
                    <span>{authEmail}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <StripeBadge tone="succeeded">FIDO2 Verified</StripeBadge>
                    <StripeBadge tone="blurple">Radar Admin</StripeBadge>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAuthStep("credentials")}
                    className="cursor-pointer text-xs font-semibold text-[var(--str-accent-ink)] hover:underline"
                  >
                    {isZh ? "锁定并切换账号" : "Lock & switch account"}
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-[var(--str-border)] pt-3 text-[11px] text-[var(--str-ink-muted)]">
                <span className="inline-flex items-center gap-1">
                  <Lock size={11} />
                  SOC2 Type II
                </span>
                <span className="inline-flex items-center gap-1">
                  <KeyRound size={11} />
                  {isZh ? "会话 30 分钟自动过期" : "30m session TTL"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
