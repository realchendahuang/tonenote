import { CheckCircle2, Clock, Inbox, Search, Tag } from "lucide-react";
import * as React from "react";
import {
  ZgdButton,
  ZgdIcon,
  ZgdTicketStatus,
  ZgdTopBar,
  type ZgdLocale,
  type ZgdTicketState,
} from "../primitives";

type ViewKey = "all" | "open" | "pending" | "sla";

interface QueueTicket {
  id: string;
  subject: { zh: string; en: string };
  requester: string;
  org: string;
  status: ZgdTicketState;
  sla: string;
  slaUrgent: boolean;
  assignee: string;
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
    status: "open",
    sla: "00:42m",
    slaUrgent: true,
    assignee: "S. Lind",
  },
  {
    id: "#48295",
    subject: {
      zh: "SAML 2.0 证书更新后坐席无法自动映射角色",
      en: "SAML 2.0 role mapping broken after cert rotation",
    },
    requester: "Henrik Dahl",
    org: "Kattegat Freight",
    status: "new",
    sla: "00:18m",
    slaUrgent: true,
    assignee: "Unassigned",
  },
  {
    id: "#48288",
    subject: {
      zh: "请求导出 Q3 工单满意度调查原始 CSV",
      en: "Request Q3 CSAT survey raw CSV export",
    },
    requester: "Clara Novak",
    org: "Veltro Design",
    status: "pending",
    sla: "03:15h",
    slaUrgent: false,
    assignee: "S. Lind",
  },
  {
    id: "#48279",
    subject: {
      zh: "Webhook 重试策略已确认恢复正常",
      en: "Confirmed webhook retry delivery recovered",
    },
    requester: "Jonas Berg",
    org: "FjordPay Ops",
    status: "solved",
    sla: "Met",
    slaUrgent: false,
    assignee: "E. Solberg",
  },
];

