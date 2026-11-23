import * as React from "react";
import {
  Building2,
  CheckCircle2,
  KeyRound,
  Landmark,
  Lock,
  Percent,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  PolarisBadge,
  PolarisBagMark,
  PolarisBanner,
  PolarisButton,
  PolarisCard,
  PolarisIcon,
  PolarisMetricValue,
  PolarisSwitch,
  PolarisTextField,
} from "../primitives";

interface TaxRegion {
  id: string;
  regionZh: string;
  regionEn: string;
  code: string;
  rate: string;
  autoCollect: boolean;
}

const INITIAL_TAX_REGIONS: TaxRegion[] = [
  {
    id: "us",
    regionZh: "美国 (Sales Tax · Nexus)",
    regionEn: "United States (Sales Tax)",
    code: "US-NEXUS-48",
    rate: "8.25%",
    autoCollect: true,
  },
  {
    id: "eu",
    regionZh: "欧盟 (OSS VAT 统一申报)",
    regionEn: "European Union (OSS VAT)",
    code: "EU372094812",
    rate: "19.0%",
    autoCollect: true,
  },
  {
    id: "jp",
    regionZh: "日本 (消费税 JCT)",
    regionEn: "Japan (Consumption Tax)",
    code: "T-801000192",
    rate: "10.0%",
    autoCollect: false,
  },
];

interface StaffMember {
  id: string;
  name: string;
  email: string;
  roleZh: string;
  roleEn: string;
  orders: boolean;
  payouts: boolean;
  tax: boolean;
}

const INITIAL_STAFF: StaffMember[] = [
  {
    id: "s1",
    name: "Elena Zhou",
    email: "elena@kestrelgoods.shop",
    roleZh: "店主 Owner",
    roleEn: "Store Owner",
    orders: true,
    payouts: true,
    tax: true,
  },
  {
    id: "s2",
    name: "Liam Patel",
    email: "liam@kestrelgoods.shop",
    roleZh: "履约主管",
    roleEn: "Fulfillment Lead",
    orders: true,
    payouts: false,
    tax: false,
  },
  {
    id: "s3",
    name: "Sora Takahashi",
    email: "sora@kestrelgoods.shop",
    roleZh: "财务合规",
    roleEn: "Finance Ops",
    orders: true,
    payouts: true,
    tax: true,
  },
];

