import { CheckCircle2, QrCode, ShieldCheck, Smartphone } from "lucide-react";
import * as React from "react";
import {
  BiliBadge,
  BiliButton,
  BiliCard,
  BiliIcon,
  BiliScreenMark,
  BiliSwitch,
  BiliTextField,
} from "../primitives";

export default function BilibiliAuthAndSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [view, setView] = React.useState<"auth" | "player">("auth");
  const [loginMode, setLoginMode] = React.useState<"sms" | "password">("sms");

  // Auth Form State
  const [phone, setPhone] = React.useState("");
  const [code, setCode] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [countdown, setCountdown] = React.useState(0);
  const [phoneError, setPhoneError] = React.useState<string | undefined>();
  const [secretError, setSecretError] = React.useState<string | undefined>();
  const [signedIn, setSignedIn] = React.useState(false);

  // Player & Danmaku Preferences
  const [defaultQuality, setDefaultQuality] = React.useState<"1080P60" | "4K">("1080P60");
  const [smartMask, setSmartMask] = React.useState(true);
  const [blockDuplicate, setBlockDuplicate] = React.useState(true);
  const [autoNext, setAutoNext] = React.useState(true);
  const [preferHotComments, setPreferHotComments] = React.useState(false);

  React.useEffect(() => {
    if (countdown <= 0) return;
    const t = window.setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => window.clearTimeout(t);
  }, [countdown]);

  const validatePhone = (val: string) => {
    const clean = val.trim();
    if (!clean) return isZh ? "请输入手机号" : "Enter your phone number";
    if (!/^\d{11}$/.test(clean)) return isZh ? "请输入 11 位有效手机号" : "Enter a valid 11-digit phone number";
    return undefined;
  };

  const sendCode = () => {
    const err = validatePhone(phone);
    setPhoneError(err);
    if (!err) setCountdown(60);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const err1 = validatePhone(phone);
    const err2 =
      loginMode === "sms"
        ? !/^\d{6}$/.test(code.trim())
          ? isZh
            ? "请输入 6 位短信验证码"
            : "Enter the 6-digit SMS code"
          : undefined
        : password.trim().length < 6
          ? isZh
            ? "密码长度不能少于 6 位"
            : "Password must be at least 6 characters"
          : undefined;
    setPhoneError(err1);
    setSecretError(err2);
    if (!err1 && !err2) {
      setSignedIn(true);
    }
  };

  return (
    <div
      className="flex min-h-[680px] flex-col justify-between px-4 pt-8 pb-24 sm:px-8"
      style={{
        backgroundColor: "var(--bili-bg-canvas)",
        color: "var(--bili-ink)",
        fontFamily: "var(--bili-font-sans)",
      }}
    >
      {/* Top Surface Switcher */}
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <BiliScreenMark className="h-7 w-7" />
          <span
            className="text-[17px] font-bold tracking-[-0.02em]"
            style={{ fontFamily: "var(--bili-font-display)" }}
          >
            bilibili
          </span>
        </div>

        <div
          className="inline-flex items-center p-0.5 text-[12.5px]"
          style={{
            borderRadius: "var(--bili-radius-sm)",
            backgroundColor: "var(--bili-bg-card)",
            border: "1px solid var(--bili-border)",
          }}
        >
          {(
            [
              { id: "auth", zh: "扫码与短信登录", en: "Sign In" },
              { id: "player", zh: "弹幕与播放偏好", en: "Player & Danmaku" },
            ] as const
          ).map((tab) => {
            const active = view === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setView(tab.id)}
                className="bili-control cursor-pointer px-3.5 py-1 font-medium"
                style={{
                  borderRadius: "var(--bili-radius-xs)",
                  backgroundColor: active ? "var(--bili-cyan-soft)" : "transparent",
                  color: active ? "var(--bili-cyan-ink)" : "var(--bili-ink-muted)",
                }}
              >
                {isZh ? tab.zh : tab.en}
              </button>
            );
          })}
        </div>
      </div>

      {view === "auth" ? (
        /* Classic Bilibili Dual-Column QR + SMS/Password Split Modal */
        <div className="mx-auto my-auto w-full max-w-[780px] py-8">
          <div
            className="grid overflow-hidden border md:grid-cols-[0.9fr_1.15fr]"
            style={{
              borderRadius: "var(--bili-radius-lg)",
              backgroundColor: "var(--bili-bg-card)",
              borderColor: "var(--bili-border)",
              boxShadow: "var(--bili-shadow-modal)",
            }}
          >
            {/* Left QR Scan Column */}
            <div
              className="flex flex-col items-center justify-center space-y-4 border-b p-7 text-center md:border-r md:border-b-0"
              style={{ borderColor: "var(--bili-border)" }}
            >
              <div className="flex items-center gap-1.5 text-[15px] font-semibold">
                <span style={{ color: "var(--bili-cyan)" }}>
                  <BiliIcon icon={QrCode} size="sm" />
                </span>
                <span>{isZh ? "扫描二维码登录" : "Scan QR to Sign In"}</span>
              </div>

              <div
                className="flex h-36 w-36 items-center justify-center border p-3"
                style={{
                  borderRadius: "var(--bili-radius-md)",
                  borderColor: "var(--bili-border)",
                  backgroundColor: "var(--bili-bg-pill)",
                }}
              >
                <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
                  <rect x="4" y="4" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="3.5" />
                  <rect x="10" y="10" width="6" height="6" rx="1" fill="var(--bili-cyan)" />
                  <rect x="42" y="4" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="3.5" />
                  <rect x="48" y="10" width="6" height="6" rx="1" fill="var(--bili-pink)" />
                  <rect x="4" y="42" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="3.5" />
                  <rect x="10" y="48" width="6" height="6" rx="1" fill="var(--bili-cyan)" />
                  <rect x="27" y="27" width="10" height="10" rx="2.5" fill="var(--bili-pink)" />
                  <rect x="42" y="28" width="6" height="6" rx="1" fill="currentColor" />
                  <rect x="28" y="44" width="6" height="6" rx="1" fill="currentColor" />
                  <rect x="42" y="42" width="14" height="6" rx="1" fill="currentColor" />
                  <rect x="48" y="52" width="8" height="8" rx="1" fill="currentColor" />
                </svg>
              </div>

              <BiliButton variant="outline" size="sm" onClick={() => setSignedIn(true)}>
                <BiliIcon icon={Smartphone} size="xs" />
                <span>{isZh ? "模拟客户端一键授权" : "One-Tap Mobile Auth"}</span>
              </BiliButton>

              <p className="text-[12px] leading-[1.55]" style={{ color: "var(--bili-ink-muted)" }}>
                {isZh ? "请使用哔哩哔哩客户端扫码，同步追番与历史进度" : "Scan with the Bilibili app to sync watchlist and history"}
              </p>
            </div>

            {/* Right SMS / Password Switchable Form */}
            <form onSubmit={handleLogin} noValidate className="flex flex-col justify-center space-y-4 p-7 sm:p-8">
              {/* Classic Bilibili Cyan Tab Underline Switcher */}
              <div className="flex items-center gap-6 border-b pb-2.5" style={{ borderColor: "var(--bili-border)" }}>
                {(
                  [
                    { id: "sms", zh: "短信登录", en: "SMS Login" },
                    { id: "password", zh: "密码登录", en: "Password" },
                  ] as const
                ).map((item) => {
                  const active = loginMode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setLoginMode(item.id);
                        setSecretError(undefined);
                      }}
                      className="bili-control cursor-pointer text-[15px] font-semibold"
                      style={{
                        color: active ? "var(--bili-cyan-ink)" : "var(--bili-ink-muted)",
                      }}
                    >
                      {isZh ? item.zh : item.en}
                    </button>
                  );
                })}
              </div>

              {signedIn ? (
                <div
                  className="bili-fade-in flex items-center gap-2 px-3.5 py-2.5 text-[13px]"
                  style={{
                    borderRadius: "var(--bili-radius-sm)",
                    backgroundColor: "var(--bili-success-soft)",
                    color: "var(--bili-success-ink)",
                  }}
                >
                  <BiliIcon icon={CheckCircle2} size="sm" />
                  <span>{isZh ? "登录成功，欢迎回到哔哩哔哩！" : "Signed in — welcome back to Bilibili!"}</span>
                </div>
              ) : null}

              <BiliTextField
                id="bili-auth-phone"
                prefix="+86"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (phoneError) setPhoneError(undefined);
                }}
                placeholder={isZh ? "请输入手机号" : "Enter phone number"}
                error={phoneError}
              />

              {loginMode === "sms" ? (
                <BiliTextField
                  id="bili-auth-code"
                  inputMode="numeric"
                  maxLength={6}
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    if (secretError) setSecretError(undefined);
                  }}
                  placeholder={isZh ? "请输入 6 位验证码" : "6-digit SMS code"}
                  error={secretError}
                  suffix={
                    <button
                      type="button"
                      disabled={countdown > 0}
                      onClick={sendCode}
                      className={`bili-control border-l pl-3 text-[12.5px] font-medium ${
                        countdown > 0 ? "cursor-not-allowed opacity-55" : "cursor-pointer hover:opacity-80"
                      }`}
                      style={{
                        borderColor: "var(--bili-border)",
                        color: "var(--bili-cyan-ink)",
                      }}
                    >
                      {countdown > 0 ? `${countdown}s` : isZh ? "获取验证码" : "Get code"}
                    </button>
                  }
                />
              ) : (
                <BiliTextField
                  id="bili-auth-password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (secretError) setSecretError(undefined);
                  }}
                  placeholder={isZh ? "请输入登录密码" : "Enter account password"}
                  error={secretError}
                />
              )}

              <div className="grid grid-cols-2 gap-3 pt-1">
                <BiliButton
                  variant="outline"
                  size="lg"
                  onClick={() => setLoginMode((m) => (m === "sms" ? "password" : "sms"))}
                >
                  {isZh ? "注册账号" : "Register"}
                </BiliButton>
                <BiliButton type="submit" variant="cyan" size="lg">
                  {isZh ? "登录" : "Sign In"}
                </BiliButton>
              </div>

              <p className="text-center text-[11.5px] leading-[1.6]" style={{ color: "var(--bili-ink-muted)" }}>
                {isZh
                  ? "未注册手机号验证后将自动注册，登录即同意用户协议与隐私政策"
                  : "Unregistered numbers auto-enroll upon SMS verification under our Terms"}
              </p>
            </form>
          </div>
        </div>
      ) : (
        /* Player & Danmaku Settings */
        <div className="mx-auto my-6 w-full max-w-3xl space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1
                className="text-[20px] font-bold tracking-[-0.02em]"
                style={{ fontFamily: "var(--bili-font-display)" }}
              >
                {isZh ? "播放器与弹幕护眼设置" : "Player & Danmaku Preferences"}
              </h1>
              <p className="mt-1 text-[13px]" style={{ color: "var(--bili-ink-muted)" }}>
                {isZh
                  ? "自定义默认清晰度、智能防挡字幕、重复弹幕折叠与连播体验"
                  : "Configure default playback resolution, subtitle mask, and danmaku filters"}
              </p>
            </div>
            <BiliBadge tone="cyan">
              <BiliIcon icon={ShieldCheck} size="xs" />
              <span>{isZh ? "弹幕屏蔽库生效" : "Filter Active"}</span>
            </BiliBadge>
          </div>

          <BiliCard className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[13.5px] font-medium">{isZh ? "默认播放清晰度" : "Default Quality"}</div>
                <div className="text-[12px]" style={{ color: "var(--bili-ink-muted)" }}>
                  {isZh ? "在宽带与高刷屏幕下自动优先高帧率" : "Prefer high-frame-rate streams on desktop displays"}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {(["1080P60", "4K"] as const).map((q) => {
                  const active = defaultQuality === q;
                  return (
                    <button
                      key={q}
                      type="button"
                      onClick={() => setDefaultQuality(q)}
                      className="bili-control cursor-pointer px-3 py-1 font-mono text-[12px] font-semibold"
                      style={{
                        borderRadius: "var(--bili-radius-sm)",
                        backgroundColor: active ? "var(--bili-primary-soft)" : "var(--bili-bg-pill)",
                        color: active ? "var(--bili-primary-text)" : "var(--bili-ink-muted)",
                        border: `1px solid ${active ? "var(--bili-primary-border)" : "var(--bili-border)"}`,
                      }}
                    >
                      {q}
                    </button>
                  );
                })}
              </div>
            </div>
          </BiliCard>

          <BiliCard className="space-y-5">
            <BiliSwitch
              checked={smartMask}
              onChange={setSmartMask}
              label={isZh ? "智能防挡字幕与画面主体" : "Smart Subtitle & Subject Mask"}
              description={
                isZh
                  ? "滚动弹幕经过人像与硬字幕区时自动隐入背景，保留画面完整性"
                  : "Automatically masks danmaku behind foreground characters and captions"
              }
            />
            <div className="border-t pt-4" style={{ borderColor: "var(--bili-border)" }}>
              <BiliSwitch
                checked={blockDuplicate}
                onChange={setBlockDuplicate}
                label={isZh ? "合并高频刷屏重复弹幕" : "Collapse repeated spam danmaku"}
                description={
                  isZh
                    ? "高能节点自动合并重复词条，保持屏幕清爽可读"
                    : "Deduplicates rapid burst messages during climax moments"
                }
              />
            </div>
            <div className="border-t pt-4" style={{ borderColor: "var(--bili-border)" }}>
              <BiliSwitch
                checked={autoNext}
                onChange={setAutoNext}
                label={isZh ? "分 P 合集自动无缝连播" : "Auto-advance multi-part playlists"}
                description={
                  isZh
                    ? "当前稿件播放结束后自动切入下一分集"
                    : "Continue straight to the next episode when playback ends"
                }
              />
            </div>
            <div className="border-t pt-4" style={{ borderColor: "var(--bili-border)" }}>
              <BiliSwitch
                checked={preferHotComments}
                onChange={setPreferHotComments}
                label={isZh ? "评论区默认按热度排序" : "Sort comments by top engagement"}
                description={
                  isZh
                    ? "优先展示 UP 主置顶与高赞硬核补充"
                    : "Surface pinned creator notes and top-voted discussions first"
                }
              />
            </div>
          </BiliCard>
        </div>
      )}

      <footer className="pt-4 text-center text-[11.5px]" style={{ color: "var(--bili-ink-muted)" }}>
        {isZh ? "Bilibili · 干杯 ( ゜- ゜)つロ" : "Bilibili · Cheers to Community"}
      </footer>
    </div>
  );
}
