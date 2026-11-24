import {
  Activity,
  Bell,
  Bot,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  CreditCard,
  FileCheck2,
  FolderKanban,
  Globe,
  KeyRound,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Search,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";
import * as React from "react";
import {
  getSemiSkinClass,
  OrbitMark,
  SEMI_SKINS,
  SemiButton,
  SemiCard,
  SemiIcon,
  type SemiSkinId,
  SemiSkinSwitcher,
  SemiTag,
} from "../primitives";

type NavKey = "overview" | "approvals" | "tenants" | "copilot" | "audit";
type TrendCategory = "all" | "finance" | "iam" | "billing";

interface UrgentItem {
  id: string;
  title: { zh: string; en: string };
  tenant: string;
  category: Exclude<TrendCategory, "all">;
  sla: { zh: string; en: string };
  owner: string;
  state: "pending" | "approved" | "escalated";
}

interface BusinessApp {
  id: string;
  name: { zh: string; en: string };
  dept: { zh: string; en: string };
  skin: SemiSkinId;
  sla: string;
  activeUsers: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
}

const INITIAL_QUEUE: UrgentItem[] = [
  {
    id: "REQ-4082",
    title: { zh: "亚太区结算集群 RBAC 策略扩容", en: "APAC Settlement RBAC Policy Expansion" },
    tenant: "orbit-apac-fin",
    category: "iam",
    sla: { zh: "剩余 18m", en: "18m left" },
    owner: "Chen Ming",
    state: "pending",
  },
  {
    id: "REQ-4079",
    title: { zh: "华东供应链跨区清分通道切换", en: "East-China Multi-Active Clearing Switch" },
    tenant: "orbit-supply-cn",
    category: "finance",
    sla: { zh: "剩余 42m", en: "42m left" },
    owner: "Su Qian",
    state: "pending",
  },
  {
    id: "REQ-4074",
    title: { zh: "欧洲大客户 50M 阶梯配额放行", en: "EMEA 50M Enterprise Quota Release" },
    tenant: "orbit-eu-west",
    category: "billing",
    sla: { zh: "剩余 1h 15m", en: "1h 15m left" },
    owner: "M. Lindholm",
    state: "pending",
  },
  {
    id: "REQ-4071",
    title: { zh: "新加坡跨境网关密钥自动轮换", en: "SG Cross-Border Gateway Key Rotation" },
    tenant: "orbit-sg-edge",
    category: "iam",
    sla: { zh: "剩余 2h 05m", en: "2h 05m left" },
    owner: "Wu Fan",
    state: "pending",
  },
];

const TREND_SERIES: Record<
  TrendCategory,
  { day: { zh: string; en: string }; total: number; autoPct: number; avgMin: number }[]
> = {
  all: [
    { day: { zh: "周一", en: "Mon" }, total: 6420, autoPct: 74, avgMin: 6.4 },
    { day: { zh: "周二", en: "Tue" }, total: 7180, autoPct: 76, avgMin: 6.1 },
    { day: { zh: "周三", en: "Wed" }, total: 6890, autoPct: 78, avgMin: 5.8 },
    { day: { zh: "周四", en: "Thu" }, total: 7640, autoPct: 80, avgMin: 5.5 },
    { day: { zh: "周五", en: "Fri" }, total: 8210, autoPct: 82, avgMin: 5.2 },
    { day: { zh: "周六", en: "Sat" }, total: 5490, autoPct: 86, avgMin: 4.7 },
    { day: { zh: "周日", en: "Sun" }, total: 7090, autoPct: 84, avgMin: 4.9 },
  ],
  finance: [
    { day: { zh: "周一", en: "Mon" }, total: 2210, autoPct: 71, avgMin: 7.2 },
    { day: { zh: "周二", en: "Tue" }, total: 2490, autoPct: 73, avgMin: 6.8 },
    { day: { zh: "周三", en: "Wed" }, total: 2380, autoPct: 75, avgMin: 6.5 },
    { day: { zh: "周四", en: "Thu" }, total: 2790, autoPct: 77, avgMin: 6.1 },
    { day: { zh: "周五", en: "Fri" }, total: 3120, autoPct: 79, avgMin: 5.9 },
    { day: { zh: "周六", en: "Sat" }, total: 1840, autoPct: 83, avgMin: 5.1 },
    { day: { zh: "周日", en: "Sun" }, total: 2420, autoPct: 81, avgMin: 5.4 },
  ],
  iam: [
    { day: { zh: "周一", en: "Mon" }, total: 2450, autoPct: 78, avgMin: 5.3 },
    { day: { zh: "周二", en: "Tue" }, total: 2720, autoPct: 81, avgMin: 5.0 },
    { day: { zh: "周三", en: "Wed" }, total: 2610, autoPct: 82, avgMin: 4.9 },
    { day: { zh: "周四", en: "Thu" }, total: 2890, autoPct: 84, avgMin: 4.6 },
    { day: { zh: "周五", en: "Fri" }, total: 3040, autoPct: 85, avgMin: 4.4 },
    { day: { zh: "周六", en: "Sat" }, total: 2110, autoPct: 89, avgMin: 3.9 },
    { day: { zh: "周日", en: "Sun" }, total: 2680, autoPct: 87, avgMin: 4.1 },
  ],
  billing: [
    { day: { zh: "周一", en: "Mon" }, total: 1760, autoPct: 73, avgMin: 6.7 },
    { day: { zh: "周二", en: "Tue" }, total: 1970, autoPct: 75, avgMin: 6.4 },
    { day: { zh: "周三", en: "Wed" }, total: 1900, autoPct: 77, avgMin: 6.1 },
    { day: { zh: "周四", en: "Thu" }, total: 1960, autoPct: 79, avgMin: 5.8 },
    { day: { zh: "周五", en: "Fri" }, total: 2050, autoPct: 81, avgMin: 5.5 },
    { day: { zh: "周六", en: "Sat" }, total: 1540, autoPct: 84, avgMin: 5.0 },
    { day: { zh: "周日", en: "Sun" }, total: 1990, autoPct: 83, avgMin: 5.2 },
  ],
};

const BUSINESS_APPS: BusinessApp[] = [
  {
    id: "app-fin",
    name: { zh: "全球资金清分中心", en: "Global Treasury Hub" },
    dept: { zh: "财务中台", en: "Finance Ops" },
    skin: "default",
    sla: "99.98%",
    activeUsers: "412",
    icon: CreditCard,
  },
  {
    id: "app-collab",
    name: { zh: "跨区知识与流程协作", en: "Workspace & Docs" },
    dept: { zh: "协同效率", en: "Collaboration" },
    skin: "teal",
    sla: "99.95%",
    activeUsers: "1,280",
    icon: FolderKanban,
  },
  {
    id: "app-ai",
    name: { zh: "智能运营模型工作室", en: "AI Ops Studio" },
    dept: { zh: "智能研发", en: "AI Platform" },
    skin: "indigo",
    sla: "99.92%",
    activeUsers: "326",
    icon: Bot,
  },
  {
    id: "app-iam",
    name: { zh: "零信任身份目录", en: "Zero-Trust IAM" },
    dept: { zh: "安全合规", en: "Security" },
    skin: "default",
    sla: "99.99%",
    activeUsers: "640",
    icon: KeyRound,
  },
  {
    id: "app-supply",
    name: { zh: "供应链履约调度台", en: "Fulfillment Mesh" },
    dept: { zh: "供应链", en: "Supply Chain" },
    skin: "teal",
    sla: "99.94%",
    activeUsers: "518",
    icon: Globe,
  },
  {
    id: "app-audit",
    name: { zh: "多租户审计追踪库", en: "Audit Trail Vault" },
    dept: { zh: "风险内控", en: "Risk Control" },
    skin: "indigo",
    sla: "99.97%",
    activeUsers: "194",
    icon: ShieldCheck,
  },
];

export default function SemiLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [skin, setSkin] = React.useState<SemiSkinId>("default");
  const [navCollapsed, setNavCollapsed] = React.useState(false);
  const [activeNav, setActiveNav] = React.useState<NavKey>("overview");
  const [bannerOpen, setBannerOpen] = React.useState(true);
  const [notifOpen, setNotifOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  const [trendCategory, setTrendCategory] = React.useState<TrendCategory>("all");
  const [selectedDayIdx, setSelectedDayIdx] = React.useState(4);
  const [queue, setQueue] = React.useState<UrgentItem[]>(INITIAL_QUEUE);
  const [composerOpen, setComposerOpen] = React.useState(false);
  const [newTitle, setNewTitle] = React.useState("");
  const [newTenant, setNewTenant] = React.useState("orbit-apac-fin");
  const [toastMsg, setToastMsg] = React.useState<string | null>(null);

  const activeSkin = SEMI_SKINS.find((s) => s.id === skin) ?? SEMI_SKINS[0];
  const series = TREND_SERIES[trendCategory];
  const maxTotal = Math.max(...series.map((d) => d.total));
  const focusedDay = series[selectedDayIdx] ?? series[0];

  const notify = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const pendingCount = queue.filter((q) => q.state === "pending").length;
  const approvedCount = queue.filter((q) => q.state === "approved").length;

  const visibleQueue = queue.filter((item) => {
    const matchCategory = trendCategory === "all" || item.category === trendCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.id.toLowerCase().includes(q) ||
      item.tenant.toLowerCase().includes(q) ||
      item.title.zh.toLowerCase().includes(q) ||
      item.title.en.toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });

  const handleQueueDecision = (id: string, nextState: "approved" | "escalated") => {
    setQueue((prev) => prev.map((item) => (item.id === id ? { ...item, state: nextState } : item)));
    notify(
      nextState === "approved"
        ? isZh
          ? `已快速签核 ${id} 并同步至目标集群`
          : `Approved ${id} and synced to target cluster`
        : isZh
          ? `已将 ${id} 转交二级安全复核`
          : `Escalated ${id} to Tier-2 security review`
    );
  };

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const title = newTitle.trim();
    if (!title) return;
    const nextId = `REQ-${4083 + queue.length}`;
    setQueue((prev) => [
      {
        id: nextId,
        title: { zh: title, en: title },
        tenant: newTenant,
        category: trendCategory === "all" ? "finance" : trendCategory,
        sla: { zh: "剩余 30m", en: "30m left" },
        owner: isZh ? "当前操作员" : "Current Operator",
        state: "pending",
      },
      ...prev,
    ]);
    setNewTitle("");
    setComposerOpen(false);
    notify(isZh ? `已提交工单 ${nextId} 进入加急队列` : `Submitted ${nextId} to urgent queue`);
  };

  const navItems: {
    key: NavKey;
    label: { zh: string; en: string };
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
    badge?: string;
  }[] = [
    { key: "overview", label: { zh: "运营总览", en: "Overview" }, icon: LayoutDashboard },
    {
      key: "approvals",
      label: { zh: "加急签核", en: "Approvals" },
      icon: FileCheck2,
      badge: String(pendingCount),
    },
    { key: "tenants", label: { zh: "租户集群", en: "Tenants" }, icon: Building2 },
    { key: "copilot", label: { zh: "AI 运营助手", en: "AI Copilot" }, icon: Bot },
    { key: "audit", label: { zh: "合规审计", en: "Audit Log" }, icon: Activity },
  ];

  const kpis = [
    {
      id: "tenants",
      cat: "all" as TrendCategory,
      label: { zh: "在线企业租户", en: "Active Tenants" },
      value: "1,428",
      delta: "+14.2%",
      sub: { zh: "亚太 682 · 欧美 746", en: "APAC 682 · Global 746" },
      pct: 88,
      tone: "success" as const,
    },
    {
      id: "daily",
      cat: "finance" as TrendCategory,
      label: { zh: "周审批吞吐量", en: "Weekly Throughput" },
      value: (48920 + approvedCount).toLocaleString(),
      delta: "99.94% SLA",
      sub: { zh: "自动预审率 81.2%", en: "81.2% auto-cleared" },
      pct: 81,
      tone: "primary" as const,
    },
    {
      id: "pending",
      cat: "iam" as TrendCategory,
      label: { zh: "待签核加急单", en: "Urgent Pending" },
      value: String(pendingCount),
      delta: isZh ? "平均 5.2 分钟" : "5.2m avg",
      sub: { zh: `本会话已签核 ${approvedCount} 条`, en: `${approvedCount} cleared this session` },
      pct: Math.max(15, pendingCount * 22),
      tone: pendingCount > 2 ? ("warning" as const) : ("success" as const),
    },
    {
      id: "quota",
      cat: "billing" as TrendCategory,
      label: { zh: "计费网关健康度", en: "Metering Health" },
      value: "99.98%",
      delta: "14ms P95",
      sub: { zh: "18/18 区域节点正常", en: "18/18 regional nodes up" },
      pct: 96,
      tone: "purple" as const,
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--smi-bg-canvas)",
        color: "var(--smi-ink)",
        fontFamily: "var(--smi-font-sans)",
      }}
      className={`${getSemiSkinClass(skin)} flex min-h-full w-full overflow-x-hidden`}
    >
      {/* Left Collapsible Semi Navigation Rail */}
      <aside
        style={{
          backgroundColor: "var(--smi-bg-surface)",
          borderColor: "var(--smi-border)",
        }}
        className={`hidden shrink-0 flex-col justify-between border-r transition-all duration-200 md:flex ${
          navCollapsed ? "w-16" : "w-56"
        }`}
      >
        <div>
          <div
            style={{ borderColor: "var(--smi-border)" }}
            className="flex h-14 items-center justify-between border-b px-3.5"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <OrbitMark className="h-7 w-7" />
              {!navCollapsed && (
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold tracking-[-0.01em] text-[var(--smi-ink)]">
                    {isZh ? "星环企业中台" : "OrbitAdmin"}
                  </div>
                  <div className="truncate text-[10.5px] text-[var(--smi-ink-muted)]">
                    {isZh ? "多租户运营基座" : "Enterprise Ops"}
                  </div>
                </div>
              )}
            </div>
          </div>

          <nav aria-label="Console navigation" className="space-y-1 p-2.5">
            {navItems.map((item) => {
              const active = activeNav === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setActiveNav(item.key);
                    notify(
                      isZh
                        ? `已切换视图焦点至「${item.label.zh}」`
                        : `Switched view focus to ${item.label.en}`
                    );
                  }}
                  style={{
                    backgroundColor: active ? "var(--smi-primary-soft)" : "transparent",
                    color: active ? "var(--smi-primary)" : "var(--smi-ink-secondary)",
                    borderRadius: "var(--smi-radius-sm)",
                  }}
                  className="smi-ctrl flex w-full cursor-pointer items-center justify-between gap-2 px-2.5 py-2 text-left text-xs font-semibold hover:bg-[var(--smi-fill-0)]"
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <SemiIcon icon={item.icon} size="sm" />
                    {!navCollapsed && <span className="truncate">{item.label[locale]}</span>}
                  </span>
                  {!navCollapsed && item.badge && (
                    <span
                      style={{
                        backgroundColor: active ? "var(--smi-primary)" : "var(--smi-fill-1)",
                        color: active ? "var(--smi-ink-on-primary)" : "var(--smi-ink-secondary)",
                        borderRadius: "var(--smi-radius-xs)",
                      }}
                      className="smi-tabular px-1.5 py-0.5 text-[10px] font-bold"
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div style={{ borderColor: "var(--smi-border)" }} className="border-t p-2.5">
          <button
            type="button"
            onClick={() => setNavCollapsed((c) => !c)}
            style={{
              backgroundColor: "var(--smi-fill-0)",
              borderRadius: "var(--smi-radius-sm)",
            }}
            className="smi-ctrl flex w-full cursor-pointer items-center justify-center gap-2 px-2.5 py-2 text-xs font-medium text-[var(--smi-ink-secondary)] hover:bg-[var(--smi-fill-1)]"
          >
            <SemiIcon icon={navCollapsed ? PanelLeftOpen : PanelLeftClose} size="sm" />
            {!navCollapsed && <span>{isZh ? "收起导航" : "Collapse"}</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Enterprise Header */}
        <header
          style={{
            backgroundColor: "var(--smi-bg-surface)",
            borderColor: "var(--smi-border)",
          }}
          className="relative flex min-h-14 flex-wrap items-center justify-between gap-3 border-b px-4 py-2.5 sm:px-6"
        >
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <div className="flex items-center gap-2 md:hidden">
              <OrbitMark className="h-6 w-6" />
              <span className="text-sm font-bold">{isZh ? "星环中台" : "OrbitAdmin"}</span>
            </div>
            <div
              style={{
                backgroundColor: "var(--smi-fill-0)",
                borderColor: "var(--smi-border)",
                borderRadius: "var(--smi-radius-sm)",
              }}
              className="smi-input-focus flex w-full max-w-xs items-center gap-2 border px-2.5 py-1.5"
            >
              <SemiIcon icon={Search} size="xs" className="text-[var(--smi-ink-muted)]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isZh ? "搜索工单号、租户或变更内容…" : "Search REQ ID, tenant, or title…"
                }
                className="w-full min-w-0 bg-transparent text-xs text-[var(--smi-ink)] outline-none placeholder:text-[var(--smi-ink-muted)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="cursor-pointer text-[var(--smi-ink-muted)] hover:text-[var(--smi-ink)]"
                >
                  <SemiIcon icon={X} size="xs" />
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SemiSkinSwitcher skin={skin} onChange={setSkin} locale={locale} />
            <div className="relative">
              <SemiButton
                variant="tertiary"
                size="sm"
                onClick={() => setNotifOpen((o) => !o)}
                aria-label={isZh ? "通知提醒" : "Notifications"}
              >
                <SemiIcon icon={Bell} size="xs" />
                <span className="smi-tabular">{pendingCount}</span>
              </SemiButton>
              {notifOpen && (
                <div
                  style={{
                    backgroundColor: "var(--smi-bg-elevated)",
                    borderColor: "var(--smi-border-strong)",
                    borderRadius: "var(--smi-radius-md)",
                    boxShadow: "var(--smi-shadow-elevated)",
                  }}
                  className="smi-fade-up absolute top-10 right-0 z-20 w-72 border p-3"
                >
                  <div className="mb-2 flex items-center justify-between text-xs font-bold">
                    <span>{isZh ? "实时审批提醒" : "Live Approval Alerts"}</span>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      className="cursor-pointer text-[var(--smi-ink-muted)] hover:text-[var(--smi-ink)]"
                    >
                      <SemiIcon icon={X} size="xs" />
                    </button>
                  </div>
                  <div className="space-y-1.5 text-xs">
                    {queue.slice(0, 3).map((item) => (
                      <div
                        key={item.id}
                        style={{
                          backgroundColor: "var(--smi-fill-0)",
                          borderRadius: "var(--smi-radius-sm)",
                        }}
                        className="flex items-center justify-between gap-2 px-2.5 py-2"
                      >
                        <div className="min-w-0">
                          <div className="truncate font-semibold">{item.title[locale]}</div>
                          <div className="text-[11px] text-[var(--smi-ink-muted)]">
                            {item.id} · {item.sla[locale]}
                          </div>
                        </div>
                        <SemiTag tone={item.state === "approved" ? "success" : "warning"}>
                          {item.state === "approved"
                            ? isZh
                              ? "已签"
                              : "Done"
                            : isZh
                              ? "待办"
                              : "Due"}
                        </SemiTag>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <SemiButton variant="primary" size="sm" onClick={() => setComposerOpen((o) => !o)}>
              <SemiIcon icon={Plus} size="xs" />
              <span>{isZh ? "新建审批" : "New Request"}</span>
            </SemiButton>
          </div>
        </header>

        {/* Dismissible Semi Notice Banner */}
        {bannerOpen && (
          <div
            style={{
              backgroundColor: "var(--smi-primary-soft)",
              borderColor: "var(--smi-primary-border)",
            }}
            className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2 text-xs sm:px-6"
          >
            <div className="flex min-w-0 items-center gap-2">
              <SemiIcon icon={Clock} size="xs" className="text-[var(--smi-primary)]" />
              <span className="font-medium text-[var(--smi-ink)]">
                {isZh
                  ? "本月财务封账窗口将于今晚 22:00 (UTC+8) 开启，跨区结算与配额工单请提前完成复核。"
                  : "Monthly treasury freeze begins tonight at 22:00 UTC+8. Clear cross-region billing requests ahead of cutoff."}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setTrendCategory("finance");
                  notify(isZh ? "已筛选财务中台相关工单" : "Filtered queue to Finance Ops");
                }}
                className="cursor-pointer font-semibold text-[var(--smi-primary)] hover:underline"
              >
                {isZh ? "筛选财务单" : "Filter finance"}
              </button>
              <button
                type="button"
                onClick={() => setBannerOpen(false)}
                aria-label="Dismiss banner"
                className="cursor-pointer text-[var(--smi-ink-muted)] hover:text-[var(--smi-ink)]"
              >
                <SemiIcon icon={X} size="xs" />
              </button>
            </div>
          </div>
        )}

        {/* Live Action Feedback Toast */}
        {toastMsg && (
          <div
            role="status"
            style={{
              backgroundColor: "var(--smi-bg-elevated)",
              borderColor: "var(--smi-primary-border)",
              borderRadius: "var(--smi-radius-sm)",
              boxShadow: "var(--smi-shadow-elevated)",
            }}
            className="smi-fade-up mx-4 mt-4 flex items-center justify-between gap-2 border px-3.5 py-2 text-xs sm:mx-6"
          >
            <span className="inline-flex items-center gap-2 font-medium text-[var(--smi-ink)]">
              <SemiIcon icon={CheckCircle2} size="xs" className="text-[var(--smi-success)]" />
              <span>{toastMsg}</span>
            </span>
            <button
              type="button"
              onClick={() => setToastMsg(null)}
              className="cursor-pointer text-[var(--smi-ink-muted)] hover:text-[var(--smi-ink)]"
            >
              <SemiIcon icon={X} size="xs" />
            </button>
          </div>
        )}

        <main className="mx-auto w-full max-w-6xl space-y-5 px-4 py-5 sm:px-6">
          {/* Quick Inline Request Composer */}
          {composerOpen && (
            <SemiCard elevated className="smi-fade-up p-4">
              <form
                onSubmit={handleCreateRequest}
                className="grid gap-3 md:grid-cols-12 md:items-end"
              >
                <div className="space-y-1 md:col-span-6">
                  <label className="text-xs font-semibold text-[var(--smi-ink)]">
                    {isZh ? "审批变更标题" : "Change Request Title"}
                  </label>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder={
                      isZh
                        ? "例如：华南仓网关限流阈值扩容至 120K QPS"
                        : "e.g. Raise South-CN gateway burst limit to 120K QPS"
                    }
                    style={{
                      backgroundColor: "var(--smi-fill-0)",
                      borderColor: "var(--smi-border-strong)",
                      borderRadius: "var(--smi-radius-sm)",
                    }}
                    className="smi-input-focus w-full border px-3 py-1.5 text-xs outline-none"
                  />
                </div>
                <div className="space-y-1 md:col-span-3">
                  <label className="text-xs font-semibold text-[var(--smi-ink)]">
                    {isZh ? "目标租户域" : "Target Tenant"}
                  </label>
                  <select
                    value={newTenant}
                    onChange={(e) => setNewTenant(e.target.value)}
                    style={{
                      backgroundColor: "var(--smi-fill-0)",
                      borderColor: "var(--smi-border-strong)",
                      borderRadius: "var(--smi-radius-sm)",
                    }}
                    className="smi-input-focus w-full border px-2.5 py-1.5 text-xs outline-none"
                  >
                    <option value="orbit-apac-fin">orbit-apac-fin</option>
                    <option value="orbit-supply-cn">orbit-supply-cn</option>
                    <option value="orbit-eu-west">orbit-eu-west</option>
                    <option value="orbit-sg-edge">orbit-sg-edge</option>
                  </select>
                </div>
                <div className="flex items-center gap-2 md:col-span-3 md:justify-end">
                  <SemiButton variant="tertiary" size="sm" onClick={() => setComposerOpen(false)}>
                    {isZh ? "取消" : "Cancel"}
                  </SemiButton>
                  <SemiButton type="submit" variant="primary" size="sm">
                    {isZh ? "提交入队" : "Submit"}
                  </SemiButton>
                </div>
              </form>
            </SemiCard>
          )}

          {/* Top 4 Clickable Operational KPI Cards */}
          <section className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {kpis.map((item) => {
              const selected = trendCategory === item.cat;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTrendCategory(item.cat)}
                  style={{
                    backgroundColor: "var(--smi-bg-surface)",
                    borderColor: selected ? "var(--smi-primary)" : "var(--smi-border)",
                    borderRadius: "var(--smi-radius-md)",
                    boxShadow: "var(--smi-shadow-card)",
                  }}
                  className="smi-ctrl cursor-pointer border p-4 text-left hover:bg-[var(--smi-fill-0)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[var(--smi-ink-muted)]">
                      {item.label[locale]}
                    </span>
                    <SemiTag tone={item.tone}>{item.delta}</SemiTag>
                  </div>
                  <div className="smi-tabular mt-2 text-2xl font-bold tracking-[-0.02em] text-[var(--smi-ink)]">
                    {item.value}
                  </div>
                  <div className="mt-2.5 space-y-1.5">
                    <div
                      style={{
                        backgroundColor: "var(--smi-fill-1)",
                        borderRadius: "var(--smi-radius-xs)",
                      }}
                      className="h-1.5 w-full overflow-hidden"
                    >
                      <div
                        style={{
                          width: `${item.pct}%`,
                          backgroundColor: "var(--smi-primary)",
                          borderRadius: "var(--smi-radius-xs)",
                        }}
                        className="h-full transition-all duration-200"
                      />
                    </div>
                    <div className="text-[11px] text-[var(--smi-ink-muted)]">
                      {item.sub[locale]}
                    </div>
                  </div>
                </button>
              );
            })}
          </section>

          {/* Main Asymmetric Grid: 7-Day Approval Throughput Chart + Urgent Action Queue */}
          <section className="grid items-stretch gap-4 lg:grid-cols-12">
            {/* Left: Interactive 7-Day Throughput Chart */}
            <SemiCard className="flex min-w-0 flex-col justify-between gap-4 p-5 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h1 className="text-sm font-bold text-[var(--smi-ink)]">
                      {isZh
                        ? "近 7 日中台审批吞吐与自动通过率"
                        : "7-Day Approval Throughput & Auto-Clear"}
                    </h1>
                    <SemiTag tone="primary" dot>
                      {activeSkin.label[locale]}
                    </SemiTag>
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--smi-ink-muted)]">
                    {isZh
                      ? "点击柱条或切换业务域，查看当日工单量、自动预审命中率与平均耗时"
                      : "Click any bar or domain tab to inspect daily volume, automation rate, and latency"}
                  </p>
                </div>

                <div
                  style={{
                    backgroundColor: "var(--smi-fill-0)",
                    borderRadius: "var(--smi-radius-sm)",
                  }}
                  className="inline-flex p-0.5 text-xs"
                >
                  {(
                    [
                      { id: "all", zh: "全部", en: "All" },
                      { id: "finance", zh: "财务", en: "Finance" },
                      { id: "iam", zh: "权限", en: "IAM" },
                      { id: "billing", zh: "计费", en: "Billing" },
                    ] as const
                  ).map((tab) => {
                    const active = trendCategory === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setTrendCategory(tab.id)}
                        style={{
                          backgroundColor: active ? "var(--smi-bg-surface)" : "transparent",
                          color: active ? "var(--smi-ink)" : "var(--smi-ink-muted)",
                          borderRadius: "var(--smi-radius-xs)",
                          boxShadow: active ? "var(--smi-shadow-card)" : "none",
                        }}
                        className="smi-ctrl cursor-pointer px-2.5 py-1 text-[11px] font-semibold"
                      >
                        {isZh ? tab.zh : tab.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Interactive SVG Bar + Auto-Clear Overlay */}
              <div className="grid grid-cols-7 items-end gap-2 pt-2">
                {series.map((d, idx) => {
                  const pctHeight = Math.max(22, Math.round((d.total / maxTotal) * 140));
                  const autoHeight = Math.round((pctHeight * d.autoPct) / 100);
                  const active = idx === selectedDayIdx;
                  return (
                    <button
                      key={d.day.en}
                      type="button"
                      onClick={() => setSelectedDayIdx(idx)}
                      className="group flex cursor-pointer flex-col items-center gap-2 focus:outline-none"
                    >
                      <span
                        style={{ fontFamily: "var(--smi-font-mono)" }}
                        className={`smi-tabular text-[10px] font-semibold ${
                          active ? "text-[var(--smi-primary)]" : "text-[var(--smi-ink-muted)]"
                        }`}
                      >
                        {(d.total / 1000).toFixed(1)}k
                      </span>
                      <div
                        style={{
                          height: "148px",
                          backgroundColor: active ? "var(--smi-fill-1)" : "var(--smi-fill-0)",
                          borderColor: active ? "var(--smi-primary-border)" : "transparent",
                          borderRadius: "var(--smi-radius-sm)",
                        }}
                        className="smi-ctrl flex w-full items-end justify-center border p-1.5"
                      >
                        <div
                          style={{
                            height: `${pctHeight}px`,
                            backgroundColor: active
                              ? "var(--smi-primary-soft-hover)"
                              : "var(--smi-fill-2)",
                            borderRadius: "var(--smi-radius-xs)",
                          }}
                          className="relative flex w-full max-w-[34px] items-end overflow-hidden transition-all duration-200"
                        >
                          <div
                            style={{
                              height: `${autoHeight}px`,
                              backgroundColor: "var(--smi-primary)",
                              opacity: active ? 1 : 0.72,
                            }}
                            className="w-full transition-all duration-200"
                          />
                        </div>
                      </div>
                      <span
                        className={`text-[11px] font-medium ${
                          active ? "font-bold text-[var(--smi-ink)]" : "text-[var(--smi-ink-muted)]"
                        }`}
                      >
                        {d.day[locale]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Focused Day Readout Strip */}
              <div
                style={{
                  backgroundColor: "var(--smi-fill-0)",
                  borderRadius: "var(--smi-radius-sm)",
                }}
                className="grid grid-cols-3 gap-3 px-3.5 py-2.5 text-xs"
              >
                <div>
                  <div className="text-[11px] text-[var(--smi-ink-muted)]">
                    {isZh ? `${focusedDay.day.zh}总单量` : `${focusedDay.day.en} Volume`}
                  </div>
                  <div className="smi-tabular font-bold text-[var(--smi-ink)]">
                    {focusedDay.total.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[var(--smi-ink-muted)]">
                    {isZh ? "自动预审占比" : "Auto-Cleared"}
                  </div>
                  <div className="smi-tabular font-bold text-[var(--smi-primary)]">
                    {focusedDay.autoPct}%
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[var(--smi-ink-muted)]">
                    {isZh ? "平均处理时长" : "Avg Turnaround"}
                  </div>
                  <div className="smi-tabular font-bold text-[var(--smi-ink)]">
                    {focusedDay.avgMin} {isZh ? "分钟" : "min"}
                  </div>
                </div>
              </div>
            </SemiCard>

            {/* Right: Urgent Sign-off Queue */}
            <SemiCard className="flex min-w-0 flex-col justify-between gap-3 p-5 lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-sm font-bold text-[var(--smi-ink)]">
                    {isZh ? "加急待签核队列" : "Urgent Approval Queue"}
                  </h2>
                  <p className="text-xs text-[var(--smi-ink-muted)]">
                    {isZh
                      ? `匹配 ${visibleQueue.length} 条变更，支持一键放行或升级复核`
                      : `${visibleQueue.length} matching changes ready for one-click sign-off`}
                  </p>
                </div>
                <SemiTag tone="warning">
                  {pendingCount} {isZh ? "待办" : "open"}
                </SemiTag>
              </div>

              <div className="divide-y divide-[var(--smi-border)] overflow-hidden rounded-[var(--smi-radius-sm)] border border-[var(--smi-border)]">
                {visibleQueue.length === 0 ? (
                  <div className="space-y-2 p-6 text-center text-xs text-[var(--smi-ink-muted)]">
                    <div>
                      {isZh ? "当前筛选条件下暂无待办工单" : "No urgent orders match filters"}
                    </div>
                    <SemiButton
                      variant="secondary"
                      size="sm"
                      onClick={() => {
                        setSearchQuery("");
                        setTrendCategory("all");
                      }}
                    >
                      {isZh ? "重置筛选" : "Reset Filters"}
                    </SemiButton>
                  </div>
                ) : (
                  visibleQueue.map((item) => (
                    <div
                      key={item.id}
                      className="smi-ctrl space-y-2 p-3 hover:bg-[var(--smi-fill-0)]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span
                              style={{ fontFamily: "var(--smi-font-mono)" }}
                              className="text-[11px] font-semibold text-[var(--smi-primary)]"
                            >
                              {item.id}
                            </span>
                            <span className="truncate text-[11px] text-[var(--smi-ink-muted)]">
                              · {item.tenant}
                            </span>
                          </div>
                          <div className="mt-0.5 truncate text-xs font-semibold text-[var(--smi-ink)]">
                            {item.title[locale]}
                          </div>
                        </div>
                        {item.state === "pending" ? (
                          <SemiTag tone="warning">{item.sla[locale]}</SemiTag>
                        ) : item.state === "approved" ? (
                          <SemiTag tone="success">{isZh ? "已放行" : "Approved"}</SemiTag>
                        ) : (
                          <SemiTag tone="purple">{isZh ? "已升级" : "Escalated"}</SemiTag>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 text-[11px] text-[var(--smi-ink-muted)]">
                          <SemiIcon icon={Users} size="xs" />
                          <span>{item.owner}</span>
                        </span>
                        {item.state === "pending" ? (
                          <div className="flex items-center gap-1.5">
                            <SemiButton
                              variant="tertiary"
                              size="sm"
                              onClick={() => handleQueueDecision(item.id, "escalated")}
                            >
                              {isZh ? "转交复核" : "Escalate"}
                            </SemiButton>
                            <SemiButton
                              variant="primary"
                              size="sm"
                              onClick={() => handleQueueDecision(item.id, "approved")}
                            >
                              <SemiIcon icon={Check} size="xs" />
                              <span>{isZh ? "通过" : "Approve"}</span>
                            </SemiButton>
                          </div>
                        ) : (
                          <span className="text-[11px] font-medium text-[var(--smi-success-ink)]">
                            {isZh ? "已记录审计回执" : "Audit logged"}
                          </span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </SemiCard>
          </section>

          {/* Enterprise Multi-Line App Directory (Click to Bind Business-Line Skin) */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-[var(--smi-ink)]">
                  {isZh ? "多业务线子系统矩阵" : "Business-Line Console Directory"}
                </h2>
                <p className="text-xs text-[var(--smi-ink-muted)]">
                  {isZh
                    ? "点击任意业务线卡片即可实时切换对应工作区主题预览"
                    : "Select any business module to preview its dedicated enterprise theme"}
                </p>
              </div>
              <SemiTag tone="neutral">6 {isZh ? "核心系统在线" : "core apps live"}</SemiTag>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {BUSINESS_APPS.map((app) => {
                const skinMeta = SEMI_SKINS.find((s) => s.id === app.skin) ?? SEMI_SKINS[0];
                const isCurrent = skin === app.skin;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => {
                      setSkin(app.skin);
                      notify(
                        isZh
                          ? `已切换至「${app.name.zh}」(${skinMeta.label.zh})`
                          : `Previewing ${app.name.en} (${skinMeta.label.en})`
                      );
                    }}
                    style={{
                      backgroundColor: "var(--smi-bg-surface)",
                      borderColor: isCurrent ? "var(--smi-primary-border)" : "var(--smi-border)",
                      borderRadius: "var(--smi-radius-md)",
                      boxShadow: "var(--smi-shadow-card)",
                    }}
                    className="smi-ctrl group flex cursor-pointer items-start justify-between gap-3 border p-4 text-left hover:bg-[var(--smi-fill-0)]"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <div
                        style={{
                          backgroundColor: "var(--smi-primary-soft)",
                          color: "var(--smi-primary)",
                          borderRadius: "var(--smi-radius-sm)",
                        }}
                        className="flex h-9 w-9 shrink-0 items-center justify-center"
                      >
                        <SemiIcon icon={app.icon} size="sm" />
                      </div>
                      <div className="min-w-0 space-y-1">
                        <div className="truncate text-xs font-bold text-[var(--smi-ink)]">
                          {app.name[locale]}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--smi-ink-muted)]">
                          <span>{app.dept[locale]}</span>
                          <span>·</span>
                          <span className="smi-tabular">
                            {app.activeUsers} {isZh ? "活跃" : "active"}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 pt-0.5">
                          <span
                            style={{ backgroundColor: skinMeta.lightHex }}
                            className="h-2 w-2 rounded-full"
                          />
                          <span className="text-[11px] font-medium text-[var(--smi-ink-secondary)]">
                            {skinMeta.label[locale]}
                          </span>
                          <span className="smi-tabular text-[10.5px] text-[var(--smi-success-ink)]">
                            {app.sla}
                          </span>
                        </div>
                      </div>
                    </div>
                    <SemiIcon
                      icon={ChevronRight}
                      size="xs"
                      className="mt-1 text-[var(--smi-ink-muted)] transition-transform group-hover:translate-x-0.5"
                    />
                  </button>
                );
              })}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
