import { Check, Copy, Eye, EyeOff, KeyRound, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  PstBadge,
  PstButton,
  PstCallout,
  PstCard,
  PstField,
  PstIcon,
  PstSwitch,
  RelayWaveMark,
} from "../primitives";

export default function TwilioPasteAuthAndSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  const [keyLabel, setKeyLabel] = React.useState("prod-otp-dispatcher-eu");
  const [callbackUrl, setCallbackUrl] = React.useState("https://hooks.relaypulse.io/v1/sms-status");
  const [rateLimit, setRateLimit] = React.useState("120");
  const [fallbackEmail, setFallbackEmail] = React.useState("comms-ops@relaypulse.io");

  const [labelErr, setLabelErr] = React.useState<string | null>(null);
  const [urlErr, setUrlErr] = React.useState<string | null>(null);
  const [rateErr, setRateErr] = React.useState<string | null>(null);
  const [emailErr, setEmailErr] = React.useState<string | null>(null);

  const [saving, setSaving] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState<string | null>(null);
  const [revealToken, setRevealToken] = React.useState(false);
  const [copiedSid, setCopiedSid] = React.useState(false);

  const [opts, setOpts] = React.useState({
    hmacStrict: true,
    carrierFailover: true,
    redactOtpBodies: true,
    dualKeyWindow: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let failed = false;

    if (!/^[a-z0-9-]{4,}$/.test(keyLabel.trim())) {
      setLabelErr(
        isZh
          ? "密钥名称须包含至少 4 位小写字母、数字或连字符。"
          : "API key label must be >= 4 lowercase alphanumeric or hyphen chars."
      );
      failed = true;
    } else {
      setLabelErr(null);
    }

    if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(callbackUrl.trim())) {
      setUrlErr(
        isZh
          ? "Webhook 回调地址必须为有效的 HTTPS 端点。"
          : "Webhook callback URL must be a valid HTTPS endpoint."
      );
      failed = true;
    } else {
      setUrlErr(null);
    }

    const mps = Number.parseInt(rateLimit, 10);
    if (Number.isNaN(mps) || mps < 10 || mps > 1000) {
      setRateErr(
        isZh
          ? "每秒速率上限须在 10 至 1000 MPS 之间。"
          : "Rate ceiling must be between 10 and 1000 MPS."
      );
      failed = true;
    } else {
      setRateErr(null);
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fallbackEmail.trim())) {
      setEmailErr(
        isZh ? "请输入有效的告警降级通知邮箱。" : "Enter a valid incident fallback email address."
      );
      failed = true;
    } else {
      setEmailErr(null);
    }

    if (failed) {
      setSavedNotice(null);
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSavedNotice(
        isZh
          ? `密钥 ${keyLabel}（上限 ${mps} MPS）与回调端点已保存并同步至全部边缘节点。`
          : `API key ${keyLabel} (${mps} MPS ceiling) and webhook configuration saved across all regions.`
      );
    }, 420);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--pst-bg)",
        color: "var(--pst-ink)",
        fontFamily: "var(--pst-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Console Account Header Bar */}
      <header
        style={{
          backgroundColor: "var(--pst-rail)",
          borderColor: "var(--pst-rail-border)",
          color: "var(--pst-rail-ink)",
        }}
        className="border-b px-4 py-3 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <RelayWaveMark className="h-7 w-7" />
            <div>
              <h1
                style={{ fontFamily: "var(--pst-font-display)" }}
                className="text-sm font-bold sm:text-base"
              >
                {isZh ? "账户凭据与 API 安全设置" : "Account Credentials & API Security"}
              </h1>
              <p style={{ color: "var(--pst-rail-muted)" }} className="text-xs">
                {isZh
                  ? "管理 Account SID、API Signing Keys、Webhook HTTPS 回调与运营商故障切换策略。"
                  : "Manage Account SID, scoped API keys, HTTPS webhook callbacks, and carrier failover policies."}
              </p>
            </div>
          </div>
          <PstBadge tone="success" dot>
            {isZh ? "MFA 已启用" : "MFA Enforced"}
          </PstBadge>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl items-start gap-4 px-4 py-5 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left: API Keys & Webhook Settings Form */}
        <PstCard
          title={isZh ? "API 密钥与 Webhook 签名配置" : "API Keys & Webhook Configuration"}
          subtitle={
            isZh
              ? "带红点字段为必填项，修改后将在 60 秒内生效于全球发信池。"
              : "Fields marked with a red dot are required; updates propagate globally within 60s."
          }
          right={
            <PstBadge tone={savedNotice ? "success" : "primary"} dot>
              {savedNotice ? (isZh ? "已保存" : "Saved") : "LIVE KEY"}
            </PstBadge>
          }
          elevated
          className="lg:col-span-7"
          bodyClassName="space-y-4 p-4 sm:p-5"
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            <div className="grid gap-3 sm:grid-cols-2">
              <PstField
                label={isZh ? "API 密钥标识" : "API Key Label"}
                required
                mono
                value={keyLabel}
                onChange={(e) => setKeyLabel(e.target.value)}
                error={labelErr}
                helpText={
                  isZh ? "用于审计日志与凭据轮换识别。" : "Displayed in audit and rotation logs."
                }
              />
              <PstField
                label={isZh ? "发送速率上限 (MPS)" : "Rate Ceiling (MPS)"}
                required
                mono
                value={rateLimit}
                onChange={(e) => setRateLimit(e.target.value)}
                error={rateErr}
                helpText={isZh ? "允许范围：10–1000 消息/秒。" : "Allowed range: 10–1000 msgs/sec."}
              />
            </div>

            <PstField
              label={isZh ? "Webhook HTTPS 回调地址" : "Webhook HTTPS Callback URL"}
              required
              mono
              value={callbackUrl}
              onChange={(e) => setCallbackUrl(e.target.value)}
              error={urlErr}
              helpText={
                isZh
                  ? "接收投递回执与状态事件，必须启用有效 TLS 1.2+ 证书。"
                  : "Receives signed delivery receipts over verified HTTPS (TLS 1.2+)."
              }
            />

            <PstField
              label={isZh ? "故障降级告警邮箱" : "Failover Alert Email"}
              required
              value={fallbackEmail}
              onChange={(e) => setFallbackEmail(e.target.value)}
              error={emailErr}
              helpText={
                isZh
                  ? "当主回调连续 5 次返回 5xx 时发送值班告警。"
                  : "Notified after 5 consecutive 5xx webhook failures."
              }
            />

            {savedNotice && (
              <PstCallout tone="success" title={isZh ? "配置保存成功" : "Settings Saved"}>
                {savedNotice}
              </PstCallout>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <PstButton type="submit" variant="primary" loading={saving}>
                <PstIcon icon={ShieldCheck} size="xs" />
                {isZh ? "保存并应用配置" : "Save Configuration"}
              </PstButton>
              <PstButton
                variant="secondary"
                onClick={() => {
                  setCallbackUrl("http://plain-http.local");
                  setRateLimit("5000");
                }}
              >
                {isZh ? "填入无效样例校验" : "Test Invalid Input"}
              </PstButton>
            </div>
          </form>
        </PstCard>

        {/* Right: Account Credentials Vault & Resilience Toggles */}
        <div className="space-y-4 lg:col-span-5">
          <PstCard
            title={isZh ? "主账户凭据 (Account Info)" : "Account Info & Auth Token"}
            right={<PstBadge tone="warning">ROTATE 30D</PstBadge>}
            bodyClassName="space-y-3 p-4"
          >
            <div className="space-y-1">
              <div style={{ color: "var(--pst-ink-muted)" }} className="text-[11px] font-semibold">
                Account SID
              </div>
              <div
                style={{
                  backgroundColor: "var(--pst-surface-code)",
                  borderColor: "var(--pst-border)",
                  borderRadius: "var(--pst-radius-sm)",
                  fontFamily: "var(--pst-font-mono)",
                }}
                className="flex items-center justify-between gap-2 border px-3 py-2 text-[11px]"
              >
                <span className="truncate font-semibold">AC8f21d0c94e7a31b04921f8e290c4</span>
                <button
                  type="button"
                  onClick={() => {
                    setCopiedSid(true);
                    window.setTimeout(() => setCopiedSid(false), 1200);
                  }}
                  style={{ color: "var(--pst-primary-ink)" }}
                  className="pst-focus-ring inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-[4px] px-1 py-0.5 text-[10px] font-semibold"
                >
                  <PstIcon icon={copiedSid ? Check : Copy} size="xs" />
                  <span>{copiedSid ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}</span>
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <div style={{ color: "var(--pst-ink-muted)" }} className="text-[11px] font-semibold">
                Auth Token / Signing Key
              </div>
              <div
                style={{
                  backgroundColor: "var(--pst-surface-code)",
                  borderColor: "var(--pst-border)",
                  borderRadius: "var(--pst-radius-sm)",
                  fontFamily: "var(--pst-font-mono)",
                }}
                className="flex items-center justify-between gap-2 border px-3 py-2 text-[11px]"
              >
                <span className="truncate">
                  {revealToken
                    ? "SK_live_8c4f1a92e0d7b64a31f5c209d82a"
                    : "SK_live_8c4f1a••••••••••••••d82a"}
                </span>
                <button
                  type="button"
                  onClick={() => setRevealToken((v) => !v)}
                  style={{ color: "var(--pst-ink-secondary)" }}
                  className="pst-focus-ring inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-[4px] px-1 py-0.5 text-[10px] font-semibold"
                >
                  <PstIcon icon={revealToken ? EyeOff : Eye} size="xs" />
                  <span>{revealToken ? (isZh ? "隐藏" : "Hide") : isZh ? "显示" : "Show"}</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              <PstBadge tone="primary">
                <PstIcon icon={KeyRound} size="xs" />
                messages:write
              </PstBadge>
              <PstBadge tone="success">webhooks:sign</PstBadge>
              <PstBadge tone="neutral">{rateLimit} MPS</PstBadge>
            </div>
          </PstCard>

          <PstCard
            title={isZh ? "投递韧性与隐私保护" : "Delivery Resilience & Privacy"}
            bodyClassName="space-y-3 p-4"
          >
            <PstSwitch
              checked={opts.hmacStrict}
              onChange={(v) => setOpts((o) => ({ ...o, hmacStrict: v }))}
              label={isZh ? "强制 HMAC-SHA256 请求验签" : "Enforce HMAC-SHA256 Signing"}
              helpText={
                isZh
                  ? "每次回调均附带时效防重放签名头。"
                  : "Sign every callback with a 300s replay window."
              }
            />
            <PstSwitch
              checked={opts.carrierFailover}
              onChange={(v) => setOpts((o) => ({ ...o, carrierFailover: v }))}
              label={isZh ? "运营商多通道自动故障切换" : "Automatic Carrier Failover"}
              helpText={
                isZh
                  ? "主路由异常时 500ms 内切换至冗余长号池。"
                  : "Fail over to secondary long-code pool in 500ms."
              }
            />
            <PstSwitch
              checked={opts.redactOtpBodies}
              onChange={(v) => setOpts((o) => ({ ...o, redactOtpBodies: v }))}
              label={isZh ? "日志自动脱敏 OTP 验证码正文" : "Redact OTP Bodies in Logs"}
              helpText={
                isZh
                  ? "控制台遥测表仅保留 SID 与投递状态。"
                  : "Store SIDs & status codes without raw OTP text."
              }
            />
            <PstSwitch
              checked={opts.dualKeyWindow}
              onChange={(v) => setOpts((o) => ({ ...o, dualKeyWindow: v }))}
              label={isZh ? "开启 24h 密钥双轨平滑轮换" : "Enable 24h Dual-Key Rollover"}
              helpText={
                isZh
                  ? "轮换期间同时接受新旧签名密钥。"
                  : "Accept both primary and previous secret for 24h."
              }
            />
          </PstCard>
        </div>
      </main>
    </div>
  );
}
