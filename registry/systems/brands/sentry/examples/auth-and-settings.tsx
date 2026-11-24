import { Bell, Check, Copy, KeyRound, RefreshCw, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  FaultWatchMark,
  SentryBadge,
  SentryButton,
  SentryCard,
  SentryIcon,
  SentrySwitch,
  SentryTextField,
} from "../primitives";

export default function SentryAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [dsnKey, setDsnKey] = React.useState("https://9c4f2a8b1d@ingest.faultwatch.dev/4209");
  const [copied, setCopied] = React.useState(false);
  const [rotating, setRotating] = React.useState(false);

  const [spikePager, setSpikePager] = React.useState(true);
  const [regressionRule, setRegressionRule] = React.useState(true);
  const [piiScrub, setPiiScrub] = React.useState(true);

  const [projectSlug, setProjectSlug] = React.useState("Checkout_API!");
  const [onCallEmail, setOnCallEmail] = React.useState("oncall-invalid");
  const [threshold, setThreshold] = React.useState("250");
  const [submitted, setSubmitted] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState(false);

  const slugError =
    submitted && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(projectSlug.trim())
      ? isZh
        ? "项目标识仅允许小写字母、数字与短横线（如 checkout-api）"
        : "Project slug must be lowercase kebab-case (e.g. checkout-api)"
      : null;

  const emailError =
    submitted && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(onCallEmail.trim())
      ? isZh
        ? "请输入有效的值班告警邮箱地址"
        : "Enter a valid on-call escalation email address"
      : null;

  const thresholdNum = Number(threshold);
  const thresholdError =
    submitted && (!Number.isFinite(thresholdNum) || thresholdNum < 10 || thresholdNum > 50000)
      ? isZh
        ? "阈值必须为 10 至 50,000 之间的事件数"
        : "Threshold must be an event count between 10 and 50,000"
      : null;

  const handleCopy = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const handleRotate = () => {
    setRotating(true);
    window.setTimeout(() => {
      const rand = Math.random().toString(16).slice(2, 12);
      setDsnKey(`https://${rand}@ingest.faultwatch.dev/4209`);
      setRotating(false);
    }, 800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setSavedNotice(false);
    const slugOk = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(projectSlug.trim());
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(onCallEmail.trim());
    const numOk = Number.isFinite(thresholdNum) && thresholdNum >= 10 && thresholdNum <= 50000;
    if (!slugOk || !emailOk || !numOk) return;
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSavedNotice(true);
    }, 700);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--snt-bg-canvas)",
        color: "var(--snt-ink)",
        fontFamily: "var(--snt-font-sans)",
      }}
      className="min-w-0 space-y-5 overflow-x-hidden p-4 sm:p-6"
    >
      {/* Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <FaultWatchMark className="h-8 w-8" />
          <div className="min-w-0">
            <h1
              style={{ fontFamily: "var(--snt-font-display)" }}
              className="text-lg font-bold tracking-tight"
            >
              {isZh ? "项目 DSN 密钥与告警规则" : "Project DSN Keys & Alert Rules"}
            </h1>
            <p style={{ color: "var(--snt-ink-muted)" }} className="text-xs">
              {isZh
                ? "管理客户端采集密钥、PII 脱敏策略与值班突增通知校验"
                : "Manage ingestion DSNs, server-side PII scrubbing, and validated on-call alert thresholds"}
            </p>
          </div>
        </div>
        <SentryBadge tone="success" dot mono>
          TLS 1.3 · PII SCRUB ON
        </SentryBadge>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: DSN Key & Protection Switches */}
        <div className="min-w-0 space-y-4 lg:col-span-5">
          <SentryCard className="space-y-3.5 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-xs font-bold">
                <SentryIcon icon={KeyRound} size="sm" className="text-[var(--snt-iris)]" />
                {isZh ? "客户端采集 DSN" : "Client Ingestion DSN"}
              </span>
              <SentryBadge tone="iris" mono>
                ACTIVE
              </SentryBadge>
            </div>
            <div
              style={{
                backgroundColor: "var(--snt-bg-code)",
                borderColor: "var(--snt-border)",
                borderRadius: "var(--snt-radius-sm)",
                fontFamily: "var(--snt-font-mono)",
              }}
              className="overflow-x-auto border px-3 py-2 text-[11.5px]"
            >
              {dsnKey}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <SentryButton variant="outline" size="sm" onClick={handleCopy}>
                <SentryIcon icon={copied ? Check : Copy} size="xs" />
                {copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制 DSN" : "Copy DSN"}
              </SentryButton>
              <SentryButton variant="danger" size="sm" loading={rotating} onClick={handleRotate}>
                <SentryIcon icon={RefreshCw} size="xs" />
                {isZh ? "轮换密钥" : "Rotate Key"}
              </SentryButton>
            </div>
          </SentryCard>

          <SentryCard className="divide-y divide-[var(--snt-border)]">
            {[
              {
                title: isZh ? "异常突增自动呼叫值班" : "Auto-Page on Error Spike",
                desc: isZh
                  ? "5 分钟内超出基线 3 倍触发 PagerDuty"
                  : "Trigger PagerDuty at 3x 5m baseline",
                checked: spikePager,
                onChange: setSpikePager,
              },
              {
                title: isZh ? "已解决问题回归告警" : "Regression Re-Open Alert",
                desc: isZh
                  ? "新版本再次命中已关闭堆栈时立即提醒"
                  : "Notify immediately if a resolved issue returns",
                checked: regressionRule,
                onChange: setRegressionRule,
              },
              {
                title: isZh ? "服务端敏感字段脱敏 (PII)" : "Server-Side PII Scrubbing",
                desc: isZh
                  ? "自动擦除 Authorization、Cookie 与银行卡号"
                  : "Strip auth headers, cookies, and card numbers",
                checked: piiScrub,
                onChange: setPiiScrub,
              },
            ].map((row) => (
              <div key={row.title} className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <div className="text-xs font-semibold">{row.title}</div>
                  <div style={{ color: "var(--snt-ink-muted)" }} className="mt-0.5 text-[11px]">
                    {row.desc}
                  </div>
                </div>
                <SentrySwitch checked={row.checked} onChange={row.onChange} ariaLabel={row.title} />
              </div>
            ))}
          </SentryCard>
        </div>

        {/* Right: Validated Project & Alert Rule Form */}
        <SentryCard className="p-4 sm:p-5 lg:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <SentryIcon icon={Bell} size="sm" className="text-[var(--snt-iris)]" />
                <h2 style={{ fontFamily: "var(--snt-font-display)" }} className="text-sm font-bold">
                  {isZh ? "配置值班告警规则与校验" : "Configure Validated On-Call Alert Rule"}
                </h2>
              </div>
              <SentryButton
                variant="ghost"
                size="sm"
                onClick={() => {
                  setProjectSlug("checkout-api");
                  setOnCallEmail("sre-oncall@faultwatch.dev");
                  setThreshold("250");
                  setSubmitted(false);
                  setSavedNotice(false);
                }}
              >
                {isZh ? "填入合法示例" : "Fill Valid Values"}
              </SentryButton>
            </div>

            <SentryTextField
              id="snt-project-slug"
              label={isZh ? "项目标识 (Project Slug)" : "Project Slug"}
              value={projectSlug}
              onChange={(e) => setProjectSlug(e.target.value)}
              error={slugError}
              hint={
                isZh
                  ? "用于区分环境与 Source Map 归属，如 checkout-api"
                  : "Used to bind releases & source maps, e.g. checkout-api"
              }
              mono
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <SentryTextField
                id="snt-oncall-email"
                type="email"
                label={isZh ? "值班升级邮箱" : "On-Call Escalation Email"}
                value={onCallEmail}
                onChange={(e) => setOnCallEmail(e.target.value)}
                error={emailError}
              />
              <SentryTextField
                id="snt-spike-threshold"
                inputMode="numeric"
                label={isZh ? "15 分钟触发阈值（事件数）" : "15-Min Trigger Threshold (Events)"}
                value={threshold}
                onChange={(e) => setThreshold(e.target.value)}
                error={thresholdError}
                mono
              />
            </div>

            {savedNotice ? (
              <div
                role="status"
                style={{
                  backgroundColor: "var(--snt-success-soft)",
                  color: "var(--snt-success-ink)",
                  borderRadius: "var(--snt-radius-sm)",
                }}
                className="flex items-center gap-2 px-3 py-2 text-xs font-semibold"
              >
                <SentryIcon icon={ShieldCheck} size="sm" />
                <span>
                  {isZh
                    ? `告警规则已生效：${projectSlug} 超出 ${threshold} 次异常将通知 ${onCallEmail}`
                    : `Alert rule saved: ${projectSlug} will escalate to ${onCallEmail} above ${threshold} events.`}
                </span>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
              <SentryButton
                variant="outline"
                onClick={() => {
                  setProjectSlug("Checkout_API!");
                  setOnCallEmail("oncall-invalid");
                  setThreshold("4");
                  setSubmitted(true);
                  setSavedNotice(false);
                }}
              >
                {isZh ? "触发校验错误态" : "Trigger Error States"}
              </SentryButton>
              <SentryButton type="submit" variant="iris" loading={saving}>
                <SentryIcon icon={Check} size="xs" />
                {isZh ? "保存告警策略" : "Save Alert Policy"}
              </SentryButton>
            </div>
          </form>
        </SentryCard>
      </div>
    </div>
  );
}
