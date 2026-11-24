import { CheckCircle2, KeyRound, Sliders } from "lucide-react";
import * as React from "react";
import {
  DsyAlert,
  DsyBadge,
  DsyButton,
  DsyCard,
  DsyIcon,
  DsyInput,
  DsyMockupCode,
  DsyRoleSwitcher,
  DsyToggle,
  PetalMark,
  type DsyCoreRole,
} from "../primitives";

export default function DaisyUiAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [email, setEmail] = React.useState("hannah@petalui.dev");
  const [token, setToken] = React.useState("pk_live_94d8c21e0f7a");
  const [emailErr, setEmailErr] = React.useState<string | null>(null);
  const [tokenErr, setTokenErr] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [connected, setConnected] = React.useState(false);

  const [defaultRole, setDefaultRole] = React.useState<DsyCoreRole>("primary");
  const [cfg, setCfg] = React.useState({
    usePrefix: false,
    rtlSupport: true,
    logsEnabled: false,
    reducedMotion: true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let bad = false;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailErr(isZh ? "请输入有效的发布者邮箱地址。" : "Enter a valid publisher email address.");
      bad = true;
    } else {
      setEmailErr(null);
    }
    if (token.trim().length < 12) {
      setTokenErr(
        isZh ? "主题仓库令牌不能少于 12 位。" : "Registry token must be at least 12 characters."
      );
      bad = true;
    } else {
      setTokenErr(null);
    }
    if (bad) {
      setConnected(false);
      return;
    }
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setConnected(true);
    }, 360);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dsy-bg)",
        color: "var(--dsy-ink)",
        fontFamily: "var(--dsy-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <PetalMark className="h-7 w-7" />
            <div>
              <h1 className="text-lg font-extrabold tracking-[-0.025em] sm:text-xl">
                {isZh ? "主题仓库账户与插件配置" : "Theme Registry Account & Plugin Config"}
              </h1>
              <p style={{ color: "var(--dsy-ink-muted)" }} className="text-xs">
                {isZh
                  ? "验证主题发布凭据并生成可复制的 Tailwind v4 插件配置片段。"
                  : "Sign in to publish custom themes and generate your Tailwind v4 plugin configuration."}
              </p>
            </div>
          </div>
          <DsyBadge tone={connected ? "success" : defaultRole} variant="soft" dot>
            {connected ? (isZh ? "仓库已连接" : "Registry Connected") : "Theme Publisher"}
          </DsyBadge>
        </header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <DsyCard
            title={isZh ? "连接主题发布仓库" : "Sign In to Theme Registry"}
            action={<KeyRound size={15} style={{ color: "var(--dsy-primary-ink)" }} />}
            className="lg:col-span-6"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <DsyInput
                label={isZh ? "发布者邮箱" : "Publisher Email"}
                value={email}
                onChange={setEmail}
                error={emailErr ?? undefined}
                helperText={
                  isZh
                    ? "用于接收自定义主题包发布通知。"
                    : "Receives theme package publish receipts."
                }
              />
              <DsyInput
                label={isZh ? "发布访问令牌" : "Registry Publish Token"}
                value={token}
                onChange={setToken}
                error={tokenErr ?? undefined}
                helperText={
                  isZh
                    ? "需具备 themes:publish 权限作用域。"
                    : "Requires themes:publish registry scope."
                }
              />

              {connected && (
                <DsyAlert tone="success" title={isZh ? "验证成功" : "Authenticated"}>
                  {isZh
                    ? "已授权当前工作区向 petalUI 主题目录推送自定义主题包。"
                    : "Workspace authorized to publish custom theme packages to the registry."}
                </DsyAlert>
              )}

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <DsyButton type="submit" tone={defaultRole} loading={saving}>
                  <DsyIcon icon={CheckCircle2} size="xs" />
                  <span>{isZh ? "验证并连接" : "Connect Account"}</span>
                </DsyButton>
                <DsyButton
                  tone="neutral"
                  variant="outline"
                  onClick={() => {
                    setEmail("invalid-email");
                    setToken("short");
                    setConnected(false);
                  }}
                >
                  {isZh ? "测试表单错误" : "Test Form Errors"}
                </DsyButton>
              </div>
            </form>
          </DsyCard>

          <DsyCard
            title={isZh ? "Tailwind v4 插件选项" : "Tailwind v4 Plugin Options"}
            action={<Sliders size={15} style={{ color: "var(--dsy-accent-ink)" }} />}
            className="lg:col-span-6"
          >
            <div className="space-y-4">
              <DsyRoleSwitcher value={defaultRole} onChange={setDefaultRole} locale={locale} />

              <div className="space-y-3 pt-1">
                <DsyToggle
                  checked={cfg.usePrefix}
                  onChange={(v) => setCfg((c) => ({ ...c, usePrefix: v }))}
                  tone="primary"
                  label={isZh ? '启用类名前缀 (prefix: "pk-")' : 'Enable class prefix ("pk-")'}
                />
                <DsyToggle
                  checked={cfg.rtlSupport}
                  onChange={(v) => setCfg((c) => ({ ...c, rtlSupport: v }))}
                  tone="accent"
                  label={isZh ? "启用逻辑属性与 RTL 镜像支持" : "Enable logical properties & RTL"}
                />
                <DsyToggle
                  checked={cfg.logsEnabled}
                  onChange={(v) => setCfg((c) => ({ ...c, logsEnabled: v }))}
                  tone="secondary"
                  label={isZh ? "构建时输出主题体积日志" : "Print bundle size logs at build"}
                />
                <DsyToggle
                  checked={cfg.reducedMotion}
                  onChange={(v) => setCfg((c) => ({ ...c, reducedMotion: v }))}
                  tone="neutral"
                  label={isZh ? "遵循系统减弱动态效果偏好" : "Respect prefers-reduced-motion"}
                />
              </div>

              <DsyMockupCode
                locale={locale}
                title="Generated app.css"
                lines={[
                  { prefix: "1", code: '@plugin "petalkit" {', highlight: "primary" },
                  { prefix: "2", code: `  prefix: "${cfg.usePrefix ? "pk-" : ""}";` },
                  { prefix: "3", code: `  logs: ${cfg.logsEnabled};` },
                  {
                    prefix: "4",
                    code: `  root: ":root"; /* default role: ${defaultRole} */`,
                    highlight: "accent",
                  },
                  { prefix: "5", code: "}", highlight: "primary" },
                ]}
              />
            </div>
          </DsyCard>
        </div>
      </div>
    </div>
  );
}
