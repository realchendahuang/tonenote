import {
  CreditCard,
  Download,
  FileText,
  Filter,
  LayoutGrid,
  RotateCcw,
  Search,
  Settings,
  Users,
} from "lucide-react";
import * as React from "react";
import {
  RadixAlert,
  RadixBadge,
  RadixButton,
  RadixCard,
  RadixKbd,
  ScaleFrameMark,
  type RadixTone,
} from "../primitives";

type AccountStatus = "all" | "active" | "trial" | "past-due";
type NavTab = "customers" | "invoices" | "team" | "settings";

interface CustomerRecord {
  id: string;
  company: string;
  contact: string;
  plan: "Enterprise" | "Pro Team" | "Starter";
  seats: number;
  mrr: string;
  status: Exclude<AccountStatus, "all">;
  region: string;
  lastInvoice: string;
  notes: { zh: string; en: string };
}

const CUSTOMERS: CustomerRecord[] = [
  {
    id: "CUS-4810",
    company: "Northstar Logistics",
    contact: "elena@northstar.io",
    plan: "Enterprise",
    seats: 64,
    mrr: "$3,200",
    status: "active",
    region: "eu-central",
    lastInvoice: "2026-11-01 · Paid",
    notes: {
      zh: "已启用 SAML SSO 与欧盟数据驻留集群，年付合同自动续约。",
      en: "SAML SSO and EU data residency enabled; annual contract set to auto-renew.",
    },
  },
  {
    id: "CUS-4809",
    company: "Lumen Robotics",
    contact: "kenji@lumenbot.dev",
    plan: "Pro Team",
    seats: 18,
    mrr: "$882",
    status: "active",
    region: "ap-northeast",
    lastInvoice: "2026-11-04 · Paid",
    notes: {
      zh: "近 30 天新增 6 个研发座席，高频使用 Webhook 计量接口。",
      en: "Added 6 engineering seats in the last 30 days; heavy webhook metering usage.",
    },
  },
  {
    id: "CUS-4804",
    company: "Alder BioLabs",
    contact: "billing@alderbio.org",
    plan: "Enterprise",
    seats: 42,
    mrr: "$2,100",
    status: "past-due",
    region: "us-east",
    lastInvoice: "2026-10-28 · Retrying",
    notes: {
      zh: "企业信用卡到期导致自动扣款失败，已发送发票更新提醒。",
      en: "Corporate card expired on scheduled renewal; dunning invoice link sent.",
    },
  },
  {
    id: "CUS-4798",
    company: "Kestrel Studio",
    contact: "maya@kestrel.design",
    plan: "Pro Team",
    seats: 9,
    mrr: "$441",
    status: "trial",
    region: "us-west",
    lastInvoice: "Trial ends in 6d",
    notes: {
      zh: "14 天专业版试用中，正在评估团队审批流与自定义域名能力。",
      en: "Evaluating Pro Team approval workflows and custom domains during 14-day trial.",
    },
  },
  {
    id: "CUS-4791",
    company: "Cobalt Grid Energy",
    contact: "ops@cobaltgrid.eu",
    plan: "Enterprise",
    seats: 112,
    mrr: "$5,600",
    status: "active",
    region: "eu-west",
    lastInvoice: "2026-11-01 · Paid",
    notes: {
      zh: "核心战略客户，配备专属客户成功经理与 99.99% SLA 协议。",
      en: "Strategic account with dedicated TAM and 99.99% uptime SLA addendum.",
    },
  },
];

function statusTone(status: Exclude<AccountStatus, "all">): RadixTone {
  if (status === "active") return "success";
  if (status === "trial") return "indigo";
  return "danger";
}

