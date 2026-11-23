import { KeyRound, ShieldCheck, Sliders } from "lucide-react";
import * as React from "react";
import {
  DsyAlert,
  DsyBadge,
  DsyButton,
  DsyCard,
  DsyIcon,
  DsyInput,
  DsyRoleSwitcher,
  DsyToggle,
  PetalMark,
  type DsyCoreRole,
} from "../primitives";

export default function DaisyUiAuthSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [defaultRole, setDefaultRole] = React.useState<DsyCoreRole>("primary");
  const [email, setEmail] = React.useState("maintainers@petalkit.dev");
  const [token, setToken] = React.useState("pk_live_semantic_9402");
  const [emailError, setEmailError] = React.useState("");
  const [tokenError, setTokenError] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState(false);

  const [prefs, setPrefs] = React.useState({
    autoColorScheme: true,
    strictAaGuard: true,
    tactileBounce: true,
    publishCdn: false,
  });

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let ok = true;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError(
        isZh ? "请输入有效的维护者邮箱地址。" : "Enter a valid maintainer email address."
      );
      ok = false;
    } else {
      setEmailError("");
    }

    if (!token.trim().startsWith("pk_live_") || token.trim().length < 14) {
      setTokenError(
        isZh
          ? "发布令牌需以 pk_live_ 开头且不少于 14 位字符。"
          : "Publish token must start with pk_live_ and be at least 14 characters."
      );
      ok = false;
    } else {
      setTokenError("");
    }

    if (!ok) {
      setSavedNotice(false);
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSavedNotice(true);
    }, 650);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dsy-bg)",
        color: "var(--dsy-ink)",
        fontFamily: "var(--dsy-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <PetalMark className="h-8 w-8" />
            <div>
              <h1 className="text-[18px] font-extrabold tracking-[-0.02em]">
                {isZh ? "主题仓库鉴权与偏好设置" : "Theme Registry Auth & Workspace Settings"}
              </h1>
              <p style={{ color: "var(--dsy-ink-muted)" }} className="text-[12.5px]">
                {isZh
                  ? "连接 PetalKit 主题发布令牌并配置默认语义角色与无障碍对比度策略。"
                  : "Authenticate your PetalKit theme publisher token and configure semantic defaults."}
              </p>
            </div>
          </div>
          <DsyBadge tone="success" variant="soft" dot>
            {isZh ? "WCAG AA 守护已开启" : "AA Guard Active"}
          </DsyBadge>
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Publisher Sign-in & Validation Form */}
          <DsyCard
            className="lg:col-span-6"
            eyebrow={isZh ? "维护者鉴权" : "PUBLISHER AUTHENTICATION"}
            title={isZh ? "连接语义主题发布仓库" : "Sign In to Theme Registry"}
          >
            <form onSubmit={validateAndSubmit} className="space-y-4" noValidate>
              <DsyInput
                label={isZh ? "维护者邮箱" : "Maintainer Email"}
                type="email"
                value={email}
                onChange={(val) => {
                  setEmail(val);
                  if (emailError) setEmailError("");
                }}
                error={emailError}
                placeholder="you@petalkit.dev"
              />

              <DsyInput
                label={isZh ? "发布访问令牌 (pk_live_*)" : "Registry Publish Token (pk_live_*)"}
                value={token}
                onChange={(val) => {
                  setToken(val);
                  if (tokenError) setTokenError("");
                }}
                mono
                error={tokenError}
                helperText={
                  isZh
                    ? "清空前缀 pk_live_ 后提交，可检验内联错误环与 role=alert 播报。"
                    : "Remove the pk_live_ prefix and submit to inspect inline validation errors."
                }
              />

              {savedNotice && (
                <DsyAlert tone="success" title={isZh ? "令牌验证通过" : "Registry Token Verified"}>
                  {isZh
                    ? "已授权当前工作区向 PetalKit 主题目录推送语义令牌包。"
                    : "Workspace authorized to publish semantic theme bundles to PetalKit Registry."}
                </DsyAlert>
              )}

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <DsyButton tone={defaultRole} variant="solid" type="submit" loading={submitting}>
                  <DsyIcon icon={KeyRound} size="xs" />
                  <span>{isZh ? "验证并连接仓库" : "Verify & Connect"}</span>
                </DsyButton>
                <DsyButton
                  tone="neutral"
                  variant="ghost"
                  onClick={() => {
                    setEmail("invalid-email");
                    setToken("bad_key");
                    setSavedNotice(false);
                  }}
                >
                  {isZh ? "填入错误示例" : "Fill Invalid Demo"}
                </DsyButton>
              </div>
            </form>
          </DsyCard>

          {/* Semantic Role Defaults & Tactile Toggle Settings */}
          <DsyCard
            className="lg:col-span-6"
            eyebrow={isZh ? "工作区偏好" : "WORKSPACE PREFERENCES"}
            title={isZh ? "默认语义角色与无障碍开关" : "Default Role & Accessibility Toggles"}
            action={
              <span style={{ color: "var(--dsy-ink-muted)" }}>
                <DsyIcon icon={Sliders} size="sm" />
              </span>
            }
          >
            <div className="space-y-4">
              <div className="space-y-2">
                <div
                  style={{ color: "var(--dsy-ink-muted)", fontFamily: "var(--dsy-font-mono)" }}
                  className="text-[11px] font-semibold uppercase"
                >
                  {isZh ? "工作区默认强调角色" : "DEFAULT WORKSPACE ACCENT ROLE"}
                </div>
                <DsyRoleSwitcher value={defaultRole} onChange={setDefaultRole} locale={locale} />
              </div>

              <div
                style={{ borderColor: "var(--dsy-divider)" }}
                className="space-y-4 border-t pt-4"
              >
                <DsyToggle
                  checked={prefs.autoColorScheme}
                  onChange={(v) => setPrefs((p) => ({ ...p, autoColorScheme: v }))}
                  tone="primary"
                  label={isZh ? "同步原生 color-scheme 极性" : "Sync Native color-scheme"}
                  statusText={prefs.autoColorScheme ? "AUTO" : "MANUAL"}
                  description={
                    isZh
                      ? "在 :root 与 .dark 下同步浏览器滚动条与表单控件极性。"
                      : "Keeps native scrollbars and form chrome aligned across light and dark modes."
                  }
                />
                <DsyToggle
                  checked={prefs.strictAaGuard}
                  onChange={(v) => setPrefs((p) => ({ ...p, strictAaGuard: v }))}
                  tone="accent"
                  label={isZh ? "强制 WCAG 2.1 AA (>= 4.5:1)" : "Enforce WCAG 2.1 AA (>= 4.5:1)"}
                  statusText={prefs.strictAaGuard ? "LOCKED" : "OFF"}
                  description={
                    isZh
                      ? "导出主题前阻断任何低于 4.5:1 的语义前景/背景组合。"
                      : "Blocks theme export whenever any semantic pair drops below 4.5:1."
                  }
                />
                <DsyToggle
                  checked={prefs.tactileBounce}
                  onChange={(v) => setPrefs((p) => ({ ...p, tactileBounce: v }))}
                  tone="secondary"
                  label={isZh ? "实体开关弹性过渡" : "Tactile Spring Toggle Motion"}
                  statusText={prefs.tactileBounce ? "200ms" : "INSTANT"}
                />
                <DsyToggle
                  checked={prefs.publishCdn}
                  onChange={(v) => setPrefs((p) => ({ ...p, publishCdn: v }))}
                  tone="success"
                  label={isZh ? "自动发布 CDN 样式快照" : "Auto-Publish CSS Snapshot"}
                  statusText={prefs.publishCdn ? "CDN ON" : "LOCAL"}
                />
              </div>

              <div
                style={{
                  backgroundColor: "var(--dsy-base-200)",
                  borderColor: "var(--dsy-border)",
                  borderRadius: "var(--dsy-radius-field)",
                }}
                className="flex items-center gap-2.5 border p-3 text-[12px]"
              >
                <span style={{ color: "var(--dsy-success-ink)" }}>
                  <DsyIcon icon={ShieldCheck} size="sm" />
                </span>
                <span style={{ color: "var(--dsy-ink-secondary)" }}>
                  {isZh
                    ? "所有偏好即时生效，并严格遵循系统 prefers-reduced-motion 设置。"
                    : "All preferences apply immediately and strictly honor prefers-reduced-motion."}
                </span>
              </div>
            </div>
          </DsyCard>
        </div>
      </div>
    </div>
  );
}
