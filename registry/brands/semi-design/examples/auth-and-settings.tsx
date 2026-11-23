import * as React from "react";
import { CheckCircle2, KeyRound, Lock, Shield, ShieldCheck, SlidersHorizontal } from "lucide-react";
import {
  OrbitMark,
  SemiButton,
  SemiCard,
  SemiIcon,
  SemiSwitch,
  SemiTag,
  SemiTextField,
} from "../primitives";

export default function SemiAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  // Validated SSO Tenant Auth State
  const [tenant, setTenant] = React.useState("orbit-apac");
  const [email, setEmail] = React.useState("lin.wei@orbitadmin.io");
  const [otp, setOtp] = React.useState("482910");
  const [errors, setErrors] = React.useState<{
    tenant?: string | null;
    email?: string | null;
    otp?: string | null;
  }>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  // RBAC Policy State
  const [rolePreset, setRolePreset] = React.useState<"admin" | "auditor" | "operator">("admin");
  const [policies, setPolicies] = React.useState({
    ssoEnforced: true,
    dualApproval: true,
    exportWatermark: true,
    ipAllowlist: false,
  });
  const [retentionDays, setRetentionDays] = React.useState(180);

  const handleSsoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErr: typeof errors = {};
    if (!/^[a-z0-9-]{3,32}$/.test(tenant.trim())) {
      nextErr.tenant = isZh
        ? "请输入 3–32 位小写字母、数字或连字符组成的租户域。"
        : "Enter a 3–32 char lowercase tenant slug (letters, digits, hyphens).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErr.email = isZh
        ? "请输入有效的企业工作邮箱地址。"
        : "Enter a valid corporate email address.";
    }
    if (!/^\d{6}$/.test(otp.trim())) {
      nextErr.otp = isZh
        ? "动态口令必须为 6 位数字。"
        : "Authenticator code must be exactly 6 digits.";
    }

    if (Object.keys(nextErr).length > 0) {
      setErrors(nextErr);
      setSignedIn(false);
      return;
    }

    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSignedIn(true);
    }, 320);
  };

  const togglePolicy = (key: keyof typeof policies) => {
    setPolicies((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const policyRows: {
    key: keyof typeof policies;
    title: { zh: string; en: string };
    desc: { zh: string; en: string };
  }[] = [
    {
      key: "ssoEnforced",
      title: { zh: "强制 SAML 2.0 / OIDC 单点登录", en: "Enforce SAML 2.0 / OIDC SSO" },
      desc: {
        zh: "禁止成员使用本地密码绕过企业身份提供商登录",
        en: "Block local password sign-ins and route all members through corporate IdP",
      },
    },
    {
      key: "dualApproval",
      title: { zh: "生产环境变更双人复核", en: "Dual-Control Prod Approvals" },
      desc: {
        zh: "Prod 标签审批单需至少两位安全或业务负责人签核",
        en: "Require two independent reviewers before Prod-tagged workflows deploy",
      },
    },
    {
      key: "exportWatermark",
      title: { zh: "数据表导出动态水印", en: "CSV Export Watermarking" },
      desc: {
        zh: "导出文件自动附加操作人 UID 与时间戳追踪签名",
        en: "Embed operator UID and ISO timestamp metadata into exported spreadsheets",
      },
    },
    {
      key: "ipAllowlist",
      title: { zh: "严格办公网段白名单", en: "Strict Corporate CIDR Allowlist" },
      desc: {
        zh: "仅允许受信任的 VPN 出口 IP 访问审批管理接口",
        en: "Restrict console API access exclusively to trusted VPN egress ranges",
      },
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--smi-bg-canvas)",
        color: "var(--smi-ink)",
        fontFamily: "var(--smi-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-5 lg:grid-cols-12">
        {/* Left: Validated Enterprise SSO Tenant Auth */}
        <SemiCard elevated className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <OrbitMark className="h-7 w-7" />
              <div>
                <div className="text-sm font-bold text-[var(--smi-ink)]">
                  {isZh ? "星环 SSO 身份验证" : "OrbitAdmin SSO Sign-In"}
                </div>
                <div className="text-[11px] text-[var(--smi-ink-muted)]">
                  SAML 2.0 · WebAuthn · TOTP
                </div>
              </div>
            </div>
            <SemiTag tone="primary" dot>
              {isZh ? "企业租户" : "Enterprise"}
            </SemiTag>
          </div>

          {signedIn ? (
            <div className="smi-fade-up space-y-4">
              <div
                style={{
                  backgroundColor: "var(--smi-success-soft)",
                  borderRadius: "var(--smi-radius-sm)",
                }}
                className="space-y-1.5 p-4"
              >
                <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--smi-success-ink)]">
                  <SemiIcon icon={CheckCircle2} size="sm" />
                  <span>{isZh ? "租户会话已建立" : "Tenant Session Verified"}</span>
                </div>
                <p className="text-xs text-[var(--smi-ink-secondary)]">
                  {isZh
                    ? `已登录租户 ${tenant}（${email}），会话令牌有效期 8 小时。`
                    : `Authenticated to tenant ${tenant} as ${email}. Session token valid for 8 hours.`}
                </p>
              </div>
              <SemiButton
                variant="outline"
                className="w-full"
                onClick={() => setSignedIn(false)}
              >
                <SemiIcon icon={Lock} size="xs" />
                <span>{isZh ? "切换租户或重新校验" : "Switch tenant / Re-verify"}</span>
              </SemiButton>
            </div>
          ) : (
            <form noValidate onSubmit={handleSsoSubmit} className="space-y-3.5">
              <SemiTextField
                id="smi-sso-tenant"
                label={isZh ? "企业租户域 (Tenant Slug)" : "Organization Tenant Slug"}
                value={tenant}
                onChange={(e) => {
                  setTenant(e.target.value);
                  if (errors.tenant) setErrors((prev) => ({ ...prev, tenant: null }));
                }}
                error={errors.tenant}
                placeholder="orbit-apac"
              />

              <SemiTextField
                id="smi-sso-email"
                type="email"
                label={isZh ? "企业工作邮箱" : "Corporate Email"}
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: null }));
                }}
                error={errors.email}
                placeholder="name@company.io"
              />

              <SemiTextField
                id="smi-sso-otp"
                inputMode="numeric"
                label={isZh ? "6 位动态安全口令 (MFA)" : "6-Digit MFA Code"}
                value={otp}
                onChange={(e) => {
                  setOtp(e.target.value);
                  if (errors.otp) setErrors((prev) => ({ ...prev, otp: null }));
                }}
                error={errors.otp}
                hint={
                  isZh
                    ? "清空任意字段或输入非法格式可即时预览内联报错边界。"
                    : "Clear a field or enter an invalid format to verify inline error boundaries."
                }
              />

              <div className="flex flex-wrap gap-2 pt-1">
                <SemiButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={submitting}
                  className="flex-1"
                >
                  <SemiIcon icon={KeyRound} size="sm" />
                  <span>{isZh ? "验证并进入中台" : "Verify & Sign In"}</span>
                </SemiButton>
                <SemiButton
                  variant="tertiary"
                  size="lg"
                  onClick={() => {
                    setTenant("INVALID TENANT!");
                    setEmail("bad-email");
                    setOtp("12");
                  }}
                >
                  <span>{isZh ? "测试报错" : "Test Errors"}</span>
                </SemiButton>
              </div>
            </form>
          )}
        </SemiCard>

        {/* Right: RBAC Governance & Audit Retention Console */}
        <SemiCard className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--smi-primary)]">
                <SemiIcon icon={Shield} size="xs" />
                <span>{isZh ? "RBAC 权限与审计治理" : "RBAC & AUDIT GOVERNANCE"}</span>
              </div>
              <h1 className="mt-1 text-lg font-bold tracking-[-0.02em] text-[var(--smi-ink)]">
                {isZh ? "租户安全策略与审批合规基线" : "Tenant Security Policies & Compliance"}
              </h1>
            </div>
            <SemiTag tone="success" dot>
              SOC 2 Type II
            </SemiTag>
          </div>

          {/* Role Preset Switcher */}
          <div className="space-y-2">
            <div className="text-xs font-semibold text-[var(--smi-ink-secondary)]">
              {isZh ? "默认角色权限模板" : "Default Role Permission Template"}
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {(
                [
                  { id: "admin", zh: "平台管理员", en: "Platform Admin" },
                  { id: "auditor", zh: "安全审计员", en: "Security Auditor" },
                  { id: "operator", zh: "发布操作员", en: "Release Operator" },
                ] as const
              ).map((r) => {
                const active = rolePreset === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRolePreset(r.id)}
                    style={{
                      backgroundColor: active ? "var(--smi-primary-soft)" : "var(--smi-fill-0)",
                      borderColor: active ? "var(--smi-primary-border)" : "var(--smi-border)",
                      color: active ? "var(--smi-primary)" : "var(--smi-ink)",
                      borderRadius: "var(--smi-radius-sm)",
                    }}
                    className="smi-ctrl flex cursor-pointer items-center justify-between border px-3 py-2 text-xs font-semibold"
                  >
                    <span>{isZh ? r.zh : r.en}</span>
                    {active ? <SemiIcon icon={ShieldCheck} size="xs" /> : null}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Granular Policy Switches */}
          <div className="divide-y divide-[var(--smi-border)] border-y border-[var(--smi-border)]">
            {policyRows.map((row) => (
              <div
                key={row.key}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[var(--smi-ink)]">
                    {row.title[locale]}
                  </div>
                  <div className="text-[11px] text-[var(--smi-ink-muted)]">
                    {row.desc[locale]}
                  </div>
                </div>
                <SemiSwitch
                  checked={policies[row.key]}
                  onChange={() => togglePolicy(row.key)}
                  ariaLabel={row.title[locale]}
                />
              </div>
            ))}
          </div>

          {/* Audit Log Retention Slider */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--smi-ink)]">
                <SemiIcon icon={SlidersHorizontal} size="xs" className="text-[var(--smi-primary)]" />
                <span>{isZh ? "不可变审计日志留存周期" : "Immutable Audit Log Retention"}</span>
              </span>
              <span
                style={{ fontFamily: "var(--smi-font-mono)" }}
                className="smi-tabular font-bold text-[var(--smi-primary)]"
              >
                {retentionDays} {isZh ? "天" : "days"}
              </span>
            </div>
            <input
              type="range"
              min={30}
              max={365}
              step={15}
              value={retentionDays}
              onChange={(e) => setRetentionDays(Number(e.target.value))}
              aria-label={isZh ? "审计日志留存天数" : "Audit retention days"}
              style={{ accentColor: "var(--smi-primary)" }}
              className="w-full cursor-pointer"
            />
          </div>
        </SemiCard>
      </div>
    </div>
  );
}
