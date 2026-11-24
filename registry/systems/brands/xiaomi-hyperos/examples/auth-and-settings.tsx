import {
  Car,
  CheckCircle2,
  Lock,
  QrCode,
  ShieldCheck,
  Smartphone,
  Speaker,
  Thermometer,
} from "lucide-react";
import * as React from "react";
import {
  HyperSquircleMark,
  MiBadge,
  MiButton,
  MiCard,
  MiIcon,
  MiSwitch,
  MiTextField,
} from "../primitives";

export default function XiaomiHyperOSAuthAndSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [tab, setTab] = React.useState<"auth" | "settings">("auth");
  const [authMode, setAuthMode] = React.useState<"sms" | "password">("sms");

  // Xiaomi Account form state
  const [phone, setPhone] = React.useState("");
  const [secret, setSecret] = React.useState("");
  const [countdown, setCountdown] = React.useState(0);
  const [phoneErr, setPhoneErr] = React.useState<string | undefined>();
  const [secretErr, setSecretErr] = React.useState<string | undefined>();
  const [signedIn, setSignedIn] = React.useState(false);

  // HyperOS system settings toggles
  const [hyperRelay, setHyperRelay] = React.useState(true);
  const [carAutoUnlock, setCarAutoUnlock] = React.useState(true);
  const [magazineDepth, setMagazineDepth] = React.useState(true);
  const [aliveGlass, setAliveGlass] = React.useState(true);

  React.useEffect(() => {
    if (countdown <= 0) return;
    const t = window.setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => window.clearTimeout(t);
  }, [countdown]);

  const validatePhone = (v: string) => {
    const trimmed = v.trim();
    if (!trimmed) {
      return isZh ? "请输入小米账号手机号" : "Enter your Xiaomi Account mobile number";
    }
    if (!/^\d{11}$/.test(trimmed)) {
      return isZh ? "请输入 11 位有效手机号" : "Enter a valid 11-digit mobile number";
    }
    return undefined;
  };

  const handleSendCode = () => {
    const err = validatePhone(phone);
    setPhoneErr(err);
    if (!err) setCountdown(60);
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const err1 = validatePhone(phone);
    const err2 =
      authMode === "sms"
        ? !/^\d{6}$/.test(secret.trim())
          ? isZh
            ? "请输入 6 位短信验证码"
            : "Enter the 6-digit SMS code"
          : undefined
        : secret.trim().length < 8
          ? isZh
            ? "密码长度不少于 8 位"
            : "Password must be at least 8 characters"
          : undefined;

    setPhoneErr(err1);
    setSecretErr(err2);
    if (!err1 && !err2) {
      setSignedIn(true);
    }
  };

  return (
    <div
      className="mi-alive-bg min-h-full px-4 pt-8 pb-24 sm:px-8"
      style={{
        color: "var(--mi-ink)",
        fontFamily: "var(--mi-font-sans)",
      }}
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Header & Mode Switcher */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <HyperSquircleMark className="h-10 w-10" />
            <div>
              <h1
                className="text-[20px] font-bold tracking-[-0.02em]"
                style={{ fontFamily: "var(--mi-font-display)", color: "var(--mi-ink-display)" }}
              >
                {isZh ? "小米账号与系统偏好" : "Xiaomi Account & Preferences"}
              </h1>
              <p className="text-[12.5px]" style={{ color: "var(--mi-ink-muted)" }}>
                {isZh
                  ? "胶囊圆角统一账号认证，一站连接手机、SU7 车机与米家全屋生态"
                  : "Pill-rounded account sign-in connecting Phone, SU7 cockpit, and Mijia Home"}
              </p>
            </div>
          </div>

          <div
            className="inline-flex p-1"
            style={{
              borderRadius: "var(--mi-radius-pill)",
              backgroundColor: "var(--mi-bg-subtle)",
              border: "1px solid var(--mi-border)",
            }}
          >
            {[
              { id: "auth" as const, zh: "小米账号登录", en: "Account Sign-In" },
              { id: "settings" as const, zh: "系统设置", en: "OS Settings" },
            ].map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className="mi-control cursor-pointer px-4 py-1.5 text-[13px] font-medium focus-visible:outline-none"
                  style={{
                    borderRadius: "var(--mi-radius-pill)",
                    backgroundColor: active ? "var(--mi-bg-surface)" : "transparent",
                    color: active ? "var(--mi-primary-text)" : "var(--mi-ink-secondary)",
                    boxShadow: active ? "var(--mi-shadow-card)" : "none",
                  }}
                >
                  {isZh ? item.zh : item.en}
                </button>
              );
            })}
          </div>
        </header>

        {tab === "auth" ? (
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left: Xiaomi Account Pill Auth Card */}
            <MiCard elevated className="space-y-5 p-6 sm:p-7 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2
                    className="text-[19px] font-bold tracking-[-0.02em]"
                    style={{ fontFamily: "var(--mi-font-display)", color: "var(--mi-ink-display)" }}
                  >
                    {isZh ? "登录小米账号" : "Sign in to Xiaomi Account"}
                  </h2>
                  <p className="text-[12.5px]" style={{ color: "var(--mi-ink-muted)" }}>
                    {isZh
                      ? "同步米家设备、云服务相册与 SU7 数字钥匙"
                      : "Sync Mijia devices, Xiaomi Cloud, and SU7 Digital Key"}
                  </p>
                </div>
                <MiBadge tone="orange">Xiaomi ID</MiBadge>
              </div>

              {/* SMS vs Password pill switcher */}
              <div className="flex gap-2">
                {[
                  { id: "sms" as const, zh: "验证码登录", en: "SMS Code" },
                  { id: "password" as const, zh: "密码登录", en: "Password" },
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setAuthMode(m.id);
                      setSecret("");
                      setSecretErr(undefined);
                    }}
                    className="mi-control cursor-pointer px-3.5 py-1.5 text-[12.5px] font-medium focus-visible:outline-none"
                    style={{
                      borderRadius: "var(--mi-radius-pill)",
                      backgroundColor:
                        authMode === m.id ? "var(--mi-primary-soft)" : "var(--mi-bg-subtle)",
                      color:
                        authMode === m.id ? "var(--mi-primary-text)" : "var(--mi-ink-secondary)",
                      border: `1px solid ${
                        authMode === m.id ? "var(--mi-primary-border)" : "transparent"
                      }`,
                    }}
                  >
                    {isZh ? m.zh : m.en}
                  </button>
                ))}
              </div>

              {signedIn ? (
                <div
                  className="space-y-3 p-5 text-center"
                  style={{
                    borderRadius: "var(--mi-radius-md)",
                    backgroundColor: "var(--mi-success-soft)",
                    color: "var(--mi-success-ink)",
                  }}
                >
                  <div className="flex justify-center">
                    <MiIcon icon={CheckCircle2} size="lg" />
                  </div>
                  <div className="text-[15px] font-semibold">
                    {isZh ? "小米账号已验证，人车家生态同步就绪" : "Signed In — HyperConnect Sync Ready"}
                  </div>
                  <div className="pt-1">
                    <MiButton
                      variant="primary"
                      size="sm"
                      onClick={() => {
                        setSignedIn(false);
                        setTab("settings");
                      }}
                    >
                      {isZh ? "管理生态偏好" : "Open Preferences"}
                    </MiButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSignIn} className="space-y-4" noValidate>
                  <MiTextField
                    id="mi-auth-phone"
                    label={isZh ? "手机号" : "Mobile Number"}
                    prefix="+86"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (phoneErr) setPhoneErr(undefined);
                    }}
                    error={phoneErr}
                    placeholder="13900139000"
                  />

                  <MiTextField
                    id="mi-auth-secret"
                    type={authMode === "password" ? "password" : "text"}
                    label={
                      authMode === "sms"
                        ? isZh
                          ? "短信验证码"
                          : "SMS Verification Code"
                        : isZh
                          ? "账号密码"
                          : "Account Password"
                    }
                    value={secret}
                    onChange={(e) => {
                      setSecret(e.target.value);
                      if (secretErr) setSecretErr(undefined);
                    }}
                    error={secretErr}
                    placeholder={
                      authMode === "sms"
                        ? isZh
                          ? "请输入 6 位验证码"
                          : "6-digit code"
                        : isZh
                          ? "请输入至少 8 位密码"
                          : "At least 8 characters"
                    }
                    suffix={
                      authMode === "sms" ? (
                        <MiButton
                          variant="ghost"
                          size="sm"
                          disabled={countdown > 0}
                          onClick={handleSendCode}
                        >
                          {countdown > 0
                            ? `${countdown}s`
                            : isZh
                              ? "获取验证码"
                              : "Send Code"}
                        </MiButton>
                      ) : undefined
                    }
                  />

                  <div className="flex items-center gap-2 text-[12px]" style={{ color: "var(--mi-ink-muted)" }}>
                    <MiIcon icon={ShieldCheck} size="xs" />
                    <span>
                      {isZh
                        ? "支持本机端侧密钥验证，保护车机数字钥匙与家庭中枢隐私"
                        : "Protected with device-bound keys for your SU7 Digital Key and Home Hub"}
                    </span>
                  </div>

                  <MiButton type="submit" variant="primary" size="lg" className="w-full">
                    <MiIcon icon={Lock} size="sm" />
                    {isZh ? "登录小米账号" : "Sign In"}
                  </MiButton>
                </form>
              )}
            </MiCard>

            {/* Right: QR Scan & Bound Ecosystem Devices */}
            <MiCard glass className="flex flex-col justify-between gap-5 p-6 lg:col-span-5">
              <div className="space-y-3 text-center">
                <div className="text-[15px] font-semibold" style={{ color: "var(--mi-ink)" }}>
                  {isZh ? "小米手机 / 米家 App 扫码登录" : "Quick Scan with Xiaomi Phone"}
                </div>
                <div
                  className="mx-auto flex h-36 w-36 items-center justify-center"
                  style={{
                    borderRadius: "var(--mi-radius-card)",
                    backgroundColor: "var(--mi-bg-surface)",
                    border: "1px solid var(--mi-border-strong)",
                    color: "var(--mi-ink)",
                    boxShadow: "var(--mi-shadow-card)",
                  }}
                >
                  <QrCode size={92} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <p className="text-[12px]" style={{ color: "var(--mi-ink-muted)" }}>
                  {isZh
                    ? "打开手机系统设置 → 小米账号扫一扫即可免密确认"
                    : "Scan from Settings → Xiaomi Account for instant passkey approval"}
                </p>
              </div>

              <div className="space-y-2 border-t pt-4" style={{ borderColor: "var(--mi-border)" }}>
                <div className="text-[12px] font-semibold" style={{ color: "var(--mi-ink-muted)" }}>
                  {isZh ? "账号下已绑定的全生态终端" : "Linked Ecosystem Devices"}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { icon: Smartphone, name: "15 Ultra" },
                    { icon: Car, name: "SU7 Max" },
                    { icon: Thermometer, name: isZh ? "米家空调" : "Mijia AC" },
                    { icon: Speaker, name: "Sound Pro" },
                  ].map((d) => (
                    <div
                      key={d.name}
                      className="flex items-center gap-2 px-3 py-2 text-[12.5px] font-medium"
                      style={{
                        borderRadius: "var(--mi-radius-sm)",
                        backgroundColor: "var(--mi-bg-surface)",
                        color: "var(--mi-ink)",
                        border: "1px solid var(--mi-border)",
                      }}
                    >
                      <MiIcon icon={d.icon} size="xs" />
                      <span className="truncate">{d.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </MiCard>
          </div>
        ) : (
          /* HyperOS System Settings View */
          <div className="space-y-5">
            <MiCard className="divide-y p-0">
              <div className="p-5">
                <MiSwitch
                  checked={hyperRelay}
                  onChange={setHyperRelay}
                  label={isZh ? "澎湃智联跨设备协同" : "HyperConnect Cross-Device Relay"}
                  description={
                    isZh
                      ? "允许手机应用卡片、通知与音频在平板、笔记本及 SU7 车机间自由流转"
                      : "Relay phone apps, notifications, and audio smoothly across tablet, laptop, and SU7"
                  }
                />
              </div>
              <div className="p-5" style={{ borderColor: "var(--mi-border)" }}>
                <MiSwitch
                  checked={carAutoUnlock}
                  onChange={setCarAutoUnlock}
                  label={isZh ? "UWB 无感数字车钥匙" : "UWB Hands-Free Car Key"}
                  description={
                    isZh
                      ? "携带手机靠近 Xiaomi SU7 自动解锁并唤醒个人座椅与后视镜记忆"
                      : "Automatically unlock Xiaomi SU7 and load personal seat profile on approach"
                  }
                />
              </div>
              <div className="p-5" style={{ borderColor: "var(--mi-border)" }}>
                <MiSwitch
                  checked={magazineDepth}
                  onChange={setMagazineDepth}
                  label={isZh ? "杂志锁屏实时景深特效" : "Magazine Lockscreen Live Depth"}
                  description={
                    isZh
                      ? "智能识别壁纸主体轮廓，将大字号时钟自然置于前景景深之后"
                      : "Intelligently layer oversized lockscreen numerals behind foreground wallpaper subjects"
                  }
                />
              </div>
              <div className="p-5" style={{ borderColor: "var(--mi-border)" }}>
                <MiSwitch
                  checked={aliveGlass}
                  onChange={setAliveGlass}
                  label={isZh ? "灵动控制中心高级毛玻璃" : "Alive Control Center Frosted Glass"}
                  description={
                    isZh
                      ? "开启高刷新率实时光影模糊与磁贴微弹反馈"
                      : "Enable real-time frosted backdrop blur and responsive spring tiles"
                  }
                />
              </div>
            </MiCard>
          </div>
        )}
      </div>
    </div>
  );
}
