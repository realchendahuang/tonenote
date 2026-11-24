import {
  Building2,
  CheckCircle2,
  KeyRound,
  Lock,
  Shield,
  SlidersHorizontal,
  UserCheck,
} from "lucide-react";
import * as React from "react";
import {
  ElpAlert,
  ElpButton,
  ElpCard,
  ElpInput,
  ElpSwitch,
  ElpTag,
  QingzhouMark,
  type ElpControlSize,
} from "../primitives";

interface RoleRule {
  id: string;
  role: { zh: string; en: string };
  scope: { zh: string; en: string };
  members: number;
  exportAllowed: boolean;
  approvalLimit: string;
}

const INITIAL_ROLES: RoleRule[] = [
  {
    id: "r-cfo",
    role: { zh: "财务总监", en: "Finance Director" },
    scope: { zh: "全集团总账与采购终审", en: "Global ledger & PO final sign-off" },
    members: 6,
    exportAllowed: true,
    approvalLimit: "¥5,000,000",
  },
  {
    id: "r-supply",
    role: { zh: "供应链区域主管", en: "Supply Region Lead" },
    scope: { zh: "大区仓 SKU 调拨与入库", en: "Regional SKU transfers & inbound" },
    members: 24,
    exportAllowed: true,
    approvalLimit: "¥800,000",
  },
  {
    id: "r-store",
    role: { zh: "门店履约专员", en: "Fulfillment Specialist" },
    scope: { zh: "单店补货单与盘点上报", en: "Store replenishment & cycle count" },
    members: 186,
    exportAllowed: false,
    approvalLimit: "¥50,000",
  },
  {
    id: "r-audit",
    role: { zh: "内控只读审计", en: "Internal Auditor" },
    scope: { zh: "全量操作轨迹与单据只读", en: "Read-only logs & voucher archive" },
    members: 11,
    exportAllowed: true,
    approvalLimit: "—",
  },
];

