import { Disc, Flame, Pause, Play, Radio, Sliders, Sparkles, Volume2 } from "lucide-react";
import * as React from "react";
import {
  SynBadge,
  SynButton,
  SynChannelPicker,
  SynHorizonGrid,
  SynIcon,
  SynRackMonitor,
  SynSunMark,
  synChannelClass,
  type SynChannelId,
  type SynCodeLine,
  type SynLocale,
} from "../primitives";

type SynthPatchId = "nightcall" | "sunset" | "chrome" | "laser";

interface SynthPatchSpec {
  id: SynthPatchId;
  bank: string;
  name: string;
  osc: string;
  cutoff: number;
  resonance: number;
  detune: number;
  wavePath: string;
  tone: "magenta" | "cyan" | "gold" | "mint";
  pattern: boolean[];
}

const SYNTH_PATCHES: SynthPatchSpec[] = [
  {
    id: "nightcall",
    bank: "A-01",
    name: "NIGHTCALL POLY LEAD",
    osc: "DUAL SAW + SUB",
    cutoff: 78,
    resonance: 42,
    detune: 14,
    wavePath:
      "M0 28 L18 6 L18 28 L36 6 L36 28 L54 6 L54 28 L72 6 L72 28 L90 6 L90 28 L108 6 L108 28",
    tone: "magenta",
    pattern: [true, false, true, true, false, true, false, true],
  },
  {
    id: "sunset",
    bank: "A-04",
    name: "MALIBU SUNSET PAD",
    osc: "CHORUS TRI + PWM",
    cutoff: 54,
    resonance: 26,
    detune: 28,
    wavePath: "M0 18 Q13 2 27 18 T54 18 T81 18 T108 18",
    tone: "gold",
    pattern: [true, true, false, false, true, true, false, true],
  },
  {
    id: "chrome",
    bank: "B-02",
    name: "CHROME TURBO BASS",
    osc: "FM 2-OP SQUARE",
    cutoff: 66,
    resonance: 58,
    detune: 8,
    wavePath:
      "M0 26 L0 8 L14 8 L14 26 L28 26 L28 8 L42 8 L42 26 L56 26 L56 8 L70 8 L70 26 L84 26 L84 8 L98 8 L98 26",
    tone: "cyan",
    pattern: [true, false, false, true, true, false, true, false],
  },
  {
    id: "laser",
    bank: "B-07",
    name: "ARCADE LASER ARP",
    osc: "SYNC PULSE + DELAY",
    cutoff: 92,
    resonance: 74,
    detune: 19,
    wavePath: "M0 26 L9 6 L18 22 L27 4 L36 24 L45 8 L54 26 L63 4 L72 22 L81 6 L90 24 L99 8 L108 20",
    tone: "mint",
    pattern: [true, true, true, false, true, false, true, true],
  },
];

const TRACKLIST = [
  { side: "A1", title: "Sunset Highway (118 BPM)", length: "04:12", key: "D min" },
  { side: "A2", title: "Neon Dreams & Rain", length: "03:48", key: "F# min" },
  { side: "B1", title: "Midnight Arcade Vector", length: "05:06", key: "A min" },
  { side: "B2", title: "Chrome Horizon Outro", length: "03:54", key: "C min" },
];

const BPM_PRESETS = [96, 118, 128, 142] as const;

