import { Check, KeyRound, Mail, ShieldCheck, Sliders } from "lucide-react";
import * as React from "react";
import {
  RadixAlert,
  RadixBadge,
  RadixButton,
  RadixCard,
  type RadixCardVariant,
  RadixInput,
  RadixSegmented,
  RadixSwitch,
  ScaleFrameMark,
} from "../primitives";

export default function RadixAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [authTab, setAuthTab] = React.useState<"token" | "email">("token");
  const [token, setToken] = React.useState("sf_iris_12step_9b4e");
  const [email, setEmail] = React.useState("systems@scaleframe.demo");
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [signedIn, setSignedIn] = React.useState(false);

  const [panelBg, setPanelBg] = React.useState<"translucent" | "solid">("translucent");
  const [defaultCard, setDefaultCard] = React.useState<RadixCardVariant>("surface");
  const [keyboardHints, setKeyboardHints] = React.useState(true);
  const [highContrastText, setHighContrastText] = React.useState(true);
  const [savedNotice, setSavedNotice] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authTab === "token" && !token.startsWith("sf_")) {
      setErrorMsg(
        isZh
          ? "工坊访问令牌必须以 sf_ 前缀开头（例如 sf_iris_...）。"
          : "Studio access tokens must start with the sf_ prefix (e.g. sf_iris_...)."
      );
      setSignedIn(false);
      return;
    }
    if (authTab === "email" && !email.includes("@")) {
      setErrorMsg(
        isZh ? "请输入有效的工程团队邮箱地址。" : "Enter a valid engineering email address."
      );
      setSignedIn(false);
      return;
    }
    setErrorMsg(null);
    setSignedIn(true);
  };

  const handleSave = () => {
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1600);
  };

  const effectiveCardVariant: RadixCardVariant = panelBg === "translucent" ? "surface" : "classic";

  return (
    <div
      style={{
        backgroundColor: "var(--rdx-bg-canvas)",
        backgroundImage: "var(--rdx-glass-glow)",
        color: "var(--rdx-ink)",
        fontFamily: "var(--rdx-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{ borderColor: "var(--rdx-border)" }}
        className="rdx-glass border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ScaleFrameMark className="h-6 w-6" />
            <span className="text-sm font-bold">
              {isZh ? "ScaleFrame · 鉴权与 Theme 全局配置" : "ScaleFrame · Auth & Theme Settings"}
            </span>
          </div>
          <RadixBadge tone="iris" variant="soft">
            accentColor=&quot;iris&quot;
          </RadixBadge>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Studio Auth Card */}
          <RadixCard variant={effectiveCardVariant} className="space-y-4 p-5 lg:col-span-6">
            <div
              style={{ borderColor: "var(--rdx-border)" }}
              className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
            >
              <h1 className="inline-flex items-center gap-1.5 text-base font-bold">
                <ShieldCheck size={16} style={{ color: "var(--rdx-primary-ink)" }} />
                <span>{isZh ? "工坊身份验证" : "Studio Authentication"}</span>
              </h1>
              <RadixSegmented
                ariaLabel="Auth method"
                value={authTab}
                onChange={(next) => {
                  setAuthTab(next);
                  setErrorMsg(null);
                  setSignedIn(false);
                }}
                options={[
                  { value: "token", label: isZh ? "访问令牌" : "Token" },
                  { value: "email", label: isZh ? "团队邮箱" : "Email" },
                ]}
              />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {authTab === "token" ? (
                <RadixInput
                  label={isZh ? "ScaleFrame 访问令牌" : "ScaleFrame Access Token"}
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  error={errorMsg}
                  helperText={
                    isZh
                      ? '尝试移除 sf_ 前缀并提交，验证 Ruby 错误边框与 role="alert" 语义反馈。'
                      : 'Remove the sf_ prefix and submit to verify Ruby error border and role="alert" feedback.'
                  }
                />
              ) : (
                <RadixInput
                  type="email"
                  label={isZh ? "工程团队邮箱" : "Team Email"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={errorMsg}
                  helperText={
                    isZh
                      ? "支持 WebAuthn 硬件密钥与一次性登录校验码。"
                      : "Supports WebAuthn hardware keys and one-time sign-in codes."
                  }
                />
              )}

              <div className="flex flex-wrap items-center gap-2">
                <RadixButton type="submit" variant="classic" size="sm">
                  {authTab === "token" ? <KeyRound size={13} /> : <Mail size={13} />}
                  <span>{isZh ? "验证并进入工坊" : "Authenticate"}</span>
                </RadixButton>
                <RadixButton
                  type="button"
                  variant="soft"
                  size="sm"
                  onClick={() => {
                    if (authTab === "token") setToken("bad_token");
                    else setEmail("invalid-address");
                    setSignedIn(false);
                  }}
                >
                  <span>{isZh ? "填入错误样例" : "Test Invalid Input"}</span>
                </RadixButton>
              </div>
            </form>

            {signedIn && (
              <RadixAlert
                tone="success"
                title={isZh ? "工坊会话已鉴权" : "Studio Session Authenticated"}
              >
                {isZh
                  ? "已载入 Slate 12 阶中性梯、Iris 强调色与当前 panelBackground 材质偏好。"
                  : "Loaded 12-step Slate scale, Iris accent, and active panelBackground preference."}
              </RadixAlert>
            )}
          </RadixCard>

          {/* Right: <Theme> Panel Background & Material Settings */}
          <RadixCard variant={effectiveCardVariant} className="space-y-4 p-5 lg:col-span-6">
            <div
              style={{ borderColor: "var(--rdx-border)" }}
              className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
            >
              <h2 className="inline-flex items-center gap-1.5 text-base font-bold">
                <Sliders size={15} style={{ color: "var(--rdx-primary-ink)" }} />
                <span>{isZh ? "Theme 材质与键盘偏好" : "Theme Material & Keyboard Prefs"}</span>
              </h2>
              <RadixBadge tone="indigo" variant="surface">
                {panelBg}
              </RadixBadge>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1.5">
                <div style={{ color: "var(--rdx-ink-secondary)" }} className="text-xs font-medium">
                  panelBackground
                </div>
                <RadixSegmented
                  ariaLabel="Panel background mode"
                  value={panelBg}
                  onChange={setPanelBg}
                  options={[
                    { value: "translucent", label: "translucent" },
                    { value: "solid", label: "solid" },
                  ]}
                />
              </div>
              <div className="space-y-1.5">
                <div style={{ color: "var(--rdx-ink-secondary)" }} className="text-xs font-medium">
                  {isZh ? "默认卡片材质" : "Default Card"}
                </div>
                <RadixSegmented
                  ariaLabel="Default card variant"
                  value={defaultCard}
                  onChange={setDefaultCard}
                  options={[
                    { value: "classic", label: "classic" },
                    { value: "surface", label: "surface" },
                    { value: "soft", label: "soft" },
                  ]}
                />
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--rdx-bg-subtle)",
                borderColor: "var(--rdx-border)",
                borderRadius: "var(--rdx-radius-4)",
              }}
              className="space-y-3 border p-3.5"
            >
              <RadixSwitch
                checked={keyboardHints}
                onChange={setKeyboardHints}
                label={isZh ? "显示快捷键徽标（Kbd）" : "Show Keyboard Shortcut Hints"}
                description={
                  isZh
                    ? "在导航项、命令表与色阶步进按钮旁保留清晰的 <kbd> 键帽提示。"
                    : "Render crisp <kbd> keycaps alongside command rows and scale steppers."
                }
              />
              <RadixSwitch
                checked={highContrastText}
                onChange={setHighContrastText}
                label={isZh ? "强制 Step 11/12 高对比文本" : "Enforce Step 11/12 Contrast Floor"}
                description={
                  isZh
                    ? "确保亮暗极性下所有正文、辅文及半透明 soft 徽章严格满足 >= 4.5:1。"
                    : "Guarantees >= 4.5:1 across body text, muted metadata, and alpha-composited soft badges."
                }
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <RadixButton variant="classic" size="sm" onClick={handleSave}>
                <Check size={13} />
                <span>{isZh ? "保存 Theme 配置" : "Save Theme Config"}</span>
              </RadixButton>
              {savedNotice && (
                <RadixBadge tone="success" variant="surface">
                  {isZh ? "已写入 Theme Provider" : "Saved to Theme Provider"}
                </RadixBadge>
              )}
            </div>
          </RadixCard>
        </div>
      </main>
    </div>
  );
}
