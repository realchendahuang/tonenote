import { Copy, KeyRound, RefreshCw, ShieldCheck, Sliders } from "lucide-react";
import * as React from "react";
import {
  ArcoAlert,
  ArcoButton,
  ArcoCard,
  ArcoInput,
  ArcoProHeader,
  ArcoSwitch,
  ArcoTag,
} from "../primitives";

export default function ArcoAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [authTab, setAuthTab] = React.useState<"sso" | "password">("sso");
  const [tenant, setTenant] = React.useState("prism-apac.corp");
  const [email, setEmail] = React.useState("ops@prismcloud.demo");
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [authSuccess, setAuthSuccess] = React.useState(false);

  const [defaultDensity, setDefaultDensity] = React.useState<"mini" | "small" | "default">("small");
  const [readOnlyTokens, setReadOnlyTokens] = React.useState(true);
  const [webhookAlerts, setWebhookAlerts] = React.useState(true);
  const [strictCjk, setStrictCjk] = React.useState(true);
  const [apiKey, setApiKey] = React.useState("pc_live_98a4e2c1b04d77fa");
  const [keyCopied, setKeyCopied] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authTab === "sso" && !tenant.includes(".")) {
      setErrorMsg(
        isZh
          ? "请输入包含企业域后缀的租户标识（例如 company.corp）。"
          : "Enter a valid corporate domain including a dot (e.g. company.corp)."
      );
      setAuthSuccess(false);
      return;
    }
    if (authTab === "password" && !email.includes("@")) {
      setErrorMsg(
        isZh ? "请输入有效的企业工作邮箱地址。" : "Enter a valid corporate email address."
      );
      setAuthSuccess(false);
      return;
    }
    setErrorMsg(null);
    setAuthSuccess(true);
  };

  const rotateKey = () => {
    const suffix = Math.random().toString(16).slice(2, 10);
    setApiKey(`pc_live_${suffix}b04d77fa`);
    setKeyCopied(false);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--arc-bg-canvas)",
        color: "var(--arc-ink)",
        fontFamily: "var(--arc-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-8"
    >
      <ArcoProHeader
        locale={locale}
        activeNav="settings"
        rightSlot={<ArcoTag tone="primary">RBAC v2</ArcoTag>}
      />

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Corporate SSO / Email Auth Form */}
          <ArcoCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[var(--arc-border)] pb-3">
              <h1 className="inline-flex items-center gap-1.5 text-base font-semibold">
                <ShieldCheck size={16} style={{ color: "var(--arc-primary-ink)" }} />
                <span>{isZh ? "企业身份认证" : "Enterprise Sign-In"}</span>
              </h1>
              <div
                style={{
                  backgroundColor: "var(--arc-fill-2)",
                  borderRadius: "var(--arc-radius-xs)",
                }}
                className="inline-flex p-0.5 text-xs"
              >
                {(
                  [
                    { id: "sso", zh: "企业域 SSO", en: "Domain SSO" },
                    { id: "password", zh: "邮箱口令", en: "Email" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setAuthTab(t.id);
                      setErrorMsg(null);
                      setAuthSuccess(false);
                    }}
                    style={{
                      backgroundColor: authTab === t.id ? "var(--arc-bg-surface)" : "transparent",
                      color:
                        authTab === t.id ? "var(--arc-primary-ink)" : "var(--arc-ink-secondary)",
                      borderRadius: "var(--arc-radius-xs)",
                    }}
                    className="arc-ctrl arc-focus cursor-pointer px-2.5 py-1 font-medium"
                  >
                    {isZh ? t.zh : t.en}
                  </button>
                ))}
              </div>
            </div>

            {errorMsg ? (
              <ArcoAlert
                tone="danger"
                title={isZh ? "认证参数校验未通过" : "Validation Failed"}
                message={errorMsg}
              />
            ) : null}

            {authSuccess ? (
              <ArcoAlert
                tone="success"
                title={isZh ? "身份握手成功" : "Handshake Verified"}
                message={
                  isZh
                    ? `已为 ${authTab === "sso" ? tenant : email} 建立短期 RBAC 会话。`
                    : `Scoped RBAC session established for ${authTab === "sso" ? tenant : email}.`
                }
              />
            ) : null}

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {authTab === "sso" ? (
                <ArcoInput
                  id="arc-auth-tenant"
                  label={isZh ? "企业租户域名" : "Corporate Tenant Domain"}
                  hint={
                    isZh ? "支持 SAML 2.0 / OIDC 单点登录" : "Supports SAML 2.0 and OIDC federation"
                  }
                  value={tenant}
                  onChange={setTenant}
                  error={errorMsg ?? undefined}
                />
              ) : (
                <ArcoInput
                  id="arc-auth-email"
                  label={isZh ? "工作邮箱" : "Work Email"}
                  value={email}
                  onChange={setEmail}
                  type="email"
                  error={errorMsg ?? undefined}
                />
              )}

              <div className="flex flex-wrap gap-2">
                <ArcoButton variant="primary" type="submit">
                  <KeyRound size={13} />
                  <span>{isZh ? "验证并进入控制台" : "Verify & Continue"}</span>
                </ArcoButton>
                <ArcoButton
                  variant="secondary"
                  onClick={() => {
                    if (authTab === "sso") setTenant("invalid-domain");
                    else setEmail("invalid-email");
                    setErrorMsg(
                      isZh
                        ? "输入格式不合法，请检查企业域或邮箱后缀。"
                        : "Invalid input format; check corporate domain or email syntax."
                    );
                    setAuthSuccess(false);
                  }}
                >
                  {isZh ? "测试非法输入" : "Test Invalid Input"}
                </ArcoButton>
              </div>
            </form>

            {/* OpenAPI Key Rotation Box */}
            <div className="space-y-2 border-t border-[var(--arc-border)] pt-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold">
                  {isZh ? "OpenAPI 生产访问密钥" : "Production OpenAPI Key"}
                </span>
                <ArcoTag tone="success">{isZh ? "30 天自动轮换" : "30d Rotation"}</ArcoTag>
              </div>
              <div
                style={{
                  backgroundColor: "var(--arc-fill-1)",
                  borderColor: "var(--arc-border)",
                  borderRadius: "var(--arc-radius-xs)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border px-3 py-2"
              >
                <code
                  style={{ fontFamily: "var(--arc-font-mono)", color: "var(--arc-ink)" }}
                  className="truncate text-xs font-semibold"
                >
                  {apiKey}
                </code>
                <div className="flex items-center gap-1.5">
                  <ArcoButton variant="secondary" size="sm" onClick={() => setKeyCopied(true)}>
                    <Copy size={12} />
                    <span>{keyCopied ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}</span>
                  </ArcoButton>
                  <ArcoButton variant="outline" size="sm" onClick={rotateKey}>
                    <RefreshCw size={12} />
                    <span>{isZh ? "轮换" : "Rotate"}</span>
                  </ArcoButton>
                </div>
              </div>
            </div>
          </ArcoCard>

          {/* Right: Workspace Preferences */}
          <ArcoCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex items-center gap-1.5 border-b border-[var(--arc-border)] pb-3">
              <Sliders size={16} style={{ color: "var(--arc-primary-ink)" }} />
              <h2 className="text-base font-semibold">
                {isZh ? "工作区密度与安全策略" : "Workspace Density & Security"}
              </h2>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-medium text-[var(--arc-ink-muted)]">
                {isZh ? "全局 Pro 表格默认密度" : "Default Pro Table Density"}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(["mini", "small", "default"] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDefaultDensity(d)}
                    style={{
                      backgroundColor:
                        defaultDensity === d ? "var(--arc-primary-soft)" : "var(--arc-fill-1)",
                      borderColor:
                        defaultDensity === d ? "var(--arc-primary)" : "var(--arc-border)",
                      color:
                        defaultDensity === d ? "var(--arc-primary-ink-soft)" : "var(--arc-ink)",
                      borderRadius: "var(--arc-radius-xs)",
                    }}
                    className="arc-ctrl arc-focus cursor-pointer border py-2 text-xs font-semibold capitalize"
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-[var(--arc-border)] border-t border-[var(--arc-border)] pt-2">
              <ArcoSwitch
                checked={readOnlyTokens}
                onChange={setReadOnlyTokens}
                label={isZh ? "OpenAPI 令牌默认只读作用域" : "Default OpenAPI tokens to read-only"}
                description={
                  isZh
                    ? "写操作密钥需二次审批并强制 30 天轮换。"
                    : "Write scopes require dual approval and 30-day rotation."
                }
              />
              <ArcoSwitch
                checked={webhookAlerts}
                onChange={setWebhookAlerts}
                label={isZh ? "流水线限流 Webhook 告警" : "Pipeline throttle webhook alerts"}
                description={
                  isZh
                    ? "当 QPS 峰值超过阈值 85% 时触发群组通知。"
                    : "Dispatch ops alerts when pipeline load crosses 85%."
                }
              />
              <ArcoSwitch
                checked={strictCjk}
                onChange={setStrictCjk}
                label={
                  isZh ? "开启结算金额与指标等宽对齐" : "Align payout totals & metrics tabularly"
                }
                description={
                  isZh
                    ? "确保所有结算金额、版本号与时间戳垂直对齐。"
                    : "Aligns payout totals, semver tags, and timestamps cleanly."
                }
              />
            </div>
          </ArcoCard>
        </div>
      </main>
    </div>
  );
}
