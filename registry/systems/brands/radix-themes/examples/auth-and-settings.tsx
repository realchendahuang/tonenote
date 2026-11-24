import { CheckCircle2, KeyRound, Lock, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  RadixAlert,
  RadixBadge,
  RadixButton,
  RadixCard,
  RadixInput,
  RadixSegmented,
  RadixSwitch,
  ScaleFrameMark,
  type RadixCardVariant,
} from "../primitives";

export default function RadixThemesAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [authMode, setAuthMode] = React.useState<"token" | "email">("email");
  const [credential, setCredential] = React.useState("claire@scaleframe.app");
  const [password, setPassword] = React.useState("••••••••••••");
  const [credErr, setCredErr] = React.useState<string | null>(null);
  const [signedIn, setSignedIn] = React.useState(false);

  const [panelBg, setPanelBg] = React.useState<"translucent" | "solid">("translucent");
  const [cardVariant, setCardVariant] = React.useState<RadixCardVariant>("surface");
  const [prefs, setPrefs] = React.useState({
    compactDensity: false,
    keyboardHints: true,
    auditAlerts: true,
    passkeyOnly: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = credential.trim();
    if (authMode === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      setCredErr(
        isZh ? "请输入有效的工作区邮箱地址。" : "Please enter a valid work email address."
      );
      setSignedIn(false);
      return;
    }
    if (authMode === "token" && val.length < 12) {
      setCredErr(
        isZh
          ? "个人访问令牌长度不能少于 12 位。"
          : "Personal access token must be at least 12 characters."
      );
      setSignedIn(false);
      return;
    }
    setCredErr(null);
    setSignedIn(true);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--rdx-bg-canvas)",
        backgroundImage: panelBg === "translucent" ? "var(--rdx-glass-glow)" : "none",
        color: "var(--rdx-ink)",
        fontFamily: "var(--rdx-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        <header
          style={{ borderColor: "var(--rdx-border)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        >
          <div className="flex items-center gap-2.5">
            <ScaleFrameMark className="h-7 w-7" />
            <div>
              <h1 className="text-lg font-bold tracking-[-0.025em]">
                {isZh ? "ScaleFrame 账户登录与偏好设置" : "Workspace Sign-In & Preferences"}
              </h1>
              <p style={{ color: "var(--rdx-ink-muted)" }} className="text-xs">
                {isZh
                  ? "管理团队会话鉴权、工作区外观材质与键盘快捷提示。"
                  : "Manage workspace sign-in, interface appearance, and security controls."}
              </p>
            </div>
          </div>
          <RadixBadge variant="soft" tone={signedIn ? "success" : "iris"} dot>
            {signedIn ? (isZh ? "会话已验证" : "Session Verified") : "SSO Ready"}
          </RadixBadge>
        </header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Clean Workspace Sign-In Card */}
          <RadixCard
            variant={cardVariant}
            title={isZh ? "登录 ScaleFrame 工作区" : "Sign in to ScaleFrame"}
            subtitle={
              isZh
                ? "支持工作邮箱密码登录或 CI/CD 个人访问令牌鉴权"
                : "Authenticate with your team email or scoped personal access token"
            }
            action={<Lock size={14} style={{ color: "var(--rdx-ink-muted)" }} />}
            className="lg:col-span-6"
          >
            <div className="space-y-4 p-5">
              <RadixSegmented
                ariaLabel={isZh ? "登录方式" : "Sign-in method"}
                value={authMode}
                onChange={(m) => {
                  setAuthMode(m);
                  setCredErr(null);
                  setSignedIn(false);
                  setCredential(m === "email" ? "claire@scaleframe.app" : "sf_live_98f2a41c09e4");
                }}
                options={[
                  { value: "email", label: isZh ? "团队邮箱" : "Team Email" },
                  { value: "token", label: isZh ? "访问令牌" : "Access Token" },
                ]}
              />

              <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                <RadixInput
                  label={
                    authMode === "email"
                      ? isZh
                        ? "工作邮箱"
                        : "Work Email"
                      : "Personal Access Token"
                  }
                  value={credential}
                  onChange={(e) => setCredential(e.target.value)}
                  error={credErr ?? undefined}
                  hint={
                    authMode === "email"
                      ? isZh
                        ? "已开启企业域名单点登录自动识别。"
                        : "Enterprise SAML SSO is detected automatically by domain."
                      : isZh
                        ? "令牌需具备 workspace:read 权限。"
                        : "Requires workspace:read scope."
                  }
                />

                {authMode === "email" && (
                  <RadixInput
                    label={isZh ? "密码" : "Password"}
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                )}

                {signedIn && (
                  <RadixAlert
                    tone="success"
                    title={isZh ? "欢迎回到 ScaleFrame" : "Signed in successfully"}
                  >
                    {isZh
                      ? "已载入您的工作区会话、外观材质与键盘快捷偏好。"
                      : "Loaded your active workspace session, surface style, and keyboard preferences."}
                  </RadixAlert>
                )}

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <RadixButton type="submit" variant="classic" size="md">
                    <ShieldCheck size={14} />
                    <span>{isZh ? "验证并进入工作区" : "Continue to Workspace"}</span>
                  </RadixButton>
                  <RadixButton
                    variant="outline"
                    size="md"
                    onClick={() => {
                      setCredential("invalid");
                      setCredErr(null);
                      setSignedIn(false);
                    }}
                  >
                    <KeyRound size={14} />
                    <span>{isZh ? "校验错误演示" : "Test Validation"}</span>
                  </RadixButton>
                </div>
              </form>
            </div>
          </RadixCard>

          {/* Right: Workspace Appearance & Security Preferences */}
          <RadixCard
            variant={cardVariant}
            title={isZh ? "界面偏好与安全开关" : "Appearance & Security"}
            subtitle={
              isZh
                ? "个性化设置将实时同步至您的全部桌面端与浏览器会话"
                : "Preferences sync instantly across your desktop and browser sessions"
            }
            action={<CheckCircle2 size={14} style={{ color: "var(--rdx-success-ink)" }} />}
            className="lg:col-span-6"
          >
            <div className="space-y-4 p-5">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold">
                    {isZh ? "背景通透度" : "Panel Background"}
                  </div>
                  <RadixSegmented
                    ariaLabel={isZh ? "背景通透度" : "Panel background"}
                    value={panelBg}
                    onChange={setPanelBg}
                    options={[
                      { value: "translucent", label: isZh ? "毛玻璃" : "Translucent" },
                      { value: "solid", label: isZh ? "纯色" : "Solid" },
                    ]}
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="text-xs font-semibold">
                    {isZh ? "卡片表面样式" : "Card Surface"}
                  </div>
                  <RadixSegmented
                    ariaLabel={isZh ? "卡片表面样式" : "Card surface"}
                    value={cardVariant}
                    onChange={setCardVariant}
                    options={[
                      { value: "classic", label: "Classic" },
                      { value: "surface", label: "Surface" },
                      { value: "soft", label: "Soft" },
                    ]}
                  />
                </div>
              </div>

              <div style={{ borderColor: "var(--rdx-border)" }} className="space-y-3 border-t pt-4">
                <RadixSwitch
                  checked={prefs.keyboardHints}
                  onChange={(v) => setPrefs((p) => ({ ...p, keyboardHints: v }))}
                  label={isZh ? "显示键盘快捷键提示 (⌘K / ⌘C)" : "Show keyboard shortcut hints"}
                  description={
                    isZh
                      ? "在工具栏与指令面板中展示微距按键提示。"
                      : "Display subtle shortcut keycaps across toolbars and menus."
                  }
                />
                <RadixSwitch
                  checked={prefs.compactDensity}
                  onChange={(v) => setPrefs((p) => ({ ...p, compactDensity: v }))}
                  label={isZh ? "启用紧凑表格视图" : "Compact data table density"}
                  description={
                    isZh
                      ? "减少订阅账单与客户列表的行高以便同屏浏览更多记录。"
                      : "Tighter row spacing for high-density customer and invoice tables."
                  }
                />
                <RadixSwitch
                  checked={prefs.auditAlerts}
                  onChange={(v) => setPrefs((p) => ({ ...p, auditAlerts: v }))}
                  label={isZh ? "新设备登录邮件提醒" : "New device sign-in alerts"}
                  description={
                    isZh
                      ? "检测到未知 IP 或新浏览器登录时立即发送安全通知。"
                      : "Email security notice whenever a new browser session authenticates."
                  }
                />
                <RadixSwitch
                  checked={prefs.passkeyOnly}
                  onChange={(v) => setPrefs((p) => ({ ...p, passkeyOnly: v }))}
                  label={isZh ? "要求硬件 Passkey 二次确认" : "Require Passkey for billing actions"}
                  description={
                    isZh
                      ? "导出发票或修改支付方式前需通过 WebAuthn 验证。"
                      : "Prompt WebAuthn verification before changing billing methods."
                  }
                />
              </div>
            </div>
          </RadixCard>
        </div>
      </div>
    </div>
  );
}
