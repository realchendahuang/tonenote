import {
  ArrowUpRight,
  CheckCircle2,
  Monitor,
  Rocket,
  Smartphone,
  TabletSmartphone,
  TrendingUp,
} from "lucide-react";
import * as React from "react";
import { TdsBanner, TdsButton, TdsCard, TdsHeadMenu, TdsTag } from "../primitives";

type TerminalKind = "web" | "h5" | "mini";

const MONTHLY_STATS = [
  { month: "May", web: 62, mini: 48 },
  { month: "Jun", web: 70, mini: 56 },
  { month: "Jul", web: 68, mini: 64 },
  { month: "Aug", web: 78, mini: 72 },
  { month: "Sep", web: 84, mini: 81 },
  { month: "Oct", web: 92, mini: 95 },
] as const;

const TERMINAL_PREVIEWS: Record<
  TerminalKind,
  {
    title: { zh: string; en: string };
    orderNo: string;
    subtitle: { zh: string; en: string };
    activeApps: string;
    sla: string;
    actionLabel: { zh: string; en: string };
    isMobile: boolean;
  }
> = {
  web: {
    title: { zh: "Web 桌面运营控制台", en: "Web Operations Console" },
    orderNo: "HG-WEB-202610",
    subtitle: {
      zh: "华东仓储履约大盘 · 支持多条件批量派单与 SLA 实时告警",
      en: "East APAC fulfillment hub with batch dispatch and real-time SLA watch",
    },
    activeApps: "142 Apps",
    sla: "99.96%",
    actionLabel: { zh: "批量派发今日工单", en: "Dispatch Daily Batch" },
    isMobile: false,
  },
  h5: {
    title: { zh: "Mobile H5 移动巡检页", en: "Mobile H5 Field Portal" },
    orderNo: "HG-H5-4891",
    subtitle: {
      zh: "面向合作服务商的免安装移动签收与拍照回传入口",
      en: "Zero-install mobile receipt sign-off and photo proof portal for partners",
    },
    activeApps: "86 Flows",
    sla: "99.92%",
    actionLabel: { zh: "确认到场并上传回执", en: "Confirm Arrival" },
    isMobile: true,
  },
  mini: {
    title: { zh: "微信小程序 · 现场审批端", en: "Mini-Program · Field Sign-Off" },
    orderNo: "HG-MP-64120",
    subtitle: {
      zh: "一键扫码核销设备工单，支持离线暂存与弱网自动续传",
      en: "Instant QR scan verification with offline drafts and automatic retry",
    },
    activeApps: "64 Mini-Apps",
    sla: "99.98%",
    actionLabel: { zh: "扫码核销并完工", en: "Scan & Complete" },
    isMobile: true,
  },
};

