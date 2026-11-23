import { ArrowUpDown, AudioWaveform, RotateCcw, Search, Sliders } from "lucide-react";
import * as React from "react";
import {
  SynBadge,
  SynButton,
  SynChannelPicker,
  SynIcon,
  SynInput,
  SynRackMonitor,
  SynTabs,
  synChannelClass,
  type SynChannelId,
  type SynCodeLine,
  type SynLocale,
} from "../primitives";

type PatchGroup = "all" | "osc" | "fx" | "theme";

interface PatchBankRow {
  id: string;
  group: Exclude<PatchGroup, "all">;
  name: string;
  desc: { zh: string; en: string };
  dspMs: number;
  voices: number;
  status: "locked" | "hot" | "clip";
  snippet: SynCodeLine[];
}

const PATCH_ROWS: PatchBankRow[] = [
  {
    id: "juno-dusk",
    group: "osc",
    name: "JUNO-84 · Dusk Brass",
    desc: {
      zh: "双锯齿波铜管铺底，带柔和低通包络扫频",
      en: "Dual-saw poly brass pad with warm LPF envelope sweep",
    },
    dspMs: 0.42,
    voices: 6,
    status: "locked",
    snippet: [
      { tokens: [{ text: "// patch: juno-dusk · analog poly brass", tone: "muted" }] },
      {
        active: true,
        tokens: [
          { text: "osc.detune", tone: "cyan" },
          { text: " = ", tone: "muted" },
          { text: "14.5", tone: "gold" },
          { text: "; filter.cutoff = ", tone: "plain" },
          { text: '"1.84kHz"', tone: "magenta" },
          { text: ";", tone: "muted" },
        ],
      },
    ],
  },
  {
    id: "fm-highway",
    group: "osc",
    name: "DX-HORIZON · Chrome Bass",
    desc: {
      zh: "四算子 FM 金属低音，16 分音符高速驱动",
      en: "4-operator metallic FM bass sculpted for 16th-note arps",
    },
    dspMs: 0.31,
    voices: 4,
    status: "locked",
    snippet: [
      { tokens: [{ text: "// patch: fm-highway · metallic bassline", tone: "muted" }] },
      {
        active: true,
        tokens: [
          { text: "fm.ratio", tone: "cyan" },
          { text: " = ", tone: "muted" },
          { text: "2.0", tone: "gold" },
          { text: "; env.decayMs = ", tone: "plain" },
          { text: "220", tone: "mint" },
          { text: ";", tone: "muted" },
        ],
      },
    ],
  },
  {
    id: "gated-snare",
    group: "fx",
    name: "GATE-84 · Coastline Reverb",
    desc: {
      zh: "经典 80 年代门限混响总线，瞬态收尾干脆",
      en: "Signature 1984 gated reverb bus with sharp tail cutoff",
    },
    dspMs: 1.18,
    voices: 2,
    status: "hot",
    snippet: [
      { tokens: [{ text: "// fx: gated-snare · stereo bus", tone: "muted" }] },
      {
        active: true,
        tokens: [
          { text: "reverb.gateMs", tone: "violet" },
          { text: " = ", tone: "muted" },
          { text: "340", tone: "gold" },
          { text: "; wetMix = ", tone: "plain" },
          { text: "0.38", tone: "cyan" },
          { text: ";", tone: "muted" },
        ],
      },
    ],
  },
  {
    id: "neon-dreams",
    group: "theme",
    name: "synth84.css · Twilight Tokens",
    desc: {
      zh: "暮色靛紫画布配对落日纸浅色双极令牌表",
      en: "Twilight indigo & sunset-paper dual-polarity token pack",
    },
    dspMs: 0.14,
    voices: 1,
    status: "locked",
    snippet: [
      { tokens: [{ text: "/* synth84.css · calibrated AA spectrum */", tone: "muted" }] },
      {
        active: true,
        tokens: [
          { text: "--syn-magenta-text", tone: "magenta" },
          { text: ": ", tone: "muted" },
          { text: "#ff99e5", tone: "gold" },
          { text: "; ", tone: "muted" },
          { text: "/* 7.96:1 */", tone: "mint" },
        ],
      },
    ],
  },
  {
    id: "tape-overdrive",
    group: "fx",
    name: "CHROMA-SAT · Analog Drive",
    desc: {
      zh: "高饱和磁带过载限制器，峰值接近削波阈值",
      en: "High-saturation tape overdrive pushing headroom limits",
    },
    dspMs: 1.94,
    voices: 8,
    status: "clip",
    snippet: [
      { tokens: [{ text: "// warn: peak headroom +0.4dB over target", tone: "coral" }] },
      {
        active: true,
        tokens: [
          { text: "drive.ceilingDb", tone: "coral" },
          { text: " = ", tone: "muted" },
          { text: "-0.3", tone: "gold" },
          { text: "; limiter = ", tone: "plain" },
          { text: "true", tone: "mint" },
          { text: ";", tone: "muted" },
        ],
      },
    ],
  },
];

