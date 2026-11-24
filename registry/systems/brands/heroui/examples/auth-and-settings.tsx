import { Fingerprint, KeyRound, ShieldAlert, Sliders } from "lucide-react";
import * as React from "react";
import {
  HeroAlert,
  HeroButton,
  HeroCard,
  HeroChip,
  HeroInput,
  HeroSwitch,
  HeroTabs,
  LuminaPrismMark,
} from "../primitives";

export default function HeroUIAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [authMode, setAuthMode] = React.useState<"passkey" | "email">("passkey");
  const [handle, setHandle] = React.useState("lin.chen@luminaedge.dev");
  const [orgSlug, setOrgSlug] = React.useState("lumina-apac");
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [verified, setVerified] = React.useState(false);

  const [motionPreset, setMotionPreset] = React.useState<"spring" | "snappy" | "reduced">("spring");
  const [frostedHeaders, setFrostedHeaders] = React.useState(true);
  const [scopedTokens, setScopedTokens] = React.useState(true);
  const [anomalyAlerts, setAnomalyAlerts] = React.useState(true);
  const [revokedNotice, setRevokedNotice] = React.useState(false);
  const [revealedKeyId, setRevealedKeyId] = React.useState<string | null>(null);
  const [copiedKeyId, setCopiedKeyId] = React.useState<string | null>(null);

  const edgeTokens = [
    {
      id: "tok-prod",
      name: "edge-deploy-prod",
      scope: "deploy:write · kv:read",
      masked: "lum_live_98f2••••••••••••41c7",
      plain: "lum_live_98f2a90c77b1e38f41c7",
      lastUsed: isZh ? "2 分钟前 · hkg1" : "2m ago · hkg1",
    },
    {
      id: "tok-ci",
      name: "github-actions-preview",
      scope: "preview:write · trace:read",
      masked: "lum_prev_41d8••••••••••••90e2",
      plain: "lum_prev_41d8bc2291aa77f190e2",
      lastUsed: isZh ? "18 分钟前 · fra1" : "18m ago · fra1",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === "email" && !handle.includes("@")) {
      setErrorMsg(
        isZh ? "请输入包含 @ 域名的有效开发者邮箱。" : "Enter a valid developer email including @."
      );
      setVerified(false);
      return;
    }
    if (authMode === "passkey" && orgSlug.trim().length < 3) {
      setErrorMsg(
        isZh
          ? "工作区标识至少需要 3 个字符（例如 lumina-apac）。"
          : "Workspace slug must be at least 3 characters (e.g. lumina-apac)."
      );
      setVerified(false);
      return;
    }
    setErrorMsg(null);
    setVerified(true);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--hru-bg-canvas)",
        color: "var(--hru-ink)",
        fontFamily: "var(--hru-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Frosted Header */}
      <header className="hru-glass border-b px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <LuminaPrismMark className="h-6 w-6" />
            <span className="text-sm font-bold">
              {isZh ? "流光边缘云 · 通行密钥与工作区设置" : "LuminaEdge · Passkey & Preferences"}
            </span>
          </div>
          <HeroChip variant="glass" tone="primary" pulse>
            WebAuthn · FIDO2
          </HeroChip>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Auth Form Panel */}
          <HeroCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hru-border)] pb-3">
              <h1 className="inline-flex items-center gap-1.5 text-base font-semibold">
                <Fingerprint size={17} style={{ color: "var(--hru-primary-ink)" }} />
                <span>{isZh ? "开发者身份验证" : "Developer Sign-In"}</span>
              </h1>
              <HeroTabs
                ariaLabel={isZh ? "登录方式" : "Authentication Method"}
                value={authMode}
                onChange={(next) => {
                  setAuthMode(next);
                  setErrorMsg(null);
                  setVerified(false);
                }}
                items={[
                  { id: "passkey", label: isZh ? "通行密钥" : "Passkey" },
                  { id: "email", label: isZh ? "工作邮箱" : "Email" },
                ]}
              />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {authMode === "passkey" ? (
                <HeroInput
                  id="hru-auth-org"
                  label={isZh ? "组织工作区标识" : "Workspace Slug"}
                  hint={
                    isZh
                      ? "将调用硬件安全密钥或 Touch ID 完成无密码签名"
                      : "Invokes hardware security key or biometric passkey assertion"
                  }
                  value={orgSlug}
                  onChange={setOrgSlug}
                  error={errorMsg ?? undefined}
                />
              ) : (
                <HeroInput
                  id="hru-auth-email"
                  label={isZh ? "开发者工作邮箱" : "Developer Email"}
                  hint={
                    isZh
                      ? "发送一次性魔法登录链接，有效期 10 分钟"
                      : "Sends a one-time magic sign-in link valid for 10 minutes"
                  }
                  type="email"
                  value={handle}
                  onChange={setHandle}
                  error={errorMsg ?? undefined}
                />
              )}

              {verified ? (
                <HeroAlert
                  tone="success"
                  title={isZh ? "身份签名验证通过" : "Identity Verified"}
                  body={
                    authMode === "passkey"
                      ? isZh
                        ? `工作区 ${orgSlug} 的 FIDO2 硬件凭证已激活本次边缘会话。`
                        : `FIDO2 passkey assertion succeeded for workspace ${orgSlug}.`
                      : isZh
                        ? `已向 ${handle} 投递一次性登录令牌。`
                        : `Delivered one-time sign-in link to ${handle}.`
                  }
                />
              ) : null}

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <HeroButton type="submit" variant="shadow" color="primary" size="md">
                  <KeyRound size={14} />
                  <span>
                    {authMode === "passkey"
                      ? isZh
                        ? "使用通行密钥登录"
                        : "Verify Passkey"
                      : isZh
                        ? "发送魔法链接"
                        : "Send Magic Link"}
                  </span>
                </HeroButton>
                <HeroButton
                  variant="flat"
                  color="danger"
                  size="sm"
                  onClick={() => {
                    if (authMode === "passkey") setOrgSlug("a");
                    else setHandle("invalid-address");
                    setVerified(false);
                  }}
                >
                  {isZh ? "填入非法样例" : "Test Invalid"}
                </HeroButton>
              </div>
            </form>

            {/* Scoped API Keys Vault */}
            <div className="space-y-2.5 border-t border-[var(--hru-border)] pt-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[var(--hru-ink)]">
                  {isZh ? "活跃边缘部署令牌" : "Active Edge Deployment Tokens"}
                </span>
                <HeroChip variant="flat" tone="primary">
                  {edgeTokens.length} {isZh ? "个生效" : "Active"}
                </HeroChip>
              </div>
              <div className="space-y-2">
                {edgeTokens.map((tok) => {
                  const isRevealed = revealedKeyId === tok.id;
                  const isCopied = copiedKeyId === tok.id;
                  return (
                    <div
                      key={tok.id}
                      style={{
                        backgroundColor: "var(--hru-content-2)",
                        borderColor: "var(--hru-border)",
                        borderRadius: "var(--hru-radius-md)",
                      }}
                      className="space-y-1.5 border p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[var(--hru-ink)]">
                          {tok.name}
                        </span>
                        <span className="text-[11px] text-[var(--hru-ink-muted)]">
                          {tok.lastUsed}
                        </span>
                      </div>
                      <div
                        style={{ fontFamily: "var(--hru-font-mono)" }}
                        className="truncate text-[11px] text-[var(--hru-ink-secondary)]"
                      >
                        {isRevealed ? tok.plain : tok.masked}
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                        <span
                          style={{ fontFamily: "var(--hru-font-mono)" }}
                          className="text-[10.5px] text-[var(--hru-primary-ink)]"
                        >
                          {tok.scope}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <HeroButton
                            variant="flat"
                            color="default"
                            size="sm"
                            onClick={() => setRevealedKeyId(isRevealed ? null : tok.id)}
                          >
                            {isRevealed ? (isZh ? "隐藏" : "Hide") : isZh ? "显示" : "Reveal"}
                          </HeroButton>
                          <HeroButton
                            variant="bordered"
                            color="default"
                            size="sm"
                            onClick={() => {
                              setCopiedKeyId(tok.id);
                              window.setTimeout(() => setCopiedKeyId(null), 1500);
                            }}
                          >
                            {isCopied ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}
                          </HeroButton>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </HeroCard>

          {/* Workspace Appearance & Security Preferences */}
          <HeroCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[var(--hru-border)] pb-3">
              <h2 className="inline-flex items-center gap-1.5 text-base font-semibold">
                <Sliders size={16} style={{ color: "var(--hru-orchid-ink)" }} />
                <span>{isZh ? "控制台交互与安全偏好" : "Surface & Token Preferences"}</span>
              </h2>
              <HeroChip variant="flat" tone="secondary">
                {motionPreset}
              </HeroChip>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-medium text-[var(--hru-ink)]">
                {isZh ? "弹簧动效预设" : "Spring Motion Preset"}
              </div>
              <HeroTabs
                ariaLabel={isZh ? "动效预设" : "Motion Preset"}
                value={motionPreset}
                onChange={setMotionPreset}
                items={[
                  { id: "spring", label: isZh ? "标准微弹簧" : "Spring" },
                  { id: "snappy", label: isZh ? "极速响应" : "Snappy" },
                  { id: "reduced", label: isZh ? "减动效" : "Reduced" },
                ]}
              />
            </div>

            <div className="space-y-3.5 pt-1">
              <HeroSwitch
                checked={frostedHeaders}
                onChange={setFrostedHeaders}
                label={isZh ? "启用顶部导航毛玻璃通透" : "Enable frosted glass headers"}
                description={
                  isZh
                    ? "对顶栏与状态芯片应用 12px 实时模糊，表格区域维持纯色高对比。"
                    : "Applies 12px blur to navigation and status chips while keeping tables solid."
                }
              />
              <HeroSwitch
                checked={scopedTokens}
                onChange={setScopedTokens}
                label={isZh ? "强制最小权限只读边缘令牌" : "Enforce read-only scoped edge tokens"}
                description={
                  isZh
                    ? "预览环境禁止写入生产 KV 命名空间或修改全局路由权重。"
                    : "Prevents preview deployments from mutating production KV or traffic weights."
                }
              />
              <HeroSwitch
                checked={anomalyAlerts}
                onChange={setAnomalyAlerts}
                label={isZh ? "P95 延迟异常即时推送" : "Instant P95 latency anomaly alerts"}
                description={
                  isZh
                    ? "当任意边缘节点连续 2 分钟超过 40ms 阈值时触发告警。"
                    : "Notifies on-call channels if any edge PoP exceeds 40ms for 2 consecutive minutes."
                }
              />
            </div>

            <div
              style={{
                backgroundColor: "var(--hru-danger-soft)",
                borderColor: "var(--hru-danger-border)",
                borderRadius: "var(--hru-radius-md)",
              }}
              className="flex flex-wrap items-center justify-between gap-3 border p-3.5"
            >
              <div className="min-w-0">
                <div
                  style={{ color: "var(--hru-danger-ink)" }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold"
                >
                  <ShieldAlert size={14} />
                  <span>{isZh ? "轮换全部边缘 API 密钥" : "Rotate All Edge API Keys"}</span>
                </div>
                <p className="mt-0.5 text-[11px] text-[var(--hru-ink-secondary)]">
                  {revokedNotice
                    ? isZh
                      ? "旧令牌已排入 5 分钟宽限失效队列。"
                      : "Previous keys queued for 5-minute grace revocation."
                    : isZh
                      ? "立即吊销旧凭证并签发新一批短效部署密钥。"
                      : "Revokes legacy tokens and mints a fresh short-lived deployment keyset."}
                </p>
              </div>
              <HeroButton
                variant="solid"
                color="danger"
                size="sm"
                onClick={() => setRevokedNotice(true)}
              >
                {revokedNotice
                  ? isZh
                    ? "已触发轮换"
                    : "Rotation Queued"
                  : isZh
                    ? "立即轮换"
                    : "Rotate Keys"}
              </HeroButton>
            </div>
          </HeroCard>
        </div>
      </main>
    </div>
  );
}
