import { AudioWaveform, Check, Code2, Copy, Disc3, Radio, Sliders, Sparkles } from "lucide-react";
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

interface RackModule {
  id: string;
  spec: string;
  tone: "magenta" | "cyan" | "gold" | "mint";
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: { zh: string; en: string };
  desc: { zh: string; en: string };
  tag: string;
}

const RACK_MODULES: RackModule[] = [
  {
    id: "osc",
    spec: "POLY-6 · SAW/TRI",
    tone: "magenta",
    icon: AudioWaveform,
    title: { zh: "地平线复音振荡器", en: "Horizon Poly Oscillators" },
    desc: {
      zh: "双失谐锯齿波与次低频模拟电路建模，搭配暮色靛紫高反差包络读数。",
      en: "Dual-detuned analog sawtooth & sub-bass voicing calibrated on twilight indigo.",
    },
    tag: "SYNTH ENGINE",
  },
  {
    id: "css",
    spec: "SYNTH84 · TOKENS",
    tone: "cyan",
    icon: Code2,
    title: { zh: "SynthWave '84 语法主题", en: "SynthWave '84 Theme Tokens" },
    desc: {
      zh: "完整导出暮色暗黑与落日纸浅色双极 CSS 变量，全部文本与软徽章达 AA 标准。",
      en: "Exports both twilight dark and sunset-paper light CSS variables at full WCAG AA.",
    },
    tag: "THEME SPEC",
  },
  {
    id: "chorus",
    spec: "BBD · 1984 STEREO",
    tone: "gold",
    icon: Radio,
    title: { zh: "镀铬立体声合唱总线", en: "Chrome Stereo Chorus Bus" },
    desc: {
      zh: "温润模拟 BBD 立体声拓宽与门限混响，让合成器铺底如海岸黄昏般通透。",
      en: "Warm bucket-brigade stereo widening and gated reverb sculpted for dusk pads.",
    },
    tag: "ANALOG FX",
  },
  {
    id: "master",
    spec: "48KHZ · -14 LUFS",
    tone: "mint",
    icon: Disc3,
    title: { zh: "磁带母带与着色器同步", en: "Tape Master & Shader Sync" },
    desc: {
      zh: "将 MIDI 节拍钟直接绑定到纯 CSS/GLSL 透视落日地平线网格，零丢帧输出。",
      en: "Locks MIDI transport clocks directly to pure-CSS & GLSL horizon grid visuals.",
    },
    tag: "LIVE CLOCK",
  },
];

