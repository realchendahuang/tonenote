import { Activity, Cog, Gauge, Play, RotateCcw, Timer, Watch } from "lucide-react";
import * as React from "react";
import {
  TtnBadge,
  TtnButton,
  TtnChronoSubdial,
  TtnIcon,
  TtnKnurledDial,
  TtnToggle,
  TtnWatchCase,
  type TtnLocale,
  type TtnSubdialMode,
} from "../primitives";

interface EscapementPreset {
  id: string;
  label: { zh: string; en: string };
  beatRateVph: number;
  powerHours: number;
  tachyUnits: number;
  preferredMode: TtnSubdialMode;
  beatErrorMs: string;
  summary: { zh: string; en: string };
}

const ESCAPEMENT_PRESETS: EscapementPreset[] = [
  {
    id: "chronometer",
    label: { zh: "天文台标准 · 28,800 vph", en: "Chronometer · 28,800 vph" },
    beatRateVph: 28800,
    powerHours: 64,
    tachyUnits: 180,
    preferredMode: "beat-rate",
    beatErrorMs: "0.1 ms",
    summary: {
      zh: "每秒 8 振经典瑞士天文台振频，兼顾抗震稳定性、润滑寿命与 64 小时高摆幅输出。",
      en: "Classic 8 beats-per-second Swiss chronometer cadence balancing shock resilience, lubrication longevity, and 64h torque.",
    },
  },
  {
    id: "flyback",
    label: { zh: "高频飞返 · 36,000 vph", en: "High-Beat · 36,000 vph" },
    beatRateVph: 36000,
    powerHours: 52,
    tachyUnits: 320,
    preferredMode: "tachymeter",
    beatErrorMs: "0.0 ms",
    summary: {
      zh: "5.0 Hz 高频硅擒纵与垂直离合导柱轮，实现 1/10 秒精密计时与测速圈瞬时锁读。",
      en: "5.0 Hz high-beat silicon escapement and vertical clutch capturing 1/10th-second tachymeter intervals cleanly.",
    },
  },
  {
    id: "endurance",
    label: { zh: "双发条长动储 · 21,600 vph", en: "Twin-Barrel · 21,600 vph" },
    beatRateVph: 21600,
    powerHours: 72,
    tachyUnits: 110,
    preferredMode: "power-reserve",
    beatErrorMs: "0.2 ms",
    summary: {
      zh: "3.0 Hz 低摩擦大尺寸无卡度摆轮配合双串联发条盒，在满弦 72 小时区间提供平缓力矩。",
      en: "3.0 Hz large free-sprung balance paired with series twin barrels delivering flat torque across a full 72-hour reserve.",
    },
  },
  {
    id: "sprint",
    label: { zh: "赛道测速 · 260 km/h", en: "Track Tachy · 260 u/h" },
    beatRateVph: 32400,
    powerHours: 44,
    tachyUnits: 260,
    preferredMode: "tachymeter",
    beatErrorMs: "0.1 ms",
    summary: {
      zh: "配合蓝宝石外圈测速刻度与滚花表冠棘轮，在单公里区段内直接换算时速读数。",
      en: "Calibrated for sapphire-bezel tachymeter conversion across measured 1 km track intervals.",
    },
  },
];

