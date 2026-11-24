import {
  BarChart2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Inbox,
  Mail,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sparkles,
  Tag,
  Users,
  Webhook,
  X,
} from "lucide-react";
import * as React from "react";
import {
  CanopyLeafMark,
  ZgdButton,
  ZgdIcon,
  ZgdTicketStatus,
  type ZgdLocale,
  type ZgdTicketState,
} from "../primitives";

type ViewKey = "all" | "unassigned" | "open" | "sla" | "pending" | "solved";
type PriorityKey = "all" | "urgent" | "high" | "normal";
type RailSection = "views" | "customers" | "macros" | "reports";

interface QueueTicket {
  id: string;
  subject: { zh: string; en: string };
  requester: string;
  org: string;
  channel: "Email" | "Chat" | "Web" | "API";
  priority: Exclude<PriorityKey, "all">;
  status: ZgdTicketState;
  sla: string;
  slaUrgent: boolean;
  assignee: string;
  summary: { zh: string; en: string };
}

const INITIAL_QUEUE: QueueTicket[] = [
  {
    id: "#48291",
    subject: {
      zh: "欧盟 VAT 发票抬头显示旧注册地址",
      en: "EU VAT invoice shows previous billing address",
    },
    requester: "Mia Lindqvist",
    org: "Nordic Craft Studio",
    channel: "Email",
    priority: "high",
    status: "open",
    sla: "00:42m",
    slaUrgent: true,
    assignee: "S. Lind",
    summary: {
      zh: "已核验新税号 SE556891-0102，待套用宏补发修正版 PDF 发票。",
      en: "Verified new VAT ID SE556891-0102; ready to apply Reissue VAT macro.",
    },
  },
  {
    id: "#48295",
    subject: {
      zh: "SAML 2.0 证书更新后坐席无法自动映射角色",
      en: "SAML 2.0 role mapping broken after cert rotation",
    },
    requester: "Henrik Dahl",
    org: "Kattegat Freight",
    channel: "Web",
    priority: "urgent",
    status: "new",
    sla: "00:18m",
    slaUrgent: true,
    assignee: "Unassigned",
    summary: {
      zh: "企业 IdP 切换证书后 custom_role 断言缺失，导致 12 名坐席降级只读。",
      en: "IdP rollover dropped custom_role claim; 12 EU agents fell back to light role.",
    },
  },
  {
    id: "#48298",
    subject: {
      zh: "实时聊天小组件在移动端结账页遮挡提交按钮",
      en: "Messaging widget overlaps mobile checkout submit CTA",
    },
    requester: "Freja Holm",
    org: "Skagen Goods",
    channel: "Chat",
    priority: "high",
    status: "new",
    sla: "00:34m",
    slaUrgent: true,
    assignee: "Unassigned",
    summary: {
      zh: "客户请求提供安全底部偏移配置参数以避开移动结账条。",
      en: "Customer needs launcher bottom-offset snippet to clear mobile checkout bar.",
    },
  },
  {
    id: "#48288",
    subject: {
      zh: "请求导出 Q3 工单满意度调查原始 CSV",
      en: "Request Q3 CSAT survey raw CSV export",
    },
    requester: "Clara Novak",
    org: "Veltro Design",
    channel: "Email",
    priority: "normal",
    status: "pending",
    sla: "03:15h",
    slaUrgent: false,
    assignee: "S. Lind",
    summary: {
      zh: "已发送 GDPR 脱敏导出指南，等待客户确认是否需要历史年份补档。",
      en: "Sent GDPR-redacted export guide; awaiting confirmation on prior fiscal year.",
    },
  },
  {
    id: "#48284",
    subject: {
      zh: "Webhook 签名校验偶发 401 超时重试",
      en: "Webhook HMAC validation intermittent 401 retries",
    },
    requester: "Oskar Vester",
    org: "Baltic Logistics",
    channel: "API",
    priority: "high",
    status: "open",
    sla: "01:20h",
    slaUrgent: false,
    assignee: "E. Solberg",
    summary: {
      zh: "排查发现客户网关时钟漂移 6 分钟，触发了 5 分钟重放保护窗口。",
      en: "Root cause identified as 6m clock skew triggering 5m replay window.",
    },
  },
  {
    id: "#48279",
    subject: {
      zh: "Webhook 重试策略已确认恢复正常",
      en: "Confirmed webhook retry delivery recovered",
    },
    requester: "Jonas Berg",
    org: "FjordPay Ops",
    channel: "API",
    priority: "normal",
    status: "solved",
    sla: "Met",
    slaUrgent: false,
    assignee: "E. Solberg",
    summary: {
      zh: "全部延迟队列已清零并收到 5/5 CSAT 好评。",
      en: "Backlog drained cleanly with 5/5 CSAT feedback recorded.",
    },
  },
];