export default function ZendeskGardenWorkspaceExample({ locale = "zh" }: { locale?: ZgdLocale }) {
  const isZh = locale === "zh";
  const [tickets, setTickets] = React.useState<QueueTicket[]>(INITIAL_QUEUE);
  const [activeView, setActiveView] = React.useState<ViewKey>("all");
  const [search, setSearch] = React.useState("");
  const [selectedIds, setSelectedIds] = React.useState<string[]>(["#48295"]);
  const [notice, setNotice] = React.useState<string | null>(null);

  const visibleTickets = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return tickets.filter((t) => {
      if (activeView === "open" && t.status !== "open" && t.status !== "new") return false;
      if (activeView === "pending" && t.status !== "pending") return false;
      if (activeView === "sla" && !t.slaUrgent) return false;
      if (!q) return true;
      return (
        t.id.toLowerCase().includes(q) ||
        t.requester.toLowerCase().includes(q) ||
        t.org.toLowerCase().includes(q) ||
        t.subject.zh.toLowerCase().includes(q) ||
        t.subject.en.toLowerCase().includes(q)
      );
    });
  }, [tickets, activeView, search]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const applyBulkAssign = () => {
    if (selectedIds.length === 0) return;
    setTickets((prev) =>
      prev.map((t) =>
        selectedIds.includes(t.id)
          ? {
              ...t,
              assignee: "S. Lind",
              status: t.status === "new" ? "open" : t.status,
            }
          : t
      )
    );
    setNotice(
      isZh
        ? `已将 ${selectedIds.length} 笔工单批量指派给 S. Lind 并应用标准问候宏。`
        : `Assigned ${selectedIds.length} ticket(s) to S. Lind with the acknowledgment macro.`
    );
    setSelectedIds([]);
  };

  const views: ReadonlyArray<{ id: ViewKey; label: string; count: number }> = [
    { id: "all", label: isZh ? "全部活跃视图" : "All Active Views", count: tickets.length },
    {
      id: "open",
      label: isZh ? "待处理 / 新工单" : "Open & New",
      count: tickets.filter((t) => t.status === "open" || t.status === "new").length,
    },
    {
      id: "sla",
      label: isZh ? "SLA 即将到期" : "SLA Risk (< 1h)",
      count: tickets.filter((t) => t.slaUrgent).length,
    },
    {
      id: "pending",
      label: isZh ? "等待客户回复" : "Pending Customer",
      count: tickets.filter((t) => t.status === "pending").length,
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--zgd-bg)",
        color: "var(--zgd-ink)",
        fontFamily: "var(--zgd-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <ZgdTopBar locale={locale} section={isZh ? "全渠道工单视图队列" : "Ticket Views & Queue"} />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Deep Kale Views Rail */}
          <aside
            style={{
              backgroundColor: "var(--zgd-kale)",
              borderColor: "var(--zgd-kale-border)",
              color: "var(--zgd-kale-ink)",
              borderRadius: "var(--zgd-radius-md)",
            }}
            className="min-w-0 space-y-2 border p-4 lg:col-span-3"
          >
            <div
              style={{ color: "var(--zgd-kale-muted)" }}
              className="flex items-center gap-1.5 px-2 pb-1 font-mono text-[11px] font-bold tracking-[0.06em] uppercase"
            >
              <ZgdIcon icon={Inbox} size="xs" />
              <span>{isZh ? "工单视图" : "TICKET VIEWS"}</span>
            </div>
            {views.map((v) => {
              const active = activeView === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setActiveView(v.id)}
                  style={{
                    backgroundColor: active ? "var(--zgd-kale-hover)" : "transparent",
                    color: "var(--zgd-kale-ink)",
                    borderRadius: "var(--zgd-radius-sm)",
                  }}
                  className="zgd-focus flex w-full items-center justify-between gap-2 px-2.5 py-2 text-left text-xs font-semibold transition-colors"
                >
                  <span className="truncate">{v.label}</span>
                  <span
                    style={{
                      backgroundColor: active ? "var(--zgd-sand)" : "var(--zgd-kale-hover)",
                      color: active ? "var(--zgd-terracotta-ink)" : "var(--zgd-kale-muted)",
                      borderRadius: "var(--zgd-radius-pill)",
                    }}
                    className="zgd-tabular px-2 py-0.5 font-mono text-[11px] font-bold"
                  >
                    {v.count}
                  </span>
                </button>
              );
            })}
          </aside>

          {/* Right Ticket Queue Table */}
          <section className="min-w-0 space-y-4 lg:col-span-9">
            {notice ? (
              <div
                style={{
                  backgroundColor: "var(--zgd-solved-soft)",
                  borderColor: "var(--zgd-solved)",
                  color: "var(--zgd-solved-ink)",
                  borderRadius: "var(--zgd-radius-md)",
                }}
                className="flex items-center justify-between gap-3 border px-4 py-2.5 text-xs font-semibold"
              >
                <span className="inline-flex items-center gap-2">
                  <ZgdIcon icon={CheckCircle2} size="xs" />
                  <span>{notice}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setNotice(null)}
                  className="zgd-focus underline"
                >
                  {isZh ? "关闭" : "Dismiss"}
                </button>
              </div>
            ) : null}

            <div className="zgd-pane overflow-hidden">
              <div
                style={{ borderColor: "var(--zgd-border)" }}
                className="flex flex-wrap items-center justify-between gap-3 border-b p-4"
              >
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
                      isZh ? "筛选工单号、客户或主题..." : "Filter ticket #, requester..."
                    }
                    className="zgd-input w-full py-1.5 pr-3 pl-8 text-xs"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <ZgdButton
                    size="sm"
                    variant="primary"
                    disabled={selectedIds.length === 0}
                    onClick={applyBulkAssign}
                  >
                    <ZgdIcon icon={Tag} size="xs" />
                    <span>
                      {isZh
                        ? `指派给我 (${selectedIds.length})`
                        : `Assign to Me (${selectedIds.length})`}
                    </span>
                  </ZgdButton>
                </div>
              </div>

              {visibleTickets.length === 0 ? (
                <div className="flex flex-col items-center gap-2 p-8 text-center">
                  <p className="text-sm font-bold">
                    {isZh ? "当前队列暂无匹配工单" : "No tickets match this queue filter"}
                  </p>
                  <ZgdButton
                    size="sm"
                    variant="default"
                    onClick={() => {
                      setActiveView("all");
                      setSearch("");
                    }}
                  >
                    {isZh ? "恢复全部视图" : "Reset Queue View"}
                  </ZgdButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--zgd-surface-warm)",
                          borderBottom: "1px solid var(--zgd-border)",
                          color: "var(--zgd-ink-muted)",
                        }}
                      >
                        <th className="w-10 px-4 py-2.5" aria-label="Select" />
                        <th className="px-4 py-2.5 font-bold">{isZh ? "状态" : "Status"}</th>
                        <th className="px-4 py-2.5 font-bold">{isZh ? "工单主题" : "Subject"}</th>
                        <th className="px-4 py-2.5 font-bold">
                          {isZh ? "客户 / 组织" : "Requester"}
                        </th>
                        <th className="px-4 py-2.5 font-bold">SLA</th>
                        <th className="px-4 py-2.5 font-bold">{isZh ? "坐席" : "Assignee"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visibleTickets.map((t) => {
                        const checked = selectedIds.includes(t.id);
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
                            className="cursor-pointer transition-colors"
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
                            <td className="px-4 py-3">
                              <ZgdTicketStatus status={t.status} locale={locale} />
                            </td>
                            <td className="px-4 py-3">
                              <div className="font-semibold">
                                <span
                                  style={{ color: "var(--zgd-ink-muted)" }}
                                  className="mr-1.5 font-mono"
                                >
                                  {t.id}
                                </span>
                                <span>{isZh ? t.subject.zh : t.subject.en}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="font-semibold">{t.requester}</div>
                              <div
                                style={{ color: "var(--zgd-ink-muted)" }}
                                className="text-[11px]"
                              >
                                {t.org}
                              </div>
                            </td>
                            <td className="zgd-tabular px-4 py-3 font-mono font-semibold">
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
                            <td style={{ color: "var(--zgd-ink-secondary)" }} className="px-4 py-3">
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
          </section>
        </div>
      </main>
    </div>
  );
}
