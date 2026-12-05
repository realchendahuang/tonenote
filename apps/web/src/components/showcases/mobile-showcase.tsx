"use client";

import {
  ToneActionSheet,
  ToneBottomTabBar,
  type ToneBottomTabItem,
  ToneFluidTray,
  ToneMobileHeader,
  ToneSwipeRow,
} from "@registry/systems/brands/tone/extensions";
import {
  ToneAvatar,
  ToneBadge,
  ToneButton,
  ToneCard,
  ToneLocaleProvider,
  ToneMark,
  ToneMotionRoot,
  ToneProgress,
  ToneSegmentedControl,
  ToneSlider,
  ToneSwitch,
  ToneToaster,
  ToneTooltipProvider,
  useToneToast,
} from "@registry/systems/brands/tone/primitives";
import {
  Archive,
  Bell,
  CheckCircle2,
  Compass,
  Home,
  Layers,
  MoreHorizontal,
  Pin,
  Rocket,
  Settings,
  ShieldCheck,
  Trash2,
  Wifi,
} from "lucide-react";
import * as React from "react";

type Locale = "zh" | "en";
type PhoneTab = "feed" | "alerts" | "settings";
type TrayStep = "summary" | "canary" | "done";

interface FeedItem {
  id: string;
  titleZh: string;
  titleEn: string;
  subZh: string;
  subEn: string;
  time: string;
  pinned?: boolean;
  tone: "success" | "info" | "warning";
}

const INITIAL_FEED: readonly FeedItem[] = [
  {
    id: "m1",
    titleZh: "HKG 边缘节点灰度放量完成",
    titleEn: "HKG edge canary promoted",
    subZh: "v2.8.1 · P95 34ms",
    subEn: "v2.8.1 · P95 34ms",
    time: "2m",
    pinned: true,
    tone: "success",
  },
  {
    id: "m2",
    titleZh: "PR #418 已通过回归测试",
    titleEn: "PR #418 passed regression checks",
    subZh: "26/26 用例 · 林知夏",
    subEn: "26/26 checks · Alex Chen",
    time: "19m",
    tone: "info",
  },
  {
    id: "m3",
    titleZh: "NRT 节点延迟短暂升至 84ms",
    titleEn: "NRT edge latency peaked at 84ms",
    subZh: "自动限流已介入",
    subEn: "Auto rate-limit active",
    time: "41m",
    tone: "warning",
  },
  {
    id: "m4",
    titleZh: "SQLite WAL 连接池补丁待审批",
    titleEn: "WAL pool patch awaiting approval",
    subZh: "src/pool/sqlite-wal.ts",
    subEn: "src/pool/sqlite-wal.ts",
    time: "1h",
    tone: "info",
  },
];

function PhoneBezel({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="w-full max-w-[368px] rounded-[42px] border border-[var(--tone-border-strong)] bg-[var(--tone-neutral-950)] p-[7px] shadow-[var(--tone-shadow-lg)] dark:border-white/15">
        <div className="relative flex h-[640px] w-full flex-col overflow-hidden rounded-[35px] bg-[var(--tone-bg)] text-[var(--tone-ink)]">
          {/* iOS Status Bar + Dynamic Island */}
          <div className="flex shrink-0 items-center justify-between px-6 pt-3 pb-1.5 text-[11px] font-semibold">
            <span className="tone-tabular">9:41</span>
            <span
              aria-hidden="true"
              className="h-[22px] w-[86px] rounded-full bg-[#09090b] ring-1 ring-white/10"
            />
            <span className="inline-flex items-center gap-1.5 text-[var(--tone-ink-secondary)]">
              <Wifi size={12} />
              <span className="inline-flex h-[10px] w-[18px] items-center rounded-[3px] border border-current p-[1px]">
                <span className="h-full w-3 rounded-[1.5px] bg-current" />
              </span>
            </span>
          </div>

          <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>

          {/* Home Indicator */}
          <div className="flex shrink-0 justify-center bg-[var(--tone-bg)] pt-1.5 pb-2">
            <span className="h-1 w-28 rounded-full bg-[var(--tone-ink)]/20" />
          </div>
        </div>
      </div>
      <span
        style={{ fontFamily: "var(--tone-font-mono)" }}
        className="text-[11px] font-medium text-[var(--tone-ink-faint)]"
      >
        {label}
      </span>
    </div>
  );
}