export default function BrushedTitaniumWatchContent({ locale = "zh" }: { locale?: TtnLocale }) {
  const isZh = locale === "zh";
  const [presetId, setPresetId] = React.useState("chronometer");
  const [subdialMode, setSubdialMode] = React.useState<TtnSubdialMode>("beat-rate");
  const [beatRate, setBeatRate] = React.useState(28800);
  const [powerHours, setPowerHours] = React.useState(64);
  const [tachyUnits, setTachyUnits] = React.useState(180);
  const [chronoRunning, setChronoRunning] = React.useState(true);
  const [clutchLocked, setClutchLocked] = React.useState(true);
  const [sampleCount, setSampleCount] = React.useState(14);

  const activePreset = ESCAPEMENT_PRESETS.find((p) => p.id === presetId) ?? ESCAPEMENT_PRESETS[0];

  const handleSelectPreset = (next: EscapementPreset) => {
    setPresetId(next.id);
    setBeatRate(next.beatRateVph);
    setPowerHours(next.powerHours);
    setTachyUnits(next.tachyUnits);
    setSubdialMode(next.preferredMode);
  };

  const estimatedAmplitude = Math.round(252 + (powerHours / 72) * 56 - (clutchLocked ? 0 : 6));
  const dailyRateDrift = (((beatRate - 28800) / 7200) * 0.9 - (72 - powerHours) * 0.025).toFixed(1);

  const acousticTraceLines = [
    `[BENCH #${String(sampleCount).padStart(3, "0")}] CALIBRE=${activePreset.id.toUpperCase()} BEAT=${beatRate}vph (${(beatRate / 7200).toFixed(1)}Hz)`,
    `[TORQUE] POWER_RESERVE=${powerHours}h/72h AMP=${estimatedAmplitude}deg BEAT_ERR=${activePreset.beatErrorMs}`,
    `[CHRONO] CLUTCH=${clutchLocked ? "VERTICAL_ENGAGED" : "STANDBY"} TACHY=${tachyUnits}u/h RATE=${Number(dailyRateDrift) >= 0 ? "+" : ""}${dailyRateDrift}s/d`,
    `[OPTICS] LUME=GRADE_X1_TEAL SAPPHIRE_AR=DOUBLE_COAT TEMP=23.0C`,
  ];

  return (
    <div className="ttn-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        {/* Lab Header */}
        <TtnWatchCase
          active
          calibreCode="CHRONOGRAPH SUBDIAL & ESCAPEMENT REGULATION LAB"
          showScrews
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h1 className="ttn-display text-[22px] font-bold text-[var(--ttn-ink)] sm:text-[26px]">
                {isZh ? "计时副盘与擒纵微调实验室" : "Chronograph Subdial & Escapement Lab"}
              </h1>
              <p className="mt-1 text-[13px] text-[var(--ttn-ink-sub)]">
                {isZh
                  ? "旋转滚花机械表冠调节动储与测速基准，在实时校表仪声学日志中验证摆幅与偏振。"
                  : "Step the machined knurled crown to wind reserve torque, calibrate tachymeter speed, and record live acoustic timegrapher beats."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <TtnBadge tone={chronoRunning ? "lume" : "titanium"}>
                {chronoRunning
                  ? isZh
                    ? "计时扫掠运行中"
                    : "SWEEP ACTIVE"
                  : isZh
                    ? "计时已暂停"
                    : "SWEEP PAUSED"}
              </TtnBadge>
              <TtnBadge tone="sapphire">{estimatedAmplitude}° AMP</TtnBadge>
            </div>
          </div>
        </TtnWatchCase>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Presets, Knurled Crowns & Live Timegrapher Acoustic Trace */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <TtnWatchCase calibreCode="CALIBRE BENCH PRESETS & KNURLED CROWN STEPPERS">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="ttn-display text-[17px] font-bold text-[var(--ttn-ink)]">
                    {isZh ? "选择擒纵调校方案" : "Select Escapement Regulation Profile"}
                  </h2>
                  <TtnBadge tone="gold">{activePreset.beatErrorMs} ERR</TtnBadge>
                </div>

                <div className="flex flex-wrap gap-2">
                  {ESCAPEMENT_PRESETS.map((item) => (
                    <TtnButton
                      key={item.id}
                      variant="outline"
                      size="sm"
                      selected={item.id === activePreset.id}
                      onClick={() => handleSelectPreset(item)}
                    >
                      <TtnIcon icon={Watch} size="xs" />
                      <span>{isZh ? item.label.zh : item.label.en}</span>
                    </TtnButton>
                  ))}
                </div>

                <p className="text-[13.5px] leading-relaxed text-[var(--ttn-ink-sub)]">
                  {isZh ? activePreset.summary.zh : activePreset.summary.en}
                </p>

                {/* Twin Machined Knurled Crown Controls */}
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <TtnKnurledDial
                    label={isZh ? "主发条盒动储上链" : "Mainspring Wind"}
                    value={powerHours}
                    min={12}
                    max={72}
                    step={6}
                    unit="h"
                    onChange={(next) => {
                      setPowerHours(next);
                      setSubdialMode("power-reserve");
                    }}
                    locale={locale}
                  />
                  <TtnKnurledDial
                    label={isZh ? "测速表圈标定" : "Tachymeter Scale"}
                    value={tachyUnits}
                    min={60}
                    max={400}
                    step={20}
                    unit="u/h"
                    onChange={(next) => {
                      setTachyUnits(next);
                      setSubdialMode("tachymeter");
                    }}
                    locale={locale}
                  />
                </div>

                {/* Live Acoustic Timegrapher Log */}
                <div className="ttn-subdial-well space-y-2.5 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="ttn-mono inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--ttn-ink-muted)] uppercase">
                      <TtnIcon icon={Activity} size="xs" className="text-[var(--ttn-lume-text)]" />
                      <span>
                        {isZh ? "校表仪实时声学脉冲流" : "LIVE TIMEGRAPHER ACOUSTIC TRACE"}
                      </span>
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <TtnButton
                        variant="primary"
                        size="sm"
                        onClick={() => setSampleCount((c) => c + 1)}
                      >
                        <TtnIcon icon={Play} size="xs" />
                        <span>{isZh ? "采样节拍" : "Sample Beat"}</span>
                      </TtnButton>
                      <TtnButton
                        variant="outline"
                        size="sm"
                        onClick={() => handleSelectPreset(ESCAPEMENT_PRESETS[0])}
                      >
                        <TtnIcon icon={RotateCcw} size="xs" />
                        <span>{isZh ? "归零" : "Reset"}</span>
                      </TtnButton>
                    </div>
                  </div>

                  {/* Minimal Inline SVG Timegrapher Beat Line */}
                  <svg
                    viewBox="0 0 360 34"
                    fill="none"
                    className="h-[34px] w-full"
                    aria-hidden="true"
                  >
                    <line
                      x1="0"
                      y1="17"
                      x2="360"
                      y2="17"
                      stroke="var(--ttn-border)"
                      strokeWidth="1"
                      strokeDasharray="3 4"
                    />
                    <polyline
                      fill="none"
                      stroke="var(--ttn-lume)"
                      strokeWidth="1.75"
                      points="0,17 28,17 34,7 40,26 46,17 92,17 98,8 104,25 110,17 156,17 162,6 168,27 174,17 220,17 226,8 232,25 238,17 284,17 290,7 296,26 302,17 360,17"
                    />
                  </svg>

                  <div className="overflow-x-auto">
                    <pre className="ttn-mono text-[11.5px] leading-[1.7] text-[var(--ttn-ink-sub)]">
                      {acousticTraceLines.join("\n")}
                    </pre>
                  </div>
                </div>
              </div>
            </TtnWatchCase>
          </div>

          {/* Right: Live Recessed Chronograph Subdial + Mechanical Pushers */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <TtnWatchCase active calibreCode="RECESSED SUBDIAL & COLUMN-WHEEL PUSHERS" showScrews>
              <TtnChronoSubdial
                mode={subdialMode}
                onModeChange={setSubdialMode}
                beatRateVph={beatRate}
                powerReserveHours={powerHours}
                tachymeterUnits={tachyUnits}
                sweepActive={chronoRunning}
                locale={locale}
              />

              <div className="mt-4 divide-y divide-[var(--ttn-border-faint)] border-t border-[var(--ttn-border-faint)] pt-2">
                <TtnToggle
                  checked={chronoRunning}
                  onChange={setChronoRunning}
                  label={isZh ? "计时秒针连续扫掠" : "Chronograph Sweep Pusher"}
                  description={
                    isZh
                      ? "控制 2 点位机械启动按钮，暂停或恢复蓝宝石副盘连续扫掠。"
                      : "Engages the 2-o'clock mechanical pusher to pause or resume subdial sweep."
                  }
                />
                <TtnToggle
                  checked={clutchLocked}
                  onChange={setClutchLocked}
                  label={isZh ? "垂直离合导柱轮锁定" : "Vertical Clutch Column-Wheel Lock"}
                  description={
                    isZh
                      ? "消除计时启动瞬间的齿轮回差与摆幅跌落。"
                      : "Prevents hand stutter and amplitude drop when engaging the chronograph."
                  }
                />
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-[var(--ttn-border-faint)] pt-3 text-[12px] text-[var(--ttn-ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <TtnIcon icon={Timer} size="xs" className="text-[var(--ttn-lume-text)]" />
                  <span>{isZh ? "累计校表采样" : "Logged Acoustic Beats"}</span>
                </span>
                <span className="ttn-mono font-bold text-[var(--ttn-ink)]">#{sampleCount}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-[12px] text-[var(--ttn-ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <TtnIcon icon={Gauge} size="xs" className="text-[var(--ttn-sapphire-text)]" />
                  <span>{isZh ? "预计日差" : "Estimated Daily Drift"}</span>
                </span>
                <span className="ttn-mono font-bold text-[var(--ttn-lume-text)]">
                  {Number(dailyRateDrift) >= 0 ? "+" : ""}
                  {dailyRateDrift} s/d
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between text-[12px] text-[var(--ttn-ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <TtnIcon icon={Cog} size="xs" className="text-[var(--ttn-gold-text)]" />
                  <span>{isZh ? "当前振频" : "Active Escapement"}</span>
                </span>
                <span className="ttn-mono font-bold text-[var(--ttn-ink)]">
                  {beatRate.toLocaleString()} vph
                </span>
              </div>
            </TtnWatchCase>
          </div>
        </div>
      </div>
    </div>
  );
}
