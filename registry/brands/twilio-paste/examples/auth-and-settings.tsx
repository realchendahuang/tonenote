import * as React from "react";
import {
  PstBadge,
  PstButton,
  PstCallout,
  PstCard,
  PstField,
  PstSwitch,
  RelayWaveMark,
} from "../primitives";

export default function TwilioPasteAuthAndSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  const [keyLabel, setKeyLabel] = React.useState("prod-otp-dispatcher-eu");
  const [callbackUrl, setCallbackUrl] = React.useState("https://hooks.relaypulse.example/sms");
  const [rateLimit, setRateLimit] = React.useState("120");
  const [fallbackEmail, setFallbackEmail] = React.useState("comms-ops@relaypulse.example");

  const [labelErr, setLabelErr] = React.useState<string | null>(null);
  const [urlErr, setUrlErr] = React.useState<string | null>(null);
  const [rateErr, setRateErr] = React.useState<string | null>(null);
  const [emailErr, setEmailErr] = React.useState<string | null>(null);

  const [saving, setSaving] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState<string | null>(null);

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
          ? `密钥 ${keyLabel}（上限 ${mps} MPS）与回调端点已完成无障碍校验并保存生效。`
          : `API key ${keyLabel} (${mps} MPS ceiling) and webhook configuration verified and saved.`
      );
    }, 440);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--pst-bg)",
        color: "var(--pst-ink)",
        fontFamily: "var(--pst-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-4 lg:grid-cols-12">
        <PstCard
          title={isZh ? "API 密钥与 Webhook 签名设置" : "API Keys & Webhook Signing Settings"}
          right={
            <PstBadge tone={savedNotice ? "success" : "primary"} dot>
              {savedNotice ? (isZh ? "已验签保存" : "Saved") : "LIVE KEY"}
            </PstBadge>
          }
          elevated
          className="lg:col-span-7"
          bodyClassName="space-y-4 p-4 sm:p-5"
        >
          <div className="flex items-center gap-2.5">
            <RelayWaveMark className="h-6 w-6" />
            <div className="min-w-0">
              <div className="text-xs font-semibold">
                {isZh ? "脉冲通信台 · 标杆无障碍表单" : "RelayPulse Accessible Form Ergonomics"}
              </div>
              <p style={{ color: "var(--pst-ink-muted)" }} className="text-[11px]">
                {isZh
                  ? "红点标注必填项，底部持久化帮助文本，校验失败时呈现带图标 role=alert 提示。"
                  : "Required dots, persistent help text, and icon-prefixed role=alert validation."}
              </p>
            </div>
          </div>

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
                helpText={isZh ? "范围 10–1000 消息/秒。" : "Allowed range: 10–1000 msgs/sec."}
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
                  ? "接收投递回执与状态事件，必须启用有效 TLS 证书。"
                  : "Receives signed delivery receipts over verified HTTPS."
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
                  ? "当主回调连续 5 次 5xx 失败时发送告警。"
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
                {isZh ? "校验并保存配置" : "Validate & Save Settings"}
              </PstButton>
              <PstButton
                variant="secondary"
                onClick={() => {
                  setCallbackUrl("http://plain-http.local");
                  setRateLimit("5000");
                }}
              >
                {isZh ? "填充错误样例" : "Test Form Errors"}
              </PstButton>
            </div>
          </form>
        </PstCard>

        <div className="space-y-4 lg:col-span-5">
          <PstCard
            title={isZh ? "投递韧性与隐私开关" : "Delivery Resilience & Privacy"}
            bodyClassName="space-y-3 p-4"
          >
            <PstSwitch
              checked={opts.hmacStrict}
              onChange={(v) => setOpts((o) => ({ ...o, hmacStrict: v }))}
              label={isZh ? "强制 HMAC-SHA256 请求验签" : "Enforce HMAC-SHA256 Signing"}
              helpText={
                isZh
                  ? "每次回调均附带时效防重放签名头。"
                  : "Sign every callback with replay window."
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
                  : "Store SIDs & status only without OTP text."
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

          <PstCard
            title={isZh ? "当前活跃 Signing Key" : "Active Signing Credential"}
            right={<PstBadge tone="warning">ROTATE 30D</PstBadge>}
            bodyClassName="space-y-2.5 p-4"
          >
            <div
              style={{
                backgroundColor: "var(--pst-surface-code)",
                borderColor: "var(--pst-border)",
                borderRadius: "var(--pst-radius-sm)",
                fontFamily: "var(--pst-font-mono)",
              }}
              className="overflow-x-auto border px-3 py-2 text-[11px]"
            >
              SK_live_8c4f1a••••••••••••d82a
            </div>
            <div className="flex flex-wrap gap-1.5">
              <PstBadge tone="primary">messages:write</PstBadge>
              <PstBadge tone="success">webhooks:sign</PstBadge>
              <PstBadge tone="neutral">{rateLimit} MPS</PstBadge>
            </div>
          </PstCard>
        </div>
      </div>
    </div>
  );
}