export default function RadixThemesWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [navTab, setNavTab] = React.useState<NavTab>("customers");
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<AccountStatus>("all");
  const [selectedId, setSelectedId] = React.useState(CUSTOMERS[0].id);
  const [exported, setExported] = React.useState(false);

  const filtered = CUSTOMERS.filter((c) => {
    const okStatus = statusFilter === "all" || c.status === statusFilter;
    const q = search.trim().toLowerCase();
    const okQ =
      q.length === 0 ||
      c.company.toLowerCase().includes(q) ||
      c.contact.toLowerCase().includes(q) ||
      c.id.toLowerCase().includes(q) ||
      c.plan.toLowerCase().includes(q);
    return okStatus && okQ;
  });

  const active = filtered.find((c) => c.id === selectedId) ?? filtered[0] ?? null;

  const navItems: { id: NavTab; icon: typeof Users; zh: string; en: string }[] = [
    { id: "customers", icon: Users, zh: "客户账户", en: "Customers" },
    { id: "invoices", icon: CreditCard, zh: "订阅账单", en: "Billing" },
    { id: "team", icon: LayoutGrid, zh: "产品目录", en: "Products" },
    { id: "settings", icon: Settings, zh: "工作区设置", en: "Settings" },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--rdx-bg-canvas)",
        backgroundImage: "var(--rdx-glass-glow)",
        color: "var(--rdx-ink)",
        fontFamily: "var(--rdx-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <div className="mx-auto flex max-w-7xl flex-col lg:min-h-[680px] lg:flex-row">
        {/* Crisp Translucent Left Sidebar */}
        <aside
          style={{
            borderColor: "var(--rdx-border)",
          }}
          className="rdx-glass flex shrink-0 flex-col justify-between border-b p-4 lg:w-56 lg:border-r lg:border-b-0"
        >
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ScaleFrameMark className="h-6 w-6" />
                <span className="text-sm font-semibold tracking-[-0.02em]">ScaleFrame</span>
              </div>
              <RadixKbd>⌘K</RadixKbd>
            </div>

            <nav aria-label="Workspace" className="flex gap-1 overflow-x-auto lg:flex-col">
              {navItems.map((item) => {
                const Icon = item.icon;
                const sel = navTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setNavTab(item.id)}
                    style={{
                      backgroundColor: sel ? "var(--rdx-primary-soft)" : "transparent",
                      color: sel ? "var(--rdx-primary-ink)" : "var(--rdx-ink-secondary)",
                      borderRadius: "var(--rdx-radius-3)",
                    }}
                    className="rdx-ctrl rdx-focus flex shrink-0 cursor-pointer items-center gap-2 px-2.5 py-1.5 text-left text-xs font-medium whitespace-nowrap"
                  >
                    <Icon size={14} />
                    <span>{isZh ? item.zh : item.en}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div
            style={{
              backgroundColor: "var(--rdx-bg-subtle)",
              borderColor: "var(--rdx-border)",
              borderRadius: "var(--rdx-radius-3)",
            }}
            className="mt-4 hidden space-y-1 border p-3 lg:block"
          >
            <div style={{ color: "var(--rdx-ink-muted)" }} className="text-[10.5px]">
              {isZh ? "月度经常性收入 (MRR)" : "Monthly Recurring Revenue"}
            </div>
            <div
              style={{ fontFamily: "var(--rdx-font-mono)" }}
              className="rdx-tabular text-base font-bold"
            >
              $12,223
            </div>
            <RadixBadge variant="soft" tone="success">
              +14.2% MoM
            </RadixBadge>
          </div>
        </aside>

        {/* Main Workspace Stage */}
        <div className="min-w-0 flex-1 space-y-5 p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-lg font-bold tracking-[-0.025em] sm:text-xl">
                {isZh ? "客户订阅与席位台账" : "Customer Subscriptions & Seats"}
              </h1>
              <p style={{ color: "var(--rdx-ink-muted)" }} className="text-xs">
                {isZh
                  ? "按账户状态、套餐或邮箱筛选，点击任意行查看账单详情与操作记录。"
                  : "Filter accounts by billing status or plan; select any row to inspect invoices and seat usage."}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <RadixButton
                variant="outline"
                size="sm"
                onClick={() => {
                  setExported(true);
                  window.setTimeout(() => setExported(false), 1600);
                }}
              >
                <Download size={13} />
                <span>
                  {exported ? (isZh ? "已导出 CSV" : "Exported CSV") : isZh ? "导出报表" : "Export"}
                </span>
              </RadixButton>
            </div>
          </div>

          {/* Search & Status Filter Controls */}
          <RadixCard variant="surface">
            <div className="flex flex-col gap-3 p-3.5 md:flex-row md:items-center md:justify-between">
              <div
                style={{
                  backgroundColor: "var(--rdx-bg-surface)",
                  borderColor: "var(--rdx-border-strong)",
                  borderRadius: "var(--rdx-radius-3)",
                }}
                className="rdx-focus flex h-8 flex-1 items-center gap-2 border px-2.5 md:max-w-xs"
              >
                <Search size={13} style={{ color: "var(--rdx-ink-muted)" }} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={isZh ? "搜索公司、邮箱或编号…" : "Search company, email, or ID…"}
                  aria-label={isZh ? "搜索客户" : "Search customers"}
                  className="w-full min-w-0 bg-transparent text-xs outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <Filter size={13} style={{ color: "var(--rdx-ink-muted)" }} />
                {(
                  [
                    { id: "all", zh: "全部", en: "All" },
                    { id: "active", zh: "正常续费", en: "Active" },
                    { id: "trial", zh: "试用中", en: "Trial" },
                    { id: "past-due", zh: "待补缴", en: "Past due" },
                  ] as const
                ).map((tab) => {
                  const sel = statusFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setStatusFilter(tab.id)}
                      style={{
                        backgroundColor: sel ? "var(--rdx-primary-soft)" : "var(--rdx-bg-subtle)",
                        color: sel ? "var(--rdx-primary-ink)" : "var(--rdx-ink-secondary)",
                        borderColor: sel ? "var(--rdx-primary-border)" : "transparent",
                        borderRadius: "var(--rdx-radius-3)",
                      }}
                      className="rdx-ctrl rdx-focus cursor-pointer border px-2.5 py-1 text-xs font-medium"
                    >
                      {isZh ? tab.zh : tab.en}
                    </button>
                  );
                })}
              </div>
            </div>
          </RadixCard>

          {/* Table + Right Translucent Account Drawer */}
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
            <RadixCard
              variant="classic"
              title={isZh ? "订阅账户列表" : "Accounts"}
              action={
                <RadixBadge variant="soft" tone="iris">
                  {filtered.length} / {CUSTOMERS.length}
                </RadixBadge>
              }
              className="xl:col-span-8"
            >
              {filtered.length === 0 ? (
                <div className="space-y-3 p-5">
                  <RadixAlert
                    tone="warning"
                    title={isZh ? "没有匹配的账户记录" : "No matching accounts"}
                  >
                    {isZh
                      ? "请尝试清空搜索词或切换回全部状态。"
                      : "Clear your search query or switch back to all billing statuses."}
                  </RadixAlert>
                  <RadixButton
                    variant="soft"
                    size="sm"
                    onClick={() => {
                      setSearch("");
                      setStatusFilter("all");
                    }}
                  >
                    <RotateCcw size={13} />
                    <span>{isZh ? "重置条件" : "Clear filters"}</span>
                  </RadixButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--rdx-bg-subtle)",
                          borderColor: "var(--rdx-border)",
                          color: "var(--rdx-ink-muted)",
                        }}
                        className="border-b text-[11px] font-semibold"
                      >
                        <th className="px-4 py-2.5">{isZh ? "客户" : "Customer"}</th>
                        <th className="px-4 py-2.5">{isZh ? "套餐" : "Plan"}</th>
                        <th className="px-4 py-2.5">{isZh ? "状态" : "Status"}</th>
                        <th className="px-4 py-2.5 text-right">{isZh ? "席位" : "Seats"}</th>
                        <th className="px-4 py-2.5 text-right">MRR</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((row) => {
                        const sel = active?.id === row.id;
                        return (
                          <tr
                            key={row.id}
                            onClick={() => setSelectedId(row.id)}
                            style={{
                              backgroundColor: sel ? "var(--rdx-primary-soft)" : "transparent",
                              borderColor: "var(--rdx-border)",
                            }}
                            className="rdx-ctrl cursor-pointer border-b last:border-b-0"
                          >
                            <td className="px-4 py-3 whitespace-nowrap">
                              <div className="font-semibold">{row.company}</div>
                              <div
                                style={{ color: "var(--rdx-ink-muted)" }}
                                className="text-[11px]"
                              >
                                {row.contact}
                              </div>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <RadixBadge variant="surface" tone="neutral">
                                {row.plan}
                              </RadixBadge>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <RadixBadge variant="soft" tone={statusTone(row.status)} dot>
                                {row.status}
                              </RadixBadge>
                            </td>
                            <td
                              style={{ fontFamily: "var(--rdx-font-mono)" }}
                              className="rdx-tabular px-4 py-3 text-right whitespace-nowrap"
                            >
                              {row.seats}
                            </td>
                            <td
                              style={{ fontFamily: "var(--rdx-font-mono)" }}
                              className="rdx-tabular px-4 py-3 text-right font-semibold whitespace-nowrap"
                            >
                              {row.mrr}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </RadixCard>

            <RadixCard
              variant="surface"
              title={active ? active.company : isZh ? "账户详情" : "Account Details"}
              subtitle={active ? `${active.id} · ${active.region}` : undefined}
              action={
                active ? (
                  <RadixBadge variant="soft" tone={statusTone(active.status)} dot>
                    {active.status}
                  </RadixBadge>
                ) : undefined
              }
              className="xl:col-span-4"
            >
              {active ? (
                <div className="space-y-4 p-4">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div
                      style={{
                        backgroundColor: "var(--rdx-bg-subtle)",
                        borderRadius: "var(--rdx-radius-3)",
                      }}
                      className="p-3"
                    >
                      <div style={{ color: "var(--rdx-ink-muted)" }} className="text-[11px]">
                        {isZh ? "当前月费" : "Monthly MRR"}
                      </div>
                      <div
                        style={{ fontFamily: "var(--rdx-font-mono)" }}
                        className="rdx-tabular mt-0.5 text-base font-bold"
                      >
                        {active.mrr}
                      </div>
                    </div>
                    <div
                      style={{
                        backgroundColor: "var(--rdx-bg-subtle)",
                        borderRadius: "var(--rdx-radius-3)",
                      }}
                      className="p-3"
                    >
                      <div style={{ color: "var(--rdx-ink-muted)" }} className="text-[11px]">
                        {isZh ? "活跃席位" : "Active Seats"}
                      </div>
                      <div
                        style={{ fontFamily: "var(--rdx-font-mono)" }}
                        className="rdx-tabular mt-0.5 text-base font-bold"
                      >
                        {active.seats}
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: "var(--rdx-bg-subtle)",
                      borderColor: "var(--rdx-border)",
                      borderRadius: "var(--rdx-radius-3)",
                    }}
                    className="space-y-1 border p-3 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span style={{ color: "var(--rdx-ink-muted)" }}>
                        {isZh ? "最近发票" : "Latest Invoice"}
                      </span>
                      <span
                        style={{ fontFamily: "var(--rdx-font-mono)" }}
                        className="font-semibold"
                      >
                        {active.lastInvoice}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span style={{ color: "var(--rdx-ink-muted)" }}>
                        {isZh ? "联系人" : "Primary Contact"}
                      </span>
                      <span className="truncate font-medium">{active.contact}</span>
                    </div>
                  </div>

                  <RadixAlert
                    tone={active.status === "past-due" ? "danger" : "iris"}
                    title={isZh ? "账户备注" : "Account Notes"}
                  >
                    {active.notes[locale]}
                  </RadixAlert>

                  <div className="flex items-center gap-2">
                    <RadixButton variant="classic" size="sm" className="flex-1">
                      <FileText size={13} />
                      <span>{isZh ? "打开账单明细" : "Open Invoices"}</span>
                    </RadixButton>
                  </div>
                </div>
              ) : null}
            </RadixCard>
          </div>
        </div>
      </div>
    </div>
  );
}
