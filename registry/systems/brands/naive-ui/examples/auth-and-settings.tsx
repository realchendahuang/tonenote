import { KeyRound, ShieldCheck, Sliders } from "lucide-react";
import * as React from "react";
import {
  NaiveAlert,
  NaiveButton,
  NaiveCard,
  NaiveInput,
  NaiveLayoutHeader,
  NaiveSwitch,
  NaiveTag,
} from "../primitives";

export default function NaiveAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [authMode, setAuthMode] = React.useState<"email" | "key">("email");
  const [email, setEmail] = React.useState("sre@qinglian.demo");
  const [accessKey, setAccessKey] = React.useState("ql_apac_72f9a10c");
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [authenticated, setAuthenticated] = React.useState(false);

  const [defaultTableSize, setDefaultTableSize] = React.useState<"compact" | "medium" | "large">(
    "medium"
  );
  const [autoSpillover, setAutoSpillover] = React.useState(true);
  const [warmStandby, setWarmStandby] = React.useState(true);
  const [auditWebhook, setAuditWebhook] = React.useState(true);
  const [savedNotice, setSavedNotice] = React.useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === "email" && !email.includes("@")) {
      setErrorMsg(
        isZh ? "请输入有效的企业邮箱地址（需包含 @）。" : "Enter a valid corporate email address."
      );
      setAuthenticated(false);
      return;
    }
    if (authMode === "key" && !accessKey.startsWith("ql_")) {
      setErrorMsg(
        isZh
          ? "访问密钥必须以 ql_ 前缀开头（如 ql_apac_...）。"
          : "Access keys must start with the ql_ prefix (e.g. ql_apac_...)."
      );
      setAuthenticated(false);
      return;
    }
    setErrorMsg(null);
    setAuthenticated(true);
  };

  const handleSave = () => {
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--nve-bg-canvas)",
        color: "var(--nve-ink)",
        fontFamily: "var(--nve-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-8"
    >
      <NaiveLayoutHeader
        locale={locale}
        active="settings"
        rightSlot={<NaiveTag tone="primary">IAM · RBAC</NaiveTag>}
      />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Dual-Mode Enterprise Auth */}
          <NaiveCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--nve-divider)] pb-3">
              <h1 className="inline-flex items-center gap-1.5 text-base font-semibold">
                <ShieldCheck size={16} style={{ color: "var(--nve-primary-ink)" }} />
                <span>{isZh ? "集群控制面登录" : "Control Plane Sign-In"}</span>
              </h1>
              <div
                style={{
                  backgroundColor: "var(--nve-bg-subtle)",
                  borderRadius: "var(--nve-radius-sm)",
                }}
                className="inline-flex p-0.5 text-xs"
              >
                {(
                  [
                    { id: "email", zh: "企业邮箱", en: "Email" },
                    { id: "key", zh: "访问密钥", en: "Access Key" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setAuthMode(tab.id);
                      setErrorMsg(null);
                      setAuthenticated(false);
                    }}
                    style={{
                      backgroundColor:
                        authMode === tab.id ? "var(--nve-bg-surface)" : "transparent",
                      color:
                        authMode === tab.id ? "var(--nve-primary-ink)" : "var(--nve-ink-secondary)",
                      borderRadius: "var(--nve-radius-xs)",
                    }}
                    className="nve-ctrl nve-focus cursor-pointer px-2.5 py-1 font-medium"
                  >
                    {isZh ? tab.zh : tab.en}
                  </button>
                ))}
              </div>
            </div>

            {errorMsg ? (
              <NaiveAlert tone="error" title={isZh ? "凭据格式校验失败" : "Validation Failed"}>
                {errorMsg}
              </NaiveAlert>
            ) : null}

            {authenticated ? (
              <NaiveAlert tone="success" title={isZh ? "鉴权通过" : "Access Granted"}>
                {isZh
                  ? "已签发亚太智算集群调度会话，有效期 8 小时。"
                  : "Issued 8-hour APAC compute control plane session."}
              </NaiveAlert>
            ) : null}

            <form onSubmit={handleLogin} className="space-y-4">
              {authMode === "email" ? (
                <NaiveInput
                  id="nve-auth-email"
                  type="email"
                  label={isZh ? "企业工作邮箱" : "Corporate Email"}
                  hint={
                    isZh ? "支持 SSO 自动路由至所属集群域" : "Auto-routes to corporate SSO realm"
                  }
                  value={email}
                  onChange={setEmail}
                  error={errorMsg ?? undefined}
                />
              ) : (
                <NaiveInput
                  id="nve-auth-key"
                  label={isZh ? "集群访问密钥 (Access Key)" : "Cluster Access Key"}
                  hint={isZh ? "须以 ql_ 开头，用于 API 与 CLI 调度" : "Must start with ql_ prefix"}
                  value={accessKey}
                  onChange={setAccessKey}
                  error={errorMsg ?? undefined}
                />
              )}

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <NaiveButton type="submit" variant="primary" size="md">
                  <KeyRound size={13} />
                  <span>{isZh ? "登录控制面" : "Sign In"}</span>
                </NaiveButton>
                <NaiveButton
                  variant="tertiary"
                  size="md"
                  onClick={() => {
                    if (authMode === "email") {
                      setEmail("invalid-address");
                    } else {
                      setAccessKey("bad_token");
                    }
                    setErrorMsg(
                      isZh
                        ? "已填充无效凭据示例，点击登录查看校验提示。"
                        : "Loaded invalid sample — click Sign In to verify validation."
                    );
                    setAuthenticated(false);
                  }}
                >
                  {isZh ? "测试非法凭据" : "Test Validation"}
                </NaiveButton>
              </div>
            </form>
          </NaiveCard>

          {/* Right: Autoscaling & Console Preferences */}
          <NaiveCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[var(--nve-divider)] pb-3">
              <h2 className="inline-flex items-center gap-1.5 text-base font-semibold">
                <Sliders size={16} style={{ color: "var(--nve-primary-ink)" }} />
                <span>{isZh ? "调度策略与控制台偏好" : "Scheduling & Console Policy"}</span>
              </h2>
              {savedNotice ? <NaiveTag tone="success">{isZh ? "已保存" : "Saved"}</NaiveTag> : null}
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-medium text-[var(--nve-ink)]">
                {isZh ? "默认节点表行密度" : "Default Node Table Density"}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(["compact", "medium", "large"] as const).map((sz) => (
                  <NaiveButton
                    key={sz}
                    size="sm"
                    variant={defaultTableSize === sz ? "secondary" : "tertiary"}
                    onClick={() => setDefaultTableSize(sz)}
                  >
                    <span className="capitalize">{sz}</span>
                  </NaiveButton>
                ))}
              </div>
            </div>

            <div className="space-y-3.5 border-t border-[var(--nve-divider)] pt-3">
              <NaiveSwitch
                checked={autoSpillover}
                onChange={setAutoSpillover}
                label={
                  isZh ? "显存超 88% 自动跨区溢出路由" : "Auto cross-zone spillover at 88% VRAM"
                }
                description={
                  isZh
                    ? "边缘可用区队列拥塞时将长上下文请求调度至主区 H100 节点。"
                    : "Routes long-context bursts to primary H100 nodes during edge congestion."
                }
              />
              <NaiveSwitch
                checked={warmStandby}
                onChange={setWarmStandby}
                label={isZh ? "保持 2 台 GPU 预热备用实例" : "Keep 2 warm-standby GPU instances"}
                description={
                  isZh
                    ? "镜像权重常驻本地 NVMe，突发扩缩容冷启动缩短至 25 秒内。"
                    : "Pre-stages weights on NVMe for <25s burst scale-out."
                }
              />
              <NaiveSwitch
                checked={auditWebhook}
                onChange={setAuditWebhook}
                label={
                  isZh ? "配额与副本变更推送审计通知" : "Stream quota & scaling audit webhooks"
                }
                description={
                  isZh
                    ? "每次手动扩缩容或镜像灰度切流自动写入不可变审计日志。"
                    : "Streams immutable audit events on every scaling or rollout edit."
                }
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[var(--nve-divider)] pt-3">
              <NaiveButton
                variant="tertiary"
                size="sm"
                onClick={() => {
                  setDefaultTableSize("medium");
                  setAutoSpillover(true);
                  setWarmStandby(true);
                  setAuditWebhook(true);
                }}
              >
                {isZh ? "重置默认" : "Reset"}
              </NaiveButton>
              <NaiveButton variant="primary" size="sm" onClick={handleSave}>
                {isZh ? "保存策略" : "Save Policy"}
              </NaiveButton>
            </div>
          </NaiveCard>
        </div>
      </main>
    </div>
  );
}
