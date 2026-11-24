import { ArrowRight, Clock, Compass, Plane, Radio, RefreshCw, Volume2, Wrench } from "lucide-react";
import * as React from "react";
import {
  FlapButton,
  FlapCabinet,
  FlapIcon,
  FlapStatusLamp,
  FlapTerminalMark,
  SplitFlapWord,
  type FlapLocale,
  type FlapTone,
} from "../primitives";

interface BoardWaveRow {
  time: string;
  flight: string;
  destination: string;
  gate: string;
  status: string;
  tone: FlapTone;
}

const BOARD_WAVES: BoardWaveRow[][] = [
  [
    {
      time: "09:45",
      flight: "SL-402",
      destination: "TOKYO HND",
      gate: "B14",
      status: "BOARDING",
      tone: "emerald",
    },
    {
      time: "10:15",
      flight: "AV-118",
      destination: "ZURICH   ",
      gate: "A06",
      status: "ON TIME ",
      tone: "yellow",
    },
    {
      time: "10:40",
      flight: "CR-804",
      destination: "MILAN MXP",
      gate: "C09",
      status: "DELAY 20",
      tone: "coral",
    },
    {
      time: "11:05",
      flight: "SL-219",
      destination: "SINGAPORE",
      gate: "B02",
      status: "GATE OPN",
      tone: "white",
    },
  ],
  [
    {
      time: "11:20",
      flight: "SL-510",
      destination: "OSAKA KIX",
      gate: "B11",
      status: "BOARDING",
      tone: "emerald",
    },
    {
      time: "11:45",
      flight: "AV-304",
      destination: "VIENNA   ",
      gate: "A04",
      status: "ON TIME ",
      tone: "yellow",
    },
    {
      time: "12:10",
      flight: "CR-912",
      destination: "SEOUL ICN",
      gate: "C12",
      status: "FINAL CL",
      tone: "coral",
    },
    {
      time: "12:35",
      flight: "SL-771",
      destination: "SYDNEY   ",
      gate: "D08",
      status: "SCHEDULD",
      tone: "white",
    },
  ],
];

const GATE_BAYS = [
  {
    bay: "CONCOURSE A",
    gates: "A01 – A12",
    active: "09",
    status: "ontime" as const,
    note: { zh: "欧洲快线 · 正常", en: "Euro Express · Clear" },
  },
  {
    bay: "CONCOURSE B",
    gates: "B01 – B16",
    active: "14",
    status: "boarding" as const,
    note: { zh: "亚太干线 · 登机中", en: "Asia Pacific · Boarding" },
  },
  {
    bay: "CONCOURSE C",
    gates: "C01 – C14",
    active: "07",
    status: "delayed" as const,
    note: { zh: "侧风流控 · 延误 2 班", en: "Crosswind · 2 Holds" },
  },
  {
    bay: "CONCOURSE D",
    gates: "D01 – D10",
    active: "06",
    status: "scheduled" as const,
    note: { zh: "洲际重型 · 候机", en: "Long-Haul · Staging" },
  },
];

