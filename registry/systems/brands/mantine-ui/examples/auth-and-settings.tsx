import { KeyRound, Mail, ShieldCheck, Sliders } from "lucide-react";
import * as React from "react";
import {
  MantineAlert,
  MantineBadge,
  MantineButton,
  type MantineButtonVariant,
  MantineInput,
  MantinePaper,
  MantineSegmented,
  MantineSwitch,
  OpenForgeMark,
} from "../primitives";

export default function MantineAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [authTab, setAuthTab] = React.useState<"token" | "email">("token");
  const [cliToken, setCliToken] = React.useState("of_live_98a2c4f019");
  const [email, setEmail] = React.useState("dev@openforge.demo");
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [signedIn, setSignedIn] = React.useState(false);

  const [defaultVariant, setDefaultVariant] = React.useState<MantineButtonVariant>("filled");
  const [focusAlways, setFocusAlways] = React.useState(true);
  const [autoContrast, setAutoContrast] = React.useState(true);
  const [respectMotion, setRespectMotion] = React.useState(true);
  const [savedToast, setSavedToast] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authTab === "token" && !cliToken.startsWith("of_")) {
      setErrorMsg(
        isZh
          ? "CLI 令牌必须以 of_ 前缀开头（例如 of_live_...）。"
          : "CLI tokens must begin with the of_ prefix (e.g. of_live_...)."
      );
      setSignedIn(false);
      return;
    }
    if (authTab === "email" && !email.includes("@")) {
      setErrorMsg(isZh ? "请输入有效的开发者邮箱地址。" : "Enter a valid developer email address.");
      setSignedIn(false);
      return;
    }
    setErrorMsg(null);
    setSignedIn(true);
  };

  const handleSavePrefs = () => {
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 1600);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--mnt-bg-canvas)",
        color: "var(--mnt-ink)",
        fontFamily: "var(--mnt-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--mnt-bg-surface)",
          borderColor: "var(--mnt-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <OpenForgeMark className="h-6 w-6" />
            <span className="text-sm font-bold">
              {isZh ? "OpenForge · 开发者鉴权与主题配置" : "OpenForge · Dev Auth & ThemeProvider"}
            </span>
          </div>
          <MantineBadge tone="blue">Provider v7</MantineBadge>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Developer Authentication Card */}
          <MantinePaper className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--mnt-border)] pb-3">
              <h1 className="inline-flex items-center gap-1.5 text-base font-semibold">
                <ShieldCheck size={16} style={{ color: "var(--mnt-primary-ink)" }} />
                <span>{isZh ? "工作区身份登录" : "Workspace Sign-In"}</span>
              </h1>
              <MantineSegmented
                ariaLabel="Authentication mode"
                value={authTab}
                onChange={(next) => {
                  setAuthTab(next);
                  setErrorMsg(null);
                  setSignedIn(false);
                }}
                options={[
                  { value: "token", label: isZh ? "CLI 令牌" : "CLI Token" },
                  { value: "email", label: isZh ? "开发者邮箱" : "Email" },
                ]}
              />
            </div>

            {errorMsg ? (
              <MantineAlert tone="danger" title={isZh ? "凭据校验失败" : "Validation Error"}>
                {errorMsg}
              </MantineAlert>
            ) : null}

            {signedIn ? (
              <MantineAlert tone="success" title={isZh ? "会话已签发" : "Session Issued"}>
                {isZh
                  ? "已通过作用域鉴权并挂载 Open Color 亮暗主题变量。"
                  : "Workspace scope verified with Open Color dual-polarity tokens attached."}
              </MantineAlert>
            ) : null}

            <form onSubmit={handleSubmit} className="space-y-4">
              {authTab === "token" ? (
                <MantineInput
                  id="mnt-auth-token"
                  label={isZh ? "作用域 CLI 令牌" : "Scoped CLI Access Token"}
                  description={
                    isZh
                      ? "前缀需为 of_，可清空前缀测试报错态"
                      : "Must begin with of_ — edit prefix to preview error alert"
                  }
                  value={cliToken}
                  onChange={setCliToken}
                  leftSection={<KeyRound size={14} />}
                  error={errorMsg ?? undefined}
                />
              ) : (
                <MantineInput
                  id="mnt-auth-email"
                  type="email"
                  label={isZh ? "工程团队邮箱" : "Engineering Team Email"}
                  description={
                    isZh ? "支持企业 OIDC 单点登录路由" : "Routes automatically to team OIDC SSO"
                  }
                  value={email}
                  onChange={setEmail}
                  leftSection={<Mail size={14} />}
                  error={errorMsg ?? undefined}
                />
              )}

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <MantineButton type="submit" variant={defaultVariant} size="md">
                  <span>{isZh ? "验证并进入工作区" : "Verify & Sign In"}</span>
                </MantineButton>
                <MantineButton
                  variant="subtle"
                  size="md"
                  onClick={() => {
                    if (authTab === "token") {
                      setCliToken("invalid_key");
                    } else {
                      setEmail("invalid-email");
                    }
                    setErrorMsg(
                      isZh
                        ? "已填入无效示例，点击登录按钮查看行内校验提示。"
                        : "Populated invalid sample — submit to inspect inline alert."
                    );
                    setSignedIn(false);
                  }}
                >
                  {isZh ? "模拟错误" : "Test Error"}
                </MantineButton>
              </div>
            </form>
          </MantinePaper>

          {/* Right: MantineProvider Theme Preferences */}
          <MantinePaper className="space-y-4 p-5 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[var(--mnt-border)] pb-3">
              <h2 className="inline-flex items-center gap-1.5 text-base font-semibold">
                <Sliders size={16} style={{ color: "var(--mnt-primary-ink)" }} />
                <span>{isZh ? "ThemeProvider 全局偏好" : "ThemeProvider Defaults"}</span>
              </h2>
              {savedToast ? (
                <MantineBadge tone="success">{isZh ? "已保存" : "Saved"}</MantineBadge>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[var(--mnt-ink)]">
                {isZh ? "主提交按钮默认变体" : "Default Primary Button Variant"}
              </div>
              <MantineSegmented
                ariaLabel="Default primary button variant"
                value={defaultVariant}
                onChange={setDefaultVariant}
                options={[
                  { value: "filled", label: "filled" },
                  { value: "light", label: "light" },
                  { value: "outline", label: "outline" },
                ]}
              />
            </div>

            <div className="space-y-3.5 border-t border-[var(--mnt-border)] pt-3">
              <MantineSwitch
                checked={focusAlways}
                onChange={setFocusAlways}
                label={isZh ? "始终保留双层键盘焦点环" : "Always show dual-offset focus ring"}
                description={
                  isZh
                    ? "保证鼠标与键盘用户在炭黑暗色与浅色背景均清晰可见聚焦位置。"
                    : "Keeps keyboard focus unmistakably legible on both light and charcoal surfaces."
                }
              />
              <MantineSwitch
                checked={autoContrast}
                onChange={setAutoContrast}
                label={
                  isZh
                    ? "启用浅色主按钮自适应文字 (autoContrast)"
                    : "Enable autoContrast button text"
                }
                description={
                  isZh
                    ? "选用亮色系主色（如 lime 或 yellow）时自动切换深色按钮文字。"
                    : "Automatically flips filled button labels to dark ink when using bright hues like lime or yellow."
                }
              />
              <MantineSwitch
                checked={respectMotion}
                onChange={setRespectMotion}
                label={isZh ? "遵循系统减弱动态效果" : "Respect prefers-reduced-motion"}
                description={
                  isZh
                    ? "减弱动效模式下将 Spotlight 弹窗与按钮过渡压缩至 0.01ms。"
                    : "Collapses Spotlight entrance and press transitions to 0.01ms when enabled."
                }
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[var(--mnt-border)] pt-3">
              <MantineButton
                variant="default"
                size="sm"
                onClick={() => {
                  setDefaultVariant("filled");
                  setFocusAlways(true);
                  setAutoContrast(true);
                  setRespectMotion(true);
                }}
              >
                {isZh ? "恢复默认" : "Reset"}
              </MantineButton>
              <MantineButton variant="filled" size="sm" onClick={handleSavePrefs}>
                {isZh ? "保存 Provider 配置" : "Save Provider Config"}
              </MantineButton>
            </div>
          </MantinePaper>
        </div>
      </main>
    </div>
  );
}
