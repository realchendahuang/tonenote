import {
  CheckCircle2,
  Download,
  Globe,
  KeyRound,
  Search,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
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
  type FriStatusTone,
} from "../primitives";

type SettingsSection = "identity" | "regional" | "delegation" | "audit";
type CurrencyCode = "EUR" | "CHF" | "GBP";
type NumberLocale = "eu" | "us";
type DateStyle = "iso" | "eu";

interface AuditEntry {
  id: string;
  date: string;
  action: { zh: string; en: string };
  plant: string;
  actor: string;
  tone: FriStatusTone;
  status: string;
}

const AUDIT_LOG: AuditEntry[] = [
  {
    id: "au-1",
    date: "2026-11-23 08:14",
    action: { zh: "采购单 PO-2026-88414 放行过账", en: "PO-2026-88414 Released to EDI" },
    plant: "DE-MUC-04",
    actor: "K. Weber",
    tone: "positive",
    status: "OK",
  },
  {
    id: "au-2",
    date: "2026-11-22 17:42",
    action: { zh: "供应商 EDI X.509 证书续签", en: "Supplier EDI X.509 Cert Renewed" },
    plant: "NL-RTM-02",
    actor: "System Auto",
    tone: "positive",
    status: "OK",
  },
  {
    id: "au-3",
    date: "2026-11-21 11:09",
    action: { zh: "副采购审批代理阈值更新 (€150K)", en: "Delegation Ceiling Updated (€150K)" },
    plant: "EU-1000",
    actor: "K. Weber",
    tone: "info",
    status: "AUDITED",
  },
  {
    id: "au-4",
    date: "2026-11-20 15:28",
    action: { zh: "发票 INV-90421 触发价差阻断策略", en: "Invoice INV-90421 Variance Hold" },
    plant: "PL-WRO-01",
    actor: "Rule MRP-04",
    tone: "critical",
    status: "FLAGGED",
  },
];

const DEPUTIES = [
  {
    id: "lukas",
    name: "Lukas Meyer",
    role: { zh: "高级成本控制经理", en: "Senior Plant Controller" },
    plant: "DE-MUC-04",
  },
  {
    id: "hannah",
    name: "Hannah Brandt",
    role: { zh: "荷比卢采购主管", en: "Benelux Sourcing Lead" },
    plant: "NL-RTM-02",
  },
  {
    id: "tomasz",
    name: "Tomasz Nowak",
    role: { zh: "中欧工厂采购副总监", en: "Central EU Deputy Buyer" },
    plant: "PL-WRO-01",
  },
];

