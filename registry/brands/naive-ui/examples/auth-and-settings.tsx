import { KeyRound, ShieldCheck, Sliders } from "lucide-react";
import * as React from "react";
import {
  NaiveAlert,
  NaiveButton,
  NaiveCard,
  NaiveInput,
  NaiveSwitch,
  NaiveTag,
  QingLianMark,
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
  const [hairlineGrid, setHairlineGrid] = React.useState(true);
  const [cjkAutoSpace, setCjkAutoSpace] = React.useState(true);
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
    window.setTimeout(() => setSavedNotice(false), 1600);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--nve-bg-canvas)",
        color: "var(--nve-ink)",
        fontFamily: "var(--nve-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--nve-bg-surface)",
          borderColor: "var(--nve-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <QingLianMark className="h-6 w-6" />
            <span className="text-sm font-semibold">
              {isZh
                ? "清澜智算 · 企业权限认证与 ConfigProvider 设置"
                : "QingLian Ops · Access & ConfigProvider Settings"}
            </span>
          </div>
          <NaiveTag tone="primary">RBAC · 3px</NaiveTag>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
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
                  ? "已签发亚太集群只读与调度会话，ConfigProvider 主题令牌已同步。"
                  : "APAC compute session verified with synchronized ConfigProvider theme tokens."}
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
                  hint={isZh ? "须以 ql_ 开头，可清空前缀测试报错态" : "Must start with ql_ prefix"}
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
                        ? "已填充无效凭据示例，点击登录查看报错校验。"
                        : "Loaded invalid sample — click Sign In to verify error state."
                    );
                    setAuthenticated(false);
                  }}
                >
                  {isZh ? "测试报错态" : "Test Error"}
                </NaiveButton>
              </div>
            </form>
          </NaiveCard>

          {/* Right: n-config-provider Workspace Preferences */}
          <NaiveCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[var(--nve-divider)] pb-3">
              <h2 className="inline-flex items-center gap-1.5 text-base font-semibold">
                <Sliders size={16} style={{ color: "var(--nve-primary-ink)" }} />
                <span>{isZh ? "ConfigProvider 控制台偏好" : "ConfigProvider Preferences"}</span>
              </h2>
              {savedNotice ? <NaiveTag tone="success">{isZh ? "已保存" : "Saved"}</NaiveTag> : null}
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-medium text-[var(--nve-ink)]">
                {isZh ? "默认 NDataTable 行密度" : "Default NDataTable Density"}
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
                checked={hairlineGrid}
                onChange={setHairlineGrid}
                label={
                  isZh ? "启用 1px 细丝卡片与表格分割线" : "Whisper-thin 1px hairline dividers"
                }
                description={
                  isZh
                    ? "用精细边界取代重阴影，维持亚太高密度面板的清爽秩序。"
                    : "Replaces heavy card shadows with razor-crisp 1px hairlines."
                }
              />
              <NaiveSwitch
                checked={cjkAutoSpace}
                onChange={setCjkAutoSpace}
                label={
                  isZh
                    ? "中英混排等宽数字对齐 (tabular-nums)"
                    : "Tabular CJK/Latin metric alignment"
                }
                description={
                  isZh
                    ? "锁定 QPS、GPU 百分比与 P99 延迟等宽渲染，避免刷新抖动。"
                    : "Locks QPS, GPU %, and P99 latency to fixed-width tabular glyphs."
                }
              />
              <NaiveSwitch
                checked={auditWebhook}
                onChange={setAuditWebhook}
                label={isZh ? "集群配额变更实时推送审计告警" : "Stream quota audit webhooks"}
                description={
                  isZh
                    ? "在跨区节点扩缩容或令牌变更时即时写入不可变审计日志。"
                    : "Streams immutable audit events on regional scaling or token edits."
                }
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[var(--nve-divider)] pt-3">
              <NaiveButton
                variant="tertiary"
                size="sm"
                onClick={() => {
                  setDefaultTableSize("medium");
                  setHairlineGrid(true);
                  setCjkAutoSpace(true);
                  setAuditWebhook(true);
                }}
              >
                {isZh ? "重置默认" : "Reset"}
              </NaiveButton>
              <NaiveButton variant="primary" size="sm" onClick={handleSave}>
                {isZh ? "保存配置" : "Save Settings"}
              </NaiveButton>
            </div>
          </NaiveCard>
        </div>
      </main>
    </div>
  );
}
