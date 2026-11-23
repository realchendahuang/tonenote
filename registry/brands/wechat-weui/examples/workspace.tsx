import { CheckCircle2, FileText, RotateCcw, Search, Smartphone } from "lucide-react";
import * as React from "react";
import {
  BambooChatMark,
  WuiActionSheet,
  WuiBadge,
  WuiButton,
  WuiCell,
  WuiCellGroup,
} from "../primitives";

type InboxCategory = "approval" | "miniapp" | "alert";

interface InboxItem {
  id: string;
  category: InboxCategory;
  title: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  time: string;
  amountOrTag: string;
  resolved: boolean;
}

const INITIAL_ITEMS: InboxItem[] = [
  {
    id: "INB-01",
    category: "approval",
    title: { zh: "差旅报销审批 · 深圳-上海", en: "Travel Reimbursement · SZ-SH" },
    subtitle: { zh: "申请人：林晨 · 研发效能组", en: "By Lin Chen · Platform Ops" },
    time: "14:28",
    amountOrTag: "¥3,480",
    resolved: false,
  },
  {
    id: "INB-02",
    category: "miniapp",
    title: { zh: "会议室预约微应用权限更新", en: "Room Booking Mini-App Scope" },
    subtitle: { zh: "请求读取企业日历与访客二维码", en: "Requests calendar & visitor QR access" },
    time: "13:50",
    amountOrTag: "v2.4",
    resolved: false,
  },
  {
    id: "INB-03",
    category: "alert",
    title: { zh: "华东消息网关延迟恢复通告", en: "East Relay Latency Restored" },
    subtitle: { zh: "P99 回落至 38ms，全量消息无积压", en: "P99 down to 38ms, zero queue backlog" },
    time: "12:15",
    amountOrTag: "OK",
    resolved: true,
  },
  {
    id: "INB-04",
    category: "approval",
    title: { zh: "年度云存储扩容申请", en: "Annual Cloud Storage Expansion" },
    subtitle: { zh: "申请人：周明 · 基础设施部", en: "By Zhou Ming · Infra Team" },
    time: "10:42",
    amountOrTag: "¥12,000",
    resolved: false,
  },
];

