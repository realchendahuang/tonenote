import { Activity, ArrowUpRight, CheckCircle2, Download, Radio, Search } from "lucide-react";
import * as React from "react";
import {
  SnActionButton,
  SnBadge,
  SnBrandMark,
  SnFilterBar,
  SnImpactKpiCard,
  SnMilestoneBar,
  SnTrendChart,
  type SnFilterOption,
  type SnLocale,
  type SnMilestoneSegment,
  type SnTrendPoint,
} from "../primitives";

type TimeframeId = "7d" | "30d" | "90d" | "ytd";
type TrackFilter = "all" | "hardware" | "systems" | "editorial" | "review";

interface LedgerProject {
  id: string;
  name: { zh: string; en: string };
  lead: string;
  chapter: string;
  track: Exclude<TrackFilter, "all" | "review">;
  status: "shipped" | "active" | "review";
  commits30d: number;
  artifacts: number;
  updated: string;
  note: { zh: string; en: string };
}

const PROJECTS: LedgerProject[] = [
  {
    id: "KN-401",
    name: { zh: "K-01 磁编码旋钮桌牌", en: "K-01 Magnetic Rotary Desk Meter" },
    lead: "M. Takahashi",
    chapter: "TOKYO",
    track: "hardware",
    status: "shipped",
    commits30d: 84,
    artifacts: 12,
    updated: "2h ago",
    note: {
      zh: "已完成第三批阳极氧化外壳打样，PCB Gerbers 与装配手册同步入库。",
      en: "Batch-03 anodized enclosures verified; Gerber files and assembly manual tagged v2.4.",
    },
  },
  {
    id: "KN-408",
    name: { zh: "GridMono 光学基线编译器", en: "GridMono Optical Baseline Compiler" },
    lead: "L. Chen",
    chapter: "SHANGHAI",
    track: "editorial",
    status: "shipped",
    commits30d: 62,
    artifacts: 9,
    updated: "5h ago",
    note: {
      zh: "新增暗色 OLED 字重补偿表与 WCAG 2.1 AA 自动对比度断言脚本。",
      en: "Added OLED dark-mode weight compensation tables and automated WCAG AA contrast checks.",
    },
  },
  {
    id: "KN-412",
    name: { zh: "QuietBuild 离线发布签名器", en: "QuietBuild Offline Release Signer" },
    lead: "K. Lindholm",
    chapter: "COPENHAGEN",
    track: "systems",
    status: "active",
    commits30d: 109,
    artifacts: 15,
    updated: "1d ago",
    note: {
      zh: "Rust 单文件产物支持 ARM64 交叉校验，冷启动时间压低至 12ms。",
      en: "Single-binary Rust build adds deterministic ARM64 verification with 12ms cold start.",
    },
  },
  {
    id: "KN-417",
    name: { zh: "Pulse-8 碳黑步进音序器", en: "Pulse-8 Carbon Step Sequencer" },
    lead: "N. Weber",
    chapter: "BERLIN",
    track: "hardware",
    status: "review",
    commits30d: 47,
    artifacts: 7,
    updated: "1d ago",
    note: {
      zh: "等待丝印层 4mm 栅格终审，完成后进入 50 套开源社区团购打样。",
      en: "Awaiting final 4mm silkscreen grid review prior to 50-unit community batch run.",
    },
  },
  {
    id: "KN-423",
    name: { zh: "《器物与代码》Issue 16 排印模版", en: "Objects & Code Issue 16 Print Rig" },
    lead: "S. Wu",
    chapter: "TAIPEI",
    track: "editorial",
    status: "active",
    commits30d: 53,
    artifacts: 11,
    updated: "2d ago",
    note: {
      zh: "完成 170px 瑞士栏网跨页导出流程，支持双语索引自动分页。",
      en: "Completed 170px Swiss rail spread pipeline with automated bilingual index pagination.",
    },
  },
  {
    id: "KN-429",
    name: { zh: "LocalMesh 局域网演示投屏协议", en: "LocalMesh Zero-Cloud Demo Relay" },
    lead: "R. Patel",
    chapter: "SINGAPORE",
    track: "systems",
    status: "review",
    commits30d: 71,
    artifacts: 8,
    updated: "3d ago",
    note: {
      zh: "线下演示夜多机低延迟切换方案，正在新加坡与苏黎世分会压力测试。",
      en: "Low-latency multi-bench demo switcher under load tests in Singapore and Zürich chapters.",
    },
  },
];

