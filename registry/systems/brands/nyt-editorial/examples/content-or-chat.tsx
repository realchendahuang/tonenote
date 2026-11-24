import { ArrowUpDown, BarChart3, Clock, Radio, RefreshCw } from "lucide-react";
import * as React from "react";
import {
  ChronicleMasthead,
  NytAlert,
  NytBadge,
  NytButton,
  NytDoubleRule,
  NytForecastNeedle,
  NytIcon,
  NytSectionHeader,
} from "../primitives";

type RaceKey = "governor" | "senate" | "transit";
type ScenarioKey = "live" | "mail-surge" | "rural-bump";
type SortField = "votes" | "reporting" | "margin";

interface CountyRow {
  id: string;
  county: { zh: string; en: string };
  region: { zh: string; en: string };
  reporting: number;
  votes: number;
  bluePct: number;
  redPct: number;
  swing: number; // positive = Civic Blue shift vs 2022
}

interface RaceData {
  id: RaceKey;
  title: { zh: string; en: string };
  seatLabel: { zh: string; en: string };
  blueName: { zh: string; en: string };
  redName: { zh: string; en: string };
  baseProbBlue: number;
  blueSeats: number;
  redSeats: number;
  totalSeats: number;
  majorityTarget: number;
  reportingPct: number;
  counties: CountyRow[];
}

const RACES: Record<RaceKey, RaceData> = {
  governor: {
    id: "governor",
    title: { zh: "哈德逊盆地州长竞选", en: "Hudson Basin Governor" },
    seatLabel: {
      zh: "州议会选区席位追踪（过半门槛 110）",
      en: "District Margin Tracker (110 to Majority)",
    },
    blueName: { zh: "伊莲·陈（民盟蓝）", en: "Elena Chen (Civic Blue)" },
    redName: { zh: "罗伯特·黑尔（联盟红）", en: "Robert Hale (Crimson)" },
    baseProbBlue: 68,
    blueSeats: 114,
    redSeats: 96,
    totalSeats: 219,
    majorityTarget: 110,
    reportingPct: 84,
    counties: [
      {
        id: "c1",
        county: { zh: "威斯特谷县", en: "Westvale County" },
        region: { zh: "近郊通勤带", en: "Inner Suburbs" },
        reporting: 91,
        votes: 486200,
        bluePct: 58.4,
        redPct: 41.6,
        swing: 3.8,
      },
      {
        id: "c2",
        county: { zh: "北港市城区", en: "Northport Metro" },
        region: { zh: "核心港区", en: "Urban Harbor" },
        reporting: 76,
        votes: 612400,
        bluePct: 64.1,
        redPct: 35.9,
        swing: 1.9,
      },
      {
        id: "c3",
        county: { zh: "松岭农业县", en: "Pineridge County" },
        region: { zh: "北部乡县", en: "Northern Rural" },
        reporting: 94,
        votes: 294800,
        bluePct: 34.2,
        redPct: 65.8,
        swing: -2.4,
      },
      {
        id: "c4",
        county: { zh: "河湾科技廊", en: "Riverbend Corridor" },
        region: { zh: "混合摇摆带", en: "Swing Belt" },
        reporting: 82,
        votes: 381900,
        bluePct: 51.6,
        redPct: 48.4,
        swing: 2.7,
      },
    ],
  },
  senate: {
    id: "senate",
    title: { zh: "喀斯喀特参议院席位", en: "Cascade Senate Seat" },
    seatLabel: {
      zh: "参议院席位汇总（过半门槛 51）",
      en: "Senate Balance of Power (51 to Control)",
    },
    blueName: { zh: "安娜·索伦森（民盟蓝）", en: "Anna Sorensen (Civic Blue)" },
    redName: { zh: "托马斯·格兰特（联盟红）", en: "Thomas Grant (Crimson)" },
    baseProbBlue: 52,
    blueSeats: 50,
    redSeats: 48,
    totalSeats: 100,
    majorityTarget: 51,
    reportingPct: 71,
    counties: [
      {
        id: "s1",
        county: { zh: "海湾大学城", en: "Bayview Parish" },
        region: { zh: "科创城区", en: "University Core" },
        reporting: 68,
        votes: 520100,
        bluePct: 61.2,
        redPct: 38.8,
        swing: 1.1,
      },
      {
        id: "s2",
        county: { zh: "东麓谷地县", en: "Eastslope Valley" },
        region: { zh: "外环郊区", en: "Outer Suburbs" },
        reporting: 79,
        votes: 418700,
        bluePct: 47.9,
        redPct: 52.1,
        swing: -1.6,
      },
      {
        id: "s3",
        county: { zh: "铁桥工业区", en: "Ironbridge County" },
        region: { zh: "制造走廊", en: "Industrial Belt" },
        reporting: 88,
        votes: 311500,
        bluePct: 49.4,
        redPct: 50.6,
        swing: -0.8,
      },
    ],
  },
  transit: {
    id: "transit",
    title: { zh: "大都会轨交债券公投", en: "Metro Rail Bond Measure" },
    seatLabel: {
      zh: "行政区批准进度（需 50% + 1 票）",
      en: "Borough Approval Tracker (50% + 1 to Pass)",
    },
    blueName: { zh: "赞成扩建（YES）", en: "Approve Bond (YES)" },
    redName: { zh: "反对增税（NO）", en: "Reject Levy (NO)" },
    baseProbBlue: 79,
    blueSeats: 54,
    redSeats: 41,
    totalSeats: 100,
    majorityTarget: 51,
    reportingPct: 89,
    counties: [
      {
        id: "t1",
        county: { zh: "中心商务区", en: "Midtown Borough" },
        region: { zh: "轨交核心", en: "Transit Core" },
        reporting: 93,
        votes: 441000,
        bluePct: 67.5,
        redPct: 32.5,
        swing: 5.2,
      },
      {
        id: "t2",
        county: { zh: "南岸通勤带", en: "Southshore Wards" },
        region: { zh: "海湾郊区", en: "Bay Commuter" },
        reporting: 86,
        votes: 356800,
        bluePct: 53.8,
        redPct: 46.2,
        swing: 2.1,
      },
      {
        id: "t3",
        county: { zh: "西丘低密区", en: "Westhill Exurbs" },
        region: { zh: "远郊城镇", en: "Exurban Towns" },
        reporting: 90,
        votes: 229400,
        bluePct: 38.4,
        redPct: 61.6,
        swing: -1.4,
      },
    ],
  },
};

