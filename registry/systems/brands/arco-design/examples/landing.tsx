import {
  ArrowUpRight,
  BarChart3,
  Bell,
  FileCheck2,
  FileText,
  Film,
  Flame,
  LayoutDashboard,
  Megaphone,
  Plus,
  Radio,
  Settings,
  Table2,
  TrendingUp,
  Users,
} from "lucide-react";
import * as React from "react";
import { ArcoAlert, ArcoButton, ArcoCard, ArcoProHeader, ArcoTag } from "../primitives";

type ChannelTab = "all" | "video" | "article" | "live";

const TRAFFIC_SERIES: Record<
  ChannelTab,
  {
    label: { zh: string; en: string };
    total: string;
    delta: string;
    points: number[];
    days: string[];
  }
> = {
  all: {
    label: { zh: "全渠道总曝光", en: "All Channels" },
    total: "373.5w+",
    delta: "+14.8%",
    points: [24, 38, 34, 52, 49, 68, 76],
    days: ["10-16", "10-17", "10-18", "10-19", "10-20", "10-21", "10-22"],
  },
  video: {
    label: { zh: "短视频", en: "Short Video" },
    total: "218.4w",
    delta: "+21.2%",
    points: [18, 29, 36, 48, 56, 71, 82],
    days: ["10-16", "10-17", "10-18", "10-19", "10-20", "10-21", "10-22"],
  },
  article: {
    label: { zh: "深度图文", en: "Articles" },
    total: "94.2w",
    delta: "+6.4%",
    points: [32, 35, 31, 40, 38, 46, 51],
    days: ["10-16", "10-17", "10-18", "10-19", "10-20", "10-21", "10-22"],
  },
  live: {
    label: { zh: "实时直播", en: "Livestreams" },
    total: "60.9w",
    delta: "+19.5%",
    points: [14, 22, 19, 44, 39, 58, 69],
    days: ["10-16", "10-17", "10-18", "10-19", "10-20", "10-21", "10-22"],
  },
};

const POPULAR_CONTENT = [
  {
    rank: 1,
    channel: "video" as const,
    title: { zh: "秋季创作者激励计划 · 华东专场混剪", en: "Autumn Creator Incentive · APAC Reel" },
    clicks: "346.3w+",
    growth: "+35%",
    positive: true,
  },
  {
    rank: 2,
    channel: "live" as const,
    title: { zh: "2026 双十一电商直播选品节奏拆解", en: "2026 Peak Commerce Livestream Playbook" },
    clicks: "218.7w",
    growth: "+22%",
    positive: true,
  },
  {
    rank: 3,
    channel: "article" as const,
    title: {
      zh: "多语种字幕自动化转码最佳实践指南",
      en: "Multilingual Subtitle Transcoding Guide",
    },
    clicks: "149.2w",
    growth: "+14%",
    positive: true,
  },
  {
    rank: 4,
    channel: "video" as const,
    title: { zh: "海外短视频本土化剪辑模板合集", en: "Localized Video Template Pack · EU" },
    clicks: "112.4w",
    growth: "-3%",
    positive: false,
  },
  {
    rank: 5,
    channel: "article" as const,
    title: {
      zh: "创作者月度结算对账周期升级通知",
      en: "Monthly Creator Settlement Schedule Update",
    },
    clicks: "86.9w",
    growth: "+9%",
    positive: true,
  },
];

const ANNOUNCEMENTS = [
  {
    tag: "activity" as const,
    label: { zh: "活动", en: "Event" },
    title: {
      zh: "秋季内容扶持专项补贴通道已开启报名",
      en: "Autumn creator grant applications now open",
    },
  },
  {
    tag: "notice" as const,
    label: { zh: "通知", en: "Notice" },
    title: {
      zh: "10 月 28 日凌晨华南转码集群例行扩容",
      en: "Scheduled media cluster scaling on Oct 28",
    },
  },
  {
    tag: "message" as const,
    label: { zh: "消息", en: "Update" },
    title: {
      zh: "新版 Pro 结算报表支持按币种一键导出",
      en: "New multi-currency payout CSV export live",
    },
  },
];