export default function SynthwaveWorkspace({ locale = "zh" }: { locale?: SynLocale }) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<SynChannelId>("cyan");
  const [group, setGroup] = React.useState<PatchGroup>("all");
  const [query, setQuery] = React.useState("");
  const [sortAsc, setSortAsc] = React.useState(true);
  const [selectedId, setSelectedId] = React.useState("juno-dusk");
  const [cutoffKhz, setCutoffKhz] = React.useState(18);
  const [chorusMix, setChorusMix] = React.useState(42);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return PATCH_ROWS.filter((row) => {
      if (group !== "all" && row.group !== group) return false;
      if (!q) return true;
      return (
        row.name.toLowerCase().includes(q) ||
        row.desc.zh.toLowerCase().includes(q) ||
        row.desc.en.toLowerCase().includes(q)
      );
    }).sort((a, b) => (sortAsc ? a.dspMs - b.dspMs : b.dspMs - a.dspMs));
  }, [group, query, sortAsc]);

  const activeRow = PATCH_ROWS.find((r) => r.id === selectedId) ?? PATCH_ROWS[0];

  const resetFilters = () => {
    setGroup("all");
    setQuery("");
  };

  return (
    <div className={`syn-root ${synChannelClass(channel)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-8 sm:px-8 sm:py-10">
        {/* Top Control Bar */}
        <div className="syn-card flex flex-wrap items-center justify-between gap-4 p-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[var(--syn-radius-ctrl)] border border-[var(--syn-border-strong)] bg-[var(--syn-bg-deep)] text-[var(--syn-accent-text)]">
              <SynIcon icon={AudioWaveform} size="md" />
            </span>
            <div className="min-w-0">
              <h1 className="syn-display truncate text-lg font-bold text-[var(--syn-ink)] sm:text-xl">
                {isZh ? "音色库与 DSP 遥测矩阵" : "Patch Bank & DSP Telemetry Matrix"}
              </h1>
              <p className="syn-mono truncate text-xs text-[var(--syn-ink-muted)]">
                SOLSTICE &apos;84 · 48kHz / 64-SAMPLE BUFFER
              </p>
            </div>
          </div>
          <SynChannelPicker value={channel} onChange={setChannel} locale={locale} />
        </div>

        {/* Filter & Search Toolbar */}
        <div className="syn-card flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
          <SynTabs
            value={group}
            onChange={setGroup}
            ariaLabel={isZh ? "音色分组筛选" : "Patch group filter"}
            items={[
              { id: "all", label: isZh ? "全部 (5)" : "All (5)" },
              { id: "osc", label: isZh ? "振荡器" : "Oscillators" },
              { id: "fx", label: isZh ? "效果总线" : "Analog FX" },
              { id: "theme", label: isZh ? "主题令牌" : "Theme CSS" },
            ]}
          />
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative min-w-0 flex-1 sm:w-56 sm:flex-none">
              <SynInput
                aria-label={isZh ? "检索音色或变量" : "Search patches or tokens"}
                placeholder={isZh ? "搜索 JUNO、FM、synth84..." : "Search JUNO, FM, synth84..."}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <SynButton size="sm" variant="surface" onClick={() => setSortAsc((prev) => !prev)}>
              <SynIcon icon={ArrowUpDown} size="xs" />
              {isZh ? (sortAsc ? "延迟升序" : "延迟降序") : sortAsc ? "DSP Asc" : "DSP Desc"}
            </SynButton>
          </div>
        </div>

        {/* Main 12-Col Workbench: 7-Col Patch Table + 5-Col Modulator & Inspector */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="syn-card min-w-0 overflow-hidden lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[var(--syn-border)] px-4 py-3">
              <span className="syn-mono text-xs font-semibold text-[var(--syn-ink-sub)]">
                {isZh
                  ? `已匹配 ${filtered.length} 条机架音色`
                  : `${filtered.length} rack patches matched`}
              </span>
              <SynBadge tone="mint">DSP &lt; 2.0ms</SynBadge>
            </div>

            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
                <SynIcon icon={Search} size="lg" className="text-[var(--syn-ink-muted)]" />
                <div className="text-sm font-semibold text-[var(--syn-ink)]">
                  {isZh ? "未找到匹配的音色或令牌" : "No matching patches or tokens"}
                </div>
                <p className="text-xs text-[var(--syn-ink-muted)]">
                  {isZh
                    ? "尝试清空关键词或切回全部分组。"
                    : "Clear the query or switch back to all groups."}
                </p>
                <SynButton size="sm" variant="accent" onClick={resetFilters}>
                  <SynIcon icon={RotateCcw} size="xs" />
                  {isZh ? "复位筛选器" : "Reset Filters"}
                </SynButton>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[480px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="syn-mono border-b border-[var(--syn-border)] bg-[var(--syn-bg-deep)] text-[11px] text-[var(--syn-ink-muted)]">
                      <th className="px-4 py-2.5 font-semibold">
                        {isZh ? "音色 / 模块" : "PATCH / MODULE"}
                      </th>
                      <th className="px-3 py-2.5 font-semibold">{isZh ? "声部" : "VOICES"}</th>
                      <th className="px-3 py-2.5 font-semibold">{isZh ? "DSP 耗时" : "DSP MS"}</th>
                      <th className="px-4 py-2.5 text-right font-semibold">
                        {isZh ? "状态" : "STATE"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--syn-border-faint)]">
                    {filtered.map((row) => {
                      const selected = row.id === activeRow.id;
                      const badgeTone =
                        row.status === "locked" ? "mint" : row.status === "hot" ? "gold" : "coral";
                      const badgeLabel =
                        row.status === "locked"
                          ? isZh
                            ? "稳定"
                            : "LOCKED"
                          : row.status === "hot"
                            ? isZh
                              ? "热总线"
                              : "WARM"
                            : isZh
                              ? "近削波"
                              : "PEAK";
                      return (
                        <tr
                          key={row.id}
                          onClick={() => setSelectedId(row.id)}
                          style={{
                            backgroundColor: selected ? "var(--syn-bg-active)" : "transparent",
                          }}
                          className="syn-transition cursor-pointer hover:bg-[var(--syn-bg-surface)]"
                        >
                          <td className="px-4 py-3">
                            <div className="font-semibold text-[var(--syn-ink)]">{row.name}</div>
                            <div className="mt-0.5 text-[11px] text-[var(--syn-ink-muted)]">
                              {isZh ? row.desc.zh : row.desc.en}
                            </div>
                          </td>
                          <td className="syn-mono px-3 py-3 text-[var(--syn-ink-sub)]">
                            {row.voices}v
                          </td>
                          <td className="syn-mono px-3 py-3 font-semibold text-[var(--syn-cyan-text)]">
                            {row.dspMs.toFixed(2)}ms
                          </td>
                          <td className="px-4 py-3 text-right">
                            <SynBadge tone={badgeTone}>{badgeLabel}</SynBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Right Inspector: Live Filter Modulator + Patch Code Monitor */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <div className="syn-card space-y-4 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <SynIcon icon={Sliders} size="sm" className="text-[var(--syn-accent-text)]" />
                  <h2 className="syn-display text-sm font-bold text-[var(--syn-ink)]">
                    {isZh ? "实时低通与合唱调制器" : "Live LPF & Chorus Modulator"}
                  </h2>
                </div>
                <SynBadge tone="accent">{activeRow.id.toUpperCase()}</SynBadge>
              </div>

              <div className="space-y-3">
                <label className="block space-y-1.5">
                  <div className="syn-mono flex justify-between text-xs">
                    <span className="text-[var(--syn-ink-sub)]">
                      {isZh ? "LPF 截止频率" : "LPF Cutoff Freq"}
                    </span>
                    <span className="font-semibold text-[var(--syn-cyan-text)]">
                      {(cutoffKhz / 10).toFixed(1)} kHz
                    </span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={80}
                    value={cutoffKhz}
                    onChange={(e) => setCutoffKhz(Number(e.target.value))}
                    className="w-full accent-[var(--syn-accent)]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <div className="syn-mono flex justify-between text-xs">
                    <span className="text-[var(--syn-ink-sub)]">
                      {isZh ? "BBD 立体声合唱比例" : "BBD Stereo Chorus Mix"}
                    </span>
                    <span className="font-semibold text-[var(--syn-gold-text)]">{chorusMix}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={chorusMix}
                    onChange={(e) => setChorusMix(Number(e.target.value))}
                    className="w-full accent-[var(--syn-accent)]"
                  />
                </label>
              </div>
            </div>

            <SynRackMonitor
              title={`banks/${activeRow.id}.dsp.ts`}
              lines={[
                ...activeRow.snippet,
                {
                  tokens: [
                    { text: "mod.lpfKhz", tone: "mint" },
                    { text: " = ", tone: "muted" },
                    { text: (cutoffKhz / 10).toFixed(1), tone: "cyan" },
                    { text: "; mod.chorus = ", tone: "plain" },
                    { text: `${chorusMix}%`, tone: "gold" },
                    { text: ";", tone: "muted" },
                  ],
                },
              ]}
              statusLeft={`ACTIVE: ${activeRow.name}`}
              statusRight={`${activeRow.dspMs.toFixed(2)}ms · ${activeRow.voices}V`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
