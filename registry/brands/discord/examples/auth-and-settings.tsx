import * as React from "react";
import {
  Check,
  Lock,
  Mic,
  QrCode,
  Shield,
  Signal,
  Sparkles,
  Volume2,
} from "lucide-react";
import {
  DiscordAvatar,
  DiscordButton,
  DiscordIcon,
  DiscordPulseMark,
  DiscordRolePill,
  DiscordSegmentedControl,
  DiscordSwitch,
  type DiscordLocale,
  type DiscordPresence,
} from "../primitives";

export default function DiscordSettingsAndAuth({ locale = "zh" }: { locale?: DiscordLocale }) {
  const isZh = locale === "zh";

  const [tab, setTab] = React.useState<"profile" | "auth">("profile");

  // User Profile & Voice Settings state
  const [presence, setPresence] = React.useState<DiscordPresence>("online");
  const [micTestActive, setMicTestActive] = React.useState(true);
  const [inputVol, setInputVol] = React.useState(86);
  const [outputVol, setOutputVol] = React.useState(92);
  const [krispNoise, setKrispNoise] = React.useState(true);
  const [echoCancel, setEchoCancel] = React.useState(true);
  const [compactChat, setCompactChat] = React.useState(false);

  // Auth state
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [emailError, setEmailError] = React.useState<string | null>(null);
  const [passwordError, setPasswordError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [authStatus, setAuthStatus] = React.useState<string | null>(null);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const nextEmailErr =
      !trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
        ? isZh
          ? "请输入有效的电子邮箱地址。"
          : "Enter a valid email address."
        : null;
    const nextPassErr =
      password.trim().length < 6
        ? isZh
          ? "密码长度至少需要 6 个字符。"
          : "Password must be at least 6 characters."
        : null;

    setEmailError(nextEmailErr);
    setPasswordError(nextPassErr);
    if (nextEmailErr || nextPassErr) {
      setAuthStatus(null);
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setAuthStatus(
        isZh ? `欢迎回来！已登录账号 ${trimmedEmail}` : `Welcome back! Signed in as ${trimmedEmail}`,
      );
    }, 320);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dsc-bg-chat)",
        color: "var(--dsc-ink)",
      }}
      className="dsc-root-type min-h-full overflow-x-clip p-4 sm:p-8"
    >
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Header & Tab Switch */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5">
            <span
              style={{ backgroundColor: "var(--dsc-blurple)" }}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] text-[var(--dsc-on-color)]"
            >
              <DiscordPulseMark className="h-5 w-5" />
            </span>
            <div>
              <h1 className="text-base font-extrabold tracking-tight sm:text-lg">
                {tab === "profile"
                  ? isZh
                    ? "个人名片与语音音频设置"
                    : "User Profile & Voice Settings"
                  : isZh
                    ? "欢迎回到 WaveChat 社区"
                    : "Welcome Back to WaveChat"}
              </h1>
              <p className="text-xs text-[var(--dsc-ink-muted)]">
                {tab === "profile"
                  ? isZh
                    ? "自定义在线状态、身份组展示与低延迟麦克风降噪"
                    : "Customize presence, role badges, and low-latency voice audio"
                  : isZh
                    ? "输入账号密码，或使用移动端扫描右侧二维码秒速登录"
                    : "Sign in with credentials or scan the instant mobile QR code"}
              </p>
            </div>
          </div>

          <DiscordSegmentedControl
            value={tab}
            onChange={setTab}
            options={[
              { value: "profile", label: isZh ? "档案与语音" : "Profile & Voice" },
              { value: "auth", label: isZh ? "扫码登录" : "Sign In" },
            ]}
          />
        </div>

        {tab === "profile" ? (
          <div className="grid gap-5 lg:grid-cols-[0.88fr_1.12fr]">
            {/* Left: Authentic Discord User Profile Card */}
            <aside
              style={{
                backgroundColor: "var(--dsc-bg-popout)",
                borderColor: "var(--dsc-border)",
                boxShadow: "var(--dsc-shadow-popout)",
              }}
              className="min-w-0 overflow-hidden rounded-[14px] border"
            >
              {/* Profile Banner */}
              <div className="dsc-hero-aurora relative h-24 p-3">
                <span
                  style={{ backgroundColor: "var(--dsc-banner-chip-bg)" }}
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold text-[var(--dsc-on-color)]"
                >
                  <DiscordIcon icon={Sparkles} size="xs" />
                  <span>{isZh ? "服务器助力者" : "Server Booster"}</span>
                </span>
              </div>

              <div className="space-y-4 px-4 pb-5">
                <div className="-mt-7 flex items-end justify-between gap-2">
                  <div
                    style={{ backgroundColor: "var(--dsc-bg-popout)" }}
                    className="rounded-full p-1"
                  >
                    <DiscordAvatar
                      initials="ME"
                      accent="var(--dsc-blurple)"
                      presence={presence}
                      speaking={micTestActive}
                      size="lg"
                    />
                  </div>
                  <span
                    style={{ fontFamily: "var(--dsc-font-mono)" }}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--dsc-green-text)]"
                  >
                    <DiscordIcon icon={Signal} size="xs" />
                    <span>{micTestActive ? (isZh ? "麦测正常" : "Mic Live") : "Idle"}</span>
                  </span>
                </div>

                <div>
                  <div className="text-base font-extrabold text-[var(--dsc-ink)]">Alex_Craft</div>
                  <div
                    style={{ fontFamily: "var(--dsc-font-mono)" }}
                    className="text-xs text-[var(--dsc-ink-muted)]"
                  >
                    @alex_craft · PixelForge HQ
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "var(--dsc-bg-sidebar)",
                    borderColor: "var(--dsc-border)",
                  }}
                  className="space-y-3 rounded-[10px] border p-3"
                >
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--dsc-ink-muted)]">
                    {isZh ? "在线状态切换" : "Presence Status"}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(["online", "idle", "dnd", "offline"] as DiscordPresence[]).map((st) => {
                      const active = presence === st;
                      return (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setPresence(st)}
                          style={{
                            backgroundColor: active ? "var(--dsc-blurple)" : "var(--dsc-bg-chat)",
                            color: active ? "var(--dsc-on-color)" : "var(--dsc-ink-secondary)",
                          }}
                          className="dsc-micro rounded-[6px] px-2.5 py-1 text-xs font-semibold capitalize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dsc-blurple)]"
                        >
                          {st}
                        </button>
                      );
                    })}
                  </div>

                  <div
                    style={{ borderColor: "var(--dsc-border)" }}
                    className="space-y-2 border-t pt-3"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--dsc-ink-muted)]">
                      {isZh ? "拥有身份组" : "Assigned Roles"}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <DiscordRolePill role="admin" locale={locale} />
                      <DiscordRolePill role="maintainer" locale={locale} />
                      <DiscordRolePill role="mod" locale={locale} />
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right: Voice & Video Controls + Appearance Toggles */}
            <div className="min-w-0 space-y-4">
              <section
                style={{
                  backgroundColor: "var(--dsc-bg-sidebar)",
                  borderColor: "var(--dsc-border)",
                }}
                className="space-y-4 rounded-[14px] border p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-[var(--dsc-ink)]">
                    <DiscordIcon icon={Mic} size="sm" className="text-[var(--dsc-green-text)]" />
                    <span>{isZh ? "语音与音频校准" : "Voice & Audio Calibration"}</span>
                  </div>
                  <DiscordButton
                    variant={micTestActive ? "positive" : "secondary"}
                    size="xs"
                    onClick={() => setMicTestActive((v) => !v)}
                  >
                    <DiscordIcon icon={Volume2} size="xs" />
                    <span>
                      {micTestActive
                        ? isZh
                          ? "停止麦克风测试"
                          : "Stop Mic Test"
                        : isZh
                          ? "测试发言绿环"
                          : "Test Speaking Ring"}
                    </span>
                  </DiscordButton>
                </div>

                {/* Live Volume Sliders */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[var(--dsc-ink-secondary)]">
                        {isZh ? "输入音量" : "Input Volume"}
                      </span>
                      <span
                        style={{ fontFamily: "var(--dsc-font-mono)" }}
                        className="tabular-nums text-[var(--dsc-ink-muted)]"
                      >
                        {inputVol}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={inputVol}
                      onChange={(e) => setInputVol(Number(e.target.value))}
                      aria-label={isZh ? "麦克风输入音量" : "Microphone input volume"}
                      className="h-1.5 w-full accent-[var(--dsc-blurple)]"
                    />
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[var(--dsc-ink-secondary)]">
                        {isZh ? "输出音量" : "Output Volume"}
                      </span>
                      <span
                        style={{ fontFamily: "var(--dsc-font-mono)" }}
                        className="tabular-nums text-[var(--dsc-ink-muted)]"
                      >
                        {outputVol}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={outputVol}
                      onChange={(e) => setOutputVol(Number(e.target.value))}
                      aria-label={isZh ? "耳机输出音量" : "Headphone output volume"}
                      className="h-1.5 w-full accent-[var(--dsc-blurple)]"
                    />
                  </div>
                </div>

                {/* Audio Processing Switches */}
                <div
                  style={{ borderColor: "var(--dsc-border)" }}
                  className="space-y-3 border-t pt-3"
                >
                  {[
                    {
                      id: "noise",
                      title: isZh ? "AI 背景降噪（过滤键盘敲击声）" : "AI Noise Suppression",
                      desc: isZh
                        ? "实时抑制风扇与机械键盘噪音，保持人声清晰"
                        : "Suppress keyboard clicks and fan hum in real time",
                      checked: krispNoise,
                      onChange: setKrispNoise,
                    },
                    {
                      id: "echo",
                      title: isZh ? "回声消除与自动增益" : "Echo Cancellation & Auto Gain",
                      desc: isZh
                        ? "防止外放扬声器声音回传至语音频道"
                        : "Prevent speaker bleed inside open voice rooms",
                      checked: echoCancel,
                      onChange: setEchoCancel,
                    },
                    {
                      id: "compact",
                      title: isZh ? "紧凑消息流密度" : "Compact Message Stream",
                      desc: isZh
                        ? "收紧聊天气泡间距，一屏查看更多社区对话"
                        : "Tighten vertical spacing to scan more messages at once",
                      checked: compactChat,
                      onChange: setCompactChat,
                    },
                  ].map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <div className="text-[13px] font-bold text-[var(--dsc-ink)]">
                          {item.title}
                        </div>
                        <div className="text-xs text-[var(--dsc-ink-muted)]">{item.desc}</div>
                      </div>
                      <DiscordSwitch
                        checked={item.checked}
                        onChange={item.onChange}
                        ariaLabel={item.title}
                      />
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        ) : (
          /* ================================================================
           * Classic Discord Dual-Column Login Card (Email + Instant QR Code)
           * ================================================================ */
          <div className="dsc-hero-aurora rounded-[16px] p-4 sm:p-8">
            <div
              style={{
                backgroundColor: "var(--dsc-bg-chat)",
                borderColor: "var(--dsc-border)",
                boxShadow: "var(--dsc-shadow-popout)",
              }}
              className="mx-auto grid max-w-2xl gap-6 rounded-[14px] border p-5 sm:p-7 md:grid-cols-[1.2fr_0.8fr]"
            >
              {/* Left: Email & Password Form */}
              <form onSubmit={handleSignIn} noValidate className="min-w-0 space-y-4">
                <div>
                  <h2 className="text-xl font-extrabold text-[var(--dsc-ink)]">
                    {isZh ? "欢迎回来！" : "Welcome back!"}
                  </h2>
                  <p className="mt-1 text-xs text-[var(--dsc-ink-muted)]">
                    {isZh
                      ? "很高兴再次在社区见到你。"
                      : "We're so excited to see you again!"}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="dsc-login-email"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[var(--dsc-ink-secondary)]"
                  >
                    {isZh ? "电子邮箱" : "Email Address"}
                  </label>
                  <input
                    id="dsc-login-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError(null);
                    }}
                    placeholder="alex@pixelforge.gg"
                    aria-invalid={Boolean(emailError)}
                    aria-describedby={emailError ? "dsc-login-email-error" : undefined}
                    style={{
                      backgroundColor: "var(--dsc-bg-rail)",
                      borderColor: emailError ? "var(--dsc-red)" : "var(--dsc-border)",
                    }}
                    className="w-full rounded-[6px] border px-3 py-2 text-sm text-[var(--dsc-ink)] placeholder:text-[var(--dsc-ink-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dsc-blurple)]"
                  />
                  {emailError ? (
                    <p
                      id="dsc-login-email-error"
                      role="alert"
                      style={{ color: "var(--dsc-red-text)" }}
                      className="text-xs font-semibold"
                    >
                      {emailError}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="dsc-login-password"
                    className="block text-[11px] font-bold uppercase tracking-wider text-[var(--dsc-ink-secondary)]"
                  >
                    {isZh ? "登录密码" : "Password"}
                  </label>
                  <input
                    id="dsc-login-password"
                    type="password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (passwordError) setPasswordError(null);
                    }}
                    placeholder="••••••••••••"
                    aria-invalid={Boolean(passwordError)}
                    aria-describedby={passwordError ? "dsc-login-password-error" : undefined}
                    style={{
                      backgroundColor: "var(--dsc-bg-rail)",
                      borderColor: passwordError ? "var(--dsc-red)" : "var(--dsc-border)",
                    }}
                    className="w-full rounded-[6px] border px-3 py-2 text-sm text-[var(--dsc-ink)] placeholder:text-[var(--dsc-ink-subtle)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dsc-blurple)]"
                  />
                  {passwordError ? (
                    <p
                      id="dsc-login-password-error"
                      role="alert"
                      style={{ color: "var(--dsc-red-text)" }}
                      className="text-xs font-semibold"
                    >
                      {passwordError}
                    </p>
                  ) : null}
                </div>

                <DiscordButton
                  type="submit"
                  variant="blurple"
                  size="md"
                  loading={submitting}
                  className="w-full"
                >
                  {!submitting ? <DiscordIcon icon={Lock} size="xs" /> : null}
                  <span>
                    {submitting
                      ? isZh
                        ? "正在验证登录…"
                        : "Signing in..."
                      : isZh
                        ? "立即登录"
                        : "Log In"}
                  </span>
                </DiscordButton>

                {authStatus ? (
                  <div
                    style={{
                      backgroundColor: "var(--dsc-green-soft)",
                      color: "var(--dsc-green-text)",
                    }}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-[7px] px-3 py-2 text-xs font-semibold"
                  >
                    <DiscordIcon icon={Check} size="xs" />
                    <span className="truncate">{authStatus}</span>
                  </div>
                ) : null}
              </form>

              {/* Right: Clean-Room QR Instant Login */}
              <div
                style={{ borderColor: "var(--dsc-border)" }}
                className="flex min-w-0 flex-col items-center justify-center gap-3 border-t pt-5 text-center md:border-t-0 md:border-l md:pt-0 md:pl-6"
              >
                <div
                  style={{
                    backgroundColor: "var(--dsc-qr-bg)",
                    color: "var(--dsc-qr-fg)",
                    borderColor: "var(--dsc-border-strong)",
                  }}
                  className="inline-flex h-36 w-36 items-center justify-center rounded-[12px] border p-3 shadow-sm"
                >
                  <QrCode size={112} strokeWidth={1.6} />
                </div>
                <div className="space-y-1">
                  <div className="text-sm font-extrabold text-[var(--dsc-ink)]">
                    {isZh ? "使用二维码快速登录" : "Log in with QR Code"}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--dsc-ink-muted)]">
                    {isZh
                      ? "打开手机端 WaveChat 扫一扫，免输密码同步全部服务器与语音频道。"
                      : "Scan with the mobile app to sync all servers and voice channels instantly."}
                  </p>
                </div>
                <DiscordButton
                  variant="secondary"
                  size="xs"
                  onClick={() =>
                    setAuthStatus(
                      isZh
                        ? "已通过移动端二维码确认安全登录"
                        : "Confirmed instant QR login from mobile device",
                    )
                  }
                >
                  <DiscordIcon icon={Shield} size="xs" />
                  <span>{isZh ? "模拟扫码确认" : "Simulate QR Scan"}</span>
                </DiscordButton>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