export default function TdsLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [terminal, setTerminal] = React.useState<TerminalKind>("mini");
  const [selectedMonthIdx, setSelectedMonthIdx] = React.useState(5);
  const [actionToast, setActionToast] = React.useState<string | null>(null);

  const preview = TERMINAL_PREVIEWS[terminal];
  const activeMonth = MONTHLY_STATS[selectedMonthIdx];

  return (
    <div
      style={{
        backgroundColor: "var(--tds-bg-page)",
        color: "var(--tds-ink)",
        fontFamily: "var(--tds-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-10"
    >
      <TdsHeadMenu
        locale={locale}
        active="dashboard"
        rightSlot={
          <TdsButton
            variant="base"
            size="sm"
            onClick={() =>
              setActionToast(
                isZh
                  ? `已向 ${preview.title.zh} 发起新一轮灰度构建检查`
                  : `Queued new canary build check for ${preview.title.en}`
              )
            }
          >
            <Rocket size={13} />
            <span>{isZh ? "发起跨端发布" : "New Release"}</span>
          </TdsButton>
        }
      />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        {actionToast ? (
          <TdsBanner
            tone="success"
            title={isZh ? "操作已受理" : "Action Queued"}
            message={actionToast}
          />
        ) : null}

        {/* Section 1: Signature TDesign Starter 4-Card KPI Row (Solid #0052D9 Hero Card + 3 White Cards) */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Iconic TDesign Starter Solid Brand Blue KPI Card */}
          <div
            style={{
              backgroundColor: "var(--tds-brand)",
              color: "var(--tds-ink-on-brand)",
              borderRadius: "var(--tds-radius-md)",
            }}
            className="flex flex-col justify-between p-5"
          >
            <div className="flex items-center justify-between text-xs opacity-90">
              <span>{isZh ? "总交易与审批额 (元)" : "Total Processed Volume"}</span>
              <TrendingUp size={15} />
            </div>
            <div className="tds-tabular mt-3 font-mono text-2xl font-bold sm:text-3xl">
              ¥28,426.90k
            </div>
            <div className="mt-4 flex items-end justify-between gap-2">
              <span className="text-xs opacity-90">
                {isZh ? "较上周 +20.5%" : "+20.5% vs last week"}
              </span>
              <div className="flex items-end gap-1" aria-hidden="true">
                {[12, 18, 15, 22, 26, 30].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h}px`, backgroundColor: "var(--tds-ink-on-brand)" }}
                    className="w-1.5 rounded-[1px] opacity-80"
                  />
                ))}
              </div>
            </div>
          </div>

          {[
            {
              label: { zh: "小程序日活工单", en: "Mini-App Daily Orders" },
              value: "64,120",
              delta: "+14.2%",
              tone: "success" as const,
              sub: { zh: "平均核销耗时 1.8s", en: "Avg scan 1.8s" },
            },
            {
              label: { zh: "跨端接入应用数", en: "Connected Terminals" },
              value: "292",
              delta: "+18",
              tone: "brand" as const,
              sub: { zh: "覆盖 Web / H5 / 小程序", en: "Web · H5 · Mini-App" },
            },
            {
              label: { zh: "当前灰度发布批次", en: "Active Rollout Batches" },
              value: "7",
              delta: "99.96% SLA",
              tone: "warning" as const,
              sub: { zh: "2 项处于 60% 放量观察", en: "2 at 60% canary" },
            },
          ].map((kpi) => (
            <TdsCard key={kpi.label.en} className="flex flex-col justify-between p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-[var(--tds-ink-muted)]">{kpi.label[locale]}</span>
                <TdsTag tone={kpi.tone}>{kpi.delta}</TdsTag>
              </div>
              <div className="tds-tabular mt-3 font-mono text-2xl font-bold text-[var(--tds-ink)]">
                {kpi.value}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[var(--tds-stroke)] pt-2.5 text-xs text-[var(--tds-ink-muted)]">
                <span>{kpi.sub[locale]}</span>
                <ArrowUpRight size={13} style={{ color: "var(--tds-brand-ink)" }} />
              </div>
            </TdsCard>
          ))}
        </section>

        {/* Section 2: Cross-Terminal Monthly Volume Chart + Interactive Live Device Frame */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Grouped Web vs Mini-Program Bar Chart */}
          <TdsCard className="space-y-4 p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h1 className="text-base font-bold text-[var(--tds-ink)]">
                  {isZh ? "Web 与小程序双端请求对比" : "Web vs Mini-Program Volume"}
                </h1>
                <p className="mt-0.5 text-xs text-[var(--tds-ink-muted)]">
                  {isZh
                    ? "点击任意月份柱组查看当月双端处理占比"
                    : "Click any month pair to inspect terminal breakdown"}
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    style={{ backgroundColor: "var(--tds-brand)" }}
                    className="h-2.5 w-2.5 rounded-[2px]"
                  />
                  <span>Web</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    style={{ backgroundColor: "var(--tds-success)" }}
                    className="h-2.5 w-2.5 rounded-[2px]"
                  />
                  <span>{isZh ? "小程序" : "Mini-App"}</span>
                </span>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--tds-bg-secondary)",
                borderRadius: "var(--tds-radius-md)",
              }}
              className="grid h-48 grid-cols-6 items-end gap-3 p-4"
            >
              {MONTHLY_STATS.map((item, idx) => {
                const active = idx === selectedMonthIdx;
                return (
                  <button
                    key={item.month}
                    type="button"
                    onClick={() => setSelectedMonthIdx(idx)}
                    style={{
                      backgroundColor: active ? "var(--tds-brand-soft)" : "transparent",
                      borderRadius: "var(--tds-radius-sm)",
                    }}
                    className="tds-ctrl tds-focus flex h-full cursor-pointer flex-col items-center justify-end gap-2 p-1.5"
                  >
                    <div className="flex h-32 w-full items-end justify-center gap-1.5">
                      <div
                        style={{
                          height: `${item.web}%`,
                          backgroundColor: "var(--tds-brand)",
                          borderRadius: "var(--tds-radius-sm) var(--tds-radius-sm) 0 0",
                        }}
                        className="w-3 sm:w-4"
                      />
                      <div
                        style={{
                          height: `${item.mini}%`,
                          backgroundColor: "var(--tds-success)",
                          borderRadius: "var(--tds-radius-sm) var(--tds-radius-sm) 0 0",
                        }}
                        className="w-3 sm:w-4"
                      />
                    </div>
                    <span
                      style={{
                        fontFamily: "var(--tds-font-mono)",
                        color: active ? "var(--tds-brand-ink)" : "var(--tds-ink-muted)",
                      }}
                      className="text-[11px] font-semibold"
                    >
                      {item.month}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="tds-tabular flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tds-stroke)] pt-3 text-xs">
              <span className="font-semibold text-[var(--tds-ink)]">
                {activeMonth.month} 2026 · {isZh ? "月度双端履约" : "Monthly Fulfillment"}
              </span>
              <div className="flex items-center gap-3 font-mono">
                <span style={{ color: "var(--tds-brand-ink)" }}>Web: {activeMonth.web}.4k</span>
                <span style={{ color: "var(--tds-success-ink)" }}>Mini: {activeMonth.mini}.8k</span>
              </div>
            </div>
          </TdsCard>

          {/* Right: Live Multi-Terminal Order Card Switcher */}
          <TdsCard className="space-y-4 p-6 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[var(--tds-ink)]">
                {isZh ? "多端业务卡片实时预览" : "Live Multi-Terminal Preview"}
              </h2>
              <div className="flex items-center gap-1">
                {(
                  [
                    { id: "web", icon: Monitor, zh: "Web", en: "Web" },
                    { id: "h5", icon: TabletSmartphone, zh: "H5", en: "H5" },
                    { id: "mini", icon: Smartphone, zh: "小程序", en: "Mini" },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  const active = terminal === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTerminal(item.id)}
                      style={{
                        backgroundColor: active ? "var(--tds-brand)" : "var(--tds-bg-component)",
                        color: active ? "var(--tds-ink-on-brand)" : "var(--tds-ink-secondary)",
                        borderRadius: "var(--tds-radius-sm)",
                      }}
                      className="tds-ctrl tds-focus inline-flex cursor-pointer items-center gap-1 px-2.5 py-1 text-xs font-medium"
                    >
                      <Icon size={12} />
                      <span>{isZh ? item.zh : item.en}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <TdsCard mobile={preview.isMobile} className="space-y-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ fontFamily: "var(--tds-font-mono)", color: "var(--tds-brand-ink)" }}
                  className="text-xs font-bold"
                >
                  {preview.orderNo}
                </span>
                <TdsTag tone="success">
                  <CheckCircle2 size={11} />
                  <span>{preview.sla}</span>
                </TdsTag>
              </div>

              <div>
                <div className="text-sm font-bold text-[var(--tds-ink)]">
                  {preview.title[locale]}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--tds-ink-secondary)]">
                  {preview.subtitle[locale]}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div
                  style={{
                    backgroundColor: "var(--tds-bg-secondary)",
                    borderRadius: "var(--tds-radius-sm)",
                  }}
                  className="p-2.5"
                >
                  <div className="text-[11px] text-[var(--tds-ink-muted)]">
                    {isZh ? "在线接入" : "Active Fleet"}
                  </div>
                  <div className="tds-tabular mt-0.5 font-mono font-bold">{preview.activeApps}</div>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--tds-bg-secondary)",
                    borderRadius: "var(--tds-radius-sm)",
                  }}
                  className="p-2.5"
                >
                  <div className="text-[11px] text-[var(--tds-ink-muted)]">
                    {isZh ? "服务可用性" : "Availability"}
                  </div>
                  <div
                    style={{ color: "var(--tds-success-ink)" }}
                    className="tds-tabular mt-0.5 font-mono font-bold"
                  >
                    {preview.sla}
                  </div>
                </div>
              </div>

              <TdsButton
                variant="base"
                size={preview.isMobile ? "lg" : "md"}
                className="w-full"
                onClick={() =>
                  setActionToast(
                    isZh
                      ? `已在「${preview.title.zh}」执行：${preview.actionLabel.zh}`
                      : `Executed "${preview.actionLabel.en}" on ${preview.title.en}`
                  )
                }
              >
                {preview.actionLabel[locale]}
              </TdsButton>
            </TdsCard>
          </TdsCard>
        </section>
      </main>
    </div>
  );
}
