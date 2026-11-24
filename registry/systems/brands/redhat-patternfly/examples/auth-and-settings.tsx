import { CheckCircle2, KeyRound, Lock, ShieldCheck, Users } from "lucide-react";
import * as React from "react";
import {
  PfyAlert,
  PfyButton,
  PfyIcon,
  PfyLabel,
  PfyMasthead,
  PfySwitch,
  PfyTextField,
  type PfyLocale,
} from "../primitives";

const RBAC_BINDINGS = [
  {
    subject: "sre-oncall-eu",
    role: "cluster-admin-readonly",
    namespace: "prod-payments",
    expires: "2026-12-31",
  },
  {
    subject: "ci-gitops-bot",
    role: "deployment-sync-operator",
    namespace: "prod-payments",
    expires: "2027-03-15",
  },
  {
    subject: "sec-audit-svc",
    role: "policy-auditor",
    namespace: "all-namespaces",
    expires: "2026-11-30",
  },
];

export default function RedHatPatternflyAuthSettingsExample({
  locale = "zh",
}: {
  locale?: PfyLocale;
}) {
  const isZh = locale === "zh";
  const [provider, setProvider] = React.useState<"oidc" | "ldap">("oidc");
  const [username, setUsername] = React.useState("m.lindqvist@stratamesh.internal");
  const [tokenCode, setTokenCode] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);
  const [autoScale, setAutoScale] = React.useState(true);
  const [netPolicy, setNetPolicy] = React.useState(true);
  const [auditImmutable, setAuditImmutable] = React.useState(false);

  const userError =
    submitted && !username.includes("@")
      ? isZh
        ? "请输入有效的企业联邦身份邮箱。"
        : "Enter a valid federated enterprise identity email."
      : undefined;
  const codeError =
    submitted && tokenCode.trim().length < 6
      ? isZh
        ? "请输入 6 位硬件安全令牌验证码。"
        : "Enter the 6-digit hardware MFA verification code."
      : undefined;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (username.includes("@") && tokenCode.trim().length >= 6) {
      setSignedIn(true);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "var(--pfy-bg)",
        color: "var(--pfy-ink)",
        fontFamily: "var(--pfy-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <PfyMasthead locale={locale} section={isZh ? "RBAC 认证与配额设置" : "RBAC Auth & Quotas"} />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left 5 cols: OAuth Identity Provider Login */}
          <section className="pfy-card min-w-0 space-y-4 p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <PfyIcon icon={Lock} size="md" />
                <h1
                  style={{ fontFamily: "var(--pfy-font-display)" }}
                  className="text-base font-bold"
                >
                  {isZh ? "集群 OAuth 身份认证" : "Cluster OAuth Sign-In"}
                </h1>
              </div>
              <PfyLabel tone="blue" compact>
                OIDC / LDAP
              </PfyLabel>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: "oidc", label: "Enterprise OIDC" },
                  { id: "ldap", label: "Internal LDAP" },
                ] as const
              ).map((p) => {
                const active = provider === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setProvider(p.id)}
                    style={{
                      backgroundColor: active ? "var(--pfy-blue-soft)" : "var(--pfy-surface-alt)",
                      color: active ? "var(--pfy-blue-soft-ink)" : "var(--pfy-ink-secondary)",
                      borderColor: active ? "var(--pfy-blue)" : "var(--pfy-border)",
                      borderRadius: "var(--pfy-radius-sm)",
                    }}
                    className="pfy-focus border px-3 py-2 text-xs font-semibold"
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>

            {signedIn ? (
              <PfyAlert
                tone="success"
                title={isZh ? "已建立高权限 RBAC 会话" : "Privileged RBAC Session Established"}
                description={
                  isZh
                    ? `身份 ${username} 已获授 prod-payments 集群操作令牌，有效期 4 小时。`
                    : `Identity ${username} granted a 4-hour scoped cluster token for prod-payments.`
                }
                action={
                  <PfyButton
                    size="sm"
                    variant="tertiary"
                    onClick={() => {
                      setSignedIn(false);
                      setTokenCode("");
                      setSubmitted(false);
                    }}
                  >
                    {isZh ? "注销当前令牌" : "Revoke Session"}
                  </PfyButton>
                }
              />
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <PfyTextField
                  id="pfy-auth-user"
                  label={isZh ? "联邦身份标识" : "Federated Identity"}
                  type="email"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  error={userError}
                />
                <PfyTextField
                  id="pfy-auth-mfa"
                  label={isZh ? "硬件令牌验证码 (MFA)" : "Hardware MFA Code"}
                  required
                  inputMode="numeric"
                  placeholder="482910"
                  value={tokenCode}
                  onChange={(e) => setTokenCode(e.target.value)}
                  error={codeError}
                  hint={
                    isZh
                      ? "输入任意 6 位数字即可演示通过校验。"
                      : "Enter any 6 digits to verify the scoped cluster login."
                  }
                />
                <PfyButton type="submit" variant="primary" className="w-full">
                  <PfyIcon icon={KeyRound} size="xs" />
                  <span>{isZh ? "签发集群访问令牌" : "Issue Cluster Session Token"}</span>
                </PfyButton>
              </form>
            )}
          </section>

          {/* Right 7 cols: Namespace Policies & RBAC Bindings */}
          <section className="min-w-0 space-y-6 lg:col-span-7">
            <div className="pfy-card space-y-2 p-5">
              <div className="flex items-center gap-2">
                <PfyIcon icon={ShieldCheck} size="md" />
                <h2
                  style={{ fontFamily: "var(--pfy-font-display)" }}
                  className="text-base font-bold"
                >
                  {isZh ? "命名空间安全与配额护栏" : "Namespace Guardrails & Quotas"}
                </h2>
              </div>
              <div style={{ borderColor: "var(--pfy-border-subtle)" }} className="divide-y">
                <PfySwitch
                  checked={autoScale}
                  onChange={setAutoScale}
                  label={isZh ? "水平 Pod 自动扩缩容 (HPA)" : "Horizontal Pod Autoscaling (HPA)"}
                  hint={
                    isZh
                      ? "当平均 CPU 请求连续 2 分钟超过 75% 时自动扩容至上限 8 副本。"
                      : "Automatically scale up to 8 replicas when average CPU stays above 75% for 2m."
                  }
                />
                <PfySwitch
                  checked={netPolicy}
                  onChange={setNetPolicy}
                  label={
                    isZh ? "默认拒绝跨命名空间网络入站" : "Default-Deny Cross-Namespace Ingress"
                  }
                  hint={
                    isZh
                      ? "仅放行已声明 NetworkPolicy 标签的网关与监控抓取流量。"
                      : "Permit only explicitly labeled ingress gateway and Prometheus scrape selectors."
                  }
                />
                <PfySwitch
                  checked={auditImmutable}
                  onChange={setAuditImmutable}
                  label={isZh ? "不可变 WORM 审计日志归档" : "Immutable WORM Audit Archiving"}
                  hint={
                    isZh
                      ? "将所有 RBAC 变更写入 365 天只读合规存储桶。"
                      : "Stream all RBAC mutations to a 365-day write-once compliance bucket."
                  }
                />
              </div>
            </div>

            <div className="pfy-card overflow-hidden">
              <div
                style={{ borderColor: "var(--pfy-border)" }}
                className="flex items-center justify-between border-b px-5 py-3.5"
              >
                <span className="inline-flex items-center gap-2 text-sm font-bold">
                  <PfyIcon icon={Users} size="sm" />
                  <span style={{ fontFamily: "var(--pfy-font-display)" }}>
                    {isZh ? "活动 RoleBinding 审计" : "Active RoleBindings Audit"}
                  </span>
                </span>
                <PfyLabel tone="green" compact>
                  <PfyIcon icon={CheckCircle2} size="xs" />
                  <span>Zero Drift</span>
                </PfyLabel>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--pfy-surface-alt)",
                        borderBottom: "1px solid var(--pfy-border)",
                        color: "var(--pfy-ink-muted)",
                      }}
                    >
                      <th className="px-4 py-2.5 font-semibold">{isZh ? "主体" : "Subject"}</th>
                      <th className="px-4 py-2.5 font-semibold">
                        {isZh ? "绑定角色" : "ClusterRole"}
                      </th>
                      <th className="px-4 py-2.5 font-semibold">{isZh ? "作用域" : "Scope"}</th>
                      <th className="px-4 py-2.5 font-semibold">{isZh ? "到期日" : "Expires"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {RBAC_BINDINGS.map((row) => (
                      <tr
                        key={row.subject}
                        style={{ borderBottom: "1px solid var(--pfy-border-subtle)" }}
                      >
                        <td className="px-4 py-2.5 font-mono font-semibold">{row.subject}</td>
                        <td
                          style={{ color: "var(--pfy-blue-ink)" }}
                          className="px-4 py-2.5 font-mono"
                        >
                          {row.role}
                        </td>
                        <td
                          style={{ color: "var(--pfy-ink-secondary)" }}
                          className="px-4 py-2.5 font-mono"
                        >
                          {row.namespace}
                        </td>
                        <td
                          style={{ color: "var(--pfy-ink-muted)" }}
                          className="pfy-tabular px-4 py-2.5 font-mono"
                        >
                          {row.expires}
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