export default function SynthwaveOutrunLanding({ locale = "zh" }: { locale?: SynLocale }) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<SynChannelId>("magenta");
  const [bpm, setBpm] = React.useState<108 | 118 | 128>(118);
  const [activeModules, setActiveModules] = React.useState<string[]>(["osc", "css"]);
  const [copied, setCopied] = React.useState(false);

  const installCmd = `solstice84 init --channel ${channel} --bpm ${bpm} --racks ${activeModules.join(",") || "osc"}`;

  const HERO_CONFIG: SynCodeLine[] = [
    { tokens: [{ text: "// solstice84.patch.ts · 1984 Outrun Workstation", tone: "muted" }] },
    {
      tokens: [
        { text: "export const ", tone: "magenta" },
        { text: "studioRack ", tone: "cyan" },
        { text: "= {", tone: "plain" },
      ],
    },
    {
      active: true,
      tokens: [
        { text: "  channel", tone: "mint" },
        { text: ": ", tone: "muted" },
        { text: `"${channel}"`, tone: "accent" },
        { text: ", tempoBpm: ", tone: "plain" },
        { text: String(bpm), tone: "gold" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  modules", tone: "mint" },
        { text: ": [", tone: "plain" },
        { text: activeModules.map((m) => `"${m}"`).join(", ") || '"osc"', tone: "gold" },
        { text: "],", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "  polarity", tone: "mint" },
        { text: ": ", tone: "muted" },
        { text: '"twilight-indigo | sunset-paper"', tone: "violet" },
        { text: ",", tone: "muted" },
      ],
    },
    { tokens: [{ text: "};", tone: "plain" }] },
  ];

  const toggleRack = (id: string) => {
    setActiveModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopy = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(installCmd);
    }
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`syn-root ${synChannelClass(channel)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Top Studio Chrome Bar */}
        <header className="mb-10">
          <div className="syn-card mb-8 flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <SynSunMark className="h-8 w-8 shrink-0" />
              <div className="min-w-0">
                <div className="syn-display truncate text-sm font-bold text-[var(--syn-ink)]">
                  {isZh ? "落日八四 · Solstice '84" : "Solstice '84 Studio"}
                </div>
                <div className="syn-mono truncate text-[11px] text-[var(--syn-ink-muted)]">
                  {isZh ? "1984 合成器与代码配色工作站" : "1984 Outrun Synth & Theme Workstation"}
                </div>
              </div>
            </div>
            <SynChannelPicker value={channel} onChange={setChannel} locale={locale} />
          </div>

          {/* Split Hero: Headline + Perspective Horizon Stage & Code Monitor */}
          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <SynBadge tone="accent">SYNTHWAVE &apos;84 · MIT</SynBadge>
                <SynBadge tone="cyan">
                  {isZh ? "暮色靛紫 × 落日纸双极" : "TWILIGHT × SUNSET PAPER"}
                </SynBadge>
              </div>

              <h1 className="syn-display text-3xl leading-[1.1] font-bold text-[var(--syn-ink)] sm:text-5xl">
                {isZh ? (
                  <>
                    驰向 1984 暮色地平线的
                    <span className="text-[var(--syn-accent-text)]"> 霓虹镀铬合成工作站</span>
                  </>
                ) : (
                  <>
                    1984 Outrun Chrome Synth
                    <span className="text-[var(--syn-accent-text)]">
                      {" "}
                      Built for Dusk &amp; Daylight
                    </span>
                  </>
                )}
              </h1>

              <p className="max-w-xl text-sm leading-[1.7] text-[var(--syn-ink-sub)] sm:text-base">
                {isZh
                  ? "以深暮靛紫（#262335 / #1B1728）托起落日洋红、激光青与镀铬金四通道光谱，告别刺眼纯黑与杂乱模糊辉光；白昼一键切入复古落日纸浅色系统，全量界面始终保持 WCAG 2.1 AA 高清对比度。"
                  : "Anchored in deep twilight indigo (#262335 / #1B1728) lit by sunset magenta, laser cyan, and chrome gold — zero murky text bloom, paired with a crisp retro sunset-paper light mode calibrated >= 4.5:1 WCAG AA."}
              </p>

              {/* Tempo Preset Selector */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="syn-mono text-xs font-semibold text-[var(--syn-ink-muted)]">
                  {isZh ? "巡航节拍：" : "CRUISE CLOCK:"}
                </span>
                {([108, 118, 128] as const).map((tempo) => {
                  const selected = bpm === tempo;
                  return (
                    <button
                      key={tempo}
                      type="button"
                      onClick={() => setBpm(tempo)}
                      style={{
                        borderRadius: "var(--syn-radius-ctrl)",
                        borderColor: selected ? "var(--syn-accent)" : "var(--syn-border-strong)",
                        backgroundColor: selected ? "var(--syn-accent-soft)" : "var(--syn-bg-card)",
                        color: selected ? "var(--syn-accent-text)" : "var(--syn-ink-sub)",
                      }}
                      className="syn-mono syn-transition cursor-pointer border px-2.5 py-1 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--syn-accent)]"
                    >
                      {tempo} BPM
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <SynButton variant="accent" onClick={handleCopy}>
                  <SynIcon icon={copied ? Check : Copy} size="xs" />
                  {copied
                    ? isZh
                      ? "已复制机架预设"
                      : "Preset Copied"
                    : isZh
                      ? "复制工作站预设"
                      : "Copy Studio Preset"}
                </SynButton>
                <SynButton
                  variant="surface"
                  onClick={() => setChannel(channel === "magenta" ? "cyan" : "magenta")}
                >
                  <SynIcon icon={Sparkles} size="xs" />
                  {isZh ? "切换洋红 / 激光青" : "Flip Magenta / Cyan"}
                </SynButton>
              </div>
            </div>

            <div className="min-w-0 space-y-4 lg:col-span-6">
              <SynHorizonGrid
                animated
                bpm={bpm}
                label={isZh ? "落日地平线总线 · LIVE" : "OUTRUN HORIZON BUS · LIVE"}
              />
              <SynRackMonitor
                title="solstice84.patch.ts"
                lines={HERO_CONFIG}
                statusLeft={`BUS: ${channel.toUpperCase()} · ${bpm} BPM`}
                statusRight={`${activeModules.length} RACKS ARMED`}
              />
            </div>
          </div>
        </header>

        {/* Interactive 4-Rack Feature Grid */}
        <section className="mb-10 space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="syn-mono text-xs font-semibold tracking-[0.1em] text-[var(--syn-accent-text)] uppercase">
                {isZh ? "模块化合成机架" : "MODULAR SYNTH RACKS"}
              </div>
              <h2 className="syn-display mt-1 text-2xl font-bold text-[var(--syn-ink)]">
                {isZh ? "点选武装你的 1984 声音与主题链路" : "Arm Your 1984 Audio & Theme Chain"}
              </h2>
            </div>
            <span className="syn-mono text-xs text-[var(--syn-ink-muted)]">
              {isZh
                ? `已武装 ${activeModules.length} / 4 个机架模块`
                : `${activeModules.length} / 4 rack modules armed`}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RACK_MODULES.map((mod) => {
              const armed = activeModules.includes(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => toggleRack(mod.id)}
                  aria-pressed={armed}
                  style={{
                    borderColor: armed ? "var(--syn-accent)" : "var(--syn-border)",
                    backgroundColor: armed ? "var(--syn-bg-surface)" : "var(--syn-bg-card)",
                    borderRadius: "var(--syn-radius-card)",
                  }}
                  className="syn-transition flex min-w-0 cursor-pointer flex-col justify-between gap-4 border p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--syn-accent)]"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{
                          backgroundColor: armed ? "var(--syn-accent-soft)" : "var(--syn-bg-deep)",
                          color: armed ? "var(--syn-accent-text)" : "var(--syn-ink-sub)",
                        }}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--syn-radius-ctrl)] border border-[var(--syn-border)]"
                      >
                        <SynIcon icon={mod.icon} size="md" />
                      </span>
                      <SynBadge tone={mod.tone}>{mod.tag}</SynBadge>
                    </div>
                    <div>
                      <h3 className="syn-display text-base font-bold text-[var(--syn-ink)]">
                        {isZh ? mod.title.zh : mod.title.en}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--syn-ink-sub)]">
                        {isZh ? mod.desc.zh : mod.desc.en}
                      </p>
                    </div>
                  </div>
                  <div className="syn-mono flex items-center justify-between border-t border-[var(--syn-border-faint)] pt-2.5 text-[11px]">
                    <span className="text-[var(--syn-ink-muted)]">{mod.spec}</span>
                    <span
                      className={
                        armed
                          ? "font-semibold text-[var(--syn-accent-text)]"
                          : "text-[var(--syn-ink-muted)]"
                      }
                    >
                      {armed ? (isZh ? "已武装" : "ARMED") : isZh ? "待命" : "STANDBY"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Copyable CLI Preset Strip */}
        <section className="syn-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--syn-radius-ctrl)] border border-[var(--syn-border-strong)] bg-[var(--syn-bg-deep)] text-[var(--syn-cyan-text)]">
              <SynIcon icon={Sliders} size="md" />
            </span>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[var(--syn-ink-muted)]">
                {isZh
                  ? "实时生成的 Solstice '84 CLI 初始化命令"
                  : "Live Solstice '84 CLI Bootstrap Command"}
              </div>
              <div className="syn-mono mt-0.5 overflow-x-auto text-xs font-semibold text-[var(--syn-ink)]">
                {installCmd}
              </div>
            </div>
          </div>
          <SynButton size="sm" variant="cyan" onClick={handleCopy} className="shrink-0">
            <SynIcon icon={copied ? Check : Copy} size="xs" />
            {copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制命令" : "Copy CLI"}
          </SynButton>
        </section>
      </div>
    </div>
  );
}
