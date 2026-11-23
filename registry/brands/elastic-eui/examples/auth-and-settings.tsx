import { BellRing, CheckCircle2, KeyRound, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  EuiBadge,
  EuiButton,
  EuiIcon,
  EuiPanel,
  EuiSwitch,
  EuiTextField,
  MetricPulseMark,
} from "../primitives";

export default function EuiAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  const [ruleName, setRuleName] = React.useState("checkout-5xx-burn-rate");
  const [threshold, setThreshold] = React.useState("2.5");
  const [webhookUrl, setWebhookUrl] = React.useState("https://hooks.metricpulse.example/pager");

  const [ruleErr, setRuleErr] = React.useState<string | null>(null);
  const [thresholdErr, setThresholdErr] = React.useState<string | null>(null);
  const [webhookErr, setWebhookErr] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState<string | null>(null);

  const [toggles, setToggles] = React.useState({
    autoColdTier: true,
    piiScrub: true,
    tailSampling: true,
    crossCluster: false,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    let invalid = false;

    if (!/^[a-z0-9-]{4,}$/.test(ruleName.trim())) {
      setRuleErr(
        isZh
          ? "规则标识须为至少 4 位小写字母、数字或短横线（如 checkout-5xx-alert）。"
          : "Rule slug must be at least 4 lowercase alphanumeric or hyphen characters."
      );
      invalid = true;
    } else {
      setRuleErr(null);
    }

    const numVal = Number.parseFloat(threshold);
    if (Number.isNaN(numVal) || numVal <= 0 || numVal > 100) {
      setThresholdErr(
        isZh
          ? "错误率阈值必须介于 0.1% 与 100% 之间。"
          : "Error rate threshold must be between 0.1 and 100."
      );
      invalid = true;
    } else {
      setThresholdErr(null);
    }

    if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(webhookUrl.trim())) {
      setWebhookErr(
        isZh
          ? "告警通知 Webhook 必须使用 HTTPS 协议地址。"
          : "Alert webhook destination must use a valid HTTPS URL."
      );
      invalid = true;
    } else {
      setWebhookErr(null);
    }

    if (invalid) {
      setSavedNotice(null);
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSavedNotice(
        isZh
          ? `规则 ${ruleName} 已生效，阈值 > ${numVal}% 将触发 Webhook。`
          : `Rule ${ruleName} active; alerts will fire above ${numVal}%.`
      );
    }, 360);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--eui-bg-canvas)",
        color: "var(--eui-ink)",
        fontFamily: "var(--eui-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-5 lg:grid-cols-12">
        {/* Left: Alert Rule & Webhook Validation Form */}
        <EuiPanel elevated className="min-w-0 space-y-4 p-5 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <MetricPulseMark className="h-6 w-6" />
                <span
                  style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink-muted)" }}
                  className="text-[11px] font-semibold uppercase tracking-[0.08em]"
                >
                  {isZh ? "告警规则与采集凭证" : "ALERTING & INGEST AUTH"}
                </span>
              </div>
              <h1 className="text-lg font-bold tracking-[-0.02em]">
                {isZh ? "配置 SLO 异常告警与 Webhook 校验" : "Configure SLO Alert Rule & Webhook"}
              </h1>
            </div>
            <EuiBadge tone={savedNotice ? "mint" : "blue"} dot>
              {savedNotice ? (isZh ? "已部署" : "Deployed") : isZh ? "草稿态" : "Draft"}
            </EuiBadge>
          </div>

          <form onSubmit={handleSave} noValidate className="space-y-3.5">
            <EuiTextField
              id="eui-rule-name"
              label={isZh ? "规则唯一标识 (Rule Slug)" : "Alert Rule Slug"}
              value={ruleName}
              onChange={(e) => {
                setRuleName(e.target.value);
                if (ruleErr) setRuleErr(null);
              }}
              mono
              error={ruleErr}
              hint={
                isZh
                  ? "仅允许小写字母、数字和短横线"
                  : "Lowercase letters, digits, and hyphens only"
              }
            />

            <EuiTextField
              id="eui-threshold"
              label={isZh ? "5xx 错误率触发阈值 (%)" : "5xx Error Rate Threshold (%)"}
              value={threshold}
              onChange={(e) => {
                setThreshold(e.target.value);
                if (thresholdErr) setThresholdErr(null);
              }}
              mono
              error={thresholdErr}
            />

            <EuiTextField
              id="eui-webhook"
              label={isZh ? "通知 Webhook 地址 (HTTPS)" : "Notification Webhook URL (HTTPS)"}
              value={webhookUrl}
              onChange={(e) => {
                setWebhookUrl(e.target.value);
                if (webhookErr) setWebhookErr(null);
              }}
              mono
              error={webhookErr}
            />

            {savedNotice ? (
              <div
                style={{
                  backgroundColor: "var(--eui-mint-soft)",
                  border: "1px solid var(--eui-mint)",
                  color: "var(--eui-mint-ink)",
                  borderRadius: "var(--eui-radius-sm)",
                }}
                className="flex items-center gap-2 px-3 py-2 text-xs font-semibold"
              >
                <EuiIcon icon={CheckCircle2} size="sm" />
                <span>{savedNotice}</span>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <EuiButton type="submit" variant="primary" loading={saving}>
                <EuiIcon icon={BellRing} size="xs" />
                <span>
                  {saving
                    ? isZh
                      ? "正在保存规则…"
                      : "Deploying rule…"
                    : isZh
                      ? "保存并启用规则"
                      : "Save Alert Rule"}
                </span>
              </EuiButton>
              <EuiButton
                variant="secondary"
                onClick={() => {
                  setRuleName("BAD SLUG!");
                  setThreshold("250");
                  setWebhookUrl("http://insecure-endpoint");
                }}
              >
                <span>{isZh ? "填入非法样例" : "Trigger Validation"}</span>
              </EuiButton>
            </div>
          </form>
        </EuiPanel>

        {/* Right: Cluster Pipeline & Retention Policies */}
        <EuiPanel className="min-w-0 space-y-4 p-5 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-sm font-bold">
              <EuiIcon icon={KeyRound} size="sm" className="text-[var(--eui-blue)]" />
              <span>{isZh ? "采集管道与合规策略" : "Ingest Pipeline & Compliance"}</span>
            </div>
            <EuiIcon icon={ShieldCheck} size="sm" className="text-[var(--eui-mint)]" />
          </div>

          <div className="space-y-2.5">
            {(
              [
                {
                  key: "autoColdTier",
                  title: { zh: "30 天热温冷自动降冷", en: "30-Day Hot-to-Cold Rollover" },
                  desc: {
                    zh: "自动将超过 7 天的日志分片压缩至对象存储冷层。",
                    en: "Compress log shards older than 7 days into cold object storage.",
                  },
                },
                {
                  key: "piiScrub",
                  title: { zh: "采集侧 PII 敏感字段脱敏", en: "Ingest-Time PII Redaction" },
                  desc: {
                    zh: "在写入索引前自动掩码邮箱、银行卡号与授权头。",
                    en: "Mask emails, card tokens, and auth headers before indexing.",
                  },
                },
                {
                  key: "tailSampling",
                  title: { zh: "错误链路 100% 尾部采样", en: "100% Tail Sampling on 5xx" },
                  desc: {
                    zh: "保留所有 HTTP 5xx 与 P99 慢请求完整 Span 树。",
                    en: "Retain complete span trees for all HTTP 5xx and P99 outliers.",
                  },
                },
                {
                  key: "crossCluster",
                  title: { zh: "跨区域联合检索 (CCS)", en: "Cross-Cluster Search (CCS)" },
                  desc: {
                    zh: "允许 EU 与 US 集群通过单条 KQL 联合聚合查询。",
                    en: "Query EU and US clusters together from a single KQL bar.",
                  },
                },
              ] as const
            ).map((row) => (
              <div
                key={row.key}
                style={{
                  backgroundColor: "var(--eui-bg-subtle)",
                  border: "1px solid var(--eui-border)",
                  borderRadius: "var(--eui-radius-sm)",
                }}
                className="flex items-start justify-between gap-3 p-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="text-xs font-semibold">{row.title[locale]}</div>
                  <div style={{ color: "var(--eui-ink-muted)" }} className="text-[11px]">
                    {row.desc[locale]}
                  </div>
                </div>
                <EuiSwitch
                  checked={toggles[row.key]}
                  onCheckedChange={() =>
                    setToggles((prev) => ({ ...prev, [row.key]: !prev[row.key] }))
                  }
                  label={row.title[locale]}
                />
              </div>
            ))}
          </div>
        </EuiPanel>
      </div>
    </div>
  );
}