export default function WuiWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [items, setItems] = React.useState<InboxItem[]>(INITIAL_ITEMS);
  const [category, setCategory] = React.useState<"all" | InboxCategory>("all");
  const [query, setQuery] = React.useState("");
  const [sheetItemId, setSheetItemId] = React.useState<string | null>(null);

  const visible = items.filter((item) => {
    const matchCat = category === "all" || item.category === category;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.title.zh.toLowerCase().includes(q) ||
      item.title.en.toLowerCase().includes(q) ||
      item.subtitle.zh.toLowerCase().includes(q) ||
      item.subtitle.en.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  const activeItem = items.find((i) => i.id === sheetItemId) ?? null;

  const markResolved = (id: string, resolved: boolean) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, resolved } : it)));
  };

  return (
    <div
      style={{
        backgroundColor: "var(--wui-bg-canvas)",
        color: "var(--wui-ink)",
        fontFamily: "var(--wui-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--wui-bg-elevated)",
          borderColor: "var(--wui-hairline)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <BambooChatMark className="h-6 w-6" />
            <h1 className="text-sm font-bold sm:text-base">
              {isZh ? "翠信分组审批收件箱" : "BambooTalk Grouped Inbox"}
            </h1>
          </div>
          <WuiBadge tone="brand">
            {isZh
              ? `待办 ${items.filter((i) => !i.resolved).length}`
              : `${items.filter((i) => !i.resolved).length} Pending`}
          </WuiBadge>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-4 px-4 py-5 sm:px-6">
        {/* Mobile Search & Segmented Category Filter */}
        <div className="space-y-3">
          <div className="relative">
            <Search
              size={15}
              style={{ color: "var(--wui-ink-muted)" }}
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isZh ? "搜索审批单、微应用或通知…" : "Search approvals, mini-apps, or alerts..."
              }
              style={{
                backgroundColor: "var(--wui-bg-surface)",
                color: "var(--wui-ink)",
                borderColor: "var(--wui-hairline)",
                borderRadius: "var(--wui-radius-md)",
              }}
              className="wui-ctrl wui-focus w-full border py-2.5 pr-4 pl-10 text-sm placeholder:text-[var(--wui-ink-muted)]"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", zh: "全部", en: "All" },
                { id: "approval", zh: "审批单", en: "Approvals" },
                { id: "miniapp", zh: "微应用", en: "Mini-Apps" },
                { id: "alert", zh: "系统通知", en: "Alerts" },
              ] as const
            ).map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  style={{
                    backgroundColor: active ? "var(--wui-brand)" : "var(--wui-bg-surface)",
                    color: active ? "var(--wui-ink-on-brand)" : "var(--wui-ink-secondary)",
                    borderColor: active ? "var(--wui-brand)" : "var(--wui-hairline)",
                    borderRadius: "var(--wui-radius-md)",
                  }}
                  className="wui-ctrl wui-focus cursor-pointer border px-3 py-1.5 text-xs font-semibold"
                >
                  {isZh ? tab.zh : tab.en}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grouped Hairline Inbox List */}
        {visible.length === 0 ? (
          <WuiCellGroup>
            <div className="flex flex-col items-center justify-center gap-3 px-4 py-12 text-center">
              <div className="text-sm font-semibold">
                {isZh ? "当前筛选下暂无消息条目" : "No inbox items match your filters"}
              </div>
              <p className="text-xs text-[var(--wui-ink-muted)]">
                {isZh
                  ? "清除关键词或切换分类以恢复全部收件箱。"
                  : "Clear search text or switch categories to restore all items."}
              </p>
              <WuiButton
                variant="primary"
                size="sm"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                }}
              >
                <RotateCcw size={13} />
                <span>{isZh ? "恢复全部列表" : "Reset Filters"}</span>
              </WuiButton>
            </div>
          </WuiCellGroup>
        ) : (
          <WuiCellGroup
            title={
              isZh
                ? `点击任意单元格唤起底部审批菜单（共 ${visible.length} 项）`
                : `Tap any hairline cell to open its ActionSheet (${visible.length} items)`
            }
          >
            {visible.map((item) => (
              <WuiCell
                key={item.id}
                title={item.title[locale]}
                subtitle={item.subtitle[locale]}
                value={item.time}
                leading={
                  <span
                    style={{
                      backgroundColor: item.resolved
                        ? "var(--wui-brand-soft)"
                        : "var(--wui-bg-active)",
                      color: item.resolved ? "var(--wui-brand-ink-soft)" : "var(--wui-ink)",
                      borderRadius: "var(--wui-radius-sm)",
                    }}
                    className="flex h-9 w-9 items-center justify-center"
                  >
                    {item.resolved ? (
                      <CheckCircle2 size={16} />
                    ) : item.category === "miniapp" ? (
                      <Smartphone size={16} />
                    ) : (
                      <FileText size={16} />
                    )}
                  </span>
                }
                trailing={
                  <WuiBadge tone={item.resolved ? "brand" : "orange"}>
                    {item.resolved ? (isZh ? "已处理" : "Done") : item.amountOrTag}
                  </WuiBadge>
                }
                showArrow
                onClick={() => setSheetItemId(item.id)}
              />
            ))}
          </WuiCellGroup>
        )}

        {/* Interactive Bottom ActionSheet for Selected Item */}
        <WuiActionSheet
          open={Boolean(activeItem)}
          title={activeItem ? `${activeItem.id} · ${activeItem.title[locale]}` : undefined}
          cancelLabel={isZh ? "取消" : "Cancel"}
          onClose={() => setSheetItemId(null)}
          actions={
            activeItem
              ? [
                  {
                    id: "resolve",
                    label: activeItem.resolved
                      ? isZh
                        ? "重新标为待处理"
                        : "Reopen as Pending"
                      : isZh
                        ? "同意并标为已处理"
                        : "Approve & Mark Done",
                    onSelect: () => markResolved(activeItem.id, !activeItem.resolved),
                  },
                  {
                    id: "forward",
                    label: isZh ? "转发至项目会话群" : "Forward to Team Chat",
                    onSelect: () => markResolved(activeItem.id, true),
                  },
                  {
                    id: "archive",
                    label: isZh ? "退回申请人修改" : "Return to Requester",
                    destructive: true,
                    onSelect: () => markResolved(activeItem.id, false),
                  },
                ]
              : []
          }
        />
      </main>
    </div>
  );
}
