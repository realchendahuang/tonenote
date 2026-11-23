import * as React from "react";
import { Radio, RefreshCw, Send, Volume2 } from "lucide-react";
import {
  FlapButton,
  FlapCabinet,
  FlapIcon,
  FlapInput,
  FlapStatusLamp,
  FlapTerminalMark,
  SplitFlapWord,
  type FlapLocale,
  type FlapTone,
} from "../primitives";

interface BroadcastEntry {
  id: string;
  time: string;
  channel: "GATE PA" | "RAMP OPS" | "BOARD";
  lines: [string, string, string];
  tone: FlapTone;
  note: { zh: string; en: string };
}

const BOARD_PRESETS: Array<{
  id: string;
  label: { zh: string; en: string };
  tone: FlapTone;
  lines: [string, string, string];
}> = [
  {
    id: "boarding",
    label: { zh: "登机广播", en: "Boarding Call" },
    tone: "emerald",
    lines: ["FLIGHT SL402", "TOKYO HANEDA", "NOW BOARDING"],
  },
  {
    id: "weather",
    label: { zh: "侧风流控", en: "Weather Hold" },
    tone: "coral",
    lines: ["CONCOURSE C ", "CROSSWIND 28", "HOLD 20 MINS"],
  },
  {
    id: "express",
    label: { zh: "航站快轨", en: "Rail Express" },
    tone: "yellow",
    lines: ["AIRPORT RAIL", "PLATFORM 02 ", "DEPARTS 4MIN"],
  },
  {
    id: "welcome",
    label: { zh: "欢迎屏显", en: "T4 Welcome" },
    tone: "white",
    lines: ["SOLARI T-04 ", "CLEAR SKIES ", "HAVE A SAFE "],
  },
];

const INITIAL_LOGS: BroadcastEntry[] = [
  {
    id: "log-1",
    time: "09:42 UTC",
    channel: "GATE PA",
    lines: ["FLIGHT SL402", "TOKYO HANEDA", "NOW BOARDING"],
    tone: "emerald",
    note: {
      zh: "已同步至 B14 廊桥翻牌机柜与候机区广播通道。",
      en: "Synced to Concourse B14 split-flap bay and boarding hall PA.",
    },
  },
  {
    id: "log-2",
    time: "09:28 UTC",
    channel: "RAMP OPS",
    lines: ["CONCOURSE C ", "CROSSWIND 28", "HOLD 20 MINS"],
    tone: "coral",
    note: {
      zh: "塔台发布 28 节侧风提示，C09 离港状态已翻至珊瑚红警示片。",
      en: "Tower posted 28kt crosswind advisory; Gate C09 flipped to coral hold.",
    },
  },
];