export default function ElementPlusAuthSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [tenantId, setTenantId] = React.useState("QZ-ENT-8820");
  const [operatorEmail, setOperatorEmail] = React.useState("lin.zhou@qingzhou-ops.example");
  const [ssoIssuer, setSsoIssuer] = React.useState("https://idp.qingzhou-ops.example/saml2");
  const [density, setDensity] = React.useState<ElpControlSize>("md");
  const [sessionHours, setSessionHours] = React.useState<"4" | "8" | "24">("8");
  const [enforceMfa, setEnforceMfa] = React.useState(true);
  const [exportAudit, setExportAudit] = React.useState(true);
  const [ipAllowlist, setIpAllowlist] = React.useState(true);
  const [roles, setRoles] = React.useState<RoleRule[]>(INITIAL_ROLES);
  const [saved, setSaved] = React.useState(false);

  const tenantError =
    tenantId.trim().length < 6
      ? isZh
        ? "企业租户编码至少包含 6 位字符（例如 QZ-ENT-8820）。"
        : "Tenant ID must contain at least 6 characters (e.g. QZ-ENT-8820)."
      : undefined;

  const emailError = !operatorEmail.includes("@")
    ? isZh
      ? "请输入有效的企业工作邮箱地址。"
      : "Please enter a valid corporate email address."
    : undefined;

  const issuerError = !ssoIssuer.startsWith("https://")
    ? isZh
      ? "SAML 2.0 签发地址必须以 https:// 开头。"
      : "SAML 2.0 issuer URL must start with https://."
    : undefined;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tenantError || emailError || issuerError) {
      setSaved(false);
      return;
    }
    setSaved(true);
  };

  const toggleRoleExport = (id: string) => {
    setRoles((prev) =>
      prev.map((r) => (r.id === id ? { ...r, exportAllowed: !r.exportAllowed } : r))
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--elp-bg-page)",
        color: "var(--elp-ink)",
        fontFamily: "var(--elp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--elp-bg)",
          borderColor: "var(--elp-border-light)",
        }}
        className="border-b px-4 py-3.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <QingzhouMark className="h-6 w-6" />
            <div>
              <h1 className="text-sm font-bold sm:text-base">
                {isZh ? "青舟企业租户鉴权与表单密度配置" : "Tenant Auth & Form Density Settings"}
              </h1>
              <p className="text-[11px] text-[var(--elp-ink-muted)]">
                {isZh
                  ? "统一管理 SAML 2.0 身份源、控件密度与分角色导出权限"
                  : "Manage SAML 2.0 identity provider, control sizing, and role export policies"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ElpTag tone="success" effect="light">
              SAML 2.0
            </ElpTag>
            <ElpTag tone="primary" effect="light">
              RBAC · {roles.reduce((acc, r) => acc + r.members, 0)} {isZh ? "成员" : "users"}
            </ElpTag>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Validated Admin Form */}
          <ElpCard
            className="lg:col-span-7"
            header={
              <span className="inline-flex items-center gap-2">
                <UserCheck size={15} style={{ color: "var(--elp-primary-ink)" }} />
                <span>{isZh ? "租户凭据与 SAML 身份源" : "Tenant Identity & SAML Issuer"}</span>
              </span>
            }
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              {saved ? (
                <ElpAlert
                  tone="success"
                  title={isZh ? "租户安全与表单策略已更新" : "Tenant auth & density policy saved"}
                  description={
                    isZh
                      ? `生效密度：${density === "sm" ? "紧凑 28px" : density === "md" ? "默认 32px" : "宽松 40px"} · 会话有效期 ${sessionHours} 小时 · 硬件 MFA ${enforceMfa ? "强制开启" : "未强制"}。`
                      : `Active density: ${density === "sm" ? "Compact 28px" : density === "md" ? "Default 32px" : "Large 40px"} · Session TTL ${sessionHours}h · MFA ${enforceMfa ? "Required" : "Optional"}.`
                  }
                />
              ) : null}

              <ElpInput
                id="elp-tenant-id"
                required
                size={density}
                label={isZh ? "企业租户编号 (Tenant ID)" : "Enterprise Tenant ID"}
                value={tenantId}
                onChange={(v) => {
                  setTenantId(v);
                  setSaved(false);
                }}
                error={tenantError}
                prefix={<KeyRound size={14} />}
                hint={
                  isZh
                    ? "用于绑定多组织树与财务总账数据隔离域。"
                    : "Binds org-tree isolation and ledger partitioning."
                }
              />

              <ElpInput
                id="elp-operator-email"
                required
                size={density}
                type="email"
                label={isZh ? "主管理员邮箱" : "Primary Admin Email"}
                value={operatorEmail}
                onChange={(v) => {
                  setOperatorEmail(v);
                  setSaved(false);
                }}
                error={emailError}
              />

              <ElpInput
                id="elp-saml-issuer"
                required
                size={density}
                label={isZh ? "SAML 2.0 签发端地址 (Issuer URL)" : "SAML 2.0 Issuer URL"}
                value={ssoIssuer}
                onChange={(v) => {
                  setSsoIssuer(v);
                  setSaved(false);
                }}
                error={issuerError}
                prefix={<Lock size={14} />}
              />

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <ElpButton type="submit" variant="primary" size={density}>
                  <CheckCircle2 size={14} />
                  <span>{isZh ? "校验并保存配置" : "Validate & Save"}</span>
                </ElpButton>
                <ElpButton
                  variant="default"
                  size={density}
                  onClick={() => {
                    setTenantId("QZ");
                    setSsoIssuer("http://insecure.local");
                    setSaved(false);
                  }}
                >
                  {isZh ? "触发字段报错示例" : "Test Validation Errors"}
                </ElpButton>
                <ElpButton
                  variant="plain"
                  size={density}
                  onClick={() => {
                    setTenantId("QZ-ENT-8820");
                    setOperatorEmail("lin.zhou@qingzhou-ops.example");
                    setSsoIssuer("https://idp.qingzhou-ops.example/saml2");
                    setSaved(false);
                  }}
                >
                  {isZh ? "还原默认值" : "Reset"}
                </ElpButton>
              </div>
            </form>
          </ElpCard>

          {/* Right Density & Security Policy Controls */}
          <ElpCard
            className="lg:col-span-5"
            header={
              <span className="inline-flex items-center gap-2">
                <SlidersHorizontal size={15} style={{ color: "var(--elp-primary-ink)" }} />
                <span>{isZh ? "表单密度与会话策略" : "Density & Session Policies"}</span>
              </span>
            }
          >
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[var(--elp-ink-regular)] sm:text-sm">
                  {isZh ? "全局表单控件高度" : "Global Control Height"}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { key: "sm", zh: "紧凑 28px", en: "Compact 28px" },
                      { key: "md", zh: "默认 32px", en: "Default 32px" },
                      { key: "lg", zh: "宽松 40px", en: "Large 40px" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setDensity(opt.key)}
                      style={{
                        backgroundColor:
                          density === opt.key ? "var(--elp-primary-soft)" : "var(--elp-bg)",
                        color:
                          density === opt.key ? "var(--elp-primary-ink)" : "var(--elp-ink-regular)",
                        borderColor:
                          density === opt.key ? "var(--elp-primary-border)" : "var(--elp-border)",
                        borderRadius: "var(--elp-radius-sm)",
                      }}
                      className="elp-ctrl elp-focus cursor-pointer border px-2 py-2 text-center text-xs font-medium"
                    >
                      {isZh ? opt.zh : opt.en}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-[var(--elp-ink-regular)] sm:text-sm">
                  {isZh ? "管理员会话超时窗口" : "Admin Session TTL"}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(["4", "8", "24"] as const).map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => setSessionHours(h)}
                      style={{
                        backgroundColor:
                          sessionHours === h ? "var(--elp-primary-soft)" : "var(--elp-bg)",
                        color:
                          sessionHours === h ? "var(--elp-primary-ink)" : "var(--elp-ink-regular)",
                        borderColor:
                          sessionHours === h ? "var(--elp-primary-border)" : "var(--elp-border)",
                        borderRadius: "var(--elp-radius-sm)",
                      }}
                      className="elp-ctrl elp-focus elp-tabular cursor-pointer border px-2 py-1.5 text-center text-xs font-medium"
                    >
                      {h} {isZh ? "小时" : "hours"}
                    </button>
                  ))}
                </div>
              </div>

              <div
                style={{ borderColor: "var(--elp-border-lighter)" }}
                className="space-y-3.5 border-t pt-4"
              >
                <ElpSwitch
                  checked={enforceMfa}
                  onChange={setEnforceMfa}
                  label={isZh ? "强制管理员硬件密钥 MFA" : "Enforce Hardware MFA"}
                  description={
                    isZh
                      ? "涉及批量冻结或大额审批时要求二次动态校验。"
                      : "Requires secondary verification for batch freezes and high-value approvals."
                  }
                />
                <ElpSwitch
                  checked={exportAudit}
                  onChange={setExportAudit}
                  label={isZh ? "记录全部表格 CSV 导出审计" : "Log All Table CSV Exports"}
                  description={
                    isZh
                      ? "自动归档操作人、时间戳与导出筛选快照。"
                      : "Archives operator ID, timestamp, and filter snapshot."
                  }
                />
                <ElpSwitch
                  checked={ipAllowlist}
                  onChange={setIpAllowlist}
                  label={isZh ? "仅允许集团专线与办公网段登录" : "Restrict to Corporate VPN CIDR"}
                  description={
                    isZh
                      ? "拦截公网异常地域登录尝试并实时推送安全告警。"
                      : "Blocks unknown public regions and notifies SecOps immediately."
                  }
                />
              </div>

              <div
                style={{
                  backgroundColor: "var(--elp-bg-fill-light)",
                  borderColor: "var(--elp-border-lighter)",
                  borderRadius: "var(--elp-radius-sm)",
                }}
                className="flex items-center gap-2.5 border p-3 text-xs text-[var(--elp-ink-muted)]"
              >
                <Shield
                  size={15}
                  style={{ color: "var(--elp-success-ink)" }}
                  className="shrink-0"
                />
                <span>
                  {isZh
                    ? "当前租户已通过 ISO-27001 审计，最近证书轮换于 4 天前完成。"
                    : "Tenant passed ISO-27001 audit; last signing certificate rotated 4 days ago."}
                </span>
              </div>
            </div>
          </ElpCard>
        </div>

        {/* Bottom Enterprise RBAC Role Matrix */}
        <ElpCard
          header={
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2">
                <Building2 size={15} style={{ color: "var(--elp-primary-ink)" }} />
                <span>{isZh ? "组织角色与数据导出权限矩阵" : "RBAC Role & Export Matrix"}</span>
              </span>
              <ElpTag tone="info" effect="plain">
                {roles.filter((r) => r.exportAllowed).length}/{roles.length}{" "}
                {isZh ? "角色可导出" : "export-enabled"}
              </ElpTag>
            </div>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-xs">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--elp-bg-fill-light)",
                    borderColor: "var(--elp-border-lighter)",
                  }}
                  className="border-b text-[var(--elp-ink-muted)]"
                >
                  <th className="px-3 py-2.5 font-semibold">{isZh ? "业务角色" : "Role"}</th>
                  <th className="px-3 py-2.5 font-semibold">
                    {isZh ? "数据管辖范围" : "Data Scope"}
                  </th>
                  <th className="px-3 py-2.5 text-right font-semibold">
                    {isZh ? "成员数" : "Members"}
                  </th>
                  <th className="px-3 py-2.5 text-right font-semibold">
                    {isZh ? "单笔审批上限" : "Approval Cap"}
                  </th>
                  <th className="px-3 py-2.5 text-right font-semibold">
                    {isZh ? "批量导出权限" : "CSV Export"}
                  </th>
                </tr>
              </thead>
              <tbody>
                {roles.map((r) => (
                  <tr
                    key={r.id}
                    style={{ borderColor: "var(--elp-border-lighter)" }}
                    className="border-b last:border-b-0"
                  >
                    <td className="px-3 py-2.5 font-semibold text-[var(--elp-ink)]">
                      {isZh ? r.role.zh : r.role.en}
                    </td>
                    <td className="px-3 py-2.5 text-[var(--elp-ink-regular)]">
                      {isZh ? r.scope.zh : r.scope.en}
                    </td>
                    <td
                      style={{ fontFamily: "var(--elp-font-mono)" }}
                      className="elp-tabular px-3 py-2.5 text-right text-[var(--elp-ink)]"
                    >
                      {r.members}
                    </td>
                    <td
                      style={{ fontFamily: "var(--elp-font-mono)" }}
                      className="elp-tabular px-3 py-2.5 text-right font-medium text-[var(--elp-ink)]"
                    >
                      {r.approvalLimit}
                    </td>
                    <td className="px-3 py-2.5 text-right">
                      <ElpButton
                        variant={r.exportAllowed ? "plain" : "default"}
                        size="sm"
                        onClick={() => toggleRoleExport(r.id)}
                      >
                        {r.exportAllowed
                          ? isZh
                            ? "已允许"
                            : "Allowed"
                          : isZh
                            ? "已禁止"
                            : "Blocked"}
                      </ElpButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ElpCard>
      </main>
    </div>
  );
}
