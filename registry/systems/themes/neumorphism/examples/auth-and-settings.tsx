import {
  AlertCircle,
  Check,
  Eye,
  EyeOff,
  Fingerprint,
  Lock,
  Mail,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Wifi,
} from "lucide-react";
import * as React from "react";
import {
  NeuBadge,
  NeuButton,
  NeuIcon,
  NeuInput,
  NeuLedDot,
  NeuMark,
  NeuSlider,
  NeuSurface,
  NeuToggle,
} from "../primitives";

type AuthLocale = "zh" | "en";

export default function NeumorphismAuthSettingsExample({ locale = "zh" }: { locale?: AuthLocale }) {
  const isZh = locale === "zh";

  // Auth form state
  const [email, setEmail] = React.useState("lin.studio@solis.local");
  const [password, setPassword] = React.useState("soft-clay-2026");
  const [showPwd, setShowPwd] = React.useState(false);
  const [rememberDevice, setRememberDevice] = React.useState(true);
  const [authStatus, setAuthStatus] = React.useState<"idle" | "passkey" | "signed-in">("idle");
  const [submitting, setSubmitting] = React.useState(false);
  const [errors, setErrors] = React.useState<{ email?: string; password?: string }>({});

  // Haptic & Accessibility Preferences State
  const [edgeWhispers, setEdgeWhispers] = React.useState(true);
  const [hapticClicks, setHapticClicks] = React.useState(true);
  const [adaptiveGlow, setAdaptiveGlow] = React.useState(true);
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const [pressDepth, setPressDepth] = React.useState(3);
  const [ledBrightness, setLedBrightness] = React.useState(85);

  // Connected Hardware Nodes
  const [nodes, setNodes] = React.useState([
    {
      id: "n1",
      nameZh: "客厅 Solis Studio 主机",
      nameEn: "Living Solis Studio Hub",
      connected: true,
    },
    { id: "n2", nameZh: "书房温控旋钮 Dial", nameEn: "Desk Climate Rotary Dial", connected: true },
    { id: "n3", nameZh: "卧室静音新风节点", nameEn: "Bedroom HEPA Air Node", connected: false },
  ]);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErr: { email?: string; password?: string } = {};
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErr.email = isZh
        ? "请输入有效的中枢账户邮箱（含 @ 与域名）。"
        : "Enter a valid bridge email with @ and a domain.";
    }
    if (password.trim().length < 8) {
      nextErr.password = isZh
        ? "访问口令长度至少需要 8 位字符。"
        : "Access passphrase must be at least 8 characters.";
    }
    if (Object.keys(nextErr).length > 0) {
      setErrors(nextErr);
      setAuthStatus("idle");
      return;
    }
    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setAuthStatus("signed-in");
    }, 300);
  };

  const applySampleCreds = () => {
    setEmail("lin.studio@solis.local");
    setPassword("soft-clay-2026");
    setErrors({});
  };

  const toggleNode = (id: string) => {
    setNodes((prev) => prev.map((n) => (n.id === id ? { ...n, connected: !n.connected } : n)));
  };

  return (
    <div className="neu-canvas min-h-screen w-full min-w-0 overflow-x-hidden px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="neu-convex flex h-11 w-11 items-center justify-center rounded-[15px]">
              <NeuMark className="h-6 w-6 text-[var(--neu-ink-strong)]" />
            </div>
            <div>
              <h1
                style={{ fontFamily: "var(--neu-font-display)" }}
                className="text-xl font-extrabold text-[var(--neu-ink-strong)]"
              >
                {isZh ? "软塑安全认证与触觉偏好" : "Sculpted Auth & Haptic Preferences"}
              </h1>
              <p className="text-xs text-[var(--neu-ink-secondary)]">
                {isZh
                  ? "管理家庭声学中枢通行密钥、硅胶触控手感与已配对的房间硬件节点。"
                  : "Manage home acoustic bridge passkeys, silicone haptic tuning, and paired room nodes."}
              </p>
            </div>
          </div>
          <NeuBadge led="teal">
            <ShieldCheck size={13} className="text-[var(--neu-teal)]" />
            {isZh ? "本地端到端密钥" : "Local E2E Vault"}
          </NeuBadge>
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* LEFT: Sculpted Sign-In & Passkey Card */}
          <NeuSurface
            relief="flat"
            depth="lg"
            className="flex flex-col justify-between space-y-6 rounded-[28px] p-6 sm:p-7 lg:col-span-5"
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <h2
                  style={{ fontFamily: "var(--neu-font-display)" }}
                  className="text-lg font-extrabold text-[var(--neu-ink-strong)]"
                >
                  {isZh ? "登录家庭智控中枢" : "Sign In to Home Bridge"}
                </h2>
                <NeuLedDot
                  tone={
                    errors.email || errors.password
                      ? "coral"
                      : authStatus === "signed-in"
                        ? "teal"
                        : authStatus === "passkey"
                          ? "amber"
                          : "accent"
                  }
                  pulse={authStatus !== "idle" || Boolean(errors.email || errors.password)}
                  size="md"
                />
              </div>
              <p className="text-xs text-[var(--neu-ink-secondary)]">
                {isZh
                  ? "支持本地口令登录与 FIDO2 硬件生物通行密钥快速解锁。"
                  : "Sign in with your bridge passphrase or touch your FIDO2 hardware passkey."}
              </p>
            </div>

            <form onSubmit={handleSignIn} noValidate className="space-y-4">
              {errors.email || errors.password ? (
                <div
                  role="alert"
                  style={{ borderColor: "var(--neu-coral)" }}
                  className="neu-inset-sm neu-panel-enter flex flex-wrap items-center justify-between gap-2 rounded-[14px] px-3.5 py-2.5 text-xs font-semibold text-[var(--neu-coral)]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <AlertCircle size={14} className="shrink-0" />
                    <span>
                      {isZh
                        ? "验证前请修正下方标红项。"
                        : "Fix the highlighted fields before continuing."}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={applySampleCreds}
                    className="neu-focusable cursor-pointer underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--neu-accent)]"
                  >
                    {isZh ? "一键填入有效凭据" : "Fill Valid Demo"}
                  </button>
                </div>
              ) : null}

              <NeuInput
                label={isZh ? "中枢账户邮箱" : "Bridge Email"}
                type="email"
                value={email}
                error={errors.email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                  if (authStatus === "signed-in") setAuthStatus("idle");
                }}
                icon={<Mail size={15} />}
              />

              <div className="space-y-1.5">
                <label
                  htmlFor="neu-auth-pass"
                  className="block text-xs font-semibold tracking-wide text-[var(--neu-ink-secondary)]"
                >
                  {isZh ? "访问口令" : "Access Passphrase"}
                </label>
                <div
                  style={{ borderColor: errors.password ? "var(--neu-coral)" : undefined }}
                  className="neu-inset-sm flex items-center gap-2.5 rounded-[14px] px-3.5 py-2.5 focus-within:ring-2 focus-within:ring-[var(--neu-accent)]"
                >
                  <Lock size={15} className="shrink-0 text-[var(--neu-ink-muted)]" />
                  <input
                    id="neu-auth-pass"
                    type={showPwd ? "text" : "password"}
                    value={password}
                    aria-invalid={Boolean(errors.password) || undefined}
                    aria-describedby={errors.password ? "neu-auth-pass-err" : undefined}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
                      if (authStatus === "signed-in") setAuthStatus("idle");
                    }}
                    aria-label={isZh ? "访问口令" : "Access Passphrase"}
                    className="w-full min-w-0 bg-transparent text-sm font-medium text-[var(--neu-ink-strong)] focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label={showPwd ? "Hide password" : "Show password"}
                    onClick={() => setShowPwd((v) => !v)}
                    className="neu-focusable cursor-pointer rounded-md p-1 text-[var(--neu-ink-muted)] hover:text-[var(--neu-ink-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--neu-accent)]"
                  >
                    {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {errors.password ? (
                  <p
                    id="neu-auth-pass-err"
                    role="alert"
                    className="neu-panel-enter flex items-start gap-1.5 text-xs font-semibold text-[var(--neu-coral)]"
                  >
                    <AlertCircle size={13} className="mt-0.5 shrink-0" />
                    <span>{errors.password}</span>
                  </p>
                ) : null}
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <span className="text-xs font-semibold text-[var(--neu-ink-secondary)]">
                  {isZh ? "信任此设备 30 天" : "Trust this device (30d)"}
                </span>
                <NeuToggle
                  checked={rememberDevice}
                  onChange={setRememberDevice}
                  ariaLabel="Remember device"
                />
              </div>

              <NeuButton
                type="submit"
                variant="accent"
                size="lg"
                loading={submitting}
                className="w-full"
              >
                <NeuIcon icon={authStatus === "signed-in" ? Check : ShieldCheck} size="sm" />
                {submitting
                  ? isZh
                    ? "正在校验中枢密钥..."
                    : "Verifying Bridge..."
                  : authStatus === "signed-in"
                    ? isZh
                      ? "已安全认证 · 欢迎回来"
                      : "Verified · Welcome Back"
                    : isZh
                      ? "验证并进入中枢"
                      : "Verify & Unlock Bridge"}
              </NeuButton>
            </form>

            {/* Concave Biometric Passkey Dish */}
            <div className="space-y-3 border-t border-[var(--neu-divider)] pt-5">
              <div className="text-center text-[11px] font-semibold uppercase tracking-wider text-[var(--neu-ink-muted)]">
                {isZh ? "或轻触硬件通行密钥" : "Or Touch Hardware Passkey"}
              </div>
              <div className="flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setAuthStatus("passkey");
                    window.setTimeout(() => setAuthStatus("signed-in"), 550);
                  }}
                  className={`neu-focusable flex h-20 w-20 cursor-pointer items-center justify-center rounded-full transition-all duration-200 ${
                    authStatus === "signed-in" ? "neu-inset" : "neu-concave hover:scale-[1.02]"
                  }`}
                  aria-label={isZh ? "生物密钥认证" : "Passkey sign in"}
                >
                  <NeuIcon
                    icon={authStatus === "signed-in" ? Check : Fingerprint}
                    size="lg"
                    active
                    tone={authStatus === "signed-in" ? "teal" : "accent"}
                  />
                </button>
                {authStatus === "signed-in" ? (
                  <NeuBadge led="teal">
                    {isZh ? `会话已建立：${email}` : `Session active: ${email}`}
                  </NeuBadge>
                ) : (
                  <span className="text-xs text-[var(--neu-ink-muted)]">
                    {isZh ? "FIDO2 / WebAuthn 本地密钥" : "FIDO2 / WebAuthn local key"}
                  </span>
                )}
              </div>
            </div>
          </NeuSurface>

          {/* RIGHT: Haptic, Contrast & Hardware Preferences */}
          <div className="space-y-6 lg:col-span-7">
            <NeuSurface relief="flat" className="space-y-5 rounded-[26px] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <NeuIcon icon={SlidersHorizontal} size="md" active />
                  <h2
                    style={{ fontFamily: "var(--neu-font-display)" }}
                    className="text-base font-bold text-[var(--neu-ink-strong)]"
                  >
                    {isZh ? "触觉反馈与面板光学偏好" : "Haptic & Panel Optics"}
                  </h2>
                </div>
                <NeuBadge led={edgeWhispers ? "teal" : "amber"}>
                  {edgeWhispers
                    ? isZh
                      ? "清晰轮廓模式"
                      : "Crisp Rim Optics"
                    : isZh
                      ? "柔和经典模式"
                      : "Soft Classic Optics"}
                </NeuBadge>
              </div>

              <div className="space-y-3 rounded-[18px] p-4 neu-inset-sm">
                {[
                  {
                    title: isZh ? "按键轮廓柔光边" : "Sculpted Rim Illumination",
                    desc: isZh
                      ? "为机身软塑按键增加柔和轮廓光边，强光环境下依然清晰可辨"
                      : "Adds subtle sculpted rim highlights so hardware controls stay clear in bright daylight",
                    checked: edgeWhispers,
                    onChange: setEdgeWhispers,
                    tone: "teal" as const,
                  },
                  {
                    title: isZh ? "阻尼硅胶触觉点击" : "Damped Silicone Haptics",
                    desc: isZh
                      ? "按压开关与温控旋盘时触发轻柔低频微震回馈"
                      : "Subtle low-frequency haptic click when depressing toggles & dials",
                    checked: hapticClicks,
                    onChange: setHapticClicks,
                    tone: "accent" as const,
                  },
                  {
                    title: isZh ? "环境光自适应 LED" : "Ambient Adaptive LED Glow",
                    desc: isZh
                      ? "夜间弱光环境下自动收束钴蓝/翠绿指示灯光晕，避免刺眼"
                      : "Gently dims Cobalt and Emerald indicator glow automatically in dark rooms",
                    checked: adaptiveGlow,
                    onChange: setAdaptiveGlow,
                    tone: "accent" as const,
                  },
                  {
                    title: isZh ? "减少动态效果" : "Prefer Reduced Motion",
                    desc: isZh
                      ? "关闭黑胶唱盘旋转与过渡微动效，以即时静默切换替代"
                      : "Pauses disc rotation and motion transitions for instant quiet settles",
                    checked: reducedMotion,
                    onChange: setReducedMotion,
                    tone: "teal" as const,
                  },
                ].map((pref, i) => (
                  <div
                    key={pref.title}
                    className={`flex items-center justify-between gap-4 ${
                      i > 0 ? "border-t border-[var(--neu-divider)] pt-3" : ""
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[var(--neu-ink-strong)]">
                        {pref.title}
                      </div>
                      <div className="text-xs text-[var(--neu-ink-muted)]">{pref.desc}</div>
                    </div>
                    <NeuToggle
                      checked={pref.checked}
                      onChange={pref.onChange}
                      ariaLabel={pref.title}
                      tone={pref.tone}
                    />
                  </div>
                ))}
              </div>

              {/* Tactile Depth & LED Luminance Sliders */}
              <div className="grid gap-4 sm:grid-cols-2">
                <NeuSlider
                  label={isZh ? "物理按压键程" : "Tactile Key Travel"}
                  value={pressDepth}
                  min={1}
                  max={5}
                  step={1}
                  onChange={setPressDepth}
                  valueDisplay={`${pressDepth}.0 mm`}
                  tone="accent"
                />
                <NeuSlider
                  label={isZh ? "状态 LED 亮度" : "LED Luminance"}
                  value={ledBrightness}
                  min={40}
                  max={100}
                  onChange={setLedBrightness}
                  valueDisplay={`${ledBrightness}%`}
                  tone="teal"
                />
              </div>

              {/* Live Feedback Strip */}
              <div
                style={{
                  border: edgeWhispers
                    ? "1px solid var(--neu-edge-whisper)"
                    : "1px solid transparent",
                }}
                className="neu-flat-sm flex flex-wrap items-center justify-between gap-3 rounded-[16px] px-4 py-3"
              >
                <div className="flex items-center gap-2.5 text-xs font-semibold text-[var(--neu-ink-strong)]">
                  <Sparkles size={15} className="text-[var(--neu-accent)]" />
                  <span>
                    {isZh
                      ? `当前实时预览：${pressDepth}mm 键程 · LED ${ledBrightness}%`
                      : `Live preview: ${pressDepth}mm travel · LED ${ledBrightness}%`}
                  </span>
                </div>
                <span
                  style={{
                    opacity: ledBrightness / 100,
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--neu-teal)]"
                >
                  <NeuLedDot tone="teal" pulse={!reducedMotion && adaptiveGlow} size="sm" />
                  {isZh ? "校准通过" : "Calibrated"}
                </span>
              </div>
            </NeuSurface>

            {/* Paired Hardware Nodes */}
            <NeuSurface relief="flat" className="space-y-3.5 rounded-[24px] p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <h3
                  style={{ fontFamily: "var(--neu-font-display)" }}
                  className="flex items-center gap-2 text-sm font-bold text-[var(--neu-ink-strong)]"
                >
                  <NeuIcon icon={Smartphone} size="sm" active />
                  {isZh ? "已配对硬件节点" : "Paired Hardware Nodes"}
                </h3>
                <span className="text-xs font-medium text-[var(--neu-ink-muted)]">
                  {nodes.filter((n) => n.connected).length}/{nodes.length}{" "}
                  {isZh ? "在线" : "online"}
                </span>
              </div>
              <div className="space-y-2.5">
                {nodes.map((node) => (
                  <div
                    key={node.id}
                    className="neu-inset-sm flex items-center justify-between gap-3 rounded-[16px] px-4 py-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <NeuLedDot tone={node.connected ? "teal" : "off"} size="sm" />
                      <div className="min-w-0">
                        <div className="truncate text-sm font-bold text-[var(--neu-ink-strong)]">
                          {isZh ? node.nameZh : node.nameEn}
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] text-[var(--neu-ink-muted)]">
                          <Wifi size={11} />
                          <span>
                            {node.connected
                              ? isZh
                                ? "已连接 · 1.2ms 局域网"
                                : "Connected · 1.2ms LAN"
                              : isZh
                                ? "已断开"
                                : "Offline"}
                          </span>
                        </div>
                      </div>
                    </div>
                    <NeuButton
                      size="sm"
                      variant={node.connected ? "inset" : "flat"}
                      pressed={node.connected}
                      onClick={() => toggleNode(node.id)}
                    >
                      {node.connected
                        ? isZh
                          ? "断开"
                          : "Disconnect"
                        : isZh
                          ? "重连"
                          : "Reconnect"}
                    </NeuButton>
                  </div>
                ))}
              </div>
            </NeuSurface>
          </div>
        </div>
      </div>
    </div>
  );
}
