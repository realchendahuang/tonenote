import { CheckCircle2, Clock, FileText, RotateCcw, ShieldAlert, Smartphone } from "lucide-react";
import * as React from "react";
import {
  BambooChatMark,
  WuiActionSheet,
  WuiBadge,
  WuiButton,
  WuiCell,
  WuiCellGroup,
  WuiDialog,
  WuiSearchBar,
  WuiToast,
} from "../primitives";

type InboxCategory = "approval" | "miniapp" | "alert";

interface InboxItem {
  id: string;
  category: InboxCategory;
  title: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  detail: { zh: string; en: string };
  dept: string;
  time: string;
  amountOrTag: string;
  resolved: boolean;
}

const INITIAL_ITEMS: InboxItem[] = [
  {
    id: "AP-8041",
    category: "approval",
    title: { zh: "差旅报销审批 · 深圳-上海", en: "Travel Reimbursement · SZ-SH" },
    subtitle: { zh: "申请人：林晨 · 研发效能组", en: "By Lin Chen · Platform Ops" },
    detail: {
      zh: "含往返高铁二等座、3 晚商务住宿与客户现场打车电子发票，所有票据均已通过税务真伪校验。",
      en: "Includes high-speed rail tickets, 3 hotel nights, and verified e-invoices for client onsite support.",
    },
    dept: "Platform Ops",
    time: "14:28",
    amountOrTag: "¥3,480",
    resolved: false,
  },
  {
    id: "MA-204",
    category: "miniapp",
    title: { zh: "会议室预约微应用权限更新", en: "Room Booking Mini-App Scope" },
    subtitle: { zh: "请求读取企业日历与访客二维码", en: "Requests calendar & visitor QR access" },
    detail: {
      zh: "版本 v2.4.1 新增「提前 10 分钟扫码签到释放未占用会议室」能力，仅申请只读日历空忙状态。",
      en: "Release v2.4.1 adds 10-minute QR check-in to release ghost bookings using read-only calendar free/busy scope.",
    },
    dept: "Workplace IT",
    time: "13:50",
    amountOrTag: "v2.4.1",
    resolved: false,
  },
  {
    id: "AL-909",
    category: "alert",
    title: { zh: "华东消息网关延迟恢复通告", en: "East Relay Latency Restored" },
    subtitle: { zh: "P99 回落至 38ms，全量消息无积压", en: "P99 down to 38ms, zero queue backlog" },
    detail: {
      zh: "上海可用区边缘节点已完成 BGP 线路切换，群消息推送与媒体缩略图加载恢复至基线水平。",
      en: "Shanghai edge nodes completed BGP route failover; group delivery and media thumbnails are back to baseline.",
    },
    dept: "SRE Watch",
    time: "12:15",
    amountOrTag: "OK",
    resolved: true,
  },
  {
    id: "AP-8038",
    category: "approval",
    title: { zh: "年度云对象存储扩容申请", en: "Annual Object Storage Expansion" },
    subtitle: { zh: "申请人：周明 · 基础设施部", en: "By Zhou Ming · Infra Team" },
    detail: {
      zh: "用于归档 Q4 客户联调录屏与自动化测试产物，预算归属 2026 年度基础设施专项科目。",
      en: "Covers Q4 integration recordings and CI artifacts under the approved FY26 infrastructure budget line.",
    },
    dept: "Core Infra",
    time: "10:42",
    amountOrTag: "¥12,000",
    resolved: false,
  },
  {
    id: "MA-198",
    category: "miniapp",
    title: { zh: "企业班车时刻表小程序发布", en: "Campus Shuttle Schedule Mini-App" },
    subtitle: {
      zh: "新增晚间 21:00 班次实时到站提醒",
      en: "Added 21:00 evening bus live ETA alerts",
    },
    detail: {
      zh: "支持一键订阅常乘线路并在发车前 15 分钟发送服务通知卡片，覆盖深圳/杭州园区。",
      en: "Lets staff subscribe to regular routes with 15-minute departure cards across Shenzhen and Hangzhou campuses.",
    },
    dept: "Admin Services",
    time: "09:15",
    amountOrTag: "v1.8",
    resolved: true,
  },
];