export default function ArcoLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<ChannelTab>("all");
  const [sidebarItem, setSidebarItem] = React.useState<
    "workplace" | "monitor" | "assets" | "review" | "settings"
  >("workplace");
  const [search, setSearch] = React.useState("");
  const [activeDayIdx, setActiveDayIdx] = React.useState(6);
  const [actionToast, setActionToast] = React.useState<string | null>(null);

  const series = TRAFFIC_SERIES[channel];

  const stats = [
    {
      icon: FileText,
      label: { zh: "线上总内容", en: "Total Published" },
      value: "373.5w+",
      unit: { zh: "篇", en: "items" },
      delta: "+12.8%",
    },
    {
      icon: Flame,
      label: { zh: "投放中内容", en: "Active Campaigns" },
      value: "368",
      unit: { zh: "个", en: "live" },
      delta: "+18",
    },
    {
      icon: Users,
      label: { zh: "日新增互动", en: "Daily Engagements" },
      value: "8,874",
      unit: { zh: "条", en: "events" },
      delta: "+9.4%",
    },
    {
      icon: TrendingUp,
      label: { zh: "较昨日新增", en: "Day-over-Day Lift" },
      value: "2.8%",
      unit: { zh: "同比", en: "YoY" },
      delta: "99.97% SLA",
    },
  ];

  const visiblePopular = POPULAR_CONTENT.filter((row) => {
    const matchCh = channel === "all" || row.channel === channel;
    const q = search.trim().toLowerCase();
    const matchQ =
      !q || row.title.zh.toLowerCase().includes(q) || row.title.en.toLowerCase().includes(q);
    return matchCh && matchQ;
  });

  // Build SVG smooth polyline coordinates
  const svgW = 560;
  const svgH = 148;
  const padX = 24;
  const padY = 18;
  const coords = series.points.map((v, i) => {
    const x = padX + (i * (svgW - padX * 2)) / (series.points.length - 1);
    const y = svgH - padY - (v / 90) * (svgH - padY * 2);
    return { x, y, v, day: series.days[i] };
  });
  const linePath = coords.map((p, i) => `${i === 0 ? "M" : "L"}${p.x} ${p.y}`).join(" ");
  const areaPath = `${linePath} L${coords[coords.length - 1].x} ${svgH - padY} L${coords[0].x} ${svgH - padY} Z`;

  return (
    <div
      style={{
        backgroundColor: "var(--arc-bg-canvas)",
        color: "var(--arc-ink)",
        fontFamily: "var(--arc-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-10"
    >
      <ArcoProHeader
        locale={locale}
        activeNav="workplace"
        searchValue={search}
        onSearchChange={setSearch}
        rightSlot={
          <ArcoButton
            variant="primary"
            size="sm"
            onClick={() =>
              setActionToast(
                isZh
                  ? "已创建内容分发草稿 AST-9051，可在列表页配置排期。"
                  : "Created distribution draft AST-9051."
              )
            }
          >
            <Plus size={13} />
            <span>{isZh ? "新建内容" : "New Content"}</span>
          </ArcoButton>
        }
      />

      <div className="mx-auto grid max-w-7xl items-start gap-4 px-4 pt-4 sm:px-6 lg:grid-cols-12">
        {/* Left Arco Pro Sidebar Menu */}
        <aside className="min-w-0 lg:col-span-2">
          <ArcoCard className="space-y-1 p-2">
            {(
              [
                { id: "workplace", icon: LayoutDashboard, zh: "工作台", en: "Workplace" },
                { id: "monitor", icon: BarChart3, zh: "实时监控", en: "Live Monitor" },
                { id: "assets", icon: Table2, zh: "内容分发", en: "Distribution" },
                { id: "review", icon: FileCheck2, zh: "审核中心", en: "Compliance" },
                { id: "settings", icon: Settings, zh: "租户设置", en: "Tenant Ops" },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = sidebarItem === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSidebarItem(item.id);
                    setActionToast(
                      isZh ? `已切换视图：${item.zh}` : `Switched workspace view: ${item.en}`
                    );
                  }}
                  style={{
                    backgroundColor: active ? "var(--arc-primary-soft)" : "transparent",
                    color: active ? "var(--arc-primary-ink-soft)" : "var(--arc-ink-secondary)",
                    borderRadius: "var(--arc-radius-xs)",
                  }}
                  className="arc-ctrl arc-focus flex w-full cursor-pointer items-center gap-2 px-2.5 py-2 text-left text-xs font-medium hover:bg-[var(--arc-fill-1)]"
                >
                  <Icon size={14} />
                  <span className="truncate">{isZh ? item.zh : item.en}</span>
                </button>
              );
            })}
          </ArcoCard>
        </aside>

        {/* Main Arco Pro Content Grid (8 + 2 -> 7 + 3 inside 10 cols) */}
        <div className="min-w-0 space-y-4 lg:col-span-10">
          {actionToast ? (
            <ArcoAlert
              tone="primary"
              title={isZh ? "工作台提示" : "Workplace Notice"}
              message={actionToast}
            />
          ) : null}

          <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-12">
            {/* Primary Main Area */}
            <div className="min-w-0 space-y-4 xl:col-span-9">
              {/* Welcome & 4 Arco Pro Statistic Strip */}
              <ArcoCard className="space-y-4 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--arc-border)] pb-3.5">
                  <div>
                    <h1 className="text-lg font-semibold tracking-[-0.015em] text-[var(--arc-ink)] sm:text-xl">
                      {isZh ? "欢迎回来，陈明" : "Welcome back, Chen Ming"}
                    </h1>
                    <p className="mt-0.5 text-xs text-[var(--arc-ink-muted)]">
                      {isZh
                        ? "华东与亚太创作者分发集群运行正常 · 实时同步"
                        : "APAC & EU creator distribution clusters healthy · Live telemetry"}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(
                      [
                        { id: "all", zh: "全部", en: "All" },
                        { id: "video", zh: "短视频", en: "Video" },
                        { id: "article", zh: "图文", en: "Articles" },
                        { id: "live", zh: "直播", en: "Live" },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setChannel(tab.id)}
                        style={{
                          backgroundColor:
                            channel === tab.id ? "var(--arc-primary)" : "var(--arc-fill-2)",
                          color:
                            channel === tab.id
                              ? "var(--arc-ink-on-primary)"
                              : "var(--arc-ink-secondary)",
                          borderRadius: "var(--arc-radius-xs)",
                        }}
                        className="arc-ctrl arc-focus cursor-pointer px-2.5 py-1 text-xs font-medium"
                      >
                        {isZh ? tab.zh : tab.en}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Classic Arco Pro 4-Column Statistic Row */}
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                  {stats.map((s) => {
                    const Icon = s.icon;
                    return (
                      <div key={s.label.en} className="flex items-center gap-3">
                        <span
                          style={{
                            backgroundColor: "var(--arc-fill-2)",
                            color: "var(--arc-primary-ink)",
                          }}
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                        >
                          <Icon size={18} />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-xs text-[var(--arc-ink-muted)]">
                            {s.label[locale]}
                          </div>
                          <div className="arc-tabular mt-0.5 flex items-baseline gap-1">
                            <span className="text-lg font-bold text-[var(--arc-ink)]">
                              {s.value}
                            </span>
                            <span className="text-[11px] text-[var(--arc-ink-muted)]">
                              {s.unit[locale]}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Interactive 7-Day Content Traffic Area Chart */}
                <div className="space-y-2 border-t border-[var(--arc-border)] pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold">
                        {isZh ? "内容曝光数据趋势" : "Content Exposure Trend"}
                      </span>
                      <ArcoTag tone="primary">{series.label[locale]}</ArcoTag>
                    </div>
                    <div className="arc-tabular flex items-center gap-2 text-xs">
                      <span className="text-[var(--arc-ink-muted)]">
                        {series.days[activeDayIdx]}:
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--arc-font-mono)",
                          color: "var(--arc-primary-ink)",
                        }}
                        className="font-bold"
                      >
                        {series.points[activeDayIdx]}w
                      </span>
                      <ArcoTag tone="success">{series.delta}</ArcoTag>
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: "var(--arc-fill-1)",
                      borderRadius: "var(--arc-radius-sm)",
                    }}
                    className="p-3"
                  >
                    <svg
                      viewBox={`0 0 ${svgW} ${svgH}`}
                      className="h-36 w-full overflow-visible"
                      role="img"
                      aria-label={isZh ? "近 7 日内容曝光折线图" : "7-day exposure line chart"}
                    >
                      <defs>
                        <linearGradient id="arc-area-grad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="var(--arc-primary)" stopOpacity="0.24" />
                          <stop offset="100%" stopColor="var(--arc-primary)" stopOpacity="0.01" />
                        </linearGradient>
                      </defs>
                      {[0.25, 0.5, 0.75].map((ratio) => (
                        <line
                          key={ratio}
                          x1={padX}
                          x2={svgW - padX}
                          y1={padY + ratio * (svgH - padY * 2)}
                          y2={padY + ratio * (svgH - padY * 2)}
                          stroke="var(--arc-border)"
                          strokeDasharray="3 3"
                          strokeWidth="1"
                        />
                      ))}
                      <path d={areaPath} fill="url(#arc-area-grad)" />
                      <path
                        d={linePath}
                        fill="none"
                        stroke="var(--arc-primary)"
                        strokeWidth="2.2"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                      />
                      {coords.map((pt, idx) => {
                        const active = idx === activeDayIdx;
                        return (
                          <g key={pt.day}>
                            <circle
                              cx={pt.x}
                              cy={pt.y}
                              r={active ? 5 : 3.5}
                              fill="var(--arc-bg-surface)"
                              stroke="var(--arc-primary)"
                              strokeWidth={active ? 2.5 : 1.8}
                              className="cursor-pointer"
                              onClick={() => setActiveDayIdx(idx)}
                            />
                            <text
                              x={pt.x}
                              y={svgH - 2}
                              textAnchor="middle"
                              fill="var(--arc-ink-muted)"
                              fontSize="10"
                              fontFamily="var(--arc-font-mono)"
                            >
                              {pt.day}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                </div>
              </ArcoCard>

              {/* Bottom Dual Grid: Popular Content Table + Content Type Mix */}
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <ArcoCard className="space-y-3 p-4 lg:col-span-7">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-semibold">
                      {isZh ? "线上热门内容排行" : "Top Performing Content"}
                    </h2>
                    <ArcoButton variant="text" size="sm" onClick={() => setChannel("all")}>
                      <span>{isZh ? "查看全部" : "View All"}</span>
                      <ArrowUpRight size={12} />
                    </ArcoButton>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="arc-tabular w-full min-w-[380px] border-collapse text-left text-xs">
                      <thead>
                        <tr
                          style={{
                            backgroundColor: "var(--arc-fill-1)",
                            borderColor: "var(--arc-border)",
                          }}
                          className="border-b text-[11px] text-[var(--arc-ink-muted)]"
                        >
                          <th className="w-10 px-2.5 py-2">{isZh ? "排名" : "#"}</th>
                          <th className="px-2.5 py-2">{isZh ? "内容标题" : "Title"}</th>
                          <th className="px-2.5 py-2">{isZh ? "点击量" : "Clicks"}</th>
                          <th className="px-2.5 py-2">{isZh ? "日涨幅" : "Trend"}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--arc-border)]">
                        {visiblePopular.map((item) => (
                          <tr key={item.rank}>
                            <td className="px-2.5 py-2 font-mono font-bold text-[var(--arc-ink-muted)]">
                              {item.rank}
                            </td>
                            <td className="max-w-[210px] truncate px-2.5 py-2 font-medium text-[var(--arc-ink)]">
                              {item.title[locale]}
                            </td>
                            <td
                              style={{ fontFamily: "var(--arc-font-mono)" }}
                              className="px-2.5 py-2"
                            >
                              {item.clicks}
                            </td>
                            <td className="px-2.5 py-2">
                              <ArcoTag tone={item.positive ? "success" : "danger"}>
                                {item.growth}
                              </ArcoTag>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </ArcoCard>

                {/* Content Category Distribution Card */}
                <ArcoCard className="space-y-3.5 p-4 lg:col-span-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-semibold">
                      {isZh ? "内容题材占比" : "Channel Share Mix"}
                    </h2>
                    <ArcoTag tone="neutral">{isZh ? "近 7 日" : "Last 7d"}</ArcoTag>
                  </div>
                  <div className="space-y-3 pt-1">
                    {[
                      {
                        icon: Film,
                        label: isZh ? "短视频模板" : "Short Video",
                        pct: 58,
                        val: "218.4w",
                        color: "var(--arc-primary)",
                      },
                      {
                        icon: FileText,
                        label: isZh ? "纯图文专题" : "Editorial Articles",
                        pct: 25,
                        val: "94.2w",
                        color: "var(--arc-purple)",
                      },
                      {
                        icon: Radio,
                        label: isZh ? "实时互动直播" : "Livestreams",
                        pct: 17,
                        val: "60.9w",
                        color: "var(--arc-success)",
                      },
                    ].map((cat) => {
                      const Icon = cat.icon;
                      return (
                        <div key={cat.label} className="space-y-1.5">
                          <div className="arc-tabular flex items-center justify-between text-xs">
                            <span className="inline-flex items-center gap-1.5 font-medium">
                              <Icon size={13} style={{ color: cat.color }} />
                              <span>{cat.label}</span>
                            </span>
                            <span
                              style={{ fontFamily: "var(--arc-font-mono)" }}
                              className="font-semibold"
                            >
                              {cat.pct}% · {cat.val}
                            </span>
                          </div>
                          <div
                            style={{
                              backgroundColor: "var(--arc-fill-2)",
                              borderRadius: "var(--arc-radius-xs)",
                            }}
                            className="h-2 w-full overflow-hidden"
                          >
                            <div
                              style={{
                                width: `${cat.pct}%`,
                                backgroundColor: cat.color,
                                borderRadius: "var(--arc-radius-xs)",
                              }}
                              className="h-full"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </ArcoCard>
              </div>
            </div>

            {/* Right Rail: Quick Operations 2x3 Grid + Announcements */}
            <div className="min-w-0 space-y-4 xl:col-span-3">
              <ArcoCard className="space-y-3 p-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold">{isZh ? "快捷操作" : "Quick Actions"}</h2>
                  <ArcoTag tone="neutral">{isZh ? "管理" : "Edit"}</ArcoTag>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { icon: Table2, zh: "内容管理", en: "Assets" },
                    { icon: BarChart3, zh: "数据分析", en: "Analytics" },
                    { icon: FileCheck2, zh: "合规复核", en: "Review" },
                    { icon: Megaphone, zh: "活动推广", en: "Promo" },
                    { icon: Bell, zh: "告警订阅", en: "Alerts" },
                    { icon: Settings, zh: "权限配置", en: "RBAC" },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.en}
                        type="button"
                        onClick={() =>
                          setActionToast(
                            isZh ? `已打开快捷模块：${item.zh}` : `Opened module: ${item.en}`
                          )
                        }
                        className="arc-ctrl arc-focus flex cursor-pointer flex-col items-center gap-1.5 rounded-[4px] py-2 text-center hover:bg-[var(--arc-fill-1)]"
                      >
                        <span
                          style={{
                            backgroundColor: "var(--arc-fill-2)",
                            color: "var(--arc-ink-secondary)",
                            borderRadius: "var(--arc-radius-sm)",
                          }}
                          className="flex h-8 w-8 items-center justify-center"
                        >
                          <Icon size={15} />
                        </span>
                        <span className="text-[11px] font-medium text-[var(--arc-ink-secondary)]">
                          {isZh ? item.zh : item.en}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </ArcoCard>

              <ArcoCard className="space-y-3 p-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold">{isZh ? "系统公告" : "Announcements"}</h2>
                  <ArcoTag tone="primary">{ANNOUNCEMENTS.length}</ArcoTag>
                </div>
                <ul className="space-y-2.5 text-xs">
                  {ANNOUNCEMENTS.map((ann) => (
                    <li key={ann.title.en} className="flex items-start gap-2">
                      <ArcoTag
                        tone={
                          ann.tag === "activity"
                            ? "warning"
                            : ann.tag === "notice"
                              ? "primary"
                              : "success"
                        }
                      >
                        {ann.label[locale]}
                      </ArcoTag>
                      <span className="min-w-0 flex-1 leading-snug text-[var(--arc-ink-secondary)]">
                        {ann.title[locale]}
                      </span>
                    </li>
                  ))}
                </ul>
              </ArcoCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
