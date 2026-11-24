import { CheckCircle2, Database, KeyRound, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  GfnBadge,
  GfnButton,
  GfnIcon,
  GfnPanel,
  GfnSwitch,
  GfnTextField,
  SignalBoardMark,
} from "../primitives";

export default function GrafanaAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  const [dsName, setDsName] = React.useState("prometheus-prod-eu");
  const [scrapeUrl, setScrapeUrl] = React.useState("https://prom-eu-1.signalboard.example");
  const [intervalSec, setIntervalSec] = React.useState("15");
  const [contactEmail, setContactEmail] = React.useState("oncall-sre@signalboard.example");

  const [nameErr, setNameErr] = React.useState<string | null>(null);
  const [urlErr, setUrlErr] = React.useState<string | null>(null);
  const [intervalErr, setIntervalErr] = React.useState<string | null>(null);
  const [emailErr, setEmailErr] = React.useState<string | null>(null);

  const [saving, setSaving] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState<string | null>(null);

  const [opts, setOpts] = React.useState({
    tlsClientAuth: true,
    exemplars: true,
    alertGrouping: true,
    oauthSso: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let hasError = false;

    if (!/^[a-z0-9-]{3,}$/.test(dsName.trim())) {
      setNameErr(
        isZh
          ? "数据源标识须为至少 3 位小写字母、数字或短横线。"
          : "Data source name must be at least 3 lowercase alphanumeric or hyphen chars."
      );
      hasError = true;
    } else {
      setNameErr(null);
    }

    if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}/i.test(scrapeUrl.trim())) {
      setUrlErr(
        isZh
          ? "Prometheus URL 必须使用有效的 HTTPS 地址。"
          : "Prometheus scrape endpoint must use a valid HTTPS URL."
      );
      hasError = true;
    } else {
      setUrlErr(null);
    }

    const sec = Number.parseInt(intervalSec, 10);
    if (Number.isNaN(sec) || sec < 5 || sec > 300) {
      setIntervalErr(
        isZh ? "抓取间隔必须在 5s 至 300s 之间。" : "Scrape interval must be between 5s and 300s."
      );
      hasError = true;
    } else {
      setIntervalErr(null);
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail.trim())) {
      setEmailErr(
        isZh ? "请输入有效的告警联系邮箱地址。" : "Enter a valid on-call alert email address."
      );
      hasError = true;
    } else {
      setEmailErr(null);
    }

    if (hasError) {
      setSavedNotice(null);
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSavedNotice(
        isZh
          ? `数据源 ${dsName} 连通测试通过（200 OK · ${sec}s 周期），告警已绑定至 ${contactEmail}。`
          : `Data source ${dsName} verified (200 OK · ${sec}s scrape); alerts routed to ${contactEmail}.`
      );
    }, 420);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--gfn-bg-canvas)",
        color: "var(--gfn-ink)",
        fontFamily: "var(--gfn-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-4 lg:grid-cols-12">
        {/* Left: Data Source & Contact Point Form */}
        <GfnPanel
          title={isZh ? "Prometheus 数据源与告警联系点" : "Prometheus Data Source & Alert Contact"}
          badge={
            <GfnBadge tone={savedNotice ? "emerald" : "flame"} dot>
              {savedNotice ? (isZh ? "连通已验证" : "Verified") : isZh ? "待测试" : "Unverified"}
            </GfnBadge>
          }
          elevated
          className="lg:col-span-7"
          bodyClassName="space-y-4 p-4 sm:p-5"
        >
          <div className="flex items-center gap-2.5">
            <SignalBoardMark className="h-6 w-6" />
            <div className="min-w-0">
              <h1 className="text-sm font-bold">
                {isZh ? "Prometheus 抓取配置与通知路由" : "Prometheus Scrape & Alert Routing"}
              </h1>
              <p style={{ color: "var(--gfn-ink-secondary)" }} className="text-xs">
                {isZh
                  ? "提交前即时校验 HTTPS 抓取端点、抓取周期与值班联系邮箱。"
                  : "Validates HTTPS scrape endpoint, interval bounds, and on-call alert email inline before saving."}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            <GfnTextField
              id="gfn-ds-name"
              mono
              label={isZh ? "数据源标识 (Data Source Slug)" : "Data Source Slug"}
              value={dsName}
              onChange={(e) => setDsName(e.target.value)}
              error={nameErr}
              hint={
                isZh
                  ? "用于 PromQL 面板引用，如 prometheus-prod-eu"
                  : "Referenced by dashboards, e.g. prometheus-prod-eu"
              }
            />

            <GfnTextField
              id="gfn-ds-url"
              mono
              label={isZh ? "Prometheus HTTPS 端点" : "Prometheus HTTPS Endpoint"}
              value={scrapeUrl}
              onChange={(e) => setScrapeUrl(e.target.value)}
              error={urlErr}
              hint={isZh ? "必须启用 TLS 加密端点" : "TLS-encrypted HTTPS endpoint required"}
            />

            <div className="grid gap-3 sm:grid-cols-2">
              <GfnTextField
                id="gfn-ds-interval"
                mono
                label={isZh ? "抓取周期 (秒)" : "Scrape Interval (s)"}
                value={intervalSec}
                onChange={(e) => setIntervalSec(e.target.value)}
                error={intervalErr}
                hint="5 – 300"
              />
              <GfnTextField
                id="gfn-alert-email"
                label={isZh ? "值班告警邮箱" : "On-Call Contact Email"}
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                error={emailErr}
                hint={isZh ? "接收 Firing 级告警通知" : "Receives Firing severity alerts"}
              />
            </div>

            {savedNotice ? (
              <div
                role="status"
                style={{
                  backgroundColor: "var(--gfn-emerald-soft)",
                  borderColor: "var(--gfn-emerald)",
                  color: "var(--gfn-emerald-ink)",
                  borderRadius: "var(--gfn-radius-sm)",
                }}
                className="flex items-start gap-2 border px-3 py-2 text-xs font-semibold"
              >
                <GfnIcon icon={CheckCircle2} size="sm" className="mt-0.5" />
                <span>{savedNotice}</span>
              </div>
            ) : null}

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <GfnButton type="submit" variant="primary" loading={saving}>
                <GfnIcon icon={Database} size="xs" />
                <span>{isZh ? "保存并测试连通性" : "Save & test connection"}</span>
              </GfnButton>
              <GfnButton
                type="button"
                variant="secondary"
                onClick={() => {
                  setScrapeUrl("http://insecure-prom:9090");
                  setIntervalSec("2");
                  setContactEmail("invalid-email");
                }}
              >
                <span>{isZh ? "填入非法样例测试校验" : "Fill invalid sample"}</span>
              </GfnButton>
            </div>
          </form>
        </GfnPanel>

        {/* Right: Security & Telemetry Switches + Service Account Token */}
        <div className="min-w-0 space-y-4 lg:col-span-5">
          <GfnPanel
            title={isZh ? "安全与链路增强开关" : "TLS & Telemetry Policies"}
            badge={<GfnBadge tone="sky">RBAC</GfnBadge>}
            bodyClassName="divide-y divide-[var(--gfn-border)] p-0"
          >
            {[
              {
                key: "tlsClientAuth" as const,
                title: isZh ? "双向 mTLS 客户端证书" : "Mutual TLS Client Auth",
                desc: isZh
                  ? "向 Prometheus 后端出示集群客户端证书"
                  : "Present cluster mTLS cert on scrape",
              },
              {
                key: "exemplars" as const,
                title: isZh ? "启用 Exemplars 链路下钻" : "Enable Trace Exemplars",
                desc: isZh
                  ? "将时序异常点直接关联至 Trace ID"
                  : "Link metric outlier dots to Trace IDs",
              },
              {
                key: "alertGrouping" as const,
                title: isZh ? "按集群聚合告警风暴" : "Group Alert Storms by Cluster",
                desc: isZh
                  ? "30s 窗口内合并同源 Firing 通知"
                  : "Batch firing alerts within 30s window",
              },
              {
                key: "oauthSso" as const,
                title: isZh ? "强制 OIDC 单点登录" : "Enforce OIDC SSO",
                desc: isZh
                  ? "仅允许通过企业身份提供商访问大盘"
                  : "Require enterprise IdP session for NOC",
              },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <div className="text-xs font-semibold">{item.title}</div>
                  <div style={{ color: "var(--gfn-ink-muted)" }} className="text-[11px]">
                    {item.desc}
                  </div>
                </div>
                <GfnSwitch
                  checked={opts[item.key]}
                  onChange={(next) => setOpts((prev) => ({ ...prev, [item.key]: next }))}
                  ariaLabel={item.title}
                />
              </div>
            ))}
          </GfnPanel>

          <GfnPanel
            title={isZh ? "服务账号采集令牌" : "Service Account Token"}
            actions={
              <GfnBadge tone="emerald" dot>
                Active
              </GfnBadge>
            }
            bodyClassName="space-y-2.5 p-4"
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              <GfnIcon icon={KeyRound} size="sm" />
              <span>sa-prometheus-reader-eu</span>
            </div>
            <div
              style={{
                backgroundColor: "var(--gfn-bg-code)",
                borderColor: "var(--gfn-border)",
                borderRadius: "var(--gfn-radius-sm)",
                fontFamily: "var(--gfn-font-mono)",
                color: "var(--gfn-ink-secondary)",
              }}
              className="overflow-x-auto border px-2.5 py-2 text-[11px]"
            >
              sb_sa_9f4c••••••882e · role=MetricsViewer
            </div>
            <div
              style={{ color: "var(--gfn-ink-muted)" }}
              className="flex items-center gap-1.5 text-[11px]"
            >
              <GfnIcon icon={ShieldCheck} size="xs" />
              <span>
                {isZh ? "上次轮换：14 天前 · 自动过期 90 天" : "Last rotated 14d ago · 90d TTL"}
              </span>
            </div>
          </GfnPanel>
        </div>
      </div>
    </div>
  );
}
