import { BellRing, CheckCircle2, KeyRound, Send, ShieldCheck, Sliders } from "lucide-react";
import * as React from "react";
import {
  MeridianPulseMark,
  TremorBadge,
  TremorButton,
  TremorCallout,
  TremorCard,
  TremorInput,
  TremorSegmented,
  TremorSwitch,
} from "../primitives";

interface AlertRule {
  id: string;
  metric: { zh: string; en: string };
  threshold: string;
  channel: string;
  active: boolean;
}

const INITIAL_RULES: AlertRule[] = [
  {
    id: "ar-1",
    metric: { zh: "合并毛利率跌破目标基线", en: "Consolidated Gross Margin Drop" },
    threshold: "< 72.0%",
    channel: "#cfo-alerts",
    active: true,
  },
  {
    id: "ar-2",
    metric: { zh: "单区域月度 ARR 预算偏差", en: "Regional Monthly ARR Variance" },
    threshold: "±3.0%",
    channel: "#fpa-digest",
    active: true,
  },
  {
    id: "ar-3",
    metric: { zh: "大客户净留存率 (NDR) 预警", en: "Enterprise Net Dollar Retention" },
    threshold: "< 112%",
    channel: "#revops-watch",
    active: true,
  },
  {
    id: "ar-4",
    metric: { zh: "应收账款逾期 60 天占比", en: "60+ Day AR Aging Ratio" },
    threshold: "> 4.5%",
    channel: "#treasury-risk",
    active: false,
  },
];