const LIVE_PRECINCT_FEED = [
  {
    time: "21:46",
    zh: "威斯特谷县释放第四批 38,400 张提前邮寄票，民盟蓝净增 6,120 票，预测指针左移 3 个百分点。",
    en: "Westvale releases Batch 4 (38,400 early mail ballots), netting Civic Blue +6,120 votes and nudging needle 3 pts.",
  },
  {
    time: "21:31",
    zh: "北港市计票中心确认 24% 缺席选票将于 22:15 集中并入官方汇总接口。",
    en: "Northport tabulation hall confirms remaining 24% absentee ballots will batch-report at 10:15 p.m.",
  },
  {
    time: "21:12",
    zh: "松岭县现场票箱清点达 94%，联盟红保持 65.8% 稳定优势但未超出 2022 基线。",
    en: "Pineridge in-person boxes hit 94% reporting; Crimson holds 65.8% in line with 2022 baseline.",
  },
];

export default function NytEditorialContent({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [raceKey, setRaceKey] = React.useState<RaceKey>("governor");
  const [scenario, setScenario] = React.useState<ScenarioKey>("live");
  const [sortBy, setSortBy] = React.useState<SortField>("votes");
  const [syncing, setSyncing] = React.useState(false);

  const race = RACES[raceKey];
  const scenarioDelta = scenario === "mail-surge" ? 9 : scenario === "rural-bump" ? -14 : 0;
  const probBlue = Math.max(8, Math.min(94, race.baseProbBlue + scenarioDelta));

  const sortedCounties = [...race.counties].sort((a, b) => {
    if (sortBy === "reporting") return b.reporting - a.reporting;
    if (sortBy === "margin") return Math.abs(b.bluePct - b.redPct) - Math.abs(a.bluePct - a.redPct);
    return b.votes - a.votes;
  });

  const blueShareWidth = Math.round((race.blueSeats / race.totalSeats) * 100);
  const redShareWidth = Math.round((race.redSeats / race.totalSeats) * 100);

  const verdictLabel =
    probBlue >= 65
      ? isZh
        ? `大概率胜出 · ${probBlue}%`
        : `Likely Civic Blue · ${probBlue}%`
      : probBlue >= 56
        ? isZh
          ? `略占优势 · ${probBlue}%`
          : `Lean Civic Blue · ${probBlue}%`
        : probBlue <= 42
          ? isZh
            ? `红方反超领先 · ${100 - probBlue}%`
            : `Lean Crimson · ${100 - probBlue}%`
          : isZh
            ? `势均力敌摇摆 · ${probBlue}%`
            : `Toss-Up · ${probBlue}%`;

  const triggerRefresh = () => {
    setSyncing(true);
    window.setTimeout(() => setSyncing(false), 580);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--nyt-bg)",
        color: "var(--nyt-ink)",
        fontFamily: "var(--nyt-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Masthead Header Bar */}
        <header
          style={{ borderBottomColor: "var(--nyt-border)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        >
          <div className="flex items-center gap-3">
            <ChronicleMasthead compact />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ color: "var(--nyt-primary-ink)" }}
                  className="text-[11px] font-bold tracking-[0.09em] uppercase"
                >
                  {isZh ? "数据新闻台 · 实时选举追踪" : "THE DATA DESK · LIVE ELECTION TRACKER"}
                </span>
                <NytBadge tone="live" dot>
                  {isZh ? "实时计票中" : "LIVE RETURNS"}
                </NytBadge>
              </div>
              <h1 className="nyt-headline text-[24px] font-bold sm:text-[30px]">
                {isZh ? race.title.zh : race.title.en}
              </h1>
            </div>
          </div>

          <NytButton
            variant="default"
            size="sm"
            loading={syncing}
            leftIcon={<NytIcon icon={RefreshCw} size="xs" />}
            onClick={triggerRefresh}
          >
            {isZh ? "刷新选区数据" : "Refresh Tallies"}
          </NytButton>
        </header>

        {/* Race Selector Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {(["governor", "senate", "transit"] as const).map((key) => (
              <NytButton
                key={key}
                variant={raceKey === key ? "ink" : "default"}
                size="sm"
                onClick={() => {
                  setRaceKey(key);
                  setScenario("live");
                }}
              >
                {isZh ? RACES[key].title.zh : RACES[key].title.en}
              </NytButton>
            ))}
          </div>

          <span
            style={{ color: "var(--nyt-ink-muted)", fontFamily: "var(--nyt-font-mono)" }}
            className="nyt-tabular text-[11.5px] font-semibold"
          >
            {isZh ? `已开票 ${race.reportingPct}%` : `${race.reportingPct}% ESTIMATED IN`}
          </span>
        </div>

        {/* Flagship Election Forecast Needle + Majority Seat Progress Bar */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-3 lg:col-span-5">
            <NytForecastNeedle
              probabilityBlue={probBlue}
              leftLabel={isZh ? "民盟蓝" : "CIVIC BLUE"}
              rightLabel={isZh ? "联盟红" : "CRIMSON"}
              verdictLabel={verdictLabel}
              subtitle={
                isZh
                  ? "模型基于已报告选区相对 2022 基线的摇摆斜率实时重算"
                  : "Live model re-weights uncounted precincts against 2022 baseline swing"
              }
            />

            {/* Interactive Scenario Simulator */}
            <div
              style={{
                backgroundColor: "var(--nyt-surface)",
                borderColor: "var(--nyt-border)",
              }}
              className="space-y-2 border p-3"
            >
              <div
                style={{ color: "var(--nyt-ink-muted)" }}
                className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.07em] uppercase"
              >
                <NytIcon icon={BarChart3} size="xs" />
                <span>{isZh ? "未计选票情景推演" : "UNCOUNTED BALLOT SCENARIOS"}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "live", zh: "实时基准", en: "Live Baseline" },
                    { id: "mail-surge", zh: "邮寄票偏蓝 (+9)", en: "Late Mail Surge (+9)" },
                    { id: "rural-bump", zh: "乡县偏红 (-14)", en: "Rural Surge (-14)" },
                  ] as const
                ).map((sc) => (
                  <NytButton
                    key={sc.id}
                    variant={scenario === sc.id ? "primary" : "default"}
                    size="sm"
                    onClick={() => setScenario(sc.id)}
                  >
                    {isZh ? sc.zh : sc.en}
                  </NytButton>
                ))}
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Majority Meter + Live Precinct Feed */}
          <div
            style={{ borderColor: "var(--nyt-rule-column)" }}
            className="min-w-0 space-y-5 lg:col-span-7 lg:border-l lg:pl-6"
          >
            {/* Majority Threshold Bar */}
            <div
              style={{
                backgroundColor: "var(--nyt-surface-card)",
                borderColor: "var(--nyt-border)",
              }}
              className="space-y-3 border p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[12.5px] font-bold">
                  {isZh ? race.seatLabel.zh : race.seatLabel.en}
                </span>
                <span
                  style={{ color: "var(--nyt-ink-muted)", fontFamily: "var(--nyt-font-mono)" }}
                  className="nyt-tabular text-[11px]"
                >
                  {isZh ? `过半线 ${race.majorityTarget}` : `${race.majorityTarget} TO WIN`}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <div
                    style={{
                      color: "var(--nyt-party-blue-ink)",
                      fontFamily: "var(--nyt-font-mono)",
                    }}
                    className="nyt-tabular text-[26px] leading-none font-bold"
                  >
                    {race.blueSeats}
                  </div>
                  <div
                    style={{ color: "var(--nyt-ink-secondary)" }}
                    className="mt-1 text-[12px] font-medium"
                  >
                    {isZh ? race.blueName.zh : race.blueName.en}
                  </div>
                </div>
                <div className="text-right">
                  <div
                    style={{
                      color: "var(--nyt-party-red-ink)",
                      fontFamily: "var(--nyt-font-mono)",
                    }}
                    className="nyt-tabular text-[26px] leading-none font-bold"
                  >
                    {race.redSeats}
                  </div>
                  <div
                    style={{ color: "var(--nyt-ink-secondary)" }}
                    className="mt-1 text-[12px] font-medium"
                  >
                    {isZh ? race.redName.zh : race.redName.en}
                  </div>
                </div>
              </div>

              {/* Dual-ended majority progress bar with center threshold notch */}
              <div
                style={{ backgroundColor: "var(--nyt-surface-elevated)" }}
                className="relative flex h-3.5 w-full overflow-hidden"
              >
                <div
                  style={{
                    backgroundColor: "var(--nyt-party-blue)",
                    width: `${blueShareWidth}%`,
                    transition: "width var(--nyt-dur-data) var(--nyt-ease-editorial)",
                  }}
                  className="h-full"
                />
                <div className="flex-1" />
                <div
                  style={{
                    backgroundColor: "var(--nyt-party-red)",
                    width: `${redShareWidth}%`,
                    transition: "width var(--nyt-dur-data) var(--nyt-ease-editorial)",
                  }}
                  className="h-full"
                />
                <span
                  style={{ backgroundColor: "var(--nyt-ink)" }}
                  className="absolute top-0 bottom-0 left-1/2 w-[2px] -translate-x-1/2"
                  aria-hidden="true"
                />
              </div>

              <div
                style={{ color: "var(--nyt-ink-muted)", fontFamily: "var(--nyt-font-mono)" }}
                className="nyt-tabular flex items-center justify-between text-[11px]"
              >
                <span>
                  {isZh
                    ? `未决席位：${race.totalSeats - race.blueSeats - race.redSeats}`
                    : `UNDECIDED: ${race.totalSeats - race.blueSeats - race.redSeats}`}
                </span>
                <span>{isZh ? "中线 = 过半门槛" : "CENTER = MAJORITY"}</span>
              </div>
            </div>

            {/* Live Precinct Updates Feed */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <NytIcon icon={Radio} size="sm" />
                <h2 className="text-[12px] font-bold tracking-[0.08em] uppercase">
                  {isZh ? "选区实时速递" : "LIVE PRECINCT DISPATCHES"}
                </h2>
              </div>

              <div className="space-y-2.5">
                {LIVE_PRECINCT_FEED.map((entry) => (
                  <div
                    key={entry.time}
                    style={{ borderLeftColor: "var(--nyt-primary)" }}
                    className="border-l-2 pl-3 text-[13px] leading-relaxed"
                  >
                    <span
                      style={{
                        color: "var(--nyt-primary-ink)",
                        fontFamily: "var(--nyt-font-mono)",
                      }}
                      className="nyt-tabular mr-2 text-[11.5px] font-bold"
                    >
                      {entry.time}
                    </span>
                    <span style={{ color: "var(--nyt-ink-secondary)" }}>
                      {isZh ? entry.zh : entry.en}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <NytDoubleRule />

        {/* County Breakdown Sortable Table (overflow-x-auto) */}
        <section className="space-y-3">
          <NytSectionHeader
            withDoubleRule={false}
            kicker={isZh ? "分选区票箱明细" : "COUNTY & PRECINCT BREAKDOWN"}
            title={
              isZh
                ? "关键选区开票进度与 2022 基线摇摆幅度"
                : "Key County Returns & Shift vs. 2022 Baseline"
            }
            action={
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  style={{ color: "var(--nyt-ink-muted)" }}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold"
                >
                  <NytIcon icon={ArrowUpDown} size="xs" />
                  {isZh ? "排序：" : "Sort:"}
                </span>
                {(
                  [
                    { id: "votes", zh: "总票数", en: "Votes" },
                    { id: "reporting", zh: "开票率", en: "% In" },
                    { id: "margin", zh: "差距", en: "Margin" },
                  ] as const
                ).map((col) => (
                  <NytButton
                    key={col.id}
                    variant={sortBy === col.id ? "ink" : "default"}
                    size="sm"
                    onClick={() => setSortBy(col.id)}
                  >
                    {isZh ? col.zh : col.en}
                  </NytButton>
                ))}
              </div>
            }
          />

          {/* Upshot-Style County Swing Diverging SVG Graphic */}
          <div
            style={{
              backgroundColor: "var(--nyt-surface)",
              borderColor: "var(--nyt-border)",
            }}
            className="border p-4"
          >
            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
              <div className="text-[12px] font-bold">
                {isZh
                  ? "选区相对 2022 基线摇摆幅（百分点）"
                  : "Precinct swing vs. 2022 baseline (percentage points)"}
              </div>
              <div
                style={{ color: "var(--nyt-ink-muted)", fontFamily: "var(--nyt-font-mono)" }}
                className="nyt-tabular text-[10.5px]"
              >
                {isZh ? "← 偏向民盟蓝 | 偏向联盟红 →" : "← MORE CIVIC BLUE | MORE CRIMSON →"}
              </div>
            </div>
            <svg
              viewBox="0 0 560 132"
              className="h-[124px] w-full"
              role="img"
              aria-label={
                isZh
                  ? "各选区相对 2022 基线的党派摇摆条形图"
                  : "Diverging county swing chart relative to 2022 baseline"
              }
            >
              {/* Zero-axis center reference */}
              <line
                x1="340"
                y1="8"
                x2="340"
                y2="114"
                stroke="var(--nyt-border-strong)"
                strokeWidth="1.2"
              />
              <line
                x1="210"
                y1="8"
                x2="210"
                y2="114"
                stroke="var(--nyt-chart-grid)"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              <line
                x1="470"
                y1="8"
                x2="470"
                y2="114"
                stroke="var(--nyt-chart-grid)"
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              {sortedCounties.map((c, idx) => {
                const y = 16 + idx * 25;
                const adjSwing =
                  c.swing +
                  (scenario === "mail-surge" ? 1.4 : scenario === "rural-bump" ? -2.1 : 0);
                const clamped = Math.max(-6, Math.min(6, adjSwing));
                const barW = Math.abs(clamped) * 20;
                const isBlue = clamped >= 0;
                const xStart = isBlue ? 340 - barW : 340;
                return (
                  <g key={c.id}>
                    <text x="6" y={y + 12} fill="var(--nyt-ink)" fontSize="10.5" fontWeight="600">
                      {isZh ? c.county.zh : c.county.en}
                    </text>
                    <rect
                      x={xStart}
                      y={y + 2}
                      width={Math.max(4, barW)}
                      height="13"
                      fill={isBlue ? "var(--nyt-party-blue)" : "var(--nyt-party-red)"}
                    />
                    <text
                      x={isBlue ? xStart - 5 : xStart + barW + 5}
                      y={y + 12}
                      textAnchor={isBlue ? "end" : "start"}
                      fill={isBlue ? "var(--nyt-party-blue-ink)" : "var(--nyt-party-red-ink)"}
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="var(--nyt-font-mono)"
                    >
                      {isBlue ? `B +${clamped.toFixed(1)}` : `R +${Math.abs(clamped).toFixed(1)}`}
                    </text>
                  </g>
                );
              })}
              <text
                x="210"
                y="128"
                textAnchor="middle"
                fill="var(--nyt-chart-axis)"
                fontSize="9"
                fontFamily="var(--nyt-font-mono)"
              >
                B +6
              </text>
              <text
                x="340"
                y="128"
                textAnchor="middle"
                fill="var(--nyt-ink)"
                fontSize="9"
                fontWeight="700"
                fontFamily="var(--nyt-font-mono)"
              >
                0
              </text>
              <text
                x="470"
                y="128"
                textAnchor="middle"
                fill="var(--nyt-chart-axis)"
                fontSize="9"
                fontFamily="var(--nyt-font-mono)"
              >
                R +6
              </text>
            </svg>
          </div>

          <div style={{ borderColor: "var(--nyt-border)" }} className="overflow-x-auto border">
            <table className="w-full min-w-[580px] border-collapse text-left text-[13px]">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--nyt-surface-elevated)",
                    borderBottomColor: "var(--nyt-border)",
                    color: "var(--nyt-ink-muted)",
                  }}
                  className="border-b text-[11px] font-bold tracking-[0.06em] uppercase"
                >
                  <th className="px-3 py-2.5">{isZh ? "选区 / 区域" : "County / Belt"}</th>
                  <th className="px-3 py-2.5 text-right">{isZh ? "已开票" : "% In"}</th>
                  <th className="px-3 py-2.5 text-right">{isZh ? "民盟蓝" : "Civic Blue"}</th>
                  <th className="px-3 py-2.5 text-right">{isZh ? "联盟红" : "Crimson"}</th>
                  <th className="px-3 py-2.5 text-right">{isZh ? "总票数" : "Total Votes"}</th>
                  <th className="px-3 py-2.5 text-right">
                    {isZh ? "相对 2022 摇摆" : "Shift vs. 2022"}
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedCounties.map((c) => (
                  <tr
                    key={c.id}
                    style={{ borderBottomColor: "var(--nyt-border)" }}
                    className="border-b last:border-b-0"
                  >
                    <td className="px-3 py-2.5">
                      <div className="font-bold">{isZh ? c.county.zh : c.county.en}</div>
                      <div style={{ color: "var(--nyt-ink-muted)" }} className="text-[11.5px]">
                        {isZh ? c.region.zh : c.region.en}
                      </div>
                    </td>
                    <td
                      style={{
                        fontFamily: "var(--nyt-font-mono)",
                        color: "var(--nyt-ink-secondary)",
                      }}
                      className="nyt-tabular px-3 py-2.5 text-right font-semibold"
                    >
                      {c.reporting}%
                    </td>
                    <td
                      style={{
                        fontFamily: "var(--nyt-font-mono)",
                        color: "var(--nyt-party-blue-ink)",
                      }}
                      className="nyt-tabular px-3 py-2.5 text-right font-bold"
                    >
                      {c.bluePct.toFixed(1)}%
                    </td>
                    <td
                      style={{
                        fontFamily: "var(--nyt-font-mono)",
                        color: "var(--nyt-party-red-ink)",
                      }}
                      className="nyt-tabular px-3 py-2.5 text-right font-bold"
                    >
                      {c.redPct.toFixed(1)}%
                    </td>
                    <td
                      style={{ fontFamily: "var(--nyt-font-mono)" }}
                      className="nyt-tabular px-3 py-2.5 text-right"
                    >
                      {c.votes.toLocaleString()}
                    </td>
                    <td className="px-3 py-2.5 text-right whitespace-nowrap">
                      <NytBadge tone={c.swing >= 0 ? "blue" : "red"}>
                        <span
                          style={{ fontFamily: "var(--nyt-font-mono)" }}
                          className="nyt-tabular"
                        >
                          {c.swing >= 0
                            ? `B +${c.swing.toFixed(1)}`
                            : `R +${Math.abs(c.swing).toFixed(1)}`}
                        </span>
                      </NytBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Authoritative Serif Data-Desk Analysis Prose */}
        <article
          style={{
            backgroundColor: "var(--nyt-surface)",
            borderColor: "var(--nyt-border)",
          }}
          className="space-y-3 border p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              style={{ color: "var(--nyt-primary-ink)" }}
              className="text-[11px] font-bold tracking-[0.09em] uppercase"
            >
              {isZh ? "数据新闻台深度解读" : "DATA DESK ANALYSIS"}
            </span>
            <span
              style={{ color: "var(--nyt-ink-muted)", fontFamily: "var(--nyt-font-mono)" }}
              className="nyt-tabular flex items-center gap-1 text-[11px]"
            >
              <NytIcon icon={Clock} size="xs" />
              {isZh ? "3 分钟阅读" : "3 MIN READ"}
            </span>
          </div>

          <h3 className="nyt-headline text-[21px] font-bold">
            {isZh
              ? "为什么近郊通勤带的邮寄选票结构，决定了最终指针落点"
              : "Why Inner-Suburban Mail-In Cohorts Anchor Tonight's Final Forecast"}
          </h3>

          <p
            style={{ color: "var(--nyt-ink-secondary)", fontFamily: "var(--nyt-font-serif)" }}
            className="max-w-prose text-[15.5px] leading-[1.74]"
          >
            {isZh
              ? "与四年前不同，本次开票最显著的统计信号并非核心城区投票率飙升，而是威斯特谷与河湾科技廊两处混合居住郊区持续释放出高于基线 2.7 至 3.8 个百分点的偏蓝摇摆。只要北港市剩余缺席选票维持历史区间，即使北部乡县维持高投票率，预测指针仍将稳定停留在民盟领先区间。"
              : "Unlike four years ago, tonight's decisive signal is not urban turnout alone, but a durable +2.7 to +3.8 point Civic Blue shift across mixed-zoning commuter counties like Westvale and Riverbend. Provided Northport's uncounted absentee ballots match historical benchmarks, the forecast needle holds firm despite strong rural turnout."}
          </p>

          <NytAlert
            tone="verified"
            title={isZh ? "预测模型方法论与样本说明" : "Forecast Model & Methodology"}
          >
            {isZh
              ? "实时概率模型结合州选务局每 90 秒汇总的票箱回报、2022 年同口径选区摇摆斜率及已核验提前邮寄选票结构动态重算，区间基于 10,000 次蒙特卡洛抽样。"
              : "Live probabilities combine official 90-second county tabulation feeds, 2022 precinct baselines, and verified early mail-in ballot composition across 10,000 Monte Carlo simulations."}
          </NytAlert>
        </article>

        <NytDoubleRule />

        <footer
          style={{ color: "var(--nyt-ink-muted)" }}
          className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]"
        >
          <span>
            {isZh
              ? "© 2026 《大都会纪事报》选举数据新闻台 · 选务接口每 90 秒校核"
              : "© 2026 The Metropolitan Chronicle Data Desk · Tabulation verified every 90s"}
          </span>
          <span style={{ fontFamily: "var(--nyt-font-mono)" }} className="nyt-tabular">
            {isZh ? `已开票 ${race.reportingPct}%` : `${race.reportingPct}% ESTIMATED IN`}
          </span>
        </footer>
      </div>
    </div>
  );
}
