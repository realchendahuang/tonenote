import { BellRing, KeyRound, ShieldCheck } from "lucide-react";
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
  const [varianceAlerts, setVarianceAlerts] = React.useState(true);
  const [weeklyBoardPack, setWeeklyBoardPack] = React.useState(true);
  const [soxAuditTrail, setSoxAuditTrail] = React.useState(true);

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
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <MeridianPulseMark className="h-6 w-6" />
            <span className="text-sm font-bold">
              {isZh ? "子午财务平台 · SOX 认证与告警阈值" : "Meridian BI · SOX Auth & Thresholds"}
            </span>
          </div>
          <TremorBadge tone="emerald">SOX Type II</TremorBadge>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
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

            <div className="space-y-3.5 pt-1">
              <TremorSwitch
                checked={varianceAlerts}
                onChange={setVarianceAlerts}
                label={
                  isZh
                    ? "预算偏差超过 ±3.0% 即时触发告警"
                    : "Alert when cohort variance exceeds ±3.0%"
                }
                description={
                  isZh
                    ? "当任意区域实绩低于季度预算 3% 时自动推送至 FP&A 频道。"
                    : "Notifies FP&A immediately if any regional actual drops >3% below plan."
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
      </main>
    </div>
  );
}
