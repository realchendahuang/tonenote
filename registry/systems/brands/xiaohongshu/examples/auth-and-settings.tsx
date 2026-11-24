import { CheckCircle2, QrCode, ShieldCheck, Smartphone } from "lucide-react";
import * as React from "react";
import {
  RedNoteMark,
  XhsBadge,
  XhsButton,
  XhsCard,
  XhsIcon,
  XhsSwitch,
  XhsTextField,
} from "../primitives";

export default function XiaohongshuAuthAndSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [view, setView] = React.useState<"auth" | "prefs">("auth");

  // Phone + SMS Verification Form
  const [phone, setPhone] = React.useState("");
  const [smsCode, setSmsCode] = React.useState("");
  const [countdown, setCountdown] = React.useState(0);
  const [phoneErr, setPhoneErr] = React.useState<string | undefined>();
  const [codeErr, setCodeErr] = React.useState<string | undefined>();
  const [signedIn, setSignedIn] = React.useState(false);

  // Profile & Privacy Preferences
  const [nickname, setNickname] = React.useState(isZh ? "林栖日常" : "LinQi Daily");
  const [redId, setRedId] = React.useState("2849103");
  const [showLocation, setShowLocation] = React.useState(true);
  const [privateCollect, setPrivateCollect] = React.useState(false);
  const [allowPhotoComment, setAllowPhotoComment] = React.useState(true);
  const [savedNotice, setSavedNotice] = React.useState(false);

  React.useEffect(() => {
    if (countdown <= 0) return;
    const t = window.setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => window.clearTimeout(t);
  }, [countdown]);

  const validatePhone = (val: string) => {
    const clean = val.trim();
    if (!clean) return isZh ? "请输入手机号" : "Enter your mobile number";
    if (!/^\d{11}$/.test(clean)) return isZh ? "请输入 11 位有效手机号" : "Enter a valid 11-digit mobile number";
    return undefined;
  };

  const requestCode = () => {
    const err = validatePhone(phone);
    setPhoneErr(err);
    if (!err) setCountdown(60);
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const err1 = validatePhone(phone);
    const err2 = !/^\d{6}$/.test(smsCode.trim())
      ? isZh
        ? "请输入 6 位数字验证码"
        : "Enter the 6-digit SMS code"
      : undefined;
    setPhoneErr(err1);
    setCodeErr(err2);
    if (!err1 && !err2) {
      setSignedIn(true);
    }
  };

  return (
    <div
      className="flex min-h-[680px] flex-col justify-between px-4 pt-8 pb-24 sm:px-8"
      style={{
        backgroundColor: "var(--xhs-bg-canvas)",
        color: "var(--xhs-ink)",
        fontFamily: "var(--xhs-font-sans)",
      }}
    >
      {/* Top Mode Pill Switcher */}
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span style={{ color: "var(--xhs-primary)" }}>
            <RedNoteMark className="h-7 w-7" />
          </span>
          <span
            className="text-[16px] font-bold"
            style={{ fontFamily: "var(--xhs-font-display)" }}
          >
            {isZh ? "小红书" : "RED"}
          </span>
        </div>

        <div
          className="inline-flex items-center p-0.5 text-[12.5px]"
          style={{
            borderRadius: "var(--xhs-radius-pill)",
            backgroundColor: "var(--xhs-bg-pill)",
            border: "1px solid var(--xhs-border)",
          }}
        >
          {(
            [
              { id: "auth", zh: "扫码与手机号登录", en: "Sign In" },
              { id: "prefs", zh: "隐私与主页设置", en: "Privacy & Profile" },
            ] as const
          ).map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setView(item.id)}
                className="xhs-control cursor-pointer px-3.5 py-1 font-medium"
                style={{
                  borderRadius: "var(--xhs-radius-pill)",
                  backgroundColor: active ? "var(--xhs-bg-elevated)" : "transparent",
                  color: active ? "var(--xhs-ink)" : "var(--xhs-ink-muted)",
                  boxShadow: active ? "var(--xhs-shadow-card)" : "none",
                }}
              >
                {isZh ? item.zh : item.en}
              </button>
            );
          })}
        </div>
      </div>

      {view === "auth" ? (
        /* Signature Xiaohongshu Split QR + RED Pill SMS Login Dialog */
        <div className="mx-auto my-auto w-full max-w-[780px] py-8">
          <div
            className="grid overflow-hidden border md:grid-cols-[0.95fr_1.15fr]"
            style={{
              borderRadius: "var(--xhs-radius-modal)",
              backgroundColor: "var(--xhs-bg-elevated)",
              borderColor: "var(--xhs-border)",
              boxShadow: "var(--xhs-shadow-modal)",
            }}
          >
            {/* Left QR Quick-Scan Column */}
            <div
              className="flex flex-col items-center justify-center space-y-5 border-b p-7 text-center md:border-r md:border-b-0"
              style={{
                borderColor: "var(--xhs-border)",
                backgroundColor: "var(--xhs-bg-surface)",
              }}
            >
              <div className="space-y-1.5">
                <XhsBadge tone="brand">
                  <XhsIcon icon={QrCode} size="xs" />
                  <span>{isZh ? "登录后推荐更懂你" : "Personalized Feed"}</span>
                </XhsBadge>
                <h2
                  className="pt-1 text-[17px] font-semibold"
                  style={{ fontFamily: "var(--xhs-font-display)" }}
                >
                  {isZh ? "App 扫码安全登录" : "Scan with Mobile App"}
                </h2>
              </div>

              <div
                className="flex h-36 w-36 items-center justify-center border p-3.5"
                style={{
                  borderRadius: "var(--xhs-radius-card)",
                  borderColor: "var(--xhs-border)",
                  backgroundColor: "var(--xhs-bg-elevated)",
                }}
              >
                <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
                  <rect x="4" y="4" width="18" height="18" rx="4" fill="none" stroke="currentColor" strokeWidth="3.5" />
                  <rect x="10" y="10" width="6" height="6" rx="1.5" fill="currentColor" />
                  <rect x="42" y="4" width="18" height="18" rx="4" fill="none" stroke="currentColor" strokeWidth="3.5" />
                  <rect x="48" y="10" width="6" height="6" rx="1.5" fill="currentColor" />
                  <rect x="4" y="42" width="18" height="18" rx="4" fill="none" stroke="currentColor" strokeWidth="3.5" />
                  <rect x="10" y="48" width="6" height="6" rx="1.5" fill="currentColor" />
                  <rect x="27" y="27" width="10" height="10" rx="3" fill="var(--xhs-primary)" />
                  <rect x="42" y="28" width="6" height="6" rx="1.5" fill="currentColor" />
                  <rect x="28" y="44" width="6" height="6" rx="1.5" fill="currentColor" />
                  <rect x="42" y="42" width="14" height="6" rx="1.5" fill="currentColor" />
                  <rect x="48" y="52" width="8" height="8" rx="1.5" fill="currentColor" />
                </svg>
              </div>

              <XhsButton variant="soft" size="sm" onClick={() => setSignedIn(true)}>
                <XhsIcon icon={Smartphone} size="xs" />
                <span>{isZh ? "模拟扫码一键登录" : "Simulate Quick Scan"}</span>
              </XhsButton>

              <p className="text-[12px]" style={{ color: "var(--xhs-ink-muted)" }}>
                {isZh ? "打开小红书 App · 扫一扫即刻同步收藏夹" : "Sync your saved boards and drafts instantly"}
              </p>
            </div>

            {/* Right RED Pill Phone Verification Form */}
            <form onSubmit={handleSignIn} noValidate className="flex flex-col justify-center space-y-4 p-7 sm:p-8">
              <div className="space-y-1">
                <h1
                  className="text-[20px] font-semibold tracking-[-0.02em]"
                  style={{ fontFamily: "var(--xhs-font-display)" }}
                >
                  {isZh ? "手机号登录" : "Phone Sign-In"}
                </h1>
                <p className="text-[12.5px]" style={{ color: "var(--xhs-ink-muted)" }}>
                  {isZh ? "未注册手机号验证通过后将自动创建账号" : "New numbers create a profile automatically"}
                </p>
              </div>

              {signedIn ? (
                <div
                  className="xhs-fade-up flex items-center gap-2 px-3.5 py-2.5 text-[13px]"
                  style={{
                    borderRadius: "var(--xhs-radius-md)",
                    backgroundColor: "var(--xhs-success-soft)",
                    color: "var(--xhs-success-ink)",
                  }}
                >
                  <XhsIcon icon={CheckCircle2} size="sm" />
                  <span>{isZh ? "登录成功，欢迎回到发现页。" : "Signed in — welcome back to Explore."}</span>
                </div>
              ) : null}

              <XhsTextField
                id="xhs-auth-phone"
                pill
                prefix="+86"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (phoneErr) setPhoneErr(undefined);
                }}
                placeholder={isZh ? "请输入手机号" : "Enter mobile number"}
                error={phoneErr}
              />

              <XhsTextField
                id="xhs-auth-code"
                pill
                inputMode="numeric"
                maxLength={6}
                value={smsCode}
                onChange={(e) => {
                  setSmsCode(e.target.value);
                  if (codeErr) setCodeErr(undefined);
                }}
                placeholder={isZh ? "输入 6 位验证码" : "6-digit SMS code"}
                error={codeErr}
                suffix={
                  <button
                    type="button"
                    disabled={countdown > 0}
                    onClick={requestCode}
                    className={`xhs-control border-l pl-3 text-[12.5px] font-medium ${
                      countdown > 0 ? "cursor-not-allowed opacity-55" : "cursor-pointer hover:opacity-80"
                    }`}
                    style={{
                      borderColor: "var(--xhs-border)",
                      color: "var(--xhs-primary-text)",
                    }}
                  >
                    {countdown > 0 ? `${countdown}s` : isZh ? "获取验证码" : "Get code"}
                  </button>
                }
              />

              <XhsButton type="submit" variant="primary" size="lg" pill className="mt-1 w-full">
                {isZh ? "登录" : "Sign In"}
              </XhsButton>

              <p className="text-center text-[11.5px] leading-[1.6]" style={{ color: "var(--xhs-ink-muted)" }}>
                {isZh
                  ? "登录即表示同意《用户协议》《隐私政策》及社区自律公约"
                  : "By continuing you accept the Terms of Service and Community Guidelines"}
              </p>
            </form>
          </div>
        </div>
      ) : (
        /* Profile & Privacy Controls */
        <div className="mx-auto my-6 w-full max-w-3xl space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1
                className="text-[20px] font-semibold tracking-[-0.02em]"
                style={{ fontFamily: "var(--xhs-font-display)" }}
              >
                {isZh ? "个人主页与隐私偏好" : "Profile & Privacy Preferences"}
              </h1>
              <p className="mt-1 text-[13px]" style={{ color: "var(--xhs-ink-muted)" }}>
                {isZh ? "管理笔记展示权限、收藏夹可见范围与互动通知" : "Control note visibility, boards, and comment replies"}
              </p>
            </div>
            <XhsBadge tone="success">
              <XhsIcon icon={ShieldCheck} size="xs" />
              <span>{isZh ? "隐私保护已开启" : "Privacy Guard On"}</span>
            </XhsBadge>
          </div>

          <XhsCard elevated className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <XhsTextField
                id="xhs-pref-name"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                label={isZh ? "昵称" : "Display Name"}
              />
              <XhsTextField
                id="xhs-pref-id"
                prefix="RED"
                value={redId}
                onChange={(e) => setRedId(e.target.value)}
                label={isZh ? "小红书号" : "RED ID"}
              />
            </div>
            <div className="flex items-center justify-end gap-3">
              {savedNotice ? (
                <span className="text-[12.5px] font-medium" style={{ color: "var(--xhs-success-ink)" }}>
                  {isZh ? "资料已保存" : "Saved"}
                </span>
              ) : null}
              <XhsButton
                variant="primary"
                size="sm"
                onClick={() => {
                  setSavedNotice(true);
                  window.setTimeout(() => setSavedNotice(false), 1800);
                }}
              >
                {isZh ? "保存修改" : "Save Profile"}
              </XhsButton>
            </div>
          </XhsCard>

          <XhsCard elevated className="space-y-5">
            <XhsSwitch
              checked={allowPhotoComment}
              onChange={setAllowPhotoComment}
              label={isZh ? "允许评论区带图分享" : "Allow photo comments"}
              description={
                isZh
                  ? "读者可在你的笔记下方上传同款打卡图片"
                  : "Let readers reply with photos under your lifestyle notes"
              }
            />
            <div className="border-t pt-4" style={{ borderColor: "var(--xhs-border)" }}>
              <XhsSwitch
                checked={privateCollect}
                onChange={setPrivateCollect}
                label={isZh ? "默认收藏夹仅自己可见" : "Keep default saved board private"}
                description={
                  isZh
                    ? "开启后他人访问你的主页时不会看到默认收藏夹内容"
                    : "Hide your default saved notes from public profile visitors"
                }
              />
            </div>
            <div className="border-t pt-4" style={{ borderColor: "var(--xhs-border)" }}>
              <XhsSwitch
                checked={showLocation}
                onChange={setShowLocation}
                label={isZh ? "笔记发布时自动关联城市灵感" : "Tag city inspiration on new notes"}
                description={
                  isZh
                    ? "方便同城用户发现你的咖啡探店与手作分享"
                    : "Help nearby readers discover local cafe and craft recommendations"
                }
              />
            </div>
          </XhsCard>
        </div>
      )}

      <footer className="pt-4 text-center text-[11.5px]" style={{ color: "var(--xhs-ink-muted)" }}>
        {isZh ? "小红书 · 标记我的生活" : "Xiaohongshu (RED) · Inspire Lives"}
      </footer>
    </div>
  );
}