const BULK_MACROS = [
  {
    id: "ack-assign",
    label: { zh: "接单并发送标准问候宏", en: "Acknowledge & Assign to Me" },
    assignee: "S. Lind",
    nextStatus: "open" as ZgdTicketState,
  },
  {
    id: "request-info",
    label: { zh: "补充信息 · 转为待客户回复", en: "Request Details → Pending" },
    assignee: "S. Lind",
    nextStatus: "pending" as ZgdTicketState,
  },
  {
    id: "resolve-csat",
    label: { zh: "确认修复 · 解决并触发 CSAT", en: "Confirm Fix → Solved" },
    assignee: "S. Lind",
    nextStatus: "solved" as ZgdTicketState,
  },
];

export default function ZendeskGardenWorkspaceExample({ locale = "zh" }: { locale?: ZgdLocale }) {
  const isZh = locale === "zh";
  const [tickets, setTickets] = React.useState<QueueTicket[]>(INITIAL_QUEUE);
  const [railSection, setRailSection] = React.useState<RailSection>("views");
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [activeView, setActiveView] = React.useState<ViewKey>("all");
  const [priorityFilter, setPriorityFilter] = React.useState<PriorityKey>("all");
  const [search, setSearch] = React.useState("");
  const [selectedIds, setSelectedIds] = React.useState<string[]>(["#48295"]);
  const [openTabs, setOpenTabs] = React.useState<string[]>(["#48291"]);
  const [activeTab, setActiveTab] = React.useState<string>("views");
  const [macroMenuOpen, setMacroMenuOpen] = React.useState(false);
  const [toast, setToast] = React.useState<string | null>(null);

  const visibleTickets = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return tickets.filter((t) => {
      if (activeView === "unassigned" && t.assignee !== "Unassigned") return false;
      if (activeView === "open" && t.status !== "open" && t.status !== "new") return false;
      if (activeView === "sla" && !t.slaUrgent) return false;
      if (activeView === "pending" && t.status !== "pending") return false;
      if (activeView === "solved" && t.status !== "solved") return false;
      if (priorityFilter !== "all" && t.priority !== priorityFilter) return false;
      if (!q) return true;
      return (
        t.id.toLowerCase().includes(q) ||
        t.requester.toLowerCase().includes(q) ||
        t.org.toLowerCase().includes(q) ||
        t.subject.zh.toLowerCase().includes(q) ||
        t.subject.en.toLowerCase().includes(q)
      );
    });
  }, [tickets, activeView, priorityFilter, search]);

  const allVisibleChecked =
    visibleTickets.length > 0 && visibleTickets.every((t) => selectedIds.includes(t.id));

  const toggleAllVisible = () => {
    if (allVisibleChecked) {
      setSelectedIds([]);
    } else {
      setSelectedIds(visibleTickets.map((t) => t.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const openTicketTab = (id: string) => {
    setOpenTabs((prev) => (prev.includes(id) ? prev : [...prev, id].slice(-4)));
    setActiveTab(id);
  };

  const closeTicketTab = (id: string) => {
    setOpenTabs((prev) => prev.filter((t) => t !== id));
    if (activeTab === id) setActiveTab("views");
  };

  const applyBulkStatus = (ids: string[], nextStatus: ZgdTicketState, customMsg?: string) => {
    if (ids.length === 0) return;
    setTickets((prev) =>
      prev.map((t) =>
        ids.includes(t.id)
          ? {
              ...t,
              status: nextStatus,
              assignee: t.assignee === "Unassigned" ? "S. Lind" : t.assignee,
              slaUrgent: nextStatus === "solved" ? false : t.slaUrgent,
              sla: nextStatus === "solved" ? "Met" : t.sla,
            }
          : t
      )
    );
    setToast(
      customMsg ??
        (isZh
          ? `已将 ${ids.length} 笔工单批量更新为 ${nextStatus.toUpperCase()}。`
          : `Updated ${ids.length} ticket(s) to ${nextStatus.toUpperCase()}.`)
    );
    setSelectedIds([]);
    setMacroMenuOpen(false);
  };

  const views: ReadonlyArray<{ id: ViewKey; label: string; count: number }> = [
    { id: "all", label: isZh ? "全部活跃工单" : "All Active", count: tickets.length },
    {
      id: "unassigned",
      label: isZh ? "未分配队列" : "Unassigned",
      count: tickets.filter((t) => t.assignee === "Unassigned").length,
    },
    {
      id: "open",
      label: isZh ? "处理中 / 新工单" : "Open & New",
      count: tickets.filter((t) => t.status === "open" || t.status === "new").length,
    },
    {
      id: "sla",
      label: isZh ? "SLA 即将到期" : "SLA At-Risk",
      count: tickets.filter((t) => t.slaUrgent).length,
    },
    {
      id: "pending",
      label: isZh ? "待客户回复" : "Pending",
      count: tickets.filter((t) => t.status === "pending").length,
    },
    {
      id: "solved",
      label: isZh ? "已解决归档" : "Solved",
      count: tickets.filter((t) => t.status === "solved").length,
    },
  ];

  const focusedTicket =
    activeTab !== "views" ? (tickets.find((t) => t.id === activeTab) ?? null) : null;

  const priorityBadge = (p: Exclude<PriorityKey, "all">) => {
    if (p === "urgent") {
      return {
        bg: "var(--zgd-open-soft)",
        fg: "var(--zgd-open-ink)",
        label: isZh ? "紧急" : "Urgent",
      };
    }
    if (p === "high") {
      return {
        bg: "var(--zgd-new-soft)",
        fg: "var(--zgd-new-ink)",
        label: isZh ? "高" : "High",
      };
    }
    return {
      bg: "var(--zgd-surface-warm)",
      fg: "var(--zgd-ink-secondary)",
      label: isZh ? "普通" : "Normal",
    };
  };

  const channelIcon = (ch: QueueTicket["channel"]) => {
    if (ch === "Chat") return MessageSquare;
    if (ch === "API") return Webhook;
    return Mail;
  };

  return (
    <div
      style={{
        backgroundColor: "var(--zgd-bg)",
        color: "var(--zgd-ink)",
        fontFamily: "var(--zgd-font-sans)",
      }}
      className="flex min-h-full w-full overflow-x-hidden"
    >
      {/* Left Deep Kale Global Product Icon Rail */}
      <nav
        aria-label={isZh ? "全局产品导航轨" : "Global Product Rail"}
        style={{
          backgroundColor: "var(--zgd-kale)",
          borderColor: "var(--zgd-kale-border)",
          color: "var(--zgd-kale-ink)",
        }}
        className="flex w-14 shrink-0 flex-col items-center justify-between border-r py-3"
      >
        <div className="flex flex-col items-center gap-3">
          <CanopyLeafMark compact />
          <div className="flex flex-col items-center gap-1.5 pt-2">
            {(
              [
                { id: "views", icon: Inbox, label: isZh ? "工单视图" : "Views" },
                { id: "customers", icon: Users, label: isZh ? "客户档案" : "Customers" },
                { id: "macros", icon: Sparkles, label: isZh ? "宏模板" : "Macros" },
                { id: "reports", icon: BarChart2, label: isZh ? "SLA 指标" : "SLA Metrics" },
              ] as const
            ).map((item) => {
              const active = railSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={item.label}
                  aria-label={item.label}
                  onClick={() => {
                    setRailSection(item.id);
                    if (item.id === "views") {
                      setActiveTab("views");
                      setSidebarOpen(true);
                    } else {
                      setToast(
                        isZh
                          ? `已切换至「${item.label}」快捷视图上下文。`
                          : `Switched rail context to ${item.label}.`
                      );
                    }
                  }}
                  style={{
                    backgroundColor: active ? "var(--zgd-kale-hover)" : "transparent",
                    color: active ? "var(--zgd-kale-ink)" : "var(--zgd-kale-muted)",
                    borderColor: active ? "var(--zgd-kale-border)" : "transparent",
                    borderRadius: "var(--zgd-radius-sm)",
                  }}
                  className="zgd-focus flex h-9 w-9 items-center justify-center border transition-colors"
                >
                  <ZgdIcon icon={item.icon} size="md" />
                </button>
              );
            })}
          </div>
        </div>

        <span
          style={{
            backgroundColor: "var(--zgd-sand)",
            color: "var(--zgd-terracotta-ink)",
          }}
          className="flex h-8 w-8 items-center justify-center rounded-full font-mono text-[11px] font-bold"
          title="Soren Lind"
        >
          SL
        </span>
      </nav>

      {/* Main Agent Workspace Shell */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Multi-Ticket Tab Bar */}
        <header
          style={{
            backgroundColor: "var(--zgd-surface-warm)",
            borderColor: "var(--zgd-border)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-3 pt-2"
        >
          <div className="flex min-w-0 flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label={sidebarOpen ? "Collapse views sidebar" : "Expand views sidebar"}
              style={{
                color: "var(--zgd-ink-secondary)",
                borderRadius: "var(--zgd-radius-sm)",
              }}
              className="zgd-focus mb-1.5 flex h-7 w-7 items-center justify-center hover:opacity-75"
            >
              <ZgdIcon icon={sidebarOpen ? PanelLeftClose : PanelLeftOpen} size="sm" />
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("views")}
              style={{
                backgroundColor: activeTab === "views" ? "var(--zgd-surface)" : "transparent",
                borderColor: activeTab === "views" ? "var(--zgd-border)" : "transparent",
                borderTopColor: activeTab === "views" ? "var(--zgd-primary)" : "transparent",
                color: activeTab === "views" ? "var(--zgd-ink)" : "var(--zgd-ink-secondary)",
              }}
              className="zgd-focus inline-flex items-center gap-1.5 rounded-t border-x border-t-2 px-3 py-1.5 text-xs font-bold"
            >
              <ZgdIcon icon={Inbox} size="xs" />
              <span>{isZh ? "工单视图" : "Views"}</span>
              <span
                style={{
                  backgroundColor: "var(--zgd-sand)",
                  color: "var(--zgd-terracotta-ink)",
                }}
                className="zgd-tabular rounded px-1.5 py-0.5 font-mono text-[10px] font-bold"
              >
                {tickets.filter((t) => t.status !== "solved").length}
              </span>
            </button>

            {openTabs.map((tabId) => {
              const tk = tickets.find((t) => t.id === tabId);
              if (!tk) return null;
              const active = activeTab === tabId;
              return (
                <div
                  key={tabId}
                  style={{
                    backgroundColor: active ? "var(--zgd-surface)" : "transparent",
                    borderColor: active ? "var(--zgd-border)" : "transparent",
                    borderTopColor: active ? "var(--zgd-primary)" : "transparent",
                  }}
                  className="inline-flex items-center gap-1 rounded-t border-x border-t-2 pr-1"
                >
                  <button
                    type="button"
                    onClick={() => setActiveTab(tabId)}
                    className="zgd-focus inline-flex max-w-[160px] items-center gap-1.5 py-1.5 pl-2.5 text-xs font-semibold"
                  >
                    <span className="font-mono font-bold">{tk.id}</span>
                    <span style={{ color: "var(--zgd-ink-muted)" }} className="truncate">
                      {tk.requester.split(" ")[0]}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => closeTicketTab(tabId)}
                    aria-label={`Close ${tabId}`}
                    style={{ color: "var(--zgd-ink-muted)" }}
                    className="zgd-focus rounded p-0.5 hover:opacity-75"
                  >
                    <ZgdIcon icon={X} size="xs" />
                  </button>
                </div>
              );
            })}
          </div>

          <span
            style={{ color: "var(--zgd-ink-muted)" }}
            className="hidden pb-1.5 font-mono text-[11px] font-semibold md:inline"
          >
            {isZh ? "点击任意工单行可在顶部多标签打开" : "Click any row subject to open in tab bar"}
          </span>
        </header>

        {/* Body: Collapsible Views Sidebar + Queue / Focused Tab */}
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 px-4 py-5 sm:px-6 lg:flex-row">
          {sidebarOpen ? (
            <aside
              style={{
                backgroundColor: "var(--zgd-surface)",
                borderColor: "var(--zgd-border)",
                borderRadius: "var(--zgd-radius-md)",
              }}
              className="w-full shrink-0 space-y-1.5 border p-3 lg:w-56"
            >
              <div
                style={{ color: "var(--zgd-ink-muted)" }}
                className="flex items-center justify-between px-2 pb-1 font-mono text-[10px] font-bold tracking-[0.06em] uppercase"
              >
                <span>{isZh ? "队列视图" : "TICKET VIEWS"}</span>
                <span>{tickets.length}</span>
              </div>
              {views.map((v) => {
                const active = activeView === v.id && activeTab === "views";
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => {
                      setActiveView(v.id);
                      setActiveTab("views");
                    }}
                    style={{
                      backgroundColor: active ? "var(--zgd-primary-soft)" : "transparent",
                      color: active ? "var(--zgd-primary-soft-ink)" : "var(--zgd-ink)",
                      borderRadius: "var(--zgd-radius-sm)",
                    }}
                    className="zgd-focus zgd-row-interactive flex w-full items-center justify-between gap-2 px-2.5 py-2 text-left text-xs font-semibold transition-colors"
                  >
                    <span className="truncate">{v.label}</span>
                    <span
                      style={{
                        backgroundColor: active ? "var(--zgd-primary)" : "var(--zgd-surface-warm)",
                        color: active ? "var(--zgd-ink-on-primary)" : "var(--zgd-ink-secondary)",
                        borderRadius: "var(--zgd-radius-pill)",
                      }}
                      className="zgd-tabular px-2 py-0.5 font-mono text-[10px] font-bold"
                    >
                      {v.count}
                    </span>
                  </button>
                );
              })}
            </aside>
          ) : null}

          <section className="min-w-0 flex-1 space-y-4">
            {toast ? (
              <div
                role="status"
                style={{
                  backgroundColor: "var(--zgd-solved-soft)",
                  borderColor: "var(--zgd-solved)",
                  color: "var(--zgd-solved-ink)",
                  borderRadius: "var(--zgd-radius-md)",
                }}
                className="zgd-pane-reveal flex items-center justify-between gap-3 border px-4 py-2.5 text-xs font-semibold"
              >
                <span className="inline-flex items-center gap-2">
                  <ZgdIcon icon={CheckCircle2} size="xs" />
                  <span>{toast}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setToast(null)}
                  className="zgd-focus underline"
                >
                  {isZh ? "关闭" : "Dismiss"}
                </button>
              </div>
            ) : null}

            {/* Focused Ticket Tab Preview (if a ticket tab is active) */}
            {focusedTicket ? (
              <div className="zgd-pane zgd-pane-reveal space-y-4 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold">{focusedTicket.id}</span>
                      <ZgdTicketStatus status={focusedTicket.status} locale={locale} />
                      <span
                        style={{
                          backgroundColor: "var(--zgd-sand)",
                          color: "var(--zgd-terracotta-ink)",
                          borderRadius: "var(--zgd-radius-sm)",
                        }}
                        className="zgd-tabular px-2 py-0.5 font-mono text-[11px] font-bold"
                      >
                        SLA {focusedTicket.sla}
                      </span>
                    </div>
                    <h2 className="text-base font-bold">
                      {isZh ? focusedTicket.subject.zh : focusedTicket.subject.en}
                    </h2>
                    <p style={{ color: "var(--zgd-ink-muted)" }} className="text-xs">
                      {focusedTicket.requester} · {focusedTicket.org} · {focusedTicket.channel}
                    </p>
                  </div>
                  <ZgdButton size="sm" variant="basic" onClick={() => setActiveTab("views")}>
                    {isZh ? "返回工单列表" : "Back to Queue"}
                  </ZgdButton>
                </div>

                <div
                  style={{
                    backgroundColor: "var(--zgd-note-bg)",
                    borderColor: "var(--zgd-note-border)",
                    color: "var(--zgd-note-ink)",
                    borderRadius: "var(--zgd-radius-md)",
                  }}
                  className="border p-3.5 text-xs leading-relaxed"
                >
                  <strong>{isZh ? "内部摘要：" : "Triage Note: "}</strong>
                  {isZh ? focusedTicket.summary.zh : focusedTicket.summary.en}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <ZgdButton
                    size="sm"
                    variant="kale"
                    onClick={() =>
                      applyBulkStatus(
                        [focusedTicket.id],
                        "open",
                        isZh
                          ? `已接管工单 ${focusedTicket.id} 并分配给 S. Lind。`
                          : `Assigned ${focusedTicket.id} to S. Lind and set Open.`
                      )
                    }
                  >
                    {isZh ? "指派给我并处理" : "Take Ticket"}
                  </ZgdButton>
                  <ZgdButton
                    size="sm"
                    variant="default"
                    onClick={() => applyBulkStatus([focusedTicket.id], "pending")}
                  >
                    {isZh ? "提交为待回复" : "Submit as Pending"}
                  </ZgdButton>
                  <ZgdButton
                    size="sm"
                    variant="primary"
                    onClick={() => applyBulkStatus([focusedTicket.id], "solved")}
                  >
                    {isZh ? "提交并解决" : "Submit as Solved"}
                  </ZgdButton>
                </div>
              </div>
            ) : (
              <div className="zgd-pane overflow-hidden">
                {/* Queue Toolbar: Search, Priority Pills, Apply Macro & Bulk Status */}
                <div
                  style={{ borderColor: "var(--zgd-border)" }}
                  className="space-y-3 border-b p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="relative w-full sm:w-64">
                      <span
                        style={{ color: "var(--zgd-ink-muted)" }}
                        className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
                      >
                        <ZgdIcon icon={Search} size="xs" />
                      </span>
                      <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder={
                          isZh ? "筛选工单号、客户或主题..." : "Filter ticket #, requester, org..."
                        }
                        className="zgd-input w-full py-1.5 pr-3 pl-8 text-xs"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {/* Apply Macro Dropdown */}
                      <div className="relative">
                        <ZgdButton
                          size="sm"
                          variant="kale"
                          disabled={selectedIds.length === 0}
                          onClick={() => setMacroMenuOpen((v) => !v)}
                        >
                          <ZgdIcon icon={Sparkles} size="xs" />
                          <span>
                            {isZh
                              ? `应用宏 (${selectedIds.length})`
                              : `Apply Macro (${selectedIds.length})`}
                          </span>
                          <ZgdIcon icon={ChevronDown} size="xs" />
                        </ZgdButton>

                        {macroMenuOpen && selectedIds.length > 0 ? (
                          <div
                            style={{
                              backgroundColor: "var(--zgd-surface)",
                              borderColor: "var(--zgd-border)",
                              boxShadow: "var(--zgd-shadow-md)",
                              borderRadius: "var(--zgd-radius-md)",
                            }}
                            className="zgd-pane-reveal absolute right-0 z-20 mt-1.5 w-60 border p-1.5"
                          >
                            {BULK_MACROS.map((m) => (
                              <button
                                key={m.id}
                                type="button"
                                onClick={() =>
                                  applyBulkStatus(
                                    selectedIds,
                                    m.nextStatus,
                                    isZh
                                      ? `已对 ${selectedIds.length} 笔工单执行宏「${m.label.zh}」。`
                                      : `Applied macro "${m.label.en}" to ${selectedIds.length} ticket(s).`
                                  )
                                }
                                style={{ borderRadius: "var(--zgd-radius-sm)" }}
                                className="zgd-focus zgd-row-interactive block w-full px-2.5 py-2 text-left text-xs font-semibold"
                              >
                                {isZh ? m.label.zh : m.label.en}
                              </button>
                            ))}
                          </div>
                        ) : null}
                      </div>

                      <ZgdButton
                        size="sm"
                        variant="default"
                        disabled={selectedIds.length === 0}
                        onClick={() => applyBulkStatus(selectedIds, "pending")}
                      >
                        {isZh ? "设为待回复" : "Set Pending"}
                      </ZgdButton>
                      <ZgdButton
                        size="sm"
                        variant="primary"
                        disabled={selectedIds.length === 0}
                        onClick={() => applyBulkStatus(selectedIds, "solved")}
                      >
                        <ZgdIcon icon={Tag} size="xs" />
                        <span>{isZh ? "批量解决" : "Solve"}</span>
                      </ZgdButton>
                    </div>
                  </div>

                  {/* Priority Facet Filter Chips */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      style={{ color: "var(--zgd-ink-muted)" }}
                      className="text-[11px] font-semibold"
                    >
                      {isZh ? "优先级：" : "Priority:"}
                    </span>
                    {(
                      [
                        { id: "all", label: isZh ? "全部" : "All" },
                        { id: "urgent", label: isZh ? "紧急" : "Urgent" },
                        { id: "high", label: isZh ? "高" : "High" },
                        { id: "normal", label: isZh ? "普通" : "Normal" },
                      ] as const
                    ).map((p) => {
                      const active = priorityFilter === p.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setPriorityFilter(p.id)}
                          style={{
                            backgroundColor: active ? "var(--zgd-primary)" : "var(--zgd-bg)",
                            color: active
                              ? "var(--zgd-ink-on-primary)"
                              : "var(--zgd-ink-secondary)",
                            borderColor: active ? "var(--zgd-primary)" : "var(--zgd-border)",
                            borderRadius: "var(--zgd-radius-sm)",
                          }}
                          className="zgd-focus border px-2.5 py-0.5 text-[11px] font-semibold"
                        >
                          {p.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {visibleTickets.length === 0 ? (
                  <div className="flex flex-col items-center gap-2.5 p-10 text-center">
                    <p className="text-sm font-bold">
                      {isZh ? "当前队列暂无匹配工单" : "No tickets match this queue filter"}
                    </p>
                    <ZgdButton
                      size="sm"
                      variant="default"
                      onClick={() => {
                        setActiveView("all");
                        setPriorityFilter("all");
                        setSearch("");
                      }}
                    >
                      {isZh ? "重置全部视图筛选" : "Reset Queue Filters"}
                    </ZgdButton>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[680px] border-collapse text-left text-xs">
                      <thead>
                        <tr
                          style={{
                            backgroundColor: "var(--zgd-surface-warm)",
                            borderBottom: "1px solid var(--zgd-border)",
                            color: "var(--zgd-ink-muted)",
                          }}
                        >
                          <th className="w-10 px-4 py-2.5">
                            <input
                              type="checkbox"
                              checked={allVisibleChecked}
                              onChange={toggleAllVisible}
                              aria-label={isZh ? "全选可见工单" : "Select all visible tickets"}
                              className="h-4 w-4 accent-current"
                            />
                          </th>
                          <th className="px-3 py-2.5 font-bold">{isZh ? "状态" : "Status"}</th>
                          <th className="px-3 py-2.5 font-bold">{isZh ? "工单主题" : "Subject"}</th>
                          <th className="px-3 py-2.5 font-bold">
                            {isZh ? "优先级 / 渠道" : "Priority / Channel"}
                          </th>
                          <th className="px-3 py-2.5 font-bold">
                            {isZh ? "客户 / 组织" : "Requester"}
                          </th>
                          <th className="px-3 py-2.5 font-bold">SLA</th>
                          <th className="px-3 py-2.5 font-bold">{isZh ? "坐席" : "Assignee"}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {visibleTickets.map((t) => {
                          const checked = selectedIds.includes(t.id);
                          const pb = priorityBadge(t.priority);
                          const ChIcon = channelIcon(t.channel);
                          return (
                            <tr
                              key={t.id}
                              onClick={() => toggleSelect(t.id)}
                              style={{
                                backgroundColor: checked
                                  ? "var(--zgd-surface-selected)"
                                  : "var(--zgd-surface)",
                                borderBottom: "1px solid var(--zgd-border-subtle)",
                              }}
                              className="zgd-row-interactive cursor-pointer transition-colors"
                            >
                              <td className="px-4 py-3">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleSelect(t.id)}
                                  onClick={(e) => e.stopPropagation()}
                                  aria-label={`Select ${t.id}`}
                                  className="h-4 w-4 accent-current"
                                />
                              </td>
                              <td className="px-3 py-3">
                                <ZgdTicketStatus status={t.status} locale={locale} />
                              </td>
                              <td className="px-3 py-3">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openTicketTab(t.id);
                                  }}
                                  className="zgd-focus text-left font-semibold hover:underline"
                                >
                                  <span
                                    style={{ color: "var(--zgd-primary-ink)" }}
                                    className="mr-1.5 font-mono font-bold"
                                  >
                                    {t.id}
                                  </span>
                                  <span>{isZh ? t.subject.zh : t.subject.en}</span>
                                </button>
                              </td>
                              <td className="px-3 py-3">
                                <div className="flex items-center gap-1.5">
                                  <span
                                    style={{
                                      backgroundColor: pb.bg,
                                      color: pb.fg,
                                      borderRadius: "var(--zgd-radius-sm)",
                                    }}
                                    className="px-1.5 py-0.5 text-[10px] font-bold"
                                  >
                                    {pb.label}
                                  </span>
                                  <span
                                    style={{ color: "var(--zgd-ink-muted)" }}
                                    className="inline-flex items-center gap-1 font-mono text-[10px]"
                                  >
                                    <ZgdIcon icon={ChIcon} size="xs" />
                                    {t.channel}
                                  </span>
                                </div>
                              </td>
                              <td className="px-3 py-3">
                                <div className="font-semibold">{t.requester}</div>
                                <div
                                  style={{ color: "var(--zgd-ink-muted)" }}
                                  className="text-[11px]"
                                >
                                  {t.org}
                                </div>
                              </td>
                              <td className="zgd-tabular px-3 py-3 font-mono font-semibold">
                                <span
                                  style={{
                                    color: t.slaUrgent
                                      ? "var(--zgd-terracotta-ink)"
                                      : "var(--zgd-ink-muted)",
                                  }}
                                  className="inline-flex items-center gap-1"
                                >
                                  <ZgdIcon icon={Clock} size="xs" />
                                  <span>{t.sla}</span>
                                </span>
                              </td>
                              <td
                                style={{ color: "var(--zgd-ink-secondary)" }}
                                className="px-3 py-3"
                              >
                                {t.assignee}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