const TIMEFRAME_DATA: Record<
  TimeframeId,
  {
    growth: string;
    growthDelta: { zh: string; en: string };
    builders: string;
    buildersDelta: string;
    artifacts: string;
    artifactsDelta: string;
    attendance: string;
    points: SnTrendPoint[];
    segments: Array<{ id: string; value: number; tone: SnMilestoneSegment["tone"] }>;
  }
> = {
  "7d": {
    growth: "+14.2",
    growthDelta: { zh: "本周冲刺", en: "SPRINT WEEK" },
    builders: "1,140",
    buildersDelta: "+82",
    artifacts: "196",
    artifactsDelta: "+28",
    attendance: "96.1%",
    points: [
      { label: "MON", value: 184, detail: "Tokyo Bench" },
      { label: "TUE", value: 212, detail: "CAD Commits" },
      { label: "WED", value: 198, detail: "Type Review" },
      { label: "THU", value: 248, detail: "Zürich Night" },
      { label: "FRI", value: 290, detail: "Firmware Tag" },
      { label: "SAT", value: 362, detail: "Global Sprint" },
      { label: "SUN", value: 344, detail: "Archive Sync" },
    ],
    segments: [
      { id: "hw", value: 74, tone: "signal" },
      { id: "sys", value: 56, tone: "warm" },
      { id: "ed", value: 42, tone: "copper" },
      { id: "rev", value: 24, tone: "muted" },
    ],
  },
  "30d": {
    growth: "+38.4",
    growthDelta: { zh: "30 日峰值", en: "30D PEAK" },
    builders: "2,480",
    buildersDelta: "+194",
    artifacts: "1,284",
    artifactsDelta: "+112",
    attendance: "94.2%",
    points: [
      { label: "W01", value: 640, detail: "42 Releases" },
      { label: "W02", value: 710, detail: "51 Releases" },
      { label: "W03", value: 685, detail: "49 Releases" },
      { label: "W04", value: 820, detail: "64 Releases" },
      { label: "W05", value: 895, detail: "73 Releases" },
      { label: "W06", value: 980, detail: "81 Releases" },
      { label: "W07", value: 1120, detail: "96 Releases" },
      { label: "W08", value: 1284, detail: "112 Releases" },
    ],
    segments: [
      { id: "hw", value: 462, tone: "signal" },
      { id: "sys", value: 368, tone: "warm" },
      { id: "ed", value: 284, tone: "copper" },
      { id: "rev", value: 170, tone: "muted" },
    ],
  },
  "90d": {
    growth: "+64.8",
    growthDelta: { zh: "季度新高", en: "QTR HIGH" },
    builders: "3,120",
    buildersDelta: "+510",
    artifacts: "3,410",
    artifactsDelta: "+418",
    attendance: "93.6%",
    points: [
      { label: "AUG", value: 1840, detail: "14 Cities" },
      { label: "SEP", value: 2190, detail: "16 Cities" },
      { label: "OCT", value: 2740, detail: "17 Cities" },
      { label: "NOV", value: 3410, detail: "18 Cities" },
    ],
    segments: [
      { id: "hw", value: 1260, tone: "signal" },
      { id: "sys", value: 990, tone: "warm" },
      { id: "ed", value: 740, tone: "copper" },
      { id: "rev", value: 420, tone: "muted" },
    ],
  },
  ytd: {
    growth: "+142.0",
    growthDelta: { zh: "年度累计", en: "YTD CUMULATIVE" },
    builders: "4,690",
    buildersDelta: "+1,420",
    artifacts: "8,920",
    artifactsDelta: "+2,140",
    attendance: "92.8%",
    points: [
      { label: "Q1", value: 1480, detail: "11 Chapters" },
      { label: "Q2", value: 3120, detail: "13 Chapters" },
      { label: "Q3", value: 5890, detail: "16 Chapters" },
      { label: "Q4", value: 8920, detail: "18 Chapters" },
    ],
    segments: [
      { id: "hw", value: 3320, tone: "signal" },
      { id: "sys", value: 2540, tone: "warm" },
      { id: "ed", value: 1980, tone: "copper" },
      { id: "rev", value: 1080, tone: "muted" },
    ],
  },
};

