import {
  CheckCircle2,
  ChevronRight,
  Laptop,
  Lock,
  ShieldCheck,
  Smartphone,
  Tablet,
  Watch,
} from "lucide-react";
import * as React from "react";
import {
  HarmonyRingMark,
  HmBadge,
  HmButton,
  HmCard,
  HmIcon,
  HmSwitch,
  HmTextField,
} from "../primitives";

export default function HarmonyOSAuthAndSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [view, setView] = React.useState<"settings" | "account">("settings");

  // Grouped settings toggles
  const [superDevice, setSuperDevice] = React.useState(true);
  const [sharedClipboard, setSharedClipboard] = React.useState(true);
  const [liveViewLockscreen, setLiveViewLockscreen] = React.useState(true);
  const [privacyShield, setPrivacyShield] = React.useState(true);
  const [displayScale, setDisplayScale] = React.useState<"standard" | "large">("standard");

  // Account verification form
  const [accountId, setAccountId] = React.useState("");
  const [verifyCode, setVerifyCode] = React.useState("");
  const [countdown, setCountdown] = React.useState(0);
  const [accountErr, setAccountErr] = React.useState<string | undefined>();
  const [codeErr, setCodeErr] = React.useState<string | undefined>();
  const [verified, setVerified] = React.useState(false);

  React.useEffect(() => {
    if (countdown <= 0) return;
    const t = window.setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => window.clearTimeout(t);
  }, [countdown]);

  const checkAccount = (val: string) => {
    const trimmed = val.trim();
    if (!trimmed) {
      return isZh ? "请输入手机号或账号邮箱" : "Enter your phone number or email";
    }
    const isPhone = /^\d{11}$/.test(trimmed);
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isPhone && !isEmail) {
      return isZh ? "请输入有效的 11 位手机号或邮箱地址" : "Enter a valid 11-digit phone or email";
    }
    return undefined;
  };

  const handleSendOtp = () => {
    const err = checkAccount(accountId);
    setAccountErr(err);
    if (!err) setCountdown(60);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const err1 = checkAccount(accountId);
    const err2 = !/^\d{6}$/.test(verifyCode.trim())
      ? isZh
        ? "请输入 6 位数字验证码"
        : "Enter the 6-digit verification code"
      : undefined;
    setAccountErr(err1);
    setCodeErr(err2);
    if (!err1 && !err2) {
      setVerified(true);
    }
  };

  return (
    <div
      className="hm-horizon min-h-full px-4 pt-8 pb-24 sm:px-8"
      style={{
        color: "var(--hm-ink)",
        fontFamily: "var(--hm-font-sans)",
      }}
    >
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Top Mode Switcher Header */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full"
              style={{ backgroundColor: "var(--hm-primary)", color: "var(--hm-primary-fg)" }}
            >
              <HarmonyRingMark className="h-5.5 w-5.5" />
            </span>
            <div>
              <h1
                className="text-[20px] font-bold tracking-[-0.02em]"
                style={{ fontFamily: "var(--hm-font-display)", color: "var(--hm-ink-display)" }}
              >
                {isZh ? "系统设置与账号中心" : "System Settings & Account"}
              </h1>
              <p className="text-[12.5px]" style={{ color: "var(--hm-ink-muted)" }}>
                {isZh
                  ? "分组式 24px 超椭圆设置列表与多端可信身份验证"
                  : "Grouped 24px superellipse settings and trusted multi-device identity"}
              </p>
            </div>
          </div>

          {/* Segmented Pill Toggle */}
          <div
            className="inline-flex p-1"
            style={{
              borderRadius: "var(--hm-radius-pill)",
              backgroundColor: "var(--hm-bg-subtle)",
              border: "1px solid var(--hm-border)",
            }}
          >
            {[
              { id: "settings" as const, zh: "系统设置", en: "Settings" },
              { id: "account" as const, zh: "账号登录", en: "Account Auth" },
            ].map((tab) => {
              const active = view === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setView(tab.id)}
                  className="hm-control cursor-pointer px-4 py-1.5 text-[13px] font-medium focus-visible:outline-none"
                  style={{
                    borderRadius: "var(--hm-radius-pill)",
                    backgroundColor: active ? "var(--hm-bg-surface)" : "transparent",
                    color: active ? "var(--hm-primary-text)" : "var(--hm-ink-secondary)",
                    boxShadow: active ? "var(--hm-shadow-card)" : "none",
                  }}
                >
                  {isZh ? tab.zh : tab.en}
                </button>
              );
            })}
          </div>
        </header>

        {view === "settings" ? (
          <div className="space-y-5">
            {/* Account Summary Banner Card */}
            <HmCard className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div
                  className="flex h-13 w-13 items-center justify-center rounded-full text-[16px] font-bold"
                  style={{
                    backgroundColor: "var(--hm-primary-soft)",
                    color: "var(--hm-primary-text)",
                    border: "1px solid var(--hm-primary-border)",
                  }}
                >
                  LY
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[16px] font-semibold" style={{ color: "var(--hm-ink)" }}>
                      {isZh ? "林远 · 华为账号" : "Lin Yuan · Harmony ID"}
                    </span>
                    <HmBadge tone="success">{isZh ? "云空间已同步" : "Cloud Synced"}</HmBadge>
                  </div>
                  <div className="text-[12.5px]" style={{ color: "var(--hm-ink-muted)" }}>
                    {isZh
                      ? "200GB 云空间已用 64.2GB · 4 台可信终端在线"
                      : "64.2 GB of 200 GB used · 4 trusted devices online"}
                  </div>
                </div>
              </div>
              <HmButton variant="soft" size="sm" onClick={() => setView("account")}>
                {isZh ? "切换或验证账号" : "Verify ID"}
                <HmIcon icon={ChevronRight} size="xs" />
              </HmButton>
            </HmCard>

            {/* Group 1: Super Device & Multi-Screen Continuity */}
            <section className="space-y-2.5">
              <h2
                className="px-2 text-[12.5px] font-semibold"
                style={{ color: "var(--hm-ink-muted)" }}
              >
                {isZh ? "多设备协同" : "Multi-Device Collaboration"}
              </h2>
              <HmCard className="divide-y p-0" style={{ borderColor: "var(--hm-border)" }}>
                <div className="p-5">
                  <HmSwitch
                    checked={superDevice}
                    onChange={setSuperDevice}
                    label={isZh ? "超级终端自动发现" : "Super Device Auto-Discovery"}
                    description={
                      isZh
                        ? "允许同账号附近设备通过星闪与蓝牙快速出现在流转环中"
                        : "Discover nearby devices under your account via NearLink and Bluetooth"
                    }
                  />
                </div>
                <div className="p-5" style={{ borderColor: "var(--hm-border)" }}>
                  <HmSwitch
                    checked={sharedClipboard}
                    onChange={setSharedClipboard}
                    label={isZh ? "跨端剪贴板与中转站" : "Shared Clipboard & SuperHub"}
                    description={
                      isZh
                        ? "在手机复制的文字、图片与文件可直接粘贴至平板和电脑"
                        : "Copy text, images, and files on phone and paste immediately on tablet or laptop"
                    }
                  />
                </div>
                <div className="p-5" style={{ borderColor: "var(--hm-border)" }}>
                  <HmSwitch
                    checked={liveViewLockscreen}
                    onChange={setLiveViewLockscreen}
                    label={isZh ? "锁屏与熄屏实况窗" : "Lockscreen Live View Capsule"}
                    description={
                      isZh
                        ? "在锁屏及熄屏显示中呈现航班、网约车与实时导航进度"
                        : "Display real-time flight, ride, and turn-by-turn capsules on lockscreen"
                    }
                  />
                </div>
              </HmCard>
            </section>

            {/* Group 2: Display & Privacy */}
            <section className="space-y-2.5">
              <h2
                className="px-2 text-[12.5px] font-semibold"
                style={{ color: "var(--hm-ink-muted)" }}
              >
                {isZh ? "显示与隐私安全" : "Display & Privacy"}
              </h2>
              <HmCard className="divide-y p-0">
                <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                  <div>
                    <div className="text-[14px] font-medium" style={{ color: "var(--hm-ink)" }}>
                      {isZh ? "字体与卡片显示比例" : "Font & Card Display Scale"}
                    </div>
                    <div className="text-[12.5px]" style={{ color: "var(--hm-ink-muted)" }}>
                      {isZh ? "适配桌面万能卡片与长文阅读舒适度" : "Balances widget density and reading comfort"}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {(["standard", "large"] as const).map((mode) => (
                      <HmButton
                        key={mode}
                        size="sm"
                        variant={displayScale === mode ? "primary" : "outline"}
                        onClick={() => setDisplayScale(mode)}
                      >
                        {mode === "standard"
                          ? isZh
                            ? "标准"
                            : "Standard"
                          : isZh
                            ? "大号舒适"
                            : "Large"}
                      </HmButton>
                    ))}
                  </div>
                </div>
                <div className="p-5" style={{ borderColor: "var(--hm-border)" }}>
                  <HmSwitch
                    checked={privacyShield}
                    onChange={setPrivacyShield}
                    label={isZh ? "安全访问机制" : "Scoped Security Picker"}
                    description={
                      isZh
                        ? "应用读取相册与通讯录时仅授予单次选定内容权限"
                        : "Grant apps access solely to the single photo or contact you select"
                    }
                  />
                </div>
              </HmCard>
            </section>

            {/* Group 3: Trusted Devices */}
            <section className="space-y-2.5">
              <h2
                className="px-2 text-[12.5px] font-semibold"
                style={{ color: "var(--hm-ink-muted)" }}
              >
                {isZh ? "可信终端列表" : "Trusted Devices"}
              </h2>
              <HmCard className="grid gap-3 sm:grid-cols-2">
                {[
                  { icon: Smartphone, name: "Mate 70 Pro", note: isZh ? "当前设备 · HarmonyOS 5" : "This device · HarmonyOS 5" },
                  { icon: Tablet, name: "MatePad Pro 13.2", note: isZh ? "在线 · 已开启键鼠共享" : "Online · Cursor sharing on" },
                  { icon: Laptop, name: "MateBook X Pro", note: isZh ? "在线 · 云盘已同步" : "Online · Drive synced" },
                  { icon: Watch, name: "Watch Ultimate", note: isZh ? "蓝牙已连接 · 电量 88%" : "Connected · 88% battery" },
                ].map((dev) => (
                  <div
                    key={dev.name}
                    className="flex items-center gap-3 p-3"
                    style={{
                      borderRadius: "var(--hm-radius-md)",
                      backgroundColor: "var(--hm-bg-canvas)",
                    }}
                  >
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: "var(--hm-primary-soft)",
                        color: "var(--hm-primary-text)",
                      }}
                    >
                      <HmIcon icon={dev.icon} size="sm" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-[13.5px] font-semibold" style={{ color: "var(--hm-ink)" }}>
                        {dev.name}
                      </div>
                      <div className="truncate text-[12px]" style={{ color: "var(--hm-ink-muted)" }}>
                        {dev.note}
                      </div>
                    </div>
                  </div>
                ))}
              </HmCard>
            </section>
          </div>
        ) : (
          /* Account Auth View */
          <HmCard elevated className="mx-auto max-w-lg space-y-6 p-6 sm:p-7">
            <div className="flex flex-col items-center gap-2.5 text-center">
              <div
                className="flex h-13 w-13 items-center justify-center rounded-full"
                style={{
                  backgroundColor: "var(--hm-primary)",
                  color: "var(--hm-primary-fg)",
                  boxShadow: "var(--hm-shadow-orbit)",
                }}
              >
                <HarmonyRingMark className="h-7 w-7" />
              </div>
              <h2
                className="text-[20px] font-bold tracking-[-0.02em]"
                style={{ fontFamily: "var(--hm-font-display)", color: "var(--hm-ink-display)" }}
              >
                {isZh ? "登录以同步多端生态" : "Sign in to Sync Devices"}
              </h2>
              <p className="text-[13px]" style={{ color: "var(--hm-ink-muted)" }}>
                {isZh
                  ? "统一管理超级终端、云空间备份与跨设备无缝接续"
                  : "Manage Super Device, Cloud Drive, and cross-device continuity"}
              </p>
            </div>

            {verified ? (
              <div
                className="space-y-3 p-5 text-center"
                style={{
                  borderRadius: "var(--hm-radius-md)",
                  backgroundColor: "var(--hm-success-soft)",
                  color: "var(--hm-success-ink)",
                }}
              >
                <div className="flex justify-center">
                  <HmIcon icon={CheckCircle2} size="lg" />
                </div>
                <div className="text-[15px] font-semibold">
                  {isZh ? "身份验证通过，设备协同已激活" : "Verified — Multi-Device Sync Active"}
                </div>
                <div className="pt-1">
                  <HmButton
                    variant="primary"
                    size="sm"
                    onClick={() => {
                      setVerified(false);
                      setView("settings");
                    }}
                  >
                    {isZh ? "返回系统设置" : "Back to Settings"}
                  </HmButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <HmTextField
                  id="hm-auth-account"
                  label={isZh ? "手机号或邮箱" : "Phone Number or Email"}
                  value={accountId}
                  onChange={(e) => {
                    setAccountId(e.target.value);
                    if (accountErr) setAccountErr(undefined);
                  }}
                  error={accountErr}
                  placeholder={isZh ? "13800138000 或 name@example.com" : "13800138000 or name@example.com"}
                />

                <HmTextField
                  id="hm-auth-code"
                  label={isZh ? "短信或安全验证码" : "Verification Code"}
                  value={verifyCode}
                  onChange={(e) => {
                    setVerifyCode(e.target.value);
                    if (codeErr) setCodeErr(undefined);
                  }}
                  error={codeErr}
                  placeholder={isZh ? "输入 6 位验证码" : "6-digit code"}
                  suffix={
                    <HmButton
                      variant="ghost"
                      size="sm"
                      disabled={countdown > 0}
                      onClick={handleSendOtp}
                    >
                      {countdown > 0
                        ? `${countdown}s`
                        : isZh
                          ? "获取验证码"
                          : "Send Code"}
                    </HmButton>
                  }
                />

                <div className="flex items-center gap-2 text-[12px]" style={{ color: "var(--hm-ink-muted)" }}>
                  <HmIcon icon={ShieldCheck} size="xs" />
                  <span>
                    {isZh
                      ? "端到端硬件级密钥保护，仅在可信设备间同步数据"
                      : "Hardware-backed encryption keeps device sync end-to-end private"}
                  </span>
                </div>

                <HmButton type="submit" variant="primary" size="lg" className="w-full">
                  <HmIcon icon={Lock} size="sm" />
                  {isZh ? "验证并登录" : "Verify & Sign In"}
                </HmButton>
              </form>
            )}
          </HmCard>
        )}
      </div>
    </div>
  );
}