export default function SynthwaveOutrunLanding({ locale = "zh" }: { locale?: SynLocale }) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<SynChannelId>("magenta");
  const [bpm, setBpm] = React.useState<number>(118);
  const [cruising, setCruising] = React.useState(true);
  const [patchId, setPatchId] = React.useState<SynthPatchId>("nightcall");
  const [steps, setSteps] = React.useState<boolean[]>(SYNTH_PATCHES[0].pattern);
  const [activeTrack, setActiveTrack] = React.useState("A1");

  const patch = SYNTH_PATCHES.find((p) => p.id === patchId) ?? SYNTH_PATCHES[0];

  const selectPatch = (nextId: SynthPatchId) => {
    setPatchId(nextId);
    const next = SYNTH_PATCHES.find((p) => p.id === nextId);
    if (next) setSteps(next.pattern);
  };

  const toggleStep = (index: number) => {
    setSteps((prev) => prev.map((v, i) => (i === index ? !v : v)));
  };

  const activeStepCount = steps.filter(Boolean).length;

  const PATCH_LINES: SynCodeLine[] = [
    { tokens: [{ text: `// SOLSTICE-84 · BANK ${patch.bank} · ${patch.osc}`, tone: "muted" }] },
    {
      tokens: [
        { text: "patch ", tone: "magenta" },
        { text: `"${patch.name}"`, tone: "gold" },
        { text: " {", tone: "plain" },
      ],
    },
    {
      active: true,
      tokens: [
        { text: "  tempo_bpm", tone: "cyan" },
        { text: ": ", tone: "muted" },
        { text: String(bpm), tone: "gold" },
        { text: ", active_steps: ", tone: "plain" },
        { text: `${activeStepCount}/8`, tone: "mint" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  filter", tone: "cyan" },
        { text: ": { cutoff: ", tone: "plain" },
        { text: `${patch.cutoff}%`, tone: "magenta" },
        { text: ", res: ", tone: "plain" },
        { text: `${patch.resonance}%`, tone: "cyan" },
        { text: ", detune: ", tone: "plain" },
        { text: `+${patch.detune}c`, tone: "gold" },
        { text: " },", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "  channel", tone: "cyan" },
        { text: ": ", tone: "muted" },
        { text: `"${channel}"`, tone: "accent" },
        { text: ", horizon_cruise: ", tone: "plain" },
        { text: String(cruising), tone: "mint" },
      ],
    },
    { tokens: [{ text: "}", tone: "plain" }] },
  ];

  return (
    <div className={`syn-root ${synChannelClass(channel)} min-h-full w-full overflow-x-hidden`}>
      {/* 1. Chrome Outrun Top Rack Bar */}
      <nav className="border-b border-[var(--syn-border-strong)] bg-[var(--syn-bg-deep)]">
        <div className="mx-auto flex max-w-[1220px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <SynSunMark className="h-8 w-8 shrink-0" />
            <div className="min-w-0">
              <div className="syn-display truncate text-sm font-bold tracking-[0.04em] text-[var(--syn-ink)] uppercase">
                {isZh ? "落日八四 · SOLSTICE '84" : "SOLSTICE '84 · SYNTH DECK"}
              </div>
              <div className="syn-mono truncate text-[10px] text-[var(--syn-ink-muted)]">
                POLYPHONIC FM WORKSTATION · OUTRUN 1984
              </div>
            </div>
          </div>

          <SynChannelPicker value={channel} onChange={setChannel} locale={locale} />
        </div>
      </nav>

      <div className="mx-auto max-w-[1220px] space-y-8 px-4 py-7 sm:px-8 sm:py-9">
        {/* 2. Full-Bleed Perspective Horizon Sunset Stage + Tempo Transport */}
        <section className="syn-card overflow-hidden p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <SynBadge tone="magenta">
                  <SynIcon icon={Flame} size="xs" />
                  <span>OUTRUN HORIZON · 1984</span>
                </SynBadge>
                <SynBadge tone="cyan">#262335 TWILIGHT INDIGO</SynBadge>
              </div>
              <h1 className="syn-display text-[clamp(1.9rem,4.4vw,3.1rem)] leading-[1.06] font-bold text-[var(--syn-ink)]">
                {isZh
                  ? "暮色靛紫与透视落日网格：1984 复音合成器夜航控制台"
                  : "Twilight indigo and sunset grids — the 1984 polyphonic synth console"}
              </h1>
            </div>

            {/* Tempo Transport & Cruise Switch */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-1 rounded-[4px] border border-[var(--syn-border)] bg-[var(--syn-bg-deep)] p-1">
                {BPM_PRESETS.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setBpm(val)}
                    className={[
                      "syn-mono cursor-pointer rounded-[3px] px-2 py-1 text-[11px] font-bold transition-colors",
                      bpm === val
                        ? "bg-[var(--syn-accent-fill)] text-[var(--syn-on-accent)]"
                        : "text-[var(--syn-ink-muted)] hover:text-[var(--syn-ink)]",
                    ].join(" ")}
                  >
                    {val}
                  </button>
                ))}
              </div>
              <SynButton size="sm" variant="accent" onClick={() => setCruising((c) => !c)}>
                <SynIcon icon={cruising ? Pause : Play} size="xs" />
                <span>{cruising ? (isZh ? "巡航中" : "CRUISE") : isZh ? "已暂停" : "PAUSED"}</span>
              </SynButton>
            </div>
          </div>

          <SynHorizonGrid
            animated={cruising}
            bpm={bpm}
            label={`HIGHWAY 84 · ${patch.bank} ${patch.name} · ${bpm} BPM`}
            className="h-44 sm:h-52"
          />
        </section>

        {/* 3. Interactive FM Synth Patch Deck + 8-Step Arpeggiator + Live Monitor */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 7 cols: Hardware Patch Selector + Oscilloscope + 8-Step Sequencer */}
          <div className="syn-card min-w-0 space-y-5 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <SynIcon icon={Sliders} size="sm" className="text-[var(--syn-accent-text)]" />
                <h2 className="syn-display text-base font-bold text-[var(--syn-ink)]">
                  {isZh ? "FM 音色库与八步琶音器" : "FM Patch Bank & 8-Step Arpeggiator"}
                </h2>
              </div>
              <SynBadge tone={patch.tone}>{patch.osc}</SynBadge>
            </div>

            {/* 4 Patch Bank Buttons */}
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {SYNTH_PATCHES.map((item) => {
                const active = item.id === patchId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectPatch(item.id)}
                    className={[
                      "flex cursor-pointer items-center justify-between gap-2 rounded-[4px] border px-3 py-2.5 text-left transition-colors",
                      active
                        ? "border-[var(--syn-accent)] bg-[var(--syn-accent-soft)]"
                        : "border-[var(--syn-border)] bg-[var(--syn-bg-deep)] hover:border-[var(--syn-border-strong)]",
                    ].join(" ")}
                  >
                    <div className="min-w-0">
                      <div className="syn-mono text-[10px] font-bold text-[var(--syn-accent-text)]">
                        {item.bank}
                      </div>
                      <div className="syn-mono truncate text-xs font-bold text-[var(--syn-ink)]">
                        {item.name}
                      </div>
                    </div>
                    <SynIcon
                      icon={Sparkles}
                      size="xs"
                      className={
                        active ? "text-[var(--syn-accent-text)]" : "text-[var(--syn-ink-muted)]"
                      }
                    />
                  </button>
                );
              })}
            </div>

            {/* Live Oscilloscope + Filter Sliders */}
            <div className="grid grid-cols-1 gap-4 rounded-[6px] border border-[var(--syn-border)] bg-[var(--syn-bg-deep)] p-4 sm:grid-cols-12">
              <div className="flex flex-col justify-between sm:col-span-5">
                <span className="syn-mono text-[10px] tracking-[0.1em] text-[var(--syn-cyan-text)] uppercase">
                  OSC WAVEFORM
                </span>
                <svg
                  viewBox="0 0 108 32"
                  fill="none"
                  className="my-2 h-10 w-full"
                  aria-hidden="true"
                >
                  <line
                    x1="0"
                    y1="16"
                    x2="108"
                    y2="16"
                    stroke="var(--syn-border)"
                    strokeDasharray="2 2"
                  />
                  <path
                    d={patch.wavePath}
                    stroke="var(--syn-accent)"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="syn-mono text-[10px] text-[var(--syn-ink-muted)]">
                  DETUNE +{patch.detune} CENTS
                </span>
              </div>

              <div className="space-y-2.5 sm:col-span-7">
                {[
                  { label: "LPF CUTOFF", value: patch.cutoff, bar: "var(--syn-magenta)" },
                  { label: "RESONANCE", value: patch.resonance, bar: "var(--syn-cyan)" },
                  {
                    label: "CHORUS MIX",
                    value: Math.min(95, patch.detune * 3),
                    bar: "var(--syn-gold)",
                  },
                ].map((meter) => (
                  <div key={meter.label} className="space-y-1">
                    <div className="syn-mono flex justify-between text-[10px]">
                      <span className="text-[var(--syn-ink-muted)]">{meter.label}</span>
                      <span className="font-bold text-[var(--syn-ink)]">{meter.value}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--syn-bg-surface)]">
                      <div
                        style={{ width: `${meter.value}%`, backgroundColor: meter.bar }}
                        className="h-full rounded-full transition-all"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive 8-Step Retrowave Arpeggiator Pads */}
            <div className="space-y-2">
              <div className="syn-mono flex items-center justify-between text-[11px]">
                <span className="text-[var(--syn-ink-sub)]">
                  {isZh ? "点击切换 8 步琶音触发格" : "CLICK TO TOGGLE 8-STEP ARPEGGIATOR"}
                </span>
                <span className="font-bold text-[var(--syn-mint-text)]">
                  {activeStepCount} / 8 GATES ON
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                {steps.map((on, idx) => (
                  <button
                    key={idx}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleStep(idx)}
                    className={[
                      "syn-mono flex cursor-pointer flex-col items-center justify-center gap-1 rounded-[4px] border py-2.5 text-xs font-bold transition-colors",
                      on
                        ? "border-[var(--syn-accent)] bg-[var(--syn-accent-fill)] text-[var(--syn-on-accent)]"
                        : "border-[var(--syn-border)] bg-[var(--syn-bg-deep)] text-[var(--syn-ink-muted)] hover:border-[var(--syn-border-strong)]",
                    ].join(" ")}
                  >
                    <span className="text-[9.5px] opacity-80">0{idx + 1}</span>
                    <span>{on ? "●" : "○"}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right 5 cols: Live Synth Patch Monitor + C-60 Outrun Tape Tracklist */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <SynRackMonitor
              title={`${patch.id}.patch`}
              lines={PATCH_LINES}
              statusLeft={`BANK ${patch.bank} · ${bpm} BPM`}
              statusRight={`CHANNEL: ${channel.toUpperCase()}`}
            />

            <div className="syn-card space-y-3 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <SynIcon icon={Disc} size="xs" className="text-[var(--syn-gold-text)]" />
                  <h3 className="syn-display text-sm font-bold text-[var(--syn-ink)]">
                    {isZh ? "午夜磁带试音曲目 · SIDE A/B" : "Midnight Tape Deck · Side A/B"}
                  </h3>
                </div>
                <SynBadge tone="gold">
                  <SynIcon icon={Radio} size="xs" />
                  <span>C-60 CHROME</span>
                </SynBadge>
              </div>

              <div className="space-y-1.5">
                {TRACKLIST.map((t) => {
                  const playing = activeTrack === t.side;
                  return (
                    <button
                      key={t.side}
                      type="button"
                      onClick={() => setActiveTrack(t.side)}
                      className={[
                        "flex w-full cursor-pointer items-center justify-between gap-2 rounded-[4px] border px-3 py-2 text-left transition-colors",
                        playing
                          ? "border-[var(--syn-accent)] bg-[var(--syn-accent-soft)]"
                          : "border-[var(--syn-border-faint)] bg-[var(--syn-bg-deep)] hover:border-[var(--syn-border)]",
                      ].join(" ")}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="syn-mono text-[10.5px] font-bold text-[var(--syn-accent-text)]">
                          {t.side}
                        </span>
                        <span className="truncate text-xs font-medium text-[var(--syn-ink)]">
                          {t.title}
                        </span>
                      </div>
                      <div className="syn-mono flex shrink-0 items-center gap-2 text-[10.5px] text-[var(--syn-ink-muted)]">
                        <span>{t.key}</span>
                        <span>{t.length}</span>
                        {playing ? (
                          <SynIcon
                            icon={Volume2}
                            size="xs"
                            className="text-[var(--syn-mint-text)]"
                          />
                        ) : null}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
