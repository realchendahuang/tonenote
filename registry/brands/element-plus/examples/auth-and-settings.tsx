import { KeyRound, Shield, SlidersHorizontal, UserCheck } from "lucide-react";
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

export default function ElementPlusAuthSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [tenantId, setTenantId] = React.useState("QZ-ENT-8820");
  const [operatorEmail, setOperatorEmail] = React.useState("lin.zhou@qingzhou-ops.example");
  const [density, setDensity] = React.useState<ElpControlSize>("md");
  const [enforceMfa, setEnforceMfa] = React.useState(true);
  const [exportAudit, setExportAudit] = React.useState(true);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tenantError || emailError) {
      setSaved(false);
      return;
    }
    setSaved(true);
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
            <h1 className="text-sm font-bold sm:text-base">
              {isZh ? "青舟企业租户鉴权与表单密度配置" : "Tenant Auth & Form Density Settings"}
            </h1>
          </div>
          <ElpTag tone="primary" effect="light">
            RBAC · SSO
          </ElpTag>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-4 py-5 sm:px-6 lg:grid-cols-12">
        {/* Left Validated Admin Form */}
        <ElpCard
          className="lg:col-span-7"
          header={
            <span className="inline-flex items-center gap-2">
              <UserCheck size={15} style={{ color: "var(--elp-primary-ink)" }} />
              <span>{isZh ? "租户凭据与管理员校验" : "Tenant Identity Verification"}</span>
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
                    ? `当前生效密度：${density === "sm" ? "紧凑 28px" : density === "md" ? "默认 32px" : "宽松 40px"}，MFA 强制状态：${enforceMfa ? "已启用" : "已关闭"}。`
                    : `Active form density: ${density === "sm" ? "Compact 28px" : density === "md" ? "Default 32px" : "Large 40px"}; MFA enforcement: ${enforceMfa ? "On" : "Off"}.`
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

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <ElpButton type="submit" variant="primary" size={density}>
                {isZh ? "校验并保存配置" : "Validate & Save"}
              </ElpButton>
              <ElpButton
                variant="default"
                size={density}
                onClick={() => {
                  setTenantId("QZ");
                  setSaved(false);
                }}
              >
                {isZh ? "触发字段报错示例" : "Trigger Validation Error"}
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
              <span>{isZh ? "表单密度与审计开关" : "Density & Audit Policies"}</span>
            </span>
          }
        >
          <div className="space-y-5">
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

            <div
              style={{ borderColor: "var(--elp-border-lighter)" }}
              className="space-y-4 border-t pt-4"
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
            </div>

            <div
              style={{
                backgroundColor: "var(--elp-bg-fill-light)",
                borderColor: "var(--elp-border-lighter)",
                borderRadius: "var(--elp-radius-sm)",
              }}
              className="flex items-center gap-2.5 border p-3 text-xs text-[var(--elp-ink-muted)]"
            >
              <Shield size={15} style={{ color: "var(--elp-success-ink)" }} className="shrink-0" />
              <span>
                {isZh
                  ? "所有表单校验与状态标签均已通过亮/暗双模式 WCAG 2.1 AA 对比校验。"
                  : "All form alerts and status pills pass WCAG 2.1 AA in Light and Dark modes."}
              </span>
            </div>
          </div>
        </ElpCard>
      </main>
    </div>
  );
}