export default function TremorBIAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [authTab, setAuthTab] = React.useState<"sso" | "ledger-key">("sso");
  const [domain, setDomain] = React.useState("treasury.meridian.corp");
  const [auditorEmail, setAuditorEmail] = React.useState("cfo-office@meridian.demo");
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [signedIn, setSignedIn] = React.useState(false);

  const [currency, setCurrency] = React.useState<"USD" | "CNY" | "EUR">("USD");
  const [variancePct, setVariancePct] = React.useState(3.0);
  const [varianceAlerts, setVarianceAlerts] = React.useState(true);
  const [weeklyBoardPack, setWeeklyBoardPack] = React.useState(true);
  const [soxAuditTrail, setSoxAuditTrail] = React.useState(true);
  const [rules, setRules] = React.useState<AlertRule[]>(INITIAL_RULES);
  const [pingResult, setPingResult] = React.useState<string | null>(null);

  const currencySymbol = currency === "USD" ? "$" : currency === "CNY" ? "¥" : "€";
  const sampleImpact = currency === "USD" ? "1.42M" : currency === "CNY" ? "10.28M" : "1.31M";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authTab === "sso" && !domain.includes(".")) {
      setErrorMsg(
        isZh
          ? "请输入有效的企业财务域（需包含域名后缀，如 treasury.company.corp）。"
          : "Enter a valid corporate finance domain containing a dot (e.g. treasury.company.corp)."
      );
      setSignedIn(false);
      return;
    }
    if (authTab === "ledger-key" && !auditorEmail.includes("@")) {
      setErrorMsg(
        isZh ? "请输入有效的审计员工作邮箱地址。" : "Enter a valid auditor corporate email address."
      );
      setSignedIn(false);
      return;
    }
    setErrorMsg(null);
    setSignedIn(true);
  };

  const toggleRule = (id: string) => {
    setRules((prev) => prev.map((r) => (r.id === id ? { ...r, active: !r.active } : r)));
  };

  const sendTestAlert = () => {
    setPingResult(
      isZh
        ? `已向 ${rules.filter((r) => r.active).length} 个生效通道发送测试异动快照（币种 ${currency} · 阈值 ±${variancePct.toFixed(1)}%）。`
        : `Dispatched test variance snapshot to ${rules.filter((r) => r.active).length} active channels (${currency} · ±${variancePct.toFixed(1)}%).`
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--trm-bg-canvas)",
        color: "var(--trm-ink)",
        fontFamily: "var(--trm-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Bar */}
      <header
        style={{
          backgroundColor: "var(--trm-bg-surface)",
          borderColor: "var(--trm-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <MeridianPulseMark className="h-6 w-6" />
            <div>
              <div className="text-sm font-bold">
                {isZh ? "子午财务平台 · SOX 认证与告警阈值" : "Meridian BI · SOX Auth & Thresholds"}
              </div>
              <div className="text-[11px] text-[var(--trm-ink-muted)]">
                {isZh
                  ? "合并报表口径锁定、预算偏差预警与不可篡改审计追踪"
                  : "Consolidated reporting controls, variance guardrails, and immutable audit logs"}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <TremorBadge tone="primary">{currency}</TremorBadge>
            <TremorBadge tone="emerald">SOX Type II</TremorBadge>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Auth Card */}
          <TremorCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--trm-border)] pb-3">
              <h1 className="inline-flex items-center gap-1.5 text-base font-semibold">
                <ShieldCheck size={16} style={{ color: "var(--trm-primary-ink)" }} />
                <span>{isZh ? "财务工作区认证" : "Finance Workspace Sign-In"}</span>
              </h1>
              <TremorSegmented
                ariaLabel={isZh ? "认证方式" : "Authentication Mode"}
                value={authTab}
                onChange={(next) => {
                  setAuthTab(next);
                  setErrorMsg(null);
                  setSignedIn(false);
                }}
                items={[
                  { id: "sso", label: isZh ? "企业 SSO" : "Corp SSO" },
                  { id: "ledger-key", label: isZh ? "审计凭证" : "Auditor" },
                ]}
              />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {authTab === "sso" ? (
                <TremorInput
                  id="trm-auth-domain"
                  label={isZh ? "财务组织域标识" : "Treasury SSO Domain"}
                  hint={
                    isZh
                      ? "支持 SAML 2.0 与硬件 MFA 双因素审计校验"
                      : "Enforces SAML 2.0 assertion with hardware MFA verification"
                  }
                  value={domain}
                  onChange={setDomain}
                  error={errorMsg ?? undefined}
                />
              ) : (
                <TremorInput
                  id="trm-auth-email"
                  label={isZh ? "审计员工作邮箱" : "Auditor Email"}
                  hint={
                    isZh
                      ? "签发 24 小时只读账套审计会话"
                      : "Issues a 24-hour read-only ledger audit session"
                  }
                  type="email"
                  value={auditorEmail}
                  onChange={setAuditorEmail}
                  error={errorMsg ?? undefined}
                />
              )}

              {signedIn ? (
                <TremorCallout
                  tone="emerald"
                  title={isZh ? "合规身份验证通过" : "SOX Session Authenticated"}
                  body={
                    authTab === "sso"
                      ? isZh
                        ? `已通过 ${domain} 激活高管只读与封账审批权限。`
                        : `Executive BI and close-approval session active for ${domain}.`
                      : isZh
                        ? `已为 ${auditorEmail} 签发只读审计会话并写入日志。`
                        : `Read-only audit session minted for ${auditorEmail} and logged.`
                  }
                />
              ) : null}

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <TremorButton type="submit" variant="primary" size="md">
                  <KeyRound size={14} />
                  <span>
                    {authTab === "sso"
                      ? isZh
                        ? "继续企业 SSO 登录"
                        : "Continue with SSO"
                      : isZh
                        ? "验证审计凭证"
                        : "Verify Auditor Access"}
                  </span>
                </TremorButton>
                <TremorButton
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    if (authTab === "sso") setDomain("invalid-host");
                    else setAuditorEmail("not-an-email");
                    setSignedIn(false);
                  }}
                >
                  {isZh ? "填入非法样例" : "Test Invalid"}
                </TremorButton>
              </div>
            </form>
          </TremorCard>

          {/* Right Reporting Currency & Threshold Settings */}
          <TremorCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex items-center justify-between border-b border-[var(--trm-border)] pb-3">
              <h2 className="inline-flex items-center gap-1.5 text-base font-semibold">
                <BellRing size={16} style={{ color: "var(--trm-primary-ink)" }} />
                <span>{isZh ? "记账币种与异动告警阈值" : "Reporting Currency & Alerts"}</span>
              </h2>
              <TremorBadge tone="primary">{currency}</TremorBadge>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-medium text-[var(--trm-ink)]">
                {isZh ? "默认合并报表币种" : "Default Consolidation Currency"}
              </div>
              <TremorSegmented
                ariaLabel={isZh ? "合并报表币种" : "Consolidation Currency"}
                value={currency}
                onChange={setCurrency}
                items={[
                  { id: "USD", label: "USD ($)" },
                  { id: "CNY", label: "CNY (¥)" },
                  { id: "EUR", label: "EUR (€)" },
                ]}
              />
            </div>

            {/* Interactive Variance Threshold Selector */}
            <div
              style={{
                backgroundColor: "var(--trm-bg-subtle)",
                borderColor: "var(--trm-border)",
                borderRadius: "var(--trm-radius-sm)",
              }}
              className="space-y-2 border p-3"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-[var(--trm-ink)]">
                  <Sliders size={13} style={{ color: "var(--trm-primary-ink)" }} />
                  <span>{isZh ? "季度预算偏差触发线" : "Quarterly Variance Trigger"}</span>
                </span>
                <span
                  style={{ fontFamily: "var(--trm-font-mono)" }}
                  className="trm-tabular font-bold text-[var(--trm-primary-ink)]"
                >
                  ±{variancePct.toFixed(1)}% ({currencySymbol}
                  {sampleImpact})
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={8}
                step={0.5}
                value={variancePct}
                onChange={(e) => setVariancePct(Number(e.target.value))}
                aria-label={isZh ? "预算偏差触发阈值" : "Budget variance threshold"}
                className="w-full cursor-pointer accent-[var(--trm-primary)]"
              />
            </div>

            <div className="space-y-3 pt-1">
              <TremorSwitch
                checked={varianceAlerts}
                onChange={setVarianceAlerts}
                label={
                  isZh
                    ? `预算偏差超过 ±${variancePct.toFixed(1)}% 即时触发告警`
                    : `Alert when cohort variance exceeds ±${variancePct.toFixed(1)}%`
                }
                description={
                  isZh
                    ? "当任意区域实绩低于季度预算阈值时自动推送至 FP&A 频道。"
                    : "Notifies FP&A immediately if any regional actual drops below plan threshold."
                }
              />
              <TremorSwitch
                checked={weeklyBoardPack}
                onChange={setWeeklyBoardPack}
                label={
                  isZh
                    ? "每周一 08:00 自动发送董事会 KPI 简报"
                    : "Scheduled Monday 08:00 board KPI digest"
                }
                description={
                  isZh
                    ? "附带等宽 CSV 账套快照与毛利率变化趋势图。"
                    : "Includes tabular CSV ledger snapshot and consolidated gross margin trend."
                }
              />
              <TremorSwitch
                checked={soxAuditTrail}
                onChange={setSoxAuditTrail}
                label={
                  isZh
                    ? "强制记录所有 SQL 口径变更与导出日志"
                    : "Immutable audit trail on SQL & CSV exports"
                }
                description={
                  isZh
                    ? "保留 7 年不可篡改访问记录以满足 SOX 内控审计要求。"
                    : "Retains 7-year tamper-evident access logs for SOX compliance reviews."
                }
              />
            </div>
          </TremorCard>
        </div>

        {/* Bottom Live Metric Watchlist Rules Table */}
        <TremorCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--trm-border)] pb-3">
            <div>
              <h2 className="text-sm font-semibold text-[var(--trm-ink)]">
                {isZh ? "财务异动自动化监控规则" : "Automated Financial Guardrail Rules"}
              </h2>
              <p className="text-xs text-[var(--trm-ink-muted)]">
                {isZh
                  ? "按指标维度启停实时推送，并支持一键下发联调测试消息"
                  : "Enable per-metric threshold routing and dispatch test alerts to finance channels"}
              </p>
            </div>
            <TremorButton variant="secondary" size="sm" onClick={sendTestAlert}>
              <Send size={13} />
              <span>{isZh ? "发送测试告警" : "Send Test Alert"}</span>
            </TremorButton>
          </div>

          {pingResult ? (
            <TremorCallout
              tone="emerald"
              title={isZh ? "联调测试推送已触达" : "Test Alert Delivered"}
              body={pingResult}
            />
          ) : null}

          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--trm-bg-subtle)",
                    borderColor: "var(--trm-border)",
                  }}
                  className="border-b text-[var(--trm-ink-muted)]"
                >
                  <th className="px-3 py-2 font-semibold">
                    {isZh ? "监控指标" : "Watched Metric"}
                  </th>
                  <th className="px-3 py-2 font-semibold">{isZh ? "触发阈值" : "Condition"}</th>
                  <th className="px-3 py-2 font-semibold">{isZh ? "推送频道" : "Channel"}</th>
                  <th className="px-3 py-2 text-right font-semibold">
                    {isZh ? "规则状态" : "Status"}
                  </th>
                </tr>
              </thead>
              <tbody>
                {rules.map((rule) => (
                  <tr
                    key={rule.id}
                    style={{ borderColor: "var(--trm-border)" }}
                    className="border-b last:border-b-0"
                  >
                    <td className="px-3 py-2.5 font-medium text-[var(--trm-ink)]">
                      {isZh ? rule.metric.zh : rule.metric.en}
                    </td>
                    <td
                      style={{ fontFamily: "var(--trm-font-mono)" }}
                      className="trm-tabular px-3 py-2.5 font-semibold text-[var(--trm-primary-ink)]"
                    >
                      {rule.threshold}
                    </td>
                    <td
                      style={{ fontFamily: "var(--trm-font-mono)" }}
                      className="px-3 py-2.5 text-[var(--trm-ink-secondary)]"
                    >
                      {rule.channel}
                    </td>
                    <td className="px-3 py-2.5 text-right">
                      <TremorButton
                        variant={rule.active ? "secondary" : "light"}
                        size="sm"
                        onClick={() => toggleRule(rule.id)}
                      >
                        {rule.active ? <CheckCircle2 size={13} /> : null}
                        <span>
                          {rule.active ? (isZh ? "监控中" : "Active") : isZh ? "已暂停" : "Paused"}
                        </span>
                      </TremorButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TremorCard>
      </main>
    </div>
  );
}
