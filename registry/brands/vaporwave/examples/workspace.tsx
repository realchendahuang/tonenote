import * as React from "react";
import {
  Activity,
  Flame,
  Gamepad2,
  Gauge,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Trophy,
  Zap,
} from "lucide-react";
import {
  VaporBadge,
  VaporButton,
  VaporChromeCard,
  VaporIcon,
  VaporSegmented,
  VaporVhsOsd,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";
type PresetId = "nightcall" | "outrun" | "mallsoft";
type SectorFilter = "all" | "neon-bay" | "chrome-loop";

const PRESETS: Record<PresetId, { bpm: number; grid: boolean[][] }> = {
  nightcall: {
    bpm: 112,
    grid: [
      [true, false, false, false, true, false, false, false],
      [false, false, true, false, false, false, true, false],
      [true, false, true, true, false, true, false, true],
      [true, true, false, false, true, false, true, false],
    ],
  },
  outrun: {
    bpm: 134,
    grid: [
      [true, false, true, false, true, false, true, false],
      [false, false, true, false, false, false, true, true],
      [true, true, false, true, true, false, true, true],
      [true, false, true, true, true, false, true, false],
    ],
  },
  mallsoft: {
    bpm: 92,
    grid: [
      [true, false, false, false, false, false, true, false],
      [false, false, false, true, false, false, false, true],
      [true, false, false, true, false, true, false, false],
      [false, true, false, false, true, false, false, true],
    ],
  },
};

const LEADERBOARD = [
  {
    rank: "01",
    pilot: "K.TANAKA",
    sector: "neon-bay" as const,
    car: "TESTA-87 TURBO",
    score: "984,200",
    tier: "GOLD",
  },
  {
    rank: "02",
    pilot: "NOVA-808",
    sector: "chrome-loop" as const,
    car: "COUNTACH-V12",
    score: "912,450",
    tier: "CYAN",
  },
  {
    rank: "03",
    pilot: "MALL-DREAM",
    sector: "neon-bay" as const,
    car: "DELOREAN-DMC",
    score: "876,900",
    tier: "MAGENTA",
  },
  {
    rank: "04",
    pilot: "LASER-KID",
    sector: "chrome-loop" as const,
    car: "SYNTH-GT 1986",
    score: "815,300",
    tier: "CYAN",
  },
];

export default function VaporwaveWorkspaceExample({
  locale = "zh",
}: {
  locale?: WorkspaceLocale;
}) {
  const isZh = locale === "zh";

  const [preset, setPreset] = React.useState<PresetId>("nightcall");
  const [bpm, setBpm] = React.useState(PRESETS.nightcall.bpm);
  const [steps, setSteps] = React.useState<boolean[][]>(
    PRESETS.nightcall.grid.map((row) => [...row])
  );
  const [playing, setPlaying] = React.useState(false);
  const [activeCol, setActiveCol] = React.useState(0);
  const [sectorFilter, setSectorFilter] = React.useState<SectorFilter>("all");

  React.useEffect(() => {
    if (!playing) return;
    const intervalMs = Math.max(110, Math.round((60_000 / bpm) / 2));
    const id = window.setInterval(() => {
      setActiveCol((c) => (c + 1) % 8);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [playing, bpm]);

  const applyPreset = (next: PresetId) => {
    setPreset(next);
    setBpm(PRESETS[next].bpm);
    setSteps(PRESETS[next].grid.map((row) => [...row]));
    setActiveCol(0);
  };

  const toggleCell = (rowIdx: number, colIdx: number) => {
    setSteps((prev) =>
      prev.map((row, r) => (r === rowIdx ? row.map((v, c) => (c === colIdx ? !v : v)) : row))
    );
  };

  const activeNotesCount = steps.flat().filter(Boolean).length;

  const CHANNELS = [
    {
      name: isZh ? "底鼓 KICK" : "KICK-808",
      activeBg: "var(--vap-magenta-fill)",
      activeFg: "var(--vap-on-magenta)",
    },
    {
      name: isZh ? "军鼓 SNARE" : "SNARE-808",
      activeBg: "var(--vap-cyan-fill)",
      activeFg: "var(--vap-on-cyan)",
    },
    {
      name: isZh ? "琶音 ARP" : "POLY-ARP",
      activeBg: "var(--vap-gold-fill)",
      activeFg: "var(--vap-on-gold)",
    },
    {
      name: isZh ? "贝斯 BASS" : "JUNO-BASS",
      activeBg: "var(--vap-magenta-fill)",
      activeFg: "var(--vap-on-magenta)",
    },
  ];

  const visibleRows =
    sectorFilter === "all"
      ? LEADERBOARD
      : LEADERBOARD.filter((row) => row.sector === sectorFilter);

  return (
    <div className="vap-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1220px] px-4 py-6 sm:px-6 sm:py-8">
        {/* Top Arcade HUD Header */}
        <header
          style={{ borderColor: "var(--vap-border-strong)" }}
          className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <VaporBadge tone="cyan" solid>
                <VaporIcon icon={Gamepad2} size="xs" />
                <span>{isZh ? "街机合成中控台" : "ARCADE OUTRUN DECK"}</span>
              </VaporBadge>
              <VaporVhsOsd
                mode={playing ? "REC" : "PAUSE"}
                timestamp={`${bpm} BPM`}
                channel="SYNTH-BUS 04"
              />
            </div>
            <h1 className="vap-display mt-2 text-2xl font-extrabold text-[var(--vap-ink)] sm:text-3xl">
              {isZh ? "80s 合成器鼓机与街机遥测看板" : "SYNTH SEQUENCER & ARCADE TELEMETRY"}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <VaporButton
              size="sm"
              variant={playing ? "gold" : "cyan"}
              onClick={() => setPlaying((p) => !p)}
            >
              <VaporIcon icon={playing ? Pause : Play} size="xs" />
              <span>
                {playing
                  ? isZh
                    ? "暂停步进"
                    : "STOP CLOCK"
                  : isZh
                    ? "启动步进"
                    : "RUN CLOCK"}
              </span>
            </VaporButton>
            <VaporButton size="sm" variant="chrome" onClick={() => applyPreset(preset)}>
              <VaporIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置乐段" : "RESET"}</span>
            </VaporButton>
          </div>
        </header>

        {/* 4 Neon KPI Cards */}
        <section className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            {
              icon: Trophy,
              label: isZh ? "最高分纪录" : "HIGH SCORE",
              value: "984,200",
              sub: "SECTOR 01 · GOLD",
              accent: "gold" as const,
              textVar: "var(--vap-gold-text)",
            },
            {
              icon: Activity,
              label: isZh ? "步进节拍" : "MASTER CLOCK",
              value: `${bpm} BPM`,
              sub: playing ? (isZh ? "同步运行中" : "SYNC LOCKED") : isZh ? "待机就绪" : "STANDBY",
              accent: "cyan" as const,
              textVar: "var(--vap-cyan-text)",
            },
            {
              icon: Zap,
              label: isZh ? "触发步数" : "ACTIVE TRIGGERS",
              value: `${activeNotesCount} / 32`,
              sub: `STEP 0${activeCol + 1} / 08`,
              accent: "magenta" as const,
              textVar: "var(--vap-magenta-text)",
            },
            {
              icon: Gauge,
              label: isZh ? "涡轮增压" : "TURBO BOOST",
              value: preset === "outrun" ? "1.8 BAR" : "1.2 BAR",
              sub: preset.toUpperCase(),
              accent: "none" as const,
              textVar: "var(--vap-violet-text)",
            },
          ].map((kpi) => (
            <VaporChromeCard key={kpi.label} accent={kpi.accent} className="min-w-0 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="vap-mono text-[10px] font-semibold uppercase text-[var(--vap-ink-muted)]">
                  {kpi.label}
                </span>
                <VaporIcon icon={kpi.icon} size="xs" className="text-[var(--vap-ink-muted)]" />
              </div>
              <div
                style={{ color: kpi.textVar }}
                className="vap-display mt-2 text-lg font-extrabold sm:text-2xl"
              >
                {kpi.value}
              </div>
              <div className="vap-mono mt-1 text-[10px] text-[var(--vap-ink-muted)]">{kpi.sub}</div>
            </VaporChromeCard>
          ))}
        </section>

        {/* Main Grid: 8-Step Synth Drum Matrix + Leaderboard */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive 8-Step Pattern Sequencer */}
          <VaporChromeCard accent="magenta" className="min-w-0 p-5 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="vap-display inline-flex items-center gap-1.5 text-sm font-bold text-[var(--vap-ink)]">
                  <VaporIcon icon={SlidersHorizontal} size="sm" className="text-[var(--vap-magenta-text)]" />
                  <span>{isZh ? "4 轨 8 步合成器矩阵" : "4×8 SYNTH PATTERN MATRIX"}</span>
                </h2>
                <p className="mt-1 text-xs text-[var(--vap-ink-muted)]">
                  {isZh
                    ? "点击任意霓虹方块编排鼓点与琶音，或切换预置曲风。"
                    : "Toggle neon trigger pads live or switch vintage rhythm presets."}
                </p>
              </div>
              <VaporSegmented
                value={preset}
                onChange={applyPreset}
                options={[
                  { value: "nightcall", label: "NIGHTCALL" },
                  { value: "outrun", label: "OUTRUN" },
                  { value: "mallsoft", label: "MALLSOFT" },
                ]}
              />
            </div>

            {/* BPM Stepper */}
            <div
              style={{
                borderColor: "var(--vap-border)",
                backgroundColor: "var(--vap-elevated)",
              }}
              className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-[6px] border px-3.5 py-2.5"
            >
              <span className="vap-mono text-xs font-semibold text-[var(--vap-ink)]">
                {isZh ? "节拍速度 (TEMPO)" : "TEMPO CLOCK"}: {bpm} BPM
              </span>
              <div className="flex items-center gap-2">
                <VaporButton
                  size="sm"
                  variant="chrome"
                  onClick={() => setBpm((b) => Math.max(80, b - 4))}
                >
                  <span>-4</span>
                </VaporButton>
                <VaporButton
                  size="sm"
                  variant="chrome"
                  onClick={() => setBpm((b) => Math.min(156, b + 4))}
                >
                  <span>+4</span>
                </VaporButton>
              </div>
            </div>

            {/* Step Pads (Mobile-Safe Compact Grid) */}
            <div className="space-y-2.5">
              {CHANNELS.map((ch, rIdx) => (
                <div
                  key={ch.name}
                  className="grid grid-cols-1 gap-1.5 sm:grid-cols-12 sm:items-center"
                >
                  <div className="vap-mono min-w-0 text-[11px] font-semibold text-[var(--vap-ink-secondary)] sm:col-span-3">
                    {ch.name}
                  </div>
                  <div className="grid min-w-0 grid-cols-8 gap-1.5 sm:col-span-9">
                    {steps[rIdx].map((on, cIdx) => {
                      const isPlayhead = playing && activeCol === cIdx;
                      return (
                        <button
                          key={cIdx}
                          type="button"
                          onClick={() => toggleCell(rIdx, cIdx)}
                          aria-label={`${ch.name} step ${cIdx + 1}`}
                          aria-pressed={on}
                          style={{
                            backgroundColor: on ? ch.activeBg : "var(--vap-inset)",
                            color: on ? ch.activeFg : "var(--vap-ink-muted)",
                            borderColor: isPlayhead
                              ? "var(--vap-gold)"
                              : on
                                ? "var(--vap-border-strong)"
                                : "var(--vap-border)",
                          }}
                          className="vap-snap vap-mono flex h-9 cursor-pointer items-center justify-center rounded-[4px] border-[1.5px] text-[10px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vap-cyan-text)]"
                        >
                          {cIdx + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </VaporChromeCard>

          {/* Arcade Outrun Leaderboard */}
          <VaporChromeCard accent="cyan" className="min-w-0 p-5 lg:col-span-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <h2 className="vap-display inline-flex items-center gap-1.5 text-sm font-bold text-[var(--vap-ink)]">
                <VaporIcon icon={Flame} size="sm" className="text-[var(--vap-gold-text)]" />
                <span>{isZh ? "午夜赛道积分榜" : "OUTRUN LEADERBOARD"}</span>
              </h2>
              <VaporSegmented
                value={sectorFilter}
                onChange={setSectorFilter}
                options={[
                  { value: "all", label: isZh ? "全赛道" : "ALL" },
                  { value: "neon-bay", label: "BAY" },
                  { value: "chrome-loop", label: "LOOP" },
                ]}
              />
            </div>

            <div className="space-y-2.5">
              {visibleRows.map((row) => (
                <div
                  key={row.rank}
                  style={{
                    borderColor: "var(--vap-border)",
                    backgroundColor: "var(--vap-elevated)",
                  }}
                  className="flex items-center justify-between gap-3 rounded-[6px] border px-3.5 py-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <VaporBadge
                      tone={
                        row.tier === "GOLD"
                          ? "gold"
                          : row.tier === "CYAN"
                            ? "cyan"
                            : "magenta"
                      }
                      solid
                    >
                      {row.rank}
                    </VaporBadge>
                    <div className="min-w-0">
                      <div className="vap-mono truncate text-xs font-bold text-[var(--vap-ink)]">
                        {row.pilot}
                      </div>
                      <div className="vap-mono truncate text-[10px] text-[var(--vap-ink-muted)]">
                        {row.car}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="vap-display text-sm font-bold text-[var(--vap-cyan-text)]">
                      {row.score}
                    </div>
                    <div className="vap-mono text-[10px] uppercase text-[var(--vap-ink-muted)]">
                      {row.sector}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </VaporChromeCard>
        </div>
      </div>
    </div>
  );
}
