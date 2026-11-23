import { Globe, KeyRound, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  FriButton,
  FriIcon,
  FriMessageStrip,
  FriObjectStatus,
  FriShellBar,
  FriSwitch,
  FriTextField,
  type FriLocale,
} from "../primitives";

const AUDIT_LOG = [
  { date: "2026-11-23 08:14", action: "PO-2026-88414 Released", plant: "DE-MUC-04", status: "OK" },
  { date: "2026-11-22 17:42", action: "EDI Certificate Renewed", plant: "NL-RTM-02", status: "OK" },
  { date: "2026-11-21 11:09", action: "Delegation Policy Updated", plant: "EU-1000", status: "OK" },
];

export default function SapFioriAuthSettingsExample({ locale = "zh" }: { locale?: FriLocale }) {
  const isZh = locale === "zh";
  const [tenantId, setTenantId] = React.useState("NORDWERK-EU-PROD");
  const [email, setEmail] = React.useState("katrin.weber@nordwerk.example");
  const [submitted, setSubmitted] = React.useState(false);
  const [connected, setConnected] = React.useState(false);
  const [isoDates, setIsoDates] = React.useState(true);
  const [delegateActive, setDelegateActive] = React.useState(false);
  const [digestEmail, setDigestEmail] = React.useState(true);

  const tenantError =
    submitted && tenantId.trim().length < 5
      ? isZh
        ? "请输入至少 5 位的有效企业租户编号。"
        : "Enter a valid enterprise tenant ID (at least 5 characters)."
      : undefined;
  const emailError =
    submitted && !email.includes("@")
      ? isZh
        ? "请输入有效的企业 SSO 邮箱地址。"
        : "Enter a valid corporate SSO email address."
      : undefined;

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (tenantId.trim().length >= 5 && email.includes("@")) {
      setConnected(true);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "var(--fri-bg)",
        color: "var(--fri-ink)",
        fontFamily: "var(--fri-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <FriShellBar
        locale={locale}
        title={isZh ? "租户认证与区域偏好" : "Tenant SSO & Regional Preferences"}
      />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left 5 cols: Enterprise Tenant SSO */}
          <section className="fri-card min-w-0 space-y-4 p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2">
                <FriIcon icon={KeyRound} size="md" />
                <h1
                  style={{ fontFamily: "var(--fri-font-display)" }}
                  className="text-base font-bold"
                >
                  {isZh ? "企业租户 SSO 登录" : "Enterprise Tenant SSO"}
                </h1>
              </span>
              <FriObjectStatus tone="info" showIcon={false}>
                SAML 2.0
              </FriObjectStatus>
            </div>

            {connected ? (
              <div className="space-y-3">
                <FriMessageStrip
                  tone="positive"
                  title={
                    isZh
                      ? `已连接至租户 ${tenantId}，当前会话具备欧洲供应链采购审批权限。`
                      : `Connected to tenant ${tenantId} with European procurement release privileges.`
                  }
                />
                <FriButton
                  size="sm"
                  variant="default"
                  onClick={() => {
                    setConnected(false);
                    setSubmitted(false);
                  }}
                >
                  {isZh ? "切换企业租户" : "Switch Tenant"}
                </FriButton>
              </div>
            ) : (
              <form onSubmit={handleSignIn} className="space-y-4" noValidate>
                <FriTextField
                  id="fri-tenant"
                  label={isZh ? "ERP 租户标识 (Tenant ID)" : "ERP Tenant ID"}
                  required
                  value={tenantId}
                  onChange={(e) => setTenantId(e.target.value)}
                  error={tenantError}
                />
                <FriTextField
                  id="fri-email"
                  label={isZh ? "企业统一身份邮箱" : "Corporate SSO Email"}
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={emailError}
                />
                <FriButton type="submit" variant="emphasized" className="w-full">
                  {isZh ? "继续前往 SSO 身份验证" : "Continue with Corporate SSO"}
                </FriButton>
              </form>
            )}
          </section>

          {/* Right 7 cols: Regional Format & Audit Table */}
          <section className="min-w-0 space-y-6 lg:col-span-7">
            <div className="fri-card space-y-2 p-5">
              <div className="flex items-center gap-2">
                <FriIcon icon={Globe} size="md" />
                <h2
                  style={{ fontFamily: "var(--fri-font-display)" }}
                  className="text-base font-bold"
                >
                  {isZh ? "本地化格式与审批代理" : "Regional Formatting & Delegation"}
                </h2>
              </div>
              <div style={{ borderColor: "var(--fri-border-subtle)" }} className="divide-y">
                <FriSwitch
                  checked={isoDates}
                  onChange={setIsoDates}
                  label={
                    isZh
                      ? "统一使用 ISO-8601 日期与欧元千分位"
                      : "Enforce ISO-8601 Dates & EUR Grouping"
                  }
                  hint={
                    isZh
                      ? "在分析型清单与合同页统一展示 YYYY-MM-DD 与 €1,234.00。"
                      : "Renders YYYY-MM-DD and €1,234.00 consistently across ALP tables and Object Pages."
                  }
                />
                <FriSwitch
                  checked={delegateActive}
                  onChange={setDelegateActive}
                  label={
                    isZh ? "开启休假期间自动审批代理" : "Activate Out-of-Office Approval Delegate"
                  }
                  hint={
                    isZh
                      ? "自动将低于 €150,000 的采购单路由至副采购总监审批。"
                      : "Routes purchase orders under €150,000 automatically to the deputy buyer."
                  }
                />
                <FriSwitch
                  checked={digestEmail}
                  onChange={setDigestEmail}
                  label={
                    isZh ? "每日 07:30 CET 发送库存异常摘要" : "Daily 07:30 CET Exception Digest"
                  }
                  hint={
                    isZh
                      ? "汇总欧洲全部工厂的安全库存缺口与三单阻断发票。"
                      : "Summarizes European plant safety-stock alerts and blocked invoices each morning."
                  }
                />
              </div>
            </div>

            <div className="fri-card overflow-hidden">
              <div
                style={{ borderColor: "var(--fri-border-subtle)" }}
                className="flex items-center justify-between border-b px-5 py-3.5"
              >
                <span className="inline-flex items-center gap-2 text-sm font-bold">
                  <FriIcon icon={ShieldCheck} size="sm" />
                  <span style={{ fontFamily: "var(--fri-font-display)" }}>
                    {isZh ? "近期合规审计日志" : "Recent Compliance Audit Log"}
                  </span>
                </span>
                <FriObjectStatus tone="positive" showIcon={false}>
                  ISO-27001
                </FriObjectStatus>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--fri-surface-alt)",
                        borderBottom: "1px solid var(--fri-border)",
                        color: "var(--fri-ink-muted)",
                      }}
                    >
                      <th className="px-4 py-2.5 font-bold">{isZh ? "时间 (CET)" : "Timestamp"}</th>
                      <th className="px-4 py-2.5 font-bold">{isZh ? "事件" : "Action"}</th>
                      <th className="px-4 py-2.5 font-bold">{isZh ? "范围" : "Scope"}</th>
                      <th className="px-4 py-2.5 font-bold">{isZh ? "结果" : "Result"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {AUDIT_LOG.map((entry) => (
                      <tr
                        key={entry.date}
                        style={{ borderBottom: "1px solid var(--fri-border-subtle)" }}
                      >
                        <td className="fri-tabular px-4 py-2.5 font-mono">{entry.date}</td>
                        <td className="px-4 py-2.5 font-semibold">{entry.action}</td>
                        <td
                          style={{ color: "var(--fri-ink-muted)" }}
                          className="px-4 py-2.5 font-mono"
                        >
                          {entry.plant}
                        </td>
                        <td className="px-4 py-2.5">
                          <FriObjectStatus tone="positive" showIcon={false}>
                            {entry.status}
                          </FriObjectStatus>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
