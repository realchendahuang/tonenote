import { Bell, Calendar, FileCheck2, FolderKanban, QrCode, ScanLine, Wallet } from "lucide-react";
import * as React from "react";
import {
  BambooChatMark,
  WuiActionSheet,
  WuiBadge,
  WuiButton,
  WuiCell,
  WuiCellGroup,
} from "../primitives";

export default function WuiLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [statusNotice, setStatusNotice] = React.useState<string>("");
  const [activeTile, setActiveTile] = React.useState<string>("scan");

  const quickServices = [
    {
      id: "scan",
      icon: ScanLine,
      zh: "扫一扫",
      en: "Scan QR",
      descZh: "设备绑定与工单核销",
      descEn: "Device & ticket scan",
    },
    {
      id: "pay",
      icon: Wallet,
      zh: "报销收付",
      en: "Expense Pay",
      descZh: "差旅额度即时结算",
      descEn: "Instant travel payout",
    },
    {
      id: "approve",
      icon: FileCheck2,
      zh: "移动审批",
      en: "Approvals",
      descZh: "3 笔待处理采购单",
      descEn: "3 pending sign-offs",
    },
    {
      id: "schedule",
      icon: Calendar,
      zh: "日程同步",
      en: "Schedule",
      descZh: "15:00 跨端评审会",
      descEn: "15:00 Design sync",
    },
  ];

  const activeService = quickServices.find((s) => s.id === activeTile) ?? quickServices[0];

  return (
    <div
      style={{
        backgroundColor: "var(--wui-bg-canvas)",
        color: "var(--wui-ink)",
        fontFamily: "var(--wui-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Mobile Super-App Top Header */}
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
                {isZh ? "翠信微联 · BambooTalk" : "BambooTalk Super-App"}
              </h1>
              <p className="text-[11px] text-[var(--wui-ink-muted)]">
                {isZh
                  ? "移动优先分组工作台与微应用入口"
                  : "Mobile-first grouped services & messaging"}
              </p>
            </div>
          </div>
          <WuiButton variant="primary" size="sm" onClick={() => setSheetOpen(true)}>
            <QrCode size={14} />
            <span>{isZh ? "快捷操作" : "Quick Sheet"}</span>
          </WuiButton>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-5 px-4 py-5 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Column: Hero Wallet / Quick Mini-Services Grid */}
          <div className="space-y-4 lg:col-span-7">
            {/* Signature Emerald Card */}
            <div
              style={{
                backgroundColor: "var(--wui-brand)",
                color: "var(--wui-ink-on-brand)",
                borderRadius: "var(--wui-radius-lg)",
              }}
              className="p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold opacity-90">
                  {isZh ? "翠信工作区 · 今日值守" : "BambooTalk Workspace · Active"}
                </span>
                <span
                  style={{
                    backgroundColor: "var(--wui-brand-signature)",
                    color: "var(--wui-ink-on-signature)",
                    borderRadius: "var(--wui-radius-xs)",
                  }}
                  className="px-2 py-0.5 text-[11px] font-bold"
                >
                  {isZh ? "在线 4 项微应用" : "4 Mini-Apps"}
                </span>
              </div>
              <div className="mt-3 text-xl font-bold tracking-tight sm:text-2xl">
                {isZh
                  ? "以细线分组单元承载高频移动办公节奏"
                  : "Quiet Hairline Cells Built for Daily Mobile Velocity"}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed opacity-90">
                {isZh
                  ? `当前焦点微应用：${activeService.zh}（${activeService.descZh}）`
                  : `Selected mini-service: ${activeService.en} — ${activeService.descEn}`}
              </p>
            </div>

            {/* 4-Tile Mini-Service Launcher */}
            <WuiCellGroup title={isZh ? "常用微应用服务" : "Pinned Mini-Services"}>
              <div className="grid grid-cols-2 divide-x divide-y divide-[var(--wui-hairline)] sm:grid-cols-4 sm:divide-y-0">
                {quickServices.map((svc) => {
                  const Icon = svc.icon;
                  const selected = svc.id === activeTile;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => setActiveTile(svc.id)}
                      style={{
                        backgroundColor: selected
                          ? "var(--wui-brand-soft)"
                          : "var(--wui-bg-surface)",
                      }}
                      className="wui-ctrl wui-focus flex cursor-pointer flex-col items-center gap-2 p-4 text-center hover:bg-[var(--wui-bg-active)]"
                    >
                      <span
                        style={{
                          backgroundColor: selected
                            ? "var(--wui-brand-signature)"
                            : "var(--wui-bg-elevated)",
                          color: selected ? "var(--wui-ink-on-signature)" : "var(--wui-brand-ink)",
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
          </div>

          {/* Right Column: Hairline Grouped Activity & Live ActionSheet */}
          <div className="space-y-4 lg:col-span-5">
            <WuiCellGroup
              title={isZh ? "最近团队通知" : "Recent Grouped Notifications"}
              footer={
                statusNotice ||
                (isZh
                  ? "所有列表严格采用 1px 细线分隔与 48px 触控行高"
                  : "All rows use 1px hairlines and 48px touch heights")
              }
            >
              <WuiCell
                title={isZh ? "采购报销审批 · 华南组" : "Expense Approval · South"}
                subtitle={
                  isZh ? "林晨提交了 3,480 元差旅报销" : "Lin Chen submitted ¥3,480 receipt"
                }
                leading={
                  <span
                    style={{
                      backgroundColor: "var(--wui-brand-soft)",
                      color: "var(--wui-brand-ink-soft)",
                      borderRadius: "var(--wui-radius-sm)",
                    }}
                    className="flex h-9 w-9 items-center justify-center"
                  >
                    <FileCheck2 size={17} />
                  </span>
                }
                trailing={<WuiBadge tone="warn">3</WuiBadge>}
                showArrow
                onClick={() => setSheetOpen(true)}
              />
              <WuiCell
                title={isZh ? "微应用版本审核通知" : "Mini-App Release Notice"}
                subtitle={
                  isZh ? "v2.4.1 已通过无障碍对比度自动校验" : "v2.4.1 passed AA contrast check"
                }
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
                value="14:20"
                showArrow
                onClick={() =>
                  setStatusNotice(isZh ? "已查看 v2.4.1 审核回执" : "Viewed v2.4.1 release receipt")
                }
              />
              <WuiCell
                title={isZh ? "项目协作文件空间" : "Shared Project Docs"}
                subtitle={
                  isZh ? "更新了《2026 Q4 移动端组件规范》" : "Updated Q4 Mobile Component Spec"
                }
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
                  setStatusNotice(isZh ? "已打开团队文件空间" : "Opened shared project docs")
                }
              />
            </WuiCellGroup>

            <WuiActionSheet
              open={sheetOpen}
              title={isZh ? "翠信快捷微应用操作" : "BambooTalk Quick Actions"}
              cancelLabel={isZh ? "取消" : "Cancel"}
              onClose={() => setSheetOpen(false)}
              actions={[
                {
                  id: "approve-all",
                  label: isZh ? "批量通过待办审批 (3)" : "Approve All Pending (3)",
                  onSelect: () =>
                    setStatusNotice(isZh ? "已批量审批通过 3 条待办" : "Approved 3 pending items"),
                },
                {
                  id: "scan-login",
                  label: isZh ? "扫码登录桌面协作端" : "Scan to Sign In on Desktop",
                  onSelect: () => setStatusNotice(isZh ? "已启动相机扫码视图" : "QR scanner ready"),
                },
                {
                  id: "mute",
                  label: isZh ? "清除全部未读红点" : "Clear All Unread Badges",
                  destructive: true,
                  onSelect: () =>
                    setStatusNotice(isZh ? "已清空所有未读红点" : "Cleared all unread badges"),
                },
              ]}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