export default function ShopifyPolarisAuthAndSettings({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [instantPayout, setInstantPayout] = React.useState(true);
  const [taxInclusive, setTaxInclusive] = React.useState(false);
  const [taxRegions, setTaxRegions] = React.useState<TaxRegion[]>(INITIAL_TAX_REGIONS);
  const [staff, setStaff] = React.useState<StaffMember[]>(INITIAL_STAFF);
  const [storeDomain, setStoreDomain] = React.useState("kestrel-goods");
  const [email, setEmail] = React.useState("elena@kestrelgoods.shop");
  const [authSubmitted, setAuthSubmitted] = React.useState(false);
  const [authLoading, setAuthLoading] = React.useState<"passkey" | "sso" | null>(null);
  const [authError, setAuthError] = React.useState<string | null>(null);
  const [authBanner, setAuthBanner] = React.useState<string | null>(null);

  const domainValid = /^[a-z0-9][a-z0-9-]{2,}$/i.test(storeDomain.trim());
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleMerchantAuth = (method: "passkey" | "sso") => {
    setAuthSubmitted(true);
    setAuthBanner(null);
    if (!domainValid || !emailValid) {
      setAuthError(
        isZh
          ? "请修正店铺子域名（至少 3 位字母/数字/连字符）与有效的商家邮箱地址。"
          : "Enter a valid store subdomain (3+ alphanumeric/hyphen chars) and merchant email."
      );
      return;
    }
    setAuthError(null);
    setAuthLoading(method);
    window.setTimeout(() => {
      setAuthLoading(null);
      setAuthBanner(
        method === "passkey"
          ? isZh
            ? `Passkey 硬件密钥校验通过（${storeDomain.trim()}.myshop.io）`
            : `Passkey verified for ${storeDomain.trim()}.myshop.io — session active`
          : isZh
            ? `企业 SSO 联邦登录通过（${email.trim()}）`
            : `Enterprise SSO session active for ${email.trim()}`
      );
    }, 450);
  };

  const toggleTaxRegion = (id: string) => {
    setTaxRegions((prev) =>
      prev.map((r) => (r.id === id ? { ...r, autoCollect: !r.autoCollect } : r))
    );
  };

  const togglePermission = (
    staffId: string,
    key: "orders" | "payouts" | "tax"
  ) => {
    setStaff((prev) =>
      prev.map((m) => (m.id === staffId ? { ...m, [key]: !m[key] } : m))
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--pol-bg)",
        color: "var(--pol-ink)",
        fontFamily: "var(--pol-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-xl font-semibold tracking-[-0.02em] text-[var(--pol-ink-strong)]">
              {isZh
                ? "结算、税务规则与员工权限设置"
                : "Payouts, Tax Rules & Staff Permissions"}
            </h1>
            <p className="text-xs text-[var(--pol-ink-secondary)]">
              {isZh
                ? "管理资金结算周期、全球自动代扣税率与商家后台安全访问控制"
                : "Configure settlement cadence, regional VAT/GST automation, and merchant store access"}
            </p>
          </div>
          <PolarisBadge tone="success" progress="complete">
            {isZh ? "PCI-DSS 4.0 合规" : "PCI-DSS 4.0 Verified"}
          </PolarisBadge>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Settings Column */}
          <main className="min-w-0 space-y-5 lg:col-span-8">
            {/* Payouts Card */}
            <PolarisCard className="space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--pol-border)] pb-3">
                <div className="flex items-center gap-2">
                  <PolarisIcon icon={Landmark} size="md" className="text-[var(--pol-ink-strong)]" />
                  <h2 className="text-[15px] font-semibold text-[var(--pol-ink-strong)]">
                    {isZh ? "资金结算与银行账户" : "Payout Schedule & Bank"}
                  </h2>
                </div>
                <PolarisBadge tone="info" progress="complete">
                  {instantPayout
                    ? isZh
                      ? "T+1 每日自动打款"
                      : "Daily T+1"
                    : isZh
                      ? "每周一结算"
                      : "Weekly Monday"}
                </PolarisBadge>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div
                  style={{
                    backgroundColor: "var(--pol-surface-secondary)",
                    borderColor: "var(--pol-border)",
                  }}
                  className="min-w-0 rounded-[10px] border p-3.5"
                >
                  <PolarisMetricValue
                    label={isZh ? "待结算余额" : "Next scheduled payout"}
                    value="$14,820.40"
                    delta={isZh ? "明日 09:00" : "Tomorrow"}
                    tone="success"
                  />
                </div>
                <div
                  style={{
                    backgroundColor: "var(--pol-surface-secondary)",
                    borderColor: "var(--pol-border)",
                  }}
                  className="flex min-w-0 flex-col justify-between rounded-[10px] border p-3.5 text-xs"
                >
                  <div className="text-[var(--pol-ink-secondary)]">
                    {isZh ? "结算收款账户" : "Settlement bank account"}
                  </div>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="font-semibold text-[var(--pol-ink-strong)]">
                      Mercury Business Checking
                    </span>
                    <span
                      style={{ fontFamily: "var(--pol-font-mono)" }}
                      className="text-[11.5px] text-[var(--pol-ink-muted)]"
                    >
                      •••• 4829
                    </span>
                  </div>
                </div>
              </div>

              <label className="flex cursor-pointer items-center justify-between gap-3 pt-1 text-[13px]">
                <div className="min-w-0">
                  <div className="font-medium text-[var(--pol-ink-strong)]">
                    {isZh ? "启用 T+1 极速自动结算" : "Enable Daily T+1 Automated Payouts"}
                  </div>
                  <div className="text-xs text-[var(--pol-ink-secondary)]">
                    {isZh
                      ? "每笔成功收款将在次日自动汇总划转，零额外提现手续费"
                      : "Automatically settle cleared balances every business day with $0 transfer fee"}
                  </div>
                </div>
                <PolarisSwitch
                  checked={instantPayout}
                  onChange={setInstantPayout}
                  ariaLabel="Toggle daily payouts"
                />
              </label>
            </PolarisCard>

            {/* Tax Rules Table */}
            <PolarisCard className="min-w-0 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--pol-border)] px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <PolarisIcon icon={Percent} size="md" className="text-[var(--pol-ink-strong)]" />
                  <h2 className="text-[15px] font-semibold text-[var(--pol-ink-strong)]">
                    {isZh ? "多区域税率规则 (Taxes & Duties)" : "Regional Tax Rules"}
                  </h2>
                </div>
                <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--pol-ink-secondary)]">
                  <span>{isZh ? "标价含税" : "Tax-inclusive pricing"}</span>
                  <PolarisSwitch
                    checked={taxInclusive}
                    onChange={setTaxInclusive}
                    ariaLabel="Toggle tax-inclusive pricing"
                  />
                </label>
              </div>

              <div className="w-full min-w-0 overflow-x-auto">
                <table className="w-full min-w-[500px] border-collapse text-left text-[13px]">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--pol-surface-secondary)",
                        borderColor: "var(--pol-border)",
                        color: "var(--pol-ink-secondary)",
                      }}
                      className="border-b text-[11.5px] font-medium"
                    >
                      <th className="px-5 py-2.5">{isZh ? "税务辖区" : "Region"}</th>
                      <th className="px-3 py-2.5">{isZh ? "登记编号" : "Registration ID"}</th>
                      <th className="px-3 py-2.5 text-right">{isZh ? "标准税率" : "Rate"}</th>
                      <th className="px-5 py-2.5 text-right">{isZh ? "自动代扣" : "Auto-collect"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {taxRegions.map((region) => (
                      <tr
                        key={region.id}
                        style={{ borderColor: "var(--pol-border-secondary)" }}
                        className="pol-row border-b last:border-b-0"
                      >
                        <td className="px-5 py-3 font-medium text-[var(--pol-ink-strong)] whitespace-nowrap">
                          {isZh ? region.regionZh : region.regionEn}
                        </td>
                        <td
                          style={{ fontFamily: "var(--pol-font-mono)" }}
                          className="px-3 py-3 text-xs text-[var(--pol-ink-secondary)]"
                        >
                          {region.code}
                        </td>
                        <td className="pol-tabular px-3 py-3 text-right font-semibold text-[var(--pol-ink-strong)]">
                          {region.rate}
                        </td>
                        <td className="px-5 py-3 text-right">
                          <div className="inline-flex items-center gap-2">
                            <PolarisBadge
                              tone={region.autoCollect ? "success" : "neutral"}
                            >
                              {region.autoCollect
                                ? isZh
                                  ? "生效中"
                                  : "Active"
                                : isZh
                                  ? "暂停"
                                  : "Paused"}
                            </PolarisBadge>
                            <PolarisSwitch
                              checked={region.autoCollect}
                              onChange={() => toggleTaxRegion(region.id)}
                              ariaLabel={`Toggle tax collection for ${region.regionEn}`}
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </PolarisCard>

            {/* Staff Permissions Matrix */}
            <PolarisCard className="min-w-0 overflow-hidden">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--pol-border)] px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <PolarisIcon icon={Users} size="md" className="text-[var(--pol-ink-strong)]" />
                  <h2 className="text-[15px] font-semibold text-[var(--pol-ink-strong)]">
                    {isZh ? "员工权限矩阵" : "Staff Permissions"}
                  </h2>
                </div>
                <PolarisButton variant="secondary" size="sm">
                  {isZh ? "邀请成员" : "Add staff"}
                </PolarisButton>
              </div>

              <div className="w-full min-w-0 overflow-x-auto">
                <table className="w-full min-w-[480px] border-collapse text-left text-[13px]">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--pol-surface-secondary)",
                        borderColor: "var(--pol-border)",
                        color: "var(--pol-ink-secondary)",
                      }}
                      className="border-b text-[11.5px] font-medium"
                    >
                      <th className="px-5 py-2.5">{isZh ? "成员" : "Staff member"}</th>
                      <th className="px-3 py-2.5 text-center">{isZh ? "订单履约" : "Orders"}</th>
                      <th className="px-3 py-2.5 text-center">{isZh ? "资金结算" : "Payouts"}</th>
                      <th className="px-5 py-2.5 text-center">{isZh ? "税务设置" : "Tax"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {staff.map((m) => (
                      <tr
                        key={m.id}
                        style={{ borderColor: "var(--pol-border-secondary)" }}
                        className="pol-row border-b last:border-b-0"
                      >
                        <td className="px-5 py-3">
                          <div className="font-medium text-[var(--pol-ink-strong)]">
                            {m.name}
                          </div>
                          <div className="text-[11.5px] text-[var(--pol-ink-secondary)]">
                            {isZh ? m.roleZh : m.roleEn} · {m.email}
                          </div>
                        </td>
                        {(["orders", "payouts", "tax"] as const).map((perm) => (
                          <td key={perm} className="px-3 py-3 text-center">
                            <div className="inline-flex justify-center">
                              <PolarisSwitch
                                checked={m[perm]}
                                onChange={() => togglePermission(m.id, perm)}
                                ariaLabel={`Toggle ${perm} permission for ${m.name}`}
                              />
                            </div>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </PolarisCard>
          </main>

          {/* Right Column: Store Owner Sign-In Card */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            <PolarisCard className="space-y-4 p-5">
              <div className="flex items-center gap-2.5">
                <PolarisBagMark className="h-8 w-8" />
                <div>
                  <h2 className="text-[15px] font-semibold text-[var(--pol-ink-strong)]">
                    {isZh ? "商家后台登录" : "Store Admin Sign In"}
                  </h2>
                  <p className="text-xs text-[var(--pol-ink-secondary)]">
                    {isZh ? "访问 Kestrel Goods 管理控制台" : "Continue to Kestrel Goods Admin"}
                  </p>
                </div>
              </div>

              {authError ? (
                <PolarisBanner
                  tone="critical"
                  title={isZh ? "表单校验失败" : "Validation error"}
                  onDismiss={() => setAuthError(null)}
                >
                  {authError}
                </PolarisBanner>
              ) : null}

              {authBanner ? (
                <PolarisBanner
                  tone="success"
                  title={authBanner}
                  onDismiss={() => setAuthBanner(null)}
                />
              ) : null}

              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  handleMerchantAuth("passkey");
                }}
                className="space-y-3"
              >
                <PolarisTextField
                  id="pol-store-domain"
                  type="text"
                  label={isZh ? "店铺子域名" : "Store domain"}
                  suffix=".myshop.io"
                  value={storeDomain}
                  onChange={(e) => {
                    setStoreDomain(e.target.value);
                    setAuthError(null);
                  }}
                  error={
                    authSubmitted && !domainValid
                      ? isZh
                        ? "子域名需由至少 3 位字母、数字或连字符组成"
                        : "Subdomain must be 3+ letters, numbers, or hyphens"
                      : undefined
                  }
                />

                <PolarisTextField
                  id="pol-merchant-email"
                  type="email"
                  label={isZh ? "商家邮箱" : "Merchant email"}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setAuthError(null);
                  }}
                  error={
                    authSubmitted && !emailValid
                      ? isZh
                        ? "请输入有效的商家工作邮箱地址"
                        : "Enter a valid merchant email address"
                      : undefined
                  }
                />

                <PolarisButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  loading={authLoading === "passkey"}
                  className="w-full"
                >
                  <PolarisIcon icon={KeyRound} size="sm" />
                  <span>
                    {authLoading === "passkey"
                      ? isZh
                        ? "正在验证 Passkey…"
                        : "Verifying Passkey…"
                      : isZh
                        ? "使用 Passkey 安全登录"
                        : "Sign in with Passkey"}
                  </span>
                </PolarisButton>

                <PolarisButton
                  variant="secondary"
                  size="md"
                  loading={authLoading === "sso"}
                  className="w-full"
                  onClick={() => handleMerchantAuth("sso")}
                >
                  <PolarisIcon icon={Building2} size="sm" />
                  <span>
                    {authLoading === "sso"
                      ? isZh
                        ? "正在跳转企业 SSO…"
                        : "Redirecting to SSO…"
                      : isZh
                        ? "企业 SSO 单点登录"
                        : "Continue with Enterprise SSO"}
                  </span>
                </PolarisButton>
              </form>

              <div className="flex items-center justify-between border-t border-[var(--pol-border)] pt-3 text-[11.5px] text-[var(--pol-ink-secondary)]">
                <span className="inline-flex items-center gap-1">
                  <PolarisIcon icon={Lock} size="xs" />
                  <span>{isZh ? "已强制硬件 2FA" : "Hardware 2FA enforced"}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[var(--pol-emerald)]">
                  <PolarisIcon icon={CheckCircle2} size="xs" />
                  <span>TLS 1.3</span>
                </span>
              </div>
            </PolarisCard>

            <PolarisCard subdued className="flex items-start gap-2.5 p-4 text-xs leading-relaxed text-[var(--pol-ink-secondary)]">
              <PolarisIcon
                icon={ShieldCheck}
                size="md"
                className="mt-0.5 text-[var(--pol-emerald)]"
              />
              <div>
                <div className="font-semibold text-[var(--pol-ink-strong)]">
                  {isZh ? "敏感变更二次审批" : "Dual-control payout guard"}
                </div>
                <p className="mt-0.5">
                  {isZh
                    ? "修改结算银行账号或关闭税务自动代扣时，将强制向店主发送生物识别确认。"
                    : "Changing settlement banks or disabling regional tax collection requires Store Owner biometric approval."}
                </p>
              </div>
            </PolarisCard>
          </aside>
        </div>
      </div>
    </div>
  );
}