const CITY_PULSE = [
  { city: "SHANGHAI", count: 312, pct: 94, live: true },
  { city: "TOKYO", count: 286, pct: 86, live: true },
  { city: "ZÜRICH", count: 224, pct: 68, live: true },
  { city: "BERLIN", count: 198, pct: 60, live: false },
  { city: "TAIPEI", count: 174, pct: 53, live: true },
];

export default function SignalNoirWorkspaceExample({ locale = "zh" }: { locale?: SnLocale }) {
  const isZh = locale === "zh";
  const [timeframe, setTimeframe] = React.useState<TimeframeId>("30d");
  const [track, setTrack] = React.useState<TrackFilter>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState(PROJECTS[0].id);
  const [exported, setExported] = React.useState(false);

  const current = TIMEFRAME_DATA[timeframe];

  const filteredProjects = PROJECTS.filter((p) => {
    const matchTrack =
      track === "all"
        ? true
        : track === "review"
          ? p.status === "review"
          : p.track === track;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      p.id.toLowerCase().includes(q) ||
      p.name.zh.toLowerCase().includes(q) ||
      p.name.en.toLowerCase().includes(q) ||
      p.lead.toLowerCase().includes(q) ||
      p.chapter.toLowerCase().includes(q);
    return matchTrack && matchQuery;
  });

  const selectedProject =
    filteredProjects.find((p) => p.id === selectedId) ?? filteredProjects[0] ?? PROJECTS[0];

  const filterOptions: SnFilterOption[] = [
    { id: "all", label: isZh ? "全部项目" : "All", count: PROJECTS.length },
    {
      id: "hardware",
      label: isZh ? "硬件" : "Hardware",
      count: PROJECTS.filter((p) => p.track === "hardware").length,
    },
    {
      id: "systems",
      label: isZh ? "系统" : "Systems",
      count: PROJECTS.filter((p) => p.track === "systems").length,
    },
    {
      id: "editorial",
      label: isZh ? "排印" : "Editorial",
      count: PROJECTS.filter((p) => p.track === "editorial").length,
    },
    {
      id: "review",
      label: isZh ? "待终审" : "In Review",
      count: PROJECTS.filter((p) => p.status === "review").length,
    },
  ];

  const milestoneSegments: SnMilestoneSegment[] = current.segments.map((s) => ({
    ...s,
    label:
      s.id === "hw"
        ? isZh
          ? "硬件与外壳"
          : "Hardware"
        : s.id === "sys"
          ? isZh
            ? "系统与工具链"
            : "Systems"
          : s.id === "ed"
            ? isZh
              ? "排印与年鉴"
              : "Editorial"
            : isZh
              ? "待核验草案"
              : "Under Review",
  }));

  return (
    <div className="sn-root min-h-full w-full overflow-x-hidden">
      {/* Top Telemetry Command Bar */}
      <header
        style={{
          borderColor: "var(--sn-border)",
          backgroundColor: "var(--sn-bg-soft)",
        }}
        className="border-b"
      >
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            <SnBrandMark locale={locale} compact />
            <span
              aria-hidden="true"
              style={{ backgroundColor: "var(--sn-border-strong)" }}
              className="hidden h-4 w-[1px] sm:inline-block"
            />
            <div className="flex items-center gap-2">
              <Radio size={14} strokeWidth={1.6} style={{ color: "var(--sn-signal)" }} className="sn-pulse-dot" />
              <span style={{ color: "var(--sn-ink)" }} className="sn-kicker font-semibold">
                {isZh ? "社区脉搏看板 // 实时遥测" : "NETWORK PULSE // IMPACT TELEMETRY"}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Timeframe Segmented Switcher */}
            <div
              role="group"
              aria-label={isZh ? "统计窗口" : "Timeframe"}
              style={{
                backgroundColor: "var(--sn-bg-card)",
                borderColor: "var(--sn-border)",
              }}
              className="inline-flex rounded-[var(--sn-radius-pill)] border p-0.5"
            >
              {(["7d", "30d", "90d", "ytd"] as TimeframeId[]).map((tf) => {
                const active = tf === timeframe;
                return (
                  <button
                    key={tf}
                    type="button"
                    onClick={() => setTimeframe(tf)}
                    style={{
                      backgroundColor: active ? "var(--sn-action-bg)" : "transparent",
                      color: active ? "var(--sn-action-ink)" : "var(--sn-ink-muted)",
                    }}
                    className="sn-transition sn-focus sn-mono cursor-pointer rounded-[var(--sn-radius-pill)] px-2.5 py-1 text-[11px] font-semibold uppercase"
                  >
                    {tf}
                  </button>
                );
              })}
            </div>

            <SnActionButton
              variant="outline"
              size="sm"
              onClick={() => setExported((v) => !v)}
            >
              {exported ? (
                <>
                  <CheckCircle2 size={14} strokeWidth={1.6} style={{ color: "var(--sn-success)" }} />
                  <span>{isZh ? "JSON 快照已就绪" : "Snapshot Ready"}</span>
                </>
              ) : (
                <>
                  <Download size={14} strokeWidth={1.5} />
                  <span>{isZh ? "导出遥测" : "Export JSON"}</span>
                </>
              )}
            </SnActionButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1320px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        {/* 4-Column Impact KPI Strip with Warm-Glow 30-Day Growth Card */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SnImpactKpiCard
            index="01"
            label={isZh ? "周期贡献增速" : "NETWORK GROWTH"}
            value={current.growth}
            unit="%"
            delta={current.growthDelta[locale]}
            deltaTone="signal"
            caption={
              isZh
                ? "较上一统计周期有效开源提交与硬件复刻加权净增长。"
                : "Weighted net velocity across verified open releases and hardware builds."
            }
            warm
          />
          <SnImpactKpiCard
            index="02"
            label={isZh ? "活跃建造者" : "ACTIVE BUILDERS"}
            value={current.builders}
            delta={current.buildersDelta}
            deltaTone="success"
            caption={
              isZh
                ? "在 18 个城市章节中有实际提交或线下演示记录的成员。"
                : "Contributors with verified commits or live demo bench sessions."
            }
          />
          <SnImpactKpiCard
            index="03"
            label={isZh ? "开源归档产出" : "OPEN ARTIFACTS"}
            value={current.artifacts}
            delta={current.artifactsDelta}
            deltaTone="copper"
            caption={
              isZh
                ? "包含 CAD 模型、PCB 文件、字体脚本与本地优先软件发行。"
                : "Includes STEP enclosures, PCB layouts, type utilities, and signed binaries."
            }
          />
          <SnImpactKpiCard
            index="04"
            label={isZh ? "冲刺出勤率" : "SPRINT ATTENDANCE"}
            value={current.attendance}
            delta="18 CITIES"
            deltaTone="neutral"
            caption={
              isZh
                ? "各城工作台实到席位与预登记比例，持续维持在 90% 以上。"
                : "Physical workbench attendance ratio across monthly global demo nights."
            }
          />
        </section>

        {/* Asymmetrical Telemetry Row: Orange-Glow Trend Chart + Live Chapter Pulse */}
        <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <SnTrendChart
              kicker={isZh ? "02 // 发布趋势曲线" : "02 // OUTPUT VELOCITY"}
              title={
                isZh
                  ? `全网开源交付脉冲（${timeframe.toUpperCase()}）`
                  : `Network Open-Release Velocity (${timeframe.toUpperCase()})`
              }
              points={current.points}
              unit={isZh ? " 项" : " ships"}
            />
          </div>

          <aside className="sn-card flex min-w-0 flex-col justify-between gap-5 p-5 lg:col-span-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div style={{ color: "var(--sn-copper)" }} className="sn-kicker">
                  03 // {isZh ? "活跃分会排行" : "CHAPTER PULSE"}
                </div>
                <h2 style={{ color: "var(--sn-ink)" }} className="mt-1 text-base font-semibold">
                  {isZh ? "前五城市贡献密度" : "Top 5 City Benches"}
                </h2>
              </div>
              <Activity size={16} strokeWidth={1.5} style={{ color: "var(--sn-signal)" }} />
            </div>

            <div className="space-y-3.5">
              {CITY_PULSE.map((c, idx) => (
                <div key={c.city} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span style={{ color: "var(--sn-copper)" }} className="sn-mono text-[11px]">
                        0{idx + 1}
                      </span>
                      <span style={{ color: "var(--sn-ink)" }} className="sn-mono text-xs font-semibold">
                        {c.city}
                      </span>
                      {c.live ? (
                        <span
                          aria-label="Live"
                          style={{ backgroundColor: "var(--sn-signal)" }}
                          className="h-1.5 w-1.5 rounded-full"
                        />
                      ) : null}
                    </div>
                    <span style={{ color: "var(--sn-ink-muted)" }} className="sn-mono text-xs">
                      {c.count}
                    </span>
                  </div>
                  <div
                    style={{ backgroundColor: "var(--sn-bg-elevated)" }}
                    className="h-1.5 w-full overflow-hidden rounded-[2px]"
                  >
                    <div
                      style={{
                        width: `${c.pct}%`,
                        backgroundColor: idx === 0 ? "var(--sn-signal)" : "var(--sn-copper)",
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{ borderColor: "var(--sn-border)" }}
              className="flex items-center justify-between border-t pt-3 text-xs"
            >
              <span style={{ color: "var(--sn-ink-muted)" }}>
                {isZh ? "下次全网同步冲刺" : "Next Synchronized Sprint"}
              </span>
              <span style={{ color: "var(--sn-signal-text)" }} className="sn-mono font-semibold">
                SAT · 14:00 UTC+8
              </span>
            </div>
          </aside>
        </section>

        {/* Segmented Milestone Distribution Bar */}
        <section>
          <SnMilestoneBar
            title={
              isZh
                ? `里程碑赛道分布（${timeframe.toUpperCase()}）`
                : `Artifact Distribution by Track (${timeframe.toUpperCase()})`
            }
            totalLabel={
              isZh
                ? `共计 ${current.artifacts} 项已登记产出`
                : `${current.artifacts} VERIFIED ARTIFACTS`
            }
            segments={milestoneSegments}
          />
        </section>

        {/* Member & Project Ledger + Selected Audit Pane */}
        <section className="space-y-4 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div style={{ color: "var(--sn-copper)" }} className="sn-kicker">
                04 // {isZh ? "成员项目总账" : "PROJECT & BUILDER LEDGER"}
              </div>
              <h2 style={{ color: "var(--sn-ink)" }} className="mt-1 text-lg font-semibold">
                {isZh ? "开源交付台账与终审检视" : "Active Open-Release Registry"}
              </h2>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-64">
              <Search
                size={14}
                strokeWidth={1.5}
                style={{ color: "var(--sn-ink-muted)" }}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isZh ? "检索编号、城市或负责人…" : "Search ID, city, lead..."}
                aria-label={isZh ? "检索项目台账" : "Search project ledger"}
                style={{
                  backgroundColor: "var(--sn-bg-card)",
                  borderColor: "var(--sn-border)",
                  color: "var(--sn-ink)",
                }}
                className="sn-transition sn-focus w-full rounded-[var(--sn-radius-pill)] border py-1.5 pr-3 pl-8 text-xs"
              />
            </div>
          </div>

          <SnFilterBar
            options={filterOptions}
            value={track}
            onChange={(id) => setTrack(id as TrackFilter)}
            label={isZh ? "按赛道筛选项目" : "Filter ledger by track"}
          />

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Horizontally Scrollable Table Container */}
            <div className="sn-card min-w-0 overflow-hidden lg:col-span-8">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left">
                  <thead>
                    <tr
                      style={{
                        borderColor: "var(--sn-border)",
                        backgroundColor: "var(--sn-bg-soft)",
                      }}
                      className="border-b"
                    >
                      {[
                        isZh ? "编号" : "ID",
                        isZh ? "项目 / 负责人" : "PROJECT / LEAD",
                        isZh ? "分会" : "CHAPTER",
                        isZh ? "状态" : "STATUS",
                        isZh ? "30日提交" : "COMMITS",
                      ].map((h) => (
                        <th
                          key={h}
                          style={{ color: "var(--sn-ink-muted)" }}
                          className="sn-kicker px-4 py-3 font-medium"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProjects.map((proj) => {
                      const active = proj.id === selectedProject?.id;
                      return (
                        <tr
                          key={proj.id}
                          onClick={() => setSelectedId(proj.id)}
                          style={{
                            borderColor: "var(--sn-border-faint)",
                            backgroundColor: active ? "var(--sn-bg-elevated)" : "transparent",
                          }}
                          className="sn-transition cursor-pointer border-b last:border-b-0"
                        >
                          <td
                            style={{
                              color: active ? "var(--sn-signal-badge-ink)" : "var(--sn-copper)",
                            }}
                            className="sn-mono px-4 py-3.5 text-xs font-semibold whitespace-nowrap"
                          >
                            {proj.id}
                          </td>
                          <td className="px-4 py-3.5">
                            <div style={{ color: "var(--sn-ink)" }} className="text-sm font-semibold">
                              {proj.name[locale]}
                            </div>
                            <div style={{ color: "var(--sn-ink-muted)" }} className="sn-mono text-[11px]">
                              {proj.lead} · {proj.updated}
                            </div>
                          </td>
                          <td
                            style={{ color: "var(--sn-ink-body)" }}
                            className="sn-mono px-4 py-3.5 text-xs whitespace-nowrap"
                          >
                            {proj.chapter}
                          </td>
                          <td className="px-4 py-3.5 whitespace-nowrap">
                            <SnBadge
                              tone={
                                proj.status === "shipped"
                                  ? "success"
                                  : proj.status === "review"
                                    ? "signal"
                                    : "copper"
                              }
                              dot
                            >
                              {proj.status === "shipped"
                                ? isZh
                                  ? "已归档"
                                  : "SHIPPED"
                                : proj.status === "review"
                                  ? isZh
                                    ? "终审中"
                                    : "REVIEW"
                                  : isZh
                                    ? "进行中"
                                    : "ACTIVE"}
                            </SnBadge>
                          </td>
                          <td
                            style={{ color: "var(--sn-ink)" }}
                            className="sn-mono px-4 py-3.5 text-right text-xs font-semibold whitespace-nowrap"
                          >
                            {proj.commits30d}
                          </td>
                        </tr>
                      );
                    })}
                    {filteredProjects.length === 0 ? (
                      <tr>
                        <td
                          colSpan={5}
                          style={{ color: "var(--sn-ink-muted)" }}
                          className="px-4 py-8 text-center text-xs"
                        >
                          {isZh ? "没有匹配的台账条目。" : "No ledger entries match the current filter."}
                        </td>
                      </tr>
                    ) : null}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right Selected Project Inspection Well */}
            {selectedProject ? (
              <div className="sn-card flex min-w-0 flex-col justify-between gap-4 p-5 lg:col-span-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <SnBadge tone="signal" dot>
                      {selectedProject.id}
                    </SnBadge>
                    <span style={{ color: "var(--sn-ink-muted)" }} className="sn-kicker">
                      {selectedProject.chapter}
                    </span>
                  </div>
                  <h3 style={{ color: "var(--sn-ink)" }} className="text-base font-bold">
                    {selectedProject.name[locale]}
                  </h3>
                  <p style={{ color: "var(--sn-ink-body)" }} className="text-xs leading-relaxed">
                    {selectedProject.note[locale]}
                  </p>
                </div>

                <div
                  style={{ borderColor: "var(--sn-border)" }}
                  className="grid grid-cols-2 gap-3 border-t pt-4"
                >
                  <div className="sn-well p-3">
                    <div style={{ color: "var(--sn-ink-muted)" }} className="sn-mono text-[10px] uppercase">
                      {isZh ? "30 日提交" : "30D COMMITS"}
                    </div>
                    <div style={{ color: "var(--sn-ink)" }} className="sn-mono mt-1 text-lg font-bold">
                      {selectedProject.commits30d}
                    </div>
                  </div>
                  <div className="sn-well p-3">
                    <div style={{ color: "var(--sn-ink-muted)" }} className="sn-mono text-[10px] uppercase">
                      {isZh ? "归档附件" : "ARTIFACTS"}
                    </div>
                    <div style={{ color: "var(--sn-signal-badge-ink)" }} className="sn-mono mt-1 text-lg font-bold">
                      {selectedProject.artifacts}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: "var(--sn-ink-muted)" }} className="sn-mono">
                    LEAD: {selectedProject.lead}
                  </span>
                  <span
                    style={{ color: "var(--sn-ink)" }}
                    className="sn-mono inline-flex items-center gap-1 font-semibold"
                  >
                    {isZh ? "查看仓库" : "Inspect"}
                    <ArrowUpRight size={13} strokeWidth={1.6} />
                  </span>
                </div>
              </div>
            ) : null}
          </div>
        </section>
      </main>
    </div>
  );
}