export default function SplitFlapLanding({ locale = "zh" }: { locale?: FlapLocale }) {
  const isZh = locale === "zh";
  const [waveIdx, setWaveIdx] = React.useState(0);
  const [flipCounter, setFlipCounter] = React.useState(1);

  const activeRows = BOARD_WAVES[waveIdx];
  const clockText = waveIdx === 0 ? "09:42" : "11:18";

  const triggerNextWave = () => {
    setWaveIdx((i) => (i + 1) % BOARD_WAVES.length);
    setFlipCounter((c) => c + 1);
  };

  const ENGINEERING = [
    {
      icon: Wrench,
      code: "01 · CASSETTE",
      title: isZh ? "40 叶片机械鼓轮模组" : "40-Blade Drum Cassette",
      desc: isZh
        ? "每枚字符格均由独立上下深黑翻页与 1px 中心轴缝构成，左右金属销钉精准锚定字形对位。"
        : "Each cell splits into shaded upper and lower flaps bisected by a 1px mechanical hinge seam and metallic side pins.",
    },
    {
      icon: Volume2,
      code: "02 · CASCADE",
      title: isZh ? "左至右级联翻牌波浪" : "Left-to-Right Cascade Wave",
      desc: isZh
        ? "基于 @keyframes flp-hinge 的 190ms 重力下落翻转，仅在航班更动或手动刷新时触发脆响波浪。"
        : "A 190ms gravity-drop rotation (@keyframes flp-hinge) ripples left-to-right only on live dispatch updates.",
    },
    {
      icon: Radio,
      code: "03 · CHROMATICS",
      title: isZh ? "高辨识航站信号色灯" : "Concourse Signal Chromatics",
      desc: isZh
        ? "出发黄（#f5c518 / 浅色 #9a6f00）、登机绿（#22c55e）与延误红（#ef4444）在暗黑机柜与拉丝铝大厅皆清晰可读。"
        : "Departure yellow (#f5c518 / #9a6f00 light ink), signal emerald, and alert coral keep gate statuses sharp across both concourse themes.",
    },
  ];

  return (
    <div className="flp-root min-h-full w-full overflow-x-hidden">
      {/* Concourse Bulkhead Top Header */}
      <header
        style={{
          borderColor: "var(--flp-rule)",
          backgroundColor: "var(--flp-bg-surface)",
        }}
        className="border-b px-4 py-4 sm:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <FlapTerminalMark className="h-8 w-8" />
            <div className="min-w-0">
              <div className="flp-display text-lg font-bold tracking-[0.06em] uppercase text-[var(--flp-ink)]">
                {isZh ? "四号航站翻牌大厅" : "SOLARI TERMINAL 04"}
              </div>
              <div className="flp-mono text-[10px] tracking-[0.14em] uppercase text-[var(--flp-ink-muted)]">
                {isZh ? "国际出发主控机柜 · BAY 04" : "INTERNATIONAL DEPARTURES · MASTER BAY 04"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <FlapIcon icon={Clock} size="xs" className="text-[var(--flp-yellow-text)]" />
              <SplitFlapWord
                text={clockText}
                length={5}
                tone="yellow"
                size="xs"
                cycleKey={flipCounter}
              />
            </div>
            <FlapStatusLamp status="boarding" label={isZh ? "运行中" : "LIVE"} blink />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-8 sm:py-12">
        {/* Hero Section + Live Master Departure Board */}
        <section className="space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="min-w-0 max-w-2xl space-y-2.5">
              <div className="flp-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--flp-yellow-text)]">
                {isZh
                  ? "中世纪末航站机械翻牌美学 · TN-THEME-050"
                  : "MID-CENTURY ELECTRO-MECHANICAL TIMETABLE · TN-THEME-050"}
              </div>
              <h1 className="flp-display text-3xl leading-tight font-bold uppercase text-[var(--flp-ink)] sm:text-4xl">
                {isZh
                  ? "每一班航程的启程，皆由机械轴缝清脆落定。"
                  : "Every departure snaps into place across hinged charcoal drums."}
              </h1>
              <p className="text-sm leading-relaxed text-[var(--flp-ink-secondary)]">
                {isZh
                  ? "致敬经典 Solari 航站翻牌机柜：哑光阳极炭黑外壳承载发光出发黄与信号灯字块，将时刻表变成可触摸的工业建筑。"
                  : "Built around matte anodized charcoal cassettes, glowing departure yellow glyphs, and brushed aluminum concourse frames."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <FlapButton variant="yellow" onClick={triggerNextWave}>
                <FlapIcon icon={RefreshCw} size="xs" />
                <span>{isZh ? "触发全板翻牌" : "Flip Next Wave"}</span>
              </FlapButton>
              <FlapButton variant="outline" onClick={() => setFlipCounter((c) => c + 1)}>
                <span>{isZh ? "重播波浪" : "Replay Cascade"}</span>
                <FlapIcon icon={ArrowRight} size="xs" />
              </FlapButton>
            </div>
          </div>

          {/* Monumental Master Split-Flap Cabinet */}
          <FlapCabinet
            title={
              isZh
                ? "DEPARTURES · 四号航站出发总览板"
                : "DEPARTURES · SOLARI TERMINAL 04 MASTER BOARD"
            }
            rightMeta={
              <span style={{ color: "var(--flp-tile-yellow)" }}>
                {`WAVE 0${waveIdx + 1}/02 · UTC ${clockText}`}
              </span>
            }
          >
            <div className="overflow-x-auto pb-1">
              <div className="min-w-[660px] space-y-2.5">
                {/* Column Header Rail */}
                <div
                  style={{ color: "var(--flp-tile-muted)", borderColor: "var(--flp-tile-border)" }}
                  className="flp-mono grid grid-cols-12 gap-2 border-b pb-2 text-[10px] font-semibold tracking-[0.14em] uppercase"
                >
                  <div className="col-span-2">{isZh ? "时间 TIME" : "TIME"}</div>
                  <div className="col-span-2">{isZh ? "航班 FLT" : "FLIGHT"}</div>
                  <div className="col-span-4">{isZh ? "目的地 DESTINATION" : "DESTINATION"}</div>
                  <div className="col-span-1">{isZh ? "口 GATE" : "GATE"}</div>
                  <div className="col-span-3 text-right">{isZh ? "状态 REMARKS" : "REMARKS"}</div>
                </div>

                {/* Live Flapping Rows */}
                {activeRows.map((row, rowIdx) => (
                  <div
                    key={`${row.flight}-${rowIdx}`}
                    className="grid grid-cols-12 items-center gap-2 py-0.5"
                  >
                    <div className="col-span-2">
                      <SplitFlapWord
                        text={row.time}
                        length={5}
                        tone="yellow"
                        size="sm"
                        cycleKey={flipCounter}
                        staggerMs={24}
                      />
                    </div>
                    <div className="col-span-2">
                      <SplitFlapWord
                        text={row.flight}
                        length={6}
                        tone="white"
                        size="sm"
                        cycleKey={flipCounter}
                        staggerMs={24}
                      />
                    </div>
                    <div className="col-span-4">
                      <SplitFlapWord
                        text={row.destination}
                        length={9}
                        tone="white"
                        size="sm"
                        cycleKey={flipCounter}
                        staggerMs={22}
                      />
                    </div>
                    <div className="col-span-1">
                      <SplitFlapWord
                        text={row.gate}
                        length={3}
                        tone="yellow"
                        size="sm"
                        cycleKey={flipCounter}
                        staggerMs={24}
                      />
                    </div>
                    <div className="col-span-3 flex justify-end">
                      <SplitFlapWord
                        text={row.status}
                        length={8}
                        tone={row.tone}
                        size="sm"
                        cycleKey={flipCounter}
                        staggerMs={24}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FlapCabinet>
        </section>

        {/* Three Electro-Mechanical Pillars */}
        <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {ENGINEERING.map((item) => (
            <div
              key={item.code}
              style={{
                backgroundColor: "var(--flp-bg-surface)",
                borderColor: "var(--flp-rule)",
                borderRadius: "var(--flp-radius-bay)",
              }}
              className="min-w-0 space-y-3 border p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flp-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--flp-yellow-text)]">
                  {item.code}
                </span>
                <FlapIcon icon={item.icon} size="md" className="text-[var(--flp-ink-muted)]" />
              </div>
              <h2 className="flp-display text-lg font-bold uppercase text-[var(--flp-ink)]">
                {item.title}
              </h2>
              <p className="text-xs leading-relaxed text-[var(--flp-ink-secondary)]">{item.desc}</p>
            </div>
          ))}
        </section>

        {/* Concourse Gate Status Matrix */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FlapIcon icon={Compass} size="sm" className="text-[var(--flp-yellow-text)]" />
              <h2 className="flp-display text-xl font-bold uppercase text-[var(--flp-ink)]">
                {isZh ? "四号航站廊桥通道概览" : "TERMINAL 04 CONCOURSE MATRIX"}
              </h2>
            </div>
            <span className="flp-mono text-xs text-[var(--flp-ink-muted)]">
              <FlapIcon icon={Plane} size="xs" className="mr-1 inline" />
              {isZh ? "36 组机械登机口在线" : "36 ACTIVE GATE MODULES"}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GATE_BAYS.map((bay) => (
              <div
                key={bay.bay}
                style={{
                  backgroundColor: "var(--flp-bg-elevated)",
                  borderColor: "var(--flp-rule)",
                  borderRadius: "var(--flp-radius-bay)",
                }}
                className="min-w-0 space-y-3 border p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flp-mono text-xs font-bold text-[var(--flp-ink)]">
                    {bay.bay}
                  </span>
                  <FlapStatusLamp
                    status={bay.status}
                    label={bay.status.toUpperCase()}
                    blink={bay.status === "boarding"}
                  />
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="flp-mono text-[11px] text-[var(--flp-ink-muted)]">
                    {bay.gates}
                  </span>
                  <span className="flp-mono text-lg font-bold text-[var(--flp-yellow-text)]">
                    {`${bay.active} FLT`}
                  </span>
                </div>
                <div className="border-t border-[var(--flp-rule-faint)] pt-2 text-xs text-[var(--flp-ink-secondary)]">
                  {isZh ? bay.note.zh : bay.note.en}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