export default function SapFioriAuthSettingsExample({ locale = "zh" }: { locale?: FriLocale }) {
  const isZh = locale === "zh";
  const [section, setSection] = React.useState<SettingsSection>("identity");
  const [tenantId, setTenantId] = React.useState("NORDWERK-EU-PROD");
  const [email, setEmail] = React.useState("katrin.weber@nordwerk.example");
  const [submitted, setSubmitted] = React.useState(false);
  const [connected, setConnected] = React.useState(false);

  // Regional preferences
  const [currency, setCurrency] = React.useState<CurrencyCode>("EUR");
  const [numStyle, setNumStyle] = React.useState<NumberLocale>("eu");
  const [dateStyle, setDateStyle] = React.useState<DateStyle>("iso");
  const [digestEmail, setDigestEmail] = React.useState(true);

  // Delegation
  const [delegateActive, setDelegateActive] = React.useState(true);
  const [deputyId, setDeputyId] = React.useState("lukas");
  const [ceilingEur, setCeilingEur] = React.useState<number>(150000);
  const [autoFallback, setAutoFallback] = React.useState(true);

  // Audit filter
  const [auditQuery, setAuditQuery] = React.useState("");
  const [auditPlant, setAuditPlant] = React.useState("ALL");

  const [banner, setBanner] = React.useState<{
    tone: Exclude<FriStatusTone, "neutral">;
    text: string;
  } | null>(null);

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
      setBanner({
        tone: "positive",
        text: isZh
          ? `SAML 2.0 身份校验通过，已接入租户 ${tenantId}。`
          : `SAML 2.0 handshake succeeded for tenant ${tenantId}.`,
      });
    }
  };

  const currencySymbol = currency === "EUR" ? "€" : currency === "CHF" ? "CHF " : "£";
  const previewAmount =
    numStyle === "eu" ? `${currencySymbol}412.600,50` : `${currencySymbol}412,600.50`;
  const previewDate = dateStyle === "iso" ? "2026-11-28" : "28.11.2026";
  const previewQty = numStyle === "eu" ? "1.240,00 EA" : "1,240.00 EA";

  const filteredAudit = AUDIT_LOG.filter((entry) => {
    if (auditPlant !== "ALL" && entry.plant !== auditPlant) return false;
    const q = auditQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      entry.plant.toLowerCase().includes(q) ||
      entry.actor.toLowerCase().includes(q) ||
      entry.action.zh.toLowerCase().includes(q) ||
      entry.action.en.toLowerCase().includes(q)
    );
  });

  const navItems: ReadonlyArray<{
    id: SettingsSection;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
    label: string;
    meta: string;
  }> = [
    {
      id: "identity",
      icon: KeyRound,
      label: isZh ? "身份与 SSO 租户" : "Identity & SSO",
      meta: "SAML 2.0",
    },
    {
      id: "regional",
      icon: Globe,
      label: isZh ? "区域与货币格式" : "Regional Formats",
      meta: `${currency} · ${dateStyle.toUpperCase()}`,
    },
    {
      id: "delegation",
      icon: UserCheck,
      label: isZh ? "采购审批代理" : "Delegation",
      meta: delegateActive ? "ON" : "OFF",
    },
    {
      id: "audit",
      icon: ShieldCheck,
      label: isZh ? "合规审计日志" : "Audit & Compliance",
      meta: "ISO-27001",
    },
  ];

  const activeDeputy = DEPUTIES.find((d) => d.id === deputyId) ?? DEPUTIES[0];

  return (
    <div
      style={{
        backgroundColor: "var(--fri-bg)",
        color: "var(--fri-ink)",
        fontFamily: "var(--fri-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <FriShellBar locale={locale} title={isZh ? "租户与区域偏好" : "Tenant Settings"} />

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {banner ? (
          <FriMessageStrip
            tone={banner.tone}
            title={banner.text}
            onDismiss={() => setBanner(null)}
          />
        ) : null}

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Navigation Rail (4 cols) */}
          <aside className="fri-card min-w-0 space-y-2 p-4 lg:col-span-4">
            <div className="px-2 pb-2">
              <h1
                style={{ fontFamily: "var(--fri-font-display)" }}
                className="text-base font-extrabold"
              >
                {isZh ? "企业租户偏好设置" : "ERP Tenant Preferences"}
              </h1>
              <p style={{ color: "var(--fri-ink-muted)" }} className="mt-0.5 text-xs">
                {isZh
                  ? "管理身份接入、财务本地化与合规审计"
                  : "Identity, formatting, delegation & compliance"}
              </p>
            </div>

            <nav aria-label={isZh ? "设置分类" : "Settings categories"} className="space-y-1.5">
              {navItems.map((item) => {
                const active = section === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSection(item.id)}
                    style={{
                      backgroundColor: active ? "var(--fri-surface-selected)" : "transparent",
                      borderColor: active ? "var(--fri-blue)" : "transparent",
                      color: active ? "var(--fri-blue-ink)" : "var(--fri-ink)",
                      borderRadius: "var(--fri-radius-control)",
                    }}
                    className="fri-focus fri-row-interactive flex w-full items-center justify-between gap-2 border px-3 py-2.5 text-left text-xs font-bold transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FriIcon icon={item.icon} size="sm" />
                      <span>{item.label}</span>
                    </span>
                    <span
                      style={{
                        backgroundColor: active ? "var(--fri-blue)" : "var(--fri-neutral-soft)",
                        color: active ? "var(--fri-ink-on-blue)" : "var(--fri-neutral-ink)",
                      }}
                      className="rounded-full px-2 py-0.5 font-mono text-[10px] font-bold"
                    >
                      {item.meta}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Persistent Live Format Mini-Summary */}
            <div
              style={{
                backgroundColor: "var(--fri-bg)",
                borderColor: "var(--fri-border-subtle)",
                borderRadius: "var(--fri-radius-control)",
              }}
              className="mt-4 space-y-1.5 border p-3 text-xs"
            >
              <div
                style={{ color: "var(--fri-ink-muted)" }}
                className="font-mono text-[10px] font-bold uppercase"
              >
                {isZh ? "当前会话摘要" : "ACTIVE SESSION"}
              </div>
              <div className="flex justify-between">
                <span style={{ color: "var(--fri-ink-muted)" }}>{isZh ? "租户" : "Tenant"}</span>
                <span className="font-mono font-bold">{tenantId || "—"}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: "var(--fri-ink-muted)" }}>
                  {isZh ? "金额格式" : "Amount"}
                </span>
                <span className="fri-tabular font-mono font-bold">{previewAmount}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: "var(--fri-ink-muted)" }}>
                  {isZh ? "审批代理" : "Deputy"}
                </span>
                <span className="font-semibold">
                  {delegateActive ? activeDeputy.name : isZh ? "未启用" : "Disabled"}
                </span>
              </div>
            </div>
          </aside>

          {/* Right Active Settings Workspace (8 cols) */}
          <section className="min-w-0 space-y-5 lg:col-span-8">
            {section === "identity" ? (
              <div className="fri-card fri-sheet-enter space-y-5 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2">
                    <FriIcon icon={KeyRound} size="md" />
                    <h2
                      style={{ fontFamily: "var(--fri-font-display)" }}
                      className="text-base font-bold"
                    >
                      {isZh ? "企业租户 SAML 2.0 单点登录" : "Enterprise Tenant SAML 2.0 SSO"}
                    </h2>
                  </span>
                  <FriObjectStatus tone={connected ? "positive" : "info"} showIcon={false}>
                    {connected ? (isZh ? "会话已认证" : "Authenticated") : "SAML 2.0"}
                  </FriObjectStatus>
                </div>

                {connected ? (
                  <div className="space-y-4">
                    <FriMessageStrip
                      tone="positive"
                      title={
                        isZh
                          ? `已连接至租户 ${tenantId}（${email}），具备欧洲供应链放行与三单复核权限。`
                          : `Connected to tenant ${tenantId} as ${email} with European release privileges.`
                      }
                    />
                    <div className="flex flex-wrap gap-2">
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
                      <FriButton
                        size="sm"
                        variant="transparent"
                        onClick={() => setSection("regional")}
                      >
                        {isZh ? "前往区域格式设置" : "Configure Regional Formats"}
                      </FriButton>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSignIn} className="space-y-4" noValidate>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <FriTextField
                        id="fri-tenant"
                        label={isZh ? "ERP 租户标识 (Tenant ID)" : "ERP Tenant ID"}
                        required
                        value={tenantId}
                        onChange={(e) => setTenantId(e.target.value)}
                        error={tenantError}
                        hint={isZh ? "例如 NORDWERK-EU-PROD" : "e.g. NORDWERK-EU-PROD"}
                      />
                      <FriTextField
                        id="fri-email"
                        label={isZh ? "企业统一身份邮箱" : "Corporate SSO Email"}
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        error={emailError}
                        hint={
                          isZh
                            ? "使用 @nordwerk.example 域邮箱"
                            : "Use your @nordwerk.example address"
                        }
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <FriButton type="submit" variant="emphasized">
                        <FriIcon icon={CheckCircle2} size="xs" />
                        <span>{isZh ? "验证并连接租户" : "Verify & Connect SSO"}</span>
                      </FriButton>
                      <FriButton
                        type="button"
                        variant="default"
                        onClick={() => {
                          setTenantId("NW");
                          setEmail("invalid-email");
                          setSubmitted(true);
                        }}
                      >
                        {isZh ? "测试校验报错" : "Test Validation"}
                      </FriButton>
                      <FriButton
                        type="button"
                        variant="transparent"
                        onClick={() => {
                          setTenantId("NORDWERK-EU-PROD");
                          setEmail("katrin.weber@nordwerk.example");
                          setSubmitted(false);
                        }}
                      >
                        {isZh ? "恢复示例" : "Restore"}
                      </FriButton>
                    </div>
                  </form>
                )}
              </div>
            ) : null}

            {section === "regional" ? (
              <div className="fri-card fri-sheet-enter space-y-5 p-5">
                <div className="flex items-center gap-2">
                  <FriIcon icon={Globe} size="md" />
                  <h2
                    style={{ fontFamily: "var(--fri-font-display)" }}
                    className="text-base font-bold"
                  >
                    {isZh ? "货币、数字千分位与日期格式" : "Currency, Number & Date Formats"}
                  </h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="space-y-2">
                    <span className="block text-xs font-bold">
                      {isZh ? "报表本位币" : "Currency"}
                    </span>
                    <div className="flex gap-1.5">
                      {(["EUR", "CHF", "GBP"] as const).map((cur) => {
                        const active = currency === cur;
                        return (
                          <button
                            key={cur}
                            type="button"
                            onClick={() => setCurrency(cur)}
                            style={{
                              backgroundColor: active ? "var(--fri-blue)" : "var(--fri-bg)",
                              color: active ? "var(--fri-ink-on-blue)" : "var(--fri-ink)",
                              borderColor: active ? "var(--fri-blue)" : "var(--fri-border)",
                              borderRadius: "var(--fri-radius-control)",
                            }}
                            className="fri-focus flex-1 border py-1.5 font-mono text-xs font-bold"
                          >
                            {cur}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-bold">
                      {isZh ? "数字千分位" : "Number Grouping"}
                    </span>
                    <div className="flex gap-1.5">
                      {(
                        [
                          { id: "eu", label: "1.234,56" },
                          { id: "us", label: "1,234.56" },
                        ] as const
                      ).map((opt) => {
                        const active = numStyle === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setNumStyle(opt.id)}
                            style={{
                              backgroundColor: active ? "var(--fri-blue)" : "var(--fri-bg)",
                              color: active ? "var(--fri-ink-on-blue)" : "var(--fri-ink)",
                              borderColor: active ? "var(--fri-blue)" : "var(--fri-border)",
                              borderRadius: "var(--fri-radius-control)",
                            }}
                            className="fri-focus flex-1 border py-1.5 font-mono text-xs font-bold"
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="block text-xs font-bold">
                      {isZh ? "日期格式" : "Date Format"}
                    </span>
                    <div className="flex gap-1.5">
                      {(
                        [
                          { id: "iso", label: "YYYY-MM-DD" },
                          { id: "eu", label: "DD.MM.YYYY" },
                        ] as const
                      ).map((opt) => {
                        const active = dateStyle === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setDateStyle(opt.id)}
                            style={{
                              backgroundColor: active ? "var(--fri-blue)" : "var(--fri-bg)",
                              color: active ? "var(--fri-ink-on-blue)" : "var(--fri-ink)",
                              borderColor: active ? "var(--fri-blue)" : "var(--fri-border)",
                              borderRadius: "var(--fri-radius-control)",
                            }}
                            className="fri-focus flex-1 border py-1.5 font-mono text-[11px] font-bold"
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Live Preview Card */}
                <div
                  style={{
                    backgroundColor: "var(--fri-bg)",
                    borderColor: "var(--fri-border)",
                    borderRadius: "var(--fri-radius-control)",
                  }}
                  className="space-y-2 border p-4"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold">
                      {isZh ? "实时账单渲染预览" : "Live Ledger Format Preview"}
                    </span>
                    <FriObjectStatus tone="info" showIcon={false}>
                      PO-2026-88410
                    </FriObjectStatus>
                  </div>
                  <div className="grid gap-3 pt-1 sm:grid-cols-3">
                    <div>
                      <div style={{ color: "var(--fri-ink-muted)" }} className="text-[11px]">
                        {isZh ? "合同净额" : "Contract Net"}
                      </div>
                      <div className="fri-tabular font-mono text-base font-extrabold">
                        {previewAmount}
                      </div>
                    </div>
                    <div>
                      <div style={{ color: "var(--fri-ink-muted)" }} className="text-[11px]">
                        {isZh ? "交货日期" : "Delivery Date"}
                      </div>
                      <div className="fri-tabular font-mono text-base font-extrabold">
                        {previewDate}
                      </div>
                    </div>
                    <div>
                      <div style={{ color: "var(--fri-ink-muted)" }} className="text-[11px]">
                        {isZh ? "入库数量" : "Receipt Qty"}
                      </div>
                      <div className="fri-tabular font-mono text-base font-extrabold">
                        {previewQty}
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ borderColor: "var(--fri-border-subtle)" }} className="border-t pt-2">
                  <FriSwitch
                    checked={digestEmail}
                    onChange={setDigestEmail}
                    label={
                      isZh ? "每日 07:30 CET 发送库存异常摘要" : "Daily 07:30 CET Exception Digest"
                    }
                    hint={
                      isZh
                        ? "按上述本地化货币与日期格式汇总欧洲四厂安全库存与阻断发票。"
                        : "Uses your selected currency and date format for daily plant alerts."
                    }
                  />
                </div>

                <div className="flex justify-end">
                  <FriButton
                    size="sm"
                    variant="emphasized"
                    onClick={() =>
                      setBanner({
                        tone: "positive",
                        text: isZh
                          ? `已保存区域格式：${currency} · ${previewAmount} · ${previewDate}。`
                          : `Saved regional formats: ${currency} · ${previewAmount} · ${previewDate}.`,
                      })
                    }
                  >
                    {isZh ? "保存区域偏好" : "Save Regional Preferences"}
                  </FriButton>
                </div>
              </div>
            ) : null}

            {section === "delegation" ? (
              <div className="fri-card fri-sheet-enter space-y-5 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2">
                    <FriIcon icon={UserCheck} size="md" />
                    <h2
                      style={{ fontFamily: "var(--fri-font-display)" }}
                      className="text-base font-bold"
                    >
                      {isZh
                        ? "采购审批代理与授权额度"
                        : "Procurement Delegation & Approval Ceiling"}
                    </h2>
                  </span>
                  <FriObjectStatus tone={delegateActive ? "positive" : "neutral"} showIcon={false}>
                    {delegateActive
                      ? isZh
                        ? "代理生效中"
                        : "Active"
                      : isZh
                        ? "已停用"
                        : "Inactive"}
                  </FriObjectStatus>
                </div>

                <div style={{ borderColor: "var(--fri-border-subtle)" }} className="divide-y">
                  <FriSwitch
                    checked={delegateActive}
                    onChange={setDelegateActive}
                    label={isZh ? "启用自动审批代理人路由" : "Enable Automatic Approval Deputy"}
                    hint={
                      isZh
                        ? "在外出或休假期间将额度内的采购订单自动转交至指定副采购主管。"
                        : "Routes purchase orders below ceiling automatically to your chosen deputy."
                    }
                  />
                  <FriSwitch
                    checked={autoFallback}
                    onChange={setAutoFallback}
                    label={
                      isZh ? "超过 24 小时未响应自动升级" : "Auto-Escalate After 24h Inactivity"
                    }
                    hint={
                      isZh
                        ? "确保关键总装厂物料不因单点审批延迟触发停线风险。"
                        : "Prevents assembly-line stops by escalating overdue critical POs."
                    }
                  />
                </div>

                <div className="space-y-2.5">
                  <span className="block text-xs font-bold">
                    {isZh ? "选择授权代理人" : "Select Authorized Deputy"}
                  </span>
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {DEPUTIES.map((dep) => {
                      const selected = deputyId === dep.id;
                      return (
                        <button
                          key={dep.id}
                          type="button"
                          onClick={() => setDeputyId(dep.id)}
                          style={{
                            backgroundColor: selected
                              ? "var(--fri-surface-selected)"
                              : "var(--fri-bg)",
                            borderColor: selected ? "var(--fri-blue)" : "var(--fri-border-subtle)",
                            borderRadius: "var(--fri-radius-control)",
                          }}
                          className="fri-focus border p-3 text-left text-xs transition-colors"
                        >
                          <div className="font-bold">{dep.name}</div>
                          <div
                            style={{ color: "var(--fri-ink-muted)" }}
                            className="mt-0.5 text-[11px]"
                          >
                            {isZh ? dep.role.zh : dep.role.en}
                          </div>
                          <div
                            style={{ color: "var(--fri-blue-ink)" }}
                            className="mt-1.5 font-mono text-[10px] font-bold"
                          >
                            {dep.plant}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="block text-xs font-bold">
                    {isZh ? "单笔代理放行上限" : "Single-PO Approval Ceiling"}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[50000, 150000, 250000].map((amt) => {
                      const active = ceilingEur === amt;
                      return (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => setCeilingEur(amt)}
                          style={{
                            backgroundColor: active ? "var(--fri-blue)" : "var(--fri-bg)",
                            color: active ? "var(--fri-ink-on-blue)" : "var(--fri-ink)",
                            borderColor: active ? "var(--fri-blue)" : "var(--fri-border)",
                            borderRadius: "var(--fri-radius-control)",
                          }}
                          className="fri-focus fri-tabular border px-3 py-1.5 font-mono text-xs font-bold"
                        >
                          €{amt.toLocaleString("en-US")}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-end">
                  <FriButton
                    size="sm"
                    variant="emphasized"
                    onClick={() =>
                      setBanner({
                        tone: "positive",
                        text: isZh
                          ? `已更新审批代理策略：${activeDeputy.name}（上限 €${ceilingEur.toLocaleString("en-US")}）。`
                          : `Delegation policy saved: ${activeDeputy.name} up to €${ceilingEur.toLocaleString("en-US")}.`,
                      })
                    }
                  >
                    {isZh ? "保存代理策略" : "Save Delegation Policy"}
                  </FriButton>
                </div>
              </div>
            ) : null}

            {section === "audit" ? (
              <div className="fri-card fri-sheet-enter overflow-hidden">
                <div
                  style={{ borderColor: "var(--fri-border-subtle)" }}
                  className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5"
                >
                  <span className="inline-flex items-center gap-2 text-sm font-bold">
                    <FriIcon icon={ShieldCheck} size="sm" />
                    <span style={{ fontFamily: "var(--fri-font-display)" }}>
                      {isZh ? "合规与权限变更审计日志" : "Compliance & Permission Audit Log"}
                    </span>
                  </span>
                  <FriButton
                    size="sm"
                    variant="default"
                    onClick={() =>
                      setBanner({
                        tone: "info",
                        text: isZh
                          ? `已导出 ${filteredAudit.length} 条 ISO-27001 审计记录至 CSV。`
                          : `Exported ${filteredAudit.length} ISO-27001 audit log records as CSV.`,
                      })
                    }
                  >
                    <FriIcon icon={Download} size="xs" />
                    <span>{isZh ? "导出 CSV" : "Export CSV"}</span>
                  </FriButton>
                </div>

                <div
                  style={{ borderColor: "var(--fri-border-subtle)" }}
                  className="flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3"
                >
                  <div className="flex flex-wrap gap-1.5">
                    {(["ALL", "DE-MUC-04", "NL-RTM-02", "PL-WRO-01", "EU-1000"] as const).map(
                      (pl) => {
                        const active = auditPlant === pl;
                        return (
                          <button
                            key={pl}
                            type="button"
                            onClick={() => setAuditPlant(pl)}
                            style={{
                              backgroundColor: active ? "var(--fri-blue)" : "var(--fri-bg)",
                              color: active ? "var(--fri-ink-on-blue)" : "var(--fri-ink-secondary)",
                              borderColor: active ? "var(--fri-blue)" : "var(--fri-border)",
                              borderRadius: "var(--fri-radius-control)",
                            }}
                            className="fri-focus border px-2 py-1 font-mono text-[11px] font-semibold"
                          >
                            {pl === "ALL" ? (isZh ? "全部范围" : "All") : pl}
                          </button>
                        );
                      }
                    )}
                  </div>

                  <div className="relative w-full sm:w-56">
                    <span
                      style={{ color: "var(--fri-ink-muted)" }}
                      className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2"
                    >
                      <FriIcon icon={Search} size="xs" />
                    </span>
                    <input
                      type="search"
                      value={auditQuery}
                      onChange={(e) => setAuditQuery(e.target.value)}
                      placeholder={isZh ? "检索操作人或事件..." : "Filter actor or event..."}
                      className="fri-input w-full py-1 pr-3 pl-8 text-xs"
                    />
                  </div>
                </div>

                {filteredAudit.length === 0 ? (
                  <div className="flex flex-col items-center gap-2 p-8 text-center">
                    <p className="text-sm font-bold">
                      {isZh ? "未找到匹配的审计日志" : "No matching audit records"}
                    </p>
                    <FriButton
                      size="sm"
                      variant="default"
                      onClick={() => {
                        setAuditPlant("ALL");
                        setAuditQuery("");
                      }}
                    >
                      {isZh ? "重置筛选" : "Reset Filter"}
                    </FriButton>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                      <thead>
                        <tr
                          style={{
                            backgroundColor: "var(--fri-surface-alt)",
                            borderBottom: "1px solid var(--fri-border)",
                            color: "var(--fri-ink-muted)",
                          }}
                        >
                          <th className="px-4 py-2.5 font-bold">
                            {isZh ? "时间 (CET)" : "Timestamp"}
                          </th>
                          <th className="px-4 py-2.5 font-bold">{isZh ? "事件" : "Event"}</th>
                          <th className="px-4 py-2.5 font-bold">{isZh ? "范围" : "Scope"}</th>
                          <th className="px-4 py-2.5 font-bold">{isZh ? "执行人" : "Actor"}</th>
                          <th className="px-4 py-2.5 font-bold">{isZh ? "状态" : "Result"}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredAudit.map((entry) => (
                          <tr
                            key={entry.id}
                            style={{ borderBottom: "1px solid var(--fri-border-subtle)" }}
                            className="fri-row-interactive"
                          >
                            <td className="fri-tabular px-4 py-2.5 font-mono">{entry.date}</td>
                            <td className="px-4 py-2.5 font-semibold">
                              {isZh ? entry.action.zh : entry.action.en}
                            </td>
                            <td
                              style={{ color: "var(--fri-ink-muted)" }}
                              className="px-4 py-2.5 font-mono"
                            >
                              {entry.plant}
                            </td>
                            <td className="px-4 py-2.5">{entry.actor}</td>
                            <td className="px-4 py-2.5">
                              <FriObjectStatus tone={entry.tone} showIcon={false}>
                                {entry.status}
                              </FriObjectStatus>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            ) : null}
          </section>
        </div>
      </main>
    </div>
  );
}
