import { KeyRound, ShieldCheck, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  DdgAlert,
  DdgBadge,
  DdgButton,
  DdgIcon,
  DdgQueryInput,
  DdgSectionHeader,
  DdgSwitch,
  HoundTraceMark,
} from "../primitives";

type RetentionTier = "7d" | "15d" | "30d";

const QUOTA_ROWS = [
  {
    signalZh: "APM 分布式链路跨度",
    signalEn: "APM Indexed Spans",
    used: "482M",
    limit: "600M",
    pct: "80.3%",
    status: "ok" as const,
  },
  {
    signalZh: "结构化日志索引量",
    signalEn: "Indexed Log Events",
    used: "1.42B",
    limit: "1.50B",
    pct: "94.7%",
    status: "warn" as const,
  },
  {
    signalZh: "自定义高基数指标",
    signalEn: "Custom Metrics Series",
    used: "64,200",
    limit: "100,000",
    pct: "64.2%",
    status: "ok" as const,
  },
  {
    signalZh: "合成拨测与 RUM 会话",
    signalEn: "Synthetic & RUM Runs",
    used: "910K",
    limit: "1.20M",
    pct: "75.8%",
    status: "ok" as const,
  },
];

export default function DatadogOpsAuthSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [keyAlias, setKeyAlias] = React.useState("prod-us-east-otel-collector");
  const [ingestKey, setIngestKey] = React.useState("ht_live_98a4f21c0e77b3d1");
  const [submitted, setSubmitted] = React.useState(false);
  const [retention, setRetention] = React.useState<RetentionTier>("15d");
  const [sloAutoPage, setSloAutoPage] = React.useState(true);
  const [piiScrubbing, setPiiScrubbing] = React.useState(true);
  const [logCapGuard, setLogCapGuard] = React.useState(false);

  const aliasError =
    keyAlias.trim().length < 4
      ? isZh
        ? "密钥标识名称至少需要 4 个字符（仅允许小写字母、数字与短横线）。"
        : "Key alias must be at least 4 characters (lowercase letters, digits, hyphens)."
      : undefined;

  const keyError = !/^ht_(live|stage)_[a-f0-9]{12,}$/i.test(ingestKey.trim())
    ? isZh
      ? "采集密钥必须以 ht_live_ 或 ht_stage_ 开头并包含至少 12 位十六进制校验码。"
      : "Agent API key must start with ht_live_ or ht_stage_ followed by 12+ hex chars."
    : undefined;

  const handleProvision = (e: React.FormEvent) => {
    e.preventDefault();
    if (aliasError || keyError) {
      setSubmitted(false);
      return;
    }
    setSubmitted(true);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ddg-bg)",
        color: "var(--ddg-ink)",
        fontFamily: "var(--ddg-font-sans)",
      }}
      className="w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-5">
        <header
          style={{
            backgroundColor: "var(--ddg-surface-card)",
            borderColor: "var(--ddg-border)",
            borderRadius: "var(--ddg-radius-sm)",
            boxShadow: "var(--ddg-shadow-card)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border p-4"
        >
          <HoundTraceMark envLabel="ORG SECURITY" />
          <div className="flex flex-wrap items-center gap-2">
            <DdgBadge tone="violet" mono>
              ORG: HOUND-PROD-01
            </DdgBadge>
            <DdgBadge tone="ok" dot>
              {isZh ? "SSO 强制开启" : "SAML SSO ENFORCED"}
            </DdgBadge>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left: Validated Agent API Key Provisioning Form */}
          <form
            onSubmit={handleProvision}
            style={{
              backgroundColor: "var(--ddg-surface-card)",
              borderColor: "var(--ddg-border)",
              borderRadius: "var(--ddg-radius-sm)",
              boxShadow: "var(--ddg-shadow-card)",
            }}
            className="min-w-0 space-y-4 border p-4 sm:p-5 lg:col-span-6"
          >
            <DdgSectionHeader
              kicker={isZh ? "采集认证凭证" : "AGENT INGEST CREDENTIALS"}
              title={isZh ? "签发与校验 Agent API 密钥" : "Provision & Validate Agent API Key"}
              subtitle={
                isZh
                  ? "支持实时格式核验，签发后自动同步至集群 OTLP Collector 环境变量。"
                  : "Real-time format validation before syncing into cluster OTLP Collector secrets."
              }
            />

            <DdgQueryInput
              id="ddg-key-alias"
              label={isZh ? "采集器密钥别名" : "Collector Key Alias"}
              value={keyAlias}
              onChange={(v) => {
                setKeyAlias(v);
                setSubmitted(false);
              }}
              placeholder="prod-us-east-otel-collector"
              leftIcon={<DdgIcon icon={KeyRound} size="sm" />}
              error={aliasError}
              hint={
                isZh
                  ? "建议包含集群区域与环境前缀。"
                  : "Include cluster region and environment prefix."
              }
            />

            <DdgQueryInput
              id="ddg-api-key"
              label={isZh ? "Agent 写入密钥（校验格式）" : "Agent Ingest Key (Validated Format)"}
              value={ingestKey}
              onChange={(v) => {
                setIngestKey(v);
                setSubmitted(false);
              }}
              placeholder="ht_live_98a4f21c0e77b3d1"
              leftIcon={<DdgIcon icon={ShieldCheck} size="sm" />}
              error={keyError}
              hint={
                isZh
                  ? "示例：ht_live_98a4f21c0e77b3d1（输入非法字符可预览报错态）"
                  : "Example: ht_live_98a4f21c0e77b3d1 (edit to test inline error alert)"
              }
            />

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <DdgButton
                type="submit"
                variant="primary"
                disabled={Boolean(aliasError || keyError)}
                leftIcon={<DdgIcon icon={KeyRound} size="sm" />}
              >
                {isZh ? "校验并激活密钥" : "Verify & Activate Key"}
              </DdgButton>
              <DdgButton
                variant="default"
                size="sm"
                onClick={() => {
                  setIngestKey("bad-key-format");
                  setSubmitted(false);
                }}
              >
                {isZh ? "模拟错误密钥" : "Test Invalid Key"}
              </DdgButton>
            </div>

            {submitted && !aliasError && !keyError && (
              <DdgAlert
                tone="ok"
                title={isZh ? "采集密钥校验通过并已下发" : "Agent Ingest Key Verified & Synced"}
              >
                {isZh
                  ? `密钥 ${keyAlias} 已绑定至 ${retention} 日志索引留存策略。`
                  : `Key ${keyAlias} is bound to the ${retention} log index retention policy.`}
              </DdgAlert>
            )}
          </form>

          {/* Right: Monitor Routing & Log Retention Policies */}
          <div
            style={{
              backgroundColor: "var(--ddg-surface-card)",
              borderColor: "var(--ddg-border)",
              borderRadius: "var(--ddg-radius-sm)",
              boxShadow: "var(--ddg-shadow-card)",
            }}
            className="min-w-0 space-y-3 border p-4 sm:p-5 lg:col-span-6"
          >
            <DdgSectionHeader
              kicker={isZh ? "告警路由与留存策略" : "MONITOR ROUTING & RETENTION"}
              title={isZh ? "值班升级与隐私脱敏控制" : "On-Call Escalation & Scrubbing"}
            />

            <DdgSwitch
              label={isZh ? "SLO 燃烧率超 4x 自动电话值班" : "Auto-Page on >4x SLO Burn Rate"}
              description={
                isZh
                  ? "当 1h 与 6h 双窗口燃烧率同时越过阈值时立即通知主备值班工程师。"
                  : "Trigger primary on-call pager when 1h and 6h burn windows cross 4.0x concurrently."
              }
              checked={sloAutoPage}
              onChange={setSloAutoPage}
            />

            <DdgSwitch
              label={isZh ? "边缘日志敏感字段自动脱敏 (PII)" : "Edge PII & Card-Token Scrubbing"}
              description={
                isZh
                  ? "在写入冷热索引前自动掩码邮箱、令牌与支付卡号字段。"
                  : "Redact email addresses, bearer tokens, and payment PAN fields before indexing."
              }
              checked={piiScrubbing}
              onChange={setPiiScrubbing}
            />

            <DdgSwitch
              label={isZh ? "日志每日配额熔断保护" : "Daily Log Volume Circuit Breaker"}
              description={
                isZh
                  ? "摄取量达到月度配额 95% 时自动降级 DEBUG 级别写入以控费。"
                  : "Drop DEBUG log ingestion automatically above 95% monthly quota to prevent overages."
              }
              checked={logCapGuard}
              onChange={setLogCapGuard}
            />

            <div className="space-y-1.5 pt-1">
              <div
                style={{ color: "var(--ddg-ink-muted)" }}
                className="flex items-center gap-1.5 text-[11.5px] font-semibold"
              >
                <DdgIcon icon={SlidersHorizontal} size="xs" />
                <span>{isZh ? "热索引日志留存窗口" : "Hot Log Index Retention Window"}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(["7d", "15d", "30d"] as const).map((tier) => (
                  <DdgButton
                    key={tier}
                    size="sm"
                    variant={retention === tier ? "primary" : "default"}
                    onClick={() => setRetention(tier)}
                  >
                    {tier.toUpperCase()}
                  </DdgButton>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Organization Ingestion Quota Matrix (overflow-x-auto) */}
        <section
          style={{
            backgroundColor: "var(--ddg-surface-card)",
            borderColor: "var(--ddg-border)",
            borderRadius: "var(--ddg-radius-sm)",
            boxShadow: "var(--ddg-shadow-card)",
          }}
          className="space-y-3 border p-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 style={{ fontFamily: "var(--ddg-font-display)" }} className="text-[15px] font-bold">
              {isZh ? "组织月度遥测采集配额概览" : "Monthly Telemetry Ingestion Quota"}
            </h3>
            <DdgBadge tone="neutral" mono>
              RETENTION: {retention.toUpperCase()}
            </DdgBadge>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-[12.5px]">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--ddg-surface-elevated)",
                    borderBottomColor: "var(--ddg-border)",
                    color: "var(--ddg-ink-muted)",
                  }}
                  className="border-b text-[11px] font-bold tracking-[0.05em] uppercase"
                >
                  <th className="px-3 py-2">{isZh ? "遥测信号维度" : "Telemetry Pillar"}</th>
                  <th className="px-3 py-2 text-right">{isZh ? "当前已用" : "Current Usage"}</th>
                  <th className="px-3 py-2 text-right">{isZh ? "合同配额" : "Committed Cap"}</th>
                  <th className="px-3 py-2 text-right">{isZh ? "使用率" : "Utilization"}</th>
                  <th className="px-3 py-2 text-right">{isZh ? "健康状态" : "Status"}</th>
                </tr>
              </thead>
              <tbody>
                {QUOTA_ROWS.map((r) => (
                  <tr
                    key={r.signalEn}
                    style={{ borderBottomColor: "var(--ddg-border)" }}
                    className="border-b last:border-b-0"
                  >
                    <td className="px-3 py-2.5 font-semibold" style={{ color: "var(--ddg-ink)" }}>
                      {isZh ? r.signalZh : r.signalEn}
                    </td>
                    <td
                      style={{ fontFamily: "var(--ddg-font-mono)", color: "var(--ddg-ink)" }}
                      className="ddg-tabular px-3 py-2.5 text-right font-semibold"
                    >
                      {r.used}
                    </td>
                    <td
                      style={{ fontFamily: "var(--ddg-font-mono)", color: "var(--ddg-ink-muted)" }}
                      className="ddg-tabular px-3 py-2.5 text-right"
                    >
                      {r.limit}
                    </td>
                    <td
                      style={{
                        fontFamily: "var(--ddg-font-mono)",
                        color: "var(--ddg-primary-ink)",
                      }}
                      className="ddg-tabular px-3 py-2.5 text-right font-bold"
                    >
                      {r.pct}
                    </td>
                    <td className="px-3 py-2.5 text-right">
                      <DdgBadge tone={r.status} dot>
                        {r.status === "warn"
                          ? isZh
                            ? "接近阈值"
                            : "Near Cap"
                          : isZh
                            ? "正常"
                            : "Healthy"}
                      </DdgBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
