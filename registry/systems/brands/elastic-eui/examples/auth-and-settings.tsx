import { BellRing, KeyRound, Plus, ShieldCheck, Trash2 } from "lucide-react";
import * as React from "react";
import {
  EuiBadge,
  EuiButton,
  EuiHeaderBar,
  EuiHealth,
  EuiIcon,
  EuiPanel,
  EuiProgress,
  EuiSelect,
  EuiSwitch,
  EuiTabs,
  EuiTextField,
  EuiToast,
} from "../primitives";

type ManagementTab = "alerting" | "slos" | "fleet";

interface IngestKey {
  id: string;
  name: string;
  prefix: string;
  role: string;
  created: string;
  active: boolean;
}

const INITIAL_KEYS: IngestKey[] = [
  {
    id: "fk-1",
    name: "fleet-prod-eu-k8s",
    prefix: "es_api_8f42b9c1...",
    role: "Fleet Server Ingest",
    created: "9d ago",
    active: true,
  },
  {
    id: "fk-2",
    name: "otel-collector-gateway",
    prefix: "es_api_2a19d7e0...",
    role: "APM & Logs Writer",
    created: "27d ago",
    active: true,
  },
];

export default function EuiAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<ManagementTab>("alerting");

  const [ruleName, setRuleName] = React.useState("checkout-5xx-burn-rate");
  const [kqlCond, setKqlCond] = React.useState(
    'service.name: "checkout-api" AND http.response.status_code >= 500'
  );
  const [threshold, setThreshold] = React.useState("2.5");
  const [sloTarget, setSloTarget] = React.useState("99.90");
  const [connector, setConnector] = React.useState("pagerduty-oncall");
  const [webhookUrl, setWebhookUrl] = React.useState("https://hooks.elastic-ops.example/pager");

  const [ruleErr, setRuleErr] = React.useState<string | null>(null);
  const [thresholdErr, setThresholdErr] = React.useState<string | null>(null);
  const [webhookErr, setWebhookErr] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [toast, setToast] = React.useState<{ title: string; message: string } | null>(null);

  const [keys, setKeys] = React.useState<IngestKey[]>(INITIAL_KEYS);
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
          ? "规则标识须为至少 4 位小写字母、数字或短横线。"
          : "Rule slug must be at least 4 lowercase alphanumeric or hyphen chars."
      );
      invalid = true;
    } else {
      setRuleErr(null);
    }

    const numVal = Number.parseFloat(threshold);
    if (Number.isNaN(numVal) || numVal <= 0 || numVal > 100) {
      setThresholdErr(
        isZh
          ? "5xx 错误率阈值必须介于 0.1% 与 100% 之间。"
          : "Threshold must be between 0.1 and 100."
      );
      invalid = true;
    } else {
      setThresholdErr(null);
    }

    if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(webhookUrl.trim())) {
      setWebhookErr(
        isZh
          ? "通知连接器必须使用合法 HTTPS 地址。"
          : "Webhook connector must use a valid HTTPS URL."
      );
      invalid = true;
    } else {
      setWebhookErr(null);
    }

    if (invalid) {
      setToast(null);
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setToast({
        title: isZh ? "Kibana 告警规则已部署" : "Kibana Alerting Rule Deployed",
        message: isZh
          ? `规则 ${ruleName} 已生效（阈值 > ${numVal}% · SLO ${sloTarget}% · 连接器 ${connector}）。`
          : `Rule ${ruleName} active (threshold > ${numVal}%, SLO ${sloTarget}%, connector ${connector}).`,
      });
    }, 360);
  };

  const generateKey = () => {
    const tokenSuffix = Math.random().toString(16).slice(2, 10);
    setKeys((prev) => [
      {
        id: `fk-${Date.now()}`,
        name: `fleet-ingest-agent-${prev.length + 1}`,
        prefix: `es_api_${tokenSuffix}...`,
        role: "Fleet Agent Ingest",
        created: "just now",
        active: true,
      },
      ...prev,
    ]);
    setToast({
      title: isZh ? "Fleet 采集 API 密钥已签发" : "Fleet Ingest API Key Created",
      message: isZh
        ? `新密钥 es_api_${tokenSuffix}... 已绑定最小权限写索引角色。`
        : `Key es_api_${tokenSuffix}... scoped to least-privilege ingest pipeline.`,
    });
  };

  const revokeKey = (id: string) => {
    setKeys((prev) => prev.map((k) => (k.id === id ? { ...k, active: false } : k)));
  };

  return (
    <div
      style={{
        backgroundColor: "var(--eui-bg-canvas)",
        color: "var(--eui-ink)",
        fontFamily: "var(--eui-font-sans)",
      }}
      className="flex min-h-full w-full flex-col overflow-x-hidden"
    >
      {/* Kibana Stack Management Header */}
      <EuiHeaderBar
        breadcrumbs={[
          "Management",
          "Stack Management",
          isZh ? "告警与采集密钥" : "Rules, SLOs & Fleet Keys",
        ]}
        right={
          <>
            <EuiHealth tone="success">{isZh ? "Elasticsearch 8.16" : "Stack Healthy"}</EuiHealth>
            <EuiBadge tone="primary" solid>
              {keys.filter((k) => k.active).length} Active Keys
            </EuiBadge>
          </>
        }
      />

      <div className="mx-auto w-full max-w-6xl space-y-5 px-4 py-5 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <h1
              style={{ fontFamily: "var(--eui-font-display)" }}
              className="text-xl font-bold tracking-[-0.025em] sm:text-2xl"
            >
              {isZh
                ? "Kibana Stack Management · 告警规则、SLO 与 Fleet 密钥"
                : "Kibana Stack Management · Alerting, SLOs & Fleet Keys"}
            </h1>
            <p style={{ color: "var(--eui-ink-secondary)" }} className="text-xs">
              {isZh
                ? "配置燃尽率告警阈值、错误预算目标、Fleet 采集 API 密钥与数据分层留存开关。"
                : "Manage burn-rate alert rules, SLO error budgets, Fleet ingest API keys, and index lifecycle policies."}
            </p>
          </div>
          <EuiButton variant="secondary" size="sm" onClick={generateKey}>
            <EuiIcon icon={Plus} size="xs" />
            <span>{isZh ? "签发 Fleet API Key" : "Create Fleet API Key"}</span>
          </EuiButton>
        </div>

        {/* Kibana Tab Bar */}
        <EuiTabs
          activeId={activeTab}
          onSelect={setActiveTab}
          tabs={[
            { id: "alerting", label: isZh ? "告警规则与连接器" : "Alerting Rules", count: 14 },
            { id: "slos", label: isZh ? "SLO 错误预算" : "SLO Budgets", count: 6 },
            {
              id: "fleet",
              label: isZh ? "Fleet 采集 API 密钥" : "Fleet Ingest Keys",
              count: keys.length,
            },
          ]}
        />

        {/* Floating / Inline Kibana Toast Notification */}
        {toast && (
          <EuiToast
            tone="success"
            title={toast.title}
            message={toast.message}
            onDismiss={() => setToast(null)}
          />
        )}

        <div className="grid items-start gap-5 lg:grid-cols-12">
          {/* Left Column: Validated Alert Rule & SLO Configuration Form */}
          <EuiPanel elevated className="min-w-0 space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold">
                <EuiIcon icon={BellRing} size="sm" className="text-[var(--eui-primary)]" />
                <span>
                  {activeTab === "slos"
                    ? isZh
                      ? "SLO 可用性目标与燃尽率告警"
                      : "SLO Target & Burn-Rate Alert"
                    : isZh
                      ? "配置 Kibana 告警规则与 Webhook"
                      : "Configure Alerting Rule & Connector"}
                </span>
              </div>
              <EuiBadge tone={toast ? "success" : "primary"} dot>
                {toast ? (isZh ? "已部署" : "Deployed") : isZh ? "编辑中" : "Editing"}
              </EuiBadge>
            </div>

            <form onSubmit={handleSave} noValidate className="space-y-3.5">
              <EuiTextField
                id="eui-rule-name"
                label={isZh ? "规则标识 (Rule Slug)" : "Alert Rule Slug"}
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
                id="eui-kql-cond"
                label={isZh ? "KQL 匹配表达式" : "KQL Filter Condition"}
                value={kqlCond}
                onChange={(e) => setKqlCond(e.target.value)}
                mono
              />

              <div className="grid gap-3 sm:grid-cols-2">
                <EuiTextField
                  id="eui-threshold"
                  label={isZh ? "5xx 错误率触发阈值 (%)" : "5xx Error Threshold (%)"}
                  value={threshold}
                  onChange={(e) => {
                    setThreshold(e.target.value);
                    if (thresholdErr) setThresholdErr(null);
                  }}
                  mono
                  error={thresholdErr}
                />
                <EuiTextField
                  id="eui-slo-target"
                  label={isZh ? "30 天 SLO 目标 (%)" : "30-Day SLO Objective (%)"}
                  value={sloTarget}
                  onChange={(e) => setSloTarget(e.target.value)}
                  mono
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <EuiSelect
                  label={isZh ? "通知连接器类型" : "Connector Type"}
                  value={connector}
                  onChange={(e) => setConnector(e.target.value)}
                  options={[
                    { value: "pagerduty-oncall", label: "PagerDuty · Primary On-Call" },
                    { value: "slack-incidents", label: "Slack · #prod-incidents" },
                    { value: "opsgenie-eu", label: "Opsgenie · EU Platform" },
                  ]}
                />
                <EuiTextField
                  id="eui-webhook"
                  label={isZh ? "Webhook 端点 (HTTPS)" : "Connector Webhook (HTTPS)"}
                  value={webhookUrl}
                  onChange={(e) => {
                    setWebhookUrl(e.target.value);
                    if (webhookErr) setWebhookErr(null);
                  }}
                  mono
                  error={webhookErr}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <EuiButton type="submit" variant="primary" loading={saving}>
                  <EuiIcon icon={BellRing} size="xs" />
                  <span>
                    {saving
                      ? isZh
                        ? "正在部署规则…"
                        : "Deploying…"
                      : isZh
                        ? "保存并启用告警"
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
                  <span>{isZh ? "演示校验错误" : "Test Validation"}</span>
                </EuiButton>
              </div>
            </form>

            {/* Live SLO Error Budget Preview */}
            <div
              style={{
                backgroundColor: "var(--eui-bg-subtle)",
                border: "1px solid var(--eui-border)",
                borderRadius: "var(--eui-radius-sm)",
              }}
              className="space-y-2 p-3"
            >
              <div className="flex items-center justify-between text-xs font-semibold">
                <span>
                  {isZh ? "当前 30 天 SLO 错误预算健康度" : "Current 30d SLO Error Budget"}
                </span>
                <EuiBadge tone="success">99.94% / {sloTarget}%</EuiBadge>
              </div>
              <EuiProgress
                value={82}
                tone="success"
                label={isZh ? "剩余可用错误预算" : "Remaining Error Budget"}
              />
            </div>
          </EuiPanel>

          {/* Right Column: Fleet Ingest API Keys + Index Lifecycle Switches */}
          <div className="space-y-4 lg:col-span-5">
            <EuiPanel className="min-w-0 space-y-3 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold">
                  <EuiIcon icon={KeyRound} size="sm" className="text-[var(--eui-primary)]" />
                  <span>{isZh ? "Fleet 采集 API 密钥" : "Fleet Ingest API Keys"}</span>
                </div>
                <EuiButton variant="secondary" size="sm" onClick={generateKey}>
                  <EuiIcon icon={Plus} size="xs" />
                  <span>{isZh ? "新增" : "New"}</span>
                </EuiButton>
              </div>

              <div className="space-y-2">
                {keys.map((k) => (
                  <div
                    key={k.id}
                    style={{
                      backgroundColor: "var(--eui-bg-subtle)",
                      border: "1px solid var(--eui-border)",
                      borderRadius: "var(--eui-radius-sm)",
                    }}
                    className="flex items-start justify-between gap-2 p-2.5"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          style={{ fontFamily: "var(--eui-font-mono)" }}
                          className="truncate text-xs font-semibold"
                        >
                          {k.name}
                        </span>
                        <EuiBadge tone={k.active ? "success" : "danger"}>
                          {k.active ? "Active" : "Revoked"}
                        </EuiBadge>
                      </div>
                      <div
                        style={{
                          fontFamily: "var(--eui-font-mono)",
                          color: "var(--eui-ink-muted)",
                        }}
                        className="mt-0.5 text-[10px]"
                      >
                        {k.prefix} · {k.role} · {k.created}
                      </div>
                    </div>
                    {k.active && (
                      <button
                        type="button"
                        onClick={() => revokeKey(k.id)}
                        aria-label={`Revoke ${k.name}`}
                        style={{ color: "var(--eui-danger-ink)" }}
                        className="eui-focus-ring cursor-pointer rounded p-1 hover:bg-[var(--eui-danger-soft)]"
                      >
                        <EuiIcon icon={Trash2} size="xs" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </EuiPanel>

            <EuiPanel className="min-w-0 space-y-3 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold">
                  <EuiIcon icon={ShieldCheck} size="sm" className="text-[var(--eui-teal)]" />
                  <span>{isZh ? "采集管道与 ILM 分层策略" : "Ingest Pipeline & ILM Controls"}</span>
                </div>
              </div>

              <div className="space-y-2">
                {(
                  [
                    {
                      key: "autoColdTier",
                      title: { zh: "30 天热温冷自动降冷", en: "30-Day Hot-to-Cold Rollover" },
                      desc: {
                        zh: "超过 7 天的分片自动转入对象存储可搜索快照。",
                        en: "Move shards older than 7d into searchable cold snapshots.",
                      },
                    },
                    {
                      key: "piiScrub",
                      title: { zh: "采集侧 PII 敏感字段脱敏", en: "Ingest-Time PII Redaction" },
                      desc: {
                        zh: "在写入索引前自动掩码邮箱、卡号与授权头。",
                        en: "Redact emails, card tokens, and auth headers pre-index.",
                      },
                    },
                    {
                      key: "tailSampling",
                      title: { zh: "5xx 异常链路 100% 尾部采样", en: "100% Tail Sampling on 5xx" },
                      desc: {
                        zh: "保留所有 HTTP 5xx 与 P99 慢请求完整 Span 树。",
                        en: "Retain complete span trees for all HTTP 5xx and P99 spikes.",
                      },
                    },
                    {
                      key: "crossCluster",
                      title: { zh: "跨区域联合检索 (CCS)", en: "Cross-Cluster Search (CCS)" },
                      desc: {
                        zh: "允许 EU 与 US 集群通过单条 ES|QL / KQL 联合查询。",
                        en: "Query EU and US clusters from one ES|QL or KQL bar.",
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
                    className="flex items-start justify-between gap-3 p-2.5"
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
      </div>
    </div>
  );
}