export default function SplitFlapComposerAndLog({ locale = "zh" }: { locale?: FlapLocale }) {
  const isZh = locale === "zh";
  const [line1, setLine1] = React.useState("FLIGHT SL402");
  const [line2, setLine2] = React.useState("TOKYO HANEDA");
  const [line3, setLine3] = React.useState("NOW BOARDING");
  const [tone, setTone] = React.useState<FlapTone>("yellow");
  const [flipWave, setFlipWave] = React.useState(1);
  const [logs, setLogs] = React.useState<BroadcastEntry[]>(INITIAL_LOGS);
  const [pushError, setPushError] = React.useState<string | undefined>(undefined);

  const applyPreset = (preset: (typeof BOARD_PRESETS)[number]) => {
    setLine1(preset.lines[0]);
    setLine2(preset.lines[1]);
    setLine3(preset.lines[2]);
    setTone(preset.tone);
    setPushError(undefined);
    setFlipWave((w) => w + 1);
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!line1.trim() && !line2.trim() && !line3.trim()) {
      setPushError(
        isZh
          ? "至少需要填写一行翻牌字符才可下发至大厅机柜。"
          : "Enter at least one line of flap text before dispatching to the hall."
      );
      return;
    }
    setPushError(undefined);
    setFlipWave((w) => w + 1);
    const entry: BroadcastEntry = {
      id: `log-${Date.now()}`,
      time: "09:46 UTC",
      channel: "BOARD",
      lines: [line1.toUpperCase(), line2.toUpperCase(), line3.toUpperCase()],
      tone,
      note: {
        zh: `已将 3×12 机械翻牌消息推送至四号航站主大厅（波次 #0${flipWave + 1}）。`,
        en: `Dispatched 3×12 split-flap notice to Terminal 04 main hall (Wave #0${flipWave + 1}).`,
      },
    };
    setLogs((prev) => [entry, ...prev]);
  };

  return (
    <div className="flp-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--flp-rule)] pb-5">
          <div className="flex items-center gap-3">
            <FlapTerminalMark className="h-8 w-8" />
            <div className="min-w-0">
              <div className="flp-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--flp-yellow-text)]">
                {isZh
                  ? "SOLARI TERMINAL 04 · 实时翻牌编辑器"
                  : "SOLARI TERMINAL 04 · LIVE FLAPPING COMPOSER"}
              </div>
              <h1 className="flp-display text-xl font-bold uppercase text-[var(--flp-ink)] sm:text-2xl">
                {isZh
                  ? "3×12 机械翻牌编排与 PA 广播日志"
                  : "3×12 Split-Flap Composer & PA Broadcast Feed"}
              </h1>
            </div>
          </div>
          <FlapStatusLamp status="boarding" label={isZh ? "主大厅同步" : "HALL SYNCED"} blink />
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Interactive Live Board Composer */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <FlapCabinet
              title="LIVE CONCOURSE COMPOSER · 3 ROWS × 12 CELLS"
              rightMeta={
                <span style={{ color: "var(--flp-tile-yellow)" }}>{`WAVE #0${flipWave}`}</span>
              }
            >
              <div className="overflow-x-auto pb-1">
                <div className="min-w-[340px] space-y-2.5">
                  <SplitFlapWord
                    text={line1}
                    length={12}
                    tone="white"
                    size="md"
                    cycleKey={flipWave}
                  />
                  <SplitFlapWord
                    text={line2}
                    length={12}
                    tone="yellow"
                    size="md"
                    cycleKey={flipWave}
                  />
                  <SplitFlapWord
                    text={line3}
                    length={12}
                    tone={tone}
                    size="md"
                    cycleKey={flipWave}
                  />
                </div>
              </div>
            </FlapCabinet>

            {/* Composer Control Deck */}
            <form
              onSubmit={handlePublish}
              style={{
                backgroundColor: "var(--flp-bg-surface)",
                borderColor: "var(--flp-rule)",
                borderRadius: "var(--flp-radius-bay)",
              }}
              className="space-y-4 border p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="flp-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--flp-ink-muted)]">
                  {isZh ? "快速情景预设" : "QUICK CONCOURSE PRESETS"}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {BOARD_PRESETS.map((p) => (
                    <FlapButton
                      key={p.id}
                      size="sm"
                      variant="outline"
                      onClick={() => applyPreset(p)}
                    >
                      <span>{isZh ? p.label.zh : p.label.en}</span>
                    </FlapButton>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <FlapInput
                  label={isZh ? "第 01 行（12 格）" : "ROW 01 (12 CELLS)"}
                  mono
                  maxLength={12}
                  value={line1}
                  onChange={(e) => {
                    setLine1(e.target.value.toUpperCase());
                    if (pushError) setPushError(undefined);
                  }}
                />
                <FlapInput
                  label={isZh ? "第 02 行（12 格）" : "ROW 02 (12 CELLS)"}
                  mono
                  maxLength={12}
                  value={line2}
                  onChange={(e) => {
                    setLine2(e.target.value.toUpperCase());
                    if (pushError) setPushError(undefined);
                  }}
                />
                <FlapInput
                  label={isZh ? "第 03 行（状态行）" : "ROW 03 (STATUS)"}
                  mono
                  maxLength={12}
                  value={line3}
                  error={pushError}
                  onChange={(e) => {
                    setLine3(e.target.value.toUpperCase());
                    if (pushError) setPushError(undefined);
                  }}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--flp-rule)] pt-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="flp-mono mr-1 text-[10px] font-semibold uppercase text-[var(--flp-ink-muted)]">
                    {isZh ? "第 3 行色片：" : "ROW 3 FLAP:"}
                  </span>
                  {(["yellow", "emerald", "coral", "white"] as FlapTone[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => {
                        setTone(t);
                        setFlipWave((w) => w + 1);
                      }}
                      style={{
                        borderColor: tone === t ? "var(--flp-yellow)" : "var(--flp-rule-strong)",
                        backgroundColor:
                          tone === t ? "var(--flp-cabinet-bezel)" : "var(--flp-bg-elevated)",
                        color: tone === t ? "var(--flp-tile-yellow)" : "var(--flp-ink-secondary)",
                      }}
                      className="flp-mono flp-transition cursor-pointer rounded-[3px] border px-2.5 py-1 text-[10px] font-semibold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flp-yellow)]"
                    >
                      {t}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <FlapButton size="sm" variant="outline" onClick={() => setFlipWave((w) => w + 1)}>
                    <FlapIcon icon={RefreshCw} size="xs" />
                    <span>{isZh ? "试翻" : "Test Flip"}</span>
                  </FlapButton>
                  <FlapButton type="submit" size="sm" variant="yellow">
                    <FlapIcon icon={Send} size="xs" />
                    <span>{isZh ? "下发至大厅" : "Push to Hall"}</span>
                  </FlapButton>
                </div>
              </div>
            </form>
          </div>

          {/* Right PA & Mechanical Broadcast Log */}
          <aside className="min-w-0 lg:col-span-5">
            <div
              style={{
                backgroundColor: "var(--flp-bg-surface)",
                borderColor: "var(--flp-rule)",
                borderRadius: "var(--flp-radius-bay)",
              }}
              className="space-y-4 border p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <FlapIcon icon={Radio} size="sm" className="text-[var(--flp-yellow-text)]" />
                  <h2 className="flp-display text-lg font-bold uppercase text-[var(--flp-ink)]">
                    {isZh ? "航站 PA 与翻牌下发日志" : "PA & DISPATCH LOG"}
                  </h2>
                </div>
                <span className="flp-mono text-[10px] text-[var(--flp-ink-muted)]">
                  <FlapIcon icon={Volume2} size="xs" className="mr-1 inline" />
                  {`${logs.length} EVENTS`}
                </span>
              </div>

              <div className="space-y-3">
                {logs.map((entry) => (
                  <div
                    key={entry.id}
                    style={{
                      backgroundColor: "var(--flp-bg-elevated)",
                      borderColor: "var(--flp-rule)",
                      borderRadius: "var(--flp-radius-tile)",
                    }}
                    className="space-y-2.5 border p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flp-mono text-[10px] font-bold tracking-[0.12em] text-[var(--flp-yellow-text)]">
                        {entry.channel}
                      </span>
                      <span className="flp-mono text-[10px] text-[var(--flp-ink-muted)]">
                        {entry.time}
                      </span>
                    </div>
                    <div
                      style={{
                        backgroundColor: "var(--flp-cabinet-bezel)",
                        borderColor: "var(--flp-tile-border)",
                      }}
                      className="flp-mono space-y-0.5 rounded-[3px] border px-2.5 py-2 text-xs tracking-[0.12em]"
                    >
                      <div style={{ color: "var(--flp-tile-ink)" }}>{entry.lines[0]}</div>
                      <div style={{ color: "var(--flp-tile-yellow)" }}>{entry.lines[1]}</div>
                      <div
                        style={{
                          color:
                            entry.tone === "emerald"
                              ? "var(--flp-tile-emerald)"
                              : entry.tone === "coral"
                                ? "var(--flp-tile-coral)"
                                : entry.tone === "yellow"
                                  ? "var(--flp-tile-yellow)"
                                  : "var(--flp-tile-ink)",
                        }}
                      >
                        {entry.lines[2]}
                      </div>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--flp-ink-secondary)]">
                      {isZh ? entry.note.zh : entry.note.en}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
