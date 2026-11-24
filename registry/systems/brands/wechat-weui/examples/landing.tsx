import {
  Bell,
  Calendar,
  Compass,
  CreditCard,
  FileCheck2,
  FolderKanban,
  Heart,
  MessageSquare,
  Package,
  Plus,
  QrCode,
  Receipt,
  ScanLine,
  Sparkles,
  TrainFront,
  Wallet,
} from "lucide-react";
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
  WuiTabBar,
  type WuiTabId,
  WuiToast,
} from "../primitives";

export default function WuiLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeTab, setActiveTab] = React.useState<WuiTabId>("discover");
  const [query, setQuery] = React.useState("");
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [payDialogOpen, setPayDialogOpen] = React.useState(false);
  const [toast, setToast] = React.useState<string | null>(null);
  const [unreadCount, setUnreadCount] = React.useState(3);
  const [selectedServiceId, setSelectedServiceId] = React.useState<string>("scan");
  const [momentLiked, setMomentLiked] = React.useState(false);

  const serviceGrid = [
    {
      id: "scan",
      icon: ScanLine,
      tone: "brand",
      zh: "扫一扫",
      en: "Scan QR",
      descZh: "会议签到与工单核销",
      descEn: "Check-in & QR scan",
    },
    {
      id: "expense",
      icon: Wallet,
      tone: "brand",
      zh: "差旅报销",
      en: "Expenses",
      descZh: "2 笔发票待一键入账",
      descEn: "2 receipts ready",
    },
    {
      id: "approve",
      icon: FileCheck2,
      tone: "orange",
      zh: "移动审批",
      en: "Approvals",
      descZh: "3 笔采购单待签核",
      descEn: "3 pending sign-offs",
    },
    {
      id: "schedule",
      icon: Calendar,
      tone: "link",
      zh: "会议预约",
      en: "Rooms",
      descZh: "15:00 3B 会议室已订",
      descEn: "15:00 Room 3B booked",
    },
    {
      id: "transit",
      icon: TrainFront,
      tone: "brand",
      zh: "企业出行",
      en: "Transit",
      descZh: "高铁电子票自动归集",
      descEn: "Rail e-ticket sync",
    },
    {
      id: "invoice",
      icon: Receipt,
      tone: "link",
      zh: "电子发票",
      en: "Invoices",
      descZh: "抬头校验与增值税归档",
      descEn: "VAT invoice vault",
    },
    {
      id: "parcel",
      icon: Package,
      tone: "orange",
      zh: "行政寄件",
      en: "Courier",
      descZh: "样机同城闪送追踪",
      descEn: "Same-day courier",
    },
    {
      id: "mini",
      icon: Sparkles,
      tone: "brand",
      zh: "小程序",
      en: "Mini-Apps",
      descZh: "最近使用 6 个轻应用",
      descEn: "6 recent mini-apps",
    },
  ] as const;

  const recentMiniApps = [
    { id: "ma1", glyph: "订", name: isZh ? "会议室预约" : "Rooms", tone: "brand" as const },
    { id: "ma2", glyph: "票", name: isZh ? "发票助手" : "VAT Vault", tone: "link" as const },
    { id: "ma3", glyph: "车", name: isZh ? "园区班车" : "Shuttle", tone: "orange" as const },
    { id: "ma4", glyph: "餐", name: isZh ? "食堂点餐" : "Canteen", tone: "brand" as const },
    { id: "ma5", glyph: "访", name: isZh ? "访客通行" : "Guest Pass", tone: "link" as const },
  ];

  const recentChats = [
    {
      id: "c1",
      avatar: "品",
      name: isZh ? "产品研发联调群 (12)" : "Product Sync (12)",
      preview: isZh ? "林晨：[审批卡片] 华南区差旅结算单 #402" : "Lin: [Card] Travel Claim #402",
      time: "14:25",
      unread: 2,
    },
    {
      id: "c2",
      avatar: "行",
      name: isZh ? "行政服务助手" : "Campus Services",
      preview: isZh ? "3B 会议室已为您保留至 16:30" : "Room 3B reserved until 16:30",
      time: "13:10",
      unread: 1,
    },
    {
      id: "c3",
      avatar: "周",
      name: isZh ? "周明 · 基础设施" : "Zhou Ming · Infra",
      preview: isZh ? "多活演练报告已上传共享文件夹" : "Failover report uploaded to files",
      time: "11:42",
      unread: 0,
    },
  ];

  const filteredServices = serviceGrid.filter((s) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return s.zh.toLowerCase().includes(q) || s.en.toLowerCase().includes(q);
  });

  const activeService = serviceGrid.find((s) => s.id === selectedServiceId) ?? serviceGrid[0];

  return (
    <div
      style={{
        backgroundColor: "var(--wui-bg-canvas)",
        color: "var(--wui-ink)",
        fontFamily: "var(--wui-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-10"
    >
      {/* Super-App Top Header */}
      <header
        style={{
          backgroundColor: "var(--wui-bg-elevated)",
          borderColor: "var(--wui-hairline)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <BambooChatMark className="h-7 w-7" />
            <div>
              <h1 className="text-sm font-bold sm:text-base">
                {isZh ? "翠信 · 服务与发现" : "BambooTalk · Services & Discover"}
              </h1>
              <p className="text-[11px] text-[var(--wui-ink-muted)]">
                {isZh
                  ? "消息、企业收付、小程序与移动审批入口"
                  : "Messaging, Corporate Wallet, Mini-Apps & Approvals"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            aria-label={isZh ? "发起快捷操作" : "Quick actions"}
            style={{
              backgroundColor: "var(--wui-bg-surface)",
              borderColor: "var(--wui-hairline)",
              borderRadius: "var(--wui-radius-pill)",
              color: "var(--wui-ink)",
            }}
            className="wui-ctrl wui-focus inline-flex h-8 cursor-pointer items-center gap-1.5 border px-3 text-xs font-semibold hover:bg-[var(--wui-bg-active)]"
          >
            <Plus size={14} />
            <span>{isZh ? "快捷入口" : "Quick Menu"}</span>
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-5 px-4 py-5 sm:px-6">
        <WuiToast message={toast} onClose={() => setToast(null)} />

        <WuiSearchBar
          value={query}
          onChange={setQuery}
          placeholder={
            isZh ? "搜索服务、小程序、聊天记录或联系人…" : "Search services, mini-apps, or chats…"
          }
        />

        {/* Recently Used Mini-Programs Tray */}
        <section>
          <WuiCellGroup title={isZh ? "最近使用的小程序" : "Recently Used Mini-Programs"}>
            <div className="grid grid-cols-5 gap-2 p-3">
              {recentMiniApps.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() =>
                    setToast(isZh ? `正在打开「${app.name}」小程序…` : `Launching ${app.name}…`)
                  }
                  className="wui-ctrl wui-focus flex cursor-pointer flex-col items-center gap-1.5 rounded-[8px] py-2 hover:bg-[var(--wui-bg-active)]"
                >
                  <span
                    style={{
                      backgroundColor:
                        app.tone === "orange"
                          ? "var(--wui-orange-soft)"
                          : app.tone === "link"
                            ? "var(--wui-bg-active)"
                            : "var(--wui-brand-soft)",
                      color:
                        app.tone === "orange"
                          ? "var(--wui-orange-ink)"
                          : app.tone === "link"
                            ? "var(--wui-link)"
                            : "var(--wui-brand-ink)",
                    }}
                    className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold"
                  >
                    {app.glyph}
                  </span>
                  <span className="truncate text-[11px] font-medium text-[var(--wui-ink-secondary)]">
                    {app.name}
                  </span>
                </button>
              ))}
            </div>
          </WuiCellGroup>
        </section>

        <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Column: Authentic Emerald Wallet Card + 8-Tile Services Grid */}
          <div className="space-y-4 lg:col-span-7">
            {/* Signature WeChat Services Green Pay/Wallet Strip */}
            <div
              style={{
                backgroundColor: "var(--wui-brand)",
                color: "var(--wui-ink-on-brand)",
                borderRadius: "var(--wui-radius-lg)",
              }}
              className="grid grid-cols-2 divide-x divide-white/15 p-5"
            >
              <button
                type="button"
                onClick={() => setPayDialogOpen(true)}
                className="flex cursor-pointer flex-col items-center gap-1.5 pr-4 text-center transition-opacity hover:opacity-90"
              >
                <QrCode size={26} strokeWidth={1.8} />
                <span className="text-sm font-bold">{isZh ? "收付款" : "Quick Pay"}</span>
                <span className="text-[11px] opacity-85">
                  {isZh ? "出示企业消费付款码" : "Show corporate QR code"}
                </span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setToast(
                    isZh
                      ? "差旅备用金余额 ¥18,420.50（已同步财务系统）"
                      : "Travel wallet balance ¥18,420.50 synced"
                  )
                }
                className="flex cursor-pointer flex-col items-center gap-1.5 pl-4 text-center transition-opacity hover:opacity-90"
              >
                <CreditCard size={26} strokeWidth={1.8} />
                <span className="text-sm font-bold">{isZh ? "企业钱包" : "Wallet"}</span>
                <span
                  style={{ fontFamily: "var(--wui-font-mono)" }}
                  className="wui-tabular text-xs font-semibold opacity-95"
                >
                  ¥18,420.50
                </span>
              </button>
            </div>

            {/* 4-Column Service Grid Inside Grouped Card */}
            <WuiCellGroup
              title={isZh ? "高频办公与生活服务" : "Pinned Services & Mini-Apps"}
              footer={
                isZh
                  ? `已选中「${activeService.zh}」— ${activeService.descZh}`
                  : `Selected "${activeService.en}" — ${activeService.descEn}`
              }
            >
              <div className="grid grid-cols-2 divide-x divide-y divide-[var(--wui-hairline)] sm:grid-cols-4">
                {filteredServices.map((svc) => {
                  const Icon = svc.icon;
                  const selected = svc.id === selectedServiceId;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => {
                        setSelectedServiceId(svc.id);
                        setToast(isZh ? `已打开微应用：${svc.zh}` : `Opened mini-app: ${svc.en}`);
                      }}
                      style={{
                        backgroundColor: selected
                          ? "var(--wui-brand-soft)"
                          : "var(--wui-bg-surface)",
                      }}
                      className="wui-ctrl wui-focus flex cursor-pointer flex-col items-center gap-2 px-3 py-4 text-center hover:bg-[var(--wui-bg-active)]"
                    >
                      <span
                        style={{
                          backgroundColor: selected
                            ? "var(--wui-brand-signature)"
                            : svc.tone === "orange"
                              ? "var(--wui-orange-soft)"
                              : svc.tone === "link"
                                ? "var(--wui-bg-active)"
                                : "var(--wui-brand-soft)",
                          color: selected
                            ? "var(--wui-ink-on-signature)"
                            : svc.tone === "orange"
                              ? "var(--wui-orange-ink)"
                              : svc.tone === "link"
                                ? "var(--wui-link)"
                                : "var(--wui-brand-ink)",
                          borderRadius: "var(--wui-radius-md)",
                        }}
                        className="flex h-10 w-10 items-center justify-center"
                      >
                        <Icon size={18} />
                      </span>
                      <span className="text-xs font-semibold text-[var(--wui-ink)]">
                        {isZh ? svc.zh : svc.en}
                      </span>
                    </button>
                  );
                })}
              </div>
            </WuiCellGroup>

            {/* Moments / Team Feed Card */}
            <WuiCellGroup title={isZh ? "团队动态圈精选" : "Team Moments Highlight"}>
              <div className="space-y-3 p-4">
                <div className="flex items-start gap-3">
                  <span
                    style={{
                      backgroundColor: "var(--wui-brand-signature)",
                      color: "var(--wui-ink-on-signature)",
                      borderRadius: "var(--wui-radius-sm)",
                    }}
                    className="flex h-9 w-9 shrink-0 items-center justify-center text-xs font-bold"
                  >
                    林
                  </span>
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span style={{ color: "var(--wui-link)" }} className="text-sm font-bold">
                        {isZh ? "林晨 · 深圳研发中心" : "Lin Chen · Shenzhen Studio"}
                      </span>
                      <span className="text-[11px] text-[var(--wui-ink-muted)]">
                        {isZh ? "12 分钟前" : "12m ago"}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--wui-ink)]">
                      {isZh
                        ? "华南园区 Q4 开放日物料与扫码签到台已布置完毕，下午两点欢迎各位同事带家属来 3 号楼中庭打卡体验！"
                        : "Q4 Open Day signage and QR check-in kiosks are ready in Building 3 Atrium — see everyone at 14:00!"}
                    </p>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[
                        { bg: "var(--wui-brand-soft)", label: isZh ? "中庭签到台" : "Atrium Desk" },
                        { bg: "var(--wui-orange-soft)", label: isZh ? "咖啡补给站" : "Coffee Bar" },
                        { bg: "var(--wui-bg-active)", label: isZh ? "演示体验区" : "Demo Booth" },
                      ].map((tile) => (
                        <div
                          key={tile.label}
                          style={{
                            backgroundColor: tile.bg,
                            borderRadius: "var(--wui-radius-xs)",
                          }}
                          className="flex h-16 items-end p-2 text-[10px] font-semibold text-[var(--wui-ink-secondary)]"
                        >
                          {tile.label}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] text-[var(--wui-ink-muted)]">
                        {momentLiked
                          ? isZh
                            ? "你、周明、陈静 等 15 人赞了"
                            : "Liked by You, Zhou Ming & 13 others"
                          : isZh
                            ? "周明、陈静 等 14 人赞了"
                            : "Liked by Zhou Ming & 13 others"}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <WuiButton
                          variant={momentLiked ? "primary" : "default"}
                          size="sm"
                          onClick={() => setMomentLiked((v) => !v)}
                        >
                          <Heart size={12} />
                          <span>
                            {momentLiked ? (isZh ? "已赞" : "Liked") : isZh ? "赞" : "Like"}
                          </span>
                        </WuiButton>
                        <WuiButton
                          variant="default"
                          size="sm"
                          onClick={() =>
                            setToast(isZh ? "已回复林晨的动态" : "Replied to Lin Chen's post")
                          }
                        >
                          <MessageSquare size={12} />
                          <span>{isZh ? "评论" : "Reply"}</span>
                        </WuiButton>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </WuiCellGroup>

            <WuiDialog
              open={payDialogOpen}
              title={isZh ? "企业差旅消费码" : "Corporate Expense Pay Code"}
              body={
                isZh
                  ? "单笔限额 ¥2,000，刷码支付后将自动拉取电子发票并回填至本月报销单。"
                  : "Single-use limit ¥2,000. Receipts and VAT invoices sync automatically to your monthly expense report."
              }
              cancelLabel={isZh ? "关闭" : "Close"}
              confirmLabel={isZh ? "刷新付款码" : "Refresh Code"}
              onCancel={() => setPayDialogOpen(false)}
              onConfirm={() => {
                setPayDialogOpen(false);
                setToast(isZh ? "已刷新 60 秒动态付款码" : "Refreshed 60s dynamic QR code");
              }}
            />
          </div>

          {/* Right Column: Switchable Mobile Shell (Chats / Discover / Me) + TabBar */}
          <div className="space-y-4 lg:col-span-5">
            {activeTab === "chats" ? (
              <WuiCellGroup title={isZh ? "最近聊天会话" : "Recent Chats"}>
                {recentChats.map((chat) => (
                  <WuiCell
                    key={chat.id}
                    title={chat.name}
                    subtitle={chat.preview}
                    value={chat.time}
                    leading={
                      <span
                        style={{
                          backgroundColor: "var(--wui-brand-soft)",
                          color: "var(--wui-brand-ink)",
                          borderRadius: "var(--wui-radius-sm)",
                        }}
                        className="flex h-10 w-10 items-center justify-center text-sm font-bold"
                      >
                        {chat.avatar}
                      </span>
                    }
                    trailing={
                      chat.unread > 0 ? <WuiBadge tone="warn">{chat.unread}</WuiBadge> : undefined
                    }
                    onClick={() => {
                      setUnreadCount(0);
                      setToast(isZh ? `已进入会话：${chat.name}` : `Opened chat: ${chat.name}`);
                    }}
                  />
                ))}
              </WuiCellGroup>
            ) : (
              <>
                <WuiCellGroup title={isZh ? "发现与动态" : "Discover"}>
                  <WuiCell
                    title={isZh ? "团队动态圈" : "Team Moments"}
                    subtitle={
                      isZh ? "林晨更新了深圳研发中心开放日相册" : "Lin posted Shenzhen studio album"
                    }
                    leading={
                      <span
                        style={{
                          backgroundColor: "var(--wui-brand-soft)",
                          color: "var(--wui-brand-ink)",
                          borderRadius: "var(--wui-radius-sm)",
                        }}
                        className="flex h-9 w-9 items-center justify-center"
                      >
                        <Compass size={17} />
                      </span>
                    }
                    trailing={<WuiBadge tone="warn">{isZh ? "新动态" : "New"}</WuiBadge>}
                    showArrow
                    onClick={() => setToast(isZh ? "已查看团队最新动态" : "Opened Team Moments")}
                  />
                  <WuiCell
                    title={isZh ? "扫一扫 · 二维码与单据" : "Scan QR & Receipts"}
                    leading={
                      <span
                        style={{
                          backgroundColor: "var(--wui-bg-active)",
                          color: "var(--wui-link)",
                          borderRadius: "var(--wui-radius-sm)",
                        }}
                        className="flex h-9 w-9 items-center justify-center"
                      >
                        <ScanLine size={17} />
                      </span>
                    }
                    showArrow
                    onClick={() => setSheetOpen(true)}
                  />
                </WuiCellGroup>

                <WuiCellGroup title={isZh ? "企业轻应用通知" : "Workspace Updates"}>
                  <WuiCell
                    title={isZh ? "采购报销审批 · 华南组" : "Expense Approval · South"}
                    subtitle={isZh ? "3 笔差旅报销单待处理" : "3 travel claims waiting"}
                    leading={
                      <span
                        style={{
                          backgroundColor: "var(--wui-orange-soft)",
                          color: "var(--wui-orange-ink)",
                          borderRadius: "var(--wui-radius-sm)",
                        }}
                        className="flex h-9 w-9 items-center justify-center"
                      >
                        <Bell size={17} />
                      </span>
                    }
                    trailing={<WuiBadge tone="orange">3</WuiBadge>}
                    showArrow
                    onClick={() => setSheetOpen(true)}
                  />
                  <WuiCell
                    title={isZh ? "项目共享文档空间" : "Shared Project Drive"}
                    subtitle={isZh ? "2026 Q4 移动发布排期表.xlsx" : "Q4 Mobile Release Plan.xlsx"}
                    leading={
                      <span
                        style={{
                          backgroundColor: "var(--wui-bg-active)",
                          color: "var(--wui-link)",
                          borderRadius: "var(--wui-radius-sm)",
                        }}
                        className="flex h-9 w-9 items-center justify-center"
                      >
                        <FolderKanban size={17} />
                      </span>
                    }
                    value="11:05"
                    showArrow
                    onClick={() =>
                      setToast(isZh ? "已打开项目共享文件空间" : "Opened shared drive")
                    }
                  />
                </WuiCellGroup>
              </>
            )}

            {/* Authentic Bottom 4-Item Super-App TabBar */}
            <WuiTabBar
              locale={locale}
              activeTab={activeTab}
              onChange={setActiveTab}
              unreadChats={unreadCount}
            />

            <WuiActionSheet
              open={sheetOpen}
              title={isZh ? "快捷微应用与会话操作" : "Quick Super-App Actions"}
              cancelLabel={isZh ? "取消" : "Cancel"}
              onClose={() => setSheetOpen(false)}
              actions={[
                {
                  id: "approve-all",
                  label: isZh ? "批量通过待办审批 (3)" : "Approve All Pending (3)",
                  onSelect: () =>
                    setToast(isZh ? "已批量审批通过 3 条待办" : "Approved 3 pending items"),
                },
                {
                  id: "scan-login",
                  label: isZh ? "扫码登录桌面版翠信" : "Scan to Sign In on Desktop",
                  onSelect: () => setToast(isZh ? "相机扫码视图已就绪" : "QR scanner ready"),
                },
                {
                  id: "clear-unread",
                  label: isZh ? "一键清除全部未读红点" : "Clear All Unread Badges",
                  destructive: true,
                  onSelect: () => {
                    setUnreadCount(0);
                    setToast(isZh ? "已清空所有未读提醒" : "Cleared all unread badges");
                  },
                },
              ]}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