function MobileShowcaseInner({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const { toast } = useToneToast();

  const [phoneTab, setPhoneTab] = React.useState<PhoneTab>("feed");
  const [feed, setFeed] = React.useState<FeedItem[]>(() => [...INITIAL_FEED]);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [haptics, setHaptics] = React.useState(true);
  const [glassOpacity, setGlassOpacity] = React.useState(72);

  // Second phone: Fluid Tray multi-step deploy flow
  const [trayStep, setTrayStep] = React.useState<TrayStep>("summary");
  const [canaryPct, setCanaryPct] = React.useState(25);
  const [autoRollback, setAutoRollback] = React.useState(true);

  const tabItems: ReadonlyArray<ToneBottomTabItem> = React.useMemo(
    () => [
      { id: "feed", label: isZh ? "动态" : "Feed", icon: <Home size={18} /> },
      {
        id: "alerts",
        label: isZh ? "通知" : "Alerts",
        icon: <Bell size={18} />,
        badge: feed.length,
      },
      { id: "settings", label: isZh ? "偏好" : "Settings", icon: <Settings size={18} /> },
    ],
    [feed.length, isZh]
  );

  const removeFeedItem = (id: string) => {
    const snapshot = feed;
    setFeed((prev) => prev.filter((item) => item.id !== id));
    toast({
      title: isZh ? "已归档通知" : "Notification archived",
      tone: "neutral",
      action: { label: isZh ? "撤销" : "Undo", onClick: () => setFeed(snapshot) },
    });
  };

  const togglePinItem = (id: string) => {
    setFeed((prev) =>
      prev.map((item) => (item.id === id ? { ...item, pinned: !item.pinned } : item))
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--tone-bg-recessed)",
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
        fontSize: "var(--tone-text-base)",
      }}
      className="@container flex min-h-full w-full flex-col items-center justify-center px-4 py-8 antialiased"
    >
      <div className="grid w-full max-w-[820px] grid-cols-1 place-items-center gap-8 @4xl:grid-cols-2">
        {/* Phone 1: Liquid Glass Navigation + Swipe Rows + Action Sheet */}
        <PhoneBezel
          label={isZh ? "导航 · 左滑手势 · 液态玻璃底栏" : "Nav · Swipe Rows · Floating TabBar"}
        >
          <ToneMobileHeader
            title={
              phoneTab === "feed"
                ? isZh
                  ? "动态"
                  : "Activity"
                : phoneTab === "alerts"
                  ? isZh
                    ? "通知"
                    : "Alerts"
                  : isZh
                    ? "偏好"
                    : "Settings"
            }
            align="left"
            glass
            left={<ToneMark className="h-5 w-5" />}
            right={
              <ToneButton
                variant="ghost"
                size="icon"
                aria-label={isZh ? "更多操作" : "More actions"}
                onClick={() => setSheetOpen(true)}
              >
                <MoreHorizontal size={16} />
              </ToneButton>
            }
          />

          <div className="tone-scrollbar flex-1 space-y-3 overflow-y-auto px-3.5 pt-3 pb-20">
            {phoneTab === "settings" ? (
              <div className="space-y-3">
                <ToneCard className="divide-y divide-[var(--tone-border-subtle)]">
                  <div className="flex items-center justify-between px-3.5 py-3">
                    <span className="text-xs font-medium">
                      {isZh ? "触感微反馈" : "Haptic feedback"}
                    </span>
                    <ToneSwitch checked={haptics} onCheckedChange={setHaptics} />
                  </div>
                  <div className="space-y-2 px-3.5 py-3">
                    <ToneSlider
                      label={isZh ? "玻璃透光度" : "Glass clarity"}
                      value={glassOpacity}
                      onValueChange={setGlassOpacity}
                      min={30}
                      max={95}
                      formatValue={(v) => `${v}%`}
                    />
                  </div>
                </ToneCard>
                <ToneButton
                  variant="outline"
                  size="md"
                  className="w-full"
                  onClick={() => setSheetOpen(true)}
                >
                  {isZh ? "打开底部操作表" : "Open Action Sheet"}
                </ToneButton>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between px-0.5 text-[11px] text-[var(--tone-ink-faint)]">
                  <span>{isZh ? "向左滑动条目试玩手势" : "Swipe rows left for actions"}</span>
                  {feed.length < INITIAL_FEED.length && (
                    <button
                      type="button"
                      onClick={() => setFeed([...INITIAL_FEED])}
                      className="cursor-pointer font-medium text-[var(--tone-accent-ink)]"
                    >
                      {isZh ? "重置" : "Reset"}
                    </button>
                  )}
                </div>

                <div className="space-y-2">
                  {feed.map((item) => (
                    <div
                      key={item.id}
                      className="overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)]"
                    >
                      <ToneSwipeRow
                        actions={[
                          {
                            id: "pin",
                            label: item.pinned ? (isZh ? "取消" : "Unpin") : isZh ? "置顶" : "Pin",
                            icon: <Pin size={14} />,
                            tone: "accent",
                            onClick: () => togglePinItem(item.id),
                          },
                          {
                            id: "archive",
                            label: isZh ? "归档" : "Archive",
                            icon: <Archive size={14} />,
                            tone: "destructive",
                            onClick: () => removeFeedItem(item.id),
                          },
                        ]}
                      >
                        <div className="flex items-start justify-between gap-2.5 bg-[var(--tone-bg-card)] px-3.5 py-3">
                          <div className="flex min-w-0 items-start gap-2.5">
                            <ToneAvatar name={item.titleEn} size="sm" />
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="truncate text-xs font-semibold text-[var(--tone-ink)]">
                                  {isZh ? item.titleZh : item.titleEn}
                                </span>
                                {item.pinned && (
                                  <Pin size={11} className="shrink-0 text-[var(--tone-accent)]" />
                                )}
                              </div>
                              <div className="mt-0.5 truncate text-[11px] text-[var(--tone-ink-muted)]">
                                {isZh ? item.subZh : item.subEn}
                              </div>
                            </div>
                          </div>
                          <div className="flex shrink-0 flex-col items-end gap-1">
                            <span className="tone-tabular text-[10px] text-[var(--tone-ink-faint)]">
                              {item.time}
                            </span>
                            <ToneBadge variant="plain" dot tone={item.tone}>
                              {item.tone === "success"
                                ? "OK"
                                : item.tone === "warning"
                                  ? "P95"
                                  : "PR"}
                            </ToneBadge>
                          </div>
                        </div>
                      </ToneSwipeRow>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-2 px-3">
            <div className="pointer-events-auto">
              <ToneBottomTabBar
                items={tabItems}
                activeId={phoneTab}
                onChange={(id) => setPhoneTab(id as PhoneTab)}
                position="static"
                variant="floating"
                locale={locale}
              />
            </div>
          </div>
        </PhoneBezel>

        {/* Phone 2: Family-style Single-Surface Height-Morphing Fluid Tray */}
        <PhoneBezel
          label={isZh ? "流体单表面形变托盘 (ToneFluidTray)" : "Height-Morphing Fluid Tray"}
        >
          <ToneMobileHeader
            title={isZh ? "发布控制" : "Release"}
            align="center"
            glass
            left={<Compass size={16} className="text-[var(--tone-ink-muted)]" />}
            right={<ToneBadge tone="secondary">v2.8.1</ToneBadge>}
          />

          <div className="flex flex-1 flex-col justify-between bg-[var(--tone-bg-recessed)] p-3.5">
            <div className="space-y-3">
              <ToneSegmentedControl<TrayStep>
                size="sm"
                value={trayStep}
                onChange={setTrayStep}
                ariaLabel={isZh ? "托盘步骤" : "Tray step"}
                options={[
                  { value: "summary", label: isZh ? "概览" : "Summary" },
                  { value: "canary", label: isZh ? "灰度" : "Canary" },
                  { value: "done", label: isZh ? "完成" : "Shipped" },
                ]}
              />

              <ToneCard className="space-y-2 p-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--tone-ink-muted)]">
                    {isZh ? "边缘健康度" : "Edge Health"}
                  </span>
                  <span className="tone-tabular font-semibold text-[var(--tone-success-ink)]">
                    99.98%
                  </span>
                </div>
                <ToneProgress
                  value={trayStep === "done" ? 100 : trayStep === "canary" ? canaryPct : 12}
                  size="sm"
                />
              </ToneCard>
            </div>

            {/* Inline Fluid Tray smoothly morphing height across steps */}
            <ToneFluidTray
              open
              placement="inline"
              surface="glass"
              viewKey={trayStep}
              title={
                trayStep === "summary"
                  ? isZh
                    ? "准备发布 v2.8.1"
                    : "Ship v2.8.1"
                  : trayStep === "canary"
                    ? isZh
                      ? "灰度比例与回滚"
                      : "Canary & Rollback"
                    : isZh
                      ? "发布已生效"
                      : "Release Live"
              }
              subtitle={
                trayStep === "summary"
                  ? "12 Edge Regions · 26/26 green"
                  : trayStep === "canary"
                    ? `${canaryPct}% traffic · auto-guard`
                    : "HKG · SIN · NRT · FRA"
              }
              onBack={
                trayStep === "canary"
                  ? () => setTrayStep("summary")
                  : trayStep === "done"
                    ? () => setTrayStep("canary")
                    : undefined
              }
              locale={locale}
            >
              {trayStep === "summary" && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5">
                      <div className="text-[10px] text-[var(--tone-ink-faint)]">P99</div>
                      <div className="tone-tabular mt-0.5 font-semibold">41ms</div>
                    </div>
                    <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5">
                      <div className="text-[10px] text-[var(--tone-ink-faint)]">RSS</div>
                      <div className="tone-tabular mt-0.5 font-semibold">−38%</div>
                    </div>
                  </div>
                  <ToneButton
                    variant="primary"
                    size="md"
                    className="w-full"
                    onClick={() => setTrayStep("canary")}
                  >
                    <Layers size={14} />
                    <span>{isZh ? "配置灰度策略" : "Configure Canary"}</span>
                  </ToneButton>
                </div>
              )}

              {trayStep === "canary" && (
                <div className="space-y-3.5">
                  <ToneSlider
                    label={isZh ? "初始切流比例" : "Initial Traffic"}
                    value={canaryPct}
                    onValueChange={setCanaryPct}
                    min={5}
                    max={100}
                    step={5}
                    formatValue={(v) => `${v}%`}
                  />
                  <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium">
                      <ShieldCheck size={13} className="text-[var(--tone-success)]" />
                      <span>{isZh ? "P99 异常自动回滚" : "Auto-rollback guard"}</span>
                    </span>
                    <ToneSwitch checked={autoRollback} onCheckedChange={setAutoRollback} />
                  </div>
                  <ToneButton
                    variant="primary"
                    size="md"
                    className="w-full"
                    onClick={() => {
                      setTrayStep("done");
                      toast({
                        title: isZh
                          ? `已按 ${canaryPct}% 灰度推送 v2.8.1`
                          : `Shipped v2.8.1 at ${canaryPct}%`,
                        tone: "success",
                      });
                    }}
                  >
                    <Rocket size={14} />
                    <span>{isZh ? "立即推送" : "Deploy Now"}</span>
                  </ToneButton>
                </div>
              )}

              {trayStep === "done" && (
                <div className="space-y-3 text-center">
                  <div className="mx-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--tone-success-soft)] text-[var(--tone-success-ink)]">
                    <CheckCircle2 size={20} />
                  </div>
                  <p className="text-xs text-[var(--tone-ink-secondary)]">
                    {isZh
                      ? `12 个边缘节点已同步，当前流量 ${canaryPct}%。`
                      : `Synced across 12 edge regions at ${canaryPct}% traffic.`}
                  </p>
                  <ToneButton
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => setTrayStep("summary")}
                  >
                    {isZh ? "返回概览" : "Back to Summary"}
                  </ToneButton>
                </div>
              )}
            </ToneFluidTray>
          </div>
        </PhoneBezel>
      </div>

      {/* Mobile Action Sheet */}
      <ToneActionSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={isZh ? "快捷操作" : "Quick Actions"}
        locale={locale}
        actions={[
          {
            id: "restore",
            label: isZh ? "恢复全部动态" : "Restore all feed items",
            icon: <Archive size={16} />,
            onSelect: () => {
              setFeed([...INITIAL_FEED]);
              toast({ title: isZh ? "已恢复通知列表" : "Feed restored", tone: "info" });
            },
          },
          {
            id: "clear",
            label: isZh ? "清空已读通知" : "Clear read notifications",
            icon: <Trash2 size={16} />,
            destructive: true,
            onSelect: () => {
              setFeed([]);
              toast({ title: isZh ? "已清空通知" : "Cleared notifications", tone: "neutral" });
            },
          },
        ]}
      />
    </div>
  );
}

export default function ToneMobileShowcase({ locale = "zh" }: { locale?: Locale }) {
  return (
    <ToneLocaleProvider locale={locale}>
      <ToneMotionRoot>
        <ToneTooltipProvider>
          <ToneToaster position="bottom-right">
            <MobileShowcaseInner locale={locale} />
          </ToneToaster>
        </ToneTooltipProvider>
      </ToneMotionRoot>
    </ToneLocaleProvider>
  );
}