export default function WuiWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [items, setItems] = React.useState<InboxItem[]>(INITIAL_ITEMS);
  const [category, setCategory] = React.useState<"all" | InboxCategory>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("AP-8041");
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [rejectDialogOpen, setRejectDialogOpen] = React.useState(false);
  const [toast, setToast] = React.useState<string | null>(null);

  const visible = items.filter((item) => {
    const matchCat = category === "all" || item.category === category;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.id.toLowerCase().includes(q) ||
      item.title.zh.toLowerCase().includes(q) ||
      item.title.en.toLowerCase().includes(q) ||
      item.subtitle.zh.toLowerCase().includes(q) ||
      item.subtitle.en.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  const activeItem = items.find((i) => i.id === selectedId) ?? visible[0] ?? items[0];

  const markResolved = (id: string, resolved: boolean, msg: string) => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, resolved } : it)));
    setToast(msg);
  };

  const pendingCount = items.filter((i) => !i.resolved).length;

  return (
    <div
      style={{
        backgroundColor: "var(--wui-bg-canvas)",
        color: "var(--wui-ink)",
        fontFamily: "var(--wui-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-8"
    >
      <header
        style={{
          backgroundColor: "var(--wui-bg-elevated)",
          borderColor: "var(--wui-hairline)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <BambooChatMark className="h-6 w-6" />
            <div>
              <h1 className="text-sm font-bold sm:text-base">
                {isZh ? "翠信分组审批收件箱" : "BambooTalk Grouped Approval Inbox"}
              </h1>
              <p className="text-[11px] text-[var(--wui-ink-muted)]">
                {isZh ? "移动端分组列表与单据签核" : "Grouped mobile queue with instant sign-off"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <WuiBadge tone={pendingCount > 0 ? "orange" : "brand"}>
              {isZh ? `待办 ${pendingCount}` : `${pendingCount} Pending`}
            </WuiBadge>
            <WuiButton variant="default" size="sm" onClick={() => setSheetOpen(true)}>
              {isZh ? "批量操作" : "More Actions"}
            </WuiButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-4 px-4 py-5 sm:px-6">
        <WuiToast message={toast} onClose={() => setToast(null)} />

        {/* Search & Segmented Category Filter */}
        <div className="space-y-3">
          <WuiSearchBar
            value={query}
            onChange={setQuery}
            placeholder={
              isZh ? "搜索审批单号、申请人或微应用…" : "Search request ID, sender, or mini-app…"
            }
          />

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", zh: `全部 (${items.length})`, en: `All (${items.length})` },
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

        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
          {/* Left: Grouped Hairline Inbox List */}
          <div className="min-w-0 lg:col-span-7">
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
                    ? `待处理与已归档列表（共 ${visible.length} 项）`
                    : `Grouped Queue (${visible.length} items)`
                }
              >
                {visible.map((item) => {
                  const selected = item.id === activeItem.id;
                  return (
                    <div
                      key={item.id}
                      style={{
                        backgroundColor: selected ? "var(--wui-brand-soft)" : "transparent",
                      }}
                    >
                      <WuiCell
                        title={item.title[locale]}
                        subtitle={item.subtitle[locale]}
                        value={item.time}
                        leading={
                          <span
                            style={{
                              backgroundColor: item.resolved
                                ? "var(--wui-brand-soft)"
                                : item.category === "alert"
                                  ? "var(--wui-warn-soft)"
                                  : "var(--wui-bg-active)",
                              color: item.resolved
                                ? "var(--wui-brand-ink-soft)"
                                : item.category === "alert"
                                  ? "var(--wui-warn-ink)"
                                  : "var(--wui-ink)",
                              borderRadius: "var(--wui-radius-sm)",
                            }}
                            className="flex h-9 w-9 items-center justify-center"
                          >
                            {item.resolved ? (
                              <CheckCircle2 size={16} />
                            ) : item.category === "miniapp" ? (
                              <Smartphone size={16} />
                            ) : item.category === "alert" ? (
                              <ShieldAlert size={16} />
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
                        onClick={() => setSelectedId(item.id)}
                      />
                    </div>
                  );
                })}
              </WuiCellGroup>
            )}
          </div>

          {/* Right: Selected Approval Card & Native Sheet/Dialog Controls */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <WuiCellGroup title={isZh ? "单据详情与签核" : "Request Detail & Sign-Off"}>
              <div className="space-y-4 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div
                      style={{ fontFamily: "var(--wui-font-mono)", color: "var(--wui-ink-muted)" }}
                      className="text-[11px] font-semibold"
                    >
                      {activeItem.id} · {activeItem.dept}
                    </div>
                    <h2 className="mt-1 text-base font-bold text-[var(--wui-ink)]">
                      {activeItem.title[locale]}
                    </h2>
                  </div>
                  <WuiBadge tone={activeItem.resolved ? "brand" : "orange"}>
                    {activeItem.resolved ? (isZh ? "已通过" : "Approved") : activeItem.amountOrTag}
                  </WuiBadge>
                </div>

                <div className="flex items-center gap-2 text-xs text-[var(--wui-ink-muted)]">
                  <Clock size={13} />
                  <span>
                    {activeItem.subtitle[locale]} · {activeItem.time}
                  </span>
                </div>

                <p className="text-xs leading-relaxed text-[var(--wui-ink-secondary)]">
                  {activeItem.detail[locale]}
                </p>

                <div className="flex flex-wrap gap-2 border-t border-[var(--wui-hairline)] pt-3">
                  <WuiButton
                    variant="primary"
                    size="md"
                    className="flex-1"
                    onClick={() =>
                      markResolved(
                        activeItem.id,
                        !activeItem.resolved,
                        activeItem.resolved
                          ? isZh
                            ? `已重新打开单据 ${activeItem.id}`
                            : `Reopened ${activeItem.id}`
                          : isZh
                            ? `已同意并签核 ${activeItem.id}`
                            : `Approved ${activeItem.id}`
                      )
                    }
                  >
                    {activeItem.resolved
                      ? isZh
                        ? "重新标为待办"
                        : "Reopen"
                      : isZh
                        ? "同意并签核"
                        : "Approve"}
                  </WuiButton>
                  <WuiButton variant="default" size="md" onClick={() => setRejectDialogOpen(true)}>
                    {isZh ? "退回补充" : "Return"}
                  </WuiButton>
                </div>
              </div>
            </WuiCellGroup>

            <WuiDialog
              open={rejectDialogOpen}
              title={isZh ? `退回单据 ${activeItem.id}？` : `Return ${activeItem.id}?`}
              body={
                isZh
                  ? "退回后将通过翠信服务通知告知申请人补充附件，状态重置为待处理。"
                  : "The requester will receive a service notification to update attachments and resubmit."
              }
              cancelLabel={isZh ? "取消" : "Cancel"}
              confirmLabel={isZh ? "确认退回" : "Confirm Return"}
              destructive
              onCancel={() => setRejectDialogOpen(false)}
              onConfirm={() => {
                setRejectDialogOpen(false);
                markResolved(
                  activeItem.id,
                  false,
                  isZh ? `已退回 ${activeItem.id} 给申请人` : `Returned ${activeItem.id} to sender`
                );
              }}
            />

            <WuiActionSheet
              open={sheetOpen}
              title={`${activeItem.id} · ${activeItem.title[locale]}`}
              cancelLabel={isZh ? "取消" : "Cancel"}
              onClose={() => setSheetOpen(false)}
              actions={[
                {
                  id: "approve-all",
                  label: isZh ? "全部待办一键通过" : "Approve All Pending Items",
                  onSelect: () => {
                    setItems((prev) => prev.map((it) => ({ ...it, resolved: true })));
                    setToast(isZh ? "已批量同意全部待办单据" : "All pending items approved");
                  },
                },
                {
                  id: "forward",
                  label: isZh ? "转发当前单据至项目群" : "Forward Card to Team Chat",
                  onSelect: () =>
                    setToast(
                      isZh
                        ? `已转发 ${activeItem.id} 至产品研发联调群`
                        : `Forwarded ${activeItem.id} to Product Sync`
                    ),
                },
                {
                  id: "reset",
                  label: isZh ? "重置示例数据" : "Reset Sample Queue",
                  destructive: true,
                  onSelect: () => {
                    setItems(INITIAL_ITEMS);
                    setToast(isZh ? "已恢复初始待办队列" : "Queue reset");
                  },
                },
              ]}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
